/**
 * 生成 data/batches/index.ts（D15 M0 CLI）。
 *
 * 读 manifest.json → validateManifest → renderBatchIndex → 写 index.ts。
 * 同输入同输出（日期取 pipeline-config，无墙钟）。
 *
 * 用法：npx tsx scripts/gen-batch-index.ts
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import {
  renderBatchIndex,
  validateManifest,
  type BatchManifest,
} from './batch-manifest';
import { BATCH_INDEX_GENERATOR, GENERATED_AT, ROUND_ID } from './pipeline-config';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const MANIFEST_PATH = join(ROOT, 'data', 'batches', 'manifest.json');
const INDEX_PATH = join(ROOT, 'data', 'batches', 'index.ts');

export async function generateIndex(): Promise<void> {
  const raw = await readFile(MANIFEST_PATH, 'utf8');
  const manifest = JSON.parse(raw) as BatchManifest;
  const errors = validateManifest(manifest);
  if (errors.length > 0) {
    for (const e of errors) {
      console.error(`ERROR ${e.path}: ${e.message}`);
    }
    throw new Error(`manifest 校验失败（${errors.length} 项）`);
  }
  const src = renderBatchIndex(manifest, {
    roundId: ROUND_ID,
    generatedAt: GENERATED_AT,
    generatedBy: BATCH_INDEX_GENERATOR,
  });
  await mkdir(dirname(INDEX_PATH), { recursive: true });
  await writeFile(INDEX_PATH, src, 'utf8');
  console.log(`index.ts 已生成：${manifest.sources.length} 来源 → ${INDEX_PATH}`);
}

// 仅当本文件是 CLI 入口时自启（被 assemble-batch import 时不得副作用执行）
const isEntrypoint =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isEntrypoint && !process.env.VITEST) {
  void generateIndex().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
