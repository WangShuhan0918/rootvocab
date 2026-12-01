import { describe, expect, it } from 'vitest';
import { CLOZE_NOTES, type ClozeNote } from '../data/cloze.notes.gen-nat-cog';
import { DISCRIMINATIONS, type DiscriminationEntry } from '../data/discrimination.gen-nat-cog';
import { ROOT_MEMORIES, type RootMemoryEntry } from '../data/roots.memory.gen-nat-cog';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import {
  ALL_QUESTIONS,
  ALL_WORDS,
  getClozeNote,
  getDataBundle,
  getDiscrimination,
  getRootMemory,
  validateClozeNotes,
  validateDiscriminations,
  validateRootMemory,
} from '../src/lib/data';
import type { Provenance, ReviewStatus } from '../src/types/schema';

const PV: Provenance = {
  generatedBy: 'test',
  generatedAt: '2026-01-01T00:00:00.000Z',
};

const rootById = new Map(ROOTS_SAMPLE.map((r) => [r.id, r]));
const wordById = new Map(ALL_WORDS.map((w) => [w.id, w]));
const mcqOptionWordIds = new Set(
  ALL_QUESTIONS.filter((q) => q.type === 'meaning-mcq').flatMap((q) => q.optionWordIds),
);
const clozeIds = new Set(
  ALL_QUESTIONS.filter((q) => q.type === 'cloze').map((q) => q.id),
);

function memoryEntry(
  overrides: Partial<RootMemoryEntry> = {},
): RootMemoryEntry {
  return {
    rootId: 'gen',
    senses: [{ sense: '测试义', gloss: '测试释义', hook: '测试钩子' }],
    memoryHook: '根级钩子',
    analogies: [],
    reviewStatus: 'verified',
    provenance: PV,
    ...overrides,
  };
}

function discriminationEntry(
  overrides: Partial<DiscriminationEntry> = {},
): DiscriminationEntry {
  return {
    wordId: 'congenital',
    confusionWordId: 'innate',
    relation: 'near-synonym',
    whyNot: '差异说明',
    anchor: '锚点',
    reviewStatus: 'verified',
    provenance: PV,
    ...overrides,
  };
}

function clozeNoteEntry(overrides: Partial<ClozeNote> = {}): ClozeNote {
  return {
    questionId: 'cloze-1',
    translation: '测试句中文翻译',
    explanation: '测试理解解析',
    reviewStatus: 'verified',
    provenance: PV,
    ...overrides,
  };
}

describe('扩展数据装载与索引', () => {
  it('DataBundle 扩展 Map 全部命中', () => {
    const bundle = getDataBundle();
    expect(bundle.rootMemoryById.get('gen')?.senses.length).toBeGreaterThan(0);
    expect(bundle.rootMemoryById.get('nat')?.memoryHook).toBeTruthy();
    expect(bundle.rootMemoryById.get('cog')?.analogies.length).toBeGreaterThan(0);
    expect(bundle.rootMemoryById.get('spect')?.senses).toHaveLength(3);
    expect(bundle.discriminationByPair.get('congenital::innate')?.whyNot).toContain(
      'innate',
    );
    expect(bundle.clozeNoteById.get('cloze-1')?.translation).toContain('新兴产业');
    expect(bundle.clozeNoteById.get('cloze-6')?.explanation).toContain('cognition');
    expect(bundle.clozeNoteById.get('cloze-spect-circumspect')?.translation).toContain(
      '谨慎',
    );
    expect(bundle.clozeNoteById.get('cloze-spect-prospect')?.explanation).toContain(
      'prospect',
    );
  });

  it('根数据本体可直接读取', () => {
    expect(ROOT_MEMORIES).toHaveLength(4);
    expect(ROOT_MEMORIES.map((m) => m.rootId).sort()).toEqual([
      'cog',
      'gen',
      'nat',
      'spect',
    ]);
    expect(DISCRIMINATIONS).toHaveLength(1);
    expect(DISCRIMINATIONS[0].wordId).toBe('congenital');
    expect(DISCRIMINATIONS[0].confusionWordId).toBe('innate');
  });

  it('getRootMemory 命中/未命中', () => {
    expect(getRootMemory('gen')?.rootId).toBe('gen');
    expect(getRootMemory('spect')?.senses).toHaveLength(3);
    expect(getRootMemory('nope')).toBeUndefined();
    expect(getRootMemory('gen', [])).toBeUndefined();
  });

  it('getDiscrimination 命中/未命中', () => {
    expect(getDiscrimination('congenital', 'innate')?.anchor).toContain('congenital');
    expect(getDiscrimination('congenital', 'inborn')).toBeUndefined();
    expect(getDiscrimination('nascent', 'innate')).toBeUndefined();
    expect(getDiscrimination('congenital', 'innate', [])).toBeUndefined();
  });

  it('getClozeNote 命中/未命中；20 道 cloze 各一条（含 spect 批次2）', () => {
    expect(CLOZE_NOTES).toHaveLength(20);
    expect(getClozeNote('cloze-1')?.translation).toContain('新兴产业');
    expect(getClozeNote('cloze-6')?.explanation).toContain('cognition');
    expect(getClozeNote('cloze-spect-introspection')?.translation).toContain('内省');
    expect(getClozeNote('cloze-spect-suspect')?.translation).toContain('审计');
    expect(getClozeNote('mcq-gen')).toBeUndefined();
    expect(getClozeNote('cloze-1', [])).toBeUndefined();
  });
});

describe('validateRootMemory 边界', () => {
  it('合法条目（verified）零错零警', () => {
    const r = validateRootMemory([memoryEntry()], rootById);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([]);
  });

  it('rootId 不在冻结清单 → error', () => {
    const r = validateRootMemory([memoryEntry({ rootId: 'ghost' })], rootById);
    expect(r.errors.some((e) => e.path.includes('rootId'))).toBe(true);
  });

  it('senses 为空 → error', () => {
    const r = validateRootMemory([memoryEntry({ senses: [] })], rootById);
    expect(r.errors.some((e) => e.path.includes('senses'))).toBe(true);
  });

  it('义项缺 hook → error', () => {
    const r = validateRootMemory(
      [memoryEntry({ senses: [{ sense: 'x', gloss: 'y', hook: '   ' }] })],
      rootById,
    );
    expect(r.errors.some((e) => e.path.includes('hook'))).toBe(true);
  });

  it('根级 memoryHook 为空 → error', () => {
    const r = validateRootMemory([memoryEntry({ memoryHook: '' })], rootById);
    expect(r.errors.some((e) => e.path.includes('memoryHook'))).toBe(true);
  });

  it('非法 reviewStatus → error；ai-draft → warning', () => {
    const bad = validateRootMemory(
      [memoryEntry({ reviewStatus: 'banana' as ReviewStatus })],
      rootById,
    );
    expect(bad.errors.some((e) => e.path.includes('reviewStatus'))).toBe(true);

    const draft = validateRootMemory([memoryEntry({ reviewStatus: 'ai-draft' })], rootById);
    expect(draft.errors).toEqual([]);
    expect(draft.warnings.some((w) => w.path.includes('reviewStatus'))).toBe(true);
  });

  it('真实数据：4 根均 ai-draft → 4 警 0 错', () => {
    const r = validateRootMemory(ROOT_MEMORIES, rootById);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toHaveLength(4);
  });
});

describe('validateDiscriminations 边界', () => {
  it('合法条目（verified）零错零警', () => {
    const r = validateDiscriminations([discriminationEntry()], wordById, mcqOptionWordIds);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([]);
  });

  it('wordId 不在词表 → error', () => {
    const r = validateDiscriminations(
      [discriminationEntry({ wordId: 'ghost' })],
      wordById,
      mcqOptionWordIds,
    );
    expect(r.errors.some((e) => e.path.includes('wordId'))).toBe(true);
  });

  it('confusionWordId 不是任何 mcq 选项 → 死数据 error', () => {
    const r = validateDiscriminations(
      [discriminationEntry({ confusionWordId: 'inborn' })],
      wordById,
      mcqOptionWordIds,
    );
    expect(r.errors.some((e) => e.path.includes('confusionWordId'))).toBe(true);
  });

  it('非法 reviewStatus → error；ai-draft → warning', () => {
    const bad = validateDiscriminations(
      [discriminationEntry({ reviewStatus: 'banana' as ReviewStatus })],
      wordById,
      mcqOptionWordIds,
    );
    expect(bad.errors.some((e) => e.path.includes('reviewStatus'))).toBe(true);

    const draft = validateDiscriminations(
      [discriminationEntry({ reviewStatus: 'ai-draft' })],
      wordById,
      mcqOptionWordIds,
    );
    expect(draft.errors).toEqual([]);
    expect(draft.warnings.some((w) => w.path.includes('reviewStatus'))).toBe(true);
  });

  it('真实数据：1 条 ai-draft → 1 警 0 错', () => {
    const r = validateDiscriminations(DISCRIMINATIONS, wordById, mcqOptionWordIds);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toHaveLength(1);
  });
});

describe('validateClozeNotes 边界', () => {
  it('合法条目（verified）零错零警', () => {
    const r = validateClozeNotes([clozeNoteEntry()], clozeIds);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toEqual([]);
  });

  it('questionId 不是 cloze 题 → 死数据 error', () => {
    const r = validateClozeNotes(
      [clozeNoteEntry({ questionId: 'mcq-gen' })],
      clozeIds,
    );
    expect(r.errors.some((e) => e.path.includes('questionId'))).toBe(true);
  });

  it('中文翻译为空 → error', () => {
    const r = validateClozeNotes([clozeNoteEntry({ translation: '   ' })], clozeIds);
    expect(r.errors.some((e) => e.path.includes('translation'))).toBe(true);
  });

  it('理解解析为空 → error', () => {
    const r = validateClozeNotes([clozeNoteEntry({ explanation: '' })], clozeIds);
    expect(r.errors.some((e) => e.path.includes('explanation'))).toBe(true);
  });

  it('非法 reviewStatus → error；ai-draft → warning', () => {
    const bad = validateClozeNotes(
      [clozeNoteEntry({ reviewStatus: 'banana' as ReviewStatus })],
      clozeIds,
    );
    expect(bad.errors.some((e) => e.path.includes('reviewStatus'))).toBe(true);

    const draft = validateClozeNotes(
      [clozeNoteEntry({ reviewStatus: 'ai-draft' })],
      clozeIds,
    );
    expect(draft.errors).toEqual([]);
    expect(draft.warnings.some((w) => w.path.includes('reviewStatus'))).toBe(true);
  });

  it('真实数据：20 条均 ai-draft → 20 警 0 错', () => {
    const r = validateClozeNotes(CLOZE_NOTES, clozeIds);
    expect(r.errors).toEqual([]);
    expect(r.warnings).toHaveLength(20);
  });
});
