/**
 * 隐私说明页（阶段 0）：公开可用底线之一。
 * 纯静态说明 + 返回链接；不做网络请求、不读存储。
 */
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { SCREEN_COLUMN } from '@/components/screen';
import { colors, radii, shadows } from '@/theme';

const SECTIONS: Array<{ title: string; lines: string[] }> = [
  {
    title: '数据存在哪里',
    lines: [
      '学习进度（复习卡片、答题记录、会话、设置）默认只保存在你的设备上：网页版使用浏览器本地存储（OPFS/SQLite），原生 App 使用设备本地 SQLite。',
      'RootVocab 不会主动收集或上传这些学习数据，也没有广告或第三方追踪脚本。',
    ],
  },
  {
    title: '账号与跨设备同步（可选）',
    lines: [
      '如果将来开启账号同步：仅在你主动登录后才上传数据，上传内容为学习进度与设置，用于在多台设备间同步。',
      '不登录也可以完整使用全部功能，数据只在本机。',
      '你可以随时在设置页导出备份；退出登录不会删除本机数据。',
    ],
  },
  {
    title: '使用统计（匿名）',
    lines: [
      '为了改进产品，网页版可能记录匿名的访问与功能使用事件（例如「首次完成训练」「分享点击」），不含姓名、邮箱、学号等任何可识别个人身份的信息。',
      '统计使用随机生成的匿名标识，不跨网站追踪。',
    ],
  },
  {
    title: '不会做的事',
    lines: [
      '不卖数据、不投放广告、不共享给第三方用于营销。',
      '不记录你在其他网站的浏览行为。',
    ],
  },
  {
    title: '第三方服务',
    lines: [
      '发音朗读（可选）会向公开的语音服务请求音频，请求内容只有要朗读的英文单词或句子。',
      '网站托管由 Expo（EAS Hosting）提供，可能按托管方的常规日志记录访问 IP 与时间，用于安全与可用性。',
    ],
  },
  {
    title: '你的控制权',
    lines: [
      '设置页「清空学习数据」可一键删除本机的学习进度。',
      '设置页「导出备份」可随时把你的全部学习数据带走。',
      '如对隐私有疑问，可通过 GitHub Issues 联系维护者。',
    ],
  },
];

export default function PrivacyScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
      <View style={styles.hero}>
        <View style={styles.heroIconWrap}>
          <Ionicons name="shield-checkmark-outline" size={24} color="#FFFFFF" />
        </View>
        <View style={styles.heroTextWrap}>
          <Text style={styles.heroTitle}>隐私说明</Text>
          <Text style={styles.heroHint}>RootVocab 怎么存数据、怎么用数据</Text>
        </View>
      </View>

      {SECTIONS.map((s) => (
        <View key={s.title} style={styles.section}>
          <Text style={styles.sectionTitle}>{s.title}</Text>
          {s.lines.map((line) => (
            <Text key={line} style={styles.line}>
              · {line}
            </Text>
          ))}
        </View>
      ))}

      <Text style={styles.footer}>
        最后更新：2026-12-26。如条款变化，会在本页更新并修改此日期。
      </Text>

      <Link href="/" asChild>
        <Pressable accessibilityRole="button" style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
          <Text style={styles.backText}>← 返回首页</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 44, gap: 10 },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#D5B665',
    borderRadius: radii.lg,
    padding: 16,
    marginBottom: 4,
    ...shadows.floating,
  },
  heroIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTextWrap: { flex: 1 },
  heroTitle: { fontSize: 20, fontWeight: '800', color: '#FFFFFF' },
  heroHint: { marginTop: 2, fontSize: 12, color: '#FFF7E0' },
  section: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6,
    ...shadows.card,
  },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#111827' },
  line: { fontSize: 13, color: '#374151', lineHeight: 20 },
  footer: { fontSize: 11, color: colors.muted, marginTop: 6, lineHeight: 16 },
  back: {
    marginTop: 10,
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
  },
  backText: { fontSize: 13, fontWeight: '700', color: colors.primaryStrong },
  pressed: { opacity: 0.7 },
});
