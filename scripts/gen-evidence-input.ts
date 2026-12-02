/// <reference types="node" />
/**
 * 证据输入展平器（D15 M4 可选工具）：把磁盘上全部 group-*.draft.ts 的词条
 * flatten 成单模块，供一次 fetch-etymology --words= 处理（缓存词自动跳过）。
 *
 *   npx tsx scripts/gen-evidence-input.ts [outPath]   # 缺省 /tmp/evidence-input.ts
 *
 * 红线：确定性（group 文件名字序 + 组内序）；surface 全局去重（大小写不敏感）；
 * 生成物无墙钟；不写仓库内文件（缺省 /tmp）。
 */
import { writeFile } from 'node:fs/promises';
import { readdir } from 'node:fs/promises';
import path from 'node:path';

import type { DraftGroup } from './draft-types';

const DRAFTS_DIR = path.resolve(process.cwd(), 'data/drafts');
const GROUP_RE = /^group-\d{2}\.draft\.ts$/;

function tsStr(s: string): string {
  return `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const outPath = path.resolve(process.cwd(), argv[0] ?? '/tmp/evidence-input.ts');
  const files = (await readdir(DRAFTS_DIR))
    .filter((f) => GROUP_RE.test(f))
    .sort();

  const seen = new Set<string>();
  const surfaces: string[] = [];
  for (const file of files) {
    const mod = (await import(path.join(DRAFTS_DIR, file))) as Record<string, unknown>;
    const group = mod.BATCH_GROUP as DraftGroup | undefined;
    if (!group || !Array.isArray(group.drafts)) {
      throw new Error(`${file}: 未导出 BATCH_GROUP`);
    }
    for (const draft of group.drafts) {
      for (const w of draft.words) {
        const key = w.surface.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        surfaces.push(w.surface);
      }
    }
  }

  const lines = [
    '/** 证据输入（gen-evidence-input 自动生成）——仅供 fetch-etymology --words= 使用。 */',
    'export const WORDS: Array<{ surface: string }> = [',
    ...surfaces.map((s) => `  { surface: ${tsStr(s)} },`),
    '];',
    '',
  ];
  await writeFile(outPath, lines.join('\n'), 'utf8');
  console.log(`展平 ${files.length} 组 → ${surfaces.length} 词 → ${outPath}`);
}

if (!process.env.VITEST) {
  void main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
