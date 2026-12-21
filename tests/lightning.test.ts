import { describe, expect, it } from 'vitest';

import type { ReviewCardRow } from '../src/lib/fsrs';
import type { ClozeQuestion, WordCard } from '../src/types/schema';
import { buildLightningSet, LIGHTNING_SIZE, summarizeLightning } from '../src/lib/lightning';

function card(wordId: string, over: Partial<ReviewCardRow> = {}): ReviewCardRow {
  return {
    wordId,
    stability: 5,
    difficulty: 3,
    state: 2,
    scheduleStatus: 'review',
    dueAt: '2026-12-20T09:00:00.000Z',
    lastReviewAt: '2026-12-15T09:00:00.000Z',
    reps: 1,
    lapses: 0,
    scheduledDays: 5,
    learningStep: 0,
    updatedAt: '2026-12-20T09:00:00.000Z',
    ...over,
  };
}

/** 最小词卡夹具：id = surface；examples[0] 含该词形（派生新题可命中） */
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
    gloss: `${id} 释义`,
    decomposition: [],
    morphemeGloss: `${id} morph`,
    mnemonic: '',
    examples: [{ en: `The ${id} case works.`, zh: `${id} 译文` }],
    collocations: [],
    synonyms: [],
    cognates: [],
    provenance: { generatedBy: 'test', generatedAt: '2026-01-01T00:00:00Z' },
    verification: { method: 'none' },
    reviewStatus: 'verified',
    ...over,
  };
}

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

describe('buildLightningSet：闪电组装配（D27）', () => {
  const words = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7'];

  function input(wordIds = words) {
    return {
      wordIds,
      cardByWord: new Map(wordIds.map((id) => [id, card(id)])),
      wordsById: new Map(wordIds.map((id) => [id, word(id)])),
      clozeQuestionByWord: new Map(
        wordIds.map((id) => [id, bankCloze(`cloze-${id}`, id, [id])]),
      ),
    };
  }

  it('只取到期队列前 5 词（LIGHTNING_SIZE）', () => {
    const built = buildLightningSet(input());
    expect(LIGHTNING_SIZE).toBe(5);
    expect(built).toHaveLength(5);
    expect(built.map((i) => i.wordId)).toEqual(['w1', 'w2', 'w3', 'w4', 'w5']);
  });

  it('主测 = 派生新题（examples 挖空），tier 按各卡 reps', () => {
    const inp = input();
    inp.cardByWord.get('w1')!.reps = 1;
    inp.cardByWord.get('w2')!.reps = 2;
    inp.cardByWord.get('w3')!.reps = 5;
    const built = buildLightningSet(inp);
    expect(built[0].main.id).toBe('review-cloze-w1');
    expect(built[0].main.sentence).toBe('The ____ case works.');
    expect(built[0].tier).toBe('root-hint');
    expect(built[1].tier).toBe('pos-only');
    expect(built[2].tier).toBe('bare');
  });

  it('防御：无卡 / 无词 / 无可用主测的词跳过，不占组内进度', () => {
    const inp = input();
    inp.cardByWord.delete('w2'); // 无卡
    inp.wordsById.delete('w3'); // 无词卡
    // w4 例句不含词形且无 bank → 派生失败回退 bank 缺失 → 跳过
    inp.wordsById.set('w4', word('w4', { examples: [{ en: 'Unrelated.', zh: '无关' }] }));
    inp.clozeQuestionByWord.delete('w4');
    const built = buildLightningSet(inp);
    expect(built.map((i) => i.wordId)).toEqual(['w1', 'w5', 'w6', 'w7']);
  });

  it('派生失败回退 bank cloze（回退后仍在组内）', () => {
    const inp = input(['w1']);
    inp.wordsById.set('w1', word('w1', { examples: [{ en: 'Unrelated.', zh: '无关' }] }));
    const built = buildLightningSet(inp);
    expect(built).toHaveLength(1);
    expect(built[0].main.id).toBe('cloze-w1');
  });

  it('队列不足 5 词 → 有多少进多少', () => {
    const built = buildLightningSet(input(['w1', 'w2']));
    expect(built).toHaveLength(2);
  });
});

describe('summarizeLightning：首答统计与回炉名单（D27）', () => {
  it('grade < 1（含蒙对 0.5 / 部分正确 0.25）进回炉，grade === 1 算首答对', () => {
    const stats = summarizeLightning([
      { wordId: 'a', grade: 1 },
      { wordId: 'b', grade: 0.5 }, // 蒙对 → 回炉
      { wordId: 'c', grade: 0 },
      { wordId: 'd', grade: 0.25 },
    ]);
    expect(stats.total).toBe(4);
    expect(stats.firstPass).toBe(1);
    expect(stats.retestWordIds).toEqual(['b', 'c', 'd']);
  });

  it('空序列 → 全零', () => {
    expect(summarizeLightning([])).toEqual({ total: 0, firstPass: 0, retestWordIds: [] });
  });
});
