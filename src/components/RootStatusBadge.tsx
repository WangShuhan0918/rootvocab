import { StyleSheet, Text, View } from 'react-native';
import { UNVERIFIED_ROOT_IDS } from '@/lib/data';

interface Props {
  rootId: string;
}

export function RootStatusBadge({ rootId }: Props) {
  if (!UNVERIFIED_ROOT_IDS.has(rootId)) return null;
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>根未核验</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
  text: { color: '#92400E', fontSize: 11, fontWeight: '600' },
});
