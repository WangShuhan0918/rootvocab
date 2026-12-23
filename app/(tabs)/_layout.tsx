/**
 * 移动端 App 形态（M5 · 2026-12-08）：底部 4 tab 导航。
 *
 * tab 目标 = 4 个主界面（首页 / 复习 / 词库 / 设置）；
 * 训练（quiz）、总结、词根详情、单词详情、调试仍走根 Stack，深链不受影响。
 * 设计稿见 docs/design/mobile-app/（tab 文案与图标一一对应）。
 * expo-router 58 的 tabBar 回调为 { state, descriptors, emitter, navigateToTab, insets }。
 */
import type { ComponentProps, ReactNode } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, shadows } from '@/theme';

/** tabBar 回调参数类型：从 Tabs 组件 props 反推（expo-router 未根导出 BottomTabBarProps） */
type TabBarProps = Exclude<
  ComponentProps<typeof Tabs>['tabBar'],
  undefined
> extends (props: infer P) => ReactNode
  ? P
  : never;

const TAB_META: Record<
  string,
  { label: string; icon: keyof typeof Ionicons.glyphMap; iconActive: keyof typeof Ionicons.glyphMap }
> = {
  index: { label: '首页', icon: 'home-outline', iconActive: 'home' },
  review: { label: '复习', icon: 'repeat-outline', iconActive: 'repeat' },
  roots: { label: '词库', icon: 'library-outline', iconActive: 'library' },
  settings: { label: '设置', icon: 'settings-outline', iconActive: 'settings' },
};

function AppTabBar({ state, navigateToTab, insets }: TabBarProps) {
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {state.routes.map((route, index) => {
        const meta = TAB_META[route.name] ?? {
          label: route.name,
          icon: 'ellipse-outline' as const,
          iconActive: 'ellipse' as const,
        };
        const focused = state.index === index;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={meta.label}
            onPress={() => {
              if (!focused) navigateToTab(route.key);
            }}
            style={({ pressed }) => [
              styles.tab,
              focused ? styles.tabActive : null,
              pressed ? styles.tabPressed : null,
            ]}
          >
            <Ionicons
              name={focused ? meta.iconActive : meta.icon}
              size={20}
              color={focused ? colors.ink : '#988E82'}
            />
            <Text style={[styles.label, focused ? styles.labelOn : null]}>{meta.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <AppTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: '首页' }} />
      <Tabs.Screen name="review" options={{ title: '复习' }} />
      <Tabs.Screen name="roots" options={{ title: '词库' }} />
      <Tabs.Screen name="settings" options={{ title: '设置' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginHorizontal: 12,
    marginBottom: 8,
    borderRadius: radii.xl,
    paddingHorizontal: 6,
    paddingTop: 6,
    ...shadows.floating,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    minHeight: 48,
    marginHorizontal: 2,
    borderRadius: 18,
  },
  tabActive: { backgroundColor: colors.lime },
  tabPressed: { opacity: 0.82 },
  label: { fontSize: 11, fontWeight: '700', color: '#988E82' },
  labelOn: { color: colors.ink },
});
