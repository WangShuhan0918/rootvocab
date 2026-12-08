/**
 * 组批次 group-40（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "dilute",
    "surface": "dilute",
    "ipa": {
      "uk": "/daɪˈljuːt/",
      "us": "/daɪˈlut/"
    },
    "pos": "v",
    "rootIds": [
      "lu"
    ],
    "cefr": "B2",
    "frequencyRank": 4200,
    "difficulty": 2,
    "gloss": "稀释，冲淡",
    "decomposition": [
      {
        "form": "dilut",
        "lemma": "luere / diluere",
        "type": "root",
        "lang": "latin",
        "coreImage": "洗涤·冲刷",
        "stemVariant": "participle"
      },
      {
        "form": "e",
        "lemma": "-ēre（拉丁第一变位动词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "执行冲淡这一动作"
      }
    ],
    "morphemeGloss": "dilut-（dīlūtus，dī-「离开」+ luere「洗」的分词词干）+ -e（动词收尾）：把原来的成分冲开、洗淡 → 加液体使浓度降低 → 稀释、冲淡",
    "mnemonic": "厨房里的一小勺浓缩果汁标明“加五杯水”，你照做后甜味散开——把浓的东西冲洗开，就是 dilute",
    "examples": [
      {
        "en": "Do not dilute the sample; the laboratory needs the original concentration.",
        "zh": "不要稀释样品，实验室需要原来的浓度。"
      }
    ],
    "collocations": [
      "dilute the sauce",
      "a highly diluted solution",
      "dilute the effect of a policy"
    ],
    "synonyms": [
      "thin",
      "water down",
      "weaken",
      "reduce"
    ],
    "antonyms": [
      "concentrate",
      "strengthen"
    ],
    "cognates": [
      "deluge",
      "dilution",
      "ablution",
      "pollution"
    ],
    "irregularities": [
      "root-teaching-required：dilute 是 luere / diluere「洗涤·冲刷」根 B2 动词入口——dilut- 直接来自 dīluere，把“稀释”还原成“把浓物冲开、洗淡”，学生由此抓住 lu- = 洗，再进 dilution(冲淡的结果)、ablution(洗净)、deluge(冲掉一切的洪水)、pollution(被污物弄脏) 就有共同抓手。",
      "词源引文：dilute < 拉丁 dīlūtus，来自 dīluere「wash away, dissolve, dilute」，即 dī-/dis-「away」+ luere「to wash」；cache 原文明写比较 deluge。",
      "术语边界：本台账 pos=v，教学取“加液体降低浓度”的及物义；作形容词表示“稀的、味道淡的”属于同形词用法，不能用它改台账词性。",
      "词频注记：frequencyRank 4200 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dilute'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*lewh₃-}}\nFrom {{der|en|la|dīlūtus}}, from {{m|la|dīluere|t=to wash away, dissolve, cause to melt, dilute}}, from {{m|la|dī-}}, {{m|la|dis-|t=away, apart}} + {{m|la|luere|t=to wash}}. See {{m|en|lave}}, and compare {{m|en|deluge}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dilute",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "deluge",
    "surface": "deluge",
    "ipa": {
      "uk": "/ˈdɛl.juː(d)ʒ/",
      "us": "/ˈdɛl.ju(d)ʒ/"
    },
    "pos": "n",
    "rootIds": [
      "lu"
    ],
    "cefr": "B2",
    "frequencyRank": 9300,
    "difficulty": 2,
    "gloss": "洪水泛滥；大量涌入",
    "decomposition": [
      {
        "form": "luv",
        "lemma": "luere / diluere",
        "type": "root",
        "lang": "latin",
        "coreImage": "洗涤·冲刷",
        "stemVariant": "participle"
      },
      {
        "form": "de",
        "lemma": "dē-/dī-（完全、向下）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把地面彻底冲刷一遍"
      }
    ],
    "morphemeGloss": "luv-（dīluvium，dīluere 的分词名词词干）+ de-（向下、彻底）：被大量水从上而下冲刷 → 洪水泛滥；喻指消息、邮件像洪水般突然压来 → 大量涌入",
    "mnemonic": "暴雨夜，河水越过堤坝，把整条街的路牌都冲到一起——那种“一场水把地面彻底洗掉”的灾难，就是 deluge",
    "examples": [
      {
        "en": "A single news alert produced a deluge of questions from anxious parents.",
        "zh": "一条新闻提醒引来焦虑的家长们连珠炮般的提问。"
      }
    ],
    "collocations": [
      "a deluge of rain",
      "a deluge of emails",
      "caught in the deluge"
    ],
    "synonyms": [
      "flood",
      "torrent",
      "downpour",
      "onslaught"
    ],
    "antonyms": [
      "drought",
      "trickle"
    ],
    "cognates": [
      "dilute",
      "dilution",
      "ablution",
      "pollution"
    ],
    "irregularities": [
      "root-teaching-required：deluge 是 luere / diluere「洗涤·冲刷」根 B2 名词入口——luv- 是 diluere 的分词名词词干，把“洪水”还原成“一场冲刷一切的水”，学生由此看到 lu- 不只出现在 dilute(冲淡) 里，也会凝成“把地面洗掉的水”，再进 dilution / ablution / pollution 就有共同抓手。",
      "词源引文：deluge < 中古英语 deluge < 古法语，来自拉丁 dīluvium「wash away」；cache 明写来自 dīluō，故本根 lemma 回指 luere / diluere。",
      "语义边界：本词既可指 literal flood，也可 metaphorical deluge；例句取邮件、问题等抽象“大量涌入”，中文分别译“洪水泛滥”“大量涌入”。",
      "形近注记：deluge 的 de- 是 dē-/dī-“向下、彻底”的历史形式，不是常见的 de-“去除”标签，教学以词源引文为准。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'deluge'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*lewh₃-}}\n{{ety|en|:inh|enm:deluge|tree=1}}\nFrom {{inh|en|enm|deluge}}, from {{der|en|fro|deluge|}}, alteration of earlier {{m|fro|deluvie|}}, from {{der|en|la|dīluvium}}, from {{m|la|dīluō|t=wash away}}. {{doublet|en|diluvium}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/deluge",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dilution",
    "surface": "dilution",
    "ipa": {
      "uk": "/daɪˈljuːʃən/",
      "us": "/daɪˈluʃən/"
    },
    "pos": "n",
    "rootIds": [
      "lu"
    ],
    "cefr": "C1",
    "frequencyRank": 15800,
    "difficulty": 3,
    "gloss": "稀释，稀释物；削弱",
    "decomposition": [
      {
        "form": "lution",
        "lemma": "luere / diluere",
        "type": "root",
        "lang": "latin",
        "coreImage": "洗涤·冲刷",
        "stemVariant": "participle"
      },
      {
        "form": "di",
        "lemma": "dī-/dis-（离开、分开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把浓物冲开"
      }
    ],
    "morphemeGloss": "lution-（dilution 的拉丁分词名词词干）+ di-（分开、离开）：把浓度里的成分冲开 → 稀释、稀释物；把力量或责任分散削弱 → 削弱、稀释化的处理",
    "mnemonic": "质检员在报告上写下“倍数为十的 dilution”，同一瓶原液从此分成十个强度不同的试管——冲开一次，就留下一个 dilution",
    "examples": [
      {
        "en": "The report warned that any dilution of the safety rules would put workers at risk.",
        "zh": "报告警告，任何对安全规则的削弱都会使工人陷入危险。"
      }
    ],
    "collocations": [
      "serial dilution",
      "a tenfold dilution",
      "the dilution of authority"
    ],
    "synonyms": [
      "thinning",
      "weakening",
      "watering down",
      "attenuation"
    ],
    "antonyms": [
      "concentration",
      "strengthening"
    ],
    "cognates": [
      "dilute",
      "deluge",
      "ablution",
      "pollution"
    ],
    "irregularities": [
      "词源引文：dilution 是 dilute + -ion 构成的抽象名词，dilute 本身回指 dīlūtus < dīluere「to wash」；cache 的 affix 链与 dilute 条目相互印证。",
      "术语边界：本词既可指实验室的物理稀释（serial dilution），也可指政策、标准、权威的抽象削弱；教学时必须先用 a tenfold dilution 锁定浓度义，再讲 the dilution of authority 的比喻义。",
      "形近辨析：dilution 是 dilute 的名词，不是 dissolution(溶解、解除)；两者都像“散开”，但 dilution 的词源抓手是 luere「洗」，dissolution 的抓手是 solvere「松开」。",
      "词频注记：frequencyRank 15800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dilution'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|dilute|-ion|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/dilution",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ablution",
    "surface": "ablution",
    "ipa": {
      "uk": "/əˈbluː.ʃn̩/",
      "us": "/əˈblu.ʃn̩/"
    },
    "pos": "n",
    "rootIds": [
      "lu"
    ],
    "cefr": "C1",
    "frequencyRank": 24000,
    "difficulty": 3,
    "gloss": "沐浴净身；洗手礼",
    "decomposition": [
      {
        "form": "lut",
        "lemma": "luere / diluere",
        "type": "root",
        "lang": "latin",
        "coreImage": "洗涤·冲刷",
        "stemVariant": "participle"
      },
      {
        "form": "ab",
        "lemma": "ab-（离开、除去）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把污垢冲洗掉"
      }
    ],
    "morphemeGloss": "lut-（ablūtiō，abluō 的分词名词词干）+ ab-（离开、除去）：把污物从身上洗掉 → 沐浴净身；宗教仪式中的正式洗手或洗礼 → 洗手礼",
    "mnemonic": "进入神殿前，朝圣者先在石盆里反复冲洗双手——把尘土和疲劳一并“洗离”身体的那套动作，就是 ablution",
    "examples": [
      {
        "en": "Before the ceremony, each visitor performed a ritual ablution at the temple entrance.",
        "zh": "仪式开始前，每位访客都在神庙入口进行净身礼。"
      }
    ],
    "collocations": [
      "perform an ablution",
      "ritual ablution",
      "the ablution of hands"
    ],
    "synonyms": [
      "washing",
      "cleansing",
      "purification",
      "lustration"
    ],
    "antonyms": [
      "contamination",
      "defilement"
    ],
    "cognates": [
      "dilute",
      "deluge",
      "dilution",
      "pollution"
    ],
    "irregularities": [
      "词源引文：ablution < 中古英语 ablucioun，来自古法语 ablution，源出拉丁 ablūtiō「a washing away」，由 abluō 构成；cache 原文明写 abl- away + lavō wash，并把它与 dilute / deluge 的同一词根并列。",
      "术语边界：ablution 不是普通 take a shower，而是带宗教、礼仪、仪式性的“净身”；在历史或军旅语境中也可戏称洗手洗漱的一套设备，需按语域标注。",
      "词根注记：cache 将 abl- 与 lavō「wash」并置，教学仍按冻结 originForm 归 luere / diluere 族；词源层的同源关系留证据层核对，不在草稿层改根。",
      "词频注记：frequencyRank 24000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ablution'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*lewh₃-}}\nFrom {{inh|en|enm|ablucioun||cleansing of impurities}}, from {{der|en|fro|ablution}}, and its source, {{der|en|la-lat|ablūtiō||a washing away}}, from {{m|la|abluō||wash away}}, from {{prefix|la|ab|t1=away|lavō||t2=wash|nocat=1}}.<ref>{{R:CDOE|page=3}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/ablution",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pollution",
    "surface": "pollution",
    "ipa": {
      "uk": "/pəˈljuːʃən/",
      "us": "/pəˈluʃən/"
    },
    "pos": "n",
    "rootIds": [
      "lu"
    ],
    "cefr": "B2",
    "frequencyRank": 2100,
    "difficulty": 2,
    "gloss": "污染；玷污",
    "decomposition": [
      {
        "form": "pollu",
        "lemma": "luere / diluere",
        "type": "root",
        "lang": "latin",
        "coreImage": "洗涤·冲刷",
        "stemVariant": "participle"
      },
      {
        "form": "tion",
        "lemma": "-tiō（行为、状态名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被弄脏的状态"
      }
    ],
    "morphemeGloss": "pollu-（polluō 的分词词干，por- + -luō「涂抹、污染」）+ -tion（状态、行为名词尾）：使某物染上污秽、失去洁净 → 污染、玷污",
    "mnemonic": "河面上浮着塑料袋，鱼群躲到桥墩下——原本被水冲净的河，被工厂倒进的脏东西重新抹脏，就是 pollution",
    "examples": [
      {
        "en": "The city lowered traffic pollution by expanding its network of electric buses.",
        "zh": "该市通过扩大电动公交网络降低了交通污染。"
      }
    ],
    "collocations": [
      "air pollution",
      "noise pollution",
      "reduce pollution"
    ],
    "synonyms": [
      "contamination",
      "degradation",
      "taint",
      "fouling"
    ],
    "antonyms": [
      "purification",
      "cleanliness"
    ],
    "cognates": [
      "dilute",
      "deluge",
      "dilution",
      "ablution"
    ],
    "irregularities": [
      "root-teaching-required：pollution 是 luere / diluere「洗涤·冲刷」根 B2 名词入口——pollu- 来自 polluō 的“涂抹、玷污”词干，学生由此看到 lu- 族的反向结果：dilute/ablution 是把污物冲走，pollution 是把污物抹上；一冲一染，正好对照教学。",
      "词源引文：pollution < 中古英语 pollucioun，源出 post-classical Latin pollūtiō，来自 polluō「to soil, defile, contaminate」；cache 明写 por- before + -luō to smear，并比较希腊 λῦμα filth。",
      "术语边界：pollution 可指空气、水、噪声、光等环境问题，也可指“玷污、亵渎”的抽象义；本条例句取环境义，正式语境中 lighter pollution 之类用法需另核。",
      "词根纪律：本波只走洗涤链，不因 originForm 含 fluere 就把 fluid / influence 列入本根记忆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pollution'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|pollucioun}}, {{m|enm|pollucion|t=desecration, impurity}}, from {{der|en|xno|pollutiun}}, {{der|en|frm|pollution}}, {{m|frm|pollucion}}, and their source, post-classical {{der|en|la|pollūtiō||defilement, desecration; nocturnal emission}} (4th century), from the participial stem of {{m|la|polluō||to soil, defile, contaminate}}, from {{m|la|por-||before}} + {{m|la|-luō|t=to smear}}, related to {{m|la|lutum||mud}} and {{m|la|luēs||filth}}. Compare {{cog|grc|λῦμα|t=filth, dirt, disgrace}} and {{m|grc|λῦμαξ|t=rubbish, refuse}}, {{cog|sga|loth|t=mud, dirt}}, {{cog|lt|lutynas|t=pool, puddle}}. {{surf|en|pollute|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pollution",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "various",
    "surface": "various",
    "ipa": {
      "uk": "/ˈvɛəɹi.əs/",
      "us": "/ˈvɛəɹi.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "vari"
    ],
    "cefr": "B1",
    "frequencyRank": 1700,
    "difficulty": 1,
    "gloss": "各种各样的；不同的",
    "decomposition": [
      {
        "form": "vari",
        "lemma": "vario",
        "type": "root",
        "lang": "latin",
        "coreImage": "变化·多样"
      },
      {
        "form": "ous",
        "lemma": "-ōsus（具有…性质的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "呈现出多种状态的"
      }
    ],
    "morphemeGloss": "vari-（varius「different, manifold, changing」的词干）+ -ous（-ōsus 形容词尾）：具有多变、多样的性质 → 各种各样的、不同的",
    "mnemonic": "超市货架把不同产地的盐排成一列，你随手拿起一包——颜色、颗粒、包装都不一样，那就是 various",
    "examples": [
      {
        "en": "The museum displays tools from various periods of local history.",
        "zh": "这家博物馆展出了本地历史不同时期的各种工具。"
      }
    ],
    "collocations": [
      "various reasons",
      "various parts of the world",
      "on various occasions"
    ],
    "synonyms": [
      "diverse",
      "different",
      "assorted",
      "multiple"
    ],
    "antonyms": [
      "uniform",
      "identical"
    ],
    "cognates": [
      "variety",
      "variation",
      "variable",
      "variegate"
    ],
    "irregularities": [
      "root-teaching-required：various 是 vario「变化·多样」根 B1 形容词入口——vari- 来自拉丁 varius「manifold, diverse, changing」，-ous 表“具有…性质”，把“各种各样的”还原成“不断变化而彼此不同”，学生由此抓住 vari- = 多变，再进 variety / variation / variable / variegate 就有共同抓手。",
      "词源引文：various < 中古法语 varieux，来自拉丁 varius「manifold, diverse, various, changing」，cache 原文明写 surface vary + -ous。",
      "术语边界：various 通常前置修饰复数名词，表示“不止一个且彼此不同”，不等于“多得无法计算”；many 侧重数量，various 侧重种类与差异。",
      "词频注记：frequencyRank 1700 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'various'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|frm|varieux}}, from {{der|en|la|varius||[[manifold]], diverse, various, parti-colored, variegated, also changing, changeable, fickle, etc.}}. {{surf|en|vary|-ous}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/various",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "variety",
    "surface": "variety",
    "ipa": {
      "uk": "/vəˈɹaɪ.ɪ.ti/",
      "us": "/vəˈɹaɪ.ə.ti/"
    },
    "pos": "n",
    "rootIds": [
      "vari"
    ],
    "cefr": "B1",
    "frequencyRank": 2000,
    "difficulty": 1,
    "gloss": "多种多样；品种，种类",
    "decomposition": [
      {
        "form": "vari",
        "lemma": "vario",
        "type": "root",
        "lang": "latin",
        "coreImage": "变化·多样"
      },
      {
        "form": "ety",
        "lemma": "-ētās/-ētāt-（抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "多变与差异的总和"
      }
    ],
    "morphemeGloss": "vari-（varius「different, diverse」的词干）+ -ety（-ētās 抽象名词尾）：不同事物的总和与差异 → 多种多样；一个范围内可区分的类别 → 品种、种类",
    "mnemonic": "果园把苹果按脆甜、绵甜、酸爽分成五排——“同一个果园里有几种不同的脾气”，就是 variety",
    "examples": [
      {
        "en": "The café menu offers a variety of breakfast bowls for vegetarian customers.",
        "zh": "这家咖啡馆的菜单为素食顾客提供多种早餐碗。"
      }
    ],
    "collocations": [
      "a wide variety of",
      "plant variety",
      "add variety to a meal"
    ],
    "synonyms": [
      "range",
      "assortment",
      "diversity",
      "selection"
    ],
    "antonyms": [
      "uniformity",
      "sameness"
    ],
    "cognates": [
      "various",
      "variation",
      "variable",
      "variegate"
    ],
    "irregularities": [
      "root-teaching-required：variety 是 vario「变化·多样」根 B1 名词入口——vari- + -ety(-ētās 抽象名词尾) 把“多种多样”名词化，学生由此看到“多样性”不是抽象口号，而是 a wide variety of 后面一排排可数的品种，再进 various / variation / variable / variegate 就能把变化与类别连起来。",
      "词源引文：variety < 中古法语 variété，来自拉丁 varietās「difference, diversity, variety」，由 varius「different, diverse」派生；cache 明写 -ty 构成抽象名词。",
      "术语边界：variety 可指抽象的“多样性”（add variety），也可指具体“品种、种类”（plant variety）；不可数与可数用法都要通过后接短语判断。",
      "形近辨析：variety 不是 variability(可变性)；variety 强调“有多少不同种类”，variability 强调“有多容易改变”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'variety'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₁weh₂-}}\n{{ety|en|:der|frm:varieté|:af|la:varietās|-ty<id:-ity>|tree=+}}\nFrom {{der|en|frm|varieté|t=variety}} (modern {{cog|fr|variété|t=variety; genre, type}}) or directly from its {{glossary|etymon}} {{der|en|la|varietās|t=difference; diversity, variety}} + {{m+|en|-ty|w=1|pos={{glossary|suffix}} forming {{glossary|abstract noun}}s from {{glossary|adjective}}s}};<ref>{{R:OED Online|pos=n|id=221557|date=March 2022|nodot=1}}; {{R:Lexico|pos=n}}</ref> {{surf|nocap=1|en|various|-ety|id2=forming nouns}}. {{m|la||Varietās}} is derived from {{m|la|varius|t=different, diverse, various; variegated}} (possibly ultimately from {{der|en|ine-pro|*h₁weh₂-|t=to abandon; to give out; to leave}}) + {{m|la|-tās|pos=suffix forming {{glossary|feminine}} abstract nouns indicating a state of being}}. The English word displaced the native {{cog|ang|mislīcnes}}.\n\nSense 1.3.2 (“total number of distinct states of a system; logarithm to the base 2 of the total number of distinct states of a system”) was coined by the English psychiatrist [[w:W. Ross Ashby|William Ross Ashby]] (1903–1972) in his work ''{{w|An Introduction to Cybernetics}}'' (1956).<ref>{{cite-book|author=W[illiam] Ross Ashby|authorlink=W. Ross Ashby|chapter=Quantity of Variety|title={{w|An Introduction to Cybernetics}}|edition=1st American|location=New York, N.Y.|publisher=[[w:Wiley (publisher)|John Wiley & Sons]]{{nb...|Inc. 440 Fourth Avenue}}|year=1956|section=part 2 (Variety)|page=126|pageurl=https://archive.org/details/introductiontocy00ashb/page/126/mode/1up|oclc=438787633|passage=The word ''variety'', in relation to a set of distinguishable elements, will be used to mean either (i) the number of distinct elements, or (ii) the logarithm to the base 2 of the number, the context indicating the sense used.}}</ref>\n\n{{col-top|2|cog}}\n* {{cog|gl|variedade|t=variety}}\n* {{cog|it|varietà|t=difference; variety}}\n* {{cog|pt|variedade|t=variety}}\n* {{cog|es|variedad|t=breed; variety}}\n{{col-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/variety",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "variation",
    "surface": "variation",
    "ipa": {
      "uk": "/ˌvɛəɹɪˈeɪʃn̩/",
      "us": "/ˌvɛəɹiˈeɪʃn̩/"
    },
    "pos": "n",
    "rootIds": [
      "vari"
    ],
    "cefr": "B1",
    "frequencyRank": 5100,
    "difficulty": 2,
    "gloss": "变化，变动；变奏",
    "decomposition": [
      {
        "form": "vari",
        "lemma": "vario",
        "type": "root",
        "lang": "latin",
        "coreImage": "变化·多样"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（行为、结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "改变这一行为及其结果"
      }
    ],
    "morphemeGloss": "vari-（varius/variare 的词干）+ -ation（-ātiō 行为与结果名词尾）：发生改变的过程或结果 → 变化、变动；对原主题进行的改编 → 变奏",
    "mnemonic": "同一段旋律被改编成慢板、爵士和电子三版——主题还在，但每次都被“改一次”，那一版就是 variation",
    "examples": [
      {
        "en": "A small variation in temperature can change how the dough rises.",
        "zh": "温度的微小变化就能改变面团发酵的方式。"
      }
    ],
    "collocations": [
      "a variation on a theme",
      "seasonal variation",
      "genetic variation"
    ],
    "synonyms": [
      "change",
      "fluctuation",
      "alteration",
      "deviation"
    ],
    "antonyms": [
      "constancy",
      "stability"
    ],
    "cognates": [
      "various",
      "variety",
      "variable",
      "variegate"
    ],
    "irregularities": [
      "root-teaching-required：variation 是 vario「变化·多样」根 B1 名词入口——vari- + -ation 把“改变”变成可观察的过程或结果，学生由此看到天气、价格、旋律都能做一次“变”，再进 various / variety / variable / variegate 就能把不同形态归到同一根下。",
      "词源引文：variation 经中古法语 variation、拉丁 variātiō，cache 明写 affix vary + -ation，构成“变化的行为或结果”。",
      "术语边界：variation 可指科学与统计中的“变异、波动”，也可指艺术上的“变奏、改编”；两义共享“从原样偏离一点”的核心，不要只背“变化”。",
      "形近辨析：variation 是“发生了变化的实例或过程”，variety 是“有多种不同种类”，一个讲偏离，一个讲集合。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'variation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|frm|variation}}, from {{uder|en|fro|variacion}}, from {{uder|en|la|variātiō}}, from {{affix|en|vary|-ation}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/variation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "variable",
    "surface": "variable",
    "ipa": {
      "uk": "/ˈvɛə.ɹi.ə.bl̩/",
      "us": "/ˈvæɹ.i.ə.bl̩/"
    },
    "pos": "adj",
    "rootIds": [
      "vari"
    ],
    "cefr": "B2",
    "frequencyRank": 3600,
    "difficulty": 2,
    "gloss": "易变的，多变的；可变的",
    "decomposition": [
      {
        "form": "vari",
        "lemma": "vario",
        "type": "root",
        "lang": "latin",
        "coreImage": "变化·多样"
      },
      {
        "form": "able",
        "lemma": "-ābilis（能够…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能够发生改变的"
      }
    ],
    "morphemeGloss": "vari-（varius/variare 的词干）+ -able（-ābilis 能够…的）：能够发生改变的 → 可变的；自身经常发生改变的 → 易变的、多变的",
    "mnemonic": "导航软件把到达时间标成“约 25 分钟”，随后又跳到 40 分钟——这个数字就是 variable，一会儿这样、一会儿那样",
    "examples": [
      {
        "en": "The time required for delivery is variable, so the courier gives customers a wide window.",
        "zh": "送货所需时间不稳定，所以快递员给客户一个较宽的时间段。"
      }
    ],
    "collocations": [
      "a variable speed",
      "variable weather",
      "a variable in an experiment"
    ],
    "synonyms": [
      "changeable",
      "unpredictable",
      "shifting",
      "inconsistent"
    ],
    "antonyms": [
      "constant",
      "fixed",
      "stable"
    ],
    "cognates": [
      "various",
      "variety",
      "variation",
      "variegate"
    ],
    "irregularities": [
      "root-teaching-required：variable 是 vario「变化·多样」根 B2 形容词入口——vari- + -able(-ābilis 能够…的) 把“变化”转成属性，学生由此抓住 variable = 可以变或经常变，再进 various / variety / variation / variegate 就能把“状态、数量、颜色”都接回同一根。",
      "词源引文：variable < 中古英语 variable < 古法语，来自拉丁 variāre「to change」、varius「different, various」，cache 明写英语构词 vary + able。",
      "术语边界：台账 pos=adj，故教学先取形容词义“易变的、可变的”；实验语境中“变量”是同一拼写作名词的延伸，不能据此把台账 pos 改成 n。",
      "形近辨析：variable 是“会变化的属性”，variation 是“已经发生的变化”，variety 是“多种类别”；三者共用 vari-，但词尾分别锁定形容词、变化结果、集合。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'variable'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed into {{inh|en|enm|-}} in the 14th century from {{der|en|fro|variable}}, from {{der|en|la|variare|t=to change}}, from {{m|la|varius|t=different, various}}. Equates to [[Wikipedia:English language|English]] {{suf|en|vary|able}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/variable",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "variegate",
    "surface": "variegate",
    "ipa": {
      "uk": "/ˈvɛɹiəɡeɪt/",
      "us": "/ˈvɛɹiəˌɡeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "vari"
    ],
    "cefr": "C2",
    "frequencyRank": 62000,
    "difficulty": 3,
    "gloss": "使成杂色；使多样化",
    "decomposition": [
      {
        "form": "variegat",
        "lemma": "vario",
        "type": "root",
        "lang": "latin",
        "coreImage": "变化·多样"
      },
      {
        "form": "e",
        "lemma": "-ēre（使动词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使事物呈现多种样子"
      }
    ],
    "morphemeGloss": "variegat-（variegāre，varius「various」+ agere「make, do」）+ -e（动词收尾）：使某物拥有多种颜色或形态 → 使成杂色；使内容、形式不再单一 → 使多样化",
    "mnemonic": "画家用金粉在蓝裙上点出星斑，原本单色的布料立刻有了层次——把“多种样子”做进同一件东西，就是 variegate",
    "examples": [
      {
        "en": "Morning shadows variegate the courtyard with shifting bands of light.",
        "zh": "晨光的影子给庭院染上一道道明暗交错的色带。"
      }
    ],
    "collocations": [
      "a variegated leaf",
      "variegate a design",
      "variegated forms of expression"
    ],
    "synonyms": [
      "diversify",
      "mottle",
      "motley",
      "enrich"
    ],
    "antonyms": [
      "unify",
      "standardize"
    ],
    "cognates": [
      "various",
      "variety",
      "variation",
      "variable"
    ],
    "irregularities": [
      "词源引文：variegate < 拉丁 variegāre「to make of various sorts or colors」，cache 明写 varius「various」+ agere「to make, do」，故词根回指 vario。",
      "术语边界：variegate 是较正式、文学化的 C2 动词，常见对象是叶子、庭院、图案、作品或表达方式；日常说“颜色很多”通常用 colorful 或 have various colors。",
      "形近辨析：variegated（杂色的、有斑纹的）是常见形容词，variegate 是其动词形式；与 variable(易变的) 只共享 vari-，不共享“随时改变”的词义。",
      "词频注记：frequencyRank 62000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'variegate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la-lat:variegō|tree=1}}\nFrom {{bor|en|la-lat|variego|variegāre|to make of various sorts or colors}}, from {{der|en|la|varius||various}} + {{m|la|ago|agere|to make, do}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/variegate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tumor",
    "surface": "tumor",
    "ipa": {
      "uk": "/tjuː.mə/",
      "us": "/tuː.məɹ/"
    },
    "pos": "n",
    "rootIds": [
      "tum"
    ],
    "cefr": "B2",
    "frequencyRank": 6200,
    "difficulty": 2,
    "gloss": "肿瘤；肿块",
    "decomposition": [
      {
        "form": "tum",
        "lemma": "tumeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "肿胀·隆起"
      },
      {
        "form": "or",
        "lemma": "-or（名词尾，表示状态或结果）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "鼓起来的组织团块"
      }
    ],
    "morphemeGloss": "tum-（tumeō「bulge, swell」的词干）+ -or（名词尾）：鼓起、肿起来的状态及其结果 → 肿胀形成的团块 → 肿瘤、肿块",
    "mnemonic": "体检报告的影像上出现一个不正常的白点，医生说它鼓出了周围组织——那团“不该隆起的肉”，就是 tumor",
    "examples": [
      {
        "en": "The surgeon removed the tumor during a routine operation that lasted two hours.",
        "zh": "外科医生在一次持续两小时的常规手术中切除了肿瘤。"
      }
    ],
    "collocations": [
      "a brain tumor",
      "a malignant tumor",
      "remove a tumor"
    ],
    "synonyms": [
      "growth",
      "neoplasm",
      "mass",
      "lesion"
    ],
    "antonyms": [],
    "cognates": [
      "tumultuous",
      "tumid",
      "tumescence",
      "tumulus"
    ],
    "irregularities": [
      "root-teaching-required：tumor 是 tumeo「肿胀·隆起」根 B2 名词入口——tum- + -or 把“肿起来的状态”凝成具体团块，学生由此抓住 tum- = 鼓起，再进 tumid(鼓胀的)、tumescence(开始肿胀的过程)、tumulus(鼓起的墓丘)、tumultuous(人心如潮鼓胀般喧闹) 就有共同抓手。",
      "词源引文：tumor < 中古英语 tumour < 古法语，来自拉丁 tumor「swelling」，由 tumeō「bulge, swell」派生；cache 明写与 thumb 同属同一印欧词根传统。",
      "术语边界：医学语境中 tumor 常译“肿瘤”，但良性肿块也可叫 tumor；不要把该词自动理解为 cancer。英式拼写 tumour，台账表面保持美式 tumor。",
      "词频注记：frequencyRank 6200 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tumor'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*tewh₂-}}\nFrom {{inh|en|enm|tumour}}, from {{der|en|fro|tumour}}, from {{der|en|la|tumor|t=swelling}}, from {{m|la|tumeō|t=bulge, swell|pos=verb}}, from {{der|en|itc-pro|*tumēō}}, from {{der|en|ine-pro|*tewh₂-|t=to swell}}. Related to {{cog|en|thumb}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/tumor",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tumultuous",
    "surface": "tumultuous",
    "ipa": {
      "uk": "/tjʊˈmʌl.tjʊ.əs/",
      "us": "/tuˈmʌl.t͡ʃu.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "tum"
    ],
    "cefr": "C1",
    "frequencyRank": 15200,
    "difficulty": 3,
    "gloss": "骚乱的；喧闹的；动荡的",
    "decomposition": [
      {
        "form": "tum",
        "lemma": "tumeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "肿胀·隆起"
      },
      {
        "form": "ultuous",
        "lemma": "-tus + -ōsus（充满…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满鼓动与骚动的"
      }
    ],
    "morphemeGloss": "tum-（tumeō 派生的 tumultus「骚动、喧闹」词干）+ -ultuous（-ōsus“充满…”形容词尾）：充满群体性的鼓动与骚动 → 骚乱的、喧闹的；局势像反复鼓起的浪一样不稳定 → 动荡的",
    "mnemonic": "球场终场哨响，看台像一口沸腾的锅，助威声和脚步声一起向上鼓——那种满场都在“鼓动”的场面，就是 tumultuous",
    "examples": [
      {
        "en": "After the announcement, a tumultuous crowd gathered outside the city hall.",
        "zh": "公告发布后，一群喧闹的人聚集在市政厅外。"
      }
    ],
    "collocations": [
      "a tumultuous crowd",
      "a tumultuous period",
      "tumultuous applause"
    ],
    "synonyms": [
      "turbulent",
      "uproarious",
      "chaotic",
      "violent"
    ],
    "antonyms": [
      "calm",
      "peaceful",
      "orderly"
    ],
    "cognates": [
      "tumor",
      "tumid",
      "tumescence",
      "tumulus"
    ],
    "irregularities": [
      "词源引文：tumultuous < 中古法语 tumultueux < 拉丁 tumultuōsus「restless, turbulent」，来自 tumultus「disturbance, uproar, violent commotion」+ -ōsus；cache 明写“充满、易有…”。",
      "术语边界：tumultuous 可形容人群、声音、掌声，也可形容历史时期、感情或生活经历的动荡；“大声”只是其中一个侧面，“像鼓动般不稳定”才是词根抓手。",
      "形近辨析：tumultuous 与 tumult(骚动、喧闹) 同源，前者是“充满骚动的”；不要因拼写长就把它等同于 tumor 的医学义。",
      "词根纪律：本词 root morpheme 只标 tum-，-ultuous 是派生后缀的词尾展开，不能把它再拆成第二个 root。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tumultuous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*tewh₂-}}\nFrom {{der|en|fro|tumultuous}} (modern {{cog|fr|tumultueux}}), from {{der|en|la|tumultuōsus||restless, turbulent}}, from {{m|la|tumultus||disturbance, uproar, violent commotion, tumult; agitation, disturbance, excitement}}<ref>{{R:OED Online|part of speech=adj|code=207411|date=1915}}</ref> + {{m|la|-ōsus|pos=''suffix meaning ‘full of, prone to’ forming adjectives from nouns''}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/tumultuous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tumid",
    "surface": "tumid",
    "ipa": {
      "uk": "/ˈtjuːmɪd/",
      "us": "/ˈtuːmɪd/"
    },
    "pos": "adj",
    "rootIds": [
      "tum"
    ],
    "cefr": "C2",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "肿胀的；（文体）浮夸的",
    "decomposition": [
      {
        "form": "tumid",
        "lemma": "tumeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "肿胀·隆起"
      }
    ],
    "morphemeGloss": "tumid-（tumidus「swollen」的词干）：像组织鼓起来一样隆起 → 肿胀的；文字被辞藻撑得鼓起来、失去紧凑 → 浮夸的",
    "mnemonic": "一段演讲堆满华丽比喻，读起来却像被吹胀的气球，轻而空——文字“肿”起来，就是 tumid prose",
    "examples": [
      {
        "en": "The critic called the poet's later style tumid because its images were swollen with ornament.",
        "zh": "评论家认为这位诗人后期的风格浮夸，因为其意象被装饰撑得臃肿。"
      }
    ],
    "collocations": [
      "tumid lips",
      "tumid prose",
      "a tumid style"
    ],
    "synonyms": [
      "swollen",
      "puffy",
      "bombastic",
      "inflated"
    ],
    "antonyms": [
      "compact",
      "plain",
      "concise"
    ],
    "cognates": [
      "tumor",
      "tumultuous",
      "tumescence",
      "tumulus"
    ],
    "irregularities": [
      "词源引文：tumid < 拉丁 tumidus，cache 直接标为 “swollen”，而 tumidus 与 tumeō 同族；故 lemma 回指 tumeo。",
      "术语边界：医学或生理语境中 tumid 是“肿胀的”；文学批评语境中指“浮夸的、臃肿的”，核心隐喻是文字像肿块一样被撑大，不是“重要的”或“美丽的”。",
      "语域注记：C2 正式书面词，口语中表达“浮夸”更常用 pompous 或 overblown；例句放在评论家评诗的语域，避免误当日常“胖”。",
      "词频注记：frequencyRank 70000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tumid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:tumidus<t:swollen>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/tumid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tumescence",
    "surface": "tumescence",
    "ipa": {
      "uk": "/tjuːˈmɛsəns/",
      "us": "/tjuːˈmɛsəns/"
    },
    "pos": "n",
    "rootIds": [
      "tum"
    ],
    "cefr": "C2",
    "frequencyRank": 85000,
    "difficulty": 3,
    "gloss": "肿胀，肿起过程",
    "decomposition": [
      {
        "form": "tumesc",
        "lemma": "tumeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "肿胀·隆起"
      },
      {
        "form": "ence",
        "lemma": "-ēscō + -entia（开始…的过程名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "开始鼓起来的过程"
      }
    ],
    "morphemeGloss": "tumesc-（tumēscō「begin to swell」的词干，tumeō + -ēscō 开始体）+ -ence（过程名词尾）：开始鼓起来的过程 → 肿胀、肿起",
    "mnemonic": "花苞在清晨慢慢鼓胀，细胞吸足水后把萼片撑开——“从平到鼓”的那段时间，就是 tumescence",
    "examples": [
      {
        "en": "The botanist photographed the bud's tumescence as its cells gradually took up water.",
        "zh": "植物学家拍摄了花苞逐渐吸水鼓胀的过程。"
      }
    ],
    "collocations": [
      "the tumescence of a bud",
      "observe tumescence",
      "gradual tumescence"
    ],
    "synonyms": [
      "swelling",
      "engorgement",
      "inflation",
      "bloating"
    ],
    "antonyms": [
      "deflation",
      "contraction"
    ],
    "cognates": [
      "tumor",
      "tumultuous",
      "tumid",
      "tumulus"
    ],
    "irregularities": [
      "词源引文：tumescence < 法语 tumescence，来自拉丁 tumescēns「swelling」，是 tumēscō「begin to swell」的现在分词；cache 明写 tumeō + inchoative suffix -ēscō。",
      "术语边界：tumescence 是正式、技术性的过程名词，既可用于植物、组织的生理鼓胀，也可用于文学或医学描述；它强调“正在开始肿起来”，不是肿瘤这个结果。",
      "形近辨析：tumescence 与 tumid 都来自 tumeō，但 -ence 是“过程”，-id 是“状态”；tumescence 不是 tumor 的同义词。",
      "词频注记：frequencyRank 85000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tumescence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*tewh₂-}}\nFirst attested 1725, from {{bor|en|fr|tumescence}}, from {{der|en|la|tumescēns|t=swelling}}, present participle of {{m|la|tumēscō|t=to begin to swell}}, from {{m|la|tumeō|t=to swell}} + {{m|la|-ēscō|pos=incohative suffix}} ({{cog|en|-esce}}, in this form {{af|en|-escence}}),<ref>{{R:Online Etymology Dictionary}}</ref> stem from {{der|en|ine-pro|*tum-éh₁-|t=to be swelling}}, stative stem of {{m|ine-pro|*tum-|t=to swell}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/tumescence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tumulus",
    "surface": "tumulus",
    "ipa": {
      "uk": "/ˈtjuːmjələs/",
      "us": "/ˈtuːmjələs/"
    },
    "pos": "n",
    "rootIds": [
      "tum"
    ],
    "cefr": "C2",
    "frequencyRank": 92000,
    "difficulty": 3,
    "gloss": "坟冢；古墓丘",
    "decomposition": [
      {
        "form": "tumul",
        "lemma": "tumeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "肿胀·隆起"
      },
      {
        "form": "us",
        "lemma": "-ulus（小…名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一块隆起的小土堆"
      }
    ],
    "morphemeGloss": "tumul-（tumulus「mound, hill」，与 tumeō 同族）+ -us（名词尾）：像土地鼓起一样的土丘 → 坟冢、古墓丘",
    "mnemonic": "田野中央隆起一座覆满青草的圆丘，下面埋着青铜器——大地“肿”出的那一小块，就是 tumulus",
    "examples": [
      {
        "en": "Archaeologists dated the earthen tumulus to the Bronze Age and left its stone chamber untouched.",
        "zh": "考古学家将这座土丘墓定年为青铜时代，并保持其石室原状。"
      }
    ],
    "collocations": [
      "an ancient tumulus",
      "burial tumulus",
      "a mound-shaped tumulus"
    ],
    "synonyms": [
      "barrow",
      "burial mound",
      "kurgan",
      "cairn"
    ],
    "antonyms": [
      "plain",
      "depression"
    ],
    "cognates": [
      "tumor",
      "tumultuous",
      "tumid",
      "tumescence"
    ],
    "irregularities": [
      "词源引文：tumulus < 拉丁 tumulus「mound, hill」，cache 明写来自 tumeō「to swell」；故本词是“土地隆起”的考古学术语。",
      "术语边界：tumulus 特指人工堆筑的墓丘或自然圆丘状土堆，archaeological register；不要用它泛指所有 hill，也不要把 tombstone 与 tumulus 混同。",
      "形近辨析：tumulus 与 tumor 都含 tum-，一个是鼓起的组织团块，一个是鼓起的土丘；词尾 -ulus 的“小土堆”是本条教学抓手。",
      "词频注记：frequencyRank 92000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tumulus'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*tewh₂-}}\nFrom {{uder|en|la|tumulus||mound, hill}}, from {{m|la|tumeō||to swell}}. {{doublet|en|tombolo}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/tumulus",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "contrite",
    "surface": "contrite",
    "ipa": {
      "uk": "/kənˈtɹaɪt/",
      "us": "/kənˈtɹaɪt/"
    },
    "pos": "adj",
    "rootIds": [
      "ter"
    ],
    "cefr": "C1",
    "frequencyRank": 28500,
    "difficulty": 3,
    "gloss": "悔悟的，痛悔的",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-/com-（一起、彻底）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把自尊反复磨碎"
      },
      {
        "form": "trit",
        "lemma": "tero / tritus",
        "type": "root",
        "lang": "latin",
        "coreImage": "磨·损耗",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "con-（彻底、一起）+ trit-（contrītus，conterō「grind to pieces」的分词词干）：把自己的骄傲和过错反复磨碎 → 悔悟的、痛悔的",
    "mnemonic": "赛后更衣室里，队长承认是自己判断失误，声音低得像被砂纸磨过——那种被自责磨掉锋芒的悔意，就是 contrite",
    "examples": [
      {
        "en": "She gave a contrite apology and immediately changed the schedule that had upset her staff.",
        "zh": "她诚恳痛悔地道歉，并立即调整了让员工不安的排班。"
      }
    ],
    "collocations": [
      "a contrite apology",
      "a contrite smile",
      "remain contrite"
    ],
    "synonyms": [
      "remorseful",
      "penitent",
      "repentant",
      "sorry"
    ],
    "antonyms": [
      "unrepentant",
      "defiant"
    ],
    "cognates": [
      "trite",
      "attrition",
      "contrition",
      "detritus"
    ],
    "irregularities": [
      "词源引文：contrite < 中古英语 contrit < 古法语 contrit < 拉丁 contrītus，字面为 “ground to pieces”，是 conterō「grind, bruise」的完成分词；cache 明写 con- + terō「rub, wear away」。",
      "术语边界：contrite 不只是说 sorry，而是因认识过错而“被自责磨碎”的深层悔悟；语气比 regretful 更正式，常与 apology、voice、look 搭配。",
      "词根纪律：池 0，本词为台账 FALLBACK_ROOTS 登记的 Claude 补词；deter 虽含 ter-，但已被既有词条占用，不在本组。",
      "词频注记：frequencyRank 28500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'contrite'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:contrit<ety:bor<fro:contrit<ety:der<la:contrītus>>>>|tree=1}}\n{{root|en|ine-pro|*terh₁-}}\nFrom {{inh|en|enm|contrit}}, from {{der|en|fro|contrit}}, from {{der|en|la|contrītus|lit=ground to pieces}}, perfect passive participle of {{m|la|conterō||grind, bruise}}, from {{m|la|con-}} + {{m|la|terō||rub, wear away}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/contrite",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "trite",
    "surface": "trite",
    "ipa": {
      "uk": "/tɹaɪt/",
      "us": "/tɹaɪt/"
    },
    "pos": "adj",
    "rootIds": [
      "ter"
    ],
    "cefr": "C1",
    "frequencyRank": 16400,
    "difficulty": 2,
    "gloss": "陈腐的，老生常谈的",
    "decomposition": [
      {
        "form": "trit",
        "lemma": "tero / tritus",
        "type": "root",
        "lang": "latin",
        "coreImage": "磨·损耗",
        "stemVariant": "participle"
      },
      {
        "form": "e",
        "lemma": "-e（拉丁分词词尾的英语化）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被磨旧的样子"
      }
    ],
    "morphemeGloss": "trit-（trītus，terō「wear away」的完成分词）+ -e（词尾）：话说得太多、像被反复摩擦而磨旧 → 陈腐的、老生常谈的",
    "mnemonic": "毕业典礼上又响起“follow your dreams”，台下学生提前替演讲者补完下一句——被磨得没有新意的话，就是 trite",
    "examples": [
      {
        "en": "The ending felt trite because the audience had heard the same moral in three other films.",
        "zh": "这个结局显得陈腐，因为观众已在另外三部电影里听过同样的道理。"
      }
    ],
    "collocations": [
      "a trite phrase",
      "a trite observation",
      "sound trite"
    ],
    "synonyms": [
      "banal",
      "hackneyed",
      "clichéd",
      "stale"
    ],
    "antonyms": [
      "original",
      "fresh",
      "novel"
    ],
    "cognates": [
      "contrite",
      "attrition",
      "contrition",
      "detritus"
    ],
    "irregularities": [
      "词源引文：trite < 拉丁 trītus，terō「to wear away, wear out」的完成分词；cache 明写 used so many times that it is commonplace，与“磨旧”完全对应。",
      "术语边界：trite 修饰 word / phrase / idea / ending，重点是“使用过度而失去效力”，不是单纯“错误的”或“无聊的”；后者可用 wrong / boring。",
      "形近辨析：trite 与 contrite 共享 trit-，但 contrite 是“把自己磨碎的悔悟”，trite 是“把话说磨旧的陈腐”；词根相同，语义对象不同。",
      "词根纪律：本词为机械池 0 后登记的 Claude 补词，依 trītus 磨损义入选；不把 deter 重新选回。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trite'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*terh₁-}}\n{{ety|en|id=worn out|:uder|la:trītus}}\nFrom {{uder|en|la|trītus|t=worn out}}, perfect passive participle of {{m|la|terō|t=to wear away, wear out}}.\n\n====Adjective====\n{{en-adj|er}}\n\n# {{lb|en|often in reference to a word or phrase}} used so many times that it is [[commonplace]], or no longer [[interesting]] or [[effective]]; worn out, [[hackneyed]].\n#: {{syn|en|banal|clichéd|played out|Thesaurus:hackneyed}}\n#* {{quote-book|en|year=1897|author=W. B. Kimberly|title=History of West Australia : A Narrative of Her Past together with Biographies of Her Leading Men\n|passage=It is a '''trite''' saying in a young country that anyone starting out in life with the determination to become wealthy will have his wish gratified.}}\n#* {{quote-book|en|author=Anthony Bergin|chapter=The High Seas Regime – Pacific Trends and Developments|editors=[[w:James Crawford (jurist)|James Crawford]]; Donald R. Rothwell|title=The Law of the Sea in the Asian Pacific Region: Developments and Prospects|location=Dordrecht|publisher=w:Martinus Nijhoff Publishers|year=1994|page=183|isbn=978-0-7923-2742-4|passage=It is '''trite''' history&nbsp;– and '''trite''' law&nbsp;– to say that the law of the sea since that time [World War II] reflects a history of coastal State expansion.}}\n#* {{RQ:NYT|author=w:Michiko Kakutani|date=Nov. 2, 1999|title=Books of The Times: A Single Girl Takes On the California Frontier|titleurl=https://www.nytimes.com/1999/11/02/books/books-of-the-times-a-single-girl-takes-on-the-california-frontier.html|section=E|page=7|text=Her people are equally simplistic and '''trite''': evil outlaws, greedy opportunists and whores with hearts of gold.}}\n#* {{quote-web|en|year=2007|author=Danielle Corsetto|title=Girls with Slingshots: 267|site=girlswithslingshots.com|url=http://www.girlswithslingshots.com/comic/gws267/\n|passage=McPedro the cactus: How to woo a woman! On yehr fahrst date, don’t bring her cut flowers! That’s inhumane! And '''trite'''!}}\n#* {{RQ:Guardian|date=4-3-2025|author=Marina Hyde|url=https://www.theguardian.com/commentisfree/2025/mar/04/meghan-markle-art-political-cultural-duchess-of-sussex-with-love-meghan|title=It’s With Love, Meghan – not just a TV show but a landmark piece of art. And not in a good way|text=This show is sensationally absurd and '''trite''', and if you watch it, you know it.|archiveurl=https://web.archive.org/web/20261016124228/https://www.theguardian.com/commentisfree/2025/mar/04/meghan-markle-art-political-cultural-duchess-of-sussex-with-love-meghan|archivedate=16 October 2026}}\n# {{lb|en|legal}} So well {{l|en|established#Adjective}} as to be beyond debate: ''trite [[law]]''.\n#* '''2017''', Ontario Superior Court of Justice, [http://canlii.ca/t/h3g10 ''Taucar v Human Rights Tribunal of Ontario'', 2017 ONSC 2604]:\n#*: It is '''trite''' to say that the mere fact that a decision does not favour the applicant or that the applicant disagrees with the decision does not establish that the decision is tainted with bias.\n\n=====Derived terms=====\n{{col|en|tritely|triteness|tritish|untrite\n|trite law}}\n\n=====Translations=====\n{{trans-top-also|used so many times that it is commonplace, or no longer interesting or effective|hackneyed|worn-out|stereotyped|trivial}}\n* Bulgarian: {{t+|bg|изтъркан}}, {{t+|bg|банален}}\n* Chinese:\n*: Mandarin: {{t+|cmn|陳腐}}, {{t+|cmn|平凡}}\n* Czech: {{t+|cs|banální}}, {{t|cs|otřelý}}, {{t|cs|otřepaný|m}}, {{t|cs|vyčpělý|m}}\n* Dutch: {{t+|nl|afgezaagd}}, {{t+|nl|banaal}}, {{t+|nl|versleten}}\n* Finnish: {{t+|fi|banaali}}, {{t+|fi|kulunut}}, {{t+|fi|lattea}}\n* French: {{t+|fr|banal}}, {{t+|fr|éculé}}, {{t+|fr|trivial}}\n* German: {{t+|de|abgedroschen}}, {{t+|de|banal}}, {{t+|de|nichtssagend}}, {{t+|de|platt}}\n* Greek: {{t+|el|κοινότοπος|m}}, {{t+|el|τετριμμένος|m}}\n* Hungarian: {{t+|hu|banális}}, {{t+|hu|elcsépelt}}, {{t+|hu|elkoptatott}}\n* Ido: {{t+|io|triviala}}\n* Irish: {{t|ga|seanchaite}}\n* Japanese: {{t+|ja|ありふれた|tr=arifureta}}, {{t+|ja|陳腐|tr=ちんぷな, chinpu-na|alt=陳腐な}}\n* Manx: {{t|gv|ceaut}}, {{t|gv|shenn-cheaut}}\n* Norwegian: {{t|no|trivielt}}\n* Portuguese: {{t+|pt|banal}}, {{t+|pt|gasto}}\n* Russian: {{t+|ru|бана́льный}}, {{t+|ru|изби́тый}}, {{t+|ru|шабло́нный}}, {{t+|ru|зата́сканный}}\n* Scottish Gaelic: {{t|gd|lom}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|ба̀на̄лан}}, {{t|sh|излизан}}, {{t|sh|о̀тр̄ца̄н}}\n*: Latin: {{t+|sh|bànālan}}, {{t+|sh|izlizan}}, {{t+|sh|òtr̄cān}}\n* Slovene: {{t|sl|zguljen}}\n* Spanish: {{t+|es|manido}}, {{t+|es|tópico}}, {{t+|es|trillado}}\n* Swedish: {{t+|sv|banal}}, {{t+|sv|sliten}}, {{t+|sv|trivial}}, {{t+|sv|utnött}}, {{t+|sv|utsliten}}\n* Ukrainian: {{t+|uk|банальний|m}}, {{t|uk|стоптаний|m}}, {{t|uk|заїжджений|m}}\n{{trans-bottom}}\n\n====See also====\n* {{l|en|cliché}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/trite",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "attrition",
    "surface": "attrition",
    "ipa": {
      "uk": "/əˈtɹɪʃn̩/",
      "us": "/əˈtɹɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "ter"
    ],
    "cefr": "C1",
    "frequencyRank": 13600,
    "difficulty": 3,
    "gloss": "消耗，损耗；消耗战",
    "decomposition": [
      {
        "form": "at",
        "lemma": "ad-（向、朝）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "反复朝目标摩擦"
      },
      {
        "form": "trit",
        "lemma": "tero / tritus",
        "type": "root",
        "lang": "latin",
        "coreImage": "磨·损耗",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-tiō（行为、过程名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "摩擦造成的过程"
      }
    ],
    "morphemeGloss": "at-（ad- 的同化形式“朝向”）+ trit-（atterō「rub against / wear」的分词词干）+ -ion：持续朝目标摩擦、一点点磨掉 → 消耗、损耗；靠持续消耗而非决战取胜 → 消耗战",
    "mnemonic": "两支队伍都不主动进攻，只是每天互相逼抢，直到一方的体力先被磨光——这种“磨到对方垮”的比赛方式，就是 attrition",
    "examples": [
      {
        "en": "The company faced months of attrition as rising costs gradually reduced its profit margin.",
        "zh": "由于成本上升逐渐压缩利润，这家公司面临数月的持续消耗。"
      }
    ],
    "collocations": [
      "a war of attrition",
      "employee attrition",
      "market attrition"
    ],
    "synonyms": [
      "erosion",
      "wear",
      "depletion",
      "whittling"
    ],
    "antonyms": [
      "growth",
      "reinforcement"
    ],
    "cognates": [
      "contrite",
      "trite",
      "contrition",
      "detritus"
    ],
    "irregularities": [
      "词源引文：attrition < 中古英语 attricion < 中古法语 attrition，来自拉丁 attrītiō「a rubbing against」，由 attrītus、atterō 派生；cache 明写 ad- to/towards + terō to rub。",
      "术语边界：attrition 的现代英语常见义是“消耗、损耗”，a war of attrition 尤指不求速胜、以资源和人员持续减少拖垮对方；HR 语境 employee attrition 指人员流失。",
      "术语分叉：神学语境中 attrition 可指“因害怕惩罚而生的不完全痛悔”，与 contrition(因爱与悔罪而生的完全痛悔) 相对；该义属专业术语，不能覆盖一般“消耗”义。",
      "词根纪律：本词为机械池 0 后登记的 Claude 补词；root morpheme 只标 trit-，ad- 因同化写作 at-。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'attrition'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*terh₁-}}\n{{etydate|15th century}}, from {{inh|en|enm|attricion}}, {{m|enm|attricioun}}, from {{der|en|frm|attricion}}, {{m|frm|attrition}} and its etymon, {{der|en|la|attrītiō|t=a rubbing against}}, from the verb {{m|la|attrītus}}, past participle of {{m|la|atterō|t=to wear}}, from {{compound|la|ad-|t1=to, towards|terō|t2=to rub|nocat=1}}.<ref>{{R:MED Online|entry=attriciǒun|pos=n|id=MED2951}}</ref><ref>{{R:OED Online|pos=n|id=6656768593}}</ref> {{surf|en|attrit|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/attrition",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "contrition",
    "surface": "contrition",
    "ipa": {
      "uk": "/kənˈtɹɪʃən/",
      "us": "/kənˈtɹɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "ter"
    ],
    "cefr": "C1",
    "frequencyRank": 39200,
    "difficulty": 3,
    "gloss": "痛悔，忏悔",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-/com-（一起、彻底）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把过错彻底磨碎"
      },
      {
        "form": "trit",
        "lemma": "tero / tritus",
        "type": "root",
        "lang": "latin",
        "coreImage": "磨·损耗",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-tiō（状态、行为名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "痛悔这一内心状态"
      }
    ],
    "morphemeGloss": "con-（彻底）+ trit-（contrītiō，conterō 的分词词干）+ -ion：把自己磨碎的悔罪状态 → 痛悔、忏悔",
    "mnemonic": "忏悔室里，当事人说完最后一句后沉默良久——不是找借口，而是让骄傲像石块一样被磨成粉末，那种状态就是 contrition",
    "examples": [
      {
        "en": "Her letter expressed genuine contrition without asking the board to ignore the evidence.",
        "zh": "她的信表达了真诚的痛悔，并没有要求董事会无视证据。"
      }
    ],
    "collocations": [
      "show contrition",
      "an act of contrition",
      "deep contrition"
    ],
    "synonyms": [
      "remorse",
      "penitence",
      "repentance",
      "compunction"
    ],
    "antonyms": [
      "impenitence",
      "defiance"
    ],
    "cognates": [
      "contrite",
      "trite",
      "attrition",
      "detritus"
    ],
    "irregularities": [
      "词源引文：contrition < 中古法语 contriciun，来自拉丁 contrītiō；cache 给出的借用链与 contrite 的 contrītus「ground to pieces」同族，故 lemma 回指 tero / tritus。",
      "术语边界：contrition 是正式、常带宗教或伦理色彩的“痛悔”，比 regret 更深，强调因真正认识过错而内心破碎；公共道歉中也可用，但语域偏书面。",
      "形近辨析：contrite 是形容词“痛悔的”，contrition 是名词“痛悔”；attrition 神学义是“不完全的痛悔”，contrition 才是完全、出于爱与悔罪的痛悔。",
      "词根纪律：原候选 triturate 因缺英语读音证据被台账废弃，换入 contrition；本词为机械池 0 后登记的 Claude 补词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'contrition'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fro|contriciun}} ({{cog|fr|contrition}}), from {{der|en|la|contrītiō}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/contrition",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "detritus",
    "surface": "detritus",
    "ipa": {
      "uk": "/dɪˈtɹaɪ.təs/",
      "us": "/ˈdɛ.tɹɪ.dɪs/"
    },
    "pos": "n",
    "rootIds": [
      "ter"
    ],
    "cefr": "C2",
    "frequencyRank": 41000,
    "difficulty": 3,
    "gloss": "岩屑，碎屑；损耗残余物",
    "decomposition": [
      {
        "form": "de",
        "lemma": "dē-（向下、离开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "被磨掉并落下的碎末"
      },
      {
        "form": "trit",
        "lemma": "tero / tritus",
        "type": "root",
        "lang": "latin",
        "coreImage": "磨·损耗",
        "stemVariant": "participle"
      },
      {
        "form": "us",
        "lemma": "-us（名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "磨下来的残留物"
      }
    ],
    "morphemeGloss": "de-（向下、离开）+ trit-（dētrītus，dēterō「rub away」的分词名词词干）+ -us：被磨掉、从主体脱落的残留物 → 岩屑、碎屑；损耗后的残渣 → 损耗残余物",
    "mnemonic": "山脚堆着被风化磨落的石片，游客走过时沙沙作响——山体被时间磨下来的部分，就是 detritus",
    "examples": [
      {
        "en": "After the storm, the riverbank was covered in branches, plastic and other detritus.",
        "zh": "暴风雨过后，河岸上堆满了树枝、塑料和其他碎屑。"
      }
    ],
    "collocations": [
      "rock detritus",
      "storm detritus",
      "the detritus of urban life"
    ],
    "synonyms": [
      "rubble",
      "debris",
      "fragments",
      "remains"
    ],
    "antonyms": [
      "whole",
      "source rock"
    ],
    "cognates": [
      "contrite",
      "trite",
      "attrition",
      "contrition"
    ],
    "irregularities": [
      "词源引文：detritus < 拉丁 dētrītus「(that which is) rubbed away」，来自 dēterō「rub away」；cache 明写 de- + terō，故 root morpheme 回指 tero / tritus。",
      "术语边界：地质学中 detritus 指岩石风化、侵蚀后形成的碎屑；广义可指任何损耗或混乱留下的残余物，如 storm detritus。C2 专业词，例句落在具体碎屑义。",
      "形近辨析：detritus 是“磨下来的固体残留”，不是 fluid(液体) 或 dust(细尘) 的自动同义词；它保留“从整体脱落”的词源意象。",
      "词根纪律：本词为机械池 0 后登记的 Claude 补词；与 detour、deter 只有表面部分相似，不跨根列 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'detritus'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{lbor|en|la|dētrītus||(that which is) rubbed away}}, from {{m|la|dēterō||rub away}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/detritus",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oxygen",
    "surface": "oxygen",
    "ipa": {
      "uk": "/ˈɒksɪd͡ʒən/",
      "us": "/ˈɑksɪd͡ʒən/"
    },
    "pos": "n",
    "rootIds": [
      "oxy"
    ],
    "cefr": "B1",
    "frequencyRank": 3100,
    "difficulty": 1,
    "gloss": "氧，氧气",
    "decomposition": [
      {
        "form": "oxy",
        "lemma": "ὀξύς",
        "type": "root",
        "lang": "greek",
        "coreImage": "尖锐·敏锐"
      },
      {
        "form": "gen",
        "lemma": "γένος（出生、产生）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被命名者认为能产生酸的物质"
      }
    ],
    "morphemeGloss": "oxy-（ὀξύς「sharp」）+ -gen（γένος「birth, formation」）：历史上被设想为“产生酸的尖锐物质” → 氧、氧气",
    "mnemonic": "急救护士把透明面罩扣在患者脸上，气泡顺着湿化瓶咕噜作响——那口看不见却维持生命的气体，就是 oxygen",
    "examples": [
      {
        "en": "Deep-sea divers carried extra tanks because the reef water held very little dissolved oxygen.",
        "zh": "深海潜水员携带了额外气瓶，因为礁石水域中溶解氧很少。"
      }
    ],
    "collocations": [
      "oxygen mask",
      "dissolved oxygen",
      "oxygen supply"
    ],
    "synonyms": [
      "O2",
      "oxidizer",
      "life-sustaining gas"
    ],
    "antonyms": [],
    "cognates": [
      "oxymoron",
      "paroxysm",
      "oxytone",
      "oxygenate"
    ],
    "irregularities": [
      "root-teaching-required：oxygen 是 ὀξύς「尖锐·敏锐」根 B1 名词入口——oxy- 历史上指“产生酸的尖锐物质”，学生由此看到“氧气”并非孤立科学词，而带着 ὀξύς 的尖锐命名故事，再进 oxygenate(供氧)、oxymoron(尖-钝并置)、paroxysm(突然尖锐加剧)、oxytone(末音节锐读) 就有共同抓手。",
      "词源引文：oxygen < 法语 oxygène，由 Lavoisier 命名，来自希腊 ὀξύς「sharp」+ γένος「birth」，cache 明写指其被认为在酸的形成中的作用。",
      "术语边界：台账 pos=n，取物质与气体义；oxygenate 是其动词化补词，不能因两者拼写相邻就把 oxygen 改成前缀。",
      "词频注记：frequencyRank 3100 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxygen'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=O2|:bor|fr:oxygène<id:oxygen>|tree=1}}\nBorrowed from {{bor|en|fr|oxygène}} (originally in the form ''principe oxygène'', a variant of ''principe oxigine'' ‘acidifying principle’, suggested by {{w|Lavoisier}}), from {{der|en|grc|ὀξύς|t=sharp}} + {{m|grc|γένος|t=birth}}, referring to oxygen's supposed role in the formation of acids. {{surf|+af|en|oxy-|-gen}}.\n{{root|en|ine-pro|*h₂eḱ-}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/oxygen",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oxymoron",
    "surface": "oxymoron",
    "ipa": {
      "uk": "/ɒksɪˈmɔːɹɒn/",
      "us": "/ˌɑksiˈmɔɹɑn/"
    },
    "pos": "n",
    "rootIds": [
      "oxy"
    ],
    "cefr": "C1",
    "frequencyRank": 22600,
    "difficulty": 3,
    "gloss": "矛盾修饰法；逆喻",
    "decomposition": [
      {
        "form": "oxy",
        "lemma": "ὀξύς",
        "type": "root",
        "lang": "greek",
        "coreImage": "尖锐·敏锐"
      },
      {
        "form": "moron",
        "lemma": "μωρός（迟钝、愚蠢）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与尖锐正面相撞的钝"
      }
    ],
    "morphemeGloss": "oxy-（ὀξύς「sharp」）+ -moron（μωρός「dull, foolish」）：尖锐与迟钝并置 → 字面“尖-钝”的矛盾组合 → 矛盾修饰法、逆喻",
    "mnemonic": "有人说“震耳欲聋的寂静”，你先皱眉又笑出来——两个相反的尖锐感觉被硬焊在一起，这就是 oxymoron",
    "examples": [
      {
        "en": "Calling the noisy silence in the empty library an oxymoron made the students laugh.",
        "zh": "把空荡图书馆里“嘈杂的寂静”称作矛盾修饰法，逗笑了学生们。"
      }
    ],
    "collocations": [
      "a deliberate oxymoron",
      "the phrase is an oxymoron",
      "use an oxymoron"
    ],
    "synonyms": [
      "contradiction in terms",
      "paradox",
      "self-contradiction"
    ],
    "antonyms": [],
    "cognates": [
      "oxygen",
      "paroxysm",
      "oxytone",
      "oxygenate"
    ],
    "irregularities": [
      "词源引文：oxymoron < 拉丁 oxymōrum，来自希腊 ὀξύμωρος，cache 明写 ὀξύς sharp + μωρός dull/stupid，字面 “sharp-dull”，并指出该词本身就是 oxymoron。",
      "术语边界：oxymoron 是修辞学术语，通常把两个语义相反的词紧贴成一个短语（deafening silence、bittersweet）；它不等于任意 paradox，后者可以是一整句看似矛盾却有深意的话。",
      "形近辨析：oxymoron 的第二个成分 μωρός 后来进入英语 moron，但本词教学重点是“尖 + 钝”的矛盾并置，不是“傻瓜”。",
      "词根纪律：oxymoron 与 oxygen 都含 oxy-，前者取比喻“尖”，后者取科学命名“产生酸的尖锐物”，rootMemory 分列两种故事。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxymoron'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etydate|17th century}}, noun use of 5th century {{bor|en|la|oxymōrum|pos=adj}}, neut. nom. form of {{m|la|oxymōrus|pos=adj}},<ref name=\"L+S\">{{R:la:L&S|oxymōrus|2=oxymorus}}</ref> from {{der|en|grc|ὀξύμωρος}}, compound of {{m|grc|ὀξύς||sharp, keen, pointed}}<ref>{{R:grc:LSJ|o)cu/s2|ὀξύς}}</ref> (English {{m|en|oxy-}}, as in {{m|en|oxygen}}) + {{m|grc|μωρός||dull, stupid, foolish}}<ref>{{R:grc:LSJ|mwro/s|μωρός}}</ref> (English {{m|en|moron||stupid person}}). Literally \"sharp-dull\", \"keen-stupid\", or \"pointed-foolish\"<ref name=\"LSJ\">{{R:grc:LSJ|o)cu/mwros|ὀξύμωρος}}</ref> – itself an '''oxymoron''', hence [[autological]]; compare {{m|en|sophomore|lit=wise fool}}, influenced by similar analysis. The compound form {{m|grc|ὀξύμωρον}} is not found in the extant Ancient Greek sources.<ref>[http://dictionary.oed.com/cgi/entry/50168789 OED]</ref>\n{{root|en|ine-pro|*h₂eḱ-}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/oxymoron",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "paroxysm",
    "surface": "paroxysm",
    "ipa": {
      "uk": "/ˈpæɹəksɪz(ə)m/",
      "us": "/ˈpɛɹəkˌsɪzəm/"
    },
    "pos": "n",
    "rootIds": [
      "oxy"
    ],
    "cefr": "C1",
    "frequencyRank": 48700,
    "difficulty": 3,
    "gloss": "发作，突发加剧；情绪爆发",
    "decomposition": [
      {
        "form": "para",
        "lemma": "παρά（旁边、超过）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "从旁边突然顶上来"
      },
      {
        "form": "paroxys",
        "lemma": "ὀξύς",
        "type": "root",
        "lang": "greek",
        "coreImage": "尖锐·敏锐",
        "stemVariant": "participle"
      },
      {
        "form": "m",
        "lemma": "-σμός（过程、状态名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被突然削尖的状态"
      }
    ],
    "morphemeGloss": "para-（παρά「beside, beyond」）+ paroxys-（παροξύνω，来自 ὀξύς「sharp」的“使尖锐、激怒”词干）+ -smos：从旁边突然把强度削尖 → 疾病发作、突发加剧；情绪瞬间被顶到尖峰 → 情绪爆发",
    "mnemonic": "咳嗽在深夜忽然连成一阵，患者抱住床栏直到胸口发紧——那股从身体侧面突然窜上来的尖锐峰值，就是 paroxysm",
    "examples": [
      {
        "en": "His grief returned in a violent paroxysm whenever he opened the drawer of old letters.",
        "zh": "每当打开那只装着旧信的抽屉，他的悲痛就会猛烈发作一次。"
      }
    ],
    "collocations": [
      "a paroxysm of coughing",
      "a paroxysm of rage",
      "in a paroxysm of laughter"
    ],
    "synonyms": [
      "fit",
      "outburst",
      "spasm",
      "seizure"
    ],
    "antonyms": [
      "calm",
      "remission"
    ],
    "cognates": [
      "oxygen",
      "oxymoron",
      "oxytone",
      "oxygenate"
    ],
    "irregularities": [
      "词源引文：paroxysm < 晚期英语 paroxism < 古法语 peroxime < 拉丁 paroxysmus < 希腊 παροξυσμός，来自 παροξύνω「to irritate, provoke」；cache 明写该动词由 παρα- 与 ὀξύς「sharp」构成。",
      "术语边界：paroxysm 可指疾病的突然发作（coughing、fever），也可指情绪的剧烈爆发（rage、laughter）；核心是“强度突然被削尖”，不是缓慢增强。",
      "形近辨析：paroxysm 与 oxytone 都涉及“尖锐”在语言或生理中的表现，但 paroxysm 是突发峰值，oxytone 是末音节的锐读，不能互换。",
      "词根纪律：root form 按任务书回指 paroxys-；它不是 oxygen 的科学词，而是 ὀξύς“使尖锐”词干在希腊动词中的展开。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'paroxysm'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂eḱ-}}\nFrom Late {{inh|en|enm|paroxism}}, {{m|enm|paroxisme|t=period of worsening of a disease, attack; sudden recurrent fever}},<ref>{{R:MED Online|entry=paroxism|pos=n|id=MED32487}}</ref> from {{der|en|frm|paroxisme}}, {{m|frm|paroxysme}}, and {{der|en|fro|peroxime|t=period of worsening of a disease; bout of fever or illness}} (modern {{cog|fr|paroxysme}}), and from their {{glossary|etymon}} {{der|en|la-lat|paroxismus}}, {{m|la-lat|paroxysmus|t=a fit; onset of a disease; violent impulse or sadness}}, from {{der|en|grc|πᾰροξῠσμός|t=exasperation, irritation; severe fit of a disease}}, from {{m|grc|πᾰροξῡ́νω|t=to irritate, provoke}} (from {{m|grc|παρα-|pos={{glossary|prefix}} meaning ‘parallel to but separate from or going beyond, beside’}} + {{m|grc|ὀξῡ́νω|t=to provoke; to sharpen}} (from {{m|grc|ὀξῠ́ς|t=sharp}}, probably ultimately from {{der|en|ine-pro|*h₂eḱ-|t=sharp}})) + {{m|grc|-μός|pos={{glossary|suffix}} forming {{glossary|abstract noun}}s}}.<ref>{{R:OED Online|pos=n|id=8544206909|date=June 2024|nodot=1}}; {{R:Lexico|pos=n|url=https://web.archive.org/web/20220530131611/https://www.lexico.com/definition/paroxysm}}</ref> {{surf|en|para-|oxy-|-ism}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/paroxysm",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oxytone",
    "surface": "oxytone",
    "ipa": {
      "uk": "/ˈɒksɪˌtəʊn/",
      "us": "/ˈɑksɪˌtoʊn/"
    },
    "pos": "adj",
    "rootIds": [
      "oxy"
    ],
    "cefr": "C2",
    "frequencyRank": 105000,
    "difficulty": 3,
    "gloss": "末音节重读的；锐音的",
    "decomposition": [
      {
        "form": "oxy",
        "lemma": "ὀξύς",
        "type": "root",
        "lang": "greek",
        "coreImage": "尖锐·敏锐"
      },
      {
        "form": "tone",
        "lemma": "τόνος（重音、声调）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "把尖锐的音高落在末尾"
      }
    ],
    "morphemeGloss": "oxy-（ὀξύς「sharp」，引申为高、锐的声调）+ -tone（τόνος「stress, tone」）：末尾带锐高重音的 → 末音节重读的、锐音的",
    "mnemonic": "外语老师用手指在最后一个音节上猛地向上一挑：“读到这里才把音抬尖！”——末尾锐读的词，就是 oxytone",
    "examples": [
      {
        "en": "In this grammar table, learners mark oxytone endings before practising the stress aloud.",
        "zh": "在这张语法表中，学习者先标出末音节重读的词尾，再练习朗读重音。"
      }
    ],
    "collocations": [
      "an oxytone word",
      "oxytone accent",
      "oxytone ending"
    ],
    "synonyms": [
      "final-stressed",
      "ultima-accented",
      "acute-final"
    ],
    "antonyms": [
      "paroxytone",
      "proparoxytone"
    ],
    "cognates": [
      "oxygen",
      "oxymoron",
      "paroxysm",
      "oxygenate"
    ],
    "irregularities": [
      "词源引文：oxytone < 希腊 ὀξύτονος，cache 标为 direct learned borrowing；其结构可据冻结 originForm 拆为 ὀξύς「sharp」+ τόνος「tone」。",
      "术语边界：oxytone 是语言学、古典学中的 C2 专业形容词，指重音落在最后一个音节；与“声音刺耳”无关，也不同于普通 accented。",
      "形近辨析：oxytone 与 oxymoron 共享 oxy-，但前者是语音学“末音节锐读”，后者是修辞学“尖钝并置”；paroxytone 是倒数第二音节重读，反义关系按重音位置判定。",
      "词频注记：frequencyRank 105000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxytone'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:lbor|grc:ὀξῠ́τονος|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/oxytone",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oxygenate",
    "surface": "oxygenate",
    "ipa": {
      "uk": "/ˈɒksɪdʒəneɪt/",
      "us": "/ˈɒksɪdʒəneɪt/"
    },
    "pos": "v",
    "rootIds": [
      "oxy"
    ],
    "cefr": "C1",
    "frequencyRank": 43000,
    "difficulty": 3,
    "gloss": "供氧，使含氧",
    "decomposition": [
      {
        "form": "oxygenat",
        "lemma": "ὀξύς",
        "type": "root",
        "lang": "greek",
        "coreImage": "尖锐·敏锐",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "oxygenat-（oxygen + -ate 的词根化词干，oxygen 又来自 ὀξύς「sharp」+ γένος「birth」）：把氧加入某物 → 供氧、使含氧",
    "mnemonic": "鱼缸里的气石吐出细密气泡，水泵一开，原本发闷的水重新“喝”进氧气——把氧注进去，就是 oxygenate",
    "examples": [
      {
        "en": "The pump blows air through the pond to oxygenate the water before the fish are introduced.",
        "zh": "水泵向池塘里吹气，以便在放入鱼之前为水供氧。"
      }
    ],
    "collocations": [
      "oxygenate the water",
      "oxygenated blood",
      "oxygenate a solution"
    ],
    "synonyms": [
      "aerate",
      "infuse with oxygen",
      "oxidize"
    ],
    "antonyms": [
      "deoxygenate"
    ],
    "cognates": [
      "oxygen",
      "oxymoron",
      "paroxysm",
      "oxytone"
    ],
    "irregularities": [
      "词源引文：oxygenate < oxygen 或法语 oxygéner + -ate；cache 明写 oxygen / -ate，因此词根侧回指 ὀξύς，英语层则沿用 oxygen 的拼写。",
      "术语边界：oxygenate 是“加入氧气、使含氧”的及物动词，常见于医学、环境工程、运动生理；它不是 oxidize 的完全同义词，oxidize 强调氧化反应，oxygenate 强调供氧。",
      "词根纪律：oxyanion 因缺英语读音证据被台账废弃，本词为 FALLBACK_ROOTS 登记的 Claude 补词；decomposition 只标一个 root morpheme，把 oxygen + -ate 的融合词干记为 oxygenat-。",
      "词频注记：frequencyRank 43000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxygenate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{m|en|oxygen}} or {{af|en|oxygéner|-ate|lang1=fr|id2=verb|pos2=verb-forming suffix}}.<ref>{{R:Dictionary.com}}</ref><ref>{{R:Lexico}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/oxygenate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-dilute",
    "type": "meaning-mcq",
    "wordIds": [
      "dilute"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dilute",
    "options": [
      "稀释，冲淡",
      "污染；玷污",
      "沐浴净身；洗手礼",
      "洪水泛滥；大量涌入"
    ],
    "optionWordIds": [
      "dilute",
      "pollution",
      "ablution",
      "deluge"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-dilute",
    "type": "spell",
    "wordIds": [
      "dilute"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "稀释，冲淡",
    "rootHint": "lu = 洗涤·冲刷",
    "accepted": [
      "dilute"
    ]
  },
  {
    "id": "cloze-lu-dilute",
    "type": "cloze",
    "wordIds": [
      "dilute"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Add a little warm water to the sauce and stir until the flavour is less ____.",
    "requiredPos": "v",
    "correctWordId": "dilute",
    "options": [
      "ablution",
      "dilution",
      "dilute",
      "pollution"
    ]
  },
  {
    "id": "mcq-deluge",
    "type": "meaning-mcq",
    "wordIds": [
      "deluge"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "deluge",
    "options": [
      "沐浴净身；洗手礼",
      "洪水泛滥；大量涌入",
      "稀释，稀释物；削弱",
      "稀释，冲淡"
    ],
    "optionWordIds": [
      "ablution",
      "deluge",
      "dilution",
      "dilute"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-deluge",
    "type": "spell",
    "wordIds": [
      "deluge"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "洪水泛滥；大量涌入",
    "rootHint": "lu = 洗涤·冲刷",
    "accepted": [
      "deluge"
    ]
  },
  {
    "id": "cloze-lu-deluge",
    "type": "cloze",
    "wordIds": [
      "deluge"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After three days of rain, the valley woke to a wall of water rushing down the ____.",
    "requiredPos": "n",
    "correctWordId": "deluge",
    "options": [
      "remonstrate",
      "gravid",
      "dilute",
      "deluge"
    ]
  },
  {
    "id": "mcq-dilution",
    "type": "meaning-mcq",
    "wordIds": [
      "dilution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dilution",
    "options": [
      "稀释，冲淡",
      "沐浴净身；洗手礼",
      "稀释，稀释物；削弱",
      "污染；玷污"
    ],
    "optionWordIds": [
      "dilute",
      "ablution",
      "dilution",
      "pollution"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-dilution",
    "type": "spell",
    "wordIds": [
      "dilution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "稀释，稀释物；削弱",
    "rootHint": "lu = 洗涤·冲刷",
    "accepted": [
      "dilution"
    ]
  },
  {
    "id": "cloze-lu-dilution",
    "type": "cloze",
    "wordIds": [
      "dilution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The chemist recorded every drop of solvent because even a slight ____ changed the reaction rate.",
    "requiredPos": "n",
    "correctWordId": "dilution",
    "options": [
      "dilute",
      "dilution",
      "countermand",
      "promote"
    ]
  },
  {
    "id": "mcq-ablution",
    "type": "meaning-mcq",
    "wordIds": [
      "ablution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ablution",
    "options": [
      "洪水泛滥；大量涌入",
      "稀释，冲淡",
      "稀释，稀释物；削弱",
      "沐浴净身；洗手礼"
    ],
    "optionWordIds": [
      "deluge",
      "dilute",
      "dilution",
      "ablution"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-ablution",
    "type": "spell",
    "wordIds": [
      "ablution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "沐浴净身；洗手礼",
    "rootHint": "lu = 洗涤·冲刷",
    "accepted": [
      "ablution"
    ]
  },
  {
    "id": "cloze-lu-ablution",
    "type": "cloze",
    "wordIds": [
      "ablution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before entering the shrine, the pilgrims performed a ritual washing at the stone ____.",
    "requiredPos": "n",
    "correctWordId": "ablution",
    "options": [
      "sedate",
      "ablution",
      "dilute",
      "promote"
    ]
  },
  {
    "id": "mcq-pollution",
    "type": "meaning-mcq",
    "wordIds": [
      "pollution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pollution",
    "options": [
      "稀释，稀释物；削弱",
      "污染；玷污",
      "洪水泛滥；大量涌入",
      "沐浴净身；洗手礼"
    ],
    "optionWordIds": [
      "dilution",
      "pollution",
      "deluge",
      "ablution"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-pollution",
    "type": "spell",
    "wordIds": [
      "pollution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "污染；玷污",
    "rootHint": "lu = 洗涤·冲刷",
    "accepted": [
      "pollution"
    ]
  },
  {
    "id": "cloze-lu-pollution",
    "type": "cloze",
    "wordIds": [
      "pollution"
    ],
    "rootIds": [
      "lu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The river runs clear again after factories stopped dumping the waste that caused the chemical ____.",
    "requiredPos": "n",
    "correctWordId": "pollution",
    "options": [
      "miscellaneous",
      "pellucid",
      "dilute",
      "pollution"
    ]
  },
  {
    "id": "mm-lu",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "lu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lu' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lu",
    "options": [
      "肿胀·隆起",
      "首先·初始",
      "相信·信赖",
      "洗涤·冲刷"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-various",
    "type": "meaning-mcq",
    "wordIds": [
      "various"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "various",
    "options": [
      "使成杂色；使多样化",
      "变化，变动；变奏",
      "易变的，多变的；可变的",
      "各种各样的；不同的"
    ],
    "optionWordIds": [
      "variegate",
      "variation",
      "variable",
      "various"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-various",
    "type": "spell",
    "wordIds": [
      "various"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "各种各样的；不同的",
    "rootHint": "vari = 变化·多样",
    "accepted": [
      "various"
    ]
  },
  {
    "id": "cloze-vari-various",
    "type": "cloze",
    "wordIds": [
      "various"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The tasting menu offered ____ types of cheese, so every guest found at least one to enjoy.",
    "requiredPos": "adj",
    "correctWordId": "various",
    "options": [
      "variegate",
      "variation",
      "various",
      "variety"
    ]
  },
  {
    "id": "mcq-variety",
    "type": "meaning-mcq",
    "wordIds": [
      "variety"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "variety",
    "options": [
      "易变的，多变的；可变的",
      "多种多样；品种，种类",
      "各种各样的；不同的",
      "使成杂色；使多样化"
    ],
    "optionWordIds": [
      "variable",
      "variety",
      "various",
      "variegate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-variety",
    "type": "spell",
    "wordIds": [
      "variety"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多种多样；品种，种类",
    "rootHint": "vari = 变化·多样",
    "accepted": [
      "variety"
    ]
  },
  {
    "id": "cloze-vari-variety",
    "type": "cloze",
    "wordIds": [
      "variety"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The orchard keeps a wide ____ of apple trees so harvests do not fail in the same season.",
    "requiredPos": "n",
    "correctWordId": "variety",
    "options": [
      "various",
      "variety",
      "variable",
      "variegate"
    ]
  },
  {
    "id": "mcq-variation",
    "type": "meaning-mcq",
    "wordIds": [
      "variation"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "variation",
    "options": [
      "多种多样；品种，种类",
      "变化，变动；变奏",
      "使成杂色；使多样化",
      "易变的，多变的；可变的"
    ],
    "optionWordIds": [
      "variety",
      "variation",
      "variegate",
      "variable"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-variation",
    "type": "spell",
    "wordIds": [
      "variation"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "变化，变动；变奏",
    "rootHint": "vari = 变化·多样",
    "accepted": [
      "variation"
    ]
  },
  {
    "id": "cloze-vari-variation",
    "type": "cloze",
    "wordIds": [
      "variation"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The musicians introduced a slow ____ of the theme that turned a cheerful tune into a lament.",
    "requiredPos": "n",
    "correctWordId": "variation",
    "options": [
      "variable",
      "variation",
      "various",
      "variegate"
    ]
  },
  {
    "id": "mcq-variable",
    "type": "meaning-mcq",
    "wordIds": [
      "variable"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "variable",
    "options": [
      "使成杂色；使多样化",
      "各种各样的；不同的",
      "易变的，多变的；可变的",
      "多种多样；品种，种类"
    ],
    "optionWordIds": [
      "variegate",
      "various",
      "variable",
      "variety"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-variable",
    "type": "spell",
    "wordIds": [
      "variable"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "易变的，多变的；可变的",
    "rootHint": "vari = 变化·多样",
    "accepted": [
      "variable"
    ]
  },
  {
    "id": "cloze-vari-variable",
    "type": "cloze",
    "wordIds": [
      "variable"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Because mountain weather is so ____, the guide packed both waterproofs and sun cream.",
    "requiredPos": "adj",
    "correctWordId": "variable",
    "options": [
      "variegate",
      "variable",
      "variation",
      "variety"
    ]
  },
  {
    "id": "mcq-variegate",
    "type": "meaning-mcq",
    "wordIds": [
      "variegate"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "variegate",
    "options": [
      "变化，变动；变奏",
      "各种各样的；不同的",
      "易变的，多变的；可变的",
      "使成杂色；使多样化"
    ],
    "optionWordIds": [
      "variation",
      "various",
      "variable",
      "variegate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-variegate",
    "type": "spell",
    "wordIds": [
      "variegate"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使成杂色；使多样化",
    "rootHint": "vari = 变化·多样",
    "accepted": [
      "variegate"
    ]
  },
  {
    "id": "cloze-vari-variegate",
    "type": "cloze",
    "wordIds": [
      "variegate"
    ],
    "rootIds": [
      "vari"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Late autumn light seemed to ____ the maple leaves with patches of red and gold.",
    "requiredPos": "v",
    "correctWordId": "variegate",
    "options": [
      "variation",
      "variety",
      "various",
      "variegate"
    ]
  },
  {
    "id": "mm-vari",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "vari"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vari' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "vari",
    "options": [
      "水",
      "变化·多样",
      "牛角·号角",
      "粪肥·腐殖"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-tumor",
    "type": "meaning-mcq",
    "wordIds": [
      "tumor"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tumor",
    "options": [
      "肿瘤；肿块",
      "肿胀，肿起过程",
      "坟冢；古墓丘",
      "骚乱的；喧闹的；动荡的"
    ],
    "optionWordIds": [
      "tumor",
      "tumescence",
      "tumulus",
      "tumultuous"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-tumor",
    "type": "spell",
    "wordIds": [
      "tumor"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "肿瘤；肿块",
    "rootHint": "tum = 肿胀·隆起",
    "accepted": [
      "tumor"
    ]
  },
  {
    "id": "cloze-tum-tumor",
    "type": "cloze",
    "wordIds": [
      "tumor"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The scan revealed a small ____ pressing on the nerve, so the surgeon scheduled an operation.",
    "requiredPos": "n",
    "correctWordId": "tumor",
    "options": [
      "tumid",
      "mandatory",
      "tumultuous",
      "tumor"
    ]
  },
  {
    "id": "mcq-tumultuous",
    "type": "meaning-mcq",
    "wordIds": [
      "tumultuous"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tumultuous",
    "options": [
      "肿胀，肿起过程",
      "肿瘤；肿块",
      "肿胀的；（文体）浮夸的",
      "骚乱的；喧闹的；动荡的"
    ],
    "optionWordIds": [
      "tumescence",
      "tumor",
      "tumid",
      "tumultuous"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-tumultuous",
    "type": "spell",
    "wordIds": [
      "tumultuous"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "骚乱的；喧闹的；动荡的",
    "rootHint": "tum = 肿胀·隆起",
    "accepted": [
      "tumultuous"
    ]
  },
  {
    "id": "cloze-tum-tumultuous",
    "type": "cloze",
    "wordIds": [
      "tumultuous"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the final whistle blew, the ____ crowd poured into the street and blocked the buses.",
    "requiredPos": "adj",
    "correctWordId": "tumultuous",
    "options": [
      "tumultuous",
      "tumescence",
      "tumor",
      "tumulus"
    ]
  },
  {
    "id": "mcq-tumid",
    "type": "meaning-mcq",
    "wordIds": [
      "tumid"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tumid",
    "options": [
      "肿胀，肿起过程",
      "肿胀的；（文体）浮夸的",
      "坟冢；古墓丘",
      "肿瘤；肿块"
    ],
    "optionWordIds": [
      "tumescence",
      "tumid",
      "tumulus",
      "tumor"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-tumid",
    "type": "spell",
    "wordIds": [
      "tumid"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "肿胀的；（文体）浮夸的",
    "rootHint": "tum = 肿胀·隆起",
    "accepted": [
      "tumid"
    ]
  },
  {
    "id": "cloze-tum-tumid",
    "type": "cloze",
    "wordIds": [
      "tumid"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The poet's ____ phrasing swelled with grand images but said very little.",
    "requiredPos": "adj",
    "correctWordId": "tumid",
    "options": [
      "tumescence",
      "tumid",
      "tumulus",
      "tumor"
    ]
  },
  {
    "id": "mcq-tumescence",
    "type": "meaning-mcq",
    "wordIds": [
      "tumescence"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tumescence",
    "options": [
      "肿胀的；（文体）浮夸的",
      "肿胀，肿起过程",
      "骚乱的；喧闹的；动荡的",
      "肿瘤；肿块"
    ],
    "optionWordIds": [
      "tumid",
      "tumescence",
      "tumultuous",
      "tumor"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-tumescence",
    "type": "spell",
    "wordIds": [
      "tumescence"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "肿胀，肿起过程",
    "rootHint": "tum = 肿胀·隆起",
    "accepted": [
      "tumescence"
    ]
  },
  {
    "id": "cloze-tum-tumescence",
    "type": "cloze",
    "wordIds": [
      "tumescence"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The botanist photographed the bud's gradual ____ as its cells took up water.",
    "requiredPos": "n",
    "correctWordId": "tumescence",
    "options": [
      "tumescence",
      "emergent",
      "tumid",
      "tumultuous"
    ]
  },
  {
    "id": "mcq-tumulus",
    "type": "meaning-mcq",
    "wordIds": [
      "tumulus"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tumulus",
    "options": [
      "坟冢；古墓丘",
      "肿胀，肿起过程",
      "骚乱的；喧闹的；动荡的",
      "肿胀的；（文体）浮夸的"
    ],
    "optionWordIds": [
      "tumulus",
      "tumescence",
      "tumultuous",
      "tumid"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-tumulus",
    "type": "spell",
    "wordIds": [
      "tumulus"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "坟冢；古墓丘",
    "rootHint": "tum = 肿胀·隆起",
    "accepted": [
      "tumulus"
    ]
  },
  {
    "id": "cloze-tum-tumulus",
    "type": "cloze",
    "wordIds": [
      "tumulus"
    ],
    "rootIds": [
      "tum"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Archaeologists dated the earthen ____ to the Bronze Age and left its stone chamber undisturbed.",
    "requiredPos": "n",
    "correctWordId": "tumulus",
    "options": [
      "tumid",
      "tumulus",
      "tumultuous",
      "ultrasonic"
    ]
  },
  {
    "id": "mm-tum",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "tum"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tum' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tum",
    "options": [
      "劈开·切分",
      "推动·移动",
      "肿胀·隆起",
      "蛇·蜿蜒"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-contrite",
    "type": "meaning-mcq",
    "wordIds": [
      "contrite"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "contrite",
    "options": [
      "痛悔，忏悔",
      "消耗，损耗；消耗战",
      "悔悟的，痛悔的",
      "岩屑，碎屑；损耗残余物"
    ],
    "optionWordIds": [
      "contrition",
      "attrition",
      "contrite",
      "detritus"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-contrite",
    "type": "spell",
    "wordIds": [
      "contrite"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "悔悟的，痛悔的",
    "rootHint": "ter = 磨·损耗",
    "accepted": [
      "contrite"
    ]
  },
  {
    "id": "cloze-ter-contrite",
    "type": "cloze",
    "wordIds": [
      "contrite"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After ignoring his teammates' advice and losing the match, he offered a ____ apology.",
    "requiredPos": "adj",
    "correctWordId": "contrite",
    "options": [
      "detritus",
      "attrition",
      "contrition",
      "contrite"
    ]
  },
  {
    "id": "mcq-trite",
    "type": "meaning-mcq",
    "wordIds": [
      "trite"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "trite",
    "options": [
      "消耗，损耗；消耗战",
      "悔悟的，痛悔的",
      "岩屑，碎屑；损耗残余物",
      "陈腐的，老生常谈的"
    ],
    "optionWordIds": [
      "attrition",
      "contrite",
      "detritus",
      "trite"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-trite",
    "type": "spell",
    "wordIds": [
      "trite"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "陈腐的，老生常谈的",
    "rootHint": "ter = 磨·损耗",
    "accepted": [
      "trite"
    ]
  },
  {
    "id": "cloze-ter-trite",
    "type": "cloze",
    "wordIds": [
      "trite"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ending was so ____ that the audience could predict every line before it was spoken.",
    "requiredPos": "adj",
    "correctWordId": "trite",
    "options": [
      "detritus",
      "attrition",
      "trite",
      "contrition"
    ]
  },
  {
    "id": "mcq-attrition",
    "type": "meaning-mcq",
    "wordIds": [
      "attrition"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "attrition",
    "options": [
      "消耗，损耗；消耗战",
      "陈腐的，老生常谈的",
      "岩屑，碎屑；损耗残余物",
      "痛悔，忏悔"
    ],
    "optionWordIds": [
      "attrition",
      "trite",
      "detritus",
      "contrition"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-attrition",
    "type": "spell",
    "wordIds": [
      "attrition"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "消耗，损耗；消耗战",
    "rootHint": "ter = 磨·损耗",
    "accepted": [
      "attrition"
    ]
  },
  {
    "id": "cloze-ter-attrition",
    "type": "cloze",
    "wordIds": [
      "attrition"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Neither army won a battle, but months of ____ reduced the defending force to a few hundred.",
    "requiredPos": "n",
    "correctWordId": "attrition",
    "options": [
      "trite",
      "protreptic",
      "attrition",
      "contrite"
    ]
  },
  {
    "id": "mcq-contrition",
    "type": "meaning-mcq",
    "wordIds": [
      "contrition"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "contrition",
    "options": [
      "消耗，损耗；消耗战",
      "痛悔，忏悔",
      "岩屑，碎屑；损耗残余物",
      "陈腐的，老生常谈的"
    ],
    "optionWordIds": [
      "attrition",
      "contrition",
      "detritus",
      "trite"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-contrition",
    "type": "spell",
    "wordIds": [
      "contrition"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "痛悔，忏悔",
    "rootHint": "ter = 磨·损耗",
    "accepted": [
      "contrition"
    ]
  },
  {
    "id": "cloze-ter-contrition",
    "type": "cloze",
    "wordIds": [
      "contrition"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her public letter expressed deep ____ without making excuses for the leaked documents.",
    "requiredPos": "n",
    "correctWordId": "contrition",
    "options": [
      "contrition",
      "trite",
      "contrite",
      "purport"
    ]
  },
  {
    "id": "mcq-detritus",
    "type": "meaning-mcq",
    "wordIds": [
      "detritus"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "detritus",
    "options": [
      "陈腐的，老生常谈的",
      "悔悟的，痛悔的",
      "岩屑，碎屑；损耗残余物",
      "痛悔，忏悔"
    ],
    "optionWordIds": [
      "trite",
      "contrite",
      "detritus",
      "contrition"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-detritus",
    "type": "spell",
    "wordIds": [
      "detritus"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "岩屑，碎屑；损耗残余物",
    "rootHint": "ter = 磨·损耗",
    "accepted": [
      "detritus"
    ]
  },
  {
    "id": "cloze-ter-detritus",
    "type": "cloze",
    "wordIds": [
      "detritus"
    ],
    "rootIds": [
      "ter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the storm, the riverbank was covered in branches, plastic and other ____.",
    "requiredPos": "n",
    "correctWordId": "detritus",
    "options": [
      "contrite",
      "expand",
      "detritus",
      "trite"
    ]
  },
  {
    "id": "mm-ter",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ter' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ter",
    "options": [
      "拣选·阅读",
      "光·照亮",
      "圆环·旋环",
      "磨·损耗"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-oxygen",
    "type": "meaning-mcq",
    "wordIds": [
      "oxygen"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oxygen",
    "options": [
      "末音节重读的；锐音的",
      "氧，氧气",
      "矛盾修饰法；逆喻",
      "供氧，使含氧"
    ],
    "optionWordIds": [
      "oxytone",
      "oxygen",
      "oxymoron",
      "oxygenate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-oxygen",
    "type": "spell",
    "wordIds": [
      "oxygen"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "氧，氧气",
    "rootHint": "oxy = 尖锐·敏锐",
    "accepted": [
      "oxygen"
    ]
  },
  {
    "id": "cloze-oxy-oxygen",
    "type": "cloze",
    "wordIds": [
      "oxygen"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Divers carried extra tanks because the deep reef had very little dissolved ____.",
    "requiredPos": "n",
    "correctWordId": "oxygen",
    "options": [
      "oxytone",
      "establish",
      "oxygen",
      "oxygenate"
    ]
  },
  {
    "id": "mcq-oxymoron",
    "type": "meaning-mcq",
    "wordIds": [
      "oxymoron"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oxymoron",
    "options": [
      "氧，氧气",
      "供氧，使含氧",
      "发作，突发加剧；情绪爆发",
      "矛盾修饰法；逆喻"
    ],
    "optionWordIds": [
      "oxygen",
      "oxygenate",
      "paroxysm",
      "oxymoron"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-oxymoron",
    "type": "spell",
    "wordIds": [
      "oxymoron"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "矛盾修饰法；逆喻",
    "rootHint": "oxy = 尖锐·敏锐",
    "accepted": [
      "oxymoron"
    ]
  },
  {
    "id": "cloze-oxy-oxymoron",
    "type": "cloze",
    "wordIds": [
      "oxymoron"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Calling the noisy silence in the empty library was an obvious ____, but it made the students laugh.",
    "requiredPos": "n",
    "correctWordId": "oxymoron",
    "options": [
      "oxygenate",
      "kinetic",
      "oxymoron",
      "oxytone"
    ]
  },
  {
    "id": "mcq-paroxysm",
    "type": "meaning-mcq",
    "wordIds": [
      "paroxysm"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "paroxysm",
    "options": [
      "矛盾修饰法；逆喻",
      "氧，氧气",
      "末音节重读的；锐音的",
      "发作，突发加剧；情绪爆发"
    ],
    "optionWordIds": [
      "oxymoron",
      "oxygen",
      "oxytone",
      "paroxysm"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-paroxysm",
    "type": "spell",
    "wordIds": [
      "paroxysm"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "发作，突发加剧；情绪爆发",
    "rootHint": "oxy = 尖锐·敏锐",
    "accepted": [
      "paroxysm"
    ]
  },
  {
    "id": "cloze-oxy-paroxysm",
    "type": "cloze",
    "wordIds": [
      "paroxysm"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "His grief returned in a violent ____ whenever he opened the drawer of old letters.",
    "requiredPos": "n",
    "correctWordId": "paroxysm",
    "options": [
      "oxytone",
      "paroxysm",
      "constellate",
      "oxygenate"
    ]
  },
  {
    "id": "mcq-oxytone",
    "type": "meaning-mcq",
    "wordIds": [
      "oxytone"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oxytone",
    "options": [
      "末音节重读的；锐音的",
      "供氧，使含氧",
      "氧，氧气",
      "发作，突发加剧；情绪爆发"
    ],
    "optionWordIds": [
      "oxytone",
      "oxygenate",
      "oxygen",
      "paroxysm"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-oxytone",
    "type": "spell",
    "wordIds": [
      "oxytone"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "末音节重读的；锐音的",
    "rootHint": "oxy = 尖锐·敏锐",
    "accepted": [
      "oxytone"
    ]
  },
  {
    "id": "cloze-oxy-oxytone",
    "type": "cloze",
    "wordIds": [
      "oxytone"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Greek nouns ending with an acute final accent are usually ____, so learners must stress the last syllable.",
    "requiredPos": "adj",
    "correctWordId": "oxytone",
    "options": [
      "oxytone",
      "paroxysm",
      "oxymoron",
      "oxygenate"
    ]
  },
  {
    "id": "mcq-oxygenate",
    "type": "meaning-mcq",
    "wordIds": [
      "oxygenate"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oxygenate",
    "options": [
      "氧，氧气",
      "供氧，使含氧",
      "末音节重读的；锐音的",
      "矛盾修饰法；逆喻"
    ],
    "optionWordIds": [
      "oxygen",
      "oxygenate",
      "oxytone",
      "oxymoron"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-oxygenate",
    "type": "spell",
    "wordIds": [
      "oxygenate"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "供氧，使含氧",
    "rootHint": "oxy = 尖锐·敏锐",
    "accepted": [
      "oxygenate"
    ]
  },
  {
    "id": "cloze-oxy-oxygenate",
    "type": "cloze",
    "wordIds": [
      "oxygenate"
    ],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The pump blows air through the pond to ____ the water before the fish are introduced.",
    "requiredPos": "v",
    "correctWordId": "oxygenate",
    "options": [
      "oxygen",
      "oxytone",
      "paroxysm",
      "oxygenate"
    ]
  },
  {
    "id": "mm-oxy",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "oxy"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oxy' group-40"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oxy",
    "options": [
      "尖锐·敏锐",
      "耕作·栖居",
      "心脏·心",
      "牛角·号角"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-lu-dilute",
    "translation": "往酱汁里加一点温水并搅拌，直到味道不那么浓。",
    "explanation": "the flavour is less ______ 中空位在系动词之后作表语，由 less 修饰，并由 add warm water 给出“加液体”这一动作线索，语义是“让浓味被冲开”；dilut-（dīluere「洗、冲淡」词干）+ 动词词尾，正好表示把浓度冲开，故选 dilute；ablution / dilution / pollution 是名词，不能接在 less 之后作表语，deluge 是名词“洪水”，也不能说味道是一场洪水。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-lu-deluge",
    "translation": "连续下了三天雨之后，山谷醒来时发现一道水墙正顺着______冲下来。",
    "explanation": "a wall of water rushing down the ______ 中空位是 down 之后的单数名词，前面的 wall of water、three days of rain 提供“巨大水流向下冲击”的语境；luv- 是 dīluere 的分词名词词干，de- 向下，组合义正是“被水从上而下冲刷”，故选 deluge；ablution 是“净身礼”、dilution 是“稀释”、pollution 是“污染”，都不可能是水墙冲下来的地形，dilute 是动词，词性也不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-lu-dilution",
    "translation": "化学家记下了每一滴溶剂，因为即使轻微的______也会改变反应速率。",
    "explanation": "even a slight ______ 中空位是 a slight 修饰的单数名词，语义指向浓度变化对反应速率的影响；di- 分开 + lution-（dilution 的分词名词词干），组合义是“把成分冲开”，故选 dilution；dilute 是动词，不能被 a slight 修饰，ablution 是“净身礼”，pollution 是“污染”，deluge 是“洪水”，三者都不能与 solvent、reaction rate 构成实验室里的浓度变化。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-lu-ablution",
    "translation": "进入神殿之前，朝圣者们在石制______处进行了净身仪式。",
    "explanation": "performed a ritual washing at the stone ______ 中空位是 at 之后由 stone 修饰的单数名词，performed a ritual washing 直接锁定“仪式性的洗”；ab- 离开 + lut-（ablūtiō 的分词词干），组合义是“把污物从身上洗掉”，故选 ablution；pollution 是“污染”，与 performed washing 方向相反，dilution 是“稀释”，deluge 是“洪水”，dilute 是动词，词性与“石制设施”的语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-lu-pollution",
    "translation": "工厂停止倾倒导致这种化学______的废物后，河水又变清了。",
    "explanation": "caused the chemical ______ 中空位是 caused 之后、chemical 修饰的抽象名词，前句的 dumping waste 与后句的 river runs clear 形成“污染—治理”因果链；pollu- 是 polluō「soil, defile」的词干，-tion 表状态，故选 pollution；dilution 是“稀释”、ablution 是“净身礼”、deluge 是“洪水”，都不能由倾倒废物“造成”并让河水恢复清澈，dilute 是动词，词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-vari-various",
    "translation": "品鉴菜单提供了各种各样的奶酪，所以每位客人都能找到至少一种喜欢的。",
    "explanation": "offered ______ types of cheese 中空位是 types 之前作定语的形容词，后面的 every guest found at least one 提示“种类不止一个且彼此不同”；vari-(varius「different」词干) + -ous(具有…性质) 组合成“各种各样的”，故选 various；variety / variation 是名词，不能直接修饰 types，variable 是“可变的”，不会表示“多种类型”，variegate 是动词，词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-vari-variety",
    "translation": "果园保留了多种苹果树，这样收成不会在同一个季节全部失败。",
    "explanation": "a wide ______ of apple trees 中空位是 wide 之后、of 短语之前的抽象名词，语义是“一组不同的苹果品种”；vari- + -ety(-ētās 抽象名词尾) 表示“不同事物的总和”，故选 variety；various 是形容词，不能跟在 a wide 之后，variation 是“一次变化、变奏”，不能表示一整组树种，variable 是形容词，variegate 是动词，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-vari-variation",
    "translation": "音乐家们引入了主题的一个慢速变奏，把原本欢快的曲调变成了挽歌。",
    "explanation": "a slow ______ of the theme 中空位是 a slow 修饰的单数名词，后半句“把欢快主题改写成挽歌”说明这是主题的一次改编；vari- + -ation(-ātiō 行为与结果名词尾) 表示“从原样改变的结果”，故选 variation；variety 是“多种种类”、variable 是形容词、variegate 是动词，均不能被 a slow of the theme 这一结构选择，deluge 之类名词更不提供改编义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-vari-variable",
    "translation": "由于山区天气如此多变，向导既带了雨具也带了防晒用品。",
    "explanation": "weather is so ______ 中空位在系动词之后作表语，由 so 修饰，后句的 waterproofs and sun cream 显示同一次出行要应对晴雨两种可能；vari- + -able(-ābilis 能够…的) 表示“会变化的、多变的”，故选 variable；various / variety / variation 是名词，不能作 weather 的表语，variegate 是动词，且需要宾语，词性与句法都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-vari-variegate",
    "translation": "深秋的光线仿佛把枫叶染成一块块红色与金色的斑纹。",
    "explanation": "seemed to ______ the maple leaves with patches of red and gold 中空位是 to 之后带宾语的动词，patches of red and gold 是方式或结果补足语；variegat-(variegāre「make of various colors」词干) + 动词收尾，正好表示“使…呈杂色”，故选 variegate；various / variety / variation / variable 都是名词或形容词，不能放在 seemed to 之后作谓语动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-tum-tumor",
    "translation": "扫描显示一个小小的______压迫着神经，所以外科医生安排了手术。",
    "explanation": "a small ______ pressing on the nerve 中空位是 a small 修饰的单数名词，pressing on the nerve 表明它是一个有体积、能挤压周围组织的异常团块；tum- + -or 把“鼓起来的状态”凝成组织团块，故选 tumor；tumid / tumultuous 是形容词，不能被 a small 修饰，tumescence 是“肿胀过程”，不会单独压迫神经，tumulus 是土丘墓，语义落在考古而非医学。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-tum-tumultuous",
    "translation": "终场哨响时，喧闹的人群涌上街头，把公交车堵住了。",
    "explanation": "the ______ crowd 中空位是 crowd 之前作定语的形容词，poured into the street 与 blocked the buses 提示人群情绪高涨、秩序混乱；tum-(tumultus 骚动词干) + -ultuous(充满…) 表示“充满鼓动与骚动的”，故选 tumultuous；tumor / tumescence / tumulus 是名词，不能修饰 crowd，tumid 虽是形容词，却指生理肿胀或文体浮夸，不能描述人群涌街。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-tum-tumid",
    "translation": "这位诗人的浮夸措辞堆满了宏大的意象，却几乎没有说出什么。",
    "explanation": "the poet's ______ phrasing 中空位是 phrasing 之前作定语的形容词，后半句“堆满宏大意象而内容空洞”指向文学批评中的臃肿风格；tumid 的词干来自 tumidus「swollen」，可把文字比作被撑肿，故选 tumid；tumultuous 是“骚乱的”、tumor 是名词、tumescence 是名词、tumulus 是土丘，词性或语义都不能把“措辞”评成浮夸。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-tum-tumescence",
    "translation": "植物学家拍摄了花苞随着细胞吸水而逐渐______的过程。",
    "explanation": "the bud's gradual ______ 中空位是名词所有格之后、gradual 修饰的抽象名词，as its cells took up water 说明这是细胞吸水后的动态变化；tumesc-(tumēscō「begin to swell」词干) + -ence(过程名词尾) 表示“开始鼓起来的过程”，故选 tumescence；tumid 是形容词，不能跟在 gradual 之后，tumor 是鼓起的结果，tumultuous 是形容词，tumulus 是土丘，均不指花苞吸水的过程。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-tum-tumulus",
    "translation": "考古学家将这座土丘墓定年为青铜时代，并让其石室保持原状。",
    "explanation": "the earthen ______ 中空位是 earthen 修饰、dated to the Bronze Age 的单数名词，stone chamber 提示这是一座墓葬土丘；tumul-(tumulus「mound, hill」词干，与 tumeō 同族) + -us 表示隆起的土堆，故选 tumulus；tumor 是人体组织团块、tumescence 是过程、tumid 与 tumultuous 是形容词，均不能成为考古定年的土丘。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-ter-contrite",
    "translation": "在不听队友建议、输掉比赛之后，他做出了痛悔的道歉。",
    "explanation": "a ______ apology 中空位是 a 修饰的单数名词前作定语的形容词，ignoring advice and losing the match 提供“认识过错”的语境；con- 彻底 + trit-(contrītus「ground to pieces」分词词干) 表示“因悔悟而磨碎自尊的”，故选 contrite；attrition / contrition / detritus 是名词，不能修饰 apology，trite 是形容词，却指“说法陈腐”，不能表示道歉者因过错而悔悟。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-ter-trite",
    "translation": "这个结局如此陈腐，观众在每句话说出口前就能猜到。",
    "explanation": "The ending was so ______ 中空位是系动词之后的表语，由 so 修饰，predict every line 说明内容已被用滥、失去新鲜感；trit-(trītus「worn out」分词词干) 表示“被磨旧的”，故选 trite；contrite 是“痛悔的”，不能描述结局，attrition / contrition / detritus 是名词，不能作 was 之后的表语，且都不是“可预测、老套”的意思。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-ter-attrition",
    "translation": "两军都没打胜仗，但数月的消耗使守军减员到只剩几百人。",
    "explanation": "months of ______ 中空位是 of 之后的抽象名词，neither army won a battle 与 reduced the defending force 构成“不决战、靠持续损耗减员”的语义；at-(ad- 朝向) + trit-(rub / wear) + -ion 表示“反复摩擦造成的消耗”，故选 attrition；contrition 是“痛悔”，detritus 是具体“碎屑”，contrite 与 trite 是形容词，词性或语义都不能让兵力逐渐减少。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-ter-contrition",
    "translation": "她的公开信表达了深切的痛悔，没有为泄露文件寻找借口。",
    "explanation": "expressed deep ______ 中空位是 deep 修饰的抽象名词，without making excuses 说明这不是表面辩解，而是真正悔罪；con- 彻底 + trit-(contrītiō 的分词词干) + -ion 表示“被磨碎的悔罪状态”，故选 contrition；contrite 是形容词，不能接在 deep 之后，attrition 是“消耗”、detritus 是“碎屑”，trite 是“陈腐的”，都不表示对过错的痛悔。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-ter-detritus",
    "translation": "暴风雨过后，河岸上堆满了树枝、塑料和其他碎屑。",
    "explanation": "covered in branches, plastic and other ______ 中空位是 other 之后的复数名词，前面的 branches 与 plastic 都是风暴留下的固体残留；de- 向下、离开 + trit-(dētrītus「rubbed away」分词词干) + -us 表示“被磨掉、脱落下来的碎末”，故选 detritus；attrition 是抽象“消耗”，contrition 是“痛悔”，contrite 与 trite 是形容词，词性都不合，也不能与树枝、塑料并列为河岸垃圾。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-oxy-oxygen",
    "translation": "潜水员携带了额外气瓶，因为深海礁石水域中溶解的______很少。",
    "explanation": "very little dissolved ______ 中空位是 little 之后、dissolved 修饰的不可数名词，deep reef 与 divers carried extra tanks 共同指向维持呼吸的气体；oxy-(ὀξύς sharp) + -gen(γένος birth) 是历史上“产生酸的尖锐物质”命名，英语里固化为 oxygen，故选 oxygen；oxymoron / paroxysm / oxytone 是修辞或语音术语，oxygenate 是动词，均不能被 dissolved 修饰并充当潜水所需的气体。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-oxy-oxymoron",
    "translation": "把空荡图书馆里“嘈杂的寂静”称作明显的矛盾修饰法，逗笑了学生们。",
    "explanation": "was an obvious ______ 中空位是冠词与形容词之后的单数名词，noisy silence 直接给出“语义相反的词紧贴并置”这一修辞结构；oxy-(sharp) + -moron(dull) 字面“尖-钝”，故选 oxymoron；oxygen 是气体、paroxysm 是发作、oxytone 是语音学术语、oxygenate 是动词，词性与“相反概念并置”的语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-oxy-paroxysm",
    "translation": "每当打开那只装着旧信的抽屉，他的悲痛就会猛烈发作一次。",
    "explanation": "in a violent ______ 中空位是名词短语中心语，前面的 violent 与后面的 whenever he opened the drawer 说明某种情绪突然达到尖峰；para- 从旁边顶上 + paroxys-(παροξύνω，来自 ὀξύς sharp) + -smos 过程，表示“突然被削尖的发作”，故选 paroxysm；oxymoron 是修辞手法，oxytone 是重音术语，oxygen 是气体，oxygenate 是动词，均不能被 violent 修饰并表示情绪爆发。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-oxy-oxytone",
    "translation": "末尾带锐重音的希腊名词通常是末音节重读的，所以学习者必须重读最后一个音节。",
    "explanation": "are usually ______ 中空位是系动词之后作表语的形容词，后半句“重读最后一个音节”直接定义了该术语；oxy-(ὀξύς sharp，引申为高锐音) + -tone(τόνος tone) 表示“末尾带锐重音的”，故选 oxytone；oxymoron 是修辞名词，paroxysm 是发作名词，oxygen 是气体，oxygenate 是动词，词性或语义都不能描述重音位置。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "questionId": "cloze-oxy-oxygenate",
    "translation": "水泵向池塘里吹气，以便在放入鱼之前为水供氧。",
    "explanation": "to ______ the water 中空位是 to 之后带宾语的动词，blows air through the pond 说明动作是把空气中的氧注入水里；oxygenat-(oxygen + -ate 的词根化词干) 表示“使…含氧”，故选 oxygenate；oxygen 是名词，不能放在 to 之后作动词，oxymoron 与 paroxysm 是名词，oxytone 是形容词，且都不能由 blows air 带出“供氧”的动作。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "lu",
    "senses": [
      {
        "sense": "把浓物冲开",
        "gloss": "dīluere：dī- 离开 + luere 洗 → 冲淡、稀释",
        "hook": "厨房浓缩果汁标着“加五杯水”，甜味被冲开",
        "words": [
          "dilute",
          "dilution"
        ]
      },
      {
        "sense": "把地面冲刷一遍",
        "gloss": "dīluvium：dī- 彻底 + luō 洗 → 洪水泛滥",
        "hook": "暴雨夜河水越过堤坝，路牌被冲到一起",
        "words": [
          "deluge"
        ]
      },
      {
        "sense": "把污物从身上洗离",
        "gloss": "abluō：ab- 离开 + luō 洗 → 净身、洗手礼",
        "hook": "朝圣者在神殿石盆里反复冲洗双手",
        "words": [
          "ablution"
        ]
      },
      {
        "sense": "把污秽抹到洁净上",
        "gloss": "polluō：por- + -luō smear → 玷污、污染",
        "hook": "工厂把脏水排进清河，塑料袋浮上水面",
        "words": [
          "pollution"
        ]
      }
    ],
    "memoryHook": "luere / diluere「洗涤·冲刷」：dilute 用冲开降低浓度，deluge 用一场水冲掉一切，dilution 把“冲开”固定成名词，ablution 把污物洗离身体，pollution 则是反向的“把污秽抹上”——五词共用 lu- 这个“洗”的动作，只是冲走与抹上方向相反。",
    "analogies": [
      "dilute 与 deluge 都像“被水冲开”：dilute 是厨房与实验室里小剂量的冲淡，deluge 是自然与比喻语境中压倒性的大水。",
      "ablution 与 pollution 是洁净动作的正反：ablution 把污物洗离，pollution 把污物留在环境里。",
      "dilution 是 dilute 的名词化，dilute 的 -e 是动词收尾，dilution 的 -tion 才是“稀释这一状态”的记号。",
      "lu 本波不把 originForm 中的 fluere 当教学义；fluid / influence 的“流”不属于这 5 词的证据链。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "rootId": "vari",
    "senses": [
      {
        "sense": "彼此不同的种类",
        "gloss": "varius + -ōsus：呈现出多种不同状态的",
        "hook": "超市货架把不同产地的盐排成一列",
        "words": [
          "various"
        ]
      },
      {
        "sense": "不同事物的总和",
        "gloss": "varietās：差异与类别集合而成的多样性",
        "hook": "果园按脆甜、绵甜、酸爽把苹果分成五排",
        "words": [
          "variety"
        ]
      },
      {
        "sense": "从原样偏离一次",
        "gloss": "variātiō：改变的过程、结果或艺术改编",
        "hook": "同一旋律被改编成慢板、爵士和电子三版",
        "words": [
          "variation"
        ]
      },
      {
        "sense": "能够或经常改变",
        "gloss": "variāre + -ābilis：可变的、易变的",
        "hook": "导航时间在 25 与 40 分钟之间反复跳动",
        "words": [
          "variable"
        ]
      },
      {
        "sense": "把多种样子做进一件物",
        "gloss": "varius + agere：使成杂色、使多样化",
        "hook": "金粉点在蓝裙上，单色布料立刻有了层次",
        "words": [
          "variegate"
        ]
      }
    ],
    "memoryHook": "vario「变化·多样」：先有 various(彼此不同的)，种类集合成 variety，发生一次偏离叫 variation，东西会变叫 variable，把多种颜色或形式主动做进去叫 variegate——同一个 vari-，从“不同”一路走到“主动做出不同”。",
    "analogies": [
      "various 与 variety 一形一名：various 说“有各种不同的”，variety 说“这些不同的种类合起来”。",
      "variation 与 variable 都与改变有关：variation 是已经发生的改变或变奏，variable 是“会变的”属性。",
      "variegate 是 variety 的主动化：variety 是自然存在的多种类，variegate 是人或光把多种样子写进同一件物。",
      "与词频或数量无关：various 侧重差异而非 many，variety 侧重类别而非大量。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "rootId": "tum",
    "senses": [
      {
        "sense": "鼓起的组织团块",
        "gloss": "tumor：tumeō + -or，肿起来的结果",
        "hook": "影像上出现一个挤压神经的异常白点",
        "words": [
          "tumor"
        ]
      },
      {
        "sense": "充满鼓动的人群",
        "gloss": "tumultus + -ōsus：骚动、喧闹、动荡",
        "hook": "终场哨响，看台像一口沸腾的锅",
        "words": [
          "tumultuous"
        ]
      },
      {
        "sense": "被撑肿的文字",
        "gloss": "tumidus「swollen」：生理肿胀或文体浮夸",
        "hook": "华丽比喻堆成一只吹胀却空心的气球",
        "words": [
          "tumid"
        ]
      },
      {
        "sense": "开始鼓起来的过程",
        "gloss": "tumēscō = tumeō + -ēscō，过程名词化",
        "hook": "花苞吸足水，慢慢把萼片撑开",
        "words": [
          "tumescence"
        ]
      },
      {
        "sense": "大地隆起的墓丘",
        "gloss": "tumulus「mound, hill」，与 tumeō 同族",
        "hook": "田野中央覆草的圆丘下埋着青铜器",
        "words": [
          "tumulus"
        ]
      }
    ],
    "memoryHook": "tumeo「肿胀·隆起」：组织鼓成 tumor，文字鼓成 tumid，花苞开始鼓叫 tumescence，人群与局势像反复鼓动的浪叫 tumultuous，大地鼓出墓丘叫 tumulus——五词都在看“从平到鼓”。",
    "analogies": [
      "tumor 与 tumulus 都是“鼓起的结果”：一个是组织，一个是土丘。",
      "tumid 与 tumescence 共享 tume-：tumid 说“已经肿着”，tumescence 说“正在开始肿”。",
      "tumultuous 把生理“鼓起”放大到群体情绪：骚动不是皮肤肿，而是人心像鼓面一样被一起顶起来。",
      "医学词与文学词都受同一个具体意象约束：tumid prose 的“浮夸”来自“被撑肿”的比喻，不是随意的同义替换。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "rootId": "ter",
    "senses": [
      {
        "sense": "把自尊磨碎",
        "gloss": "contrītus = con- + terō，ground to pieces → 痛悔的",
        "hook": "更衣室里队长承认失误，声音像被砂纸磨过",
        "words": [
          "contrite"
        ]
      },
      {
        "sense": "把话说磨旧",
        "gloss": "trītus = terō「wear away」的完成分词 → 陈腐的",
        "hook": "毕业典礼上观众提前替演讲者补完下一句",
        "words": [
          "trite"
        ]
      },
      {
        "sense": "朝目标反复摩擦",
        "gloss": "atterō = ad- + terō → 消耗、消耗战",
        "hook": "两队不进攻，只每天逼抢直到一方体力先垮",
        "words": [
          "attrition"
        ]
      },
      {
        "sense": "悔罪状态的名词化",
        "gloss": "contrītiō：con- 彻底 + trit- + -tiō → 痛悔",
        "hook": "忏悔室里说完最后一句后长久沉默",
        "words": [
          "contrition"
        ]
      },
      {
        "sense": "磨下来的残余",
        "gloss": "dētrītus = dēterō「rub away」→ 岩屑、碎屑",
        "hook": "山脚被风化磨落的石片在脚下沙沙作响",
        "words": [
          "detritus"
        ]
      }
    ],
    "memoryHook": "tero / tritus「磨·损耗」：contrite 是把自己磨碎，trite 是把话说磨旧，attrition 是朝目标磨掉对方，contrition 是这种磨碎后的痛悔状态，detritus 是磨下来的碎屑——同一条 ter- 磨损链，从动作一路走到残留物。",
    "analogies": [
      "contrite 与 trite 只差 con-：contrite 是“磨碎自尊”，trite 是“磨旧说法”，前缀决定对象。",
      "contrition 是 contrite 的名词化，-ion 把“痛悔的样子”固定为一种状态。",
      "attrition 与 detritus 展示磨损的两面：attrition 是持续损耗的过程，detritus 是损耗后掉落的固体残余。",
      "池 0 根的纪律：本组 5 词全部是依 tero/tritus 登记的 Claude 补词，不因 deter 拼写相似就把它重新纳入。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  },
  {
    "rootId": "oxy",
    "senses": [
      {
        "sense": "尖锐产生酸的科学命名",
        "gloss": "ὀξύς sharp + γένος birth → oxygen",
        "hook": "急救面罩上的气泡咕噜作响，维持呼吸",
        "words": [
          "oxygen"
        ]
      },
      {
        "sense": "尖与钝的矛盾并置",
        "gloss": "ὀξύς sharp + μωρός dull → oxymoron",
        "hook": "“震耳欲聋的寂静”让人先皱眉又笑出来",
        "words": [
          "oxymoron"
        ]
      },
      {
        "sense": "突然削尖的发作",
        "gloss": "παρά beside + ὀξύς sharp → paroxysm",
        "hook": "深夜咳嗽连成一阵，胸口突然发紧",
        "words": [
          "paroxysm"
        ]
      },
      {
        "sense": "末尾锐读的重音",
        "gloss": "ὀξύς sharp + τόνος tone → oxytone",
        "hook": "老师用手指把最后一个音节的音高向上一挑",
        "words": [
          "oxytone"
        ]
      },
      {
        "sense": "把氧注入某物",
        "gloss": "oxygen + -ate → oxygenate",
        "hook": "鱼缸气石吐出细密气泡，让闷水重新呼吸",
        "words": [
          "oxygenate"
        ]
      }
    ],
    "memoryHook": "ὀξύς「尖锐·敏锐」：oxygen 是“产生酸的尖锐物”，oxygenate 把这口氧注进水里，oxymoron 把尖与钝硬焊在一起，paroxysm 让强度从旁边突然削尖，oxytone 把尖高音落在最后一个音节——同一个“尖”，分别长成科学、动作、修辞、发作与语音。",
    "analogies": [
      "oxygen 与 oxygenate 是名词与动词：一个是气体本身，一个是“把气体加进去”的动作。",
      "oxymoron 与 paroxysm 展示 ὀξύς 的两种比喻：前者把相反的尖钝并置，后者把强度突然推到尖峰。",
      "oxytone 与 oxymoron 都把“尖”投到语言上：oxytone 是重音位置的语音事实，oxymoron 是语义冲突的修辞手法。",
      "根内两条故事不混淆：oxy 既保留 oxygen 的科学命名史，也保留 oxymoron / paroxysm 的文学与医学引申。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-40.draft.ts（group-40）"
      ]
    }
  }
];
