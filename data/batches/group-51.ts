/**
 * 组批次 group-51（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "anthology",
    "surface": "anthology",
    "ipa": {
      "uk": "/ænˈθɒlədʒi/",
      "us": "/ænˈθɑləd͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "anth"
    ],
    "cefr": "B2",
    "frequencyRank": 7200,
    "difficulty": 2,
    "gloss": "诗文选集；选集",
    "decomposition": [
      {
        "form": "antholog",
        "lemma": "ἄνθος",
        "type": "root",
        "lang": "greek",
        "coreImage": "花朵·绽放"
      },
      {
        "form": "y",
        "lemma": "-logia（采集、收集）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "把花朵般的作品采集起来"
      }
    ],
    "morphemeGloss": "antholog-(ἄνθος「花」的组合词干) + -y(-logia「采集、收集」)：花朵般作品的采集 → 诗文选集",
    "mnemonic": "古希腊诗人把佳句像摘花一样收进花冠，后人把这本“花之采集”叫 anthology，而不是把所有文章都叫 anthology",
    "examples": [
      {
        "en": "Her anthology includes only poems she considers bright enough to be flowers.",
        "zh": "她的诗文选集只收录她认为像花朵一样明亮的诗作。"
      }
    ],
    "collocations": [
      "publish an anthology",
      "a poetry anthology",
      "the anthology of modern verse"
    ],
    "synonyms": [
      "collection",
      "selection"
    ],
    "cognates": [
      "anther",
      "anthesis",
      "chrysanthemum",
      "anthocyanin"
    ],
    "irregularities": [
      "root-teaching-required：anthology 是 ἄνθος「花」根 B2 名词入口——antho-(花) + -logy(此处为“采集”，不是“言说”) 把“选集”还原成“采集花朵般的作品”，学生由此抓住 anth- = 花，并记住 anthology 的古老本义。",
      "词源引文：cache 原文明写 ἀνθολογία = flower-gathering，来自 ἄνθος「flower」+ λέγω「gather, pick up, collect」。",
      "词频注记：frequencyRank 7200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anthology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|grc|ἀνθολογία|t=flower-gathering}}, from {{m|grc|ἀνθολογέω||I gather flowers}}, from {{m|grc|ἄνθος||flower}} + {{m|grc|λέγω||I gather, pick up, collect}}, coined by {{w|Meleager of Gadara}} circa 60 BCE, originally as Στέφανος ({{m|grc|στέφανος||garland}}) to describe a collection of poetry, later retitled anthology – see {{w|Greek Anthology}}. ''[[Anthologiai]]'' were collections of small Greek poems and epigrams, because in Greek culture the flower symbolized the finer sentiments that only poetry can express. {{surf|en|antho-|-logy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anthology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anther",
    "surface": "anther",
    "ipa": {
      "uk": "/ˈæn.θə/",
      "us": "/ˈæn.θɚ/"
    },
    "pos": "n",
    "rootIds": [
      "anth"
    ],
    "cefr": "C1",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "花药",
    "decomposition": [
      {
        "form": "anther",
        "lemma": "ἄνθος",
        "type": "root",
        "lang": "greek",
        "coreImage": "花朵·绽放"
      },
      {
        "form": "",
        "lemma": "-（名词词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "承载花粉的花部器官"
      }
    ],
    "morphemeGloss": "anther-(ἄνθος「花」的组合词干) + 空位名词词尾：花朵中产生花粉的部分 → 花药",
    "mnemonic": "在显微镜下剥开一朵花，顶端那对装满黄色花粉的小囊就是 anther，像花心里的两个花粉袋",
    "examples": [
      {
        "en": "The diagram labels the pollen-bearing anther at the top of the stamen.",
        "zh": "图中标出了雄蕊顶端携带花粉的花药。"
      }
    ],
    "collocations": [
      "pollen in the anther",
      "the anther of a lily",
      "a mature anther"
    ],
    "synonyms": [
      "pollen-bearing organ"
    ],
    "cognates": [
      "anthology",
      "anthesis",
      "chrysanthemum",
      "anthocyanin"
    ],
    "irregularities": [
      "root-teaching-required：anther 是 ἄνθος「花」根 C1 名词入口——anther- 直接来自“花的”语义，把“花药”还原成花朵中承载花粉的部分，学生由此看到 anth- 从“花”进入植物学器官。",
      "词源引文：cache 原文明写 anther 来自法语 anthère，再来自希腊语 ἀνθηρός「flowery, blooming」，其核心是 ἄνθος「a flower」。",
      "术语边界：anther 是雄蕊上产生并承载花粉的花药，不要与整个 stamen（雄蕊）混为一谈。",
      "词频注记：frequencyRank 55000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anther'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂endʰ-}}\nFrom {{der|en|fr|anthère}}, from {{der|en|grc|ἀνθηρός|t=flowery, blooming}}, from {{m|grc|ἄνθος|t=a flower}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anther",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anthesis",
    "surface": "anthesis",
    "ipa": {
      "uk": "/ænˈθisɪs/",
      "us": "/ænˈθisɪs/"
    },
    "pos": "n",
    "rootIds": [
      "anth"
    ],
    "cefr": "C1",
    "frequencyRank": 72000,
    "difficulty": 3,
    "gloss": "开花；开花期",
    "decomposition": [
      {
        "form": "anthes",
        "lemma": "ἄνθησις",
        "type": "root",
        "lang": "greek",
        "coreImage": "花朵·绽放"
      },
      {
        "form": "is",
        "lemma": "-is（状态名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "进入开花状态"
      }
    ],
    "morphemeGloss": "anthes-(ἄνθησις「开花」的词干) + -is(状态名词尾)：花朵绽放的过程或时期 → 开花、开花期",
    "mnemonic": "园艺师每天记录植物：花苞鼓起、花瓣张开的那一天就是 anthesis，好比给花按下了“正式开放”的按钮",
    "examples": [
      {
        "en": "The orchids reached anthesis this week, so the greenhouse was finally full of open blooms.",
        "zh": "兰花这周进入开花期，温室里终于开满了花朵。"
      }
    ],
    "collocations": [
      "begin anthesis",
      "the anthesis of an orchid",
      "peak anthesis"
    ],
    "synonyms": [
      "flowering",
      "bloom"
    ],
    "cognates": [
      "anthology",
      "anther",
      "chrysanthemum",
      "anthocyanin"
    ],
    "irregularities": [
      "root-teaching-required：anthesis 是 ἄνθησις「开花」根 C1 名词入口——anthes-(绽放) + -is(状态) 把“开花期”还原成花朵绽放的状态，学生由此看到 anth- 同时携带“花”和“绽放”两层意思。",
      "词源引文：cache 原文明写 anthesis 来自希腊语 ἄνθησις「flowering」，由 ἀνθέω 派生，其核心是 ἄνθος。",
      "术语边界：anthesis 侧重开花的过程或时期；flower 是普通名词，不能替代植物学上对开花阶段的描述。",
      "词频注记：frequencyRank 72000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anthesis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{der|en|grc|ἄνθησις||flowering}}, from {{m|grc|ἀνθέω}}, from {{m|grc|ἄνθος}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anthesis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "chrysanthemum",
    "surface": "chrysanthemum",
    "ipa": {
      "uk": "/kɹɪˈsænθəməm/",
      "us": "/kɹəˈsænθəmʌm/"
    },
    "pos": "n",
    "rootIds": [
      "anth"
    ],
    "cefr": "B2",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "菊花",
    "decomposition": [
      {
        "form": "chrysanthem",
        "lemma": "ἄνθος",
        "type": "root",
        "lang": "greek",
        "coreImage": "花朵·绽放"
      },
      {
        "form": "um",
        "lemma": "-um（植物名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一种成株开花的植物"
      }
    ],
    "morphemeGloss": "chrysanthem-(χρῡσ-「金」+ ἄνθος「花」的合并词干) + -um(植物名词尾)：金色的花 → 菊花",
    "mnemonic": "秋日花坛里一簇金色圆球花盛开，名字 chrysanthemum 就是“金花”：chrys- 金，anth- 花",
    "examples": [
      {
        "en": "A bright chrysanthemum opened beside the path after the first cold night of autumn.",
        "zh": "秋夜第一次降温后，一朵鲜艳的菊花在小径旁开放。"
      }
    ],
    "collocations": [
      "a yellow chrysanthemum",
      "chrysanthemum flowers",
      "grow chrysanthemums"
    ],
    "synonyms": [
      "mum",
      "autumn flower"
    ],
    "cognates": [
      "anthology",
      "anther",
      "anthesis",
      "anthocyanin"
    ],
    "irregularities": [
      "root-teaching-required：chrysanthemum 是 ἄνθος「花」根 B2 名词入口——chrys-(金) + anth-(花) + -um(植物名词尾) 把“菊花”还原成“金色的花”，学生由此同时抓住 anth- 与 chrys-，避免把菊花只当一个孤立植物名。",
      "词源引文：cache 原文明写拉丁语 chrȳsanthemum 来自希腊语 χρῡσάνθεμον；-anthem- 中的 anth- 对应花。",
      "词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chrysanthemum'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{dercat|en|sem}}{{root|en|ine-pro|*h₂endʰ-}}\n{{lbor|en|la|chrȳsanthemum}}, from {{der|en|grc|χρῡσάνθεμον|t=Persian buttercup}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/chrysanthemum",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anthocyanin",
    "surface": "anthocyanin",
    "ipa": {
      "uk": "/ˌæn.θoʊˈsaɪ.ə.nɪn/",
      "us": "/ˌæn.θoʊˈsaɪ.ə.nɪn/"
    },
    "pos": "n",
    "rootIds": [
      "anth"
    ],
    "cefr": "C2",
    "frequencyRank": 62000,
    "difficulty": 3,
    "gloss": "花青素",
    "decomposition": [
      {
        "form": "antho",
        "lemma": "ἄνθος",
        "type": "root",
        "lang": "greek",
        "coreImage": "花朵·绽放"
      },
      {
        "form": "cyanin",
        "lemma": "cyanin（蓝色素）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "使花瓣呈现红蓝色的色素"
      }
    ],
    "morphemeGloss": "antho-(ἄνθος「花」) + cyanin(源自“蓝”的色素名)：花朵中的蓝红色色素 → 花青素",
    "mnemonic": "把紫甘蓝汁滴进醋里变红、滴进小苏打水里变蓝，这种随酸碱变色的天然色素就是 anthocyanin",
    "examples": [
      {
        "en": "The changing anthocyanin level gives autumn leaves their red and purple shades.",
        "zh": "花青素含量的变化赋予秋叶红紫色调。"
      }
    ],
    "collocations": [
      "red anthocyanin",
      "anthocyanin pigments",
      "foods rich in anthocyanin"
    ],
    "synonyms": [
      "plant pigment"
    ],
    "cognates": [
      "anthology",
      "anther",
      "anthesis",
      "chrysanthemum"
    ],
    "irregularities": [
      "root-teaching-required：anthocyanin 是 ἄνθος「花」根 C2 名词入口——antho-(花) + cyanin(色素) 把“花青素”还原成花瓣中的蓝红色素，学生由此看到 anth- 也能进入生化名词。",
      "词源引文：cache 原文以附加构词记录 antho- + cyanin；台账将其登记为已审计的 claude-fallback。",
      "术语边界：anthocyanin 是一类天然色素，不是单一颜色名称；花青素在不同酸碱环境下可呈红、紫、蓝。",
      "词频注记：frequencyRank 62000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anthocyanin'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|antho-|cyanin|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/anthocyanin",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gregarious",
    "surface": "gregarious",
    "ipa": {
      "uk": "/ɡɹɪˈɡɛə.ɹɪ.əs/",
      "us": "/ɡɹɪˈɡɛɚ.i.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "greg"
    ],
    "cefr": "B2",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "爱社交的；群居的",
    "decomposition": [
      {
        "form": "gregari",
        "lemma": "grex / gregis",
        "type": "root",
        "lang": "latin",
        "coreImage": "畜群·聚集"
      },
      {
        "form": "ous",
        "lemma": "-osus（充满…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "喜欢进入人群的"
      }
    ],
    "morphemeGloss": "gregari-(grex/gregis「畜群、群体」) + -ous(-osus 充满…的、倾向…的)：像喜欢聚群的动物一样 → 爱社交的、群居的",
    "mnemonic": "午餐时总有人必须拉上一群朋友才安心，像羊群不愿离群——这种“喜聚群”的性格就是 gregarious",
    "examples": [
      {
        "en": "The gregarious puppy followed every visitor through the room instead of hiding under a chair.",
        "zh": "那只爱社交的小狗跟着每位客人在房间里走，而不是躲在椅子下。"
      }
    ],
    "collocations": [
      "a gregarious person",
      "a gregarious puppy",
      "gregarious behavior"
    ],
    "synonyms": [
      "sociable",
      "outgoing"
    ],
    "antonyms": [
      "solitary",
      "shy"
    ],
    "cognates": [
      "aggregate",
      "congregate",
      "segregate",
      "egregious"
    ],
    "irregularities": [
      "root-teaching-required：gregarious 是 grex/gregis「畜群」根 B2 形容词入口——gregari-(群体) + -ous(倾向…) 把“爱社交的”还原成“喜欢进入群体”，学生由此抓住 greg = 群，再进 aggregate / congregate / segregate / egregious 就有共同抓手。",
      "词源引文：cache 原文明写 gregarious 借自拉丁语 gregārius，词根是 grex「flock」，-ious 为形容词尾。",
      "词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gregarious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂ger-}}\n{{etydate|1688}}; {{bor+|en|la|gregārius|nocap=1}}, see {{af|en|-ious}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gregarious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "aggregate",
    "surface": "aggregate",
    "ipa": {
      "uk": "/ˈæɡ.ɹɪ.ɡət/",
      "us": "/ˈæɡ.ɹɪˌɡeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "greg"
    ],
    "cefr": "B2",
    "frequencyRank": 8200,
    "difficulty": 2,
    "gloss": "聚集；合计",
    "decomposition": [
      {
        "form": "aggregat",
        "lemma": "grex / gregis",
        "type": "root",
        "lang": "latin",
        "coreImage": "畜群·聚集"
      },
      {
        "form": "e",
        "lemma": "-（动词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "把部分赶到同一群中"
      }
    ],
    "morphemeGloss": "aggregat-(ad-「向、朝」+ greg-「群体」的合并词干) + -e(动词词尾)：把事物赶向同一个群体 → 聚集、合计",
    "mnemonic": "做账时把各部门的数字一个个归到同一张表里，像把散羊赶回围栏——把数目“聚到一群”就是 aggregate",
    "examples": [
      {
        "en": "The sensor readings aggregate into one hourly average for the air-quality report.",
        "zh": "传感器读数汇总成一个每小时平均值，供空气质量报告使用。"
      }
    ],
    "collocations": [
      "aggregate data",
      "aggregate the results",
      "aggregate into a total"
    ],
    "synonyms": [
      "combine",
      "total"
    ],
    "cognates": [
      "gregarious",
      "congregate",
      "segregate",
      "egregious"
    ],
    "irregularities": [
      "root-teaching-required：aggregate 是 grex/gregis「畜群」根 B2 动词入口——ad-(向) + greg-(群体) 把“聚集、合计”还原成把部分赶向同一群体，学生由此抓住 greg = 群，并理解“把数字合起来”的构词。",
      "词源引文：cache 原文明写 aggregate 来自拉丁语 aggregāre，由 ad-「toward」+ gregō「flock or group」，greg- 来自 grex「flock」。",
      "词频注记：frequencyRank 8200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'aggregate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*h₂ger-}}\nFrom {{inh|en|enm|aggregat|aggregat(e)|t=a sum, unit, complex, aggregate}}, borrowed from {{der|en|la-new|aggregātum||an aggregate}}, [[substantivize]]d from the {{glossary|nominative}} {{glossary|neuter}} {{glossary|singular}} of {{m|la|aggregātus}}, the  {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|aggregō||to flock together}}, from {{m|la|ad-||at, to, toward}}) + {{m|la|gregō||to flock or group}}, from {{m|la|grex||flock|pos=''greg-'' in compounds}} + {{m|la|-ō|id=denominative|pos=verb-forming suffix}}. See also {{m|en|egregious}} and {{m|en|gregarious}}. See also {{af|en|ag-}}.\n\n====Noun====\n{{en-noun|~}}\n{{wp}}\n\n# A mass, assemblage, or sum of particulars; something [[consist]]ing of [[element]]s but considered as a whole.\n#* {{quote-book|en|year=1898|author=Arthur Berry|title=A Short History of Astronomy|chapter=12|publisher=Herschel\n|passage=If the nebulosity were due to an '''aggregate''' of stars so far off as to be separately indistinguishable, then the central body would have to be a star of almost incomparably greater dimensions than an ordinary star; if, on the other hand, the central body were of dimensions comparable with those of an ordinary star, the nebulosity must be due to something other than a star cluster.}}\n# A mass formed by the union of homogeneous particles; – in distinction from a compound, formed by the union of heterogeneous particles.\n#* '''1847''', William Black, ''A Practical Treatise on Brewing'' : Calculating Lengths and Gravities\n#*: This in the second boiling will be replaced by nearly an equal quantity of worts, of the same gravity as turned out of the copper, which, in making the calculation, is to be deducted from the '''aggregate''' of the second worts, and so on with a third wort if necessary.\n# {{lb|en|mathematics|obsolete}} A [[set]] {{gloss|collection of objects}}.\n# {{lb|en|music}} The full [[chromatic scale]] of twelve equal tempered [[pitch]]es.\n# {{lb|en|sports}} The total score in a set of games between teams or competitors, usually the combination of the [[home]] and [[away]] scores.\n#: {{synonyms|en|agg}}\n#* '''12 December 2016''', ''{{w|Associated Press}}'', ''[https://www.theguardian.com/football/2016/dec/13/brazil-and-argentina-reportedly-to-play-friendly-at-mcg-in-2017 Brazil and Argentina reportedly to play friendly at MCG in 2017]''\n#*: Brazil won the first series 2-0 on '''aggregate''' before Argentina got revenge in 2012 via a penalty shootout.\n# {{lb|en|roofing}} Crushed [[stone]], crushed [[slag]] or water-worn [[gravel]] used for surfacing a built-up roof system.\n# Solid particles of low [[aspect ratio]] added to a [[composite]] [[material]], as distinguished from the [[matrix]] and any [[fiber]]s or reinforcements; especially the [[gravel]] and [[sand]] added to [[concrete]].\n#* {{quote-book|en|year=1823|author=w:James Fenimore Cooper|title=The Pioneers|chapter=21\n|passage=\"Yes sair,\" returned the Frenchman, whose prominent eyes were watching the precarious footsteps of the beast he rode, as it picked its dangerous way among the roots of trees, holes, log bridges, and sloughs that formed the '''aggregate''' of the highway.}}\n#* {{quote-journal|en|date=2020 August 26|title=Network News: Mid-September before line reopens, says Network Rail|journal=Rail|page=10|text=He explained that engineers had been able to examine the bridge visually, and had started surveying likely sites for access roads and where to place the heavyweight crawler crane. NR was also ordering the '''aggregates''' needed for the access roads.}}\n# {{lb|en|Buddhism}} Any of the five [[attribute|attributes]] that constitute the [[sentient]] being.\n# A [[mechanical]] [[mixture]] of more than one [[phase]].\n\n=====Synonyms=====\n* {{sense|mass, assemblage, or sum of particulars}} {{l|en|cluster}}\n* {{sense|attribute of the sentient being in Buddhism}} {{l|en|skandha}}\n\n=====Derived terms=====\n{{col2|en|aggregational|aggregator|corporation aggregate|in the aggregate|in aggregate|heteroaggregate|interaggregate|intraaggregate|macroaggregate|metalloaggregate|microaggregate|nanoaggregate|subaggregate|superaggregate|species aggregate}}\n\n=====Translations=====\n{{trans-top-see|a mass, assemblage, or sum of particulars|synthesis|aggregation|sum}}\n* Afrikaans: {{t|af|geheel}}\n* Arabic: {{t|ar|إِجْمَالِيّ|m}}, {{t|ar|مَجْمُوع|m}}\n* Bulgarian: {{t+|bg|агрега́т}}, {{t+|bg|съвкупност}}\n* Catalan: {{t+|ca|agregat|m}}\n* Dutch: {{t+|nl|geheel}}, {{t+|nl|samenstel}}\n* Egyptian: {{t-egy|dmḏ|h=d:dmD-m-D:Y1}}\n* Finnish: {{t|fi|kokonaismäärä}}, {{t|fi|kokonaissumma}}, {{t+|fi|kokonaisuus}}\n* French: {{t+|fr|agrégat|m}}\n* German: {{t+|de|Anhäufung|f}}, {{t+|de|Ansammlung|f}}, {{t|de|Häufung|f}}\n* Hungarian: {{t|hu|anyagi halmazok|p}}, {{t|hu|anyagi halmaz|s}}\n* Italian: {{t+|it|aggregato|m}}\n* Japanese: {{t+|ja|総計}}, {{t+|ja|合計}}, {{t+|ja|総和}}\n* Kazakh: {{t|kk|агрегат}}\n* Polish: {{t+|pl|agregat|m}}\n* Portuguese: {{t+|pt|agregado|m}}\n* Russian: {{t+|ru|масса|f}}, {{t+|ru|совокупность|f}}\n* Spanish: {{t+|es|agregado|m}}, {{t+|es|conjunto|m}}, {{t+|es|allegamiento|m}}\n{{trans-bottom}}\n\n{{trans-top|a mass formed by the union of homogeneous particles}}\n* Bulgarian: {{t+|bg|агрега́т}}\n* Dutch: {{t+|nl|massa}}\n* Finnish: {{t|fi|keräytymä}}, {{t|fi|kokouma}}\n* French: {{t+|fr|agrégat|m}}\n* German: {{t+|de|Aggregation|f}}, {{t+|de|Ansammlung|f}}, {{t+|de|Masse|f}}\n* Italian: {{t+|it|aggregato|?}}\n* Polish: {{t+|pl|agregat|m}}\n* Portuguese: {{t+|pt|agregado|m}}\n* Romanian: {{t+|ro|masă}}, {{t+|ro|tot}}\n* Spanish: {{t+|es|agregado|m}}\n* Turkish: {{t+|tr|yığın}}, {{t+|tr|kitle}}, {{t+|tr|kütle}}\n{{trans-bottom}}\n\n{{trans-see|set (mathematics)|set}}\n\n{{trans-top|the full chromatic or the set of all twelve pitch classes}}\n* Dutch: {{t|nl|twaalftonenreeks}} {{t+|nl|chromatische toonladder}}\n* German: {{t|de|Chromatische Tonleiter|f}}, {{t|de|Tonvorrat|m}}\n{{trans-bottom}}\n\n{{trans-top|sports: the total score in a set of games between teams or competitors}}\n* German: {{t+|de|Gesamtergebnis|n}}\n* Spanish: {{t|es|resultado global|m}}, {{t+|es|global|m}}\n{{trans-bottom}}\n\n{{trans-top|solid particles of low aspect ratio added to a composite material}}\n* Bulgarian: {{t|bg|пълнител}}\n* Dutch: {{t+|nl|aggregaat}}\n* Finnish: {{t|fi|runkoaine}}, {{t|fi|runkoaines}}\n* French: {{t+|fr|granulats|m-p}}\n* German: {{t|de|Zement (Medizin)|m}}\n* Latin: {{t|la|caementum|n}}\n* Polish: {{t+|pl|kruszywo|n}}\n* Romanian: {{t+|ro|agregat|n}}, {{t+|ro|granulat|n}}\n* Russian: {{t+|ru|наполни́тель|m}}, {{qualifier|concrete or mortar}} {{t+|ru|заполни́тель|m}}\n{{trans-bottom}}\n\n{{trans-top|any of the five aspects constituting the sentient being in Buddhism}}\n* Arabic: {{t|ar|[[سْكَانْدَا]]}}\n* Burmese: {{t|my|ခန္ဒာ}}\n* Chinese:\n*: Cantonese: {{t|yue|蘊|tr=wan3}}\n*: Hakka: {{t|hak|蘊|tr=vún}}\n*: Hokkien: {{t|nan-hbl|蘊|tr=un}}\n*: Mandarin: {{t+|cmn|蘊|tr=yùn}}\n* Czech: {{t|cs|skandha}}\n* Dutch: {{t|nl|[[khandha]]}}\n* Finnish: {{t+|fi|aggregaatti}}, {{t|fi|skandha}}\n* French: {{t|fr|skandha}}\n* German: {{t|de|skandha}}\n* Hebrew: {{t|he|[[סקנדה]]|tr=sqandah}}\n* Indonesian: {{t|id|khandha}}\n* Italian: {{t+|it|aggregato|m}}\n* Japanese: {{t+|ja|蘊|tr=[[うん#Kanji_reading|うん]], un}}\n* Korean: {{t+|ko|온}}\n* Kyrgyz: {{t|ky|скандха}}\n* Lithuanian: {{t|lt|skandha}}\n* Pali: {{t|pi|khandha}}\n* Portuguese: {{t+|pt|agregado}}\n* Russian: {{t|ru|скандха}}\n* Sanskrit: {{t+|sa|स्कन्ध}}\n* Serbo-Croatian: {{t|sh|скупина|tr=skupina}}\n* Spanish: {{t+|es|agregado|m}}\n* Thai: {{t|th|[[ขันธ์]]|tr=k̄hạnṭh}}\n* Tibetan: {{t|bo|ཕུང་པོ}}\n* Turkish: {{t|tr|skandha}}\n* Vietnamese: {{t|vi|[[uẩn]]}}\n{{trans-bottom}}\n{{trans-top|mechanical mixture}}\n* French: {{t+|fr|agrégat|m}}\n* German: {{t|de|(mechanische) Mischung|f}}\n* Italian: {{t+|it|aggregato|?}}\n* Portuguese: {{t+|pt|agregado|m}}\n* Spanish: {{t+|es|agregado|m}}\n{{trans-bottom}}\n\n=====See also=====\n* {{l|en|composite}}\n* {{l|en|conglomerate}}\n* {{l|en|twelve-tone technique}}\n* {{l|en|serialism}}\n\n=====References=====\n* DeLone et. al. (Eds.) (1975). Aspects of Twentieth-Century Music. Englewood Cliffs, New Jersey: Prentice-Hall. {{ISBN|0130493465}}, Ch. 6.",
      "sourceUrl": "https://en.wiktionary.org/wiki/aggregate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "congregate",
    "surface": "congregate",
    "ipa": {
      "uk": "/ˈkɒŋɡɹəɡeɪt/",
      "us": "/ˈkɑŋɡɹəɡeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "greg"
    ],
    "cefr": "B2",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "聚集；集合",
    "decomposition": [
      {
        "form": "congregat",
        "lemma": "grex / gregis",
        "type": "root",
        "lang": "latin",
        "coreImage": "畜群·聚集"
      },
      {
        "form": "e",
        "lemma": "-（动词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "共同进入同一群中"
      }
    ],
    "morphemeGloss": "congregat-(con-「共同、一起」+ greg-「群体」的合并词干) + -e(动词词尾)：聚成一群 → 集合、聚集",
    "mnemonic": "下课铃响后，志愿者在广场上成群站好，像被牧羊人赶到一起——大家“共成一群”就是 congregate",
    "examples": [
      {
        "en": "Fans congregate outside the stadium hours before the final whistle.",
        "zh": "比赛终场哨响前几小时，球迷们就聚集在体育场外。"
      }
    ],
    "collocations": [
      "congregate in the square",
      "a crowd congregate",
      "congregate for a meeting"
    ],
    "synonyms": [
      "gather",
      "assemble"
    ],
    "antonyms": [
      "disperse",
      "scatter"
    ],
    "cognates": [
      "gregarious",
      "aggregate",
      "segregate",
      "egregious"
    ],
    "irregularities": [
      "root-teaching-required：congregate 是 grex/gregis「畜群」根 B2 动词入口——con-(一起) + greg-(群体) 把“聚集”还原成共同组成一群，学生由此抓住 greg = 群，并把它与 segregate「分出群外」对照。",
      "词源引文：cache 原文明写 congregate 来自拉丁语 congregāre，由 con-「with, together」+ gregō「collect into a flock」构成。",
      "词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'congregate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂ger-}}\nThe [[#Adjective|adjective]] is {{etydate|r|1400|1450|nocap=1}}, in {{w|Middle English}}, the [[#Verb|verb]] c. 1513; from {{inh|en|enm|congregat|congregat(e)|t=(''of people'') banded together; (''of liquids'') accumulated; (''of muscles'') contracted; (''of wounds'') closed up}}, borrowed from {{uder|en|la|congregātus}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|congregō||to congregate}} (see {{m|en|-ate|pos=etymology 1, 2 and 3}}, from {{m|la|con-||with, together}} + {{m|la|gregō||to collect into a flock}}, from {{m|la|grex||flock, herd}}. See {{m|en|gregarious}} and {{m|en|egregious}}. Participial usage of the [[#Adjective|adjective]] up until {{w|Early Modern English}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/congregate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "segregate",
    "surface": "segregate",
    "ipa": {
      "uk": "/ˈsɛɡɹəɡət/",
      "us": "/ˈsɛɡɹəˌɡeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "greg"
    ],
    "cefr": "B2",
    "frequencyRank": 12500,
    "difficulty": 2,
    "gloss": "隔离；分开",
    "decomposition": [
      {
        "form": "segregat",
        "lemma": "grex / gregis",
        "type": "root",
        "lang": "latin",
        "coreImage": "畜群·聚集"
      },
      {
        "form": "e",
        "lemma": "-（动词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "把某物移出原群体"
      }
    ],
    "morphemeGloss": "segregat-(se-「离开、分开」+ greg-「群体」的合并词干) + -e(动词词尾)：把对象从群体中分出去 → 隔离、分开",
    "mnemonic": "牧场上病羊被单独赶进另一个围栏，离开原群——这种“从群体分出去”的动作就是 segregate",
    "examples": [
      {
        "en": "The kitchen segregates used towels so they are washed at a higher temperature.",
        "zh": "厨房把用过的毛巾分开清洗，以便用更高温度洗涤。"
      }
    ],
    "collocations": [
      "segregate waste",
      "segregate patients",
      "segregate one group from another"
    ],
    "synonyms": [
      "separate",
      "isolate"
    ],
    "antonyms": [
      "mix",
      "integrate"
    ],
    "cognates": [
      "gregarious",
      "aggregate",
      "congregate",
      "egregious"
    ],
    "irregularities": [
      "root-teaching-required：segregate 是 grex/gregis「畜群」根 B2 动词入口——se-(离开) + greg-(群体) 把“隔离”还原成从群体中分出去，学生由此抓住 greg = 群，并与 congregate「聚成群」形成方向对照。",
      "词源引文：cache 原文明写 segregate 来自拉丁语 sēgregātus，由 sē-「apart」+ gregō「flock or group」构成。",
      "词频注记：frequencyRank 12500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'segregate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:sēgregātus|tree=1}}\nFrom {{uder|en|la|sēgregātus}}, perfect passive participle of {{m|la|sēgregō||to separate}}, from {{m|la|sē-||apart}} + {{m|la|gregō||to flock or group}}, from {{m|la|grex||flock}}. Compare {{m|en|gregarious}}, {{m|en|aggregate}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/segregate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "egregious",
    "surface": "egregious",
    "ipa": {
      "uk": "/ɪˈɡɹiː.d͡ʒəs/",
      "us": "/əˈɡɹiː.d͡ʒi.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "greg"
    ],
    "cefr": "C1",
    "frequencyRank": 36000,
    "difficulty": 3,
    "gloss": "极其恶劣的；昭著的",
    "decomposition": [
      {
        "form": "egregi",
        "lemma": "grex / gregis",
        "type": "root",
        "lang": "latin",
        "coreImage": "畜群·聚集"
      },
      {
        "form": "ous",
        "lemma": "-osus（充满…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "显眼地处于群体之外"
      }
    ],
    "morphemeGloss": "egregi-(e-「从…出来」+ greg「群体」的合并词干) + -ous(-osus 充满…)：从群体中出来的、显眼的 → 原指突出，后多指恶劣得显眼",
    "mnemonic": "全班的作业都干净整齐，只有一份把题目抄错还漏题，显眼得像离群的羊——这种错得突出的错误就是 egregious",
    "examples": [
      {
        "en": "The report called the funding mistake an egregious error that delayed every affected family.",
        "zh": "报告称这一资金错误极其恶劣，耽误了每个受影响的家庭。"
      }
    ],
    "collocations": [
      "an egregious error",
      "egregious misconduct",
      "egregious abuse"
    ],
    "synonyms": [
      "flagrant",
      "shocking"
    ],
    "antonyms": [
      "minor",
      "trivial"
    ],
    "cognates": [
      "gregarious",
      "aggregate",
      "congregate",
      "segregate"
    ],
    "irregularities": [
      "root-teaching-required：egregious 是 grex/gregis「群体」根 C1 形容词入口——e-(从、出) + greg(群体) 把“显眼的”还原成“从群体中出来的”，学生由此抓住 greg = 群，并理解它为什么会从“突出”漂移到“恶劣得显眼”。",
      "词源引文：cache 原文明写 ēgregius 来自 e-「out of」+ grex「flock」+ -ous；cache 还写明其有 “standing out from the flock” 的正面历史含义。",
      "语义漂移：早期可指“超出寻常、杰出”，现代英语绝大多数用于贬义“极其恶劣、昭著”；教学时必须讲清褒贬变化。",
      "词频注记：frequencyRank 36000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'egregious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:ēgregius|tree=1}}\n{{root|en|ine-pro|*h₂ger-}}\nFrom {{bor|en|la|ēgregius}}, from {{m|la|e-||out of}}, + {{m|la|grex||flock}}, + English adjective suffix {{m|en|-ous}}, from Latin suffix {{m|la|-osus||full of}}; reflecting the positive connotations of \"standing out from the flock\".",
      "sourceUrl": "https://en.wiktionary.org/wiki/egregious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "companion",
    "surface": "companion",
    "ipa": {
      "uk": "/kəmˈpæn.jən/",
      "us": "/kəmˈpæn.jən/"
    },
    "pos": "n",
    "rootIds": [
      "pan"
    ],
    "cefr": "B2",
    "frequencyRank": 2600,
    "difficulty": 2,
    "gloss": "同伴；伴侣",
    "decomposition": [
      {
        "form": "compan",
        "lemma": "pānis",
        "type": "root",
        "lang": "latin",
        "coreImage": "面包·食粮"
      },
      {
        "form": "ion",
        "lemma": "com-（一起）+ -io（人）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一起分享面包的人"
      }
    ],
    "morphemeGloss": "compan-(com-「一起」+ pānis「面包」的合并词干) + -ion(人)：一起分面包的人 → 同伴、伴侣",
    "mnemonic": "远行的人同坐篝火旁，把一块面包掰成两半，递面包的那个人就是 companion——“共面包者”就是同伴",
    "examples": [
      {
        "en": "My traveling companion carried the map while I watched the road signs.",
        "zh": "我的旅伴负责拿地图，我则留意路牌。"
      }
    ],
    "collocations": [
      "a traveling companion",
      "a loyal companion",
      "companions on the journey"
    ],
    "synonyms": [
      "partner",
      "mate"
    ],
    "cognates": [
      "company",
      "accompany",
      "pantry",
      "pannier"
    ],
    "irregularities": [
      "root-teaching-required：companion 是 pānis「面包」根 B2 名词入口——com-(一起) + pan-(面包) + -ion(人) 把“同伴”还原成“一起分面包的人”，学生由此抓住本根 pan = 面包，并与希腊 pan-「全」彻底分开。",
      "词源引文：cache 原文明写 compāniō 来自 com-「with」+ pānis「bread」，并记录同源 messmate 的字面义“with-bread”。",
      "同形异义边界：本根 pan 是拉丁 pānis「面包」；panic / panacea / pandemic 的 pan 是希腊 pan-「全」，不是 companion 的词根。",
      "词频注记：frequencyRank 2600 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'companion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂-}}\n{{ety|en|:inh|enm:companion<ety:der<fro:compaignon>>}}\nFrom {{inh|en|enm|companion}}, from {{der|en|fro|compaignon|t=companion}} (modern {{cog|fr|compagnon}}), from {{der|en|la-lat||compāniōn-}} (nominative singular {{m|la|compāniō}}, whence {{cog|fr|copain}}), from {{prefix|la|com|pānis|nocat=1}} (literally, [[with]] + [[bread]]), a word first attested in the Frankish ''Lex Salica'' as a {{glossary|calque}} of a {{der|en|gem}} word, probably {{der|en|frk|*galaibo}}, {{m|gmw-pro|*gahlaibō||messmate|lit=with-bread}}, from {{der|en|gem-pro|*gahlaibô}}. Compare also {{cog|goh|galeipo||messmate}} and {{cog|got|𐌲𐌰𐌷𐌻𐌰𐌹𐌱𐌰||messmate}}; and, for the semantics, compare {{cog|xcl|ընկեր||friend|lit=messmate}}. More at [[co-]], [[loaf]]. Displaced native {{noncog|ang|ġefēra|lit=fellow traveler}}. Compare {{m|en|company}} and {{m|en|mate}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/companion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "company",
    "surface": "company",
    "ipa": {
      "uk": "/ˈkʌmp(ə)ni/",
      "us": "/ˈkʌmpəni/"
    },
    "pos": "n",
    "rootIds": [
      "pan"
    ],
    "cefr": "B1",
    "frequencyRank": 420,
    "difficulty": 1,
    "gloss": "陪伴；公司",
    "decomposition": [
      {
        "form": "compani",
        "lemma": "pānis",
        "type": "root",
        "lang": "latin",
        "coreImage": "面包·食粮"
      },
      {
        "form": "y",
        "lemma": "com-（一起）+ -ia（集合名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一起围桌吃饭的一群人"
      }
    ],
    "morphemeGloss": "compani-(com-「一起」+ pānis「面包」的组合词干) + -y(-ia 集合名词尾)：一起分享面包的一群人 → 陪伴、一群人；再引申为公司",
    "mnemonic": "晚餐时有人推门进来，原本安静的房间立刻有了 company：同桌吃饭的那群人，就是“共面包的伙伴”",
    "examples": [
      {
        "en": "She enjoys the company of old friends when she is working far from home.",
        "zh": "她远离家乡工作时，喜欢老朋友的陪伴。"
      }
    ],
    "collocations": [
      "enjoy someone’s company",
      "keep company",
      "a software company"
    ],
    "synonyms": [
      "companionship",
      "firm"
    ],
    "antonyms": [
      "solitude",
      "rival"
    ],
    "cognates": [
      "companion",
      "accompany",
      "pantry",
      "pannier"
    ],
    "irregularities": [
      "root-teaching-required：company 是 pānis「面包」根 B1 名词入口——com-(一起) + pany-(面包的组合词干) + -y 把“陪伴、公司”还原成“同桌共食的一群人”，学生由此抓住 pan = 面包，而不是希腊 pan-「全」。",
      "词源引文：cache 原文明写 company 来自古法语 compaignie「companionship」，与古法语 compaignon「companion」同源，更上溯到拉丁 compāniō。",
      "同形异义边界：company 的词源链条属于 pānis「面包」；不要把它解释成“全体”，那会错接到希腊 pan-。",
      "词频注记：frequencyRank 420 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'company'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂-}}\nFrom {{inh|en|enm|companye||a team; companionship}}, from {{der|en|fro|compaignie||companionship}} (Modern French: {{m|fr|compagnie}}), possibly from {{der|en|la-lat||*compania}}, but this word is not attested. {{cog|fro|compaignie}} is equivalent to {{cog|fro|compaignon}} (Modern French: {{m|fr|compagnon}}) + {{m|fro|-ie}}. More at {{m|en|companion}}.\n\nDisplaced native {{noncog|ang|werod}}, {{m|ang|gefer}}, {{m|ang|getæl}}, and {{m|ang|hired}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/company",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "accompany",
    "surface": "accompany",
    "ipa": {
      "uk": "/əˈkʌm.pə.ni/",
      "us": "/əˈkʌmp.ni/"
    },
    "pos": "v",
    "rootIds": [
      "pan"
    ],
    "cefr": "B1",
    "frequencyRank": 1900,
    "difficulty": 1,
    "gloss": "陪同；伴随",
    "decomposition": [
      {
        "form": "accomp",
        "lemma": "pānis",
        "type": "root",
        "lang": "latin",
        "coreImage": "面包·食粮"
      },
      {
        "form": "any",
        "lemma": "ac-（向、到）+ company（伙伴）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "走到伙伴身边一起行动"
      }
    ],
    "morphemeGloss": "accomp-(ac-「向、到」+ company「伙伴」的词干) + -any(company 的动词化形式)：走向伙伴并与之同行 → 陪同、伴随",
    "mnemonic": "朋友第一次去考试，你陪她走到考场门口；ac-“走向” + company“共面包的伙伴”，就是 accompany",
    "examples": [
      {
        "en": "A nurse will accompany the patient to the examination room and explain each step.",
        "zh": "一名护士会陪同病人去检查室，并解释每一步。"
      }
    ],
    "collocations": [
      "accompany a guest",
      "be accompanied by",
      "music accompanying the dance"
    ],
    "synonyms": [
      "escort",
      "go with"
    ],
    "antonyms": [
      "abandon",
      "leave"
    ],
    "cognates": [
      "companion",
      "company",
      "pantry",
      "pannier"
    ],
    "irregularities": [
      "root-teaching-required：accompany 是 pānis「面包」根 B1 动词入口——ac-(走向) + company(伙伴，来自共面包) 把“陪同”还原成走向同伴并同行，学生由此看到面包根从名词 company 派生出动词动作。",
      "词源引文：cache 原文明写 accompany 来自古法语 acompagner「to associate with」，其 compaing / compaignon 与古法语 compagnon 同源，最终对应拉丁 compāniō。",
      "词频注记：frequencyRank 1900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'accompany'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂-}}\n{{ety|en|:inh|enm:accompanien<ety:bor<fro:acompagner<ety:af<a-><compaing><-er>>>>|tree=+}}\n* First attested in early 15th century.\nFrom {{inh|en|enm|accompanien}}, from {{der|en|fro|acompagner||to associate with}}, from {{m|fro|compaing||companion}}, nominative singular of {{m|fro|compaignon||companion}}. See [[company]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/accompany",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pantry",
    "surface": "pantry",
    "ipa": {
      "uk": "/ˈpantɹi/",
      "us": "/ˈpæntɹi/"
    },
    "pos": "n",
    "rootIds": [
      "pan"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "食品储藏室；配餐室",
    "decomposition": [
      {
        "form": "pantr",
        "lemma": "pānis",
        "type": "root",
        "lang": "latin",
        "coreImage": "面包·食粮"
      },
      {
        "form": "y",
        "lemma": "-eria（放置…的场所）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "存放面包与食品的房间"
      }
    ],
    "morphemeGloss": "pantr-(pānis「面包」的组合词干) + -y(-eria 场所名词尾)：放面包的房间 → 面包储藏室，后扩为食品储藏室",
    "mnemonic": "老式厨房旁有一间小屋，墙上挂着面包和盐，专门囤放食物——放面包的 pantry 后来也装面粉、罐头和香料",
    "examples": [
      {
        "en": "The family keeps rice, oil, and canned tomatoes on the shelves in the pantry.",
        "zh": "这家人把米、油和罐装番茄存放在食品储藏室的架子上。"
      }
    ],
    "collocations": [
      "the kitchen pantry",
      "a well-stocked pantry",
      "pantry shelves"
    ],
    "synonyms": [
      "larder",
      "food store"
    ],
    "cognates": [
      "companion",
      "company",
      "accompany",
      "pannier"
    ],
    "irregularities": [
      "root-teaching-required：pantry 是 pānis「面包」根 B2 名词入口——pantr-(面包) + -y(场所) 把“食品储藏室”还原成“放面包的房间”，学生由此看到 pan- 在英语里以“面包、食物”义进入生活词，而不是 pan-「全」。",
      "词源引文：cache 原文明写 pantry 来自古英语 panetrie、古法语 paneterie，并明确“related to Latin panis「bread」”。",
      "同形异义边界：pantry 直接连到 pānis「面包」；panacea 的 pan 是希腊“全”，两者仅拼写相近，不是同一根。",
      "词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pantry'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|panetrie}}, from {{der|en|fro|paneterie}}, related to {{der|en|la|panis||bread}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pantry",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pannier",
    "surface": "pannier",
    "ipa": {
      "uk": "/ˈpæn.ɪ.ə/",
      "us": "/ˈpæn.i.ɚ/"
    },
    "pos": "n",
    "rootIds": [
      "pan"
    ],
    "cefr": "C2",
    "frequencyRank": 85000,
    "difficulty": 3,
    "gloss": "驮篮；挂篮",
    "decomposition": [
      {
        "form": "panni",
        "lemma": "pānis",
        "type": "root",
        "lang": "latin",
        "coreImage": "面包·食粮"
      },
      {
        "form": "er",
        "lemma": "-arium（装…的器具）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "装面包的篮子"
      }
    ],
    "morphemeGloss": "panni-(pānis「面包」的组合词干) + -er(-arium 器具名词尾)：装面包的篮子 → 驮篮、挂篮",
    "mnemonic": "驴子两侧各挂一只大筐，面包、蔬菜装进去正好平衡——原本装面包的 pannier，后来装任何成对的驮货",
    "examples": [
      {
        "en": "The cyclist packed a sandwich and fruit into each pannier before starting the long ride.",
        "zh": "骑行者出发进行长途骑行前，把三明治和水果分别装进两侧挂篮。"
      }
    ],
    "collocations": [
      "a bicycle pannier",
      "a basket pannier",
      "load the panniers"
    ],
    "synonyms": [
      "saddlebag",
      "basket"
    ],
    "cognates": [
      "companion",
      "company",
      "accompany",
      "pantry"
    ],
    "irregularities": [
      "root-teaching-required：pannier 是 pānis「面包」根 C2 名词入口——panni-(面包) + -er(-arium 器具) 把“驮篮”还原成“装面包的篮子”，学生由此看到 pānis 的组合形式能进入交通工具装备词。",
      "词源引文：cache 原文明写 pannier 来自古法语 panier / paniere，再来自拉丁语 pānārium「a bread basket」，其核心是 pānis「bread」。",
      "同形异义边界：pannier 的 pan 来自拉丁面包词，不是希腊 pan-「全部」；不要写成“全篮”。",
      "词频注记：frequencyRank 85000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pannier'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂-}}\nFrom {{inh|en|enm|panere}}, {{m|enm|panȝere}}, {{m|enm|panyere}}, from {{der|en|fro|panier}}, {{m|fro|paniere}}, from {{der|en|la|pānārium|t=a bread basket}}, from {{m|la|pānis|t=bread}}. {{doublet|en|panary}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pannier",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lunar",
    "surface": "lunar",
    "ipa": {
      "uk": "/ˈluːnə/",
      "us": "/ˈlʉwnə/"
    },
    "pos": "adj",
    "rootIds": [
      "lun"
    ],
    "cefr": "B1",
    "frequencyRank": 2400,
    "difficulty": 1,
    "gloss": "月球的；月亮的",
    "decomposition": [
      {
        "form": "lun",
        "lemma": "lūna",
        "type": "root",
        "lang": "latin",
        "coreImage": "月亮·月光"
      },
      {
        "form": "ar",
        "lemma": "-aris（属于…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于月亮的"
      }
    ],
    "morphemeGloss": "lun-(lūna「月亮」) + -ar(-aris 属于…的)：属于月亮的 → 月球的、月亮的",
    "mnemonic": "天文台窗外的望远镜对准明亮的圆盘，海报写着 lunar landscape：那片环形山地貌属于月亮",
    "examples": [
      {
        "en": "The crew planned the landing during a lunar night when temperatures would be lower.",
        "zh": "乘组计划在月夜着陆，因为那时温度会更低。"
      }
    ],
    "collocations": [
      "a lunar mission",
      "the lunar surface",
      "a lunar calendar"
    ],
    "synonyms": [
      "moon-related",
      "selenic"
    ],
    "cognates": [
      "lunatic",
      "lunation",
      "lunate",
      "demilune"
    ],
    "irregularities": [
      "root-teaching-required：lunar 是 lūna「月亮」根 B1 形容词入口——lun-(月亮) + -ar(属于…) 把“月球的”还原成“属于月亮的”，学生由此抓住 lun = 月，并进入 lunatic / lunation / lunate / demilune。",
      "词源引文：cache 原文明写 lunar 来自拉丁语 lūnāris「of or pertaining to the moon」，核心是 lūna。",
      "词频注记：frequencyRank 2400 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lunar'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{multiple images\n|direction = vertical\n|image1 = FullMoon2010.jpg\n|caption1 = The [[full moon]] seen from [[Earth]] on 22 October 2010\n|image2 = A Man on the Moon, AS11-40-5903 (21039130393).jpg\n|caption2 = {{w|Buzz Aldrin}} photographed on the lunar surface ''(adjective sense 1)'' by {{w|Neil Armstrong}}, who is [[reflect]]ed in Aldrin’s [[visor]]. The two [[astronaut]]s, together with fellow [[crewmember]] [[w:Michael Collins (astronaut)|Michael Collins]], were part of the {{w|Apollo 11}} [[spaceflight]] that [[land#Verb|landed]] [[human being]]s on the [[Moon]] for the first time on 20 July 1969.\n}}\n\n{{root|en|ine-pro|*lewk-}}\nFrom {{inh|en|enm|lunar||shaped like the crescent moon}},<ref>{{R:MED Online|entry=lūnār|pos=adj|id=MED26336|date=14 July 2019}}</ref> from {{der|en|la|lūnāris||of or pertaining to the moon, lunar}} (possibly through {{der|en|frm|lunaire}} (modern {{cog|fr|lunaire||lunar}}), from {{m|la|lūna||the Moon; crescent shape}} (ultimately from {{der|en|ine-pro|*lewk-||bright; to shine}}) + {{m|la|-is|pos=''suffix forming {{glossary|adjective}}s''}}.<ref>{{R:OED Online|pos=adj.'' and ''n|id=111166|date=1903|nodot=yes}}; {{R:Lexico|pos=adj}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/lunar",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lunatic",
    "surface": "lunatic",
    "ipa": {
      "uk": "/ˈluːnətɪk/",
      "us": "/luːˈnætɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "lun"
    ],
    "cefr": "B1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "疯狂的；精神失常的",
    "decomposition": [
      {
        "form": "lunatic",
        "lemma": "lūna",
        "type": "root",
        "lang": "latin",
        "coreImage": "月亮·月光"
      },
      {
        "form": "",
        "lemma": "-icus（…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "受月亮变化影响而失常的"
      }
    ],
    "morphemeGloss": "lunatic-(lūna「月亮」的组合词干) + -icus(…的)：像被月亮影响而发疯的 → 疯狂的、精神失常的",
    "mnemonic": "古人以为圆月会让某些人行为失控，于是把“月光发疯”写进词里——lunatic 背后就是 lūna 月亮",
    "examples": [
      {
        "en": "It would be lunatic to cycle without lights on a road with no shoulder.",
        "zh": "在没有路肩的道路上不装车灯骑车，简直是疯狂的。"
      }
    ],
    "collocations": [
      "a lunatic asylum",
      "lunatic behavior",
      "a lunatic plan"
    ],
    "synonyms": [
      "insane",
      "wildly foolish"
    ],
    "antonyms": [
      "sensible",
      "rational"
    ],
    "cognates": [
      "lunar",
      "lunation",
      "lunate",
      "demilune"
    ],
    "irregularities": [
      "root-teaching-required：lunatic 是 lūna「月亮」根 B1 形容词入口——lun-(月亮) + -atic(…的) 把“疯狂的”还原成古老迷信中的“月圆致疯”，学生由此记住 lun = 月，并理解词义为何脱离字面月光。",
      "词源引文：cache 原文明写 lunaticus 来自拉丁语 luna「moon」，连接来自“月相变化引起间歇性精神失常”的旧信念。",
      "语用提醒：现代英语中 lunatic 可作形容词“疯狂的”，但用于真实精神疾病患者时带有冒犯性，教学语境应优先讲构词与历史，不作医学诊断称呼。",
      "词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lunatic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*lewk-}}\nFrom {{inh|en|enm|lunatik}}, from {{der|en|fro|lunatique}}, from {{der|en|la-lat|lunaticus|t=moonstruck}}, derived from {{der|en|la|luna|t=moon}}, the connection stemming from the belief that changes of the moon caused intermittent insanity.",
      "sourceUrl": "https://en.wiktionary.org/wiki/lunatic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lunation",
    "surface": "lunation",
    "ipa": {
      "uk": "/luːˈneɪʃən/",
      "us": "/luːˈneɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "lun"
    ],
    "cefr": "C1",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "朔望月；太阴月",
    "decomposition": [
      {
        "form": "lunation",
        "lemma": "lūna",
        "type": "root",
        "lang": "latin",
        "coreImage": "月亮·月光"
      },
      {
        "form": "",
        "lemma": "-tio（过程、周期名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "月亮完成一次盈亏的周期"
      }
    ],
    "morphemeGloss": "lunation-(lūna「月亮」的组合词干) + -tion(周期过程名词尾)：月亮完成一次月相循环的时期 → 朔望月、太阴月",
    "mnemonic": "日历上从新月走到下一个新月，月亮完成一轮盈亏，这一完整周期就是 lunation",
    "examples": [
      {
        "en": "The full moon occurs near the end of each lunation, when Earth lies between Sun and Moon.",
        "zh": "满月发生在每个朔望月接近结束时，此时地球位于太阳与月亮之间。"
      }
    ],
    "collocations": [
      "a lunar lunation",
      "the length of a lunation",
      "begin a lunation"
    ],
    "synonyms": [
      "lunar month",
      "synodic month"
    ],
    "cognates": [
      "lunar",
      "lunatic",
      "lunate",
      "demilune"
    ],
    "irregularities": [
      "root-teaching-required：lunation 是 lūna「月亮」根 C1 名词入口——lun-(月亮) + -ation(周期) 把“朔望月”还原成月亮完成一次月相循环的时间，学生由此看到 lun- 能构成天文学周期词。",
      "词源引文：cache 原文给出 lunation 借自中世纪拉丁语 lūnātiō，其词干连接 lūna。",
      "术语边界：lunation 通常指从一次新月到下一次新月的朔望月；不要把它与固定的恒星月混为一谈。",
      "词频注记：frequencyRank 90000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lunation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la-med:lūnātiō|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/lunation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lunate",
    "surface": "lunate",
    "ipa": {
      "uk": "/ˈluːneɪt/",
      "us": "/ˈluːneɪt/"
    },
    "pos": "adj",
    "rootIds": [
      "lun"
    ],
    "cefr": "C1",
    "frequencyRank": 68000,
    "difficulty": 3,
    "gloss": "新月形的；月牙形的",
    "decomposition": [
      {
        "form": "lunat",
        "lemma": "lūnātus",
        "type": "root",
        "lang": "latin",
        "coreImage": "月亮·月光"
      },
      {
        "form": "e",
        "lemma": "-（形容词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "边缘弯成月牙形状"
      }
    ],
    "morphemeGloss": "lunat-(lūna「月亮」→ lūnātus「新月形的」) + -e(形容词词尾)：像月牙一样弯曲的 → 新月形的",
    "mnemonic": "剪刀剪出的弧线只留细弯一弯，像农历月初的月牙——这种形状就叫 lunate",
    "examples": [
      {
        "en": "The designer used a lunate curve for the roof so it would echo the crescent above the harbor.",
        "zh": "设计师为屋顶采用新月形曲线，使其与港口上方的弯月相呼应。"
      }
    ],
    "collocations": [
      "a lunate shape",
      "lunate curves",
      "a lunate blade"
    ],
    "synonyms": [
      "crescent-shaped",
      "moon-shaped"
    ],
    "cognates": [
      "lunar",
      "lunatic",
      "lunation",
      "demilune"
    ],
    "irregularities": [
      "root-teaching-required：lunate 是 lūna「月亮」根 C1 形容词入口——lunat-(新月形的分词形容词) + -e 把“月牙形的”还原成“像月亮弯曲部分”，学生由此看到 lun- 从天体进入几何形状描述。",
      "词源引文：cache 原文明写 lunate 借自拉丁语 lūnātus「crescent-shaped」，来自 lūna「moon」，-ate 在此为形容词尾。",
      "词频注记：frequencyRank 68000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lunate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etydate|1777}}; {{bor+|en|la|lūnātus||crescent-shaped|nocap=1}}, from {{m|la|lūna||moon}}, see {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/lunate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "demilune",
    "surface": "demilune",
    "ipa": {
      "uk": "/ˈdɛmɪluːn/",
      "us": "/ˈdɛmɪluːn/"
    },
    "pos": "n",
    "rootIds": [
      "lun"
    ],
    "cefr": "C2",
    "frequencyRank": 98000,
    "difficulty": 3,
    "gloss": "半月；半月形物",
    "decomposition": [
      {
        "form": "lun",
        "lemma": "lūna",
        "type": "root",
        "lang": "latin",
        "coreImage": "月亮·月光"
      },
      {
        "form": "demi",
        "lemma": "demi-（半）",
        "type": "prefix",
        "lang": "french",
        "coreImage": "只有月亮的一半"
      }
    ],
    "morphemeGloss": "demi-(古法语 demi「半」) + lun-(lūna「月亮」)：半个圆月 → 半月、半月形物",
    "mnemonic": "防御工事从空中看像半轮月亮伸出城墙，另有一半仿佛藏进城里——demi 半 + lune 月，就是 demilune",
    "examples": [
      {
        "en": "From the castle wall, the bastion formed a sharp demilune against the river plain.",
        "zh": "从城堡墙上望去，这座棱堡在河原上呈现出清晰的半月形。"
      }
    ],
    "collocations": [
      "a stone demilune",
      "a demilune bastion",
      "a demilune table"
    ],
    "synonyms": [
      "crescent",
      "half-moon"
    ],
    "cognates": [
      "lunar",
      "lunatic",
      "lunation",
      "lunate"
    ],
    "irregularities": [
      "root-teaching-required：demilune 是 lūna「月亮」根 C2 名词入口——demi-(半) + lun-(月) 把“半月”还原成“半轮月亮”，学生由此看到 lun- 在法语复合词中仍保留“月亮”义。",
      "词源引文：cache 原文明写 demilune 借自法语 demi-lune；demi 为“半”，lune 为“月亮”，后者对应拉丁 lūna。",
      "术语边界：demilune 可指半月形桌、装饰物或向外突出的半月堡，共同点是“半轮月亮”的形状；semilunar 已因证据缺失弃用，不回填为本组词。",
      "词频注记：frequencyRank 98000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'demilune'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|fr|demi-lune}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/demilune",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "magnet",
    "surface": "magnet",
    "ipa": {
      "uk": "/ˈmæɡ.nɪt/",
      "us": "/ˈmæɡ.nɪt/"
    },
    "pos": "n",
    "rootIds": [
      "magnet"
    ],
    "cefr": "B1",
    "frequencyRank": 2800,
    "difficulty": 1,
    "gloss": "磁铁；磁体",
    "decomposition": [
      {
        "form": "magnet",
        "lemma": "μάγνης",
        "type": "root",
        "lang": "greek",
        "coreImage": "磁石·吸引"
      },
      {
        "form": "",
        "lemma": "-（名词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能吸住铁片的石头或器具"
      }
    ],
    "morphemeGloss": "magnet-(μάγνης「Magnesia 产的磁石」)：能吸引铁的矿物或器具 → 磁铁、磁体",
    "mnemonic": "在地摊上拿起一块黑色石头，回形针立刻跳到石面——这块“Magnesia 石”就是 magnet",
    "examples": [
      {
        "en": "A small magnet on the fridge held the shopping list in place.",
        "zh": "冰箱上的一块小磁铁把购物清单固定住了。"
      }
    ],
    "collocations": [
      "a bar magnet",
      "a fridge magnet",
      "attract with a magnet"
    ],
    "synonyms": [
      "lodestone",
      "magnetic stone"
    ],
    "cognates": [
      "magnetic",
      "magnetism",
      "magnetite",
      "magnetize"
    ],
    "irregularities": [
      "root-teaching-required：magnet 是 μάγνης「磁石」根 B1 名词入口——magnet- 直接来自 Magnesia 产的磁石名，学生由此记住 magnet = 磁铁，并把 magnetic / magnetism / magnetite / magnetize 串成一个家族。",
      "词源引文：cache 原文明写 magnet 来自希腊语 μάγνης「Magnesian stone」，以吕底亚城市 Magnesia ad Sipylum 或希腊地区 Magnesia 命名。",
      "同形异义边界：magnet 的 -agn- 不是表示“伟大”的 magn-；其词源是 Magnesia 地名与磁石。",
      "词频注记：frequencyRank 2800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:magnete|tree=1}}\nFrom {{inh|en|enm|magnete}}, via {{der|en|fro|magnete}}, {{der|en|la|magnēs|t=[[lodestone]]}}, from {{der|en|grc|μάγνης|t=[[Magnesian]] [stone]}}, either after the [[Lydia]]n city [[Magnesia ad Sipylum]] (modern-day [[Manisa]], [[Turkey]]), or after the Greek region of {{m|grc|Μαγνησία}} (whence came the colonists who founded the city in Lydia). Related to {{m|en|manganese}}, {{m|en|magnesia}} and {{m|en|magnesium}}.\n\n[[File:Ceramic magnets.jpg|thumb|A stack of ferrite '''magnets''']]",
      "sourceUrl": "https://en.wiktionary.org/wiki/magnet",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "magnetic",
    "surface": "magnetic",
    "ipa": {
      "uk": "/mæɡˈnɛtɪk/",
      "us": "/mæɡˈnɛtɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "magnet"
    ],
    "cefr": "B2",
    "frequencyRank": 4200,
    "difficulty": 2,
    "gloss": "有磁性的；有吸引力的",
    "decomposition": [
      {
        "form": "magnetic",
        "lemma": "μάγνης",
        "type": "root",
        "lang": "greek",
        "coreImage": "磁石·吸引"
      },
      {
        "form": "",
        "lemma": "-ic（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有磁体性质的"
      }
    ],
    "morphemeGloss": "magnetic-(μάγνης「磁石」的组合词干) + -ic(与…有关的)：与磁铁性质有关的 → 有磁性的；引申为有强烈吸引力的",
    "mnemonic": "指南针的磁针永远转身指向北方，因为它具有 magnetic 性质；舞台上 magnetic 的人也能把所有目光吸过去",
    "examples": [
      {
        "en": "The magnetic strip on the door lock released when the correct card approached.",
        "zh": "当正确的卡片靠近时，门锁上的磁条便松开了。"
      }
    ],
    "collocations": [
      "a magnetic field",
      "magnetic north",
      "a magnetic personality"
    ],
    "synonyms": [
      "attractive",
      "lodestone-like"
    ],
    "antonyms": [
      "nonmagnetic",
      "repellent"
    ],
    "cognates": [
      "magnet",
      "magnetism",
      "magnetite",
      "magnetize"
    ],
    "irregularities": [
      "root-teaching-required：magnetic 是 μάγνης「磁石」根 B2 形容词入口——magnet-(磁石) + -ic(与…有关的) 把“有磁性的”还原成“具有磁体性质的”，学生由此把名词 magnet 与形容词 magnetic 直接连起来。",
      "词源引文：cache 原文以附加构词记录 magnetic = magnet + -ic；magnet 本身来自希腊 μάγνης。",
      "词频注记：frequencyRank 4200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnetic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|magnet|-ic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/magnetic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "magnetism",
    "surface": "magnetism",
    "ipa": {
      "uk": "/ˈmæɡ.nəˌtɪz.əm/",
      "us": "/ˈmæɡ.nəˌtɪz.əm/"
    },
    "pos": "n",
    "rootIds": [
      "magnet"
    ],
    "cefr": "B2",
    "frequencyRank": 9500,
    "difficulty": 2,
    "gloss": "磁性；磁学",
    "decomposition": [
      {
        "form": "magnetism",
        "lemma": "μάγνης",
        "type": "root",
        "lang": "greek",
        "coreImage": "磁石·吸引"
      },
      {
        "form": "",
        "lemma": "-ism（现象、学科名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "物体吸引铁或彼此吸引的现象"
      }
    ],
    "morphemeGloss": "magnetism-(magnet「磁石」) + -ism(现象、学科)：磁体产生吸引的现象与研究 → 磁性；引申为个人吸引力",
    "mnemonic": "铁屑在磁铁周围排成弯曲的线，像看不见的力场显形——这种现象叫 magnetism",
    "examples": [
      {
        "en": "The lesson explained how Earth’s magnetism keeps the compass needle pointing north.",
        "zh": "这堂课解释了地球磁性如何让指南针的指针始终指向北方。"
      }
    ],
    "collocations": [
      "Earth’s magnetism",
      "study magnetism",
      "residual magnetism"
    ],
    "synonyms": [
      "magnetic force",
      "magnetic quality"
    ],
    "cognates": [
      "magnet",
      "magnetic",
      "magnetite",
      "magnetize"
    ],
    "irregularities": [
      "root-teaching-required：magnetism 是 μάγνης「磁石」根 B2 名词入口——magnet-(磁石) + -ism(现象、学科) 把“磁性”还原成磁体吸引铁的现象，学生由此看到 magnet- 从实体名词进入物理现象名词。",
      "词源引文：cache 原文以附加构词记录 magnetism = magnet + -ism；magnet 来自希腊 μάγνης。",
      "术语边界：magnetism 可指磁性现象，也可指磁学；个人“魅力”是它的比喻义，不要把所有 attraction 都直接叫 magnetism。",
      "词频注记：frequencyRank 9500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnetism'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|magnet|-ism|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/magnetism",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "magnetite",
    "surface": "magnetite",
    "ipa": {
      "uk": "/ˈmaɡ.nə.taɪt/",
      "us": "/ˈmaɡ.nə.taɪt/"
    },
    "pos": "n",
    "rootIds": [
      "magnet"
    ],
    "cefr": "C1",
    "frequencyRank": 48000,
    "difficulty": 3,
    "gloss": "磁铁矿",
    "decomposition": [
      {
        "form": "magnetit",
        "lemma": "μάγνης",
        "type": "root",
        "lang": "greek",
        "coreImage": "磁石·吸引"
      },
      {
        "form": "e",
        "lemma": "-ite（矿物名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "天然具磁性的铁矿石"
      }
    ],
    "morphemeGloss": "magnetit-(magnet「磁铁」的组合词干) + -ite(矿物名词尾)：天然磁性铁矿 → 磁铁矿",
    "mnemonic": "地质包里一块沉甸甸的黑色晶体能吸起小铁钉，标本标签写着 magnetite——磁性的石头“-ite”",
    "examples": [
      {
        "en": "The museum specimen of magnetite still attracted a steel needle after centuries in storage.",
        "zh": "博物馆里的磁铁矿标本存放数百年后，仍能吸起钢针。"
      }
    ],
    "collocations": [
      "a magnetite crystal",
      "rich in magnetite",
      "the mineral magnetite"
    ],
    "synonyms": [
      "lodestone ore",
      "magnetic iron ore"
    ],
    "cognates": [
      "magnet",
      "magnetic",
      "magnetism",
      "magnetize"
    ],
    "irregularities": [
      "root-teaching-required：magnetite 是 μάγνης「磁石」根 C1 名词入口——magnet-(磁铁) + -ite(矿物) 把“磁铁矿”还原成天然含磁性的矿石，学生由此看到 magnet- 进入矿物命名，而不是只停留在人工磁铁。",
      "词源引文：cache 原文以附加构词记录 magnetite = magnet + -ite，并注明参照德语 Magnetit。",
      "术语边界：magnetite 是一种具体矿物；magnet 是人工磁铁或一般磁体，两者不能互换。",
      "词频注记：frequencyRank 48000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnetite'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|magnet|-ite}}\nFrom {{af|en|magnet|-ite}}, after {{uder|en|de|Magnetit}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/magnetite",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "magnetize",
    "surface": "magnetize",
    "ipa": {
      "uk": "/ˈmæɡ.nɪ.taɪz/",
      "us": "/ˈmæɡ.nə.taɪz/"
    },
    "pos": "v",
    "rootIds": [
      "magnet"
    ],
    "cefr": "C1",
    "frequencyRank": 42000,
    "difficulty": 3,
    "gloss": "使磁化；吸引",
    "decomposition": [
      {
        "form": "magnetiz",
        "lemma": "μάγνης",
        "type": "root",
        "lang": "greek",
        "coreImage": "磁石·吸引"
      },
      {
        "form": "e",
        "lemma": "-ize（使…化）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "让物体获得磁性或吸引力"
      }
    ],
    "morphemeGloss": "magnetiz-(magnet「磁铁」的组合词干) + -ize(使…化)：使某物获得磁性 → 使磁化；比喻义为强烈吸引",
    "mnemonic": "用磁铁沿同一方向反复摩擦钢针，钢针便能吸起回形针——把普通钢针“变磁铁”的动作是 magnetize",
    "examples": [
      {
        "en": "The workshop magnetized each screwdriver tip so it could hold screws while the technician worked overhead.",
        "zh": "车间把每把螺丝刀的刀头磁化，使技术人员在头顶作业时能吸住螺丝。"
      }
    ],
    "collocations": [
      "magnetize a needle",
      "magnetize the steel",
      "magnetize an audience"
    ],
    "synonyms": [
      "make magnetic",
      "attract powerfully"
    ],
    "cognates": [
      "magnet",
      "magnetic",
      "magnetism",
      "magnetite"
    ],
    "irregularities": [
      "root-teaching-required：magnetize 是 μάγνης「磁石」根 C1 动词入口——magnet-(磁铁) + -ize(使…化) 把“磁化”还原成使物体变成具有磁性的状态，学生由此把磁铁名词与“使动”动词连接起来。",
      "词源引文：cache 原文以附加构词记录 magnetize = magnet + -ize；magnet 来自希腊 μάγνης。",
      "术语边界：magnetize 强调“使获得磁性”的过程；electromagnet 是已弃证据词，不回填，也不作为本根 cognate。",
      "词频注记：frequencyRank 42000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnetize'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|magnet|-ize|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/magnetize",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-anthology",
    "type": "meaning-mcq",
    "wordIds": [
      "anthology"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anthology",
    "options": [
      "花药",
      "花青素",
      "诗文选集；选集",
      "菊花"
    ],
    "optionWordIds": [
      "anther",
      "anthocyanin",
      "anthology",
      "chrysanthemum"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-anthology",
    "type": "spell",
    "wordIds": [
      "anthology"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "诗文选集；选集",
    "rootHint": "anth = 花朵·绽放",
    "accepted": [
      "anthology"
    ]
  },
  {
    "id": "cloze-anth-anthology",
    "type": "cloze",
    "wordIds": [
      "anthology"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The editor selected thirty short stories for the new winter ______.",
    "requiredPos": "n",
    "correctWordId": "anthology",
    "options": [
      "local",
      "anthology",
      "capitulate",
      "record"
    ]
  },
  {
    "id": "mcq-anther",
    "type": "meaning-mcq",
    "wordIds": [
      "anther"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anther",
    "options": [
      "开花；开花期",
      "花青素",
      "花药",
      "菊花"
    ],
    "optionWordIds": [
      "anthesis",
      "anthocyanin",
      "anther",
      "chrysanthemum"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-anther",
    "type": "spell",
    "wordIds": [
      "anther"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "花药",
    "rootHint": "anth = 花朵·绽放",
    "accepted": [
      "anther"
    ]
  },
  {
    "id": "cloze-anth-anther",
    "type": "cloze",
    "wordIds": [
      "anther"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Under the lens, the yellow dust on the ______ could be counted one grain at a time.",
    "requiredPos": "n",
    "correctWordId": "anther",
    "options": [
      "anther",
      "colonize",
      "migrate",
      "advocate"
    ]
  },
  {
    "id": "mcq-anthesis",
    "type": "meaning-mcq",
    "wordIds": [
      "anthesis"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anthesis",
    "options": [
      "花青素",
      "诗文选集；选集",
      "花药",
      "开花；开花期"
    ],
    "optionWordIds": [
      "anthocyanin",
      "anthology",
      "anther",
      "anthesis"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-anthesis",
    "type": "spell",
    "wordIds": [
      "anthesis"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "开花；开花期",
    "rootHint": "anth = 花朵·绽放",
    "accepted": [
      "anthesis"
    ]
  },
  {
    "id": "cloze-anth-anthesis",
    "type": "cloze",
    "wordIds": [
      "anthesis"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After weeks of buds, the field finally entered ______ and the rows turned white with blooms.",
    "requiredPos": "n",
    "correctWordId": "anthesis",
    "options": [
      "anthesis",
      "translucent",
      "distinguish",
      "invidious"
    ]
  },
  {
    "id": "mcq-chrysanthemum",
    "type": "meaning-mcq",
    "wordIds": [
      "chrysanthemum"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "chrysanthemum",
    "options": [
      "开花；开花期",
      "菊花",
      "诗文选集；选集",
      "花药"
    ],
    "optionWordIds": [
      "anthesis",
      "chrysanthemum",
      "anthology",
      "anther"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-chrysanthemum",
    "type": "spell",
    "wordIds": [
      "chrysanthemum"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "菊花",
    "rootHint": "anth = 花朵·绽放",
    "accepted": [
      "chrysanthemum"
    ]
  },
  {
    "id": "cloze-anth-chrysanthemum",
    "type": "cloze",
    "wordIds": [
      "chrysanthemum"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The florist sold a potted ______ for the entrance of the family memorial.",
    "requiredPos": "n",
    "correctWordId": "chrysanthemum",
    "options": [
      "inundate",
      "chrysanthemum",
      "stable",
      "deplane"
    ]
  },
  {
    "id": "mcq-anthocyanin",
    "type": "meaning-mcq",
    "wordIds": [
      "anthocyanin"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anthocyanin",
    "options": [
      "菊花",
      "诗文选集；选集",
      "开花；开花期",
      "花青素"
    ],
    "optionWordIds": [
      "chrysanthemum",
      "anthology",
      "anthesis",
      "anthocyanin"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-anthocyanin",
    "type": "spell",
    "wordIds": [
      "anthocyanin"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "花青素",
    "rootHint": "anth = 花朵·绽放",
    "accepted": [
      "anthocyanin"
    ]
  },
  {
    "id": "cloze-anth-anthocyanin",
    "type": "cloze",
    "wordIds": [
      "anthocyanin"
    ],
    "rootIds": [
      "anth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Cold nights increased the red ______ in the leaves before they fell.",
    "requiredPos": "n",
    "correctWordId": "anthocyanin",
    "options": [
      "primitive",
      "cohere",
      "anthocyanin",
      "verbal"
    ]
  },
  {
    "id": "mm-anth",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "anth"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anth' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anth",
    "options": [
      "肉身·血肉",
      "牙齿·齿列",
      "花朵·绽放",
      "词语"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-gregarious",
    "type": "meaning-mcq",
    "wordIds": [
      "gregarious"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gregarious",
    "options": [
      "聚集；集合",
      "爱社交的；群居的",
      "极其恶劣的；昭著的",
      "聚集；合计"
    ],
    "optionWordIds": [
      "congregate",
      "gregarious",
      "egregious",
      "aggregate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-gregarious",
    "type": "spell",
    "wordIds": [
      "gregarious"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "爱社交的；群居的",
    "rootHint": "greg = 畜群·聚集",
    "accepted": [
      "gregarious"
    ]
  },
  {
    "id": "cloze-greg-gregarious",
    "type": "cloze",
    "wordIds": [
      "gregarious"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "At the reunion, my ______ aunt moved from table to table greeting everyone.",
    "requiredPos": "adj",
    "correctWordId": "gregarious",
    "options": [
      "segregate",
      "aggregate",
      "congregate",
      "gregarious"
    ]
  },
  {
    "id": "mcq-aggregate",
    "type": "meaning-mcq",
    "wordIds": [
      "aggregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "aggregate",
    "options": [
      "极其恶劣的；昭著的",
      "聚集；集合",
      "聚集；合计",
      "爱社交的；群居的"
    ],
    "optionWordIds": [
      "egregious",
      "congregate",
      "aggregate",
      "gregarious"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-aggregate",
    "type": "spell",
    "wordIds": [
      "aggregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "聚集；合计",
    "rootHint": "greg = 畜群·聚集",
    "accepted": [
      "aggregate"
    ]
  },
  {
    "id": "cloze-greg-aggregate",
    "type": "cloze",
    "wordIds": [
      "aggregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The accountant asked us to ______ the receipts from all three stores before closing the books.",
    "requiredPos": "v",
    "correctWordId": "aggregate",
    "options": [
      "egregious",
      "gregarious",
      "spermatic",
      "aggregate"
    ]
  },
  {
    "id": "mcq-congregate",
    "type": "meaning-mcq",
    "wordIds": [
      "congregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "congregate",
    "options": [
      "聚集；集合",
      "隔离；分开",
      "极其恶劣的；昭著的",
      "爱社交的；群居的"
    ],
    "optionWordIds": [
      "congregate",
      "segregate",
      "egregious",
      "gregarious"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-congregate",
    "type": "spell",
    "wordIds": [
      "congregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "聚集；集合",
    "rootHint": "greg = 畜群·聚集",
    "accepted": [
      "congregate"
    ]
  },
  {
    "id": "cloze-greg-congregate",
    "type": "cloze",
    "wordIds": [
      "congregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the rain began, the tourists ______ under the covered entrance of the museum.",
    "requiredPos": "v",
    "correctWordId": "congregate",
    "options": [
      "diameter",
      "congregate",
      "gregarious",
      "egregious"
    ]
  },
  {
    "id": "mcq-segregate",
    "type": "meaning-mcq",
    "wordIds": [
      "segregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "segregate",
    "options": [
      "聚集；集合",
      "极其恶劣的；昭著的",
      "隔离；分开",
      "聚集；合计"
    ],
    "optionWordIds": [
      "congregate",
      "egregious",
      "segregate",
      "aggregate"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-segregate",
    "type": "spell",
    "wordIds": [
      "segregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "隔离；分开",
    "rootHint": "greg = 畜群·聚集",
    "accepted": [
      "segregate"
    ]
  },
  {
    "id": "cloze-greg-segregate",
    "type": "cloze",
    "wordIds": [
      "segregate"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The laboratory must ______ glass bottles from ordinary recycling to prevent contamination.",
    "requiredPos": "v",
    "correctWordId": "segregate",
    "options": [
      "segregate",
      "gregarious",
      "cytokine",
      "egregious"
    ]
  },
  {
    "id": "mcq-egregious",
    "type": "meaning-mcq",
    "wordIds": [
      "egregious"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "egregious",
    "options": [
      "聚集；集合",
      "隔离；分开",
      "爱社交的；群居的",
      "极其恶劣的；昭著的"
    ],
    "optionWordIds": [
      "congregate",
      "segregate",
      "gregarious",
      "egregious"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-egregious",
    "type": "spell",
    "wordIds": [
      "egregious"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "极其恶劣的；昭著的",
    "rootHint": "greg = 畜群·聚集",
    "accepted": [
      "egregious"
    ]
  },
  {
    "id": "cloze-greg-egregious",
    "type": "cloze",
    "wordIds": [
      "egregious"
    ],
    "rootIds": [
      "greg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Leaving patient names on a public screen was an ______ breach of privacy.",
    "requiredPos": "adj",
    "correctWordId": "egregious",
    "options": [
      "segregate",
      "congregate",
      "aggregate",
      "egregious"
    ]
  },
  {
    "id": "mm-greg",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "greg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'greg' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "greg",
    "options": [
      "推动",
      "畜群·聚集",
      "展示·警示",
      "变化·多样"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-companion",
    "type": "meaning-mcq",
    "wordIds": [
      "companion"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "companion",
    "options": [
      "驮篮；挂篮",
      "食品储藏室；配餐室",
      "同伴；伴侣",
      "陪伴；公司"
    ],
    "optionWordIds": [
      "pannier",
      "pantry",
      "companion",
      "company"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-companion",
    "type": "spell",
    "wordIds": [
      "companion"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "同伴；伴侣",
    "rootHint": "pan = 面包·食粮",
    "accepted": [
      "companion"
    ]
  },
  {
    "id": "cloze-pan-companion",
    "type": "cloze",
    "wordIds": [
      "companion"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "On the quiet night hike, the dog became my only ______ through the woods.",
    "requiredPos": "n",
    "correctWordId": "companion",
    "options": [
      "supernumerary",
      "contradict",
      "accompany",
      "companion"
    ]
  },
  {
    "id": "mcq-company",
    "type": "meaning-mcq",
    "wordIds": [
      "company"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "company",
    "options": [
      "驮篮；挂篮",
      "食品储藏室；配餐室",
      "陪伴；公司",
      "同伴；伴侣"
    ],
    "optionWordIds": [
      "pannier",
      "pantry",
      "company",
      "companion"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-company",
    "type": "spell",
    "wordIds": [
      "company"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "陪伴；公司",
    "rootHint": "pan = 面包·食粮",
    "accepted": [
      "company"
    ]
  },
  {
    "id": "cloze-pan-company",
    "type": "cloze",
    "wordIds": [
      "company"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her cheerful ______ made the long train ride feel much shorter.",
    "requiredPos": "n",
    "correctWordId": "company",
    "options": [
      "company",
      "accompany",
      "construct",
      "ballistic"
    ]
  },
  {
    "id": "mcq-accompany",
    "type": "meaning-mcq",
    "wordIds": [
      "accompany"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "accompany",
    "options": [
      "陪伴；公司",
      "驮篮；挂篮",
      "陪同；伴随",
      "食品储藏室；配餐室"
    ],
    "optionWordIds": [
      "company",
      "pannier",
      "accompany",
      "pantry"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-accompany",
    "type": "spell",
    "wordIds": [
      "accompany"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "陪同；伴随",
    "rootHint": "pan = 面包·食粮",
    "accepted": [
      "accompany"
    ]
  },
  {
    "id": "cloze-pan-accompany",
    "type": "cloze",
    "wordIds": [
      "accompany"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A local guide will ______ the group through the old market district.",
    "requiredPos": "v",
    "correctWordId": "accompany",
    "options": [
      "company",
      "companion",
      "pannier",
      "accompany"
    ]
  },
  {
    "id": "mcq-pantry",
    "type": "meaning-mcq",
    "wordIds": [
      "pantry"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pantry",
    "options": [
      "食品储藏室；配餐室",
      "陪伴；公司",
      "驮篮；挂篮",
      "陪同；伴随"
    ],
    "optionWordIds": [
      "pantry",
      "company",
      "pannier",
      "accompany"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-pantry",
    "type": "spell",
    "wordIds": [
      "pantry"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "食品储藏室；配餐室",
    "rootHint": "pan = 面包·食粮",
    "accepted": [
      "pantry"
    ]
  },
  {
    "id": "cloze-pan-pantry",
    "type": "cloze",
    "wordIds": [
      "pantry"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The cook stored flour, dried beans, and spices in the large ______ beside the kitchen.",
    "requiredPos": "n",
    "correctWordId": "pantry",
    "options": [
      "accompany",
      "pantry",
      "pellucid",
      "pangrammatic"
    ]
  },
  {
    "id": "mcq-pannier",
    "type": "meaning-mcq",
    "wordIds": [
      "pannier"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pannier",
    "options": [
      "同伴；伴侣",
      "陪伴；公司",
      "驮篮；挂篮",
      "食品储藏室；配餐室"
    ],
    "optionWordIds": [
      "companion",
      "company",
      "pannier",
      "pantry"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-pannier",
    "type": "spell",
    "wordIds": [
      "pannier"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "驮篮；挂篮",
    "rootHint": "pan = 面包·食粮",
    "accepted": [
      "pannier"
    ]
  },
  {
    "id": "cloze-pan-pannier",
    "type": "cloze",
    "wordIds": [
      "pannier"
    ],
    "rootIds": [
      "pan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The courier strapped both ______ to the bicycle and loaded them with parcels.",
    "requiredPos": "n",
    "correctWordId": "pannier",
    "options": [
      "accompany",
      "pannier",
      "neural",
      "digest"
    ]
  },
  {
    "id": "mm-pan",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "pan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pan' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pan",
    "options": [
      "面包·食粮",
      "迁徙·漂泊",
      "切割·切分",
      "法律·规则"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-lunar",
    "type": "meaning-mcq",
    "wordIds": [
      "lunar"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lunar",
    "options": [
      "疯狂的；精神失常的",
      "月球的；月亮的",
      "半月；半月形物",
      "朔望月；太阴月"
    ],
    "optionWordIds": [
      "lunatic",
      "lunar",
      "demilune",
      "lunation"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-lunar",
    "type": "spell",
    "wordIds": [
      "lunar"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "月球的；月亮的",
    "rootHint": "lun = 月亮·月光",
    "accepted": [
      "lunar"
    ]
  },
  {
    "id": "cloze-lun-lunar",
    "type": "cloze",
    "wordIds": [
      "lunar"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The spacecraft sent back photographs of a dusty ______ plain covered with small craters.",
    "requiredPos": "adj",
    "correctWordId": "lunar",
    "options": [
      "kaleidoscope",
      "demilune",
      "lunar",
      "lunation"
    ]
  },
  {
    "id": "mcq-lunatic",
    "type": "meaning-mcq",
    "wordIds": [
      "lunatic"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lunatic",
    "options": [
      "朔望月；太阴月",
      "疯狂的；精神失常的",
      "新月形的；月牙形的",
      "半月；半月形物"
    ],
    "optionWordIds": [
      "lunation",
      "lunatic",
      "lunate",
      "demilune"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-lunatic",
    "type": "spell",
    "wordIds": [
      "lunatic"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "疯狂的；精神失常的",
    "rootHint": "lun = 月亮·月光",
    "accepted": [
      "lunatic"
    ]
  },
  {
    "id": "cloze-lun-lunatic",
    "type": "cloze",
    "wordIds": [
      "lunatic"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Trying to swim across the flooded river without a rope was ______ behavior.",
    "requiredPos": "adj",
    "correctWordId": "lunatic",
    "options": [
      "lunation",
      "emancipate",
      "lunatic",
      "demilune"
    ]
  },
  {
    "id": "mcq-lunation",
    "type": "meaning-mcq",
    "wordIds": [
      "lunation"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lunation",
    "options": [
      "半月；半月形物",
      "疯狂的；精神失常的",
      "新月形的；月牙形的",
      "朔望月；太阴月"
    ],
    "optionWordIds": [
      "demilune",
      "lunatic",
      "lunate",
      "lunation"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-lunation",
    "type": "spell",
    "wordIds": [
      "lunation"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "朔望月；太阴月",
    "rootHint": "lun = 月亮·月光",
    "accepted": [
      "lunation"
    ]
  },
  {
    "id": "cloze-lun-lunation",
    "type": "cloze",
    "wordIds": [
      "lunation"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Astronomers measured the interval from one new moon to the next as a complete ______.",
    "requiredPos": "n",
    "correctWordId": "lunation",
    "options": [
      "lunation",
      "lunate",
      "lunar",
      "lunatic"
    ]
  },
  {
    "id": "mcq-lunate",
    "type": "meaning-mcq",
    "wordIds": [
      "lunate"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lunate",
    "options": [
      "疯狂的；精神失常的",
      "新月形的；月牙形的",
      "朔望月；太阴月",
      "月球的；月亮的"
    ],
    "optionWordIds": [
      "lunatic",
      "lunate",
      "lunation",
      "lunar"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-lunate",
    "type": "spell",
    "wordIds": [
      "lunate"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "新月形的；月牙形的",
    "rootHint": "lun = 月亮·月光",
    "accepted": [
      "lunate"
    ]
  },
  {
    "id": "cloze-lun-lunate",
    "type": "cloze",
    "wordIds": [
      "lunate"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ancient blade had a narrow, ______ edge that curved like a young moon.",
    "requiredPos": "adj",
    "correctWordId": "lunate",
    "options": [
      "demilune",
      "lunate",
      "pathology",
      "lunation"
    ]
  },
  {
    "id": "mcq-demilune",
    "type": "meaning-mcq",
    "wordIds": [
      "demilune"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "demilune",
    "options": [
      "半月；半月形物",
      "朔望月；太阴月",
      "新月形的；月牙形的",
      "月球的；月亮的"
    ],
    "optionWordIds": [
      "demilune",
      "lunation",
      "lunate",
      "lunar"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-demilune",
    "type": "spell",
    "wordIds": [
      "demilune"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "半月；半月形物",
    "rootHint": "lun = 月亮·月光",
    "accepted": [
      "demilune"
    ]
  },
  {
    "id": "cloze-lun-demilune",
    "type": "cloze",
    "wordIds": [
      "demilune"
    ],
    "rootIds": [
      "lun"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The architect placed a ______ table against the curved wall of the entrance hall.",
    "requiredPos": "n",
    "correctWordId": "demilune",
    "options": [
      "lunatic",
      "lunate",
      "demilune",
      "lunar"
    ]
  },
  {
    "id": "mm-lun",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "lun"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lun' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lun",
    "options": [
      "言说·理性",
      "握住·守住",
      "月亮·月光",
      "坐席·安坐"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-magnet",
    "type": "meaning-mcq",
    "wordIds": [
      "magnet"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "magnet",
    "options": [
      "磁性；磁学",
      "磁铁矿",
      "有磁性的；有吸引力的",
      "磁铁；磁体"
    ],
    "optionWordIds": [
      "magnetism",
      "magnetite",
      "magnetic",
      "magnet"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-magnet",
    "type": "spell",
    "wordIds": [
      "magnet"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "磁铁；磁体",
    "rootHint": "magnet = 磁石·吸引",
    "accepted": [
      "magnet"
    ]
  },
  {
    "id": "cloze-magnet-magnet",
    "type": "cloze",
    "wordIds": [
      "magnet"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The child placed a ______ on the fridge to pin up the family photograph.",
    "requiredPos": "n",
    "correctWordId": "magnet",
    "options": [
      "eminent",
      "magnetize",
      "magnet",
      "magnetic"
    ]
  },
  {
    "id": "mcq-magnetic",
    "type": "meaning-mcq",
    "wordIds": [
      "magnetic"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "magnetic",
    "options": [
      "磁性；磁学",
      "使磁化；吸引",
      "有磁性的；有吸引力的",
      "磁铁；磁体"
    ],
    "optionWordIds": [
      "magnetism",
      "magnetize",
      "magnetic",
      "magnet"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-magnetic",
    "type": "spell",
    "wordIds": [
      "magnetic"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "有磁性的；有吸引力的",
    "rootHint": "magnet = 磁石·吸引",
    "accepted": [
      "magnetic"
    ]
  },
  {
    "id": "cloze-magnet-magnetic",
    "type": "cloze",
    "wordIds": [
      "magnetic"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lock opened only after a card with the right ______ code touched the reader.",
    "requiredPos": "adj",
    "correctWordId": "magnetic",
    "options": [
      "magnetic",
      "magnetism",
      "magnet",
      "magnetite"
    ]
  },
  {
    "id": "mcq-magnetism",
    "type": "meaning-mcq",
    "wordIds": [
      "magnetism"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "magnetism",
    "options": [
      "磁性；磁学",
      "磁铁矿",
      "使磁化；吸引",
      "磁铁；磁体"
    ],
    "optionWordIds": [
      "magnetism",
      "magnetite",
      "magnetize",
      "magnet"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-magnetism",
    "type": "spell",
    "wordIds": [
      "magnetism"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "磁性；磁学",
    "rootHint": "magnet = 磁石·吸引",
    "accepted": [
      "magnetism"
    ]
  },
  {
    "id": "cloze-magnet-magnetism",
    "type": "cloze",
    "wordIds": [
      "magnetism"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The science center demonstrated ______ by showing iron filings around a bar of lodestone.",
    "requiredPos": "n",
    "correctWordId": "magnetism",
    "options": [
      "magnetic",
      "demand",
      "magnetize",
      "magnetism"
    ]
  },
  {
    "id": "mcq-magnetite",
    "type": "meaning-mcq",
    "wordIds": [
      "magnetite"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "magnetite",
    "options": [
      "磁铁矿",
      "有磁性的；有吸引力的",
      "使磁化；吸引",
      "磁性；磁学"
    ],
    "optionWordIds": [
      "magnetite",
      "magnetic",
      "magnetize",
      "magnetism"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-magnetite",
    "type": "spell",
    "wordIds": [
      "magnetite"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "磁铁矿",
    "rootHint": "magnet = 磁石·吸引",
    "accepted": [
      "magnetite"
    ]
  },
  {
    "id": "cloze-magnet-magnetite",
    "type": "cloze",
    "wordIds": [
      "magnetite"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The dark mineral sample attracted steel pins, and the guide identified it as ______.",
    "requiredPos": "n",
    "correctWordId": "magnetite",
    "options": [
      "magnetize",
      "magnetic",
      "magnetite",
      "liberal"
    ]
  },
  {
    "id": "mcq-magnetize",
    "type": "meaning-mcq",
    "wordIds": [
      "magnetize"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "magnetize",
    "options": [
      "磁铁；磁体",
      "使磁化；吸引",
      "磁铁矿",
      "磁性；磁学"
    ],
    "optionWordIds": [
      "magnet",
      "magnetize",
      "magnetite",
      "magnetism"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-magnetize",
    "type": "spell",
    "wordIds": [
      "magnetize"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使磁化；吸引",
    "rootHint": "magnet = 磁石·吸引",
    "accepted": [
      "magnetize"
    ]
  },
  {
    "id": "cloze-magnet-magnetize",
    "type": "cloze",
    "wordIds": [
      "magnetize"
    ],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "To ______ the screwdriver, the technician rubbed it repeatedly along the pole of a strong magnet.",
    "requiredPos": "v",
    "correctWordId": "magnetize",
    "options": [
      "magnetite",
      "magnetism",
      "magnetic",
      "magnetize"
    ]
  },
  {
    "id": "mm-magnet",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "magnet"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'magnet' group-51"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "magnet",
    "options": [
      "磁石·吸引",
      "灰白·斑白",
      "石头·宝石",
      "放牧·喂养"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-anth-anthology",
    "translation": "编辑为这本新的冬季选集挑选了三十篇短篇小说。",
    "explanation": "The editor selected thirty short stories 要求填由多篇作品汇编成的集合名词；antho-(花) + -logy(此处为“采集”) 即“采集花朵般作品”的选集，故选 anthology。anther 与 anthesis 是植物学术语，chrysanthemum 是菊花，anthocyanin 是色素，均不能由 editor 选编成一本书。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-anth-anther",
    "translation": "在镜头下，花药上的黄色粉末可以一粒一粒数出来。",
    "explanation": "the yellow dust on the ______ 与 under the lens 要求填承载花粉的花朵器官；anth-「花」构成的 anther 指花药，故选 anther。anthology 是作品集合，anthesis 是开花状态，chrysanthemum 是整株花，anthocyanin 是色素，均不会直接附着黄色花粉。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-anth-anthesis",
    "translation": "几周的花苞之后，田野终于进入开花期，整片田垄开满了白花。",
    "explanation": "After weeks of buds 与 entered ______ 明确表示从花苞阶段进入开放阶段，要求填“开花”状态名词；anthes-(绽放) + -is 即 anthesis，故选 anthesis。anther 是花药器官，anthology 是选集，chrysanthemum 是植物，anthocyanin 是色素，均不能描述整片田野进入的阶段。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-anth-chrysanthemum",
    "translation": "花店为家庭纪念活动的入口卖了一盆菊花。",
    "explanation": "a potted ______ 与 sold 可整盆摆放的植物名词，语境中的家庭纪念活动也常使用菊花；chrys-(金) + anth-(花) 即菊花，故选 chrysanthemum。anthology 是书籍集合，anther 是器官，anthesis 是开花状态，anthocyanin 是色素，均不能装盆出售。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-anth-anthocyanin",
    "translation": "寒冷的夜晚在落叶前增加了叶片中的红色花青素。",
    "explanation": "the red ______ in the leaves 与 increased 要求填叶片中可随环境变化的色素；antho-(花) + cyanin(色素) 即花青素，故选 anthocyanin。anthology、anther、anthesis、chrysanthemum 都是可数集合、器官、状态或植物，不能是叶片中的红色物质。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-greg-gregarious",
    "translation": "在聚会上，我那位爱社交的姨妈挨桌走动，向每个人问好。",
    "explanation": "moved from table to table greeting everyone 要求填“喜欢与人交往”的形容词；greg-(群体) + -ous(倾向) 即 gregarious，故选 gregarious。aggregate 与 congregate、segregate 是动词，egregious 虽是形容词但意为“极其恶劣”，均不能描绘姨妈友善活泼的性格。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-greg-aggregate",
    "translation": "会计要求我们在结账前把三家商店的收据汇总起来。",
    "explanation": "aggregate the receipts from all three stores 要求填把多项归到总数的动词；ad-(向) + greg-(群体) 即 aggregate，故选 aggregate。gregarious 是形容词，congregate 侧重人或群体集合，segregate 侧重分开，egregious 是贬义形容词，均不能直接带 receipts 作“合计”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-greg-congregate",
    "translation": "雨开始下时，游客们聚集在博物馆有顶棚的入口下。",
    "explanation": "the tourists ______ under the covered entrance 要求填表示人主动聚在一起的动词；con-(共同) + greg-(群体) 即 congregate，故选 congregate。aggregate 常用于数据或总和，segregate 是分开而非聚拢，gregarious 与 egregious 不能作谓语动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-greg-segregate",
    "translation": "实验室必须把玻璃瓶与普通回收物分开，以免造成污染。",
    "explanation": "must ______ glass bottles from ordinary recycling 与 to prevent contamination 要求填“从另一类中分出来”的动词；se-(分开) + greg-(群体) 即 segregate，故选 segregate。congregate 是聚在一起，aggregate 是汇入总类，gregarious 是形容词，egregious 与分类操作无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-greg-egregious",
    "translation": "把病人姓名留在公共屏幕上是极其恶劣的隐私侵犯。",
    "explanation": "an ______ breach of privacy 要求填强烈贬义、程度极重的形容词；e-(出) + greg(群) 本指“显眼地超出群体”，现代常用作“恶劣得显眼”，故选 egregious。gregarious 是爱社交，aggregate、congregate、segregate 均为动词，不能修饰 breach。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-pan-companion",
    "translation": "在安静的夜间徒步中，那只狗成了我在树林里唯一的同伴。",
    "explanation": "my only ______ through the woods 与 night hike 要求填一起完成旅程的人或动物伙伴；com-(一起) + pan-(面包) 即“共面包者”，故选 companion。company 通常是抽象陪伴或机构，accompany 是动词，pantry 是储藏室，pannier 是篮具，均不能与狗一起完成徒步。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-pan-company",
    "translation": "她愉快的陪伴让漫长的火车旅程显得短了很多。",
    "explanation": "Her cheerful ______ made the long train ride feel shorter 要求填“陪伴”这一不可数抽象名词；com-(一起) + pany-(面包) + -y 即 company，故选 company。companion 是具体同伴，accompany 是动词，pantry 是房间，pannier 是篮子，均不能被 cheerful 修饰并缩短旅程。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-pan-accompany",
    "translation": "一名当地向导将陪同团队穿过老集市街区。",
    "explanation": "A local guide will ______ the group 要求填表示“陪同他人同行”的动词；ac-(走向) + company(伙伴) 即 accompany，故选 accompany。companion 与 company 是名词，pantry 与 pannier 是地点、器具名词，均不能作 will 后的谓语动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-pan-pantry",
    "translation": "厨师把面粉、干豆和香料存放在厨房旁的大储藏室里。",
    "explanation": "stored flour, dried beans, and spices 与 beside the kitchen 要求填存放食品的房间；pantr-(面包、食物) + -y(场所) 即 pantry，故选 pantry。companion、company 是人或陪伴，accompany 是动词，pannier 是篮子，均不是厨房旁的储藏空间。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-pan-pannier",
    "translation": "快递员把两个驮篮固定在自行车两侧，并装满包裹。",
    "explanation": "strapped both ______ to the bicycle 与 loaded them with parcels 要求填可装货的自行车器具；panni-(面包篮) + -er(器具) 即 pannier，故选 pannier。pantry 是房间，companion、company 是人或抽象陪伴，accompany 是动词，均不能被绑在自行车上。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-lun-lunar",
    "translation": "航天器发回了布满小陨石坑的月球尘埃平原照片。",
    "explanation": "a dusty ______ plain covered with small craters 要求填与月球表面有关的形容词；lun-(月) + -ar(属于…) 即 lunar，故选 lunar。lunatic 是“疯狂的”，lunation 是时间周期，lunate 是形状，demilune 是半月或半月堡，均不能修饰月球表面。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-lun-lunatic",
    "translation": "不系绳索试图游过洪水泛滥的河流是疯狂的行为。",
    "explanation": "Trying to swim across the flooded river without a rope was ______ behavior 要求填强烈批评危险行为的形容词；lunatic 源自旧迷信“月亮使人疯狂”，今可指“疯狂的”，故选 lunatic。lunar 只表示月球的，lunation 是周期，lunate 是月牙形，demilune 是半月名词，均不能描述危险行为。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-lun-lunation",
    "translation": "天文学家把从一次新月到下一次新月的间隔测为一个完整的朔望月。",
    "explanation": "from one new moon to the next as a complete ______ 要求填月亮盈亏循环的时间周期；lun-(月) + -ation(周期) 即 lunation，故选 lunation。lunar 是形容词，lunatic 是疯狂的，lunate 是形状形容词，demilune 是形体名词，均不能表示这段天数。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-lun-lunate",
    "translation": "这把古代刀具有狭窄的月牙形刃口，像初月一样弯曲。",
    "explanation": "a narrow, ______ edge that curved like a young moon 要求填描述弯曲刃口的形容词；lunat-(像月亮弯曲) + -e 即 lunate，故选 lunate。lunar 侧重月球，lunatic 侧重疯狂，lunation 是周期名词，demilune 是半月名词，均不能修饰 edge。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-lun-demilune",
    "translation": "建筑师把一张半月形桌子放在门厅弯曲的墙边。",
    "explanation": "a ______ table against the curved wall 要求填“半轮月亮形”的家具名词；demi-(半) + lun-(月) 即 demilune，故选 demilune。lunar 是形容词，lunatic 是疯狂的，lunation 是时间周期，lunate 是形状形容词，均不是可摆放在墙边的桌子。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-magnet-magnet",
    "translation": "孩子把一块磁铁放在冰箱上，用来夹住全家福。",
    "explanation": "placed a ______ on the fridge to pin up the family photograph 要求填能吸在冰箱上固定的器具；来自 μάγνης「磁石」的 magnet 即磁铁，故选 magnet。magnetic 是形容词，magnetism 是现象，magnetite 是矿物标本，magnetize 是动词，均不能作为夹照片的小器具。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-magnet-magnetic",
    "translation": "只有带有正确磁条代码的卡片触碰读卡器时，门锁才会打开。",
    "explanation": "a card with the right ______ code 要求填描述卡片上磁性代码的形容词；magnet-(磁石) + -ic 即 magnetic，故选 magnetic。magnet 是器具名词，magnetism 是现象，magnetite 是矿物，magnetize 是动词，均不能直接修饰 code。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-magnet-magnetism",
    "translation": "科学中心通过展示条形磁石周围的铁屑来演示磁性。",
    "explanation": "demonstrated ______ by showing iron filings around a bar of lodestone 要求填通过铁屑可见的物理现象；magnet-(磁石) + -ism(现象) 即 magnetism，故选 magnetism。magnet 是磁体本身，magnetic 是形容词，magnetite 是矿物，magnetize 是动作，均不能是被展示的现象。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-magnet-magnetite",
    "translation": "这块深色矿物标本能吸住钢钉，讲解员确认它是磁铁矿。",
    "explanation": "The dark mineral sample 与 the guide identified it as ______ 要求填天然矿物名称；magnet-(磁铁) + -ite(矿物) 即 magnetite，故选 magnetite。magnet 是一般磁铁或磁体，magnetic 是形容词，magnetism 是现象，magnetize 是动词，均不是这块矿物的正式名称。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "questionId": "cloze-magnet-magnetize",
    "translation": "为了让螺丝刀获得磁性，技术人员沿着强磁铁的磁极反复摩擦它。",
    "explanation": "To ______ the screwdriver 要求填“使螺丝刀获得磁性”的动词；magnet-(磁铁) + -ize(使…化) 即 magnetize，故选 magnetize。magnet 与 magnetite 是名词，magnetic 是形容词，magnetism 是现象，均不能放在 to 后表示使动过程。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "anth",
    "senses": [
      {
        "sense": "采集花冠",
        "gloss": "ἄνθος 花 + λέγω 采集 → 采集花朵般作品的选集",
        "hook": "把佳句像摘花一样收进一本花冠般的书",
        "words": [
          "anthology"
        ]
      },
      {
        "sense": "花药器官",
        "gloss": "ἄνθος 花 → 花朵中承载花粉的花药",
        "hook": "显微镜下花蕊顶端两个装花粉的小囊",
        "words": [
          "anther"
        ]
      },
      {
        "sense": "开花阶段",
        "gloss": "ἄνθησις 开花 → 花朵绽放的状态与时期",
        "hook": "园艺记录本上圈出花朵正式张开的那一天",
        "words": [
          "anthesis"
        ]
      },
      {
        "sense": "金色之花",
        "gloss": "χρῡσ- 金 + ἄνθος 花 → 菊花",
        "hook": "秋日里一团金色圆球花",
        "words": [
          "chrysanthemum"
        ]
      },
      {
        "sense": "花中色素",
        "gloss": "ἄνθος 花 + cyanin 色素 → 花青素",
        "hook": "紫甘蓝汁随酸碱在红蓝之间变色",
        "words": [
          "anthocyanin"
        ]
      }
    ],
    "memoryHook": "ἄνθος 花·绽放：采花成书是 anthology，装花粉的器官是 anther，花朵开放的状态是 anthesis，金色的花是 chrysanthemum，花瓣里的色素是 anthocyanin——五词都从“花”生长出来。",
    "analogies": [
      "anthology 与 chrysanthemum 都保留“花”的清晰意象：一个把诗作比作花，一个把植物命名为金色的花。",
      "anther 与 anthesis 分别是花的“部件”与花的“阶段”：前者装花粉，后者是开放。",
      "anthocyanin 与 anther 都进入微观层面：一个解释花色，一个解释花粉所在器官。",
      "anthology 与 anthesis 的 -logia / -is 后缀不同：前者是采集的动作结果，后者是开花状态。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "rootId": "greg",
    "senses": [
      {
        "sense": "进入群体",
        "gloss": "grex 群 + -ous 倾向 → 爱社交的、群居的",
        "hook": "总要拉朋友一起吃午饭的人",
        "words": [
          "gregarious"
        ]
      },
      {
        "sense": "归入同群",
        "gloss": "ad 向 + grex 群 → 聚集、合计",
        "hook": "把各部门数字赶进同一张总表",
        "words": [
          "aggregate"
        ]
      },
      {
        "sense": "共成一群",
        "gloss": "con 一起 + grex 群 → 集合、聚集",
        "hook": "球迷赛前共同站到体育场外",
        "words": [
          "congregate"
        ]
      },
      {
        "sense": "移出群体",
        "gloss": "se 分开 + grex 群 → 隔离、分开",
        "hook": "病羊被赶进另一个围栏",
        "words": [
          "segregate"
        ]
      },
      {
        "sense": "从群中出来",
        "gloss": "e 出 + grex 群 → 显眼；今多指恶劣得显眼",
        "hook": "一份错误作业在整齐的作业堆里格外刺眼",
        "words": [
          "egregious"
        ]
      }
    ],
    "memoryHook": "grex / gregis 畜群·群体：喜欢聚群的是 gregarious，把部分汇到一群的是 aggregate，共同成群的是 congregate，从群中分出去的是 segregate，从群里显眼得刺目的是 egregious——所有方向都围绕“群”。",
    "analogies": [
      "aggregate 与 segregate 正好是“归入群中”与“移出群外”的反向动作。",
      "congregate 与 gregarious 都强调聚在一起：一个是动词动作，一个是性格倾向。",
      "gregarious 与 egregious 都描写“在群体中显眼”：一个因为爱群而活泼，一个因为脱离常态而遭批评。",
      "egregious 的历史语义与现代语义形成漂移：原可指“出群、杰出”，现在几乎只用于贬义。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "rootId": "pan",
    "senses": [
      {
        "sense": "共食者",
        "gloss": "com 一起 + pānis 面包 + -io 人 → 一起分面包的同伴",
        "hook": "篝火旁把一块面包掰成两半",
        "words": [
          "companion"
        ]
      },
      {
        "sense": "同桌群体",
        "gloss": "com 一起 + pānis 面包 + -ia 集合 → 陪伴、公司",
        "hook": "饭桌旁因有人而热闹起来",
        "words": [
          "company"
        ]
      },
      {
        "sense": "走向伙伴",
        "gloss": "ac 向 + company 伙伴 → 陪同、伴随",
        "hook": "陪朋友走到考场门口",
        "words": [
          "accompany"
        ]
      },
      {
        "sense": "存粮之所",
        "gloss": "pānis 面包 + -eria 场所 → 食品储藏室",
        "hook": "厨房旁囤着面包、面粉和香料的小屋",
        "words": [
          "pantry"
        ]
      },
      {
        "sense": "面包篮",
        "gloss": "pānis 面包 + -arium 器具 → 驮篮、挂篮",
        "hook": "驴子或自行车两侧各挂一只装货的大筐",
        "words": [
          "pannier"
        ]
      }
    ],
    "memoryHook": "Latin pānis 面包·食粮：一起分面包的是 companion，同桌成群的抽象集合是 company，走向伙伴的是 accompany，放面包的房间是 pantry，装面包的篮子是 pannier——五词都围绕“面包、共食”。",
    "analogies": [
      "companion 与 company 是同一顿面包饭的“人”与“群体/抽象陪伴”：前者可数，后者常不可数。",
      "company 与 accompany 是名词伙伴与动词陪同：ac- 表示走向并加入这个伙伴。",
      "pantry 与 pannier 都把 pānis 变成生活用品：一个放面包的地点，一个装面包的器具。",
      "pantry / pannier 与 panic / pandemic 必须分流：前者来自拉丁 pānis「面包」，后者来自希腊 pan-「全」。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "rootId": "lun",
    "senses": [
      {
        "sense": "属于月球",
        "gloss": "lūna 月 + -aris 属于 → 月球的、月亮的",
        "hook": "望远镜对准环形山密布的月面",
        "words": [
          "lunar"
        ]
      },
      {
        "sense": "月圆致疯",
        "gloss": "lūna 月 + -icus …的 → 疯狂的",
        "hook": "古人把圆月下的异常行为归给月相",
        "words": [
          "lunatic"
        ]
      },
      {
        "sense": "一次月相循环",
        "gloss": "lūna 月 + -tio 周期 → 朔望月、太阴月",
        "hook": "新月走到下一个新月的一轮盈亏",
        "words": [
          "lunation"
        ]
      },
      {
        "sense": "月牙形状",
        "gloss": "lūnātus 新月形的 → 月牙形的",
        "hook": "细长弧线只留一弯初月",
        "words": [
          "lunate"
        ]
      },
      {
        "sense": "半轮月亮",
        "gloss": "demi 半 + lūna 月 → 半月、半月形物",
        "hook": "半月堡像从城墙伸出的半轮月亮",
        "words": [
          "demilune"
        ]
      }
    ],
    "memoryHook": "Latin lūna 月亮·月光：属于月亮的是 lunar，旧迷信中的月圆致疯是 lunatic，一次月相循环是 lunation，像月牙弯的是 lunate，半轮月亮是 demilune——五词都围绕“月”。",
    "analogies": [
      "lunar 与 lunation 都与月亮本身有关：前者修饰与月有关的事物，后者计量月亮完成一次循环的时间。",
      "lunate 与 demilune 都用月亮讲形状：lunate 是“月牙形的”，demilune 是“半个圆月”。",
      "lunatic 与 lunar 同源但语义不同：一个记录月亮影响心智的迷信，一个只表示天文所属关系。",
      "demilune 与 lunate 的方向不同：demi- 在前强调“一半”，lunate 作为形容词强调整体轮廓弯曲。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  },
  {
    "rootId": "magnet",
    "senses": [
      {
        "sense": "吸铁之石",
        "gloss": "μάγνης Magnesia 磁石 → 磁铁、磁体",
        "hook": "黑色石头一靠近，回形针立刻跳上去",
        "words": [
          "magnet"
        ]
      },
      {
        "sense": "具有磁性",
        "gloss": "magnet 磁铁 + -ic …的 → 有磁性的、有吸引力的",
        "hook": "磁条卡触碰读卡器才开门",
        "words": [
          "magnetic"
        ]
      },
      {
        "sense": "磁力现象",
        "gloss": "magnet 磁铁 + -ism 现象、学科 → 磁性、磁学",
        "hook": "铁屑在磁场中排成一圈圈力线",
        "words": [
          "magnetism"
        ]
      },
      {
        "sense": "天然矿石",
        "gloss": "magnet 磁铁 + -ite 矿物 → 磁铁矿",
        "hook": "博物馆里能吸钢针的黑色晶体标本",
        "words": [
          "magnetite"
        ]
      },
      {
        "sense": "使获磁性",
        "gloss": "magnet 磁铁 + -ize 使…化 → 使磁化",
        "hook": "用强磁铁摩擦钢针，让它吸起铁钉",
        "words": [
          "magnetize"
        ]
      }
    ],
    "memoryHook": "Ancient Greek μάγνης「Magnesia 磁石」：石头本身是 magnet，具磁性的是 magnetic，产生的现象是 magnetism，天然矿物是 magnetite，使物体获得磁性的动作是 magnetize——五词都从“磁石·吸引”生长出来。",
    "analogies": [
      "magnetic 与 magnetism 分别把 magnet 变成形容词与抽象名词：一个说物体有磁性，一个说这种现象本身。",
      "magnetite 与 magnet 都可以是天然磁体，但 -ite 明确标出“矿物”，教学中必须区分一般磁体与具体矿石。",
      "magnetize 与 magnetic 都描述磁性状态：一个是“使获得磁性”的过程，一个是“具有磁性”的结果。",
      "magnet 与 Magnesia 通过地名相连：磁石因产地得名，而不是由“伟大”magn- 构成。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-51.draft.ts（group-51）"
      ]
    }
  }
];
