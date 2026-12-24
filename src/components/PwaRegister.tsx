/**
 * PWA 注册（M5）：仅 web、且非 localhost 时注册 /sw.js。
 * localhost 不注册——避免开发态 bundle 被缓存干扰 Metro 热更新。
 */
import { useEffect } from 'react';
import { Platform } from 'react-native';

export function PwaRegister() {
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') return;
    navigator.serviceWorker.register('/sw.js?v=20261224-d31-storage-retry-v1').catch(() => {
      /* 注册失败不阻断使用（无 SW 时退化为普通网页） */
    });
  }, []);
  return null;
}
