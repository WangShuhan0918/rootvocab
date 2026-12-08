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

/**
 * review_cards 在线迁移条目（2026-12-08 网页报错修复）。
 *
 * 背景：`CREATE TABLE IF NOT EXISTS` 不会修改已存在的表。实测有浏览器库建于
 * D22 3a 开发期的中间版本，`review_cards` 缺 `schedule_status` 一列——
 * 首页计划读取（显式列 SELECT）失败被 fail-soft 吞成「面板降级」，
 * session 保存时 INSERT 报 `table review_cards has no column named schedule_status`
 * 无人捕获，直接弹 Expo 错误页。
 *
 * 机制：`PRAGMA table_info(review_cards)` 得到现有列集合，交 `reviewCardMigrationSql`
 * 产出待执行 SQL：缺失列执行 ALTER（NOT NULL 列必须带 DEFAULT，SQLite 对已有行的要求）
 * + 可选 repairSql 用表内其他列回填语义值（ALTER 的 DEFAULT 只能是常量）。
 *
 * 扩展约定：word_id 是主键，任何 review_cards 表必有它，不列于此；将来若观察到
 * 新的缺列报错，按「INSERT 列表中第一个缺失列」判定后在此追加——只迁移有实证的列，
 * 不为未见过的列猜默认值（stability / due_at 等猜错会直接坏 FSRS 调度）。
 */
export interface ReviewCardMigration {
  /** 缺失即触发的列名 */
  column: string;
  /** ALTER TABLE ... ADD COLUMN（NOT NULL 必须带 DEFAULT） */
  alterSql: string;
  /** ALTER 后的回填语句（用已有列推导语义正确的值） */
  repairSql?: string;
}

export const REVIEW_CARD_MIGRATIONS: readonly ReviewCardMigration[] = [
  {
    column: 'schedule_status',
    // ts-fsrs FsrsCard.scheduleStatus 域：'new' | 'learning' | 'review'
    alterSql: `ALTER TABLE review_cards ADD COLUMN schedule_status TEXT NOT NULL DEFAULT 'learning'`,
    // 已有行按 FSRS 数值态回填：0 New / 1 Learning / 2 Review / 3 Relearning→learning
    repairSql: `UPDATE review_cards SET schedule_status =
      CASE state WHEN 0 THEN 'new' WHEN 2 THEN 'review' ELSE 'learning' END`,
  },
];

/**
 * 纯函数：给定 review_cards 现有列集合，返回有序待执行 SQL（无缺失 → 空数组）。
 * storage.ts 负责 PRAGMA + 执行；本函数与迁移条目同在无 native 依赖模块中，供 tests 断言。
 */
export function reviewCardMigrationSql(existingColumns: ReadonlySet<string>): string[] {
  const sql: string[] = [];
  for (const m of REVIEW_CARD_MIGRATIONS) {
    if (existingColumns.has(m.column)) continue;
    sql.push(m.alterSql);
    if (m.repairSql) sql.push(m.repairSql);
  }
  return sql;
}
