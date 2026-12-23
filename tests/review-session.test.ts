import { describe, expect, it } from 'vitest';

import type { ReviewCardRow } from '../src/lib/fsrs';
import type { ClozeQuestion, WordCard } from '../src/types/schema';
import type { ReviewRootBatch, ReviewVisitItem } from '../src/lib/review-session';
import {
  blankSurfaceInSentence,
  buildReviewVisit,
  deriveNewCloze,
  deriveE2zh,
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

/** 展平批次 → 词条序（与逐词流的断言同形） */
function flattenBatches(batches: ReviewRootBatch[]): ReviewVisitItem[] {
  return batches.flatMap((b) => b.items);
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

  it('识别常见屈折与派生形式，避免误回退旧题库', () => {
    expect(blankSurfaceInSentence('The protest began with fresh prospects.', 'prospect')).toBe(
      'The protest began with fresh ____.',
    );
    expect(blankSurfaceInSentence('The protest degenerated into rioting.', 'degenerate')).toBe(
      'The protest ____ into rioting.',
    );
    expect(blankSurfaceInSentence('Phototropism curved the seedling.', 'tropism')).toBe(
      '____ curved the seedling.',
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

describe('deriveE2zh：看英文选中文巩固题（D26 修订）', () => {
  it('stem = surface，选项为中文释义（gloss），目标释义落位由打乱决定', () => {
    const wordsById = new Map(
      ['w1', 'w2', 'w3', 'w4'].map((id) => [id, word(id)]),
    );
    const e2zh = deriveE2zh(word('w1'), ['w2', 'w3', 'w4'], wordsById);
    expect(e2zh).not.toBeNull();
    expect(e2zh!.stem).toBe('w1');
    expect(e2zh!.options).toHaveLength(4);
    // options[i] 与 optionWordIds[i] 同位：目标词的选项 = 它的 gloss
    expect(e2zh!.optionWordIds[e2zh!.correctIndex]).toBe('w1');
    expect(e2zh!.options[e2zh!.correctIndex]).toBe('w1 中文释义');
    expect(e2zh!.id).toBe('e2zh-w1');
    // 同词同落位（FNV-1a 稳定，跨会话可复现）
    expect(deriveE2zh(word('w1'), ['w2', 'w3', 'w4'], wordsById)!.correctIndex).toBe(
      e2zh!.correctIndex,
    );
  });

  it('干扰项不足 / 词库无此词 → null（防御，环节跳过）', () => {
    const wordsById = new Map(['w1', 'w2'].map((id) => [id, word(id)]));
    expect(deriveE2zh(word('w1'), [], wordsById)).toBeNull();
    expect(deriveE2zh(word('w1'), ['zzz'], wordsById)).toBeNull();
  });
});

describe('同根干扰项优先 + 确定性打乱（D24）', () => {
  it('主测选项：同根词优先于 bank，不足 4 时 bank 补足，正确词在列', () => {
    const cloze = deriveNewCloze(
      word('w1', { cognates: ['w2', 'w3'] }),
      bankCloze('cloze-w1', 'w1', ['w1', 'w7', 'w8', 'w9']),
    );
    expect(cloze).not.toBeNull();
    expect(cloze!.options).toHaveLength(4);
    const distractors = cloze!.options.filter((id) => id !== 'w1');
    // 同根词优先：w2、w3 必须在列
    expect(distractors).toEqual(expect.arrayContaining(['w2', 'w3']));
    // 同根不足 3 个，第 4 项由 bank 补足
    expect(distractors).toContain('w7');
    expect(cloze!.options).toContain('w1');
  });

  it('同根词充足时 4 项全为同根（正确词 + 3 同根）', () => {
    const cloze = deriveNewCloze(
      word('w1', { cognates: ['w2', 'w3', 'w4', 'w5'] }),
      bankCloze('cloze-w1', 'w1', ['w1', 'w7', 'w8', 'w9']),
    );
    expect(cloze).not.toBeNull();
    expect([...cloze!.options].sort()).toEqual(['w1', 'w2', 'w3', 'w4']);
  });

  it('选项顺序确定性打乱：同词同结果，正确词在列', () => {
    const w = word('w1', { cognates: ['w2', 'w3', 'w4'] });
    const a = deriveNewCloze(w, null, ['w2', 'w3', 'w4']);
    const b = deriveNewCloze(w, null, ['w2', 'w3', 'w4']);
    expect(a).not.toBeNull();
    expect(a!.options).toEqual(b!.options); // 同种子同结果
    expect(a!.options).toHaveLength(4);
    expect(a!.options).toContain('w1');
  });

  it('e2zh：≥2 同根干扰项；同根不足 2 个时由 bank 补足', () => {
    const wordsById = new Map(['w1', 'w2', 'w3', 'w7', 'w8'].map((id) => [id, word(id)]));
    // 主测选项为同根优先：w1 + 2 同根 + 1 bank
    const main = deriveNewCloze(
      word('w1', { cognates: ['w2', 'w3'] }),
      bankCloze('cloze-w1', 'w1', ['w1', 'w7', 'w8']),
    );
    const e2zh = deriveE2zh(word('w1'), main!.options, wordsById);
    expect(e2zh).not.toBeNull();
    expect(e2zh!.options).toHaveLength(4);
    // optionWordIds 含 ≥2 同根（w2、w3）+ bank 补足（w7）
    const distractorIds = e2zh!.optionWordIds.filter((id) => id !== 'w1');
    expect(distractorIds).toEqual(expect.arrayContaining(['w2', 'w3']));
    expect(distractorIds).toEqual(expect.arrayContaining(['w7']));
    expect(e2zh!.optionWordIds[e2zh!.correctIndex]).toBe('w1');
  });

  it('cognates（surface 串）解析为在库词 id：不在本批次的同根词不进任何选项', () => {
    const input = baseInput();
    input.wordsById.set(
      'w1',
      word('w1', { cognates: ['w2', 'ghost-not-in-batch'] }),
    );
    const visit = flattenBatches(buildReviewVisit(input));
    // 主测选项
    expect(visit[0].main.options).toContain('w2');
    expect(visit[0].main.options).not.toContain('ghost-not-in-batch');
    // e2zh 与主测同源
    expect(visit[0].e2zh!.optionWordIds).toContain('w2');
    expect(visit[0].e2zh!.optionWordIds).not.toContain('ghost-not-in-batch');
  });

  it('id ≠ surface 时 cognates（surface 串）仍能解析到词', () => {
    const input = baseInput(['w1', 'w2']);
    input.wordsById.set('w1', word('w1', { cognates: ['W2'] }));
    input.wordsById.set('w2', word('w2', { surface: 'W2' })); // surface ≠ id
    const visit = flattenBatches(buildReviewVisit(input));
    expect(visit[0].main.options).toContain('w2');
    expect(visit[0].e2zh!.optionWordIds).toContain('w2');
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

describe('buildReviewVisit：访视装配（D22 3b + D23/D26 修订）', () => {
  it('默认：每词主测为派生新题 + 看英文选中文巩固题，无辅测，tier 按各卡 reps', () => {
    const input = baseInput();
    input.cardByWord.get('w1')!.reps = 1;
    input.cardByWord.get('w3')!.reps = 2;
    input.cardByWord.get('w5')!.reps = 5;
    const visit = flattenBatches(buildReviewVisit(input));
    expect(visit).toHaveLength(5);
    // 主测 = examples 派生新题（非 L2 bank 句）
    expect(visit[0].main.sentence).toBe('The ____ example works.');
    expect(visit[0].main.id).toBe('review-cloze-w1');
    // 看英文选中文巩固题始终出现
    expect(visit[0].e2zh).not.toBeNull();
    expect(visit[0].e2zh!.stem).toBe('w1');
    expect(visit[0].e2zh!.options).toHaveLength(4);
    expect(visit[0].e2zh!.optionWordIds[visit[0].e2zh!.correctIndex]).toBe('w1');
    expect(visit[0].aux).toBeNull();
    expect(visit[2].tier).toBe('pos-only');
    expect(visit[4].tier).toBe('bare');
  });

  it('例子不含词形 → 主测回退 bank cloze，e2zh 干扰项仍来自 bank', () => {
    const input = baseInput();
    input.wordsById.set(
      'w1',
      word('w1', { examples: [{ en: 'Unrelated sentence.', zh: '无关' }] }),
    );
    const visit = flattenBatches(buildReviewVisit(input));
    expect(visit[0].main.id).toBe('cloze-w1'); // 回退 bank
    expect(visit[0].main.sentence).toBe('The w1 bank sentence.');
    expect(visit[0].e2zh).not.toBeNull(); // 干扰项来自 bank 选项
    expect(visit[0].e2zh!.optionWordIds).toContain('w1');
  });

  it('lapses ≥ 1 → 拼写辅测', () => {
    const input = baseInput();
    input.cardByWord.get('w2')!.lapses = 1;
    const visit = flattenBatches(buildReviewVisit(input));
    expect(visit[1].aux).toEqual({ kind: 'spell', questionId: 'spell-w2' });
    expect(visit[0].aux).toBeNull();
  });

  it('有混淆对且未 lapse → 辨析 MCQ 辅测（点名 confusedWith）', () => {
    const input = baseInput();
    input.confusedWithByWord.set('w4', new Set(['w2', 'w3']));
    const visit = flattenBatches(buildReviewVisit(input));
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
    const visit = flattenBatches(buildReviewVisit(input));
    expect(visit[0].aux?.kind).toBe('spell');
  });

  it('spellAuxEnabled=false：lapses 词改走混淆对辅测，无混淆对则无辅测', () => {
    const input = baseInput();
    input.cardByWord.get('w1')!.lapses = 1;
    input.confusedWithByWord.set('w1', new Set(['w2']));
    input.cardByWord.get('w2')!.lapses = 1; // 无混淆对
    const visit = flattenBatches(buildReviewVisit(input));
    const visit2 = flattenBatches(buildReviewVisit({ ...input, spellAuxEnabled: false }));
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
    const visit = flattenBatches(buildReviewVisit(input));
    expect(visit.map((v) => v.wordId)).toEqual(['w1']);
  });

  it('空队列 → 空访视', () => {
    expect(buildReviewVisit(baseInput([]))).toEqual([]);
  });
});

describe('按词根批次（D25）：buildReviewVisit 返回 ReviewRootBatch[]', () => {
  /** 两根基准夹具：r1 组 w1..w3，r2 组 w4..w5 */
  function twoRootsInput() {
    const input = baseInput();
    input.wordsById.set('w1', word('w1', { rootIds: ['r1'] }));
    input.wordsById.set('w2', word('w2', { rootIds: ['r1'] }));
    input.wordsById.set('w3', word('w3', { rootIds: ['r1'] }));
    input.wordsById.set('w4', word('w4', { rootIds: ['r2'] }));
    input.wordsById.set('w5', word('w5', { rootIds: ['r2'] }));
    return input;
  }

  it('按词根分批：同根词同批，批序保留队列序', () => {
    const batches = buildReviewVisit(twoRootsInput());
    expect(batches).toHaveLength(2);
    expect(batches[0].rootId).toBe('r1');
    expect(batches[0].items.map((i) => i.wordId)).toEqual(['w1', 'w2', 'w3']);
    expect(batches[1].rootId).toBe('r2');
    expect(batches[1].items.map((i) => i.wordId)).toEqual(['w4', 'w5']);
  });

  it('巩固题呈现顺序：同日同输入同序（确定性打乱，不重复）', () => {
    const input = baseInput();
    const a = buildReviewVisit(input);
    const b = buildReviewVisit(input);
    expect(a).toHaveLength(1); // 单根 → 单批
    expect(a[0].rootId).toBe('g');
    expect(a[0].consolidateOrder).toEqual(b[0].consolidateOrder); // 同 seed 同结果（跨会话可复现）
    expect(a[0].consolidateOrder).toHaveLength(5);
    expect(new Set(a[0].consolidateOrder).size).toBe(5); // 不重复
    expect(a[0].consolidateOrder.slice().sort()).toEqual(['w1', 'w2', 'w3', 'w4', 'w5']);
    // 日期换 → seed 换（seed = consolidate-${rootId}-${dateKey}）
    const withDate = buildReviewVisit({ ...input, dateKey: '2026-12-16' });
    expect(withDate[0].consolidateOrder.slice().sort()).toEqual(['w1', 'w2', 'w3', 'w4', 'w5']);
  });

  it('巩固题顺序相对选词填空序有打乱（非原样）', () => {
    const batches = buildReviewVisit(baseInput());
    const clozeOrder = batches[0].items.map((i) => i.wordId);
    expect(batches[0].consolidateOrder).not.toEqual(clozeOrder);
  });

  it('辅测顺序：本批有辅测的词按选词填空序', () => {
    const input = baseInput();
    input.cardByWord.get('w1')!.lapses = 1; // w1 → 拼写
    input.cardByWord.get('w3')!.lapses = 1; // w3 → 拼写
    const batches = buildReviewVisit(input);
    expect(batches[0].auxOrder).toEqual(['w1', 'w3']);
  });

  it('辅测顺序：拼写与辨析混合时仍按选词填空序', () => {
    const input = baseInput();
    input.cardByWord.get('w2')!.lapses = 1; // w2 → 拼写
    input.confusedWithByWord.set('w4', new Set(['w5'])); // w4 → 辨析
    const batches = buildReviewVisit(input);
    expect(batches[0].auxOrder).toEqual(['w2', 'w4']);
  });
});
