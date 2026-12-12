import { describe, expect, it } from 'vitest';

import {
  _resetSchedulerForTests,
  applyRating,
  cardToRow,
  DESIRED_RETENTION,
  FSRS_VERSION,
  getScheduler,
  isValidRetention,
  isValidWeights,
  LEARNING_STEPS,
  mapResponseToRating,
  MAX_INTERVAL_DAYS,
  Rating,
  RELEARNING_STEPS,
  retrievability,
  RETENTION_STEPS,
  rowToCard,
  seedCard,
  seedRatingForWordStatus,
  State,
} from '../src/lib/fsrs';

const T0 = new Date('2026-01-01T10:00:00.000Z');
const MIN = 60_000;

describe('fsrs 内核：配置口径（D22 裁决 ③④⑤ + D23 修订）', () => {
  it('FSRS-6 / r=0.9 / 最大间隔 365d / 学习步 [10m, 1d]（Again 仍 10 分钟）', () => {
    expect(FSRS_VERSION).toBe('FSRS-6');
    expect(DESIRED_RETENTION).toBe(0.9);
    expect(MAX_INTERVAL_DAYS).toBe(365);
    // D23：第二步 1d → 一次过的新词次日到期（配合 review-plan 自然日呈现）
    expect([...LEARNING_STEPS]).toEqual(['10m', '1d']);
    expect([...RELEARNING_STEPS]).toEqual(['10m']);
  });

  it('D23 次日首复习：Good 播种 → 次日 Review；Hard → 725min Learning；Easy → 8d', async () => {
    const good = await seedCard('d23g', Rating.Good, T0);
    expect(good.state).toBe(State.Review);
    expect((good.dueAt.getTime() - T0.getTime()) / 86_400_000).toBeCloseTo(1, 6);

    const hard = await seedCard('d23h', Rating.Hard, T0);
    expect(hard.state).toBe(State.Learning);
    // Hard = (10m + 1d) / 2 = 725 min（ts-fsrs 两步取均值）
    expect((hard.dueAt.getTime() - T0.getTime()) / 60_000).toBeCloseTo(725, 4);

    const easy = await seedCard('d23e', Rating.Easy, T0);
    expect(easy.state).toBe(State.Review);
    expect((easy.dueAt.getTime() - T0.getTime()) / 86_400_000).toBeCloseTo(8, 6);

    // Again 短步不变（D22 裁决 ④「Again → 当日 relearn」）
    const again = await seedCard('d23a', Rating.Again, T0);
    expect((again.dueAt.getTime() - T0.getTime()) / MIN).toBeCloseTo(10, 6);
  });

  it('Learning 态补对：Again → 10min → Good 推进到 1d 步', async () => {
    const card = await seedCard('d23l', Rating.Again, T0);
    const afterGood = await applyRating('d23l', card, Rating.Good, card.dueAt);
    // ts-fsrs 对 ≥1 天的步骤直接落 Review 态（计划按自然日呈现它）
    expect(afterGood.state).toBe(State.Review);
    expect((afterGood.dueAt.getTime() - card.dueAt.getTime()) / 86_400_000).toBeCloseTo(1, 6);
  });
});

describe('fsrs 内核：播种与回路（3a）', () => {
  it('播种 Good：New → Review，cardId=wordId，reps=1，due > now', async () => {
    const card = await seedCard('w1', Rating.Good, T0);
    expect(card.cardId).toBe('w1');
    expect(card.state).toBe(State.Review);
    expect(card.reps).toBe(1);
    expect(card.stability).toBeGreaterThan(0);
    expect(card.dueAt.getTime()).toBeGreaterThan(T0.getTime());
  });

  it('播种 Again：当日 10 分钟回流（relearn 语义）', async () => {
    const card = await seedCard('w2', Rating.Again, T0);
    expect(card.cardId).toBe('w2');
    expect((card.dueAt.getTime() - T0.getTime()) / MIN).toBeCloseTo(10, 6);
    expect([State.Learning, State.Relearning]).toContain(card.state);
  });

  it('完整回路：Good 播种 → 到期 Again（Relearning+10m，lapses=1）→ relearn Good 毕业回 Review', async () => {
    let card = await seedCard('w3', Rating.Good, T0);
    const due = card.dueAt;

    const afterAgain = await applyRating('w3', card, Rating.Again, due);
    expect(afterAgain.state).toBe(State.Relearning);
    expect(afterAgain.lapses).toBe(1);
    expect((afterAgain.dueAt.getTime() - due.getTime()) / MIN).toBeCloseTo(10, 6);

    const afterRelearn = await applyRating('w3', afterAgain, Rating.Good, afterAgain.dueAt);
    expect(afterRelearn.state).toBe(State.Review);
    expect(afterRelearn.dueAt.getTime()).toBeGreaterThan(afterAgain.dueAt.getTime());
    expect(afterRelearn.reps).toBe(3); // 播种 1 + 到期 Again 1 + relearn Good 1
  });

  it('同输入同输出：seedCard 确定性（无 fuzz、cardId 固定为 wordId）', async () => {
    const a = await seedCard('wdet', Rating.Good, T0);
    const b = await seedCard('wdet', Rating.Good, T0);
    expect(a).toEqual(b);
  });
});

describe('fsrs 内核：可提取性与行映射（3a）', () => {
  it('R(0)=1，R(S)=0.9（S 的定义自洽）', async () => {
    const card = await seedCard('wr', Rating.Good, T0);
    expect(await retrievability(card, T0)).toBeCloseTo(1, 6);
    const atS = new Date(T0.getTime() + card.stability * 86_400_000);
    expect(await retrievability(card, atS)).toBeCloseTo(0.9, 5);
    // 单调衰减
    const r0 = await retrievability(card, T0);
    const r1 = await retrievability(card, new Date(T0.getTime() + card.stability * 0.5 * 86_400_000));
    const r2 = await retrievability(card, atS);
    expect(r0).toBeGreaterThan(r1);
    expect(r1).toBeGreaterThan(r2);
  });

  it('cardToRow → rowToCard 往返等价（Date ↔ ISO）', async () => {
    const card = await seedCard('wrt', Rating.Good, T0);
    const row = cardToRow(card, new Date('2026-01-01T10:00:05.000Z'));
    expect(row.wordId).toBe('wrt');
    expect(row.dueAt).toBe(card.dueAt.toISOString());
    expect(row.lastReviewAt).toBe(card.lastReviewAt!.toISOString());
    expect(row.updatedAt).toBe('2026-01-01T10:00:05.000Z');
    const back = rowToCard(row);
    expect(back).toEqual(card);
  });
});

describe('fsrs 内核：评分折算（D22 裁决 ④）', () => {
  it('学习流播种：clean→Good、drilled→Again、skipped→Good、hard/pending→不播', () => {
    expect(seedRatingForWordStatus('clean')).toBe(Rating.Good);
    expect(seedRatingForWordStatus('drilled')).toBe(Rating.Again);
    expect(seedRatingForWordStatus('skipped')).toBe(Rating.Good);
    expect(seedRatingForWordStatus('hard')).toBeNull();
    expect(seedRatingForWordStatus('pending')).toBeNull();
  });

  it('答题映射：错→Again；提示后对→Hard；蒙对→Again；极快/自评→Easy；普通对→Good', () => {
    // 首次答错（含部分分）→ Again，即便答得很慢
    expect(
      mapResponseToRating({ isCorrect: false, grade: 0, hintUsed: false, responseTimeMs: 500 }),
    ).toBe(Rating.Again);
    expect(
      mapResponseToRating({ isCorrect: false, grade: 0.5, hintUsed: true, responseTimeMs: 5000 }),
    ).toBe(Rating.Again);
    // 提示后对：grade 已被 capForHint 压为 0.5，必须先看 isCorrect/hintUsed → Hard
    expect(
      mapResponseToRating({ isCorrect: true, grade: 0.5, hintUsed: true, responseTimeMs: 3000 }),
    ).toBe(Rating.Hard);
    // 蒙对：无提示但 grade<1（如 MCQ <800ms 快答）→ Again，与 grading「蒙对算错」一致
    expect(
      mapResponseToRating({ isCorrect: true, grade: 0.5, hintUsed: false, responseTimeMs: 700 }),
    ).toBe(Rating.Again);
    // 极快 / 自评太简单 → Easy
    expect(
      mapResponseToRating({ isCorrect: true, grade: 1, hintUsed: false, responseTimeMs: 800 }),
    ).toBe(Rating.Easy);
    expect(
      mapResponseToRating({
        isCorrect: true,
        grade: 1,
        hintUsed: false,
        responseTimeMs: 4000,
        selfEasy: true,
      }),
    ).toBe(Rating.Easy);
    // 普通一次过 → Good（>=1.5s 不推断 Easy）
    expect(
      mapResponseToRating({ isCorrect: true, grade: 1, hintUsed: false, responseTimeMs: 2500 }),
    ).toBe(Rating.Good);
    // 阈值可调
    expect(
      mapResponseToRating({
        isCorrect: true,
        grade: 1,
        hintUsed: false,
        responseTimeMs: 1400,
        fastThresholdMs: 1000,
      }),
    ).toBe(Rating.Good);
  });

  it('运行配置：r 三档 / 个性化权重切换会重建调度器（D22 3c）', async () => {
    _resetSchedulerForTests();
    const s90 = await getScheduler({ desiredRetention: 0.9 });
    expect(s90.config.desiredRetention[1]).toBe(0.9);

    const s85 = await getScheduler({ desiredRetention: 0.85 });
    expect(s85.config.desiredRetention[1]).toBe(0.85);
    expect(s85).not.toBe(s90); // 配置变更 → 重建单例

    const fakeWeights = Array.from({ length: 21 }, (_, i) => 1 + i * 0.1);
    const sw = await getScheduler({ desiredRetention: 0.9, weights: fakeWeights });
    expect(sw.config.weights).toEqual(fakeWeights);
    expect(sw.config.desiredRetention[1]).toBe(0.9);

    const s90b = await getScheduler({ desiredRetention: 0.9 });
    expect(s90b.config.desiredRetention[1]).toBe(0.9);
    expect(s90b.config.weights).not.toEqual(fakeWeights); // 撤掉个性化 → 回默认
    _resetSchedulerForTests();
  });

  it('设置合法性闸门：retention ∈ {0.85,0.9,0.95}；weights 须 21 条正有限数', () => {
    expect([...RETENTION_STEPS]).toEqual([0.85, 0.9, 0.95]);
    expect(isValidRetention(0.85)).toBe(true);
    expect(isValidRetention(0.9)).toBe(true);
    expect(isValidRetention(0.95)).toBe(true);
    expect(isValidRetention(0.92)).toBe(false);
    expect(isValidRetention('0.9')).toBe(false);

    expect(isValidWeights(Array.from({ length: 21 }, () => 1.5))).toBe(true);
    expect(isValidWeights(Array.from({ length: 20 }, () => 1))).toBe(false); // 条数不对
    expect(isValidWeights([...Array(20).fill(1), 0])).toBe(false); // 非正
    expect(isValidWeights([...Array(20).fill(1), Number.NaN])).toBe(false);
    expect(isValidWeights('nope')).toBe(false);
  });
});
