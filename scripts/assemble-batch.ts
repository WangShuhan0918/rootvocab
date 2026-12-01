/**
 * Pipeline A-3：批次组装器（D14 M3c）—— draft + evidence → 批次词卡/题库文件。
 *
 *   npx tsx scripts/assemble-batch.ts                 # dry-run：统计 + 错误，不写盘
 *   npx tsx scripts/assemble-batch.ts --sign --apply  # 签署并落盘（本 round 命令）
 *
 * 可选：--draft=<module> --evidence=<json> --words-out=<path> --questions-out=<path>
 *
 * 设计约束：
 *  - 薄壳：CLI/读写/序列化在本文件，全部逻辑在 batch-lib 纯函数（可被 vitest 覆盖）
 *  - 执行序红线（PLAN.md:125）：草稿语义 → 机械证据 → 模板出题 → 闸门 → 签署。
 *    本脚本按此序调用；未通过 validateBatchShape / 题目校验一律拒绝写盘
 *  - --apply 必须带 --sign：未签署只能 dry-run，防止 ai-draft 绕过教学车道入库
 *  - 确定性：同 draft + 同 evidence → 逐字节相同的输出（坏题可回溯）
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { QUESTIONS as QUESTIONS_BATCH1 } from '../data/questions.gen-nat-cog';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import { WORDS as WORDS_BATCH1 } from '../data/words.gen-nat-cog';
import type { BatchDraft } from '../data/drafts/batch2-spect.draft';
import type {
  Provenance,
  Question,
  RootDefinition,
  ValidationError,
  WordCard,
} from '../src/types/schema';
import {
  assertClozeUnique,
  validateQuestion,
  type ClozeQuestion,
} from '../src/types/schema';
import {
  assembleWordCard,
  generateCloze,
  generateMeaningMcq,
  generateMorphemeMatch,
  generateSpell,
  validateBatchShape,
  type EtymologyCacheEntry,
  type QuestionMeta,
  type ShapeContext,
} from './batch-lib';

const DEFAULTS = {
  draftPath: 'data/drafts/batch2-spect.draft.ts',
  evidencePath: 'data/cache/etymology.json',
  wordsOut: 'data/words.batch2-spect.ts',
  questionsOut: 'data/questions.batch2-spect.ts',
} as const;

const GENERATED_AT = '2026-12-01T00:00:00Z';
const EVIDENCE_CHECKED_BY = 'wiktionary-assemble@round5';
const EVIDENCE_CHECKED_AT = '2026-12-01';
const SIGNER = { by: 'maintainer@plan-approval-round5', at: '2026-12-01' };
const GENERATOR_VERSION = 'batch-assemble@0.1';

interface Args {
  draftPath: string;
  evidencePath: string;
  wordsOut: string;
  questionsOut: string;
  sign: boolean;
  apply: boolean;
}

function parseArgs(argv: string[]): Args {
  const args: Args = { ...DEFAULTS, sign: false, apply: false };
  for (const arg of argv) {
    if (arg === '--sign') args.sign = true;
    else if (arg === '--apply') args.apply = true;
    else if (arg.startsWith('--draft=')) args.draftPath = arg.slice('--draft='.length);
    else if (arg.startsWith('--evidence=')) args.evidencePath = arg.slice('--evidence='.length);
    else if (arg.startsWith('--words-out=')) args.wordsOut = arg.slice('--words-out='.length);
    else if (arg.startsWith('--questions-out='))
      args.questionsOut = arg.slice('--questions-out='.length);
    else throw new Error(`未知参数：${arg}`);
  }
  return args;
}

const resolveFromCwd = (p: string) => path.resolve(process.cwd(), p);

async function loadDraft(draftPath: string): Promise<BatchDraft> {
  const mod = (await import(resolveFromCwd(draftPath))) as Record<string, unknown>;
  const draft = (mod.BATCH_DRAFT ?? mod.default) as BatchDraft | undefined;
  if (!draft || typeof draft !== 'object') {
    throw new Error(`--draft 模块未导出 BATCH_DRAFT：${draftPath}`);
  }
  if (!draft.rootId || !Array.isArray(draft.words) || !Array.isArray(draft.cloze)) {
    throw new Error(`BATCH_DRAFT 结构不合法（需 rootId / words[] / cloze[]）：${draftPath}`);
  }
  return draft;
}

function printIssues(label: string, issues: readonly ValidationError[]): void {
  if (issues.length === 0) return;
  console.log(`\n${label} (${issues.length})：`);
  for (const e of issues) console.log(`  - [${e.path}] ${e.message}`);
}

/** 组装题目（依赖已装配词卡 + 全量干扰项池） */
function assembleQuestions(
  draft: BatchDraft,
  cards: WordCard[],
  meta: QuestionMeta,
): Question[] {
  const root = ROOTS_SAMPLE.find((r) => r.id === draft.rootId);
  if (!root) throw new Error(`词根 ${draft.rootId} 不在冻结清单中`);
  const pool = [...WORDS_BATCH1, ...cards];
  const cardById = new Map(cards.map((c) => [c.id, c]));
  const clozeByWord = new Map(draft.cloze.map((c) => [c.wordId.toLowerCase(), c.sentence]));
  const questions: Question[] = [];
  for (const word of cards) {
    questions.push(generateMeaningMcq(word, pool, meta));
    questions.push(generateSpell(word, root, meta));
    const sentence = clozeByWord.get(word.id);
    if (sentence === undefined) {
      throw new Error(`${word.surface}: 无对应 cloze 草稿句`);
    }
    questions.push(generateCloze(word, sentence, pool, meta));
  }
  questions.push(generateMorphemeMatch(root, ROOTS_SAMPLE, meta));
  return questions;
}

function renderWords(cards: WordCard[], draftPath: string): string {
  return `import type { WordCard } from '../src/types/schema';

/**
 * 批次 #2（spect）词卡 —— scripts/assemble-batch.ts 生成，勿手改。
 * 语义层来自 ${draftPath}（Claude 起草，provenance 见各卡）；
 * 机械字段（IPA、词源引文）来自 data/cache/etymology.json（Wiktionary 证据，抽取不生成）。
 * 回溯：npm run batch:assemble -- --sign --apply（确定性重跑应逐字节一致）。
 */
export const WORDS_BATCH2: WordCard[] = ${JSON.stringify(cards, null, 2)};
`;
}

function renderQuestions(questions: Question[], draftPath: string): string {
  return `import type { Question } from '../src/types/schema';

/**
 * 批次 #2（spect）题库 —— scripts/assemble-batch.ts 按模板生成，勿手改。
 * 5 mcq + 5 spell + 5 cloze + 1 morpheme-match = 16 题；
 * 语义输入：${draftPath}；干扰项池：全部 20 词卡（确定性洗牌，同 seed 同输出）。
 */
export const QUESTIONS_BATCH2: Question[] = ${JSON.stringify(questions, null, 2)};
`;
}

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const args = parseArgs(argv);
  const draft = await loadDraft(args.draftPath);
  const evidence = JSON.parse(
    await readFile(resolveFromCwd(args.evidencePath), 'utf8'),
  ) as Record<string, EtymologyCacheEntry>;

  const root = ROOTS_SAMPLE.find((r) => r.id === draft.rootId);
  if (!root) throw new Error(`词根 ${draft.rootId} 不在冻结清单（data/roots.sample.ts）`);

  const shapeCtx: ShapeContext = {
    root,
    existingPool: WORDS_BATCH1,
    allRoots: ROOTS_SAMPLE,
    existingWordIds: new Set(WORDS_BATCH1.map((w) => w.id)),
    existingQuestionIds: new Set(QUESTIONS_BATCH1.map((q) => q.id)),
    existingSurfaces: new Set(WORDS_BATCH1.map((w) => w.surface)),
  };

  // ① 草稿形状 + 证据齐备性前置拦截
  const shapeErrors = validateBatchShape(draft, evidence, shapeCtx);
  printIssues('批次形状错误', shapeErrors);

  const mmCount = 1;
  console.log(
    `批次 ${draft.rootId}：词条 ${draft.words.length} · mcq ${draft.words.length} · spell ${draft.words.length} · cloze ${draft.cloze.length} · morpheme-match ${mmCount}`,
  );
  console.log(`  证据：${args.evidencePath} · 草稿：${args.draftPath}`);
  console.log(`  签署：${args.sign ? `是（${SIGNER.by} @ ${SIGNER.at}）` : '否（未签署 = ai-draft）'}`);

  if (shapeErrors.length > 0) {
    console.error('\n拒绝组装：先修复批次形状错误（证据/id/干扰项池）。');
    process.exit(1);
  }

  // ② 机械证据 → 词卡
  const sign = args.sign ? SIGNER : undefined;
  const cards = draft.words.map((w) =>
    assembleWordCard(w, evidence[w.surface.toLowerCase()], root.id, {
      generatedAt: GENERATED_AT,
      evidenceCheckedBy: EVIDENCE_CHECKED_BY,
      evidenceCheckedAt: EVIDENCE_CHECKED_AT,
      sign,
    }),
  );

  // ③ 模板出题
  const provenance: Provenance = {
    generatedBy: 'assemble-batch@round5',
    generatedAt: GENERATED_AT,
    sources: [`Wiktionary '${draft.rootId}' batch`],
    ...(sign ? { reviewedBy: sign.by, reviewedAt: sign.at } : {}),
  };
  const meta: QuestionMeta = {
    generatorVersion: GENERATOR_VERSION,
    provenance,
    reviewStatus: args.sign ? 'verified' : 'ai-draft',
  };
  const questions = assembleQuestions(draft, cards, meta);

  // ④ 题目闸门（schema 同款；validate:data 会对全量再跑一遍）
  const wordById = new Map([...WORDS_BATCH1, ...cards].map((w) => [w.id, w]));
  const rootById = new Map(ROOTS_SAMPLE.map((r: RootDefinition) => [r.id, r]));
  const qErrors: ValidationError[] = [];
  for (const q of questions) {
    qErrors.push(
      ...validateQuestion(q, wordById, rootById).map((e) => ({ ...e, path: `question.${q.id}.${e.path}` })),
    );
  }
  qErrors.push(
    ...assertClozeUnique(
      [...QUESTIONS_BATCH1, ...questions].filter((q): q is ClozeQuestion => q.type === 'cloze'),
      wordById,
    ).map((e) => ({ ...e, path: `cloze.${e.path}` })),
  );
  printIssues('题目闸门错误', qErrors);
  if (qErrors.length > 0) {
    console.error('\n拒绝组装：模板题目未通过 schema 闸门。');
    process.exit(1);
  }

  console.log(`\n装配通过：词条 ${cards.length} · 题目 ${questions.length}（0 错误）`);

  // ⑤ 落盘（--sign 显式签署，缺签署拒绝）
  if (!args.apply) {
    console.log('dry-run 完成（未写盘）。加 --sign --apply 签署并落盘。');
    if (!args.sign) {
      console.log('提示：未签署时 --apply 会被拒绝——语义字段不得绕过教学车道。');
    }
    return;
  }
  if (!args.sign) {
    console.error('拒绝落盘：--apply 必须带 --sign（未签署的批次只能 dry-run）。');
    process.exit(1);
  }

  const wordsOutPath = resolveFromCwd(args.wordsOut);
  const questionsOutPath = resolveFromCwd(args.questionsOut);
  await Promise.all([
    mkdir(path.dirname(wordsOutPath), { recursive: true }),
    mkdir(path.dirname(questionsOutPath), { recursive: true }),
  ]);
  await Promise.all([
    writeFile(wordsOutPath, renderWords(cards, args.draftPath)),
    writeFile(questionsOutPath, renderQuestions(questions, args.draftPath)),
  ]);
  console.log(`已落盘：${args.wordsOut} · ${args.questionsOut}`);
  console.log('下一步：npm run validate:data（0 error 后 app 自动纳入新批次）');
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
