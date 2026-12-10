import {
  ALL_CLOZE_NOTES,
  ALL_QUESTIONS,
  ALL_ROOT_MEMORIES,
  ALL_WORDS,
} from '../../data/batches/index';
import type { ClozeNote } from '../../data/cloze.notes.gen-nat-cog';
import {
  DISCRIMINATIONS,
  discriminationKey,
  type DiscriminationEntry,
} from '../../data/discrimination.gen-nat-cog';
import type { RootMemoryEntry } from '../../data/roots.memory.gen-nat-cog';
import { ROOT_STATUSES } from '../../data/root-status';
import { ROOTS_SAMPLE } from '../../data/roots.sample';
import { auditCard } from '../../scripts/evidence-audit';
import {
  assertClozeUnique,
  assertLearningReady,
  validateQuestion,
  validateRoot,
  validateWordCard,
  type ClozeQuestion,
  type MeaningMcq,
  type Question,
  type ReviewStatus,
  type RootDefinition,
  type ValidationError,
  type WordCard,
} from '../types/schema';

/** 全量词条与题目：唯一来源 data/batches/index.ts（manifest 派生），闸门与 bundle 的唯一输入 */
export { ALL_QUESTIONS, ALL_WORDS };

export interface DataReport {
  errors: ValidationError[];
  warnings: ValidationError[];
  counts: {
    roots: number;
    words: number;
    questions: number;
    byType: Record<string, number>;
  };
}

export interface DataBundle {
  roots: RootDefinition[];
  words: WordCard[];
  questions: Question[];
  rootById: Map<string, RootDefinition>;
  wordById: Map<string, WordCard>;
  questionById: Map<string, Question>;
  wordsByRoot: Map<string, WordCard[]>;
  questionsByWord: Map<string, Question[]>;
  clozeByWord: Map<string, ClozeQuestion[]>;
  cognateIndex: Map<string, WordCard>;
  /** 词根记忆扩展（含义束 + 钩子），app 扩展数据 */
  rootMemoryById: Map<string, RootMemoryEntry>;
  /** 近义辨析，key = `${wordId}::${confusionWordId}` */
  discriminationByPair: Map<string, DiscriminationEntry>;
  /** L2 语境题解析（中文翻译 + 理解），key = cloze questionId */
  clozeNoteById: Map<string, ClozeNote>;
  report: DataReport;
}

export class DataValidationError extends Error {
  readonly report: DataReport;

  constructor(report: DataReport) {
    const first = report.errors[0];
    super(`数据校验失败：${first ? `${first.path} — ${first.message}` : '未知错误'}`);
    this.name = 'DataValidationError';
    this.report = report;
  }
}

/**
 * 根核验判定（唯一事实源 = data/root-status.ts 账本）。
 * 缺省 = ai-draft：不在台账的根视为未核验（fail-safe）。
 */
export function isRootVerified(
  rootId: string,
  statuses = ROOT_STATUSES,
): boolean {
  return statuses.find((e) => e.rootId === rootId)?.status === 'verified';
}

/**
 * 未核验根 id 集合（派生自账本 + 在编清单）：
 * gen/nat/cog 祖传 verified（第五轮豁免），其余 257 根 ai-draft
 * （40 证据封锁根 D15 M5 退役出 ROOTS_SAMPLE，见 RETIRED_ROOTS）。
 * 消费方（RootStatusBadge / root 详情 / warning 循环）零改动即可正确工作。
 */
export const UNVERIFIED_ROOT_IDS = new Set(
  ROOTS_SAMPLE.filter((r) => !isRootVerified(r.id)).map((r) => r.id),
);

const REVIEW_STATUSES: ReviewStatus[] = ['ai-draft', 'needs-review', 'verified', 'rejected'];

function mcqOptionWordIdSet(questions: Question[]): Set<string> {
  return new Set(
    questions
      .filter((q): q is MeaningMcq => q.type === 'meaning-mcq')
      .flatMap((q) => q.optionWordIds),
  );
}

/**
 * 词根记忆扩展校验（app 扩展数据，schema.ts 不参与）：
 *  error = 死引用/结构缺失；warning = 未核验（ai-draft 等）。
 */
export function validateRootMemory(
  entries: RootMemoryEntry[] = ALL_ROOT_MEMORIES,
  rootById: Map<string, RootDefinition> = new Map(ROOTS_SAMPLE.map((r) => [r.id, r])),
): { errors: ValidationError[]; warnings: ValidationError[] } {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  for (const entry of entries) {
    const label = `rootMemory.${entry.rootId}`;
    if (!rootById.has(entry.rootId)) {
      errors.push({
        path: `${label}.rootId`,
        message: `词根 ${entry.rootId} 不在冻结清单中`,
      });
    }
    if (!Array.isArray(entry.senses) || entry.senses.length === 0) {
      errors.push({ path: `${label}.senses`, message: '含义束至少要有 1 个义项' });
    } else {
      entry.senses.forEach((sense, i) => {
        if (sense.hook.trim() === '') {
          errors.push({
            path: `${label}.senses[${i}].hook`,
            message: '义项缺少记忆钩子',
          });
        }
      });
    }
    if (entry.memoryHook.trim() === '') {
      errors.push({ path: `${label}.memoryHook`, message: '缺少词根记忆钩子' });
    }
    if (!REVIEW_STATUSES.includes(entry.reviewStatus)) {
      errors.push({
        path: `${label}.reviewStatus`,
        message: `非法审核态 ${String(entry.reviewStatus)}`,
      });
    } else if (entry.reviewStatus !== 'verified') {
      warnings.push({
        path: `${label}.reviewStatus`,
        message: `${entry.rootId} 记忆扩展当前为 ${entry.reviewStatus}（等效 ai-draft），仅作教学参考`,
      });
    }
  }

  return { errors, warnings };
}

/**
 * 近义辨析校验：confusionWordId 必须是某道 meaning-mcq 的真实选项，
 * 否则用户永远选不到它，属于死数据 → error 阻断。
 */
export function validateDiscriminations(
  entries: DiscriminationEntry[] = DISCRIMINATIONS,
  wordById: Map<string, WordCard> = new Map(ALL_WORDS.map((w) => [w.id, w])),
  mcqOptionWordIds: Set<string> = mcqOptionWordIdSet(ALL_QUESTIONS),
): { errors: ValidationError[]; warnings: ValidationError[] } {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  for (const entry of entries) {
    const key = discriminationKey(entry.wordId, entry.confusionWordId);
    const label = `discrimination.${key}`;
    if (!wordById.has(entry.wordId)) {
      errors.push({
        path: `${label}.wordId`,
        message: `被测词 ${entry.wordId} 不在词表中`,
      });
    }
    if (!mcqOptionWordIds.has(entry.confusionWordId)) {
      errors.push({
        path: `${label}.confusionWordId`,
        message: `${entry.confusionWordId} 不是任何 meaning-mcq 的选项词条，属于永远无法触发的死数据`,
      });
    }
    if (!REVIEW_STATUSES.includes(entry.reviewStatus)) {
      errors.push({
        path: `${label}.reviewStatus`,
        message: `非法审核态 ${String(entry.reviewStatus)}`,
      });
    } else if (entry.reviewStatus !== 'verified') {
      warnings.push({
        path: `${label}.reviewStatus`,
        message: `${key} 辨析当前为 ${entry.reviewStatus}（等效 ai-draft），仅作教学参考`,
      });
    }
  }

  return { errors, warnings };
}

/**
 * L2 语境题解析校验：questionId 必须命中某道 cloze 题，否则是死数据 → error 阻断。
 * translation / explanation 为空同样 error（解析是本功能的全部价值）。
 */
export function validateClozeNotes(
  entries: ClozeNote[] = ALL_CLOZE_NOTES,
  clozeQuestionIds: Set<string> = new Set(
    ALL_QUESTIONS.filter((q): q is ClozeQuestion => q.type === 'cloze').map((q) => q.id),
  ),
): { errors: ValidationError[]; warnings: ValidationError[] } {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  for (const entry of entries) {
    const label = `clozeNote.${entry.questionId}`;
    if (!clozeQuestionIds.has(entry.questionId)) {
      errors.push({
        path: `${label}.questionId`,
        message: `${entry.questionId} 不是任何 cloze 题的 id，属于永远无法展示的死数据`,
      });
    }
    if (entry.translation.trim() === '') {
      errors.push({ path: `${label}.translation`, message: '缺少中文翻译' });
    }
    if (entry.explanation.trim() === '') {
      errors.push({ path: `${label}.explanation`, message: '缺少理解解析' });
    }
    if (!REVIEW_STATUSES.includes(entry.reviewStatus)) {
      errors.push({
        path: `${label}.reviewStatus`,
        message: `非法审核态 ${String(entry.reviewStatus)}`,
      });
    } else if (entry.reviewStatus !== 'verified') {
      warnings.push({
        path: `${label}.reviewStatus`,
        message: `${entry.questionId} 解析当前为 ${entry.reviewStatus}（等效 ai-draft），仅作教学参考`,
      });
    }
  }

  return { errors, warnings };
}

/** 按 cloze 题 id 取解析条目（供 validate-phase0 与单测复用） */
export function getClozeNote(
  questionId: string,
  entries: ClozeNote[] = ALL_CLOZE_NOTES,
): ClozeNote | undefined {
  return entries.find((e) => e.questionId === questionId);
}

/** 按 rootId 取词根记忆扩展（供 validate-phase0 与单测复用） */
export function getRootMemory(
  rootId: string,
  entries: RootMemoryEntry[] = ALL_ROOT_MEMORIES,
): RootMemoryEntry | undefined {
  return entries.find((e) => e.rootId === rootId);
}

/** 按「被测词 × 误选词」取辨析条目（供 validate-phase0 与单测复用） */
export function getDiscrimination(
  wordId: string,
  confusionWordId: string,
  entries: DiscriminationEntry[] = DISCRIMINATIONS,
): DiscriminationEntry | undefined {
  return entries.find((e) => e.wordId === wordId && e.confusionWordId === confusionWordId);
}

/**
 * 每词覆盖闸门（一次 Set 索引版）：mcq / spell / cloze 缺一即 error。
 * 行为与 coverageGapsNaive 完全一致（顺序亦一致），仅把 O(词×题) 改 O(词+题)。
 */
export function coverageGapsIndexed(
  words: WordCard[],
  questions: Question[],
  clozes: ClozeQuestion[],
): ValidationError[] {
  const mcqWordIds = new Set<string>();
  const spellWordIds = new Set<string>();
  const clozeWordIds = new Set<string>();
  for (const q of questions) {
    if (q.type === 'meaning-mcq') mcqWordIds.add(q.wordIds[0]);
    else if (q.type === 'spell') spellWordIds.add(q.wordIds[0]);
  }
  for (const q of clozes) clozeWordIds.add(q.correctWordId);

  const errors: ValidationError[] = [];
  for (const word of words) {
    if (!mcqWordIds.has(word.id)) {
      errors.push({ path: `coverage.${word.id}`, message: '缺少 meaning-mcq' });
    }
    if (!spellWordIds.has(word.id)) {
      errors.push({ path: `coverage.${word.id}`, message: '缺少 spell' });
    }
    if (!clozeWordIds.has(word.id)) {
      errors.push({
        path: `coverage.${word.id}`,
        message: '缺少 cloze（该词没有 L2 语境测验）',
      });
    }
  }
  return errors;
}

/** 覆盖闸门的朴素基线实现（O(词×题)）：仅供等价性测试，不进生产路径 */
export function coverageGapsNaive(
  words: WordCard[],
  questions: Question[],
  clozes: ClozeQuestion[],
): ValidationError[] {
  const errors: ValidationError[] = [];
  for (const word of words) {
    const hasMcq = questions.some(
      (q) => q.type === 'meaning-mcq' && q.wordIds[0] === word.id,
    );
    const hasSpell = questions.some((q) => q.type === 'spell' && q.wordIds[0] === word.id);
    const hasCloze = clozes.some((q) => q.correctWordId === word.id);
    if (!hasMcq) {
      errors.push({ path: `coverage.${word.id}`, message: '缺少 meaning-mcq' });
    }
    if (!hasSpell) {
      errors.push({ path: `coverage.${word.id}`, message: '缺少 spell' });
    }
    if (!hasCloze) {
      errors.push({
        path: `coverage.${word.id}`,
        message: '缺少 cloze（该词没有 L2 语境测验）',
      });
    }
  }
  return errors;
}

function uniqueIds<T extends { id: string }>(
  label: string,
  items: T[],
  errors: ValidationError[],
): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      errors.push({ path: `${label}[${item.id}]`, message: 'id 重复' });
    }
    seen.add(item.id);
  }
}

/**
 * 纯数据校验：不抛错，返回 error/warning 报告。
 * error 阻断学习流；warning 进横幅与 debug 屏。
 */
export function validateBundleData(
  roots: RootDefinition[] = ROOTS_SAMPLE,
  words: WordCard[] = ALL_WORDS,
  questions: Question[] = ALL_QUESTIONS,
  rootMemories: RootMemoryEntry[] = ALL_ROOT_MEMORIES,
  discriminations: DiscriminationEntry[] = DISCRIMINATIONS,
  clozeNotes: ClozeNote[] = ALL_CLOZE_NOTES,
): DataReport {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  uniqueIds('root', roots, errors);
  uniqueIds('word', words, errors);
  uniqueIds('question', questions, errors);

  const rootById = new Map(roots.map((r) => [r.id, r]));
  const wordById = new Map(words.map((w) => [w.id, w]));

  for (const root of roots) {
    errors.push(
      ...validateRoot(root).map((e) => ({ ...e, path: `root.${root.id}.${e.path}` })),
    );
  }
  for (const word of words) {
    errors.push(
      ...validateWordCard(word).map((e) => ({ ...e, path: `word.${word.id}.${e.path}` })),
    );
  }

  // 词条准入闸门：未 verified 不得下发
  for (const e of assertLearningReady(words)) {
    errors.push(e);
  }

  // 证据交集机械代理（D15 M3，warning 级，不升 error）：
  // 词源引文 verification.quote ∩ root 词素 {form, lemma} 归一化求交；
  // no-hit = 语义是否命中词根的复核信号，非语义裁决。
  for (const word of words) {
    const row = auditCard(word);
    if (!row.hit) {
      warnings.push({
        path: `evidence.${word.id}`,
        message: `词源引文与词根词素 ${row.rootForm}（${row.rootLemma}）无交集，语义是否命中词根待人工复核`,
      });
    }
  }

  // 题目准入闸门（schema 只对词条提供断言，题目手动补齐）
  for (const q of questions) {
    if (q.reviewStatus !== 'verified') {
      errors.push({
        path: `question.${q.id}.reviewStatus`,
        message: `${q.id} 当前为 ${q.reviewStatus}，仅 verified 可进入学习流`,
      });
    }
  }

  // 词条归属必须命中冻结词根清单
  for (const word of words) {
    for (const rid of word.rootIds) {
      if (!rootById.has(rid)) {
        errors.push({
          path: `word.${word.id}.rootIds`,
          message: `词根 ${rid} 不在冻结清单中`,
        });
      }
    }
  }

  for (const q of questions) {
    errors.push(
      ...validateQuestion(q, wordById, rootById).map((e) => ({
        ...e,
        path: `question.${q.id}.${e.path}`,
      })),
    );
  }

  const clozes = questions.filter((q): q is ClozeQuestion => q.type === 'cloze');
  errors.push(
    ...assertClozeUnique(clozes, wordById).map((e) => ({ ...e, path: `cloze.${e.path}` })),
  );

  // cognates 是 surface 串；本批次之外只警告
  const surfaces = new Set(words.map((w) => w.surface));
  for (const word of words) {
    for (const c of word.cognates) {
      if (!surfaces.has(c)) {
        warnings.push({
          path: `word.${word.id}.cognates`,
          message: `同根词 ${c} 尚未在本批次建卡（后续批次补齐）`,
        });
      }
    }
  }

  // 词根主干未核验：仅对本批次实际使用的根发 warning
  const usedRootIds = new Set(words.flatMap((w) => w.rootIds));
  for (const root of roots) {
    if (usedRootIds.has(root.id) && UNVERIFIED_ROOT_IDS.has(root.id)) {
      warnings.push({
        path: `root.${root.id}`,
        message: `词根 ${root.id} 主干尚未外包核验（等效 ai-draft），仅作教学骨架`,
      });
    }
  }

  // app 扩展数据：词根记忆（含义束 + 钩子）与近义辨析
  const memoryReport = validateRootMemory(rootMemories, rootById);
  errors.push(...memoryReport.errors);
  warnings.push(...memoryReport.warnings);

  const discriminationReport = validateDiscriminations(
    discriminations,
    wordById,
    mcqOptionWordIdSet(questions),
  );
  errors.push(...discriminationReport.errors);
  warnings.push(...discriminationReport.warnings);

  const clozeNoteReport = validateClozeNotes(
    clozeNotes,
    new Set(clozes.map((q) => q.id)),
  );
  errors.push(...clozeNoteReport.errors);
  warnings.push(...clozeNoteReport.warnings);

  // 发音闸门：词条详情页英/美 IPA chip 展示依赖 us/uk 非空
  // （schema.ts 冻结，validateWordCard 不校验 ipa；与 coverage 同为每词硬闸门）
  for (const word of words) {
    if (word.ipa.uk.trim() === '') {
      errors.push({ path: `ipa.${word.id}.uk`, message: '缺少 UK IPA（发音 chip 展示依赖）' });
    }
    if (word.ipa.us.trim() === '') {
      errors.push({ path: `ipa.${word.id}.us`, message: '缺少 US IPA（发音 chip 展示依赖）' });
    }
  }

  // 覆盖率：每词必须有 mcq + spell（MiniDrill）与 cloze（L2 语境层）——一次 Set 索引
  errors.push(...coverageGapsIndexed(words, questions, clozes));

  // 语境解析与根记忆覆盖缺口：与 CLI 报告同源同构，缺省为 warning（后续批次补齐）
  const clozeNoteQuestionIds = new Set(clozeNotes.map((n) => n.questionId));
  for (const q of clozes) {
    if (!clozeNoteQuestionIds.has(q.id)) {
      warnings.push({
        path: `clozeNote.${q.id}`,
        message: `语境题 ${q.id} 尚无中文翻译/理解解析（后续批次补齐）`,
      });
    }
  }
  const rootMemoryIds = new Set(rootMemories.map((m) => m.rootId));
  for (const rid of usedRootIds) {
    if (!rootMemoryIds.has(rid)) {
      warnings.push({
        path: `rootMemory.${rid}`,
        message: `词根 ${rid} 尚无含义束/记忆钩子扩展（后续批次补齐）`,
      });
    }
  }

  const byType: Record<string, number> = {};
  for (const q of questions) {
    byType[q.type] = (byType[q.type] ?? 0) + 1;
  }

  return {
    errors,
    warnings,
    counts: {
      roots: roots.length,
      words: words.length,
      questions: questions.length,
      byType,
    },
  };
}

function buildBundle(report: DataReport): DataBundle {
  const rootById = new Map(ROOTS_SAMPLE.map((r) => [r.id, r]));
  const wordById = new Map(ALL_WORDS.map((w) => [w.id, w]));
  const questionById = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));

  const wordsByRoot = new Map<string, WordCard[]>();
  for (const word of ALL_WORDS) {
    for (const rid of word.rootIds) {
      const list = wordsByRoot.get(rid) ?? [];
      list.push(word);
      wordsByRoot.set(rid, list);
    }
  }

  const questionsByWord = new Map<string, Question[]>();
  const clozeByWord = new Map<string, ClozeQuestion[]>();
  for (const q of ALL_QUESTIONS) {
    const targetWordId = q.type === 'cloze' ? q.correctWordId : q.wordIds[0];
    if (!targetWordId) continue;
    const list = questionsByWord.get(targetWordId) ?? [];
    list.push(q);
    questionsByWord.set(targetWordId, list);
    if (q.type === 'cloze') {
      const clozeList = clozeByWord.get(targetWordId) ?? [];
      clozeList.push(q);
      clozeByWord.set(targetWordId, clozeList);
    }
  }

  const cognateIndex = new Map<string, WordCard>();
  for (const word of ALL_WORDS) {
    cognateIndex.set(word.surface.toLowerCase(), word);
  }

  const rootMemoryById = new Map(ALL_ROOT_MEMORIES.map((m) => [m.rootId, m]));
  const discriminationByPair = new Map(
    DISCRIMINATIONS.map((d) => [discriminationKey(d.wordId, d.confusionWordId), d]),
  );
  const clozeNoteById = new Map(ALL_CLOZE_NOTES.map((n) => [n.questionId, n]));

  return {
    roots: ROOTS_SAMPLE,
    words: ALL_WORDS,
    questions: ALL_QUESTIONS,
    rootById,
    wordById,
    questionById,
    wordsByRoot,
    questionsByWord,
    clozeByWord,
    cognateIndex,
    rootMemoryById,
    discriminationByPair,
    clozeNoteById,
    report,
  };
}

let singleton: DataBundle | null = null;

/**
 * 单例加载：error 抛 DataValidationError 供错误屏捕获；
 * warning 随 bundle.report 下发到横幅与 debug。
 */
export function getDataBundle(): DataBundle {
  if (!singleton) {
    const report = validateBundleData();
    if (report.errors.length > 0) {
      throw new DataValidationError(report);
    }
    singleton = buildBundle(report);
  }
  return singleton;
}

export const loadDataBundle = getDataBundle;

/** 仅供测试重置单例 */
export function __resetDataBundleForTests(): void {
  singleton = null;
}

export interface CognateRef {
  surface: string;
  word?: WordCard;
  resolved: boolean;
}

export function resolveCognates(
  card: WordCard,
  bundle: DataBundle = getDataBundle(),
): CognateRef[] {
  return card.cognates.map((surface) => {
    const word = bundle.cognateIndex.get(surface.toLowerCase());
    return { surface, word, resolved: !!word };
  });
}
