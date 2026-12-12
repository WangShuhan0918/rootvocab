/**
 * FSRS 调度内核封装（D22 每日复习 · 3a）。
 *
 * 红线（逐条对应 D22 裁决）：
 *  - **FSRS 是唯一调度器**：本模块不发明任何排期规则，只做 ts-fsrs(FSRS-6) 调用、
 *    Card ↔ SQLite 行映射、以及「用户表现 → FSRS 评分」的语义折算。
 *  - 版本锁定 **FSRS-6**（19 权重；D22 裁决 ⑤），官方默认权重起步，
 *    ≥1000 次有效评分后由 optimize 拟合个人权重（3c 落地）。
 *  - `r` 默认 **0.9**（D22 裁决 ③）：S 的定义点（R(S)=0.9），且 r=0.9 ⇒ I=S。
 *  - `maximumInterval = 365d`：词义类不需要年级间隔（D22 §2.8）。
 *  - 卡片主键 = wordId，并显式作为 ts-fsrs cardId → 同输入同输出、状态可复现。
 *
 * 无任何副作用与全局可变态（scheduler 为惰性单例 Promise）；now 一律由调用方注入，
 * 模块自身不读墙钟（保存/播种用会话 finishedAt，复习队列用首页传入的当前时刻）。
 */
import {
  DefaultScheduler,
  Rating,
  State,
  type DefaultSchedulerCard,
  type Grade as FsrsScheduleGrade,
} from 'ts-fsrs';

import type { Grade } from './grading';
import type { WordStatus } from './session';

/** D22 裁决 ⑤：FSRS 算法版本（ts-fsrs DefaultScheduler 的 version 选项） */
export const FSRS_VERSION = 'FSRS-6' as const;
/** D22 裁决 ③：目标保持率默认值 */
export const DESIRED_RETENTION = 0.9;
/** D22 §2.5 / 裁决 ③：设置页三档（宽松 / 标准 / 严格） */
export const RETENTION_STEPS = [0.85, 0.9, 0.95] as const;
export type RetentionStep = (typeof RETENTION_STEPS)[number];
/** FSRS-6 个性化权重条数（binding 训练产物 / ts-fsrs config.weights 实测长度） */
export const FSRS6_WEIGHT_COUNT = 21;
/** D22 §2.8：最大间隔（天） */
export const MAX_INTERVAL_DAYS = 365;
/**
 * 新卡学习步骤（D22 裁决 ④ + D23 修订，用户 2026-12-11「第二天先复习」）。
 *
 * D23 把第二步从缺省改为 `1d`，使一次过（Good）的新词在**下一个自然日**到期：
 * ts-fsrs 对 ≥1 天的步骤直接落 Review 态，配合 `review-plan.isDueForPlan` 的
 * 按自然日呈现，得到「头天学、第二天一早先复习」的每日节奏。
 * 实测（FSRS-6 官方权重、r=0.9、无 fuzz）：
 *   Again → Learning +10 min · Hard → Learning +725 min（两步均值）·
 *   Good → Review +1 d · Easy → Review +8 d
 * Again 仍是 10 分钟短步，D22 裁决 ④ 的「当日 relearn」不变。
 */
export const LEARNING_STEPS = ['10m', '1d'] as const;
/** 复习卡掉入再学习的步骤：10 分钟单步（D22 裁决 ④） */
export const RELEARNING_STEPS = ['10m'] as const;

export type FsrsCard = DefaultSchedulerCard<'FSRS-6'>;
/** ts-fsrs 的评分类型 Grade = 1|2|3|4（Again/Hard/Good/Easy；Manual=0 不入调度） */
export type FsrsRating = FsrsScheduleGrade;
type FsrsScheduler = Awaited<ReturnType<typeof DefaultScheduler<'FSRS-6'>>>;

/** ts-fsrs v6 中 Card 以 Date 对象持有时间；序列化进 SQLite 时统一转 ISO 字符串 */
export interface ReviewCardRow {
  wordId: string;
  stability: number;
  difficulty: number;
  /** FSRS 数值态 0-3（State.New/Learning/Review/Relearning） */
  state: number;
  /** FSRS 中间件状态 new/learning/review（Relearning 归 learning）：review 的步骤解析依赖它 */
  scheduleStatus: FsrsCard['scheduleStatus'];
  dueAt: string;
  lastReviewAt: string | null;
  reps: number;
  lapses: number;
  scheduledDays: number;
  learningStep: number;
  updatedAt: string;
}

/**
 * 调度器运行配置（D22 3c）。DefaultScheduler 的 config 创建后只读，
 * desiredRetention / weights 一变就重建单例——间隔计算始终用最新设置。
 * 调用方从 storage 读设置后传入（fsrs 不反向依赖 storage，避免循环 import）。
 */
export interface FsrsRuntimeConfig {
  desiredRetention: number;
  /** 个性化权重（FSRS-6 须 21 条）；缺省 = 官方默认 */
  weights?: readonly number[];
}

const DEFAULT_CONFIG: FsrsRuntimeConfig = { desiredRetention: DESIRED_RETENTION };

function sameConfig(a: FsrsRuntimeConfig, b: FsrsRuntimeConfig): boolean {
  if (a.desiredRetention !== b.desiredRetention) return false;
  const aw = a.weights;
  const bw = b.weights;
  if (!aw && !bw) return true;
  if (!aw || !bw || aw.length !== bw.length) return false;
  return aw.every((x, i) => x === bw[i]);
}

let activeConfig: FsrsRuntimeConfig = DEFAULT_CONFIG;
let schedulerPromise: Promise<FsrsScheduler> | null = null;

/** 惰性单例；配置变化（r 档位 / 个性化权重）自动重建，配置一经创建不可变 */
export function getScheduler(config: FsrsRuntimeConfig = DEFAULT_CONFIG): Promise<FsrsScheduler> {
  if (schedulerPromise && !sameConfig(activeConfig, config)) schedulerPromise = null;
  activeConfig = {
    desiredRetention: config.desiredRetention,
    weights: config.weights ? [...config.weights] : undefined,
  };
  if (!schedulerPromise) {
    schedulerPromise = DefaultScheduler<'FSRS-6'>({
      version: FSRS_VERSION,
      desiredRetention: activeConfig.desiredRetention,
      ...(activeConfig.weights ? { weights: [...activeConfig.weights] } : {}),
      maximumInterval: MAX_INTERVAL_DAYS,
      learningSteps: [...LEARNING_STEPS],
      relearningSteps: [...RELEARNING_STEPS],
      enableShortTerm: true,
      enableFuzz: false,
    });
  }
  return schedulerPromise;
}

/** 从 AppSettings 构造调度器运行配置（app 各屏统一入口） */
export function runtimeConfigFrom(settings: {
  desiredRetention: number;
  optimizedWeights?: readonly number[] | null;
}): FsrsRuntimeConfig {
  return {
    desiredRetention: settings.desiredRetention,
    ...(settings.optimizedWeights && settings.optimizedWeights.length > 0
      ? { weights: settings.optimizedWeights }
      : {}),
  };
}

/** 仅供测试重置单例与配置，生产代码禁止调用 */
export function _resetSchedulerForTests(): void {
  schedulerPromise = null;
  activeConfig = DEFAULT_CONFIG;
}

/** 设置页合法性闸门 */
export function isValidRetention(r: unknown): r is RetentionStep {
  return RETENTION_STEPS.includes(r as RetentionStep);
}

/** 个性化权重合法性闸门（FSRS-6 须 21 条有限正数） */
export function isValidWeights(w: unknown): w is number[] {
  return (
    Array.isArray(w) &&
    w.length === FSRS6_WEIGHT_COUNT &&
    w.every((x) => typeof x === 'number' && Number.isFinite(x) && x > 0)
  );
}

/** 新卡播种：空卡（cardId=wordId）+ 一次性评分 → 进入 learning/review 态 */
export async function seedCard(
  wordId: string,
  rating: FsrsRating,
  now: Date,
  config?: FsrsRuntimeConfig,
): Promise<FsrsCard> {
  const scheduler = await getScheduler(config);
  const empty = scheduler.newCard({ now, cardId: wordId });
  return scheduler.review({ card: empty, grade: rating, now }).card;
}

/** 对既有卡片施加一次评分；强制 cardId = wordId（防迁移/外部数据漂移） */
export async function applyRating(
  wordId: string,
  card: FsrsCard,
  rating: FsrsRating,
  now: Date,
  config?: FsrsRuntimeConfig,
): Promise<FsrsCard> {
  const scheduler = await getScheduler(config);
  const input = card.cardId === wordId ? card : { ...card, cardId: wordId };
  return scheduler.review({ card: input, grade: rating, now }).card;
}

/**
 * 当前可提取性 R(t)：自 lastReview 起流逝天数代入 FSRS-6 遗忘曲线。
 * New 态（理论不会出现在 review_cards：播种即施加评分）返回 0，与 ts-fsrs 旧口径一致。
 */
export async function retrievability(
  card: FsrsCard,
  now: Date,
  config?: FsrsRuntimeConfig,
): Promise<number> {
  if (card.state === State.New || !card.lastReviewAt) return 0;
  const elapsedDays = Math.max(0, (now.getTime() - card.lastReviewAt.getTime()) / 86_400_000);
  const scheduler = await getScheduler(config);
  return scheduler.model.forgettingCurve(
    { stability: card.stability, difficulty: card.difficulty },
    elapsedDays,
  );
}

/** Card（Date 形态）→ SQLite 行（ISO 字符串形态） */
export function cardToRow(card: FsrsCard, updatedAt: Date): ReviewCardRow {
  if (typeof card.cardId !== 'string' || card.cardId === '') {
    throw new Error(`cardToRow: card.cardId 必须是非空字符串（实际 ${String(card.cardId)}）`);
  }
  return {
    wordId: card.cardId,
    stability: card.stability,
    difficulty: card.difficulty,
    state: card.state,
    scheduleStatus: card.scheduleStatus,
    dueAt: card.dueAt.toISOString(),
    lastReviewAt: card.lastReviewAt ? card.lastReviewAt.toISOString() : null,
    reps: card.reps,
    lapses: card.lapses,
    scheduledDays: card.scheduledDays,
    learningStep: card.learningStep,
    updatedAt: updatedAt.toISOString(),
  };
}

/** SQLite 行 → Card（Date 形态），供下次 review 调用 */
export function rowToCard(row: ReviewCardRow): FsrsCard {
  return {
    cardId: row.wordId,
    stability: row.stability,
    difficulty: row.difficulty,
    state: row.state as FsrsCard['state'],
    scheduleStatus: row.scheduleStatus,
    dueAt: new Date(row.dueAt),
    lastReviewAt: row.lastReviewAt ? new Date(row.lastReviewAt) : null,
    reps: row.reps,
    lapses: row.lapses,
    scheduledDays: row.scheduledDays,
    learningStep: row.learningStep,
  };
}

/**
 * 严格到期判定（due ≤ now，时间戳精度）。
 * 计划「何时呈现」用的是 `review-plan.isDueForPlan`（Review 态按自然日，
 * Learning/Relearning 仍走本函数的分钟精度）——两者是上下游关系，不是两套调度。
 */
export function isDue(row: ReviewCardRow, now: Date): boolean {
  return new Date(row.dueAt).getTime() <= now.getTime();
}

/**
 * 学习流播种评分折算（D22 裁决 ④ + §2.4）：
 *  - `clean`  一次过（L1/L2 全对无提示）→ **Good**
 *  - `drilled` 错后强化才对（L3 drill 通过）→ **Again**（FSRS 语义：刚忘过，
 *    播种即落 learning，约 10 分钟后由复习队列回收复核）
 *  - `skipped` 该词无 cloze 题但 L1 已过关 → **Good**
 *  - `hard`   L3 连错 3 轮 / `pending` 未裁决 → **null（不播种）**：
 *    失败词留在「待学」，靠重学该根触发播种（seed-if-absent 幂等，见 storage）
 */
export function seedRatingForWordStatus(status: WordStatus): FsrsRating | null {
  switch (status) {
    case 'clean':
      return Rating.Good;
    case 'drilled':
      return Rating.Again;
    case 'skipped':
      return Rating.Good;
    case 'hard':
    case 'pending':
      return null;
  }
}

/**
 * 一次答题表现 → FSRS 评分（D22 裁决 ④ 的 1-4 映射，取代 DESIGN §5 旧 0-1 折算）。
 * 判定序（每条对应裁决原话）：
 *  - `!isCorrect` → **Again**：首次答错（即便随后补对）
 *  - `hintUsed` → **Hard**：查看提示后对——注意 grade 已被 `capForHint` 压到 0.5，
 *    故必须先看 isCorrect/hintUsed 再看 grade，否则会把提示后对误判成 Again
 *  - `grade < 1` → **Again**：无提示但 grade<1 = 蒙对（如 MCQ <800ms 快答），
 *    与 grading「蒙对算错」口径一致
 *  - `< 1.5s` 或自评太简单 → **Easy**；其余答对 → **Good**
 * Again 之后的补对是又一次独立调用（relearning 毕业 → Good），不存在「错后合并中间分」。
 */
export function mapResponseToRating(input: {
  isCorrect: boolean;
  grade: Grade;
  hintUsed: boolean;
  responseTimeMs: number;
  selfEasy?: boolean;
  fastThresholdMs?: number;
}): FsrsRating {
  if (!input.isCorrect) return Rating.Again;
  if (input.hintUsed) return Rating.Hard;
  if (input.grade < 1) return Rating.Again;
  if (input.selfEasy || input.responseTimeMs < (input.fastThresholdMs ?? 1500)) {
    return Rating.Easy;
  }
  return Rating.Good;
}

export { Rating, State };
