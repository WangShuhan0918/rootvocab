import { describe, expect, it } from 'vitest';

import { REVIEW_CARD_MIGRATIONS, reviewCardMigrationSql, SCHEMA_SQL } from '../src/lib/storage-schema';

/**
 * review_cards 迁移结构守卫（D22 3a）。
 * expo-sqlite 在 node 环境不可 import，故 DDL 抽在无 native 依赖的
 * storage-schema.ts，这里对「表存在 + 列齐全 + 索引齐全」做硬断言，
 * 防止后续改动静默丢列（列缺失会导致 upsert/队列查询运行时才炸）。
 */
describe('review_cards 迁移（D22 3a）', () => {
  it('建表语句存在，主键为 word_id', () => {
    expect(SCHEMA_SQL).toContain('CREATE TABLE IF NOT EXISTS review_cards');
    expect(SCHEMA_SQL).toMatch(/word_id TEXT PRIMARY KEY/);
  });

  it('12 列齐全（对应 ReviewCardRow）', () => {
    const columns = [
      'word_id TEXT PRIMARY KEY',
      'stability REAL NOT NULL',
      'difficulty REAL NOT NULL',
      'state INTEGER NOT NULL',
      'schedule_status TEXT NOT NULL',
      'due_at TEXT NOT NULL',
      'last_review_at TEXT',
      'reps INTEGER NOT NULL',
      'lapses INTEGER NOT NULL',
      'scheduled_days INTEGER NOT NULL',
      'learning_step INTEGER NOT NULL',
      'updated_at TEXT NOT NULL',
    ];
    const tableBody = SCHEMA_SQL.slice(
      SCHEMA_SQL.indexOf('CREATE TABLE IF NOT EXISTS review_cards'),
      SCHEMA_SQL.indexOf('idx_review_cards_due'),
    );
    for (const col of columns) expect(tableBody).toContain(col);
  });

  it('due 索引存在（队列按 due 扫描）', () => {
    expect(SCHEMA_SQL).toContain('CREATE INDEX IF NOT EXISTS idx_review_cards_due ON review_cards(due_at)');
  });

  it('既有表 DDL 未被抽离过程破坏', () => {
    expect(SCHEMA_SQL).toContain('CREATE TABLE IF NOT EXISTS sessions');
    expect(SCHEMA_SQL).toContain('CREATE TABLE IF NOT EXISTS response_events');
    expect(SCHEMA_SQL).toContain('CREATE TABLE IF NOT EXISTS meta');
    expect(SCHEMA_SQL).toContain('idx_sessions_status');
    expect(SCHEMA_SQL).toContain('idx_events_created');
  });
});

/**
 * review_cards 在线迁移（2026-12-08）：缺列报错修复。
 * 背景：有浏览器库建于 D22 3a 开发期中间版本，表缺 schedule_status——
 * SELECT 被首页 fail-soft 吞成面板降级，session 保存的 INSERT 直接弹错误页。
 * 迁移产出是纯函数，此处断言 SQL 形态；expo-sqlite 不可 node import，
 * 执行端（PRAGMA + execAsync）在 storage.initStorage，由代码评审与 Web 手测覆盖。
 */
describe('review_cards 在线迁移（2026-12-08）', () => {
  const FULL_COLUMNS = new Set([
    'word_id', 'stability', 'difficulty', 'state', 'schedule_status', 'due_at',
    'last_review_at', 'reps', 'lapses', 'scheduled_days', 'learning_step', 'updated_at',
  ]);

  it('列齐全 → 零 SQL（新库与正常库无副作用）', () => {
    expect(reviewCardMigrationSql(FULL_COLUMNS)).toEqual([]);
  });

  it('缺 schedule_status → ALTER 必带 NOT NULL DEFAULT，随后按 state 回填', () => {
    const legacy = new Set(FULL_COLUMNS);
    legacy.delete('schedule_status');
    const sql = reviewCardMigrationSql(legacy);
    expect(sql).toHaveLength(2);
    expect(sql[0]).toContain('ALTER TABLE review_cards ADD COLUMN schedule_status');
    expect(sql[0]).toMatch(/NOT NULL DEFAULT '[a-z]+'$/);
    expect(sql[1]).toContain("CASE state WHEN 0 THEN 'new'");
    expect(sql[1]).toContain("WHEN 2 THEN 'review'");
  });

  it('回填值域落在 ts-fsrs scheduleStatus 域 {new,learning,review} 内', () => {
    const domain = ['new', 'learning', 'review'];
    for (const m of REVIEW_CARD_MIGRATIONS) {
      const vals = [...(m.repairSql ?? '').matchAll(/THEN '([a-z]+)'/g)].map((x) => x[1]);
      for (const v of vals) expect(domain).toContain(v);
    }
  });

  it('主键 word_id 不可经 ALTER 添加，不列为迁移对象；默认不猜未见证列', () => {
    expect(REVIEW_CARD_MIGRATIONS.map((m) => m.column)).not.toContain('word_id');
  });
});
