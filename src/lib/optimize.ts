/**
 * 调度参数自学习——纯函数层（D22 裁决 ⑤ / 3c-4）。
 *
 * 架构红线：本模块**不 import `@open-spaced-repetition/binding`**——那是 Node 原生模块，
 * 进 Metro 会让 native 构建炸。训练只发生在 Node CLI（scripts/optimize-fsrs.ts）；
 * app 侧只做三件事：统计门槛进度、导出复习日志 JSON、校验导入的权重（交 storage 落库）。
 *
 * 口径（对应 D22 原话）：
 *  - 「有效评分」= **非辅测**的 response_events——辅测不参与排期，自然也不训练调度器
 *  - 评分折算 = `mapResponseToRating`（与实际施加到 FSRS 的映射同源）
 *  - 序列 = 按 word 分组、`created_at` 升序；CLI 展开为滑动前缀 item，
 *    首条 deltaT=0，且跳过「前缀内无任何 deltaT>0」的 item
 *    （binding 对全 0 deltaT item 是**原生 panic**而非抛错，必须在 JS 侧拦死）
 */
import { isValidWeights, mapResponseToRating } from './fsrs';
import type { RecentEvent } from './storage';

/** D22 裁决 ⑤：达到此评分数才启动个性化调权 */
export const OPTIMIZE_THRESHOLD = 1000;
/** 导出文件版本（与 CLI 契约） */
export const OPTIMIZE_EXPORT_VERSION = 1;
export const FSRS_MODEL = 'FSRS-6';
/** 导出事件上限（与 storage.countValidRatingEvents 的计数在该范围内一致） */
export const EXPORT_EVENT_LIMIT = 50_000;

export interface ExportReviewLog {
  version: typeof OPTIMIZE_EXPORT_VERSION;
  model: typeof FSRS_MODEL;
  /** 全部有效评分（按词分组序 + 时间升序平铺） */
  events: Array<{ wordId: string; rating: number; createdAt: string }>;
  /** 人读统计 */
  stats: { ratings: number; words: number; trainableItems: number };
}

/** 辅测事件（flags 含 review-aux）不进调度、不进训练 */
export function isAuxEvent(e: Pick<RecentEvent, 'flags'>): boolean {
  return e.flags.includes('review-aux');
}

/** 单事件 → FSRS 评分（与施加到卡片的折算同源） */
export function eventRating(
  e: Pick<RecentEvent, 'isCorrect' | 'hintUsed' | 'grade' | 'responseTimeMs'>,
): number {
  return mapResponseToRating({
    isCorrect: e.isCorrect,
    grade: e.grade,
    hintUsed: e.hintUsed,
    responseTimeMs: e.responseTimeMs,
  });
}

export interface RatingSequence {
  wordId: string;
  ratings: Array<{ rating: number; createdAt: string }>;
}

/** 有效评分序列：剔辅测，按词分组，组内时间升序（稳定） */
export function buildRatingSequences(
  events: readonly RecentEvent[],
): RatingSequence[] {
  const byWord = new Map<string, Array<{ rating: number; createdAt: string }>>();
  for (const e of events) {
    if (isAuxEvent(e) || !e.wordId) continue;
    const list = byWord.get(e.wordId) ?? [];
    list.push({ rating: eventRating(e), createdAt: e.createdAt });
    byWord.set(e.wordId, list);
  }
  const out: RatingSequence[] = [];
  for (const [wordId, ratings] of byWord) {
    ratings.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    out.push({ wordId, ratings });
  }
  return out;
}

/** 累计有效评分数（「N / 1000」进度分子） */
export function countRatings(events: readonly RecentEvent[]): number {
  return buildRatingSequences(events).reduce((n, s) => n + s.ratings.length, 0);
}

/**
 * 可训练 item 数 = Σ(max(0, 词评分数 − 1))。
 * 每词首条评分无法构成 item（deltaT 只能是 0，binding 会 panic），
 * 故 1000 次评分 ≈ 1000 − 词数 个可训练样本。
 */
export function countTrainableItems(sequences: readonly RatingSequence[]): number {
  return sequences.reduce((n, s) => n + Math.max(0, s.ratings.length - 1), 0);
}

/** 生成 CLI 训练输入（app → 文件 → Node CLI） */
export function buildExport(events: readonly RecentEvent[]): ExportReviewLog {
  const sequences = buildRatingSequences(events);
  return {
    version: OPTIMIZE_EXPORT_VERSION,
    model: FSRS_MODEL,
    events: sequences.flatMap((s) =>
      s.ratings.map((r) => ({ wordId: s.wordId, ...r })),
    ),
    stats: {
      ratings: countRatings(events),
      words: sequences.length,
      trainableItems: countTrainableItems(sequences),
    },
  };
}

export function formatExport(events: readonly RecentEvent[]): string {
  return `${JSON.stringify(buildExport(events), null, 2)}\n`;
}

/** 门槛进度（设置页进度条与可用态） */
export function optimizeProgress(ratingCount: number): {
  ready: boolean;
  percent: number;
} {
  return {
    ready: ratingCount >= OPTIMIZE_THRESHOLD,
    percent: Math.min(100, Math.round((ratingCount / OPTIMIZE_THRESHOLD) * 100)),
  };
}

/**
 * 解析「导入优化权重」输入：接受权重数组，或 CLI 输出对象（`{weights: [...]}`）。
 * 非法一律抛中文可读错误（设置页直接展示，不落库）。
 */
export function parseOptimizedWeights(text: string): number[] {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error('不是合法 JSON');
  }
  let candidate: unknown;
  if (Array.isArray(raw)) {
    candidate = raw;
  } else if (raw && typeof raw === 'object' && 'weights' in raw) {
    candidate = (raw as { weights: unknown }).weights;
  } else {
    throw new Error('需为权重数组，或含 weights 字段的 CLI 输出对象');
  }
  if (!isValidWeights(candidate)) {
    const len = Array.isArray(candidate) ? candidate.length : typeof candidate;
    throw new Error(`须 21 条有限正数（FSRS-6），当前 ${String(len)}`);
  }
  return candidate;
}
