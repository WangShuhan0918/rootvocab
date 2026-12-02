/**
 * 证据交集审计纯核心（D15 M3）：词源引文 verification.quote ∩ 词根词素 lemma/form。
 *
 * 定位：语义是否「命中词根」的**机械代理**（warning 级，非 error）——
 * 引文是 Wiktionary 词源原文（抽取不生成），词素是草稿层拆解；
 * 二者归一化后有交集 = 该词的词源证据里出现了它的词根形态。
 *
 * 红线：
 *  - 纯函数：无 node API、无副作用、无 `new Date()`；
 *  - 归一化只做机械变换（小写 / 去变音符 / 去标点空白 / 粗词干），
 *    不引入语义词典、不硬修同形异义（已知 no-hit 来源登记，不猜测）；
 *  - no-hit 是信号不是定罪：ai-draft 卡的引文可能不含词根表层形
 *    （音变/借词路径），进审核队列由人工复核。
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

/**
 * 归一化：小写 + NFD 去变音符 + 仅保留 a-z0-9。
 * （wikitext 中的希腊字母原形会被丢弃，依赖其 ASCII 音译形态参与匹配。）
 */
export function normalizeForAudit(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

/**
 * lemma 候选切分：`mens, mentis（心智）` → ['mens','mentis']；
 * 按 `/`、空白、中英文括号、顿号、逗号、分号切开，逐段归一化。
 */
export function lemmaCandidates(lemma: string): string[] {
  return lemma
    .split(/[\/\s（）()、,;:·]+/)
    .map((p) => normalizeForAudit(p))
    .filter((p) => p.length >= 3);
}

/**
 * 粗词干：去常见拉丁语尾（长度 >4 时才剥），保留 ≥3 字母。
 * 例：specere → spec；noscere → nosc；不是形态学分析，只是召回辅助。
 */
const LATIN_ENDINGS = ['ere', 'ari', 'iri', 'isse', 'untur', 'tio', 'tus', 'tum', 'us', 'um', 'is', 'ae', 'a', 'e', 'i', 'o'];

export function stemCandidate(c: string): string {
  if (c.length <= 4) return c;
  for (const end of LATIN_ENDINGS) {
    if (c.endsWith(end) && c.length - end.length >= 3) {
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
 * 归一化引文 vs 词素求交：
 * 1. form 归一化后直接子串匹配（最可靠：词根表层形）；
 * 2. lemma 切分候选 → 粗词干 → 子串匹配（含 e/i 交替变体）。
 * 候选长度 <3 不参与（避免单字母误命中）。
 */
export function intersectQuote(quote: string, morpheme: RootMorphemeRef): {
  hit: boolean;
  matchedBy: 'form' | 'lemma' | null;
  matchedToken: string | null;
} {
  const q = normalizeForAudit(quote);
  if (!q) return { hit: false, matchedBy: null, matchedToken: null };

  const form = normalizeForAudit(morpheme.form);
  if (form.length >= 3 && q.includes(form)) {
    return { hit: true, matchedBy: 'form', matchedToken: form };
  }

  for (const cand of lemmaCandidates(morpheme.lemma)) {
    const stem = stemCandidate(cand);
    for (const v of alternationVariants(stem)) {
      if (v.length >= 3 && q.includes(v)) {
        return { hit: true, matchedBy: 'lemma', matchedToken: v };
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
