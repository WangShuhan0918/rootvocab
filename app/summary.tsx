import { useCallback, useEffect, useMemo, useState } from 'react';
import { SCREEN_COLUMN } from '@/components/screen';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows } from '@/theme';
import { getDataBundle } from '@/lib/data';
import { finishActiveSessions, getLastSession, initStorage } from '@/lib/storage';
import { maybeAutoSync } from '@/lib/sync';
import {
  parseStartLevel,
  type SessionState,
  type StartLevel,
  type WordStatus,
} from '@/lib/session';
import type { WordCard } from '@/types/schema';

const STATUS_LABEL: Record<WordStatus, { text: string; fg: string; bg: string }> = {
  clean: { text: '已掌握', fg: '#695527', bg: '#F7F1DF' },
  skipped: { text: '—（无题跳过）', fg: '#6B7280', bg: '#F3F4F6' },
  drilled: { text: '强化通过', fg: colors.primaryStrong, bg: colors.primarySoft },
  hard: { text: '三次未过', fg: '#B91C1C', bg: '#FEE2E2' },
  pending: { text: '未覆盖', fg: '#8A5A24', bg: colors.yellowSoft },
};

export default function SummaryScreen() {
  const { rootId, level } = useLocalSearchParams<{ rootId: string; level?: string }>();
  // D11：startLevel 不持久化，总结页的层级来自路由参数（手输无参回退 L1）
  const startLevel: StartLevel = parseStartLevel(level) ?? 1;
  const router = useRouter();
  // 每次渲染重建 1300 词数据包会让总结页交互卡顿——与 root/word/quiz 一致用 memo
  const bundle = useMemo(() => getDataBundle(), []);
  const [state, setState] = useState<SessionState | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await initStorage();
        const last = rootId ? await getLastSession(rootId) : null;
        if (!cancelled) setState(last);
        // 训练收口后静默同步（未登录/离线不抛错）
        void maybeAutoSync();
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [rootId]);

  const restart = useCallback(async () => {
    if (!state) return;
    await finishActiveSessions(state.rootId);
    // 不再 createSession：层级只经路由参数透传给 quiz（startLevel 零持久化，D11）
    router.replace({
      pathname: '/quiz/[rootId]',
      params: {
        rootId: state.rootId,
        level: String(startLevel),
        // 复用本轮词集（专项复练时是子集，普通轮是全根 5 词）
        words: Object.keys(state.wordStatuses).join(','),
      },
    });
  }, [state, router, startLevel]);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>加载结果…</Text>
      </View>
    );
  }

  if (!state || state.phase !== 'summary') {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>暂无完成记录</Text>
        <Link href="/" asChild>
          <Pressable style={styles.btn}>
            <Text style={styles.btnText}>返回首页</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  const root = bundle.rootById.get(state.rootId);
  // 专项复练 / 单词练习只包含本次词集，不能按“全根 5 词”统计；
  // 多根混合练习时以 wordStatuses 的键为准，避免把未测试词算成 pending。
  const practiceWords = Object.keys(state.wordStatuses)
    .map((id) => bundle.wordById.get(id))
    .filter((w): w is WordCard => !!w);
  const rootLabel =
    state.assessment.rootIds.length > 1
      ? `混合练习 · ${state.assessment.rootIds.length} 个词根`
      : `${state.rootId} · ${root?.coreImage ?? ''}`;
  const counts = { clean: 0, drilled: 0, hard: 0, skipped: 0, pending: 0 };
  for (const w of practiceWords) {
    const s = state.wordStatuses[w.id] ?? 'pending';
    counts[s] += 1;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>训练完成</Text>
          <Text style={styles.rootLine}>{rootLabel}</Text>
        </View>
      </View>

      <View style={styles.statRow}>
        <Stat value={counts.clean} label="已掌握" color="#695527" />
        <Stat value={counts.drilled} label="强化通过" color="#1D4ED8" />
        <Stat value={counts.hard} label="三次未过" color="#B91C1C" />
        <Stat value={counts.skipped} label="跳过" color="#6B7280" />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>词条结果矩阵</Text>
        {practiceWords.map((w) => {
          const status = state.wordStatuses[w.id] ?? 'pending';
          const badge = STATUS_LABEL[status];
          return (
            <Link key={w.id} href={`/word/${w.id}`} asChild>
              <Pressable style={styles.row}>
                <View style={styles.rowLeft}>
                  <Text style={styles.word}>{w.surface}</Text>
                  <Text style={styles.gloss} numberOfLines={1}>
                    {w.gloss}
                  </Text>
                </View>
                <View style={[styles.pill, { backgroundColor: badge.bg }]}>
                  <Text style={[styles.pillText, { color: badge.fg }]}>{badge.text}</Text>
                </View>
              </Pressable>
            </Link>
          );
        })}
      </View>

      {state.wrongWords.length > 0 ? (
        <View style={styles.card}>
          {/* L3 直起 wrongWords=全词（自评全弱），语义是「本轮强化词」而非「踩坑」 */}
          <Text style={styles.cardTitle}>
            {startLevel === 3 ? '本轮强化词' : '本轮踩坑词'}
          </Text>
          <Text style={styles.cardHint}>点一个词，对该词重跑一轮 L1 → L2 → L3</Text>
          <View style={styles.wrongWrap}>
            {state.wrongWords.map((wid) => {
              const w = bundle.wordById.get(wid);
              return (
                <Link
                  key={wid}
                  href={{
                    pathname: '/quiz/[rootId]',
                    params: { rootId: state.rootId, words: wid, level: '1' },
                  }}
                  asChild
                >
                  <Pressable style={({ pressed }) => [styles.wrongWord, pressed && styles.pressed]}>
                    <Text style={styles.wrongWordText}>{w?.surface ?? wid}</Text>
                    <Text style={styles.wrongWordHint}>再练 →</Text>
                  </Pressable>
                </Link>
              );
            })}
          </View>
        </View>
      ) : null}

      <View style={styles.actions}>
        <Pressable style={({ pressed }) => [styles.btn, pressed ? styles.pressed : null]} onPress={restart}>
          <Text style={styles.btnText}>再来一轮</Text>
        </Pressable>
        <Link href="/" asChild>
          <Pressable style={({ pressed }) => [styles.btnSecondary, pressed ? styles.pressed : null]}>
            <Text style={styles.btnSecondaryText}>返回首页</Text>
          </Pressable>
        </Link>
      </View>
    </ScrollView>
  );
}

function Stat({ value, label, color }: { value: number; label: string; color: string }) {
  return (
    <View style={styles.stat}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 },
  muted: { fontSize: 14, color: '#9CA3AF' },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 26, fontWeight: '900', color: colors.ink },
  rootLine: { marginTop: 4, fontSize: 14, color: '#6B7280' },
  statRow: { flexDirection: 'row', gap: 8, marginTop: 18 },
  stat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: { fontSize: 22, fontWeight: '800' },
  statLabel: { marginTop: 2, fontSize: 11, color: '#6B7280' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginTop: 16,
    ...shadows.card,
  },
  cardTitle: { fontSize: 13, fontWeight: '700', color: '#6B7280', marginBottom: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  rowLeft: { flex: 1, marginRight: 10 },
  word: { fontSize: 15, fontWeight: '700', color: '#111827' },
  gloss: { marginTop: 2, fontSize: 12, color: '#6B7280' },
  pill: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 },
  pillText: { fontSize: 12, fontWeight: '600' },
  cardHint: { fontSize: 12, color: '#9CA3AF', marginTop: 2, marginBottom: 10 },
  wrongWrap: { gap: 8 },
  wrongWord: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1.5,
    borderColor: '#ECC0AF',
    backgroundColor: colors.primarySoft,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  wrongWordText: { fontSize: 15, fontWeight: '700', color: colors.primaryStrong },
  wrongWordHint: { fontSize: 12, fontWeight: '700', color: colors.primary },
  actions: { flexDirection: 'row', gap: 10, marginTop: 22 },
  btn: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 16,
    minHeight: 52,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.card,
  },
  btnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  btnSecondary: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
    borderRadius: 16,
    minHeight: 52,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSecondaryText: { color: colors.primaryStrong, fontWeight: '800', fontSize: 15 },
  pressed: { opacity: 0.7 },
});
