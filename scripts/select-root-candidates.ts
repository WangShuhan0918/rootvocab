/**
 * Pipeline B-1：候选筛选 → 新词条目（打分 + 处置，不写定义）
 *   npx tsx scripts/select-root-candidates.ts
 *
 * 输入：data/cache/root-candidates.json（B-0 抽取）
 *       data/roots.sample.ts（现有 54 条，用于同形异义标注与合并校验）
 * 输出：data/cache/root-selected.json（选中条目 + 处置报告）
 *
 * 处置五类（行级，不按拼写一刀切）：
 *  1. PREFIX  —— 义项拆分（逗号/分号）后「全部」是语法关系（方向/位置/否定/
 *                 伴随/序列/评价/分配）且 primary ≤8 字母 → 前缀行，不建词根节点
 *                 （WordCard 的 decomposition 已自带 prefix coreImage，
 *                  rootIds 只引词根；batch-1：homo=prefix, rootIds=['gen']）
 *  2. MERGE   —— 与现有条目同源（同拼写 / 词干变体 / 词元），并入现有 id
 *  3. GROUP   —— Wikipedia 分列但应合成一个教学条目（显式清单）
 *  4. LOWVAL  —— 尾审判定的低值行（分类学名为主 / 专名 / 自由词 / 列错位）
 *  5. 保留    —— 其余行；同 primary 同义项 → 取高分行；异义项 → 同形异义簇
 *                全部保留、共享 order；FORCE_IN 行强制入选
 *
 * 打分（选择排序用，非词源判断）：
 *   academicCount*3 + min(examples,10) + 有具名原形?4:0
 *   - longCount*3 - taxaOnly?8 - langAmbiguous?6
 *
 * 预算：现有 54 + 新增 246 = 300（整簇入选，放不进剩余预算的簇跳过）。
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { RootCandidate, OriginForm } from './extract-root-candidates';
import { ROOTS_BASE } from '../data/roots.sample';

const CANDIDATES = path.join(__dirname, '..', 'data', 'cache', 'root-candidates.json');
const OUT = path.join(__dirname, '..', 'data', 'cache', 'root-selected.json');

const EXISTING_COUNT = ROOTS_BASE.length; // 54
const BUDGET_NEW = 246; // 300 - 54

/** ── 1. 前缀判定：义项部件全为语法关系 ───────────────────── */
// re.X 下字面空格会被吞掉，故用精确 Set 而非正则
const REL_PART = new Set([
  'away', 'away from', 'toward', 'towards', 'against', 'before', 'after', 'behind',
  'under', 'underneath', 'below', 'beneath', 'over', 'above', 'upon', 'with', 'without',
  'together', 'apart', 'through', 'throughout', 'across', 'around', 'about', 'between',
  'among', 'within', 'into', 'inside', 'outside', 'beyond', 'near', 'beside', 'not', 'no',
  'never', 'un-', 'negation', 'opposite', 'again', 'anew', 'back', 'backward', 'backwards',
  'forth', 'forward', 'out', 'up', 'down', 'off', 'instead', 'instead of', 'on behalf of',
  'on the side of', 'half', 'self', 'same', 'other', 'another', 'one another', 'both', 'all',
  'each', 'every', 'many', 'much', 'twice', 'during', 'because of', 'whereas', 'whereby',
  'alone', 'far', 'complete', 'separate', 'on this side of', 'at the farthest point',
  'thoroughly', 'to', 'from', 'in', 'on', 'at', 'by', 'for', 'per', 'via', 'new in',
  'resembling', 'equal', 'good', 'bad',
  // 2026-11 尾审补：D#8 de「removing」、A#58 ant「opposed to / preventive」、
  // A#102 aut「directed from within」——batch-1 证实 de=prefix
  'removing', 'opposed to', 'preventive', 'directed from within',
  // A#16 ad：义项是转述短语而非单词，故补入；ad- 在英语中纯前缀无词根用法
  'movement to or toward', 'in addition to',
]);

/** 义项看着像前缀、实为词根的行（教学上必须保留） */
const AFFIX_OVERRIDES = new Set(['D#45', 'P#22', 'I#29', 'S#188', 'A#35']);

function meaningParts(meaning: string): string[] {
  // 逗号/分号都算义项分隔（A#102 aut 用分号）
  return meaning
    .split(/[,;]/)
    .map((p) => p.replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+/g, ' ').trim().toLowerCase())
    .filter(Boolean);
}

function isPrefixRow(c: RootCandidate): boolean {
  if (AFFIX_OVERRIDES.has(c.rowRef)) return false;
  if (c.primary.length > 8) return false;
  const parts = meaningParts(c.meaning);
  return parts.length > 0 && parts.every((p) => REL_PART.has(p));
}

/** ── 2. 并入现有条目（行 → 现有 id） ───────────────────── */
const MERGE_TARGET: Record<string, string> = {
  'A#67': 'aqu', 'C#66': 'chron', 'C#109': 'corp', 'C#39': 'cess',
  'D#30': 'dict', 'D#54': 'duct', 'F#4': 'fac', 'F#47': 'form',
  'G#13': 'gen', 'G#14': 'gen', 'G#35': 'cog', 'G#37': 'gress',
  'L#49': 'log', 'L#51': 'loq', 'L#52': 'luc', 'M#12': 'man',
  'M#31': 'ment-measure', 'M#32': 'ment', 'M#57': 'mit', 'N#6': 'nas',
  'N#7': 'nat', 'N#28': 'noc-harm', 'N#33': 'nom', 'N#44': 'nov',
  'O#53': 'op', 'O#64': 'ora', 'O#65': 'ora', 'O#77': 'orth',
  'P#35': 'path', 'P#51': 'pel', 'P#55': 'pend', 'P#80': 'phane',
  'P#91': 'phon', 'P#174': 'port', 'P#188': 'press', 'R#45': 'rupt',
  'S#36': 'sco', 'S#40': 'sci', 'S#48': 'scrib', 'S#139': 'spect',
  'S#156': 'spir', 'S#200': 'struct', 'T#35': 'terr', 'T#72': 'tract',
  'V#25': 'ver', 'V#26': 'verb', 'V#29': 'vern', 'V#30': 'vers',
  'V#41': 'vid', 'V#62': 'voc',
};

/** ── 3. 显式合成组：多行 → 一个教学条目 ─────────────────── */
const MERGE_GROUPS: string[][] = [['N#17', 'N#31']];

/** ── 4. 强制入选：现有拼写的高价值同形异义/前缀例外姊妹条目 ── */
// A#35 ali（alias/alibi/alien/alter/altruism）、I#29 iter（again）、
// S#188 stingu（apart，distinction/distinguish）：三者是 AFFIX_OVERRIDES，
// 不强制则会被 246 预算挤出，override 形同虚设
const FORCE_IN = new Set([
  'M#9', 'M#10', 'M#11', 'M#58', 'N#31',
  'A#35', 'I#29', 'S#188',
  // S#41 scind/sciss：现有 sci 条目已写「sci(scindere 切) —— 见 sciss」，
  // 此次扩容须兑现该预告，否则为悬空互指；rescind/scissors 亦属进阶词
  'S#41',
]);

/**
 * 与现有条目的额外同形异义关系（拼写不直接相撞，靠预告/词族判定）。
 * 例：scind/sciss 与现有 sci(scire 知道) 是同形异义，但 variants 不含 'sci'，
 * 故 siblingOfExisting 自动检测不到，需显式登记以互指。
 */
const EXTRA_EXISTING_SIBLING: Record<string, string> = {
  'S#41': 'sci',
};

/** ── 4b. 低值行排除（尾审判定，不入预算） ───────────────── */
// N#39 not「south」：几乎全分类学名；P#17 pan「Pan」：专名/神名，与 pan「all」
// 撞车且仅 panic 一例；S#183 stich「tunic」：孤例 sticharion；
// C#131 cry「wail」：自由词非词根；L#40 line「smear」：例词列实为 delere 词族
// （Wikipedia 列错位，D#13 del 亦不在候选）；U#17 ur「tail」：分类学名为主
const EXCLUDE_LOW_VALUE = new Set(['N#39', 'P#17', 'S#183', 'C#131', 'L#40', 'U#17']);

// ── 打分 ──────────────────────────────────────────────────
function score(c: RootCandidate): number {
  const hasNamedOrigin = c.originForms.some((o) => o.lang && o.form);
  return (
    c.academicCount * 3 +
    Math.min(c.examples.length, 10) +
    (hasNamedOrigin ? 4 : 0) -
    c.longCount * 3 -
    (c.taxaOnly ? 8 : 0) -
    (c.langAmbiguous ? 6 : 0)
  );
}

// ── 输出条目 ──────────────────────────────────────────────
export interface SelectedEntry {
  /** 入选序（分数降序） */
  selectionRank: number;
  score: number;
  /** 主回溯键 */
  rowRef: string;
  /** 合成组时的全部来源行 */
  mergedRowRefs: string[];
  primary: string;
  variants: string[];
  meaning: string;
  sourceLang: string;
  rawLang: string;
  originForms: OriginForm[];
  etymologyRaw: string;
  examples: string[];
  academicCount: number;
  longCount: number;
  taxaOnly: boolean;
  langAmbiguous: boolean;
  /** 同拼写异义项的姊妹行（同簇） */
  homographRowRefs: string[];
  /** 拼写/变体与现有条目相撞 → 建 id 时须互指 homographs */
  siblingOfExisting: string[];
}

interface RowCollapsed extends SelectedEntry {
  _meaningKey: string;
}

function normMeaning(m: string): string {
  return m.replace(/\s+/g, ' ').trim().toLowerCase();
}

function toEntry(c: RootCandidate): RowCollapsed {
  return {
    selectionRank: 0,
    score: score(c),
    rowRef: c.rowRef,
    mergedRowRefs: [c.rowRef],
    primary: c.primary,
    variants: c.variants,
    meaning: c.meaning,
    sourceLang: c.sourceLang,
    rawLang: c.rawLang,
    originForms: c.originForms,
    etymologyRaw: c.etymologyRaw,
    examples: c.examples,
    academicCount: c.academicCount,
    longCount: c.longCount,
    taxaOnly: c.taxaOnly,
    langAmbiguous: c.langAmbiguous,
    homographRowRefs: [],
    siblingOfExisting: [],
    _meaningKey: normMeaning(c.meaning),
  };
}

function unionBy<T>(lists: T[][], key: (t: T) => string): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const list of lists) {
    for (const t of list) {
      const k = key(t);
      if (!seen.has(k)) {
        seen.add(k);
        out.push(t);
      }
    }
  }
  return out;
}

function buildGroupEntry(rows: RootCandidate[]): RowCollapsed {
  // 代表行：其 primary 出现在姊妹行变体中的那条（规范拼写），否则取有语言标注者
  // 例：N#31 primary 'nom' ∈ N#17.variants['nem','nom'] → 代表 = N#31
  const rep =
    rows.find(
      (r) => r.sourceLang && rows.some((o) => o !== r && o.variants.includes(r.primary)),
    ) ??
    rows.find((r) => r.sourceLang) ??
    rows[0];
  const e = toEntry(rep);
  e.mergedRowRefs = rows.map((r) => r.rowRef);
  // 代表行变体在前（与 primary 一致），其余行变体去重追加
  e.variants = [
    ...new Set([rep.variants, ...rows.filter((r) => r !== rep).map((r) => r.variants)].flat()),
  ];
  e.originForms = unionBy(
    rows.map((r) => r.originForms),
    (o) => `${o.lang}:${o.form}`,
  );
  e.examples = unionBy(
    rows.map((r) => r.examples.map((w) => [w] as string[])),
    (w) => w[0].toLowerCase(),
  ).flat();
  e.academicCount = Math.max(...rows.map((r) => r.academicCount));
  e.longCount = Math.max(...rows.map((r) => r.longCount));
  e.taxaOnly = rows.every((r) => r.taxaOnly);
  e.langAmbiguous = rows.some((r) => r.langAmbiguous);
  e.score = Math.max(...rows.map(score));
  e._meaningKey = normMeaning(e.meaning);
  return e;
}

async function main(): Promise<void> {
  const raw = await readFile(CANDIDATES, 'utf8');
  const candidates = JSON.parse(raw) as RootCandidate[];
  const byRef = new Map(candidates.map((c) => [c.rowRef, c]));

  const existingIds = new Set(ROOTS_BASE.map((r) => r.id));
  for (const [ref, target] of Object.entries(MERGE_TARGET)) {
    if (!existingIds.has(target)) console.warn(`⚠ MERGE 目标不存在: ${ref} → ${target}`);
    if (!byRef.has(ref)) console.warn(`⚠ MERGE 源行不存在: ${ref}`);
  }

  // ── 分类 ────────────────────────────────────────────────
  const excludedEmpty: string[] = [];
  const excludedPrefix: string[] = [];
  const excludedLowValue: string[] = [];
  const mergedRows: string[] = [];
  const groupRefs = new Set(MERGE_GROUPS.flat());
  const eligible: RootCandidate[] = [];

  for (const c of candidates) {
    if (!c.meaning.trim() || !c.sourceLang.trim()) {
      excludedEmpty.push(c.rowRef);
      continue;
    }
    if (c.rowRef in MERGE_TARGET) {
      mergedRows.push(c.rowRef);
      continue;
    }
    if (groupRefs.has(c.rowRef)) continue; // 由合成组处理
    if (isPrefixRow(c)) {
      excludedPrefix.push(c.rowRef);
      continue;
    }
    if (EXCLUDE_LOW_VALUE.has(c.rowRef)) {
      excludedLowValue.push(c.rowRef);
      continue;
    }
    eligible.push(c);
  }

  // ── 合成组 ──────────────────────────────────────────────
  const entries: RowCollapsed[] = eligible.map(toEntry);
  for (const group of MERGE_GROUPS) {
    const rows = group.map((r) => byRef.get(r)).filter((x): x is RootCandidate => !!x);
    if (rows.length > 0) entries.push(buildGroupEntry(rows));
  }

  // ── 同 primary 分簇：同义项合并取高分，异义项保留为同形异义 ──
  const byPrimary = new Map<string, RowCollapsed[]>();
  for (const e of entries) {
    const list = byPrimary.get(e.primary) ?? [];
    list.push(e);
    byPrimary.set(e.primary, list);
  }

  const clusters: RowCollapsed[][] = [];
  for (const [, list] of byPrimary) {
    const byMeaning = new Map<string, RowCollapsed[]>();
    for (const e of list) {
      const m = byMeaning.get(e._meaningKey) ?? [];
      m.push(e);
      byMeaning.set(e._meaningKey, m);
    }
    const survivors: RowCollapsed[] = [];
    for (const [, same] of byMeaning) {
      same.sort((a, b) => b.score - a.score);
      survivors.push(same[0]); // 同义重复：取最高分行
    }
    survivors.sort((a, b) => b.score - a.score);
    if (survivors.length > 1) {
      const refs = survivors.map((s) => s.rowRef);
      for (const s of survivors) s.homographRowRefs = refs.filter((r) => r !== s.rowRef);
    }
    clusters.push(survivors);
  }

  // 与现有拼写相撞的标注（建 id 时须互指）
  const existingSpellings = new Set(ROOTS_BASE.map((r) => r.spelling));
  for (const c of clusters) {
    for (const e of c) {
      const auto = e.variants.filter((v) => existingSpellings.has(v));
      const extra = EXTRA_EXISTING_SIBLING[e.rowRef] ? [EXTRA_EXISTING_SIBLING[e.rowRef]] : [];
      e.siblingOfExisting = [...new Set([...auto, ...extra])].sort();
    }
  }

  // ── 选簇：强制 + 分数降序，整簇入选直至新增 = 246 ───────
  const forcedClusters: RowCollapsed[][] = [];
  const rankedClusters: RowCollapsed[][] = [];
  for (const c of clusters) {
    if (c.some((e) => FORCE_IN.has(e.rowRef) || e.mergedRowRefs.some((r) => FORCE_IN.has(r)))) {
      forcedClusters.push(c);
    } else {
      rankedClusters.push(c);
    }
  }
  rankedClusters.sort((a, b) => b[0].score - a[0].score);

  // 强制簇在最前（完整性优先）；其后按分数降序整簇入选，
  // 放不进剩余预算的簇跳过而非截断，使新增恰好等于预算（54+246=300）
  const selectedClusters = [...forcedClusters, ...rankedClusters];
  const selected: RowCollapsed[] = [];
  for (const c of forcedClusters) selected.push(...c);
  for (const c of rankedClusters) {
    if (selected.length >= BUDGET_NEW) break;
    if (selected.length + c.length > BUDGET_NEW) continue; // 整簇入选，放不下则让位
    selected.push(...c);
  }
  const cutoff = selected.length; // 入选条目数（含簇内姊妹）

  // 分数全局排序赋 selectionRank
  selected.sort((a, b) => b.score - a.score || a.rowRef.localeCompare(b.rowRef));
  selected.forEach((e, i) => {
    e.selectionRank = i + 1;
  });
  // 同簇字段按新顺序同步
  for (const c of clusters) {
    const inSel = c.filter((e) => selected.includes(e));
    const refs = inSel.map((e) => e.rowRef);
    for (const e of inSel) e.homographRowRefs = refs.filter((r) => r !== e.rowRef);
  }

  const outEntries: SelectedEntry[] = selected.map(({ _meaningKey, ...rest }) => rest);

  const meta = {
    source: 'Wikipedia "List of Greek and Latin roots in English" (CC BY-SA)',
    extractedFrom: 'data/cache/root-candidates.json',
    generatedBy: 'scripts/select-root-candidates.ts',
    existingCount: EXISTING_COUNT,
    budgetNew: BUDGET_NEW,
    scoreFormula:
      'academicCount*3 + min(examples,10) + (有具名原形?4) - longCount*3 - (taxaOnly?8) - (langAmbiguous?6)',
    counts: {
      candidates: candidates.length,
      excludedEmptyMeaningOrLang: excludedEmpty.length,
      excludedPrefix: excludedPrefix.length,
      excludedLowValue: excludedLowValue.length,
      overrideKeptAsRoot: [...AFFIX_OVERRIDES].filter((r) => byRef.has(r)).length,
      mergedIntoExisting: mergedRows.length,
      mergeGroups: MERGE_GROUPS.length,
      eligibleRows: eligible.length,
      clusters: clusters.length,
      homographClusters: clusters.filter((c) => c.length > 1).length,
      forcedClusters: forcedClusters.length,
      selectedClusters: selectedClusters.filter((c) => c.some((e) => selected.includes(e))).length,
      selectedEntries: outEntries.length,
      totalRootsAfter: EXISTING_COUNT + outEntries.length,
      siblingOfExistingEntries: outEntries.filter((e) => e.siblingOfExisting.length > 0).length,
      taxaOnlyInSelection: outEntries.filter((e) => e.taxaOnly).length,
      langAmbiguousInSelection: outEntries.filter((e) => e.langAmbiguous).length,
    },
    excludedPrefixRefs: excludedPrefix,
    excludedLowValueRefs: excludedLowValue,
    mergedIntoExisting: Object.entries(MERGE_TARGET)
      .map(([rowRef, target]) => ({ rowRef, target }))
      .sort((a, b) => a.rowRef.localeCompare(b.rowRef)),
    mergeGroups: MERGE_GROUPS,
  };

  await writeFile(OUT, `${JSON.stringify({ meta, entries: outEntries }, null, 2)}\n`, 'utf8');

  // ── 体检报告 ────────────────────────────────────────────
  console.log('候选处置：');
  console.log(`  候选总行：${candidates.length}`);
  console.log(`  排除（空义项/空语言）：${excludedEmpty.length}`);
  console.log(`  排除（前缀行）：${excludedPrefix.length}（例外保留 ${AFFIX_OVERRIDES.size}）`);
  console.log(`  排除（低值行）：${excludedLowValue.length} ${excludedLowValue.join(' ')}`);
  console.log(`  并入现有条目：${mergedRows.length}`);
  console.log(`  显式合成组：${MERGE_GROUPS.map((g) => g.join('+')).join(' / ')}`);
  console.log(`  可选行：${eligible.length} → 分簇 ${clusters.length}（同形异义簇 ${meta.counts.homographClusters}）`);
  console.log(`\n入选：${outEntries.length} 新条目（强制簇 ${forcedClusters.length}，预算 ${BUDGET_NEW}）`);
  console.log(`  词根总数：${EXISTING_COUNT} + ${outEntries.length} = ${meta.counts.totalRootsAfter}`);
  console.log(`  与现有拼写相撞的姊妹条目：${meta.counts.siblingOfExistingEntries}`);
  console.log(`  分数区间：${outEntries[0]?.score} ~ ${outEntries[outEntries.length - 1]?.score}（入选最低分 ${cutoff > 0 ? outEntries[cutoff - 1]?.score : '-'}）`);
  console.log(`  taxaOnly 入选：${meta.counts.taxaOnlyInSelection} / 语言歧义入选：${meta.counts.langAmbiguousInSelection}`);

  console.log('\n与现有拼写相撞的入选条目（建 id 时须互指 homographs）：');
  for (const e of outEntries.filter((x) => x.siblingOfExisting.length > 0)) {
    console.log(
      `  ${e.rowRef.padEnd(6)} ${e.primary.padEnd(8)} → ${e.siblingOfExisting.join(',')}  ${JSON.stringify(e.meaning.slice(0, 34))}  acad=${e.academicCount}`,
    );
  }

  console.log('\n入选 Top 30：');
  for (const e of outEntries.slice(0, 30)) {
    console.log(`  #${String(e.selectionRank).padStart(3)} ${e.rowRef.padEnd(6)} ${e.primary.padEnd(9)} ${JSON.stringify(e.meaning.slice(0, 36))} acad=${e.academicCount} score=${e.score}`);
  }
  console.log('\n入选末位 15（质量抽查）：');
  for (const e of outEntries.slice(-15)) {
    console.log(`  #${String(e.selectionRank).padStart(3)} ${e.rowRef.padEnd(6)} ${e.primary.padEnd(9)} ${JSON.stringify(e.meaning.slice(0, 36))} ex=${e.examples.slice(0, 3).join('/')} acad=${e.academicCount} score=${e.score}`);
  }

  console.log(`\n写出 ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
