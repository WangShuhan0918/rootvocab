import { describe, expect, it } from 'vitest';

import type { BackupSessionRow } from '../src/lib/backup';
import type { ReviewCardRow } from '../src/lib/fsrs';
import type { RecentEvent } from '../src/lib/storage';
import {
  cardFromRemote,
  cardToRemote,
  eventFromRemote,
  eventToRemote,
  mergeEvents,
  mergeMeta,
  mergeReviewCards,
  mergeSessions,
  metaFromRemote,
  metaToRemote,
  sessionFromRemote,
  sessionToRemote,
  type SyncMetaEntry,
} from '../src/lib/sync-merge';

function card(wordId: string, updatedAt: string, over: Partial<ReviewCardRow> = {}): ReviewCardRow {
  return {
    wordId,
    stability: 3,
    difficulty: 5,
    state: 2,
    scheduleStatus: 'review',
    dueAt: '2026-12-27T00:00:00.000Z',
    lastReviewAt: '2026-12-26T00:00:00.000Z',
    reps: 2,
    lapses: 0,
    scheduledDays: 1,
    learningStep: 0,
    updatedAt,
    ...over,
  };
}

function ev(id: string, over: Partial<RecentEvent> = {}): RecentEvent {
  return {
    id,
    sessionId: 's1',
    questionId: 'q1',
    wordId: 'congenital',
    rootId: 'gen',
    type: 'cloze',
    grade: 1,
    response: 'congenital',
    isCorrect: true,
    responseTimeMs: 1200,
    mode: 'context',
    level: 2,
    hintUsed: false,
    flags: ['scaffold', 'pass1'],
    confusionWordId: null,
    attemptCount: 1,
    createdAt: '2026-12-26T00:00:00.000Z',
    ...over,
  };
}

function sess(id: string, updatedAt: string, over: Partial<BackupSessionRow> = {}): BackupSessionRow {
  return {
    id,
    rootId: 'gen',
    status: 'finished',
    level: 1,
    phase: 'summary',
    stateJson: '{"id":"' + id + '"}',
    startedAt: '2026-12-25T00:00:00.000Z',
    finishedAt: '2026-12-26T00:00:00.000Z',
    updatedAt,
    ...over,
  };
}

function meta(key: string, value: string, updatedAt: string): SyncMetaEntry {
  return { key, value, updatedAt };
}

describe('sync-merge: 远端行映射', () => {
  it('卡片/事件/会话/meta 往返无损', () => {
    const c = card('congenital', '2026-12-26T01:00:00.000Z');
    expect(cardFromRemote(cardToRemote(c))).toEqual(c);

    const e = ev('e1');
    expect(eventFromRemote(eventToRemote(e))).toEqual(e);
    const e2 = ev('e2', { isCorrect: false, hintUsed: true, flags: [], confusionWordId: 'x' });
    expect(eventFromRemote(eventToRemote(e2))).toEqual(e2);

    const s = sess('s1', '2026-12-26T01:00:00.000Z');
    expect(sessionFromRemote(sessionToRemote(s))).toEqual(s);

    const m = meta('daily_new_cap', '15', '2026-12-26T01:00:00.000Z');
    expect(metaFromRemote(metaToRemote(m))).toEqual(m);
  });
});

describe('sync-merge: 新设备首次拉取', () => {
  it('本地全空 → 远端全部进入 pull，push 为空', () => {
    const rCards = mergeReviewCards([], [card('a', 't1'), card('b', 't2')]);
    expect(rCards.pull.map((c) => c.wordId)).toEqual(['a', 'b']);
    expect(rCards.push).toEqual([]);

    const rEvents = mergeEvents([], [ev('e1'), ev('e2')]);
    expect(rEvents.pull.map((e) => e.id)).toEqual(['e1', 'e2']);
    expect(rEvents.push).toEqual([]);

    const rSessions = mergeSessions([], [sess('s1', 't1')]);
    expect(rSessions.pull.map((s) => s.id)).toEqual(['s1']);
    expect(rSessions.push).toEqual([]);

    const rMeta = mergeMeta([], [meta('daily_new_cap', '15', 't1')]);
    expect(rMeta.pull).toHaveLength(1);
    expect(rMeta.push).toEqual([]);
  });
});

describe('sync-merge: 双向新增', () => {
  it('各侧独有的行各自进入对方队列，互不重复', () => {
    const r = mergeReviewCards([card('a', 't1')], [card('b', 't1')]);
    expect(r.pull.map((c) => c.wordId)).toEqual(['b']);
    expect(r.push.map((c) => c.wordId)).toEqual(['a']);

    const re = mergeEvents([ev('e1')], [ev('e2')]);
    expect(re.pull.map((e) => e.id)).toEqual(['e2']);
    expect(re.push.map((e) => e.id)).toEqual(['e1']);

    const rs = mergeSessions([sess('s1', 't1')], [sess('s2', 't1')]);
    expect(rs.pull.map((s) => s.id)).toEqual(['s2']);
    expect(rs.push.map((s) => s.id)).toEqual(['s1']);
  });
});

describe('sync-merge: 同词两边更新取新（LWW）', () => {
  it('远端更新 → 进 pull；本地更新 → 进 push；时间相同不动作', () => {
    const local = [card('a', '2026-12-26T01:00:00.000Z', { reps: 2 })];
    const remoteNewer = [card('a', '2026-12-26T02:00:00.000Z', { reps: 3 })];
    const r1 = mergeReviewCards(local, remoteNewer);
    expect(r1.pull).toHaveLength(1);
    expect(r1.pull[0].reps).toBe(3);
    expect(r1.push).toEqual([]);

    const remoteOlder = [card('a', '2026-12-26T00:00:00.000Z', { reps: 1 })];
    const r2 = mergeReviewCards(local, remoteOlder);
    expect(r2.pull).toEqual([]);
    expect(r2.push).toHaveLength(1);
    expect(r2.push[0].reps).toBe(2);

    const r3 = mergeReviewCards(local, [card('a', '2026-12-26T01:00:00.000Z', { reps: 9 })]);
    expect(r3.pull).toEqual([]);
    expect(r3.push).toEqual([]);
  });

  it('会话同样 LWW，且非 finished 行一律忽略（不 pull 也不 push）', () => {
    const r = mergeSessions(
      [sess('s1', 't1', { status: 'finished', level: 1 }), sess('s2', 't1')],
      [
        sess('s1', 't2', { status: 'finished', level: 2 }),
        sess('s2', 't3', { status: 'active', phase: 'l2' }),
      ],
    );
    expect(r.pull.map((s) => s.id)).toEqual(['s1']);
    expect(r.pull[0].level).toBe(2);
    // s2 在远端是 active：本地 finished 行会推到远端覆盖它
    expect(r.push.map((s) => s.id)).toEqual(['s2']);
    expect(r.push.every((s) => s.status === 'finished')).toBe(true);

    const empty = mergeSessions([], [sess('s1', 't1', { status: 'active' })]);
    expect(empty).toEqual({ pull: [], push: [] });
  });
});

describe('sync-merge: meta', () => {
  it('标量按时间戳 LWW', () => {
    const r = mergeMeta(
      [meta('daily_new_cap', '10', 't1'), meta('foundation_mode', '1', 't3')],
      [meta('daily_new_cap', '15', 't2'), meta('foundation_mode', '0', 't1')],
    );
    expect(r.pull).toEqual([meta('daily_new_cap', '15', 't2')]);
    expect(r.push).toEqual([meta('foundation_mode', '1', 't3')]);
  });

  it('completed_roots 按 rootId 并集取较晚时间', () => {
    const local = [meta('completed_roots', JSON.stringify({ a: 't1', b: 't3' }), 't3')];
    const remote = [meta('completed_roots', JSON.stringify({ a: 't2', b: 't1', c: 't1' }), 't2')];
    const r = mergeMeta(local, remote);
    const expectMap = { a: 't2', b: 't3', c: 't1' };
    expect(r.pull).toHaveLength(1);
    expect(JSON.parse(r.pull[0].value)).toEqual(expectMap);
    expect(r.push).toHaveLength(1);
    expect(JSON.parse(r.push[0].value)).toEqual(expectMap);
  });

  it('completed_roots 已一致时两侧都不再写（幂等）', () => {
    const v = JSON.stringify({ a: 't1', b: 't2' });
    const r = mergeMeta([meta('completed_roots', v, 't2')], [meta('completed_roots', v, 't1')]);
    expect(r).toEqual({ pull: [], push: [] });
  });

  it('daily_new_usage 取较晚日期，同日取较大词数', () => {
    const local = [meta('daily_new_usage', JSON.stringify({ date: '2026-12-26', words: 5 }), 't1')];
    const remote = [meta('daily_new_usage', JSON.stringify({ date: '2026-12-25', words: 10 }), 't2')];
    const r = mergeMeta(local, remote);
    // 本地已是较晚日期的值：无需 pull，把本地值推到远端
    expect(r.pull).toEqual([]);
    expect(JSON.parse(r.push[0].value)).toEqual({ date: '2026-12-26', words: 5 });

    const same = mergeMeta(
      [meta('daily_new_usage', JSON.stringify({ date: '2026-12-26', words: 3 }), 't1')],
      [meta('daily_new_usage', JSON.stringify({ date: '2026-12-26', words: 8 }), 't2')],
    );
    expect(JSON.parse(same.pull[0].value)).toEqual({ date: '2026-12-26', words: 8 });
    expect(same.push).toEqual([]);
  });

  it('时间戳相同但值不同 → 取字典序大者，两侧都收敛', () => {
    const r = mergeMeta([meta('daily_new_cap', '10', 't1')], [meta('daily_new_cap', '20', 't1')]);
    expect(r.pull).toEqual([meta('daily_new_cap', '20', 't1')]);
    expect(r.push).toEqual([meta('daily_new_cap', '20', 't1')]);
  });
});

describe('sync-merge: 幂等重放', () => {
  it('应用合并结果后再次 merge 得到空计划', () => {
    const localCards = [card('a', 't1'), card('b', 't5')];
    const remoteCards = [card('a', 't2'), card('c', 't1')];
    const r = mergeReviewCards(localCards, remoteCards);
    const localAfter = [...localCards.filter((c) => !r.pull.some((p) => p.wordId === c.wordId)), ...r.pull];
    const remoteAfter = [...remoteCards.filter((c) => !r.push.some((p) => p.wordId === c.wordId)), ...r.push];
    expect(mergeReviewCards(localAfter, remoteAfter)).toEqual({ pull: [], push: [] });
    expect(localAfter.map((c) => c.wordId).sort()).toEqual(remoteAfter.map((c) => c.wordId).sort());
  });

  it('事件重放：已合并的 id 不再出现在任何队列', () => {
    const local = [ev('e1')];
    const remote = [ev('e2')];
    const r = mergeEvents(local, remote);
    const localAfter = [...local, ...r.pull];
    const remoteAfter = [...remote, ...r.push];
    expect(mergeEvents(localAfter, remoteAfter)).toEqual({ pull: [], push: [] });
  });

  it('meta 重放：应用后再次 merge 为空', () => {
    const local = [
      meta('completed_roots', JSON.stringify({ a: 't1' }), 't1'),
      meta('daily_new_cap', '10', 't1'),
    ];
    const remote = [
      meta('completed_roots', JSON.stringify({ b: 't2' }), 't2'),
      meta('daily_new_cap', '15', 't2'),
    ];
    const r = mergeMeta(local, remote);
    const apply = (base: SyncMetaEntry[], updates: SyncMetaEntry[]): SyncMetaEntry[] => {
      const map = new Map(base.map((m) => [m.key, m]));
      for (const u of updates) map.set(u.key, u);
      return [...map.values()];
    };
    const localAfter = apply(local, r.pull);
    const remoteAfter = apply(remote, r.push);
    expect(mergeMeta(localAfter, remoteAfter)).toEqual({ pull: [], push: [] });
  });
});
