/**
 * 阶段 1：账号与跨设备同步编排（Supabase Auth + PostgREST，纯 fetch 实现，无额外依赖）。
 *
 * 流程：pull（四表分页全量）→ merge（sync-merge 纯函数）→ 写本地事务（复用 backup.restoreBackup）
 *       → push（upsert 分块）→ 记录 lastSyncAt。
 * 设计约束：
 *  - 本地优先：不登录不触发任何网络请求；离线时 syncNow 失败静默，学习功能不受影响。
 *  - 同步时间戳：本地 meta 无 updated_at 列，用 `sync_meta_updated`（sync-merge 常量）记录各键修改时间。
 *  - 登录态存储：web localStorage；原生端存本地 meta（key 不在备份/同步键集合内）。
 *  - 环境变量：EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY（.env 不入库）。
 */
import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  readBackup,
  restoreBackup,
  type BackupPayload,
  type BackupSessionRow,
} from './backup';
import type { ReviewCardRow } from './fsrs';
import type { RecentEvent } from './storage';
import {
  getDb,
  getSyncLastAt,
  getSyncMetaUpdated,
  initStorage,
  setSyncLastAt,
  setSyncMetaUpdated,
} from './storage';
import {
  cardFromRemote,
  cardToRemote,
  eventFromRemote,
  eventToRemote,
  mergeEvents,
  mergeMeta,
  mergeReviewCards,
  mergeSessions,
  metaFromRemote,
  metaToRemote,
  sessionFromRemote,
  sessionToRemote,
  SYNC_META_KEYS,
  type RemoteCardRow,
  type RemoteEventRow,
  type RemoteMetaRow,
  type RemoteSessionRow,
  type SyncMetaEntry,
} from './sync-merge';

// ─────────────────────────── 配置与错误 ───────────────────────────

const SUPABASE_URL = (process.env.EXPO_PUBLIC_SUPABASE_URL ?? '').trim().replace(/\/+$/, '');
const SUPABASE_ANON_KEY = (process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '').trim();

export function isSyncConfigured(): boolean {
  return SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;
}

export type SyncErrorCode =
  | 'not_configured'
  | 'not_signed_in'
  | 'auth'
  | 'network'
  | 'session_expired'
  | 'rest'
  | 'unexpected';

export class SyncError extends Error {
  code: SyncErrorCode;
  constructor(message: string, code: SyncErrorCode = 'unexpected') {
    super(message);
    this.name = 'SyncError';
    this.code = code;
  }
}

function errorText(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

function nowSec(): number {
  return Math.floor(Date.now() / 1000);
}

function ensureConfigured(): void {
  if (!isSyncConfigured()) {
    throw new SyncError(
      '同步服务未配置（缺少 EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY）',
      'not_configured',
    );
  }
}

// ─────────────────────────── 状态快照（供 UI 订阅） ───────────────────────────

export interface SyncSnapshot {
  configured: boolean;
  email: string | null;
  userId: string | null;
  lastSyncAt: string | null;
  syncing: boolean;
  lastError: string | null;
  lastSummary: { pulled: number; pushed: number } | null;
}

let snapshot: SyncSnapshot = {
  configured: isSyncConfigured(),
  email: null,
  userId: null,
  lastSyncAt: null,
  syncing: false,
  lastError: null,
  lastSummary: null,
};

const listeners = new Set<(snap: SyncSnapshot) => void>();

function update(patch: Partial<SyncSnapshot>): void {
  snapshot = { ...snapshot, ...patch };
  for (const fn of [...listeners]) {
    try {
      fn(snapshot);
    } catch {
      // 监听者异常不影响同步
    }
  }
}

export function getSyncSnapshot(): SyncSnapshot {
  return snapshot;
}

export function subscribeSync(fn: (snap: SyncSnapshot) => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

// ─────────────────────────── 登录态持久化 ───────────────────────────

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  /** epoch 秒 */
  expiresAt: number;
  userId: string;
  email: string;
}

const AUTH_KEY = 'rootvocab.auth.v1';
const NATIVE_AUTH_META_KEY = 'rootvocab_auth_session_v1';

function webStorage(): Storage | null {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {
    // SSR / 隐私模式禁止存储
  }
  return null;
}

async function readAuthRaw(): Promise<string | null> {
  const ls = webStorage();
  if (ls) {
    try {
      return ls.getItem(AUTH_KEY);
    } catch {
      return null;
    }
  }
  await initStorage();
  const db = await getDb();
  const row = await db.getFirstAsync<{ value: string }>(
    `SELECT value FROM meta WHERE key = ?`,
    NATIVE_AUTH_META_KEY,
  );
  return row?.value ?? null;
}

async function writeAuthRaw(raw: string | null): Promise<void> {
  const ls = webStorage();
  if (ls) {
    try {
      if (raw === null) ls.removeItem(AUTH_KEY);
      else ls.setItem(AUTH_KEY, raw);
    } catch {
      // 存储不可用时仅保留内存会话
    }
    return;
  }
  await initStorage();
  const db = await getDb();
  if (raw === null) {
    await db.runAsync(`DELETE FROM meta WHERE key = ?`, NATIVE_AUTH_META_KEY);
  } else {
    await db.runAsync(
      `INSERT INTO meta (key, value) VALUES (?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      NATIVE_AUTH_META_KEY,
      raw,
    );
  }
}

function parseStoredSession(raw: string): AuthSession | null {
  try {
    const v: unknown = JSON.parse(raw);
    if (!v || typeof v !== 'object') return null;
    const o = v as Record<string, unknown>;
    if (
      typeof o.accessToken !== 'string' ||
      typeof o.refreshToken !== 'string' ||
      typeof o.userId !== 'string' ||
      typeof o.email !== 'string' ||
      typeof o.expiresAt !== 'number'
    ) {
      return null;
    }
    return {
      accessToken: o.accessToken,
      refreshToken: o.refreshToken,
      expiresAt: o.expiresAt,
      userId: o.userId,
      email: o.email,
    };
  } catch {
    return null;
  }
}

let cachedSession: AuthSession | null | undefined;

async function loadSession(): Promise<AuthSession | null> {
  if (cachedSession !== undefined) return cachedSession;
  const raw = await readAuthRaw().catch(() => null);
  cachedSession = raw ? parseStoredSession(raw) : null;
  return cachedSession;
}

async function storeSession(session: AuthSession | null): Promise<void> {
  cachedSession = session;
  await writeAuthRaw(session ? JSON.stringify(session) : null).catch(() => undefined);
}

// ─────────────────────────── HTTP ───────────────────────────

async function request(url: string, init: RequestInit, timeoutMs = 15000): Promise<Response> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer: ReturnType<typeof setTimeout> | null = controller
    ? setTimeout(() => controller.abort(), timeoutMs)
    : null;
  try {
    return await fetch(url, controller ? { ...init, signal: controller.signal } : init);
  } catch {
    throw new SyncError('无法连接同步服务（请检查网络；离线时仍可正常学习）', 'network');
  } finally {
    if (timer) clearTimeout(timer);
  }
}

interface ErrorDetail {
  code: string;
  message: string;
}

async function errorDetail(res: Response): Promise<ErrorDetail> {
  let body: Record<string, unknown> | null = null;
  try {
    const j: unknown = await res.json();
    if (j && typeof j === 'object') body = j as Record<string, unknown>;
  } catch {
    // 非 JSON 错误体
  }
  return {
    code: String(body?.error_code ?? body?.code ?? body?.error ?? ''),
    message: String(body?.error_description ?? body?.msg ?? body?.error ?? body?.message ?? ''),
  };
}

function withDetail(prefix: string, status: number, d: ErrorDetail): string {
  return `${prefix}（${status}）${d.message ? `：${d.message}` : ''}`;
}

function mapAuthError(d: ErrorDetail, status: number): string {
  const s = `${d.code} ${d.message}`.toLowerCase();
  if (s.includes('invalid login credentials') || s.includes('invalid_credentials')) {
    return '邮箱或密码不正确';
  }
  if (
    s.includes('already registered') ||
    s.includes('user_already_exists') ||
    s.includes('already been registered')
  ) {
    return '该邮箱已注册，请直接登录';
  }
  if (s.includes('email not confirmed')) return '邮箱尚未验证，请先查收确认邮件';
  if (
    s.includes('password') &&
    (s.includes('at least') ||
      s.includes('should be') ||
      s.includes('weak_password') ||
      s.includes('too short'))
  ) {
    return '密码不符合要求（至少 6 位）';
  }
  if (
    s.includes('unable to validate email') ||
    s.includes('invalid format') ||
    s.includes('validation_failed')
  ) {
    return '邮箱格式不正确';
  }
  if (
    status === 429 ||
    s.includes('rate limit') ||
    s.includes('over_request_rate_limit') ||
    s.includes('over_email_send_rate_limit')
  ) {
    return '操作太频繁，请稍等片刻再试';
  }
  if (s.includes('signups not allowed') || s.includes('signup_disabled')) {
    return '当前暂未开放注册';
  }
  return withDetail('同步服务出错', status, d);
}

interface GoTrueTokenResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  expires_at?: number;
  user?: { id?: string; email?: string };
  session?: GoTrueTokenResponse;
}

function sessionFromTokenResponse(data: unknown, fallbackEmail = ''): AuthSession | null {
  if (!data || typeof data !== 'object') return null;
  const root = data as GoTrueTokenResponse;
  const o = root.access_token ? root : root.session ?? null;
  if (!o || typeof o.access_token !== 'string' || typeof o.refresh_token !== 'string') return null;
  const userId = o.user?.id ?? root.user?.id ?? '';
  const email = o.user?.email ?? root.user?.email ?? fallbackEmail;
  if (!userId) return null;
  const expiresAt =
    typeof o.expires_at === 'number'
      ? o.expires_at
      : nowSec() + (typeof o.expires_in === 'number' ? o.expires_in : 3600);
  return {
    accessToken: o.access_token,
    refreshToken: o.refresh_token,
    expiresAt,
    userId,
    email,
  };
}

function authHeaders(extra?: Record<string, string>): Record<string, string> {
  return { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json', ...extra };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 本地预校验；返回中文错误文案或 null */
export function validateCredentials(email: string, password: string): string | null {
  if (!EMAIL_RE.test(email.trim())) return '请输入正确的邮箱地址';
  if (password.length < 6) return '密码至少 6 位';
  return null;
}

// ─────────────────────────── 账号操作 ───────────────────────────

export async function signUp(email: string, password: string): Promise<{ needsEmailConfirm: boolean }> {
  ensureConfigured();
  const clean = email.trim().toLowerCase();
  const invalid = validateCredentials(clean, password);
  if (invalid) throw new SyncError(invalid, 'auth');

  const res = await request(`${SUPABASE_URL}/auth/v1/signup`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ email: clean, password }),
  });
  if (!res.ok) {
    const d = await errorDetail(res);
    throw new SyncError(mapAuthError(d, res.status), 'auth');
  }
  const data: unknown = await res.json().catch(() => null);
  const session = sessionFromTokenResponse(data, clean);
  if (!session) {
    // 项目若开启邮箱确认：注册成功但无会话
    return { needsEmailConfirm: true };
  }
  await storeSession(session);
  update({ email: session.email, userId: session.userId, lastError: null });
  return { needsEmailConfirm: false };
}

export async function signIn(email: string, password: string): Promise<void> {
  ensureConfigured();
  const clean = email.trim().toLowerCase();
  const invalid = validateCredentials(clean, password);
  if (invalid) throw new SyncError(invalid, 'auth');

  const res = await request(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ email: clean, password }),
  });
  if (!res.ok) {
    const d = await errorDetail(res);
    throw new SyncError(mapAuthError(d, res.status), 'auth');
  }
  const data: unknown = await res.json().catch(() => null);
  const session = sessionFromTokenResponse(data, clean);
  if (!session) throw new SyncError('登录响应异常，请稍后重试', 'auth');
  await storeSession(session);
  update({ email: session.email, userId: session.userId, lastError: null });
}

export async function signOut(): Promise<void> {
  const session = await loadSession();
  if (session && isSyncConfigured()) {
    try {
      await request(
        `${SUPABASE_URL}/auth/v1/logout`,
        { method: 'POST', headers: authHeaders({ Authorization: `Bearer ${session.accessToken}` }) },
        8000,
      );
    } catch {
      // 网络失败也照常退出本地登录态
    }
  }
  await storeSession(null);
  update({ email: null, userId: null, lastError: null, lastSummary: null });
}

async function refreshSession(current: AuthSession): Promise<AuthSession> {
  const res = await request(`${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ refresh_token: current.refreshToken }),
  });
  if (!res.ok) {
    await storeSession(null);
    update({ email: null, userId: null });
    throw new SyncError('登录已过期，请重新登录', 'session_expired');
  }
  const data: unknown = await res.json().catch(() => null);
  const next = sessionFromTokenResponse(data, current.email);
  if (!next) {
    await storeSession(null);
    update({ email: null, userId: null });
    throw new SyncError('登录已过期，请重新登录', 'session_expired');
  }
  await storeSession(next);
  return next;
}

// ─────────────────────────── PostgREST 读写 ───────────────────────────

const PAGE_SIZE = 1000;
const PUSH_CHUNK = 200;
/** 分页安全阀：即使服务端忽略 offset 也不会无限循环 */
const MAX_PAGES = 500;

const CARD_COLS =
  'word_id,stability,difficulty,state,schedule_status,due_at,last_review_at,reps,lapses,scheduled_days,learning_step,updated_at';
const EVENT_COLS =
  'id,session_id,question_id,word_id,root_id,type,grade,response,is_correct,response_time_ms,mode,level,hint_used,flags,confusion_word_id,attempt_count,created_at';
const SESSION_COLS = 'id,root_id,status,level,phase,state_json,started_at,finished_at,updated_at';

function restHeaders(token: string, extra?: Record<string, string>): Record<string, string> {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

async function restGetPage<T>(
  session: AuthSession,
  table: string,
  select: string,
  orderCol: string,
  offset: number,
): Promise<T[]> {
  const url = `${SUPABASE_URL}/rest/v1/${table}?select=${select}&order=${orderCol}.asc&limit=${PAGE_SIZE}&offset=${offset}`;
  const res = await request(url, { method: 'GET', headers: restHeaders(session.accessToken) });
  if (res.status === 401) throw new SyncError('登录已过期，请重新登录', 'session_expired');
  if (!res.ok) {
    const d = await errorDetail(res);
    throw new SyncError(withDetail('同步读取失败', res.status, d), 'rest');
  }
  const body: unknown = await res.json().catch(() => null);
  return Array.isArray(body) ? (body as T[]) : [];
}

async function pullPaged<T>(
  session: AuthSession,
  table: string,
  select: string,
  orderCol: string,
): Promise<T[]> {
  const out: T[] = [];
  for (let page = 0; page < MAX_PAGES; page++) {
    const rows = await restGetPage<T>(session, table, select, orderCol, page * PAGE_SIZE);
    out.push(...rows);
    if (rows.length < PAGE_SIZE) break;
  }
  return out;
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function restUpsert<T extends object>(
  session: AuthSession,
  table: string,
  onConflict: string,
  rows: T[],
  prefer: 'merge-duplicates' | 'ignore-duplicates',
): Promise<void> {
  if (rows.length === 0) return;
  const body = rows.map((r) => ({ ...r, user_id: session.userId }));
  const res = await request(`${SUPABASE_URL}/rest/v1/${table}?on_conflict=${onConflict}`, {
    method: 'POST',
    headers: restHeaders(session.accessToken, {
      Prefer: `resolution=${prefer},return=minimal`,
    }),
    body: JSON.stringify(body),
  });
  if (res.status === 401) throw new SyncError('登录已过期，请重新登录', 'session_expired');
  if (!res.ok) {
    const d = await errorDetail(res);
    throw new SyncError(withDetail('同步写入失败', res.status, d), 'rest');
  }
}

async function pushAll(
  session: AuthSession,
  plan: {
    cards: ReviewCardRow[];
    events: RecentEvent[];
    sessions: BackupSessionRow[];
    meta: SyncMetaEntry[];
  },
): Promise<void> {
  for (const part of chunk(plan.cards.map(cardToRemote), PUSH_CHUNK)) {
    await restUpsert(session, 'review_cards_remote', 'user_id,word_id', part, 'merge-duplicates');
  }
  // 事件 append-only：主键冲突直接忽略，永不覆盖
  for (const part of chunk(plan.events.map(eventToRemote), PUSH_CHUNK)) {
    await restUpsert(session, 'response_events_remote', 'user_id,id', part, 'ignore-duplicates');
  }
  for (const part of chunk(plan.sessions.map(sessionToRemote), PUSH_CHUNK)) {
    await restUpsert(session, 'sessions_remote', 'user_id,id', part, 'merge-duplicates');
  }
  for (const part of chunk(plan.meta.map(metaToRemote), PUSH_CHUNK)) {
    await restUpsert(session, 'app_meta_remote', 'user_id,key', part, 'merge-duplicates');
  }
}

// ─────────────────────────── 同步主流程 ───────────────────────────

export interface SyncOutcome {
  pulled: number;
  pushed: number;
  lastSyncAt: string;
}

async function doSync(): Promise<SyncOutcome> {
  let session = await loadSession();
  if (!session) throw new SyncError('尚未登录', 'not_signed_in');
  if (session.expiresAt - 60 <= nowSec()) session = await refreshSession(session);

  update({ syncing: true, lastError: null });
  try {
    await initStorage();
    const db = await getDb();

    // 1) 远端四表全量拉取（并行）+ 本地快照
    const [rCards, rEvents, rSessions, rMeta] = await Promise.all([
      pullPaged<RemoteCardRow>(session, 'review_cards_remote', CARD_COLS, 'word_id'),
      pullPaged<RemoteEventRow>(session, 'response_events_remote', EVENT_COLS, 'id'),
      pullPaged<RemoteSessionRow>(session, 'sessions_remote', SESSION_COLS, 'id'),
      pullPaged<RemoteMetaRow>(session, 'app_meta_remote', 'key,value,updated_at', 'key'),
    ]);
    const local = await readBackup(db);
    const metaUpdated = await getSyncMetaUpdated();

    const localMeta: SyncMetaEntry[] = [];
    for (const key of SYNC_META_KEYS) {
      const value = local.meta[key];
      if (value !== undefined) {
        localMeta.push({ key, value, updatedAt: metaUpdated[key] ?? '' });
      }
    }

    // 2) 合并（纯函数）
    const cards = mergeReviewCards(local.reviewCards, rCards.map(cardFromRemote));
    const events = mergeEvents(local.events, rEvents.map(eventFromRemote));
    const sessions = mergeSessions(local.sessions, rSessions.map(sessionFromRemote));
    const meta = mergeMeta(localMeta, rMeta.map(metaFromRemote));

    const nowIso = new Date().toISOString();
    // 本地从无时间戳的 meta 键（升级前数据）首次推送：以当前时刻作为其 LWW 时间
    const pushMeta = meta.push.map((m) => (m.updatedAt ? m : { ...m, updatedAt: nowIso }));

    // 3) 远端 → 本地（复用备份恢复的合并写库，事务内）
    const pullMetaMap: Record<string, string> = {};
    for (const m of meta.pull) pullMetaMap[m.key] = m.value;
    const pulled = cards.pull.length + events.pull.length + sessions.pull.length + meta.pull.length;
    if (pulled > 0) {
      const payload: BackupPayload = {
        format: BACKUP_FORMAT,
        version: BACKUP_VERSION,
        exportedAt: nowIso,
        meta: pullMetaMap,
        reviewCards: cards.pull,
        events: events.pull,
        sessions: sessions.pull,
      };
      await restoreBackup(db, payload);
    }

    // 记录本地 meta 修改时间：拉取项取 max(本地, 远端)；首次推送项落 now
    const stamp: Record<string, string> = { ...metaUpdated };
    let stampDirty = false;
    for (const m of meta.pull) {
      if (m.updatedAt > (stamp[m.key] ?? '')) {
        stamp[m.key] = m.updatedAt;
        stampDirty = true;
      }
    }
    for (const m of pushMeta) {
      if (!stamp[m.key] || m.updatedAt > stamp[m.key]) {
        stamp[m.key] = m.updatedAt;
        stampDirty = true;
      }
    }
    if (stampDirty) await setSyncMetaUpdated(stamp);

    // 4) 本地 → 远端
    await pushAll(session, {
      cards: cards.push,
      events: events.push,
      sessions: sessions.push,
      meta: pushMeta,
    });
    const pushed = cards.push.length + events.push.length + sessions.push.length + pushMeta.length;

    await setSyncLastAt(nowIso);
    update({
      syncing: false,
      lastError: null,
      lastSyncAt: nowIso,
      email: session.email,
      userId: session.userId,
      lastSummary: { pulled, pushed },
    });
    return { pulled, pushed, lastSyncAt: nowIso };
  } catch (e) {
    if (e instanceof SyncError && e.code === 'session_expired') {
      await storeSession(null);
      update({ email: null, userId: null });
    }
    throw e;
  }
}

let inFlight: Promise<SyncOutcome> | null = null;

/** 立即同步：未登录/未配置时抛 SyncError；并发调用复用同一 Promise */
export async function syncNow(): Promise<SyncOutcome> {
  ensureConfigured();
  if (inFlight) return inFlight;
  inFlight = doSync()
    .catch((e: unknown) => {
      update({ syncing: false, lastError: errorText(e) });
      throw e;
    })
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}

const AUTO_SYNC_MIN_INTERVAL_MS = 30_000;
let lastAutoAttemptAt = 0;

/** 静默自动同步（启动/聚焦/训练完成）：未登录/离线/失败都不抛错、不阻断学习 */
export async function maybeAutoSync(): Promise<void> {
  try {
    if (!isSyncConfigured()) return;
    const session = await loadSession();
    if (!session) return;
    const now = Date.now();
    if (now - lastAutoAttemptAt < AUTO_SYNC_MIN_INTERVAL_MS) return;
    lastAutoAttemptAt = now;
    await syncNow();
  } catch {
    // 错误已写入 snapshot.lastError（若有 UI 订阅可见）；静默吞掉
  }
}

/** 刷新快照中的登录态与上次同步时间（页面挂载/订阅前调用） */
export async function refreshAuthSnapshot(): Promise<void> {
  const session = await loadSession().catch(() => null);
  let lastSyncAt: string | null = null;
  if (session) {
    try {
      lastSyncAt = await getSyncLastAt();
    } catch {
      lastSyncAt = null;
    }
  }
  update({ email: session?.email ?? null, userId: session?.userId ?? null, lastSyncAt });
}
