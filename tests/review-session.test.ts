import { describe, expect, it } from 'vitest';

import type { ReviewCardRow } from '../src/lib/fsrs';
import type { ClozeQuestion, WordCard } from '../src/types/schema';
import {
  blankSurfaceInSentence,
  buildReviewVisit,
  deriveNewCloze,
  deriveZh2e,
  maskingTierForReps,
} from '../src/lib/review-session';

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

/** 最小词卡夹具：id = surface；examples[0] = 含该词的语境句 */
function word(id: string, over: Partial<WordCard> = {}): WordCard {
  return {
    id,
    surface: id,
    ipa: { us: '', uk: '' },
    pos: 'adj',
    rootIds: ['g'],
    cefr: 'C1',
    frequencyRank: 1,
    difficulty: 2,
    gloss: `${id} 中文释义`,
    decomposition: [],
    morphemeGloss: `${id} morph`,
    mnemonic: '',
    examples: [{ en: `The ${id} example works.`, zh: `${id} 例句译文` }],
    collocations: [],
    synonyms: [],
    cognates: [],
    provenance: { generatedBy: 'test', generatedAt: '2026-01-01T00:00:00Z' },
    verification: { method: 'none' },
    reviewStatus: 'verified',
    ...over,
  };
}

/** bank cloze 夹具（L2 原题，用于回退与干扰项） */
function bankCloze(id: string, wordId: string, options: string[]): ClozeQuestion {
  return {
    id,
    type: 'cloze',
    wordIds: [wordId],
    rootIds: ['g'],
    difficulty: 2,
    generatorVersion: 'test@1',
    provenance: { generatedBy: 'test', generatedAt: '2026-01-01T00:00:00Z' },
    reviewStatus: 'verified',
    sentence: `The ${wordId} bank sentence.`,
    requiredPos: 'adj',
    correctWordId: wordId,
    options,
  };
}

/** 五词基准夹具：w1..w5 均有卡、cloze、mcq、spell；无混淆对 */
function baseInput(wordIds = ['w1', 'w2', 'w3', 'w4', 'w5']) {
  const cardByWord = new Map(wordIds.map((id) => [id, card(id)]));
  const wordsById = new Map(wordIds.map((id) => [id, word(id)]));
  const clozeQuestionByWord = new Map(
    wordIds.map((id) => [
      id,
      bankCloze(`cloze-${id}`, id, [id, ...wordIds.filter((x) => x !== id).slice(0, 3)]),
    ]),
  );
  const mcqQuestionIdByWord = new Map(wordIds.map((id) => [id, `mcq-${id}`]));
  const spellQuestionIdByWord = new Map(wordIds.map((id) => [id, `spell-${id}`]));
  const confusedWithByWord = new Map<string, ReadonlySet<string>>();
  return {
    wordIds,
    cardByWord,
    wordsById,
    clozeQuestionByWord,
    mcqQuestionIdByWord,
    spellQuestionIdByWord,
    confusedWithByWord,
  };
}

describe('blankSurfaceInSentence：把目标词挖成空位', () => {
  it('命中 → 词边界替换为 ____', () => {
    expect(blankSurfaceInSentence('The congenital case is rare.', 'congenital')).toBe(
      'The ____ case is rare.',
    );
  });

  it('大小写不敏感，且不误伤同前缀词（\\b 边界）', () => {
    expect(blankSurfaceInSentence('This is Congenital.', 'congenital')).toBe('This is ____.');
    expect(blankSurfaceInSentence('They degenerate into mud.', 'degenerate')).toBe(
      'They ____ into mud.',
    );
    expect(blankSurfaceInSentence('Degraded and degenerate.', 'degenerate')).toBe(
      'Degraded and ____.',
    );
  });

  it('句中无该词形 → null（回退 bank cloze）', () => {
    expect(blankSurfaceInSentence('No such word here.', 'congenital')).toBeNull();
    expect(blankSurfaceInSentence('', 'congenital')).toBeNull();
    expect(blankSurfaceInSentence('x', '')).toBeNull();
  });

  it('正则特殊字符安全转义', () => {
    // 连字符词形不应被当成分组
    expect(blankSurfaceInSentence('The non-existent plan.', 'non-existent')).toBe(
      'The ____ plan.',
    );
  });
});

describe('deriveNewCloze：复习新题主测（D23 修订，非 L2 原题）', () => {
  it('用 examples 语境句挖空派生，与 bank cloze 句不同源', () => {
    const w = word('w1');
    const cloze = deriveNewCloze(w, bankCloze('cloze-w1', 'w1', ['w1', 'w2', 'w3', 'w4']));
    expect(cloze).not.toBeNull();
    expect(cloze!.sentence).toBe('The ____ example works.');
    expect(cloze!.id).toBe('review-cloze-w1');
    expect(cloze!.correctWordId).toBe('w1');
    expect(cloze!.options).toContain('w1');
  });

  it('无 examples / 例子不含词形 → null（调用方回退 bank cloze）', () => {
    expect(deriveNewCloze(word('w1', { examples: [] }), null)).toBeNull();
    expect(
      deriveNewCloze(
        word('w1', { examples: [{ en: 'Some unrelated sentence.', zh: '无关句' }] }),
        bankCloze('cloze-w1', 'w1', ['w1', 'w2', 'w3', 'w4']),
      ),
    ).toBeNull();
  });

  it('bank cloze 缺失时用同根词补足选项（仍含正确词）', () => {
    const cloze = deriveNewCloze(
      word('w1', { cognates: ['w2', 'w3', 'w4', 'w5'] }),
      null,
    );
    expect(cloze).not.toBeNull();
    expect(cloze!.options).toContain('w1');
    expect(cloze!.options.length).toBeGreaterThanOrEqual(4);
  });
});

describe('deriveZh2e：看中文选英文环节（D23 修订）', () => {
  it('stem = gloss，选项为英文表面，目标词落在稳定落位', () => {
    const wordsById = new Map(
      ['w1', 'w2', 'w3', 'w4'].map((id) => [id, word(id)]),
    );
    const zh2e = deriveZh2e(word('w1'), ['w2', 'w3', 'w4'], wordsById);
    expect(zh2e).not.toBeNull();
    expect(zh2e!.stem).toBe('w1 中文释义');
    expect(zh2e!.options).toHaveLength(4);
    expect(zh2e!.options).toContain('w1');
    expect(zh2e!.options[zh2e!.correctIndex]).toBe('w1');
    expect(zh2e!.id).toBe('zh2e-w1');
    // 同词同落位（FNV-1a 稳定，跨会话可复现）
    expect(deriveZh2e(word('w1'), ['w2', 'w3', 'w4'], wordsById)!.correctIndex).toBe(
      zh2e!.correctIndex,
    );
  });

  it('干扰项不足 / 词库无此词 → null（防御，环节跳过）', () => {
    const wordsById = new Map(['w1', 'w2'].map((id) => [id, word(id)]));
    expect(deriveZh2e(word('w1'), [], wordsById)).toBeNull();
    expect(deriveZh2e(word('w1'), ['zzz'], wordsById)).toBeNull();
  });
});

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

describe('buildReviewVisit：访视装配（D22 3b + D23 修订）', () => {
  it('默认：每词主测为派生新题 + 看中文选英文，无辅测，tier 按各卡 reps', () => {
    const input = baseInput();
    input.cardByWord.get('w1')!.reps = 1;
    input.cardByWord.get('w3')!.reps = 2;
    input.cardByWord.get('w5')!.reps = 5;
    const visit = buildReviewVisit(input);
    expect(visit).toHaveLength(5);
    // 主测 = examples 派生新题（非 L2 bank 句）
    expect(visit[0].main.sentence).toBe('The ____ example works.');
    expect(visit[0].main.id).toBe('review-cloze-w1');
    // 看中文选英文环节始终出现
    expect(visit[0].zh2e).not.toBeNull();
    expect(visit[0].zh2e!.stem).toBe('w1 中文释义');
    expect(visit[0].zh2e!.options).toHaveLength(4);
    expect(visit[0].zh2e!.options[visit[0].zh2e!.correctIndex]).toBe('w1');
    expect(visit[0].aux).toBeNull();
    expect(visit[2].tier).toBe('pos-only');
    expect(visit[4].tier).toBe('bare');
  });

  it('例子不含词形 → 主测回退 bank cloze，zh2e 干扰项仍来自 bank', () => {
    const input = baseInput();
    input.wordsById.set(
      'w1',
      word('w1', { examples: [{ en: 'Unrelated sentence.', zh: '无关' }] }),
    );
    const visit = buildReviewVisit(input);
    expect(visit[0].main.id).toBe('cloze-w1'); // 回退 bank
    expect(visit[0].main.sentence).toBe('The w1 bank sentence.');
    expect(visit[0].zh2e).not.toBeNull(); // 干扰项来自 bank 选项
    expect(visit[0].zh2e!.options).toContain('w1');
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
    const visit = buildReviewVisit(input);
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
    input.wordsById.delete('w3'); // 无词卡 → 无主测题
    const visit = buildReviewVisit(input);
    expect(visit.map((v) => v.wordId)).toEqual(['w1']);
  });

  it('空队列 → 空访视', () => {
    expect(buildReviewVisit(baseInput([]))).toEqual([]);
  });
});
