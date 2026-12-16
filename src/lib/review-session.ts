/**
 * 复习会话装配——纯函数核（D22 3b + D23 修订 · 2026-12-12）。
 * 无 DB / RN 依赖；tests/ 只测本模块。读库胶水在 app/review.tsx。
 *
 * 复习流（每词）：
 *  1. **主测：新题 cloze**——由词卡 `examples[0]` 的语境句挖空目标词派生（D23 修订：
 *     用户「在复习阶段不要做原来 L2 的题目，要出新题」；L2 原 cloze 与本句不同源）。
 *     派生失败（句中无该词形，36/1300）回退 bank cloze（§7.6 见 `deriveNewCloze`）。
 *     仍按 FSRS `reps` 三档渐进遮蔽（D22 §2.3；《科学之路》自监督「可见部分逐步收缩」）。
 *  2. **看中文选英文**——gloss → 英文表面（D23 修订：用户「加一个给中文选英文的环节」）。
 *     始终出现，不参与排期（事件 role=aux，flags 带 review-zh2e）；判分/事件沿用 meaning-mcq 形状。
 *  3. **条件辅测**（D22 §2.3，每词 0–1 条）：`lapses ≥ 1` → 拼写；否则有混淆对 → 辨析 MCQ。
 *
 * 排期纪律：**只有主测作答驱动 applyRating**（flags=review-main 一次性裁决）。
 * zh2e 与辅测是「考核/诊断步骤」，只写 response_events——理由同 D22：若拼写弱触发 Again，
 * 会出现「拼写弱 → Again → 10min 后重测仍拼错 → Again」死循环；事件仍进入混淆分析与优化数据。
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
  /** 看中文选英文环节（gloss → 英文表面）；无可用干扰项时为 null（防御） */
  zh2e: MeaningMcq | null;
  aux: ReviewAux | null;
}

export interface BuildReviewVisitInput {
  /** 本次到期队列（已按日计划取前 M，超期最久优先） */
  wordIds: readonly string[];
  /** wordId → FSRS 卡（用于 reps / lapses） */
  cardByWord: ReadonlyMap<string, ReviewCardRow>;
  /** wordId → bank cloze（派生失败时回退主测；zh2e 干扰项来源） */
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
  const re = new RegExp(`\\b${escapeRegExp(surface)}\\b`, 'i');
  if (!re.test(sentence)) return null;
  return sentence.replace(re, '____');
}

/**
 * cloze 选项集：bank cloze 的 options（含正确词）；缺 bank 时用同根词补足到 ≥4，
 * 始终保证正确词在列——派生题与 zh2e 共用同一套选项，避免两处维护漂移。
 */
function optionIdsFor(word: WordCard, bankCloze: ClozeQuestion | null): string[] {
  const bank = bankCloze?.options ?? [];
  const ids = bank.includes(word.id) ? [...bank] : [word.id, ...bank];
  for (const c of word.cognates) {
    if (ids.includes(c)) continue;
    ids.push(c);
    if (ids.length >= 4) break;
  }
  return ids;
}

/**
 * 由词卡派生复习主测（D23 修订·2026-12-12）：
 * 用 `examples[0].en` 的语境句挖空目标词——与 L2 的 bank cloze 不同句、不同空位语境，
 * 识记退化为「回译新句」而不是「认出原题」。派生失败返回 null，由 buildReviewVisit 回退 bank cloze。
 */
export function deriveNewCloze(word: WordCard, bankCloze: ClozeQuestion | null): ClozeQuestion | null {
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
    generatorVersion: 'review-new-cloze@1',
    provenance: word.provenance,
    reviewStatus: word.reviewStatus,
    sentence: blanked,
    requiredPos: word.pos,
    correctWordId: word.id,
    options: optionIdsFor(word, bankCloze),
  };
}

/** FNV-1a 稳定偏移（同词同结果、跨会话可复现；不读墙钟） */
function fnv1aOffset(seed: string, size: number): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) % size;
}

/**
 * 看中文选英文环节（D23 修订·2026-12-12，用户「加一个给中文选英文的环节」）：
 * stem = gloss，options = 英文表面（目标 + 3 干扰项，干扰项优先取 bank cloze 的同根易混词）。
 * 目标落位用 FNV-1a 稳定偏移，避免「正确项总在第一位」的可猜性。
 * 按 meaning-mcq 形状返回（判分/事件可直接复用），type 字段仍是题库最接近的既有变体。
 * 无可用干扰项时返回 null（防御；现有词库每词都有 bank cloze 选项或同根词）。
 */
export function deriveZh2e(
  word: WordCard,
  distractorIds: readonly string[],
  wordsById: ReadonlyMap<string, WordCard>,
): MeaningMcq | null {
  const distractors = [
    ...new Set(distractorIds.filter((id) => id !== word.id && wordsById.has(id))),
  ].slice(0, 3);
  if (distractors.length === 0) return null;

  const options = [...distractors];
  const correctIndex = fnv1aOffset(word.id, options.length + 1);
  options.splice(correctIndex, 0, word.id);

  return {
    id: `zh2e-${word.id}`,
    type: 'meaning-mcq',
    wordIds: [word.id],
    rootIds: word.rootIds,
    difficulty: word.difficulty,
    generatorVersion: 'review-zh2e@1',
    provenance: word.provenance,
    reviewStatus: word.reviewStatus,
    stem: word.gloss, // 中文释义（环节文案）
    options, // 英文表面
    optionWordIds: options.map((surface) => surface),
    correctIndex,
  };
}

export function buildReviewVisit(input: BuildReviewVisitInput): ReviewVisitItem[] {
  const spellEnabled = input.spellAuxEnabled ?? true;
  const items: ReviewVisitItem[] = [];

  for (const wordId of input.wordIds) {
    const card = input.cardByWord.get(wordId);
    if (!card) continue; // 防御：到期队列必须来自 review_cards
    const word = input.wordsById.get(wordId);
    if (!word) continue; // 防御：队列词必须在词库

    const bankCloze = input.clozeQuestionByWord.get(wordId) ?? null;
    // 主测优先用派生新题，bank cloze 仅作回退（36/1300 词例子不含词形时走这条）
    const main = deriveNewCloze(word, bankCloze) ?? bankCloze;
    if (!main) continue; // 无语境题无法主测（现有词库全覆盖）

    const zh2e = deriveZh2e(word, main.options, input.wordsById);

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
      zh2e,
      aux,
    });
  }

  return items;
}
