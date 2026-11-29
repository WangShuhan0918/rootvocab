import { describe, expect, it } from 'vitest';
import { nextLevel, type AssessmentSession } from '../src/types/schema';

function session(level: 1 | 2 | 3, drill?: AssessmentSession['drill']): AssessmentSession {
  return {
    id: 's1',
    rootIds: ['gen'],
    level,
    drill,
    startedAt: '2026-01-01T00:00:00.000Z',
    finishedAt: null,
  };
}

describe('nextLevel 状态机 6 分支', () => {
  it('L1 无错误 → L2', () => {
    expect(nextLevel(session(1), false)).toBe(2);
  });

  it('L1 有错误 → L3', () => {
    expect(nextLevel(session(1), true)).toBe(3);
  });

  it('L2 无错误 → done', () => {
    expect(nextLevel(session(2), false)).toBe('done');
  });

  it('L2 有错误 → L3', () => {
    expect(nextLevel(session(2), true)).toBe(3);
  });

  it('L3 drill.passed=true → done', () => {
    expect(nextLevel(session(3, { wordId: 'gen', questionIds: ['a'], passed: true }), false)).toBe('done');
  });

  it('L3 drill.passed=false → L3（继续重试）', () => {
    expect(nextLevel(session(3, { wordId: 'gen', questionIds: ['a'], passed: false }), true)).toBe(3);
  });

  it('L3 无 drill 时默认回 L3', () => {
    expect(nextLevel(session(3), false)).toBe(3);
  });
});
