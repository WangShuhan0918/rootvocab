/**
 * 全局错误浮层（M5 · PWA 诊断）。
 * web 上捕获 window error / unhandledrejection / 脚本资源加载失败，
 * 直接在页面顶部以红框文字显示——真机无 Web Inspector 时靠截图即可定位。
 * native 不渲染。
 */
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

export function GlobalErrorOverlay() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const win = window;

    // JS 运行时错误 + Promise 未捕获拒绝
    const onError = (e: ErrorEvent) => {
      // 资源错误（如 <script> 拉不下来）以 target 形式冒泡到 window
      const target = e.target as HTMLElement | null;
      if (target && target.tagName === 'SCRIPT') {
        const src = (target as HTMLScriptElement).src || '(inline)';
        setMsg(`脚本加载失败：${src}`);
        return;
      }
      if (e.message === 'Script error.' && !e.filename) {
        // eval 动态代码块失败的通用签名（多为 SW 缓存切换竞态），无更多细节可展示
        setMsg('页面加载时发生一次性脚本错误（多为缓存更新竞态）。内容正常即可关闭；刷新后仍反复出现再截图。');
        return;
      }
      if (e.message) setMsg(`JS 错误：${e.message}\n${e.filename ?? ''}:${e.lineno ?? ''}`);
    };
    const onRejection = (e: PromiseRejectionEvent) => {
      const r = e.reason;
      setMsg(`Promise 未捕获：${r instanceof Error ? `${r.name}: ${r.message}` : String(r)}`);
    };

    win.addEventListener('error', onError);
    win.addEventListener('error', onError, true); // 捕获阶段抓资源加载失败
    win.addEventListener('unhandledrejection', onRejection);
    return () => {
      win.removeEventListener('error', onError);
      win.removeEventListener('error', onError, true);
      win.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  if (!msg) return null;
  return (
    <View style={styles.box} accessibilityRole="alert">
      <Text style={styles.title}>⚠ 运行时错误（请截图）</Text>
      <Text style={styles.msg} selectable>
        {msg}
      </Text>
      <Text style={styles.close} onPress={() => setMsg(null)}>
        关闭
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    top: 48,
    left: 10,
    right: 10,
    zIndex: 99999,
    backgroundColor: '#FEF2F2',
    borderWidth: 1.5,
    borderColor: '#DC2626',
    borderRadius: 12,
    padding: 12,
  },
  title: { color: '#991B1B', fontSize: 13, fontWeight: '800', marginBottom: 6 },
  msg: { color: '#7F1D1D', fontSize: 11.5, lineHeight: 16, fontFamily: 'monospace' },
  close: { marginTop: 8, color: '#DC2626', fontSize: 12, fontWeight: '700', alignSelf: 'flex-end' },
});
