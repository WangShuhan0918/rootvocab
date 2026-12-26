import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { GlobalErrorOverlay } from '@/components/GlobalErrorOverlay';
import { PwaRegister } from '@/components/PwaRegister';
import { SyncScheduler } from '@/components/SyncScheduler';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <GlobalErrorOverlay />
      <PwaRegister />
      <SyncScheduler />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="word/[id]" options={{ title: '词条详情', headerBackTitle: '返回' }} />
        <Stack.Screen name="root/[id]" options={{ title: '词根记忆', headerBackTitle: '返回' }} />
        <Stack.Screen name="quiz/[rootId]" options={{ title: '答题', headerShown: false }} />
        <Stack.Screen name="summary" options={{ title: '训练总结', headerBackTitle: '返回' }} />
        <Stack.Screen name="plan" options={{ title: '学习计划', headerShown: false }} />
        <Stack.Screen name="new-words" options={{ title: '今日新词', headerShown: false }} />
        <Stack.Screen name="debug" options={{ title: '调试', headerBackTitle: '返回' }} />
        <Stack.Screen name="privacy" options={{ title: '隐私说明', headerBackTitle: '返回' }} />
      </Stack>
    </>
  );
}

/** 路由级错误边界：数据错误与运行时崩溃统一落这里 */
export function ErrorBoundary({ error, retry }: { error: Error; retry: () => void }) {
  return (
    <View style={styles.errorWrap}>
      <Text style={styles.errorTitle}>页面出错了</Text>
      <Text style={styles.errorMessage}>{error.message}</Text>
      <Pressable style={styles.retryBtn} onPress={retry}>
        <Text style={styles.retryText}>重试</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  errorWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 14 },
  errorTitle: { fontSize: 20, fontWeight: '800', color: '#B91C1C' },
  errorMessage: { fontSize: 13, color: '#7F1D1D', lineHeight: 20, textAlign: 'center' },
  retryBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  retryText: { color: '#FFFFFF', fontWeight: '700' },
});
