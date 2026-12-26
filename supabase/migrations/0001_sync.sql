-- RootVocab 阶段 1：账号 + 跨设备同步远端表（Supabase / Postgres）
--
-- 约定：
-- - 四张表按 user_id = auth.uid() 全表 RLS，只有登录用户能读写自己的行；
-- - 时间列一律 text（与本地 SQLite 的 ISO 8601 UTC 字符串逐字节一致），
--   合并用字符串比较即可，不在传输层做时区归一化；
-- - 主键均含 user_id，客户端 upsert 用 onConflict 对应主键列；
-- - 幂等：重复执行不报错（create table if not exists + drop policy if exists）。
-- 应用方式：Supabase Dashboard → SQL Editor 粘贴执行，或 psycopg2 连池化地址执行。

-- ─────────────────────── 1. 复习卡片（FSRS 调度镜像） ───────────────────────
create table if not exists public.review_cards_remote (
  user_id uuid not null references auth.users(id) on delete cascade,
  word_id text not null,
  stability double precision not null,
  difficulty double precision not null,
  state integer not null,
  schedule_status text not null,
  due_at text not null,
  last_review_at text,
  reps integer not null default 0,
  lapses integer not null default 0,
  scheduled_days integer not null default 0,
  learning_step integer not null default 0,
  updated_at text not null,
  primary key (user_id, word_id)
);

-- ─────────────────────── 2. 答题事件（append-only 并集） ───────────────────────
create table if not exists public.response_events_remote (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null,
  session_id text not null,
  question_id text not null,
  word_id text,
  root_id text,
  type text,
  grade double precision not null,
  response text,
  is_correct integer not null,
  response_time_ms integer not null,
  mode text,
  level integer,
  hint_used integer not null default 0,
  flags text,
  confusion_word_id text,
  attempt_count integer,
  created_at text not null,
  primary key (user_id, id)
);

-- ─────────────────────── 3. 会话（只同步 finished） ───────────────────────
create table if not exists public.sessions_remote (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null,
  root_id text not null,
  status text not null,
  level integer not null,
  phase text not null,
  state_json text not null,
  started_at text not null,
  finished_at text,
  updated_at text not null,
  primary key (user_id, id)
);

-- ─────────────────────── 4. 同步设置（meta 键值） ───────────────────────
create table if not exists public.app_meta_remote (
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null,
  value text not null,
  updated_at text not null,
  primary key (user_id, key)
);

-- ─────────────────────── RLS：每张表 4 条 own 策略 ───────────────────────
alter table public.review_cards_remote enable row level security;
alter table public.response_events_remote enable row level security;
alter table public.sessions_remote enable row level security;
alter table public.app_meta_remote enable row level security;

drop policy if exists "review_cards_remote_select_own" on public.review_cards_remote;
create policy "review_cards_remote_select_own" on public.review_cards_remote
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "review_cards_remote_insert_own" on public.review_cards_remote;
create policy "review_cards_remote_insert_own" on public.review_cards_remote
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "review_cards_remote_update_own" on public.review_cards_remote;
create policy "review_cards_remote_update_own" on public.review_cards_remote
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "review_cards_remote_delete_own" on public.review_cards_remote;
create policy "review_cards_remote_delete_own" on public.review_cards_remote
  for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "response_events_remote_select_own" on public.response_events_remote;
create policy "response_events_remote_select_own" on public.response_events_remote
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "response_events_remote_insert_own" on public.response_events_remote;
create policy "response_events_remote_insert_own" on public.response_events_remote
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "response_events_remote_update_own" on public.response_events_remote;
create policy "response_events_remote_update_own" on public.response_events_remote
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "response_events_remote_delete_own" on public.response_events_remote;
create policy "response_events_remote_delete_own" on public.response_events_remote
  for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "sessions_remote_select_own" on public.sessions_remote;
create policy "sessions_remote_select_own" on public.sessions_remote
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "sessions_remote_insert_own" on public.sessions_remote;
create policy "sessions_remote_insert_own" on public.sessions_remote
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "sessions_remote_update_own" on public.sessions_remote;
create policy "sessions_remote_update_own" on public.sessions_remote
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "sessions_remote_delete_own" on public.sessions_remote;
create policy "sessions_remote_delete_own" on public.sessions_remote
  for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "app_meta_remote_select_own" on public.app_meta_remote;
create policy "app_meta_remote_select_own" on public.app_meta_remote
  for select to authenticated using (auth.uid() = user_id);
drop policy if exists "app_meta_remote_insert_own" on public.app_meta_remote;
create policy "app_meta_remote_insert_own" on public.app_meta_remote
  for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "app_meta_remote_update_own" on public.app_meta_remote;
create policy "app_meta_remote_update_own" on public.app_meta_remote
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "app_meta_remote_delete_own" on public.app_meta_remote;
create policy "app_meta_remote_delete_own" on public.app_meta_remote
  for delete to authenticated using (auth.uid() = user_id);

-- ─────────────────────── 权限：仅 authenticated 可读写，anon 无权限 ───────────────────────
revoke all on public.review_cards_remote from anon;
revoke all on public.response_events_remote from anon;
revoke all on public.sessions_remote from anon;
revoke all on public.app_meta_remote from anon;

grant select, insert, update, delete on public.review_cards_remote to authenticated;
grant select, insert, update, delete on public.response_events_remote to authenticated;
grant select, insert, update, delete on public.sessions_remote to authenticated;
grant select, insert, update, delete on public.app_meta_remote to authenticated;
