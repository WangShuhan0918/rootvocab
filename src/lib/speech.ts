/**
 * 发音工具（D26 从 app/word/[id].tsx 提取复用）。
 *
 * 系统默认 voice 不可控：本机 en-US 默认会挑中 Fred/Ralph 这类机械男声（听感「被扼住喉咙」）。
 * 按已知高质量 voice 名称优先级钉一个；web 传 voiceURI，iOS 传 identifier，同一字段。
 */
import * as Speech from 'expo-speech';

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

/** 首次发音前钉 voice（幂等；TTS 不可用时静默降级为默认 voice） */
async function ensureVoices(): Promise<{ uk?: string; us?: string }> {
  if (pinned) return pinned;
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    pinned = {
      uk: pickBestVoice(voices, 'en-GB'),
      us: pickBestVoice(voices, 'en-US'),
    };
  } catch {
    pinned = {};
  }
  return pinned;
}

/** 朗读英文文本；accent = 'uk' | 'us'（缺省 us）。重复调用会先停止上一次朗读 */
export async function speakEnglish(text: string, accent: 'uk' | 'us' = 'us'): Promise<void> {
  if (!text) return;
  const voices = await ensureVoices();
  void Speech.stop();
  Speech.speak(text, {
    language: accent === 'uk' ? 'en-GB' : 'en-US',
    voice: accent === 'uk' ? voices.uk : voices.us,
  });
}
