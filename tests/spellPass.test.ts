import { describe, expect, it } from 'vitest';
import type { Question, SpellQuestion } from '../src/types/schema';
import { getDataBundle } from '../src/lib/data';
import {
  buildGroup,
  createSession,
  getCurrentQuestion,
  isScaffoldPass,
  normalizeSessionState,
  occurrenceNo,
  submitAnswer,
  type SessionState,
} from '../src/lib/session';

const bundle = getDataBundle();
const group = buildGroup('gen', {}, bundle);

function inputFor(q: Question, correct: boolean): string | number {
  switch (q.type) {
    case 'meaning-mcq':
    case 'morpheme-match':
      return correct ? q.correctIndex : (q.correctIndex + 1) % q.options.length;
    case 'spell':
      return correct ? q.accepted[0] : 'zzznotaword';
    case 'cloze':
      return correct
        ? q.correctWordId
        : (q.options.find((id) => id !== q.correctWordId) ?? q.correctWordId);
  }
}

function answer(
  state: SessionState,
  correct: boolean,
  opts: { hintUsed?: boolean; responseTimeMs?: number } = {},
): { state: SessionState; grade: number; flags: string[] } {
  const q = getCurrentQuestion(state, bundle);
  if (!q) throw new Error('当前无题可答');
  const { state: next, gradeResult } = submitAnswer(
    state,
    q,
    inputFor(q, correct),
    {
      hintUsed: opts.hintUsed ?? false,
      responseTimeMs: opts.responseTimeMs ?? 1200,
    },
    bundle,
  );
  return { state: next, grade: gradeResult.grade, flags: gradeResult.flags };
}

/** 答到 L1 的第一个 spell 槽之前（5 mcq + 1 mm 全对） */
function toFirstSpell(state: SessionState): SessionState {
  while (state.phase === 'l1') {
    const q = getCurrentQuestion(state, bundle);
    if (!q || q.type === 'spell') return state;
    state = answer(state, true).state;
  }
  return state;
}

/** 走进 L3（首词），返回 drill 第 1 题（mcq）作答前的状态 */
function toL3Drill(state: SessionState): SessionState {
  let guard = 0;
  while (state.phase === 'l1' && guard < 50) {
    const q = getCurrentQuestion(state, bundle);
    if (!q) break;
    state = answer(state, q.id !== group.mcqIds[0]).state;
    guard += 1;
  }
  // 词级耦合（D15）：错词之外的过关词先完成 L2，再对错词开 L3
  while (state.phase === 'l2' && guard < 60) {
    state = answer(state, true).state;
    guard += 1;
  }
  if (state.phase !== 'l3') throw new Error('未进入 L3');
  return state;
}

function firstSpellOf(state: SessionState): SpellQuestion | null {
  const q = getCurrentQuestion(state, bundle);
  return q?.type === 'spell' ? q : null;
}

describe('occurrenceNo 与 scaffold 判定', () => {
  it('队首 occurrenceNo=1；前两遍拼写相邻依次为 1、2', () => {
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle);
    expect(occurrenceNo(s, s.levelQueue[0])).toBe(1);

    s = toFirstSpell(s);
    const spell = firstSpellOf(s);
    expect(spell).not.toBeNull();
    expect(occurrenceNo(s, spell!.id)).toBe(1);
    expect(isScaffoldPass(s, spell!)).toBe(true);

    s = answer(s, true).state;
    const q2 = getCurrentQuestion(s, bundle);
    expect(q2?.id).toBe(spell!.id); // 同一 qid 第二遍
    expect(occurrenceNo(s, spell!.id)).toBe(2);
    expect(isScaffoldPass(s, q2!)).toBe(false);
  });

  it('isScaffoldPass 对非 spell 恒 false', () => {
    const s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle);
    const mcq = getCurrentQuestion(s, bundle)!;
    expect(mcq.type).toBe('meaning-mcq');
    expect(isScaffoldPass(s, mcq)).toBe(false);
  });

  it('断点 round-trip：pass1 中途 JSON 序列化后 passNo 与 scaffold 判定不变', () => {
    const live = toFirstSpell(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z', id: 'bp' }, bundle),
    );
    const spell = firstSpellOf(live)!;

    // 模拟杀进程：只留 SQLite 里的 state_json
    const resumed = normalizeSessionState(JSON.parse(JSON.stringify(live)));
    expect(resumed).not.toBeNull();
    expect(resumed!.queueIndex).toBe(live.queueIndex);
    expect(resumed!.levelQueue).toEqual(live.levelQueue);
    expect(occurrenceNo(resumed!, spell.id)).toBe(1);
    expect(isScaffoldPass(resumed!, spell)).toBe(true);
    // resume 后仍处在 pass1（getCurrentQuestion 指回同一 spell）
    expect(getCurrentQuestion(resumed!, bundle)?.id).toBe(spell.id);
  });

  it('pass2 中途恢复 → passNo 仍为 2、非 scaffold', () => {
    let s = toFirstSpell(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle),
    );
    s = answer(s, true).state; // 作答 pass1 → 当前 pass2
    const spell = firstSpellOf(s)!;

    const resumed = normalizeSessionState(JSON.parse(JSON.stringify(s)))!;
    expect(occurrenceNo(resumed, spell.id)).toBe(2);
    expect(isScaffoldPass(resumed, spell)).toBe(false);
  });
});

describe('三遍拼写判分语义', () => {
  it('scaffold 框本身不写 hintUsed、不 cap：pass1 答对 → 1 分', () => {
    const s = toFirstSpell(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle),
    );
    const spell = firstSpellOf(s)!;
    expect(isScaffoldPass(s, spell)).toBe(true); // 设计内脚手架在场

    const r = answer(s, true, { responseTimeMs: 1200 });
    expect(r.grade).toBe(1);
    expect(r.flags).not.toContain('hint-used');
  });

  it('capForHint 只认显式 ?：pass1 按 ? 答对仍封顶 0.5', () => {
    const s = toFirstSpell(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle),
    );
    const r = answer(s, true, { hintUsed: true, responseTimeMs: 1200 });
    expect(r.grade).toBe(0.5);
    expect(r.flags).toContain('hint-used');
  });

  it('pass2 失败（grade 0.25）→ 该词进 L3', () => {
    let s = toFirstSpell(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle),
    );
    const spell = firstSpellOf(s)!;
    const missWord = spell.wordIds[0];

    s = answer(s, true).state; // pass1 对
    const pass2 = answer(s, false); // pass2 错
    expect(pass2.grade).toBe(0.25);
    s = pass2.state;

    let guard = 0;
    while (s.phase === 'l1' && guard < 50) {
      s = answer(s, true).state;
      guard += 1;
    }
    // 词级耦合（D15）：其余 4 词先完成 L2
    while (s.phase === 'l2' && guard < 60) {
      s = answer(s, true).state;
      guard += 1;
    }
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([missWord]);
  });
});

describe('L3 靶向强化的两遍拼写', () => {
  it('L3 = [mcq, spell, spell]：第 1 遍 spell 有 scaffold，第 2 遍 blind', () => {
    let s = toL3Drill(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle),
    );
    const drillWord = s.currentDrillWordId!;
    expect(s.levelQueue).toEqual(group.l3QuestionIds(drillWord));
    expect(s.levelQueue).toHaveLength(3);
    expect(s.levelQueue).not.toContain(group.mmId);

    s = answer(s, true).state; // mcq
    const spell1 = firstSpellOf(s)!;
    expect(occurrenceNo(s, spell1.id)).toBe(1);
    expect(isScaffoldPass(s, spell1)).toBe(true);

    s = answer(s, true).state;
    const spell2 = getCurrentQuestion(s, bundle)!;
    expect(spell2.id).toBe(spell1.id);
    expect(occurrenceNo(s, spell2.id)).toBe(2);
    expect(isScaffoldPass(s, spell2)).toBe(false); // L3 盲拼无 scaffold
  });

  it('整轮失败 → 整轮重来，scaffold 再现（队列重置、passNo 回 1）', () => {
    let s = toL3Drill(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle),
    );
    const drillWord = s.currentDrillWordId!;
    const spellId = group.l3QuestionIds(drillWord)[1];

    // 第 1 轮：mcq 对、spell1 对、spell2 错 → 整轮失败
    s = answer(s, true).state;
    s = answer(s, true).state;
    const failed = answer(s, false);
    expect(failed.grade).toBeLessThan(1);
    s = failed.state;

    expect(s.phase).toBe('l3');
    expect(s.drills[drillWord].attemptCount).toBe(1);
    expect(s.queueIndex).toBe(0); // 整轮重来
    expect(s.drills[drillWord].questionIds).toHaveLength(3); // 复用同题

    // 重来后 scaffold 再现
    s = answer(s, true).state; // 第 1 题 mcq
    const replay = getCurrentQuestion(s, bundle)!;
    expect(replay.id).toBe(spellId);
    expect(occurrenceNo(s, spellId)).toBe(1);
    expect(isScaffoldPass(s, replay)).toBe(true);
  });

  it('attemptCount 到 3 → hard；补练语境答错回 L3（D18/D20）', () => {
    let s = toL3Drill(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle),
    );
    const drillWord = s.currentDrillWordId!;

    let guard = 0;
    while (s.phase === 'l3' && guard < 20) {
      s = answer(s, false).state; // 每题都错 → 每轮必失败
      guard += 1;
    }
    expect(s.phase).toBe('l2'); // L1 未过词的语境补练
    expect(s.remedialL2).toBe(true);
    expect(s.drills[drillWord].attemptCount).toBe(3);
    expect(s.wordStatuses[drillWord]).toBe('hard');

    s = answer(s, false).state; // D20：补练答错 → 回 L3 强化
    expect(s.phase).toBe('l3');
    expect(s.l3Queue).toEqual([drillWord]);
    // hard 词 re-drill 连错 → attemptCount 4 ≥ 3 → 仍 hard，收口（pending 空不再补练）
    let guard2 = 0;
    while (s.phase === 'l3' && guard2 < 10) {
      s = answer(s, false).state;
      guard2 += 1;
    }
    expect(s.phase).toBe('summary');
    expect(s.drills[drillWord].attemptCount).toBe(4);
    expect(s.wordStatuses[drillWord]).toBe('hard');
    expect(s.remedialL2).toBe(false);
  });

  it('D1：mm-only-error 的 drill 首题也走 [mcq, spell, spell]', () => {
    let s = createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle);
    let guard = 0;
    while (s.phase === 'l1' && guard < 50) {
      const q = getCurrentQuestion(s, bundle)!;
      s = answer(s, q.id !== group.mmId).state;
      guard += 1;
    }
    // 词级耦合（D15）：mm 错不连坐，5 词先完成 L2
    while (s.phase === 'l2' && guard < 60) {
      s = answer(s, true).state;
      guard += 1;
    }
    expect(s.phase).toBe('l3');
    const drillWord = s.currentDrillWordId!;
    expect(drillWord).toBe(group.wordIds[0]);
    expect(s.wordStatuses[drillWord]).toBe('pending');
    expect(s.drills[drillWord].questionIds).toEqual([
      group.mcqIds[0],
      group.spellIds[0],
      group.spellIds[0],
    ]);
  });

  it('mm 从不在任何词的 L3 题组中', () => {
    for (const wordId of group.wordIds) {
      const ids = group.l3QuestionIds(wordId);
      expect(ids).not.toContain(group.mmId);
      expect(ids).toHaveLength(3);
    }
  });
});

describe('L1 队列的三遍结构', () => {
  it('每词 spell 占 3 槽、mm 仅 1 槽，共 21 槽；尾 5 槽是第三遍', () => {
    const g = buildGroup('gen', {}, bundle);
    expect(g.l1Queue).toHaveLength(21);
    expect(g.l1TailStart).toBe(16);
    expect(g.l1Queue.filter((id) => id === g.mmId)).toHaveLength(1);
    for (const spellId of g.spellIds) {
      expect(g.l1Queue.filter((id) => id === spellId)).toHaveLength(3);
    }
    const tail = g.l1Queue.slice(g.l1TailStart);
    expect([...tail].sort()).toEqual([...g.spellIds].sort());
    // 前两遍仍相邻
    for (const spellId of g.spellIds) {
      const idx = g.l1Queue
        .map((id, i) => (id === spellId ? i : -1))
        .filter((i) => i >= 0);
      expect(idx[1]).toBe(idx[0] + 1);
    }
  });

  it('同一词的三遍拼写被词级 grade 序列同时捕获（任一遍错即非 clean）', () => {
    let s = toFirstSpell(
      createSession('gen', { now: '2026-01-01T00:00:00.000Z' }, bundle),
    );
    const missWord = firstSpellOf(s)!.wordIds[0];
    s = answer(s, true).state; // pass1 对
    s = answer(s, false).state; // pass2 错

    let guard = 0;
    while (s.phase === 'l1' && guard < 50) {
      s = answer(s, true).state;
      guard += 1;
    }
    // 词级耦合（D15）：其余词先完成 L2
    while (s.phase === 'l2' && guard < 60) {
      s = answer(s, true).state;
      guard += 1;
    }
    expect(s.phase).toBe('l3');
    expect(s.wrongWords).toContain(missWord);
  });
});
