/**
 * PWA 安装探测（阶段 0，仅 web 生效）。
 *
 * - Chrome/Edge/Android 的 beforeinstallprompt 可能在页面加载早期就触发，
 *   所以监听挂在模块顶层（由 PwaRegister import 触发），组件只订阅结果。
 * - iOS Safari 没有该事件，只能给「分享→添加到主屏幕」文字引导。
 */

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

function notify(): void {
  listeners.forEach((l) => {
    try {
      l();
    } catch {
      /* 单个订阅者失败不影响其他 */
    }
  });
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    notify();
  });
}

export function isStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const mm =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return Boolean(mm || nav.standalone);
}

export function isIosSafari(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/i.test(ua);
  const otherBrowser = /CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/i.test(ua);
  return ios && !otherBrowser;
}

export function getInstallPrompt(): BeforeInstallPromptEvent | null {
  return deferredPrompt;
}

export function subscribeInstallPrompt(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

/** 触发浏览器原生安装弹窗；返回用户选择结果（不可用返回 unavailable） */
export async function promptInstall(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
  if (!deferredPrompt) return 'unavailable';
  const ev = deferredPrompt;
  await ev.prompt();
  try {
    const choice = await ev.userChoice;
    if (choice.outcome === 'accepted') deferredPrompt = null;
    return choice.outcome;
  } catch {
    return 'unavailable';
  }
}
