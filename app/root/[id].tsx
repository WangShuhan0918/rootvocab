import { useMemo } from 'react';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RootStatusBadge } from '@/components/RootStatusBadge';
import { UNVERIFIED_ROOT_IDS, getDataBundle } from '@/lib/data';

const POS_LABEL: Record<string, string> = {
  n: '名',
  v: '动',
  adj: '形',
  adv: '副',
};

export default function RootDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const bundle = useMemo(() => getDataBundle(), []);
  const root = id ? bundle.rootById.get(id) : undefined;
  const memory = id ? bundle.rootMemoryById.get(id) : undefined;
  const words = id ? bundle.wordsByRoot.get(id) ?? [] : [];

  if (!root) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>词根不存在：{id}</Text>
        <Link href="/" asChild>
          <Pressable>
            <Text style={styles.back}>← 返回首页</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  const unverified =
    UNVERIFIED_ROOT_IDS.has(root.id) || (memory?.reviewStatus ?? 'ai-draft') !== 'verified';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Link href="/" asChild>
        <Pressable style={styles.backRow}>
          <Text style={styles.back}>← 返回</Text>
        </Pressable>
      </Link>

      <View style={styles.titleRow}>
        <Text style={styles.lemma}>{root.id}</Text>
        <RootStatusBadge rootId={root.id} />
      </View>
      <Text style={styles.coreImage}>{root.coreImage}</Text>
      <Text style={styles.origin}>
        {root.originForm} · {root.sourceLang}
      </Text>

      {unverified ? (
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            词根记忆扩展与主干尚未走外包核验（等效 ai-draft），仅作教学骨架参考。
          </Text>
        </View>
      ) : null}

      {memory ? (
        <>
          <Section title="含义束">
            {memory.senses.map((s) => (
              <View key={s.sense} style={styles.senseCard}>
                <View style={styles.senseHeader}>
                  <Text style={styles.senseLabel}>{s.sense}</Text>
                  <Text style={styles.senseGloss}>{s.gloss}</Text>
                </View>
                <Text style={styles.senseHook}>{s.hook}</Text>
                {s.words && s.words.length > 0 ? (
                  <View style={styles.senseWords}>
                    {s.words.map((wid) => {
                      const w = bundle.wordById.get(wid);
                      return w ? (
                        <Link key={wid} href={`/word/${wid}`} asChild>
                          <Pressable style={styles.wordTag}>
                            <Text style={styles.wordTagText}>{w.surface}</Text>
                          </Pressable>
                        </Link>
                      ) : (
                        <View key={wid} style={[styles.wordTag, styles.wordTagPending]}>
                          <Text style={styles.wordTagPendingText}>{wid}</Text>
                        </View>
                      );
                    })}
                  </View>
                ) : null}
              </View>
            ))}
          </Section>

          <Section title="记忆钩子">
            <Text style={styles.body}>{memory.memoryHook}</Text>
          </Section>

          {memory.analogies.length > 0 ? (
            <Section title="联想">
              {memory.analogies.map((a, i) => (
                <View key={i} style={styles.analogyRow}>
                  <Text style={styles.analogyBullet}>·</Text>
                  <Text style={styles.body}>{a}</Text>
                </View>
              ))}
            </Section>
          ) : null}
        </>
      ) : (
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>该词根尚无含义束/记忆钩子扩展（后续批次补齐）。</Text>
        </View>
      )}

      <Section title={`本组词条（${words.length}）`}>
        <View style={styles.wordList}>
          {words.map((w) => (
            <Link key={w.id} href={`/word/${w.id}`} asChild>
              <Pressable style={styles.wordRow}>
                <Text style={styles.wordSurface}>{w.surface}</Text>
                <Text style={styles.wordGloss} numberOfLines={1}>
                  {POS_LABEL[w.pos] ?? w.pos} {w.gloss}
                </Text>
              </Pressable>
            </Link>
          ))}
        </View>
      </Section>

      <Pressable
        style={({ pressed }) => [styles.quizBtn, pressed ? styles.pressed : null]}
        onPress={() => router.push(`/quiz/${root.id}`)}
      >
        <Text style={styles.quizText}>开始 {root.id} 组训练 →</Text>
      </Pressable>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 16, paddingBottom: 40 },
  backRow: { paddingVertical: 6 },
  back: { color: '#2563EB', fontSize: 14 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 6 },
  lemma: { fontSize: 30, fontWeight: '800', color: '#111827' },
  coreImage: { marginTop: 4, fontSize: 16, fontWeight: '600', color: '#2563EB' },
  origin: { marginTop: 2, fontSize: 13, color: '#9CA3AF' },
  disclaimer: {
    marginTop: 14,
    backgroundColor: '#FFFBEB',
    borderColor: '#FCD34D',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  disclaimerText: { fontSize: 12, color: '#78350F', lineHeight: 18 },
  section: { marginTop: 22 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#6B7280', marginBottom: 10 },
  body: { fontSize: 14, color: '#374151', lineHeight: 21 },
  senseCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
    marginBottom: 10,
  },
  senseHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  senseLabel: { fontSize: 15, fontWeight: '800', color: '#111827' },
  senseGloss: { fontSize: 13, color: '#6B7280' },
  senseHook: { marginTop: 8, fontSize: 13, color: '#374151', lineHeight: 19 },
  senseWords: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  wordTag: {
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  wordTagText: { fontSize: 12, color: '#1D4ED8', fontWeight: '600' },
  wordTagPending: { backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderStyle: 'dashed' },
  wordTagPendingText: { fontSize: 12, color: '#9CA3AF' },
  analogyRow: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  analogyBullet: { fontSize: 14, color: '#9CA3AF' },
  wordList: { borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  wordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  wordSurface: { fontSize: 15, fontWeight: '600', color: '#111827' },
  wordGloss: { flex: 1, marginLeft: 12, fontSize: 13, color: '#6B7280', textAlign: 'right' },
  quizBtn: {
    marginTop: 28,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  quizText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  pressed: { opacity: 0.7 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  missingText: { fontSize: 15, color: '#6B7280' },
});
