import { useCallback, useEffect, useState } from 'react';
import { Link, useRouter, useFocusEffect } from 'expo-router';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  DataValidationError,
  getDataBundle,
  type DataBundle,
} from '@/lib/data';
import type { StartLevel } from '@/lib/session';
import { partitionRootsByLearned } from '@/lib/progress';
import {
  buildDailyReviewPlan,
  type DailyReviewPlan,
} from '@/lib/review';
import { planDisplay } from '@/lib/review-plan';
import {
  getAnyActiveSession,
  getCompletedRoots,
  getRecentAccuracy,
  initStorage,
} from '@/lib/storage';
import type { RootDefinition } from '@/types/schema';

const POS_LABEL: Record<string, string> = {
  n: '名',
  v: '动',
  adj: '形',
  adv: '副',
};

/** D11 直起层级三档 */
const START_LEVELS: Array<{ level: StartLevel; label: string }> = [
  { level: 1, label: 'L1 盲测' },
  { level: 2, label: 'L2 语境' },
  { level: 3, label: 'L3 全词' },
];

/** 完成时间 → M/D 短签；缺省或不可解析返回 null */
function formatShortDate(iso: string | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

/** D16 顶部分类选择键：全部（默认）/ 未学习 / 已学习 */
type Category = 'all' | 'unlearned' | 'learned';
const CATEGORIES: Array<{ key: Category; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'unlearned', label: '未学习' },
  { key: 'learned', label: '已学习' },
];

/**
 * D22+D23 首页「学习计划」状态卡：配额计数 + 7 日 forecast + 近 7 日答对率 + 今日两段流程。
 * - `dueCount/上限`、`剩余新词/配置配额` 为 §2.5 展示口径；backlog>0 整行标红并注明新词暂停
 * - forecast = 未来 7 日到期负载柱（Anki forecast 同构；超期归首柱；纯展示）
 * - 流程按钮随闸门切换：先复习（dueCount>0）→ 学新词（闸门开且有额度）
 * - 无 due 且无新词 → 「已全部完成」静默态
 * - 卡片头挂「计划」（D23 配额预设 + 今日流程总览）与「设置」（r 三档 / 优化器）
 */
function TodayReviewPanel({
  plan,
  accuracy,
  onStart,
  onLearnNew,
  onPlan,
  onSettings,
}: {
  plan: DailyReviewPlan;
  accuracy: { correct: number; total: number } | null;
  onStart: () => void;
  onLearnNew: (rootId: string) => void;
  onPlan: () => void;
  onSettings: () => void;
}) {
  const { reviewText, newText, hasBacklog } = planDisplay(plan);
  const idle = plan.dueCount === 0 && plan.newCount === 0;
  const fcMax = Math.max(1, ...plan.forecast.map((d) => d.count));
  const accPct =
    accuracy && accuracy.total > 0
      ? Math.round((accuracy.correct / accuracy.total) * 100)
      : null;
  return (
    <View style={styles.todayCard}>
      <View style={styles.todayHeader}>
        <Text style={styles.todayTitle}>学习计划</Text>
        {idle ? <Text style={styles.todayIdle}>已全部完成</Text> : null}
        <View style={styles.todayLinks}>
          <Pressable accessibilityRole="button" onPress={onPlan}>
            <Text style={styles.todaySettings}>计划</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={onSettings}>
            <Text style={styles.todaySettings}>设置</Text>
          </Pressable>
        </View>
      </View>
      {idle ? null : (
        <>
          <View style={styles.todayStats}>
            <Text style={[styles.todayStat, hasBacklog ? styles.todayStatAlert : null]}>
              复习 {reviewText}
            </Text>
            <Text style={[styles.todayStat, hasBacklog ? styles.todayStatAlert : null]}>
              新词 {newText}
            </Text>
            <Text style={styles.todayStat}>预计 {plan.estimatedMinutes} 分钟</Text>
            {/* 词库剩余量：展示学习进度（学完一个根 → 立减 5），不参与调度 */}
            <Text style={styles.todayStat}>余 {plan.newCount} 词</Text>
          </View>

          {/* D22 3c-2：未来 7 日到期负载柱 */}
          <View style={styles.forecast}>
            {plan.forecast.map((d) => (
              <View key={d.dateKey} style={styles.fcCol}>
                <Text style={styles.fcCount}>{d.count > 0 ? d.count : ''}</Text>
                <View
                  style={[
                    styles.fcBar,
                    { height: 4 + Math.round((d.count / fcMax) * 26) },
                    d.count === 0 ? styles.fcBarEmpty : null,
                  ]}
                />
                <Text style={styles.fcLabel}>{d.label}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.forecastTitle}>未来 7 日到期</Text>

          {/* D22 3c：近 7 日答对率（含首学作答；数据口径见 getRecentAccuracy） */}
          {accPct !== null ? (
            <Text style={styles.todayHint}>
              近 7 日答对率 {accPct}%（{accuracy!.total} 次作答）
            </Text>
          ) : null}

          {/* D22 3b + D23：先复习 → 闸门开后学新词（流程按钮随闸门切换） */}
          {plan.dueCount > 0 ? (
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.todayBtn, pressed ? styles.pressed : null]}
              onPress={onStart}
            >
              <Text style={styles.todayBtnText}>开始复习（{plan.review.length} 词）</Text>
            </Pressable>
          ) : !plan.gate.locked && plan.newCap > 0 && plan.newWords.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.todayBtn, pressed ? styles.pressed : null]}
              onPress={() => {
                const first = plan.newWords[0];
                if (first) onLearnNew(first.rootId);
              }}
            >
              <Text style={styles.todayBtnText}>学新词（{plan.newWords.length} 词）</Text>
            </Pressable>
          ) : null}
          {hasBacklog ? (
            <Text style={styles.todayAlert}>
              积压 {plan.backlog} 条超出配额将顺延（到期时刻不变，FSRS 排期不受影响）；先复习清积压，新词已暂停
            </Text>
          ) : plan.gate.reason === 'reviews' ? (
            <Text style={styles.todayHint}>
              先复习再学新词：完成 {plan.dueCount} 词复习后，解锁 {plan.newCap} 个新词
            </Text>
          ) : plan.gate.reason === 'quota' ? (
            <Text style={styles.todayHint}>
              今日新词目标已完成（{plan.newUsedToday}/{plan.configuredNewCap}），明天继续
            </Text>
          ) : (
            <Text style={styles.todayHint}>
              到期取满 {plan.reviewCap} 条即止，余者顺延；今日还可学 {plan.newCap} 个新词
            </Text>
          )}
        </>
      )}
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const [bundle, setBundle] = useState<DataBundle | null>(null);
  const [dataError, setDataError] = useState<DataValidationError | null>(null);
  const [activeRootId, setActiveRootId] = useState<string | null>(null);
  // 每张根卡独立的起始层级选择（D11）；缺省 1
  const [startLevels, setStartLevels] = useState<Record<string, StartLevel>>({});
  // D15：已完成训练的词根 → 最近完成时间（首页已学习/未学习分区）
  const [completedAtByRoot, setCompletedAtByRoot] = useState<Record<string, string>>({});
  // D16 顶部分类筛选：全部（默认，两段分区同显）/ 仅未学习 / 仅已学习
  const [category, setCategory] = useState<Category>('all');
  // D22 3a：今日复习计划（配额计数卡；复习会话与开始按钮 3b 接入）
  const [plan, setPlan] = useState<DailyReviewPlan | null>(null);
  // D22 3c：近 7 日答对率（首页展示，纯读不反写调度）
  const [accuracy, setAccuracy] = useState<{ correct: number; total: number } | null>(null);

  useEffect(() => {
    try {
      setBundle(getDataBundle());
    } catch (e) {
      if (e instanceof DataValidationError) setDataError(e);
      else setDataError(new DataValidationError({ errors: [], warnings: [], counts: { roots: 0, words: 0, questions: 0, byType: {} } }));
    }
  }, []);

  // 聚焦时刷新（非仅挂载）：训练完成返回首页立即重新分区，无需手动刷新（D15）
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        try {
          await initStorage();
          const [active, completed] = await Promise.all([
            getAnyActiveSession(),
            getCompletedRoots(),
          ]);
          if (cancelled) return;
          setActiveRootId(active?.rootId ?? null);
          setCompletedAtByRoot(completed);
        } catch {
          // SQLite 不可用时首页仍可浏览（答题页会再报错）
        }
      })();
      return () => {
        cancelled = true;
      };
    }, []),
  );

  // D22 3a：构建今日复习计划。completedAtByRoot 每次 focus 换新对象 → 计划随之刷新；
  // SQLite 不可用时置空降级，与首页既有容错口径一致（不阻断浏览）。
  useEffect(() => {
    if (!bundle) return;
    let cancelled = false;
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 86_400_000);
    Promise.all([
      buildDailyReviewPlan(bundle, completedAtByRoot, now),
      getRecentAccuracy(weekAgo),
    ])
      .then(([p, acc]) => {
        if (cancelled) return;
        setPlan(p);
        setAccuracy(acc);
      })
      .catch(() => {
        // SQLite 不可用 → 面板降级（与首页既有容错一致，不阻断浏览）
        if (cancelled) return;
        setPlan(null);
        setAccuracy(null);
      });
    return () => {
      cancelled = true;
    };
  }, [bundle, completedAtByRoot]);

  const startRoot = useCallback(
    (rootId: string, restart: boolean, level: StartLevel) => {
      // 重新开始改走路由参数（restart=1）而非首页先 finishActiveSessions：
      // D23 闸门在 useSession 内先于 finish 判定，被锁时**不会毁掉在途进度**。
      // 继续 = 在途恢复优先，level 会被忽略（D6）；重开 = 尊重所选层级（D11）。
      router.push({
        pathname: '/quiz/[rootId]',
        params: { rootId, level: String(level), ...(restart ? { restart: '1' } : {}) },
      });
    },
    [router],
  );

  if (dataError) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.errorWrap}>
        <Text style={styles.errorTitle}>数据校验失败，学习流已阻断</Text>
        {dataError.report.errors.map((e, i) => (
          <Text key={i} style={styles.errorLine}>
            {e.path} — {e.message}
          </Text>
        ))}
        <Text style={styles.errorHint}>修复数据后重新进入（可先跑 npm run validate:data）</Text>
      </ScrollView>
    );
  }

  if (!bundle) {
    // 服务端渲染与 JS 首帧都走这里——绝不能返回 null：
    // 返回 null 会让 SSR HTML 只剩底部 tab 栏，iPhone 上 JS 未接管时表现为「全空白」。
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>RootVocab</Text>
          <Text style={styles.subtitle}>词根记忆训练器 · L1 盲测 → L2 语境 → L3 强化</Text>
        </View>
        <Text style={styles.loadingHint}>正在载入词库…</Text>
      </ScrollView>
    );
  }

  // 有词条的根按 root.order 升序（spect 有词后自动出现，无需改入口）
  const allRoots = [...bundle.wordsByRoot.keys()]
    .map((id) => bundle.rootById.get(id))
    .filter((r): r is RootDefinition => !!r)
    .sort((a, b) => a.order - b.order);
  // D15（用户 2026-12-03 指定）：未学习在前（原序），已学习沉底（最近完成的排最底）
  const { unlearned: unlearnedRoots, learned: learnedRoots } = partitionRootsByLearned(
    allRoots,
    completedAtByRoot,
  );
  const sections: Array<{ key: 'unlearned' | 'learned'; title: string; roots: RootDefinition[] }> = [
    { key: 'unlearned', title: `未学习 · ${unlearnedRoots.length} 个词根`, roots: unlearnedRoots },
    ...(learnedRoots.length > 0
      ? [{ key: 'learned' as const, title: `已学习 · ${learnedRoots.length} 个词根`, roots: learnedRoots }]
      : []),
  ];
  const categoryCounts: Record<Category, number> = {
    all: allRoots.length,
    unlearned: unlearnedRoots.length,
    learned: learnedRoots.length,
  };
  const visibleSections =
    category === 'all' ? sections : sections.filter((section) => section.key === category);

  // FlatList 虚拟化：此前 ScrollView 全量渲染 260 张根卡 = 1.2 万 DOM 节点，
  // 手机上任何状态更新都要 reconcile 整树，表现为「按键点了半天没反应」（390px WebKit 实测 12386 节点）。
  type ListRow =
    | { kind: 'section'; key: string; title: string }
    | { kind: 'root'; key: string; root: RootDefinition };

  const listData: ListRow[] = [];
  for (const section of visibleSections) {
    listData.push({ kind: 'section', key: `section-${section.key}`, title: section.title });
    for (const root of section.roots) listData.push({ kind: 'root', key: root.id, root });
  }

  const listHeader = (
    <>
      <View style={styles.header}>
        <Text style={styles.title}>RootVocab</Text>
        <Text style={styles.subtitle}>词根记忆训练器 · L1 盲测 → L2 语境 → L3 强化</Text>
      </View>

      {plan ? (
        <TodayReviewPanel
          plan={plan}
          accuracy={accuracy}
          onStart={() => router.push('/review')}
          onLearnNew={(rootId) => startRoot(rootId, false, startLevels[rootId] ?? 1)}
          onPlan={() => router.push('/plan')}
          onSettings={() => router.push('/settings')}
        />
      ) : null}

      {/* D16 顶部分类选择键（用户 2026-12-03 指定）：全部 / 未学习 / 已学习，带实时计数 */}
      <View style={styles.categoryPicker}>
        {CATEGORIES.map(({ key, label }) => {
          const selected = category === key;
          return (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={({ pressed }) => [
                styles.categoryChip,
                selected ? styles.categoryChipSelected : null,
                pressed ? styles.pressed : null,
              ]}
              onPress={() => setCategory(key)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selected ? styles.categoryChipTextSelected : null,
                ]}
              >
                {label} {categoryCounts[key]}
              </Text>
            </Pressable>
          );
        })}
      </View>

    </>
  );

  const renderRow = ({ item }: { item: ListRow }) => {
    if (item.kind === 'section') {
      return (
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{item.title}</Text>
        </View>
      );
    }
    const root = item.root;
            const words = bundle.wordsByRoot.get(root.id) ?? [];
            const isActive = activeRootId === root.id;
            const learnedAt = completedAtByRoot[root.id];
            const learnedDate = formatShortDate(learnedAt);
            // D23：未完成根 = 学新词路径 → 闸门锁定时改「先复习/已满」；
            // 已完成根的重学是巩固复习，不锁（在途会话的继续也不锁）
            const gateReason = !learnedAt && !isActive ? (plan?.gate.reason ?? null) : null;
        return (
          <View key={root.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.rootTitleRow}>
                <Link href={`/root/${root.id}`} asChild>
                  <Pressable>
                    <Text style={styles.rootLemma}>{root.id}</Text>
                  </Pressable>
                </Link>
                {learnedAt ? (
                  <Text style={styles.learnedBadge}>
                    已学习{learnedDate ? ` ${learnedDate}` : ''}
                  </Text>
                ) : null}
              </View>
              <Text style={styles.rootImage}>{root.coreImage}</Text>
            </View>
            <Text style={styles.rootOrigin}>
              {root.originForm} · {root.sourceLang}
            </Text>
            {(() => {
              const memory = bundle.rootMemoryById.get(root.id);
              if (!memory) return null;
              return (
                <Link href={`/root/${root.id}`} asChild>
                  <Pressable style={styles.memoryPreview}>
                    <View style={styles.senseChips}>
                      {memory.senses.map((s) => (
                        <View key={s.sense} style={styles.senseChip}>
                          <Text style={styles.senseChipText}>{s.sense}</Text>
                        </View>
                      ))}
                    </View>
                    <Text style={styles.memoryHook} numberOfLines={2}>
                      {memory.memoryHook}
                    </Text>
                  </Pressable>
                </Link>
              );
            })()}

            <View style={styles.wordList}>
              {words.map((w) => (
                <Link key={w.id} href={`/word/${w.id}`} asChild>
                  <Pressable style={styles.wordRow}>
                    <Text style={styles.wordSurface}>{w.surface}</Text>
                    <Text style={styles.wordGloss} numberOfLines={1}>
                      {POS_LABEL[w.pos] ?? w.pos} {w.gloss}
                    </Text>
                  </Pressable>
                </Link>
              ))}
            </View>

            <Text style={styles.meta}>
              {words.length} 词 · 题库 {bundle.report.counts.questions} 题 · CEFR {words[0]?.cefr ?? '—'}
            </Text>

            {/* D11 直起层级：始终可点（继续忽略它、重新开始尊重它） */}
            <View style={styles.levelPicker}>
              <Text style={styles.levelPickerLabel}>起始层级</Text>
              <View style={styles.levelChips}>
                {START_LEVELS.map(({ level, label }) => {
                  const selected = (startLevels[root.id] ?? 1) === level;
                  return (
                    <Pressable
                      key={level}
                      style={({ pressed }) => [
                        styles.levelChip,
                        selected ? styles.levelChipSelected : null,
                        pressed ? styles.pressed : null,
                      ]}
                      onPress={() =>
                        setStartLevels((cur) => ({ ...cur, [root.id]: level }))
                      }
                    >
                      <Text
                        style={[
                          styles.levelChipText,
                          selected ? styles.levelChipTextSelected : null,
                        ]}
                      >
                        {label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.actions}>
              {gateReason === 'reviews' ? (
                <Pressable
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.primaryBtn, styles.lockAmberBtn, pressed ? styles.pressed : null]}
                  onPress={() => router.push('/review')}
                >
                  <Text style={styles.lockAmberText}>先复习（{plan!.gate.dueCount} 词）</Text>
                </Pressable>
              ) : gateReason === 'quota' ? (
                <View style={[styles.primaryBtn, styles.lockGreenBtn]}>
                  <Text style={styles.lockGreenText}>
                    今日新词已完成 {plan!.gate.newUsed}/{plan!.gate.configuredNewCap}
                  </Text>
                </View>
              ) : isActive ? (
                <>
                  <Pressable
                    style={({ pressed }) => [styles.primaryBtn, pressed ? styles.pressed : null]}
                    onPress={() => startRoot(root.id, false, startLevels[root.id] ?? 1)}
                  >
                    <Text style={styles.primaryText}>继续未完成</Text>
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => [styles.secondaryBtn, pressed ? styles.pressed : null]}
                    onPress={() => startRoot(root.id, true, startLevels[root.id] ?? 1)}
                  >
                    <Text style={styles.secondaryText}>重新开始</Text>
                  </Pressable>
                </>
              ) : (
                <Pressable
                  style={({ pressed }) => [styles.primaryBtn, pressed ? styles.pressed : null]}
                  onPress={() => startRoot(root.id, false, startLevels[root.id] ?? 1)}
                >
                  <Text style={styles.primaryText}>开始训练</Text>
                </Pressable>
              )}
            </View>
          </View>
        );
  };

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={listData}
      keyExtractor={(item) => item.key}
      ListHeaderComponent={listHeader}
      renderItem={renderRow}
      ListEmptyComponent={
        <Text style={styles.emptyState}>
          {category === 'learned'
            ? '还没有已学习的词根 —— 完成任意一轮训练后会归到这里'
            : '所有词根都已学习，去「已学习」温故，或切「全部」查看'}
        </Text>
      }
      initialNumToRender={6}
      maxToRenderPerBatch={6}
      windowSize={7}
      removeClippedSubviews
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  content: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 14 },
  title: { fontSize: 26, fontWeight: '800', color: '#111827' },
  subtitle: { marginTop: 4, fontSize: 13, color: '#6B7280' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rootTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rootLemma: { fontSize: 22, fontWeight: '800', color: '#111827' },
  sectionHeader: { marginTop: 22, marginBottom: 4 },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#374151' },
  learnedBadge: {
    backgroundColor: '#DCFCE7',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    fontSize: 11,
    fontWeight: '700',
    color: '#15803D',
  },
  categoryPicker: { flexDirection: 'row', gap: 8, marginTop: 14 },
  categoryChip: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  categoryChipSelected: { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' },
  categoryChipText: { fontSize: 14, fontWeight: '600', color: '#374151' },
  categoryChipTextSelected: { color: '#1D4ED8' },
  emptyState: {
    marginTop: 26,
    textAlign: 'center',
    fontSize: 13,
    color: '#9CA3AF',
    lineHeight: 20,
    paddingHorizontal: 24,
  },
  rootImage: { fontSize: 14, fontWeight: '600', color: '#2563EB' },
  rootOrigin: { marginTop: 2, fontSize: 12, color: '#9CA3AF' },
  memoryPreview: {
    marginTop: 10,
    backgroundColor: '#F0FDF4',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    padding: 10,
  },
  senseChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  senseChip: { backgroundColor: '#DCFCE7', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  senseChipText: { fontSize: 11, color: '#15803D', fontWeight: '700' },
  memoryHook: { marginTop: 8, fontSize: 12, color: '#374151', lineHeight: 17 },
  wordList: { marginTop: 12, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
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
  meta: { marginTop: 10, fontSize: 12, color: '#9CA3AF' },
  levelPicker: { marginTop: 10 },
  levelPickerLabel: { fontSize: 12, fontWeight: '600', color: '#6B7280' },
  levelChips: { flexDirection: 'row', gap: 8, marginTop: 8 },
  levelChip: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingVertical: 9,
    alignItems: 'center',
  },
  levelChipSelected: { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' },
  levelChipText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  levelChipTextSelected: { color: '#1D4ED8' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { color: '#374151', fontWeight: '600', fontSize: 15 },
  // D23 闸门锁定态：amber = 先复习（可点）；green = 今日新词已满（只读）
  lockAmberBtn: { backgroundColor: '#FEF3C7', borderWidth: 1.5, borderColor: '#FCD34D' },
  lockAmberText: { color: '#92400E', fontWeight: '700', fontSize: 14 },
  lockGreenBtn: { backgroundColor: '#DCFCE7', borderWidth: 1.5, borderColor: '#BBF7D0' },
  lockGreenText: { color: '#15803D', fontWeight: '700', fontSize: 13 },
  pressed: { opacity: 0.7 },
  // D22 3a：首页「今日复习」状态卡
  todayCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    padding: 14,
    marginBottom: 14,
  },
  todayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  todayTitle: { fontSize: 16, fontWeight: '800', color: '#1E3A8A' },
  todayIdle: { fontSize: 12, fontWeight: '700', color: '#15803D' },
  todayStats: { flexDirection: 'row', gap: 14, marginTop: 10, flexWrap: 'wrap' },
  todayStat: { fontSize: 13, fontWeight: '700', color: '#1E40AF' },
  todayStatAlert: { color: '#B91C1C' },
  todayHint: { marginTop: 8, fontSize: 11, color: '#60A5FA' },
  todayAlert: { marginTop: 8, fontSize: 11, color: '#B91C1C', lineHeight: 16 },
  todaySettings: { fontSize: 12, color: '#2563EB', fontWeight: '600' },
  todayLinks: { flexDirection: 'row', gap: 12 },
  forecast: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 12,
    height: 52,
  },
  fcCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  fcCount: { fontSize: 9, color: '#6B7280', marginBottom: 2, minHeight: 11 },
  fcBar: { width: 14, borderRadius: 4, backgroundColor: '#3B82F6' },
  fcBarEmpty: { backgroundColor: '#E5E7EB' },
  fcLabel: { fontSize: 9, color: '#9CA3AF', marginTop: 3 },
  forecastTitle: { fontSize: 10, color: '#9CA3AF', textAlign: 'center', marginTop: 2 },
  todayBtn: {
    marginTop: 12,
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  todayBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  loadingHint: { marginTop: 36, textAlign: 'center', fontSize: 14, color: '#6B7280' },
  errorWrap: { padding: 20 },
  errorTitle: { fontSize: 18, fontWeight: '800', color: '#B91C1C', marginBottom: 12 },
  errorLine: { fontSize: 13, color: '#7F1D1D', lineHeight: 20 },
  errorHint: { marginTop: 16, fontSize: 12, color: '#9CA3AF' },
});
