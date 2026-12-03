/**
 * 已学习/未学习分区（D15 产品裁决，用户 2026-12-03 指定）：
 * 首页把词条按「未学习在前、已学习沉底」分类列出。
 *
 * 纯函数、零副作用、无 node 依赖：app/index.tsx（渲染）与 tests/（闸门）共用。
 * 完成态事实源 = src/lib/storage.ts 的 meta.completed_roots。
 */

/**
 * 将词根列表按「是否已学习」二分。
 *
 * @param roots 已按业务顺序（root.order 升序）排好的词根；顺序是未学习段的权威序
 * @param completedAtByRoot rootId → 最近一次完成时间（ISO 字符串，由 storage 提供）
 * @returns unlearned 保持入参顺序；learned 按完成时间升序 —— 更早完成在前，
 *          **最近完成的沉到列表最底**（用户指定的「完成的词根放最后」）。
 *
 * 边界（刻意行为）：
 * - 完成记录里存在、但不在 roots 中的 rootId 静默忽略（数据迁移/清库安全）
 * - 空字符串完成时间视为未学习（与 storage 的真值判断同口径）
 * - 相同完成时间按入参顺序稳定排列（ECMAScript 2019 起 Array#sort 稳定）
 */
export function partitionRootsByLearned<T extends { id: string }>(
  roots: T[],
  completedAtByRoot: Record<string, string>,
): { unlearned: T[]; learned: T[] } {
  const unlearned: T[] = [];
  const learned: Array<{ root: T; completedAt: string }> = [];

  for (const root of roots) {
    const completedAt = completedAtByRoot[root.id];
    if (completedAt) learned.push({ root, completedAt });
    else unlearned.push(root);
  }

  learned.sort((a, b) => (a.completedAt < b.completedAt ? -1 : a.completedAt > b.completedAt ? 1 : 0));

  return { unlearned, learned: learned.map((entry) => entry.root) };
}
