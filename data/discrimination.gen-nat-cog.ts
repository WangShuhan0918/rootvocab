import type { Provenance, ReviewStatus } from '../src/types/schema';

/**
 * 近义辨析扩展数据（app 扩展，schema.ts 冻结）。
 *
 * 方法依据《科学之路》对比学习：负样本（相似但不同）是区分力的来源，
 * 距离即成本 → 错选时给出 whyNot（哪里不同）+ anchor（语域锚点）。
 *
 * 硬约束（validateDiscriminations）：
 *  - confusionWordId 必须命中某道 meaning-mcq 的 optionWordIds，
 *    否则是永远无法触发的死数据 → error 阻断。
 *  - wordId 必须命中词表。
 *  本批次均为 ai-draft → 仅 warning。
 */
export interface DiscriminationEntry {
  /** 被测词 id */
  wordId: string;
  /** 用户误选的干扰词 id */
  confusionWordId: string;
  relation: string;
  whyNot: string;
  /** 语域/搭配锚点：什么场景该用被测词 */
  anchor: string;
  reviewStatus: ReviewStatus;
  provenance: Provenance;
}

export function discriminationKey(wordId: string, confusionWordId: string): string {
  return `${wordId}::${confusionWordId}`;
}

const PV: Provenance = {
  generatedBy: 'ai-draft@rootvocab-round2',
  generatedAt: '2026-11-30T00:00:00Z',
  sources: ['教学法依据：《科学之路》对比学习；词条释义沿用冻结 WORDS 批次'],
};

export const DISCRIMINATIONS: DiscriminationEntry[] = [
  {
    wordId: 'congenital',
    confusionWordId: 'innate',
    relation: 'near-synonym',
    whyNot:
      'innate 偏抽象的天生禀赋（innate talent 天赋、innate sense 与生俱来的直觉）；congenital 偏出生那一刻就客观存在的事实，常带医学/缺陷语域（congenital heart defect 先天性心脏病）。两者都“生来就有”，但一个讲禀性，一个讲出生即存在。',
    anchor: '疾病、缺陷、身体结构 → congenital；能力、品质、倾向 → innate。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
];
