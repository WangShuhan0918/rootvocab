/**
 * Phase 0 数据校验入口：npx tsx scripts/validate-phase0.ts（D15 M0 起为打印器）。
 *
 * 红线（同构）：本文件不再自建校验逻辑——校验一律经 runPhase0Validation()，
 * 即 src/lib/data.ts 的 validateBundleData，与运行时闸门同源同构。
 * error = 阻断入库；warning = 进人工审核队列。
 */
import { DISCRIMINATIONS } from '../data/discrimination.gen-nat-cog';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import {
  ALL_CLOZE_NOTES,
  ALL_QUESTIONS,
  ALL_ROOT_MEMORIES,
  ALL_WORDS,
} from '../data/batches/index';
import { runPhase0Validation } from './phase0-report';

export async function main(): Promise<void> {
  const report = runPhase0Validation();
  const count = (t: string) => ALL_QUESTIONS.filter((q) => q.type === t).length;

  console.log(
    `词根 ${ROOTS_SAMPLE.length} | 词条 ${ALL_WORDS.length} | 题目 ${ALL_QUESTIONS.length} | 词根记忆 ${ALL_ROOT_MEMORIES.length} | 辨析 ${DISCRIMINATIONS.length} | 语境解析 ${ALL_CLOZE_NOTES.length}`,
  );
  console.log(
    `  mcq ${count('meaning-mcq')} | spell ${count('spell')} | cloze ${count('cloze')} | morpheme-match ${count('morpheme-match')}`,
  );
  console.log(`词条审核态：${[...new Set(ALL_WORDS.map((w) => w.reviewStatus))].join(', ')}`);

  if (report.warnings.length) {
    console.log(`\nWARNINGS (${report.warnings.length}) —— 进人工审核队列：`);
    for (const w of report.warnings) console.log(`  - [${w.path}] ${w.message}`);
  }
  if (report.errors.length) {
    console.error(`\nERRORS (${report.errors.length}) —— 阻断入库：`);
    for (const e of report.errors) console.error(`  - [${e.path}] ${e.message}`);
    process.exit(1);
  }
  console.log('\nOK：结构校验全部通过（内容正确性仍需人工对照词源审核）');
}

void main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
