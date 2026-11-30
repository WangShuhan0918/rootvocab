import type {
  AssessmentSession,
  Pos,
  Question,
  WordCard,
} from '../types/schema';
import { nextLevel } from '../types/schema';
import { getDataBundle, type DataBundle } from './data';
import {
  collapseHasErrors,
  gradeQuestion,
  isFullyCorrect,
  type Grade,
  type GradeContext,
  type GradeResult,
} from './grading';

export type WordStatus = 'pending' | 'clean' | 'skipped' | 'drilled' | 'hard';

export interface DrillProgress {
  questionIds: string[];
  attemptCount: number;
  passed: boolean;
}

/** 可 JSON 整存的会话状态（不含词条/题目全文，恢复时由 bundle 重建） */
export interface SessionState {
  id: string;
  rootId: string;
  includeL1b: boolean;
  assessment: AssessmentSession;
  phase: 'l1' | 'l2' | 'l3' | 'summary';
  levelQueue: string[];
  queueIndex: number;
  currentGrades: Grade[];
  wordStatuses: Record<string, WordStatus>;
  wrongWords: string[];
  l3Queue: string[];
  currentDrillWordId?: string;
  drills: Record<string, DrillProgress>;
  startedAt: string;
  finishedAt?: string;
}

export interface GroupDefinition {
  rootId: string;
  words: WordCard[];
  wordIds: string[];
  mcqIds: string[];
  spellIds: string[];
  clozeIds: string[];
  clozeWordIds: string[];
  mmId: string;
  l1Queue: string[];
  l2Queue: string[];
  l3QuestionIds: (wordId: string) => string[];
}

export interface CreateSessionOptions {
  includeL1b?: boolean;
  now?: string;
  id?: string;
}

export function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * 组词构建：5 词条 / 5 mcq / 5 spell / 组内 cloze / 1 mm。
 * L1 队列（第二轮迭代）默认 16 槽：
 *   mcq ×5 + mm ×1（仅 1 次）+ spell ×10（每词两遍）
 * includeL1b 硬默认 true；false 时 = [mcq, mm]（语义收窄为「是否含拼写层」）。
 */
export function buildGroup(
  rootId: string,
  options: { includeL1b?: boolean } = {},
  bundle: DataBundle = getDataBundle(),
): GroupDefinition {
  const includeL1b = options.includeL1b ?? true;
  const words = bundle.wordsByRoot.get(rootId) ?? [];
  const wordIds = words.map((w) => w.id);
  const wordIdSet = new Set(wordIds);

  const mcqByWord = new Map<string, string>();
  const spellByWord = new Map<string, string>();
  for (const q of bundle.questions) {
    const target = q.wordIds[0];
    if (!target || !wordIdSet.has(target)) continue;
    if (q.type === 'meaning-mcq') mcqByWord.set(target, q.id);
    if (q.type === 'spell') spellByWord.set(target, q.id);
  }

  const mcqIds = words.map((w) => mcqByWord.get(w.id)).filter((id): id is string => !!id);
  const spellIds = words.map((w) => spellByWord.get(w.id)).filter((id): id is string => !!id);

  const clozeIds: string[] = [];
  const clozeWordIds: string[] = [];
  for (const w of words) {
    const clozes = bundle.clozeByWord.get(w.id) ?? [];
    if (clozes.length > 0) {
      clozeWordIds.push(w.id);
      for (const c of clozes) clozeIds.push(c.id);
    }
  }

  const mm = bundle.questions.find(
    (q) => q.type === 'morpheme-match' && q.rootIds.includes(rootId),
  );
  const mmId = mm?.id ?? '';

  /**
   * 两遍拼写 = 同一 spell qid 在队列中占两个槽位。
   * 不拆成两条 question 记录：buildGroup 的 spellByWord Map 会覆盖，
   * 且污染 coverage「每词 ≥1 spell」的 .some() 口径。
   * occurrenceNo(state, qid) 由 levelQueue + queueIndex 推导第几遍，
   * 因此队列一旦持久化，断点恢复天然正确，SessionState 零改动。
   */
  const l1Queue = [
    ...mcqIds,
    ...(mmId ? [mmId] : []),
    ...(includeL1b ? spellIds.flatMap((id) => [id, id]) : []),
  ];
  const l2Queue = [...clozeIds];

  return {
    rootId,
    words,
    wordIds,
    mcqIds,
    spellIds,
    clozeIds,
    clozeWordIds,
    mmId,
    l1Queue,
    l2Queue,
    // D3：L3 统一 [mcq, spell, spell]，mm 永不进 L3；长度 ≤3 保住 MiniDrill 协议
    l3QuestionIds: (wordId: string) =>
      [
        mcqByWord.get(wordId) ?? '',
        spellByWord.get(wordId) ?? '',
        spellByWord.get(wordId) ?? '',
      ].filter((id): id is string => id.length > 0),
  };
}

export function createSession(
  rootId: string,
  options: CreateSessionOptions = {},
  bundle: DataBundle = getDataBundle(),
): SessionState {
  const includeL1b = options.includeL1b ?? true;
  const group = buildGroup(rootId, { includeL1b }, bundle);
  if (group.wordIds.length === 0) {
    throw new Error(`词根 ${rootId} 没有可用词条`);
  }

  const now = options.now ?? new Date().toISOString();
  const id = options.id ?? makeId();
  const assessment: AssessmentSession = {
    id,
    rootIds: [rootId],
    level: 1,
    startedAt: now,
    finishedAt: null,
  };

  const wordStatuses: Record<string, WordStatus> = {};
  for (const wordId of group.wordIds) wordStatuses[wordId] = 'pending';

  return {
    id,
    rootId,
    includeL1b,
    assessment,
    phase: 'l1',
    levelQueue: group.l1Queue,
    queueIndex: 0,
    currentGrades: [],
    wordStatuses,
    wrongWords: [],
    l3Queue: [],
    drills: {},
    startedAt: now,
  };
}

export function getCurrentQuestion(
  state: SessionState,
  bundle: DataBundle = getDataBundle(),
): Question | null {
  if (state.phase === 'summary') return null;
  const qid = state.levelQueue[state.queueIndex];
  if (!qid) return null;
  return bundle.questionById.get(qid) ?? null;
}

/**
 * 本题在当前层队列中是第几次出现（1 起）。
 * 纯函数，由已持久化的 levelQueue + queueIndex 推导 →
 * 断点恢复天然正确，SessionState 零改动（qid 重复进队列是唯一机制点）。
 */
export function occurrenceNo(state: SessionState, qid: string): number {
  return state.levelQueue.slice(0, state.queueIndex).filter((id) => id === qid).length + 1;
}

/** 拼写第一遍 = 看着拆词拼（scaffold pass）；第二遍及以后 = 盲拼 */
export function isScaffoldPass(state: SessionState, q: Question): boolean {
  return q.type === 'spell' && occurrenceNo(state, q.id) === 1;
}

export function buildWordPosMap(bundle: DataBundle = getDataBundle()): Record<string, Pos> {
  const map: Record<string, Pos> = {};
  for (const w of bundle.words) map[w.id] = w.pos;
  return map;
}

export interface SubmitAnswerResult {
  state: SessionState;
  gradeResult: GradeResult;
  question: Question;
}

/**
 * 提交答案：判分 → 更新队列/错词 → 队尾自动驱动状态机。
 * 关键：L3 分支必须先写 drill.passed 再调 nextLevel（schema.ts:575）。
 */
export function submitAnswer(
  state: SessionState,
  question: Question,
  input: string | number,
  ctx: GradeContext,
  bundle: DataBundle = getDataBundle(),
): SubmitAnswerResult {
  const gradeCtx: GradeContext = ctx.wordPosById
    ? ctx
    : { ...ctx, wordPosById: buildWordPosMap(bundle) };
  const gradeResult = gradeQuestion(question, input, gradeCtx);

  const next: SessionState = {
    ...state,
    currentGrades: [...state.currentGrades, gradeResult.grade],
    queueIndex: state.queueIndex + 1,
    wordStatuses: { ...state.wordStatuses },
    wrongWords: [...state.wrongWords],
    drills: { ...state.drills },
  };

  const targetWordId =
    question.type === 'cloze' ? question.correctWordId : question.wordIds[0];
  if (gradeResult.grade < 1 && targetWordId && !next.wrongWords.includes(targetWordId)) {
    next.wrongWords.push(targetWordId);
  }

  let finalState = next;
  if (next.queueIndex >= next.levelQueue.length) {
    finalState = advanceAfterLevel(next, bundle);
  }

  return { state: finalState, gradeResult, question };
}

export function advanceAfterLevel(
  state: SessionState,
  bundle: DataBundle = getDataBundle(),
): SessionState {
  switch (state.phase) {
    case 'l1':
      return advanceFromL1(state, bundle);
    case 'l2':
      return advanceFromL2(state, bundle);
    case 'l3':
      return advanceFromL3(state, bundle);
    case 'summary':
      return state;
  }
}

function cloneBase(state: SessionState): SessionState {
  return {
    ...state,
    wordStatuses: { ...state.wordStatuses },
    wrongWords: [...state.wrongWords],
    drills: { ...state.drills },
  };
}

function advanceFromL1(state: SessionState, bundle: DataBundle): SessionState {
  const group = buildGroup(state.rootId, { includeL1b: state.includeL1b }, bundle);
  const hasErrors = collapseHasErrors(state.currentGrades);
  const next = nextLevel(state.assessment, hasErrors);
  const base = cloneBase(state);
  const l1ByWord = l1GradesByWord(state, group, bundle);

  if (next === 2) {
    const wordStatuses = { ...state.wordStatuses };
    for (const w of group.words) {
      const grades = l1ByWord[w.id] ?? [];
      const allClean = grades.length > 0 && grades.every((g) => g === 1);
      if (allClean && !group.clozeWordIds.includes(w.id)) {
        wordStatuses[w.id] = 'skipped';
      }
    }

    // 组级 0 cloze → 整层跳过（默认裁决 3）
    if (group.l2Queue.length === 0) {
      for (const w of group.words) wordStatuses[w.id] = 'skipped';
      return finish({
        ...base,
        wordStatuses,
        phase: 'l2',
        levelQueue: [],
        queueIndex: 0,
        currentGrades: [],
      });
    }

    return {
      ...base,
      assessment: { ...state.assessment, level: 2 },
      phase: 'l2',
      levelQueue: group.l2Queue,
      queueIndex: 0,
      currentGrades: [],
      wordStatuses,
    };
  }

  if (next === 3) {
    const wrongWords = group.wordIds.filter(
      (id) => (l1ByWord[id] ?? []).some((g) => g < 1),
    );

    // D1：morpheme-match 答错但词级 grades 全 1（mm 的 wordIds 为空，
    // 不会进入 l1ByWord）→ 直接 finish 会漏掉根义错误的强化。
    // fallback 送组内首词进 L3，其 status 随下方循环显式置 pending。
    if (hasErrors && wrongWords.length === 0 && group.wordIds.length > 0) {
      wrongWords.push(group.wordIds[0]);
    }

    const wordStatuses = { ...state.wordStatuses };
    for (const w of group.words) {
      if (wrongWords.includes(w.id)) {
        wordStatuses[w.id] = 'pending';
      } else if (!group.clozeWordIds.includes(w.id)) {
        wordStatuses[w.id] = 'skipped';
      } else {
        // L2 被组级 L1 错误跳过；L1 全对的词直接记 clean
        wordStatuses[w.id] = 'clean';
      }
    }

    const l3Queue = [...wrongWords];
    if (l3Queue.length === 0) {
      return finish({
        ...base,
        wordStatuses,
        phase: 'l3',
        levelQueue: [],
        queueIndex: 0,
        currentGrades: [],
      });
    }

    return startDrill(
      {
        ...base,
        assessment: { ...state.assessment, level: 3 },
        phase: 'l3',
        wrongWords,
        l3Queue,
        wordStatuses,
        levelQueue: [],
        queueIndex: 0,
        currentGrades: [],
      },
      l3Queue[0],
      group,
    );
  }

  return finish(base);
}

function advanceFromL2(state: SessionState, bundle: DataBundle): SessionState {
  const group = buildGroup(state.rootId, { includeL1b: state.includeL1b }, bundle);
  const hasErrors = collapseHasErrors(state.currentGrades);
  const next = nextLevel(state.assessment, hasErrors);
  const base = cloneBase(state);
  const l2ByWord = l2GradesByWord(state, group, bundle);
  const wordStatuses = { ...state.wordStatuses };

  for (const w of group.words) {
    if (!group.clozeWordIds.includes(w.id)) {
      wordStatuses[w.id] = 'skipped';
      continue;
    }
    wordStatuses[w.id] = l2ByWord[w.id] === 1 ? 'clean' : 'pending';
  }

  if (next === 'done') {
    return finish({ ...base, wordStatuses });
  }

  if (next === 3) {
    const wrongWords = group.wordIds.filter(
      (id) => group.clozeWordIds.includes(id) && (l2ByWord[id] ?? 1) < 1,
    );
    const l3Queue = [...wrongWords];
    if (l3Queue.length === 0) {
      return finish({ ...base, wordStatuses });
    }
    return startDrill(
      {
        ...base,
        assessment: { ...state.assessment, level: 3 },
        phase: 'l3',
        wrongWords,
        l3Queue,
        wordStatuses,
        levelQueue: [],
        queueIndex: 0,
        currentGrades: [],
      },
      l3Queue[0],
      group,
    );
  }

  return finish({ ...base, wordStatuses });
}

function advanceFromL3(state: SessionState, bundle: DataBundle): SessionState {
  const group = buildGroup(state.rootId, { includeL1b: state.includeL1b }, bundle);
  const wordId = state.currentDrillWordId;
  if (!wordId) return finish(state);

  const drill = state.drills[wordId];
  if (!drill) return finish(state);

  const passed =
    state.currentGrades.length === drill.questionIds.length &&
    isFullyCorrect(state.currentGrades);
  const attemptCount = drill.attemptCount + 1;
  const newDrill: DrillProgress = { ...drill, attemptCount, passed };
  const drills = { ...state.drills, [wordId]: newDrill };
  const wordStatuses = { ...state.wordStatuses };
  const remainingQueue = state.l3Queue.filter((id) => id !== wordId);

  // 先写 drill.passed，再调 nextLevel（协议硬要求）
  const assessment: AssessmentSession = {
    ...state.assessment,
    level: 3,
    drill: { wordId, questionIds: drill.questionIds, passed },
  };

  const base: SessionState = {
    ...state,
    assessment,
    drills,
    wordStatuses,
    currentDrillWordId: undefined,
    levelQueue: [],
    queueIndex: 0,
    currentGrades: [],
  };

  if (passed) {
    wordStatuses[wordId] = 'drilled';
    // hasErrors=false + drill.passed=true → 'done'；若还有词则继续 L3
    nextLevel(assessment, false);
    if (remainingQueue.length === 0) {
      return finish({ ...base, l3Queue: [] });
    }
    return startDrill({ ...base, l3Queue: remainingQueue }, remainingQueue[0], group);
  }

  // hasErrors=true → 3（重试）
  nextLevel(assessment, true);

  if (attemptCount >= 3) {
    wordStatuses[wordId] = 'hard';
    if (remainingQueue.length === 0) {
      return finish({ ...base, l3Queue: [] });
    }
    return startDrill({ ...base, l3Queue: remainingQueue }, remainingQueue[0], group);
  }

  // 重轮复用同 3 题（默认裁决 4）
  wordStatuses[wordId] = 'pending';
  const retryQueue = [wordId, ...remainingQueue];
  return startDrill({ ...base, l3Queue: retryQueue }, wordId, group);
}

function startDrill(
  state: SessionState,
  wordId: string,
  group: GroupDefinition,
): SessionState {
  const existing = state.drills[wordId];
  const questionIds = existing?.questionIds ?? group.l3QuestionIds(wordId);
  const drill: DrillProgress = existing ?? {
    questionIds,
    attemptCount: 0,
    passed: false,
  };
  const wordStatuses = { ...state.wordStatuses };
  if (wordStatuses[wordId] === undefined || wordStatuses[wordId] === 'clean') {
    wordStatuses[wordId] = 'pending';
  }

  return {
    ...state,
    assessment: {
      ...state.assessment,
      level: 3,
      drill: { wordId, questionIds: drill.questionIds, passed: false },
    },
    phase: 'l3',
    currentDrillWordId: wordId,
    drills: { ...state.drills, [wordId]: drill },
    wordStatuses,
    levelQueue: drill.questionIds,
    queueIndex: 0,
    currentGrades: [],
  };
}

function finish(state: SessionState, now = new Date().toISOString()): SessionState {
  return {
    ...state,
    phase: 'summary',
    finishedAt: now,
    assessment: { ...state.assessment, finishedAt: now },
    levelQueue: [],
    queueIndex: 0,
    currentGrades: [],
    currentDrillWordId: undefined,
  };
}

function l1GradesByWord(
  state: SessionState,
  group: GroupDefinition,
  bundle: DataBundle,
): Record<string, Grade[]> {
  const result: Record<string, Grade[]> = {};
  for (const id of group.wordIds) result[id] = [];
  // D6：按 state.levelQueue（已持久化的实际队列）而非 group.l1Queue 收集——
  // 旧会话仍是单遍 10 槽，新 group 已是 16 槽，若按新队列索引会错位读分。
  // 新会话两者恒等（createSession 直接拷贝 group.l1Queue），故行为不变。
  // 按 queue 顺序 push、不按 qid 去重：qid 重复是两遍拼写的机制点。
  state.levelQueue.forEach((qid, index) => {
    const q = bundle.questionById.get(qid);
    if (!q) return;
    const wordId = q.wordIds[0];
    if (!wordId || !result[wordId]) return;
    result[wordId].push(state.currentGrades[index] ?? 0);
  });
  return result;
}

function l2GradesByWord(
  state: SessionState,
  group: GroupDefinition,
  bundle: DataBundle,
): Record<string, Grade> {
  const result: Record<string, Grade> = {};
  group.l2Queue.forEach((qid, index) => {
    const q = bundle.questionById.get(qid);
    if (!q || q.type !== 'cloze') return;
    result[q.correctWordId] = state.currentGrades[index] ?? 0;
  });
  return result;
}

const GRADES: Grade[] = [0, 0.25, 0.5, 0.75, 1];

function isGrade(value: unknown): value is Grade {
  return typeof value === 'number' && GRADES.includes(value as Grade);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

const WORD_STATUSES: WordStatus[] = ['pending', 'clean', 'skipped', 'drilled', 'hard'];

function isWordStatus(value: unknown): value is WordStatus {
  return typeof value === 'string' && WORD_STATUSES.includes(value as WordStatus);
}

/** 从 SQLite state_json 恢复；字段缺失时给安全默认值 */
export function normalizeSessionState(raw: unknown): SessionState | null {
  if (!isRecord(raw)) return null;
  if (typeof raw.id !== 'string' || typeof raw.rootId !== 'string') return null;
  if (!isRecord(raw.assessment) || typeof raw.assessment.id !== 'string') return null;

  const phase = raw.phase;
  if (phase !== 'l1' && phase !== 'l2' && phase !== 'l3' && phase !== 'summary') {
    return null;
  }

  const assessment = raw.assessment as unknown as AssessmentSession;
  const wordStatuses: Record<string, WordStatus> = {};
  if (isRecord(raw.wordStatuses)) {
    for (const [k, v] of Object.entries(raw.wordStatuses)) {
      if (isWordStatus(v)) wordStatuses[k] = v;
    }
  }

  const drills: Record<string, DrillProgress> = {};
  if (isRecord(raw.drills)) {
    for (const [k, v] of Object.entries(raw.drills)) {
      if (!isRecord(v)) continue;
      const questionIds = Array.isArray(v.questionIds)
        ? v.questionIds.filter((x): x is string => typeof x === 'string')
        : [];
      drills[k] = {
        questionIds,
        attemptCount: typeof v.attemptCount === 'number' ? v.attemptCount : 0,
        passed: v.passed === true,
      };
    }
  }

  return {
    id: raw.id,
    rootId: raw.rootId,
    includeL1b: typeof raw.includeL1b === 'boolean' ? raw.includeL1b : true,
    assessment,
    phase,
    levelQueue: Array.isArray(raw.levelQueue)
      ? raw.levelQueue.filter((x): x is string => typeof x === 'string')
      : [],
    queueIndex: typeof raw.queueIndex === 'number' ? raw.queueIndex : 0,
    currentGrades: Array.isArray(raw.currentGrades)
      ? raw.currentGrades.filter(isGrade)
      : [],
    wordStatuses,
    wrongWords: Array.isArray(raw.wrongWords)
      ? raw.wrongWords.filter((x): x is string => typeof x === 'string')
      : [],
    l3Queue: Array.isArray(raw.l3Queue)
      ? raw.l3Queue.filter((x): x is string => typeof x === 'string')
      : [],
    currentDrillWordId:
      typeof raw.currentDrillWordId === 'string' ? raw.currentDrillWordId : undefined,
    drills,
    startedAt: typeof raw.startedAt === 'string' ? raw.startedAt : new Date().toISOString(),
    finishedAt: typeof raw.finishedAt === 'string' ? raw.finishedAt : undefined,
  };
}
