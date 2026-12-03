/**
 * 组批次 group-08（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "mitosis",
    "surface": "mitosis",
    "ipa": {
      "uk": "/maɪˈtəʊ.sɪs/",
      "us": "/maɪˈtoʊ.sɪs/"
    },
    "pos": "n",
    "rootIds": [
      "mit-thread"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 3,
    "gloss": "有丝分裂",
    "decomposition": [
      {
        "form": "mito",
        "lemma": "μίτος（丝线·经纬）",
        "type": "root",
        "lang": "greek",
        "coreImage": "丝线·经纬"
      },
      {
        "form": "osis",
        "lemma": "-ωσις",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "过程·状态名词"
      }
    ],
    "morphemeGloss": "mito-(丝线) + -osis(过程)：分裂时染色体排成可见的线状结构 → 有丝分裂；mito- 是希腊 μίτος 在英语中的 mit- 变体，不是拉丁 mittere「发送」",
    "mnemonic": "实验室显微镜下：染色体先排成一根根 mito(线)，再被拉向细胞两极——这条“线”就是 mitosis 的名字",
    "examples": [
      {
        "en": "The chapter explains how chromosomes align before mitosis begins.",
        "zh": "这一章解释了染色体在有丝分裂开始前如何排列。"
      }
    ],
    "collocations": [
      "cell division by mitosis",
      "stages of mitosis",
      "mitosis and meiosis"
    ],
    "synonyms": [
      "cell division"
    ],
    "cognates": [
      "mitochondrion",
      "mitosome",
      "samite",
      "mitochondrial"
    ],
    "irregularities": [
      "同形异义：mitosis 的 mit- 来自希腊 μίτος「丝线」，与拉丁 mittere「发送」同形不同源；教学时只讲“分裂时排成线”的意象。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mitosis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|de|Mitose}}, from {{der|en|grc|μίτος||thread}} + {{af|en|-osis}}, probably in reference to the thread-like [[chromatin]] seen during mitosis.",
      "sourceUrl": "https://en.wiktionary.org/wiki/mitosis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "mitochondrion",
    "surface": "mitochondrion",
    "ipa": {
      "uk": "/ˌmaɪtəˈkɒndɹiən/",
      "us": "/ˌmaɪtəˈkɑndɹiən/"
    },
    "pos": "n",
    "rootIds": [
      "mit-thread"
    ],
    "cefr": "C1",
    "frequencyRank": 22000,
    "difficulty": 3,
    "gloss": "线粒体",
    "decomposition": [
      {
        "form": "mito",
        "lemma": "μίτος（丝线·经纬）",
        "type": "root",
        "lang": "greek",
        "coreImage": "丝线·经纬"
      },
      {
        "form": "chondrion",
        "lemma": "χονδρίον（小颗粒）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "颗粒·小体"
      }
    ],
    "morphemeGloss": "mito-(线状) + -chondrion(小颗粒)：显微镜下呈线状/颗粒状的小体 → 线粒体；表层 mito- 回指 μίτος，不回指 mittere「发送」",
    "mnemonic": "把细胞想成一座夜班工厂：mito(线粒体) 是拖着电线到处送电的“线粒”车间，chondrion(小体) 是它一格格的外形",
    "examples": [
      {
        "en": "Each mitochondrion converts nutrients into the energy that keeps its cell alive.",
        "zh": "每个线粒体都把营养物质转化为维持其细胞存活的能量。"
      }
    ],
    "collocations": [
      "a mitochondrion in the cell",
      "mitochondrial DNA",
      "powerhouse of the cell"
    ],
    "synonyms": [
      "cell organelle"
    ],
    "cognates": [
      "mitosis",
      "mitosome",
      "samite",
      "mitochondrial"
    ],
    "irregularities": [
      "同形异义：mitochondrion 的 mit- 是希腊 μίτος「丝线」，不是 mittere「发送」；“线粒体”的“线”正来自这根线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mitochondrion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|de|Mitochondrium}}, coined by {{w|Carl Benda}} in 1898, from {{der|en|grc|μίτος||thread}} + {{m|grc|χονδρίον}}, diminutive of {{m|grc|χόνδρος||grain, morsel}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/mitochondrion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "mitosome",
    "surface": "mitosome",
    "ipa": {
      "uk": "/ˈmaɪtəˌsoʊm/",
      "us": "/ˈmaɪtəˌsoʊm/"
    },
    "pos": "n",
    "rootIds": [
      "mit-thread"
    ],
    "cefr": "C2",
    "frequencyRank": 32000,
    "difficulty": 3,
    "gloss": "线状体；膜包线状细胞器",
    "decomposition": [
      {
        "form": "mitos",
        "lemma": "μίτος（丝线·经纬）",
        "type": "root",
        "lang": "greek",
        "coreImage": "丝线·经纬"
      },
      {
        "form": "some",
        "lemma": "-σῶμα（体）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "体·小体"
      }
    ],
    "morphemeGloss": "mitos-(丝线) + -some(体)：以“线”命名的膜包小体 → 线状体；微孢子虫等厌氧寄生真核生物中，它呈线状/膜包结构；表层 mitos- 回指 μίτος，不取 mittere 发送义",
    "mnemonic": "给微孢子虫拍一间“线状小房间”：mitos(线) + some(体)——它不是被发送出去的 mit，而是一间包着膜、里面藏着线的细胞小体",
    "examples": [
      {
        "en": "The microsporidian mitosome is a membrane-bound organelle with a filamentous internal structure.",
        "zh": "微孢子虫的线状体是一种具有线状内部结构的膜包细胞器。"
      }
    ],
    "collocations": [
      "the microsporidian mitosome",
      "a mitosome in the parasite",
      "mitosome structure"
    ],
    "synonyms": [
      "membrane-bound organelle",
      "mitochondrion-related organelle"
    ],
    "cognates": [
      "mitosis",
      "mitochondrion",
      "samite",
      "mitochondrial"
    ],
    "irregularities": [
      "池外 Claude 补词（mitospore 换出），英语读音证据已取；mit- 表面形 mitos- 回指希腊 μίτος「丝线」，与 mittere「发送」同形不同源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mitosome'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|mito-|-some<id:body>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/mitosome",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "samite",
    "surface": "samite",
    "ipa": {
      "uk": "/ˈsæmaɪt/",
      "us": "/ˈsæmaɪt/"
    },
    "pos": "n",
    "rootIds": [
      "mit-thread"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "（中世纪）萨米特织锦，六线丝绒（织入金银线的厚重丝织物）。",
    "decomposition": [
      {
        "form": "mit",
        "lemma": "μίτος（丝线·经纬）",
        "type": "root",
        "lang": "greek",
        "coreImage": "丝线·经纬"
      }
    ],
    "morphemeGloss": "samite ← 希腊 ἑξάμιτον = ἕξ(六) + μίτος(线)，字面“六线织物”；词面里的 -mit- 就是 μίτος，中世纪指织入六股丝线（常加金银线）的厚重丝织物。",
    "mnemonic": "中世纪加冕礼：国王一抬手，samite 长袍的六股东方丝线把烛光抖成一片金红，厚得压肩、亮得晃眼——“六线”织出的就是这身重锦",
    "examples": [
      {
        "en": "The medieval king’s coronation robe was cut from scarlet samite and edged with gold thread.",
        "zh": "那位中世纪国王的加冕长袍用猩红色萨米特织锦裁成，边缘镶着金线。"
      }
    ],
    "collocations": [
      "a robe of samite",
      "samite and gold thread",
      "bolts of medieval samite"
    ],
    "synonyms": [
      "a heavy silk fabric",
      "brocade-like textile"
    ],
    "cognates": [
      "mitosis",
      "mitochondrion",
      "mitosome",
      "mitochondrial"
    ],
    "irregularities": [
      "-mit- 嵌入：μίτος 词素在 samite 里以 -mit- 出现，是与 ἕξ(六)→sa- 融合后的形态（samite ← enm samite ← fro samit ← la examitum ← grc ἑξάμιτον），不是独立的 “mito” 子串；教学时按“六线织锦”整体讲，不要强拆出 mito- 前缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'samite'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|enm|samite}}, from {{der|en|fro|samit}}, from {{der|en|la-med|samitum}}, {{m|la|examitum}}, from {{der|en|gkm|ἑξάμιτον}}, from {{m|grc|ἕξ||six}} + {{m|grc|μίτος||thread}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/samite",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "mitochondrial",
    "surface": "mitochondrial",
    "ipa": {
      "uk": "/ˌmaɪ.təˈkɒn.dɹi.əl/",
      "us": "/ˌmaɪ.təˈkɑːn.dɹi.əl/"
    },
    "pos": "adj",
    "rootIds": [
      "mit-thread"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "线粒体的",
    "decomposition": [
      {
        "form": "mito",
        "lemma": "μίτος（丝线·经纬）",
        "type": "root",
        "lang": "greek",
        "coreImage": "丝线·经纬"
      },
      {
        "form": "chondri",
        "lemma": "χονδρίον（小颗粒）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "颗粒·小体"
      },
      {
        "form": "al",
        "lemma": "-αλις",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "mito-(线粒体中的线) + -chondri(颗粒小体) + -al(…的)：属于线粒体的 → 线粒体的；mito- 经 mitochondrion 回指 μίτος，不取发送义",
    "mnemonic": "mitochondrion(线粒体) 去掉词尾再加 -al：给细胞的“电线车间”贴上属性标签，mitochondrial DNA 就是它的出厂图纸",
    "examples": [
      {
        "en": "Mitochondrial DNA is inherited almost entirely from the mother.",
        "zh": "线粒体 DNA 几乎全部来自母亲。"
      }
    ],
    "collocations": [
      "mitochondrial DNA",
      "mitochondrial disease",
      "mitochondrial membrane"
    ],
    "synonyms": [
      "relating to mitochondria"
    ],
    "cognates": [
      "mitosis",
      "mitochondrion",
      "mitosome",
      "samite"
    ],
    "irregularities": [
      "同形异义：mitochondrial 的 mit- 是希腊 μίτος「丝线」的家族标记，与 mittere「发送」同形不同源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mitochondrial'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|mitochondria|-al<id:adjectival suffix>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/mitochondrial",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "converse",
    "surface": "converse",
    "ipa": {
      "uk": "/kənˈvɜːs/",
      "us": "/kənˈvɝs/"
    },
    "pos": "v",
    "rootIds": [
      "vers"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "交谈，谈话",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "与…一起"
      },
      {
        "form": "vers",
        "lemma": "vertere（转动）",
        "type": "root",
        "lang": "latin",
        "coreImage": "转动"
      },
      {
        "form": "e",
        "lemma": "-ēre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词词尾"
      }
    ],
    "morphemeGloss": "con-(与对方一起) + vers(转动)：让话语在两人之间来回转 → 交谈、谈话",
    "mnemonic": "对话像一只传球：con(一起) + vers(转)——你把话转给我，我再把话转回去，converse 就是让话转动起来",
    "examples": [
      {
        "en": "They preferred to converse in low voices while the library was still busy.",
        "zh": "图书馆还很拥挤时，他们宁愿压低声音交谈。"
      }
    ],
    "collocations": [
      "converse with a colleague",
      "converse about art",
      "sit down and converse"
    ],
    "synonyms": [
      "talk",
      "chat",
      "discuss"
    ],
    "cognates": [
      "adverse",
      "controversy",
      "reverse",
      "versatile"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'converse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wikidata lexeme|L72}}\nFrom {{der|en|fro|converser|}}, from {{der|en|la|conversor|conversor|t=live, have dealings with}}.\n\n====Pronunciation====\n* {{IPA|en|/kənˈvɜːs/|a=RP}}\n* {{enPR|kənvûrs'|a=US}}, {{IPA|en|/kənˈvɝs/}}\n* {{rhymes|en|ɜː(ɹ)s|s=2}}\n* {{audio|en|LL-Q1860 (eng)-Mélange a trois-converse.wav|a=UK}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|formal|intransitive}} To [[talk]]; to engage in [[conversation]].\n#: {{syn|en|conversate|q1=nonstandard|convo|q2=informal|discourse||q3=formal|Thesaurus:converse}}\n#* {{RQ:Shakespeare Merchant of Venice|act=III|scene=iv|passage=Companions{{...}} <br>That do '''converse''' and waste the time together.}}\n#* {{RQ:Du Fresnoy Dryden Painting|passage=We had '''conversed''' so often on that subject.}}\n# {{lb|en|followed by ''with''}} To [[keep company]]; to hold intimate intercourse; to [[commune]].\n#* {{RQ:Thomson Summer|year=1768|passage=To seek the distant hills, and there '''converse''' <br>With nature.}}\n#* {{RQ:Wordsworth The Excursion|passage=But to '''converse''' with heaven &mdash; This is not easy.}}\n#* {{RQ:Scott Ivanhoe|passage='''Conversing''' with the world, we use the world's fashions.}}\n# {{lb|en|obsolete}} To have [[knowledge]] of something, from long [[talk]] or [[study]].\n#* {{RQ:Locke Human Understanding|passage=according as the objects they '''converse''' with afford greater or less variety}}\n\n=====Derived terms=====\n{{col|en|conversable|conversancy|converseness|conversible\n|conversation}}\n\n=====Translations=====\n{{trans-top|to engage in conversation}}\n* Afrikaans: {{t|af|gesels}}, {{t|af|gesprek voer}}\n* Albanian: {{t+|sq|bisedoj}}\n* Arabic: {{t|ar|تَحَدَّثَ}}, {{t+|ar|تَكَلَّمَ}}\n* Armenian: {{t+|hy|զրուցել}}\n* Azerbaijani: {{t|az|söhbət etmək}}, {{t|az|qonuşmaq}}\n* Belarusian: {{t|be|размаўля́ць|impf}}, {{t|be|размо́віць|pf}}\n* Bulgarian: {{t+|bg|разгова́рям|impf}}, {{t+|bg|бесе́двам|impf}}\n* Chinese:\n*: Mandarin: {{t+|cmn|通話}}, {{t+|cmn|交談}}, {{t+|cmn|談話}}, {{t+|cmn|會話}}\n* Czech: {{t|cs|konverzovat|impf}}, {{t|cs|rozmlouvat|impf}}, {{t+|cs|hovořit|impf}}\n* Danish: {{t|da|konversere}}, {{t+|da|tale}}\n* Dutch: {{t+|nl|converseren}}, {{t+|nl|spreken}}\n* Esperanto: {{t|eo|interparoli}}, {{t|eo|konversacii}}\n* Estonian: {{t|et|suhtlema}}, {{t+|et|vestlema}}\n* Finnish: {{t+|fi|keskustella}}\n* French: {{t+|fr|converser}}, {{t+|fr|parler}}\n* Georgian: {{t+|ka|ბაასი}}, {{t|ka|საუბარი}}\n* German: {{t+|de|unterhalten|alt=sich unterhalten}}, {{t+|de|konversieren}} {{qualifier|formal}}, {{t+|de|sprechen}}, {{t+|de|reden}}\n* Greek: {{t+|el|συνομιλώ}}, {{t+|el|συνδιαλέγομαι}}\n*: Ancient Greek: {{t|grc|διαλέγομαι}} {{t|grc|[[ἔντευξις]] [[ποιέω|ποιῶ]]}} {{qualifier|+ dative}}\n* Hebrew: {{t+|he|שׂוֹחֵחַ|tr=sokhéakh}}\n* Hindi: {{t|hi|बात करना}}\n* Hungarian: {{t+|hu|társalog}}\n* Icelandic: {{t+|is|spjalla}}, {{t|is|tala saman}}\n* Irish: {{t|ga|[[déan]] [[comhrá]]}}\n* Italian: {{t+|it|conversare}}, {{t+|it|parlare}}\n* Japanese: {{t+|ja|会話|tr=かいわする, kaiwa suru|alt=会話する}}, {{t+|ja|談話|tr=だんわする, danwa suru|alt=談話する}}, {{t+|ja|話す|tr=はなす, hanasu}}\n* Kazakh: {{t|kk|әңгімелесу}}, {{t+|kk|сөйлесу}}\n* Khmer: {{t+|km|សន្ទនា}}\n* Kituba: {{t|ktu|solola}}, {{t|ktu|kusolola}}\n* Korean: {{t+|ko|대화하다}}, {{t+|ko|이야기하다}}\n* Kyrgyz: {{t+|ky|аңгемелешүү}}, {{t+|ky|сүйлөшүү}}\n* Lao: {{t|lo|ສົນທະນາ}}\n* Latin: {{t+|la|colloquor}}, {{t|la|fabulor}}, {{t|la|sermōcinor}}\n* Latvian: {{t|lv|sarunāties}}\n* Ligurian: {{t|lij|dialogâ}}\n* Lithuanian: {{t|lt|pasikalbėti}}\n* Macedonian: {{t+|mk|зборува|impf}}, {{t|mk|говори|impf}}\n* Māori: {{t|mi|kōwetewete}}, {{t|mi|kōrerorero}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|ярилцах|tr=sohbet etmek}}, {{t+|mn|ярих}}\n* Naga:\n*: Khiamniungan Naga: {{t|kix|thìtìe}}\n* Norwegian:\n*: Bokmål: {{t+|nb|samtale}}, {{t+|nb|snakke}}\n* Persian:\n*: Iranian Persian: {{t+|fa-ira|صُحْبَت کَرْدَن}}\n* Polish: {{t+|pl|rozmawiać|impf}}, {{t+|pl|gwarzyć|impf}}, {{t|pl|konwersować|impf}} {{qualifier|rare}}\n* Portuguese: {{t+|pt|conversar}}, {{t+|pt|falar}}\n* Quechua: {{t|qu|rimachiy}}, {{t|qu|yawnay}}\n* Romanian: {{t+|ro|vorbi|alt=a vorbi}}, {{t+|ro|conversa|alt=a conversa}}\n* Russian: {{t+|ru|разгова́ривать|impf}}, {{t+|ru|бесе́довать|impf}}, {{t+|ru|обща́ться|impf}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|разгова́рати|impf}}\n*: Latin: {{t+|sh|razgovárati|impf}}\n* Shan: {{t+|shn|ဢုပ်ႇဢူဝ်း}}\n* Slovak: {{t+|sk|hovoriť|impf}}, {{t|sk|konverzovať|impf}}\n* Slovene: {{t|sl|pogovarjati|impf|alt=pogovarjati se}}\n* Sorbian:\n*: Lower Sorbian: {{t|dsb|[[rozgranjaś]] se|impf}}\n* Spanish: {{t+|es|conversar}}, {{t+|es|tertuliar}}, {{t+|es|prosear}}, {{t+|es|hablar}}\n* Swedish: {{t+|sv|konversera}}, {{t+|sv|tala}}\n* Tagalog: {{t|tl|makipag-usap}}\n* Tajik: {{t|tg|сухбат кардан}}\n* Tamil: {{t|ta|உரையாடு}}\n* Thai: {{t+|th|สนทนา}}\n* Turkish: {{t+|tr|konuşmak}}, {{t+|tr|söyleşmek}}, {{t+|tr|sohbet etmek}}, {{t+|tr|muhabbet etmek}}\n*: Ottoman Turkish: {{t|ota|صحبت ایتمك|tr=sohbet etmek}}, {{t|ota|قونشمق|tr=konışmak}}\n* Turkmen: {{t|tk|gürleşmek}}, {{t|tk|söhbet etmek}}\n* Ukrainian: {{t+|uk|розмовля́ти|impf}}, {{t|uk|розмо́вити|pf}}\n* Unami: {{t|unm|achimulsi}}\n* Urdu: {{t|ur|بات کَرْنا}}\n* Uyghur: {{t|ug|سۆھبەتلەشمەك}}\n* Uzbek: {{t+|uz|suhbatlashmoq}}\n* Vietnamese: {{t+|vi|đối thoại}}\n* Welsh: {{t+|cy|ymddiddan}}\n* Woiwurrung: {{t|wyi|toomcherring}}\n{{trans-bottom}}\n\n====Noun====\n{{wikidata lexeme|L30841}}\n{{en-noun|-}}\n\n# {{senseid|en|noun_discourse}}{{lb|en|now|_|literary}} Free verbal [[interchange]] of [[thoughts]] or [[views]]; [[conversation]]; [[chat]].\n#* {{RQ:Young Love of Fame|satire=V|passage=Twice ere the sun descends, with zeal inspir'd, / From the vain '''converse''' of the world retir'd, / She reads the psalms and chapters for the day {{...}}}}\n#* {{RQ:Walpole Castle of Otranto|page=93|passage=[R]eturn to thy maſter, and tell him, e'er vve liquidate our differences by the ſvvord, ''Manfred'' vvould hold ſome '''converſe''' vvith him.}}\n#* {{RQ:Landon Francesca Carrara|volume=I|page=177|passage=She had around her gay '''converse''', in which she had no share; and laughter, in which she was little tempted to join.}}\n#* {{RQ:Saki Toys|story=The Disappearance of Crispina Umerleigh|passage=In a first-class carriage of a train speeding Balkanward across the flat, green Hungarian plain, two Britons sat in friendly, fitful '''converse'''.}}\n#* {{RQ:Lindsay Redheap|page=26|passage=[S]uch was the aberration of mind attending '''converse''' with a successful draper.}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/converse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "adverse",
    "surface": "adverse",
    "ipa": {
      "uk": "/ˈæd.və(ɹ)s/",
      "us": "/ədˈvɜ(ɹ)s/"
    },
    "pos": "adj",
    "rootIds": [
      "vers"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "不利的，有害的",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·对着"
      },
      {
        "form": "vers",
        "lemma": "vertere（转动）",
        "type": "root",
        "lang": "latin",
        "coreImage": "转动"
      },
      {
        "form": "e",
        "lemma": "-us",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "形容词词尾"
      }
    ],
    "morphemeGloss": "ad-(朝向、对着) + vers(转动)：形势转而对着你 → 不利的、有害的",
    "mnemonic": "风向 ad(朝你) vers(转)过来：船帆猛地一抖，adverse wind 就成了逆风——所有“转而与你作对”的力量",
    "examples": [
      {
        "en": "Adverse weather forced the harvest to begin two weeks earlier than planned.",
        "zh": "恶劣天气迫使收割比原计划提前两周开始。"
      }
    ],
    "collocations": [
      "adverse weather",
      "adverse effects",
      "adverse reaction"
    ],
    "synonyms": [
      "unfavourable",
      "harmful",
      "injurious"
    ],
    "antonyms": [
      "favourable",
      "beneficial"
    ],
    "cognates": [
      "converse",
      "controversy",
      "reverse",
      "versatile"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'adverse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*wert-}}\nFirst attested around 1374, from {{der|en|fro|avers}} (French {{m|fr|adverse}}), from {{der|en|la|adversus||turned against}}, past participle of {{m|la|advertere}}, from {{m|la|ad-||to}} + {{m|la|vertere||to turn}}. See also {{m|en|versus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/adverse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "controversy",
    "surface": "controversy",
    "ipa": {
      "uk": "/kənˈtɹɒv.ə.si/",
      "us": "/ˈkɑn.tɹəˌvɝ.si/"
    },
    "pos": "n",
    "rootIds": [
      "vers"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "争议，争论",
    "decomposition": [
      {
        "form": "contro",
        "lemma": "contra-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "相反·对抗"
      },
      {
        "form": "vers",
        "lemma": "vertere（转动）",
        "type": "root",
        "lang": "latin",
        "coreImage": "转动"
      },
      {
        "form": "y",
        "lemma": "-ia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "抽象名词"
      }
    ],
    "morphemeGloss": "contro-(相反) + vers(转动) + -y(名词)：意见彼此转着朝相反方向走 → 争议、争论",
    "mnemonic": "会上 contro(反着) + vers(转)：同一个方案被两拨人像转方向盘一样转来转去， controversy 就在来回转向中长出来",
    "examples": [
      {
        "en": "The controversy over the new bypass has divided the town council.",
        "zh": "关于新绕城公路的争议使镇议会产生了分歧。"
      }
    ],
    "collocations": [
      "a major controversy",
      "spark controversy",
      "controversy over the plan"
    ],
    "synonyms": [
      "dispute",
      "debate",
      "contention"
    ],
    "antonyms": [
      "agreement",
      "consensus"
    ],
    "cognates": [
      "converse",
      "adverse",
      "reverse",
      "versatile"
    ],
    "irregularities": [
      "root-teaching-required：controversy 是 vers 根“转动”义最适合 B2 学生的教学锚点——contro(相反方向) + vers(转)，把抽象的“争论”还原成意见来回转向的画面；后续 adverse(转而对己) 与 reverse(转回) 都可挂在同一转向轴上。",
      "前缀形变：contro- 是 contra- 在 r 前的变体，教学时直接对照 contro- / contra-，不拆成两个否定前缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'controversy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=debate|:inh|enm:controversie<ety:bor<fro:controversie<ety:inh<la:contrōversia>>>>|tree=1}}\nFrom {{inh|en|enm|controversie}}, from {{der|en|fro|controversie}}, from {{der|en|la|contrōversia||debate, contention, controversy}}, from {{m|la|contrōversus||turned in an opposite direction}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/controversy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "reverse",
    "surface": "reverse",
    "ipa": {
      "uk": "/ɹɪˈvɜːs/",
      "us": "/ɹɪˈvɝs/"
    },
    "pos": "v",
    "rootIds": [
      "vers"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "逆转，推翻",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后·再次"
      },
      {
        "form": "vers",
        "lemma": "vertere（转动）",
        "type": "root",
        "lang": "latin",
        "coreImage": "转动"
      },
      {
        "form": "e",
        "lemma": "-ēre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词词尾"
      }
    ],
    "morphemeGloss": "re-(向后) + vers(转动)：把方向或决定转回去 → 逆转、推翻",
    "mnemonic": "开车到路口才发现走反了：re(回头) + vers(转)——把方向盘转回去，reverse the decision 就是把决定也转回原点",
    "examples": [
      {
        "en": "The appeals court reversed the earlier ruling on privacy grounds.",
        "zh": "上诉法院以隐私权为由推翻了先前的裁决。"
      }
    ],
    "collocations": [
      "reverse the decision",
      "reverse the trend",
      "in reverse order"
    ],
    "synonyms": [
      "overturn",
      "undo",
      "invert"
    ],
    "antonyms": [
      "confirm",
      "uphold"
    ],
    "cognates": [
      "converse",
      "adverse",
      "controversy",
      "versatile"
    ],
    "irregularities": [
      "root-teaching-required：reverse 是 vers 根 B2 锚点中最具体的一个——re-(向后) + vers(转) 可直接对应倒车、倒序、推翻决定三个常见场景；掌握“转回”后，controversy 的“转而相反”与 adverse 的“转而对己”都能用同一意象迁移。",
      "一词多用：reverse 既可作动词“逆转”，也常见名词“背面、反面”；本台账按动词条起草，教学锚点仍取“转回去”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'reverse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*wert-}}\n{{ety|en|:inh|enm:revers|id=opposite|tree=1}}\nFrom {{inh|en|enm|revers}}, from {{der|en|xno|revers}}, {{der|en|frm|revers}}, and their source, {{der|en|la|reversus}}, perfect passive participle of {{m|la|reversō}}, from {{m|la|re-}} + {{m|la|versō}}. {{doublet|en|revers}}.\n\n====Adjective====\n{{en-adj|-}}\n\n# [[opposite|Opposite]], [[contrary]]; going in the opposite direction. {{defdate|from 14th c.}}\n#: {{ux|en|We ate the meal in '''reverse''' order, starting with dessert and ending with the starter.}}\n#: {{ux|en|The mirror showed us a '''reverse''' view of the scene.}}\n# Pertaining to [[engine]]s, [[vehicle]] movement etc. moving in a direction opposite to the usual direction. {{defdate|from 19th c.}}\n#: {{ux|en|He selected '''reverse''' gear.}}\n# {{lb|en|rail transport|of points}} To be in the non-default position; to be set for the lesser-used route.\n# Turned upside down; greatly disturbed.\n# {{lb|en|botany}} Reversed.\n#: {{ux|en|a '''reverse''' shell}}\n# {{lb|en|genetics}} In which cDNA synthetization is obtained from an RNA template.\n\n=====Antonyms=====\n* {{antsense|rail transport}} {{l|en|normal}}\n\n=====Derived terms=====\n{{col3|en|reverse split|reverse anorexia nervosa|reverse arms|reverse bigotry|reverse brain drain|reverse charge|reverse contrast|reverse cowgirl|reverse culture shock|reverse engineer|reverse engineering|reverse forecast|reverse graffiti|reverse hyper|reverse hyperextension|reverse import|reverse integration|reverse komi|reverse logistics|reverse Magnus effect|reverse one-drop rule|reverse palming off|reverse pedo|reverse pedophile|reverse rapist|reverse sexist|reverse shell|reverse trap|reverse-commute|reverse-dowry|reverse-pickpocket|reverse-sear|Uno reverse card|reverse bunny suit|reverse Midas touch|reverse painting|reverse Turing test\n|reverse 911 call|reverse cleavage\n|reverse boustrophedon\n|reverse cascade| reverse ratio spread|reverse-transmigratory neutrophil\n|reverse chops\n|reverse commute\n|reverse commuter|reverse causation\n|reverse confusion\n|reverse cowgirl position|reverse Advent calendar|reverse trial|reverse-charge\n|reverse course|reverse image search\n|reverse curve|reverse line feed\n|reverse cycler\n|reverse dictionary\n|reverse discrimination\n|reverse domestic violence\n|reverse dowry\n|reverse dunk\n|reverse electrodialysis\n|reverse fault\n|reverse ferret\n|reverse gangbang|reverse fly|reverse mathematics\n|reverse gear\n|reverse genetic\n|reverse genetics\n|reverse harem\n|reverse implied odds\n|reverse infringement\n|reverse intaglio|reverse solidus\n|reverse isekai\n|reverse jinx\n|reverse layup\n|reverse link\n|reverse merger\n|reverse mermaid\n|reverse mortgage\n|reverse osmosis\n|reverse panda\n|reverse pass\n|reverse pickpocket\n|reverse Polish notation\n|reverse proxy\n|reverse psychology\n|reverse question\n|reverse racism\n|reverse racist\n|reverse rape\n|reverse repo\n|reverse sexism\n|reverse shot\n|reverse spelling\n|reverse sweep\n|reverse swing\n|reverse takeover\n|reverse thrust\n|reverse transcriptase\n|reverse transcription\n|reverse vending machine\n|reverse video\n|reversely|nonreverse|reverseways|reversewise|reversgram|reverse exacta\n|reverse weeping angel|reverspective}}\n\n=====Translations=====\n{{trans-top-see|having the order of its constituents moved backwards|inverse|contrary|opposite|opposed|reversed}}\n* Bulgarian: {{t+|bg|обратен}}\n* Finnish: {{t+|fi|käänteinen}}, {{t+|fi|päinvastainen}}\n* French: {{t+|fr|inverse|m|f}}\n* German: {{t+|de|umgekehrt}}\n* Hindi: {{t+|hi|उल्टा}}, {{t+|hi|विलोमित}}, {{t+|hi|विपरीत}}\n* Hungarian: {{t+|hu|fordított}}, {{t+|hu|megfordított}}\n* Italian: {{t+|it|inverso|m}}, {{t+|it|invertito|m}}, {{t+|it|ribaltato|m}}, {{t+|it|opposto}}, {{t+|it|rovesciato}}, {{t+|it|al contrario}}\n* Japanese: {{t+|ja|逆|alt=逆の|tr=gyaku no}}, {{t+|ja|あべこべ|alt=あべこべの|tr=abekobe no}}\n* Persian: {{t+|fa|برعکس|tr=bar'aks}}\n* Polish: {{t|pl|odwrócony}}\n* Portuguese: {{t+|pt|reverso}}, {{t+|pt|inverso}}, {{t+|pt|invertido}}, {{t+|pt|contrário}}\n* Romanian: {{t+|ro|invers|m|n}}, {{t+|ro|răsturnat|m|n}}, {{t|ro|inversă|f}}\n* Russian: {{t+|ru|обра́тный}}\n* Spanish: ''adverbs'': {{t|es|[[de]] / [[al revés]]}}, {{t|es|[[en]] [[sentido]] [[contrario]]}}; {{t+|es|reverso}}\n* Turkish:\n*: Ottoman Turkish: {{t|ota|وارون|tr=varun}}\n* Vietnamese: {{t+|vi|ngược}}\n{{trans-bottom}}\n\n{{trans-top|causing movement in the opposite direction}}\n* Azerbaijani: {{t+|az|tərs}}\n* Catalan: {{t|ca|retrògrad}}\n* Finnish: {{t|fi|[[peruutus]]-}}\n* Galician: {{t|gl|marcha atrás}}\n* German: {{t+|de|umgekehrt}}\n* Italian: {{t+|it|invertito|m}}, {{t+|it|retromarcia}}, {{t+|it|inverso}}\n* Japanese: {{t+|ja|逆進|alt=逆進する|tr=gyakushin suru}}\n* Norwegian: {{t+|no|rygge}}\n* Portuguese: {{t+|pt|reverso}}, {{t+|pt|ré}}, {{t|pt|marcha-atrás}}, {{t+|pt|marcha à ré}}, {{t|pt|marcha à retaguarda}}\n* Russian: {{t+|ru|противополо́жный}}, {{t+|ru|обра́тный}}\n* Swedish: {{t+|sv|backa}}\n* Turkish: {{t+|tr|aksi}}\n{{trans-bottom}}\n\n{{trans-top|of points: to be in the non-default position}}\n* Italian: {{t+|it|invertito|m}}\n{{trans-bottom}}\n\n====Adverb====\n{{en-adv|-}}\n\n# {{lb|en|now|_|rare}} In a [[#Adjective|reverse]] [[way]] or [[direction]]; [[in reverse]]; [[upside-down]]. {{defdate|from 16<sup>th</sup>c. (from the 14<sup>th</sup>c. in Middle English)}}\n#* {{quote-book|en|year=1963|author=Donal Serrell Thomas|title=Points of Contact\n|passage=The man was killed to feed his image fat / Within this pictured world that ran '''reverse''', / Where miracles alone were ever plain.}}\n\n=====Synonyms=====\n* See also [[Thesaurus:vice versa]] or [[Thesaurus:upside down]]\n\n====Noun====\n{{en-noun}}\n\n# The [[opposite]] of something. {{defdate|from 14th c.}}\n#: {{uxi|en|Division is the '''reverse''' of multiplication.}}\n#: {{uxi|en|The Sun doesn't orbit the Earth—quite the '''reverse''', in fact.}}\n# The act of going [[backwards]]; a [[reversal]]. {{defdate|from 15th c.}}\n#* {{quote-book|en|year=1808|author=w:Charles Lamb|title=Specimens of the English Dramatic Poets Who Lived About the Time of Shakespeare\n|passage=By a '''reverse''' of fortune, Stephen becomes rich.}}\n# A piece of misfortune; a [[setback]]. {{defdate|from 16th c.}}\n#* {{RQ:Shelley Poetical Works|I|The Revolt of Islam|192|And the cold truth such sad '''reverse''' did seem<br>As to awake in grief from some delightful dream.}}\n#* {{quote-book|en|year=1936|author=Rollo Ahmed|title=The Black Art|publisher=Long|location=London|page=156|passage=Simon Forman was notorious in his day, and was a many of many '''reverses'''.}}\n#* {{quote-book|en|year=1990|author=w:Peter Hopkirk|title=The Great Game|page=309|publisher=Folio Society|year_published=2010\n|passage=In fact, though the Russians did not yet know it, the British had met with a '''reverse'''.}}\n# {{lb|en|numismatics|nocat=y}} The ''[[tails]]'' side of a coin, or the side of a medal or badge that is opposite the [[obverse]]. {{defdate|from 17th c.}}\n# The side of something facing away from a viewer, or from what is considered the front; the other side. {{defdate|from 18th c.}}\n# {{senseid|en|Q2203464}} The [[gear#English:_Q116925316|gear]] setting of an [[automobile]] that makes it travel backwards. {{n-g|(Denoted with symbol ''[[R]]'' on a shifter's labeling.)}} {{defdate|from 19th c.}}\n#: {{syn|en|reverse gear<id:Q2203464>}}\n#: {{hyper|en|gear<id:Q116925316>}}\n#: {{ux|en|I shifted into '''reverse''' and was just about to back up when our silly cat walked behind the car! Honk honk, kitty! Get out of there!}}\n# A [[thrust]] in [[fencing]] made with a backward turn of the hand; a backhanded stroke.\n#* {{RQ:Shakespeare Merry Wives|2|3|passage=but first , master see thee pass thy punto , thy stock , thy '''reverse''' , thy guest}}\n# {{lb|en|surgery}} A turn or fold made in bandaging, by which the direction of the bandage is changed.\n# {{lb|en|graph theory}} {{syn of|en|transpose}}.\n\n=====Antonyms=====\n* {{l|en|obverse}}\n\n=====Derived terms=====\n{{col2|en\n|reverseful\n|in reverse\n|bootlegger reverse\n|autoreverse\n|reverseless\n|reverse of trade}}\n\n=====Translations=====\n{{trans-top-also|opposite of something|opposite}}\n* Bulgarian: {{t+|bg|противоположност|f}}\n* Czech: {{t+|cs|opak|m}}\n* Finnish: {{t+|fi|vastakohta}}, {{t+|fi|käänteinen}}\n* French: {{t+|fr|contraire|m}}\n* German: {{t+|de|Gegenteil|n}}\n* Greek: {{t|el|αντίστροφο|n}}\n* Hindi: {{t+|hi|विलोमित}}, {{t+|hi|विपरीत}}\n* Hungarian: {{t+|hu|fordított}}, {{t+|hu|ellentét}}, {{t+|hu|ellenkező}}\n* Italian: {{t+|it|contrario|m}}, {{t+|it|opposto|m}}, {{t+|it|al contrario}}\n* Portuguese: {{t+|pt|contrário|m}}\n{{trans-bottom}}\n\n{{trans-top|reversal}}\n* Bulgarian: {{t+|bg|обръщане|n}}\n* Finnish: {{t+|fi|kääntyminen}}, {{t+|fi|täyskäännös}}\n* French: {{t+|fr|recul|m}}\n* Hungarian: {{t+|hu|megfordulás}}, {{t+|hu|visszafordulás}}\n* Italian: {{t|it|a marcia indietro}}, {{t|it|in retromarcia}}, {{t+|it|retromarcia}}\n* Portuguese: {{t+|pt|reversão|f}}\n{{trans-bottom}}\n\n{{trans-top|setback, misfortune}}\n* Bulgarian: {{t+|bg|неуспех}}\n* Finnish: {{t+|fi|takaisku}}\n* French: {{t+|fr|revers|m}}\n* Hungarian: {{t+|hu|vereség}}, {{t+|hu|kudarc}}, {{t+|hu|bukás}}, {{t+|hu|balszerencse}}\n* Italian: {{t+|it|rovescio|m}}, {{t+|it|disgrazia|f}}, {{t+|it|sfortuna|f}}\n* Portuguese: {{t+|pt|revés|m}}\n{{trans-bottom}}\n\n{{trans-top|side of a medal, badge, or coin opposite the obverse}}\n* Bulgarian: {{t+|bg|тура}}\n* Dutch: {{t+|nl|keerzijde|f}}\n* Finnish: {{t+|fi|kääntöpuoli}}, {{t+|fi|klaava}}\n* French: {{t|fr|[[côté]] [[pile]]|m}} (of a coin)\n* German: {{t+|de|Kehrseite|f}}, {{t+|de|Rückseite|f}}, {{t+|de|Hinterseite|f}}\n* Hungarian: {{t|hu|„[[írás]]” [[oldal]]}}\n* Italian: {{t+|it|rovescio|m}}, {{t+|it|tergo|m}}, {{t+|it|testa|f}}\n* Norwegian:\n*: Bokmål: {{t|nb|revers|m}}\n*: Nynorsk: {{t|nn|revers|m}}\n* Polish: {{t+|pl|rewers|m}}, {{t+|pl|reszka|f}}\n* Portuguese: {{t+|pt|coroa|f}}\n* Tagalog: {{t|tl|kabaligtaran}}\n{{trans-bottom}}\n\n{{trans-top|side of something facing away; opposite of front}}\n* Bulgarian: {{t+|bg|опако|n}}\n* Czech: {{t+|cs|rub|m}}\n* Finnish: {{t|fi|[[toinen]] [[puoli]]}}, {{t+|fi|kääntöpuoli}}\n* French: {{t+|fr|envers|m}}, {{t+|fr|revers|m}}\n* Hungarian: {{t+|hu|hátoldal}}, {{t+|hu|hátlap}}, {{t+|hu|vissza}}\n* Italian: {{t+|it|inversione}}\n* Japanese: {{t+|ja|裏|tr=ura}}\n* Portuguese: {{t+|pt|verso|m}}\n* Romanian: {{t+|ro|spate}}, {{t+|ro|revers|n}}, {{t+|ro|dos|n}}, {{t+|ro|verso|n}}, {{t+|ro|contrariu|n}}\n{{trans-bottom}}\n\n{{trans-top|gear}}\n* Bulgarian: {{t|bg|задна скорост|f}}\n* Dutch: {{t+|nl|achteruit}}\n* Finnish: {{t+|fi|peruutusvaihde}}\n* French: {{t+|fr|marche arrière}}\n* Galician: {{t|gl|marcha atrás|f}}\n* German: {{t+|de|Rückwärtsgang|m}}\n* Greek: {{t+|el|όπισθεν}}\n* Hungarian: {{t+|hu|hátramenet}}, {{t+|hu|rükverc}}\n* Italian: {{t+|it|retromarcia|f}}\n* Norwegian:\n*: Bokmål: {{t|nb|revers|m}}\n*: Nynorsk: {{t|nn|revers|m}}\n* Portuguese: {{t+|pt|marcha à ré|f}} {{qualifier|Brazil}}, {{t|pt|marcha a ré|f}} {{qualifier|Brazil}}, {{t+|pt|ré|f}} {{qualifier|Brazil}}, {{t|pt|marcha-atrás|f}} {{qualifier|Portugal}}\n* Spanish: {{t+|es|marcha atrás|f}}, {{t+|es|retroceso|m}} {{qualifier|Venezuela}}, {{t+|es|reversa|f}} {{qualifier|Central America|Colombia|Ecuador|Mexico}}, {{t|es|riversa|f}} {{qualifier|Dominican Republic|Puerto Rico}}, {{t|es|revosh|m}} {{qualifier|Panama}}, {{t+|es|reverso|m}}, {{t|es|reversada|f}}\n* Swedish: {{t+|sv|back|c}}\n* Vietnamese: {{t|vi|số de}}\n{{trans-bottom}}\n\n{{trans-top|thrust in fencing}}\n* Italian: {{t+|it|stoccata|f}}\n{{trans-bottom}}\n\n{{trans-top|turn or fold made in bandaging}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/reverse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "versatile",
    "surface": "versatile",
    "ipa": {
      "uk": "/ˈvɜː.səˌtaɪl/",
      "us": "/ˈvɝ.sə.təl/"
    },
    "pos": "adj",
    "rootIds": [
      "vers"
    ],
    "cefr": "C1",
    "frequencyRank": 10000,
    "difficulty": 2,
    "gloss": "多才多艺的；多用途的",
    "decomposition": [
      {
        "form": "vers",
        "lemma": "vertere（转动）",
        "type": "root",
        "lang": "latin",
        "coreImage": "转动"
      },
      {
        "form": "atile",
        "lemma": "-ātilis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "易于…的"
      }
    ],
    "morphemeGloss": "vers(转动) + -atile(易于…的)：什么方向都能转过去 → 多才多艺的、多用途的",
    "mnemonic": "versatile 就像一把瑞士军刀：vers(转) 得动，刀、剪、开瓶器 atile(都能上)——一个工具能在多种任务间自由转向",
    "examples": [
      {
        "en": "Her versatile voice lets her move easily from jazz standards to new arrangements.",
        "zh": "她嗓音多变，能轻松驾驭爵士标准曲与新编曲目。"
      }
    ],
    "collocations": [
      "a versatile actor",
      "versatile tool",
      "versatile in the kitchen"
    ],
    "synonyms": [
      "adaptable",
      "flexible",
      "all-round"
    ],
    "antonyms": [
      "inflexible",
      "specialized"
    ],
    "cognates": [
      "converse",
      "adverse",
      "controversy",
      "reverse"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'versatile'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*wert-}}\nFrom {{uder|en|la|versātilis||turning easily}}, from {{m|la|versātus}}, past participle of {{m|la|versō||to turn, change}}, frequentative of {{m|la|vertō||to turn}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/versatile",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "corrupt",
    "surface": "corrupt",
    "ipa": {
      "uk": "/kəˈɹʌpt/",
      "us": "/kəˈɹʌpt/"
    },
    "pos": "v",
    "rootIds": [
      "rupt"
    ],
    "cefr": "B2",
    "frequencyRank": 4500,
    "difficulty": 1,
    "gloss": "腐蚀，使道德败坏",
    "decomposition": [
      {
        "form": "cor",
        "lemma": "com-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·彻底"
      },
      {
        "form": "rupt",
        "lemma": "rumpere（打破）",
        "type": "root",
        "lang": "latin",
        "coreImage": "破裂"
      }
    ],
    "morphemeGloss": "cor-(= com- 彻底) + rupt(破)：把正直与制度的结构彻底打破 → 腐蚀、使道德败坏",
    "mnemonic": "cor(彻底) + rupt(破)：一笔贿赂先让一个人的底线破口，再像裂缝一样把整套监督制度腐蚀掉",
    "examples": [
      {
        "en": "Investigators say the official tried to corrupt the witnesses before the hearing.",
        "zh": "调查人员称，这名官员在听证会前试图腐蚀证人。"
      }
    ],
    "collocations": [
      "corrupt an official",
      "corrupt practices",
      "corrupt the process"
    ],
    "synonyms": [
      "bribe",
      "debase",
      "undermine"
    ],
    "antonyms": [
      "uphold",
      "reform"
    ],
    "cognates": [
      "interrupt",
      "abrupt",
      "disrupt",
      "rupture"
    ],
    "irregularities": [
      "root-teaching-required：corrupt 是 rupt 根 B2 锚点——把“贿赂/腐化”讲成 cor-(彻底) + rupt(破)，学生就能看见道德结构从一道裂缝开始崩塌，后续 disrupt(打断正常结构) 与 interrupt(插入打断) 都能复用“破裂”的画面。",
      "前缀同化：cor- 是 com- 在 r 前的变体，教学时与 complete / connect 的 com- 对照，不另立新前缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corrupt'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*Hrewp-}}\nFrom {{inh|en|enm|corrupten}}, derived from {{der|en|la|corruptus}}, past participle of {{m|la|corrumpō|t=to destroy, ruin, injure, spoil, corrupt, bribe}}, from {{m|la|com-||together}} + {{m|la|rumpō||to break in pieces}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/corrupt",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "interrupt",
    "surface": "interrupt",
    "ipa": {
      "uk": "/ˌɪntəˈɹʌpt/",
      "us": "/ˌɪntəˈɹʌpt/"
    },
    "pos": "v",
    "rootIds": [
      "rupt"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "打断，中断",
    "decomposition": [
      {
        "form": "inter",
        "lemma": "inter-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "在…之间"
      },
      {
        "form": "rupt",
        "lemma": "rumpere（打破）",
        "type": "root",
        "lang": "latin",
        "coreImage": "破裂"
      }
    ],
    "morphemeGloss": "inter-(在中间) + rupt(破)：从中间破开连续性 → 打断、中断",
    "mnemonic": "别人正讲到关键处，你 inter(中间) + rupt(破) 一句：完整的谈话被从中间劈断，就是 interrupt",
    "examples": [
      {
        "en": "Please do not interrupt the speaker until the question period begins.",
        "zh": "提问环节开始前，请不要打断发言者。"
      }
    ],
    "collocations": [
      "interrupt a conversation",
      "interrupt the signal",
      "without interruption"
    ],
    "synonyms": [
      "disrupt",
      "break in",
      "cut short"
    ],
    "antonyms": [
      "continue",
      "proceed"
    ],
    "cognates": [
      "corrupt",
      "abrupt",
      "disrupt",
      "rupture"
    ],
    "irregularities": [
      "root-teaching-required：interrupt 是 rupt 根最直观的 B2 锚点——inter-(在中间) + rupt(破) 直接对应“从中间打断”这一日常动作，能把抽象的 rupture「破裂」落到说话、信号、流程三个具体场景。",
      "词义层次：interrupt 既可指人际谈话中的“打断”，也可指进程或信号的“中断”，教学时用“连续性被从中间破开”统摄。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'interrupt'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:interrupten<ety:der<la:interruptus>>|tree=1}}\nFrom {{inh|en|enm|interrupten}}, derived from {{der|en|la|interruptus}}, past participle of {{m|la|interrumpo|interrumpere|to break apart/off, interrupt}}, from {{m|la|inter||between}} + {{m|la|rumpo|rumpere|to break}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/interrupt",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "abrupt",
    "surface": "abrupt",
    "ipa": {
      "uk": "/əˈbɹʌpt/",
      "us": "/əˈbɹʌpt/"
    },
    "pos": "adj",
    "rootIds": [
      "rupt"
    ],
    "cefr": "B2",
    "frequencyRank": 8500,
    "difficulty": 2,
    "gloss": "突然的；唐突的",
    "decomposition": [
      {
        "form": "ab",
        "lemma": "ab-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "离开·脱离"
      },
      {
        "form": "rupt",
        "lemma": "rumpere（打破）",
        "type": "root",
        "lang": "latin",
        "coreImage": "破裂"
      }
    ],
    "morphemeGloss": "ab-(脱离) + rupt(破)：从原有过程突然断开 → 突然的；用于态度时则显得没有缓冲、唐突的",
    "mnemonic": "正聊到一半，对方 ab(离场) + rupt(断裂)：剧情像被剪刀剪断，abrupt ending 让人愣在原地",
    "examples": [
      {
        "en": "The meeting ended in an abrupt exchange of accusations.",
        "zh": "会议在一阵突如其来的相互指责中结束。"
      }
    ],
    "collocations": [
      "an abrupt change",
      "an abrupt ending",
      "abrupt manner"
    ],
    "synonyms": [
      "sudden",
      "unexpected",
      "blunt"
    ],
    "antonyms": [
      "gradual",
      "smooth"
    ],
    "cognates": [
      "corrupt",
      "interrupt",
      "disrupt",
      "rupture"
    ],
    "irregularities": [
      "root-teaching-required：abrupt 是 rupt 根 B2 锚点——ab-(脱离) + rupt(破) 把“突然”解释为过程被硬生生扯断，学生能同时理解 abrupt change（变化突然）与 abrupt manner（态度唐突），避免把两个义项当无关多义词。",
      "形态兼类：abrupt 只作形容词；其副词形式 abruptly 才承担“突然地”，教学时不要与 abrupt 名词混用。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'abrupt'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:abruptus}}\n{{root|en|ine-pro|*Hrewp-}}\nFirst attested in 1583. Borrowed from {{bor|en|la|abruptus||broken off}}, perfect passive participle of {{m|la|abrumpō||break off}}, formed from {{m|la|ab||from, away from}} + {{m|la|rumpō||to break}}.<ref name=SOED>{{R:SOED5|page=8}}</ref><ref>{{R:MW3 1976|page=6}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/abrupt",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "disrupt",
    "surface": "disrupt",
    "ipa": {
      "uk": "/dɪsˈɹʌpt/",
      "us": "/dɪsˈɹʌpt/"
    },
    "pos": "v",
    "rootIds": [
      "rupt"
    ],
    "cefr": "C1",
    "frequencyRank": 7500,
    "difficulty": 2,
    "gloss": "扰乱，使中断",
    "decomposition": [
      {
        "form": "dis",
        "lemma": "dis-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "分开·否定"
      },
      {
        "form": "rupt",
        "lemma": "rumpere（打破）",
        "type": "root",
        "lang": "latin",
        "coreImage": "破裂"
      }
    ],
    "morphemeGloss": "dis-(分开) + rupt(破)：把原本连贯的秩序打散、破开 → 扰乱、使中断",
    "mnemonic": "dis(散开) + rupt(破)：停电让整条生产线的节奏散架，disrupt production 就是把流程敲出裂缝",
    "examples": [
      {
        "en": "The strike could disrupt freight routes across the region for several weeks.",
        "zh": "罢工可能扰乱整个地区的货运路线数周之久。"
      }
    ],
    "collocations": [
      "disrupt the supply chain",
      "socially disruptive",
      "disrupt a market"
    ],
    "synonyms": [
      "disturb",
      "derail",
      "upset"
    ],
    "antonyms": [
      "stabilize",
      "support"
    ],
    "cognates": [
      "corrupt",
      "interrupt",
      "abrupt",
      "rupture"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'disrupt'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*Hrewp-}}\n{{bor+|en|la|disruptus}}, from {{m|la|disrumpo}}, commonly {{m|la|dirumpo||to break or burst asunder}}, from {{m|la|dis-}}, {{m|la|di-||apart, asunder}} + {{m|la|rumpo||to break}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/disrupt",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "rupture",
    "surface": "rupture",
    "ipa": {
      "uk": "/ˈɹʌpt͡ʃə/",
      "us": "/ˈɹʌpt͡ʃɚ/"
    },
    "pos": "n",
    "rootIds": [
      "rupt"
    ],
    "cefr": "C1",
    "frequencyRank": 13000,
    "difficulty": 2,
    "gloss": "破裂；决裂",
    "decomposition": [
      {
        "form": "rupt",
        "lemma": "rumpere（打破）",
        "type": "root",
        "lang": "latin",
        "coreImage": "破裂"
      },
      {
        "form": "ure",
        "lemma": "-ūra",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "rupt(破) + -ure(行为/结果)：破开这个动作或破开后的裂口 → 破裂；用于关系时即决裂",
    "mnemonic": "rupture 像高压管上突然鼓出的裂口：rupt(破) + -ure(结果)——物理上是管壁破，关系上是信任破",
    "examples": [
      {
        "en": "The diplomat warned that the rupture could take years to repair.",
        "zh": "外交官警告称，这次决裂可能需要数年才能修复。"
      }
    ],
    "collocations": [
      "a tendon rupture",
      "a diplomatic rupture",
      "risk of rupture"
    ],
    "synonyms": [
      "break",
      "split",
      "breach"
    ],
    "antonyms": [
      "repair",
      "reconciliation"
    ],
    "cognates": [
      "corrupt",
      "interrupt",
      "abrupt",
      "disrupt"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupture'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|frm:rupture<ety:der<la:ruptūra>>|la:ruptūra|tree=1}}\n{{bor+|en|frm|rupture}}, or its source, {{bor|en|la|ruptūra||a breaking, rupture (of a limb or vein)}} and {{der|en|la-med|ruptūra||a road, a field, a form of feudal tenure, a tax, etc.}}, from the participle stem of {{m|la|rumpo|rumpere|to break, burst}}. {{doublet|en|roture}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/rupture",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "formal",
    "surface": "formal",
    "ipa": {
      "uk": "/ˈfɔː.məl/",
      "us": "/ˈfɔɹ.məl/"
    },
    "pos": "adj",
    "rootIds": [
      "form"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "正式的；形式上的",
    "decomposition": [
      {
        "form": "form",
        "lemma": "fōrma（形状）",
        "type": "root",
        "lang": "latin",
        "coreImage": "形状"
      },
      {
        "form": "al",
        "lemma": "-ālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "form(形状) + -al(…的)：符合规定形状或外在样式的 → 正式的；只重外形而不重内容时即形式上的",
    "mnemonic": "婚礼请柬上的 form(样式) + al(符合…的)：字距、称呼、纸张都合规矩，formal 就是一种“把外形摆对”的态度",
    "examples": [
      {
        "en": "The committee sent a formal letter requesting access to the unpublished archive.",
        "zh": "委员会发出正式信函，要求查阅未公开档案。"
      }
    ],
    "collocations": [
      "a formal invitation",
      "formal education",
      "formal complaint"
    ],
    "synonyms": [
      "official",
      "ceremonial"
    ],
    "antonyms": [
      "informal",
      "casual"
    ],
    "cognates": [
      "formation",
      "formula",
      "formulate",
      "conform"
    ],
    "irregularities": [
      "root-teaching-required：formal 是 form 根 B2 锚点——把“正式”讲成符合某种 form(样式)，“形式上的”则提醒学生 form 根也能指向“只看外形”，这组对照可直接接入 formation(成形) 与 formula(既定形式)。",
      "一词两向：formal 可指遵守礼仪的“正式的”，也可指忽略内容的“形式上的”；本台账取前者为主、后者为补充，不拆成两个无关词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'formal'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{inh|en|enm|formel}}, borrowed from {{der|en|fro|formel}}, from {{der|en|la|fōrmālis}}, from {{m|la|fōrma||[[form]]}}; equivalent to {{suf|en|form|al}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈfɔː.məl/|a=RP}}\n* {{IPA|en|/ˈfɔɹ.məl/|a=GA}}\n* {{audio|en|en-us-formal.ogg|a=US}}\n* {{hyph|en|for|mal}}\n* {{rhymes|en|ɔː(ɹ)məl|s=2}}\n\n====Adjective====\n{{en-adj}}\n\n# In accordance with established [[forms]].\n#: {{ux|en|She spoke '''formal''' English, without any dialect.}}\n# [[official|Official]].\n#: {{ux|en|I'd like to make a '''formal''' complaint.}}\n# Relating to the [[form]] or [[structure]] of something.\n#: {{ux|en|'''Formal''' linguistics ignores the vocabulary of languages and focuses solely on their grammar.}}\n#* {{quote-book|en|author=Heikki Seppä|title=Form Emphasis for Metalsmiths|location=[Kent, Oh.]|publisher=[[w:Kent State University#University Press|Kent State University Press]]|year=1978|page=1|isbn=978-0-87338-212-0|passage=THE THREE DOMINANT FORMS IN METALSMITHING {{...}} At present, there are but three basic volumetric forms dominating the work of metalsmiths, the ''spherical'' (usually in its most practical form, the ''domical''), the ''cylindrical'', and the ''cubical''. {{...}} The possibilities for further variations on them are all but exhausted, there being little chance to express new and unusual ideas within the framework of such limited choices. As a result, much of twentieth-century metalsmithing has relied on surface enrichment rather than '''formal''' development for its originality.}}\n# Relating to [[formation]].\n#: {{ux|en|The '''formal''' stage is a critical part of any child's development.}}\n# [[ceremonial|Ceremonial]] or [[traditional]].\n#: {{ux|en|'''Formal''' wear ''must'' be worn at my wedding!}}\n# [[proper|Proper]], according to strict [[etiquette]]; not [[casual]].\n#: {{ux|en|He's always very '''formal''', and I wish he'd relax a bit.}}\n# [[organized|Organized]]; [[well]]-[[structured]] and [[planned]].\n#: {{ux|en|When they became a '''formal''' club the rowers built a small boathouse.}}\n# {{lb|en|especially|sciences|mathematics|linguistics}} In accordance with a [[methodological]] framework with well-defined [[rule]]s or [[law]]s; [[rigorous]].\n#: {{ux|en|Despite efforts by limnologists and freshwater biologists to create a '''formal''' definition of “pond”, there is still no universal distinction between a “pond” and a “lake”.}}\n#: {{ux|en|Only '''formal''' proofs, which derive theorems logically from their given axioms, are considered satisfactory in modern mathematics.}}\n#: {{ux|en|A set of words can be '''formal''' cognates only if they can be derived from a common ancestor by regular sound laws.}}\n# {{lb|en|mathematics|philosophy}} Relating to mere manipulation and construction of strings of [[symbol]]s, without regard to their meaning.\n#: {{ux|en|'''Formal''' series are defined without any reference to convergence.}}\n\n=====Antonyms=====\n* {{l|en|informal}}\n\n=====Derived terms=====\n{{col3|en|formalise|formal education|formal fallacy|formal heresy|formal logic|formal ontology|formal power series|formal science|formal semantics|essive-formal|formal validity|formal sum|formal wear\n|formal cause|formal charge|formal equivalence|formal sociology\n|formal grammar|business formal\n|formalism\n|formalist\n|formality|non-formal learning\n|formalize\n|formal language\n|formal linguistics\n|formal mathematics\n|formally\n|formal series|formalese|formalesque|formalish|formalization|formalness|formalwear|hyperformal|microformal|nonformal|omniformal|overformal|postformal|pseudoformal|semiformal|superformal|ultraformal|unformal\n|formal system\n}}\n\n=====Related terms=====\n* {{l|en|form}}\n\n=====Translations=====\n{{trans-top|being in accord with established forms}}\n* Afrikaans: {{t|af|formeel}}\n* Albanian: {{t+|sq|formal}}\n* Arabic: {{t+|ar|رَسْمِيّ}}, {{t|ar|صُورِيّ}}\n* Armenian: {{t+|hy|պաշտոնական}}\n* Azerbaijani: {{t+|az|rəsmi}}\n* Belarusian: {{t|be|фарма́льны}}\n* Bulgarian: {{t+|bg|форма́лен}}\n* Catalan: {{t+|ca|formal}}\n* Chinese:\n*: Mandarin: {{t+|cmn|正式|tr=zhèngshì}}\n* Crimean Tatar: {{t|crh|resmiy}}\n* Czech: {{t+|cs|formální}}\n* Danish: {{t|da|formel}}\n* Dhivehi: {{t+|dv|ރަސްމީ}}\n* Dutch: {{t+|nl|formeel}}\n* Estonian: {{t+|et|ametlik}}\n* Finnish: {{t+|fi|kaavamainen}}, {{t+|fi|formaali}}\n* French: {{t+|fr|formel}}, {{t+|fr|soutenu}}\n* Galician: {{t+|gl|formal}}\n* Georgian: {{t|ka|ფორმალური}}\n* German: {{t+|de|formal}}, {{t+|de|formell}}\n* Greek: {{t+|el|επίσημος}}\n* Hebrew: {{t|he|פוֹרְמָלִי|tr=formalí}}, {{t+|he|רִשְׁמִי|tr=rishmí}}\n* Hindi: {{t+|hi|औपचारिक}}\n* Icelandic: {{t+|is|formlegur}}\n* Italian: {{t+|it|formale}}\n* Japanese: {{t+|ja|正式|tr=せいしき, seishiki}}, {{t+|ja|公式|tr=こうしき, kōshiki}}\n* Macedonian: {{t|mk|форма́лен}}\n* Malay: {{t|ms|formal}}\n* Māori: {{t|mi|ōkawa}}\n* Norwegian:\n*: Bokmål: {{t+|nb|formell}}\n* Persian:\n*: Iranian Persian: {{t+|fa-ira|صوری}}, {{t|fa-ira|رَسْمی}}\n* Polish: {{t+|pl|formalny}}\n* Portuguese: {{t+|pt|formal}}\n* Romanian: {{t+|ro|formal|m|n}}\n* Russian: {{t+|ru|форма́льный}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|фо̀рма̄лан}}\n*: Latin: {{t+|sh|fòrmālan}}\n* Slovak: {{t+|sk|formálny}}\n* Slovene: {{t|sl|formalen}}\n* Spanish: {{t+|es|formal}}\n* Swedish: {{t+|sv|formell}}\n* Tagalog: {{t|tl|maanyo}}\n* Tajik: {{t|tg|сурӣ}}, {{t+|tg|расмӣ}}\n* Turkish: {{t+|tr|resmi}}\n* Ukrainian: {{t+|uk|форма́льний}}\n* Uzbek: {{t+|uz|rasmiy}}\n{{trans-bottom}}\n\n{{trans-top|official}}\n* Afrikaans: {{t|af|formeel}}, {{t+|af|amptelik}}\n* Arabic: {{t+|ar|رَسْمِيّ}}\n* Armenian: {{t+|hy|պաշտոնական}}\n* Azerbaijani: {{t+|az|rəsmi}}\n* Bashkir: {{t|ba|рәсми}}\n* Belarusian: {{t+|be|афіцы́йны}}, {{t|be|офіцыя́льны}}, {{t|be|фарма́льны}}\n* Bulgarian: {{t+|bg|официа́лен}}, {{t+|bg|форма́лен}}\n* Chinese:\n*: Mandarin: {{t+|cmn|正式|tr=zhèngshì}}\n* Czech: {{t+|cs|oficiální}}\n* Dutch: {{t+|nl|formeel}}\n* Finnish: {{t+|fi|virallinen}}, {{t+|fi|formaali}}\n* French: {{t+|fr|officiel}}\n* Galician: {{t+|gl|oficial|m|f}}\n* Georgian: {{t|ka|ოფიციალური}}, {{t|ka|ფორმალური}}\n* German: {{t+|de|förmlich}}, {{t+|de|formell}}, {{t+|de|offiziell}}\n* Greek: {{t+|el|επίσημος|m}}\n* Hindi: {{t|hi|आधिकारिक}}, {{t+|hi|औपचारिक}}\n* Hungarian: {{t+|hu|hivatalos}}, {{t+|hu|formális}}\n* Icelandic: {{t+|is|formlegur}}\n* Japanese: {{t+|ja|正式|tr=せいしきな, seishiki na|alt=正式な}}, {{t+|ja|形式的|tr=けいしきてきな, keishikiteki na|alt=形式的な}}\n* Kazakh: {{t|kk|ресми}}\n* Korean: {{t+|ko|형식적(形式的)}}\n* Kyrgyz: {{t|ky|ырасмый}}, {{t+|ky|расмий}}\n* Macedonian: {{t|mk|официјален|m}}, {{t|mk|формален}}\n* Malay: {{t|ms|formal}}, {{t|ms|rasmi}}\n* Pashto: {{t+|ps|رسمي|tr=rasmí}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|رَسْمی}}\n* Polish: {{t+|pl|oficjalny}}, {{t+|pl|formalny}}\n* Portuguese: {{t+|pt|formal}}\n* Romanian: {{t+|ro|oficial|m|n}}, {{t+|ro|formal|m|n}}\n* Russian: {{t+|ru|официа́льный}}, {{t+|ru|форма́льный}}\n* Serbo-Croatian:\n*: Latin: {{t+|sh|fòrmālan}}, {{t+|sh|slȕžben}}\n* Slovak: {{t|sk|oficiálny}}, {{t+|sk|úradný}}\n* Slovene: {{t|sl|formalen}}, {{t+|sl|uraden}}\n* Tagalog: {{t|tl|maanyo}}\n* Tajik: {{t+|tg|расмӣ}}\n* Tatar: {{t|tt|рәсми}}\n* Turkish: {{t+|tr|formel}}, {{t+|tr|resmî}}\n* Turkmen: {{t|tk|resmi}}\n* Ukrainian: {{t|uk|офіці́йний}}, {{t|uk|офіціа́льний}}, {{t+|uk|форма́льний}}\n* Urdu: {{t|ur|رَسْمی}}\n* Uyghur: {{t|ug|رەسمىي}}\n* Uzbek: {{t+|uz|rasmiy}}\n{{trans-bottom}}\n\n{{trans-top|relating to the form or structure of something}}\n* Afrikaans: {{t|af|formeel}}\n* Bulgarian: {{t+|bg|фо́рмен}}\n* Catalan: {{t+|ca|formal}}\n* Finnish: {{t+|fi|muodollinen}}, {{t+|fi|formaali}}\n* French: {{t+|fr|formel}}\n* Galician: {{t+|gl|formal}}\n* German: {{t+|de|Form|alt=Form-}}\n* Greek: {{t+|el|μορφολογικός}}\n* Hindi: {{t+|hi|औपचारिक}}, {{t|hi|आधिकारिक}}\n* Hungarian: {{t+|hu|formai}}\n* Italian: {{t+|it|formale}}\n* Kurdish:\n*: Central Kurdish: {{t|ckb|پەتی}}\n* Macedonian: {{t|mk|форма́лен}}\n* Portuguese: {{t+|pt|formal}}\n* Serbo-Croatian:\n*: Latin: {{t+|sh|fòrmālan}}\n* Spanish: {{t+|es|formal}}\n* Turkish: {{t+|tr|biçimsel}}, {{t+|tr|formel}}, {{t+|tr|şeklî}}\n{{trans-bottom}}\n\n{{trans-top|ceremonial}}\n* Bulgarian: {{t+|bg|церемониа́лен}}\n* Catalan: {{t+|ca|solemne}}, {{t+|ca|convencional}}\n* Finnish: {{t+|fi|juhlallinen}}, {{t+|fi|formaali}}\n* German: {{t+|de|formell}}, {{t+|de|förmlich}}\n* Greek: {{t+|el|τυπικός|m}}\n* Japanese: {{t+|ja|正式|alt=正式の|tr=せいしきの, seishiki no}}\n* Macedonian: {{t|mk|церемонија́лен}}\n* Malay: {{t|ms|formal}}\n* Norwegian:\n*: Bokmål: {{t+|nb|høytidelig}}\n* Portuguese: {{t+|pt|formal}}\n* Russian: {{t+|ru|церемониа́льный}}\n* Serbo-Croatian:\n*: Latin: {{t+|sh|cȅremonijālan}}\n* Spanish: {{t|es|protocolario}}\n{{trans-bottom}}\n\n{{trans-top|mathematics, logic: relating to mere manipulations of symbols}}\n* Bulgarian: {{t+|bg|форма́лен}}\n* Dhivehi: {{t+|dv|ރަސްމީ}}\n* German: {{t+|de|formal}}\n* Hungarian: {{t+|hu|formális}}\n* Portuguese: {{t+|pt|formal}}\n* Russian: {{t+|ru|форма́льный}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Esperanto: {{t-check|eo|formala}}\n* Ido: {{t+check|io|formala}}\n{{trans-bottom}}\n\n====Noun====\n{{en-noun|~}}\n\n# {{lb|en|clothing}} An evening [[gown]].\n#* {{quote-song|en|year=1965|author=w:Shadow Morton|title=Sophisticated Boom Boom|artist=The Shangri-Las|passage=Well, I open up the door / And much to my surprise / The girls were wearin' '''formals''' / And the boys were wearin' ties}}\n# An event with a formal [[dress code]].\n#: {{ux|en|Jenny took Sam to her Year 12 '''formal'''.}}\n#* {{quote-av|en|title=Atypical|text=I mean, the Winter '''Formal''' is something that our kids have looked forward to their entire high school career.|year=2017|author=Mike Oppenhuizen, Jen Regan|actor=Nakia Burrise|role=April|time=17:40|network=Netflix|season=1|number=6|episode=The D-Train to Bone Town|director=Michael Patrick Jann}}\n#* {{quote-journal|en-US|author=Vivian Yee|title=‘I Love Being a Girl’: Inside the Life of a Sorority Influencer|work=The New York Times|date=2026-11-15|url=https://www.nytimes.com/2026/11/15/us/haley-dekreek-sorority-influencer-college.html|issn=0362-4331|author2=Gabriella Angotti-Jones|passage=Perpetually suffused with floral perfume, it overflows with packages, many of them hers: boxes with dresses for '''formals''' or matching yoga sets, boxes of makeup, hair products and skin care. }}\n# {{lb|en|programming}} A [[formal parameter]].\n# {{lb|en|Oxbridge slang}} {{ellipsis of|en|formal hall}}.\n\n=====Derived terms=====\n* {{l|en|formal swap}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/formal",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "formation",
    "surface": "formation",
    "ipa": {
      "uk": "/fɔːˈmeɪʃ(ə)n/",
      "us": "/fɔɹˈmeɪʃ(ə)n/"
    },
    "pos": "n",
    "rootIds": [
      "form"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "形成；编队",
    "decomposition": [
      {
        "form": "form",
        "lemma": "fōrma（形状）",
        "type": "root",
        "lang": "latin",
        "coreImage": "形状"
      },
      {
        "form": "ation",
        "lemma": "-ātiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "form(形状) + -ation(行为/结果)：使某物获得形状的过程或结果 → 形成；用于队伍时即编队",
    "mnemonic": "formation 就像拼图完成的那一刻：form(形) + ation(变成结果)——散落的碎片终于有了整体的形状",
    "examples": [
      {
        "en": "The company celebrated the formation of its first overseas research unit.",
        "zh": "公司庆祝了第一个海外研究部门的成立。"
      }
    ],
    "collocations": [
      "rock formation",
      "the formation of a habit",
      "military formation"
    ],
    "synonyms": [
      "development",
      "creation",
      "assembly"
    ],
    "antonyms": [
      "dissolution",
      "disbandment"
    ],
    "cognates": [
      "formal",
      "formula",
      "formulate",
      "conform"
    ],
    "irregularities": [
      "root-teaching-required：formation 是 form 根 B2 锚点——-ation 把“形状”转成“形成这个过程或结果”，学生由此能理解 rock formation（岩层形成）与 military formation（编队）是同一“成形”意象的不同应用。",
      "搭配分流：formation 既可抽象表示“形成、成立”，也可具体表示“编队、队形”；教学时以“获得某种形状”统摄，不把二者当同音异义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'formation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|formacioun}}, {{m|enm|formation}}, borrowed from {{der|en|fro|formacion}}, from {{der|en|la|fōrmātiō}}, from {{m|la|fōrmō|t=form|pos=v}}; see [[form]] as verb. Morphologically {{suffix|en|form|ation}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/formation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "formula",
    "surface": "formula",
    "ipa": {
      "uk": "/ˈfɔː.mjʊ.lə/",
      "us": "/ˈfɔɹ.mjə.lə/"
    },
    "pos": "n",
    "rootIds": [
      "form"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "公式；配方",
    "decomposition": [
      {
        "form": "form",
        "lemma": "fōrma（形状）",
        "type": "root",
        "lang": "latin",
        "coreImage": "形状"
      },
      {
        "form": "ula",
        "lemma": "-ula",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "小…·形式"
      }
    ],
    "morphemeGloss": "form(形状) + -ula(小的形式)：把复杂内容压进一个小而固定的形式 → 公式；按固定形式调配即配方",
    "mnemonic": "实验室黑板上的 formula：form(形状) + ula(小格子)——把一大堆关系装进一个方框，F = ma 就是“装好的形状”",
    "examples": [
      {
        "en": "The chemist wrote the formula on the board before preparing the compound.",
        "zh": "化学家在制备化合物前把化学式写在黑板上。"
      }
    ],
    "collocations": [
      "mathematical formula",
      "winning formula",
      "chemical formula"
    ],
    "synonyms": [
      "equation",
      "recipe",
      "model"
    ],
    "cognates": [
      "formal",
      "formation",
      "formulate",
      "conform"
    ],
    "irregularities": [
      "root-teaching-required：formula 是 form 根 B2 锚点——form(形状) + -ula(小形式) 把“公式”讲成“固定的小框架”，学生可由此迁移到 winning formula（制胜配方）与 chemical formula（化学式），看到抽象公式与实际配方共享“固定形式”。",
      "词义层次：formula 既可指科学公式，也可指解决问题的方法或配方；本台账取最常见的“公式；配方”，不强行限定单一专业领域。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'formula'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{lbor|en|la|formula|alt=fōrmula||a small pattern or mold, form, rule, principle, method, formula}}, diminutive of {{m|la|forma||a form}}. See {{m|en|form}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/formula",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "formulate",
    "surface": "formulate",
    "ipa": {
      "uk": "/ˈfɔː(ɹ)mjʊleɪt/",
      "us": "/ˈfɔː(ɹ)mjʊleɪt/"
    },
    "pos": "v",
    "rootIds": [
      "form"
    ],
    "cefr": "C1",
    "frequencyRank": 7000,
    "difficulty": 2,
    "gloss": "制定；系统阐述",
    "decomposition": [
      {
        "form": "form",
        "lemma": "fōrma（形状）",
        "type": "root",
        "lang": "latin",
        "coreImage": "形状"
      },
      {
        "form": "ulate",
        "lemma": "-ulāre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使成为…动词"
      }
    ],
    "morphemeGloss": "form(形状) + -ulate(使成为…)：把零散想法做成清楚的形式 → 制定、系统阐述",
    "mnemonic": "formulate 像把一团橡皮泥捏成型：form(形) + ulate(使它成为)——先有模糊念头，再捏出政策、计划或句子",
    "examples": [
      {
        "en": "The panel spent two days trying to formulate a clear response to the crisis.",
        "zh": "专家组花了两天时间，试图制定出对危机的明确回应。"
      }
    ],
    "collocations": [
      "formulate a policy",
      "formulate a strategy",
      "carefully formulated"
    ],
    "synonyms": [
      "draft",
      "devise",
      "express"
    ],
    "antonyms": [
      "improvise"
    ],
    "cognates": [
      "formal",
      "formation",
      "formula",
      "conform"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'formulate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|formula|-ate<id:verb>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/formulate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "conform",
    "surface": "conform",
    "ipa": {
      "uk": "/kənˈfɔːm/",
      "us": "/kənˈfɔɹm/"
    },
    "pos": "v",
    "rootIds": [
      "form"
    ],
    "cefr": "C1",
    "frequencyRank": 9500,
    "difficulty": 2,
    "gloss": "遵守；符合",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "与…一起"
      },
      {
        "form": "form",
        "lemma": "fōrma（形状）",
        "type": "root",
        "lang": "latin",
        "coreImage": "形状"
      }
    ],
    "morphemeGloss": "con-(与…一起) + form(形状)：使自己的形状与既定标准保持一致 → 遵守、符合",
    "mnemonic": "con(跟上) + form(形状)：把拼图按原图摆齐——conform to the rules 就是让自己的样子贴合规矩",
    "examples": [
      {
        "en": "All new laboratories must conform to the revised safety standards.",
        "zh": "所有新实验室都必须符合修订后的安全标准。"
      }
    ],
    "collocations": [
      "conform to the rules",
      "conform with regulations",
      "conform to expectations"
    ],
    "synonyms": [
      "comply",
      "adhere",
      "match"
    ],
    "antonyms": [
      "defy",
      "deviate"
    ],
    "cognates": [
      "formal",
      "formation",
      "formula",
      "formulate"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'conform'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|conformen}}, borrowed from {{der|en|frm|-}} and {{der|en|xno|conformer}}, from {{der|en|la|conformāre||to mould, to shape after}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/conform",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "express",
    "surface": "express",
    "ipa": {
      "uk": "/ɪkˈspɹɛs/",
      "us": "/ɛkˈspɹɛs/"
    },
    "pos": "v",
    "rootIds": [
      "press"
    ],
    "cefr": "B2",
    "frequencyRank": 1500,
    "difficulty": 1,
    "gloss": "表达；快速送出",
    "decomposition": [
      {
        "form": "ex",
        "lemma": "ex-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外"
      },
      {
        "form": "press",
        "lemma": "premere（压）",
        "type": "root",
        "lang": "latin",
        "coreImage": "按压"
      }
    ],
    "morphemeGloss": "ex-(向外) + press(压)：把内在内容压出去 → 表达；把物件压进快速通道送出 → 快速递送",
    "mnemonic": "ex(向外) + press(压)：像从管子里把颜料压出来，words 终于被 express 出口；快递标签上的 express 则是把包裹压进快线",
    "examples": [
      {
        "en": "She found it hard to express how much the scholarship had changed her plans.",
        "zh": "她很难表达这笔奖学金对她的计划改变有多大。"
      }
    ],
    "collocations": [
      "express an opinion",
      "express gratitude",
      "express delivery"
    ],
    "synonyms": [
      "convey",
      "state",
      "articulate"
    ],
    "antonyms": [
      "suppress",
      "conceal"
    ],
    "cognates": [
      "impression",
      "impressive",
      "suppress",
      "oppress"
    ],
    "irregularities": [
      "root-teaching-required：express 是 press 根 B2 锚点——ex-(向外) + press(压) 把“表达”讲成“把想法从心里压出去”，学生由此可对照 suppress(向下压住) 与 oppress(压在人身上)，并理解 express delivery 是“把包裹压进快线”。",
      "兼类与多义：express 作动词是“表达、送出”，作形容词常见于 express train / express delivery；本台账按动词条起草，仍用“向外压”的同一意象。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'express'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{bor|en|fr|exprès}}, from {{der|en|la|expressus}}, past participle of {{m|la|exprimere}} (see [[#Etymology 2|Etymology 2]], below).\n\n====Adjective====\n{{en-adj}}\n\n# {{lb|en|not comparable}} Moving or operating quickly, as a train not making local stops.\n#: {{syn|en|fast|crack}}\n# {{lb|en|comparable}} [[specific|Specific]] or [[precise]]; directly and distinctly stated; not merely [[implied]].\n#: {{syn|en|explicit|plain|Thesaurus:explicit}}\n#: {{ant|en|implied}}\n#: {{ux|en|I gave him '''express''' instructions not to begin until I arrived, but he ignored me.}}\n#: {{ux|en|This book cannot be copied without the '''express''' permission of the publisher.}}\n#* {{quote-journal|en|year=1949|month=November and December|title=Return to Monthly Publication|journal=Railway Magazine|page=351|text=Beginning with the next issue, which will be the January, 1950, issue, this magazine will be published on the first of every month. This step has been taken at the '''express''' wish of readers despite the present paper and production difficulties.}}\n# Truly depicted; exactly resembling.\n#: {{ux|en|In my eyes it bore a livelier image of the spirit, it seemed more '''express''' and single, than the imperfect and divided countenance.}}\n#* {{quote-book|en|year=1634|author=w:John Milton|editor=w:Homer Sprague|title=The Mask of Comus|location=New York|publisher=J. W. Schermerhorn & Co.|year_published=1876|page=253|pageurl=https://books.google.com/books?id=9XtAAAAAYAAJ&pg=PA253|passage=Soon as the potion works, their human countenance, / The '''express''' resemblance of the gods, is changed / Into some brutish form, of wolf, or bear, / Or ounce, or tiger, hog, or bearded goat, / All other parts remaining as they were{{...}}}}\n#* {{quote-book|en|year=1805|title=The Works of Robert Leighton|author=Robert Leighton|publisher= M. Ogle|isbn=|page=169\n|url=https://archive.org/details/leightonsworks02leiguoft/page/n175/mode/2up?q=express+nature|passage=\nThe '''express''' nature of the end, that they might ''live to God in the Spirit'': But first observe, ''it was to them that are dead.'' By which, I conceive, he intends such as had heard and believed the gospel, when it came to them, and now were dead.}}\n#* {{quote-book|en|year=1897|title=Phyllis |author=Duchess|publisher=Belford, Clarke|isbn= |page=111|url= https://archive.org/details/phyllisduchess00duchiala/phyllisduchess00duchiala/page/110/mode/2up?q=express+nature|passage=Not to his wife alone, however, is he reserved ; all the rest of the world he treats in a similar manner, and I come to the conclusion he abhors talking, and is a man with no settled taste or pursuits. Hearing, indeed, that his one passion is hunting, I broach the subject cautiously, and, feeling certain of making a score, express myself desirous of being informed as to the '''express''' nature of the \"bullfinch.\"}}\n# {{lb|en|postpositive|retail}} Providing a more limited but presumably faster service than a full or complete dealer of the same kind or type.\n#: {{ux|en|Tesco '''Express'''}}\n#: {{ux|en|McDonald's '''Express'''}}\n\n=====Usage notes=====\n* {{U:Philippine commuter jargon|en}}\n\n=====Derived terms=====\n{{col|en|FedEx|express road|express officer|express elevator|express kidnapping|express lane|express train}}\n\n=====Translations=====\n{{trans-top|moving or operating quickly}}\n* Albanian: {{t+|sq|rrufeshëm}}\n* Bulgarian: {{t+|bg|бърз}}, {{t|bg|експрѐсен}}\n* Danish: {{t+|da|hurtig}}\n* Dutch: {{t+|nl|snel}}\n* Finnish: {{t+|fi|pika-}}\n* Galician: {{t+|gl|expreso|m}}\n* Hungarian: {{t+|hu|expressz}}, {{t+|hu|gyors}}, {{t+|hu|sürgős}}\n* Icelandic: {{t|is|hrað-}}\n* Japanese: {{t+|ja|快速|tr=kaisoku}} {{qualifier|adnominal}}\n* Macedonian: {{t|mk|брз}}, {{t|mk|е́кспре́сен}}\n* Malay: {{t|ms|ligas}} {{q|of vehicles}}, {{t+|ms|pantas}}, {{t+|ms|laju}}, {{t+|ms|ekspres}}\n* Māori: {{t|mi|tīpoka}}\n* Portuguese: {{t+|pt|expresso}}\n* Russian: {{t+|ru|ско́рый}}, {{t+|ru|скоростно́й}}, {{t+|ru|сро́чный}}, {{t+|ru|высокоскоростно́й}}\n* Spanish: {{t+|es|expreso}}\n* Swedish: {{t+|sv|express}}\n{{trans-bottom}}\n\n{{trans-top|specific or precise}}\n* Albanian: {{t+|sq|përpiktë}}\n* Bulgarian: {{t+|bg|изрѝчен}}\n* Czech: {{t|cs|výslovný|m}}\n* Danish: {{t|da|udtrykkelig}}\n* Dutch: {{t+|nl|gedetailleerd}}\n* Finnish: {{t+|fi|yksikäsitteinen}}, {{t|fi|nimenomainen}}\n* German: {{t+|de|ausdrücklich}}\n* Hungarian: {{t+|hu|kifejezett}}, {{t+|hu|világos}}, {{t+|hu|nyílt}}\n* Japanese: {{t+|ja|特別|tr=tokubetsu}}\n* Macedonian: {{t|mk|и́зречен}}, {{t|mk|ја́сен}}\n* Portuguese: {{t+|pt|expresso}}\n* Spanish: {{t+|es|expreso}}\n* Swedish: {{t+|sv|uttrycklig}}\n{{trans-bottom}}\n\n{{trans-top|truly depicted, exactly resembling}}\n* Bulgarian: {{t+|bg|то̀чен}}\n* Finnish: {{t+|fi|ilmeinen}}\n* Hungarian: {{t+|hu|pontos}}, {{t+|hu|hű}}\n* Japanese: {{t+|ja|明確|tr=meikaku}}, {{t+|ja|明白|tr=meihaku}}\n* Macedonian: {{t|mk|то́чен}}\n{{trans-bottom}}\n\n{{trans-top|providing limited, fast service}}\n* Finnish: {{t+|fi|pika-}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Lithuanian: {{t-check|lt|greitasis}}\n* Romanian: {{t+check|ro|rapid}}, {{t+check|ro|precis}}\n* Telugu: {{t+check|te|చకచకా}} (1), {{t+check|te|ఖచ్చితమైన}} (2)\n{{trans-bottom}}\n\n====Noun====\n{{en-noun}}\n\n# A mode of transportation, often a [[train]], that travels quickly or directly, either on a regular [[schedule#Noun|schedule]] or as a [[special#Noun|special]] or [[excursion#Noun|excursion]]. Express trains often pass through stations along the way without stopping at them.\n#: {{ant|en|local|stopper}}\n#: {{ux|en|I took the '''express''' into town.}}\n#: {{ux|en|Your attention please. Train 4715 is now boarding on track 3, section B. This train is an '''express'''. This train does not stop at Foo, Bar, or Fubar stations.}}\n#* {{quote-book|en|year=1931|author=[[w:John Palmer (author)|Francis Beeding]]|title=Death Walks in Eastrepps|chapter=1/1|url=http://openlibrary.org/works/OL6342782W|passage=The train was moving less fast through the summer night. The swift '''express''' had changed into something almost a parliamentary, had stopped three times since Norwich, and now, at long last, was approaching Banton.}}\n#* {{quote-journal|en|year=1961|month=October|title=The winter timetables of British Railways: Western Region|journal=Trains Illustrated|page=590|text=Except for the mid-winter period, when the 11.30 a.m. from Paddington and its opposite number will be withdrawn - Torquay now has seven daily '''expresses''' to and from Paddington as compared with five down and six up previously.}}\n#* {{quote-journal|en|date=2023 November 1|author=Philip Haigh|title=TPE must choose the right route to a brighter future|journal=RAIL|issue=995|page=56|text=This is also a TransPennine '''Express''' service which makes a mockery of the word ''''express''''.}}\n## {{lbl|en|Philippines|chiefly|Metro Manila}} a [[public utility vehicle]], typically a [[jeepney]], that traverses through an [[expressway]]\n# A service that allows [[mail]] or [[money]] to be sent rapidly from one destination to another.\n# An [[express rifle]].\n#* {{RQ:Haggard King Solomon's Mines|passage=\"Give me my '''express''',\" I said, laying down the Winchester, and he handed it to me cocked.}}\n# {{lb|en|obsolete}} A clear image or representation; an expression; a plain declaration.\n#* {{RQ:Taylor Clerus Domini|paragraph=5|page=30|passage=And this [holy communion] being the great myſtery of Chriſtianity, and the onely remanent '''expreſſe''' of Chriſts ſacrifice on earth, it is moſt conſonant to the Analogy of the myſtery, that this commemorative ſacrifice be preſented by perſons as ſeparate, and diſtinct in our miniſtery, {{...}}}}\n# A [[messenger]] sent on a special errand; a [[courier]].\n#* {{quote-book|en|year=1792|author={{w|Charlotte Smith (writer)|Charlotte Smith}}|title=Desmond|publisher=Broadview|year_published=2001|page=381\n|passage=I learned, to my inexpressible terror, that at two o'clock, the day before, an '''express''' had been sent to Geraldine by Mr Bergasse, with a letter, which he had received from the Hotel de Romagnecourt.}}\n# An [[express office]].\n#* {{quote-book|en|year=1873|author=w:Edward Everett Hale|title=Christmas Eve and Christmas Day\n|passage=She charged him {{...}} to ask at the '''express''' if anything came up from town.}}\n# That which is sent by an express messenger or message.\n#* {{quote-book|en|author=attributed to {{w|Charles I of England}}|title=[[w:Eikon Basilike|Εἰκὼν Βασιλική [Eikōn Basilikē = Royal Portrait]. The Pourtraicture of His Sacred Maiestie, in His Solitvdes and Svfferings]]|year=1648|passage=popular captations, which some men use in their Speeches, and '''Expresses'''}}\n#* {{RQ:Swift Gulliver|part=I|passage=“5th, If an '''express''' requires extraordinary despatch, the man-mountain shall be obliged to carry, in his pocket, the messenger and horse a six days journey, once in every moon, and return the said messenger back (if so required) safe to our imperial presence.}}\n#* {{RQ:Landon Lady Anne Granard|page=132|volume=III|passage=So much was Sir Edward delighted that he sent an '''express''' to inform Lord Meersbrook of this great act of friendship, in order that he might be the more easy on their account;...}}\n\n=====Derived terms=====\n{{col|en|ankle express}}\n\n=====Translations=====\n{{trans-top-see|quick mode of transportation|express train}}\n* Bulgarian: {{t|bg|експре́с|m}}\n* Chinese:\n*: Mandarin: {{t|cmn|急行列車|tr=jíháng lièchē}}, {{t+|cmn|快車|tr=kuàichē}}\n* Danish: {{t|da|ekspres|c}}\n* Esperanto: {{t+|eo|eksprestrajno}}, {{t|eo|ekspreso}}\n* Finnish: {{t+|fi|pikavuoro}} {{q|bus}}, {{t+|fi|pikajuna}} {{q|train}}\n* French: {{t+|fr|express|m}}\n* German: {{t+|de|Express|m}}, {{t+|de|Schnellzug|m}}\n* Hungarian: {{t+|hu|expressz}}\n* Italian: {{t+|it|espresso|m}}\n* Japanese: {{t+|ja|急行列車|tr=きゅうこうれっしゃ, kyūkō ressha}}\n* Korean: {{t+|ko|급행열차}}\n* Macedonian: {{t|mk|е́кспре́с|m}}\n* Norwegian:\n*: Bokmål: {{t|nb|ekspress|m}}\n*: Nynorsk: {{t|nn|ekspress|m}}\n* Portuguese: {{t+|pt|expresso|m}}\n* Romanian: {{t+|ro|expres|n}}\n* Russian: {{t+|ru|экспре́сс|m}}, {{t+|ru|ско́рый по́езд|m}}\n* Spanish: {{t+|es|expreso|m}}, {{t+|es|exprés|m}}\n* Swedish: {{t+|sv|express|c}}\n* Thai: {{t|th|รถด่วน}}\n* Ukrainian: {{t|uk|експре́с|m}}\n{{trans-bottom}}\n\n====Adverb====\n{{en-adv|?}}\n\n# Moving or operating quickly, as a train not making local stops.\n#: {{ux|en|The train runs '''express''' to [[w:96th Street station (IRT Broadway–Seventh Avenue Line)|96 St]].}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/express",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "impression",
    "surface": "impression",
    "ipa": {
      "uk": "/ɪmˈpɹɛʃn̩/",
      "us": "/ɪmˈpɹɛʃn̩/"
    },
    "pos": "n",
    "rootIds": [
      "press"
    ],
    "cefr": "B2",
    "frequencyRank": 2500,
    "difficulty": 1,
    "gloss": "印象；感想",
    "decomposition": [
      {
        "form": "im",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向内·在上"
      },
      {
        "form": "press",
        "lemma": "premere（压）",
        "type": "root",
        "lang": "latin",
        "coreImage": "按压"
      },
      {
        "form": "ion",
        "lemma": "-iō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "im-(在…上) + press(压) + -ion(结果)：被压在心里的痕迹 → 印象；也可指压印出的印记",
    "mnemonic": "im(压进) + press(压) + ion(结果)：别人的话像印章一样 im-press 在你心里，留下 impression",
    "examples": [
      {
        "en": "The interview left her with the impression that the team valued careful thinking.",
        "zh": "那次面试让她留下一个印象：团队看重审慎思考。"
      }
    ],
    "collocations": [
      "make a good impression",
      "first impression",
      "under the impression that"
    ],
    "synonyms": [
      "effect",
      "perception",
      "feeling"
    ],
    "cognates": [
      "express",
      "impressive",
      "suppress",
      "oppress"
    ],
    "irregularities": [
      "root-teaching-required：impression 是 press 根 B2 锚点——im-(压在…上) + press(压) 把抽象“印象”还原为“被压出的痕迹”，后续 impressive(留下强压痕的) 与 express(把内容压出去) 都能围绕“压痕”形成对比。",
      "前缀同化：im- 是 in- 在 p 前的变体，教学时与 impossible / import 的 im- 对照，不另立新前缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'impression'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|fro:impression<ety:der<la:impressiō>>|tree=1}}\nFrom {{der|en|fro|impression}}, from {{der|en|la|impressio}}. Equivalent to {{suf|en|impress|ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/impression",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "impressive",
    "surface": "impressive",
    "ipa": {
      "uk": "/ɪmˈpɹɛsɪv/",
      "us": "/ɪmˈpɹɛsɪv/"
    },
    "pos": "adj",
    "rootIds": [
      "press"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "令人印象深刻的",
    "decomposition": [
      {
        "form": "im",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向内·在上"
      },
      {
        "form": "press",
        "lemma": "premere（压）",
        "type": "root",
        "lang": "latin",
        "coreImage": "按压"
      },
      {
        "form": "ive",
        "lemma": "-īvus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "有…性质的"
      }
    ],
    "morphemeGloss": "im-(压进) + press(压) + -ive(有…性质的)：能把强烈痕迹压进观察者心里的 → 令人印象深刻的",
    "mnemonic": "im(压进) + press(压) + ive(…的)：那场表演像重拳压在胸口，散场后仍 impressive 地留着回声",
    "examples": [
      {
        "en": "The young pianist gave an impressive performance despite the broken stage light.",
        "zh": "尽管舞台灯坏了，这位年轻钢琴家仍奉献了令人印象深刻的演出。"
      }
    ],
    "collocations": [
      "an impressive achievement",
      "impressive speed",
      "equally impressive"
    ],
    "synonyms": [
      "striking",
      "remarkable",
      "memorable"
    ],
    "antonyms": [
      "unimpressive",
      "forgettable"
    ],
    "cognates": [
      "express",
      "impression",
      "suppress",
      "oppress"
    ],
    "irregularities": [
      "root-teaching-required：impressive 是 press 根 B2 锚点——im-(压进) + press(压) + -ive(…的) 把“令人印象深刻”讲成“能在心里压出痕迹”，学生可与 impression(压痕) 直接配对，避免把 -ive 只当成泛泛的形容词后缀。",
      "前缀同化：impressive 的 im- 与 impression 同为 in- 在 p 前的变体，教学时与 impression 并列，不拆成两个前缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'impressive'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:af|impress|-ive|tree=1|text=+}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/impressive",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "suppress",
    "surface": "suppress",
    "ipa": {
      "uk": "/səˈpɹɛs/",
      "us": "/səˈpɹɛs/"
    },
    "pos": "v",
    "rootIds": [
      "press"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "压制；抑制",
    "decomposition": [
      {
        "form": "sup",
        "lemma": "sub-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "在下·向下"
      },
      {
        "form": "press",
        "lemma": "premere（压）",
        "type": "root",
        "lang": "latin",
        "coreImage": "按压"
      }
    ],
    "morphemeGloss": "sup-(= sub- 向下) + press(压)：向下压住，不让其上升或显露 → 压制、抑制",
    "mnemonic": "sup(压到下面) + press(压)：像把锅盖死死按住，蒸汽 suppress 不住也得压住——情绪、谣言、起义都从下面压",
    "examples": [
      {
        "en": "The government tried to suppress the report before it reached the newspapers.",
        "zh": "政府试图在报告送达报社前将其压下。"
      }
    ],
    "collocations": [
      "suppress a rebellion",
      "suppress a cough",
      "suppressed emotions"
    ],
    "synonyms": [
      "quell",
      "restrain",
      "stifle"
    ],
    "antonyms": [
      "encourage",
      "express"
    ],
    "cognates": [
      "express",
      "impression",
      "impressive",
      "oppress"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'suppress'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|suppressus}}, perfect passive participle of {{m|la|supprimō||press down or under}}, from {{m|la|sub||under}} + {{m|la|premō||press}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/suppress",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oppress",
    "surface": "oppress",
    "ipa": {
      "uk": "/əˈpɹɛs/",
      "us": "/əˈpɹɛs/"
    },
    "pos": "v",
    "rootIds": [
      "press"
    ],
    "cefr": "C1",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "压迫；使烦恼",
    "decomposition": [
      {
        "form": "op",
        "lemma": "ob-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "对着·压向"
      },
      {
        "form": "press",
        "lemma": "premere（压）",
        "type": "root",
        "lang": "latin",
        "coreImage": "按压"
      }
    ],
    "morphemeGloss": "op-(= ob- 朝向) + press(压)：把重量持续压在人或群体身上 → 压迫；心理上则为使烦恼",
    "mnemonic": "op(压向) + press(压)：不只是一下按住，而是把权力、贫穷或沉默长期压在人身上；胸口发闷的 oppression 也是这种压迫感",
    "examples": [
      {
        "en": "The novel traces how a family resisted the systems that sought to oppress them.",
        "zh": "这部小说讲述了一家人如何抵抗那些试图压迫他们的制度。"
      }
    ],
    "collocations": [
      "oppress a minority",
      "politically oppressed",
      "feel oppressed by debt"
    ],
    "synonyms": [
      "dominate",
      "tyrannize",
      "burden"
    ],
    "antonyms": [
      "liberate",
      "empower"
    ],
    "cognates": [
      "express",
      "impression",
      "impressive",
      "suppress"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oppress'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|oppressen}}, from {{der|en|fro|oppresser}}, from {{der|en|la-med|oppressare||to press against, oppress}}, frequentative of {{der|en|la|opprimere}}, past participle {{m|la|oppressus||to press against, press together, oppress}}, from {{m|la|ob||against}} + {{m|la|premere}}, past participle {{m|la|pressus||to press}}; see {{m|en|press}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/oppress",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-mitosis",
    "type": "meaning-mcq",
    "wordIds": [
      "mitosis"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mitosis",
    "options": [
      "（中世纪）萨米特织锦，六线丝绒（织入金银线的厚重丝织物）。",
      "线粒体",
      "线状体；膜包线状细胞器",
      "有丝分裂"
    ],
    "optionWordIds": [
      "samite",
      "mitochondrion",
      "mitosome",
      "mitosis"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-mitosis",
    "type": "spell",
    "wordIds": [
      "mitosis"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "有丝分裂",
    "rootHint": "mit-thread = 丝线·经纬",
    "accepted": [
      "mitosis"
    ]
  },
  {
    "id": "cloze-mit-thread-mitosis",
    "type": "cloze",
    "wordIds": [
      "mitosis"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Under the microscope, the dark chromosomes formed a distinct line just before ______ began.",
    "requiredPos": "n",
    "correctWordId": "mitosis",
    "options": [
      "improvident",
      "mitochondrial",
      "nutritional",
      "mitosis"
    ]
  },
  {
    "id": "mcq-mitochondrion",
    "type": "meaning-mcq",
    "wordIds": [
      "mitochondrion"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mitochondrion",
    "options": [
      "线状体；膜包线状细胞器",
      "有丝分裂",
      "线粒体的",
      "线粒体"
    ],
    "optionWordIds": [
      "mitosome",
      "mitosis",
      "mitochondrial",
      "mitochondrion"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-mitochondrion",
    "type": "spell",
    "wordIds": [
      "mitochondrion"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "线粒体",
    "rootHint": "mit-thread = 丝线·经纬",
    "accepted": [
      "mitochondrion"
    ]
  },
  {
    "id": "cloze-mit-thread-mitochondrion",
    "type": "cloze",
    "wordIds": [
      "mitochondrion"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ supplies most of the ATP that a muscle cell uses during a sprint.",
    "requiredPos": "n",
    "correctWordId": "mitochondrion",
    "options": [
      "mitochondrial",
      "mitochondrion",
      "improvident",
      "evident"
    ]
  },
  {
    "id": "mcq-mitosome",
    "type": "meaning-mcq",
    "wordIds": [
      "mitosome"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mitosome",
    "options": [
      "线粒体",
      "线状体；膜包线状细胞器",
      "有丝分裂",
      "（中世纪）萨米特织锦，六线丝绒（织入金银线的厚重丝织物）。"
    ],
    "optionWordIds": [
      "mitochondrion",
      "mitosome",
      "mitosis",
      "samite"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-mitosome",
    "type": "spell",
    "wordIds": [
      "mitosome"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "线状体；膜包线状细胞器",
    "rootHint": "mit-thread = 丝线·经纬",
    "accepted": [
      "mitosome"
    ]
  },
  {
    "id": "cloze-mit-thread-mitosome",
    "type": "cloze",
    "wordIds": [
      "mitosome"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The parasite’s membrane-bound ______ contains a filamentous internal structure.",
    "requiredPos": "n",
    "correctWordId": "mitosome",
    "options": [
      "orthographic",
      "mitochondrial",
      "mitosome",
      "intermittent"
    ]
  },
  {
    "id": "mcq-samite",
    "type": "meaning-mcq",
    "wordIds": [
      "samite"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "samite",
    "options": [
      "（中世纪）萨米特织锦，六线丝绒（织入金银线的厚重丝织物）。",
      "线粒体",
      "线粒体的",
      "有丝分裂"
    ],
    "optionWordIds": [
      "samite",
      "mitochondrion",
      "mitochondrial",
      "mitosis"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-samite",
    "type": "spell",
    "wordIds": [
      "samite"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（中世纪）萨米特织锦，六线丝绒（织入金银线的厚重丝织物）。",
    "rootHint": "mit-thread = 丝线·经纬",
    "accepted": [
      "samite"
    ]
  },
  {
    "id": "cloze-mit-thread-samite",
    "type": "cloze",
    "wordIds": [
      "samite"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For the queen’s wedding procession, the tailor unrolled a bolt of rich red ______ embroidered with threads of gold.",
    "requiredPos": "n",
    "correctWordId": "samite",
    "options": [
      "samite",
      "cognizant",
      "mitochondrial",
      "verdant"
    ]
  },
  {
    "id": "mcq-mitochondrial",
    "type": "meaning-mcq",
    "wordIds": [
      "mitochondrial"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mitochondrial",
    "options": [
      "线粒体",
      "有丝分裂",
      "线粒体的",
      "线状体；膜包线状细胞器"
    ],
    "optionWordIds": [
      "mitochondrion",
      "mitosis",
      "mitochondrial",
      "mitosome"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-mitochondrial",
    "type": "spell",
    "wordIds": [
      "mitochondrial"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "线粒体的",
    "rootHint": "mit-thread = 丝线·经纬",
    "accepted": [
      "mitochondrial"
    ]
  },
  {
    "id": "cloze-mit-thread-mitochondrial",
    "type": "cloze",
    "wordIds": [
      "mitochondrial"
    ],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "______ DNA has a small number of genes, but mutations in it can cause severe muscle weakness.",
    "requiredPos": "adj",
    "correctWordId": "mitochondrial",
    "options": [
      "mitosome",
      "mitochondrial",
      "samite",
      "mitosis"
    ]
  },
  {
    "id": "mm-mit-thread",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "mit-thread"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit-thread' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mit-thread",
    "options": [
      "心魂·精神",
      "丝线·经纬",
      "丈夫·勇士",
      "标志·征象"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-converse",
    "type": "meaning-mcq",
    "wordIds": [
      "converse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "converse",
    "options": [
      "交谈，谈话",
      "逆转，推翻",
      "不利的，有害的",
      "多才多艺的；多用途的"
    ],
    "optionWordIds": [
      "converse",
      "reverse",
      "adverse",
      "versatile"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-converse",
    "type": "spell",
    "wordIds": [
      "converse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "交谈，谈话",
    "rootHint": "vers = 转动",
    "accepted": [
      "converse"
    ]
  },
  {
    "id": "cloze-vers-converse",
    "type": "cloze",
    "wordIds": [
      "converse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After dinner, the delegates continued to ______ quietly on the terrace.",
    "requiredPos": "v",
    "correctWordId": "converse",
    "options": [
      "controversy",
      "converse",
      "adverse",
      "versatile"
    ]
  },
  {
    "id": "mcq-adverse",
    "type": "meaning-mcq",
    "wordIds": [
      "adverse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "adverse",
    "options": [
      "多才多艺的；多用途的",
      "不利的，有害的",
      "交谈，谈话",
      "逆转，推翻"
    ],
    "optionWordIds": [
      "versatile",
      "adverse",
      "converse",
      "reverse"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-adverse",
    "type": "spell",
    "wordIds": [
      "adverse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "不利的，有害的",
    "rootHint": "vers = 转动",
    "accepted": [
      "adverse"
    ]
  },
  {
    "id": "cloze-vers-adverse",
    "type": "cloze",
    "wordIds": [
      "adverse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The trial was paused because the medication produced an ______ reaction in several patients.",
    "requiredPos": "adj",
    "correctWordId": "adverse",
    "options": [
      "reverse",
      "adverse",
      "controversy",
      "converse"
    ]
  },
  {
    "id": "mcq-controversy",
    "type": "meaning-mcq",
    "wordIds": [
      "controversy"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "controversy",
    "options": [
      "交谈，谈话",
      "不利的，有害的",
      "逆转，推翻",
      "争议，争论"
    ],
    "optionWordIds": [
      "converse",
      "adverse",
      "reverse",
      "controversy"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-controversy",
    "type": "spell",
    "wordIds": [
      "controversy"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "争议，争论",
    "rootHint": "vers = 转动",
    "accepted": [
      "controversy"
    ]
  },
  {
    "id": "cloze-vers-controversy",
    "type": "cloze",
    "wordIds": [
      "controversy"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ over who should control the archive delayed the museum’s opening for months.",
    "requiredPos": "n",
    "correctWordId": "controversy",
    "options": [
      "controversy",
      "reverse",
      "converse",
      "versatile"
    ]
  },
  {
    "id": "mcq-reverse",
    "type": "meaning-mcq",
    "wordIds": [
      "reverse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "reverse",
    "options": [
      "争议，争论",
      "交谈，谈话",
      "多才多艺的；多用途的",
      "逆转，推翻"
    ],
    "optionWordIds": [
      "controversy",
      "converse",
      "versatile",
      "reverse"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-reverse",
    "type": "spell",
    "wordIds": [
      "reverse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "逆转，推翻",
    "rootHint": "vers = 转动",
    "accepted": [
      "reverse"
    ]
  },
  {
    "id": "cloze-vers-reverse",
    "type": "cloze",
    "wordIds": [
      "reverse"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Unless the council acts quickly, it will be difficult to ______ the decline in local bus services.",
    "requiredPos": "v",
    "correctWordId": "reverse",
    "options": [
      "versatile",
      "controversy",
      "reverse",
      "adverse"
    ]
  },
  {
    "id": "mcq-versatile",
    "type": "meaning-mcq",
    "wordIds": [
      "versatile"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "versatile",
    "options": [
      "逆转，推翻",
      "不利的，有害的",
      "多才多艺的；多用途的",
      "交谈，谈话"
    ],
    "optionWordIds": [
      "reverse",
      "adverse",
      "versatile",
      "converse"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-versatile",
    "type": "spell",
    "wordIds": [
      "versatile"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多才多艺的；多用途的",
    "rootHint": "vers = 转动",
    "accepted": [
      "versatile"
    ]
  },
  {
    "id": "cloze-vers-versatile",
    "type": "cloze",
    "wordIds": [
      "versatile"
    ],
    "rootIds": [
      "vers"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A ______ performer, she can switch from dance to straight acting without losing the audience.",
    "requiredPos": "adj",
    "correctWordId": "versatile",
    "options": [
      "reverse",
      "controversy",
      "converse",
      "versatile"
    ]
  },
  {
    "id": "mm-vers",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "vers"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vers' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "vers",
    "options": [
      "搬运",
      "石头·宝石",
      "七·七重",
      "转动"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-corrupt",
    "type": "meaning-mcq",
    "wordIds": [
      "corrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "corrupt",
    "options": [
      "打断，中断",
      "腐蚀，使道德败坏",
      "突然的；唐突的",
      "破裂；决裂"
    ],
    "optionWordIds": [
      "interrupt",
      "corrupt",
      "abrupt",
      "rupture"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-corrupt",
    "type": "spell",
    "wordIds": [
      "corrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "腐蚀，使道德败坏",
    "rootHint": "rupt = 破裂",
    "accepted": [
      "corrupt"
    ]
  },
  {
    "id": "cloze-rupt-corrupt",
    "type": "cloze",
    "wordIds": [
      "corrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The audit found that a middle manager had tried to ______ several suppliers into filing false invoices.",
    "requiredPos": "v",
    "correctWordId": "corrupt",
    "options": [
      "corrupt",
      "proficient",
      "rupture",
      "abrupt"
    ]
  },
  {
    "id": "mcq-interrupt",
    "type": "meaning-mcq",
    "wordIds": [
      "interrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "interrupt",
    "options": [
      "腐蚀，使道德败坏",
      "打断，中断",
      "扰乱，使中断",
      "破裂；决裂"
    ],
    "optionWordIds": [
      "corrupt",
      "interrupt",
      "disrupt",
      "rupture"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-interrupt",
    "type": "spell",
    "wordIds": [
      "interrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "打断，中断",
    "rootHint": "rupt = 破裂",
    "accepted": [
      "interrupt"
    ]
  },
  {
    "id": "cloze-rupt-interrupt",
    "type": "cloze",
    "wordIds": [
      "interrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The host raised a hand so that no one would ______ the guest while she was answering.",
    "requiredPos": "v",
    "correctWordId": "interrupt",
    "options": [
      "anomie",
      "rupture",
      "abrupt",
      "interrupt"
    ]
  },
  {
    "id": "mcq-abrupt",
    "type": "meaning-mcq",
    "wordIds": [
      "abrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "abrupt",
    "options": [
      "腐蚀，使道德败坏",
      "突然的；唐突的",
      "打断，中断",
      "扰乱，使中断"
    ],
    "optionWordIds": [
      "corrupt",
      "abrupt",
      "interrupt",
      "disrupt"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-abrupt",
    "type": "spell",
    "wordIds": [
      "abrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "突然的；唐突的",
    "rootHint": "rupt = 破裂",
    "accepted": [
      "abrupt"
    ]
  },
  {
    "id": "cloze-rupt-abrupt",
    "type": "cloze",
    "wordIds": [
      "abrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The decision to close the plant came after an ______ fall in orders from overseas buyers.",
    "requiredPos": "adj",
    "correctWordId": "abrupt",
    "options": [
      "abrupt",
      "corrupt",
      "interrupt",
      "disrupt"
    ]
  },
  {
    "id": "mcq-disrupt",
    "type": "meaning-mcq",
    "wordIds": [
      "disrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "disrupt",
    "options": [
      "腐蚀，使道德败坏",
      "打断，中断",
      "扰乱，使中断",
      "破裂；决裂"
    ],
    "optionWordIds": [
      "corrupt",
      "interrupt",
      "disrupt",
      "rupture"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-disrupt",
    "type": "spell",
    "wordIds": [
      "disrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "扰乱，使中断",
    "rootHint": "rupt = 破裂",
    "accepted": [
      "disrupt"
    ]
  },
  {
    "id": "cloze-rupt-disrupt",
    "type": "cloze",
    "wordIds": [
      "disrupt"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A cyberattack can ______ hospital records and leave staff unable to admit new patients.",
    "requiredPos": "v",
    "correctWordId": "disrupt",
    "options": [
      "disrupt",
      "abrupt",
      "legislator",
      "rupture"
    ]
  },
  {
    "id": "mcq-rupture",
    "type": "meaning-mcq",
    "wordIds": [
      "rupture"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "rupture",
    "options": [
      "破裂；决裂",
      "突然的；唐突的",
      "打断，中断",
      "腐蚀，使道德败坏"
    ],
    "optionWordIds": [
      "rupture",
      "abrupt",
      "interrupt",
      "corrupt"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-rupture",
    "type": "spell",
    "wordIds": [
      "rupture"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "破裂；决裂",
    "rootHint": "rupt = 破裂",
    "accepted": [
      "rupture"
    ]
  },
  {
    "id": "cloze-rupt-rupture",
    "type": "cloze",
    "wordIds": [
      "rupture"
    ],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After years of quiet tension, the partnership ended in a public ______.",
    "requiredPos": "n",
    "correctWordId": "rupture",
    "options": [
      "disrupt",
      "rupture",
      "corrupt",
      "abrupt"
    ]
  },
  {
    "id": "mm-rupt",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "rupt"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rupt' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "rupt",
    "options": [
      "尖锐·敏锐",
      "破裂",
      "通报·宣告",
      "扶起·竖立"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-formal",
    "type": "meaning-mcq",
    "wordIds": [
      "formal"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "formal",
    "options": [
      "形成；编队",
      "公式；配方",
      "遵守；符合",
      "正式的；形式上的"
    ],
    "optionWordIds": [
      "formation",
      "formula",
      "conform",
      "formal"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-formal",
    "type": "spell",
    "wordIds": [
      "formal"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "正式的；形式上的",
    "rootHint": "form = 形状",
    "accepted": [
      "formal"
    ]
  },
  {
    "id": "cloze-form-formal",
    "type": "cloze",
    "wordIds": [
      "formal"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The scholarship requires a ______ application with two references and a detailed budget.",
    "requiredPos": "adj",
    "correctWordId": "formal",
    "options": [
      "formation",
      "formulate",
      "formal",
      "formula"
    ]
  },
  {
    "id": "mcq-formation",
    "type": "meaning-mcq",
    "wordIds": [
      "formation"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "formation",
    "options": [
      "制定；系统阐述",
      "正式的；形式上的",
      "形成；编队",
      "遵守；符合"
    ],
    "optionWordIds": [
      "formulate",
      "formal",
      "formation",
      "conform"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-formation",
    "type": "spell",
    "wordIds": [
      "formation"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "形成；编队",
    "rootHint": "form = 形状",
    "accepted": [
      "formation"
    ]
  },
  {
    "id": "cloze-form-formation",
    "type": "cloze",
    "wordIds": [
      "formation"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Geologists dated the cliff to the ______ of coral reefs in the ancient sea.",
    "requiredPos": "n",
    "correctWordId": "formation",
    "options": [
      "formal",
      "formulate",
      "formation",
      "conform"
    ]
  },
  {
    "id": "mcq-formula",
    "type": "meaning-mcq",
    "wordIds": [
      "formula"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "formula",
    "options": [
      "遵守；符合",
      "公式；配方",
      "形成；编队",
      "制定；系统阐述"
    ],
    "optionWordIds": [
      "conform",
      "formula",
      "formation",
      "formulate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-formula",
    "type": "spell",
    "wordIds": [
      "formula"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "公式；配方",
    "rootHint": "form = 形状",
    "accepted": [
      "formula"
    ]
  },
  {
    "id": "cloze-form-formula",
    "type": "cloze",
    "wordIds": [
      "formula"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before calculating the dose, the nurse checked the chemical ______ on the label.",
    "requiredPos": "n",
    "correctWordId": "formula",
    "options": [
      "formula",
      "conform",
      "formal",
      "formulate"
    ]
  },
  {
    "id": "mcq-formulate",
    "type": "meaning-mcq",
    "wordIds": [
      "formulate"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "formulate",
    "options": [
      "形成；编队",
      "正式的；形式上的",
      "制定；系统阐述",
      "公式；配方"
    ],
    "optionWordIds": [
      "formation",
      "formal",
      "formulate",
      "formula"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-formulate",
    "type": "spell",
    "wordIds": [
      "formulate"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "制定；系统阐述",
    "rootHint": "form = 形状",
    "accepted": [
      "formulate"
    ]
  },
  {
    "id": "cloze-form-formulate",
    "type": "cloze",
    "wordIds": [
      "formulate"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new director needs time to ______ a response before speaking to the press.",
    "requiredPos": "v",
    "correctWordId": "formulate",
    "options": [
      "formula",
      "formal",
      "formation",
      "formulate"
    ]
  },
  {
    "id": "mcq-conform",
    "type": "meaning-mcq",
    "wordIds": [
      "conform"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "conform",
    "options": [
      "形成；编队",
      "公式；配方",
      "遵守；符合",
      "制定；系统阐述"
    ],
    "optionWordIds": [
      "formation",
      "formula",
      "conform",
      "formulate"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-conform",
    "type": "spell",
    "wordIds": [
      "conform"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "遵守；符合",
    "rootHint": "form = 形状",
    "accepted": [
      "conform"
    ]
  },
  {
    "id": "cloze-form-conform",
    "type": "cloze",
    "wordIds": [
      "conform"
    ],
    "rootIds": [
      "form"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Any design that does not ______ with the accessibility code will be sent back for revision.",
    "requiredPos": "v",
    "correctWordId": "conform",
    "options": [
      "formula",
      "formation",
      "conform",
      "formal"
    ]
  },
  {
    "id": "mm-form",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "form"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'form' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "form",
    "options": [
      "生长·壮大",
      "形状",
      "中心·圆心",
      "畜群·聚集"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-express",
    "type": "meaning-mcq",
    "wordIds": [
      "express"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "express",
    "options": [
      "压迫；使烦恼",
      "表达；快速送出",
      "令人印象深刻的",
      "印象；感想"
    ],
    "optionWordIds": [
      "oppress",
      "express",
      "impressive",
      "impression"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-express",
    "type": "spell",
    "wordIds": [
      "express"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "表达；快速送出",
    "rootHint": "press = 按压",
    "accepted": [
      "express"
    ]
  },
  {
    "id": "cloze-press-express",
    "type": "cloze",
    "wordIds": [
      "express"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The workshop gave the children a safe way to ______ their worries through drawing.",
    "requiredPos": "v",
    "correctWordId": "express",
    "options": [
      "permanence",
      "express",
      "impressive",
      "impression"
    ]
  },
  {
    "id": "mcq-impression",
    "type": "meaning-mcq",
    "wordIds": [
      "impression"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "impression",
    "options": [
      "印象；感想",
      "压迫；使烦恼",
      "令人印象深刻的",
      "表达；快速送出"
    ],
    "optionWordIds": [
      "impression",
      "oppress",
      "impressive",
      "express"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-impression",
    "type": "spell",
    "wordIds": [
      "impression"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "印象；感想",
    "rootHint": "press = 按压",
    "accepted": [
      "impression"
    ]
  },
  {
    "id": "cloze-press-impression",
    "type": "cloze",
    "wordIds": [
      "impression"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her ______ was that the interview had gone badly, but the email two days later proved otherwise.",
    "requiredPos": "n",
    "correctWordId": "impression",
    "options": [
      "impressive",
      "oppress",
      "impression",
      "express"
    ]
  },
  {
    "id": "mcq-impressive",
    "type": "meaning-mcq",
    "wordIds": [
      "impressive"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "impressive",
    "options": [
      "表达；快速送出",
      "印象；感想",
      "压制；抑制",
      "令人印象深刻的"
    ],
    "optionWordIds": [
      "express",
      "impression",
      "suppress",
      "impressive"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-impressive",
    "type": "spell",
    "wordIds": [
      "impressive"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "令人印象深刻的",
    "rootHint": "press = 按压",
    "accepted": [
      "impressive"
    ]
  },
  {
    "id": "cloze-press-impressive",
    "type": "cloze",
    "wordIds": [
      "impressive"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The volunteers achieved an ______ reduction in food waste during their first month.",
    "requiredPos": "adj",
    "correctWordId": "impressive",
    "options": [
      "impressive",
      "express",
      "impression",
      "suppress"
    ]
  },
  {
    "id": "mcq-suppress",
    "type": "meaning-mcq",
    "wordIds": [
      "suppress"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "suppress",
    "options": [
      "压制；抑制",
      "印象；感想",
      "压迫；使烦恼",
      "表达；快速送出"
    ],
    "optionWordIds": [
      "suppress",
      "impression",
      "oppress",
      "express"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-suppress",
    "type": "spell",
    "wordIds": [
      "suppress"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "压制；抑制",
    "rootHint": "press = 按压",
    "accepted": [
      "suppress"
    ]
  },
  {
    "id": "cloze-press-suppress",
    "type": "cloze",
    "wordIds": [
      "suppress"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Doctors advised him not to ______ the urge to cough while the infection was clearing.",
    "requiredPos": "v",
    "correctWordId": "suppress",
    "options": [
      "impressive",
      "viral",
      "impression",
      "suppress"
    ]
  },
  {
    "id": "mcq-oppress",
    "type": "meaning-mcq",
    "wordIds": [
      "oppress"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oppress",
    "options": [
      "压制；抑制",
      "压迫；使烦恼",
      "令人印象深刻的",
      "印象；感想"
    ],
    "optionWordIds": [
      "suppress",
      "oppress",
      "impressive",
      "impression"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-oppress",
    "type": "spell",
    "wordIds": [
      "oppress"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "压迫；使烦恼",
    "rootHint": "press = 按压",
    "accepted": [
      "oppress"
    ]
  },
  {
    "id": "cloze-press-oppress",
    "type": "cloze",
    "wordIds": [
      "oppress"
    ],
    "rootIds": [
      "press"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The documentary showed how tariffs could ______ small farms that already operate on thin margins.",
    "requiredPos": "v",
    "correctWordId": "oppress",
    "options": [
      "impressive",
      "impression",
      "opera",
      "oppress"
    ]
  },
  {
    "id": "mm-press",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "press"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'press' group-08"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "press",
    "options": [
      "按压",
      "抓取·握住",
      "言说·理性",
      "相似·相像"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-mit-thread-mitosis",
    "translation": "在显微镜下，深色染色体在有丝分裂开始前排成一条明显的线。",
    "explanation": "空位位于 before 从句的主语位置，且前面出现 chromosomes 与 distinct line，句法和语境都指向一种细胞分裂过程。mito-(丝线) + -osis(过程)：染色体先排成线状再分裂，正合 μίτος「丝线」的意象，因此选 mitosis；它也不是发送义的 mit-。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-thread-mitochondrion",
    "translation": "线粒体为肌肉细胞短跑时提供大部分 ATP。",
    "explanation": "空位是主语，后接 supplies most of the ATP，锁定“产生能量的细胞器”；肌肉冲刺这一高耗能场景进一步收窄答案。mito-(线) + -chondrion(小颗粒) 构成线粒体，故选 mitochondrion；同为名词的 samite 指中世纪六线织锦，与“产生 ATP 的细胞器”无关；形容词 mitochondrial 也不能作本句主语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-thread-mitosome",
    "translation": "这种寄生虫的膜包线状体含有线状内部结构。",
    "explanation": "空位是主语，后接 contains a filamentous internal structure，前面 membrane-bound 与 parasite 提示要填一种寄生真核生物的细胞器；microsporidia 等厌氧寄生生物中，mitosome 正是这种膜包线状小体。mitos-(丝线) + -some(体) 直接对应“线状体”，且名词性与线状结构线索同时锁定唯一答案；它不是有丝分裂孢子 mitospore，也不表示 mittere 发送。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-thread-samite",
    "translation": "为女王的婚礼巡游，裁缝展开了一匹绣着金线的深红色萨米特织锦。",
    "explanation": "空位跟在 a bolt of 之后，bolt of ____ 意为“一匹……布料”，后面的 embroidered with threads of gold 又要求填一种可刺绣的织物，句法锁定单数织物名词。词源上 samite 经中古英语 samite ← 古法语 samit ← 中世纪拉丁 examitum ← 希腊 ἑξάμιτον，即 ἕξ(six 六) + μίτος(thread 线)，字面“六线织物”，中世纪正指织入六股丝线、常夹金银线的厚重丝锦，与“绣金线的布匹”完全吻合。干扰项里 mitosis / mitochondrion / mitosome 虽是名词，却分别指细胞分裂与细胞器，没有一种是布料；mitochondrial 是形容词，不能作 of 的宾语，故唯一解是 samite。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-thread-mitochondrial",
    "translation": "线粒体 DNA 的基因数量很少，但其中的突变可能导致严重的肌无力。",
    "explanation": "空位直接修饰 DNA，需要形容词，后半句 muscle weakness 提供医学语境；mitochondrion + -al(…的) 构成 mitochondrial，故选 mitochondrial DNA。其余候选都是名词，不能像形容词一样直接修饰 DNA；即使把 samite 用作定语（萨米特织锦的），也与“基因数量少、母系遗传”的线索毫不相干。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-vers-converse",
    "translation": "晚饭后，代表们继续在露台上轻声交谈。",
    "explanation": "continue to 之后需要动词，quietly 与 on the terrace 提供“坐下来聊天”的场景，复数主语 delegates 表明动作发生在人与人之间。con-(与对方一起) + vers(转动)：让话语来回转动即交谈，故选 converse；形容词或名词候选无法作 to 后的谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-vers-adverse",
    "translation": "试验暂停，因为这种药物在几名患者身上产生了不良反应。",
    "explanation": "空位修饰 reaction，且 produced an ... reaction 是医学评价的固定语义槽；trial、medication、patients 共同锁定“副作用”语境。ad-(对着) + vers(转)：形势转而对患者不利，即 adverse reaction；形容词词性也排除 converse / reverse 等动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-vers-controversy",
    "translation": "关于谁应掌管档案的争议使博物馆开幕推迟了数月。",
    "explanation": "空位位于 the 与 over 从句之间，需要抽象名词；over who should control the archive 说明分歧焦点，delayed ... for months 强调争议的持续影响。contro-(相反) + vers(转动) + -y(名词) 得 controversy，名词性与语义均唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-vers-reverse",
    "translation": "除非市议会迅速行动，否则很难扭转当地公交服务的下滑。",
    "explanation": "it will be difficult to 后需要动词，宾语 the decline 与 act quickly 表明要“把趋势转回去”。re-(向后) + vers(转动) 正是逆转趋势，故选 reverse；名词 controversy 或形容词 versatile / adverse 均不能填入不定式谓语位置。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-vers-versatile",
    "translation": "她是一位多才多艺的表演者，能从舞蹈自如切换到正剧表演而不失观众。",
    "explanation": "空位在 a 与 performer 之间，必须是形容词；switch from dance to straight acting 展示“多个方向都能转过去”的能力。vers(转动) + -atile(易于…的) 构成 versatile，与 performer 搭配自然；动词 converse / reverse 不可直接修饰名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-rupt-corrupt",
    "translation": "审计发现，一名中层经理试图腐蚀几家供应商，让它们提交虚假发票。",
    "explanation": "try to 后需要动词，宾语 several suppliers 与 false invoices 指向以不正当手段买通他人；middle manager 的权力关系也支持“腐蚀”。cor-(彻底) + rupt(破)：把正直与制度打破，即腐蚀，故选 corrupt；名词或形容词不能作 try to 的谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-rupt-interrupt",
    "translation": "主持人抬手示意，免得有人在嘉宾回答时打断她。",
    "explanation": "would 后需要动词，宾语 the guest 与 while she was answering 构成“从中间插入话语”的典型场景。inter-(在中间) + rupt(破) 即打断，故选 interrupt；rupture 常作名词，且“决裂”与当面插话的语境不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-rupt-abrupt",
    "translation": "海外买家订单骤降后，关闭工厂的决定随之而来。",
    "explanation": "空位修饰名词 fall，an ... fall 表明要形容词描述下降方式；overseas buyers 与 close the plant 说明变化来得快。ab-(脱离) + rupt(破)：过程被硬生生切断，即 abrupt，故选 abrupt；动词 disrupt 不能修饰 fall。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-rupt-disrupt",
    "translation": "网络攻击可能扰乱医院记录，使医护人员无法收治新患者。",
    "explanation": "can 后需要动词，宾语 hospital records 与 leave staff unable to ... 强调对正常流程的破坏性干扰。dis-(分开) + rupt(破) 即打散秩序、使中断，故选 disrupt；名词 rupture 虽可作宾语，却不能直接作 can 后的谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-rupt-rupture",
    "translation": "多年暗中紧张之后，这段合作关系以公开决裂告终。",
    "explanation": "a public 后需要单数名词，partnership 与 years of tension 提示关系破裂；a ... rupture 是正式搭配，既可指物理裂口，也可指关系断裂。rupt(破) + -ure(结果) 构成 rupture，名词性与“决裂”语义唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-form-formal",
    "translation": "这项奖学金需要一份正式申请，附两封推荐信和详细预算。",
    "explanation": "空位修饰 application，a ... application 表明要形容词；two references 与 detailed budget 展示申请的规范格式，要求“按正式样式”提交。form(形状) + -al(…的) 即符合规定形式，故选 formal；名词 formation 或动词 conform 不能直接修饰 application。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-form-formation",
    "translation": "地质学家把这段悬崖的年代定为古代海洋中珊瑚礁的形成时期。",
    "explanation": "空位位于 the 与 of 之间，需要表示过程或结果的名词；dated the cliff 与 ancient sea 指向地质事件的“形成”。form(形状) + -ation(行为/结果) 即 formation，与 of coral reefs 构成自然搭配；形容词 formal 不能填入该名词槽位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-form-formula",
    "translation": "计算剂量前，护士核对了标签上的化学式。",
    "explanation": "空位由 the 与 on the label 限定，必须是可核对的书面名词；nurse、dose、chemical 共同指向药瓶标签上的化学式。form(形状) + -ula(小形式) 即把内容装进固定形式，故选 formula；动词 formulate 不能跟在 the 之后。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-form-formulate",
    "translation": "新任主管需要时间制定回应，然后才向媒体发言。",
    "explanation": "needs time to 后需要动词，宾语 a response 与 before speaking to the press 表明要先把想法整理成清楚的表达。form(形状) + -ulate(使成为…) 即系统阐述、制定，故选 formulate；名词 formula 无法填入不定式谓语位置。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-form-conform",
    "translation": "任何不符合无障碍规范的设计都会被退回修改。",
    "explanation": "does not 后需要动词，with the accessibility code 明确搭配对象是“标准或规范”，sent back for revision 又提示合规性检查。con-(与…一起) + form(形状) 即让设计形状贴合规则，故选 conform；名词或形容词不能作助动词后的谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-press-express",
    "translation": "工作坊给孩子们一种安全的方式，通过画画表达他们的担忧。",
    "explanation": "gave the children a safe way to 后需要动词，宾语 their worries 与 through drawing 表明要把内在情绪向外说出来或画出来。ex-(向外) + press(压) 正是把内容压出去，故选 express；名词 impression 或形容词 impressive 不能作不定式谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-press-impression",
    "translation": "她的印象是面试进行得很糟，但两天后的邮件证明并非如此。",
    "explanation": "空位位于 Her 与 was 之间，需要抽象名词，后接 that 从句说明“印象”的具体内容；gone badly 与 proved otherwise 形成印象与事实的对照。im-(压进) + press(压) + -ion(结果) 即心里留下的压痕，故选 impression。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-press-impressive",
    "translation": "志愿者在第一个月就实现了食物浪费的显著减少。",
    "explanation": "空位修饰 reduction，an ... reduction 表明要形容词；first month 与 volunteers 强调成果超乎预期。im-(压进) + press(压) + -ive(有…性质的) 即能压出强烈痕迹，故选 impressive；名词 impression 不能直接修饰 reduction。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-press-suppress",
    "translation": "医生建议他在感染消退期间不要抑制咳嗽的冲动。",
    "explanation": "not to 后需要动词，宾语 the urge to cough 与 infection was clearing 表明要“把冲动向下压住”。sup-(= sub- 向下) + press(压) 即压制、抑制，故选 suppress；oppress 更常指对人或群体的持续压迫，与身体症状语境不匹配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "questionId": "cloze-press-oppress",
    "translation": "这部纪录片展示了关税如何压迫本已利润微薄的小农场。",
    "explanation": "could 后需要动词，宾语 small farms 与 thin margins 描述持续的经济压力，showed how 又要求说明制度性作用。op-(压向) + press(压) 即把重量压在人身上，故选 oppress；suppress 多指“把某事压下”，不能自然搭配 small farms 作受压对象。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "mit-thread",
    "senses": [
      {
        "sense": "线状结构",
        "gloss": "μίτος 的“线”在细胞图像中变成染色体线与线粒体",
        "hook": "显微镜里先看见线，再看见由线组织起来的细胞部件",
        "words": [
          "mitosis",
          "mitochondrion",
          "mitochondrial"
        ]
      },
      {
        "sense": "线状小体",
        "gloss": "mit- + -some：以丝线命名的膜包线状细胞器",
        "hook": "mitosome 是一间装着线的细胞小体：mitos(线) + some(体)，膜包住的线状结构",
        "words": [
          "mitosome"
        ]
      },
      {
        "sense": "六线织锦",
        "gloss": "ἑξάμιτον：ἕξ(六) + μίτος(线) → 织入六股东方丝线的中世纪厚重丝锦",
        "hook": "samite 的手感：六股东方丝线层层交叠，厚得能立住折痕，抖开时像一匹会流动的金属——“重锦”之名由此而来",
        "words": [
          "samite"
        ]
      }
    ],
    "memoryHook": "μίτος「丝线·经纬」：把 mit- 记成“线”——有丝分裂时染色体排成线，线粒体因线状结构得名，samite 则是 ἕξ(六) + μίτος(线) 织成的六线厚锦；拉丁 mittere「发送」的 mit 只属于 transmit / admit，不进本根。",
    "analogies": [
      "mit-thread 与 mit 是同形异义：前者希腊 μίτος 讲“线”，后者拉丁 mittere 讲“送”；本组全部词都按“线/织物/有丝分裂”讲。",
      "mitochondrion 的“线粒”不是随便命名：mito(线) + chondrion(颗粒小体)，把显微图像直接写进词里。",
      "samite 与四兄弟共享 μίτος 却活在完全不同的世界：samite ← 希腊 ἑξάμιτον = ἕξ(六) + μίτος(线)，词面只剩融合后的 -mit-；一个讲显微镜下的细胞，一个讲中世纪王袍，靠“六股东方丝线”把 μίτος 从实验室牵回织机。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "rootId": "vers",
    "senses": [
      {
        "sense": "转而相反",
        "gloss": "意见或局势转向对立面",
        "hook": "方向盘转到对面：controversy 是意见相向，adverse 是局势与你相向",
        "words": [
          "controversy",
          "adverse"
        ]
      },
      {
        "sense": "转回原向",
        "gloss": "re- + vers：把动作、方向或决定转回去",
        "hook": "倒车、倒序、推翻裁决，都是 re-(回头) + vers(转)",
        "words": [
          "reverse"
        ]
      },
      {
        "sense": "多向转动",
        "gloss": "vers + -atile：在多种角色或用途之间自由转向",
        "hook": "瑞士军刀的每种工具都是一次 vers(转) 向新任务",
        "words": [
          "versatile"
        ]
      },
      {
        "sense": "来回转向",
        "gloss": "con- + vers：话语在两人之间来回转动",
        "hook": "对话像传球，你转给我、我转给你",
        "words": [
          "converse"
        ]
      }
    ],
    "memoryHook": "vertere「转动」：vers 是方向盘——转而相反是 controversy / adverse，转回去是 reverse，转得开是 versatile，转着说话是 converse。",
    "analogies": [
      "controversy 与 adverse 都用“转而朝向对方”：前者是意见相对，后者是环境与你作对；reverse 则把这根转向轴倒回来。",
      "versatile 的“多才多艺”不是泛泛的“什么都会”，而是 vers(转) + -atile(易于)——能在不同任务之间快速转向。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "rootId": "rupt",
    "senses": [
      {
        "sense": "打破正常秩序",
        "gloss": "rupt 描述结构、流程或连续性被破开",
        "hook": "inter- 从中间破是打断，dis- 打散是扰乱，ab- 脱离是突然",
        "words": [
          "interrupt",
          "disrupt",
          "abrupt"
        ]
      },
      {
        "sense": "破口与结果",
        "gloss": "rupt + -ure 把“破”变成可观察的裂口或关系决裂",
        "hook": "管壁有裂口，关系也有裂口；-ure 把动作凝成名词",
        "words": [
          "rupture"
        ]
      },
      {
        "sense": "把正直打破",
        "gloss": "cor-(彻底) + rupt：制度或人的底线出现裂缝",
        "hook": "一笔贿赂先破一条底线，再腐蚀整面墙",
        "words": [
          "corrupt"
        ]
      }
    ],
    "memoryHook": "rumpere「打破」：rupt 是“结构出现裂缝”——话从中间破是 interrupt，秩序被打散是 disrupt，过程脱离原轨是 abrupt，底线被破是 corrupt，裂口本身是 rupture。",
    "analogies": [
      "interrupt 与 disrupt 都能译成“中断”，但路径不同：inter-(中间) 是从连续体内部插入，dis-(分开) 是把整体秩序打散。",
      "corrupt 与 rupture 都可理解为“破”：rupture 是看得见的裂口，corrupt 是制度与道德从裂缝开始被腐蚀。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "rootId": "form",
    "senses": [
      {
        "sense": "获得形状",
        "gloss": "form + -ation：从无定形到有形状的过程或结果",
        "hook": "散落的拼图终于拼成整体，就是 formation",
        "words": [
          "formation"
        ]
      },
      {
        "sense": "固定形式",
        "gloss": "form + -ula：把复杂内容压进一个小而稳定的框架",
        "hook": "公式与配方都是“按固定形状装好”的内容",
        "words": [
          "formula"
        ]
      },
      {
        "sense": "摆出正式形状",
        "gloss": "form + -al：符合外在样式或礼仪要求",
        "hook": "请柬把字距、称呼、纸张都摆对，就是 formal",
        "words": [
          "formal"
        ]
      },
      {
        "sense": "做成形状",
        "gloss": "form + -ulate：把模糊内容整理成清楚形式",
        "hook": "捏橡皮泥：从一团想法捏出政策或句子",
        "words": [
          "formulate"
        ]
      },
      {
        "sense": "贴合既有形状",
        "gloss": "con- + form：让自己的形状与标准一致",
        "hook": "拼图按原图摆齐，conform to the rules",
        "words": [
          "conform"
        ]
      }
    ],
    "memoryHook": "fōrma「形状」：form 是模具——成形是 formation，小框架是 formula，摆对样式是 formal，把想法捏成型是 formulate，贴合标准是 conform。",
    "analogies": [
      "formula 与 formulate 共享“固定形式”：formula 是已经装好的框，formulate 是把内容装进框里的动作。",
      "conform 与 formal 的核心都是 form(形状)：conform 是主动贴合标准，formal 是结果呈现出符合规范的外形。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  },
  {
    "rootId": "press",
    "senses": [
      {
        "sense": "压向外",
        "gloss": "ex- + press：把内容从内部压出去",
        "hook": "像从管子里挤颜料：想法终于找到出口",
        "words": [
          "express"
        ]
      },
      {
        "sense": "压在心里",
        "gloss": "im- + press：在观察者心里留下压痕",
        "hook": "印象是印章压出的痕迹，impressive 是压痕足够深",
        "words": [
          "impression",
          "impressive"
        ]
      },
      {
        "sense": "向下压住",
        "gloss": "sup-(= sub-) + press：不让事物上升或显露",
        "hook": "把锅盖按死，情绪、谣言、咳嗽都从下面压住",
        "words": [
          "suppress"
        ]
      },
      {
        "sense": "持续压向人",
        "gloss": "op-(= ob-) + press：把重量长期施加在群体或个人身上",
        "hook": "权力、贫穷或债务像重物压在肩上",
        "words": [
          "oppress"
        ]
      }
    ],
    "memoryHook": "premere「按压」：press 是手掌与方向——向外压是 express，压进心里是 impression / impressive，向下压是 suppress，压在人身上是 oppress。",
    "analogies": [
      "express 与 suppress 是同一根 press 的相反方向：ex-(向外) 让内容出来，sup-(向下) 让内容被压住；antonym 对照比孤立背词更稳。",
      "impression 与 impressive 都把“印象”看成压痕：impression 是压出的结果，impressive 是压痕足够深、让人难以忽略。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-08.draft.ts（group-08）"
      ]
    }
  }
];
