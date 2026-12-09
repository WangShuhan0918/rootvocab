import type {
  AssessmentSession,
  Pos,
  Question,
  WordCard,
} from '../types/schema';
import { nextLevel } from '../types/schema';
import { getDataBundle, type DataBundle } from './data';
import {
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
  /** D18：L1 未过、待 L3 结束后补一轮语境训练的词；补练队列建成时清空（exactly-once） */
  pendingContextWordIds?: string[];
  /** D18/D20：当前 phase=l2 是否为语境补练（D20：队尾按本轮裁决回 L3 强化；pending 已空，L3 收口后不再二次补练） */
  remedialL2?: boolean;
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
  /** 尾段（第三遍拼写）起点；createSession 只对 slice(l1TailStart) 打乱 */
  l1TailStart: number;
  l2Queue: string[];
  l3QuestionIds: (wordId: string) => string[];
}

export interface CreateSessionOptions {
  includeL1b?: boolean;
  /** 用户自选起始层级；缺省 1（D11）。仅 createSession 消费，不落 SessionState */
  startLevel?: StartLevel;
  /** 专项复练的词子集（id）；缺省 = 该根全部词条。不落 SessionState——在途以 wordStatuses 键集还原 */
  wordIds?: string[];
  now?: string;
  id?: string;
}

/** 用户自选的起始层级（路由参数 → 领域值的载体；不进 SessionState） */
export type StartLevel = 1 | 2 | 3;

/**
 * 路由参数 → 领域值；非法/缺失回 undefined（createSession 默认 1）。
 * expo-router 对单段参数返回 string|string[]，这里两种都吃。
 */
export function parseStartLevel(value: unknown): StartLevel | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === '1' || raw === '2' || raw === '3') return Number(raw) as StartLevel;
  return undefined;
}

export function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * 组词构建：5 词条 / 5 mcq / 5 spell / 组内 cloze / 1 mm。
 * L1 队列（第三轮 D12）默认 21 槽：
 *   [mcq ×5 + mm ×1 + spell ×10（同词两遍相邻）] + 尾段 spell ×5（第三遍，全词各一次）
 * 尾段 buildGroup 内按 wordIds 顺序铺，打乱交给 createSession（同 id 可复现）。
 * includeL1b 硬默认 true；false 时 = [mcq, mm]，无尾（语义收窄为「是否含拼写层」）。
 */
export function buildGroup(
  rootId: string,
  options: { includeL1b?: boolean; wordIds?: string[] } = {},
  bundle: DataBundle = getDataBundle(),
): GroupDefinition {
  const includeL1b = options.includeL1b ?? true;
  const allWords = bundle.wordsByRoot.get(rootId) ?? [];
  const wanted = options.wordIds ? new Set(options.wordIds) : null;
  const words = wanted ? allWords.filter((w) => wanted.has(w.id)) : allWords;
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
   * 三遍拼写 = 同一 spell qid 在队列中占三个槽位。
   * 不拆成两条 question 记录：buildGroup 的 spellByWord Map 会覆盖，
   * 且污染 coverage「每词 ≥1 spell」的 .some() 口径。
   * occurrenceNo(state, qid) 由 levelQueue + queueIndex 推导第几遍，
   * 因此队列一旦持久化，断点恢复天然正确，SessionState 零改动。
   * 前两遍相邻（D7 不动）；尾段 = 全词 spell 各一次，与前两遍拉开队列内距离。
   */
  const l1Head = [
    ...mcqIds,
    ...(mmId ? [mmId] : []),
    ...(includeL1b ? spellIds.flatMap((id) => [id, id]) : []),
  ];
  const l1Tail = includeL1b ? [...spellIds] : [];
  const l1Queue = [...l1Head, ...l1Tail];
  const l1TailStart = l1Head.length; // 默认 16；无尾时 slice(l1TailStart) 为空，不打乱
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
    l1TailStart,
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

/** FNV-1a 32 位：字符串 → 种子（同 id → 同打乱顺序，随机 id → 每轮不同） */
function hashString(s: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** mulberry32：确定性 PRNG，种子 → [0,1) */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 只打乱 L1 尾段（第三遍拼写），头部（前两遍相邻对）不动。
 * Fisher-Yates + id 哈希种子：同 id 可复现（断点/测试确定性），
 * buildGroup 保持纯确定（尾按 wordIds 顺序），打乱唯一发生在 createSession。
 */
function seededShuffleTail(group: GroupDefinition, seed: string): string[] {
  const head = group.l1Queue.slice(0, group.l1TailStart);
  const tail = group.l1Queue.slice(group.l1TailStart);
  const rand = mulberry32(hashString(seed));
  for (let i = tail.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [tail[i], tail[j]] = [tail[j], tail[i]];
  }
  return [...head, ...tail];
}

/**
 * 起始层级兜底（D11）：请求的层在本组无题可用时降级到 1，
 * 不产空队列会话。D10 全覆盖下两者恒不触发，纯防御。
 */
function resolveStartLevel(requested: StartLevel, group: GroupDefinition): StartLevel {
  if (requested === 2 && group.l2Queue.length === 0) return 1;
  if (
    requested === 3 &&
    group.wordIds.every((id) => group.l3QuestionIds(id).length === 0)
  ) {
    return 1;
  }
  return requested;
}

/**
 * 建会话（D11 直起层级三分支）。
 * startLevel 只在本函数消费：assessment.level 记录起点，
 * 后续流转仍由 nextLevel/hasErrors 驱动（L2 错 → L3 等）。
 * D6：在途恢复在 useSession 层优先，旧会话队列来自 state_json，不经本函数。
 */
export function createSession(
  rootId: string,
  options: CreateSessionOptions = {},
  bundle: DataBundle = getDataBundle(),
): SessionState {
  const includeL1b = options.includeL1b ?? true;
  const group = buildGroup(rootId, { includeL1b, wordIds: options.wordIds }, bundle);
  if (group.wordIds.length === 0) {
    throw new Error(`词根 ${rootId} 没有可用词条`);
  }

  // 先算 now/id：id 用作尾段打乱种子（同 id → 同顺序）
  const now = options.now ?? new Date().toISOString();
  const id = options.id ?? makeId();
  const startLevel = resolveStartLevel(options.startLevel ?? 1, group);

  const base = {
    id,
    rootId,
    includeL1b,
    startedAt: now,
    // 直起 L2/L3 无 L1 失败 → 补练集合恒空（D18）
    pendingContextWordIds: [] as string[],
    remedialL2: false,
    assessment: {
      id,
      rootIds: [rootId],
      level: startLevel,
      startedAt: now,
      finishedAt: null,
    } satisfies AssessmentSession,
  };

  // L1 直起：全 pending，尾段按 id 种子打乱 → 21 槽
  if (startLevel === 1) {
    const wordStatuses: Record<string, WordStatus> = {};
    for (const wordId of group.wordIds) wordStatuses[wordId] = 'pending';
    return {
      ...base,
      phase: 'l1',
      levelQueue: seededShuffleTail(group, id),
      queueIndex: 0,
      currentGrades: [],
      wordStatuses,
      wrongWords: [],
      l3Queue: [],
      drills: {},
    };
  }

  // L2 直起：5 槽 cloze；无 cloze 的词标 skipped（防御，D10 下不触发）
  if (startLevel === 2) {
    const wordStatuses: Record<string, WordStatus> = {};
    const clozeWordIdSet = new Set(group.clozeWordIds);
    for (const wordId of group.wordIds) {
      wordStatuses[wordId] = clozeWordIdSet.has(wordId) ? 'pending' : 'skipped';
    }
    return {
      ...base,
      phase: 'l2',
      levelQueue: [...group.l2Queue],
      queueIndex: 0,
      currentGrades: [],
      wordStatuses,
      wrongWords: [],
      l3Queue: [],
      drills: {},
    };
  }

  // L3 直起：自评全弱 → wrongWords = 全词（可组 [mcq,spell,spell] 的词），
  // 立即开首个 drill；resolveStartLevel 保证 l3Queue[0] 必有定义。
  const l3Queue = group.wordIds.filter((w) => group.l3QuestionIds(w).length > 0);
  const wordStatuses: Record<string, WordStatus> = {};
  for (const wordId of group.wordIds) wordStatuses[wordId] = 'pending';
  return startDrill(
    {
      ...base,
      phase: 'l3',
      levelQueue: [],
      queueIndex: 0,
      currentGrades: [],
      wordStatuses,
      wrongWords: [...l3Queue],
      l3Queue,
      drills: {},
    },
    l3Queue[0],
    group,
  );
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
  const group = buildGroup(state.rootId, { includeL1b: state.includeL1b, wordIds: Object.keys(state.wordStatuses) }, bundle);
  const base = cloneBase(state);
  const l1ByWord = l1GradesByWord(state, group, bundle);

  // 词级口径（D15 裁决）：某词的全部 L1 成绩 = 1 才算过关
  const isL1Clean = (id: string): boolean => {
    const grades = l1ByWord[id] ?? [];
    return grades.length > 0 && grades.every((g) => g === 1);
  };
  const wrongWords = group.wordIds.filter((id) => !isL1Clean(id));

  // D1：mm 答错但无词级错误（mm 的 wordIds 为空，不进 l1ByWord）→ 组内首词代表根进 L3
  const mmIndex = group.mmId ? state.levelQueue.indexOf(group.mmId) : -1;
  const mmFailed = mmIndex >= 0 && (state.currentGrades[mmIndex] ?? 1) < 1;
  if (mmFailed && wrongWords.length === 0 && group.wordIds.length > 0) {
    wrongWords.push(group.wordIds[0]);
  }

  // 词级路由（D15 裁决）：L1 全对的词 → L2 语境；错词 → L3 强化。
  // 不再组级耦合：一组内会的词照常做语境，错的词留给 L3。
  const cleanClozeSet = new Set(
    group.wordIds.filter((id) => isL1Clean(id) && group.clozeWordIds.includes(id)),
  );
  const l2Queue = group.l2Queue.filter((qid) => {
    const q = bundle.questionById.get(qid);
    return !!q && q.type === 'cloze' && cleanClozeSet.has(q.correctWordId);
  });

  const wordStatuses = { ...state.wordStatuses };
  for (const w of group.words) {
    if (wrongWords.includes(w.id)) wordStatuses[w.id] = 'pending';
    else if (!group.clozeWordIds.includes(w.id)) wordStatuses[w.id] = 'skipped';
    else wordStatuses[w.id] = 'pending'; // 进 L2，等语境裁决
  }

  if (l2Queue.length > 0) {
    return {
      ...base,
      assessment: { ...state.assessment, level: 2 },
      phase: 'l2',
      levelQueue: l2Queue,
      queueIndex: 0,
      currentGrades: [],
      wordStatuses,
      wrongWords: [...wrongWords], // 持久化 L1 错词，L2 后并入 L3
      l3Queue: [],
      pendingContextWordIds: [...wrongWords], // D18：L1 错词等 L3 结束后补语境
    };
  }

  if (wrongWords.length > 0) {
    return startDrill(
      {
        ...base,
        assessment: { ...state.assessment, level: 3 },
        phase: 'l3',
        wrongWords,
        l3Queue: [...wrongWords],
        pendingContextWordIds: [...wrongWords], // D18：L1 错词等 L3 结束后补语境
        wordStatuses,
        levelQueue: [],
        queueIndex: 0,
        currentGrades: [],
      },
      wrongWords[0],
      group,
    );
  }

  return finish({ ...base, wordStatuses });
}

function advanceFromL2(state: SessionState, bundle: DataBundle): SessionState {
  const group = buildGroup(state.rootId, { includeL1b: state.includeL1b, wordIds: Object.keys(state.wordStatuses) }, bundle);
  const base = cloneBase(state);
  const l2ByWord = l2GradesByWord(state, bundle);
  const wordStatuses = { ...state.wordStatuses };

  // D20（用户 2026-12-05 指定「L2 没做对 → L3 强化」，覆盖 D18「补练不回 L3」）：
  // 补练相只裁决本轮补练队列覆盖的词（l2GradesByWord 依已持久化 levelQueue 收分）——
  // 答错词置 pending 并回 L3；答对词维持原状态（drilled / hard 不降级为 clean）；
  // 历史 wrongWords 不重算（前序 L3 已消化）。防循环：补练队列建成时 pendingContextWordIds
  // 已清空且本分支不回填 → L3 收口时 finishOrEnterRemedialL2 见空即 summary，
  // L2↔L3 不会无限循环。
  if (state.remedialL2) {
    const wrongSet = new Set<string>();
    for (const w of group.words) {
      if (!Object.hasOwn(l2ByWord, w.id)) continue; // 本轮补练队列未覆盖 → 维持原状
      if (l2ByWord[w.id] !== 1) {
        wordStatuses[w.id] = 'pending';
        wrongSet.add(w.id);
      }
    }
    const wrongWords = group.wordIds.filter((id) => wrongSet.has(id));
    if (wrongWords.length === 0) return finish({ ...base, wordStatuses });
    return startDrill(
      {
        ...base,
        assessment: { ...state.assessment, level: 3 },
        phase: 'l3',
        wrongWords,
        l3Queue: [...wrongWords],
        wordStatuses,
        levelQueue: [],
        queueIndex: 0,
        currentGrades: [],
      },
      wrongWords[0],
      group,
    );
  }

  // 词级耦合（D15 裁决）：L1 错词 ∪ L2 错词 → L3；语境过关的词 clean。
  const wrongSet = new Set(state.wrongWords.filter((id) => group.wordIds.includes(id)));
  for (const w of group.words) {
    if (!group.clozeWordIds.includes(w.id)) {
      wordStatuses[w.id] = 'skipped';
      continue;
    }
    if (l2ByWord[w.id] === 1) {
      wordStatuses[w.id] = 'clean';
    } else if (!Object.hasOwn(l2ByWord, w.id)) {
      // D6：本 L2 队列未覆盖该词（旧在途短队列）→ 维持原状，不误判进 L3；
      // L1 错词同样不在队列，但已在 wrongSet，会照常走 L3。
    } else {
      // 语境答错 → 进 L3
      wordStatuses[w.id] = 'pending';
      wrongSet.add(w.id);
    }
  }

  const wrongWords = group.wordIds.filter((id) => wrongSet.has(id));
  if (wrongWords.length === 0) {
    return finish({ ...base, wordStatuses });
  }
  return startDrill(
    {
      ...base,
      assessment: { ...state.assessment, level: 3 },
      phase: 'l3',
      wrongWords,
      l3Queue: [...wrongWords],
      wordStatuses,
      levelQueue: [],
      queueIndex: 0,
      currentGrades: [],
    },
    wrongWords[0],
    group,
  );
}

function advanceFromL3(state: SessionState, bundle: DataBundle): SessionState {
  const group = buildGroup(state.rootId, { includeL1b: state.includeL1b, wordIds: Object.keys(state.wordStatuses) }, bundle);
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
      return finishOrEnterRemedialL2({ ...base, l3Queue: [] }, group, bundle);
    }
    return startDrill({ ...base, l3Queue: remainingQueue }, remainingQueue[0], group);
  }

  // hasErrors=true → 3（重试）
  nextLevel(assessment, true);

  if (attemptCount >= 3) {
    wordStatuses[wordId] = 'hard';
    if (remainingQueue.length === 0) {
      return finishOrEnterRemedialL2({ ...base, l3Queue: [] }, group, bundle);
    }
    return startDrill({ ...base, l3Queue: remainingQueue }, remainingQueue[0], group);
  }

  // 重轮复用同 3 题（默认裁决 4）
  wordStatuses[wordId] = 'pending';
  const retryQueue = [wordId, ...remainingQueue];
  return startDrill({ ...base, l3Queue: retryQueue }, wordId, group);
}

/**
 * L3 阶段收口（D18）：L1 未过且有 cloze 的词补一轮 L2 语境。
 * 队列按 group.l2Queue（词表序铺 cloze）过滤 → stable ledger order；
 * 建队即清空 pendingContextWordIds → exactly-once，恢复中的补练会话不会二次触发；
 * 无补练词（pending 空 / 全无 cloze）则照常直接 summary。
 */
function finishOrEnterRemedialL2(
  state: SessionState,
  group: GroupDefinition,
  bundle: DataBundle,
): SessionState {
  const pendingSet = new Set(
    (state.pendingContextWordIds ?? []).filter((id) => group.wordIds.includes(id)),
  );
  if (pendingSet.size === 0) return finish(state);

  const levelQueue = group.l2Queue.filter((qid) => {
    const q = bundle.questionById.get(qid);
    return !!q && q.type === 'cloze' && pendingSet.has(q.correctWordId);
  });
  if (levelQueue.length === 0) return finish(state);

  return {
    ...state,
    assessment: { ...state.assessment, level: 2 },
    phase: 'l2',
    levelQueue,
    queueIndex: 0,
    currentGrades: [],
    currentDrillWordId: undefined,
    l3Queue: [],
    pendingContextWordIds: [],
    remedialL2: true,
  };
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
    pendingContextWordIds: [],
    remedialL2: false,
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
  // 旧会话可能是单遍 10 槽 / 两遍 16 槽，新 group 已是 21 槽，
  // 若按新队列索引会错位读分。新会话两者恒等，故行为不变。
  // 按 queue 顺序 push、不按 qid 去重：qid 重复是三遍拼写的机制点。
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
  bundle: DataBundle,
): Record<string, Grade> {
  const result: Record<string, Grade> = {};
  // D6 同款：按 state.levelQueue（已持久化的实际队列）而非 group.l2Queue 收分——
  // cloze 覆盖从 2 词补到 5 词后，旧在途 L2 会话仍是 2 槽队列，
  // 若按新队列索引会把新词读成 currentGrades 缺位 → 误判 0 分进 L3。
  state.levelQueue.forEach((qid, index) => {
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
    pendingContextWordIds: Array.isArray(raw.pendingContextWordIds)
      ? raw.pendingContextWordIds.filter((x): x is string => typeof x === 'string')
      : [],
    remedialL2: raw.remedialL2 === true,
    drills,
    startedAt: typeof raw.startedAt === 'string' ? raw.startedAt : new Date().toISOString(),
    finishedAt: typeof raw.finishedAt === 'string' ? raw.finishedAt : undefined,
  };
}
