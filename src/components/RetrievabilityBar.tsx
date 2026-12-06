/**
 * R(t) 衰减条（D22 3c-3，用户裁定「做」）——把遗忘曲线变成看得见的一根条。
 *
 * 两种用法（review.tsx）：
 *  - **答题前**：`value=当前 R, from=1` → 从上次复习瞬间的峰值 100% 平滑衰减到当前值，
 *    「距上次复习 X，你已经忘了这么多」；
 *  - **答对反馈**：`value=1, from=当前 R, tone=success` → 本次成功回忆把强度拉回峰值。
 *
 * 红线：纯教学可视化——动画**不写 FSRS 状态**，排期永远以 finalize 的 applyRating 为准。
 * RN Animated（width 不走 native driver，web/native 均可）；纯展示组件，由 E2E 视觉核验。
 */
import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

interface Props {
  /** 动画终值：当前回忆概率 0..1（或回升目标 1） */
  value: number;
  /** 动画起点，默认 1 = 上次复习瞬间的强度峰值 */
  from?: number;
  durationMs?: number;
  caption?: string;
  tone?: 'default' | 'success' | 'alert';
}

export function RetrievabilityBar({
  value,
  from = 1,
  durationMs = 750,
  caption,
  tone = 'default',
}: Props) {
  const width = useRef(new Animated.Value(clamp(from))).current;

  useEffect(() => {
    width.setValue(clamp(from));
    Animated.timing(width, {
      toValue: clamp(value),
      duration: durationMs,
      useNativeDriver: false, // width 无法用 native driver
    }).start();
  }, [from, value, durationMs, width]);

  const pct = width.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.wrap}>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            { width: pct },
            tone === 'success' ? styles.fillSuccess : null,
            tone === 'alert' ? styles.fillAlert : null,
          ]}
        />
      </View>
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
    </View>
  );
}

function clamp(x: number): number {
  if (!Number.isFinite(x)) return 0;
  return Math.max(0, Math.min(1, x));
}

const styles = StyleSheet.create({
  wrap: { marginTop: 10, marginBottom: 4 },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },
  fill: { height: 8, borderRadius: 4, backgroundColor: '#2563EB' },
  fillSuccess: { backgroundColor: '#16A34A' },
  fillAlert: { backgroundColor: '#DC2626' },
  caption: { marginTop: 5, fontSize: 11, color: '#6B7280' },
});
