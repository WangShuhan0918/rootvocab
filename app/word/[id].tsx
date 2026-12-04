import { useEffect, useMemo, useState } from 'react';
import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as Speech from 'expo-speech';
import { DecompositionChips } from '@/components/DecompositionChips';
import { RootStatusBadge } from '@/components/RootStatusBadge';
import { getDataBundle, resolveCognates } from '@/lib/data';

const POS_LABEL: Record<string, string> = {
  n: '名词',
  v: '动词',
  adj: '形容词',
  adv: '副词',
};

// 系统默认 voice 不可控：本机 en-US 默认会挑中 Fred/Ralph 这类机械男声（听感「被扼住喉咙」）。
// 按已知高质量 voice 名称优先级钉一个；web 传 voiceURI，iOS 传 identifier，同一字段。
const VOICE_NAME_PRIORITY: Record<string, string[]> = {
  'en-US': [
    'Google US English',
    'Microsoft Aria',
    'Microsoft Jenny',
    'Microsoft Guy',
    'Alex',
    'Samantha',
    'Victoria',
    'Vicki',
  ],
  'en-GB': [
    'Google UK English Male',
    'Google UK English Female',
    'Daniel',
    'Serena',
    'Kate',
    'Moira',
  ],
};

// macOS 玩具/机械音：优先级全落空时也不退回这些
const AVOID_VOICE_NAMES = new Set([
  'albert',
  'bahh',
  'bad news',
  'bells',
  'boing',
  'bubbles',
  'cellos',
  'fred',
  'good news',
  'jester',
  'junior',
  'organ',
  'ralph',
  'superstar',
  'trinoids',
  'whisper',
  'wobble',
  'zarvox',
]);

function pickBestVoice(voices: Speech.Voice[], lang: string): string | undefined {
  const byLang = voices.filter((v) => v.language.toLowerCase().startsWith(lang.toLowerCase()));
  if (byLang.length === 0) return undefined;

  const usable = byLang.filter((v) => !AVOID_VOICE_NAMES.has(v.name.toLowerCase()));
  const pool = usable.length > 0 ? usable : byLang;

  for (const preferred of VOICE_NAME_PRIORITY[lang] ?? []) {
    const hits = pool.filter((v) => v.name.toLowerCase().includes(preferred.toLowerCase()));
    if (hits.length > 0) {
      const enhanced = hits.find((v) => v.quality === Speech.VoiceQuality.Enhanced);
      return (enhanced ?? hits[0]).identifier;
    }
  }

  const enhanced = pool.find((v) => v.quality === Speech.VoiceQuality.Enhanced);
  return (enhanced ?? pool[0]).identifier;
}

export default function WordDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const bundle = useMemo(() => getDataBundle(), []);
  const [expandedSyn, setExpandedSyn] = useState<string | null>(null);
  const [pinnedVoices, setPinnedVoices] = useState<{ uk?: string; us?: string }>({});

  useEffect(() => {
    let alive = true;
    Speech.getAvailableVoicesAsync()
      .then((voices) => {
        if (!alive) return;
        setPinnedVoices({
          uk: pickBestVoice(voices, 'en-GB'),
          us: pickBestVoice(voices, 'en-US'),
        });
      })
      .catch(() => {
        // 无 TTS 或 voice 列表不可用：保持不传 voice，退回浏览器默认
      });
    return () => {
      alive = false;
    };
  }, []);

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
      <View style={styles.rootRow}>
        {card.rootIds.map((rid) => (
          <Link key={rid} href={`/root/${rid}`} asChild>
            <Pressable style={styles.rootTag}>
              <Text style={styles.rootTagText}>词根 {rid} →</Text>
            </Pressable>
          </Link>
        ))}
      </View>
      <Text style={styles.meta}>
        {POS_LABEL[card.pos] ?? card.pos} · CEFR {card.cefr}
      </Text>

      {/* D19：同根词条导航——学习任一词条时可见本根全部词条，点击直达该词学习页 */}
      {card.rootIds.map((rid) => {
        const siblings = bundle.wordsByRoot.get(rid) ?? [];
        if (siblings.length <= 1) return null;
        return (
          <View key={`siblings-${rid}`} style={styles.siblings}>
            <Text style={styles.siblingsTitle}>
              本根词条 · {rid}（{siblings.length}）
            </Text>
            <View style={styles.tagRow}>
              {siblings.map((sib) =>
                sib.id === card.id ? (
                  <View key={sib.id} style={[styles.tag, styles.sibCurrent]}>
                    <Text style={[styles.tagText, styles.sibCurrentText]}>
                      {sib.surface}（当前）
                    </Text>
                  </View>
                ) : (
                  <Link key={sib.id} href={`/word/${sib.id}`} asChild>
                    {/* Slot 子组件不接受样式数组，须 flatten（同下方同根词既有约定） */}
                    <Pressable style={StyleSheet.flatten([styles.tag, styles.tagLink])}>
                      <Text style={[styles.tagText, styles.tagLinkText]}>{sib.surface}</Text>
                    </Pressable>
                  </Link>
                ),
              )}
            </View>
          </View>
        );
      })}

      <View style={[styles.tagRow, styles.phonRow]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`英式发音 ${card.surface}`}
          hitSlop={6}
          onPress={() => {
            void Speech.stop();
            Speech.speak(card.surface, { language: 'en-GB', voice: pinnedVoices.uk });
          }}
          style={({ pressed }) => [
            styles.tag,
            styles.tagLink,
            pressed ? styles.pressed : null,
          ]}
        >
          <Text style={[styles.tagText, styles.tagLinkText]}>英 {card.ipa.uk}</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`美式发音 ${card.surface}`}
          hitSlop={6}
          onPress={() => {
            void Speech.stop();
            Speech.speak(card.surface, { language: 'en-US', voice: pinnedVoices.us });
          }}
          style={({ pressed }) => [
            styles.tag,
            styles.tagLink,
            pressed ? styles.pressed : null,
          ]}
        >
          <Text style={[styles.tagText, styles.tagLinkText]}>美 {card.ipa.us}</Text>
        </Pressable>
      </View>
      <Text style={styles.gloss}>{card.gloss}</Text>

      <Section title="词素拆解">
        <DecompositionChips card={card} />
      </Section>

      {card.rootIds.map((rid) => {
        const memory = bundle.rootMemoryById.get(rid);
        if (!memory) return null;
        return (
          <View key={rid} style={styles.rootAssoc}>
            <Text style={styles.rootAssocTitle}>根联想 · {rid}</Text>
            <Text style={styles.rootAssocText} numberOfLines={3}>
              {memory.memoryHook}
            </Text>
            <Link href={`/root/${rid}`} asChild>
              <Pressable>
                <Text style={styles.rootAssocLink}>查看 {rid} 含义束与例词 →</Text>
              </Pressable>
            </Link>
          </View>
        );
      })}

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
                <Pressable style={StyleSheet.flatten([styles.tag, styles.tagLink])}>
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
            <View style={styles.tagRow}>
              {card.synonyms.map((surface) => {
                const synCard = bundle.cognateIndex.get(surface);
                const disc = synCard
                  ? bundle.discriminationByPair.get(`${card.id}::${synCard.id}`)
                  : undefined;
                return (
                  <Pressable
                    key={surface}
                    style={[styles.tag, disc ? styles.tagDisc : null]}
                    onPress={disc ? () => setExpandedSyn((cur) => (cur === surface ? null : surface)) : undefined}
                  >
                    <Text style={[styles.tagText, disc ? styles.tagDiscText : null]}>
                      {surface}{disc ? ' · 辨析' : ''}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          ) : null}
          {card.synonyms.map((surface) => {
            const synCard = bundle.cognateIndex.get(surface);
            const disc = synCard
              ? bundle.discriminationByPair.get(`${card.id}::${synCard.id}`)
              : undefined;
            if (!disc || expandedSyn !== surface) return null;
            return (
              <View key={`disc-${surface}`} style={styles.discBox}>
                <Text style={styles.discTitle}>为什么不是 {surface}</Text>
                <Text style={styles.discText}>{disc.whyNot}</Text>
                {disc.anchor ? (
                  <Text style={styles.discAnchor}>语域锚点：{disc.anchor}</Text>
                ) : null}
              </View>
            );
          })}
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
  rootRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  rootTag: {
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  rootTagText: { fontSize: 12, color: '#6D28D9', fontWeight: '700' },
  siblings: {
    marginTop: 14,
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  siblingsTitle: { fontSize: 12, fontWeight: '700', color: '#475569', marginBottom: 8 },
  sibCurrent: { backgroundColor: '#DBEAFE', borderWidth: 1, borderColor: '#93C5FD' },
  sibCurrentText: { color: '#1E40AF', fontWeight: '800' },
  meta: { marginTop: 4, fontSize: 13, color: '#6B7280' },
  phonRow: { marginTop: 6, gap: 8 },
  pressed: { opacity: 0.65 },
  gloss: { marginTop: 8, fontSize: 18, color: '#111827', fontWeight: '600' },
  section: { marginTop: 22 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#6B7280', marginBottom: 10 },
  body: { fontSize: 14, color: '#374151', lineHeight: 21 },
  rootAssoc: {
    marginTop: 10,
    backgroundColor: '#F5F3FF',
    borderColor: '#DDD6FE',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  rootAssocTitle: { fontSize: 13, fontWeight: '700', color: '#6D28D9' },
  rootAssocText: { marginTop: 6, fontSize: 13, color: '#4C1D95', lineHeight: 19 },
  rootAssocLink: { marginTop: 8, fontSize: 13, color: '#2563EB', fontWeight: '600' },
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
  tagDisc: { backgroundColor: '#FFF7ED', borderWidth: 1, borderColor: '#FED7AA' },
  tagDiscText: { color: '#C2410C', fontWeight: '700' },
  discBox: {
    marginTop: 10,
    backgroundColor: '#FFF7ED',
    borderColor: '#FED7AA',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
  },
  discTitle: { fontSize: 13, fontWeight: '700', color: '#C2410C' },
  discText: { marginTop: 6, fontSize: 13, color: '#7C2D12', lineHeight: 19 },
  discAnchor: { marginTop: 8, fontSize: 12, color: '#9A3412', fontWeight: '600', lineHeight: 18 },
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
