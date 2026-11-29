import { useMemo } from 'react';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { DecompositionChips } from '@/components/DecompositionChips';
import { RootStatusBadge } from '@/components/RootStatusBadge';
import { getDataBundle, resolveCognates } from '@/lib/data';

const POS_LABEL: Record<string, string> = {
  n: '名词',
  v: '动词',
  adj: '形容词',
  adv: '副词',
};

export default function WordDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const bundle = useMemo(() => getDataBundle(), []);
  const card = id ? bundle.wordById.get(id) : undefined;

  if (!card) {
    return (
      <View style={styles.missing}>
        <Text style={styles.missingText}>词条不存在：{id}</Text>
        <Link href="/" asChild>
          <Pressable>
            <Text style={styles.back}>← 返回首页</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  const cognates = resolveCognates(card, bundle);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Link href="/" asChild>
        <Pressable style={styles.backRow}>
          <Text style={styles.back}>← 返回</Text>
        </Pressable>
      </Link>

      <View style={styles.titleRow}>
        <Text style={styles.surface}>{card.surface}</Text>
        <View style={styles.badges}>
          {card.rootIds.map((rid) => (
            <RootStatusBadge key={rid} rootId={rid} />
          ))}
        </View>
      </View>
      <Text style={styles.meta}>
        {POS_LABEL[card.pos] ?? card.pos} · {card.ipa.us} · CEFR {card.cefr}
      </Text>
      <Text style={styles.gloss}>{card.gloss}</Text>

      <Section title="词素拆解">
        <DecompositionChips card={card} />
      </Section>

      <Section title="助记">
        <Text style={styles.body}>{card.mnemonic}</Text>
      </Section>

      {card.examples.length > 0 ? (
        <Section title="语境例句">
          {card.examples.map((ex, i) => (
            <View key={i} style={styles.example}>
              <Text style={styles.exampleEn}>{ex.en}</Text>
              <Text style={styles.exampleZh}>{ex.zh}</Text>
            </View>
          ))}
        </Section>
      ) : null}

      <Section title="搭配">
        <View style={styles.tagRow}>
          {card.collocations.map((c) => (
            <View key={c} style={styles.tag}>
              <Text style={styles.tagText}>{c}</Text>
            </View>
          ))}
        </View>
      </Section>

      <Section title="同根词">
        <View style={styles.tagRow}>
          {cognates.map((c) =>
            c.resolved && c.word ? (
              <Link key={c.surface} href={`/word/${c.word.id}`} asChild>
                <Pressable style={[styles.tag, styles.tagLink]}>
                  <Text style={[styles.tagText, styles.tagLinkText]}>{c.surface}</Text>
                </Pressable>
              </Link>
            ) : (
              <View key={c.surface} style={[styles.tag, styles.tagPending]}>
                <Text style={[styles.tagText, styles.tagPendingText]}>{c.surface}（未建卡）</Text>
              </View>
            ),
          )}
        </View>
      </Section>

      {card.synonyms.length > 0 || (card.antonyms?.length ?? 0) > 0 ? (
        <Section title="近义 / 反义">
          {card.synonyms.length > 0 ? (
            <Text style={styles.body}>近义：{card.synonyms.join('、')}</Text>
          ) : null}
          {(card.antonyms?.length ?? 0) > 0 ? (
            <Text style={styles.body}>反义：{card.antonyms?.join('、')}</Text>
          ) : null}
        </Section>
      ) : null}

      <Pressable style={styles.quizBtn} onPress={() => router.push(`/quiz/${card.rootIds[0]}`)}>
        <Text style={styles.quizText}>开始 {card.rootIds[0]} 组训练 →</Text>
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
  surface: { fontSize: 30, fontWeight: '800', color: '#111827' },
  badges: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  meta: { marginTop: 4, fontSize: 13, color: '#6B7280' },
  gloss: { marginTop: 8, fontSize: 18, color: '#111827', fontWeight: '600' },
  section: { marginTop: 22 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#6B7280', marginBottom: 10 },
  body: { fontSize: 14, color: '#374151', lineHeight: 21 },
  example: {
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  exampleEn: { fontSize: 14, color: '#111827', lineHeight: 20 },
  exampleZh: { marginTop: 4, fontSize: 13, color: '#6B7280', lineHeight: 18 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  tagText: { fontSize: 13, color: '#374151' },
  tagLink: { backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#BFDBFE' },
  tagLinkText: { color: '#1D4ED8' },
  tagPending: { backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB', borderStyle: 'dashed' },
  tagPendingText: { color: '#9CA3AF' },
  quizBtn: {
    marginTop: 28,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  quizText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  missingText: { fontSize: 15, color: '#6B7280' },
});
