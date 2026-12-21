/**
 * 每日复习计划——存储胶水（D22 · 3a + D23 · 学习计划 + D26 · 启蒙模式）。
 * 唯一职责：读 review_cards + 设置 + 今日用量，调纯函数核 assembleDailyPlan。
 * 测试只测 review-plan.ts（无 native 依赖）；本模块由首页/计划页/复习页消费。
 */
import { FOUNDATION_ROOT_IDS } from '../../data/root-tiers';
import type { DataBundle } from './data';
import {
  DAILY_NEW_CAP,
  DAILY_REVIEW_CAP,
  assembleDailyPlan,
  buildStudyGate,
  isDueForPlan,
  type DailyReviewPlan,
  type StudyGate,
} from './review-plan';
import { getDailyNewUsage, getSettings, listReviewCards } from './storage';

export { DAILY_NEW_CAP, DAILY_REVIEW_CAP };
export type { DailyReviewPlan, StudyGate };

/** 启蒙根集合（模块级派生一次；data 常量不可变） */
const FOUNDATION_SET: ReadonlySet<string> = new Set(FOUNDATION_ROOT_IDS);

/** 首页/计划页 focus 时构建今日计划；DB 不可用时向上抛，由调用方降级为仅浏览 */
export async function buildDailyReviewPlan(
  bundle: DataBundle,
  completedRoots: Record<string, string>,
  now: Date = new Date(),
): Promise<DailyReviewPlan> {
  const [rows, settings, newUsedToday] = await Promise.all([
    listReviewCards(),
    getSettings(),
    getDailyNewUsage(now),
  ]);
  return assembleDailyPlan({
    rows,
    now,
    wordsByRoot: bundle.wordsByRoot,
    rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
    completedRoots,
    newCap: settings.dailyNewCap,
    reviewCap: DAILY_REVIEW_CAP,
    newUsedToday,
    // D26 启蒙模式：设置开关 + 启蒙根集合（纯函数核内裁决完成即自动解锁）
    foundationMode: settings.foundationMode,
    foundationRootIds: FOUNDATION_SET,
  });
}

/**
 * 学习计划闸门快照（D23）——不装配完整计划，故不需要词库 bundle。
 * 用途：/quiz 新建会话前的「先复习 / 配额已满」拦截，及复习收口页判断能否接学新词。
 * 口径与 assembleDailyPlan 的 gate 字段同源（isDueForPlan + 同一配额公式），
 * 保证两处对「现在能不能学新词」的裁决一致。
 */
export async function checkStudyGate(now: Date = new Date()): Promise<StudyGate> {
  const [rows, settings, newUsed] = await Promise.all([
    listReviewCards(),
    getSettings(),
    getDailyNewUsage(now),
  ]);
  const dueCount = rows.filter((r) => isDueForPlan(r, now)).length;
  const queueCount = Math.min(dueCount, DAILY_REVIEW_CAP);
  const backlog = Math.max(0, dueCount - DAILY_REVIEW_CAP);
  const newCap = backlog > 0 ? 0 : Math.max(0, settings.dailyNewCap - newUsed);
  return buildStudyGate({
    dueCount,
    queueCount,
    newUsed,
    configuredNewCap: settings.dailyNewCap,
    newCap,
  });
}
