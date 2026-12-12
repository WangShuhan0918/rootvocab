/**
 * 设置（D22 3c-1 / 3c-4）：目标保持率三档 + 调度参数自学习。
 *
 * ① 目标保持率 r ∈ {0.85, 0.9, 0.95} → meta `desired_retention`；
 *    调度器在下次 `getScheduler(config)` 时按配置比对自动重建，
 *    **只影响「下一次」算出的间隔**，不改写任何已存在的 due（FSRS 唯一调度器）。
 * ② 自学习闭环：门槛计数 → 导出复习日志 JSON → Node CLI 训练（scripts/optimize-fsrs.ts）
 *    → 导入 21 条权重（meta `optimized_weights`）→ 恢复默认。
 *    binding 是 Node 原生模块，不能进 Metro，故训练刻意放在 CLI（理由见 CLI 头注）。
 *
 * 纯设置页：不读写 review_cards、不触发复习；落库与调度由 storage/fsrs 负责。
 */
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import {
  countValidRatingEvents,
  getSettings,
  initStorage,
  listRecentEvents,
  setDesiredRetention,
  setOptimizedWeights,
  type AppSettings,
} from '@/lib/storage';
import {
  DESIRED_RETENTION,
  RETENTION_STEPS,
  type RetentionStep,
} from '@/lib/fsrs';
import {
  EXPORT_EVENT_LIMIT,
  formatExport,
  OPTIMIZE_THRESHOLD,
  optimizeProgress,
  parseOptimizedWeights,
} from '@/lib/optimize';

const RETENTION_META: Record<string, { label: string; load: string }> = {
  '0.85': { label: '宽松', load: '复习量约 0.63×' },
  '0.9': { label: '标准', load: '默认 · 复习量 1×' },
  '0.95': { label: '严格', load: '复习量约 2.1×' },
};

function localDateKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function errorMessage(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

export default function SettingsScreen() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [ratingCount, setRatingCount] = useState(0);
  const [weightsText, setWeightsText] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [fallbackExport, setFallbackExport] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    await initStorage();
    const [s, n] = await Promise.all([getSettings(), countValidRatingEvents()]);
    setSettings(s);
    setRatingCount(n);
  }, []);

  useEffect(() => {
    let cancelled = false;
    reload()
      .catch((e) => {
        if (!cancelled) setMsg({ ok: false, text: errorMessage(e) });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reload]);

  const chooseRetention = async (r: RetentionStep) => {
    try {
      await setDesiredRetention(r);
      await reload();
      setMsg({ ok: true, text: `目标保持率已设为 ${r}（仅影响此后新算出的间隔）` });
    } catch (e) {
      setMsg({ ok: false, text: errorMessage(e) });
    }
  };

  const doExport = async () => {
    try {
      const events = await listRecentEvents(EXPORT_EVENT_LIMIT);
      const text = formatExport(events);
      if (typeof document !== 'undefined') {
        const blob = new Blob([text], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `rootvocab-review-log-${localDateKey(new Date())}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setMsg({ ok: true, text: `已下载复习日志（${events.length} 条事件）` });
      } else {
        // 原生端无下载通道：JSON 直接展示（可手动复制）
        setFallbackExport(text);
        setMsg({ ok: true, text: '当前环境无法下载，JSON 已显示在下方（可手动复制）' });
      }
    } catch (e) {
      setMsg({ ok: false, text: errorMessage(e) });
    }
  };

  const doImport = async () => {
    try {
      const weights = parseOptimizedWeights(weightsText);
      await setOptimizedWeights(weights);
      await reload();
      setWeightsText('');
      setMsg({ ok: true, text: '个性化权重已导入；下次创建调度器时生效' });
    } catch (e) {
      setMsg({ ok: false, text: errorMessage(e) });
    }
  };

  const doReset = async () => {
    try {
      await setOptimizedWeights(null);
      await reload();
      setMsg({ ok: true, text: '已恢复 FSRS-6 官方默认权重' });
    } catch (e) {
      setMsg({ ok: false, text: errorMessage(e) });
    }
  };

  const progress = optimizeProgress(ratingCount);
  const activeRetention = settings?.desiredRetention ?? DESIRED_RETENTION;
  const hasCustom = !!settings?.optimizedWeights;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>设置</Text>
        <Link href="/" asChild>
          <Pressable accessibilityRole="button">
            <Text style={styles.back}>返回首页</Text>
          </Pressable>
        </Link>
      </View>

      {/* D23：每日新词配额与今日流程在「学习计划」页维护 */}
      <Link href="/plan" asChild>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.planRow, pressed && styles.pressed]}
        >
          <Text style={styles.planRowText}>学习计划（每日新词配额 / 今日流程）→</Text>
        </Pressable>
      </Link>

      {loading || !settings ? (
        <Text style={styles.loading}>载入中…</Text>
      ) : (
        <>
          {/* ── D22 3c-1：目标保持率三档 ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>目标保持率 r</Text>
            <Text style={styles.sectionHint}>
              决定「复习间隔多激进」：r 越高，遗忘风险越低，但每天复习量越大（I = 9S·(1/r − 1)）
            </Text>
            <View style={styles.chips}>
              {RETENTION_STEPS.map((r) => {
                const selected = r === activeRetention;
                const meta = RETENTION_META[String(r)];
                return (
                  <Pressable
                    key={r}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    style={({ pressed }) => [
                      styles.chip,
                      selected ? styles.chipSelected : null,
                      pressed ? styles.pressed : null,
                    ]}
                    onPress={() => void chooseRetention(r)}
                  >
                    <Text style={[styles.chipLabel, selected ? styles.chipLabelSelected : null]}>
                      {meta.label} {r}
                    </Text>
                    <Text style={[styles.chipLoad, selected ? styles.chipLabelSelected : null]}>
                      {meta.load}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* ── D22 3c-4：调度参数自学习 ── */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>调度参数（自学习）</Text>
            <Text style={styles.row}>模型：FSRS-6（19+2 权重）</Text>
            <Text style={styles.row}>
              权重来源：{hasCustom ? `个性化（${settings.optimizedWeights!.length} 条）` : '官方默认'}
            </Text>

            <View style={styles.progressWrap}>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progress.percent}%` }]} />
              </View>
              <Text style={styles.row}>
                累计评分 {ratingCount} / {OPTIMIZE_THRESHOLD}
                {progress.ready ? ' · 已达门槛' : ''}
              </Text>
            </View>
            <Text style={styles.sectionHint}>
              {progress.ready
                ? '可导出复习日志，在 Node 运行 scripts/optimize-fsrs.ts 训练个人权重后导入'
                : `还差 ${OPTIMIZE_THRESHOLD - ratingCount} 次有效评分；辅测作答不计入（它不参与排期）`}
            </Text>

            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
              onPress={() => void doExport()}
            >
              <Text style={styles.btnPrimaryText}>导出复习日志（JSON）</Text>
            </Pressable>

            <TextInput
              style={styles.textarea}
              value={weightsText}
              onChangeText={setWeightsText}
              multiline
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="粘贴 weights.json 内容或 21 条权重数组"
              placeholderTextColor="#9CA3AF"
            />
            <View style={styles.btnRow}>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.btnPrimary,
                  styles.btnFlex,
                  !weightsText.trim() ? styles.btnDisabled : null,
                  pressed ? styles.pressed : null,
                ]}
                disabled={!weightsText.trim()}
                onPress={() => void doImport()}
              >
                <Text style={styles.btnPrimaryText}>导入权重</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.btnSecondary, styles.btnFlex, pressed ? styles.pressed : null]}
                onPress={() => void doReset()}
              >
                <Text style={styles.btnSecondaryText}>恢复默认</Text>
              </Pressable>
            </View>
          </View>

          {msg ? (
            <View style={[styles.msg, msg.ok ? styles.msgOk : styles.msgErr]}>
              <Text style={msg.ok ? styles.msgOkText : styles.msgErrText}>{msg.text}</Text>
            </View>
          ) : null}

          {fallbackExport ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>复习日志（复制下方 JSON）</Text>
              <Text style={styles.exportText} selectable>
                {fallbackExport}
              </Text>
            </View>
          ) : null}
        </>
      )}

      <Link href="/debug" asChild>
        <Pressable style={({ pressed }) => [styles.debugRow, pressed && styles.pressed]}>
          <Text style={styles.debugText}>调试 · 事件表 / 闸门报告 →</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 18, paddingBottom: 44, gap: 4 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '800', color: '#111827' },
  back: { fontSize: 14, color: '#2563EB', fontWeight: '600' },
  planRow: {
    marginTop: 6,
    marginBottom: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#EFF6FF',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  planRowText: { fontSize: 13.5, fontWeight: '700', color: '#1D4ED8' },
  loading: { fontSize: 14, color: '#6B7280', marginTop: 20 },
  section: {
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
    marginTop: 10,
    gap: 6,
  },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#111827' },
  sectionHint: { fontSize: 12, color: '#6B7280', lineHeight: 17 },
  row: { fontSize: 13, color: '#374151' },
  chips: { flexDirection: 'row', gap: 8, marginTop: 4 },
  chip: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  chipSelected: { borderColor: '#2563EB', backgroundColor: '#EFF6FF' },
  chipLabel: { fontSize: 13, fontWeight: '700', color: '#374151' },
  chipLoad: { fontSize: 10, color: '#9CA3AF', marginTop: 3 },
  chipLabelSelected: { color: '#1D4ED8' },
  progressWrap: { marginTop: 6, gap: 6 },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: '#E5E7EB', overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4, backgroundColor: '#8B5CF6' },
  btnPrimary: {
    backgroundColor: '#2563EB',
    borderRadius: 11,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  btnPrimaryText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  btnSecondary: {
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 11,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  btnSecondaryText: { color: '#374151', fontSize: 14, fontWeight: '600' },
  btnRow: { flexDirection: 'row', gap: 8 },
  btnFlex: { flex: 1, marginTop: 6 },
  btnDisabled: { backgroundColor: '#93C5FD' },
  textarea: {
    marginTop: 8,
    minHeight: 76,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    padding: 10,
    fontSize: 12,
    color: '#111827',
    backgroundColor: '#FFFFFF',
    textAlignVertical: 'top',
  },
  msg: { borderRadius: 10, padding: 10, marginTop: 10 },
  msgOk: { backgroundColor: '#F0FDF4', borderWidth: 1, borderColor: '#BBF7D0' },
  msgErr: { backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA' },
  msgOkText: { fontSize: 12, color: '#15803D', lineHeight: 17 },
  msgErrText: { fontSize: 12, color: '#B91C1C', lineHeight: 17 },
  exportText: { fontSize: 10, color: '#374151', lineHeight: 14 },
  debugRow: { marginTop: 18, alignItems: 'center', padding: 10 },
  debugText: { fontSize: 13, color: '#6B7280' },
  pressed: { opacity: 0.7 },
});
