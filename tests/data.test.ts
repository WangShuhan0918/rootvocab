/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import manifestJson from '../data/batches/manifest.json';
import { CLOZE_NOTES } from '../data/cloze.notes.gen-nat-cog';
import { ROOT_MEMORIES } from '../data/roots.memory.gen-nat-cog';
import { RETIRED_ROOT_IDS, RETIRED_ROOTS, ROOTS_SAMPLE } from '../data/roots.sample';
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
import type { BatchManifest } from '../scripts/batch-manifest';

const MANIFEST = manifestJson as unknown as BatchManifest;
const DATA_MODULES = import.meta.glob('../data/**/*.ts');

/** 计数从 manifest 声明的来源模块推导（不再硬编码 20/64） */
async function manifestCounts(): Promise<{ words: number; questions: number }> {
  let words = 0;
  let questions = 0;
  for (const src of MANIFEST.sources) {
    const wf = DATA_MODULES[`../${src.words.module}.ts`];
    const qf = DATA_MODULES[`../${src.questions.module}.ts`];
    if (!wf) throw new Error(`manifest words 模块不在 glob 内：${src.words.module}`);
    if (!qf) throw new Error(`manifest questions 模块不在 glob 内：${src.questions.module}`);
    const wm = (await wf()) as Record<string, { length: number }>;
    const qm = (await qf()) as Record<string, { length: number }>;
    const wa = wm[src.words.export];
    const qa = qm[src.questions.export];
    if (!Array.isArray(wa)) throw new Error(`导出不存在：${src.words.module}#${src.words.export}`);
    if (!Array.isArray(qa)) throw new Error(`导出不存在：${src.questions.module}#${src.questions.export}`);
    words += wa.length;
    questions += qa.length;
  }
  return { words, questions };
}

describe('数据闸门报告', () => {
  it('errors 为空（学习流可下发）；终态字面量同步', async () => {
    const report = validateBundleData();
    expect(report.errors).toEqual([]);
    const expected = await manifestCounts();
    expect(report.counts.words).toBe(expected.words);
    expect(report.counts.questions).toBe(expected.questions);
    // brief-M5 §1 终态断言（唯一数字源 = validate 实测）
    expect(report.counts.roots).toBe(260);
    expect(report.warnings).toHaveLength(1829);
    expect(report.counts.byType).toMatchObject({
      'meaning-mcq': 1300,
      spell: 1300,
      cloze: 1300,
      'morpheme-match': 260,
    });
    expect(MANIFEST.sources).toHaveLength(54);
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

  it('UNVERIFIED_ROOT_IDS 派生自账本（257 = 260 − 3 祖传）', () => {
    expect(UNVERIFIED_ROOT_IDS.size).toBe(257);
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

  it('getDataBundle 单例与索引可用', async () => {
    const b1 = getDataBundle();
    const b2 = getDataBundle();
    expect(b1).toBe(b2);
    expect(b1.words).toHaveLength((await manifestCounts()).words);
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

  it('260 在编根清单健壮性：全部过 validateRoot，账本派生集为其子集', async () => {
    expect(ROOTS_SAMPLE).toHaveLength(260);
    for (const root of ROOTS_SAMPLE) {
      expect(validateRoot(root)).toEqual([]);
    }
    for (const rid of UNVERIFIED_ROOT_IDS) {
      expect(ROOTS_SAMPLE.some((r) => r.id === rid)).toBe(true);
    }
    const expected = await manifestCounts();
    expect(ALL_WORDS).toHaveLength(expected.words);
    expect(ALL_QUESTIONS).toHaveLength(expected.questions);
  });

  it('D15 M5 退役迁移：40 根原样入 RETIRED_ROOTS，出清单零残留，260 根 100% 可教', () => {
    expect(RETIRED_ROOTS).toHaveLength(40);
    expect(ROOTS_SAMPLE).toHaveLength(260);
    const retiredIds = new Set<string>(RETIRED_ROOT_IDS);
    expect(retiredIds.size).toBe(40);
    expect(ROOTS_SAMPLE.some((r) => retiredIds.has(r.id))).toBe(false);
    for (const entry of RETIRED_ROOTS) {
      expect(ROOTS_SAMPLE.some((r) => r.id === entry.root.id)).toBe(false);
      expect(entry.reason.trim().length).toBeGreaterThan(0);
      expect(validateRoot(entry.root)).toEqual([]);
    }
    // 在编 = 100% 可教（每根 5 词）；退役根 0 词
    const bundle = getDataBundle();
    for (const r of ROOTS_SAMPLE) {
      expect(bundle.wordsByRoot.get(r.id), `${r.id} 词数`).toHaveLength(5);
    }
    for (const id of retiredIds) {
      expect(bundle.wordsByRoot.get(id) ?? [], `${id} 退役根不应有词`).toHaveLength(0);
    }
    // 退役根 homograph 不得残留在在编根（悬空「见 X」会指向不存在的详情页）
    for (const r of ROOTS_SAMPLE) {
      for (const h of r.homographs ?? []) {
        for (const id of retiredIds) {
          const boundary = new RegExp(
            `(^|[^A-Za-z0-9-])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Za-z0-9-])`,
          );
          expect(boundary.test(h), `${r.id} homograph 悬空指向 ${id}`).toBe(false);
        }
      }
    }
  });

  it('每根 5 词 + 1 morpheme-match + 5 cloze（全部有词的根）', () => {
    const bundle = getDataBundle();
    const rootsWithWords = [...new Set(ALL_WORDS.flatMap((w) => w.rootIds))];
    expect(rootsWithWords.length).toBeGreaterThan(0);
    for (const rid of rootsWithWords) {
      expect(bundle.wordsByRoot.get(rid), `${rid} 词数`).toHaveLength(5);
      const qs = bundle.questions.filter((q) => q.rootIds.includes(rid));
      expect(qs.filter((q) => q.type === 'meaning-mcq'), `${rid} mcq`).toHaveLength(5);
      expect(qs.filter((q) => q.type === 'spell'), `${rid} spell`).toHaveLength(5);
      expect(qs.filter((q) => q.type === 'cloze'), `${rid} cloze`).toHaveLength(5);
      expect(qs.filter((q) => q.type === 'morpheme-match'), `${rid} mm`).toHaveLength(1);
    }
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
