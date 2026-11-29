import { Pressable, StyleSheet, Text, View } from 'react-native';

interface Props {
  used: boolean;
  hintText: string;
  onRequestHint: () => void;
  disabled?: boolean;
}

export function HintPanel({ used, hintText, onRequestHint, disabled = false }: Props) {
  if (used) {
    return (
      <View style={styles.used}>
        <Text style={styles.usedLabel}>提示（本题最高 0.5 分）</Text>
        <Text style={styles.hintText}>{hintText}</Text>
      </View>
    );
  }

  return (
    <Pressable
      onPress={onRequestHint}
      disabled={disabled}
      style={({ pressed }) => [styles.button, disabled ? styles.disabled : null, pressed ? styles.pressed : null]}
    >
      <Text style={styles.buttonText}>显示提示 (?)</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#F59E0B',
    backgroundColor: '#FFFBEB',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#92400E', fontSize: 13, fontWeight: '600' },
  used: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FCD34D',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  usedLabel: { fontSize: 12, color: '#92400E', fontWeight: '700' },
  hintText: { marginTop: 4, fontSize: 14, color: '#78350F', lineHeight: 20 },
});
