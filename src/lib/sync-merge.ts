/**
 * 跨设备同步合并核（纯函数，无 native 依赖，node/vitest 可测）。
 *
 * 合并语义：
 *  - review_cards：按 word_id，updated_at 新者胜（LWW）
 *  - response_events：按 id 并集（append-only，无冲突）
 *  - sessions：按 id 并集，只收 finished，updated_at 新者胜
 *  - meta：按 key LWW；completed_roots 按 rootId 并集取较晚时间；
 *          daily_new_usage 取较晚日期（同日取较大词数）
 *
 * MergeResult.pull = 远端有而本地缺/较旧 → 写本地；push = 本地有而远端缺/较旧 → 写远端。
 * 两侧各跑一次 merge 的结果可交换、可重放：应用后再次 merge 得到空计划（见单测）。
 */
import type { BackupSessionRow } from './backup';
import type { ReviewCardRow } from './fsrs';
import type { RecentEvent } from './storage';

/** 随账号同步的本地 meta 键（与备份 BACKUP_META_KEYS 同集合） */
export const SYNC_META_KEYS = [
  'completed_roots',
  'daily_new_cap',
  'foundation_mode',
  'desired_retention',
  'optimized_weights',
  'daily_new_usage',
  'daily_new_reroll',
] as const;

export type SyncMetaKey = (typeof SYNC_META_KEYS)[number];

/** 本地 meta：各同步键最近一次本地修改时间 JSON { key: ISO } */
export const SYNC_META_UPDATED_KEY = 'sync_meta_updated';
/** 本地 meta：上次同步完成时间 ISO */
export const SYNC_LAST_AT_KEY = 'sync_last_at';

export interface SyncMetaEntry {
  key: string;
  value: string;
  updatedAt: string;
}

export interface MergeResult<T> {
  pull: T[];
  push: T[];
}

// ─────────────────────────── 远端行（PostgREST snake_case） ───────────────────────────

export interface RemoteCardRow {
  user_id?: string;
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

export interface RemoteEventRow {
  user_id?: string;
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
}

export interface RemoteSessionRow {
  user_id?: string;
  id: string;
  root_id: string;
  status: string;
  level: number;
  phase: string;
  state_json: string;
  started_at: string;
  finished_at: string | null;
  updated_at: string;
}

export interface RemoteMetaRow {
  user_id?: string;
  key: string;
  value: string;
  updated_at: string;
}

const GRADES = new Set([0, 0.25, 0.5, 0.75, 1]);
function toGrade(value: number): RecentEvent['grade'] {
  return (GRADES.has(value) ? value : 0) as RecentEvent['grade'];
}

// ─────────────────────────── 领域对象 ⇄ 远端行 ───────────────────────────

export function cardToRemote(c: ReviewCardRow): Omit<RemoteCardRow, 'user_id'> {
  return {
    word_id: c.wordId,
    stability: c.stability,
    difficulty: c.difficulty,
    state: c.state,
    schedule_status: c.scheduleStatus,
    due_at: c.dueAt,
    last_review_at: c.lastReviewAt,
    reps: c.reps,
    lapses: c.lapses,
    scheduled_days: c.scheduledDays,
    learning_step: c.learningStep,
    updated_at: c.updatedAt,
  };
}

export function cardFromRemote(r: RemoteCardRow): ReviewCardRow {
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

export function eventToRemote(e: RecentEvent): Omit<RemoteEventRow, 'user_id'> {
  return {
    id: e.id,
    session_id: e.sessionId,
    question_id: e.questionId,
    word_id: e.wordId,
    root_id: e.rootId,
    type: e.type,
    grade: e.grade,
    response: e.response,
    is_correct: e.isCorrect ? 1 : 0,
    response_time_ms: e.responseTimeMs,
    mode: e.mode,
    level: e.level,
    hint_used: e.hintUsed ? 1 : 0,
    flags: e.flags.length > 0 ? e.flags.join(',') : null,
    confusion_word_id: e.confusionWordId,
    attempt_count: e.attemptCount,
    created_at: e.createdAt,
  };
}

export function eventFromRemote(r: RemoteEventRow): RecentEvent {
  return {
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
  };
}

export function sessionToRemote(s: BackupSessionRow): Omit<RemoteSessionRow, 'user_id'> {
  return {
    id: s.id,
    root_id: s.rootId,
    status: s.status,
    level: s.level,
    phase: s.phase,
    state_json: s.stateJson,
    started_at: s.startedAt,
    finished_at: s.finishedAt,
    updated_at: s.updatedAt,
  };
}

export function sessionFromRemote(r: RemoteSessionRow): BackupSessionRow {
  return {
    id: r.id,
    rootId: r.root_id,
    status: r.status === 'finished' ? 'finished' : 'active',
    level: r.level,
    phase: r.phase,
    stateJson: r.state_json,
    startedAt: r.started_at,
    finishedAt: r.finished_at,
    updatedAt: r.updated_at,
  };
}

export function metaToRemote(m: SyncMetaEntry): Omit<RemoteMetaRow, 'user_id'> {
  return { key: m.key, value: m.value, updated_at: m.updatedAt };
}

export function metaFromRemote(r: RemoteMetaRow): SyncMetaEntry {
  return { key: r.key, value: r.value, updatedAt: r.updated_at };
}

// ─────────────────────────── 合并核 ───────────────────────────

export function mergeReviewCards(
  local: ReviewCardRow[],
  remote: ReviewCardRow[],
): MergeResult<ReviewCardRow> {
  const localMap = new Map(local.map((c) => [c.wordId, c]));
  const remoteMap = new Map(remote.map((c) => [c.wordId, c]));
  const pull: ReviewCardRow[] = [];
  const push: ReviewCardRow[] = [];

  for (const [id, r] of remoteMap) {
    const l = localMap.get(id);
    if (!l) {
      pull.push(r);
    } else if (r.updatedAt > l.updatedAt) {
      pull.push(r);
    } else if (l.updatedAt > r.updatedAt) {
      push.push(l);
    }
  }
  for (const [id, l] of localMap) {
    if (!remoteMap.has(id)) push.push(l);
  }
  return { pull, push };
}

export function mergeEvents(
  local: RecentEvent[],
  remote: RecentEvent[],
): MergeResult<RecentEvent> {
  const localIds = new Set(local.map((e) => e.id));
  const remoteIds = new Set(remote.map((e) => e.id));
  return {
    pull: remote.filter((e) => !localIds.has(e.id)),
    push: local.filter((e) => !remoteIds.has(e.id)),
  };
}

/** 会话只同步 finished：进行中会话留本机；远端若混入非 finished 行一律忽略 */
export function mergeSessions(
  local: BackupSessionRow[],
  remote: BackupSessionRow[],
): MergeResult<BackupSessionRow> {
  const localMap = new Map(
    local.filter((s) => s.status === 'finished').map((s) => [s.id, s]),
  );
  const remoteMap = new Map(
    remote.filter((s) => s.status === 'finished').map((s) => [s.id, s]),
  );
  const pull: BackupSessionRow[] = [];
  const push: BackupSessionRow[] = [];

  for (const [id, r] of remoteMap) {
    const l = localMap.get(id);
    if (!l) {
      pull.push(r);
    } else if (r.updatedAt > l.updatedAt) {
      pull.push(r);
    } else if (l.updatedAt > r.updatedAt) {
      push.push(l);
    }
  }
  for (const [id, l] of localMap) {
    if (!remoteMap.has(id)) push.push(l);
  }
  return { pull, push };
}

interface DailyNewUsage {
  date: string;
  words: number;
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

function parseCompletedRoots(value: string): Record<string, string> {
  try {
    const parsed: unknown = JSON.parse(value);
    if (!isRecord(parsed)) return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'string') out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

function mergeCompletedRoots(
  a: Record<string, string>,
  b: Record<string, string>,
): Record<string, string> {
  const merged: Record<string, string> = { ...a };
  for (const [rootId, at] of Object.entries(b)) {
    if (!merged[rootId] || at > merged[rootId]) merged[rootId] = at;
  }
  return merged;
}

function sortedRecord(rec: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const k of Object.keys(rec).sort()) out[k] = rec[k];
  return out;
}

function sameStringMap(a: Record<string, string>, b: Record<string, string>): boolean {
  const ak = Object.keys(a);
  const bk = Object.keys(b);
  if (ak.length !== bk.length) return false;
  return ak.every((k) => b[k] === a[k]);
}

function parseDailyNewUsage(value: string): DailyNewUsage | null {
  try {
    const parsed: unknown = JSON.parse(value);
    if (!isRecord(parsed)) return null;
    if (typeof parsed.date !== 'string' || typeof parsed.words !== 'number') return null;
    if (!Number.isFinite(parsed.words) || parsed.words < 0) return null;
    return { date: parsed.date, words: Math.floor(parsed.words) };
  } catch {
    return null;
  }
}

function pickLaterUsage(a: DailyNewUsage | null, b: DailyNewUsage | null): DailyNewUsage {
  if (!a) return b ?? { date: '', words: 0 };
  if (!b) return a;
  if (a.date !== b.date) return a.date > b.date ? a : b;
  return { date: a.date, words: Math.max(a.words, b.words) };
}

export function mergeMeta(local: SyncMetaEntry[], remote: SyncMetaEntry[]): MergeResult<SyncMetaEntry> {
  const localMap = new Map(local.map((m) => [m.key, m]));
  const remoteMap = new Map(remote.map((m) => [m.key, m]));
  const keys = new Set<string>([...localMap.keys(), ...remoteMap.keys()]);
  const pull: SyncMetaEntry[] = [];
  const push: SyncMetaEntry[] = [];

  for (const key of keys) {
    const l = localMap.get(key);
    const r = remoteMap.get(key);
    if (!l && r) {
      pull.push(r);
      continue;
    }
    if (l && !r) {
      push.push(l);
      continue;
    }
    if (!l || !r) continue;

    const updatedAt = l.updatedAt >= r.updatedAt ? l.updatedAt : r.updatedAt;

    if (key === 'completed_roots') {
      const lm = parseCompletedRoots(l.value);
      const rm = parseCompletedRoots(r.value);
      const merged = mergeCompletedRoots(lm, rm);
      const value = JSON.stringify(sortedRecord(merged));
      if (!sameStringMap(lm, merged)) pull.push({ key, value, updatedAt });
      if (!sameStringMap(rm, merged)) push.push({ key, value, updatedAt });
      continue;
    }

    if (key === 'daily_new_usage') {
      const lm = parseDailyNewUsage(l.value);
      const rm = parseDailyNewUsage(r.value);
      if (lm || rm) {
        const merged = pickLaterUsage(lm, rm);
        const value = JSON.stringify(merged);
        if (!lm || lm.date !== merged.date || lm.words !== merged.words) {
          pull.push({ key, value, updatedAt });
        }
        if (!rm || rm.date !== merged.date || rm.words !== merged.words) {
          push.push({ key, value, updatedAt });
        }
        continue;
      }
    }

    if (l.updatedAt > r.updatedAt) {
      push.push(l);
    } else if (r.updatedAt > l.updatedAt) {
      pull.push(r);
    } else if (l.value !== r.value) {
      // 时间戳相同但值不同：按字典序取大，两侧确定性收敛
      const value = l.value >= r.value ? l.value : r.value;
      pull.push({ key, value, updatedAt });
      push.push({ key, value, updatedAt });
    }
  }
  return { pull, push };
}
