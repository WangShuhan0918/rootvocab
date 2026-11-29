import { StyleSheet, Text, View } from 'react-native';
import { isDecompositionTrusted, type WordCard } from '@/types/schema';

interface Props {
  card: WordCard;
}

const TYPE_COLORS: Record<string, { bg: string; fg: string }> = {
  prefix: { bg: '#E0F2FE', fg: '#0369A1' },
  root: { bg: '#DCFCE7', fg: '#15803D' },
  suffix: { bg: '#F3E8FF', fg: '#7E22CE' },
};

export function DecompositionChips({ card }: Props) {
  const trusted = isDecompositionTrusted(card);

  if (!trusted) {
    return (
      <View style={styles.degraded}>
        <Text style={styles.degradedTitle}>拆解暂不展示</Text>
        <Text style={styles.degradedText}>
          属于 {card.rootIds.join(' / ')} 家族（词源核验未完成，宁可少说）
        </Text>
      </View>
    );
  }

  return (
    <View>
      <View style={styles.chips}>
        {card.decomposition.map((m, i) => {
          const colors = TYPE_COLORS[m.type] ?? TYPE_COLORS.suffix;
          return (
            <View key={`${m.form}-${i}`} style={[styles.chip, { backgroundColor: colors.bg }]}>
              <Text style={[styles.chipForm, { color: colors.fg }]}>{m.form}</Text>
              <Text style={[styles.chipImage, { color: colors.fg }]}>{m.coreImage}</Text>
              {m.stemVariant ? (
                <Text style={[styles.variant, { color: colors.fg }]}>{m.stemVariant}</Text>
              ) : null}
            </View>
          );
        })}
      </View>
      <Text style={styles.gloss}>{card.morphemeGloss}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    minWidth: 72,
  },
  chipForm: { fontSize: 16, fontWeight: '700' },
  chipImage: { fontSize: 12, marginTop: 2 },
  variant: { fontSize: 10, marginTop: 2, opacity: 0.8 },
  gloss: { marginTop: 10, fontSize: 14, color: '#374151', lineHeight: 20 },
  degraded: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FCD34D',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  degradedTitle: { fontSize: 13, fontWeight: '700', color: '#92400E' },
  degradedText: { marginTop: 4, fontSize: 13, color: '#78350F', lineHeight: 18 },
});
