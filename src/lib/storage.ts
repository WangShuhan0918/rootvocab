import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import type { Grade } from './grading';
import { normalizeSessionState, type SessionState } from './session';

const DB_NAME = 'rootvocab.db';

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  root_id TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('active','finished')),
  level INTEGER NOT NULL,
  phase TEXT NOT NULL,
  state_json TEXT NOT NULL,
  started_at TEXT NOT NULL,
  finished_at TEXT,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);

CREATE TABLE IF NOT EXISTS response_events (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  word_id TEXT,
  root_id TEXT,
  type TEXT,
  grade REAL NOT NULL,
  response TEXT,
  is_correct INTEGER NOT NULL,
  response_time_ms INTEGER NOT NULL,
  mode TEXT,
  level INTEGER,
  hint_used INTEGER NOT NULL DEFAULT 0,
  flags TEXT,
  confusion_word_id TEXT,
  attempt_count INTEGER,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_events_session ON response_events(session_id);
CREATE INDEX IF NOT EXISTS idx_events_created ON response_events(created_at);

CREATE TABLE IF NOT EXISTS meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

let dbPromise: Promise<SQLiteDatabase> | null = null;
let schemaReady: Promise<void> | null = null;

export function getDb(): Promise<SQLiteDatabase> {
  if (!dbPromise) dbPromise = openDatabaseAsync(DB_NAME);
  return dbPromise;
}

export async function initStorage(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const db = await getDb();
      await db.execAsync(SCHEMA_SQL);
    })();
  }
  return schemaReady;
}

function isFinished(state: SessionState): boolean {
  return state.phase === 'summary' && !!state.finishedAt;
}

/** 已学习词根登记键（meta 表）：JSON { rootId: 最近完成时间 }（D15） */
const COMPLETED_ROOTS_KEY = 'completed_roots';

/** 事务内读已学习表；meta 缺失/损坏一律返回空表（下次写入重建，不阻断落库） */
async function readCompletedRootsTx(db: SQLiteDatabase): Promise<Record<string, string>> {
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ?`,
    COMPLETED_ROOTS_KEY,
  );
  if (!row) return {};
  try {
    const parsed: unknown = JSON.parse(row.value);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, string>;
    }
  } catch {
    // 损坏即按空表处理
  }
  return {};
}

/** 事务内登记根已完成（幂等；再次完成覆盖为更新的时间戳） */
async function recordRootCompletedTx(
  db: SQLiteDatabase,
  rootId: string,
  completedAt: string,
): Promise<void> {
  const all = await readCompletedRootsTx(db);
  all[rootId] = completedAt;
  await db.runAsync(
    `INSERT INTO meta (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    COMPLETED_ROOTS_KEY,
    JSON.stringify(all),
  );
}

async function saveSessionTx(db: SQLiteDatabase, state: SessionState): Promise<void> {
  await db.runAsync(
    `INSERT INTO sessions
       (id, root_id, status, level, phase, state_json, started_at, finished_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       status = excluded.status,
       level = excluded.level,
       phase = excluded.phase,
       state_json = excluded.state_json,
       finished_at = excluded.finished_at,
       updated_at = excluded.updated_at`,
    state.id,
    state.rootId,
    isFinished(state) ? 'finished' : 'active',
    state.assessment.level,
    state.phase,
    JSON.stringify(state),
    state.startedAt,
    state.finishedAt ?? null,
    new Date().toISOString(),
  );
  // D15：到达总结页 = 该词根已学习（用户 2026-12-03 指定「完成的词根放最后」）。
  // 挂在会话整存的唯一收口处：正常完成（recordResponse/saveSession）与
  // 总结页重存都会登记；abort 路径（finishActiveSessions 直改 status、
  // 不带 phase=summary/finishedAt）天然不会被算作完成。
  if (isFinished(state) && state.finishedAt) {
    await recordRootCompletedTx(db, state.rootId, state.finishedAt);
  }
}

/** 整存会话（每答一题 upsert 一次，state < 5KB） */
export async function saveSession(state: SessionState): Promise<void> {
  await initStorage();
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await saveSessionTx(db, state);
  });
}

export async function finishActiveSessions(rootId?: string): Promise<void> {
  await initStorage();
  const db = await getDb();
  if (rootId) {
    await db.runAsync(`UPDATE sessions SET status = 'finished' WHERE status = 'active' AND root_id = ?`, rootId);
  } else {
    await db.runAsync(`UPDATE sessions SET status = 'finished' WHERE status = 'active'`);
  }
}

/** 取根组的进行中会话；无则 null */
export async function getActiveSession(rootId: string): Promise<SessionState | null> {
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<{ state_json: string }>(
    `SELECT state_json FROM sessions WHERE status = 'active' AND root_id = ? ORDER BY updated_at DESC LIMIT 1`,
    rootId,
  );
  if (!row) return null;
  try {
    return normalizeSessionState(JSON.parse(row.state_json));
  } catch {
    return null;
  }
}

/** 最近一次会话（不论状态，总结页用） */
export async function getLastSession(rootId: string): Promise<SessionState | null> {
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<{ state_json: string }>(
    `SELECT state_json FROM sessions WHERE root_id = ? ORDER BY updated_at DESC LIMIT 1`,
    rootId,
  );
  if (!row) return null;
  try {
    return normalizeSessionState(JSON.parse(row.state_json));
  } catch {
    return null;
  }
}

/** 任意进行中会话（首页「继续」用） */
export async function getAnyActiveSession(): Promise<SessionState | null> {
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<{ state_json: string }>(
    `SELECT state_json FROM sessions WHERE status = 'active' ORDER BY updated_at DESC LIMIT 1`,
  );
  if (!row) return null;
  try {
    return normalizeSessionState(JSON.parse(row.state_json));
  } catch {
    return null;
  }
}

/**
 * 已学习词根表：rootId → 最近完成时间（D15 首页已学习/未学习分区用）。
 * 无完成记录返回空表；初始化失败向上抛（由调用方决定是否降级浏览）。
 */
export async function getCompletedRoots(): Promise<Record<string, string>> {
  await initStorage();
  const db = await getDb();
  return readCompletedRootsTx(db);
}

export interface RecentEvent {
  id: string;
  sessionId: string;
  questionId: string;
  wordId: string | null;
  rootId: string | null;
  type: string | null;
  grade: Grade;
  response: string | null;
  isCorrect: boolean;
  responseTimeMs: number;
  mode: string | null;
  level: number | null;
  hintUsed: boolean;
  flags: string[];
  confusionWordId: string | null;
  attemptCount: number | null;
  createdAt: string;
}

const GRADE_VALUES = new Set([0, 0.25, 0.5, 0.75, 1]);

function toGrade(value: number): Grade {
  return (GRADE_VALUES.has(value) ? value : 0) as Grade;
}

export async function listRecentEvents(limit = 50): Promise<RecentEvent[]> {
  await initStorage();
  const db = await getDb();
  const rows = await db.getAllAsync<{
    id: string;
    session_id: string;
    question_id: string;
    word_id: string | null;
    root_id: string | null;
    type: string | null;
    grade: number;
    response: string | null;
    is_correct: number;
    response_time_ms: number;
    mode: string | null;
    level: number | null;
    hint_used: number;
    flags: string | null;
    confusion_word_id: string | null;
    attempt_count: number | null;
    created_at: string;
  }>(`SELECT * FROM response_events ORDER BY created_at DESC LIMIT ?`, limit);

  return rows.map((r) => ({
    id: r.id,
    sessionId: r.session_id,
    questionId: r.question_id,
    wordId: r.word_id,
    rootId: r.root_id,
    type: r.type,
    grade: toGrade(r.grade),
    response: r.response,
    isCorrect: r.is_correct === 1,
    responseTimeMs: r.response_time_ms,
    mode: r.mode,
    level: r.level,
    hintUsed: r.hint_used === 1,
    flags: r.flags ? r.flags.split(',').filter(Boolean) : [],
    confusionWordId: r.confusion_word_id,
    attemptCount: r.attempt_count,
    createdAt: r.created_at,
  }));
}

export async function clearAllData(): Promise<void> {
  await initStorage();
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM response_events');
    await db.runAsync('DELETE FROM sessions');
    await db.runAsync('DELETE FROM meta WHERE key = ?', COMPLETED_ROOTS_KEY);
  });
}

export interface StorageInternals {
  saveSessionTx: typeof saveSessionTx;
}

/** 仅供 events.ts 事务内复用 */
export const _storageTx = { saveSessionTx };
