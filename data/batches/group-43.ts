/**
 * 组批次 group-43（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "centre",
    "surface": "centre",
    "ipa": {
      "uk": "/ˈsɛntəː/",
      "us": "/ˈsɛntɚ/"
    },
    "pos": "n",
    "rootIds": [
      "centr"
    ],
    "cefr": "B1",
    "frequencyRank": 1200,
    "difficulty": 1,
    "gloss": "中心，中央；圆心",
    "decomposition": [
      {
        "form": "centr",
        "lemma": "κέντρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "中心·圆心"
      }
    ],
    "morphemeGloss": "centr-(希腊 κέντρον「圆规/刺棒扎出的那个点」，动词 κεντεῖν「刺、戳」)：圆规一脚固定、另一脚旋转画圆时钉住不动的那个点 → 中心、中央；落到几何上 → 圆心",
    "mnemonic": "广场上孩子用粉笔画大圆，一只脚钉在原地当圆心，另一只脚甩出去画弧——钉住不动的那只脚所在处，就是 centre(中心)",
    "examples": [
      {
        "en": "The café sits at the centre of the old town, where the market has met for centuries.",
        "zh": "那家咖啡馆坐落在老城中心，集市几百年来一直在那里举办。"
      }
    ],
    "collocations": [
      "at the centre of",
      "the town centre",
      "a shopping centre",
      "dead centre"
    ],
    "synonyms": [
      "middle",
      "heart",
      "hub"
    ],
    "antonyms": [
      "edge",
      "periphery",
      "outskirts"
    ],
    "cognates": [
      "central",
      "epicentre",
      "eccentric",
      "concentrate"
    ],
    "irregularities": [
      "root-teaching-required：centre 是 κέντρον「中心·圆心」根 B1 名词入口——κέντρον 本是圆规/刺棒扎出的那个点，centre 就是这个“钉住不动的中心点”，学生由此抓住 centr- = 中心，再进 central(中心的)、epicentre(震中)、eccentric(跑出中心)、concentrate(聚回中心) 都有同一意象。",
      "英式拼写：centre（美式 center）——台账 surface 逐字为 centre，例句与搭配一律用英式拼写；epicentre 与 centre 同根同家，同取 -re 结尾。",
      "词源引文：cache 原文 centre < 中古英语 center/centre < 古法语 centre < 拉丁 centrum < 希腊 κέντρον < κεντεῖν「to prick, goad」——κέντρον 本是扎出来的那个点，「中心」是几何化引申。",
      "形近排除：与拉丁 centum「百」(percent/century) 异源同形，不互列 cognates。",
      "词频注记：frequencyRank 1200 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centre'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|center}}, {{m|enm|centre}}, from {{der|en|frm|centre}}, from {{der|en|la|centrum}}, from {{der|en|grc|κέντρον|}}, from {{m|grc|κεντεῖν||to prick, goad}}. {{doublet|en|centrum}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/centre",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "central",
    "surface": "central",
    "ipa": {
      "uk": "/ˈsɛntɹ(ə)l/",
      "us": "/ˈsɪntɹ(ə)l/"
    },
    "pos": "adj",
    "rootIds": [
      "centr"
    ],
    "cefr": "B1",
    "frequencyRank": 900,
    "difficulty": 1,
    "gloss": "中心的，中央的；主要的",
    "decomposition": [
      {
        "form": "centr",
        "lemma": "κέντρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "中心·圆心"
      },
      {
        "form": "al",
        "lemma": "-ālis（属于…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于中心的"
      }
    ],
    "morphemeGloss": "centr-(中心) + -al(拉丁 -ālis「属于…的」)：属于中心的 → 中心的、中央的；处于枢纽位置、统领全局的 → 主要的",
    "mnemonic": "酒店前台递给你一张楼层图，用红笔圈出电梯口说“设施都在这一层”——那个统领全楼的位置标着 central(中心的)",
    "examples": [
      {
        "en": "The new hospital occupies a central site beside the river, reachable from every district.",
        "zh": "新医院坐落在河边的中心地段，从各个城区都能方便到达。"
      }
    ],
    "collocations": [
      "a central location",
      "central heating",
      "the central idea",
      "play a central role"
    ],
    "synonyms": [
      "key",
      "principal",
      "main",
      "focal"
    ],
    "antonyms": [
      "peripheral",
      "marginal",
      "outlying"
    ],
    "cognates": [
      "centre",
      "epicentre",
      "eccentric",
      "concentrate"
    ],
    "irregularities": [
      "root-teaching-required：central 是 κέντρον「中心·圆心」根 B1 形容词入口——centr(中心) + -al(…的)，把“中心的、主要的”还原成“属于中心的”，从 centre(中心) 加一个形容词尾就得到 central，是本根最省力的派生示范。",
      "Claude 补词：centr 机械池未收录 central，台账 origin=claude-fallback，依冻结 κέντρον 补入（英语读音 + 词源审计 PASS）。",
      "词源引文：cache 原文 bor+ la centrālis「belonging to the centre」，root *ḱent-，from centrum < κέντρον；表面分析 surf centre + -al。",
      "术语边界：central 既指地理居中(a central location)，也指地位要紧(the central idea)——两义共享“枢纽”意象；central heating 是英式“集中供暖”。",
      "词频注记：frequencyRank 900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'central'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:centrālis|tree=1}}\n{{root|en|ine-pro|*ḱent-}}\n{{bor+|en|la|centrālis}}, from {{m|la|centrum|t=centre}}, from {{der|en|grc|κέντρον}}; {{surf|en|centre|-al|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/central",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "epicentre",
    "surface": "epicentre",
    "ipa": {
      "uk": "/ˈɛpɪˌsɛntə/",
      "us": "/ˈɛpɪˌsɛntɚ/"
    },
    "pos": "n",
    "rootIds": [
      "centr"
    ],
    "cefr": "B2",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "震中；（灾难、事件的）中心",
    "decomposition": [
      {
        "form": "epi",
        "lemma": "ἐπί（在…之上、正对着）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "压在正上方"
      },
      {
        "form": "centr",
        "lemma": "κέντρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "中心·圆心"
      }
    ],
    "morphemeGloss": "epi-(希腊 ἐπί「在…之上、正对着」) + centr-(中心)：压在正上方的中心 → 地震时震源正上方地表的那个点 → 震中；引申为灾难或事件的中心",
    "mnemonic": "地震新闻的地图上那颗红五星标在震中位置，记者说“救援最吃紧的地方就在它的正上方”——epi(正上方) + centr(中心) 拼出 epicentre",
    "examples": [
      {
        "en": "Relief agencies established their base near the epicentre, where roads had buckled and bridges had fallen.",
        "zh": "救援机构把基地设在震中附近，那里的道路拱起、桥梁坍塌。"
      }
    ],
    "collocations": [
      "the epicentre of the earthquake",
      "the epicentre of the outbreak",
      "near the epicentre"
    ],
    "synonyms": [
      "focus",
      "crisis point"
    ],
    "cognates": [
      "centre",
      "central",
      "eccentric",
      "concentrate"
    ],
    "irregularities": [
      "root-teaching-required：epicentre 是 κέντρον「中心·圆心」根 B2 名词入口——epi(在…正上方) + centre(中心) = 震源正上方地表的中心点，与 centre 同根同家，学生由此看到 centr- 前面还能加希腊前缀造出更精确的“中心”。",
      "同根同家：epicentre = epi + centre，与 centre 同出希腊 κέντρον；英式拼写 -re 与台账、centre 一致。",
      "词源引文：cache 原文 prefix epi「over, on top」+ centre，来自希腊 ἐπί + κέντρον；「活动中心（尤指灾难）」义 1908 年由地震义泛化而来。",
      "语义易混：epicentre 是“震源正上方地表的点”(epi 在上)，地震学的 focus/hypocentre 才是地下震源本身——日常新闻的“震中”用 epicentre。",
      "词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'epicentre'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{prefix|en|epi|t1=over, on top|centre}}, from {{der|en|grc|ἐπί||on}} + {{m|grc|κέντρον||centre}}.\n\nSense of “center of an activity (particularly a disaster)” (1908) by generalization from earthquakes, possibly influenced by {{m|en|epidemic}}.<ref name=\"politico\">{{cite-web |title=Is ‘Epicenter’ the Wrong Word for New York? |url=https://www.politico.com/news/magazine/2020/03/28/coronavirus-united-states-epicenter-new-york-152716 |work=Politico |first=Ben |last=Zimmer |date=2020-03-28|archiveurl=https://web.archive.org/web/20240914140940/https://www.politico.com/news/magazine/2020/03/28/coronavirus-united-states-epicenter-new-york-152716|archivedate=14 September 2024}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/epicentre",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "eccentric",
    "surface": "eccentric",
    "ipa": {
      "uk": "/ɪkˈsɛntɹɪk/",
      "us": "/ɛkˈsɛntɹɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "centr"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "古怪的，反常的；偏心的",
    "decomposition": [
      {
        "form": "ec",
        "lemma": "ἐκ（出、离）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "离开、跑出"
      },
      {
        "form": "centr",
        "lemma": "κέντρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "中心·圆心"
      }
    ],
    "morphemeGloss": "ec-(希腊 ἐκ「出、离」，在 c/k 前写作 ec-) + centr-(中心)：跑出圆心的 → 轨道圆心不在地球上的（天文学偏心）→ 行为脱离常轨的 → 古怪的、反常的",
    "mnemonic": "办公室里那位同事每天戴不同的假发出现在工位，老板评价“人挺好，就是有点 eccentric”——他的行为总是跑出圆心那圈常轨",
    "examples": [
      {
        "en": "The eccentric inventor sleeps in a cupboard and communicates with staff only by handwritten notes.",
        "zh": "那位古怪的发明家睡在橱柜里，只用手写便条和员工沟通。"
      }
    ],
    "collocations": [
      "an eccentric character",
      "eccentric behaviour",
      "eccentric habits"
    ],
    "synonyms": [
      "odd",
      "quirky",
      "unconventional",
      "bizarre"
    ],
    "antonyms": [
      "conventional",
      "normal",
      "mainstream"
    ],
    "cognates": [
      "centre",
      "central",
      "epicentre",
      "concentrate"
    ],
    "irregularities": [
      "root-teaching-required：eccentric 是 κέντρον「中心·圆心」根 B2 形容词入口——ec(出、离) + centr(中心) = 跑出中心的，天文学本义“偏心的轨道”直接引申出日常义“古怪的（脱轨行为）”，一个词把“离心”讲透。",
      "词源引文：cache 原文 Greek ἔκκεντρος「not having the earth as the center of an orbit」，from ἐκ「out」 + κέντρον「point」；经中古拉丁 eccentricus → 古法语 excentrique → 英语。",
      "义项分层：天文学/几何本义“偏心的”与日常义“古怪的”同源——古怪就是“跑出中心那圈常轨”；本组例句取日常义，专业义留在词源与 morphemeGloss。",
      "词性说明：台账 pos=adj，本词也有名词用法(eccentrics 怪人)，本组取形容词义。",
      "词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'eccentric'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|frm:excentrique<ety:der<la-med:eccentricus<ety:der<grc:ἔκκεντρος>>>>|tree=1}}\nFrom {{bor|en|frm|excentrique}}, from {{der|en|la-med|eccentricus}}, from {{der|en|grc|ἔκκεντρος||not having the earth as the center of an orbit}}, from {{m|grc|ἐκ||out}} + {{m|grc|κέντρον||point}}. Equivalent to {{af|en|ex-|-centric}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/eccentric",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "concentrate",
    "surface": "concentrate",
    "ipa": {
      "uk": "/ˈkɒn.sən.tɹeɪt/",
      "us": "/ˈkɑn.sən.tɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "centr"
    ],
    "cefr": "B2",
    "frequencyRank": 4500,
    "difficulty": 2,
    "gloss": "集中（注意力、力量）；浓缩",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-（= cum，一起、共同）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "聚到一起"
      },
      {
        "form": "centr",
        "lemma": "κέντρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "中心·圆心"
      },
      {
        "form": "ate",
        "lemma": "-āre（动词化尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使…化"
      }
    ],
    "morphemeGloss": "con-(拉丁 con-「一起、共同」) + centr-(中心) + -ate(-āre 使…化)：使许多东西聚到同一个中心 → 集中（注意力、兵力）；使溶质聚到一处 → 浓缩",
    "mnemonic": "考前图书馆里所有人把手机反扣、只盯一页笔记——把散在各处的注意力拽回同一个中心，就是 concentrate",
    "examples": [
      {
        "en": "Please concentrate on the final clause of the contract before you sign it.",
        "zh": "签合同前，请把注意力集中在最后一条条款上。"
      }
    ],
    "collocations": [
      "concentrate on",
      "concentrate one's efforts",
      "concentrated juice"
    ],
    "synonyms": [
      "focus",
      "center",
      "unify"
    ],
    "antonyms": [
      "distract",
      "scatter",
      "disperse"
    ],
    "cognates": [
      "centre",
      "central",
      "epicentre",
      "eccentric"
    ],
    "irregularities": [
      "root-teaching-required：concentrate 是 κέντρον「中心·圆心」根 B2 动词入口——con(一起) + centr(中心) + -ate(使…化)，把“集中注意力”与“浓缩溶液”统一成同一个动作“把分散之物拉回一个中心”，学生由此看到 centr- 不只拼名词，还能拼出核心动词。",
      "Claude 补词：centr 机械池未收录 concentrate，台账 origin=claude-fallback，依 con- + centrum + -āre 补入（英语读音 + 词源审计 PASS）。",
      "词源引文：cache 原文 concentre/concentrare/concentrō，表层分析 surf con- + center + -ate（centr- 出现在合成词中，与拉丁中世纪 concentrō 对齐）。",
      "双义同构：「集中注意力」与「浓缩溶液」是同一动作——都把分散的东西拉回一个中心点，故同一词兼两义。",
      "词频注记：frequencyRank 4500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'concentrate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n(early 17th century) From a [[Romance language]], see {{cog|fr|concentrer}}, {{cog|it|concentrare|concentràre}}, {{cog|es|concentrar}}; alternatively from {{bor|en|la-med|-}}/{{der|en|la-new|concentrō}} + {{af|en|-ate|id1=verb|pos1=verb-forming suffix}}. Compare also earlier {{doublet|en|concentre|notext=1}} and {{cog|de|konzentrieren}}. {{surf|en|con-|center|-ate|pos2=centr- in compounds|id3=verb|pos3=verb-forming suffix}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈkɒn.sən.tɹeɪt/|a=UK}}\n** {{audio|en|LL-Q1860 (eng)-Vealhurl-concentrate.wav|a=Southern England}}\n* {{IPA|en|/ˈkɑn.sən.tɹeɪt/|a=US,Atlantic Canada}}\n* {{IPA|en|/ˈkɒn.sən.tɹeɪt/|a=CA,Boston,Maine}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|ergative}} To bring to, or direct toward, a common [[center]]; to [[unite]] more closely; to gather into one body, mass, or force.\n#: ''to '''concentrate''' rays of light into a focus''\n#: ''to '''concentrate''' the attention''\n# To [[increase]] the [[strength]] and diminish the bulk of, as of a liquid or an ore; to intensify, by getting rid of useless material; to [[condense]].\n#: {{antonyms|en|dilute}}\n#: ''to '''concentrate''' acid by evaporation''\n#: ''to '''concentrate''' by washing''\n# To approach or meet in a common center; to [[consolidate]].\n#: {{ux|en|Population tends to '''concentrate''' in cities.}}\n#* {{quote-book|en|year=2006|author=w:Edwin Black\n|title=Internal Combustion\n|chapter=2|url=http://openlibrary.org/works/OL4103950W\n|passage=Buried within the Mediterranean littoral are some seventy to ninety million tons of slag from ancient smelting, about a third of it '''concentrated''' in Iberia. This ceaseless industrial fueling caused the deforestation of an estimated fifty to seventy million acres of woodlands.}}\n# {{lb|en|intransitive}} To [[focus]] one's [[thought]] or [[attention]] (on).\n#: {{syn|en|think|bury|}} (oneself)\n#: {{ux|en|Let me '''concentrate'''!}}\n#* {{quote-journal|en|year=1962|month=October|author=Brian Haresnape|title=Focus on B.R. passenger stations|journal=Modern Railways|page=252|text=The Group has recently '''concentrated''' on two main objectives, the implementation of a Code of Practice on minor station improvements and the preparation of a stock list of approved items of equipment for railway stations.}}\n\n=====Derived terms=====\n{{col|en|concentrative|cryoconcentrate|deconcentrate|hemoconcentrate|overconcentrate|preconcentrate|reconcentrate|upconcentrate|concentrated|concentrator}}\n\n=====Related terms=====\n* {{l|en|concentration}}\n\n=====Translations=====\n{{trans-top|bring to, or direct toward, a common center}}\n* Afrikaans: {{t+|af|konsentreer}}\n* Arabic: {{t|ar|رَكَّزَ}}\n* Armenian: {{t+|hy|կենտրոնացնել}}\n* Bulgarian: {{t+|bg|концентрирам}}, {{t|bg|насочвам към общ център}}\n* Catalan: {{t+|ca|concentrar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|集中|tr=jízhōng}}\n* Czech: {{t|cs|soustřeďovat|impf}}, {{t+|cs|soustředit|pf}}\n* Dutch: {{t+|nl|concentreren}}\n* Esperanto: {{t+|eo|koncentri}}\n* Finnish: {{qualifier|transitive}} {{t+|fi|keskittää}}, {{qualifier|intransitive}} {{t+|fi|keskittyä}}\n* French: {{t+|fr|concentrer}}\n* Galician: {{t+|gl|concentrar}}\n* German: {{t+|de|konzentrieren}}, {{t|de|[[sich]] [[konzentrieren]]}}\n* Irish: {{t|ga|cuimsigh}}\n* Italian: {{t+|it|concentrare}}\n* Japanese: {{t+|ja|集中|alt=集中させる|tr=しゅうちゅうさせる, shūchū saseru}}\n* Kazakh: {{t|kk|шоғырлану}}\n* Latin: {{t+|la|animadverto}}\n* Māori: {{t|mi|āta whakaaro}} {{qualifier|of thinking}}, {{t|mi|arotahi}}\n* Polish: {{t+|pl|skupiać|impf}}, {{t+|pl|skupić|pf}}, {{t+|pl|koncentrować|impf}}, {{t+|pl|skoncentrować|pf}}, {{t|pl|ogniskować|impf}}, {{t|pl|zogniskować|pf}}, {{t|pl|ześrodkować|pf}}, {{t|pl|ześrodkowywać|impf}}\n* Portuguese: {{t+|pt|concentrar}}\n* Russian: {{t+|ru|концентри́ровать|impf}}, {{t+|ru|сконцентри́ровать|pf}}, {{t+|ru|сосредото́чивать|impf}}, {{t+|ru|сосредото́чить|pf}}\n* Slovak: {{t|sk|sústreďovať|impf}}, {{t|sk|sústrediť|pf}}, {{t|sk|koncentrovať|impf|pf}}\n* Spanish: {{t+|es|concentrar}}\n* Swedish: {{t+|sv|koncentrera}}\n* Ukrainian: {{t|uk|концентрува́ти|impf}}, {{t|uk|сконцентрува́ти|pf}}, {{t|uk|зосере́джувати|impf}}, {{t|uk|зосере́дити|pf}}\n* Yiddish: {{t|yi|קאָנצענטרירן}}\n{{trans-bottom}}\n\n{{trans-top|increase the strength and diminish the bulk of, as of a liquid or an ore}}\n* Afrikaans: {{t+|af|konsentreer}}\n* Armenian: {{t+|hy|խտացնել}}\n* Bulgarian: {{t+|bg|концентрирам}}\n* Catalan: {{t+|ca|concentrar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|濃縮|tr=nóngsuō}}\n* Czech: {{t|cs|koncentrovat|impf|pf}}\n* Dutch: {{t+|nl|concentreren}}\n* Esperanto: {{t+|eo|koncentri}}\n* Finnish: {{qualifier|liquid}} {{t|fi|väkevöidä}}, {{qualifier|ore}} {{t+|fi|rikastaa}}\n* French: {{t+|fr|concentrer}}\n* Galician: {{t+|gl|concentrar}}\n* Georgian: {{t-needed|ka}}\n* German: {{t+|de|konzentrieren}}\n* Irish: {{t|ga|tiubhaigh}}, {{t|ga|dlúthaigh}}\n* Italian: {{t+|it|concentrare}}\n* Japanese: {{t+|ja|凝縮|alt=凝縮する|tr=ぎょうしゅくする, gyōshuku suru}}, {{t+|ja|凝縮|alt=凝縮させる|tr=ぎょうしゅくさせる, gyōshuku saseru}}\n* Khmer: {{t+|km|រំងាស់}} {{qualifier|liquid, especially food}}\n* Māori: {{t|mi|whakakukū}} {{qualifier|refers only to a liquid}}\n* Mongolian: {{t-needed|mn}}\n* Polish: {{t|pl|zatężać|impf}}, {{t|pl|zatężyć|pf}}, {{t|pl|stężać|impf}}, {{t|pl|stężyć|pf}}, {{t+|pl|zagęszczać|impf}}, {{t+|pl|zagęścić|pf}}\n* Portuguese: {{t+|pt|concentrar}}\n* Russian: {{t+|ru|концентри́ровать|impf}}, {{t+|ru|сконцентри́ровать|pf}}\n* Spanish: {{t+|es|concentrar}}\n* Swedish: {{t+|sv|koncentrera}}\n* Tagalog: {{t|tl|palaputin}}\n* Thai: {{t-needed|th}}\n* Vietnamese: {{t+|vi|cô}}\n{{trans-bottom}}\n\n{{trans-top|approach or meet in a common center}}\n* Afrikaans: {{t+|af|konsentreer}}\n* Bulgarian: {{t+|bg|съсредоточавам}}\n* Chinese:\n*: Mandarin: {{t+|cmn|集中|tr=jízhōng}}\n* Czech: {{t+|cs|soustředit|alt=soustředit se}}\n* Dutch: {{t+|nl|concentreren}}\n* Finnish: {{t+|fi|keskittyä}}\n* German: {{t+|de|konzentrieren|alt=sich konzentrieren}}\n* Irish: {{t|ga|comhchruinnigh}}\n* Italian: {{t+|it|concentrarsi}}, {{t+|it|incentrare}}\n* Japanese: {{t+|ja|集中|tr=しゅうちゅうする, shūchū suru|alt=集中する}}\n* Polish: {{t+|pl|skupiać|impf|alt=skupiać się}}, {{t+|pl|skupić|pf|alt=skupić się}}, {{t+|pl|koncentrować|impf|alt=koncentrować się}}, {{t+|pl|skoncentrować|pf|alt=skoncentrować się}}, {{t+|pl|zbierać|impf|alt=zbierać się}}, {{t+|pl|zebrać|pf|alt=zebrać się}}\n* Portuguese: {{t+|pt|concentrar|alt=concentrar-se}}\n* Russian: {{t+|ru|концентри́ровать|impf}}, {{t+|ru|сконцентри́ровать|pf}}, {{t+|ru|сосредото́чивать|impf}}, {{t+|ru|сосредото́чить|pf}}\n* Spanish: {{t+|es|concentrarse}}\n{{trans-bottom}}\n\n{{trans-top|focus one's thought or attention}}\n* Afrikaans: {{t+|af|konsentreer}}\n* Arabic: {{t|ar|رَكَّزَ}}, {{t|ar|تَرَكَّزَ}}\n* Armenian: {{t+|hy|կենտրոնանալ}}\n* Chinese:\n*: Mandarin: {{t+|cmn|集中|tr=jízhōng}}\n* Cornish: {{t|kw|keskreuni}}\n* Dutch: {{t+|nl|concentreren}}\n* Esperanto: {{t|eo|koncentri sin}} {{qualifier|figurative}}, {{t|eo|koncentriĝi}}\n* Estonian: {{t|et|keskenduma}}\n* Finnish: {{t+|fi|keskittyä}}\n* French: {{t+|fr|concentrer|alt=se concentrer}}\n* Galician: {{t|gl|[[concentrar]]se}}\n* Georgian: {{t-needed|ka}}\n* German: {{t+|de|konzentrieren|alt=sich konzentrieren}}\n* Greek: {{t+|el|συγκεντρώνομαι}}\n*: Ancient Greek: {{t|grc|μελετάω|tr=meletáō|lit=to attend to}}\n* Hawaiian: {{t|haw|noʻonoʻo pono}}\n* Hebrew: {{t+|he|הִתְרַכֵּז|tr=hitrakéz}}\n* Icelandic: {{t|is|einbeita sér}}\n* Irish: {{t|ga|d'[[aire]] a [[díriú|dhíriú]]}}, {{t|ga|d'[[aird]] a dhíriú}}\n* Italian: {{t+|it|focalizzare}}, {{t+|it|puntare}}\n* Japanese: {{t+|ja|集中|tr=しゅうちゅうする, shūchū-suru|alt=集中する}}\n* Kazakh: {{t|kk|шоғырландыру}}\n* Khmer: {{t|km|ប្រមូលអារម្មណ៍|tr=prɑmoul ʼaarɑm}}\n* Korean: {{t+|ko|집중하다}}\n* Latin: {{t+|la|animadverto}}\n* Māori: {{t|mi|arotahi}}, {{t|mi|whakahihiwa}}, {{t|mi|whakaarorangi}}\n* Mongolian: {{t-needed|mn}}\n* Polish: {{t+|pl|skupić|pf|alt=skupić się}}, {{t+|pl|skupiać|impf|alt=skupiać się}}, {{t+|pl|koncentrować|impf|alt=koncentrować się}}, {{t+|pl|skoncentrować|pf|alt=skoncentrować się}}\n* Portuguese: {{t+|pt|concentrar|alt=concentrar-se}}\n* Russian: {{t+|ru|концентри́роваться|impf}}, {{t+|ru|сконцентри́роваться|pf}}, {{t+|ru|сосредото́чиваться|impf}}, {{t+|ru|сосредото́читься|pf}}\n* Spanish: {{t+|es|[[concentrarse]] {{+obj|es|:en}}}}\n* Swedish: {{t|sv|koncentrera sig}}\n* Tamil: {{t|ta|ஒருநிலைப்படுத்து}}\n* Thai: {{t-needed|th}}\n* Turkish: {{t+|tr|konsantre olmak}}\n* Ukrainian: {{t|uk|зосереджуватися}}, {{t|uk|концентруватися}}\n* Vietnamese: {{t+|vi|tập trung}}\n* Yiddish: {{t|yi|[[זיך]] [[קאָנצענטרירן]]}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* French: {{qualifier|1,2}} {{t+check|fr|concentrer}}, {{qualifier|3}} {{t+check|fr|concentrer|alt=se concentrer}}\n* Hebrew: {{t-check|he|ריכז|alt=רִכֵּז|tr=rikéz}} (1)\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/concentrate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "polymer",
    "surface": "polymer",
    "ipa": {
      "uk": "/ˈpɒl.ɪ.mə/",
      "us": "/ˈpɑ.lɪ.mɚ/"
    },
    "pos": "n",
    "rootIds": [
      "mer"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "聚合物",
    "decomposition": [
      {
        "form": "poly",
        "lemma": "πολύς（多、许多）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "许多份"
      },
      {
        "form": "mer",
        "lemma": "μέρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切分·份额"
      }
    ],
    "morphemeGloss": "poly-(希腊 πολύς「多」) + mer-(希腊 μέρος「部分、份额」)：由许多相同的小部分连成的整体 → 聚合物",
    "mnemonic": "塑料瓶底回收三角标志旁印着 PET 三个字母——成千上万个相同小单元像串珠一样连成一条长链，这条链就是 poly(多) + mer(部分) 的 polymer",
    "examples": [
      {
        "en": "Most disposable water bottles are moulded from a polymer called PET.",
        "zh": "大多数一次性水瓶都是用一种叫 PET 的聚合物模塑而成。"
      }
    ],
    "collocations": [
      "a synthetic polymer",
      "long-chain polymer",
      "polymer chemistry"
    ],
    "synonyms": [
      "chain molecule",
      "macromolecule"
    ],
    "antonyms": [
      "monomer"
    ],
    "cognates": [
      "monomer",
      "dimer",
      "isomer",
      "meronym"
    ],
    "irregularities": [
      "词源引文：cache 原文 poly- + μέρος「part」，1833 年由 Berzelius 命名（其初义与现代不同）。",
      "异源红线：本根 mer = 希腊 μέρος「切分·份额」，与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形——本词 cognates 只取本根其余 4 词，lemma 一律回指 μέρος，不回指 mergo。",
      "语域：C1 化学术语，例句落在材料本义（PET 瓶），语域说明随词条保留。",
      "词频注记：frequencyRank 25000 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'polymer'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|poly-|-mer}}\nFrom {{af|en|poly-|-mer}}, from {{der|en|grc|πολύς||many}} + {{m|grc|μέρος||part}}. {{coin|en|in=1833|Jöns Jacob Berzelius|nobycat=1}}, though his definition was quite different from the modern one.",
      "sourceUrl": "https://en.wiktionary.org/wiki/polymer",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "monomer",
    "surface": "monomer",
    "ipa": {
      "uk": "/ˈmɒnəmə/",
      "us": "/ˈmɑnəmɚ/"
    },
    "pos": "n",
    "rootIds": [
      "mer"
    ],
    "cefr": "C1",
    "frequencyRank": 35000,
    "difficulty": 2,
    "gloss": "单体",
    "decomposition": [
      {
        "form": "mono",
        "lemma": "μόνος（单一、单独）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "单独一份"
      },
      {
        "form": "mer",
        "lemma": "μέρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切分·份额"
      }
    ],
    "morphemeGloss": "mono-(希腊 μόνος「单一」) + mer-(部分)：单独一个基本部分 → 能自身不断重复、连成聚合物的最小单元 → 单体",
    "mnemonic": "工厂流水线上每个塑料衣架都由同一种小珠粒注塑而成，那种“一粒就能不断复制连成链”的珠粒，就是 mono(单) + mer(部分) 的 monomer",
    "examples": [
      {
        "en": "In the lab manual the monomer is defined as the small molecule that repeats as the building block of a chain.",
        "zh": "实验手册把单体定义为在链中重复出现、充当构筑单元的小分子。"
      }
    ],
    "collocations": [
      "a vinyl monomer",
      "monomer unit",
      "free-radical monomer"
    ],
    "synonyms": [
      "building block"
    ],
    "antonyms": [
      "polymer"
    ],
    "cognates": [
      "polymer",
      "dimer",
      "isomer",
      "meronym"
    ],
    "irregularities": [
      "词源引文：cache 原文 af mono- + -mer（mono- 来自希腊 μόνος「single」，-mer 来自 μέρος「part」）。",
      "与 polymer 互为反义：polymer 是“许多部分连成的整体”，monomer 是“单独一个可重复的部分”——同一 μέρος 的两端。",
      "异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形，cognates 不互列、lemma 回指 μέρος。",
      "语域：C1 化学术语，例句落在“构筑单元”本义。",
      "词频注记：frequencyRank 35000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monomer'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|mono-|-mer|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/monomer",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dimer",
    "surface": "dimer",
    "ipa": {
      "uk": "/ˈdaɪmə(ɹ)/",
      "us": "/ˈdaɪmə(ɹ)/"
    },
    "pos": "n",
    "rootIds": [
      "mer"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "二聚体",
    "decomposition": [
      {
        "form": "di",
        "lemma": "δίς（二、两）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "两份"
      },
      {
        "form": "mer",
        "lemma": "μέρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切分·份额"
      }
    ],
    "morphemeGloss": "di-(希腊 δίς「二、两」) + mer-(部分)：两个相同部分配成一对 → 二聚体",
    "mnemonic": "化学课上两枚相同的苯环像磁吸扣一样扣在一起，老师说“这是最简单的成对单元”——di(二) + mer(部分) 的 dimer",
    "examples": [
      {
        "en": "Two identical benzene rings joined by a chemical bond form one dimer, the smallest paired unit in the series.",
        "zh": "两枚相同的苯环由化学键连在一起就构成一个二聚体，是该系列中最简单的成对单元。"
      }
    ],
    "collocations": [
      "a hydrogen-bonded dimer",
      "protein dimer",
      "form a dimer"
    ],
    "synonyms": [
      "paired unit"
    ],
    "cognates": [
      "polymer",
      "monomer",
      "isomer",
      "meronym"
    ],
    "irregularities": [
      "词源引文：cache 原文 confix di + mer（di- 来自希腊 δίς「two」，-mer 来自 μέρος「part」）。",
      "术语边界：dimer 专指“两个相同（或同类）单元结合成的分子”，不是任意的双份——两个不同分子结合的产物要另立名称。",
      "异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形，cognates 不互列、lemma 回指 μέρος。",
      "语域：C2 化学术语，例句落在“成对单元”本义。",
      "词频注记：frequencyRank 60000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dimer'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|di|mer}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dimer",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "isomer",
    "surface": "isomer",
    "ipa": {
      "uk": "/ˈaɪ.sə.mə/",
      "us": "/ˈaɪ.sə.mɚ/"
    },
    "pos": "n",
    "rootIds": [
      "mer"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "同分异构体",
    "decomposition": [
      {
        "form": "iso",
        "lemma": "ἴσος（相等、同等）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "份额相等"
      },
      {
        "form": "mer",
        "lemma": "μέρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切分·份额"
      }
    ],
    "morphemeGloss": "iso-(希腊 ἴσος「相等」) + mer-(部分、份额)：各部分的份额相等（分子式相同）、排列不同 → 同分异构体",
    "mnemonic": "同样四块积木，搭成正方形和搭成一字长蛇——块数一样（iso 相等），拼法不同，两件作品就是一对 isomer",
    "examples": [
      {
        "en": "A compound that shares a molecular formula with another compound but differs in the arrangement of its atoms is called an isomer.",
        "zh": "与另一化合物分子式相同、但原子排列方式不同的化合物，就叫做同分异构体。"
      }
    ],
    "collocations": [
      "a structural isomer",
      "cis-trans isomer",
      "an isomer of glucose"
    ],
    "synonyms": [
      "isomeric compound"
    ],
    "cognates": [
      "polymer",
      "monomer",
      "dimer",
      "meronym"
    ],
    "irregularities": [
      "词源引文：cache 原文 confix iso + mer（iso- 来自希腊 ἴσος「equal」，-mer 来自 μέρος「part」）。",
      "构词抓手：isomer 的“相等”指组成份额相等（分子式一样），不是性质相等——恰恰因为排列不同，性质可以天差地别。",
      "异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形，cognates 不互列、lemma 回指 μέρος。",
      "语域：C2 化学术语，例句落在“分子式同、排列异”的定义本义。",
      "词频注记：frequencyRank 50000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'isomer'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|iso|mer}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/isomer",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "meronym",
    "surface": "meronym",
    "ipa": {
      "uk": "/ˈmɛɹənɪm/",
      "us": "/ˈmɛɹənɪm/"
    },
    "pos": "n",
    "rootIds": [
      "mer"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "部分词（语义学：表示整体之某一部分的词）",
    "decomposition": [
      {
        "form": "mero",
        "lemma": "μέρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切分·份额"
      },
      {
        "form": "onym",
        "lemma": "ὄνυμα（名字）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "给…命名"
      }
    ],
    "morphemeGloss": "mero-(希腊 μέρος「部分」的组合形) + -onym(希腊 ὄνυμα「名字」)：给“部分”命名的词 → 部分词：指称整体中某一部分的词（wheel 是 car 的 meronym）",
    "mnemonic": "语义学课上老师问“wheel 和 car 谁是谁的名字？”——给整体的某个零件单独起名的那个词，就是 mero(部分) + onym(名) 的 meronym",
    "examples": [
      {
        "en": "In the phrase 'the wheel of the car,' wheel names a part of the whole, so it is a meronym of car.",
        "zh": "在“the wheel of the car（汽车的车轮）”这个短语里，wheel 命名的是整体中的一个部分，所以它是 car 的部分词。"
      }
    ],
    "collocations": [
      "a meronym of",
      "part–meronym relation",
      "meronymy"
    ],
    "synonyms": [
      "part term"
    ],
    "antonyms": [
      "holonym"
    ],
    "cognates": [
      "polymer",
      "monomer",
      "dimer",
      "isomer"
    ],
    "irregularities": [
      "词源引文：cache 原文 confix mero + onym（word/name），from 希腊 μέρος「part」 + ὄνυμα「name」。",
      "术语成对：meronym（部分词）与 holonym（整体词）相对——wheel 是 car 的 meronym，car 是 wheel 的 holonym；上位/下位是另一对（hypernym/hyponym），勿混。",
      "异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形，cognates 不互列、lemma 回指 μέρος。",
      "Claude 补词：mer 机械池未收录 meronym，台账 origin=claude-fallback，依 μέρος + ὄνυμα 补入（英语读音 + 词源审计 PASS）。",
      "语域：C2 语言学术语，例句严格落在“部分命名”本义。",
      "词频注记：frequencyRank 90000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meronym'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|mero|onym<id:word/name>}}, from {{der|en|grc|μέρος||part}} + {{m|grc|ὄνυμα||name}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/meronym",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "record",
    "surface": "record",
    "ipa": {
      "uk": "/ˈɹɛk.ɔːd/",
      "us": "/ˈɹɛk.ɚd/"
    },
    "pos": "v",
    "rootIds": [
      "cor"
    ],
    "cefr": "A2",
    "frequencyRank": 700,
    "difficulty": 1,
    "gloss": "记录，记载；录制",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（回、再）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回头、再一次"
      },
      {
        "form": "cord",
        "lemma": "cor / cordis",
        "type": "root",
        "lang": "latin",
        "coreImage": "心脏·心"
      }
    ],
    "morphemeGloss": "re-(拉丁 re-「回、再」) + cord-(拉丁 cor「心」的宾格/词干形 cord-)：把信息再放回心里 → 记于心 → 记录、记载；把它留存下来供日后回放 → 录制",
    "mnemonic": "采访结束记者合上本子，那句关键回答已经 re(再) 放回 cord(心) 里——下次写稿凭“记于心”就能复述出来，这就是 record",
    "examples": [
      {
        "en": "The app lets you record your voice and attach the audio file to any note you take.",
        "zh": "这款应用能让你录下自己的声音，并把音频文件附加到你记的任何笔记上。"
      }
    ],
    "collocations": [
      "record a meeting",
      "keep a record",
      "world record"
    ],
    "synonyms": [
      "note down",
      "log",
      "document",
      "capture"
    ],
    "cognates": [
      "accord",
      "discord",
      "core",
      "cordial"
    ],
    "irregularities": [
      "root-teaching-required：record 是 cor「心」根 A2 动词入口——record = re-(回、再) + cord(心)，把说过的话“记于心”再取出来，学生由此看到 cor- 不只拼出 cordial(发自内心的)，还藏在最日常的“记录”里；对照 discord(心分开→不和)、accord(心向一处→一致)，心的三种走向一次讲清。",
      "台账核对：record 台账 pos=v、cefr=A2，逐字照抄；A2 档与既有 method/patient/absorb 同档，本项目无 A1 词。",
      "词源引文（分层标注）：cache 抽取到的名词链原文明写 Middle English recorde < Old French record < deverbal of recorder「recorder 的派生名词」；动词教学链按本波任务书红线 record = re + cor「记于心」（拉丁 recordārī：re- + cor），动词侧完整引文留证据层比对。",
      "同形排除：机械池中的 corrode 已被台账剔除——corrode = con-(com-) + rodere「啃蚀」，cor- 是前缀噪声、与 cor「心」无关，勿选回；本根 record 才是真 cor。",
      "词频注记：frequencyRank 700 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'record'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{ety|en|id=noun|:inh|enm:recorde<ety:bor<fro:record<ety:deverbal<recorder>>>>|tree=+|text=+3}} See {{l|en|record|below|id=verb}}.\n\n====Pronunciation====\n* {{enPR|rĕkʹôrd|a=RP}}, {{IPA|en|/ˈɹɛk.ɔːd/}}\n* {{enPR|rĕkʹərd|rĕkʹôrd|a=GA}}, {{IPA|en|/ˈɹɛk.ɚd/|/ˈɹɛk.oɹd/}}\n** {{audio|en|en-us-record-noun.ogg|a=US}}\n* {{rhyme|en|ɛkɔː(ɹ)d|ɛkə(ɹ)d|s=2}}\n* {{hyph|en|rec|ord}}\n\n====Noun====\n{{en-noun}}\n\n# An item of [[information]] put into a temporary or permanent physical [[medium]].\n#: {{ux|en|The person had a '''record''' of the interview so she could review her notes.}}\n#: {{ux|en|The tourist's photographs and the tape of the police call provide a '''record''' of the crime.}}\n#* {{quote-journal\n|en\n|year=2012\n|month=March-April\n|author=John T. Jost\n|title=Social Justice: Is It in Our Nature (and Our Future)?\n|volume=100\n|issue=2\n|page=162\n|magazine=w:American Scientist\n|url=http://www.americanscientist.org/bookshelf/pub/social-justice-is-it-in-our-nature-and-our-future\n|passage=He draws eclectically on studies of baboons, descriptive anthropological accounts of hunter-gatherer societies and, in a few cases, the fossil '''record'''.\n|accessdate=19 May 2013\n|archiveurl=https://web.archive.org/web/20120213062813/http://www.americanscientist.org/bookshelf/pub/social-justice-is-it-in-our-nature-and-our-future\n|archivedate=13 February 2012\n}}\n# Any instance of a physical medium on which information was put for the purpose of preserving it and making it available for future reference.\n#: {{syn|en|log}}\n#: {{ux|en|We have no '''record''' of you making this payment to us.}}\n#: {{ux|en|My remarks were struck from the '''record'''.}}\n# {{ellipsis of|en|phonograph record|t=a [[disc]], usually made from [[vinyl]], on which sound is recorded and may be replayed on a [[phonograph]]}}.\n#: {{syn|en|disc|phonograph record|vinyl}}\n#: {{ux|en|I still like '''records''' better than CDs.}}\n#* {{quote-song|en|title=Record Doctor|year=2012|artist={{w|Saint Etienne (band)|Saint Etienne}}|passage=He's the '''record''' doctor / Tell him your woes / He'll reach in his bag / And he'll give you a dose}}\n## {{lb|en|by extension|informal}} A music [[album]]; broadly, any music released as a single, EP, etc.\n# {{lb|en|computing}} A set of [[data]] relating to a single individual or item.\n#: {{ux|en|Pull up the '''record''' on John Smith. What's his medical history?}}\n# {{lb|en|data structure}} A [[data structure]] similar to a [[struct]], in some [[programming language]]s such as [[C#]] and [[Java]] based on [[class]]es and designed for storing [[immutable]] [[data]].\n#: {{cot|en|struct|enumeration}}\n#* {{quote-book|en|author=Elliot B. Koffman|title=Pascal: Problem Solving and Program Design|year=1989|publisher=Addison-Wesley|page=406|pageurl=https://books.google.com/books?id=dBUiAQAAIAAJ&q=%22record%22+pascal&dq=%22record%22+pascal&hl=&cd=3&source=gbs_api|isbn=978-0-201-11834-6|passage=This chapter examines another data structure, the '''record''' (available in Pascal but not in all other high-level languages). '''Records''' make it easier to organize and represent information in Pascal, a major reason for the popularity of the Pascal{{...}}}}\n#* {{quote-book|en|author=Ian F. Darwin|title=Java Cookbook|year=2020|publisher=O'Reilly Media|page=232|pageurl=https://books.google.com/books?id=H9PXDwAAQBAJ&pg=PA232&dq=%22record%22+type+Java&hl=&cd=9&source=gbs_api#v=onepage&q=%22record%22%20type%20Java&f=false|isbn=978-1-4920-7255-3|passage=The new '''record''' type provides another solution. A '''record''' is a class-like construct for data classes, a restricted form of class like enums and annotations.}}\n#* {{quote-book|en|author=Joseph Albahari|title=C# 9.0 in a Nutshell|year=2021|publisher=O'Reilly Media|pageurl=https://books.google.com/books?id=uUwgEAAAQBAJ&pg=PA210&dq=%22record%22+C#&hl=&cd=15&source=gbs_api#v=onepage&q=%22record%22%20C#&f=false|isbn=978-1-0981-0093-3|page=210|passage=A '''record''' is a special kind of class that's designed to work well with immutable (readonly) data.}}\n# The most extreme known value of some variable, particularly that of an [[achievement]] in competitive events.\n#: {{ux|en|The heat and humidity were both new '''records'''.}}\n#: {{ux|en| Australia set a '''record''' of 10 back-to-back T20I wins.}}\n#: {{ux|en| He broke the '''record''' for the youngest English captain.}}\n#: {{ux|en|The team set a new '''record''' for most points scored in a game.}}\n#* {{quote-journal|en|date=2023 April 5|title=Network News: Conservatives accused of \"rewarding Avanti's failure\"|journal=RAIL|issue=980|page=6|text=\"Avanti has literally broken '''records''' over the last six months for delays and cancellations, and the Conservatives' answer is to reward failure with millions more in taxpayer cash,\" said Labour Shadow Transport Secretary Louise Haigh.}}\n\n=====Hyponyms=====\n{{col4|en|activation record\n|broken record\n|data record\n|public record\n|world record\n}}\n\n=====Derived terms=====\n{{col2|en|record holder|record keeping|record store\n|activation record|extract from the judicial record\n|address of record\n|attorney record|race record\n|broken record|gramophone record|master boot record\n|business record\n|change the record|in record time\n|court of record\n|criminal record\n|data record|principal record\n|for the record|record man|unit record\n|fossil record\n|glue record\n|gold record\n|golden record\n|lap record\n|matter of record\n|medical record\n|of record\n|on record\n|off the record\n|on the record\n|personal record\n|phonograph record\n|police record\n|production record\n|public record\n|put the record straight\n|record book\n|record-breaker\n|record-breaking\n|record changer\n|record chart\n|record communication\n|record company\n|record deal\n|record-holder\n|record hop\n|record keeper\n|recordkeeper\n|record label\n|record locator\n|record player\n|record set\n|record-setting\n|record shop\n|record sleeve\n|rock record\n|set the record straight\n|stock of record\n|stuck record\n|track record\n|vinyl record\n|world record\n|written record\n|attorney of record|go on record|memo for record|memo for the record|memorandum for record|memorandum for the record|off record|off-the-record|record producer|record-keeping|record-set|service record|microrecord|palaeorecord|paleorecord|phonorecord|recordholder|recordholding|recordist|Recordite|recordkeeping|recordless|recordlike|recordset|recordwise}}\n\n=====Descendants=====\n* {{desc|pt|recorde|bor=1}}\n* {{desc|ta|ரெக்கார்டு|bor=1}}\n\n=====Translations=====\n{{trans-top|information put into a lasting physical medium}}\n* Albanian: {{t+|sq|shënim|m}}\n* Arabic: {{t|ar|تَسْجِيل|m}}, {{t|ar|مُدَوَّنَة|f}}, {{t|ar|تَدْوِين|m}}, {{t|ar|قَيْد|m}}\n* Armenian: {{t+|hy|գրառում}}\n* Azerbaijani: {{t+|az|qeyd}}, {{t+|az|yazı}}\n* Belarusian: {{t|be|за́піс|m}}\n* Bulgarian: {{t+|bg|за́пис|m}}\n* Catalan: {{t|ca|enregistrament|m}}, {{t+|ca|registre|m}}\n* Chinese:\n*: Cantonese: {{t|yue|紀錄}}, {{t|yue|記錄}}\n*: Mandarin: {{t+|cmn|紀錄|tr=jìlù}}, {{t+|cmn|記錄|tr=jìlù}}\n* Czech: {{t+|cs|záznam|m}}\n* Danish: {{t|da|optegnelse|c}}, {{t+|da|dokument|n}}\n* Dutch: {{t+|nl|verslag|n}}\n* Esperanto: {{t|eo|registri}}\n* Estonian: {{t+|et|kirje}}\n* Finnish: {{t+|fi|tallenne}}\n* French: {{t+|fr|enregistrement|m}}\n* Georgian: {{t|ka|ჩანაწერი}}\n* German: {{t+|de|Aufzeichnung|f}}, {{t+|de|Aufnahme|f}}, {{t+|de|Eintrag|m}}\n* Greek: {{t+|el|εγγραφή|f}}, {{t+|el|καταγραφή|f}}\n* Hebrew: {{t+|he|עֵרֶךְ|m|tr=érekh}}\n* Hindi: {{t+|hi|अभिलेख|m}}, {{t+|hi|इतिवृत्त|m}}\n* Hungarian: {{q|recording}} {{t+|hu|felvétel}}, {{q|note}} {{t+|hu|feljegyzés}}, {{q|register, archives}} {{t+|hu|nyilvántartás}}\n* Icelandic: {{t+|is|skrá|f}}, {{t+|is|skýrsla|f}}, {{t+|is|heimild|f}}, {{t|is|menjar|f}}\n* Irish: {{t|ga|taifead|m}}, {{t|ga|cuntas|m}}, {{t|ga|tuairisc|f}}\n* Italian: {{t+|it|registrazione|f}}, {{t+|it|record|m}}\n* Japanese: {{t+|ja|記録|tr=きろく, kiroku}}, {{t+|ja|レコード|tr=rekōdo}}\n* Kazakh: {{t|kk|жазба}}\n* Korean: {{t+|ko|기록(記錄)}}, {{t+|ko|레코드}}\n* Latvian: {{t|lv|ieraksts|m}}\n* Lithuanian: {{t+|lt|įrašas|m}}\n* Macedonian: {{t|mk|запис|m}}\n* Malay: {{t+|ms|rakaman}}\n* Māori: {{t|mi|mauhanga}}\n* Norwegian:\n*: Bokmål: {{t|nb|opptegnelse|m}}\n* Persian:\n*: Iranian Persian: {{t+|fa-ira|ثَبْت}}\n* Polish: {{t+|pl|zapis|m}}, {{t+|pl|wpis|m}}\n* Portuguese: {{t+|pt|registro|m}} {{q|Brazil}}, {{t+|pt|registo|m}} {{q|Portugal}}\n* Romanian: {{t+|ro|înregistrare|f}}\n* Russian: {{t+|ru|за́пись|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|за́пис|m}}, {{t|sh|сни̑мка|f}}, {{t|sh|сни̏мак|m}}\n*: Latin: {{t+|sh|zápis|m}}, {{t+|sh|snȋmka|f}}, {{t+|sh|snȉmak|m}}\n* Sicilian: {{t|scn|riggistrazziuni|f}}\n* Slovak: {{t|sk|záznam|m}}\n* Slovene: {{t|sl|zapis|m}}\n* Spanish: {{t|es|récor|m}} {{qualifier|Latin America}}\n* Swahili: {{t+|sw|rekodi}}\n* Swedish: {{t|sv|nerteckning|c}}, {{t+|sv|inspelning|c}}\n* Tajik: {{t+|tg|сабт}}, {{t|tg|қайд}}\n* Thai: {{t+|th|บันทึก}}\n* Turkish: {{t+|tr|kayıt}}, {{t+|tr|belge}}, {{t+|tr|tescil}}\n*: Ottoman Turkish: {{t|ota|جریده|tr=ceride}}\n* Ukrainian: {{t|uk|за́пис|m}}\n* Vietnamese: {{t+|vi|bản ghi}}\n* Welsh: {{t+|cy|cofnod|m}}\n{{trans-bottom}}\n\n{{trans-top|phonograph record}}\n* Albanian: {{t+|sq|pllakë|f}}, {{t+|sq|disk|m}}\n* Arabic: {{t+|ar|أُسْطُوَانَة|f}}\n* Armenian: {{t+|hy|ձայնապնակ}}\n* Azerbaijani: {{t|az|plastinka}}\n* Belarusian: {{t|be|пласці́нка|f}}, {{t|be|дыск|m}}, {{t|be|грампласці́нка|f}}\n* Bulgarian: {{t+|bg|пло́ча|f}}\n* Burmese: {{t+|my|ဓာတ်ပြား}}\n* Catalan: {{t|ca|enregistrament|m}}\n* Cherokee: {{t|chr|ᎠᏠᏗ}}\n* Chinese:\n*: Cantonese: {{t|yue|唱片|tr=coeng3 pin3-2}}, {{t|yue|黑膠唱片|tr=hak1 gaau1 coeng3 pin3-2}}\n*: Mandarin: {{t+|cmn|唱片|tr=chàngpiàn}}, {{t+|cmn|黑膠唱片|tr=hēijiāo chàngpiàn}}, {{t+|cmn|片子|tr=piānzi}}\n* Czech: {{t+|cs|deska|f}}\n* Danish: {{t|da|plade|c}}, {{t+|da|grammofonplade|c}}\n* Dutch: {{t+|nl|plaat|f}}, {{t+|nl|grammofoonplaat|f}}\n* Finnish: {{t+|fi|äänilevy}}, {{t+|fi|levy}}\n* French: {{t+|fr|disque|m}}\n* Georgian: {{t|ka|ფირფიტაზე ჩანაწერი}}, {{t|ka|გრამფირფიტა}}\n* German: {{t+|de|Schallplatte|f}}\n* Greek: {{t+|el|δίσκος|m}}, {{t+|el|βινύλιο|n}}\n* Hebrew: {{t+|he|תַּקְלִיט|m|tr=taklít}}\n* Hindi: {{t|hi|रिकॉर्ड|m}}, {{t+|hi|तबकड़ी}}\n* Hungarian: {{t+|hu|lemez}}, {{t+|hu|hanglemez}}\n* Icelandic: {{t+|is|plata|f}}, {{t+|is|hljómplata|f}}\n* Irish: {{t|ga|ceirnín|m}}\n* Italian: {{t+|it|disco|m}}\n* Japanese: {{t+|ja|レコード|tr=rekōdo}}, {{t+|ja|音盤|tr=おんばん, onban}}\n* Kazakh: {{t+|kk|табақ}}, {{t|kk|граммофон табағы}}\n* Khmer: {{t|km|ថាលសព្ទ}}, {{t+|km|ថាស}}\n* Korean: {{t+|ko|레코드}}, {{t+|ko|음반(音盤)}}\n* Kyrgyz: {{t|ky|граммофон пластинкасы}}, {{t|ky|пластинка}}\n* Lao: {{t|lo|ແຜ່ນສຽງ}}, {{t|lo|ຈານສຽງ}}\n* Latvian: {{t|lv|skaņuplate|f}}\n* Lithuanian: {{t+|lt|diskas|m}}, {{t|lt|plokštelė|f}}\n* Macedonian: {{t+|mk|плоча|f}}\n* Malay: {{t+|ms|piring hitam}}\n* Māori: {{t|mi|rekoata}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|пянз}}\n* Norwegian:\n*: Bokmål: {{t+|nb|plate|m|f}}, {{t|nb|grammofonplate|m|f}}\n* Persian:\n*: Dari: {{t|prs|رِیکَارْد}}\n*: Iranian Persian: {{t|fa-ira|صَفْحِهٔ گِرامافون}}, {{t|fa-ira|صَفْحِه}}, {{t|fa-ira|صَفْحِهٔ وینیل|tr=safhe-ye vinil}}\n* Plautdietsch: {{t|pdt|Gramafoonschiew|f}}\n* Polish: {{t+|pl|płyta|f}}, {{t+|pl|płyta gramofonowa|f}}, {{t+|pl|analog|m}} {{qualifier|colloquial}}\n* Portuguese: {{t+|pt|vinil|m}}\n* Romanian: {{t+|ro|disc|n}}, {{t|ro|disc-audio|n}}, {{t+|ro|placă|f}} {{q|informal}}\n* Russian: {{t+|ru|пласти́нка|f}}, {{t+|ru|грампласти́нка|f}}, {{t|ru|[[граммофонный|граммофо́нная]] [[пласти́нка]]|f}}, {{t+|ru|диск|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|пло̏ча|f}}\n*: Latin: {{t+|sh|plȍča|f}}\n* Sicilian: {{t|scn|discu|m}}\n* Slovak: {{t|sk|platňa|f}}\n* Slovene: {{t+|sl|plošča|f}}\n* Spanish: {{t|es|vinilo|m}}, {{t|es|[[disco]] [[de]] [[vinilo]]|m}}\n* Swahili: {{t|sw|sahani ya santuri}}\n* Swedish: {{t+|sv|skiva|c}}, {{t+|sv|platta|c}}\n* Tagalog: {{t|tl|plaka}}\n* Tajik: {{t|tg|қартаи граммофон}}, {{t|tg|сафҳаи граммофон}}, {{t|tg|қарта}}, {{t+|tg|сафҳа}}\n* Thai: {{t+|th|แผ่นเสียง}}, {{t+|th|จานเสียง}}\n* Turkish: {{t+|tr|plak}}\n* Ukrainian: {{t|uk|пласти́нка|f}}, {{t+|uk|диск|m}}, {{t|uk|грампласти́нка|f}}\n* Urdu: {{t|ur|رِکارْڈ|m}}\n* Uzbek: {{t+|uz|gramplastinka}}, {{t+|uz|plastinka}}\n* Vietnamese: {{t|vi|đĩa than}}, {{t|vi|đĩa hát}}, {{t|vi|đĩa nhạc}}, {{t+|vi|đĩa}}\n* Welsh: {{t+|cy|record|f}}\n{{trans-bottom}}\n\n{{trans-top|computing: set of data relating to a single individual or item}}\n* Arabic: {{t+|ar|سِجِلّ|m}}, {{t|ar|دَفْتَر|m}}\n* Belarusian: {{t|be|за́піс|m}}\n* Bulgarian: {{t+|bg|за́пис|m}}\n* Chinese:\n*: Cantonese: {{t|yue|記錄}}\n*: Mandarin: {{t+|cmn|記錄|tr=jìlù}}\n* Czech: {{t+|cs|záznam|m}}\n* Danish: {{t+|da|post|c}}\n* Finnish: {{t+|fi|tietue}}\n* French: {{t+|fr|enregistrement|m}}\n* German: {{t+|de|Datensatz|m}}\n* Greek: {{t+|el|εγγραφή|f}}, {{t+|el|καταχώρηση|f}}\n* Hebrew: {{t+|he|רְשׁוּמָה|f|tr=reshumâ}}\n* Hungarian: {{t+|hu|rekord}}\n* Icelandic: {{t|is|færsla|f}}\n* Japanese: {{t+|ja|記録|tr=きろく, kiroku}}\n* Korean: {{t+|ko|기록(記錄)}}\n* Lithuanian: {{t+|lt|įrašas|m}}\n* Māori: {{t|mi|pūkete}}\n* Polish: {{t+|pl|rekord|m}}\n* Portuguese: {{t+|pt|registro|m}} {{q|Brazil}}, {{t+|pt|registo|m}} {{q|Portugal}}\n* Romanian: {{t+|ro|înregistrare|f}}\n* Russian: {{t+|ru|за́пись|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|за́пис|m}}, {{t|sh|сло̏г|m}}\n*: Latin: {{t+|sh|zápis|m}}, {{t+|sh|slȍg|m}}\n* Spanish: {{t+|es|registro|m}}\n* Swahili: {{t+|sw|rekodi}}\n* Swedish: {{t+|sv|post|c}}\n* Turkish: {{t+|tr|kayıt}}\n* Ukrainian: {{t|uk|за́пис|m}}\n{{trans-bottom}}\n\n{{trans-top|programming: kind of data type}}\n* Finnish: {{t+|fi|tietue}} {{q|if distinct from structs, the latter are called [[arvoluokka]]}}\n{{trans-bottom}}\n\n{{trans-top|most extreme known value of some achievement}}\n* Afrikaans: {{t+|af|rekord}}\n* Arabic: {{t|ar|رَقْم قِيَاسِيّ|m}}\n* Belarusian: {{t|be|рэко́рд|m}}\n* Bulgarian: {{t+|bg|реко́рд|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|紀錄|tr=jìlù}}, {{t|cmn|[[最]][[高]][[記錄]]|tr=zuìgāo jìlù}}, {{t|cmn|[[最]][[好]][[成績]]|tr=zuìhǎo chéngjì}}\n* Czech: {{t+|cs|rekord|m}}\n* Danish: {{t|da|rekord|c}}\n* Dutch: {{t+|nl|record|n}}\n* Esperanto: {{t|eo|rekordo}}\n* Finnish: {{t+|fi|ennätys}}\n* French: {{t+|fr|record|m}}\n* Georgian: {{t|ka|რეკორდი}}\n* German: {{t+|de|Rekord|m}}, {{t+|de|Höchstleistung|f}}, {{t+|de|Bestleistung|f}}\n* Greek: {{t+|el|ρεκόρ|n}}, {{t|el|ανώτατη επίδοση|f}}\n* Hindi: {{t|hi|कीर्तिमान|m}}\n* Hungarian: {{t+|hu|csúcs}}, {{t+|hu|rekord}}\n* Icelandic: {{t+|is|met|n}}\n* Indonesian: {{t+|id|rekor}}\n* Irish: {{t|ga|curiarracht|m}}\n* Italian: {{t+|it|primato|m}}, {{t+|it|record|m}}\n* Japanese: {{t|ja|[[最高]][[記録]]|tr=さいこうきろく, saikō kiroku}}, {{t+|ja|成績|tr=せいせき, seiseki}}\n* Kazakh: {{t|kk|рекорд}}\n* Korean: {{t+|ko|기록(紀錄)}}, {{t|ko|[[최고]] [[기록]](最高紀錄)}}\n* Latvian: {{t|lv|rekords|m}}\n* Lithuanian: {{t|lt|rekordas|m}}\n* Macedonian: {{t|mk|рекорд|m}}\n* Malay: {{t+|ms|rekod}}\n* Norwegian:\n*: Bokmål: {{t+|nb|rekord|m}}\n*: Nynorsk: {{t|nn|rekord|m}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|رِکُوْرْد}}\n* Polish: {{t+|pl|rekord|m}}\n* Portuguese: {{t+|pt|recorde|m}}\n* Romanian: {{t+|ro|record|n}}\n* Russian: {{t+|ru|реко́рд|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|рѐкорд|m}}\n*: Latin: {{t+|sh|rèkord|m}}\n* Sicilian: {{t|scn|primatu|m}}, {{t|scn|record|m}}\n* Slovak: {{t|sk|rekord|m}}\n* Slovene: {{t|sl|rekord|m}}\n* Spanish: {{t+|es|récord|m}}, {{t|es|plusmarca|f}}\n* Swahili: {{t+|sw|rekodi}}\n* Swedish: {{t+|sv|rekord|n}}\n* Turkish: {{t+|tr|rekor}}\n* Ukrainian: {{t|uk|реко́рд|m}}\n* Vietnamese: {{t+|vi|kỉ lục}}\n* Welsh: {{t+|cy|record|f}}\n{{trans-bottom}}\n\n====Adjective====\n{{en-adj|-}}\n\n# {{lb|en|attributive}} Enough to break previous records and set a new one; [[world-class]]; [[historic]].\n#: {{syn|en|record-breaking|record-setting}}\n#* {{quote-book|en|year=1952|author=C. S. Lewis|title=The Voyage of the Dawn Treader\n|passage=\"But it's far worse for me,\" said Edmund, \"because you'll at least have a room of your own and I shall have to share a bedroom with that '''record''' stinker, Eustace.\"}}\n\n=====Translations=====\n{{trans-top}}\n* Arabic: {{t|ar|قِيَاسِيّ}}\n* Bulgarian: {{t+|bg|реко́рден}}\n* Finnish: {{t+|fi|ennätyksellinen}}\n* French: {{t+|fr|record}}\n* Polish: {{t+|pl|rekordowy}}\n* Portuguese: {{t+|pt|recorde}}\n* Romanian: {{t+|ro|record}}\n* Russian: {{t+|ru|реко́рдный}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/record",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "accord",
    "surface": "accord",
    "ipa": {
      "uk": "/əˈkɔːd/",
      "us": "/əˈkoɹd/"
    },
    "pos": "n",
    "rootIds": [
      "cor"
    ],
    "cefr": "B1",
    "frequencyRank": 4000,
    "difficulty": 2,
    "gloss": "一致，协议；（音乐）和弦",
    "decomposition": [
      {
        "form": "ac",
        "lemma": "ad-（向、朝）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝…靠拢"
      },
      {
        "form": "cord",
        "lemma": "cor / cordis",
        "type": "root",
        "lang": "latin",
        "coreImage": "心脏·心"
      }
    ],
    "morphemeGloss": "ac-(拉丁 ad- 在 c 前同化为 ac-「向、朝」) + cord-(心)：两颗心靠向一处 → 意见、意愿一致 → 一致；把一致写成条文 → 协议；音高向一处靠 → 和弦",
    "mnemonic": "谈判桌上双方代表同时把笔搁下点头，四只手在同一页协议上签字——心( cord )朝同一处靠( ad )，签下的就是 accord",
    "examples": [
      {
        "en": "After months of negotiation the two governments finally signed a peace accord.",
        "zh": "经过数月谈判，两国政府最终签署了一项和平协议。"
      }
    ],
    "collocations": [
      "a peace accord",
      "in accord with",
      "of one's own accord",
      "a trading accord"
    ],
    "synonyms": [
      "agreement",
      "treaty",
      "pact",
      "harmony"
    ],
    "antonyms": [
      "disagreement",
      "discord"
    ],
    "cognates": [
      "record",
      "discord",
      "core",
      "cordial"
    ],
    "irregularities": [
      "root-teaching-required：accord 是 cor「心」根 B1 名词入口——ac-(= ad 向) + cord(心) 把“协议、一致”还原成“心往一处靠”，学生抓住“心向一处 = 一致”，再看 discord(dis- 分开 + cord 心 → 心不往一处 = 不和) 正好成对，accord/discord 一次讲清。",
      "台账核对：accord 台账 pos=n、cefr=B1，逐字照抄；本组取名词主干义「一致、协议」（另有和弦、协调义）。",
      "词源引文：cache 原文 root *ḱerd-，Middle English accord < Old French acort / acorder（acorder 的名词化）；ad- + cor「心」的结构由 cor「心」根与 *ḱerd- 词源链支撑。",
      "形近排除：accord 的 -ord 与 ordin「顺序」根（ordinary/coordinate）字面相近但异源——accord 是「心向一处」，不是「排进顺序」，不互列 cognates。",
      "词频注记：frequencyRank 4000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'accord'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wikidata lexeme|L5390}}\n{{root|en|ine-pro|*ḱerd-}}\nFrom {{inh|en|enm|accord}}, from {{der|en|fro|acort}}, from {{m|fro|acorder}} (see [[#Etymology 2|verb below]]).<ref>{{R:MED Online|entry=accō̆rd|pos=n|id=MED289}}</ref><ref>{{R:OED Online|pos=n|id=3835341814}}</ref>\n\n====Noun====\n{{en-noun|~}}\n\n# Agreement of opinion, will, or action.\n#* {{RQ|en|KJV|ACT|1:14|passage=These all continued with one '''accord''' in prayer and supplication, with the women, and Mary the mother of Iesus, and with his brethen.}}\n#* {{RQ:Bacon Henry 7|passage=a mediator of an '''accord''' and peace between them}}\n# {{lb|en|music}} Agreement in [[pitch]] and [[tone]]; [[harmony]], musical [[concord]].\n#* {{quote-book|en|year=17th century|title=The Self-Subsistence of the Soul|author=[[w:John Davies (poet)|Sir John Davies]]|passage=Those sweet '''accords''' are even the angels' lays.}}\n#* {{quote-book|en|1917|{{w|Aleister Crowley}}|Moonchild|publisher=Weiser|year_published=2010||146|In a languid and mysterious chant Sister Clara raised her voice, and her acolytes kept '''accord''' on their mandolines {{...}}.}}\n# Agreement or harmony of things in general.\n#: {{ux|en|the '''accord''' of light and shade in painting}}\n# {{lb|en|countable|perfumery}} A distinctive mixture of [[fragrance]]s or the [[odor]] thereof.\n#* {{quote-book|en|year=2010|author=Daphna Havkin-Frenkel; Faith C. Belanger|title=Handbook of Vanilla Science and Technology|publisher=John Wiley & Sons|isbn=9781444329377\n|text=Oriental fragrances often incorporate an '''accord''' referred to as amber. It is a perfumery '''accord''' using vanilla, olibanum, balsamic resins, and citrus to varying degrees.}}\n#* {{quote-book|en|year=2010|author=Luca Turin; Tania Sanchez|title=Perfumes: The A–Z Guide|publisher=Profile Books|isbn=9781847651525|page=22|pageurl=https://books.google.com/books?id=8a-Q0uZU9o8C&lpg=PA233&dq=%22oud%22%20perfume&hl=fr&pg=PA22#v=onepage&q=accord&f=false|text=Fougères are built on an '''accord''' between lavender and coumarin, with every conceivable variation and elaboration.}}\n#* {{quote-book|en|year=2016|author=Valerie Ann Worwood|title=The Complete Book of Essential Oils and Aromatherapy{{...|, Revised and Expanded: Over 800 Natural, Nontoxic, and Fragrant Recipes to Create Health, Beauty, and Safe Home and Work Environments}}|publisher=New World Library|isbn=9781608684267|page=450\n|text='''Accord''' is the perfumer's word for a perfume formulation that can be incorporated into any perfume calling for a particular note.}}\n# {{lb|en|legal}} An agreement between parties in [[controversy]], by which satisfaction for an injury is [[stipulated]], and which, when [[executed]], prevents a lawsuit.\n#* {{RQ:Blackstone Commentaries|passage='''Accord''' is a satisfaction agreed upon between the party injuring and the party injured ; which , when performed , is a bar of all actions upon this account}}\n# {{lb|en|international law}} An international agreement.\n#: {{ux|en|The Geneva '''Accord''' of 1954 ended the French-Indochinese War.}}\n# Voluntary or spontaneous impulse to act.\n#: {{ux|en|Nobody told me to do it. I did it of my own '''accord'''.}}\n#* {{RQ|en|KJV|LEV|25:5|passage=That which groweth of its own '''accord''' of thy harvest thou shalt not reap.}}\n\n=====Synonyms=====\n* {{sense|concurrence of opinion}} {{l|en|consent}}, {{l|en|assent}}\n* {{sense|international agreement}} {{l|en|treaty}}\n\n=====Derived terms=====\n* {{l|en|in accord}}\n* {{l|en|of one's own accord}}\n* {{l|en|with one accord}}\n\n=====Related terms=====\n* {{l|en|bon-accord}}\n* {{l|en|chord}}\n\n=====Translations=====\n{{trans-top-see|agreement or concurrence of opinion|motu proprio}}\n* Amharic: {{t|am|ስምምነት}}\n* Antigua and Barbuda Creole English: {{t|aig|abaata}}\n* Arabic: {{t|ar|تَفَاهُم|m}}\n* Belarusian: {{t|be|пагадне́нне|n}}\n* Bengali: {{t+|bn|সামঞ্জস্য}}\n* Bulgarian: {{t+|bg|съгла́сие|n}}\n* Cebuano: {{t|ceb|panaghiuyon}}\n* Czech: {{t+|cs|souhlas|m}}\n* Esperanto: {{t|eo|akordo}}\n* Estonian: {{t|et|kokkulepe}}\n* Finnish: {{t+|fi|sopusointu}}\n* French: {{t+|fr|entente|f}}\n* German: {{t+|de|Übereinstimmung|f}}, {{t+|de|Einvernehmen|n}}, {{t+|de|Übereinkommen|n}}, {{t+|de|Übereinkunft|f}}\n* Hebrew: {{t+|he|הֶסְכֵּם|m|tr=heskem}}\n* Hindi: {{t+|hi|समझौता|m}}\n* Ido: {{t+|io|akordo}}\n* Indonesian: {{t+|id|sepakat|alt=kesepakatan}}, {{t+|id|setuju|alt=persetujuan}}\n* Interlingua: {{t|ia|accordo}}\n* Italian: {{t+|it|accordo|m}}\n* Japanese: {{t+|ja|合意|tr=ごうい, gōi}}\n* Korean: {{t|ko|협정}}\n* Macedonian: {{t|mk|слога|f}}, {{t|mk|сложност|f}}\n* Naga:\n*: Khiamniungan Naga: {{t|kix|thòlòuh-îe}}\n* Polish: {{t+|pl|porozumienie|n}}\n* Portuguese: {{t+|pt|acordo|m}}\n* Romanian: {{t+|ro|acord|n}}, {{t+|ro|înțelegere|f}}\n* Russian: {{t+|ru|согла́сие|n}}\n* Spanish: {{t+|es|acuerdo|m}}, {{t+|es|convenio|m}}\n* Ukrainian: {{t|uk|зго́да|f}}\n{{trans-bottom}}\n\n{{trans-top|harmony of sounds}}\n* Belarusian: {{t|be|ако́рд|m}}, {{t+|be|гармо́нія|f}}\n* Bengali: {{t+|bn|সামঞ্জস্য}}\n* Bulgarian: {{t+|bg|ако́рд|m}}, {{t+|bg|хармо́ния|f}}\n* Dutch: {{t+|nl|akkoord|n}}\n* Finnish: {{t+|fi|harmonia}}\n* German: {{t+|de|Akkord|m}}\n* Hindi: {{t+|hi|समझौता|m}}\n* Korean: {{t+|ko|일치}}\n* Polish: {{t+|pl|akord}}\n* Russian: {{t+|ru|акко́рд|m}}, {{t+|ru|гармо́ния|f}}\n* Ukrainian: {{t+|uk|ако́рд|m}}, {{t+|uk|гармо́нія|f}}\n{{trans-bottom}}\n\n{{trans-top-see|agreement, harmony, or just correspondence|agreement}}\n* Bengali: {{t+|bn|সামঞ্জস্য}}\n* Bulgarian: {{t+|bg|съгла́сие|n}}, {{t+|bg|мир|m}}, {{t+|bg|хармо́ния|f}}\n* German: {{t+|de|Abstimmung|f}}, {{t+|de|Einklang|m}}, {{t+|de|Harmonie|f}}, {{t+|de|Übereinstimmung|f}}\n* Hindi: {{t+|hi|समझौता|m}}\n* Macedonian: {{t|mk|согласност|f}}\n* Russian: {{t+|ru|согла́сие|n}}, {{t+|ru|гармо́ния|f}}\n* Ukrainian: {{t+|uk|гармо́нія|f}}\n{{trans-bottom}}\n\n{{trans-top-see|voluntary or spontaneous impulse to act|motu proprio}}\n* Spanish: {{t|es|[[iniciativa]] [[propia]]|f}}, {{t|es|[[voluntad]] [[propia]]|f}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/accord",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "discord",
    "surface": "discord",
    "ipa": {
      "uk": "/ˈdɪskɔːd/",
      "us": "/ˈdɪskɔɹd/"
    },
    "pos": "n",
    "rootIds": [
      "cor"
    ],
    "cefr": "B1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "不和，纷争；不协和音",
    "decomposition": [
      {
        "form": "dis",
        "lemma": "dis-（分开、否定）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "分开两边"
      },
      {
        "form": "cord",
        "lemma": "cor / cordis",
        "type": "root",
        "lang": "latin",
        "coreImage": "心脏·心"
      }
    ],
    "morphemeGloss": "dis-(拉丁 dis-「分开、相离」) + cord-(心)：心往两处分 → 意见、感情不一致 → 不和、纷争；音高各走各的 → 不协和音",
    "mnemonic": "乐队排练时小提琴和长笛各拉各的调，指挥摔了指挥棒——两颗心 cord 分开 dis，台上台下全是 discord",
    "examples": [
      {
        "en": "The partner's sudden exit plunged the ruling coalition into discord over who should lead.",
        "zh": "合伙人的突然退出让执政联盟陷入由谁领导的纷争。"
      }
    ],
    "collocations": [
      "family discord",
      "sow discord",
      "a note of discord",
      "domestic discord"
    ],
    "synonyms": [
      "disagreement",
      "conflict",
      "strife",
      "disharmony"
    ],
    "antonyms": [
      "accord",
      "harmony",
      "concord"
    ],
    "cognates": [
      "record",
      "accord",
      "core",
      "cordial"
    ],
    "irregularities": [
      "root-teaching-required：discord 是 cor「心」根 B1 名词入口——cache 词源原文明写 Latin discordia < discors = dis-(apart 分开) + cor(cordis, heart 心)，“不和”就是“心分开”，与 accord(ac- 向 + cord 心 → 心向一处 → 一致) 构成正反一对，本根两词同屏讲授效率最高。",
      "台账核对：discord 台账 pos=n、cefr=B1，逐字照抄；本组取名词义「不和、纷争」。",
      "词源引文：cache 原文 from Latin discordia, from Latin discors「disagreeing, disagreement」, from dis-「apart」 + cor「cor, cordis, heart」——dis + cor 的字面义直接写在引文里，本根铁证。",
      "语义易混：discord 指关系或意见的失和（音乐语境指不协和音），不是 describe/discourse 那类词；动词 discord 同源同义。",
      "词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'discord'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*ḱerd-}}\nCirca 1230, {{inh|en|enm|descorde}}, {{m|enm|discorde}}; from {{der|en|xno|-}}, {{der|en|fro|descort}} (derivative of {{m|fro|descorder}}), {{m|fro|descorde||disagreement}}; from {{der|en|la|discordia}}, from {{m|la|discors||disagreeing, disagreement}}, from {{m|la|dis-||apart}} + {{m|la|cor|cor, cordis|heart}}.\n\nVerb derives from {{inh|en|enm|discorden}}, from {{der|en|xno|-}}, {{der|en|fro|descorder}}, from {{der|en|la|discordāre}}, from ''discord-'', as above.\n\n====Noun====\n{{en-noun|~}}\n\n# Lack of [[concord]], [[agreement]], [[harmony]]; [[disaccord]].\n#* {{RQ|en|KJV|PRO|6:19|passage=A false witnesse that speaketh lies; and him that soweth '''discord''' among brethren.}}\n#* {{RQ:Burke Works|volume=III|title=Speech on Moving Resolutions for Conciliation with America|date=22 March 1775|page=31|passage=The proposition is peace. Not peace through the medium of war; not peace to be hunted through the labyrinth of intricate and endless negotiations; not peace to arise out of universal '''discord''', fomented from principle, in all parts of the empire; {{...}}}}\n# [[tension|Tension]] or [[strife]] resulting from a lack of agreement; [[dissension]].\n# Any [[harsh]] noise, or confused mingling of sounds.\n#* {{RQ:Bacon Sylva Sylvarum|edition=3rd|century=VII|para=700|page=173|passage={{...}} For a '''Diſcord''' it ſelfe is but a Harſhneſſe of Diuers Sounds Meeting.}}\n#* {{quote-journal|en|year=1899|month=Mar|author=w:Joseph Conrad|title=w:The Heart of Darkness|journal=w:Blackwood's Edinburgh Magazine|volume=CLXV|issue=|publisher=The Leonard Scott Publishing Company|page=487|passage=A complaining clamour, modulated in savage '''discords''', filled our ears.}}\n# {{lb|en|music}} An [[inharmonious]] combination of simultaneously sounded tones; a [[dissonance]].\n\n=====Derived terms=====\n{{col|en|discordful|Discordian|discordous|apple of discord}}\n\n=====Related terms=====\n* {{l|en|discordant}}\n* {{l|en|Discordianism}}\n\n=====Translations=====\n{{trans-top|lack of concord, agreement, harmony; disaccord}}\n* Albanian: {{t+|sq|mosmarrëveshje|f}}\n* Azerbaijani: {{t|az|nifaq}}\n* Bulgarian: {{t+|bg|несъгласие|n}}, {{t+|bg|разногласие|n}}\n* Catalan: {{t+|ca|discòrdia|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|不調和}}, {{t+|cmn|不和}}\n* Dutch: {{t+|nl|onenigheid|f}}\n* Esperanto: {{t|eo|malakordo}}\n* Finnish: {{t+|fi|epäsopu}}, {{t+|fi|eripura}} {{qualifier|general}}; {{t+|fi|soraääni}} {{qualifier|individual}}\n* French: {{t+|fr|discorde|f}}, {{t+|fr|désaccord|m}}\n* Galician: {{t|gl|discordia|f}}\n* German: {{t+|de|Uneinigkeit|f}}, {{t+|de|Streit|m}}\n* Gothic: {{t|got|𐍄𐍅𐌹𐍃𐍃𐍄𐌰𐍃𐍃|f}}\n* Greek: {{t+|el|διχόνοια|f}}, {{t+|el|διάσταση|f}}, {{t+|el|έριδα|f}}\n* Hindi: {{t+|hi|कलह|m}}, {{t+|hi|फूट}}\n* Irish: {{t|ga|imreas|m}}\n* Italian: {{t+|it|discordia|f}}, {{t+|it|dissenso|m}}, {{t+|it|zizzania|f}}\n* Japanese: {{t+|ja|不調和|tr=ふちょうわ, fuchōwa}}, {{t+|ja|不和|tr=ふわ, fuwa}}\n* Korean: {{t|ko|불협화음}}, {{t+|ko|부조화(不調和)}}\n* Latin: {{t|la|dissensus|m}}\n* Malayalam: {{t+|ml|ഭിന്നത}}, {{t|ml|വിയോജിപ്പ്}}\n* Old English: {{t|ang|unġeþwǣrnes|f}}\n* Polish: {{t+|pl|niezgoda|f}}\n* Portuguese: {{t+|pt|discórdia|f}}\n* Romanian: {{t+|ro|discordie|f}}\n* Russian: {{t+|ru|разногла́сие|n}}, {{t+|ru|разла́д|m}}, {{t+|ru|несогла́сие|n}}\n* Scottish Gaelic: {{t|gd|mì-chòrdadh|m}}, {{t|gd|eas-aonta|m}}, {{t|gd|eadar-chasaideachd|f}}\n* Spanish: {{t+|es|discordia|f}}, {{t|es|desencuentro|m}}\n* Swedish: {{t+|sv|missämja|c}}, {{t+|sv|oenighet|c}}, {{t+|sv|split|n}}\n* Turkish: {{t+|tr|anlaşmazlık}}, {{t+|tr|ihtilaf}}\n* Walloon: {{t+|wa|bisbrouye|f}}\n* Welsh: {{t+|cy|anghydfod|m}}, {{t+|cy|anghytundeb|m}}, {{t|cy|anghytgord|m}}\n{{trans-bottom}}\n\n{{trans-top|tension or strife resulting from a lack of agreement; dissension}}\n* Azerbaijani: {{t|az|nifaq}}\n* Bulgarian: {{t+|bg|раздо́р|m}}\n* Dutch: {{t+|nl|tweedracht|f}}\n* Esperanto: {{t|eo|malakordo}}\n* Finnish: {{t+|fi|epäsopu}}, {{t+|fi|eripura}}\n* French: {{t+|fr|discorde|f}}, {{t+|fr|dispute|f}}, {{t+|fr|dissension|f}}\n* German: {{t+|de|Zwietracht|f}}\n* Gothic: {{t|got|𐌼𐌹𐍃𐍃𐌰𐌵𐌹𐍃𐍃|f}}\n* Greek: {{t+|el|διαμάχη|f}}\n*: Ancient Greek: {{t|grc|διαφορά}}, {{t|grc|ἔρις|f}}\n* Hindi: {{t+|hi|अनबन|f}}\n* Irish: {{t|ga|imreas|m}}\n* Italian: {{t+|it|discordia|f}}, {{t+|it|dissenso}}\n* Latin: {{t|la|dissensus|m}}\n* Old English: {{t|ang|unġeþwǣrnes|f}}\n* Portuguese: {{t+|pt|discórdia|f}}\n* Romanian: {{t+|ro|discordie|f}}\n* Russian: {{t+|ru|раздо́р|m}}, {{t+|ru|рознь|f}}, {{qualifier|colloquial}} {{t+|ru|нелады́|m-p}}\n* Scottish Gaelic: {{t|gd|mì-chòrdadh|m}}, {{t|gd|eas-aonta|m}}\n* Spanish: {{t+|es|discordia|f}}\n* Tocharian B: {{t|txb|ysalye}}\n* Turkish: {{t+|tr|anlaşmazlık}}, {{t|tr|fikir ayrılığı}}\n* Welsh: {{t+|cy|cynnen|f}}\n{{trans-bottom}}\n\n{{trans-top|any harsh noise, or confused mingling of sounds}}\n* Dutch: {{t+|nl|kabaal|n}}\n* Finnish: {{t+|fi|riitasointu}}, {{t+|fi|soraääni}}\n* German: {{t+|de|Missklang|m}}, {{t+|de|Lärm|m}}\n* Italian: {{t+|it|dissonanza|f}}\n* Portuguese: {{t+|pt|discórdia|f}}\n* Turkish: {{t+|tr|ahenksizlik}}\n* Welsh: {{t|cy|anghytgord|m}}, {{t|cy|anghyseinedd|m}}\n{{trans-bottom}}\n\n{{trans-top|music: an inharmonious combination of simultaneously sounded tones; a dissonance}}\n* Bulgarian: {{t+|bg|дисонанс|m}}\n* Catalan: {{t|ca|dissonància|f}}\n* Dutch: {{t+|nl|kakofonie|f}}\n* Finnish: {{t+|fi|riitasointu}}\n* French: {{t+|fr|dissonance|f}}\n* German: {{t+|de|Dissonanz|f}}, {{t+|de|Kakophonie|f}}\n* Greek: {{t+|el|δυσαρμονία|f}}, {{t+|el|παραφωνία|f}}\n* Italian: {{t+|it|dissonanza|f}}\n* Japanese: {{t+|ja|不協和音|tr=ふきょうわおん, fukyōwaon}}\n* Polish: {{t+|pl|kakofonia|f}}\n* Portuguese: {{t+|pt|discórdia|f}}\n* Russian: {{t+|ru|диссона́нс|m}}\n* Swedish: {{t+|sv|dissonans|c}}\n* Telugu: {{t+|te|అపస్వరము}}\n* Turkish: {{t+|tr|kakofoni}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|intransitive|archaic}} To [[disagree]]; to fail to agree or [[harmonize]]; [[clash]].\n#* {{RQ:Bacon Sylva Sylvarum|edition=3rd|century=III|para=227|page=62|passage={{...}} Sometimes the one Iarring and '''diſcording''' with the other, and making a Confuſion; {{...}}}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/discord",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "core",
    "surface": "core",
    "ipa": {
      "uk": "/kɔː/",
      "us": "/koː/"
    },
    "pos": "n",
    "rootIds": [
      "cor"
    ],
    "cefr": "B1",
    "frequencyRank": 1100,
    "difficulty": 1,
    "gloss": "核心，要点；（水果的）核",
    "decomposition": [
      {
        "form": "cor",
        "lemma": "cor / cordis",
        "type": "root",
        "lang": "latin",
        "coreImage": "心脏·心"
      }
    ],
    "morphemeGloss": "cor(心、中心)：一颗心之所在即最中间、最要紧处 → 核心、要点；果实最里层的中心 → 果核",
    "mnemonic": "啃完苹果手里剩下一圈硬芯——整颗果实绕着它长，咬掉它苹果就散架；团队里那个被大家围着转的人，就是 cor(心) 的 core",
    "examples": [
      {
        "en": "To reach the core of the argument, strip away the examples and ask what claim actually remains.",
        "zh": "要触及论证的核心，就把例子剥掉，问一问究竟还剩下什么主张。"
      }
    ],
    "collocations": [
      "the core of the matter",
      "core values",
      "an apple core",
      "core curriculum"
    ],
    "synonyms": [
      "heart",
      "center",
      "essence",
      "nucleus"
    ],
    "antonyms": [
      "surface",
      "periphery",
      "margin"
    ],
    "cognates": [
      "record",
      "accord",
      "discord",
      "cordial"
    ],
    "irregularities": [
      "root-teaching-required：core 是 cor「心」根 B1 名词入口——“核心”就是“心之所在”，与 record(记于心)、cordial(发自内心) 同一个 cor；学生先建立 cor = 心/中心的意象，再理解“事物的心 = 要点、果核”就是自然引申。",
      "词源存疑（needs-review）：cache 原文明写 core 的中心义 origin「obscure and uncertain」——可能来自日耳曼源 *cor，也可能借自古法语 cuer < 拉丁 cor「heart」（亦有 corpus「body」一说）；本组按台账与任务书把 core 归入 cor「心」教学族，词源结论留证据层人工核定。",
      "台账核对：core 台账 pos=n、cefr=B1，逐字照抄；本组取名词义「核心、要点、果核」。",
      "形近排除：core 与词首 cor-(record/discord) 同形——前者是可自由使用的语素“心、核心”，后者是黏着词根；与 corse 无关。",
      "词频注记：frequencyRank 1100 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'core'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{ety|en|id=central part|:inh|enm:core}}\nFrom {{inh|en|enm|core}}, {{m|enm|kore}}, {{m|enm|coor|t=apple-core, pith}}, of {{unc|en|title=obscure and uncertain|nocap=1}} origin. Possibly of native English origin, from {{inh|en|ang|*cor}}, related to {{cog|ang|*coruc}}, {{m|ang|*corc|pos=diminutive}} (> {{cog|enm|cork}}, {{m|enm|crok|t=core of an apple or other fruit, heart of an onion}}) and {{noncog|ang|corn|t=seed\", also \"grain}}; or alternatively perhaps from {{cog|fro|cuer||heart}}, from {{cog|la|cor||heart}}; or from {{cog|fro|cors||body}}, from {{cog|la|corpus||body}}. Compare also {{noncog|enm|colk}}, {{m|enm|coke}}, {{m|enm|coll|t=the heart or centre of an apple or onion, core}}, {{noncog|nl|kern|t=core}}, {{noncog|de|Kern|t=core}}. See also {{l|en|heart}}, {{l|en|corpse}}.\n\nCompare typologically {{m+|ru|серде́чник}}, {{m|ru|сердцеви́на}}) (akin to {{m|ru|се́рдце}}, cognate with {{m|en|heart}}, {{m+|la|cor}}).\n\n====Noun====\n{{en-noun|~}}\n\n# {{n-g|In general usage}}, an essential part of a thing surrounded by other essential things.\n#: {{syn|en|corpus}}\n## The central part of a [[fruit]], containing the [[kernels]] or [[seeds]].\n##: {{ux|en|the '''core''' of an apple or quince}}\n## The [[heart]] or inner part of a physical thing.\n##* {{quote-journal|1=en|date=2013-03|author=Nancy Langston|volume=101|issue=2|page=98|magazine=w:American Scientist|title=Mining the Boreal North|url=http://www.americanscientist.org/issues/pub/2013/2/mining-the-boreal-north|passage=Reindeer are well suited to the taiga’s frigid winters. They can maintain a thermogradient between body '''core''' and the environment of up to 100 degrees, in part because of insulation provided by their fur, and in part because of counter-current vascular heat exchange systems in their legs and nasal passages.|archiveurl=https://web.archive.org/web/20160413161452/http://www.americanscientist.org/issues/pub/2013/2/mining-the-boreal-north|archivedate=13 April 2016}}\n## {{senseid|en|anatomical core muscles}} {{C|en|Body parts}} The {{w|Core (anatomy)|anatomical core}}, [[muscle]]s which bridge [[abdomen]] and [[thorax]].\n## The [[center]] or inner part of a [[space]] or [[area]].\n##* {{RQ:Raleigh Historie of the World\n|passage=the '''core''' of the square}}\n# The most important part of a thing or aggregate of things wherever located and whether of any determinate location at all; the [[essence]].\n#: {{ux|en|the '''core''' of a subject}}\n#* {{quote-journal|1=en|date=May 24, 2012|author=Nathan Rabin|work=The Onion AV Club|title=Film: Reviews: Men In Black 3|url=http://www.avclub.com/articles/men-in-black-3,75576/|passage=Jones’ sad eyes betray a pervasive pain his purposefully spare dialogue only hints at, while the perfectly cast Brolin conveys hints of playfulness and warmth while staying true to the craggy stoicism at the character’s '''core'''.|archiveurl=https://web.archive.org/web/20130814040040/http://www.avclub.com/articles/men-in-black-3,75576/|archivedate=14 August 2013}}\n#* {{quote-journal|en|year=2018|author=Clarence Green; James Lambert|title=Advancing disciplinary literacy through English for academic purposes: Discipline-specific wordlists, collocations and word families for eight secondary subjects|journal=Journal of English for Academic Purposes|volume=35|doi=https://doi.org/10.1016/j.jeap.2018.07.004|page=107|text=General vocabulary is often defined as a common '''core''' of English words and operationalized as the most frequent words in a balanced and representative corpus of English.}}\n## {{n-g|A technical term for [[classification]] of things denoting those parts of a category that are most easily or most likely understood as within it.}}\n### {{lb|en|botany}} The main and most diverse [[monophyletic]] group within a [[clade]] or taxonomic group.\n### {{lb|en|game theory}} The [[set]] of [[feasible]] [[allocation]]s that cannot be improved upon by a [[subset]] (a [[coalition]]) of the [[economy]]'s [[agent]]s.\n## {{lb|en|art}} A thematic [[aesthetic]]; objects related to a specific topic\n##: {{ux|en|Photographs of cottage'''core''' focuses on countrysides or forests.}}\n# {{n-g|particular parts of technical [[instrument]]s or [[machine]]s essential in function:}}\n## {{senseid|en|major part of a mold}} {{lb|en|engineering|manufacturing}} The portion of a [[mold]] that creates a [[cavity]] or [[impression]] within the part ([[casting]] or molded part) or that makes a hole in or through the part.\n##: {{cot|en|cavity|id=major part of a mold}}\n## {{lb|en|computing|informal|historical}} {{ellipsis of|en|core memory|t=[[magnetic]] [[data]] [[storage]]}}.\n## {{senseid|en|Q591707}} {{lb|en|computer hardware}} An individual computer [[processor]], in the sense when several processors (called cores or [[CPU core]]s) are plugged together in one single [[integrated circuit]] to work as one (called a multi-core processor).\n##: {{ux|en|I wanted to play a particular computer game, which required I buy a new computer, so while the game said it needed at least a dual-'''core''' processor, I wanted my computer to be a bit ahead of the curve, so I bought a quad-'''core'''.}}\n## {{lb|en|engineering}} The material between surface materials in a structured [[composite]] [[sandwich]] material.\n##: {{ux|en|a floor panel with a Nomex honeycomb '''core'''}}\n## {{lb|en|engineering|nuclear physics}} The inner part of a [[nuclear reactor]], in which the [[nuclear reaction]] takes place.\n##* {{quote-book|en|author=w:Tom Clancy|chapter=The Eighth Day: Friday, 10 December|title=w:The Hunt for Red October|location=Annapolis, Maryland|publisher={{w|United States Naval Institute#Naval Institute Press|Naval Institute Press}}|year=1984|pages=194–195|isbn=0-425-13351-6|text=In the engine room, the changing angle dropped the melted '''core''' to the deck.  The hot mass attacked the steel deck first, burning through that, then the titanium of the hull.  Five seconds later the engine room was vented to the sea.}}\n## {{lb|en|military}} The central [[fissile]] portion of a [[fission weapon]].\n##: {{ux|en|In a hollow-'''core''' design, neutrons escape from the '''core''' more readily, allowing more fissile material to be used (and thus allowing for a greater yield) while still keeping the '''core''' subcritical prior to detonation.}}\n## A piece of [[ferromagnetic]] material (e.g., soft [[iron]]), inside the [[winding]]s of an [[electromagnet]], that channels the [[magnetic field]].\n## {{lb|en|printing}} A hollow [[cylindrical]] piece of [[cardboard]] around which a [[web]] of [[paper]] or [[plastic]] is [[wind|wound]].\n# {{n-g|Hence particular parts of a subject studied or examined by technical operations, likened by position and [[practical]] or {{w|structural robustness}} to [[kernel]]s, cores in the general sense above.}}\n## {{lb|en|medicine}} A tiny sample of organic material obtained by means of a fine-needle [[biopsy]].\n## The bony process which forms the central [[axis]] of the [[horn]]s in many animals.\n## A [[disorder]] of [[sheep]] caused by [[worm]]s in the [[liver]].\n##* {{quote-book|en|year=1750|author=William Ellis|title=Modern Husbandry or Practice of Farming|passage=[the skin of the sheep] is clear from '''cores''' and jogs under the jaws.}}\n## {{lb|en|biochemistry}} The central part of a [[protein]]'s structure, consisting mostly of [[hydrophobic]] [[amino acid]]s.\n## A cylindrical sample of [[rock]] or other materials obtained by core drilling.\n## {{lb|en|physics}} An [[atomic nucleus]] plus inner [[electron]]s (i.e., an [[atom]], except for its [[valence electron]]s).\n\n=====Synonyms=====\n* {{sense|The most important part of a thing}} {{l|en|crux}}, {{l|en|gist}}; See also [[Thesaurus:gist]]\n\n=====Hyponyms=====\n* {{sense|central part of fruit}} {{l|en|apple core}}\n* {{sense|inner part of a physical thing}} {{l|en|bifacial core}}\n* {{sense|cylindrical sample}} {{l|en|drill core}}\n\n=====Derived terms=====\n{{col|en|title=Terms derived from ''core'' (noun)|clustercore|coregasm|corehole|coremaker|coremaking|coreness|coreset|coreshine|corestone|coreward|decacore|decore|horncore|intercore|microcore|minicore|nightcore|octacore|octocore|precore|traumacore|upcore\n|core-level| tortoise core|Universal Core Syllable Condition\n|coreblowing|core belief\n|coreless\n|corelet\n|corium|peeler core\n|demon core|absorbent core|underconsumption core\n|downcore\n|cable core\n|core business|central core disease\n|core update\n|ferrite core\n|dual-core\n|gas core,gas-core\n|hardcore\n|hexacore\n|hollow core,hollow-core\n|liquid core,liquid-core\n|manycore\n|millicore||galactic core\n|multi-core,multicore\n|nanocore|core day|core competence\n|noncore\n|nuclear reactor core\n|quad-core\n|quadcore|corebox|corecore|corification\n|reactor core\n|softcore\n|solid-core\n|unicore\n|core competency\n|core constituency\n|core constituent\n|core curriculum\n|core drill\n|core drilling\n|core dump\n|core hole\n|core hours\n|core inflation\n|core lane\n|core lock\n|core memory\n|core rope memory\n|core sample\n|core temperature\n|magnetic core memory\n|computer core|core city|core course|core eudicot|core locked|core loop|core loss|core print|core switch|core time|dump core|ferrite core memory|foam core|hard-core|ice core|inner core|J-core|memory core|metropolitan core|molecular core|open core|outer core|rotten to the core|Singaporean core|soft-core|to the core|water core}}\n\n=====Descendants=====\n* {{desc|mul|core eudicots|core Malvales}}\n\n=====Translations=====\n{{trans-top|central part of fruit, containing the kernels or seeds}}\n* Afrikaans: {{t|af|stronk|s}}\n* Arabic: {{t|ar|نِوَاة|f}}\n* Aromanian: {{t|rup|njedz|n}}, {{t|rup|njedzu}}\n* Azerbaijani: {{t|az|koşək}}, {{t|az|eşələk}}\n* Catalan: {{t|ca|caluix|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|核|tr=hé}}\n* Czech: {{t|cs|jaderník|m}}, {{t+|cs|ohryzek|m}}\n* Dutch: {{t+|nl|klokhuis|n}}\n* Esperanto: {{t+|eo|kerno}}\n* Finnish: {{t+|fi|siemenkota}} {{q|botany}}, {{t+|fi|kara}} {{q|leftover}}\n* French: {{t+|fr|trognon|m}}, {{t+|fr|noyau|m}}, {{t+|fr|cœur|m}}\n* German: {{t+|de|Kerngehäuse|m}}\n*: Alemannic German: {{t|gsw|Bëtzgi|n}}\n* Greek: {{t+|el|πυρήνας|m}}\n* Hawaiian: {{t|haw|ʻīkoi}} {{q|of pandanus, breadfruit}}\n* Hebrew: {{t+|he|ליבה|f|tr=libá}}\n* Hindi: {{t+|hi|गूदा|m}}\n* Hungarian: {{t+|hu|magház}}, {{t+|hu|csutka}}\n* Irish: {{t+|ga|croí|m}}\n* Italian: {{t+|it|nocciolo|m}}\n* Japanese: {{t|ja|仲核|tr=ちゅうかく, chūkaku}}, {{t+|ja|芯|tr=しん, shin}}, {{t|ja|果心|tr=かしん, kashin}}\n* Korean: {{t+|ko|중심부}}, {{t+|ko|심}}\n* Latvian: {{t|lv|serde}}\n* Lithuanian: {{t|lt|šerdis}}\n* Māori: {{t|mi|hune}} {{qualifier|of breadfruit}}\n* Middle English: {{t|enm|colk}}, {{t|enm|core}}\n* Norwegian:\n*: Bokmål: {{t+|nb|kjerne|m}}\n*: Nynorsk: {{t|nn|kjerne|m}}\n* Persian: {{t+|fa|هسته|tr=haste}}, {{t|fa|مغزه|tr=maġze}}\n* Polish: {{t+|pl|gniazdo nasienne|n}}, {{t+|pl|ogryzek|m}}\n* Portuguese: {{t+|pt|caroço}}\n* Quechua: {{t+|qu|sunqu}}\n* Romanian: {{t+|ro|miez|n}}\n* Russian: {{t+|ru|ядро́|n}}, {{t+|ru|сердцеви́на|f}}\n* Samoan: {{t|sm|fune}} {{qualifier|of breadfruit}}\n* Scottish Gaelic: {{t|gd|eitean|m}}\n* Serbo-Croatian: {{t+|sh|jezgra|f}}\n* Spanish: {{t+|es|corazón|m}}, {{t+|es|tuétano|m}}, {{t+|es|carozo|m}} {{qualifier|of corn}}, {{t+|es|corozo|m}} {{qualifier|of corn}}, {{t+|es|tútano|m}} {{qualifier|desus.}}, {{t|es|güito|m}}\n* Swedish: {{t+|sv|kärnhus|n}}\n* Tahitian: {{t|ty|hune}} {{qualifier|of breadfruit}}\n* Tongan: {{t|to|fune}} {{qualifier|of breadfruit}}\n* Turkish: {{t+|tr|eşelek}}\n*: Ottoman Turkish: {{t|ota|گوبك|tr=göbek}}\n* Ukrainian: {{t+|uk|ядро́|n}}, {{t|uk|осе́рдя|n}}\n* Vietnamese: {{t+|vi|lõi}}, {{t+|vi|tâm}}\n{{trans-bottom}}\n\n{{trans-top|heart of a thing}}\n* Bulgarian: {{t+|bg|сърцеви́на|f}}\n* Catalan: {{t+|ca|cor|m}}, {{t+|ca|nucli|m}}\n* Czech: {{t+|cs|jádro|n}}\n* Dutch: {{t+|nl|kern|m}}, {{t+|nl|binnenste|n}}\n* Esperanto: {{t+|eo|kerno}}\n* Finnish: {{t+|fi|ydin}}\n* French: {{t+|fr|cœur|m}}\n* German: {{t+|de|Kern|m}}\n* Hebrew: {{t+|he|ליבה|f|tr=libá}}, {{t+|he|לב|m|tr=lev}}\n* Italian: {{t+|it|nocciolo|m}}, {{t+|it|cuore|m}}\n* Māori: {{t|mi|nganga}} {{qualifier|of a boil}}, {{t|mi|nape}} {{qualifier|of a boil}}, {{t|mi|whatu}} {{qualifier|of a boil or abscess.}}, {{t|mi|uho}}\n* Middle English: {{t|enm|core}}\n* Naga:\n*: Khiamniungan Naga: {{t|kix|ā-àutīng}}\n* Norwegian:\n*: Bokmål: {{t+|nb|kjerne|m}}\n*: Nynorsk: {{t|nn|kjerne|m}}\n* Polish: {{t+|pl|rdzeń|m}}, {{t+|pl|jądro|n}}\n* Portuguese: {{t+|pt|cerne|m}}, {{t+|pt|miolo|m}}\n* Romanian: {{t+|ro|miez|n}}\n* Russian: {{t+|ru|сердцеви́на|f}}\n* Scottish Gaelic: {{t|gd|eitean|m}}, {{t|gd|cridhe|m}}\n* Spanish: {{t+|es|núcleo|m}}, {{t+|es|centro|m}}, {{t+|es|cogollo|m}}\n* Swedish: {{t+|sv|kärna|c}}\n* Turkish: {{t+|tr|öz}}\n* Ukrainian: {{t|uk|осе́рдя|n}}\n* Yiddish: {{t|yi|תּוך|m|tr=tokh}}\n{{trans-bottom}}\n\n{{trans-top|center or inner part}}\n* Azerbaijani: {{t|az|nüvə}}\n* Catalan: {{t+|ca|cor|m}}, {{t+|ca|nucli|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|核心}}\n* Czech: {{t+|cs|jádro|n}}\n* Dutch: {{t+|nl|kern|m}}\n* Finnish: {{t+|fi|keskusta}}\n* French: {{t+|fr|centre|m}}, {{t+|fr|cœur|m}}\n* German: {{t+|de|Kern|m}}\n* Hebrew: {{t+|he|ליבה|f|tr=libá}}, {{t+|he|לב|m|tr=lev}}\n* Indonesian: {{t+|id|inti}}\n* Ingrian: {{t|izh|syän}}\n* Irish: {{t+|ga|croí|m}}\n* Italian: {{t+|it|anima|f}}, {{t+|it|centro|m}}, {{t+|it|nucleo|m}}\n* Japanese: {{t+|ja|芯|tr=しん, shin}}, {{t+|ja|中心|tr=ちゅうしん, chūshin}}\n* Khmer: {{t|km|ចំនុច}}\n* Korean: {{t+|ko|핵심}}\n* Māori: {{t|mi|uho}}\n* Naga:\n*: Khiamniungan Naga: {{t|kix|ā-àutīng}}\n* Norwegian:\n*: Bokmål: {{t+|nb|kjerne|m}}\n*: Nynorsk: {{t|nn|kjerne|m}}\n* Portuguese: {{t+|pt|cerne|m}}, {{t+|pt|núcleo|m}}\n* Romanian: {{t+|ro|miez|n}}\n* Russian: {{t+|ru|ядро́|n}}, {{t+|ru|центр|m}}, {{t+|ru|середи́на|f}}, {{t+|ru|сердцеви́на|f}}\n* Scottish Gaelic: {{t|gd|cridhe|m}}, {{t|gd|eitean|m}}\n* Spanish: {{t+|es|núcleo|m}}, {{t+|es|centro|m}}, {{t+|es|cogollo|m}}\n* Tagalog: {{t|tl|ubod}}\n* Turkish: {{t+|tr|çekirdek}}\n* Ukrainian: {{t+|uk|ядро́|n}}, {{t|uk|осе́рдя}}, {{t|uk|серцеви́на|f}}, {{t+|uk|середи́на|f}}\n* Vietnamese: {{t+|vi|lõi}}, {{t+|vi|tâm}}\n{{trans-bottom}}\n\n{{trans-top-see|most important part of a thing|crux|gist}}\n* Bulgarian: {{t+|bg|същина|f}}\n* Czech: {{t+|cs|jádro|n}}, {{t+|cs|podstata|f}}\n* Dutch: {{t+|nl|kern|m}}\n* Finnish: {{t+|fi|ydin}}\n* French: {{t+|fr|cœur|m}}\n* German: {{t+|de|Kern|m}}\n* Greek: {{t+|el|πυρήνας|m}}\n* Hebrew: {{t+|he|ליבה|f|tr=libá}}, {{t+|he|לב|m|tr=lev}}, {{t+|he|מהות|f|tr=mahút}}\n* Ingrian: {{t|izh|syän}}\n* Irish: {{t+|ga|croí|m}}\n* Italian: {{t+|it|essenza|f}}, {{t+|it|fondamento}}, {{t+|it|nocciolo|m}}\n* Māori: {{t|mi|mutu}}, {{t+|mi|tino}}, {{t+|mi|tino}}\n* Naga:\n*: Khiamniungan Naga: {{t|kix|ā-àutīng}}\n* Norwegian:\n*: Bokmål: {{t+|nb|kjerne|m}}\n*: Nynorsk: {{t|nn|kjerne|m}}\n* Portuguese: {{t+|pt|âmago|m}}, {{t+|pt|cerne|m}}, {{t+|pt|coração|m}}, {{t+|pt|essência}}\n* Romanian: {{t+|ro|miez|n}}, {{t+|ro|esență|f}}\n* Russian: {{t+|ru|суть|f}}, {{t+|ru|су́щность|f}}\n* Scottish Gaelic: {{t|gd|cridhe|m}}, {{t|gd|eitean|m}}\n* Slovene: {{t+|sl|jedro|n}}\n* Spanish: {{t+|es|esencia|f}}, {{t+|es|meollo|m}}\n* Turkish: {{t+|tr|ana}}, {{t+|tr|öz}}, {{t+|tr|nüve}}\n* Ukrainian: {{t|uk|суть|f}}, {{t|uk|су́тність|f}}\n* Yiddish: {{t|yi|תּוך|m|tr=tokh}}\n{{trans-bottom}}\n\n{{trans-top|something that produces a hollow space in a casting}}\n* Bulgarian: {{t+|bg|сърцеви́на|f}}\n* Finnish: {{t+|fi|keerna}}, {{t|fi|valusydän}}\n* Russian: {{t+|ru|сердцеви́на|f}}\n* Turkish: {{t+|tr|maça}}\n* Ukrainian: {{t|uk|серцеви́на|f}}\n{{trans-bottom}}\n\n{{trans-top|disorder of sheep}}\n{{trans-bottom}}\n\n{{trans-top|heart of a horn}}\n* Finnish: {{t+|fi|ydin}}\n{{trans-bottom}}\n\n{{trans-top|computing: magnetic memory}}\n* Esperanto: {{t|eo|ĉefmemoro}}, {{t|eo|magnetkerna memoro}}\n* Finnish: {{t+|fi|rengasmuisti}}\n* German: {{t+|de|Kernspeicher|m}}\n* Turkish: {{t|tr|çekirdek bellek}}\n{{trans-bottom}}\n\n{{trans-top|one of several parts in a computer processor}}\n* Azerbaijani: {{t|az|nüvə}}\n* Chinese:\n*: Mandarin: {{t+|cmn|核}}\n* Czech: {{t+|cs|jádro|n}}\n* Finnish: {{t+|fi|ydin}}, {{t+|fi|suoritinydin}}\n* French: {{t+|fr|cœur|m}}\n* German: {{t+|de|Kern|m}}\n* Persian: {{t+|fa|هسته|tr=haste}}\n* Polish: {{t+|pl|rdzeń|m}}\n* Portuguese: {{t+|pt|core|m}}, {{t+|pt|núcleo|m}}\n* Romanian: {{t+|ro|nucleu|n}}\n* Russian: {{t+|ru|ядро́|n}}\n* Spanish: {{t+|es|núcleo|m}}\n* Turkish: {{t+|tr|çekirdek}}\n* Ukrainian: {{t+|uk|ядро́|n}}\n{{trans-bottom}}\n\n{{trans-top|inner part of a nuclear reactor, in which the nuclear reaction takes place}}\n* Chinese:\n*: Mandarin: {{t+|cmn|堆芯}}\n* Russian: {{t|ru|активная зона|f}}\n{{trans-bottom}}\n\n{{trans-top|cylindrical sample}}\n* Catalan: {{t+|ca|testimoni|m}}\n* French: {{t+|fr|carotte}}\n* Norwegian:\n*: Bokmål: {{t+|nb|kjerne|m}}\n*: Nynorsk: {{t|nn|kjerne|m}}\n* Russian: {{t+|ru|керн|m}}\n{{trans-bottom}}\n\n{{trans-top|hollow cylindrical piece of cardboard}}\n* Czech: {{t|cs|dutinka|f}}\n* French: {{t+|fr|mandrin|m}}\n* Swedish: {{t+|sv|kärna|c}}\n{{trans-bottom}}\n\n{{trans-top|atomic nucleus plus inner/core electrons}}\n* Hungarian: {{t|hu|atomtörzs|s}}\n* Italian: {{t+|it|nucleo|m}}\n* Russian: {{t|ru|атомный остов|m}}\n{{trans-bottom}}\n\n{{trans-top|a piece of ferromagnetic material inside a coil}}\n* Finnish: {{t|fi|kelasydän}}\n* French: {{t+|fr|noyau|m}}\n* Italian: {{t+|it|nucleo|m}}\n* Russian: {{t+|ru|магнитопровод|m}}\n{{trans-bottom}}\n\n{{trans-top|anatomical core}}\n* Chinese:\n*: Mandarin: {{t+|cmn|核心|tr=héxīn}}\n* Spanish: {{t+|es|abdomen|m}}, {{t+|es|tronco|m}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Crimean Tatar: {{t|crh|öz}}, {{t|crh|özek}}\n* Estonian: {{t+|et|tuum}}\n* German: {{t+check|de|Kerngehäuse|n}}, {{t+check|de|Kern|m}}; {{qualifier|figuratively}} {{t+check|de|Innerste|n}}, {{t+check|de|Mark|n}}, {{t+check|de|Herz|n}}, {{t+check|de|Seele|f}}\n* Italian: {{t+|it|nucleo}}\n* Japanese: {{t+|ja|芯|tr=[[しん]], shin}}, {{t+|ja|中心|tr=[[ちゅうしん]], chūshin}}\n* Korean: {{t+check|ko|골}} {{q|4|5|6|7}}\n* Latvian: {{t-check|lv|serde|f}} {{q|4|6|7|9}}\n* Romanian: {{t+|ro|miez|n}}\n* Russian: {{t+|ru|ядро́|n}}\n* Serbo-Croatian: {{t+|sh|jezgro|n}}, {{t+|sh|srž|f}}\n* Swedish: {{t+check|sv|kärna}} {{q|4|5|6}}\n{{trans-bottom}}\n\n====Adjective====\n{{en-adj|-}}\n\n# Forming the most [[important]] or [[essential]] part.\n#* {{quote-book|en|year=2009|author=Greg Hayes|title=A Practical Guide to Business Valuations for SMEs|page=68|passage=Privately held businesses may hold assets or have charges to their financial statements which are not '''core''' to their main business activity.}}\n#* {{RQ:Economist|date=2013-06-22|volume=407|issue=8841|page=70|title=Engineers of a different kind |url=http://www.economist.com/news/finance-and-economics/21579879-buy-out-firm-really-does-focus-operational-improvements-engineers |passage=Private-equity nabobs bristle at being dubbed mere financiers. Piling debt onto companies’ balance-sheets is only a small part of what leveraged buy-outs are about, they insist. Improving the workings of the businesses they take over is just as '''core''' to their calling, if not more so. Much of their pleading is public-relations bluster.}}\n#* {{quote-journal|en|year=2018|author=Clarence Green; James Lambert|title=Advancing disciplinary literacy through English for academic purposes: Discipline-specific wordlists, collocations and word families for eight secondary subjects|journal=Journal of English for Academic Purposes|volume=35|doi=https://doi.org/10.1016/j.jeap.2018.07.004|page=106|text=These lists cover important vocabulary from eight '''core''' subjects that students need to master during secondary education: Biology, Chemistry, Economics, English, Geology, History, Mathematics, and Physics.}}\n# {{lb|en|board sports}} Deeply and authentically involved in the culture surrounding the sport.\n#* {{quote-book|en|year=2015|author=Kara-Jane Lombard|title=Skateboarding: Subcultures, Sites and Shifts|page=45\n|passage=Our interest is not in '''core''' skaters such as young males and pro skaters but the voices of those on the periphery of the subculture.}}\n#* {{quote-book|en|year=2022|author=Malcolm Gladwell|title=The Tipping Point: How Little Things Can Make a Big Difference\n|passage=We had a segmentation strategy, where the small, independent '''core''' skate shops — the three hundred boutiques around the country who really created us — had a certain product line that was exclusive to them. {{...}} We said to the '''core''' shops, you don't have to compete with the malls.}}\n#* {{quote-book|en|year=2023|author=Mari Kristin Sisjord|title=Women in Snowboarding\n|passage={{...}} which provoked resistance among the ''''core'''' snowboarders.}}\n\n=====Translations=====\n{{trans-see|forming the most important or essential part|nuclear}}\n\n====Verb====\n{{en-verb}}\n\n# To [[remove]] the [[#Noun|core]] of an [[apple]] or other [[fruit]].\n# To [[cut]] or [[drill]] through the [[#Noun|core]] of (something).\n#* {{quote-av|en|author=Drachinifel|title=HMS Thunderchild - A bad day to be a Tripod|date=1 April 2020|url=https://www.youtube.com/watch?v=pQBund8uLmo|archiveurl=https://web.archive.org/web/20220924054918/https://www.youtube.com/watch?v=pQBund8uLmo|archivedate=24 September 2022|accessdate=26 September 2022|time=6:52|text=But the other thing to take into account is, when you look at the ''Katahdin'' ''and'' the ''Polyphemus'', they both have their boiler plants pretty much amidships or slightly ''forward'' of amidships, which means that, in the event of a heat-lance strike ''on'' the boiler room, not only is that gonna '''core''' through the ship ''right'' at the center of mass, which is obviously bad for its continued structural stability, but the boilers going up is gonna incinerate pretty much anybody on the bridge, which is gonna leave it completely out of control, ''and'' is probably gonna break the ship clean in half right there and then, ''none'' of which really speaks to the ship's being able to continue onwards with enough momentum to take down a Martian tripod.}}\n# To [[extract]] a [[sample]] with a [[drill]].\n\n=====Derived terms=====\n{{col|en\n|corer\n|uncore\n|uncored\n}}\n\n=====Translations=====\n{{trans-top|To remove the core of an apple or other fruit.}}\n* Polish: {{t|pl|wydrążać|impf}}, {{t+|pl|wydrążyć|pf}}\n* Spanish: {{t+|es|descorazonar}}\n{{trans-bottom}}\n\n{{trans-top|To extract a sample with a drill.}}\n* Polish: {{t|pl|wydrążać|impf}}, {{t+|pl|wydrążyć|pf}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/core",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cordial",
    "surface": "cordial",
    "ipa": {
      "uk": "/ˈkɔː.di.əl/",
      "us": "/ˈkɔɹ.di.əl/"
    },
    "pos": "adj",
    "rootIds": [
      "cor"
    ],
    "cefr": "B2",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "热情友好的；诚挚的",
    "decomposition": [
      {
        "form": "cordi",
        "lemma": "cor / cordis",
        "type": "root",
        "lang": "latin",
        "coreImage": "心脏·心"
      },
      {
        "form": "al",
        "lemma": "-ālis（属于…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "来自心里的"
      }
    ],
    "morphemeGloss": "cordi-(拉丁 cor, cordis, cordi-「心」的组合词干) + -al(-ālis …的)：发自内心的 → 态度从心里暖出来的 → 热情友好的、诚挚的",
    "mnemonic": "搬家那天邻居端来一锅热汤，记下你所有行李箱的颜色还帮你搬上楼——那份从心里涌出来的客气，就是 cordi(心) + al(的) 的 cordial",
    "examples": [
      {
        "en": "The hostess was cordial to every guest at the reception, remembering each person's name and hometown.",
        "zh": "女主人对招待会上的每位宾客都热情友好，记得每个人的名字和家乡。"
      }
    ],
    "collocations": [
      "a cordial welcome",
      "a cordial relationship",
      "a cordial invitation",
      "cordial relations"
    ],
    "synonyms": [
      "warm",
      "friendly",
      "genial",
      "hearty",
      "affable"
    ],
    "antonyms": [
      "hostile",
      "cold",
      "frosty",
      "aloof"
    ],
    "cognates": [
      "record",
      "accord",
      "discord",
      "core"
    ],
    "irregularities": [
      "root-teaching-required：cordial 是 cor「心」根 B2 形容词入口——cordi(心) + -al(…的)，“热情友好”字面就是“从心里来的”，与 discord(心分开→不和)、accord(心向一处→一致) 同屏对照，心的三种状态（向一处、分两处、从心里发出）一次讲全。",
      "词源引文：cache 原文 cordiālis「of the heart」< 拉丁 cor「heart」，root *ḱerd-，经古法语 cordial 进入英语。",
      "术语边界：cordial 修饰态度、欢迎、关系、邀请，核心是“诚恳而温暖”，比 friendly 多一层郑重（a cordial invitation 常见于正式请柬）；名词 cordial 另指药用甜酒/果汁饮料，本组台账 pos=adj，取形容词义。",
      "词频注记：frequencyRank 11000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cordial'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ḱerd-}}\n{{inh+|en|enm|cordial}}, from {{der|en|fro|cordial}}, from {{der|en|la-med|cordiālis||of the heart}}, from {{m|la|cor||heart}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cordial",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "capital",
    "surface": "capital",
    "ipa": {
      "uk": "/ˈkæpɪtəl/",
      "us": "/ˈkæpɪtəl/"
    },
    "pos": "n",
    "rootIds": [
      "capit"
    ],
    "cefr": "B1",
    "frequencyRank": 1500,
    "difficulty": 1,
    "gloss": "首都；资本；大写字母",
    "decomposition": [
      {
        "form": "capit",
        "lemma": "caput / capitis",
        "type": "root",
        "lang": "latin",
        "coreImage": "头颅·首要"
      },
      {
        "form": "al",
        "lemma": "-ālis（属于…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于头的"
      }
    ],
    "morphemeGloss": "capit-(拉丁 caput, capitis「头」的词干 capit-) + -al(-ālis …的)：属于头的、首要的 → 名词化：一国之头 = 首都；财富之头 = 资本；句首之头 = 大写字母",
    "mnemonic": "旅游手册第一页用烫金大字印着首都名，正文里那句“外资撤走”旁边的标题也用了大写——“头”既是国家的头(首都)，也是钱的头(资本)",
    "examples": [
      {
        "en": "Investors agreed to commit fresh capital to the factory rather than let production fall behind.",
        "zh": "投资者同意向工厂追加新的资本，而不是让产量落后。"
      }
    ],
    "collocations": [
      "the national capital",
      "raise capital",
      "working capital",
      "capital city"
    ],
    "synonyms": [
      "seat of government",
      "funds",
      "principal"
    ],
    "cognates": [
      "decapitate",
      "capitulate",
      "decapitation",
      "recapitulate"
    ],
    "irregularities": [
      "root-teaching-required：capital 是 caput「头颅·首要」根 B1 名词入口——capit(头) + -al(…的) 把“首都、资本、大写字母”全部还原成“头”：一国之头 = 首都，财富之头 = 资本，句首之头 = 大写字母，学生一次抓住 caput = 头，再进 decapitate(去头→斩首)、recapitulate(再过要点→概括) 都有抓手。",
      "台账核对：capital 台账 pos=n、cefr=B1，逐字照抄；本组取名词义「首都、资本」（形容词义「首要的」与大写字母义并存）。",
      "词源引文：cache 原文 Latin capitālis「of the head」< caput「head」（cog. cap）；「资本」义源自中世纪以“牲畜头数”计财的交易（heads of cattle）——capital 本是“牲口的头数”。",
      "形近排除：capital(首都·资本) 与 capitulate(投降) 拼写相近但义远——前者是“头”作首要之物，后者是“按条款谈”→投降；capital 的 -ital 与 italic(斜体) 无关。",
      "词频注记：frequencyRank 1500 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capital'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{ety|en|:inh|enm:capital<ety:bor<fro:capital<ety:bor<la:capitālis>>>>}}\nFrom {{inh|en|enm|capital}}, borrowed partly from {{der|en|fro|capital}} and partly from {{der|en|la|capitālis|t=of the head}}<ref>{{R:MED Online|entry=capitā̆l|pos=adj|id=MED6727}}</ref><ref>{{R:OED Online|pos=''adj.'' and ''n.''<sup>2</sup>|noformat=1|id=8654406974}}</ref> (in sense “head of [[cattle]]”), from {{m|la|caput|t=head}} ({{cog|en|cap}}) + {{m|la|-ālis|pos=suffix forming adjectives}}. Use in trade and finance originated in Medieval economies when a common but expensive transaction involved trading heads of cattle. The noun is from the adjective.<ref>{{R:MED Online|entry=capitā̆l|pos=''n.''(1)|noformat=1|id=MED6725}}</ref> In the fourth sense, displaced native {{noncog|ang|hēafodburg}}, equivalent to {{l|en|head}} + {{l|en|borough|t=city}}.\n\nCompare {{m|en|chattel}} and {{m|en|kith and kine|t=all one’s possessions}}, which also use “cow” to mean “property”.\n\n{{doublet|en|cattle|chattel}}.\n\n====Noun====\n{{en-noun|~}}\n\n# {{senseid|en|Q8137}} {{lb|en|uncountable|business|finance|insurance|economics}} [[money|Money]] and [[wealth]]: the means to acquire or produce [[goods]] and [[services]], especially in a non-[[barter]] system.\n#: {{hypo|en|venture capital|risk capital}}\n#: {{nearsyn|en|asset<alt:assets>}}\n#: {{ux|en|He does not have enough '''capital''' to start a business.}}\n# {{lb|en|uncountable|economics}} Already-produced durable goods available for use as a [[factor of production]], such as [[tool]]s and [[bulldozer]]s (equipment) and office buildings (structures).\n#: {{nearsyn|en|asset<alt:assets>}}\n#: {{ux|en|He pointed out that it takes both labour and '''capital''' to produce goods.}}\n# {{lb|en|uncountable|politics}} The [[capitalist]] [[class]]; capital owners considered [[collectively]] as a [[politically]] [[influential]] group — commonly represented by [[wealthy]] individuals and [[private]] [[institutional investors]].\n#: {{ux|en|The markets crashing symbolized '''capital'''’s discontent with the tax reforms passed.}}\n#: {{ux|en|He warned us darkly that '''capital''' will never be sated.}}\n# {{lb|en|countable}} A [[city]] [[designate]]d as a legislative seat by the [[government]] or some other [[authority]], often the city in which the government is [[locate]]d; otherwise the most [[important]] city within a [[country]] or a [[subdivision]] of it.\n#: {{ux|en|Washington D.C. is the '''capital''' of the United States of America.}}\n#: {{ux|en|The Welsh government claims that Cardiff is Europe’s youngest '''capital'''.}}\n#* {{quote-book\n|en\n|year=1995\n|author=Linda Fang\n|title=The Chʻi-lin Purse: A Collection of Ancient Chinese Stories\n|url=https://archive.org/details/chilinpursecolle0000fang/\n|location=[[New York]]\n|publisher=w:Farrar Straus Giroux\n|ISBN=0-374-31241-9\n|LCCN=94-9909\n|OCLC=214972990\n|OL=1086004M\n|page=54\n|pageurl=https://archive.org/details/chilinpursecolle0000fang/page/54/\n|text=Lin Hsiang-ju immediately said to the king of Ch’in, “If ''Ta-wang'' wants fifteen cities from Chao, the king of Chao should also get something in return. What about giving him Hsien-yang as a gift?’ Hsien-yang was the '''capital''' of Ch’in.}}\n#* {{quote-book|en|year=2005|author=Sharon Grehan|title=Random Acts of Malice|page=56|passage=Ladies of yesteryear toured world '''capitals''' in sedate linen dresses, but such priggish frumpery hardly presents Americans as the carefree, egalitarian, and sensuous people the viewers of dubbed ''Baywatch'' episodes have come to expect.}}\n#* {{quote-journal|en|date=2013-06-08|volume=407|issue=8839|page=52|magazine=w:The Economist\n|titleurl=http://www.economist.com/news/international/21579039-chinas-growing-empire-ports-abroad-mainly-about-trade-not-aggression-new-masters|title=The new masters and commanders\n|passage=From the ground, Colombo’s port does not look like much.{{...}}&nbsp; But viewed from high up in one of the growing number of skyscrapers in Sri Lanka’s '''capital''', it is clear that something extraordinary is happening: China is creating a shipping hub just 200 miles from India’s southern tip.|archiveurl=https://web.archive.org/web/20200929114134/https://www.economist.com/international/2013/06/08/the-new-masters-and-commanders}}\n#* {{RQ:en:CNN|author=Edward-Isaac Dovere|title=Why these Democrats think 25 state legislative races are the key to securing the 2024 presidential election|url=https://www.cnn.com/2022/04/05/politics/democrats-state-legislative-races-20-million-investment|date=2022-04-05|passage=State legislative races tend to come cheap, with low turnout and tiny margins despite how state '''capitals''' have taken on an ever larger role amid legislative stalemate in Washington, DC. In 2020, a combined total of 46,000 votes determined which party was in majority control in 13 different state legislature chambers across the country.|archiveurl=https://web.archive.org/web/20230111055638/https://www.cnn.com/2022/04/05/politics/democrats-state-legislative-races-20-million-investment|archivedate=11 January 2023}}\n#* {{RQ:en:CNN|author=Richard Collett|title=He ran out of countries to visit, so he created his own|url=https://www.cnn.com/2023/06/08/travel/slowjamastan-micronation|date=2023-06-08|passage=Wearing his best suit and sunglasses, the sultan of Slowjamastan officially declared independence from the United States of America at 12:26 p.m. on December 1, 2021 as he broadcast the secession live from his open-air government “office” in Dublândia, the '''capital''' of the Republic of Slowjamastan.|archiveurl=https://web.archive.org/web/20260516010746/https://www.cnn.com/2023/06/08/travel/slowjamastan-micronation|archivedate=16 May 2026}}\n# {{lb|en|countable}} The most [[important]] [[city]] in the [[field]] specified.\n#* '''2010''' September, Charlie Brennan, \"Active Athletes\", [[w:St. Louis Magazine|''St. Louis'' magazine]], ISSN 1090-5723, volume 16, issue 9, page 83:\n#*: Hollywood is the film '''capital''', New York the theater '''capital''', Las Vegas the gambling '''capital'''.\n# {{sid|en|uppercase}}{{lb|en|countable}} An [[uppercase]] [[letter]].\n#: {{syn|en|caps|majuscule}}\n#: {{ant|en|minuscule}}\n# {{lb|en|uncountable}} [[knowledge|Knowledge]]; [[awareness]]; [[proficiency]].\n#: {{ux|en|Interpreters need a good amount of cultural '''capital''' in order to function efficiently in the profession.}}\n# {{lb|en|countable|by extension}} The chief or most important thing.\n\n=====Usage notes=====\n* The homophone ''[[capitol]]'' refers only to a [[building]], usually one that houses the legislative branch of a government, and often one located in a '''capital''' city.\n\n=====Translations=====\n{{trans-see|capital city}}\n\n{{trans-top|money and wealth}}\n* Afrikaans: {{t+|af|kapitaal}}\n* Albanian: {{t+|sq|kapital|m}}\n* Apache:\n*: Western Apache: {{t|apw|haago zhaali nadehí bigozʼąąyú}}\n* Arabic: {{t+|ar|رَأْسْمَال|m}}, {{t|ar|رَأْس مَال|m}}, {{t+|ar|رَأْسُ الْمَال|m}} {{q|definite}}\n*: Egyptian Arabic: {{t|arz|راس المال|m|tr=rās el-māl}}\n*: Iraqi Arabic: {{t|acm|سرمايه|f|tr=sarmāye}}\n* Armenian: {{t+|hy|կապիտալ}}\n* Assamese: {{t|as|মূলধন|?}}\n* Azerbaijani: {{t|az|sərmayə}}, {{t+|az|maya}}, {{t|az|kapital}}\n* Belarusian: {{t|be|капіта́л|m}}, {{t+|be|бага́цце|n}}, {{t|be|бага́цьце|n}}\n* Bengali: {{t+|bn|পুঁজি}}\n* Bulgarian: {{t+|bg|капита́л|m}}\n* Burmese: {{t+|my|အရင်း}}\n* Catalan: {{t+|ca|capital|m}}\n* Cebuano: {{t|ceb|kapital}}\n* Chinese:\n*: Cantonese: {{t|yue|資本}}\n*: Eastern Min: {{t|cdo|資本}}\n*: Hakka: {{t|hak|資本|tr=chṳ̂-pún}}\n*: Hokkien: {{t+|nan-hbl|資本|tr=chu-pún}}\n*: Mandarin: {{t+|cmn|資本}}\n*: Wu: {{t|wuu|資本}}\n*: Xiang: {{t|hsn|資本}}\n* Czech: {{t+|cs|kapitál|m}}\n* Danish: {{t|da|kapital|c}}\n* Dutch: {{t+|nl|kapitaal|n}}\n* Esperanto: {{t|eo|kapitalo}}\n* Estonian: {{t|et|kapital}}\n* Finnish: {{t+|fi|pääoma}}\n* French: {{t+|fr|capital|m}}\n* Galician: {{t+|gl|capital|m}}, {{t+|gl|fondo|m}}, {{t|gl|fondos|m-p}}\n* Georgian: {{t|ka|კაპიტალი}}\n* German: {{t+|de|Kapital|n}}\n* Greek: {{t+|el|κεφάλαιο|n}}, {{t+|el|σερμαγιά|f}}\n* Gujarati: {{t|gu|પૂંજી|f}}\n* Hebrew: {{t+|he|הוֹן|m|tr=hon}}\n* Hindi: {{t|hi|पूंजी|f}}, {{t+|hi|मूलधन|m}}, {{t+|hi|पूँजी|f}}, {{t+|hi|संपद|m}}, {{t+|hi|सरमाया|m}}\n* Hungarian: {{t+|hu|tőke}}\n* Icelandic: {{t+|is|fjármagn|n}}\n* Ido: {{t+|io|kapitalo}}\n* Indonesian: {{t+|id|modal}}, {{t+|id|kapital}}\n* Irish: {{t|ga|caipiteal|m}}\n* Italian: {{t+|it|capitale|m}}\n* Japanese: {{t+|ja|資本|tr=しほん, shihon}}\n* Kazakh: {{t|kk|қаражат}}, {{t|kk|капитал}}\n* Khmer: {{t+|km|មូល}}, {{t+|km|មូលធន}}, {{t+|km|ធន}}, {{t+|km|ទុន}}\n* Korean: {{t+|ko|자본(資本)}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|sermiyan}}, {{t+|kmr|kapîtal}}\n* Kyrgyz: {{t+|ky|капитал}}\n* Lao: {{t|lo|ທຶນ}}, {{t+|lo|ຕົ້ນທຶນ}}\n* Latvian: {{t+|lv|kapitāls|m}}\n* Lithuanian: {{t+|lt|kapitalas|m}}\n* Macedonian: {{t|mk|капита́л|m}}\n* Malay: {{t|ms|modal}}, {{t|ms|kapital}}\n* Malayalam: {{t+|ml|മൂലധനം}}\n* Maltese: {{t|mt|kapital|m}}\n* Manx: {{t|gv|bun-argid|m}}\n* Māori: {{t|mi|moni haupū rawa}}, {{t|mi|moni haupū}}, {{t|mi|pūrawa}}, {{t|mi|(moni) pūrawa}}\n* Marathi: {{t|mr|भांडवल|n}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|капитал}}, {{t+|mn|хөрөнгө}}\n* Nepali: {{t|ne|पूँजी|tr=pũnji}}\n* Norwegian:\n*: Bokmål: {{t+|nb|kapital|m}}\n* Pashto: {{t+|ps|سرمايه|f|tr=sarmāyá}}\n* Persian:\n*: Dari: {{t|prs|سَرْمَایَه}}, {{t|prs|رَأْسُ ٱلْمَال}}\n*: Iranian Persian: {{t|fa-ira|سَرْمایِه}}, {{t|fa-ira|رَأْسُ ٱلْمال}}\n* Polish: {{t+|pl|kapitał|m}}\n* Portuguese: {{t+|pt|capital|m}}\n* Romanian: {{t+|ro|capital|n}}\n* Romansh: {{t|rm|chapital|m}} {{qualifier|Rumantsch Grischun, Vallader}}, {{t|rm|capital|m}} {{qualifier|Sursilvan, Sutsilvan, Surmiran}}, {{t|rm|chapitêl|m}} {{qualifier|Puter}}\n* Russian: {{t+|ru|капита́л|m}}, {{t+|ru|состоя́ние|n}}, {{t+|ru|бога́тство|n}}\n* Scottish Gaelic: {{t|gd|airgead-calpa|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|капѝта̄л|m}}\n*: Latin: {{t+|sh|kapìtāl|m}}\n* Slovak: {{t|sk|kapitál|m}}\n* Slovene: {{t+|sl|kapital|m}}\n* Spanish: {{t+|es|capital|m}}\n* Swahili: {{t+|sw|rasilimali|cIX}}\n* Swedish: {{t+|sv|kapital|n}}\n* Tagalog: {{t|tl|kabisera}}, {{t|tl|kapital}}\n* Tajik: {{t+|tg|сармоя}}\n* Telugu: {{t+|te|పెట్టుబడి}}, {{t+|te|సంపద}}\n* Thai: {{t+|th|ทุน}}\n* Turkish: {{t+|tr|anapara}}, {{t+|tr|anamal}}, {{t+|tr|sermaye}}, {{t+|tr|kapital}}\n*: Ottoman Turkish: {{t|ota|سرمایه|tr=sermaye}}\n* Turkmen: {{t|tk|kapital}}\n* Ukrainian: {{t+|uk|капіта́л|m}}, {{t+|uk|бага́тство|n}}\n* Urdu: {{t|ur|سَرْمایَہ|m}}, {{t|ur|پُون٘جی|f}}, {{t|ur|رَأْسُ ٱلْمال|m|tr=ra'su l-māl}}\n* Uyghur: {{t|ug|كاپىتال}}, {{t|ug|دىر}}, {{t|ug|دەسمايە}}, {{t|ug|سەرمايە}}\n* Uzbek: {{t+|uz|kapital}}, {{t+|uz|sarmoya}}\n* Vietnamese: {{t+|vi|vốn}}, {{t+|vi|chính}}, {{t+|vi|tư bản}} ({{t|vi|資本}})\n* Volapük: {{t+|vo|katäd}}\n* Welsh: {{t+|cy|cyfalaf|m}}\n* Yiddish: {{t|yi|קאַפּיטאַל|n}}\n{{trans-bottom}}\n\n{{trans-top-see|capital letter|upper case|upper-case letter|majuscule}}\n* Spanish: {{t+|es|capital|f}}, {{t+|es|versal|f}}, {{t+|es|titular|f}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Interlingua: {{t-check|ia|capital}} (1,2)\n* Somali: {{t+check|so|raasumaal}}\n{{trans-bottom}}\n\n====Adjective====\n{{en-adj|-}}\n\n# Of [[prime]] [[importance]].\n#* {{quote-book|en|year=1708|author=w:Francis Atterbury|title=Fourteen Sermons Preach'd on Several Occasions|section=Preface\n|passage=a '''capital''' article in religion}}\n#* {{RQ:Isaac Taylor Saturday Evening|passage=whatever is '''capital''' and essential in Christianity}}\n# {{cap|chief}} (in a [[political]] [[sense]], as being the [[seat]] of the [[general]] [[government]] of a [[state]] or [[nation]]).\n#: {{ux|en|London and Paris are '''capital''' cities.}}\n# {{lb|en|comparable|UK|dated}} {{cap|excellent}}.\n#: {{coi|en|a '''capital''' fellow}}\n#: {{ux|en|That is a '''capital''' idea!}}\n#* {{quote-book|en|year=1850|author=w:Thomas Keightley|title=The Fairy Mythology|location=London|publisher=H.G. Bohn|page=395|passage=She was a '''capital''' housekeeper, and used invisibly to lay out the table in the neatest and handiest manner.}}\n#* {{RQ:James International Episode|passage= “He is a '''capital''' fellow,” the Englishman in London had said, “and he has got an awfully pretty wife. {{...}}”}}\n#* {{quote-book|en|year=1887|author=Harriet W. Daly|title=Digging, Squatting, and Pioneering Life in the Northern Territory of South Australia|page=166|passage=Sometimes he laughed heartily as if he heard some '''capital''' joke; by degrees this lessened, and he spoke rapidly, but in very low tones.}}\n#* {{RQ:Tolstoy Anna Karenina|year=1901|part=6|chapter=11|passage=\"He really is a '''capital''' fellow, isn't he?\" said Stepan Arkadyevitch, when Veslovsky had gone out and the peasant had closed the door after him.<br/>\"Yes, '''capital''',\" answered Levin, still thinking of the subject of their conversation just before.}}\n# {{lb|en|crime}} {{cap|punishable}} by, or involving [[punishment]] by, [[death]].\n#: {{ux|en|[[capital punishment|'''capital''' punishment]]; [[capital murder|'''capital''' murder]]}}\n#* {{RQ:Swift Advancement of Religion|pages=53–54|pageref=54|passage=Neither could the Legiſlature in any thing more conſult the Publick Good, than by providing ſome effectual Remedy againſt this Evil, which in ſeveral Caſes deſerves greater Puniſhment than many Crimes that are '''capital''' among us.}}\n#* {{RQ:Milton Eikonoklastes|passage=to put to death a '''capital''' offender}}\n#* {{quote-book|en|year=2002|author={{w|Colin Jones (historian)|Colin Jones}}|title=The Great Nation|page=517|publisher=Penguin|year_published=2003\n|passage=Some 1,600 priests were deported, for example, while the total number of '''capital''' victims of the military commissions down to 1799 was only around 150.}}\n# [[uppercase|Uppercase]].\n#: {{syn|en|majuscular|uppercase}}\n#: {{ant|en|lower-case}}\n#: {{ux|en|One begins a sentence with a '''capital''' letter.}}\n## {{n-g|Used to emphasise greatness or absoluteness}}.\n##: {{ux|en|You're a genius with a '''capital''' G!}}\n##: {{ux|en|He's dead with a '''capital''' D!}}\n##* {{quote-web|en|date=February 9 2021|url=https://www.bbc.com/culture/article/20210208-is-tom-hanks-part-of-a-dying-breed-of-genuine-movie-stars|work=BBC|title=Is {{w|Tom Hanks}} part of a dying breed of genuine movie stars?\n|author=Christina Newland|passage= In recent years, much has been made of the lack of new heavyweight male star power in mainstream Hollywood. Talented performers may be everywhere, but Movie Stars, '''capital''' M, '''capital''' S, are something else.|archiveurl=https://web.archive.org/web/20260906082934/https://www.bbc.com/culture/article/20210208-is-tom-hanks-part-of-a-dying-breed-of-genuine-movie-stars|archivedate=6 September 2026}}\n# Of or relating to the [[head]].\n#* {{RQ:Milton Paradise Lost|book=10|passage=Needs must the Serpent now his '''capital''' bruise / Expect with mortal pain.|year=1873}}\n\n=====Derived terms=====\n{{attention|en|badly sorted, and some are related terms, e.g., capitalism}}\n{{col|en| Special Capital Region of Jakarta|Autoparts Capital of the Philippines|anticapital|biocapital|capitaldom|capitaled|drop capital|seed capital|capital war|capitalistic|capitalitis|capitalize|capitally|capitalness|capitonym|countercapital|cybercapital|National Capital Region|noncapital|subcapital|block capitals|capital asset|capital city|capital goods|capitalism|capital punishment|capital ship|capital stock|economic capital|financial capital|human capital|personal capital|real capital|share capital|social capital|block capital|capital account|capital adequacy|capital appreciation bond|capital budgeting|capital crime|capital equipment|capital expenditure|capital expense|capital flight|capital gain|capital gains tax|capital grant|capital intensive|capital loss|capital market|capital market line|capital messuage|capital murder|capitalness|capital offence|capital offense| capital letter|capital share|capital structure|capital surplus|capital value|capital-intensive|cultural capital|intellectual capital|make capital out of|marginal cost of capital|medial capital|risk capital|small capital|venture capital|weighted-average cost of capital|working capital|world capital|capital good|capital investment|erotic capital|fixed capital|sexual capital|capital control|trust capital|working capital requirement|political capital|subcultural capital|in capital letters|capital virtues|capital-G gamer|Capital Regional District}}\n\n=====Related terms=====\n{{col3|en|captain|capita|capitol|capitulate|capitulation|chapiter|chapter}}\n\n=====Translations=====\n{{trans-top|of prime importance}}\n* Bulgarian: {{t+|bg|главен}}, {{t+|bg|основен}}\n* Catalan: {{t+|ca|capital}}\n* Chinese:\n*: Mandarin: {{t+|cmn|主要|alt=主要的|tr=zhǔyào de}}\n* Dutch: {{t|nl|hoofd-}}, {{t+|nl|kapitaal}}\n* Esperanto: {{t+|eo|ĉefa|s}}\n* Finnish: {{t+|fi|ensisijainen}}, {{t+|fi|pääasiallinen}}, {{t+|fi|pää-}} {{qualifier|in compounds}}\n* German: {{t|de|[[Haupt]]-}}\n* Greek: {{t+|el|κεφαλαιώδης}}\n*: Ancient Greek: {{t|grc|κεφάλαιος}}\n* Hungarian: {{t+|hu|fontos}}, {{t+|hu|lényeges}}, {{t+|hu|jelentős}}, {{t+|hu|döntő}}\n* Italian: {{t+|it|capitale}}, {{t+|it|principale}}\n* Japanese: {{t+|ja|主|alt=主な|tr=おもな, omo na}}, {{t+|ja|主要|alt=主要な|tr=しゅような, shuyō na}}\n* Korean: {{t+|ko|중요하다(重要)}}, {{t+|ko|주요하다(主要)}}\n* Portuguese: {{t+|pt|capital}}, {{t+|pt|fundamental}}\n* Russian: {{t+|ru|гла́вный}}, {{t+|ru|основно́й}}, {{t+|ru|капита́льный}}\n* Spanish: {{t+|es|capital}}\n* Swedish: {{t+|sv|huvudsaklig}}\n{{trans-bottom}}\n\n{{trans-top-see|''(UK, dated)'' excellent|excellent}}\n* Catalan: {{t+|ca|excel·lent}}\n* Chinese:\n*: Mandarin: {{t+|cmn|優秀|tr=yōuxiù}}\n* Dutch: {{t+|nl|uitstekend}}, {{t+|nl|excellent}}\n* Finnish: {{t+|fi|mahtava}}, {{t+|fi|suurenmoinen}}, {{t+|fi|loistava}}, {{t+|fi|fantastinen}}\n* French: {{t+|fr|excellent}}\n* German: {{t+|de|großartig}}\n* Hungarian: {{t+|hu|remek}}, {{t+|hu|ragyogó}}, {{t+|hu|kitűnő}}, {{t+|hu|príma}}, {{t+|hu|nagyszerű}}\n* Italian: {{t+|it|ottimo}}, {{t+|it|magnifico}}, {{t+|it|eccellente}}, {{t+|it|splendido}}\n* Japanese: {{t+|ja|優れた|tr=[[すぐれた]], sugureta}}, {{t+|ja|素晴らしい|tr=[[すばらしい]], subarashii}}\n* Korean: {{t|ko|[[최고(最高)]]-의}}, {{t|ko|[[최상(最上)]]-의}}\n* Portuguese: {{t+|pt|excelente}}\n* Russian: {{t+|ru|превосхо́дный}}, {{t+|ru|капита́льный}}, {{t+|ru|отли́чный}}\n{{trans-bottom}}\n\n{{trans-top|punishable by, or involving punishment by, death}}\n* Catalan: {{t+|ca|capital}}\n* Dutch: {{t+|nl|doodstraf}}, {{t+|nl|dood}}\n* Finnish: {{t|fi|[[kuolemalla]] [[rangaistava]]}}\n* French: {{t+|fr|capital|m}}, {{t+|fr|capital|f|alt=capitale}}\n* German: {{t|de|[[Kapital]]-}}\n* Hindi: {{t+|hi|मरण}}\n* Hungarian: {{q|punishment}} {{t+|hu|halál|alt=halál-}}, {{q|sin}} {{t|hu|[[halálbüntetés]]sel [[büntet|büntetett/büntetendő]]}}, {{t+|hu|főbenjáró}}\n* Italian: {{t+|it|capitale}}\n* Japanese: {{t+|ja|致命的|alt=致命的な|tr=ちめいてきな, chimeiteki na}}\n* Korean: {{t|ko|[[사형(死刑)]]-의}}\n* Malayalam: {{t|ml|മരണ ശിക്ഷ}}\n* Portuguese: {{t+|pt|capital}}\n* Spanish: {{t+|es|capital}}\n* Tagalog: {{t|tl|kabisera}}\n{{trans-bottom}}\n\n{{trans-top-see|uppercase|uppercase|majuscular}}\n* Armenian: {{t+|hy|մեծատառ}}\n* Bulgarian: {{t+|bg|главен}}\n* Catalan: {{t+|ca|majúscula}}\n* Chinese:\n*: Mandarin: {{t+|cmn|大寫|alt=大寫的|tr=dàxiě de}}, {{t+|cmn|大寫}}\n* Dutch: {{t|nl|[[hoofd]](letter)}}\n* Esperanto: {{t|eo|majuskla|s}}\n* Finnish: {{t+|fi|versaali}}, {{t+|fi|iso}}\n* French: {{t+|fr|majuscule}}\n* German: {{t|de|Groß-}}\n* Greek: {{t+|el|κεφαλαίος}}\n* Hungarian: {{q|letter}} {{t+|hu|nagy}}, {{q|word, term, phrase, sentence etc.}} {{t+|hu|nagybetűs}}, {{t|hu|[[nagy]] [[kezdőbetűs]]}}\n* Indonesian: {{t+|id|kapital}}\n* Italian: {{t+|it|maiuscolo}}\n* Japanese: {{t+|ja|大文字|alt=大文字の|tr=おおもじの, ōmoji no}}\n* Korean: {{t|ko|[[대문자(大文字)]]-의}}\n* Polish: {{t+|pl|duży|m}}, {{t|pl|duża|f}}\n* Portuguese: {{t+|pt|maiúsculo}}\n* Russian: {{t+|ru|загла́вный}}, {{t+|ru|большо́й}}\n* Spanish: {{t+|es|capital}}, {{t+|es|versal}}, {{t+|es|titular}}\n* Ukrainian: {{t+|uk|заголовний}}\n* Volapük: {{t|vo|mayudik}}\n{{trans-bottom}}\n\n{{trans-top-see|of or relating to the head|cephalic|head}}\n* Hungarian: {{t+|hu|fej|alt=fej-}}, {{t+|hu|feji}}\n* Spanish: {{t+|es|capital}}\n{{trans-bottom}}\n\n{{trans-top|chief (in a political sense, as being the seat of the general government of a state or nation)}}\n* Spanish: {{t+|es|capital}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Interlingua: {{t-check|ia|capital}} (1); {{t-check|ia|excellente}} (2)\n{{trans-bottom}}\n\n====Interjection====\n{{en-intj}}\n\n# {{lb|en|slang|dated}} {{n-g|Used as an expression of approval, satisfaction, or delight.}}\n#: {{ux|en|That's an amazing idea! '''Capital'''!}}\n#* {{quote-book|en|year=1918|author={{w|Fyodor Dostoevsky}}|translator={{w|Constance Garnett}}|title={{w|White Nights (short story)|White Nights}}|page=83|text=\"'''Capital'''! And I shall soon get a bonus.\"}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/capital",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "decapitate",
    "surface": "decapitate",
    "ipa": {
      "uk": "/dɪˈkap.ɪt.eɪt/",
      "us": "/diˈkæp.ə.teɪt/"
    },
    "pos": "v",
    "rootIds": [
      "capit"
    ],
    "cefr": "B2",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "斩首，砍头",
    "decomposition": [
      {
        "form": "de",
        "lemma": "dē（去掉、离开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "拿掉、移走"
      },
      {
        "form": "capit",
        "lemma": "caput / capitis",
        "type": "root",
        "lang": "latin",
        "coreImage": "头颅·首要",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（动词化尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使…做"
      }
    ],
    "morphemeGloss": "de-(拉丁 dē「去掉、离开」) + capit-(头) + -ate(-āre 动词尾)：把头去掉 → 斩首、砍头",
    "mnemonic": "历史纪录片里刽子手举起斧头前，字幕打出 dē(去掉) + caput(头)——英语给这个动作起的名字，就是 decapitate",
    "examples": [
      {
        "en": "The executioner was ordered to decapitate the prisoner at dawn before the assembled crowd.",
        "zh": "刽子手奉命在黎明时分当着聚集的人群斩首那名囚犯。"
      }
    ],
    "collocations": [
      "decapitate a prisoner",
      "decapitated by a guillotine"
    ],
    "synonyms": [
      "behead"
    ],
    "cognates": [
      "capital",
      "capitulate",
      "decapitation",
      "recapitulate"
    ],
    "irregularities": [
      "root-teaching-required：decapitate 是 caput「头颅·首要」根 B2 动词入口——de-(去掉) + capit(头) + -ate，字面就是“去掉头”，与 decapitation(斩首这个行为/结果) 同词干，学生由此看到 capit- 的字面义，再理解 capitulate/recapitulate 的「头/章节」义就不突兀。",
      "台账核对：decapitate 台账 pos=v、cefr=B2，逐字照抄。",
      "词源引文：cache 原文 from French décapiter < Latin dēcapitāre，字面义「to de-head」——去头。",
      "同族对照：decapitate(动词「斩首」) 与 decapitation(名词「斩首」) 同根同家，本组两词并存；de- 在两词中都是「去掉」。",
      "词频注记：frequencyRank 12000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'decapitate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|décapiter}}, from {{der|en|la-lat|dēcapitāre}}, {{lit|to de-head|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/decapitate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "capitulate",
    "surface": "capitulate",
    "ipa": {
      "uk": "/kəˈpɪ.tjʊ.leɪt/",
      "us": "/kəˈpɪt͡ʃ.(j)ʊ.leɪt/"
    },
    "pos": "v",
    "rootIds": [
      "capit"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "（有条件地）投降；屈服",
    "decomposition": [
      {
        "form": "capitul",
        "lemma": "caput / capitis",
        "type": "root",
        "lang": "latin",
        "coreImage": "头颅·首要",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（动词化尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使…做"
      }
    ],
    "morphemeGloss": "capitul-(拉丁 capitulum「条款、章节」，caput 的指小形式：一小颗头 → 一条条列在页首的标题) + -ate：把投降条件一条条列成条款来谈 → 按条款投降 → 投降、屈服",
    "mnemonic": "被围城的将军递出的降书列了五条条款，每条一个 heading——按“章条(capitulum)”谈拢再放下武器，就是 capit(条款) + ulate 的 capitulate",
    "examples": [
      {
        "en": "After food and ammunition ran out, the besieged garrison had no choice but to capitulate.",
        "zh": "粮食和弹药耗尽后，被围困的守军别无选择，只能投降。"
      }
    ],
    "collocations": [
      "capitulate to demands",
      "refuse to capitulate",
      "force sb to capitulate"
    ],
    "synonyms": [
      "surrender",
      "yield",
      "submit",
      "give in"
    ],
    "antonyms": [
      "resist",
      "hold out"
    ],
    "cognates": [
      "capital",
      "decapitate",
      "decapitation",
      "recapitulate"
    ],
    "irregularities": [
      "词源引文：cache 原文 capitulātus（capitulō 的完成分词被动式），capitulō 本义「（书、文本）分条列于标题之下」→（16 世纪起）「讨价、谈判、召开会议」，来自 capitulum「heading, chapter, title」，caput 的指小形式（-ulum 指小尾）。",
      "义项链条：分条列标题 → 按条款谈判 → 谈判后放下武器 →（有条件）投降——「投降」是「按条款谈」的最终引申，不是「头」的直接动作。",
      "台账核对：capitulate 台账 pos=v、cefr=C1，逐字照抄；C1 不强制 root-teaching-required，教学锚点见 decapitate / recapitulate。",
      "证据前审说明：原候选 capitulation 因证据前审废弃，decapitation 为池内顶替词（台账已定稿）；capitulate 本身证据齐全，保留。",
      "词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capitulate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*kap-|id1=head}}\nThe [[#Adjective|adjective]] is first attested in 1528, the [[#Verb|verb]] in 1537; {{bor+|en|la-med|capitulātus|nocap=1}} {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{der|en|la-med|capitulō||(''originally; of a book, text'') to draw up under distinct headings; (''from the 15{{sup|th}} c.'') to bargain, parley, convene}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}} and {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{m|la|capitulum||heading, chapter, title}} + {{m|la|-ō|id=denominative|pos=verb-forming suffix}}, diminutive of {{m|la|caput||head}}, ultimately from {{der|en|ine-pro|*kap-|id=head}}. Common participial usage of the [[#Adjective|adjective]] up until {{w|Early Modern English}}.\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|intransitive|originally only in military setting}} To [[surrender]] on [[stipulate]]d terms, end all [[resistance]], [[give up]], go along with or [[comply]]. {{defdate|from the end of the 17{{sup|th}} c.}}\n#: {{syn|en|wave the white flag|see [[Thesaurus:surrender]]}}\n#: {{ant|en|Thesaurus:defeat}}\n#: {{ux|en|He argued and hollered for so long that I finally '''capitulated''' just to make him stop.}}\n#* {{RQ:Macaulay History of England|chapter=14|passage=The Irish, after holding out a week, '''capitulated'''.}}\n#* {{quote-journal|en|date=14 November 1957|author=Sputnik {{quote-gloss|pseudonym}}|title=My Son Hates School|journal=[[w:Daily Record (Scotland)|Daily Record]]|issue=19,357|location=Glasgow|publisher=Scottish Daily Record and Sunday Mail|page=2|pageurl=https://www.newspapers.com/newspage/1047462668/|columns=2–3|issn=0956-8069|oclc=500344244|passage=BEFORE school rocketed into his tiny world with about as much warning as a sputnik, my son knew only little hates. I knew he had got himself a bigger one when he said to me after his first day there: “School, I HATE IT!” He’s been hating it solidly ever since .&nbsp;.&nbsp;. for all of ten weeks. If I was school .&nbsp;.&nbsp;. I’d '''capitulate''' tomorrow. I’d bonfire the books, drain the inkwells and bust up the blackboard — if only he would stop hating. ''It’s wearing me out!''}}\n#* {{RQ:Guardian|date=2025-04-16|author=Helen Davidson|title=\nChinese state media tells Trump to ‘stop whining’ as trade war spirals|url=https://www.theguardian.com/world/2025/apr/16/chinese-state-media-tells-trump-to-stop-whining-as-trade-war-spirals|text=The [[CCP]] has refused to '''capitulate''' to Trump’s demands to come to the table and renegotiate their terms of trade.|archiveurl=https://web.archive.org/web/20261024185019/https://www.theguardian.com/world/2025/apr/16/chinese-state-media-tells-trump-to-stop-whining-as-trade-war-spirals|archivedate=24 October 2026}}\n# {{lb|en|ambitransitive|obsolete}} To draw up in [[chapter]]s, heads or articles; to [[enumerate]], [[specify]].\n#* {{quote-book|en|1593|author=w:Thomas Lodge|title=Life and Death of William Longbeard|text=The lawes {{...}} which we '''capitulate''' at sea {{...}} are not used on lande.}}\n#* {{quote-book|en|1608|author=w:Edward Topsell|title=Serpents|text=The places of serpents abode being thus generally '''capitulated'''.}}\n# {{lb|en|transitive|obsolete}} To draw up articles of [[agreement]] with; to propose {{l|en|term|id=condition, legally, in general}}s, [[treat]], [[bargain]], [[parley]].\n#* {{quote-book|en|year=1661|author=w:Peter Heylin|title=Ecclesia restaurata\n|passage=there '''capitulates''' with the king {{...}} to take to wife his daughter Mary}}\n# {{lb|en|transitive|obsolete}} To make conditions, [[stipulate]], [[agree]], [[formulate]], [[conclude]] (upon something).\n\n=====Derived terms=====\n{{col|en|precapitulate|uncapitulated|capitulator}}\n\n=====Translations=====\n{{trans-top|surrender; end all resistance; to give up; to go along with or comply}}\n* Albanian: {{t+|sq|kapitulloj}}\n* Arabic: {{t|ar|اِسْتَسْلَمَ}}\n* Armenian: {{t+|hy|անձնատուր լինել}}, {{t+|hy|հանձնվել}}\n* Azerbaijani: {{t|az|təslim olmaq}}\n* Belarusian: {{t|be|капітулява́ць|impf|pf}}, {{t|be|здава́цца|impf}}, {{t|be|зда́цца|pf}}\n* Bulgarian: {{t+|bg|капитули́рам|impf|pf}}, {{t+|bg|предавам|impf|alt=преда́вам се}}, {{t|bg|предам|pf|alt=преда́м се}}\n* Chinese:\n*: Mandarin: {{t+|cmn|投降|tr=tóuxiáng}} {{qualifier|to surrender}}, {{t+|cmn|屈從|tr=qūcóng}} {{qualifier|to submit/yield}}, {{t+|cmn|放棄|tr=fàngqì}} {{qualifier|to give up}}\n* Crimean Tatar: {{t|crh|kapitulirlemek}}\n* Czech: {{t+|cs|kapitulovat|impf|pf}}, {{t|cs|vzdávat|impf|alt=vzdávat se}}, {{t+|cs|vzdát|pf|alt=vzdát se}}\n* Danish: {{t|da|kapitulere}}, {{t|da|overgive|alt=overgive sig}}\n* Dutch: {{t+|nl|capituleren}}, {{t+|nl|overgeven|alt=zich overgeven}}\n* Esperanto: {{t+|eo|kapitulaci}}\n* Estonian: {{t|et|kapituleeruma}}\n* Finnish: {{t+|fi|antautua}}, {{t+|fi|luovuttaa}}, {{t+|fi|antaa periksi}}\n* French: {{t+|fr|capituler}}, {{t+|fr|rendre|alt=se rendre}}\n* Georgian: {{t|ka|დანებება}}\n* German: {{t+|de|kapitulieren}}, {{t+|de|ergeben|alt=sich ergeben}}\n* Greek: {{t+|el|παραδίδομαι}}, {{t+|el|συνθηκολογώ}}\n* Hindi: {{t-needed|hi}}\n* Hungarian: {{t|hu|[[megadja]] [[magát]]}}, {{t+|hu|kapitulál}}\n* Italian: {{t+|it|capitolare}}, {{t+|it|arrendersi}}\n* Japanese: {{t+|ja|降伏|tr=こうふくする, kōfuku suru|alt=降伏する}}\n* Kazakh: {{t|kk|берілу}}, {{t|kk|бағыну}}\n* Korean: {{t+|ko|항복하다}}\n* Kyrgyz: {{t+|ky|багынуу}}\n* Latvian: {{t|lv|kapitulēt}}\n* Lithuanian: {{t|lt|kapituliuoti}}\n* Macedonian: {{t|mk|капитули́ра|impf|pf}}, {{t|mk|се предава|impf}}, {{t|mk|се предаде|pf}}\n* Māori: {{t|mi|hauraro}}, {{t|mi|whakahauraro}}\n* Norwegian:\n*: Bokmål: {{t|nb|kapitulere}}, {{t|nb|overgi|alt=overgi seg}}\n* Persian: {{t+|fa|تسلیم شدن|tr=taslim šodan}}\n* Polish: {{t+|pl|kapitulować|impf}}, {{t+|pl|skapitulować|pf}}, {{t+|pl|poddawać|impf|alt=poddawać się}}, {{t+|pl|poddać|pf|alt=poddać się}}\n* Portuguese: {{t+|pt|capitular}}\n* Romanian: {{t+|ro|capitula}}\n* Russian: {{t+|ru|капитули́ровать|impf|pf}}, {{t+|ru|сдава́ться|impf}}, {{t+|ru|сда́ться|pf}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|капитули́рати|impf|pf}}, {{t|sh|предавати|impf|alt=преда́вати се}}, {{t|sh|предати|pf|alt=прѐдати се}}\n*: Latin: {{t+|sh|kapitulírati|impf|pf}}, {{t+|sh|predavati|impf|alt=predávati se}}, {{t+|sh|predati|pf|alt=prèdati se}}\n* Slovak: {{t|sk|kapitulovať|impf|pf}}, {{t|sk|vzdávať|impf|alt=vzdávať sa}}, {{t|sk|vzdať|pf|alt=vzdať se}}\n* Slovene: {{t|sl|kapitulirati|impf|pf}}, {{t|sl|predajati|impf|alt=predajati se}}, {{t|sl|predati|pf|alt=predati se}}\n* Spanish: {{t+|es|capitular}}, {{t+|es|rendirse}}, {{t+|es|desalzarse}}\n* Swedish: {{t+|sv|kapitulera}}, {{t+|sv|ge upp}}, {{t+|sv|resignera}}\n* Tajik: {{t|tg|таслим шудан}}\n* Thai: {{t|th|ยอมแพ้}}\n* Turkish: {{t+|tr|teslim olmak}}\n* Ukrainian: {{t|uk|капітулюва́ти|impf|pf}}, {{t+|uk|здава́тися|impf}}, {{t|uk|зда́тися|pf}}\n* Uzbek: {{t|uz|taslim boʻlmoq}}\n* Vietnamese: {{t+|vi|đầu hàng}}\n{{trans-bottom}}\n\n====Adjective====\n{{en-adj}}\n\n# {{lb|en|obsolete|as a participle}}\n## [[capitulated|Capitulated]]: [[agree]]d upon, [[convene]]d, [[settle]]d on, [[stipulated]].\n##* {{quote-book|en|1600|author=w:Philemon Holland|volume_plain=XXIV. VI. 512|title=A translation of Livy's {{w|Ab Urbe Condita}}|text=It was '''capitulate''' and convenanted, that {{...}} the river Himera, {{...}}}}\n## Reduced to [[head]]s, laid down under a certain number of heads or items.\n##: {{rfex|en}}\n# {{lb|en|botany}} Having or forming a [[capitulum]].\n#* {{quote-journal|en|1912|journal=w:New Phytologist|text=The aggregation of flowers into '''capitulate''' inflorescences is a character directly advantageous from the aspect of the biological function of cross-pollination.}}\n\n====Related terms====\n{{col|en\n|chapiter\n|chapter\n|capital\n|capitalism\n|captain\n|capitulation\n|capitulatory\n|chef\n|chief\n|recapitulate\n}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/capitulate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "decapitation",
    "surface": "decapitation",
    "ipa": {
      "uk": "/dɪˌkæp.ɪˈteɪ.ʃən/",
      "us": "/diˌkæp.əˈteɪ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "capit"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "斩首（的行为或实例）",
    "decomposition": [
      {
        "form": "de",
        "lemma": "dē（去掉、离开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "拿掉、移走"
      },
      {
        "form": "capit",
        "lemma": "caput / capitis",
        "type": "root",
        "lang": "latin",
        "coreImage": "头颅·首要"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（动作/结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…这个动作"
      }
    ],
    "morphemeGloss": "de-(去掉) + capit-(头) + -ation(-ātiō 动作名词)：把头去掉这个动作 → 斩首（的行为、实例）",
    "mnemonic": "博物馆展柜里的断头台说明牌写着“the ______ of Louis XVI”，横线处是那个把头去掉的事件名称——de(去) + capit(头) + ation(动作) 的 decapitation",
    "examples": [
      {
        "en": "Historians still debate who ordered the king's decapitation and why the court records fall silent.",
        "zh": "历史学家仍在争论是谁下令斩首国王，以及为何宫廷记录对此只字不提。"
      }
    ],
    "collocations": [
      "the decapitation of the king",
      "mass decapitation",
      "summary decapitation"
    ],
    "synonyms": [
      "beheading",
      "execution"
    ],
    "cognates": [
      "capital",
      "decapitate",
      "capitulate",
      "recapitulate"
    ],
    "irregularities": [
      "词源引文：cache 原文 from French décapitation（décapiter 的动作名词），与 decapitate 同词干。",
      "术语边界：decapitation 指“斩首这一行为或实例”，是 decapitate 的名词化；与 decapitate 并存于本组——动词记动作，名词记事件（the decapitation of the king）。",
      "台账核对：decapitation 台账 pos=n、cefr=C1，逐字照抄；C1 不强制 root-teaching-required。",
      "台账来历：decapitation 是证据前审后池内顶替 capitulation 的词（capitulation 证据前审废弃），origin=harvest。",
      "语域：C1 历史/新闻用语，例句落在“斩首事件”本义。",
      "词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'decapitation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fr|décapitation}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/decapitation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "recapitulate",
    "surface": "recapitulate",
    "ipa": {
      "uk": "/ɹiːkəˈpɪtʃʊleɪt/",
      "us": "/ɹiːkəˈpɪtʃʊleɪt/"
    },
    "pos": "v",
    "rootIds": [
      "capit"
    ],
    "cefr": "C2",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "概括，扼要重述",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（再、重新）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "再来一遍"
      },
      {
        "form": "capitul",
        "lemma": "caput / capitis",
        "type": "root",
        "lang": "latin",
        "coreImage": "头颅·首要",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（动词化尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使…做"
      }
    ],
    "morphemeGloss": "re-(再) + capitul-(要点、章节，capitulum < caput 头) + -ate：把各章节的“头(要点)”再走一遍 → 再过一遍主要观点 → 概括、扼要重述",
    "mnemonic": "课堂最后老师敲黑板：“把今天三章的 heading 再串一遍”——re(再) + capitul(要点) + ate，学生合上书就能 recapitulate 整节课",
    "examples": [
      {
        "en": "Before opening the floor to questions, the chair will recapitulate the three points the committee has agreed on.",
        "zh": "在开放提问之前，主席将先概括委员会已经达成共识的三点意见。"
      }
    ],
    "collocations": [
      "recapitulate the main points",
      "to recapitulate briefly"
    ],
    "synonyms": [
      "summarize",
      "review",
      "restate",
      "rehearse"
    ],
    "cognates": [
      "capital",
      "decapitate",
      "capitulate",
      "decapitation"
    ],
    "irregularities": [
      "词源引文：cache 原文 Latin recapitulāre「to go over the main points of a thing again」，re-(again) + capitulum「head, main part, chapter」，来自 caput + 指小尾 -ulum；英语表层分析 surf re- + capitulate。",
      "构词抓手：capitulum = caput(头) 的指小形 → 「章节、要点」（一章之头即其要点）；recapitulate = 把“头(要点)”再过一遍。",
      "术语边界：recapitulate 比 summarize 多一层“按原顺序重走一遍要点”的意味，学术与会议主持高频；与 recap(缩略版) 同源但更正式。",
      "台账核对：recapitulate 台账 pos=v、cefr=C2，逐字照抄；C2 不强制 root-teaching-required。",
      "词频注记：frequencyRank 25000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'recapitulate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la-lat|recapitulātus}}, past participle of {{m|la|[[recapitulo|recapitulāre]]||to go over the main points of a thing again}}, from {{af|la|re-|capitulum|t1=again|t2=head, main part, chapter|nocat=1}}, from {{suffix|la|caput|ulus|t1=[[head]]|pos2=diminutive suffix|alt2=ulum|nocat=1}}; see {{m|en|capitulate}}. {{surf|en|re-|capitulate}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/recapitulate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "line",
    "surface": "line",
    "ipa": {
      "uk": "/laɪn/",
      "us": "/laɪn/"
    },
    "pos": "n",
    "rootIds": [
      "line"
    ],
    "cefr": "A2",
    "frequencyRank": 180,
    "difficulty": 1,
    "gloss": "线，线条；（排队的）行；路线",
    "decomposition": [
      {
        "form": "line",
        "lemma": "linea",
        "type": "root",
        "lang": "latin",
        "coreImage": "线条·直线"
      }
    ],
    "morphemeGloss": "line-(拉丁 linea「亚麻搓成的细线」)：一根连续不断的细长物 → 线、线条；人或物依次排成的连续一列 → 行、队伍；交通运行的固定路径 → 路线",
    "mnemonic": "裁缝从卷轴里拉出软尺，在布上绷出一条笔直的记号线——那根能被拉直、画到底的细长物，就是 line",
    "examples": [
      {
        "en": "The train crossed the desert on a perfectly straight line for nearly two hundred kilometres.",
        "zh": "那列火车在沙漠中沿一条笔直的线路行驶了将近两百公里。"
      }
    ],
    "collocations": [
      "draw a line",
      "cross the line",
      "bus line",
      "product line",
      "the bottom line"
    ],
    "synonyms": [
      "row",
      "stroke",
      "route",
      "queue"
    ],
    "cognates": [
      "linear",
      "outline",
      "lineage",
      "delineate"
    ],
    "irregularities": [
      "root-teaching-required：line 是 linea「线条·直线」根 A2 名词入口——line 直接承接拉丁 linea（亚麻线），是本根最日常的锚点：学生先记住 line = 线，再看 linear(线性的)、outline(外轮廓)、lineage(血脉的一条线)、delineate(沿边描线)，五个词都是同一根亚麻线的变体。",
      "台账核对：line 台账 pos=n、cefr=A2，逐字照抄；A2 档与既有 method/patient/absorb 同档，本项目无 A1 词。",
      "词源引文（双股标注 needs-review）：cache 原文英语 line 有日耳曼一股（古英语 līne「line, cable, rope」< *līnā「flax 亚麻」），并受古法语 ligne < 拉丁 linea 影响；最古义为「rope, cord, thread 绳、线」，由此引申 path(路径) 与 continuous mark(连续痕迹)。词根侧按冻结 originForm Latin linea，英语词的双股来历留证据层核定。",
      "拼写提醒：本词为 A2 高频词，例句取“直线、线路”义；cloze 语境用 straight ______ 固定搭配。",
      "词频注记：frequencyRank 180 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{ety|en|:inh|id=path|enm:line<id:rope>|:influence|frm:ligne|tree=1}}\nFrom {{inh|en|enm|line}}, {{m|enm|lyne}}, from {{inh|en|ang|līne||line, cable, rope, hawser, series, row, rule, direction}}, from {{inh|en|gmw-pro|*līnā}}, from {{inh|en|gem-pro|*līnǭ||line, rope, flaxen cord, thread}}, from {{inh|en|gem-pro|*līną||flax, linen}}, from {{der|en|ine-pro|*līno-||flax}}.\nInfluenced in {{m+|enm|-|w=1}} by {{m|frm|ligne||line}}, from {{m|la|linea}}. More at {{m|en|linen}}.\n\nThe oldest sense of the word is “rope, cord, thread”; from this the senses “path”, “continuous mark” were derived.\n\n====Noun====\n{{en-noun}}\n\n# A [[path]] through two or more [[point]]s (''compare ‘[[segment]]’''); a continuous mark, including as made by a [[pen]]; any [[path]], curved or straight. <!-- should this be split into two senses: \"path\" and \"mark\" ? -->\n#: {{ux|en|The arrow descended in a curved '''line'''.}}\n## {{lb|en|geometry}} An [[infinite]]ly [[extend]]ing [[one-dimensional]] [[figure]] that has no [[curvature]]; one that has [[length]] but not [[breadth]] or [[thickness]].\n##: {{syn|en|straight line}}\n## {{lb|en|geometry|informal}} A [[line segment]]; a [[continuous]] [[finite]] [[segment]] of such a figure.\n##: {{syn|en|line segment}}\n## {{lb|en|graph theory}} An [[edge]] of a [[graph]].\n## {{lb|en|geography}} A [[circle]] of [[latitude]] or of [[longitude]], as represented on a [[map]].\n## {{lb|en|geography|'the line' or 'equinoctial line'}} The [[equator]].\n## {{lb|en|music}} One of the straight [[horizontal]] and [[parallel]] prolonged [[stroke]]s on and between which the [[note]]s are placed.\n## {{lb|en|cricket}} The [[horizontal]] [[path]] of a [[ball]] towards the [[batsman]] (see also [[length]]).\n## {{lb|en|soccer}} The [[goal line]].\n##* {{quote-journal|en|date=October 1, 2011|author=Clive Lindsay|work=BBC Sport\n|title=Kilmarnock 1-2 St Johnstone\n|url=http://news.bbc.co.uk/sport2/hi/football/scot_prem/15045413.stm\n|passage=St Johnstone's Liam Craig had to clear off the '''line''' before Steven Anderson sent a looping header into his own net for the equaliser on 36 minutes.}}\n## {{lb|en|automotive}} A particular path taken by a [[vehicle]] when driving a [[bend]] or [[corner]] in the road.\n##* {{quote-journal|en|date=Feb 2021|journal= The Road Ahead|location=Brisbane|page=10|column=3|text=\"I guess it's like race cars - if you get the right '''line''' you can come out at top speed.\"}}\n# {{senseid|en|rope-cord-string-thread-cable}} A [[rope]], [[cord]], [[string]], [[thread]]{{,}} or [[cable]], of any thickness.\n# {{senseid|en|hose-tube-pipe}} A [[hose]], [[tube]]{{,}} or [[pipe]], of any size.\n#: {{ux|en|a brake '''line'''}}\n#: {{ux|en|the main water '''line''' to the house}}\n# [[direction|Direction]], [[path]].\n#: {{ux|en|the '''line''' of sight}}\n#: {{ux|en|the '''line''' of vision}}\n# A [[procession]], either [[physical]] or [[conceptual]], which results from the [[application]] or [[effect]] of a given [[rationale]] or other controlling principles of [[belief]], [[opinion]], [[practice]], or [[phenomenon]].\n#: {{ux|en|'''line''' of thinking}}\n#: {{ux|en|In order to maintain a consistency in the defense, I will follow the '''line''' established by attorney Jacobs of allowing the prosecution to suggest motives, and then refuting them.}}\n# The [[wire]] connecting one [[telegraphic]] [[station]] with another, a telephone or internet cable between two points: a [[telephone]] or [[network]] [[connection]].\n#: {{ux|en|I tried to make a call, but the '''line''' was dead.}}\n#: {{ux|en|a dedicated '''line''';&emsp; a shared '''line'''}}\n#: {{ux|en|Please speak up, the '''line''' is very faint.}}\n#* {{quote-book|en|year=1954|year_published=1957|author=w:Ian Fleming|title={{w|Live and Let Die (novel)|Live and Let Die}}|volume=|location=London|publisher=Pan Books|chapter=Nigger Heaven|page=45|passage=The '''line''' went dead. His eyes bright, The Whisper took up a fistful of plugs and started talking to the town.}}\n# A [[clothesline]].\n#: {{ux|en|We need to take the clothes off the '''line'''. The news reported a [[front]] is coming in from the east, and we can expect heavy rain and maybe [[hail]].}}\n#* {{quote-book|en|author=Joan Morrison|title=Share House Blues|publisher=Boolarong Publications|year=1985|page=26|passage=She feels guilty for pampering him, and salves her conscience by bossily ordering him to go and fetch the clothes from the '''line'''[.]}}\n# A short [[letter]], a written form of [[communication]].\n#: {{syn|en|epistle|letter|note}}\n#: {{ux|en|Drop me a '''line'''.}}\n#* {{RQ:Bramah Max Carrados|passage=You don't mind giving me a '''line''' of introduction to your niece?}}\n# A [[connect]]ed series of public [[conveyance]]s, as a [[roadbed]] or [[railway]] [[track]]; and hence, an [[establish]]ed [[arrangement]] for forwarding [[merchandise]], etc.; a [[railroad line]], [[railway line]], {{w|Elizabeth Line}} etc.\n#: {{ux|en|a '''line''' of stages}}\n#: {{ux|en|an express '''line'''}}\n# {{lb|en|especially|military}} A [[trench]] or [[rampart]], or the non-physical demarcation of the extent of the territory occupied by specified forces.\n# The exterior [[limit]] of a figure or territory: a [[boundary]], [[contour]], or [[outline]]; a [[demarcation]].\n#* {{quote-book|en|year=1674|author=w:John Milton|title=s:Paradise Lost\n|volume=IV|passage=''Eden'' stretch'd her '''Line''' / From ''Auran'' Eastward to the Royal Towrs / Of great ''Seleucia'',}}\n# A [[conceptual]] [[division]] or [[distinction]].\n#: {{ux|en|[[fine line|fine '''line''']]}}\n#* {{quote-journal|en|journal=w:Architectural Digest|date=May 2026|volume=83|issue=4|title=Grab a Chair|author=Hannah Martin|quotee=Robell Awake|page=24\n|text=As he points out, \"In a lot of these traditions, there's less of a '''line''' between art and craft.\"}}\n# A long tape or ribbon marked with units for measuring; a [[tape measure]].\n# {{lb|en|obsolete}} A measuring line or cord.\n#* {{RQ|en|KJV|ISA|44:13|passage=The carpenter stretcheth out his rule; he marketh it out with a '''line'''; he fitteth it with planes, and he marketh it out with the compass, and maketh it after the figure of a man, according to the beauty of a man; that it may remain in the house.}}\n# That which was measured by a line, such as a field or any piece of land set apart; hence, [[allot]]ted place of [[abode]].\n#* {{RQ|en|KJV|PSA|16:6|passage=The '''lines''' are fallen unto me in pleasant places; yea, I have a goodly heritage.}}\n# {{senseid|en|skin crease}} A threadlike [[crease]] or [[wrinkle]] marking the face, hand, or body; hence, a characteristic mark.\n# {{cap|lineament}}; [[feature]]; [[figure]] (of one's body).\n# {{senseid|en|queue, especially for waiting}} A more-or-less [[straight]] [[sequence]] of people, objects, etc., either arranged as a [[queue]] or [[column]] and often waiting to be [[process]]ed or [[deal with|dealt with]], or arranged [[abreast]] of one another in a [[row]] (and contrasted with a [[column]]), as in a military [[formation]]. {{defdate|from mid-16th c.}}\n#: {{syn|en|lineup|q1=Canada|queue|q2=UK, Ireland|tail}}\n#: {{collocation|en|get in '''line'''}}\n#: {{ux|en|The '''line''' forms on the right.}}\n#: {{ux|en|There is a '''line''' of houses.}}\n#* {{quote-book|en|year=1817|author={{w|Percy Bysshe Shelley|Percy Shelley}}|title=s:The Revolt of Islam\n|passage=A band of brothers gathering round me, made, / Although unarmed, a steadfast front{{...}}now the '''line''' / Of war extended, to our rallying cry / As myriads flocked in love and brotherhood to die.}}\n## {{lb|en|military|nautical}} {{ellipsis of|en|line of battle}}.\n# {{lb|en|military}} The regular [[infantry]] of an [[army]], as distinguished from [[militia]], [[guards]], volunteer corps, [[cavalry]], [[artillery]]{{,}} etc.\n# {{lb|en|music}} A series of [[note]]s forming a certain part (such as the bass or melody) of a greater work.\n#* {{quote-book|en|year=2015|author=Mícheál Houlahan; Philip Tacka|title=Kodály in the Third Grade Classroom\n|passage=Students and the instructor sing the harmony '''line''' while the instructor plays the melody '''line''' on the piano.}}\n# {{senseid|en|lineage}} A [[series]] or [[succession]] of [[ancestor]]s or [[descendant]]s of a given person; a [[family]] or [[race]]; compare {{m|en|lineage}}.\n# A small amount of text. Specifically:\n## A [[written]] or [[printed]] [[row]] of [[letter]]s, [[word]]s, [[number]]s{{,}} or other [[text]], especially a row of words extending across a page or [[column]], or a blank in place of such text.\n##: {{syn|en|row}}\n##: {{ux|en|The answer to the comprehension question can be found in the third '''line''' of the accompanying text.}}\n## A [[verse]] (in poetry).\n##* {{quote-book|en|year=1609|author=w:William Shakespeare|title=[[s:Sonnet 71 (Shakespeare)|Sonnet 71]]\n|passage=Nay if you read this '''line''', remember not, / The hand that writ it.}}\n## A [[sentence]] of [[dialogue]], especially {{defdate|from late 19th c.}} in a play, movie{{,}} or the like.\n##: {{ux|en|He was perfecting his pickup '''lines''' for use at the bar.}}\n##: {{ux|en|\"It is what it is\" was one of his more annoying '''lines'''.}}\n##* {{quote-book|en|title=Actor training|page=138|author=Alison Hodge|year=2010|passage=Anyone who has worked with Littlewood will wince at the memory of going over single '''lines''' time and time again, each actor in turn speaking the '''line''' until the valid intonation, phasing and emphasis emerged.}}\n##* {{RQ:Time|title=Can I Ask Someone if They’re on Ozempic?|author=Angela Haupt|date=Jan 29 2026\n|text=Many have reported success shutting down the conversation with '''lines''' like these: “I'm making healthier choices. I'm going to the gym. I'm being mindful of what I'm eating, or I'm working with a health care professional.”\n|url=https://time.com/7358259/asking-about-ozempic-body-talk/\n|archiveurl=https://web.archive.org/web/20260201212757/https://time.com/7358259/asking-about-ozempic-body-talk/}}\n## {{senseid|en|lie-exaggeration-spin}} A [[lie]], [[exaggeration]], or [[spin#Noun|spin]], especially one said to gain another's [[approval]] or prevent losing it.\n##: {{ux|en|Don't feed me a '''line'''!}}\n### {{senseid|en|Q2312067}} {{ellipsis of|en|pick-up line<id:Q2312067>}}.\n# Course of [[conduct]], thought, [[occupation]], or [[policy]]; method of [[argument]]; [[department]] of [[industry]], trade, or intellectual activity. {{defdate|from earlier 17th c.}}\n#* {{RQ:Coleridge Table Talk|volume=I|chapter=Kean|page=25|passage=He [Mackintosh] is uncommonly powerful in his own '''line'''; but it is not the '''line''' of a first-rate man.}}\n#* {{quote-book|en|year=1950|author=Norman Lindsay|authorlink=Norman Lindsay|title={{w|Dust or Polish?}}|publisher=Angus and Robertson|location=Sydney|page=77|passage=\"What you mean, comparing me to them botchers and bunglers? There ain't anybody but me in the furniture restoring '''line'''.\"}}\n# The [[official]], [[state]]d [[position]] (or set of positions) of an individual or group, particularly a political or religious [[faction]]. {{defdate|from later 19th c.}}\n#: {{ux|en|Remember, your answers must match the [[party line|party '''line''']].}}\n#* {{RQ:Guardian|author=Jonathan Liew|title=Germany trapped between past and future with team lost in identity malaise|date=2026-06-28|url=https://www.theguardian.com/football/2026/jun/28/germany-world-cup-2024-jurgen-klopp-julian-nagelsmann|passage=If that was the '''line''', then fair enough. Albeit, a '''line'''  {{quote-gloss|Julian}} Nagelsmann may have wanted to run past his players before they did their post-match media duties. “|archiveurl=https://web.archive.org/web/20261017172542/https://www.theguardian.com/football/2026/jun/28/germany-world-cup-2024-jurgen-klopp-julian-nagelsmann|archivedate=17 October 2026}}\n# {{lb|en|slang}} [[information|Information]] about or [[understanding]] of something. {{ng|(Mostly restricted to the expressions ''get a line on'', ''have a line on'', and ''give a line on''.)}}\n#: {{ux|en|Judy gave me a '''line''' on a lawyer who's supposed to be the best in the business.}}\n#* {{quote-journal|en|journal=Saturday Evening Post|date=11 March 1916|title=His Folks|author=Charles E. Van Loan|url=https://books.google.ca/books?id=g54xAQAAMAAJ&pg=GBS.RA10-PA74|text=She's got the best '''line''' on Hickey. Maybe she knows a way to put the heart back into him.}}\n# A set of [[product]]s or [[service]]s sold by a [[business]], or by extension, the business itself. {{defdate|from early 19th c.}}\n#: {{ux|en|'''line''' of business, product '''line'''}}\n#: {{ux|en|How many buses does the '''line''' have?}}\n#: {{ux|en|The air'''line''' is in danger of bankruptcy.}}\n#* {{quote-journal|en|year=1890|author=Illinois State Dairymen's Association|journal=Annual Report|volume=16|page=21\n|passage=Have nothing to do with snide goods; let it be known throughout the world that the farmers and dairymen, yea, and those engaged in other industries in the great State of Illinois, produce only the best of everything in their '''lines''', and we will be the last to feel the effects of over-production.}}\n#* {{quote-journal|en|journal=Popular Woodworking|date=August 2026|volume=290|number=4|title=Kreg's New Ionic Drive Cordless Tools|author=Collin Knoff|page=9\n|text=Last year, just ahead of Woodworking in America, ''Kreg Tool'' introduced its new Ionic Drive '''line''' of cordless power tools.}}\n# {{lb|en|stock exchange}} A number of [[share]]s taken by a [[jobber]].\n# Any of an ill-defined set of [[unit]]s of [[length]], varying according to the country, [[discipline]], industry, and date of application, commonly with no indication of the intended magnitude:\n#* {{quote-book|en|year=1847|author=Sir Erasmus Wilson|title=On Diseases of the Skin. Second edition\n|passage=Withof estimates that the hair of the beard grows one line (French) in the course of a week, let us call it one line and a half (Engish); this would amount to six inches and a half yearly...}}\n## {{lb|en|historical}} A tsarist-era [[Russian]] unit of measure, approximately equal to one [[tenth]] of an English inch, used especially when measuring the calibre of firearms.\n## One [[twelfth]] of an [[inch]].\n##* {{quote-book|en|year=1883|author=Alfred Swaine Taylor; Thomas Stevenson|title=The principles and practice of medical jurisprudence\n|passage=The cut is measured in thickness from a quarter of a '''line''' to a '''line''' and a half (a '''line''' is one-twelfth of an inch).}}\n## One [[sixteenth]] of an inch.\n## One [[fortieth]] of an inch.\n##* {{quote-book|en|year=1922|title=Hearings Before the Committee on Finance, United States Senate|chapter=Statement of James Turner, Representing Universal Button Fastening Co., Detriot, Mich.|page=5337\n|passage=In case any of the committee do not understand what is meant by a rate per '''line''', I may say that buttons, being very small, are not measured by the foot or inch, but by the line, a line being one-fortieth of an inch. For example, that is a 27-'''line''' button{{nb...}}.}}\n# {{lb|en|advertising}} {{ellipsis of|en|agate line}} (one fourteenth of an inch).\n#* {{quote-journal|en|year=1912|journal=Miscellaneous Series|issue=7-11|page=25\n|passage=Advertising rates, line contract, less than 500 agate lines, 12 cents per line; 1,000 to 2,000 lines, 7 cents; 5,000 to 10,000 lines, 5 cents.}}\n# {{lb|en|historical}} A [[maxwell]], a unit of [[magnetic]] [[flux]].\n# {{lb|en|baseball|slang|1800s|with \"the\"}} The [[batter]]'s [[box]].\n# {{lb|en|fencing}} The [[position]] in which the [[fencer]]s hold their [[swords]]. <!-- but: -->\n#: {{synonyms|en|line of engagement}}\n#* {{quote-book|en|year=1861|author=George Chapman|title=Foil Practice, with a Review of the Art of Fencing|page=12\n|passage=Thus, for example, in the '''line''' of Quarte, the direct thrust is parried by dropping the point under the adversary's blade and circling upwards, throwing off the attack in the opposite '''line''' (that of Tierce), and upon the direct thrust in the '''line''' of Tierce, by a similar action throwing off the attack in the opposite '''line''' (that of Quarte).}}\n# {{lb|en|engineering}} [[proper|Proper]] relative [[position]] or [[adjustment]] (of parts, not as to design or proportion, but with reference to smooth working).\n#: {{ux|en|the engine is in '''line''' / out of '''line'''}}\n# {{c|en|Cocaine}}{{lb|en|informal}} A [[portion]] or [[serving]] of a [[powdery]] [[recreational]] [[drug]], especially [[cocaine]], formed into a line on a flat surface in [[preparation]] for [[snort]]ing.\n#: {{ux|en|I watched him take a '''line''' of cocaine.}}\n# {{lb|en|obsolete}} {{cap|instruction}}; [[doctrine]].\n#* {{RQ|en|KJV|PSA|19:4|passage=Their '''line''' is gone out through all the earth, and their words to the end of the world. In them hath he set a tabernacle for the sun. <!--does this belong under this sense, or another (extant or to-be-added) one?-->}}\n# {{lb|en|genetics}} A [[population]] of cells derived from a single cell and containing the same genetic makeup.\n# (perfusion line) a set composed of a spike, a drip chamber, a clamp, a Y-injection site, a three-way stopcock and a catheter.\n# {{lb|en|ice hockey}} A group of [[forward]]s that play together.\n# {{lb|en|Australian rules football}} A set of positions in a team which play in a similar position on the field; in a traditional team, consisting of three players and acting as one of six such sets in the team.\n# {{lb|en|medicine|colloquial}} A [[vascular]] [[catheter]].\n#: {{ux|en|patient had a '''line''' inserted}}\n#: {{ux|en|'''line''' sepsis}}\n\n=====Derived terms=====\n{{col4|en\n|11 lines\n|18-yard line\n|above-line\n|above the line\n|absorption line\n|acanthiomeatal line\n|accommodation line\n|across the line\n|address line\n|advanced stop line\n|adviceline\n|agonic line\n|air line|fenderline|gradeline|lineish|roadline|snagline|starline|sub-bassline|trashline|voiceline|weedline|windowline|yellowline\n|airline\n|A-line\n|aline\n|along the lines of\n|anchor line\n|apse line\n|Armstrong line\n|Armstrong's line\n|arterial line\n|art line\n|assembly line\n|asymmetric digital subscriber line\n|attention line\n|backline\n|back line\n|balkline\n|Balmer line\n|bankline\n|barline,bar line\n|baseline,bassline\n|battle-line,battleline,battle line\n|baulk line\n|beachline\n|beamline\n|beardline\n|Beau's lines\n|bee-line,beeline\n|beer line\n|below the line\n|beltline\n|between the lines\n|bikini line\n|bikini line incision\n|birthline\n|bitline\n|blackline\n|Blaschko's line\n|Blaschko's lines\n|bloodline\n|blue line\n|blueline\n|blue line process\n|blur the line\n|blur the lines\n|body line\n|bombline\n|borderline\n|bottom line,bottom-line\n|bottom of the line\n|brake line\n|branch line\n|breadline\n|bread line\n|breast line\n|bridgeline\n|bright line\n|bright-line rule\n|Brighton line\n|bring into line\n|broadline\n|Brocard line\n|browline\n|bucket line\n|bulkhead line\n|bungee line\n|buntline\n|bus line\n|bustline\n|buttock line\n|byline\n|Cantlie line\n|capital market line\n|capline\n|careline\n|carline\n|cash on the line\n|catchline\n|cave line\n|Cayley lines\n|cell line\n|centerline\n|center line\n|centreline\n|chalk line\n|Champy's line\n|chatline\n|chat line\n|chat-up line\n|cheatline\n|childline\n|chorus line\n|chow line\n|chowline\n|circline\n|clear one's lines\n|clewline\n|clew line\n|cliffline\n|clothesline\n|clothes line\n|cloudline\n|coachline\n|coastline\n|codeline\n|cod line,codline\n|coline\n|color inside the lines\n|color line\n|color outside the lines\n|colour inside the lines\n|colour outside the lines\n|come down the line\n|command line\n|command-line interface\n|command line interface\n|command-line interpreter\n|complex line\n|complex projective line\n|conga line\n|contact line\n|containment line\n|continuation line\n|contour line\n|cookline\n|copyline\n|cork line\n|corkline\n|correction line\n|counterline\n|countline\n|county line\n|coverline\n|crane-line\n|craze line\n|cream line\n|creamline\n|credit line\n|creekline\n|crestline\n|crisis line\n|critical line\n|crossed line\n|crossing the line\n|crossline\n|cross the line\n|crotchline\n|crow-line\n|cut in line\n|cutline\n|cut line\n|danceline\n|dandy line\n|Date Line\n|dateline\n|datum line\n|Davis Line\n|deadline\n|defensive line\n|defensive line of scrimmage\n|delay line\n|deline\n|demarcation line\n|Derby Line\n|desire line\n|DEW line\n|digital subscriber line\n|disassembly line\n|distance line\n|dividing line\n|domination line\n|doorline\n|dotted bar line\n|dotted line\n|double bar line\n|double-line whip\n|double vertical line\n|double yellow line\n|down-line\n|down line\n|down the line\n|dragline\n|draw a line\n|draw a line in the sand\n|draw a line under\n|draw lines in the sand\n|draw the line\n|drip line\n|dripperline\n|driveline\n|dropline\n|drop someone a line\n|drumline\n|dry line\n|dryline\n|Durand Line\n|dyeline\n|eddyline\n|eigenline\n|elevated line\n|emission line\n|empire line\n|end line\n|end of the line\n|enemy line\n|equiglacial line\n|equinoctial line\n|Euler line\n|eyeline\n|fall in line\n|fall line\n|fancy line\n|fatherline\n|fault-line\n|fault line\n|feeder line\n|feed line\n|feedline\n|female line\n|fenceline,fence line\n|field line\n|fill line\n|fine line\n|finishing line\n|finish line\n|fireline\n|firing line\n|firm line\n|first-line\n|fishing line\n|fishline\n|flashline\n|flatline\n|flat line\n|flight line\n|floatline\n|flow line\n|flowline\n|fly line\n|fog line\n|food line\n|foreline\n|formline\n|forward line\n|foul line\n|frameline\n|Frauenhofer's line\n|Fraunhofer line\n|freeline\n|free-throw line\n|Frenkel line\n|front-line\n|front line\n|frontline\n|frost line\n|fuel line\n|full-line forcing\n|gain line\n|gangline\n|gapeline\n|gas line\n|gateline\n|general line\n|Gergonne line\n|germline\n|geronimo line\n|Geronimo line\n|get across the line\n|get a line on\n|get in line\n|get over the line\n|get someone in a line\n|Ginger Line\n|girthline\n|give someone line\n|goal-line\n|goal line\n|gobline\n|grainline\n|Green Line\n|greenline\n|green line\n|greyline\n|grey line\n|gridline\n|grind line\n|grounding line\n|groundline\n|growth arrest line\n|guardline\n|guideline\n|guide line\n|gumline\n|gun line\n|gunline\n|Gunter's line\n|guyline\n|guy line\n|gyroline\n|hair line\n|hairline\n|Hajnal line\n|half-court line\n|half-line\n|halfway line\n|handline\n|hardline\n|hard-line\n|hard line\n|hard lines\n|Harris line\n|Hart's line\n|head line\n|headline\n|head-of-line\n|heart line\n|heartline\n|heaving line bend\n|hedgeline\n|helpline\n|hem-line\n|hemline\n|Hickman line\n|high line\n|highline\n|highlining\n|high-voltage transmission line\n|hintline\n|hipline\n|hit off the line\n|hog line\n|hog line violation\n|hold the line\n|hoodline\n|hook-and-liner\n|hook, line and sinker\n|hoseline\n|hot line\n|hotline\n|houseline\n|hydrogen line\n|imaginary line\n|implied line\n|infoline\n|inkline\n|in-line\n|in line\n|in-line engine\n|in-line expansion\n|in-line skate\n|in-line skater\n|in-line skating\n|in line with\n|inside line\n|interline\n|International Date Line\n|in the line of duty\n|isogonal line\n|isoline\n|isotropic line\n|jawline\n|joint line\n|joke line\n|Joret line\n|jugline\n|jump the line\n|Karman line\n|Kármán line\n|Kerley line\n|keyline\n|kickline\n|kill line\n|k-line\n|land line\n|landline\n|lashline\n|lash line\n|lateral line\n|laugh line\n|laughter-lines\n|laughter lines\n|laundry line\n|lay on the line\n|leading line\n|leadline\n|lead line\n|lead the line\n|lease line\n|ledger line\n|leechline\n|leech line\n|leger line\n|ley line\n|lifeline\n|life-line\n|life line\n|liftline\n|light line\n|limbline\n|limit line\n|lineable\n|line abreast\n|line ahead\n|line and length\n|line art\n|linebacker\n|linebacking\n|line-ball\n|line-blue\n|line bracelet\n|line brawl\n|line break\n|linebreeding\n|line breeding\n|linebroadening\n|line by line\n|line car\n|line card\n|linecaster\n|linecasting\n|line charge\n|line chart\n|line-clear\n|line cliché\n|line code\n|line conch\n|line conductor\n|line cook\n|line crash\n|linecut\n|line-dance\n|line dance\n|line dancing\n|line defect\n|line doubler\n|line drawing\n|linedrawing\n|line drawn in water\n|line drawn on water\n|line drop\n|line-dry\n|line edit\n|line-edit\n|line editing\n|line element\n|line engraving\n|line feed\n|linefill\n|line fish\n|line fisher\n|line fishing\n|lineflow\n|line function\n|line gauge\n|line graph\n|line gun\n|linehaul\n|line haul\n|line-height\n|line hypnosis\n|line infantry\n|line integral\n|line in the sand\n|line item\n|line-item veto\n|line judge\n|linel\n|lineless\n|linelet\n|linelike\n|line lock\n|line-loin merger\n|linemaker\n|lineman\n|line manager\n|line marriage\n|linemate\n|linemode\n|line noise\n|line number\n|Line of Actual Control\n|line of apsides\n|line of attack\n|line of battle\n|line of battle ship\n|line of beauty\n|line of best fit\n|line of Blaschko\n|line of business\n|line of centers\n|line of communication\n|line of communications\n|line of contact\n|line of country\n|line of credit\n|line of dance\n|line of dip\n|line of duty\n|line officer\n|line of fire\n|line of force\n|line of inquiry\n|line of least resistance\n|line of levels\n|line of life\n|line of march\n|line of nodes\n|line of operations\n|line of play\n|line of purples\n|line of questioning\n|line of scrimmage\n|line of seven\n|line-of-sight\n|line of sight\n|line of striction\n|line of succession\n|line of supply\n|line of thought\n|line of work\n|lineoid\n|line out\n|line-out\n|line plot\n|line printer\n|line scan\n|linescore\n|line segment\n|line shaft\n|line shafting\n|lineshape\n|line shooting\n|lineside\n|line slip\n|linesman\n|lines of Blaschko\n|linespace\n|linespacing\n|line spectrum\n|line speed,linespeed\n|linesperson\n|line storm\n|linestrength\n|linestring\n|lineswoman\n|line thrower\n|line to gain\n|line tub\n|line umpire\n|line-up\n|line up behind\n|line up one's ducks\n|linewalker\n|line walker\n|line weight\n|linewidth\n|linewise\n|linework\n|lineworker\n|liney\n|linotype\n|lipline\n|load line\n|load water line\n|logline\n|log line\n|longe line\n|long gray line\n|long line\n|longline\n|long-line bra\n|long-line brassiere\n|loop line,loopline\n|losing line\n|lowline\n|low line\n|lubber line\n|Lüders' line\n|lunchline\n|lunge line\n|Mackie line\n|Maginot Line\n|magistral line\n|main line\n|mainline\n|makeline\n|male line\n|marionette line\n|marriage line\n|marriage lines\n|Mason and Dixon line\n|Mason-Dixon line\n|Mason's and Dixon's line\n|mass line\n|matrilineal line\n|McDowell line\n|median line\n|melodic line\n|Mendoza line\n|mermaid's fishing line\n|midline\n|milk line\n|misline\n|miter line\n|mitre line\n|Mogadishu line\n|monoline\n|mooring line\n|morning line\n|motherline\n|mother's line\n|mouthline\n|multiline\n|multi-line\n|Munson-Nixon Line\n|mylohyoid line\n|nearline\n|neatline\n|neat line\n|neckline\n|neutron drip line\n|newline\n|nightline\n|nine-dash line\n|Nobert's lines\n|nose line\n|no-sky line\n|number line\n|oblique line\n|occult line\n|Oder-Neisse Line\n|offensive line\n|offensive line of scrimmage\n|off line\n|offline\n|old-line\n|oldline\n|one-liner\n|one-line sky\n|one-line whip\n|online\n|on line\n|on the line\n|on the lines of\n|opening line\n|ordinary line\n|outline\n|out of line\n|overhead line\n|overline\n|overstep the line\n|over the line\n|over-the-line\n|paceline\n|panty line\n|party line\n|Pascal lines\n|passenger dedicated line\n|pathline\n|patrilineal line\n|payline\n|peace line\n|pectinate line\n|pedal line\n|pelvic lines\n|penetration line\n|penny-a-line\n|Philo line\n|phone line\n|picket line\n|pickup line\n|pick-up line\n|pick up line\n|pierhead line\n|pipeline,pipe line\n|plain line\n|playline\n|Plimsoll line\n|plot line\n|plotline\n|Plücker lines\n|plumb line\n|point-in-line\n|polar line\n|police line\n|polyline\n|potline\n|poverty line\n|power line\n|power-line\n|power-line communication\n|power line communication\n|power transmission line\n|production line\n|product line\n|projective line\n|property line\n|pseudoline\n|punchline\n|punch line\n|put one's ass on the line\n|Q-line\n|questline\n|quitline\n|racing line\n|radical line\n|rail line\n|railroad line\n|railway line\n|raise the line\n|ramline\n|ratline\n|read between the lines\n|real line\n|real number line\n|receiving line\n|red line\n|redline\n|red-line torpedo barb\n|reef line\n|reline\n|renban line\n|retention line\n|reverse line feed\n|rhumb line\n|rhumb-line\n|ridgeline\n|rising line\n|rod line\n|roofline\n|rope line\n|ropeline\n|run lines\n|running line\n|Saint Michael's line\n|salt line\n|sample line\n|scan line\n|scanline\n|scare-line\n|scare line\n|Schreger line\n|scoreline\n|sealine\n|seamline\n|secant line\n|second line\n|second-line\n|security market line\n|seedline\n|seismic line\n|selfline\n|service line\n|setline\n|sex line\n|shearline\n|shear line\n|shebang line\n|sheetline\n|ship-of-the-line\n|ship of the line\n|shoreline\n|shortline,short line\n|shoutline\n|shrub line\n|side-line\n|side line\n|sideline\n|Siegfried Line\n|sightline\n|sign on the dotted line\n|silverline\n|simian line\n|Simson line\n|single-line whip\n|single yellow line\n|skip the line\n|skyline\n|slab line\n|slackline\n|slant line\n|slash line\n|slimline\n|slug line\n|smile line\n|smoker's lines\n|snakeline\n|snapline\n|snow line\n|Soddy line\n|softline\n|soft-liner\n|Solomon's seal lines\n|somewhere along the line\n|songline\n|sounding line\n|soupline\n|spaceline\n|space line\n|Spanish line\n|sparkline\n|spectral line\n|Speyer line\n|spool-and-line\n|springing line\n|spring line\n|squall line\n|stand on line\n|startline\n|state line\n|static line\n|status line\n|stay within the lines\n|stemline\n|step on someone's lines\n|step out of line\n|stink line\n|stop line\n|storyline\n|story line\n|straight line\n|strandline\n|strand line\n|strapline,strap line\n|streakline\n|streamline\n|stringline\n|stripline\n|subline\n|sun line\n|superline\n|supply line\n|surf line\n|Surovikin line\n|Surovikin Line\n|swap line\n|sweep line\n|swimline\n|swingline\n|Sylvester's line problem\n|tagline\n|tag line\n|tangent line\n|tan line\n|tapeline\n|taut-line hitch\n|tear line\n|tee line\n|telegraph line\n|telephone line\n|telpher line\n|the line is busy\n|thin blue line\n|Thin Red Line\n|third-line forcing\n|three-line whip\n|three-point line\n|through-line\n|throughline,through line\n|throwline\n|throw line\n|tideline\n|timberline\n|timber line\n|timeline\n|time-line\n|time line\n|Tinkerbell line\n|tipline\n|toe the line\n|toll line\n|topline\n|top-line\n|top line\n|top of the line\n|touch line\n|touchline\n|towline,tow line\n|Town Line\n|tow the line\n|toy line\n|toyline\n|trackline\n|tradeline\n|trade line\n|tramline\n|tram line\n|transmission line\n|transversal line\n|trapline\n|trash line\n|trayline\n|tree-line\n|tree line\n|trenchline\n|trend line\n|trilinear line\n|trim line\n|tripline\n|tripping line\n|trotline\n|truckline\n|trunk line\n|trunkline\n|try line\n|tumpline\n|tump line\n|twiddling line\n|two-line\n|two-line brevier\n|two-line double pica\n|two-line English\n|two-line great primer\n|two-line pass\n|two-line pica\n|two-line whip\n|underline\n|uniline\n|unline\n|unnie line\n|up line\n|up-line\n|vertical line\n|Virchow's line\n|V line\n|V-line\n|v-line\n|von Karman line\n|von Kármán line\n|vortex line\n|waistline\n|walk a straight line\n|walk in straight lines\n|walk the chalk line\n|walk the line\n|Wallace Line\n|Wallace line\n|warmline\n|warm line\n|washing line\n|wash line\n|washline\n|water line\n|waterline\n|water-line model\n|Weber's Line\n|wet line\n|wetline\n|whale line\n|which line goes to\n|whipline\n|whip line\n|white line\n|white line disease\n|white line fever\n|wild line\n|winchline\n|wireline\n|woodline\n|wordline\n|work the line\n|world line\n|worry line\n|wrack line\n|xenoline\n|yellow line\n|yield line\n|yoke line\n|zero line\n|zipline,zip-line,zip line\n|Zöllner's lines\n}}\n\n=====Related terms=====\n* {{qualifier|geometry}} [[curve]], [[point]], [[segment]]\n* {{l|en|lineage}}\n* {{l|en|lineal}}\n* {{l|en|linear}}\n\n=====Descendants=====\n* {{desc|tpi|lain|inh=1}}\n* {{desc|it|line|bor=1}}\n* {{desc|pon|lain|bor=1}}\n* {{desc|gd|loidhne|bor=1}}\n* {{desc|es|line|bor=1}}\n\n=====Translations=====\n{{see translation subpage|Noun}}\n\n====Interjection====\n{{en-interjection}}\n\n# {{lb|en|acting}} ''Expresses that the speaker has forgotten their dialogue and needs to be prompted with it.''\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To [[place]] (objects) into a [[#Noun|line]] (usually used with \"up\"); to form into a line; to [[align]].\n#: {{ux|en|to '''line''' troops}}\n#: {{ux|en|They '''lined''' up the books against the wall.}}\n# {{lb|en|transitive}} To [[place]] persons or things along the side of for [[security]] or [[defense]]; to [[strengthen]] by [[adding]]; to [[fortify]].\n#: {{ux|en|to '''line''' works with soldiers}}\n#* {{quote-book\n|en\n|year=1599\n|author=w:William Shakespeare\n|title=[[s:The_Life_of_Henry_the_Fifth|Henry V]]\n|section=ii 4\n|passage='''Line''' and new repair our towns of war With men of courage and with means defendant.}}\n# {{lb|en|transitive}} To [[form]] a [[#Noun|line]] along.\n# {{lb|en|transitive}} To [[mark]] with a [[#Noun|line]] or [[#Noun|line]]s; to cover with [[#Noun|line]]s.\n#: {{ux|en|to '''line''' a copy book}}\n# {{lb|en|railroading}} To [[align]] (one or more [[switch]]es) to direct a [[train]] onto a particular [[track]].\n#: {{ux|en|The dispatcher '''lined''' the switches at Pickle interlocking for the freight turnout to clear the train into the passing track before the express arrived.}}\n# {{lb|en|transitive|obsolete}} To [[represent]] by [[#Noun|line]]s; to [[delineate]]; to [[portray]].\n#* {{quote-book\n|en\n|year=1598\n|author=w:William Shakespeare\n|title=s:As You Like It\n|section=iii 2\n|passage=All the pictures fairest '''lined''' Are but black to Rosalind.}}\n# {{lb|en|transitive|dated|now more often [[line out]]}} To [[read]] or [[repeat]] [[#Noun|line]] by [[#Noun|line]].\n#: {{ux|en|to '''line''' out a hymn}}\n#* {{RQ:Harper Lee Mockingbird|passage=Slowly, painfully, the ten dollars was collected. The door was opened, and the gust of warm air revived us. Zeebo '''lined''' ''On Jordan’s Stormy Banks'', and church was over.}}\n# {{lb|en|intransitive|baseball}} To [[hit]] a [[line drive]]; to hit a [[line drive]] which is caught for an [[out]]. Compare [[fly]] and [[ground]].\n#: {{ux|en|Jones '''lined''' to left in his last at-bat.}}\n# {{lb|en|transitive}} To [[track]] (wild bees) to their [[nest]] by [[follow]]ing their [[#Noun|line]] of [[flight]].\n# {{lb|en|transitive}} To [[measure]]. <!--Chambers 1908-->\n\n=====Derived terms=====\n{{col|en\n|line in\n|line off\n|line out\n|line someone's pockets\n|line up\n|underline\n}}\n\n=====Translations=====\n{{see translation subpage|Verb}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/line",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "linear",
    "surface": "linear",
    "ipa": {
      "uk": "/ˈlɪn.i.ə/",
      "us": "/ˈlɪn.i.əɹ/"
    },
    "pos": "adj",
    "rootIds": [
      "line"
    ],
    "cefr": "B1",
    "frequencyRank": 4000,
    "difficulty": 2,
    "gloss": "线性的；直线的",
    "decomposition": [
      {
        "form": "line",
        "lemma": "linea",
        "type": "root",
        "lang": "latin",
        "coreImage": "线条·直线"
      },
      {
        "form": "ar",
        "lemma": "-āris（属于…性质的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有线的性质"
      }
    ],
    "morphemeGloss": "line-(线) + -ar(拉丁 -āris 形容词尾)：具有线的性质的 → 线性的；沿一条直线展开的 → 直线的",
    "mnemonic": "地铁线路图上那一段不拐弯、匀速延伸的区间被标成 linear section——沿着一条线(line)铺开(-ar)的，就是 linear",
    "examples": [
      {
        "en": "Population growth has been roughly linear for the past decade, rising by the same amount each year.",
        "zh": "过去十年人口增长大致呈线性，每年增加的数量基本相同。"
      }
    ],
    "collocations": [
      "a linear relationship",
      "linear motion",
      "linear thinking",
      "linear algebra"
    ],
    "synonyms": [
      "straight",
      "sequential",
      "direct"
    ],
    "antonyms": [
      "curved",
      "nonlinear",
      "circular"
    ],
    "cognates": [
      "line",
      "outline",
      "lineage",
      "delineate"
    ],
    "irregularities": [
      "root-teaching-required：linear 是 linea「线条·直线」根 B1 形容词入口——line(线) + -ar(…的)，字面“线性的”，从“直线延伸”到数学的“线性关系”是同一意象；学生抓住 line = 线，linear 就是“带线性质的”。",
      "台账核对：linear 台账 pos=adj、cefr=B1，逐字照抄。",
      "词源引文：cache 原文 Latin līneāris < līnea「line」 + -āris（形容词尾），doublet lineal；英语表层分析 line + -ar。",
      "术语边界：linear 修饰关系、增长、运动、代数、思维——核心是“按单一方向匀速或成比例展开”，不是“简单的”(simple)；反义 nonlinear 是学术高频词。",
      "词频注记：frequencyRank 4000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'linear'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:līneāris}}\n{{bor+|en|la|līneāris}}, from {{m|la|līnea||line}} + {{m|la|-āris}} (adjectival suffix), equivalent to {{suf|en|line|ar}}. {{doublet|en|lineal}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/linear",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "outline",
    "surface": "outline",
    "ipa": {
      "uk": "/ˈaʊtlaɪn/",
      "us": "/ˈaʊtlaɪn/"
    },
    "pos": "n",
    "rootIds": [
      "line"
    ],
    "cefr": "B1",
    "frequencyRank": 3500,
    "difficulty": 1,
    "gloss": "轮廓；大纲，概要",
    "decomposition": [
      {
        "form": "out",
        "lemma": "out（外、向外）",
        "type": "prefix",
        "lang": "old-english",
        "coreImage": "朝外面"
      },
      {
        "form": "line",
        "lemma": "linea",
        "type": "root",
        "lang": "latin",
        "coreImage": "线条·直线"
      }
    ],
    "morphemeGloss": "out-(英语 out「外」) + line(线)：沿外缘画出的那条线 → 轮廓；把文章各节的外缘线条先勾出来 → 大纲、概要",
    "mnemonic": "画师起稿先绕着模特外沿勾一圈虚线，五官还没落笔——那圈只交代“外形到哪为止”的外(out)线(line)，就是 outline",
    "examples": [
      {
        "en": "Read the chapter's outline first so you know which sections you can skip tonight.",
        "zh": "先读这一章的大纲，你就知道今晚可以跳过哪些小节。"
      }
    ],
    "collocations": [
      "an outline of the report",
      "a rough outline",
      "in outline",
      "draw an outline"
    ],
    "synonyms": [
      "contour",
      "silhouette",
      "summary",
      "framework"
    ],
    "cognates": [
      "line",
      "linear",
      "lineage",
      "delineate"
    ],
    "irregularities": [
      "root-teaching-required：outline 是 linea「线条·直线」根 B1 名词入口——out(外) + line(线)，“轮廓”就是“外面那圈线”，“大纲”就是“文章外面先勾的线”，一个复合结构把具象与抽象两个义项同时讲清，学生由此看到 line 不只是“一条线”，还能拼出“勾勒”的动作。",
      "Claude 补词：line 机械池未收录 outline，台账 origin=claude-fallback，依 out + line 复合补入（英语读音 + 词源审计 PASS）。",
      "词源引文：cache 原文 compound out + line——纯英语复合词，out- 为日耳曼来源，line 侧经拉丁 linea 稳定。",
      "词性说明：台账 pos=n 取名词义「轮廓、大纲」；动词 outline（勾画、概述）同形同源，本组不另立词条。",
      "词频注记：frequencyRank 3500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'outline'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{compound|en|out|line}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/outline",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lineage",
    "surface": "lineage",
    "ipa": {
      "uk": "/ˈlɪn.i.ɪd͡ʒ/",
      "us": "/ˈlɪn.i.ɪd͡ʒ/"
    },
    "pos": "n",
    "rootIds": [
      "line"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 2,
    "gloss": "血统，世系；家系",
    "decomposition": [
      {
        "form": "line",
        "lemma": "linea",
        "type": "root",
        "lang": "latin",
        "coreImage": "线条·直线"
      },
      {
        "form": "age",
        "lemma": "-āticum / -age（集合·状态名词尾）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "一整串…"
      }
    ],
    "morphemeGloss": "line(线) + -age(-age 集合名词尾，经古法语 linage)：血脉连成的一整条线 → 血统、世系；把祖先串成一线的谱系 → 家系",
    "mnemonic": "家族群里长辈翻出发黄的族谱，从高祖父到你是一条不断线的名单——把一代代人串成一条线(line)的那个整体(-age)，就是 lineage",
    "examples": [
      {
        "en": "A DNA test revealed that her father's lineage stretches back to fishers on the Baltic coast.",
        "zh": "一次 DNA 检测显示，她父系的血统可以追溯到波罗的海沿岸的渔民。"
      }
    ],
    "collocations": [
      "a royal lineage",
      "paternal lineage",
      "trace one's lineage",
      "a lineage of craftsmen"
    ],
    "synonyms": [
      "ancestry",
      "descent",
      "pedigree",
      "heritage"
    ],
    "cognates": [
      "line",
      "linear",
      "outline",
      "delineate"
    ],
    "irregularities": [
      "root-teaching-required：lineage 是 linea「线条·直线」根 B2 名词入口——“世系”就是“血脉的一条线”，line(线) + -age(整体) 把抽象的血统还原成看得见的一根线；学生由此理解“线”从实物延伸到血缘谱系。",
      "台账核对：lineage 台账 pos=n、cefr=B2，逐字照抄。",
      "词源引文：cache 原文 Middle English linage < Old French linage, from Old French ligne, from Latin linea「line」，等价于 line + -age。",
      "术语边界：lineage 强调“可追溯的一条传承线”（家族、学派、物种），比 family 跨度更长、比 ancestry 更常用于学术（a lineage of craftsmen）；与 linear 拼写相近但义远。",
      "词频注记：frequencyRank 7000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lineage'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|linage}}, from {{der|en|fro|linage}}, from {{m|fro|ligne}}, from {{der|en|la|linea||line}}; equivalent to {{af|en|line|-age}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/lineage",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "delineate",
    "surface": "delineate",
    "ipa": {
      "uk": "/dɪˈlɪniːeɪt/",
      "us": "/dɪˈlɪniːeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "line"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "勾画…的轮廓；描述，界定",
    "decomposition": [
      {
        "form": "de",
        "lemma": "dē（沿…而下、完全）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "沿着…描下来"
      },
      {
        "form": "line",
        "lemma": "linea",
        "type": "root",
        "lang": "latin",
        "coreImage": "线条·直线",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（动词化尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "沿边描线"
      }
    ],
    "morphemeGloss": "de-(拉丁 dē「沿…而下、完全」) + line(线) + -ate(-āre 动词尾)：沿着边缘把线描下来 → 勾画轮廓；把界限用文字描清楚 → 描述、界定",
    "mnemonic": "规划局在地图上用红笔沿河道一笔描下蓝线，宣布“这就是保护区边界”——沿(de)着线(line)描出来的，就是 delineate",
    "examples": [
      {
        "en": "The treaty must delineate exactly where the fishing rights begin and end.",
        "zh": "这项条约必须准确界定捕鱼权从哪里开始、到哪里结束。"
      }
    ],
    "collocations": [
      "delineate the boundary",
      "clearly delineated roles",
      "delineate a policy"
    ],
    "synonyms": [
      "outline",
      "describe",
      "define",
      "specify",
      "portray"
    ],
    "cognates": [
      "line",
      "linear",
      "outline",
      "lineage"
    ],
    "irregularities": [
      "词源引文：cache 原文 Latin dēlīneātus（dēlīneō 的完成分词被动式），dēlīneō「to sketch out, to delineate」< dē- + linea「line」 + -ō（名词转动词尾），1559 年进入英语。",
      "构词抓手：dē-(沿…而下) + line(线) + -are = “沿边描线”；从画图的“勾轮廓”引申到文字的“描述、界定”，与 outline（名词「轮廓」）同源不同层。",
      "术语边界：delineate 比 describe 更强调“把边界、范围、结构画清楚”，政策与法律文本高频（delineate the boundary / clearly delineated roles）。",
      "台账核对：delineate 台账 pos=v、cefr=C1，逐字照抄；C1 不强制 root-teaching-required。",
      "词频注记：frequencyRank 20000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'delineate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etydate|1559}}; {{bor+|en|la|dēlīneātus|nocap=1}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|dēlīneo||to sketch out, to delineate}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}} and {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{m|la|dē-}} + {{m|la|līnea||line}} + {{m|la|-ō|id=denominative|pos=verb-forming suffix}}. Regular participial usage of the [[#Adjective|adjective]] up until {{w|Early Modern English}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/delineate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-centre",
    "type": "meaning-mcq",
    "wordIds": [
      "centre"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "centre",
    "options": [
      "古怪的，反常的；偏心的",
      "震中；（灾难、事件的）中心",
      "中心，中央；圆心",
      "集中（注意力、力量）；浓缩"
    ],
    "optionWordIds": [
      "eccentric",
      "epicentre",
      "centre",
      "concentrate"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-centre",
    "type": "spell",
    "wordIds": [
      "centre"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "中心，中央；圆心",
    "rootHint": "centr = 中心·圆心",
    "accepted": [
      "centre"
    ]
  },
  {
    "id": "cloze-centr-centre",
    "type": "cloze",
    "wordIds": [
      "centre"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The fountain stands at the ______ of the square, where all four avenues meet.",
    "requiredPos": "n",
    "correctWordId": "centre",
    "options": [
      "centre",
      "concentrate",
      "central",
      "eccentric"
    ]
  },
  {
    "id": "mcq-central",
    "type": "meaning-mcq",
    "wordIds": [
      "central"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "central",
    "options": [
      "中心的，中央的；主要的",
      "中心，中央；圆心",
      "古怪的，反常的；偏心的",
      "震中；（灾难、事件的）中心"
    ],
    "optionWordIds": [
      "central",
      "centre",
      "eccentric",
      "epicentre"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-central",
    "type": "spell",
    "wordIds": [
      "central"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "中心的，中央的；主要的",
    "rootHint": "centr = 中心·圆心",
    "accepted": [
      "central"
    ]
  },
  {
    "id": "cloze-centr-central",
    "type": "cloze",
    "wordIds": [
      "central"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The city library occupies a ______ location, a ten-minute walk from the railway station.",
    "requiredPos": "adj",
    "correctWordId": "central",
    "options": [
      "centre",
      "concentrate",
      "central",
      "epicentre"
    ]
  },
  {
    "id": "mcq-epicentre",
    "type": "meaning-mcq",
    "wordIds": [
      "epicentre"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "epicentre",
    "options": [
      "震中；（灾难、事件的）中心",
      "集中（注意力、力量）；浓缩",
      "中心的，中央的；主要的",
      "中心，中央；圆心"
    ],
    "optionWordIds": [
      "epicentre",
      "concentrate",
      "central",
      "centre"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-epicentre",
    "type": "spell",
    "wordIds": [
      "epicentre"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "震中；（灾难、事件的）中心",
    "rootHint": "centr = 中心·圆心",
    "accepted": [
      "epicentre"
    ]
  },
  {
    "id": "cloze-centr-epicentre",
    "type": "cloze",
    "wordIds": [
      "epicentre"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Emergency teams were sent to the earthquake's ______, where the oldest neighbourhoods had collapsed.",
    "requiredPos": "n",
    "correctWordId": "epicentre",
    "options": [
      "eccentric",
      "concentrate",
      "central",
      "epicentre"
    ]
  },
  {
    "id": "mcq-eccentric",
    "type": "meaning-mcq",
    "wordIds": [
      "eccentric"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "eccentric",
    "options": [
      "古怪的，反常的；偏心的",
      "集中（注意力、力量）；浓缩",
      "震中；（灾难、事件的）中心",
      "中心的，中央的；主要的"
    ],
    "optionWordIds": [
      "eccentric",
      "concentrate",
      "epicentre",
      "central"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-eccentric",
    "type": "spell",
    "wordIds": [
      "eccentric"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "古怪的，反常的；偏心的",
    "rootHint": "centr = 中心·圆心",
    "accepted": [
      "eccentric"
    ]
  },
  {
    "id": "cloze-centr-eccentric",
    "type": "cloze",
    "wordIds": [
      "eccentric"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ professor arrives each morning on a unicycle and keeps three parrots in his office.",
    "requiredPos": "adj",
    "correctWordId": "eccentric",
    "options": [
      "eccentric",
      "concentrate",
      "epicentre",
      "centre"
    ]
  },
  {
    "id": "mcq-concentrate",
    "type": "meaning-mcq",
    "wordIds": [
      "concentrate"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "concentrate",
    "options": [
      "古怪的，反常的；偏心的",
      "中心的，中央的；主要的",
      "震中；（灾难、事件的）中心",
      "集中（注意力、力量）；浓缩"
    ],
    "optionWordIds": [
      "eccentric",
      "central",
      "epicentre",
      "concentrate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-concentrate",
    "type": "spell",
    "wordIds": [
      "concentrate"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "集中（注意力、力量）；浓缩",
    "rootHint": "centr = 中心·圆心",
    "accepted": [
      "concentrate"
    ]
  },
  {
    "id": "cloze-centr-concentrate",
    "type": "cloze",
    "wordIds": [
      "concentrate"
    ],
    "rootIds": [
      "centr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Please ______ on the final clause of the contract before you sign it.",
    "requiredPos": "v",
    "correctWordId": "concentrate",
    "options": [
      "concentrate",
      "centre",
      "eccentric",
      "epicentre"
    ]
  },
  {
    "id": "mm-centr",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "centr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centr' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "centr",
    "options": [
      "法则·秩序",
      "坚硬·持久",
      "派遣·整备",
      "中心·圆心"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-polymer",
    "type": "meaning-mcq",
    "wordIds": [
      "polymer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "polymer",
    "options": [
      "同分异构体",
      "部分词（语义学：表示整体之某一部分的词）",
      "单体",
      "聚合物"
    ],
    "optionWordIds": [
      "isomer",
      "meronym",
      "monomer",
      "polymer"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-polymer",
    "type": "spell",
    "wordIds": [
      "polymer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "聚合物",
    "rootHint": "mer = 切分·份额",
    "accepted": [
      "polymer"
    ]
  },
  {
    "id": "cloze-mer-polymer",
    "type": "cloze",
    "wordIds": [
      "polymer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The waterproof jacket is made from a long-chain ______ that resists rain and abrasion.",
    "requiredPos": "n",
    "correctWordId": "polymer",
    "options": [
      "assimilate",
      "chromatic",
      "polymer",
      "aposematic"
    ]
  },
  {
    "id": "mcq-monomer",
    "type": "meaning-mcq",
    "wordIds": [
      "monomer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "monomer",
    "options": [
      "同分异构体",
      "单体",
      "二聚体",
      "部分词（语义学：表示整体之某一部分的词）"
    ],
    "optionWordIds": [
      "isomer",
      "monomer",
      "dimer",
      "meronym"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-monomer",
    "type": "spell",
    "wordIds": [
      "monomer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "单体",
    "rootHint": "mer = 切分·份额",
    "accepted": [
      "monomer"
    ]
  },
  {
    "id": "cloze-mer-monomer",
    "type": "cloze",
    "wordIds": [
      "monomer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the lab manual the ______ is defined as the small molecule that repeats as the building block of a chain.",
    "requiredPos": "n",
    "correctWordId": "monomer",
    "options": [
      "spermatic",
      "pellucid",
      "infringe",
      "monomer"
    ]
  },
  {
    "id": "mcq-dimer",
    "type": "meaning-mcq",
    "wordIds": [
      "dimer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dimer",
    "options": [
      "二聚体",
      "部分词（语义学：表示整体之某一部分的词）",
      "单体",
      "同分异构体"
    ],
    "optionWordIds": [
      "dimer",
      "meronym",
      "monomer",
      "isomer"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-dimer",
    "type": "spell",
    "wordIds": [
      "dimer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "二聚体",
    "rootHint": "mer = 切分·份额",
    "accepted": [
      "dimer"
    ]
  },
  {
    "id": "cloze-mer-dimer",
    "type": "cloze",
    "wordIds": [
      "dimer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Two identical benzene rings joined by a chemical bond form one ______, the smallest paired unit in the series.",
    "requiredPos": "n",
    "correctWordId": "dimer",
    "options": [
      "cognate",
      "exult",
      "dimer",
      "reject"
    ]
  },
  {
    "id": "mcq-isomer",
    "type": "meaning-mcq",
    "wordIds": [
      "isomer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "isomer",
    "options": [
      "单体",
      "二聚体",
      "同分异构体",
      "聚合物"
    ],
    "optionWordIds": [
      "monomer",
      "dimer",
      "isomer",
      "polymer"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-isomer",
    "type": "spell",
    "wordIds": [
      "isomer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "同分异构体",
    "rootHint": "mer = 切分·份额",
    "accepted": [
      "isomer"
    ]
  },
  {
    "id": "cloze-mer-isomer",
    "type": "cloze",
    "wordIds": [
      "isomer"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A compound that shares a molecular formula with another compound but differs in the arrangement of its atoms is called an ______.",
    "requiredPos": "n",
    "correctWordId": "isomer",
    "options": [
      "dominant",
      "commit",
      "adduct",
      "isomer"
    ]
  },
  {
    "id": "mcq-meronym",
    "type": "meaning-mcq",
    "wordIds": [
      "meronym"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "meronym",
    "options": [
      "二聚体",
      "同分异构体",
      "部分词（语义学：表示整体之某一部分的词）",
      "聚合物"
    ],
    "optionWordIds": [
      "dimer",
      "isomer",
      "meronym",
      "polymer"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-meronym",
    "type": "spell",
    "wordIds": [
      "meronym"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "部分词（语义学：表示整体之某一部分的词）",
    "rootHint": "mer = 切分·份额",
    "accepted": [
      "meronym"
    ]
  },
  {
    "id": "cloze-mer-meronym",
    "type": "cloze",
    "wordIds": [
      "meronym"
    ],
    "rootIds": [
      "mer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the phrase 'the wheel of the car,' wheel names a part of the whole, so it is a ______ of car.",
    "requiredPos": "n",
    "correctWordId": "meronym",
    "options": [
      "meronym",
      "superjacent",
      "prominent",
      "condescend"
    ]
  },
  {
    "id": "mm-mer",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "mer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mer' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mer",
    "options": [
      "尖锐·敏锐",
      "轭·配对",
      "切分·份额",
      "飞翔·滑翔"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-record",
    "type": "meaning-mcq",
    "wordIds": [
      "record"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "record",
    "options": [
      "热情友好的；诚挚的",
      "记录，记载；录制",
      "一致，协议；（音乐）和弦",
      "不和，纷争；不协和音"
    ],
    "optionWordIds": [
      "cordial",
      "record",
      "accord",
      "discord"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-record",
    "type": "spell",
    "wordIds": [
      "record"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "记录，记载；录制",
    "rootHint": "cor = 心脏·心",
    "accepted": [
      "record"
    ]
  },
  {
    "id": "cloze-cor-record",
    "type": "cloze",
    "wordIds": [
      "record"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The app lets you ______ your voice and attach the audio file to any note you take.",
    "requiredPos": "v",
    "correctWordId": "record",
    "options": [
      "core",
      "cordial",
      "record",
      "discord"
    ]
  },
  {
    "id": "mcq-accord",
    "type": "meaning-mcq",
    "wordIds": [
      "accord"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "accord",
    "options": [
      "一致，协议；（音乐）和弦",
      "记录，记载；录制",
      "核心，要点；（水果的）核",
      "不和，纷争；不协和音"
    ],
    "optionWordIds": [
      "accord",
      "record",
      "core",
      "discord"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-accord",
    "type": "spell",
    "wordIds": [
      "accord"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "一致，协议；（音乐）和弦",
    "rootHint": "cor = 心脏·心",
    "accepted": [
      "accord"
    ]
  },
  {
    "id": "cloze-cor-accord",
    "type": "cloze",
    "wordIds": [
      "accord"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After months of negotiation the two governments finally signed a peace ______.",
    "requiredPos": "n",
    "correctWordId": "accord",
    "options": [
      "cordial",
      "accord",
      "transgress",
      "record"
    ]
  },
  {
    "id": "mcq-discord",
    "type": "meaning-mcq",
    "wordIds": [
      "discord"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "discord",
    "options": [
      "热情友好的；诚挚的",
      "核心，要点；（水果的）核",
      "不和，纷争；不协和音",
      "一致，协议；（音乐）和弦"
    ],
    "optionWordIds": [
      "cordial",
      "core",
      "discord",
      "accord"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-discord",
    "type": "spell",
    "wordIds": [
      "discord"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "不和，纷争；不协和音",
    "rootHint": "cor = 心脏·心",
    "accepted": [
      "discord"
    ]
  },
  {
    "id": "cloze-cor-discord",
    "type": "cloze",
    "wordIds": [
      "discord"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The partner's sudden exit plunged the ruling coalition into ______ over who should lead.",
    "requiredPos": "n",
    "correctWordId": "discord",
    "options": [
      "tenable",
      "cordial",
      "record",
      "discord"
    ]
  },
  {
    "id": "mcq-core",
    "type": "meaning-mcq",
    "wordIds": [
      "core"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "core",
    "options": [
      "记录，记载；录制",
      "核心，要点；（水果的）核",
      "一致，协议；（音乐）和弦",
      "热情友好的；诚挚的"
    ],
    "optionWordIds": [
      "record",
      "core",
      "accord",
      "cordial"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-core",
    "type": "spell",
    "wordIds": [
      "core"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "核心，要点；（水果的）核",
    "rootHint": "cor = 心脏·心",
    "accepted": [
      "core"
    ]
  },
  {
    "id": "cloze-cor-core",
    "type": "cloze",
    "wordIds": [
      "core"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "To reach the ______ of the argument, strip away the examples and ask what claim actually remains.",
    "requiredPos": "n",
    "correctWordId": "core",
    "options": [
      "expend",
      "record",
      "core",
      "cordial"
    ]
  },
  {
    "id": "mcq-cordial",
    "type": "meaning-mcq",
    "wordIds": [
      "cordial"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cordial",
    "options": [
      "一致，协议；（音乐）和弦",
      "核心，要点；（水果的）核",
      "热情友好的；诚挚的",
      "不和，纷争；不协和音"
    ],
    "optionWordIds": [
      "accord",
      "core",
      "cordial",
      "discord"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-cordial",
    "type": "spell",
    "wordIds": [
      "cordial"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "热情友好的；诚挚的",
    "rootHint": "cor = 心脏·心",
    "accepted": [
      "cordial"
    ]
  },
  {
    "id": "cloze-cor-cordial",
    "type": "cloze",
    "wordIds": [
      "cordial"
    ],
    "rootIds": [
      "cor"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The hostess was ______ to every guest at the reception, remembering each person's name and hometown.",
    "requiredPos": "adj",
    "correctWordId": "cordial",
    "options": [
      "accord",
      "record",
      "core",
      "cordial"
    ]
  },
  {
    "id": "mm-cor",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "cor"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cor' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cor",
    "options": [
      "遣使·委派",
      "心脏·心",
      "塑形·模样",
      "自由·解放"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-capital",
    "type": "meaning-mcq",
    "wordIds": [
      "capital"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "capital",
    "options": [
      "斩首，砍头",
      "（有条件地）投降；屈服",
      "首都；资本；大写字母",
      "斩首（的行为或实例）"
    ],
    "optionWordIds": [
      "decapitate",
      "capitulate",
      "capital",
      "decapitation"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-capital",
    "type": "spell",
    "wordIds": [
      "capital"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "首都；资本；大写字母",
    "rootHint": "capit = 头颅·首要",
    "accepted": [
      "capital"
    ]
  },
  {
    "id": "cloze-capit-capital",
    "type": "cloze",
    "wordIds": [
      "capital"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Investors agreed to commit fresh ______ to the factory rather than let production fall behind.",
    "requiredPos": "n",
    "correctWordId": "capital",
    "options": [
      "recapitulate",
      "capital",
      "decapitate",
      "capitulate"
    ]
  },
  {
    "id": "mcq-decapitate",
    "type": "meaning-mcq",
    "wordIds": [
      "decapitate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "decapitate",
    "options": [
      "首都；资本；大写字母",
      "斩首，砍头",
      "概括，扼要重述",
      "斩首（的行为或实例）"
    ],
    "optionWordIds": [
      "capital",
      "decapitate",
      "recapitulate",
      "decapitation"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-decapitate",
    "type": "spell",
    "wordIds": [
      "decapitate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "斩首，砍头",
    "rootHint": "capit = 头颅·首要",
    "accepted": [
      "decapitate"
    ]
  },
  {
    "id": "cloze-capit-decapitate",
    "type": "cloze",
    "wordIds": [
      "decapitate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The executioner was ordered to ______ the prisoner at dawn before the assembled crowd.",
    "requiredPos": "v",
    "correctWordId": "decapitate",
    "options": [
      "capital",
      "decapitate",
      "agnostic",
      "decapitation"
    ]
  },
  {
    "id": "mcq-capitulate",
    "type": "meaning-mcq",
    "wordIds": [
      "capitulate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "capitulate",
    "options": [
      "（有条件地）投降；屈服",
      "概括，扼要重述",
      "斩首（的行为或实例）",
      "首都；资本；大写字母"
    ],
    "optionWordIds": [
      "capitulate",
      "recapitulate",
      "decapitation",
      "capital"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-capitulate",
    "type": "spell",
    "wordIds": [
      "capitulate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（有条件地）投降；屈服",
    "rootHint": "capit = 头颅·首要",
    "accepted": [
      "capitulate"
    ]
  },
  {
    "id": "cloze-capit-capitulate",
    "type": "cloze",
    "wordIds": [
      "capitulate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After food and ammunition ran out, the besieged garrison had no choice but to ______.",
    "requiredPos": "v",
    "correctWordId": "capitulate",
    "options": [
      "acrobat",
      "capital",
      "capitulate",
      "decapitation"
    ]
  },
  {
    "id": "mcq-decapitation",
    "type": "meaning-mcq",
    "wordIds": [
      "decapitation"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "decapitation",
    "options": [
      "斩首（的行为或实例）",
      "斩首，砍头",
      "（有条件地）投降；屈服",
      "概括，扼要重述"
    ],
    "optionWordIds": [
      "decapitation",
      "decapitate",
      "capitulate",
      "recapitulate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-decapitation",
    "type": "spell",
    "wordIds": [
      "decapitation"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "斩首（的行为或实例）",
    "rootHint": "capit = 头颅·首要",
    "accepted": [
      "decapitation"
    ]
  },
  {
    "id": "cloze-capit-decapitation",
    "type": "cloze",
    "wordIds": [
      "decapitation"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Historians still debate who ordered the king's ______ and why the court records fall silent.",
    "requiredPos": "n",
    "correctWordId": "decapitation",
    "options": [
      "decapitation",
      "decapitate",
      "recapitulate",
      "capitulate"
    ]
  },
  {
    "id": "mcq-recapitulate",
    "type": "meaning-mcq",
    "wordIds": [
      "recapitulate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "recapitulate",
    "options": [
      "斩首，砍头",
      "斩首（的行为或实例）",
      "概括，扼要重述",
      "首都；资本；大写字母"
    ],
    "optionWordIds": [
      "decapitate",
      "decapitation",
      "recapitulate",
      "capital"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-recapitulate",
    "type": "spell",
    "wordIds": [
      "recapitulate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "概括，扼要重述",
    "rootHint": "capit = 头颅·首要",
    "accepted": [
      "recapitulate"
    ]
  },
  {
    "id": "cloze-capit-recapitulate",
    "type": "cloze",
    "wordIds": [
      "recapitulate"
    ],
    "rootIds": [
      "capit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before opening the floor to questions, the chair will ______ the three points the committee has agreed on.",
    "requiredPos": "v",
    "correctWordId": "recapitulate",
    "options": [
      "capital",
      "recapitulate",
      "ecstasy",
      "decapitation"
    ]
  },
  {
    "id": "mm-capit",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "capit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'capit' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "capit",
    "options": [
      "闭眼·眯合",
      "坐·安坐",
      "绷紧的弦",
      "头颅·首要"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-line",
    "type": "meaning-mcq",
    "wordIds": [
      "line"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "line",
    "options": [
      "线，线条；（排队的）行；路线",
      "轮廓；大纲，概要",
      "勾画…的轮廓；描述，界定",
      "血统，世系；家系"
    ],
    "optionWordIds": [
      "line",
      "outline",
      "delineate",
      "lineage"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-line",
    "type": "spell",
    "wordIds": [
      "line"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "线，线条；（排队的）行；路线",
    "rootHint": "line = 线条·直线",
    "accepted": [
      "line"
    ]
  },
  {
    "id": "cloze-line-line",
    "type": "cloze",
    "wordIds": [
      "line"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The train crossed the desert on a perfectly straight ______ for nearly two hundred kilometres.",
    "requiredPos": "n",
    "correctWordId": "line",
    "options": [
      "linear",
      "oxytone",
      "delineate",
      "line"
    ]
  },
  {
    "id": "mcq-linear",
    "type": "meaning-mcq",
    "wordIds": [
      "linear"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "linear",
    "options": [
      "线，线条；（排队的）行；路线",
      "线性的；直线的",
      "血统，世系；家系",
      "轮廓；大纲，概要"
    ],
    "optionWordIds": [
      "line",
      "linear",
      "lineage",
      "outline"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-linear",
    "type": "spell",
    "wordIds": [
      "linear"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "线性的；直线的",
    "rootHint": "line = 线条·直线",
    "accepted": [
      "linear"
    ]
  },
  {
    "id": "cloze-line-linear",
    "type": "cloze",
    "wordIds": [
      "linear"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Population growth has been roughly ______ for the past decade, rising by the same amount each year.",
    "requiredPos": "adj",
    "correctWordId": "linear",
    "options": [
      "lineage",
      "linear",
      "delineate",
      "line"
    ]
  },
  {
    "id": "mcq-outline",
    "type": "meaning-mcq",
    "wordIds": [
      "outline"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "outline",
    "options": [
      "血统，世系；家系",
      "轮廓；大纲，概要",
      "线，线条；（排队的）行；路线",
      "线性的；直线的"
    ],
    "optionWordIds": [
      "lineage",
      "outline",
      "line",
      "linear"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-outline",
    "type": "spell",
    "wordIds": [
      "outline"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "轮廓；大纲，概要",
    "rootHint": "line = 线条·直线",
    "accepted": [
      "outline"
    ]
  },
  {
    "id": "cloze-line-outline",
    "type": "cloze",
    "wordIds": [
      "outline"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Read the chapter's ______ first so you know which sections you can skip tonight.",
    "requiredPos": "n",
    "correctWordId": "outline",
    "options": [
      "delineate",
      "outline",
      "suggest",
      "linear"
    ]
  },
  {
    "id": "mcq-lineage",
    "type": "meaning-mcq",
    "wordIds": [
      "lineage"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lineage",
    "options": [
      "勾画…的轮廓；描述，界定",
      "线性的；直线的",
      "血统，世系；家系",
      "线，线条；（排队的）行；路线"
    ],
    "optionWordIds": [
      "delineate",
      "linear",
      "lineage",
      "line"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-lineage",
    "type": "spell",
    "wordIds": [
      "lineage"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "血统，世系；家系",
    "rootHint": "line = 线条·直线",
    "accepted": [
      "lineage"
    ]
  },
  {
    "id": "cloze-line-lineage",
    "type": "cloze",
    "wordIds": [
      "lineage"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A DNA test revealed that her father's ______ stretches back to fishers on the Baltic coast.",
    "requiredPos": "n",
    "correctWordId": "lineage",
    "options": [
      "delineate",
      "inspire",
      "lineage",
      "linear"
    ]
  },
  {
    "id": "mcq-delineate",
    "type": "meaning-mcq",
    "wordIds": [
      "delineate"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "delineate",
    "options": [
      "血统，世系；家系",
      "线性的；直线的",
      "勾画…的轮廓；描述，界定",
      "线，线条；（排队的）行；路线"
    ],
    "optionWordIds": [
      "lineage",
      "linear",
      "delineate",
      "line"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-delineate",
    "type": "spell",
    "wordIds": [
      "delineate"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "勾画…的轮廓；描述，界定",
    "rootHint": "line = 线条·直线",
    "accepted": [
      "delineate"
    ]
  },
  {
    "id": "cloze-line-delineate",
    "type": "cloze",
    "wordIds": [
      "delineate"
    ],
    "rootIds": [
      "line"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The treaty must ______ exactly where the fishing rights begin and end.",
    "requiredPos": "v",
    "correctWordId": "delineate",
    "options": [
      "delineate",
      "line",
      "lineage",
      "linear"
    ]
  },
  {
    "id": "mm-line",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "line"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'line' group-43"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "line",
    "options": [
      "线条·直线",
      "哺育·生长",
      "悬挂",
      "单一·合一"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-centr-centre",
    "translation": "喷泉立在广场的正中心，四条大道在那里交会。",
    "explanation": "The fountain stands at the ______ of the square 中空位跟在 the 之后、of the square 之前，是名词，语义由 where all four avenues meet 补出“各方汇聚的那个方位点”；centr-(κέντρον「扎出的中心点」) 即“正中央那个点”，故选 centre；central 是形容词、不能填 the 之后的名词位，epicentre 特指“震中”、与广场大道无关，eccentric 是形容词，concentrate 是动词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-centr-central",
    "translation": "市图书馆占据着一个中心地段，步行到火车站只要十分钟。",
    "explanation": "a ______ location 中空位在不定冠词 a 之后、名词 location 之前，是形容词，语义修饰“地段”，由 a ten-minute walk from the railway station 补出“位置居中、各方可达”；centr-(中心) + -al(…的) 即“属于中心的”，故选 central；centre/epicentre 是名词、不能修饰 location，eccentric 虽是形容词但指“古怪的、偏心的”，与可达性矛盾，concentrate 是动词，词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-centr-epicentre",
    "translation": "救援队被派往震中，那里最老的街区已经倒塌。",
    "explanation": "were sent to the earthquake's ______ 中空位是 earthquake's 之后、介词 to 之后的名词，语义由 Emergency teams(救援队)、the oldest neighbourhoods had collapsed 两处线索锁定“地震受灾最重的那个点”；epi-(ἐπί「在…正上方」) + centr-(中心) 即“震源正上方地表的中心点”，故选 epicentre；centre 虽是名词但太宽泛、不指地震，central/eccentric 是形容词，concentrate 是动词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-centr-eccentric",
    "translation": "那位古怪的教授每天早晨骑独轮车来上班，办公室里还养着三只鹦鹉。",
    "explanation": "The ______ professor 中空位在定冠词之后、名词 professor 之前，是形容词，语义由 arrives on a unicycle、keeps three parrots 两处反常细节锁定“行为出格”；ec-(ἐκ「出、离」) + centr-(中心) 即“跑出中心那圈常轨的”，故选 eccentric；central 是形容词但意为“中心的、主要的”，与骑独轮车矛盾，centre/epicentre 是名词，concentrate 是动词，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-centr-concentrate",
    "translation": "签合同前，请把注意力集中在最后一条条款上。",
    "explanation": "Please ______ on the final clause 中空位是 please 之后的动词原形，由 on the final clause 与 before you sign it 框定“把注意力收到一处”；con-(一起) + centr-(中心) + -ate(使…化) 即“使分散的东西聚到同一个中心”，故选 concentrate；centre/epicentre 是名词、不能作动词，central/eccentric 是形容词，词性都不合动词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-mer-polymer",
    "translation": "这件防水夹克是用一种耐雨耐磨损的长链聚合物制成的。",
    "explanation": "made from a long-chain ______ 中空位在 a 之后、由 long-chain 修饰的名词，语义由 waterproof jacket、resists rain and abrasion 锁定“构成衣料的成链材料”；poly-(多) + mer-(部分) 即“许多相同部分连成的整体”，故选 polymer；monomer 是构成链的单个小单元、不是衣料本身，dimer 是两个单元的配对，isomer 强调分子式相同排列不同，meronym 是语言学术语“部分词”，语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-mer-monomer",
    "translation": "实验手册把单体定义为在链中重复出现、充当构筑单元的小分子。",
    "explanation": "the ______ is defined as the small molecule 中空位是 is defined as 之前的名词主语，语义由 the small molecule、repeats、building block of a chain 三处线索锁定“可重复连接成链的最小单元”；mono-(单一) + mer-(部分) 即“单独一个可重复的部分”，故选 monomer；polymer 是由单体连成的整体、不会被定义为 small molecule，dimer 是两个单元的配对，isomer 强调排列不同而非构筑单元，meronym 是语言学术语，都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-mer-dimer",
    "translation": "两枚相同的苯环由化学键连在一起就构成一个二聚体，是该系列中最简单的成对单元。",
    "explanation": "form one ______ 中空位是 one 之后的名词，语义由 Two identical benzene rings、joined by a chemical bond、smallest paired unit 三处线索锁定“两个相同单元结合成的那一个整体”；di-(二) + mer-(部分) 即“两个部分配成一对”，故选 dimer；polymer 需要许多单元、不是两枚苯环，monomer 是单个未结合的单元，isomer 强调分子式相同排列不同、与成对无关，meronym 是语言学术语，语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-mer-isomer",
    "translation": "与另一化合物分子式相同、但原子排列方式不同的化合物，就叫做同分异构体。",
    "explanation": "is called an ______ 中空位在 an 之后作名词，语义由 shares a molecular formula、differs in the arrangement of its atoms 两处定义性线索锁定；iso-(ἴσος 相等) + mer-(份额) 即“组成份额相等而排列不同”，故选 isomer；polymer/monomer/dimer 都不涉及“分子式相同、排列不同”的对比，meronym 是语言学术语，语义不合；冠词 an 也排除了以辅音音素开头的候选。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-mer-meronym",
    "translation": "在“the wheel of the car（汽车的车轮）”这个短语里，wheel 命名的是整体中的一个部分，所以它是 car 的部分词。",
    "explanation": "so it is a ______ of car 中空位在 a 之后、of car 之前，是名词，语义由 names a part of the whole(命名整体的一个部分) 直接给出定义；mero-(μέρος 部分) + -onym(ὄνυμα 名字) 即“给部分命名的词”，故选 meronym；polymer/monomer/dimer/isomer 都是化学术语、与“词与整体的语义关系”无关，语义全不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-cor-record",
    "translation": "这款应用能让你录下自己的声音，并把音频文件附加到你记的任何笔记上。",
    "explanation": "lets you ______ your voice 中空位是不定式 to 之后、your voice 之前的动词原形，宾语是声音，由 attach the audio file 补出“把它留存下来供回放”；re-(再、回) + cord-(心) 即“记于心、留存于心”，故选 record；accord/discord/core 是名词，cordial 是形容词，词性都不合动词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-cor-accord",
    "translation": "经过数月谈判，两国政府最终签署了一项和平协议。",
    "explanation": "signed a peace ______ 中空位在 a 之后、peace 之后作名词，语义由 months of negotiation、two governments、signed 三处线索锁定“谈判谈成的条文”；ac-(= ad 向) + cord(心) 即“心向一处 → 一致写成的条文”，故选 accord；discord 意为“不和、纷争”，与 signed 和 peace 矛盾，record/core 是名词但不与 peace 搭配成谈判成果，cordial 是形容词，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-cor-discord",
    "translation": "合伙人的突然退出让执政联盟陷入由谁领导的纷争。",
    "explanation": "plunged the ruling coalition into ______ 中空位是 into 之后的名词，语义由 sudden exit、over who should lead 锁定“联盟内部因领导权产生的失和”；dis-(分开) + cord(心) 即“心往两处分 → 不和”，故选 discord；accord 意为“一致、协议”，与 over who should lead 的争议语境相反，record/core 名词但不指人际失和，cordial 是形容词，词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-cor-core",
    "translation": "要触及论证的核心，就把例子剥掉，问一问究竟还剩下什么主张。",
    "explanation": "To reach the ______ of the argument 中空位是 the 之后、of the argument 之前的名词，语义由 strip away the examples、what claim actually remains 锁定“剥掉外围后剩下的最内层主张”；cor(心、中心) 即“事物的心 = 要点”，故选 core；record 是“记录”、不是论证的内层，accord/discord 指人际一致与否、不指论证结构，cordial 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-cor-cordial",
    "translation": "女主人对招待会上的每位宾客都热情友好，记得每个人的名字和家乡。",
    "explanation": "was ______ to every guest 中空位在 was 之后作表语、由 to every guest 补出“对人的态度”，语义由 remembering each person's name and hometown 锁定“发自内心的热络”；cordi-(心) + -al(…的) 即“从心里来的 → 热情诚挚的”，故选 cordial；record/accord/discord/core 都是名词，不能作 was 的表语，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-capit-capital",
    "translation": "投资者同意向工厂追加新的资本，而不是让产量落后。",
    "explanation": "commit fresh ______ to the factory 中空位是 fresh 之后、to 之前的名词，语义由 Investors、rather than let production fall behind 锁定“投入生产的钱”；capit(头) 在财务语境指“财富之头”，故选 capital；decapitate/capitulate/recapitulate 是动词、词性不合，decapitation 是“斩首”、与工厂生产无关，语义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-capit-decapitate",
    "translation": "刽子手奉命在黎明时分当着聚集的人群斩首那名囚犯。",
    "explanation": "was ordered to ______ the prisoner 中空位是 to 之后的动词原形，宾语 the prisoner，语义由 executioner(刽子手)、at dawn、before the assembled crowd 锁定“取其首级的处决动作”；de-(去掉) + capit(头) + -ate 即“去掉头”，故选 decapitate；capital 是名词，capitulate/recapitulate 是动词但意为“投降、概括”，与 prisoner 和 executioner 矛盾，decapitation 是名词，不能填 to 之后的动词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-capit-capitulate",
    "translation": "粮食和弹药耗尽后，被围困的守军别无选择，只能投降。",
    "explanation": "had no choice but to ______ 中空位是 to 之后的动词原形，语义由 food and ammunition ran out、besieged garrison 锁定“守不住之后放下武器”；capitul-(按条款谈) → “按条款投降”，故选 capitulate；decapitate 是“斩首”、守军是集体而非单个囚犯，recapitulate 是“概括”、与耗尽弹药无关，capital/decapitation 是名词，词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-capit-decapitation",
    "translation": "历史学家仍在争论是谁下令斩首国王，以及为何宫廷记录对此只字不提。",
    "explanation": "who ordered the king's ______ 中空位是所有格 the king's 之后的名词，语义由 historians still debate、court records fall silent 锁定“历史上的那起断头事件”；de-(去掉) + capit(头) + -ation(动作名词) 即“斩首这件事”，故选 decapitation；decapitate 是动词、不能填所有格后的名词位，capitulate/recapitulate 是动词且意为“投降、概括”，capital 是“首都、资本”，语义与国王之死不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-capit-recapitulate",
    "translation": "在开放提问之前，主席将先概括委员会已经达成共识的三点意见。",
    "explanation": "the chair will ______ 中空位是 will 之后的动词，主语 the chair(主席)、宾语 the three points、时间 before opening the floor to questions 锁定“会前把已议定的要点再过一遍”；re-(再) + capitul(要点、章节) + -ate 即“再走一遍各章之头”，故选 recapitulate；decapitate/capitulate 是动词但意为“斩首、投降”，与 points 和 committee 不合，capital/decapitation 是名词，词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-line-line",
    "translation": "那列火车在沙漠中沿一条笔直的线路行驶了将近两百公里。",
    "explanation": "a perfectly straight ______ 中空位是 straight 之后的名词，语义由 The train、crossed the desert、for nearly two hundred kilometres 锁定“火车行进的那条连续路径”；line(linea 亚麻线) 即“一根拉到底的连续细长物”，故选 line；linear 是形容词、不能被 straight 修饰作名词，outline 是“轮廓、大纲”，lineage 是“血统”，delineate 是动词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-line-linear",
    "translation": "过去十年人口增长大致呈线性，每年增加的数量基本相同。",
    "explanation": "has been roughly ______ 中空位在 been 之后作表语，语义由 rising by the same amount each year 锁定“按固定增量匀速上升”；line(线) + -ar(…的) 即“具有线的性质的”，故选 linear；line 是名词、不能作表语，outline/lineage 是名词，delineate 是动词，词性都不合，且“每年等量上升”正是线性关系的定义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-line-outline",
    "translation": "先读这一章的大纲，你就知道今晚可以跳过哪些小节。",
    "explanation": "Read the chapter's ______ first 中空位是所有格 the chapter's 之后、first 之前的名词，语义由 so you know which sections you can skip 锁定“先看一眼各节的框架”；out(外) + line(线) 即“外缘那圈线 → 框架、概要”，故选 outline；line 是“一条线”、不会告诉你哪些小节能跳过，lineage 是“血统”，delineate 是动词、不能填所有格后的名词位，linear 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-line-lineage",
    "translation": "一次 DNA 检测显示，她父系的血统可以追溯到波罗的海沿岸的渔民。",
    "explanation": "her father's ______ stretches back to 中空位是所有格之后、stretches back to(追溯到) 之前的名词，语义由 A DNA test、fishers on the Baltic coast 锁定“可沿父系往上追的一条传承线”；line(线) + -age(整体) 即“血脉连成的一整条线”，故选 lineage；line 是“一条线”但不与 stretches back to 搭配表血缘，linear 是形容词，outline 是“轮廓、大纲”，delineate 是动词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "questionId": "cloze-line-delineate",
    "translation": "这项条约必须准确界定捕鱼权从哪里开始、到哪里结束。",
    "explanation": "The treaty must ______ 中空位是情态动词 must 之后的动词原形，由 where the fishing rights begin and end 给出“一条起止分明的界限”；de-(沿…描) + line(线) + -ate 即“沿边把线描清楚”，故选 delineate；line/outline/lineage 是名词、不能填 must 之后的动词位，linear 是形容词，词性都不合，且“条约界定权利边界”正是 delineate 的政策语域。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "centr",
    "senses": [
      {
        "sense": "几何的圆心",
        "gloss": "κέντρον：圆规一脚固定不动的那个点",
        "hook": "广场上孩子用粉笔画圆，钉住的那只脚就是中心",
        "words": [
          "centre"
        ]
      },
      {
        "sense": "统领全局的中央",
        "gloss": "centr + -ālis：属于中心、各方汇聚的",
        "hook": "酒店前台用红笔圈出电梯口：设施都在这一层",
        "words": [
          "central"
        ]
      },
      {
        "sense": "压在正上方的中心",
        "gloss": "epi「在…之上」+ κέντρον：震源正上方地表的点",
        "hook": "新闻地图上的红五星，救援最吃紧处就在它正上方",
        "words": [
          "epicentre"
        ]
      },
      {
        "sense": "跑出中心的偏心",
        "gloss": "ek「离」+ κέντρον：轨道圆心不在中心 → 行为脱轨",
        "hook": "同事每天戴不同假发上班，老板说“人好，就是 eccentric”",
        "words": [
          "eccentric"
        ]
      },
      {
        "sense": "聚回同一个中心",
        "gloss": "con「一起」+ centrum + -āre：把分散之物拉回一处",
        "hook": "考前所有人手机反扣、只盯一页笔记",
        "words": [
          "concentrate"
        ]
      }
    ],
    "memoryHook": "κέντρον 是圆规/刺棒扎出的那个点：centre 就是这个点本身，central 是属于这个点的，epicentre 是压在这个点正上方的，eccentric 是跑出这个点的，concentrate 是把散开的东西拉回这个点的——五词共用圆规那只钉住的脚。",
    "analogies": [
      "centre 与 epicentre 是同一点的两种说法：centre 泛指任何中心，epicentre 专指“在…正上方的中心（震中）”。",
      "eccentric 与 central 是离心与向心：eccentric 跑出中心（古怪、偏心），central 稳居中心（主要、中央）。",
      "concentrate 与 centre 动静之别：centre 是“中心在哪”，concentrate 是“把东西拉到中心”的动作。",
      "异源排除：本根 centr = 希腊 κέντρον（< κεντεῖν「刺」），与拉丁 centum「百」（percent/century）异源同形，不互列 cognates。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "rootId": "mer",
    "senses": [
      {
        "sense": "许多部分连成的整体",
        "gloss": "poly「多」+ μέρος「部分」",
        "hook": "塑料瓶底 PET 标志，成千相同小单元串成一条长链",
        "words": [
          "polymer"
        ]
      },
      {
        "sense": "单独一个可重复的部分",
        "gloss": "mono「一」+ μέρος",
        "hook": "注塑机里那种“一粒就能不断复制连成链”的珠粒",
        "words": [
          "monomer"
        ]
      },
      {
        "sense": "两个部分配成一对",
        "gloss": "di「二」+ μέρος",
        "hook": "两枚相同苯环像磁吸扣一样扣在一起",
        "words": [
          "dimer"
        ]
      },
      {
        "sense": "份额相等、排列不同",
        "gloss": "iso「相等」+ μέρος",
        "hook": "同样四块积木搭成方块和长蛇，块数一样拼法不同",
        "words": [
          "isomer"
        ]
      },
      {
        "sense": "给部分命名的词",
        "gloss": "mero「部分」+ onym「名」",
        "hook": "语义学课上问“wheel 是 car 的什么名字？”",
        "words": [
          "meronym"
        ]
      }
    ],
    "memoryHook": "μέρος = 切出来的那一份：poly- 数份数（许多份 → 聚合物），mono- 数到一份（一份 → 单体），di- 数到两份（两份 → 二聚体），iso- 比份额（份额相等 → 同分异构体），mero- + onym 给一份起名（部分词）。数份数的前缀，加上“份”本身，就是本根全部戏法。",
    "analogies": [
      "polymer 与 monomer 是整体与零件：poly(多份) 连成链，mono(一份) 是链的重复单元。",
      "dimer 是 monomer 数到二，polymer 是 monomer 数到很多——同一 μέρος，只换数数的前缀。",
      "isomer 的“相等”是份额相等不是性质相等：分子式一样，排列一变，性质天差地别。",
      "异源红线：本根 mer = 希腊 μέρος「切分·份额」，与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形——mer- 讲“分”，merge 讲“沉”，lemma 各归各家、cognates 不互列。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "rootId": "cor",
    "senses": [
      {
        "sense": "记于心",
        "gloss": "re- + cor：把说过的话再放回心里",
        "hook": "记者合上本子，关键回答已 re 放回 cord 心里",
        "words": [
          "record"
        ]
      },
      {
        "sense": "心向一处",
        "gloss": "ac-(ad 向) + cord：两颗心靠向同一处",
        "hook": "谈判双方同时搁笔点头，四只手在同一份条文上签字",
        "words": [
          "accord"
        ]
      },
      {
        "sense": "心往两处分",
        "gloss": "dis-(分开) + cord：心分两处",
        "hook": "小提琴和长笛各拉各的调，指挥摔了指挥棒",
        "words": [
          "discord"
        ]
      },
      {
        "sense": "事物的心 = 要点",
        "gloss": "cor 自由语素：一颗心之所在即最内层",
        "hook": "啃完苹果剩下一圈硬芯，整个果实绕着它长",
        "words": [
          "core"
        ]
      },
      {
        "sense": "从心里发出的",
        "gloss": "cordi- + -ālis：态度发自内心",
        "hook": "邻居端来热汤还记下你所有行李箱的颜色",
        "words": [
          "cordial"
        ]
      }
    ],
    "memoryHook": "cor / cordis「心」是本根唯一的发动机：把话放回心里是 record(记录)，两颗心靠向一处是 accord(一致·协议)，心往两处分是 discord(不和)，事物的心是 core(核心)，从心里发出的态度是 cordial(热情的)——同一颗心，五种走向。",
    "analogies": [
      "accord 与 discord 是同一 cor 的正反：ad(向) + cord 心 = 心向一处 → 一致；dis(分) + cord 心 = 心分两处 → 不和。",
      "record 与 cordial 是心的两种用法：record 是“把信息放进心里”，cordial 是“从心里发出态度”，一进一出。",
      "core 是 cor 的自由语素化：词根 cor 变成能单独使用的英语词 core(核心、果核)。",
      "噪声排除：机械池中的 corrode = con-(一起) + rodere「啃蚀」，cor- 是前缀噪声、与心无关，台账已剔除，勿选回；本根记录动词取 record。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "rootId": "capit",
    "senses": [
      {
        "sense": "一国之头 = 首都",
        "gloss": "capit + -ālis 名词化：处于首位的城",
        "hook": "旅游手册首页烫金印着的国名",
        "words": [
          "capital"
        ]
      },
      {
        "sense": "财富之头 = 资本",
        "gloss": "capitālis「头的」→ 以牲畜头数计财 → 投入的钱",
        "hook": "中世纪集市上按“几头牲口”谈价",
        "words": [
          "capital"
        ]
      },
      {
        "sense": "去掉头 = 斩首（动词）",
        "gloss": "de- 去掉 + capit + -āre",
        "hook": "纪录片里刽子手举斧前字幕打出 de + caput",
        "words": [
          "decapitate"
        ]
      },
      {
        "sense": "去掉头 = 斩首（事件）",
        "gloss": "de- + capit + -ātiō 动作名词",
        "hook": "博物馆说明牌上“the ______ of Louis XVI”",
        "words": [
          "decapitation"
        ]
      },
      {
        "sense": "按条款谈 = 投降",
        "gloss": "capitulum(章节、条款, caput 指小) + -āre",
        "hook": "被围将军递出的降书列了五条 heading",
        "words": [
          "capitulate"
        ]
      },
      {
        "sense": "再过要点 = 概括",
        "gloss": "re- + capitulum(要点) + -āre",
        "hook": "老师敲黑板：把今天三章的 heading 再串一遍",
        "words": [
          "recapitulate"
        ]
      }
    ],
    "memoryHook": "caput / capitis「头」先有字面：decapitate / decapitation 把头去掉(斩首)；再有指小 capitulum「小头 → 章节、条款」：capitulate 按条款谈(投降)，recapitulate 把要点再走一遍(概括)，capital 则是“头”作首要之物的三种落点——首都、资本、大写字母。",
    "analogies": [
      "decapitate 与 decapitation 一动一名：动词记“去头”这个动作，名词记“斩首”这个事件。",
      "capitulate 与 recapitulate 共享 capitul-：前者“按条款谈 → 投降”，后者“把要点再过 → 概括”，方向相反（一次放下、一次重走）。",
      "capital 是“头”的三胞胎：一国之头(首都)、财富之头(资本)、句首之头(大写字母)，本组台账 pos=n 取前两义。",
      "形近排除：capital 的 -ital 与 italic(斜体) 无关；capitulate 的 -ulate 与 stimulate 同尾不同源。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  },
  {
    "rootId": "line",
    "senses": [
      {
        "sense": "实物的一根线",
        "gloss": "linea 亚麻线 → 连续细长物",
        "hook": "裁缝从卷轴拉出软尺，在布上绷出记号线",
        "words": [
          "line"
        ]
      },
      {
        "sense": "沿一条线铺开",
        "gloss": "line + -āris：具有线的性质",
        "hook": "地铁图上那段不拐弯、匀速延伸的区间",
        "words": [
          "linear"
        ]
      },
      {
        "sense": "外面那圈线",
        "gloss": "out + line：外缘线 → 轮廓；框架线 → 大纲",
        "hook": "画师起稿先绕外沿勾一圈虚线，五官还没落笔",
        "words": [
          "outline"
        ]
      },
      {
        "sense": "血脉的一条线",
        "gloss": "line + -age：一代代串成一线的整体",
        "hook": "族谱从高祖父到你是一条不断线的名单",
        "words": [
          "lineage"
        ]
      },
      {
        "sense": "沿边把线描清楚",
        "gloss": "dē- 沿… + linea + -āre：勾轮廓 → 界定",
        "hook": "规划局沿河道用红笔描下边界线",
        "words": [
          "delineate"
        ]
      }
    ],
    "memoryHook": "linea 是一根亚麻线：line 是这根线本身，linear 是带这根线性质的，outline 是这根线绕在外缘的，lineage 是这根线穿过一代代人的，delineate 是沿着这根线把它描清楚的——从一根软线到一条血线，再到一条界线。",
    "analogies": [
      "line 与 outline 是内与外：line 是任意一条线，outline 是只交代“到哪为止”的外缘线。",
      "linear 与 lineage 一横一纵：linear 沿单一方向匀速展开(空间、数学)，lineage 沿世代向上追溯(血缘)。",
      "delineate 与 outline 同源不同层：delineate 是动词“沿边描线 → 界定”，outline 是名词“描出来的那圈线 → 轮廓、大纲”。",
      "双股来历：英语 line 既有日耳曼 līn-「亚麻」一股，又被古法语 ligne < 拉丁 linea 加固——本根词干一律回指冻结 originForm linea。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-43.draft.ts（group-43）"
      ]
    }
  }
];
