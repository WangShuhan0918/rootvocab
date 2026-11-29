import { StyleSheet, Text, View } from 'react-native';

const POS_LABEL: Record<string, string> = {
  n: '名词',
  v: '动词',
  adj: '形容词',
  adv: '副词',
};

interface Props {
  sentence: string;
  selected?: string | null;
  requiredPos: string;
}

export function ClozeBlank({ sentence, selected, requiredPos }: Props) {
  // 数据里 4 位与 5 位下划线并存
  const parts = sentence.split(/_+/);
  return (
    <View>
      <Text style={styles.sentence}>
        {parts[0]}
        {selected ? (
          <Text style={styles.selected}>{selected}</Text>
        ) : (
          <Text style={styles.blank}>_____</Text>
        )}
        {parts.slice(1).join('_____')}
      </Text>
      <Text style={styles.hint}>所需词性：{POS_LABEL[requiredPos] ?? requiredPos}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sentence: { fontSize: 17, lineHeight: 26, color: '#111827' },
  blank: { color: '#2563EB', fontWeight: '700', textDecorationLine: 'underline' },
  selected: { color: '#2563EB', fontWeight: '700' },
  hint: { marginTop: 10, fontSize: 13, color: '#6B7280' },
});
