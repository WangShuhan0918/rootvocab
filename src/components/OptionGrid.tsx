import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/theme';

export interface GridOption {
  label: string;
  value?: string;
}

interface Props {
  options: Array<string | GridOption>;
  selectedIndex?: number | null;
  correctIndex?: number | null;
  disabled?: boolean;
  onSelect: (index: number) => void;
  columns?: number;
  showNumbers?: boolean;
}

function normalize(o: string | GridOption): GridOption {
  return typeof o === 'string' ? { label: o } : o;
}

export function OptionGrid({
  options,
  selectedIndex = null,
  correctIndex = null,
  disabled = false,
  onSelect,
  columns = 1,
  showNumbers = true,
}: Props) {
  const items = options.map(normalize);
  const width = `${100 / columns}%`;

  return (
    <View style={styles.grid}>
      {items.map((opt, i) => {
        const isSelected = selectedIndex === i;
        const isCorrect = correctIndex !== null && correctIndex === i;
        const isWrongSelected = isSelected && correctIndex !== null && !isCorrect;

        let borderColor = '#D1D5DB';
        let backgroundColor = '#FFFFFF';
        if (isSelected && correctIndex === null) {
          borderColor = colors.primary;
          backgroundColor = colors.primarySoft;
        }
        if (isCorrect && disabled) {
          borderColor = colors.green;
          backgroundColor = colors.greenSoft;
        }
        if (isWrongSelected && disabled) {
          borderColor = '#DC2626';
          backgroundColor = '#FEF2F2';
        }

        return (
          <Pressable
            key={i}
            onPress={() => !disabled && onSelect(i)}
            disabled={disabled}
            style={({ pressed }) => [
              styles.option,
              { width, borderColor, backgroundColor },
              pressed && !disabled ? styles.pressed : null,
            ]}
          >
            {showNumbers ? (
              <View style={[styles.number, isSelected ? styles.numberSelected : null]}>
                <Text style={[styles.numberText, isSelected ? styles.numberTextSelected : null]}>
                  {i + 1}
                </Text>
              </View>
            ) : null}
            <Text style={[styles.label, isSelected ? styles.labelSelected : null]} numberOfLines={4}>
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 12,
    margin: 4,
    minHeight: 56,
  },
  pressed: { opacity: 0.7 },
  number: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  numberSelected: { backgroundColor: colors.primary },
  numberText: { fontSize: 12, fontWeight: '700', color: '#374151' },
  numberTextSelected: { color: '#FFFFFF' },
  label: { flex: 1, fontSize: 15, color: '#111827', lineHeight: 21 },
  labelSelected: { color: colors.primaryStrong, fontWeight: '700' },
});
