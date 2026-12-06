/**
 * 复习会话装配——纯函数核（D22 3b）。
 * 无 DB / RN 依赖；tests/ 只测本模块。读库胶水在 app/review.tsx。
 *
 * 设计落点：
 *  - **渐进遮蔽**（D22 §2.3；借《科学之路》自监督「可见部分逐步收缩、预测难度递增」）：
 *    按 FSRS `reps` 分三档——reps≤1 首评：词根提示 + 词性；reps=2：只给词性；reps≥3：裸句。
 *  - **条件辅测**（D22 §2.3，每词 0–1 条）：
 *    `lapses ≥ 1` → 拼写（产出式回忆）；否则存在混淆对 → 辨析 MCQ。二者取一。
 *  - **辅测是诊断练习，不参与 FSRS 排期**：作答只写 response_events（flags=review-aux），
 *    排期由主测 cloze 单独裁决（flags=review-main 一次性 applyRating）。理由：若辅测答错
 *    触发 Again，会出现「拼写弱 → Again → 10min 后重测仍拼错 → Again」死循环；
 *    辅测弱项仍通过事件表进入混淆分析与 3c 的优化数据。
 *  - 主测必须是 cloze；无 cloze 或无 FSRS 卡的词跳过（防御，现有 820 词全覆盖）。
 */
import type { ReviewCardRow } from './fsrs';

export type MaskingTier = 'root-hint' | 'pos-only' | 'bare';

export type ReviewAux =
  | { kind: 'spell'; questionId: string }
  | {
      kind: 'confusion-mcq';
      questionId: string;
      /** 曾被误答成的对手词 id（反馈时点名「你把它误选为 X」） */
      confusedWith: readonly string[];
    };

export interface ReviewVisitItem {
  wordId: string;
  /** 渐进遮蔽档位（见模块头） */
  tier: MaskingTier;
  main: { kind: 'cloze'; questionId: string };
  aux: ReviewAux | null;
}

export interface BuildReviewVisitInput {
  /** 本次到期队列（已按日计划取前 M，超期最久优先） */
  wordIds: readonly string[];
  /** wordId → FSRS 卡（用于 reps / lapses） */
  cardByWord: ReadonlyMap<string, ReviewCardRow>;
  /** wordId → cloze 题 id（每词取首个） */
  clozeQuestionIdByWord: ReadonlyMap<string, string>;
  /** wordId → meaning-mcq 题 id（每词取首个，作辨析辅测） */
  mcqQuestionIdByWord: ReadonlyMap<string, string>;
  /** wordId → spell 题 id（每词取首个） */
  spellQuestionIdByWord: ReadonlyMap<string, string>;
  /** 聚合混淆对：wordId → 被误答成的对手词集合（getConfusionPairs 派生） */
  confusedWithByWord: ReadonlyMap<string, ReadonlySet<string>>;
  /**
   * 拼写辅测开关（D22 §2.3「或用户在设置里调高拼写权重」；设置项 3c 接入）。
   * 默认 true = 走 lapses 规则。false 时 lapses 词改走混淆对辅测（若有）。
   */
  spellAuxEnabled?: boolean;
}

/** 渐进遮蔽档位：reps 是「历史评分次数」，首评（reps≤1）给最多支架 */
export function maskingTierForReps(reps: number): MaskingTier {
  if (reps <= 1) return 'root-hint';
  if (reps === 2) return 'pos-only';
  return 'bare';
}

export function buildReviewVisit(input: BuildReviewVisitInput): ReviewVisitItem[] {
  const spellEnabled = input.spellAuxEnabled ?? true;
  const items: ReviewVisitItem[] = [];

  for (const wordId of input.wordIds) {
    const card = input.cardByWord.get(wordId);
    if (!card) continue; // 防御：到期队列必须来自 review_cards
    const clozeQuestionId = input.clozeQuestionIdByWord.get(wordId);
    if (!clozeQuestionId) continue; // 无语境题无法主测（现有词库全覆盖）

    let aux: ReviewAux | null = null;
    if (spellEnabled && card.lapses >= 1) {
      const spellQuestionId = input.spellQuestionIdByWord.get(wordId);
      if (spellQuestionId) aux = { kind: 'spell', questionId: spellQuestionId };
    }
    if (!aux && (input.confusedWithByWord.get(wordId)?.size ?? 0) > 0) {
      const mcqQuestionId = input.mcqQuestionIdByWord.get(wordId);
      if (mcqQuestionId) {
        aux = {
          kind: 'confusion-mcq',
          questionId: mcqQuestionId,
          confusedWith: [...(input.confusedWithByWord.get(wordId) ?? [])],
        };
      }
    }

    items.push({
      wordId,
      tier: maskingTierForReps(card.reps),
      main: { kind: 'cloze', questionId: clozeQuestionId },
      aux,
    });
  }

  return items;
}
