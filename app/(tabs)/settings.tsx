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
import { SCREEN_COLUMN } from '@/components/screen';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, radii, shadows } from '@/theme';

import { ConfirmDialog } from '@/components/ConfirmDialog';
import { FOUNDATION_ROOT_IDS } from '../../data/root-tiers';
import {
  clearAllData,
  countValidRatingEvents,
  getDb,
  getSettings,
  initStorage,
  listRecentEvents,
  setDesiredRetention,
  setFoundationMode,
  setOptimizedWeights,
  type AppSettings,
} from '@/lib/storage';
import {
  backupFileName,
  parseBackup,
  readBackup,
  restoreBackup,
  type BackupPayload,
  type RestoreSummary,
} from '@/lib/backup';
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
import {
  getSyncSnapshot,
  refreshAuthSnapshot,
  signIn,
  signOut,
  signUp,
  subscribeSync,
  syncNow,
  type SyncSnapshot,
} from '@/lib/sync';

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

function formatSyncTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

export default function SettingsScreen() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [ratingCount, setRatingCount] = useState(0);
  const [weightsText, setWeightsText] = useState('');
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [fallbackExport, setFallbackExport] = useState<string | null>(null);
  const [clearConfirm, setClearConfirm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [backupBusy, setBackupBusy] = useState(false);
  const [backupText, setBackupText] = useState('');
  const [pendingRestore, setPendingRestore] = useState<BackupPayload | null>(null);
  const [restoreSummary, setRestoreSummary] = useState<RestoreSummary | null>(null);
  const [syncSnap, setSyncSnap] = useState<SyncSnapshot>(() => getSyncSnapshot());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [syncMsg, setSyncMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [syncBusy, setSyncBusy] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeSync(setSyncSnap);
    void refreshAuthSnapshot().catch(() => undefined);
    return unsubscribe;
  }, []);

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

  /** D26：词源启蒙模式开关 */
  const chooseFoundation = async (on: boolean) => {
    try {
      await setFoundationMode(on);
      await reload();
      setMsg({
        ok: true,
        text: on
          ? `词源启蒙模式已开启：新词只推 ${FOUNDATION_ROOT_IDS.length} 个启蒙根，学完自动进入进阶冲刺`
          : '词源启蒙模式已关闭：新词恢复全量词根队列',
      });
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

  const doClear = async () => {
    try {
      await clearAllData();
      await reload();
      setMsg({ ok: true, text: '学习数据已清空；设置与个性化权重保留' });
    } catch (e) {
      setMsg({ ok: false, text: errorMessage(e) });
    }
  };

  /** 阶段 0：本地完整备份——导出（全量学习数据 JSON） */
  const doExportBackup = async () => {
    try {
      setBackupBusy(true);
      const db = await getDb();
      const payload = await readBackup(db);
      const text = JSON.stringify(payload, null, 2);
      if (typeof document !== 'undefined') {
        const blob = new Blob([text], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = backupFileName();
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setMsg({
          ok: true,
          text: `已导出备份：${payload.reviewCards.length} 张复习卡 · ${payload.events.length} 条答题记录`,
        });
      } else {
        setFallbackExport(text);
        setMsg({ ok: true, text: '当前环境无法下载，备份 JSON 已显示在下方（可手动复制保存）' });
      }
    } catch (e) {
      setMsg({ ok: false, text: errorMessage(e) });
    } finally {
      setBackupBusy(false);
    }
  };

  const doPickBackupFile = () => {
    if (typeof document === 'undefined') return;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = () => {
      const file = input.files?.[0];
      if (!file) return;
      file
        .text()
        .then((text) => setPendingRestore(parseBackup(text)))
        .catch((e) => setMsg({ ok: false, text: errorMessage(e) }));
    };
    input.click();
  };

  const doParseBackupText = () => {
    try {
      setPendingRestore(parseBackup(backupText));
      setBackupText('');
    } catch (e) {
      setMsg({ ok: false, text: errorMessage(e) });
    }
  };

  const doRestoreBackup = async (payload: BackupPayload) => {
    try {
      setBackupBusy(true);
      const db = await getDb();
      const summary = await restoreBackup(db, payload);
      setRestoreSummary(summary);
      await reload();
      setMsg({
        ok: true,
        text: `备份已合并：新增/更新 ${summary.reviewCards} 张复习卡、${summary.events} 条答题记录、${summary.sessions} 个会话`,
      });
    } catch (e) {
      setMsg({ ok: false, text: errorMessage(e) });
    } finally {
      setBackupBusy(false);
    }
  };

  // ── 阶段 1：账号与同步 ──

  const doSignIn = async () => {
    setSyncBusy(true);
    setSyncMsg(null);
    try {
      await signIn(email, password);
      setPassword('');
      const outcome = await syncNow();
      setSyncMsg({
        ok: true,
        text: `已登录并同步：拉取 ${outcome.pulled} 条，推送 ${outcome.pushed} 条`,
      });
      await reload().catch(() => undefined);
    } catch (e) {
      setSyncMsg({ ok: false, text: errorMessage(e) });
    } finally {
      setSyncBusy(false);
    }
  };

  const doSignUp = async () => {
    setSyncBusy(true);
    setSyncMsg(null);
    try {
      const { needsEmailConfirm } = await signUp(email, password);
      if (needsEmailConfirm) {
        setSyncMsg({
          ok: true,
          text: '注册成功：当前项目开启了邮箱确认，请先查收邮件完成验证再登录',
        });
        return;
      }
      setPassword('');
      const outcome = await syncNow();
      setSyncMsg({
        ok: true,
        text: `注册并登录成功，已同步：拉取 ${outcome.pulled} 条，推送 ${outcome.pushed} 条`,
      });
      await reload().catch(() => undefined);
    } catch (e) {
      setSyncMsg({ ok: false, text: errorMessage(e) });
    } finally {
      setSyncBusy(false);
    }
  };

  const doSignOut = async () => {
    setSyncBusy(true);
    setSyncMsg(null);
    try {
      await signOut();
      setSyncMsg({ ok: true, text: '已退出登录；本机数据保留，可继续离线使用' });
    } catch (e) {
      setSyncMsg({ ok: false, text: errorMessage(e) });
    } finally {
      setSyncBusy(false);
    }
  };

  const doSyncNow = async () => {
    setSyncBusy(true);
    setSyncMsg(null);
    try {
      const outcome = await syncNow();
      setSyncMsg({
        ok: true,
        text: `同步完成：拉取 ${outcome.pulled} 条，推送 ${outcome.pushed} 条`,
      });
      await reload().catch(() => undefined);
    } catch (e) {
      setSyncMsg({ ok: false, text: errorMessage(e) });
    } finally {
      setSyncBusy(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
      <View style={styles.hero}>
        <View style={styles.heroIconWrap}>
          <Ionicons name="settings-outline" size={26} color="#FFFFFF" />
        </View>
        <View style={styles.heroTextWrap}>
          <Text style={styles.heroTitle}>设置</Text>
          <Text style={styles.heroHint}>学习节奏、调度参数与数据</Text>
        </View>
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
            <View style={styles.sectionHead}>
              <Ionicons name="speedometer-outline" size={16} color="#2563EB" />
              <Text style={styles.sectionTitle}>目标保持率 r</Text>
            </View>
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

          {/* ── D26：词源启蒙模式 ── */}
          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <Ionicons name="school-outline" size={16} color="#2563EB" />
              <Text style={styles.sectionTitle}>词源启蒙模式</Text>
            </View>
            <Text style={styles.sectionHint}>
              基础薄弱推荐开启：新词只推 {FOUNDATION_ROOT_IDS.length} 个最直观、无复杂音变的高频词根
              （词源启蒙），其余 {260 - FOUNDATION_ROOT_IDS.length} 个根留作进阶冲刺。
              启蒙根全部学完后自动解锁进阶，无需回来关闭。
            </Text>
            <View style={styles.chips}>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: settings.foundationMode }}
                style={({ pressed }) => [
                  styles.chip,
                  settings.foundationMode ? styles.chipSelected : null,
                  pressed ? styles.pressed : null,
                ]}
                onPress={() => void chooseFoundation(true)}
              >
                <Text
                  style={[
                    styles.chipLabel,
                    settings.foundationMode ? styles.chipLabelSelected : null,
                  ]}
                >
                  开启
                </Text>
                <Text
                  style={[
                    styles.chipLoad,
                    settings.foundationMode ? styles.chipLabelSelected : null,
                  ]}
                >
                  只学启蒙根
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: !settings.foundationMode }}
                style={({ pressed }) => [
                  styles.chip,
                  !settings.foundationMode ? styles.chipSelected : null,
                  pressed ? styles.pressed : null,
                ]}
                onPress={() => void chooseFoundation(false)}
              >
                <Text
                  style={[
                    styles.chipLabel,
                    !settings.foundationMode ? styles.chipLabelSelected : null,
                  ]}
                >
                  关闭
                </Text>
                <Text
                  style={[
                    styles.chipLoad,
                    !settings.foundationMode ? styles.chipLabelSelected : null,
                  ]}
                >
                  全量词根
                </Text>
              </Pressable>
            </View>
          </View>

          {/* ── D22 3c-4：调度参数自学习 ── */}
          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <Ionicons name="git-network-outline" size={16} color="#2563EB" />
              <Text style={styles.sectionTitle}>调度参数（自学习）</Text>
            </View>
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
              <View style={styles.sectionHead}>
                <Ionicons name="document-text-outline" size={16} color="#2563EB" />
                <Text style={styles.sectionTitle}>复习日志（复制下方 JSON）</Text>
              </View>
              <Text style={styles.exportText} selectable>
                {fallbackExport}
              </Text>
            </View>
          ) : null}
        </>
      )}

      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <Ionicons name="cloud-outline" size={16} color="#2563EB" />
          <Text style={styles.sectionTitle}>账号与同步</Text>
        </View>
        <Text style={styles.sectionHint}>
          可选：登录后学习进度会在多台设备间自动合并同步（按时间取新，不丢进度）。不登录也能完整使用，数据只存本机。
        </Text>

        {!syncSnap.configured ? (
          <Text style={styles.sectionHint}>同步服务尚未配置，暂不可用。</Text>
        ) : syncSnap.email ? (
          <>
            <Text style={styles.row}>当前账号：{syncSnap.email}</Text>
            <Text style={styles.sectionHint}>
              上次同步：{syncSnap.lastSyncAt ? formatSyncTime(syncSnap.lastSyncAt) : '尚未同步'}
              {syncSnap.lastSummary
                ? ` · 拉取 ${syncSnap.lastSummary.pulled} / 推送 ${syncSnap.lastSummary.pushed}`
                : ''}
            </Text>
            <View style={styles.btnRow}>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.btnPrimary,
                  styles.btnFlex,
                  syncBusy || syncSnap.syncing ? styles.btnDisabled : null,
                  pressed ? styles.pressed : null,
                ]}
                disabled={syncBusy || syncSnap.syncing}
                onPress={() => void doSyncNow()}
              >
                <Text style={styles.btnPrimaryText}>
                  {syncBusy || syncSnap.syncing ? '同步中…' : '立即同步'}
                </Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.btnSecondary,
                  styles.btnFlex,
                  syncBusy ? styles.btnDisabledOutline : null,
                  pressed ? styles.pressed : null,
                ]}
                disabled={syncBusy}
                onPress={() => void doSignOut()}
              >
                <Text style={styles.btnSecondaryText}>退出登录</Text>
              </Pressable>
            </View>
          </>
        ) : (
          <>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              placeholder="邮箱"
              placeholderTextColor="#9CA3AF"
            />
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="密码（至少 6 位）"
              placeholderTextColor="#9CA3AF"
            />
            <View style={styles.btnRow}>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.btnPrimary,
                  styles.btnFlex,
                  !email.trim() || !password || syncBusy ? styles.btnDisabled : null,
                  pressed ? styles.pressed : null,
                ]}
                disabled={!email.trim() || !password || syncBusy}
                onPress={() => void doSignIn()}
              >
                <Text style={styles.btnPrimaryText}>{syncBusy ? '请稍候…' : '登录'}</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.btnSecondary,
                  styles.btnFlex,
                  !email.trim() || !password || syncBusy ? styles.btnDisabledOutline : null,
                  pressed ? styles.pressed : null,
                ]}
                disabled={!email.trim() || !password || syncBusy}
                onPress={() => void doSignUp()}
              >
                <Text style={styles.btnSecondaryText}>注册新账号</Text>
              </Pressable>
            </View>
            <Text style={styles.sectionHint}>
              注册即登录（无需邮箱验证）。首次登录会把本机学习进度合并上传到账号，之后在另一台设备登录同一账号即可拉取。
            </Text>
          </>
        )}

        {syncMsg ? (
          <View style={[styles.msg, syncMsg.ok ? styles.msgOk : styles.msgErr]}>
            <Text style={syncMsg.ok ? styles.msgOkText : styles.msgErrText}>{syncMsg.text}</Text>
          </View>
        ) : null}
        {syncSnap.lastError ? (
          <Text style={styles.syncErrHint}>最近一次自动同步失败：{syncSnap.lastError}</Text>
        ) : null}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <Ionicons name="albums-outline" size={16} color="#2563EB" />
          <Text style={styles.sectionTitle}>数据</Text>
        </View>
        <Text style={styles.row}>
          学习数据默认只存在本机浏览器 / 设备上，不会上传。换设备前可导出备份。
        </Text>
        <View style={styles.btnRow}>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.btnPrimary,
              styles.btnFlex,
              backupBusy ? styles.btnDisabled : null,
              pressed ? styles.pressed : null,
            ]}
            disabled={backupBusy}
            onPress={() => void doExportBackup()}
          >
            <Text style={styles.btnPrimaryText}>导出备份（JSON）</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.btnSecondary,
              styles.btnFlex,
              backupBusy ? styles.btnDisabled : null,
              pressed ? styles.pressed : null,
            ]}
            disabled={backupBusy}
            onPress={doPickBackupFile}
          >
            <Text style={styles.btnSecondaryText}>导入备份（文件）</Text>
          </Pressable>
        </View>
        <TextInput
          style={styles.textarea}
          value={backupText}
          onChangeText={setBackupText}
          multiline
          autoCapitalize="none"
          autoCorrect={false}
          placeholder="或粘贴备份 JSON 内容，再点下方「从粘贴内容恢复」"
          placeholderTextColor="#9CA3AF"
        />
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.btnSecondary,
            !backupText.trim() ? styles.btnDisabledOutline : null,
            pressed ? styles.pressed : null,
          ]}
          disabled={!backupText.trim() || backupBusy}
          onPress={doParseBackupText}
        >
          <Text style={styles.btnSecondaryText}>从粘贴内容恢复</Text>
        </Pressable>
        <Text style={styles.sectionHint}>
          备份导出会包含：复习卡片、答题记录、会话与学习设置；恢复时按「较新的数据优先」合并，不会覆盖较新的进度。
        </Text>
        {restoreSummary ? (
          <Text style={styles.sectionHint}>
            上次恢复：复习卡 {restoreSummary.reviewCards} · 答题记录 {restoreSummary.events} · 会话{' '}
            {restoreSummary.sessions} · 设置 {restoreSummary.meta}
          </Text>
        ) : null}
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.dangerRow, pressed && styles.pressed]}
          onPress={() => setClearConfirm(true)}
        >
          <Text style={styles.dangerText}>清空学习数据</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <Ionicons name="information-circle-outline" size={16} color="#2563EB" />
          <Text style={styles.sectionTitle}>关于</Text>
        </View>
        <Link href="/privacy" asChild>
          <Pressable
            accessibilityRole="link"
            style={({ pressed }) => [styles.linkRow, pressed && styles.pressed]}
          >
            <Text style={styles.linkText}>隐私说明（数据怎么存、怎么用）→</Text>
          </Pressable>
        </Link>
        <Pressable
          accessibilityRole="link"
          style={({ pressed }) => [styles.linkRow, pressed && styles.pressed]}
          onPress={() =>
            void Linking.openURL('https://github.com/WangShuhan0918/rootvocab/issues').catch(
              () => undefined,
            )
          }
        >
          <Text style={styles.linkText}>反馈与建议（GitHub Issues）→</Text>
        </Pressable>
      </View>

      <Link href="/debug" asChild>
        <Pressable style={({ pressed }) => [styles.debugRow, pressed && styles.pressed]}>
          <Text style={styles.debugText}>调试 · 事件表 / 闸门报告 →</Text>
        </Pressable>
      </Link>

      <ConfirmDialog
        visible={clearConfirm}
        title="清空学习数据？"
        message="将删除复习卡片、答题记录和已学词根；设置与个性化权重会保留。此操作不可撤销。"
        confirmLabel="清空"
        onConfirm={() => {
          setClearConfirm(false);
          void doClear();
        }}
        onCancel={() => setClearConfirm(false)}
      />

      <ConfirmDialog
        visible={pendingRestore !== null}
        title="恢复这份备份？"
        message={
          pendingRestore
            ? `包含 ${pendingRestore.reviewCards.length} 张复习卡、${pendingRestore.events.length} 条答题记录、${pendingRestore.sessions.length} 个会话。将与本机数据合并（较新的数据优先），不会删除本机已有进度。`
            : ''
        }
        confirmLabel="恢复"
        onConfirm={() => {
          const payload = pendingRestore;
          setPendingRestore(null);
          if (payload) void doRestoreBackup(payload);
        }}
        onCancel={() => setPendingRestore(null)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 44, gap: 4 },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#D5B665',
    borderRadius: radii.lg,
    padding: 16,
    marginBottom: 14,
    ...shadows.floating,
  },
  heroIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: 'rgba(200, 245, 106, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTextWrap: { flex: 1 },
  heroTitle: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
  heroHint: { marginTop: 2, fontSize: 12, color: '#94A3B8' },
  dangerRow: {
    marginTop: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  dangerText: { fontSize: 13, fontWeight: '700', color: '#B91C1C' },
  planRow: {
    marginTop: 8,
    marginBottom: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D8CDA9',
    backgroundColor: '#F7F1DF',
    paddingVertical: 14,
    paddingHorizontal: 16,
    minHeight: 52,
    justifyContent: 'center',
  },
  planRowText: { fontSize: 14, fontWeight: '800', color: colors.primaryStrong },
  loading: { fontSize: 14, color: '#6B7280', marginTop: 20 },
  section: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginTop: 10,
    gap: 6,
    ...shadows.card,
  },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: 7 },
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
  chipSelected: { borderColor: colors.primary, borderWidth: 2, backgroundColor: colors.primarySoft },
  chipLabel: { fontSize: 13, fontWeight: '700', color: '#374151' },
  chipLoad: { fontSize: 10, color: '#9CA3AF', marginTop: 3 },
  chipLabelSelected: { color: colors.primaryStrong },
  progressWrap: { marginTop: 6, gap: 6 },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: '#E5E7EB', overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4, backgroundColor: colors.coral },
  btnPrimary: {
    backgroundColor: colors.primary,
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
  btnDisabled: { backgroundColor: '#C9BFAA' },
  btnDisabledOutline: { opacity: 0.5 },
  linkRow: {
    marginTop: 4,
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  linkText: { fontSize: 13, fontWeight: '600', color: colors.primaryStrong },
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
  input: {
    marginTop: 6,
    height: 44,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  syncErrHint: { fontSize: 12, color: '#B45309', lineHeight: 17 },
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
