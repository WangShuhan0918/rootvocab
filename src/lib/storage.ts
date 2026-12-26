import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import type { Grade } from './grading';
import type { ReviewEventRow, ReviewSessionSummary } from './review-summary';
import { summarizeReviewEvents } from './review-summary';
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
import {
  DAILY_NEW_CAP,
  DAILY_NEW_OPTIONS,
  isValidDailyNewCap,
  localDateKey,
} from './review-plan';
import { reviewCardMigrationSql, SCHEMA_SQL } from './storage-schema';
import { SYNC_LAST_AT_KEY, SYNC_META_UPDATED_KEY } from './sync-merge';

const DB_NAME = 'rootvocab.db';
/** OPFS 同文件只允许一个 sync access handle——多标签打开冲突的特征串 */
const HANDLE_CONFLICT = 'Access Handles cannot be created';
const INVALID_STATE_MARKERS = [
  'InvalidStateError',
  'invalid state',
  'object is in an invalid state',
];

export function isStorageInvalidStateError(error: unknown): boolean {
  const msg = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  const lower = msg.toLowerCase();
  return INVALID_STATE_MARKERS.some((marker) => lower.includes(marker.toLowerCase()));
}

let dbPromise: Promise<SQLiteDatabase> | null = null;
let schemaReady: Promise<void> | null = null;

const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));

export function getDb(): Promise<SQLiteDatabase> {
  if (!dbPromise) dbPromise = openDatabaseAsync(DB_NAME);
  return dbPromise;
}

/**
 * 断开并丢弃可能处于 InvalidState 的 SQLite/OPFS句柄。
 * 用于 PWA 热切换、后台恢复或旧 SW 升级后首读失败；只重开连接，不清用户数据。
 */
export async function resetStorageConnection(): Promise<void> {
  const oldDb = dbPromise ? await dbPromise.catch(() => null) : null;
  dbPromise = null;
  schemaReady = null;
  await oldDb?.closeAsync().catch(() => undefined);
  dbPromise = null;
  schemaReady = null;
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
      if (!msg.includes(HANDLE_CONFLICT) && !isStorageInvalidStateError(e)) throw e;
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
/** 每日新词配额键（D23 计划页预设档）：十进制整数字符串，缺省 DAILY_NEW_CAP */
const DAILY_NEW_CAP_KEY = 'daily_new_cap';

/** D26 词源启蒙模式开关（'1' = 开） */
const FOUNDATION_MODE_KEY = 'foundation_mode';
/** 今日新词用量键（D23）：JSON { date: 'YYYY-MM-DD', words: number }，日期滚动自动清零 */
const DAILY_NEW_USAGE_KEY = 'daily_new_usage';
/** 今日新词换组种子键：JSON { date: 'YYYY-MM-DD', seed: number }，跨刷新保留当天组合口径 */
const DAILY_NEW_REROLL_KEY = 'daily_new_reroll';

interface DailyNewUsage {
  /** 用量所属本地日期键 */
  date: string;
  words: number;
}

/** 读今日新词用量；缺失/损坏一律按 0（不阻断学习） */
async function readDailyNewUsageTx(db: SQLiteDatabase): Promise<DailyNewUsage> {
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ?`,
    DAILY_NEW_USAGE_KEY,
  );
  if (!row) return { date: '', words: 0 };
  try {
    const parsed: unknown = JSON.parse(row.value);
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof (parsed as DailyNewUsage).date === 'string' &&
      typeof (parsed as DailyNewUsage).words === 'number' &&
      Number.isFinite((parsed as DailyNewUsage).words) &&
      (parsed as DailyNewUsage).words >= 0
    ) {
      const p = parsed as DailyNewUsage;
      return { date: p.date, words: Math.floor(p.words) };
    }
  } catch {
    // 损坏按 0 处理
  }
  return { date: '', words: 0 };
}

async function writeDailyNewUsageTx(db: SQLiteDatabase, usage: DailyNewUsage): Promise<void> {
  await db.runAsync(
    `INSERT INTO meta (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    DAILY_NEW_USAGE_KEY,
    JSON.stringify(usage),
  );
  await stampMetaUpdatedTx(db, [DAILY_NEW_USAGE_KEY]);
}

// ─────────────────────── 同步时间戳（sync_meta_updated） ───────────────────────

/** 读 meta 各同步键的最近本地修改时间；缺失/损坏按空表（LWW 视为最旧） */
async function readMetaUpdatedTx(db: SQLiteDatabase): Promise<Record<string, string>> {
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ?`,
    SYNC_META_UPDATED_KEY,
  );
  if (!row) return {};
  try {
    const parsed: unknown = JSON.parse(row.value);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'string') out[k] = v;
      }
      return out;
    }
  } catch {
    // 损坏按空表处理
  }
  return {};
}

async function stampMetaUpdatedTx(
  db: SQLiteDatabase,
  keys: string[],
  at: string = new Date().toISOString(),
): Promise<void> {
  if (keys.length === 0) return;
  const map = await readMetaUpdatedTx(db);
  for (const key of keys) map[key] = at;
  await db.runAsync(
    `INSERT INTO meta (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    SYNC_META_UPDATED_KEY,
    JSON.stringify(map),
  );
}

/**
 * 今日已学新词数（D23）。storage 写入路径只在「根首次完成」时累计，
 * 日期键与完成时刻同源（本地自然日）→ 次日读取自动为 0，无需重置任务。
 */
export async function getDailyNewUsage(now: Date = new Date()): Promise<number> {
  await initStorage();
  const db = await getDb();
  const usage = await readDailyNewUsageTx(db);
  return usage.date === localDateKey(now) ? usage.words : 0;
}

interface DailyNewReroll {
  date: string;
  seed: number;
}

/** 今日换组种子；跨日或损坏数据回落 0，不影响排期与复习卡。 */
export async function getDailyNewRerollSeed(now: Date = new Date()): Promise<number> {
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ?`,
    DAILY_NEW_REROLL_KEY,
  );
  if (!row) return 0;
  try {
    const parsed = JSON.parse(row.value) as Partial<DailyNewReroll>;
    if (
      parsed.date === localDateKey(now) &&
      typeof parsed.seed === 'number' &&
      Number.isFinite(parsed.seed) &&
      parsed.seed >= 0
    ) {
      return Math.floor(parsed.seed);
    }
  } catch {
    // 损坏即回落默认组合
  }
  return 0;
}

/** 记录一次用户主动换组；只保存纯展示种子，不写 review_cards、不触发评分。 */
export async function setDailyNewRerollSeed(seed: number, now: Date = new Date()): Promise<void> {
  if (!Number.isFinite(seed) || !Number.isInteger(seed) || seed < 0) {
    throw new Error(`非法今日换组种子：${String(seed)}`);
  }
  await initStorage();
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO meta (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      DAILY_NEW_REROLL_KEY,
      JSON.stringify({ date: localDateKey(now), seed: Math.floor(seed) } satisfies DailyNewReroll),
    );
    await stampMetaUpdatedTx(db, [DAILY_NEW_REROLL_KEY], now.toISOString());
  });
}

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

/**
 * 事务内登记根已完成（幂等；再次完成覆盖为更新的时间戳）。
 * D23：**仅首次完成**累加今日新词用量（`newWordCount` = 该会话词数）——
 * 重学已完成的根是巩固复习，不占新词配额；用量与完成登记同事务，原子一致。
 */
async function recordRootCompletedTx(
  db: SQLiteDatabase,
  rootId: string,
  completedAt: string,
  newWordCount: number,
): Promise<void> {
  const all = await readCompletedRootsTx(db);
  const firstCompletion = !all[rootId]; // 重学根（已有记录）不计新词用量
  all[rootId] = completedAt;
  await db.runAsync(
    `INSERT INTO meta (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    COMPLETED_ROOTS_KEY,
    JSON.stringify(all),
  );
  await stampMetaUpdatedTx(db, [COMPLETED_ROOTS_KEY]);
  if (firstCompletion && newWordCount > 0) {
    const dateKey = localDateKey(new Date(completedAt));
    const usage = await readDailyNewUsageTx(db);
    await writeDailyNewUsageTx(db, {
      date: dateKey,
      words: usage.date === dateKey ? usage.words + newWordCount : newWordCount,
    });
  }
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
    await recordRootCompletedTx(
      db,
      state.rootId,
      state.finishedAt,
      Object.keys(state.wordStatuses).length, // D23：首次完成计入今日新词用量
    );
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
 * D26：排除看英文选中文巩固题（review-e2zh）的错选——巩固题作答前刚看过完整解析，
 * 此时的混淆不是真实弱点，入库会污染辨析辅测的门禁。历史 review-zh2e（zh2e 时期，
 * 作答前未见解析）是真实测试数据，保留。
 * D27：排除闪电复习（review-lightning）的错选——回炉重考前刚展示过正确答案，
 * 同为练习语境。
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
       AND (flags IS NULL OR (flags NOT LIKE '%review-e2zh%' AND flags NOT LIKE '%review-lightning%'))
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
  /** 每日新词配额（D23 计划页预设档；缺省 DAILY_NEW_CAP） */
  dailyNewCap: number;
  /** D26 词源启蒙模式：新词队列只推 50 个启蒙根，完成后自动解锁进阶 */
  foundationMode: boolean;
}

/** 用户调度设置（缺省 = D22/D23 默认口径） */
export async function getSettings(): Promise<AppSettings> {
  await initStorage();
  const db = await getDb();
  const config = await readFsrsConfigTx(db);
  const capRow = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ?`,
    DAILY_NEW_CAP_KEY,
  );
  let dailyNewCap = DAILY_NEW_CAP;
  if (capRow) {
    const n = Number(capRow.value);
    if (isValidDailyNewCap(n)) dailyNewCap = n;
  }
  const foundationRow = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ?`,
    FOUNDATION_MODE_KEY,
  );
  return {
    desiredRetention: (isValidRetention(config.desiredRetention)
      ? config.desiredRetention
      : DESIRED_RETENTION) as RetentionStep,
    optimizedWeights: config.weights ? [...config.weights] : null,
    dailyNewCap,
    foundationMode: foundationRow?.value === '1',
  };
}

/** 写每日新词配额（D23 计划页预设档；非法值抛错不落库） */
export async function setDailyNewCap(n: number): Promise<void> {
  if (!isValidDailyNewCap(n)) {
    throw new Error(
      `非法每日新词配额：${String(n)}（须为 ${DAILY_NEW_OPTIONS.join('/')} 之一）`,
    );
  }
  await initStorage();
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO meta (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      DAILY_NEW_CAP_KEY,
      String(n),
    );
    await stampMetaUpdatedTx(db, [DAILY_NEW_CAP_KEY]);
  });
}

/** 写词源启蒙模式开关（D26） */
export async function setFoundationMode(on: boolean): Promise<void> {
  await initStorage();
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO meta (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      FOUNDATION_MODE_KEY,
      on ? '1' : '0',
    );
    await stampMetaUpdatedTx(db, [FOUNDATION_MODE_KEY]);
  });
}

/** 写目标保持率（合法性由调用方 + 此处双闸） */
export async function setDesiredRetention(r: number): Promise<void> {
  if (!isValidRetention(r)) throw new Error(`非法目标保持率：${String(r)}`);
  await initStorage();
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO meta (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      RETENTION_KEY,
      String(r),
    );
    await stampMetaUpdatedTx(db, [RETENTION_KEY]);
  });
}

/** 写 / 清个性化权重（null = 恢复官方默认） */
export async function setOptimizedWeights(weights: number[] | null): Promise<void> {
  await initStorage();
  const db = await getDb();
  if (weights === null) {
    await db.withTransactionAsync(async () => {
      await db.runAsync(`DELETE FROM meta WHERE key = ?`, WEIGHTS_KEY);
      await stampMetaUpdatedTx(db, [WEIGHTS_KEY]);
    });
    return;
  }
  if (!isValidWeights(weights)) throw new Error('非法权重：须 21 条有限正数（FSRS-6）');
  await db.withTransactionAsync(async () => {
    await db.runAsync(
      `INSERT INTO meta (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      WEIGHTS_KEY,
      JSON.stringify(weights),
    );
    await stampMetaUpdatedTx(db, [WEIGHTS_KEY]);
  });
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

/**
 * 按复习会话 id 聚合 response_events；读库映射在此，聚合逻辑在 review-summary 纯函数核。
 * session_id 对复习会话是 `review-YYYY-MM-DD`；事件 role 由 flags 编码：
 * review-main = 主测（裁决 FSRS），review-e2zh = 看英文选中文巩固题（D26；历史
 * review-zh2e 同属巩固题），其余 review-aux = 辅测。
 */
export async function getReviewSessionSummary(
  sessionId: string,
): Promise<ReviewSessionSummary> {
  await initStorage();
  const db = await getDb();
  const rows = await db.getAllAsync<{
    word_id: string | null;
    root_id: string | null;
    type: string | null;
    grade: number;
    is_correct: number;
    response_time_ms: number;
    flags: string | null;
    created_at: string;
  }>(
    `SELECT word_id, root_id, type, grade, is_correct, response_time_ms, flags, created_at
     FROM response_events
     WHERE session_id = ? AND mode = 'review'
     ORDER BY created_at ASC`,
    sessionId,
  );

  const events: ReviewEventRow[] = rows.map((row) => ({
    wordId: row.word_id,
    rootId: row.root_id,
    type: row.type,
    grade: row.grade,
    isCorrect: row.is_correct === 1,
    responseTimeMs: row.response_time_ms,
    flags: row.flags ? row.flags.split(',').filter(Boolean) : [],
    createdAt: row.created_at,
  }));
  return summarizeReviewEvents(sessionId, events);
}

export type { ReviewSessionSummary, ReviewSessionSummaryWord } from './review-summary';

export async function clearAllData(): Promise<void> {
  await initStorage();
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM response_events');
    await db.runAsync('DELETE FROM sessions');
    await db.runAsync('DELETE FROM review_cards'); // D22 3a：复习调度状态一并清空
    // 学习数据清空（含 D23 今日用量）；配额/保持率属偏好，与权重同留
    await db.runAsync(
      'DELETE FROM meta WHERE key IN (?, ?, ?)',
      COMPLETED_ROOTS_KEY,
      DAILY_NEW_USAGE_KEY,
      DAILY_NEW_REROLL_KEY,
    );
  });
}

// ─────────────────────── 阶段 1：账号同步的本地辅助 ───────────────────────

/** 各同步 meta 键的最近本地修改时间（sync_meta_updated）；缺失/损坏返回空表 */
export async function getSyncMetaUpdated(): Promise<Record<string, string>> {
  await initStorage();
  const db = await getDb();
  return readMetaUpdatedTx(db);
}

/** 覆盖写入同步 meta 时间戳表（拉取远端 meta / 首次推送落时间后由 sync.ts 调用） */
export async function setSyncMetaUpdated(map: Record<string, string>): Promise<void> {
  await initStorage();
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO meta (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    SYNC_META_UPDATED_KEY,
    JSON.stringify(map),
  );
}

/** 上次成功同步时间（ISO）；未同步过返回 null */
export async function getSyncLastAt(): Promise<string | null> {
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ?`,
    SYNC_LAST_AT_KEY,
  );
  return row?.value ?? null;
}

export async function setSyncLastAt(iso: string): Promise<void> {
  await initStorage();
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO meta (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    SYNC_LAST_AT_KEY,
    iso,
  );
}

export interface StorageInternals {
  saveSessionTx: typeof saveSessionTx;
}

/** 仅供 events.ts 事务内复用 */
export const _storageTx = { saveSessionTx };
