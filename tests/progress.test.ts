import { describe, expect, it } from 'vitest';

import { partitionRootsByLearned } from '../src/lib/progress';

const roots = [
  { id: 'a', order: 1 },
  { id: 'b', order: 2 },
  { id: 'c', order: 3 },
  { id: 'd', order: 4 },
];

describe('partitionRootsByLearned：首页已学习/未学习分区（D15）', () => {
  it('未学习保持入参顺序并排在前，已学习沉到末尾', () => {
    const r = partitionRootsByLearned(roots, {
      b: '2026-12-03T10:00:00.000Z',
      d: '2026-12-03T11:00:00.000Z',
    });
    expect(r.unlearned.map((x) => x.id)).toEqual(['a', 'c']);
    expect(r.learned.map((x) => x.id)).toEqual(['b', 'd']);
  });

  it('已学习段按完成时间升序：最近完成的词根排在最底', () => {
    // 入参序 b 在 d 前，但 d 更早完成 → d 在前、b 沉底
    const r = partitionRootsByLearned(roots, {
      b: '2026-12-03T12:00:00.000Z',
      d: '2026-12-03T09:00:00.000Z',
    });
    expect(r.learned.map((x) => x.id)).toEqual(['d', 'b']);
  });

  it('完成时间相同按入参顺序稳定排列', () => {
    const r = partitionRootsByLearned(roots, {
      c: '2026-12-03T10:00:00.000Z',
      a: '2026-12-03T10:00:00.000Z',
      d: '2026-12-03T10:00:00.000Z',
    });
    expect(r.learned.map((x) => x.id)).toEqual(['a', 'c', 'd']);
  });

  it('完成记录里不在词根列表中的根被忽略（迁移/清库安全）', () => {
    const r = partitionRootsByLearned(roots, {
      ghost: '2026-12-03T10:00:00.000Z',
    });
    expect(r.unlearned.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(r.learned).toEqual([]);
  });

  it('空字符串完成时间按未学习处理（与 storage 真值口径一致）', () => {
    const r = partitionRootsByLearned(roots, { a: '' });
    expect(r.learned).toEqual([]);
    expect(r.unlearned.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd']);
  });

  it('空输入与全已学习的退化情形', () => {
    expect(partitionRootsByLearned([], { a: '2026-12-03T10:00:00.000Z' })).toEqual({
      unlearned: [],
      learned: [],
    });
    const all = partitionRootsByLearned(roots, {
      a: 't1',
      b: 't1',
      c: 't2',
      d: 't3',
    });
    expect(all.unlearned).toEqual([]);
    expect(all.learned.map((x) => x.id)).toEqual(['a', 'b', 'c', 'd']);
  });
});
