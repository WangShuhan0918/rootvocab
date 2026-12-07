/**
 * 证据交集审计纯核心（D15 M3；偏差⑤ 归一化修订 2026-12-06）：词源引文 verification.quote ∩ root 词素 lemma/form。
 *
 * 定位：语义是否「命中词根」的**机械代理**（warning 级，非 error）——
 * 引文是 Wiktionary 词源原文（抽取不生成），词素是草稿层拆解；
 * 二者归一化后有交集 = 该词的词源证据里出现了它的词根形态。
 *
 * 红线：
 *  - 纯函数：无 node API、无副作用、无 `new Date()`；
 *  - 归一化只做机械变换（跨语系转写 / 小写 / 去变音符 / 去标点空白 / 粗词干 / e-i 交替），
 *    不引入语义词典、不硬修同形异义（已知 no-hit 来源登记，不猜测）；
 *  - no-hit 是信号不是定罪：ai-draft 卡的引文可能不含词根表层形
 *    （音变/借词路径），进审核队列由人工复核。
 *
 * 偏差⑤ 三机制（用户 2026-12-06 裁定「修审计代理归一化，5% 阈值不动，永不为指标换掉正确锚词」）：
 *  ① 跨语系 form 转写对照 —— 希腊字母→拉丁转写（粗糙送气前置 h，ῥ→rh）同时作用于引文与词素两侧，
 *     使「拉丁/英语 form」可对上「希腊字母引文」（κινητικός→kinetikos、ἡδονή→hedone、καθέδρα→kathedra…）；
 *  ② 短词干下限 —— form 最短 2 字符（od/st 这类两字符表面词素是真实词素）；lemma 粗词干仍 ≥3
 *     （两字符粗干如 he∈the 噪声过大，故短干下限只放开 form 侧）；
 *  ③ lemma 按 ` / ` 拆变体 —— 变体分段后逐段转写/归一化，互不吞并。
 * 匹配作用域：引文按空白分块，候选须落在**某个分块内**——块内标点由归一化桥接
 * （同词形态连接 `mito-`+`-some`、wikitext 模板 `|`/`-`），空白为真词边界
 * （挡住 "process the" 里跨词的 `st`）。全量实测 0 回归（现命中不因分块变 miss）。
 */
import type { WordCard } from '../src/types/schema';

/** 被审计的词根词素引用 */
export interface RootMorphemeRef {
  rootId: string;
  form: string;
  lemma: string;
}

export interface EvidenceAuditRow {
  surface: string;
  rootId: string;
  rootForm: string;
  rootLemma: string;
  /** 归一化引文中是否命中词素形态 */
  hit: boolean;
  /** 命中来源：form（表面词素）或 lemma（原语言词形）；未命中为 null */
  matchedBy: 'form' | 'lemma' | null;
  /** 实际命中的归一化候选（调试用） */
  matchedToken: string | null;
  /** 引文前 160 字符（报告展示，原样） */
  quotePreview: string;
}

export interface EvidenceAuditResult {
  rows: EvidenceAuditRow[];
  hits: number;
  noHits: number;
  noHitRate: number;
}

/** 希腊字母 → 拉丁转写（单字母映射；θ/φ/χ/ψ 为双字母组合）。大写经 toLowerCase 后查表。 */
const GREEK_TO_LATIN: Readonly<Record<string, string>> = {
  α: 'a', β: 'b', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'e', θ: 'th',
  ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', ο: 'o', π: 'p',
  ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'u', φ: 'ph', χ: 'ch', ψ: 'ps', ω: 'o',
} as const;

/** 可带粗糙送气的希腊元音（dasia → 前置 h）；ρ 单独处理为 rh。 */
const GREEK_VOWELS: ReadonlySet<string> = new Set(['α', 'ε', 'η', 'ι', 'ο', 'υ', 'ω']);

const DASIA = 0x0314; // COMBINING REVERSED COMMA ABOVE（粗糙送气）
const COMBINING_MIN = 0x0300;
const COMBINING_MAX = 0x036f;

/** form（表面词素）最短匹配长度（偏差⑤ 机制②）：2 —— od/st 为真实两字符词素。 */
const MIN_FORM_LEN = 2;
/** lemma 候选最短长度：3 —— 两字符粗词干（he∈the 之类）噪声过大，短干下限只放开 form 侧。 */
const MIN_LEMMA_LEN = 3;

function isCombiningMark(cp: number): boolean {
  return cp >= COMBINING_MIN && cp <= COMBINING_MAX;
}

/**
 * 归一化：跨语系转写（希腊→拉丁，粗糙送气前置 h，ῥ→rh）→ NFD 去变音符 → 小写 → 仅 a-z0-9。
 * 转写同时作用于引文与词素两侧（偏差⑤ 机制①）；希腊以外的字母（西里尔等）在末步被丢弃，
 * 依赖其 ASCII 音译形态参与匹配。
 */
export function normalizeForAudit(s: string): string {
  const nfd = s.normalize('NFD');
  let out = '';
  let i = 0;
  while (i < nfd.length) {
    const ch = nfd[i]!;
    const cp = ch.codePointAt(0)!;
    if (isCombiningMark(cp)) {
      i += 1;
      continue;
    }

    // 收集该基字符后的组合记号（重音/送气/iota 下标）
    let j = i + 1;
    let rough = false;
    while (j < nfd.length) {
      const cp2 = nfd[j]!.codePointAt(0)!;
      if (!isCombiningMark(cp2)) break;
      if (cp2 === DASIA) rough = true;
      j += 1;
    }

    const low = ch.toLowerCase();
    const latin = GREEK_TO_LATIN[low];
    if (latin !== undefined) {
      if (low === 'ρ' && rough) {
        out += 'rh'; // ῥ → rh（h 在 r 后）
      } else {
        if (rough && GREEK_VOWELS.has(low)) out += 'h';
        out += latin;
      }
    } else {
      if (rough && 'aeiou'.includes(low)) out += 'h'; // 防御性：非希腊基字带粗气
      out += ch;
    }
    i = j;
  }
  return out
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

/**
 * 引文按空白分块，逐块归一化（偏差⑤ 匹配作用域）：
 * 空白 = 真词边界（候选不得跨词命中，如 "process the" 里的 `st`）；
 * 块内标点由 normalizeForAudit 桥接（同词形态连接 `mito-`+`-some`、wikitext 模板 `|`/`-`）。
 */
export function quoteSegmentsForAudit(quote: string): string[] {
  return quote
    .split(/\s+/u)
    .map((seg) => normalizeForAudit(seg))
    .filter((seg) => seg.length > 0);
}

/**
 * lemma 候选切分（偏差⑤ 机制③）：`καθέδρα / ἕδρα` → ['kathedra','hedra']；
 * ` / ` 变体分隔优先，再按空白、中英文括号、顿号、逗号、分号切开，逐段转写+归一化。
 */
export function lemmaCandidates(lemma: string): string[] {
  return lemma
    .split(/\s*\/\s*|\s+|[（）()、,;:·]+/u)
    .map((part) => normalizeForAudit(part))
    .filter((part) => part.length >= MIN_LEMMA_LEN);
}

/**
 * 粗词干：去常见拉丁语尾（长度 >4 时才剥）。候选长度下限由调用方按 MIN_* 常量过滤。
 * 例：specere → spec；noscere → nosc；不是形态学分析，只是召回辅助。
 */
const LATIN_ENDINGS = ['ere', 'ari', 'iri', 'isse', 'untur', 'tio', 'tus', 'tum', 'us', 'um', 'is', 'ae', 'a', 'e', 'i', 'o'];

export function stemCandidate(c: string): string {
  if (c.length <= 4) return c;
  for (const end of LATIN_ENDINGS) {
    if (c.endsWith(end) && c.length - end.length >= MIN_LEMMA_LEN) {
      return c.slice(0, -end.length);
    }
  }
  return c;
}

/** 拉丁语常见元音交替（specere ↔ spicere）的粗略变体 */
function alternationVariants(stem: string): string[] {
  const out = new Set<string>([stem]);
  const ei = stem.replace(/e/g, 'i');
  const ie = stem.replace(/i/g, 'e');
  if (ei !== stem) out.add(ei);
  if (ie !== stem) out.add(ie);
  return [...out];
}

/** 卡上恰好一个 root 词素（草稿闸门保证；取第一个防御性回退） */
export function extractRootMorpheme(card: Pick<WordCard, 'decomposition'>): {
  form: string;
  lemma: string;
} | null {
  const root = card.decomposition.find((m) => m.type === 'root');
  return root ? { form: root.form, lemma: root.lemma } : null;
}

/**
 * 归一化引文分块 vs 词素求交：
 * 1. form 归一化后在引文各分块内子串匹配（最可靠：词根表面形；最短 MIN_FORM_LEN）；
 * 2. lemma 按变体切分 → 粗词干 → e/i 交替变体 → 分块内子串匹配（最短 MIN_LEMMA_LEN）。
 */
export function intersectQuote(quote: string, morpheme: RootMorphemeRef): {
  hit: boolean;
  matchedBy: 'form' | 'lemma' | null;
  matchedToken: string | null;
} {
  const segments = quoteSegmentsForAudit(quote);
  if (segments.length === 0) return { hit: false, matchedBy: null, matchedToken: null };

  const form = normalizeForAudit(morpheme.form);
  if (form.length >= MIN_FORM_LEN) {
    for (const seg of segments) {
      if (seg.includes(form)) return { hit: true, matchedBy: 'form', matchedToken: form };
    }
  }

  for (const cand of lemmaCandidates(morpheme.lemma)) {
    const stem = stemCandidate(cand);
    for (const v of alternationVariants(stem)) {
      if (v.length < MIN_LEMMA_LEN) continue;
      for (const seg of segments) {
        if (seg.includes(v)) return { hit: true, matchedBy: 'lemma', matchedToken: v };
      }
    }
  }
  return { hit: false, matchedBy: null, matchedToken: null };
}

/** 单卡审计 */
export function auditCard(card: WordCard): EvidenceAuditRow {
  const rootId = card.rootIds[0] ?? '';
  const morph = extractRootMorpheme(card);
  const quote = card.verification.quote ?? '';
  const ref: RootMorphemeRef = {
    rootId,
    form: morph?.form ?? '',
    lemma: morph?.lemma ?? '',
  };
  const r = morph ? intersectQuote(quote, ref) : { hit: false, matchedBy: null, matchedToken: null };
  return {
    surface: card.surface,
    rootId,
    rootForm: morph?.form ?? '',
    rootLemma: morph?.lemma ?? '',
    hit: r.hit,
    matchedBy: r.matchedBy,
    matchedToken: r.matchedToken,
    quotePreview: quote.replace(/\s+/g, ' ').slice(0, 160),
  };
}

/** 全量卡审计（输入序 = 输出序，确定性） */
export function auditCards(cards: readonly WordCard[]): EvidenceAuditResult {
  const rows = cards.map(auditCard);
  const hits = rows.filter((r) => r.hit).length;
  const noHits = rows.length - hits;
  return {
    rows,
    hits,
    noHits,
    noHitRate: rows.length === 0 ? 0 : noHits / rows.length,
  };
}
