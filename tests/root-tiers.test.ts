import { describe, expect, it } from 'vitest';

import { FOUNDATION_ROOT_IDS, isFoundationRoot } from '../data/root-tiers';
import { getDataBundle } from '../src/lib/data';

const bundle = getDataBundle();

describe('D26 词根分层名单（data/root-tiers）', () => {
  it('启蒙名单恰好 50 根，无重复', () => {
    expect(FOUNDATION_ROOT_IDS).toHaveLength(50);
    expect(new Set(FOUNDATION_ROOT_IDS).size).toBe(50);
  });

  it('全部命中在编词根（ROOTS_SAMPLE）', () => {
    const missing = FOUNDATION_ROOT_IDS.filter((id) => !bundle.rootById.has(id));
    expect(missing).toEqual([]);
  });

  it('全部有词可教（wordsByRoot 覆盖）', () => {
    const noWords = FOUNDATION_ROOT_IDS.filter(
      (id) => (bundle.wordsByRoot.get(id)?.length ?? 0) === 0,
    );
    expect(noWords).toEqual([]);
  });

  it('全部无同化音变标注（assimilationNotes）——启蒙根的圈定硬约束', () => {
    const withAssim = FOUNDATION_ROOT_IDS.filter(
      (id) => bundle.rootById.get(id)?.assimilationNotes,
    );
    expect(withAssim).toEqual([]);
  });

  it('isFoundationRoot：命中/未命中各 true/false', () => {
    expect(isFoundationRoot(FOUNDATION_ROOT_IDS[0])).toBe(true);
    expect(isFoundationRoot('not-a-root-at-all')).toBe(false);
    // 音变根（被排除）不在名单
    expect(isFoundationRoot('cog')).toBe(false);
    expect(isFoundationRoot('fac')).toBe(false);
  });

  it('进阶根 = 在编 260 − 启蒙 50', () => {
    const advanced = [...bundle.rootById.keys()].filter((id) => !isFoundationRoot(id));
    expect(advanced.length).toBe(bundle.rootById.size - 50);
  });
});
