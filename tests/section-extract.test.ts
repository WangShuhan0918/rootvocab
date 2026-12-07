import { describe, expect, it } from 'vitest';

import {
  extractEtymology,
  extractIpa,
  extractSection,
} from '../scripts/section-extract';

/**
 * 复刻实测页型：外语块（印尼语，Etymology+Pronunciation 齐）排在英语块之前，
 * 英语块有自己的 Etymology 与 Pronunciation（pending/motic 型多语种页）。
 */
const FOREIGN_FIRST = `
==Indonesian==
===Etymology===
From {{bor|id|min|panding}}.

===Pronunciation===
* {{IPA|id|/pen.dɪŋ/}}

===Noun===
{{id-noun}}
# embossed plate of metal

==English==
{{root|en|ine-pro|*(s)pend-}}

===Etymology===
From {{inh|en|enm|pendyn}}, ultimately from {{bor|en|la|pendere}}.

===Pronunciation===
* {{IPA|en|/ˈpɛndɪŋ/}}
* {{audio|en|pending.wav|a=GA}}

===Adjective===
{{en-adj|-}}
# Awaiting a conclusion.

==Malay==
===Etymology===
From {{bor|ms|id|panding}}.
`.trim();

/** pending 型：英语块存在但没有 Etymology 章节（只有 root 模板） */
const NO_ENGLISH_ETY = `
==Indonesian==
===Etymology===
From {{bor|id|min|panding}}.

==English==
{{root|en|ine-pro|*(s)pend-}}

===Pronunciation===
* {{IPA|en|/ˈpɛndɪŋ/}}
`.trim();

/** 纯英语页面 */
const ENGLISH_ONLY = `
==English==
===Etymology===
From {{bor|en|la|crescere}}.

===Pronunciation===
* {{UK}} /ˈkrɛs.ənd/
* {{US}} /ˈkrɛs.ənd/
`.trim();

describe('section-extract：英语作用域（D15 M4 wave-3 根治外语块污染）', () => {
  it('外语块 Etymology 在前时，仍只取英语块的 Etymology', () => {
    const ety = extractEtymology(FOREIGN_FIRST);
    expect(ety).toContain('pendere');
    expect(ety).not.toContain('panding');
    expect(ety).not.toContain('bor|id');
  });

  it('外语块 Pronunciation 在前时，仍只取英语块的 IPA（不取 {{IPA|id|…}}）', () => {
    const ipa = extractIpa(FOREIGN_FIRST, 'adj');
    expect(ipa).toEqual({ uk: '/ˈpɛndɪŋ/', us: '/ˈpɛndɪŋ/' });
    expect(ipa.uk).not.toContain('pen.dɪŋ');
  });

  it('英语块无 Etymology 章节 → null，绝不回退外语块（pending 页型）', () => {
    expect(extractEtymology(NO_ENGLISH_ETY)).toBeNull();
    // toBeNull 已证明未回退到印地尼西亚语块（null 即不可能含 panding）
    // 但英语 IPA 仍应正常抽到（词源与 IPA 两个维度独立）
    expect(extractIpa(NO_ENGLISH_ETY)).toEqual({ uk: '/ˈpɛndɪŋ/', us: '/ˈpɛndɪŋ/' });
  });

  it('页面无 ==English== 块 → 词源与 IPA 一律为空', () => {
    const noEn = `
==French==
===Etymology===
De {{bor|fr|la|crescere}}.
===Pronunciation===
* {{IPA|fr|/kʁɛ.sɑ̃/}}
`.trim();
    expect(extractEtymology(noEn)).toBeNull();
    expect(extractIpa(noEn)).toEqual({});
  });

  it('纯英语页面行为不变：词源 + UK/US IPA 齐备', () => {
    expect(extractEtymology(ENGLISH_ONLY)).toBe(
      '===Etymology===\nFrom {{bor|en|la|crescere}}.',
    );
    expect(extractIpa(ENGLISH_ONLY)).toEqual({
      uk: '/ˈkrɛs.ənd/',
      us: '/ˈkrɛs.ənd/',
    });
  });

  it('extractSection 无 scope 时保持整页旧行为（兼容）', () => {
    expect(extractSection(FOREIGN_FIRST, 'Etymology')).toContain('{{bor|id|min|panding}}');
    expect(extractSection(FOREIGN_FIRST, 'Etymology', 'english')).toContain('pendere');
    expect(extractSection(FOREIGN_FIRST, 'Etymology', 'english')).not.toContain('panding');
  });

  it('英语块内多义词取第一个 Etymology；单读音 uk=us', () => {
    const page = `
==English==
===Etymology 1===
From {{bor|en|la|unus}}.

===Etymology 2===
From {{bor|en|fro|unique}}.

===Pronunciation===
* {{IPA|en|/juːˈniːk/}}
`.trim();
    expect(extractEtymology(page)).toContain('unus');
    expect(extractIpa(page)).toEqual({ uk: '/juːˈniːk/', us: '/juːˈniːk/' });
  });

  it('方括号 IPA 格式（Wiktionary 2023+ 迁移）照常抽取并归一为 /.../', () => {
    // 实测 variable 页型：段内只有 {{IPA|en|[...]}} 新式模板，a=UK/US 口音参数齐全
    const page = `
==English==
===Etymology===
From {{der|en|la|variare}}, from {{m|la|varius}}.

===Pronunciation===
* {{IPA|en|[ˈvɛə.ɹi.ə.bl̩]|a=UK}}
* {{IPA|en|[ˈvæɹ.i.ə.bl̩]|a=US,non-Mary-marry-merry}}
* {{IPA|en|[ˈvɛɹ.i.ə.bl̩]|a=US,CA,Mary-marry-merry}}

===Adjective===
{{en-adj}}
# Able to vary.
`.trim();
    const ipa = extractIpa(page, 'adj');
    expect(ipa).toEqual({
      uk: '/ˈvɛə.ɹi.ə.bl̩/',
      us: '/ˈvæɹ.i.ə.bl̩/',
    });
  });
});
