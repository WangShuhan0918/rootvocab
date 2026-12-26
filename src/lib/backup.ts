/**
 * 本地完整备份——导出/导入全量学习数据的纯函数层。
 *
 * 无账号用户换机、清浏览器缓存前的唯一兜底；也是后续账号同步的「导出快照」同源格式。
 * 本模块不 import expo-sqlite（node/vitest 可测），db 由调用方注入最小接口。
 */
import type { ReviewCardRow } from './fsrs';
import type { RecentEvent } from './storage';

export const BACKUP_FORMAT = 'rootvocab-backup';
export const BACKUP_VERSION = 1;

/** 随备份走的学习相关 meta 键（偏好 + 进度登记，不含临时状态） */
export const BACKUP_META_KEYS = [
  'completed_roots',
  'daily_new_cap',
  'foundation_mode',
  'desired_retention',
  'optimized_weights',
  'daily_new_usage',
  'daily_new_reroll',
] as const;

export interface BackupSessionRow {
  id: string;
  rootId: string;
  status: 'active' | 'finished';
  level: number;
  phase: string;
  stateJson: string;
  startedAt: string;
  finishedAt: string | null;
  updatedAt: string;
}

export interface BackupPayload {
  format: typeof BACKUP_FORMAT;
  version: typeof BACKUP_VERSION;
  exportedAt: string;
  meta: Record<string, string>;
  reviewCards: ReviewCardRow[];
  events: RecentEvent[];
  sessions: BackupSessionRow[];
}

/** 备份读写所需的最小数据库接口（与 expo-sqlite 的 SQLiteDatabase 结构兼容） */
export interface BackupDb {
  getAllAsync<T = Record<string, unknown>>(sql: string, ...params: unknown[]): Promise<T[]>;
  runAsync(sql: string, ...params: unknown[]): Promise<unknown>;
  withTransactionAsync(fn: () => Promise<void>): Promise<void>;
}

// ─────────────────────────── 读取本地全量 ───────────────────────────

export async function readBackup(db: BackupDb, now: Date = new Date()): Promise<BackupPayload> {
  const placeholders = BACKUP_META_KEYS.map(() => '?').join(', ');
  const metaRows = await db.getAllAsync<{ key: string; value: string }>(
    `SELECT key, value FROM meta WHERE key IN (${placeholders})`,
    ...BACKUP_META_KEYS,
  );
  const meta: Record<string, string> = {};
  for (const r of metaRows) meta[r.key] = r.value;

  const cardRows = await db.getAllAsync<{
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
  }>(
    `SELECT word_id, stability, difficulty, state, schedule_status, due_at,
            last_review_at, reps, lapses, scheduled_days, learning_step, updated_at
     FROM review_cards ORDER BY word_id`,
  );

  const eventRows = await db.getAllAsync<{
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
  }>(`SELECT * FROM response_events ORDER BY created_at`);

  const sessionRows = await db.getAllAsync<{
    id: string;
    root_id: string;
    status: string;
    level: number;
    phase: string;
    state_json: string;
    started_at: string;
    finished_at: string | null;
    updated_at: string;
  }>(`SELECT * FROM sessions ORDER BY started_at`);

  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: now.toISOString(),
    meta,
    reviewCards: cardRows.map((r) => ({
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
    })),
    events: eventRows.map((r) => ({
      id: r.id,
      sessionId: r.session_id,
      questionId: r.question_id,
      wordId: r.word_id,
      rootId: r.root_id,
      type: r.type,
      grade: r.grade as RecentEvent['grade'],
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
    })),
    sessions: sessionRows.map((r) => ({
      id: r.id,
      rootId: r.root_id,
      status: r.status === 'finished' ? 'finished' : 'active',
      level: r.level,
      phase: r.phase,
      stateJson: r.state_json,
      startedAt: r.started_at,
      finishedAt: r.finished_at,
      updatedAt: r.updated_at,
    })),
  };
}

// ─────────────────────────── 解析与校验 ───────────────────────────

export class BackupFormatError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BackupFormatError';
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

function isFiniteNum(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

function isStr(v: unknown): v is string {
  return typeof v === 'string';
}

/** 解析备份文本；任何字段不合法即抛 BackupFormatError（绝不半导入） */
export function parseBackup(text: string): BackupPayload {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new BackupFormatError('不是合法的 JSON 文件');
  }
  if (!isRecord(raw)) throw new BackupFormatError('备份文件格式不正确');
  if (raw.format !== BACKUP_FORMAT) throw new BackupFormatError('不是 RootVocab 备份文件');
  if (raw.version !== BACKUP_VERSION) {
    throw new BackupFormatError(`备份版本不兼容：需要 v${BACKUP_VERSION}，收到 v${String(raw.version)}`);
  }
  if (!isStr(raw.exportedAt)) throw new BackupFormatError('缺少导出时间');
  if (!isRecord(raw.meta)) throw new BackupFormatError('缺少设置数据');
  for (const [k, v] of Object.entries(raw.meta)) {
    if (typeof k !== 'string' || typeof v !== 'string') {
      throw new BackupFormatError('设置数据格式不正确');
    }
  }
  if (!Array.isArray(raw.reviewCards)) throw new BackupFormatError('缺少复习卡片');
  if (!Array.isArray(raw.events)) throw new BackupFormatError('缺少答题记录');
  if (!Array.isArray(raw.sessions)) throw new BackupFormatError('缺少会话数据');

  const reviewCards = raw.reviewCards.map((c, i) => {
    if (!isRecord(c)) throw new BackupFormatError(`复习卡片第 ${i + 1} 条格式不正确`);
    if (!isStr(c.wordId) || !isFiniteNum(c.stability) || !isFiniteNum(c.difficulty)) {
      throw new BackupFormatError(`复习卡片第 ${i + 1} 条字段不完整`);
    }
    if (!isFiniteNum(c.state) || !isStr(c.dueAt) || !isStr(c.updatedAt)) {
      throw new BackupFormatError(`复习卡片第 ${i + 1} 条字段不完整`);
    }
    const scheduleStatus =
      c.scheduleStatus === 'new' || c.scheduleStatus === 'review' ? c.scheduleStatus : 'learning';
    return {
      wordId: c.wordId,
      stability: c.stability,
      difficulty: c.difficulty,
      state: c.state,
      scheduleStatus: scheduleStatus as ReviewCardRow['scheduleStatus'],
      dueAt: c.dueAt,
      lastReviewAt: isStr(c.lastReviewAt) ? c.lastReviewAt : null,
      reps: isFiniteNum(c.reps) ? c.reps : 0,
      lapses: isFiniteNum(c.lapses) ? c.lapses : 0,
      scheduledDays: isFiniteNum(c.scheduledDays) ? c.scheduledDays : 0,
      learningStep: isFiniteNum(c.learningStep) ? c.learningStep : 0,
      updatedAt: c.updatedAt,
    } satisfies ReviewCardRow;
  });

  const events = raw.events.map((e, i) => {
    if (!isRecord(e)) throw new BackupFormatError(`答题记录第 ${i + 1} 条格式不正确`);
    if (!isStr(e.id) || !isStr(e.sessionId) || !isStr(e.questionId)) {
      throw new BackupFormatError(`答题记录第 ${i + 1} 条字段不完整`);
    }
    if (!isFiniteNum(e.grade) || !isStr(e.createdAt)) {
      throw new BackupFormatError(`答题记录第 ${i + 1} 条字段不完整`);
    }
    const grade = ([0, 0.25, 0.5, 0.75, 1] as number[]).includes(e.grade) ? e.grade : 0;
    return {
      id: e.id,
      sessionId: e.sessionId,
      questionId: e.questionId,
      wordId: isStr(e.wordId) ? e.wordId : null,
      rootId: isStr(e.rootId) ? e.rootId : null,
      type: isStr(e.type) ? e.type : null,
      grade: grade as RecentEvent['grade'],
      response: isStr(e.response) ? e.response : null,
      isCorrect: e.isCorrect === true,
      responseTimeMs: isFiniteNum(e.responseTimeMs) ? e.responseTimeMs : 0,
      mode: isStr(e.mode) ? e.mode : null,
      level: isFiniteNum(e.level) ? e.level : null,
      hintUsed: e.hintUsed === true,
      flags: Array.isArray(e.flags) ? e.flags.filter(isStr) : [],
      confusionWordId: isStr(e.confusionWordId) ? e.confusionWordId : null,
      attemptCount: isFiniteNum(e.attemptCount) ? e.attemptCount : null,
      createdAt: e.createdAt,
    } satisfies RecentEvent;
  });

  const sessions = raw.sessions.map((s, i) => {
    if (!isRecord(s)) throw new BackupFormatError(`会话第 ${i + 1} 条格式不正确`);
    if (!isStr(s.id) || !isStr(s.rootId) || !isStr(s.stateJson) || !isStr(s.startedAt)) {
      throw new BackupFormatError(`会话第 ${i + 1} 条字段不完整`);
    }
    return {
      id: s.id,
      rootId: s.rootId,
      status: s.status === 'finished' ? 'finished' : 'active',
      level: isFiniteNum(s.level) ? s.level : 1,
      phase: isStr(s.phase) ? s.phase : 'l1',
      stateJson: s.stateJson,
      startedAt: s.startedAt,
      finishedAt: isStr(s.finishedAt) ? s.finishedAt : null,
      updatedAt: isStr(s.updatedAt) ? s.updatedAt : s.startedAt,
    } satisfies BackupSessionRow;
  });

  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: raw.exportedAt,
    meta: raw.meta as Record<string, string>,
    reviewCards,
    events,
    sessions,
  };
}

// ─────────────────────────── 写入本地（merge 语义） ───────────────────────────

/** 合并摘要：给用户看的「导入了多少」 */
export interface RestoreSummary {
  reviewCards: number;
  events: number;
  sessions: number;
  meta: number;
}

/**
 * 恢复备份 = **合并**而非覆盖（多设备场景安全）：
 *  - review_cards 按 updated_at 新者胜（LWW）
 *  - response_events / sessions 按 id 并集（保留本地已有）
 *  - meta 按 key 覆盖（偏好以备份为准；仅备份中存在的 key）
 * 返回实际写入/更新的行数。
 */
export async function restoreBackup(db: BackupDb, payload: BackupPayload): Promise<RestoreSummary> {
  let cards = 0;
  let events = 0;
  let sessions = 0;
  let meta = 0;

  await db.withTransactionAsync(async () => {
    // meta：逐个 upsert
    for (const [key, value] of Object.entries(payload.meta)) {
      await db.runAsync(
        `INSERT INTO meta (key, value) VALUES (?, ?)
         ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
        key,
        value,
      );
      meta++;
    }

    // review_cards：仅当备份行更新（或本地不存在）才写
    for (const c of payload.reviewCards) {
      const existing = await db.getAllAsync<{ updated_at: string }>(
        `SELECT updated_at FROM review_cards WHERE word_id = ?`,
        c.wordId,
      );
      const localUpdated = existing[0]?.updated_at ?? '';
      if (localUpdated && localUpdated >= c.updatedAt) continue;
      await db.runAsync(
        `INSERT INTO review_cards
           (word_id, stability, difficulty, state, schedule_status, due_at,
            last_review_at, reps, lapses, scheduled_days, learning_step, updated_at)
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
        c.wordId,
        c.stability,
        c.difficulty,
        c.state,
        c.scheduleStatus,
        c.dueAt,
        c.lastReviewAt,
        c.reps,
        c.lapses,
        c.scheduledDays,
        c.learningStep,
        c.updatedAt,
      );
      cards++;
    }

    // response_events：追加式并集（忽略已存在 id）
    for (const e of payload.events) {
      const res = await db.runAsync(
        `INSERT OR IGNORE INTO response_events
           (id, session_id, question_id, word_id, root_id, type, grade, response,
            is_correct, response_time_ms, mode, level, hint_used, flags,
            confusion_word_id, attempt_count, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        e.id,
        e.sessionId,
        e.questionId,
        e.wordId,
        e.rootId,
        e.type,
        e.grade,
        e.response,
        e.isCorrect ? 1 : 0,
        e.responseTimeMs,
        e.mode,
        e.level,
        e.hintUsed ? 1 : 0,
        e.flags.join(','),
        e.confusionWordId,
        e.attemptCount,
        e.createdAt,
      );
      if (typeof res === 'number' && res > 0) events++;
    }

    // sessions：按 id 并集，updated_at 新者胜
    for (const s of payload.sessions) {
      const existing = await db.getAllAsync<{ updated_at: string }>(
        `SELECT updated_at FROM sessions WHERE id = ?`,
        s.id,
      );
      const localUpdated = existing[0]?.updated_at ?? '';
      if (localUpdated && localUpdated >= s.updatedAt) continue;
      await db.runAsync(
        `INSERT INTO sessions
           (id, root_id, status, level, phase, state_json, started_at, finished_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           root_id = excluded.root_id,
           status = excluded.status,
           level = excluded.level,
           phase = excluded.phase,
           state_json = excluded.state_json,
           started_at = excluded.started_at,
           finished_at = excluded.finished_at,
           updated_at = excluded.updated_at`,
        s.id,
        s.rootId,
        s.status,
        s.level,
        s.phase,
        s.stateJson,
        s.startedAt,
        s.finishedAt,
        s.updatedAt,
      );
      sessions++;
    }
  });

  return { reviewCards: cards, events, sessions, meta };
}

/** 备份文件命名：rootvocab-backup-YYYY-MM-DD.json */
export function backupFileName(now: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `rootvocab-backup-${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}.json`;
}
