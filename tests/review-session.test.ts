import { describe, expect, it } from 'vitest';

import type { ReviewCardRow } from '../src/lib/fsrs';
import { buildReviewVisit, maskingTierForReps } from '../src/lib/review-session';

function card(wordId: string, over: Partial<ReviewCardRow> = {}): ReviewCardRow {
  return {
    wordId,
    stability: 5,
    difficulty: 3,
    state: 2,
    scheduleStatus: 'review',
    dueAt: '2026-12-05T09:00:00.000Z',
    lastReviewAt: '2026-12-01T09:00:00.000Z',
    reps: 1,
    lapses: 0,
    scheduledDays: 5,
    learningStep: 0,
    updatedAt: '2026-12-05T09:00:00.000Z',
    ...over,
  };
}

/** 五词基准夹具：w1..w5 均有卡、cloze、mcq、spell；无混淆对 */
function baseInput(wordIds = ['w1', 'w2', 'w3', 'w4', 'w5']) {
  const cardByWord = new Map(wordIds.map((id) => [id, card(id)]));
  const clozeQuestionIdByWord = new Map(wordIds.map((id) => [id, `cloze-${id}`]));
  const mcqQuestionIdByWord = new Map(wordIds.map((id) => [id, `mcq-${id}`]));
  const spellQuestionIdByWord = new Map(wordIds.map((id) => [id, `spell-${id}`]));
  const confusedWithByWord = new Map<string, ReadonlySet<string>>();
  return {
    wordIds,
    cardByWord,
    clozeQuestionIdByWord,
    mcqQuestionIdByWord,
    spellQuestionIdByWord,
    confusedWithByWord,
  };
}

describe('maskingTierForReps：渐进遮蔽三档（D22 §2.3）', () => {
  it('reps≤1 首评给词根提示；reps=2 只给词性；reps≥3 裸句', () => {
    expect(maskingTierForReps(0)).toBe('root-hint'); // 防御：理论不出现
    expect(maskingTierForReps(1)).toBe('root-hint');
    expect(maskingTierForReps(2)).toBe('pos-only');
    expect(maskingTierForReps(3)).toBe('bare');
    expect(maskingTierForReps(10)).toBe('bare');
  });

  it('严格单调：档位随 reps 只会变难不会回退', () => {
    const order = { 'root-hint': 0, 'pos-only': 1, bare: 2 } as const;
    let prev = 0;
    for (let reps = 0; reps <= 20; reps++) {
      const t = order[maskingTierForReps(reps)];
      expect(t).toBeGreaterThanOrEqual(prev);
      prev = t;
    }
  });
});

describe('buildReviewVisit：访视装配（D22 3b）', () => {
  it('默认：每词主测 cloze，无辅测，tier 按各卡 reps', () => {
    const input = baseInput();
    input.cardByWord.get('w1')!.reps = 1;
    input.cardByWord.get('w3')!.reps = 2;
    input.cardByWord.get('w5')!.reps = 5;
    const visit = buildReviewVisit(input);
    expect(visit).toHaveLength(5);
    expect(visit[0]).toEqual({
      wordId: 'w1',
      tier: 'root-hint',
      main: { kind: 'cloze', questionId: 'cloze-w1' },
      aux: null,
    });
    expect(visit[2].tier).toBe('pos-only');
    expect(visit[4].tier).toBe('bare');
  });

  it('lapses ≥ 1 → 拼写辅测', () => {
    const input = baseInput();
    input.cardByWord.get('w2')!.lapses = 1;
    const visit = buildReviewVisit(input);
    expect(visit[1].aux).toEqual({ kind: 'spell', questionId: 'spell-w2' });
    expect(visit[0].aux).toBeNull();
  });

  it('有混淆对且未 lapse → 辨析 MCQ 辅测（点名 confusedWith）', () => {
    const input = baseInput();
    input.confusedWithByWord.set('w4', new Set(['w2', 'w3']));
    const visit = buildReviewVisit(input);
    expect(visit[3].aux).toEqual({
      kind: 'confusion-mcq',
      questionId: 'mcq-w4',
      confusedWith: ['w2', 'w3'],
    });
  });

  it('lapses 与混淆对并存 → 拼写优先（FSRS 状态是更系统的信号）', () => {
    const input = baseInput();
    input.cardByWord.get('w1')!.lapses = 2;
    input.confusedWithByWord.set('w1', new Set(['w2']));
    const visit = buildReviewVisit(input);
    expect(visit[0].aux?.kind).toBe('spell');
  });

  it('spellAuxEnabled=false：lapses 词改走混淆对辅测，无混淆对则无辅测', () => {
    const input = baseInput();
    input.cardByWord.get('w1')!.lapses = 1;
    input.confusedWithByWord.set('w1', new Set(['w2']));
    input.cardByWord.get('w2')!.lapses = 1; // 无混淆对
    const visit = buildReviewVisit(input, );
    const visit2 = buildReviewVisit({ ...input, spellAuxEnabled: false });
    // 默认开启时 w1 走 spell
    expect(visit[0].aux?.kind).toBe('spell');
    // 关闭拼写后 w1 走 confusion-mcq；w2 无辅测
    expect(visit2[0].aux?.kind).toBe('confusion-mcq');
    expect(visit2[1].aux).toBeNull();
  });

  it('防御跳过：无 FSRS 卡 / 无 cloze 主测题的词不入访视', () => {
    const input = baseInput(['w1', 'w2', 'w3']);
    input.cardByWord.delete('w2'); // 无卡
    input.clozeQuestionIdByWord.delete('w3'); // 无 cloze
    const visit = buildReviewVisit(input);
    expect(visit.map((v) => v.wordId)).toEqual(['w1']);
  });

  it('空队列 → 空访视', () => {
    expect(buildReviewVisit(baseInput([]))).toEqual([]);
  });
});
