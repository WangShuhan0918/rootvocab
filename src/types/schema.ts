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

// ─────────────────────────── 核验 ───────────────────────────

/**
 * 事实性核验方式。非语言学背景的维护者无法直接判断词源对错，
 * 因此只有两种合法的「已核验」来源：权威来源引文比对、外包语言学审稿。
 */
export type VerificationMethod = 'source-quote' | 'freelancer' | 'none';

export interface Verification {
  method: VerificationMethod;
  /** 权威来源原文引文（source-quote 必填），与拆解逐项比对的依据 */
  quote?: string;
  sourceUrl?: string;
  /**
   * 比对发现的不一致：记录而非静默「修正」，留给人工裁决。
   * 只记会翻转所教语义路径的错误（词根归属错、前缀义项/否定方向错）；
   * 后缀标注这类不影响词根义项的误差不写这里——直接按来源修正并记入
   * irregularities，不触发降级：本产品的记忆主线是词根。
   */
  mismatch?: string;
  checkedBy?: string;
  checkedAt?: string;
}

/**
 * 拆解可信度判定：method='none' 或存在未解决 mismatch 时不可信。
 * 前端据此降级展示——只显示「属于 X 家族」，不渲染词素拆解。
 * 宁可少说，不可错说：会讲错词源的拆解比没有拆解更糟。
 */
export function isDecompositionTrusted(card: WordCard): boolean {
  return card.verification.method !== 'none' && !card.verification.mismatch;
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
  /** 所属词根 id。与 decomposition 中 root 词素对应，但显式声明，
   *  因为跨语言变体的 lemma 无法机械映射（homogeneous 的 -gene- 是希腊 genos） */
  rootIds: string[];
  cefr: Cefr;
  /** 词频分位（0-1 万）；0 = 最高频；99999 = 极低频 */
  frequencyRank: number;
  difficulty: Difficulty;
  /**
   * 中文释义，限定 1-2 个最常用义项。
   * 题库 MeaningMcq.options / SpellQuestion.clueZh 的单一事实源——
   * 释义写在卡上，题目从卡派生，避免多处维护必然漂移。
   */
  gloss: string;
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
  /** 事实性核验状态（必填）；method='none' 时前端降级为家族标签展示 */
  verification: Verification;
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
  options: string[]; // 4 个中文释义，与 optionWordIds 一一同位
  /**
   * 与 options 等长同位的词条 id；`optionWordIds[correctIndex]` 必须是被测词。
   * 答错时直接用 `optionWordIds[choice]` 构造 confusionPair，
   * 不再单独维护 distractorWordIds（两份数据必然失同步）。
   */
  optionWordIds: string[];
  correctIndex: number;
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
  /** 候选词条 id（含正确词）。存 id 而非 surface：
   *  前端按 id 解析 surface，题目与词条展示永不失同步；唯一性校验也基于 id。 */
  options: string[];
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
  // 允许连字符：同形异义词根需要消歧 id，如 pend-body vs pend
  if (!/^[a-z][a-z-]*$/.test(root.id)) {
    errors.push({ path: 'id', message: '词根 id 必须为全小写字母（可含连字符）' });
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
  if (card.rootIds.length === 0) {
    errors.push({ path: 'rootIds', message: '词条必须至少归属一个词根' });
  }
  if (card.gloss.trim().length === 0) {
    errors.push({
      path: 'gloss',
      message: '缺少中文释义（题库释义的单一事实源，不可为空）',
    });
  }
  // 进阶门槛：默认 C1+；B2 词需显式标注教学理由（标记在 irregularities 首位）
  if (
    card.cefr <= 'B2' &&
    !card.irregularities?.some((s) => s.startsWith('root-teaching-required'))
  ) {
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
  if (card.verification.method === 'source-quote' && !card.verification.quote) {
    errors.push({
      path: 'verification.quote',
      message: 'source-quote 核验必须附权威来源原文引文',
    });
  }
  return errors;
}

/** 学习流准入闸门（与结构校验分离）：未 verified 的词条/题目不得下发给用户 */
export function assertLearningReady(cards: WordCard[]): ValidationError[] {
  return cards
    .filter((c) => c.reviewStatus !== 'verified')
    .map((c) => ({
      path: `word.${c.id}.reviewStatus`,
      message: `${c.surface} 当前为 ${c.reviewStatus}，仅 verified 可进入学习流`,
    }));
}

/**
 * Cloze 唯一性硬规则（规则级保证，不依赖 LLM 自检）：
 *  1. requiredPos 必须等于正确词的主词性；
 *  2. 干扰项必须全部为其他词性 —— 空位所需词性即可唯一定位答案；
 *  3. 批内不得有两个题考查同一个 (pos, word)，避免题目互相剧透。
 * 需要词表索引：options 存 wordId，校验才能读到干扰词的真实词性。
 */
export function assertClozeUnique(
  questions: ClozeQuestion[],
  words: Map<string, WordCard>,
): ValidationError[] {
  const errors: ValidationError[] = [];
  const seen = new Map<string, string>(); // `${pos}:${correctWordId}` -> questionId
  for (const q of questions) {
    const correct = words.get(q.correctWordId);
    if (!correct) {
      errors.push({
        path: `cloze[${q.id}].correctWordId`,
        message: `正确词 ${q.correctWordId} 不在词表中`,
      });
      continue;
    }
    if (correct.pos !== q.requiredPos) {
      errors.push({
        path: `cloze[${q.id}].requiredPos`,
        message: `${correct.surface} 主词性为 ${correct.pos}，与 requiredPos=${q.requiredPos} 不符`,
      });
    }
    if (!q.options.includes(q.correctWordId)) {
      errors.push({
        path: `cloze[${q.id}].options`,
        message: '选项必须包含正确词 id',
      });
    }
    if (new Set(q.options).size !== q.options.length) {
      errors.push({ path: `cloze[${q.id}].options`, message: '选项存在重复词条' });
    }
    for (const optId of q.options) {
      const opt = words.get(optId);
      if (!opt) {
        errors.push({
          path: `cloze[${q.id}].options`,
          message: `候选词条 ${optId} 不在词表中`,
        });
        continue;
      }
      if (optId !== q.correctWordId && opt.pos === q.requiredPos) {
        errors.push({
          path: `cloze[${q.id}].options`,
          message: `干扰项 ${opt.surface} 与正确词同为 ${q.requiredPos}，破坏唯一解`,
        });
      }
    }
    const key = `${q.requiredPos}:${q.correctWordId}`;
    const prev = seen.get(key);
    if (prev && prev !== q.id) {
      errors.push({
        path: `cloze[${q.id}]`,
        message: `与 ${prev} 重复考查同一词，批内互相剧透`,
      });
    }
    seen.set(key, q.id);
  }
  return errors;
}

/** 题目结构校验（不含 reviewStatus 判定：draft 允许入库待审，只是不能进学习流） */
export function validateQuestion(
  q: Question,
  words: Map<string, WordCard>,
  roots: Map<string, RootDefinition>,
): ValidationError[] {
  const errors: ValidationError[] = [];
  for (const id of q.rootIds) {
    if (!roots.has(id)) {
      errors.push({ path: `question[${q.id}].rootIds`, message: `词根 ${id} 不在清单中` });
    }
  }
  for (const id of q.wordIds) {
    if (!words.has(id)) {
      errors.push({ path: `question[${q.id}].wordIds`, message: `词条 ${id} 不在词表中` });
    }
  }
  switch (q.type) {
    case 'meaning-mcq': {
      if (q.options.length !== 4 || q.optionWordIds.length !== 4) {
        errors.push({ path: `mcq[${q.id}]`, message: '四选一必须有 4 个释义与 4 个同位词条 id' });
        break;
      }
      if (new Set(q.optionWordIds).size !== 4) {
        errors.push({ path: `mcq[${q.id}]`, message: '选项词条 id 重复' });
      }
      for (const id of q.optionWordIds) {
        if (!words.has(id)) {
          errors.push({ path: `mcq[${q.id}]`, message: `选项词条 ${id} 不在词表中` });
        }
      }
      if (q.optionWordIds[q.correctIndex] !== q.wordIds[0]) {
        errors.push({
          path: `mcq[${q.id}].correctIndex`,
          message: 'optionWordIds[correctIndex] 必须指向被测词',
        });
      }
      const stemCard = words.get(q.wordIds[0]);
      if (stemCard && q.stem !== stemCard.surface) {
        errors.push({ path: `mcq[${q.id}].stem`, message: 'stem 与被测词 surface 不一致' });
      }
      break;
    }
    case 'spell': {
      if (q.accepted.length === 0) {
        errors.push({ path: `spell[${q.id}].accepted`, message: '至少要有一个可接受拼写' });
      }
      if (q.rootHint.trim() === '') {
        errors.push({ path: `spell[${q.id}].rootHint`, message: '缺少词根提示' });
      }
      break;
    }
    case 'morpheme-match': {
      if (q.options.length !== 4) {
        errors.push({ path: `mm[${q.id}]`, message: '词素匹配必须 4 选 1' });
      }
      if (!roots.has(q.stem)) {
        errors.push({ path: `mm[${q.id}].stem`, message: `词根 ${q.stem} 不在清单中` });
      }
      if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
        errors.push({ path: `mm[${q.id}].correctIndex`, message: 'correctIndex 越界' });
      }
      break;
    }
    case 'cloze':
      break; // 唯一性由 assertClozeUnique 批量校验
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
