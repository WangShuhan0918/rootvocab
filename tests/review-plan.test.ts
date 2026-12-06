import { describe, expect, it } from 'vitest';

import { getDataBundle } from '../src/lib/data';
import type { ReviewCardRow } from '../src/lib/fsrs';
import {
  assembleDailyPlan,
  buildForecast,
  DAILY_NEW_CAP,
  DAILY_REVIEW_CAP,
  planDisplay,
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
  caps: { newCap?: number; reviewCap?: number } = {},
) {
  return assembleDailyPlan({
    rows,
    now: NOW,
    wordsByRoot: bundle.wordsByRoot,
    rootOrderById: new Map(bundle.roots.map((r) => [r.id, r.order])),
    completedRoots,
    ...caps,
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

  it('自定义配额（设置页三档与测试注入）生效', () => {
    const ids = bundle.words.map((w) => w.id).slice(0, 12);
    const rows = ids.map((id) => row(id, new Date(NOW.getTime() - DAY)));
    const plan = assemble(rows, {}, { newCap: 5, reviewCap: 10 });
    expect(plan.review).toHaveLength(10);
    expect(plan.backlog).toBe(2);
    expect(plan.newCap).toBe(0);
    const ok = assemble([], {}, { newCap: 5, reviewCap: 10 });
    expect(ok.newWords).toHaveLength(5);
    expect(ok.newCap).toBe(5);
  });
});
