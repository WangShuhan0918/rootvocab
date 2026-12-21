/**
 * 动效原语（D28 · 2026-12-21「美观大气的动态交互」）。
 *
 * 动效纪律（frontend-design）：
 *  - 非用户触发的动效克制：一次编排好的瞬间（完成页 hero）胜过散落的效果；
 *  - 其余动效只回答用户的动作：阶段切换（内容淡入）、结果反馈（banner 弹入）、
 *    进度填充（点阵弹跳）——没有纯装饰性的循环动画；
 *  - prefers-reduced-motion：全部原语经 useReducedMotion 统一跳过（直接呈现终态）。
 *
 * 技术选型：RN Animated（useNativeDriver：opacity/transform 合法，web/native 均可，
 * 与 RetrievabilityBar 同纪律）；不用 LayoutAnimation（react-native-web 是 no-op）。
 */
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';

/**
 * RNW 的 useAnimatedProps 会给 Animated 组件强注 collapsable:false（防原生视图折叠）。
 * View 自身会消费该 prop；react-native-svg 会把它原样透传到 DOM <circle>，
 * 触发 react-dom「non-boolean attribute collapsable」dev 告警——中间层剥离。
 */
function CircleNoCollapsable(props: ComponentProps<typeof Circle> & { collapsable?: boolean }) {
  const { collapsable: _dropped, ...rest } = props;
  return <Circle {...rest} />;
}

/** SVG 描边属性不支持 native driver，走 JS 驱动的 AnimatedCircle */
const AnimatedSvgCircle = Animated.createAnimatedComponent(CircleNoCollapsable);

/** 系统减弱动态效果偏好（iOS Reduce Motion / web prefers-reduced-motion 同源） */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled?.()
      .then((v) => {
        if (alive) setReduced(!!v);
      })
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (v) => {
      setReduced(!!v);
    });
    return () => {
      alive = false;
      sub?.remove?.();
    };
  }, []);
  return reduced;
}

interface FadeInProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** 编排延迟（ms）：完成页统计卡 stagger 用 */
  delay?: number;
  /** 持续时间（ms）：阶段切换 180、编排元素 240 */
  duration?: number;
}

/** 挂载时淡入 + 轻微上浮（8px）；调用方用 key={stage} 触发阶段切换动画 */
export function FadeIn({ children, style, delay = 0, duration = 180 }: FadeInProps) {
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  useEffect(() => {
    if (reduced) {
      progress.setValue(1);
      return;
    }
    Animated.timing(progress, {
      toValue: 1,
      duration,
      delay,
      useNativeDriver: true,
    }).start();
  }, [progress, reduced, delay, duration]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [8, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

interface CountUpProps {
  to: number;
  /** 数字滚动时长（ms）：完成页 900，easeOutCubic */
  duration?: number;
  style?: StyleProp<TextStyle>;
}

/** 数字滚动：0 → to（easeOutCubic）；reduced motion 直接呈现终值 */
export function CountUp({ to, duration = 900, style }: CountUpProps) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : 0);
  useEffect(() => {
    if (reduced) {
      setValue(to);
      return;
    }
    const start = Date.now();
    let raf = 0;
    const tick = () => {
      const t = Math.min(1, (Date.now() - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration, reduced]);
  return <Text style={style}>{value}</Text>;
}

/** 结果反馈弹入：scale 0.96→1 + 上浮 6px + 淡入（200ms，一次）；ResultBanner 专用 */
export function usePopIn(reduced: boolean) {
  const progress = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  useEffect(() => {
    if (reduced) {
      progress.setValue(1);
      return;
    }
    Animated.timing(progress, { toValue: 1, duration: 200, useNativeDriver: true }).start();
  }, [progress, reduced]);
  return {
    opacity: progress,
    transform: [
      {
        scale: progress.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }),
      },
      {
        translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [6, 0] }),
      },
    ],
  } as const;
}

interface ProgressRingProps {
  /** 0–100 */
  pct: number;
  size?: number;
  strokeWidth?: number;
  /** 环心数字下的小字标注 */
  label?: string;
}

/** 首页 hero 的今日完成度圆环：开屏一次 800ms 扫描，环心数字滚动（reduced 直接终态） */
export function ProgressRing({ pct, size = 92, strokeWidth = 9, label }: ProgressRingProps) {
  const reduced = useReducedMotion();
  const clamped = Math.min(100, Math.max(0, Math.round(pct)));
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const target = circumference * (1 - clamped / 100);
  const offset = useRef(new Animated.Value(reduced ? target : circumference)).current;

  useEffect(() => {
    if (reduced) {
      offset.setValue(target);
      return;
    }
    Animated.timing(offset, {
      toValue: target,
      duration: 800,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [offset, reduced, target]);

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="rgba(148,163,184,0.28)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedSvgCircle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#60A5FA"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
            <CountUp to={clamped} duration={800} style={{ fontSize: 22, fontWeight: '800', color: '#FFFFFF' }} />
            <Text style={{ fontSize: 12, fontWeight: '700', color: '#93C5FD', marginLeft: 1 }}>%</Text>
          </View>
          {label ? (
            <Text style={{ marginTop: 2, fontSize: 10, fontWeight: '600', color: '#94A3B8' }}>{label}</Text>
          ) : null}
        </View>
      </View>
    </View>
  );
}
