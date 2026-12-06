/**
 * 组批次 group-36（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "hedonism",
    "surface": "hedonism",
    "ipa": {
      "uk": "/ˈhɛdənɪzəm/",
      "us": "/ˈhiːdənɪzəm/"
    },
    "pos": "n",
    "rootIds": [
      "hed-sweet"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "享乐主义；纵欲放任的人生哲学",
    "decomposition": [
      {
        "form": "hedon",
        "lemma": "ἡδύς / ἡδονή",
        "type": "root",
        "lang": "greek",
        "coreImage": "甘甜·惬意"
      },
      {
        "form": "ism",
        "lemma": "-ismos（…主义·学说名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "以乐为宗旨的学说"
      }
    ],
    "morphemeGloss": "hedon-(希腊 ἡδονή「pleasure」，ἡδύς「甘甜·惬意」的名词化) + -ism(-ismos …主义、…学说)：把快乐当作最高善的学说 → 享乐主义；纵欲放任的人生哲学",
    "mnemonic": "有人把人生清单写成“吃遍一条街、看遍所有演唱会”，旁人问他凭什么，他答“快乐就是最高目标”——信奉这套活法的主义，就是 hedonism",
    "examples": [
      {
        "en": "The novel treats hedonism as a short-lived escape rather than a workable philosophy.",
        "zh": "这部小说把享乐主义写成一种短暂的逃避，而不是一套可行的人生哲学。"
      }
    ],
    "collocations": [
      "a philosophy of hedonism",
      "the pursuit of hedonism",
      "hedonism and austerity"
    ],
    "synonyms": [
      "pleasure-seeking",
      "epicureanism",
      "indulgence"
    ],
    "antonyms": [
      "asceticism"
    ],
    "cognates": [
      "hedonist",
      "hedonistic",
      "anhedonia",
      "anhedonic"
    ],
    "irregularities": [
      "词源引文：hedonism ← 现代拉丁 hedonismus ← 希腊 ἡδονή「pleasure」+ -ism；cache 原文明写 grc:ἡδονή「pleasure」+ -ism，并标 etydate=1856（1856 年入英语）。",
      "同形异义分家：本词属 ἡδύς「甘甜·惬意」族（词干 hedon-），与同组 hed（ἕδος / ἕδρα「坐席·安坐」，词干 hedr-/hedron-）词面同为 hed- 而异源，两族不互列 cognates、lemma 不互串。",
      "术语边界：hedonism 指“以快乐为最高善”的哲学立场（名词，指学说），不是单纯“爱玩”；hedonist 指信奉者，hedonistic 是其形容词，三者词性分工。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hedonism'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|grc:ἡδονή<t:pleasure>|-ism|etydate=1856|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/hedonism",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hedonist",
    "surface": "hedonist",
    "ipa": {
      "uk": "/ˈhɛdənɪst/",
      "us": "/ˈhiːdənɪst/"
    },
    "pos": "n",
    "rootIds": [
      "hed-sweet"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "享乐主义者",
    "decomposition": [
      {
        "form": "hedon",
        "lemma": "ἡδύς / ἡδονή",
        "type": "root",
        "lang": "greek",
        "coreImage": "甘甜·惬意"
      },
      {
        "form": "ist",
        "lemma": "-istēs（…的人名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "信奉快乐的人"
      }
    ],
    "morphemeGloss": "hedon-(愉悦、快乐) + -ist(-istēs …的人)：把快乐当成人生目标的人 → 享乐主义者",
    "mnemonic": "派对散场他已经在订明天的门票，嘴里还念着“下一场一定更尽兴”——永远在追下一口甜的那个人，就是 hedonist",
    "examples": [
      {
        "en": "She is no hedonist; she skips dessert to be in bed by ten.",
        "zh": "她可不是享乐主义者——她连甜点都不吃，十点前就上床。"
      }
    ],
    "collocations": [
      "a committed hedonist",
      "an unrepentant hedonist",
      "a born hedonist"
    ],
    "synonyms": [
      "pleasure-seeker",
      "epicure",
      "indulger"
    ],
    "cognates": [
      "hedonism",
      "hedonistic",
      "anhedonia",
      "anhedonic"
    ],
    "irregularities": [
      "词源引文：hedonist ← 现代拉丁 hedonista ← 希腊 ἡδονή「pleasure」+ -ist（表“…的人”）；cache 原文直接给出 grc:ἡδονή + -ist 的组合。",
      "同形异义分家：属 ἡδύς「甘甜·惬意」族（hedon-），与 hed（ἕδρα 坐席）异源分家，不互列 cognates。",
      "构词辨析：-ist 表“信奉…的人”（hedonist 享乐主义者），-ism 表“…主义/学说”（hedonism），-ic 表形容词（hedonistic）；三词同干 hedon-，靠后缀分词性。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hedonist'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|grc:ἡδονή<t:pleasure>|-ist<id:person>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/hedonist",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hedonistic",
    "surface": "hedonistic",
    "ipa": {
      "uk": "/ˈhɛdənɪstɪk/",
      "us": "/hidəˈnɪstɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "hed-sweet"
    ],
    "cefr": "C1",
    "frequencyRank": 35000,
    "difficulty": 2,
    "gloss": "享乐主义的；贪图享乐的",
    "decomposition": [
      {
        "form": "hedon",
        "lemma": "ἡδύς / ἡδονή",
        "type": "root",
        "lang": "greek",
        "coreImage": "甘甜·惬意"
      },
      {
        "form": "istic",
        "lemma": "-istic（hedonist + -ic 形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "沉溺享乐的"
      }
    ],
    "morphemeGloss": "hedon-(快乐) + -istic(hedonist「享乐主义者」+ -ic 的形容词尾)：像享乐主义者那样过活的 → 享乐主义的；贪图享乐的",
    "mnemonic": "假期第一晚他就把闹钟摔进抽屉，接下来两周只做让自己舒服的事——这种从早甜到晚的过法，就是 hedonistic 的",
    "examples": [
      {
        "en": "Their hedonistic road trip stretched from one music festival to the next all summer.",
        "zh": "他们那趟纵情享乐的公路旅行，整个夏天从一场音乐节延伸到下一场。"
      }
    ],
    "collocations": [
      "a hedonistic lifestyle",
      "hedonistic excess",
      "a hedonistic decade"
    ],
    "synonyms": [
      "pleasure-loving",
      "indulgent",
      "self-indulgent"
    ],
    "antonyms": [
      "ascetic"
    ],
    "cognates": [
      "hedonism",
      "hedonist",
      "anhedonia",
      "anhedonic"
    ],
    "irregularities": [
      "词源引文：hedonistic ← hedonist + -ic；cache 原文给出 hedonist + -ic 的组合，hedonist ← 希腊 ἡδονή + -ist。",
      "同形异义分家：属 ἡδύς「甘甜·惬意」族（hedon-），与 hed（ἕδρα 坐席）异源分家，不互列 cognates。",
      "语义重心：hedonistic 多含贬义色彩，形容“沉溺享乐的生活方式”（a hedonistic lifestyle），比中性的 pleasure-seeking 更强；名词 hedonism 可中性可贬。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hedonistic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|hedonist|-ic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/hedonistic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anhedonia",
    "surface": "anhedonia",
    "ipa": {
      "uk": "/ˌan.hɪˈdəʊ.nɪə/",
      "us": "/ˌæn.hiˈdoʊ.ni.ə/"
    },
    "pos": "n",
    "rootIds": [
      "hed-sweet"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "快感缺失（对原本愉悦的事物丧失兴趣与快感）",
    "decomposition": [
      {
        "form": "an",
        "lemma": "ἀν-（无·否定）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "无·抽掉"
      },
      {
        "form": "hedon",
        "lemma": "ἡδύς / ἡδονή",
        "type": "root",
        "lang": "greek",
        "coreImage": "甘甜·惬意"
      },
      {
        "form": "ia",
        "lemma": "-ia（症状·状态名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "无乐的状态"
      }
    ],
    "morphemeGloss": "an-(ἀν- 无、否定) + hedon-(ἡδονή 愉悦) + -ia(-ia 症状·状态名词尾)：愉悦被抽掉的状态 → 快感缺失",
    "mnemonic": "曾经最爱的甜品摆在面前，她却尝不出任何味道，只是机械地放下勺子——那种“甜不甜都无所谓”的状态，就是 anhedonia",
    "examples": [
      {
        "en": "After months of grief she struggled with anhedonia, unable to enjoy the music she once loved.",
        "zh": "几个月的哀伤之后，她饱受快感缺失之苦，从前热爱的音乐也再提不起兴趣。"
      }
    ],
    "collocations": [
      "symptoms of anhedonia",
      "suffer from anhedonia",
      "anhedonia and fatigue"
    ],
    "synonyms": [
      "pleasure loss",
      "inability to feel pleasure"
    ],
    "cognates": [
      "hedonism",
      "hedonist",
      "hedonistic",
      "anhedonic"
    ],
    "irregularities": [
      "词源引文：anhedonia ← 法语 anhédonie（1896 年法国心理学家 Théodule-Armand Ribot 造词）← 希腊 ἀν-「无」+ ἡδονή「pleasure」；cache 原文还给出共同的原始印欧语根 *sweh₂d-（“甜”）。",
      "同形异义分家：否定前缀 an- + ἡδονή（ἡδύς 族），仍属“甘甜·惬意”族（hedon-），与 hed（ἕδρα 坐席）异源分家，不互列 cognates。",
      "术语边界：anhedonia 是精神病理学/心理学诊断用语，指“对原本愉悦的活动丧失兴趣与快感”，是抑郁症的常见症状之一，不是普通的“没心情”；形容词为 anhedonic。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anhedonia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sweh₂d-}}\nFrom {{bor|en|fr|anhédonie}} (coined by [[w:Théodule-Armand Ribot|Ribot]], 1896), from {{der|en|grc|ἀν-}} + {{m|grc|ἡδονή||pleasure}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anhedonia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anhedonic",
    "surface": "anhedonic",
    "ipa": {
      "uk": "/ænhiːˈdɒnɪk/",
      "us": "/ænhɪˈdɑnɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "hed-sweet"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "快感缺失的；丧失愉悦感受的",
    "decomposition": [
      {
        "form": "an",
        "lemma": "ἀν-（无·否定）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "无·抽掉"
      },
      {
        "form": "hedon",
        "lemma": "ἡδύς / ἡδονή",
        "type": "root",
        "lang": "greek",
        "coreImage": "甘甜·惬意"
      },
      {
        "form": "ic",
        "lemma": "-ikos（…的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "无乐的"
      }
    ],
    "morphemeGloss": "an-(无) + hedon-(愉悦) + -ic(-ikos …的形容词尾)：愉悦被抽掉的 → 快感缺失的",
    "mnemonic": "朋友们在演唱会现场尖叫，他却像隔着一层玻璃，全程面无表情地坐着——快感被按了静音键的样子，就是 anhedonic",
    "examples": [
      {
        "en": "The treatment slowly lifted the anhedonic fog that had dulled every afternoon.",
        "zh": "治疗一点点驱散了那种快感缺失的阴霾，此前每个下午都因此黯淡无光。"
      }
    ],
    "collocations": [
      "anhedonic symptoms",
      "feel anhedonic",
      "an anhedonic mood"
    ],
    "synonyms": [
      "pleasure-less",
      "unable to enjoy"
    ],
    "cognates": [
      "hedonism",
      "hedonist",
      "hedonistic",
      "anhedonia"
    ],
    "irregularities": [
      "词源引文：anhedonic ← anhedonia（anhedon(ia)）+ -ic；cache 原文给出 anhedon(ia) + -ic 的派生。",
      "同形异义分家：仍属 ἡδύς「甘甜·惬意」族（hedon-），与 hed（ἕδρα 坐席）异源分家，不互列 cognates。",
      "构词拆分：an-(无) + hedon-(ἡδονή 愉悦) + -ic(形容词尾)，词面 a·n·hedon·ic 中 an- 与 hedon- 的边界易被误读为 a-nhed-onic，教学按 ἀν- + ἡδονή 分界。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anhedonic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{suffix|en|anhedonia|alt1=anhedon(ia)|ic}}.<ref>Compare {{R:OED Online|entry=anhedonia|pos=n|id=7689|date=1972}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/anhedonic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cathedra",
    "surface": "cathedra",
    "ipa": {
      "uk": "/kəˈθiːdɹə/",
      "us": "/kəˈθiːdɹə/"
    },
    "pos": "n",
    "rootIds": [
      "hed"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "讲席；主教宝座（象征权威的职位）",
    "decomposition": [
      {
        "form": "cat",
        "lemma": "κατά（向下）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "向下·就座"
      },
      {
        "form": "hedr",
        "lemma": "ἕδος / ἕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "坐席·安坐"
      },
      {
        "form": "a",
        "lemma": "-a（阴性名词尾，καθέδρα 经拉丁 cathedra）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "那张坐席"
      }
    ],
    "morphemeGloss": "cat-(κατά「down」向下，τ 在 ἕδρα 前同化为 θ，经拉丁 cathedra 作 cat-) + hedr-(ἕδρα 坐席) + -a(阴性名词尾)：向下一坐的那张席位 → 讲席；主教宝座",
    "mnemonic": "教授踩上讲席、翻开讲义，整间教室的声音瞬间静下来——那个“坐着发话”的高台，就是 cathedra",
    "examples": [
      {
        "en": "The newly appointed professor took the cathedra and opened the term’s first lecture.",
        "zh": "新任教授登上讲席，开始了本学期的第一讲。"
      }
    ],
    "collocations": [
      "the cathedra of a professor",
      "a bishop’s cathedra",
      "speak from the cathedra"
    ],
    "synonyms": [
      "lectern",
      "professorial chair",
      "bishop’s throne"
    ],
    "cognates": [
      "polyhedron",
      "dodecahedron",
      "hexahedron",
      "chair"
    ],
    "irregularities": [
      "词源引文：cathedra ← 拉丁 cathedra「seat（座位）」← 希腊 καθέδρα「chair of a teacher, throne（师席、宝座）」← κατά「down」+ ἕδρα「seat」；cache 原文并列其双重词 doublet：chair、chaise。",
      "同形异义分家：本词属 ἕδος / ἕδρα「坐席·安坐」族（词干 hedr-/hedron-），与 hed-sweet（ἡδύς「甘甜·惬意」，词干 hedon-）词面同为 hed- 而异源，两族不互列 cognates、lemma 不互串。",
      "术语边界：cathedra 字面“坐席”，引申为“教授讲席、主教宝座”等权威职位；习语 ex cathedra（“以权威口吻、以正式身份”）即由此而来，教学按正式书面层级处理。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cathedra'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sed-}}\nBorrowed from {{bor|en|la|cathedra||seat}}, from {{der|en|grc|καθέδρα||chair of a teacher, throne}}, from {{m|grc|κατά||down}} + {{m|grc|ἕδρα||seat}}. {{doublet|en|chair|chaise}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cathedra",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "polyhedron",
    "surface": "polyhedron",
    "ipa": {
      "uk": "/ˌpɒlɪˈhiːdɹən/",
      "us": "/ˌpɑliˈhidɹən/"
    },
    "pos": "n",
    "rootIds": [
      "hed"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 2,
    "gloss": "多面体（由平面多边形围成的立体）",
    "decomposition": [
      {
        "form": "poly",
        "lemma": "πολυ-（多）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "许多"
      },
      {
        "form": "hedr",
        "lemma": "ἕδος / ἕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "坐席·安坐"
      },
      {
        "form": "on",
        "lemma": "-on（中性名词尾，经新拉丁 -edron / -hedron）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "围成的面"
      }
    ],
    "morphemeGloss": "poly-(πολυ-「many」多) + hedr-(ἕδρα 坐席，几何中引申为多面体的“面”) + -on(中性名词尾)：由许多面围成的立体 → 多面体",
    "mnemonic": "宝石匠把一块原石切成十几个反光的面，每一面都是一块 hedron(坐席→面)——许多面围成的立体，就是 polyhedron",
    "examples": [
      {
        "en": "The sculptor’s latest work is a bronze polyhedron whose faces cast shifting shadows.",
        "zh": "雕塑家的最新作品是一尊铜制多面体，各个面投下不断变换的影子。"
      }
    ],
    "collocations": [
      "a convex polyhedron",
      "a regular polyhedron",
      "the faces of a polyhedron"
    ],
    "synonyms": [
      "many-sided solid",
      "polygonal solid"
    ],
    "cognates": [
      "cathedra",
      "dodecahedron",
      "hexahedron",
      "chair"
    ],
    "irregularities": [
      "词源引文：polyhedron ← 新拉丁 polyedron ← 希腊 πολύεδρος「having many seats（有许多面的）」← πολυ-「many」+ ἕδρα「seat」；cache 原文注明英语表层构词为 poly- + -hedron，并比较法语 polyèdre。",
      "同形异义分家：属 ἕδρα「坐席」族（hedr-），几何中 ἕδρα 从“坐席”引申为多面体的“面”；与 hed-sweet（ἡδύς 甘甜）异源分家，不互列 cognates。",
      "术语边界：polyhedron 是“多面体”的统称（平面多边形围成的立体），不是“多边形”（polygon ← γωνία 角）；面数由前缀 poly-/dodeca-/hexa- 等标明。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'polyhedron'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la-new|polyedron}}, from {{der|en|grc|πολύεδρος|t=having many seats}}, from {{m|grc|πολυ-||many}} + {{m|grc|ἕδρα||seat}}; compare {{cog|fr|polyèdre}}. {{surf|en|poly-|-hedron}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/polyhedron",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dodecahedron",
    "surface": "dodecahedron",
    "ipa": {
      "uk": "/ˌdəʊ.dɛk.əˈhiː.dɹən/",
      "us": "/ˌdoʊ.dɛk.əˈhiː.dɹən/"
    },
    "pos": "n",
    "rootIds": [
      "hed"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "十二面体",
    "decomposition": [
      {
        "form": "dodeca",
        "lemma": "δωδεκα-（十二）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "十二"
      },
      {
        "form": "hedr",
        "lemma": "ἕδος / ἕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "坐席·安坐"
      },
      {
        "form": "on",
        "lemma": "-on（中性名词尾，经新拉丁 -edron / -hedron）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "围成的面"
      }
    ],
    "morphemeGloss": "dodeca-(δωδεκα-「twelve」十二) + hedr-(ἕδρα 坐席→面) + -on(中性名词尾)：由十二个面围成的立体 → 十二面体",
    "mnemonic": "足球表面那些正五边形皮块拼出的立体，恰好是十二个面——十二个 hedron(面) 圈起来的，就是 dodecahedron",
    "examples": [
      {
        "en": "For the geometry lesson the teacher built a cardboard dodecahedron from twelve congruent pentagons.",
        "zh": "为了那节几何课，老师用十二个全等的正五边形折了一个纸板十二面体。"
      }
    ],
    "collocations": [
      "a regular dodecahedron",
      "build a dodecahedron",
      "the twelve faces of a dodecahedron"
    ],
    "synonyms": [
      "twelve-sided solid"
    ],
    "cognates": [
      "cathedra",
      "polyhedron",
      "hexahedron",
      "chair"
    ],
    "irregularities": [
      "词源引文：dodecahedron ← 希腊 δωδεκάεδρον；cache 原文注明英语表层构词等价于 dodeca- + -hedron（十二 + 面）。",
      "同形异义分家：属 ἕδρα「坐席→面」族（hedr-），与 hed-sweet（ἡδύς 甘甜）异源分家，不互列 cognates。",
      "术语边界：正十二面体（regular dodecahedron）是五个柏拉图立体之一，由 12 个正五边形围成；普通 dodecahedron 可泛指任意十二面体。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dodecahedron'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|δωδεκάεδρον}}. Equivalent to {{af|en|dodeca-|-hedron}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dodecahedron",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hexahedron",
    "surface": "hexahedron",
    "ipa": {
      "uk": "/hɛksəˈhiːdɹən/",
      "us": "/hɛksəˈhiːdɹən/"
    },
    "pos": "n",
    "rootIds": [
      "hed"
    ],
    "cefr": "C1",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "六面体（立方体即其一例）",
    "decomposition": [
      {
        "form": "hexa",
        "lemma": "ἑξα-（六）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "六"
      },
      {
        "form": "hedr",
        "lemma": "ἕδος / ἕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "坐席·安坐"
      },
      {
        "form": "on",
        "lemma": "-on（中性名词尾，经新拉丁 -edron / -hedron）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "围成的面"
      }
    ],
    "morphemeGloss": "hexa-(ἑξα-「six」六) + hedr-(ἕδρα 坐席→面) + -on(中性名词尾)：由六个面围成的立体 → 六面体",
    "mnemonic": "骰子六个面、六种点数，随便一掷都是同一个立体——六个 hedron(面) 拼成的，就是 hexahedron",
    "examples": [
      {
        "en": "Each window of the pavilion is a glass hexahedron that catches the afternoon light.",
        "zh": "展馆的每一扇窗都是一个玻璃六面体，承接下午的光线。"
      }
    ],
    "collocations": [
      "a regular hexahedron",
      "the hexahedron has six faces",
      "a glass hexahedron"
    ],
    "synonyms": [
      "six-sided solid"
    ],
    "cognates": [
      "cathedra",
      "polyhedron",
      "dodecahedron",
      "chair"
    ],
    "irregularities": [
      "词源引文：hexahedron ← 构词复合 hexa + hedron；cache 原文给出 confix hexa + hedron 的组合，并注明与 sexahedron 互为部分双重词。",
      "同形异义分家：属 ἕδρα「坐席→面」族（hedr-），与 hed-sweet（ἡδύς 甘甜）异源分家，不互列 cognates。",
      "术语边界：hexahedron 泛指六面体，其中正六面体即立方体 cube（五个柏拉图立体之一）；教学以 cube 作 hexahedron 的具体例子。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hexahedron'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|hexa|hedron}}. {{piecewise doublet|en|sexahedron}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hexahedron",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "chair",
    "surface": "chair",
    "ipa": {
      "uk": "/t͡ʃɛə/",
      "us": "/t͡ʃɛɚ/"
    },
    "pos": "n",
    "rootIds": [
      "hed"
    ],
    "cefr": "A2",
    "frequencyRank": 500,
    "difficulty": 1,
    "gloss": "椅子；（会议、系所的）主席席位",
    "decomposition": [
      {
        "form": "chair",
        "lemma": "καθέδρα / ἕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "坐席·安坐"
      }
    ],
    "morphemeGloss": "整词回指 καθέδρα / ἕδρα：Middle English chayere ← Old French chaiere ← Latin cathedra「seat」← Greek καθέδρα（κατά 向下 + ἕδρα 坐席）——一路都是“坐的东西” → 椅子",
    "mnemonic": "会议室里其他人还站着，她拉开桌首那把椅子坐下，全场才跟着落座——坐下去的那件日常家具，就是 chair",
    "examples": [
      {
        "en": "He pulled up a chair and stayed to help us finish the repairs.",
        "zh": "他拉过一把椅子坐下，留下来帮我们把修理的活儿干完。"
      }
    ],
    "collocations": [
      "a wooden chair",
      "pull up a chair",
      "the chair of the department"
    ],
    "synonyms": [
      "seat",
      "stool"
    ],
    "cognates": [
      "cathedra",
      "polyhedron",
      "dodecahedron",
      "hexahedron"
    ],
    "irregularities": [
      "root-teaching-required：chair 是 hed（ἕδος / ἕδρα「坐席·安坐」）根 A2 教学锚点——最普通的“椅子”经 chayere ← Old French chaiere ← Latin cathedra ← Greek καθέδρα（κατά 向下 + ἕδρα 坐席）一路回到“坐的东西”，学生由此知道日常 chair 与书面 cathedra、几何 -hedron 同出一根，再学 -hedron 家族就有共同抓手。",
      "fallback 登记：本词 origin=claude-fallback——共享池 25 按 coreImage 分流，hedon- 系归 hed-sweet，坐·安坐义池内仅 cathedra/polyhedron/dodecahedron/hexahedron 4 词（octahedron/sanhedrin 证据前审无 English Etymology+IPA 废弃），缺口 1 词由 Claude 依 originForm hedra「坐席」补 chair，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。",
      "词源链与拆解：cache 原文给出 chair ← 中古英语 chayere ← 古法语 chaiere/chaire ← 拉丁 cathedra「seat」← 希腊 καθέδρα ← κατά「down」+ ἕδρα「seat」，并注明 chair 与 cathedra、chaise 互为 doublet；故 decomposition 整词回指 καθέδρα / ἕδρα（单 root 词素，不设前后缀）。",
      "多义注记：chair 名词主干为“椅子”，第二名词义为“（会议、系所的）主席席位/主席”（the chair of the department）；动词 chair 意为“主持”。台账 pos=n，取“椅子”为主释，主席义作次常用名词义。",
      "同形异义分家：本词属 ἕδρα「坐席」族，与 hed-sweet（ἡδύς 甘甜，hedonism 等）异源，不互列 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chair'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:chayere|tree=1}}\n{{root|en|ine-pro|*sed-}}\nFrom {{inh|en|enm|chayere}}, {{m|enm|chayer}}, {{m|enm|chayre}}, from {{der|en|fro|chaiere}}, {{m|fro|chaere}}, from {{der|en|la|cathedra|t=seat}}, from {{der|en|grc|καθέδρα}}, from {{m|grc|κατά|t=down}} + {{m|grc|ἕδρα|t=seat}}. Partially displaced native {{m|en|stool}} and {{m|en|settle}}, which now have more specialised senses. {{doublet|en|cathedra|chaise}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/chair",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "elevate",
    "surface": "elevate",
    "ipa": {
      "uk": "/ˈɛləveɪt/",
      "us": "/ˈɛləveɪt/"
    },
    "pos": "v",
    "rootIds": [
      "lev"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 2,
    "gloss": "提高，提升；提拔",
    "decomposition": [
      {
        "form": "e",
        "lemma": "ex-（ē- 向上·向外）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向上·向外"
      },
      {
        "form": "lev",
        "lemma": "levare / levis",
        "type": "root",
        "lang": "latin",
        "coreImage": "举起·减轻"
      },
      {
        "form": "ate",
        "lemma": "-āre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使之举起"
      }
    ],
    "morphemeGloss": "e-(ex- 的 ē- 变体，向上、向外) + lev-(levō「to raise, lift up」举起) + -ate(-āre 动词尾)：使…向上举 → 提高，提升；提拔",
    "mnemonic": "建筑工地上升降机把一桶水泥从地面稳稳送上去——让什么 e(向上) lev(举) 起来，就是 elevate",
    "examples": [
      {
        "en": "The new policy aims to elevate basic reading standards across every county school.",
        "zh": "新政策的目标是提升全县每一所学校的阅读基本标准。"
      }
    ],
    "collocations": [
      "elevate the discussion",
      "elevate to the rank of",
      "elevate a platform"
    ],
    "synonyms": [
      "raise",
      "lift",
      "promote"
    ],
    "antonyms": [
      "lower"
    ],
    "cognates": [
      "alleviate",
      "lever",
      "leverage",
      "levitate"
    ],
    "irregularities": [
      "root-teaching-required：elevate 是 levare / levis「举起·减轻」根 B2 教学锚点——e-(ex- ē- 向上) + lev-(举) + -ate(动词尾) 把“提高、提拔”还原成“使…向上举”，学生由此抓住 lev- = 举，再进 alleviate(减轻) / lever(杠杆) / leverage(杠杆作用) / levitate(悬浮) 就有共同抓手。",
      "词源引文：elevate ← 中古英语 elevaten ← 盎格鲁-法语 elevat- ← 拉丁 ēlevātus，ēlevō 的完成时被动分词；cache 原文明写 ēlevō = ex-(ē-「out, up」) + levō「to raise, lift up」。",
      "语义重心：elevate 既指物理“升高”（elevate the platform），也指抽象“提升、提拔”（elevate the discussion / elevate her to manager）；正式程度高于 raise。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'elevate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{etymon|en|id=verb|:inh|enm:elevaten<ety:af<elevat<ety:der<la:ēlevātus>>><-en<id:infinitival>>>|tree=1}}\nFrom {{inh|en|enm|elevaten||to raise up, erect; to elate, inflate ({{ng|e.g. with pride}}); ({{ng|alchemy}}) to vaporize; ({{ng|of a bone, excressence, blood vessel}}) to protrude}}, from {{af|enm|elevat|-en|alt1=elevat(e)|t1=({{ng|in physical elevation, in rank, in altitude above the horizon}}) high|pos1=also used as the past participle of ''elevaten''|id2=infinitival|pos2=verb-forming suffix|nocat=1}}, further from {{der|en|la|ēlevātus}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|ēlevō||to raise, lift up}}, from {{m|la|ex-|ē-|t=out}} + {{m|la|levō||to make light, to lift}}, from {{m|la|levis||light}} + {{m|la|-ō|id=denominative|pos=verb-forming suffix}}; see [[levity]] and [[lever]].\n\n====Pronunciation====\n* {{IPA|en|/ˈɛləveɪt/}}\n* {{audio|en|LL-Q1860 (eng)-Vealhurl-elevate.wav|a=Southern England}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To [[raise]] (something) to a [[higher]] [[position]].\n#: {{syn|en|lift|raise}}\n#: {{ant|en|drop|lower}}\n#: {{ux|en|The doctor told me '''elevating''' my legs would help reduce the swelling.}}\n#* {{quote-book|en|year=1534|author={{w|William Marshall (translator)|William Marshall}}; w:George Joye|title=A Prymer in Englyshe|location=London|publisher=William Marshall|url=http://name.umdl.umich.edu/A05789.0001.001\n|passage=The Grace or Blessynge of the table to be sayed of chyldren standynge before it, thyr handes '''eleuated''' and [[joined|ioyned]] [[together|to gyder]]}}\n#* {{RQ:Shakespeare Winter's Tale|act=V|scene=ii|passage=She had one eye declined for the loss of her husband, another '''elevated''' that the oracle was fulfilled: {{...}}}}\n#* '''1750''', {{w|Samuel Johnson}}, ''{{w|The Rambler}},'' No.{{nbsp}}25, 12{{nbsp}}June, 1750, Volume{{nbsp}}1, London: J. Payne and J. Bouquet, 1752, p.{{nbsp}}216,<sup>[http://name.umdl.umich.edu/004772607.0001.001]</sup>\n#*: We know that a few strokes of the axe will lop a cedar; but what arts of cultivation can '''elevate''' a shrub?\n#* {{RQ:Conrad Outcast|chapter=V|page=138|passage=Abdulla expressed his surprise by '''elevating''' his eyebrows.}}\n# {{lb|en|transitive}} To [[promote]] (someone) to a higher [[rank]].\n#: {{syn|en|exalt|promote|Thesaurus:aggrandize}}\n#: {{ant|en|demote|Thesaurus:demean}}\n#* {{quote-book|en|year=1682|author=w:Aphra Behn|chapter=w:The Roundheads or, The Good Old Cause|location=London|publisher=D. Brown|title=et al.|section=act I, scene 1|page=6|url=http://name.umdl.umich.edu/A27320.0001.001\n|passage=Hard Fate of Greatness, We so highly '''Elevated'''<br>Are more expos’d to Censure than the little ones,}}\n#* {{RQ:Wollstonecraft Vindication Women|page=24|passage=Nothing can set the regal character in a more contemptible point of view, than the various crimes that have '''elevated''' men to the supreme dignity.}}\n#* {{quote-book|en|year=1961|author=w:Joseph Heller|title=w:Catch-22|location=New York|publisher=Dell|chapter=29|page=334|url=https://archive.org/details/catch19612200hell\n|passage={{...}} that’s the way things go when you '''elevate''' mediocre people to positions of authority.}}\n#* {{quote-book|en|year=2014|author=A. D. Wright|title=The Early Modern Papacy\n|passage=Much has also been made recently of the distorting effects exerted on the administration of Urban VIII by the interests of the Barberini nephews, especially of the two '''elevated''' to cardinal status.}}\n#* {{quote-book|en|year=2014|author=Guy W. Lecky-Thompson|title=Inside SharePoint 2007 Administration|page=55\n|passage=At that point, you have to '''elevate''' the account's rights, activate the feature, and then demote the account again.}}\n## {{lb|en|computing}} To temporarily grant a [[program]] additional [[security]] [[privilege]]s to the system to perform a privileged action (usually on the program's [[request]]).\n##: {{ux|en|Did you forget that all programs that modify the [[registry]] need to be '''elevated'''?}}\n# {{lb|en|transitive}} To [[confer]] [[honor]] or [[nobility]] on (someone).\n#: {{syn|en|ennoble|exalt|honor|Thesaurus:aggrandize}}\n#: {{ux|en|The traditional worldview '''elevates''' man as the pinnacle of creation.}}\n#* '''1591''', {{w|Edmund Spenser}}, “Virgils Gnat” in ''Complaints,'' London: William Ponsonbie,<sup>[http://name.umdl.umich.edu/A12774.0001.001]</sup>\n#*: That none, whom fortune freely doth aduaunce,\n#*: Himselfe therefore to heauen should '''eleuate''':\n#*: For loftie type of honour through the glaunce\n#*: Of enuies dart, is downe in dust prostrate;\n# {{lb|en|transitive}} To make (something or someone) more [[worthy]] or of greater [[value]].\n#: {{ux|en|A talented chef can '''elevate''' everyday ingredients into gourmet delights.}}\n#* {{quote-book|en|year=1682|author=w:John Dryden|title=The Medal|location=Edinburgh|chapter=Epistle to the Whigs|url=http://name.umdl.umich.edu/A36648.0001.001\n|passage={{...}} if you encourage a young Beginner, who knows but he may '''elevate''' his stile a little,}}\n#* {{quote-book|en|year=1768|author=w:William Gilpin|title=An Essay upon Prints|location=London|publisher=J. Robson|chapter=1|page=33|url=http://name.umdl.umich.edu/004859666.0001.000\n|passage=He is the true artist, who copies nature; but, where he finds her mean, '''elevates''' her from his own ideas of beauty.}}\n#* {{RQ:Dickens David Copperfield|chapter=|page=|passage=You can’t think how it '''elevates''' him in my opinion, to know for certain that he’s really conscientious!}}\n# {{lb|en|transitive}} To [[direct]] (the [[mind]], [[thought]]s, etc.) toward more worthy things.\n#* {{quote-book|en|year=1665|author=w:Robert Boyle|title=Occasional Reflections upon Several Subjects|location=London|publisher=Henry Herringman|section=Section 4, Chapter 4, pp. 73-74|url=http://name.umdl.umich.edu/A29010.0001.001\n|passage={{...}} the devout Christian improves the Blessings he receives of this inferiour World, to '''elevate''' his mind above it:}}\n#* {{quote-book|en|year=1999|author=w:Ahdaf Soueif|title=The Map of Love|location=New York|publisher=Anchor Books|year_published=2000|chapter=18|pageurl=https://books.google.ca/books?id=U8zhW9KiI8kC&printsec=frontcover#v=onepage&q&f=false\n|passage=On the whole I would regard serious art as a means to '''elevate''' the emotions and educate the spirit {{...}}}}\n# {{lb|en|transitive}} To [[increase]] the [[intensity]] or [[degree]] of (something).\n#: {{syn|en|increase|raise|Thesaurus:increase}}\n#: {{ant|en|decrease|diminish|lower|reduce|Thesaurus:decrease}}\n#: {{ux|en|Some drugs have the [[side effect]] of '''elevating''' your blood sugar level.}}\n## {{lb|en|dated}} To increase the [[loudness]] of (a sound, especially one's voice).\n##* {{RQ:Fielding Tom Jones|5|14|10|191|text={{...}} the Uncle had more than once '''elevated''' his Voice, so as to be heard down Stairs;}}\n##* {{RQ:London Sea-Wolf|chapter=3|page=20|passage=“We’ll see to that,” Wolf Larsen answered, and '''elevated''' his voice in a call of “Cooky!”}}\n# {{lb|en|transitive|obsolete}} To lift the [[spirit]]s of (someone)\n#: {{syn|en|cheer up|elate|Thesaurus:gladden}}\n#: {{ant|en|depress|sadden|Thesaurus:sadden}}\n#* {{RQ:Milton Paradise Lost|book=8|lines=633-634|text={{...}} Hope '''elevates''', and joy<br>Bright’ns his Crest,|year=1873}}\n#* '''1759''', {{w|Adam Smith}}, ''{{w|The Theory of Moral Sentiments}},'' Edinburgh: A. Kincaid and J. Bell, Part{{nbsp}}1, Section{{nbsp}}2, Chapter{{nbsp}}1, p.{{nbsp}}20,<sup>[http://name.umdl.umich.edu/004894986.0001.000]</sup>\n#*: It gives us the [[spleen]] {{...}} to see another too happy or too much '''elevated''', as we call it, with any little piece of good fortune.\n# {{lb|en|dated|colloquial|humorous}} To [[intoxicate]] in a slight degree; to make (someone) [[tipsy]].\n#* {{quote-journal|en|date=23 October 1755|author={{w|George Colman the Elder|George Colman}}; w:Bonnell Thornton|journal={{w|The Connoisseur (newspaper)|The Connoisseur}}|number=91|volume=2|location=London|publisher=R. Baldwin|year_published=1756|page=557|url=http://name.umdl.umich.edu/004813445.0001.002\n|passage=''{{w|Richard Steele|Steele}}'' entertained them till he was tipsy; when the same wine that stupified him, only served to '''elevate''' ''{{w|Joseph Addison|Addison}},'' who took up the ball just as ''Steele'' dropt it, and kept it up for the rest of the evening.}}\n#* {{RQ:Boswell Johnson|volume=2|text=[Johnson,] from drinking only water, supposed every body who drank wine to be '''elevated'''}}\n#* {{RQ:Scott Peveril of the Peak|volume=I|chapter=3|page=92|text={{...}} the '''elevated''' Cavaliers {{...}} sent to Roger Raine of the Peveril Arms {{...}} for two tubs of merry [[stingo]]}}\n# {{lb|en|obsolete|[[Latinism]]}} To attempt to make (something) seem less [[important]], [[remarkable]], etc.\n#: {{syn|en|lessen|detract|disparage|Thesaurus:debase|Thesaurus:demean}}\n#* '''1660''', {{w|Jeremy Taylor}}, ''Ductor Dubitantium,'' London: Richard Royston, Volume{{nbsp}}1, Chapter{{nbsp}}4, Rule{{nbsp}}2, p.{{nbsp}}126,<sup>[http://name.umdl.umich.edu/A63844.0001.001]</sup>\n#*: {{...}} the Arabian Physicians {{...}} endevour to '''elevate''' and lessen the thing [''i.e.'' belief in the {{w|virgin birth of Jesus}}], by saying, It is not wholly beyond the force of nature, that a Virgin should conceive {{...}}\n\n=====Derived terms=====\n{{col|en|superelevate|elevatingly\n|re-elevate}}\n\n=====Related terms=====\n* {{l|en|elevatable}}\n* {{l|en|elevation}}\n* {{l|en|elevator}}\n* {{l|en|elevatory}}\n\n=====Translations=====\n{{trans-top|raise}}\n* Arabic: {{t+|ar|رفع}}\n* Azerbaijani: {{t|az|ucaltmaq}}, {{t|az|yüksəltmək}}\n* Bulgarian: {{t+|bg|издигам}}\n* Esperanto: {{t|eo|levi}}, {{t+|eo|altigi}}, {{t|eo|plialtigi}}\n* Estonian: {{t|et|tõstma}}\n* Finnish: {{t+|fi|nostaa}}, {{t+|fi|kohottaa}}\n* French: {{t+|fr|élever}}\n* German: {{t+|de|erhöhen}}, {{t+|de|anheben}}\n* Gothic: {{t|got|𐌷𐌰𐌿𐌷𐌾𐌰𐌽}}\n* Greek:\n*: Ancient Greek: {{t|grc|ὑψόω}}\n* Hungarian: {{t+|hu|emel}}\n* Icelandic: {{t|is|hækka}}\n* Irish: {{t|ga|ardaigh}}\n* Italian: {{t+|it|elevare}}\n* Latin: {{t|la|levo}}, {{t|la|elevo}}, {{t|la|extollō}}\n* Mansi:\n*: Northern Mansi: {{t|mns-nor|а̄лмаяӈкве}}, {{t|mns-nor|а̄лмуӈкве}}\n* Māori: {{t|mi|whakatairanga}}, {{t|mi|kōranga}}, {{t|mi|whakateitei}}\n* Old English: {{t|ang|āhebban}}\n* Polish: {{t+|pl|podnosić|impf}}, {{t+|pl|podnieść|pf}}, {{t+|pl|wynosić|impf}}, {{t+|pl|wynieść|pf}}\n* Portuguese: {{t+|pt|elevar}}\n* Russian: {{t+|ru|поднима́ть|impf}}, {{t+|ru|подня́ть|pf}}\n* Sanskrit: {{t|sa|रोपयति}}\n* Spanish: {{t+|es|elevar}}, {{t+|es|levantar}}, {{t+|es|subir}}\n* Ugaritic: {{t|uga|𐎐𐎌𐎀}}\n{{trans-bottom}}\n\n{{trans-see|promote|promote}}\n\n{{trans-see|ennoble|ennoble}}\n\n{{trans-top|elate}}\n* Bulgarian: {{t+|bg|въздигам}}\n* Esperanto: {{t|eo|ĝojigi}}\n* Polish: {{t|pl|[[dodawać]] [[otucha|otuchy]]|impf}}, {{t|pl|[[dodać]] [[otucha|otuchy]]|pf}}, {{t+|pl|podnosić na duchu|impf}}, {{t+|pl|podnieść na duchu|pf}}\n{{trans-bottom}}\n\n{{trans-top|increase the intensity of}}\n* Bulgarian: {{t+|bg|повишавам}}\n* Esperanto: {{t|eo|pligrandigi}}, {{t|eo|plialtigi}}\n* French: {{t+|fr|augmenter}}\n* German: {{t+|de|erhöhen}}\n* Italian: {{t+|it|aumentare}}\n* Polish: {{t+|pl|podwyższać|impf}}, {{t+|pl|podwyższyć|pf}}, {{t+|pl|ulepszać|impf}}, {{t+|pl|ulepszyć|pf}}, {{t+|pl|zwiększać|impf}}, {{t+|pl|zwiększyć|pf}}\n* Spanish: {{t+|es|subir}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/elevate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "alleviate",
    "surface": "alleviate",
    "ipa": {
      "uk": "/əˈliː.vi.eɪt/",
      "us": "/əˈli.vi.eɪt/"
    },
    "pos": "v",
    "rootIds": [
      "lev"
    ],
    "cefr": "C1",
    "frequencyRank": 8000,
    "difficulty": 2,
    "gloss": "减轻，缓和（痛苦、负担、问题）",
    "decomposition": [
      {
        "form": "al",
        "lemma": "ad-（同化为 al-，向…·使…）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向…·使…"
      },
      {
        "form": "lev",
        "lemma": "levare / levis",
        "type": "root",
        "lang": "latin",
        "coreImage": "举起·减轻"
      },
      {
        "form": "iate",
        "lemma": "-iāre（alleviō 动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使之变轻"
      }
    ],
    "morphemeGloss": "al-(ad- 在 l 前同化，向…·使…) + lev-(levis「light」轻、levāre「to lighten」使轻) + -iate(-iāre 动词尾)：使…变轻 → 减轻，缓和",
    "mnemonic": "护士把热水袋敷在她肿起的脚踝上，疼痛一点点退下去——al(向…) lev(轻) 让痛变轻，就是 alleviate",
    "examples": [
      {
        "en": "Planting trees along the canal should alleviate the summer flooding in the valley.",
        "zh": "沿运河植树应当能减轻山谷夏季的洪涝。"
      }
    ],
    "collocations": [
      "alleviate poverty",
      "alleviate suffering",
      "alleviate the pressure"
    ],
    "synonyms": [
      "relieve",
      "ease",
      "mitigate"
    ],
    "antonyms": [
      "aggravate",
      "worsen"
    ],
    "cognates": [
      "elevate",
      "lever",
      "leverage",
      "levitate"
    ],
    "irregularities": [
      "词源引文：alleviate ← 拉丁 alleviātus，alleviō / alleviāre「to lighten; to alleviate（使变轻；减轻）」的完成时被动分词；cache 原文注明表层构词 al- + levis 的 lev- + i- + -ate。",
      "构词拆分：ad-「向…」在 l 前同化为 al-（alleviō = ad- + levō），故词面 all- 而非 ad-；root 仍为 lev-，与 elevate 同干。",
      "语义重心：alleviate 是“使（痛苦、负担、问题）变轻”，宾语常为 suffering / poverty / pressure / flooding；比 relieve 更书面，比 solve 弱（只减轻、未必解决）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'alleviate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|la-lat|alleviatus}}, past participle of {{m|la|allevio|alleviāre|t=to lighten; to alleviate}}. {{surf|en|al-#Etymology_2|la:levis|alt2=lev-|-i-|-ate<id:verb>}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/alleviate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lever",
    "surface": "lever",
    "ipa": {
      "uk": "/ˈliː.və/",
      "us": "/ˈlɛv.ɚ/"
    },
    "pos": "n",
    "rootIds": [
      "lev"
    ],
    "cefr": "B1",
    "frequencyRank": 7000,
    "difficulty": 2,
    "gloss": "杠杆；（用来撬动局面的）手段",
    "decomposition": [
      {
        "form": "lev",
        "lemma": "levare / levis",
        "type": "root",
        "lang": "latin",
        "coreImage": "举起·减轻"
      },
      {
        "form": "er",
        "lemma": "-ātor（…的器具/人名词尾，经古法语 -eor / -er）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "举起之具"
      }
    ],
    "morphemeGloss": "lev-(levō「to raise」举起) + -er(-ātor 表器具的名词尾，经古法语 leveor)：用来举起重物的器具 → 杠杆；引申为撬动局面的手段",
    "mnemonic": "修车师傅把铁棍插进轮胎底下，轻轻一压车身就抬起来了——那根用轻撬重的棍子，就是 lever",
    "examples": [
      {
        "en": "She used a lever to pry the stone slab off the buried well.",
        "zh": "她用一根撬棍把石板从那口被掩埋的井上撬开。"
      }
    ],
    "collocations": [
      "a lever arm",
      "pull the lever",
      "use a lever to lift"
    ],
    "synonyms": [
      "crowbar",
      "bar",
      "means"
    ],
    "cognates": [
      "elevate",
      "alleviate",
      "leverage",
      "levitate"
    ],
    "irregularities": [
      "root-teaching-required：lever 是 levare / levis「举起」根 B1 教学锚点——lev-(举) + -er(-ātor 器具名词尾) 把“杠杆”还原成“举起重物的器具”，学生由此记住 lev- = 举，再进 elevate / alleviate / leverage / levitate 就有共同抓手。",
      "词源引文：lever ← 中古英语 lever / levore ← 古法语 leveor「a lifter, lever」← 拉丁 levātor「a lifter」← levō「to raise」；cache 原文给出 levator 为双重词，并在首段标注共同原始印欧语根 *h₁lengʷʰ-。",
      "词性注记：lever 名词既指机械“杠杆”，也引申为“施加影响的手段/筹码”；动词 lever 意为“用杠杆撬起、施加影响”，常与 up 连用。台账 pos=n，取名词主干。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lever'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*h₁lengʷʰ-}}\nFrom {{inh|en|enm|lever}}, {{m|enm|levore}}, {{m|enm|levour}}, from {{der|en|fro|leveor}}, {{m|fro|leveur|t=a lifter, lever (also {{der|en|fro|-}} and {{der|en|fr|levier}})}}, from {{der|en|la|levātor|t=a lifter}}, from {{m|la|levō|t=to raise}}. {{doublet|en|levator}}.\n\n====Noun====\n{{en-noun}}\n\n# {{lb|en|mechanics}} A [[rigid]] piece which is capable of [[turn]]ing about one point, or [[axis]] ([[fulcrum]]), and in which are two or more other points where forces are applied; &mdash; used for transmitting and modifying force and motion.\n## Specifically, a [[bar]] of metal, wood or other rigid substance, used to exert a pressure, or sustain a weight, at one point of its length, by receiving a force or power at a second, and turning at a third on a fixed point called a fulcrum. It is usually named as the first of the six mechanical powers, and is of three kinds, according as either the fulcrum F, the weight W, or the power P, respectively, is situated between the other two, as in the figures.\n##* {{quote-journal|en|year=1952|month=September|title=Modernised Pull-and-Push Trains|journal=Railway Magazine|page=617|text=Retractable steps and handrails are provided on each side of the cars. The steps, which are under the control of the guard, are operated by hand '''levers''' in the entrance vestibule.}}\n# A small such piece to [[trigger]] or [[control]] a mechanical device (like a [[switch]] or a [[button]]).\n# {{lb|en|mechanics}} A [[bar]], as a [[capstan bar]], applied to a rotatory piece to turn it.\n#* {{quote-journal|en|date=2012-03\n|author=w:Henry Petroski\n|title=Opening Doors\n|volume=100|issue=2|page=112–3\n|magazine=w:American Scientist\n|url=http://www.americanscientist.org/issues/pub/opening-doors\n|passage=A doorknob of whatever roundish shape is effectively a continuum of '''levers''', with the axis of the latching mechanism&mdash;known as the spindle&mdash;being the fulcrum about which the turning takes place.}}\n# {{lb|en|mechanics}} An [[arm]] on a [[rock shaft]], to give motion to the shaft or to obtain motion from it.\n# {{lb|en|obsolete|except in generalized senses below}} A [[crowbar]].\n#* {{quote-book|en|year=1613|author=w:John Marston; William Barksted|title=The Insatiate Countess|section=IV.1\n|passage=My lord, I brained him with a '''lever''' my neighbour lent me, and he stood by and cried, ‘Strike home, old boy!’}}\n\n=====Synonyms=====\n{{col|en|jimmy|}}\n\n=====Derived terms=====\n{{col|en|delever|exolever|leverless|leverman|microlever|multilever|underlever\n|beer lever|back lever|pull a lever|front lever|lever action|lever arm|lever shears|ratchet lever|reversing lever|shift lever|side-lever|tuning lever}}\n\n=====Related terms=====\n{{col|en\n|levant,Levant\n|levator<qq:doublet>\n|alleviate\n|elevator,elevate\n|leaven\n|levitator,levitate\n}}\n\n=====Translations=====\n{{trans-top|rigid piece}}\n* Afrikaans: {{t|af|hefboom}}\n* Albanian: {{t+|sq|lloz|m}}, {{t+|sq|levë|f}}\n* Arabic: {{t|ar|مُخْل|m}}, {{t|ar|مُحْل|m}}, {{t|ar|عَتَلَة|f}}, {{t|ar|رَافِعَة|f}}\n* Armenian: {{t+|hy|լծակ}}\n* Azerbaijani: {{t|az|ling}}\n* Bashkir: {{t|ba|һалмауыр}}\n* Basque: {{t|eu|palanka}}, {{t|eu|altxaprima}}\n* Belarusian: {{t|be|падва́жнік|m}}, {{t|be|вага́р|m}}, {{t|be|рыча́г|m}}\n* Bengali: {{t+|bn|লিভার}}\n* Bulgarian: {{t+|bg|лост|m}}\n* Burmese: {{t+|my|ကုတ်}}\n* Catalan: {{t+|ca|alçaprem|m}}, {{t+|ca|palanca|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|槓桿|tr=gànggǎn}}\n* Czech: {{t+|cs|páka|f}}\n* Danish: {{t+|da|vægtstang|c}}\n* Dutch: {{t+|nl|hefboom|m}}\n* Esperanto: {{t|eo|baskulo}}, {{t+|eo|levstango}}, {{t|eo|levilo}}\n* Estonian: {{t+|et|kang}}\n* Finnish: {{t+|fi|vipu}}\n* French: {{t+|fr|levier|m}}\n* Frisian:\n*: West Frisian: {{t|fy|hefbeam|c}}, {{t|fy|hefaerm|c}}\n* Galician: {{t+|gl|cambón|m}}, {{t+|gl|panca|f}}, {{t|gl|perpau|m}}, {{t|gl|palferro|m}}, {{t|gl|alzaprema|f}}, {{t|gl|palastra|f}}, {{t+|gl|mourón|m}}, {{t|gl|gurra|f}}, {{t|gl|bimbarra|f}}\n* Georgian: {{t|ka|ბერკეტი}}\n* German: {{t+|de|Hebel|m}}\n* Greek: {{t+|el|μοχλός|m}}\n*: Ancient Greek: {{t|grc|μοχλός|m}}\n* Gujarati: {{t|gu|ઉચ્ચાલક}}\n* Hebrew: {{t+|he|מָנוֹף|m|tr=manóf}}\n* Hindi: {{t|hi|उत्तोलक|m}}, {{t+|hi|लीवर|m}}\n* Hungarian: {{t+|hu|emelő}}, {{t+|hu|emelőrúd}}\n* Icelandic: {{t|is|vogarstöng|f}}, {{t|is|lyftistöng|f}}\n* Indonesian: {{t+|id|tuas}}, {{t+|id|pengungkit}}\n* Irish: {{t|ga|luamhán|m}}\n* Italian: {{t+|it|leva|f}}\n* Japanese: {{t+|ja|梃子|tr=てこ, teko}}\n* Kazakh: {{t|kk|иінтірек}}\n* Khmer: {{t|km|គម្នាស់}}, {{t|km|ដងថ្លឹង}}\n* Korean: {{t+|ko|지레|}}\n* Kyrgyz: {{t|ky|рычаг}}\n* Lao: {{t+|lo|ລີ້ນ}}, {{t|lo|ຊະແລງ}}, {{t|lo|ໄມ້ງັດ}}\n* Latin: {{t+|la|vectis|m}}\n* Latvian: {{t|lv|svira|f}}\n* Lithuanian: {{t|lt|svirtis|m}}, {{t|lt|svertas|m}}\n* Macedonian: {{t|mk|лост|m}}\n* Malay: {{t+|ms|tuil}}, {{t|ms|tuas}}, {{t|ms|pengumpil}}, {{t|ms|pengungkil}}, {{t|ms|pengungkit}}\n* Malayalam: {{t+|ml|ഉത്തോലകം}}\n* Māori: {{t+|mi|hua}}, {{t|mi|tūwhiti}}, {{t|mi|kauwhiti}}\n* Melanau:\n*: Central Melanau: {{t|mel|tuwaih}}, {{t|mel|suwil}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|хөшүүрэг}}\n* Nahuatl:\n*: Classical Nahuatl: {{t|nci|cuammītl}}\n* Newar: {{t|new|थिँभः}}\n* Norwegian:\n*: Bokmål: {{t|nb|vektstang|m|f}}\n*: Nynorsk: {{t|nn|vektstong|f}}\n* Pashto: {{t+|ps|رافعه|f|tr=rāfe'á}}, {{t|ps|اړم|m|tr=aṛám}}, {{t|ps|اړمی|m|tr=aramáy}}, {{t|ps|خريز|m|tr=xriz}}, {{t|ps|دغری|m|tr=daǧǝ́ray}}, {{t|ps|دورسي|m|tr=duresí}}\n* Persian: {{t+|fa|اهرم|tr=ahrom}}\n* Polish: {{t+|pl|dźwignia|f}}, {{t+|pl|drążek|m}}, {{t+|pl|lewar|m}}, {{t+|pl|wajcha|f}}\n* Portuguese: {{t+|pt|alavanca|f}}\n* Romanian: {{t+|ro|pârghie|f}}\n* Russian: {{t+|ru|рыча́г|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|по̀луга|f}}\n*: Latin: {{t+|sh|pòluga|f}}\n* Slovak: {{t|sk|páka|f}}\n* Slovene: {{t+|sl|vzvod|m}}\n* Spanish: {{t+|es|palanca|f}}\n* Swedish: {{t+|sv|hävstång|c}}\n* Tagalog: {{t|tl|dalawit}}\n* Tajik: {{t|tg|фашанг}}, {{t|tg|фишанг}}, {{t|tg|дастак}}\n* Tamil: {{t+|ta|நெம்புகோல்}}\n* Telugu: {{t+|te|తులాదండము}}\n* Thai: {{t+|th|คาน}}\n* Turkish: {{t+|tr|kaldıraç}}\n* Turkmen: {{t|tk|leňňer}}\n* Ukrainian: {{t+|uk|ва́жіль|m}}, {{t|uk|підо́йма|f}}, {{t|uk|підва́га|f}}\n* Urdu: {{t|ur|لیور|m|tr=līvar}}\n* Uzbek: {{t+|uz|pishang}}, {{t+|uz|dastak}}, {{t+|uz|richag}}\n* Vietnamese: {{t+|vi|đòn bẩy}}\n* Wakhi: {{t|wbl|ہَرَم|tr=haram}}\n* Walloon: {{t+|wa|djîsse|f}}, {{t+|wa|levî|m}}\n{{trans-bottom}}\n\n{{trans-top|small such piece to trigger or control a mechanical device}}\n* Bulgarian: {{t+|bg|ръ́чка|f}}\n* Catalan: {{t+|ca|palanca|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|槓桿|tr=gàng​gǎn}}\n* Czech: {{t+|cs|páka|f}}\n* Dutch: {{t+|nl|hendel}}\n* Esperanto: {{t|eo|baskulo}}\n* Finnish: {{t+|fi|vipu}}\n* French: {{t+|fr|levier|m}}, {{t+|fr|manette|f}}\n* Galician: {{t|gl|travón|m}}\n* Georgian: {{t|ka|ბერკეტი}}\n* German: {{t+|de|Hebel|m}}\n* Greek: {{t+|el|μοχλός|m}}\n* Hungarian: {{t+|hu|kar}}, {{t+|hu|fogantyú}}\n* Italian: {{t+|it|levetta}}\n* Korean: {{t+|ko|지레|}}\n* Norwegian: {{t|no|spak}}\n*: Nynorsk: {{t|nn|spak}}\n* Portuguese: {{t+|pt|alavanca|f}}\n* Slovak: {{t|sk|páka|f}}\n* Spanish: {{t+|es|palanca|f}}, {{t|es|maneta|f}} {{q|bicycle brake}}\n* Swedish: {{t+|sv|spak|c}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Afrikaans: {{t-check|af|hefboom}}\n* Ido: {{t+check|io|levero}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To [[move]] with a [[lever#Noun|lever]].\n#: {{syn|en|purchase}}\n#: {{ux|en|With great effort and a big crowbar I managed to '''lever''' the beam off the floor.}}\n#* {{RQ:Orwell Homage|chapter=7|passage=Someone found a pick and '''levered''' a burst plank out of the floor, and in a few minutes we had got a fire alight and our drenched clothes were steaming.}}\n# {{lb|en|figuratively|transitive}} To [[use]], [[operate]] or [[move]] (something) like a [[lever#Noun|lever]] (physically).\n#* {{quote-book|en|year=1950|author=Norman Lindsay|authorlink=Norman Lindsay|title={{w|Dust or Polish?}}|publisher=Angus and Robertson|location=Sydney|page=150|passage=Sullen now, with stultified spleen, Mrs Dibble grappled her crutches and '''levered''' herself upright after an ungainly struggle.}}\n#* {{quote-book|en|year=1961|author=w:V. S. Naipaul|title=w:A House for Mr Biswas|publisher=Vintage International|year_published=2001|section=Part Two, Chapter 1\n|passage=Suddenly he had '''levered''' himself up from the sofa, rocking the lame man violently, and was walking towards the receptionist.}}\n#* {{quote-web|en|author=HarryBlank|work=w:SCP Foundation|title=Fire in the Hole|date=12 October 2023|url=https://scp-wiki.wikidot.com/35-fire-in-the-hole|archiveurl=https://web.archive.org/web/20240522030316/https://scp-wiki.wikidot.com/35-fire-in-the-hole|archivedate=22 May 2024|accessdate=27 May 2024|text=The guard at the door coughed up blood, and died instantly. Fina was carrying an empty rifle with a sharpened bayonet, and she'd thrust it straight up through his neck, severing the spinal cord. She '''levered''' him off the front stoop and into the bushes, then stood up on the tips of her toes to peer through the window in the door.}}\n# {{lb|en|figuratively|transitive}} To [[use]] (something) like a [[lever#Noun|lever]] (in an abstract sense).\n#* {{RQ:Time|author=w:Joshua Cooper Ramo|title=Bagging the Butcher|date=9 April 2001|url=http://www.time.com/time/magazine/article/0,9171,999627,00.html\n|archiveurl=https://web.archive.org/web/20130823124907/http://www.time.com/time/magazine/article/0,9171,999627,00.html\n|archivedate=23 August 2013\n|passage=He was a man who '''levered''' his way from small-time communist hack to political power by tapping into the most potent vein of historical juice in the Balkans: nationalism.}}\n#* {{RQ:Guardian|author=w:Robert McCrum|title=Biographies of the year — review|date=8 December 2013|url=https://www.theguardian.com/books/2013/dec/08/biographies-of-the-year-2013-review\n|passage=Credited with pioneering the detective novel, Collins has attracted many biographers over the years, drawn to his extraordinary life and work in the hope of '''levering''' open a new understanding of the Victorian psyche.}}\n# {{lb|en|chiefly|_|UK|finance}} To [[increase]] the [[share]] of [[debt]] in the [[capitalization]] of a business.\n#* {{quote-journal|en|title=Corporate America wants its privacy|work=Minneapolis Star-Tribune|date=Jun 26, 1989|passage=\"The equity holders want you to ''''lever''' up,' use as much debt as you can,\" said David Stanley, chairman of Kansas City-based Payless Cashways,}}\n\n=====Derived terms=====\n{{col|en\n|compound lever<!-- a machine consisting of two or more levers acting upon each other.-->\n|gear lever\n|leverage\n|lever escapement<!--: See [[escapement]].-->\n|lever frame\n|lever jack<!--: See [[Jack]]-->\n|lever watch<!--: a watch having a vibrating lever to connect the action of the escape wheel with that of the balance.-->\n|thrust lever\n|tire lever,tyre lever\n|universal lever<!--: a machine formed by a combination of a lever with the wheel and axle, in such a manner as to convert the reciprocating motion of the lever into a continued rectilinear motion of some body to which the power is applied.-->\n}}\n\n=====Translations=====\n{{trans-top|to move with a lever}}\n* Finnish: {{t+|fi|vivuta}}\n* German: {{t+|de|hebeln}}\n* Hungarian: {{t+|hu|megemel}}, {{t+|hu|felemel}}\n* Māori: {{t|mi|huaranga}}, {{t|mi|rangahua}}, {{t|mi|whakatiriwhana}}, {{t|mi|tūwhiti}}\n* Naga:\n*: Khiamniungan Naga: {{t|kix|ngàu}}\n* Portuguese: {{t|pt|alavancar}}\n* Spanish: {{t+|es|apalancar}}, {{t+|es|palanquear}}\n{{trans-bottom}}\n\n{{trans-top|to use like a lever}}\n* Finnish: {{t|fi|vivuttaa}}\n* Spanish: {{t|es|[[centrarse]] [[en]]}}\n{{trans-bottom}}\n\n{{trans-top|finance: to increase the share of debt}}\n* Finnish: {{t|fi|vivuttaa}}\n* Spanish: {{t|es|ampliar capital}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/lever",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "leverage",
    "surface": "leverage",
    "ipa": {
      "uk": "/ˈlɛv.(ə.)ɹɪd͡ʒ/",
      "us": "/ˈliːv.(ə.)ɹɪd͡ʒ/"
    },
    "pos": "n",
    "rootIds": [
      "lev"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 2,
    "gloss": "杠杆作用；影响力，可借之势",
    "decomposition": [
      {
        "form": "lev",
        "lemma": "levare / levis",
        "type": "root",
        "lang": "latin",
        "coreImage": "举起·减轻"
      },
      {
        "form": "er",
        "lemma": "-ātor（杠杆，同 lever）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "杠杆"
      },
      {
        "form": "age",
        "lemma": "-āgium（状态·总称名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "以小撬大的力"
      }
    ],
    "morphemeGloss": "lev-(举、以小撬大) + -er(杠杆) + -age(-āgium 状态·总称名词尾)：以小撬大的那种作用 → 杠杆作用；由此获得的影响力、可借之势",
    "mnemonic": "她拿着三家 offer 回到谈判桌，只一句话就把薪资谈了上去——手里那根能撬动对方的筹码，就是 leverage",
    "examples": [
      {
        "en": "The union planned to leverage its strike fund to win a shorter shift.",
        "zh": "工会打算动用罢工基金这一筹码，争取缩短轮班时长。"
      }
    ],
    "collocations": [
      "financial leverage",
      "leverage one’s position",
      "gain leverage in negotiations"
    ],
    "synonyms": [
      "influence",
      "advantage",
      "clout"
    ],
    "cognates": [
      "elevate",
      "alleviate",
      "lever",
      "levitate"
    ],
    "irregularities": [
      "root-teaching-required：leverage 是 levare / levis「举起」根 B2 教学锚点——lev-(举) + -er(杠杆) + -age(总称名词尾) 把“杠杆作用、影响力”还原成“以小撬大的那种力”，学生由此把 leverage 与 lever(杠杆) 绑在同一意象上，再进 elevate / alleviate / levitate 就有共同抓手。",
      "词源引文：leverage ← lever + -age；cache 原文注明动词义 likely comes from martial arts/judo usage（借对方的体重、身高、重心使其失去平衡），后泛化为“利用优势施加影响”。",
      "语义重心：leverage 名词指“杠杆作用/可借之势”（financial leverage 金融杠杆、gain leverage in negotiations），动词指“利用…撬动”（leverage one’s position）；含“以小博大”这层以轻撬重的核心。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leverage'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{af|en|lever|-age}}. The verb likely comes from martial arts/judo usage, where one would \"use an opponent's ''leverage'' (i.e. their weight, height, centre of balance, etc.)\" against them in order to defeat them.",
      "sourceUrl": "https://en.wiktionary.org/wiki/leverage",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "levitate",
    "surface": "levitate",
    "ipa": {
      "uk": "/ˈlɛvɪteɪt/",
      "us": "/ˈlɛvɪteɪt/"
    },
    "pos": "v",
    "rootIds": [
      "lev"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "悬浮，漂浮（仿佛不受重力）",
    "decomposition": [
      {
        "form": "lev",
        "lemma": "levare / levis",
        "type": "root",
        "lang": "latin",
        "coreImage": "举起·减轻"
      },
      {
        "form": "itate",
        "lemma": "-itāre（levitō「变轻而升」动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "变得轻而上升"
      }
    ],
    "morphemeGloss": "lev-(levis「light」轻的) + -itate(-itāre 意动动词尾，levitō「to have one’s motion directed upward」的词尾经英语 -ate)：变得像没有重量一样向上升 → 悬浮，漂浮",
    "mnemonic": "魔术师让助手躺在板子上缓缓升起，观众席一片抽气——人被 lev(举) 得像没有重量一样飘着，就是 levitate",
    "examples": [
      {
        "en": "On stage the illusion made it look as if the singer could levitate above the floor.",
        "zh": "舞台上那个幻术让歌手看上去仿佛悬浮在地板上方。"
      }
    ],
    "collocations": [
      "seem to levitate",
      "levitate above the ground",
      "make an object levitate"
    ],
    "synonyms": [
      "float",
      "hover"
    ],
    "cognates": [
      "elevate",
      "alleviate",
      "lever",
      "leverage"
    ],
    "irregularities": [
      "词源引文：levitate ← 拉丁 levitātus，levitō「to levitate」的完成时被动分词（约 1670 年首次见于拉丁文献，1673 年入英语）；cache 原文明写 levitō 源自 levis「light（轻的）」，并注明其构词仿照 gravitō「gravitate」（← gravis「heavy」重的）。",
      "构词拆分：lev-(「轻」) + -itate(-itāre 意动动词尾，levitō 的词尾经英语 -ate)：变得像没有重量一样向上 → 悬浮、漂浮。",
      "术语边界：levitate 指“悬浮、飘起”（魔术、宗教叙事或磁悬浮语境），不是 swim（游）或 hover（直升机式原地悬停）；相关名词为 levitation。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'levitate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etydate|1673}}; {{bor+|en|la-new|levitātus|nocap=1}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la-new|levitō||to levitate; to have one's motion directed upward, as opposed to the downward motion induced by gravity}} (first attested c. 1670), modeled on {{m|la-new|gravitō||to gravitate}} (← {{m+|la|gravis||heavy}}), from {{m|la|levis||light}}, see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/levitate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "absorb",
    "surface": "absorb",
    "ipa": {
      "uk": "/əbˈzɔːb/",
      "us": "/æbˈsɔɹb/"
    },
    "pos": "v",
    "rootIds": [
      "sorb"
    ],
    "cefr": "A2",
    "frequencyRank": 1500,
    "difficulty": 1,
    "gloss": "吸收；使全神贯注",
    "decomposition": [
      {
        "form": "ab",
        "lemma": "ab-（from：把…收进来）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向自己·收进来"
      },
      {
        "form": "sorb",
        "lemma": "sorbeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "吸入·啜饮"
      }
    ],
    "morphemeGloss": "ab-(拉丁 ab-「from」，把东西往自己这边来) + sorb-(sorbeō「suck in, swallow」吸入、吞)：把液体或事物吸进自身 → 吸收；把注意力整个收进来 → 使全神贯注",
    "mnemonic": "厨房纸铺到洒出的汤上，纸一点点变湿、汤全进了纸里——ab(收进来) sorb(吸) 把液体吸进去，就是 absorb",
    "examples": [
      {
        "en": "A clean sponge will absorb the spilled coffee before it reaches the laptop charger.",
        "zh": "一块干净的海绵能在咖啡漫到笔记本电源之前把它吸干。"
      }
    ],
    "collocations": [
      "absorb water",
      "absorb the cost",
      "be absorbed in a book"
    ],
    "synonyms": [
      "soak up",
      "take in",
      "engage"
    ],
    "antonyms": [
      "release",
      "exude"
    ],
    "cognates": [
      "absorbent",
      "absorbency",
      "adsorb",
      "absorption"
    ],
    "irregularities": [
      "root-teaching-required：absorb 是 sorbeo「吸入·啜饮」根 A2 教学锚点——ab-(把…收进来) + sorb-(sorbeō 吸) 把“吸收”还原成“把液体/事物吸进来”，学生由此抓住 sorb- = 吸，再进 absorbent(吸收剂) / absorbency(吸收性) / adsorb(吸附) / absorption(吸收过程) 就有共同抓手。",
      "词源引文：absorb ← 中古法语 absorber ← 古法语 assorbir ← 拉丁 absorbēre「swallow up」，由 ab-「from」+ sorbeō「suck in, swallow」构成；cache 原文给出共同原始印欧语根 *srebʰ-「to sip（啜）」。",
      "多义注记：absorb 物理义“吸收”（absorb water / absorb the cost 吸收成本），引申义“使全神贯注”（be completely absorbed in a book）；两义都保留“把…收进来”的核心。",
      "同源辨析：adsorb 与 absorb 仅差 d/b，前者 ad-「to」贴向表面、后者 ab-「from」进入内部，物理机制不同，见 adsorb 条。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'absorb'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|frm:absorber<ety:inh<fro:assorbir<ety:inh<la:absorbeō>>>>}}\nFrom {{der|en|frm|absorber}}, from {{der|en|fro|assorbir}}, from {{der|en|la|absorbeō|t=swallow up}}, from {{af|la|ab-|t1=from|sorbeō|t2=suck in, swallow|nocat=1}}, ultimately from {{der|en|ine-pro|*srebʰ-||to sip}}. Compare {{cog|fr|absorber}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/absorb",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "absorbent",
    "surface": "absorbent",
    "ipa": {
      "uk": "/əbˈsɔː.bn̩t/",
      "us": "/æbˈsɔɹ.bn̩t/"
    },
    "pos": "n",
    "rootIds": [
      "sorb"
    ],
    "cefr": "B2",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "吸收剂，吸水材料",
    "decomposition": [
      {
        "form": "ab",
        "lemma": "ab-（from：把…收进来）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向自己·收进来"
      },
      {
        "form": "sorb",
        "lemma": "sorbeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "吸入·啜饮"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词形容词/名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能吸的材料"
      }
    ],
    "morphemeGloss": "ab-(收进来) + sorb-(吸) + -ent(-ēns 现在分词尾，名词化为“…之物”)：能吸东西的材料 → 吸收剂，吸水材料",
    "mnemonic": "实验室把一桶吸收材料放在通风橱边，漏出来的试剂一沾上就被吸住——能“吸”的那撮东西，就是 absorbent",
    "examples": [
      {
        "en": "For small spills the lab keeps a tub of absorbent on the shelf beside the fume hood.",
        "zh": "对于少量泄漏，实验室在通风橱旁的架子上备着一桶吸收材料。"
      }
    ],
    "collocations": [
      "an absorbent for oil spills",
      "keep an absorbent handy",
      "granular absorbents"
    ],
    "synonyms": [
      "thirsty material",
      "sponge-like substance"
    ],
    "cognates": [
      "absorb",
      "absorbency",
      "adsorb",
      "absorption"
    ],
    "irregularities": [
      "root-teaching-required：absorbent 是 sorbeo「吸入」根 B2 教学锚点——absorb(吸收) + -ent(现在分词/名词尾) 把“吸收剂、吸水材料”还原成“正在吸的东西”，学生由此把 absorbent 绑在 absorb 的“吸”上，再进 absorbency / adsorb / absorption 就有共同抓手。",
      "词源引文：absorbent ← 拉丁 absorbēns，absorbēre 的现在时主动分词；cache 原文注明表层构词 absorb + -ent。",
      "词性注记：台账 pos=n，取“吸收剂、吸水材料”名词义（a tub of absorbent 一桶吸收材料、keep an absorbent handy 备着吸收材料）；absorbent 也常用作形容词（an absorbent pad），但本台账按名词收。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'absorbent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|la:absorbēns|tree=+}}\nFrom {{der|en|la|absorbēns}}, present active participle of {{m|la|absorbeō||absorb}}.\n\n{{surf|en|absorb|-ent}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/absorbent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "absorbency",
    "surface": "absorbency",
    "ipa": {
      "uk": "/æbˈsɔɹ.bn̩.si/",
      "us": "/æbˈsɔɹ.bn̩.si/"
    },
    "pos": "n",
    "rootIds": [
      "sorb"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "吸收性，吸水能力",
    "decomposition": [
      {
        "form": "ab",
        "lemma": "ab-（from：把…收进来）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向自己·收进来"
      },
      {
        "form": "sorb",
        "lemma": "sorbeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "吸入·啜饮"
      },
      {
        "form": "ency",
        "lemma": "-entia + -y（抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "吸收的能力"
      }
    ],
    "morphemeGloss": "ab-(收进来) + sorb-(吸) + -ency(-entia 抽象名词尾，经 absorbance + -y)：能吸收的性质与程度 → 吸收性，吸水能力",
    "mnemonic": "拖把按进水桶再提起来，好拖把吸饱了水、坏拖把还在滴——衡量它一次能吸多少的那个数，就是 absorbency",
    "examples": [
      {
        "en": "The test measures how much liquid each towel’s absorbency allows it to hold.",
        "zh": "这项测试衡量的是每条毛巾的吸水性能让它含住多少液体。"
      }
    ],
    "collocations": [
      "the absorbency of the fabric",
      "test the absorbency",
      "high absorbency"
    ],
    "synonyms": [
      "absorptive capacity",
      "soaking-up ability"
    ],
    "cognates": [
      "absorb",
      "absorbent",
      "adsorb",
      "absorption"
    ],
    "irregularities": [
      "词源引文：absorbency ← absorbance + -y（抽象名词尾）；cache 原文直接给出 absorbance + -y（abstract noun）的组合，absorbance 本身为 absorb + -ance。",
      "构词拆分：absorb(吸) + -ency(-entia 抽象名词尾，经 absorbent / absorbance 系列)：能吸收的性质与程度 → 吸水性、吸收能力。",
      "术语边界：absorbency 是“吸收的能力/程度”这一可测属性（the absorbency of a towel），absorbent 是“能吸的材料”，absorption 是“吸收这一过程/结果”；三者性质、实体、过程分工。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'absorbency'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|absorbance|-y<id:abstract noun>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/absorbency",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "adsorb",
    "surface": "adsorb",
    "ipa": {
      "uk": "/ədˈzɔːb/",
      "us": "/ədˈsɔːb/"
    },
    "pos": "v",
    "rootIds": [
      "sorb"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "吸附（分子附着于固体表面）",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-（to，向…·到…）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向表面"
      },
      {
        "form": "sorb",
        "lemma": "sorbeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "吸入·啜饮"
      }
    ],
    "morphemeGloss": "ad-(拉丁 ad-「to」向…、到…) + sorb-(sorbeō 吸、贴住)：分子被吸到固体表面并附着 → 吸附",
    "mnemonic": "活性炭放进毒气罐里，毒气分子一层层贴在炭粒表面再也跑不掉——ad(贴向) sorb(吸住) 让分子吸附在表面，就是 adsorb",
    "examples": [
      {
        "en": "The catalyst works by letting gas molecules adsorb onto its porous surface.",
        "zh": "这个催化剂的作用原理，是让气体分子吸附到它多孔的表面上。"
      }
    ],
    "collocations": [
      "adsorb onto the surface",
      "adsorb gas molecules",
      "the ability to adsorb"
    ],
    "synonyms": [
      "adhere to a surface",
      "stick onto"
    ],
    "antonyms": [
      "desorb"
    ],
    "cognates": [
      "absorb",
      "absorbent",
      "absorbency",
      "absorption"
    ],
    "irregularities": [
      "词源引文：adsorb ← 法语 adsorber ← 拉丁 ad-「to（向…）」+ sorbeō「suck in（吸入）」；cache 原文直接给出 ad- + sorbeō 的组合（19 世纪为区分表面附着现象而仿 absorb 造词）。",
      "术语边界（核心）：adsorb（吸附）是气体或溶质分子附着在固体表面（ad-「to」向表面），absorb（吸收）是进入物体内部（ab-「from」被收进整体）；活性炭除味是 adsorb，海绵吸水是 absorb，两者物理机制不同。",
      "拼写辨析：adsorb 与 absorb 仅差 d/b 一个字母，读音也仅首音节 /əd-/ 与 /əb-/ 之别；化学、材料学文献严格区分，日常英语几乎只用 absorb。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'adsorb'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fr|adsorber}}, from {{der|en|la|ad-|t=to}} + {{m|la|sorbeō|t=suck in}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/adsorb",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "absorption",
    "surface": "absorption",
    "ipa": {
      "uk": "/əbˈzɔːp.ʃn̩/",
      "us": "/æbˈsɔɹp.ʃn̩/"
    },
    "pos": "n",
    "rootIds": [
      "sorb"
    ],
    "cefr": "B1",
    "frequencyRank": 5000,
    "difficulty": 2,
    "gloss": "吸收（过程、量）；全神贯注",
    "decomposition": [
      {
        "form": "ab",
        "lemma": "ab-（from：把…收进来）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向自己·收进来"
      },
      {
        "form": "sorb",
        "lemma": "sorbeo",
        "type": "root",
        "lang": "latin",
        "coreImage": "吸入·啜饮"
      },
      {
        "form": "ption",
        "lemma": "-ptiō（分词词干 -b- 清化为 -p- + -tiō）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "吸收的过程"
      }
    ],
    "morphemeGloss": "ab-(收进来) + sorb-(吸) + -ption(-ptiō 动作名词尾：absorb + -tiō 时 -b- 在 -t- 前清化为 -p- 得 absorptiō)：被吸进去这一过程 → 吸收；注意力被收进去 → 全神贯注",
    "mnemonic": "她做实验做得忘了午饭，试管里的液体沸腾了才回过神——整个人被“吸”进去的那股专注，就是 absorption",
    "examples": [
      {
        "en": "His absorption in the code was so deep that he missed three calls.",
        "zh": "他埋头写代码入了神，连三个电话都没接到。"
      }
    ],
    "collocations": [
      "water absorption",
      "nutrient absorption",
      "the absorption of light"
    ],
    "synonyms": [
      "soaking up",
      "engrossment"
    ],
    "cognates": [
      "absorb",
      "absorbent",
      "absorbency",
      "adsorb"
    ],
    "irregularities": [
      "root-teaching-required：absorption 是 sorbeo「吸入」根 B1 教学锚点——ab-(把…收进来) + sorb(吸) + -ption(-ptiō 动作名词尾) 把“吸收”还原成“被吸进去这一过程”，学生由此抓住 sorb- = 吸，再进 absorb / absorbent / absorbency / adsorb 就有共同抓手。",
      "fallback 登记：本词 origin=claude-fallback——池 9 中 resorb / sorbent / sorbile / sorbition 证据前审无 English Etymology+IPA 废弃，池内可用 absorb / absorbent / absorbency / adsorb 4 词，缺口 1 词由 Claude 依 originForm sorbeo「吸入」补 absorption（absorptiō ← ab + sorbere 吸入·吸收），台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。",
      "词源引文：absorption ← 拉丁 absorptiō「a sucking in（吸入）」← absorbēre；cache 原文注明表层构词 absorb + -tion，并给出首见年份 1597。",
      "音变注记：拉丁 absorptiō 的分词词干在 -tiō 前由 -b- 清化为 -p-（absorb + -tiō → absorptiō），故英语词面为 absorption 而非 *absorbtion；decomposition 中 root 仍取 sorb，p 由后缀 -ption 承载。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'absorption'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|la:absorptiō|:afeq|absorb|-tion|tree=1}}\nFirst attested in 1597. From {{der|en|la|absorptiō||a sucking in}}, from {{m|la|absorbeō||absorb}}. Morphologically {{suffix|en|absorb|tion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/absorption",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "scan",
    "surface": "scan",
    "ipa": {
      "uk": "/skæn/",
      "us": "/skæn/"
    },
    "pos": "v",
    "rootIds": [
      "scand"
    ],
    "cefr": "B1",
    "frequencyRank": 2500,
    "difficulty": 2,
    "gloss": "扫描；浏览，粗略查看",
    "decomposition": [
      {
        "form": "scan",
        "lemma": "scando（scansus 分词词干 scans-）",
        "type": "root",
        "lang": "latin",
        "coreImage": "攀登·登爬"
      }
    ],
    "morphemeGloss": "整词回指 scando「to climb, rise, mount（攀登、上升）」：拉丁 scandere「按格律一步步量出诗行」→ 标记诗行格律 → 逐处检视 → 机器“扫描”、快速“浏览”",
    "mnemonic": "图书馆员把条码枪对准书脊，红光“哔”地一扫而过——像 scandere 按格律一格格量诗行那样把每一处量过去，就是 scan",
    "examples": [
      {
        "en": "She used the library app to scan the barcode and check the book out in seconds.",
        "zh": "她用图书馆的应用扫描条形码，几秒钟就完成了借书。"
      }
    ],
    "collocations": [
      "scan the barcode",
      "scan the document",
      "scan the text for errors"
    ],
    "synonyms": [
      "browse",
      "skim",
      "sweep"
    ],
    "cognates": [
      "ascend",
      "descend",
      "transcend",
      "condescend"
    ],
    "irregularities": [
      "root-teaching-required：scan 是 scando「攀登」根 B1 教学锚点——scan 本身即 scandere「按格律一步步量诗行」的缩略，现代“扫描、浏览”仍保留“逐处攀量过去”的动作感；学生由此抓住 scend-/scans- = 攀/量，再进 ascend(攀登) / descend(下降) / transcend(超越) / condescend(屈尊) 就有共同抓手。",
      "fallback 登记：本词 origin=claude-fallback——机械池 0/5（冻结拼写 scand 无候选行命中），5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记（scan/ascend/descend/transcend/condescend），英语读音 + 英文 Etymology 审计 PASS。",
      "词源引文：scan ← 晚期中古英语 scanne「to mark off verse to show metrical structure」← 更早的 scanden ← 晚期拉丁 scandere「to scan verse」← 古典拉丁 scandō「to climb, rise, mount」← 原始印欧语 *skend-「to jump, dart, climb, scale」。",
      "多义注记：scan 由“按格律量诗行”引申为“快速浏览以找所需信息”，再由“逐行检视”引申为机器“扫描”（scan a barcode / scan the document）；三义都带着“一步步扫过去”的动作。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scan'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:scanne|tree=1}}\nFrom late {{inh|en|enm|scanne|t=to mark off verse to show metrical structure}}, from earlier {{m|enm|scanden}}, from {{der|en|la-lat||scandere|t=to scan verse}}, from Classical {{m+|la|scandō|t=to climb, rise, mount}}, from {{der|en|ine-pro|*skend-||to jump, dart, climb, scale, scan}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/scan",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ascend",
    "surface": "ascend",
    "ipa": {
      "uk": "/əˈsɛnd/",
      "us": "/əˈsɛnd/"
    },
    "pos": "v",
    "rootIds": [
      "scand"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "攀登；上升，登位",
    "decomposition": [
      {
        "form": "a",
        "lemma": "ad-（向…，d 在 s 前脱落）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向高处"
      },
      {
        "form": "scend",
        "lemma": "scando",
        "type": "root",
        "lang": "latin",
        "coreImage": "攀登·登爬"
      }
    ],
    "morphemeGloss": "a-(ad-「to」向…，在 s 前 d 脱落) + scend-(scandō 攀登)：朝高处攀 → 攀登；上升；登位",
    "mnemonic": "登山队凌晨出发，沿之字形山路一格一格往上踩——向上 scend(攀) 的那个动作，就是 ascend",
    "examples": [
      {
        "en": "The hikers began to ascend before sunrise to reach the ridge by noon.",
        "zh": "徒步者在日出前就开始攀登，好在中午前抵达山脊。"
      }
    ],
    "collocations": [
      "ascend the stairs",
      "ascend the throne",
      "ascend a mountain"
    ],
    "synonyms": [
      "climb",
      "rise",
      "mount"
    ],
    "antonyms": [
      "descend"
    ],
    "cognates": [
      "scan",
      "descend",
      "transcend",
      "condescend"
    ],
    "irregularities": [
      "root-teaching-required：ascend 是 scando「攀登」根 B2 教学锚点——a-(ad- 向…) + scend-(scandō 攀) 把“上升、攀登”还原成“向上攀”，学生由此抓住 scend- = 攀，再进 descend(向下攀) / transcend(攀越) / condescend(屈身下来) / scan 就有共同抓手。",
      "fallback 登记：本词 origin=claude-fallback——机械池 0/5，5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。",
      "词源引文：ascend ← 中古英语 ascenden ← 古法语 ascendre ← 拉丁 ascendō「to go up, climb up to」，由 ad-「to」+ scandō「to climb」构成；cache 原文特别注明 ascend 与 accede 除共有 ad- 外并不同源。",
      "词形注记：ad- + scandō 在拉丁中作 ascendō（词中的 d 在 s 前脱落），故英语词面为 as- 而非 adsc-；decomposition 取 a- 为前缀、scend 为 root。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ascend'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|ascenden}}, borrowed from {{der|en|fro|ascendre}}, from {{der|en|la|ascendō||to go up, climb up to}}, from {{m|la|ad||to}} + {{m|la|scandō||to climb}}; see {{m|en|scan}}. Unrelated to {{m|en|accede}} other than common {{m|la||ad}} prefix.",
      "sourceUrl": "https://en.wiktionary.org/wiki/ascend",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "descend",
    "surface": "descend",
    "ipa": {
      "uk": "/dɪˈsɛnd/",
      "us": "/dəˈsɛnd/"
    },
    "pos": "v",
    "rootIds": [
      "scand"
    ],
    "cefr": "B1",
    "frequencyRank": 6000,
    "difficulty": 2,
    "gloss": "下降，下来；走下",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-（向下）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向下"
      },
      {
        "form": "scend",
        "lemma": "scando",
        "type": "root",
        "lang": "latin",
        "coreImage": "攀登·登爬"
      }
    ],
    "morphemeGloss": "de-(de- 向下) + scend-(scandō 攀登)：朝低处攀 → 下降，下来；走下",
    "mnemonic": "暴雨突至，领队打手势让队伍沿原路一步步往下撤——向下 scend(攀) 的那个动作，就是 descend",
    "examples": [
      {
        "en": "Fog rolled in, so we had to descend the trail by lantern light.",
        "zh": "雾气漫了上来，我们只好借着提灯的光沿小径下山。"
      }
    ],
    "collocations": [
      "descend the stairs",
      "descend into chaos",
      "a path that descends"
    ],
    "synonyms": [
      "climb down",
      "drop",
      "go down"
    ],
    "antonyms": [
      "ascend"
    ],
    "cognates": [
      "scan",
      "ascend",
      "transcend",
      "condescend"
    ],
    "irregularities": [
      "root-teaching-required：descend 是 scando「攀登」根 B1 教学锚点——de-(向下) + scend-(攀) 把“下降、下来”还原成“向下攀”，与 ascend(向上攀) 构成一对方向词，学生由此把 scend- 记成“攀”这一动作本身，再进 transcend / condescend / scan 就有共同抓手。",
      "fallback 登记：本词 origin=claude-fallback——机械池 0/5，5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。",
      "词源引文：descend ← 中古英语 descenden ← 古诺曼法语 / 古法语 descendere / descendre ← 拉丁 dēscendere「to go down, descend」；cache 原文标注共同原始印欧语根 *skend-「to jump, dart, climb」。",
      "多义注记：descend 既可指物理“沿路而下”（descend the stairs / descend the mountain），也可指抽象“沦落、陷入”（descend into chaos）；descendant「后裔」同出 dēscendere，取“传下来的一支”义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'descend'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{word|en|ine|dé}}{{root|en|ine-pro|*skend-}}\nThe {{glossary|verb}} is derived from {{inh|en|enm|descenden|t=to move downwards, fall, descend; to slope downwards; to go from a better to a worse condition, decline, degenerate; to be a descendant, derive from (a source); etc.}},<ref>{{R:MED Online|entry=dē̆scenden|pos=v|id=MED11268}}</ref> from {{der|en|xno|descendere}}, {{m|xno|descendre}}, and {{der|en|fro|descendere}}, {{m|fro|descendre|t=to move downwards, fall, descend; to slope downwards; to be a descendant, derive from (a source); etc.}} (modern {{cog|fr|descendre}}), and from their {{glossary|etymon}} {{der|en|la|dēscendere}},<ref>{{R:OED Online|pos=v|id=7315183837|date=March 2024|nodot=1}}; {{R:Lexico|pos=v}}</ref> the {{glossary|present}} {{glossary|active}} {{glossary|infinitive}} of {{m|la|dēscendō|t=to come or go down, fall, descend; to slope downwards; to be a descendant; etc.}}, from {{m|la|de-|pos={{glossary|prefix}} meaning ‘from; down from’}} + {{m|la|scandō|t=to ascend, climb; to clamber}} (from {{der|en|ine-pro|*skend-|t=to climb, scale; to dart; to jump}}).\n\nThe {{glossary|noun}} is derived from the verb.<ref>{{R:OED Online|pos=n|id=4491771519|date=July 2023}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/descend",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "transcend",
    "surface": "transcend",
    "ipa": {
      "uk": "/tɹæn(t)ˈsɛnd/",
      "us": "/tɹæn(t)ˈsɛnd/"
    },
    "pos": "v",
    "rootIds": [
      "scand"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "超越，超出（界限、经验、能力）",
    "decomposition": [
      {
        "form": "trans",
        "lemma": "trans-（越过·到另一侧）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "越过·到另一侧"
      },
      {
        "form": "scend",
        "lemma": "scando",
        "type": "root",
        "lang": "latin",
        "coreImage": "攀登·登爬"
      }
    ],
    "morphemeGloss": "trans-(trans-「over」越过) + scend-(scandō 攀登)：攀到…之上、翻越过去 → 超越，超出",
    "mnemonic": "他的纪录不只是快，而是让所有人重新理解了人能跑多快——scend(攀) 到规则之上，就是 transcend",
    "examples": [
      {
        "en": "Her performance seemed to transcend the small stage and fill the whole hall.",
        "zh": "她的演出仿佛超越了那方小舞台，充盈了整个大厅。"
      }
    ],
    "collocations": [
      "transcend boundaries",
      "transcend the ordinary",
      "transcend national borders"
    ],
    "synonyms": [
      "surpass",
      "exceed",
      "go beyond"
    ],
    "cognates": [
      "scan",
      "ascend",
      "descend",
      "condescend"
    ],
    "irregularities": [
      "词源引文：transcend ← 中古英语 transcenden ← 古法语 transcender ← 拉丁 transcendō「to climb over, step over, surpass, transcend」，由 trans-「over」+ scandō「to climb」构成；cache 原文注明 see scan，并建议与 ascend、descend 对照。",
      "fallback 登记：本词 origin=claude-fallback——机械池 0/5，5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。",
      "语义重心：transcend 的核心是“攀到…之上”，既可指超越经验、能力或界限（transcend national borders / transcend the ordinary），也可指神学语境的“超脱、超越世俗”；比 exceed 多一层“翻越到另一境界”的意象。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'transcend'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|transcenden}}, from {{der|en|fro|transcender}}, from {{der|en|la|transcendō||to climb over, step over, surpass, transcend}}, from {{m|la|trans||over}} + {{m|la|scandō||to climb}}; see [[scan]]; compare [[ascend]], [[descend]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/transcend",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "condescend",
    "surface": "condescend",
    "ipa": {
      "uk": "/ˌkɒndɪˈsɛnd/",
      "us": "/ˌkɑndəˈsɛnd/"
    },
    "pos": "v",
    "rootIds": [
      "scand"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "屈尊俯就（居高临下地对待）",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-（共同·一起下来）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "一起降到"
      },
      {
        "form": "de",
        "lemma": "de-（向下）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向下"
      },
      {
        "form": "scend",
        "lemma": "scando",
        "type": "root",
        "lang": "latin",
        "coreImage": "攀登·登爬"
      }
    ],
    "morphemeGloss": "con-(con-「bringing together」一起) + de-(向下) + scend-(scandō 攀、降)：一起降到对方的高度 → 屈尊俯就（现代取贬义“居高临下地俯就”）",
    "mnemonic": "她弯下腰、放慢语速“耐心”地解释一件同事早已懂的事——con+de 一起降下来俯就，就是 condescend",
    "examples": [
      {
        "en": "She would rather repeat herself twice than condescend to anyone who asks for help.",
        "zh": "她宁可把话重复两遍，也不愿居高临下地对待任何开口求助的人。"
      }
    ],
    "collocations": [
      "condescend to do something",
      "condescend to a beginner",
      "refuse to condescend"
    ],
    "synonyms": [
      "stoop",
      "deign",
      "talk down to"
    ],
    "cognates": [
      "scan",
      "ascend",
      "descend",
      "transcend"
    ],
    "irregularities": [
      "词源引文：condescend ← 中古英语 condescenden（“to deign, condescend; to accede graciously; to agree”）← 古法语 condescendre ← 晚期拉丁 condēscendere「to stoop down; to condescend」，由 con-（“bringing together，共同”）+ dēscendere 构成；cache 原文给出其早期义还包括“屈尊应允、同意”。",
      "fallback 登记：本词 origin=claude-fallback——机械池 0/5，5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。",
      "语义重心：condescend = con-(下来) + de-(向下) + scend-(攀)，字面“一起降到对方的高度”，现代英语几乎只用贬义“居高临下地俯就”（condescend to beginners）；其早期“屈尊应允”的中性义已基本消亡。",
      "用法注记：condescend 后接 to do sth 或 to sb（condescend to explain it to us），其形容词 condescending「居高临下的」比动词更常用；名词为 condescension。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'condescend'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{word|en|ine|ḱóm}}{{word|en|ine|dé}}\n{{root|en|ine-pro|*skend-}}\nFrom {{inh|en|enm|condescenden}}, {{m|enm|condescendre|t=to deign, condescend; to accede graciously; to agree; to agree to, give consent; to make a concession, yield; etc.}},<ref>{{R:MED Online|entry=condescenden|pos=v|id=MED8862}}</ref> from {{der|en|fro|condescendre|t=to descend, go down; to agree or assent to}} (modern {{cog|fr|condescendre}}),<ref>{{R:Lexico|pos=v}}</ref> from {{der|en|la-ecc|condēscendere}}, the {{glossary|present}} {{glossary|active}} {{glossary|infinitive}} of {{m|la-ecc|condēscendō|t=to stoop down; to condescend}}, from {{der|en|la|con-|pos={{glossary|prefix}} denoting a bringing together of several objects}} + {{m|la|dēscendō|t=to come or go down, descend; to stoop down}}<ref>{{R:OED Online|pos=v|id=3958478301|date=September 2024}}</ref> (from {{m|la|dē-|pos=prefix denoting reversal or undoing}} + {{m|la|scandō|t=to ascend, mount; to clamber}} (from {{der|en|ine-pro|*skend-|t=to climb, scale; to dart; to jump; etc.}})).",
      "sourceUrl": "https://en.wiktionary.org/wiki/condescend",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-hedonism",
    "type": "meaning-mcq",
    "wordIds": [
      "hedonism"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hedonism",
    "options": [
      "快感缺失（对原本愉悦的事物丧失兴趣与快感）",
      "享乐主义；纵欲放任的人生哲学",
      "享乐主义者",
      "快感缺失的；丧失愉悦感受的"
    ],
    "optionWordIds": [
      "anhedonia",
      "hedonism",
      "hedonist",
      "anhedonic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-hedonism",
    "type": "spell",
    "wordIds": [
      "hedonism"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "享乐主义；纵欲放任的人生哲学",
    "rootHint": "hed-sweet = 甘甜·惬意",
    "accepted": [
      "hedonism"
    ]
  },
  {
    "id": "cloze-hed-sweet-hedonism",
    "type": "cloze",
    "wordIds": [
      "hedonism"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "To his parents’ dismay, their son defended ____ as a perfectly reasonable life plan.",
    "requiredPos": "n",
    "correctWordId": "hedonism",
    "options": [
      "hedonism",
      "hedonistic",
      "anhedonic",
      "congenital"
    ]
  },
  {
    "id": "mcq-hedonist",
    "type": "meaning-mcq",
    "wordIds": [
      "hedonist"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hedonist",
    "options": [
      "享乐主义者",
      "快感缺失（对原本愉悦的事物丧失兴趣与快感）",
      "享乐主义；纵欲放任的人生哲学",
      "享乐主义的；贪图享乐的"
    ],
    "optionWordIds": [
      "hedonist",
      "anhedonia",
      "hedonism",
      "hedonistic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-hedonist",
    "type": "spell",
    "wordIds": [
      "hedonist"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "享乐主义者",
    "rootHint": "hed-sweet = 甘甜·惬意",
    "accepted": [
      "hedonist"
    ]
  },
  {
    "id": "cloze-hed-sweet-hedonist",
    "type": "cloze",
    "wordIds": [
      "hedonist"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She is a confessed ____ who plans every holiday around restaurants and live music.",
    "requiredPos": "n",
    "correctWordId": "hedonist",
    "options": [
      "orthotic",
      "hedonist",
      "anhedonic",
      "hedonistic"
    ]
  },
  {
    "id": "mcq-hedonistic",
    "type": "meaning-mcq",
    "wordIds": [
      "hedonistic"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hedonistic",
    "options": [
      "享乐主义者",
      "快感缺失（对原本愉悦的事物丧失兴趣与快感）",
      "享乐主义的；贪图享乐的",
      "快感缺失的；丧失愉悦感受的"
    ],
    "optionWordIds": [
      "hedonist",
      "anhedonia",
      "hedonistic",
      "anhedonic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-hedonistic",
    "type": "spell",
    "wordIds": [
      "hedonistic"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "享乐主义的；贪图享乐的",
    "rootHint": "hed-sweet = 甘甜·惬意",
    "accepted": [
      "hedonistic"
    ]
  },
  {
    "id": "cloze-hed-sweet-hedonistic",
    "type": "cloze",
    "wordIds": [
      "hedonistic"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ____ road trip stretched from one music festival to the next all summer long.",
    "requiredPos": "adj",
    "correctWordId": "hedonistic",
    "options": [
      "hedonism",
      "anhedonia",
      "hedonist",
      "hedonistic"
    ]
  },
  {
    "id": "mcq-anhedonia",
    "type": "meaning-mcq",
    "wordIds": [
      "anhedonia"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anhedonia",
    "options": [
      "享乐主义者",
      "快感缺失（对原本愉悦的事物丧失兴趣与快感）",
      "享乐主义的；贪图享乐的",
      "享乐主义；纵欲放任的人生哲学"
    ],
    "optionWordIds": [
      "hedonist",
      "anhedonia",
      "hedonistic",
      "hedonism"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-anhedonia",
    "type": "spell",
    "wordIds": [
      "anhedonia"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "快感缺失（对原本愉悦的事物丧失兴趣与快感）",
    "rootHint": "hed-sweet = 甘甜·惬意",
    "accepted": [
      "anhedonia"
    ]
  },
  {
    "id": "cloze-hed-sweet-anhedonia",
    "type": "cloze",
    "wordIds": [
      "anhedonia"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the accident the doctor asked whether she had noticed any signs of ____ lately.",
    "requiredPos": "n",
    "correctWordId": "anhedonia",
    "options": [
      "anhedonia",
      "hedonistic",
      "anhedonic",
      "kinetic"
    ]
  },
  {
    "id": "mcq-anhedonic",
    "type": "meaning-mcq",
    "wordIds": [
      "anhedonic"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anhedonic",
    "options": [
      "快感缺失的；丧失愉悦感受的",
      "享乐主义的；贪图享乐的",
      "快感缺失（对原本愉悦的事物丧失兴趣与快感）",
      "享乐主义；纵欲放任的人生哲学"
    ],
    "optionWordIds": [
      "anhedonic",
      "hedonistic",
      "anhedonia",
      "hedonism"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-anhedonic",
    "type": "spell",
    "wordIds": [
      "anhedonic"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "快感缺失的；丧失愉悦感受的",
    "rootHint": "hed-sweet = 甘甜·惬意",
    "accepted": [
      "anhedonic"
    ]
  },
  {
    "id": "cloze-hed-sweet-anhedonic",
    "type": "cloze",
    "wordIds": [
      "anhedonic"
    ],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For weeks after the loss he felt flat and ____, unable to enjoy anything he used to love.",
    "requiredPos": "adj",
    "correctWordId": "anhedonic",
    "options": [
      "anhedonia",
      "anhedonic",
      "hedonist",
      "hedonism"
    ]
  },
  {
    "id": "mm-hed-sweet",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "hed-sweet"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed-sweet' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hed-sweet",
    "options": [
      "甘甜·惬意",
      "心魂·精神",
      "投掷·抛出",
      "名字·称号"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-cathedra",
    "type": "meaning-mcq",
    "wordIds": [
      "cathedra"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cathedra",
    "options": [
      "十二面体",
      "多面体（由平面多边形围成的立体）",
      "椅子；（会议、系所的）主席席位",
      "讲席；主教宝座（象征权威的职位）"
    ],
    "optionWordIds": [
      "dodecahedron",
      "polyhedron",
      "chair",
      "cathedra"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-cathedra",
    "type": "spell",
    "wordIds": [
      "cathedra"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "讲席；主教宝座（象征权威的职位）",
    "rootHint": "hed = 坐席·安坐",
    "accepted": [
      "cathedra"
    ]
  },
  {
    "id": "cloze-hed-cathedra",
    "type": "cloze",
    "wordIds": [
      "cathedra"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the great hall the visiting scholar spoke from the university’s oldest ____, a ceremonial carved seat raised behind the lectern.",
    "requiredPos": "n",
    "correctWordId": "cathedra",
    "options": [
      "transport",
      "curative",
      "cathedra",
      "vociferous"
    ]
  },
  {
    "id": "mcq-polyhedron",
    "type": "meaning-mcq",
    "wordIds": [
      "polyhedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "polyhedron",
    "options": [
      "多面体（由平面多边形围成的立体）",
      "十二面体",
      "椅子；（会议、系所的）主席席位",
      "讲席；主教宝座（象征权威的职位）"
    ],
    "optionWordIds": [
      "polyhedron",
      "dodecahedron",
      "chair",
      "cathedra"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-polyhedron",
    "type": "spell",
    "wordIds": [
      "polyhedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多面体（由平面多边形围成的立体）",
    "rootHint": "hed = 坐席·安坐",
    "accepted": [
      "polyhedron"
    ]
  },
  {
    "id": "cloze-hed-polyhedron",
    "type": "cloze",
    "wordIds": [
      "polyhedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The jeweller cut the crystal so that light would bounce off every face of the ____.",
    "requiredPos": "n",
    "correctWordId": "polyhedron",
    "options": [
      "deter",
      "polyhedron",
      "viral",
      "hegemonic"
    ]
  },
  {
    "id": "mcq-dodecahedron",
    "type": "meaning-mcq",
    "wordIds": [
      "dodecahedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dodecahedron",
    "options": [
      "多面体（由平面多边形围成的立体）",
      "讲席；主教宝座（象征权威的职位）",
      "十二面体",
      "六面体（立方体即其一例）"
    ],
    "optionWordIds": [
      "polyhedron",
      "cathedra",
      "dodecahedron",
      "hexahedron"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-dodecahedron",
    "type": "spell",
    "wordIds": [
      "dodecahedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "十二面体",
    "rootHint": "hed = 坐席·安坐",
    "accepted": [
      "dodecahedron"
    ]
  },
  {
    "id": "cloze-hed-dodecahedron",
    "type": "cloze",
    "wordIds": [
      "dodecahedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "From twelve identical pentagons the students folded a cardboard ____ for their geometry project.",
    "requiredPos": "n",
    "correctWordId": "dodecahedron",
    "options": [
      "converse",
      "dodecahedron",
      "obliterate",
      "remonstrate"
    ]
  },
  {
    "id": "mcq-hexahedron",
    "type": "meaning-mcq",
    "wordIds": [
      "hexahedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hexahedron",
    "options": [
      "讲席；主教宝座（象征权威的职位）",
      "十二面体",
      "多面体（由平面多边形围成的立体）",
      "六面体（立方体即其一例）"
    ],
    "optionWordIds": [
      "cathedra",
      "dodecahedron",
      "polyhedron",
      "hexahedron"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-hexahedron",
    "type": "spell",
    "wordIds": [
      "hexahedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "六面体（立方体即其一例）",
    "rootHint": "hed = 坐席·安坐",
    "accepted": [
      "hexahedron"
    ]
  },
  {
    "id": "cloze-hed-hexahedron",
    "type": "cloze",
    "wordIds": [
      "hexahedron"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A cube is simply the regular ____, with six equal square faces.",
    "requiredPos": "n",
    "correctWordId": "hexahedron",
    "options": [
      "hexahedron",
      "repel",
      "assimilate",
      "detract"
    ]
  },
  {
    "id": "mcq-chair",
    "type": "meaning-mcq",
    "wordIds": [
      "chair"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "chair",
    "options": [
      "六面体（立方体即其一例）",
      "讲席；主教宝座（象征权威的职位）",
      "椅子；（会议、系所的）主席席位",
      "多面体（由平面多边形围成的立体）"
    ],
    "optionWordIds": [
      "hexahedron",
      "cathedra",
      "chair",
      "polyhedron"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-chair",
    "type": "spell",
    "wordIds": [
      "chair"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "椅子；（会议、系所的）主席席位",
    "rootHint": "hed = 坐席·安坐",
    "accepted": [
      "chair"
    ]
  },
  {
    "id": "cloze-hed-chair",
    "type": "cloze",
    "wordIds": [
      "chair"
    ],
    "rootIds": [
      "hed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He pulled a ____ closer to the fireplace and kept reading until the embers died.",
    "requiredPos": "n",
    "correctWordId": "chair",
    "options": [
      "phonetic",
      "manic",
      "dominant",
      "chair"
    ]
  },
  {
    "id": "mm-hed",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "hed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hed' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hed",
    "options": [
      "展示·警示",
      "坐席·安坐",
      "线条·直线",
      "芦苇·管"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-elevate",
    "type": "meaning-mcq",
    "wordIds": [
      "elevate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "elevate",
    "options": [
      "提高，提升；提拔",
      "减轻，缓和（痛苦、负担、问题）",
      "杠杆；（用来撬动局面的）手段",
      "悬浮，漂浮（仿佛不受重力）"
    ],
    "optionWordIds": [
      "elevate",
      "alleviate",
      "lever",
      "levitate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-elevate",
    "type": "spell",
    "wordIds": [
      "elevate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "提高，提升；提拔",
    "rootHint": "lev = 举起·减轻",
    "accepted": [
      "elevate"
    ]
  },
  {
    "id": "cloze-lev-elevate",
    "type": "cloze",
    "wordIds": [
      "elevate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The mayor hopes the new grant will ____ after-school programs in every district school.",
    "requiredPos": "v",
    "correctWordId": "elevate",
    "options": [
      "elevate",
      "lever",
      "kinetics",
      "leverage"
    ]
  },
  {
    "id": "mcq-alleviate",
    "type": "meaning-mcq",
    "wordIds": [
      "alleviate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "alleviate",
    "options": [
      "杠杆作用；影响力，可借之势",
      "杠杆；（用来撬动局面的）手段",
      "悬浮，漂浮（仿佛不受重力）",
      "减轻，缓和（痛苦、负担、问题）"
    ],
    "optionWordIds": [
      "leverage",
      "lever",
      "levitate",
      "alleviate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-alleviate",
    "type": "spell",
    "wordIds": [
      "alleviate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "减轻，缓和（痛苦、负担、问题）",
    "rootHint": "lev = 举起·减轻",
    "accepted": [
      "alleviate"
    ]
  },
  {
    "id": "cloze-lev-alleviate",
    "type": "cloze",
    "wordIds": [
      "alleviate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Planting rows of willows along the bank should ____ the worst of the spring flooding.",
    "requiredPos": "v",
    "correctWordId": "alleviate",
    "options": [
      "alleviate",
      "innumerate",
      "lever",
      "leverage"
    ]
  },
  {
    "id": "mcq-lever",
    "type": "meaning-mcq",
    "wordIds": [
      "lever"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lever",
    "options": [
      "提高，提升；提拔",
      "悬浮，漂浮（仿佛不受重力）",
      "杠杆作用；影响力，可借之势",
      "杠杆；（用来撬动局面的）手段"
    ],
    "optionWordIds": [
      "elevate",
      "levitate",
      "leverage",
      "lever"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-lever",
    "type": "spell",
    "wordIds": [
      "lever"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "杠杆；（用来撬动局面的）手段",
    "rootHint": "lev = 举起·减轻",
    "accepted": [
      "lever"
    ]
  },
  {
    "id": "cloze-lev-lever",
    "type": "cloze",
    "wordIds": [
      "lever"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He slipped a steel ____ under the manhole cover and pried it open in one motion.",
    "requiredPos": "n",
    "correctWordId": "lever",
    "options": [
      "lever",
      "levitate",
      "alleviate",
      "elevate"
    ]
  },
  {
    "id": "mcq-leverage",
    "type": "meaning-mcq",
    "wordIds": [
      "leverage"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "leverage",
    "options": [
      "减轻，缓和（痛苦、负担、问题）",
      "悬浮，漂浮（仿佛不受重力）",
      "提高，提升；提拔",
      "杠杆作用；影响力，可借之势"
    ],
    "optionWordIds": [
      "alleviate",
      "levitate",
      "elevate",
      "leverage"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-leverage",
    "type": "spell",
    "wordIds": [
      "leverage"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "杠杆作用；影响力，可借之势",
    "rootHint": "lev = 举起·减轻",
    "accepted": [
      "leverage"
    ]
  },
  {
    "id": "cloze-lev-leverage",
    "type": "cloze",
    "wordIds": [
      "leverage"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "With three job offers in hand, she finally had the ____ to ask for a four-day week.",
    "requiredPos": "n",
    "correctWordId": "leverage",
    "options": [
      "alleviate",
      "leverage",
      "levitate",
      "elevate"
    ]
  },
  {
    "id": "mcq-levitate",
    "type": "meaning-mcq",
    "wordIds": [
      "levitate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "levitate",
    "options": [
      "悬浮，漂浮（仿佛不受重力）",
      "提高，提升；提拔",
      "杠杆；（用来撬动局面的）手段",
      "减轻，缓和（痛苦、负担、问题）"
    ],
    "optionWordIds": [
      "levitate",
      "elevate",
      "lever",
      "alleviate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-levitate",
    "type": "spell",
    "wordIds": [
      "levitate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "悬浮，漂浮（仿佛不受重力）",
    "rootHint": "lev = 举起·减轻",
    "accepted": [
      "levitate"
    ]
  },
  {
    "id": "cloze-lev-levitate",
    "type": "cloze",
    "wordIds": [
      "levitate"
    ],
    "rootIds": [
      "lev"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For a moment the illusion made the dancer appear to ____ above the stage.",
    "requiredPos": "v",
    "correctWordId": "levitate",
    "options": [
      "levitate",
      "phenomenon",
      "leverage",
      "lever"
    ]
  },
  {
    "id": "mm-lev",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "lev"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lev' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lev",
    "options": [
      "转向·扭转",
      "平坦·平面",
      "减少·缩小",
      "举起·减轻"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-absorb",
    "type": "meaning-mcq",
    "wordIds": [
      "absorb"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "absorb",
    "options": [
      "吸附（分子附着于固体表面）",
      "吸收性，吸水能力",
      "吸收剂，吸水材料",
      "吸收；使全神贯注"
    ],
    "optionWordIds": [
      "adsorb",
      "absorbency",
      "absorbent",
      "absorb"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-absorb",
    "type": "spell",
    "wordIds": [
      "absorb"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "吸收；使全神贯注",
    "rootHint": "sorb = 吸入·啜饮",
    "accepted": [
      "absorb"
    ]
  },
  {
    "id": "cloze-sorb-absorb",
    "type": "cloze",
    "wordIds": [
      "absorb"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The thick rug will ____ most of the sound from the upstairs nursery.",
    "requiredPos": "v",
    "correctWordId": "absorb",
    "options": [
      "absorption",
      "absorbency",
      "absorb",
      "absorbent"
    ]
  },
  {
    "id": "mcq-absorbent",
    "type": "meaning-mcq",
    "wordIds": [
      "absorbent"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "absorbent",
    "options": [
      "吸收剂，吸水材料",
      "吸附（分子附着于固体表面）",
      "吸收性，吸水能力",
      "吸收；使全神贯注"
    ],
    "optionWordIds": [
      "absorbent",
      "adsorb",
      "absorbency",
      "absorb"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-absorbent",
    "type": "spell",
    "wordIds": [
      "absorbent"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "吸收剂，吸水材料",
    "rootHint": "sorb = 吸入·啜饮",
    "accepted": [
      "absorbent"
    ]
  },
  {
    "id": "cloze-sorb-absorbent",
    "type": "cloze",
    "wordIds": [
      "absorbent"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lab keeps a tub of ____ beside the fume hood for mopping up small spills.",
    "requiredPos": "n",
    "correctWordId": "absorbent",
    "options": [
      "adsorb",
      "absorb",
      "octosyllabic",
      "absorbent"
    ]
  },
  {
    "id": "mcq-absorbency",
    "type": "meaning-mcq",
    "wordIds": [
      "absorbency"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "absorbency",
    "options": [
      "吸收（过程、量）；全神贯注",
      "吸收；使全神贯注",
      "吸附（分子附着于固体表面）",
      "吸收性，吸水能力"
    ],
    "optionWordIds": [
      "absorption",
      "absorb",
      "adsorb",
      "absorbency"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-absorbency",
    "type": "spell",
    "wordIds": [
      "absorbency"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "吸收性，吸水能力",
    "rootHint": "sorb = 吸入·啜饮",
    "accepted": [
      "absorbency"
    ]
  },
  {
    "id": "cloze-sorb-absorbency",
    "type": "cloze",
    "wordIds": [
      "absorbency"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The laundry test compares how much water each towel’s ____ lets it hold.",
    "requiredPos": "n",
    "correctWordId": "absorbency",
    "options": [
      "adsorb",
      "sporadic",
      "absorb",
      "absorbency"
    ]
  },
  {
    "id": "mcq-adsorb",
    "type": "meaning-mcq",
    "wordIds": [
      "adsorb"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "adsorb",
    "options": [
      "吸附（分子附着于固体表面）",
      "吸收；使全神贯注",
      "吸收（过程、量）；全神贯注",
      "吸收剂，吸水材料"
    ],
    "optionWordIds": [
      "adsorb",
      "absorb",
      "absorption",
      "absorbent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-adsorb",
    "type": "spell",
    "wordIds": [
      "adsorb"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "吸附（分子附着于固体表面）",
    "rootHint": "sorb = 吸入·啜饮",
    "accepted": [
      "adsorb"
    ]
  },
  {
    "id": "cloze-sorb-adsorb",
    "type": "cloze",
    "wordIds": [
      "adsorb"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "As the gas passed through the filter, molecules began to ____ onto the charcoal grains.",
    "requiredPos": "v",
    "correctWordId": "adsorb",
    "options": [
      "absorbent",
      "absorption",
      "adsorb",
      "absorbency"
    ]
  },
  {
    "id": "mcq-absorption",
    "type": "meaning-mcq",
    "wordIds": [
      "absorption"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "absorption",
    "options": [
      "吸收（过程、量）；全神贯注",
      "吸附（分子附着于固体表面）",
      "吸收性，吸水能力",
      "吸收剂，吸水材料"
    ],
    "optionWordIds": [
      "absorption",
      "adsorb",
      "absorbency",
      "absorbent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-absorption",
    "type": "spell",
    "wordIds": [
      "absorption"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "吸收（过程、量）；全神贯注",
    "rootHint": "sorb = 吸入·啜饮",
    "accepted": [
      "absorption"
    ]
  },
  {
    "id": "cloze-sorb-absorption",
    "type": "cloze",
    "wordIds": [
      "absorption"
    ],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lab report charts the rate of nutrient ____ from the roots into the stem.",
    "requiredPos": "n",
    "correctWordId": "absorption",
    "options": [
      "immanent",
      "absorb",
      "adsorb",
      "absorption"
    ]
  },
  {
    "id": "mm-sorb",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "sorb"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sorb' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sorb",
    "options": [
      "憎恨·嫌恶",
      "真实",
      "排尿·尿",
      "吸入·啜饮"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-scan",
    "type": "meaning-mcq",
    "wordIds": [
      "scan"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "scan",
    "options": [
      "扫描；浏览，粗略查看",
      "攀登；上升，登位",
      "超越，超出（界限、经验、能力）",
      "下降，下来；走下"
    ],
    "optionWordIds": [
      "scan",
      "ascend",
      "transcend",
      "descend"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-scan",
    "type": "spell",
    "wordIds": [
      "scan"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "扫描；浏览，粗略查看",
    "rootHint": "scand = 攀登·登爬",
    "accepted": [
      "scan"
    ]
  },
  {
    "id": "cloze-scand-scan",
    "type": "cloze",
    "wordIds": [
      "scan"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The nurse used a handheld device to ____ the patient’s wristband before administering the dose.",
    "requiredPos": "v",
    "correctWordId": "scan",
    "options": [
      "scan",
      "benevolent",
      "sophist",
      "malevolent"
    ]
  },
  {
    "id": "mcq-ascend",
    "type": "meaning-mcq",
    "wordIds": [
      "ascend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ascend",
    "options": [
      "超越，超出（界限、经验、能力）",
      "下降，下来；走下",
      "攀登；上升，登位",
      "扫描；浏览，粗略查看"
    ],
    "optionWordIds": [
      "transcend",
      "descend",
      "ascend",
      "scan"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-ascend",
    "type": "spell",
    "wordIds": [
      "ascend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "攀登；上升，登位",
    "rootHint": "scand = 攀登·登爬",
    "accepted": [
      "ascend"
    ]
  },
  {
    "id": "cloze-scand-ascend",
    "type": "cloze",
    "wordIds": [
      "ascend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The trail crews began to ____ the north face before dawn to avoid the afternoon heat.",
    "requiredPos": "v",
    "correctWordId": "ascend",
    "options": [
      "ascend",
      "lucid",
      "penumbra",
      "bureaucracy"
    ]
  },
  {
    "id": "mcq-descend",
    "type": "meaning-mcq",
    "wordIds": [
      "descend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "descend",
    "options": [
      "下降，下来；走下",
      "超越，超出（界限、经验、能力）",
      "扫描；浏览，粗略查看",
      "屈尊俯就（居高临下地对待）"
    ],
    "optionWordIds": [
      "descend",
      "transcend",
      "scan",
      "condescend"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-descend",
    "type": "spell",
    "wordIds": [
      "descend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "下降，下来；走下",
    "rootHint": "scand = 攀登·登爬",
    "accepted": [
      "descend"
    ]
  },
  {
    "id": "cloze-scand-descend",
    "type": "cloze",
    "wordIds": [
      "descend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the fog swallowed the ridge, the climbers had to ____ by rope and lantern.",
    "requiredPos": "v",
    "correctWordId": "descend",
    "options": [
      "habitual",
      "incognito",
      "descend",
      "microscope"
    ]
  },
  {
    "id": "mcq-transcend",
    "type": "meaning-mcq",
    "wordIds": [
      "transcend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "transcend",
    "options": [
      "屈尊俯就（居高临下地对待）",
      "下降，下来；走下",
      "超越，超出（界限、经验、能力）",
      "扫描；浏览，粗略查看"
    ],
    "optionWordIds": [
      "condescend",
      "descend",
      "transcend",
      "scan"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-transcend",
    "type": "spell",
    "wordIds": [
      "transcend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "超越，超出（界限、经验、能力）",
    "rootHint": "scand = 攀登·登爬",
    "accepted": [
      "transcend"
    ]
  },
  {
    "id": "cloze-scand-transcend",
    "type": "cloze",
    "wordIds": [
      "transcend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The committee wanted a slogan that would ____ language barriers and reach every neighbourhood.",
    "requiredPos": "v",
    "correctWordId": "transcend",
    "options": [
      "cryptomnesia",
      "portico",
      "dominant",
      "transcend"
    ]
  },
  {
    "id": "mcq-condescend",
    "type": "meaning-mcq",
    "wordIds": [
      "condescend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "condescend",
    "options": [
      "屈尊俯就（居高临下地对待）",
      "超越，超出（界限、经验、能力）",
      "扫描；浏览，粗略查看",
      "下降，下来；走下"
    ],
    "optionWordIds": [
      "condescend",
      "transcend",
      "scan",
      "descend"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-condescend",
    "type": "spell",
    "wordIds": [
      "condescend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "屈尊俯就（居高临下地对待）",
    "rootHint": "scand = 攀登·登爬",
    "accepted": [
      "condescend"
    ]
  },
  {
    "id": "cloze-scand-condescend",
    "type": "cloze",
    "wordIds": [
      "condescend"
    ],
    "rootIds": [
      "scand"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Good tutors never ____ to their students; they meet every question with genuine curiosity.",
    "requiredPos": "v",
    "correctWordId": "condescend",
    "options": [
      "condescend",
      "glossary",
      "verbal",
      "volition"
    ]
  },
  {
    "id": "mm-scand",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "scand"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scand' group-36"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "scand",
    "options": [
      "攀登·登爬",
      "说·断言",
      "名字·称号",
      "同伴·结社"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-hed-sweet-hedonism",
    "translation": "令父母沮丧的是，他们的儿子居然把享乐主义辩解成一种完全合理的人生规划。",
    "explanation": "defended ____ as a perfectly reasonable life plan 中空位是 defended 的宾语、由 as a life plan 补足身份，说明它是一个可以被“辩护”的人生学说；hedon-(ἡδονή 愉悦) + -ism（…主义）即“以快乐为最高善的学说”，故选 hedonism；hedonist 是“人”、hedonistic 是形容词，都不能作 defended 的宾语，anhedonia 与 anhedonic 是“快感缺失”，与“合理的人生规划”语义相反，且 anhedonic 为形容词词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-sweet-hedonist",
    "translation": "她是个自认的享乐主义者，每次假期都围着餐厅和现场音乐来安排。",
    "explanation": "She is a confessed ____ who plans every holiday around... 中空位在系动词 is 之后、由 who 引导的定语从句修饰，要填一个“人”；hedon-(愉悦) + -ist（…的人）即“信奉快乐至上的人”，故选 hedonist；hedonism 是学说、hedonistic 与 anhedonic 是形容词，都不能作 is 的表语来指人，anhedonia 是症状名词、不会去“安排假期”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-sweet-hedonistic",
    "translation": "那趟纵情享乐的公路旅行，整个夏天从一场音乐节延伸到下一场。",
    "explanation": "The ____ road trip stretched from one music festival to the next 中空位在名词 road trip 之前作定语，与“一路追着音乐节”的语境共同描述一种沉溺享乐的行程方式；hedon-(愉悦) + -istic（形容词尾）即“享乐主义的、纵情的”，故选 hedonistic；hedonism 与 hedonist 是名词、不能修饰 road trip，anhedonia 是名词、anhedonic 是“快感缺失的”，都与“追着音乐节跑”的语义相反。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-sweet-anhedonia",
    "translation": "事故之后，医生问她最近有没有注意到任何快感缺失的迹象。",
    "explanation": "whether she had noticed any signs of ____ 中空位在 signs of 之后，与 the doctor asked 共同构成临床询问，要填一种可被“察觉迹象”的症状名词；an-(无) + hedon-(愉悦) + -ia（症状名词尾）即“快感缺失”，故选 anhedonia；hedonism 与 hedonist 是享乐义、与事故后的症状语境不合，hedonistic 与 anhedonic 是形容词、不能接在 signs of 之后，且 anhedonic 只是该症状的形容词形式而非症状名称。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-sweet-anhedonic",
    "translation": "失去亲人的几周里，他感到麻木而快感缺失，从前喜欢的事一件也提不起劲。",
    "explanation": "he felt flat and ____, unable to enjoy anything 中空位在 felt 之后、由 and 与 flat 并列作表语，且 unable to enjoy 说明它是描述情绪状态的形容词；an-(无) + hedon-(愉悦) + -ic（形容词尾）即“快感缺失的”，故选 anhedonic；anhedonia 是名词、不能与 flat 并列，hedonism 与 hedonist 是名词、hedonistic 是“享乐的”，都与“unable to enjoy anything”的语义相反。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-cathedra",
    "translation": "在大礼堂里，来访学者在该大学最古老的讲席上发言，那是一把置于讲台后方、被抬高的礼仪性雕花木座。",
    "explanation": "spoke from the university’s oldest ____ , a ceremonial carved seat raised behind the lectern 中空位是 spoke from 的宾语，后置同位语说明它是一件置于讲台后的“礼仪性座位”，且属 university（大学）语境；cat(κατά 向下) + hedr(ἕδρα 坐席) + -a(名词尾) 即“坐席”，大学里引申为“讲席”，故选 cathedra；polyhedron / dodecahedron / hexahedron 是几何多面体、不会被学者“在…上发言”，chair 是日常可搬动的家具、与 ceremonial（礼仪性）和 raised（抬高的）的庄重描述不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-polyhedron",
    "translation": "珠宝匠把水晶切成许多反光的面，好让光线从这个多面体的每一面弹开。",
    "explanation": "light would bounce off every face of the ____ 中空位是 of 的宾语，every face 说明它是一个有许多面的立体；poly-(πολυ- 多) + hedr(ἕδρα 坐席→面) + -on(名词尾) 即“多面体”，故选 polyhedron；dodecahedron 与 hexahedron 分别限定为十二面与六面、不会被表述为 every face 这种泛指多面，cathedra 是讲席、chair 是椅子，都不是可被切出许多反光面的立体。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-dodecahedron",
    "translation": "学生们用十二个完全相同的正五边形，为几何课项目折出一个纸板十二面体。",
    "explanation": "From twelve identical pentagons the students folded a cardboard ____ 中空位是 folded 的宾语，twelve identical pentagons 直接给出面数与面形；dodeca-(δωδεκα- 十二) + hedr(ἕδρα 面) + -on(名词尾) 即“十二面体”，故选 dodecahedron；polyhedron 是统称、不点明十二这个数，hexahedron 是六面体与 twelve 冲突，cathedra 与 chair 是座位、不能由纸板折成多面体。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-hexahedron",
    "translation": "正方体不过是正六面体，六个面都是全等的正方形。",
    "explanation": "A cube is simply the regular ____ , with six equal square faces 中空位是 is 的表语、由 with six equal square faces 定义，直接点出六个全等正方形面；hexa-(ἑξα- 六) + hedr(ἕδρα 面) + -on(名词尾) 即“六面体”，故选 hexahedron；dodecahedron 是十二面体、与 six 冲突，polyhedron 是统称而非 cube 的等值定义，cathedra 与 chair 是座位、与几何定义无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-hed-chair",
    "translation": "他把一把椅子拉到壁炉边，一直读到炉火只剩灰烬。",
    "explanation": "He pulled a ____ closer to the fireplace and kept reading 中空位是 pulled 的宾语、被 closer to the fireplace 移动，说明它是一件可搬动的坐具；日常“坐的东西”即 chair，故选 chair；cathedra 是固定于讲堂或主教座堂的权威之座、不会被随意“拉到”炉边，polyhedron / dodecahedron / hexahedron 是立体几何体、根本不能坐。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-lev-elevate",
    "translation": "市长希望这笔新拨款能把每个学区学校的课后项目提升起来。",
    "explanation": "the new grant will ____ after-school programs in every district school 中空位在 will 之后、以 programs 为宾语，要填一个带宾语的及物动词，语义是“把项目提升到更好的水平”；e-(ex- ē- 向上) + lev-(举) + -ate(动词尾) 即“使之向上举”，故选 elevate；alleviate 是“减轻”、宾语应为痛苦负担而非提升项目，levitate 是“悬浮”、不能接 programs 作宾语，lever 与 leverage 是名词、不能作 will 后的动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-lev-alleviate",
    "translation": "在河岸种上几排柳树，应当能减轻春季最严重的洪涝。",
    "explanation": "should ____ the worst of the spring flooding 中空位在 should 之后、以 flooding 为宾语，要填一个表示“使（灾害）变轻”的及物动词；al-(ad- 向…，在 l 前同化) + lev-(轻、举) + -iate(动词尾) 即“使之变轻”，故选 alleviate；elevate 是“提升、抬高”、与 flooding 语义相悖，levitate 是“悬浮”、不能减轻洪灾，lever 与 leverage 是名词、词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-lev-lever",
    "translation": "他把一根钢制撬杠塞到井盖下，一抬手就把盖子撬开了。",
    "explanation": "He slipped a steel ____ under the manhole cover and pried it open 中空位被 steel 修饰、置于井盖之下并用于 pry（撬），说明它是一件金属撬具；lev-(举) + -er(-ātor 器具名词尾) 即“举起重物的器具”，故选 lever；leverage 是抽象“杠杆作用、影响力”、不是可塞进井盖下的实物，elevate 与 alleviate 是动词，levitate 是动词“悬浮”，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-lev-leverage",
    "translation": "手握三份录用通知，她终于有了要求每周工作四天的筹码。",
    "explanation": "she finally had the ____ to ask for a four-day week 中空位是 had 的宾语、由 to ask for 说明它“能够用来换取”的东西，three job offers 是它的来源；lev-(举、以小撬大) + -er(杠杆) + -age(总称名词尾) 即“以小博大的筹码、影响力”，故选 leverage；lever 是具体撬棍、三份 offer 不是一根棍子，elevate 与 alleviate 是动词，levitate 是动词“悬浮”，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-lev-levitate",
    "translation": "那一刻，幻术让舞者看上去仿佛悬浮在舞台上方。",
    "explanation": "the illusion made the dancer appear to ____ above the stage 中空位在 appear to 之后作动词，illusion（幻术）与 above the stage 说明动作是“离地飘起”；lev-(轻、举) + -itate(-itāre 意动动词尾) 即“变得轻而上升”，故选 levitate；elevate 是“提高、抬升”、通常以人或政策为主语、不描述舞者违反重力的飘浮，alleviate 是“减轻”、不能飘在舞台上空，lever 与 leverage 是名词、词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-sorb-absorb",
    "translation": "厚地毯能吸收楼上育儿室传来的大部分声音。",
    "explanation": "The thick rug will ____ most of the sound from the upstairs nursery 中空位在 will 之后、以 sound 为宾语，要填一个表示“把（声波）收进自身”的及物动词；ab-(把…收进来) + sorb-(sorbeō 吸) 即“吸进去”，故选 absorb；absorbent 是名词“吸收剂”、不能作 will 后的动词，adsorb 是“吸附于表面”的技术术语、声学语境不用此专业词，absorbency 与 absorption 是名词、词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-sorb-absorbent",
    "translation": "实验室在通风橱旁的架子上备着一桶吸收材料，用来擦拭少量泄漏。",
    "explanation": "The lab keeps a tub of ____ beside the fume hood for mopping up small spills 中空位是 a tub of 之后的物质名词，由 for mopping up small spills 说明它是可倒出使用的吸收材料；ab-(收进来) + sorb-(吸) + -ent(-ēns 名词化) 即“能吸的材料”，故选 absorbent；absorb 与 adsorb 是动词、不能作 tub of 后的名词，absorbency 是抽象“吸收能力”、不能装进桶里，absorption 是“吸收过程”、不是可倒出的实物。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-sorb-absorbency",
    "translation": "这个晾干测试比较的是每条毛巾的吸水性能让它含住多少水。",
    "explanation": "compares how much water each towel’s ____ lets it hold 中空位是 towel’s 的所有格名词，由 how much water…lets it hold 定义为“能吸多少水”的可测属性；absorb(吸) + -ency(-entia 抽象名词尾) 即“吸收的能力”，故选 absorbency；absorbent 是“吸收剂”、是实体而非属性，absorption 是“吸收过程”、不能与 how much water 配成“含住多少水”的能力值，adsorb 与 absorb 是动词、词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-sorb-adsorb",
    "translation": "气体通过滤芯时，分子开始吸附到活性炭颗粒的表面。",
    "explanation": "molecules began to ____ onto the charcoal grains 中空位在 began to 之后作动词，onto the charcoal grains（到炭粒表面）明确是“附着于表面”；ad-(to 向) + sorb-(吸) 即“吸附到表面”，故选 adsorb；absorb 是“进入内部被吸收”、与 onto the surface 的表面附着语境冲突，absorbent 与 absorbency 与 absorption 都是名词、不能作 began to 后的动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-sorb-absorption",
    "translation": "实验报告绘制了养分从根部进入茎干的吸收速率。",
    "explanation": "The lab report charts the rate of nutrient ____ 中空位是 nutrient 的名词中心语、由 the rate of 修饰，要填一个表示“吸收这一过程”的名词；ab-(收进来) + sorb(吸) + -ption(-ptiō 动作名词尾) 即“吸收的过程”，故选 absorption；absorb 是动词、不能接在 the rate of 之后，absorbent 是“吸收剂”，absorbency 是“吸收能力”而非过程，adsorb 是动词“吸附”、前缀 ad- 与词义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-scand-scan",
    "translation": "护士用手持设备扫描了患者的腕带，然后才给药。",
    "explanation": "used a handheld device to ____ the patient’s wristband 中空位在 to 之后作动词，以 wristband（腕带）为宾语、device（设备）为工具，是医疗场景的机器读取；scan 由拉丁 scandere「按格律量诗行」而来，引申为机器“扫描”读取，故选 scan；ascend 与 descend 是“攀上/攀下”、腕带不会被攀爬，transcend 是“超越”，condescend 是“屈尊”，语义与“设备读取”都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-scand-ascend",
    "translation": "步道养护队赶在日出前开始攀登北壁，好在午后高温到来前抵达。",
    "explanation": "began to ____ the north face before dawn 中空位在 began to 之后、以 the north face（北壁）为宾语，before dawn 与 to avoid the afternoon heat 说明这是一次向高处的攀登；a-(ad- 向…) + scend-(scandō 攀) 即“向上攀”，故选 ascend；descend 是“向下攀”、与日出前抢时间登顶的语境相反，scan 是“扫描”，transcend 是“超越”，condescend 是“屈尊”，都不能接 the north face 作攀爬对象。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-scand-descend",
    "translation": "雾气吞没山脊后，登山者们只能靠绳索和提灯下降。",
    "explanation": "the climbers had to ____ by rope and lantern 中空位在 had to 之后作动词，by rope and lantern 说明这是无路可循的原路下撤；de-(向下) + scend-(攀) 即“向下攀”，故选 descend；ascend 是“向上攀”、与雾吞山脊后下撤的语境相反，scan 是“扫描”，transcend 是“超越”，condescend 是“屈尊”，都不能与 by rope and lantern 构成下撤动作。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-scand-transcend",
    "translation": "委员会想要一句能超越语言障碍、触达每个社区的口号。",
    "explanation": "a slogan that would ____ language barriers 中空位在 that would 之后作动词，以 language barriers（语言障碍）为宾语，与 reach every neighbourhood 共同要求“翻越过去”；trans-(over 越过) + scend-(攀) 即“攀越、超越”，故选 transcend；ascend 与 descend 是具体的“攀上/攀下”、不能以语言障碍为攀爬对象，scan 是“扫描”，condescend 是“屈尊”，语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "questionId": "cloze-scand-condescend",
    "translation": "好老师从不居高临下地俯就学生；他们对每个问题都报以真正的好奇。",
    "explanation": "Good tutors never ____ to their students 中空位在 never 之后作动词、后接 to their students，与 meet every question with genuine curiosity 形成对比，要填一个“降低姿态俯就”的动词；con-(一起) + de-(向下) + scend-(攀) 即“降到对方高度”，现代取贬义“屈尊俯就”，故选 condescend；ascend 与 descend 是“攀上/攀下”、不含对人的态度，scan 是“扫描”，transcend 是“超越”，都不能接 to their students 表示俯就。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "hed-sweet",
    "senses": [
      {
        "sense": "愉悦·快乐",
        "gloss": "ἡδονή「pleasure」：ἡδύς 的动作名词，一切 hedon- 词的语义原点",
        "hook": "甜品入口那一瞬的满足",
        "words": [
          "hedonism",
          "hedonist",
          "hedonistic"
        ]
      },
      {
        "sense": "享乐主义（学说）",
        "gloss": "hedon- + -ism：把快乐当作最高善的哲学立场",
        "hook": "儿子把“人生清单”写成吃遍一条街",
        "words": [
          "hedonism"
        ]
      },
      {
        "sense": "快感缺失（症状）",
        "gloss": "ἀν- + ἡδονή + -ia / -ic：愉悦被抽掉的病名与表现",
        "hook": "最爱的甜品摆在面前却尝不出甜",
        "words": [
          "anhedonia",
          "anhedonic"
        ]
      }
    ],
    "memoryHook": "ἡδύς / ἡδονή「甘甜·惬意」：hedon- 是“甜与乐”的词干——hedonism 是把乐当成主义，hedonist 是把乐当成活法的人，hedonistic 是这种活法的样子，anhedonia 是 an- 把乐抽走，anhedonic 是抽走之后的样子。同组 hed（ἕδρα 坐席）与此异源，分家不混。",
    "analogies": [
      "hedonism 与 hedonist 是“主义”与“人”：-ism 造学说，-ist 造信奉者，同一 hedon-，后缀决定它是理念还是身份。",
      "hedonistic 与 anhedonic 是 hedon- 的正反两面：-istic 是“往乐里沉”，an- 是“把乐拿掉”，一个过度、一个全无。",
      "anhedonia 与 anhedonic 是“病名”与“病容”：-ia 名词是症状本身，-ic 形容词是它在人身上呈现的样子。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "rootId": "hed",
    "senses": [
      {
        "sense": "坐席·宝座",
        "gloss": "ἕδρα「seat」：可供坐下的正式席位，大学里引申为讲席",
        "hook": "讲台后那把雕花高背木座",
        "words": [
          "cathedra"
        ]
      },
      {
        "sense": "多面·立体",
        "gloss": "ἕδρα 从“坐席”引申为多面体的“面”：poly- 多、dodeca- 十二、hexa- 六",
        "hook": "钻石切出的每一个反光面",
        "words": [
          "polyhedron",
          "dodecahedron",
          "hexahedron"
        ]
      },
      {
        "sense": "坐具（日常）",
        "gloss": "καθέδρα → cathedra → chayere → chair：坐的东西",
        "hook": "拉到炉边的那把木椅",
        "words": [
          "chair"
        ]
      }
    ],
    "memoryHook": "ἕδος / ἕδρα / ἕζομαι「坐席·安坐」：hedr- 是“坐”的词干——cathedra 是坐的权威之席，polyhedron 是许多 hedron(面) 围成的立体，dodecahedron 十二面、hexahedron 六面，chair 是最日常的那把坐具。同组 hed-sweet（ἡδύς 甘甜）与此异源，分家不混。",
    "analogies": [
      "cathedra 与 chair 是同一张“坐席”的两副面孔：拉丁希腊的书面 cathedra（讲席、宝座）与古法语传下来的日常 chair（椅子），cache 注明二者互为 doublet。",
      "polyhedron 与 chair 把 ἕδρα 拉向两极：几何里“面”是抽象的 hedron，家具里“坐处”是具体的 chair，中文靠“面”与“座”两字记住这层引申。",
      "-hedron 三兄弟只差前缀：poly-（多）、dodeca-（十二）、hexa-（六），hedron 一律是“面”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "rootId": "lev",
    "senses": [
      {
        "sense": "向上举",
        "gloss": "ex- + levare：把东西或标准抬起来",
        "hook": "升降机把一桶水泥送上楼",
        "words": [
          "elevate",
          "levitate"
        ]
      },
      {
        "sense": "使变轻",
        "gloss": "al- + levare：把痛苦与负担减轻",
        "hook": "热水袋敷上肿起的脚踝，疼一点点退下去",
        "words": [
          "alleviate"
        ]
      },
      {
        "sense": "以轻撬重",
        "gloss": "levātor / lever：举起重物的器具与其抽象引申",
        "hook": "铁棍插进车底一压，车身抬起",
        "words": [
          "lever",
          "leverage"
        ]
      }
    ],
    "memoryHook": "levare / levis「举起·减轻」：lev- 一头连着“举”（elevate 提高、levitate 悬浮），一头连着“轻”（alleviate 减轻）；能举重物的器具是 lever，以小博大的筹码是 leverage——五词都在拿“轻”撬“重”。",
    "analogies": [
      "elevate 与 levitate 都是“向上”，但 elevate 是被抬到高位（职位、标准），levitate 是自己变得没有重量（悬浮）；一个关于地位，一个关于重力。",
      "lever 与 leverage 是“实物的杠杆”与“抽象的杠杆”：撬棍是 lever，谈判桌上的筹码是 leverage，后者正是从前者的“以小撬大”借来的。",
      "alleviate 与 elevate 是 lev- 的反向用力：一个往下压重量（减轻），一个往上抬位置（提高）。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "rootId": "sorb",
    "senses": [
      {
        "sense": "吸进内部",
        "gloss": "ab- + sorbeō：液体或事物被收进整体",
        "hook": "厚地毯吸掉楼上传来的噪声",
        "words": [
          "absorb",
          "absorption"
        ]
      },
      {
        "sense": "吸收之物与能力",
        "gloss": "absorb + -ent / -ency：吸收剂与吸收性",
        "hook": "桶里那撮处理漏液的吸收材料",
        "words": [
          "absorbent",
          "absorbency"
        ]
      },
      {
        "sense": "贴住表面",
        "gloss": "ad- + sorbeō：分子附着于固体表面",
        "hook": "毒气分子贴在活性炭颗粒上不再跑掉",
        "words": [
          "adsorb"
        ]
      }
    ],
    "memoryHook": "sorbeo「吸入·啜饮」：sorb- 是“吸”的词干——absorb 是吸进内部，absorption 是吸这一过程，absorbent 是能吸的材料，absorbency 是能吸多少，adsorb 是只贴在表面；一个 ab-、一个 ad-，分出内部与表面。",
    "analogies": [
      "absorb 与 adsorb 只差一个字母却是两种物理过程：ab-(from, into) 吸进整体，ad-(to) 贴住表面；海绵吸水是前者，活性炭滤毒是后者。",
      "absorbent 与 absorbency 是“能吸的东西”与“能吸多少”：一个可数、是实体，一个抽象、是可测的属性。",
      "absorption 与 absorbency 是“过程”与“能力”：前者回答“怎么吸进去”，后者回答“一次能吸多少”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  },
  {
    "rootId": "scand",
    "senses": [
      {
        "sense": "逐处攀量",
        "gloss": "scandere「量诗行」：scan 由量格律引申为扫描、浏览",
        "hook": "手持设备扫过腕带的一道红光",
        "words": [
          "scan"
        ]
      },
      {
        "sense": "向上攀",
        "gloss": "ad- + scandō：朝高处攀登",
        "hook": "登山队凌晨沿之字形山路向上",
        "words": [
          "ascend"
        ]
      },
      {
        "sense": "向下攀",
        "gloss": "de- + scandō：从高处降下",
        "hook": "雾中靠绳索和提灯下撤",
        "words": [
          "descend",
          "condescend"
        ]
      },
      {
        "sense": "攀越其上",
        "gloss": "trans- + scandō：翻过界限与经验",
        "hook": "一句口号翻过语言障碍抵达每个社区",
        "words": [
          "transcend"
        ]
      }
    ],
    "memoryHook": "scando / scansus「攀登·登爬」：scend- 是“攀”的词干——scan 是按格律一步步量过去，ascend 向上攀，descend 向下攀，transcend 攀到界限之上，condescend 降到对方高度；五词全为 claude-fallback（机械池 0/5），方向词缀决定词义。",
    "analogies": [
      "ascend 与 descend 是 scend- 的一对方向：同样的“攀”，ad- 向上、de- 向下，是本根最整齐的反义对。",
      "transcend 与 condescend 是 scend- 的两个高度：trans- 攀到界限之上（超越），con- + de- 降到对方之下（屈尊俯就），一个向上翻越、一个向下迁就。",
      "scan 与 ascend 都是“一步步往前/往上”：scan 是把诗行的格律一格一格量出来，ascend 是把山路一级一级踩上去，动作的颗粒感相同。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-36.draft.ts（group-36）"
      ]
    }
  }
];
