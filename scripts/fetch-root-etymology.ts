/**
 * Pipeline B-3 证据抽取：词根原形 → Wiktionary 词源引文（只抽取，不解读）
 *   npx tsx scripts/fetch-root-etymology.ts [--force] [--limit=N]
 * 输入：data/roots.sample.ts（全量词根，取 id / sourceLang / originForm）
 * 输出：data/cache/root-etymology.json
 *         pages：页面级引文缓存（按请求标题，断点续跑）
 *         roots：逐条解析结果（状态 / 选用页面 / 匹配语言的词源引文）
 *
 * 与 A 车道 scripts/fetch-etymology.ts 同一证据等级与设计约束：
 *  - 只存 Wiktionary 原文（渲染文本 + 词源 wikitext），解读留给独立步骤
 *  - 机器只做三件事：页面是否存在、匹配语言的词源章节是否存在、
 *    屈折形条目是否指向词根原形（form-of → lemma，跟随至多一层）
 *  - 断点续跑：成功页与 missingtitle 入缓存；网络/429 错误下次重试
 *  - 已确认的 Wiktionary 事实（探查所得）：拉丁词条标题不带长音符号
 *    （vīrus→virus），不定式常为屈折形页（movere 无词源、指向 moveo）；
 *    希腊语源词实际用希腊字母建页（logos→λόγος），草稿中的转写词形经
 *    EXTRA_CANDIDATES 补查（2026-11-29 用 action=query 批量核对）
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import type { RootDefinition, SourceLanguage } from '../src/types/schema';

const API = 'https://en.wiktionary.org/w/api.php';
const CACHE_DIR = path.join(__dirname, '..', 'data', 'cache');
const OUT = path.join(CACHE_DIR, 'root-etymology.json');
const UA = 'RootVocab/0.1 (personal vocabulary study project)';
const SLEEP_MS = 3000; // 基准间隔 20 请求/分钟；实测该 IP 限额更低时由 429 自适应拉长
const MAX_ATTEMPTS_PER_ROOT = 8;
const FORCE = process.argv.includes('--force');
const limitArg = process.argv.find((a) => a.startsWith('--limit='));
const LIMIT = limitArg ? Number(limitArg.slice('--limit='.length)) : 0;
if (FORCE && LIMIT > 0) throw new Error('--force 与 --limit 不能同时用（会清空其他条目的页面证据）');

export interface EtymSection {
  lang: string | null;
  heading: string;
  text: string; // 渲染后的可读文本
  wikitext: string; // 原始词源 wikitext
}

export interface PageCache {
  requested: string;
  finalTitle: string;
  url: string;
  /** 每个 h2 语言节中 form-of 类模板指向的词根原形 */
  languageSections: { lang: string; formOfLemmas: string[] }[];
  etymologies: EtymSection[];
  missing?: true;
}

export type RootStatus = 'etymology' | 'secondary' | 'lang-no-etym' | 'missing' | 'error';

/** 供给了引文/被检查过的页面引用（请求标题 → 最终标题 → 链接） */
export interface PageRef {
  requested: string;
  finalTitle: string;
  url: string;
}

export interface RootEvidence {
  rootId: string;
  tried: string[];
  /** 实际供给引文（或被检查）的页面；收集式解析可能不止一个 */
  sources: PageRef[];
  status: RootStatus;
  etymologies: EtymSection[];
  note?: string;
  error?: string;
}

export interface EtymologyCache {
  meta: { generated: string; api: string; rootCount: number };
  pages: Record<string, PageCache>;
  roots: Record<string, RootEvidence>;
}

// ── Wiktionary 语言节匹配 ────────────────────────────────────────────────
// 现代/中世纪希腊语标题不算 Ancient Greek 的主匹配（仅作次级线索）
const GREEK_NON_ANCIENT = new Set([
  'Greek', 'Modern Greek', 'Medieval Greek', 'Byzantine Greek', 'Demotic Greek',
  'Katharevousa', 'Pontic Greek', 'Cappadocian Greek', 'Tsakonian', 'Yevanic',
  'Mariupol Greek', 'Griko', 'Calabrian Greek',
]);

function isPrimaryLang(src: SourceLanguage, heading: string | null): boolean {
  if (!heading) return false;
  if (src === 'Latin') return heading === 'Latin';
  if (src === 'Ancient Greek') return heading.endsWith('Greek') && !GREEK_NON_ANCIENT.has(heading);
  return heading === src; // Old English / Old French / PIE（如出现）
}

function isSecondaryLang(src: SourceLanguage, heading: string | null): boolean {
  if (!heading) return false;
  if (src === 'Latin') return heading.endsWith('Latin') && heading !== 'Latin';
  if (src === 'Ancient Greek') return GREEK_NON_ANCIENT.has(heading);
  return false;
}

function isMatchLang(src: SourceLanguage, heading: string): boolean {
  return isPrimaryLang(src, heading) || isSecondaryLang(src, heading);
}

// ── 词形处理 ─────────────────────────────────────────────────────────────
/** 去组合附加符号（长音 ō→o、希腊重音 νόμος→νομος 等） */
function stripDiacritics(s: string): string {
  return s.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC');
}

/** originForm → 查询词形：先去中文括注（括注内含顿号/逗号），再拆分多原形，去引号/脚注标记，去重，取前 3 */
function parseOriginTerms(originForm: string): string[] {
  // 必须先去括注：否则 'orthos（直的、正确的）' 会被括注内的顿号拆断
  const noParens = originForm.replace(/[（(][^）)]*[）)]/g, ' ');
  const parts = noParens.split(/[\/,;，；、]+/);
  const out: string[] = [];
  for (const p of parts) {
    let t = p.trim();
    t = t.replace(/^[「『“”"'«»\s]+|[」』“”"'«»\s]+$/g, '');
    t = t.replace(/[*†‡]/g, '');
    // 汉字只可能是类别标签（BASE 写法如 'vidēre（看见）；分词 visus' 拆分后残留「分词」）
    t = t.replace(/[\u3400-\u9fff]+/g, ' ');
    t = t.replace(/\s+/g, ' ').trim();
    if (t.length < 2 || t.length > 40) continue;
    if (!out.some((x) => x.toLowerCase() === t.toLowerCase())) out.push(t);
  }
  return out.slice(0, 3);
}

/**
 * 词形补充候选：草稿 originForm 用拉丁转写（希腊语源）或非 Wiktionary 拼写时，追加真实建页形式。
 * 2026-11-29 经 action=query 批量核对确认：orthos→ὀρθός、skopein→σκοπεῖν、phainein→φαίνειν、
 * logos→λόγος、kardia→καρδία、phōnē→φωνή、khronos→χρόνος、pathos→πάθος、mineo→minere；
 * 另：καρδιά（现代重音，==Greek== 节）与 καρδία（Ancient Greek 词条）是两个页面，
 * ἐσθῐ́ω（模板内写法，带下标 iota）在标题中写作 ἐσθίω。
 * 追加的候选与普通候选同等进入收集式队列，不替换首选词形。
 */
const EXTRA_CANDIDATES: Record<string, string[]> = {
  orthos: ['ὀρθός'],
  skopein: ['σκοπεῖν'],
  phainein: ['φαίνειν'],
  logos: ['λόγος'],
  kardia: ['καρδία'],
  phōnē: ['φωνή'],
  khronos: ['χρόνος'],
  pathos: ['πάθος'],
  mineo: ['minere'],
  καρδιά: ['καρδία'],
  ἐσθῐ́ω: ['ἐσθίω'],
};

function wikiUrl(title: string): string {
  return `https://en.wiktionary.org/wiki/${encodeURIComponent(title)}`;
}

// ── HTML → 可读文本 ──────────────────────────────────────────────────────
const NAMED_ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ensp: ' ', emsp: ' ',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”',
  sbquo: '‚', bdquo: '„', hellip: '…', times: '×', plusmn: '±', middot: '·',
  bull: '•', sect: '§', para: '¶', deg: '°', trade: '™', copy: '©', reg: '®',
};

function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (full, code: string) => {
    if (code[0] === '#') {
      const n = code[1] === 'x' || code[1] === 'X' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : full;
    }
    return NAMED_ENTITIES[code] ?? NAMED_ENTITIES[code.toLowerCase()] ?? full;
  });
}

/** 渲染 HTML → 纯文本（保留词源树表格的单元格分隔） */
function htmlToText(html: string): string {
  let s = html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, '');
  s = s.replace(/<\/?(?:td|th)[^>]*>/gi, ' — ');
  s = s.replace(/<\/tr[^>]*>/gi, '\n');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<\/(?:p|div|li|ul|ol|dl|dd|dt|blockquote|h[1-6])[^>]*>/gi, '\n');
  s = s.replace(/<[^>]+>/g, '');
  s = decodeEntities(s);
  s = s.replace(/[ \t]*\[edit\][ \t]*/gi, '');
  s = s.replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n');
  return s.trim();
}

function stripTags(s: string): string {
  return decodeEntities(s.replace(/<[^>]+>/g, '')).replace(/\s*\[edit\]\s*/gi, '').trim();
}

// ── wikitext 章节解析 ────────────────────────────────────────────────────
interface Heading { level: number; title: string; content: string }

/** 从 wikitext/HTML 无关的纯文本行中切出所有标题节（正文至同级或更高级标题） */
function splitHeadings(src: string): Heading[] {
  const lines = src.split('\n');
  const heads: Array<{ level: number; title: string; start: number }> = [];
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^(={1,6})\s*(.+?)\s*\1\s*$/);
    if (m) heads.push({ level: m[1].length, title: m[2].trim(), start: i });
  }
  const out: Heading[] = [];
  for (let i = 0; i < heads.length; i++) {
    const h = heads[i];
    let end = lines.length;
    for (let j = i + 1; j < heads.length; j++) {
      if (heads[j].level <= h.level) { end = heads[j].start; break; }
    }
    out.push({ level: h.level, title: h.title, content: lines.slice(h.start + 1, end).join('\n').trim() });
  }
  return out;
}

/** form-of 类模板（inflection of / infl of / form of…）→ 词根原形，如 {{infl of|la|faciō}} → faciō */
function extractFormOfLemmas(body: string): string[] {
  const out: string[] = [];
  const re = /\{\{\s*([^|{}]+?)\s*\|\s*([A-Za-z]{2,6}(?:-[A-Za-z]+)?)\s*\|\s*([^|}\]]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    const name = m[1].trim().toLowerCase();
    if (!/(?:^| )of$/.test(name)) continue;
    // 词源模板可能把多个词形塞进同一参数（实测 {{inflection of|grc|ἐσθῐ́ω,ἔφᾰγον}}）→ 拆开各跟一次
    for (const part of m[3].split(/[,;，；/]+/)) {
      const lemma = part.trim();
      if (lemma.length < 2 || lemma.length > 30 || /\s/.test(lemma)) continue;
      if (!out.includes(lemma)) out.push(lemma);
    }
  }
  return out.slice(0, 4);
}

/** wikitext：语言 h2 列表（含该节 form-of 原形）+ 全部 Etymology 节（带语言上下文） */
function extractFromWikitext(wikitext: string): {
  languageSections: { lang: string; formOfLemmas: string[] }[];
  etymologies: Array<{ lang: string | null; heading: string; wikitext: string }>;
} {
  const headings = splitHeadings(wikitext);
  const languageSections = headings
    .filter((h) => h.level === 2)
    .map((h) => ({ lang: h.title, formOfLemmas: extractFormOfLemmas(h.content) }));
  const etymologies: Array<{ lang: string | null; heading: string; wikitext: string }> = [];
  let currentLang: string | null = null;
  for (const h of headings) {
    if (h.level === 2) currentLang = h.title;
    if (/etymology/i.test(h.title)) {
      etymologies.push({ lang: h.level === 2 ? null : currentLang, heading: h.title, wikitext: h.content });
    }
  }
  return { languageSections, etymologies };
}

/** 渲染 HTML：全部 Etymology 节的可读文本（标题对齐用 lang+heading+出现序） */
function extractHtmlEtymologies(html: string): Array<{ lang: string | null; heading: string; text: string }> {
  const heads: Array<{ level: number; title: string; start: number; end: number }> = [];
  const re = /<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    heads.push({ level: Number(m[1][1]), title: stripTags(m[2]), start: m.index, end: re.lastIndex });
  }
  const out: Array<{ lang: string | null; heading: string; text: string }> = [];
  let currentLang: string | null = null;
  for (let i = 0; i < heads.length; i++) {
    const h = heads[i];
    if (h.level === 2) currentLang = h.title;
    if (!/etymology/i.test(h.title)) continue;
    const end = i + 1 < heads.length ? heads[i + 1].start : html.length;
    out.push({ lang: h.level === 2 ? null : currentLang, heading: h.title, text: htmlToText(html.slice(h.end, end)) });
  }
  return out;
}

/** 按 (lang, heading, 出现序) 把渲染文本挂到 wikitext 词源节上；挂不上则 text 留空由成表回退 */
function mergeEtymologySections(
  wt: Array<{ lang: string | null; heading: string; wikitext: string }>,
  html: Array<{ lang: string | null; heading: string; text: string }>,
): EtymSection[] {
  const seen = new Map<string, number>();
  const htmlByKey = new Map<string, string[]>();
  for (const e of html) {
    const key = `${e.lang ?? ''}|${e.heading}`;
    const arr = htmlByKey.get(key) ?? [];
    arr.push(e.text);
    htmlByKey.set(key, arr);
  }
  return wt.map((e) => {
    const key = `${e.lang ?? ''}|${e.heading}`;
    const idx = seen.get(key) ?? 0;
    seen.set(key, idx + 1);
    const texts = htmlByKey.get(key) ?? [];
    return { lang: e.lang, heading: e.heading, text: texts[idx] ?? '', wikitext: e.wikitext };
  });
}

// ── 网络层 ───────────────────────────────────────────────────────────────
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** 自适应间隔：429 说明该 IP 实际限额更低，拉长间隔；连续成功后缓慢回落到基准 */
let currentSleep = SLEEP_MS;
const noteRateLimit = () => { currentSleep = Math.min(currentSleep + 2000, 10_000); };
const noteSuccess = () => { if (currentSleep > SLEEP_MS) currentSleep = Math.max(SLEEP_MS, currentSleep - 500); };

type ParseResult =
  | { kind: 'ok'; wikitext: string; text: string; returnedTitle: string }
  | { kind: 'missing' }
  | { kind: 'fail'; message: string };

/** 带重试的单页抓取；429 退避 45s 起，网络错误 5s 起，共 4 轮 */
async function requestParse(title: string): Promise<ParseResult> {
  const api = new URL(API);
  api.search = new URLSearchParams({
    action: 'parse', page: title, prop: 'wikitext|text', format: 'json', formatversion: '2',
  }).toString();
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(api, { headers: { 'User-Agent': UA } });
      if (res.status === 429) {
        const wait = 45_000 * (attempt + 1);
        noteRateLimit();
        console.log(`    429 ${title} → 等待 ${wait / 1000}s（后续间隔 ${currentSleep / 1000}s）`);
        await sleep(wait);
        continue;
      }
      if (!res.ok) return { kind: 'fail', message: `HTTP ${res.status}` };
      const data = (await res.json()) as {
        error?: { code?: string; info?: string };
        parse?: { wikitext?: string; text?: string; title?: string };
      };
      if (data.error) {
        if (data.error.code === 'missingtitle') return { kind: 'missing' };
        return { kind: 'fail', message: `API ${data.error.code ?? '?'}: ${data.error.info ?? ''}` };
      }
      const wt = data.parse?.wikitext;
      const text = data.parse?.text;
      if (typeof wt !== 'string' || typeof text !== 'string') {
        return { kind: 'fail', message: '响应缺 wikitext/text' };
      }
      noteSuccess();
      return { kind: 'ok', wikitext: wt, text, returnedTitle: data.parse?.title ?? title };
    } catch (err) {
      const wait = 5_000 * (attempt + 1);
      console.log(`    网络错误 ${title}: ${String(err).slice(0, 90)}；${wait / 1000}s 后重试`);
      await sleep(wait);
    }
  }
  return { kind: 'fail', message: '4 轮请求均失败（下次运行重试）' };
}

/** 请求后固定间隔（无论成败），保证 API 礼仪；间隔随 429 自适应 */
async function guardedParse(title: string): Promise<ParseResult> {
  try {
    return await requestParse(title);
  } finally {
    await sleep(currentSleep);
  }
}

// ── 页面缓存与逐条解析 ──────────────────────────────────────────────────
async function getPage(cache: EtymologyCache, title: string, depth = 0): Promise<PageCache> {
  if (!FORCE && cache.pages[title]) return cache.pages[title];
  const res = await guardedParse(title);
  if (res.kind === 'missing') {
    const page: PageCache = {
      requested: title, finalTitle: title, url: wikiUrl(title), languageSections: [], etymologies: [], missing: true,
    };
    cache.pages[title] = page;
    return page;
  }
  if (res.kind === 'fail') {
    // 非终态错误不入缓存，下次运行重试
    throw new Error(`${title}: ${res.message}`);
  }
  // 未跟随的重定向：手动跟一层（action=parse 各版本行为不一，两种都覆盖）
  const rm = res.wikitext.match(/^#REDIRECT\s*\[\[([^\]|#]+)/i);
  if (rm && depth < 3) {
    const target = rm[1].trim();
    const inner = await getPage(cache, target, depth + 1);
    const alias: PageCache = { ...inner, requested: title };
    cache.pages[title] = alias;
    return alias;
  }
  const fromWt = extractFromWikitext(res.wikitext);
  const fromHtml = extractHtmlEtymologies(res.text);
  const page: PageCache = {
    requested: title,
    finalTitle: res.returnedTitle,
    url: wikiUrl(res.returnedTitle),
    languageSections: fromWt.languageSections,
    etymologies: mergeEtymologySections(fromWt.etymologies, fromHtml),
  };
  cache.pages[title] = page;
  return page;
}

/**
 * 单条词根的解析（收集式，非取首个即止）：
 *   候选标题 = originForm 各词形（拉丁取去长音版、希腊取原拼写版；页面缺失才补另一版）
 *   → 收集所有候选页中匹配 sourceLang 的词源节（多原形条目如 gen=gignere+genus 需都看到）
 *   → 遇 form-of 屈折形页，优先跟随其指向的词根原形再收
 *   → 兜底：次级语言词源 / 语言节存在但无词源 / 全部缺失；至多尝试 8 个标题
 */
async function resolveRoot(cache: EtymologyCache, root: RootDefinition): Promise<RootEvidence> {
  const terms = parseOriginTerms(root.originForm);
  const prefersStripped = root.sourceLang === 'Latin';
  const queue: string[] = [];
  const fallbackOf: Record<string, string> = {};
  for (const t of terms) {
    const st = stripDiacritics(t);
    if (st === t) {
      if (!queue.includes(t)) queue.push(t);
      continue;
    }
    const primary = prefersStripped ? st : t;
    const fallback = prefersStripped ? t : st;
    if (!queue.includes(primary)) queue.push(primary);
    fallbackOf[primary] = fallback;
  }
  // 转写/异拼词形的补充候选（见 EXTRA_CANDIDATES）：追加到队尾，与普通候选同等处理
  for (const t of terms) {
    for (const alt of EXTRA_CANDIDATES[t] ?? []) {
      if (!queue.includes(alt)) queue.push(alt);
    }
  }

  const tried: string[] = [];
  const collected: EtymSection[] = [];
  const collectedKeys = new Set<string>();
  const contributed: PageCache[] = [];
  const contributedKeys = new Set<string>();
  const notes: string[] = [];
  const addNote = (n: string) => { if (n && !notes.includes(n)) notes.push(n); };
  const ref = (p: PageCache): PageRef => ({ requested: p.requested, finalTitle: p.finalTitle, url: p.url });
  let secondaryPage: PageCache | null = null;
  let secondarySections: EtymSection[] = [];
  let noEtymPage: PageCache | null = null;
  let sawLangNoEtym = false;
  let lastError: string | null = null;
  let lemmaFollows = 0;

  while (queue.length > 0 && tried.length < MAX_ATTEMPTS_PER_ROOT) {
    const title = queue.shift()!;
    if (tried.includes(title)) continue;
    tried.push(title);
    let page: PageCache;
    try {
      page = await getPage(cache, title);
    } catch (err) {
      lastError = String(err).slice(0, 160);
      continue;
    }
    if (page.missing) {
      // 首选词形（拉丁去长音/希腊原拼写）无页面时，补查另一版
      const fb = fallbackOf[title];
      if (fb && !queue.includes(fb) && !tried.includes(fb)) queue.push(fb);
      continue;
    }
    let addedFromPage = false;
    for (const e of page.etymologies) {
      if (!isPrimaryLang(root.sourceLang, e.lang)) continue;
      const key = `${e.lang}|${e.heading}|${e.text.slice(0, 60)}`;
      if (!collectedKeys.has(key)) { collectedKeys.add(key); collected.push(e); addedFromPage = true; }
    }
    if (addedFromPage && !contributedKeys.has(page.requested)) {
      contributedKeys.add(page.requested);
      contributed.push(page);
    }
    if (!addedFromPage) {
      const secs = page.etymologies.filter((e) => isSecondaryLang(root.sourceLang, e.lang));
      if (secs.length > 0 && !secondaryPage) {
        secondaryPage = page;
        secondarySections = secs;
      }
      const langSec = page.languageSections.find((s) => isMatchLang(root.sourceLang, s.lang));
      // 缓存页的 formOfLemmas 可能是逗号连写（旧缓存不受 extractFormOfLemmas 改动影响），消费时再拆
      const lemmas = langSec
        ? langSec.formOfLemmas
            .flatMap((l) => l.split(/[,;，；/]+/))
            .map((s) => s.trim())
            .filter((s) => s.length >= 2 && s.length <= 30 && !/\s/.test(s))
            .filter((s, i, arr) => arr.indexOf(s) === i)
            .slice(0, 2)
        : [];
      if (langSec && lemmas.length > 0) {
        addNote(`${langSec.lang} 部分为屈折形，词源指向 ${lemmas.join(' / ')}`);
        if (!noEtymPage) noEtymPage = page;
        // 词根原形比其余 originForm 词形更重要：插到队首；变体仍用「首选 + 缺页补查」
        if (lemmaFollows < 4) {
          lemmaFollows++;
          const inserted: string[] = [];
          for (const lemma of lemmas) {
            const st = stripDiacritics(lemma);
            const primary = prefersStripped ? st : lemma;
            const fallback = prefersStripped ? lemma : st;
            if (primary && !queue.includes(primary) && !tried.includes(primary) && !inserted.includes(primary)) {
              inserted.push(primary);
              fallbackOf[primary] = fallback;
            }
            for (const alt of EXTRA_CANDIDATES[lemma] ?? []) {
              if (!queue.includes(alt) && !tried.includes(alt) && !inserted.includes(alt)) inserted.push(alt);
            }
          }
          queue.unshift(...inserted);
        }
      } else if (langSec && !page.etymologies.some((e) => e.lang === langSec.lang)) {
        // 仅当该语言节确无词源章节才记；有词源但语种不匹配主语言时已记为 secondary，避免误导性 note
        sawLangNoEtym = true;
        if (!noEtymPage) noEtymPage = page;
        addNote(`${langSec.lang} 部分存在但无 Etymology 章节`);
      }
    }
  }

  if (collected.length > 0) {
    // 屈折形页本身无词源但指向了原形时，把它也列为来源（人要看「为什么查的是 moveo 不是 movere」）
    const extraSource = noEtymPage && !contributedKeys.has(noEtymPage.requested) ? [ref(noEtymPage)] : [];
    return {
      rootId: root.id, tried, sources: [...contributed.map(ref), ...extraSource], status: 'etymology', etymologies: collected,
      note: notes.length > 0 ? notes.join('；') : undefined,
    };
  }
  if (secondaryPage) {
    return {
      rootId: root.id, tried, sources: [ref(secondaryPage)], status: 'secondary', etymologies: secondarySections,
      note: notes.length > 0 ? notes.join('；') : undefined,
    };
  }
  if (sawLangNoEtym || notes.length > 0) {
    return {
      rootId: root.id, tried, sources: noEtymPage ? [ref(noEtymPage)] : [],
      status: 'lang-no-etym', etymologies: [],
      note: notes.join('；') || '匹配语言部分存在但无 Etymology 章节',
    };
  }
  if (lastError) {
    return { rootId: root.id, tried, sources: [], status: 'error', etymologies: [], error: lastError };
  }
  return {
    rootId: root.id, tried, sources: [], status: 'missing', etymologies: [],
    note: terms.length > 0 ? `候选词形 ${terms.join(' / ')} 在 en.wiktionary 均无匹配页面` : 'originForm 无可用查询词形',
  };
}

// ── 主流程 ───────────────────────────────────────────────────────────────
async function save(cache: EtymologyCache): Promise<void> {
  cache.meta = {
    generated: new Date().toISOString(),
    api: API,
    rootCount: ROOTS_SAMPLE.length,
  };
  await mkdir(CACHE_DIR, { recursive: true });
  await writeFile(OUT, JSON.stringify(cache, null, 2) + '\n', 'utf8');
}

function countStatuses(cache: EtymologyCache, ids: string[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const id of ids) {
    const s = cache.roots[id]?.status ?? '未处理';
    out[s] = (out[s] ?? 0) + 1;
  }
  return out;
}

async function main(): Promise<void> {
  let cache: EtymologyCache = { meta: { generated: '', api: API, rootCount: 0 }, pages: {}, roots: {} };
  if (!FORCE) {
    try {
      cache = JSON.parse(await readFile(OUT, 'utf8')) as EtymologyCache;
    } catch {
      /* 首次运行 */
    }
  }
  const roots = [...ROOTS_SAMPLE].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  const work = LIMIT > 0 ? roots.slice(0, LIMIT) : roots;
  console.log(
    `词根 ${ROOTS_SAMPLE.length} 条，本次处理 ${work.length} 条` +
    `（页面缓存 ${Object.keys(cache.pages).length}，已有解析 ${Object.keys(cache.roots).length}）`,
  );
  let done = 0;
  for (const root of work) {
    cache.roots[root.id] = await resolveRoot(cache, root);
    done++;
    if (done % 10 === 0 || done === work.length) {
      await save(cache);
      console.log(`[${done}/${work.length}] ${JSON.stringify(countStatuses(cache, work.map((r) => r.id)))}`);
    }
  }
  await save(cache);
  console.log('\n抓取解析完成 →', OUT);
  for (const [id, e] of Object.entries(cache.roots)) {
    if (e.status !== 'etymology') {
      console.log(`  - ${id} [${e.status}] ${e.note ?? e.error ?? ''}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
