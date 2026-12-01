import { describe, expect, it } from 'vitest';
import { CLOZE_NOTES } from '../data/cloze.notes.gen-nat-cog';
import { ROOT_MEMORIES } from '../data/roots.memory.gen-nat-cog';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import { DISCRIMINATIONS } from '../data/discrimination.gen-nat-cog';
import {
  ALL_QUESTIONS,
  ALL_WORDS,
  getDataBundle,
  isRootVerified,
  resolveCognates,
  UNVERIFIED_ROOT_IDS,
  validateBundleData,
  validateClozeNotes,
  validateDiscriminations,
  validateRootMemory,
} from '../src/lib/data';
import { validateRoot } from '../src/types/schema';

describe('数据闸门报告', () => {
  it('errors 为空（学习流可下发）', () => {
    const report = validateBundleData();
    expect(report.errors).toEqual([]);
    expect(report.counts.words).toBe(20);
    expect(report.counts.questions).toBe(64);
  });

  it('根核验账本：gen/nat/cog 祖传 verified 无 warning；spect 未核验有 warning', () => {
    const report = validateBundleData();
    expect(isRootVerified('gen')).toBe(true);
    expect(isRootVerified('nat')).toBe(true);
    expect(isRootVerified('cog')).toBe(true);
    for (const rid of ['gen', 'nat', 'cog']) {
      expect(report.warnings.some((w) => w.path === `root.${rid}`)).toBe(false);
    }
    expect(isRootVerified('spect')).toBe(false);
    expect(report.warnings.some((w) => w.path === 'root.spect')).toBe(true);
  });

  it('账本缺省 = ai-draft（fail-safe：不在台账即未核验）', () => {
    expect(isRootVerified('no-such-root')).toBe(false);
    expect(isRootVerified('spect', [])).toBe(false);
    expect(
      isRootVerified('spect', [
        { rootId: 'spect', status: 'verified', lane: 'B-outsourced' },
      ]),
    ).toBe(true);
  });

  it('UNVERIFIED_ROOT_IDS 派生自账本（297 = 300 − 3 祖传）', () => {
    expect(UNVERIFIED_ROOT_IDS.size).toBe(297);
    expect(UNVERIFIED_ROOT_IDS.has('spect')).toBe(true);
    for (const rid of ['gen', 'nat', 'cog']) {
      expect(UNVERIFIED_ROOT_IDS.has(rid)).toBe(false);
    }
  });

  it('悬空 cognate 降级为 warning 而非 error', () => {
    const withGhost = ALL_WORDS.map((w) =>
      w.id === 'circumspect' ? { ...w, cognates: [...w.cognates, 'ghostword'] } : w,
    );
    const report = validateBundleData(ROOTS_SAMPLE, withGhost);
    expect(report.errors).toEqual([]);
    expect(report.warnings.some((w) => w.message.includes('ghostword'))).toBe(true);
  });

  it('扩展数据未核验 → 并入 warnings（ai-draft 预期）', () => {
    const memoryReport = validateRootMemory(ROOT_MEMORIES);
    const discReport = validateDiscriminations(DISCRIMINATIONS);
    const clozeReport = validateClozeNotes(CLOZE_NOTES);
    expect(memoryReport.errors).toEqual([]);
    expect(memoryReport.warnings.length).toBeGreaterThan(0);
    expect(discReport.errors).toEqual([]);
    expect(discReport.warnings.length).toBeGreaterThan(0);
    expect(clozeReport.errors).toEqual([]);
    expect(clozeReport.warnings.length).toBeGreaterThan(0);
  });

  it('死辨析（confusion 不是任何 mcq 选项）→ error', () => {
    const dead = [{ ...DISCRIMINATIONS[0], confusionWordId: 'inborn' }];
    const report = validateDiscriminations(dead);
    expect(report.errors.some((e) => e.path.includes('confusionWordId'))).toBe(true);
  });

  it('词缺 cloze → coverage error（保证每词都有 L2）', () => {
    const withoutNascent = ALL_QUESTIONS.filter((q) => q.id !== 'cloze-1');
    const report = validateBundleData(
      ROOTS_SAMPLE,
      ALL_WORDS,
      withoutNascent,
      ROOT_MEMORIES,
      DISCRIMINATIONS,
      CLOZE_NOTES.filter((n) => n.questionId !== 'cloze-1'),
    );
    expect(report.errors).toHaveLength(1);
    expect(report.errors[0].path).toBe('coverage.nascent');
  });

  it('词缺 UK/US IPA → ipa error（英美发音 chip 展示依赖）', () => {
    const noIpa = ALL_WORDS.map((w) =>
      w.id === 'congenital' ? { ...w, ipa: { us: '', uk: '' } } : w,
    );
    const report = validateBundleData(ROOTS_SAMPLE, noIpa);
    expect(report.errors).toHaveLength(2);
    expect(report.errors.map((e) => e.path).sort()).toEqual([
      'ipa.congenital.uk',
      'ipa.congenital.us',
    ]);
  });

  it('getDataBundle 单例与索引可用', () => {
    const b1 = getDataBundle();
    const b2 = getDataBundle();
    expect(b1).toBe(b2);
    expect(b1.words).toHaveLength(20);
    expect(b1.wordById.get('congenital')?.surface).toBe('congenital');
    expect(b1.wordsByRoot.get('gen')).toHaveLength(5);
    expect(b1.wordsByRoot.get('spect')).toHaveLength(5);
    expect(b1.clozeByWord.get('progeny')?.length).toBeGreaterThan(0);
  });

  it('批次2 汇聚：spect 5 词 + 5 cloze + 5 mcq + 5 spell', () => {
    const bundle = getDataBundle();
    expect(
      bundle.wordsByRoot
        .get('spect')
        ?.map((w) => w.surface)
        .sort(),
    ).toEqual(['circumspect', 'introspection', 'prospect', 'retrospect', 'suspect']);
    const spectQuestions = bundle.questions.filter((q) => q.rootIds.includes('spect'));
    expect(spectQuestions.filter((q) => q.type === 'meaning-mcq')).toHaveLength(5);
    expect(spectQuestions.filter((q) => q.type === 'spell')).toHaveLength(5);
    expect(spectQuestions.filter((q) => q.type === 'cloze')).toHaveLength(5);
    expect(spectQuestions.filter((q) => q.type === 'morpheme-match')).toHaveLength(1);
  });

  it('300 根清单健壮性：全部过 validateRoot，账本派生集为其子集', () => {
    expect(ROOTS_SAMPLE).toHaveLength(300);
    for (const root of ROOTS_SAMPLE) {
      expect(validateRoot(root)).toEqual([]);
    }
    for (const rid of UNVERIFIED_ROOT_IDS) {
      expect(ROOTS_SAMPLE.some((r) => r.id === rid)).toBe(true);
    }
    expect(ALL_WORDS).toHaveLength(20);
    expect(ALL_QUESTIONS).toHaveLength(64);
  });
});

describe('cognates 容错', () => {
  it('悬空 cognate 标 resolved=false，不抛错；已建卡可点', () => {
    const bundle = getDataBundle();
    const base = bundle.words[0];
    const card = { ...base, cognates: ['ghostword', base.surface] };
    const refs = resolveCognates(card, bundle);
    expect(refs[0]).toEqual({ surface: 'ghostword', word: undefined, resolved: false });
    expect(refs[1].resolved).toBe(true);
    expect(refs[1].word?.surface).toBe(base.surface);
  });

  it('全量词条 cognate 全部解析（当前数据无悬空）', () => {
    const bundle = getDataBundle();
    const danglingCount = bundle.words
      .flatMap((c) => resolveCognates(c, bundle))
      .filter((r) => !r.resolved).length;
    expect(danglingCount).toBe(0);
  });
});
