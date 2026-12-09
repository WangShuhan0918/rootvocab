import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import type { Grade } from './grading';
import {
  cardToRow,
  DESIRED_RETENTION,
  isValidRetention,
  isValidWeights,
  seedCard,
  seedRatingForWordStatus,
  type FsrsRating,
  type FsrsRuntimeConfig,
  type RetentionStep,
  type ReviewCardRow,
} from './fsrs';
import { normalizeSessionState, type SessionState } from './session';
import { reviewCardMigrationSql, SCHEMA_SQL } from './storage-schema';

const DB_NAME = 'rootvocab.db';
/** OPFS 同文件只允许一个 sync access handle——多标签打开冲突的特征串 */
const HANDLE_CONFLICT = 'Access Handles cannot be created';

let dbPromise: Promise<SQLiteDatabase> | null = null;
let schemaReady: Promise<void> | null = null;

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

export function getDb(): Promise<SQLiteDatabase> {
  if (!dbPromise) dbPromise = openDatabaseAsync(DB_NAME);
  return dbPromise;
}

export async function initStorage(): Promise<void> {
  if (!schemaReady) {
    // 失败即释放缓存的 promise，下次调用可重试（迁移/建表失败不应被永久锁死）
    schemaReady = openWithRetry().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

/**
 * 建表+迁移，带「数据库被其他标签页占用」的退避重试。
 * OPFS 同一文件只允许一个 sync access handle：另一标签隐藏时释放、
 * 前台接管都发生在几百毫秒内，故短退避即可成功；始终失败则给可执行的中文指引。
 */
async function openWithRetry(): Promise<void> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < 4; attempt++) {
    if (attempt > 0) {
      await sleep(300 * 2 ** (attempt - 1));
      // 重置单例，让 worker 重新走 VFS 初始化（上次失败处已释放）
      dbPromise = null;
      schemaReady = null;
    }
    try {
      const db = await getDb();
      await db.execAsync(SCHEMA_SQL);
      await migrateReviewCards(db);
      return;
    } catch (e) {
      lastErr = e;
      const msg = e instanceof Error ? e.message : String(e);
      if (!msg.includes(HANDLE_CONFLICT)) throw e;
      // 彻底放手：关掉可能半开的连接（成功取到句柄后又失败的自锁场景），再丢弃单例
      if (dbPromise) {
        const db = await dbPromise.catch(() => null);
        await db?.closeAsync().catch(() => undefined);
      }
      dbPromise = null;
      schemaReady = null;
    }
  }
  const detail = lastErr instanceof Error ? lastErr.message : String(lastErr);
  throw new Error(
    `数据库正被另一个 RootVocab 标签页/窗口占用。请关闭其余页面后重试。（OPFS: ${detail}）`,
  );
}

/**
 * PWA 多标签共存（2026-12-09）：OPFS 同一数据库文件只允许一个 sync access handle。
 * 标签页隐藏 800ms 后释放连接交出句柄；重新可见时重置单例，下次查询重开。
 * 效果=前台标签永远可用、后台不占坑。SSR/Node 无 document，不注册监听。
 */
if (typeof document !== 'undefined') {
  let hideTimer: ReturnType<typeof setTimeout> | null = null;
  let released = false;

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      hideTimer = setTimeout(() => {
        hideTimer = null;
        void releaseDbInBackground().then(() => {
          released = true;
        });
      }, 800);
    } else {
      if (hideTimer !== null) {
        clearTimeout(hideTimer);
        hideTimer = null;
      }
      if (released) {
        released = false;
        dbPromise = null;
        schemaReady = null;
      }
    }
  });
}

async function releaseDbInBackground(): Promise<void> {
  try {
    if (dbPromise) {
      const db = await dbPromise.catch(() => null);
      await db?.closeAsync().catch(() => undefined);
    }
  } finally {
    dbPromise = null;
    schemaReady = null;
  }
}

/**
 * review_cards 在线迁移（2026-12-08）：补上「建表时尚不存在」的列。
 * CREATE TABLE IF NOT EXISTS 跳过旧表，缺 schedule_status 的库写入即炸。
 * 迁移内容（哪些列、默认值、回填）全在 storage-schema.ts，可单测；
 * 此处只做 PRAGMA 取现有列，再顺序执行产出的 SQL。
 */
async function migrateReviewCards(db: SQLiteDatabase): Promise<void> {
  const info = await db.getAllAsync<{ name: string }>(`PRAGMA table_info(review_cards)`);
  if (info.length === 0) return; // 表刚由 SCHEMA_SQL 创建的异常情况，交后续 DDL 语义
  const existing = new Set(info.map((c) => c.name));
  for (const sql of reviewCardMigrationSql(existing)) {
    await db.execAsync(sql);
  }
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

/**
 * D22 3a：学习会话通关 → 为通过裁决的词播种 FSRS 卡（幂等）。
 * - 评分折算见 fsrs.ts `seedRatingForWordStatus`（clean→Good / drilled→Again /
 *   skipped→Good / hard、pending 不播，失败词留「待学」走重学根路径）
 * - 时间源 = `state.finishedAt`（会话收口时刻），不读墙钟 → 排期可复现
 * - **seed-if-absent**：已存在卡片绝不重播种（FSRS 唯一调度器；重学根不重置排期），
 *   故总结页重存、重复完成均安全
 * - 与完成登记同事务：「根已完成」与「词已播种」原子一致
 */
async function seedReviewCardsForCompletedSessionTx(
  db: SQLiteDatabase,
  state: SessionState,
): Promise<void> {
  if (!state.finishedAt) return;
  const seeds: Array<{ wordId: string; rating: FsrsRating }> = [];
  for (const [wordId, status] of Object.entries(state.wordStatuses)) {
    const rating = seedRatingForWordStatus(status);
    if (rating !== null) seeds.push({ wordId, rating });
  }
  if (seeds.length === 0) return;

  // D22 3c：播种须携带用户当前调度配置（r 档位 / 个性化权重），
  // 否则设置变更后新播种的卡会用到旧配置
  const config = await readFsrsConfigTx(db);

  const existing = await db.getAllAsync<{ word_id: string }>(
    `SELECT word_id FROM review_cards WHERE word_id IN (${seeds.map(() => '?').join(',')})`,
    ...seeds.map((s) => s.wordId),
  );
  const have = new Set(existing.map((r) => r.word_id));
  const seededAt = new Date(state.finishedAt);
  for (const seed of seeds) {
    if (have.has(seed.wordId)) continue;
    const card = await seedCard(seed.wordId, seed.rating, seededAt, config);
    await upsertReviewCardRowTx(db, cardToRow(card, seededAt));
  }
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
    await seedReviewCardsForCompletedSessionTx(db, state); // D22 3a：通关词播种 FSRS（幂等）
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

// ─────────────────────── D22 3a：复习卡片（review_cards） ───────────────────────

/**
 * 聚合混淆词对（D22 3b）：word_id 被误答成 confusion_word_id 的次数。
 * 数据源 = response_events（gradeCloze/gradeChoice 在答错时产出 confusionWordId），
 * 对应 schema「ConfusionPair 从 ResponseEvent 聚合而来」。供复习会话决定是否加辨析辅测。
 */
export async function getConfusionPairs(
  minCount = 1,
): Promise<import('../types/schema').ConfusionPair[]> {
  await initStorage();
  const db = await getDb();
  const rows = await db.getAllAsync<{
    word_id: string;
    confusion_word_id: string;
    cnt: number;
    last_seen: string;
  }>(
    `SELECT word_id, confusion_word_id, COUNT(*) AS cnt, MAX(created_at) AS last_seen
     FROM response_events
     WHERE confusion_word_id IS NOT NULL AND word_id IS NOT NULL
     GROUP BY word_id, confusion_word_id
     HAVING COUNT(*) >= ?`,
    minCount,
  );
  return rows.map((r) => ({
    wordIdA: r.word_id,
    wordIdB: r.confusion_word_id,
    count: r.cnt,
    lastSeen: r.last_seen,
  }));
}

// ─────────────────────── D22 3c：用户调度设置 ───────────────────────

const RETENTION_KEY = 'desired_retention';
const WEIGHTS_KEY = 'optimized_weights';

/** 从 meta 读调度配置；缺失/损坏一律回落官方默认（不阻断学习） */
async function readFsrsConfigTx(db: SQLiteDatabase): Promise<FsrsRuntimeConfig> {
  const rows = await db.getAllAsync<{ key: string; value: string }>(
    `SELECT key, value FROM meta WHERE key IN (?, ?)`,
    RETENTION_KEY,
    WEIGHTS_KEY,
  );
  let desiredRetention = DESIRED_RETENTION;
  let weights: number[] | undefined;
  for (const r of rows) {
    if (r.key === RETENTION_KEY) {
      const n = Number(r.value);
      if (isValidRetention(n)) desiredRetention = n;
    } else {
      try {
        const parsed: unknown = JSON.parse(r.value);
        if (isValidWeights(parsed)) weights = parsed;
      } catch {
        // 损坏按默认处理
      }
    }
  }
  return { desiredRetention, ...(weights ? { weights } : {}) };
}

export interface AppSettings {
  /** 0.85 轻松 / 0.9 标准（默认）/ 0.95 严格 */
  desiredRetention: RetentionStep;
  /** 个性化 FSRS-6 权重；null = 官方默认 */
  optimizedWeights: number[] | null;
}

/** 用户调度设置（缺省 = D22 默认口径） */
export async function getSettings(): Promise<AppSettings> {
  await initStorage();
  const db = await getDb();
  const config = await readFsrsConfigTx(db);
  return {
    desiredRetention: (isValidRetention(config.desiredRetention)
      ? config.desiredRetention
      : DESIRED_RETENTION) as RetentionStep,
    optimizedWeights: config.weights ? [...config.weights] : null,
  };
}

/** 写目标保持率（合法性由调用方 + 此处双闸） */
export async function setDesiredRetention(r: number): Promise<void> {
  if (!isValidRetention(r)) throw new Error(`非法目标保持率：${String(r)}`);
  await initStorage();
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO meta (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    RETENTION_KEY,
    String(r),
  );
}

/** 写 / 清个性化权重（null = 恢复官方默认） */
export async function setOptimizedWeights(weights: number[] | null): Promise<void> {
  await initStorage();
  const db = await getDb();
  if (weights === null) {
    await db.runAsync(`DELETE FROM meta WHERE key = ?`, WEIGHTS_KEY);
    return;
  }
  if (!isValidWeights(weights)) throw new Error('非法权重：须 21 条有限正数（FSRS-6）');
  await db.runAsync(
    `INSERT INTO meta (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    WEIGHTS_KEY,
    JSON.stringify(weights),
  );
}

/** 近 N 日答对率（首页展示用；纯读，不反写调度） */
export async function getRecentAccuracy(
  since: Date,
): Promise<{ correct: number; total: number }> {
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<{ c: number; n: number }>(
    `SELECT COALESCE(SUM(is_correct), 0) AS c, COUNT(*) AS n
     FROM response_events WHERE created_at >= ?`,
    since.toISOString(),
  );
  return { correct: row?.c ?? 0, total: row?.n ?? 0 };
}

interface ReviewCardDbRow {
  word_id: string;
  stability: number;
  difficulty: number;
  state: number;
  schedule_status: string;
  due_at: string;
  last_review_at: string | null;
  reps: number;
  lapses: number;
  scheduled_days: number;
  learning_step: number;
  updated_at: string;
}

function rowFromDb(r: ReviewCardDbRow): ReviewCardRow {
  return {
    wordId: r.word_id,
    stability: r.stability,
    difficulty: r.difficulty,
    state: r.state,
    scheduleStatus: r.schedule_status as ReviewCardRow['scheduleStatus'],
    dueAt: r.due_at,
    lastReviewAt: r.last_review_at,
    reps: r.reps,
    lapses: r.lapses,
    scheduledDays: r.scheduled_days,
    learningStep: r.learning_step,
    updatedAt: r.updated_at,
  };
}

const REVIEW_CARD_COLUMNS = `word_id, stability, difficulty, state, schedule_status, due_at,
  last_review_at, reps, lapses, scheduled_days, learning_step, updated_at`;

async function upsertReviewCardRowTx(db: SQLiteDatabase, row: ReviewCardRow): Promise<void> {
  await db.runAsync(
    `INSERT INTO review_cards (${REVIEW_CARD_COLUMNS})
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(word_id) DO UPDATE SET
       stability = excluded.stability,
       difficulty = excluded.difficulty,
       state = excluded.state,
       schedule_status = excluded.schedule_status,
       due_at = excluded.due_at,
       last_review_at = excluded.last_review_at,
       reps = excluded.reps,
       lapses = excluded.lapses,
       scheduled_days = excluded.scheduled_days,
       learning_step = excluded.learning_step,
       updated_at = excluded.updated_at`,
    row.wordId,
    row.stability,
    row.difficulty,
    row.state,
    row.scheduleStatus,
    row.dueAt,
    row.lastReviewAt,
    row.reps,
    row.lapses,
    row.scheduledDays,
    row.learningStep,
    row.updatedAt,
  );
}

/** 全量复习卡（按 word_id 稳定序；首页计划装配用，规模 ≤ 词库量级） */
export async function listReviewCards(): Promise<ReviewCardRow[]> {
  await initStorage();
  const db = await getDb();
  const rows = await db.getAllAsync<ReviewCardDbRow>(
    `SELECT ${REVIEW_CARD_COLUMNS} FROM review_cards ORDER BY word_id`,
  );
  return rows.map(rowFromDb);
}

/** 单卡查询（不存在返回 null） */
export async function getReviewCard(wordId: string): Promise<ReviewCardRow | null> {
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<ReviewCardDbRow>(
    `SELECT ${REVIEW_CARD_COLUMNS} FROM review_cards WHERE word_id = ?`,
    wordId,
  );
  return row ? rowFromDb(row) : null;
}

/** 批量 upsert（3b 复习会话收口用；单写者事务） */
export async function upsertReviewCards(rows: ReviewCardRow[]): Promise<void> {
  if (rows.length === 0) return;
  await initStorage();
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    for (const row of rows) await upsertReviewCardRowTx(db, row);
  });
}

/**
 * 有效评分事件数（D22 3c-4 门槛进度分子）。
 * 口径与 optimize.countRatings 对齐：有词、非辅测；SQL 侧计数（不载入事件行，设置页轻量）。
 * 与导出路径共享 EXPORT_EVENT_LIMIT 上限，在现实事件量级内两者相等。
 */
export async function countValidRatingEvents(): Promise<number> {
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<{ n: number }>(
    `SELECT COUNT(*) AS n FROM response_events
     WHERE word_id IS NOT NULL AND word_id != '' AND flags NOT LIKE '%review-aux%'`,
  );
  return row?.n ?? 0;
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
    await db.runAsync('DELETE FROM review_cards'); // D22 3a：复习调度状态一并清空
    await db.runAsync('DELETE FROM meta WHERE key = ?', COMPLETED_ROOTS_KEY);
  });
}

export interface StorageInternals {
  saveSessionTx: typeof saveSessionTx;
}

/** 仅供 events.ts 事务内复用 */
export const _storageTx = { saveSessionTx };
