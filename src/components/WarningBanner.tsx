import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { ValidationError } from '@/types/schema';

interface Props {
  warnings: ValidationError[];
  onPress?: () => void;
}

export function WarningBanner({ warnings, onPress }: Props) {
  if (warnings.length === 0) return null;
  const body = (
    <View style={styles.banner}>
      <Text style={styles.title}>数据警告 {warnings.length}</Text>
      <Text style={styles.preview} numberOfLines={2}>
        {warnings[0].message}
        {warnings.length > 1 ? `；另有 ${warnings.length - 1} 条` : ''}
      </Text>
    </View>
  );
  if (!onPress) return body;
  return <Pressable onPress={onPress}>{body}</Pressable>;
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FCD34D',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  title: { fontSize: 13, fontWeight: '700', color: '#92400E' },
  preview: { marginTop: 4, fontSize: 12, color: '#78350F', lineHeight: 17 },
});
