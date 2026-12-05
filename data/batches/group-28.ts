/**
 * 组批次 group-28（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "syllable",
    "surface": "syllable",
    "ipa": {
      "uk": "/ˈsɪl.ə.bəl/",
      "us": "/ˈsɪl.ə.bəl/"
    },
    "pos": "n",
    "rootIds": [
      "lab"
    ],
    "cefr": "B1",
    "frequencyRank": 6500,
    "difficulty": 2,
    "gloss": "音节",
    "decomposition": [
      {
        "form": "syll",
        "lemma": "λαμβάνω / λῆψις / λῆμμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "抓取·握住"
      },
      {
        "form": "able",
        "lemma": "-η（-ē 抽象名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "一把抓出之物"
      }
    ],
    "morphemeGloss": "syll-(λαβ-「抓取」的同化形：συν- 的 ν 在 λ 前脱落，συν-λαβ- 压成 συλ-λαβ-) + -able(-ē 名词尾)：把辅音和元音\"一把抓\"成一个一口气能读出的单位 → 音节",
    "mnemonic": "语音课上老师让学生把手掌放在喉头，每发出一个\"一口气能吞下的音组\"就在桌上拍一下——辅音元音被一只手抓(syll)在一起，抓一下就是一个 syllable",
    "examples": [
      {
        "en": "She tapped the table once for each syllable while the choir rehearsed the old chant.",
        "zh": "合唱团排练那首古圣歌时，她每读出一个音节就在桌上敲一下。"
      }
    ],
    "collocations": [
      "a two-syllable word",
      "stress the first syllable",
      "divide the word into syllables"
    ],
    "synonyms": [
      "sound unit",
      "phonological unit"
    ],
    "cognates": [
      "syllabic",
      "trisyllabic",
      "octosyllabic",
      "syllabary"
    ],
    "irregularities": [
      "root-teaching-required：syllable 是 λαμβάνω「抓取」根 B1 入口——syll(συν- + λαβ- 同化形，\"一起抓\") + -able(-ē 名词尾) 把\"音节\"还原成\"把音一把抓成一个单位\"，学生由此抓住 syll = 抓取这一动作，再进 syllabic(音节的) / syllabary(音节符号表) 就有共同抓手。",
      "同化注记：syll- 中第一个 l 承接 συν- 的 ν 脱落后与 λ 合并的结果（συλ- < συν- + λαβ-）；英语拼写双写 ll 是希腊 συλλαβή 的直接承接，不是随意加笔。",
      "与 lab-slip 划界：syllable 的 lab- 义为\"抓取\"（Greek λαμβάνω），与 Latin labor「滑落」的 labile / collapse 异源同形，两族互不列 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'syllable'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sem-}}\nFrom {{inh|en|enm|syllable}}, {{m|enm|sillable}}, {{m|enm|syllabylle}}, {{m|enm|sylabul}}, from {{der|en|xno|sillable}}, from {{der|en|fro|sillebe}}, from {{der|en|la|syllaba}}, from {{der|en|grc|συλλαβή|}}, from {{m|grc|συλλαμβάνω||to gather together}}, from {{m|grc|συν-||together}} + {{m|grc|λαμβάνω||to take}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/syllable",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "syllabic",
    "surface": "syllabic",
    "ipa": {
      "uk": "/sɪˈlæb.ɪk/",
      "us": "/sɪˈlæb.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "lab"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "音节的；按音节构成的",
    "decomposition": [
      {
        "form": "syll",
        "lemma": "λαμβάνω / λῆψις / λῆμμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "抓取·握住"
      },
      {
        "form": "abic",
        "lemma": "-ικός（-ikos 形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与音节相关的"
      }
    ],
    "morphemeGloss": "syll-(音节，\"一把抓出的音组\") + -abic(-ικός 与…相关的形容词尾)：与音节相关、以音节为单位构成的 → 音节的，按音节构成的",
    "mnemonic": "指挥排总谱时把谱子竖过来读，给每个音节画一道竖线：能被这样\"抓(syll)出来\"一一落笔的记谱方式，就是 syllabic 排法",
    "examples": [
      {
        "en": "The chant was transcribed in a syllabic script, one carved symbol for each beat of speech.",
        "zh": "那首圣歌被转写成音节文字，一个刻出来的符号对应话语中的一个拍子。"
      }
    ],
    "collocations": [
      "syllabic structure",
      "syllabic writing",
      "syllabic verse",
      "a syllabic notation"
    ],
    "synonyms": [
      "syllable-based",
      "of syllables"
    ],
    "cognates": [
      "syllable",
      "trisyllabic",
      "octosyllabic",
      "syllabary"
    ],
    "irregularities": [
      "构词注记：-abic 承接希腊 -ικός（-ikos）形容词尾，经拉丁 -icus、法语 -ique 进入英语，-ic 的同族尾；syllabic 重音落在 -lab-（/sɪˈlæb.ɪk/），与名词 syllable 的首音节重读不同。",
      "术语分工：syllabic 描述\"以音节为单位\"的书写或韵律（syllabic writing 音节文字、syllabic verse 音节体），与 alphabetic（以字母为单位）相对；本台账取\"音节的、按音节构成的\"。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'syllabic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la-med|syllabicus}}, from {{der|en|grc|συλλαβικός}}, from {{m|grc|συλλαβή|t=syllable}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/syllabic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "trisyllabic",
    "surface": "trisyllabic",
    "ipa": {
      "uk": "/ˌtɹaɪ.sɪˈlæb.ɪk/",
      "us": "/ˌtɹaɪ.sɪˈlæb.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "lab"
    ],
    "cefr": "C2",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "三音节的",
    "decomposition": [
      {
        "form": "tri",
        "lemma": "τρεῖς / τρι-（三）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "三·成三"
      },
      {
        "form": "syll",
        "lemma": "λαμβάνω / λῆψις / λῆμμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "抓取·握住"
      },
      {
        "form": "abic",
        "lemma": "-ικός（-ikos 形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与音节相关的"
      }
    ],
    "morphemeGloss": "tri-(三) + syll-(音节) + -abic(-ikos 形容词尾)：一共含三个音节的 → 三音节的",
    "mnemonic": "词汇课上老师让学生给单词\"量身高\"：拿一张卡片，每个音节画一格——能正好画满三格的词，就是 trisyllabic",
    "examples": [
      {
        "en": "The nameplate carried the trisyllabic surname she had spent the afternoon teaching visitors to pronounce.",
        "zh": "名牌上印着那个三音节的姓氏，她整个下午都在教访客怎么念它。"
      }
    ],
    "collocations": [
      "a trisyllabic word",
      "the trisyllabic form",
      "trisyllabic shortening"
    ],
    "synonyms": [
      "three-syllable"
    ],
    "cognates": [
      "syllable",
      "syllabic",
      "octosyllabic",
      "syllabary"
    ],
    "irregularities": [
      "构词注记：tri-(三) 与 tricycle(三轮车) / triangle(三角形) 同前缀；trisyllabic 重音在倒数第二音节（/ˌtraɪ.sɪˈlæb.ɪk/），-syllabic 才是重读落点，教学时按\"tri 数、syll 量\"分工。",
      "构词辨析：trisyllabic 是\"含三个音节\"的整体属性，trisyllable(三音节词) 才是名词指那一类词；台账取形容词，故释义用\"三音节的\"。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trisyllabic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|tri-|syllabic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/trisyllabic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "octosyllabic",
    "surface": "octosyllabic",
    "ipa": {
      "uk": "/ˌɒk.təʊ.sɪˈlæb.ɪk/",
      "us": "/ˌɑk.toʊ.sɪˈlæb.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "lab"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "八音节的",
    "decomposition": [
      {
        "form": "octo",
        "lemma": "ὀκτώ / ὀκτω-（八）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "八·成八"
      },
      {
        "form": "syll",
        "lemma": "λαμβάνω / λῆψις / λῆμμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "抓取·握住"
      },
      {
        "form": "abic",
        "lemma": "-ικός（-ikos 形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与音节相关的"
      }
    ],
    "morphemeGloss": "octo-(八) + syll-(音节) + -abic(-ikos 形容词尾)：一行共含八个音节的 → 八音节的",
    "mnemonic": "民谣歌手把一行歌词塞进八拍，手在琴箱上敲八下才容得下——那行被撑到八格的长句，就是 octosyllabic 的一行",
    "examples": [
      {
        "en": "The ballad unfolds in octosyllabic couplets that march like footsteps down the page.",
        "zh": "这首民谣以八音节对句展开，一行行像脚步一样在纸面上行进。"
      }
    ],
    "collocations": [
      "an octosyllabic line",
      "octosyllabic verse",
      "octosyllabic couplet"
    ],
    "synonyms": [
      "eight-syllable"
    ],
    "cognates": [
      "syllable",
      "syllabic",
      "trisyllabic",
      "syllabary"
    ],
    "irregularities": [
      "构词注记：octo-(八) 与 octagon(八边形) / October(古罗马十月，历法错位后仍保留词形) 同源前缀；octosyllabic 重音在倒数第二音节（/ˌɒk.təʊ.sɪˈlæb.ɪk/），-syllabic 才是重读落点。",
      "层级区分：octosyllabic 描述\"一行八音节\"的韵律属性，octosyllable 才是名词指八音节的诗行；台账取形容词，与 trisyllabic 同构，仅数字前缀不同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'octosyllabic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|octo-|syllabic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/octosyllabic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "syllabary",
    "surface": "syllabary",
    "ipa": {
      "uk": "/ˈsɪləb(ə)ɹi/",
      "us": "/ˈsɪləˌbɛɹi/"
    },
    "pos": "n",
    "rootIds": [
      "lab"
    ],
    "cefr": "C2",
    "frequencyRank": 100000,
    "difficulty": 3,
    "gloss": "音节文字表；音节符号集",
    "decomposition": [
      {
        "form": "syllab",
        "lemma": "λαμβάνω / λῆψις / λῆμμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "抓取·握住"
      },
      {
        "form": "ary",
        "lemma": "-άριον（-arion 汇编·器具名词）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "收拢成册的符号集合"
      }
    ],
    "morphemeGloss": "syllab-(音节，\"一把抓出的音组\") + -ary(-ārion 集合名词，汇编)：把一整套\"一个符号抓一个音节\"的符号收拢成册 → 音节文字表，音节符号集",
    "mnemonic": "旅游纪念店里那张日文五十音冰箱贴，一整版排满\"あいうえお\"——把按音节排列的符号全抓(syllab)进一册(ary)，这册符号表就是 syllabary",
    "examples": [
      {
        "en": "Before adopting the alphabet, the islanders wrote with a syllabary of just under fifty signs.",
        "zh": "采用字母文字之前，岛民使用的是一套不到五十个符号的音节文字表。"
      }
    ],
    "collocations": [
      "a syllabary of 46 signs",
      "learn the syllabary",
      "the Cherokee syllabary"
    ],
    "synonyms": [
      "syllabic sign list",
      "syllabogram set"
    ],
    "cognates": [
      "syllable",
      "syllabic",
      "trisyllabic",
      "octosyllabic"
    ],
    "irregularities": [
      "fallback 台账词：syllabary 由 Claude 依 originForm λαμβάνω「抓取」补入（M4 wave-5 FALLBACK_ROOTS 登记：共享池 8 词中 syllabism/trisyllable 缺 English Pronunciation，换池内 octosyllabic 后仍缺 1 词），词源路径 συλλαβή → 拉丁 syllabārium → 英语 syllabary 待证据层引文核验。",
      "术语边界：syllabary（音节文字表，符号代表音节）与 alphabet（字母表，符号代表音素）是两类书写系统——日文假名是 syllabary，拉丁字母是 alphabet；与 syllable(单个音节) 是\"一册 vs 一个\"的层级差。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'syllabary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|la-new:syllabārium|tree=1}}\nFrom {{der|en|la-new|syllabārium}}, from {{m|la|syllaba}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/syllabary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "labile",
    "surface": "labile",
    "ipa": {
      "uk": "/ˈleɪ.baɪl/",
      "us": "/ˈleɪ.baɪl/"
    },
    "pos": "adj",
    "rootIds": [
      "lab-slip"
    ],
    "cefr": "C1",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "易变的，不稳定的；易滑脱的",
    "decomposition": [
      {
        "form": "lab",
        "lemma": "labor / lapsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "滑落·失足"
      },
      {
        "form": "ile",
        "lemma": "-ilis（易…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一碰就滑出去"
      }
    ],
    "morphemeGloss": "lab-(滑落，labor / labī 的词干) + -ile(-ilis 易…的)：一碰就滑出去、站不住的 → 易变的、不稳定的；易滑脱的",
    "mnemonic": "化学课上老师用玻璃棒碰了碰那根配合物，溶液颜色立刻换掉——lab(滑) + ile(易)，它抓不住自己的状态，一推就滑到另一种，这就是 labile",
    "examples": [
      {
        "en": "Technicians stored the labile compound on ice because it began to degrade within minutes at room temperature.",
        "zh": "技术员把这种不稳定的化合物放在冰上保存，因为它在室温下几分钟内就会开始分解。"
      }
    ],
    "collocations": [
      "a labile emotion",
      "labile blood pressure",
      "chemically labile"
    ],
    "synonyms": [
      "unstable",
      "changeable",
      "volatile"
    ],
    "cognates": [
      "collapse",
      "lapse",
      "elapse",
      "relapse"
    ],
    "irregularities": [
      "词源链：labile 借自法语 labile，源自拉丁 lābilis「slipping, transient」（labī「滑落」+ -ilis「易…的」），英语拼写 lab- 直接承接拉丁词干；与 lab-grasp(λαμβάνω) 的 syll- 家族形近而异源，见 homographs 分家。",
      "义项分工：化学/生理语境指\"不稳定、易变化\"（labile compound 易分解物、labile blood pressure 易波动的血压），心理学语境 labile affect 指情绪起伏大；本台账取\"易变的、不稳定的\"。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'labile'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|frm:labile<ety:bor<la:lābilis<t:slipping, transitent>>>|text=:la|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/labile",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "collapse",
    "surface": "collapse",
    "ipa": {
      "uk": "/kəˈlæps/",
      "us": "/kəˈlæps/"
    },
    "pos": "v",
    "rootIds": [
      "lab-slip"
    ],
    "cefr": "B1",
    "frequencyRank": 4200,
    "difficulty": 2,
    "gloss": "倒塌，垮塌；崩溃",
    "decomposition": [
      {
        "form": "col",
        "lemma": "com-（一起·彻底，b/p 前同化为 col-）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "整全·彻底"
      },
      {
        "form": "laps",
        "lemma": "labor / lapsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "滑落·失足"
      },
      {
        "form": "e",
        "lemma": "-ere（塌落动词尾，英语拼作 -e）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做·发生"
      }
    ],
    "morphemeGloss": "col-(com- 一起、彻底，遇 l 同化为 col-) + laps-(滑落、塌下，lāpsus 分词词干) + -e(动词尾)：整块彻底滑塌下去 → 倒塌，垮塌；引申为崩溃",
    "mnemonic": "暴雨夜里老仓库先闷响一声，接着整面砖墙向内 laps(滑塌) 一块，col(彻底)——几秒钟塌成一堆瓦砾，这个过程就是 collapse",
    "examples": [
      {
        "en": "The century-old grain silo began to collapse during the storm, taking the loading dock with it.",
        "zh": "那座有百年历史的谷仓在暴风雨中开始倒塌，连带卸货台一起垮了下去。"
      }
    ],
    "collocations": [
      "the bridge collapsed",
      "collapse under the weight",
      "a sudden collapse"
    ],
    "synonyms": [
      "fall down",
      "cave in",
      "break down"
    ],
    "cognates": [
      "labile",
      "lapse",
      "elapse",
      "relapse"
    ],
    "irregularities": [
      "root-teaching-required：collapse 是 labor/lapsus「滑落」根 B1 动词入口——col-(彻底) + laps(滑塌) + -e 把\"倒塌\"还原成\"整块滑塌下去\"，学生由此抓住 laps = 向下滑落这个动作，再进 lapse(失误·流逝) / elapse(时间流走) / relapse(滑回旧病) 就有共同抓手。",
      "词源链：collapse 经法语 collapse、中世纪拉丁 collapsus 进入英语，collapsus 是 collābor（com- + labī「一起滑落」）的过去分词；词面 -apse 的 s 是完成分词词干标记，与 lapse / elapse / relapse 同一 -ps- 结尾。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'collapse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|collāpsus}} (past participle of {{m|la|collābor}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/collapse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lapse",
    "surface": "lapse",
    "ipa": {
      "uk": "/læps/",
      "us": "/læps/"
    },
    "pos": "n",
    "rootIds": [
      "lab-slip"
    ],
    "cefr": "B2",
    "frequencyRank": 8000,
    "difficulty": 2,
    "gloss": "失误，差错；（时间）流逝",
    "decomposition": [
      {
        "form": "laps",
        "lemma": "labor / lapsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "滑落·失足"
      },
      {
        "form": "e",
        "lemma": "-us（名词尾，英语末尾 e 不发音）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "滑落的那一下"
      }
    ],
    "morphemeGloss": "laps-(滑落，lāpsus「滑失」) + -e(-us 名词尾)：脚下一滑的那一下所犯的错 → 失误、差错；时间\"滑走\"即流逝；权利\"滑出\"即失效",
    "mnemonic": "守门员判断错了球路，指尖一滑球进了网——那一滑造成的失误就是 lapse；赛后记者写的正是 a momentary lapse in concentration",
    "examples": [
      {
        "en": "A momentary lapse in concentration sent the serve sailing past the baseline.",
        "zh": "一瞬间的走神让那个发球直接飞过了底线。"
      }
    ],
    "collocations": [
      "a lapse of memory",
      "a lapse in judgment",
      "the licence lapsed"
    ],
    "synonyms": [
      "slip",
      "mistake",
      "oversight"
    ],
    "cognates": [
      "labile",
      "collapse",
      "elapse",
      "relapse"
    ],
    "irregularities": [
      "root-teaching-required：lapse 是 labor/lapsus「滑落」根 B2 名词入口——laps(滑落) + -e 把\"失误\"还原成\"脚下一滑\"，学生由此抓住\"失误 = 滑了一下\"，再把\"时间滑走\"(the hours slipped by in a lapse of time)、\"权利滑出有效期\"(the licence lapsed) 一并串起来，一个 laps 滑出三条义。",
      "多义注记：lapse 作名词三义（失误 / 时间流逝 / 权利失效）共用\"滑走\"这一动作；动词 lapse 后接形容词表\"陷入某种状态\"（lapse into silence 陷入沉默），与名词释义同源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lapse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|laps}}, from {{der|en|la|lāpsus}}, from {{m|la|lābī||to slip}}. {{doublet|en|lapsus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/lapse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "elapse",
    "surface": "elapse",
    "ipa": {
      "uk": "/ɪˈlæps/",
      "us": "/ɪˈlæps/"
    },
    "pos": "v",
    "rootIds": [
      "lab-slip"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "（时间）流逝，消逝",
    "decomposition": [
      {
        "form": "e",
        "lemma": "ex- / e-（出去·离开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·离去"
      },
      {
        "form": "laps",
        "lemma": "labor / lapsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "滑落·失足"
      },
      {
        "form": "e",
        "lemma": "-ere（动词尾，英语拼作 -e）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做·发生"
      }
    ],
    "morphemeGloss": "e-(ex- 出去、离开) + laps-(滑走) + -e(动词尾)：时间从眼前滑出去、一去不回 → 流逝，消逝",
    "mnemonic": "候诊室的钟走了两格，他抬头才发现半小时已经 e(出去) laps(滑走) 了——时间没打招呼，自己从门缝溜了，这就是 elapse",
    "examples": [
      {
        "en": "Three quiet hours seemed to elapse before the search party picked up the trail again.",
        "zh": "安静地过了三个小时，搜救队才重新找到那条踪迹。"
      }
    ],
    "collocations": [
      "hours elapsed",
      "time elapsed",
      "months elapsed before..."
    ],
    "synonyms": [
      "pass",
      "go by",
      "slip by"
    ],
    "cognates": [
      "labile",
      "collapse",
      "lapse",
      "relapse"
    ],
    "irregularities": [
      "用法注记：elapse 是不及物动词，主语只能是时间（Three days elapsed / Two years have elapsed），不说 \"somebody elapses time\"；及物的\"消磨时间\"用 while away 或 spend。",
      "拼写注记：elapse 的 e- 来自拉丁 ex-「出去」，与 exit / expel 的 ex- 同源；与前缀 in-（向内）的 enter 不同，勿按 surface 拆成\"e + lapse\"之外的义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'elapse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:uder|frm:elapser<ety:der<la:elapsus>>|tree=+}}\nFrom {{uder|en|frm|elapser}}, from {{uder|en|la|elapsus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/elapse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "relapse",
    "surface": "relapse",
    "ipa": {
      "uk": "/ɹɪˈlæps/",
      "us": "/ˈɹiːˌlæps/"
    },
    "pos": "n",
    "rootIds": [
      "lab-slip"
    ],
    "cefr": "C1",
    "frequencyRank": 13000,
    "difficulty": 2,
    "gloss": "复发，恶化；故态复萌",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（回·向后）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回头·退回原处"
      },
      {
        "form": "laps",
        "lemma": "labor / lapsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "滑落·失足"
      },
      {
        "form": "e",
        "lemma": "-us（名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "滑回的那一下"
      }
    ],
    "morphemeGloss": "re-(回、向后) + laps-(滑回) + -e(-us 名词尾)：从好转的状态向后滑回原处 → 复发、恶化；引申为习惯、旧瘾的故态复萌",
    "mnemonic": "病人退烧两天后又开始咳嗽，医生在病历上写下 re(回) laps(滑)——体温沿着原路滑了回去，这次回滑就是 relapse",
    "examples": [
      {
        "en": "After six symptom-free months, she suffered a relapse and was readmitted that weekend.",
        "zh": "无症状地过了六个月之后，她旧病复发，那个周末又被收治入院。"
      }
    ],
    "collocations": [
      "suffer a relapse",
      "a relapse into old habits",
      "the risk of relapse"
    ],
    "synonyms": [
      "recurrence",
      "setback",
      "return"
    ],
    "cognates": [
      "labile",
      "collapse",
      "lapse",
      "elapse"
    ],
    "irregularities": [
      "词源链：relapse 来自拉丁 relāpsus，relābī = re-（向后）+ labī（滑落）的完成分词；与 lapse 的差别只在 re-「向后」，故\"滑回去\"即复发，与 elapse 的 e-(出去) 方向相反。",
      "用法注记：relapse 可作名词（suffer a relapse）与动词（relapse into old habits），医学语境指病情复发，日常语境可指旧习惯、旧瘾复发；台账标名词，取\"复发、恶化\"。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'relapse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|relapsus}}, past participle of {{m|la|relabi||to slide back, fall back}}, from {{m|la|re-||back}} + {{m|la|labi||to slip, slide, fall}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/relapse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "type",
    "surface": "type",
    "ipa": {
      "uk": "/taɪp/",
      "us": "/taɪp/"
    },
    "pos": "n",
    "rootIds": [
      "typ"
    ],
    "cefr": "A2",
    "frequencyRank": 700,
    "difficulty": 1,
    "gloss": "类型，种类；字体",
    "decomposition": [
      {
        "form": "typ",
        "lemma": "τύπτω / τύπος / τυπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "印记·模型"
      },
      {
        "form": "e",
        "lemma": "-ος（-os 名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被压出的印痕"
      }
    ],
    "morphemeGloss": "typ-(τύπτω 打击、压印；τύπος 压出的印痕) + -e(-os 名词尾)：被同一模具压出来的那个印痕 → 印记，引申为\"一类共有的印记\" → 类型、种类",
    "mnemonic": "铸字车间里同一个铜模反复压进铅块，出来的每一块都带着同一枚印记 typ——因为共享这枚印，它们是一 type(型)",
    "examples": [
      {
        "en": "The museum only collects one type of nineteenth-century wallpaper: the hand-blocked kind.",
        "zh": "这座博物馆只收藏一种十九世纪壁纸——手工木版拓印的那种。"
      }
    ],
    "collocations": [
      "a type of fabric",
      "blood type",
      "type of music"
    ],
    "synonyms": [
      "kind",
      "sort",
      "category"
    ],
    "cognates": [
      "prototype",
      "phenotype",
      "typography",
      "typology"
    ],
    "irregularities": [
      "root-teaching-required：type 是 τύπτω「打击·压印」根 A2 入口——typ(压出的印记) + -e 把\"类型\"还原成\"同一模具压出的同一批印记\"，学生由此抓住\"型 = 共享一枚印\"，再进 prototype(最先压出的那枚) / phenotype(显现出来的那个型) 就有共同抓手。",
      "词源链：type 经拉丁 typus、希腊 τύπος 来自 τύπτω「打击、敲」，\"打击→印痕→共有的印→类型\"是完整语义链；CEFR A2 为台账估计，grounding 取词频与教学常用度（基础高频名词），无权威源不改值。",
      "多义注记：type 另有动词\"打字\"（typing）与\"归类\"义，名词\"字体\"义（a serif type）来自印刷字模这一具体\"印\"；本台账取名词\"类型、种类\"为主。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'type'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:type<ety:der<la:typus<id:figure>>>}}\n{{root|en|ine-pro|*(s)tewp-}}\nFrom {{inh|en|enm|type|t=symbol, figure, emblem}}, from {{der|en|la|typus}}, from {{der|en|grc|τύπος|t=mark, impression, type}}, from {{m|grc|τύπτω|t=to strike, beat}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/type",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prototype",
    "surface": "prototype",
    "ipa": {
      "uk": "/ˈpɹəʊtətaɪp/",
      "us": "/ˈpɹoʊtəˌtaɪp/"
    },
    "pos": "n",
    "rootIds": [
      "typ"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "原型，雏形",
    "decomposition": [
      {
        "form": "proto",
        "lemma": "πρῶτος / πρωτο-（第一·最初）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "最先·第一"
      },
      {
        "form": "typ",
        "lemma": "τύπτω / τύπος / τυπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "印记·模型"
      },
      {
        "form": "e",
        "lemma": "-ος（-os 名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被压出的印痕"
      }
    ],
    "morphemeGloss": "proto-(πρῶτος 最先、最初) + typ-(压出的印记) + -e(-os 名词尾)：最先压出来的那枚印 → 原型，雏形",
    "mnemonic": "展厅里那辆只有骨架和座椅的概念车，是产线上成千上万同款车 proto(最先) typ(压出的印)——先有这一辆，才有一整条线",
    "examples": [
      {
        "en": "The team built a cardboard prototype to test the handle before committing to steel.",
        "zh": "团队先用硬纸板做了一个原型来测试把手，再决定是否开模投产。"
      }
    ],
    "collocations": [
      "a working prototype",
      "build a prototype",
      "prototype design"
    ],
    "synonyms": [
      "model",
      "mock-up",
      "original"
    ],
    "cognates": [
      "type",
      "phenotype",
      "typography",
      "typology"
    ],
    "irregularities": [
      "root-teaching-required：prototype 是 typ「印记」根 B2 名词入口——proto(最先) + typ(印记) + -e 把\"原型\"还原成\"最先压出的那枚印\"，学生由此抓住 type 是\"共有的印\"、prototype 是\"第一枚印\"，一全一先，同根两层。",
      "构词注记：proto- 与 type 在现代英语中已可独立成词，prototype 常被分析为 confix proto- + -type；本根仍按 proto(πρῶτος) + typ(τύπος) 两词素拆，词源证据见 cache 引文（πρωτότυπος = πρωτο- + τύπος）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prototype'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|fr:prototype|la-lat:prototypon<ety:bor<grc:πρωτότυπος>>|tree=1}}\nFrom {{der|en|fr|prototype}} or {{der|en|la-lat|prototypon}},<ref>{{R:New English Dictionary|entry=Prototype|volume=VII|page=1512|column=2}}</ref> from {{der|en|grc|πρωτότυπος||original; prototype}},<ref>{{R:Lexico}}</ref> from {{m|grc|πρωτο-||first}} (from {{m|grc|πρῶτος||first; earliest}}) + {{m|grc|τῠ́πος||blow, pressing; sort, type}} (from {{m|grc|τύπτω||to beat, strike}}, from {{der|en|ine-pro|*(s)tewp-||to push; to stick}}). The word is analysable as {{confix|en|proto|type}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/prototype",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "phenotype",
    "surface": "phenotype",
    "ipa": {
      "uk": "/ˈfiː.nə(ʊ)ˌtaɪp/",
      "us": "/ˈfiː.nəˌtaɪp/"
    },
    "pos": "n",
    "rootIds": [
      "typ"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "表现型，表型（性状的实际表现）",
    "decomposition": [
      {
        "form": "pheno",
        "lemma": "φαίνω / φαινο-（显现·表现）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "显现·露出来"
      },
      {
        "form": "typ",
        "lemma": "τύπτω / τύπος / τυπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "印记·模型"
      },
      {
        "form": "e",
        "lemma": "-ος（-os 名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被压出的印痕"
      }
    ],
    "morphemeGloss": "pheno-(φαίνω 显现、表现) + typ-(型、印记) + -e(-os 名词尾)：基因在身体上显现出来的那个型 → 表现型、表型",
    "mnemonic": "同一窝豆苗有的开红花有的开白花——基因型像藏起来的底片，pheno(显现) 出 typ(型)，你眼睛看到的那一朵就是它的 phenotype",
    "examples": [
      {
        "en": "Tall stems and broad leaves are the phenotype expressed by that seed’s genotype.",
        "zh": "高茎和宽叶是那粒种子的基因型所表达出来的表现型。"
      }
    ],
    "collocations": [
      "a recessive phenotype",
      "the observable phenotype",
      "phenotype and genotype"
    ],
    "synonyms": [
      "observable trait",
      "physical expression"
    ],
    "cognates": [
      "type",
      "prototype",
      "typography",
      "typology"
    ],
    "irregularities": [
      "词性注记：phenotype 为可数名词（a phenotype / two phenotypes），既可指一个体的全部可见性状（the phenotype of each plant），也可指某一具体性状的表现（a recessive phenotype）；本卡按台账 pos=n 起草，例句、搭配与填空均作名词。",
      "术语边界：phenotype（表现型，可观察到的性状）与 genotype（基因型，遗传构成）成对出现——genotype 是底片，phenotype 是洗出来的照片；本台账取 phenotype 单列，教学时与 genotype 对照讲。",
      "构词注记：phenotype 是 1911 年 Wilhelm Johannsen 依 pheno-(φαίνω 显现) + type 造的生物学新词，-e 承接 τύπος 的词尾；与 phototype(照相排字) 只差一个字母而学科迥异。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phenotype'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|pheno-<id:showing>|-type|tree=1}}\nFrom {{affix|en|pheno-<id:showing>|-type}}, from {{der|en|grc|φαίνω||to shine, to show, to appear}} + {{m|grc|τύπος||mark, type}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/phenotype",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "typography",
    "surface": "typography",
    "ipa": {
      "uk": "/taɪˈpɒɡɹəfi/",
      "us": "/taɪˈpɑɡɹəfi/"
    },
    "pos": "n",
    "rootIds": [
      "typ"
    ],
    "cefr": "B2",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "排印，字体排印；活版印刷",
    "decomposition": [
      {
        "form": "typ",
        "lemma": "τύπτω / τύπος / τυπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "印记·模型"
      },
      {
        "form": "o",
        "lemma": "-ο-（连接元音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接·承接"
      },
      {
        "form": "graphy",
        "lemma": "γράφω / -γραφία（书写·描画）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "写·描画"
      }
    ],
    "morphemeGloss": "typ-(字模压出的字) + -o-(连接元音) + -graphy(γράφειν 书写、描画)：把字模\"写\"到版面上的工艺 → 排印，字体排印；活版印刷",
    "mnemonic": "老印刷厂里排字工用镊子从字盘夹出一个个铅字，typ(压印) + graphy(写)——把铅字排成行、压成版，这门手艺就是 typography",
    "examples": [
      {
        "en": "The journal hired a specialist in Renaissance typography to restore the title page.",
        "zh": "这家期刊请了一位文艺复兴印刷术专家来修复扉页。"
      }
    ],
    "collocations": [
      "a book on typography",
      "modern typography",
      "digital typography"
    ],
    "synonyms": [
      "typesetting",
      "letterpress craft",
      "type design"
    ],
    "cognates": [
      "type",
      "prototype",
      "phenotype",
      "typology"
    ],
    "irregularities": [
      "root-teaching-required：typography 是 typ「印记·字模」根 B2 名词入口——typ(字模压出的字) + -graphy(书写) 把\"排印\"还原成\"把字模写上版面\"，学生由此抓住 typography 是\"用 type 的工艺\"，与 type(类型) 的常见义分开，一为字、一为类。",
      "多义注记：typography 本义为\"活版印刷术\"（用压印字模的工艺），现代常泛指\"字体选择与版面编排\"；本台账取\"排印、字体排印\"兼顾两层，教学按\"先工艺、后设计\"讲。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typography'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fr|typographie}} from {{der|en|la-med|-}} {{m|la|typographia}} from {{der|en|grc|τυπογράφος|t=certified copy}} + {{m|grc|-ίᾱ}}.\n{{surf|en|type|-o-|-graphy|id1=printing block letter/character}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/typography",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "typology",
    "surface": "typology",
    "ipa": {
      "uk": "/taɪˈpɒl.ə.d͡ʒi/",
      "us": "/taɪˈpɒl.ə.d͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "typ"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "类型学，分类体系",
    "decomposition": [
      {
        "form": "typ",
        "lemma": "τύπτω / τύπος / τυπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "印记·模型"
      },
      {
        "form": "o",
        "lemma": "-ο-（连接元音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接·承接"
      },
      {
        "form": "logy",
        "lemma": "λόγος / -λογία（学问·论述）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "学问·讲说"
      }
    ],
    "morphemeGloss": "typ-(型) + -o-(连接元音) + -logy(λόγος 学问、论述)：把\"型\"系统论述成一门学问 → 类型学；一套分类体系",
    "mnemonic": "生物老师把后排瓶瓶罐罐按形状排成三排、每排贴一张卡——把杂乱的东西归型再讲出道理，这门\"型的学问\"就是 typology",
    "examples": [
      {
        "en": "Linguists working on the region’s languages developed a typology of word-order patterns.",
        "zh": "研究该地区语言的语言学家建立了一套语序模式的类型学。"
      }
    ],
    "collocations": [
      "a typology of genres",
      "language typology",
      "build a typology"
    ],
    "synonyms": [
      "classification system",
      "taxonomy"
    ],
    "cognates": [
      "type",
      "prototype",
      "phenotype",
      "typography"
    ],
    "irregularities": [
      "术语边界：typology（类型学、分类体系）与 topology（拓扑学）只差一个字母、读音相近而学科迥异——typology 数\"型\"，topology 讲空间在连续形变下保持不变的性质，勿混写。",
      "构词注记：typology 依 type + -ology 直接构出（cache 引文为 affix type + -ology），-o- 是连接元音；与 mythology(神话学) / biology(生物学) 同 -ology 尾，仅词干不同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|type|-ology|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/typology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "command",
    "surface": "command",
    "ipa": {
      "uk": "/kəˈmɑːnd/",
      "us": "/kəˈmænd/"
    },
    "pos": "n",
    "rootIds": [
      "mand"
    ],
    "cefr": "B1",
    "frequencyRank": 1500,
    "difficulty": 1,
    "gloss": "命令，指令；指挥权",
    "decomposition": [
      {
        "form": "com",
        "lemma": "com-（共同·完全）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "整全·一并"
      },
      {
        "form": "mand",
        "lemma": "mando / mandātus",
        "type": "root",
        "lang": "latin",
        "coreImage": "托付·下令"
      },
      {
        "form": "e",
        "lemma": "-āre（commandāre 动词尾，名词化）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做·交办"
      }
    ],
    "morphemeGloss": "com-(com- 整全、一并) + mand-(交给手、下令，manus「手」+ -dō「放」) + -e(-āre 动词尾名词化)：把一件事整全地交到某人手里 → 命令、指令；引申为指挥权",
    "mnemonic": "船长把舵轮交到大副手里，说了句 \"You have the command\"——整条船 com(完全) mand(交手)，那一交既是命令也是指挥权",
    "examples": [
      {
        "en": "The sergeant issued the command to fall back before the smoke reached the ridge.",
        "zh": "军士在浓烟漫上山脊前下达了后撤的命令。"
      }
    ],
    "collocations": [
      "take command",
      "a command post",
      "under someone’s command"
    ],
    "synonyms": [
      "order",
      "directive",
      "instruction"
    ],
    "cognates": [
      "demand",
      "mandate",
      "mandatory",
      "countermand"
    ],
    "irregularities": [
      "root-teaching-required：command 是 mando「托付·下令」根 B1 名词入口——com(整全) + mand(交到手里) + -e 把\"命令\"还原成\"把事交到你手上\"，学生由此抓住 mand = 手与托付，再进 demand(向人索要) / mandate(正式授权) / mandatory(必须照办) 就有共同抓手。",
      "词源链：command 经古法语 comander 进入英语，commandāre 后与 commendo「托付」相混；mandō 字面为\"放进手里\"（manus 手 + -dō 放），与 mandate / recommend 同根，\"交到手里\"是全根的共同画面。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'command'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:comaunden|tree=1}}\n{{root|en|ine-pro|*(s)meh₂-||*deh₃-}}\nFrom {{inh|en|enm|commanden}}, {{m|enm|commaunden}}, {{m|enm|comaunden}}, {{m|enm|comanden}}, from {{der|en|fro|comander}}, from {{der|en|la-lat|commando|commandāre}}, from {{der|en|la|commendo|commendāre}}. Ultimately from {{m+|la|com-}} + {{m|la|mandō}} (whence ultimately also {{doublet|en|notext=1|commend}} (a doublet), {{m|en|mandate}}, and {{m|en|recommend}}), from {{m|la|manus}} + {{m|la|-dō}}.\n\nCompare typologically {{m+|ru|поручи́ть}}, {{m|ru|поруче́ние}}, {{m|ru|руководи́ть}}, {{m|ru|руководи́тель}} related to {{m|ru|рука́}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/command",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "demand",
    "surface": "demand",
    "ipa": {
      "uk": "/dɪˈmɑːnd/",
      "us": "/dɪˈmænd/"
    },
    "pos": "v",
    "rootIds": [
      "mand"
    ],
    "cefr": "B1",
    "frequencyRank": 1200,
    "difficulty": 1,
    "gloss": "强烈要求，坚决索取",
    "decomposition": [
      {
        "form": "de",
        "lemma": "dē-（自上而下·从…那里）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "自上而下"
      },
      {
        "form": "mand",
        "lemma": "mando / mandātus",
        "type": "root",
        "lang": "latin",
        "coreImage": "托付·下令"
      },
      {
        "form": "e",
        "lemma": "-āre（dēmandāre 动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做·索取"
      }
    ],
    "morphemeGloss": "de-(dē- 自上而下、从…那里) + mand-(交到手里、递出要求) + -e(-āre 动词尾)：自上而下把要求递到对方面前 → 强烈要求，坚决索取",
    "mnemonic": "客户把合同拍在桌上，指着交货日期说 \"We demand delivery by Friday\"——de(压过去) mand(递到你手里)，不是商量，是把要求整只手压过去",
    "examples": [
      {
        "en": "Residents demand that the council publish the water-quality tests each quarter.",
        "zh": "居民们强烈要求市议会每季度公布水质检测结果。"
      }
    ],
    "collocations": [
      "demand an apology",
      "supply and demand",
      "in high demand"
    ],
    "synonyms": [
      "require",
      "insist on",
      "call for"
    ],
    "cognates": [
      "command",
      "mandate",
      "mandatory",
      "countermand"
    ],
    "irregularities": [
      "root-teaching-required：demand 是 mando「托付·下令」根 B1 动词入口——de(自上而下) + mand(交到手里) 把\"强烈要求\"还原成\"把要求压到对方面前\"，学生由此抓住 mand 的交手画面，与 command(把事交给你) 一收一索、方向相反，同根对照记。",
      "词性注记：demand 台账标 v（强烈要求），英语中同形名词 demand 更高频（supply and demand 供求、in high demand 紧俏）；词源同为 dēmandō「向人索要」，动名两用，教学按动词入口讲，名词义作补充。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'demand'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=desire|:inh|enm:demaunden<id:demand>|tree=1}}\nFrom late {{inh|en|enm|demaunden}}, from {{der|en|fro|demander}}, from {{der|en|la|demando|dēmandō, dēmandāre}}. Displaced native {{noncog|ang|ġiwian||to demand}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/demand",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "mandate",
    "surface": "mandate",
    "ipa": {
      "uk": "/ˈmændeɪ̯t/",
      "us": "/ˈmeə̯ndeɪ̯t/"
    },
    "pos": "n",
    "rootIds": [
      "mand"
    ],
    "cefr": "C1",
    "frequencyRank": 6000,
    "difficulty": 2,
    "gloss": "授权，委托；正式命令",
    "decomposition": [
      {
        "form": "mand",
        "lemma": "mando / mandātus",
        "type": "root",
        "lang": "latin",
        "coreImage": "托付·下令"
      },
      {
        "form": "ate",
        "lemma": "-ātum（完成分词名词化，法令·授权文件）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "交办的那纸文书"
      }
    ],
    "morphemeGloss": "mand-(交到手里、托付) + -ate(-ātum 完成分词名词化，指被交办的那纸文书)：被交到手上的那份授权 → 授权、委托；正式命令；引申为国际托管地",
    "mnemonic": "新市长上任第一天接过议会盖章的那纸文书，上面写着任期四年的授权——mand(交手) ate(那纸文件)，他手里握着的这份 mandate 决定了他能做什么",
    "examples": [
      {
        "en": "The committee exceeded the mandate voters had given it by pushing through unrelated reforms.",
        "zh": "该委员会强行通过了几项无关改革，超出了选民授予它的授权范围。"
      }
    ],
    "collocations": [
      "a presidential mandate",
      "a UN mandate",
      "carry out a mandate"
    ],
    "synonyms": [
      "commission",
      "authorization",
      "charge"
    ],
    "cognates": [
      "command",
      "demand",
      "mandatory",
      "countermand"
    ],
    "irregularities": [
      "词源链：mandate 借自拉丁 mandātum「交办之事」，是 mandō 的完成分词名词化；manus「手」+ -dō「放」，字面\"放进手里\"；同根双胞胎 commend(recommend 的词干) 也来自 commendo，与 mandate 只差 com- 前缀。",
      "义项分工：mandate 三义（授权 / 正式命令 / 联合国托管地）共用\"被交到手上的那件事\"；动词用法（The law mandates testing）在美式英语常见，台账标名词，取\"授权、委托；正式命令\"。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mandate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n[[File:League of Nations mandate Middle East and Africa.png|thumb|A map showing Middle Eastern and African mandates.]]\n{{root|en|ine-pro|*(s)meh₂-||*deh₃-}}\n{{etydate|1521}}; {{bor+|en|la|mandātum|t=a charge, order, command, commission, injunction|nocap=1}}, [[substantivize]]d from the {{glossary|neuter}} forms of {{m|la|mandātus}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|mandō|t=to commit to one's charge, order, command, commission, literally to put into one's hands}} (see {{af|en|-ate|id1=substantive|pos1=noun-forming suffix}}), from {{m|la|manus|t=hand}} + {{m|la|-do|-dere|t=to put}}. \n\nSense 3 in Canadian English is likely a {{semantic loan|en|fr|mandat|nocap=1}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈmændeɪ̯t/|[ˈmændeɪ̯t]|a=non-æ-tensing}}\n** {{audio|en|LL-Q1860 (eng)-Vealhurl-mandate1.wav|a=Southern England}}\n\n* {{a|en|æ-tensing}}\n** {{IPA|en|/ˈmeə̯ndeɪ̯t/|[ˈmeə̯ndeɪ̯t]|;|/ˈmɛə̯ndeɪ̯t/|[ˈmɛə̯ndeɪ̯t]|a=US,CA}}\n*** {{audio|en|en-us-mandate.ogg|a=US}}\n** {{IPA|en|/ˈmɛ̝ːndæ̝ɪ̯t/|[ˈmɛ̝ːndæ̝ɪ̯t]|a=AU}}\n* {{hyph|en|man|date}}\n\n====Noun====\n{{en-noun}}\n\n# An [[official]] or [[authoritative]] [[command]]; an [[order]] or [[injunction]]; a [[commission]]; a [[judicial]] [[precept]]; an [[authorization]].\n#: {{syn|en|compulsion|obligation|;|authority|sanction|Thesaurus:permission}}\n#* {{quote-book|en|passage=Enactive. Expositive. / Art. 57. XIII 2. The Registrative, or say Recordative: exercised, by the arrangements and operations, by which, in conformity to corresponding ordinances and '''mandates''', the accounts, given at different periods by the exercise of the statistic function, are kept in contiguity, and in a regular series, for the purpose of reference and comparison.|title=Constitutional code: for the use all nations and all governments ...|volume=1|author=w:Jeremy Bentham|page=251|year=1830}}\n# {{lb|en|politics}} The [[order]] or [[authority]] to do something, as granted to a [[politician]] by the [[electorate]].\n#* {{quote-book|en|year=2002|author=Leroy G. Dorsey|title=The Presidency and Rhetorical Leadership|publisher=Texas A&M University Press|isbn=9781603444439|page=30\n|passage=John Tyler and  James K. Polk both regarded the election results as a '''mandate''' for the annexation  of Texas.}}\n#* {{RQ:Observer|date=2017-03-27| title=The Observer view on triggering article 50| url=https://www.theguardian.com/commentisfree/2017/mar/26/observer-editorial-triggering-of-article-50-jeopardises-60-years-of-unparalleled-peace| passage=Instead, May, more sheep than shepherd, has feebly allowed herself to be driven ever further towards an extreme, inflexible, take-it-or-leave-it stance for which she has neither '''mandate''' nor credible grounds.|archiveurl=https://web.archive.org/web/20261016124343/https://www.theguardian.com/commentisfree/2017/mar/26/observer-editorial-triggering-of-article-50-jeopardises-60-years-of-unparalleled-peace|archivedate=16 October 2026}}\n# {{lb|en|Canada}} A period during which a government is in power.\n#* {{RQ:G&M| date=October 6, 2000| author=John Richards| title=Pierre Elliott Trudeau: 1919-2000| url=http://images.globeandmail.com/series/trudeau/jrichards_oct06.html| passage=Throughout his last '''mandate''', from 1980 to 1984, Mr. Trudeau insisted that we see ourselves solely as Canadians, that we set aside the historic compromises that underlie Canada as a federation.| accessdate=9 October 2019| archiveurl=https://web.archive.org/web/20191009154609/http://images.globeandmail.com/series/trudeau/jrichards_oct06.html| archivedate=9 October 2019}}\n# {{lb|en|historical}} An order by the [[League of Nations]] to a member nation to establish a government responsible for a conquered territory, as the colonies of Germany after World War I.\n## {{lb|en|historical}} Such a territory.\n\n=====Derived terms=====\n{{col|en|antimandate|mandative\n|dual mandate|imperative mandate|mandate fraud}}\n\n=====Related terms=====\n{{col|en\n|command\n|commend\n|demand\n|remand\n|countermand}}\n\n=====Translations=====\n{{trans-top|official command}}\n* Albanian: {{t+|sq|mandat|m}}\n* Arabic: {{t|ar|اِنْتِدَاب|m}}, {{t+|ar|حُكْم|m}}\n* Armenian: {{t+|hy|մանդատ}}, {{t+|hy|հանձնագիր}}\n* Basque: {{t|eu|aginpide}}\n* Belarusian: {{t|be|манда́т|m}}\n* Bulgarian: {{t+|bg|манда́т|m}}, {{t+|bg|за́повед|f}}, {{t+|bg|наре́ждане|n}}\n* Catalan: {{t+|ca|mandat|m}}\n* Chinese:\n*: Mandarin: {{qualifier|authorisation}} {{t+|cmn|授權|tr=shòuquán}}, {{qualifier|power; right; privilege}} {{t+|cmn|權利|tr=quánlì}}, {{qualifier|order; command}} {{t+|cmn|命令|tr=mìnglìng}}\n* Czech: {{t|cs|mandát|m}}\n* Dutch: {{t+|nl|mandaat|n}}\n* Esperanto: {{t+|eo|mandato}}\n* Estonian: {{t|et|mandaat}}\n* Finnish: {{t+|fi|mandaatti}}, {{t+|fi|valtuutus}}, {{t+|fi|valtakirja}}\n* French: {{t+|fr|mandat|m}}\n* Georgian: {{t|ka|მანდატი}}\n* German: {{t+|de|Mandat|n}}\n* Greek: {{t+|el|εντολή|f}}\n* Hebrew: {{t+|he|סַמְכוּת|f|tr=samkhút}}, {{t+|he|מַנְדָּט|m|tr=mandát}}\n* Hindi: {{t|hi|अधिदेश|m}}, {{t|hi|शासनादेश|m}}\n* Hungarian: {{t+|hu|mandátum}}\n* Indonesian: {{t+|id|mandat}}\n* Italian: {{t+|it|mandato|m}}\n* Japanese: {{t+|ja|委任|tr=いにん, inin}}, {{t+|ja|指図|tr=さしず, sashizu}}\n* Korean: {{t+|ko|위임(委任)}}\n* Latin: {{t|la|mandātum|n}}\n* Latvian: {{t|lv|mandāts|m}}\n* Lithuanian: {{t|lt|mandatas|m}}\n* Macedonian: {{t|mk|мандат|m}}\n* Malay: {{t|ms|mandat}}\n* Mongolian: {{t-needed|mn}}\n* Pashto: {{t|ps|انتداب|m|tr=intidā́b}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|دَسْتور}}, {{t|fa-ira|حُکْم}}\n* Polish: {{t+|pl|mandat|m}}\n* Portuguese: {{t+|pt|mandado|m}}\n* Romanian: {{t+|ro|mandat|n}}\n* Russian: {{t+|ru|манда́т|m}}, {{t+|ru|полномо́чие|n}}, {{t+|ru|поруче́ние|n}}, {{t+|ru|распоряже́ние|n}}, {{t+|ru|указа́ние|n}}, {{t+|ru|обяза́тельство|n}}\n* Slovak: {{t|sk|mandát|m}}\n* Spanish: {{t+|es|mandato|m}}, {{t|es|comandamiento|m}}\n* Swedish: {{t+|sv|påbud}}\n* Thai: {{t+|th|อาณัติ}}, {{t+|th|คำสั่ง}}\n* Turkish: {{t+|tr|manda}}\n* Ukrainian: {{t|uk|манда́т|m}}\n* Vietnamese: {{t+|vi|chỉ thị}}, {{t+|vi|lệnh}}\n{{trans-bottom}}\n\n{{trans-top|the authority to do something or to act}}\n* Armenian: {{t+|hy|մանդատ}}\n* Belarusian: {{t|be|манда́т|m}}\n* Bulgarian: {{t+|bg|манда́т|m}}\n* Dutch: {{t+|nl|mandaat|n}}\n* Esperanto: {{t+|eo|mandato}}\n* German: {{t+|de|Ermächtigung|f}}, {{t+|de|Legitimation|f}}\n* Hebrew: {{t+|he|מַנְדָּט|m|tr=mandát}}\n* Hindi: {{t+|hi|अधिकार|m}}, {{t|hi|जनादेश|m}}\n* Indonesian: {{t+|id|mandat}}\n* Japanese: {{t+|ja|権限|tr=けんげん, kengen}}\n* Korean: {{t+|ko|권한(權限)}}\n* Māori: {{t|mi|mana whakahaere}}, {{t|mi|mana kōkiri}}\n* Russian: {{t+|ru|манда́т|m}}\n* Spanish: {{t+|es|mando|m}}, {{t|es|comandamiento|m}}\n* Ukrainian: {{t|uk|манда́т|m}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/mandate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "mandatory",
    "surface": "mandatory",
    "ipa": {
      "uk": "/ˈmæn.də.t(ə)ɹi/",
      "us": "/ˈmæn.dəˌtɔɹ.i/"
    },
    "pos": "adj",
    "rootIds": [
      "mand"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 2,
    "gloss": "强制性的，义务的",
    "decomposition": [
      {
        "form": "mand",
        "lemma": "mando / mandātus",
        "type": "root",
        "lang": "latin",
        "coreImage": "托付·下令"
      },
      {
        "form": "at",
        "lemma": "-ātum（授权·命令的分词词干）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "那道命令"
      },
      {
        "form": "ory",
        "lemma": "-ōrius（与…相关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与命令相关"
      }
    ],
    "morphemeGloss": "mand-(托付、下令) + -at(-ātum 授权·命令) + -ory(-ōrius 与…相关的)：与那道命令相关的 → 强制性的，必须照办的",
    "mnemonic": "新规贴在实验室门口：进去 mandatory 戴护目镜——mand(命令) at ory(相关的)，这道命令没有商量余地，不照办就被请出门",
    "examples": [
      {
        "en": "Safety training is mandatory for anyone who sets foot on the plant floor.",
        "zh": "凡是踏上车间地面的人，都必须参加安全培训。"
      }
    ],
    "collocations": [
      "mandatory retirement",
      "mandatory reporting",
      "make it mandatory"
    ],
    "synonyms": [
      "compulsory",
      "required",
      "obligatory"
    ],
    "cognates": [
      "command",
      "demand",
      "mandate",
      "countermand"
    ],
    "irregularities": [
      "root-teaching-required：mandatory 是 mando「托付·下令」根 B2 形容词入口——mand(命令) + -at(-ātum) + -ory(-ōrius 相关的) 把\"强制性的\"还原成\"与那道命令相关的\"，学生由此抓住 -ory 的\"与…相关\"，与 command / mandate 连成\"下令 → 授权 → 必须照办\"一条链。",
      "构词注记：mandatory = mandat(e) + -ory，中间 -at- 承接拉丁 mandātum 的分词词干；与 mandate 只差词尾，一为名词（那纸命令）、一为形容词（必须照办），拼写相邻而词性不同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mandatory'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*deh₃-}}\nFrom {{der|en|la-lat|mandatorius||of or belonging to a mandator}}, from {{m|la|mandātor||one who commands}}, equivalent to {{suf|en|mandate|ory}}; see {{m|en|mandate}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/mandatory",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "countermand",
    "surface": "countermand",
    "ipa": {
      "uk": "/ˌkaʊntəˈmɑːnd/",
      "us": "/ˈkaʊntɚˌmænd/"
    },
    "pos": "v",
    "rootIds": [
      "mand"
    ],
    "cefr": "C2",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "撤销（命令），取消",
    "decomposition": [
      {
        "form": "counter",
        "lemma": "contra-（相反·对抗）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "反向·对着"
      },
      {
        "form": "mand",
        "lemma": "mando / mandātus",
        "type": "root",
        "lang": "latin",
        "coreImage": "托付·下令"
      },
      {
        "form": "e",
        "lemma": "-āre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做·下令"
      }
    ],
    "morphemeGloss": "counter-(contra- 相反、对抗) + mand-(下令) + -e(-āre 动词尾)：发出一道与原命令相反的命令 → 撤销命令，收回成命",
    "mnemonic": "将军已经下令进攻，参谋冲进指挥部喊\"暂停！\"——counter(对着) mand(下令)，用一道新命令把旧命令顶回去，这个动作就是 countermand",
    "examples": [
      {
        "en": "Headquarters countermanded the withdrawal order once the ridge was secured.",
        "zh": "山脊巩固之后，指挥部撤销了撤退命令。"
      }
    ],
    "collocations": [
      "countermand an order",
      "countermand the instructions",
      "a countermanded directive"
    ],
    "synonyms": [
      "revoke",
      "recall",
      "rescind"
    ],
    "cognates": [
      "command",
      "demand",
      "mandate",
      "mandatory"
    ],
    "irregularities": [
      "构词注记：countermand = counter-(contra 相反) + mand(下令)，字面\"对下令\"；counter- 在此是\"反向对抗\"义，与 counter at the shop（柜台）不同源（柜台义来自 contra「对着」的\"面对面\"），勿按 surface 拆成柜台 + 命令。",
      "用法注记：countermand 只用于撤销命令、指示、订货等正式指令（countermand an order / a cheque），不用于撤销许可（revoke a licence）或收回言论（retract a statement）；词条较书面，故 C2。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'countermand'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fro|contremander}}, from {{der|en|la-med|contramandō}}, from {{m|la|contra}} + {{m|la|mandō||to order; to command}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/countermand",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anatomy",
    "surface": "anatomy",
    "ipa": {
      "uk": "/əˈnætəmi/",
      "us": "/əˈnætəmi/"
    },
    "pos": "n",
    "rootIds": [
      "tem"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "解剖学；解剖结构",
    "decomposition": [
      {
        "form": "ana",
        "lemma": "ἀνά（向上·向上分开）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "向上·揭开"
      },
      {
        "form": "tom",
        "lemma": "τέμνω / τομός / τόμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切割·切分"
      },
      {
        "form": "y",
        "lemma": "-ία（-ia 抽象名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "学问·过程"
      }
    ],
    "morphemeGloss": "ana-(ἀνά 向上、向上分开) + tom-(切，τέμνω 的词干 τομ-) + -y(-ία 抽象名词尾)：向上切开、把结构一层层摊开来看 → 解剖学；解剖结构",
    "mnemonic": "医学生第一次走进解剖教室，老师说\"先 ana(向上) 切开表层，再 tom(切)\"——把身体一层层切开摊平这门手艺，就是 anatomy",
    "examples": [
      {
        "en": "The comparative anatomy of bats helped the researcher trace how flight reshaped the forelimb.",
        "zh": "对蝙蝠的比较解剖帮助研究者追索飞行如何重塑了前肢。"
      }
    ],
    "collocations": [
      "human anatomy",
      "a degree in anatomy",
      "the anatomy of the insect"
    ],
    "synonyms": [
      "dissection",
      "body structure"
    ],
    "cognates": [
      "atom",
      "diatom",
      "epitome",
      "dichotomy"
    ],
    "irregularities": [
      "root-teaching-required：anatomy 是 τέμνω「切割」根 B2 名词入口——ana(向上分开) + tom(切) + -y 把\"解剖\"还原成\"向上切开、摊平细看\"，学生由此抓住 tom = 切这一动作，再进 atom(切不开的) / dichotomy(切成两半) 就有共同抓手。",
      "词源链：anatomy 来自希腊 ἀνατομή「切开」，ἀνα-「向上」+ τέμνω「切」；英语由\"解剖这门技艺\"转指\"解剖学\"，再引申为任何\"切开来看内部结构\"的分析（the anatomy of the scandal 丑闻的解剖），本台账取\"解剖学；解剖结构\"。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anatomy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:anatomie|tree=1}}\nFrom {{inh|en|enm|anatomie}}, from {{der|en|fro|anatomie}}, from {{der|en|la|anatomia}}, from {{der|en|grc|ἀνατομή||dissection|lit=cutting up}}, from {{m|grc|ἀνα-||up}} + {{m|grc|τέμνω||to cut, incise}}. {{surf|+con|en|ana|tomy}}. {{doublet|en|ottomy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anatomy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "atom",
    "surface": "atom",
    "ipa": {
      "uk": "/ˈætəm/",
      "us": "/ˈætəm/"
    },
    "pos": "n",
    "rootIds": [
      "tem"
    ],
    "cefr": "A2",
    "frequencyRank": 1800,
    "difficulty": 1,
    "gloss": "原子",
    "decomposition": [
      {
        "form": "a",
        "lemma": "ἀ-（否定前缀，不·无）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "否定·不可"
      },
      {
        "form": "tom",
        "lemma": "τέμνω / τομός / τόμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切割·切分"
      },
      {
        "form": "e",
        "lemma": "-ος（-os 名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "那一份颗粒"
      }
    ],
    "morphemeGloss": "a-(ἀ- 否定，不) + tom-(切分) + -e(-os 名词尾)：不能再被切开的那一份 → 原子（历史上被认为是物质的最小单位）",
    "mnemonic": "物理老师把粉笔掰成两半又掰一次：\"还能再切吗？\"——古希腊人猜有一份 a(不可) tom(切) 的终极颗粒，他们叫它 atom",
    "examples": [
      {
        "en": "A single carbon atom bonds with four hydrogen atoms to form methane.",
        "zh": "一个碳原子与四个氢原子成键，构成甲烷。"
      }
    ],
    "collocations": [
      "an atom of carbon",
      "split the atom",
      "not one atom of truth"
    ],
    "synonyms": [
      "elementary particle",
      "unit of matter"
    ],
    "cognates": [
      "anatomy",
      "diatom",
      "epitome",
      "dichotomy"
    ],
    "irregularities": [
      "root-teaching-required：atom 是 τέμνω「切割」根 A2 名词入口——a-(不可) + tom(切) 把\"原子\"还原成\"切不开的那一份\"，学生由此抓住\"原子之名即不可分割\"，再进 anatomy(切开来看) / dichotomy(切成两半) 正反相对，一可切一不可切。",
      "词源链：atom 来自希腊 ἄτομος「不可切分的」，ἀ-(否定) + τέμνω(切) 的 o 级词干 τομ-；现代物理已能分割原子，但名称沿用古义，\"切不开\"是理解该词的唯一抓手。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'atom'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:attome}}\nFrom {{inh|en|enm|attome}}, from {{der|en|frm|athome}}, from {{der|en|la|atomus||[[smallest]] [[particle]]}}, from {{der|en|grc|ἄτομος||[[indivisible]]}}, from {{affix|grc|ἀ-|t1=not|τέμνω|-ος|t2=to cut|pos2=o-grade in ''τομ-''|nocat=1}}. Atoms are so named because they were historically thought up as to be the smallest unit of matter, and thus indivisible. {{dbt|en|atomus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/atom",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diatom",
    "surface": "diatom",
    "ipa": {
      "uk": "/ˈdaɪ.ə.təm/",
      "us": "/ˈdaɪ.əˌtɔm/"
    },
    "pos": "n",
    "rootIds": [
      "tem"
    ],
    "cefr": "C1",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "硅藻（一类单细胞藻类）",
    "decomposition": [
      {
        "form": "di",
        "lemma": "δίς / δι-（二·两）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "二·成两半"
      },
      {
        "form": "tom",
        "lemma": "τέμνω / τομός / τόμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切割·切分"
      },
      {
        "form": "e",
        "lemma": "-ος（-os 名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "那一份颗粒"
      }
    ],
    "morphemeGloss": "di-(δίς 二、两) + tom-(切分) + -e(-ος 名词尾)：分成两半的 → 硅藻（细胞壁沿纵轴一分为二地繁殖，故得名）",
    "mnemonic": "显微镜下一粒硅藻从中间裂成两个小盒，像被 di(两) 切 tom(开) 的精致玻璃匣——它一生都在做这个二分动作，名字就叫 diatom",
    "examples": [
      {
        "en": "Diatom counts from the sediment core helped the team reconstruct past water temperatures.",
        "zh": "岩芯中的硅藻计数帮助团队重建了过去的水温。"
      }
    ],
    "collocations": [
      "a diatom bloom",
      "diatomaceous earth",
      "marine diatoms"
    ],
    "synonyms": [
      "siliceous microalga"
    ],
    "cognates": [
      "anatomy",
      "atom",
      "epitome",
      "dichotomy"
    ],
    "irregularities": [
      "术语边界：diatom（硅藻，显微镜下的单细胞藻类，硅质外壳精美）与 dichotomy（二分法，抽象概念）共用 di- + tom-，一个指活物、一个指思维上的切分；教学按\"实物 vs 概念\"分开，勿混为一类。",
      "构词注记：diatom 来自属名 Diatoma，希腊 διάτομος「切成两半的」，διά（穿过、分）+ τομός（切）；硅藻因纵裂繁殖得名，\"di(两) + tom(切)\"即其生物学特征。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diatom'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{etymid|en|from bisecting-referent origins}}\nFrom (deprecated) genus name {{taxfmt|Diatoma|genus}}, from {{der|en|grc|διάτομος||cut through, cut in half}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈdaɪ.ə.təm/|a=RP}}\n* {{IPA|en|/ˈdaɪ.əˌtɔm/|a=GA}}\n** {{audio|en|en-us-diatom.ogg|a=US}}\n\n====Noun====\n{{en-noun}}\n\n# {{senseid|en|Q162678}} Any of a group of minute unicellular [[alga]]e having a [[siliceous]] covering of great delicacy, now categorized as class {{taxlink|Diatomophyceae|class}} or division {{taxfmt|Bacillariophyta|subphylum}}.\n#* {{quote-book|en|author=George K. Reid|editors={{w|Herbert Zim|Herbert S. Zim}}; George S. Fichter|title={{w|Golden Guide|Pond Life}}|location=New York|publisher={{w|Western Publishing|Golden Press}}|year=1967|lccn=67016477|oclc=712369|page=31|pageurl=https://archive.org/details/pondlifeguidetoc00reid/page/31|text='''Diatoms''' are enclosed in two shells that fit together like a pillbox.}}\n#* {{quote-book|en|year=2012|author=w:Caspar Henderson|title=The Book of Barely Imagined Beings|year_published=2013| publisher=Granta Books| page=287\n|passage='''Diatoms''' are characterized by a cell wall called a fistula made of silica, which usually has two overlapping sections.}}\n#* {{quote-journal|en|date=2013-07-20|volume=408|issue=8845|magazine=w:The Economist\n|url=http://www.economist.com/news/science-and-technology/21581981-what-pollution-some-opportunity-others-welcome-plastisphere|title=Welcome to the plastisphere\n|passage=These included unicellular algae called '''diatoms''' and dinoflagellates, and photosynthetic bacteria known as cyanobacteria.|archiveurl=https://web.archive.org/web/20130823104847/http://www.economist.com/news/science-and-technology/21581981-what-pollution-some-opportunity-others-welcome-plastisphere}}\n\n=====Derived terms=====\n{{col|en|diatomaceous\n|diatomic\n|diatomine\n|diatomist\n|diatomite\n|diatomivorous\n|diatomophile\n}}\n\n=====Translations=====\n{{trans-top|grouping of minute algae}}\n* Catalan: {{t|ca|diatomea}}\n* Chinese:\n*: Mandarin: {{t+|cmn|硅藻}} {{q|Mainland China}}, {{t+|cmn|矽藻|tr=xīzǎo}} {{q|Taiwan}}\n* Czech: {{t|cs|rozsivka|f}}\n* Dutch: {{t+|nl|kiezelwier}}, {{t+|nl|diatomee}}\n* Finnish: {{t+|fi|piilevä}}\n* French: {{t+|fr|diatomée|f}}\n* Galician: {{t|gl|diatomea|f}}\n* German: {{t+|de|Kieselalge|f}}\n* Greek: {{t+|el|διάτομα|n-p}}\n* Italian: {{t+|it|diatomea|f}}\n* Japanese: {{t+|ja|珪藻|tr=けいそう, keisō}}\n* Korean: {{t|ko|규조(硅藻)}}\n* Occitan: {{t|oc|diatomea|f}}\n* Polish: {{t+|pl|okrzemka|f}}\n* Portuguese: {{t|pt|diatomácea|f}}\n* Scottish Gaelic: {{t|gd|dà-dhadam|m}}\n* Spanish: {{t|es|diatomea|f}}\n* Swedish: {{t+|sv|kiselalg|c}}\n* Turkish: {{t|tr|diyatom}}\n{{trans-bottom}}\n\n=====See also=====\n{{col|en\n|infusorium\n}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/diatom",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "epitome",
    "surface": "epitome",
    "ipa": {
      "uk": "/əˈpɪt.ə.mi/",
      "us": "/ɪˈpɪt.ə.mi/"
    },
    "pos": "n",
    "rootIds": [
      "tem"
    ],
    "cefr": "C1",
    "frequencyRank": 35000,
    "difficulty": 3,
    "gloss": "缩影，典型；摘要",
    "decomposition": [
      {
        "form": "epi",
        "lemma": "ἐπι-（在…之上·及于表面）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "表面·及于"
      },
      {
        "form": "tom",
        "lemma": "τέμνω / τομός / τόμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切割·切分"
      },
      {
        "form": "e",
        "lemma": "-ή（-ē 名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "切出的那一份"
      }
    ],
    "morphemeGloss": "epi-(ἐπι 在…之上、及于表面) + tom-(切) + -e(-ē 名词尾)：在表面切上一刀、切短 → 摘要；引申为\"把整体切短后的代表\" → 缩影、典型",
    "mnemonic": "读书笔记只留一页，却把三百页的论点 tom(切) 成 epi(表面一层) 薄片——这页薄片是全书的 epitome，也是\"缩影\"一词的本义",
    "examples": [
      {
        "en": "The tiny harbour village proved an epitome of the region’s vanished fishing trade.",
        "zh": "这座小小的渔港村庄，成了该地区消逝的渔业的缩影。"
      }
    ],
    "collocations": [
      "an epitome of grace",
      "the epitome of good taste",
      "an epitome of the era"
    ],
    "synonyms": [
      "essence",
      "personification",
      "summary"
    ],
    "cognates": [
      "anatomy",
      "atom",
      "diatom",
      "dichotomy"
    ],
    "irregularities": [
      "词源链：epitome 来自希腊 ἐπιτομή「切短、摘要」，ἐπιτέμνω = ἐπι-(在…上) + τέμνω(切)，本义\"在表面切开、切去冗长\"；英语先取\"摘要\"义，后转\"某品质的集中代表（缩影）\"，两义同源。",
      "语音注记：epitome 四音节 /ɪˈpɪtəmi/，重音在第二音节，拼写与发音严重脱节（-tome 不读 /toʊm/），是常见误读词；教学时按音节拆读，避免按拼写猜音。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'epitome'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*temh₁-}}\nFrom {{bor|en|frm|-}}, from {{der|en|la|epitomē}}, from {{der|en|grc|ἐπιτομή||an abridgment, also a surface-incision}}, from {{m|grc|ἐπιτέμνω||to cut upon the surface, cut short, abridge}}, from {{prefix|grc|ἐπι-|t1=up|τέμνω|t2=to cut|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/epitome",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dichotomy",
    "surface": "dichotomy",
    "ipa": {
      "uk": "/daɪˈkɒtəmi/",
      "us": "/daɪˈkɑtəmi/"
    },
    "pos": "n",
    "rootIds": [
      "tem"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "二分法；对立的两分；分叉",
    "decomposition": [
      {
        "form": "dicho",
        "lemma": "δίχα（两半·分开）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "两半·对分"
      },
      {
        "form": "tom",
        "lemma": "τέμνω / τομός / τόμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "切割·切分"
      },
      {
        "form": "y",
        "lemma": "-ία（-ia 名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "那一刀的结果"
      }
    ],
    "morphemeGloss": "dicho-(δίχα 两半、分开) + tom-(切) + -y(-ία 名词尾)：切成对等的两半 → 二分法；对立的两分；分叉",
    "mnemonic": "老师在黑板中央画一条竖线，左边\"本性\"右边\"教养\"——dicho(两半) tom(切) 一刀下去世界只剩两栏，这种切法就是 dichotomy",
    "examples": [
      {
        "en": "The essay rejects the neat dichotomy between tradition and innovation.",
        "zh": "这篇文章否定了传统与创新之间那种整齐的二分法。"
      }
    ],
    "collocations": [
      "a false dichotomy",
      "a sharp dichotomy",
      "the nature-nurture dichotomy"
    ],
    "synonyms": [
      "division into two",
      "bisection",
      "binary split"
    ],
    "cognates": [
      "anatomy",
      "atom",
      "diatom",
      "epitome"
    ],
    "irregularities": [
      "术语边界：dichotomy 强调\"切成对等（或对立）的两半\"，常含\"人为把复杂事物硬分两类\"的批评色彩（a false dichotomy 虚假二分）；与普通的 two categories 不同，教学按\"一刀两断的对立框架\"讲，例句按批评义写。",
      "词源链：dichotomy 来自希腊 διχοτομία，δίχα(两半) + τέμνω(切) + -ία(名词尾)；生物学中 dichotomy 也指\"二叉分枝\"，与逻辑、日常的\"二分\"同源，一为形态、一为思维。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dichotomy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|διχοτομία||dichotomy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dichotomy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-syllable",
    "type": "meaning-mcq",
    "wordIds": [
      "syllable"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "syllable",
    "options": [
      "音节",
      "音节的；按音节构成的",
      "音节文字表；音节符号集",
      "三音节的"
    ],
    "optionWordIds": [
      "syllable",
      "syllabic",
      "syllabary",
      "trisyllabic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-syllable",
    "type": "spell",
    "wordIds": [
      "syllable"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "音节",
    "rootHint": "lab = 抓取·握住",
    "accepted": [
      "syllable"
    ]
  },
  {
    "id": "cloze-lab-syllable",
    "type": "cloze",
    "wordIds": [
      "syllable"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The coach had the class clap once for every ______ in the line of verse.",
    "requiredPos": "n",
    "correctWordId": "syllable",
    "options": [
      "octosyllabic",
      "syllable",
      "syllabic",
      "trisyllabic"
    ]
  },
  {
    "id": "mcq-syllabic",
    "type": "meaning-mcq",
    "wordIds": [
      "syllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "syllabic",
    "options": [
      "音节文字表；音节符号集",
      "音节的；按音节构成的",
      "音节",
      "八音节的"
    ],
    "optionWordIds": [
      "syllabary",
      "syllabic",
      "syllable",
      "octosyllabic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-syllabic",
    "type": "spell",
    "wordIds": [
      "syllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "音节的；按音节构成的",
    "rootHint": "lab = 抓取·握住",
    "accepted": [
      "syllabic"
    ]
  },
  {
    "id": "cloze-lab-syllabic",
    "type": "cloze",
    "wordIds": [
      "syllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The scholar preferred a script in which each carved character stands for a whole spoken unit, a ______ notation.",
    "requiredPos": "adj",
    "correctWordId": "syllabic",
    "options": [
      "controversy",
      "syllabic",
      "syllable",
      "syllabary"
    ]
  },
  {
    "id": "mcq-trisyllabic",
    "type": "meaning-mcq",
    "wordIds": [
      "trisyllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "trisyllabic",
    "options": [
      "音节文字表；音节符号集",
      "音节",
      "八音节的",
      "三音节的"
    ],
    "optionWordIds": [
      "syllabary",
      "syllable",
      "octosyllabic",
      "trisyllabic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-trisyllabic",
    "type": "spell",
    "wordIds": [
      "trisyllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "三音节的",
    "rootHint": "lab = 抓取·握住",
    "accepted": [
      "trisyllabic"
    ]
  },
  {
    "id": "cloze-lab-trisyllabic",
    "type": "cloze",
    "wordIds": [
      "trisyllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The teacher paused on the ______ surname at the top of the class list and had everyone echo it twice.",
    "requiredPos": "adj",
    "correctWordId": "trisyllabic",
    "options": [
      "trisyllabic",
      "verbosity",
      "syllable",
      "syllabary"
    ]
  },
  {
    "id": "mcq-octosyllabic",
    "type": "meaning-mcq",
    "wordIds": [
      "octosyllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "octosyllabic",
    "options": [
      "八音节的",
      "音节文字表；音节符号集",
      "三音节的",
      "音节"
    ],
    "optionWordIds": [
      "octosyllabic",
      "syllabary",
      "trisyllabic",
      "syllable"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-octosyllabic",
    "type": "spell",
    "wordIds": [
      "octosyllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "八音节的",
    "rootHint": "lab = 抓取·握住",
    "accepted": [
      "octosyllabic"
    ]
  },
  {
    "id": "cloze-lab-octosyllabic",
    "type": "cloze",
    "wordIds": [
      "octosyllabic"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For the metre exercise she asked the class to draft a single ______ line describing the harbour at dawn.",
    "requiredPos": "adj",
    "correctWordId": "octosyllabic",
    "options": [
      "syllable",
      "syllabary",
      "octosyllabic",
      "verity"
    ]
  },
  {
    "id": "mcq-syllabary",
    "type": "meaning-mcq",
    "wordIds": [
      "syllabary"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "syllabary",
    "options": [
      "音节文字表；音节符号集",
      "音节的；按音节构成的",
      "音节",
      "八音节的"
    ],
    "optionWordIds": [
      "syllabary",
      "syllabic",
      "syllable",
      "octosyllabic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-syllabary",
    "type": "spell",
    "wordIds": [
      "syllabary"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "音节文字表；音节符号集",
    "rootHint": "lab = 抓取·握住",
    "accepted": [
      "syllabary"
    ]
  },
  {
    "id": "cloze-lab-syllabary",
    "type": "cloze",
    "wordIds": [
      "syllabary"
    ],
    "rootIds": [
      "lab"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The linguist laid the missionary’s notebook beside a printed ______ of forty-seven signs for comparison.",
    "requiredPos": "n",
    "correctWordId": "syllabary",
    "options": [
      "trisyllabic",
      "octosyllabic",
      "syllabic",
      "syllabary"
    ]
  },
  {
    "id": "mm-lab",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "lab"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lab",
    "options": [
      "人类·众人",
      "石柱·支柱",
      "黑暗·幽暗",
      "抓取·握住"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-labile",
    "type": "meaning-mcq",
    "wordIds": [
      "labile"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "labile",
    "options": [
      "失误，差错；（时间）流逝",
      "复发，恶化；故态复萌",
      "（时间）流逝，消逝",
      "易变的，不稳定的；易滑脱的"
    ],
    "optionWordIds": [
      "lapse",
      "relapse",
      "elapse",
      "labile"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-labile",
    "type": "spell",
    "wordIds": [
      "labile"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "易变的，不稳定的；易滑脱的",
    "rootHint": "lab-slip = 滑落·失足",
    "accepted": [
      "labile"
    ]
  },
  {
    "id": "cloze-lab-slip-labile",
    "type": "cloze",
    "wordIds": [
      "labile"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The nurse noted that the patient’s pulse was ______ , swinging between sixty and a hundred within minutes.",
    "requiredPos": "adj",
    "correctWordId": "labile",
    "options": [
      "relapse",
      "elapse",
      "labile",
      "collapse"
    ]
  },
  {
    "id": "mcq-collapse",
    "type": "meaning-mcq",
    "wordIds": [
      "collapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "collapse",
    "options": [
      "（时间）流逝，消逝",
      "倒塌，垮塌；崩溃",
      "复发，恶化；故态复萌",
      "失误，差错；（时间）流逝"
    ],
    "optionWordIds": [
      "elapse",
      "collapse",
      "relapse",
      "lapse"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-collapse",
    "type": "spell",
    "wordIds": [
      "collapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "倒塌，垮塌；崩溃",
    "rootHint": "lab-slip = 滑落·失足",
    "accepted": [
      "collapse"
    ]
  },
  {
    "id": "cloze-lab-slip-collapse",
    "type": "cloze",
    "wordIds": [
      "collapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the river undercut the bank, the whole stretch of towpath seemed to ______ overnight.",
    "requiredPos": "v",
    "correctWordId": "collapse",
    "options": [
      "lapse",
      "relapse",
      "labile",
      "collapse"
    ]
  },
  {
    "id": "mcq-lapse",
    "type": "meaning-mcq",
    "wordIds": [
      "lapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lapse",
    "options": [
      "易变的，不稳定的；易滑脱的",
      "（时间）流逝，消逝",
      "倒塌，垮塌；崩溃",
      "失误，差错；（时间）流逝"
    ],
    "optionWordIds": [
      "labile",
      "elapse",
      "collapse",
      "lapse"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-lapse",
    "type": "spell",
    "wordIds": [
      "lapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "失误，差错；（时间）流逝",
    "rootHint": "lab-slip = 滑落·失足",
    "accepted": [
      "lapse"
    ]
  },
  {
    "id": "cloze-lab-slip-lapse",
    "type": "cloze",
    "wordIds": [
      "lapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "One careless ______ in the ledger explained why the monthly totals never matched the receipts.",
    "requiredPos": "n",
    "correctWordId": "lapse",
    "options": [
      "labile",
      "collapse",
      "elapse",
      "lapse"
    ]
  },
  {
    "id": "mcq-elapse",
    "type": "meaning-mcq",
    "wordIds": [
      "elapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "elapse",
    "options": [
      "（时间）流逝，消逝",
      "复发，恶化；故态复萌",
      "失误，差错；（时间）流逝",
      "倒塌，垮塌；崩溃"
    ],
    "optionWordIds": [
      "elapse",
      "relapse",
      "lapse",
      "collapse"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-elapse",
    "type": "spell",
    "wordIds": [
      "elapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（时间）流逝，消逝",
    "rootHint": "lab-slip = 滑落·失足",
    "accepted": [
      "elapse"
    ]
  },
  {
    "id": "cloze-lab-slip-elapse",
    "type": "cloze",
    "wordIds": [
      "elapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Only twenty minutes had ______ when the kettle boiled and the guest still had not appeared.",
    "requiredPos": "v",
    "correctWordId": "elapse",
    "options": [
      "elapse",
      "labile",
      "relapse",
      "lapse"
    ]
  },
  {
    "id": "mcq-relapse",
    "type": "meaning-mcq",
    "wordIds": [
      "relapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "relapse",
    "options": [
      "易变的，不稳定的；易滑脱的",
      "（时间）流逝，消逝",
      "复发，恶化；故态复萌",
      "倒塌，垮塌；崩溃"
    ],
    "optionWordIds": [
      "labile",
      "elapse",
      "relapse",
      "collapse"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-relapse",
    "type": "spell",
    "wordIds": [
      "relapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "复发，恶化；故态复萌",
    "rootHint": "lab-slip = 滑落·失足",
    "accepted": [
      "relapse"
    ]
  },
  {
    "id": "cloze-lab-slip-relapse",
    "type": "cloze",
    "wordIds": [
      "relapse"
    ],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The doctors feared a ______ once the antibiotics were stopped far too early.",
    "requiredPos": "n",
    "correctWordId": "relapse",
    "options": [
      "labile",
      "relapse",
      "elapse",
      "collapse"
    ]
  },
  {
    "id": "mm-lab-slip",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "lab-slip"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lab-slip' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lab-slip",
    "options": [
      "声响·鸣响",
      "相似·相像",
      "滑落·失足",
      "握有·安居"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-type",
    "type": "meaning-mcq",
    "wordIds": [
      "type"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "type",
    "options": [
      "排印，字体排印；活版印刷",
      "类型学，分类体系",
      "类型，种类；字体",
      "原型，雏形"
    ],
    "optionWordIds": [
      "typography",
      "typology",
      "type",
      "prototype"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-type",
    "type": "spell",
    "wordIds": [
      "type"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "类型，种类；字体",
    "rootHint": "typ = 印记·模型",
    "accepted": [
      "type"
    ]
  },
  {
    "id": "cloze-typ-type",
    "type": "cloze",
    "wordIds": [
      "type"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The shop stocked only one ______ of handmade soap, scented with rosemary and wrapped in brown paper.",
    "requiredPos": "n",
    "correctWordId": "type",
    "options": [
      "prescient",
      "type",
      "expansive",
      "volplane"
    ]
  },
  {
    "id": "mcq-prototype",
    "type": "meaning-mcq",
    "wordIds": [
      "prototype"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prototype",
    "options": [
      "表现型，表型（性状的实际表现）",
      "原型，雏形",
      "类型，种类；字体",
      "类型学，分类体系"
    ],
    "optionWordIds": [
      "phenotype",
      "prototype",
      "type",
      "typology"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-prototype",
    "type": "spell",
    "wordIds": [
      "prototype"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "原型，雏形",
    "rootHint": "typ = 印记·模型",
    "accepted": [
      "prototype"
    ]
  },
  {
    "id": "cloze-typ-prototype",
    "type": "cloze",
    "wordIds": [
      "prototype"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The engineers rolled the ______ into the wind tunnel to see whether the new wing would hold.",
    "requiredPos": "n",
    "correctWordId": "prototype",
    "options": [
      "prototype",
      "nutritious",
      "maneuver",
      "gyrate"
    ]
  },
  {
    "id": "mcq-phenotype",
    "type": "meaning-mcq",
    "wordIds": [
      "phenotype"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phenotype",
    "options": [
      "排印，字体排印；活版印刷",
      "类型，种类；字体",
      "原型，雏形",
      "表现型，表型（性状的实际表现）"
    ],
    "optionWordIds": [
      "typography",
      "type",
      "prototype",
      "phenotype"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-phenotype",
    "type": "spell",
    "wordIds": [
      "phenotype"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "表现型，表型（性状的实际表现）",
    "rootHint": "typ = 印记·模型",
    "accepted": [
      "phenotype"
    ]
  },
  {
    "id": "cloze-typ-phenotype",
    "type": "cloze",
    "wordIds": [
      "phenotype"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "With every seed germinated, the class recorded the visible ______ of each plant in the trial plot.",
    "requiredPos": "n",
    "correctWordId": "phenotype",
    "options": [
      "salient",
      "resonate",
      "ballistic",
      "phenotype"
    ]
  },
  {
    "id": "mcq-typography",
    "type": "meaning-mcq",
    "wordIds": [
      "typography"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "typography",
    "options": [
      "表现型，表型（性状的实际表现）",
      "类型学，分类体系",
      "类型，种类；字体",
      "排印，字体排印；活版印刷"
    ],
    "optionWordIds": [
      "phenotype",
      "typology",
      "type",
      "typography"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-typography",
    "type": "spell",
    "wordIds": [
      "typography"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "排印，字体排印；活版印刷",
    "rootHint": "typ = 印记·模型",
    "accepted": [
      "typography"
    ]
  },
  {
    "id": "cloze-typ-typography",
    "type": "cloze",
    "wordIds": [
      "typography"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The cover looked dated, so the designer was asked to refresh its ______ without changing a word.",
    "requiredPos": "n",
    "correctWordId": "typography",
    "options": [
      "corporal",
      "typography",
      "exult",
      "evocative"
    ]
  },
  {
    "id": "mcq-typology",
    "type": "meaning-mcq",
    "wordIds": [
      "typology"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "typology",
    "options": [
      "类型学，分类体系",
      "排印，字体排印；活版印刷",
      "原型，雏形",
      "表现型，表型（性状的实际表现）"
    ],
    "optionWordIds": [
      "typology",
      "typography",
      "prototype",
      "phenotype"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-typology",
    "type": "spell",
    "wordIds": [
      "typology"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "类型学，分类体系",
    "rootHint": "typ = 印记·模型",
    "accepted": [
      "typology"
    ]
  },
  {
    "id": "cloze-typ-typology",
    "type": "cloze",
    "wordIds": [
      "typology"
    ],
    "rootIds": [
      "typ"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her essay opens with a ______ of detective novels before turning to the author under review.",
    "requiredPos": "n",
    "correctWordId": "typology",
    "options": [
      "factitious",
      "typology",
      "adverse",
      "legitimate"
    ]
  },
  {
    "id": "mm-typ",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "typ"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'typ' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "typ",
    "options": [
      "圆环·循环",
      "声响·鸣响",
      "印记·模型",
      "扶起·竖立"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-command",
    "type": "meaning-mcq",
    "wordIds": [
      "command"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "command",
    "options": [
      "授权，委托；正式命令",
      "强制性的，义务的",
      "命令，指令；指挥权",
      "撤销（命令），取消"
    ],
    "optionWordIds": [
      "mandate",
      "mandatory",
      "command",
      "countermand"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-command",
    "type": "spell",
    "wordIds": [
      "command"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "命令，指令；指挥权",
    "rootHint": "mand = 托付·下令",
    "accepted": [
      "command"
    ]
  },
  {
    "id": "cloze-mand-command",
    "type": "cloze",
    "wordIds": [
      "command"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The conductor raised the baton and, on the ______ , the whole orchestra came in at once.",
    "requiredPos": "n",
    "correctWordId": "command",
    "options": [
      "demand",
      "countermand",
      "mandatory",
      "command"
    ]
  },
  {
    "id": "mcq-demand",
    "type": "meaning-mcq",
    "wordIds": [
      "demand"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "demand",
    "options": [
      "授权，委托；正式命令",
      "命令，指令；指挥权",
      "强烈要求，坚决索取",
      "撤销（命令），取消"
    ],
    "optionWordIds": [
      "mandate",
      "command",
      "demand",
      "countermand"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-demand",
    "type": "spell",
    "wordIds": [
      "demand"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "强烈要求，坚决索取",
    "rootHint": "mand = 托付·下令",
    "accepted": [
      "demand"
    ]
  },
  {
    "id": "cloze-mand-demand",
    "type": "cloze",
    "wordIds": [
      "demand"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The tenants plan to ______ for a rent cut if the boiler is still not repaired.",
    "requiredPos": "v",
    "correctWordId": "demand",
    "options": [
      "mandatory",
      "mandate",
      "demand",
      "command"
    ]
  },
  {
    "id": "mcq-mandate",
    "type": "meaning-mcq",
    "wordIds": [
      "mandate"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mandate",
    "options": [
      "命令，指令；指挥权",
      "授权，委托；正式命令",
      "强烈要求，坚决索取",
      "强制性的，义务的"
    ],
    "optionWordIds": [
      "command",
      "mandate",
      "demand",
      "mandatory"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-mandate",
    "type": "spell",
    "wordIds": [
      "mandate"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "授权，委托；正式命令",
    "rootHint": "mand = 托付·下令",
    "accepted": [
      "mandate"
    ]
  },
  {
    "id": "cloze-mand-mandate",
    "type": "cloze",
    "wordIds": [
      "mandate"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new charter gives the harbour agency a five-year ______ to clear the shipping lanes.",
    "requiredPos": "n",
    "correctWordId": "mandate",
    "options": [
      "mandate",
      "mandatory",
      "countermand",
      "demand"
    ]
  },
  {
    "id": "mcq-mandatory",
    "type": "meaning-mcq",
    "wordIds": [
      "mandatory"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mandatory",
    "options": [
      "授权，委托；正式命令",
      "命令，指令；指挥权",
      "撤销（命令），取消",
      "强制性的，义务的"
    ],
    "optionWordIds": [
      "mandate",
      "command",
      "countermand",
      "mandatory"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-mandatory",
    "type": "spell",
    "wordIds": [
      "mandatory"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "强制性的，义务的",
    "rootHint": "mand = 托付·下令",
    "accepted": [
      "mandatory"
    ]
  },
  {
    "id": "cloze-mand-mandatory",
    "type": "cloze",
    "wordIds": [
      "mandatory"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Helmets are ______ on the school run, and the patrols hand out warnings at the gate.",
    "requiredPos": "adj",
    "correctWordId": "mandatory",
    "options": [
      "countermand",
      "command",
      "mandatory",
      "demand"
    ]
  },
  {
    "id": "mcq-countermand",
    "type": "meaning-mcq",
    "wordIds": [
      "countermand"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "countermand",
    "options": [
      "撤销（命令），取消",
      "命令，指令；指挥权",
      "授权，委托；正式命令",
      "强烈要求，坚决索取"
    ],
    "optionWordIds": [
      "countermand",
      "command",
      "mandate",
      "demand"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-countermand",
    "type": "spell",
    "wordIds": [
      "countermand"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "撤销（命令），取消",
    "rootHint": "mand = 托付·下令",
    "accepted": [
      "countermand"
    ]
  },
  {
    "id": "cloze-mand-countermand",
    "type": "cloze",
    "wordIds": [
      "countermand"
    ],
    "rootIds": [
      "mand"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "We must ______ the delivery order before the trucks pull out of the yard.",
    "requiredPos": "v",
    "correctWordId": "countermand",
    "options": [
      "mandate",
      "mandatory",
      "countermand",
      "command"
    ]
  },
  {
    "id": "mm-mand",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "mand"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mand' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mand",
    "options": [
      "民众·人口",
      "绳结·纠结",
      "甄别·分辨",
      "托付·下令"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-anatomy",
    "type": "meaning-mcq",
    "wordIds": [
      "anatomy"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anatomy",
    "options": [
      "硅藻（一类单细胞藻类）",
      "二分法；对立的两分；分叉",
      "解剖学；解剖结构",
      "原子"
    ],
    "optionWordIds": [
      "diatom",
      "dichotomy",
      "anatomy",
      "atom"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-anatomy",
    "type": "spell",
    "wordIds": [
      "anatomy"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "解剖学；解剖结构",
    "rootHint": "tem = 切割·切分",
    "accepted": [
      "anatomy"
    ]
  },
  {
    "id": "cloze-tem-anatomy",
    "type": "cloze",
    "wordIds": [
      "anatomy"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The course begins with ______ of the forelimb before moving on to how the muscles contract.",
    "requiredPos": "n",
    "correctWordId": "anatomy",
    "options": [
      "anatomy",
      "preparatory",
      "coplanar",
      "primordial"
    ]
  },
  {
    "id": "mcq-atom",
    "type": "meaning-mcq",
    "wordIds": [
      "atom"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "atom",
    "options": [
      "缩影，典型；摘要",
      "二分法；对立的两分；分叉",
      "解剖学；解剖结构",
      "原子"
    ],
    "optionWordIds": [
      "epitome",
      "dichotomy",
      "anatomy",
      "atom"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-atom",
    "type": "spell",
    "wordIds": [
      "atom"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "原子",
    "rootHint": "tem = 切割·切分",
    "accepted": [
      "atom"
    ]
  },
  {
    "id": "cloze-tem-atom",
    "type": "cloze",
    "wordIds": [
      "atom"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The physicist sketched a single ______ at the centre of the diagram for the first-years.",
    "requiredPos": "n",
    "correctWordId": "atom",
    "options": [
      "atom",
      "achromatic",
      "liberal",
      "subterranean"
    ]
  },
  {
    "id": "mcq-diatom",
    "type": "meaning-mcq",
    "wordIds": [
      "diatom"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diatom",
    "options": [
      "硅藻（一类单细胞藻类）",
      "二分法；对立的两分；分叉",
      "缩影，典型；摘要",
      "解剖学；解剖结构"
    ],
    "optionWordIds": [
      "diatom",
      "dichotomy",
      "epitome",
      "anatomy"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-diatom",
    "type": "spell",
    "wordIds": [
      "diatom"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "硅藻（一类单细胞藻类）",
    "rootHint": "tem = 切割·切分",
    "accepted": [
      "diatom"
    ]
  },
  {
    "id": "cloze-tem-diatom",
    "type": "cloze",
    "wordIds": [
      "diatom"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Under the microscope each ______ looked like a tiny glass box split neatly in two.",
    "requiredPos": "n",
    "correctWordId": "diatom",
    "options": [
      "diatom",
      "verdant",
      "innocuous",
      "anonymous"
    ]
  },
  {
    "id": "mcq-epitome",
    "type": "meaning-mcq",
    "wordIds": [
      "epitome"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "epitome",
    "options": [
      "原子",
      "二分法；对立的两分；分叉",
      "缩影，典型；摘要",
      "解剖学；解剖结构"
    ],
    "optionWordIds": [
      "atom",
      "dichotomy",
      "epitome",
      "anatomy"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-epitome",
    "type": "spell",
    "wordIds": [
      "epitome"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "缩影，典型；摘要",
    "rootHint": "tem = 切割·切分",
    "accepted": [
      "epitome"
    ]
  },
  {
    "id": "cloze-tem-epitome",
    "type": "cloze",
    "wordIds": [
      "epitome"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "With its arcades and shaded squares, the old town seemed an ______ of provincial elegance.",
    "requiredPos": "n",
    "correctWordId": "epitome",
    "options": [
      "dement",
      "correspond",
      "manifest",
      "epitome"
    ]
  },
  {
    "id": "mcq-dichotomy",
    "type": "meaning-mcq",
    "wordIds": [
      "dichotomy"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dichotomy",
    "options": [
      "二分法；对立的两分；分叉",
      "硅藻（一类单细胞藻类）",
      "解剖学；解剖结构",
      "原子"
    ],
    "optionWordIds": [
      "dichotomy",
      "diatom",
      "anatomy",
      "atom"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-dichotomy",
    "type": "spell",
    "wordIds": [
      "dichotomy"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "二分法；对立的两分；分叉",
    "rootHint": "tem = 切割·切分",
    "accepted": [
      "dichotomy"
    ]
  },
  {
    "id": "cloze-tem-dichotomy",
    "type": "cloze",
    "wordIds": [
      "dichotomy"
    ],
    "rootIds": [
      "tem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The report warns against a simple ______ between urban and rural readers of the paper.",
    "requiredPos": "n",
    "correctWordId": "dichotomy",
    "options": [
      "dichotomy",
      "trophic",
      "virid",
      "scribble"
    ]
  },
  {
    "id": "mm-tem",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "tem"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tem' group-28"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tem",
    "options": [
      "躯体·肉身",
      "形状",
      "踏步·行走",
      "切割·切分"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-lab-syllable",
    "translation": "教练让全班每读出诗行中的一个音节就拍一下手。",
    "explanation": "空位在 every 之后作单数名词，in the line of verse 与 clap once for every ____ 共同说明它数的是诗句里可被逐个拍出的语音单位；syll-(συν- + λαβ- 同化形，\"一把抓出的音\") + -able(-ē 名词尾) 即\"抓成一个单位的音\"，故选 syllable；syllabic / trisyllabic / octosyllabic 是形容词不能被 every 数，syllabary 是符号表而非诗行里的语音单位，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-syllabic",
    "translation": "那位学者偏好一种雕刻字符各自代表整个口语单位的记法——音节式记法。",
    "explanation": "空位前有不定冠词 a、后接 notation，是作定语的形容词；each carved character stands for a whole spoken unit 说明这套记法以\"一个音节\"为最小落笔单位；syll-(音节) + -abic(-ικός 与…相关的) 即\"以音节为单位的\"，故选 syllabic；syllable 与 syllabary 是名词不能修饰 notation，trisyllabic 与 octosyllabic 要求\"三/八\"这一具体数量而句中未给出，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-trisyllabic",
    "translation": "老师在班级名单最上方那个三音节的姓氏处停下，让每个人跟着读了两遍。",
    "explanation": "空位修饰单数名词 surname，是形容词；had everyone echo it twice 暗示这个姓氏不短、需要反复跟读，且班级名单上的姓氏数量固定可数；tri-(三) + syll(音节) + -abic 即\"含三个音节的\"，故选 trisyllabic；syllabic / octosyllabic 同为形容词但前者未限定数量、后者要求数到八，与\"需要跟读两遍\"的中等长度不符，syllable 与 syllabary 是名词不能修饰 surname。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-octosyllabic",
    "translation": "在格律练习中，她要求全班每人写一行八音节的诗来描写黎明时分的海港。",
    "explanation": "空位修饰单数名词 line，是形容词；the metre exercise 与 describing the harbour at dawn 说明要写的是有固定音节数的诗行，draft a single ____ line 要求给出音节数；octo-(八) + syll(音节) + -abic 即\"一行八音节\"，故选 octosyllabic；trisyllabic 只有三拍装不下较长的描写，syllabic 未定数，syllable 与 syllabary 为名词不能修饰 line，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-syllabary",
    "translation": "语言学家把那位传教士的笔记和一本印好的四十七符号音节文字表并排放着作比较。",
    "explanation": "空位前有 a printed、后接 of forty-seven signs，是单数名词且指\"一册印好的符号总表\"；for comparison 说明它是一份可摊开对照的完整符号集；syllab-(音节) + -ary(-ārion 汇编) 即\"把音节符号汇编成册\"，故选 syllabary；syllable 是单个音节不是一册表，syllabic / trisyllabic / octosyllabic 是形容词不能被 a printed 修饰，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-slip-labile",
    "translation": "护士记录下病人的脉搏不稳定，几分钟内在六十到一百之间来回摆动。",
    "explanation": "空位在系动词 was 之后作表语形容词，swinging between sixty and a hundred within minutes 说明这种状态\"站不住、随时滑变\"；lab-(滑落) + -ile(-ilis 易…的) 即\"易滑出去、不稳定的\"，故选 labile；collapse 是动词不能作表语，lapse 与 relapse 是名词需冠词，elapse 是不及物动词且主语只能是时间，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-slip-collapse",
    "translation": "河水掏空了河岸，整段纤道似乎在一夜之间垮塌了。",
    "explanation": "空位在 seemed to 之后是动词原形，the river undercut the bank 与 overnight 说明这是一次整段向下垮掉的过程；col-(彻底) + laps(滑塌) + -e 即\"整块彻底滑塌\"，故选 collapse；lapse 与 relapse 是名词不能跟在 to 后，elapse 主语只能是时间而此处主语是 towpath，labile 是形容词，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-slip-lapse",
    "translation": "账本上的一处粗心差错，解释了为什么每月合计总和与收据对不上。",
    "explanation": "空位前有 One careless、后接 in the ledger，是单数名词指\"账目上的一处错\"；explained why the totals never matched 说明它是一次可定位的失误；laps-(滑落) + -e(-us 名词) 即\"脚下一滑所犯的错\"，故选 lapse；collapse 与 elapse 是动词，relapse 指病情或习惯滑回而非账目笔误，labile 是形容词，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-slip-elapse",
    "translation": "水壶烧开时才过了二十分钟，客人却还没有出现。",
    "explanation": "空位在 had 之后是过去分词，Only twenty minutes 是主语，说明句子讲的是时间长度；e-(出去) + laps(滑走) + -e 即\"时间滑出去\"，故选 elapse；collapse 与 lapse 是动词或名词不能作时间主语的谓语，relapse 指病情滑回、主语须是病人，labile 是形容词，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-lab-slip-relapse",
    "translation": "医生们担心，抗生素停得太早会导致病情复发。",
    "explanation": "空位前有 a、后接 once the antibiotics were stopped，是单数名词指\"病情向后滑回的那一次\"；feared 与 stopped far too early 说明风险是旧病卷土重来；re-(回) + laps(滑回) + -e(-us 名词) 即\"滑回原处\"，故选 relapse；lapse 只是一次失误而非病情卷回，collapse 是倒塌，elapse 主语只能是时间，labile 是形容词，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-typ-type",
    "translation": "店里只进了一种手工皂，迷迭香香味，用棕色纸包着。",
    "explanation": "空位在 one 之后作单数名词，of handmade soap 说明它数的是\"一种商品\"；sc...scented 与 wrapped 的细节说明这是同一款的具体描述；typ(压出的印记) + -e(-os) 即\"同一模具压出的同一批印\"，故选 type；prototype 是最初的那一款而非\"店里的一种\"，phenotype 是生物学性状，typography 是排印工艺，typology 是分类体系，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-typ-prototype",
    "translation": "工程师们把那架原型机推进风洞，想看看新机翼能不能撑住。",
    "explanation": "空位前有 the、后接 into the wind tunnel，是单数名词指\"送进测试的那一台试验样机\"；to see whether the new wing would hold 说明它尚未定型、正处在验证阶段；proto(最先) + typ(印) + -e 即\"最先压出的那枚印\"，故选 prototype；type 只是泛指一类产品而非待测的单台样机，phenotype 是性状表现，typography 是排印，typology 是分类学，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-typ-phenotype",
    "translation": "种子全部发芽后，全班记录下试验地里每株植物可见的表现型。",
    "explanation": "空位前有 the visible、后接 of each plant，是单数名词指\"每株植物身上看得见的那个型\"；in the trial plot 与 germinated 说明这是田间性状调查；pheno(显现) + typ(型) + -e 即\"基因显现出来的那个型\"，故选 phenotype；type 是泛指的种类而非田间测得的具体性状，prototype 是样机，typography 是排印，typology 是分类体系，都不描述植物的可见性状。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-typ-typography",
    "translation": "封面显得过时，设计师被要求在不改一个字的前提下翻新它的字体排印。",
    "explanation": "空位前有 its、后接 without changing a word，是名词且指\"文字的视觉呈现方式\"；the cover looked dated 与 not changing a word 共同说明要动的是字与版面、不是内容；typ(字模) + -graphy(书写) 即\"用字模书写的工艺\"，故选 typography；type 只是文字内容的种类，prototype 是样机，phenotype 是性状，typology 是分类体系，都不能被\"翻新而不改字\"。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-typ-typology",
    "translation": "她的论文以对侦探小说的一套分类体系开篇，然后才转入所评论的那位作者。",
    "explanation": "空位前有 a、后接 of detective novels，是单数名词指\"把小说分门别类的一套体系\"；opens with ... before turning to 说明这是文章的框架性铺垫；typ(型) + -logy(学问) 即\"论型之学\"，故选 typology；type 只是单个种类而非成体系的分类，prototype 是样机，phenotype 是性状，typography 是排印，都不能作为论文开篇的分析框架。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-mand-command",
    "translation": "指挥举起指挥棒，随着那声号令，整个乐团同时奏响。",
    "explanation": "空位在 on the 之后作单数名词，the conductor raised the baton 与 came in at once 说明它是\"乐队听令起奏的那一声\"；com(整全) + mand(交到手里) 即\"把演奏这件事整全交出去的那声令\"，故选 command；demand 是索取而非发令，mandate 是一纸授权文件而非口令，mandatory 是形容词需系动词，countermand 是撤销令的动词，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-mand-demand",
    "translation": "租客们计划，如果锅炉还是不修，就要求降租。",
    "explanation": "空位在 plan to 之后是动词原形，for a rent cut 说明动作是\"向房东索取一个结果\"；if the boiler is still not repaired 表明这是带着不满的强硬索取；de(压过去) + mand(递到手里) 即\"把要求压到对方面前\"，故选 demand；command 是发令而非索取，mandate 是名词不能跟在 to 后，mandatory 是形容词，countermand 要撤销的是命令而非租金，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-mand-mandate",
    "translation": "新章程授予港务机构一项为期五年的授权，负责疏通航道。",
    "explanation": "空位前有 a five-year、后接 to clear the shipping lanes，是单数名词指\"被授予的那份职权\"；gives the harbour agency 说明这是一次正式授权；mand(交到手里) + -ate(-ātum 那纸文书) 即\"被交到手上的授权\"，故选 mandate；command 是即时口令而非五年期职权，demand 是索取动词，mandatory 是形容词，countermand 是撤销令的动词，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-mand-mandatory",
    "translation": "上下学路上必须戴头盔，巡逻人员在门口发放警示单。",
    "explanation": "空位在系动词 are 之后作表语形容词，on the school run 与 hand out warnings 说明这是一条强制规定；mand(命令) + -at(-ātum) + -ory(-ōrius 相关的) 即\"与那道命令相关的\"，故选 mandatory；command 与 mandate 是名词需冠词且不能直接作表语说明规定属性，demand 是动词，countermand 是撤销令的动词，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-mand-countermand",
    "translation": "我们必须在卡车驶出院子前撤销那份发货令。",
    "explanation": "空位在 must 之后是动词原形，the delivery order 是宾语，before the trucks pull out 说明撤销必须赶在执行之前；counter-(相反) + mand(下令) + -e 即\"发出一道相反的命令来收回成命\"，故选 countermand；command 是发出命令而非收回，demand 的宾语不能是订单，mandate 是名词，mandatory 是形容词，故四者皆非。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-tem-anatomy",
    "translation": "这门课先从对前肢的解剖讲起，然后才进入肌肉如何收缩。",
    "explanation": "空位在 begins with 之后作单数名词，of the forelimb 说明它是一门关于肢体内部结构的学问，before moving on to how the muscles contract 给出课程顺序；ana(向上分开) + tom(切) + -y 即\"向上切开来看结构\"，故选 anatomy；atom 是单个颗粒而非一门课的内容，diatom 是一种藻类，epitome 是摘要或缩影，dichotomy 是二分法，都不能作为课程首个专题。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-tem-atom",
    "translation": "物理学家在给低年级学生画的图中央，勾勒了一个单独的原子。",
    "explanation": "空位前有 a single、后接 at the centre of the diagram，是单数名词指\"图中央那一颗基本颗粒\"；for the first-years 说明图示要从最基本的单位讲起；a-(不可) + tom(切) + -e 即\"切不开的那一份\"，故选 atom；anatomy 是解剖学而非颗粒，diatom 是藻类，epitome 是摘要，dichotomy 是二分法，都不是图中央的基本单位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-tem-diatom",
    "translation": "显微镜下，每一粒硅藻看起来都像一个被齐整地一分为二的小玻璃盒。",
    "explanation": "空位在 each 之后作单数名词，Under the microscope 限定观察尺度，like a tiny glass box split neatly in two 给出形状与分裂特征；di-(两) + tom(切) + -e 即\"分成两半的\"，故选 diatom；anatomy 是学科而非视野中的单个对象，atom 是基本颗粒但不会呈玻璃盒状，epitome 是摘要，dichotomy 是抽象二分法，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-tem-epitome",
    "translation": "拱廊与绿荫广场相映，这座古镇仿佛是外省优雅的缩影。",
    "explanation": "空位前有 an、后接 of provincial elegance，是单数名词指\"某种品质的集中代表\"；With its arcades and shaded squares 用具体景物支撑\"代表\"的判断；epi(表面一层) + tom(切) + -e 即\"把整体切短后取出的那片代表\"，故选 epitome；anatomy 是解剖学，atom 是原子，diatom 是硅藻，dichotomy 是二分法，都不是\"优雅的集中体现\"。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "questionId": "cloze-tem-dichotomy",
    "translation": "报告提醒，不要把这份报纸的读者简单地分成城里人和乡下人两类。",
    "explanation": "空位前有 a simple、后接 between urban and rural readers，是单数名词指\"把读者硬切成两类的框架\"；warns against 与 simple 共同暗示这种切分过于粗暴；dicho(两半) + tom(切) + -y 即\"切成对等两半的那一刀\"，故选 dichotomy；anatomy 是解剖学，atom 是原子，diatom 是硅藻，epitome 是缩影，都不能描述\"城里—乡下\"这种对立切分。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "lab",
    "senses": [
      {
        "sense": "一把抓出的音组",
        "gloss": "συν- + λαμβάνω：把辅音元音一起抓成一个单位，即音节",
        "hook": "喉头每吞下一个音组，手掌在桌上拍一下",
        "words": [
          "syllable"
        ]
      },
      {
        "sense": "以音节为单位",
        "gloss": "syll + -ικός：与音节相关、按音节构成的属性",
        "hook": "总谱竖读，每个音节画一道竖线",
        "words": [
          "syllabic"
        ]
      },
      {
        "sense": "音节数量定格",
        "gloss": "tri-/octo- + syllabic：三音节、八音节的具体计数",
        "hook": "卡片上一个音节画一格，正好三格或八格",
        "words": [
          "trisyllabic",
          "octosyllabic"
        ]
      },
      {
        "sense": "音节符号汇编成册",
        "gloss": "syll + -ārion：整套音节符号的总表",
        "hook": "一整版五十音冰箱贴，一个符号抓一个音",
        "words": [
          "syllabary"
        ]
      }
    ],
    "memoryHook": "λαμβάνω「抓取·握住」的音节族：syllable 是\"一把抓出的那个音组\"，syllabic 是\"按音节构成的\"，trisyllabic 数到三、octosyllabic 数到八，syllabary 把全部音节符号收成一册——五词都从\"抓出一个音的单位\"出发，只是从一个单位走到一整册。",
    "analogies": [
      "syllable 与 syllabary 是\"一个\"与\"一册\"：一次拍手抓出的那个音是 syllable，把所有能被这样抓出的符号按字母排进一册，就成了 syllabary。",
      "trisyllabic 与 octosyllabic 是同一把尺子上的两个刻度：tri-(三) 与 octo-(八) 只换数字前缀，syllabic(以音节为单位) 的量尺不变。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "rootId": "lab-slip",
    "senses": [
      {
        "sense": "整块滑塌",
        "gloss": "col- + laps-：彻底滑塌下去，即倒塌、崩溃",
        "hook": "暴雨夜里砖墙向内滑塌成瓦砾",
        "words": [
          "collapse"
        ]
      },
      {
        "sense": "滑失一下",
        "gloss": "laps- + -us：脚下一滑的那一下，即失误、差错",
        "hook": "守门员指尖一滑，球进了网",
        "words": [
          "lapse"
        ]
      },
      {
        "sense": "滑出去",
        "gloss": "e-(ex-) + laps-：时间滑出去，即流逝",
        "hook": "候诊室的钟自己走了两格",
        "words": [
          "elapse"
        ]
      },
      {
        "sense": "滑回来",
        "gloss": "re- + laps-：从好转状态滑回原处，即复发",
        "hook": "退烧两天后体温沿原路滑回去",
        "words": [
          "relapse"
        ]
      },
      {
        "sense": "一碰就滑",
        "gloss": "laps- + -ilis：易滑出去、站不住，即不稳定",
        "hook": "玻璃棒一碰，溶液颜色立刻换掉",
        "words": [
          "labile"
        ]
      }
    ],
    "memoryHook": "labor / lapsus「滑落·失足」：collapse 是整块塌下去，lapse 是滑了一下犯错，elapse 是时间滑出去，relapse 是滑回原处复发，labile 是一碰就滑的不稳定——五词都是\"滑\"，方向和程度不同：向下滑塌、滑失一下、滑出、滑回、易滑。",
    "analogies": [
      "elapse 与 relapse 是方向相反的一对：e-(出去) + laps 是时间滑出眼前，re-(回来) + laps 是状态滑回原处，一个讲流逝、一个讲复发。",
      "lapse 与 labile 是\"一下\"与\"一贯\"：lapse 是滑了那一下造成的失误，labile 是随时可能滑出去的常态不稳定，瞬时事件 vs 持续属性。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "rootId": "typ",
    "senses": [
      {
        "sense": "压出的印痕→类型",
        "gloss": "τύπος < τύπτω：同一模具压出的共有的印，即类型、种类",
        "hook": "铸字车间同一铜模压出的每一块铅字",
        "words": [
          "type"
        ]
      },
      {
        "sense": "最先压出的那枚",
        "gloss": "proto- + typ-：第一枚印，即原型、雏形",
        "hook": "产线之前那辆只有骨架的概念车",
        "words": [
          "prototype"
        ]
      },
      {
        "sense": "显现出来的那个型",
        "gloss": "pheno- + typ-：基因显出来的型，即表现型",
        "hook": "同窝豆苗里你看见的那朵花色",
        "words": [
          "phenotype"
        ]
      },
      {
        "sense": "字模之写",
        "gloss": "typ- + -graphy：把字模写上版面，即排印",
        "hook": "排字工用镊子从字盘夹出铅字排成行",
        "words": [
          "typography"
        ]
      },
      {
        "sense": "型之学问",
        "gloss": "typ- + -logy：把型系统论述，即类型学",
        "hook": "把后排瓶罐按形状排成三排各贴一卡",
        "words": [
          "typology"
        ]
      }
    ],
    "memoryHook": "τύπτω「打击·压印」→ τύπος「印痕」：type 是共有的那枚印，prototype 是第一枚印，phenotype 是基因显出来的印，typography 是用字模把印写上版，typology 是把所有印归类讲成学问——五词都围绕\"一枚压出来的印\"展开。",
    "analogies": [
      "type 与 prototype 是\"全部\"与\"第一\"：同一模具压出的每一块共享的印是 type，产线上最先压出、用来定标准的那一块是 prototype。",
      "typography 与 typology 是\"动手\"与\"动脑\"：typography 把字模压上版面是一门手艺，typology 把杂乱的型归出体系是一门学问，一个 write、一个 logy。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "rootId": "mand",
    "senses": [
      {
        "sense": "把事整全交到手里",
        "gloss": "com- + mand-：把一件事交到某人手上，即命令、指挥权",
        "hook": "船长把舵轮交到大副手里那句 \"You have the command\"",
        "words": [
          "command"
        ]
      },
      {
        "sense": "把要求压到对方面前",
        "gloss": "dē- + mand-：自上而下递出要求，即强烈要求",
        "hook": "客户把合同拍在桌上指着交货日期",
        "words": [
          "demand"
        ]
      },
      {
        "sense": "交到手上的那纸文书",
        "gloss": "mand- + -ātum：完成分词名词化，即授权、正式命令",
        "hook": "新市长上任第一天接过盖章的授权书",
        "words": [
          "mandate"
        ]
      },
      {
        "sense": "与那道命令相关的",
        "gloss": "mand- + -at- + -ōrius：必须照办的属性",
        "hook": "实验室门口那张不戴护目镜不准进的告示",
        "words": [
          "mandatory"
        ]
      },
      {
        "sense": "反向再下令",
        "gloss": "contra- + mand-：用相反的命令收回成命",
        "hook": "参谋冲进指挥部喊\"暂停！\"顶回进攻令",
        "words": [
          "countermand"
        ]
      }
    ],
    "memoryHook": "mando 字面「放进手里」（manus 手 + -dō 放）：command 是把整件事交到你手上，demand 是把要求压到他手上，mandate 是交到手上的那纸授权，mandatory 是与那道命令相关的，countermand 是对着原令再下一道反令——五词都是\"手与令\"，只是递出、索取、成文、定性、反向各走一步。",
    "analogies": [
      "command 与 demand 是\"交出\"与\"索回\"：command 把任务交到下属手里，demand 把要求压到对方手里，同一个 mand「交手」，方向一出一进。",
      "mandate 与 mandatory 是\"那纸令\"与\"那令的属性\"：mandate 是交到手上的授权文件（名词），mandatory 是与该命令相关、必须照办的（形容词），-ātum 同根而词尾分工。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  },
  {
    "rootId": "tem",
    "senses": [
      {
        "sense": "向上切开来看",
        "gloss": "ana- + tom- + -ia：把身体切开摊平，即解剖学、解剖结构",
        "hook": "解剖课上老师说\"先向上切开表层\"",
        "words": [
          "anatomy"
        ]
      },
      {
        "sense": "切不开的那一份",
        "gloss": "a-(否定) + tom-：不可切分，即原子",
        "hook": "粉笔掰成两半又掰一次，还能再切吗",
        "words": [
          "atom"
        ]
      },
      {
        "sense": "分成两半的活物",
        "gloss": "di- + tom-：纵裂繁殖，即硅藻",
        "hook": "显微镜下像小玻璃盒从中间裂成两个",
        "words": [
          "diatom"
        ]
      },
      {
        "sense": "切短取出的那片",
        "gloss": "epi- + tom-：在表面切短，即摘要；引申为缩影、典型",
        "hook": "三百页论点压成一页读书笔记",
        "words": [
          "epitome"
        ]
      },
      {
        "sense": "切成对等两半",
        "gloss": "dicho- + tom- + -ia：一刀两断，即二分法、对立两分",
        "hook": "黑板中央一条竖线，左\"本性\"右\"教养\"",
        "words": [
          "dichotomy"
        ]
      }
    ],
    "memoryHook": "τέμνω「切割」的词干 tom-：anatomy 是向上切开来看，atom 是切不开，diatom 是切成两半的活物，epitome 是切短取出的那片，dichotomy 是切成对等两半——五词都在回答\"这一刀怎么切\"：可切开、不可切、二分、切短、对分。",
    "analogies": [
      "anatomy 与 atom 是\"切开\"与\"切不开\"的两极：ana(向上切开) 把结构摊开给人看，a-(否定) 把\"切\"否定掉，同一个 tom，一个尽情切、一个禁止切。",
      "epitome 与 dichotomy 都是\"切\"的引申：epitome 切短取代表（摘要、缩影），dichotomy 切成对立两半（二分法），一个取精华、一个分阵营。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-28.draft.ts（group-28）"
      ]
    }
  }
];
