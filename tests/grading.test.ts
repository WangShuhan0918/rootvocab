import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../data/questions.gen-nat-cog';
import { WORDS } from '../data/words.gen-nat-cog';
import {
  capForHint,
  collapseHasErrors,
  gradeQuestion,
  isFullyCorrect,
  normalizeSpell,
} from '../src/lib/grading';
import type { ClozeQuestion, MeaningMcq, SpellQuestion } from '../src/types/schema';

const mcq = QUESTIONS.find((q): q is MeaningMcq => q.type === 'meaning-mcq')!;
const spell = QUESTIONS.find((q): q is SpellQuestion => q.type === 'spell')!;
const clozeV = QUESTIONS.find(
  (q): q is ClozeQuestion => q.type === 'cloze' && q.id === 'cloze-2',
)!;

const wordPosById = Object.fromEntries(WORDS.map((w) => [w.id, w.pos]));

describe('meaning-mcq 判分', () => {
  it('正确且不快 → 1', () => {
    const r = gradeQuestion(mcq, mcq.correctIndex, { responseTimeMs: 1200, hintUsed: false });
    expect(r.grade).toBe(1);
    expect(r.isCorrect).toBe(true);
    expect(r.flags).toEqual([]);
  });

  it('正确但 <800ms → 0.5 + fast-correct', () => {
    const r = gradeQuestion(mcq, mcq.correctIndex, { responseTimeMs: 799, hintUsed: false });
    expect(r.grade).toBe(0.5);
    expect(r.flags).toContain('fast-correct');
  });

  it('800ms 边界 → 1（不触发 fast）', () => {
    const r = gradeQuestion(mcq, mcq.correctIndex, { responseTimeMs: 800, hintUsed: false });
    expect(r.grade).toBe(1);
    expect(r.flags).not.toContain('fast-correct');
  });

  it('答错 → 0 + confusionWordId 指向干扰词条', () => {
    const wrong = mcq.correctIndex === 0 ? 1 : 0;
    const r = gradeQuestion(mcq, wrong, { responseTimeMs: 1500, hintUsed: false });
    expect(r.grade).toBe(0);
    expect(r.isCorrect).toBe(false);
    expect(r.confusionWordId).toBe(mcq.optionWordIds[wrong]);
  });

  it('提示后即使正确也封顶 0.5', () => {
    const r = gradeQuestion(mcq, mcq.correctIndex, { responseTimeMs: 1500, hintUsed: true });
    expect(r.grade).toBe(0.5);
    expect(r.flags).toContain('hint-used');
  });
});

describe('spell 判分与归一化', () => {
  it('大小写/空格/连字符被忽略', () => {
    expect(normalizeSpell('  Congenital  ')).toBe('congenital');
    expect(normalizeSpell('pre-natal')).toBe('prenatal');
    expect(normalizeSpell('CO GEnital')).toBe('cogenital'); // 内部空格仅去空格，不重排
  });

  it('ph/f、k/c 不折叠', () => {
    expect(normalizeSpell('phone')).not.toBe(normalizeSpell('fone'));
    expect(normalizeSpell('cat')).not.toBe(normalizeSpell('kat'));
  });

  it('归一化命中 → 1', () => {
    const r = gradeQuestion(spell, '  CONGENITAL ', { responseTimeMs: 5000, hintUsed: false });
    expect(r.grade).toBe(1);
    expect(r.isCorrect).toBe(true);
  });

  it('未命中 → 0.25（非 0）', () => {
    const r = gradeQuestion(spell, 'wrongword', { responseTimeMs: 5000, hintUsed: false });
    expect(r.grade).toBe(0.25);
    expect(r.isCorrect).toBe(false);
  });
});

describe('cloze 判分', () => {
  const correctId = clozeV.correctWordId;
  const wrongPos = clozeV.options.find((id) => wordPosById[id] !== clozeV.requiredPos)!;
  // 真实题库里没有「同词性但语义错」的干扰项，构造最小夹具覆盖 0.25 分支
  const samePosCloze: ClozeQuestion = {
    ...clozeV,
    options: ['degenerate', 'denature'],
    correctWordId: 'degenerate',
  };

  it('正确 → 1', () => {
    const r = gradeQuestion(clozeV, correctId, { responseTimeMs: 2000, hintUsed: false, wordPosById });
    expect(r.grade).toBe(1);
  });

  it('同词性但语义错 → 0.25', () => {
    const r = gradeQuestion(samePosCloze, 'denature', { responseTimeMs: 2000, hintUsed: false, wordPosById });
    expect(r.grade).toBe(0.25);
    expect(r.confusionWordId).toBe('denature');
  });

  it('词性错 → 0', () => {
    const r = gradeQuestion(clozeV, wrongPos, { responseTimeMs: 2000, hintUsed: false, wordPosById });
    expect(r.grade).toBe(0);
  });
});

describe('hasErrors 折叠', () => {
  it('蒙对 0.5 触发 L3', () => {
    expect(collapseHasErrors([1, 0.5, 1])).toBe(true);
  });

  it('全 1 不触发', () => {
    expect(collapseHasErrors([1, 1, 1])).toBe(false);
  });

  it('对象形式 {grade} 同样生效', () => {
    expect(collapseHasErrors([{ grade: 1 }, { grade: 0.5 }])).toBe(true);
  });

  it('isFullyCorrect 要求全 1 且非空', () => {
    expect(isFullyCorrect([1, 1])).toBe(true);
    expect(isFullyCorrect([1, 0.5])).toBe(false);
    expect(isFullyCorrect([])).toBe(false);
  });

  it('capForHint 只压高分', () => {
    expect(capForHint(1, true)).toBe(0.5);
    expect(capForHint(0.5, true)).toBe(0.5);
    expect(capForHint(0.25, true)).toBe(0.25);
    expect(capForHint(1, false)).toBe(1);
  });
});
