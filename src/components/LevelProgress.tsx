import { StyleSheet, Text, View } from 'react-native';
import type { SessionState } from '@/lib/session';
import { colors } from '@/theme';

const PHASE_LABEL: Record<SessionState['phase'], string> = {
  l1: 'L1 盲测',
  l2: 'L2 语境',
  l3: 'L3 强化',
  summary: '完成',
};

interface Props {
  phase: SessionState['phase'];
  level: 1 | 2 | 3;
  current: number;
  total: number;
}

export function LevelProgress({ phase, level, current, total }: Props) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  return (
    <View>
      <View style={styles.row}>
        <Text style={styles.label}>{PHASE_LABEL[phase]}</Text>
        <Text style={styles.count}>
          {current}/{total}
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct}%` }]} />
      </View>
      <Text style={styles.level}>Level {level}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 13, fontWeight: '700', color: '#374151' },
  count: { fontSize: 12, color: '#6B7280' },
  track: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginTop: 6,
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
  level: { marginTop: 4, fontSize: 11, color: '#9CA3AF' },
});
