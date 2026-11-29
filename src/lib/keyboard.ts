import { useEffect } from 'react';

export interface HotkeyHandlers {
  onDigit?: (n: number) => void;
  onEnter?: () => void;
  onSpace?: () => void;
  onHint?: () => void;
  onEsc?: () => void;
}

function isTextTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return true;
  return target.isContentEditable;
}

/**
 * Web-only keydown 流（移动端 RN 软键盘不派发 keydown，走触控回退）。
 * 输入框内只放行 Enter/Esc，数字/空格/? 不劫持，避免打断打字。
 */
export function useHotkeys(handlers: HotkeyHandlers, enabled = true): void {
  useEffect(() => {
    if (!enabled || typeof document === 'undefined') return;

    const listener = (e: KeyboardEvent) => {
      const inText = isTextTarget(e.target);

      if (e.key === 'Escape') {
        e.preventDefault();
        handlers.onEsc?.();
        return;
      }

      if (inText) {
        if (e.key === 'Enter') {
          e.preventDefault();
          handlers.onEnter?.();
        }
        return;
      }

      if (e.key >= '1' && e.key <= '9') {
        e.preventDefault();
        handlers.onDigit?.(Number(e.key));
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        handlers.onEnter?.();
        return;
      }
      if (e.key === ' ') {
        e.preventDefault();
        (handlers.onSpace ?? handlers.onEnter)?.();
        return;
      }
      if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
        e.preventDefault();
        handlers.onHint?.();
      }
    };

    document.addEventListener('keydown', listener);
    return () => document.removeEventListener('keydown', listener);
  }, [handlers, enabled]);
}
