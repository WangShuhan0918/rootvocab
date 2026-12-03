/**
 * 组批次 group-13（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "android",
    "surface": "android",
    "ipa": {
      "uk": "/ˈænˌdɹɔɪd/",
      "us": "/ˈænˌdɹɔɪd/"
    },
    "pos": "n",
    "rootIds": [
      "andr"
    ],
    "cefr": "B2",
    "frequencyRank": 6500,
    "difficulty": 2,
    "gloss": "机器人；（商标）安卓系统",
    "decomposition": [
      {
        "form": "andr",
        "lemma": "ἀνήρ（男人）",
        "type": "root",
        "lang": "greek",
        "coreImage": "雄性·男子"
      },
      {
        "form": "oid",
        "lemma": "εἰδής（形似…的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "形似…的人或物"
      }
    ],
    "morphemeGloss": "andr-(人/男子) + -oid(形似…的)：形似人的东西 → 机器人；Google 借\"像人一样通用\"把操作系统命名为 Android",
    "mnemonic": "andr(人) + oid(像)：像人的机器 → android 机器人；最早的安卓 logo 就是个绿色小机器人，品牌名和词根义正好重合",
    "examples": [
      {
        "en": "The lab's android smiled politely before pouring the coffee.",
        "zh": "实验室的机器人彬彬有礼地倒了咖啡。"
      }
    ],
    "collocations": [
      "a humanoid android",
      "an android robot",
      "the Android operating system"
    ],
    "synonyms": [
      "robot",
      "automaton",
      "humanoid"
    ],
    "cognates": [
      "androgen",
      "androphobia",
      "misandry",
      "andrology"
    ],
    "irregularities": [
      "root-teaching-required：android 是 andr 根的 B2 教学锚点——andr(人/男子) + -oid(形似) 把\"机器人\"还原成\"像人一样行动的机器\"，Google 用 Android 命名操作系统正是借\"像人一样通用\"的意象；学生记住这个锚点后，androgen(产生雄性的)、androphobia(怕男性的)、misandry(憎恶男性的)、andrology(男科学/男性学) 都能把抽象词挂回\"人\"。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'android'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=robot|:lbor|la-new:androides<id:android>}}\n{{lbor|en|la-new|androīdēs}}, from {{der|en|grc|ἀνδροειδής|t=human-shaped}}. {{surf|en|andr-|-oid}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/android",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "androgen",
    "surface": "androgen",
    "ipa": {
      "uk": "/ˈændrəd͡ʒən/",
      "us": "/ˈændrəd͡ʒən/"
    },
    "pos": "n",
    "rootIds": [
      "andr"
    ],
    "cefr": "C1",
    "frequencyRank": 22000,
    "difficulty": 2,
    "gloss": "雄激素",
    "decomposition": [
      {
        "form": "andro",
        "lemma": "ἀνήρ（男人，词干 ἀνδρ-；-o- 为连接元音）",
        "type": "root",
        "lang": "greek",
        "coreImage": "雄性·男子"
      },
      {
        "form": "gen",
        "lemma": "γεν-（产生·生成）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "产生·生成"
      }
    ],
    "morphemeGloss": "andro-(= andr-(男人) + 连接元音 -o-) + -gen(产生)：促使雄性化、生成男性第二性征的物质 → 雄激素",
    "mnemonic": "andro(男) + gen(生)：能\"生出\"男性特征的激素 → androgen 雄激素；健身房里常被当成\"增肌神药\"，它其实是激素而不是补剂",
    "examples": [
      {
        "en": "The coach was banned after staff found an androgen supplement in the athlete's locker.",
        "zh": "教练被停职，因为工作人员在运动员的储物柜里发现了雄激素补充剂。"
      }
    ],
    "collocations": [
      "male androgen levels",
      "an androgen supplement",
      "an androgen receptor"
    ],
    "synonyms": [
      "male sex hormone"
    ],
    "antonyms": [
      "estrogen"
    ],
    "cognates": [
      "android",
      "androphobia",
      "misandry",
      "andrology"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'androgen'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|andro-|-gen|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/androgen",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "androphobia",
    "surface": "androphobia",
    "ipa": {
      "uk": "/ˌændɹəʊˈfəʊbiə/",
      "us": "/ˌændɹoʊˈfoʊbiə/"
    },
    "pos": "n",
    "rootIds": [
      "andr"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "恐男症，对男性的恐惧",
    "decomposition": [
      {
        "form": "andro",
        "lemma": "ἀνήρ（男人，词干 ἀνδρ-；-o- 为连接元音）",
        "type": "root",
        "lang": "greek",
        "coreImage": "雄性·男子"
      },
      {
        "form": "phobia",
        "lemma": "φόβος（恐惧）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "恐惧·惊逃"
      }
    ],
    "morphemeGloss": "andro-(男性) + -phobia(恐惧)：对男性群体的恐惧 → 恐男症；与本根 misandry（恨男性）对照，一怕一恨",
    "mnemonic": "andro(男) + phobia(怕)：把“怕”的 -phobia 接在男人后面 → androphobia 恐男症；同根的 misandry 是恨，它却是怕",
    "examples": [
      {
        "en": "The clinic runs a small weekly group for people whose androphobia disrupts their work.",
        "zh": "这家诊所每周为恐男症影响到工作的人开一个小组。"
      }
    ],
    "collocations": [
      "suffer from androphobia",
      "a case of androphobia",
      "to treat androphobia"
    ],
    "synonyms": [
      "fear of men"
    ],
    "cognates": [
      "android",
      "androgen",
      "misandry",
      "andrology"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'androphobia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|andro-|-phobia|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/androphobia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "misandry",
    "surface": "misandry",
    "ipa": {
      "uk": "/mɪˈsændɹi/",
      "us": "/ˈmɪsəndɹi/"
    },
    "pos": "n",
    "rootIds": [
      "andr"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 2,
    "gloss": "厌男，对男性的憎恶",
    "decomposition": [
      {
        "form": "mis",
        "lemma": "mis-（恶·错误）",
        "type": "prefix",
        "lang": "french",
        "coreImage": "错误·恶性"
      },
      {
        "form": "andr",
        "lemma": "ἀνήρ（男人）",
        "type": "root",
        "lang": "greek",
        "coreImage": "雄性·男子"
      },
      {
        "form": "y",
        "lemma": "-ία（状态·性质名词）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "状态·性质名词"
      }
    ],
    "morphemeGloss": "mis-(错误·恶性) + andr-(男人) + -y(状态)：把\"男人\"当作恶意的对象 → 厌男、对男性的憎恶；构词与 misogyny(厌女) 完全平行",
    "mnemonic": "mis(坏) + andr(男)：把 misogyny 里的 gyn(女) 换成 andr(男)，憎恶的方向就翻转了 → misandry 厌男",
    "examples": [
      {
        "en": "The forum's rules banned misogyny but tolerated a matching strain of misandry.",
        "zh": "论坛的规定禁止厌女，却容忍了与之对称的厌男言论。"
      }
    ],
    "collocations": [
      "casual misandry",
      "veiled misandry",
      "accused of misandry"
    ],
    "synonyms": [
      "hatred of men",
      "contempt for men"
    ],
    "cognates": [
      "android",
      "androgen",
      "androphobia",
      "andrology"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misandry'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFormed in the late 19th century as {{af|en|mis-|-andry|gloss1=hatred|gloss2=men}} by analogy with {{m|en|misogyny}}; compare the {{cog|grc|μισανδρία}}, from {{m|grc|μισέω||hate}} + {{m|grc|ἀνήρ||man}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/misandry",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "andrology",
    "surface": "andrology",
    "ipa": {
      "uk": "/ænˈdɹɒləd͡ʒi/",
      "us": "/ænˈdɹɒləd͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "andr"
    ],
    "cefr": "C1",
    "frequencyRank": 85000,
    "difficulty": 3,
    "gloss": "男科学，男性学（研究男性生殖健康与男性疾病的医学学科）",
    "decomposition": [
      {
        "form": "andro",
        "lemma": "ἀνήρ（男人，词干 ἀνδρ-；-o- 为连接元音）",
        "type": "root",
        "lang": "greek",
        "coreImage": "雄性·男子"
      },
      {
        "form": "logy",
        "lemma": "-λογία（学科·论述）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "学科·论述"
      }
    ],
    "morphemeGloss": "andro-(男人/男性) + -logy(学科)：研究男性生殖健康与男性疾病的学科 → 男科学、男性学",
    "mnemonic": "andro(男) + logy(学科)：医院里把\"男\"单独挂成一块科室牌 → andrology 男科学；和 cardiology 一样，-logy 是把前面的对象研究成一门课",
    "examples": [
      {
        "en": "The patient was referred to andrology for a fertility evaluation.",
        "zh": "这名患者因生育评估被转诊到男科学门诊。"
      }
    ],
    "collocations": [
      "a department of andrology",
      "advances in andrology",
      "consult andrology"
    ],
    "synonyms": [
      "male medicine",
      "the study of male reproductive health"
    ],
    "cognates": [
      "android",
      "androgen",
      "androphobia",
      "misandry"
    ],
    "irregularities": [
      "同形异义：andrology 的 andro- 是 ἀνήρ 男/雄义，与 gyn- 女性根异源；-logy 只标学科，不改变根义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andrology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|andro-|-logy|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/andrology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "virile",
    "surface": "virile",
    "ipa": {
      "uk": "/ˈvɪɹ.əl/",
      "us": "/ˈvɪɹˌaɪl/"
    },
    "pos": "adj",
    "rootIds": [
      "vir"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "有男子气概的，精力充沛的",
    "decomposition": [
      {
        "form": "vir",
        "lemma": "vir（男人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "丈夫·勇士"
      },
      {
        "form": "ile",
        "lemma": "-ilis（具有…性质的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "vir(男人) + -ile(具有…性质的)：具备成年男子的力量与气质的 → 有男子气概的、精力充沛的",
    "mnemonic": "vir(男) + ile(像…的)：像成年男人一样有力 → virile 有男子气概的；别和 viral(病毒的)、virid(青绿的) 混，那两个 vir 不同源",
    "examples": [
      {
        "en": "His virile baritone carried easily across the crowded hall.",
        "zh": "他那雄浑的男中音轻松盖过了拥挤的大厅。"
      }
    ],
    "collocations": [
      "a virile young man",
      "virile energy",
      "a virile performance"
    ],
    "synonyms": [
      "manly",
      "masculine",
      "vigorous"
    ],
    "antonyms": [
      "unmanly",
      "frail"
    ],
    "cognates": [
      "virility",
      "virago",
      "triumvir",
      "decemvir"
    ],
    "irregularities": [
      "同形异义：virile 的 vir- 是拉丁 vir「男人」，与 vīrus(毒) 的 viral、viridis(绿) 的 virid 异源；本词只讲人·男子义，毒义、绿义分别归 vir-venom、vir-green。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'virile'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|viril}}, from {{uder|en|la|virīlis}}, from {{suffix|la|vir|īlis|t1=man”, “male human|pos2=suffix forming adjectives from nouns|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/virile",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "virility",
    "surface": "virility",
    "ipa": {
      "uk": "/vəˈɹɪlɪti/",
      "us": "/vəˈɹɪlɪti/"
    },
    "pos": "n",
    "rootIds": [
      "vir"
    ],
    "cefr": "C1",
    "frequencyRank": 28000,
    "difficulty": 2,
    "gloss": "男子气概；（男性的）生殖力",
    "decomposition": [
      {
        "form": "vir",
        "lemma": "vir（男人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "丈夫·勇士"
      },
      {
        "form": "il",
        "lemma": "-ilis（具有…性质的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有…性质的"
      },
      {
        "form": "ity",
        "lemma": "-itās（性质·状态名词）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "性质·状态名词"
      }
    ],
    "morphemeGloss": "vir(男人) + -il-(具有…性质的) + -ity(性质·状态)：成年男子的特质 → 男子气概；生物学上也指男性的生殖力",
    "mnemonic": "把 virile(有男子气概的) 的 -e 换成 -ity：男子气的\"读数\"就是 virility 男子气概——健身广告卖的从来不是肌肉，而是这个读数",
    "examples": [
      {
        "en": "The speech was a performance of virility aimed at the party base.",
        "zh": "这场演讲是一次面向党基本盘的男子气概表演。"
      }
    ],
    "collocations": [
      "a display of virility",
      "male virility",
      "symbols of virility"
    ],
    "synonyms": [
      "manliness",
      "masculinity"
    ],
    "antonyms": [
      "unmanliness",
      "frailty"
    ],
    "cognates": [
      "virile",
      "virago",
      "triumvir",
      "decemvir"
    ],
    "irregularities": [
      "同形异义：virility 的 vir- 是拉丁 vir「男人」，与 vīrus(毒) 的 virulence、viridis(绿) 的 virescent 拼写相近而异源；本词只讲男子义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'virility'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{suffix|en|virile|ity}}, from {{der|en|frm|virilité}}, from {{der|en|la|virīlitās}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/virility",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "virago",
    "surface": "virago",
    "ipa": {
      "uk": "/vɪˈɹɑːɡəʊ/",
      "us": "/vɪˈɹɑːɡəʊ/"
    },
    "pos": "n",
    "rootIds": [
      "vir"
    ],
    "cefr": "C2",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "泼妇，凶悍的女人",
    "decomposition": [
      {
        "form": "vir",
        "lemma": "vir（男人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "丈夫·勇士"
      },
      {
        "form": "ago",
        "lemma": "-āgō（…样的女子，施事者）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…样的女子（施事者）"
      }
    ],
    "morphemeGloss": "vir(男人) + -ago(…样的女子)：像男人一样的女子 → 原义\"有男子气概的女子\"，后转贬义\"泼妇、悍妇\"",
    "mnemonic": "vir(男) + ago：做事顶得上一个 vir 的女人，说话也像 vir → virago 泼妇；词义从\"女中豪杰\"一路贬化到\"凶女人\"，正好当词义滑坡的标本",
    "examples": [
      {
        "en": "Her rivals dismissed her as a virago, but her staff called her exacting.",
        "zh": "对手贬她是个泼妇，下属却说她只是要求严格。"
      }
    ],
    "collocations": [
      "play the virago",
      "a shrewish virago",
      "dismissed as a virago"
    ],
    "synonyms": [
      "shrew",
      "termagant",
      "harridan"
    ],
    "antonyms": [
      "shrinking violet"
    ],
    "cognates": [
      "virile",
      "virility",
      "triumvir",
      "decemvir"
    ],
    "irregularities": [
      "同形异义：virago 的 vir- 是拉丁 vir「男人」，原义即\"像男人的女人\"，与毒根 vīrus、绿根 vireo 异源；本词只讲男子义的贬化用法。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'virago'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la|virāgō||warlike or heroic woman|lit=manlike}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/virago",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "triumvir",
    "surface": "triumvir",
    "ipa": {
      "uk": "/tɹaɪˈʌm.və/",
      "us": "/tɹaɪˈʌm.vəɹ/"
    },
    "pos": "n",
    "rootIds": [
      "vir"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "三头执政官之一（古罗马）",
    "decomposition": [
      {
        "form": "trium",
        "lemma": "trēs（三；属格 trium）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "三·三方"
      },
      {
        "form": "vir",
        "lemma": "vir（男人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "丈夫·勇士"
      }
    ],
    "morphemeGloss": "trium-(三，trēs 的属格) + vir(人/男子)：三人共掌政权中的一员 → 三头执政官；其集体名词 triumvirate 指三头政治",
    "mnemonic": "trium(三，如 triathlon 的 tri) + vir(人)：三个人合伙管一个共和国，每人都是 triumvir；后面接 -ate(-virate) 就是三人委员会本身",
    "examples": [
      {
        "en": "Each triumvir commanded one third of the legions after the treaty.",
        "zh": "条约签订后，每位三头执政官各统领三分之一的军团。"
      }
    ],
    "collocations": [
      "a Roman triumvir",
      "the second triumvir",
      "hold office as triumvir"
    ],
    "synonyms": [
      "one of three joint rulers"
    ],
    "antonyms": [
      "sole ruler",
      "monarch"
    ],
    "cognates": [
      "virile",
      "virility",
      "virago",
      "decemvir"
    ],
    "irregularities": [
      "同形异义：triumvir 的 -vir 是拉丁 vir「人·男子」，与毒根 vīrus、绿根 vireo 异源；本词只讲古罗马三人共政的男子义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'triumvir'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{lbor|en|la|triumvir}}.<ref>{{R:OED Online|pos=n|id=9000652834}}</ref> Compare {{cog|enm|triumvir|t=committee of three magistrates}}.<ref>{{R:MED Online|pos=n|id=MED47159}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/triumvir",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "decemvir",
    "surface": "decemvir",
    "ipa": {
      "uk": "/dɪˈsɛm.və/",
      "us": "/dɪˈsɛm.vəɹ/"
    },
    "pos": "n",
    "rootIds": [
      "vir"
    ],
    "cefr": "C2",
    "frequencyRank": 95000,
    "difficulty": 3,
    "gloss": "十人执政官之一（古罗马）",
    "decomposition": [
      {
        "form": "decem",
        "lemma": "decem（十）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "十·十足"
      },
      {
        "form": "vir",
        "lemma": "vir（男人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "丈夫·勇士"
      }
    ],
    "morphemeGloss": "decem-(十) + vir(人/男子)：十人委员会中的一员 → 十人执政官；其集体名词 decemvirate 指十人政治",
    "mnemonic": "decem(十，December 原是古罗马的十月) + vir(人)：十个人合伙立法 → decemvir 十人执政官；triumvir 是三，decemvir 是十，数词换了委员会就换了",
    "examples": [
      {
        "en": "The decemvir who abused his office became a cautionary figure in Roman history.",
        "zh": "那位滥用职权的十人执政官成了罗马史上以儆效尤的人物。"
      }
    ],
    "collocations": [
      "a Roman decemvir",
      "the office of decemvir",
      "hold office as decemvir"
    ],
    "synonyms": [
      "one of ten joint rulers"
    ],
    "antonyms": [
      "sole ruler",
      "monarch"
    ],
    "cognates": [
      "virile",
      "virility",
      "virago",
      "triumvir"
    ],
    "irregularities": [
      "同形异义：decemvir 的 -vir 是拉丁 vir「人·男子」，与毒根 vīrus、绿根 vireo 异源；本词只讲古罗马十人共政的男子义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'decemvir'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|decemvir}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/decemvir",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "virus",
    "surface": "virus",
    "ipa": {
      "uk": "/ˈvaɪ.ɹəs/",
      "us": "/ˈvaɪ.ɹəs/"
    },
    "pos": "n",
    "rootIds": [
      "vir-venom"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "病毒；（比喻）毒害，毒瘤",
    "decomposition": [
      {
        "form": "virus",
        "lemma": "vīrus（毒液·毒害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "毒液·毒害"
      }
    ],
    "morphemeGloss": "virus 本身就是拉丁 vīrus：原指蛇的毒液与腐败黏液，医学时代借来命名\"看不见的致病毒物\" → 病毒；比喻用法指毒害、毒瘤",
    "mnemonic": "vīrus(毒液)：病毒最早被理解为\"一种活的毒液\"——看不见、会扩散、能致命；看到 vir- 先分毒(vīrus)、男(vir)、绿(viridis) 三岔，本词走毒",
    "examples": [
      {
        "en": "For some strains, a single virus particle is enough to start an infection.",
        "zh": "对某些毒株而言，一个病毒颗粒就足以引发感染。"
      }
    ],
    "collocations": [
      "a respiratory virus",
      "the virus spreads",
      "kill the virus"
    ],
    "synonyms": [
      "pathogen",
      "infectious agent"
    ],
    "cognates": [
      "viral",
      "virulence",
      "virulent",
      "rotavirus"
    ],
    "irregularities": [
      "root-teaching-required：virus 是 vir-venom 根的 B2 教学锚点——拉丁 vīrus「毒液」原指蛇毒与腐败黏液，医学时代借来命名\"看不见的致病毒物\"；学生记住\"病毒 = 活的毒液\"后，viral(病毒性的)、virulence(毒力)、virulent(剧毒的) 都能挂回同一\"毒\"意象，rotavirus 也只是\"形似车轮的病毒\"。",
      "同形异义：virus 的 vir- 属 vīrus 毒义，与 vir(男人) 的 virile、viridis(绿) 的 virid 异源；本词只讲毒义，不与男子气概、青绿义混讲。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'virus'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{PIE word|en|wisós}}\n{{ety|en|:inh|enm:virus<ety:bor<la:vīrus>>|tree=1}}\nFrom {{inh|en|enm|virus}}, from {{der|en|la|vīrus||poison, slime, venom}}, via [[rhotacism]] from {{der|en|itc-pro|*weizos}}, from {{der|en|ine-pro|*wisós||fluidity, slime, poison}}. First use in the computer context by David Gerrold in his 1972 book ''[[w:When HARLIE Was One|When HARLIE Was One]]''.",
      "sourceUrl": "https://en.wiktionary.org/wiki/virus",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "viral",
    "surface": "viral",
    "ipa": {
      "uk": "/ˈvaɪɹəl/",
      "us": "/ˈvaɪɹəl/"
    },
    "pos": "adj",
    "rootIds": [
      "vir-venom"
    ],
    "cefr": "B2",
    "frequencyRank": 2500,
    "difficulty": 1,
    "gloss": "病毒性的；（网络）爆红的",
    "decomposition": [
      {
        "form": "vir",
        "lemma": "vīrus（毒液·病毒）",
        "type": "root",
        "lang": "latin",
        "coreImage": "毒液·毒害"
      },
      {
        "form": "al",
        "lemma": "-ālis（具有…性质的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "vir-(= vīrus 病毒) + -al(具有…性质的)：属于病毒的 → 病毒性的；网络语境\"像病毒一样扩散\" → 爆红的",
    "mnemonic": "vir(毒) + al(…的)：病毒性质的 → viral；a viral video 就是\"毒\"得人人转发的视频——扩散像病毒，效果却是零死亡",
    "examples": [
      {
        "en": "The study measured how viral each headline was after twenty-four hours.",
        "zh": "这项研究测量了各条标题在二十四小时后的爆红程度。"
      }
    ],
    "collocations": [
      "a viral video",
      "a viral infection",
      "go viral"
    ],
    "synonyms": [
      "infectious",
      "contagious"
    ],
    "antonyms": [
      "noninfectious"
    ],
    "cognates": [
      "virus",
      "virulence",
      "virulent",
      "rotavirus"
    ],
    "irregularities": [
      "root-teaching-required：viral 是 vir-venom 根的 B2 教学锚点——virus 的形容词形式，-al 把\"毒物\"变成\"病毒性的\"；网络义\"went viral\"把病毒式扩散直接可视化，学生记住这个日常用法后，virulence、virulent 的\"毒力/剧毒\"都能回挂到 vīrus「毒液」。",
      "同形异义：viral 的 vir- 是 vīrus 毒义，与 virile(有男子气概的)、virid(青绿的) 异源；本词只收毒义与\"爆红\"义，不接男子气概、颜色义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'viral'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|virus|-al<id:adjectival>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/viral",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "virulence",
    "surface": "virulence",
    "ipa": {
      "uk": "/ˈvɪɹjələns/",
      "us": "/ˈvɪɹələns/"
    },
    "pos": "n",
    "rootIds": [
      "vir-venom"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "毒力，毒性；（言辞）恶毒",
    "decomposition": [
      {
        "form": "vir",
        "lemma": "vīrus（毒液·毒害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "毒液·毒害"
      },
      {
        "form": "ulence",
        "lemma": "-ulentia（充满…的状态）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满…的状态"
      }
    ],
    "morphemeGloss": "vir-(毒) + -ulence(充满…的状态)：毒的强度、充满毒性的程度 → 毒力、毒性；转喻到言辞上指恶毒",
    "mnemonic": "vir(毒) + ulence(充满)：一管毒液的烈度读数就是 virulence 毒力；形容言辞则是\"字字带毒\"的浓度",
    "examples": [
      {
        "en": "The prosecutor noted the virulence of the attacks, not just their number.",
        "zh": "检察官指出的是攻击的恶毒程度，而不只是攻击的次数。"
      }
    ],
    "collocations": [
      "strain virulence",
      "the virulence of the disease",
      "rhetorical virulence"
    ],
    "synonyms": [
      "toxicity",
      "deadliness",
      "malignancy"
    ],
    "antonyms": [
      "harmlessness",
      "mildness"
    ],
    "cognates": [
      "virus",
      "viral",
      "virulent",
      "rotavirus"
    ],
    "irregularities": [
      "同形异义：virulence 的 vir- 是 vīrus 毒义，与 vir「男人」的 virility、vireo「绿」的 virescent 拼写相近而异源；本词只讲毒义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'virulence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|frm|virulence}}, from {{uder|en|la-lat|virulentia}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/virulence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "virulent",
    "surface": "virulent",
    "ipa": {
      "uk": "/ˈvɪɹ(j)ʊl(ə)nt/",
      "us": "/ˈvɪɹ(j)ələnt/"
    },
    "pos": "adj",
    "rootIds": [
      "vir-venom"
    ],
    "cefr": "C1",
    "frequencyRank": 27000,
    "difficulty": 2,
    "gloss": "剧毒的，致命的；（言辞）恶毒的",
    "decomposition": [
      {
        "form": "vir",
        "lemma": "vīrus（毒液·毒害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "毒液·毒害"
      },
      {
        "form": "ulent",
        "lemma": "-ulentus（充满…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满…的"
      }
    ],
    "morphemeGloss": "vir-(毒) + -ulent(充满…的)：充满毒性的 → 剧毒的、致命的；转喻到言辞上指恶毒尖刻",
    "mnemonic": "vir(毒) + ulent(满)：毒满格 → virulent 剧毒的；同族 fraudulent(欺诈的)、truculent(好斗的) 共用 -ulent，都是\"满得溢出来\"的贬义",
    "examples": [
      {
        "en": "The editorial drew a virulent response from the minister's allies.",
        "zh": "这篇社论招来部长盟友恶毒的回击。"
      }
    ],
    "collocations": [
      "a virulent attack",
      "a virulent strain",
      "virulent criticism"
    ],
    "synonyms": [
      "poisonous",
      "deadly",
      "malignant"
    ],
    "antonyms": [
      "harmless",
      "benign"
    ],
    "cognates": [
      "virus",
      "viral",
      "virulence",
      "rotavirus"
    ],
    "irregularities": [
      "同形异义：virulent 的 vir- 是 vīrus 毒义，与 vir「男人」的 virile、vireo「绿」的 viridescent 异源；本词只讲毒义与言辞恶毒义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'virulent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{PIE word|en|wisós}}\nFrom {{inh|en|enm|virulent|t=leaking or seeping pus, purulent; (''of putrefaction'') extremely severe (''sense uncertain'')}}{{nb...|verelent, virulente|otherforms=1}},<ref>{{R:MED Online|entry=vīrulent|pos=adj|id=MED51255}}</ref> borrowed from {{der|en|la|vīrulentus|t=poisonous}}, from {{m|la|vīrus|t=poison; venom; slime, slimy liquid; stinking smell; nasty taste}}<ref name=\"OED\">{{R:OED Online|pos=adj|id=223857|date=1917|nodot=1}}; {{R:Lexico|pos=adj}}</ref> (ultimately from {{der|en|ine-pro|*wisós|t=poison; slime; fluidity}}) + {{m|la|-ulentus|pos={{glossary|suffix}} meaning ‘abounding in, full of’, forming {{glossary|adjective}}s}}.\n\nSense 4 (“of a pathogen: replicating within its host cell, then immediately causing it to undergo lysis”) is derived from {{der|en|fr|virulent}}, which was first used in this sense by the French biologist {{w|François Jacob}} (1920–2013) and his co-authors in a 1953 article.<ref name=\"OED\"/><ref>{{cite-journal|author=F[rançois] Jacob|authorlink=François Jacob|author2=A[ndré Michel] Lwoff|authorlink2=André Michel Lwoff|author3=A. Siminovich|author4=É[lie] Wollman|authorlink4=Élie Wollman|title=Définition de Quelques Termes Relatifs a la Lysogénie|trans-title=Definition of Some Terms Relating to Lysogeny|journal=[[w:Pasteur Institute|Annales de l’Institut Pasteur]]|location=Paris|publisher=[[w:Masson (publisher)|Masson et Cie]],{{nb...|éditeurs, Libraris de l’Académie de Médecine, 120, Boulevard Saint-Germain}}|month=January|year=1953|volume=84|issue=1|page=223|pageurl=https://gallica.bnf.fr/ark:/12148/bpt6k62023181|oclc=682016793|passage=''Phage '''virulent'''.'' – Phage incapable de donner des systèmes lysogénes.}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/virulent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "rotavirus",
    "surface": "rotavirus",
    "ipa": {
      "uk": "/ˈɹəʊtəˌvaɪɹəs/",
      "us": "/ˈɹəʊtəˌvaɪɹəs/"
    },
    "pos": "n",
    "rootIds": [
      "vir-venom"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 2,
    "gloss": "轮状病毒（形似车轮、主要引起婴幼儿腹泻的病毒）",
    "decomposition": [
      {
        "form": "rota",
        "lemma": "rota（车轮）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "车轮·轮辐"
      },
      {
        "form": "virus",
        "lemma": "vīrus（毒液·毒害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "毒液·毒害"
      }
    ],
    "morphemeGloss": "rota-(车轮) + virus(病毒)：在电镜下形似车轮的病毒 → 轮状病毒；是婴幼儿病毒性腹泻的常见病原",
    "mnemonic": "rota(车轮) + virus(病毒)：显微镜下病毒像一辆带辐条的小车轮 → rotavirus 轮状病毒；婴儿腹泻的化验单上常出现这个轮子",
    "examples": [
      {
        "en": "The pediatric ward confirmed that rotavirus caused the infant’s diarrhea outbreak.",
        "zh": "儿科病房确认是轮状病毒引发了这次婴幼儿腹泻暴发。"
      }
    ],
    "collocations": [
      "a rotavirus infection",
      "rotavirus vaccine",
      "an outbreak of rotavirus"
    ],
    "synonyms": [
      "wheel-shaped virus",
      "a common cause of infant diarrhea"
    ],
    "cognates": [
      "virus",
      "viral",
      "virulence",
      "virulent"
    ],
    "irregularities": [
      "同形异义：rotavirus 的 virus 属 vīrus 毒义，与 vir(男人)、vireo(绿) 的同形 vir- 异源；rota- 的“车轮”指病毒颗粒外形，不改变病毒根义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rotavirus'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|la:rota|virus|tree=1}}\nFrom {{bor|en|la|rota|t=wheel}} + {{m|en|virus}}. The name was first proposed in July 1974 in an article in ''{{w|The Lancet}}''.<ref>{{cite-journal|date=1974-07-13|author={{w|Thomas Henry Flewett|Flewett, T. H.}}, Bryden, A. S., Davies, H., Woode, G. N., Bridger, J. C., Derrick, J. M.|title=Relation between viruses from acute gastroenteritis of children and newborn calves|journal={{w|The Lancet}}|volume=304|issue=7872|doi=10.1016/S0140-6736(74)91631-6|page=63|passage=We propose therefore that these reovirus-like or orbivirus-like enteritis viruses of calves and children are in a group separate from both orbiviruses and reoviruses, and we suggest that the term “rotavirus” (from the Latin rota, a wheel) should be used for them.}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/rotavirus",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "virid",
    "surface": "virid",
    "ipa": {
      "uk": "/ˈvɪɹɪd/",
      "us": "/ˈvɪɹɪd/"
    },
    "pos": "adj",
    "rootIds": [
      "vir-green"
    ],
    "cefr": "C2",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "青绿的，草木般翠绿的（文）",
    "decomposition": [
      {
        "form": "vir",
        "lemma": "vireo（拉丁 viridis「绿色」由此派生）",
        "type": "root",
        "lang": "latin",
        "coreImage": "青绿·草色"
      },
      {
        "form": "id",
        "lemma": "-is（形容词后缀）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的（形容词后缀）"
      }
    ],
    "morphemeGloss": "vir-(vireo 返青·绿色的词干) + -id(…的)：草木返青般的绿 → 青绿的；-id 与 humid、rapid 的 -id 同类",
    "mnemonic": "vireo(返青的绿) + id(…的，像 humid、rapid 的 -id)：一身草木绿 → virid 青绿的；vireo 还是北美一种爱叫的小绿鸟，名字就来自这身羽毛",
    "examples": [
      {
        "en": "The hillside was virid with new grass by early May.",
        "zh": "到五月初，山坡上新草一片青绿。"
      }
    ],
    "collocations": [
      "a virid hillside",
      "virid foliage",
      "virid spring grass"
    ],
    "synonyms": [
      "green",
      "verdant",
      "lush"
    ],
    "antonyms": [
      "withered",
      "parched"
    ],
    "cognates": [
      "viridescent",
      "virescent",
      "verdure",
      "verdant"
    ],
    "irregularities": [
      "同形异义：virid 的 vir- 是 vireo「青绿·草色」，与 vir「男人」的 virile、vīrus「毒」的 viral 异源；本词只讲绿义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'virid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n[[File:Ahaetulla prasina, Oriental whipsnake - Kaeng Krachan National Park (15895767306).jpg|thumb|The {{vern|Asian vine snake}} or {{vern|Oriental whip snake}} ({{taxlink|Ahaetulla prasina|species}}) is often of a virid [[shade#Noun|shade]].]]\n\n{{root|en|ine-pro|*weys-}}\nFrom {{inh|en|enm|viride|t=verdigris|pos=adjective, noun}}{{nb...|virides, viridez, viridis|otherforms=1}},<ref>{{R:MED Online|entry=viride|pos=n.'' and ''adj|id=MED51244}}</ref> from {{der|en|la|viridis|t=green; (''figuratively'') fresh; lively; young, youthful}},<ref>{{R:OED Online|pos=adj|id=223777|date=September 2022}}</ref><ref>{{R:Dictionary.com|pos=adj|source=Random House}}</ref> from {{m|la|vireō|t=to be green or verdant; to sprout new green growth; to flourish; to be lively or vigorous}}, ultimately from {{der|en|ine-pro|*weys-|t=to procreate; to produce; to increase; to raise}}. {{doublet|en|vert}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈvɪɹɪd/|a=RP,GA}}\n* {{audio|en|LL-Q1860 (eng)-Vealhurl-virid.wav|a=Southern England}}\n* {{rhymes|en|ɪɹɪd|s=2}}\n* {{hyphenation|en|vir|id}}\n\n====Adjective====\n{{en-adj}}\n\n# {{lb|en|literary|poetic}} [[green#Adjective|Green]], [[verdant]].\n#: {{syn|en|Thesaurus:greenish|Thesaurus:verdant}}\n#* {{RQ:Tasso Fairfax Godfrey of Bulloigne|book=12|stanza=94|page=231|passage=Her tombe vvas not of '''viride''' Spartane greet, / Nor yet by cunning hand of Scopas vvrought, / But built of poliſht ſtone, and thereon laid / The liuely ſhape and purtrait of the maid.}}\n#* {{quote-book|en|author=[[w:James Macpherson|[James Macpherson]]]|title=The Highlander:{{nb...|A Poem: In Six Cantos.}}|location=Edinburgh|publisher={{...|Printed by}} [[w:Walter Ruddiman|Wal[ter] Ruddiman jun. and Company]]|year=1758|section=canto IV|page=52|pageurl=https://books.google.com/books?id=9sU2InvNCKsC&pg=RA5-PA52|oclc=186519313|passage=The palace here, and there a '''virid''' mound, / Confine a flow'ry ſpot of graſſy ground.}}\n#* {{quote-book|en|author=[[w:James Cabell|James Branch Cabell]]|chapter=The Story of the Satraps|title=Chivalry: Dizain des Reines|edition=revised|location=New York, N.Y.|publisher=[[w:Robert M. McBride|Robert M[edill] McBride & Company]]|month=October|year=1921|page=170|pageurl=https://archive.org/details/chivalrydizainde00cabe/page/170/mode/1up|oclc=|passage='''Virid''' fields would heave brownly under their ploughs; they would find that with practice it was almost as easy to chuckle as it was to cringe.}}\n#* {{quote-book|en|author=w:Angela Carter|chapter=2|title=w:The Passion of New Eve|location=London|publisher=w:Virago Press|year=1977|year_published=1992|page=13|pageurl=https://archive.org/details/passionofneweve00cart/page/13/mode/1up|isbn=978-0-86068-341-4|passage=His protuberant eyeballs were veined with red like certain kinds of rare marble. He urged me to meditate upon the '''virid''' line of the whirling universe.}}\n#* {{quote-book|en|author=Paul U[lrich] Unschuld|chapter=[Appendix: Primary Texts in Translation] Chu-ping yüan hou lun|title=Medicine in China: A History of Ideas|series=Comparative Studies of Health Systems and Medical Care|location=Berkeley; Los Angeles, Calif.; London|publisher=w:University of California Press|year=1985|section=section 3.1 (Symptomatology of [the Illness] “Hit-by-Wind”)|page=297|pageurl=https://archive.org/details/medicineinchinah0000unsc/page/297/mode/1up|isbn=978-0-520-05023-5|passage=When the liver has been struck by wind, the victim desires only to squat down and is unable even to lower his head. If the skin around the eyes and on the forehead has taken on a slightly '''virid''' hue, the lips have turned '''virid''', and the face yellow, treatment is still possible. {{...}} If, however, the color is a deeply '''virid''' or even black and if the face is sometimes yellow and sometimes white, the liver has already suffered irreparable harm.}}\n\n=====Derived terms=====\n{{col|en|viridness}}\n\n=====Related terms=====\n{{col3|en\n|vireo\n|viridarium<ll:historical>\n|[[viridary]] {{qualifier|obsolete|rare}}\n|[[virideous]] {{qualifier|obsolete|rare}}\n|viridescence\n|viridescent\n|viridia\n|viridian\n|viridin\n|viridine\n|viridite\n|viridity\n}}\n\n=====Translations=====\n{{trans-see|green, verdant|green|verdant}}\n\n====Noun====\n{{en-noun|-}}\n\n# {{lb|en|literary|poetic|rare}} A [[green#Adjective|green]] [[colour#Noun|colour]].\n#* {{quote-book|en|author=w:Doris Mary Stenton|chapter=Annotations|title=English Society in the Early Middle Ages ‹1066–1307›|edition=2nd|location=Harmondsworth, Middlesex [London]|publisher=w:Penguin Books|year=1951|year_published=1959|section=footnote 29|page=276|pageurl=https://archive.org/details/dli.ernet.509501/page/276/mode/1up|oclc=1072427745|passage=In January 1208 the king ordered for a chaplain a robe of '''virid''' or burnet with a hood of coney skin 'like our other chaplains', {{...}}}}\n#* {{quote-book|en|author=w:Joseph Needham|editor=Ho Ping-Yu|title=w:Science and Civilisation in China|location=Cambridge, Cambridgeshire|publisher=w:Cambridge University Press|year=1980|volume=5|isbn=978-0-521-08573-1|passage=As to the regulation of the fire, if it is too hot the colour of the flowers will be yellow; if it is too cold the colour of the flowers will be '''virid''' or purple{{nb...}}.}}\n#* {{quote-book|en|author=Paul U[lrich] Unschuld|chapter=Diagnosis|title=Learn to Read Chinese: An Introduction to the Language and Concepts of Current Zhongyi Literature|volume=1 (Texts, Transcription, Vocabulary, Translations)|location=Brookline, Mass.|publisher=Paradigm Publications|year=1994|page=249|pageurl=https://books.google.com/books?id=-3KRS3hOFVEC&pg=PA249|isbn=978-0-912111-46-9|passage=To inspect (a patient's) color includes (an examination) of the skin of (his/her) face and of the entire body. (Among the colors) the five types of '''virid''', red, yellow, white, and black are distinguished; {{...}}}}\n#* {{quote-book|en|author=w:Coleman Barks|chapter=The VOICE inside WATER|title=Hummingbird Sleep: Poems, 2009-2011|location=Athens, Ga.|publisher=w:University of Georgia Press|year=2013|section=footnote 5|page=82|pageurl=https://books.google.com/books?id=UfGfAAAAQBAJ&pg=PA82|isbn=978-0-8203-4504-8|passage=I am drawn to the eccentric color words, which need, and often defy, definition. {{...}} '''virid''', a dangerously alive green; {{...}}}}\n\n=====Translations=====\n{{trans-see|green colour|green}}\n\n=====See also=====\n* [[Appendix:Colors]]",
      "sourceUrl": "https://en.wiktionary.org/wiki/virid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "viridescent",
    "surface": "viridescent",
    "ipa": {
      "uk": "/ˌvɪɹəˈdɛs(ə)nt/",
      "us": "/ˌvɪɹəˈdɛs(ə)nt/"
    },
    "pos": "adj",
    "rootIds": [
      "vir-green"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "渐呈绿色的，带绿晕的",
    "decomposition": [
      {
        "form": "virid",
        "lemma": "vireo（拉丁 viridis「绿色」由此派生）",
        "type": "root",
        "lang": "latin",
        "coreImage": "青绿·草色"
      },
      {
        "form": "escent",
        "lemma": "-escere（渐渐…）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "渐趋…的"
      }
    ],
    "morphemeGloss": "virid(绿) + -escent(渐渐…的)：渐渐转绿的 → 渐呈绿色的、带绿晕的",
    "mnemonic": "escent 是\"渐变\"后缀，luminescent(发微光的)、adolescent(渐成年的) 都用它：virid(绿) + escent → 渐渐泛绿，还没绿透",
    "examples": [
      {
        "en": "The leaves were viridescent, not yet the deep green of midsummer.",
        "zh": "叶子只是泛着绿意，还没到盛夏那种深绿。"
      }
    ],
    "collocations": [
      "a viridescent sheen",
      "viridescent light",
      "a viridescent tint"
    ],
    "synonyms": [
      "greenish",
      "turning green"
    ],
    "antonyms": [
      "browning",
      "withered"
    ],
    "cognates": [
      "virid",
      "virescent",
      "verdure",
      "verdant"
    ],
    "irregularities": [
      "同形异义：viridescent 的 virid- 是 vireo「青绿·草色」，与 vir「男人」、vīrus「毒」的同形 vir- 异源；本词只讲绿义，-escent 表\"渐趋\"。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'viridescent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n''C'' 1850 from {{uder|en|la-lat|viridescens}}, present participle of {{m|la|viridesco|viridescere}}; see [[virescent]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/viridescent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "virescent",
    "surface": "virescent",
    "ipa": {
      "uk": "/vɪˈɹɛs.ənt/",
      "us": "/vɪˈɹɛs.ənt/"
    },
    "pos": "adj",
    "rootIds": [
      "vir-green"
    ],
    "cefr": "C2",
    "frequencyRank": 85000,
    "difficulty": 3,
    "gloss": "正在变绿的，初现新绿的（呈现由枯转绿过程的状态）",
    "decomposition": [
      {
        "form": "vir",
        "lemma": "vireo（拉丁 virēre「是绿的」；virescere「变绿」由此派生）",
        "type": "root",
        "lang": "latin",
        "coreImage": "青绿·草色"
      },
      {
        "form": "escent",
        "lemma": "-escere（渐渐…）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "渐趋…的"
      }
    ],
    "morphemeGloss": "vir-(绿·返青) + -escent(渐渐…的)：正在由枯转绿的 → 正在变绿的、初现新绿的",
    "mnemonic": "viresc(变绿) + escent(渐…)：枯枝上先冒出一点针尖大的绿芽，再慢慢连成一片 → virescent 正在变绿的；它比 viridescent 更强调\"从无到有\"的返青起点",
    "examples": [
      {
        "en": "The drought-scorched reeds were virescent again after the first rain.",
        "zh": "第一场雨后，旱得发黄的芦苇又开始返青。"
      }
    ],
    "collocations": [
      "virescent shoots",
      "a virescent hillside",
      "virescent foliage"
    ],
    "synonyms": [
      "turning green",
      "becoming green",
      "greenish"
    ],
    "antonyms": [
      "browning",
      "withered"
    ],
    "cognates": [
      "virid",
      "viridescent",
      "verdure",
      "verdant"
    ],
    "irregularities": [
      "fallback 台账词：virescent 由 Claude 依 originForm vireo 补入（M4 wave-2 FALLBACK_ROOTS 登记，共享池青绿义机械层不可达），词源路径 vireo → virēre → virescere → virescent 待证据层引文核验。",
      "同形异义：virescent 的 vir- 是 vireo 青绿义，与 vir(男人)、vīrus(毒) 的同形 vir- 异源；本词只讲返青过程。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'virescent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nCirca 1825, from {{der|en|la|virescens}}, present participle of {{m|la|viresco|virescere|to become green}}, from {{m|la|vireo|virēre|to be green}}.  {{surf|en|la:virēre|alt1=vir(ere)|-escent}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/virescent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "verdure",
    "surface": "verdure",
    "ipa": {
      "uk": "/ˈvɜːd͡ʒə/",
      "us": "/ˈvɝd͡ʒɚ/"
    },
    "pos": "n",
    "rootIds": [
      "vir-green"
    ],
    "cefr": "C1",
    "frequencyRank": 75000,
    "difficulty": 3,
    "gloss": "青葱草木，蓊郁绿意（文学性不可数名词，指繁茂的绿色植被）",
    "decomposition": [
      {
        "form": "verd",
        "lemma": "vireo（vireo → 拉丁 viridis → 古法语 verdoier → verd-）",
        "type": "root",
        "lang": "french",
        "coreImage": "青绿·草色"
      },
      {
        "form": "ure",
        "lemma": "-ure（状态·事物名词）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "状态·事物名词"
      }
    ],
    "morphemeGloss": "verd-(青绿) + -ure(状态·事物名词)：繁茂的绿色植被及其蓊郁状态 → 青葱草木、蓊郁绿意",
    "mnemonic": "verd(绿) + ure(状态名词)：雨后的山坡像铺了一层会呼吸的绿绒毯 → verdure 蓊郁绿意；它不是单片叶子，而是整片\"绿的状态\"",
    "examples": [
      {
        "en": "After the spring rains, the valley was a wall of verdure.",
        "zh": "春雨过后，山谷成了一道蓊郁的绿墙。"
      }
    ],
    "collocations": [
      "a wall of verdure",
      "the lush verdure of the valley",
      "summer verdure"
    ],
    "synonyms": [
      "lush vegetation",
      "greenery",
      "foliage"
    ],
    "cognates": [
      "virid",
      "viridescent",
      "virescent",
      "verdant"
    ],
    "irregularities": [
      "fallback 台账词：verdure 由 Claude 依 originForm vireo 补入（M4 wave-2 FALLBACK_ROOTS 登记，共享池青绿义机械层不可达），词源路径 vireo → viridis → 古法语 verd- → verdure 待证据层引文核验。",
      "同形异义：verdure 的 verd- 是 vireo 青绿义，与 vir(男人)、vīrus(毒) 的同形 vir- 异源；本词只讲绿色植被。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'verdure'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{inh+|en|enm|verdure}}, from {{der|en|frm|verdure}}, from {{der|en|fro|verdure}}, from {{der|en|la-lat|*viridūra}}, from {{af|la|viridis|t1=green|-ūra|pos2=abstract noun-forming suffix|nocat=1}}. {{root|en|ine-pro|*(s)ker-|id=turn|*weys-}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/verdure",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "verdant",
    "surface": "verdant",
    "ipa": {
      "uk": "/ˈvɜɹ.dənt/",
      "us": "/ˈvɜɹ.dənt/"
    },
    "pos": "adj",
    "rootIds": [
      "vir-green"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "青翠的，嫩绿的；（文）不谙世故的",
    "decomposition": [
      {
        "form": "verd",
        "lemma": "vireo（vireo → 拉丁 viridis → 古法语 verdoier → verd-）",
        "type": "root",
        "lang": "french",
        "coreImage": "青绿·草色"
      },
      {
        "form": "ant",
        "lemma": "-antem（现在分词后缀）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "处于…状态的"
      }
    ],
    "morphemeGloss": "verd-(青绿；古法语 verdoier ← 拉丁 viridis ← vireo) + -ant(处于…状态的)：正处于青绿之中的 → 青翠的、嫩绿的；文语里引申\"未经世故的\"",
    "mnemonic": "verd(绿) + ant(正处在)：草木正处在返青的那一刻 → verdant 青翠的；它是 virid 的法语旁支，\"同一个绿，两条路\"",
    "examples": [
      {
        "en": "By June the terraced fields had turned verdant and the valley filled with frogsong.",
        "zh": "到了六月，梯田一片青翠，山谷里蛙声四起。"
      }
    ],
    "collocations": [
      "a verdant valley",
      "verdant hillsides",
      "a verdant landscape"
    ],
    "synonyms": [
      "lush",
      "green",
      "virid"
    ],
    "antonyms": [
      "arid",
      "barren",
      "parched"
    ],
    "cognates": [
      "virid",
      "viridescent",
      "virescent",
      "verdure"
    ],
    "irregularities": [
      "fallback 台账词：verdant 由 Claude 依 originForm 补入（M4 wave-2 FALLBACK_ROOTS 登记，共享池青绿义机械层不可达），词源路径 vireo → viridis → 古法语 verdoier → verdant 待证据层 Wiktionary 引文核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'verdant'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|frm|verdoyant}}, from {{uder|en|fro|-}} verb {{m|fro|verdoiier}}, {{m|fro|verdoier}}, from {{m|fro|vert||green}}, from {{uder|en|la-vul|-}} *{{m|la||virdis}}, from {{uder|en|la|viridis}}.\n{{root|en|ine-pro|*(s)ker-|id=turn|*weys-}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/verdant",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "blastocyst",
    "surface": "blastocyst",
    "ipa": {
      "uk": "/ˈblæstəsɪst/",
      "us": "/ˈblæstəsɪst/"
    },
    "pos": "n",
    "rootIds": [
      "blast"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 2,
    "gloss": "胚泡（早期胚胎的囊状阶段）",
    "decomposition": [
      {
        "form": "blasto",
        "lemma": "βλαστός（胚芽·萌发）",
        "type": "root",
        "lang": "greek",
        "coreImage": "胚芽·萌发"
      },
      {
        "form": "cyst",
        "lemma": "κύστις（囊）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "囊·膀胱"
      }
    ],
    "morphemeGloss": "blasto-(胚芽) + -cyst(囊)：包裹着胚芽的囊 → 胚泡（受精约五天、已分化出内细胞团的囊状胚胎阶段）",
    "mnemonic": "blasto(胚芽) + cyst(囊)：一团刚萌发的细胞被一层囊包住 → blastocyst 胚泡；试管婴儿（IVF）评估的就是这个阶段",
    "examples": [
      {
        "en": "The embryologist selected the healthiest blastocyst for transfer.",
        "zh": "胚胎学家挑选了最有活力的胚泡进行移植。"
      }
    ],
    "collocations": [
      "a viable blastocyst",
      "a day-five blastocyst",
      "blastocyst transfer"
    ],
    "synonyms": [
      "early-stage embryo",
      "day-five embryo"
    ],
    "cognates": [
      "blastoma",
      "blastula",
      "blastoderm",
      "fibroblast"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blastocyst'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|blasto-|cyst|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/blastocyst",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "blastoma",
    "surface": "blastoma",
    "ipa": {
      "uk": "/blæstˈoʊmə/",
      "us": "/blæstˈoʊmə/"
    },
    "pos": "n",
    "rootIds": [
      "blast"
    ],
    "cefr": "C1",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "母细胞瘤（起自未分化胚芽细胞的肿瘤）",
    "decomposition": [
      {
        "form": "blast",
        "lemma": "βλαστός（胚芽·萌发）",
        "type": "root",
        "lang": "greek",
        "coreImage": "胚芽·萌发"
      },
      {
        "form": "oma",
        "lemma": "-ōma（结果·肿块）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "结果·肿块"
      }
    ],
    "morphemeGloss": "blast-(胚芽·未分化细胞) + -oma(结果·肿块)：由未成熟的胚芽细胞长成的肿块 → 母细胞瘤",
    "mnemonic": "blast(本该长成身体的芽) + oma(瘤块)：芽失控长成一团 → blastoma 母细胞瘤；retinoblastoma(视网膜母细胞瘤) 是儿童最常见的眼癌",
    "examples": [
      {
        "en": "Retinoblastoma, a blastoma arising in the retina, is the most common eye cancer in children.",
        "zh": "视网膜母细胞瘤是一种起自视网膜的母细胞瘤，是儿童最常见的眼癌。"
      }
    ],
    "collocations": [
      "a malignant blastoma",
      "blastoma cells",
      "childhood blastoma"
    ],
    "synonyms": [
      "embryonal tumor",
      "primitive-cell tumor"
    ],
    "cognates": [
      "blastocyst",
      "blastula",
      "blastoderm",
      "fibroblast"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blastoma'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|blast|oma}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/blastoma",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "blastula",
    "surface": "blastula",
    "ipa": {
      "uk": "/ˈblæst͡ʃələ/",
      "us": "/ˈblæst͡ʃələ/"
    },
    "pos": "n",
    "rootIds": [
      "blast"
    ],
    "cefr": "C1",
    "frequencyRank": 50000,
    "difficulty": 2,
    "gloss": "囊胚（早期胚胎的中空球状阶段）",
    "decomposition": [
      {
        "form": "blast",
        "lemma": "βλαστός（胚芽·萌发）",
        "type": "root",
        "lang": "greek",
        "coreImage": "胚芽·萌发"
      },
      {
        "form": "ula",
        "lemma": "-ula（小…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "小…的"
      }
    ],
    "morphemeGloss": "blast-(胚芽) + -ula(小…的)：小小的中空胚球 → 囊胚（受精约四天、尚未着床的中空球状胚胎阶段）",
    "mnemonic": "blast(芽) + ula(小)：一粒小\"芽\"被吹成中空的球 → blastula 囊胚；囊胚再长出内细胞团就成了胚泡 blastocyst，两词是发育的前后两站",
    "examples": [
      {
        "en": "The embryo had reached the blastula stage by the fourth day.",
        "zh": "到第四天，胚胎已发育到囊胚阶段。"
      }
    ],
    "collocations": [
      "the blastula stage",
      "a hollow blastula",
      "the early blastula"
    ],
    "synonyms": [
      "blastosphere",
      "hollow ball of cells"
    ],
    "cognates": [
      "blastocyst",
      "blastoma",
      "blastoderm",
      "fibroblast"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blastula'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la-new:blastula|tree=1}}\nFrom {{bor|en|la-new|blastula}}, diminutive of {{der|en|grc|βλαστός||a germ, bud, sprout, shoot}}, from {{m|grc|βλαστάνω||to bud, sprout, grow, properly of plants, but also of animals}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/blastula",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "blastoderm",
    "surface": "blastoderm",
    "ipa": {
      "uk": "/ˈblæstəˌdɚm/",
      "us": "/ˈblæstəˌdɚm/"
    },
    "pos": "n",
    "rootIds": [
      "blast"
    ],
    "cefr": "C1",
    "frequencyRank": 75000,
    "difficulty": 3,
    "gloss": "胚盘，胚层（早期胚胎中那层构成体壁的细胞层；字面“胚芽+皮”）",
    "decomposition": [
      {
        "form": "blasto",
        "lemma": "βλαστός（胚芽·萌发）",
        "type": "root",
        "lang": "greek",
        "coreImage": "胚芽·萌发"
      },
      {
        "form": "derm",
        "lemma": "δέρμα（皮）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "皮·外皮"
      }
    ],
    "morphemeGloss": "blasto-(胚芽) + -derm(皮)：像一层皮一样构成早期胚胎体壁的细胞层 → 胚盘、胚层",
    "mnemonic": "blasto(胚芽) + derm(皮)：受精卵先长成一张薄薄的“细胞皮”，铺在囊胚内壁 → blastoderm 胚盘；看显微照片时，把它想成胚胎的第一件贴身外衣",
    "examples": [
      {
        "en": "The embryologist examined the blastoderm under the microscope for the first cell divisions.",
        "zh": "胚胎学家在显微镜下观察胚盘，查看最初的细胞分裂。"
      }
    ],
    "collocations": [
      "the blastoderm layer",
      "an early blastoderm",
      "cells of the blastoderm"
    ],
    "synonyms": [
      "embryonic cell layer",
      "germ layer"
    ],
    "cognates": [
      "blastocyst",
      "blastoma",
      "blastula",
      "fibroblast"
    ],
    "irregularities": [
      "同形异义：blastoderm 的 blasto- 是 βλαστός 胚芽义，与 -oma 肿瘤义、-blast 生成细胞义同根不同后缀；derm- 的“皮”指早期胚胎的细胞层外被，不是成人皮肤。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blastoderm'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|blasto|t1=germ|derm|t2=skin}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/blastoderm",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "fibroblast",
    "surface": "fibroblast",
    "ipa": {
      "uk": "/ˈfaɪ.brəˌblɑːst/",
      "us": "/ˈfaɪ.brəˌblæst/"
    },
    "pos": "n",
    "rootIds": [
      "blast"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 2,
    "gloss": "成纤维细胞（合成纤维的结缔组织细胞）",
    "decomposition": [
      {
        "form": "fibro",
        "lemma": "fibra（纤维）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "纤维"
      },
      {
        "form": "blast",
        "lemma": "βλαστός（胚芽·萌发）",
        "type": "root",
        "lang": "greek",
        "coreImage": "胚芽·萌发"
      }
    ],
    "morphemeGloss": "fibro-(纤维) + blast(萌发·生成)：生成纤维的\"芽\"细胞 → 成纤维细胞",
    "mnemonic": "fibro(纤维) + blast(芽)：结缔组织里\"萌发\"出胶原纤维的细胞 → fibroblast 成纤维细胞；-blast 家族换前缀即换产物，osteoblast 是成骨细胞",
    "examples": [
      {
        "en": "Sun-damaged skin shows altered fibroblast behavior long before wrinkles become visible.",
        "zh": "在皱纹显现之前很久，日晒损伤的皮肤就已表现出成纤维细胞的异常。"
      }
    ],
    "collocations": [
      "skin fibroblast",
      "a fibroblast cell",
      "fibroblast growth factor"
    ],
    "synonyms": [
      "a collagen-producing cell",
      "connective-tissue cell"
    ],
    "cognates": [
      "blastocyst",
      "blastoma",
      "blastula",
      "blastoderm"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fibroblast'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|fibro|blast}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/fibroblast",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-android",
    "type": "meaning-mcq",
    "wordIds": [
      "android"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "android",
    "options": [
      "男科学，男性学（研究男性生殖健康与男性疾病的医学学科）",
      "恐男症，对男性的恐惧",
      "机器人；（商标）安卓系统",
      "雄激素"
    ],
    "optionWordIds": [
      "andrology",
      "androphobia",
      "android",
      "androgen"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-android",
    "type": "spell",
    "wordIds": [
      "android"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "机器人；（商标）安卓系统",
    "rootHint": "andr = 雄性·男子",
    "accepted": [
      "android"
    ]
  },
  {
    "id": "cloze-andr-android",
    "type": "cloze",
    "wordIds": [
      "android"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "With a dead battery and no charger, the robot in the lobby was just an expensive _____ for a receptionist.",
    "requiredPos": "n",
    "correctWordId": "android",
    "options": [
      "phonetic",
      "android",
      "benevolent",
      "disrupt"
    ]
  },
  {
    "id": "mcq-androgen",
    "type": "meaning-mcq",
    "wordIds": [
      "androgen"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "androgen",
    "options": [
      "雄激素",
      "恐男症，对男性的恐惧",
      "男科学，男性学（研究男性生殖健康与男性疾病的医学学科）",
      "厌男，对男性的憎恶"
    ],
    "optionWordIds": [
      "androgen",
      "androphobia",
      "andrology",
      "misandry"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-androgen",
    "type": "spell",
    "wordIds": [
      "androgen"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "雄激素",
    "rootHint": "andr = 雄性·男子",
    "accepted": [
      "androgen"
    ]
  },
  {
    "id": "cloze-andr-androgen",
    "type": "cloze",
    "wordIds": [
      "androgen"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The endocrinologist checked whether low _____ levels, not diet, explained the sudden loss of muscle.",
    "requiredPos": "n",
    "correctWordId": "androgen",
    "options": [
      "androgen",
      "expend",
      "manic",
      "manufacture"
    ]
  },
  {
    "id": "mcq-androphobia",
    "type": "meaning-mcq",
    "wordIds": [
      "androphobia"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "androphobia",
    "options": [
      "男科学，男性学（研究男性生殖健康与男性疾病的医学学科）",
      "恐男症，对男性的恐惧",
      "机器人；（商标）安卓系统",
      "厌男，对男性的憎恶"
    ],
    "optionWordIds": [
      "andrology",
      "androphobia",
      "android",
      "misandry"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-androphobia",
    "type": "spell",
    "wordIds": [
      "androphobia"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "恐男症，对男性的恐惧",
    "rootHint": "andr = 雄性·男子",
    "accepted": [
      "androphobia"
    ]
  },
  {
    "id": "cloze-andr-androphobia",
    "type": "cloze",
    "wordIds": [
      "androphobia"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "His _____ resurfaced whenever a group of men boarded the same carriage.",
    "requiredPos": "n",
    "correctWordId": "androphobia",
    "options": [
      "chromatic",
      "obstruct",
      "androphobia",
      "evident"
    ]
  },
  {
    "id": "mcq-misandry",
    "type": "meaning-mcq",
    "wordIds": [
      "misandry"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "misandry",
    "options": [
      "男科学，男性学（研究男性生殖健康与男性疾病的医学学科）",
      "厌男，对男性的憎恶",
      "雄激素",
      "恐男症，对男性的恐惧"
    ],
    "optionWordIds": [
      "andrology",
      "misandry",
      "androgen",
      "androphobia"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-misandry",
    "type": "spell",
    "wordIds": [
      "misandry"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "厌男，对男性的憎恶",
    "rootHint": "andr = 雄性·男子",
    "accepted": [
      "misandry"
    ]
  },
  {
    "id": "cloze-andr-misandry",
    "type": "cloze",
    "wordIds": [
      "misandry"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The critic accused the columnist of dressing _____ up as data analysis.",
    "requiredPos": "n",
    "correctWordId": "misandry",
    "options": [
      "misandry",
      "diacritic",
      "cardiac",
      "portable"
    ]
  },
  {
    "id": "mcq-andrology",
    "type": "meaning-mcq",
    "wordIds": [
      "andrology"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "andrology",
    "options": [
      "男科学，男性学（研究男性生殖健康与男性疾病的医学学科）",
      "恐男症，对男性的恐惧",
      "机器人；（商标）安卓系统",
      "雄激素"
    ],
    "optionWordIds": [
      "andrology",
      "androphobia",
      "android",
      "androgen"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-andrology",
    "type": "spell",
    "wordIds": [
      "andrology"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "男科学，男性学（研究男性生殖健康与男性疾病的医学学科）",
    "rootHint": "andr = 雄性·男子",
    "accepted": [
      "andrology"
    ]
  },
  {
    "id": "cloze-andr-andrology",
    "type": "cloze",
    "wordIds": [
      "andrology"
    ],
    "rootIds": [
      "andr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The regional hospital created a new department of _____ to treat male infertility and prostate disease.",
    "requiredPos": "n",
    "correctWordId": "andrology",
    "options": [
      "andrology",
      "portable",
      "suppress",
      "cyclic"
    ]
  },
  {
    "id": "mm-andr",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "andr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'andr' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "andr",
    "options": [
      "头·脑壳",
      "其他·异己",
      "雄性·男子",
      "腾跃·跳起"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-virile",
    "type": "meaning-mcq",
    "wordIds": [
      "virile"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "virile",
    "options": [
      "男子气概；（男性的）生殖力",
      "十人执政官之一（古罗马）",
      "泼妇，凶悍的女人",
      "有男子气概的，精力充沛的"
    ],
    "optionWordIds": [
      "virility",
      "decemvir",
      "virago",
      "virile"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-virile",
    "type": "spell",
    "wordIds": [
      "virile"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "有男子气概的，精力充沛的",
    "rootHint": "vir = 丈夫·勇士",
    "accepted": [
      "virile"
    ]
  },
  {
    "id": "cloze-vir-virile",
    "type": "cloze",
    "wordIds": [
      "virile"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The director cast him as the _____ rival whose confidence never wavers.",
    "requiredPos": "adj",
    "correctWordId": "virile",
    "options": [
      "virile",
      "virility",
      "decemvir",
      "virago"
    ]
  },
  {
    "id": "mcq-virility",
    "type": "meaning-mcq",
    "wordIds": [
      "virility"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "virility",
    "options": [
      "有男子气概的，精力充沛的",
      "男子气概；（男性的）生殖力",
      "泼妇，凶悍的女人",
      "三头执政官之一（古罗马）"
    ],
    "optionWordIds": [
      "virile",
      "virility",
      "virago",
      "triumvir"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-virility",
    "type": "spell",
    "wordIds": [
      "virility"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "男子气概；（男性的）生殖力",
    "rootHint": "vir = 丈夫·勇士",
    "accepted": [
      "virility"
    ]
  },
  {
    "id": "cloze-vir-virility",
    "type": "cloze",
    "wordIds": [
      "virility"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ad sold aftershave by linking the scent to a myth of youth and _____.",
    "requiredPos": "n",
    "correctWordId": "virility",
    "options": [
      "virile",
      "virility",
      "circumspect",
      "conquer"
    ]
  },
  {
    "id": "mcq-virago",
    "type": "meaning-mcq",
    "wordIds": [
      "virago"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "virago",
    "options": [
      "有男子气概的，精力充沛的",
      "泼妇，凶悍的女人",
      "三头执政官之一（古罗马）",
      "男子气概；（男性的）生殖力"
    ],
    "optionWordIds": [
      "virile",
      "virago",
      "triumvir",
      "virility"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-virago",
    "type": "spell",
    "wordIds": [
      "virago"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "泼妇，凶悍的女人",
    "rootHint": "vir = 丈夫·勇士",
    "accepted": [
      "virago"
    ]
  },
  {
    "id": "cloze-vir-virago",
    "type": "cloze",
    "wordIds": [
      "virago"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the novel the landlady is a comic _____ whose shouting hides genuine tenderness.",
    "requiredPos": "n",
    "correctWordId": "virago",
    "options": [
      "virago",
      "virile",
      "notify",
      "corporal"
    ]
  },
  {
    "id": "mcq-triumvir",
    "type": "meaning-mcq",
    "wordIds": [
      "triumvir"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "triumvir",
    "options": [
      "男子气概；（男性的）生殖力",
      "泼妇，凶悍的女人",
      "有男子气概的，精力充沛的",
      "三头执政官之一（古罗马）"
    ],
    "optionWordIds": [
      "virility",
      "virago",
      "virile",
      "triumvir"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-triumvir",
    "type": "spell",
    "wordIds": [
      "triumvir"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "三头执政官之一（古罗马）",
    "rootHint": "vir = 丈夫·勇士",
    "accepted": [
      "triumvir"
    ]
  },
  {
    "id": "cloze-vir-triumvir",
    "type": "cloze",
    "wordIds": [
      "triumvir"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "To break the deadlock, the senate appointed a _____ alongside two rival generals.",
    "requiredPos": "n",
    "correctWordId": "triumvir",
    "options": [
      "corrupt",
      "virile",
      "chronic",
      "triumvir"
    ]
  },
  {
    "id": "mcq-decemvir",
    "type": "meaning-mcq",
    "wordIds": [
      "decemvir"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "decemvir",
    "options": [
      "十人执政官之一（古罗马）",
      "男子气概；（男性的）生殖力",
      "泼妇，凶悍的女人",
      "三头执政官之一（古罗马）"
    ],
    "optionWordIds": [
      "decemvir",
      "virility",
      "virago",
      "triumvir"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-decemvir",
    "type": "spell",
    "wordIds": [
      "decemvir"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "十人执政官之一（古罗马）",
    "rootHint": "vir = 丈夫·勇士",
    "accepted": [
      "decemvir"
    ]
  },
  {
    "id": "cloze-vir-decemvir",
    "type": "cloze",
    "wordIds": [
      "decemvir"
    ],
    "rootIds": [
      "vir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The assembly chose ten legislators, each serving as a _____, to rewrite the laws.",
    "requiredPos": "n",
    "correctWordId": "decemvir",
    "options": [
      "nasal",
      "videlicet",
      "virile",
      "decemvir"
    ]
  },
  {
    "id": "mm-vir",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "vir"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "vir",
    "options": [
      "严寒·冰冻",
      "颜色·染",
      "丈夫·勇士",
      "托付·下令"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-virus",
    "type": "meaning-mcq",
    "wordIds": [
      "virus"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "virus",
    "options": [
      "病毒；（比喻）毒害，毒瘤",
      "轮状病毒（形似车轮、主要引起婴幼儿腹泻的病毒）",
      "病毒性的；（网络）爆红的",
      "剧毒的，致命的；（言辞）恶毒的"
    ],
    "optionWordIds": [
      "virus",
      "rotavirus",
      "viral",
      "virulent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-virus",
    "type": "spell",
    "wordIds": [
      "virus"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "病毒；（比喻）毒害，毒瘤",
    "rootHint": "vir-venom = 毒液·毒害",
    "accepted": [
      "virus"
    ]
  },
  {
    "id": "cloze-vir-venom-virus",
    "type": "cloze",
    "wordIds": [
      "virus"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Officials quarantined the farm after a _____ jumped from imported poultry to the local flock.",
    "requiredPos": "n",
    "correctWordId": "virus",
    "options": [
      "virulent",
      "verbose",
      "viral",
      "virus"
    ]
  },
  {
    "id": "mcq-viral",
    "type": "meaning-mcq",
    "wordIds": [
      "viral"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "viral",
    "options": [
      "轮状病毒（形似车轮、主要引起婴幼儿腹泻的病毒）",
      "病毒；（比喻）毒害，毒瘤",
      "毒力，毒性；（言辞）恶毒",
      "病毒性的；（网络）爆红的"
    ],
    "optionWordIds": [
      "rotavirus",
      "virus",
      "virulence",
      "viral"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-viral",
    "type": "spell",
    "wordIds": [
      "viral"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "病毒性的；（网络）爆红的",
    "rootHint": "vir-venom = 毒液·毒害",
    "accepted": [
      "viral"
    ]
  },
  {
    "id": "cloze-vir-venom-viral",
    "type": "cloze",
    "wordIds": [
      "viral"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The charity's appeal went _____ and raised its monthly total tenfold overnight.",
    "requiredPos": "adj",
    "correctWordId": "viral",
    "options": [
      "virulence",
      "virus",
      "viral",
      "rotavirus"
    ]
  },
  {
    "id": "mcq-virulence",
    "type": "meaning-mcq",
    "wordIds": [
      "virulence"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "virulence",
    "options": [
      "病毒性的；（网络）爆红的",
      "病毒；（比喻）毒害，毒瘤",
      "剧毒的，致命的；（言辞）恶毒的",
      "毒力，毒性；（言辞）恶毒"
    ],
    "optionWordIds": [
      "viral",
      "virus",
      "virulent",
      "virulence"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-virulence",
    "type": "spell",
    "wordIds": [
      "virulence"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "毒力，毒性；（言辞）恶毒",
    "rootHint": "vir-venom = 毒液·毒害",
    "accepted": [
      "virulence"
    ]
  },
  {
    "id": "cloze-vir-venom-virulence",
    "type": "cloze",
    "wordIds": [
      "virulence"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Lab tests measured the _____ of the strain before the health alert was issued.",
    "requiredPos": "n",
    "correctWordId": "virulence",
    "options": [
      "interrupt",
      "virulence",
      "virulent",
      "viral"
    ]
  },
  {
    "id": "mcq-virulent",
    "type": "meaning-mcq",
    "wordIds": [
      "virulent"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "virulent",
    "options": [
      "病毒；（比喻）毒害，毒瘤",
      "病毒性的；（网络）爆红的",
      "轮状病毒（形似车轮、主要引起婴幼儿腹泻的病毒）",
      "剧毒的，致命的；（言辞）恶毒的"
    ],
    "optionWordIds": [
      "virus",
      "viral",
      "rotavirus",
      "virulent"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-virulent",
    "type": "spell",
    "wordIds": [
      "virulent"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "剧毒的，致命的；（言辞）恶毒的",
    "rootHint": "vir-venom = 毒液·毒害",
    "accepted": [
      "virulent"
    ]
  },
  {
    "id": "cloze-vir-venom-virulent",
    "type": "cloze",
    "wordIds": [
      "virulent"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Untreated, the infection turned _____ and spread faster than the antibiotics could act.",
    "requiredPos": "adj",
    "correctWordId": "virulent",
    "options": [
      "rotavirus",
      "virus",
      "virulence",
      "virulent"
    ]
  },
  {
    "id": "mcq-rotavirus",
    "type": "meaning-mcq",
    "wordIds": [
      "rotavirus"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "rotavirus",
    "options": [
      "病毒；（比喻）毒害，毒瘤",
      "剧毒的，致命的；（言辞）恶毒的",
      "毒力，毒性；（言辞）恶毒",
      "轮状病毒（形似车轮、主要引起婴幼儿腹泻的病毒）"
    ],
    "optionWordIds": [
      "virus",
      "virulent",
      "virulence",
      "rotavirus"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-rotavirus",
    "type": "spell",
    "wordIds": [
      "rotavirus"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "轮状病毒（形似车轮、主要引起婴幼儿腹泻的病毒）",
    "rootHint": "vir-venom = 毒液·毒害",
    "accepted": [
      "rotavirus"
    ]
  },
  {
    "id": "cloze-vir-venom-rotavirus",
    "type": "cloze",
    "wordIds": [
      "rotavirus"
    ],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the outbreak, the lab detected a _____ strain in stool samples from three infants.",
    "requiredPos": "n",
    "correctWordId": "rotavirus",
    "options": [
      "innumerable",
      "rotavirus",
      "viral",
      "virulent"
    ]
  },
  {
    "id": "mm-vir-venom",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "vir-venom"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-venom' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "vir-venom",
    "options": [
      "耳朵·听",
      "毒液·毒害",
      "线条·直线",
      "数目·计数"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-virid",
    "type": "meaning-mcq",
    "wordIds": [
      "virid"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "virid",
    "options": [
      "正在变绿的，初现新绿的（呈现由枯转绿过程的状态）",
      "青葱草木，蓊郁绿意（文学性不可数名词，指繁茂的绿色植被）",
      "青绿的，草木般翠绿的（文）",
      "渐呈绿色的，带绿晕的"
    ],
    "optionWordIds": [
      "virescent",
      "verdure",
      "virid",
      "viridescent"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-virid",
    "type": "spell",
    "wordIds": [
      "virid"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "青绿的，草木般翠绿的（文）",
    "rootHint": "vir-green = 青绿·草色",
    "accepted": [
      "virid"
    ]
  },
  {
    "id": "cloze-vir-green-virid",
    "type": "cloze",
    "wordIds": [
      "virid"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The photographer's filter rendered the whole street _____ and slightly unreal.",
    "requiredPos": "adj",
    "correctWordId": "virid",
    "options": [
      "autotroph",
      "nutrient",
      "virid",
      "verdure"
    ]
  },
  {
    "id": "mcq-viridescent",
    "type": "meaning-mcq",
    "wordIds": [
      "viridescent"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "viridescent",
    "options": [
      "青翠的，嫩绿的；（文）不谙世故的",
      "青绿的，草木般翠绿的（文）",
      "渐呈绿色的，带绿晕的",
      "青葱草木，蓊郁绿意（文学性不可数名词，指繁茂的绿色植被）"
    ],
    "optionWordIds": [
      "verdant",
      "virid",
      "viridescent",
      "verdure"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-viridescent",
    "type": "spell",
    "wordIds": [
      "viridescent"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "渐呈绿色的，带绿晕的",
    "rootHint": "vir-green = 青绿·草色",
    "accepted": [
      "viridescent"
    ]
  },
  {
    "id": "cloze-vir-green-viridescent",
    "type": "cloze",
    "wordIds": [
      "viridescent"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The bronze statue had aged to a _____ patina rather than the black of pure oxidation.",
    "requiredPos": "adj",
    "correctWordId": "viridescent",
    "options": [
      "telescope",
      "viridescent",
      "esplanade",
      "verdure"
    ]
  },
  {
    "id": "mcq-virescent",
    "type": "meaning-mcq",
    "wordIds": [
      "virescent"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "virescent",
    "options": [
      "渐呈绿色的，带绿晕的",
      "青翠的，嫩绿的；（文）不谙世故的",
      "正在变绿的，初现新绿的（呈现由枯转绿过程的状态）",
      "青葱草木，蓊郁绿意（文学性不可数名词，指繁茂的绿色植被）"
    ],
    "optionWordIds": [
      "viridescent",
      "verdant",
      "virescent",
      "verdure"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-virescent",
    "type": "spell",
    "wordIds": [
      "virescent"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "正在变绿的，初现新绿的（呈现由枯转绿过程的状态）",
    "rootHint": "vir-green = 青绿·草色",
    "accepted": [
      "virescent"
    ]
  },
  {
    "id": "cloze-vir-green-virescent",
    "type": "cloze",
    "wordIds": [
      "virescent"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "By late April the bare twigs had become _____, with tender leaves unfurling at every node.",
    "requiredPos": "adj",
    "correctWordId": "virescent",
    "options": [
      "esplanade",
      "numeracy",
      "verdure",
      "virescent"
    ]
  },
  {
    "id": "mcq-verdure",
    "type": "meaning-mcq",
    "wordIds": [
      "verdure"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "verdure",
    "options": [
      "正在变绿的，初现新绿的（呈现由枯转绿过程的状态）",
      "青葱草木，蓊郁绿意（文学性不可数名词，指繁茂的绿色植被）",
      "青绿的，草木般翠绿的（文）",
      "渐呈绿色的，带绿晕的"
    ],
    "optionWordIds": [
      "virescent",
      "verdure",
      "virid",
      "viridescent"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-verdure",
    "type": "spell",
    "wordIds": [
      "verdure"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "青葱草木，蓊郁绿意（文学性不可数名词，指繁茂的绿色植被）",
    "rootHint": "vir-green = 青绿·草色",
    "accepted": [
      "verdure"
    ]
  },
  {
    "id": "cloze-vir-green-verdure",
    "type": "cloze",
    "wordIds": [
      "verdure"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The old photograph showed the hillside in its first flush of _____, before the new houses arrived.",
    "requiredPos": "n",
    "correctWordId": "verdure",
    "options": [
      "verdure",
      "viridescent",
      "verdant",
      "virescent"
    ]
  },
  {
    "id": "mcq-verdant",
    "type": "meaning-mcq",
    "wordIds": [
      "verdant"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "verdant",
    "options": [
      "青葱草木，蓊郁绿意（文学性不可数名词，指繁茂的绿色植被）",
      "正在变绿的，初现新绿的（呈现由枯转绿过程的状态）",
      "青绿的，草木般翠绿的（文）",
      "青翠的，嫩绿的；（文）不谙世故的"
    ],
    "optionWordIds": [
      "verdure",
      "virescent",
      "virid",
      "verdant"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-verdant",
    "type": "spell",
    "wordIds": [
      "verdant"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "青翠的，嫩绿的；（文）不谙世故的",
    "rootHint": "vir-green = 青绿·草色",
    "accepted": [
      "verdant"
    ]
  },
  {
    "id": "cloze-vir-green-verdant",
    "type": "cloze",
    "wordIds": [
      "verdant"
    ],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The estate agent's brochure promised _____ grounds, though the photos were three years old.",
    "requiredPos": "adj",
    "correctWordId": "verdant",
    "options": [
      "verdant",
      "formation",
      "verdure",
      "planet"
    ]
  },
  {
    "id": "mm-vir-green",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "vir-green"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'vir-green' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "vir-green",
    "options": [
      "意志·心愿",
      "青绿·草色",
      "园圃·庭园",
      "遣使·委派"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-blastocyst",
    "type": "meaning-mcq",
    "wordIds": [
      "blastocyst"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "blastocyst",
    "options": [
      "成纤维细胞（合成纤维的结缔组织细胞）",
      "胚泡（早期胚胎的囊状阶段）",
      "母细胞瘤（起自未分化胚芽细胞的肿瘤）",
      "胚盘，胚层（早期胚胎中那层构成体壁的细胞层；字面“胚芽+皮”）"
    ],
    "optionWordIds": [
      "fibroblast",
      "blastocyst",
      "blastoma",
      "blastoderm"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-blastocyst",
    "type": "spell",
    "wordIds": [
      "blastocyst"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "胚泡（早期胚胎的囊状阶段）",
    "rootHint": "blast = 胚芽·萌发",
    "accepted": [
      "blastocyst"
    ]
  },
  {
    "id": "cloze-blast-blastocyst",
    "type": "cloze",
    "wordIds": [
      "blastocyst"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Five days after insemination, the culture dish held a single well-formed _____.",
    "requiredPos": "n",
    "correctWordId": "blastocyst",
    "options": [
      "assimilate",
      "verisimilar",
      "agnostic",
      "blastocyst"
    ]
  },
  {
    "id": "mcq-blastoma",
    "type": "meaning-mcq",
    "wordIds": [
      "blastoma"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "blastoma",
    "options": [
      "胚泡（早期胚胎的囊状阶段）",
      "母细胞瘤（起自未分化胚芽细胞的肿瘤）",
      "成纤维细胞（合成纤维的结缔组织细胞）",
      "囊胚（早期胚胎的中空球状阶段）"
    ],
    "optionWordIds": [
      "blastocyst",
      "blastoma",
      "fibroblast",
      "blastula"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-blastoma",
    "type": "spell",
    "wordIds": [
      "blastoma"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "母细胞瘤（起自未分化胚芽细胞的肿瘤）",
    "rootHint": "blast = 胚芽·萌发",
    "accepted": [
      "blastoma"
    ]
  },
  {
    "id": "cloze-blast-blastoma",
    "type": "cloze",
    "wordIds": [
      "blastoma"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The follow-up scan showed no recurrence of the _____ that had been removed.",
    "requiredPos": "n",
    "correctWordId": "blastoma",
    "options": [
      "abnormal",
      "trophic",
      "blastoma",
      "innovative"
    ]
  },
  {
    "id": "mcq-blastula",
    "type": "meaning-mcq",
    "wordIds": [
      "blastula"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "blastula",
    "options": [
      "胚盘，胚层（早期胚胎中那层构成体壁的细胞层；字面“胚芽+皮”）",
      "成纤维细胞（合成纤维的结缔组织细胞）",
      "母细胞瘤（起自未分化胚芽细胞的肿瘤）",
      "囊胚（早期胚胎的中空球状阶段）"
    ],
    "optionWordIds": [
      "blastoderm",
      "fibroblast",
      "blastoma",
      "blastula"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-blastula",
    "type": "spell",
    "wordIds": [
      "blastula"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "囊胚（早期胚胎的中空球状阶段）",
    "rootHint": "blast = 胚芽·萌发",
    "accepted": [
      "blastula"
    ]
  },
  {
    "id": "cloze-blast-blastula",
    "type": "cloze",
    "wordIds": [
      "blastula"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The specimen was fixed at the _____, a hollow ball that had not yet implanted.",
    "requiredPos": "n",
    "correctWordId": "blastula",
    "options": [
      "blastula",
      "conduct",
      "circumspect",
      "subterranean"
    ]
  },
  {
    "id": "mcq-blastoderm",
    "type": "meaning-mcq",
    "wordIds": [
      "blastoderm"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "blastoderm",
    "options": [
      "胚盘，胚层（早期胚胎中那层构成体壁的细胞层；字面“胚芽+皮”）",
      "胚泡（早期胚胎的囊状阶段）",
      "成纤维细胞（合成纤维的结缔组织细胞）",
      "母细胞瘤（起自未分化胚芽细胞的肿瘤）"
    ],
    "optionWordIds": [
      "blastoderm",
      "blastocyst",
      "fibroblast",
      "blastoma"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-blastoderm",
    "type": "spell",
    "wordIds": [
      "blastoderm"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "胚盘，胚层（早期胚胎中那层构成体壁的细胞层；字面“胚芽+皮”）",
    "rootHint": "blast = 胚芽·萌发",
    "accepted": [
      "blastoderm"
    ]
  },
  {
    "id": "cloze-blast-blastoderm",
    "type": "cloze",
    "wordIds": [
      "blastoderm"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before gastrulation, the chick embryo spread into a thin _____ lying on top of the yolk.",
    "requiredPos": "n",
    "correctWordId": "blastoderm",
    "options": [
      "spermatic",
      "primitive",
      "blastoderm",
      "nominate"
    ]
  },
  {
    "id": "mcq-fibroblast",
    "type": "meaning-mcq",
    "wordIds": [
      "fibroblast"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "fibroblast",
    "options": [
      "成纤维细胞（合成纤维的结缔组织细胞）",
      "胚盘，胚层（早期胚胎中那层构成体壁的细胞层；字面“胚芽+皮”）",
      "母细胞瘤（起自未分化胚芽细胞的肿瘤）",
      "囊胚（早期胚胎的中空球状阶段）"
    ],
    "optionWordIds": [
      "fibroblast",
      "blastoderm",
      "blastoma",
      "blastula"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-fibroblast",
    "type": "spell",
    "wordIds": [
      "fibroblast"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "成纤维细胞（合成纤维的结缔组织细胞）",
    "rootHint": "blast = 胚芽·萌发",
    "accepted": [
      "fibroblast"
    ]
  },
  {
    "id": "cloze-blast-fibroblast",
    "type": "cloze",
    "wordIds": [
      "fibroblast"
    ],
    "rootIds": [
      "blast"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Wound healing depends on the _____ flooding the cut and laying down collagen.",
    "requiredPos": "n",
    "correctWordId": "fibroblast",
    "options": [
      "abrupt",
      "terrestrial",
      "suppress",
      "fibroblast"
    ]
  },
  {
    "id": "mm-blast",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "blast"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'blast' group-13"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "blast",
    "options": [
      "胚芽·萌发",
      "家宅·居所",
      "地点·场所",
      "躯体·肉身"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-andr-android",
    "translation": "电池没电又没带充电器，大堂里的那台机器人就只是一台昂贵的接待替身。",
    "explanation": "空位在 expensive 与 for a receptionist 之间，受 an expensive 修饰并作宾语，需要可数名词；lobby 与 reception desk 场景指向\"接待用的机器\"。andr-(人/男子) + -oid(形似…的) 即\"像人的机器\"，故选 android；dead battery 说明它是台机器而非真人。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-andr-androgen",
    "translation": "内分泌科医生检查的是，低雄激素水平（而不是饮食）是否解释了这次突然的肌肉流失。",
    "explanation": "空位后接 levels 作中心语，受 low 修饰，需要名词；endocrinologist 与 muscle loss 把语境限定在内分泌检查，not diet 排除了生活方式类解释。andro-(男人) + -gen(产生) 即促使雄性化的物质，故选 androgen；它比泛指的 male hormone 更专业，正是临床语境要的词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-andr-androphobia",
    "translation": "每当有一群男人登上同一节车厢，他的恐男症就会复发。",
    "explanation": "空位跟在 His 之后作主语，谓语 resurfaced 要求它先充当名词；a group of men boarding 同时给出恐惧对象和触发场景。andr-(男性) + -phobia(恐惧) 即对男性的恐惧，故选 androphobia；它与表示憎恶的 misandry 情感方向不同，不能互换。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-andr-misandry",
    "translation": "批评者指责这位专栏作家把厌男情绪包装成数据分析。",
    "explanation": "空位是 dressing 与 up 之间的宾语，后接 as data analysis 表明它被\"包装成\"某种更体面的东西，需要名词；critic 与 columnist 提示这是对写作立场的批评。mis-(恶·错误) + andr(男人) + -y(状态) 即对男性的憎恶，故选 misandry；它与 androphobia（恐惧）只共用 andr，情绪核心完全不同。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-andr-andrology",
    "translation": "地区医院新设了一个男科学部门，用来治疗男性不育和前列腺疾病。",
    "explanation": "空位在 department of 之后作介词宾语，由 a new ... to treat ... 限定，需要名词；regional hospital 与 male infertility/prostate disease 把语境锁定在男性生殖健康门诊。andro-(男性) + -logy(学科) 即研究男性生殖健康与男性疾病的学科，故选 andrology；androgen(雄激素) 是具体激素，不能作 department of 的学科中心语，android 是机器、misandry 是情绪，词性与语境均不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-virile",
    "translation": "导演让他饰演那个自信从不动摇的、英气逼人的对手。",
    "explanation": "空位在 the 与 rival 之间作定语，由 whose confidence never wavers 描绘人物气质，需要形容词；cast 与 director 把语境限定在选角。vir(男人) + -ile(具有…性质的) 即具备男子特质的，故选 virile；它与 viral(病毒的) 只差两个字母，拼写时要看清结尾是 -ile。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-virility",
    "translation": "这则广告把香水和一种关于青春与男子气概的神话绑在一起出售。",
    "explanation": "空位与 youth 并列作 of 的宾语，被 a myth of 修饰，需要抽象名词；aftershave 与 sold 提示广告在贩卖一种男性气质幻想。vir(男人) + -ity(性质·状态) 即男子气概，故选 virility；其形容词形式 virile 不能直接跟在 of 之后充当宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-virago",
    "translation": "在这部小说里，那位女房东是个喜剧性的泼妇，她的嚷嚷掩盖着真正的温情。",
    "explanation": "空位在 comic 与 whose 之间作表语性同位语，需要名词；novel 与 landlady 说明这是文学人物，shouting hides tenderness 表明凶悍只是表象。vir(男人) + -ago(…样的女子) 原指有男子气概的女子、后贬化为泼妇，故选 virago；喜剧语境也提示这是文学化的贬称。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-triumvir",
    "translation": "为打破僵局，元老院任命了一位三头执政官，与两位敌对的将军并列。",
    "explanation": "空位在 a 与 alongside 之间作 appointed 的宾语补足，需要单数名词；deadlock 与 two rival generals 暗示需要第三人来凑成三头格局。trium-(三，trēs 的属格) + vir(人) 即三人共政中的一员，故选 triumvir；它与 decemvir 共享 -vir，数词前缀不同则委员会规模不同。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-decemvir",
    "translation": "议会选出十名立法者，每人担任一名十人执政官，负责重写法律。",
    "explanation": "空位在 serving as a 之后作表语，由 each 指代前面的十名立法者，需要单数名词；ten legislators 与 rewrite the laws 把语境锁定为十人制法委员会。decem-(十) + vir(人) 即十人执政官之一，故选 decemvir；它与 triumvir 共享 -vir，数词前缀换了委员会就换了。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-venom-virus",
    "translation": "官员隔离了农场，因为一种病毒从输入的家禽传到了本地畜群。",
    "explanation": "空位在 after a 之后作 jumped 的主语，需要单数可数名词；quarantined the farm 与 poultry 提示这是动物疫情的病原。vīrus(毒液·毒害) 即病毒本身，故选 virus；它与 virile(男子气概)、virid(青绿) 同为 vir- 拼写但异源，本句语境只能是毒义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-venom-viral",
    "translation": "慈善机构的募捐呼吁一夜爆红，当月募款总额翻了十倍。",
    "explanation": "空位在 went 之后作系表结构的表语，需要形容词；appeal 与 raised its monthly total overnight 描述信息像病毒一样扩散。vīrus(病毒) + -al(…的) 本义\"病毒性的\"，网络语境引申\"爆红的\"，故选 viral；went viral 是固定搭配，名词 virus 不能直接跟在 went 之后作表语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-venom-virulence",
    "translation": "在发布卫生警报之前，实验室检测测定了该毒株的毒力。",
    "explanation": "空位在 measured the 之后作宾语，被 of the strain 限定，需要抽象名词；lab tests 与 health alert 提示这是对病原毒力的量化。vīrus(毒) + -ulence(充满…的状态) 即毒的强度，故选 virulence；其形容词形式 virulent 不能被 measured the 直接修饰作名词宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-venom-virulent",
    "translation": "未经治疗，感染转为剧毒并扩散得比抗生素起效还快。",
    "explanation": "空位在 turned 之后作系动词的表语，需要形容词；untreated 与 spread faster than the antibiotics could act 描述感染加剧失控。vīrus(毒) + -ulent(充满…的) 即毒性强烈的，故选 virulent；它比 viral 多一层\"致命、恶毒\"的程度色彩，正合 turned 之后的转折语气。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-venom-rotavirus",
    "translation": "疫情暴发后，实验室在三名婴儿的粪便样本中检出了一株轮状病毒。",
    "explanation": "空位在 a 之后作 detected 的宾语补足语/名词中心语，由 strain 与 from three infants 限定，需要单数名词；outbreak、stool samples、infants 把语境锁定在婴幼儿病毒性腹泻。rota-(车轮) + virus(病毒) 即形似车轮、常引起婴幼儿腹泻的病毒，故选 rotavirus；viral(病毒性的) 是形容词，不能直接作 a ... strain 的名词中心语，virulence(毒力) 与 virulent(剧毒的) 也不能指具体病原。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-green-virid",
    "translation": "摄影师的滤镜把整条街渲染成青绿色，看起来有点不真实。",
    "explanation": "空位在 rendered the whole street 之后作宾语补足语，由 and slightly unreal 并列修饰，需要形容词；语境是摄影滤镜改写了整条街的色彩。vir(vireo 返青·绿色) + -id(…的) 即青绿的，故选 virid；它与 viral(病毒的) 拼写相近，但 -id 结尾指向颜色而非毒。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-green-viridescent",
    "translation": "那座青铜雕像已氧化出一层青绿色锈，而不是纯氧化的黑色。",
    "explanation": "空位在 aged to a 与 patina 之间作定语，需要形容词；rather than the black of pure oxidation 表明铜绿是氧化的中间色。virid(绿) + -escent(渐渐…的) 即渐呈绿色的，故选 viridescent；它描述变化过程，与表完成态的 virid 有时间差，patina 语境正要\"进行中\"的绿。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-green-virescent",
    "translation": "到了四月下旬，光秃的枝条又开始变绿，每个节上都展开了嫩叶。",
    "explanation": "空位在 had become 之后作系动词的表语，被 By late April 与 with tender leaves unfurling 限定，需要形容词；bare twigs 与 unfurling leaves 描绘由枯转绿的过程。vir-(绿·返青) + -escent(渐渐…的) 即正在变绿的，故选 virescent；verdure(蓊郁绿意) 是名词，不能作表语，viridescent(渐呈绿色的) 更强调已有绿色基础上的绿晕，而本句从 bare twigs 起步，返青过程更贴切。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-green-verdure",
    "translation": "老照片里，山坡在新房子到来之前刚披上第一层蓊郁的绿意。",
    "explanation": "空位在 its first flush of 之后作介词宾语，被 the hillside 与 before the new houses arrived 限定，需要名词；old photograph 与 first flush 提示这是整片植被的绿色状态，而不是单片叶子。verd-(青绿) + -ure(状态·事物名词) 即繁茂的绿色植被与蓊郁绿意，故选 verdure；verdant(青翠的) 是形容词，不能直接作 of 的宾语，virid(青绿的) 也因词性不符而不能选。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-vir-green-verdant",
    "translation": "房产中介的宣传册承诺庭院青翠，可惜照片是三年前拍的。",
    "explanation": "空位在 promised 与 grounds 之间作定语，由 though the photos were three years old 制造反差，需要形容词；brochure 与 estate agent 提示宣传语惯用的\"青翠\"修辞。verd-(青绿，古法语 verdoier ← 拉丁 viridis ← vireo) + -ant(处于…状态的) 即青翠的，故选 verdant；它是 vireo 绿根的法语旁支，不是 vīrus 毒根。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-blast-blastocyst",
    "translation": "受精五天后，培养皿里只有一个成形良好的胚泡。",
    "explanation": "空位在 a single well-formed 之后作 held 的宾语，需要单数可数名词；five days after insemination 与 culture dish 把语境限定在体外受精的胚胎观察。blasto-(胚芽) + -cyst(囊) 即包裹胚芽的囊，故选 blastocyst；它比囊胚 blastula 多了内细胞团，是发育的下一站。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-blast-blastoma",
    "translation": "复查扫描显示，已切除的母细胞瘤没有复发。",
    "explanation": "空位在 recurrence of the 之后作中心语，被 follow-up scan 与 had been removed 限定，需要单数名词；肿瘤复查的语境排除了正常组织。blast-(未分化胚芽细胞) + -oma(结果·肿块) 即母细胞瘤，故选 blastoma；它与 blastula(囊胚) 后缀不同，一个是病理产物、一个是胚胎阶段。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-blast-blastula",
    "translation": "标本固定在囊胚期——一个尚未着床的中空球。",
    "explanation": "空位在 the 之后、a hollow ball 同位说明之前，作固定在的介词宾语，需要名词；not yet implanted 表明这是着床前的中空球阶段。blast-(胚芽) + -ula(小…的) 即小小的中空胚球，故选 blastula；它与 blastocyst 的区别是尚未出现内细胞团。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-blast-blastoderm",
    "translation": "在原肠胚形成之前，鸡胚胎铺展成一层薄薄的胚盘，伏在蛋黄上方。",
    "explanation": "空位在 a thin 之后作 spread into 的宾语，由 Before gastrulation 与 lying on top of the yolk 限定，需要单数名词；chick embryo 与 yolk 把语境锁定在早期胚胎的细胞层。blasto-(胚芽) + -derm(皮) 即胚盘、胚层，故选 blastoderm；blastula(囊胚) 是中空球阶段，blastocyst(胚泡) 是带内细胞团的囊，二者都不能直接作 a thin ... lying on the yolk 的中心语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "questionId": "cloze-blast-fibroblast",
    "translation": "伤口愈合有赖于成纤维细胞涌入切口并铺设胶原蛋白。",
    "explanation": "空位在 the 与 flooding 之间作主语中心词，需要单数名词；wound healing 与 laying down collagen 表明这是产胶原的结缔组织细胞。fibro-(纤维) + blast(萌发·生成) 即生成纤维的\"芽\"细胞，故选 fibroblast；-blast 家族换前缀即换产物，如 osteoblast 成骨细胞。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "andr",
    "senses": [
      {
        "sense": "形似人的机器",
        "gloss": "andr- + -oid：像人一样行动的机器",
        "hook": "安卓 logo 的绿色机器人：先记住手机，再回看\"像人\"的词根",
        "words": [
          "android"
        ]
      },
      {
        "sense": "产生雄性",
        "gloss": "andr- + -gen：促使雄性化的物质",
        "hook": "健身房里的\"增肌激素\"其实是 androgen，先有\"雄\"才有\"激素\"",
        "words": [
          "androgen"
        ]
      },
      {
        "sense": "恐惧与憎恶的对象",
        "gloss": "andr- + -phobia / mis-…-y：把\"男性\"当作怕或恨的目标",
        "hook": "phobia 是怕、mis- 是恨，同一根 andr 换后缀就换了情绪",
        "words": [
          "androphobia",
          "misandry"
        ]
      },
      {
        "sense": "男性医学学科",
        "gloss": "andro- + -logy：研究男性生殖健康与男性疾病的学科",
        "hook": "andrology 是把 andr(男) 研究成一门 -logy(学科) 的男性医学",
        "words": [
          "andrology"
        ]
      }
    ],
    "memoryHook": "ἀνήρ「男人」：andr- 是\"男/雄\"的默认值——android 是像人的机器，androgen 是产生雄性的激素，androphobia 是怕男性，misandry 是恨男性，andrology 是研究男性生殖健康与男性疾病的学科；拿到 andro- 先问\"这个词把谁当成男人\"。",
    "analogies": [
      "misandry 与 androphobia 是 andr 根的两种负向情绪：mis-(恶) + andr + -y(状态) 是恨，andr + -phobia(恐惧) 是怕，换后缀即换情绪方向；换到 gyn 根，同一套构词法照搬。",
      "android 把 -oid(\"形似\") 接在 andr 上，从生物学词跳到科技词；Google 借\"像人一样通用\"命名操作系统，说明词根义可以被品牌反向放大。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "rootId": "vir",
    "senses": [
      {
        "sense": "男子气概",
        "gloss": "vir → virile / virility：成年男子的力量与气质",
        "hook": "virile 是形容词，virility 是名词，一套两个词性一起记",
        "words": [
          "virile",
          "virility"
        ]
      },
      {
        "sense": "像男人的女人",
        "gloss": "virago：原义\"有男子气概的女子\"，后贬化为泼妇",
        "hook": "词义滑坡：女中豪杰 → 泼妇，virago 记贬化",
        "words": [
          "virago"
        ]
      },
      {
        "sense": "共掌政权的男子",
        "gloss": "trium-/decem- + vir：三人、十人执政团里的成员",
        "hook": "tri(三)、decem(十) 配 vir(人)，数词决定委员会规模",
        "words": [
          "triumvir",
          "decemvir"
        ]
      }
    ],
    "memoryHook": "vir「男人·勇士」：virile 有男子气概，virility 是它的名词；virago 像男人的女人（后贬为泼妇）；triumvir、decemvir 是三人、十人执政团里的男人。vir- 三岔口：本根只收人·男子义，毒义见 vir-venom，绿义见 vir-green。",
    "analogies": [
      "triumvir 与 decemvir 共享 -vir(人)：换掉数词前缀(trium- 三 / decem- 十)就换了委员会规模，triumvirate 与 decemvirate 是对应的集体名词。",
      "virile 与 virility 是形容词/名词对：-ity 把\"有男子气的\"变成\"男子气概\"这种抽象性质，与 able/ability、form/formality 同一构词套路。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "rootId": "vir-venom",
    "senses": [
      {
        "sense": "毒液本义",
        "gloss": "vīrus：蛇毒、腐败黏液这类\"活的毒\"",
        "hook": "病毒是\"一种活的毒液\"，先有毒再有病毒",
        "words": [
          "virus"
        ]
      },
      {
        "sense": "病毒的性质与扩散",
        "gloss": "vīrus + -al：病毒性的；网络义\"像病毒一样爆红\"",
        "hook": "went viral 是日常抓手，先记扩散再记毒性",
        "words": [
          "viral"
        ]
      },
      {
        "sense": "毒力强弱",
        "gloss": "-ulence / -ulent：充满毒 → virulence(毒力) / virulent(剧毒)",
        "hook": "毒满格是 virulent，毒的刻度读数是 virulence",
        "words": [
          "virulence",
          "virulent"
        ]
      },
      {
        "sense": "形似车轮的病毒",
        "gloss": "rota-(车轮) + virus：轮状结构的婴幼儿腹泻病毒",
        "hook": "rotavirus 是“带车轮的病毒”，rota 车轮 + virus 病毒",
        "words": [
          "rotavirus"
        ]
      }
    ],
    "memoryHook": "vīrus「毒液」：virus 是毒物本身，viral 是它的形容词；毒的烈度叫 virulence，烈到致命叫 virulent；rotavirus 是“形似车轮”的病毒（常引起婴幼儿腹泻）。vir- 三岔口：本根只收毒义，人·男子义见 vir，青绿义见 vir-green。",
    "analogies": [
      "virulence 与 virulent 是名词/形容词对：-ence 记\"毒力\"这个量，-ent 记\"剧毒\"这个性质，就像 potence/potent、excellence/excellent。",
      "virus → viral → virulent 把\"毒\"从名词铺到形容词再到带程度色彩的\"剧\"：viral(病毒性的)是中性分类，virulent(剧毒的)带致命色彩，选词先看语境要\"分类\"还是\"烈度\"。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "rootId": "vir-green",
    "senses": [
      {
        "sense": "绿色本体",
        "gloss": "virid：草木返青的青绿",
        "hook": "virid 记 vireo（绿鸟）一身羽毛的绿",
        "words": [
          "virid"
        ]
      },
      {
        "sense": "已有绿色的渐变",
        "gloss": "viridescent：virid(绿) + -escent(渐渐…)",
        "hook": "viridescent 是已有绿色渐渐加深、带出绿晕",
        "words": [
          "viridescent"
        ]
      },
      {
        "sense": "由枯转绿的返青",
        "gloss": "virescent：vir-(变绿) + -escent(渐渐…)",
        "hook": "virescent 是从 bare twigs 起步的新绿，强调返青起点",
        "words": [
          "virescent"
        ]
      },
      {
        "sense": "整片繁茂的绿意",
        "gloss": "verdure：verd-(青绿) + -ure(状态名词)",
        "hook": "verdure 是雨后山坡上一整片会呼吸的绿绒毯",
        "words": [
          "verdure"
        ]
      },
      {
        "sense": "法语形容词的青翠",
        "gloss": "verdant：verd-(青绿) + -ant(处于…状态的)",
        "hook": "verdant 是青翠的样子，和 verdure 一个看状态名词、一个看形容词",
        "words": [
          "verdant"
        ]
      }
    ],
    "memoryHook": "vireo「返青·常青」：virid 是绿本体，viridescent 是已有绿色的渐变，virescent 是由枯转绿的返青，verdure 是整片蓊郁绿意，verdant（经古法语）是青翠的样子。vir- 三岔口：本根只收绿义，人·男子义见 vir，毒义见 vir-venom。",
    "analogies": [
      "virid 与 verdant 是同义的一对，来源路径不同：virid 走拉丁直系（viridis），verdant 走法语旁支（verdoier）——记住\"同一个绿，两条路\"就不会把 verdant 错接到 vīrus 毒根上。",
      "viridescent 与 virescent 共用 -escent(渐渐…)，但词根抓手不同：viridescent 从 virid(绿) 出发，讲“带绿晕、渐呈绿色”；virescent 从 vir-(变绿) 出发，讲“由枯转绿、初现新绿”，一个偏已有颜色的渐变，一个偏返青起点。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  },
  {
    "rootId": "blast",
    "senses": [
      {
        "sense": "胚胎的两个阶段",
        "gloss": "blastula(中空球) / blastocyst(带内细胞团的囊)",
        "hook": "囊胚是空心球，胚泡是空心球里长出内细胞团的下一站",
        "words": [
          "blastula",
          "blastocyst"
        ]
      },
      {
        "sense": "早期胚胎的细胞层",
        "gloss": "blastoderm：blasto-(胚芽) + -derm(皮)",
        "hook": "胚盘是胚胎最早的一层“细胞皮”，在原肠胚形成前铺开",
        "words": [
          "blastoderm"
        ]
      },
      {
        "sense": "生成特定组织的细胞",
        "gloss": "fibroblast：fibro-(纤维) + blast(生成)",
        "hook": "成纤维细胞是修疤的工匠，-blast 换前缀就换了工种",
        "words": [
          "fibroblast"
        ]
      },
      {
        "sense": "失控的芽",
        "gloss": "blastoma：胚芽细胞长成的肿瘤",
        "hook": "母细胞瘤是\"芽\"长歪了——本该成组织，结果成了瘤",
        "words": [
          "blastoma"
        ]
      }
    ],
    "memoryHook": "βλασταίνω「萌发·出芽」：blast 是\"正在长出来的芽\"——blastula 囊胚、blastocyst 胚泡是发育早期两站，blastoderm 胚盘是早期胚胎的细胞层，fibroblast 成纤维细胞是产纤维的\"芽\"细胞，blastoma 母细胞瘤则是芽长失控。",
    "analogies": [
      "blastula 与 blastocyst 是同一条发育时间线的相邻两站：囊胚是中空球，胚泡是中空球里长出内细胞团；blast- + -ula/-cyst 的后缀差异就是\"球\"和\"带内团的球\"。",
      "-blast 家族是\"生成…的细胞\"的通用模板：fibroblast 成纤维、osteoblast 成骨、melanoblast 成黑素；换掉前面的 -fibro/-osteo 就换了产物，根 blast「萌发」不变。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-13.draft.ts（group-13）"
      ]
    }
  }
];
