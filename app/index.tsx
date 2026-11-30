import { useCallback, useEffect, useState } from 'react';
import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RootStatusBadge } from '@/components/RootStatusBadge';
import { WarningBanner } from '@/components/WarningBanner';
import {
  DataValidationError,
  getDataBundle,
  type DataBundle,
} from '@/lib/data';
import { finishActiveSessions, getAnyActiveSession, initStorage } from '@/lib/storage';

const ROOT_ORDER = ['gen', 'nat', 'cog'];

const POS_LABEL: Record<string, string> = {
  n: '名',
  v: '动',
  adj: '形',
  adv: '副',
};

export default function HomeScreen() {
  const router = useRouter();
  const [bundle, setBundle] = useState<DataBundle | null>(null);
  const [dataError, setDataError] = useState<DataValidationError | null>(null);
  const [activeRootId, setActiveRootId] = useState<string | null>(null);

  useEffect(() => {
    try {
      setBundle(getDataBundle());
    } catch (e) {
      if (e instanceof DataValidationError) setDataError(e);
      else setDataError(new DataValidationError({ errors: [], warnings: [], counts: { roots: 0, words: 0, questions: 0, byType: {} } }));
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await initStorage();
        const active = await getAnyActiveSession();
        if (!cancelled && active) setActiveRootId(active.rootId);
      } catch {
        // SQLite 不可用时首页仍可浏览（答题页会再报错）
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const startRoot = useCallback(
    async (rootId: string, restart: boolean) => {
      if (restart) {
        await finishActiveSessions(rootId);
        setActiveRootId((cur) => (cur === rootId ? null : cur));
      }
      router.push(`/quiz/${rootId}`);
    },
    [router],
  );

  if (dataError) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.errorWrap}>
        <Text style={styles.errorTitle}>数据校验失败，学习流已阻断</Text>
        {dataError.report.errors.map((e, i) => (
          <Text key={i} style={styles.errorLine}>
            {e.path} — {e.message}
          </Text>
        ))}
        <Text style={styles.errorHint}>修复数据后重新进入（可先跑 npm run validate:data）</Text>
      </ScrollView>
    );
  }

  if (!bundle) return null;

  const roots = ROOT_ORDER.map((id) => bundle.rootById.get(id)).filter(Boolean);
  const warnings = bundle.report.warnings;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>RootVocab</Text>
        <Text style={styles.subtitle}>词根记忆训练器 · L1 盲测 → L2 语境 → L3 强化</Text>
      </View>

      <WarningBanner warnings={warnings} onPress={() => router.push('/debug')} />

      {roots.map((root) => {
        if (!root) return null;
        const words = bundle.wordsByRoot.get(root.id) ?? [];
        const isActive = activeRootId === root.id;
        return (
          <View key={root.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.rootTitleRow}>
                <Link href={`/root/${root.id}`} asChild>
                  <Pressable>
                    <Text style={styles.rootLemma}>{root.id}</Text>
                  </Pressable>
                </Link>
                <RootStatusBadge rootId={root.id} />
              </View>
              <Text style={styles.rootImage}>{root.coreImage}</Text>
            </View>
            <Text style={styles.rootOrigin}>
              {root.originForm} · {root.sourceLang}
            </Text>
            {(() => {
              const memory = bundle.rootMemoryById.get(root.id);
              if (!memory) return null;
              return (
                <Link href={`/root/${root.id}`} asChild>
                  <Pressable style={styles.memoryPreview}>
                    <View style={styles.senseChips}>
                      {memory.senses.map((s) => (
                        <View key={s.sense} style={styles.senseChip}>
                          <Text style={styles.senseChipText}>{s.sense}</Text>
                        </View>
                      ))}
                    </View>
                    <Text style={styles.memoryHook} numberOfLines={2}>
                      {memory.memoryHook}
                    </Text>
                  </Pressable>
                </Link>
              );
            })()}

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

            <Text style={styles.meta}>
              {words.length} 词 · 题库 {bundle.report.counts.questions} 题 · CEFR {words[0]?.cefr ?? '—'}
            </Text>

            <View style={styles.actions}>
              {isActive ? (
                <>
                  <Pressable
                    style={({ pressed }) => [styles.primaryBtn, pressed ? styles.pressed : null]}
                    onPress={() => startRoot(root.id, false)}
                  >
                    <Text style={styles.primaryText}>继续未完成</Text>
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => [styles.secondaryBtn, pressed ? styles.pressed : null]}
                    onPress={() => startRoot(root.id, true)}
                  >
                    <Text style={styles.secondaryText}>重新开始</Text>
                  </Pressable>
                </>
              ) : (
                <Pressable
                  style={({ pressed }) => [styles.primaryBtn, pressed ? styles.pressed : null]}
                  onPress={() => startRoot(root.id, false)}
                >
                  <Text style={styles.primaryText}>开始训练</Text>
                </Pressable>
              )}
            </View>
          </View>
        );
      })}

      <Link href="/debug" asChild>
        <Pressable style={styles.debugLink}>
          <Text style={styles.debugText}>调试 · 事件表 / 闸门报告 →</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  content: { padding: 16, paddingBottom: 40 },
  header: { marginBottom: 14 },
  title: { fontSize: 26, fontWeight: '800', color: '#111827' },
  subtitle: { marginTop: 4, fontSize: 13, color: '#6B7280' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rootTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rootLemma: { fontSize: 22, fontWeight: '800', color: '#111827' },
  rootImage: { fontSize: 14, fontWeight: '600', color: '#2563EB' },
  rootOrigin: { marginTop: 2, fontSize: 12, color: '#9CA3AF' },
  memoryPreview: {
    marginTop: 10,
    backgroundColor: '#F0FDF4',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#BBF7D0',
    padding: 10,
  },
  senseChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  senseChip: { backgroundColor: '#DCFCE7', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  senseChipText: { fontSize: 11, color: '#15803D', fontWeight: '700' },
  memoryHook: { marginTop: 8, fontSize: 12, color: '#374151', lineHeight: 17 },
  wordList: { marginTop: 12, borderTopWidth: 1, borderTopColor: '#F3F4F6' },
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
  meta: { marginTop: 10, fontSize: 12, color: '#9CA3AF' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { color: '#374151', fontWeight: '600', fontSize: 15 },
  pressed: { opacity: 0.7 },
  debugLink: { marginTop: 24, alignItems: 'center', padding: 10 },
  debugText: { fontSize: 13, color: '#6B7280' },
  errorWrap: { padding: 20 },
  errorTitle: { fontSize: 18, fontWeight: '800', color: '#B91C1C', marginBottom: 12 },
  errorLine: { fontSize: 13, color: '#7F1D1D', lineHeight: 20 },
  errorHint: { marginTop: 16, fontSize: 12, color: '#9CA3AF' },
});
