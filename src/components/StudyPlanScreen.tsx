/**
 * 学习计划（D23 · 用户 2026-12-11「选择每天学习的单词数量 + 第二天先复习」）。
 *
 * 一页两件事：
 *  1. 配额：每日新词预设档（5/10/15/20/25/30，写 meta `daily_new_cap`）；
 *  2. 流程总览：今日 ①复习 → ②学新词 的实时状态与入口，闸门口径与首页/quiz 同源
 *     （buildDailyReviewPlan 内的 assembleDailyPlan，纯函数核单点）。
 *
 * 两处挂载（用户 2026-12-12「把这个界面设置为登陆的显示界面」）：
 *  - `app/(tabs)/index.tsx`（首页 tab = 应用入口/登陆页）：`standalone = false`，
 *    顶部无「返回首页」，底部 tab 栏即主导航，footer 只留「浏览词库 / 调度设置」快捷链；
 *  - `app/plan.tsx`（/plan 独立全屏视图）：`standalone = true`，保留返回链与原版观感。
 *
 * 近 7 日答对率（D22 3c）自原首页「今日复习」面板迁入进度卡：首页面板退役后，
 * 这是该指标在主界面的唯一落点；纯读不反写调度。
 *
 * 红线自检：不写 review_cards、不触发 applyRating——FSRS 仍是唯一间隔调度器；
 * 本页只决定「展示什么、何时呈现」；now 由调用方注入，无生成物墙钟。
 */
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { FadeIn, ProgressRing } from '@/components/motion';
import { InstallHint } from '@/components/InstallHint';
import { SCREEN_COLUMN } from '@/components/screen';
import { Ionicons } from '@expo/vector-icons';
import { Link, useFocusEffect, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radii, shadows } from '@/theme';

import { getDataBundle, type DataBundle } from '@/lib/data';
import {
  buildDailyReviewPlan,
  DAILY_REVIEW_CAP,
  type DailyReviewPlan,
} from '@/lib/review';
import {
  DAILY_NEW_CAP,
  DAILY_NEW_OPTIONS,
  SECONDS_PER_NEW_WORD,
  SECONDS_PER_REVIEW,
  type DailyNewOption,
} from '@/lib/review-plan';
import {
  getAnyActiveSession,
  getCompletedRoots,
  getRecentAccuracy,
  getSettings,
  initStorage,
  isStorageInvalidStateError,
  resetStorageConnection,
  setDailyNewCap,
  type AppSettings,
} from '@/lib/storage';
import type { SessionState } from '@/lib/session';

type StepTone = 'active' | 'done' | 'locked';

const PHASE_LABEL: Record<SessionState['phase'], string> = {
  l1: 'L1 盲测',
  l2: 'L2 语境',
  l3: 'L3 强化',
  summary: '已完成',
};

function FlowStep({
  index,
  title,
  status,
  tone,
  detail,
  action,
}: {
  index: number;
  title: string;
  status: string;
  tone: StepTone;
  detail: string;
  action?: ReactNode;
}) {
  return (
    <View
      style={[
        styles.step,
        tone === 'active' ? styles.stepActive : tone === 'done' ? styles.stepDone : styles.stepLocked,
      ]}
    >
      <View style={styles.stepHead}>
        <View
          style={[
            styles.stepIndex,
            tone === 'done' ? styles.stepIndexDone : tone === 'active' ? styles.stepIndexActive : null,
          ]}
        >
          <Text
            style={[
              styles.stepIndexText,
              tone === 'done' ? styles.stepIndexTextDone : null,
            ]}
          >
            {tone === 'done' ? '✓' : index}
          </Text>
        </View>
        <Text style={styles.stepTitle}>{title}</Text>
        <Text
          style={[
            styles.stepStatus,
            tone === 'active' ? styles.stepStatusActive : tone === 'done' ? styles.stepStatusDone : null,
          ]}
        >
          {status}
        </Text>
      </View>
      <Text style={styles.stepDetail}>{detail}</Text>
      {action}
    </View>
  );
}

export default function StudyPlanScreen({ standalone = false }: { standalone?: boolean }) {
  const router = useRouter();
  const [bundle, setBundle] = useState<DataBundle | null>(null);
  const [dataError, setDataError] = useState<string | null>(null);
  const [plan, setPlan] = useState<DailyReviewPlan | null>(null);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [completed, setCompleted] = useState<Record<string, string>>({});
  const [loadError, setLoadError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  // D22 3c：近 7 日答对率（自原首页「今日复习」面板迁入，纯读不反写调度）
  const [accuracy, setAccuracy] = useState<{ correct: number; total: number } | null>(null);
  // 在途训练：首页首屏给出「继续上次训练」入口，避免用户回到词库找根
  const [activeSession, setActiveSession] = useState<SessionState | null>(null);

  // 数据包构建期已过 validate 闸门；此处只做一次性载入
  useEffect(() => {
    try {
      setBundle(getDataBundle());
    } catch (e) {
      setDataError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  const reload = useCallback(async () => {
    if (!bundle) return;
    const loadOnce = async () => {
      await initStorage();
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 86_400_000);
      const [c, s, acc, active] = await Promise.all([
        getCompletedRoots(),
        getSettings(),
        getRecentAccuracy(weekAgo),
        getAnyActiveSession(),
      ]);
      const p = await buildDailyReviewPlan(bundle, c, now);
      return { c, s, acc, active, p };
    };

    let loaded: Awaited<ReturnType<typeof loadOnce>>;
    try {
      loaded = await loadOnce();
    } catch (e) {
      if (!isStorageInvalidStateError(e)) throw e;
      // PWA/OPFS 句柄升级或后台恢复后可能处于 InvalidState：丢弃句柄重开，不清用户数据。
      await resetStorageConnection();
      await initStorage();
      loaded = await loadOnce();
    }

    setCompleted(loaded.c);
    setSettings(loaded.s);
    setAccuracy(loaded.acc);
    setPlan(loaded.p);
    setActiveSession(loaded.active);
    setLoadError(null); // 后续成功重载要清掉上一次的失败提示
  }, [bundle]);

  // 聚焦刷新：完成复习/训练返回、跨零点后配额滚动，都要重算
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      reload().catch((e) => {
        if (!cancelled) setLoadError(e instanceof Error ? e.message : String(e));
      });
      return () => {
        cancelled = true;
      };
    }, [reload]),
  );

  const chooseCap = async (n: DailyNewOption) => {
    try {
      await setDailyNewCap(n);
      await reload();
      setMsg(`每日新词已设为 ${n} 个`);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : String(e));
    }
  };

  // 首页/登陆页语境的首屏纪律：settings（配额）与 plan（流程闸门）到齐前不出内容——
  // 否则配额卡会先闪现缺省 15 再跳成真实档位（原首页状态卡是 plan 到齐才挂载，无此问题）。
  // reload 失败（loadError）时改走「内容 + 错误卡」，不卡在无限 loading。
  const ready = settings !== null && plan !== null;

  if (dataError) {
    // 数据层失败是全局阻断：standalone 视图给「返回首页」，首页自身给「去词库」作退路
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.errorTitle}>数据加载失败</Text>
        <Text style={styles.errorLine}>{dataError}</Text>
        <Link href={standalone ? '/' : '/roots'} asChild>
          <Pressable accessibilityRole="button">
            <Text style={styles.link}>{standalone ? '← 返回首页' : '→ 去词库'}</Text>
          </Pressable>
        </Link>
      </ScrollView>
    );
  }

  if (!bundle || (!ready && !loadError)) {
    // 服务端渲染与 JS 首帧都走这里——绝不能返回 null：
    // 返回 null 会让 SSR HTML 只剩底部 tab 栏，iPhone 上 JS 未接管时表现为「全空白」。
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.loading}>正在准备学习计划…</Text>
      </ScrollView>
    );
  }

  const cap = settings?.dailyNewCap ?? DAILY_NEW_CAP;
  const rootCount = bundle.roots.length;
  const totalWords = bundle.words.length;
  const learnedRootIds = Object.keys(completed).filter((id) => bundle.rootById.has(id));
  const learnedWords = learnedRootIds.reduce(
    (sum, id) => sum + (bundle.wordsByRoot.get(id)?.length ?? 0),
    0,
  );
  const daysLeft =
    cap > 0 && learnedWords < totalWords ? Math.ceil((totalWords - learnedWords) / cap) : null;
  const progressPct = totalWords > 0 ? Math.min(100, Math.round((learnedWords / totalWords) * 100)) : 0;
  const accPct =
    accuracy && accuracy.total > 0
      ? Math.round((accuracy.correct / accuracy.total) * 100)
      : null;

  const reviewPending = (plan?.dueCount ?? 0) > 0;
  // 单个词 12s 会四舍五入成 0 分钟——有待复习时至少显示 1 分钟
  const reviewMinutes = plan && plan.review.length > 0
    ? Math.max(1, Math.round((plan.review.length * SECONDS_PER_REVIEW) / 60))
    : 0;
  // 首屏 hero 的今日进度：复习（完成后 reload 才翻页）+ 新词（今日已用）
  const heroReviewTarget = plan?.dueCount ?? 0;
  const heroReviewDone = reviewPending ? 0 : plan?.review.length ?? 0;
  const heroNewTarget = plan?.configuredNewCap ?? cap;
  const heroNewDone = plan?.newUsedToday ?? 0;
  const heroTarget = heroReviewTarget + heroNewTarget;
  const heroDone = heroReviewDone + heroNewDone;
  const heroPct = heroTarget > 0 ? Math.min(100, Math.round((heroDone / heroTarget) * 100)) : 0;
  // 今日新词的词根分布（去重、展示前 4），hero 内容条
  const todayRoots = plan ? Array.from(new Set(plan.newWords.map((w) => w.rootId))) : [];
  const activePhaseLabel = activeSession ? PHASE_LABEL[activeSession.phase] : '';
  const activeProgress =
    activeSession && activeSession.levelQueue.length > 0
      ? `${Math.min(activeSession.queueIndex + 1, activeSession.levelQueue.length)}/${activeSession.levelQueue.length}`
      : '';
  const step1Tone: StepTone = !plan ? 'locked' : reviewPending ? 'active' : 'done';
  const step1Status = !plan ? '…' : reviewPending ? '待完成' : '已完成';
  const step1Detail = !plan
    ? '载入中…'
    : reviewPending
      ? `${plan.dueCount} 词待复习 · 约 ${reviewMinutes} 分钟`
      : '今日无到期复习';

  const quotaReady =
    !!plan &&
    plan.gate.reason === null &&
    plan.newCap > 0 &&
    plan.newWords.length > 0;
  const step2Tone: StepTone = !plan
    ? 'locked'
    : plan.gate.reason === 'reviews'
      ? 'locked'
      : plan.gate.reason === 'quota'
        ? 'done'
        : 'active';
  const step2Status = !plan
    ? '…'
    : plan.gate.reason === 'reviews'
      ? '待解锁'
      : plan.gate.reason === 'quota'
        ? '已完成'
        : '可开始';
  const step2Detail = !plan
    ? '载入中…'
    : plan.gate.reason === 'reviews'
      ? `完成上方复习后解锁 ${plan.newCap} 个新词`
      : plan.gate.reason === 'quota'
        ? `今日已学 ${plan.newUsedToday}/${plan.configuredNewCap} 个新词`
        : `还可学 ${plan.newCap} 个新词 · 约 ${Math.round((plan.newCap * SECONDS_PER_NEW_WORD) / 60)} 分钟`;

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
      <View style={styles.header}>
        {standalone ? (
          <Link href="/" asChild>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.backButton, pressed ? styles.pressed : null]}
            >
              <Ionicons name="arrow-back" size={16} color={colors.primaryStrong} />
              <Text style={styles.back}>返回首页</Text>
            </Pressable>
          </Link>
        ) : null}
        <Text style={styles.title}>学习计划</Text>
        <Text style={styles.subtitle}>每天定个小目标：先复习，再学新词</Text>
      </View>

      {loadError ? (
        <View style={styles.errorCard}>
          <Text style={styles.errorLine}>计划读取失败：{loadError}</Text>
          <Text style={styles.errorHint}>仍可去词库浏览词根；答题页会在需要时重试。</Text>
        </View>
      ) : null}

      {!standalone ? <InstallHint /> : null}

      {/* ── 首屏 Hero：今日进度（圆环为签名视觉） + 主行动 ── */}
      <View style={styles.hero}>
        <View style={styles.heroGlow} />
        <View style={styles.heroGlow2} />
        <View style={styles.heroTop}>
          <Text style={styles.heroEyebrow}>TODAY'S PLAN</Text>
          {activeSession && activeSession.phase !== 'summary' ? (
            <View style={styles.heroChip}>
              <Ionicons name="play-circle-outline" size={14} color="#BFDBFE" />
              <Text style={styles.heroChipText}>
                未完成 · {activePhaseLabel}
                {activeProgress ? ` ${activeProgress}` : ''}
              </Text>
            </View>
          ) : null}
        </View>

        <FadeIn duration={240}>
          <View style={styles.heroMain}>
            <View style={styles.heroMainLeft}>
              <Text style={styles.heroTitle}>每天一小步，词根连成线。</Text>
              <View style={styles.heroStats}>
                <View style={styles.heroStat}>
                  <Text style={styles.heroStatValue}>{heroReviewTarget}</Text>
                  <Text style={styles.heroStatLabel}>待复习</Text>
                </View>
                <View style={styles.heroStatDivider} />
                <View style={styles.heroStat}>
                  <Text style={styles.heroStatValue}>
                    {heroNewDone}/{heroNewTarget}
                  </Text>
                  <Text style={styles.heroStatLabel}>今日新词</Text>
                </View>
                <View style={styles.heroStatDivider} />
                <View style={styles.heroStat}>
                  <Text style={styles.heroStatValue}>{accPct === null ? '—' : `${accPct}%`}</Text>
                  <Text style={styles.heroStatLabel}>7日答对</Text>
                </View>
              </View>
            </View>
            <ProgressRing pct={heroPct} label="今日完成" />
          </View>
        </FadeIn>

        <Text style={styles.heroProgressText}>
          今日完成 {heroDone}/{heroTarget} · {heroTarget > 0 ? `共 ${heroTarget} 项` : ''}
        </Text>

        {todayRoots.length > 0 ? (
          <View style={styles.heroRootsRow}>
            <Text style={styles.heroRootsLabel}>新词词根</Text>
            {todayRoots.slice(0, 4).map((id) => (
              <View key={id} style={styles.heroRootChip}>
                <Text style={styles.heroRootChipText}>{id}</Text>
              </View>
            ))}
            {todayRoots.length > 4 ? (
              <Text style={styles.heroRootsLabel}>+{todayRoots.length - 4}</Text>
            ) : null}
          </View>
        ) : null}

        <View style={styles.heroActions}>
          {activeSession && activeSession.phase !== 'summary' ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`继续 ${activeSession.rootId} 的训练`}
              style={({ pressed }) => [styles.heroBtn, pressed ? styles.pressed : null]}
              onPress={() =>
                router.push({
                  pathname: '/quiz/[rootId]',
                  params: {
                    rootId: activeSession.rootId,
                    level: String(activeSession.assessment.level),
                  },
                })
              }
            >
              <Ionicons name="play" size={16} color="#FFFFFF" />
              <Text style={styles.heroBtnText}>
                继续 {activeSession.rootId} 训练
              </Text>
            </Pressable>
          ) : reviewPending && plan ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`开始复习，${plan.review.length} 个词`}
              style={({ pressed }) => [styles.heroBtn, pressed ? styles.pressed : null]}
              onPress={() => router.push('/review')}
            >
              <Ionicons name="repeat" size={16} color="#FFFFFF" />
              <Text style={styles.heroBtnText}>
                开始复习 · {plan.review.length} 词
              </Text>
            </Pressable>
          ) : quotaReady && plan ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`开始学新词，${plan.newWords.length} 个词`}
              style={({ pressed }) => [styles.heroBtn, pressed ? styles.pressed : null]}
              onPress={() => router.push('/new-words')}
            >
              <Ionicons name="sparkles" size={16} color="#FFFFFF" />
              <Text style={styles.heroBtnText}>
                开始学新词 · {plan.newWords.length} 词
              </Text>
            </Pressable>
          ) : (
            <View style={[styles.heroBtn, styles.heroBtnDone]}>
              <Ionicons name="checkmark-circle" size={16} color="#695527" />
              <Text style={[styles.heroBtnText, styles.heroBtnTextDone]}>今日目标完成</Text>
            </View>
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="浏览词库"
            style={({ pressed }) => [styles.heroGhostBtn, pressed ? styles.pressed : null]}
            onPress={() => router.push('/roots')}
          >
            <Text style={styles.heroGhostBtnText}>浏览词库</Text>
          </Pressable>
        </View>
      </View>

      {/* ── 今日流程：先复习 → 学新词（主行动放在首屏）── */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>今日流程</Text>
        <FlowStep
          index={1}
          title="复习到期单词"
          status={step1Status}
          tone={step1Tone}
          detail={step1Detail}
          action={
            reviewPending && plan ? (
              <View style={styles.actionStack}>
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.btn, pressed ? styles.pressed : null]}
                  onPress={() => router.push('/review')}
                >
                  <Text style={styles.btnText}>开始复习（{plan.review.length} 词）</Text>
                </Pressable>
                {/* D27 闪电复习：碎片时间微会话（5 词 ≈ 1 分钟，答完即走） */}
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="闪电复习，5 个词，约 1 分钟"
                  style={({ pressed }) => [styles.btnLightning, pressed ? styles.pressed : null]}
                  onPress={() => router.push('/lightning')}
                >
                  <Ionicons name="flash" size={14} color="#1D4ED8" />
                  <Text style={styles.btnLightningText}> 闪电复习 · 5 词（约 1 分钟）</Text>
                </Pressable>
              </View>
            ) : null
          }
        />
        <View style={styles.divider}>
          <Text style={styles.dividerText}>
            {!plan
              ? ''
              : reviewPending
                ? '↓ 复习完成后解锁新词'
                : '↓ 复习已完成'}
          </Text>
        </View>
        <FlowStep
          index={2}
          title="学习新词"
          status={step2Status}
          tone={step2Tone}
          detail={step2Detail}
          action={
            quotaReady ? (
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.btn, pressed ? styles.pressed : null]}
                // D23 修订（2026-12-12）：先到 /new-words 整体展示今日词根+单词，
                // 再由总览页「开始学习」进首根 L1——不点按钮直冲答题
                onPress={() => router.push('/new-words')}
              >
                <Text style={styles.btnText}>开始学新词（{plan!.newWords.length} 词）</Text>
              </Pressable>
            ) : null
          }
        />
        {plan ? (
          <Text style={styles.totalLine}>
            {plan.foundationRemaining !== null
              ? `词源启蒙模式 · 剩余 ${plan.foundationRemaining} 个启蒙根 · 预计 ${plan.estimatedMinutes} 分钟`
              : `今日剩余预计 ${plan.estimatedMinutes} 分钟`}
          </Text>
        ) : null}
      </View>

      {/* ── 配额：每日新词数 ── */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>每天学几个新词？</Text>
        <View style={styles.chips}>
          {DAILY_NEW_OPTIONS.map((n) => {
            const selected = n === cap;
            return (
              <Pressable
                key={n}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={({ pressed }) => [
                  styles.chip,
                  selected ? styles.chipSelected : null,
                  pressed ? styles.pressed : null,
                ]}
                onPress={() => void chooseCap(n)}
              >
                <Text style={[styles.chipText, selected ? styles.chipTextSelected : null]}>
                  {n}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.cardHint}>
          每天 {cap} 词 ≈ {cap / 5} 个词根 · 学新词约{' '}
          {Math.round((cap * SECONDS_PER_NEW_WORD) / 60)} 分钟（不含复习）
        </Text>
        {daysLeft !== null ? (
          <Text style={styles.cardHint}>
            按 {cap} 词/日，约还需 {daysLeft} 天学完新词（词库共 {totalWords} 词）
          </Text>
        ) : null}
      </View>

      {/* ── 到期预测 ── */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>到期预测 · 未来 7 天</Text>
        {plan ? (
          <>
            <View style={styles.forecast}>
              {plan.forecast.map((d) => {
                const maxCount = Math.max(1, ...plan.forecast.map((x) => x.count));
                return (
                  <View key={d.dateKey} style={styles.fcCol}>
                    <Text style={styles.fcCount}>{d.count > 0 ? d.count : ''}</Text>
                    <View
                      style={[
                        styles.fcBar,
                        { height: 4 + Math.round((d.count / maxCount) * 26) },
                        d.count === 0 ? styles.fcBarEmpty : null,
                      ]}
                    />
                    <Text style={styles.fcLabel}>{d.label}</Text>
                  </View>
                );
              })}
            </View>
            <Text style={styles.cardHint}>
              当前排期快照；复习后到期由 FSRS 按实际流逝重算，柱子随之前移
            </Text>
          </>
        ) : (
          <Text style={styles.cardHint}>载入中…</Text>
        )}
      </View>

      {/* ── 进度 ── */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>进度</Text>
        <Text style={styles.rowText}>
          已学 {learnedWords} / {totalWords} 词 · {learnedRootIds.length} / {rootCount} 个词根
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
        </View>
        <Text style={styles.cardHint}>
          {progressPct}% 完成
          {daysLeft !== null ? ` · 按 ${cap} 词/日约 ${daysLeft} 天学完新词` : ''}
        </Text>
        {accPct !== null ? (
          <Text style={styles.cardHint}>
            近 7 日答对率 {accPct}%（{accuracy!.total} 次作答）
          </Text>
        ) : null}
      </View>

      {/* ── 规则说明 ── */}
      <View style={styles.ruleCard}>
        <Text style={styles.ruleTitle}>学习规则</Text>
        <Text style={styles.ruleLine}>· 每天先复习到期旧词，复习完成后才解锁新词</Text>
        <Text style={styles.ruleLine}>· 新词按 {cap} 个/日发放，学满后次日重置</Text>
        <Text style={styles.ruleLine}>
          · 到期复习单次最多 {DAILY_REVIEW_CAP} 条，余者顺延（FSRS 到期不变）
        </Text>
        <Text style={styles.ruleLine}>
          · 复习间隔由 FSRS-6 按实际流逝天数计算；本页只决定「何时呈现」
        </Text>
      </View>

      {msg ? (
        <View style={styles.msg}>
          <Text style={styles.msgText}>{msg}</Text>
        </View>
      ) : null}

      {/* 首页语境：tab 栏即主导航，footer 只做快捷跳转；standalone 语境补返回链 */}
      <View style={styles.footerLinks}>
        {standalone ? (
          <>
            <Link href="/settings" asChild>
              <Pressable accessibilityRole="button" style={({ pressed }) => [styles.footerLinkBtn, pressed ? styles.pressed : null]}>
                <Text style={styles.footerLink}>调度设置</Text>
              </Pressable>
            </Link>
            <Link href="/" asChild>
              <Pressable accessibilityRole="button" style={({ pressed }) => [styles.footerLinkBtn, pressed ? styles.pressed : null]}>
                <Text style={styles.footerLink}>返回首页</Text>
              </Pressable>
            </Link>
          </>
        ) : (
          <>
            <Link href="/roots" asChild>
              <Pressable accessibilityRole="button" style={({ pressed }) => [styles.footerLinkBtn, pressed ? styles.pressed : null]}>
                <Text style={styles.footerLink}>浏览词库</Text>
              </Pressable>
            </Link>
            <Link href="/settings" asChild>
              <Pressable accessibilityRole="button" style={({ pressed }) => [styles.footerLinkBtn, pressed ? styles.pressed : null]}>
                <Text style={styles.footerLink}>调度设置</Text>
              </Pressable>
            </Link>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 44 },
  center: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
  loading: { fontSize: 14, color: '#6B7280' },
  header: { marginBottom: 8 },
  title: { fontSize: 28, fontWeight: '900', color: colors.ink, letterSpacing: -0.5 },
  subtitle: { marginTop: 5, fontSize: 13, color: colors.muted, lineHeight: 19 },
  hero: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#D5B665',
    borderRadius: radii.lg,
    padding: 20,
    marginTop: 10,
    ...shadows.floating,
  },
  heroGlow: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#C9A85A',
    opacity: 0.38,
    top: -80,
    right: -40,
  },
  heroGlow2: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#E7D18F',
    opacity: 0.22,
    bottom: -70,
    left: -30,
  },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroEyebrow: { fontSize: 11, fontWeight: '900', letterSpacing: 1.2, color: '#5F512E' },
  heroChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(74,68,56,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(74,68,56,0.16)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  heroChipText: { fontSize: 10.5, fontWeight: '700', color: '#4A4438' },
  heroTitle: { fontSize: 26, fontWeight: '900', color: '#4A4438', lineHeight: 33, letterSpacing: -0.4 },
  heroMain: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 14 },
  heroMainLeft: { flex: 1 },
  heroStats: { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  heroStat: { flex: 1 },
  heroStatValue: { fontSize: 22, fontWeight: '800', color: '#4A4438' },
  heroStatLabel: { marginTop: 2, fontSize: 11, color: '#71664F' },
  heroStatDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(148,163,184,0.28)',
    marginHorizontal: 10,
  },
  heroProgressText: { marginTop: 10, fontSize: 11, color: '#71664F' },
  heroRootsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  heroRootsLabel: { fontSize: 11, fontWeight: '600', color: '#71664F', marginRight: 2 },
  heroRootChip: {
    backgroundColor: 'rgba(255,255,255,0.28)',
    borderWidth: 1,
    borderColor: 'rgba(74,68,56,0.14)',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  heroRootChipText: { fontSize: 12, fontWeight: '700', color: '#4A4438', letterSpacing: 0.5 },
  heroActions: { flexDirection: 'row', gap: 8, marginTop: 18 },
  heroBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: colors.ink,
    borderRadius: 16,
    minHeight: 54,
    ...shadows.card,
  },
  heroBtnDone: {
    backgroundColor: 'rgba(255,253,247,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(74,68,56,0.22)',
  },
  heroBtnText: { color: '#FFFDF7', fontSize: 14, fontWeight: '900' },
  heroBtnTextDone: { color: '#4A4438' },
  heroGhostBtn: {
    borderWidth: 1,
    borderColor: 'rgba(74,68,56,0.20)',
    backgroundColor: 'rgba(255,255,255,0.32)',
    borderRadius: 16,
    paddingHorizontal: 16,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroGhostBtnText: { color: '#4A4438', fontSize: 13, fontWeight: '800' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginTop: 14,
    ...shadows.card,
  },
  cardTitle: { fontSize: 15, fontWeight: '800', color: colors.ink },
  cardHint: { marginTop: 8, fontSize: 12, color: '#6B7280', lineHeight: 18 },
  chips: { flexDirection: 'row', gap: 7, marginTop: 14 },
  chip: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  chipSelected: { backgroundColor: colors.limeSoft, borderColor: colors.primary, borderWidth: 2 },
  chipText: { fontSize: 15, fontWeight: '700', color: '#374151' },
  chipTextSelected: { color: colors.primaryStrong },
  step: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    padding: 14,
    backgroundColor: '#FFFFFF',
  },
  stepActive: { borderColor: '#D7C58F', backgroundColor: '#FBF7E8' },
  stepDone: { borderColor: '#D8CDA9', backgroundColor: '#F7F1DF' },
  stepLocked: { borderColor: '#E5E7EB', backgroundColor: '#F9FAFB' },
  stepHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepIndex: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepIndexActive: { backgroundColor: colors.primary },
  stepIndexDone: { backgroundColor: colors.primary },
  stepIndexText: { fontSize: 13, fontWeight: '800', color: '#6B7280' },
  stepIndexTextDone: { color: '#FFFFFF', fontSize: 13 },
  stepTitle: { flex: 1, fontSize: 15, fontWeight: '700', color: '#111827' },
  stepStatus: { fontSize: 12, fontWeight: '700', color: '#6B7280' },
  stepStatusActive: { color: colors.primaryStrong },
  stepStatusDone: { color: colors.primaryStrong },
  stepDetail: { marginTop: 8, fontSize: 13, color: '#374151', lineHeight: 19 },
  divider: { alignItems: 'center', paddingVertical: 6 },
  dividerText: { fontSize: 12, color: '#6B7280' },
  btn: {
    marginTop: 12,
    backgroundColor: colors.primary,
    borderRadius: 14,
    minHeight: 52,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  actionStack: { gap: 8 },
  btnLightning: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: '#C9CDED',
    backgroundColor: colors.yellowSoft,
    borderRadius: 11,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  btnLightningText: { color: colors.ink, fontSize: 13, fontWeight: '800' },
  totalLine: { marginTop: 14, fontSize: 12, color: '#6B7280', textAlign: 'center' },
  forecast: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 14,
    height: 52,
  },
  fcCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  fcCount: { fontSize: 11, color: '#6B7280', marginBottom: 2, minHeight: 14 },
  fcBar: { width: 14, borderRadius: 4, backgroundColor: colors.coral },
  fcBarEmpty: { backgroundColor: '#E5E7EB' },
  fcLabel: { fontSize: 11, color: '#6B7280', marginTop: 3 },
  rowText: { marginTop: 8, fontSize: 13, color: '#374151' },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
    marginTop: 10,
  },
  progressFill: { height: 8, borderRadius: 4, backgroundColor: colors.coral },
  ruleCard: {
    marginTop: 14,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#F1EEE5',
    padding: 16,
  },
  ruleTitle: { fontSize: 14, fontWeight: '800', color: '#111827' },
  ruleLine: { marginTop: 8, fontSize: 12.5, color: '#374151', lineHeight: 19 },
  errorCard: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
    padding: 12,
  },
  errorTitle: { fontSize: 17, fontWeight: '800', color: '#B91C1C' },
  errorLine: { fontSize: 12.5, color: '#7F1D1D', lineHeight: 19 },
  errorHint: { marginTop: 6, fontSize: 11.5, color: '#9CA3AF', lineHeight: 17 },
  link: { fontSize: 14, color: '#2563EB', fontWeight: '600' },
  msg: {
    marginTop: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D8CDA9',
    backgroundColor: '#F7F1DF',
    padding: 10,
  },
  msgText: { fontSize: 12.5, color: colors.primaryStrong },
  footerLinks: { marginTop: 18, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  footerLink: { fontSize: 13.5, color: colors.primaryStrong, fontWeight: '800' },
  footerLinkBtn: {
    minHeight: 44,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  back: { fontSize: 13.5, color: colors.primaryStrong, fontWeight: '800' },
  pressed: { opacity: 0.7 },
});
