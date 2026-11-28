/**
 * Pipeline B-0：解析 Wikipedia 词根表 → 候选记录（抽取，不解读）
 *   npx tsx scripts/extract-root-candidates.ts
 *
 * 输入：data/cache/root-pages/{A..Z}.json
 *   —— en.wikipedia.org action=parse prop=wikitext 的原始响应，已抓取入库作证据。
 * 输出：data/cache/root-candidates.json
 *   —— 结构化候选行，供 select-root-candidates.ts 筛选。
 *
 * 与 A 车道（fetch-etymology.ts）同构的纪律：
 *  - 只做结构解析，不做任何词源判断；originForm/coreImage 的对错由 B 车道核验
 *  - 每条候选保留 letter / rowIndex / rowId，可回溯到来源表行
 *  - 来源是 Wikipedia「List of Greek and Latin roots in English」（CC BY-SA），
 *    属转述性清单而非一手词源文献，只作骨架候选，不作核验依据
 *
 * 来源表列：Root | Meaning in English | Origin language | Etymology | English examples
 */
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const CACHE_DIR = path.join(__dirname, '..', 'data', 'cache');
const PAGES_DIR = path.join(CACHE_DIR, 'root-pages');
const OUT = path.join(CACHE_DIR, 'root-candidates.json');

/** 来源表给出的 Origin language 文本，保留原样以便回溯 */
type RawLang = string;

export interface OriginForm {
  lang: RawLang; // "Latin" | "Ancient Greek" | ...
  form: string;
}

export interface RootCandidate {
  /** 回溯键：`A#3`（第 3 个数据行） */
  rowRef: string;
  /** 来源表 |- id="ac1-" 的锚点，同形异义行靠它区分 */
  rowId?: string;
  letter: string;
  /** Root 列的全部粗体变体，已去连字符、小写：["ab","a","abs","au"] */
  variants: string[];
  /** 规范化主拼写（variants[0]） */
  primary: string;
  /** Meaning in English 列，纯文本 */
  meaning: string;
  /** Origin language 列，原样文本（"Greek"/"Latin from Greek"...） */
  rawLang: RawLang;
  /** 归一化后的来源语言；复合值取首语言，歧义置 langAmbiguous */
  sourceLang: string;
  langAmbiguous: boolean;
  /** Etymology 列解析出的原语言词形 */
  originForms: OriginForm[];
  /** Etymology 列纯文本，供 B 核验回溯 */
  etymologyRaw: string;
  /** English examples 列解析出的英文例词（去粗体/链接标记） */
  examples: string[];
  /** 例词中 7–16 字母的「学术长相」词数，选择排序用 */
  academicCount: number;
  /** 例词中 >16 字母的超长词数（多为生物分类名，扣分） */
  longCount: number;
  /** 例词全部为斜体生物名的行（无普通英文例词） */
  taxaOnly: boolean;
}

const SOURCE_LANG_NORMALIZE: Record<string, string> = {
  Latin: 'Latin',
  Greek: 'Ancient Greek',
  'Ancient Greek': 'Ancient Greek',
  'Old English': 'Old English',
  'Old French': 'Old French',
  'Proto-Indo-European': 'Proto-Indo-European',
};

/** 取来源语言的首语言并标记歧义（"Latin from Greek" → Latin） */
function normalizeLang(raw: string): { lang: string; ambiguous: boolean } {
  const t = raw.trim();
  if (SOURCE_LANG_NORMALIZE[t]) return { lang: SOURCE_LANG_NORMALIZE[t], ambiguous: false };
  const first = t.split(/[\s,/]/)[0] ?? t;
  const lang = SOURCE_LANG_NORMALIZE[first] ?? t;
  return { lang, ambiguous: true };
}

/** 去 [[目标|显示]] / [[目标]] 链接，保留显示文本；无显示参数时保留目标名 */
function stripLinks(text: string): string {
  return text.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/g, (_m, t: string, d?: string) =>
    (d ?? t).trim(),
  );
}

/** 去模板（非嵌套，来源表单元格内模板基本不嵌套） */
function stripTemplates(text: string): string {
  return text.replace(/\{\{[^{}]*\}\}/g, '');
}

/** 清理为纯文本：链接→显示、模板→空、标记符去除、压缩空白 */
function plainText(text: string): string {
  let s = stripLinks(text);
  s = stripTemplates(s);
  s = s.replace(/<ref[^>]*\/?>/gi, '').replace(/<\/?[^>]+>/g, '');
  s = s.replace(/'{2,5}/g, '');
  s = s.replace(/&[a-z]+;|&#\d+;/gi, ' ');
  s = s.replace(/\s+/g, ' ').trim();
  return s;
}

/** Root 列 → 变体列表。优先取粗体内层（链接型如 '''[[#ac1-|acr-]]''' 取显示文本） */
function parseVariants(cell: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  // '''[[#anchor|display]]''' 或 '''display'''
  const re = /'{3}\s*(?:\[\[(?:#[^\]|]*\|)?([^\]]+)\]\]|([^']+?))\s*'{3}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(cell)) !== null) {
    // 粗体内容可能仍包着 {{nowrap|-spic-}} 或 [[链接]]；
    // nowrap 先解包保留内容，其余模板再剥除
    const inner = (m[1] ?? m[2] ?? '').replace(/\{\{\s*nowrap\s*\|([^{}]*)\}\}/g, '$1');
    const raw = plainText(inner).trim();
    const v = raw.toLowerCase().replace(/^[-–—]+/, '').replace(/[-\s]+$/g, '').trim();
    if (v && !seen.has(v)) {
      seen.add(v);
      out.push(v);
    }
  }
  if (out.length > 0) return out;
  // 兜底：无粗体标记，按逗号拆纯文本
  const fallback = plainText(cell);
  for (const part of fallback.split(',')) {
    const v = part.trim().toLowerCase().replace(/[-\s]+$/g, '');
    if (v && !seen.has(v)) {
      seen.add(v);
      out.push(v);
    }
  }
  return out;
}

/** Etymology 列 → 原语言词形（跳过 grc-transl 转写副本） */
function parseOriginForms(cell: string): OriginForm[] {
  const out: OriginForm[] = [];
  const seen = new Set<string>();
  const LANG_TO_NAME: Record<string, string> = {
    la: 'Latin',
    grc: 'Ancient Greek',
    en: 'English',
    fro: 'Old French',
    ang: 'Old English',
    'gem-pro': 'Proto-Germanic',
    'ine-pro': 'Proto-Indo-European',
    'ine/pro': 'Proto-Indo-European',
  };
  const re = /\{\{\s*(?:wikt-lang|lang|wikt-recon)\s*\|\s*([a-z\-\/]+)\s*\|\s*([^}|]+)(?:\|[^}]*)?\}\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(cell)) !== null) {
    const code = m[1].trim();
    const form = (m[2] ?? '').trim();
    if (!form || code === 'en') continue;
    const lang = LANG_TO_NAME[code] ?? code;
    const key = `${lang}:${form}`;
    if (!seen.has(key)) {
      seen.add(key);
      out.push({ lang, form });
    }
  }
  if (out.length === 0) {
    // 无模板的裸词形（如 `ἄμαθος (amathos)`），清理后整体作为一条
    const bare = plainText(cell);
    if (bare) out.push({ lang: '', form: bare });
  }
  return out;
}

/** English examples 列 → 例词列表 */
function parseExamples(cell: string): { examples: string[]; taxaOnly: boolean } {
  // 先记录斜体包裹（''x''，不含三连撇）是否覆盖全部例词
  const hasItalic = /''(?!')[^']+''/.test(cell);
  let s = stripLinks(cell);
  // wikt-lang|en|term|term 之类保留显示项
  s = s.replace(/\{\{\s*wikt-lang\s*\|\s*en\s*\|\s*([^}|]+)(?:\|[^}]*)?\}\}/g, (_m, t: string) => t);
  s = stripTemplates(s);
  s = s.replace(/<ref[^>]*\/?>/gi, '').replace(/<\/?[^>]+>/g, '');
  s = s.replace(/'{2,5}/g, '');
  const rawParts = s.split(/[,;]/);
  const seen = new Set<string>();
  const examples: string[] = [];
  for (const p of rawParts) {
    const w = p
      .replace(/\s*\([^)]*\)\s*$/, '')
      .replace(/[.·]+$/g, '')
      .trim();
    if (w && /^[A-Za-z][A-Za-z\- ]*$/.test(w) && !seen.has(w.toLowerCase())) {
      seen.add(w.toLowerCase());
      examples.push(w);
    }
  }
  const taxaOnly = examples.length > 0 && hasItalic && examples.every((w) => w.length > 9);
  return { examples, taxaOnly };
}

/** 提取 |- 行：attrs(id) + 行体；行体止于下一 |- 或 |} */
function splitTableRows(body: string): { rowId?: string; body: string }[] {
  const rows: { rowId?: string; body: string }[] = [];
  const re = /^\|-([^\n]*)\n([\s\S]*?)(?=^\|-|\|}\s*$)/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body)) !== null) {
    const attrs = m[1] ?? '';
    const idM = attrs.match(/id="([^"]+)"/);
    rows.push({ rowId: idM?.[1], body: m[2] ?? '' });
  }
  return rows;
}

/** 行体 → 5 列单元格。只按 || 分割，模板内的单 | 不受影响 */
function splitCells(rowBody: string): string[] {
  let s = rowBody.replace(/\n/g, '\n');
  // 首单元格形如 `\n| value`：去掉行首定位符，避免被误当分隔符
  s = s.replace(/^\s*\|\s?/, '');
  // 其余换行起始的 `| ` 也是新单元格（罕见写法），归一为 ||
  s = s.replace(/^\|\s?/gm, '||');
  return s.split(/\s*\|\|\s*/).map((c) => c.trim());
}

async function parsePage(letter: string, wikitext: string): Promise<RootCandidate[]> {
  const start = wikitext.indexOf('{|');
  if (start < 0) return [];
  // 表尾必须按行首 |} 定位：indexOf('|}') 会误中 {{wikt-lang|la|rārus|}} 里的子串
  const endMatch = /^\|}/m.exec(wikitext.slice(start));
  if (!endMatch) return [];
  const end = start + endMatch.index + endMatch[0].length;
  let body = wikitext.slice(start, end);
  // 先剥 ref 再解析，避免 ref 内的 || 污染单元格边界
  body = body.replace(/<ref[^>]*>[\s\S]*?<\/ref>/gi, '');
  body = body.replace(/<ref[^>]\/?\s*>/gi, '');

  const out: RootCandidate[] = [];
  const rows = splitTableRows(body);
  let rowIndex = 0;
  for (const row of rows) {
    rowIndex += 1;
    const cells = splitCells(row.body);
    if (cells.length < 5) continue; // 表头行或畸形行
    const [rootCell, meaningCell, langCell, etymCell, exCell] = cells;

    const variants = parseVariants(rootCell);
    if (variants.length === 0) continue;

    const meaning = plainText(meaningCell);
    const rawLang = (langCell ?? '').trim();
    const { lang: sourceLang, ambiguous } = normalizeLang(rawLang);
    const originForms = parseOriginForms(etymCell ?? '');
    const etymologyRaw = plainText(etymCell ?? '');
    const { examples, taxaOnly } = parseExamples(exCell ?? '');

    const academicCount = examples.filter((w) => {
      const len = w.replace(/\s/g, '').length;
      return len >= 7 && len <= 16;
    }).length;
    const longCount = examples.filter((w) => w.replace(/\s/g, '').length > 16).length;

    out.push({
      rowRef: `${letter}#${rowIndex}`,
      rowId: row.rowId,
      letter,
      variants,
      primary: variants[0],
      meaning,
      rawLang,
      sourceLang,
      langAmbiguous: ambiguous,
      originForms,
      etymologyRaw,
      examples,
      academicCount,
      longCount,
      taxaOnly,
    });
  }
  return out;
}

async function main(): Promise<void> {
  const files = (await readdir(PAGES_DIR)).filter((f) => /^[A-Z]\.json$/.test(f)).sort();
  const candidates: RootCandidate[] = [];
  const parseErrors: string[] = [];

  for (const file of files) {
    const letter = file[0];
    const raw = await readFile(path.join(PAGES_DIR, file), 'utf8');
    let wikitext: string;
    try {
      const parsed = JSON.parse(raw) as { parse?: { wikitext?: string } };
      wikitext = parsed.parse?.wikitext ?? '';
    } catch (e) {
      parseErrors.push(`${file}: ${String(e)}`);
      continue;
    }
    if (!wikitext) {
      parseErrors.push(`${file}: 无 wikitext（页面不存在，如 W/Y）`);
      continue;
    }
    const pageCandidates = await parsePage(letter, wikitext);
    candidates.push(...pageCandidates);
    console.log(`${letter}: ${pageCandidates.length} 候选行`);
  }

  await mkdir(CACHE_DIR, { recursive: true });
  await writeFile(OUT, `${JSON.stringify(candidates, null, 2)}\n`, 'utf8');

  // 体检报告
  const withOrigin = candidates.filter((c) => c.originForms.length > 0 && c.originForms[0].lang).length;
  const noExamples = candidates.filter((c) => c.examples.length === 0).length;
  const ambiguous = candidates.filter((c) => c.langAmbiguous).length;
  const langKinds = new Set(candidates.map((c) => c.sourceLang));

  console.log(`\n候选总计：${candidates.length}`);
  console.log(`  含原语言词形：${withOrigin} / 缺词形：${candidates.length - withOrigin}`);
  console.log(`  无例词：${noExamples} / 语言歧义：${ambiguous}`);
  console.log(`  sourceLang 取值：${[...langKinds].join(', ')}`);
  if (parseErrors.length > 0) {
    console.log(`\n未解析（${parseErrors.length}）：`);
    for (const e of parseErrors) console.log(`  ${e}`);
  }
  console.log(`\n写出 ${OUT}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
