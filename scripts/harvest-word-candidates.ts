/**
 * 候选词采集 CLI（D15 M1）：npx tsx scripts/harvest-word-candidates.ts
 *
 * 输入：data/cache/root-candidates.json（1690 行 Wikipedia 词族，机械证据）
 * 输出：data/cache/word-candidates.json（全 300 根词池 + fallback/shallow 清单）
 *
 * 红线：无顶层 await；生成物时间一律取 scripts/pipeline-config.ts（无 `new Date()`）。
 */
import { readFile, writeFile } from 'node:fs/promises';

import { ROOTS_SAMPLE } from '../data/roots.sample';
import { GENERATED_AT, ROUND_ID } from './pipeline-config';
import {
  buildWordPools,
  type HarvestResult,
  type RootCandidateRow,
  type RootWordPool,
} from './candidate-harvest';

const IN = 'data/cache/root-candidates.json';
const OUT = 'data/cache/word-candidates.json';
const GENERATOR = 'harvest-word-candidates@0.1';

/** 输出台账（word-candidates.json 的 JSON 形态） */
export interface WordCandidatesDoc {
  meta: {
    generator: string;
    round: string;
    generatedAt: string;
    rootCount: number;
    candidateRows: number;
    fallbackRootCount: number;
    shallowRootCount: number;
  };
  /** 全根词池（RootWordPool + poolSize） */
  roots: (RootWordPool & { poolSize: number })[];
  /** 零池根 id（按 ROOTS_SAMPLE 输入序） */
  fallbackRoots: string[];
  /** 浅池根 id（poolSize 1–4） */
  shallowRoots: string[];
}

function toDoc(
  result: HarvestResult,
  candidateRowCount: number,
): WordCandidatesDoc {
  return {
    meta: {
      generator: GENERATOR,
      round: ROUND_ID,
      generatedAt: GENERATED_AT,
      rootCount: result.pools.length,
      candidateRows: candidateRowCount,
      fallbackRootCount: result.fallbackRoots.length,
      shallowRootCount: result.shallowRoots.length,
    },
    roots: result.pools.map((p) => ({ ...p, poolSize: p.pool.length })),
    fallbackRoots: result.fallbackRoots,
    shallowRoots: result.shallowRoots,
  };
}

export async function main(): Promise<void> {
  const rows = JSON.parse(await readFile(IN, 'utf8')) as RootCandidateRow[];
  if (!Array.isArray(rows)) throw new Error(`${IN} 不是数组`);

  const result = buildWordPools(ROOTS_SAMPLE, rows);
  const doc = toDoc(result, rows.length);
  await writeFile(OUT, `${JSON.stringify(doc, null, 2)}\n`, 'utf8');

  const sizes = result.pools.map((p) => p.pool.length);
  const full = sizes.filter((n) => n >= 5).length;

  console.log('候选词采集完成：');
  console.log(`  词根 ${result.pools.length} | 候选行 ${rows.length}`);
  console.log(`  满池（≥5） ${full} | 浅池（1–4） ${result.shallowRoots.length} | 零池 ${result.fallbackRoots.length}`);
  console.log(`  零池根（须 Claude fallback + 登记理由）：`);
  for (const rid of result.fallbackRoots) console.log(`    - ${rid}`);
  const shallowDetail = result.shallowRoots
    .map((rid) => {
      const p = result.pools.find((x) => x.rootId === rid);
      return `${rid}(${p?.pool.length ?? 0})`;
    })
    .join(' ');
  console.log(`  浅池根：${shallowDetail}`);
  console.log(`\n写出 ${OUT}`);
}

void main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
