/**
 * Pipeline B-3 证据成表：root-etymology.json → 可读核验证据表
 *   npx tsx scripts/render-root-evidence.ts
 * 输入：data/roots.sample.ts（300 条断言）+ data/cache/root-etymology.json（引文）
 * 输出：data/cache/root-verify-evidence.md
 *
 * 只做 join 与排版，不做解读（与 A 车道「抽取 / 比对分离」同一纪律）：
 *  - §1 需定向搜索：机器没取到主语言词源的条目，附联网搜索建议
 *  - §2 同形/同族对照：同形异义拆分复核（由 homographs「见」互指自动派生）
 *    + 非同形的同族待判组（人工列出，核对 id 存在性）
 *  - §3 全量证据：按教学 order 逐条给「草稿断言 + 引文 + 核验结论」
 * 覆盖不全（fetch 未跑完）时直接抛错，禁止出残表。
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import type { RootDefinition, RootFamily } from '../src/types/schema';
import type { EtymSection, EtymologyCache, RootEvidence } from './fetch-root-etymology';

const CACHE_DIR = path.join(__dirname, '..', 'data', 'cache');
const IN = path.join(CACHE_DIR, 'root-etymology.json');
const OUT = path.join(CACHE_DIR, 'root-verify-evidence.md');
const QUOTE_LIMIT = 1200;
const GROUP_QUOTE_LIMIT = 700;

const FAMILY_SECTION: Record<RootFamily, string> = {
  'birth-origin': '出生·起源',
  'knowledge-thought': '知识·思维',
  'sight-appearance': '看·出现',
  'truth-words': '真理·词语',
  'speech-naming': '说·称呼',
  'action-making': '做·产生',
  'movement-force': '运动·力量',
  'change-state': '变化·状态',
  'structure-body': '结构·身体',
  'nature': '自然',
};

const STATUS_LABEL: Record<RootEvidence['status'], string> = {
  'etymology': '已取到主语言词源',
  'secondary': '仅取到次级语言词源',
  'lang-no-etym': '语言节无词源章节',
  'missing': '页面缺失',
  'error': '抓取失败',
};

/** 非同形的同族/同形待判组：homographs 互指派生不出来的，人工列出（id 经存在性断言）
 *  注：grad/gress、pel/puls 各为单条目（词干变体信息在 verificationNote，见 §3），不构成对照组。 */
const EXTRA_GROUPS: Array<{ label: string; ids: string[] }> = [
  { label: 'graph ↔ gramm：同 lemma(γράφω) 名词干/动词干，是否合并', ids: ['graph', 'gramm'] },
  { label: 'pand ↔ pati：分词 passus 同形但异源', ids: ['pand', 'pati'] },
  { label: 'fac ↔ fic：facere 词干变体（已分列，lemma 均指 facere）', ids: ['fac', 'fic'] },
];

interface PageRefLike { requested: string; finalTitle: string; url: string }

// ── 工具 ─────────────────────────────────────────────────────────────────
function quoteLines(text: string, limit: number): string[] {
  const t = text.length > limit ? text.slice(0, limit).trimEnd() + '\n…（截断；完整引文见来源页）' : text;
  const lines = t.split('\n');
  while (lines.length > 0 && lines[lines.length - 1].trim() === '') lines.pop();
  return lines.map((l) => (l.trim() === '' ? '>' : `> ${l}`));
}

function originFormHead(originForm: string): string {
  const noParens = originForm.replace(/[（(][^）)]*[）)]/g, ' ');
  return noParens.split(/[\/,;，；、]+/)[0]?.trim() || originForm;
}

function refLinks(refs: PageRefLike[]): string {
  return refs.map((r) => `[${r.finalTitle}](${r.url})`).join(' · ') || '—';
}

/** 词源节去重键：与 fetch 端 collectedKeys 同构，用于把引文回挂到供给页 */
function etymKey(e: { lang: string | null; heading: string; text: string }): string {
  return `${String(e.lang)}|${e.heading}|${e.text.slice(0, 60)}`;
}

/** 每条词源节 → 供给页引用（多来源词根占多数，引文必须标出来自哪一页才能比对） */
function sourceByKey(ev: RootEvidence, cache: EtymologyCache): Map<string, PageRefLike> {
  const map = new Map<string, PageRefLike>();
  for (const ref of ev.sources) {
    const page = cache.pages[ref.requested];
    if (!page) continue;
    for (const e of page.etymologies) {
      const k = etymKey(e);
      if (map.has(k) === false) map.set(k, ref);
    }
  }
  return map;
}

/** 引文块：渲染文本优先，空则回退原始 wikitext（保底可读）；标注引文来自哪个页面 */
function evidenceBlock(e: EtymSection, limit: number, from?: PageRefLike): string[] {
  const head = `- **${e.lang ?? '(无语言上下文)'} · ${e.heading}**${from ? ` · 来自 [${from.finalTitle}](${from.url})` : ''}`;
  if (e.text.trim()) return [head, ...quoteLines(e.text, limit)];
  return [head, '  ```wikitext', ...e.wikitext.split('\n').map((l) => `  ${l}`), '  ```'];
}

function suggestion(root: RootDefinition, ev: RootEvidence): string {
  const q = `${originFormHead(root.originForm)} ${root.sourceLang}`;
  if (ev.status === 'missing') return `联网搜「${q}」，确认正确原形与 Wiktionary 词条`;
  if (ev.status === 'secondary') return `页面仅有 ${ev.etymologies[0]?.lang ?? '?'} 词源；联网搜「${q}」`;
  if (ev.status === 'lang-no-etym') return `${ev.note ?? ''}；据此查词根原形页的词源`;
  return '重跑 `npx tsx scripts/fetch-root-etymology.ts` 补抓';
}

// ── 同形异义对照组：由 homographs「见 X」互指自动派生成无向连通分量 ──────
function deriveHomographGroups(byId: Map<string, RootDefinition>): string[][] {
  const adj = new Map<string, Set<string>>();
  for (const id of byId.keys()) adj.set(id, new Set());
  for (const r of byId.values()) {
    for (const h of r.homographs ?? []) {
      const re = /见\s+([\w-]+)/g;
      let m: RegExpExecArray | null;
      while ((m = re.exec(h))) {
        const target = m[1];
        if (!byId.has(target) || target === r.id) continue;
        adj.get(r.id)!.add(target);
        adj.get(target)!.add(r.id);
      }
    }
  }
  const groups: string[][] = [];
  const seen = new Set<string>();
  for (const id of byId.keys()) {
    if (seen.has(id)) continue;
    const comp: string[] = [];
    const queue = [id];
    seen.add(id);
    while (queue.length > 0) {
      const x = queue.shift()!;
      comp.push(x);
      for (const y of adj.get(x) ?? []) {
        if (!seen.has(y)) { seen.add(y); queue.push(y); }
      }
    }
    if (comp.length > 1) comp.sort((a, b) => byId.get(a)!.order - byId.get(b)!.order || a.localeCompare(b));
    if (comp.length > 1) groups.push(comp);
  }
  groups.sort((a, b) => byId.get(a[0])!.order - byId.get(b[0])!.order);
  return groups;
}

// ── 主流程 ───────────────────────────────────────────────────────────────
async function main(): Promise<void> {
  const cache = JSON.parse(await readFile(IN, 'utf8')) as EtymologyCache;
  const byId = new Map(ROOTS_SAMPLE.map((r) => [r.id, r]));

  const uncovered = ROOTS_SAMPLE.filter((r) => !cache.roots[r.id]);
  if (uncovered.length > 0) {
    throw new Error(
      `证据未覆盖 ${uncovered.length} 条（先跑完 fetch-root-etymology.ts）：` +
      uncovered.slice(0, 15).map((r) => r.id).join(', ') + (uncovered.length > 15 ? ' …' : ''),
    );
  }
  for (const g of EXTRA_GROUPS) {
    for (const id of g.ids) {
      if (!byId.has(id)) throw new Error(`EXTRA_GROUPS 引用了不存在的词根 id：${id}`);
    }
  }

  const ordered = [...ROOTS_SAMPLE].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  const statusCount: Record<string, number> = {};
  for (const r of ordered) {
    const s = cache.roots[r.id].status;
    statusCount[s] = (statusCount[s] ?? 0) + 1;
  }
  const homographGroups = deriveHomographGroups(byId);
  const nonEtym = ordered.filter((r) => cache.roots[r.id].status !== 'etymology');

  const lines: string[] = [];
  lines.push('# 词根骨干核验 · 证据表（B-3）');
  lines.push('');
  lines.push('| | |');
  lines.push('| --- | --- |');
  lines.push('| 生成 | `npx tsx scripts/render-root-evidence.ts`（输入：`roots.sample.ts` + `root-etymology.json`）|');
  lines.push(`| 证据 | en.wiktionary.org 词源引文，抓取于 ${cache.meta.generated.slice(0, 10)}（页面缓存 ${Object.keys(cache.pages).length} 页）|`);
  lines.push(`| 覆盖 | 全量 ${ROOTS_SAMPLE.length} 条，按教学 order 升序 |`);
  lines.push('| 签字 | 核验人 ____________ / 日期 ____________ |');
  lines.push('');
  lines.push('## 怎么用这张表');
  lines.push('');
  lines.push('1. **§1**：机器没取到主语言词源的条目，逐条联网搜索补证据（这是你唯一需要主动搜索的部分）。');
  lines.push('2. **§2**：同形/同族对照组，读两边引文判断同源还是异源，勾选结论。');
  lines.push('3. **§3**：逐条把引文与草稿断言比对（originForm / sourceLang / coreImage / family），勾「通过」或写「订正」。');
  lines.push('4. 订正结果回写 `data/roots.sample.ts`；**核验后勿重跑 `draft-root-definitions.ts`**（会覆盖订正）。');
  lines.push('');
  lines.push('> **机器初筛只做三件事**：页面是否存在、匹配 `sourceLang` 的词源章节是否存在、屈折形页是否指向词根原形。');
  lines.push('> 引文本身才是证据；初筛通过 ≠ 核验通过。Wikipedia/Wiktionary 为众包来源，与 A 车道同级——');
  lines.push('> 核验标准是「有引文、可追溯、内部一致」，查不到的可勾「存疑保留」，不必假装确定。');
  lines.push('');
  lines.push('## 统计');
  lines.push('');
  lines.push(`- 抓取状态：${Object.entries(statusCount).map(([s, n]) => `${STATUS_LABEL[s as RootEvidence['status']]} ${n}`).join(' · ')}（共 ${ROOTS_SAMPLE.length}）`);
  lines.push(`- 对照组：同形异义互指自动派生 ${homographGroups.length} 组 + 同族待判人工列出 ${EXTRA_GROUPS.length} 组`);
  lines.push(`- 需定向搜索：${nonEtym.length} 条（见 §1）`);
  lines.push('');

  // ── §1 需定向搜索 ──────────────────────────────────────────────────────
  lines.push('## §1 需人工定向搜索（机器未取到主语言词源）');
  lines.push('');
  if (nonEtym.length === 0) {
    lines.push('（无——全部取到主语言词源）');
    lines.push('');
  } else {
    lines.push('| # | id · order | 状态 | 页面 | 说明 | 建议查询 |');
    lines.push('| --- | --- | --- | --- | --- | --- |');
    nonEtym.forEach((r, i) => {
      const ev = cache.roots[r.id];
      const note = (ev.note ?? ev.error ?? '').replace(/\|/g, '\\|');
      lines.push(`| ${i + 1} | \`${r.id}\` · ${r.order} | ${STATUS_LABEL[ev.status]} | ${refLinks(ev.sources)} | ${note} | ${suggestion(r, ev)} |`);
    });
    lines.push('');
  }

  // ── §2 同形/同族对照 ───────────────────────────────────────────────────
  lines.push('## §2 同形异义 / 同族对照（读引文后裁决）');
  lines.push('');
  lines.push('每组给出各成员的草稿断言与词源引文。');
  lines.push('裁决：**维持拆分**（确为异源/异词）／**合并**（确为同源同词）／**存疑保留**（证据不足，维持现状待后续）。');
  lines.push('');

  const renderGroup = (label: string, ids: string[], kind: string): void => {
    lines.push(`### ${label}`);
    lines.push('');
    lines.push(`> 组类型：${kind}`);
    lines.push('');
    for (const id of ids) {
      const r = byId.get(id)!;
      const ev = cache.roots[r.id];
      const srcMap = sourceByKey(ev, cache);
      lines.push(`#### \`${id}\` · order ${r.order} · ${FAMILY_SECTION[r.family]}`);
      lines.push('');
      lines.push(`- **断言** \`${r.sourceLang}\` · originForm \`${r.originForm}\` · coreImage ${r.coreImage}`);
      lines.push(`- **状态** ${STATUS_LABEL[ev.status]} · 来源 ${refLinks(ev.sources)}`);
      if (ev.note) lines.push(`- **机器说明** ${ev.note}`);
      if (r.verificationNote) lines.push(`- **既有疑问** ${r.verificationNote}`);
      if (ev.etymologies.length > 0) {
        for (const e of ev.etymologies.slice(0, 2)) lines.push(...evidenceBlock(e, GROUP_QUOTE_LIMIT, srcMap.get(etymKey(e))));
      } else {
        lines.push('- **引文** —（见 §1 定向搜索）');
      }
      lines.push('');
    }
    lines.push(`**本组结论** [ ] 维持拆分（异源/异词）　[ ] 合并（同源同词）　[ ] 存疑保留`);
    lines.push('');
    lines.push('**依据（引用引文要点）**：________________________________________________');
    lines.push('');
  };

  homographGroups.forEach((ids, i) => {
    renderGroup(`2.${i + 1} 同形异义拆分复核：${ids.map((x) => `\`${x}\``).join(' ↔ ')}`, ids, '同形异义（homographs 互指派生）');
  });
  EXTRA_GROUPS.forEach((g, i) => {
    renderGroup(`2.${homographGroups.length + i + 1} 同族待判：${g.label}`, g.ids, '同族/同形但未互指（人工列出）');
  });

  // ── §3 全量证据 ────────────────────────────────────────────────────────
  lines.push('## §3 全量词源证据（按教学 order）');
  lines.push('');
  ordered.forEach((r, i) => {
    const ev = cache.roots[r.id];
    const srcMap = sourceByKey(ev, cache);
    const isNew = r.order >= 51;
    lines.push(`### ${i + 1}. \`${r.id}\` · order ${r.order} · ${FAMILY_SECTION[r.family]} · ${isNew ? '扩容' : '起始批次'}`);
    lines.push('');
    lines.push(`- **草稿断言** sourceLang \`${r.sourceLang}\` · originForm \`${r.originForm}\` · coreImage ${r.coreImage} · family \`${r.family}\``);
    lines.push(`- **抓取** ${STATUS_LABEL[ev.status]} · 来源 ${refLinks(ev.sources)}`);
    if (ev.note) lines.push(`- **机器说明** ${ev.note}`);
    if (ev.error) lines.push(`- **错误** ${ev.error}`);
    if (r.verificationNote) lines.push(`- **既有疑问** ${r.verificationNote}`);
    if (ev.etymologies.length > 0) {
      for (const e of ev.etymologies) lines.push(...evidenceBlock(e, QUOTE_LIMIT, srcMap.get(etymKey(e))));
    } else {
      lines.push('- **引文** —（见 §1 定向搜索）');
    }
    lines.push(`- **同形互指** ${r.homographs && r.homographs.length > 0 ? r.homographs.join(' ｜ ') : '—'}`);
    lines.push('- **核验结论** [ ] 通过　[ ] 订正：____________________________　[ ] 存疑保留：________________');
    lines.push('');
  });

  lines.push('---');
  lines.push('');
  lines.push('*由 `scripts/render-root-evidence.ts` 生成；引文抽取自 `scripts/fetch-root-etymology.ts` 的页面缓存。*');
  lines.push('');

  await mkdir(CACHE_DIR, { recursive: true });
  await writeFile(OUT, lines.join('\n'), 'utf8');
  console.log(`证据表 → ${OUT}`);
  console.log(`  ${lines.length} 行 | 覆盖 ${ROOTS_SAMPLE.length}/${ROOTS_SAMPLE.length} 条 | 对照组 ${homographGroups.length}+${EXTRA_GROUPS.length} | 需搜索 ${nonEtym.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
