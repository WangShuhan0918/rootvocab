import { describe, expect, it } from 'vitest';

import {
  summarizeReviewEvents,
  type ReviewEventRow,
} from '../src/lib/review-summary';

function event(
  wordId: string,
  role: 'main' | 'e2zh' | 'zh2e-legacy' | 'aux',
  over: Partial<ReviewEventRow> = {},
): ReviewEventRow {
  const flags =
    role === 'main'
      ? ['review-main']
      : role === 'e2zh'
        ? ['review-aux', 'review-e2zh']
        : role === 'zh2e-legacy'
          ? ['review-aux', 'review-zh2e'] // D26 前的历史巩固题事件
          : ['review-aux'];
  return {
    wordId,
    rootId: 'g',
    type: 'cloze',
    grade: 1,
    isCorrect: true,
    responseTimeMs: 2000,
    flags,
    createdAt: '2026-12-17T09:00:00.000Z',
    ...over,
  };
}

describe('summarizeReviewEvents', () => {
  it('只汇总主测答对的词', () => {
    const summary = summarizeReviewEvents('review-2026-12-17', [
      event('word-a', 'main', { createdAt: '2026-12-17T09:00:00.000Z' }),
      event('word-b', 'main', {
        createdAt: '2026-12-17T09:00:01.000Z',
        isCorrect: false,
        grade: 0,
      }),
    ]);

    expect(summary.totalWords).toBe(2);
    expect(summary.correct).toBe(1);
    expect(summary.wrong).toBe(1);
    expect(summary.relearn).toBe(1);
    expect(summary.words.find((w) => w.wordId === 'word-a')?.wrong).toBe(false);
    expect(summary.words.find((w) => w.wordId === 'word-b')?.wrong).toBe(true);
  });

  it('蒙对（isCorrect=true 但 grade<1）按 Again 计入重测与错词', () => {
    const summary = summarizeReviewEvents('review-2026-12-17', [
      event('fast', 'main', { isCorrect: true, grade: 0.5, responseTimeMs: 700 }),
    ]);

    expect(summary.correct).toBe(1);
    expect(summary.relearn).toBe(1);
    expect(summary.words[0].relearn).toBe(true);
    expect(summary.words[0].wrong).toBe(true);
  });

  it('巩固题（e2zh）错选会计入错词与巩固错数，但不改主测与重测', () => {
    const summary = summarizeReviewEvents('review-2026-12-17', [
      event('word-a', 'main'),
      event('word-a', 'e2zh', { isCorrect: false, grade: 0 }),
    ]);

    expect(summary.wrong).toBe(1);
    expect(summary.relearn).toBe(0);
    expect(summary.e2zhCount).toBe(1);
    expect(summary.e2zhCorrect).toBe(0);
    expect(summary.words[0].e2zhCorrect).toBe(false);
  });

  it('历史 review-zh2e 事件按巩固题聚合（D26 flag 兼容）', () => {
    const summary = summarizeReviewEvents('review-2026-12-16', [
      event('word-a', 'main'),
      event('word-a', 'zh2e-legacy', { isCorrect: true }),
    ]);

    expect(summary.e2zhCount).toBe(1);
    expect(summary.e2zhCorrect).toBe(1);
    expect(summary.words[0].e2zhCorrect).toBe(true);
  });

  it('辅测通过率按主测答对才出现的辅测事件统计', () => {
    const summary = summarizeReviewEvents('review-2026-12-17', [
      event('word-a', 'main'),
      event('word-a', 'aux', { isCorrect: true }),
      event('word-b', 'main'),
      event('word-b', 'aux', { isCorrect: false }),
    ]);

    expect(summary.auxCount).toBe(2);
    expect(summary.auxCorrect).toBe(1);
    expect(summary.words.find((w) => w.wordId === 'word-b')?.auxCorrect).toBe(false);
    expect(summary.words.find((w) => w.wordId === 'word-b')?.wrong).toBe(true);
  });

  it('空事件返回零值且不抛错', () => {
    const summary = summarizeReviewEvents('review-empty', []);

    expect(summary.totalWords).toBe(0);
    expect(summary.correct).toBe(0);
    expect(summary.wrong).toBe(0);
    expect(summary.words).toEqual([]);
    expect(summary.startedAt).toBeNull();
    expect(summary.finishedAt).toBeNull();
  });

  it('按 created_at 聚合开始/结束时间与每个词的尝试次数', () => {
    const summary = summarizeReviewEvents('review-2026-12-17', [
      event('word-a', 'main', { createdAt: '2026-12-17T09:00:02.000Z' }),
      event('word-b', 'main', { createdAt: '2026-12-17T09:00:00.000Z' }),
      event('word-a', 'e2zh', { createdAt: '2026-12-17T09:00:03.000Z' }),
    ]);

    expect(summary.startedAt).toBe('2026-12-17T09:00:00.000Z');
    expect(summary.finishedAt).toBe('2026-12-17T09:00:03.000Z');
    expect(summary.words.find((w) => w.wordId === 'word-a')?.attempts).toBe(2);
    expect(summary.words.find((w) => w.wordId === 'word-a')?.lastAt).toBe(
      '2026-12-17T09:00:03.000Z',
    );
  });
});
