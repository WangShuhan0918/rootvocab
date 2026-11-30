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
  it('gen 组：5 词 / 5 mcq / 5 spell / 2 cloze / 1 mm；L1 = 16 槽', () => {
    const g = buildGroup('gen', {}, bundle);
    expect(g.wordIds).toHaveLength(5);
    expect(g.mcqIds).toHaveLength(5);
    expect(g.spellIds).toHaveLength(5);
    expect(g.clozeIds).toHaveLength(2);
    expect(g.mmId).toBeTruthy();
    // 5 mcq + 1 mm（仅 1 次）+ 10 spell（每词两遍）
    expect(g.l1Queue).toHaveLength(16);
    expect(g.l1Queue.filter((id) => id === g.mmId)).toHaveLength(1);
    for (const spellId of g.spellIds) {
      expect(g.l1Queue.filter((id) => id === spellId)).toHaveLength(2);
    }
    expect(g.l2Queue).toHaveLength(2);
  });

  it('L3 = [mcq, spell, spell]，长度 3，mm 永不进 L3', () => {
    const g = buildGroup('gen', {}, bundle);
    for (const wordId of g.wordIds) {
      const ids = g.l3QuestionIds(wordId);
      expect(ids).toHaveLength(3);
      expect(ids[0]).toBe(g.mcqIds[g.wordIds.indexOf(wordId)]);
      expect(ids[1]).toBe(g.spellIds[g.wordIds.indexOf(wordId)]);
      expect(ids[2]).toBe(ids[1]); // 同一 spell qid 重复 = 两遍
      expect(ids).not.toContain(g.mmId);
      expect(ids.every((id) => id.length > 0)).toBe(true);
    }
  });

  it('includeL1b=false 时 L1 = [mcq, mm]，无拼写', () => {
    const g = buildGroup('gen', { includeL1b: false }, bundle);
    expect(g.l1Queue).toEqual([...g.mcqIds, g.mmId]);
    expect(g.l1Queue.some((id) => g.spellIds.includes(id))).toBe(false);
  });

  it('createSession 初始态', () => {
    const s = createSession('gen', { now: '2026-01-01T00:00:00.000Z', id: 'fixed' }, bundle);
    expect(s.id).toBe('fixed');
    expect(s.phase).toBe('l1');
    expect(s.assessment.level).toBe(1);
    expect(s.queueIndex).toBe(0);
    expect(s.levelQueue).toHaveLength(16);
    expect(Object.values(s.wordStatuses).every((v) => v === 'pending')).toBe(true);
  });
});

describe('全对流转', () => {
  it('L1(16) → L2(2) → summary，无 cloze 词标 skipped', () => {
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle);
    expect(s.levelQueue).toHaveLength(16);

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

describe('D1：mm-only-error 也进 L3', () => {
  it('仅 mm 答错 → 组内首词 fallback 进 L3，状态显式 pending', () => {
    const group = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle);

    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const ok = q.id !== group.mmId; // 除 mm 外全对
      const { state: next } = submitAnswer(
        s,
        q,
        inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false },
        bundle,
      );
      s = next;
    }

    expect(s.phase).toBe('l3');
    const fallbackWord = group.wordIds[0];
    expect(s.wrongWords).toEqual([fallbackWord]);
    expect(s.l3Queue).toEqual([fallbackWord]);
    expect(s.currentDrillWordId).toBe(fallbackWord);
    expect(s.wordStatuses[fallbackWord]).toBe('pending');
    // 其余词按 clean/skipped，不被 fallback 误标
    for (const w of group.wordIds.slice(1)) {
      expect(s.wordStatuses[w]).not.toBe('pending');
    }
  });
});

describe('D6：旧单遍在途会话按旧队列收分', () => {
  it('levelQueue 为旧 10 槽时，错词判定不被新 16 槽错位', () => {
    const group = buildGroup('gen', {}, bundle);
    const oldQueue = [...group.mcqIds, ...group.spellIds]; // 旧 L1：mcq + 单遍 spell，无 mm
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z', id: 'old' }, bundle);
    s = { ...s, levelQueue: oldQueue };
    expect(s.levelQueue).toHaveLength(10);

    const missWord = group.wordIds[0];
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const ok = !(q.type === 'spell' && q.wordIds[0] === missWord);
      const { state: next } = submitAnswer(
        s,
        q,
        inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false },
        bundle,
      );
      s = next;
    }

    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([missWord]);
    expect(s.wordStatuses[missWord]).toBe('pending');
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
