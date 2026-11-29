import { describe, expect, it } from 'vitest';
import type { Question } from '../src/types/schema';
import { getDataBundle, type DataBundle } from '../src/lib/data';
import {
  buildGroup,
  createSession,
  getCurrentQuestion,
  normalizeSessionState,
  submitAnswer,
  type SessionState,
} from '../src/lib/session';

const bundle = getDataBundle();

/** 生成判分输入：全对 / 全错 */
function inputFor(q: Question, correct: boolean, bundle: DataBundle): string | number {
  if (q.type === 'meaning-mcq') {
    return correct ? q.correctIndex : (q.correctIndex + 1) % q.options.length;
  }
  if (q.type === 'morpheme-match') {
    return correct ? q.correctIndex : (q.correctIndex + 1) % q.options.length;
  }
  if (q.type === 'spell') {
    return correct ? q.accepted[0] : 'zzznotaword';
  }
  // cloze
  return correct ? q.correctWordId : (q.options.find((id) => id !== q.correctWordId) ?? q.correctWordId);
}

function advanceAll(
  state: SessionState,
  correct: boolean,
  bundle: DataBundle,
): SessionState {
  let cur = state;
  let guard = 0;
  while (cur.phase !== 'summary' && guard < 100) {
    const q = getCurrentQuestion(cur, bundle);
    if (!q) break;
    const { state: next } = submitAnswer(
      cur,
      q,
      inputFor(q, correct, bundle),
      { responseTimeMs: 1200, hintUsed: false },
      bundle,
    );
    cur = next;
    guard += 1;
  }
  return cur;
}

describe('buildGroup 组词结构', () => {
  it('gen 组：5 词 / 5 mcq / 5 spell / 2 cloze / 1 mm', () => {
    const g = buildGroup('gen', {}, bundle);
    expect(g.wordIds).toHaveLength(5);
    expect(g.mcqIds).toHaveLength(5);
    expect(g.spellIds).toHaveLength(5);
    expect(g.clozeIds).toHaveLength(2);
    expect(g.mmId).toBeTruthy();
    expect(g.l1Queue).toHaveLength(10);
    expect(g.l2Queue).toHaveLength(2);
    expect(g.l3QuestionIds(g.wordIds[0])).toHaveLength(3);
  });

  it('includeL1b=false 时 L1 只剩 mcq', () => {
    const g = buildGroup('gen', { includeL1b: false }, bundle);
    expect(g.l1Queue).toEqual(g.mcqIds);
  });

  it('createSession 初始态', () => {
    const s = createSession('gen', { now: '2026-01-01T00:00:00.000Z', id: 'fixed' }, bundle);
    expect(s.id).toBe('fixed');
    expect(s.phase).toBe('l1');
    expect(s.assessment.level).toBe(1);
    expect(s.queueIndex).toBe(0);
    expect(Object.values(s.wordStatuses).every((v) => v === 'pending')).toBe(true);
  });
});

describe('全对流转', () => {
  it('L1(10) → L2(2) → summary，无 cloze 词标 skipped', () => {
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle);
    expect(s.levelQueue).toHaveLength(10);

    // 答完 L1
    s = advanceAll(s, true, bundle);
    // advanceAll 会一路冲到 summary；先单独验 L2 阶段
    expect(s.phase).toBe('summary');
    expect(s.finishedAt).toBeTruthy();
    // 无 cloze 的三个词 skipped
    expect(s.wordStatuses['homogeneous']).toBe('skipped');
    expect(s.wordStatuses['heterogeneous']).toBe('skipped');
    // 有 cloze 且全对 → clean
    expect(s.wordStatuses['progeny']).toBe('clean');
    expect(s.wordStatuses['degenerate']).toBe('clean');
  });
});

describe('L1 错误 → L3 强化', () => {
  it('错 1 个词后进 L3，全部通过 → drilled', () => {
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle);

    // 手动走完 L1：第一题答错
    let answered = 0;
    let firstWord = '';
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      if (answered === 0) firstWord = q.wordIds[0];
      const ok = answered !== 0; // 第一题错
      const { state: next } = submitAnswer(
        s,
        q,
        inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false },
        bundle,
      );
      s = next;
      answered += 1;
    }
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toHaveLength(1);
    expect(s.wrongWords).toContain(firstWord);

    // L3 全对
    const before = s.currentDrillWordId!;
    s = advanceAll(s, true, bundle);
    expect(s.phase).toBe('summary');
    expect(s.wordStatuses[before]).toBe('drilled');
  });
});

describe('L3 连错 3 轮 → hard', () => {
  it('attemptCount 到 3 后标 hard 并结束', () => {
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle);

    // L1 全对但用 <800ms 制造蒙对，触发 L3（hasErrors=grade<1）
    let answered = 0;
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const { state: next } = submitAnswer(
        s,
        q,
        inputFor(q, true, bundle),
        { responseTimeMs: answered === 0 ? 300 : 1200, hintUsed: false },
        bundle,
      );
      s = next;
      answered += 1;
    }
    expect(s.phase).toBe('l3');

    // L3 连续答错 3 轮
    s = advanceAll(s, false, bundle);
    expect(s.phase).toBe('summary');
    const drillWord = s.wrongWords[0];
    expect(drillWord).toBeTruthy();
    expect(s.drills[drillWord!].attemptCount).toBe(3);
    expect(s.wordStatuses[drillWord!]).toBe('hard');
  });
});

describe('组级 0 cloze 跳过整层', () => {
  it('cloze 索引为空时 L1 全对直接结束，全 skipped', () => {
    const noCloze: DataBundle = { ...bundle, clozeByWord: new Map() };
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, noCloze);
    expect(buildGroup('gen', {}, noCloze).l2Queue).toHaveLength(0);

    s = advanceAll(s, true, noCloze);
    expect(s.phase).toBe('summary');
    expect(Object.values(s.wordStatuses).every((v) => v === 'skipped')).toBe(true);
  });
});

describe('JSON 恢复', () => {
  it('round-trip 保留关键字段', () => {
    const s = createSession('gen', { now: '2026-01-01T00:00:00.000Z', id: 'r1' }, bundle);
    const back = normalizeSessionState(JSON.parse(JSON.stringify(s)));
    expect(back).not.toBeNull();
    expect(back!.id).toBe('r1');
    expect(back!.rootId).toBe('gen');
    expect(back!.phase).toBe('l1');
    expect(back!.levelQueue).toEqual(s.levelQueue);
  });

  it('非法输入返回 null', () => {
    expect(normalizeSessionState(null)).toBeNull();
    expect(normalizeSessionState({ id: 'x' })).toBeNull();
  });
});
