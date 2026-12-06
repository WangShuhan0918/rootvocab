/**
 * FSRS-6 权重训练 CLI（D22 3c-4）。
 *
 *   npx tsx scripts/optimize-fsrs.ts --in=review-log.json [--out=weights.json]
 *
 * 输入 = app「设置 → 导出复习日志」产出的 JSON（契约见 src/lib/optimize.ts）。
 * 输出 = `{version, model, weights: number[21], evaluation?}`，
 *        由 app「设置 → 导入优化权重」落库（storage.setOptimizedWeights）。
 *
 * 为什么训练在 CLI 而不在 app：
 *  - `@open-spaced-repetition/binding` 是 Node 原生模块，进 Metro 会让 RN 构建失败；
 *  - 浏览器需另装 WASI 包且 API 仍 beta；原生端无运行时。
 *    Node CLI 是官方支持、本仓已实测的路径（1600 items → 21 weights ≈ 0.5s）。
 *
 * 硬约束：
 *  - **无墙钟 / 无 `new Date()`**：确定性输入 → 确定性产物（沿 ts-fsrs 生成物纪律）
 *  - **全 0 deltaT 的 item 会让 binding 原生 panic（进程 abort）而非抛错**：
 *    严格只发送「前缀内至少一条 deltaT > 0」的滑动前缀，JS 侧先验拦截
 *  - 数据不足：computeParameters/evaluate 抛 NotEnoughData（可捕获）→ 友好提示
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import {
  computeParameters,
  FSRSBinding,
  FSRSBindingItem,
  FSRSBindingReview,
} from '@open-spaced-repetition/binding';
import { FSRS6_DEFAULT_WEIGHTS } from 'ts-fsrs/models/fsrs-6';

import {
  FSRS_MODEL,
  OPTIMIZE_EXPORT_VERSION,
  type ExportReviewLog,
} from '../src/lib/optimize';

const MS_PER_DAY = 86_400_000;

interface CliArgs {
  inPath: string;
  outPath: string;
}

function parseArgs(argv: string[]): CliArgs {
  let inPath: string | undefined;
  let outPath = 'weights.json';
  for (const arg of argv) {
    if (arg.startsWith('--in=')) inPath = arg.slice('--in='.length);
    else if (arg.startsWith('--out=')) outPath = arg.slice('--out='.length);
    else throw new Error(`未知参数：${arg}`);
  }
  if (!inPath) {
    throw new Error('用法：optimize-fsrs.ts --in=<review-log.json> [--out=weights.json]');
  }
  return { inPath, outPath };
}

/** 校验导出文件契约（版本 / 模型 / 事件字段） */
function validateExport(raw: unknown): ExportReviewLog {
  if (!raw || typeof raw !== 'object') throw new Error('输入不是 JSON 对象');
  const doc = raw as Partial<ExportReviewLog>;
  if (doc.version !== OPTIMIZE_EXPORT_VERSION) {
    throw new Error(`导出版本不匹配：${String(doc.version)}（期望 ${OPTIMIZE_EXPORT_VERSION}）`);
  }
  if (doc.model !== FSRS_MODEL) {
    throw new Error(`模型不匹配：${String(doc.model)}（期望 ${FSRS_MODEL}）`);
  }
  if (!Array.isArray(doc.events) || doc.events.length === 0) {
    throw new Error('events 为空');
  }
  for (const e of doc.events) {
    if (
      !e ||
      typeof e.wordId !== 'string' ||
      typeof e.createdAt !== 'string' ||
      typeof e.rating !== 'number' ||
      !Number.isInteger(e.rating) ||
      e.rating < 1 ||
      e.rating > 4
    ) {
      throw new Error(`events 含非法项：${JSON.stringify(e)}`);
    }
  }
  return doc as ExportReviewLog;
}

/**
 * 展开为 binding 训练 items：
 * 每词按时间排序；首条 = 初始评分（deltaT=0），其余 deltaT = 与上一条的整天差（floor）；
 * 每条评分（k≥1）对应一个「截至该条的滑动前缀」item；
 * 严格跳过前缀内无任何 deltaT>0 的 item（binding 对这种 item 原生 panic，进程直接 abort）。
 */
function buildTrainingItems(doc: ExportReviewLog): FSRSBindingItem[] {
  const byWord = new Map<string, Array<{ rating: number; createdAt: string }>>();
  for (const e of doc.events) {
    const list = byWord.get(e.wordId) ?? [];
    list.push({ rating: e.rating, createdAt: e.createdAt });
    byWord.set(e.wordId, list);
  }

  const items: FSRSBindingItem[] = [];
  for (const [, reviews] of byWord) {
    reviews.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    if (reviews.length < 2) continue;

    const deltas: Array<{ rating: number; deltaT: number }> = [
      { rating: reviews[0].rating, deltaT: 0 },
    ];
    for (let i = 1; i < reviews.length; i++) {
      const ms = Date.parse(reviews[i].createdAt) - Date.parse(reviews[i - 1].createdAt);
      if (!Number.isFinite(ms)) throw new Error(`时间戳非法：${reviews[i].createdAt}`);
      deltas.push({
        rating: reviews[i].rating,
        deltaT: Math.max(0, Math.floor(ms / MS_PER_DAY)),
      });
    }

    for (let k = 1; k < deltas.length; k++) {
      const prefix = deltas.slice(0, k + 1);
      if (!prefix.some((r) => r.deltaT > 0)) continue; // 防 panic
      items.push(
        new FSRSBindingItem(prefix.map((r) => new FSRSBindingReview(r.rating, r.deltaT))),
      );
    }
  }
  return items;
}

interface Evaluation {
  defaultWeights: { logLoss: number; rmseBins: number } | null;
  trainedWeights: { logLoss: number; rmseBins: number } | null;
}

/** 同一份数据上「官方默认 vs 个人权重」的预测质量对比（数据不足时置 null） */
function compareEvaluations(
  items: FSRSBindingItem[],
  trainedWeights: readonly number[],
): Evaluation {
  const measure = (weights: readonly number[]): { logLoss: number; rmseBins: number } | null => {
    try {
      const ev = new FSRSBinding([...weights]).evaluate(items);
      return { logLoss: ev.logLoss, rmseBins: ev.rmseBins };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg.includes('NotEnoughData')) return null;
      throw e;
    }
  };
  return {
    defaultWeights: measure(FSRS6_DEFAULT_WEIGHTS),
    trainedWeights: measure(trainedWeights),
  };
}

async function main(argv: string[]): Promise<void> {
  const args = parseArgs(argv);
  const raw: unknown = JSON.parse(await readFile(path.resolve(args.inPath), 'utf8'));
  const doc = validateExport(raw);

  const items = buildTrainingItems(doc);
  console.log(
    `训练数据：事件 ${doc.events.length} · 词 ${doc.stats.words} · 可训练 items ${items.length}`,
  );
  if (items.length === 0) {
    throw new Error(
      '无可训练样本：每词至少 2 次评分，且至少 1 次与上一次相隔 ≥1 天（先积累跨日复习）',
    );
  }

  let weights: number[];
  try {
    weights = await computeParameters(items, {
      enableShortTerm: true,
      numRelearningSteps: 1,
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg.includes('NotEnoughData')) {
      throw new Error(
        `训练数据不足（NotEnoughData）：当前 ${items.length} 个可训练样本，需更多跨日复习记录`,
      );
    }
    throw e;
  }

  if (
    !Array.isArray(weights) ||
    weights.length !== 21 ||
    !weights.every((w) => typeof w === 'number' && Number.isFinite(w) && w > 0)
  ) {
    throw new Error(`训练产物非法：${JSON.stringify(weights).slice(0, 200)}`);
  }

  const evaluation = compareEvaluations(items, weights);
  const out = {
    version: OPTIMIZE_EXPORT_VERSION,
    model: FSRS_MODEL,
    weights,
    evaluation,
  };
  await writeFile(path.resolve(args.outPath), `${JSON.stringify(out, null, 2)}\n`, 'utf8');

  const d = evaluation.defaultWeights?.logLoss;
  const t = evaluation.trainedWeights?.logLoss;
  console.log(
    `完成：21 条权重 → ${args.outPath}` +
      (d !== undefined && t !== undefined
        ? ` | LogLoss 默认 ${d.toFixed(4)} → 训练 ${t.toFixed(4)}`
        : ' | 评估数据不足（跳过对比）'),
  );
}

if (!process.env.VITEST) {
  void main(process.argv.slice(2)).catch((e: unknown) => {
    console.error(e instanceof Error ? e.message : String(e));
    process.exit(1);
  });
}
