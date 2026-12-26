/**
 * 安装引导卡片（阶段 0）：把 PWA 装到主屏幕。
 * 仅 web、未安装（非 standalone）、未被关闭时显示。
 * - Android/Chrome：捕获到 beforeinstallprompt → 显示「安装到主屏幕」按钮（原生弹窗）
 * - iOS Safari：显示「分享→添加到主屏幕」图文提示
 */
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radii, shadows } from '@/theme';
import {
  getInstallPrompt,
  isIosSafari,
  isStandalone,
  promptInstall,
  subscribeInstallPrompt,
} from '@/lib/install';

const DISMISS_KEY = 'rootvocab.installHint.v1';

function readDismissed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(DISMISS_KEY) === '1';
  } catch {
    return false;
  }
}

function writeDismissed(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DISMISS_KEY, '1');
  } catch {
    /* 隐私模式写不进 localStorage：本次关闭即可 */
  }
}

type Kind = 'prompt' | 'ios' | null;

function detectKind(): Kind {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  if (isStandalone()) return null;
  if (getInstallPrompt()) return 'prompt';
  if (isIosSafari()) return 'ios';
  return null;
}

export function InstallHint() {
  const [kind, setKind] = useState<Kind>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (readDismissed()) return;
    const refresh = () => setKind(detectKind());
    refresh();
    return subscribeInstallPrompt(refresh);
  }, []);

  if (!kind) return null;

  const dismiss = () => {
    writeDismissed();
    setKind(null);
  };

  const install = async () => {
    const outcome = await promptInstall();
    if (outcome !== 'unavailable') dismiss();
  };

  return (
    <View style={styles.card} accessibilityRole="summary">
      <View style={styles.iconWrap}>
        <Ionicons name="phone-portrait-outline" size={18} color="#FFFFFF" />
      </View>
      <View style={styles.body}>
        <Text style={styles.title}>装到主屏幕，打开更方便</Text>
        {kind === 'ios' ? (
          <Text style={styles.hint}>
            点浏览器底部「分享」按钮 →「添加到主屏幕」。装好后像 App 一样一键打开，断网也能学。
          </Text>
        ) : (
          <Text style={styles.hint}>像 App 一样一键打开，支持离线学习。</Text>
        )}
        {kind === 'prompt' ? (
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
            onPress={() => void install()}
          >
            <Text style={styles.btnText}>安装到主屏幕</Text>
          </Pressable>
        ) : null}
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="关闭安装提示"
        hitSlop={10}
        style={({ pressed }) => [styles.close, pressed && styles.pressed]}
        onPress={dismiss}
      >
        <Ionicons name="close" size={18} color={colors.muted} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 10,
    marginBottom: 2,
    padding: 12,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: '#D8CDA9',
    backgroundColor: '#F7F1DF',
    ...shadows.card,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1, gap: 4 },
  title: { fontSize: 14, fontWeight: '800', color: colors.primaryStrong },
  hint: { fontSize: 12, color: '#6B5E3C', lineHeight: 18 },
  btn: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: colors.primary,
  },
  btnText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  close: { padding: 2 },
  pressed: { opacity: 0.7 },
});
