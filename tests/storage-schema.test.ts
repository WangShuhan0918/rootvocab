import { describe, expect, it } from 'vitest';

import { SCHEMA_SQL } from '../src/lib/storage-schema';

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
