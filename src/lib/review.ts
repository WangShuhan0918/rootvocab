/**
 * 每日复习计划——存储胶水（D22 · 3a）。
 * 唯一职责：读 review_cards + 调纯函数核 assembleDailyPlan。
 * 测试只测 review-plan.ts（无 native 依赖）；本模块由首页消费。
 */
import type { DataBundle } from './data';
import { listReviewCards } from './storage';
import {
  assembleDailyPlan,
  DAILY_NEW_CAP,
  DAILY_REVIEW_CAP,
  type DailyReviewPlan,
} from './review-plan';

export { DAILY_NEW_CAP, DAILY_REVIEW_CAP };
export type { DailyReviewPlan };

/** 首页 focus 时构建今日计划；DB 不可用时向上抛，由调用方降级为仅浏览 */
export async function buildDailyReviewPlan(
  bundle: DataBundle,
  completedRoots: Record<string, string>,
  now: Date = new Date(),
): Promise<DailyReviewPlan> {
  const rows = await listReviewCards();
  return assembleDailyPlan({
    rows,
    now,
    wordsByRoot: bundle.wordsByRoot,
    rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
    completedRoots,
  });
}
