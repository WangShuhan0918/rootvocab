/**
 * 词库（M5 底部 tab · /roots）：全量词根浏览、检索与自由训练入口。
 *
 * 新 IA（用户 2026-12-12「把这个界面设置为登陆的显示界面」）：
 *  - 首页 = 学习计划（今日配额 + ①复习→②学新词 + 预测/进度）—— 落地页第一屏；
 *  - 词库 = 本页，承接原首页的根卡库能力，并保留原 /roots 简表的搜索框。
 *  分工：首页管「今天做什么」，词库管「浏览与挑根训练」；原「首页根列表 vs 词库简表」
 *  的重复陈列就此消除。
 *
 * 承自原首页（D11/D15/D16）的根卡能力：
 *  - 检索：按 id / 核心意象 / 词源过滤（原 /roots 搜索框下放至此）；
 *  - 分类：全部 / 未学习 / 已学习（实时计数，D16）；
 *  - 分区：未学习在前、已学习沉底（D15）；
 *  - 根卡：记忆钩子、词条列表、直起层级（D11）、继续/重新开始、训练动作。
 *
 * D23 闸门（与首页、quiz 拦截屏同源，checkStudyGate 单点裁决）：
 *  未完成且不在途的根，「开始训练」随闸门变 amber「先复习」/ green「今日已满」，
 *  不给「先学新词跳过复习」留旁路；已完成根的重学与在途会话的继续不受锁（D6）。
 *
 * FlatList 虚拟化：260 张根卡全量渲染 ≈ 1.2 万 DOM 节点，手机端任何状态更新都要
 * reconcile 整树（390px WebKit 实测 12386 节点 = 「按键点了半天没反应」），故保留分页渲染参数。
 */
import { useCallback, useEffect, useState } from 'react';
import { SCREEN_COLUMN } from '@/components/screen';
import { Ionicons } from '@expo/vector-icons';
import { Link, useFocusEffect, useRouter } from 'expo-router';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, radii, shadows } from '@/theme';

import {
  DataValidationError,
  getDataBundle,
  type DataBundle,
} from '@/lib/data';
import { FOUNDATION_ROOT_IDS, isFoundationRoot } from '../../data/root-tiers';
import type { StartLevel } from '@/lib/session';
import { partitionRootsByLearned } from '@/lib/progress';
import { checkStudyGate, type StudyGate } from '@/lib/review';
import {
  getAnyActiveSession,
  getCompletedRoots,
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

/** 地图视图：按词源语言着色，让 260 个根不再是同一张脸 */
const LANG_COLORS: Record<string, string> = {
  Latin: '#2563EB',
  'Ancient Greek': '#7C3AED',
  Greek: '#7C3AED',
  'Old English': '#059669',
  'Old Norse': '#D97706',
  French: '#DB2777',
  German: '#B45309',
  Hebrew: '#0891B2',
  Arabic: '#C2410C',
  Sanskrit: '#4F46E5',
  Other: '#64748B',
};

function langColor(lang: string): string {
  return LANG_COLORS[lang] ?? '#64748B';
}

/** D16 分类选择键：全部（默认）/ 未学习 / 已学习 */
type Category = 'all' | 'unlearned' | 'learned';
const CATEGORIES: Array<{ key: Category; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'unlearned', label: '未学习' },
  { key: 'learned', label: '已学习' },
];

/** D26 分层筛选键：全部（默认）/ 词源启蒙 50 / 进阶冲刺（与学习状态分类正交） */
type TierFilter = 'all' | 'foundation' | 'advanced';
const TIER_FILTERS: Array<{ key: TierFilter; label: string }> = [
  { key: 'all', label: '全部' },
  { key: 'foundation', label: '词源启蒙' },
  { key: 'advanced', label: '进阶冲刺' },
];

export default function RootsScreen() {
  const router = useRouter();
  const [bundle, setBundle] = useState<DataBundle | null>(null);
  const [dataError, setDataError] = useState<DataValidationError | null>(null);
  const [activeRootId, setActiveRootId] = useState<string | null>(null);
  // 每张根卡独立的起始层级选择（D11）；缺省 1
  const [startLevels, setStartLevels] = useState<Record<string, StartLevel>>({});
  // D15：已完成训练的词根 → 最近完成时间（分区与已学习徽标）
  const [completedAtByRoot, setCompletedAtByRoot] = useState<Record<string, string>>({});
  // D16 分类筛选：全部（默认，两段分区同显）/ 仅未学习 / 仅已学习
  const [category, setCategory] = useState<Category>('all');
  // D26 分层筛选：全部（默认）/ 词源启蒙 / 进阶冲刺（与分类正交，可叠加）
  const [tierFilter, setTierFilter] = useState<TierFilter>('all');
  // 检索：id / 核心意象 / 词源（原 /roots 简表搜索框）
  const [query, setQuery] = useState('');
  // D23 闸门快照：仅驱动根卡「先复习 / 今日已满」锁定态，不装配完整计划
  const [gate, setGate] = useState<StudyGate | null>(null);
  // 视图模式：列表 / 地图（按词源语言分组）
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  useEffect(() => {
    try {
      setBundle(getDataBundle());
    } catch (e) {
      if (e instanceof DataValidationError) setDataError(e);
      else setDataError(new DataValidationError({ errors: [], warnings: [], counts: { roots: 0, words: 0, questions: 0, byType: {} } }));
    }
  }, []);

  // 聚焦时刷新（非仅挂载）：训练完成返回、闸门状态变化（复习清零 / 跨零点配额滚动）
  // 都要重算；SQLite 不可用时词库仍可浏览（答题页会再报错）
  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      (async () => {
        try {
          await initStorage();
          const [active, completed, g] = await Promise.all([
            getAnyActiveSession(),
            getCompletedRoots(),
            checkStudyGate(),
          ]);
          if (cancelled) return;
          setActiveRootId(active?.rootId ?? null);
          setCompletedAtByRoot(completed);
          setGate(g);
        } catch {
          // SQLite 不可用 → 闸门与分区降级为无锁浏览，与首页既有容错口径一致
        }
      })();
      return () => {
        cancelled = true;
      };
    }, []),
  );

  const startRoot = useCallback(
    (rootId: string, restart: boolean, level: StartLevel) => {
      // 重新开始改走路由参数（restart=1）而非先 finishActiveSessions：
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
      <ScrollView style={styles.container} contentContainerStyle={[styles.errorWrap, SCREEN_COLUMN]}>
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
      <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
        <View style={styles.header}>
          <Text style={styles.title}>词库</Text>
          <Text style={styles.subtitle}>正在载入词根与训练能力…</Text>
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

  // 检索先于分层与分区：搜索命中集内再按分层过滤、分未学习/已学习，计数与命中集一致
  const q = query.trim().toLowerCase();
  const searchedRoots = (q
    ? allRoots.filter((r) =>
        [r.id, r.coreImage, r.originForm, r.sourceLang].join(' ').toLowerCase().includes(q),
      )
    : allRoots
  ).filter((r) =>
    tierFilter === 'all'
      ? true
      : tierFilter === 'foundation'
        ? isFoundationRoot(r.id)
        : !isFoundationRoot(r.id),
  );
  const tierCounts: Record<TierFilter, number> = {
    all: q ? allRoots.filter((r) => [r.id, r.coreImage, r.originForm, r.sourceLang].join(' ').toLowerCase().includes(q)).length : allRoots.length,
    foundation: 0,
    advanced: 0,
  };
  for (const r of (q
    ? allRoots.filter((r) =>
        [r.id, r.coreImage, r.originForm, r.sourceLang].join(' ').toLowerCase().includes(q),
      )
    : allRoots)) {
    if (isFoundationRoot(r.id)) tierCounts.foundation += 1;
    else tierCounts.advanced += 1;
  }

  // D15（用户 2026-12-03 指定）：未学习在前（原序），已学习沉底（最近完成的排最底）
  const { unlearned: unlearnedRoots, learned: learnedRoots } = partitionRootsByLearned(
    searchedRoots,
    completedAtByRoot,
  );
  const sections: Array<{ key: 'unlearned' | 'learned'; title: string; roots: RootDefinition[] }> = [
    { key: 'unlearned', title: `未学习 · ${unlearnedRoots.length} 个词根`, roots: unlearnedRoots },
    ...(learnedRoots.length > 0
      ? [{ key: 'learned' as const, title: `已学习 · ${learnedRoots.length} 个词根`, roots: learnedRoots }]
      : []),
  ];
  const categoryCounts: Record<Category, number> = {
    all: searchedRoots.length,
    unlearned: unlearnedRoots.length,
    learned: learnedRoots.length,
  };
  const visibleSections =
    category === 'all' ? sections : sections.filter((section) => section.key === category);

  // 地图视图：按词源语言分组，节点只显示 lemma / 核心意象 / 词数，点击进根详情
  type MapGroup = { key: string; title: string; roots: RootDefinition[] };
  const visibleRoots =
    category === 'all' ? searchedRoots : category === 'unlearned' ? unlearnedRoots : learnedRoots;
  const mapGroups: MapGroup[] = [];
  {
    const byLang = new Map<string, RootDefinition[]>();
    for (const root of visibleRoots) {
      const lang = root.sourceLang || '其他';
      const list = byLang.get(lang) ?? [];
      list.push(root);
      byLang.set(lang, list);
    }
    const sorted = [...byLang.entries()].sort(
      (a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]),
    );
    for (const [lang, roots] of sorted) {
      mapGroups.push({ key: `map-${lang}`, title: lang, roots });
    }
  }

  // FlatList 虚拟化：见文件头注释，禁止改回 ScrollView 全量渲染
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
        <Text style={styles.title}>词库</Text>
        <Text style={styles.subtitle}>
          {allRoots.length} 根 · {bundle.words.length} 词 · {bundle.report.counts.questions} 题
        </Text>
      </View>

      {/* 检索：原 /roots 简表搜索框（placeholder 保留「神经 / iungo」示例） */}
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.search}
          value={query}
          onChangeText={setQuery}
          placeholder="搜索词根、意象或原语言词形，如 神经 / iungo"
          placeholderTextColor="#9CA3AF"
          autoCorrect={false}
          autoCapitalize="none"
          clearButtonMode="while-editing"
          returnKeyType="search"
        />
      </View>

      {/* D26 分层筛选：全部 / 启蒙 50 / 进阶（与学习状态分类正交叠加） */}
      <View style={styles.categoryPicker}>
        {TIER_FILTERS.map(({ key, label }) => {
          const selected = tierFilter === key;
          return (
            <Pressable
              key={key}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={({ pressed }) => [
                styles.tierChip,
                selected
                  ? key === 'foundation'
                    ? styles.tierChipFoundation
                    : styles.tierChipSelected
                  : null,
                pressed ? styles.pressed : null,
              ]}
              onPress={() => setTierFilter(key)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selected ? styles.tierChipTextSelected : null,
                ]}
              >
                {label} {tierCounts[key]}
              </Text>
            </Pressable>
          );
        })}
      </View>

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

      <View style={styles.viewToggle}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: viewMode === 'list' }}
          style={({ pressed }) => [
            styles.viewToggleBtn,
            viewMode === 'list' ? styles.viewToggleBtnOn : null,
            pressed ? styles.pressed : null,
          ]}
          onPress={() => setViewMode('list')}
        >
          <Ionicons
            name="list"
            size={14}
            color={viewMode === 'list' ? '#FFFFFF' : '#6B7280'}
          />
          <Text
            style={[styles.viewToggleText, viewMode === 'list' ? styles.viewToggleTextOn : null]}
          >
            列表
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: viewMode === 'map' }}
          style={({ pressed }) => [
            styles.viewToggleBtn,
            viewMode === 'map' ? styles.viewToggleBtnOn : null,
            pressed ? styles.pressed : null,
          ]}
          onPress={() => setViewMode('map')}
        >
          <Ionicons
            name="map"
            size={14}
            color={viewMode === 'map' ? '#FFFFFF' : '#6B7280'}
          />
          <Text
            style={[styles.viewToggleText, viewMode === 'map' ? styles.viewToggleTextOn : null]}
          >
            地图
          </Text>
        </Pressable>
      </View>
      {viewMode === 'map' ? (
        <View style={styles.mapLegend}>
          <View style={[styles.mapLegendDot, styles.mapLegendDotActive]} />
          <Text style={styles.mapLegendText}>进行中</Text>
          <View style={[styles.mapLegendDot, styles.mapLegendDotDone]} />
          <Text style={styles.mapLegendText}>已学习</Text>
          <View style={[styles.mapLegendDot, styles.mapLegendDotNew]} />
          <Text style={styles.mapLegendText}>未学习</Text>
        </View>
      ) : null}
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
    const gateReason = !learnedAt && !isActive ? (gate?.reason ?? null) : null;
    return (
      <View key={root.id} style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.rootTitleRow}>
            <Link href={`/root/${root.id}`} asChild>
              <Pressable style={styles.monogram}>
                <Text style={styles.monogramText}>{root.id.slice(0, 2).toUpperCase()}</Text>
              </Pressable>
            </Link>
            <Link href={`/root/${root.id}`} asChild>
              <Pressable>
                <Text style={styles.rootLemma}>{root.id}</Text>
              </Pressable>
            </Link>
            {isFoundationRoot(root.id) ? (
              <Text style={styles.tierBadgeFoundation}>启蒙</Text>
            ) : (
              <Text style={styles.tierBadgeAdvanced}>进阶</Text>
            )}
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
              <Text style={styles.lockAmberText}>先复习（{gate!.dueCount} 词）</Text>
            </Pressable>
          ) : gateReason === 'quota' ? (
            <View style={[styles.primaryBtn, styles.lockGreenBtn]}>
              <Text style={styles.lockGreenText}>
                今日新词已完成 {gate!.newUsed}/{gate!.configuredNewCap}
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

  const renderMapGroup = ({ item }: { item: MapGroup }) => {
    const color = langColor(item.title);
    return (
      <View style={[styles.mapCard, { borderLeftColor: color }]}>
        <View style={styles.mapCardHead}>
          <View style={[styles.mapCardDot, { backgroundColor: color }]} />
          <Text style={styles.mapCardTitle}>{item.title}</Text>
          <Text style={styles.mapCardCount}>{item.roots.length} 根</Text>
        </View>
        <View style={styles.mapGrid}>
          {item.roots.map((root) => {
            const words = bundle.wordsByRoot.get(root.id) ?? [];
            const learned = !!completedAtByRoot[root.id];
            const active = activeRootId === root.id;
            return (
              <View key={root.id} style={styles.mapNodeWrap}>
                <Link href={`/root/${root.id}`} asChild>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${root.id} ${root.coreImage}，${words.length} 词`}
                    style={({ pressed }) => [
                      styles.mapNode,
                      { borderTopColor: color },
                      learned ? styles.mapNodeDone : null,
                      active ? styles.mapNodeActive : null,
                      pressed ? styles.pressed : null,
                    ]}
                  >
                    <Text style={styles.mapLemma} numberOfLines={1}>
                      {root.id}
                    </Text>
                    <Text style={styles.mapImage} numberOfLines={1}>
                      {root.coreImage}
                    </Text>
                    <View style={styles.mapWordDots}>
                      {words.map((word) => (
                        <View
                          key={word.id}
                          style={[styles.mapWordDot, learned ? styles.mapWordDotDone : null]}
                        />
                      ))}
                    </View>
                    <Text style={styles.mapWords}>{words.length} 词</Text>
                  </Pressable>
                </Link>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  const listDataOrMap: ListRow[] | MapGroup[] =
    viewMode === 'list' ? listData : mapGroups;

  return (
    <FlatList<ListRow | MapGroup>
      style={styles.container}
      contentContainerStyle={[styles.content, SCREEN_COLUMN]}
      data={listDataOrMap}
      keyExtractor={(item) => item.key}
      ListHeaderComponent={listHeader}
      renderItem={({ item }) =>
        'roots' in item ? renderMapGroup({ item }) : renderRow({ item })
      }
      ListEmptyComponent={
        <Text style={styles.emptyState}>
          {query.trim()
            ? `没有匹配「${query.trim()}」的词根`
            : category === 'learned'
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
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 14 },
  title: { fontSize: 28, fontWeight: '900', color: colors.ink, letterSpacing: -0.5 },
  subtitle: { marginTop: 5, fontSize: 12.5, color: colors.muted, lineHeight: 18 },
  searchWrap: { marginTop: 12 },
  search: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.ink,
    ...shadows.card,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rootTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  monogram: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 },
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
  categoryChipSelected: { backgroundColor: colors.primarySoft, borderColor: colors.primary, borderWidth: 2 },
  categoryChipText: { fontSize: 14, fontWeight: '600', color: '#374151' },
  categoryChipTextSelected: { color: colors.primaryStrong },
  // D26 分层筛选 chip 与根卡层徽标
  tierChip: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  tierChipSelected: { backgroundColor: colors.limeSoft, borderColor: colors.primary, borderWidth: 2 },
  tierChipFoundation: { backgroundColor: colors.limeSoft, borderColor: colors.primary, borderWidth: 2 },
  tierChipTextSelected: { color: colors.primaryStrong },
  tierBadgeFoundation: {
    backgroundColor: '#DCFCE7',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    fontSize: 10,
    fontWeight: '700',
    color: '#15803D',
  },
  tierBadgeAdvanced: {
    backgroundColor: '#F1F5F9',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
  },
  viewToggle: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 4,
  },
  viewToggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 7,
    borderRadius: 8,
  },
  viewToggleBtnOn: { backgroundColor: '#D5B665', shadowColor: '#000000', shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 1 } },
  viewToggleText: { fontSize: 12, fontWeight: '700', color: '#6B7280' },
  viewToggleTextOn: { color: colors.lime },
  mapLegend: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10, paddingLeft: 2 },
  mapLegendDot: { width: 7, height: 7, borderRadius: 4, marginRight: 2 },
  mapLegendDotActive: { backgroundColor: '#2563EB' },
  mapLegendDotDone: { backgroundColor: '#15803D' },
  mapLegendDotNew: { backgroundColor: '#CBD5E1' },
  mapLegendText: { fontSize: 10.5, color: '#6B7280', marginRight: 8 },
  mapCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderLeftWidth: 4,
    padding: 14,
    marginTop: 12,
  },
  mapCardHead: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  mapCardDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#2563EB' },
  mapCardTitle: { flex: 1, fontSize: 14, fontWeight: '800', color: '#111827' },
  mapCardCount: { fontSize: 11, color: '#6B7280' },
  mapGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 10 },
  mapNodeWrap: {
    flexBasis: '46%',
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 138,
  },
  mapNode: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderTopWidth: 3,
    borderRadius: 12,
    padding: 11,
  },
  mapNodeDone: { backgroundColor: '#F0FDF4', borderColor: '#BBF7D0' },
  mapNodeActive: { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' },
  mapLemma: { fontSize: 16, fontWeight: '800', color: '#111827' },
  mapImage: { marginTop: 2, fontSize: 11, fontWeight: '600', color: '#2563EB' },
  mapWordDots: { flexDirection: 'row', gap: 3, marginTop: 8 },
  mapWordDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#CBD5E1',
  },
  mapWordDotDone: { backgroundColor: '#15803D' },
  mapWords: { marginTop: 5, fontSize: 10, color: '#6B7280' },
  emptyState: {
    marginTop: 26,
    textAlign: 'center',
    fontSize: 13,
    color: '#9CA3AF',
    lineHeight: 20,
    paddingHorizontal: 24,
  },
  rootImage: { fontSize: 14, fontWeight: '700', color: '#0F766E' },
  rootOrigin: { marginTop: 2, fontSize: 12, color: '#9CA3AF' },
  memoryPreview: {
    marginTop: 10,
    backgroundColor: colors.limeSoft,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D4ECA3',
    padding: 10,
  },
  senseChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  senseChip: { backgroundColor: '#DCFCE7', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  senseChipText: { fontSize: 11, color: '#15803D', fontWeight: '700' },
  memoryHook: { marginTop: 8, fontSize: 12, color: '#374151', lineHeight: 17 },
  // 「词根连成线」：左侧主干线把 5 个派生词挂在词根上（树状可视化）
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
  levelChipSelected: { backgroundColor: colors.primarySoft, borderColor: colors.primary, borderWidth: 2 },
  levelChipText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  levelChipTextSelected: { color: colors.primaryStrong },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  primaryBtn: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 14,
    minHeight: 48,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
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
  lockAmberBtn: { backgroundColor: colors.yellowSoft, borderWidth: 1.5, borderColor: '#D7C58F' },
  lockAmberText: { color: '#92400E', fontWeight: '700', fontSize: 14 },
  lockGreenBtn: { backgroundColor: colors.greenSoft, borderWidth: 1.5, borderColor: '#A7DFC3' },
  lockGreenText: { color: '#15803D', fontWeight: '700', fontSize: 13 },
  pressed: { opacity: 0.7 },
  loadingHint: { marginTop: 36, textAlign: 'center', fontSize: 14, color: '#6B7280' },
  errorWrap: { padding: 20 },
  errorTitle: { fontSize: 18, fontWeight: '800', color: '#B91C1C', marginBottom: 12 },
  errorLine: { fontSize: 13, color: '#7F1D1D', lineHeight: 20 },
  errorHint: { marginTop: 16, fontSize: 12, color: '#9CA3AF' },
});
