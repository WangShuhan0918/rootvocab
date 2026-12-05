/**
 * 组批次 group-14（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "ad hominem",
    "surface": "ad hominem",
    "ipa": {
      "uk": "/ˌæd ˈhɒ.mɪ.nəm/",
      "us": "/ˌæd ˈhɒ.mɪ.nəm/"
    },
    "pos": "adv",
    "rootIds": [
      "homin"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "（论证）诉诸人身地；针对人而非观点地",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·针对"
      },
      {
        "form": "homin",
        "lemma": "homo / hominis（人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "人类·众人"
      },
      {
        "form": "em",
        "lemma": "-em（宾格词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动作对象"
      }
    ],
    "morphemeGloss": "ad-(朝向) + homin(人) + -em(宾格)：把论辩的箭头从“观点”调转向“说话的人” → 诉诸人身地",
    "mnemonic": "ad(朝向) + homin(人)：辩论白热化时，有人不反驳论点，转而指着对方本人开火——attack the person, not the argument",
    "examples": [
      {
        "en": "Attacking the candidate’s age instead of the policy is an ad hominem shortcut.",
        "zh": "攻击候选人的年龄而不是政策本身，是一种诉诸人身的偷懒做法。"
      }
    ],
    "collocations": [
      "an ad hominem attack",
      "an ad hominem argument",
      "resort to ad hominem"
    ],
    "synonyms": [
      "personal attack",
      "name-calling"
    ],
    "cognates": [
      "hominid",
      "humanity",
      "humane",
      "homicide"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ad hominem'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{glossary|Ellipsis}} of the {{der|en|la|-}} expression {{m|la|[[argumentum]] [[ad]] [[hominem]]||argument at the person}}. It can also mean ''attacking the messenger''.",
      "sourceUrl": "https://en.wiktionary.org/wiki/ad hominem",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hominid",
    "surface": "hominid",
    "ipa": {
      "uk": "/ˈhɒ.mɪ.nɪd/",
      "us": "/ˈhɑ.mə.nɪd/"
    },
    "pos": "n",
    "rootIds": [
      "homin"
    ],
    "cefr": "C1",
    "frequencyRank": 22000,
    "difficulty": 2,
    "gloss": "人科动物（含人类与大猿的科）",
    "decomposition": [
      {
        "form": "homin",
        "lemma": "homo / hominis（人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "人类·众人"
      },
      {
        "form": "id",
        "lemma": "-id（…类成员）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…科成员"
      }
    ],
    "morphemeGloss": "homin-(人) + -id(科类成员)：归在“人”这一科里的成员 → 人科动物；-id 出自 New Latin Hominidae",
    "mnemonic": "homin(人) + id(…类成员)：猩猩馆门口的分类牌写着 Hominidae——红毛猩猩、大猩猩、黑猩猩与人统统算 hominid，不只是“人”",
    "examples": [
      {
        "en": "The jaw fragment belongs to a hominid that walked upright two million years ago.",
        "zh": "这块下颌碎片属于两百万年前直立行走的人科动物。"
      }
    ],
    "collocations": [
      "an early hominid",
      "hominid fossils",
      "the hominid family tree"
    ],
    "synonyms": [
      "human ancestor"
    ],
    "cognates": [
      "ad hominem",
      "humanity",
      "humane",
      "homicide"
    ],
    "irregularities": [
      "后缀来源：-id 出自 New Latin Hominidae（hom-in- + -idae），英语取单数 hominid；-id 与 -idae 同族，教学时可顺带带出科名 Hominidae。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hominid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|id=Hominidae|:bor|mul:Hominidae<id:hominid>|text=+|tree=1}} {{surf|en|la:homo<alt:homin-><pos:stem of {{m|la|homō̆}}>|-id<id:member of a taxonomic family>}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hominid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "humanity",
    "surface": "humanity",
    "ipa": {
      "uk": "/hjuˈmænɪti/",
      "us": "/hjuˈmænɪti/"
    },
    "pos": "n",
    "rootIds": [
      "homin"
    ],
    "cefr": "B2",
    "frequencyRank": 2500,
    "difficulty": 1,
    "gloss": "人性；人道（精神）",
    "decomposition": [
      {
        "form": "human",
        "lemma": "homo / hominis（人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "人类·众人"
      },
      {
        "form": "ity",
        "lemma": "-ity",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "性质·状态抽象名词"
      }
    ],
    "morphemeGloss": "human-(人) + -ity(...性质)：把“人”提炼成一种品质 → 人性、人道；human- 是 homo 派生形容词 humanus 的缩略形，与 homin 同源",
    "mnemonic": "human(人) + ity(…性)：战地记者把最后一瓶水分给陌生孩子，那一刻抽象的“人”显出了 humanity",
    "examples": [
      {
        "en": "Even under occupation, small acts of decency kept humanity alive in the city.",
        "zh": "即使在占领之下，一个个体面的小举动也让这座城市的人性得以延续。"
      }
    ],
    "collocations": [
      "basic humanity",
      "an act of humanity",
      "a loss of humanity"
    ],
    "synonyms": [
      "compassion",
      "kindness"
    ],
    "antonyms": [
      "cruelty",
      "barbarity"
    ],
    "cognates": [
      "ad hominem",
      "hominid",
      "humane",
      "homicide"
    ],
    "irregularities": [
      "root-teaching-required：humanity 是 homin 根 B2 教学锚点——把“人性、人道”讲成 human(人) + -ity(...性质)，学生就能理解“把对方当人看待”正是该根的直译，后续 humane(仁慈的) 与 homicide(杀人) 都可挂在“如何看待人”这条轴上。",
      "词干变体：human- 来自 homō 的派生形容词 hūmānus（homō→hūmānus 的 o→u 音变后脱落词尾），与 homin 拼写不同但同源；教学时给出 homō → hūmānus → human 的链，不另立词根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'humanity'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{dercat|en|fro|la}}\n{{inh+|en|enm|humanyte}}, {{m|enm|humanite}}, {{m|enm|humanitye}}, from {{der|en|fro|humanité}}, from {{der|en|la|hūmānitās}}. {{surf|en|[[human]] ''or'' [[humane]]|-ity}}. Partly displaced {{m|en|mankind}}, from {{w|Old English}} {{m|ang|mancynn|lit=human race}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/humanity",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "humane",
    "surface": "humane",
    "ipa": {
      "uk": "/hjuːˈmeɪn/",
      "us": "/hjuˈmeɪn/"
    },
    "pos": "adj",
    "rootIds": [
      "homin"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 1,
    "gloss": "仁慈的；人道的",
    "decomposition": [
      {
        "form": "human",
        "lemma": "homo / hominis（人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "人类·众人"
      }
    ],
    "morphemeGloss": "human-(人)：把对方当作“人”来对待 → 仁慈的、人道的；末尾 -e 是正字法区分符，不另作词素",
    "mnemonic": "human(人) + 静默的 e：收容所给流浪狗加一条毯子、多等一天——把动物也“当人看”的那个形容词就是 humane",
    "examples": [
      {
        "en": "The shelter campaigns for humane conditions on the farms that supply its partner stores.",
        "zh": "这家收容所倡导在其合作商店的供货农场推行人道饲养条件。"
      }
    ],
    "collocations": [
      "humane treatment",
      "a humane alternative",
      "humane conditions"
    ],
    "synonyms": [
      "compassionate",
      "merciful"
    ],
    "antonyms": [
      "cruel",
      "brutal"
    ],
    "cognates": [
      "ad hominem",
      "hominid",
      "humanity",
      "homicide"
    ],
    "irregularities": [
      "root-teaching-required：humane 是 homin 根 B2 锚点，也是“把人当人”最直接的落点——human(人) + 静默 -e 使形容词与名词 human 区分开，学生掌握后可与 humanity(人性) 对照“性质 vs 做法”，并理解 humanitarian(人道主义的) 同源。",
      "正字法：humane 末尾的 -e 是十六世纪为区分形容词与名词 human 而加的静默字母，不是词素；拆解因此只标 human- 一个词素，不硬拆出后缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'humane'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|humain}}, {{m|enm|humayne}}, from {{der|en|fro|humain}}, {{m|fro|umain}}, from {{der|en|la|hūmānus}}, from {{der|en|la|homō|t=man}}. Cognate with {{cog|ang|guma|t=man}}, whence the ''groom'' in {{cog|en|bridegroom}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/humane",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "homicide",
    "surface": "homicide",
    "ipa": {
      "uk": "/ˈhɒm.ɪˌsaɪ̯d/",
      "us": "/ˈhɑ.məˌsaɪ̯d/"
    },
    "pos": "n",
    "rootIds": [
      "homin"
    ],
    "cefr": "B2",
    "frequencyRank": 8000,
    "difficulty": 2,
    "gloss": "凶杀；杀人（罪）",
    "decomposition": [
      {
        "form": "homi",
        "lemma": "homo / hominis（人）",
        "type": "root",
        "lang": "latin",
        "coreImage": "人类·众人"
      },
      {
        "form": "cide",
        "lemma": "-cīdium（杀）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "杀·砍"
      }
    ],
    "morphemeGloss": "homi-(人) + -cide(杀，来自 caedō)：夺走一个人的生命 → 凶杀、杀人罪",
    "mnemonic": "homi(人) + cide(杀，同 suicide/regicide 的尾巴)：把“人”和“杀”拼在一起，就是新闻标题里最冷的一个词——homicide",
    "examples": [
      {
        "en": "The inquiry ruled the death a homicide, though the weapon was never recovered.",
        "zh": "调查认定这起死亡为凶杀，尽管凶器始终未被找到。"
      }
    ],
    "collocations": [
      "a case of homicide",
      "manslaughter and homicide",
      "vehicular homicide"
    ],
    "synonyms": [
      "murder",
      "killing"
    ],
    "cognates": [
      "ad hominem",
      "hominid",
      "humanity",
      "humane"
    ],
    "irregularities": [
      "root-teaching-required：homicide 是 homin 根 B2 锚点——homi(人) + -cide(杀) 把“凶杀”拆成最直白的“杀人”，学生掌握 -cide 后可横向迁移 suicide(自杀)、regicide(弑君)、genocide(种族灭绝)，homin 根由此获得一个无法忽视的记忆点。",
      "词干缩略：homicide 的 homi- 是 homo/hominis 在 -cide 前的缩略形（n 在 c 前脱落），与 hominid 的 homin- 同源，教学时不另立新词根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homicide'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fro|homicide}}, from {{der|en|la|homicīda|t=man-slayer}} and {{m|la|homicīdium|t=manslaughter}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/homicide",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oocyte",
    "surface": "oocyte",
    "ipa": {
      "uk": "/ˈəʊəsaɪt/",
      "us": "/ˈoʊəsaɪt/"
    },
    "pos": "n",
    "rootIds": [
      "oo"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 3,
    "gloss": "卵母细胞",
    "decomposition": [
      {
        "form": "oo",
        "lemma": "ᾠόν（卵）",
        "type": "root",
        "lang": "greek",
        "coreImage": "卵·蛋"
      },
      {
        "form": "cyte",
        "lemma": "-κύτος（细胞）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "细胞·小体"
      }
    ],
    "morphemeGloss": "oo-(卵) + -cyte(细胞)：处于发育中的卵细胞 → 卵母细胞",
    "mnemonic": "oo(卵) + cyte(细胞)：显微镜下那颗还没排卵、正在长大换装的“卵细胞”，名字就叫 oocyte",
    "examples": [
      {
        "en": "Under the lens, a primary oocyte is ringed by a translucent halo of follicle cells.",
        "zh": "镜头下，一颗初级卵母细胞被一圈半透明的卵泡细胞环绕。"
      }
    ],
    "collocations": [
      "a primary oocyte",
      "immature oocyte",
      "oocyte donation"
    ],
    "synonyms": [
      "egg cell"
    ],
    "cognates": [
      "oogenesis",
      "oocyst",
      "oology",
      "ootheca"
    ],
    "irregularities": [
      "同域异根：oo- 来自希腊 ᾠόν（ōon 卵），与拉丁 ovum 的 ov-（见 ov 根）共享“卵”语义域但词源不同；本词只归 oo 根，拼写以 oo- 开头。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oocyte'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|oo-|-cyte|tree=1}}\nFrom {{confix|en|oo|cyte}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/oocyte",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oogenesis",
    "surface": "oogenesis",
    "ipa": {
      "uk": "/ˈoʊ.oʊ.d͡ʒɛn.ə.sɪs/",
      "us": "/ˈoʊ.oʊ.d͡ʒɛn.ə.sɪs/"
    },
    "pos": "n",
    "rootIds": [
      "oo"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "卵子发生（卵细胞的形成过程）",
    "decomposition": [
      {
        "form": "oo",
        "lemma": "ᾠόν（卵）",
        "type": "root",
        "lang": "greek",
        "coreImage": "卵·蛋"
      },
      {
        "form": "genesis",
        "lemma": "-γένεσις（产生）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "产生·发生"
      }
    ],
    "morphemeGloss": "oo-(卵) + -genesis(产生)：卵细胞从无到有的形成过程 → 卵子发生",
    "mnemonic": "oo(卵) + genesis(产生，创世记 Genesis 的同款)：一颗卵从干细胞一路分化成能受精的卵子，这段“创世”就是 oogenesis",
    "examples": [
      {
        "en": "The paper traces the hormonal switches that trigger oogenesis in early spring.",
        "zh": "这篇论文追踪了初春触发卵子发生的激素开关。"
      }
    ],
    "collocations": [
      "the stages of oogenesis",
      "hormonal control of oogenesis",
      "oogenesis and ovulation"
    ],
    "synonyms": [
      "egg formation"
    ],
    "cognates": [
      "oocyte",
      "oocyst",
      "oology",
      "ootheca"
    ],
    "irregularities": [
      "后缀归属：-genesis 来自希腊 γένεσις「产生」，本词教学时作“产生”后缀讲，词根归属为 oo；与 gen 根（gignere 出生）语义相近但词源不同，不混归属。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oogenesis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|oo-|-genesis|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/oogenesis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oocyst",
    "surface": "oocyst",
    "ipa": {
      "uk": "/ˈəʊəsɪst/",
      "us": "/ˈəʊəsɪst/"
    },
    "pos": "n",
    "rootIds": [
      "oo"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "卵囊（某些原生动物卵外的囊状阶段）",
    "decomposition": [
      {
        "form": "oo",
        "lemma": "ᾠόν（卵）",
        "type": "root",
        "lang": "greek",
        "coreImage": "卵·蛋"
      },
      {
        "form": "cyst",
        "lemma": "-κύστις（囊）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "囊·包"
      }
    ],
    "morphemeGloss": "oo-(卵) + -cyst(囊)：被囊膜裹住的一颗卵 → 卵囊",
    "mnemonic": "oo(卵) + cyst(囊，bladder/cyst 的同款)：一颗卵给自己套上防水小气囊，在脏水里也能漂着旅行——oocyst",
    "examples": [
      {
        "en": "The outbreak was traced to an oocyst that survived chlorination in the pool.",
        "zh": "这次暴发被追溯到一颗在泳池氯化处理中存活下来的卵囊。"
      }
    ],
    "collocations": [
      "an infectious oocyst",
      "the oocyst wall",
      "sporulated oocysts"
    ],
    "synonyms": [
      "egg sac"
    ],
    "cognates": [
      "oocyte",
      "oogenesis",
      "oology",
      "ootheca"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oocyst'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{prefix|en|oo|cyst}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/oocyst",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oology",
    "surface": "oology",
    "ipa": {
      "uk": "/əʊ̯ˈ(w)ɒləd͡ʒi/",
      "us": "/oʊ̯ˈ(w)ɑləd͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "oo"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "鸟卵学；研究鸟卵的学问",
    "decomposition": [
      {
        "form": "oo",
        "lemma": "ᾠόν（卵）",
        "type": "root",
        "lang": "greek",
        "coreImage": "卵·蛋"
      },
      {
        "form": "logy",
        "lemma": "-λογία（…学）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "学科·研究"
      }
    ],
    "morphemeGloss": "oo-(卵) + -logy(学科)：专门研究鸟卵的学问 → 鸟卵学",
    "mnemonic": "oo(卵) + logy(学科)：维多利亚时代的绅士架着梯子数悬崖鸟蛋、在笔记本里画蛋斑——这门雅癖就叫 oology",
    "examples": [
      {
        "en": "Cliffside oology in the 1800s emptied so many nests that colonies never recovered.",
        "zh": "十九世纪在悬崖上收集鸟卵的活动掏空了太多鸟巢，以至于群落始终未能恢复。"
      }
    ],
    "collocations": [
      "Victorian oology",
      "oology collections",
      "the ethics of oology"
    ],
    "synonyms": [
      "egg science"
    ],
    "cognates": [
      "oocyte",
      "oogenesis",
      "oocyst",
      "ootheca"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n[[File:Shorebird Eggs in a Nest (935a12f0-1dd8-b71c-0754-7f4ee248e1bb).jpg|thumb|A [[nest#Noun|nest]] of [[egg#Noun|eggs]] [[lay#Verb|laid]] by a [[shorebird]] at the {{w|Cape Krusenstern National Monument}} in [[Alaska]], USA. Oology ({{senseno|en|hobby or practice}}), the [[practice#Verb|practice]] of [[collect#Verb|collecting]] such eggs, is now [[illegal#Adjective|illegal]] in many [[country|countries]] as it [[harm#Verb|harms]] [[wildlife]].]]\n\nFrom {{af|en|oo-<t:relating to eggs or ova><pos:prefix>|-logy<t:branch of learning or study of a subject><pos:suffix>}}. The word is cognate with {{cog|fr|oologie}}, {{cog|la-lat|ōologia}}.{{ref|name=OED|{{R:OED|oology|n|131615|June 2004}}}}{{ref|name=Lexico|{{R:Lexico|oology|n}}}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/oology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ootheca",
    "surface": "ootheca",
    "ipa": {
      "uk": "/əʊəˈθiːkə/",
      "us": "/əʊəˈθiːkə/"
    },
    "pos": "n",
    "rootIds": [
      "oo"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "卵鞘；昆虫产的硬壳卵囊",
    "decomposition": [
      {
        "form": "oo",
        "lemma": "ᾠόν（卵）",
        "type": "root",
        "lang": "greek",
        "coreImage": "卵·蛋"
      },
      {
        "form": "theca",
        "lemma": "-θήκη（鞘·匣）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "鞘·匣·容器"
      }
    ],
    "morphemeGloss": "oo-(卵) + -theca(鞘)：把一整窝卵装进的硬鞘 → 卵鞘",
    "mnemonic": "oo(卵) + theca(匣，植物孢蒴同款词尾)：螳螂在秋枝上挂出一只泡沫小匣子，来年春天幼虫破匣而出——那是 ootheca",
    "examples": [
      {
        "en": "Before the first frost, a praying mantis cements its papery ootheca to a sunlit stem.",
        "zh": "初霜前，一只螳螂把纸质的卵鞘粘在向阳的茎秆上。"
      }
    ],
    "collocations": [
      "a papery ootheca",
      "the ootheca hardens",
      "ootheca of a cockroach"
    ],
    "synonyms": [
      "egg case"
    ],
    "cognates": [
      "oocyte",
      "oogenesis",
      "oocyst",
      "oology"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ootheca'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|oo-<t:egg->|theca<t:sheath>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/ootheca",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "accresce",
    "surface": "accresce",
    "ipa": {
      "uk": "/əˈkrɛs/",
      "us": "/əˈkrɛs/"
    },
    "pos": "v",
    "rootIds": [
      "cresc"
    ],
    "cefr": "C2",
    "frequencyRank": 92000,
    "difficulty": 3,
    "gloss": "渐增；逐渐增大（正式语体不及物动词）",
    "decomposition": [
      {
        "form": "ac",
        "lemma": "ad-（朝向·加强）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向目标推进的生长"
      },
      {
        "form": "cresc",
        "lemma": "crescere（生长）",
        "type": "root",
        "lang": "latin",
        "coreImage": "生长·壮大"
      },
      {
        "form": "e",
        "lemma": "-e（动词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词收尾的落点"
      }
    ],
    "morphemeGloss": "ac-(朝向·加强) + cresc(生长) + -e(动词词尾)：使生长朝某个方向持续推进 → 渐增",
    "mnemonic": "温室水培槽里的生菜一夜冒出三层新叶，值班员看着刻度上的数字一路向上爬，说它正在 accresce",
    "examples": [
      {
        "en": "In the warm pond the lily pads accresce until the inlet is nearly hidden.",
        "zh": "在温暖的池塘里，睡莲叶片不断增大，直到入水口几乎被遮住。"
      }
    ],
    "collocations": [
      "pond accresce",
      "lily pads accresce",
      "algae accresce"
    ],
    "synonyms": [
      "increase",
      "grow",
      "swell"
    ],
    "antonyms": [
      "diminish",
      "contract"
    ],
    "cognates": [
      "accrescence",
      "accrescent",
      "crescendo",
      "crescent"
    ],
    "irregularities": [
      "正式不及物：accresce 描述数量、规模或程度持续上升，常与 in / into 连用，不接直接宾语；正式语体，日常表达多用 increase 或 grow。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'accresce'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la|accrescere}}. {{doublet|en|accrease}}. See {{m|en|accrue}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/accresce",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "accrescence",
    "surface": "accrescence",
    "ipa": {
      "uk": "/əˈkɹɛsəns/",
      "us": "/əˈkɹɛsəns/"
    },
    "pos": "n",
    "rootIds": [
      "cresc"
    ],
    "cefr": "C2",
    "frequencyRank": 96000,
    "difficulty": 3,
    "gloss": "逐渐增大的结果或过程；新增之物",
    "decomposition": [
      {
        "form": "ac",
        "lemma": "ad-（朝向·加强）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向目标推进的生长"
      },
      {
        "form": "cresc",
        "lemma": "crescere（生长）",
        "type": "root",
        "lang": "latin",
        "coreImage": "生长·壮大"
      },
      {
        "form": "ence",
        "lemma": "-entia（抽象名词）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "长出来的结果或过程"
      }
    ],
    "morphemeGloss": "ac-(朝向·加强) + cresc(生长) + -ence(抽象名词)：生长所形成的结果或过程 → 逐渐增大/新增之物",
    "mnemonic": "每年汛期后河滩上新淤出一块土地，像账本上多出的一行，那笔新增就是 accrescence",
    "examples": [
      {
        "en": "The sudden accrescence of algae in the warm pond eventually closed the inlet.",
        "zh": "温暖池塘里藻类的突然增大，最终把入水口堵住了。"
      }
    ],
    "collocations": [
      "sudden accrescence",
      "accrescence of algae",
      "annual accrescence"
    ],
    "synonyms": [
      "increase",
      "growth",
      "expansion"
    ],
    "antonyms": [
      "decline",
      "reduction"
    ],
    "cognates": [
      "accresce",
      "accrescent",
      "crescendo",
      "crescent"
    ],
    "irregularities": [
      "名词化：accrescence 把 accresce 的持续生长过程固定为“增长的过程或结果”，-ence 与 accrescent 的 -ent 共享同一拉丁分词词干。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'accrescence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la-lat|accrescentia}}. Compare {{cog|it|en|accrescente}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/accrescence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "accrescent",
    "surface": "accrescent",
    "ipa": {
      "uk": "/əˈkɹɛsənt/",
      "us": "/əˈkɹɛsənt/"
    },
    "pos": "adj",
    "rootIds": [
      "cresc"
    ],
    "cefr": "C2",
    "frequencyRank": 89000,
    "difficulty": 3,
    "gloss": "正在增大的；渐增的",
    "decomposition": [
      {
        "form": "ac",
        "lemma": "ad-（朝向·加强）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向目标推进的生长"
      },
      {
        "form": "cresc",
        "lemma": "crescere（生长）",
        "type": "root",
        "lang": "latin",
        "coreImage": "生长·壮大"
      },
      {
        "form": "ent",
        "lemma": "-ēns（正在…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在变大的形容词"
      }
    ],
    "morphemeGloss": "ac-(朝向·加强) + cresc(生长) + -ent(正在…的)：正朝着更大规模生长的 → 正在增大的",
    "mnemonic": "花苞在枝头一天天膨大，园丁用红线标记每天的直径，那颗还在变大的就是 accrescent bud",
    "examples": [
      {
        "en": "The accrescent deer population near the reservoir has outgrown the winter feed station.",
        "zh": "水库附近不断增大的鹿群，已经超出了冬季投喂站的承载能力。"
      }
    ],
    "collocations": [
      "accrescent moon",
      "accrescent bud",
      "accrescent population"
    ],
    "synonyms": [
      "growing",
      "increasing",
      "swelling"
    ],
    "antonyms": [
      "diminishing",
      "shrinking"
    ],
    "cognates": [
      "accresce",
      "accrescence",
      "crescendo",
      "crescent"
    ],
    "irregularities": [
      "分词后缀：-ent 表示“正在…的”，accrescent 与 accrescence 同源但一个是形容词、一个是名词；正式书面语常用。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'accrescent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|accrescens}}, {{m|la|accrescentis}}, present participle of {{m|la|accresco|accrescere}}, from {{m|la|ad}} + {{m|la|cresco|crescere|to grow}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/accrescent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "crescendo",
    "surface": "crescendo",
    "ipa": {
      "uk": "/kɹɪˈʃɛn.dəʊ/",
      "us": "/kɹɪˈʃɛn.doʊ/"
    },
    "pos": "n",
    "rootIds": [
      "cresc"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "（音乐）渐强；（事件、情绪）逐步升级的高潮/顶点",
    "decomposition": [
      {
        "form": "cresc",
        "lemma": "crescere（生长）",
        "type": "root",
        "lang": "latin",
        "coreImage": "生长·壮大"
      },
      {
        "form": "endo",
        "lemma": "-endo（意大利语动名词式）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "逐步推进的音乐行进"
      }
    ],
    "morphemeGloss": "cresc(生长) + -endo(渐进的动名词式)：像生长一样逐步增强的音乐进程 → 渐强；引申为逐步升级的高潮/顶点",
    "mnemonic": "雷雨从远处闷响推到头顶炸开，定音鼓也一路加紧，整段音乐被推上 crescendo",
    "examples": [
      {
        "en": "The timpani rose to a thunderous crescendo before the curtain opened.",
        "zh": "幕布拉开前，定音鼓一路增强，推向雷鸣般的高潮。"
      }
    ],
    "collocations": [
      "rise to a crescendo",
      "a dramatic crescendo",
      "an orchestral crescendo"
    ],
    "synonyms": [
      "climax",
      "culmination",
      "peak"
    ],
    "antonyms": [
      "diminuendo"
    ],
    "cognates": [
      "accresce",
      "accrescence",
      "accrescent",
      "crescent"
    ],
    "irregularities": [
      "语义双层：crescendo 既指音乐力度的渐强过程，也指事件或情绪步步逼近的高潮；作“高潮”时常与 reach / build to 搭配。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'crescendo'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ḱer- (grow)}}\n{{bor+|en|it|crescendo}}, [[gerund]] of {{m|it|crescere||to grow, to increase}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/crescendo",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "crescent",
    "surface": "crescent",
    "ipa": {
      "uk": "/ˈkɹɛz.ənt/",
      "us": "/ˈkɹɛs.ənt/"
    },
    "pos": "n",
    "rootIds": [
      "cresc"
    ],
    "cefr": "C1",
    "frequencyRank": 13000,
    "difficulty": 2,
    "gloss": "新月；月牙；新月形之物",
    "decomposition": [
      {
        "form": "cresc",
        "lemma": "crescere（生长）",
        "type": "root",
        "lang": "latin",
        "coreImage": "生长·壮大"
      },
      {
        "form": "ent",
        "lemma": "-ēns（正在…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在生长的月牙"
      }
    ],
    "morphemeGloss": "cresc(生长) + -ent(正在…的)：被想象为正在长大的月亮形状 → 新月/月牙；也泛指新月形之物",
    "mnemonic": "天边的月牙像被夜色削了一刀的银币，第二天又长出一点，古人把这正在长大的月亮叫 crescent",
    "examples": [
      {
        "en": "A thin crescent hung above the harbor like a bent silver nail.",
        "zh": "一弯细月挂在港口上空，像一枚弯曲的银钉。"
      }
    ],
    "collocations": [
      "a crescent moon",
      "a thin crescent",
      "a silver crescent"
    ],
    "synonyms": [
      "new moon",
      "lunar crescent"
    ],
    "antonyms": [
      "full moon"
    ],
    "cognates": [
      "accresce",
      "accrescence",
      "accrescent",
      "crescendo"
    ],
    "irregularities": [
      "词形联想：crescent 源自拉丁现在分词 crēscēns（正在生长的），古罗马人把月初由缺转盈的月亮理解为“正在长大的月牙”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'crescent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:cressaunt|tree=1}}\n{{root|en|ine-pro|*ḱer- (grow)}}\nFrom {{inh|en|enm|cressaunt}}, from {{der|en|xno|cressaunt}} and {{der|en|fro|creissant||crescent of the moon}} (French {{m|fr|croissant}}), from {{der|en|la|crēscēns}}, present active participle of {{m|la|crēscō||arise, thrive}}, from {{der|en|ine-pro|*ḱer-|*ḱreh₁-|to grow}}. See Old Armenian {{m|xcl|սերիմ||be born}} and {{m|xcl|սերեմ||bring forth}}, Ancient Greek {{m|grc|κόρη||girl}} and {{m|grc|κούρος||boy}}, Latin {{m|la|creāre||produce, create, bring forth}} and {{m|la|Ceres||goddess of agriculture}}. {{doublet|en|croissant}}.\n\nThe pronunciation with {{IPAchar|/z/}} is a comparatively recent innovation due to the influence of words such as {{m|en|pheasant}} and {{m|en|present}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/crescent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "nutrition",
    "surface": "nutrition",
    "ipa": {
      "uk": "/njuːˈtɹɪʃ.ən/",
      "us": "/nuˈtɹɪʃ.ən/"
    },
    "pos": "n",
    "rootIds": [
      "nutri"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "营养；营养学",
    "decomposition": [
      {
        "form": "nutri",
        "lemma": "nutrio（养育·滋养）",
        "type": "root",
        "lang": "latin",
        "coreImage": "养育·滋养"
      },
      {
        "form": "tion",
        "lemma": "-tiō（行为·结果）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "nutri-(滋养) + -tion(行为·结果)：滋养身体的过程与内容 → 营养",
    "mnemonic": "nutri(滋养) + tion(...的过程)：一日三餐被身体拆解、吸收、送到细胞的过程，就是 nutrition",
    "examples": [
      {
        "en": "The clinic offers free nutrition counselling for expectant mothers.",
        "zh": "这家诊所为准妈妈提供免费营养咨询。"
      }
    ],
    "collocations": [
      "balanced nutrition",
      "nutrition counselling",
      "human nutrition"
    ],
    "synonyms": [
      "nourishment",
      "diet"
    ],
    "antonyms": [
      "malnutrition"
    ],
    "cognates": [
      "nutritious",
      "nutrient",
      "nutritional",
      "malnutrition"
    ],
    "irregularities": [
      "root-teaching-required：nutrition 是 nutri 根最日常的 B2 锚点——nutri(滋养) + -tion(过程) 把“营养”讲成“滋养的过程”，学生由此能直接理解 nutritious(滋养的)、nutrient(滋养物) 与 malnutrition(滋养不足)，整根词族围绕一个动作展开。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutrition'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|frm|nutrition}}, from {{der|en|fro|nutricion}}, from {{der|en|la|nutritio}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/nutrition",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "nutritious",
    "surface": "nutritious",
    "ipa": {
      "uk": "/njuːˈtɹɪʃəs/",
      "us": "/nuːˈtɹɪʃəs/"
    },
    "pos": "adj",
    "rootIds": [
      "nutri"
    ],
    "cefr": "B2",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "有营养的；滋养的",
    "decomposition": [
      {
        "form": "nutri",
        "lemma": "nutrio（养育·滋养）",
        "type": "root",
        "lang": "latin",
        "coreImage": "养育·滋养"
      },
      {
        "form": "tious",
        "lemma": "-tiōsus（充满…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满…性质的形容词"
      }
    ],
    "morphemeGloss": "nutri-(滋养) + -tious(充满…的)：充满滋养成分的 → 有营养的",
    "mnemonic": "nutri(滋养) + tious(...的)：食堂阿姨往你餐盘里多舀一勺西兰花，那个动作的形容词就是 nutritious",
    "examples": [
      {
        "en": "A nutritious breakfast kept the hikers going until the next mountain hut.",
        "zh": "一顿营养丰富的早餐让徒步者撑到了下一个山间小屋。"
      }
    ],
    "collocations": [
      "a nutritious meal",
      "nutritious food",
      "cheap and nutritious"
    ],
    "synonyms": [
      "nourishing",
      "wholesome"
    ],
    "antonyms": [
      "unwholesome"
    ],
    "cognates": [
      "nutrition",
      "nutrient",
      "nutritional",
      "malnutrition"
    ],
    "irregularities": [
      "root-teaching-required：nutritious 是 nutri 根 B2 形容词锚点——把“有营养”讲成 nutri(滋养) + -tious(充满…的)，学生可与 nutrition(滋养的过程) 对照“过程 vs 性质”，再迁移到 nutrient(被滋养的东西)。",
      "后缀形变：-tious 是拉丁 -tiōsus 在英语中的缩略形，与 -tion 共享 tiō 词干，教学时并列展示，不另立后缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutritious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*(s)neh₂-}}\n{{lbor|en|la|nūtrītius}}, from {{l|la|nūtrītus}}, from {{l|la|nūtrīre}}.<ref>{{R:OED Online|pos=adj|id=1180704023}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/nutritious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "nutrient",
    "surface": "nutrient",
    "ipa": {
      "uk": "/ˈnjuː.tɹi.ənt/",
      "us": "/ˈnuː.tɹi.ənt/"
    },
    "pos": "n",
    "rootIds": [
      "nutri"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 2,
    "gloss": "营养素；滋养物",
    "decomposition": [
      {
        "form": "nutri",
        "lemma": "nutrio（养育·滋养）",
        "type": "root",
        "lang": "latin",
        "coreImage": "养育·滋养"
      },
      {
        "form": "ent",
        "lemma": "-ēns（…的东西）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在…的东西"
      }
    ],
    "morphemeGloss": "nutri-(滋养) + -ent(...的东西)：身体用来滋养自己的东西 → 营养素",
    "mnemonic": "nutri(滋养) + ent(...的物质)：维生素、蛋白质、矿物质在成分表上排队等你点名——它们统称 nutrient",
    "examples": [
      {
        "en": "Each tablet delivers the same nutrient profile as a full serving of greens.",
        "zh": "每片药片提供的营养成分与一份足量蔬菜相同。"
      }
    ],
    "collocations": [
      "an essential nutrient",
      "key nutrients",
      "nutrient-rich soil"
    ],
    "synonyms": [
      "nourishment",
      "food substance"
    ],
    "cognates": [
      "nutrition",
      "nutritious",
      "nutritional",
      "malnutrition"
    ],
    "irregularities": [
      "root-teaching-required：nutrient 是 nutri 根 B2 名词锚点——nutri(滋养) + -ent(...的东西) 把抽象“营养”落到“被身体用来滋养的物质”，学生掌握后可与 nutritious(滋养的) 形成“物 vs 性质”对照，避免把两个词当近义词混用。",
      "词性层次：nutrient 只作名词，其形容词形 nutrient-rich 才承担“富含营养的”，教学时不与 nutritious 互换。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutrient'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*(s)neh₂-}}\nBorrowed from {{bor|en|la|nūtriēns}}, present participle of {{m|la|nūtriō||to suckle, nourish, foster}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/nutrient",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "nutritional",
    "surface": "nutritional",
    "ipa": {
      "uk": "/njuːˈtɹɪʃ.ə.nəl/",
      "us": "/nuˈtɹɪʃ.ə.nəl/"
    },
    "pos": "adj",
    "rootIds": [
      "nutri"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "营养的；有关营养的",
    "decomposition": [
      {
        "form": "nutri",
        "lemma": "nutrio（养育·滋养）",
        "type": "root",
        "lang": "latin",
        "coreImage": "养育·滋养"
      },
      {
        "form": "tional",
        "lemma": "-tiōnālis（…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的形容词"
      }
    ],
    "morphemeGloss": "nutri-(滋养) + -tional(与…有关的)：与营养有关的 → 营养的",
    "mnemonic": "nutri(滋养) + tional(...的)：体检报告上“nutritional status 营养状况”那一栏，医生看的是你长期滋养的账本",
    "examples": [
      {
        "en": "Nutritional labels rarely tell you how much of each vitamin survives cooking.",
        "zh": "营养标签很少告诉你每种维生素在烹饪后还剩下多少。"
      }
    ],
    "collocations": [
      "nutritional value",
      "nutritional deficiencies",
      "nutritional status"
    ],
    "synonyms": [
      "dietary"
    ],
    "cognates": [
      "nutrition",
      "nutritious",
      "nutrient",
      "malnutrition"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutritional'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|nutrition|-al<id:adjectival suffix>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/nutritional",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "malnutrition",
    "surface": "malnutrition",
    "ipa": {
      "uk": "/ˌmæl.nuˈtɹɪʃ.ən/",
      "us": "/ˌmæl.nuˈtɹɪʃ.ən/"
    },
    "pos": "n",
    "rootIds": [
      "nutri"
    ],
    "cefr": "B2",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "营养不良",
    "decomposition": [
      {
        "form": "mal",
        "lemma": "mal-（坏）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "坏·不良"
      },
      {
        "form": "nutri",
        "lemma": "nutrio（养育·滋养）",
        "type": "root",
        "lang": "latin",
        "coreImage": "养育·滋养"
      },
      {
        "form": "tion",
        "lemma": "-tiō（行为·结果）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "mal-(坏) + nutri(滋养) + -tion(状态)：滋养处于坏的状态 → 营养不良",
    "mnemonic": "mal(坏) + nutri(滋养)：餐桌上不是没饭，而是长期只有白粥没有蛋白质——身体“滋养”出了故障，就是 malnutrition",
    "examples": [
      {
        "en": "The famine left a generation of children with stunting from chronic malnutrition.",
        "zh": "这场饥荒让一代儿童因长期营养不良而发育迟缓。"
      }
    ],
    "collocations": [
      "chronic malnutrition",
      "childhood malnutrition",
      "severe acute malnutrition"
    ],
    "synonyms": [
      "undernourishment",
      "starvation"
    ],
    "cognates": [
      "nutrition",
      "nutritious",
      "nutrient",
      "nutritional"
    ],
    "irregularities": [
      "root-teaching-required：malnutrition 是 nutri 根 B2 锚点，也是 mal- 前缀的直观教具——mal(坏) + nutri(滋养) + -tion(状态) 直接译成“坏的营养”，学生掌握后可横向迁移 malfunction、malpractice、malice，同时反向巩固 nutrition。",
      "前缀分工：mal- 在本词否定“滋养”的质量而非方向，与 mal-(坏) 家族同源；教学时与 nutrition 并列对照，不另立前缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'malnutrition'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|mal-|nutrition|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/malnutrition",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oval",
    "surface": "oval",
    "ipa": {
      "uk": "/ˈəʊvəl/",
      "us": "/ˈoʊvəl/"
    },
    "pos": "adj",
    "rootIds": [
      "ov"
    ],
    "cefr": "B2",
    "frequencyRank": 8000,
    "difficulty": 1,
    "gloss": "卵形的；椭圆形的",
    "decomposition": [
      {
        "form": "ov",
        "lemma": "ovum（卵）",
        "type": "root",
        "lang": "latin",
        "coreImage": "鸟卵·蛋"
      },
      {
        "form": "al",
        "lemma": "-ālis（…形状的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有…形状的"
      }
    ],
    "morphemeGloss": "ov-(卵) + -al(...形状的)：像卵一样的形状 → 卵形的、椭圆形的",
    "mnemonic": "ov(卵) + al(...形状的)：把一颗鸡蛋横放在桌上，它那头略尖、身略宽的轮廓，就是 oval",
    "examples": [
      {
        "en": "The architect softened the courtyard with an oval pool at its centre.",
        "zh": "建筑师用庭院中央一座椭圆形水池柔化了整个空间。"
      }
    ],
    "collocations": [
      "an oval mirror",
      "an oval face",
      "the Oval Office"
    ],
    "synonyms": [
      "elliptical",
      "egg-shaped"
    ],
    "antonyms": [
      "angular",
      "square"
    ],
    "cognates": [
      "ovary",
      "oviduct",
      "ovulation",
      "ovum"
    ],
    "irregularities": [
      "root-teaching-required：oval 是 ov 根 B2 锚点——ov(卵) + -al(...形状的) 把“椭圆”讲成“像卵的形状”，学生一眼建立形状与词根的联系，再迁移到 ovary(储卵的器官)、oviduct(输卵的管道) 时仍能回到“卵”这一意象。",
      "词义收敛：oval 常指宽窄不等的椭圆形，严格数学意义的 ellipse 另有其词；本台账取日常“卵形的、椭圆形的”。与希腊 oo-（ᾠόν）同义不同源，本词只归 ov 根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oval'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la-lat:ōvālis<id:egg->|tree=1}}\nFrom {{der|en|la-lat|ōvālis}}, from {{m|la|ōvum}}; cognate with French and Italian {{m|fr|ovale}}, {{cog|nl|ovaal}}. From 1570.",
      "sourceUrl": "https://en.wiktionary.org/wiki/oval",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ovary",
    "surface": "ovary",
    "ipa": {
      "uk": "/ˈəʊvəɹi/",
      "us": "/ˈoʊvəɹi/"
    },
    "pos": "n",
    "rootIds": [
      "ov"
    ],
    "cefr": "B2",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "卵巢",
    "decomposition": [
      {
        "form": "ov",
        "lemma": "ovum（卵）",
        "type": "root",
        "lang": "latin",
        "coreImage": "鸟卵·蛋"
      },
      {
        "form": "ary",
        "lemma": "-ārium（…的器官·场所）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的器官"
      }
    ],
    "morphemeGloss": "ov-(卵) + -ary(...的器官)：储存并产出卵的器官 → 卵巢",
    "mnemonic": "ov(卵) + ary(...的器官)：身体里那对藏着“卵的仓库”，就是 ovary——超市把蛋放在冷藏区，身体把它放在盆腔里",
    "examples": [
      {
        "en": "The scan showed a cyst forming on her left ovary.",
        "zh": "扫描显示她的左侧卵巢上正在形成一个囊肿。"
      }
    ],
    "collocations": [
      "the left ovary",
      "function of the ovary",
      "an ovary cyst"
    ],
    "synonyms": [
      "female gonad"
    ],
    "cognates": [
      "oval",
      "oviduct",
      "ovulation",
      "ovum"
    ],
    "irregularities": [
      "root-teaching-required：ovary 是 ov 根 B2 锚点——ov(卵) + -ary(...的器官) 把“卵巢”讲成“装卵的器官”，学生由此能理解 oviduct(卵走的管道) 与 ovulation(排卵) 共用同一“卵”的意象。",
      "同域异根区分：ovary 来自拉丁 ovum（卵），与希腊语源的 oocyte/oology 的 oo-（ᾠόν 卵）语义相同但词源不同，本词只归 ov 根，不与 oo 根混。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ovary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la-new|ovarium}}, from {{der|en|la-med|ovaria||bird ovary}}, from {{der|en|la|ovum||egg}}. {{doublet|en|ovarium}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/ovary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "oviduct",
    "surface": "oviduct",
    "ipa": {
      "uk": "/ˈɒvɪdʌkt/",
      "us": "/ˈɒvɪdʌkt/"
    },
    "pos": "n",
    "rootIds": [
      "ov"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 3,
    "gloss": "输卵管",
    "decomposition": [
      {
        "form": "ov",
        "lemma": "ovum（卵）",
        "type": "root",
        "lang": "latin",
        "coreImage": "鸟卵·蛋"
      },
      {
        "form": "i",
        "lemma": "-i-（连接元音）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "连接词干"
      },
      {
        "form": "duct",
        "lemma": "dūcere（引导·输送）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "引导·输送"
      }
    ],
    "morphemeGloss": "ov-(卵) + -i-(连接) + -duct(输送)：把卵向子宫方向输送的管道 → 输卵管",
    "mnemonic": "ov(卵) + duct(输送，同 conduct/induct 的尾巴)：卵巢发货、子宫收货，中间那条物流专线就是 oviduct",
    "examples": [
      {
        "en": "The fertilised egg travels down the oviduct before implanting in the uterus.",
        "zh": "受精卵沿输卵管下行，随后在子宫内着床。"
      }
    ],
    "collocations": [
      "the left oviduct",
      "blockage of the oviduct",
      "oviduct in birds"
    ],
    "synonyms": [
      "fallopian tube"
    ],
    "cognates": [
      "oval",
      "ovary",
      "ovulation",
      "ovum"
    ],
    "irregularities": [
      "词素分工：-duct 来自 dūcere「引导、输送」，在 oviduct 中作“输送”后缀讲；词根归属仍是 ov，教学时不与 duct 根（conduct/induction）混归属。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oviduct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|la-new|ōviductus}}. {{surf|en|ovi-<id:ovum>|-duct}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/oviduct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ovulation",
    "surface": "ovulation",
    "ipa": {
      "uk": "/ɒvjʊˈleɪʃ(ə)n/",
      "us": "/ɑvjəˈleɪʃ(ə)n/"
    },
    "pos": "n",
    "rootIds": [
      "ov"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "排卵",
    "decomposition": [
      {
        "form": "ov",
        "lemma": "ovum（卵）",
        "type": "root",
        "lang": "latin",
        "coreImage": "鸟卵·蛋"
      },
      {
        "form": "ulation",
        "lemma": "-ulātiō（…的行为过程）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·过程名词"
      }
    ],
    "morphemeGloss": "ov-(卵) + -ulation(...的行为过程)：把卵从卵巢里排出的过程 → 排卵",
    "mnemonic": "ov(卵) + ulation(...的过程)：每月一次，卵巢把一颗成熟卵子“发货出库”——物流启动那一刻就是 ovulation",
    "examples": [
      {
        "en": "Tracking basal temperature is one way to estimate when ovulation has occurred.",
        "zh": "追踪基础体温是估算排卵何时发生的一种方法。"
      }
    ],
    "collocations": [
      "induce ovulation",
      "the ovulation cycle",
      "signs of ovulation"
    ],
    "synonyms": [
      "egg release"
    ],
    "cognates": [
      "oval",
      "ovary",
      "oviduct",
      "ovum"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ovulation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|ovulate|-ion|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/ovulation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ovum",
    "surface": "ovum",
    "ipa": {
      "uk": "/ˈəʊ̯.vəm/",
      "us": "/ˈoʊ̯.vəm/"
    },
    "pos": "n",
    "rootIds": [
      "ov"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 3,
    "gloss": "卵子；卵细胞",
    "decomposition": [
      {
        "form": "ovum",
        "lemma": "ovum（卵）",
        "type": "root",
        "lang": "latin",
        "coreImage": "鸟卵·蛋"
      }
    ],
    "morphemeGloss": "ovum 即本根原形：拉丁语的“卵” → 卵子、卵细胞",
    "mnemonic": "ovum 就是词根本尊：生物课本里“卵”那个拉丁名字——一个 ovum 里装着整只鸡的蓝图",
    "examples": [
      {
        "en": "A single ovum is released each cycle, while millions of sperm compete to reach it.",
        "zh": "每个周期只释放一颗卵子，而数百万精子争着与之相遇。"
      }
    ],
    "collocations": [
      "a mature ovum",
      "the human ovum",
      "ovum and sperm"
    ],
    "synonyms": [
      "egg cell"
    ],
    "cognates": [
      "oval",
      "ovary",
      "oviduct",
      "ovulation"
    ],
    "irregularities": [
      "词根本尊：ovum 即 ov 根 originForm，单数主格；复数 ova 为拉丁第三变格，教学时把 ova 一并带出。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ovum'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|id=gamete|:bor|la:ōvum<id:egg>}}\n{{bor+|en|la|ōvum||egg}}. {{doublet|en|egg|ey|huevo|oeuf}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/ovum",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-ad hominem",
    "type": "meaning-mcq",
    "wordIds": [
      "ad hominem"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ad hominem",
    "options": [
      "仁慈的；人道的",
      "（论证）诉诸人身地；针对人而非观点地",
      "人性；人道（精神）",
      "凶杀；杀人（罪）"
    ],
    "optionWordIds": [
      "humane",
      "ad hominem",
      "humanity",
      "homicide"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-ad hominem",
    "type": "spell",
    "wordIds": [
      "ad hominem"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（论证）诉诸人身地；针对人而非观点地",
    "rootHint": "homin = 人类·众人",
    "accepted": [
      "ad hominem"
    ]
  },
  {
    "id": "cloze-homin-ad hominem",
    "type": "cloze",
    "wordIds": [
      "ad hominem"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The minister responded ______ to the audit, attacking the auditors rather than the figures.",
    "requiredPos": "adv",
    "correctWordId": "ad hominem",
    "options": [
      "hominid",
      "humanity",
      "humane",
      "ad hominem"
    ]
  },
  {
    "id": "mcq-hominid",
    "type": "meaning-mcq",
    "wordIds": [
      "hominid"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hominid",
    "options": [
      "仁慈的；人道的",
      "凶杀；杀人（罪）",
      "（论证）诉诸人身地；针对人而非观点地",
      "人科动物（含人类与大猿的科）"
    ],
    "optionWordIds": [
      "humane",
      "homicide",
      "ad hominem",
      "hominid"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-hominid",
    "type": "spell",
    "wordIds": [
      "hominid"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "人科动物（含人类与大猿的科）",
    "rootHint": "homin = 人类·众人",
    "accepted": [
      "hominid"
    ]
  },
  {
    "id": "cloze-homin-hominid",
    "type": "cloze",
    "wordIds": [
      "hominid"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The skull’s brow ridge suggests a ______ that stood roughly shoulder-high to an adult.",
    "requiredPos": "n",
    "correctWordId": "hominid",
    "options": [
      "ad hominem",
      "loquacious",
      "humane",
      "hominid"
    ]
  },
  {
    "id": "mcq-humanity",
    "type": "meaning-mcq",
    "wordIds": [
      "humanity"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "humanity",
    "options": [
      "（论证）诉诸人身地；针对人而非观点地",
      "人性；人道（精神）",
      "凶杀；杀人（罪）",
      "人科动物（含人类与大猿的科）"
    ],
    "optionWordIds": [
      "ad hominem",
      "humanity",
      "homicide",
      "hominid"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-humanity",
    "type": "spell",
    "wordIds": [
      "humanity"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "人性；人道（精神）",
    "rootHint": "homin = 人类·众人",
    "accepted": [
      "humanity"
    ]
  },
  {
    "id": "cloze-homin-humanity",
    "type": "cloze",
    "wordIds": [
      "humanity"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Aid workers who treat every patient with dignity are showing ______ under pressure.",
    "requiredPos": "n",
    "correctWordId": "humanity",
    "options": [
      "humanity",
      "resilient",
      "humane",
      "ad hominem"
    ]
  },
  {
    "id": "mcq-humane",
    "type": "meaning-mcq",
    "wordIds": [
      "humane"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "humane",
    "options": [
      "人科动物（含人类与大猿的科）",
      "人性；人道（精神）",
      "凶杀；杀人（罪）",
      "仁慈的；人道的"
    ],
    "optionWordIds": [
      "hominid",
      "humanity",
      "homicide",
      "humane"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-humane",
    "type": "spell",
    "wordIds": [
      "humane"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "仁慈的；人道的",
    "rootHint": "homin = 人类·众人",
    "accepted": [
      "humane"
    ]
  },
  {
    "id": "cloze-homin-humane",
    "type": "cloze",
    "wordIds": [
      "humane"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The charity campaigns for ______ treatment of animals raised for meat.",
    "requiredPos": "adj",
    "correctWordId": "humane",
    "options": [
      "humane",
      "homicide",
      "hominid",
      "ad hominem"
    ]
  },
  {
    "id": "mcq-homicide",
    "type": "meaning-mcq",
    "wordIds": [
      "homicide"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "homicide",
    "options": [
      "人科动物（含人类与大猿的科）",
      "凶杀；杀人（罪）",
      "仁慈的；人道的",
      "人性；人道（精神）"
    ],
    "optionWordIds": [
      "hominid",
      "homicide",
      "humane",
      "humanity"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-homicide",
    "type": "spell",
    "wordIds": [
      "homicide"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "凶杀；杀人（罪）",
    "rootHint": "homin = 人类·众人",
    "accepted": [
      "homicide"
    ]
  },
  {
    "id": "cloze-homin-homicide",
    "type": "cloze",
    "wordIds": [
      "homicide"
    ],
    "rootIds": [
      "homin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The coroner reclassified the death as ______ once the toxicology report came back.",
    "requiredPos": "n",
    "correctWordId": "homicide",
    "options": [
      "humane",
      "intend",
      "homicide",
      "ad hominem"
    ]
  },
  {
    "id": "mm-homin",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "homin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'homin' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "homin",
    "options": [
      "驱动·作为",
      "做·制造",
      "人类·众人",
      "牛角·号角"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-oocyte",
    "type": "meaning-mcq",
    "wordIds": [
      "oocyte"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oocyte",
    "options": [
      "鸟卵学；研究鸟卵的学问",
      "卵母细胞",
      "卵囊（某些原生动物卵外的囊状阶段）",
      "卵鞘；昆虫产的硬壳卵囊"
    ],
    "optionWordIds": [
      "oology",
      "oocyte",
      "oocyst",
      "ootheca"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-oocyte",
    "type": "spell",
    "wordIds": [
      "oocyte"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "卵母细胞",
    "rootHint": "oo = 卵·蛋",
    "accepted": [
      "oocyte"
    ]
  },
  {
    "id": "cloze-oo-oocyte",
    "type": "cloze",
    "wordIds": [
      "oocyte"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Each ______ sits inside a fluid-filled follicle, ringed by a thin layer of supporting cells.",
    "requiredPos": "n",
    "correctWordId": "oocyte",
    "options": [
      "collegial",
      "proficient",
      "oocyte",
      "dominate"
    ]
  },
  {
    "id": "mcq-oogenesis",
    "type": "meaning-mcq",
    "wordIds": [
      "oogenesis"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oogenesis",
    "options": [
      "鸟卵学；研究鸟卵的学问",
      "卵鞘；昆虫产的硬壳卵囊",
      "卵囊（某些原生动物卵外的囊状阶段）",
      "卵子发生（卵细胞的形成过程）"
    ],
    "optionWordIds": [
      "oology",
      "ootheca",
      "oocyst",
      "oogenesis"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-oogenesis",
    "type": "spell",
    "wordIds": [
      "oogenesis"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "卵子发生（卵细胞的形成过程）",
    "rootHint": "oo = 卵·蛋",
    "accepted": [
      "oogenesis"
    ]
  },
  {
    "id": "cloze-oo-oogenesis",
    "type": "cloze",
    "wordIds": [
      "oogenesis"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The embryo’s ______ begins long before the first egg cell is fully formed.",
    "requiredPos": "n",
    "correctWordId": "oogenesis",
    "options": [
      "translucent",
      "oogenesis",
      "malevolent",
      "interrupt"
    ]
  },
  {
    "id": "mcq-oocyst",
    "type": "meaning-mcq",
    "wordIds": [
      "oocyst"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oocyst",
    "options": [
      "鸟卵学；研究鸟卵的学问",
      "卵鞘；昆虫产的硬壳卵囊",
      "卵母细胞",
      "卵囊（某些原生动物卵外的囊状阶段）"
    ],
    "optionWordIds": [
      "oology",
      "ootheca",
      "oocyte",
      "oocyst"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-oocyst",
    "type": "spell",
    "wordIds": [
      "oocyst"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "卵囊（某些原生动物卵外的囊状阶段）",
    "rootHint": "oo = 卵·蛋",
    "accepted": [
      "oocyst"
    ]
  },
  {
    "id": "cloze-oo-oocyst",
    "type": "cloze",
    "wordIds": [
      "oocyst"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A single ______ can survive for weeks in damp soil until a host swallows it.",
    "requiredPos": "n",
    "correctWordId": "oocyst",
    "options": [
      "digest",
      "incredible",
      "oocyst",
      "verbose"
    ]
  },
  {
    "id": "mcq-oology",
    "type": "meaning-mcq",
    "wordIds": [
      "oology"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oology",
    "options": [
      "鸟卵学；研究鸟卵的学问",
      "卵鞘；昆虫产的硬壳卵囊",
      "卵囊（某些原生动物卵外的囊状阶段）",
      "卵子发生（卵细胞的形成过程）"
    ],
    "optionWordIds": [
      "oology",
      "ootheca",
      "oocyst",
      "oogenesis"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-oology",
    "type": "spell",
    "wordIds": [
      "oology"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "鸟卵学；研究鸟卵的学问",
    "rootHint": "oo = 卵·蛋",
    "accepted": [
      "oology"
    ]
  },
  {
    "id": "cloze-oo-oology",
    "type": "cloze",
    "wordIds": [
      "oology"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Nineteenth-century collectors nearly emptied the cliffs in their zeal for ______.",
    "requiredPos": "n",
    "correctWordId": "oology",
    "options": [
      "collegial",
      "oology",
      "planar",
      "superjacent"
    ]
  },
  {
    "id": "mcq-ootheca",
    "type": "meaning-mcq",
    "wordIds": [
      "ootheca"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ootheca",
    "options": [
      "卵子发生（卵细胞的形成过程）",
      "鸟卵学；研究鸟卵的学问",
      "卵囊（某些原生动物卵外的囊状阶段）",
      "卵鞘；昆虫产的硬壳卵囊"
    ],
    "optionWordIds": [
      "oogenesis",
      "oology",
      "oocyst",
      "ootheca"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-ootheca",
    "type": "spell",
    "wordIds": [
      "ootheca"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "卵鞘；昆虫产的硬壳卵囊",
    "rootHint": "oo = 卵·蛋",
    "accepted": [
      "ootheca"
    ]
  },
  {
    "id": "cloze-oo-ootheca",
    "type": "cloze",
    "wordIds": [
      "ootheca"
    ],
    "rootIds": [
      "oo"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The mantis glued a pale, foam-like ______ to the underside of a wooden beam.",
    "requiredPos": "n",
    "correctWordId": "ootheca",
    "options": [
      "inspire",
      "diploid",
      "establish",
      "ootheca"
    ]
  },
  {
    "id": "mm-oo",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "oo"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oo' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oo",
    "options": [
      "卵·蛋",
      "站立·立定",
      "梦境·幻象",
      "迟晚·滞后"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-accresce",
    "type": "meaning-mcq",
    "wordIds": [
      "accresce"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "accresce",
    "options": [
      "渐增；逐渐增大（正式语体不及物动词）",
      "逐渐增大的结果或过程；新增之物",
      "正在增大的；渐增的",
      "新月；月牙；新月形之物"
    ],
    "optionWordIds": [
      "accresce",
      "accrescence",
      "accrescent",
      "crescent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-accresce",
    "type": "spell",
    "wordIds": [
      "accresce"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "渐增；逐渐增大（正式语体不及物动词）",
    "rootHint": "cresc = 生长·壮大",
    "accepted": [
      "accresce"
    ]
  },
  {
    "id": "cloze-cresc-accresce",
    "type": "cloze",
    "wordIds": [
      "accresce"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "As the algae in the warm pond ______ beyond the inlet, staff install a second filter each spring.",
    "requiredPos": "v",
    "correctWordId": "accresce",
    "options": [
      "crescent",
      "accrescent",
      "accresce",
      "accrescence"
    ]
  },
  {
    "id": "mcq-accrescence",
    "type": "meaning-mcq",
    "wordIds": [
      "accrescence"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "accrescence",
    "options": [
      "（音乐）渐强；（事件、情绪）逐步升级的高潮/顶点",
      "逐渐增大的结果或过程；新增之物",
      "正在增大的；渐增的",
      "渐增；逐渐增大（正式语体不及物动词）"
    ],
    "optionWordIds": [
      "crescendo",
      "accrescence",
      "accrescent",
      "accresce"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-accrescence",
    "type": "spell",
    "wordIds": [
      "accrescence"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "逐渐增大的结果或过程；新增之物",
    "rootHint": "cresc = 生长·壮大",
    "accepted": [
      "accrescence"
    ]
  },
  {
    "id": "cloze-cresc-accrescence",
    "type": "cloze",
    "wordIds": [
      "accrescence"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The sudden ______ of algae in the warm pond eventually forced staff to clear the inlet.",
    "requiredPos": "n",
    "correctWordId": "accrescence",
    "options": [
      "accresce",
      "accrescence",
      "loquacious",
      "accrescent"
    ]
  },
  {
    "id": "mcq-accrescent",
    "type": "meaning-mcq",
    "wordIds": [
      "accrescent"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "accrescent",
    "options": [
      "渐增；逐渐增大（正式语体不及物动词）",
      "（音乐）渐强；（事件、情绪）逐步升级的高潮/顶点",
      "正在增大的；渐增的",
      "逐渐增大的结果或过程；新增之物"
    ],
    "optionWordIds": [
      "accresce",
      "crescendo",
      "accrescent",
      "accrescence"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-accrescent",
    "type": "spell",
    "wordIds": [
      "accrescent"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "正在增大的；渐增的",
    "rootHint": "cresc = 生长·壮大",
    "accepted": [
      "accrescent"
    ]
  },
  {
    "id": "cloze-cresc-accrescent",
    "type": "cloze",
    "wordIds": [
      "accrescent"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ deer population near the reservoir has outgrown the winter feed station.",
    "requiredPos": "adj",
    "correctWordId": "accrescent",
    "options": [
      "accresce",
      "accrescent",
      "accrescence",
      "crescendo"
    ]
  },
  {
    "id": "mcq-crescendo",
    "type": "meaning-mcq",
    "wordIds": [
      "crescendo"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "crescendo",
    "options": [
      "渐增；逐渐增大（正式语体不及物动词）",
      "新月；月牙；新月形之物",
      "（音乐）渐强；（事件、情绪）逐步升级的高潮/顶点",
      "正在增大的；渐增的"
    ],
    "optionWordIds": [
      "accresce",
      "crescent",
      "crescendo",
      "accrescent"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-crescendo",
    "type": "spell",
    "wordIds": [
      "crescendo"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（音乐）渐强；（事件、情绪）逐步升级的高潮/顶点",
    "rootHint": "cresc = 生长·壮大",
    "accepted": [
      "crescendo"
    ]
  },
  {
    "id": "cloze-cresc-crescendo",
    "type": "cloze",
    "wordIds": [
      "crescendo"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The timpani rose to a thunderous ______ before the curtain opened.",
    "requiredPos": "n",
    "correctWordId": "crescendo",
    "options": [
      "accrescent",
      "crescendo",
      "accresce",
      "legislative"
    ]
  },
  {
    "id": "mcq-crescent",
    "type": "meaning-mcq",
    "wordIds": [
      "crescent"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "crescent",
    "options": [
      "正在增大的；渐增的",
      "逐渐增大的结果或过程；新增之物",
      "渐增；逐渐增大（正式语体不及物动词）",
      "新月；月牙；新月形之物"
    ],
    "optionWordIds": [
      "accrescent",
      "accrescence",
      "accresce",
      "crescent"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-crescent",
    "type": "spell",
    "wordIds": [
      "crescent"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "新月；月牙；新月形之物",
    "rootHint": "cresc = 生长·壮大",
    "accepted": [
      "crescent"
    ]
  },
  {
    "id": "cloze-cresc-crescent",
    "type": "cloze",
    "wordIds": [
      "crescent"
    ],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A thin ______ hung above the harbor like a bent silver nail.",
    "requiredPos": "n",
    "correctWordId": "crescent",
    "options": [
      "crescent",
      "accrescent",
      "accresce",
      "unanimous"
    ]
  },
  {
    "id": "mm-cresc",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "cresc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cresc' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cresc",
    "options": [
      "家宅·居所",
      "生长·壮大",
      "吸入·啜饮",
      "相信·信赖"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-nutrition",
    "type": "meaning-mcq",
    "wordIds": [
      "nutrition"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nutrition",
    "options": [
      "营养；营养学",
      "营养的；有关营养的",
      "有营养的；滋养的",
      "营养素；滋养物"
    ],
    "optionWordIds": [
      "nutrition",
      "nutritional",
      "nutritious",
      "nutrient"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-nutrition",
    "type": "spell",
    "wordIds": [
      "nutrition"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "营养；营养学",
    "rootHint": "nutri = 养育·滋养",
    "accepted": [
      "nutrition"
    ]
  },
  {
    "id": "cloze-nutri-nutrition",
    "type": "cloze",
    "wordIds": [
      "nutrition"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Cyclists who skip recovery meals soon notice a drop in ______ and stamina.",
    "requiredPos": "n",
    "correctWordId": "nutrition",
    "options": [
      "monogamous",
      "nutritious",
      "nutritional",
      "nutrition"
    ]
  },
  {
    "id": "mcq-nutritious",
    "type": "meaning-mcq",
    "wordIds": [
      "nutritious"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nutritious",
    "options": [
      "营养素；滋养物",
      "营养不良",
      "营养的；有关营养的",
      "有营养的；滋养的"
    ],
    "optionWordIds": [
      "nutrient",
      "malnutrition",
      "nutritional",
      "nutritious"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-nutritious",
    "type": "spell",
    "wordIds": [
      "nutritious"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "有营养的；滋养的",
    "rootHint": "nutri = 养育·滋养",
    "accepted": [
      "nutritious"
    ]
  },
  {
    "id": "cloze-nutri-nutritious",
    "type": "cloze",
    "wordIds": [
      "nutritious"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the surgery she kept to small, ______ snacks to rebuild her strength.",
    "requiredPos": "adj",
    "correctWordId": "nutritious",
    "options": [
      "nutritious",
      "nutrition",
      "nutrient",
      "malnutrition"
    ]
  },
  {
    "id": "mcq-nutrient",
    "type": "meaning-mcq",
    "wordIds": [
      "nutrient"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nutrient",
    "options": [
      "营养不良",
      "营养；营养学",
      "营养的；有关营养的",
      "营养素；滋养物"
    ],
    "optionWordIds": [
      "malnutrition",
      "nutrition",
      "nutritional",
      "nutrient"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-nutrient",
    "type": "spell",
    "wordIds": [
      "nutrient"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "营养素；滋养物",
    "rootHint": "nutri = 养育·滋养",
    "accepted": [
      "nutrient"
    ]
  },
  {
    "id": "cloze-nutri-nutrient",
    "type": "cloze",
    "wordIds": [
      "nutrient"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The label lists every ______ in descending order, starting with protein.",
    "requiredPos": "n",
    "correctWordId": "nutrient",
    "options": [
      "nutritious",
      "prescribe",
      "nutrient",
      "nutritional"
    ]
  },
  {
    "id": "mcq-nutritional",
    "type": "meaning-mcq",
    "wordIds": [
      "nutritional"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nutritional",
    "options": [
      "营养的；有关营养的",
      "有营养的；滋养的",
      "营养；营养学",
      "营养素；滋养物"
    ],
    "optionWordIds": [
      "nutritional",
      "nutritious",
      "nutrition",
      "nutrient"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-nutritional",
    "type": "spell",
    "wordIds": [
      "nutritional"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "营养的；有关营养的",
    "rootHint": "nutri = 养育·滋养",
    "accepted": [
      "nutritional"
    ]
  },
  {
    "id": "cloze-nutri-nutritional",
    "type": "cloze",
    "wordIds": [
      "nutritional"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The report links poor ______ status in toddlers to slower language development.",
    "requiredPos": "adj",
    "correctWordId": "nutritional",
    "options": [
      "nutrition",
      "nutritional",
      "nutrient",
      "malnutrition"
    ]
  },
  {
    "id": "mcq-malnutrition",
    "type": "meaning-mcq",
    "wordIds": [
      "malnutrition"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "malnutrition",
    "options": [
      "营养不良",
      "营养素；滋养物",
      "营养；营养学",
      "有营养的；滋养的"
    ],
    "optionWordIds": [
      "malnutrition",
      "nutrient",
      "nutrition",
      "nutritious"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-malnutrition",
    "type": "spell",
    "wordIds": [
      "malnutrition"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "营养不良",
    "rootHint": "nutri = 养育·滋养",
    "accepted": [
      "malnutrition"
    ]
  },
  {
    "id": "cloze-nutri-malnutrition",
    "type": "cloze",
    "wordIds": [
      "malnutrition"
    ],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Emergency teams measured upper-arm circumference to screen children for ______.",
    "requiredPos": "n",
    "correctWordId": "malnutrition",
    "options": [
      "nutritious",
      "alternate",
      "malnutrition",
      "nutritional"
    ]
  },
  {
    "id": "mm-nutri",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "nutri"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nutri' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nutri",
    "options": [
      "养育·滋养",
      "鲜血",
      "手腕·腕",
      "硬化·僵硬"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-oval",
    "type": "meaning-mcq",
    "wordIds": [
      "oval"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oval",
    "options": [
      "排卵",
      "卵子；卵细胞",
      "卵形的；椭圆形的",
      "卵巢"
    ],
    "optionWordIds": [
      "ovulation",
      "ovum",
      "oval",
      "ovary"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-oval",
    "type": "spell",
    "wordIds": [
      "oval"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "卵形的；椭圆形的",
    "rootHint": "ov = 鸟卵·蛋",
    "accepted": [
      "oval"
    ]
  },
  {
    "id": "cloze-ov-oval",
    "type": "cloze",
    "wordIds": [
      "oval"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The conservatory’s ______ glass panes had to be cut to a bespoke frame.",
    "requiredPos": "adj",
    "correctWordId": "oval",
    "options": [
      "ovulation",
      "ovum",
      "oval",
      "ovary"
    ]
  },
  {
    "id": "mcq-ovary",
    "type": "meaning-mcq",
    "wordIds": [
      "ovary"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ovary",
    "options": [
      "卵子；卵细胞",
      "卵形的；椭圆形的",
      "排卵",
      "卵巢"
    ],
    "optionWordIds": [
      "ovum",
      "oval",
      "ovulation",
      "ovary"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-ovary",
    "type": "spell",
    "wordIds": [
      "ovary"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "卵巢",
    "rootHint": "ov = 鸟卵·蛋",
    "accepted": [
      "ovary"
    ]
  },
  {
    "id": "cloze-ov-ovary",
    "type": "cloze",
    "wordIds": [
      "ovary"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ultrasound revealed a harmless fluid sac on the patient’s right ______.",
    "requiredPos": "n",
    "correctWordId": "ovary",
    "options": [
      "ovary",
      "conquer",
      "oval",
      "veracious"
    ]
  },
  {
    "id": "mcq-oviduct",
    "type": "meaning-mcq",
    "wordIds": [
      "oviduct"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oviduct",
    "options": [
      "卵形的；椭圆形的",
      "输卵管",
      "卵子；卵细胞",
      "排卵"
    ],
    "optionWordIds": [
      "oval",
      "oviduct",
      "ovum",
      "ovulation"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-oviduct",
    "type": "spell",
    "wordIds": [
      "oviduct"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "输卵管",
    "rootHint": "ov = 鸟卵·蛋",
    "accepted": [
      "oviduct"
    ]
  },
  {
    "id": "cloze-ov-oviduct",
    "type": "cloze",
    "wordIds": [
      "oviduct"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In birds, the ______ carries the freshly formed egg downward toward the shell gland.",
    "requiredPos": "n",
    "correctWordId": "oviduct",
    "options": [
      "oviduct",
      "trisyllabic",
      "cognizant",
      "oval"
    ]
  },
  {
    "id": "mcq-ovulation",
    "type": "meaning-mcq",
    "wordIds": [
      "ovulation"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ovulation",
    "options": [
      "输卵管",
      "卵形的；椭圆形的",
      "卵巢",
      "排卵"
    ],
    "optionWordIds": [
      "oviduct",
      "oval",
      "ovary",
      "ovulation"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-ovulation",
    "type": "spell",
    "wordIds": [
      "ovulation"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "排卵",
    "rootHint": "ov = 鸟卵·蛋",
    "accepted": [
      "ovulation"
    ]
  },
  {
    "id": "cloze-ov-ovulation",
    "type": "cloze",
    "wordIds": [
      "ovulation"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Clinics can trigger ______ with hormone injections when natural timing is unreliable.",
    "requiredPos": "n",
    "correctWordId": "ovulation",
    "options": [
      "ovulation",
      "cooperate",
      "oval",
      "superjacent"
    ]
  },
  {
    "id": "mcq-ovum",
    "type": "meaning-mcq",
    "wordIds": [
      "ovum"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ovum",
    "options": [
      "卵子；卵细胞",
      "卵巢",
      "输卵管",
      "排卵"
    ],
    "optionWordIds": [
      "ovum",
      "ovary",
      "oviduct",
      "ovulation"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-ovum",
    "type": "spell",
    "wordIds": [
      "ovum"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "卵子；卵细胞",
    "rootHint": "ov = 鸟卵·蛋",
    "accepted": [
      "ovum"
    ]
  },
  {
    "id": "cloze-ov-ovum",
    "type": "cloze",
    "wordIds": [
      "ovum"
    ],
    "rootIds": [
      "ov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The fertilised ______ divides repeatedly as it travels toward the womb.",
    "requiredPos": "n",
    "correctWordId": "ovum",
    "options": [
      "oval",
      "cognizant",
      "intranasal",
      "ovum"
    ]
  },
  {
    "id": "mm-ov",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ov' group-14"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ov",
    "options": [
      "鸟卵·蛋",
      "标志·征象",
      "父亲·祖先",
      "排尿·尿"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-homin-ad hominem",
    "translation": "这位部长对审计报告的回应是诉诸人身，攻击审计人员而不是数据。",
    "explanation": "responded 后需要状语说明回应方式，attacking the auditors rather than the figures 明确指向“冲着人去、不谈事实”。ad hominem 是拉丁短语作副词用，正对应“以人身攻击的方式回应”；名词 hominid 或形容词 humane 无法修饰 responded，唯一落点是诉诸人身的应答。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-homin-hominid",
    "translation": "这块头骨的眉脊表明，它属于一种身高大约到成年人肩部的人科动物。",
    "explanation": "The skull’s brow ridge suggests 后需要名词作宾语，a ... that stood 描述一种生物类型，shoulder-high to an adult 给出体型线索。homin-(人) + -id(科类成员) 即人科动物；humanity 为抽象名词，humane 为形容词，homicide 指杀人事件，都不能指代这种生物。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-homin-humanity",
    "translation": "在压力下仍以尊严对待每一位病人的救援人员，展现的是人性。",
    "explanation": "showing 后需要名词作宾语，with dignity 与 under pressure 构成“艰难处境中仍把人当人”的语境。human-(人) + -ity(...性质) 即人性、人道；homicide 为凶杀义，与该语境方向相反，hominid 则不能被“showing”展示，唯一落点是人性。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-homin-humane",
    "translation": "这家慈善机构倡导以人道方式对待被饲养供食用的动物。",
    "explanation": "campaigns for 后需要名词短语，______ treatment 表明空位是修饰 treatment 的形容词，of animals raised for meat 限定对象。把对方“当人看”即 humane；名词 humanity 不能修饰 treatment，homicide 与语义相反，humane 是唯一落点。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-homin-homicide",
    "translation": "毒理报告出来后，验尸官把这起死亡重新归类为凶杀。",
    "explanation": "reclassified the death as 后需要名词作宾语补足语，toxicology report 与 came back 提供“调查结论更新”的线索。homi-(人) + -cide(杀) 即凶杀；hominid 指人科动物，不能作死亡分类，humanity 与 humane 均不表“杀人”义，唯一落点是 homicide。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-oo-oocyte",
    "translation": "每个卵母细胞位于一个充满液体的卵泡内，外层裹着一圈薄薄的支持细胞。",
    "explanation": "Each 后需要名词作主语，sits inside a fluid-filled follicle 描述它的位置，ringed by ... cells 描述包裹结构。oo-(卵) + -cyte(细胞) 即卵母细胞；oogenesis 是过程而非个体，oocyst 是被囊包裹的传播阶段，都不匹配 follicle 内的细胞个体。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-oo-oogenesis",
    "translation": "胚胎的卵子发生早在第一个卵细胞完全形成之前就开始了。",
    "explanation": "The embryo’s 后需要名词，begins long before ... 提示这是一个持续的过程而非单个物体。oo-(卵) + -genesis(产生) 即卵子发生这一形成过程；oocyte 指单个细胞个体，不能与 begins 搭配表示过程的启动。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-oo-oocyst",
    "translation": "单个卵囊能在潮湿土壤中存活数周，直到被宿主吞下。",
    "explanation": "A single 后需要名词作主语，survive for weeks in damp soil 与 until a host swallows it 描述一种能长期潜伏、等待被摄入的生命阶段。oo-(卵) + -cyst(囊) 即被囊膜包裹的卵囊；oocyte 是细胞，一般不具备“在土壤中存活数周”的传播方式。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-oo-oology",
    "translation": "十九世纪的收藏家们对鸟卵学的热情几乎掏空了那些悬崖。",
    "explanation": "their zeal for 后需要名词，介词 for 要求宾语表示“热衷的对象”，emptied the cliffs 说明对象是收集鸟蛋的活动。oo-(卵) + -logy(...学) 即鸟卵学；ootheca 指卵鞘这一实物，无法作 zeal 的对象，唯一落点是 oology。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-oo-ootheca",
    "translation": "螳螂把一只淡色、泡沫状的卵鞘粘在木梁下面。",
    "explanation": "glued a pale, foam-like ______ to the underside 表明空位是一个可以被粘贴的实物名词，foam-like 提示其泡沫质感。oo-(卵) + -theca(鞘) 即卵鞘；oology 是研究活动，不能被 glue，oocyte 是细胞，也不具泡沫外壳。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-cresc-accresce",
    "translation": "温暖池塘里的藻类向入水口外不断渐增，工作人员每年春天都要加装第二个过滤器。",
    "explanation": "As 引导的时间从句中，the algae in the warm pond ______ beyond the inlet 需要一个不及物动词，beyond the inlet 给出“向外扩张”的方向，staff install a second filter each spring 说明这是持续发生的生长过程。ac-(朝向·加强) + cresc(生长) + -e(动词词尾) 即逐渐增大；accrescence 是名词、accrescent 是形容词，crescendo 虽为名词且有“增强”义但不能作从句谓语，因此唯一落点是 accresce。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-cresc-accrescence",
    "translation": "温暖池塘里的藻类突然逐渐增大，最终迫使工作人员清理入水口。",
    "explanation": "The sudden ______ of algae 需要抽象名词，与 sudden 一起构成主语，of algae 表明该名词指增长的过程或结果，eventually forced staff to clear the inlet 是增长造成的后果。ac-(朝向·加强) + cresc(生长) + -ence(抽象名词) 即逐渐增大/新增之物；accresce 是动词、accrescent 是形容词，crescent 指月牙或新月形物体，均不能与 of algae 构成这一主语，唯一落点是 accrescence。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-cresc-accrescent",
    "translation": "水库附近不断增大的鹿群，已经超出了冬季投喂站的承载能力。",
    "explanation": "The ______ deer population 需要修饰 deer population 的形容词，has outgrown the winter feed station 说明这个群体仍在持续增加。ac-(朝向·加强) + cresc(生长) + -ent(正在…的) 即正在增大的；accresce 是动词、accrescence 是名词，crescent 指月牙或新月形物体，不能修饰 deer population，因此唯一落点是 accrescent。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-cresc-crescendo",
    "translation": "幕布拉开前，定音鼓一路增强，推向雷鸣般的高潮。",
    "explanation": "The timpani rose to a thunderous ______ before the curtain opened. rose to 需要名词作介词宾语，thunderous 描述声音达到的强度，before the curtain opened 把声音变化定位在开幕前的音乐推进中。cresc(生长) + -endo(渐进的动名词式) 即音乐中的渐强或顶点；accrescence 是“增长的结果或过程”，accrescent 是形容词，crescent 指月牙形物体，均不能被 thunderous 修饰并作 rose to 的宾语，唯一落点是 crescendo。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-cresc-crescent",
    "translation": "一弯细月挂在港口上空，像一枚弯曲的银钉。",
    "explanation": "A thin ______ hung above the harbor like a bent silver nail. hung above the harbor 表明空位是可悬在空中的名词，like a bent silver nail 用比喻给出弯曲、细长的实体形状。cresc(生长) + -ent(正在…的) 即正在长大的月牙/新月；accrescence 是抽象的“增长结果”，accrescent 是形容词，crescendo 是音乐的渐强或高潮，三者都不是空中可见的弯月形物体，唯一落点是 crescent。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-nutri-nutrition",
    "translation": "不重视恢复餐的骑行者很快会发现营养水平和耐力下降。",
    "explanation": "a drop in 后需要名词，in ______ and stamina 并列身体状态指标，skip recovery meals 提供“摄入不足”的语境。nutri-(滋养) + -tion(过程) 即营养；nutritious、nutritional 为形容词，malnutrition 虽为名词但意为“营养不良”，drop in malnutrition 与语境矛盾，唯一落点是 nutrition。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-nutri-nutritious",
    "translation": "手术后她坚持吃少量而有营养的零食来恢复体力。",
    "explanation": "small, ______ snacks 表明空位是并列修饰 snacks 的形容词，to rebuild her strength 说明食物要能补充体力。nutri-(滋养) + -tious(充满…的) 即有营养的；nutrition、nutrient、malnutrition 为名词，nutritional 侧重“与营养有关的”而非“滋养身体的”，在此语感较弱。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-nutri-nutrient",
    "translation": "标签按降序列出每一种营养素，排在最前面的是蛋白质。",
    "explanation": "lists every ______ in descending order 表明空位是可被逐项列举、可排序的名词，starting with protein 确认列举对象是食物成分。nutri-(滋养) + -ent(...的东西) 即营养素；nutrition 是整体概念无法逐项排列，nutritious 与 nutritional 为形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-nutri-nutritional",
    "translation": "报告指出，幼儿营养状况不佳与语言发育较慢有关。",
    "explanation": "poor ______ status 表明空位是修饰 status 的形容词，in toddlers 限定人群，links to slower language development 指向健康指标。nutri-(滋养) + -tional(与…有关的) 即营养的；nutrition 为名词不能修饰 status，nutritious 强调“有营养的”而非“与营养有关的”，唯一落点是 nutritional。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-nutri-malnutrition",
    "translation": "救援队测量上臂围，以筛查儿童是否营养不良。",
    "explanation": "screen children for 后需要名词，介词 for 要求宾语表示筛查的目标状况，upper-arm circumference 是常用筛查指标。mal-(坏) + nutri(滋养) + -tion(状态) 即营养不良；nutrition 是中性“营养”，screen for nutrition 不表疾病筛查，唯一落点是 malnutrition。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-ov-oval",
    "translation": "温室的椭圆形玻璃窗格必须按定制框架切割。",
    "explanation": "______ glass panes 表明空位是修饰 glass panes 的形容词，cut to a bespoke frame 提示形状需要定制。ov-(卵) + -al(...形状的) 即卵形的、椭圆形的；ovary、oviduct、ovulation、ovum 为名词，均不能修饰 panes，唯一落点是 oval。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-ov-ovary",
    "translation": "超声检查显示患者右侧卵巢上有一个无害的液囊。",
    "explanation": "on the patient’s right ______ 表明空位是身体部位名词，ultrasound 与 fluid sac 给出妇科影像语境。ov-(卵) + -ary(...的器官) 即卵巢；oviduct 是管道而非器官实质，ovulation 是过程，均不能作影像所示部位，唯一落点是 ovary。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-ov-oviduct",
    "translation": "在鸟类中，输卵管把刚形成的卵向下输送到壳腺。",
    "explanation": "the ______ carries ... toward the shell gland 表明空位是管道类名词，In birds 限定动物类群，carries the freshly formed egg 描述运输功能。ov-(卵) + -duct(输送) 即输卵管；oval 为形容词，ovulation 为过程，均不能作 carries 的主语管道。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-ov-ovulation",
    "translation": "当自然时机不可靠时，诊所可以通过激素注射触发排卵。",
    "explanation": "trigger ______ with hormone injections 表明空位是可被触发的生理过程名词，when natural timing is unreliable 提示需要人为干预。ov-(卵) + -ulation(...的过程) 即排卵；ovary 是器官而非过程，oval 是形容词，均不能作 trigger 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "questionId": "cloze-ov-ovum",
    "translation": "受精卵在向子宫移动的过程中不断分裂。",
    "explanation": "The fertilised ______ divides repeatedly 表明空位是可分裂的细胞名词，as it travels toward the womb 描述移动与发育同步进行。ovum 是“卵”的拉丁原形，fertilised ovum 即受精卵；ovulation 是排卵过程，oval 是形容词，均不能作 divides 的主语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "homin",
    "senses": [
      {
        "sense": "作为人被对待",
        "gloss": "homo/hominis 的核心：把对方当作“人”来看",
        "hook": "把最后一口水留给俘虏，就是把 homin 的意象落实",
        "words": [
          "humanity",
          "humane"
        ]
      },
      {
        "sense": "人本身（而非观点）",
        "gloss": "ad- + homin：论辩中把箭头指向人",
        "hook": "辩论不驳论点、只攻人品，就是 ad hominem",
        "words": [
          "ad hominem"
        ]
      },
      {
        "sense": "归入人科",
        "gloss": "homin + -id：人这一科的成员",
        "hook": "猩猩馆门口的分类牌 Hominidae",
        "words": [
          "hominid"
        ]
      },
      {
        "sense": "人的生命被夺走",
        "gloss": "homi + -cide：以“人”为对象的杀害",
        "hook": "把“人”和“杀”拼在一起，就是新闻里最冷的词",
        "words": [
          "homicide"
        ]
      }
    ],
    "memoryHook": "homō / hominis「人」：看一个人如何被对待——当人看是 humane，显出人性是 humanity，归入人科是 hominid，夺走人命是 homicide，只攻人不驳观点是 ad hominem。",
    "analogies": [
      "humanity 与 humane 是同一“把人当人”的两面：humanity 是抽象的人性/人道，humane 是具体的仁慈做法；-ity 收抽象，静默 -e 区分形容词。",
      "hominid 与 homicide 都把 homin 的“人”落到具体所指：hominid 是“人这一科的成员”，homicide 是“以人为主的杀害”；一个归类，一个动作。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "rootId": "oo",
    "senses": [
      {
        "sense": "单个卵细胞",
        "gloss": "oo + -cyte：发育中的卵细胞",
        "hook": "显微镜下裹着透明光晕的那颗细胞",
        "words": [
          "oocyte"
        ]
      },
      {
        "sense": "卵的形成过程",
        "gloss": "oo + -genesis：卵从无到有的发生",
        "hook": "一颗卵的“创世记”",
        "words": [
          "oogenesis"
        ]
      },
      {
        "sense": "被囊包裹的卵",
        "gloss": "oo + -cyst：套着防水小囊的卵",
        "hook": "污水里随波漂的生存舱",
        "words": [
          "oocyst"
        ]
      },
      {
        "sense": "研究鸟卵",
        "gloss": "oo + -logy：专门研究鸟蛋的学问",
        "hook": "维多利亚绅士数悬崖鸟蛋的雅癖",
        "words": [
          "oology"
        ]
      },
      {
        "sense": "卵的硬鞘",
        "gloss": "oo + -theca：装一窝卵的匣子",
        "hook": "螳螂挂在秋枝上的泡沫小匣",
        "words": [
          "ootheca"
        ]
      }
    ],
    "memoryHook": "ᾠόν（ōon）「卵」：oo- 是希腊的卵——细胞是 oocyte，发生是 oogenesis，带囊是 oocyst，学问是 oology，硬鞘是 ootheca；与拉丁 ov-（ovum）同义不同源，只认 oo- 开头的词。",
    "analogies": [
      "oocyte 与 oogenesis 对照“个体 vs 过程”：oocyte 是那颗细胞本身，oogenesis 是它被造出来的全过程。",
      "oocyst 与 ootheca 都是“卵的容器”但语境不同：oocyst 是原生动物的防水囊，ootheca 是昆虫的泡沫/纸质卵鞘。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "rootId": "cresc",
    "senses": [
      {
        "sense": "生长·壮大",
        "gloss": "crescere（生长）从个体增生到规模扩大，再到情绪与乐音的层层推高",
        "hook": "春笋顶开石板后一节一节向上蹿",
        "words": [
          "accresce",
          "accrescence",
          "accrescent",
          "crescendo",
          "crescent"
        ]
      }
    ],
    "memoryHook": "crescere「生长」：一颗春笋顶开石板，枝叶向上、根系向外；数量渐增是 accresce，新增的结果是 accrescence，正在变大的是 accrescent，把生长拨进音乐是 crescendo，正在长大的月牙是 crescent。",
    "analogies": [
      "cresc（生长·壮大）与 ger（老迈·衰弱）是生命周期的两端：一个从嫩芽推向繁茂，一个从繁茂退回枯枝。",
      "crescendo 把 cresc 的生长速度写进音乐——力度从弱到强一路爬升，直到高潮顶点；crescent 则把同一生长意象留在天上，月牙由缺到圆。",
      "accresce、accrescence、accrescent 是同一个生长过程的三种落点：-e 是持续变大的动作，-ence 是长出的结果或过程，-ent 是正在变大的状态。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "rootId": "nutri",
    "senses": [
      {
        "sense": "滋养的过程",
        "gloss": "nutri + -tion：滋养身体的过程与内容",
        "hook": "一日三餐被拆解吸收送往细胞",
        "words": [
          "nutrition"
        ]
      },
      {
        "sense": "滋养的性质",
        "gloss": "nutri + -tious：充满滋养成分的",
        "hook": "食堂多舀的一勺西兰花",
        "words": [
          "nutritious"
        ]
      },
      {
        "sense": "滋养的物质",
        "gloss": "nutri + -ent：被身体用来滋养的东西",
        "hook": "成分表上排队等点名的维生素与矿物质",
        "words": [
          "nutrient"
        ]
      },
      {
        "sense": "与营养有关",
        "gloss": "nutri + -tional：描述营养维度的",
        "hook": "体检报告上“营养状况”那一栏",
        "words": [
          "nutritional"
        ]
      },
      {
        "sense": "滋养出了故障",
        "gloss": "mal- + nutri + -tion：坏的营养状态",
        "hook": "只有白粥没有蛋白质的长期餐桌",
        "words": [
          "malnutrition"
        ]
      }
    ],
    "memoryHook": "nutriō「养育·滋养」：nutri- 是一个动作的四个落点——过程是 nutrition，性质是 nutritious，物质是 nutrient，维度是 nutritional；mal-(坏) 叠上去就成了 malnutrition。",
    "analogies": [
      "nutrition、nutritious、nutrient 共享“滋养”但词性落点不同：-tion 是过程，-tious 是性质，-ent 是被滋养的物；先定词性再定词。",
      "nutritional 与 nutritious 都是形容词但视角不同：nutritional 是“与营养有关的”（nutritional value），nutritious 是“本身有营养的”（a nutritious meal）。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  },
  {
    "rootId": "ov",
    "senses": [
      {
        "sense": "卵的形状",
        "gloss": "ov + -al：像卵一样的外形",
        "hook": "横放桌上的鸡蛋轮廓",
        "words": [
          "oval"
        ]
      },
      {
        "sense": "储卵的器官",
        "gloss": "ov + -ary：存放卵的器官",
        "hook": "身体里那对“卵的仓库”",
        "words": [
          "ovary"
        ]
      },
      {
        "sense": "输卵的管道",
        "gloss": "ov + -duct：把卵送出去的管道",
        "hook": "卵巢发货、子宫收货的物流专线",
        "words": [
          "oviduct"
        ]
      },
      {
        "sense": "排卵的过程",
        "gloss": "ov + -ulation：把卵排出的过程",
        "hook": "每月一次的“发货出库”",
        "words": [
          "ovulation"
        ]
      },
      {
        "sense": "卵本身",
        "gloss": "ovum 即本根原形",
        "hook": "生物课本里“卵”的拉丁名字",
        "words": [
          "ovum"
        ]
      }
    ],
    "memoryHook": "ovum「鸟卵·蛋」：ov- 是拉丁的卵——形状像卵是 oval，装卵的器官是 ovary，送卵的管道是 oviduct，排卵的过程是 ovulation，卵本身是 ovum；与希腊 oo-(ᾠόν) 同域异根，只认 ov- 开头的拉丁词。",
    "analogies": [
      "ovary 与 oviduct 是“仓”与“路”的分工：ovary 是储卵的器官，oviduct 是运卵的管道，-ary(器官) 与 -duct(输送) 各司其职。",
      "oval 与 ovum 对照“形状 vs 实物”：oval 只借卵的轮廓说形状，ovum 指卵这个实体本身。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-14.draft.ts（group-14）"
      ]
    }
  }
];
