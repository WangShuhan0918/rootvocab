/**
 * 运行环境自检页（M5 · /__diag）。
 * 在 iPhone Safari 上打开可一屏看到：UA / COI(SharedArrayBuffer 前提) / OPFS(持久化前提)
 * / expo-sqlite 初始化与只读查询结果——把截图发给开发者即可定位真机问题。
 * 全部为只读探测，不写业务数据。
 */
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { getDataBundle } from '@/lib/data';
import {
  getActiveSession,
  getCompletedRoots,
  getSettings,
  initStorage,
  listReviewCards,
} from '@/lib/storage';

type Row = { label: string; ok: boolean; value: string };

export default function DiagScreen() {
  const [rows, setRows] = useState<Row[]>([{ label: '运行探测…', ok: true, value: '' }]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const out: Row[] = [];
      const add = (label: string, ok: boolean, value: string) => out.push({ label, ok, value });

      // ① 浏览器基础能力
      const win = window;
      add('UA', true, navigator.userAgent);
      add('安全上下文', win.isSecureContext, String(win.isSecureContext));
      add('crossOriginIsolated', win.crossOriginIsolated, String(win.crossOriginIsolated));
      add('SharedArrayBuffer', typeof SharedArrayBuffer !== 'undefined', typeof SharedArrayBuffer);
      add('OPFS getDirectory', typeof navigator.storage?.getDirectory === 'function',
        typeof navigator.storage?.getDirectory);

      // ② Worker 内 OPFS 写句柄（持久化的真正判据）
      const opfs = await new Promise<string>((resolve) => {
        const src = `
          navigator.storage.getDirectory().then(async d => {
            const name='diag_'+Date.now(); const f=await d.getFileHandle(name,{create:true});
            try { const h=await f.createSyncAccessHandle(); h.close(); postMessage('PASS'); }
            catch(e){ postMessage('FAIL '+e.name+': '+e.message); }
            try { await d.removeEntry(name); } catch(_){}
          }).catch(e=>postMessage('FAIL getDirectory '+e.name+': '+e.message));
        `;
        try {
          const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
          const t = setTimeout(() => { w.terminate(); resolve('FAIL 超时 15s'); }, 15000);
          w.onmessage = (e) => { clearTimeout(t); w.terminate(); resolve(String(e.data)); };
          w.onerror = (e) => { clearTimeout(t); resolve('FAIL worker: ' + e.message); };
        } catch (e) {
          resolve('FAIL 构造 worker: ' + (e as Error).message);
        }
      });
      add('Worker OPFS 写句柄', opfs === 'PASS', opfs);

      // ③ 静态数据
      try {
        const bundle = getDataBundle();
        add('数据包', true, `${bundle.roots.length} 根 / ${bundle.words.length} 词`);
      } catch (e) {
        add('数据包', false, (e as Error).message);
      }

      // ④ 存储层（含 SAB + OPFS 全链）
      try {
        await initStorage();
        add('initStorage', true, '通过');
        const [cards, completed, settings, active] = await Promise.all([
          listReviewCards().then((r) => `${r.length} 张复习卡`),
          getCompletedRoots().then((r) => `${Object.keys(r).length} 个已完成根`),
          getSettings().then(() => '读取正常'),
          getActiveSession('gen').then((s) => (s ? 'gen 有进行中会话' : 'gen 无进行中会话')),
        ]);
        add('只读查询', true, `${cards} · ${completed} · ${settings} · ${active}`);
        add('结论', true, '存储可用，训练应能正常进行');
      } catch (e) {
        add('initStorage', false, (e as Error).message);
        add('结论', false, '存储不可用 → 训练会报「会话加载失败」');
      }

      if (!cancelled) setRows(out);
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>RootVocab 环境自检</Text>
      <Text style={styles.hint}>请截整页发给开发者</Text>
      {rows.map((r, i) => (
        <View key={i} style={styles.row}>
          <Text style={[styles.dot, r.ok ? styles.ok : styles.bad]}>{r.ok ? '✅' : '❌'}</Text>
          <View style={styles.body}>
            <Text style={styles.label}>{r.label}</Text>
            <Text style={[styles.value, r.ok ? null : styles.valueBad]} selectable>
              {r.value}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 16, paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: '800', color: '#111827' },
  hint: { fontSize: 13, color: '#6B7280', marginTop: 4, marginBottom: 12 },
  row: { flexDirection: 'row', gap: 10, paddingVertical: 9, borderTopWidth: 1, borderTopColor: '#E5E7EB' },
  dot: { fontSize: 16, width: 24 },
  ok: {},
  bad: {},
  body: { flex: 1, gap: 3 },
  label: { fontSize: 14, fontWeight: '700', color: '#374151' },
  value: { fontSize: 12.5, color: '#6B7280', lineHeight: 18 },
  valueBad: { color: '#B91C1C' },
});
