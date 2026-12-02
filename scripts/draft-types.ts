/**
 * 草稿层类型（D15 M0）：语义起草契约的类型唯一事实源。
 *
 * 红线：
 *  - 草稿只含语义层——verification / ipa / reviewStatus / provenance 不得出现，
 *    它们只能由机械证据层与签署步骤产生（任何语义字段都不得绕过证据层进 verified）；
 *  - Draft* = 运行时类型去掉机器字段（reviewStatus / provenance / ipa / verification），
 *    由 scripts/batch-lib.ts 的 assemble* 纯函数机械补齐；
 *  - 本文件仅 import schema 类型（type-only），无 node API、无副作用，
 *    可被 scripts/、tests/、data/ 三方安全 import。
 *
 * 执行序（PLAN.md:125 红线）：本模块是第一步草稿（ai 语义）→
 * scripts/fetch-etymology.ts 机械抽证据 → scripts/assemble-batch.ts 模板出题 →
 * 闸门校验 → --sign 签署。
 */
import type {
  Cefr,
  Decomposition,
  Difficulty,
  Pos,
} from '../src/types/schema';

/** 中英对照例句（草稿层；en 含目标词，zh 为整句翻译） */
export interface DraftExample {
  en: string;
  zh: string;
}

/** 单词条语义草稿（拼装后为 WordCard） */
export interface DraftWord {
  surface: string;
  pos: Pos;
  cefr: Cefr;
  /** 中文释义（具体优于宽泛：MCQ 干扰项需 3 个不同释义） */
  gloss: string;
  /** 词素拆解；必须恰好含 1 个 root 词素，且 form 对应冻结 originForm/同形异义 */
  decomposition: Decomposition;
  /** 拆解串讲：词素义 → 组合义 */
  morphemeGloss: string;
  /** 助记：具体场景钩子，非释义复述 */
  mnemonic: string;
  examples: DraftExample[];
  collocations: string[];
  synonyms: string[];
  antonyms?: string[];
  /** 同根词 surface；限定「已落盘词表 + 本组」内，避免悬空 warning */
  cognates: string[];
  /**
   * 不规则/特殊标注（装配时原样进 WordCard.irregularities）。
   * 硬规则（schema 进阶门槛）：CEFR ≤ B2 的词必须在首位标注
   * 'root-teaching-required：<教学理由>'，否则 validateBatchShape /
   * validateDraftGroupQuality / schema 均报 error（D15 M2）。
   */
  irregularities?: string[];
  /** 词频秩（估填，无权威源——provenance 须诚实声明） */
  frequencyRank: number;
  difficulty: Difficulty;
}

/** 语境填空句草稿（每词 1 句；含 ____ 空位，不含目标词/干扰词整词） */
export interface DraftCloze {
  /** 正确词 surface（装配时映射为 wordId = surface.toLowerCase()） */
  wordId: string;
  sentence: string;
}

/** L2 语境题解析草稿（拼装后为 ClozeNote；questionId 由装配器机械派生） */
export interface DraftClozeNote {
  /** 正确词 wordId（与本根 cloze[].wordId 配对；恰好一条） */
  wordId: string;
  /** 整句中文翻译（空位处已填入正确词） */
  translation: string;
  /** 理解解析：句法/语境线索 + 词义与词根抓手 */
  explanation: string;
}

/** 义项束单元（拼装后为 RootSense） */
export interface DraftRootSense {
  /** 义项标签，如「出生·产生」 */
  sense: string;
  /** 中文释义 */
  gloss: string;
  /** 该义项的记忆钩子 */
  hook: string;
  /** 该义项下的词条 wordId（可选） */
  words?: string[];
}

/** 词根记忆草稿（拼装后为 RootMemoryEntry；rootId 由所在 BatchDraft 提供） */
export interface DraftRootMemory {
  senses: DraftRootSense[];
  memoryHook: string;
  analogies: string[];
}

/** 单根语义草稿（一个词根 5 词） */
export interface BatchDraft {
  rootId: string;
  words: DraftWord[];
  cloze: DraftCloze[];
  /** 每道 cloze 一条解析草稿（按 wordId 配对；M2 起装配期缺一条即 error） */
  clozeNotes?: DraftClozeNote[];
  /** 本根含义束/记忆钩子草稿（M2 起装配期缺省即 error） */
  rootMemory?: DraftRootMemory;
  semanticProvenance: {
    draftedBy: string;
    draftedAt: string;
    note: string;
  };
}

/**
 * 组语义草稿：5 根/组（保持 21 槽 L1 队列与抽样审计口径），末组 1 根。
 * 落盘为 data/drafts/group-NN.draft.ts，导出名 BATCH_GROUP。
 */
export interface DraftGroup {
  groupId: string;
  drafts: BatchDraft[];
  draftedBy: string;
  draftedAt: string;
  note?: string;
}
