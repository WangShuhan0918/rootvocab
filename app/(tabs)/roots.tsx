/**
 * 词库（M5 · 2026-12-08 · /roots）：全量词根浏览与检索。
 *
 * 与首页分工：首页 = 今日任务 + 分区学习入口；词库 = 查阅/检索（搜索 id、核心意象、原语言词形）。
 * 全 300 根均列出：260 有词根可进详情；40 证据封锁根标注「未编词」（诚实呈现，不隐藏）。
 */
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { RootStatusBadge } from '@/components/RootStatusBadge';
import { getDataBundle, type DataBundle } from '@/lib/data';
import type { RootDefinition } from '@/types/schema';

export default function RootsScreen() {
  const [bundle, setBundle] = useState<DataBundle | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    try {
      setBundle(getDataBundle());
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  const roots = useMemo(() => {
    if (!bundle) return [] as Array<{ root: RootDefinition; wordCount: number }>;
    const q = query.trim().toLowerCase();
    const rows = (bundle.roots as RootDefinition[]).map((root) => ({
      root,
      wordCount: bundle.wordsByRoot.get(root.id)?.length ?? 0,
    }));
    if (!q) return rows;
    return rows.filter(({ root }) =>
      [root.id, root.coreImage, root.originForm, root.sourceLang]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [bundle, query]);

  if (loadError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>数据加载失败</Text>
        <Text style={styles.errorLine}>{loadError}</Text>
      </View>
    );
  }
  if (!bundle) {
    return (
      <View style={styles.center}>
        <Text style={styles.loading}>加载词库…</Text>
      </View>
    );
  }

  const withWords = (bundle.roots as RootDefinition[]).filter(
    (r) => (bundle.wordsByRoot.get(r.id)?.length ?? 0) > 0,
  ).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>词库</Text>
        <Text style={styles.count}>
          {(bundle.roots as RootDefinition[]).length} 根 · {withWords} 有词 · 1300 词
        </Text>
      </View>

      <View style={styles.searchWrap}>
        <TextInput
          style={styles.search}
          value={query}
          onChangeText={setQuery}
          placeholder="搜词根、意象或原语言词形，如 神经 / iungo"
          placeholderTextColor="#9CA3AF"
          autoCorrect={false}
          autoCapitalize="none"
          clearButtonMode="while-editing"
          returnKeyType="search"
        />
      </View>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {roots.length === 0 ? (
          <Text style={styles.empty}>没有匹配「{query}」的词根</Text>
        ) : (
          roots.map(({ root, wordCount }) => {
            const body = (
              <>
                <View style={styles.rowTop}>
                  <Text style={styles.rootId}>{root.id}</Text>
                  <RootStatusBadge rootId={root.id} />
                  {wordCount > 0 ? (
                    <Text style={styles.wordsBadge}>{wordCount} 词</Text>
                  ) : (
                    <Text style={styles.lockBadge}>未编词</Text>
                  )}
                </View>
                <Text style={styles.image}>{root.coreImage}</Text>
                <Text style={styles.origin} numberOfLines={1}>
                  {root.sourceLang} · {root.originForm}
                </Text>
              </>
            );
            return wordCount > 0 ? (
              <Link key={root.id} href={`/root/${root.id}`} asChild>
                <Pressable style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
                  {body}
                </Pressable>
              </Link>
            ) : (
              <View key={root.id} style={[styles.row, styles.rowLocked]}>
                {body}
              </View>
            );
          })
        )}
        <Text style={styles.footNote}>
          「未编词」= 该根经证据率探测无法凑满 5 个合格词源例词（Wiktionary 覆盖率所限，累计 40 根），非数据丢失。
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  loading: { color: '#6B7280', fontSize: 14 },
  errorTitle: { color: '#B91C1C', fontSize: 17, fontWeight: '800' },
  errorLine: { color: '#7F1D1D', fontSize: 12, lineHeight: 18, textAlign: 'center' },
  header: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 10, backgroundColor: '#FFFFFF' },
  title: { fontSize: 22, fontWeight: '800', color: '#111827' },
  count: { fontSize: 12, color: '#6B7280', marginTop: 3 },
  searchWrap: { paddingHorizontal: 16, paddingBottom: 10, backgroundColor: '#FFFFFF' },
  search: {
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    fontSize: 13.5,
    color: '#111827',
  },
  list: { flex: 1 },
  listContent: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 28 },
  row: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    padding: 12,
    marginTop: 9,
  },
  rowLocked: { opacity: 0.72 },
  pressed: { backgroundColor: '#EFF6FF' },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  rootId: { fontSize: 15, fontWeight: '800', color: '#111827' },
  wordsBadge: {
    marginLeft: 'auto',
    fontSize: 10.5,
    fontWeight: '600',
    color: '#1D4ED8',
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  lockBadge: {
    marginLeft: 'auto',
    fontSize: 10.5,
    fontWeight: '600',
    color: '#92400E',
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  image: { fontSize: 13, fontWeight: '600', color: '#374151', marginTop: 6 },
  origin: { fontSize: 11.5, color: '#9CA3AF', marginTop: 3 },
  empty: { textAlign: 'center', color: '#9CA3AF', fontSize: 13, marginTop: 36 },
  footNote: { fontSize: 10.5, color: '#9CA3AF', lineHeight: 16, marginTop: 16, paddingHorizontal: 4 },
});
