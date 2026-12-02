/// <reference types="node" />
/**
 * 组草稿质量闸门 CLI（D15 M2）：
 *   npx tsx scripts/validate-drafts.ts --group=data/drafts/group-01.draft.ts --roots=orth,vern,...
 *
 * 薄壳：加载 BATCH_GROUP → 拼 M1 台账切片 → validateDraftGroupQuality（batch-lib 纯函数）。
 * error 非空即 exit 1；warning 进人工审核队列，不阻断。
 */
import path from 'node:path';

import { ALL_WORDS } from '../data/batches/index';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import { SELECTED_CANDIDATES } from '../data/candidates/selected';
import { validateDraftGroupQuality } from './batch-lib';
import type { DraftGroup } from './draft-types';

interface Args {
  groupPath: string;
  roots: string[];
}

function parseArgs(argv: string[]): Args {
  let groupPath: string | undefined;
  let roots: string[] = [];
  for (const arg of argv) {
    if (arg.startsWith('--group=')) groupPath = arg.slice('--group='.length);
    else if (arg.startsWith('--roots=')) {
      roots = arg
        .slice('--roots='.length)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else throw new Error(`未知参数：${arg}`);
  }
  if (!groupPath) throw new Error('缺少 --group=<draft module>');
  if (roots.length === 0) throw new Error('缺少 --roots=<rootId,...>（本组目标根，覆盖缺口的事实源）');
  return { groupPath, roots };
}

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const args = parseArgs(argv);
  const mod = (await import(path.resolve(process.cwd(), args.groupPath))) as Record<
    string,
    unknown
  >;
  const group = mod.BATCH_GROUP as DraftGroup | undefined;
  if (!group || typeof group !== 'object' || !Array.isArray(group.drafts)) {
    throw new Error(`--group 模块未导出 BATCH_GROUP：${args.groupPath}`);
  }

  const rootIdSet = new Set(ROOTS_SAMPLE.map((r) => r.id));
  const ledgerByRoot = new Map<string, string[]>();
  for (const rid of args.roots) {
    if (!rootIdSet.has(rid)) throw new Error(`--roots 含冻结清单外的根：${rid}`);
    const surfaces = SELECTED_CANDIDATES.filter((c) => c.rootId === rid).map((c) => c.surface);
    if (surfaces.length === 0) throw new Error(`根 ${rid} 不在 M1 选词台账中`);
    if (surfaces.length !== 5) {
      throw new Error(`根 ${rid} 台账词数 ${surfaces.length} ≠ 5`);
    }
    ledgerByRoot.set(rid, surfaces);
  }

  const report = validateDraftGroupQuality(group, {
    expectedRoots: args.roots.map((rid) => ({ rootId: rid, surfaces: ledgerByRoot.get(rid)! })),
    existingSurfaces: new Set(ALL_WORDS.map((w) => w.surface)),
  });

  const wordCount = group.drafts.reduce((n, d) => n + d.words.length, 0);
  console.log(
    `组 ${group.groupId}：根 ${group.drafts.length} | 词 ${wordCount} | errors ${report.errors.length} | warnings ${report.warnings.length}`,
  );

  if (report.warnings.length) {
    console.log(`\nWARNINGS (${report.warnings.length}) —— 进人工审核队列：`);
    for (const w of report.warnings) console.log(`  - [${w.path}] ${w.message}`);
  }
  if (report.errors.length) {
    console.error(`\nERRORS (${report.errors.length}) —— 阻断：`);
    for (const e of report.errors) console.error(`  - [${e.path}] ${e.message}`);
    process.exit(1);
  }
  console.log('\nOK：组草稿通过质量闸门（语义正确性仍需证据层 + 人工审核）');
}

if (!process.env.VITEST) {
  void main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
