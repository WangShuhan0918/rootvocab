import { describe, expect, it } from 'vitest';
import {
  BATCH_DRAFT,
  DRAFT_CLOZE,
  DRAFT_WORDS,
  type BatchDraft,
} from '../data/drafts/batch2-spect.draft';
import { QUESTIONS } from '../data/questions.gen-nat-cog';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import { WORDS } from '../data/words.gen-nat-cog';
import { ALL_WORDS } from '../src/lib/data';
import type { Provenance } from '../src/types/schema';
import {
  assembleWordCard,
  generateCloze,
  generateMeaningMcq,
  generateMorphemeMatch,
  generateSpell,
  pickClozeDistractors,
  pickMcqDistractors,
  seededShuffle,
  surfaceInSentence,
  validateBatchShape,
  type EtymologyCacheEntry,
  type QuestionMeta,
  type ShapeContext,
} from '../scripts/batch-lib';

const PV: Provenance = {
  generatedBy: 'batch-lib-test',
  generatedAt: '2026-12-01T00:00:00.000Z',
};
const META: QuestionMeta = {
  generatorVersion: 'test@0.1',
  provenance: PV,
  reviewStatus: 'verified',
};

const spect = ROOTS_SAMPLE.find((r) => r.id === 'spect')!;
const wordById = new Map(ALL_WORDS.map((w) => [w.id, w]));
const circumspect = wordById.get('circumspect')!;
const circumspectCloze = DRAFT_CLOZE[0];

function evidenceEntry(
  surface: string,
  over: Partial<EtymologyCacheEntry> = {},
): EtymologyCacheEntry {
  return {
    url: `https://en.wiktionary.org/wiki/${surface}`,
    etymology: `From Latin ${surface}… Wiktionary quotation for ${surface}.`,
    ipa: { uk: `/ˈ${surface}/`, us: `/ˈ${surface}/` },
    ...over,
  };
}

function fullEvidence(): Record<string, EtymologyCacheEntry> {
  return Object.fromEntries(
    DRAFT_WORDS.map((w) => [w.surface.toLowerCase(), evidenceEntry(w.surface)]),
  );
}

function shapeCtx(overrides: Partial<ShapeContext> = {}): ShapeContext {
  return {
    root: spect,
    existingPool: WORDS,
    allRoots: ROOTS_SAMPLE,
    existingWordIds: new Set(WORDS.map((w) => w.id)),
    existingQuestionIds: new Set(QUESTIONS.map((q) => q.id)),
    existingSurfaces: new Set(WORDS.map((w) => w.surface)),
    ...overrides,
  };
}

describe('batch-lib：确定性与词边界', () => {
  it('seededShuffle 同 seed 同输出，且不丢不增元素', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    const a = seededShuffle(items, 'seed-a');
    const b = seededShuffle(items, 'seed-a');
    expect(a).toEqual(b);
    expect([...a].sort((x, y) => x - y)).toEqual([...items].sort((x, y) => x - y));
  });

  it('surfaceInSentence：整词边界 + 大小写不敏感', () => {
    expect(surfaceInSentence('The suspect fled.', 'suspect')).toBe(true);
    expect(surfaceInSentence('The SUSPECT fled.', 'suspect')).toBe(true);
    expect(surfaceInSentence('He suspects nothing.', 'suspect')).toBe(false);
    expect(surfaceInSentence('respect the rule', 'spect')).toBe(false);
  });
});

describe('batch-lib：干扰项选择', () => {
  it('MCQ：同根词优先、释义去重、排除自身', () => {
    const distractors = pickMcqDistractors(circumspect, ALL_WORDS, 3);
    expect(distractors).toHaveLength(3);
    for (const d of distractors) {
      expect(d.id).not.toBe(circumspect.id);
      expect(d.gloss).not.toBe(circumspect.gloss);
      expect(d.rootIds).toContain('spect');
    }
    expect(new Set(distractors.map((d) => d.gloss)).size).toBe(3);
  });

  it('cloze：干扰项全部异词性，且 surface 不出现在句中', () => {
    const distractors = pickClozeDistractors(
      circumspect,
      ALL_WORDS,
      circumspectCloze.sentence,
      3,
    );
    expect(distractors).toHaveLength(3);
    for (const d of distractors) {
      expect(d.pos).not.toBe('adj');
      expect(surfaceInSentence(circumspectCloze.sentence, d.surface)).toBe(false);
    }
  });
});

describe('batch-lib：模板出题', () => {
  it('meaning-mcq：4 选项、optionWordIds 与 options 同位、确定性', () => {
    const q = generateMeaningMcq(circumspect, ALL_WORDS, META);
    expect(q.options).toHaveLength(4);
    expect(q.optionWordIds).toHaveLength(4);
    expect(new Set(q.optionWordIds).size).toBe(4);
    expect(q.optionWordIds[q.correctIndex]).toBe(circumspect.id);
    expect(q.options[q.correctIndex]).toBe(circumspect.gloss);
    q.optionWordIds.forEach((oid, i) => {
      expect(q.options[i]).toBe(wordById.get(oid)?.gloss);
    });
    expect(generateMeaningMcq(circumspect, ALL_WORDS, META)).toEqual(q);
  });

  it('meaning-mcq：干扰项池枯竭 → 抛错', () => {
    expect(() => generateMeaningMcq(circumspect, [circumspect], META)).toThrow(
      /干扰项不足/,
    );
  });

  it('spell：中文释义线索 + 词根提示 + accepted 词形', () => {
    const q = generateSpell(circumspect, spect, META);
    expect(q.id).toBe('spell-circumspect');
    expect(q.clueZh).toBe(circumspect.gloss);
    expect(q.rootHint).toBe('spect = 看');
    expect(q.accepted).toEqual(['circumspect']);
  });

  it('cloze：词性隔离、唯一解依赖的异词性选项、答案与干扰项均不泄露', () => {
    const sentence = circumspectCloze.sentence;
    const q = generateCloze(circumspect, sentence, ALL_WORDS, META);
    expect(q.id).toBe('cloze-spect-circumspect');
    expect(q.requiredPos).toBe('adj');
    expect(q.correctWordId).toBe('circumspect');
    expect(q.options).toHaveLength(4);
    expect(q.options).toContain('circumspect');
    const distractors = q.options.filter((oid) => oid !== 'circumspect');
    expect(distractors).toHaveLength(3);
    for (const oid of distractors) {
      expect(wordById.get(oid)?.pos).not.toBe('adj');
      expect(surfaceInSentence(sentence, wordById.get(oid)!.surface)).toBe(false);
    }
    expect(surfaceInSentence(sentence, 'circumspect')).toBe(false);
    expect(generateCloze(circumspect, sentence, ALL_WORDS, META)).toEqual(q);
  });

  it('cloze：缺空位 / 答案泄露 → 抛错', () => {
    expect(() =>
      generateCloze(circumspect, 'There is no blank in this sentence.', ALL_WORDS, META),
    ).toThrow(/空位/);
    expect(() =>
      generateCloze(circumspect, 'A circumspect ____ choice.', ALL_WORDS, META),
    ).toThrow(/泄露/);
  });

  it('morpheme-match：4 选 1，正确位指向核心意象', () => {
    const q = generateMorphemeMatch(spect, ROOTS_SAMPLE, META);
    expect(q.id).toBe('mm-spect');
    expect(q.stem).toBe('spect');
    expect(q.options).toHaveLength(4);
    expect(new Set(q.options).size).toBe(4);
    expect(q.options).toContain('看');
    expect(q.options[q.correctIndex]).toBe('看');
  });
});

describe('batch-lib：组装与形状闸门', () => {
  it('assembleWordCard：签署 → verified，未签 → ai-draft；证据硬校验前置', () => {
    const draft = DRAFT_WORDS[0];
    const evidence: EtymologyCacheEntry = {
      url: 'https://en.wiktionary.org/wiki/circumspect',
      etymology: 'From Latin circumspicere, from circum + specere.',
      ipa: { uk: '/ˈsɜː.kəm.spekt/', us: '/ˈsɝː.kəm.spekt/' },
    };
    const opts = {
      generatedAt: '2026-12-01T00:00:00Z',
      evidenceCheckedBy: 'test',
      evidenceCheckedAt: '2026-12-01',
    };

    const signed = assembleWordCard(draft, evidence, 'spect', {
      ...opts,
      sign: { by: 'tester', at: '2026-12-01' },
    });
    expect(signed.reviewStatus).toBe('verified');
    expect(signed.verification.method).toBe('source-quote');
    expect(signed.verification.quote).toContain('circumspicere');
    expect(signed.verification.sourceUrl).toContain('circumspect');
    expect(signed.provenance.reviewedBy).toBe('tester');
    expect(signed.ipa).toEqual({ uk: '/ˈsɜː.kəm.spekt/', us: '/ˈsɝː.kəm.spekt/' });
    expect(signed.rootIds).toEqual(['spect']);

    const draftCard = assembleWordCard(draft, evidence, 'spect', opts);
    expect(draftCard.reviewStatus).toBe('ai-draft');
    expect(draftCard.provenance.reviewedBy).toBeUndefined();

    expect(() =>
      assembleWordCard(draft, { ...evidence, etymology: null }, 'spect', opts),
    ).toThrow(/词源/);
    expect(() =>
      assembleWordCard(draft, { ...evidence, ipa: { uk: '', us: '/x/' } }, 'spect', opts),
    ).toThrow(/IPA/);
  });

  it('validateBatchShape：真实草稿 + 齐备证据 → 零错', () => {
    expect(validateBatchShape(BATCH_DRAFT, fullEvidence(), shapeCtx())).toEqual([]);
  });

  it('validateBatchShape：缺证据 / IPA 不齐 → 结构化 error', () => {
    const evMissing = Object.fromEntries(
      DRAFT_WORDS.filter((w) => w.surface !== 'introspection').map((w) => [
        w.surface.toLowerCase(),
        evidenceEntry(w.surface),
      ]),
    );
    const missing = validateBatchShape(BATCH_DRAFT, evMissing, shapeCtx());
    expect(missing.some((e) => e.path === 'evidence.introspection')).toBe(true);

    const evIpa = fullEvidence();
    evIpa.circumspect = evidenceEntry('circumspect', { ipa: { uk: '' } });
    const ipa = validateBatchShape(BATCH_DRAFT, evIpa, shapeCtx());
    expect(ipa.some((e) => e.path === 'evidence.circumspect.ipa')).toBe(true);
  });

  it('validateBatchShape：词/题 id 冲突与 rootId 不符 → error', () => {
    const wordConflict = validateBatchShape(
      BATCH_DRAFT,
      fullEvidence(),
      shapeCtx({
        existingWordIds: new Set([...WORDS.map((w) => w.id), 'circumspect']),
      }),
    );
    expect(wordConflict.some((e) => e.path === 'word.circumspect')).toBe(true);

    const questionConflict = validateBatchShape(
      BATCH_DRAFT,
      fullEvidence(),
      shapeCtx({
        existingQuestionIds: new Set([...QUESTIONS.map((q) => q.id), 'mm-spect']),
      }),
    );
    expect(questionConflict.some((e) => e.path === 'question.mm-spect')).toBe(true);

    const rootMismatch = validateBatchShape(
      { ...BATCH_DRAFT, rootId: 'gen' },
      fullEvidence(),
      shapeCtx(),
    );
    expect(rootMismatch.some((e) => e.path === 'draft.rootId')).toBe(true);
  });

  it('validateBatchShape：同词性池不足 → 拦截（不放宽 cloze 唯一解）', () => {
    const singleDraft: BatchDraft = {
      ...BATCH_DRAFT,
      words: [{ ...DRAFT_WORDS[0], cognates: [] }],
      cloze: [circumspectCloze],
    };
    const adjOnly = WORDS.filter((w) => w.pos === 'adj');
    const errors = validateBatchShape(
      singleDraft,
      { circumspect: evidenceEntry('circumspect') },
      shapeCtx({ existingPool: adjOnly }),
    );
    expect(errors.some((e) => e.path === 'cloze.circumspect.options')).toBe(true);
    expect(errors.some((e) => e.message.includes('同词性候选破坏唯一解'))).toBe(true);
  });

  it('validateBatchShape：MCQ 池枯竭 → 拦截', () => {
    const singleDraft: BatchDraft = {
      ...BATCH_DRAFT,
      words: [{ ...DRAFT_WORDS[0], cognates: [] }],
      cloze: [circumspectCloze],
    };
    const errors = validateBatchShape(
      singleDraft,
      { circumspect: evidenceEntry('circumspect') },
      shapeCtx({ existingPool: [] }),
    );
    expect(errors.some((e) => e.path === 'mcq.circumspect')).toBe(true);
  });
});
