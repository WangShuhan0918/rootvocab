import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '@/theme';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
}

export function SpellInput({
  value,
  onChangeText,
  onSubmit,
  disabled = false,
  placeholder = '输入英文单词',
  autoFocus = false,
}: Props) {
  return (
    <View style={styles.row}>
      <TextInput
        style={[styles.input, disabled ? styles.disabled : null]}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        editable={!disabled}
        placeholder={placeholder}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="go"
        autoFocus={autoFocus}
        blurOnSubmit={false}
      />
      <Pressable
        onPress={onSubmit}
        disabled={disabled || value.trim().length === 0}
        style={({ pressed }) => [
          styles.button,
          (disabled || value.trim().length === 0) ? styles.buttonDisabled : null,
          pressed ? styles.pressed : null,
        ]}
      >
        <Text style={styles.buttonText}>提交</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 18,
    backgroundColor: '#FFFFFF',
  },
  disabled: { backgroundColor: '#F9FAFB', color: '#6B7280' },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonDisabled: { backgroundColor: '#EBC0B3' },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
