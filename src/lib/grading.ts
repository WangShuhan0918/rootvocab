import type { Pos, Question } from '../types/schema';

export type Grade = 0 | 0.25 | 0.5 | 0.75 | 1;

export interface GradeContext {
  responseTimeMs: number;
  hintUsed: boolean;
  /** cloze 判词性用；由调用方从 bundle 构建 */
  wordPosById?: Record<string, Pos>;
}

export interface GradeResult {
  grade: Grade;
  isCorrect: boolean;
  flags: string[];
  confusionWordId?: string;
  correctWordId?: string;
  /** 用户原始输入（mcq/mm 为索引字符串，spell 为原文，cloze 为词 id） */
  response: string;
}

/**
 * 拼写归一化：大小写、首尾空格、内部空格与连字符忽略；
 * 不折叠 ph/f、k/c 等音变（接受词表已显式声明）。
 */
export function normalizeSpell(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, '');
}

export function capForHint(grade: Grade, hintUsed: boolean): Grade {
  if (!hintUsed || grade <= 0.5) return grade;
  return 0.5;
}

function isGradeObject(g: Grade | { grade: Grade }): g is { grade: Grade } {
  return typeof g !== 'number';
}

/**
 * hasErrors 基准 = grade < 1（非 !isCorrect）：
 * 蒙对 0.5、提示后对 0.5 都算错，触发 L3 强化。
 */
export function collapseHasErrors(
  grades: Array<Grade | { grade: Grade }>,
): boolean {
  return grades.some((g) => (isGradeObject(g) ? g.grade : g) < 1);
}

export function isFullyCorrect(grades: Grade[]): boolean {
  return grades.length > 0 && grades.every((g) => g === 1);
}

function gradeChoice(
  q: Extract<Question, { type: 'meaning-mcq' | 'morpheme-match' }>,
  input: string | number,
  ctx: GradeContext,
): GradeResult {
  const response = typeof input === 'number' ? String(input) : input;
  const index = typeof input === 'number' ? input : Number.parseInt(input, 10);
  const valid = Number.isInteger(index) && index >= 0 && index < q.options.length;
  const isCorrect = valid && index === q.correctIndex;
  const flags: string[] = [];
  let raw: Grade = 0;

  if (isCorrect) {
    if (ctx.responseTimeMs < 800) {
      raw = 0.5;
      flags.push('fast-correct');
    } else {
      raw = 1;
    }
  }

  const grade = capForHint(raw, ctx.hintUsed);
  if (ctx.hintUsed) flags.push('hint-used');

  const confusionWordId =
    !isCorrect && q.type === 'meaning-mcq' && valid ? q.optionWordIds[index] : undefined;

  return {
    grade,
    isCorrect,
    flags,
    confusionWordId,
    correctWordId: q.wordIds[0],
    response,
  };
}

function gradeSpell(
  q: Extract<Question, { type: 'spell' }>,
  input: string | number,
  ctx: GradeContext,
): GradeResult {
  const response = typeof input === 'number' ? String(input) : input;
  const normalized = normalizeSpell(response);
  const accepted = q.accepted.map(normalizeSpell);
  const isCorrect = accepted.includes(normalized);
  const raw: Grade = isCorrect ? 1 : 0.25;
  const grade = capForHint(raw, ctx.hintUsed);
  const flags = ctx.hintUsed ? ['hint-used'] : [];

  return {
    grade,
    isCorrect,
    flags,
    correctWordId: q.wordIds[0],
    response,
  };
}

function gradeCloze(
  q: Extract<Question, { type: 'cloze' }>,
  input: string | number,
  ctx: GradeContext,
): GradeResult {
  const chosenId = typeof input === 'number' ? (q.options[input] ?? '') : input;
  const isCorrect = chosenId === q.correctWordId;
  let raw: Grade;

  if (isCorrect) {
    raw = 1;
  } else {
    const chosenPos = chosenId ? ctx.wordPosById?.[chosenId] : undefined;
    // 同词性但语义错 → 0.25；词性错 → 0
    raw = chosenPos && chosenPos === q.requiredPos ? 0.25 : 0;
  }

  const grade = capForHint(raw, ctx.hintUsed);
  const flags = ctx.hintUsed ? ['hint-used'] : [];

  return {
    grade,
    isCorrect,
    flags,
    confusionWordId: !isCorrect && chosenId ? chosenId : undefined,
    correctWordId: q.correctWordId,
    response: chosenId,
  };
}

/**
 * 判分纯函数（禁 import RN/expo-*，可单测）。
 */
export function gradeQuestion(
  q: Question,
  input: string | number,
  ctx: GradeContext,
): GradeResult {
  switch (q.type) {
    case 'meaning-mcq':
    case 'morpheme-match':
      return gradeChoice(q, input, ctx);
    case 'spell':
      return gradeSpell(q, input, ctx);
    case 'cloze':
      return gradeCloze(q, input, ctx);
  }
}
