/**
 * 组批次 group-44（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "dactyl",
    "surface": "dactyl",
    "ipa": {
      "uk": "/ˈdæktɪl/",
      "us": "/ˈdæktɪl/"
    },
    "pos": "n",
    "rootIds": [
      "dactyl"
    ],
    "cefr": "C2",
    "frequencyRank": 48000,
    "difficulty": 3,
    "gloss": "诗歌长短格；手指，足趾",
    "decomposition": [
      {
        "form": "dactyl",
        "lemma": "δάκτυλος",
        "type": "root",
        "lang": "greek",
        "coreImage": "手指·脚趾"
      }
    ],
    "morphemeGloss": "dactyl-(希腊 δάκτυλος「手指、足趾」)：手指由一根长骨节连两根短骨节，借用这一节奏描写一长两短的音步 → 诗歌长短格；本义仍指手指、足趾",
    "mnemonic": "英语老师让全班拍手念 DUM-da-da，先一下重拍再两下轻拍——像食指一根长骨节后接两根短骨节，那三节的节奏就是 dactyl",
    "examples": [
      {
        "en": "The poet built the opening line on a dactyl, giving it a marching, drum-like pace.",
        "zh": "诗人用一个长短格构建开篇诗行，使它带有行军般的鼓点节奏。"
      }
    ],
    "collocations": [
      "a dactylic meter",
      "the first foot is a dactyl",
      "dactyl and anapest"
    ],
    "synonyms": [
      "metrical foot",
      "long-short-short foot"
    ],
    "antonyms": [
      "spondee",
      "iamb"
    ],
    "cognates": [
      "dactylic",
      "dactylomancy",
      "polydactyly",
      "syndactyly"
    ],
    "irregularities": [
      "root-teaching-required：dactyl 是 δάκτυλος「手指·脚趾」根 C2 名词入口——词典把手指的三节骨节直接映射成诗歌的一长两短音步，学生由此抓住 dactyl- = 手指，再进 dactylic(长短格的) / dactylomancy(指骨占卜) / polydactyly(多指) / syndactyly(并指) 就有共同抓手。",
      "词源引文：dactyl 借自拉丁 dactylus，源自希腊 δάκτυλος「finger」，因手指三节骨对应三个音节而得名——cache 原文明写 from the three bones of the finger corresponding to three syllables。",
      "术语边界：dactyl 有两个义项——诗歌术语「长短格音步」与解剖词「手指、足趾」；本卡 gloss 同列两义，教学按“手指三节 → 一长两短”钩子统一，勿把 dactyl 只记成诗体术语。",
      "词频注记：frequencyRank 48000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{dercat|en|qsb-grc|sem}}\n[[File:Dactyl like a finger vectorial.svg|thumb|upright=1.15|A dactyl is like a finger, having one long part followed by two short stretches.]]\n\n{{lbor|en|la|dactylus}}, from {{der|en|grc|δάκτυλος|t=[[finger]]}}, from the three bones of the finger corresponding to three syllables. {{dbt|en|dactylus|date<id:fruit>|digit<q:possibly>}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dactyl",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dactylic",
    "surface": "dactylic",
    "ipa": {
      "uk": "/dækˈtɪ.lɪk/",
      "us": "/dækˈtɪ.lɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "dactyl"
    ],
    "cefr": "C2",
    "frequencyRank": 62000,
    "difficulty": 3,
    "gloss": "长短格的；手指的，足趾的",
    "decomposition": [
      {
        "form": "dactyl",
        "lemma": "δάκτυλος",
        "type": "root",
        "lang": "greek",
        "coreImage": "手指·脚趾"
      },
      {
        "form": "ic",
        "lemma": "-ikos（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与手指节奏有关的"
      }
    ],
    "morphemeGloss": "dactyl-(手指、长短格音步) + -ic(-ikos 与…有关的形容词尾)：与长短格音步有关的 → 长短格的；与手指、足趾有关的 → 手指的、足趾的",
    "mnemonic": "语文老师在黑板上把 PO-et-ry 圈成一长两短，批注 “dactylic meter”——那行诗的节奏像手指三节骨一样排列，就是 dactylic",
    "examples": [
      {
        "en": "The teacher marked the line as dactylic because its beats fell long-short-short.",
        "zh": "老师把这行诗标为长短格，因为它的节拍是长-短-短。"
      }
    ],
    "collocations": [
      "dactylic meter",
      "dactylic rhythm",
      "dactylic verse"
    ],
    "synonyms": [
      "long-short-short",
      "dactyl-based"
    ],
    "antonyms": [
      "iambic",
      "spondaic"
    ],
    "cognates": [
      "dactyl",
      "dactylomancy",
      "polydactyly",
      "syndactyly"
    ],
    "irregularities": [
      "root-teaching-required：dactylic 是 δάκτυλος「手指·脚趾」根 C2 形容词入口——dactyl-(长短格音步) + -ic(-ikos 与…有关的) 把“长短格的”还原成“与手指三节骨节奏有关的”，学生由此看到 dactyl- 不只是名词，还能构成诗体形容词，再进 dactyl / dactylomancy / polydactyly / syndactyly 就有共同抓手。",
      "词源引文：dactylic 由 dactyl + -ic 构成，-ic 是形容词尾，整体义为“与 dactyl 有关的”——cache 原文给出 dactyl + -ic 的构词式。",
      "术语边界：dactylic 主要是诗歌术语，修饰 meter / rhythm / verse；与 dactyl（名词音步）词性不同，不能说 “a dactyl poem”，应说 “a dactylic poem” 或 “dactylic verse”。",
      "词频注记：frequencyRank 62000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactylic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|dactyl|-ic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/dactylic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dactylomancy",
    "surface": "dactylomancy",
    "ipa": {
      "uk": "/dækˈtɪləmænsi/",
      "us": "/dækˈtɪləmænsi/"
    },
    "pos": "n",
    "rootIds": [
      "dactyl"
    ],
    "cefr": "C2",
    "frequencyRank": 82000,
    "difficulty": 3,
    "gloss": "指卜，指骨占卜",
    "decomposition": [
      {
        "form": "dactylo",
        "lemma": "δάκτυλος",
        "type": "root",
        "lang": "greek",
        "coreImage": "手指·脚趾"
      },
      {
        "form": "mancy",
        "lemma": "-manteia（占卜）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "用手指骨读出的预兆"
      }
    ],
    "morphemeGloss": "dactylo-(δάκτυλος「手指、指骨」的组合式) + -mancy(-manteia 占卜)：用手指骨或指节进行占卜 → 指卜、指骨占卜",
    "mnemonic": "古罗马占卜师把几枚指骨撒在地毯上，盯着落点与朝向读命运——靠手指骨占卜，就是 dactylomancy",
    "examples": [
      {
        "en": "In the museum reconstruction, a performer pretended to practice dactylomancy with carved knucklebones.",
        "zh": "在博物馆的复原展示中，一名表演者假装用刻制的指节骨进行指骨占卜。"
      }
    ],
    "collocations": [
      "practice dactylomancy",
      "read the bones by dactylomancy",
      "a form of dactylomancy"
    ],
    "synonyms": [
      "finger-bone divination",
      "knucklebone divination"
    ],
    "antonyms": [
      "empirical prediction"
    ],
    "cognates": [
      "dactyl",
      "dactylic",
      "polydactyly",
      "syndactyly"
    ],
    "irregularities": [
      "root-teaching-required：dactylomancy 是 δάκτυλος「手指·脚趾」根 C2 名词入口——dactylo-(指骨) + -mancy(-manteia 占卜) 把“指卜”还原成“用手指骨读预兆”，学生由此看到 dactyl- 在神秘学词里的组合能力，再进 dactyl(长短格) / dactylic(长短格的) / polydactyly(多指) / syndactyly(并指) 就有共同抓手。",
      "词源引文：dactylomancy 由 confix dactylo + mancy 构成，mancy 注为 divination，整体源自希腊 δάκτυλος「finger」——cache 原文明写 from dactylo + mancy (divination), from grc δάκτυλος「finger」。",
      "术语边界：dactylomancy 专指用手指骨或指节占卜，不是看手相（palmistry，读掌纹）也不是数字占卜（numerology）；三者都用手，但抓手不同——指骨、掌纹、数字。",
      "词频注记：frequencyRank 82000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactylomancy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|dactylo|mancy|gloss2=divination}}, from {{uder|en|grc|δάκτυλος||finger}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dactylomancy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "polydactyly",
    "surface": "polydactyly",
    "ipa": {
      "uk": "/ˌpɒl.ɪˈdak.tɪl.i/",
      "us": "/ˌpɑl.iˈdæk.təl.i/"
    },
    "pos": "n",
    "rootIds": [
      "dactyl"
    ],
    "cefr": "C2",
    "frequencyRank": 42000,
    "difficulty": 3,
    "gloss": "多指（畸形），多趾（畸形）",
    "decomposition": [
      {
        "form": "poly",
        "lemma": "πολύς（许多）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "数量超出正常"
      },
      {
        "form": "dactyl",
        "lemma": "δάκτυλος",
        "type": "root",
        "lang": "greek",
        "coreImage": "手指·脚趾"
      },
      {
        "form": "y",
        "lemma": "-y（名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "指头数目的异常状态"
      }
    ],
    "morphemeGloss": "poly-(πολύς 许多) + dactyl-(δάκτυλος 手指、足趾) + -y(名词尾)：手指或足趾数量多于正常 → 多指畸形、多趾畸形",
    "mnemonic": "新生儿右手多出一根小指，医生在病历上写下 polydactyly，父母才知道这是可以手术矫正的多指——多出来的“指”就是 polydactyly 的钩子",
    "examples": [
      {
        "en": "The pediatric surgeon corrected the child’s polydactyly before she started school.",
        "zh": "小儿外科医生在孩子上学前矫正了她的多指畸形。"
      }
    ],
    "collocations": [
      "congenital polydactyly",
      "correct polydactyly",
      "a case of polydactyly"
    ],
    "synonyms": [
      "hyperdactyly",
      "extra fingers"
    ],
    "antonyms": [
      "oligodactyly"
    ],
    "cognates": [
      "dactyl",
      "dactylic",
      "dactylomancy",
      "syndactyly"
    ],
    "irregularities": [
      "root-teaching-required：polydactyly 是 δάκτυλος「手指·脚趾」根 C2 名词入口——poly-(许多) + dactyl-(手指、足趾) + -y(名词尾) 把“多指”还原成“手指数量多”，学生由此抓住 dactyl- = 指头，再进 dactyl(长短格) / dactylic(长短格的) / dactylomancy(指骨占卜) / syndactyly(并指) 就有共同抓手。",
      "词源引文：polydactyly 借自希腊 πολυδάκτυλος，πολυ-「many」 + δάκτυλος「digits」，等价于 poly- + dactyly 或 polydactyl + -y——cache 原文明写 from grc πολυδάκτυλος, from πολυ- (many) + δάκτυλος (digits)。",
      "术语边界：polydactyly 是“多指、多趾”的医学名词，与 syndactyly（并指、并趾）相对——一个是数量多，一个是本该分开的指头连在一起；两者都是先天畸形，但成因与手术方式不同。",
      "词频注记：frequencyRank 42000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'polydactyly'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|grc|πολυδάκτυλος}} {{suffix|en||-y}}, from {{affix|grc|πολυ-|δάκτυλος|t1=many|t2=digits|nocat=1}}, equivalent to {{af|en|poly-|dactyly}} or {{af|en|polydactyl|-y}}.<sup>(Etymology 3)</sup>",
      "sourceUrl": "https://en.wiktionary.org/wiki/polydactyly",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "syndactyly",
    "surface": "syndactyly",
    "ipa": {
      "uk": "/ˌsɪnˈdæk.tə.li/",
      "us": "/ˌsɪnˈdæk.tə.li/"
    },
    "pos": "n",
    "rootIds": [
      "dactyl"
    ],
    "cefr": "C2",
    "frequencyRank": 46000,
    "difficulty": 3,
    "gloss": "并指（畸形），并趾（畸形）",
    "decomposition": [
      {
        "form": "syn",
        "lemma": "σύν（一起）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "两根或多根指头并到一起"
      },
      {
        "form": "dactyl",
        "lemma": "δάκτυλος",
        "type": "root",
        "lang": "greek",
        "coreImage": "手指·脚趾"
      },
      {
        "form": "y",
        "lemma": "-y（名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "指头相连的状态"
      }
    ],
    "morphemeGloss": "syn-(σύν 一起) + dactyl-(δάκτυλος 手指、足趾) + -y(名词尾)：手指或足趾长在一起 → 并指畸形、并趾畸形",
    "mnemonic": "胚胎期两根手指没有分开，皮肤连成一小片蹼，手术要做的就是把它们 synd(合) 开——两指相连的病症叫 syndactyly",
    "examples": [
      {
        "en": "The hand specialist explained that the child’s syndactyly could be treated with a simple separation procedure.",
        "zh": "手外科专家解释说，孩子的并指畸形可以通过一次简单的分离手术治疗。"
      }
    ],
    "collocations": [
      "congenital syndactyly",
      "treat syndactyly",
      "a case of syndactyly"
    ],
    "synonyms": [
      "webbed fingers",
      "fused digits"
    ],
    "antonyms": [
      "polydactyly"
    ],
    "cognates": [
      "dactyl",
      "dactylic",
      "dactylomancy",
      "polydactyly"
    ],
    "irregularities": [
      "root-teaching-required：syndactyly 是 δάκτυλος「手指·脚趾」根 C2 名词入口——syn-(一起) + dactyl-(手指、足趾) + -y(名词尾) 把“并指”还原成“指头长在一起”，学生由此抓住 dactyl- = 指头，并与 polydactyly（多指）形成“多 vs 连”的对照，再进 dactyl / dactylic / dactylomancy 就有共同抓手。",
      "词源引文：syndactyly 由 prefix syn + 源自希腊 δάκτυλος「finger」的词干 + suffix y 构成——cache 原文明写 from prefix syn + der grc δάκτυλος「finger」 + suffix y。",
      "术语边界：syndactyly 是“并指、并趾”，指两根或多根本应分开的指头由皮肤或骨骼连在一起；与 polydactyly（多指）不同，后者是多出指头，前者是已有的指头没有分开。",
      "词频注记：frequencyRank 46000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'syndactyly'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{prefix|en|syn}} {{der|en|grc|δάκτυλος||finger}} {{suffix|en||y}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/syndactyly",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "economy",
    "surface": "economy",
    "ipa": {
      "uk": "/ɪˈkɒ.nə.mi/",
      "us": "/ɪˈkɒn.ə.mi/"
    },
    "pos": "n",
    "rootIds": [
      "oec"
    ],
    "cefr": "A2",
    "frequencyRank": 1500,
    "difficulty": 1,
    "gloss": "经济；节约",
    "decomposition": [
      {
        "form": "eco",
        "lemma": "ϝοῖκος / οἶκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "家宅·居所"
      },
      {
        "form": "nomy",
        "lemma": "-nomia（管理、法则）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "按家规管理家产"
      }
    ],
    "morphemeGloss": "eco-(οἶκος「家宅、家产」的组合式) + -nomy(-nomia 管理、法则)：管理家宅与家产的法则 → 家政 → 经济；把钱物管得紧 → 节约",
    "mnemonic": "妈妈每月把买菜钱按“家规”分给各项开支，记账本上每一分钱都有去处——家宅管理的法则就是 οἶκος 家 + νόμος 法 → economy",
    "examples": [
      {
        "en": "The national economy began to recover after the government cut taxes and supported small businesses.",
        "zh": "政府减税并扶持小企业后，国民经济开始复苏。"
      }
    ],
    "collocations": [
      "the national economy",
      "a market economy",
      "economy of scale"
    ],
    "synonyms": [
      "financial system",
      "frugality",
      "thrift"
    ],
    "antonyms": [
      "extravagance",
      "waste"
    ],
    "cognates": [
      "ecology",
      "ecumenical",
      "monoecious",
      "dioecious"
    ],
    "irregularities": [
      "root-teaching-required：economy 是 οἶκος「家宅·居所」根 A2 名词入口——eco-(家宅、家产) + -nomy(管理、法则) 把“经济”还原成“管理家宅的法则”，学生由此抓住 oec- = 家，再进 ecology(家宅之学) / ecumenical(普天下的) / monoecious(一宅) / dioecious(两宅) 就有共同抓手。",
      "词源引文：economy 经由中古英语 yconomye、古法语 yconomie 或中世纪拉丁 oeconomia 借自拉丁 oeconomia，源自希腊 οἰκονομία「management of a household, administration」，由 οἶκος「house」 + νέμω「distribute, allocate」构成——cache 原文明写 from grc οἶκος「house」 + νέμω「distribute, allocate」。",
      "术语边界：economy 有“经济体系”（the national economy）与“节约”（economy of scale / fuel economy）两层，两层都来自“把家产管好、不浪费”的钩子；与 economist / economic / economical 形近但词性与重音不同，needs-review：教学可把 economical（节约的）与 economic（经济的）单独列为形近辨析。",
      "词频注记：frequencyRank 1500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'economy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*weyḱ-|*nem-|id2=distribute}}\nFrom {{inh|en|enm|yconomye}}, {{m|enm|yconomy}}, borrowed via {{der|en|fro|yconomie}} or [[w:Medieval Latin|Medieval Latin]]<ref>{{R:MED Online|īconomī(e|n|MED21656}}</ref> from {{der|en|la|oeconomia}}, from {{der|en|grc|οἰκονομία||management of a household, administration}}, from {{m|grc|οἶκος||house}} + {{m|grc|νέμω||distribute, allocate}}. {{surf|en|eco-|-nomy}}. The first recorded sense of the word '''economy''', found in a work possibly composed in 1440, is “the management of economic affairs”, in this case, of a monastery.",
      "sourceUrl": "https://en.wiktionary.org/wiki/economy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ecology",
    "surface": "ecology",
    "ipa": {
      "uk": "/ɪˈkɒl.ə.d͡ʒi/",
      "us": "/ɪˈkɑ.lə.d͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "oec"
    ],
    "cefr": "B2",
    "frequencyRank": 6200,
    "difficulty": 2,
    "gloss": "生态学；生态",
    "decomposition": [
      {
        "form": "eco",
        "lemma": "ϝοῖκος / οἶκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "家宅·居所"
      },
      {
        "form": "logy",
        "lemma": "-logia（…学）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "研究家宅里住客关系的学问"
      }
    ],
    "morphemeGloss": "eco-(οἶκος「家宅、居住地」) + -logy(-logia 学问)：研究生物居住的家宅及其内部关系的学问 → 生态学；一片区域里生物与环境的关系 → 生态",
    "mnemonic": "生物老师把一片森林当成一栋大房子，研究屋里每个房客怎么抢光、怎么共处——家宅之学就是 ecology",
    "examples": [
      {
        "en": "The team studied the ecology of the wetland before approving the construction plan.",
        "zh": "团队在批准建设计划之前，研究了这片湿地的生态。"
      }
    ],
    "collocations": [
      "marine ecology",
      "forest ecology",
      "the ecology of a lake"
    ],
    "synonyms": [
      "environmental science",
      "ecosystem study"
    ],
    "antonyms": [
      "urbanization pressure"
    ],
    "cognates": [
      "economy",
      "ecumenical",
      "monoecious",
      "dioecious"
    ],
    "irregularities": [
      "root-teaching-required：ecology 是 οἶκος「家宅·居所」根 B2 名词入口——eco-(家宅、居住地) + -logy(…学) 把“生态学”还原成“研究家宅里住客关系的学问”，学生由此抓住 oec- = 家，再进 economy(家政管理) / ecumenical(普天下的) / monoecious(一宅) / dioecious(两宅) 就有共同抓手。",
      "词源引文：ecology 是德语 Ökologie 的借词，由 Ernst Haeckel 于 1866 年创造，源自希腊 οἶκος「house」 + -λογία「study of」——cache 原文明写 from grc οἶκος「house」 + -λογία「study of」。",
      "术语边界：ecology 指“生态学”这门学科，也可指“某一区域的生态状况”；与 economy（家政管理）同出 οἶκος，但 -logy(学) 与 -nomy(管理) 决定了“研究”与“管理”的差别；与 ecological / ecologist 同根不同词性。",
      "词频注记：frequencyRank 6200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ecology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:clq|de:Ökologie|tree=1}}\n{{calque|en|de|Ökologie}} (coined in 1866 by {{w|Ernst Haeckel}}), from {{der|en|grc|οἶκος|t=house}} + {{m|grc|-λογία|t=study of}}. {{surf|en|eco-|-logy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/ecology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ecumenical",
    "surface": "ecumenical",
    "ipa": {
      "uk": "/ˌiːk.jʊˈmɛ.nɪ.kəl/",
      "us": "/ˌɛk.jʊˈmɛ.nɪ.kəl/"
    },
    "pos": "adj",
    "rootIds": [
      "oec"
    ],
    "cefr": "C1",
    "frequencyRank": 24000,
    "difficulty": 3,
    "gloss": "普世的，大公的；世界性的",
    "decomposition": [
      {
        "form": "ecumen",
        "lemma": "ϝοῖκος / οἶκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "家宅·居所"
      },
      {
        "form": "ical",
        "lemma": "-ikos + -alos（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与整个有人居住的世界有关的"
      }
    ],
    "morphemeGloss": "ecumen-(οἰκουμένη「有人居住的世界」的词干，本义仍是“有人居住的家宅”) + -ical(-ikos + -alos 与…有关的形容词尾)：与整个有人居住的世界有关的 → 普世的、大公的；跨教派或跨文化的 → 世界性的",
    "mnemonic": "不同教派的领袖坐在同一张长桌前，承认彼此都住在这颗星球的同一栋“房子”里——把全世界当成一个家，就是 ecumenical",
    "examples": [
      {
        "en": "The ecumenical service brought together Christians, Jews, and Muslims for a shared prayer for peace.",
        "zh": "这场普世礼拜把基督徒、犹太教徒和穆斯林聚在一起，共同为和平祈祷。"
      }
    ],
    "collocations": [
      "an ecumenical council",
      "an ecumenical service",
      "ecumenical dialogue"
    ],
    "synonyms": [
      "universal",
      "interdenominational",
      "worldwide"
    ],
    "antonyms": [
      "sectarian",
      "denominational"
    ],
    "cognates": [
      "economy",
      "ecology",
      "monoecious",
      "dioecious"
    ],
    "irregularities": [
      "root-teaching-required：ecumenical 是 οἶκος「家宅·居所」根 C1 形容词入口——ecumen-(οἰκουμένη「有人居住的世界」词干) + -ical(与…有关的) 把“普世的”还原成“与整个有人居住的世界有关的”，学生由此看到 oec- 不只拼出 economy / ecology，还能长出“全世界是一家”的形容词，再进 monoecious / dioecious 就有共同抓手。",
      "词源引文：ecumenical 由 ecumenic + al 构成，整体来自 ecumene + -ical；cache 原文给出 suffix ecumenic + al 与 surf ecumene -ical 的构词链，词根侧 οἰκουμένη「有人居住的世界」由 roots.sample 的 οἶκος 冻结事实支撑。",
      "术语边界：ecumenical 主要用于宗教语境（ecumenical council / dialogue / service），指跨教派的合一与对话；也引申为“世界性的、普世的”，但不如 universal 常用；与 cosmopolitan（世界性的、见多识广的）不同，后者偏向人的文化视野。",
      "词频注记：frequencyRank 24000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ecumenical'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{suffix|en|ecumenic|al}}. {{surf|en|ecumene|-ical}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/ecumenical",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "monoecious",
    "surface": "monoecious",
    "ipa": {
      "uk": "/məˈniː.ʃəs/",
      "us": "/məˈniː.ʃəs/"
    },
    "pos": "adj",
    "rootIds": [
      "oec"
    ],
    "cefr": "C2",
    "frequencyRank": 72000,
    "difficulty": 3,
    "gloss": "（植物）雌雄同株的",
    "decomposition": [
      {
        "form": "mono",
        "lemma": "μόνος（单一的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "只有一处居所"
      },
      {
        "form": "oec",
        "lemma": "ϝοῖκος / οἶκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "家宅·居所"
      },
      {
        "form": "ious",
        "lemma": "-ious（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "在一栋房子里完成繁殖的"
      }
    ],
    "morphemeGloss": "mono-(μόνος 单一的) + oec-(οἶκος 家宅、居所) + -ious(与…有关的形容词尾)：雌花与雄花长在同一株、同一“宅”里的 → 雌雄同株的",
    "mnemonic": "玉米同一株上既有顶端的雄花，又有叶腋里的雌花，像一栋房子里住着夫妻俩——mono(一) + oec(宅) 就是 monoecious",
    "examples": [
      {
        "en": "Maize is monoecious, with male tassels and female ears on the same plant.",
        "zh": "玉米是雌雄同株植物，同一株上既有雄穗又有雌穗。"
      }
    ],
    "collocations": [
      "a monoecious plant",
      "monoecious flowers",
      "monoecious species"
    ],
    "synonyms": [
      "hermaphroditic plant"
    ],
    "antonyms": [
      "dioecious"
    ],
    "cognates": [
      "economy",
      "ecology",
      "ecumenical",
      "dioecious"
    ],
    "irregularities": [
      "root-teaching-required：monoecious 是 οἶκος「家宅·居所」根 C2 形容词入口——mono-(单一的) + oec-(家宅) + -ious(与…有关的) 把“雌雄同株”还原成“雌雄两性同住一栋房子里”，学生由此抓住 oec- = 宅，再与 dioecious(两宅、雌雄异株) 对照，就能记住这组植物学术语。",
      "词源引文：monoecious 由希腊 μόνος「alone, solitary」 + οἶκος「house, dwelling-place」构成，等价于 mono- + -oecious——cache 原文明写 from grc μόνος + οἶκος, t1=alone, solitary, t2=house, dwelling-place。",
      "术语边界：monoecious 是植物学术语，指雌花与雄花长在同一植株上，不是“雌雄同体动物”的一般说法；与 dioecious（雌雄异株）相对，-oecious 中的 oec 就是“宅”，一宅 / 两宅是本根最强钩子。",
      "词频注记：frequencyRank 72000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monoecious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|-}} {{af|grc|μόνος|οἶκος|t1=alone, solitary|t2=house, dwelling-place|nocat=1}}, equivalent to {{affix|en|mono-|-oecious}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/monoecious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dioecious",
    "surface": "dioecious",
    "ipa": {
      "uk": "/daɪ̯ˈiːʃəs/",
      "us": "/daɪ̯ˈiːʃəs/"
    },
    "pos": "adj",
    "rootIds": [
      "oec"
    ],
    "cefr": "C2",
    "frequencyRank": 73000,
    "difficulty": 3,
    "gloss": "（植物）雌雄异株的",
    "decomposition": [
      {
        "form": "di",
        "lemma": "δύο（二、两）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "分成两处居所"
      },
      {
        "form": "oec",
        "lemma": "ϝοῖκος / οἶκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "家宅·居所"
      },
      {
        "form": "ious",
        "lemma": "-ious（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "在两栋房子里分别完成繁殖的"
      }
    ],
    "morphemeGloss": "di-(δύο 二、两) + oec-(οἶκος 家宅、居所) + -ious(与…有关的形容词尾)：雌花与雄花分别长在两株、两“宅”里的 → 雌雄异株的",
    "mnemonic": "菠菜分雄株和雌株，像夫妻分开住两栋房子——di(两) + oec(宅) 把一株拆成两宅，就是 dioecious",
    "examples": [
      {
        "en": "In dioecious species such as holly, male and female flowers grow on separate plants.",
        "zh": "在冬青等雌雄异株物种中，雄花和雌花分别长在不同的植株上。"
      }
    ],
    "collocations": [
      "a dioecious plant",
      "dioecious species",
      "dioecious flowers"
    ],
    "synonyms": [
      "separate-sexed plant"
    ],
    "antonyms": [
      "monoecious"
    ],
    "cognates": [
      "economy",
      "ecology",
      "ecumenical",
      "monoecious"
    ],
    "irregularities": [
      "root-teaching-required：dioecious 是 οἶκος「家宅·居所」根 C2 形容词入口——di-(两) + oec-(家宅) + -ious(与…有关的) 把“雌雄异株”还原成“雌雄两性分住两栋房子”，与 monoecious(一宅) 构成完美对照，学生由此抓住 oec- = 宅，再进 economy / ecology / ecumenical 就有共同抓手。",
      "词源引文：dioecious 由 di + oecious 构成的 confix，-oecious 与希腊 οἶκος「house」相连——cache 原文给出 From confix en di oecious 的构词链，词根侧 οἶκος 由 roots.sample 冻结事实支撑。",
      "术语边界：dioecious 是植物学术语，指雌花与雄花分别长在不同植株上；与 monoecious（雌雄同株）相对，di-「两」 + oec-「宅」就是“两栋房子”，是本根最直观的记法。",
      "词频注记：frequencyRank 73000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dioecious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|di|oecious}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dioecious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "local",
    "surface": "local",
    "ipa": {
      "uk": "/ˈləʊ.kl̩/",
      "us": "/ˈloʊ.kl̩/"
    },
    "pos": "adj",
    "rootIds": [
      "loc"
    ],
    "cefr": "A2",
    "frequencyRank": 720,
    "difficulty": 1,
    "gloss": "当地的，本地的；局部的",
    "decomposition": [
      {
        "form": "loc",
        "lemma": "locus / locare",
        "type": "root",
        "lang": "latin",
        "coreImage": "地点·场所"
      },
      {
        "form": "al",
        "lemma": "-ālis（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与某个地点有关的"
      }
    ],
    "morphemeGloss": "loc-(locus「地点、场所」的词干) + -al(-ālis 与…有关的形容词尾)：与某个具体地点有关的 → 当地的、本地的；只涉及某一部分地点的 → 局部的",
    "mnemonic": "出差到泉州，同事推荐的“本地”小吃店就在酒店后巷，老板认得每位常客——和这个地点绑在一起的，就是 local",
    "examples": [
      {
        "en": "We asked a local guide to show us the oldest temple in the neighborhood.",
        "zh": "我们请了一位当地向导，带我们去看社区里最古老的寺庙。"
      }
    ],
    "collocations": [
      "local resident",
      "local government",
      "local customs"
    ],
    "synonyms": [
      "nearby",
      "native",
      "regional"
    ],
    "antonyms": [
      "national",
      "international",
      "global"
    ],
    "cognates": [
      "locate",
      "location",
      "locomotion",
      "allocate"
    ],
    "irregularities": [
      "root-teaching-required：local 是 locus / locare「地点·场所」根 A2 形容词入口——loc-(地点) + -al(与…有关的) 把“当地的”还原成“与某个地点有关的”，学生由此抓住 loc- = 地点，再进 locate(放到地点) / location(地点本身) / locomotion(从一地移动) / allocate(放到指定地点) 就有共同抓手。",
      "词源引文：local 经中古英语 local、古法语 local 借自拉丁 locālis「belonging to a place」，最终源自拉丁 locus「a place」——cache 原文明写 from la lat locālis「belonging to a place」, ultimately from la locus「a place」。",
      "术语边界：local 有“当地的、本地的”（local resident / local government）与“局部的”（local infection / local effect）两层，两层都来自“只涉及某个地点”；与 located（位于…的）不同，local 是“属于此地”，located 是“被放在某地”。",
      "词频注记：frequencyRank 720 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'local'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*stel-}}\nFrom {{inh|en|enm|local}}, from {{der|en|la-lat|locālis|t=belonging to a place}}, possibly also via {{der|en|fro|local}}; ultimately from {{der|en|la|locus|t=a place}}.\n\nThe {{l|en|local|id=ring|ring-theoretic senses}} derive from {{w|Wolfgang Krull|Krull}}, who first referred to Noetherian commutative rings with a unique maximal ideal as \"Stellenring\" ({{compound|de|Stellen|ring|t1=place|nocat=1}}) in 1938.<ref>Krull, Wolfgang. \"Dimensionstheorie in Stellenringen [47]\". Volume 1+2, edited by Paulo Ribenboim, Berlin, Boston: De Gruyter, 1999, pp. 730-734. https://doi.org/10.1515/9783110801026.730</ref> The term was inspired by [[algebraic geometry]], where local rings encode information about the behavior of curves (surfaces, etc.) at points; hence, describe \"local\" behavior.",
      "sourceUrl": "https://en.wiktionary.org/wiki/local",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "locate",
    "surface": "locate",
    "ipa": {
      "uk": "/lə(ʊ)ˈkeɪt/",
      "us": "/ˈloʊˌkeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "loc"
    ],
    "cefr": "A2",
    "frequencyRank": 1800,
    "difficulty": 1,
    "gloss": "找到…的位置；位于",
    "decomposition": [
      {
        "form": "loc",
        "lemma": "locus / locare",
        "type": "root",
        "lang": "latin",
        "coreImage": "地点·场所"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "把人或物放到某个地点的动作"
      }
    ],
    "morphemeGloss": "loc-(locus 地点；locāre 放置) + -ate(-āre 动词尾)：把人或物放到某个地点 → 找到…的位置；自身处于某个地点 → 位于",
    "mnemonic": "消防员用热成像仪在一栋黑楼里 locate 受困者——把目标放回正确的地点坐标，就是 loc(地点) + ate(放置)",
    "examples": [
      {
        "en": "Rescuers used a drone to locate the missing hiker in the dense forest.",
        "zh": "救援人员用无人机在茂密的森林里找到了失踪徒步者的位置。"
      }
    ],
    "collocations": [
      "locate a building",
      "locate the source",
      "be located in"
    ],
    "synonyms": [
      "find",
      "place",
      "situate"
    ],
    "antonyms": [
      "misplace",
      "lose"
    ],
    "cognates": [
      "local",
      "location",
      "locomotion",
      "allocate"
    ],
    "irregularities": [
      "root-teaching-required：locate 是 locus / locare「地点·场所」根 A2 动词入口——loc-(地点、放置) + -ate(-āre 动词尾) 把“定位、位于”还原成“把东西放到地点上”，学生由此抓住 loc- 的动词用法，再进 local(与地点有关的) / location(地点本身) / locomotion(从一地移动) / allocate(放到指定地点) 就有共同抓手。",
      "词源引文：locate 借自拉丁 locātus，locō「to place」的完成被动分词，由 locus「place」 + -ō(构成动词的词尾) 构成，-ate 是动词构成后缀——cache 原文明写 from la locus「place」 + la -ō「denominative verb-forming suffix」。",
      "术语边界：locate 有两个常用方向——“找到…的位置”（locate the source）与“位于、设在”（The office is located in …）；与 location（名词“位置、地点”）同根不同词性，needs-review：本台账 pos=v，取动词主干，若证据层判定应考“位于”义，需在 gloss 层固定方向。",
      "词频注记：frequencyRank 1800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'locate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*stel-}}\n{{bor+|en|la|locātus}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|locō||to place}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}}), from {{m|la|locus||place}} + {{m|la|-ō|id=denominative|pos=verb-forming suffix}}. Cognate with {{cog|fr|louer}}; see also {{l|en|local}} and {{l|en|lieu}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/locate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "location",
    "surface": "location",
    "ipa": {
      "uk": "/ləʊˈkeɪʃən/",
      "us": "/loʊˈkeɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "loc"
    ],
    "cefr": "A2",
    "frequencyRank": 980,
    "difficulty": 1,
    "gloss": "位置，地点；定位",
    "decomposition": [
      {
        "form": "loc",
        "lemma": "locus / locare",
        "type": "root",
        "lang": "latin",
        "coreImage": "地点·场所"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（行为、结果的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被放置出来的那个地点"
      }
    ],
    "morphemeGloss": "loc-(locus 地点；locāre 放置) + -ation(-ātiō 行为、结果的名词尾)：放置行为所产生的地点 → 位置、地点；确定坐标的过程 → 定位",
    "mnemonic": "外卖 App 关掉 location 权限，骑手就找不到你家楼栋——被放到地图上的那个点，就是 location",
    "examples": [
      {
        "en": "The store’s location near the station brings in a steady stream of customers.",
        "zh": "这家店靠近车站的位置带来了源源不断的顾客。"
      }
    ],
    "collocations": [
      "a prime location",
      "the location of the incident",
      "geographic location"
    ],
    "synonyms": [
      "place",
      "site",
      "position"
    ],
    "antonyms": [
      "displacement"
    ],
    "cognates": [
      "local",
      "locate",
      "locomotion",
      "allocate"
    ],
    "irregularities": [
      "root-teaching-required：location 是 locus / locare「地点·场所」根 A2 名词入口——loc-(地点、放置) + -ation(行为、结果的名词尾) 把“位置、地点”还原成“放置行为产生的那个点”，学生由此抓住 loc- 的名词形态，再进 local / locate / locomotion / allocate 就有共同抓手。",
      "词源引文：location 借自拉丁 locatio, locationis「a placing」，源自 locāre「to place, put, set, let」，再源自 locus「a place」，等价于 locate + -ion——cache 原文明写 from la locāre「to place, put, set, let」, from la locus「a place」。",
      "术语边界：location 既是“位置、地点”（a prime location），也可指“定位”这一动作或技术结果（GPS location）；与 local（形容词“当地的”）同根，但 location 是名词，不能用 “a location shop” 表示“本地商店”，应说 “a local shop”。",
      "词频注记：frequencyRank 980 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'location'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*stel-}}\nBorrowed from {{bor|en|la|locatio|locatio, locationis|a placing}}, from {{m|la|locare||to place, put, set, let}}, from {{m|la|locus||a place}}. Equivalent to {{suffix|en|locate|ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/location",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "locomotion",
    "surface": "locomotion",
    "ipa": {
      "uk": "/ləʊ.kəˈməʊ.ʃən/",
      "us": "/ˌloʊ.kəˈmoʊ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "loc"
    ],
    "cefr": "B1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "运动，移动；运动能力",
    "decomposition": [
      {
        "form": "loco",
        "lemma": "locus / locare",
        "type": "root",
        "lang": "latin",
        "coreImage": "地点·场所"
      },
      {
        "form": "motion",
        "lemma": "-mōtiō（移动、运动的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "从一个地点到另一个地点的移动"
      }
    ],
    "morphemeGloss": "loco-(locus 的夺格 locō「from a place」) + -motion(mōtiō 移动、运动)：从一个地点到另一个地点的移动 → 运动、移动；生物自身移动的能力 → 运动能力",
    "mnemonic": "企鹅在冰面上摇摇摆摆，陆地上的 locomotion 看着笨拙，一入水却像鱼雷——“从一地到另一地”的本事就是 locomotion",
    "examples": [
      {
        "en": "The museum exhibit explained how different animals achieve locomotion on land and in water.",
        "zh": "博物馆的展品解释了不同动物如何在陆地和水中实现运动。"
      }
    ],
    "collocations": [
      "modes of locomotion",
      "aquatic locomotion",
      "human locomotion"
    ],
    "synonyms": [
      "movement",
      "propulsion",
      "travel"
    ],
    "antonyms": [
      "stillness",
      "immobility"
    ],
    "cognates": [
      "local",
      "locate",
      "location",
      "allocate"
    ],
    "irregularities": [
      "root-teaching-required：locomotion 是 locus / locare「地点·场所」根 B1 名词入口——loco-(从一地) + motion(移动) 把“运动”还原成“从一个地点到另一个地点的移动”，学生由此抓住 loc- 不只是静态地点，还能构成“移动”义，再进 local / locate / location / allocate 就有共同抓手。",
      "词源引文：locomotion 经法语 locomotion 借自拉丁 locō（locus 的夺格「from a place」）+ mōtiōnem「motion, a moving」，mōtiō 源自 moveō「move; change, exchange, go in or out, quit」——cache 原文明写 from la locō (ablative of locus「place」) + la mōtiōnem「motion」。",
      "术语边界：locomotion 是“运动、移动”，强调生物或物体从一处到另一处的移动方式与能力；与 location（位置、地点）形近但方向相反——location 是“点”，locomotion 是“从点到点的移动”；与 locomotive（机车，名词/形容词）同根不同词性。",
      "词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'locomotion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*m(y)ewh₁-}}\nFrom {{der|en|fr|locomotion}}, from {{der|en|la|locō|lit=from a place}} ([[ablative case|ablative]] of {{m|la|locus|t=place}}) + {{m|la|mōtiōnem||motion, a moving}} (nominative {{m|la|mōtio}}), from {{der|en|la|moveō|movēre|t=move; change, exchange, go in or out, quit}}, from {{der|en|ine-pro|*m(y)ewh₁-|t=to move, drive}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/locomotion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "allocate",
    "surface": "allocate",
    "ipa": {
      "uk": "/ˈæl.ə.keɪt/",
      "us": "/ˈæl.əˌkeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "loc"
    ],
    "cefr": "B2",
    "frequencyRank": 8800,
    "difficulty": 2,
    "gloss": "分配，拨出",
    "decomposition": [
      {
        "form": "al",
        "lemma": "ad-（朝向，l 前同化为 al-）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把资源朝向指定地点送"
      },
      {
        "form": "loc",
        "lemma": "locus / locare",
        "type": "root",
        "lang": "latin",
        "coreImage": "地点·场所"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "把资源放到指定地点的动作"
      }
    ],
    "morphemeGloss": "al-(ad- 朝向，l 前同化为 al-) + loc-(locus 地点；locāre 放置) + -ate(-āre 动词尾)：把资源朝向某个指定地点放置 → 分配、拨出",
    "mnemonic": "项目经理把一笔预算 allocate 给测试组，而不是市场部——把钱放到指定的“地点”，就是 al(朝向) + loc(地点) + ate(放置)",
    "examples": [
      {
        "en": "The committee decided to allocate more funds to rural schools next year.",
        "zh": "委员会决定明年向农村学校拨出更多资金。"
      }
    ],
    "collocations": [
      "allocate funds",
      "allocate resources",
      "allocate time for"
    ],
    "synonyms": [
      "assign",
      "distribute",
      "earmark",
      "apportion"
    ],
    "antonyms": [
      "withhold",
      "reserve"
    ],
    "cognates": [
      "local",
      "locate",
      "location",
      "locomotion"
    ],
    "irregularities": [
      "root-teaching-required：allocate 是 locus / locare「地点·场所」根 B2 动词入口——ad-(朝向) + loc-(地点、放置) + -ate(-āre 动词尾) 把“分配、拨出”还原成“把资源放到指定地点”，学生由此抓住 loc- 的“放置”动词义，再进 local / locate / location / locomotion 就有共同抓手，同时学会 ad- 在 l 前同化为 al-。",
      "词源引文：allocate 借自拉丁 allocātus，allocō 的完成被动分词，allocō = ad-「to」 + locō，-ate 是动词构成后缀——cache 原文明写 from la ad-「to」 + la locō。",
      "术语边界：allocate 是“分配、拨出”，强调把资源（资金、时间、人力）放到指定用途或对象上；与 locate（找到位置）形近但前缀不同——allocate 是 ad-「朝向」 + loc-，locate 是 loc- 本身；与 allow（ad- + ludere 词源不同）虽拼写相近但异源，needs-review：可在人工审核时补一条形近辨析。",
      "词频注记：frequencyRank 8800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'allocate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wikidata lexeme|L106}}\nFrom {{bor|en|la|allocātus}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{der|en|la|allocō}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}}), from {{m|la|ad-||to}} + {{m|la|locō}}. {{dbt|en|allow}}. {{surf|en|al-#Etymology_2|locate}}.\n\n====Pronunciation====\n* {{enPR|ăl'ə-kāt}}\n** {{IPA|en|/ˈæl.ə.keɪt/|a=RP,SSB}}\n*** {{audio|en|LL-Q1860 (eng)-Vealhurl-allocate.wav|a=Berkshire,SSB}}\n** {{IPA|en|/ˈæl.əˌkeɪt/|/ˈæl.oʊˌkeɪt/|a=GA,CA}}\n** {{IPA|en|/ˈæl.ə.kæɪt/|a=AU}}\n** {{IPA|en|/ˈɛl.ə.kæɪt/|a=NZ}}\n\n====Verb====\n{{en-verb}}\n\n# To [[set aside]] for a [[purpose]].\n#: {{syn|en|appropriate|earmark|Thesaurus:set apart}}\n#: {{ux|en|Please do not eat the meringue, as it is '''allocated''' for the dinner party tomorrow.}}\n#* {{quote-journal|en|date=2024 January 10|author=Chris Gilson|title=RAIL's famous five...|journal=RAIL|issue=1000|page=27|text=By March 1994, it had moved to Cardiff Canton, and was still '''allocated''' there when its nameplates were taken off in March 1997.}}\n# To [[distribute]] according to a [[plan]], generally followed by the [[adposition]] {{m|en|to}}.\n#: {{ux|en|The bulk of K–12 education funds are '''allocated''' to school districts that in turn pay for the cost of operating schools.}}\n# {{lb|en|computing}} To [[reserve]] a portion of [[memory]] for use by a computer program.\n#: {{ant|en|free|deallocate}}\n#* {{quote-book|en|year=2011|author=José M. Garrido; Richard Schlesinger; Kenneth Hoganson|title=Principles of Modern Operating Systems|edition=2nd|publisher=Jones & Bartlett Publishers|isbn=9781449626341|page=264|pageurl=https://books.google.com/books?id=Ldeg8p4rPwMC&pg=PA264&dq=%22allocates+memory%22&hl=&cd=28&source=gbs_api#v=onepage&q=%22allocates%20memory%22&f=false|text=The memory manager '''allocates''' memory to requesting processes until there is no more memory available or until there are no more processes waiting for memory.}}\n\n=====Derived terms=====\n{{col|en|malloc|allocable|allocatable|allocatee|allocative|allocator|misallocate|overallocate|preallocate|reallocate|suballocate|underallocate}}\n\n=====Related terms=====\n{{col|en\n|allocable\n|allocation\n|lieu\n|locate}}\n\n=====Translations=====\n{{trans-top-see|to set aside for a purpose|earmark}}\n* Arabic: {{t|ar|خَصَّصَ}}\n* Azerbaijani: {{t|az|təxsis etmək}}, {{t+|az|ayırmaq}}\n* Bulgarian: {{t|bg|заде́лям}}, {{t+|bg|предназначавам}}\n* Czech: {{t|cs|vyčlenit|pf}}, {{t+|cs|alokovat|impf|pf}}, {{t|cs|vyčleňovat|impf}}\n* Esperanto: {{t|eo|asigni}}\n* Estonian: {{t|et|varuma}}\n* Finnish: {{t+|fi|varata}}, {{t+|fi|allokoida}}\n* French: {{t+|fr|allouer}}\n* German: {{t|de|belegen, zuordnen}}\n* Hindi: {{t|hi|आवंटन करना}}, {{t|hi|आवंटित करना}}\n* Hungarian: {{t+|hu|félretesz}}, {{t+|hu|tartalékol}}\n* Irish: {{t|ga|gearr}}\n* Italian: {{t+|it|stanziare}}, {{t+|it|assegnare}}\n* Japanese: {{t+|ja|取り置く|tr=とりおく, torioku}}\n* Persian: {{t+|fa|اختصاص دادن}}\n* Polish: {{t+|pl|przydzielać|impf}}, {{t+|pl|przydzielić|pf}}, {{t|pl|asygnować|impf}} {{qualifier|money|literary}}, {{t|pl|wyasygnować|pf}} {{qualifier|money|literary}}\n* Portuguese: {{t+|pt|alocar}}\n* Romanian: {{t+|ro|aloca}}, {{t+|ro|repartiza}}\n* Russian: {{t+|ru|выделя́ть|impf}}, {{t+|ru|вы́делить|pf}}, {{t+|ru|назнача́ть|impf}}, {{t+|ru|назна́чить|pf}}, {{t+|ru|предназнача́ть|impf}}, {{t+|ru|предназна́чить|pf}}\n* Spanish: {{t+|es|asignar}}, {{t+|es|adjudicar}}\n* Swedish: {{t+|sv|avsätta}}\n* Tagalog: {{t|tl|ilaan}}\n* Turkish: {{t+|tr|tahsis etmek}}, {{t+|tr|ayırmak}}\n{{trans-bottom}}\n\n{{trans-top|to distribute according to a plan}}\n* Bulgarian: {{t+|bg|разпределям}}, {{t+|bg|отпускам}}\n* Chinese:\n*: Mandarin: {{t+|cmn|分配|tr=fēnpèi}}\n* Estonian: {{t|et|jaotama}}\n* Finnish: {{t+|fi|jyvittää}}, {{t+|fi|jakaa}}\n* French: {{t+|fr|allouer}}\n* German: {{t+|de|zuteilen}}\n* Hindi: {{t|hi|आवंटित करना}}, {{t|hi|आवंटन करना}}\n* Hungarian: {{t+|hu|kioszt}}, {{t+|hu|beoszt}}, {{t|hu|allokál}}, {{t+|hu|juttat}}, {{t+|hu|kijelöl}}, {{t+|hu|kiutal}}, {{t+|hu|engedélyez}}, {{t+|hu|meghatároz}}, {{t+|hu|megállapít}}, {{t+|hu|előirányoz}}, {{t+|hu|eloszt}}, {{t+|hu|szétoszt}}\n* Irish: {{t|ga|gearr}}\n* Japanese: {{t+|ja|配置|alt=配置する|tr=はいちする, haichi suru}}\n* Māori: {{t|mi|whakarato}}, {{t|mi|toha}}, {{t|mi|tohatoha}}, {{t|mi|tuw(h)a}}, {{t|mi|tuw(h)atuw(h)a}}\n* Polish: {{t+|pl|przydzielić}}\n* Portuguese: {{t+|pt|alocar}}\n* Russian: {{t+|ru|распределя́ть|impf}}, {{t+|ru|распредели́ть|pf}}\n* Turkish: {{t+|tr|paylaştırmak}}\n{{trans-bottom}}\n\n{{trans-top|computing: to reserve a portion of memory for use by a computer program}}\n* Azerbaijani: {{t|az|yer ayırmaq}}\n* Esperanto: {{t+|eo|okupi}}, {{t+|eo|krei}}, {{t|eo|disponigi}}\n* Finnish: {{t+|fi|varata}}\n* French: {{t+|fr|allouer}}\n* German: {{t+|de|allozieren}}\n* Hungarian: {{t+|hu|lefoglal}}, {{t+|hu|kioszt}}\n* Italian: {{t+|it|allocare}}\n* Japanese: {{t+|ja|割り振る|tr=warifuru}}\n* Polish: {{t|pl|alokować|impf}}\n* Portuguese: {{t+|pt|alocar}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/allocate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cephalopod",
    "surface": "cephalopod",
    "ipa": {
      "uk": "/ˈsɛfələˌpɒd/",
      "us": "/ˈsɛfələpɑd/"
    },
    "pos": "n",
    "rootIds": [
      "cephal"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "头足类动物（如章鱼、乌贼、鹦鹉螺）",
    "decomposition": [
      {
        "form": "cephal",
        "lemma": "κεφαλή",
        "type": "root",
        "lang": "greek",
        "coreImage": "头·脑壳"
      },
      {
        "form": "opod",
        "lemma": "-pous / podos（足、脚）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "从头周围伸出的足"
      }
    ],
    "morphemeGloss": "cephal-(κεφαλή 头) + -opod(-pous / podos 足、脚)：足长在头部周围的动物 → 头足类动物",
    "mnemonic": "章鱼的八条腕足全从“头”周围伸出来，像一圈脚围住脑壳——头(cephal) + 足(opod) 就是 cephalopod",
    "examples": [
      {
        "en": "The octopus is a cephalopod known for its intelligence and camouflage.",
        "zh": "章鱼是一种以聪明和伪装能力著称的头足类动物。"
      }
    ],
    "collocations": [
      "marine cephalopod",
      "cephalopod species",
      "a cephalopod shell"
    ],
    "synonyms": [
      "tentacled mollusc",
      "squid relative"
    ],
    "antonyms": [
      "gastropod",
      "bivalve"
    ],
    "cognates": [
      "encephalitis",
      "cephalic",
      "encephalopathy",
      "microcephaly"
    ],
    "irregularities": [
      "root-teaching-required：cephalopod 是 κεφαλή「头·脑壳」根 C1 名词入口——cephal-(头) + -opod(足) 把“头足类”还原成“足长在头周围的动物”，学生由此抓住 cephal- = 头，再进 encephalitis(脑炎) / cephalic(头部的) / encephalopathy(脑病) / microcephaly(小头) 就有共同抓手。",
      "词源引文：cephalopod 经法语 céphalopode 借入，源自希腊 κεφαλή「head」 + ποδός（πούς「foot, leg」的属格），等价于 cephalo- + -pod——cache 原文明写 from grc κεφαλή「head」 + grc ποδός, genitive singular of grc πούς「foot, leg」。",
      "术语边界：cephalopod 是软体动物门头足纲的总称，包括章鱼、乌贼、鱿鱼、鹦鹉螺；与 arthropod（节肢动物）拼写相近但词根不同——cephalo- 是“头”，arthro- 是“关节”。",
      "词频注记：frequencyRank 45000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephalopod'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|céphalopode}}, from {{der|en|grc|κεφαλή||head}} + {{m|grc|ποδός}}, genitive singular of {{m|grc|πούς||foot, leg}}. {{surf|en|cephalo-|-pod}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cephalopod",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "encephalitis",
    "surface": "encephalitis",
    "ipa": {
      "uk": "/ɛnˌsɛfəˈlaɪtɪs/",
      "us": "/ɛnˌkɛfəˈlaɪtɪs/"
    },
    "pos": "n",
    "rootIds": [
      "cephal"
    ],
    "cefr": "C1",
    "frequencyRank": 52000,
    "difficulty": 3,
    "gloss": "脑炎",
    "decomposition": [
      {
        "form": "en",
        "lemma": "en（在…里面）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "进入脑壳里面"
      },
      {
        "form": "cephal",
        "lemma": "κεφαλή",
        "type": "root",
        "lang": "greek",
        "coreImage": "头·脑壳"
      },
      {
        "form": "itis",
        "lemma": "-itis（炎症）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "脑组织发炎的状态"
      }
    ],
    "morphemeGloss": "en-(在…里面) + cephal-(κεφαλή 头、脑) + -itis(炎症)：发生在脑壳里面的炎症 → 脑炎",
    "mnemonic": "蚊子叮咬后病毒钻进大脑，患者高烧、头痛、意识模糊——病毒在脑(en) 里点起的火(itis) 就是 encephalitis",
    "examples": [
      {
        "en": "The patient was treated for viral encephalitis after returning from the tropics.",
        "zh": "患者从热带地区回来后，因病毒性脑炎接受了治疗。"
      }
    ],
    "collocations": [
      "viral encephalitis",
      "herpes encephalitis",
      "a case of encephalitis"
    ],
    "synonyms": [
      "brain inflammation",
      "cerebral inflammation"
    ],
    "antonyms": [
      "encephalopathy"
    ],
    "cognates": [
      "cephalopod",
      "cephalic",
      "encephalopathy",
      "microcephaly"
    ],
    "irregularities": [
      "root-teaching-required：encephalitis 是 κεφαλή「头·脑壳」根 C1 名词入口——en-(在…里面) + cephal-(脑) + -itis(炎症) 把“脑炎”还原成“脑里的炎症”，学生由此抓住 cephal- 在医学词里的组合，再进 cephalopod(头足类) / cephalic(头部的) / encephalopathy(脑病) / microcephaly(小头) 就有共同抓手。",
      "词源引文：encephalitis 由 confix encephal + itis 构成，encephal 是“在脑里”的组合式，-itis 表示炎症——cache 原文给出 From confix en encephal itis 的构词链，词根侧 κεφαλή 由 roots.sample 冻结事实支撑。",
      "术语边界：encephalitis 是“脑炎”，强调炎症（-itis）；与 encephalopathy（脑病，-pathy 疾病）不同——encephalitis 特指发炎，encephalopathy 是更宽泛的脑部疾病，两者在医学上常需鉴别。",
      "词频注记：frequencyRank 52000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'encephalitis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|encephal|itis}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/encephalitis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cephalic",
    "surface": "cephalic",
    "ipa": {
      "uk": "/sɪˈfælɪk/",
      "us": "/ˈsɛfəlɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "cephal"
    ],
    "cefr": "C2",
    "frequencyRank": 64000,
    "difficulty": 3,
    "gloss": "头部的，头颅的",
    "decomposition": [
      {
        "form": "cephal",
        "lemma": "κεφαλή",
        "type": "root",
        "lang": "greek",
        "coreImage": "头·脑壳"
      },
      {
        "form": "ic",
        "lemma": "-ikos（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与头部有关的"
      }
    ],
    "morphemeGloss": "cephal-(κεφαλή 头、头颅) + -ic(-ikos 与…有关的形容词尾)：与头部有关的 → 头部的、头颅的",
    "mnemonic": "产检报告上写着 cephalic presentation，意思是宝宝头朝下、正对着产道——头部(cephal) 在下的体位就是 cephalic",
    "examples": [
      {
        "en": "The ultrasound confirmed a cephalic presentation, so the delivery could proceed normally.",
        "zh": "超声检查确认是头位，因此分娩可以正常进行。"
      }
    ],
    "collocations": [
      "cephalic index",
      "cephalic presentation",
      "cephalic region"
    ],
    "synonyms": [
      "cranial",
      "head-related"
    ],
    "antonyms": [
      "pelvic",
      "caudal"
    ],
    "cognates": [
      "cephalopod",
      "encephalitis",
      "encephalopathy",
      "microcephaly"
    ],
    "irregularities": [
      "root-teaching-required：cephalic 是 κεφαλή「头·脑壳」根 C2 形容词入口——cephal-(头、头颅) + -ic(与…有关的) 把“头部的”还原成“与头有关的”，学生由此抓住 cephal- 的形容词形态，再进 cephalopod(头足类) / encephalitis(脑炎) / encephalopathy(脑病) / microcephaly(小头) 就有共同抓手。",
      "词源引文：cephalic 经法语 céphalique、拉丁 cephalicus 借自希腊 κεφαλικός，由 κεφαλή「head」 + -ικός「-ic」构成——cache 原文明写 from grc κεφαλή「head」 + -ικός「-ic」。",
      "术语边界：cephalic 是“头部的、头颅的”，解剖学与产科常用（cephalic presentation 头位、cephalic index 头指数）；与 cephalopod（头足类动物，名词）同根不同词性，与 encephalic（脑的）形近但前者指整个头，后者指脑。",
      "词频注记：frequencyRank 64000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephalic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*gʰebʰ-}}\n{{ety|en|:bor|frm:cephalique|tree=1}}\nFrom {{uder|en|frm|cephalique//cephalicque}}, from {{der|en|la|cephalicus||cephalic}}, from {{der|en|grc|κεφαλικός||cephalic}}, from {{af|nocat=1|grc|κεφαλή<t:head>|-ικός<t:-ic>}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cephalic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "encephalopathy",
    "surface": "encephalopathy",
    "ipa": {
      "uk": "/ɛnˌsɛfəˈlɒpəθi/",
      "us": "/ɛnˌsɛfəˈlɒpəθi/"
    },
    "pos": "n",
    "rootIds": [
      "cephal"
    ],
    "cefr": "C2",
    "frequencyRank": 68000,
    "difficulty": 3,
    "gloss": "脑病",
    "decomposition": [
      {
        "form": "en",
        "lemma": "en（在…里面）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "发生在脑壳里面"
      },
      {
        "form": "cephal",
        "lemma": "κεφαλή",
        "type": "root",
        "lang": "greek",
        "coreImage": "头·脑壳"
      },
      {
        "form": "pathy",
        "lemma": "-patheia（疾病、病态）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "脑组织出现病变的状态"
      }
    ],
    "morphemeGloss": "en-(在…里面) + cephal-(κεφαλή 头、脑) + -pathy(-patheia 疾病、病态)：发生在脑部的疾病 → 脑病",
    "mnemonic": "长期酗酒导致肝性脑病，患者先是记错日期，后来连家人都认不清——脑(en) 里出了病(pathy)，就是 encephalopathy",
    "examples": [
      {
        "en": "The doctor diagnosed hepatic encephalopathy and adjusted the patient’s medication.",
        "zh": "医生诊断出肝性脑病，并调整了患者的用药。"
      }
    ],
    "collocations": [
      "hepatic encephalopathy",
      "metabolic encephalopathy",
      "a form of encephalopathy"
    ],
    "synonyms": [
      "brain disorder",
      "cerebral disease"
    ],
    "antonyms": [
      "encephalitis"
    ],
    "cognates": [
      "cephalopod",
      "encephalitis",
      "cephalic",
      "microcephaly"
    ],
    "irregularities": [
      "root-teaching-required：encephalopathy 是 κεφαλή「头·脑壳」根 C2 名词入口——en-(在…里面) + cephal-(脑) + -pathy(疾病、病态) 把“脑病”还原成“脑里的疾病”，学生由此抓住 cephal- 在医学词里的组合，并与 encephalitis(-itis 炎症) 形成“疾病 vs 炎症”的对照，再进 cephalopod / cephalic / microcephaly 就有共同抓手。",
      "词源引文：encephalopathy 由 confix encephalo- + -pathy 构成，-pathy 表示疾病或病态——cache 原文给出 From confix en encephalo- -pathy 的构词链，词根侧 κεφαλή 由 roots.sample 冻结事实支撑。",
      "术语边界：encephalopathy 是“脑病”，是比 encephalitis（脑炎）更宽的上位词，可由代谢、中毒、缺氧、遗传等多种原因引起；与 encephalitis 不是同义词，教学按后缀 -itis(炎症) vs -pathy(疾病) 分家。",
      "词频注记：frequencyRank 68000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'encephalopathy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|encephalo-|-pathy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/encephalopathy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "microcephaly",
    "surface": "microcephaly",
    "ipa": {
      "uk": "/ˌmaɪkɹoʊˈsɛfəli/",
      "us": "/ˌmaɪkɹoʊˈsɛfəli/"
    },
    "pos": "n",
    "rootIds": [
      "cephal"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "小头（畸形）",
    "decomposition": [
      {
        "form": "micro",
        "lemma": "μικρός（小的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "尺寸小于正常"
      },
      {
        "form": "cephal",
        "lemma": "κεφαλή",
        "type": "root",
        "lang": "greek",
        "coreImage": "头·脑壳"
      },
      {
        "form": "y",
        "lemma": "-y（名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "头围偏小的状态"
      }
    ],
    "morphemeGloss": "micro-(μικρός 小的) + cephal-(κεφαλή 头、头颅) + -y(名词尾)：头围明显小于正常的先天状态 → 小头畸形",
    "mnemonic": "婴儿体检时头围落在生长曲线最下面那一档，医生写下 microcephaly——“小(micro) 头(cephal)” 就是这个词的全部线索",
    "examples": [
      {
        "en": "The research team investigated whether Zika infection during pregnancy increases the risk of microcephaly.",
        "zh": "研究团队调查了孕期寨卡病毒感染是否会增加小头畸形的风险。"
      }
    ],
    "collocations": [
      "congenital microcephaly",
      "a case of microcephaly",
      "risk of microcephaly"
    ],
    "synonyms": [
      "small head",
      "nanocephaly"
    ],
    "antonyms": [
      "macrocephaly"
    ],
    "cognates": [
      "cephalopod",
      "encephalitis",
      "cephalic",
      "encephalopathy"
    ],
    "irregularities": [
      "root-teaching-required：microcephaly 是 κεφαλή「头·脑壳」根 C2 名词入口——micro-(小) + cephal-(头) + -y(名词尾) 把“小头”还原成“头围偏小的先天状态”，学生由此抓住 cephal- = 头，并与 macrocephaly(大头) 构成 micro-/macro- 对照，再进 cephalopod / encephalitis / cephalic / encephalopathy 就有共同抓手。",
      "词源引文：microcephaly 由 confix micro + cephaly 构成，cephaly 与希腊 κεφαλή「head」相连——cache 原文给出 From confix en micro cephaly 的构词链，词根侧 κεφαλή 由 roots.sample 冻结事实支撑。",
      "术语边界：microcephaly 是“小头畸形”，指头围显著小于同龄正常值，常伴随脑发育问题；与 microcephalon（脑本身小）形近，前者强调头颅外观，后者强调脑组织；与 macrocephaly（大头）是 micro-/macro- 的标准对偶。",
      "词频注记：frequencyRank 60000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'microcephaly'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|micro|cephaly}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/microcephaly",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "police",
    "surface": "police",
    "ipa": {
      "uk": "/pəˈliːs/",
      "us": "/pəˈlis/"
    },
    "pos": "n",
    "rootIds": [
      "poli"
    ],
    "cefr": "A2",
    "frequencyRank": 900,
    "difficulty": 1,
    "gloss": "警察；警方",
    "decomposition": [
      {
        "form": "polic",
        "lemma": "πόλις / πολίτης / πολιτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "城邦·都市"
      },
      {
        "form": "e",
        "lemma": "-e（法语名词词尾）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "维持城邦秩序的人或机构"
      }
    ],
    "morphemeGloss": "polic-(πολιτεία「城邦治理、城邦秩序」的词干，本义仍是城邦) + -e(法语名词词尾)：负责维持城邦秩序的人或机构 → 警察；作为一个集体 → 警方",
    "mnemonic": "深夜街头警灯闪烁，警车沿着城邦的主干道巡逻——守护城邦(polis) 秩序的那群人，就是 police",
    "examples": [
      {
        "en": "The police arrived within minutes and closed off the street after the alarm sounded.",
        "zh": "警报响起后，警察几分钟内就赶到并封锁了街道。"
      }
    ],
    "collocations": [
      "the local police",
      "police officer",
      "call the police"
    ],
    "synonyms": [
      "law enforcement",
      "constabulary",
      "officers"
    ],
    "antonyms": [
      "criminal",
      "offender"
    ],
    "cognates": [
      "policy",
      "politics",
      "metropolis",
      "cosmopolitan"
    ],
    "irregularities": [
      "root-teaching-required：police 是 πόλις「城邦·都市」根 A2 名词入口——polic-(城邦治理、城邦秩序) + -e(法语名词词尾) 把“警察、警方”还原成“维持城邦秩序的人或机构”，学生由此抓住 poli- = 城邦，再进 policy(城邦方针) / politics(城邦事务) / metropolis(母城) / cosmopolitan(世界城) 就有共同抓手。",
      "词源引文：police 经法语 police 借自拉丁 polītīa「state, government」，再源自希腊 πολιτεία；cache 原文明写 from la polītīa「state, government」, from grc πολιτεία，并注明 police / policy / polis / polity 为 doublet。",
      "术语边界：police 作名词时既可指“警察”这个个体集合（The police are here），也可指“警方”这一机构（call the police）；与 policy（政策、方针）形近但词义完全不同，needs-review：台账 pos=n、cefr=A2，照抄，不改。",
      "词频注记：frequencyRank 900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'police'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|frm:police|tree=1}}\nFrom {{der|en|frm|police}}, from {{der|en|la|polītīa||state, government}}, from {{der|en|grc|πολιτεία}}. {{doublet|en|policy|polis<id:police><t:police>|polity}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/police",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "policy",
    "surface": "policy",
    "ipa": {
      "uk": "/ˈpɒl.ə.si/",
      "us": "/ˈpɑ.lə.si/"
    },
    "pos": "n",
    "rootIds": [
      "poli"
    ],
    "cefr": "B1",
    "frequencyRank": 1200,
    "difficulty": 1,
    "gloss": "政策，方针；保单",
    "decomposition": [
      {
        "form": "polic",
        "lemma": "πόλις / πολίτης / πολιτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "城邦·都市"
      },
      {
        "form": "y",
        "lemma": "-ia（抽象名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "城邦定下的行事准则"
      }
    ],
    "morphemeGloss": "polic-(πολιτεία「城邦治理、公民身份、政府」的词干) + -y(-ia 抽象名词尾)：城邦或组织定下的行事准则 → 政策、方针；保险合同中的承诺条款 → 保单",
    "mnemonic": "公司墙上贴出新 policy：每周两天远程办公，白纸黑字写清谁适用、怎么申请——城邦(polis) 定下的规矩，就是 policy",
    "examples": [
      {
        "en": "The government announced a new policy to reduce plastic waste in coastal cities.",
        "zh": "政府宣布了一项减少沿海城市塑料垃圾的新政策。"
      }
    ],
    "collocations": [
      "public policy",
      "company policy",
      "a policy of non-interference"
    ],
    "synonyms": [
      "strategy",
      "guideline",
      "rule",
      "insurance contract"
    ],
    "antonyms": [
      "ad-hoc decision"
    ],
    "cognates": [
      "police",
      "politics",
      "metropolis",
      "cosmopolitan"
    ],
    "irregularities": [
      "root-teaching-required：policy 是 πόλις「城邦·都市」根 B1 名词入口——polic-(城邦治理) + -y(抽象名词尾) 把“政策、方针”还原成“城邦定下的行事准则”，学生由此抓住 poli- = 城邦，再进 police(维护秩序) / politics(城邦事务) / metropolis(母城) / cosmopolitan(世界城) 就有共同抓手。",
      "词源引文：policy 经中古英语 policie、古法语 policie / police 借自拉丁 politia「citizenship; government」，再源自希腊 πολιτεία「citizenship; polis, (city) state; government」，由 πολίτης「citizen」构成；cache 原文明写 from grc πολιτεία, from grc πολίτης「citizen」。",
      "术语边界：policy 有“政策、方针”（public policy / company policy）与“保单”（an insurance policy）两层，两层都来自“白纸黑字的准则或承诺”；与 police（警察，名词）形近，需按 -y(准则) vs -ce(机构) 分家。",
      "词频注记：frequencyRank 1200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'policy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{inh|en|enm|policie}}, from {{der|en|fro|policie}}, {{m|fro|pollicie}} and {{m|fro|police}}, from {{der|en|la-lat|-}} {{m|la|politia||citizenship; government}}, classical {{der|en|la|polītīa}} (in Cicero), from {{der|en|grc|πολιτεία||citizenship; polis, (city) state; government}}, from {{m|grc|πολίτης||citizen}}. {{doublet|en|police|polis<id:police><t:police>|polity}}.\n\n====Noun====\n{{en-noun|~}}\n\n# A [[principle]] of [[behaviour]], [[conduct]] which an [[entity]] ([[government]], organization, etc.) applies or seeks to follow, especially as formally expressed by an authoritative body. {{defdate|from 15th c.}}\n#: {{ux|en|The Communist Party has a '''policy''' of returning power to the workers.}}\n#: {{ux|en|It's company '''policy''' that all mobile phones are forbidden in meetings.}}\n#: {{ux|en|Federal '''policy''' is constructed in complex ways, involving legislation, regulation, and lobbying.}}\n# A document describing such a policy.\n#: {{ux|en|Please print extra copies of this '''policy''' and post them where it will be easy for everyone to see.}}\n# [[wise|Wise]], [[advantageous]], or politic [[conduct]]; [[prudence]], formerly also with connotations of [[craftiness]]. {{defdate|from 15th c.}}\n#* {{RQ:Fuller Holy Warre|chapter=King Richard Taken Prisoner in Austria; Sold and Sent to the Emperour; Dearly Ransomed, Returneth Home|page=130|passage=[H]e &#91;{{w|Richard I of England}}&#93; was diſcovered in an inne in Auſtria, becauſe he diſguiſed his perſon not his expenſes; ſo that the very '''policie''' of an hoſteſſe, finding his purſe ſo farre above his clothes, did detect him: {{...}}}}\n#* {{RQ:Austen Pride and Prejudice|volume=II|chapter=XI|page=131|passage=These bitter accusations might have been suppressed, had I with greater '''policy''' concealed my struggles, and flattered you into the belief of my being impelled by unqualified, unalloyed inclination; {{...}}}}\n# {{lb|en|now|rare}} Specifically, political [[shrewdness]] or (formerly) [[cunning]]; [[statecraft]]. {{defdate|from 15th c.}}\n#* {{RQ:Marlowe Jew of Malta|23|I|text=I, ''''policie'''? that's their profession,<br>And not simplicity, as they suggest.}}\n#* {{quote-book|en|year=1946|author=w:Bertrand Russell|title=History of Western Philosophy|section=I.25\n|passage=Whether he believed himself a god, or only took on the attributes of divinity from motives of '''policy''', is a question for the psychologist, since the historical evidence is indecisive.}}\n# {{lb|en|Scotland|now|chiefly|in the plural}} The [[grounds]] of a large country [[house]]. {{defdate|from 18th c.}}\n#* '''1775''', {{w|Samuel Johnson}}, ''A Journey to the Western Islands of Scotland'' section on Aberbrothick\n#*: Now and then about a gentleman’s house stands a small plantation, which in Scotch is called a ''policy'', but of these there are few, and those few all very young.\n#* {{RQ:Stevenson Kidnapped|text=There was but one thing happened worth narrating; and that is the visit I had of Robin Oig, one of the sons of the notorious Rob Roy. He was sought upon all sides on a charge of carrying a young woman from Balfron and marrying her (as was alleged) by force; yet he stepped about Balquhidder like a gentleman in his own walled '''policy'''.}}\n#* {{quote-book|en|year=1955|author=w:Robin Jenkins|title=The Cone-Gatherers|publisher=Canongate|year_published=2012|page=36\n|passage=Next morning was so splendid that as he walked through the '''policies''' towards the mansion house despair itself was lulled.}}\n#* {{quote-book|en|year=1980|title=AA Book of British Villages|publisher=Drive Publications Ltd|page=277, about [[Strachur]]|text=The house and its '''policies''' (grounds) lie between what were once two or three separate hamlets.}}\n# {{lb|en|obsolete}} The art of [[governance]]; [[political science]]. {{defdate|14th–18th c.}}\n#* {{RQ:Shakespeare Henry 5|act=I|scene=i|pages=69–70|pageref=70|passage=Liſt his diſcourse of Warre; and you ſhall heare / A fearefull Battaile rendred you in Muſique. / Turne him to any Cauſe of '''Pollicy''', / The Gordian Knot of it he will vnlooſe, / Familiar as his Garter: {{...}}}}\n# {{lb|en|obsolete}} A [[state]]; a [[polity]]. {{defdate|14th–16th c.}}\n# {{lb|en|obsolete}} A set political system; civil administration. {{defdate|15th–19th c.}}\n# {{lb|en|obsolete}} A [[trick]]; a [[stratagem]]. {{defdate|15th–19th c.}}\n#* {{RQ:Shakespeare Titus Andronicus Q1|act=II|scene=i|sig=&#91;C4&#93;|verso=1|page=21|passage=Tis '''pollicie''' and ſtratageme muſt doo / That you affect, and ſo muſt you reſolue, / That vvhat you cannot as you vvould [[achieve|atchiue]], / You muſt perforce accompliſh as you may: {{...}}}}\n# {{lb|en|obsolete}} Motive; object; inducement.\n#* {{RQ:Sidney Arcadia|chapter=I|page=9|passage=I pray you (said he) honest men, what such right have you in me, as not to suffer me to doe with my self what I list? and what '''pollicie''' have you to bestow a benefite where it is counted an injury?}}\n\n=====Derived terms=====\n{{col|en|antipolicy|metapolicy|micropolicy|mispolicy|multipolicy|nonpolicy|policyholding|policyless|policyscape|policywise|subpolicy\n|discretionary fiscal policy\n|domestic policy\n|domestic policy council\n|endowment policy\n|exit policy\n|fiscal policy\n|foreign policy\n|honesty is the best policy\n|Mexico City policy\n|monetary policy\n|one-child policy\n|open-door policy\n|open door policy\n|ostrich policy\n|policied\n|policy by press release\n|policy economy\n|policy holder\n|policy institute\n|policy interest rate\n|policy keyboard\n|policy maker\n|policymaker\n|policy-making,policymaking\n|policy mix\n|policy pattern\n|policy rate\n|policy shift\n|policy shop\n|policy wonk\n|privacy policy\n|public policy\n|same-origin policy\n|scorched earth policy\n|scorched-earth policy\n|social policy\n|time policy\n|title policy\n|umbrella policy\n|valued policy\n|walk policy\n}}\n\n=====Descendants=====\n* {{desc|my|ပေါ်လစီ|bor=1}}\n\n=====Translations=====\n{{trans-top|principle of conduct}}\n* Albanian: {{t+|sq|politikë|f}}\n* Arabic: {{t+|ar|سِيَاسَة|f}}\n* Armenian: {{t+|hy|քաղաքականություն}}\n* Azerbaijani: {{t+|az|siyasət}}, {{t+|az|politika}}\n* Belarusian: {{t+|be|палі́тыка|f}}\n* Bengali: {{t+|bn|নীতি}}\n* Bulgarian: {{t+|bg|поли́тика|f}}\n* Burmese: {{t+|my|ပေါ်လစီ}}\n* Catalan: {{t+|ca|política|f}}\n* Chinese:\n*: Cantonese: {{t|yue|政策}}, {{t|yue|方針}}\n*: Mandarin: {{t+|cmn|政策|tr=zhèngcè}}, {{t+|cmn|方針|tr=fāngzhēn}}\n* Czech: {{t+|cs|politika|f}}\n* Danish: {{t+|da|politik|c}}\n* Dutch: {{t+|nl|beleid|n}}\n* Esperanto: {{t|eo|politiko}}\n* Estonian: {{t+|et|poliitika}}\n* Evenki: {{t|evn|dasni bodogong}}\n* Finnish: {{t+|fi|käytäntö}}, {{t+|fi|politiikka}}, {{t+|fi|linja}}\n* French: {{t+|fr|politique|f}}\n* Galician: {{t+|gl|política|f}}\n* Georgian: {{t|ka|პოლიტიკა}}, {{t|ka|[[პოლიტიკური]] [[კურსი]]}}\n* German: {{t+|de|Politik|f}}, {{t|de|Handlungsgrundsatz|m}}, {{t+|de|Vorgehensweise|f}}, {{t|de|Verfahrensweise|f}}, {{t+|de|Richtlinie|f}}\n* Greek: {{t+|el|πολιτική|f}}\n* Hebrew: {{t+|he|מְדִינִיּוּת|f|tr=m'diniyút}}\n* Hindi: {{t+|hi|नीति|f}}, {{t+|hi|पालिसी|f}}\n* Hungarian: {{t+|hu|politika}}, {{t+|hu|irányelv}}, {{t+|hu|alapelv}}, {{t+|hu|vezérelv}}, {{t+|hu|elv}}, {{t+|hu|előírás}}, {{t+|hu|szabályzat}}, {{t+|hu|szabály}}, {{t+|hu|irányvonal}}, {{t+|hu|célkitűzés}}\n* Icelandic: {{t|is|stefna|f}}\n* Indonesian: {{t+|id|kebijakan}}\n* Irish: {{t|ga|beartas|m}}, {{t|ga|polasaí|m}}\n* Italian: {{t+|it|politica|f}}\n* Japanese: {{t+|ja|政策|tr=せいさく, seisaku}}, {{t+|ja|施策|tr=しさく, sisaku}}, {{t+|ja|ポリシー|tr=porishī}}\n* Kazakh: {{t+|kk|саясат}}, {{t|kk|политика}}\n* Khmer: {{t+|km|នយោបាយ}}\n* Korean: {{t+|ko|정책(政策)}}\n* Kyrgyz: {{t+|ky|саясат}}, {{t|ky|политика}}\n* Lao: {{t|lo|ນະໂຍບາຍ}}\n* Latvian: {{t|lv|politika|f}}\n* Lithuanian: {{t+|lt|politika|f}}\n* Lü: {{t|khb|ᦟᦱᦋᦅᦸᧂ}}\n* Macedonian: {{t+|mk|политика|f}}\n* Malay: {{t+|ms|polisi}}\n* Maltese: {{t|mt|politika|f}}\n* Māori: {{t|mi|kaupapahere}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|бодлого}}\n* Norwegian:\n*: Bokmål: {{t+|nb|politikk|m}}\n*: Nynorsk: {{t+|no|politikk|m}}\n* Occitan: {{t+|oc|politica|f}}\n* Pashto: {{t+|ps|سياست|m|tr=seyāsát}}\n* Persian:\n*: Dari: {{t|prs|سِیَاسَت}}\n*: Iranian Persian: {{t|fa-ira|سِیاسَت}}\n* Polish: {{t+|pl|polityka|f}}\n* Portuguese: {{t+|pt|política|f}}\n* Romanian: {{t+|ro|politică|f}}\n* Russian: {{t+|ru|поли́тика|f}}, {{t+|ru|ли́ния|f}}, {{t+|ru|курс|m}}\n* Sanskrit: {{t+|sa|नीति|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|полиса|f}}, {{t|sh|политика|f}}\n*: Latin: {{t|sh|polisa|f}}, {{t+|sh|polica|f}}\n* Slovak: {{t|sk|politika|f}}\n* Slovene: {{t+|sl|politika|f}}\n* Spanish: {{t+|es|política|f}}, {{t+|es|norma|f}}\n* Swahili: {{t+|sw|sera}}\n* Swedish: {{t+|sv|politik|c}}\n* Tajik: {{t+|tg|сиёсат}}\n* Tamil: {{t+|ta|கொள்கை}}\n* Thai: {{t+|th|นโยบาย}}\n* Tibetan: {{t|bo|སྲིད་ཇུས}}, {{t|bo|སྲིད་བྱུས}}\n* Turkmen: {{t+|tk|syýasat}}, {{t|tk|politika}}\n* Ukrainian: {{t+|uk|полі́тика|f}}\n* Urdu: {{t|ur|سِیاسَت|f}}, {{t+|ur|حِکْمَتِ عَمَلی|f}}\n* Uyghur: {{t+|ug|سىياسەت}}, {{t|ug|فاڭجېن}}\n* Uzbek: {{t+|uz|siyosat}}, {{t+|uz|politika}}\n* Vietnamese: {{t+|vi|chính sách}} ({{t|vi|政策}})\n* Wolaytta: {{t|wal|polisiya}}\n* Yiddish: {{t|yi|פּאָליטיק|f}}\n{{trans-bottom}}\n\n{{trans-top|prudent conduct}}\n* Bulgarian: {{t+|bg|полити́чност|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|方針|tr=fāngzhēn}}\n* Czech: {{t+|cs|politika|f}}\n* Dutch: {{t+|nl|tactiek|n}}, {{t+|nl|voorzichtigheid}}\n* Finnish: {{t+|fi|linja}}, {{t+|fi|politiikka}}\n* Galician: {{t+|gl|política|f}}\n* German: {{t+|de|Geschicklichkeit|f}}, {{t+|de|Umsicht|f}}, {{t+|de|Vorsicht|f}}\n* Hungarian: {{t+|hu|körültekintés}}, {{t+|hu|elővigyázatosság}}, {{t+|hu|óvatosság}}, {{t+|hu|gondosság}}, {{t+|hu|elővigyázat}}\n* Japanese: {{t+|ja|方針|tr=ほうしん, hōshin}}, {{t+|ja|ポリシー|tr=porishī}}\n* Portuguese: {{t+|pt|política|f}}\n* Russian: {{t+|ru|поли́тика|f}}\n* Spanish: {{t+|es|política|f}}\n* Swahili: {{t+|sw|sera}}\n* Tamil: {{t+|ta|கொள்கை}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To [[regulate]] by [[law]]s; to reduce to order.\n#* {{RQ:Bacon Learning|passage= '''Policying''' of cities.}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/policy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "politics",
    "surface": "politics",
    "ipa": {
      "uk": "/ˈpɒl.ɪ.tɪks/",
      "us": "/ˈpɑ.lɪ.tɪks/"
    },
    "pos": "n",
    "rootIds": [
      "poli"
    ],
    "cefr": "B1",
    "frequencyRank": 1600,
    "difficulty": 1,
    "gloss": "政治；政治学；政治活动",
    "decomposition": [
      {
        "form": "polit",
        "lemma": "πόλις / πολίτης / πολιτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "城邦·都市"
      },
      {
        "form": "ics",
        "lemma": "-ica（学科、实践活动的名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "处理城邦事务的学科与活动"
      }
    ],
    "morphemeGloss": "polit-(πολιτικός「与城邦、公民有关的」的词干) + -ics(-ica 学科、实践活动的名词尾)：处理城邦事务的学科与活动 → 政治；作为学科 → 政治学",
    "mnemonic": "班级竞选班长，有人拉票、有人辩论、有人许诺改食堂——这套围绕“城邦”的争夺与协商，就是 politics 的缩影",
    "examples": [
      {
        "en": "She decided to study politics because she wanted to understand how laws are made.",
        "zh": "她决定学习政治学，因为她想了解法律是如何制定的。"
      }
    ],
    "collocations": [
      "party politics",
      "student politics",
      "the politics of climate change"
    ],
    "synonyms": [
      "government affairs",
      "political science",
      "politicking"
    ],
    "antonyms": [
      "private life"
    ],
    "cognates": [
      "police",
      "policy",
      "metropolis",
      "cosmopolitan"
    ],
    "irregularities": [
      "root-teaching-required：politics 是 πόλις「城邦·都市」根 B1 名词入口——polit-(与城邦、公民有关的) + -ics(学科、实践活动) 把“政治、政治学”还原成“处理城邦事务的学科与活动”，学生由此抓住 poli- = 城邦，再进 police(维护秩序) / policy(城邦准则) / metropolis(母城) / cosmopolitan(世界城) 就有共同抓手。",
      "词源引文：politics 由 politic（political） + -s 构成，仿照亚里士多德的希腊语复数短语 τὰ πολιτικά「affairs of state」——cache 原文明写 By analogy with Aristotle’s τά πολῑτῐκᾱ́「affairs of state」, a plural noun phrase。",
      "术语边界：politics 有“政治活动、政治斗争”（party politics / student politics）与“政治学”（study politics）两层，两层都围绕城邦事务；与 political（形容词“政治的”）同根，与 policy（具体政策）不同——politics 是领域，policy 是其中的准则。",
      "词频注记：frequencyRank 1600 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'politics'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|politic<id:political>|-s<id:pluralia tantum>|text=+|tree=1}} By analogy with Aristotle’s {{m|grc|[[τά]] [[πολῑτῐκᾱ́]]||affairs of state}}, a plural noun phrase.",
      "sourceUrl": "https://en.wiktionary.org/wiki/politics",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "metropolis",
    "surface": "metropolis",
    "ipa": {
      "uk": "/mɪˈtɹɒp.ə.lɪs/",
      "us": "/məˈtɹɑp.ə.lɪs/"
    },
    "pos": "n",
    "rootIds": [
      "poli"
    ],
    "cefr": "B1",
    "frequencyRank": 7200,
    "difficulty": 2,
    "gloss": "大城市，大都会；首府",
    "decomposition": [
      {
        "form": "metro",
        "lemma": "mētēr（母亲）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "作为源头的母体"
      },
      {
        "form": "polis",
        "lemma": "πόλις / πολίτης / πολιτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "城邦·都市"
      }
    ],
    "morphemeGloss": "metro-(μήτηρ 母亲) + -polis(πόλις 城邦)：作为其他城市之母的城邦 → 母城；由母城发展而来的大城 → 大城市、大都会；殖民体系中的中心城 → 首府",
    "mnemonic": "上海从小渔港长成两千万人的国际大都会，周边城市仍以它为交通与金融的“母亲城”——母(metro) 城(pol is) 就是 metropolis",
    "examples": [
      {
        "en": "Shanghai has grown from a trading port into a global metropolis of more than twenty million people.",
        "zh": "上海已从一个贸易港口发展成为拥有两千多万人口的国际大都会。"
      }
    ],
    "collocations": [
      "a global metropolis",
      "the financial metropolis",
      "an ancient metropolis"
    ],
    "synonyms": [
      "megacity",
      "major city",
      "urban center"
    ],
    "antonyms": [
      "village",
      "small town"
    ],
    "cognates": [
      "police",
      "policy",
      "politics",
      "cosmopolitan"
    ],
    "irregularities": [
      "root-teaching-required：metropolis 是 πόλις「城邦·都市」根 B1 名词入口——metro-(母亲) + polis(城邦) 把“大都会”还原成“作为其他城市之母的城邦”，学生由此抓住 poli- = 城邦，再进 police / policy / politics / cosmopolitan 就有共同抓手；同时学会 μήτηρ「母亲」 + πόλις「城」的经典复合。",
      "词源引文：metropolis 借自拉丁 mētropolis，源自希腊 μητρόπολις「mother city」，由 μήτηρ「mother」 + πόλις「city (state)」构成——cache 原文明写 from grc μητρόπολις「mother city」, from grc μήτηρ「mother」 + grc πόλις「city (state)」。",
      "术语边界：metropolis 有“大城市、大都会”与“首府、宗主城”两层，两层都来自“母城”——母城是殖民地或卫星城的源头；与 metropolitan（形容词“大都市的”，也作名词“大城市居民”）同根不同词性。",
      "词频注记：frequencyRank 7200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'metropolis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|la-lat|mētropolis}}, from {{der|en|grc|μητρόπολις||mother city}}, from {{m|grc|μήτηρ||mother}} + {{m|grc|πόλις||city (state)}}.<ref name=\"COED-etym&pron\">The '''Concise Oxford English Dictionary''' [Eleventh Edition]</ref> {{surf|en|metro-|-polis}}. {{doublet|en|metropole}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/metropolis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cosmopolitan",
    "surface": "cosmopolitan",
    "ipa": {
      "uk": "/ˌkɒz.məˈpɒl.ɪ.tən/",
      "us": "/ˌkɑz.məˈpɑl.ɪ.tən/"
    },
    "pos": "adj",
    "rootIds": [
      "poli"
    ],
    "cefr": "B1",
    "frequencyRank": 19000,
    "difficulty": 2,
    "gloss": "世界性的，国际化的；见多识广的",
    "decomposition": [
      {
        "form": "cosmo",
        "lemma": "kosmos（世界、秩序）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "整个世界范围"
      },
      {
        "form": "polit",
        "lemma": "πόλις / πολίτης / πολιτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "城邦·都市"
      },
      {
        "form": "an",
        "lemma": "-anōs（属于…的人或性质）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "把世界当成一座城的人或风气"
      }
    ],
    "morphemeGloss": "cosmo-(κόσμος 世界、宇宙) + polit-(πόλις 城邦、πολίτης 公民) + -an(属于…的人或性质)：把世界当成一座城、以世界为家乡的人或风气 → 世界性的、国际化的；见过各地文化 → 见多识广的",
    "mnemonic": "在巴黎、纽约、新加坡都住过的人，点菜时分得清寿司和塔吉锅——把整座世界(cosmo) 当成自己的城(pol is)，就是 cosmopolitan",
    "examples": [
      {
        "en": "The city’s cosmopolitan restaurants reflect its diverse immigrant communities.",
        "zh": "这座城市世界性的餐馆反映了其多元的移民社区。"
      }
    ],
    "collocations": [
      "a cosmopolitan city",
      "cosmopolitan outlook",
      "cosmopolitan cuisine"
    ],
    "synonyms": [
      "worldly",
      "global",
      "international",
      "multicultural"
    ],
    "antonyms": [
      "parochial",
      "insular",
      "provincial"
    ],
    "cognates": [
      "police",
      "policy",
      "politics",
      "metropolis"
    ],
    "irregularities": [
      "root-teaching-required：cosmopolitan 是 πόλις「城邦·都市」根 B1 形容词入口——cosmo-(世界) + polit-(城邦、公民) + -an(属于…的) 把“世界性的、见多识广的”还原成“把世界当成一座城”，学生由此抓住 poli- = 城邦，并看到 πόλις 进入复合词后的组合能力，再进 police / policy / politics / metropolis 就有共同抓手。",
      "词源引文：cosmopolitan 由 cosmopolite + -an（或 cosmopolit + -an）构成；cache 原文给出 suffix en cosmopolite an, alt1 cosmopolit(e)，并提示 compare metropolitan 与 megalopolitan。",
      "术语边界：cosmopolitan 既可形容城市或文化“世界性的、国际化的”（a cosmopolitan city），也可形容人“见多识广、不狭隘的”（a cosmopolitan outlook）；与 ecumenical（宗教普世的）不同，后者偏教派合一，cosmopolitan 偏人的文化视野。",
      "词频注记：frequencyRank 19000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cosmopolitan'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{suf|en|cosmopolite|an|alt1=cosmopolit(e)}}. Compare {{m|en|metropolitan}} and {{m|en|megalopolitan}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cosmopolitan",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-dactyl",
    "type": "meaning-mcq",
    "wordIds": [
      "dactyl"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dactyl",
    "options": [
      "诗歌长短格；手指，足趾",
      "长短格的；手指的，足趾的",
      "并指（畸形），并趾（畸形）",
      "多指（畸形），多趾（畸形）"
    ],
    "optionWordIds": [
      "dactyl",
      "dactylic",
      "syndactyly",
      "polydactyly"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-dactyl",
    "type": "spell",
    "wordIds": [
      "dactyl"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "诗歌长短格；手指，足趾",
    "rootHint": "dactyl = 手指·脚趾",
    "accepted": [
      "dactyl"
    ]
  },
  {
    "id": "cloze-dactyl-dactyl",
    "type": "cloze",
    "wordIds": [
      "dactyl"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The poet chose a rhythm of one stressed beat followed by two light beats, a pattern called a ______.",
    "requiredPos": "n",
    "correctWordId": "dactyl",
    "options": [
      "fragile",
      "dactyl",
      "impede",
      "dactylic"
    ]
  },
  {
    "id": "mcq-dactylic",
    "type": "meaning-mcq",
    "wordIds": [
      "dactylic"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dactylic",
    "options": [
      "长短格的；手指的，足趾的",
      "指卜，指骨占卜",
      "诗歌长短格；手指，足趾",
      "并指（畸形），并趾（畸形）"
    ],
    "optionWordIds": [
      "dactylic",
      "dactylomancy",
      "dactyl",
      "syndactyly"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-dactylic",
    "type": "spell",
    "wordIds": [
      "dactylic"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "长短格的；手指的，足趾的",
    "rootHint": "dactyl = 手指·脚趾",
    "accepted": [
      "dactylic"
    ]
  },
  {
    "id": "cloze-dactyl-dactylic",
    "type": "cloze",
    "wordIds": [
      "dactylic"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The teacher labeled the line ______ because its beats fell long-short-short.",
    "requiredPos": "adj",
    "correctWordId": "dactylic",
    "options": [
      "dactylic",
      "syndactyly",
      "dactyl",
      "polydactyly"
    ]
  },
  {
    "id": "mcq-dactylomancy",
    "type": "meaning-mcq",
    "wordIds": [
      "dactylomancy"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dactylomancy",
    "options": [
      "诗歌长短格；手指，足趾",
      "长短格的；手指的，足趾的",
      "多指（畸形），多趾（畸形）",
      "指卜，指骨占卜"
    ],
    "optionWordIds": [
      "dactyl",
      "dactylic",
      "polydactyly",
      "dactylomancy"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-dactylomancy",
    "type": "spell",
    "wordIds": [
      "dactylomancy"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "指卜，指骨占卜",
    "rootHint": "dactyl = 手指·脚趾",
    "accepted": [
      "dactylomancy"
    ]
  },
  {
    "id": "cloze-dactyl-dactylomancy",
    "type": "cloze",
    "wordIds": [
      "dactylomancy"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the historical drama, the fortune-teller cast small finger bones and read their positions as ______.",
    "requiredPos": "n",
    "correctWordId": "dactylomancy",
    "options": [
      "dactylomancy",
      "curative",
      "dactylic",
      "aspire"
    ]
  },
  {
    "id": "mcq-polydactyly",
    "type": "meaning-mcq",
    "wordIds": [
      "polydactyly"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "polydactyly",
    "options": [
      "指卜，指骨占卜",
      "长短格的；手指的，足趾的",
      "多指（畸形），多趾（畸形）",
      "诗歌长短格；手指，足趾"
    ],
    "optionWordIds": [
      "dactylomancy",
      "dactylic",
      "polydactyly",
      "dactyl"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-polydactyly",
    "type": "spell",
    "wordIds": [
      "polydactyly"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多指（畸形），多趾（畸形）",
    "rootHint": "dactyl = 手指·脚趾",
    "accepted": [
      "polydactyly"
    ]
  },
  {
    "id": "cloze-dactyl-polydactyly",
    "type": "cloze",
    "wordIds": [
      "polydactyly"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The newborn had an extra little finger, a harmless condition known as ______.",
    "requiredPos": "n",
    "correctWordId": "polydactyly",
    "options": [
      "elapse",
      "polydactyly",
      "dactylic",
      "contend"
    ]
  },
  {
    "id": "mcq-syndactyly",
    "type": "meaning-mcq",
    "wordIds": [
      "syndactyly"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "syndactyly",
    "options": [
      "并指（畸形），并趾（畸形）",
      "指卜，指骨占卜",
      "多指（畸形），多趾（畸形）",
      "诗歌长短格；手指，足趾"
    ],
    "optionWordIds": [
      "syndactyly",
      "dactylomancy",
      "polydactyly",
      "dactyl"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-syndactyly",
    "type": "spell",
    "wordIds": [
      "syndactyly"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "并指（畸形），并趾（畸形）",
    "rootHint": "dactyl = 手指·脚趾",
    "accepted": [
      "syndactyly"
    ]
  },
  {
    "id": "cloze-dactyl-syndactyly",
    "type": "cloze",
    "wordIds": [
      "syndactyly"
    ],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The surgeon planned to separate the two fingers that had grown together, a condition called ______.",
    "requiredPos": "n",
    "correctWordId": "syndactyly",
    "options": [
      "pterygoid",
      "dactylic",
      "obumbrate",
      "syndactyly"
    ]
  },
  {
    "id": "mm-dactyl",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "dactyl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dactyl' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dactyl",
    "options": [
      "手指·脚趾",
      "标记·注记",
      "托付·下令",
      "矿藏·金属"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-economy",
    "type": "meaning-mcq",
    "wordIds": [
      "economy"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "economy",
    "options": [
      "生态学；生态",
      "（植物）雌雄同株的",
      "（植物）雌雄异株的",
      "经济；节约"
    ],
    "optionWordIds": [
      "ecology",
      "monoecious",
      "dioecious",
      "economy"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-economy",
    "type": "spell",
    "wordIds": [
      "economy"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "经济；节约",
    "rootHint": "oec = 家宅·居所",
    "accepted": [
      "economy"
    ]
  },
  {
    "id": "cloze-oec-economy",
    "type": "cloze",
    "wordIds": [
      "economy"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the tax cuts, the country’s ______ began to grow again.",
    "requiredPos": "n",
    "correctWordId": "economy",
    "options": [
      "economy",
      "ecumenical",
      "dioecious",
      "monoecious"
    ]
  },
  {
    "id": "mcq-ecology",
    "type": "meaning-mcq",
    "wordIds": [
      "ecology"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ecology",
    "options": [
      "普世的，大公的；世界性的",
      "生态学；生态",
      "（植物）雌雄同株的",
      "经济；节约"
    ],
    "optionWordIds": [
      "ecumenical",
      "ecology",
      "monoecious",
      "economy"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-ecology",
    "type": "spell",
    "wordIds": [
      "ecology"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "生态学；生态",
    "rootHint": "oec = 家宅·居所",
    "accepted": [
      "ecology"
    ]
  },
  {
    "id": "cloze-oec-ecology",
    "type": "cloze",
    "wordIds": [
      "ecology"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The students measured water quality to understand the ______ of the river.",
    "requiredPos": "n",
    "correctWordId": "ecology",
    "options": [
      "dioecious",
      "ecumenical",
      "monoecious",
      "ecology"
    ]
  },
  {
    "id": "mcq-ecumenical",
    "type": "meaning-mcq",
    "wordIds": [
      "ecumenical"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ecumenical",
    "options": [
      "普世的，大公的；世界性的",
      "（植物）雌雄异株的",
      "经济；节约",
      "生态学；生态"
    ],
    "optionWordIds": [
      "ecumenical",
      "dioecious",
      "economy",
      "ecology"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-ecumenical",
    "type": "spell",
    "wordIds": [
      "ecumenical"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "普世的，大公的；世界性的",
    "rootHint": "oec = 家宅·居所",
    "accepted": [
      "ecumenical"
    ]
  },
  {
    "id": "cloze-oec-ecumenical",
    "type": "cloze",
    "wordIds": [
      "ecumenical"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Leaders from several Christian denominations attended the ______ gathering for peace.",
    "requiredPos": "adj",
    "correctWordId": "ecumenical",
    "options": [
      "economy",
      "ecumenical",
      "ecology",
      "indictment"
    ]
  },
  {
    "id": "mcq-monoecious",
    "type": "meaning-mcq",
    "wordIds": [
      "monoecious"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "monoecious",
    "options": [
      "生态学；生态",
      "（植物）雌雄异株的",
      "（植物）雌雄同株的",
      "经济；节约"
    ],
    "optionWordIds": [
      "ecology",
      "dioecious",
      "monoecious",
      "economy"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-monoecious",
    "type": "spell",
    "wordIds": [
      "monoecious"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（植物）雌雄同株的",
    "rootHint": "oec = 家宅·居所",
    "accepted": [
      "monoecious"
    ]
  },
  {
    "id": "cloze-oec-monoecious",
    "type": "cloze",
    "wordIds": [
      "monoecious"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Because the corn plant carries both male and female flowers, botanists describe it as ______.",
    "requiredPos": "adj",
    "correctWordId": "monoecious",
    "options": [
      "economy",
      "monoecious",
      "evolve",
      "ecology"
    ]
  },
  {
    "id": "mcq-dioecious",
    "type": "meaning-mcq",
    "wordIds": [
      "dioecious"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dioecious",
    "options": [
      "生态学；生态",
      "（植物）雌雄同株的",
      "（植物）雌雄异株的",
      "经济；节约"
    ],
    "optionWordIds": [
      "ecology",
      "monoecious",
      "dioecious",
      "economy"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-dioecious",
    "type": "spell",
    "wordIds": [
      "dioecious"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（植物）雌雄异株的",
    "rootHint": "oec = 家宅·居所",
    "accepted": [
      "dioecious"
    ]
  },
  {
    "id": "cloze-oec-dioecious",
    "type": "cloze",
    "wordIds": [
      "dioecious"
    ],
    "rootIds": [
      "oec"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In this species, male and female flowers appear on different plants, so it is ______.",
    "requiredPos": "adj",
    "correctWordId": "dioecious",
    "options": [
      "economy",
      "dioecious",
      "ecology",
      "literature"
    ]
  },
  {
    "id": "mm-oec",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "oec"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'oec' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "oec",
    "options": [
      "遣使·委派",
      "家宅·居所",
      "知道",
      "拉伸·绷长"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-local",
    "type": "meaning-mcq",
    "wordIds": [
      "local"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "local",
    "options": [
      "运动，移动；运动能力",
      "找到…的位置；位于",
      "分配，拨出",
      "当地的，本地的；局部的"
    ],
    "optionWordIds": [
      "locomotion",
      "locate",
      "allocate",
      "local"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-local",
    "type": "spell",
    "wordIds": [
      "local"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "当地的，本地的；局部的",
    "rootHint": "loc = 地点·场所",
    "accepted": [
      "local"
    ]
  },
  {
    "id": "cloze-loc-local",
    "type": "cloze",
    "wordIds": [
      "local"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "We stopped at a ______ bakery that the hotel concierge recommended.",
    "requiredPos": "adj",
    "correctWordId": "local",
    "options": [
      "location",
      "locomotion",
      "locate",
      "local"
    ]
  },
  {
    "id": "mcq-locate",
    "type": "meaning-mcq",
    "wordIds": [
      "locate"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "locate",
    "options": [
      "当地的，本地的；局部的",
      "找到…的位置；位于",
      "分配，拨出",
      "运动，移动；运动能力"
    ],
    "optionWordIds": [
      "local",
      "locate",
      "allocate",
      "locomotion"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-locate",
    "type": "spell",
    "wordIds": [
      "locate"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "找到…的位置；位于",
    "rootHint": "loc = 地点·场所",
    "accepted": [
      "locate"
    ]
  },
  {
    "id": "cloze-loc-locate",
    "type": "cloze",
    "wordIds": [
      "locate"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The rescue team used satellite signals to ______ the missing climber.",
    "requiredPos": "v",
    "correctWordId": "locate",
    "options": [
      "location",
      "local",
      "locate",
      "locomotion"
    ]
  },
  {
    "id": "mcq-location",
    "type": "meaning-mcq",
    "wordIds": [
      "location"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "location",
    "options": [
      "分配，拨出",
      "位置，地点；定位",
      "运动，移动；运动能力",
      "找到…的位置；位于"
    ],
    "optionWordIds": [
      "allocate",
      "location",
      "locomotion",
      "locate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-location",
    "type": "spell",
    "wordIds": [
      "location"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "位置，地点；定位",
    "rootHint": "loc = 地点·场所",
    "accepted": [
      "location"
    ]
  },
  {
    "id": "cloze-loc-location",
    "type": "cloze",
    "wordIds": [
      "location"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The app asked for permission to access my ______ before showing nearby restaurants.",
    "requiredPos": "n",
    "correctWordId": "location",
    "options": [
      "allocate",
      "locate",
      "location",
      "local"
    ]
  },
  {
    "id": "mcq-locomotion",
    "type": "meaning-mcq",
    "wordIds": [
      "locomotion"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "locomotion",
    "options": [
      "找到…的位置；位于",
      "运动，移动；运动能力",
      "分配，拨出",
      "位置，地点；定位"
    ],
    "optionWordIds": [
      "locate",
      "locomotion",
      "allocate",
      "location"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-locomotion",
    "type": "spell",
    "wordIds": [
      "locomotion"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "运动，移动；运动能力",
    "rootHint": "loc = 地点·场所",
    "accepted": [
      "locomotion"
    ]
  },
  {
    "id": "cloze-loc-locomotion",
    "type": "cloze",
    "wordIds": [
      "locomotion"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The exhibit compared the ______ of fish, birds, and mammals.",
    "requiredPos": "n",
    "correctWordId": "locomotion",
    "options": [
      "locomotion",
      "allocate",
      "local",
      "locate"
    ]
  },
  {
    "id": "mcq-allocate",
    "type": "meaning-mcq",
    "wordIds": [
      "allocate"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "allocate",
    "options": [
      "位置，地点；定位",
      "当地的，本地的；局部的",
      "运动，移动；运动能力",
      "分配，拨出"
    ],
    "optionWordIds": [
      "location",
      "local",
      "locomotion",
      "allocate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-allocate",
    "type": "spell",
    "wordIds": [
      "allocate"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "分配，拨出",
    "rootHint": "loc = 地点·场所",
    "accepted": [
      "allocate"
    ]
  },
  {
    "id": "cloze-loc-allocate",
    "type": "cloze",
    "wordIds": [
      "allocate"
    ],
    "rootIds": [
      "loc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The city council voted to ______ extra money for public libraries.",
    "requiredPos": "v",
    "correctWordId": "allocate",
    "options": [
      "location",
      "locomotion",
      "local",
      "allocate"
    ]
  },
  {
    "id": "mm-loc",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "loc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'loc' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "loc",
    "options": [
      "地点·场所",
      "搬运",
      "飞翔·滑翔",
      "圆环·循环"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-cephalopod",
    "type": "meaning-mcq",
    "wordIds": [
      "cephalopod"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cephalopod",
    "options": [
      "小头（畸形）",
      "头足类动物（如章鱼、乌贼、鹦鹉螺）",
      "脑炎",
      "脑病"
    ],
    "optionWordIds": [
      "microcephaly",
      "cephalopod",
      "encephalitis",
      "encephalopathy"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-cephalopod",
    "type": "spell",
    "wordIds": [
      "cephalopod"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "头足类动物（如章鱼、乌贼、鹦鹉螺）",
    "rootHint": "cephal = 头·脑壳",
    "accepted": [
      "cephalopod"
    ]
  },
  {
    "id": "cloze-cephal-cephalopod",
    "type": "cloze",
    "wordIds": [
      "cephalopod"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "An octopus is a ______ with eight arms surrounding its mouth.",
    "requiredPos": "n",
    "correctWordId": "cephalopod",
    "options": [
      "orthotic",
      "cephalic",
      "cephalopod",
      "cryptic"
    ]
  },
  {
    "id": "mcq-encephalitis",
    "type": "meaning-mcq",
    "wordIds": [
      "encephalitis"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "encephalitis",
    "options": [
      "头足类动物（如章鱼、乌贼、鹦鹉螺）",
      "脑炎",
      "脑病",
      "头部的，头颅的"
    ],
    "optionWordIds": [
      "cephalopod",
      "encephalitis",
      "encephalopathy",
      "cephalic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-encephalitis",
    "type": "spell",
    "wordIds": [
      "encephalitis"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "脑炎",
    "rootHint": "cephal = 头·脑壳",
    "accepted": [
      "encephalitis"
    ]
  },
  {
    "id": "cloze-cephal-encephalitis",
    "type": "cloze",
    "wordIds": [
      "encephalitis"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the mosquito bite, the child developed a fever and was diagnosed with ______.",
    "requiredPos": "n",
    "correctWordId": "encephalitis",
    "options": [
      "rescind",
      "encephalitis",
      "subpar",
      "cephalic"
    ]
  },
  {
    "id": "mcq-cephalic",
    "type": "meaning-mcq",
    "wordIds": [
      "cephalic"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cephalic",
    "options": [
      "脑病",
      "小头（畸形）",
      "头部的，头颅的",
      "头足类动物（如章鱼、乌贼、鹦鹉螺）"
    ],
    "optionWordIds": [
      "encephalopathy",
      "microcephaly",
      "cephalic",
      "cephalopod"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-cephalic",
    "type": "spell",
    "wordIds": [
      "cephalic"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "头部的，头颅的",
    "rootHint": "cephal = 头·脑壳",
    "accepted": [
      "cephalic"
    ]
  },
  {
    "id": "cloze-cephal-cephalic",
    "type": "cloze",
    "wordIds": [
      "cephalic"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ultrasound showed a ______ position, meaning the baby’s head was pointing downward.",
    "requiredPos": "adj",
    "correctWordId": "cephalic",
    "options": [
      "cephalic",
      "cephalopod",
      "encephalitis",
      "microcephaly"
    ]
  },
  {
    "id": "mcq-encephalopathy",
    "type": "meaning-mcq",
    "wordIds": [
      "encephalopathy"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "encephalopathy",
    "options": [
      "头部的，头颅的",
      "脑炎",
      "脑病",
      "头足类动物（如章鱼、乌贼、鹦鹉螺）"
    ],
    "optionWordIds": [
      "cephalic",
      "encephalitis",
      "encephalopathy",
      "cephalopod"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-encephalopathy",
    "type": "spell",
    "wordIds": [
      "encephalopathy"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "脑病",
    "rootHint": "cephal = 头·脑壳",
    "accepted": [
      "encephalopathy"
    ]
  },
  {
    "id": "cloze-cephal-encephalopathy",
    "type": "cloze",
    "wordIds": [
      "encephalopathy"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The patient’s confusion was traced to a liver condition called hepatic ______.",
    "requiredPos": "n",
    "correctWordId": "encephalopathy",
    "options": [
      "cephalic",
      "terrify",
      "suggest",
      "encephalopathy"
    ]
  },
  {
    "id": "mcq-microcephaly",
    "type": "meaning-mcq",
    "wordIds": [
      "microcephaly"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "microcephaly",
    "options": [
      "头部的，头颅的",
      "小头（畸形）",
      "脑病",
      "脑炎"
    ],
    "optionWordIds": [
      "cephalic",
      "microcephaly",
      "encephalopathy",
      "encephalitis"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-microcephaly",
    "type": "spell",
    "wordIds": [
      "microcephaly"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "小头（畸形）",
    "rootHint": "cephal = 头·脑壳",
    "accepted": [
      "microcephaly"
    ]
  },
  {
    "id": "cloze-cephal-microcephaly",
    "type": "cloze",
    "wordIds": [
      "microcephaly"
    ],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The study examined whether viral infection during pregnancy can lead to ______ in newborns.",
    "requiredPos": "n",
    "correctWordId": "microcephaly",
    "options": [
      "sedate",
      "monogamous",
      "microcephaly",
      "cephalic"
    ]
  },
  {
    "id": "mm-cephal",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "cephal"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cephal' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cephal",
    "options": [
      "头·脑壳",
      "看",
      "统治·起始",
      "切分·份额"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-police",
    "type": "meaning-mcq",
    "wordIds": [
      "police"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "police",
    "options": [
      "大城市，大都会；首府",
      "警察；警方",
      "世界性的，国际化的；见多识广的",
      "政策，方针；保单"
    ],
    "optionWordIds": [
      "metropolis",
      "police",
      "cosmopolitan",
      "policy"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-police",
    "type": "spell",
    "wordIds": [
      "police"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "警察；警方",
    "rootHint": "poli = 城邦·都市",
    "accepted": [
      "police"
    ]
  },
  {
    "id": "cloze-poli-police",
    "type": "cloze",
    "wordIds": [
      "police"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the alarm sounded, the ______ arrived and directed traffic away from the building.",
    "requiredPos": "n",
    "correctWordId": "police",
    "options": [
      "cosmopolitan",
      "police",
      "nascent",
      "diaphanous"
    ]
  },
  {
    "id": "mcq-policy",
    "type": "meaning-mcq",
    "wordIds": [
      "policy"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "policy",
    "options": [
      "世界性的，国际化的；见多识广的",
      "政治；政治学；政治活动",
      "大城市，大都会；首府",
      "政策，方针；保单"
    ],
    "optionWordIds": [
      "cosmopolitan",
      "politics",
      "metropolis",
      "policy"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-policy",
    "type": "spell",
    "wordIds": [
      "policy"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "政策，方针；保单",
    "rootHint": "poli = 城邦·都市",
    "accepted": [
      "policy"
    ]
  },
  {
    "id": "cloze-poli-policy",
    "type": "cloze",
    "wordIds": [
      "policy"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The school introduced a strict ______ on mobile phones during lessons.",
    "requiredPos": "n",
    "correctWordId": "policy",
    "options": [
      "cosmopolitan",
      "policy",
      "demonstrate",
      "commit"
    ]
  },
  {
    "id": "mcq-politics",
    "type": "meaning-mcq",
    "wordIds": [
      "politics"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "politics",
    "options": [
      "大城市，大都会；首府",
      "世界性的，国际化的；见多识广的",
      "政治；政治学；政治活动",
      "政策，方针；保单"
    ],
    "optionWordIds": [
      "metropolis",
      "cosmopolitan",
      "politics",
      "policy"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-politics",
    "type": "spell",
    "wordIds": [
      "politics"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "政治；政治学；政治活动",
    "rootHint": "poli = 城邦·都市",
    "accepted": [
      "politics"
    ]
  },
  {
    "id": "cloze-poli-politics",
    "type": "cloze",
    "wordIds": [
      "politics"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her interest in ______ grew after she volunteered for a city election campaign.",
    "requiredPos": "n",
    "correctWordId": "politics",
    "options": [
      "politics",
      "fragile",
      "legible",
      "cosmopolitan"
    ]
  },
  {
    "id": "mcq-metropolis",
    "type": "meaning-mcq",
    "wordIds": [
      "metropolis"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "metropolis",
    "options": [
      "大城市，大都会；首府",
      "政策，方针；保单",
      "警察；警方",
      "世界性的，国际化的；见多识广的"
    ],
    "optionWordIds": [
      "metropolis",
      "policy",
      "police",
      "cosmopolitan"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-metropolis",
    "type": "spell",
    "wordIds": [
      "metropolis"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "大城市，大都会；首府",
    "rootHint": "poli = 城邦·都市",
    "accepted": [
      "metropolis"
    ]
  },
  {
    "id": "cloze-poli-metropolis",
    "type": "cloze",
    "wordIds": [
      "metropolis"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The once-quiet fishing village has become a crowded ______ of twelve million people.",
    "requiredPos": "n",
    "correctWordId": "metropolis",
    "options": [
      "pterygoid",
      "metropolis",
      "ejaculate",
      "cosmopolitan"
    ]
  },
  {
    "id": "mcq-cosmopolitan",
    "type": "meaning-mcq",
    "wordIds": [
      "cosmopolitan"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cosmopolitan",
    "options": [
      "政治；政治学；政治活动",
      "政策，方针；保单",
      "大城市，大都会；首府",
      "世界性的，国际化的；见多识广的"
    ],
    "optionWordIds": [
      "politics",
      "policy",
      "metropolis",
      "cosmopolitan"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-cosmopolitan",
    "type": "spell",
    "wordIds": [
      "cosmopolitan"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "世界性的，国际化的；见多识广的",
    "rootHint": "poli = 城邦·都市",
    "accepted": [
      "cosmopolitan"
    ]
  },
  {
    "id": "cloze-poli-cosmopolitan",
    "type": "cloze",
    "wordIds": [
      "cosmopolitan"
    ],
    "rootIds": [
      "poli"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Traveling to six continents made her outlook more ______ and open-minded.",
    "requiredPos": "adj",
    "correctWordId": "cosmopolitan",
    "options": [
      "police",
      "policy",
      "politics",
      "cosmopolitan"
    ]
  },
  {
    "id": "mm-poli",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "poli"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'poli' group-44"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "poli",
    "options": [
      "看见",
      "光·照亮",
      "城邦·都市",
      "色彩·染色"
    ],
    "correctIndex": 2
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-dactyl-dactyl",
    "translation": "诗人选择了一种一个重音拍后接两个轻音拍的节奏，这种模式叫作长短格。",
    "explanation": "one stressed beat followed by two light beats 直接描述“一长两短”的音步结构，a pattern called a ______ 要求填入这个音步的名称；dactyl-（δάκτυλος 手指）的三节骨节律正是一长两短的原型，故选 dactyl；dactylic 是形容词、不能跟在 a 之后作音步名称，dactylomancy 是“指骨占卜”、与诗行节拍无关，polydactyly / syndactyly 是多指 / 并指的医学名词，均不能被 a pattern called 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-dactyl-dactylic",
    "translation": "老师把这行诗标注为长短格的，因为它的节拍是长-短-短。",
    "explanation": "The teacher labeled the line ______ 中空位在宾语 line 之后作宾语补足语，修饰的是“这行诗”的节拍属性，because 从句给出 long-short-short 的具体证据；dactyl-（长短格音步）+ -ic（与…有关的形容词尾）即“长短格的”，故选 dactylic；dactyl 是名词、不能直接作宾补修饰 line，dactylomancy 是名词“占卜”，polydactyly / syndactyly 是医学名词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-dactyl-dactylomancy",
    "translation": "在这部历史剧中，占卜师掷出小指骨，并把它们的位置读作指骨占卜的结果。",
    "explanation": "cast small finger bones and read their positions as ______ 说明这是一种用指骨落点预卜未来的仪式，空位应填仪式名称；dactylo-（指骨）+ -mancy（占卜）正是“指骨占卜”，故选 dactylomancy；dactyl / dactylic 与诗歌节拍有关，polydactyly / syndactyly 是多指 / 并指的医学状态，都不能被 read … as 选为占卜方法。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-dactyl-polydactyly",
    "translation": "这名新生儿多长了一根小指，这是一种无害的多指畸形。",
    "explanation": "an extra little finger 与 a harmless condition known as ______ 共同锁定“多出一根指头的先天状态”；poly-（许多）+ dactyl-（指头）+ -y（名词尾）即“多指畸形”，故选 polydactyly；syndactyly 是并指（已有指头连在一起），不含“多出”的线索，dactyl / dactylic 是诗歌术语，dactylomancy 是占卜方法，词义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-dactyl-syndactyly",
    "translation": "外科医生计划分离那两根长在一起的手指，这种病症叫作并指畸形。",
    "explanation": "separate the two fingers that had grown together 与 a condition called ______ 要求填入“指头长在一起”的病症名；syn-（一起）+ dactyl-（指头）+ -y（名词尾）即“并指畸形”，故选 syndactyly；polydactyly 是多指（多出指头），与“长在一起”相反，dactyl / dactylic 是诗歌术语，dactylomancy 是占卜方法，均不能被 a condition called 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-oec-economy",
    "translation": "减税之后，该国经济开始再次增长。",
    "explanation": "the country’s ______ 与 began to grow again 要求填入一个国家层面、能够增长的抽象体系；eco-(家产) + -nomy(管理、法则) 指“管理家产的法则”，引申为“经济”，故选 economy；ecology 是“生态学、生态”，不能用 tax cuts 与 grow again 的宏观经济线索，ecumenical 是形容词、不能作 the country’s 之后的名词，monoecious / dioecious 是植物学形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-oec-ecology",
    "translation": "学生们测量水质，以了解这条河的生态。",
    "explanation": "measured water quality 与 of the river 指向“河流中生物与环境的关系”，空位应填研究或描述这种关系的名词；eco-(居住地) + -logy(…学) 即“生态学、生态”，故选 ecology；economy 是“经济、节约”，与水质测量无关，ecumenical 是形容词，monoecious / dioecious 是植物学形容词，均不能接在 the 之后作 of the river 的中心词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-oec-ecumenical",
    "translation": "来自多个基督教派别的领袖参加了这场为和平而举行的普世聚会。",
    "explanation": "Leaders from several Christian denominations 与 gathering for peace 说明这是一场跨教派的宗教聚会，空位应填“跨教派的、普世的”形容词；ecumen-(整个有人居住的世界) + -ical(与…有关的) 即“普世的、大公的”，故选 ecumenical；economy / ecology 是名词、不能修饰 gathering，monoecious / dioecious 是植物学形容词、与宗教派别无关，词义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-oec-monoecious",
    "translation": "因为玉米植株上同时有雄花和雌花，植物学家把它描述为雌雄同株的。",
    "explanation": "carries both male and female flowers 与 describe it as ______ 要求填入“同一植株上两种花并存”的形容词；mono-(一) + oec-(宅) + -ious(与…有关的) 即“雌雄同株的”，故选 monoecious；dioecious 表示雌雄分在不同植株，与 both … on the same plant 直接冲突，economy / ecology 是名词，ecumenical 是“普世的”，均不能描述玉米的花性。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-oec-dioecious",
    "translation": "在这个物种中，雄花和雌花出现在不同的植株上，所以它是雌雄异株的。",
    "explanation": "male and female flowers appear on different plants 与 so it is ______ 构成因果，空位应填“雌雄分株”的形容词；di-(两) + oec-(宅) + -ious(与…有关的) 即“雌雄异株的”，故选 dioecious；monoecious 表示雌雄同株，与 different plants 直接矛盾，economy / ecology 是名词，ecumenical 是“普世的”，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-loc-local",
    "translation": "我们在酒店礼宾员推荐的一家本地面包店停了下来。",
    "explanation": "a ______ bakery 与 the hotel concierge recommended 要求填入修饰 bakery 的形容词，语义是“礼宾员熟悉的本地店”；loc-(地点) + -al(与…有关的) 即“当地的”，故选 local；locate / allocate 是动词、不能放在 a 与 bakery 之间，location / locomotion 是名词，词性直接隔离，语义也不合“被推荐的本地面包店”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-loc-locate",
    "translation": "救援队用卫星信号定位了失踪登山者的位置。",
    "explanation": "used satellite signals to ______ the missing climber 中空位在 to 之后作动词不定式，宾语是 the missing climber，语境是“用信号确定人在哪”；loc-(地点、放置) + -ate(动词尾) 即“找到…的位置”，故选 locate；local 是形容词、不能作 to 之后的动词，location / locomotion 是名词，allocate 是“分配资源”，与卫星信号找人无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-loc-location",
    "translation": "在显示附近餐厅之前，该应用请求访问我的位置。",
    "explanation": "permission to access my ______ 与 before showing nearby restaurants 说明应用需要知道用户当前坐标；loc-(地点、放置) + -ation(结果名词尾) 即“位置、地点”，故选 location；local 是形容词、不能跟在 my 之后作名词，locate / allocate 是动词，locomotion 是“运动”，都不能被 access 选为被访问的数据。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-loc-locomotion",
    "translation": "这个展品比较了鱼类、鸟类和哺乳动物的运动方式。",
    "explanation": "compared the ______ of fish, birds, and mammals 要求填入三类动物共有的、可以比较的属性；loco-(从一地) + motion(移动) 即“运动、移动”，故选 locomotion；location 是“位置、地点”，不是动物主动移动的方式，local 是形容词，locate / allocate 是动词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-loc-allocate",
    "translation": "市议会投票决定为公共图书馆拨出额外资金。",
    "explanation": "voted to ______ extra money for public libraries 中空位在 to 之后作动词不定式，宾语是 extra money，for 短语指定用途；al-(朝向) + loc-(地点、放置) + -ate(动词尾) 即“把资源放到指定用途上”，故选 allocate；locate 是“找到位置”、不能带 money 作宾语，local 是形容词，location / locomotion 是名词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-cephal-cephalopod",
    "translation": "章鱼是一种口周围长着八条腕足的头足类动物。",
    "explanation": "An octopus is a ______ 与 eight arms surrounding its mouth 要求填入章鱼所属的动物类群；cephal-(头) + -opod(足) 即“头足类动物”，故选 cephalopod；encephalitis / encephalopathy 是脑部疾病的名词，cephalic 是形容词，microcephaly 是小头畸形，均不能被 is a 选为章鱼的类别。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-cephal-encephalitis",
    "translation": "蚊子叮咬后，孩子发烧并被诊断为脑炎。",
    "explanation": "After the mosquito bite 与 diagnosed with ______ 说明病因是虫媒病毒感染，空位应填一种脑部炎症；en-(脑里) + cephal-(脑) + -itis(炎症) 即“脑炎”，故选 encephalitis；encephalopathy 是更宽泛的“脑病”，不如 -itis 与 fever / mosquito bite 的炎症线索对应，cephalopod 是动物，cephalic 是形容词，microcephaly 是小头畸形，词义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-cephal-cephalic",
    "translation": "超声显示为头位，意思是婴儿的头朝下。",
    "explanation": "The ultrasound showed a ______ position 与 the baby’s head was pointing downward 要求填入描述胎位的形容词；cephal-(头) + -ic(与…有关的) 即“头部的”，产科术语 cephalic presentation 就是头位，故选 cephalic；encephalitis / encephalopathy 是疾病名词，cephalopod 是动物名词，microcephaly 是小头畸形名词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-cephal-encephalopathy",
    "translation": "患者的意识混乱被追溯到一种称为肝性脑病的肝脏疾病。",
    "explanation": "confusion was traced to a liver condition called hepatic ______ 要求填入一种由肝病引起的脑部疾病；en-(脑里) + cephal-(脑) + -pathy(疾病) 即“脑病”，故选 encephalopathy；encephalitis 特指炎症，不能直接由 hepatic（肝性）作定语来解释意识混乱的代谢性病因，cephalopod 是动物，cephalic 是形容词，microcephaly 是小头畸形，词义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-cephal-microcephaly",
    "translation": "这项研究调查了孕期病毒感染是否会导致新生儿小头畸形。",
    "explanation": "viral infection during pregnancy 与 in newborns 要求填入一种可能由宫内感染导致的新生儿先天异常；micro-(小) + cephal-(头) + -y(名词尾) 即“小头畸形”，故选 microcephaly；encephalitis / encephalopathy 是脑部疾病，不是头围大小的形态异常，cephalopod 是动物，cephalic 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-poli-police",
    "translation": "警报响起时，警察赶到现场，并把车流从大楼前引开。",
    "explanation": "the ______ arrived 与 directed traffic away from the building 要求填入一种到场维持秩序的执法力量；polic-(城邦秩序) + -e(名词尾) 即“警察、警方”，故选 police；policy 是“政策、保单”，不会亲自到场指挥交通，politics 是“政治、政治学”，metropolis 是城市，cosmopolitan 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-poli-policy",
    "translation": "学校出台了一项严格的规定，禁止上课时使用手机。",
    "explanation": "introduced a strict ______ on mobile phones during lessons 要求填入学校制定的书面准则；polic-(城邦治理、准则) + -y(抽象名词尾) 即“政策、方针”，故选 policy；police 是“警察”、不是学校出台的文件，politics 是“政治、政治学”，metropolis 是城市，cosmopolitan 是形容词，均不能被 introduced a strict 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-poli-politics",
    "translation": "在为一场城市选举活动做志愿者之后，她对政治的兴趣增长了。",
    "explanation": "Her interest in ______ grew 与 volunteered for a city election campaign 要求填入与选举、公共事务相关的领域；polit-(与城邦、公民有关的) + -ics(学科、实践活动) 即“政治、政治学”，故选 politics；policy 是“具体政策”，不是她产生兴趣的整个领域，police 是“警察”，metropolis 是城市，cosmopolitan 是形容词，词义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-poli-metropolis",
    "translation": "这座曾经安静的渔村已经变成了一座拥有一千二百万人口的拥挤大都会。",
    "explanation": "once-quiet fishing village 与 has become a crowded ______ of twelve million people 构成“小村 → 大城”的转变，空位应填超大城市；metro-(母亲) + polis(城邦) 即“母城、大都会”，故选 metropolis；police 是“警察”，policy 是“政策”，politics 是“政治”，cosmopolitan 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "questionId": "cloze-poli-cosmopolitan",
    "translation": "走遍六大洲使她的视野更加开阔、更加见多识广。",
    "explanation": "Traveling to six continents 与 more ______ and open-minded 要求填入与“不狭隘、见过世面”同向的形容词；cosmo-(世界) + polit-(城邦、公民) + -an(属于…的) 即“世界性的、见多识广的”，故选 cosmopolitan；metropolis 是名词“大都会”，不能用 more 修饰作表语，police / policy / politics 是名词，词性直接隔离，语义也不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "dactyl",
    "senses": [
      {
        "sense": "手指三节骨 → 长短格",
        "gloss": "δάκτυλος 手指的三节骨节律映射成一长两短的音步",
        "hook": "食指一根长骨节后接两根短骨节，拍手念 DUM-da-da",
        "words": [
          "dactyl",
          "dactylic"
        ]
      },
      {
        "sense": "指骨占卜",
        "gloss": "dactylo-（指骨）+ -mancy（占卜）",
        "hook": "占卜师把指骨撒在地毯上，按落点读命运",
        "words": [
          "dactylomancy"
        ]
      },
      {
        "sense": "指头数目与连接异常",
        "gloss": "poly-（多）+ dactyl-（指）与 syn-（合）+ dactyl-（指）",
        "hook": "新生儿多一根小指，或两根手指胚胎期没有分开",
        "words": [
          "polydactyly",
          "syndactyly"
        ]
      }
    ],
    "memoryHook": "δάκτυλος 手指·脚趾：手指三节骨节律变成诗歌长短格（dactyl / dactylic），指骨可以占卜（dactylomancy），指头多了是 polydactyly，指头连在一起是 syndactyly——五词都从“手指”这根具体的身体意象生长出来。",
    "analogies": [
      "dactyl 与 dactylic 是“音步”与“音步属性”：dactyl 是一个具体的长短格音步，dactylic 是修饰诗行的形容词。",
      "polydactyly 与 syndactyly 是手指异常的两面：一个是“数量多”，一个是“该分开却连在一起”，医学上常放在一起讲。",
      "dactylomancy 与 palmistry 都用手占卜：前者掷指骨读落点，后者看掌纹读线条，抓手不同。",
      "dactyl- 与 Greek δάκτυλος「手指」同源，诗歌术语是借用，不是另一个根；教学时先讲身体义，再讲诗体义。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "rootId": "oec",
    "senses": [
      {
        "sense": "家宅管理 → 经济",
        "gloss": "οἶκος 家 + νόμος 法 → 家政 → 经济",
        "hook": "妈妈按家规分配买菜钱，记账本上每一分钱都有去处",
        "words": [
          "economy"
        ]
      },
      {
        "sense": "家宅之学 → 生态",
        "gloss": "οἶκος 家 + -logia 学 → 生态学",
        "hook": "把森林当成一栋大房子，研究屋里每个房客怎么共处",
        "words": [
          "ecology"
        ]
      },
      {
        "sense": "有人居住的世界 → 普世",
        "gloss": "οἰκουμένη 有人居住的世界 → 普世的、大公的",
        "hook": "不同教派承认彼此同住一颗星球这栋大房子",
        "words": [
          "ecumenical"
        ]
      },
      {
        "sense": "一宅 / 两宅 → 雌雄同株 / 异株",
        "gloss": "mono- 一 + oec 宅；di- 两 + oec 宅",
        "hook": "玉米同株住夫妻，菠菜分株住两家",
        "words": [
          "monoecious",
          "dioecious"
        ]
      }
    ],
    "memoryHook": "ϝοῖκος / οἶκος 家宅·居所：家里记账叫 economy，研究家宅之学叫 ecology，把全世界当成一栋房子叫 ecumenical，一宅住夫妻叫 monoecious，两宅分开住叫 dioecious——“房子”隐喻贯穿五词。",
    "analogies": [
      "economy 与 ecology 共享 eco-：economy 是“管理家产”（-nomy），ecology 是“研究居住地”（-logy），一个管、一个研。",
      "ecumenical 与 cosmopolitan 都表示“世界性”，但 ecumenical 偏宗教合一，cosmopolitan 偏人的文化视野，抓手不同。",
      "monoecious 与 dioecious 是“一宅 / 两宅”的完美对偶，记住 oec = 宅，前缀 mono-/di- 决定花性分布。",
      "与 poli（πόλις 城邦）不互串：oec 是“家宅”，poli 是“城邦”，一个是房子，一个是城市，异源不同根。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "rootId": "loc",
    "senses": [
      {
        "sense": "与地点有关 → 当地的",
        "gloss": "locus 地点 + -ālis 与…有关的",
        "hook": "出差时酒店后巷那家只有本地人知道的小吃店",
        "words": [
          "local"
        ]
      },
      {
        "sense": "放到地点 → 找到位置 / 位置本身",
        "gloss": "locāre 放置 → locate 动词；locatio 放置结果 → location 名词",
        "hook": "消防员用热成像仪定位受困者，外卖 App 读取位置权限",
        "words": [
          "locate",
          "location"
        ]
      },
      {
        "sense": "从一地移动 → 运动",
        "gloss": "locō (locus 的夺格「from a place」) + mōtiō 移动",
        "hook": "企鹅摇摇摆摆的陆地 locomotion，入水后却像鱼雷",
        "words": [
          "locomotion"
        ]
      },
      {
        "sense": "朝向地点放置 → 分配",
        "gloss": "ad- 朝向 + locāre 放置",
        "hook": "项目经理把预算拨给测试组，而不是市场部",
        "words": [
          "allocate"
        ]
      }
    ],
    "memoryHook": "locus / locare 地点·场所：东西在哪个地点是 local，把人或物放到地点是 locate，地点本身是 location，从一地到另一地是 locomotion，把资源放到指定地点是 allocate——五词都在处理“地点”。",
    "analogies": [
      "local 与 location 是“属性”与“实体”：local 是“属于此地的”，location 是“此地本身”。",
      "locate 与 locomotion 是“定位”与“移动”：locate 把目标钉在某个点，locomotion 让目标从点到点。",
      "allocate 与 locate 共享 loc-：allocate 是 ad-(朝向) + loc-(放置)，locate 是 loc-(放置) 本身，前缀决定“分配”还是“定位”。",
      "loc- 与 log-（speech）拼写相近但异源，教学分家，不互列 cognates。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "rootId": "cephal",
    "senses": [
      {
        "sense": "头 + 足 → 头足类",
        "gloss": "κεφαλή 头 + πούς 足",
        "hook": "章鱼的八条腕足全从头周围伸出来，像一圈脚围住脑壳",
        "words": [
          "cephalopod"
        ]
      },
      {
        "sense": "脑里发炎 / 脑里得病",
        "gloss": "en- 在…里 + κεφαλή 脑 + -itis 炎症 / -pathy 疾病",
        "hook": "病毒钻进大脑点起炎症，肝病毒素扰乱脑功能",
        "words": [
          "encephalitis",
          "encephalopathy"
        ]
      },
      {
        "sense": "头部的",
        "gloss": "κεφαλή 头 + -ikos 与…有关的",
        "hook": "产检报告上的 cephalic presentation 表示宝宝头朝下",
        "words": [
          "cephalic"
        ]
      },
      {
        "sense": "小头 → 小头畸形",
        "gloss": "micro- 小 + κεφαλή 头",
        "hook": "婴儿头围落在生长曲线最下面那一档",
        "words": [
          "microcephaly"
        ]
      }
    ],
    "memoryHook": "κεφαλή 头·脑壳：章鱼是头足类(cephalopod)，脑里发炎是脑炎(encephalitis)，脑里得病是脑病(encephalopathy)，与头部有关的是 cephalic，头太小是 microcephaly——五词都围绕“头”这一个身体部位。",
    "analogies": [
      "encephalitis 与 encephalopathy 是“炎症”与“疾病”：-itis(炎) 比 -pathy(病) 更具体，前者是后者的一种。",
      "cephalopod 与 arthropod 都以 -pod 结尾：前者是“头 + 足”，后者是“关节 + 足”，词根不同、门类不同。",
      "microcephaly 与 macrocephaly 是 micro-/macro- 的标准对偶，cephalt- 前缀一换，头围大小反转。",
      "cephalic 与 encephalic 形近：cephalic 指整个头，encephalic 指脑，教学按 en-(在…里) 分家。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  },
  {
    "rootId": "poli",
    "senses": [
      {
        "sense": "城邦秩序 → 警察",
        "gloss": "πολιτεία 城邦治理 → 维持秩序的人或机构",
        "hook": "深夜街头警灯闪烁，警车沿城邦主干道巡逻",
        "words": [
          "police"
        ]
      },
      {
        "sense": "城邦准则 → 政策",
        "gloss": "πολιτεία 城邦治理 → 政策、方针、保单",
        "hook": "公司白纸黑字贴出每周两天远程办公的新规",
        "words": [
          "policy"
        ]
      },
      {
        "sense": "城邦事务 → 政治",
        "gloss": "πολιτικά affairs of state → 政治、政治学",
        "hook": "班级竞选班长时的拉票、辩论与许诺",
        "words": [
          "politics"
        ]
      },
      {
        "sense": "母城 → 大都会",
        "gloss": "μήτηρ 母亲 + πόλις 城 → 母城、大城市",
        "hook": "上海从小渔港长成两千多万人的国际大都会",
        "words": [
          "metropolis"
        ]
      },
      {
        "sense": "世界城 → 世界性",
        "gloss": "κόσμος 世界 + πόλις 城 → 把世界当一座城",
        "hook": "住过三大洲的人点菜时分得清寿司和塔吉锅",
        "words": [
          "cosmopolitan"
        ]
      }
    ],
    "memoryHook": "πόλις 城邦·都市：维护城邦秩序是 police，城邦定下的准则叫 policy，处理城邦事务是 politics，作为其他城市之母的是 metropolis，把世界当成一座城的是 cosmopolitan——五词都从“城邦”生长出来；注意与 poli-gray（πολιός 灰白·斑白）异源，不互列 cognates。",
    "analogies": [
      "police 与 policy 一“行”一“文”：police 是执行城邦秩序的人，policy 是写在纸上的城邦准则。",
      "politics 与 policy 是“领域”与“产物”：politics 是政治活动与学科，policy 是政治活动中形成的具体方针。",
      "metropolis 与 cosmopolitan 都含 -polis / -polit：前者是“母城”，后者是“世界城”，metro- 与 cosmo- 决定方向。",
      "poli 与 poli-gray 同形异源：本组 poli 来自 πόλις「城邦」，poli-gray 来自 πολιός「灰白」，homographs 互指但不互列 cognates。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-44.draft.ts（group-44）"
      ]
    }
  }
];
