import type {
  Cefr,
  Decomposition,
  Difficulty,
  Pos,
} from '../../src/types/schema';

/**
 * 批次 #2 语义草稿：spect（看，order 11，sight-appearance）。
 *
 * 执行序（PLAN.md:125 红线）：本文件是**第一步草稿**（ai 语义），
 * 机械字段（IPA、词源引文）由 scripts/fetch-etymology.ts 从 Wiktionary 证据抽取，
 * 题目由 scripts/assemble-batch.ts 按模板生成，闸门校验通过后才允许 --sign 签署。
 *
 * 本文件**只含语义层**：verification / ipa / reviewStatus 不得出现在草稿，
 * 它们只能由证据层与签署步骤产生——任何语义字段都不得绕过证据层直接进 verified。
 *
 * provenance 诚实标注：gloss / CEFR / 例句 / 搭配 / 助记为 Claude 起草；
 * frequencyRank / difficulty 按词频常识估填，**无权威源**。
 */

export interface DraftExample {
  en: string;
  zh: string;
}

export interface DraftWord {
  surface: string;
  pos: Pos;
  cefr: Cefr;
  gloss: string;
  decomposition: Decomposition;
  morphemeGloss: string;
  mnemonic: string;
  examples: DraftExample[];
  collocations: string[];
  synonyms: string[];
  antonyms?: string[];
  /** 同根词 surface；限定「本批次 + 既有 15 词」内，避免悬空 warning */
  cognates: string[];
  frequencyRank: number;
  difficulty: Difficulty;
}

export interface DraftCloze {
  /** 正确词 surface（组装时映射为 wordId） */
  wordId: string;
  /** 语境句，含 ____ 空位；不复用该词 examples 的句子骨架 */
  sentence: string;
}

export interface BatchDraft {
  rootId: string;
  words: DraftWord[];
  cloze: DraftCloze[];
  semanticProvenance: {
    draftedBy: string;
    draftedAt: string;
    note: string;
  };
}

const SPECT_COGNATES = ['circumspect', 'introspection', 'retrospect', 'suspect', 'prospect'];

export const DRAFT_WORDS: DraftWord[] = [
  {
    surface: 'circumspect',
    pos: 'adj',
    cefr: 'C1',
    gloss: '谨慎的，考虑周全的',
    decomposition: [
      { form: 'circum', lemma: 'circum', type: 'prefix', lang: 'latin', coreImage: '围绕·四周' },
      { form: 'spect', lemma: 'specere', type: 'root', lang: 'latin', coreImage: '看' },
    ],
    morphemeGloss:
      'circum-(围绕) + spect(看)：四处都看一遍再落脚 → 谨慎的、考虑周全的',
    mnemonic:
      'circum(环绕) + spect(看)：先环顾四周(spect)再迈步 → a circumspect approach 慎重的做法',
    examples: [
      {
        en: 'The board was circumspect in approving a deal of that scale.',
        zh: '董事会在批准那样规模的交易时十分谨慎。',
      },
    ],
    collocations: ['circumspect in judgment', 'a circumspect approach', 'circumspect about the risks'],
    synonyms: ['cautious', 'prudent', 'wary'],
    antonyms: ['reckless', 'rash'],
    cognates: SPECT_COGNATES.filter((s) => s !== 'circumspect'),
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'introspection',
    pos: 'n',
    cefr: 'C1',
    gloss: '内省，自我反思',
    decomposition: [
      { form: 'intro', lemma: 'intro-', type: 'prefix', lang: 'latin', coreImage: '向内' },
      { form: 'spect', lemma: 'specere', type: 'root', lang: 'latin', coreImage: '看' },
      { form: 'ion', lemma: '-io', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'intro-(向内) + spect(看) + -ion(行为·结果)：把目光转向自己 → 内省、自我反思',
    mnemonic:
      'intro(向内) + spect(看)：把视线从外部收回内心 → deep introspection 深度自省',
    examples: [
      {
        en: "The novel's power lies in its unflinching introspection.",
        zh: '这部小说的力量在于它毫不回避的自我剖析。',
      },
    ],
    collocations: ['deep introspection', 'a moment of introspection', 'engage in introspection'],
    synonyms: ['self-reflection', 'self-examination'],
    cognates: SPECT_COGNATES.filter((s) => s !== 'introspection'),
    frequencyRank: 14000,
    difficulty: 2,
  },
  {
    surface: 'retrospect',
    pos: 'n',
    cefr: 'C1',
    gloss: '回顾，追忆',
    decomposition: [
      { form: 'retro', lemma: 'retro-', type: 'prefix', lang: 'latin', coreImage: '向后·回溯' },
      { form: 'spect', lemma: 'specere', type: 'root', lang: 'latin', coreImage: '看' },
    ],
    morphemeGloss:
      'retro-(向后) + spect(看)：把视线调回走过的路 → 回顾、追忆',
    mnemonic:
      'retro(往后) + spect(看)：目光折返过去 → in retrospect 事后看来',
    examples: [
      {
        en: "The exhibition was a fond retrospect of the studio's early experiments.",
        zh: '这场展览是对该工作室早期实验的一次温情回顾。',
      },
    ],
    collocations: ['in retrospect', 'with the benefit of retrospect', 'a retrospect of'],
    synonyms: ['recollection', 'reflection'],
    cognates: SPECT_COGNATES.filter((s) => s !== 'retrospect'),
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'suspect',
    pos: 'v',
    cefr: 'C1',
    gloss: '怀疑，不信任（动词）',
    decomposition: [
      { form: 'sus', lemma: 'sub', type: 'prefix', lang: 'latin', coreImage: '在下·暗中' },
      { form: 'spect', lemma: 'specere', type: 'root', lang: 'latin', coreImage: '看' },
    ],
    morphemeGloss:
      'sus-(=sub- 在下、暗中) + spect(看)：从暗处往上盯看 → 怀疑、不信任（s 与 spect 首字母相叠）',
    mnemonic:
      'sus(暗处) + spect(看)：躲在暗处盯着看 → suspect a hoax 怀疑是骗局',
    examples: [
      {
        en: 'Investigators suspect that the fire was started deliberately.',
        zh: '调查人员怀疑火灾是人为纵火。',
      },
    ],
    collocations: ['suspect a hoax', 'suspect foul play', 'suspect that'],
    synonyms: ['doubt', 'question', 'distrust'],
    antonyms: ['trust', 'believe'],
    cognates: SPECT_COGNATES.filter((s) => s !== 'suspect'),
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'prospect',
    pos: 'n',
    cefr: 'C1',
    gloss: '前景，展望',
    decomposition: [
      { form: 'pro', lemma: 'pro-', type: 'prefix', lang: 'latin', coreImage: '向前·在前' },
      { form: 'spect', lemma: 'specere', type: 'root', lang: 'latin', coreImage: '看' },
    ],
    morphemeGloss:
      'pro-(向前) + spect(看)：向前看所见的 → 前景、展望',
    mnemonic:
      'pro(往前) + spect(看)：把视线投向前方 → bright prospect 光明前景',
    examples: [
      {
        en: 'The merger opens up fresh prospects for expansion in Asia.',
        zh: '这笔并购为在亚洲扩张开辟了新前景。',
      },
    ],
    collocations: ['bright prospects', 'career prospects', 'prospects for growth'],
    synonyms: ['outlook', 'promise', 'potential'],
    cognates: SPECT_COGNATES.filter((s) => s !== 'prospect'),
    frequencyRank: 4500,
    difficulty: 1,
  },
];

/** 语境填空句（每词 1 句）：不复用该词 examples 的句子骨架 */
export const DRAFT_CLOZE: DraftCloze[] = [
  {
    wordId: 'circumspect',
    sentence:
      'With the site history of landslides, engineers took a _____ approach to the foundation design.',
  },
  {
    wordId: 'introspection',
    sentence:
      'The workshop asked each participant to trade their phones for an hour of quiet _____.',
  },
  {
    wordId: 'retrospect',
    sentence:
      "In _____, the committee's initial caution looks less like hesitation than good judgment.",
  },
  {
    wordId: 'suspect',
    sentence:
      'The auditors had no reason to _____ misconduct until the anomalous third-quarter filings surfaced.',
  },
  {
    wordId: 'prospect',
    sentence: 'The _____ of a prolonged dock strike unsettled commodity traders.',
  },
];

export const BATCH_DRAFT: BatchDraft = {
  rootId: 'spect',
  words: DRAFT_WORDS,
  cloze: DRAFT_CLOZE,
  semanticProvenance: {
    draftedBy: 'claude@rootvocab-round5',
    draftedAt: '2026-12-01',
    note:
      'gloss/CEFR/拆解/例句/搭配/助记为 Claude 起草；frequencyRank/difficulty 按词频常识估填，无权威源；机械字段（IPA、词源引文）由证据层产生',
  },
};
