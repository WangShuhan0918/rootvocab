import { describe, expect, it } from 'vitest';

import { FOUNDATION_ROOT_IDS } from '../data/root-tiers';
import { getDataBundle } from '../src/lib/data';
import type { ReviewCardRow } from '../src/lib/fsrs';
import {
  assembleDailyPlan,
  buildForecast,
  buildStudyGate,
  DAILY_NEW_CAP,
  DAILY_NEW_OPTIONS,
  DAILY_REVIEW_CAP,
  groupNewWordsByRoot,
  isDueForPlan,
  isValidDailyNewCap,
  planDisplay,
  rerollNewWordSelection,
  SECONDS_PER_NEW_WORD,
  SECONDS_PER_REVIEW,
  startOfLocalDay,
} from '../src/lib/review-plan';

const bundle = getDataBundle();
const NOW = new Date('2026-01-08T12:00:00.000Z'); // 周四正午
const DAY = 86_400_000;

/** 构造 review_cards 行；默认 Review 态、5 天稳定期 */
function row(wordId: string, dueAt: Date, over: Partial<ReviewCardRow> = {}): ReviewCardRow {
  return {
    wordId,
    stability: 5,
    difficulty: 3,
    state: 2,
    scheduleStatus: 'review',
    dueAt: dueAt.toISOString(),
    lastReviewAt: new Date(dueAt.getTime() - 5 * DAY).toISOString(),
    reps: 1,
    lapses: 0,
    scheduledDays: 5,
    learningStep: 0,
    updatedAt: NOW.toISOString(),
    ...over,
  };
}

function assemble(
  rows: ReviewCardRow[],
  completedRoots: Record<string, string> = {},
  opts: {
    newCap?: number;
    reviewCap?: number;
    newUsedToday?: number;
    /** 注入不同时刻（跨日/自然日边界测试用；缺省 NOW） */
    now?: Date;
  } = {},
) {
  return assembleDailyPlan({
    rows,
    now: NOW,
    wordsByRoot: bundle.wordsByRoot,
    rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
    completedRoots,
    ...opts,
  });
}

/** 按 root.order 取前 n 个有词根 */
function firstRoots(n: number): string[] {
  return [...bundle.wordsByRoot.keys()]
    .sort((a, b) => (bundle.rootById.get(a)!.order) - (bundle.rootById.get(b)!.order))
    .slice(0, n);
}

describe('每日计划：配额口径（D22 裁决 ②）', () => {
  it('标准档常量：新词 15 / 复习 100，成本估计 12s/90s', () => {
    expect(DAILY_NEW_CAP).toBe(15);
    expect(DAILY_REVIEW_CAP).toBe(100);
    expect(SECONDS_PER_REVIEW).toBe(12);
    expect(SECONDS_PER_NEW_WORD).toBe(90);
  });

  it('空状态：无到期卡 → 复习 0，新词按 root.order 取前 15（= 3 个根）', () => {
    const plan = assemble([]);
    expect(plan.review).toEqual([]);
    expect(plan.dueCount).toBe(0);
    expect(plan.backlog).toBe(0);
    expect(plan.newCap).toBe(DAILY_NEW_CAP);
    expect(plan.newWords).toHaveLength(DAILY_NEW_CAP);
    expect(plan.newCount).toBeGreaterThan(DAILY_NEW_CAP);
    // 前 15 词恰好来自 root.order 最小的 3 个有词根
    const roots = firstRoots(3);
    expect(new Set(plan.newWords.map((w) => w.rootId))).toEqual(new Set(roots));
    expect(plan.estimatedMinutes).toBe(
      Math.round((DAILY_NEW_CAP * SECONDS_PER_NEW_WORD) / 60),
    );
  });

  it('已完成根的词不计入新词（空串完成时间按未完成，与 D16 口径一致）', () => {
    const [r1, r2] = firstRoots(2);
    const words1 = bundle.wordsByRoot.get(r1)!;
    const plan = assemble([], { [r1]: '2026-01-07T10:00:00.000Z' });
    expect(plan.newWords.some((w) => w.rootId === r1)).toBe(false);
    expect(plan.newCount).toBeGreaterThan(0);

    const emptyTime = assemble([], { [r1]: '', [r2]: '2026-01-07T10:00:00.000Z' });
    expect(emptyTime.newWords.some((w) => w.rootId === r1)).toBe(true); // '' = 未完成
    expect(emptyTime.newWords.some((w) => w.rootId === r2)).toBe(false);
    expect(words1.length).toBe(5);
  });

  it('已有 review_cards 的词防御性剔除出新词', () => {
    const [r1] = firstRoots(1);
    const w0 = bundle.wordsByRoot.get(r1)![0];
    const plan = assemble([row(w0.id, new Date(NOW.getTime() - DAY))]);
    expect(plan.newWords.some((w) => w.wordId === w0.id)).toBe(false);
    // 该根未完成，其余 4 词仍算新词
    expect(plan.newWords.filter((w) => w.rootId === r1)).toHaveLength(4);
  });
});

describe('每日计划：到期队列排序与顺延（D22 裁决 ②）', () => {
  it('105 张到期卡 → 入队 100、积压 5、新词暂停（newCap=0）', () => {
    const ids = bundle.words.map((w) => w.id).slice(0, 105);
    const rows = ids.map((id, i) =>
      row(id, new Date(NOW.getTime() - i * 3600_000)), // 逐时递增地过期
    );
    const plan = assemble(rows);
    expect(plan.dueCount).toBe(105);
    expect(plan.review).toHaveLength(DAILY_REVIEW_CAP);
    expect(plan.backlog).toBe(5);
    expect(plan.newCap).toBe(0);
    expect(plan.newWords).toEqual([]);
    expect(plan.estimatedMinutes).toBe(
      Math.round((DAILY_REVIEW_CAP * SECONDS_PER_REVIEW) / 60),
    );
    const disp = planDisplay(plan);
    expect(disp.reviewText).toBe('105/100');
    expect(disp.newText).toBe('0/15');
    expect(disp.hasBacklog).toBe(true);
  });

  it('超期桶最久优先；今日到期桶按 root.order 分组', () => {
    const roots = firstRoots(4);
    const [earlyRoot, lateRoot] = [roots[0], roots[3]];
    const earlyWord = bundle.wordsByRoot.get(earlyRoot)![0];
    const lateWord = bundle.wordsByRoot.get(lateRoot)![0];

    // 两张超期卡：lateWord 过期更久
    const old = row(lateWord.id, new Date(NOW.getTime() - 3 * DAY));
    const newer = row(earlyWord.id, new Date(NOW.getTime() - 1 * DAY));
    // 两张今日到期卡（root.order 小的应排在超期之后、且先于 root.order 大者）
    const todayAWord = bundle.wordsByRoot.get(roots[1])![0];
    const todayBWord = bundle.wordsByRoot.get(roots[2])![0];
    const todayA = row(todayAWord.id, startOfLocalDay(NOW));
    const todayB = row(todayBWord.id, new Date(startOfLocalDay(NOW).getTime() + 3600_000));

    const plan = assemble([todayB, todayA, newer, old]);
    const order = plan.review.map((r) => r.wordId);
    expect(order).toEqual([lateWord.id, earlyWord.id, todayAWord.id, todayBWord.id]);
    expect(plan.review[0].overdue).toBe(true);
    expect(plan.review[1].overdue).toBe(true);
    expect(plan.review[2].overdue).toBe(false);
    expect(plan.review[3].overdue).toBe(false);
  });

  it('dayStart 边界：恰在零点 = 今日，前 1ms = 超期', () => {
    const roots = firstRoots(2);
    const w0 = bundle.wordsByRoot.get(roots[0])![0];
    const w1 = bundle.wordsByRoot.get(roots[1])![0];
    const ds = startOfLocalDay(NOW).getTime();
    const plan = assemble([
      row(w0.id, new Date(ds)),
      row(w1.id, new Date(ds - 1)),
    ]);
    expect(plan.review[0].wordId).toBe(w1.id); // 超期 1ms 优先
    expect(plan.review[0].overdue).toBe(true);
    expect(plan.review[1].wordId).toBe(w0.id);
    expect(plan.review[1].overdue).toBe(false);
  });

  it('同根组内洗牌确定性：同日同输入两次同序（禁 Math.random）', () => {
    const [r] = firstRoots(1);
    const words = bundle.wordsByRoot.get(r)!;
    const rows = words.map((w) => row(w.id, startOfLocalDay(NOW)));
    const a = assemble(rows).review.map((x) => x.wordId);
    const b = assemble(rows).review.map((x) => x.wordId);
    expect(a).toEqual(b);
    expect(new Set(a).size).toBe(5); // 全部入队且无重复
  });
});

describe('每日计划：7 日 forecast 负载（D22 3c-2）', () => {
  it('7 桶、超期归首桶、7 天外不计、日期签递增', () => {
    const day0 = startOfLocalDay(NOW).getTime();
    const rows = [
      row('a', new Date(NOW.getTime() - 3 * DAY)), // 超期 → 桶0
      row('b', new Date(day0)), // 今日零点 → 桶0
      row('c', new Date(day0 + 2 * DAY + 3_600_000)), // 桶2
      row('d', new Date(day0 + 8 * DAY)), // 8 天后 → 忽略
    ];
    const fc = buildForecast(rows, NOW, 7);
    expect(fc).toHaveLength(7);
    expect(fc.map((d) => d.count)).toEqual([2, 0, 1, 0, 0, 0, 0]);
    expect(fc[0].label).toBe(`${NOW.getMonth() + 1}/${NOW.getDate()}`);
    expect(fc[1].dateKey > fc[0].dateKey).toBe(true);
    expect(new Set(fc.map((d) => d.dateKey)).size).toBe(7);
  });

  it('空 rows → 7 个零值桶；非法 dueAt 跳过不炸', () => {
    const empty = buildForecast([], NOW);
    expect(empty).toHaveLength(7);
    expect(empty.every((d) => d.count === 0)).toBe(true);
    const bad = buildForecast([{ dueAt: 'not-a-date' }], NOW);
    expect(bad.every((d) => d.count === 0)).toBe(true);
  });

  it('assembleDailyPlan 携带 forecast（当前到期落入首桶）', () => {
    const plan = assemble([row('a', NOW)]);
    expect(plan.forecast).toHaveLength(7);
    expect(plan.forecast[0].count).toBe(1);
    expect(plan.forecast.slice(1).every((d) => d.count === 0)).toBe(true);
  });
});

describe('每日计划：退化与展示', () => {
  it('全部完成（已学所有根、无到期卡）→ 计数归零、预计 0 分钟', () => {
    const completed: Record<string, string> = {};
    for (const id of bundle.wordsByRoot.keys()) completed[id] = '2026-01-01T00:00:00.000Z';
    const plan = assemble([], completed);
    expect(plan.dueCount).toBe(0);
    expect(plan.newCount).toBe(0);
    expect(plan.newWords).toEqual([]);
    expect(plan.estimatedMinutes).toBe(0);
  });

  it('未到期卡不进队列（未来 due 不算 backlog）', () => {
    const [r] = firstRoots(1);
    const w0 = bundle.wordsByRoot.get(r)![0];
    const plan = assemble([row(w0.id, new Date(NOW.getTime() + DAY))]);
    expect(plan.dueCount).toBe(0);
    expect(plan.backlog).toBe(0);
    // 该词有卡 → 新词口径也剔除
    expect(plan.newWords.some((w) => w.wordId === w0.id)).toBe(false);
  });

  it('自定义配额（计划页预设档与测试注入）生效', () => {
    const ids = bundle.words.map((w) => w.id).slice(0, 12);
    const rows = ids.map((id) => row(id, new Date(NOW.getTime() - DAY)));
    const plan = assemble(rows, {}, { newCap: 5, reviewCap: 10 });
    expect(plan.review).toHaveLength(10);
    expect(plan.backlog).toBe(2);
    expect(plan.newCap).toBe(0);
    const ok = assemble([], {}, { newCap: 5, reviewCap: 10 });
    expect(ok.newWords).toHaveLength(5);
    expect(ok.newCap).toBe(5);
    expect(ok.configuredNewCap).toBe(5);
    expect(ok.reviewCap).toBe(10);
  });
});

describe('D23 学习计划：配额预设与合法性闸门', () => {
  it('预设档均为 5 的倍数且含默认 15；非法值拒绝', () => {
    expect([...DAILY_NEW_OPTIONS]).toEqual([5, 10, 15, 20, 25, 30]);
    expect(DAILY_NEW_OPTIONS).toContain(DAILY_NEW_CAP);
    for (const n of DAILY_NEW_OPTIONS) expect(isValidDailyNewCap(n)).toBe(true);
    expect(isValidDailyNewCap(7)).toBe(false);
    expect(isValidDailyNewCap(35)).toBe(false);
    expect(isValidDailyNewCap(0)).toBe(false);
    expect(isValidDailyNewCap('15')).toBe(false);
    expect(isValidDailyNewCap(15.5)).toBe(false);
    expect(isValidDailyNewCap(Number.NaN)).toBe(false);
  });
});

describe('D23 呈现口径：isDueForPlan（Review 按自然日，短步按时间戳）', () => {
  const dayStartMs = startOfLocalDay(NOW).getTime();

  it('Review 态：当天晚些到期 → 一早就算 due；明天到期 → 不算', () => {
    const [r] = firstRoots(1);
    const w = bundle.wordsByRoot.get(r)![0];
    // 当天 20:00（本地）到期：严格时间戳下 now=凌晨时未到，自然日口径下已到
    const morning = new Date(dayStartMs + 2 * 3_600_000); // 本地凌晨 2 点
    const laterToday = row(w.id, new Date(dayStartMs + 20 * 3_600_000));
    expect(isDueForPlan(laterToday, morning)).toBe(true);
    // 明天中午到期（+36h 规避 DST 边界）→ 今天不算
    const tomorrow = row(w.id, new Date(dayStartMs + 36 * 3_600_000));
    expect(isDueForPlan(tomorrow, morning)).toBe(false);
    // 昨天中午到期 → 超期，算 due
    const yesterday = row(w.id, new Date(dayStartMs - 12 * 3_600_000));
    expect(isDueForPlan(yesterday, morning)).toBe(true);
  });

  it('Review 态：非法 dueAt 不算 due（防御性，不阻断队列）', () => {
    expect(isDueForPlan({ ...row('ghost', NOW), dueAt: 'not-a-date' }, NOW)).toBe(false);
  });

  it('Learning 态：10 分钟短步按时间戳，未到就是未到', () => {
    const inTen = row('learn', new Date(NOW.getTime() + 10 * 60_000), {
      state: 1,
      scheduleStatus: 'learning',
    });
    expect(isDueForPlan(inTen, NOW)).toBe(false);
    const past = row('learn', new Date(NOW.getTime() - 60_000), {
      state: 1,
      scheduleStatus: 'learning',
    });
    expect(isDueForPlan(past, NOW)).toBe(true);
  });

  it('计划装配采用 isDueForPlan：当天晚些到期的 Review 卡一早进入队列', () => {
    const roots = firstRoots(1);
    const w = bundle.wordsByRoot.get(roots[0])![0];
    const morning = new Date(dayStartMs + 2 * 3_600_000);
    const laterToday = row(w.id, new Date(dayStartMs + 20 * 3_600_000));
    const plan = assemble([laterToday], {}, { now: morning });
    expect(plan.dueCount).toBe(1);
    expect(plan.review.map((x) => x.wordId)).toEqual([w.id]);
    expect(plan.gate.reason).toBe('reviews');
  });
});

describe('D23 学习计划：今日用量与闸门（先复习 → 再学新词）', () => {
  it('用量抵扣剩余配额：10/15 已学 → 剩 5 词可学', () => {
    const plan = assemble([], {}, { newCap: 15, newUsedToday: 10 });
    expect(plan.newUsedToday).toBe(10);
    expect(plan.newCap).toBe(5);
    expect(plan.newWords).toHaveLength(5);
    expect(plan.gate).toMatchObject({ locked: false, reason: null, newUsed: 10, newCap: 5 });
  });

  it('配额用尽 → 新词锁（reason quota），与积压暂停同为 0 但锁因不同', () => {
    const plan = assemble([], {}, { newCap: 15, newUsedToday: 15 });
    expect(plan.newCap).toBe(0);
    expect(plan.newWords).toEqual([]);
    expect(plan.gate).toMatchObject({ locked: true, reason: 'quota', newUsed: 15, configuredNewCap: 15 });
    expect(planDisplay(plan).newText).toBe('0/15');

    // 用量超过（中途调低配额）同样锁死
    const lowered = assemble([], {}, { newCap: 10, newUsedToday: 15 });
    expect(lowered.gate.reason).toBe('quota');
  });

  it('有到期复习 → 闸门 reason reviews，配额仍在但要先复习', () => {
    const [r] = firstRoots(1);
    const w = bundle.wordsByRoot.get(r)![0];
    const plan = assemble([row(w.id, NOW)], {}, { newCap: 15, newUsedToday: 0 });
    expect(plan.gate).toMatchObject({
      locked: true,
      reason: 'reviews',
      dueCount: 1,
      queueCount: 1,
      newUsed: 0,
      newCap: 15,
    });
    // 新词目标仍在（复习后可学 15），只是入口被闸门锁住
    expect(plan.newWords).toHaveLength(15);
  });

  it('积压 → 新词配额整体暂停（D22 规则 2 保留），锁因归 reviews', () => {
    const ids = bundle.words.map((w) => w.id).slice(0, 105);
    const rows = ids.map((id, i) => row(id, new Date(NOW.getTime() - i * 3600_000)));
    const plan = assemble(rows, {}, { newCap: 15, newUsedToday: 0 });
    expect(plan.backlog).toBe(5);
    expect(plan.newCap).toBe(0);
    expect(plan.gate.reason).toBe('reviews'); // 有 100 词队列，先复习
  });

  it('buildStudyGate 裁决：队列 > 配额（reviews 优先），无队列才看配额', () => {
    const base = { dueCount: 0, queueCount: 0, newUsed: 0, configuredNewCap: 15, newCap: 15 };
    expect(buildStudyGate(base)).toMatchObject({ locked: false, reason: null });
    expect(buildStudyGate({ ...base, queueCount: 3 })).toMatchObject({ locked: true, reason: 'reviews' });
    expect(buildStudyGate({ ...base, newCap: 0 })).toMatchObject({ locked: true, reason: 'quota' });
    // 队列与配额同耗尽：先报 reviews（有队列可清）
    expect(buildStudyGate({ ...base, queueCount: 3, newCap: 0 })).toMatchObject({
      locked: true,
      reason: 'reviews',
    });
  });
});

describe('D23 修订：今日新词批次分组（总览页逐根渲染）', () => {
  it('按根聚合，保持根出现顺序与组内词序', () => {
    const batch = groupNewWordsByRoot([
      { wordId: 'congenital', rootId: 'gen' },
      { wordId: 'progeny', rootId: 'gen' },
      { wordId: 'nascent', rootId: 'nat' },
      { wordId: 'innate', rootId: 'nat' },
      { wordId: 'orthodox', rootId: 'orth' },
    ]);
    expect(batch.map((b) => b.rootId)).toEqual(['gen', 'nat', 'orth']);
    expect(batch[0].words.map((w) => w.wordId)).toEqual(['congenital', 'progeny']);
    expect(batch[2].words.map((w) => w.wordId)).toEqual(['orthodox']);
  });

  it('空输入 → 空批次；同根多次出现合并且组内保序', () => {
    expect(groupNewWordsByRoot([])).toEqual([]);
    const batch = groupNewWordsByRoot([
      { wordId: 'a', rootId: 'x' },
      { wordId: 'b', rootId: 'y' },
      { wordId: 'c', rootId: 'x' },
    ]);
    expect(batch).toHaveLength(2);
    expect(batch[0]).toEqual({
      rootId: 'x',
      words: [
        { wordId: 'a', rootId: 'x' },
        { wordId: 'c', rootId: 'x' },
      ],
    });
  });

  it('真实批次：15 词配额 → 3 个整根（每根 5 词），展平与 plan.newWords 完全一致', () => {
    const plan = assemble([], {}, { newCap: 15, newUsedToday: 0 });
    const batch = groupNewWordsByRoot(plan.newWords);
    expect(batch).toHaveLength(3);
    expect(batch.map((b) => b.words.length)).toEqual([5, 5, 5]);
    // 总览页逐根渲染后再拼接，不能丢词、不能乱序
    expect(batch.flatMap((b) => b.words.map((w) => w.wordId))).toEqual(
      plan.newWords.map((w) => w.wordId),
    );
  });
});

describe('今日新词换组：重新生成词根组合', () => {
  it('保留配额，优先避开当前根，并按根聚合、同日同 seed 可复现', () => {
    const roots = firstRoots(30);
    const current = new Set(roots.slice(0, 3));
    const input = {
      wordsByRoot: bundle.wordsByRoot,
      rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
      completedRoots: {},
      count: 15,
      seed: '2026-01-08:reroll-1',
      excludeRootIds: current,
    };

    const first = rerollNewWordSelection(input);
    const second = rerollNewWordSelection(input);
    expect(second).toEqual(first);
    expect(first).toHaveLength(15);
    expect(new Set(first.map((w) => w.rootId)).size).toBeGreaterThanOrEqual(3);
    expect(first.every((w) => !current.has(w.rootId))).toBe(true);
    for (const batch of groupNewWordsByRoot(first)) {
      expect(batch.words.length).toBeLessThanOrEqual(5);
    }
  });

  it('排除已完成根和已有复习卡词，且启蒙模式只从启蒙根中换组', () => {
    const roots = firstRoots(60);
    const foundation = new Set(roots.slice(0, 10));
    const completed: Record<string, string> = {};
    completed[roots[0]] = '2026-01-08T10:00:00.000Z';
    const oneWordId = bundle.wordsByRoot.get(roots[1])![0].id;

    const rerolled = rerollNewWordSelection({
      wordsByRoot: bundle.wordsByRoot,
      rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
      completedRoots: completed,
      count: 10,
      seed: '2026-01-08:reroll-2',
      excludeWordIds: new Set([oneWordId]),
      foundationMode: true,
      foundationRootIds: foundation,
    });

    expect(rerolled).toHaveLength(10);
    expect(rerolled.every((w) => foundation.has(w.rootId))).toBe(true);
    expect(rerolled.every((w) => w.rootId !== roots[0])).toBe(true);
    expect(rerolled.every((w) => w.wordId !== oneWordId)).toBe(true);
  });

  it('候选不足时允许回落到原组合，但只返回可用且不重复的词根', () => {
    const roots = firstRoots(3);
    const rerolled = rerollNewWordSelection({
      wordsByRoot: bundle.wordsByRoot,
      rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
      completedRoots: {},
      count: 15,
      seed: '2026-01-08:reroll-fallback',
      excludeRootIds: new Set(roots),
      foundationMode: true,
      foundationRootIds: new Set(roots),
    });
    expect(rerolled).toHaveLength(15);
    expect(new Set(rerolled.map((w) => w.rootId)).size).toBe(3);
  });
});

describe('D26 词源启蒙模式：新词队列按层过滤', () => {
  const FOUNDATION = new Set(FOUNDATION_ROOT_IDS);
  /** 启蒙根与进阶根各取一个（按 order 排序保证确定性） */
  const sortedRoots = firstRoots(60);
  const fRoot = sortedRoots.find((id) => FOUNDATION.has(id))!;
  const aRoot = sortedRoots.find((id) => !FOUNDATION.has(id))!;
  expect(fRoot).toBeDefined();
  expect(aRoot).toBeDefined();

  it('foundationMode=true：新词只出启蒙根，进阶根不入队', () => {
    const plan = assembleDailyPlan({
      rows: [],
      now: NOW,
      wordsByRoot: bundle.wordsByRoot,
      rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
      completedRoots: {},
      newCap: 100, // 放大配额，让两种根都会被扫到
      foundationMode: true,
      foundationRootIds: FOUNDATION,
    });
    const rootIds = new Set(plan.newWords.map((w) => w.rootId));
    expect(rootIds.has(aRoot)).toBe(false);
    expect(rootIds.has(fRoot)).toBe(true);
    for (const id of rootIds) expect(FOUNDATION.has(id)).toBe(true);
    // 剩余启蒙根数 = 未完成的启蒙根（有词可教的）
    const expectedRemaining = [...FOUNDATION].filter(
      (id) => bundle.wordsByRoot.has(id),
    ).length;
    expect(plan.foundationRemaining).toBe(expectedRemaining);
  });

  it('启蒙根全部完成后自动解锁进阶（foundationRemaining=0 → 全量队列）', () => {
    const completed: Record<string, string> = {};
    for (const id of FOUNDATION) {
      if (bundle.wordsByRoot.has(id)) completed[id] = '2026-01-01T00:00:00.000Z';
    }
    const plan = assembleDailyPlan({
      rows: [],
      now: NOW,
      wordsByRoot: bundle.wordsByRoot,
      rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
      completedRoots: completed,
      newCap: 15,
      foundationMode: true,
      foundationRootIds: FOUNDATION,
    });
    expect(plan.foundationRemaining).toBe(0);
    // 全部新词来自进阶根
    for (const w of plan.newWords) expect(FOUNDATION.has(w.rootId)).toBe(false);
    expect(plan.newWords.length).toBeGreaterThan(0);
  });

  it('foundationMode=false：恢复全量队列（进阶根重新入队）', () => {
    const plan = assembleDailyPlan({
      rows: [],
      now: NOW,
      wordsByRoot: bundle.wordsByRoot,
      rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
      completedRoots: {},
      newCap: 100,
      foundationMode: false,
      foundationRootIds: FOUNDATION,
    });
    expect(plan.foundationRemaining).toBeNull();
    // 按 order 推进的队列不受分层影响（首个根 = order 最小根）
    expect(plan.newWords[0].rootId).toBe(firstRoots(1)[0]);
  });

  it('foundationMode=true 但未传集合：开关不生效（防御）', () => {
    const plan = assembleDailyPlan({
      rows: [],
      now: NOW,
      wordsByRoot: bundle.wordsByRoot,
      rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
      completedRoots: {},
      newCap: 15,
      foundationMode: true,
    });
    expect(plan.foundationRemaining).toBeNull();
    expect(plan.newWords[0].rootId).toBe(firstRoots(1)[0]);
  });

  it('积压暂停规则与启蒙模式叠加：backlog>0 → 新词为空', () => {
    const dueRows = Array.from({ length: DAILY_REVIEW_CAP + 1 }, (_, i) =>
      row(`overflow-${i}`, new Date(NOW.getTime() - (i + 1) * DAY)),
    );
    const plan = assembleDailyPlan({
      rows: dueRows,
      now: NOW,
      wordsByRoot: bundle.wordsByRoot,
      rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
      completedRoots: {},
      foundationMode: true,
      foundationRootIds: FOUNDATION,
    });
    expect(plan.backlog).toBeGreaterThan(0);
    expect(plan.newWords).toHaveLength(0);
    expect(plan.foundationRemaining).not.toBeNull();
  });
});
