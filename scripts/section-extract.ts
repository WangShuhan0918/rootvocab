/**
 * Wiktionary 章节抽取纯核心（D15 M4 wave-3 自 fetch-etymology.ts 拆出）。
 *
 * 拆分动机：fetch-etymology.ts 有 node 依赖 + 顶层自动执行 main，无法被 tests/
 * import；本模块零依赖、无副作用、无时钟，可直接进 tsc/vitest 图
 * （与 scripts/etymology-types.ts、scripts/evidence-audit.ts 同一模式）。
 *
 * 红线：
 *  - 只抽取、不生成、不解读：存原文，不做语义判断；
 *  - **英语作用域**：Etymology/Pronunciation 一律先定位 ==English== 语言块，
 *    只在块内找词级章节。多语种页面外语块常排在英语块之前
 *    （实测 pending 印尼语块在前、mitotic 罗马尼亚语块在前），全页首个匹配
 *    会把外语词源/IPA 错装进英语词卡（D15 M4 wave-3 根治，M2 已知缺陷）；
 *  - 无 ==English== 块 / 英语块内无目标章节 → 返回 null，由下游闸门拦截，
 *    绝不回退到外语块。
 */
import type { IpaEvidence } from './etymology-types';

export type IpaPos = 'n' | 'v' | 'adj' | 'adv';

/** /…/ 形式的 IPA 串（IPA 内部不含斜杠） */
export const IPA_RE = /\/[^/\n]{1,80}\//g;

/** 抽取范围：默认整页（兼容旧行为）；生产路径一律 'english' */
export type SectionScope = 'english';

/** ==English== 语言块的行区间 [start, end)；页面无英语块返回 null */
function englishBlock(lines: string[]): [number, number] | null {
  const start = lines.findIndex((l) => /^==English==\s*$/.test(l));
  if (start < 0) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    // 下一个恰好二级的标题 = 另一种语言块
    if (/^==[^=\n][^=]*==\s*$/.test(lines[i])) {
      end = i;
      break;
    }
  }
  return [start, end];
}

/**
 * 抽取 wikitext 中指定词级章节（含多义词的 Etymology 1..N）。
 * scope='english' 时只在 ==English== 块内查找；块不存在或块内无该章节 → null。
 */
export function extractSection(
  wikitext: string,
  heading: string,
  scope?: SectionScope,
): string | null {
  const lines = wikitext.split('\n');
  let lo = 0;
  let hi = lines.length;
  if (scope === 'english') {
    const block = englishBlock(lines);
    if (!block) return null;
    [lo, hi] = block;
  }

  const re = new RegExp(`^==+[^=\\n]*${heading}[^=\\n]*==+\\s*$`, 'i');
  const start = lines.findIndex((l, i) => i >= lo && i < hi && re.test(l));
  if (start < 0) return null;

  const level = lines[start].match(/^==+/)![0].length;
  let end = hi;
  for (let i = start + 1; i < hi; i++) {
    const m = lines[i].match(/^(=+)\s*[^=\n]*\s*=+\s*$/);
    if (m && m[1].length <= level) {
      end = i;
      break;
    }
  }
  const section = lines.slice(start, end).join('\n').trim();
  return section || null;
}

/** 英语块内第一个 Etymology 章节；英语块无该章节 → null（不回退外语块） */
export function extractEtymology(wikitext: string): string | null {
  return extractSection(wikitext, 'Etymology', 'english');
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
    if (q) markers.push({ line: i, label: q[1] });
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
    // Wiktionary 2023+ 起部分页面把 IPA 从 /.../ 改为 [...]（{{IPA|en|[...]}} 新式）；
    // 旧式斜杠格式原样保留，方括号内容归一成 /.../，保持全库 IPA 存储口径一致。
    const slashIpa = body.match(IPA_RE)?.[0];
    const bracket = body.match(/\[(?!\[)[^\[\]\n]{1,80}\]/)?.[0];
    const ipa = slashIpa ?? (bracket ? `/${bracket.slice(1, -1)}/` : undefined);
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
 * 从 **英语块** Pronunciation 章节抽取英/美 IPA（仅抽取，不解读）。
 *  1. `{{UK}}`/`{{US}}` 模板后紧跟的 IPA（英语 Wiktionary 标准布局）
 *  2. `{{IPA|…|a=RP}}` → uk；`a=GA`/`a=US` → us（`a=RP,US` 逗号列表逐 token 匹配；
 *     斜杠 /…/ 与方括号 […] 两种 IPA 模板格式均支持，方括号归一为 /…/）
 *  3. 词性块内去重前两个 `/…/` 按出现序赋 uk/us；仅一个 IPA 时 uk=us（单读音词）
 *
 * 同形异义/多词性词（如 suspect v. vs n.）先按 `pos` 截取对应词级块再抽，
 * 避免取到同段另一词性的读音；块内无 IPA 模板时回退整段（仍在英语块内）。
 * 英语块不存在 / 块内无 Pronunciation 章节 → 返回 {}（不回退外语块）。
 */
export function extractIpa(wikitext: string, pos?: IpaPos): IpaEvidence {
  const section = extractSection(wikitext, 'Pronunciation', 'english');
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
