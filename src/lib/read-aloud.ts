/**
 * 移动端 web 外放朗读的纯函数（D29 修订 · 用户 2026-12-24「不连蓝牙耳机，在移动端点击
 * 朗读例句无声音，要求修改为可以外放的形式」）。
 *
 * 根因（两条独立机制都会造成「只有插着蓝牙耳机才有声」）：
 * 1. Expo 官方文档：iOS 真机上 expo-speech 在静音模式下不发声（expo/expo#8235，
 *    2020→2025 多人复现）；网页态 speechSynthesis 在 iOS Safari 同样受静音键/
 *    音频路由影响。手机日常开静音 + 不插耳机 = 无声；插上蓝牙耳机 = 有声。
 * 2. 部分移动端环境 speechSynthesis voices 列表迟迟不加载，钉 voice 的 await 永不返回。
 *
 * 外放 = 真实音频流经媒体通道播放（HTMLMediaElement），与静音键无关、走扬声器。
 * 端点为免费无 key 的第三方服务（可靠性无保障），任何一步失败都回退系统 TTS。
 * 词典 API 音频方案落地后（PLAN.md §3）应整体替换为本文件的端点。
 *
 * 本文件只放纯函数（URL 组装 / UA 判定 / 长度上限），供单测直接 import；
 * 播放与 TTS 回退的副作用都在 src/lib/speech.ts。
 */

/** 端点 A：CORS 开放的免费 TTS 代理（fetch → blob → 播放；COEP/ORB 下也能工作）。
 * 仅支持 lang=en（en-GB/en-US 均 500），外放统一美音，英音由端点 B 兜底。 */
export const READ_ALOUD_PROXY_ENDPOINT = 'https://tts-api.netlify.app/?text=';

/** 端点 B：Google Translate TTS 直连（no-cors 媒体请求；Safari 无 ORB 可直接播，
 * Chrome 会被 ERR_BLOCKED_BY_ORB 拦截 → 由调用方回退 TTS）。保留它是为外放通道提供
 * 英音（tl=en-GB）与端点 A 宕机时的兜底。 */
export const READ_ALOUD_DIRECT_ENDPOINT =
  'https://translate.google.com/translate_tts';

/** 文本上限：端点 B 约 200 字符处静默截断；全库最长例句/题干实测 136 字符，余量充足 */
export const READ_ALOUD_MAX_CHARS = 190;

/** 移动端 web 判定：仅手机 UA 走外放通道（桌面 web 维持钉选音色 TTS） */
export function isMobileWebUserAgent(userAgent: string): boolean {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(userAgent);
}

/** 端点 B 直连 URL（纯函数，可单测） */
export function buildReadAloudUrl(text: string, accent: 'uk' | 'us'): string {
  const tl = accent === 'uk' ? 'en-GB' : 'en-US';
  return `${READ_ALOUD_DIRECT_ENDPOINT}?ie=UTF-8&q=${encodeURIComponent(text)}&tl=${tl}&client=tw-ob`;
}

/** 端点 A 代理 URL（纯函数，可单测） */
export function buildReadAloudProxyUrl(text: string): string {
  return `${READ_ALOUD_PROXY_ENDPOINT}${encodeURIComponent(text)}&lang=en`;
}
