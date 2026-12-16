import type { Question } from '../types/schema';
import type { GradeResult } from './grading';
import type { SessionState } from './session';
import { getDb, initStorage, _storageTx } from './storage';
import { makeId } from './session';

export type EventMode = 'blind' | 'context' | 'targeted' | 'review';

export interface RecordContext {
  responseTimeMs: number;
  hintUsed: boolean;
  /** 提交前的答题阶段（状态机可能已推进） */
  phase: SessionState['phase'];
  level: 1 | 2 | 3;
  /** 提交前的 L3 词 / 题目目标词（状态机可能已推进） */
  drillWordId?: string;
  attemptCount?: number;
  /** 提交前该 qid 在本层队列中是第几次出现（两遍拼写的轨迹） */
  passNo?: number;
  /** 提交前是否为拼写 scaffold pass（第一遍看着拆词拼） */
  scaffolded?: boolean;
}

function modeForPhase(phase: SessionState['phase']): EventMode | null {
  if (phase === 'l1') return 'blind';
  if (phase === 'l2') return 'context';
  if (phase === 'l3') return 'targeted';
  return null;
}

/**
 * 判分 + 落库 + 会话整存，同一事务。
 * 答完一题后状态机可能已推进（queueIndex/phase 变化），
 * 所以 phase/level/drillWordId 必须由调用方在提交前捕获并传入。
 */
export async function recordResponse(
  state: SessionState,
  question: Question,
  result: GradeResult,
  ctx: RecordContext,
): Promise<void> {
  await initStorage();
  const db = await getDb();

  const wordId =
    ctx.drillWordId ??
    (question.type === 'cloze' ? question.correctWordId : question.wordIds[0]) ??
    null;
  const mode = modeForPhase(ctx.phase);
  const rootId = question.rootIds[0] ?? state.rootId;

  // flags 编码两遍拼写轨迹：scaffold/blind + passN。
  // 判分 flags（fast-correct / hint-used）原样保留；
  // mode 列仍是答题模式的唯一权威口径。
  const flags = [
    ...result.flags,
    ctx.scaffolded ? 'scaffold' : 'blind',
    ctx.passNo ? `pass${ctx.passNo}` : null,
  ].filter((f): f is string => f !== null);

  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO response_events
         (id, session_id, question_id, word_id, root_id, type, grade, response,
          is_correct, response_time_ms, mode, level, hint_used, flags,
          confusion_word_id, attempt_count, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      makeId(),
      state.id,
      question.id,
      wordId,
      rootId,
      question.type,
      result.grade,
      result.response,
      result.isCorrect ? 1 : 0,
      ctx.responseTimeMs,
      mode,
      ctx.level,
      ctx.hintUsed ? 1 : 0,
      flags.join(','),
      result.confusionWordId ?? null,
      ctx.attemptCount ?? null,
      new Date().toISOString(),
    );
    await _storageTx.saveSessionTx(db, state);
  });
}

/**
 * 复习会话答题落库（D22 3b）：mode='review'（schema ResponseEvent 已预埋该值）。
 * 与 recordResponse 的区别：复习不是 SessionState 驱动，无 sessions 行可存——
 * 复习进度本身就是 review_cards 的到期状态（答完即离开到期队列，天然幂等续接）。
 * 故此路径只写 response_events，不触 saveSessionTx。
 * session_id 用当日合成号 review-YYYY-MM-DD（仅作事件分组，非 sessions 外键）。
 * flags 带 review-main / review-aux 角色标记，供 3c 的 optimize 筛选主测事件。
 */
export async function recordReviewResponse(input: {
  sessionId: string;
  question: Question;
  /** 目标词：cloze = correctWordId，mcq = wordIds[0] */
  wordId: string;
  rootId: string;
  result: GradeResult;
  responseTimeMs: number;
  hintUsed: boolean;
  role: 'main' | 'aux';
  /** 附加事件标记（如 review-zh2e：区分主测之外的考核环节） */
  extraFlags?: string[];
  /** 注入时钟（测试/复现用；缺省取当前时刻） */
  createdAt?: Date;
}): Promise<void> {
  await initStorage();
  const db = await getDb();
  const flags = [
    ...input.result.flags,
    ...(input.extraFlags ?? []),
    input.role === 'main' ? 'review-main' : 'review-aux',
  ];
  await db.runAsync(
    `INSERT INTO response_events
       (id, session_id, question_id, word_id, root_id, type, grade, response,
        is_correct, response_time_ms, mode, level, hint_used, flags,
        confusion_word_id, attempt_count, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    makeId(),
    input.sessionId,
    input.question.id,
    input.wordId,
    input.rootId,
    input.question.type,
    input.result.grade,
    input.result.response,
    input.result.isCorrect ? 1 : 0,
    input.responseTimeMs,
    'review',
    null,
    input.hintUsed ? 1 : 0,
    flags.join(','),
    input.result.confusionWordId ?? null,
    null,
    (input.createdAt ?? new Date()).toISOString(),
  );
}

export { modeForPhase };
