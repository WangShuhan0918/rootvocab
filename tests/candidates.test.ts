import { describe, expect, it } from 'vitest';

import type { RootDefinition } from '../src/types/schema';
import {
  buildWordPools,
  surfaceKey,
  type RootCandidateRow,
} from '../scripts/candidate-harvest';
import {
  validateCandidates,
  type CandidateValidationInput,
} from '../scripts/validate-candidates';
import type { SelectedCandidate } from '../data/candidates/selected';

function makeRoot(id: string, spelling: string, order: number): RootDefinition {
  return {
    id,
    spelling,
    order,
    sourceLang: 'Latin',
    originForm: `${spelling}ere`,
    coreImage: '测试意象',
    family: 'birth-origin',
  };
}

function makeRow(
  rowRef: string,
  primary: string,
  variants: string[],
  examples: string[],
): RootCandidateRow {
  return { rowRef, primary, variants, examples };
}

function sel(
  rootId: string,
  surface: string,
  origin: SelectedCandidate['origin'] = 'harvest',
): SelectedCandidate {
  return { rootId, surface, pos: 'n', cefr: 'C1', origin };
}

/** 构造一个满足全部闸门的最小 fixture（2 根 × 5 词，池各 6 词） */
function validFixture(): CandidateValidationInput {
  const poolA = ['alpha', 'alphabet', 'alphanumeric', 'altruism', 'altruist', 'alveolar'];
  const poolB = ['bravo', 'bravery', 'bravado', 'bracket', 'brackish', 'braid'];
  return {
    selected: [
      ...poolA.slice(0, 5).map((s) => sel('root-a', s)),
      ...poolB.slice(0, 5).map((s) => sel('root-b', s)),
    ],
    fallbackRoots: [],
    pools: [
      { rootId: 'root-a', spelling: 'al', order: 1, pool: poolA, matchedRowRefs: ['A#1'] },
      { rootId: 'root-b', spelling: 'br', order: 2, pool: poolB, matchedRowRefs: ['B#1'] },
    ],
    rootIds: ['root-a', 'root-b'],
    existingWords: [],
    preExistingRoots: [],
    expectedRootCount: 2,
  };
}

describe('candidate-harvest：机械词池', () => {
  it('按 primary 与 variants 匹配，示例须含根拼写，去重保序', () => {
    const roots = [makeRoot('ab', 'ab', 1)];
    const rows = [
      makeRow('A#1', 'ab', ['ab', 'abs'], [
        'abduct',      // 含 ab ✓
        'absent',      // a-b-s... 也含 'ab' ✓（包含闸门按根拼写子串）
        'ABDUCT',      // 与 abduct 大小写重复 → 去重
        '  aberrant ', // 空格 trim
      ]),
      makeRow('A#2', 'abs', ['abs', 'ab'], ['absorb', 'abduct']), // variants 含 ab → 命中；abduct 跨行去重
    ];
    const result = buildWordPools(roots, rows);
    expect(result.pools[0]).toEqual({
      rootId: 'ab',
      spelling: 'ab',
      order: 1,
      pool: ['abduct', 'absent', 'aberrant', 'absorb'],
      matchedRowRefs: ['A#1', 'A#2'],
    });
  });

  it('同形异义拆分根共用 spelling → 机械层同池（语义分流留给 M2）', () => {
    const roots = [makeRoot('noc-know', 'noc', 6), makeRoot('noc-harm', 'noc', 6)];
    const rows = [makeRow('N#1', 'noc', ['noc'], ['innocent', 'noxious'])];
    const result = buildWordPools(roots, rows);
    expect(result.pools[0].pool).toEqual(result.pools[1].pool);
    expect(result.pools[0].rootId).toBe('noc-know');
    expect(result.pools[1].rootId).toBe('noc-harm');
  });

  it('零池进 fallbackRoots，1–4 词进 shallowRoots，≥5 不算浅池', () => {
    const roots = [
      makeRoot('zero', 'zx', 1),
      makeRoot('shallow', 'sh', 2),
      makeRoot('full', 'fu', 3),
    ];
    const rows = [
      makeRow('Z#1', 'sh', ['sh'], ['sham', 'shape']), // 含 sh：sham/shape ✓ → 2 词浅池
      makeRow('F#1', 'fu', ['fu'], ['fume', 'funk', 'fusion', 'fusil', 'futile', 'future']),
    ];
    const result = buildWordPools(roots, rows);
    expect(result.fallbackRoots).toEqual(['zero']);
    expect(result.shallowRoots).toEqual(['shallow']);
    expect(result.pools.find((p) => p.rootId === 'shallow')?.pool).toEqual(['sham', 'shape']);
    expect(result.pools.find((p) => p.rootId === 'full')?.pool).toHaveLength(6);
  });

  it('确定性：同输入两次深度相等', () => {
    const roots = [makeRoot('a', 'aa', 1), makeRoot('b', 'bb', 2)];
    const rows = [
      makeRow('A#1', 'aa', ['aa'], ['aaa', 'aab']),
      makeRow('B#1', 'bb', ['bb'], ['bba', 'bbb', 'bbc']),
    ];
    expect(buildWordPools(roots, rows)).toEqual(buildWordPools(roots, rows));
  });

  it('空 candidates / 未命中行 → 池空且不抛错', () => {
    const result = buildWordPools([makeRoot('orphan', 'or', 1)], []);
    expect(result.pools[0].pool).toEqual([]);
    expect(result.pools[0].matchedRowRefs).toEqual([]);
    expect(result.fallbackRoots).toEqual(['orphan']);
  });
});

describe('validate-candidates：选词闸门', () => {
  it('合法 fixture 零 error', () => {
    const report = validateCandidates(validFixture());
    expect(report.errors).toEqual([]);
  });

  it('全局 surface 唯一（大小写不敏感）', () => {
    const fx = validFixture();
    fx.selected[5] = { ...fx.selected[5], surface: 'Alpha' }; // 与 selected[0] 撞
    const report = validateCandidates(fx);
    expect(report.errors.join('\n')).toMatch(/全局重复/);
  });

  it('每根恰好 5 词 + 目标根数', () => {
    const fx = validFixture();
    fx.selected.pop(); // root-b 剩 4 词，但根仍在 → 只报配额
    const quota = validateCandidates(fx);
    expect(quota.errors.join('\n')).toMatch(/root-b: 选词 4 个/);
    expect(quota.errors.join('\n')).not.toMatch(/目标根数/);

    fx.selected.splice(5); // 再删掉 root-b 全部 → 目标根数不符
    const count = validateCandidates(fx);
    expect(count.errors.join('\n')).toMatch(/目标根数/);
  });

  it('origin=harvest 必须在池内', () => {
    const fx = validFixture();
    fx.selected[0] = sel('root-a', 'not-in-pool');
    const report = validateCandidates(fx);
    expect(report.errors.join('\n')).toMatch(/不在该根机械池内/);
  });

  it('origin=claude-fallback 必须登记 FALLBACK_ROOTS', () => {
    const fx = validFixture();
    fx.selected[0] = sel('root-a', 'outside-word', 'claude-fallback');
    const report = validateCandidates(fx);
    expect(report.errors.join('\n')).toMatch(/未登记进 FALLBACK_ROOTS/);
  });

  it('池枯竭根必须登记 + 附理由；登记后 fallback 词放行', () => {
    const fx = validFixture();
    // root-b 池缩到 2 词，台账仍选 5（3 个 fallback）
    fx.pools[1] = { ...fx.pools[1], pool: ['bravo', 'bravery'] };
    fx.selected[5] = sel('root-b', 'bravo');
    fx.selected[6] = sel('root-b', 'bravery');
    fx.selected[7] = sel('root-b', 'bravado', 'claude-fallback');
    fx.selected[8] = sel('root-b', 'bracket', 'claude-fallback');
    fx.selected[9] = sel('root-b', 'brackish', 'claude-fallback');

    const missing = validateCandidates(fx);
    expect(missing.errors.join('\n')).toMatch(/机械池枯竭（2\/5）未登记/);

    fx.fallbackRoots = [{ rootId: 'root-b', reason: '池仅 2 词，缺口 3 Claude 补' }];
    expect(validateCandidates(fx).errors).toEqual([]);

    fx.fallbackRoots = [{ rootId: 'root-b', reason: '  ' }];
    expect(validateCandidates(fx).errors.join('\n')).toMatch(/必须附非空理由/);
  });

  it('pos/cefr/origin 枚举与 shape 字段', () => {
    const fx = validFixture();
    fx.selected[0] = { ...fx.selected[0], pos: 'noun' as SelectedCandidate['pos'] };
    fx.selected[1] = { ...fx.selected[1], cefr: 'C3' as SelectedCandidate['cefr'] };
    fx.selected[2] = { ...fx.selected[2], origin: 'guess' as SelectedCandidate['origin'] };
    delete (fx.selected[3] as Partial<SelectedCandidate>).cefr;
    const report = validateCandidates(fx);
    const joined = report.errors.join('\n');
    expect(joined).toMatch(/pos 非法/);
    expect(joined).toMatch(/cefr 非法/);
    expect(joined).toMatch(/origin 非法/);
    expect(joined).toMatch(/缺字段 cefr/);
  });

  it('无已有词条 id 冲突（异根）；同根自身装配豁免；目标必须是无词根', () => {
    const fx = validFixture();
    fx.existingWords = [
      { id: 'alpha', rootIds: ['root-b'] }, // 异根已有 → 冲突
      { id: 'bravo', rootIds: ['root-b'] }, // 同根自身 → 豁免
    ];
    fx.preExistingRoots = ['root-b'];
    const report = validateCandidates(fx);
    const joined = report.errors.join('\n');
    expect(joined).toMatch(/与别的根的已有词条 id 冲突/);
    expect(joined).not.toMatch(/'bravo'/);
    expect(joined).toMatch(/目标必须是无词根/);
  });

  it('rootId 必须在冻结清单', () => {
    const fx = validFixture();
    fx.rootIds = ['root-a'];
    const report = validateCandidates(fx);
    expect(report.errors.join('\n')).toMatch(/rootId 不在冻结清单/);
  });
});

describe('surfaceKey', () => {
  it('trim + 小写', () => {
    expect(surfaceKey('  OrthoDoxy ')).toBe('orthodoxy');
  });
});
