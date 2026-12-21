/**
 * 闪电复习——纯函数核（D27 · 2026-12-21 用户「30 秒微会话」需求）。
 * 无 DB / RN 依赖；tests/ 只测本模块。读库胶水在 app/lightning.tsx。
 *
 * 形态：从今日到期队列取前 5 词，流式做派生新题 cloze（与 /review 主测同源，
 * deriveNewCloze；渐进遮蔽档位沿用 reps 三档）。目标单次 30–60 秒刷完。
 *
 * 与 /review 的差别（微会话取舍）：
 *  - 不做巩固题/辅测——单次只保留一个完整「提示 → 提取 → 纠错」闭环；
 *  - **错词即时回炉**：答错（grade < 1）的词进入回炉队列，本组末尾重考一次
 *    （practice-only：事件 flag review-lightning，role=aux，不写 review_cards、
 *    不触发 applyRating——排期仍由 /review 主测唯一裁决，避免短间隔重复评分
 *    干扰 FSRS 稳定性估计；回炉通过与否只作完成页反馈）。
 *  - 断点续学零成本：闪电组是 5 词的即时体验，无跨会话断点——中途退出即丢弃，
 *    到期队列不变（天然幂等，与 /review 同纪律）。
 *
 * 事件纪律：每词作答写 response_events（mode='review'，flags=review-lightning
 * + review-aux，role 由调用方传 aux）——进入混淆分析与优化数据，但不改排期。
 * 混淆对口径：与巩固题同理由 storage.getConfusionPairs 排除（回炉前刚看过正确答案，
 * 此时的混淆不是真实弱点）→ getConfusionPairs 的排除 pattern 需同时覆盖
 * review-lightning（见 storage.ts）。
 */
import type { ClozeQuestion, WordCard } from '../types/schema';
import { deriveNewCloze, maskingTierForReps, type MaskingTier } from './review-session';
import type { ReviewCardRow } from './fsrs';

/** 单次闪电组词数（30–60s：5 词 × ~8s） */
export const LIGHTNING_SIZE = 5;

export interface LightningItem {
  wordId: string;
  /** 渐进遮蔽档位（与 /review 主测同口径） */
  tier: MaskingTier;
  /** 主测：派生新题 cloze（派生失败回退 bank cloze，同 buildReviewVisit） */
  main: ClozeQuestion;
}

export interface BuildLightningInput {
  /** 今日到期队列（已按日计划排序；取前 LIGHTNING_SIZE） */
  wordIds: readonly string[];
  cardByWord: ReadonlyMap<string, ReviewCardRow>;
  wordsById: ReadonlyMap<string, WordCard>;
  /** wordId → bank cloze（派生失败回退 + 干扰项补足） */
  clozeQuestionByWord: ReadonlyMap<string, ClozeQuestion>;
}

/**
 * 装配一次闪电组：到期队列按序装配（无卡/无词/无主测的词跳过，不占组内名额——
 * 与 buildReviewVisit 防御同口径），再截前 LIGHTNING_SIZE 个有效词。
 * 先过滤后截断：防御跳过不消耗组内名额，凑满 5 题优先。
 */
export function buildLightningSet(input: BuildLightningInput): LightningItem[] {
  const items: LightningItem[] = [];
  for (const wordId of input.wordIds) {
    if (items.length >= LIGHTNING_SIZE) break;
    const card = input.cardByWord.get(wordId);
    const word = input.wordsById.get(wordId);
    if (!card || !word) continue;
    const bankCloze = input.clozeQuestionByWord.get(wordId) ?? null;
    const main = deriveNewCloze(word, bankCloze) ?? bankCloze;
    if (!main) continue;
    items.push({ wordId, tier: maskingTierForReps(card.reps), main });
  }
  return items;
}

/**
 * 完成页统计（纯派生）：用时秒（调用方注入起止）、首答对数、回炉结果。
 * retest = 本组内 grade < 1 的词（蒙对 0.5 也算——与 collapseHasErrors 同基准）。
 */
export interface LightningStats {
  /** 首答词数（不含回炉） */
  total: number;
  /** 首答 grade === 1 的词数 */
  firstPass: number;
  /** 首答 grade < 1 的词 id（回炉队列，保持出现序） */
  retestWordIds: string[];
}

export function summarizeLightning(
  firstPassGrades: ReadonlyArray<{ wordId: string; grade: number }>,
): LightningStats {
  const retestWordIds: string[] = [];
  let firstPass = 0;
  for (const g of firstPassGrades) {
    if (g.grade < 1) retestWordIds.push(g.wordId);
    else firstPass += 1;
  }
  return { total: firstPassGrades.length, firstPass, retestWordIds };
}
