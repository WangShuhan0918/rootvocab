/**
 * SQLite DDL 唯一事实源（D15 存储层 + D22 3a 复习调度）。
 *
 * 为什么单独成模块：expo-sqlite 在 node/vitest 环境不可 import（原生模块解析失败），
 * 把 DDL 放在无 native 依赖的纯字符串模块里，tests/ 才能直接校验迁移内容。
 * storage.ts 是唯一消费方；新增表一律走 CREATE TABLE IF NOT EXISTS（在线升级安全）。
 */
export const SCHEMA_SQL = `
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

-- D22 3a：FSRS 调度卡片（ts-fsrs FSRS-6 Card 的持久化镜像）。
-- word_id 与 ts-fsrs cardId 同值（播种时显式传入），故不单设 card_id 列。
-- state 为 FSRS 数值态：0 New / 1 Learning / 2 Review / 3 Relearning
-- （schema.ts 的 ReviewCard.state 是字符串态，落库用 FSRS 原生数值，映射在 fsrs.ts）。
CREATE TABLE IF NOT EXISTS review_cards (
  word_id TEXT PRIMARY KEY,
  stability REAL NOT NULL,
  difficulty REAL NOT NULL,
  state INTEGER NOT NULL,
  schedule_status TEXT NOT NULL,
  due_at TEXT NOT NULL,
  last_review_at TEXT,
  reps INTEGER NOT NULL,
  lapses INTEGER NOT NULL,
  scheduled_days INTEGER NOT NULL,
  learning_step INTEGER NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_review_cards_due ON review_cards(due_at);
`;
