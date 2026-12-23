/**
 * 答题结果横幅（D27 提取共享组件：review.tsx 内联版 + quiz/[rootId].tsx 文本版合并）。
 * 逐级标签区分蒙对/部分正确：与 grading.gradeQuestion 的 grade 语义一一对应。
 * D28：结果反馈弹入动效（scale 0.96→1 + 上浮 + 淡入，200ms 一次；reduced motion 直达终态）。
 */
import { Ionicons } from '@expo/vector-icons';
import { Animated, StyleSheet, Text } from 'react-native';

import { usePopIn, useReducedMotion } from './motion';
import { colors } from '@/theme';

export function ResultBanner({ correct, grade }: { correct: boolean; grade: number }) {
  const reduced = useReducedMotion();
  const popStyle = usePopIn(reduced);
  const label =
    grade === 1
      ? '正确'
      : grade === 0.5
        ? '快速作答'
        : grade === 0.25
          ? '部分正确'
          : '错误';
  return (
    <Animated.View
      style={[
        styles.feedbackBanner,
        correct ? styles.feedbackBannerOk : styles.feedbackBannerBad,
        popStyle,
      ]}
    >
      <Ionicons
        name={correct ? 'checkmark-circle' : 'close-circle'}
        size={20}
        color={correct ? '#695527' : '#A85D4C'}
      />
      <Text style={[styles.feedbackBannerText, { color: correct ? '#695527' : '#A85D4C' }]}>
        {label} · {grade} 分
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 4,
  },
  feedbackBannerOk: { backgroundColor: '#F7F1DF', borderColor: '#D8CDA9' },
  feedbackBannerBad: { backgroundColor: colors.destructiveSoft, borderColor: '#E8B8B2' },
  feedbackBannerText: { fontSize: 16, fontWeight: '800' },
});
