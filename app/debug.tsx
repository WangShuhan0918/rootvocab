import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { getDataBundle } from '@/lib/data';
import {
  clearAllData,
  listRecentEvents,
  type RecentEvent,
} from '@/lib/storage';

export default function DebugScreen() {
  const bundle = getDataBundle();
  const [events, setEvents] = useState<RecentEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [cleared, setCleared] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      setEvents(await listRecentEvents(50));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const handleClear = useCallback(async () => {
    await clearAllData();
    setCleared(true);
    await refresh();
  }, [refresh]);

  const report = bundle.report;

  // brief-M5 §3.2：1829 条 warning 全量渲染会卡——按 path 首段分类计数，
  // 列表仅渲染前 100 条并标明截断（报告数组本身不变）。
  const warningCats = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const w of report.warnings) {
      const cat = w.path.split('.')[0] ?? 'other';
      counts[cat] = (counts[cat] ?? 0) + 1;
    }
    return counts;
  }, [report.warnings]);
  const warningTotal = report.warnings.length;
  const warningShown = Math.min(100, warningTotal);
  const warningCatText = Object.entries(warningCats)
    .map(([k, v]) => `${k} ${v}`)
    .join(' · ');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Link href="/" asChild>
        <Pressable style={styles.backRow}>
          <Text style={styles.back}>← 返回首页</Text>
        </Pressable>
      </Link>

      <Text style={styles.title}>调试屏</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>数据闸门报告</Text>
        <Text style={styles.counts}>
          根 {report.counts.roots} · 词 {report.counts.words} · 题 {report.counts.questions}
        </Text>
        <Text style={[styles.gate, report.errors.length === 0 ? styles.ok : styles.bad]}>
          errors: {report.errors.length}
        </Text>
        {report.errors.map((e, i) => (
          <Text key={`err-${i}`} style={styles.errorLine}>
            {e.path} — {e.message}
          </Text>
        ))}
        <Text style={[styles.gate, warningTotal === 0 ? styles.ok : styles.warn]}>
          warnings: {warningTotal}{warningCatText ? `（${warningCatText}）` : ''}
        </Text>
        {report.warnings.slice(0, 100).map((e, i) => (
          <Text key={`warn-${i}`} style={styles.warnLine}>
            {e.path} — {e.message}
          </Text>
        ))}
        {warningTotal > warningShown ? (
          <Text style={styles.truncNote}>
            仅显示前 {warningShown} / 共 {warningTotal} 条（分类计数见上行；报告数组未截断）
          </Text>
        ) : null}
      </View>

      <View style={styles.card}>
        <View style={styles.eventHeader}>
          <Text style={styles.cardTitle}>最近答题事件（{events.length}）</Text>
          <View style={styles.eventActions}>
            <Pressable onPress={() => void refresh()} hitSlop={6}>
              <Text style={styles.actionText}>刷新</Text>
            </Pressable>
            <Pressable onPress={() => void handleClear()} hitSlop={6}>
              <Text style={[styles.actionText, styles.dangerText]}>清空</Text>
            </Pressable>
          </View>
        </View>

        {cleared ? <Text style={styles.clearedNote}>已清空本地数据</Text> : null}
        {loading ? <Text style={styles.muted}>加载中…</Text> : null}
        {!loading && events.length === 0 ? (
          <Text style={styles.muted}>暂无事件，完成一轮答题后回来看</Text>
        ) : null}

        {events.map((ev) => (
          <View key={ev.id} style={styles.eventRow}>
            <View style={styles.eventTop}>
              <Text style={styles.eventQid}>{ev.questionId}</Text>
              <Text style={[styles.eventGrade, ev.grade === 1 ? styles.gradeOk : styles.gradeLow]}>
                {ev.grade}
              </Text>
            </View>
            <Text style={styles.eventMeta}>
              {ev.mode ?? '—'} L{ev.level ?? '—'} · {ev.type ?? '—'} ·{' '}
              {ev.responseTimeMs}ms{ev.hintUsed ? ' · 提示' : ''}
              {ev.flags.length ? ` · ${ev.flags.join(',')}` : ''}
            </Text>
            <Text style={styles.eventResp} numberOfLines={1}>
              resp: {ev.response ?? '—'}
              {ev.confusionWordId ? ` · 混淆→${ev.confusionWordId}` : ''}
              {ev.attemptCount != null ? ` · 第${ev.attemptCount + 1}轮` : ''}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  content: { padding: 16, paddingBottom: 40 },
  backRow: { paddingVertical: 6 },
  back: { color: '#2563EB', fontSize: 14 },
  title: { fontSize: 22, fontWeight: '800', color: '#111827', marginTop: 6 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    marginTop: 16,
  },
  cardTitle: { fontSize: 13, fontWeight: '700', color: '#6B7280' },
  counts: { marginTop: 8, fontSize: 13, color: '#374151' },
  gate: { marginTop: 12, fontSize: 12, fontWeight: '700' },
  ok: { color: '#15803D' },
  bad: { color: '#B91C1C' },
  warn: { color: '#B45309' },
  errorLine: { marginTop: 4, fontSize: 12, color: '#7F1D1D', lineHeight: 18 },
  warnLine: { marginTop: 4, fontSize: 12, color: '#78350F', lineHeight: 18 },
  truncNote: { marginTop: 6, fontSize: 11, color: '#9CA3AF' },
  eventHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eventActions: { flexDirection: 'row', gap: 14 },
  actionText: { fontSize: 13, color: '#2563EB' },
  dangerText: { color: '#DC2626' },
  clearedNote: { marginTop: 10, fontSize: 12, color: '#15803D' },
  muted: { marginTop: 10, fontSize: 13, color: '#9CA3AF' },
  eventRow: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  eventTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eventQid: { fontSize: 13, fontWeight: '700', color: '#111827' },
  eventGrade: { fontSize: 13, fontWeight: '800' },
  gradeOk: { color: '#15803D' },
  gradeLow: { color: '#B45309' },
  eventMeta: { marginTop: 4, fontSize: 11, color: '#6B7280' },
  eventResp: { marginTop: 2, fontSize: 11, color: '#9CA3AF' },
});
