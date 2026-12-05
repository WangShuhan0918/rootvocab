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
import type { DraftGroup, DraftWord } from '../scripts/draft-types';
import {
  assembleClozeNote,
  assembleRootMemory,
  assembleWordCard,
  generateCloze,
  generateMeaningMcq,
  generateMorphemeMatch,
  generateSpell,
  pickClozeDistractors,
  pickMcqDistractors,
  renderGroupModule,
  seededShuffle,
  surfaceInSentence,
  validateBatchShape,
  validateDraftGroupQuality,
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

  it('validateBatchShape：CEFR ≤ B2 无 root-teaching-required → 拦截；有标注放行', () => {
    const draft: BatchDraft = {
      ...BATCH_DRAFT,
      words: [{ ...DRAFT_WORDS[0], cefr: 'B2' }], // 无 irregularities
      cloze: [circumspectCloze],
    };
    const missing = validateBatchShape(draft, fullEvidence(), shapeCtx());
    expect(missing.some((e) => e.path === 'word.circumspect.cefr')).toBe(true);

    const marked: BatchDraft = {
      ...draft,
      words: [
        {
          ...draft.words[0],
          irregularities: ['root-teaching-required：circumspect 为 spect 教学锚词'],
        },
      ],
    };
    expect(
      validateBatchShape(marked, fullEvidence(), shapeCtx()).filter((e) =>
        e.path.endsWith('.cefr'),
      ),
    ).toEqual([]);
  });
});

// ─────────────────────── D15 M2：解析/记忆装配 ───────────────────────

const SEM_OPTS = {
  generatedAt: '2026-12-02T00:00:00Z',
  generatedBy: 'batch-lib-test',
  sources: ['test-source'],
};

describe('batch-lib：解析/记忆装配（M2）', () => {
  it('assembleClozeNote：机械派生 questionId，恒 ai-draft，provenance 透传', () => {
    const note = assembleClozeNote(
      { wordId: 'Circumspect', translation: '董事会行事谨慎。', explanation: '句法线索……词根抓手……' },
      'spect',
      SEM_OPTS,
    );
    expect(note.questionId).toBe('cloze-spect-circumspect');
    expect(note.translation).toBe('董事会行事谨慎。');
    expect(note.reviewStatus).toBe('ai-draft');
    expect(note.provenance).toEqual(SEM_OPTS);
  });

  it('assembleRootMemory：senses/words 映射、words 小写化、恒 ai-draft', () => {
    const memory = assembleRootMemory(
      {
        senses: [
          { sense: '看', gloss: '用眼睛接收', hook: '四处看=谨慎', words: ['Circumspect', 'Prospect'] },
        ],
        memoryHook: 'spect 是一台摄像机',
        analogies: ['与 gen 对比……'],
      },
      'spect',
      SEM_OPTS,
    );
    expect(memory.rootId).toBe('spect');
    expect(memory.senses[0].words).toEqual(['circumspect', 'prospect']);
    expect(memory.memoryHook).toBe('spect 是一台摄像机');
    expect(memory.reviewStatus).toBe('ai-draft');
    expect(memory.provenance).toEqual(SEM_OPTS);
  });
});

// ─────────────────────── D15 M2：组质量闸门 ───────────────────────

function makeWord(
  surface: string,
  pos: DraftWord['pos'],
  cefr: DraftWord['cefr'],
  over: Partial<DraftWord> = {},
): DraftWord {
  const low = cefr <= 'B2';
  return {
    surface,
    pos,
    cefr,
    gloss: `释义-${surface}`,
    decomposition: [
      { form: surface.slice(0, 3), lemma: 'testere', type: 'root', lang: 'latin', coreImage: '测试' },
      {
        form: surface.slice(3),
        lemma: '-us',
        type: 'suffix',
        lang: 'latin',
        coreImage: '名词后缀',
      },
    ],
    morphemeGloss: `${surface}：测试拆解串讲`,
    mnemonic: `场景钩子-${surface}`,
    examples: [{ en: `The audit log flags ${surface} at once.`, zh: `审计日志立刻标出了${surface}。` }],
    collocations: [`flag ${surface}`, `record ${surface}`, `note the ${surface}`],
    synonyms: ['near-synonym'],
    cognates: ['congenital'],
    frequencyRank: 12000,
    difficulty: 2,
    ...(low ? { irregularities: ['root-teaching-required：测试教学锚点'] } : {}),
    ...over,
  };
}

function makeDraft(rootId: string, words: DraftWord[], over: Partial<BatchDraft> = {}): BatchDraft {
  return {
    rootId,
    words,
    cloze: words.map((w) => ({
      wordId: w.surface,
      sentence: `The reviewer recorded ____ during the ${rootId} trial run.`,
    })),
    clozeNotes: words.map((w) => ({
      wordId: w.surface,
      translation: `评审员在${rootId}试验运行中记录了${w.surface}。`,
      explanation:
        '空后是名词短语，句子需要形容词或名词修饰语境；结合后半句的语义指向可以先用词性排除一半选项，再用词义和词根抓手锁定答案，因此这里填入目标词是唯一通顺的解。'.repeat(1),
    })),
    rootMemory: {
      senses: [
        {
          sense: '测试义项',
          gloss: '测试释义',
          hook: '测试记忆钩子',
          words: words.map((w) => w.surface),
        },
      ],
      memoryHook: '测试根记忆钩子',
      analogies: ['测试类比一', '测试类比二'],
    },
    semanticProvenance: { draftedBy: 'batch-lib-test', draftedAt: '2026-12-02', note: 'test' },
    ...over,
  };
}

function validGroup(): DraftGroup {
  return {
    groupId: 'group-01',
    drafts: [
      makeDraft('orth', [
        makeWord('orthodox', 'adj', 'B2'),
        makeWord('orthodontist', 'n', 'C1'),
        makeWord('orthopedic', 'adj', 'C1'),
        makeWord('orthographic', 'adj', 'C1'),
        makeWord('orthosis', 'n', 'C1'),
      ]),
      makeDraft('vern', [
        makeWord('vernal', 'adj', 'B2'),
        makeWord('vernation', 'n', 'C1'),
        makeWord('vernate', 'v', 'C2'),
        makeWord('vernalize', 'v', 'C1'),
        makeWord('vernant', 'adj', 'C2'),
      ]),
    ],
    draftedBy: 'batch-lib-test',
    draftedAt: '2026-12-02',
  };
}

function qualityCtx() {
  return {
    expectedRoots: [
      { rootId: 'orth', surfaces: ['orthodox', 'orthodontist', 'orthopedic', 'orthographic', 'orthosis'] },
      { rootId: 'vern', surfaces: ['vernal', 'vernation', 'vernate', 'vernalize', 'vernant'] },
    ],
    existingSurfaces: new Set(ALL_WORDS.map((w) => w.surface)),
  };
}

describe('batch-lib：validateDraftGroupQuality（M2）', () => {
  it('合法组：零 error', () => {
    const report = validateDraftGroupQuality(validGroup(), qualityCtx());
    expect(report.errors).toEqual([]);
  });

  it('覆盖缺口：台账词未起草 / 词条数不符', () => {
    const group = validGroup();
    group.drafts[0].words.pop();
    group.drafts[0].cloze.pop();
    group.drafts[0].clozeNotes?.pop();
    const report = validateDraftGroupQuality(group, qualityCtx());
    expect(report.errors.some((e) => e.message.includes('台账词未起草'))).toBe(true);
    expect(report.errors.some((e) => e.message.includes('词条数 4'))).toBe(true);
  });

  it('拆解无 root 词素 → error', () => {
    const group = validGroup();
    group.drafts[0].words[0] = {
      ...group.drafts[0].words[0],
      decomposition: [
        { form: 'x', lemma: '-us', type: 'suffix', lang: 'latin', coreImage: '后缀' },
      ],
    };
    const report = validateDraftGroupQuality(group, qualityCtx());
    expect(report.errors.some((e) => e.message.includes('恰好含 1 个 root 词素'))).toBe(true);
  });

  it('CEFR 违规：B2 无教学标注 → error', () => {
    const group = validGroup();
    group.drafts[0].words[0] = { ...group.drafts[0].words[0], irregularities: undefined };
    const report = validateDraftGroupQuality(group, qualityCtx());
    expect(report.errors.some((e) => e.path.endsWith('.cefr') && e.message.includes('root-teaching-required'))).toBe(true);
  });

  it('difficulty 非法（∉ {1,2,3}，模拟 tsx 擦除类型后的 4/5）→ error', () => {
    const four = validGroup();
    four.drafts[0].words[0] = {
      ...four.drafts[0].words[0],
      difficulty: 4 as unknown as DraftWord['difficulty'],
    };
    const r4 = validateDraftGroupQuality(four, qualityCtx());
    expect(r4.errors.some((e) => e.path.endsWith('.difficulty') && e.message.includes('非法难度'))).toBe(true);

    const five = validGroup();
    five.drafts[1].words[2] = {
      ...five.drafts[1].words[2],
      difficulty: 5 as unknown as DraftWord['difficulty'],
    };
    const r5 = validateDraftGroupQuality(five, qualityCtx());
    expect(r5.errors.some((e) => e.path.endsWith('.difficulty') && e.message.includes('5'))).toBe(true);

    // 合法值不误报（与「合法组：零 error」互证）
    expect(validateDraftGroupQuality(validGroup(), qualityCtx()).errors).toEqual([]);
  });

  it('cognate 越池 → error', () => {
    const group = validGroup();
    group.drafts[0].words[0] = { ...group.drafts[0].words[0], cognates: ['ghostword'] };
    const report = validateDraftGroupQuality(group, qualityCtx());
    expect(report.errors.some((e) => e.message.includes('越池'))).toBe(true);
  });

  it('重复 surface → error', () => {
    const group = validGroup();
    group.drafts[0].words[1] = { ...group.drafts[0].words[1], surface: 'orthodox' };
    const report = validateDraftGroupQuality(group, qualityCtx());
    expect(report.errors.some((e) => e.message.includes('重复 surface'))).toBe(true);
  });

  it('warning：重复助记 / 词性单一 / 解析过短 / 句长 / 例句搭配缺目标词', () => {
    // 重复助记
    const dupMnemonic = validGroup();
    dupMnemonic.drafts[0].words[1] = {
      ...dupMnemonic.drafts[0].words[1],
      mnemonic: dupMnemonic.drafts[0].words[0].mnemonic,
    };
    expect(
      validateDraftGroupQuality(dupMnemonic, qualityCtx()).warnings.some((w) =>
        w.message.includes('助记与'),
      ),
    ).toBe(true);

    // 词性单一
    const singlePos = validGroup();
    for (const d of singlePos.drafts) {
      d.words = d.words.map((w) => ({ ...w, pos: 'adj' as const }));
    }
    expect(
      validateDraftGroupQuality(singlePos, qualityCtx()).warnings.some((w) =>
        w.path === 'group.pos',
      ),
    ).toBe(true);

    // 解析过短
    const shortNote = validGroup();
    shortNote.drafts[0].clozeNotes![0] = {
      ...shortNote.drafts[0].clozeNotes![0],
      explanation: '太短',
    };
    expect(
      validateDraftGroupQuality(shortNote, qualityCtx()).warnings.some((w) =>
        w.message.includes('解析过短'),
      ),
    ).toBe(true);

    // 句长（含 ____ 且无目标词泄露）
    const longSentence = validGroup();
    longSentence.drafts[0].cloze[0] = {
      ...longSentence.drafts[0].cloze[0],
      sentence: `${'word '.repeat(40)}____`,
    };
    expect(
      validateDraftGroupQuality(longSentence, qualityCtx()).warnings.some((w) =>
        w.message.includes('语境句过长'),
      ),
    ).toBe(true);

    // 例句与搭配均无目标词
    const noTarget = validGroup();
    noTarget.drafts[0].words[0] = {
      ...noTarget.drafts[0].words[0],
      examples: [{ en: 'Nothing relevant here.', zh: '无关句子。' }],
      collocations: ['a generic phrase', 'another phrase', 'yet another'],
    };
    expect(
      validateDraftGroupQuality(noTarget, qualityCtx()).warnings.some((w) =>
        w.message.includes('均未出现目标词'),
      ),
    ).toBe(true);
  });
});

describe('batch-lib：renderGroupModule（M2）', () => {
  it('同输入两次 → 逐字节相同串', () => {
    const input = {
      groupId: 'group-01',
      words: [],
      questions: [],
      clozeNotes: [],
      rootMemories: [],
      generatedBy: 'batch-lib-test',
      generatedAt: '2026-12-02T00:00:00Z',
    };
    const a = renderGroupModule(input);
    const b = renderGroupModule(input);
    expect(a).toBe(b);
    expect(a).toContain('export const WORDS');
    expect(a).toContain('export const CLOZE_NOTES');
    expect(a).toContain('export const ROOT_MEMORIES');
  });
});
