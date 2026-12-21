/**
 * 复习会话收口——纯函数核。
 *
 * 只聚合「一次复习访问」的 response_events，不碰 SQLite / RN / 时钟。
 * `storage.getReviewSessionSummary` 负责读库并映射成 ReviewEventRow，再调用本模块。
 *
 * event.role 由 flags 编码（见 events.recordReviewResponse）：
 * - review-main = 主测（唯一裁决 FSRS 的环节）
 * - review-e2zh = 看英文选中文巩固题（仅练习，不写排期；D26 起取代 review-zh2e，
 *   历史 zh2e 事件仍按巩固题聚合——两者都是看过解析前后的释义方向练习）
 * - 其余 review-aux = 条件辅测（拼写 / 辨析，仅练习）
 */
export interface ReviewEventRow {
  wordId: string | null;
  rootId: string | null;
  type: string | null;
  grade: number;
  isCorrect: boolean;
  responseTimeMs: number;
  flags: readonly string[];
  createdAt: string;
}

export interface ReviewSessionSummaryWord {
  wordId: string;
  rootId: string;
  mainCorrect: boolean | null;
  auxCorrect: boolean | null;
  e2zhCorrect: boolean | null;
  relearn: boolean;
  wrong: boolean;
  attempts: number;
  lastAt: string;
}

export interface ReviewSessionSummary {
  sessionId: string;
  totalWords: number;
  correct: number;
  wrong: number;
  relearn: number;
  auxCount: number;
  auxCorrect: number;
  e2zhCount: number;
  e2zhCorrect: number;
  startedAt: string | null;
  finishedAt: string | null;
  words: ReviewSessionSummaryWord[];
}

type Accumulator = {
  wordId: string;
  rootId: string;
  mainCorrect: boolean | null;
  auxCorrect: boolean | null;
  e2zhCorrect: boolean | null;
  relearn: boolean;
  attempts: number;
  lastAt: string;
};

/**
 * 按 wordId 汇总一次复习访问。
 * 事件顺序由调用方保证（created_at ASC）；同一词的多个事件按出现顺序合并。
 */
export function summarizeReviewEvents(
  sessionId: string,
  events: readonly ReviewEventRow[],
): ReviewSessionSummary {
  const byWord = new Map<string, Accumulator>();
  let startedAt: string | null = null;
  let finishedAt: string | null = null;
  let auxCount = 0;
  let auxCorrect = 0;
  let e2zhCount = 0;
  let e2zhCorrect = 0;

  for (const event of events) {
    if (!event.wordId) continue;
    // D26：review-e2zh 现行 flag；review-zh2e 为历史事件（zh2e 时期），同属巩固题
    const isE2zh = event.flags.includes('review-e2zh') || event.flags.includes('review-zh2e');
    const isMain = event.flags.includes('review-main');
    const isAux = !isE2zh && !isMain;

    let item = byWord.get(event.wordId);
    if (!item) {
      item = {
        wordId: event.wordId,
        rootId: event.rootId ?? '',
        mainCorrect: null,
        auxCorrect: null,
        e2zhCorrect: null,
        relearn: false,
        attempts: 0,
        lastAt: event.createdAt,
      };
      byWord.set(event.wordId, item);
    }
    item.attempts += 1;
    item.lastAt = event.createdAt;

    if (startedAt === null || event.createdAt < startedAt) startedAt = event.createdAt;
    if (finishedAt === null || event.createdAt > finishedAt) finishedAt = event.createdAt;

    if (isMain) {
      item.mainCorrect = event.isCorrect;
      // grade < 1 = 蒙对 / 快速点击被降分；mapResponseToRating 会把它判成 Again
      item.relearn = !event.isCorrect || event.grade < 1;
    } else if (isE2zh) {
      item.e2zhCorrect = event.isCorrect;
      e2zhCount += 1;
      if (event.isCorrect) e2zhCorrect += 1;
    } else if (isAux) {
      item.auxCorrect = event.isCorrect;
      auxCount += 1;
      if (event.isCorrect) auxCorrect += 1;
    }
  }

  const words: ReviewSessionSummaryWord[] = [...byWord.values()].map((word) => ({
    wordId: word.wordId,
    rootId: word.rootId,
    mainCorrect: word.mainCorrect,
    auxCorrect: word.auxCorrect,
    e2zhCorrect: word.e2zhCorrect,
    relearn: word.relearn,
    wrong:
      word.relearn ||
      word.mainCorrect === false ||
      word.auxCorrect === false ||
      word.e2zhCorrect === false,
    attempts: word.attempts,
    lastAt: word.lastAt,
  }));

  const totalWords = words.filter((word) => word.mainCorrect !== null).length;
  const correct = words.filter((word) => word.mainCorrect === true).length;
  const wrong = words.filter((word) => word.wrong).length;

  return {
    sessionId,
    totalWords,
    correct,
    wrong,
    relearn: words.filter((word) => word.relearn).length,
    auxCount,
    auxCorrect,
    e2zhCount,
    e2zhCorrect,
    startedAt,
    finishedAt,
    words,
  };
}
