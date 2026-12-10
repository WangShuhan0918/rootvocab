/// <reference types="node" />
/**
 * 根核验台账同步器（D15 M3）：npx tsx scripts/sync-root-status.ts [--apply]
 * （或 npm run batch:sync-root-status [--apply]）
 *
 * 合并语义：
 *  - 在编 260 根清单（ROOTS_SAMPLE）为基准；已有条目**原样保留**（verified 只增不减）；
 *  - 缺失根批量补 {status:'ai-draft', lane:'pending-B'}（fail-safe）；
 *  - 不在冻结清单的孤儿条目不写入，单独报告。
 * --apply 前为 dry-run（只打印计划）。
 *
 * 红线：无 new Date()；渲染确定性（同计划同文件）；只写 data/root-status.ts。
 */
import { writeFile } from 'node:fs/promises';

import { ROOTS_SAMPLE } from '../data/roots.sample';
import type { RootStatusEntry } from '../data/root-status';
import { ROOT_STATUSES } from '../data/root-status';
import { ROUND_ID } from './pipeline-config';

const OUT = 'data/root-status.ts';
const PENDING_LANES_NOTE = 'M3 批量入账：B 车道待执行（fail-safe ai-draft）';

export interface SyncPlan {
  entries: RootStatusEntry[];
  added: string[];
  preservedVerified: string[];
  orphans: string[];
}

/** 合并计划（纯，可测）：冻结清单序，已有原样、缺失补 pending-B */
export function planRootStatusSync(
  roots: readonly { id: string }[],
  existing: readonly RootStatusEntry[],
): SyncPlan {
  const byId = new Map(existing.map((e) => [e.rootId, e]));
  const rootIds = new Set(roots.map((r) => r.id));
  const entries: RootStatusEntry[] = [];
  const added: string[] = [];
  const preservedVerified: string[] = [];

  for (const root of roots) {
    const cur = byId.get(root.id);
    if (cur) {
      entries.push({ ...cur });
      if (cur.status === 'verified') preservedVerified.push(root.id);
    } else {
      entries.push({ rootId: root.id, status: 'ai-draft', lane: 'pending-B', note: PENDING_LANES_NOTE });
      added.push(root.id);
    }
  }

  const orphans = existing.filter((e) => !rootIds.has(e.rootId)).map((e) => e.rootId);
  return { entries, added, preservedVerified, orphans };
}

// ─────────────────────── 渲染 ───────────────────────

const GRANDFATHERED_NOTE =
  '首批教学车道已签；B 车道外包未执行，第五轮裁决祖传豁免（账本 lane 可追溯）';

function tsStr(s: string): string {
  return `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

function renderEntry(e: RootStatusEntry): string {
  const useConst = e.note === GRANDFATHERED_NOTE;
  const parts = [
    `rootId: ${tsStr(e.rootId)}`,
    `status: ${tsStr(e.status)}`,
    `lane: ${tsStr(e.lane)}`,
  ];
  if (e.checkedBy) parts.push(`checkedBy: ${tsStr(e.checkedBy)}`);
  if (e.checkedAt) parts.push(`checkedAt: ${tsStr(e.checkedAt)}`);
  if (e.note) parts.push(`note: ${useConst ? 'GRANDFATHERED_NOTE' : tsStr(e.note)}`);
  return `  { ${parts.join(', ')} },`;
}

/** 渲染 data/root-status.ts 全文（确定性：同条目序 → 同串） */
export function renderRootStatusModule(entries: readonly RootStatusEntry[]): string {
  const lines: string[] = [];
  lines.push("import type { ReviewStatus } from '../src/types/schema';");
  lines.push('');
  lines.push('/**');
  lines.push(' * 根核验台账（app 扩展数据，schema.ts 冻结；D15 M3 起全覆盖，当前在编 260 条）。');
  lines.push(' * 40 个证据封锁根 D15 M5 退役出清单，原样档案见 data/roots.sample 的 RETIRED_ROOTS。');
  lines.push(' *');
  lines.push(' * 一行 = 一个词根的 B 车道/签署状态。缺省语义：**不在台账 = ai-draft**');
  lines.push(' * （fail-safe，宁可多报不可漏报）。verified 只增不减（sync-root-status 合并保证）。');
  lines.push(' *');
  lines.push(" * 本产品只使用 'verified' | 'ai-draft' 两种状态：");
  lines.push(' *  - verified：教学车道已签署（B 车道外包或祖传豁免），不带 amber 徽章、不产 root.* warning；');
  lines.push(' *  - ai-draft：主干未外包核验，仅作教学骨架，必须带 amber 声明。');
  lines.push(' *');
  lines.push(' * lane 记录签署依据：');
  lines.push(' *  - grandfathered-phase0：首批教学车道已签，第五轮裁决祖传豁免（B 车道未执行，属已知缺口）；');
  lines.push(' *  - B-outsourced：B 车道外包核验已执行；');
  lines.push(' *  - pending-B：D15 M3 批量入账，B 车道尚未执行（fail-safe ai-draft）。');
  lines.push(' */');
  lines.push('export interface RootStatusEntry {');
  lines.push('  rootId: string;');
  lines.push('  status: ReviewStatus;');
  lines.push("  lane: 'grandfathered-phase0' | 'B-outsourced' | 'pending-B';");
  lines.push('  checkedBy?: string;');
  lines.push('  checkedAt?: string;');
  lines.push('  note?: string;');
  lines.push('}');
  lines.push('');
  lines.push('const GRANDFATHERED_NOTE =');
  lines.push(`  ${tsStr(GRANDFATHERED_NOTE)};`);
  lines.push('');
  lines.push('/** 核验台账：一行 = 一个根的 B 车道/祖传签署状态。缺省 = ai-draft。 */');
  lines.push('export const ROOT_STATUSES: RootStatusEntry[] = [');
  for (const e of entries) lines.push(renderEntry(e));
  lines.push('];');
  lines.push('');
  lines.push('/** 按 rootId 取台账条目（缺省 = undefined → 视为 ai-draft） */');
  lines.push('export function getRootStatusEntry(');
  lines.push('  rootId: string,');
  lines.push('  entries: RootStatusEntry[] = ROOT_STATUSES,');
  lines.push('): RootStatusEntry | undefined {');
  lines.push('  return entries.find((e) => e.rootId === rootId);');
  lines.push('}');
  lines.push('');
  return lines.join('\n');
}

// ─────────────────────── CLI ───────────────────────

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const apply = argv.includes('--apply');
  const unknown = argv.filter((a) => a !== '--apply');
  if (unknown.length > 0) throw new Error(`未知参数：${unknown.join(' ')}`);

  // 独立进程：模块级 import 即磁盘最新态
  const existing = ROOT_STATUSES;

  const plan = planRootStatusSync(ROOTS_SAMPLE, existing);
  const verified = plan.entries.filter((e) => e.status === 'verified').map((e) => e.rootId);
  const aiDraft = plan.entries.length - verified.length;

  console.log(`根账本同步计划（${ROUND_ID}）：`);
  console.log(`  条目 ${plan.entries.length} = verified ${verified.length}（${verified.join(', ') || '无'}）+ ai-draft ${aiDraft}`);
  console.log(`  新增 pending-B：${plan.added.length}`);
  console.log(`  保留 verified：${plan.preservedVerified.join(', ') || '无'}`);
  if (plan.orphans.length) {
    console.warn(`  ⚠ 孤儿条目（不在冻结清单，不写入）：${plan.orphans.join(', ')}`);
  }

  if (!apply) {
    console.log(`\ndry-run 完成（未写盘）。加 --apply 重写 ${OUT}`);
    return;
  }

  await writeFile(OUT, renderRootStatusModule(plan.entries), 'utf8');
  console.log(`\n已写入 ${OUT}（${plan.entries.length} 条）`);
}

if (!process.env.VITEST) {
  void main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
