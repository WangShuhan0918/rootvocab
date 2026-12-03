/**
 * Pipeline A-1：抓取 Wiktionary 权威词源原文 + IPA（抽取，不生成）
 *   npx tsx scripts/fetch-etymology.ts                          # 默认批次（WORDS）
 *   npx tsx scripts/fetch-etymology.ts --words=data/drafts/xxx.ts # 任意导出 {surface} 数组的模块
 *   npx tsx scripts/fetch-etymology.ts --force                   # 忽略微跑已有证据
 *   npx tsx scripts/fetch-etymology.ts --delay-ms=6000           # 请求间隔（默认 2000；≥100 词大批量建议 6000，否则必撞 429）
 * 输出 data/cache/etymology.json —— 核验引文的证据库，也是比对步骤的输入。
 *
 * 设计约束：
 *  - 只存原文，不做任何解读（解读是下一步的独立比对，防止抽取即失真）
 *  - IPA 同样只抽取不解读：多词性词先按 pos 截取 Pronunciation 词级块，
 *    UK/US 模板优先，a=RP/GA/US 逐 token 次选，块内去重前两个兜底（单读音 uk=us）；
 *    抽不到记 error，由既有 ipa 硬闸门在入库前拦死，不静默猜测口音
 *  - 显式 User-Agent + 请求间隔，遵守 API 礼仪
 *  - 单词失败不中断整批，error 字段记录原因
 *  - 断点续跑：词源原文 + 完整 IPA（uk & us）齐备才跳过；--force 全部重抓
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { WORDS } from '../data/words.gen-nat-cog';
import type { EtymologyCacheEntry, IpaEvidence } from './etymology-types';

export type { EtymologyCacheEntry, IpaEvidence } from './etymology-types';

const API = 'https://en.wiktionary.org/w/api.php';
// tsx 无 package.json 时按 CJS 转译，__dirname 可用
const OUT = path.join(__dirname, '..', 'data', 'cache', 'etymology.json');

export type IpaPos = 'n' | 'v' | 'adj' | 'adv';

interface FetchWord {
  surface: string;
  pos?: IpaPos;
}

/** /…/ 形式的 IPA 串（IPA 内部不含斜杠） */
const IPA_RE = /\/[^/\n]{1,80}\//g;

/** 抽取 wikitext 中指定词级章节（含多义词的 Etymology 1..N） */
export function extractSection(wikitext: string, heading: string): string | null {
  const lines = wikitext.split('\n');
  const re = new RegExp(`^==+[^=\\n]*${heading}[^=\\n]*==+\\s*$`, 'i');
  const start = lines.findIndex((l) => re.test(l));
  if (start < 0) return null;
  const level = lines[start].match(/^==+/)![0].length;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(=+)\s*[^=\n]*\s*=+\s*$/);
    if (m && m[1].length <= level) {
      end = i;
      break;
    }
  }
  const section = lines.slice(start, end).join('\n').trim();
  return section || null;
}

/** 抽取 wikitext 中第一个 Etymology 词级章节 */
export function extractEtymology(wikitext: string): string | null {
  return extractSection(wikitext, 'Etymology');
}

/** `{{UK}}` / `{{US}}` 模板所在行（或紧随的非列表续行）后的第一个 IPA */
function ipaAfterTemplate(section: string, template: string): string | undefined {
  const re = new RegExp(`\\{\\{\\s*${template}\\s*\\}\\}`, 'i');
  const lines = section.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (!re.test(lines[i])) continue;
    const same = lines[i].match(IPA_RE);
    if (same) return same[0];
    for (let j = i + 1; j < Math.min(i + 3, lines.length); j++) {
      const line = lines[j];
      if (line.trim() === '' || line.trimStart().startsWith('*')) break;
      const m = line.match(IPA_RE);
      if (m) return m[0];
    }
    return undefined;
  }
  return undefined;
}

/** 词性标签 → Pronunciation 段内可见标签（含多词性粗体头、{{q|…}} 限定词） */
const POS_ALIASES: Record<IpaPos, string[]> = {
  v: ['verb'],
  n: ['noun', 'proper noun', 'pronoun', 'numeral', 'abbreviation'],
  adj: ['adjective'],
  adv: ['adverb'],
};

/** 词级标签在粗体头中的精确/首词匹配 */
function posLabelMatches(label: string, pos: IpaPos): boolean {
  const norm = label.toLowerCase().trim().replace(/,+$/, '');
  const aliases = POS_ALIASES[pos];
  if (aliases.includes(norm)) return true;
  // `Adjective, noun` 这类复合头：逐项匹配
  if (norm.includes(',')) {
    return norm.split(',').some((p) => posLabelMatches(p.trim(), pos));
  }
  // 粗体头可能是 `Verb` / `Verb, transitive`，取首词
  const first = norm.split(/\s+/)[0];
  return aliases.some((a) => a === first || a.startsWith(first));
}

/** 词级标记位置：粗体头 `'''Verb'''` 或列表限定词 `{{q|noun}}` */
function posMarkers(lines: string[]): Array<{ line: number; label: string }> {
  const markers: Array<{ line: number; label: string }> = [];
  const boldRe = /^'''\s*([^']{2,60})'''\s*$/;
  const qRe = /^\*\s*\{\{\s*(?:q|qualifier)\s*\|([^}|]+)(?:[|}])/;
  for (let i = 0; i < lines.length; i++) {
    const bold = lines[i].match(boldRe);
    if (bold) {
      markers.push({ line: i, label: bold[1].trim() });
      continue;
    }
    const q = lines[i].match(qRe);
    if (q) markers.push({ line: i, label: q[1].trim() });
  }
  return markers;
}

/** 截取目标词性在 Pronunciation 段内的行块；无标记或不匹配时回退整段 */
function selectPosBlock(section: string, pos?: IpaPos): string {
  if (!pos) return section;
  const lines = section.split('\n');
  const markers = posMarkers(lines);
  if (markers.length < 1) return section;
  const idx = markers.findIndex((m) => posLabelMatches(m.label, pos));
  if (idx < 0) return section;
  const start = markers[idx].line;
  const end = idx + 1 < markers.length ? markers[idx + 1].line : lines.length;
  const block = lines.slice(start, end).join('\n').trim();
  return block || section;
}

/** `{{IPA|en|/…/|a=RP,US}}` → {ipa, accents}；解析全部出现 */
function parseIpaTemplates(section: string): Array<{ ipa: string; accents: string[] }> {
  const out: Array<{ ipa: string; accents: string[] }> = [];
  const re = /\{\{\s*IPA\s*\|([^}]*)\}\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(section)) !== null) {
    const body = m[1];
    const ipa = body.match(IPA_RE)?.[0];
    if (!ipa) continue;
    const aParam = body.match(/\ba=([^|]*)/i)?.[1];
    const accents = aParam
      ? aParam.split(/[,;/\s]+/).map((s) => s.trim().toLowerCase()).filter(Boolean)
      : [];
    out.push({ ipa, accents });
  }
  return out;
}

const UK_ACCENTS = new Set(['rp', 'uk', 'british']);
const US_ACCENTS = new Set(['ga', 'us', 'american', 'genam']);

/**
 * 从 Pronunciation 章节抽取英/美 IPA（仅抽取，不解读）。
 *  1. `{{UK}}`/`{{US}}` 模板后紧跟的 IPA（英语 Wiktionary 标准布局）
 *  2. `{{IPA|…|a=RP}}` → uk；`a=GA`/`a=US` → us（`a=RP,US` 逗号列表逐 token 匹配）
 *  3. 词性块内去重前两个 `/…/` 按出现序赋 uk/us；仅一个 IPA 时 uk=us（单读音词）
 *
 * 同形异义/多词性词（如 suspect v. vs n.）先按 `pos` 截取对应词级块再抽，
 * 避免取到同段另一词性的读音；块内无 IPA 模板时回退整段。
 */
export function extractIpa(wikitext: string, pos?: IpaPos): IpaEvidence {
  const section = extractSection(wikitext, 'Pronunciation');
  if (!section) return {};

  let block = selectPosBlock(section, pos);
  if (parseIpaTemplates(block).length === 0 && block !== section) {
    block = section;
  }

  let uk = ipaAfterTemplate(block, 'UK');
  let us = ipaAfterTemplate(block, 'US');

  if (!uk || !us) {
    for (const { ipa, accents } of parseIpaTemplates(block)) {
      if (!uk && accents.some((a) => UK_ACCENTS.has(a))) uk = ipa;
      if (!us && accents.some((a) => US_ACCENTS.has(a))) us = ipa;
      if (uk && us) break;
    }
  }

  if (!uk || !us) {
    const seen = new Set<string>();
    const all: string[] = [];
    for (const m of block.match(IPA_RE) ?? []) {
      if (!seen.has(m)) {
        seen.add(m);
        all.push(m);
      }
    }
    uk ??= all[0];
    // 单一读音（无口音区分）时 uk/us 同值，而非静默缺一项
    us ??= all[1] ?? (all.length === 1 ? all[0] : undefined);
  }

  const out: IpaEvidence = {};
  if (uk) out.uk = uk;
  if (us) out.us = us;
  return out;
}

/** 解析 CLI：--words=<modulePath>、--force、--delay-ms=<n> */
function parseArgs(argv: string[]): { wordsPath?: string; force: boolean; delayMs: number } {
  let wordsPath: string | undefined;
  let force = false;
  let delayMs = 2000;
  for (const arg of argv) {
    if (arg === '--force') force = true;
    else if (arg.startsWith('--words=')) wordsPath = arg.slice('--words='.length);
    else if (arg.startsWith('--delay-ms=')) {
      const n = Number(arg.slice('--delay-ms='.length));
      if (!Number.isInteger(n) || n < 0) throw new Error(`--delay-ms 非法：${arg}`);
      delayMs = n;
    }
  }
  return { wordsPath, force, delayMs };
}

/** 载入待抓取词表：--words 指定模块（export {surface}[] 或 BATCH_GROUP），否则默认 WORDS */
async function loadWords(wordsPath?: string): Promise<FetchWord[]> {
  if (!wordsPath) return WORDS;
  const mod = (await import(path.resolve(process.cwd(), wordsPath))) as Record<string, unknown>;

  // D15 M2：BATCH_GROUP（DraftGroup）→ flatten drafts[].words
  const group = mod.BATCH_GROUP as { drafts?: Array<{ words?: unknown }> } | undefined;
  if (group && Array.isArray(group.drafts)) {
    const flat: unknown[] = group.drafts.flatMap((d) =>
      Array.isArray(d.words) ? d.words : [],
    );
    if (flat.length === 0) {
      throw new Error(`--words 模块 BATCH_GROUP.drafts 无词条：${wordsPath}`);
    }
    for (const item of flat) {
      if (!item || typeof item !== 'object' || typeof (item as FetchWord).surface !== 'string') {
        throw new Error(`--words 模块的数组元素必须带 surface 字符串：${wordsPath}`);
      }
    }
    return flat as FetchWord[];
  }

  const exported = (mod.DRAFT_WORDS ?? mod.WORDS ?? mod.default) as unknown;
  if (!Array.isArray(exported)) {
    throw new Error(`--words 模块未导出数组（也无 BATCH_GROUP）：${wordsPath}`);
  }
  for (const item of exported) {
    if (!item || typeof item !== 'object' || typeof (item as FetchWord).surface !== 'string') {
      throw new Error(`--words 模块的数组元素必须带 surface 字符串：${wordsPath}`);
    }
  }
  return exported as FetchWord[];
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const { wordsPath, force, delayMs } = parseArgs(argv);
  const words = await loadWords(wordsPath);

  // 断点续跑：已有词源原文 + 完整 IPA 的词跳过，只补失败/缺 IPA 项
  let out: Record<string, EtymologyCacheEntry> = {};
  try {
    out = JSON.parse(await readFile(OUT, 'utf8'));
  } catch {
    /* 首次运行 */
  }

  for (const word of words) {
    const key = word.surface.toLowerCase();
    const cached = out[key];
    if (!force && cached?.etymology && cached.ipa?.uk && cached.ipa?.us) continue;
    const url = `https://en.wiktionary.org/wiki/${word.surface}`;
    try {
      const api = new URL(API);
      api.search = new URLSearchParams({
        action: 'parse',
        page: word.surface,
        prop: 'wikitext',
        format: 'json',
        formatversion: '2',
      }).toString();
      const res = await fetch(api, {
        headers: { 'User-Agent': 'RootVocab/0.1 (personal vocabulary study project)' },
      });
      if (!res.ok) {
        out[key] = { url, etymology: null, ipa: {}, error: `HTTP ${res.status}` };
      } else {
        const data = (await res.json()) as { parse?: { wikitext?: string } };
        const wikitext = data.parse?.wikitext;
        if (!wikitext) {
          out[key] = { url, etymology: null, ipa: {}, error: 'no wikitext in response' };
        } else {
          const ipa = extractIpa(wikitext, word.pos);
          out[key] = {
            url,
            etymology: extractEtymology(wikitext),
            ipa,
            ...(ipa.uk && ipa.us ? {} : { error: 'no IPA extracted' }),
          };
        }
      }
    } catch (err) {
      out[key] = { url, etymology: null, ipa: {}, error: String(err) };
    }
    await sleep(delayMs);
  }

  await mkdir(path.dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(out, null, 2) + '\n');

  const targets = words.map((w) => w.surface.toLowerCase());
  const withText = targets.filter((k) => out[k]?.etymology).length;
  const withIpa = targets.filter((k) => out[k]?.ipa?.uk && out[k]?.ipa?.us).length;
  console.log(
    `抓取完成：词源 ${withText}/${words.length} · IPA ${withIpa}/${words.length} → ${OUT}`,
  );
  for (const key of targets) {
    const v = out[key];
    if (!v) continue;
    if (!v.etymology || !v.ipa?.uk || !v.ipa?.us) {
      console.log(`  - ${key}: ${v.error ?? '未找到 Etymology/Pronunciation 章节'}`);
    }
  }
}

void main().catch((err) => {
  console.error(err);
  process.exit(1);
});
