import { describe, expect, it } from 'vitest';
import { QUESTIONS } from '../data/questions.gen-nat-cog';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import { WORDS } from '../data/words.gen-nat-cog';
import { ROOT_MEMORIES } from '../data/roots.memory.gen-nat-cog';
import { DISCRIMINATIONS } from '../data/discrimination.gen-nat-cog';
import {
  getDataBundle,
  resolveCognates,
  validateBundleData,
  validateDiscriminations,
  validateRootMemory,
} from '../src/lib/data';

describe('数据闸门报告', () => {
  it('errors 为空（学习流可下发）', () => {
    const report = validateBundleData();
    expect(report.errors).toEqual([]);
    expect(report.counts.words).toBe(15);
    expect(report.counts.questions).toBe(39);
  });

  it('警告：gen/nat/cog 根未核验', () => {
    const report = validateBundleData();
    expect(report.warnings.some((w) => w.message.includes('主干尚未外包核验'))).toBe(true);
    for (const rid of ['gen', 'nat', 'cog']) {
      expect(report.warnings.some((w) => w.path === `root.${rid}`)).toBe(true);
    }
  });

  it('悬空 cognate 降级为 warning 而非 error', () => {
    const withGhost = [
      { ...WORDS[0], cognates: [...WORDS[0].cognates, 'ghostword'] },
      ...WORDS.slice(1),
    ];
    const report = validateBundleData(ROOTS_SAMPLE, withGhost, QUESTIONS);
    expect(report.errors).toEqual([]);
    expect(report.warnings.some((w) => w.message.includes('ghostword'))).toBe(true);
  });

  it('扩展数据未核验 → 并入 warnings（ai-draft 预期）', () => {
    const memoryReport = validateRootMemory(ROOT_MEMORIES);
    const discReport = validateDiscriminations(DISCRIMINATIONS);
    expect(memoryReport.errors).toEqual([]);
    expect(memoryReport.warnings.length).toBeGreaterThan(0);
    expect(discReport.errors).toEqual([]);
    expect(discReport.warnings.length).toBeGreaterThan(0);
  });

  it('死辨析（confusion 不是任何 mcq 选项）→ error', () => {
    const dead = [{ ...DISCRIMINATIONS[0], confusionWordId: 'inborn' }];
    const report = validateDiscriminations(dead);
    expect(report.errors.some((e) => e.path.includes('confusionWordId'))).toBe(true);
  });

  it('getDataBundle 单例与索引可用', () => {
    const b1 = getDataBundle();
    const b2 = getDataBundle();
    expect(b1).toBe(b2);
    expect(b1.wordById.get('congenital')?.surface).toBe('congenital');
    expect(b1.wordsByRoot.get('gen')).toHaveLength(5);
    expect(b1.clozeByWord.get('progeny')?.length).toBeGreaterThan(0);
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

  it('本批次内 cognate 全部解析（当前数据无悬空）', () => {
    const bundle = getDataBundle();
    for (const card of bundle.words) {
      for (const ref of resolveCognates(card, bundle)) {
        if (ref.resolved) expect(ref.word).toBeTruthy();
      }
    }
    const danglingCount = bundle.words.flatMap((c) => resolveCognates(c, bundle)).filter((r) => !r.resolved).length;
    expect(danglingCount).toBe(0);
  });
});
