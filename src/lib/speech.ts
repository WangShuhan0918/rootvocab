/**
 * 发音工具（D26 从 app/word/[id].tsx 提取复用）。
 *
 * 系统默认 voice 不可控：本机 en-US 默认会挑中 Fred/Ralph 这类机械男声（听感「被扼住喉咙」）。
 * 按已知高质量 voice 名称优先级钉一个；web 传 voiceURI，iOS 传 identifier，同一字段。
 *
 * D29 修订（用户 2026-12-24「不连蓝牙耳机，在移动端点击朗读例句无声音，要求修改为
 * 可以外放的形式」）：移动端 web（PWA 形态）不再以 speechSynthesis 为主通道——
 * iOS 上 TTS/ speechSynthesis 会被静音键与音频路由静默（Expo 官方文档与 expo#8235：
 * 「iOS 真机上 expo-speech 在静音模式下不发声」；本仓库 MVP.md 也记录了「iOS 静音键
 * 开启时可能无声」），典型症状就是「插着蓝牙耳机有声、拔掉外放无声」。
 * 移动端 web 改走真实音频流（媒体通道 → 扬声器，与静音键无关）：
 *   ① CORS 开放的免费代理端点（fetch → blob → 播放，COEP/ORB 下也可用）；
 *   ② Google 直连端点（Safari 无 ORB 可直接媒体播放）；
 *   ③ 都失败/超长文本 → 回退系统 TTS。
 * 桌面 web 与原生端维持原 TTS 路径（音色钉选 + 离线可用），行为零变化。
 *
 * 顺带修两个 web TTS 老问题（仅影响回退路径与桌面端稳定性）：
 * - getVoices() 首次为空时可能永不触发 voiceschanged（Safari/Chrome 均有报告），
 *   钉 voice 的 await 可能永久挂起 → 加时上限，超时按默认 voice 发；
 * - 连续点朗读时旧请求的语音可能盖住新请求 → 请求序号只认最新（stop 也递增）。
 */
import { Platform } from 'react-native';
import * as Speech from 'expo-speech';

import {
  buildReadAloudProxyUrl,
  buildReadAloudUrl,
  isMobileWebUserAgent,
  READ_ALOUD_MAX_CHARS,
} from './read-aloud';

const VOICE_NAME_PRIORITY: Record<string, string[]> = {
  'en-US': [
    'Google US English',
    'Microsoft Aria',
    'Microsoft Jenny',
    'Microsoft Guy',
    'Alex',
    'Samantha',
    'Victoria',
    'Vicki',
  ],
  'en-GB': [
    'Google UK English Male',
    'Google UK English Female',
    'Daniel',
    'Serena',
    'Kate',
    'Moira',
  ],
};

// macOS 玩具/机械音：优先级全落空时也不退回这些
const AVOID_VOICE_NAMES = new Set([
  'albert',
  'bahh',
  'bad news',
  'bells',
  'boing',
  'bubbles',
  'cellos',
  'fred',
  'good news',
  'jester',
  'junior',
  'organ',
  'ralph',
  'superstar',
  'trinoids',
  'whisper',
  'wobble',
  'zarvox',
]);

// ───────────────────────── 移动端外放通道（D29） ─────────────────────────

/** 正在播放的外放音频（模块级单例：新朗读先停旧的） */
let mediaAudio: HTMLAudioElement | null = null;
let mediaObjectUrl: string | null = null;
/** 朗读请求序号：只认最新一次（旧请求的回掉一律丢弃，防「旧词盖新词」） */
let readAloudSeq = 0;

function isWeb(): boolean {
  return Platform.OS === 'web' && typeof window !== 'undefined';
}

function interruptMedia(): void {
  if (mediaAudio) {
    mediaAudio.pause();
    mediaAudio = null;
  }
  if (mediaObjectUrl) {
    URL.revokeObjectURL(mediaObjectUrl);
    mediaObjectUrl = null;
  }
}

/** 起一个媒体元素并尝试播放；成功返回 true。调用前必须已递增序号并停掉旧播放 */
async function playSrc(src: string): Promise<boolean> {
  if (!isWeb()) return false;
  const audio = new Audio();
  audio.preload = 'auto';
  audio.src = src;
  mediaAudio = audio;
  try {
    await audio.play();
    return true;
  } catch {
    if (mediaAudio === audio) mediaAudio = null;
    return false;
  }
}

/**
 * 移动端 web：尝试用真实音频流外放朗读，返回是否成功接管。
 * 端点全失败/超长文本/非移动端 → false，调用方回退系统 TTS。
 */
async function playReadAloud(text: string, accent: 'uk' | 'us'): Promise<boolean> {
  if (!isWeb()) return false;
  if (!isMobileWebUserAgent(navigator.userAgent)) return false;
  if (text.length > READ_ALOUD_MAX_CHARS) return false;

  const seq = ++readAloudSeq;
  interruptMedia();
  void Speech.stop();

  // ① CORS 代理：fetch 可读响应体 → blob URL → 播放；COEP/ORB 环境下唯一可靠通道
  try {
    const res = await fetch(buildReadAloudProxyUrl(text), { mode: 'cors' });
    if (seq !== readAloudSeq) return false; // 期间有更新的朗读请求，放弃
    if (!res.ok) throw new Error(`proxy ${res.status}`);
    const blob = await res.blob();
    if (!blob.type.startsWith('audio') || blob.size === 0) throw new Error('not audio');
    const url = URL.createObjectURL(blob);
    if (mediaObjectUrl) URL.revokeObjectURL(mediaObjectUrl);
    mediaObjectUrl = url;
    if (seq !== readAloudSeq) return false;
    return await playSrc(url);
  } catch {
    /* 代理不可达/被限流 → 试直连 */
  }
  if (seq !== readAloudSeq) return false;

  // ② Google 直连：no-cors 媒体请求；Safari 无 ORB 可播，Chrome 会被拦 → 再回退 TTS
  return playSrc(buildReadAloudUrl(text, accent));
}

function pickBestVoice(voices: Speech.Voice[], lang: string): string | undefined {
  const byLang = voices.filter((v) => v.language.toLowerCase().startsWith(lang.toLowerCase()));
  if (byLang.length === 0) return undefined;

  const usable = byLang.filter((v) => !AVOID_VOICE_NAMES.has(v.name.toLowerCase()));
  const pool = usable.length > 0 ? usable : byLang;

  for (const preferred of VOICE_NAME_PRIORITY[lang] ?? []) {
    const hits = pool.filter((v) => v.name.toLowerCase().includes(preferred.toLowerCase()));
    if (hits.length > 0) {
      const enhanced = hits.find((v) => v.quality === Speech.VoiceQuality.Enhanced);
      return (enhanced ?? hits[0]).identifier;
    }
  }

  const enhanced = pool.find((v) => v.quality === Speech.VoiceQuality.Enhanced);
  return (enhanced ?? pool[0]).identifier;
}

let pinned: { uk?: string; us?: string } | null = null;

/** voices 列表加载的上限：部分环境永不触发 voiceschanged，不能永久挂起 */
const VOICES_WAIT_MS = 800;

/** 首次发音前钉 voice（幂等；TTS 不可用/列表超时 → 静默降级为默认 voice） */
async function ensureVoices(): Promise<{ uk?: string; us?: string }> {
  if (pinned) return pinned;
  try {
    const voices = await Promise.race([
      Speech.getAvailableVoicesAsync(),
      new Promise<Speech.Voice[]>((resolve) => setTimeout(() => resolve([]), VOICES_WAIT_MS)),
    ]);
    pinned = {
      uk: pickBestVoice(voices, 'en-GB'),
      us: pickBestVoice(voices, 'en-US'),
    };
  } catch {
    pinned = {};
  }
  return pinned;
}

/** 系统 TTS 朗读（桌面 web / 原生 / 外放失败回退）。重复调用会先停止上一次朗读 */
async function speakWithSystemTts(text: string, accent: 'uk' | 'us'): Promise<void> {
  const seq = ++readAloudSeq;
  const voices = await ensureVoices();
  if (seq !== readAloudSeq) return; // 期间有更新的朗读请求，丢弃本次
  interruptMedia();
  void Speech.stop();
  Speech.speak(text, {
    language: accent === 'uk' ? 'en-GB' : 'en-US',
    voice: accent === 'uk' ? voices.uk : voices.us,
  });
}

/** 朗读英文文本；accent = 'uk' | 'us'（缺省 us）。重复调用会先停止上一次朗读 */
export async function speakEnglish(text: string, accent: 'uk' | 'us' = 'us'): Promise<void> {
  if (!text) return;
  // 移动端 web 优先走外放音频流（绕开 TTS 的静音键/蓝牙路由问题）
  if (await playReadAloud(text, accent)) return;
  await speakWithSystemTts(text, accent);
}
