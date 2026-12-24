/**
 * 今日新词总览（D23 修订 · 用户 2026-12-12「把每天要学的词根和单词在点击『开始学新词』
 * 之后整体展示，不要直接进入 L1 界面」）。
 *
 * 入口：首页计划页 ② 步骤「开始学新词」、复习收口页「学新词」。
 * 行为：先整体展示今天要学的词根与单词（plan.newWords 按根聚合，见
 * review-plan.groupNewWordsByRoot），再由「开始学习」进入首根的词库学习界面
 * （/root/[id]：含义束/记忆钩子/本组词条）——不直冲答题。
 *
 * D29 修订（用户 2026-12-24「点击开始学新词后要跳转到词库中相应词根和单词的学习界面，
 * 而不是直接进入L1盲测」）：「开始学习」不再 push /quiz/[rootId]?level=1 直进 L1 盲测，
 * 改进 /root/[firstRootId] 词根学习界面；由用户在根屏点「开始 {root} 组训练」再进答题。
 * 闸门口径不变：根屏「开始训练」→ /quiz 仍受 useSession 的 checkStudyGate 单点裁决。
 *
 * 闸门口径与首页/quiz 同源（buildDailyReviewPlan → assembleDailyPlan 的 gate 字段）：
 * 若深链进来时闸门已锁（先复习 / 配额已满），本页给对应状态与出口，不展示批次。
 *
 * 红线自检：不写 review_cards、不触发 applyRating；批次是 plan.newWords 的纯派生，
 * FSRS 仍是唯一间隔调度器；now 注入（buildDailyReviewPlan 默认值由调用链注入），无墙钟。
 */
import { useCallback, useEffect, useState } from 'react';
import { SCREEN_COLUMN } from '@/components/screen';
import { Link, useFocusEffect, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows } from '@/theme';

import { getDataBundle, type DataBundle } from '@/lib/data';
import { buildDailyReviewPlan, type DailyReviewPlan } from '@/lib/review';
import {
  groupNewWordsByRoot,
  localDateKey,
  rerollNewWordSelection,
  SECONDS_PER_NEW_WORD,
} from '@/lib/review-plan';
import { FOUNDATION_ROOT_IDS } from '../data/root-tiers';
import {
  getCompletedRoots,
  getDailyNewRerollSeed,
  initStorage,
  isStorageInvalidStateError,
  listReviewCards,
  resetStorageConnection,
  setDailyNewRerollSeed,
} from '@/lib/storage';

const POS_LABEL: Record<string, string> = {
  n: '名',
  v: '动',
  adj: '形',
  adv: '副',
};

export default function NewWordsScreen() {
  const router = useRouter();
  const [bundle, setBundle] = useState<DataBundle | null>(null);
  const [dataError, setDataError] = useState<string | null>(null);
  const [plan, setPlan] = useState<DailyReviewPlan | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [rerollSeed, setRerollSeed] = useState(0);
  const [rerollMessage, setRerollMessage] = useState<string | null>(null);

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
      const [completed, cards, savedSeed] = await Promise.all([
        getCompletedRoots(),
        listReviewCards(),
        getDailyNewRerollSeed(now),
      ]);
      const p = await buildDailyReviewPlan(bundle, completed, now);
      return { now, completed, cards, savedSeed, p };
    };

    let loaded: Awaited<ReturnType<typeof loadOnce>>;
    try {
      loaded = await loadOnce();
    } catch (e) {
      if (!isStorageInvalidStateError(e)) throw e;
      await resetStorageConnection();
      await initStorage();
      loaded = await loadOnce();
    }

    const { now, p, completed, cards, savedSeed } = loaded;
    let nextPlan = p;
    if (savedSeed > 0 && p.newWords.length > 0) {
      const baseRootIds = new Set(p.newWords.map((word) => word.rootId));
      const rerolled = rerollNewWordSelection({
        wordsByRoot: bundle.wordsByRoot,
        rootOrderById: new Map(bundle.roots.map((root) => [root.id, root.order])),
        completedRoots: completed,
        count: p.newWords.length,
        seed: `${localDateKey(now)}:reroll-${savedSeed}`,
        excludeRootIds: baseRootIds,
        excludeWordIds: new Set(cards.map((card) => card.wordId)),
        foundationMode: p.foundationRemaining !== null && p.foundationRemaining > 0,
        foundationRootIds: new Set(FOUNDATION_ROOT_IDS),
      });
      if (rerolled.length === p.newWords.length) {
        nextPlan = { ...p, newWords: rerolled };
      }
    }

    setRerollSeed(savedSeed);
    setPlan(nextPlan);
    setLoadError(null); // 后续成功重载要清掉上一次的失败提示
  }, [bundle]);

  // 聚焦刷新：从 quiz 返回本页时批次可能已变化（完成一根 → 少 5 词）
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

  const handleReroll = useCallback(async () => {
    if (!bundle || !plan || plan.newWords.length === 0) return;
    try {
      await initStorage();
      const now = new Date();
      const [completed, cards] = await Promise.all([
        getCompletedRoots(),
        listReviewCards(),
      ]);
      const nextSeed = rerollSeed + 1;
      const currentRootIds = new Set(plan.newWords.map((word) => word.rootId));
      const rerolled = rerollNewWordSelection({
        wordsByRoot: bundle.wordsByRoot,
        rootOrderById: new Map(bundle.roots.map((root) => [root.id, root.order])),
        completedRoots: completed,
        count: plan.newWords.length,
        seed: `${localDateKey(now)}:reroll-${nextSeed}`,
        excludeRootIds: currentRootIds,
        excludeWordIds: new Set(cards.map((card) => card.wordId)),
        foundationMode: plan.foundationRemaining !== null && plan.foundationRemaining > 0,
        foundationRootIds: new Set(FOUNDATION_ROOT_IDS),
      });

      if (rerolled.length !== plan.newWords.length) {
        setRerollMessage('可用词根不足，暂时无法保持完整配额；请稍后再试。');
        return;
      }

      await setDailyNewRerollSeed(nextSeed, now);
      setRerollSeed(nextSeed);
      setPlan({ ...plan, newWords: rerolled });
      setRerollMessage('已重新生成新的词根组合。');
    } catch (e) {
      setRerollMessage(e instanceof Error ? e.message : '换组失败，请重试。');
    }
  }, [bundle, plan, rerollSeed]);

  // 首屏纪律：plan 到齐前不出内容，避免闪现「0 词 / 今天没有待学新词」
  const ready = plan !== null;

  if (dataError) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.errorTitle}>数据加载失败</Text>
        <Text style={styles.errorLine}>{dataError}</Text>
        <Link href="/" asChild>
          <Pressable accessibilityRole="button" style={({ pressed }) => [styles.backButton, pressed ? styles.pressed : null]}>
            <Text style={styles.link}>← 返回首页</Text>
          </Pressable>
        </Link>
      </ScrollView>
    );
  }

  if (!ready && !loadError) {
    // 服务端渲染与 JS 首帧都走这里——绝不能返回 null：
    // 返回 null 会让 SSR HTML 只剩空壳，iPhone 上 JS 未接管时表现为「全空白」。
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.loading}>正在整理今日新词…</Text>
      </ScrollView>
    );
  }

  if (!plan) {
    // reload 失败：给出错误与出口，不卡在无限 loading
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.errorTitle}>计划读取失败</Text>
        <Text style={styles.errorLine}>{loadError ?? '未知错误'}</Text>
        <Text style={styles.errorHint}>可先返回首页浏览词根，答题页会在需要时重试。</Text>
        <Link href="/" asChild>
          <Pressable accessibilityRole="button" style={({ pressed }) => [styles.backButton, pressed ? styles.pressed : null]}>
            <Text style={styles.link}>← 返回首页</Text>
          </Pressable>
        </Link>
      </ScrollView>
    );
  }

  // plan 必非空（上方已收口），以下分支直接访问 plan 字段
  const batch = groupNewWordsByRoot(plan.newWords);
  const firstRootId = batch[0]?.rootId ?? null;
  const newMinutes = Math.round((plan.newWords.length * SECONDS_PER_NEW_WORD) / 60);

  // 闸门锁：深链/竞态进来时不给批次，给对应状态与出口（口径与 quiz 拦截屏一致）
  if (plan.gate.locked && plan.gate.reason === 'reviews') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
        <View style={styles.header}>
          <Text style={styles.title}>今日新词</Text>
        </View>
        <View style={[styles.gateCard, styles.gateCardAmber]}>
          <Text style={styles.gateTitle}>今天先复习，再学新词</Text>
          <Text style={styles.gateText}>
            还有 {plan.gate.dueCount} 词到期待复习（本次可复习 {plan.gate.queueCount} 词），
            完成复习后再来看今天要学的词。
          </Text>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.startBtn, pressed ? styles.pressed : null]}
            onPress={() => router.push('/review')}
          >
            <Text style={styles.startBtnText}>去复习（{plan.gate.queueCount} 词）</Text>
          </Pressable>
          <Link href="/" asChild>
            <Pressable accessibilityRole="button" style={({ pressed }) => [styles.backButton, pressed ? styles.pressed : null]}>
              <Text style={styles.link}>← 返回首页</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    );
  }

  if (plan.gate.locked && plan.gate.reason === 'quota') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
        <View style={styles.header}>
          <Text style={styles.title}>今日新词</Text>
        </View>
        <View style={[styles.gateCard, styles.gateCardGreen]}>
          <Text style={styles.gateTitle}>今日新词目标已完成</Text>
          <Text style={styles.gateText}>
            今天已学 {plan.gate.newUsed}/{plan.gate.configuredNewCap} 个新词，明天再继续。
          </Text>
          <Link href="/" asChild>
            <Pressable accessibilityRole="button" style={({ pressed }) => [styles.backButton, pressed ? styles.pressed : null]}>
              <Text style={styles.link}>← 返回首页</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    );
  }

  if (!firstRootId) {
    // 防御态：闸门开但无批次（数据边界，正常数据不会到这）
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
        <View style={styles.header}>
          <Text style={styles.title}>今日新词</Text>
        </View>
        <View style={styles.gateCard}>
          <Text style={styles.gateTitle}>今天没有待学新词</Text>
          <Text style={styles.gateText}>可去词库浏览已学词根，或回首页查看复习安排。</Text>
          <Link href="/" asChild>
            <Pressable accessibilityRole="button" style={({ pressed }) => [styles.backButton, pressed ? styles.pressed : null]}>
              <Text style={styles.link}>← 返回首页</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
      <View style={styles.header}>
        <Text style={styles.title}>今日新词</Text>
        <Text style={styles.subtitle}>先整体看一遍今天要学的词根和单词，再开始</Text>
      </View>

      {loadError ? (
        <View style={styles.errorCard}>
          <Text style={styles.errorLine}>计划读取失败：{loadError}</Text>
          <Text style={styles.errorHint}>以下为最近一次成功读取的批次，可照常开始。</Text>
        </View>
      ) : null}

      {/* ── 批次摘要 ── */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryBig}>{plan.newWords.length}</Text>
          <Text style={styles.summaryLabel}>个新词</Text>
          <Text style={styles.summarySep}>·</Text>
          <Text style={styles.summaryBig}>{batch.length}</Text>
          <Text style={styles.summaryLabel}>个词根</Text>
        </View>
        <Text style={styles.summaryHint}>
          {plan.newUsedToday > 0
            ? `今天已学 ${plan.newUsedToday} 词 · 还剩 ${plan.newWords.length} 词 · `
            : ''}
          约 {newMinutes} 分钟 · 从 {firstRootId} 开始，按词根顺序逐根完成
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="重新生成今天的新词根组合"
          style={({ pressed }) => [styles.rerollBtn, pressed ? styles.pressed : null]}
          onPress={() => { void handleReroll(); }}
        >
          <Text style={styles.rerollBtnText}>换一组词根</Text>
        </Pressable>
        {rerollMessage ? <Text style={styles.rerollMessage}>{rerollMessage}</Text> : null}
      </View>

      {/* ── 词根 + 单词清单（词根/单词可点进拆解页） ── */}
      {batch.map(({ rootId, words }, idx) => {
        const root = bundle!.rootById.get(rootId);
        return (
          <View key={rootId} style={styles.rootCard}>
            <View style={styles.rootHead}>
              <Link href={`/root/${rootId}`} asChild>
                <Pressable style={styles.monogram}>
                  <Text style={styles.monogramText}>{rootId.slice(0, 2).toUpperCase()}</Text>
                </Pressable>
              </Link>
              <Link href={`/root/${rootId}`} asChild>
                <Pressable style={styles.rootTitleWrap}>
                  <Text style={styles.orderLabel}>今日第 {idx + 1} 根</Text>
                  <Text style={styles.rootLemma}>{rootId}</Text>
                  <Text style={styles.rootImage}>{root?.coreImage ?? ''}</Text>
                </Pressable>
              </Link>
              <View style={styles.wordCountBadge}>
                <Text style={styles.wordCountText}>{words.length} 词</Text>
              </View>
            </View>
            {root ? (
              <Text style={styles.rootOrigin}>
                {root.originForm} · {root.sourceLang}
              </Text>
            ) : null}

            <View style={styles.wordList}>
              {words.map((w) => {
                const def = bundle!.wordById.get(w.wordId);
                return (
                  <Link key={w.wordId} href={`/word/${w.wordId}`} asChild>
                    <Pressable style={styles.wordRow}>
                      <Text style={styles.wordSurface}>{def?.surface ?? w.wordId}</Text>
                      <Text style={styles.wordGloss} numberOfLines={1}>
                        {def ? `${POS_LABEL[def.pos] ?? def.pos} ${def.gloss}` : ''}
                      </Text>
                    </Pressable>
                  </Link>
                );
              })}
            </View>

            <Text style={styles.rootFlow}>L1 盲测 → L2 语境 → L3 强化 · 点词根或单词可看拆解</Text>
          </View>
        );
      })}

      {/* ── 开始 ── */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`进入 ${firstRootId} 学习界面`}
        style={({ pressed }) => [styles.startBtn, pressed ? styles.pressed : null]}
        // D29 修订（2026-12-24）：先进首根的词库学习界面（词根+单词可逐个点进拆解页），
        // 不再直进 L1 盲测；根屏「开始 {root} 组训练」才进答题。
        onPress={() => router.push(`/root/${firstRootId}`)}
      >
        <Text style={styles.startBtnText}>进入学习界面（{firstRootId} 起）</Text>
      </Pressable>
      <Text style={styles.startHint}>完成一根后，回首页再点「开始学新词」即可看到剩余批次</Text>

      <View style={styles.footerLinks}>
        <Link href="/" asChild>
          <Pressable accessibilityRole="button" style={({ pressed }) => [styles.footerLinkBtn, pressed ? styles.pressed : null]}>
            <Text style={styles.footerLink}>返回首页</Text>
          </Pressable>
        </Link>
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
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 44 },
  center: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
  loading: { fontSize: 14, color: '#6B7280' },
  header: { marginBottom: 6 },
  title: { fontSize: 26, fontWeight: '900', color: colors.ink, letterSpacing: -0.4 },
  subtitle: { marginTop: 4, fontSize: 13, color: '#6B7280' },

  summaryCard: {
    backgroundColor: '#F7F1DF',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: '#D8CDA9',
    padding: 16,
    marginTop: 14,
  },
  summaryRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6 },
  summaryBig: { fontSize: 28, fontWeight: '900', color: colors.primaryStrong },
  summaryLabel: { fontSize: 14, fontWeight: '700', color: colors.primaryStrong },
  summarySep: { fontSize: 18, color: '#B7A67A', marginHorizontal: 4 },
  summaryHint: { marginTop: 8, fontSize: 12, color: colors.primaryStrong, lineHeight: 18 },
  rerollBtn: {
    alignSelf: 'flex-start',
    marginTop: 12,
    minHeight: 40,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: '#D8CDA9',
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rerollBtnText: { fontSize: 13, fontWeight: '800', color: colors.primaryStrong },
  rerollMessage: { marginTop: 8, fontSize: 12, color: '#6B7280', lineHeight: 18 },

  rootCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
    padding: 16,
    marginTop: 14,
  },
  rootHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  monogram: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 },
  rootTitleWrap: { flex: 1 },
  orderLabel: { fontSize: 11, fontWeight: '600', color: '#9CA3AF' },
  rootLemma: { fontSize: 20, fontWeight: '800', color: '#111827', marginTop: 1 },
  rootImage: { fontSize: 12, fontWeight: '700', color: '#0F766E', marginTop: 1 },
  wordCountBadge: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  wordCountText: { fontSize: 11, fontWeight: '700', color: '#1D4ED8' },
  rootOrigin: { marginTop: 6, fontSize: 12, color: '#9CA3AF' },

  // 「词根连成线」：与词库卡同款主干线
  wordList: {
    marginTop: 12,
    borderLeftWidth: 2,
    borderLeftColor: '#BFDBFE',
    paddingLeft: 12,
  },
  wordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  wordSurface: { fontSize: 15, fontWeight: '600', color: '#111827' },
  wordGloss: { flex: 1, marginLeft: 12, fontSize: 13, color: '#6B7280', textAlign: 'right' },
  rootFlow: { marginTop: 10, fontSize: 11.5, color: '#9CA3AF', textAlign: 'center' },

  startBtn: {
    marginTop: 18,
    backgroundColor: colors.primary,
    borderRadius: 16,
    minHeight: 56,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.card,
  },
  startBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  startHint: { marginTop: 8, fontSize: 11.5, color: '#9CA3AF', textAlign: 'center', lineHeight: 17 },

  gateCard: {
    marginTop: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
    padding: 18,
    gap: 12,
  },
  gateCardAmber: { borderColor: '#FCD34D', backgroundColor: '#FFFBEB' },
  gateCardGreen: { borderColor: '#D8CDA9', backgroundColor: '#F7F1DF' },
  gateTitle: { fontSize: 17, fontWeight: '800', color: '#111827' },
  gateText: { fontSize: 13, color: '#374151', lineHeight: 20 },

  errorCard: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
    padding: 12,
  },
  errorTitle: { fontSize: 17, fontWeight: '800', color: '#B91C1C' },
  errorLine: { fontSize: 12.5, color: '#7F1D1D', lineHeight: 19, textAlign: 'center' },
  errorHint: { marginTop: 4, fontSize: 11.5, color: '#9CA3AF', lineHeight: 17, textAlign: 'center' },
  link: { fontSize: 14, color: colors.primaryStrong, fontWeight: '800' },

  footerLinks: { marginTop: 22, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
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
    minHeight: 44,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerLink: { fontSize: 13.5, color: colors.primaryStrong, fontWeight: '800' },
  pressed: { opacity: 0.7 },
});
