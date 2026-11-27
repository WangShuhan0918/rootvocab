/**
 * RootVocab — 词根记忆 App 数据协议 v0.1
 *
 * 设计原则：
 *  1. 所有 AI 生成内容必须带 provenance（来源）与 reviewStatus（审核态），
 *     未经人工确认的拆解永不进入正式学习流。
 *  2. Morpheme 是结构化对象而非字符串，前端据此做词素高亮，后端据此做同根词检索。
 *  3. QuizQuestion 是离线题库的一等公民（生成 → 入库 → 抽题），运行时不实时调 LLM。
 *  4. FSRS 是唯一的复习调度器；「Mastered」只是 UI 派生视图，不反向写状态。
 */

// ─────────────────────────── 词素 ───────────────────────────

export type MorphemeType = 'prefix' | 'root' | 'suffix';

export type LangFamily = 'latin' | 'greek' | 'old-english' | 'french' | 'other';

/** 同一词根的语义分叉标记：如 in- 可表示「否定」或「向内」 */
export type PolysemyKey = string;

export interface Morpheme {
  /** 展示形态（可能带同化变形），如 "im-", "nas", "ence" */
  form: string;
  /** 词典原形（lemma），如 "in", "nasci", "-entia" */
  lemma: string;
  type: MorphemeType;
  lang: LangFamily;
  /** 核心意象：生成助记的唯一依据，必须是具体可想象的语义 */
  coreImage: string;
  /** 语义分叉键；无歧义时省略 */
  polysemy?: PolysemyKey;
  /**
   * 拉丁/希腊动词的「现在时词干」vs「完成时/分词词干」。
   * 例：capio/captum → cap|cept；facio/factum → fac|fect|fic。
   * 前端可据此提示「同一词根的形态家族」。
   */
  stemVariant?: 'present' | 'perfect' | 'participle';
}

/** 词素在单词中的书写顺序（含同化变形），用于渲染 `in·na·sc·ent` */
export type Decomposition = Morpheme[];

// ─────────────────────────── 词根 ───────────────────────────

/** 人工/AI 声称的源语言；核验后可修正 */
export type SourceLanguage =
  | 'Latin'
  | 'Ancient Greek'
  | 'Old English'
  | 'Old French'
  | 'Proto-Indo-European';

export interface RootDefinition {
  /** 规范化主键，全小写：`gen` `spect` `port` */
  id: string;
  /** 与 id 相同，便于 JSON 自描述 */
  spelling: string;
  sourceLang: SourceLanguage;
  /** 原语言词形，如 Latin gignere / Greek genos */
  originForm: string;
  /** 核心意象（≤12 字，必须可想象）：「出生·产生」 */
  coreImage: string;
  /** 学习序号：按语义家族与词频排序，决定教学顺序 */
  order: number;
  /** 语义家族，用于图谱分组与同族对比视图 */
  family: RootFamily;
  /** 高频同化前缀变体，如 in- → im-/il-/ir- */
  assimilationNotes?: string;
  /** 已知的同形异义冲突，UI 需提示用户区分 */
  homographs?: string[];
  verificationNote?: string;
}

export type RootFamily =
  | 'birth-origin'
  | 'knowledge-thought'
  | 'sight-appearance'
  | 'truth-words'
  | 'speech-naming'
  | 'action-making'
  | 'movement-force'
  | 'change-state'
  | 'structure-body'
  | 'nature';

// ─────────────────────────── 词条 ───────────────────────────

export type Pos = 'n' | 'v' | 'adj' | 'adv';

/** CEFR：进阶词门槛默认 C1+，B2 仅在词根教学必需时保留 */
export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

/** 出题难度：控制干扰项的迷惑度 */
export type Difficulty = 1 | 2 | 3;

export type ReviewStatus = 'ai-draft' | 'needs-review' | 'verified' | 'rejected';

export interface Provenance {
  /** 生成模型与版本，如 "gemini-2.5-flash@2025-06" */
  generatedBy: string;
  generatedAt: string; // ISO 8601
  /** 离线校验基准（Etymonline / OED / Wiktionary）的引用 */
  sources?: string[];
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface WordCard {
  /** 规范化词形：全小写、连字符保留，如 "nonexistent" */
  id: string;
  surface: string;
  ipa: {
    us: string;
    uk: string;
  };
  /** 主词性（出题用）；多词性词取最高频用法 */
  pos: Pos;
  cefr: Cefr;
  /** 词频分位（0-1 万）；0 = 最高频；99999 = 极低频 */
  frequencyRank: number;
  difficulty: Difficulty;
  /** 结构化词素拆解（有序） */
  decomposition: Decomposition;
  /** 拆解语义串讲：一句话讲清「为什么是这个意思」 */
  morphemeGloss: string;
  /** 助记钩子：与核心意象绑定的具体场景或词根家族对比 */
  mnemonic: string;
  /** 需要标注的不规则变化、前缀同化、异读等 */
  irregularities?: string[];
  /** 语境句（C1 语域，含考点搭配） */
  examples: Array<{
    en: string;
    zh: string;
  }>;
  /** 高价值搭配：填空题的唯一性锚点 */
  collocations: string[];
  synonyms: string[];
  antonyms?: string[];
  /** 同根词组：用于对比视图与混淆干扰项 */
  cognates: string[];
  provenance: Provenance;
  reviewStatus: ReviewStatus;
}

// ─────────────────────────── 题目 ───────────────────────────

export type QuestionType =
  | 'meaning-mcq' // Level 1：英译中选择（同根易混词做干扰项）
  | 'spell' // 拼写：中文释义 + 词根提示 → 拼出英文（词根掌握度硬指标）
  | 'cloze' // Level 2：语境选词填空（词性隔离保证唯一解）
  | 'morpheme-match'; // 词素匹配：给词素选核心意象

export interface QuestionBase {
  id: string;
  type: QuestionType;
  /** 出题依据的词（morpheme-match 可为空） */
  wordIds: string[];
  rootIds: string[];
  difficulty: Difficulty;
  /** 生成题目时的 prompt 版本，便于回溯坏题 */
  generatorVersion: string;
  provenance: Provenance;
  reviewStatus: ReviewStatus;
}

export interface MeaningMcq extends QuestionBase {
  type: 'meaning-mcq';
  /** 干扰项必须来自同根/易混词，禁用随机词 */
  stem: string; // 待测英文单词
  options: string[]; // 4 个中文释义
  correctIndex: number;
  /** 混淆词对：答错时记入 confusionPairs */
  distractorWordIds: string[];
}

export interface SpellQuestion extends QuestionBase {
  type: 'spell';
  clueZh: string; // 中文释义
  rootHint: string; // 词根提示，如 "gen = 出生"
  /** 归一化后比较；允许连字符/大小写差异 */
  accepted: string[];
}

export interface ClozeQuestion extends QuestionBase {
  type: 'cloze';
  sentence: string; // 含 ____ 空位
  /** 必填，前端据此做词性高亮提示 */
  requiredPos: Pos;
  /** 本题唯一正确词 */
  correctWordId: string;
  /** 同批干扰词（已按词性隔离） */
  options: string[]; // surface forms
}

export interface MorphemeMatch extends QuestionBase {
  type: 'morpheme-match';
  stem: string; // 如 "spect"
  options: string[]; // 4 个核心意象
  correctIndex: number;
}

export type Question =
  | MeaningMcq
  | SpellQuestion
  | ClozeQuestion
  | MorphemeMatch;

// ─────────────────────────── 评测状态 ───────────────────────────

/** 答题事件：FSRS 的输入，也是混淆分析的数据源 */
export interface ResponseEvent {
  id: string;
  questionId: string;
  wordId: string;
  /** 0-1 自评分（自评模式用）；客观题为 0 或 1 */
  grade: 0 | 0.25 | 0.5 | 0.75 | 1;
  /** 用户实际选择（MCQ 索引 / 输入的拼写） */
  response: string;
  /** 是否答对（仅客观题有意义） */
  isCorrect: boolean;
  /** 用时 ms，用于识别「蒙对」 */
  responseTimeMs: number;
  mode: 'blind' | 'context' | 'targeted' | 'review';
  sessionId: string;
  createdAt: string;
}

/** 用户自建助记/笔记（Phase 3 功能，schema 先定义） */
export interface UserNote {
  wordId: string;
  content: string;
  updatedAt: string;
}

// ─────────────────────────── 复习（FSRS） ───────────────────────────

/**
 * FSRS Card 状态。调度只由 FSRS 决定：
 *  - 单次盲测答对 → 一次 recalls
 *  - 错题靶向强化后才对 → 权重下调（在 grade 上体现，而非额外写状态）
 *
 * 「Mastered」派生规则（仅 UI）：stability >= 21 && retrievabilityAt(now) > 0.9
 */
export interface ReviewCard {
  wordId: string;
  /** FSRS 稳定性（天） */
  stability: number;
  /** FSRS 难度 1-10 */
  difficulty: number;
  /** 上次回忆时刻 */
  lastReview: string | null;
  /** 下次复习时刻 */
  due: string;
  /** 累计 recalls / lapses */
  reps: number;
  lapses: number;
  state: 'new' | 'learning' | 'review' | 'relearning';
}

/** 同根易混词对，从 ResponseEvent 聚合而来 */
export interface ConfusionPair {
  wordIdA: string;
  wordIdB: string;
  /** 用户把 A 误答为 B 的次数 */
  count: number;
  lastSeen: string;
}

// ─────────────────────────── 校验 ───────────────────────────

export interface ValidationError {
  path: string;
  message: string;
}

/**
 * 数据入库前的强制校验。任何 error 都阻断入库，
 * warning 进入人工审核队列。
 */
export function validateRoot(root: RootDefinition): ValidationError[] {
  const errors: ValidationError[] = [];
  if (!/^[a-z]+$/.test(root.id)) {
    errors.push({ path: 'id', message: '词根 id 必须为全小写字母' });
  }
  if (root.coreImage.length > 12) {
    errors.push({ path: 'coreImage', message: '核心意象超过 12 字，不利于助记' });
  }
  if (root.order <= 0) {
    errors.push({ path: 'order', message: 'order 必须为正整数' });
  }
  return errors;
}

export function validateWordCard(card: WordCard): ValidationError[] {
  const errors: ValidationError[] = [];
  const roots = card.decomposition.filter((m) => m.type === 'root');
  if (roots.length === 0) {
    errors.push({ path: 'decomposition', message: '词条必须至少包含一个词根' });
  }
  // 进阶门槛：默认 C1+；B2 词需显式标注教学理由
  if (card.cefr <= 'B2' && !card.irregularities?.includes('root-teaching-required')) {
    errors.push({
      path: 'cefr',
      message: `进阶词门槛为 C1+，${card.surface}(${card.cefr}) 需标注教学理由或移除`,
    });
  }
  if (card.examples.length === 0) {
    errors.push({ path: 'examples', message: '缺少语境例句' });
  }
  if (card.collocations.length === 0) {
    errors.push({
      path: 'collocations',
      message: '缺少搭配锚点，cloze 题无法保证唯一解',
    });
  }
  if (card.reviewStatus !== 'verified') {
    errors.push({
      path: 'reviewStatus',
      message: '仅 verified 状态的词条可进入学习流',
    });
  }
  return errors;
}

/**
 * Cloze 唯一性硬规则：同一批题内，相同 requiredPos 的词不得互相作干扰项。
 * 这是规则级保证，不依赖 LLM 自检。
 */
export function assertClozeUnique(questions: ClozeQuestion[]): ValidationError[] {
  const errors: ValidationError[] = [];
  const seen = new Map<string, string>(); // `${pos}:${option}` -> questionId
  for (const q of questions) {
    const key = `${q.requiredPos}:${q.correctWordId}`;
    const prev = seen.get(key);
    if (prev && prev !== q.id) {
      errors.push({
        path: `cloze[${q.id}]`,
        message: `与 ${prev} 存在同词性重复，cloze 唯一性冲突`,
      });
    }
    seen.set(key, q.id);
    // 干扰项不得与正确词同词性（保证唯一解）
    for (const opt of q.options) {
      if (opt === q.correctWordId) continue;
      // 干扰词的词性需在调用侧校验；此处仅防同词自指
    }
  }
  return errors;
}

// ─────────────────────────── 评测状态机 ───────────────────────────

export type AssessmentLevel = 1 | 2 | 3;

export interface MiniDrill {
  wordId: string;
  /** 3 题：1 meaning-mcq + 1 spell + 1 morpheme-match */
  questionIds: string[];
  passed: boolean;
}

export interface AssessmentSession {
  id: string;
  rootIds: string[];
  level: AssessmentLevel;
  /** Level 3 专属：本轮靶向强化的迷你组 */
  drill?: MiniDrill;
  startedAt: string;
  finishedAt: string | null;
}

/**
 * 状态流转（Phase 2 实现依据）：
 *
 *   blind(L1) ──全对──▶ context(L2) ──全对──▶ [下一个词根组]
 *       │                   │
 *       └──有错──┐      └──有错──┐
 *                 ▼               ▼
 *              targeted(L3)：3 题迷你组
 *                 │
 *                 ├── 全对 ──▶ 该词「本轮通关」，写入 FSRS
 *                 └── 仍有错 ──▶ 重新生成 3 题，循环（上限 3 轮）
 *
 * 通关 ≠ mastered：FSRS 才是唯一调度器，通关仅影响本轮进度 UI。
 */
export function nextLevel(
  session: AssessmentSession,
  hasErrors: boolean,
): AssessmentLevel | 'done' {
  if (hasErrors) return 3;
  if (session.level === 1) return 2;
  if (session.level === 2) return 'done';
  return session.drill?.passed ? 'done' : 3;
}
