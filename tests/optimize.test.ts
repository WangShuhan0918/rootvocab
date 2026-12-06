import { describe, expect, it } from 'vitest';

import { Rating } from '../src/lib/fsrs';
import {
  buildExport,
  buildRatingSequences,
  countRatings,
  countTrainableItems,
  eventRating,
  formatExport,
  isAuxEvent,
  OPTIMIZE_EXPORT_VERSION,
  OPTIMIZE_THRESHOLD,
  optimizeProgress,
  parseOptimizedWeights,
} from '../src/lib/optimize';
import type { RecentEvent } from '../src/lib/storage';

function ev(over: Partial<RecentEvent> = {}): RecentEvent {
  return {
    id: 'e',
    sessionId: 's',
    questionId: 'q',
    wordId: 'w1',
    rootId: 'r',
    type: 'cloze',
    grade: 1,
    response: 'x',
    isCorrect: true,
    responseTimeMs: 2500,
    mode: 'review',
    level: null,
    hintUsed: false,
    flags: ['review-main'],
    confusionWordId: null,
    attemptCount: null,
    createdAt: '2026-12-01T10:00:00.000Z',
    ...over,
  } as RecentEvent;
}

describe('optimize：事件口径（D22 3c-4）', () => {
  it('辅测事件（flags 含 review-aux）不参与调度与训练', () => {
    expect(isAuxEvent(ev())).toBe(false);
    expect(isAuxEvent(ev({ flags: ['review-main'] }))).toBe(false);
    expect(isAuxEvent(ev({ flags: ['hint-used', 'review-aux'] }))).toBe(true);
  });

  it('事件评分折算与 mapResponseToRating 同源', () => {
    expect(eventRating(ev({ isCorrect: false, grade: 0 }))).toBe(Rating.Again);
    expect(eventRating(ev({ isCorrect: true, grade: 0.5, hintUsed: true }))).toBe(Rating.Hard); // 提示后对
    expect(eventRating(ev({ isCorrect: true, grade: 0.5, hintUsed: false, responseTimeMs: 700 }))).toBe(Rating.Again); // 蒙对
    expect(eventRating(ev({ isCorrect: true, grade: 1, responseTimeMs: 800 }))).toBe(Rating.Easy);
    expect(eventRating(ev())).toBe(Rating.Good);
  });
});

describe('optimize：序列与门槛', () => {
  it('序列：剔辅测、按词分组、组内时间升序（输入乱序也稳定）', () => {
    const events = [
      ev({ wordId: 'a', createdAt: '2026-12-03T10:00:00.000Z' }),
      ev({ wordId: 'b', createdAt: '2026-12-02T10:00:00.000Z' }),
      ev({ wordId: 'a', createdAt: '2026-12-01T10:00:00.000Z', isCorrect: false, grade: 0 }),
      ev({ wordId: 'a', createdAt: '2026-12-02T10:00:00.000Z', flags: ['review-aux'] }), // 剔除
      ev({ wordId: 'a', createdAt: '2026-12-02T10:00:00.000Z' }),
      ev({ wordId: '', createdAt: '2026-12-01T10:00:00.000Z' }), // 无词剔除
    ];
    const seqs = buildRatingSequences(events);
    expect(seqs.map((s) => s.wordId)).toEqual(['a', 'b']);
    expect(seqs[0].ratings.map((r) => r.createdAt)).toEqual([
      '2026-12-01T10:00:00.000Z',
      '2026-12-02T10:00:00.000Z',
      '2026-12-03T10:00:00.000Z',
    ]);
    expect(seqs[0].ratings[0].rating).toBe(Rating.Again);
    expect(seqs[0].ratings.every((r) => typeof r.rating === 'number')).toBe(true);
  });

  it('评分数与可训练 item 数（每词首条无法构成 item）', () => {
    const events = [
      ev({ wordId: 'a' }),
      ev({ wordId: 'a', createdAt: '2026-12-02T10:00:00.000Z' }),
      ev({ wordId: 'a', createdAt: '2026-12-03T10:00:00.000Z' }),
      ev({ wordId: 'b', createdAt: '2026-12-01T10:00:00.000Z' }),
    ];
    expect(countRatings(events)).toBe(4);
    const seqs = buildRatingSequences(events);
    // a: 3 ratings → 2 items；b: 1 rating → 0
    expect(countTrainableItems(seqs)).toBe(2);
  });

  it('门槛：1000 次评分才 ready，percent 封顶 100', () => {
    expect(OPTIMIZE_THRESHOLD).toBe(1000);
    expect(optimizeProgress(0)).toEqual({ ready: false, percent: 0 });
    expect(optimizeProgress(500)).toEqual({ ready: false, percent: 50 });
    expect(optimizeProgress(999)).toEqual({ ready: false, percent: 100 }); // 99.9% 四舍五入但未达门槛
    expect(optimizeProgress(999).ready).toBe(false);
    expect(optimizeProgress(1000)).toEqual({ ready: true, percent: 100 });
    expect(optimizeProgress(5000)).toEqual({ ready: true, percent: 100 });
  });
});

describe('optimize：导入权重解析', () => {
  const ok21 = Array.from({ length: 21 }, (_, i) => 1 + i * 0.1);

  it('接受权重数组与 CLI 输出对象', () => {
    expect(parseOptimizedWeights(JSON.stringify(ok21))).toEqual(ok21);
    expect(
      parseOptimizedWeights(JSON.stringify({ version: 1, model: 'FSRS-6', weights: ok21 })),
    ).toEqual(ok21);
  });

  it('非法输入抛中文可读错误（不落库）', () => {
    expect(() => parseOptimizedWeights('nope')).toThrow('合法 JSON');
    expect(() => parseOptimizedWeights('42')).toThrow('权重数组');
    expect(() => parseOptimizedWeights(JSON.stringify([1, 2, 3]))).toThrow('21 条');
    expect(() => parseOptimizedWeights(JSON.stringify(Array(21).fill(0)))).toThrow('正数');
    expect(() => parseOptimizedWeights(JSON.stringify({ weights: 'x' }))).toThrow('21 条');
  });
});

describe('optimize：导出契约（CLI 输入）', () => {
  it('buildExport：版本/模型/统计/events 平铺齐全', () => {
    const events = [
      ev({ wordId: 'a', createdAt: '2026-12-01T10:00:00.000Z' }),
      ev({ wordId: 'a', createdAt: '2026-12-02T10:00:00.000Z' }),
      ev({ wordId: 'b', createdAt: '2026-12-01T10:00:00.000Z', flags: ['review-aux'] }),
    ];
    const doc = buildExport(events);
    expect(doc.version).toBe(OPTIMIZE_EXPORT_VERSION);
    expect(doc.model).toBe('FSRS-6');
    expect(doc.events).toHaveLength(2); // 辅测剔除
    expect(doc.events[0]).toEqual({
      wordId: 'a',
      rating: Rating.Good,
      createdAt: '2026-12-01T10:00:00.000Z',
    });
    expect(doc.stats).toEqual({ ratings: 2, words: 1, trainableItems: 1 });
  });

  it('formatExport 可被 JSON.parse 还原为契约对象', () => {
    const text = formatExport([ev()]);
    expect(text.endsWith('\n')).toBe(true);
    const parsed: unknown = JSON.parse(text);
    expect(parsed).toMatchObject({ version: OPTIMIZE_EXPORT_VERSION, model: 'FSRS-6' });
  });
});
