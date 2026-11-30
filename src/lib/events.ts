import type { Question } from '../types/schema';
import type { GradeResult } from './grading';
import type { SessionState } from './session';
import { getDb, initStorage, _storageTx } from './storage';
import { makeId } from './session';

export type EventMode = 'blind' | 'context' | 'targeted';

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

export { modeForPhase };
