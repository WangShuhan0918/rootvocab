import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** 轻量确认弹层：退出答题 / 退出复习时保留本轮进度。 */
export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = '退出',
  cancelLabel = '继续',
  onConfirm,
  onCancel,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
      accessible={false}
    >
      <View style={styles.overlay} accessibilityViewIsModal>
        <View style={styles.card} accessibilityRole="alert">
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.btn, styles.btnSecondary, pressed && styles.pressed]}
              onPress={onCancel}
            >
              <Text style={styles.btnSecondaryText}>{cancelLabel}</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
              onPress={onConfirm}
            >
              <Text style={styles.btnText}>{confirmLabel}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(17, 24, 39, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },
  title: { fontSize: 17, fontWeight: '800', color: '#111827' },
  message: { marginTop: 8, fontSize: 14, color: '#374151', lineHeight: 20 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 20 },
  btn: {
    flex: 1,
    backgroundColor: '#2563EB',
    borderRadius: 11,
    paddingVertical: 12,
    alignItems: 'center',
  },
  btnSecondary: { backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#D1D5DB' },
  btnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  btnSecondaryText: { color: '#374151', fontSize: 14, fontWeight: '600' },
  pressed: { opacity: 0.7 },
});
