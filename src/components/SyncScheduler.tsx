/**
 * 阶段 1：自动同步触发器——挂载在根布局。
 * 启动 + 页面重新可见（web visibilitychange / 原生 AppState active）时静默尝试同步。
 * 未登录或未配置时零网络请求；失败静默（离线仍全功能）。
 */
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';

import { maybeAutoSync, refreshAuthSnapshot } from '@/lib/sync';

export function SyncScheduler() {
  useEffect(() => {
    void refreshAuthSnapshot().catch(() => undefined);
    void maybeAutoSync();

    if (Platform.OS === 'web') {
      if (typeof document === 'undefined') return;
      const onVisibility = () => {
        if (document.visibilityState === 'visible') void maybeAutoSync();
      };
      document.addEventListener('visibilitychange', onVisibility);
      return () => document.removeEventListener('visibilitychange', onVisibility);
    }

    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') void maybeAutoSync();
    });
    return () => sub.remove();
  }, []);

  return null;
}
