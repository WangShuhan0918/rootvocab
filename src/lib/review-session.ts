/**
 * 复习会话装配——纯函数核（D22 3b + D23/D25/D26 修订 · 2026-12-21）。
 * 无 DB / RN 依赖；tests/ 只测本模块。读库胶水在 app/review.tsx。
 *
 * 复习流（每词）：
 *  1. **主测：新题 cloze**——由词卡 `examples[0]` 的语境句挖空目标词派生（D23 修订：
 *     用户「在复习阶段不要做原来 L2 的题目，要出新题」；L2 原 cloze 与本句不同源）。
 *     派生失败（句中无该词形，36/1300）回退 bank cloze（§7.6 见 `deriveNewCloze`）。
 *     仍按 FSRS `reps` 三档渐进遮蔽（D22 §2.3；《科学之路》自监督「可见部分逐步收缩」）。
 *     D24 修订：选项集改为「正确词 + 同根词（cognates 解析为在库 id）优先 + bank cloze
 *     补足」，呈现顺序由词 id 确定性打乱（防正确项位次偏置）；词根提示移出作答区，
 *     仅在提交后的结果解析区展示（见 review.tsx）。
 *  2. **看英文选中文（e2zh，D26 修订）**——surface → gloss 的巩固题。D26 起填空反馈
 *     立即给完整解析（句意/词素/助记，来自词卡字段），原「看中文选英文」会因解析里的
 *     中文释义送分，故方向反转：看过解析后再做一次英→中提取（测试效应巩固）。
 *     事件 flag `review-e2zh`（role=aux，不改排期）；巩固题错选不进混淆对
 *     （storage.getConfusionPairs 排除该 flag——刚看过解析的混淆不是真实弱点）。
 *  3. **条件辅测**（D22 §2.3，每词 0–1 条）：`lapses ≥ 1` → 拼写；否则有混淆对 → 辨析 MCQ。
 *
 * D25 → D26 批次结构：按根分批的三阶段骨架保留（填空 → 巩固 → 辅测），但 D26 起解析
 * 随填空反馈立即给出，防泄露约束解除；巩固题呈现顺序仍按「词根 + 日期」确定性打乱
 * （seed = `consolidate-${rootId}-${dateKey}`，跨会话可复现，不读墙钟）。
 *
 * 排期纪律：**只有主测作答驱动 applyRating**（flags=review-main 一次性裁决），
 * 巩固题与辅测只写 response_events——理由同 D22：若拼写弱触发 Again，会出现
 * 「拼写弱 → Again → 10min 后重测仍拼错 → Again」死循环；事件仍进入混淆分析与优化数据。
 */
import type { ClozeQuestion, MeaningMcq, WordCard } from '../types/schema';
import type { ReviewCardRow } from './fsrs';

export type MaskingTier = 'root-hint' | 'pos-only' | 'bare';
export type ReviewAux =
  | { kind: 'spell'; questionId: string }
  | {
      kind: 'confusion-mcq';
      questionId: string;
      /** 曾被误答成的对手词 id（反馈时点名「你把它误选为 X」） */
      confusedWith: readonly string[];
    };

export interface ReviewVisitItem {
  wordId: string;
  /** 渐进遮蔽档位（见模块头） */
  tier: MaskingTier;
  /** 主测：新题 cloze（由词卡 examples 派生；派生失败回退 bank cloze） */
  main: ClozeQuestion;
  /** 看英文选中文巩固题（surface → gloss）；无可用干扰项时为 null（防御） */
  e2zh: MeaningMcq | null;
  aux: ReviewAux | null;
}

/**
 * 词根批次（D25/D26）：一个批次 = 一个词根当天到期的词，按三阶段执行——
 * `items`（选词填空顺序 = 到期队列序）→ `consolidateOrder`（打乱后的巩固题呈现顺序）
 * → `auxOrder`（本批有辅测的词，选词填空顺序）。
 */
export interface ReviewRootBatch {
  /** 根 id（词未归属任何根时为 null，防御） */
  rootId: string | null;
  /** 本批词条（按选词填空顺序 = 到期队列序） */
  items: ReviewVisitItem[];
  /** 巩固题（e2zh）阶段的呈现顺序（本批词 id 的确定性打乱） */
  consolidateOrder: string[];
  /** 辅测阶段的呈现顺序（本批有辅测的词 id，按选词填空顺序） */
  auxOrder: string[];
}

export interface BuildReviewVisitInput {
  /** 本次到期队列（已按日计划取前 M，超期最久优先） */
  wordIds: readonly string[];
  /** wordId → FSRS 卡（用于 reps / lapses） */
  cardByWord: ReadonlyMap<string, ReviewCardRow>;
  /** wordId → bank cloze（派生失败时回退主测；同根不足时的干扰项补足来源） */
  clozeQuestionByWord: ReadonlyMap<string, ClozeQuestion>;
  /** 全量词条（派生新题、zh2e 与干扰项解析表面） */
  wordsById: ReadonlyMap<string, WordCard>;
  /** wordId → meaning-mcq 题 id（每词取首个，作辨析辅测） */
  mcqQuestionIdByWord: ReadonlyMap<string, string>;
  /** wordId → spell 题 id（每词取首个） */
  spellQuestionIdByWord: ReadonlyMap<string, string>;
  /** 聚合混淆对：wordId → 被误答成的对手词集合（getConfusionPairs 派生） */
  confusedWithByWord: ReadonlyMap<string, ReadonlySet<string>>;
  /**
   * 拼写辅测开关（D22 §2.3「或用户在设置里调高拼写权重」；设置项 3c 接入）。
   * 默认 true = 走 lapses 规则。false 时 lapses 词改走混淆对辅测（若有）。
   */
  spellAuxEnabled?: boolean;
  /**
   * D25/D26：巩固题打乱种子的日期部分（YYYY-MM-DD）。缺省空串 = 跨会话同序
   *（与 `assembleDailyPlan` 组内洗牌同纪律：同日同输入必须同序）。
   */
  dateKey?: string;
}

/** 渐进遮蔽档位：reps 是「历史评分次数」，首评（reps≤1）给最多支架 */
export function maskingTierForReps(reps: number): MaskingTier {
  if (reps <= 1) return 'root-hint';
  if (reps === 2) return 'pos-only';
  return 'bare';
}

/** 正则转义：把词形安全地嵌入 \\b 边界表达式 */
function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * 在语境句里把目标词挖成空位：词边界 + 大小写不敏感，替换为 `____`。
 * 无匹配（词形不在句中，如屈折变化）返回 null，由调用方回退。
 */
export function blankSurfaceInSentence(sentence: string, surface: string): string | null {
  if (!sentence || !surface) return null;

  // 复习例句允许词形变化（degenerate/degenerated、prospect/prospects）。
  // 先命中原形，再按常见屈折/派生形式匹配，减少误回退到旧 bank cloze。
  const candidates = [surface.toLowerCase()];
  const lower = surface.toLowerCase();
  if (lower.endsWith('e')) {
    const stem = lower.slice(0, -1);
    candidates.push(stem + 'ed', stem + 'ing', stem + 'er', stem + 'ers', stem + 's');
  } else if (lower.endsWith('y')) {
    const stem = lower.slice(0, -1);
    candidates.push(stem + 'ies', stem + 'ied');
  } else {
    candidates.push(lower + 's', lower + 'es', lower + 'ed', lower + 'd', lower + 'ing', lower + 'er', lower + 'ers');
  }
  candidates.push(
    lower + 'al', lower + 'ic', lower + 'ion', lower + 'ism', lower + 'ist',
    lower + 'ive', lower + 'ory', lower + 'ly', lower + 'ment', lower + 'ance',
    lower + 'ence', lower + 'ate', lower + 'ation', lower + 'y',
  );

  const unique = [...new Set(candidates)].sort((a, b) => b.length - a.length);
  for (const candidate of unique) {
    if (!candidate) continue;
    const exact = new RegExp(`\\b${escapeRegExp(candidate)}\\b`, 'i');
    if (exact.test(sentence)) return sentence.replace(exact, '____');

    // 复合词 / 学科派生词可能把词根化为词内片段，例如 phototropism。
    // 只对足够长的候选允许完整英文字母片段包含关系，避免短后缀误挖词。
    if (candidate.length >= 6) {
      const lowerSentence = sentence.toLowerCase();
      const hit = lowerSentence.indexOf(candidate);
      if (hit >= 0) {
        let start = hit;
        let end = hit + candidate.length;
        while (start > 0 && /[A-Za-z]/.test(sentence[start - 1])) start--;
        while (end < sentence.length && /[A-Za-z]/.test(sentence[end])) end++;
        return `${sentence.slice(0, start)}____${sentence.slice(end)}`;
      }
    }
  }
  return null;
}

/**
 * cloze 选项集（D24 修订）：正确词 + 同根词（cognates，优先于一切其他来源）+ bank cloze 选项补足至 4。
 * 不重复、正确词始终在列；同根词不足 4 项时，不足部分由 bank cloze 选项（其他词根）补足——
 * 与 zh2e 的「同根不足 2 个时从其他词根补足至所需选项数量」同口径。派生新题与 zh2e
 * 共用同一套选项（各环节自行确定性打乱呈现顺序），避免两处维护漂移。
 */
function optionIdsFor(
  word: WordCard,
  bankCloze: ClozeQuestion | null,
  cognateIds: readonly string[],
): string[] {
  const ids = [word.id];
  for (const c of cognateIds) {
    if (ids.length >= 4) break;
    if (ids.includes(c)) continue;
    ids.push(c);
  }
  const bank = bankCloze?.options ?? [];
  for (const b of bank) {
    if (ids.length >= 4) break;
    if (ids.includes(b)) continue;
    ids.push(b);
  }
  return ids;
}

/**
 * 由词卡派生复习主测（D23 修订·2026-12-12）：
 * 用 `examples[0].en` 的语境句挖空目标词——与 L2 的 bank cloze 不同句、不同空位语境，
 * 识记退化为「回译新句」而不是「认出原题」。派生失败返回 null，由 buildReviewVisit 回退 bank cloze。
 */
export function deriveNewCloze(
  word: WordCard,
  bankCloze: ClozeQuestion | null,
  cognateIds: readonly string[] = word.cognates,
): ClozeQuestion | null {
  const ex = word.examples?.[0]?.en;
  if (!ex) return null;
  const blanked = blankSurfaceInSentence(ex, word.surface);
  if (!blanked) return null;
  return {
    id: `review-cloze-${word.id}`,
    type: 'cloze',
    wordIds: [word.id],
    rootIds: word.rootIds,
    difficulty: word.difficulty,
    generatorVersion: 'review-new-cloze@2',
    provenance: word.provenance,
    reviewStatus: word.reviewStatus,
    sentence: blanked,
    requiredPos: word.pos,
    correctWordId: word.id,
    // D24：同根干扰项优先 + 确定性打乱（防正确项固定位次可猜）
    options: deterministicShuffle(optionIdsFor(word, bankCloze, cognateIds), `review-cloze-${word.id}`),
  };
}

/**
 * 确定性打乱（D24）：Fisher-Yates + FNV-1a 派生混洗器。种子传入即定——
 * 同词同结果、跨会话可复现、不读墙钟（与既有 FNV-1a 纪律一致）。
 */
function deterministicShuffle<T>(items: readonly T[], seed: string): T[] {
  const out = [...items];
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const rand = () => {
    h ^= h >>> 16;
    h = Math.imul(h, 2246822507);
    h ^= h >>> 13;
    h = Math.imul(h, 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * 看英文选中文巩固题（D26 修订，原「看中文选英文」zh2e）：
 * stem = surface（英文词），options = 中文释义（目标 gloss + 3 干扰词 gloss）。
 * 填空反馈已给完整解析（D26），本环节是看过解析后的提取巩固（测试效应），
 * 不再是泄露敏感的真实测试——错选不入混淆对（见 getConfusionPairs）。
 * 干扰项口径沿用「同根优先 + bank 补足」（`optionIdsFor`），本函数只负责过滤
 * （去目标/去重/限 3 个）、gloss 解析与呈现顺序。
 * 全选项确定性打乱（含正确项落位），正确落位由打乱决定。
 * 按 meaning-mcq 形状返回（判分/事件可直接复用）。
 * 无可用干扰项时返回 null（防御；现有词库每词都有 bank cloze 选项或同根词）。
 */
export function deriveE2zh(
  word: WordCard,
  distractorIds: readonly string[],
  wordsById: ReadonlyMap<string, WordCard>,
): MeaningMcq | null {
  const distractors = [
    ...new Set(distractorIds.filter((id) => id !== word.id && wordsById.has(id))),
  ].slice(0, 3);
  if (distractors.length === 0) return null;

  // 全选项确定性打乱（正确项落位由打乱决定）；options 与 optionWordIds 同位：
  // options[i] = 第 i 项释义，optionWordIds[i] = 该释义所属词 id
  const ids = deterministicShuffle([word.id, ...distractors], `e2zh-${word.id}`);
  const options = ids.map((id) => wordsById.get(id)?.gloss ?? id);
  const correctIndex = ids.indexOf(word.id);

  return {
    id: `e2zh-${word.id}`,
    type: 'meaning-mcq',
    wordIds: [word.id],
    rootIds: word.rootIds,
    difficulty: word.difficulty,
    generatorVersion: 'review-e2zh@3',
    provenance: word.provenance,
    reviewStatus: word.reviewStatus,
    stem: word.surface, // 英文词（环节文案）
    options, // 中文释义
    optionWordIds: ids,
    correctIndex,
  };
}

export function buildReviewVisit(input: BuildReviewVisitInput): ReviewRootBatch[] {
  const spellEnabled = input.spellAuxEnabled ?? true;
  const dateKey = input.dateKey ?? '';
  const items: ReviewVisitItem[] = [];

  // 同根词解析索引：surface → id（id 与 surface 本批次恒等；索引显式建以容忍未来批次 id≠surface）
  const surfaceIndex = new Map<string, string>();
  for (const w of input.wordsById.values()) {
    surfaceIndex.set(w.surface.toLowerCase(), w.id);
  }

  for (const wordId of input.wordIds) {
    const card = input.cardByWord.get(wordId);
    if (!card) continue; // 防御：到期队列必须来自 review_cards
    const word = input.wordsById.get(wordId);
    if (!word) continue; // 防御：队列词必须在词库

    // D24：同根干扰项——cognates（surface 串）解析为在库词 id；不在本批次/重名/重复的跳过
    const cognateIds: string[] = [];
    for (const c of word.cognates) {
      const id = surfaceIndex.get(c.toLowerCase());
      if (!id || id === word.id || cognateIds.includes(id)) continue;
      cognateIds.push(id);
    }

    const bankCloze = input.clozeQuestionByWord.get(wordId) ?? null;
    // 主测优先用派生新题（同根干扰项优先 + 确定性打乱），bank cloze 仅作回退（36/1300 词例子不含词形时走这条）
    const main = deriveNewCloze(word, bankCloze, cognateIds) ?? bankCloze;
    if (!main) continue; // 无语境题无法主测（现有词库全覆盖）

    // 巩固题干扰项与主测同源：同根优先 + bank 补足（主测为 bank 回退时仍按同根优先）
    const e2zh = deriveE2zh(word, optionIdsFor(word, bankCloze, cognateIds), input.wordsById);

    let aux: ReviewAux | null = null;
    if (spellEnabled && card.lapses >= 1) {
      const spellQuestionId = input.spellQuestionIdByWord.get(wordId);
      if (spellQuestionId) aux = { kind: 'spell', questionId: spellQuestionId };
    }
    if (!aux && (input.confusedWithByWord.get(wordId)?.size ?? 0) > 0) {
      const mcqQuestionId = input.mcqQuestionIdByWord.get(wordId);
      if (mcqQuestionId) {
        aux = {
          kind: 'confusion-mcq',
          questionId: mcqQuestionId,
          confusedWith: [...(input.confusedWithByWord.get(wordId) ?? [])],
        };
      }
    }

    items.push({
      wordId,
      tier: maskingTierForReps(card.reps),
      main,
      e2zh,
      aux,
    });
  }

  // D25/D26：按词根分批（保留队列序作为批序——超期最久优先 → 今日按根序）
  const batches: ReviewRootBatch[] = [];
  const batchByRoot = new Map<string | null, ReviewRootBatch>();
  for (const item of items) {
    const rootId = input.wordsById.get(item.wordId)?.rootIds[0] ?? null;
    let batch = batchByRoot.get(rootId);
    if (!batch) {
      batch = { rootId, items: [], consolidateOrder: [], auxOrder: [] };
      batchByRoot.set(rootId, batch);
      batches.push(batch);
    }
    batch.items.push(item);
  }

  // D25/D26：各阶段的呈现顺序——巩固题按「词根+日期」确定性打乱（跨会话可复现，不读墙钟）；
  // 辅测沿用选词填空顺序（词形已冷，产出式回忆在最后）。
  for (const batch of batches) {
    batch.consolidateOrder = deterministicShuffle(
      batch.items.map((i) => i.wordId),
      `consolidate-${batch.rootId ?? 'none'}-${dateKey}`,
    );
    batch.auxOrder = batch.items.filter((i) => i.aux).map((i) => i.wordId);
  }

  return batches;
}
