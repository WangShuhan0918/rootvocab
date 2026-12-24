/**
 * 音标 + 读音 chip 行（D29 修订 · 用户 2026-12-24「开始盲测后每个单词后面要加上音标和读音录音」）。
 *
 * 用于 L1 盲测题干：单词下方一行「英 /ipa/ 🔊  美 /ipa/ 🔊」，点 chip 即播该口音读音。
 * 数据来自 WordCard.ipa（schema.ts 冻结字段，us/uk 非空是每词硬闸门）；
 * 读音经 src/lib/speech.speakEnglish——移动端 web 走外放音频流，桌面/原生走系统 TTS。
 * 单词卡缺失（数据边界）时不渲染，不让题干空挂一行。
 */
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speakEnglish } from '@/lib/speech';
import type { WordCard } from '@/types/schema';

export function PhoneticChips({
  surface,
  card,
}: {
  /** 朗读用词形（正常等于 card.surface；缺卡时退回题目 stem） */
  surface: string;
  card: WordCard | undefined;
}) {
  if (!card) return null;
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`英式发音 ${surface}`}
        hitSlop={6}
        onPress={() => void speakEnglish(surface, 'uk')}
        style={({ pressed }) => [styles.chip, pressed ? styles.pressed : null]}
      >
        <Ionicons name="volume-high-outline" size={14} color="#0369A1" />
        <Text style={styles.chipText}> 英 {card.ipa.uk}</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`美式发音 ${surface}`}
        hitSlop={6}
        onPress={() => void speakEnglish(surface, 'us')}
        style={({ pressed }) => [styles.chip, pressed ? styles.pressed : null]}
      >
        <Ionicons name="volume-high-outline" size={14} color="#0369A1" />
        <Text style={styles.chipText}> 美 {card.ipa.us}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    backgroundColor: '#E0F2FE',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipText: { fontSize: 13, fontWeight: '700', color: '#0369A1' },
  pressed: { opacity: 0.7 },
});
