import type { ReviewStatus } from '../src/types/schema';

/**
 * 根核验台账（app 扩展数据，schema.ts 冻结）。
 *
 * 一行 = 一个词根的 B 车道/祖传签署状态。缺省语义：**不在台账 = ai-draft**
 * （fail-safe，宁可多报不可漏报）。
 *
 * 本产品只使用 'verified' | 'ai-draft' 两种状态：
 *  - verified：教学车道已签署（B 车道外包或祖传豁免），不带 amber 徽章、不产 root.* warning；
 *  - ai-draft：主干未外包核验，仅作教学骨架，必须带 amber 声明。
 *
 * lane 记录签署依据：
 *  - grandfathered-phase0：首批教学车道已签，第五轮裁决祖传豁免（B 车道未执行，属已知缺口）；
 *  - B-outsourced：B 车道外包核验已执行（当前尚无）。
 */
export interface RootStatusEntry {
  rootId: string;
  status: ReviewStatus;
  lane: 'grandfathered-phase0' | 'B-outsourced';
  checkedBy?: string;
  checkedAt?: string;
  note?: string;
}

const GRANDFATHERED_NOTE =
  '首批教学车道已签；B 车道外包未执行，第五轮裁决祖传豁免（账本 lane 可追溯）';

/** 核验台账：一行 = 一个根的 B 车道/祖传签署状态。缺省 = ai-draft。 */
export const ROOT_STATUSES: RootStatusEntry[] = [
  {
    rootId: 'gen',
    status: 'verified',
    lane: 'grandfathered-phase0',
    checkedBy: 'maintainer@plan-approval-round5',
    checkedAt: '2026-12-01',
    note: GRANDFATHERED_NOTE,
  },
  {
    rootId: 'nat',
    status: 'verified',
    lane: 'grandfathered-phase0',
    checkedBy: 'maintainer@plan-approval-round5',
    checkedAt: '2026-12-01',
    note: GRANDFATHERED_NOTE,
  },
  {
    rootId: 'cog',
    status: 'verified',
    lane: 'grandfathered-phase0',
    checkedBy: 'maintainer@plan-approval-round5',
    checkedAt: '2026-12-01',
    note: GRANDFATHERED_NOTE,
  },
  {
    rootId: 'spect',
    status: 'ai-draft',
    lane: 'B-outsourced',
    note: 'batch #2 骨架（originForm/coreImage/spec-spect 关系）待 B 车道核验',
  },
];

/** 按 rootId 取台账条目（缺省 = undefined → 视为 ai-draft） */
export function getRootStatusEntry(
  rootId: string,
  entries: RootStatusEntry[] = ROOT_STATUSES,
): RootStatusEntry | undefined {
  return entries.find((e) => e.rootId === rootId);
}
