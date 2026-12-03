/**
 * 组批次 group-06（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "mania",
    "surface": "mania",
    "ipa": {
      "uk": "/ˈmeɪ.ni.ə/",
      "us": "/ˈmeɪ.ni.ə/"
    },
    "pos": "n",
    "rootIds": [
      "man-crazy"
    ],
    "cefr": "B2",
    "frequencyRank": 12000,
    "difficulty": 1,
    "gloss": "狂热，痴迷；躁狂（医学）",
    "decomposition": [
      {
        "form": "mani",
        "lemma": "mania",
        "type": "root",
        "lang": "greek",
        "coreImage": "疯狂·狂乱"
      },
      {
        "form": "a",
        "lemma": "-ia",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "病症·状态名词"
      }
    ],
    "morphemeGloss": "mani(疯狂，μανία) + -a(-ia 状态名词)：一种停不下来的疯狂状态 → 狂热、躁狂",
    "mnemonic": "mani(疯) + a：球迷为一场球赛喊到失声的那种 mania——别只记「疯」，记「停不下来的狂热」",
    "examples": [
      {
        "en": "His mania for renovation kept the household awake with power tools every weekend.",
        "zh": "他对装修的狂热让全家每个周末都听电钻声睡不着。"
      }
    ],
    "collocations": [
      "mania for collecting",
      "a buying mania",
      "suffer from mania"
    ],
    "synonyms": [
      "obsession",
      "frenzy"
    ],
    "antonyms": [
      "apathy",
      "calm"
    ],
    "cognates": [
      "maniac",
      "manic",
      "megalomania",
      "kleptomania",
      "dement"
    ],
    "irregularities": [
      "root-teaching-required：mania 是 man-crazy 根唯一的 B2 生活入口——先讲 mani(μανία 疯狂) + -ia(状态名词) 给出「停不下来的狂热」意象，maniac / manic / -mania 复合词才有统一抓手。",
      "词性与义项：mania 既是日常「狂热」(mania for ...) 也是医学「躁狂」(bipolar mania)，教学以「失控的狂热」统摄，避免把 B2 词只讲成病症。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mania'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:mania|tree=1}}\n{{bor+|en|la|mania}}, from {{der|en|grc|μανία||madness}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/mania",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "maniac",
    "surface": "maniac",
    "ipa": {
      "uk": "/ˈmeɪ.niˌæk/",
      "us": "/ˈmeɪ.niˌæk/"
    },
    "pos": "n",
    "rootIds": [
      "man-crazy"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "疯子；狂热分子",
    "decomposition": [
      {
        "form": "mani",
        "lemma": "mania",
        "type": "root",
        "lang": "greek",
        "coreImage": "疯狂·狂乱"
      },
      {
        "form": "ac",
        "lemma": "-iacus",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "处于…状态的人"
      }
    ],
    "morphemeGloss": "mani(疯狂) + -ac(-iacus …的人)：处于疯狂状态的人 → 疯子、狂热分子",
    "mnemonic": "mani(疯) + ac(人)：凌晨三点在车库轰油门的那位邻居就是 a maniac——「疯子」的词根写法",
    "examples": [
      {
        "en": "The speed maniac overtook three cars on the blind bend and narrowly missed a cyclist.",
        "zh": "那个飙车疯子在盲弯连超三辆车，险些撞上一名骑车人。"
      }
    ],
    "collocations": [
      "a speed maniac",
      "a maniac driver",
      "drive like a maniac"
    ],
    "synonyms": [
      "lunatic",
      "madman",
      "psycho"
    ],
    "cognates": [
      "mania",
      "manic",
      "megalomania",
      "kleptomania",
      "dementia"
    ],
    "irregularities": [
      "构词对照：maniac(疯子) 与 manic(疯的) 共享 mani——ac(-iacus) 指「人」、c(-ikos) 指「…的」，名词与形容词只差一个后缀，可并排记。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'maniac'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=insane|:bor|fr:maniaque|tree=1}}\nFrom {{af|en|mania|-ac}}. {{bor+|en|fr|maniaque}}, from {{der|en|la-lat|maniacus}}, from {{der|en|grc|μανιακός}}, adjectival form of {{m|grc|μανία||madness}}. Compare {{m|en|manic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/maniac",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "manic",
    "surface": "manic",
    "ipa": {
      "uk": "/ˈmænɪk/",
      "us": "/ˈmeə̯nɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "man-crazy"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "狂躁的；忙乱狂热的",
    "decomposition": [
      {
        "form": "mani",
        "lemma": "mania",
        "type": "root",
        "lang": "greek",
        "coreImage": "疯狂·狂乱"
      },
      {
        "form": "c",
        "lemma": "-ikos",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "mani(疯狂) + -c(-ikos …的)：带有疯狂劲头的 → 狂躁的、忙乱狂热的",
    "mnemonic": "mani(疯) + ic(…的)：截止日前连喝三杯咖啡、同时开五个窗口的那几天——a manic week",
    "examples": [
      {
        "en": "Her manic burst of cleaning emptied every cupboard before the guests arrived.",
        "zh": "她一阵疯狂打扫，在客人到达前清空了每一个橱柜。"
      }
    ],
    "collocations": [
      "a manic episode",
      "manic energy",
      "a manic week"
    ],
    "synonyms": [
      "frenzied",
      "frantic",
      "overexcited"
    ],
    "antonyms": [
      "lethargic",
      "placid"
    ],
    "cognates": [
      "mania",
      "maniac",
      "megalomania",
      "kleptomania",
      "dement"
    ],
    "irregularities": [
      "医学口径：manic episode(躁狂发作) 是双相障碍的诊断术语，与日常「忙疯了」的 manic 共用 mani——教学以「停不下来的劲头」统摄两个语境。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'manic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:uder|grc:μανικός|:af<surf>|mania|-ic|tree=1}}\nFrom {{suffix|en|mania|ic}}; {{uder|en|grc|μανικός}}. Compare {{m|en|maniac}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/manic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "megalomania",
    "surface": "megalomania",
    "ipa": {
      "uk": "/ˌmɛɡəloʊˈmeɪniə/",
      "us": "/ˌmɛɡəloʊˈmeɪnjə/"
    },
    "pos": "n",
    "rootIds": [
      "man-crazy"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "自大狂，夸大妄想",
    "decomposition": [
      {
        "form": "megalo",
        "lemma": "megas",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "巨大"
      },
      {
        "form": "mania",
        "lemma": "mania",
        "type": "root",
        "lang": "greek",
        "coreImage": "疯狂·狂乱"
      }
    ],
    "morphemeGloss": "megalo-(巨大) + mania(疯狂)：觉得自己无所不能的疯狂 → 自大狂、夸大妄想",
    "mnemonic": "megalo(巨大) + mania(疯)：照镜子觉得自己能拯救世界的那种疯——megalomania，词首 mega- 就是「巨大」",
    "examples": [
      {
        "en": "The founder's megalomania turned a promising startup into a one-man empire.",
        "zh": "创始人的自大狂把一家前景看好的初创公司变成了一个人的帝国。"
      }
    ],
    "collocations": [
      "a case of megalomania",
      "symptoms of megalomania",
      "suffer from megalomania"
    ],
    "synonyms": [
      "delusions of grandeur",
      "grandiosity"
    ],
    "cognates": [
      "mania",
      "maniac",
      "manic",
      "kleptomania",
      "dementia"
    ],
    "irregularities": [
      "前缀照见词义：megalo-(巨大，megas) 与英语 mega- 同源——mega- + mania 字面「巨大的狂」，学生认出 mega- 即可拆出「夸大到疯狂」。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'megalomania'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|fr|mégalomanie}}; equivalent to {{con|en|megalo|mania}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/megalomania",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "kleptomania",
    "surface": "kleptomania",
    "ipa": {
      "uk": "/ˌklɛp.təˈmeɪ.ni.ə, -ˈmeɪn.jə/",
      "us": "/ˌklɛp.təˈmeɪ.ni.ə, -ˈmeɪn.jə/"
    },
    "pos": "n",
    "rootIds": [
      "man-crazy"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "偷窃癖",
    "decomposition": [
      {
        "form": "klepto",
        "lemma": "kleptēs",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "偷窃"
      },
      {
        "form": "mania",
        "lemma": "mania",
        "type": "root",
        "lang": "greek",
        "coreImage": "疯狂·狂乱"
      }
    ],
    "morphemeGloss": "klepto-(偷窃) + mania(停不下来的冲动)：控制不住的偷窃冲动 → 偷窃癖",
    "mnemonic": "klepto(偷，如 kleptocrat 盗贼统治者) + mania(狂)：不是缺钱，是手「不听话」——kleptomania 偷窃癖",
    "examples": [
      {
        "en": "The court ordered treatment for kleptomania after the shoplifting arrests repeated.",
        "zh": "在多次因入店行窃被捕后，法院下令对偷窃癖进行治疗。"
      }
    ],
    "collocations": [
      "a diagnosis of kleptomania",
      "suffer from kleptomania",
      "kleptomania defense"
    ],
    "synonyms": [
      "compulsive stealing",
      "a stealing compulsion"
    ],
    "cognates": [
      "mania",
      "maniac",
      "manic",
      "megalomania",
      "dementia"
    ],
    "irregularities": [
      "构词对照：kleptomania 与 megalomania 都是「前缀 + mania」的冲动名词——把 -mania 记成「停不下来的冲动」，前缀决定冲动指向（偷 / 自大）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kleptomania'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*klep-}}\nFrom {{uder|en|grc|κλέπτω||to steal}} + {{m|en|-mania}}, analyzed as {{af|en|klepto-|-mania}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/kleptomania",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "opera",
    "surface": "opera",
    "ipa": {
      "uk": "/ˈɒp(ə)ɹə/",
      "us": "/ˈɑp(ə)ɹə/"
    },
    "pos": "n",
    "rootIds": [
      "op"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "歌剧；歌剧演出",
    "decomposition": [
      {
        "form": "op",
        "lemma": "opus",
        "type": "root",
        "lang": "latin",
        "coreImage": "劳动·作品"
      },
      {
        "form": "era",
        "lemma": "-era",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "复数·作品名词"
      }
    ],
    "morphemeGloss": "op(劳动·作品，opus) + -era(复数名词化石)：拉丁语「作品们」在英语里凝成一部歌剧 → 歌剧",
    "mnemonic": "op(作品) + era：opera 字面是「作品(们)」——把一部作品搬上舞台唱出来，就是歌剧",
    "examples": [
      {
        "en": "The company revived a lesser-known opera by a composer usually staged only in Vienna.",
        "zh": "剧团重排了一部不太知名的歌剧，其作曲家的作品通常只在维也纳上演。"
      }
    ],
    "collocations": [
      "opera house",
      "a grand opera",
      "go to the opera"
    ],
    "synonyms": [
      "musical drama",
      "stage work"
    ],
    "cognates": [
      "cooperate",
      "cooperative",
      "operator",
      "operetta"
    ],
    "irregularities": [
      "root-teaching-required：opera 是 op(劳动·作品) 根唯一 B2 生活词——先讲 opus「作品」，学生才能理解为什么「歌剧」会挂在「劳动」根下，operator / cooper- 才有共同抓手。",
      "数与义：opera 是拉丁语 opus(作品) 的复数形式，在英语中按单数名词使用(一部歌剧 an opera)——「一部作品的集合呈现」凝成了歌剧义，待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'opera'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*h₃ep-}}\n{{wp}}\n[[File:Palais Garnier.jpg|thumb|right|upright=1.36|Opéra Garnier in Paris]]\nBorrowed from {{bor|en|it|opera}}. {{doublet|en|oeuvre|opus|ure}}.\n\n====Noun====\n{{en-noun|~|s|opere}}\n\n# {{lb|en|music}} A [[theatrical]] [[work]], combining [[drama]], [[music]], [[song]] and sometimes [[dance]]; usually, one [[sung-through]], based on [[classical music]] and seen as more [[artistic]] and [[formalized]] than other forms of [[musical theater]].\n# {{lb|en|music}} The [[score]] for such a work.\n# {{lb|en|music}} The [[genre]] of such works, the [[art]] of composing operas.\n# {{senseid|en|Q153562}} A [[building]] designed for the [[performance]] of such works; an [[opera house]].\n#* {{RQ:Chambers Younger Set|VI|passage=“I don't mean all of your friends—only a small proportion—which, however, connects your circle with that deadly, idle, brainless bunch—the insolent chatterers at the '''opera''', the gorged dowagers,{{nb...}}, the jewelled animals whose moral code is the code of the barnyard—!\"}}\n# A [[company]] dedicated to performing such works.\n# {{lb|en|by extension}} Any [[showy]], [[melodramatic]] or [[unrealistic]] [[production]] resembling an opera.\n\n=====Derived terms=====\n{{col|en|antiopera|ballad opera|Cantonese opera|comic opera|CNN opera|fairy opera|grand opera|hip hopera|horse opera|lyric opera|nonopera|oat opera|oil opera|opera bouffe|opera buffa|opera cake|opera cloak|opéra comique|operafication|operafy|opera glasses|opera glove|operagoer|opera-goer|operagoing|opera hat|opera house|opera house trap|operalike|operameter|operaphile|operaphobe|opera seria|opera singer|opera slipper|opera window|operetta|Peking opera|popera|poperetta|rap opera|light opera|time opera|rock opera|Savoy opera|soap opera|space opera| Beijing opera|chamber opera|hoss opera|opera glass|Chinese opera}}\n\n=====Related terms=====\n{{col4|en|title=Terms etymologically related to \"opera\"|operable|operand|operant|operate|operatic|operation|operational|operatist|operative|operatize|operator|opus}}\n\n=====Descendants=====\n{{top2}}\n* {{desc|sq|operë|bor=1}}\n* {{desc|bn|অপেরা|bor=1}}\n* {{desc|my|အော်ပရာ|bor=1}}\n* {{desc|hi|ओपेरा|bor=1}}\n* {{desc|kn|ಅಪೆರಾ|bor=1}}\n* {{desc|ko|오페라|bor=1}}\n* {{desc|ja|オペラ|tr=opera|bor=1}}\n* {{desc|mr|ओपेरा|ऑपेरा|bor=1}}\n* {{desc|ps|اوپېرا|tr=opera|bor=1}}\n* {{desc|si|ඔපෙරා|bor=1}}\n* {{desc|sw|opera|bor=1}}\n* {{desc|ta|ஆப்பெரா|bor=1}}\n* {{desc|th|โอเปร่า|bor=1}}\n* {{desc|ur|اوپیرا|bor=1}}\n* {{desc|cy|opera|bor=1}}\n{{bottom}}\n\n=====Translations=====\n{{trans-top|theatrical work}}{{multitrans|data=\n* Afrikaans: {{tt|af|opera}}\n* Albanian: {{tt+|sq|operë|f}}\n* Altai:\n*: Southern Altai: {{t|alt|опера}}\n* Amharic: {{tt|am|ኦፔራ}}\n* Arabic: {{tt|ar|أُوبِرَا|f|tr=ʔōbirā}}, {{tt|ar|أُوبِرَا|f|tr=ʔōbirā}}, {{tt|ar|أُوبِرَا|f|tr=ʔōpirā}}, {{tt|ar|أُوبِرَا|f|tr=ʔōpirā}}, {{tt|ar|أُوپِرَا|f|tr=ʔōpirā}}, {{tt|ar|أُوپِرَا|f|tr=ʔōpirā}}\n* Armenian: {{tt+|hy|օպերա}}\n* Azerbaijani: {{tt+|az|opera}}\n* Belarusian: {{tt|be|о́пера|f}}, {{tt|be|о́пэра|f}} {{qualifier|Taraškievica}}\n* Bengali: {{tt+|bn|অপেরা}}, {{tt+|bn|গীতিনাট্য}}\n* Breton: {{tt+|br|c'hoarigan}}\n* Bulgarian: {{tt+|bg|о́пера|f}}\n* Burmese: {{tt+|my|အော်ပရာ}}\n* Buryat: {{tt|bua|дуури}}\n* Catalan: {{tt+|ca|òpera|f}}\n* Chinese:\n*: Cantonese: {{tt|yue|歌劇|tr=go1 kek6}} {{qualifier|Western style}}, {{tt|yue|戲曲|tr=hei3 kuk1}} {{qualifier|Chinese opera}}\n*: Hokkien: {{tt|nan-hbl|歌劇|tr=koa-kio̍k}} {{qualifier|Western style}}, {{tt+|nan-hbl|戲曲|tr=hì-khiok}} {{qualifier|Chinese opera}}\n*: Mandarin: {{tt+|cmn|歌劇|tr=gējù}} {{qualifier|Western opera}}, {{tt+|cmn|戲曲|tr=xìqǔ}} {{qualifier|Chinese opera}}\n* Cornish: {{tt|kw|gwari kan|m}}\n* Czech: {{tt+|cs|opera|f}}\n* Danish: {{tt+|da|opera|c}}\n* Dutch: {{tt+|nl|opera|m}}\n* Esperanto: {{tt|eo|opero}}\n* Estonian: {{tt|et|ooper}}\n* Finnish: {{tt+|fi|ooppera}}\n* French: {{tt+|fr|opéra|m}}\n* Galician: {{tt+|gl|ópera|f}}\n* Georgian: {{tt|ka|ოპერა}}\n* German: {{tt+|de|Oper|f}}\n* Greek: {{tt+|el|όπερα|f}}\n* Hebrew: {{tt+|he|אוֹפֵּרָה|f|tr=opera}}\n* Hindi: {{tt|hi|ओपेरा|m}}, {{t|hi|गीतिनाटक|m}}, {{t|hi|संगीत नाटक|m}}, {{t|hi|संगीत नाटिका|f}}\n* Hungarian: {{tt+|hu|opera}}\n* Icelandic: {{tt+|is|ópera|f}}\n* Indonesian: {{tt+|id|opera}}\n* Irish: {{tt|ga|ceoldráma|m}}\n* Italian: {{tt|it|opera lirica|f}}, {{t+|it|opera|f}}\n* Japanese: {{tt+|ja|歌劇|tr=かげき, kageki}}, {{tt+|ja|オペラ|tr=opera}}\n* Kannada: {{tt+|kn|ಗೀತನಾಟಕ}}, {{tt+|kn|ಗೀತರೂಪಕ}}, {{tt+|kn|ಗೇಯರೂಪಕ}}, {{tt+|kn|ಅಪೆರಾ}}\n* Kazakh: {{tt|kk|опера}}\n* Khmer: {{tt|km|សង្គីតនាដន៍}}, ({{m|km|ល្ខោន|tr=-}}~) {{tt|km|អូប៉េរ៉ា}}\n* Korean: {{tt+|ko|오페라}}, {{tt+|ko|가극(歌劇)}}\n* Kurdish:\n*: Northern Kurdish: {{tt+|kmr|opera}}\n* Kyrgyz: {{tt|ky|опера}}\n* Lao: {{tt+|lo|ໂອເປຣາ}}, {{tt|lo|ອຸບປະລາກອນ}}\n* Latvian: {{tt+|lv|opera|f}}\n* Lithuanian: {{tt|lt|opera|f}}\n* Macedonian: {{tt|mk|опера|f}}\n* Malay: {{tt+|ms|opera}}\n* Māori: {{tt|mi|puoro whakaari}}\n* Marathi: {{t|mr|ओपेरा|m}}, {{t|mr|ऑपेरा|m}}\n* Mongolian:\n*: Cyrillic: {{tt+|mn|дуурь}}, {{tt|mn|опер}}\n* Norwegian:\n*: Bokmål: {{tt+|nb|opera|m}}\n* Pashto: {{tt|ps|اوپېرا|f|tr=opera}}\n* Persian:\n*: Iranian Persian: {{tt|fa-ira|اُپِرا}}\n* Polish: {{tt+|pl|opera|f}}\n* Portuguese: {{tt+|pt|ópera|f}}\n* Romanian: {{tt+|ro|operă|f}}\n* Russian: {{tt+|ru|о́пера|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{tt|sh|о̏пера|f}}\n*: Latin: {{tt+|sh|ȍpera|f}}\n* Sinhalese: {{tt|si|ඔපෙරා}}\n* Slovak: {{tt+|sk|opera|f}}\n* Slovene: {{tt+|sl|opera|f}}\n* Spanish: {{tt+|es|ópera|f}}\n* Swedish: {{tt+|sv|opera|c}}\n* Tagalog: {{tt|tl|opera}}\n* Tajik: {{tt|tg|опера}}\n* Tamil: {{tt|ta|ஆப்பெரா}}\n* Thai: {{tt|th|อุปรากร}}, {{tt|th|โอเปร่า}}, {{tt|th|ละครร้อง}}\n* Tibetan: {{tt|bo|གླུ་གར}}\n* Tigrinya: {{tt|ti|ኦፔራ}}\n* Turkish: {{tt+|tr|opera}}\n* Turkmen: {{tt|tk|opera}}\n* Ukrainian: {{tt|uk|о́пера|f}}\n* Urdu: {{tt|ur|اوپیرا|m}}\n* Uyghur: {{tt|ug|ئوپېرا}}\n* Uzbek: {{tt+|uz|opera}}\n* Vietnamese: {{tt+|vi|ca kịch}} ({{tt|vi|歌劇}}), {{tt+|vi|nhạc kịch}} ({{tt|vi|樂劇}})\n* Volapük: {{tt+|vo|lop}}\n* Welsh: {{tt|cy|opera|m}}\n* Yakut: {{tt|sah|опера}}\n* Yiddish: {{tt|yi|אָפּערע|f}}\n{{trans-bottom}}\n\n{{trans-top|score}}\n* Armenian: {{tt+|hy|օպերա}}\n* Esperanto: {{tt|eo|opero}}\n* Finnish: {{tt+|fi|ooppera}}\n* Galician: {{tt+|gl|ópera|f}}\n* German: {{tt+|de|Oper|f}}\n* Greek: {{tt+|el|όπερα|f}}\n* Hungarian: {{tt|hu|operapartitúra}}, {{tt|hu|operakotta}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|opera|f}}\n* Marathi: {{t|mr|ओपेरा|m}}, {{t|mr|ऑपेरा|m}}\n* Polish: {{tt+|pl|opera|f}}\n* Portuguese: {{tt+|pt|ópera|f}}\n* Russian: {{tt+|ru|о́пера|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{tt|sh|о̏пера|f}}\n*: Latin: {{tt+|sh|ȍpera|f}}\n* Slovene: {{tt+|sl|opera|f}}\n{{trans-bottom}}\n\n{{trans-top|genre}}\n* French: {{tt+|fr|opéra|m}}\n* German: {{tt+|de|Oper|f}}\n* Irish: {{tt|ga|ceoldrámaíocht|f}}\n* Italian: {{t+|it|opera|f}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|opera|f}}\n* Swedish: {{t+|sv|opera|c}}\n{{trans-bottom}}\n\n{{trans-top-see|building|opera house|id=Q153562}}\n* Armenian: {{tt+|hy|օպերա}}\n* Breton: {{tt+|br|c'hoarigandi|m}}\n* Burmese: {{tt+|my|ဇာတ်ရုံ}}\n* Chinese:\n*: Mandarin: {{tt+|cmn|歌劇院|tr=gējùyuàn}}\n* Esperanto: {{tt|eo|operejo}}, {{tt|eo|opera domo}}\n* Finnish: {{tt+|fi|oopperatalo}}\n* German: {{tt+|de|Oper|f}}, {{tt+|de|Opernhaus|n}}\n* Greek: {{tt+|el|όπερα|f}}\n* Hungarian: {{tt+|hu|operaház}}, {{tt+|hu|opera}}\n* Irish: {{tt|ga|teach ceoldráma|m}}, {{tt|ga|áras ceoldrámaíochta|m}}\n* Italian: {{tt|it|teatro d'opera|m}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|opera|f}}\n* Latvian: {{tt+|lv|opera|f}}, {{tt|lv|operteātris|m}}\n* Marathi: {{t|mr|ओपेरा|m}}, {{t|mr|ऑपेरा|m}}\n* Polish: {{tt+|pl|opera|f}}\n* Portuguese: {{tt+|pt|ópera|f}}\n* Russian: {{tt+|ru|о́пера|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{tt|sh|о̏пера|f}}\n*: Latin: {{tt+|sh|ȍpera|f}}\n* Slovene: {{tt+|sl|opera|f}}\n* Swedish: {{tt+|sv|opera|c}}, {{tt+|sv|operahus|n}}\n* Vietnamese: {{tt+|vi|nhà hát}}\n{{trans-bottom}}\n\n{{trans-top|company}}\n* Chinese:\n*: Mandarin: {{t-needed|cmn}}\n* German: {{tt+|de|Oper|f}}\n* Greek: {{tt+|el|όπερα|f}}\n* Hungarian: {{tt+|hu|operaház}}\n* Japanese: {{tt|ja|歌劇団|tr=かげきだん, kagekidan}}\n* Korean: {{t|ko|가극단(歌劇團)}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|opera|f}}\n* Portuguese: {{tt+|pt|ópera|f}}\n* Russian: {{tt+|ru|о́пера|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{tt|sh|о̏пера|f}}\n*: Latin: {{tt+|sh|ȍpera|f}}\n* Slovene: {{tt+|sl|opera|f}}\n}}\n{{trans-bottom}}\n\n====See also====\n* {{l|en|aria}}\n* {{l|en|ballet}}\n* {{l|en|masque}}\n* {{l|en|melodrama}}\n* {{l|en|musical comedy}}\n* {{l|en|oratorio}}\n* {{l|en|recitative}}\n* {{l|en|singspiel}}\n* [[Appendix:Glossary of opera]]",
      "sourceUrl": "https://en.wiktionary.org/wiki/opera",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cooperate",
    "surface": "cooperate",
    "ipa": {
      "uk": "/kəʊˈɒp.ə.ɹeɪt/",
      "us": "/koʊˈɑ.pəˌɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "op"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "合作，协作",
    "decomposition": [
      {
        "form": "co",
        "lemma": "com-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·一起"
      },
      {
        "form": "oper",
        "lemma": "opus",
        "type": "root",
        "lang": "latin",
        "coreImage": "劳动·工作"
      },
      {
        "form": "ate",
        "lemma": "-are",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词不定式"
      }
    ],
    "morphemeGloss": "co-(共同) + oper(劳动，opus 的属格词干) + -ate(动词)：把劳动合到一起 → 合作、协作",
    "mnemonic": "co(一起) + oper(干活)：两个人一起干活就是 cooperate——co-op(合作社) 是它的缩写形态",
    "examples": [
      {
        "en": "The two labs agreed to cooperate on the vaccine trial rather than race each other.",
        "zh": "两家实验室同意在疫苗试验上合作，而不是互相竞争。"
      }
    ],
    "collocations": [
      "cooperate with",
      "cooperate fully",
      "agree to cooperate"
    ],
    "synonyms": [
      "collaborate",
      "work together",
      "team up"
    ],
    "antonyms": [
      "compete",
      "work alone"
    ],
    "cognates": [
      "cooperative",
      "opera",
      "operator",
      "operetta"
    ],
    "irregularities": [
      "root-teaching-required：cooperate 把 op「劳动」根接上 co-(共同)，是日常最高频的 op 族动词——由它引出 co-op(合作社)，学生立刻抓住「一起干活」的词根义。",
      "词干来源：cooperate 的 -oper- 是 opus, operis(作品 / 劳动) 的属格词干 oper-，不是独立词根——decomposition 中 root 的 lemma 仍回指冻结 originForm opus，待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cooperate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nOriginated 1595–1605 from {{der|en|la-lat|cooperātus}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la-lat|cooperor||to work with}}, see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}} for more. Equivalent to {{af|en|co-|operate}}. Displaced native {{ncog|ang|efnwyrċan}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cooperate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cooperative",
    "surface": "cooperative",
    "ipa": {
      "uk": "/kəʊˈɒpəɹətɪv/",
      "us": "/koʊˈɑpəɹətɪv/"
    },
    "pos": "adj",
    "rootIds": [
      "op"
    ],
    "cefr": "B2",
    "frequencyRank": 8000,
    "difficulty": 1,
    "gloss": "合作的，乐于配合的；合作社的",
    "decomposition": [
      {
        "form": "co",
        "lemma": "com-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·一起"
      },
      {
        "form": "oper",
        "lemma": "opus",
        "type": "root",
        "lang": "latin",
        "coreImage": "劳动·工作"
      },
      {
        "form": "ative",
        "lemma": "-ativus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "co-(共同) + oper(劳动) + -ative(具有…性质的)：愿意一起干活的 → 合作的、乐于配合的",
    "mnemonic": "cooperate + ive：动词变形容词——乐于配合的租客、合作的同事，都是 cooperative",
    "examples": [
      {
        "en": "The tenant proved cooperative about the inspection, clearing the hallway within an hour.",
        "zh": "检查时这位租客很配合，一小时内就清空了走廊。"
      }
    ],
    "collocations": [
      "a cooperative tenant",
      "a cooperative agreement",
      "remain cooperative"
    ],
    "synonyms": [
      "collaborative",
      "accommodating",
      "willing"
    ],
    "antonyms": [
      "uncooperative",
      "obstructive"
    ],
    "cognates": [
      "cooperate",
      "opera",
      "operator",
      "operetta"
    ],
    "irregularities": [
      "root-teaching-required：cooperative 是 cooperate 的形容词形，-ative 把「一起干活」变成性质——同时带出 cooperative(合作社) 的名词义，一形两用都挂在 op 劳动根下。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cooperative'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|id=willing to cooperate|:af|co-|operative|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/cooperative",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "operator",
    "surface": "operator",
    "ipa": {
      "uk": "/ˈɒpəˌɹeɪtə/",
      "us": "/ˈɑpəˌɹeɪtɚ/"
    },
    "pos": "n",
    "rootIds": [
      "op"
    ],
    "cefr": "B2",
    "frequencyRank": 4500,
    "difficulty": 1,
    "gloss": "操作员，操作者；（电话）接线员",
    "decomposition": [
      {
        "form": "oper",
        "lemma": "opus",
        "type": "root",
        "lang": "latin",
        "coreImage": "劳动·工作"
      },
      {
        "form": "ator",
        "lemma": "-ator",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做…的人或装置"
      }
    ],
    "morphemeGloss": "oper(劳动·操作，opus) + -ator(做…的人或装置)：动手操作机器的人或机器本身 → 操作员、操作装置",
    "mnemonic": "oper(干活) + ator(人 / 器)：接电话的是 operator，执行指令的程序也是 operator——干活的「人或机器」",
    "examples": [
      {
        "en": "The crane operator paused the lift when the wind crossed the safety limit.",
        "zh": "风力超过安全上限时，塔吊操作员停下了吊装作业。"
      }
    ],
    "collocations": [
      "a machine operator",
      "a phone operator",
      "the operator of"
    ],
    "synonyms": [
      "controller",
      "handler",
      "driver"
    ],
    "cognates": [
      "opera",
      "cooperate",
      "cooperative",
      "operetta"
    ],
    "irregularities": [
      "root-teaching-required：operator 把 op「劳动」落到「动手干活的人或装置」上，是 op 根最可触摸的锚点——从它回看 opera(作品) 与 cooperate(一起干)，「劳动」义一以贯之。",
      "施事后缀：-ator 与 -er 同为施事后缀，但 -ator 保留拉丁底层、多用于技术 / 组织语境(operator / navigator / moderator)；-oper- 为 opus, operis 的属格词干，待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'operator'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₃ep-}}\nBorrowed from {{bor|en|la|operātor}}, from {{m|la|operor||work, labour}}. Equivalent to {{suffix|en|operate|-or}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/operator",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "operetta",
    "surface": "operetta",
    "ipa": {
      "uk": "/ɒpəˈɹɛtə/",
      "us": "/ɒpəˈɹɛtə/"
    },
    "pos": "n",
    "rootIds": [
      "op"
    ],
    "cefr": "C1",
    "frequencyRank": 28000,
    "difficulty": 2,
    "gloss": "轻歌剧，小歌剧",
    "decomposition": [
      {
        "form": "oper",
        "lemma": "opus",
        "type": "root",
        "lang": "latin",
        "coreImage": "劳动·作品"
      },
      {
        "form": "etta",
        "lemma": "-etta",
        "type": "suffix",
        "lang": "other",
        "coreImage": "小型…（指小后缀）"
      }
    ],
    "morphemeGloss": "oper(作品，opus) + -etta(指小后缀「小」)：小一号的作品 → 轻歌剧、小歌剧",
    "mnemonic": "oper(a)(歌剧) + etta(小)：比歌剧轻巧、带说白与笑料的「小歌剧」——-etta 是「小」，如 kitchenette 小厨房",
    "examples": [
      {
        "en": "The conservatory staged a bright operetta that had the audience clapping along by the second act.",
        "zh": "音乐学院上演了一部明快的轻歌剧，第二幕观众就跟着打起了拍子。"
      }
    ],
    "collocations": [
      "a comic operetta",
      "a Viennese operetta",
      "stage an operetta"
    ],
    "synonyms": [
      "light opera",
      "comic opera"
    ],
    "cognates": [
      "opera",
      "cooperate",
      "cooperative",
      "operator"
    ],
    "irregularities": [
      "指小后缀：-etta 是意大利语 diminutive，与英语 -ette(kitchenette 小厨房 / cigarette 小雪茄) 同族——operetta = opera(歌剧) + -etta(小)，字面「小歌剧」；-oper- 为 opus, operis 的属格词干，待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'operetta'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|it:operetta|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/operetta",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "export",
    "surface": "export",
    "ipa": {
      "uk": "/ˈɛks.pɔːt/",
      "us": "/ˈɛks.pɔɹt/"
    },
    "pos": "v",
    "rootIds": [
      "port"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "出口，输出",
    "decomposition": [
      {
        "form": "ex",
        "lemma": "ex-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·出"
      },
      {
        "form": "port",
        "lemma": "portare",
        "type": "root",
        "lang": "latin",
        "coreImage": "搬运"
      }
    ],
    "morphemeGloss": "ex-(向外) + port(搬运)：往外搬 → 出口、输出",
    "mnemonic": "ex(出) + port(搬)：港口把货物「往外搬」就是 export——与 import 只差首字母方向",
    "examples": [
      {
        "en": "The region will export most of its olive harvest to northern Europe this autumn.",
        "zh": "今年秋天，该地区会把大部分橄榄收成出口到北欧。"
      }
    ],
    "collocations": [
      "export goods to",
      "export raw materials",
      "free to export"
    ],
    "synonyms": [
      "ship abroad",
      "send out"
    ],
    "antonyms": [
      "import"
    ],
    "cognates": [
      "import",
      "transport",
      "portable",
      "purport"
    ],
    "irregularities": [
      "root-teaching-required：export 是 port「搬运」根最清晰的方向锚点——ex-(向外) + port(搬) 把「出口」变成一幅动作图，import / transport / portable 都能沿这个图展开。",
      "同根反义：export(ex- 向外) 与 import(im- 向内) 是 port 家族唯一一对方向相反的日常词，可并排板书。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'export'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per- (fare)}}\nFrom {{der|en|la|exportare}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/export",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "import",
    "surface": "import",
    "ipa": {
      "uk": "/ˈɪm.pɔːt/",
      "us": "/ˈɪm.pɔɹt/"
    },
    "pos": "v",
    "rootIds": [
      "port"
    ],
    "cefr": "B2",
    "frequencyRank": 4500,
    "difficulty": 1,
    "gloss": "进口，输入",
    "decomposition": [
      {
        "form": "im",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向内·入"
      },
      {
        "form": "port",
        "lemma": "portare",
        "type": "root",
        "lang": "latin",
        "coreImage": "搬运"
      }
    ],
    "morphemeGloss": "im-(in- 向内) + port(搬运)：往里搬 → 进口、输入",
    "mnemonic": "im(in 进) + port(搬)：港口把货「往里搬」就是 import；im- 的双唇音正好像「进」",
    "examples": [
      {
        "en": "The bakery must import most of its flour because the local wheat yield fell again.",
        "zh": "由于本地小麦再次减产，这家面包房不得不进口大部分面粉。"
      }
    ],
    "collocations": [
      "import goods from",
      "import raw materials",
      "forced to import"
    ],
    "synonyms": [
      "bring in",
      "buy abroad"
    ],
    "antonyms": [
      "export"
    ],
    "cognates": [
      "export",
      "transport",
      "portable",
      "purport"
    ],
    "irregularities": [
      "root-teaching-required：import 与 export 构成 port 根的方向双胞胎——im-(向内) / ex-(向外) + port(搬运)，学生记住「搬进 / 搬出」即可同时拿下两个 B2 词。",
      "前缀同化：im- 是 in- 在双唇音 p 前的同化形(in- + port → im·port)，与 immense(im- + mens) 同一规则。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'import'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{inh|en|enm|importen}}, from {{der|en|fro|emporter}}, {{m|fro|importer}}, from {{der|en|la|importō|t=bring in from abroad, import|pos=verb}}, from {{m|la|in||in, at, on; into}} + {{m|la|portō||to carry, bear; convey}}.\n\n====Noun====\n{{wp}}\n{{en-noun|~}}\n\n# {{lb|en|countable}} Something brought in from an exterior source, especially for sale or trade.\n#* {{RQ:en:CNN|author=John Towfighi|title=Copper prices have surged to record highs — and they could jump higher. Here’s why|url=https://www.cnn.com/2025/07/17/investing/copper-prices-us-market-tariffs|date=2025-07-17|passage=Trump’s July 8 announcement of a 50% tariff on copper '''imports''' beginning August 1 sent prices surging 13% in one day, up to a record high of $5.69 per pound.|archiveurl=https://web.archive.org/web/20260430162554/https://www.cnn.com/2025/07/17/investing/copper-prices-us-market-tariffs|archivedate=30 April 2026}}\n# {{lb|en|uncountable}} The practice of importing.\n# {{lb|en|countable|Philippines}} A foreigner playing in a sports league.\n\n=====Synonyms=====\n* {{sense|the practice of importing}} {{l|en|importation}}\n* {{sense|significance}} {{l|en|importancy}}, {{l|en|importance}}, {{l|en|meaning}}, {{l|en|purport}}, {{l|en|significance}}, {{l|en|tenor}}, {{l|en|weight}}\n\n=====Antonyms=====\n* {{antsense|practice of importing}} {{l|en|export}}\n* {{antsense|something brought in from a foreign country}} {{l|en|export}}\n* {{l|en|insignificance}}\n\n=====Derived terms=====\n{{col3|en|invisible import|parallel import|reverse import|antiimport|importless|nonimport|reimport\n}}\n\n=====Translations=====\n{{trans-top|something brought in from a foreign country}}\n* Arabic: {{t|ar|وَارِدَات|p}}\n* Azerbaijani: {{t|az|idxal}}, {{t|az|import}}\n* Bulgarian: {{t+|bg|внос|m}}\n* Catalan: {{t+|ca|importació|f}}\n* Chinese:\n*: Mandarin: {{t|cmn|進口貨}}, {{t+|cmn|舶來品}}, {{t+|cmn|外國貨}}\n* Dutch: {{t+|nl|import}}, {{t+|nl|invoer}}\n* Finnish: {{t|fi|tuontitavara}}, {{t|fi|importti}} {{qualifier|slang}}\n* French: {{t-needed|fr}}\n* German: {{t+|de|Importware|f}}, {{t+|de|Importgut|n}}\n* Greek: {{t+|el|εισαγωγή|f}}\n* Gujarati: {{t|gu|આયાત|m}}\n* Hebrew: {{t|he|ייבוא|m|tr=y'ivu}}\n* Hindi: {{t+|hi|आयात|m}}\n* Hungarian: {{t+|hu|import}}\n* Irish: {{t|ga|iompórtáil}}, {{t|ga|allmhaire|f}}\n* Italian: {{t-needed|it}}\n* Japanese: {{t|ja|輸入品|tr=yunyūhin}}\n* Korean: {{t+|ko|수입품(輸入品)}}\n* Macedonian: {{t|mk|у́воз|m}}\n* Norwegian:\n*: Bokmål: {{t-needed|nb}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|وارِدات}}\n* Polish: {{t+|pl|import|m}}\n* Portuguese: {{t|pt|importados|m-p}}\n* Russian: {{t+|ru|и́мпорт|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|у́воз|m}}, {{t|sh|ѝмпорт|m}}\n*: Latin: {{t+|sh|úvoz|m}}, {{t+|sh|ìmport|m}}\n* Spanish: {{t+|es|importación|f}}\n* Swedish: {{t+|sv|import|c}}, {{t+|sv|införsel|c}}\n* Tajik: {{t|tg|воридот}}\n* Turkish: {{t+|tr|ithal}}\n* Ukrainian: {{t+|uk|і́мпорт|m}}\n* Urdu: {{t+|ur|آیات|m}}\n* Welsh: {{t|cy|mewnforyn|m}}\n{{trans-bottom}}\n\n{{trans-top|practice of importing}}\n* Albanian: {{t+|sq|import|m}}\n* Arabic: {{t|ar|اِسْتِيرَاد|m}}, {{t|ar|تَوْرِيد|m}}\n* Armenian: {{t+|hy|ներմուծում}}\n* Azerbaijani: {{t|az|idxal}}\n* Belarusian: {{t|be|і́мпарт|m}}, {{t|be|уво́з|m}}\n* Bengali: {{t+|bn|আমদানি}}\n* Bulgarian: {{t+|bg|внос|m}}, {{t+|bg|импо́рт|m}}\n* Burmese: {{t+|my|ဝင်ကုန်}}, {{t+|my|သွင်းကုန်}}\n* Catalan: {{t-needed|ca}}\n* Chinese:\n*: Cantonese: {{t|yue|進口}}, {{t|yue|輸入}}\n*: Mandarin: {{t+|cmn|進口}}, {{t+|cmn|輸入}}\n* Czech: {{t+|cs|dovoz|m}}, {{t+|cs|import|m}}\n* Danish: {{t+|da|import|c}}, {{t|da|indførsel|c}}\n* Dutch: {{t+|nl|import}}, {{t+|nl|invoer}}\n* Esperanto: {{t-needed|eo}}\n* Estonian: {{t+|et|import}}\n* Finnish: {{t+|fi|tuonti}}, {{t+|fi|maahantuonti}}\n* French: {{t+|fr|importation|f}}\n* Georgian: {{t|ka|იმპორტი}}\n* German: {{t+|de|Import|m}}, {{t+|de|Einfuhr|f}}\n* Greek: {{t+|el|εισαγωγή|f}}\n* Hebrew: {{t|he|יְבוּא|m|tr=yevú}}\n* Hindi: {{t+|hi|आयात|m}}\n* Hungarian: {{t+|hu|importálás}}, {{t+|hu|behozatal}}, {{t+|hu|import}}\n* Icelandic: {{t+|is|innflutningur|m}}\n* Indonesian: {{t+|id|impor}}\n* Irish: {{t|ga|allmhairiú|m}}, {{t|ga|iompórtáil|f}}\n* Italian: {{t+|it|importazione|f}}\n* Japanese: {{t+|ja|輸入|tr=yunyū}}\n* Kazakh: {{t|kk|импорт}}\n* Khmer: {{t+|km|អាហរ័ណ}}, {{t|km|ការនាំចូល}}\n* Korean: {{t+|ko|수입(輸入)}}\n* Kyrgyz: {{t+|ky|импорт}}\n* Lao: {{t|lo|ການນໍາເຂົ້າ}}\n* Latvian: {{t|lv|imports|m}}\n* Lithuanian: {{t+|lt|importas|m}}\n* Macedonian: {{t|mk|увезу́вање|n}}, {{t|mk|у́воз|m}}, {{t|mk|и́мпорт|m}}\n* Malay: {{t|ms|import}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|импорт}}\n* Norwegian:\n*: Bokmål: {{t|nb|import|m}}\n* Pashto: {{t+|ps|توريد|m|tr=tawrīd}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|وارِدات}}\n* Polish: {{t+|pl|import|m}}, {{t+|pl|przywóz|m}}\n* Portuguese: {{t+|pt|importação|f}}\n* Romanian: {{t+|ro|import|n}}, {{t+|ro|importare|f}}\n* Russian: {{t+|ru|и́мпорт|m}}, {{t+|ru|ввоз|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|у́воз|m}}, {{t|sh|ѝмпорт|m}}\n*: Latin: {{t+|sh|úvoz|m}}, {{t+|sh|ìmport|m}}\n* Slovak: {{t+|sk|dovoz|m}}, {{t|sk|import|m}}\n* Slovene: {{t|sl|uvoz|m}}\n* Spanish: {{t+|es|importación|f}}\n* Swedish: {{t+|sv|import|c}}, {{t+|sv|införsel|c}}\n* Tagalog: {{t-needed|tl}}\n* Tajik: {{t|tg|воридот}}\n* Tatar: {{t|tt|импорт}}\n* Thai: {{t+|th|การนำเข้า}}\n* Turkish: {{t+|tr|ithalat}}\n* Turkmen: {{t|tk|import}}\n* Ukrainian: {{t+|uk|і́мпорт|m}}, {{t+|uk|ввіз|m}}, {{t+|uk|вве́зення|n}}, {{t|uk|імпортува́ння|n}}\n* Urdu: {{t|ur|اِمْپورْٹ}}, {{t|ur|دَر آمَد|f}}, {{t+|ur|آیات|m}}\n* Uyghur: {{t|ug|ئىمپورت}}\n* Uzbek: {{t+|uz|import}}\n* Vietnamese: {{t+|vi|nhập khẩu}}\n* Welsh: {{t+|cy|mewnforio|m}}\n{{trans-bottom}}\n\n{{trans-top|licence for import}}\n* Dutch: {{t+|nl|invoervergunning}}\n* Macedonian: {{t|mk|уво́зница|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|у́возница|f}}\n*: Latin: {{t+|sh|úvoznica|f}}\n{{trans-bottom}}\n\n{{trans-top|significance, importance}}\n* Bulgarian: {{t+|bg|сми́съл|m}}, {{t+|bg|значе́ние|n}}\n* Dutch: {{t+|nl|belang|n}}, {{t+|nl|gewicht|n}}\n* Finnish: {{t+|fi|tärkeys}}, {{t+|fi|merkityksellisyys}}\n* Macedonian: {{t|mk|сми́сла|f}}, {{t|mk|зна́чење|n}}\n* Portuguese: {{t+|pt|importância|f}}, {{t+|pt|significância|f}}\n* Russian: {{t+|ru|смысл|m}}, {{t+|ru|значе́ние|n}}\n* Scottish Gaelic: {{t|gd|susbaint|f}}\n* Spanish: {{t+|es|importancia|f}}, {{t+|es|significado|m}}\n* Swedish: {{t+|sv|vikt|c}}, {{t+|sv|betydelse|c}}\n* Ukrainian: {{t+|uk|зна́чення|n}}\n* Urdu: {{t|ur|اَہْمِیَت|f}}, {{t|ur|مَطْلَب|m}}\n* Welsh: {{t|cy|pwys|m}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To [[bring in|bring (something) in]] from a foreign country, especially for sale or trade.\n#: {{antonyms|en|export}}\n#: {{ux|en|Nauru '''imports''' foods from Australia because phosphate mining destroyed land for farming.}}\n# {{lb|en|transitive|computing}} To [[load]] a file into a software application from another version or system.\n#: {{antonyms|en|export}}\n#: {{ux|en|How can I '''import''' files from older versions of this application?}}\n\n=====Derived terms=====\n{{col|en|nonimported|unimported|nonimporting|unimporting|importability|importee|importin|importome|overimport|reimport\n|importable\n|important\n|importation\n|importer\n}}\n\n=====Translations=====\n{{trans-top|to bring in from a foreign country}}\n* Arabic: {{t|ar|اِسْتَوْرَدَ}}, {{t+|ar|وَرَّدَ}}\n* Armenian: {{t+|hy|ներմուծել}}, {{t+|hy|ներածել}}\n* Asturian: {{t|ast|importar}}\n* Azerbaijani: {{t|az|idxal etmək}}, {{t|az|gətizdirmək}}\n* Belarusian: {{t|be|імпартава́ць|impf|pf}}\n* Bulgarian: {{t+|bg|внасям}}\n* Burmese: {{t+|my|တင်သွင်း}}\n* Catalan: {{t+|ca|importar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|進口|tr=jìnkǒu}}, {{t+|cmn|輸入|tr=shūrù}}\n* Czech: {{t|cs|dovézt}}\n* Danish: {{t+|da|importere}}, {{t|da|indføre}}\n* Dutch: {{t+|nl|invoeren}}, {{t+|nl|importeren}}\n* Esperanto: {{t+|eo|importi}}\n* Estonian: {{t|et|importima}}, ([[sisse]]) [[tooma]]\n* Finnish: {{t|fi|[[tuoda]] ([[maa|maahan]])}}\n* French: {{t+|fr|importer}}\n* Galician: {{t+|gl|importar}}\n* Georgian: {{t|ka|იმპორტირება}}, {{t|ka|აიმპორტირებს}}, {{t|ka|იმპორტირებას უწევს}}\n* German: {{t+|de|importieren}}, {{t+|de|einführen}}\n* Greek: {{t+|el|εισάγω}}\n* Hebrew: {{t|he|ייבא|tr=yibé}}\n* Hindi: {{t|hi|आयात करना}}\n* Hungarian: {{t+|hu|importál}}\n* Icelandic: {{t|is|flytja inn}}\n* Ido: {{t+|io|importacar}}\n* Indonesian: {{t+|id|mengimpor}}\n* Irish: {{t|ga|iompórtáil}}, {{t|ga|allmhairigh}}\n* Italian: {{t+|it|importare}}\n* Japanese: {{t|ja|輸入する|tr=ゆにゅうする, yunyū-suru}}\n* Kazakh: {{t|kk|импорттау}}\n* Khmer: {{t+|km|នាំចូល}}\n* Korean: {{t+|ko|수입하다}}\n* Lao: {{t|lo|ນໍາເຂົ້າ}}\n* Latin: {{t|la|advectō}}\n* Latvian: {{t|lv|importēt}}\n* Lithuanian: {{t|lt|importúoti}}, {{t|lt|įvèžti}}\n* Luxembourgish: {{t|lb|aféieren}}, {{t|lb|importéieren}}\n* Macedonian: {{t|mk|у́везе|pf}}, {{t|mk|уве́зува|impf}}, {{t|mk|вне́се|pf}}, {{t|mk|вне́сува|impf}}\n* Polish: {{t|pl|zapożyczać|impf}}, {{t+|pl|zapożyczyć|pf}}, {{t+|pl|importować|impf}}, {{t+|pl|zaimportować|pf}}\n* Portuguese: {{t+|pt|importar}}\n* Romanian: {{t+|ro|importa}}\n* Russian: {{t+|ru|импорти́ровать|impf|pf}}, {{t+|ru|ввози́ть|impf}}, {{t+|ru|ввезти́|pf}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|увести|pf}}, {{t|sh|увозити|impf}}\n*: Latin: {{t+|sh|ùvesti|pf}}, {{t+|sh|uvòziti|impf}}\n* Slovene: {{t|sl|uvoziti|pf}}, {{t|sl|uvažati|impf}}\n* Spanish: {{t+|es|importar}}\n* Swedish: {{t+|sv|importera}}, {{t+|sv|föra in}}\n* Thai: {{t+|th|นำเข้า}}\n* Ukrainian: {{t|uk|імпортува́ти}}; {{t|uk|уво́зити}}, {{t+|uk|вво́зити|impf}}, {{t|uk|увезти́}}, {{t|uk|ввезти́|pf}}\n* Vietnamese: {{t+|vi|nhập khẩu}} ({{t|vi|入口}}), {{t+|vi|nhập cảng}}\n* Welsh: {{t+|cy|mewnforio}}\n{{trans-bottom}}\n\n{{trans-top|to load files into a computer from another source}}\n* Bulgarian: {{t+|bg|зареждам}}\n* Esperanto: {{t+|eo|importi}}\n* French: {{t+|fr|importer}}\n* Icelandic: {{t|is|flytja inn}}\n* Macedonian: {{t|mk|импорти́ра}}, {{t|mk|вчи́тува}}\n* Māori: {{t|mi|kawe mai}}\n* Polish: {{t+|pl|importować|impf}}, {{t+|pl|zaimportować|pf}}\n* Russian: {{t+|ru|импортировать}}\n* Serbo-Croatian: {{t+|sh|uvoziti|impf}}, {{t+|sh|uvesti|pf}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/import",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "transport",
    "surface": "transport",
    "ipa": {
      "uk": "/tɹænsˈpɔːt/",
      "us": "/tɹɑːnˈspɔːt/"
    },
    "pos": "v",
    "rootIds": [
      "port"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "运输，运送",
    "decomposition": [
      {
        "form": "trans",
        "lemma": "trans-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "横越·从一端到另一端"
      },
      {
        "form": "port",
        "lemma": "portare",
        "type": "root",
        "lang": "latin",
        "coreImage": "搬运"
      }
    ],
    "morphemeGloss": "trans-(横越) + port(搬运)：从一处搬到另一处 → 运输、运送",
    "mnemonic": "trans(横跨，如 transplant 移植) + port(搬)：跨城搬货就是 transport——通勤票上的「公共交通」也是它",
    "examples": [
      {
        "en": "The ferry can transport both passengers and livestock across the strait in forty minutes.",
        "zh": "这艘渡轮能在四十分钟内把乘客和牲畜运过海峡。"
      }
    ],
    "collocations": [
      "transport goods",
      "transport patients to",
      "transport livestock"
    ],
    "synonyms": [
      "carry",
      "convey",
      "haul"
    ],
    "cognates": [
      "export",
      "import",
      "portable",
      "purport"
    ],
    "irregularities": [
      "root-teaching-required：transport 把 port「搬运」接上 trans-(横越)，是 port 根「移动」义最完整的动词——对比 export / import 的内外方向，transport 强调位移本身。",
      "trans- 家族：transport(运输) / transplant(移植) / transatlantic(跨大西洋) 的 trans- 都是「横越」——port 在此仍是「搬」。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'transport'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|tree=1|:inh|enm:transporten<ety:bor<fro:transporter>>|:af<surf>|trans-<id:across, beyond>|port<id:carry>}}\n{{inh+|en|enm|transporten}}, a borrowing from {{der|en|fro|transporter|t=carry or convey across}}, from {{der|en|la|trānsportō|trānsportāre|to carry over, take across, carry, convey, remove, transport}}, from {{af|la|trāns-<id:beyond><t:across, over, to the farther side of>|portō<id:carry><t:to bear, carry, convey, take>|nocat=1}}. {{surf|en|trans-<id:across, beyond><t:beyond, across, through>|port<id:carry><t:to carry, bear, or convey; to bring>}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/transport",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "portable",
    "surface": "portable",
    "ipa": {
      "uk": "/ˈpɔː.(ɹ)tə.bəl/",
      "us": "/ˈpɔɹ.tə.bəl/"
    },
    "pos": "adj",
    "rootIds": [
      "port"
    ],
    "cefr": "B2",
    "frequencyRank": 6500,
    "difficulty": 1,
    "gloss": "便携的，手提的",
    "decomposition": [
      {
        "form": "port",
        "lemma": "portare",
        "type": "root",
        "lang": "latin",
        "coreImage": "搬运"
      },
      {
        "form": "able",
        "lemma": "-abilis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "可…的"
      }
    ],
    "morphemeGloss": "port(搬运) + -able(可…的)：可以搬着走的 → 便携的、手提的",
    "mnemonic": "port(搬) + able(能)：能被搬走的电器就是 portable——充电宝、手提音箱",
    "examples": [
      {
        "en": "The crew switched to a portable generator when the storm cut the main power line.",
        "zh": "风暴切断主电缆后，船员换用了一台便携式发电机。"
      }
    ],
    "collocations": [
      "a portable charger",
      "a portable generator",
      "portable oxygen"
    ],
    "synonyms": [
      "mobile",
      "handheld",
      "easy to carry"
    ],
    "antonyms": [
      "fixed",
      "stationary"
    ],
    "cognates": [
      "export",
      "import",
      "transport",
      "purport"
    ],
    "irregularities": [
      "root-teaching-required：portable 用 port(搬) + -able(可…的) 把词根义直接译成「可搬运的」，是 port 根最易迁移到新词的构词模板——见 portable 即可拆 export / import / transport。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'portable'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per- (fare)}}\nFrom {{inh|en|enm|portable}}, from {{der|en|frm|portable}} and {{der|en|la|portābilis}}.<ref>{{R:OED Online|pos=''adj.'' and ''n.''|noformat=1|id=9466636771}}</ref> {{surf|en|port<id:carry><t:to carry>|-able}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/portable",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "purport",
    "surface": "purport",
    "ipa": {
      "uk": "/pəˈpɔːt/",
      "us": "/pɚˈpɔɹt/"
    },
    "pos": "v",
    "rootIds": [
      "port"
    ],
    "cefr": "C1",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "声称，标榜（未必属实）",
    "decomposition": [
      {
        "form": "pur",
        "lemma": "pro-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向前·把话带出"
      },
      {
        "form": "port",
        "lemma": "portare",
        "type": "root",
        "lang": "latin",
        "coreImage": "搬运·携带"
      }
    ],
    "morphemeGloss": "pur-(pro- 向前、把话带出) + port(携带)：把话「带出来说成」… → 声称、标榜",
    "mnemonic": "pur(pro 带出) + port(携带)：把一份说辞「端出来」——purport to be 声称是，话未必真",
    "examples": [
      {
        "en": "Scammers craft messages that purport to be official notices from your bank.",
        "zh": "骗子会炮制看似来自银行官方通知的信息。"
      }
    ],
    "collocations": [
      "purport to be",
      "purport to come from",
      "purport ignorance"
    ],
    "synonyms": [
      "claim",
      "profess",
      "allege"
    ],
    "cognates": [
      "export",
      "import",
      "transport",
      "portable"
    ],
    "irregularities": [
      "前缀变体：pur- 是 pro- 经古法语的变体(por- / pour-)，与法语 porter「搬运」(< portāre) 复合——purport 字面「向前携带」，即「把某说法带出来讲」，待证据层核验。",
      "词义重心：purport 常暗示「声称但未必为真」——purport to be a doctor 暗含说话人怀疑，比 claim 多一层保留态度。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'purport'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|purporten}}, from {{der|en|xno|purporter}} and {{cog|fro|porporter|t=convey, contain, carry}}, from {{m|fro|pur-|}}, from {{der|en|la|pro||forth}} + {{der|en|fro|porter||carry}}, from {{der|en|la|portō||carry}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/purport",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "portal",
    "surface": "portal",
    "ipa": {
      "uk": "/ˈpɔːtl̩/",
      "us": "/ˈpɔɹtl̩/"
    },
    "pos": "n",
    "rootIds": [
      "porta"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "入口，正门；（网站 / 平台）门户",
    "decomposition": [
      {
        "form": "port",
        "lemma": "porta",
        "type": "root",
        "lang": "latin",
        "coreImage": "门"
      },
      {
        "form": "al",
        "lemma": "-alis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的·场所"
      }
    ],
    "morphemeGloss": "port(门，porta) + -al(-alis …的 / 场所)：门所在的那个位置 → 入口、正门、门户",
    "mnemonic": "port(a)(门) + al：城堡正门是 portal，网站首页入口也是 portal——「门」的抽象化",
    "examples": [
      {
        "en": "Visitors entered through a glass portal that slid open before they reached it.",
        "zh": "访客穿过一道玻璃门进入——他们还没走到，门就滑开了。"
      }
    ],
    "collocations": [
      "the main portal",
      "a customer portal",
      "the portal to"
    ],
    "synonyms": [
      "entrance",
      "gateway",
      "doorway"
    ],
    "cognates": [
      "porter",
      "porch",
      "portcullis",
      "portico"
    ],
    "irregularities": [
      "root-teaching-required：portal 是 porta「门」根唯一的 B2 高频词——先立「门 = 一切出入口」的意象，porter / porch / portico / portcullis 才能挂在同一扇门上。",
      "语义分层：portal 的实体义(正门) 与抽象义(网站门户、行业门户) 同源——数字时代「进门」的动作从石拱门搬到了屏幕首页。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'portal'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per- (fare)}}\nFrom {{inh|en|enm|portal}}, {{m|enm|porttol}}, from {{der|en|fro|portal}} and {{der|en|la-med|portāle}}, from {{m|la|porta}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/portal",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "porter",
    "surface": "porter",
    "ipa": {
      "uk": "/ˈpɔːtə/",
      "us": "/ˈpɔɹtɚ/"
    },
    "pos": "n",
    "rootIds": [
      "porta"
    ],
    "cefr": "B2",
    "frequencyRank": 9500,
    "difficulty": 1,
    "gloss": "门房，看门人",
    "decomposition": [
      {
        "form": "port",
        "lemma": "porta",
        "type": "root",
        "lang": "latin",
        "coreImage": "门"
      },
      {
        "form": "er",
        "lemma": "-arius",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "从事…的人"
      }
    ],
    "morphemeGloss": "port(门，porta) + -er(-arius 从事…的人)：守在门边的人 → 门房、看门人",
    "mnemonic": "port(a)(门) + er(人)：站在门口替你开门、收信的那个人——porter 门房",
    "examples": [
      {
        "en": "The porter of the old apartment block knew every resident by the sound of their footsteps.",
        "zh": "这栋老公寓的门房光听脚步声就能认出每一位住户。"
      }
    ],
    "collocations": [
      "the hall porter",
      "a night porter",
      "porter at the gate"
    ],
    "synonyms": [
      "doorman",
      "gatekeeper",
      "concierge"
    ],
    "cognates": [
      "portal",
      "porch",
      "portcullis",
      "portico"
    ],
    "irregularities": [
      "root-teaching-required：porter 是 porta「门」根的生活锚点——「门边干活的人」直接把 porta 落到一张面孔上，且必须在此与 portāre(搬运) 的 porter(搬运工) 划界。",
      "同形异义按台账分流：本词取门房义(porta 门 + -er 人)，台账 note 已冻结；porter 另有 portāre「搬运」的搬运工义，属 port 根——一个 surface 两根，按 coreImage 各归各家。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porter'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*per- (fare)}}\nFrom {{inh|en|enm|porter}}, {{m|enm|portere}}, {{m|enm|portier}}, borrowed from {{der|en|xno|portour}} and {{der|en|fro|porteor}}, from {{der|en|la-lat|portātor}}, from past participle of {{der|en|la|portō|portāre|t=to carry}}. {{surf|en|port<t:to carry>|-er<id:agent noun>}}.\n\n====Noun====\n{{en-noun}}\n\n# {{senseid|en|luggage-etc}} A person who carries [[luggage]] and related objects; {{lb|en|historically}} one who carried luggage or did [[manual labour]] in the [[transloading]] of [[cargo]].\n#: {{coi|en|goods '''porter'''}}\n#: {{ux|en|By the time I reached the train station I was exhausted, but fortunately there was a '''porter''' waiting.}}\n#* {{RQ:Shakespeare Troilus and Cressida|act=1|scene=2|passage=Achilles! a drayman, a '''porter''', a very camel.}}\n#* {{RQ:Dickens Pickwick Papers|passage=the unsmotherable delight of all the '''porters''' and by - standers}}\n#* {{quote-journal|en|year=1954|month=February|author=Trevor Holloway|title=Canada's Transcontinental Routes|journal=Railway Magazine|page=130|text=The man who carries your luggage at the station is a \"red cap\", not a '''porter'''. The Canadian '''porter''' is the man who makes up the beds in the sleeping cars.}}\n#* {{quote-journal|en|date=1958 February|author=Arthur F. Beckenham|title=A Journey in the Belgian Congo|journal=Railway Magazine|page=125|text=As soon as we had come to a stand in [[Kamina]] Station, a swarm of '''porters''' pushed their way into the compartment to get my luggage. I selected one, and ordered the others out, and then detrained.}}\n#* {{quote-journal|en|date=2022-12-14|author=David Turner|title=The Edwardian Christmas getaway...|journal=RAIL|issue=972|page=35|text=Tips were an important part of '''porters'''' income, and at Christmas passengers felt there was extra pressure to give them - despite some perceiving the level of service to be poor.}}\n# {{senseid|en|ant}}{{lb|en|entomology}} An [[ant]] having the [[specialized]] [[role]] of [[carry]]ing.\n# {{senseid|en|software}}{{lb|en|computing}} One who [[port]]s [[software]] {{gl|makes it usable on another platform}}.\n#* {{quote-book|en|year=1998|author=Michael McMillan|title=Perl from the Ground Up|page=45\n|passage={{...}} useful only if you are a Perl '''porter''' or implementor and you want to check the efficiency of the hashing algorithm.}}\n\n=====Hyponyms=====\n* {{sense|carrier of burdens}} {{l|en|jampani}} {{q|jampan-bearer}}; {{l|en|dandy-wallah}} {{q|dandy-bearer}}, {{l|en|skycap}}\n\n=====Derived terms=====\n{{col|en|Porterfield|porterless|porterlike|porterly|portress|symporter|teleporter|underporter|uniporter\n|rope porter}}\n\n=====Translations=====\n{{trans-top|person who carries luggage}}\n* Arabic: {{t|ar|حَمَّال|m}}\n* Armenian: {{t+|hy|բեռնակիր}}\n* Assamese: {{t|as|ভাৰী}}, {{t|as|কুলি}}, {{t|as|মটীয়া}}\n* Bulgarian: {{t+|bg|носач|m}}\n* Catalan: {{t+|ca|bastaix|m}}, {{t+|ca|mosso|m}}, {{t|ca|portador|m}}\n* Czech: {{t+|cs|nosič|m}}\n* Danish: {{t+|da|porter|c}}, {{t|da|bærer|c}}\n* Dutch: {{t+|nl|kruier|m}}\n* Egyptian: {{t-egy|ẖrj-qnj|h=Xr:r-q:n-i-V19-A1}}\n* Esperanto: {{t+|eo|portisto}}\n* Finnish: {{t+|fi|kantaja}}\n* French: {{t+|fr|porteur|m}}\n* Gallo: {{t|roa-gal|portou|m}}\n* German: {{t+|de|Gepäckträger|m}}\n* Greek: {{t+|el|αχθοφόρος|m}}\n*: Ancient Greek: {{t|grc|σκευόφορος|m}}\n* Hindi: {{t|hi|क़ुली|m}}, {{t+|hi|कुली|m}}, {{t+|hi|वाहक|m}}, {{t+|hi|बैरा|m}}, {{t+|hi|मोटिया|m}}\n* Hungarian: {{t+|hu|hordár}}\n* Irish: {{t|ga|póirtéir|m}}, {{t|ga|aistire|m}} {{qualifier|ecclesiastical}}\n* Italian: {{t+|it|facchino|m}}, {{t|it|bastagio|m}}\n* Korean: {{t|ko|짐꾼}}\n* Kurdish:\n*: Central Kurdish: {{t|ckb|باربەر}}, {{t|ckb|حەماڵ}}\n* Latin: {{t+|la|gerō|m}}, {{t|la|bāiulus|m}}\n* Macedonian: {{t|mk|но́сач|m}}\n* Māori: {{t|mi|kaiamo}}\n* Norman: {{t|nrf|portchi|m}} {{qualifier|Jersey}}, {{t|nrf|porteur|m}} {{qualifier|Jersey}}\n* Norwegian: {{t|no|bærer|m}}\n* Persian: {{t+|fa|بارکش|tr=bâr-keš}}, {{t+|fa|باربر|tr=bâr-bar}}, {{t+|fa|حمال|tr=hammâl}} {{qualifier|archaic}}, {{t|fa|کول‌بر|tr=kul-bar}} {{qualifier|for heavy objects carried on back}}\n* Polish: {{t|pl|numerowy|m-pr}}, {{t+|pl|bagażowy|m-pr}}, {{t+|pl|tragarz|m}}\n* Portuguese: {{t+|pt|carregador|m}}\n* Romanian: {{t+|ro|hamal}}\n* Russian: {{t+|ru|носи́льщик|m}}, {{t+|ru|гру́зчик|m}}\n* Sanskrit: {{t+|sa|वाहक|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|но̀са̄ч|m}}, {{t|sh|носа̀чица|f}}\n*: Latin: {{t+|sh|nòsāč|m}}, {{t+|sh|nosàčica|f}}\n* Spanish: {{t+|es|mozo|m}}, {{t+|es|cargador|m}}, {{t|es|changador|m}}, {{t+|es|changarín|m}}, {{t|es|faquín|m}}, {{t+|es|fardero|m}}, {{t|es|mecapal|m}}, {{t|es|porteador|m}}, {{t|es|soguilla|m}}\n* Swahili: {{t|sw|hamali}}, {{t|sw|hamali|cma}}\n* Swedish: {{t+|sv|bärare|c}}\n* Turkish: {{t+|tr|hamal}}\n*: Ottoman Turkish: {{t|ota|حمال|tr=hammal, hamal}}\n* Urdu: {{t|ur|قلی|m|tr=qulī}}\n* Venetan: {{t|vec|bastàzo|m}}\n* Yiddish: {{t|yi|טרעגער|m}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/porter",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "porch",
    "surface": "porch",
    "ipa": {
      "uk": "/pɔːtʃ/",
      "us": "/pɔɹt͡ʃ/"
    },
    "pos": "n",
    "rootIds": [
      "porta"
    ],
    "cefr": "B2",
    "frequencyRank": 6500,
    "difficulty": 1,
    "gloss": "门廊，有顶入口走道",
    "decomposition": [
      {
        "form": "porch",
        "lemma": "porta",
        "type": "root",
        "lang": "latin",
        "coreImage": "门"
      }
    ],
    "morphemeGloss": "porch(porta 门的英语反射)：门前方带顶的那块过渡空间 → 门廊",
    "mnemonic": "porch 里藏着 porta(门) 的影子：推门出来、还没下台阶的那块带顶地方——porch 门廊",
    "examples": [
      {
        "en": "They painted the porch floor blue and kept the porch swing oiled through the summer.",
        "zh": "他们把门廊地板刷成蓝色，整个夏天都给门廊秋千上油保养。"
      }
    ],
    "collocations": [
      "sit on the porch",
      "a wraparound porch",
      "the front porch"
    ],
    "synonyms": [
      "stoop",
      "veranda",
      "entrance walkway"
    ],
    "cognates": [
      "portal",
      "porter",
      "portcullis",
      "portico"
    ],
    "irregularities": [
      "root-teaching-required：porch 是 porta「门」根的 B2 生活词——由「门廊」这块门前方的空间讲 porta 的家族延伸，学生能把 portico / portal 一并挂到「门的周围」。",
      "音变说明：porch < Middle English porche < Old French porche < Latin porticus < porta(门)——拉丁 -tic- 经法语脱落、词尾转为 -ch，拼写里已不见 -t-，仍属 porta 门家族，待证据层核验；decomposition 以全词为 root 反射，无独立后缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porch'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per- (fare)}}\nFrom {{inh|en|enm|porche}}, from {{der|en|fro|-}}, from {{der|en|la|porticus|t=portico}}. {{doublet|en|portego|portico|porticus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/porch",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "portcullis",
    "surface": "portcullis",
    "ipa": {
      "uk": "/pɔːtˈkʌl.ɪs/",
      "us": "/pɔɹtˈkʌl.ɪs/"
    },
    "pos": "n",
    "rootIds": [
      "porta"
    ],
    "cefr": "C2",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "（城堡）吊闸，闸门",
    "decomposition": [
      {
        "form": "port",
        "lemma": "porta",
        "type": "root",
        "lang": "latin",
        "coreImage": "门"
      },
      {
        "form": "cullis",
        "lemma": "-coleis",
        "type": "suffix",
        "lang": "french",
        "coreImage": "滑落的"
      }
    ],
    "morphemeGloss": "port(门，porta) + -cullis(法语「滑落的」)：可以滑落下来的门 → 城堡吊闸",
    "mnemonic": "port(a)(门) + cullis(滑落)：城门上方那道能「哗」地放下来的铁栅门——portcullis 吊闸",
    "examples": [
      {
        "en": "The reenactors lowered the wooden portcullis just as the attacking party reached the gate.",
        "zh": "扮演攻城的一方刚冲到门前，重演者就放下了木制吊闸。"
      }
    ],
    "collocations": [
      "lower the portcullis",
      "a castle portcullis",
      "the portcullis gate"
    ],
    "synonyms": [
      "sliding gate",
      "grated gate"
    ],
    "cognates": [
      "portal",
      "porter",
      "porch",
      "portico"
    ],
    "irregularities": [
      "复合词源：portcullis 源自 Anglo-Norman porte coleiz「滑落的门」——port- 取 porta(门) 的门义，-coleiz 意为「滑落的」，经法语并入英语；词义核心是「门」，故按 FALLBACK_ROOTS 归 porta 门家族，待证据层核验。",
      "场景限定：portcullis 专指中世纪城堡 / 要塞入口可垂直放下的栅门，现代建筑不用——C2 词靠历史场景记忆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'portcullis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|portcolyse}}, from {{der|en|fro|porte colëice}}, from {{m|fro|porte||door}} + feminine of {{m|fro|colëiz||sliding}}, ultimately from {{der|en|la|colo|colāre}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/portcullis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "portico",
    "surface": "portico",
    "ipa": {
      "uk": "/ˈpɔːtɪkəʊ/",
      "us": "/ˈpɔɹtɪkoʊ/"
    },
    "pos": "n",
    "rootIds": [
      "porta"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "（古典建筑）柱廊，门廊",
    "decomposition": [
      {
        "form": "port",
        "lemma": "porta",
        "type": "root",
        "lang": "latin",
        "coreImage": "门"
      },
      {
        "form": "ico",
        "lemma": "-icum",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "带…的建筑"
      }
    ],
    "morphemeGloss": "port(门，porta) + -ico(-icum 建筑名词)：门前方的柱列建筑 → 柱廊、门廊",
    "mnemonic": "port(a)(门) + ico：神庙正门前那一排柱子撑起的门面——portico 柱廊",
    "examples": [
      {
        "en": "The museum widened its portico so tour groups could shelter from the rain.",
        "zh": "博物馆加宽了柱廊，好让旅游团躲雨。"
      }
    ],
    "collocations": [
      "a columned portico",
      "the temple portico",
      "stand under the portico"
    ],
    "synonyms": [
      "colonnade",
      "covered entrance"
    ],
    "cognates": [
      "portal",
      "porter",
      "porch",
      "portcullis"
    ],
    "irregularities": [
      "词源路径：portico 意大利语 < 拉丁 porticus < porta(门)——-icus 是拉丁形容词 / 场所后缀，port- 仍是「门」，不是 portāre「搬运」。",
      "与 porch 对照：portico(柱廊，C1) 与 porch(门廊，B2) 同指门前方的过渡空间，portico 特指带柱列的古典形制——同一家族、不同规格。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'portico'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per- (fare)}}\nFrom {{bor|en|it|portico}}, from {{der|en|la|porticus||porch}}, from {{m|la|porta||gate}}. {{doublet|en|porch|portego|porticus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/portico",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "append",
    "surface": "append",
    "ipa": {
      "uk": "/əˈpɛnd/",
      "us": "/ʌˈpɛnd/"
    },
    "pos": "v",
    "rootIds": [
      "pend"
    ],
    "cefr": "C1",
    "frequencyRank": 13000,
    "difficulty": 2,
    "gloss": "附加，添加（接到末尾）",
    "decomposition": [
      {
        "form": "ap",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向·朝向"
      },
      {
        "form": "pend",
        "lemma": "pendēre",
        "type": "root",
        "lang": "latin",
        "coreImage": "悬挂"
      }
    ],
    "morphemeGloss": "ap-(ad- 向，双唇音前同化为 ap-) + pend(悬挂)：把一件东西挂到另一件上 → 附加、添加",
    "mnemonic": "ap(ad 向) + pend(挂)：把附页「挂」到正文后面就是 append——文件末尾接上去的那一段",
    "examples": [
      {
        "en": "The editor asked the author to append a note explaining the missing chapter.",
        "zh": "编辑请作者在文末补一段说明，解释缺失的那一章。"
      }
    ],
    "collocations": [
      "append a note to",
      "append data to the file",
      "append a signature"
    ],
    "synonyms": [
      "add",
      "attach",
      "affix"
    ],
    "antonyms": [
      "remove",
      "delete"
    ],
    "cognates": [
      "pendant",
      "depend",
      "pendulum",
      "suspend"
    ],
    "irregularities": [
      "词缀与词尾：ap- 是 ad- 在双唇音 p 前的同化形(ad- + pend → ap·pend，d 脱落、p 承接)；拉丁不定式词尾 -re 未进入英语，英语 append 的词尾 -d 属拉丁动词词干 pend- 本身，故 decomposition 恰为 ap- + pend 两词素（root 形态仍为冻结 form pend、lemma pendēre），待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'append'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:appenden|tree=1}}\n{{root|en|ine-pro|*(s)pend-}}\nFrom {{uder|en|la|appendere||to hang up, suspend on, pay out}}, via {{cog|fro|apendre}}, {{m|fr|appendre}}, via {{inh|en|enm|appenden}}; from {{m|la|ad||on, upon, against}} + {{m|la|pendere||to suspend, hang}}, equivalent to {{prefix|en|ad|pend}}. Compare with {{cog|ang|appenden}}, {{m|ang|apenden||to belong}}. See also {{l|en|pendant}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/append",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pendant",
    "surface": "pendant",
    "ipa": {
      "uk": "/ˈpɛnd(ə)nt/",
      "us": "/ˈpɪ̟nd(ə)nt/"
    },
    "pos": "n",
    "rootIds": [
      "pend"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "坠子，垂饰",
    "decomposition": [
      {
        "form": "pend",
        "lemma": "pendēre",
        "type": "root",
        "lang": "latin",
        "coreImage": "悬挂"
      },
      {
        "form": "ant",
        "lemma": "-ans",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在…的（分词形容词）"
      }
    ],
    "morphemeGloss": "pend(悬挂) + -ant(-ans 正在…的)：正垂挂着的那件东西 → 坠子、垂饰",
    "mnemonic": "pend(挂) + ant：正「挂」在那儿的那件东西——项链垂下来的 pendant，吊灯垂下来的 pendant",
    "examples": [
      {
        "en": "The jeweller set the sapphire in a gold pendant for her birthday.",
        "zh": "珠宝匠把那枚蓝宝石镶成一条金坠子，作为她的生日礼物。"
      }
    ],
    "collocations": [
      "a silver pendant",
      "a pendant lamp",
      "wear a pendant"
    ],
    "synonyms": [
      "charm",
      "drop",
      "hanging ornament"
    ],
    "cognates": [
      "append",
      "depend",
      "pendulum",
      "suspend"
    ],
    "irregularities": [
      "分词名词化：-ant(-ans) 是拉丁现在分词后缀「正在…的」，pendant 字面「正垂挂着的(东西)」，名词化后指垂挂的饰物——吊坠挂在链上、灯罩垂在灯下，都是 pendant，待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pendant'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*(s)pend-}}\nFrom {{der|en|xno|pendaunt}},<ref>{{R:Etymonline}}</ref> {{der|en|frm|-}} {{m|fr|pendant}}, noun use of adjective.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pendant",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "depend",
    "surface": "depend",
    "ipa": {
      "uk": "/dɪˈpɛnd/",
      "us": "/dɪˈpɛnd/"
    },
    "pos": "v",
    "rootIds": [
      "pend"
    ],
    "cefr": "B2",
    "frequencyRank": 2500,
    "difficulty": 2,
    "gloss": "依靠，依赖；（条件、结果）取决于。",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向下"
      },
      {
        "form": "pend",
        "lemma": "pendēre",
        "type": "root",
        "lang": "latin",
        "coreImage": "悬挂"
      }
    ],
    "morphemeGloss": "de-(向下) + pend(挂) → 挂在…之下 → 依附、由…支撑，引申为“依赖、取决于”。",
    "mnemonic": "de(向下) + pend(挂)：把雨伞挂在屋檐下的钉子上——伞的全部重量都「挂在」那颗钉子上，出门你 depend on(依靠) 的就是它",
    "examples": [
      {
        "en": "You can depend on the night train to arrive within five minutes of its scheduled time.",
        "zh": "你可以指望夜班火车在预定时间前后五分钟内到达。"
      }
    ],
    "collocations": [
      "depend on her advice",
      "depend entirely on the weather",
      "a report we all depend on"
    ],
    "synonyms": [
      "rely",
      "count on",
      "rest on"
    ],
    "antonyms": [
      "independent",
      "self-sufficient"
    ],
    "cognates": [
      "append",
      "pendant",
      "pendulum",
      "suspend"
    ],
    "irregularities": [
      "root-teaching-required：depend 是 pend「悬挂」根唯一的 B2 高频动词——先讲 de-(向下) + pend(挂) 给出「挂在…之下」的意象，append / pendant / pendulum / suspend 才有共同抓手；且必须在此与 pend-body(称量·支付) 划界，depend 属悬挂引申义。",
      "词源路径：depend < 中古英语 dependen < 古法语 dependre < 拉丁 dependeō(de- 向下 + pendēre 悬挂)，字面「挂在…之下」，由空间悬垂引申为抽象依附与取决；与 pend-body(pendere 称量·支付) 无关，待证据层 quote 核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'depend'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:dependen<ety:der<fro:dependre<ety:der<la:dependeō>>>>|text=++|tree=1}} In this sense, displaced native {{ncog|ang|hangian||to hang or depend}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/depend",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pendulum",
    "surface": "pendulum",
    "ipa": {
      "uk": "/ˈpɛnd͡ʒʊləm/",
      "us": "/ˈpɛnd͡ʒələm/"
    },
    "pos": "n",
    "rootIds": [
      "pend"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "（钟表的）摆，摆锤",
    "decomposition": [
      {
        "form": "pend",
        "lemma": "pendēre",
        "type": "root",
        "lang": "latin",
        "coreImage": "悬挂"
      },
      {
        "form": "ulum",
        "lemma": "-ulum",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "指小·器具名词"
      }
    ],
    "morphemeGloss": "pend(悬挂) + -ulum(指小·器具名词)：悬挂着摆动的小器具 → 钟摆、摆锤",
    "mnemonic": "pend(挂) + ulum(器)：挂在支架上左右晃的那件东西——落地钟里来回摆的 pendulum",
    "examples": [
      {
        "en": "The longcase clock stopped when its pendulum caught on a loose weight.",
        "zh": "落地钟的摆卡在了松动的重锤上，钟停了。"
      }
    ],
    "collocations": [
      "a clock pendulum",
      "the pendulum swings",
      "a pendulum of opinion"
    ],
    "synonyms": [
      "bob",
      "swing",
      "oscillating weight"
    ],
    "cognates": [
      "append",
      "pendant",
      "depend",
      "suspend"
    ],
    "irregularities": [
      "词尾后缀：-ulum 是拉丁指小·器具名词后缀(如 speculum「观察镜 / 器具」)，pendulum 字面「悬挂着的小器具」——钟摆就是挂在支架上摆动的那件器具；与 pend-body(称量·支付) 无关，待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pendulum'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from the [[neuter]] of {{bor|en|la|pendulus||hanging}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pendulum",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "suspend",
    "surface": "suspend",
    "ipa": {
      "uk": "/səsˈpɛnd/",
      "us": "/səsˈpɛnd/"
    },
    "pos": "v",
    "rootIds": [
      "pend"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "暂停，中止；使悬空",
    "decomposition": [
      {
        "form": "sus",
        "lemma": "sub-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "在下·从下托住"
      },
      {
        "form": "pend",
        "lemma": "pendēre",
        "type": "root",
        "lang": "latin",
        "coreImage": "悬挂"
      }
    ],
    "morphemeGloss": "sus-(sub- 在下、从下托住) + pend(悬挂)：从下面吊住使其悬空 → 暂停，中止；使悬空",
    "mnemonic": "sus(sub 下面) + pend(挂)：把一件事「吊起来」先不处理——suspend the service 暂停服务",
    "examples": [
      {
        "en": "The airline will suspend all flights to the region until the runway is repaired.",
        "zh": "在跑道修好之前，该航空公司会暂停飞往该地区的所有航班。"
      }
    ],
    "collocations": [
      "suspend service",
      "suspend a licence",
      "suspend judgment"
    ],
    "synonyms": [
      "halt",
      "postpone",
      "interrupt"
    ],
    "antonyms": [
      "resume",
      "continue"
    ],
    "cognates": [
      "append",
      "pendant",
      "depend",
      "pendulum"
    ],
    "irregularities": [
      "root-teaching-required：suspend 是 pend「悬挂」根最高频的动词锚点——sus-(sub- 从下吊住) + pend(挂) 把「暂停」变成一幅「吊起来搁置」的动作图，append / depend / pendant / pendulum 都能沿这个图展开；且须与 pend-body(称量·支付) 划界。",
      "前缀同化：sus- 是 sub- 在 p 前的同化形(sub- + pend → sus·pend)，与 suspect(sus- + spect) 同一规则；「使悬空」本义保留在 suspension bridge(悬索桥) 与 suspend a model from the ceiling(把模型吊在天花板下) 中。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'suspend'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*(s)pend-}}\nFrom {{uder|en|fro|sospendre}}, from {{uder|en|la|suspendo|suspendere}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/suspend",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-mania",
    "type": "meaning-mcq",
    "wordIds": [
      "mania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mania",
    "options": [
      "偷窃癖",
      "狂热，痴迷；躁狂（医学）",
      "自大狂，夸大妄想",
      "疯子；狂热分子"
    ],
    "optionWordIds": [
      "kleptomania",
      "mania",
      "megalomania",
      "maniac"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-mania",
    "type": "spell",
    "wordIds": [
      "mania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "狂热，痴迷；躁狂（医学）",
    "rootHint": "man-crazy = 疯狂·狂乱",
    "accepted": [
      "mania"
    ]
  },
  {
    "id": "cloze-man-crazy-mania",
    "type": "cloze",
    "wordIds": [
      "mania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Football fans camped outside the stadium in a _____ that lasted from Friday night until kick-off.",
    "requiredPos": "n",
    "correctWordId": "mania",
    "options": [
      "mania",
      "abduct",
      "immense",
      "manic"
    ]
  },
  {
    "id": "mcq-maniac",
    "type": "meaning-mcq",
    "wordIds": [
      "maniac"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "maniac",
    "options": [
      "偷窃癖",
      "狂躁的；忙乱狂热的",
      "自大狂，夸大妄想",
      "疯子；狂热分子"
    ],
    "optionWordIds": [
      "kleptomania",
      "manic",
      "megalomania",
      "maniac"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-maniac",
    "type": "spell",
    "wordIds": [
      "maniac"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "疯子；狂热分子",
    "rootHint": "man-crazy = 疯狂·狂乱",
    "accepted": [
      "maniac"
    ]
  },
  {
    "id": "cloze-man-crazy-maniac",
    "type": "cloze",
    "wordIds": [
      "maniac"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The _____ behind the wheel treated the school zone like a racetrack and had to be stopped by police.",
    "requiredPos": "n",
    "correctWordId": "maniac",
    "options": [
      "manic",
      "accrescent",
      "construct",
      "maniac"
    ]
  },
  {
    "id": "mcq-manic",
    "type": "meaning-mcq",
    "wordIds": [
      "manic"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "manic",
    "options": [
      "狂热，痴迷；躁狂（医学）",
      "自大狂，夸大妄想",
      "狂躁的；忙乱狂热的",
      "偷窃癖"
    ],
    "optionWordIds": [
      "mania",
      "megalomania",
      "manic",
      "kleptomania"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-manic",
    "type": "spell",
    "wordIds": [
      "manic"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "狂躁的；忙乱狂热的",
    "rootHint": "man-crazy = 疯狂·狂乱",
    "accepted": [
      "manic"
    ]
  },
  {
    "id": "cloze-man-crazy-manic",
    "type": "cloze",
    "wordIds": [
      "manic"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before the deadline she worked in a _____ rush, answering messages at two in the morning.",
    "requiredPos": "adj",
    "correctWordId": "manic",
    "options": [
      "maniac",
      "mania",
      "megalomania",
      "manic"
    ]
  },
  {
    "id": "mcq-megalomania",
    "type": "meaning-mcq",
    "wordIds": [
      "megalomania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "megalomania",
    "options": [
      "疯子；狂热分子",
      "偷窃癖",
      "狂热，痴迷；躁狂（医学）",
      "自大狂，夸大妄想"
    ],
    "optionWordIds": [
      "maniac",
      "kleptomania",
      "mania",
      "megalomania"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-megalomania",
    "type": "spell",
    "wordIds": [
      "megalomania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "自大狂，夸大妄想",
    "rootHint": "man-crazy = 疯狂·狂乱",
    "accepted": [
      "megalomania"
    ]
  },
  {
    "id": "cloze-man-crazy-megalomania",
    "type": "cloze",
    "wordIds": [
      "megalomania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The director's _____ showed in every decision: nothing was too grand, no budget too large.",
    "requiredPos": "n",
    "correctWordId": "megalomania",
    "options": [
      "interplanetary",
      "volplane",
      "manic",
      "megalomania"
    ]
  },
  {
    "id": "mcq-kleptomania",
    "type": "meaning-mcq",
    "wordIds": [
      "kleptomania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "kleptomania",
    "options": [
      "偷窃癖",
      "自大狂，夸大妄想",
      "狂热，痴迷；躁狂（医学）",
      "狂躁的；忙乱狂热的"
    ],
    "optionWordIds": [
      "kleptomania",
      "megalomania",
      "mania",
      "manic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-kleptomania",
    "type": "spell",
    "wordIds": [
      "kleptomania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "偷窃癖",
    "rootHint": "man-crazy = 疯狂·狂乱",
    "accepted": [
      "kleptomania"
    ]
  },
  {
    "id": "cloze-man-crazy-kleptomania",
    "type": "cloze",
    "wordIds": [
      "kleptomania"
    ],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The judge ordered counseling for the teenager, whose shoplifting was diagnosed as _____ rather than need.",
    "requiredPos": "n",
    "correctWordId": "kleptomania",
    "options": [
      "kleptomania",
      "manic",
      "accresce",
      "normative"
    ]
  },
  {
    "id": "mm-man-crazy",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "man-crazy"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-crazy' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "man-crazy",
    "options": [
      "疯狂·狂乱",
      "做·制造",
      "观察",
      "流淌·漫溢"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-opera",
    "type": "meaning-mcq",
    "wordIds": [
      "opera"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "opera",
    "options": [
      "合作的，乐于配合的；合作社的",
      "歌剧；歌剧演出",
      "合作，协作",
      "轻歌剧，小歌剧"
    ],
    "optionWordIds": [
      "cooperative",
      "opera",
      "cooperate",
      "operetta"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-opera",
    "type": "spell",
    "wordIds": [
      "opera"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "歌剧；歌剧演出",
    "rootHint": "op = 劳动",
    "accepted": [
      "opera"
    ]
  },
  {
    "id": "cloze-op-opera",
    "type": "cloze",
    "wordIds": [
      "opera"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For their anniversary they booked a balcony seat at the _____ and stayed for the whole five hours.",
    "requiredPos": "n",
    "correctWordId": "opera",
    "options": [
      "cooperate",
      "cooperative",
      "suspect",
      "opera"
    ]
  },
  {
    "id": "mcq-cooperate",
    "type": "meaning-mcq",
    "wordIds": [
      "cooperate"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cooperate",
    "options": [
      "合作，协作",
      "轻歌剧，小歌剧",
      "歌剧；歌剧演出",
      "操作员，操作者；（电话）接线员"
    ],
    "optionWordIds": [
      "cooperate",
      "operetta",
      "opera",
      "operator"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-cooperate",
    "type": "spell",
    "wordIds": [
      "cooperate"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "合作，协作",
    "rootHint": "op = 劳动",
    "accepted": [
      "cooperate"
    ]
  },
  {
    "id": "cloze-op-cooperate",
    "type": "cloze",
    "wordIds": [
      "cooperate"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Police urged anyone with footage of the crash to _____ with the ongoing investigation.",
    "requiredPos": "v",
    "correctWordId": "cooperate",
    "options": [
      "cooperative",
      "opera",
      "cooperate",
      "operator"
    ]
  },
  {
    "id": "mcq-cooperative",
    "type": "meaning-mcq",
    "wordIds": [
      "cooperative"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cooperative",
    "options": [
      "歌剧；歌剧演出",
      "轻歌剧，小歌剧",
      "合作，协作",
      "合作的，乐于配合的；合作社的"
    ],
    "optionWordIds": [
      "opera",
      "operetta",
      "cooperate",
      "cooperative"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-cooperative",
    "type": "spell",
    "wordIds": [
      "cooperative"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "合作的，乐于配合的；合作社的",
    "rootHint": "op = 劳动",
    "accepted": [
      "cooperative"
    ]
  },
  {
    "id": "cloze-op-cooperative",
    "type": "cloze",
    "wordIds": [
      "cooperative"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The landlord praised the _____ tenants who moved their bikes without being asked twice.",
    "requiredPos": "adj",
    "correctWordId": "cooperative",
    "options": [
      "cooperative",
      "operetta",
      "operator",
      "cooperate"
    ]
  },
  {
    "id": "mcq-operator",
    "type": "meaning-mcq",
    "wordIds": [
      "operator"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "operator",
    "options": [
      "歌剧；歌剧演出",
      "合作的，乐于配合的；合作社的",
      "操作员，操作者；（电话）接线员",
      "合作，协作"
    ],
    "optionWordIds": [
      "opera",
      "cooperative",
      "operator",
      "cooperate"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-operator",
    "type": "spell",
    "wordIds": [
      "operator"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "操作员，操作者；（电话）接线员",
    "rootHint": "op = 劳动",
    "accepted": [
      "operator"
    ]
  },
  {
    "id": "cloze-op-operator",
    "type": "cloze",
    "wordIds": [
      "operator"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The crane _____ signalled the driver to stop when the load began to swing in the crosswind.",
    "requiredPos": "n",
    "correctWordId": "operator",
    "options": [
      "cooperative",
      "paternal",
      "cooperate",
      "operator"
    ]
  },
  {
    "id": "mcq-operetta",
    "type": "meaning-mcq",
    "wordIds": [
      "operetta"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "operetta",
    "options": [
      "合作的，乐于配合的；合作社的",
      "轻歌剧，小歌剧",
      "歌剧；歌剧演出",
      "操作员，操作者；（电话）接线员"
    ],
    "optionWordIds": [
      "cooperative",
      "operetta",
      "opera",
      "operator"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-operetta",
    "type": "spell",
    "wordIds": [
      "operetta"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "轻歌剧，小歌剧",
    "rootHint": "op = 劳动",
    "accepted": [
      "operetta"
    ]
  },
  {
    "id": "cloze-op-operetta",
    "type": "cloze",
    "wordIds": [
      "operetta"
    ],
    "rootIds": [
      "op"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The student society staged a comic _____ in the assembly hall and sold out all three nights.",
    "requiredPos": "n",
    "correctWordId": "operetta",
    "options": [
      "primary",
      "operetta",
      "cooperate",
      "cooperative"
    ]
  },
  {
    "id": "mm-op",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "op"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'op' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "op",
    "options": [
      "侧身·旁侧",
      "劳动",
      "意志·心愿",
      "书写·描画"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-export",
    "type": "meaning-mcq",
    "wordIds": [
      "export"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "export",
    "options": [
      "出口，输出",
      "运输，运送",
      "进口，输入",
      "便携的，手提的"
    ],
    "optionWordIds": [
      "export",
      "transport",
      "import",
      "portable"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-export",
    "type": "spell",
    "wordIds": [
      "export"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "出口，输出",
    "rootHint": "port = 搬运",
    "accepted": [
      "export"
    ]
  },
  {
    "id": "cloze-port-export",
    "type": "cloze",
    "wordIds": [
      "export"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The valley will _____ most of its almonds to processors abroad before the first frost.",
    "requiredPos": "v",
    "correctWordId": "export",
    "options": [
      "dementia",
      "portable",
      "construction",
      "export"
    ]
  },
  {
    "id": "mcq-import",
    "type": "meaning-mcq",
    "wordIds": [
      "import"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "import",
    "options": [
      "运输，运送",
      "进口，输入",
      "出口，输出",
      "声称，标榜（未必属实）"
    ],
    "optionWordIds": [
      "transport",
      "import",
      "export",
      "purport"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-import",
    "type": "spell",
    "wordIds": [
      "import"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "进口，输入",
    "rootHint": "port = 搬运",
    "accepted": [
      "import"
    ]
  },
  {
    "id": "cloze-port-import",
    "type": "cloze",
    "wordIds": [
      "import"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Because local barley is scarce, the brewery has to _____ grain from two neighbouring countries.",
    "requiredPos": "v",
    "correctWordId": "import",
    "options": [
      "structure",
      "import",
      "scope",
      "portable"
    ]
  },
  {
    "id": "mcq-transport",
    "type": "meaning-mcq",
    "wordIds": [
      "transport"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "transport",
    "options": [
      "便携的，手提的",
      "运输，运送",
      "进口，输入",
      "声称，标榜（未必属实）"
    ],
    "optionWordIds": [
      "portable",
      "transport",
      "import",
      "purport"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-transport",
    "type": "spell",
    "wordIds": [
      "transport"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "运输，运送",
    "rootHint": "port = 搬运",
    "accepted": [
      "transport"
    ]
  },
  {
    "id": "cloze-port-transport",
    "type": "cloze",
    "wordIds": [
      "transport"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new tunnel lets emergency vehicles _____ patients to the city hospital in under twenty minutes.",
    "requiredPos": "v",
    "correctWordId": "transport",
    "options": [
      "transport",
      "supernumerary",
      "antibiotic",
      "portable"
    ]
  },
  {
    "id": "mcq-portable",
    "type": "meaning-mcq",
    "wordIds": [
      "portable"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "portable",
    "options": [
      "声称，标榜（未必属实）",
      "出口，输出",
      "便携的，手提的",
      "进口，输入"
    ],
    "optionWordIds": [
      "purport",
      "export",
      "portable",
      "import"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-portable",
    "type": "spell",
    "wordIds": [
      "portable"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "便携的，手提的",
    "rootHint": "port = 搬运",
    "accepted": [
      "portable"
    ]
  },
  {
    "id": "cloze-port-portable",
    "type": "cloze",
    "wordIds": [
      "portable"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The paramedics grabbed the _____ oxygen cylinder and ran up the six flights of stairs.",
    "requiredPos": "adj",
    "correctWordId": "portable",
    "options": [
      "import",
      "purport",
      "portable",
      "export"
    ]
  },
  {
    "id": "mcq-purport",
    "type": "meaning-mcq",
    "wordIds": [
      "purport"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "purport",
    "options": [
      "进口，输入",
      "声称，标榜（未必属实）",
      "便携的，手提的",
      "运输，运送"
    ],
    "optionWordIds": [
      "import",
      "purport",
      "portable",
      "transport"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-purport",
    "type": "spell",
    "wordIds": [
      "purport"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "声称，标榜（未必属实）",
    "rootHint": "port = 搬运",
    "accepted": [
      "purport"
    ]
  },
  {
    "id": "cloze-port-purport",
    "type": "cloze",
    "wordIds": [
      "purport"
    ],
    "rootIds": [
      "port"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The document _____ to be a signed treaty, but the seal belonged to a museum gift shop.",
    "requiredPos": "v",
    "correctWordId": "purport",
    "options": [
      "portable",
      "orthographic",
      "sinecure",
      "purport"
    ]
  },
  {
    "id": "mm-port",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "port"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'port' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "port",
    "options": [
      "搬运",
      "建造·筑成",
      "重来·反复",
      "排尿·尿"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-portal",
    "type": "meaning-mcq",
    "wordIds": [
      "portal"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "portal",
    "options": [
      "（城堡）吊闸，闸门",
      "门廊，有顶入口走道",
      "入口，正门；（网站 / 平台）门户",
      "（古典建筑）柱廊，门廊"
    ],
    "optionWordIds": [
      "portcullis",
      "porch",
      "portal",
      "portico"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-portal",
    "type": "spell",
    "wordIds": [
      "portal"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "入口，正门；（网站 / 平台）门户",
    "rootHint": "porta = 门",
    "accepted": [
      "portal"
    ]
  },
  {
    "id": "cloze-porta-portal",
    "type": "cloze",
    "wordIds": [
      "portal"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Shoppers now enter the mall through a revolving _____ on the east side instead of the old doors.",
    "requiredPos": "n",
    "correctWordId": "portal",
    "options": [
      "ad hominem",
      "portal",
      "trophic",
      "circumspect"
    ]
  },
  {
    "id": "mcq-porter",
    "type": "meaning-mcq",
    "wordIds": [
      "porter"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "porter",
    "options": [
      "（古典建筑）柱廊，门廊",
      "门房，看门人",
      "（城堡）吊闸，闸门",
      "门廊，有顶入口走道"
    ],
    "optionWordIds": [
      "portico",
      "porter",
      "portcullis",
      "porch"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-porter",
    "type": "spell",
    "wordIds": [
      "porter"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "门房，看门人",
    "rootHint": "porta = 门",
    "accepted": [
      "porter"
    ]
  },
  {
    "id": "cloze-porta-porter",
    "type": "cloze",
    "wordIds": [
      "porter"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The night _____ unlocked the side entrance for the guests who had missed the last shuttle.",
    "requiredPos": "n",
    "correctWordId": "porter",
    "options": [
      "primary",
      "porter",
      "loquacious",
      "formulate"
    ]
  },
  {
    "id": "mcq-porch",
    "type": "meaning-mcq",
    "wordIds": [
      "porch"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "porch",
    "options": [
      "（城堡）吊闸，闸门",
      "（古典建筑）柱廊，门廊",
      "入口，正门；（网站 / 平台）门户",
      "门廊，有顶入口走道"
    ],
    "optionWordIds": [
      "portcullis",
      "portico",
      "portal",
      "porch"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-porch",
    "type": "spell",
    "wordIds": [
      "porch"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "门廊，有顶入口走道",
    "rootHint": "porta = 门",
    "accepted": [
      "porch"
    ]
  },
  {
    "id": "cloze-porta-porch",
    "type": "cloze",
    "wordIds": [
      "porch"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The surveyor noted that the west-facing _____ collected rainwater and needed new boards before winter.",
    "requiredPos": "n",
    "correctWordId": "porch",
    "options": [
      "versatile",
      "porch",
      "noble",
      "orthotic"
    ]
  },
  {
    "id": "mcq-portcullis",
    "type": "meaning-mcq",
    "wordIds": [
      "portcullis"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "portcullis",
    "options": [
      "门房，看门人",
      "（城堡）吊闸，闸门",
      "门廊，有顶入口走道",
      "（古典建筑）柱廊，门廊"
    ],
    "optionWordIds": [
      "porter",
      "portcullis",
      "porch",
      "portico"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-portcullis",
    "type": "spell",
    "wordIds": [
      "portcullis"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（城堡）吊闸，闸门",
    "rootHint": "porta = 门",
    "accepted": [
      "portcullis"
    ]
  },
  {
    "id": "cloze-porta-portcullis",
    "type": "cloze",
    "wordIds": [
      "portcullis"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "During the reenactment, the guard cranked the iron _____ down to show how the gate once worked.",
    "requiredPos": "n",
    "correctWordId": "portcullis",
    "options": [
      "conduct",
      "portcullis",
      "suspect",
      "terrific"
    ]
  },
  {
    "id": "mcq-portico",
    "type": "meaning-mcq",
    "wordIds": [
      "portico"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "portico",
    "options": [
      "（古典建筑）柱廊，门廊",
      "（城堡）吊闸，闸门",
      "门房，看门人",
      "门廊，有顶入口走道"
    ],
    "optionWordIds": [
      "portico",
      "portcullis",
      "porter",
      "porch"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-portico",
    "type": "spell",
    "wordIds": [
      "portico"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（古典建筑）柱廊，门廊",
    "rootHint": "porta = 门",
    "accepted": [
      "portico"
    ]
  },
  {
    "id": "cloze-porta-portico",
    "type": "cloze",
    "wordIds": [
      "portico"
    ],
    "rootIds": [
      "porta"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Tour groups gather under the marble _____ to avoid the midday sun before entering the museum.",
    "requiredPos": "n",
    "correctWordId": "portico",
    "options": [
      "conduct",
      "cognizant",
      "portico",
      "maneuver"
    ]
  },
  {
    "id": "mm-porta",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "porta"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'porta' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "porta",
    "options": [
      "滚动·旋绕",
      "人类·众人",
      "薄层·层片",
      "门"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-append",
    "type": "meaning-mcq",
    "wordIds": [
      "append"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "append",
    "options": [
      "附加，添加（接到末尾）",
      "暂停，中止；使悬空",
      "坠子，垂饰",
      "依靠，依赖；（条件、结果）取决于。"
    ],
    "optionWordIds": [
      "append",
      "suspend",
      "pendant",
      "depend"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-append",
    "type": "spell",
    "wordIds": [
      "append"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "附加，添加（接到末尾）",
    "rootHint": "pend = 悬挂",
    "accepted": [
      "append"
    ]
  },
  {
    "id": "cloze-pend-append",
    "type": "cloze",
    "wordIds": [
      "append"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before sending the report, she chose to _____ an appendix listing every source she had cited.",
    "requiredPos": "v",
    "correctWordId": "append",
    "options": [
      "append",
      "nominal",
      "pendant",
      "pendulum"
    ]
  },
  {
    "id": "mcq-pendant",
    "type": "meaning-mcq",
    "wordIds": [
      "pendant"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pendant",
    "options": [
      "依靠，依赖；（条件、结果）取决于。",
      "（钟表的）摆，摆锤",
      "暂停，中止；使悬空",
      "坠子，垂饰"
    ],
    "optionWordIds": [
      "depend",
      "pendulum",
      "suspend",
      "pendant"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-pendant",
    "type": "spell",
    "wordIds": [
      "pendant"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "坠子，垂饰",
    "rootHint": "pend = 悬挂",
    "accepted": [
      "pendant"
    ]
  },
  {
    "id": "cloze-pend-pendant",
    "type": "cloze",
    "wordIds": [
      "pendant"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The gift shop sold a silver _____ in the shape of a compass to travellers passing through.",
    "requiredPos": "n",
    "correctWordId": "pendant",
    "options": [
      "pendant",
      "depend",
      "append",
      "suspend"
    ]
  },
  {
    "id": "mcq-depend",
    "type": "meaning-mcq",
    "wordIds": [
      "depend"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "depend",
    "options": [
      "附加，添加（接到末尾）",
      "暂停，中止；使悬空",
      "（钟表的）摆，摆锤",
      "依靠，依赖；（条件、结果）取决于。"
    ],
    "optionWordIds": [
      "append",
      "suspend",
      "pendulum",
      "depend"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-depend",
    "type": "spell",
    "wordIds": [
      "depend"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "依靠，依赖；（条件、结果）取决于。",
    "rootHint": "pend = 悬挂",
    "accepted": [
      "depend"
    ]
  },
  {
    "id": "cloze-pend-depend",
    "type": "cloze",
    "wordIds": [
      "depend"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Whether the bridge reopens on schedule will _____ entirely on how quickly the crews clear the landslide.",
    "requiredPos": "v",
    "correctWordId": "depend",
    "options": [
      "immanent",
      "pendant",
      "pendulum",
      "depend"
    ]
  },
  {
    "id": "mcq-pendulum",
    "type": "meaning-mcq",
    "wordIds": [
      "pendulum"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pendulum",
    "options": [
      "附加，添加（接到末尾）",
      "暂停，中止；使悬空",
      "依靠，依赖；（条件、结果）取决于。",
      "（钟表的）摆，摆锤"
    ],
    "optionWordIds": [
      "append",
      "suspend",
      "depend",
      "pendulum"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-pendulum",
    "type": "spell",
    "wordIds": [
      "pendulum"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（钟表的）摆，摆锤",
    "rootHint": "pend = 悬挂",
    "accepted": [
      "pendulum"
    ]
  },
  {
    "id": "cloze-pend-pendulum",
    "type": "cloze",
    "wordIds": [
      "pendulum"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The old hall clock began to keep perfect time again once the clockmaker realigned its _____.",
    "requiredPos": "n",
    "correctWordId": "pendulum",
    "options": [
      "append",
      "suspend",
      "pendulum",
      "depend"
    ]
  },
  {
    "id": "mcq-suspend",
    "type": "meaning-mcq",
    "wordIds": [
      "suspend"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "suspend",
    "options": [
      "依靠，依赖；（条件、结果）取决于。",
      "附加，添加（接到末尾）",
      "坠子，垂饰",
      "暂停，中止；使悬空"
    ],
    "optionWordIds": [
      "depend",
      "append",
      "pendant",
      "suspend"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-suspend",
    "type": "spell",
    "wordIds": [
      "suspend"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "暂停，中止；使悬空",
    "rootHint": "pend = 悬挂",
    "accepted": [
      "suspend"
    ]
  },
  {
    "id": "cloze-pend-suspend",
    "type": "cloze",
    "wordIds": [
      "suspend"
    ],
    "rootIds": [
      "pend"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The school chose to _____ the coach for two matches after the fight broke out during practice.",
    "requiredPos": "v",
    "correctWordId": "suspend",
    "options": [
      "fibroblast",
      "suspend",
      "pendant",
      "pendulum"
    ]
  },
  {
    "id": "mm-pend",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "pend"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pend' group-06"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pend",
    "options": [
      "心智",
      "光·照亮",
      "悬挂",
      "耕作·栖居"
    ],
    "correctIndex": 2
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-man-crazy-mania",
    "translation": "球迷们周五晚上就在体育场外露营，这种狂热一直持续到开球。",
    "explanation": "空在冠词 a 之后、that 定语从句之前作中心名词，需要名词；camped outside the stadium from Friday night until kick-off(从周五晚露营到开球) 描述的是一群人停不下来的投入状态。mani(疯狂) + -ia(状态名词)：停不下来的狂热即 mania。maniac 指「人」、manic 是形容词，词性不符；obsession(痴迷) 也可作名词但偏单人的内心执念，句中是群体外放的狂热，且本题考 mani 词根，故选 mania。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-man-crazy-maniac",
    "translation": "那个开车的人把学校路段当赛车场，最后不得不出动警察拦下。",
    "explanation": "空在 The 之后、behind the wheel(在驾驶座上) 之前作主语中心词，需要指人的名词；treated the school zone like a racetrack(把学区当赛道) 与 had to be stopped by police(被警察拦下) 说明这是个开车不顾死活的人。mani(疯狂) + -ac(-iacus …的人)：疯狂的人即 maniac。mania 是「状态」名词、不指人，manic 是形容词，词性不符；driver(司机) 语义过泛、不含疯狂义，故选 maniac。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-man-crazy-manic",
    "translation": "截止日期前她一阵疯狂赶工，凌晨两点还在回消息。",
    "explanation": "空在 a 与 rush(一阵…) 之间作定语，需要形容词；answering messages at two in the morning(凌晨两点还在回消息) 描述的是停不下来、近乎失控的忙碌状态。mani(疯狂) + -c(-ikos …的)：带疯狂劲头的即 manic。maniac 是名词、词性不符，mania 是名词、不能修饰 rush；frantic(慌乱的) 偏焦虑慌张，句中是高强度推进而非慌乱，故选 manic。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-man-crazy-megalomania",
    "translation": "导演的自大狂体现在每一个决定里：没有哪件事不够宏大，没有哪笔预算太大。",
    "explanation": "空在 The director’s 之后作中心名词，需要名词；nothing was too grand, no budget too large(事事求大、预算不设上限) 是「觉得自己无所不能」的典型表现。megalo-(巨大) + mania(疯狂)：觉得自己无比强大的疯狂即 megalomania。mania 泛指狂热、不含「自大」义；vanity(虚荣) 指在意他人评价、与预算决策无关；ego(自我) 语义过宽，故选 megalomania。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-man-crazy-kleptomania",
    "translation": "法官命令这名少年接受心理咨询——他的入店行窃被诊断为偷窃癖，而非出于需求。",
    "explanation": "空在 diagnosed as(被诊断为) 之后作表语，需要名词；rather than need(而非出于需要) 把行为归因指向一种冲动性障碍。klepto-(偷窃) + mania(停不下来的冲动)：控制不住的偷窃冲动即 kleptomania。theft(盗窃) 是行为本身、不是诊断名；poverty(贫困) 与 rather than need 的排除语义冲突；megalomania(自大狂) 与 shoplifting(入店行窃) 无关，故选 kleptomania。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-op-opera",
    "translation": "为庆祝结婚纪念日，他们订了歌剧院楼座的座位，整场五小时看完。",
    "explanation": "空在 the 之后、and stayed 之前，是 at 的宾语中心词，需要表示场所 / 活动的名词；balcony seat(楼座座位) 与 five hours(五小时) 是歌剧演出的典型特征。op(作品，opus) + -era(复数名词化石)：被搬上舞台的作品即 opera。theatre(剧院) 只是建筑、不含演出内容；concert(音乐会) 通常更短且无楼座传统；musical(音乐剧) 对白多于唱段，故选 opera。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-op-cooperate",
    "translation": "警方敦促任何有车祸影像的人配合正在进行的调查。",
    "explanation": "空在 urged anyone ... to 之后作动词原形，后接 with the ongoing investigation(配合调查)；police(警方) 与 footage(影像) 说明缺的是「共同出力」这一动作。co-(共同) + oper(劳动) + -ate(动词)：一起干活即 cooperate。collaborate(协作) 多用于共同创作 / 研究、与警方调查搭配弱；comply(服从) 指遵守要求、不含主动提供线索；assist(协助) 语义可通但不体现「共同劳动」的构词，故选 cooperate。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-op-cooperative",
    "translation": "房东称赞那些不用催第二遍就挪走自行车的配合住户。",
    "explanation": "空在 praised the 与 tenants(租客) 之间作定语，需要形容词；moved their bikes without being asked twice(不用催第二遍就挪车) 描述的是愿意配合的做事态度。co-(共同) + oper(劳动) + -ative(具有…性质的)：愿意一起出力的即 cooperative。obedient(顺从的) 含被动服从义、语境是主动配合；tidy(整洁的) 只关物品摆放；patient(耐心的) 不修饰「挪车」这一行为，故选 cooperative。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-op-operator",
    "translation": "塔吊操作员示意司机停下，因为吊载物开始在侧风中摆动。",
    "explanation": "空在 The crane 之后作中心名词，与 signalled the driver to stop(示意司机停下) 构成主谓，需要指人的名词；the load began to swing in the crosswind(吊载在侧风中摆动) 点明这是工地起重场景。oper(劳动·操作，opus) + -ator(做…的人)：操作机器的人即 operator。driver(司机) 在本句已被指代、是另一个人；worker(工人) 语义过泛、不含「操控吊车」义；observer(观察员) 不发指令，故选 operator。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-op-operetta",
    "translation": "学生社团在礼堂上演了一部滑稽轻歌剧，三个晚上全部售罄。",
    "explanation": "空在 a comic 之后作宾语中心词，需要名词；staged(上演) 与 sold out all three nights(三晚售罄) 说明这是一部完整舞台作品。oper(作品，opus) + -etta(指小后缀「小」)：小一号的歌剧即 operetta。opera(歌剧) 缺 comic(诙谐) 与小型制作的指向；play(话剧) 以对白为主、不含唱段；revue(时事讽刺剧) 由短段串成、无完整剧情，故选 operetta。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-port-export",
    "translation": "霜冻前，这个山谷会把大部分杏仁出口给海外的加工商。",
    "explanation": "空在 will 之后作动词原形，后接 most of its almonds(大部分杏仁) 与 to processors abroad(给海外加工商)，描述货物向外流动。ex-(向外) + port(搬运)：往外搬即 export。sell(出售) 可搭配但不体现「运往国外」；ship(装运) 强调运输方式而非跨境交易；deliver(递送) 指本地交付，故选 export。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-port-import",
    "translation": "由于本地大麦短缺，这家酿酒厂不得不从两个邻国进口谷物。",
    "explanation": "空在 has to 之后作动词原形，后接 grain(谷物) 与 from two neighbouring countries(来自两个邻国)，描述货物从外地进入。im-(in- 向内) + port(搬运)：往里搬即 import。buy(购买) 不含跨境运输义；source(采购) 偏供应商选择、不强调搬运；export(出口) 方向相反，故选 import。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-port-transport",
    "translation": "新隧道让急救车辆能在二十分钟内把病人运送到市医院。",
    "explanation": "空在 lets emergency vehicles 之后作动词原形(使役结构 lets sb do)，后接 patients(病人) 与 to the city hospital(到市医院)，描述从一处到另一处的移动。trans-(横越) + port(搬运)：从一地搬到另一地即 transport。carry(运送) 不含长距离 / 跨区域义；drive(驾驶) 需司机亲自驾车、vehicles 已是主语；deliver(递送) 多用于货物，故选 transport。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-port-portable",
    "translation": "急救人员抓起便携式氧气瓶，冲上了六层楼梯。",
    "explanation": "空在 grabbed the 与 oxygen cylinder(氧气瓶) 之间作定语，需要形容词；ran up the six flights of stairs(冲上六层楼) 要求这个氧气瓶能被单人携带移动。port(搬运) + -able(可…的)：可搬着走的即 portable。mobile(可移动的) 多指车辆 / 设备整体可行驶；lightweight(轻量的) 只说重量、不保证可携；fixed(固定的) 方向相反，故选 portable。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-port-purport",
    "translation": "这份文件声称是一份签署过的条约，但印章来自一家博物馆纪念品店。",
    "explanation": "空在 The document 之后作谓语动词(第三人称单数)，后接 to be a signed treaty(是一份签署的条约)；but 从句「印章来自纪念品店」说明说法不可信。pur-(pro- 向前带出) + port(携带)：把某说法带出来宣称即 purport。claim(声称) 同义但本题考 port 搬运根；pretend(假装) 主语通常是人、文件不会「假装」；allege(指控) 需接不当行为且主语多为机构，故选 purport。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-porta-portal",
    "translation": "如今顾客从东侧的旋转门进入商场，而不是走旧大门。",
    "explanation": "空在 a revolving(旋转的) 之后作宾语中心词，需要名词；enter the mall(进入商场) 与 instead of the old doors(而非旧大门) 说明缺的是「入口」这一构件。port(门，porta) + -al(场所名词)：门所在之处即 portal。entrance(入口) 语义可通但本题考 porta 词根；door(门) 与 instead of the old doors 语义重复；gate(闸口) 多指车站 / 机场通道，故选 portal。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-porta-porter",
    "translation": "夜班门房为错过末班接驳车的客人打开了侧门。",
    "explanation": "空在 The night 之后作主语中心词，与 unlocked the side entrance(打开侧门) 构成主谓，需要指人的名词；night(夜班) 标明岗位时段。port(门，porta) + -er(-arius 从事…的人)：守在门边的人即 porter。doorman(门卫) 同义但本题考 porta 词根；guard(警卫) 职责是安保而非开门迎客；attendant(服务员) 范围过宽，故选 porter。(本组 porter 取门房义，台账已冻结。)",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-porta-porch",
    "translation": "测绘员指出，朝西的门廊会积水，入冬前需要更换木板。",
    "explanation": "空在 the 与 collected rainwater(积水) 之间作主语中心词，需要名词；west-facing(朝西的) 与 needed new boards(需要新木板) 描述的是一处带木板的户外建筑构件。porch < 拉丁 porticus < porta(门)：门前方带顶的过渡空间即 porch。veranda(游廊) 通常环绕房屋一侧、更长；deck(平台) 无顶且不与门相连；balcony(阳台) 位于楼层外侧、不接地，故选 porch。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-porta-portcullis",
    "translation": "在历史重演中，守卫摇下铁制吊闸，展示这道城门当年的运作方式。",
    "explanation": "空在 the iron(铁制的) 与 down 之间作宾语中心词，需要名词；cranked(摇动) 与 show how the gate once worked(展示城门当年如何运作) 指向城堡入口可升降的栅门。port(门，porta) + -cullis(法语「滑落的」)：可滑落下来的门即 portcullis。gate(城门) 与 the gate 语义重复、粒度不符；fence(栅栏) 不能升降；drawbridge(吊桥) 是水平翻转、不是垂直下落，故选 portcullis。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-porta-portico",
    "translation": "旅游团在进馆前聚集在大理石柱廊下躲避正午的太阳。",
    "explanation": "空在 the marble(大理石的) 与 to avoid the midday sun 之间作宾语中心词，需要名词；under(在…下面) 与 entering the museum(进馆前) 说明这是建筑入口处的一块带顶遮蔽空间。port(门，porta) + -ico(-icum 建筑名词)：门前方的柱列建筑即 portico。colonnade(柱廊) 同义但本题考 porta 词根；porch(门廊) 无柱列形制、与 marble(大理石) 的古典语境不符；awning(遮阳篷) 是软质临时设施，故选 portico。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-pend-append",
    "translation": "发送报告前，她决定在文末附上一份列出所有引用来源的附录。",
    "explanation": "空在 chose to 之后作动词原形，后接 an appendix(一份附录) 与 listing every source she had cited(列出她引用过的每一条来源)，描述的是把补充材料接到正文之后。ap-(ad- 向，双唇音前同化为 ap-) + pend(悬挂)：把一件东西挂到另一件上，即附加、添加。add(增加) 语义可通但本题考 pend 词根，且 append 特指接到末尾；attach(附上) 强调物理或邮件附件、不指正文续写；insert(插入) 指插入中间而非接在后面，故选 append。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-pend-pendant",
    "translation": "礼品店向途经的旅行者出售一种指南针形状的银质坠子。",
    "explanation": "空在 a silver 之后作宾语中心词，需要名词；in the shape of a compass(指南针形状) 与 travellers passing through(途经的旅行者) 说明这是一件可佩戴的随身饰物。pend(悬挂) + -ant(正在…的分词)：正垂挂着的那件东西即 pendant。necklace(项链) 是整条链、不含单件坠饰义；brooch(胸针) 别在胸前、不靠悬挂；charm(小挂饰) 多串在手链上且强调小巧，故选 pendant。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-pend-depend",
    "translation": "大桥能否按期重新通车，将完全取决于抢修人员清理塌方的速度。",
    "explanation": "空在 will 之后、entirely on 之前，需要动词原形，后接 on how quickly the crews clear the landslide(抢修人员清理塌方的速度) 这一条件从句——句意是「能否按期通车完全______于清理速度」，考「取决于」的动词义。de-(向下) + pend(挂)：挂在…之下，由空间上的悬垂引申为抽象上的依附与取决，即依赖、取决于。suspend(暂停) 是及物动词、须直接带宾语，不能接 on 从句，且「人为中止」与「由条件决定」方向不符；append(附加) 须把具体材料接到末尾，抽象条件无法被「接到末尾」；hang(悬挂) 需要可被悬挂的具体对象，whether 从句不是实物，故选 depend。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-pend-pendulum",
    "translation": "钟表匠重新校准了老厅钟的摆之后，它又开始走得非常准了。",
    "explanation": "空在 its 之后作 realigned(重新校准) 的宾语，需要名词；the old hall clock began to keep perfect time again(老厅钟又开始走得极准) 说明被校准的是钟的走时机件。pend(悬挂) + -ulum(指小·器具名词)：悬挂着摆动的器具即 pendulum。gears(齿轮) 是传动部件、与悬挂摆动无关；hands(指针) 只显示时间、不决定走时快慢；spring(发条) 提供动力、而 realigned(校准对齐) 更常用于摆的悬挂角度，故选 pendulum。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "questionId": "cloze-pend-suspend",
    "translation": "训练中发生斗殴后，学校决定让这名教练停赛两场。",
    "explanation": "空在 chose to 之后作动词原形，后接 the coach(这名教练) 与 for two matches(停赛两场)，描述的是因违纪而中止其参赛资格。sus-(sub- 从下吊住) + pend(悬挂)：把一件事「吊起来」搁置，即暂停、中止。fire(解聘) 是永久处置、与 for two matches 的限期不符；punish(处罚) 语义过泛、不表达停职停赛；relegate(降级) 指调入低级别联赛，故选 suspend。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "man-crazy",
    "senses": [
      {
        "sense": "失控的狂热",
        "gloss": "mania 家族：泛指停不下来的狂热与医学躁狂",
        "hook": "mani(疯) + -ia(状态)：球迷、装修狂、躁狂发作——「停不下来」是共性",
        "words": [
          "mania",
          "maniac",
          "manic"
        ]
      },
      {
        "sense": "复合冲动：-mania",
        "gloss": "前缀 + mania：冲动指向何处",
        "hook": "megalo(巨大) → 自大狂；klepto(偷) → 偷窃癖——前缀是冲动的方向盘",
        "words": [
          "megalomania",
          "kleptomania"
        ]
      }
    ],
    "memoryHook": "μαίνομαι「发疯」：mani 是「停不下来的疯狂」——状态是 mania，人是 maniac，性质是 manic；前面加个前缀就变成某种具体的狂（megalo 自大、klepto 偷窃）。",
    "analogies": [
      "同形异义路由：man-crazy(希腊 μανία 疯狂) 与 man-stay(拉丁 maneo 停留)、man(拉丁 manus 手) 同写 man——本根只收「疯狂」义，permanent / maneuver / manual 一律不入；man-flow(流淌) 已因英语读音证据不可得整根换出本组。",
      "跨根「失心智」网络：dement / dementia(拉丁 mens 心智，已落盘) 与 mania 共享「失去理智」的教学意象，但词源分属 mens 与 μανία 两根——可对照记忆，拆解不可互换。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "rootId": "op",
    "senses": [
      {
        "sense": "作品与呈现",
        "gloss": "opus(作品) 在舞台上的样子",
        "hook": "op(劳动) 的成品：歌剧是一部作品(opera)，轻歌剧是小一号的作品(operetta)",
        "words": [
          "opera",
          "operetta"
        ]
      },
      {
        "sense": "一起劳动",
        "gloss": "co-(共同) + oper(劳动)",
        "hook": "把活合到一起：cooperate(动) 与 cooperative(形)——合作的词根就是「一起干活」",
        "words": [
          "cooperate",
          "cooperative"
        ]
      },
      {
        "sense": "干活的人与机器",
        "gloss": "oper + -ator：施事或装置",
        "hook": "操作电话的是人，执行指令的程序也是 operator——干活的主体",
        "words": [
          "operator"
        ]
      }
    ],
    "memoryHook": "opus, operis「工作 / 作品」：op 家族都在回答「活是怎么干出来的」——成品是 opera / operetta，方式是 cooperate / cooperative，干活的主体是 operator。",
    "analogies": [
      "opus 三副面孔：作品(opera 歌剧)、共同劳动(cooperate 合作)、施事者(operator 操作员)——同一 op，靠后缀换角色。",
      "指小对照：operetta = opera + -etta(小)，与 kitchenette = kitchen + -ette 同型——见 -etta / -ette 即「小一号」。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "rootId": "port",
    "senses": [
      {
        "sense": "方向搬运：进与出",
        "gloss": "ex-(向外) / im-(向内) + port(搬运)",
        "hook": "港口的两只手：把货搬出去(export)、把货搬进来(import)——首字母就是方向",
        "words": [
          "export",
          "import"
        ]
      },
      {
        "sense": "位移与可搬运性",
        "gloss": "trans-(横越) + port(搬运)，以及 -able(可…的)",
        "hook": "从一地搬到另一地(transport)，搬得动的性质(portable)",
        "words": [
          "transport",
          "portable"
        ]
      },
      {
        "sense": "把话带出来",
        "gloss": "pur-(向前) + port(携带)：携带言说",
        "hook": "purport 把一份说法「端出来」声称如此——话头向前、真假存疑",
        "words": [
          "purport"
        ]
      }
    ],
    "memoryHook": "portāre「搬运」：port 是一双搬运的手——向外搬(export)、向内搬(import)、横着搬(transport)、搬得动(portable)，甚至把话搬出来(purport)。",
    "analogies": [
      "方向前缀三分：ex-(向外) → export，im-/in-(向内) → import，trans-(横越) → transport——port 不变，前缀定方向，是 port 根最整齐的构词阵列。",
      "同形异义分流：port(portāre 搬运) 与 porta(porta 门) 同写 port——export / transport 是「搬」，portal / portico 是「门」；搬运族不收 door 义词，门族不收搬运义词；porter 的门房义按台账归 porta，不入本根 cognates。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "rootId": "porta",
    "senses": [
      {
        "sense": "门与出入口",
        "gloss": "门本身及其抽象化入口",
        "hook": "porta 是一切「过门」的动作：正门是 portal，网站门户也是 portal",
        "words": [
          "portal"
        ]
      },
      {
        "sense": "门边与门前",
        "gloss": "门前方、门上、门旁的建筑与设施",
        "hook": "门廊 porch、柱廊 portico、可滑落的吊闸 portcullis——门的左膀右臂",
        "words": [
          "porch",
          "portico",
          "portcullis"
        ]
      },
      {
        "sense": "门边的人",
        "gloss": "守门、替人开门的施事",
        "hook": "门口那个人 porter——门房义按台账冻结，与搬运工 porter 分家",
        "words": [
          "porter"
        ]
      }
    ],
    "memoryHook": "porta「门」：port 是一扇门——进门的地方叫 portal，门边的人叫 porter，门前方的空间叫 porch / portico，门上能放下的铁栅叫 portcullis。",
    "analogies": [
      "同形异义分流：porta(门) 与 portāre(搬运) 同写 port——portal / porch / portico / portcullis 属门，export / transport 属搬运；porter 一形两根，本组按台账取门房义。",
      "门的空间语法：门里(portal 入口)、门外带顶(porch 门廊)、门前带柱(portico 柱廊)、门上可落(portcullis 吊闸)——porta 家族是一套围绕门的建筑词汇。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  },
  {
    "rootId": "pend",
    "senses": [
      {
        "sense": "悬挂·垂落",
        "gloss": "pend 本义：挂在某物上、垂下来",
        "hook": "pend(挂) + -ant / -ulum：正垂挂的饰物(pendant)、悬挂摆动的器具(pendulum)",
        "words": [
          "pendant",
          "pendulum"
        ]
      },
      {
        "sense": "依附·挂起",
        "gloss": "挂在另一物之下：附加、依赖、暂停",
        "hook": "接到末尾(append)、挂在…之下而依赖(depend)、从下面吊住而暂停(suspend)——「挂着」就是「吊在另一物上」",
        "words": [
          "append",
          "depend",
          "suspend"
        ]
      }
    ],
    "memoryHook": "pendēre「悬挂」：pend 是一根挂绳——挂上去是 append(附加)，挂着的饰物是 pendant，悬挂摆动的机件是 pendulum，挂在…之下而依赖、取决于是 depend，把事情吊起来搁置是 suspend。",
    "analogies": [
      "pend ↔ pend-body 未来对位根：pend(pendēre 悬挂，order 37，本组) 与 pend-body(pendere 称量·支付，order 41，尚未建词) 同写 pend，仅靠 ē 的长短与 coreImage 分家——本组 5 词全部取「悬挂」义，称量 / 支付义词一律不入；待 pend-body 建词后两根并排对照。",
      "方向前缀对：ad-(向) 与 sub-(在下) 是 pend 的两个方向——ad- 把东西挂上去(append)，sub- 把东西从下面吊住(suspend)；同写 -pend，一上一下，与 port 根的 ex- / im- 方向阵列同型。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-06.draft.ts（group-06）"
      ]
    }
  }
];
