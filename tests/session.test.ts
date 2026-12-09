import { describe, expect, it } from 'vitest';
import type { Question } from '../src/types/schema';
import { getDataBundle, type DataBundle } from '../src/lib/data';
import {
  buildGroup,
  createSession,
  getCurrentQuestion,
  isScaffoldPass,
  normalizeSessionState,
  occurrenceNo,
  parseStartLevel,
  submitAnswer,
  type SessionState,
} from '../src/lib/session';

const bundle = getDataBundle();
const NOW = '2026-01-01T00:00:00.000Z';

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

/** 按当前题作答一次（新用例的便捷入口） */
function answer(
  state: SessionState,
  correct: boolean,
  opts: { responseTimeMs?: number; hintUsed?: boolean } = {},
): SessionState {
  const q = getCurrentQuestion(state, bundle);
  if (!q) throw new Error('当前无题可答');
  const { state: next } = submitAnswer(
    state,
    q,
    inputFor(q, correct, bundle),
    {
      responseTimeMs: opts.responseTimeMs ?? 1200,
      hintUsed: opts.hintUsed ?? false,
    },
    bundle,
  );
  return next;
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

/** qid 在队列中的全部槽位下标 */
function occurrencesOf(queue: string[], qid: string): number[] {
  const idx: number[] = [];
  queue.forEach((id, i) => {
    if (id === qid) idx.push(i);
  });
  return idx;
}

describe('buildGroup 组词结构', () => {
  it('gen 组：5 词 / 5 mcq / 5 spell / 5 cloze / 1 mm；L1 = 21 槽', () => {
    const g = buildGroup('gen', {}, bundle);
    expect(g.wordIds).toHaveLength(5);
    expect(g.mcqIds).toHaveLength(5);
    expect(g.spellIds).toHaveLength(5);
    // D10：每词必有 cloze → 每个词都有 L2 语境测验
    expect(g.clozeIds).toHaveLength(5);
    expect([...g.clozeWordIds].sort()).toEqual([...g.wordIds].sort());
    expect(g.mmId).toBeTruthy();
    // 5 mcq + 1 mm（仅 1 次）+ 15 spell（每词三遍：前两遍相邻 + 尾段第三遍）
    expect(g.l1Queue).toHaveLength(21);
    expect(g.l1TailStart).toBe(16);
    expect(g.l1Queue.filter((id) => id === g.mmId)).toHaveLength(1);
    for (const spellId of g.spellIds) {
      const idx = occurrencesOf(g.l1Queue, spellId);
      expect(idx).toHaveLength(3);
      // D7：同词前两遍相邻；第三遍落在尾段
      expect(idx[1]).toBe(idx[0] + 1);
      expect(idx[2]).toBeGreaterThanOrEqual(g.l1TailStart);
    }
    // 尾 5 槽 = 全词 spell 各一次（buildGroup 纯确定，按 wordIds 顺序）
    expect([...g.l1Queue.slice(g.l1TailStart)].sort()).toEqual([...g.spellIds].sort());
    expect(g.l2Queue).toHaveLength(5);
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

  it('includeL1b=false 时 L1 = [mcq, mm]，无尾、不打乱', () => {
    const g = buildGroup('gen', { includeL1b: false }, bundle);
    expect(g.l1Queue).toEqual([...g.mcqIds, g.mmId]);
    expect(g.l1Queue.some((id) => g.spellIds.includes(id))).toBe(false);
    // 无尾：l1TailStart 指向队尾，slice 为空 → createSession 不打乱
    expect(g.l1TailStart).toBe(g.l1Queue.length);
    expect(g.l1Queue.slice(g.l1TailStart)).toEqual([]);
  });

  it('createSession 初始态', () => {
    const s = createSession('gen', { now: NOW, id: 'fixed' }, bundle);
    expect(s.id).toBe('fixed');
    expect(s.phase).toBe('l1');
    expect(s.assessment.level).toBe(1);
    expect(s.queueIndex).toBe(0);
    expect(s.levelQueue).toHaveLength(21);
    expect(Object.values(s.wordStatuses).every((v) => v === 'pending')).toBe(true);
  });
});

describe('专项复练词子集（踩坑词再练入口）', () => {
  const sub = ['congenital', 'progeny'];

  it('buildGroup(wordIds) 只组指定词，L1 队列不含其余词', () => {
    const g = buildGroup('gen', { wordIds: sub }, bundle);
    expect([...g.wordIds].sort()).toEqual([...sub].sort());
    expect(g.mcqIds).toHaveLength(2);
    expect(g.spellIds).toHaveLength(2);
    expect(g.clozeIds).toHaveLength(2);
    // 2 mcq + 1 mm + 4 spell（每词前两遍相邻）+ 2 spell 尾段 = 9 槽
    expect(g.l1Queue).toHaveLength(9);
    expect(g.l1Queue.every((id) => !id.includes('homogeneous'))).toBe(true);
  });

  it('createSession(wordIds) 会话只覆盖子集词，起始 L1 全 pending', () => {
    const s = createSession('gen', { startLevel: 1, wordIds: sub, now: NOW, id: 'sub-1' }, bundle);
    expect(Object.keys(s.wordStatuses).sort()).toEqual([...sub].sort());
    expect(s.levelQueue).toHaveLength(9);
    expect(getCurrentQuestion(s, bundle)).toBeTruthy();
    // 队列里的题全部指向子集词
    const qids = new Set(s.levelQueue);
    for (const q of bundle.questions) {
      if (qids.has(q.id)) {
        const target = q.wordIds[0];
        if (target) expect(sub).toContain(target);
      }
    }
  });
});

describe('parseStartLevel 路由参数解析', () => {
  it("'1'/'2'/'3' / ['2'] → 对应层级", () => {
    expect(parseStartLevel('1')).toBe(1);
    expect(parseStartLevel('2')).toBe(2);
    expect(parseStartLevel('3')).toBe(3);
    expect(parseStartLevel(['2'])).toBe(2);
  });

  it('非法 / 缺失 / 非字符串 → undefined（createSession 默认 1）', () => {
    expect(parseStartLevel('0')).toBeUndefined();
    expect(parseStartLevel('x')).toBeUndefined();
    expect(parseStartLevel('')).toBeUndefined();
    expect(parseStartLevel(undefined)).toBeUndefined();
    expect(parseStartLevel(null)).toBeUndefined();
    expect(parseStartLevel([])).toBeUndefined();
    expect(parseStartLevel(2)).toBeUndefined();
  });
});

describe('全对流转', () => {
  it('L1(21) → L2(5) → summary，15 词全覆盖后无 skipped', () => {
    let s = createSession('gen', { now: NOW }, bundle);
    expect(s.levelQueue).toHaveLength(21);

    // 手动走完 L1，确认进 L2 时队列是 5 槽
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const { state: next } = submitAnswer(
        s,
        q,
        inputFor(q, true, bundle),
        { responseTimeMs: 1200, hintUsed: false },
        bundle,
      );
      s = next;
    }
    expect(s.phase).toBe('l2');
    expect(s.levelQueue).toHaveLength(5);

    // L2 全对 → summary，5 词全 clean
    s = advanceAll(s, true, bundle);
    expect(s.phase).toBe('summary');
    expect(s.finishedAt).toBeTruthy();
    for (const w of buildGroup('gen', {}, bundle).wordIds) {
      expect(s.wordStatuses[w]).toBe('clean');
    }
  });
});

describe('直起 L2（D11）', () => {
  it('初始态：phase l2 · 5 槽 cloze · cloze 词 pending', () => {
    const g = buildGroup('gen', {}, bundle);
    const s = createSession('gen', { startLevel: 2, now: NOW, id: 's2' }, bundle);
    expect(s.phase).toBe('l2');
    expect(s.assessment.level).toBe(2);
    expect(s.levelQueue).toEqual(g.l2Queue);
    expect(s.levelQueue).toHaveLength(5);
    expect(s.queueIndex).toBe(0);
    expect(s.currentGrades).toEqual([]);
    for (const w of g.wordIds) expect(s.wordStatuses[w]).toBe('pending');
  });

  it('全对 → summary，全 clean', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { startLevel: 2, now: NOW, id: 's2all' }, bundle);
    s = advanceAll(s, true, bundle);
    expect(s.phase).toBe('summary');
    for (const w of g.wordIds) expect(s.wordStatuses[w]).toBe('clean');
  });

  it('错 1 个 cloze → L3 靶向该词，其余 clean', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { startLevel: 2, now: NOW, id: 's2miss' }, bundle);
    const missWord = g.clozeWordIds[0]; // 首槽 cloze 的正确词（每词 1 道 cloze）

    let answered = 0;
    while (s.phase === 'l2') {
      const q = getCurrentQuestion(s, bundle)!;
      const { state: next } = submitAnswer(
        s,
        q,
        inputFor(q, answered !== 0, bundle), // 首题错，其余对
        { responseTimeMs: 1200, hintUsed: false },
        bundle,
      );
      s = next;
      answered += 1;
    }

    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([missWord]);
    expect(s.currentDrillWordId).toBe(missWord);
    expect(s.wrongWords).toEqual([missWord]);
    expect(s.wordStatuses[missWord]).toBe('pending');
    for (const w of g.wordIds.filter((w) => w !== missWord)) {
      expect(s.wordStatuses[w]).toBe('clean');
    }

    // 该词 drill 全过 → summary，drilled
    s = advanceAll(s, true, bundle);
    expect(s.phase).toBe('summary');
    expect(s.wordStatuses[missWord]).toBe('drilled');
  });

  it('组级 0 cloze → 降级 L1（防御，不产空队列会话）', () => {
    const noCloze: DataBundle = { ...bundle, clozeByWord: new Map() };
    expect(buildGroup('gen', {}, noCloze).l2Queue).toHaveLength(0);
    const s = createSession('gen', { startLevel: 2, now: NOW, id: 's2zero' }, noCloze);
    expect(s.phase).toBe('l1');
    expect(s.assessment.level).toBe(1);
    expect(s.levelQueue).toHaveLength(21);
  });
});

describe('直起 L3（D11）', () => {
  it('初始态：wrongWords=全词 · 首词已开 drill · 3 槽队列', () => {
    const g = buildGroup('gen', {}, bundle);
    const s = createSession('gen', { startLevel: 3, now: NOW, id: 's3' }, bundle);
    expect(s.phase).toBe('l3');
    expect(s.assessment.level).toBe(3);
    // 自评全弱：可组 [mcq,spell,spell] 的词全部入队
    expect(s.l3Queue).toEqual(g.wordIds);
    expect(s.wrongWords).toEqual(g.wordIds);
    expect(s.currentDrillWordId).toBe(g.wordIds[0]);
    expect(s.levelQueue).toEqual(g.l3QuestionIds(g.wordIds[0]));
    expect(s.levelQueue).toHaveLength(3);
    expect(s.queueIndex).toBe(0);
    expect(s.currentGrades).toEqual([]);
    expect(s.drills[g.wordIds[0]]).toEqual({
      questionIds: g.l3QuestionIds(g.wordIds[0]),
      attemptCount: 0,
      passed: false,
    });
    for (const w of g.wordIds) expect(s.wordStatuses[w]).toBe('pending');
  });

  it('全词通过 → 全 drilled', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { startLevel: 3, now: NOW, id: 's3all' }, bundle);
    s = advanceAll(s, true, bundle);
    expect(s.phase).toBe('summary');
    for (const w of g.wordIds) {
      expect(s.wordStatuses[w]).toBe('drilled');
      expect(s.drills[w]).toMatchObject({ attemptCount: 1, passed: true });
    }
  });

  it('首词连错 3 轮 → hard，后续词照常 drilled', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { startLevel: 3, now: NOW, id: 's3hard' }, bundle);
    const first = g.wordIds[0];

    // 首词 drill 连错 3 轮（每轮 3 题 = 9 次作答）
    let guard = 0;
    while (s.phase === 'l3' && s.currentDrillWordId === first && guard < 20) {
      s = answer(s, false);
      guard += 1;
    }
    expect(s.phase).toBe('l3');
    expect(s.wordStatuses[first]).toBe('hard');
    expect(s.drills[first].attemptCount).toBe(3);
    expect(s.currentDrillWordId).toBe(g.wordIds[1]); // 已转入下一词

    // 后续词全过 → summary
    s = advanceAll(s, true, bundle);
    expect(s.phase).toBe('summary');
    expect(s.wordStatuses[first]).toBe('hard');
    for (const w of g.wordIds.slice(1)) expect(s.wordStatuses[w]).toBe('drilled');
  });

  it('请求 L3 但组内无可组题词 → 降级 L1（防御）', () => {
    const noDrill: DataBundle = {
      ...bundle,
      questions: bundle.questions.filter((q) => q.type === 'morpheme-match'),
    };
    const g = buildGroup('gen', {}, noDrill);
    expect(g.wordIds.every((w) => g.l3QuestionIds(w).length === 0)).toBe(true);
    const s = createSession('gen', { startLevel: 3, now: NOW, id: 's3zero' }, noDrill);
    expect(s.phase).toBe('l1');
    expect(s.assessment.level).toBe(1);
  });
});

describe('拼写第三遍与尾段打乱（D12）', () => {
  it('尾段 occurrenceNo=3 且非 scaffold', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: NOW, id: 'tail' }, bundle);
    expect(s.levelQueue.slice(g.l1TailStart)).toHaveLength(5);

    // 走到尾段第一槽（前 16 槽全对）
    let guard = 0;
    while (s.phase === 'l1' && s.queueIndex < g.l1TailStart && guard < 40) {
      s = answer(s, true);
      guard += 1;
    }
    expect(s.phase).toBe('l1');
    expect(s.queueIndex).toBe(g.l1TailStart);
    const q = getCurrentQuestion(s, bundle);
    if (!q || q.type !== 'spell') throw new Error('尾段应为 spell 题');
    expect(occurrenceNo(s, q.id)).toBe(3);
    expect(isScaffoldPass(s, q)).toBe(false);
  });

  it('第三遍答错 → 该词进 L3', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: NOW, id: 'tail3' }, bundle);
    let guard = 0;
    while (s.phase === 'l1' && s.queueIndex < g.l1TailStart && guard < 40) {
      s = answer(s, true);
      guard += 1;
    }
    const q = getCurrentQuestion(s, bundle);
    if (!q || q.type !== 'spell') throw new Error('尾段应为 spell 题');
    const missWord = q.wordIds[0];

    s = answer(s, false); // 第三遍答错
    while (s.phase === 'l1' && guard < 60) {
      s = answer(s, true);
      guard += 1;
    }
    // 词级耦合（D15）：错词之外的 4 词先做 L2，再回 L3 强化错词
    expect(s.phase).toBe('l2');
    expect(s.levelQueue).toHaveLength(4);
    while (s.phase === 'l2') s = answer(s, true);
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([missWord]);
  });

  it('同 id 尾段打乱可复现、不同 id 可不同（种子有效性）', () => {
    const g = buildGroup('gen', {}, bundle);
    const a1 = createSession('gen', { now: NOW, id: 'seed-a' }, bundle);
    const a2 = createSession('gen', { now: NOW, id: 'seed-a' }, bundle);
    expect(a1.levelQueue).toEqual(a2.levelQueue); // 同 id → 同顺序

    const b = createSession('gen', { now: NOW, id: 'seed-b' }, bundle);
    const tailA = a1.levelQueue.slice(g.l1TailStart);
    const tailB = b.levelQueue.slice(g.l1TailStart);
    expect(tailB).not.toEqual(tailA); // 不同 id → 不同顺序

    // 头部（前两遍相邻对）不受打乱影响；尾段仍是 spellIds 的排列
    expect(a1.levelQueue.slice(0, g.l1TailStart)).toEqual(
      g.l1Queue.slice(0, g.l1TailStart),
    );
    expect([...tailA].sort()).toEqual([...g.spellIds].sort());
  });
});

describe('L1 错误 → L3 强化', () => {
  it('错 1 个词后进 L3，强化通过 → 补一轮语境 → drilled（D18）', () => {
    let s = createSession('gen', { now: NOW }, bundle);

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
    // 词级耦合（D15）：错词之外的 4 词先完成 L2
    expect(s.phase).toBe('l2');
    expect(s.levelQueue).toHaveLength(4);
    while (s.phase === 'l2') s = answer(s, true);
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([firstWord]);
    expect(s.wrongWords).toContain(firstWord);

    // L3 全对 → D18：L1 未过词补一轮该词的 L2 语境，再进 summary
    const before = s.currentDrillWordId!;
    while (s.phase === 'l3') s = answer(s, true);
    expect(s.phase).toBe('l2');
    expect(s.remedialL2).toBe(true);
    expect(s.assessment.level).toBe(2);
    expect(s.levelQueue).toHaveLength(1);
    const clozeWord = (bundle.questionById.get(s.levelQueue[0]) as { correctWordId: string })
      .correctWordId;
    expect(clozeWord).toBe(before);
    expect(s.pendingContextWordIds).toEqual([]); // 建队即消费，exactly-once

    s = answer(s, true); // 补练单轮
    expect(s.phase).toBe('summary');
    expect(s.wordStatuses[before]).toBe('drilled');
  });
});

describe('L3 连错 3 轮 → hard', () => {
  it('attemptCount 到 3 后标 hard 并结束', () => {
    let s = createSession('gen', { now: NOW }, bundle);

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
    // 词级耦合（D15）：蒙对词之外的 4 词先完成 L2，再对错词开 L3
    expect(s.phase).toBe('l2');
    while (s.phase === 'l2') s = answer(s, true);
    expect(s.phase).toBe('l3');

    // L3 连续答错 3 轮 → hard；随后 L1 未过词补一轮语境（D18）
    let guard = 0;
    while (s.phase === 'l3' && guard < 20) {
      s = answer(s, false);
      guard += 1;
    }
    expect(s.phase).toBe('l2');
    expect(s.remedialL2).toBe(true);
    const drillWord = s.wrongWords[0];
    expect(drillWord).toBeTruthy();
    expect(s.drills[drillWord!].attemptCount).toBe(3);
    expect(s.wordStatuses[drillWord!]).toBe('hard');

    // D20：补练 cloze 答错 → 回 L3 强化；pending 已空，L3 收口后不再二次补练
    s = answer(s, false);
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([drillWord]);
    expect(s.wordStatuses[drillWord!]).toBe('pending'); // 进强化 drill，尚未裁决（与正常 L2→L3 同款）
    while (s.phase === 'l3') s = answer(s, true); // 强化 drill 全对 → drilled
    expect(s.phase).toBe('summary');
    expect(s.remedialL2).toBe(false);
    expect(s.wordStatuses[drillWord!]).toBe('drilled');
  });
});

describe('D1：mm-only-error 也进 L3', () => {
  it('仅 mm 答错 → 组内首词 fallback 进 L3，状态显式 pending', () => {
    const group = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: NOW }, bundle);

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

    // 词级耦合（D15）：mm 错不连坐，5 词先完成 L2，再对首词开 L3
    expect(s.phase).toBe('l2');
    expect(s.levelQueue).toHaveLength(5);
    while (s.phase === 'l2') s = answer(s, true);

    const fallbackWord = group.wordIds[0];
    expect(s.phase).toBe('l3');
    expect(s.wrongWords).toEqual([fallbackWord]);
    expect(s.l3Queue).toEqual([fallbackWord]);
    expect(s.currentDrillWordId).toBe(fallbackWord);
    expect(s.wordStatuses[fallbackWord]).toBe('pending');
    // 其余词 L2 全过 → clean，不被 fallback 误标
    for (const w of group.wordIds.slice(1)) {
      expect(s.wordStatuses[w]).toBe('clean');
    }
  });
});

describe('D6：旧在途会话按旧队列收分', () => {
  it('levelQueue 为旧 10 槽时，错词判定不被新 21 槽错位', () => {
    const group = buildGroup('gen', {}, bundle);
    const oldQueue = [...group.mcqIds, ...group.spellIds]; // 旧 L1：mcq + 单遍 spell，无 mm
    let s = createSession('gen', { now: NOW, id: 'old' }, bundle);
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

    // 词级耦合（D15）：错词之外的 4 词先完成 L2，再回 L3
    expect(s.phase).toBe('l2');
    expect(s.levelQueue).toHaveLength(4);
    while (s.phase === 'l2') s = answer(s, true);
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([missWord]);
    expect(s.wordStatuses[missWord]).toBe('pending');
  });

  it('旧在途 L2（2 槽队列）收分不被新 5 槽错位，不误进 L3', () => {
    const group = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: NOW, id: 'oldL2' }, bundle);

    // 模拟 cloze 只有 2 词时的旧在途会话：走完 L1 进 L2 后，队列覆写成旧 2 槽
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const { state: next } = submitAnswer(
        s, q, inputFor(q, true, bundle),
        { responseTimeMs: 1200, hintUsed: false }, bundle,
      );
      s = next;
    }
    expect(s.phase).toBe('l2');
    const oldL2Queue = group.clozeIds.slice(0, 2);
    s = { ...s, levelQueue: oldL2Queue, queueIndex: 0, currentGrades: [] };

    // 旧队列 2 槽全对答完
    for (const _ of oldL2Queue) {
      const q = getCurrentQuestion(s, bundle)!;
      const { state: next } = submitAnswer(
        s, q, inputFor(q, true, bundle),
        { responseTimeMs: 1200, hintUsed: false }, bundle,
      );
      s = next;
    }
    expect(s.phase).toBe('summary');
    // 旧队列 2 词 clean；新增 cloze 的 3 词保持 pending，不被误判为 L3 错词
    const oldWords = oldL2Queue.map(
      (qid) => (bundle.questionById.get(qid) as { correctWordId: string }).correctWordId,
    );
    for (const w of oldWords) expect(s.wordStatuses[w]).toBe('clean');
    const newWords = group.wordIds.filter((w) => !oldWords.includes(w));
    for (const w of newWords) expect(s.wordStatuses[w]).toBe('pending');
    expect(s.phase).toBe('summary'); // 未误进 L3
  });
});

describe('组级 0 cloze 跳过整层', () => {
  it('cloze 索引为空时 L1 全对直接结束，全 skipped', () => {
    const noCloze: DataBundle = { ...bundle, clozeByWord: new Map() };
    let s = createSession('gen', { now: NOW }, noCloze);
    expect(buildGroup('gen', {}, noCloze).l2Queue).toHaveLength(0);

    s = advanceAll(s, true, noCloze);
    expect(s.phase).toBe('summary');
    expect(Object.values(s.wordStatuses).every((v) => v === 'skipped')).toBe(true);
  });
});

describe('JSON 恢复', () => {
  it('round-trip 保留关键字段', () => {
    const s = createSession('gen', { now: NOW, id: 'r1' }, bundle);
    const back = normalizeSessionState(JSON.parse(JSON.stringify(s)));
    expect(back).not.toBeNull();
    expect(back!.id).toBe('r1');
    expect(back!.rootId).toBe('gen');
    expect(back!.phase).toBe('l1');
    expect(back!.levelQueue).toEqual(s.levelQueue);
  });

  it('直起 L2 round-trip 保留 phase/level/队列', () => {
    const s = createSession('gen', { startLevel: 2, now: NOW, id: 'rt2' }, bundle);
    const back = normalizeSessionState(JSON.parse(JSON.stringify(s)));
    expect(back).not.toBeNull();
    expect(back!.phase).toBe('l2');
    expect(back!.assessment.level).toBe(2);
    expect(back!.levelQueue).toEqual(s.levelQueue);
    expect(back!.queueIndex).toBe(0);
  });

  it('直起 L3 在途 drill round-trip 保留同 drill 与 queueIndex', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { startLevel: 3, now: NOW, id: 'rt3' }, bundle);
    const drillWord = s.currentDrillWordId!;

    s = answer(s, true); // 答完 drill 首题 mcq，停在 spell pass1
    expect(s.phase).toBe('l3');
    expect(s.queueIndex).toBe(1);

    const back = normalizeSessionState(JSON.parse(JSON.stringify(s)));
    expect(back).not.toBeNull();
    expect(back!.phase).toBe('l3');
    expect(back!.currentDrillWordId).toBe(drillWord);
    expect(back!.l3Queue).toEqual(s.l3Queue);
    expect(back!.levelQueue).toEqual(g.l3QuestionIds(drillWord));
    expect(back!.queueIndex).toBe(1);
    expect(back!.drills[drillWord].attemptCount).toBe(0);
    expect(getCurrentQuestion(back!, bundle)?.id).toBe(
      g.spellIds[g.wordIds.indexOf(drillWord)],
    );
  });

  it('非法输入返回 null', () => {
    expect(normalizeSessionState(null)).toBeNull();
    expect(normalizeSessionState({ id: 'x' })).toBeNull();
  });

  it('旧会话缺失/畸形 pending 字段 → 默认空（D18）', () => {
    const s = createSession('gen', { now: NOW, id: 'r-nod18' }, bundle);
    const raw = JSON.parse(JSON.stringify(s)) as Record<string, unknown>;
    delete raw.pendingContextWordIds;
    delete raw.remedialL2;

    const back = normalizeSessionState(raw);
    expect(back).not.toBeNull();
    expect(back!.pendingContextWordIds).toEqual([]);
    expect(back!.remedialL2).toBe(false);

    const malformed = normalizeSessionState({
      ...raw,
      pendingContextWordIds: 'nope',
      remedialL2: 'yes',
    });
    expect(malformed).not.toBeNull();
    expect(malformed!.pendingContextWordIds).toEqual([]);
    expect(malformed!.remedialL2).toBe(false);
  });
});

describe('D15：L1/L2 → L3 词级耦合', () => {
  it('L1 一词错：L2 只含其余 4 词的 cloze，错词不在队列', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: NOW, id: 'wlc1' }, bundle);
    const missWord = g.wordIds[0];
    let answered = 0;
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const ok = !(q.type === 'meaning-mcq' && q.wordIds[0] === missWord);
      s = submitAnswer(s, q, inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false }, bundle).state;
      answered += 1;
    }
    expect(s.phase).toBe('l2');
    expect(s.levelQueue).toHaveLength(4);
    const queuedWords = s.levelQueue.map(
      (qid) => (bundle.questionById.get(qid) as { correctWordId: string }).correctWordId,
    );
    expect(queuedWords).not.toContain(missWord);
    expect(s.wrongWords).toEqual([missWord]);
  });

  it('L2 语境答错一词 → 该词进 L3；L2 关过的词 clean', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: NOW, id: 'wlc2' }, bundle);
    while (s.phase === 'l1') s = answer(s, true); // L1 全对 → L2 5 词
    expect(s.phase).toBe('l2');
    const missWord = (bundle.questionById.get(s.levelQueue[0]) as { correctWordId: string }).correctWordId;
    let first = true;
    while (s.phase === 'l2') {
      const q = getCurrentQuestion(s, bundle)!;
      const ok = !(first && q.type === 'cloze'); // 首道语境题答错
      s = submitAnswer(s, q, inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false }, bundle).state;
      first = false;
    }
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([missWord]);
    expect(s.wordStatuses[missWord]).toBe('pending');
    for (const w of g.wordIds.filter((id) => id !== missWord)) {
      expect(s.wordStatuses[w]).toBe('clean');
    }
  });

  it('L1 错词 + L2 新错词并集都进 L3，顺序按词表序', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: NOW, id: 'wlc3' }, bundle);
    const l1Miss = g.wordIds[0];
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const ok = !(q.type === 'meaning-mcq' && q.wordIds[0] === l1Miss);
      s = submitAnswer(s, q, inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false }, bundle).state;
    }
    expect(s.levelQueue).toHaveLength(4);
    const l2Miss = (bundle.questionById.get(s.levelQueue[0]) as { correctWordId: string }).correctWordId;
    let first = true;
    while (s.phase === 'l2') {
      const q = getCurrentQuestion(s, bundle)!;
      const ok = !(first && q.type === 'cloze');
      s = submitAnswer(s, q, inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false }, bundle).state;
      first = false;
    }
    expect(s.phase).toBe('l3');
    const expected = g.wordIds.filter((w) => w === l1Miss || w === l2Miss);
    expect(s.wrongWords).toEqual(expected);
    expect(s.l3Queue).toEqual(expected);
  });

  it('L2 全对且 L1 无错 → 直接 summary（不进 L3）', () => {
    let s = createSession('gen', { now: NOW, id: 'wlc4' }, bundle);
    while (s.phase === 'l1') s = answer(s, true);
    expect(s.phase).toBe('l2');
    while (s.phase === 'l2') s = answer(s, true);
    expect(s.phase).toBe('summary');
    for (const w of Object.values(s.wordStatuses)) expect(['clean', 'skipped']).toContain(w);
  });

  it('L2 中途 resume：wrongWords（L1 错词）经 normalize 保留，恢复后仍进 L3', () => {
    const g = buildGroup('gen', {}, bundle);
    let s = createSession('gen', { now: NOW, id: 'wlc5' }, bundle);
    const l1Miss = g.wordIds[0];
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const ok = !(q.type === 'meaning-mcq' && q.wordIds[0] === l1Miss);
      s = submitAnswer(s, q, inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false }, bundle).state;
    }
    expect(s.phase).toBe('l2');
    expect(s.wrongWords).toEqual([l1Miss]);
    const back = normalizeSessionState(JSON.parse(JSON.stringify(s)));
    expect(back).not.toBeNull();
    expect(back!.wrongWords).toEqual([l1Miss]);
    expect(back!.phase).toBe('l2');
    expect(back!.levelQueue).toEqual(s.levelQueue);
  });
});

describe('D18：L1 未过词的语境补练', () => {
  const g = buildGroup('gen', {}, bundle);

  /** L1 中让 missWord 的 mcq 答错、其余全对；返回 L1 收口后的状态 */
  function l1WithMiss(missWord: string, id: string): SessionState {
    let s = createSession('gen', { now: NOW, id }, bundle);
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, bundle)!;
      const ok = !(q.type === 'meaning-mcq' && q.wordIds[0] === missWord);
      s = submitAnswer(
        s,
        q,
        inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false },
        bundle,
      ).state;
    }
    return s;
  }

  /** 正常 L2 全对 → L3 drill 全对；返回 L3 收口后的状态（补练态或 summary） */
  function l3Done(s: SessionState): SessionState {
    while (s.phase === 'l2') s = answer(s, true);
    while (s.phase === 'l3') s = answer(s, true);
    return s;
  }

  it('L1 一词错 → 该词 L3 drill → 补一轮该词的 L2 语境 cloze → summary', () => {
    const missWord = g.wordIds[0];
    let s = l1WithMiss(missWord, 'd18-flow');
    expect(s.phase).toBe('l2');
    expect(s.pendingContextWordIds).toEqual([missWord]);

    s = l3Done(s);
    expect(s.phase).toBe('l2'); // L3 收口后的补练相
    expect(s.remedialL2).toBe(true);
    expect(s.assessment.level).toBe(2);
    expect(s.pendingContextWordIds).toEqual([]); // 建队即消费，exactly-once
    expect(s.levelQueue).toHaveLength(1);
    const cloze = bundle.questionById.get(s.levelQueue[0]);
    expect(cloze?.type).toBe('cloze');
    expect((cloze as { correctWordId: string }).correctWordId).toBe(missWord);

    s = answer(s, true);
    expect(s.phase).toBe('summary');
    expect(s.finishedAt).toBeTruthy();
  });

  it('L1 全对 → 正常 L2 → summary，无补练相', () => {
    let s = createSession('gen', { now: NOW, id: 'd18-allclean' }, bundle);
    while (s.phase === 'l1') s = answer(s, true);
    expect(s.phase).toBe('l2');
    expect(s.levelQueue).toHaveLength(5); // 正常语境 = 全词 cloze
    expect(s.pendingContextWordIds).toEqual([]);
    expect(s.remedialL2).toBe(false);
    expect(s.wrongWords).toEqual([]);

    while (s.phase === 'l2') s = answer(s, true);
    // 正常 L2 全对 → 直接 summary，全程无 L3、无补练
    expect(s.phase).toBe('summary');
    expect(s.drills).toEqual({});
    expect(s.remedialL2).toBe(false);
    expect(s.wrongWords).toEqual([]);
  });

  it('D20：补练 cloze 答错 → 回 L3 强化；L3 收口后不再二次补练（exactly-once 防循环）', () => {
    const missWord = g.wordIds[0];
    let s = l3Done(l1WithMiss(missWord, 'd18-single'));
    expect(s.phase).toBe('l2');
    expect(s.remedialL2).toBe(true);

    const drillCount = Object.keys(s.drills).length;
    const attemptBefore = s.drills[missWord].attemptCount; // 首轮 drill 通过 = 1
    s = answer(s, false); // 补练答错
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([missWord]);
    expect(s.remedialL2).toBe(true); // 补练相标志保留至 summary
    expect(Object.keys(s.drills)).toHaveLength(drillCount); // 复用同词 drill（题集相同）
    expect(s.assessment.drill?.passed).toBe(false); // 进 drill 即重置通过标记
    expect(s.wordStatuses[missWord]).toBe('pending');

    while (s.phase === 'l3') s = answer(s, true); // 强化 drill 全对
    expect(s.phase).toBe('summary');
    expect(s.remedialL2).toBe(false);
    expect(s.drills[missWord].attemptCount).toBe(attemptBefore + 1); // 累计尝试
    expect(s.wordStatuses[missWord]).toBe('drilled');
    expect(s.pendingContextWordIds).toEqual([]); // 不回填 → 不会再开补练
  });

  it('直起 L2 / 直起 L3 均无补练：pending 恒空', () => {
    // 直起 L2：cloze 答错 → L3 drill → 收口仍直接 summary（pending 空 → 无补练）
    let s2 = createSession('gen', { startLevel: 2, now: NOW, id: 'd18-s2' }, bundle);
    expect(s2.pendingContextWordIds).toEqual([]);
    let first = true;
    let guard = 0;
    while (s2.phase !== 'summary' && guard < 50) {
      const q = getCurrentQuestion(s2, bundle)!;
      const ok = !(first && q.type === 'cloze'); // 首道语境答错
      s2 = submitAnswer(
        s2,
        q,
        inputFor(q, ok, bundle),
        { responseTimeMs: 1200, hintUsed: false },
        bundle,
      ).state;
      first = false;
      guard += 1;
    }
    expect(s2.phase).toBe('summary');
    expect(s2.wrongWords).toHaveLength(1); // 仅 cloze 错词，drill 全对
    expect(s2.remedialL2).toBe(false);
    expect(s2.pendingContextWordIds).toEqual([]);

    // 直起 L3：全词 drill 全对 → summary，全程无 l2
    let s3 = createSession('gen', { startLevel: 3, now: NOW, id: 'd18-s3' }, bundle);
    expect(s3.pendingContextWordIds).toEqual([]);
    let sawL2 = false;
    guard = 0;
    while (s3.phase !== 'summary' && guard < 100) {
      if (s3.phase === 'l2') sawL2 = true;
      s3 = answer(s3, true);
      guard += 1;
    }
    expect(s3.phase).toBe('summary');
    expect(sawL2).toBe(false);
    expect(s3.remedialL2).toBe(false);
    expect(s3.pendingContextWordIds).toEqual([]);
  });

  it('L2 在途 round-trip 保留 pending 补练集合，恢复后 L3 收口仍触发补练', () => {
    const missWord = g.wordIds[0];
    let s = l1WithMiss(missWord, 'd18-rt');
    expect(s.phase).toBe('l2');
    expect(s.pendingContextWordIds).toEqual([missWord]);

    s = answer(s, true); // 正常 L2 中途存档
    const resumed = normalizeSessionState(JSON.parse(JSON.stringify(s)));
    expect(resumed).not.toBeNull();
    expect(resumed!.phase).toBe('l2');
    expect(resumed!.pendingContextWordIds).toEqual([missWord]);
    expect(resumed!.remedialL2).toBe(false);
    expect(resumed!.levelQueue).toEqual(s.levelQueue);
    expect(resumed!.queueIndex).toBe(s.queueIndex);

    s = resumed!;
    while (s.phase === 'l2') s = answer(s, true);
    expect(s.phase).toBe('l3');
    expect(s.pendingContextWordIds).toEqual([missWord]); // 在途 L3 仍带 pending
    while (s.phase === 'l3') s = answer(s, true);
    expect(s.phase).toBe('l2'); // pending 跨 round-trip 后仍触发补练
    expect(s.remedialL2).toBe(true);
    const cloze = bundle.questionById.get(s.levelQueue[0]);
    expect((cloze as { correctWordId: string }).correctWordId).toBe(missWord);

    s = answer(s, true);
    expect(s.phase).toBe('summary');
  });

  it('补练词无 cloze → 跳过该词，无剩余补练则正常 summary', () => {
    const missWord = g.wordIds[0];
    const clozeByWord = new Map(bundle.clozeByWord);
    clozeByWord.delete(missWord);
    const v: DataBundle = { ...bundle, clozeByWord };
    const vGroup = buildGroup('gen', {}, v);
    expect(vGroup.clozeWordIds).not.toContain(missWord);
    expect(vGroup.l2Queue).toHaveLength(4);

    const vAnswer = (cur: SessionState, correct: boolean): SessionState => {
      const q = getCurrentQuestion(cur, v);
      if (!q) throw new Error('当前无题可答');
      return submitAnswer(
        cur,
        q,
        inputFor(q, correct, v),
        { responseTimeMs: 1200, hintUsed: false },
        v,
      ).state;
    };

    let s = createSession('gen', { now: NOW, id: 'd18-nocloze' }, v);
    while (s.phase === 'l1') {
      const q = getCurrentQuestion(s, v)!;
      const ok = !(q.type === 'meaning-mcq' && q.wordIds[0] === missWord);
      s = submitAnswer(
        s,
        q,
        inputFor(q, ok, v),
        { responseTimeMs: 1200, hintUsed: false },
        v,
      ).state;
    }
    expect(s.phase).toBe('l2'); // 过关词 1-4 的 cloze
    expect(s.levelQueue).toHaveLength(4);
    expect(s.pendingContextWordIds).toEqual([missWord]);

    while (s.phase === 'l2') s = vAnswer(s, true);
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([missWord]);
    while (s.phase === 'l3') s = vAnswer(s, true);

    // missWord 无 cloze → 无补练词 → 直接 summary
    expect(s.phase).toBe('summary');
    expect(s.remedialL2).toBe(false);
  });
});
