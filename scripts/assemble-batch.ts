/**
 * Pipeline A-3：批次组装器（D14 M3c · D15 M2 泛化）。
 *
 *   npx tsx scripts/assemble-batch.ts --draft=data/drafts/group-01.draft.ts --sign --apply
 *     → 校验组 → 每根 validateBatchShape → 证据装配词卡 → 模板出题
 *     → 解析/记忆装配 → 题目/解析/记忆闸门 → 评审抽样打印
 *     → 写 data/batches/<groupId>.ts + 更新 manifest + 重生成 index
 *   npx tsx scripts/assemble-batch.ts --draft=<BATCH_DRAFT 模块>   # legacy 单根模式（spect）
 *
 * 设计约束：
 *  - 薄壳：CLI/IO 在本文件，逻辑在 batch-lib / batch-manifest 纯函数（vitest 可覆盖）
 *  - 执行序红线：草稿语义 → 机械证据 → 模板出题 → 闸门 → 签署；未过闸门拒绝写盘
 *  - --apply 必须带 --sign；解析/记忆恒 ai-draft（不在证据+签署车道）
 *  - 确定性：同 draft + 同 evidence + 同 manifest → 逐字节相同输出
 *  - 幂等：已落盘的同名词来源自动自排除（重跑 --apply 后 git diff 为空）
 *  - 现有池从 manifest 聚合（不再写死 batch1）；时间一律取 pipeline-config
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import type { ClozeNote } from '../data/cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../data/roots.memory.gen-nat-cog';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import type {
  Provenance,
  Question,
  RootDefinition,
  ValidationError,
  WordCard,
} from '../src/types/schema';
import {
  assertClozeUnique,
  validateQuestion,
  validateWordCard,
  type ClozeQuestion,
} from '../src/types/schema';
import { validateClozeNotes, validateRootMemory } from '../src/lib/data';
import {
  assembleClozeNote,
  assembleRootMemory,
  assembleWordCard,
  generateCloze,
  generateMeaningMcq,
  generateMorphemeMatch,
  generateSpell,
  renderGroupModule,
  seededShuffle,
  validateBatchShape,
  type EtymologyCacheEntry,
  type QuestionMeta,
  type SemanticAssembleOptions,
  type ShapeContext,
} from './batch-lib';
import {
  validateManifest,
  type BatchManifest,
  type ManifestSource,
} from './batch-manifest';
import { generateIndex } from './gen-batch-index';
import {
  EVIDENCE_CHECKED_AT,
  EVIDENCE_CHECKED_BY,
  GENERATED_AT,
  GENERATOR_VERSION,
  ROUND_ID,
  SIGNER,
} from './pipeline-config';
import type { BatchDraft, DraftGroup } from './draft-types';

const MANIFEST_PATH = 'data/batches/manifest.json';
const GROUP_OUT_DIR = 'data/batches';
const ASSEMBLE_GENERATOR = 'assemble-batch@round6-D15';
const DEFAULT_REVIEW_SAMPLE = 5;

/** legacy 单根模式的缺省输出（仅 BATCH_DRAFT 模式使用） */
const LEGACY_DEFAULTS = {
  wordsOut: 'data/words.batch2-spect.ts',
  questionsOut: 'data/questions.batch2-spect.ts',
} as const;

interface Args {
  draftPath?: string;
  evidencePath: string;
  sign: boolean;
  apply: boolean;
  reviewSample: number;
  wordsOut?: string;
  questionsOut?: string;
  /** 级联重建期间：这些根的旧语境题将被本波重生成，跳过其干扰项中间态检查 */
  skipLandedClozeRoots: Set<string>;
}

function parseArgs(argv: string[]): Args {
  const args: Args = {
    evidencePath: 'data/cache/etymology.json',
    sign: false,
    apply: false,
    reviewSample: DEFAULT_REVIEW_SAMPLE,
    skipLandedClozeRoots: new Set<string>(),
  };
  for (const arg of argv) {
    if (arg === '--sign') args.sign = true;
    else if (arg === '--apply') args.apply = true;
    else if (arg.startsWith('--draft=')) args.draftPath = arg.slice('--draft='.length);
    else if (arg.startsWith('--evidence=')) args.evidencePath = arg.slice('--evidence='.length);
    else if (arg.startsWith('--words-out=')) args.wordsOut = arg.slice('--words-out='.length);
    else if (arg.startsWith('--questions-out=')) {
      args.questionsOut = arg.slice('--questions-out='.length);
    } else if (arg.startsWith('--review-sample=')) {
      const n = Number(arg.slice('--review-sample='.length));
      if (!Number.isInteger(n) || n < 0) throw new Error(`--review-sample 非法：${arg}`);
      args.reviewSample = n;
    } else if (arg.startsWith('--skip-landed-cloze-roots=')) {
      for (const raw of arg.slice('--skip-landed-cloze-roots='.length).split(',')) {
        const rootId = raw.trim();
        if (rootId) args.skipLandedClozeRoots.add(rootId);
      }
    } else throw new Error(`未知参数：${arg}`);
  }
  if (!args.draftPath) {
    throw new Error('缺少 --draft=<module>（组模式：BATCH_GROUP；legacy：BATCH_DRAFT）');
  }
  return args;
}

const resolveFromCwd = (p: string): string => path.resolve(process.cwd(), p);

/** manifest module（无扩展名）→ 可动态 import 的绝对 .ts 路径 */
const modulePath = (m: string): string =>
  resolveFromCwd(m.endsWith('.ts') ? m : `${m}.ts`);

function printIssues(label: string, issues: readonly ValidationError[]): void {
  if (issues.length === 0) return;
  console.log(`\n${label} (${issues.length})：`);
  for (const e of issues) console.log(`  - [${e.path}] ${e.message}`);
}

/**
 * 从 manifest 聚合已落盘批次。
 * 自排除：与本草稿共享任一 surface 的来源 = 本草稿的已落盘版（幂等重跑前提，
 * 词 id 全局唯一 ⇒ surface 交集即可可靠识别同批次）。
 */
async function aggregateLanded(
  manifest: BatchManifest,
  draftSurfaces: readonly string[],
): Promise<{ words: WordCard[]; questions: Question[] }> {
  const surfaceSet = new Set(draftSurfaces.map((s) => s.toLowerCase()));
  const words: WordCard[] = [];
  const questions: Question[] = [];
  for (const src of manifest.sources) {
    const wmod = (await import(modulePath(src.words.module))) as Record<string, unknown>;
    const wArr = wmod[src.words.export] as WordCard[] | undefined;
    if (!Array.isArray(wArr)) {
      throw new Error(`manifest source ${src.id}: 导出 ${src.words.export} 不是数组`);
    }
    const isSelf = wArr.some((w) => surfaceSet.has(w.surface.toLowerCase()));
    if (isSelf) continue;
    words.push(...wArr);
    const qmod = (await import(modulePath(src.questions.module))) as Record<string, unknown>;
    const qArr = qmod[src.questions.export] as Question[] | undefined;
    if (!Array.isArray(qArr)) {
      throw new Error(`manifest source ${src.id}: 导出 ${src.questions.export} 不是数组`);
    }
    questions.push(...qArr);
  }
  return { words, questions };
}

/** 词卡 → 题目（每词 mcq+spell+cloze，每根 +1 morpheme-match） */
function assembleRootQuestions(
  draft: BatchDraft,
  cards: WordCard[],
  root: RootDefinition,
  pool: readonly WordCard[],
  meta: QuestionMeta,
): Question[] {
  const clozeByWord = new Map(draft.cloze.map((c) => [c.wordId.toLowerCase(), c.sentence]));
  const questions: Question[] = [];
  for (const word of cards) {
    questions.push(generateMeaningMcq(word, pool, meta));
    questions.push(generateSpell(word, root, meta));
    const sentence = clozeByWord.get(word.id);
    if (sentence === undefined) {
      throw new Error(`${word.surface}: 无对应 cloze 草稿句`);
    }
    questions.push(generateCloze(word, sentence, pool, meta));
  }
  questions.push(generateMorphemeMatch(root, ROOTS_SAMPLE, meta));
  return questions;
}

function questionMeta(draft: BatchDraft, sign: boolean, ctxLabel: string): QuestionMeta {
  const provenance: Provenance = {
    generatedBy: ASSEMBLE_GENERATOR,
    generatedAt: GENERATED_AT,
    sources: [`Wiktionary '${draft.rootId}' ${ctxLabel}`],
    ...(sign ? { reviewedBy: SIGNER.by, reviewedAt: SIGNER.at } : {}),
  };
  return {
    generatorVersion: GENERATOR_VERSION,
    provenance,
    reviewStatus: sign ? 'verified' : 'ai-draft',
  };
}

/** 题目 schema 闸门（单根） */
function questionGate(
  questions: readonly Question[],
  wordById: Map<string, WordCard>,
  landedCloze: readonly ClozeQuestion[],
  accumulatedCloze: readonly ClozeQuestion[],
  skippedLandedRoots: ReadonlySet<string>,
): ValidationError[] {
  const rootById = new Map(ROOTS_SAMPLE.map((r) => [r.id, r]));
  const errors: ValidationError[] = [];
  for (const q of questions) {
    errors.push(
      ...validateQuestion(q, wordById, rootById).map((e) => ({
        ...e,
        path: `question.${q.id}.${e.path}`,
      })),
    );
  }
  // 级联重建期间，skippedLandedRoots 的旧语境题会被本波逐组重生成，
  // 其干扰项对「中间态词表」的引用必然悬空 —— 逐组检查在此结构性失效，
  // 保留未重建根的已落盘语境题检查，终态全量校验交给末尾 validate:data。
  const retainedLandedCloze = landedCloze.filter(
    (q) => !q.rootIds.some((r) => skippedLandedRoots.has(r)),
  );
  const allCloze = [...retainedLandedCloze, ...accumulatedCloze, ...questions].filter(
    (q): q is ClozeQuestion => q.type === 'cloze',
  );
  errors.push(
    ...assertClozeUnique(allCloze, wordById).map((e) => ({
      ...e,
      path: `cloze.${e.path}`,
    })),
  );
  return errors;
}

function reviewSampleIds(
  groupId: string,
  n: number,
  words: readonly WordCard[],
  questions: readonly Question[],
): string[] {
  if (n === 0) return [];
  const pool = [...words.map((w) => w.id), ...questions.map((q) => q.id)];
  return seededShuffle(pool, `review-sample:${groupId}`).slice(0, n);
}

function printReviewSample(
  groupId: string,
  ids: readonly string[],
  words: readonly WordCard[],
  questions: readonly Question[],
): void {
  if (ids.length === 0) return;
  console.log(
    `\n评审抽样 ${groupId}：${ids.length} 项（确定性 seed=review-sample:${groupId}）—— --apply 前人工过目：`,
  );
  for (const id of ids) {
    const w = words.find((x) => x.id === id);
    const q = questions.find((x) => x.id === id);
    console.log(w ? JSON.stringify(w, null, 2) : q ? JSON.stringify(q, null, 2) : `?? ${id}`);
  }
}

// ─────────────────────── 组模式（D15 M2 主路径） ───────────────────────

interface GroupOutputs {
  words: WordCard[];
  questions: Question[];
  clozeNotes: ClozeNote[];
  rootMemories: RootMemoryEntry[];
}

async function runGroup(
  group: DraftGroup,
  args: Args,
  evidence: Record<string, EtymologyCacheEntry>,
  manifest: BatchManifest,
): Promise<void> {
  const groupId = group.groupId;
  if (!groupId || !/^group-[0-9]{2}$/.test(groupId)) {
    throw new Error(`BATCH_GROUP.groupId 非法（须 group-NN）：${JSON.stringify(groupId)}`);
  }
  if (group.drafts.length === 0) throw new Error(`${groupId}: drafts 为空`);

  const draftSurfaces = group.drafts.flatMap((d) => d.words.map((w) => w.surface));
  const groupSurfaces = new Set(draftSurfaces.map((s) => s.toLowerCase()));
  // 输入指纹（M4 陈旧检查）：组草稿文件 sha256；同文件任何改动 → 账本级联重建信号
  const inputsHash = createHash('sha256')
    .update(await readFile(resolveFromCwd(args.draftPath!), 'utf8'))
    .digest('hex');
  const landed = await aggregateLanded(manifest, draftSurfaces);

  const out: GroupOutputs = { words: [], questions: [], clozeNotes: [], rootMemories: [] };
  const existingWordIds = new Set(landed.words.map((w) => w.id));
  const existingQuestionIds = new Set(landed.questions.map((q) => q.id));
  const existingSurfaces = new Set(landed.words.map((w) => w.surface));
  const wordById = new Map(landed.words.map((w) => [w.id, w]));
  const landedCloze = landed.questions.filter(
    (q): q is ClozeQuestion => q.type === 'cloze',
  );

  const semanticOpts: SemanticAssembleOptions = {
    generatedAt: GENERATED_AT,
    generatedBy: `${ASSEMBLE_GENERATOR}:notes-memory`,
    sources: [`组草稿 ${args.draftPath}（${groupId}）`],
  };
  const rootById = new Map(ROOTS_SAMPLE.map((r) => [r.id, r]));
  const sign = args.sign ? SIGNER : undefined;

  interface RootAssembly {
    draft: BatchDraft;
    root: RootDefinition;
    cards: WordCard[];
  }

  // ── 阶段 A：全组形状/前置/证据词卡一次装配（wordById 先齐，
  //    否则已落盘组的 cloze 干扰项可能引用本组尚未处理根的词） ──
  const assemblies: RootAssembly[] = [];
  for (const draft of group.drafts) {
    const root = ROOTS_SAMPLE.find((r) => r.id === draft.rootId);
    if (!root) throw new Error(`词根 ${draft.rootId} 不在冻结清单`);

    const shapeCtx: ShapeContext = {
      root,
      existingPool: landed.words,
      allRoots: ROOTS_SAMPLE,
      existingWordIds,
      existingQuestionIds,
      existingSurfaces,
      groupSurfaces,
    };

    // ① 形状 + 证据齐备
    const shapeErrors = validateBatchShape(draft, evidence, shapeCtx);

    // ② 装配期前置 error（M2 新增）：每词必有 clozeNote、每根必有 rootMemory
    const preErrors: ValidationError[] = [];
    const wordKeys = new Set(draft.words.map((w) => w.surface.toLowerCase()));
    const noteCounts = new Map<string, number>();
    for (const n of draft.clozeNotes ?? []) {
      const k = n.wordId.toLowerCase();
      noteCounts.set(k, (noteCounts.get(k) ?? 0) + 1);
    }
    for (const key of wordKeys) {
      const n = noteCounts.get(key) ?? 0;
      if (n === 0) {
        preErrors.push({
          path: `draft.${draft.rootId}.clozeNotes.${key}`,
          message: '装配期缺 clozeNote（每词必有，否则下游解析死数据/缺口）',
        });
      } else if (n > 1) {
        preErrors.push({
          path: `draft.${draft.rootId}.clozeNotes.${key}`,
          message: `clozeNote 重复 ${n} 条（应恰好 1）`,
        });
      }
    }
    for (const key of noteCounts.keys()) {
      if (!wordKeys.has(key)) {
        preErrors.push({
          path: `draft.${draft.rootId}.clozeNotes.${key}`,
          message: 'clozeNote wordId 不在本根词条中',
        });
      }
    }
    if (!draft.rootMemory) {
      preErrors.push({
        path: `draft.${draft.rootId}.rootMemory`,
        message: '装配期缺 rootMemory（每根必有）',
      });
    }

    printIssues(`根 ${draft.rootId} 形状/前置错误`, [...shapeErrors, ...preErrors]);
    if (shapeErrors.length + preErrors.length > 0) {
      console.error(`\n拒绝组装 ${groupId}：先修复根 ${draft.rootId} 的形状/前置错误。`);
      process.exit(1);
    }

    // ③ 证据 → 词卡（本阶段全组装配完再进 wordById）
    const cards = draft.words.map((w) => {
      const ev = evidence[w.surface.toLowerCase()];
      const card = assembleWordCard(w, ev, root.id, {
        generatedAt: GENERATED_AT,
        evidenceCheckedBy: EVIDENCE_CHECKED_BY,
        evidenceCheckedAt: EVIDENCE_CHECKED_AT,
        sign,
      });
      const cardErrors = validateWordCard(card).map((e) => ({
        ...e,
        path: `card.${card.id}.${e.path}`,
      }));
      if (cardErrors.length > 0) {
        printIssues(`词卡闸门 ${card.surface}`, cardErrors);
        console.error('\n拒绝组装：词卡未通过 schema 闸门。');
        process.exit(1);
      }
      return card;
    });

    assemblies.push({ draft, root, cards });
    for (const c of cards) wordById.set(c.id, c);
  }

  // ── 阶段 B：逐根出题 + 解析/记忆 + 闸门（wordById 已含全组卡） ──
  for (const { draft, root, cards } of assemblies) {
    // ④ 模板出题（干扰项池 = 已落盘 + 本根卡，与形状校验同构）
    const pool = [...landed.words, ...cards];
    const meta = questionMeta(draft, args.sign, groupId);
    const questions = assembleRootQuestions(draft, cards, root, pool, meta);

    // ⑤ 解析/记忆装配（ai-draft）
    const notes = (draft.clozeNotes ?? []).map((n) =>
      assembleClozeNote(n, draft.rootId, semanticOpts),
    );
    const memory = assembleRootMemory(draft.rootMemory!, draft.rootId, semanticOpts);

    // ⑥ 题目/解析/记忆闸门
    const qErrors = questionGate(
      questions,
      wordById,
      landedCloze,
      out.questions,
      args.skipLandedClozeRoots,
    );
    printIssues(`根 ${draft.rootId} 题目闸门`, qErrors);
    if (qErrors.length > 0) {
      console.error('\n拒绝组装：模板题目未通过 schema 闸门。');
      process.exit(1);
    }

    const clozeIds = new Set(
      questions.filter((q): q is ClozeQuestion => q.type === 'cloze').map((q) => q.id),
    );
    const noteReport = validateClozeNotes(notes, clozeIds);
    const memReport = validateRootMemory([memory], rootById);
    const semanticErrors = [
      ...noteReport.errors.map((e) => ({ ...e, path: `note.${e.path}` })),
      ...memReport.errors.map((e) => ({ ...e, path: `memory.${e.path}` })),
    ];
    printIssues(`根 ${draft.rootId} 解析/记忆闸门`, semanticErrors);
    if (semanticErrors.length > 0) {
      console.error('\n拒绝组装：解析/记忆未通过闸门（validateClozeNotes/validateRootMemory）。');
      process.exit(1);
    }

    out.words.push(...cards);
    out.questions.push(...questions);
    out.clozeNotes.push(...notes);
    out.rootMemories.push(memory);

    const byType = (t: Question['type']) => questions.filter((q) => q.type === t).length;
    console.log(
      `根 ${draft.rootId}：词 ${cards.length} · mcq ${byType('meaning-mcq')} · spell ${byType('spell')} · cloze ${byType('cloze')} · mm ${byType('morpheme-match')} · 解析 ${notes.length} · 记忆 1`,
    );
  }

  console.log(
    `\n组 ${groupId}（round ${ROUND_ID}）：词 ${out.words.length} · 题 ${out.questions.length} · 解析 ${out.clozeNotes.length} · 记忆 ${out.rootMemories.length}`,
  );
  console.log(`  草稿 ${args.draftPath} · 证据 ${args.evidencePath} · 已落盘池 ${landed.words.length} 词`);
  console.log(
    `  签署：${args.sign ? `是（${SIGNER.by} @ ${SIGNER.at}）` : '否（未签署 = ai-draft）'}`,
  );

  const reviewIds = reviewSampleIds(groupId, args.reviewSample, out.words, out.questions);
  printReviewSample(groupId, reviewIds, out.words, out.questions);

  if (!args.apply) {
    console.log(`\ndry-run 完成（未写盘）。加 --sign --apply 签署并落盘 ${GROUP_OUT_DIR}/${groupId}.ts`);
    return;
  }
  if (!args.sign) {
    console.error('拒绝落盘：--apply 必须带 --sign。');
    process.exit(1);
  }

  const moduleSource = renderGroupModule({
    groupId,
    words: out.words,
    questions: out.questions,
    clozeNotes: out.clozeNotes,
    rootMemories: out.rootMemories,
    generatedBy: ASSEMBLE_GENERATOR,
    generatedAt: GENERATED_AT,
  });
  const outPath = resolveFromCwd(`${GROUP_OUT_DIR}/${groupId}.ts`);
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, moduleSource, 'utf8');

  const newSource: ManifestSource = {
    id: groupId,
    kind: 'group',
    words: { module: `${GROUP_OUT_DIR}/${groupId}`, export: 'WORDS' },
    questions: { module: `${GROUP_OUT_DIR}/${groupId}`, export: 'QUESTIONS' },
    clozeNotes: { module: `${GROUP_OUT_DIR}/${groupId}`, export: 'CLOZE_NOTES' },
    rootMemories: { module: `${GROUP_OUT_DIR}/${groupId}`, export: 'ROOT_MEMORIES' },
    reviewSample: reviewIds,
    inputsHash,
    note: `D15 M2 试点组：${group.drafts.map((d) => d.rootId).join(' / ')}；草稿 ${args.draftPath}`,
  };
  manifest.sources = manifest.sources.some((s) => s.id === groupId)
    ? manifest.sources.map((s) => (s.id === groupId ? newSource : s))
    : [...manifest.sources, newSource];
  const manifestErrors = validateManifest(manifest);
  if (manifestErrors.length > 0) {
    printIssues('manifest 更新后校验失败', manifestErrors);
    process.exit(1);
  }
  await writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  await generateIndex();

  console.log(`\n已落盘：${GROUP_OUT_DIR}/${groupId}.ts`);
  console.log(`manifest 已更新（${manifest.sources.length} 来源）· index 已重生成`);
  console.log('下一步：npm run validate:data（0 error 后 app 自动纳入新组）');
}

// ─────────────────────── legacy 单根模式（spect 兼容） ───────────────────────

function renderWords(cards: WordCard[], draftPath: string): string {
  return `import type { WordCard } from '../src/types/schema';

/**
 * 批次词卡 —— scripts/assemble-batch.ts 生成，勿手改。
 * 语义层来自 ${draftPath}（Claude 起草，provenance 见各卡）；
 * 机械字段（IPA、词源引文）来自 data/cache/etymology.json（Wiktionary 证据，抽取不生成）。
 * 回溯：npx tsx scripts/assemble-batch.ts --draft=${draftPath} --sign --apply（确定性重跑应逐字节一致）。
 */
export const WORDS_BATCH2: WordCard[] = ${JSON.stringify(cards, null, 2)};
`;
}

function renderQuestions(questions: Question[], draftPath: string): string {
  return `import type { Question } from '../src/types/schema';

/**
 * 批次题库 —— scripts/assemble-batch.ts 按模板生成，勿手改。
 * 语义输入：${draftPath}；干扰项池：全部已落盘词卡（确定性洗牌，同 seed 同输出）。
 */
export const QUESTIONS_BATCH2: Question[] = ${JSON.stringify(questions, null, 2)};
`;
}

async function runLegacy(
  draft: BatchDraft,
  args: Args,
  evidence: Record<string, EtymologyCacheEntry>,
  manifest: BatchManifest,
): Promise<void> {
  const root = ROOTS_SAMPLE.find((r) => r.id === draft.rootId);
  if (!root) throw new Error(`词根 ${draft.rootId} 不在冻结清单（data/roots.sample.ts）`);

  const landed = await aggregateLanded(manifest, draft.words.map((w) => w.surface));
  const shapeCtx: ShapeContext = {
    root,
    existingPool: landed.words,
    allRoots: ROOTS_SAMPLE,
    existingWordIds: new Set(landed.words.map((w) => w.id)),
    existingQuestionIds: new Set(landed.questions.map((q) => q.id)),
    existingSurfaces: new Set(landed.words.map((w) => w.surface)),
  };

  const shapeErrors = validateBatchShape(draft, evidence, shapeCtx);
  printIssues('批次形状错误', shapeErrors);
  console.log(
    `legacy 批次 ${draft.rootId}：词条 ${draft.words.length} · 已落盘池 ${landed.words.length}`,
  );
  console.log(`  签署：${args.sign ? `是（${SIGNER.by} @ ${SIGNER.at}）` : '否（未签署 = ai-draft）'}`);
  if (shapeErrors.length > 0) {
    console.error('\n拒绝组装：先修复批次形状错误。');
    process.exit(1);
  }

  const sign = args.sign ? SIGNER : undefined;
  const cards = draft.words.map((w) =>
    assembleWordCard(w, evidence[w.surface.toLowerCase()], root.id, {
      generatedAt: GENERATED_AT,
      evidenceCheckedBy: EVIDENCE_CHECKED_BY,
      evidenceCheckedAt: EVIDENCE_CHECKED_AT,
      sign,
    }),
  );
  const pool = [...landed.words, ...cards];
  const questions = assembleRootQuestions(draft, cards, root, pool, questionMeta(draft, args.sign, 'legacy'));

  const wordById = new Map(pool.map((w) => [w.id, w]));
  const qErrors = questionGate(
    questions,
    wordById,
    landed.questions.filter((q): q is ClozeQuestion => q.type === 'cloze'),
    [],
    new Set<string>(),
  );
  printIssues('题目闸门错误', qErrors);
  if (qErrors.length > 0) {
    console.error('\n拒绝组装：模板题目未通过 schema 闸门。');
    process.exit(1);
  }

  console.log(`\n装配通过：词条 ${cards.length} · 题目 ${questions.length}（0 错误）`);
  if (!args.apply) {
    console.log('dry-run 完成（未写盘）。加 --sign --apply 签署并落盘。');
    return;
  }
  if (!args.sign) {
    console.error('拒绝落盘：--apply 必须带 --sign。');
    process.exit(1);
  }

  const wordsOutPath = resolveFromCwd(args.wordsOut ?? LEGACY_DEFAULTS.wordsOut);
  const questionsOutPath = resolveFromCwd(args.questionsOut ?? LEGACY_DEFAULTS.questionsOut);
  await Promise.all([
    mkdir(path.dirname(wordsOutPath), { recursive: true }),
    mkdir(path.dirname(questionsOutPath), { recursive: true }),
  ]);
  await Promise.all([
    writeFile(wordsOutPath, renderWords(cards, args.draftPath!), 'utf8'),
    writeFile(questionsOutPath, renderQuestions(questions, args.draftPath!), 'utf8'),
  ]);
  console.log(`已落盘：${path.relative(process.cwd(), wordsOutPath)} · ${path.relative(process.cwd(), questionsOutPath)}`);
}

// ─────────────────────── CLI ───────────────────────

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const args = parseArgs(argv);
  const evidence = JSON.parse(
    await readFile(resolveFromCwd(args.evidencePath), 'utf8'),
  ) as Record<string, EtymologyCacheEntry>;
  const manifest = JSON.parse(await readFile(MANIFEST_PATH, 'utf8')) as BatchManifest;
  const manifestErrors = validateManifest(manifest);
  if (manifestErrors.length > 0) {
    printIssues('manifest 校验失败', manifestErrors);
    process.exit(1);
  }

  const mod = (await import(resolveFromCwd(args.draftPath!))) as Record<string, unknown>;
  if (mod.BATCH_GROUP) {
    await runGroup(mod.BATCH_GROUP as DraftGroup, args, evidence, manifest);
    return;
  }
  const draft = (mod.BATCH_DRAFT ?? mod.default) as BatchDraft | undefined;
  if (!draft || typeof draft !== 'object' || !draft.rootId) {
    throw new Error(`--draft 模块未导出 BATCH_GROUP 或 BATCH_DRAFT：${args.draftPath}`);
  }
  if (!Array.isArray(draft.words) || !Array.isArray(draft.cloze)) {
    throw new Error(`BATCH_DRAFT 结构不合法（需 rootId / words[] / cloze[]）：${args.draftPath}`);
  }
  await runLegacy(draft, args, evidence, manifest);
}

if (!process.env.VITEST) {
  void main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
