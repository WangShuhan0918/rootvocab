/**
 * 每日复习计划装配——纯函数核（D22 · 3a）。
 *
 * 为什么与 storage 分离：expo-sqlite 在 node/vitest 不可 import；
 * 本模块只吃「已加载的 review_cards 行 + 首页已有数据」，无 native/DB 依赖，
 * 单测可完整覆盖配额、排序、积压、新词口径。storage 胶水在 src/lib/review.ts。
 *
 * D22 裁决落点：
 *  - ② 固定配额 默认标准档：新词 15 / 复习 100；到期取满即停、余者顺延（`due` 不改）；
 *    有积压次日新词 = 0；连续 7 天积压的提示逻辑归 UI（3c），此处只产出 backlog。
 *  - 排序：超期最久优先 → 今日到期按 root.order 升序 → 同根组内按日期洗牌
 *    （落实艾宾浩斯 Ch.9：裸复读顺序会使重学节省率虚高至 33%）。
 *  - 新词口径：root 学习会话发放，故按「未完成根的词」计数（D15/D16 同源）；
 *    已有 review_cards 的词防御性剔除（正常不会相交：播种与根完成同事务）。
 *    已完成根里的无卡词（L3 连败的 hard 词）不计入新词——走「重学该根」路径，
 *    3c 可另立「待补学」段。
 *
 * D23 增量（用户 2026-12-11「学习计划界面 + 第二天先复习」）：
 *  - 新词配额可配：`newCap`（5/10/15/20/25/30，meta `daily_new_cap`）替代常量口径；
 *  - 每日用量：`newUsedToday`（storage 按首次完成根累计）→ 剩余配额与「今日已满」闸门；
 *  - 呈现口径：`isDueForPlan` 对 Review 态按自然日，落实「先复习再学新」的每日节奏；
 *  - 闸门：`StudyGate`（reviews / quota）——纯展示决策，FSRS 仍是唯一间隔调度器。
 */
import { isDue, State, type ReviewCardRow } from './fsrs';

/** D22 标准档（裁决 ②）：每日新词配额默认值（= 3 个 5 词根） */
export const DAILY_NEW_CAP = 15;
/** D22 标准档（裁决 ②）：每日复习配额（到期取满即停） */
export const DAILY_REVIEW_CAP = 100;
/**
 * D23 学习计划（用户 2026-12-11「选择每天学习的单词数量」）：新词配额预设档。
 * 每档都是 5 的倍数，与「每根 5 词」对齐；设置页/计划页按档写入 meta `daily_new_cap`。
 */
export const DAILY_NEW_OPTIONS = [5, 10, 15, 20, 25, 30] as const;
export type DailyNewOption = (typeof DAILY_NEW_OPTIONS)[number];

/** 新词配额合法性闸门（存储层写入前调用） */
export function isValidDailyNewCap(n: unknown): n is DailyNewOption {
  return (
    typeof n === 'number' &&
    Number.isInteger(n) &&
    (DAILY_NEW_OPTIONS as readonly number[]).includes(n)
  );
}
/** 单次词级回忆成本估计：cloze 主测约 12 s（§2.5 展示用） */
export const SECONDS_PER_REVIEW = 12;
/** 单个新词成本估计：root 学习会话 L1/L2/L3 全程约 90 s（§2.2 展示用） */
export const SECONDS_PER_NEW_WORD = 90;

export interface DueReviewItem {
  wordId: string;
  rootId: string | null;
  /** 卡片 due 时刻（ISO） */
  dueAt: string;
  /** 是否超期（due < 本地自然日零点）：UI 用来区分「清旧债」与「今日新鲜到期」 */
  overdue: boolean;
}

export interface NewWordItem {
  wordId: string;
  rootId: string;
}

export interface ForecastDay {
  /** 本地日期键 YYYY-MM-DD */
  dateKey: string;
  /** 展示短签 M/D */
  label: string;
  /** 当日到期卡片数（超期卡归入首桶；7 天外不计） */
  count: number;
}

export type StudyGateReason = 'reviews' | 'quota';

/**
 * 学习计划闸门（D23 用户 2026-12-11「第二天学习新词前先复习」）。
 * 纯粹描述「现在能不能学新词」，不参与 FSRS 排期——间隔一律由 applyRating 决定。
 */
export interface StudyGate {
  /** true = 新词学习入口被锁 */
  locked: boolean;
  /** 锁因：reviews = 有待复习队列（先复习）；quota = 今日新词配额已用完 */
  reason: StudyGateReason | null;
  /** 到期复习总数（含超出单次队列上限的顺延部分） */
  dueCount: number;
  /** 本次可入队复习数 = min(dueCount, reviewCap) */
  queueCount: number;
  /** 今日已学新词数（首次完成根的词数累计） */
  newUsed: number;
  /** 用户配置的新词日配额 */
  configuredNewCap: number;
  /** 生效剩余新词配额（积压时 0） */
  newCap: number;
}

/** 闸门裁决：有复习队列 → 先复习；否则配额用尽 → 锁新词 */
export function buildStudyGate(i: {
  dueCount: number;
  queueCount: number;
  newUsed: number;
  configuredNewCap: number;
  newCap: number;
}): StudyGate {
  const reason: StudyGateReason | null =
    i.queueCount > 0 ? 'reviews' : i.newCap <= 0 ? 'quota' : null;
  return { locked: reason !== null, reason, ...i };
}

export interface DailyReviewPlan {
  /** 实际纳入今日队列的复习词（≤ reviewCap） */
  review: DueReviewItem[];
  /** 全部已到期词数（含被配额截下的顺延部分） */
  dueCount: number;
  /** 顺延积压 = max(0, dueCount - reviewCap)；>0 时首页按 §2.5 标红并暂停新词 */
  backlog: number;
  /** 今日可学新词（积压时恒为空；闸门锁定时仍保留以供「复习后解锁 N 词」展示） */
  newWords: NewWordItem[];
  /** 未完成根下的全部可学新词数（展示「15/820」这类总量时用） */
  newCount: number;
  /** 生效剩余新词配额 = max(0, configuredNewCap - newUsedToday)，积压时 0 */
  newCap: number;
  /** 用户配置的新词日配额（展示分母，缺省 DAILY_NEW_CAP） */
  configuredNewCap: number;
  /** 单次复习入队上限（缺省 DAILY_REVIEW_CAP） */
  reviewCap: number;
  /** 今日已学新词（storage 按首次完成根累计，日期滚动自动清零） */
  newUsedToday: number;
  /** 学习计划闸门（先复习 / 配额已满） */
  gate: StudyGate;
  /** 未来 7 日到期负载（首页柱状图；基于当前 due 快照，复习后自然前移） */
  forecast: ForecastDay[];
  /** 预计耗时（分钟，四舍五入；纯展示，不参与调度） */
  estimatedMinutes: number;
  /** D26 启蒙模式剩余未完成启蒙根数；非启蒙模式为 null（UI 提示「启蒙模式 · 剩余 N 根」） */
  foundationRemaining: number | null;
}

export interface AssembleDailyPlanInput {
  rows: ReadonlyArray<ReviewCardRow>;
  /** 当前时刻（首页 focus 时注入；调度判定只依赖它，不读模块内墙钟） */
  now: Date;
  /** rootId → 该根词条（数组序 = 台账词序），来自 DataBundle.wordsByRoot */
  wordsByRoot: ReadonlyMap<string, ReadonlyArray<{ id: string }>>;
  /** rootId → root.order（DataBundle.roots） */
  rootOrderById: ReadonlyMap<string, number>;
  /** D15 已完成根表：rootId → 完成时间（空串 = 未完成） */
  completedRoots: Readonly<Record<string, string>>;
  /** 覆盖默认新词配额（计划页预设档写入 meta；缺省 DAILY_NEW_CAP） */
  newCap?: number;
  reviewCap?: number;
  /** 今日已学新词（storage 按首次完成根累计；缺省 0，测试与冷启动同口径） */
  newUsedToday?: number;
  /**
   * D26 词源启蒙模式：true 时新词只推 foundationRootIds 内的根（按 order 推进）；
   * 启蒙根全部完成后自动回落全量队列（解锁进阶，无需用户手动关）。
   * 需要 foundationRootIds 配合；未传集合时本开关不生效（防御）。
   */
  foundationMode?: boolean;
  /** 启蒙根集合（data/root-tiers FOUNDATION_ROOT_IDS 派生），与 foundationMode 成对传入 */
  foundationRootIds?: ReadonlySet<string>;
}

/** 本地自然日零点：划分「超期 / 今日到期」的边界（与 Anki 收集日口径同类） */
export function startOfLocalDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** FNV-1a 32 位：确定性洗牌键（禁 Math.random——同日同输入必须同序） */
function hash32(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** YYYY-MM-DD（本地时区）：洗牌种子随日期变化 → 每天打乱方式不同；storage 累计用量亦用它 */
export function localDateKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/**
 * 计划呈现口径的到期判定（D23 用户 2026-12-11「第二天先复习」）。
 * - Review 态按**本地自然日**：due 落在今天或更早即视为今天要复习。
 *   头天晚上学的词（due = 次日此刻）第二天一早就在队列里，落实「先复习再学新」。
 *   提前呈现不改 FSRS：applyRating 按实际流逝天数重算间隔（Anki 收集日同构）。
 * - Learning/Relearning 按时间戳：Again → 10 分钟重测这类短步必须精确。
 */
export function isDueForPlan(row: ReviewCardRow, now: Date): boolean {
  if (row.state === State.Review) {
    const due = new Date(row.dueAt);
    if (!Number.isFinite(due.getTime())) return false;
    return localDateKey(due) <= localDateKey(now);
  }
  return isDue(row, now);
}

const DAY_MS = 86_400_000;

/**
 * 未来 N 日到期负载（D22 3c-2；Anki forecast 同构）。
 * 纯粹把当前 `review_cards.due_at` 落进本地自然日桶——不模拟「答完之后」的再调度
 * （那需要评分假设；真实到期在复习后由 FSRS 重算，柱子随之前移）。
 * 超期卡（due < 今日零点）归入首桶，让用户看见「今天的底债」。
 */
export function buildForecast(
  rows: ReadonlyArray<{ dueAt: string }>,
  now: Date,
  days = 7,
): ForecastDay[] {
  const dayStartMs = startOfLocalDay(now).getTime();
  const out: ForecastDay[] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(dayStartMs + i * DAY_MS);
    out.push({
      dateKey: localDateKey(d),
      label: `${d.getMonth() + 1}/${d.getDate()}`,
      count: 0,
    });
  }
  const horizonEnd = dayStartMs + days * DAY_MS;
  for (const row of rows) {
    const due = new Date(row.dueAt).getTime();
    if (!Number.isFinite(due) || due >= horizonEnd) continue;
    const raw = Math.floor((due - dayStartMs) / DAY_MS);
    out[Math.max(0, raw)].count += 1;
  }
  return out;
}

export function assembleDailyPlan(input: AssembleDailyPlanInput): DailyReviewPlan {
  const configuredNewCap = input.newCap ?? DAILY_NEW_CAP;
  const reviewCap = input.reviewCap ?? DAILY_REVIEW_CAP;
  const newUsedToday = input.newUsedToday ?? 0;
  const dayStartMs = startOfLocalDay(input.now).getTime();
  const dateKey = localDateKey(input.now);
  const rootOrder = (rootId: string | null): number =>
    rootId ? (input.rootOrderById.get(rootId) ?? Number.MAX_SAFE_INTEGER) : Number.MAX_SAFE_INTEGER;

  // ── 到期复习：超期桶（最久优先） + 今日桶（root.order + 组内日期洗牌） ──
  const overdue: DueReviewItem[] = [];
  const today: DueReviewItem[] = [];
  for (const row of input.rows) {
    if (!isDueForPlan(row, input.now)) continue;
    const rootId = findRootOfWord(input, row.wordId);
    const item: DueReviewItem = {
      wordId: row.wordId,
      rootId,
      dueAt: row.dueAt,
      overdue: new Date(row.dueAt).getTime() < dayStartMs,
    };
    (item.overdue ? overdue : today).push(item);
  }
  // 超期最久优先；同刻按根序、词名稳定兜底
  overdue.sort(
    (a, b) =>
      new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime() ||
      rootOrder(a.rootId) - rootOrder(b.rootId) ||
      a.wordId.localeCompare(b.wordId),
  );
  // 今日到期：根序分组，组内按 (日期, 词) 哈希洗牌（艾翁 Ch.9 反裸复读）
  today.sort((a, b) => {
    const ro = rootOrder(a.rootId) - rootOrder(b.rootId);
    if (ro !== 0) return ro;
    const ha = hash32(`${dateKey}:${a.wordId}`);
    const hb = hash32(`${dateKey}:${b.wordId}`);
    return ha - hb || a.wordId.localeCompare(b.wordId);
  });

  const dueCount = overdue.length + today.length;
  const review = [...overdue, ...today].slice(0, reviewCap);
  const backlog = Math.max(0, dueCount - reviewCap);

  // ── 新词：未完成根的词（root 会话发放，按 root.order 推进） ──
  const cardWordIds = new Set(input.rows.map((r) => r.wordId));
  // D23：剩余配额 = 配置 - 今日已学；有顺延积压时按 D22 规则 2 整体暂停
  const newCapEffective = backlog > 0 ? 0 : Math.max(0, configuredNewCap - newUsedToday);
  // D26 启蒙模式：开关开启且集合有效时，未完成的启蒙根数（解锁进阶前的新词池口径）
  const foundationActive =
    input.foundationMode === true && input.foundationRootIds instanceof Set &&
    input.foundationRootIds.size > 0;
  const foundationRemaining = foundationActive
    ? [...(input.foundationRootIds as ReadonlySet<string>)].filter(
        (id) => !input.completedRoots[id] && input.wordsByRoot.has(id),
      ).length
    : null;
  // 启蒙根全部完成 → 自动解锁进阶（回落全量队列），无需用户手动关
  const foundationLocked = foundationActive && (foundationRemaining ?? 0) > 0;
  const newWords: NewWordItem[] = [];
  let newCount = 0;
  const rootEntries = [...input.wordsByRoot.entries()].sort(
    (a, b) => rootOrder(a[0]) - rootOrder(b[0]),
  );
  for (const [rootId, words] of rootEntries) {
    if (input.completedRoots[rootId]) continue; // 空串/缺失 = 未完成（与 D16 口径一致）
    if (foundationLocked && !(input.foundationRootIds as ReadonlySet<string>).has(rootId)) {
      continue; // 启蒙模式：进阶根不入新词池（启蒙完成后本开关自动失效）
    }
    for (const w of words) {
      if (cardWordIds.has(w.id)) continue; // 防御：正常播种与根完成同事务，不应相交
      newCount += 1;
      if (newWords.length < newCapEffective) newWords.push({ wordId: w.id, rootId });
    }
  }

  const estimatedMinutes =
    review.length === 0 && newWords.length === 0
      ? 0
      : Math.round(
          (review.length * SECONDS_PER_REVIEW + newWords.length * SECONDS_PER_NEW_WORD) / 60,
        );

  const forecast = buildForecast(input.rows, input.now, 7);
  const gate = buildStudyGate({
    dueCount,
    queueCount: review.length,
    newUsed: newUsedToday,
    configuredNewCap,
    newCap: newCapEffective,
  });

  return {
    review,
    dueCount,
    backlog,
    newWords,
    newCount,
    newCap: newCapEffective,
    configuredNewCap,
    reviewCap,
    newUsedToday,
    gate,
    forecast,
    estimatedMinutes,
    foundationRemaining,
  };
}

/** 反查词所属根：优先 wordsByRoot（含根信息），退化 null（不阻断队列） */
function findRootOfWord(
  input: AssembleDailyPlanInput,
  wordId: string,
): string | null {
  for (const [rootId, words] of input.wordsByRoot) {
    if (words.some((w) => w.id === wordId)) return rootId;
  }
  return null;
}

/**
 * 首页展示分子（§2.5「42/100 · 12/15」，D23 起分母改用计划实配额）：
 * - reviewText = 到期数/单次上限（积压时超限标红）
 * - newText = 今日剩余可学/配置配额（积压或已学满时 0，锁因由 plan.gate 说明）
 */
export function planDisplay(plan: DailyReviewPlan): {
  reviewText: string;
  newText: string;
  hasBacklog: boolean;
} {
  return {
    reviewText: `${plan.dueCount}/${plan.reviewCap}`,
    newText: `${plan.newWords.length}/${plan.configuredNewCap}`,
    hasBacklog: plan.backlog > 0,
  };
}

/**
 * 「今日新词」总览页的批次分组（D23 修订 · 2026-12-12 用户「把每天要学的词根和单词
 * 在点击『开始学新词』之后整体展示，不要直接进入 L1」）：
 * 把 plan.newWords 按根聚合成有序批次——保持根出现顺序（即 root.order 学习顺序）
 * 与组内词序，供总览页逐根渲染词表；「开始学习」从 batches[0] 那根进入 L1。
 * 纯派生：不读时钟、不写状态、不影响 FSRS 排期。
 */
export interface NewWordBatchRoot {
  rootId: string;
  words: NewWordItem[];
}

export function groupNewWordsByRoot(
  newWords: ReadonlyArray<NewWordItem>,
): NewWordBatchRoot[] {
  const byRoot = new Map<string, NewWordItem[]>();
  for (const item of newWords) {
    const list = byRoot.get(item.rootId);
    if (list) list.push(item);
    else byRoot.set(item.rootId, [item]);
  }
  return [...byRoot].map(([rootId, words]) => ({ rootId, words }));
}

/**
 * 今日新词「换一组」纯函数（用户若对当前词根组合不满意，可重新生成）。
 *
 * 口径：仍只从未完成根、未生成复习卡的可用词中选；保留当前配额（count）；
 * 优先避开当前组合，并按根聚合、每组最多取 5 词，以保持“整根”学习体验。
 * seed 由页面以“本地日期 + 换组序号”生成，禁 Math.random；同日同 seed 可复现。
 * 此函数只返回展示队列，不写 review_cards、不触发 applyRating、不改 FSRS 排期。
 */
export interface RerollNewWordSelectionInput {
  wordsByRoot: ReadonlyMap<string, ReadonlyArray<{ id: string }>>;
  rootOrderById: ReadonlyMap<string, number>;
  completedRoots: Readonly<Record<string, string>>;
  count: number;
  seed: string;
  excludeRootIds?: ReadonlySet<string>;
  excludeWordIds?: ReadonlySet<string>;
  foundationMode?: boolean;
  foundationRootIds?: ReadonlySet<string>;
}

export function rerollNewWordSelection(input: RerollNewWordSelectionInput): NewWordItem[] {
  const count = Number.isFinite(input.count) ? Math.max(0, Math.floor(input.count)) : 0;
  if (count === 0) return [];

  const excludeRoots = input.excludeRootIds ?? new Set<string>();
  const excludeWords = input.excludeWordIds ?? new Set<string>();
  const foundationActive =
    input.foundationMode === true &&
    input.foundationRootIds instanceof Set &&
    input.foundationRootIds.size > 0;

  const rootOrder = (rootId: string): number =>
    input.rootOrderById.get(rootId) ?? Number.MAX_SAFE_INTEGER;

  const buildCandidates = (allowExcludedRoots: boolean): string[] => {
    const candidates = [...input.wordsByRoot.entries()].filter(([rootId, words]) => {
      if (input.completedRoots[rootId]) return false;
      if (!allowExcludedRoots && excludeRoots.has(rootId)) return false;
      if (foundationActive && !(input.foundationRootIds as ReadonlySet<string>).has(rootId)) {
        return false;
      }
      return words.some((word) => !excludeWords.has(word.id));
    });

    return candidates
      .map(([rootId, words]) => {
        const available = words.filter((word) => !excludeWords.has(word.id));
        const h = hash32(`${input.seed}:${rootId}`);
        return { rootId, available, h };
      })
      .sort((a, b) =>
        a.h - b.h ||
        rootOrder(a.rootId) - rootOrder(b.rootId) ||
        a.rootId.localeCompare(b.rootId),
      )
      .map((entry) => entry.rootId);
  };

  // 优先避开当前组合；候选不足时追加回落候选（含原组合），保证配额仍可满足。
  const candidateRootIds: string[] = [];
  const seenCandidates = new Set<string>();
  for (const rootId of [...buildCandidates(false), ...buildCandidates(true)]) {
    if (seenCandidates.has(rootId)) continue;
    seenCandidates.add(rootId);
    candidateRootIds.push(rootId);
  }

  const out: NewWordItem[] = [];
  for (const rootId of candidateRootIds) {
    if (out.length >= count) break;
    const words = (input.wordsByRoot.get(rootId) ?? [])
      .filter((word) => !excludeWords.has(word.id))
      .map((word) => ({ wordId: word.id, h: hash32(`${input.seed}:${rootId}:${word.id}`) }))
      .sort((a, b) => a.h - b.h || a.wordId.localeCompare(b.wordId));

    const take = Math.min(5, count - out.length, words.length);
    for (const word of words.slice(0, take)) {
      out.push({ wordId: word.wordId, rootId });
    }
  }
  return out;
}
