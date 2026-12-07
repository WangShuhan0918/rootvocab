import { describe, expect, it } from 'vitest';

import { ALL_WORDS } from '../src/lib/data';
import {
  auditCard,
  auditCards,
  extractRootMorpheme,
  intersectQuote,
  lemmaCandidates,
  normalizeForAudit,
  quoteSegmentsForAudit,
  stemCandidate,
} from '../scripts/evidence-audit';

describe('evidence-audit：归一化', () => {
  it('小写 + 去变音符 + 去标点空白', () => {
    expect(normalizeForAudit('Scīre! (noscere)')).toBe('scirenoscere');
    expect(normalizeForAudit('cōnscius')).toBe('conscius');
    expect(normalizeForAudit('gignere / genus')).toBe('gigneregenus');
  });

  it('lemma 切分：多词形 + 中英文括号 + 顿号', () => {
    expect(lemmaCandidates('mens, mentis（心智）')).toEqual(['mens', 'mentis']);
    expect(lemmaCandidates('gignere / genus / genus, generis')).toEqual([
      'gignere',
      'genus',
      'genus',
      'generis',
    ]);
    expect(lemmaCandidates('x')).toEqual([]); // <3 不参与
  });

  it('粗词干：去拉丁尾且不剥穿（≥3）', () => {
    expect(stemCandidate('specere')).toBe('spec');
    expect(stemCandidate('gnatus')).toBe('gna'); // -tus 优先于 -us
    expect(stemCandidate('mens')).toBe('mens'); // ≤4 不剥
  });

  it('跨语系转写：希腊→拉丁（粗气送 h，ῥ→rh）（偏差⑤ 机制①）', () => {
    expect(normalizeForAudit('κινητικός')).toBe('kinetikos');
    expect(normalizeForAudit('ἡδονή')).toBe('hedone');
    expect(normalizeForAudit('καθέδρα')).toBe('kathedra');
    expect(normalizeForAudit('ἕδρα')).toBe('hedra');
    expect(normalizeForAudit('μέθοδος')).toBe('methodos');
    expect(normalizeForAudit('στέλλω')).toBe('stello');
    expect(normalizeForAudit('ōrāre')).toBe('orare'); // 拉丁变音符不受影响
    expect(normalizeForAudit('ῥέω')).toBe('rheo');
  });

  it('lemma 按 ` / ` 拆变体并逐段转写（偏差⑤ 机制③）', () => {
    expect(lemmaCandidates('καθέδρα / ἕδρα')).toEqual(['kathedra', 'hedra']);
    expect(lemmaCandidates('ἡδύς / ἡδονή')).toEqual(['hedus', 'hedone']);
    expect(lemmaCandidates('κινέω / κίνησις / κίνημα')).toEqual(['kineo', 'kinesis', 'kinema']);
  });

  it('引文分块：空白为边界，块内标点桥接', () => {
    expect(quoteSegmentsForAudit('mito-|-some and process the')).toEqual([
      'mitosome',
      'and',
      'process',
      'the',
    ]);
  });
});

describe('evidence-audit：交集判定', () => {
  it('form 直接子串命中优先', () => {
    const r = intersectQuote('From Latin orthodoxus...', {
      rootId: 'orth',
      form: 'orth',
      lemma: 'orthos',
    });
    expect(r).toEqual({ hit: true, matchedBy: 'form', matchedToken: 'orth' });
  });

  it('短词干下限 2：od/st 在引文分块内命中（偏差⑤ 机制②）', () => {
    expect(
      intersectQuote('from Latin methodus', { rootId: 'hod', form: 'od', lemma: 'ὁδός' }),
    ).toEqual({ hit: true, matchedBy: 'form', matchedToken: 'od' });
    expect(
      intersectQuote('from Middle English epistel', { rootId: 'stell', form: 'st', lemma: 'στέλλω' }),
    ).toEqual({ hit: true, matchedBy: 'form', matchedToken: 'st' });
  });

  it('跨语系命中：希腊字母引文 ↔ 拉丁/英语 form（偏差⑤ 机制① E2E）', () => {
    expect(
      intersectQuote('{{ety|en|:der|grc:κινητικός|tree=1}}', {
        rootId: 'kine',
        form: 'kinet',
        lemma: 'κινέω',
      }),
    ).toMatchObject({ hit: true, matchedBy: 'form' });
    expect(
      intersectQuote('{{ety|en|:af|grc:ἡδονή<t:pleasure>|-ism}}', {
        rootId: 'hed-sweet',
        form: 'hedon',
        lemma: 'ἡδονή',
      }),
    ).toMatchObject({ hit: true, matchedBy: 'form' });
  });

  it('空白为词边界：2 字符不跨词误命中；块内标点仍桥接', () => {
    expect(
      intersectQuote('process the data', { rootId: 'x', form: 'st', lemma: 'stare' }).hit,
    ).toBe(false);
    expect(
      intersectQuote('mito-|-some', { rootId: 'mit-thread', form: 'mitos', lemma: 'μίτος' }).hit,
    ).toBe(true);
  });

  it('lemma 命中（含粗词干与 e/i 交替）', () => {
    const byLemma = intersectQuote('from Latin circumspicere', {
      rootId: 'spect',
      form: 'xyz', // 故意不命中
      lemma: 'specere',
    });
    expect(byLemma.hit).toBe(true);
    expect(byLemma.matchedBy).toBe('lemma');
    expect(['spec', 'spic']).toContain(byLemma.matchedToken);
  });

  it('无交集 → no-hit', () => {
    const r = intersectQuote('Borrowed from French café.', {
      rootId: 'orth',
      form: 'orth',
      lemma: 'orthos',
    });
    expect(r).toEqual({ hit: false, matchedBy: null, matchedToken: null });
  });

  it('空引文 / 无 root 词素 → no-hit（防御性）', () => {
    expect(
      intersectQuote('', { rootId: 'a', form: 'abc', lemma: 'abcus' }).hit,
    ).toBe(false);
    expect(extractRootMorpheme({ decomposition: [{ form: 'x', lemma: 'x', type: 'prefix', lang: 'latin', coreImage: 'x' }] })).toBeNull();
  });
});

describe('evidence-audit：70 试点卡', () => {
  it('M2 试点 14 根（70 卡）必须全命中；全量 no-hit 率受控（<5%）', () => {
    const r = auditCards(ALL_WORDS);
    expect(r.rows).toHaveLength(ALL_WORDS.length);
    const pilotRoots = new Set([
      'gen', 'nat', 'cog', 'spect', 'orth', 'noc-know', 'noc-harm', 'nov',
      'sci', 'scind', 'ment', 'ment-measure', 'vid', 'sco',
    ]);
    const pilot = ALL_WORDS.filter((w) => w.rootIds.every((rid) => pilotRoots.has(rid)));
    expect(pilot).toHaveLength(70);
    for (const w of pilot) expect(auditCard(w).hit).toBe(true);
    expect(r.noHitRate).toBeLessThan(0.05);
    for (const gen of ['congenital', 'nascent', 'cognition', 'circumspect']) {
      expect(auditCard(ALL_WORDS.find((w) => w.surface === gen)!).hit).toBe(true);
    }
  });

  it('偏差⑤ 已知假阴性 5 词全部命中（E2E：ALL_WORDS 真卡 + 真引文）', () => {
    for (const surface of ['kinetic', 'method', 'hedonism', 'chair', 'epistle']) {
      const w = ALL_WORDS.find((x) => x.surface === surface);
      expect(w, `${surface} 应存在`).toBeTruthy();
      expect(auditCard(w!).hit, `${surface} 修正后应命中`).toBe(true);
    }
  });

  it('同形异义根当前也命中（记为观察，不硬修）', () => {
    // M2 已知语义错位根：引文仍含词素表层形，交集代理不区分义项
    for (const rid of ['noc-know', 'noc-harm', 'ment', 'ment-measure']) {
      const rows = ALL_WORDS.filter((w) => w.rootIds[0] === rid).map(auditCard);
      expect(rows).toHaveLength(5);
      expect(rows.every((x) => x.hit)).toBe(true);
    }
  });

  it('确定性：同输入两次深度相等', () => {
    expect(auditCards(ALL_WORDS)).toEqual(auditCards(ALL_WORDS));
  });
});
