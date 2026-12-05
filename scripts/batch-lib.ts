/**
 * 批次流水线纯函数库（D14 M3b）：供 scripts/assemble-batch.ts 与 tests/ 双向 import。
 *
 * 约束：
 *  - 无 node API、无副作用、无网络（证据类型仅 type import，运行时被擦除——
 *    因此 tests import 本文件不会触发 fetch-etymology 的 void main()）
 *  - scripts/ 被 tsconfig 排除，但本文件被 tests/ import 后进入 tsc 程序图，
 *    获得类型覆盖；生成逻辑全部确定性（FNV-1a 种子 + mulberry32 + Fisher-Yates）
 *  - 执行序红线（PLAN.md:125）：本库只做「证据 → 词卡」「词卡 → 模板题」，
 *    不做语义判断；reviewStatus 仅由 assembleWordCard 的 sign 参数决定，
 *    未签署 = ai-draft，不得绕过签署进 verified
 */
import type {
  ClozeQuestion,
  MeaningMcq,
  MorphemeMatch,
  Pos,
  Provenance,
  ReviewStatus,
  RootDefinition,
  SpellQuestion,
  ValidationError,
  WordCard,
} from '../src/types/schema';
import type {
  BatchDraft,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from './draft-types';
import type { ClozeNote } from '../data/cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../data/roots.memory.gen-nat-cog';
// 纯类型模块：不引入 fetch 脚本的 node API 与其 void main()
import type { EtymologyCacheEntry } from './etymology-types';

export type { EtymologyCacheEntry };

// ─────────────────────── 确定性随机（与 session.ts 同算法） ───────────────────────

/** FNV-1a 32 位：字符串 → 种子（同 id → 同打乱顺序） */
function hashString(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** mulberry32：确定性 PRNG，种子 → [0,1) */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates + id 哈希种子：同 seed 可复现（坏题回溯/测试断言） */
export function seededShuffle<T>(items: readonly T[], seed: string): T[] {
  const out = [...items];
  const rand = mulberry32(hashString(seed));
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ─────────────────────── 候选池（MCQ / cloze 共用） ───────────────────────

export interface McqCandidate {
  id: string;
  surface: string;
  gloss: string;
  rootIds: string[];
}

export interface ClozeCandidate {
  id: string;
  surface: string;
  pos: Pos;
  rootIds: string[];
}

/** surface 是否以整词形式出现在语境句中（避免干扰项在句内泄露/干扰） */
export function surfaceInSentence(sentence: string, surface: string): boolean {
  const esc = surface.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${esc}\\b`, 'i').test(sentence);
}

const sharesRoot = (a: { rootIds: string[] }, b: { rootIds: string[] }): boolean =>
  a.rootIds.some((r) => b.rootIds.includes(r));

/**
 * MCQ 干扰项：同根词释义优先、跨根次之；排除自身与重复释义；
 * 组内确定性洗牌。返回候选（可能少于 n——由 validateBatchShape 拦截）。
 */
export function pickMcqDistractors(
  word: McqCandidate,
  pool: readonly McqCandidate[],
  n = 3,
): McqCandidate[] {
  const eligible = pool.filter((c) => c.id !== word.id && c.gloss !== word.gloss);
  const seenGloss = new Set([word.gloss]);
  const distinct = eligible.filter((c) => {
    if (seenGloss.has(c.gloss)) return false;
    seenGloss.add(c.gloss);
    return true;
  });
  const same = distinct.filter((c) => sharesRoot(c, word));
  const cross = distinct.filter((c) => !sharesRoot(c, word));
  return [
    ...seededShuffle(same, `mcq-pick:${word.id}`),
    ...seededShuffle(cross, `mcq-pick:${word.id}:cross`),
  ].slice(0, n);
}

/**
 * Cloze 干扰项：**异词性**（assertClozeUnique 硬规则：同词性即破坏唯一解），
 * 句中已出现的 surface 排除；同根异词性优先、跨根次之，组内确定性洗牌。
 */
export function pickClozeDistractors(
  word: ClozeCandidate & { pos: Pos },
  pool: readonly ClozeCandidate[],
  sentence: string,
  n = 3,
): ClozeCandidate[] {
  const eligible = pool.filter(
    (c) =>
      c.id !== word.id &&
      c.pos !== word.pos &&
      !surfaceInSentence(sentence, c.surface),
  );
  const same = eligible.filter((c) => sharesRoot(c, word));
  const cross = eligible.filter((c) => !sharesRoot(c, word));
  return [
    ...seededShuffle(same, `cloze-pick:${word.id}`),
    ...seededShuffle(cross, `cloze-pick:${word.id}:cross`),
  ].slice(0, n);
}

/**
 * morpheme-match 干扰意象：其他词根的 coreImage，去重（含目标意象），
 * 确定性洗牌后全部返回（调用方取前 3 并校验数量）。
 */
export function pickMorphemeDistractors(
  root: RootDefinition,
  allRoots: readonly RootDefinition[],
): string[] {
  const seen = new Set([root.coreImage]);
  const out: string[] = [];
  for (const r of seededShuffle(
    allRoots.filter((x) => x.id !== root.id),
    `mm-pick:${root.id}`,
  )) {
    if (seen.has(r.coreImage)) continue;
    seen.add(r.coreImage);
    out.push(r.coreImage);
  }
  return out;
}

// ─────────────────────── 词卡组装（draft + evidence → WordCard） ───────────────────────

export interface WordAssembleOptions {
  /** 组装时间（ISO 8601），写入 provenance.generatedAt */
  generatedAt: string;
  /** 词源比对执行者/日期，写入 verification.checkedBy/At */
  evidenceCheckedBy: string;
  evidenceCheckedAt: string;
  /** --sign 显式签署：reviewStatus=verified 并记 provenance.reviewedBy/At */
  sign?: { by: string; at: string };
}

/**
 * 草稿语义层 + Wiktionary 证据 → WordCard（机械填入，零语义判断）。
 * 证据不全（缺词源原文 / 缺 uk 或 us IPA）直接抛错——闸门前置于组装，
 * 绝不产出缺字段的卡。reviewStatus：签署→verified，否则 ai-draft。
 */
export function assembleWordCard(
  draft: DraftWord,
  evidence: EtymologyCacheEntry,
  rootId: string,
  opts: WordAssembleOptions,
): WordCard {
  const surface = draft.surface;
  if (!evidence.etymology) {
    throw new Error(`${surface}: 证据缺词源原文（source-quote 引文不可为空）`);
  }
  const uk = evidence.ipa?.uk?.trim();
  const us = evidence.ipa?.us?.trim();
  if (!uk || !us) {
    throw new Error(`${surface}: 证据缺 IPA（uk/us 必须齐备，发音闸门依赖）`);
  }
  const provenance: Provenance = {
    generatedBy: 'assemble-batch@round5',
    generatedAt: opts.generatedAt,
    sources: [`Wiktionary '${surface}'`],
    ...(opts.sign ? { reviewedBy: opts.sign.by, reviewedAt: opts.sign.at } : {}),
  };
  return {
    id: surface.toLowerCase(),
    surface,
    ipa: { uk, us },
    pos: draft.pos,
    rootIds: [rootId],
    cefr: draft.cefr,
    frequencyRank: draft.frequencyRank,
    difficulty: draft.difficulty,
    gloss: draft.gloss,
    decomposition: draft.decomposition,
    morphemeGloss: draft.morphemeGloss,
    mnemonic: draft.mnemonic,
    examples: draft.examples,
    collocations: draft.collocations,
    synonyms: draft.synonyms,
    ...(draft.antonyms ? { antonyms: draft.antonyms } : {}),
    cognates: draft.cognates,
    ...(draft.irregularities ? { irregularities: [...draft.irregularities] } : {}),
    provenance,
    verification: {
      method: 'source-quote',
      quote: evidence.etymology,
      sourceUrl: evidence.url,
      checkedBy: opts.evidenceCheckedBy,
      checkedAt: opts.evidenceCheckedAt,
    },
    reviewStatus: opts.sign ? 'verified' : 'ai-draft',
  };
}

// ─────────────────────── 模板出题（WordCard → Question） ───────────────────────

export interface QuestionMeta {
  generatorVersion: string;
  provenance: Provenance;
  reviewStatus: ReviewStatus;
}

const metaOf = (meta: QuestionMeta) => ({
  generatorVersion: meta.generatorVersion,
  provenance: meta.provenance,
  reviewStatus: meta.reviewStatus,
});

/** meaning-mcq：正确项 + 3 干扰释义，optionWordIds 与 options 严格同位 */
export function generateMeaningMcq(
  word: WordCard,
  pool: readonly McqCandidate[],
  meta: QuestionMeta,
): MeaningMcq {
  const distractors = pickMcqDistractors(word, pool);
  if (distractors.length < 3) {
    throw new Error(`${word.surface}: MCQ 干扰项不足 3（同根/跨根释义池枯竭）`);
  }
  const pairs: Array<[string, string]> = [
    [word.id, word.gloss],
    ...distractors.map((d): [string, string] => [d.id, d.gloss]),
  ];
  const shuffled = seededShuffle(pairs, `mcq-opt:${word.id}`);
  const optionWordIds = shuffled.map((p) => p[0]);
  return {
    id: `mcq-${word.id}`,
    type: 'meaning-mcq',
    wordIds: [word.id],
    rootIds: word.rootIds,
    difficulty: word.difficulty,
    ...metaOf(meta),
    stem: word.surface,
    options: shuffled.map((p) => p[1]),
    optionWordIds,
    correctIndex: optionWordIds.indexOf(word.id),
  };
}

/** spell：中文释义 + 词根提示（root = 看） → 拼出英文 */
export function generateSpell(
  word: WordCard,
  root: RootDefinition,
  meta: QuestionMeta,
): SpellQuestion {
  return {
    id: `spell-${word.id}`,
    type: 'spell',
    wordIds: [word.id],
    rootIds: word.rootIds,
    difficulty: word.difficulty,
    ...metaOf(meta),
    clueZh: word.gloss,
    rootHint: `${root.id} = ${root.coreImage}`,
    accepted: [word.surface],
  };
}

/** cloze：异词性干扰项保证唯一解；干扰项与正确词 surface 均不得出现在句中 */
export function generateCloze(
  word: WordCard,
  sentence: string,
  pool: readonly ClozeCandidate[],
  meta: QuestionMeta,
): ClozeQuestion {
  if (!/_{4,}/.test(sentence)) {
    throw new Error(`${word.surface}: cloze 句缺少 ____ 空位`);
  }
  if (surfaceInSentence(sentence, word.surface)) {
    throw new Error(`${word.surface}: cloze 句含正确词 surface（答案泄露）`);
  }
  const distractors = pickClozeDistractors(word, pool, sentence);
  if (distractors.length < 3) {
    throw new Error(`${word.surface}: cloze 异词性干扰项不足 3`);
  }
  const ns = word.rootIds[0];
  if (!ns) throw new Error(`${word.surface}: 词条无 rootIds，cloze 无法命名空间化`);
  const options = seededShuffle(
    [word.id, ...distractors.map((d) => d.id)],
    `cloze-opt:${word.id}`,
  );
  return {
    id: `cloze-${ns}-${word.id}`,
    type: 'cloze',
    wordIds: [word.id],
    rootIds: word.rootIds,
    difficulty: word.difficulty,
    ...metaOf(meta),
    sentence,
    requiredPos: word.pos,
    correctWordId: word.id,
    options,
  };
}

/** morpheme-match：根 id → 核心意象，4 选 1（词性/释义不可见） */
export function generateMorphemeMatch(
  root: RootDefinition,
  allRoots: readonly RootDefinition[],
  meta: QuestionMeta,
): MorphemeMatch {
  const distractors = pickMorphemeDistractors(root, allRoots).slice(0, 3);
  if (distractors.length < 3) {
    throw new Error(`${root.id}: morpheme-match 其他根核心意象不足 3`);
  }
  const options = seededShuffle(
    [root.coreImage, ...distractors],
    `mm-opt:${root.id}`,
  );
  return {
    id: `mm-${root.id}`,
    type: 'morpheme-match',
    wordIds: [],
    rootIds: [root.id],
    difficulty: 1,
    ...metaOf(meta),
    stem: root.id,
    options,
    correctIndex: options.indexOf(root.coreImage),
  };
}

// ─────────────────────── 批次形状前置校验 ───────────────────────

export interface ShapeContext {
  root: RootDefinition;
  /** 既有批次词卡（干扰项/唯一性池） */
  existingPool: readonly WordCard[];
  allRoots: readonly RootDefinition[];
  existingWordIds: ReadonlySet<string>;
  existingQuestionIds: ReadonlySet<string>;
  existingSurfaces: ReadonlySet<string>;
  /**
   * 本组全部 surface（D15 M2 组模式）：cognate 合法池扩展到「已落盘 + 本组」，
   * 与 validateDraftGroupQuality 口径一致。缺省 = 仅自有批次 + 已落盘。
   */
  groupSurfaces?: ReadonlySet<string>;
}

interface Candidate extends McqCandidate, ClozeCandidate {}

const toCandidate = (w: {
  id: string;
  surface: string;
  pos: Pos;
  gloss: string;
  rootIds: string[];
}): Candidate => ({
  id: w.id,
  surface: w.surface,
  pos: w.pos,
  gloss: w.gloss,
  rootIds: w.rootIds,
});

const draftToCandidate = (d: DraftWord, rootId: string): Candidate =>
  toCandidate({
    id: d.surface.toLowerCase(),
    surface: d.surface,
    pos: d.pos,
    gloss: d.gloss,
    rootIds: [rootId],
  });

/**
 * 组装前拦截：证据缺失、id 冲突、干扰项池不足（cloze 为异词性池）。
 * 与生成器共用 pick* 函数，保证「校验通过的形状 = 生成器可产出的形状」。
 */
export function validateBatchShape(
  draft: BatchDraft,
  evidence: Record<string, EtymologyCacheEntry>,
  ctx: ShapeContext,
): ValidationError[] {
  const errors: ValidationError[] = [];
  const rootId = ctx.root.id;

  if (draft.rootId !== rootId) {
    errors.push({
      path: `draft.rootId`,
      message: `草稿 rootId=${draft.rootId} 与目标词根 ${rootId} 不符`,
    });
  }
  if (draft.words.length === 0) {
    errors.push({ path: 'draft.words', message: '批次无词条' });
    return errors;
  }

  const surfaces = draft.words.map((w) => w.surface);
  const lowerSurfaces = surfaces.map((s) => s.toLowerCase());
  const draftSurfaceSet = new Set(lowerSurfaces);
  const seenSurfaces = new Set<string>();
  for (const s of lowerSurfaces) {
    if (seenSurfaces.has(s)) {
      errors.push({ path: `draft.words.${s}`, message: `surface 重复：${s}` });
    }
    seenSurfaces.add(s);
  }

  // 词条 id 冲突 + 证据齐备性
  for (const word of draft.words) {
    const key = word.surface.toLowerCase();
    if (ctx.existingWordIds.has(key)) {
      errors.push({
        path: `word.${key}`,
        message: `词条 id 与既有批次冲突：${key}`,
      });
    }
    const ev = evidence[key];
    if (!ev) {
      errors.push({
        path: `evidence.${key}`,
        message: '无证据缓存（先跑 fetch-etymology --words=<draft>）',
      });
      continue;
    }
    if (!ev.etymology) {
      errors.push({ path: `evidence.${key}.etymology`, message: '缺词源原文引文' });
    }
    if (!ev.ipa?.uk || !ev.ipa?.us) {
      errors.push({
        path: `evidence.${key}.ipa`,
        message: `IPA 不齐（uk=${ev.ipa?.uk ?? '缺'}, us=${ev.ipa?.us ?? '缺'}）`,
      });
    }
  }

  // CEFR 进阶门槛：≤B2 必须显式标注教学理由（schema validateWordCard 同款口径）
  for (const word of draft.words) {
    const key = word.surface.toLowerCase();
    if (cefrRank(word.cefr) <= cefrRank('B2')) {
      const marked = word.irregularities?.some((s) =>
        s.startsWith('root-teaching-required'),
      );
      if (!marked) {
        errors.push({
          path: `word.${key}.cefr`,
          message: `CEFR ${word.cefr} 词必须在 irregularities 首位标注 root-teaching-required：<教学理由>`,
        });
      }
    }
  }

  // cognates 必须落在「本批次 + 既有词条 + 本组」内（悬空 = 下游 warning）
  for (const word of draft.words) {
    for (const c of word.cognates) {
      const inGroup = ctx.groupSurfaces?.has(c.toLowerCase()) ?? false;
      if (!ctx.existingSurfaces.has(c) && !draftSurfaceSet.has(c.toLowerCase()) && !inGroup) {
        errors.push({
          path: `word.${word.surface}.cognates`,
          message: `同根词 ${c} 不在本批次、既有词表或本组内`,
        });
      }
    }
  }

  // 生成题目 id 与既有题库冲突
  const generatedQuestionIds: string[] = [];
  for (const word of draft.words) {
    const id = word.surface.toLowerCase();
    generatedQuestionIds.push(`mcq-${id}`, `spell-${id}`, `cloze-${rootId}-${id}`);
  }
  generatedQuestionIds.push(`mm-${rootId}`);
  for (const qid of generatedQuestionIds) {
    if (ctx.existingQuestionIds.has(qid)) {
      errors.push({ path: `question.${qid}`, message: `题目 id 与既有题库冲突：${qid}` });
    }
  }

  // 全量候选池 = 既有词 + 本批草稿（形状校验阶段无需装配完整词卡）
  const pool: Candidate[] = [
    ...ctx.existingPool.map(toCandidate),
    ...draft.words.map((w) => draftToCandidate(w, rootId)),
  ];

  // MCQ 干扰项池（释义去重后 ≥3）
  for (const word of draft.words) {
    const c = draftToCandidate(word, rootId);
    const n = pickMcqDistractors(c, pool).length;
    if (n < 3) {
      errors.push({
        path: `mcq.${c.id}`,
        message: `MCQ 干扰项不足 3（可用 ${n}）`,
      });
    }
  }

  // cloze：词性隔离（异词性池 ≥3）、空位、答案不泄露、wordId 有效
  const seenClozeWords = new Set<string>();
  for (const c of draft.cloze) {
    const key = c.wordId.toLowerCase();
    if (seenClozeWords.has(key)) {
      errors.push({ path: `cloze.${key}`, message: `cloze 重复考查同一词：${key}` });
    }
    seenClozeWords.add(key);
    if (!draftSurfaceSet.has(key)) {
      errors.push({ path: `cloze.${key}`, message: `cloze wordId ${c.wordId} 不在本批次词条中` });
      continue;
    }
    const word = draft.words.find((w) => w.surface.toLowerCase() === key)!;
    if (!/_{4,}/.test(c.sentence)) {
      errors.push({ path: `cloze.${key}.sentence`, message: '语境句缺少 ____ 空位' });
      continue;
    }
    if (surfaceInSentence(c.sentence, word.surface)) {
      errors.push({
        path: `cloze.${key}.sentence`,
        message: `语境句含正确词 ${word.surface}（答案泄露）`,
      });
    }
    const cand = draftToCandidate(word, rootId);
    const n = pickClozeDistractors(cand, pool, c.sentence).length;
    if (n < 3) {
      errors.push({
        path: `cloze.${key}.options`,
        message: `异词性干扰项不足 3（可用 ${n}；同词性候选破坏唯一解）`,
      });
    }
  }

  // morpheme-match 意象池 ≥3（去重后）
  const mmDistractors = pickMorphemeDistractors(ctx.root, ctx.allRoots).length;
  if (mmDistractors < 3) {
    errors.push({
      path: `mm.${rootId}`,
      message: `其他词根核心意象去重后不足 3（可用 ${mmDistractors}）`,
    });
  }

  return errors;
}

// ─────────────────────── 解析/记忆装配 + 组质量闸门（D15 M2） ───────────────────────

/** CEFR 等级序（数值越大越高级） */
export function cefrRank(cefr: string): number {
  const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const i = order.indexOf(cefr);
  return i < 0 ? -1 : i;
}

export interface SemanticAssembleOptions {
  generatedAt: string;
  generatedBy: string;
  sources: string[];
}

/**
 * DraftClozeNote + rootId → ClozeNote（机械派生 questionId = cloze-<rootId>-<wordId>，
 * 与 generateCloze 的 id 命名空间一致）。reviewStatus 恒为 'ai-draft'：
 * 解析/记忆是 Claude 教学语义，不在证据+签署车道内（M2 预期 96 warnings 口径）。
 */
export function assembleClozeNote(
  draft: DraftClozeNote,
  rootId: string,
  opts: SemanticAssembleOptions,
): ClozeNote {
  return {
    questionId: `cloze-${rootId}-${draft.wordId.toLowerCase()}`,
    translation: draft.translation,
    explanation: draft.explanation,
    reviewStatus: 'ai-draft',
    provenance: {
      generatedBy: opts.generatedBy,
      generatedAt: opts.generatedAt,
      sources: opts.sources,
    },
  };
}

/** DraftRootMemory + rootId → RootMemoryEntry（ai-draft，理由同上） */
export function assembleRootMemory(
  draft: DraftRootMemory,
  rootId: string,
  opts: SemanticAssembleOptions,
): RootMemoryEntry {
  return {
    rootId,
    senses: draft.senses.map((s) => ({
      sense: s.sense,
      gloss: s.gloss,
      hook: s.hook,
      ...(s.words ? { words: s.words.map((w) => w.toLowerCase()) } : {}),
    })),
    memoryHook: draft.memoryHook,
    analogies: draft.analogies,
    reviewStatus: 'ai-draft',
    provenance: {
      generatedBy: opts.generatedBy,
      generatedAt: opts.generatedAt,
      sources: opts.sources,
    },
  };
}

export interface DraftQualityContext {
  /** M1 台账本组切片：每个目标根及其 5 个 surface（覆盖缺口的事实源） */
  expectedRoots: ReadonlyArray<{ rootId: string; surfaces: readonly string[] }>;
  /** 已落盘词表 surface（cognate 合法池下界） */
  existingSurfaces: ReadonlySet<string>;
}

export interface DraftQualityReport {
  errors: ValidationError[];
  warnings: ValidationError[];
}

function hasWholeWord(haystack: string, needle: string): boolean {
  return surfaceInSentence(haystack, needle);
}

/**
 * 组草稿质量闸门（D15 M2，validate-drafts CLI 的纯核）。
 *
 * error（阻断）：覆盖缺口（根/词/cloze/解析/记忆）、拆解无 root 词素、
 *   CEFR 违规（≤B2 无 root-teaching-required）、difficulty 非法（∉ {1,2,3}）、
 *   cognate 越池、重复 surface。
 * warning（进审核队列）：例句搭配缺目标词、重复助记、词性单一、句长、解析过短。
 */
export function validateDraftGroupQuality(
  group: DraftGroup,
  ctx: DraftQualityContext,
): DraftQualityReport {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];
  const err = (path: string, message: string): void => {
    errors.push({ path, message });
  };
  const warn = (path: string, message: string): void => {
    warnings.push({ path, message });
  };

  const expectedByRoot = new Map(ctx.expectedRoots.map((e) => [e.rootId, e]));
  const groupRootIds = group.drafts.map((d) => d.rootId);
  const seenRoots = new Set<string>();
  for (const rid of groupRootIds) {
    if (seenRoots.has(rid)) err(`group.${rid}`, '组内重复起草同一根');
    seenRoots.add(rid);
    if (!expectedByRoot.has(rid)) {
      err(`group.${rid}`, '起草了非本组目标根（不在 expectedRoots）');
    }
  }
  for (const rid of expectedByRoot.keys()) {
    if (!seenRoots.has(rid)) err(`group.${rid}`, '覆盖缺口：目标根未起草');
  }

  const allGroupSurfaces = new Set<string>();
  for (const draft of group.drafts) {
    for (const w of draft.words) allGroupSurfaces.add(w.surface.toLowerCase());
  }

  for (const [ri, draft] of group.drafts.entries()) {
    const base = `drafts[${ri}](${draft.rootId})`;
    const expected = expectedByRoot.get(draft.rootId);

    // surface 唯一（组级，大小写不敏感）
    const seenLocal = new Set<string>();
    for (const w of draft.words) {
      const key = w.surface.toLowerCase();
      if (seenLocal.has(key)) err(`${base}.words.${key}`, '重复 surface');
      seenLocal.add(key);
    }

    // 覆盖缺口：与台账切片逐词比对
    if (expected) {
      const expectedSet = new Set(expected.surfaces.map((s) => s.toLowerCase()));
      const draftedSet = new Set(draft.words.map((w) => w.surface.toLowerCase()));
      for (const s of expectedSet) {
        if (!draftedSet.has(s)) err(`${base}.words.${s}`, '覆盖缺口：台账词未起草');
      }
      for (const s of draftedSet) {
        if (!expectedSet.has(s)) err(`${base}.words.${s}`, '覆盖溢出：起草了台账外的词');
      }
      if (draft.words.length !== expected.surfaces.length) {
        err(`${base}.words`, `词条数 ${draft.words.length} ≠ 台账 ${expected.surfaces.length}`);
      }
    }

    // 逐词：拆解 root 词素、CEFR、difficulty、cognate 池、例句/搭配、助记
    const mnemonics = new Map<string, string>();
    for (const w of draft.words) {
      const wpath = `${base}.words.${w.surface.toLowerCase()}`;

      const rootMorphemes = w.decomposition.filter((m) => m.type === 'root');
      if (rootMorphemes.length !== 1) {
        err(`${wpath}.decomposition`, `必须恰好含 1 个 root 词素（实为 ${rootMorphemes.length}）`);
      }

      if (!['n', 'v', 'adj', 'adv'].includes(w.pos)) {
        err(`${wpath}.pos`, `非法词性：${String(w.pos)}`);
      }
      const rank = cefrRank(w.cefr);
      if (rank < 0) {
        err(`${wpath}.cefr`, `非法 CEFR：${String(w.cefr)}`);
      } else if (rank <= cefrRank('B2')) {
        const marked = w.irregularities?.some((s) =>
          s.startsWith('root-teaching-required'),
        );
        if (!marked) {
          err(`${wpath}.cefr`, `CEFR ${w.cefr} 词必须标注 root-teaching-required：<教学理由>`);
        }
      }

      // difficulty 前移拦截（D20 后置硬化，wave-5 实测教训）：tsx 擦除类型、validate-drafts
      // 不做类型检查，worker 写 4/5 会 0 error 放行直到末尾 tsc 才暴露——彼时批次已装配落盘，
      // 改草稿令 inputsHash 失效、被迫 --rebuild-from 级联。故在此以运行时值硬检。
      const d = w.difficulty as number;
      if (d !== 1 && d !== 2 && d !== 3) {
        err(`${wpath}.difficulty`, `非法难度：${String(w.difficulty)}（须 1 | 2 | 3）`);
      }

      for (const c of w.cognates) {
        const key = c.toLowerCase();
        if (!ctx.existingSurfaces.has(c) && !allGroupSurfaces.has(key)) {
          err(`${wpath}.cognates`, `同根词 ${c} 越池（不在已落盘词表或本组）`);
        }
      }

      const inExamples = w.examples.some((e) => hasWholeWord(e.en, w.surface));
      const inCollocations = w.collocations.some((c) => hasWholeWord(c, w.surface));
      if (!inExamples && !inCollocations) {
        warn(`${wpath}.examples`, '例句与搭配均未出现目标词（整词）');
      }

      const mkey = w.mnemonic.trim().toLowerCase();
      if (mnemonics.has(mkey)) {
        warn(`${wpath}.mnemonic`, `助记与 ${mnemonics.get(mkey)} 重复`);
      } else {
        mnemonics.set(mkey, w.surface);
      }
    }

    // 词性单一（组级仅在本根内报一次即可，汇总在末尾另报）

    // cloze 覆盖：每词恰好 1 条；句长与答案泄露
    const clozeByWord = new Map<string, number>();
    for (const [ci, c] of draft.cloze.entries()) {
      const key = c.wordId.toLowerCase();
      clozeByWord.set(key, (clozeByWord.get(key) ?? 0) + 1);
      if (!seenLocal.has(key)) {
        err(`${base}.cloze[${ci}].wordId`, `wordId ${c.wordId} 不在本根词条中`);
        continue;
      }
      if (!/_{4,}/.test(c.sentence)) {
        err(`${base}.cloze[${ci}].sentence`, '语境句缺少 ____ 空位');
      }
      const word = draft.words.find((w) => w.surface.toLowerCase() === key)!;
      if (surfaceInSentence(c.sentence, word.surface)) {
        err(`${base}.cloze[${ci}].sentence`, `语境句含正确词 ${word.surface}（答案泄露）`);
      }
      const wc = c.sentence.trim().split(/\s+/).length;
      if (wc > 35) warn(`${base}.cloze[${ci}].sentence`, `语境句过长（${wc} 词 > 35）`);
    }
    for (const w of draft.words) {
      const key = w.surface.toLowerCase();
      const n = clozeByWord.get(key) ?? 0;
      if (n === 0) err(`${base}.cloze.${key}`, '覆盖缺口：词条无 cloze 考查');
      else if (n > 1) err(`${base}.cloze.${key}`, `cloze 重复 ${n} 条（应恰好 1）`);
    }

    // 解析覆盖 + 过短
    const notes = draft.clozeNotes ?? [];
    const noteByWord = new Map<string, number>();
    for (const [ni, n] of notes.entries()) {
      const key = n.wordId.toLowerCase();
      noteByWord.set(key, (noteByWord.get(key) ?? 0) + 1);
      if (!seenLocal.has(key)) {
        err(`${base}.clozeNotes[${ni}].wordId`, `wordId ${n.wordId} 不在本根词条中`);
      }
      if (n.explanation.trim().length < 60) {
        warn(`${base}.clozeNotes[${ni}].explanation`,
          `解析过短（${n.explanation.trim().length} 字 < 60）`);
      }
    }
    for (const w of draft.words) {
      const key = w.surface.toLowerCase();
      const n = noteByWord.get(key) ?? 0;
      if (n === 0) err(`${base}.clozeNotes.${key}`, '覆盖缺口：cloze 无对应解析');
      else if (n > 1) err(`${base}.clozeNotes.${key}`, `解析重复 ${n} 条（应恰好 1）`);
    }

    // 根记忆必需
    if (!draft.rootMemory || draft.rootMemory.senses.length === 0) {
      err(`${base}.rootMemory`, '覆盖缺口：缺少根记忆草稿（senses 至少 1 条）');
    }
  }

  // 组级：词性单一
  const posSet = new Set(group.drafts.flatMap((d) => d.words.map((w) => w.pos)));
  if (posSet.size === 1) {
    warn('group.pos', `组内词性单一（全部 ${[...posSet][0]}）`);
  }

  return { errors, warnings };
}

// ─────────────────────── 组批次模块渲染（M0 · 确定性纯函数） ───────────────────────

/** renderGroupModule 输入：单个 data/batches/group-NN.ts 的全部装配产物 */
export interface GroupModuleInput {
  groupId: string;
  words: WordCard[];
  questions: (import('../src/types/schema').Question)[];
  clozeNotes: import('../data/cloze.notes.gen-nat-cog').ClozeNote[];
  rootMemories: import('../data/roots.memory.gen-nat-cog').RootMemoryEntry[];
  generatedBy: string;
  generatedAt: string;
}

/**
 * 渲染组批次模块源码（供 assemble-batch --apply 落盘）。
 * 确定性：同输入同串；JSON 字段顺序 = 对象字面量顺序；无墙钟（时间来自入参）。
 */
export function renderGroupModule(input: GroupModuleInput): string {
  const lines: string[] = [];
  lines.push('/**');
  lines.push(` * 组批次 ${input.groupId}（自动生成：${input.generatedBy} · ${input.generatedAt}）——禁止手改。`);
  lines.push(
    ` * 词条 ${input.words.length} · 题目 ${input.questions.length} · 语境解析 ${input.clozeNotes.length} · 根记忆 ${input.rootMemories.length}；` +
      '草稿 → 证据 → 模板 → 闸门 → 签署后落盘。',
  );
  lines.push(' */');
  lines.push("import type { Question, WordCard } from '../../src/types/schema';");
  lines.push("import type { ClozeNote } from '../cloze.notes.gen-nat-cog';");
  lines.push("import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';");
  lines.push('');
  const elemType: Record<string, string> = {
    WORDS: 'WordCard',
    QUESTIONS: 'Question',
    CLOZE_NOTES: 'ClozeNote',
    ROOT_MEMORIES: 'RootMemoryEntry',
  };
  const arr = (name: keyof typeof elemType, xs: unknown[]): string[] => [
    `export const ${name}: ${elemType[name]}[] =`,
    `  ${JSON.stringify(xs, null, 2)};`,
    '',
  ];
  lines.push(...arr('WORDS', input.words));
  lines.push(...arr('QUESTIONS', input.questions));
  lines.push(...arr('CLOZE_NOTES', input.clozeNotes));
  lines.push(...arr('ROOT_MEMORIES', input.rootMemories));
  return lines.join('\n');
}
