/// <reference types="node" />
/**
 * 批量装配驱动器（D15 M4）：
 *   npx tsx scripts/assemble-all.ts --dry-run
 *   npx tsx scripts/assemble-all.ts --sign --apply
 *   npx tsx scripts/assemble-all.ts --sign --apply --rebuild-from=group-05
 *
 * 语义：
 *  - 按 groupId 序处理「manifest 外的组草稿」+ rebuild 级联目标；
 *  - 每组委托 scripts/assemble-batch.ts（同一已验收装配路径，逐组写 + 逐组重生成 manifest/index）；
 *  - 陈旧检查：已落盘组 inputsHash ≠ 当前草稿 hash → 必须用 --rebuild-from 纳入级联，否则拒绝；
 *  - 末尾跑 validate:data（运行时闸门同源）；--dry-run 累积不写。
 *
 * 红线：--apply 必带 --sign；schema.ts 零改动；verified 只增不减（由 assemble-batch 保证）。
 */
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

import { validateManifest, type BatchManifest } from './batch-manifest';

const execFileP = promisify(execFile);

const DRAFTS_DIR = 'data/drafts';
const MANIFEST_PATH = 'data/batches/manifest.json';
const GROUP_RE = /^group-\d{2}$/;

interface Args {
  apply: boolean;
  sign: boolean;
  rebuildFrom?: string;
  reviewSample: number;
  runValidate: boolean;
}

function parseArgs(argv: string[]): Args {
  const args: Args = { apply: false, sign: false, reviewSample: 5, runValidate: true };
  for (const arg of argv) {
    if (arg === '--dry-run') args.apply = false;
    else if (arg === '--apply') args.apply = true;
    else if (arg === '--sign') args.sign = true;
    else if (arg === '--no-validate') args.runValidate = false;
    else if (arg.startsWith('--rebuild-from=')) args.rebuildFrom = arg.slice('--rebuild-from='.length);
    else if (arg.startsWith('--review-sample=')) {
      const n = Number(arg.slice('--review-sample='.length));
      if (!Number.isInteger(n) || n < 0) throw new Error(`--review-sample 非法：${arg}`);
      args.reviewSample = n;
    } else throw new Error(`未知参数：${arg}`);
  }
  if (args.apply && !args.sign) {
    throw new Error('红线：--apply 必须带 --sign（未签署批次只能 dry-run）');
  }
  return args;
}

async function run(cmd: string, cmdArgs: string[]): Promise<string> {
  const { stdout } = await execFileP(cmd, cmdArgs, {
    cwd: process.cwd(),
    maxBuffer: 32 * 1024 * 1024,
    env: { ...process.env },
  });
  return stdout;
}

async function draftFiles(): Promise<string[]> {
  const { readdir } = await import('node:fs/promises');
  const all = await readdir(path.resolve(process.cwd(), DRAFTS_DIR));
  return all.filter((f) => /^group-\d{2}\.draft\.ts$/.test(f)).sort();
}

async function hashDraft(groupId: string): Promise<string> {
  const src = await readFile(path.resolve(process.cwd(), DRAFTS_DIR, `${groupId}.draft.ts`), 'utf8');
  return createHash('sha256').update(src).digest('hex');
}

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const args = parseArgs(argv);
  const mode = args.apply ? '--sign --apply' : '--dry-run(未写盘)';

  const files = await draftFiles();
  const draftIds = files.map((f) => f.slice(0, 'group-NN'.length));
  const draftSet = new Set(draftIds);

  const manifest = JSON.parse(
    await readFile(path.resolve(process.cwd(), MANIFEST_PATH), 'utf8'),
  ) as BatchManifest;
  const manifestErrors = validateManifest(manifest);
  if (manifestErrors.length > 0) {
    for (const e of manifestErrors) console.error(`ERROR ${e.path}: ${e.message}`);
    process.exit(1);
  }
  const landedGroups = manifest.sources.filter((s) => s.kind === 'group');
  const landedIds = new Set(landedGroups.map((s) => s.id));

  // ── 陈旧检查：已落盘组的输入指纹 vs 当前草稿 ──
  const stale: string[] = [];
  for (const src of landedGroups) {
    if (!draftSet.has(src.id)) {
      console.error(`ERROR：已落盘组 ${src.id} 的草稿文件缺失（${DRAFTS_DIR}/${src.id}.draft.ts）`);
      process.exit(1);
    }
    if (src.inputsHash && (await hashDraft(src.id)) !== src.inputsHash) stale.push(src.id);
  }

  // ── 目标 = manifest 外草稿 ∪ rebuild 级联（含自身之后全部组） ──
  const pending = draftIds.filter((id) => !landedIds.has(id));
  let rebuildIds: string[] = [];
  if (args.rebuildFrom) {
    if (!GROUP_RE.test(args.rebuildFrom)) throw new Error(`--rebuild-from 非法：${args.rebuildFrom}`);
    if (!draftSet.has(args.rebuildFrom)) {
      throw new Error(`--rebuild-from=${args.rebuildFrom}：草稿不存在`);
    }
    rebuildIds = draftIds.filter((id) => id >= args.rebuildFrom);
  }
  const targets = [...new Set([...pending, ...rebuildIds])].sort();

  const unhandledStale = stale.filter((id) => !targets.includes(id));
  if (unhandledStale.length > 0) {
    console.error(
      `ERROR：已落盘组输入已变但不在装配目标内：${unhandledStale.join(', ')}\n` +
        `  → 用 --rebuild-from=${unhandledStale[0]} 级联重建（含其后全部组）`,
    );
    process.exit(1);
  }

  // ── 级联重建：目标根的旧语境题将被本波逐组重生成 ──
  // 其干扰项对中间态词表的引用必然悬空，逐组检查结构性失效；
  // 传递跳过集合给 assemble-batch（仅跳过目标根的已落盘语境题，
  // 新生成题仍全量校验），终态由末尾 validate:data 全量兜底。
  const skipClozeRoots = new Set<string>();
  if (rebuildIds.length > 0 && targets.length > 1) {
    for (const gid of targets) {
      const abs = path.resolve(process.cwd(), DRAFTS_DIR, `${gid}.draft.ts`);
      const mod = (await import(abs)) as {
        BATCH_GROUP?: { drafts?: Array<{ rootId?: string }> };
      };
      const drafts = mod.BATCH_GROUP?.drafts;
      if (!Array.isArray(drafts)) throw new Error(`${gid}: BATCH_GROUP.drafts 不可读`);
      for (const d of drafts) {
        if (typeof d?.rootId === 'string') skipClozeRoots.add(d.rootId);
      }
    }
  }

  console.log(
    `assemble-all：草稿 ${draftIds.length} 组 · 已落盘 ${landedIds.size} · 待装配 ${targets.length} · 陈旧 ${stale.length} → ${mode}`,
  );
  if (rebuildIds.length > 0) console.log(`  rebuild 级联：${rebuildIds.join(', ')}`);
  if (pending.length > 0) console.log(`  新增组：${pending.join(', ')}`);
  if (stale.length > 0) console.log(`  陈旧重建：${stale.join(', ')}`);

  for (const gid of targets) {
    const cmdArgs = [
      'tsx',
      'scripts/assemble-batch.ts',
      `--draft=${DRAFTS_DIR}/${gid}.draft.ts`,
      `--review-sample=${args.reviewSample}`,
      '--sign',
    ];
    if (args.apply) cmdArgs.push('--apply');
    if (skipClozeRoots.size > 0) {
      cmdArgs.push(`--skip-landed-cloze-roots=${[...skipClozeRoots].join(',')}`);
    }
    try {
      const out = await run('npx', cmdArgs);
      // 只回汇总：抽取装配统计行
      const stat = out
        .split('\n')
        .map((l) => l.trim())
        .filter((l) => l.startsWith('组 ') || l.startsWith('已落盘'))
        .join(' | ');
      console.log(`  ${gid}: ok ${stat}`);
    } catch (err: unknown) {
      const e = err as { stdout?: string; stderr?: string; message?: string };
      console.error(`\n${gid}: 装配失败`);
      const tail = `${e.stdout ?? ''}\n${e.stderr ?? ''}`
        .split('\n')
        .filter(Boolean)
        .slice(-25)
        .join('\n');
      console.error(tail || e.message);
      process.exit(1);
    }
  }

  if (args.runValidate) {
    console.log('\n末尾 validate：');
    const out = await run('npm', ['run', 'validate:data']);
    for (const l of out.split('\n')) {
      if (/^词根|WARNINGS|ERRORS|OK：/.test(l.trim())) console.log(`  ${l.trim()}`);
    }
  }
  console.log(
    `\nassemble-all 完成：装配 ${targets.length} 组（${mode}）· manifest ${manifest.sources.length} 来源`,
  );
}

if (!process.env.VITEST) {
  void main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
