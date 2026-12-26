import { describe, expect, it } from 'vitest';

import {
  BACKUP_FORMAT,
  BACKUP_VERSION,
  backupFileName,
  BackupFormatError,
  parseBackup,
  readBackup,
  restoreBackup,
  type BackupDb,
  type BackupPayload,
} from '../src/lib/backup';

function samplePayload(): BackupPayload {
  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    exportedAt: '2026-12-26T08:00:00.000Z',
    meta: { daily_new_cap: '15', foundation_mode: '1' },
    reviewCards: [
      {
        wordId: 'congenital',
        stability: 3.2,
        difficulty: 5.1,
        state: 2,
        scheduleStatus: 'review',
        dueAt: '2026-12-27T00:00:00.000Z',
        lastReviewAt: '2026-12-26T00:00:00.000Z',
        reps: 3,
        lapses: 1,
        scheduledDays: 1,
        learningStep: 0,
        updatedAt: '2026-12-26T00:00:00.000Z',
      },
    ],
    events: [
      {
        id: 'e1',
        sessionId: 's1',
        questionId: 'q1',
        wordId: 'congenital',
        rootId: 'gen',
        type: 'cloze',
        grade: 1,
        response: 'congenital',
        isCorrect: true,
        responseTimeMs: 2400,
        mode: 'context',
        level: 2,
        hintUsed: false,
        flags: ['review-main'],
        confusionWordId: null,
        attemptCount: 1,
        createdAt: '2026-12-26T00:00:00.000Z',
      },
    ],
    sessions: [
      {
        id: 'sess1',
        rootId: 'gen',
        status: 'finished',
        level: 1,
        phase: 'summary',
        stateJson: '{"id":"sess1"}',
        startedAt: '2026-12-25T00:00:00.000Z',
        finishedAt: '2026-12-26T00:00:00.000Z',
        updatedAt: '2026-12-26T00:00:00.000Z',
      },
    ],
  };
}

/** 内存假库：按 SQL 关键词路由，验证 read/restore 的交互 */
function fakeDb(): { db: BackupDb; tables: Record<string, Map<string, Record<string, unknown>>> } {
  const tables = {
    meta: new Map<string, Record<string, unknown>>(),
    review_cards: new Map<string, Record<string, unknown>>(),
    response_events: new Map<string, Record<string, unknown>>(),
    sessions: new Map<string, Record<string, unknown>>(),
  };
  const db: BackupDb = {
    getAllAsync: async <T,>(sql: string, ...params: unknown[]) => {
      if (sql.includes('FROM meta')) {
        return [...tables.meta.values()]
          .filter((r) => params.includes(r.key))
          .map((r) => ({ key: r.key, value: r.value })) as unknown as T[];
      }
      if (sql.includes('FROM review_cards WHERE word_id')) {
        const r = tables.review_cards.get(String(params[0]));
        return (r ? [{ updated_at: r.updated_at }] : []) as unknown as T[];
      }
      if (sql.includes('FROM sessions WHERE id')) {
        const r = tables.sessions.get(String(params[0]));
        return (r ? [{ updated_at: r.updated_at }] : []) as unknown as T[];
      }
      if (sql.includes('FROM review_cards')) {
        return [...tables.review_cards.values()] as unknown as T[];
      }
      if (sql.includes('FROM response_events')) return [...tables.response_events.values()] as unknown as T[];
      if (sql.includes('FROM sessions')) return [...tables.sessions.values()] as unknown as T[];
      return [];
    },
    runAsync: async (sql: string, ...params: unknown[]) => {
      if (sql.includes('INSERT INTO meta')) {
        tables.meta.set(String(params[0]), { key: params[0], value: params[1] });
      } else if (sql.includes('INSERT INTO review_cards')) {
        const row = {
          word_id: params[0], stability: params[1], difficulty: params[2], state: params[3],
          schedule_status: params[4], due_at: params[5], last_review_at: params[6],
          reps: params[7], lapses: params[8], scheduled_days: params[9],
          learning_step: params[10], updated_at: params[11],
        };
        tables.review_cards.set(String(params[0]), row);
      } else if (sql.includes('INSERT OR IGNORE INTO response_events')) {
        if (tables.response_events.has(String(params[0]))) return 0;
        tables.response_events.set(String(params[0]), {
          id: params[0], session_id: params[1], question_id: params[2], word_id: params[3],
          root_id: params[4], type: params[5], grade: params[6], response: params[7],
          is_correct: params[8], response_time_ms: params[9], mode: params[10], level: params[11],
          hint_used: params[12], flags: params[13], confusion_word_id: params[14],
          attempt_count: params[15], created_at: params[16],
        });
        return 1;
      } else if (sql.includes('INSERT INTO sessions')) {
        const row = {
          id: params[0], root_id: params[1], status: params[2], level: params[3], phase: params[4],
          state_json: params[5], started_at: params[6], finished_at: params[7], updated_at: params[8],
        };
        tables.sessions.set(String(params[0]), row);
      }
      return 1;
    },
    withTransactionAsync: async (fn) => fn(),
  };
  return { db, tables };
}

describe('parseBackup', () => {
  it('合法备份可往返解析', () => {
    const p = samplePayload();
    expect(parseBackup(JSON.stringify(p))).toEqual(p);
  });

  it('拒绝非 JSON / 非本产品 / 版本不兼容', () => {
    expect(() => parseBackup('not json')).toThrow(BackupFormatError);
    expect(() => parseBackup(JSON.stringify({ format: 'other' }))).toThrow(/不是 RootVocab/);
    expect(() =>
      parseBackup(JSON.stringify({ format: BACKUP_FORMAT, version: 99 })),
    ).toThrow(/版本不兼容/);
  });

  it('字段缺失即拒绝，不半导入', () => {
    const p = samplePayload();
    const bad = { ...p, events: [{ ...p.events[0], id: undefined }] };
    expect(() => parseBackup(JSON.stringify(bad))).toThrow(/字段不完整/);
    expect(() => parseBackup(JSON.stringify({ ...p, reviewCards: 'x' }))).toThrow(/缺少复习卡片/);
  });

  it('grade 非法归零，flags 非数组归空', () => {
    const p = samplePayload();
    p.events[0].grade = 0.9 as never;
    p.events[0].flags = ['a', 1] as never;
    const parsed = parseBackup(JSON.stringify(p));
    expect(parsed.events[0].grade).toBe(0);
    expect(parsed.events[0].flags).toEqual(['a']);
  });
});

describe('restoreBackup（merge 语义）', () => {
  it('空库恢复：四张表全部写入', async () => {
    const { db, tables } = fakeDb();
    const summary = await restoreBackup(db, samplePayload());
    expect(summary).toEqual({ reviewCards: 1, events: 1, sessions: 1, meta: 2 });
    expect(tables.review_cards.get('congenital')?.stability).toBe(3.2);
    expect(tables.response_events.get('e1')?.is_correct).toBe(1);
    expect(tables.sessions.get('sess1')?.phase).toBe('summary');
    expect(tables.meta.get('daily_new_cap')).toEqual({ key: 'daily_new_cap', value: '15' });
  });

  it('幂等：重复恢复不产生重复行、不重复计数', async () => {
    const { db, tables } = fakeDb();
    await restoreBackup(db, samplePayload());
    const second = await restoreBackup(db, samplePayload());
    expect(second.reviewCards).toBe(0);
    expect(second.events).toBe(0);
    expect(second.sessions).toBe(0);
    expect(tables.review_cards.size).toBe(1);
    expect(tables.response_events.size).toBe(1);
  });

  it('本地更新的卡片不被旧备份覆盖（LWW）', async () => {
    const { db, tables } = fakeDb();
    tables.review_cards.set('congenital', {
      word_id: 'congenital',
      updated_at: '2026-12-28T00:00:00.000Z',
    });
    const summary = await restoreBackup(db, samplePayload());
    expect(summary.reviewCards).toBe(0);
    expect(tables.review_cards.get('congenital')?.updated_at).toBe('2026-12-28T00:00:00.000Z');
  });

  it('备份更新的卡片覆盖本地', async () => {
    const { db, tables } = fakeDb();
    tables.review_cards.set('congenital', {
      word_id: 'congenital',
      updated_at: '2026-12-20T00:00:00.000Z',
    });
    const summary = await restoreBackup(db, samplePayload());
    expect(summary.reviewCards).toBe(1);
    expect(tables.review_cards.get('congenital')?.updated_at).toBe('2026-12-26T00:00:00.000Z');
  });

  it('并集：本地已有事件保留，备份事件追加', async () => {
    const { db, tables } = fakeDb();
    tables.response_events.set('local-e', { id: 'local-e' });
    const summary = await restoreBackup(db, samplePayload());
    expect(summary.events).toBe(1);
    expect(tables.response_events.has('local-e')).toBe(true);
    expect(tables.response_events.has('e1')).toBe(true);
  });
});

describe('readBackup', () => {
  it('读出的结构与导入解析兼容（往返一致）', async () => {
    const { db } = fakeDb();
    const payload = samplePayload();
    await restoreBackup(db, payload);
    const re = await readBackup(db, new Date(payload.exportedAt));
    expect(parseBackup(JSON.stringify(re))).toEqual(payload);
  });

  it('备份文件名带日期', () => {
    expect(backupFileName(new Date(2026, 0, 5))).toBe('rootvocab-backup-2026-01-05.json');
  });
});
