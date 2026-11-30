/**
 * Phase 0 数据校验入口：npx tsx scripts/validate-phase0.ts
 *
 * error = 阻断入库；warning = 进人工审核队列。
 */
import { DISCRIMINATIONS } from '../data/discrimination.gen-nat-cog';
import { QUESTIONS } from '../data/questions.gen-nat-cog';
import { ROOT_MEMORIES } from '../data/roots.memory.gen-nat-cog';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import { WORDS } from '../data/words.gen-nat-cog';
import {
  getRootMemory,
  validateDiscriminations,
  validateRootMemory,
} from '../src/lib/data';
import {
  assertClozeUnique,
  assertLearningReady,
  validateQuestion,
  validateRoot,
  validateWordCard,
  type ClozeQuestion,
  type ValidationError,
} from '../src/types/schema';

const errors: ValidationError[] = [];
const warnings: ValidationError[] = [];

function uniqueIds<T extends { id: string }>(label: string, items: T[]): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) {
      errors.push({ path: `${label}[${item.id}]`, message: `id 重复` });
    }
    seen.add(item.id);
  }
}

uniqueIds('root', ROOTS_SAMPLE);
uniqueIds('word', WORDS);
uniqueIds('question', QUESTIONS);

const rootById = new Map(ROOTS_SAMPLE.map((r) => [r.id, r]));
const wordById = new Map(WORDS.map((w) => [w.id, w]));

// Phase 0 全部 ai-draft 是预期状态：闸门结果降级为 warning，核验后才置 verified
for (const e of assertLearningReady(WORDS)) {
  warnings.push({ ...e, message: `${e.message}（Phase 0 预期，核验后置 verified）` });
}

for (const root of ROOTS_SAMPLE) errors.push(...validateRoot(root).map((e) => ({ ...e, path: `root.${root.id}.${e.path}` })));
for (const word of WORDS) errors.push(...validateWordCard(word).map((e) => ({ ...e, path: `word.${word.id}.${e.path}` })));

// 词根归属必须指向清单内的词根
for (const word of WORDS) {
  for (const rid of word.rootIds) {
    if (!rootById.has(rid)) {
      errors.push({ path: `word.${word.id}.rootIds`, message: `词根 ${rid} 不在冻结清单中` });
    }
  }
}

// cognates 是 surface 串；本批次之外的引用只警告（后续批次补齐）
const surfaces = new Set(WORDS.map((w) => w.surface));
for (const word of WORDS) {
  for (const c of word.cognates) {
    if (!surfaces.has(c)) {
      warnings.push({ path: `word.${word.id}.cognates`, message: `同根词 ${c} 尚未在本批次建卡（后续批次补齐）` });
    }
  }
}

for (const q of QUESTIONS) {
  errors.push(...validateQuestion(q, wordById, rootById).map((e) => ({ ...e, path: `question.${e.path}` })));
}

const clozes = QUESTIONS.filter((q): q is ClozeQuestion => q.type === 'cloze');
errors.push(...assertClozeUnique(clozes, wordById).map((e) => ({ ...e, path: `cloze.${e.path}` })));

// 覆盖率：每个词必须有 mcq + spell，否则无法组成 MiniDrill
for (const word of WORDS) {
  const hasMcq = QUESTIONS.some((q) => q.type === 'meaning-mcq' && q.wordIds[0] === word.id);
  const hasSpell = QUESTIONS.some((q) => q.type === 'spell' && q.wordIds[0] === word.id);
  if (!hasMcq) errors.push({ path: `coverage.${word.id}`, message: '缺少 meaning-mcq' });
  if (!hasSpell) errors.push({ path: `coverage.${word.id}`, message: '缺少 spell' });
}

// app 扩展数据：词根记忆（含义束 + 钩子）与近义辨析
const memoryReport = validateRootMemory(ROOT_MEMORIES, rootById);
errors.push(...memoryReport.errors);
warnings.push(...memoryReport.warnings);

const discriminationReport = validateDiscriminations(
  DISCRIMINATIONS,
  wordById,
  new Set(
    QUESTIONS.filter((q) => q.type === 'meaning-mcq').flatMap((q) => q.optionWordIds),
  ),
);
errors.push(...discriminationReport.errors);
warnings.push(...discriminationReport.warnings);

// 记忆扩展覆盖率：本批次在教的根必须有含义束，否则「一个含义」的老问题仍在
for (const rid of new Set(WORDS.flatMap((w) => w.rootIds))) {
  if (!getRootMemory(rid, ROOT_MEMORIES)) {
    warnings.push({
      path: `rootMemory.${rid}`,
      message: `词根 ${rid} 尚无含义束/记忆钩子扩展（后续批次补齐）`,
    });
  }
}

const count = (t: string) => QUESTIONS.filter((q) => q.type === t).length;
console.log(
  `词根 ${ROOTS_SAMPLE.length} | 词条 ${WORDS.length} | 题目 ${QUESTIONS.length} | 词根记忆 ${ROOT_MEMORIES.length} | 辨析 ${DISCRIMINATIONS.length}`,
);
console.log(
  `  mcq ${count('meaning-mcq')} | spell ${count('spell')} | cloze ${count('cloze')} | morpheme-match ${count('morpheme-match')}`,
);
console.log(`词条审核态：${[...new Set(WORDS.map((w) => w.reviewStatus))].join(', ')}`);

if (warnings.length) {
  console.log(`\nWARNINGS (${warnings.length}) —— 进人工审核队列：`);
  for (const w of warnings) console.log(`  - [${w.path}] ${w.message}`);
}
if (errors.length) {
  console.error(`\nERRORS (${errors.length}) —— 阻断入库：`);
  for (const e of errors) console.error(`  - [${e.path}] ${e.message}`);
  process.exit(1);
}
console.log('\nOK：结构校验全部通过（内容正确性仍需人工对照词源审核）');
