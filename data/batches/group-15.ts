/**
 * 组批次 group-15（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "planet",
    "surface": "planet",
    "ipa": {
      "uk": "/ˈplænɪt/",
      "us": "/ˈplænət/"
    },
    "pos": "n",
    "rootIds": [
      "plan-wander"
    ],
    "cefr": "B2",
    "frequencyRank": 4500,
    "difficulty": 1,
    "gloss": "行星；（占星语境中的）星体",
    "decomposition": [
      {
        "form": "plan",
        "lemma": "πλάνος, πλανάομαι / πλανάω / πλανητός",
        "type": "root",
        "lang": "greek",
        "coreImage": "漂泊·迷途"
      },
      {
        "form": "et",
        "lemma": "-ητ-（游走者）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "游走者·天体"
      }
    ],
    "morphemeGloss": "plan(漂泊、游走) + -et(游走者/物体)：在天空中游走而不固定的天体 → 行星；与固定不动的恒星相对。",
    "mnemonic": "把太阳系想成一条环形跑道：恒星钉在跑道中央，planet 是那颗不停绕圈、永远不在原地的“跑者”，所以古人叫它“游走的星”。",
    "examples": [
      {
        "en": "Only one planet in our solar system is known to support liquid water on its surface.",
        "zh": "在太阳系中，只有一颗行星已知能在其表面维持液态水。"
      }
    ],
    "collocations": [
      "a rocky planet",
      "orbit a planet",
      "the red planet"
    ],
    "synonyms": [
      "celestial body",
      "world"
    ],
    "cognates": [
      "exoplanet",
      "planetary",
      "planetarium",
      "interplanetary"
    ],
    "irregularities": [
      "root-teaching-required：planet 是 plan-wander 根的 B2 高频锚点——把“行星”讲成“天空中游走的星”，学生由此把 plan 从“计划”义中剥离，先立 πλάνος/πλανάομαι 的漂泊义，再学 exoplanet(星系外的游走星) 与 interplanetary(星与星之间) 就有共同抓手；同时须与 group-20 的 plānus 平坦义划界。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'planet'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|planete}}, from {{der|en|fro|planete}}, from {{der|en|la|planeta}}, {{m|la|planetes}}, from {{der|en|grc|πλανήτης|t=wanderer}} (itself an {{ellipsis|grc|ἀστέρες πλανῆται|t=wandering stars|nocap=1|nocat=1}}), from {{der|en|grc|πλανάω|t=wander about, stray}}, of unknown origin. Cognate with {{cog|la|pālor|t=wander about, stray}}, {{cog|non|flana|t=to rush about}}, and {{cog|no|flanta|t=to wander about}}. More at {{l|en|flaunt}}. So called because they have apparent motion, unlike the \"fixed\" stars. Originally including also the moon and sun but not the Earth; modern scientific sense of \"world that orbits a star\" is from 1630s in English. The Greek word is an enlarged form of {{m|grc|πλάνης|t=who wanders around, wanderer}}, also \"wandering star, planet\", in medicine \"unstable temperature.\" Displaced native {{ncog|ang|tungol}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/planet",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "exoplanet",
    "surface": "exoplanet",
    "ipa": {
      "uk": "/ˈɛksəʊˌplænɪt/",
      "us": "/ˈɛksoʊˌplænət/"
    },
    "pos": "n",
    "rootIds": [
      "plan-wander"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "系外行星；太阳系以外围绕其他恒星运行的行星",
    "decomposition": [
      {
        "form": "exo",
        "lemma": "ἔξω（在外部）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "星系外·外部"
      },
      {
        "form": "plan",
        "lemma": "πλάνος, πλανάομαι / πλανάω / πλανητός",
        "type": "root",
        "lang": "greek",
        "coreImage": "漂泊·迷途"
      },
      {
        "form": "et",
        "lemma": "-ητ-（游走者）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "游走者·天体"
      }
    ],
    "morphemeGloss": "exo-(在外部) + plan(游走的星) + -et(天体)：在太阳系之外、绕另一颗恒星游走的行星 → 系外行星。",
    "mnemonic": "exo 是门外，plan 是那颗总在绕圈的跑者：把“我们的太阳系”想成一栋房子，exo 把跑者推到门外，它便成了 exoplanet。",
    "examples": [
      {
        "en": "Astronomers used the transit method to confirm an exoplanet around a nearby red dwarf.",
        "zh": "天文学家利用凌星法确认了一颗围绕附近红矮星运行的系外行星。"
      }
    ],
    "collocations": [
      "an Earth-like exoplanet",
      "discover an exoplanet",
      "an exoplanet in the habitable zone"
    ],
    "synonyms": [
      "extrasolar planet",
      "world beyond the Sun"
    ],
    "cognates": [
      "planet",
      "planetary",
      "planetarium",
      "interplanetary"
    ],
    "irregularities": [
      "前缀抓手：exo- 来自希腊语 ἔξω（在外面），与 exit(出去)、exotic(外来的) 共用“向外”意象；本词只把 planet 的活动范围从太阳系内推到太阳系外，核心仍是“游走的星”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'exoplanet'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nConstructed from {{der|en|grc|-}}: {{prefix|en|exo-|planet|gloss1=outside; extrasolar}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/exoplanet",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "planetary",
    "surface": "planetary",
    "ipa": {
      "uk": "/ˈplænɪtəɹi/",
      "us": "/ˈplænəˌtɛɹi/"
    },
    "pos": "adj",
    "rootIds": [
      "plan-wander"
    ],
    "cefr": "B2",
    "frequencyRank": 8500,
    "difficulty": 2,
    "gloss": "行星的；全球性的，覆盖整个世界的",
    "decomposition": [
      {
        "form": "plan",
        "lemma": "πλάνος, πλανάομαι / πλανάω / πλανητός",
        "type": "root",
        "lang": "greek",
        "coreImage": "漂泊·迷途"
      },
      {
        "form": "et",
        "lemma": "-ητ-（游走者）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "游走者·天体"
      },
      {
        "form": "ary",
        "lemma": "-ārius（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于某天体的"
      }
    ],
    "morphemeGloss": "plan(游走的星) + -et(天体) + -ary(与…有关的)：与行星这一游走天体有关的 → 行星的；由“一颗行星”扩大为“整个行星尺度的” → 全球性的。",
    "mnemonic": "把一颗 planet 放进形容词模具里，-ary 给它贴上“属于它的”标签：天气、气候、轨道，只要冠上 planetary，就从一间实验室的小样本放大成整颗星球的规模。",
    "examples": [
      {
        "en": "The probe returned detailed images of planetary weather on Jupiter.",
        "zh": "探测器发回了木星行星天气的详细图像。"
      }
    ],
    "collocations": [
      "planetary science",
      "planetary atmosphere",
      "a planetary emergency"
    ],
    "synonyms": [
      "of a planet",
      "worldwide"
    ],
    "cognates": [
      "planet",
      "exoplanet",
      "planetarium",
      "interplanetary"
    ],
    "irregularities": [
      "root-teaching-required：planetary 是 plan-wander 根的 B2 形容词锚点——plan(游走的星) + -ary(与…有关的) 把“行星的”还原成“属于那颗绕行天体的”，学生由此先掌握形容词化，再迁移到 interplanetary 的“星与星之间的”；同时保留“全球性的”这一由行星尺度引申的常用义。",
      "台账 origin=claude-fallback：机械池未给出本词行，由 Claude 依 originForm πλάνος/πλανάομαι 补，词源引文待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'planetary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|planet|-ary|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/planetary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "planetarium",
    "surface": "planetarium",
    "ipa": {
      "uk": "/plænɪˈtɛəɹɪəm/",
      "us": "/plænɪˈtɛːɹi.əm/"
    },
    "pos": "n",
    "rootIds": [
      "plan-wander"
    ],
    "cefr": "C1",
    "frequencyRank": 26000,
    "difficulty": 2,
    "gloss": "天文馆；天象仪放映厅",
    "decomposition": [
      {
        "form": "plan",
        "lemma": "πλάνος, πλανάομαι / πλανάω / πλανητός",
        "type": "root",
        "lang": "greek",
        "coreImage": "漂泊·迷途"
      },
      {
        "form": "et",
        "lemma": "-ητ-（游走者）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "游走者·天体"
      },
      {
        "form": "arium",
        "lemma": "-ārium（场所）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "放置·展示的场所"
      }
    ],
    "morphemeGloss": "plan(游走的星) + -et(天体) + -arium(场所)：专门展示游走天体及其运行的场所 → 天文馆。",
    "mnemonic": "planetarium 是把 planet 装进一间屋子：屋顶就是黑幕，投影仪让“游走的星”在你头顶重新跑一圈，观众躺在座位上观看它们迷途般的轨迹。",
    "examples": [
      {
        "en": "After the lecture, the class watched a live show about the seasons in the planetarium.",
        "zh": "讲座结束后，全班在天文馆观看了一场关于四季的现场演示。"
      }
    ],
    "collocations": [
      "visit the planetarium",
      "a digital planetarium",
      "the planetarium show"
    ],
    "synonyms": [
      "sky theatre",
      "star theatre"
    ],
    "cognates": [
      "planet",
      "exoplanet",
      "planetary",
      "interplanetary"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池未给出本词行，由 Claude 依 originForm πλάνος/πλανάομαι 补，词源引文待证据层核验。",
      "场所后缀：-arium 是拉丁语“放置…的场所/容器”，与 aquarium(水族馆)、sanitarium(疗养院) 同尾；planetarium 不是“行星本身”，而是“让游走的星被看见的那间屋”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'planetarium'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la-new|planētārium}}. Equivalent to {{suffix|en|planet|arium}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/planetarium",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "interplanetary",
    "surface": "interplanetary",
    "ipa": {
      "uk": "/ɪntəˈplænɪtəri/",
      "us": "/ɪntɚˈplænɪˌtɛəri/"
    },
    "pos": "adj",
    "rootIds": [
      "plan-wander"
    ],
    "cefr": "C1",
    "frequencyRank": 32000,
    "difficulty": 2,
    "gloss": "行星际的；发生在行星与行星之间的",
    "decomposition": [
      {
        "form": "inter",
        "lemma": "inter-（在…之间）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "星与星之间"
      },
      {
        "form": "plan",
        "lemma": "πλάνος, πλανάομαι / πλανάω / πλανητός",
        "type": "root",
        "lang": "greek",
        "coreImage": "漂泊·迷途"
      },
      {
        "form": "et",
        "lemma": "-ητ-（游走者）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "游走者·天体"
      },
      {
        "form": "ary",
        "lemma": "-ārius（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于某关系的"
      }
    ],
    "morphemeGloss": "inter-(在…之间) + plan(游走的星) + -et(天体) + -ary(与…有关的)：与行星与行星之间的空间或活动有关的 → 行星际的。",
    "mnemonic": "inter 是夹在两扇门之间的门缝，plan 是两颗各自绕圈的跑者：航天器要从一颗跑者的轨道跳到另一颗跑者的轨道，走的正是 interplanetary 这条门缝。",
    "examples": [
      {
        "en": "Interplanetary travel will require shielding against high-energy cosmic radiation.",
        "zh": "行星际旅行将需要屏蔽高能宇宙辐射。"
      }
    ],
    "collocations": [
      "interplanetary space",
      "interplanetary travel",
      "an interplanetary probe"
    ],
    "synonyms": [
      "between planets",
      "cross-planetary"
    ],
    "cognates": [
      "planet",
      "exoplanet",
      "planetary",
      "planetarium"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池未给出本词行，由 Claude 依 originForm πλάνος/πλανάομαι 补，词源引文待证据层核验。",
      "前缀定位：inter- 表示“在两者之间”，与 international(国家之间)、interstellar(恒星之间) 同头；本词的中心仍是 plan(游走的星)，inter- 只把范围从一颗行星扩到行星与行星之间。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'interplanetary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|inter-|planetary|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/interplanetary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "suggest",
    "surface": "suggest",
    "ipa": {
      "uk": "/səˈd͡ʒɛst/",
      "us": "/sə(ɡ)ˈd͡ʒɛst/"
    },
    "pos": "v",
    "rootIds": [
      "ger-bear"
    ],
    "cefr": "B2",
    "frequencyRank": 2200,
    "difficulty": 1,
    "gloss": "建议，提议；使人想到",
    "decomposition": [
      {
        "form": "sug",
        "lemma": "sub-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "从下往上·递出"
      },
      {
        "form": "ger",
        "lemma": "gero / gestus",
        "type": "root",
        "lang": "latin",
        "coreImage": "承担·携带",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "sub-(从下往上) + ger(携带；在 suggest 中拼作 gest)：把一个想法从下面托上来、递到别人面前 → 建议；一个迹象把某含义带到脑中 → 使人想到。",
    "mnemonic": "会议桌下有人把一张写着方案的纸从桌底托到桌面，sub 递、gest 托，纸一露头全桌都看见——那个“把想法托上来”的动作，就是 suggest。",
    "examples": [
      {
        "en": "Rather than order the goods herself, the adviser will suggest a local supplier.",
        "zh": "顾问不会自己订货，而是会建议一家本地供应商。"
      }
    ],
    "collocations": [
      "suggest a compromise",
      "strongly suggest",
      "suggest that the report be reviewed"
    ],
    "synonyms": [
      "propose",
      "recommend",
      "hint"
    ],
    "antonyms": [
      "demand",
      "insist"
    ],
    "cognates": [
      "digest",
      "congestion",
      "gesture",
      "belligerent"
    ],
    "irregularities": [
      "root-teaching-required：suggest 是 ger-bear 根的 B2 高频锚点——sub-(从下往上) + ger(携带) 把“建议”讲成“把一个想法托到别人面前”，学生由此先立 ger/gest = 承担·携带，再学 digest(分开携带/处理)、gesture(把意思用身体带出来) 就有共同抓手；本词不取 geront-/gerasc- 老年义。",
      "台账 origin=claude-fallback：机械池为 geront- 老年义错位行，本词由 Claude 依 originForm gero/gestus 补承担·携带义，词源引文待证据层核验。",
      "形变提示：suggest 中的 gest- 是 gero/gestus 的分词词干，sug- 是 sub- 在 g 前的同化形；教学以“从下往上托出想法”为主线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'suggest'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂eǵ-|id=drive}}\nCoined based on {{uder|en|la|suggestus}}, perfect passive participle of {{m|la|suggerō|t=bring up, bring under, lay beneath, furnish, supply, excite, advise, suggest|pos=verb}}, from {{m|la|sub|t=from below, under}} + {{m|la|gerō|t=bear, carry|pos=verb}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/suggest",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "digest",
    "surface": "digest",
    "ipa": {
      "uk": "/daɪˈd͡ʒɛst/",
      "us": "/dəˈd͡ʒɛst/"
    },
    "pos": "v",
    "rootIds": [
      "ger-bear"
    ],
    "cefr": "B2",
    "frequencyRank": 5800,
    "difficulty": 1,
    "gloss": "消化（食物）；理解并整理（信息）",
    "decomposition": [
      {
        "form": "dis",
        "lemma": "dis-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "分开·逐项"
      },
      {
        "form": "ger",
        "lemma": "gero / gestus",
        "type": "root",
        "lang": "latin",
        "coreImage": "承担·携带",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "dis-(分开) + ger(携带、处理；在 digest 中拼作 gest)：把食物或信息分成小块逐项带走处理 → 消化；理解并整理。",
    "mnemonic": "胃是一条分拣传送带：digest 把一大块食物 dis 一份份切开、再 gest 逐块运走；读长报告也一样，先拆成要点再一条条装进脑子。",
    "examples": [
      {
        "en": "Students need a quiet afternoon to digest the history chapter before the exam.",
        "zh": "考试前，学生们需要一个安静的下午来消化历史章节的内容。"
      }
    ],
    "collocations": [
      "digest the information",
      "digest food slowly",
      "difficult to digest"
    ],
    "synonyms": [
      "absorb",
      "assimilate",
      "take in"
    ],
    "antonyms": [
      "reject"
    ],
    "cognates": [
      "suggest",
      "congestion",
      "gesture",
      "belligerent"
    ],
    "irregularities": [
      "root-teaching-required：digest 是 ger-bear 根的 B2 动词锚点——dis-(分开) + ger(携带、处理) 把“消化”讲成“把东西分成小块逐项带走”，学生由此同时理解生理上的 digest food 与认知上的 digest information，两条义项共用“分开处理后再承担起来”的动作。",
      "台账 origin=claude-fallback：机械池为 geront- 老年义错位行，本词由 Claude 依 originForm gero/gestus 补承担·携带义，词源引文待证据层核验。",
      "一词两域：digest 的食物义与信息义都保留 dis- 的“分开”痕迹；教学先讲胃里的分拣，再迁移到“读懂并整理资料”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'digest'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*h₂eǵ-|id=drive}}\nFrom {{inh|en|enm|digesten|}}, from {{der|en|la|dīgestus|}}, past participle of {{m|la|dīgerō||carry apart}}, from {{m|la|dī-}} (for {{m|la|dis-||apart}}) + {{m|la|gerō||to carry}}, influenced by {{cog|frm|digestion|}}. Partly displaced native {{ncog|ang|meltan}} (intransitive) and {{m|ang|mieltan}} (transitive), both “to melt, to digest,” whence {{w|Modern English}} {{m|en|melt}}.\n\n====Pronunciation====\n* {{enPR|dī-jĕstʹ|də-jĕstʹ}}, {{IPA|en|/daɪˈd͡ʒɛst/|/dəˈd͡ʒɛst/}}\n* {{audio|en|en-us-digest-verb.ogg|a=US}}\n* {{audio|en|en-us-digest.oga|a=US}}\n* {{rhymes|en|ɛst|s=2}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To distribute or arrange methodically; to work over and classify; to reduce to portions for ready use or application.\n#: {{ux|en|to '''digest''' laws}}\n#* {{quote-book|en|year=1783|author=w:Hugh Blair|title=Lectures on Rhetoric and Belles Lettres|passage=joining them together and '''digesting''' them into order}}\n#* {{RQ:Shakespeare Antony and Cleopatra|act=II|scene=ii|passage=We have cause to be glad that matters are so well '''digested'''.}}\n# {{lb|en|transitive}} To separate (the food) in its passage through the [[alimentary canal]] into the nutritive and nonnutritive elements; to prepare, by the action of the [[digestive juice]]s, for conversion into blood; to convert into [[chyme]].\n#* {{RQ:Topsell Foure-footed Beastes|chapter=Of Handling, Taming, or Breaking of Horsses|page=303|passage=In the morning giue them {{quote-gloss|horses}} barley or prouender, a little at a time in diſtinct or ſeueral portions, tvvice or thrice one after another, ſo as he may chevv and eke '''diſgeſt''' it thoroughly, othervviſe if he rauen it, as he vvil do hauing much at a time, he rendreth it in his dung vvhole and not '''diſgeſted'''.}}\n# {{senseid|en|understand}}{{lb|en|transitive}} To think over and arrange methodically in the mind; to reduce to a plan or method; to receive in the mind and consider carefully; to get an understanding of; to comprehend.\n#* {{quote-book|en|year=1566|author=w:Henry Sidney|title=letter to Philip Sidney|passage=Feelingly '''digest''' the words you speak in prayer.}}\n#* {{RQ:Shakespeare Coriolanus|act=III|scene=i|passage=How shall this bosom multiplied '''digest''' / The senate's courtesy?}}\n#* {{RQ:Book of Common Prayer|passage=Grant that we may in such wise hear them [the Scriptures], read, mark, learn, and inwardly '''digest''' them.}}\n# To bear comfortably or patiently; to be reconciled to; to brook.\n#* {{quote-book|en|year=1834|author=w:Samuel Taylor Coleridge|title=Table Talk - Toleration-Norwegians|passage=I never can '''digest''' the loss of most of Origen's works.}}\n# {{lb|en|transitive|chemistry}} To expose to a gentle heat in a boiler or [[matrass]], as a preparation for chemical operations.\n# {{lb|en|intransitive}} To [[undergo]] [[digestion]].\n#: {{ux|en|I just ate an omelette and I'm waiting for it to '''digest'''.}}\n#* {{RQ:Swift Gulliver|part=III|page=78|passage=I was at the Mathematical School, where the Maſter taught his Pupils after a Method ſcarce imaginable to us in ''Europe''. The Propoſition and Demonſtration were fairly written on a thin Wafer, with Ink compoſed of a Cephalick Tincture. This the Student was to ſwallow upon a faſting Stomach, and for three days following eat nothing but Bread and Water. As the Wafer '''digeſted''', the Tincture mounted to his Brain, bearing the Propoſition along with it.}}\n# {{lb|en|biochemistry|transitive|of DNA molecules}} To cut with one or more [[restriction endonuclease]]s.\n# {{lb|en|medicine|obsolete|intransitive}} To [[suppurate]]; to generate [[pus]], as an [[ulcer]].\n#* {{RQ:Wiseman Chirurgicall Treatises|chapter=XVIII|chaptername=Of an Oedema|page=89|passage=The Lips of the Abſceſs '''digeſted''' vvell, but from vvithin it onely gleeted, and thruſt out Fat, vvhich vve daily cut off vvithout the loſs of a drop of blood, and dreſſed up the Abſceſs vvith ''mundif. ex apio'', continuing the uſe of diſcutient Fomentations and Cataplaſins.}}\n# {{lb|en|medicine|obsolete|transitive}} To cause to suppurate, or generate pus, as an ulcer or wound.\n# {{lb|en|obsolete|transitive}} To ripen; to mature.\n#* {{quote-book|en|year=1662|author=w:Jeremy Taylor|title=The Measures and Offices of Friendship|passage=well-'''digested''' fruits}}\n# {{lb|en|obsolete|transitive}} To [[quieten]] or [[reduce]] (a negative feeling, such as anger or grief).\n\n=====Synonyms=====\n* {{sense|distribute or arrange methodically}} {{l|en|arrange}}, {{l|en|sort}}, {{l|en|sort out}}\n* {{sense|separate food in the [[alimentary]] canal}}\n* {{sense|think over and arrange methodically in the mind}} {{l|en|sort out}}\n* {{sense|chemistry|soften by heat and moisture}}\n* {{sense|undergo digestion}}\n\n=====Derived terms=====\n{{col|en|autodigest\n|codigest\n|digestability\n|digestant\n|digestate\n|digestedly\n|digestedness\n|digester\n|digestible\n|digestogram\n|digestome\n|digestor\n|indigested\n|maldigest\n|maldigested\n|misdigest\n|nondigested\n|predigest\n|redigest\n|rest-and-digest\n|semidigested\n|underdigested\n|undigested\n|undigesting\n\n}}\n\n=====Translations=====\n{{trans-top|to distribute or arrange methodically}}\n* Dutch: {{t+|nl|ordenen}}\n* Finnish: {{t+|fi|järjestellä}}, {{t+|fi|luokitella}}, {{t+|fi|annostella}}\n* Galician: {{t+|gl|dixerir}}\n* German: {{t+|de|ordnen}}\n* Latin: {{t|la|digero}}\n* Sicilian: {{t+|scn|arrizzittari}}, {{t+|scn|cunzari}}\n* Spanish: {{t+|es|digerir}}\n* Turkish: {{t+|tr|düzenlemek}}, {{t+|tr|tertip etmek}}\n{{trans-bottom}}\n\n{{trans-top|to separate food in the alimentary canal}}\n* Arabic: {{t|ar|هَضَمَ}}\n* Armenian: {{t+|hy|մարսել}}\n* Assamese: {{t|as|হজম কৰা}}, {{t|as|জীণ নিয়া}}, {{t|as|জাহ নিয়া}}\n* Azerbaijani: {{t|az|mənimsəmək}}, {{t|az|həzm etmək}}, {{t+|az|əritmək}}\n* Belarusian: {{t|be|стравава́ць|impf}}, {{t|be|ператраўля́ць|impf}}, {{t|be|траві́ць|impf}}, {{t|be|перава́рваць|impf}}\n* Bulgarian: {{t+|bg|сми́лам|impf}}, {{t|bg|сме́ля|pf}}, {{t+|bg|усвоя́вам|impf}}, {{t|bg|усвоя́|pf}}\n* Catalan: {{t+|ca|digerir}}\n* Chinese:\n*: Cantonese: {{t|yue|消化|tr=siu1 faa3}}\n*: Mandarin: {{t+|cmn|消化|tr=xiāohuà}}\n* Czech: {{t+|cs|trávit|impf}}\n* Danish: {{t+|da|fordøje}}\n* Dutch: {{t+|nl|verteren}}\n* Esperanto: {{t+|eo|digesti}}\n* Finnish: {{t+|fi|sulattaa}}\n* French: {{t+|fr|digérer}}\n* Galician: {{t+|gl|dixerir}}, {{t+|gl|cocer}}\n* German: {{t+|de|verdauen}}\n* Hebrew: {{t|he|עיכל|alt=עיכל / עִכֵּל|tr=ikél}}\n* Hindi: {{t+|hi|पचाना}}\n* Hungarian: {{t+|hu|emészt}}, {{t+|hu|megemészt}}\n* Icelandic: {{t+|is|melta}}\n* Ido: {{t+|io|digestar}}\n* Irish: {{t|ga|díleáigh}}\n* Italian: {{t+|it|digerire}}\n* Japanese: {{t+|ja|消化|alt=消化する|tr=しょうかする, shōka suru}}\n* Korean: {{t+|ko|소화하다}}\n* Lao: {{t|lo|ຍ່ອຍ}}\n* Latin: {{t|la|digero}}\n* Macedonian: {{t|mk|сварува|impf}}, {{t|mk|свари|pf}}\n* Maltese: {{t|mt|ġerragħ}}\n* Māori: {{t|mi|nakunaku}}, {{t|mi|kūnatu}}, {{t|mi|whakangawhere}}\n* Old English: {{t|ang|mieltan}}\n* Polish: {{t+|pl|trawić|impf}}\n* Portuguese: {{t+|pt|digerir}}\n* Romanian: {{t+|ro|digera|alt=a digera}}\n* Russian: {{t+|ru|перева́ривать|impf}}, {{t+|ru|перевари́ть|pf}}, {{t+|ru|усва́ивать|impf}}, {{t+|ru|усво́ить|pf}}\n* Scottish Gaelic: {{t|gd|cnàmh}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|свари́вати|impf}}, {{t|sh|сва́рити|pf}} {{qualifier|Bosnian, Serbian}}, {{t|sh|про̀бављати|impf}}, {{t|sh|про̀бавити|pf}} {{qualifier|Croatia}}\n*: Latin: {{t+|sh|svarívati|impf}}, {{t+|sh|sváriti|pf}} {{qualifier|Bosnian, Serbian}}, {{t+|sh|pròbavljati|impf}}, {{t+|sh|pròbaviti|pf}} {{qualifier|Croatia}}\n* Sicilian: {{t+|scn|diggiriri}}\n* Slovak: {{t|sk|tráviť|impf}}\n* Slovene: {{t|sl|prebavljati|impf}}, {{t|sl|prebaviti|pf}}\n* Sorbian:\n*: Lower Sorbian: {{t|dsb|póžyś|pf}}, {{t|dsb|póžywaś|impf}}\n*: Upper Sorbian: {{t|hsb|požić|pf}}, {{t|hsb|požiwać|impf}}\n* Spanish: {{t+|es|digerir}}\n* Swedish: {{t+|sv|smälta}}\n* Tamil: {{t|ta|ஜீரணி}}\n* Thai: {{t+|th|ย่อย}}\n* Turkish: {{t+|tr|sindirmek}}, {{t+|tr|sindirmek}}\n* Ukrainian: {{t|uk|перетра́влювати|impf}}, {{t|uk|трави́ти|impf}}\n* Volapük: {{t+|vo|dicetön}}\n* Welsh: {{t+|cy|treulio}}\n* Yiddish: {{t|yi|פֿאַרדײַען}}, {{t|yi|פֿאַרדייען}}\n{{trans-bottom}}\n\n{{trans-top|to think over and arrange methodically in the mind}}\n* Bulgarian: {{t+|bg|разби́рам|impf}}, {{t|bg|разбера́|pf}}, {{t+|bg|усвоя́вам|impf}}, {{t|bg|усвоя́|pf}}\n* Dutch: {{t+|nl|overdenken}}\n* Finnish: {{t+|fi|sulattaa}}\n* German: {{t+|de|überdenken}}, {{t+|de|verdauen}} {{qualifier|colloquial}}\n* Hungarian: {{t+|hu|feldolgoz}}, {{t+|hu|megemészt}}\n* Japanese: {{t+|ja|会得|tr=えとくする, etoku suru|alt=会得する}}\n* Latin: {{t|la|digero}}\n* Russian: {{t+|ru|перева́ривать|impf}}, {{t+|ru|перевари́ть|pf}}, {{t+|ru|усва́ивать|impf}}, {{t+|ru|усво́ить|pf}}\n* Sicilian: {{t|scn|raciunari}}, {{t+|scn|raggiunari}} {{qual|Italianization}}\n* Spanish: {{t+|es|digerir}}\n* Turkish: {{t|tr|tekrak düşünmek}}, {{t+|tr|hazmetmek}} {{qualifier|colloquial}}\n* Ukrainian: {{t|uk|засво́ювати|impf}}\n{{trans-bottom}}\n\n{{trans-top|in chemistry: to soften by heat and moisture}}\n* German: {{t+|de|aufschließen}}\n* Latin: {{t|la|digero}}\n{{trans-bottom}}\n\n{{trans-top|to undergo digestion}}\n* Bulgarian: {{t+|bg|смилам|impf|alt=сми́лам се}}, {{t|bg|смеля|pf|alt=сме́ля се}}, {{t+|bg|усвоявам|impf|alt=усвоя́вам се}}, {{t|bg|усвоя|pf|alt=усвоя́ се}}\n* Czech: {{t+|cs|trávit}}\n* Dutch: {{t+|nl|verteren}}\n* Finnish: {{t+|fi|sulaa}}\n* German: {{t|de|verdaulich sein}}\n* Hebrew: {{t|he|הִתְעַכֵּל|tr=hit'akél}}\n* Hindi: {{t+|hi|पचना}}\n* Hungarian: {{t|hu|megemésztődik}}\n* Latin: {{t|la|digero}}\n* Old English: {{t|ang|meltan}}\n* Romanian: {{t+|ro|digera}}, {{t+|ro|mistui}}\n* Russian: {{t+|ru|перева́риваться|impf}}, {{t+|ru|перевари́ться|pf}}, {{t+|ru|усва́иваться|impf}}, {{t+|ru|усво́иться|pf}}\n* Scottish Gaelic: {{t|gd|cnàmh}}\n* Sicilian: {{t+|scn|diggiriri}}\n* Spanish: {{t|es|digerirse}}\n* Turkish: {{t|tr|hazmedilir olmak}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/digest",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "congestion",
    "surface": "congestion",
    "ipa": {
      "uk": "/kənˈd͡ʒɛs.t͡ʃən/",
      "us": "/kənˈd͡ʒɛs.t͡ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "ger-bear"
    ],
    "cefr": "C1",
    "frequencyRank": 6800,
    "difficulty": 2,
    "gloss": "拥堵；充血，拥塞",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "聚到一起"
      },
      {
        "form": "ger",
        "lemma": "gero / gestus",
        "type": "root",
        "lang": "latin",
        "coreImage": "承担·携带",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-iō（行为·结果）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "聚拢后的状态"
      }
    ],
    "morphemeGloss": "con-(一起) + ger(携带、运到；在 congestion 中拼作 gest) + -ion(结果)：把太多东西一起运到同一处 → 拥堵；血管中血液聚积 → 充血。",
    "mnemonic": "想象几条传送带同时把箱子 con 一起 gest 运进同一扇门：门口箱子越堆越高，车辆或血液都被堵在门外——那种“运到一起却出不去”的状态，就是 congestion。",
    "examples": [
      {
        "en": "A minor accident caused severe traffic congestion across the city centre.",
        "zh": "一场小事故导致市中心严重交通拥堵。"
      }
    ],
    "collocations": [
      "traffic congestion",
      "ease congestion",
      "morning congestion"
    ],
    "synonyms": [
      "gridlock",
      "overcrowding",
      "blockage"
    ],
    "cognates": [
      "suggest",
      "digest",
      "gesture",
      "belligerent"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池为 geront- 老年义错位行，本词由 Claude 依 originForm gero/gestus 补承担·携带义，词源引文待证据层核验。",
      "语域说明：congestion 常见于 traffic congestion(交通拥堵) 与 nasal congestion(鼻塞/充血)，两义都来自 con-(聚到一起) + gest-(运到一起)；正式语体中比 crowd 更强调“通道被占满、流动受阻”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'congestion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂eǵ-|id=drive}}\nFrom late {{inh|en|enm|congestioun}}, from {{der|en|fro|}}, from {{der|en|la|congestĭō||heap, accumulation}}, from {{m|la|congerō||to bring together, accumulate, heap up}}, formed by the root {{m|la|gerō||to carry}} and the prefix {{m|la|con-}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/congestion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gesture",
    "surface": "gesture",
    "ipa": {
      "uk": "/ˈd͡ʒɛs.t͡ʃə/",
      "us": "/ˈd͡ʒɛs.t͡ʃɚ/"
    },
    "pos": "n",
    "rootIds": [
      "ger-bear"
    ],
    "cefr": "B2",
    "frequencyRank": 4200,
    "difficulty": 1,
    "gloss": "手势，姿势；（表示态度的）示意动作",
    "decomposition": [
      {
        "form": "ger",
        "lemma": "gero / gestus",
        "type": "root",
        "lang": "latin",
        "coreImage": "承担·携带",
        "stemVariant": "participle"
      },
      {
        "form": "ure",
        "lemma": "-ūra（动作·结果）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "身体带出的动作"
      }
    ],
    "morphemeGloss": "ger(携带、做出；在 gesture 中拼作 gest) + -ure(动作/结果)：用身体把一个意思带出来的动作 → 手势，姿势；也可指表示善意或态度的举动。",
    "mnemonic": "gesture 是身体当信使：gest 把“请进”“等一下”这些话装进手臂和肩膀，再 ure 把它们送到对方面前，嘴还没开口，意思已经送达。",
    "examples": [
      {
        "en": "The waiter made a small gesture toward the empty chair beside him.",
        "zh": "服务员朝他旁边的空椅子做了一个小小的手势。"
      }
    ],
    "collocations": [
      "a welcoming gesture",
      "hand gesture",
      "make a gesture"
    ],
    "synonyms": [
      "motion",
      "signal",
      "sign"
    ],
    "cognates": [
      "suggest",
      "digest",
      "congestion",
      "belligerent"
    ],
    "irregularities": [
      "root-teaching-required：gesture 是 ger-bear 根的 B2 具象锚点——gest(携带) + -ure(动作) 把“手势”讲成“用身体把意思带出来”，学生由此看到 ger/gest 不只存在于抽象的 suggest 与 congestion，也能解释看得见的身体动作；同时可带出“表示善意的举动”这一抽象义。",
      "台账 origin=claude-fallback：机械池为 geront- 老年义错位行，本词由 Claude 依 originForm gero/gestus 补承担·携带义，词源引文待证据层核验。",
      "形变提示：gesture 的 gest- 是 gero/gestus 的分词词干，-ure 为动作名词后缀；教学用“手是信使”固定意象，不把 gesture 与 geront- 老年词混淆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gesture'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂eǵ-|id=drive}}\nFrom {{bor|en|la-med|gestūra||a mode of action}}, from {{der|en|la|gerō||to bear; (reflexive) bear oneself, behave, act}}, past participle {{m|la|gestus}}. {{surf|en|la:gestus|alt1=gest-|-ure}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gesture",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "belligerent",
    "surface": "belligerent",
    "ipa": {
      "uk": "/bəˈlɪdʒ.ə.ɹənt/",
      "us": "/bəˈlɪd͡ʒ.ɚ.ənt/"
    },
    "pos": "adj",
    "rootIds": [
      "ger-bear"
    ],
    "cefr": "C1",
    "frequencyRank": 15500,
    "difficulty": 2,
    "gloss": "好战的；寻衅的，敌对的",
    "decomposition": [
      {
        "form": "belli",
        "lemma": "bellum（战争）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "战争·冲突"
      },
      {
        "form": "ger",
        "lemma": "gero / gestus",
        "type": "root",
        "lang": "latin",
        "coreImage": "承担·携带",
        "stemVariant": "present"
      },
      {
        "form": "ent",
        "lemma": "-ens（正在…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在发动冲突的"
      }
    ],
    "morphemeGloss": "belli-(战争) + ger(承担、进行) + -ent(正在…的)：正在承担战争、把冲突带在身上的人 → 好战的；态度像随时要开战 → 寻衅的、敌对的。",
    "mnemonic": "belligerent 像一个人把 bellum(战争) 当背包背在身上：ger 扛着它走进会议室，还没坐下就已经摆出开战姿势——那种“随身带着火药味”的人，就是 belligerent。",
    "examples": [
      {
        "en": "The neighbours grew tired of his belligerent remarks during every meeting.",
        "zh": "邻居们厌倦了他在每次会议上那些寻衅的言辞。"
      }
    ],
    "collocations": [
      "a belligerent tone",
      "belligerent behaviour",
      "belligerent neighbour"
    ],
    "synonyms": [
      "hostile",
      "aggressive",
      "combative"
    ],
    "antonyms": [
      "peaceable",
      "conciliatory"
    ],
    "cognates": [
      "suggest",
      "digest",
      "congestion",
      "gesture"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池为 geront- 老年义错位行，本词由 Claude 依 originForm gero/gestus 补承担·携带义，词源引文待证据层核验。",
      "复合构词：belligerent = bellum(战争) + gerere(承担、进行) + -ent，字面“正在进行战争的”；本词是 ger-bear 承担·携带义的强锚点，绝不能与 geront-/gerasc- 老年义混为一谈。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'belligerent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|belligerans||waging war}}, present active participle of {{m|la|belligerō||to wage war}}, from {{m|la|belliger||waging war, warlike}}, from {{m|la|bellum||war}} + {{m|la|-ger}} (from {{m|la|gerō||to lead, wage, carry on}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/belligerent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "college",
    "surface": "college",
    "ipa": {
      "uk": "/ˈkɒl.ɪdʒ/",
      "us": "/ˈkɑ.lɪdʒ/"
    },
    "pos": "n",
    "rootIds": [
      "leg"
    ],
    "cefr": "B2",
    "frequencyRank": 2400,
    "difficulty": 1,
    "gloss": "学院；（美式）大学；（英式）书院",
    "decomposition": [
      {
        "form": "col",
        "lemma": "com-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·聚在一起"
      },
      {
        "form": "leg",
        "lemma": "legere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拣选·阅读",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ium（团体）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被选出的共同体"
      }
    ],
    "morphemeGloss": "col-(= com- 共同) + leg(拣选、聚拢) + -e(团体名词痕迹)：被共同选出、聚在一起学习或共事的人所组成的团体 → 学院；大学或书院。",
    "mnemonic": "college 是一张共同入选的名单：col(一起) + leg(选出) 把志同道合的人 leg 到同一张长桌旁，长桌、名单和共同上课的日子合起来，就是 college。",
    "examples": [
      {
        "en": "She was accepted into a small college where professors know every student by name.",
        "zh": "她被一所小学院录取，那里的教授能叫出每个学生的名字。"
      }
    ],
    "collocations": [
      "apply to college",
      "college entrance",
      "community college"
    ],
    "synonyms": [
      "institute",
      "school",
      "academy"
    ],
    "cognates": [
      "collegial",
      "legible",
      "legend",
      "legion"
    ],
    "irregularities": [
      "root-teaching-required：college 是 leg(legere) 根的 B2 高频锚点——col-(共同) + leg(拣选、聚拢) 把“学院”讲成“被共同选出的人组成的共同体”，学生由此先立 leg = 拣选·阅读，再进 collegial(共同做事的)、legend(应被读的文本) 就有同一条线索；必须与 leg-law、leg-say 的同形根分开。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'college'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=institution|:inh|enm:college<id:institution>|tree=1}}\nFrom {{inh|en|enm|college}}, from {{der|en|frm|college}}, from {{der|en|fro|college}}, from {{der|en|la|collēgium}}. {{doublet|en|collegium}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/college",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "collegial",
    "surface": "collegial",
    "ipa": {
      "uk": "/kəˈliːd͡ʒəl/",
      "us": "/kəˈliːd͡ʒi.əl/"
    },
    "pos": "adj",
    "rootIds": [
      "leg"
    ],
    "cefr": "C1",
    "frequencyRank": 31000,
    "difficulty": 2,
    "gloss": "同事般友好的；共同治理的",
    "decomposition": [
      {
        "form": "col",
        "lemma": "com-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·彼此"
      },
      {
        "form": "leg",
        "lemma": "legere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拣选·阅读",
        "stemVariant": "present"
      },
      {
        "form": "ial",
        "lemma": "-iālis（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于同选共同体的"
      }
    ],
    "morphemeGloss": "col-(共同) + leg(拣选、聚拢) + -ial(与…有关的)：属于同一批被选出的同事、彼此平等共事的 → 同事般友好的；在组织治理中指共同决策的。",
    "mnemonic": "collegial 像一间不设主管座位的办公室：col(一起) + leg(选出的同事) 大家围成一圈轮流发言，咖啡壶在中间转——那种“同选同坐”的气氛，就是 collegial。",
    "examples": [
      {
        "en": "The department’s collegial atmosphere made even first-year tutors feel welcome.",
        "zh": "这个系同事般友好的氛围让刚入职一年的导师也感到受欢迎。"
      }
    ],
    "collocations": [
      "collegial atmosphere",
      "collegial relationship",
      "collegial discussion"
    ],
    "synonyms": [
      "friendly",
      "cooperative",
      "comradely"
    ],
    "cognates": [
      "college",
      "legible",
      "legend",
      "legion"
    ],
    "irregularities": [
      "词义收窄：collegial 来自 college 的形容词化，col-(共同) + leg(拣选) + -ial(与…有关的) 本指“同属一个共同体的”，现代英语最常用来形容同事之间平等、互助、共同决策的气氛；与 collegiality(同事情谊、共同治理) 配对记。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'collegial'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|collegial}}, from {{der|en|frm|collégial}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/collegial",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legible",
    "surface": "legible",
    "ipa": {
      "uk": "/ˈlɛd͡ʒəbl/",
      "us": "/ˈlɛd͡ʒəbl/"
    },
    "pos": "adj",
    "rootIds": [
      "leg"
    ],
    "cefr": "B2",
    "frequencyRank": 19500,
    "difficulty": 1,
    "gloss": "字迹清楚的；易读的",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "legere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拣选·阅读",
        "stemVariant": "present"
      },
      {
        "form": "ible",
        "lemma": "-ibilis（能够…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能够被读出的"
      }
    ],
    "morphemeGloss": "leg(读) + -ible(能够…的)：能够被读出来、辨认出来的 → 字迹清楚的；文本容易读的。",
    "mnemonic": "legible 是字迹通过了阅读考试：leg(读) + ible(能)——把一张纸放到灯下，每个字都肯“被读”，不躲不糊，就是 legible。",
    "examples": [
      {
        "en": "The pharmacist wrote the dosage on the label in large, legible letters.",
        "zh": "药剂师用大而清晰的字把剂量写在标签上。"
      }
    ],
    "collocations": [
      "legible handwriting",
      "legible signature",
      "barely legible"
    ],
    "synonyms": [
      "readable",
      "clear",
      "decipherable"
    ],
    "antonyms": [
      "illegible"
    ],
    "cognates": [
      "college",
      "collegial",
      "legend",
      "legion"
    ],
    "irregularities": [
      "root-teaching-required：legible 是 leg(legere 阅读) 根的 B2 形容词锚点——leg(读) + -ible(能够…的) 把“字迹清楚”讲成“字能够被读出来”，学生由此把最具体的“读”义挂到 leg 根上，再看 legend(要被读的东西) 与 collegial(共同选出的) 就不会把 leg 只理解成“腿”；必须与 leg-law、leg-say 分家。",
      "反义配对：legible(能读的) 与 illegible(不能读的) 只差否定前缀 il-，il- 是 in- 在 l 前的同化形；教学用“字肯不肯被读”固定对照。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legible'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la-lat|legibilis||that can be read}}, from {{der|en|la|legō||}}.\n{{root|en|ine-pro|*leǵ-}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/legible",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legend",
    "surface": "legend",
    "ipa": {
      "uk": "/ˈlɛd͡ʒ.ənd/",
      "us": "/ˈliːd͡ʒ.ənd/"
    },
    "pos": "n",
    "rootIds": [
      "leg"
    ],
    "cefr": "B2",
    "frequencyRank": 5200,
    "difficulty": 1,
    "gloss": "传说，传奇；传奇人物",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "legere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拣选·阅读",
        "stemVariant": "present"
      },
      {
        "form": "end",
        "lemma": "-enda（应被…之物）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "应被读出的文本"
      }
    ],
    "morphemeGloss": "leg(读) + -enda(应被…之物；在英语中简化为 -end)：本来指“应被读出来的东西” → 代代相传的传说；被传颂到近乎传说的人 → 传奇人物。",
    "mnemonic": "legend 是一张被读旧的羊皮纸：leg(读) + end(应被读的)——村口老人把同一张纸上的故事念给每一代孩子听，纸边磨破了，故事却越来越亮，那张纸就是 legend。",
    "examples": [
      {
        "en": "According to local legend, a white deer once guided lost travellers out of the forest.",
        "zh": "据当地传说，曾有一头白鹿把迷路的旅人带出森林。"
      }
    ],
    "collocations": [
      "a local legend",
      "become a legend",
      "the legend of Robin Hood"
    ],
    "synonyms": [
      "myth",
      "folklore",
      "famous figure"
    ],
    "cognates": [
      "college",
      "collegial",
      "legible",
      "legion"
    ],
    "irregularities": [
      "root-teaching-required：legend 是 leg(legere 阅读) 根的 B2 故事锚点——leg(读) + -enda(应被读之物) 把“传说”讲成“一代代被读出来、讲下去的东西”，学生由此理解 legend 为什么既能指 a local legend(当地传说)，也能指 an sporting legend(传奇人物)；两个义项都从“被反复讲述”而来。",
      "词义迁移：legend 原指“应被读出的文本”，后收窄为“古老故事”，再由“被传颂的人”扩到“传奇人物”；地图或图表中的 legend 则是“图例”，同样是“帮助读者读懂符号的文字”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legend'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*leǵ-}}\nFrom {{inh|en|enm|legende}}, from {{der|en|fro|legende}}, from {{der|en|la-med|legenda||a legend, story, especially the lives of the saints}}, from {{der|en|la|legendus|legenda|things which ought to be read}}, from {{m|la|lego||to read}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/legend",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legion",
    "surface": "legion",
    "ipa": {
      "uk": "/ˈliː.d͡ʒən/",
      "us": "/ˈli.d͡ʒən/"
    },
    "pos": "n",
    "rootIds": [
      "leg"
    ],
    "cefr": "B2",
    "frequencyRank": 11800,
    "difficulty": 1,
    "gloss": "军团；大批（人或事物）",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "legere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拣选·阅读",
        "stemVariant": "present"
      },
      {
        "form": "ion",
        "lemma": "-iō（行为·结果）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被拣选聚成的队伍"
      }
    ],
    "morphemeGloss": "leg(拣选、聚拢) + -ion(行为/结果)：被拣选、聚集编成的一支大队伍 → 罗马军团；由“一支大军”放大为“大批人或物”。",
    "mnemonic": "legion 是点名册变成方阵：leg(点名选出) + ion(聚成结果)——名册上一个个名字被 leg 到一起，最后在广场上站成密密的方阵，那片方阵就是 legion。",
    "examples": [
      {
        "en": "A legion of volunteers arrived to clear the mud from the sports hall.",
        "zh": "一大批志愿者赶来清理体育馆里的淤泥。"
      }
    ],
    "collocations": [
      "a legion of fans",
      "the Roman legion",
      "legions of supporters"
    ],
    "synonyms": [
      "multitude",
      "host",
      "army"
    ],
    "cognates": [
      "college",
      "collegial",
      "legible",
      "legend"
    ],
    "irregularities": [
      "root-teaching-required：legion 是 leg(legere 拣选·阅读) 根的 B2 数量锚点——leg(拣选、聚拢) + -ion(结果) 把“军团”讲成“被点名选出、聚成方阵的队伍”，学生由此看到 leg 不只有“读”，还有“挑人、聚人”的拣选义；再从一支军团放大成“大批”，仍沿同一“聚拢”意象。",
      "义项分层：legion 本义是古罗马的军团编制，现代英语更常用其引申义 a legion of supporters(大批支持者)；两种用法都保留“被拣选聚成一群”的核心，不与 leg-law 的 legis- 或 leg-say 的 leg-/lex- 混淆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₃enh₂-}}\n{{root|en|ine-pro|*leǵ-}}\nAttested (in {{inh|en|enm|-}}, as {{m|enm|legioun}}) around 1200, from {{der|en|fro|legion}}, from {{der|en|la|legiō}}, {{m|la|legionem}}, from {{m|la|legō||to gather, collect}}; akin to {{m|en|legend}}, {{m|en|lecture}}. {{doublet|en|León}}, which was borrowed from Spanish.\n\nGeneralized sense of “a large number” is due to an allusive phrase in Mark 5:9, \"My name is Legion, for we are many\".<ref>{{w|World English Bible|WEB}} [https://ebible.org/engwebu/MRK05.htm#V9 Mark 5:9]: He asked him, “What is your name?”\nHe said to him, “My name is Legion, for we are many.”</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/legion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legislation",
    "surface": "legislation",
    "ipa": {
      "uk": "/ˌlɛd͡ʒɪˈsleɪʃən/",
      "us": "/ˌlɛd͡ʒɪˈsleɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "leg-law"
    ],
    "cefr": "C1",
    "frequencyRank": 3900,
    "difficulty": 2,
    "gloss": "法律；立法过程",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "lex / legis",
        "type": "root",
        "lang": "latin",
        "coreImage": "法律·规则"
      },
      {
        "form": "islation",
        "lemma": "-ātiō（制定行为）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "规则的制定与成文"
      }
    ],
    "morphemeGloss": "leg(法律、规则) + -islation(制定行为)：把规则制定成条文的行为或结果 → 立法；由“制定出来的条文”泛指法律。",
    "mnemonic": "legislation 是规则从口头承诺变成盖章文件的过程：leg(法律) + islation(制定)——议员把一条条建议推进机器，出来的是成捆的正式条文。",
    "examples": [
      {
        "en": "The new legislation requires factories to publish annual emissions data.",
        "zh": "新法律要求工厂公布年度排放数据。"
      }
    ],
    "collocations": [
      "pass legislation",
      "environmental legislation",
      "under the legislation"
    ],
    "synonyms": [
      "laws",
      "statutes",
      "enactment"
    ],
    "cognates": [
      "legislator",
      "legislative",
      "legitimate",
      "legality"
    ],
    "irregularities": [
      "术语分层：legislation 可指抽象的立法过程(a bill goes through legislation)，也可指具体的法律条文(new legislation)；两种用法都来自 leg(lex/legis 法律) + -islation(制定行为)。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legislation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la-lat|lēgislātiō||the giving of the law}}. Morphologically {{suf|en|legislate|ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/legislation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legislator",
    "surface": "legislator",
    "ipa": {
      "uk": "/ˈlɛd͡ʒɪˌsleɪtə/",
      "us": "/ˈlɛd͡ʒɪˌsleɪtɚ/"
    },
    "pos": "n",
    "rootIds": [
      "leg-law"
    ],
    "cefr": "C1",
    "frequencyRank": 9800,
    "difficulty": 2,
    "gloss": "立法者；议员",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "lex / legis",
        "type": "root",
        "lang": "latin",
        "coreImage": "法律·规则"
      },
      {
        "form": "islator",
        "lemma": "-lātor（制定·执行者）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "制定规则的人"
      }
    ],
    "morphemeGloss": "leg(法律) + -islator(制定、执行的人)：负责制定或推动法律的人 → 立法者；在议会语境中即议员。",
    "mnemonic": "legislator 是规则生产线上的搬运工：leg(法律) 被 islator(制定者) 一次次抬进议会大厅，名字写在提案首页，责任也压在肩上。",
    "examples": [
      {
        "en": "The veteran legislator sponsored the bill after consulting local farmers.",
        "zh": "这位资深议员在听取当地农民意见后提出了该法案。"
      }
    ],
    "collocations": [
      "a federal legislator",
      "elected legislator",
      "veteran legislator"
    ],
    "synonyms": [
      "lawmaker",
      "parliamentarian",
      "congressman"
    ],
    "cognates": [
      "legislation",
      "legislative",
      "legitimate",
      "legality"
    ],
    "irregularities": [
      "人物后缀：-lator 是“做…的人”，legislator = legis(法律) + -lator(制定者)，与 translator(翻译者)、moderator(主持人) 同类；本词只取 leg-law 的法律·规则义，不与 leg(legere 阅读) 的 college / legend 相混。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legislator'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|lēgislātor}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/legislator",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legislative",
    "surface": "legislative",
    "ipa": {
      "uk": "/ˈlɛd͡ʒ.ɪ.slə.tɪv/",
      "us": "/ˈlɛd͡ʒ.ɪˌsleɪ.tɪv/"
    },
    "pos": "adj",
    "rootIds": [
      "leg-law"
    ],
    "cefr": "C1",
    "frequencyRank": 7600,
    "difficulty": 2,
    "gloss": "立法的；与制定法律有关的",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "lex / legis",
        "type": "root",
        "lang": "latin",
        "coreImage": "法律·规则"
      },
      {
        "form": "islative",
        "lemma": "-lātīvus（制定的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "规则制定过程的"
      }
    ],
    "morphemeGloss": "leg(法律) + -islative(制定的)：属于法律制定过程或机构的 → 立法的；用来修饰议会、程序、权力等。",
    "mnemonic": "legislative 是一块贴在流程上的标签：leg(法律) 进入 islation(制定) 这条流水线，凡是经过红笔、听证和表决的环节，都盖上 legislative 的章。",
    "examples": [
      {
        "en": "The committee has only advisory powers; its role is legislative rather than judicial.",
        "zh": "该委员会只有咨询权，它的职能是立法性的，而不是司法性的。"
      }
    ],
    "collocations": [
      "legislative assembly",
      "legislative process",
      "legislative powers"
    ],
    "synonyms": [
      "lawmaking",
      "parliamentary",
      "statutory"
    ],
    "cognates": [
      "legislation",
      "legislator",
      "legitimate",
      "legality"
    ],
    "irregularities": [
      "构词对照：legislative(立法的) 是形容词，legislation(立法/法律) 是名词，legislator(立法者) 是人；三者共享 leg(lex/legis 法律) 主干，只靠后缀区分“过程、属性、人物”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legislative'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|legislate|-ive|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/legislative",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legitimate",
    "surface": "legitimate",
    "ipa": {
      "uk": "/lɪˈd͡ʒɪt.ɪ.mət/",
      "us": "/ləˈd͡ʒɪt.ɪ.mət/"
    },
    "pos": "adj",
    "rootIds": [
      "leg-law"
    ],
    "cefr": "B2",
    "frequencyRank": 3100,
    "difficulty": 1,
    "gloss": "合法的；正当的，合理的",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "lex / legis",
        "type": "root",
        "lang": "latin",
        "coreImage": "法律·规则"
      },
      {
        "form": "itimate",
        "lemma": "-timus（依法的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "符合规则标准的"
      }
    ],
    "morphemeGloss": "leg(法律、规则) + -itimate(符合…的)：符合法律或公认规则的 → 合法的；有充分理由、说得通的 → 正当的。",
    "mnemonic": "legitimate 像一张盖了章的通行证：leg(规则) 与 itimate(符合) 对上暗号，门才打开；若理由也盖了章，别人便承认它是 legitimate。",
    "examples": [
      {
        "en": "The court found that the company had obtained the contract by legitimate means.",
        "zh": "法院认定该公司是通过合法手段获得合同的。"
      }
    ],
    "collocations": [
      "a legitimate concern",
      "legitimate business",
      "legitimate heir"
    ],
    "synonyms": [
      "lawful",
      "valid",
      "justified"
    ],
    "antonyms": [
      "illegal",
      "illegitimate"
    ],
    "cognates": [
      "legislation",
      "legislator",
      "legislative",
      "legality"
    ],
    "irregularities": [
      "root-teaching-required：legitimate 是 leg-law(lex/legis) 根的 B2 判断锚点——leg(规则) + -itimate(符合) 把“合法的”讲成“符合规则的”，学生由此同时掌握“合法手段”与“合理担忧”两个常用义；还须与 leg(legere 拣选·阅读) 的 legend / legible 及 leg-say 的 leg- 词族划界。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legitimate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|legitimat}}, {{m|enm|legytymat}}, from {{der|en|la-med|lēgitimātus}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{der|en|la|lēgitimō||to make legal}} (see {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{der|en|la|lēgitimus||lawful}}, originally \"fixed by law, in line with the law,\" from {{der|en|la|lēx||law}}. Originally \"lawfully begotten\".\n\nThe {{glossary|noun}} was derived from the {{glossary|adjective}} within {{w|English}} or earlier by {{glossary|substantivization}} (see {{af|en|-ate|id1=substantive|pos1=noun-forming suffix}}), the {{glossary|verb}} from the {{glossary|adjective}} by {{w|conversion (word formation)|conversion}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/legitimate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legality",
    "surface": "legality",
    "ipa": {
      "uk": "/liˈɡælɪti/",
      "us": "/liˈɡælɪti/"
    },
    "pos": "n",
    "rootIds": [
      "leg-law"
    ],
    "cefr": "C1",
    "frequencyRank": 20500,
    "difficulty": 2,
    "gloss": "合法性；法律性",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "lex / legis",
        "type": "root",
        "lang": "latin",
        "coreImage": "法律·规则"
      },
      {
        "form": "ality",
        "lemma": "-ālitās（性质·状态）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "是否符合法律的性质"
      }
    ],
    "morphemeGloss": "leg(法律、规则) + -ality(性质、状态)：某事物具有法律上的正当性质 → 合法性；对一项行为是否合法的判断。",
    "mnemonic": "legality 是天平上的一盏绿灯：leg(法律) 决定标准，-ality(性质) 只回答“亮不亮”——合同、程序、行为经过它，才会被标为合法。",
    "examples": [
      {
        "en": "The judge asked counsel to address the legality of the search before hearing testimony.",
        "zh": "法官要求律师先说明搜查的合法性，然后再听取证词。"
      }
    ],
    "collocations": [
      "question the legality",
      "under domestic legality",
      "the legality of the decision"
    ],
    "synonyms": [
      "lawfulness",
      "validity",
      "licitness"
    ],
    "cognates": [
      "legislation",
      "legislator",
      "legislative",
      "legitimate"
    ],
    "irregularities": [
      "抽象化路径：legality = legitimate 的名词化，leg(法律) + -ality(性质) 把“符合规则”变成“是否符合规则的性质”；与 illegality(不合法) 构成正反对，前缀 il- 是 in- 在 l 前的同化形。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legality'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|legal|-ity|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/legality",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lexicon",
    "surface": "lexicon",
    "ipa": {
      "uk": "/ˈlɛk.sɪ.kən/",
      "us": "/ˈlɛk.sɪ.kən/"
    },
    "pos": "n",
    "rootIds": [
      "leg-say"
    ],
    "cefr": "C1",
    "frequencyRank": 15200,
    "difficulty": 2,
    "gloss": "词库；某一语言或领域内的全部词汇",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "λέγω / λέγεσθαι / λεκτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "言说·陈述"
      },
      {
        "form": "icon",
        "lemma": "-ικόν（词汇名词）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被说出的词的清单"
      }
    ],
    "morphemeGloss": "leg(说、陈述；在 lexicon 中拼作 lex) + -icon(词汇名词)：一门语言或一个领域里被说出、被记录下来的词的总和 → 词库。",
    "mnemonic": "lexicon 是词语的收件箱：lex(说出口的词) 被 icon(收进清单) 一封封登记，翻译、写小说或学行话时，就从这只箱子里取词。",
    "examples": [
      {
        "en": "The translators updated the project’s lexicon before starting the second volume.",
        "zh": "译者在开始第二卷翻译前更新了项目的词库。"
      }
    ],
    "collocations": [
      "build a lexicon",
      "technical lexicon",
      "the lexicon of jazz"
    ],
    "synonyms": [
      "vocabulary",
      "word bank",
      "glossary"
    ],
    "cognates": [
      "prolegomenon",
      "dialect",
      "prologue",
      "lexical"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池未给出本词行，由 Claude 依 originForm λέγω/λέγεσθαι/λεκτός 补言说·陈述义，词源引文待证据层核验。",
      "形变抓手：lexicon 的 lex- 是 λέγω 词族的“说出的词”形，与 lexical 同源；本词只收“词汇清单”义，不与 leg(legere 拣选·阅读) 的 legend / legible 混淆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lexicon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*leǵ-}}\nThrough {{bor|en|frm|-}} or directly from {{bor|en|la-new|lexicon}}, from {{der|en|gkm|λεξικόν||a lexicon, a dictionary}}, [[ellipsis]] from {{der|en|grc||λεξικὸν βιβλίον|lit=a book of words}}, from {{m|grc|λεξικός||of words}}, from {{m|grc|λέξις||a saying, speech, word}}, from {{m|grc|λέγειν|λέγω|to speak}}, ultimately from {{der|en|ine-pro|*leǵ-||to gather, collect}}.\n\nAttested at least since 1583 (in {{w|William Fulke}}'s ''A Defense of the Sincere and True Translations of the Holy Scriptures into the English tongue'') in the sense 'a dictionary of a classical language'.",
      "sourceUrl": "https://en.wiktionary.org/wiki/lexicon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prolegomenon",
    "surface": "prolegomenon",
    "ipa": {
      "uk": "/ˌpɹəʊlɪˈɡɒmɪnɒn/",
      "us": "/ˌpɹoʊlɪˈɡɑmənɑn/"
    },
    "pos": "n",
    "rootIds": [
      "leg-say"
    ],
    "cefr": "C2",
    "frequencyRank": 62000,
    "difficulty": 3,
    "gloss": "（学术著作前的）长篇序论；导论",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "πρό（在前）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "放在正文之前"
      },
      {
        "form": "leg",
        "lemma": "λέγω / λέγεσθαι / λεκτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "言说·陈述"
      },
      {
        "form": "omenon",
        "lemma": "-ομενον（正在被…的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "正在被说出的导论"
      }
    ],
    "morphemeGloss": "pro-(在前) + leg(说、陈述) + -omenon(正在被…的)：在正式论述之前先被说出来、交代前提的那一部分 → 长篇序论，学术导论。",
    "mnemonic": "prolegomenon 是讲座开场前那盏迟迟不关的灯：pro(先) 把 leg(说的话) 摊在桌上，先讲清“我们凭什么这样谈”，正文才敢开始。",
    "examples": [
      {
        "en": "The philosopher’s prolegomenon challenges assumptions that later chapters take for granted.",
        "zh": "这位哲学家的序论质疑了后面章节视为理所当然的那些假设。"
      }
    ],
    "collocations": [
      "a lengthy prolegomenon",
      "the author’s prolegomenon",
      "prolegomenon to the study"
    ],
    "synonyms": [
      "preamble",
      "foreword",
      "introduction"
    ],
    "cognates": [
      "lexicon",
      "dialect",
      "prologue",
      "lexical"
    ],
    "irregularities": [
      "语体极正式：prolegomenon 是 C2 学术语体，通常指长篇、带批评性的理论准备，不是普通 book introduction；pro-(在前) + leg(说) + -omenon(正在被说出的) 的结构可直接读出“正文前先说的话”。",
      "同组对照：prolegomenon 与 prologue 都有 pro-(在前) + 说，前者是学术著作的长篇前提交代，后者是戏剧或故事的开场段落；两者都属 leg-say，不与 leg(legere) 的 college 相混。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prolegomenon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom the {{uder|en|grc|-}} neuter noun: {{m|grc|προλεγόμενον||that which is said beforehand,}} [plural: {{m|grc|προλεγόμενα}}, from the verb: {{m|grc|προλέγω||I say before[hand]}}] referring to an introduction.",
      "sourceUrl": "https://en.wiktionary.org/wiki/prolegomenon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dialect",
    "surface": "dialect",
    "ipa": {
      "uk": "/ˈdaɪ.əˌlɛkt/",
      "us": "/ˈdaɪ.əˌlɛkt/"
    },
    "pos": "n",
    "rootIds": [
      "leg-say"
    ],
    "cefr": "B2",
    "frequencyRank": 4800,
    "difficulty": 1,
    "gloss": "方言；某一地区特有的语言变体",
    "decomposition": [
      {
        "form": "dia",
        "lemma": "διά（穿过、经由）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "在人群之间穿行"
      },
      {
        "form": "leg",
        "lemma": "λέγω / λέγεσθαι / λεκτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "言说·陈述"
      },
      {
        "form": "ect",
        "lemma": "-εκτ-（说出来的方式）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "地方化的说话方式"
      }
    ],
    "morphemeGloss": "dia-(穿过、在人群之间) + leg(说、陈述) + -ect(说话方式)：在一个地区的人群之间穿行、被共同使用的说法 → 方言。",
    "mnemonic": "dialect 是一条只在本地巷子里流传的声音：dia(在人群之间) + leg(说) ——你从巷口走到巷尾，听到的都是同一条“地方口音的传送带”。",
    "examples": [
      {
        "en": "Visitors could hear a coastal dialect in the market long before they met its speakers at home.",
        "zh": "游客在集市上很早就听到了一种沿海方言，之后才在家中见到说这种方言的人。"
      }
    ],
    "collocations": [
      "speak a dialect",
      "regional dialect",
      "strong local dialect"
    ],
    "synonyms": [
      "vernacular",
      "patois",
      "accent"
    ],
    "cognates": [
      "lexicon",
      "prolegomenon",
      "prologue",
      "lexical"
    ],
    "irregularities": [
      "root-teaching-required：dialect 是 leg-say(λέγω 言说·陈述) 根的 B2 语言锚点——dia-(在人群之间穿行) + leg(说) 把“方言”讲成“在一个地区的人群之间共同流通的说法”，学生由此把 leg 从“读、法律”义中分离出来，先立“说”的核心，再学 lexicon(说出的词库) 与 prologue(在前说的话)；与 leg、leg-law 的 cognates 互不越界。",
      "台账 origin=claude-fallback：机械池未给出本词行，由 Claude 依 originForm λέγω/λέγεσθαι/λεκτός 补言说·陈述义，词源引文待证据层核验。",
      "概念边界：dialect 指有共同语法与词汇系统的地区语言变体，不等于单纯 accent(口音)；教学用“同一条地方话传送带”固定两者差别。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dialect'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|frm:dialecte|tree=1}}\nFrom {{der|en|frm|dialecte}}, from {{der|en|la|dialectos}}, {{m|la|dialectus}}, from {{der|en|grc|διάλεκτος||conversation, the language of a country or a place or a nation, the local idiom which derives from a dominant language}}, from {{m|grc|διαλέγομαι||to participate in a dialogue}}, from {{m|grc|διά||inter, through}} + {{m|grc|λέγω||to speak}}; {{surf|en|dia-|-lect|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dialect",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prologue",
    "surface": "prologue",
    "ipa": {
      "uk": "/ˈpɹəʊlɒɡ/",
      "us": "/ˈpɹoʊlɔɡ/"
    },
    "pos": "n",
    "rootIds": [
      "leg-say"
    ],
    "cefr": "C1",
    "frequencyRank": 12100,
    "difficulty": 2,
    "gloss": "开场白；（戏剧或书籍的）序言",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "πρό（在前）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "放在故事之前"
      },
      {
        "form": "leg",
        "lemma": "λέγω / λέγεσθαι / λεκτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "言说·陈述"
      },
      {
        "form": "ogue",
        "lemma": "-λογία（话语·叙述）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "开头的叙述"
      }
    ],
    "morphemeGloss": "pro-(在前) + leg(说、叙述) + -ogue(话语)：在主要故事之前先说出的那一段话 → 开场白；戏剧或书籍的序言。",
    "mnemonic": "prologue 是舞台大幕拉开前的那束追光：pro(先) + leg(说) ——演员还没登场，灯光先替故事说一句“事情要从很多年前讲起”。",
    "examples": [
      {
        "en": "The author’s prologue explains why the village disappeared from modern maps.",
        "zh": "作者的序言解释了这个村庄为何从现代地图上消失。"
      }
    ],
    "collocations": [
      "write a prologue",
      "the opening prologue",
      "a brief prologue"
    ],
    "synonyms": [
      "foreword",
      "introduction",
      "preface"
    ],
    "cognates": [
      "lexicon",
      "prolegomenon",
      "dialect",
      "lexical"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池未给出本词行，由 Claude 依 originForm λέγω/λέγεσθαι/λεκτός 补言说·陈述义，词源引文待证据层核验。",
      "同前缀分流：prologue 与 prolegomenon 都以 pro-(在前) + 说 开头，但 prologue 是故事或戏剧的简短开场，prolegomenon 是学术著作的长篇理论准备；教学用“追光”与“桌上的前提”两个场景分开。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prologue'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per-|id1=before|*leǵ-}}\nFrom {{inh|en|enm|prologue}}, {{m|enm|prologe}}, from {{der|en|fro|prologue}}, from {{der|en|la|prologus}}, from {{der|en|grc|πρόλογος}}. Equivalent to {{af|en|pro-|-logue|id1=earlier|id2=discourse}}.<ref>{{R:Online Etymology Dictionary}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/prologue",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lexical",
    "surface": "lexical",
    "ipa": {
      "uk": "/ˈlɛksɪkəl/",
      "us": "/ˈlɛksɪkəl/"
    },
    "pos": "adj",
    "rootIds": [
      "leg-say"
    ],
    "cefr": "C1",
    "frequencyRank": 24800,
    "difficulty": 2,
    "gloss": "词汇的；与词项或词语选择有关的",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "λέγω / λέγεσθαι / λεκτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "言说·陈述"
      },
      {
        "form": "ical",
        "lemma": "-ικός（与…有关的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与说出的词有关的"
      }
    ],
    "morphemeGloss": "leg(说、说出的词；在 lexical 中拼作 lex) + -ical(与…有关的)：与一个词库、词项或用词选择有关的 → 词汇的。",
    "mnemonic": "lexical 是词语衣帽间里的标签：lex(说出口的词) 被 ical(与…有关) 分门别类，作者每次换一件“词外套”，都在做 lexical 选择。",
    "examples": [
      {
        "en": "The article examines how lexical choices can reveal a speaker’s social background.",
        "zh": "这篇文章考察了词汇选择如何能透露说话者的社会背景。"
      }
    ],
    "collocations": [
      "lexical analysis",
      "lexical items",
      "lexical gap"
    ],
    "synonyms": [
      "vocabulary-related",
      "word-based",
      "lexicalized"
    ],
    "cognates": [
      "lexicon",
      "prolegomenon",
      "dialect",
      "prologue"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池未给出本词行，由 Claude 依 originForm λέγω/λέγεσθαι/λεκτός 补言说·陈述义，词源引文待证据层核验。",
      "词性分工：lexical 是形容词，lexicon 是名词“词库”；二者共享 lex(说出的词) 词干，教学时把 -ical 当“与…有关的”标签，把 lexicon 当“装词的箱子”，避免把词汇属性与词汇清单混为一谈。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lexical'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|lexis}}, from {{uder|en|grc|λέξις||word}} + [[-al]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/lexical",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-planet",
    "type": "meaning-mcq",
    "wordIds": [
      "planet"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "planet",
    "options": [
      "行星的；全球性的，覆盖整个世界的",
      "行星；（占星语境中的）星体",
      "系外行星；太阳系以外围绕其他恒星运行的行星",
      "行星际的；发生在行星与行星之间的"
    ],
    "optionWordIds": [
      "planetary",
      "planet",
      "exoplanet",
      "interplanetary"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-planet",
    "type": "spell",
    "wordIds": [
      "planet"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "行星；（占星语境中的）星体",
    "rootHint": "plan-wander = 漂泊·迷途",
    "accepted": [
      "planet"
    ]
  },
  {
    "id": "cloze-plan-wander-planet",
    "type": "cloze",
    "wordIds": [
      "planet"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Only one ____ in our solar system is known to support liquid water on its surface.",
    "requiredPos": "n",
    "correctWordId": "planet",
    "options": [
      "manifest",
      "planet",
      "planetary",
      "interplanetary"
    ]
  },
  {
    "id": "mcq-exoplanet",
    "type": "meaning-mcq",
    "wordIds": [
      "exoplanet"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "exoplanet",
    "options": [
      "行星的；全球性的，覆盖整个世界的",
      "行星；（占星语境中的）星体",
      "系外行星；太阳系以外围绕其他恒星运行的行星",
      "行星际的；发生在行星与行星之间的"
    ],
    "optionWordIds": [
      "planetary",
      "planet",
      "exoplanet",
      "interplanetary"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-exoplanet",
    "type": "spell",
    "wordIds": [
      "exoplanet"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "系外行星；太阳系以外围绕其他恒星运行的行星",
    "rootHint": "plan-wander = 漂泊·迷途",
    "accepted": [
      "exoplanet"
    ]
  },
  {
    "id": "cloze-plan-wander-exoplanet",
    "type": "cloze",
    "wordIds": [
      "exoplanet"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The space telescope spotted an ____ circling a star just twelve light-years from Earth.",
    "requiredPos": "n",
    "correctWordId": "exoplanet",
    "options": [
      "interplanetary",
      "planetary",
      "deter",
      "exoplanet"
    ]
  },
  {
    "id": "mcq-planetary",
    "type": "meaning-mcq",
    "wordIds": [
      "planetary"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "planetary",
    "options": [
      "行星的；全球性的，覆盖整个世界的",
      "系外行星；太阳系以外围绕其他恒星运行的行星",
      "天文馆；天象仪放映厅",
      "行星；（占星语境中的）星体"
    ],
    "optionWordIds": [
      "planetary",
      "exoplanet",
      "planetarium",
      "planet"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-planetary",
    "type": "spell",
    "wordIds": [
      "planetary"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "行星的；全球性的，覆盖整个世界的",
    "rootHint": "plan-wander = 漂泊·迷途",
    "accepted": [
      "planetary"
    ]
  },
  {
    "id": "cloze-plan-wander-planetary",
    "type": "cloze",
    "wordIds": [
      "planetary"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Researchers modelled the ____ winds that transport dust across the surface of Mars.",
    "requiredPos": "adj",
    "correctWordId": "planetary",
    "options": [
      "planetary",
      "exoplanet",
      "planet",
      "planetarium"
    ]
  },
  {
    "id": "mcq-planetarium",
    "type": "meaning-mcq",
    "wordIds": [
      "planetarium"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "planetarium",
    "options": [
      "行星；（占星语境中的）星体",
      "行星的；全球性的，覆盖整个世界的",
      "行星际的；发生在行星与行星之间的",
      "天文馆；天象仪放映厅"
    ],
    "optionWordIds": [
      "planet",
      "planetary",
      "interplanetary",
      "planetarium"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-planetarium",
    "type": "spell",
    "wordIds": [
      "planetarium"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "天文馆；天象仪放映厅",
    "rootHint": "plan-wander = 漂泊·迷途",
    "accepted": [
      "planetarium"
    ]
  },
  {
    "id": "cloze-plan-wander-planetarium",
    "type": "cloze",
    "wordIds": [
      "planetarium"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the lecture, the class watched a live show about the seasons in the ____.",
    "requiredPos": "n",
    "correctWordId": "planetarium",
    "options": [
      "interplanetary",
      "prejudicial",
      "planetarium",
      "planetary"
    ]
  },
  {
    "id": "mcq-interplanetary",
    "type": "meaning-mcq",
    "wordIds": [
      "interplanetary"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "interplanetary",
    "options": [
      "系外行星；太阳系以外围绕其他恒星运行的行星",
      "行星际的；发生在行星与行星之间的",
      "天文馆；天象仪放映厅",
      "行星；（占星语境中的）星体"
    ],
    "optionWordIds": [
      "exoplanet",
      "interplanetary",
      "planetarium",
      "planet"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-interplanetary",
    "type": "spell",
    "wordIds": [
      "interplanetary"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "行星际的；发生在行星与行星之间的",
    "rootHint": "plan-wander = 漂泊·迷途",
    "accepted": [
      "interplanetary"
    ]
  },
  {
    "id": "cloze-plan-wander-interplanetary",
    "type": "cloze",
    "wordIds": [
      "interplanetary"
    ],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The probe is now drifting through ____ space after leaving Earth’s orbit.",
    "requiredPos": "adj",
    "correctWordId": "interplanetary",
    "options": [
      "planet",
      "exoplanet",
      "planetarium",
      "interplanetary"
    ]
  },
  {
    "id": "mm-plan-wander",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "plan-wander"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan-wander' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "plan-wander",
    "options": [
      "变化·多样",
      "漂泊·迷途",
      "谷粒·颗粒",
      "首先·初始"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-suggest",
    "type": "meaning-mcq",
    "wordIds": [
      "suggest"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "suggest",
    "options": [
      "好战的；寻衅的，敌对的",
      "建议，提议；使人想到",
      "消化（食物）；理解并整理（信息）",
      "手势，姿势；（表示态度的）示意动作"
    ],
    "optionWordIds": [
      "belligerent",
      "suggest",
      "digest",
      "gesture"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-suggest",
    "type": "spell",
    "wordIds": [
      "suggest"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "建议，提议；使人想到",
    "rootHint": "ger-bear = 承担·携带",
    "accepted": [
      "suggest"
    ]
  },
  {
    "id": "cloze-ger-bear-suggest",
    "type": "cloze",
    "wordIds": [
      "suggest"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the manager asked for ideas, the intern began to ______ a simpler workflow.",
    "requiredPos": "v",
    "correctWordId": "suggest",
    "options": [
      "belligerent",
      "gesture",
      "congestion",
      "suggest"
    ]
  },
  {
    "id": "mcq-digest",
    "type": "meaning-mcq",
    "wordIds": [
      "digest"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "digest",
    "options": [
      "手势，姿势；（表示态度的）示意动作",
      "好战的；寻衅的，敌对的",
      "拥堵；充血，拥塞",
      "消化（食物）；理解并整理（信息）"
    ],
    "optionWordIds": [
      "gesture",
      "belligerent",
      "congestion",
      "digest"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-digest",
    "type": "spell",
    "wordIds": [
      "digest"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "消化（食物）；理解并整理（信息）",
    "rootHint": "ger-bear = 承担·携带",
    "accepted": [
      "digest"
    ]
  },
  {
    "id": "cloze-ger-bear-digest",
    "type": "cloze",
    "wordIds": [
      "digest"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The seminar was too dense; we need a day to ______ its conclusions before drafting a response.",
    "requiredPos": "v",
    "correctWordId": "digest",
    "options": [
      "digest",
      "congestion",
      "belligerent",
      "gesture"
    ]
  },
  {
    "id": "mcq-congestion",
    "type": "meaning-mcq",
    "wordIds": [
      "congestion"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "congestion",
    "options": [
      "好战的；寻衅的，敌对的",
      "消化（食物）；理解并整理（信息）",
      "手势，姿势；（表示态度的）示意动作",
      "拥堵；充血，拥塞"
    ],
    "optionWordIds": [
      "belligerent",
      "digest",
      "gesture",
      "congestion"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-congestion",
    "type": "spell",
    "wordIds": [
      "congestion"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "拥堵；充血，拥塞",
    "rootHint": "ger-bear = 承担·携带",
    "accepted": [
      "congestion"
    ]
  },
  {
    "id": "cloze-ger-bear-congestion",
    "type": "cloze",
    "wordIds": [
      "congestion"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A broken-down lorry caused severe ______ on the motorway for nearly four hours.",
    "requiredPos": "n",
    "correctWordId": "congestion",
    "options": [
      "suggest",
      "belligerent",
      "congestion",
      "digest"
    ]
  },
  {
    "id": "mcq-gesture",
    "type": "meaning-mcq",
    "wordIds": [
      "gesture"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gesture",
    "options": [
      "消化（食物）；理解并整理（信息）",
      "好战的；寻衅的，敌对的",
      "手势，姿势；（表示态度的）示意动作",
      "建议，提议；使人想到"
    ],
    "optionWordIds": [
      "digest",
      "belligerent",
      "gesture",
      "suggest"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-gesture",
    "type": "spell",
    "wordIds": [
      "gesture"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "手势，姿势；（表示态度的）示意动作",
    "rootHint": "ger-bear = 承担·携带",
    "accepted": [
      "gesture"
    ]
  },
  {
    "id": "cloze-ger-bear-gesture",
    "type": "cloze",
    "wordIds": [
      "gesture"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The referee raised a flag, a clear ______ that play should stop.",
    "requiredPos": "n",
    "correctWordId": "gesture",
    "options": [
      "digest",
      "gesture",
      "suggest",
      "belligerent"
    ]
  },
  {
    "id": "mcq-belligerent",
    "type": "meaning-mcq",
    "wordIds": [
      "belligerent"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "belligerent",
    "options": [
      "拥堵；充血，拥塞",
      "消化（食物）；理解并整理（信息）",
      "好战的；寻衅的，敌对的",
      "建议，提议；使人想到"
    ],
    "optionWordIds": [
      "congestion",
      "digest",
      "belligerent",
      "suggest"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-belligerent",
    "type": "spell",
    "wordIds": [
      "belligerent"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "好战的；寻衅的，敌对的",
    "rootHint": "ger-bear = 承担·携带",
    "accepted": [
      "belligerent"
    ]
  },
  {
    "id": "cloze-ger-bear-belligerent",
    "type": "cloze",
    "wordIds": [
      "belligerent"
    ],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her ______ questions made the witness shrink back from the microphone.",
    "requiredPos": "adj",
    "correctWordId": "belligerent",
    "options": [
      "gesture",
      "belligerent",
      "digest",
      "suggest"
    ]
  },
  {
    "id": "mm-ger-bear",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ger-bear"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ger-bear' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ger-bear",
    "options": [
      "胃·腹腔",
      "承担·携带",
      "切分·份额",
      "圆环·旋环"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-college",
    "type": "meaning-mcq",
    "wordIds": [
      "college"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "college",
    "options": [
      "同事般友好的；共同治理的",
      "军团；大批（人或事物）",
      "学院；（美式）大学；（英式）书院",
      "传说，传奇；传奇人物"
    ],
    "optionWordIds": [
      "collegial",
      "legion",
      "college",
      "legend"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-college",
    "type": "spell",
    "wordIds": [
      "college"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "学院；（美式）大学；（英式）书院",
    "rootHint": "leg = 拣选·阅读",
    "accepted": [
      "college"
    ]
  },
  {
    "id": "cloze-leg-college",
    "type": "cloze",
    "wordIds": [
      "college"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After secondary school, she enrolled at a nearby ______ to study nursing.",
    "requiredPos": "n",
    "correctWordId": "college",
    "options": [
      "legible",
      "college",
      "collegial",
      "innumerate"
    ]
  },
  {
    "id": "mcq-collegial",
    "type": "meaning-mcq",
    "wordIds": [
      "collegial"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "collegial",
    "options": [
      "传说，传奇；传奇人物",
      "军团；大批（人或事物）",
      "同事般友好的；共同治理的",
      "字迹清楚的；易读的"
    ],
    "optionWordIds": [
      "legend",
      "legion",
      "collegial",
      "legible"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-collegial",
    "type": "spell",
    "wordIds": [
      "collegial"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "同事般友好的；共同治理的",
    "rootHint": "leg = 拣选·阅读",
    "accepted": [
      "collegial"
    ]
  },
  {
    "id": "cloze-leg-collegial",
    "type": "cloze",
    "wordIds": [
      "collegial"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Despite their different departments, the professors maintained a ______ atmosphere at every meeting.",
    "requiredPos": "adj",
    "correctWordId": "collegial",
    "options": [
      "college",
      "legion",
      "legend",
      "collegial"
    ]
  },
  {
    "id": "mcq-legible",
    "type": "meaning-mcq",
    "wordIds": [
      "legible"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legible",
    "options": [
      "同事般友好的；共同治理的",
      "字迹清楚的；易读的",
      "军团；大批（人或事物）",
      "传说，传奇；传奇人物"
    ],
    "optionWordIds": [
      "collegial",
      "legible",
      "legion",
      "legend"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-legible",
    "type": "spell",
    "wordIds": [
      "legible"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "字迹清楚的；易读的",
    "rootHint": "leg = 拣选·阅读",
    "accepted": [
      "legible"
    ]
  },
  {
    "id": "cloze-leg-legible",
    "type": "cloze",
    "wordIds": [
      "legible"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Please rewrite the form in ink because the original handwriting is barely ______.",
    "requiredPos": "adj",
    "correctWordId": "legible",
    "options": [
      "legible",
      "legend",
      "legion",
      "college"
    ]
  },
  {
    "id": "mcq-legend",
    "type": "meaning-mcq",
    "wordIds": [
      "legend"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legend",
    "options": [
      "字迹清楚的；易读的",
      "传说，传奇；传奇人物",
      "同事般友好的；共同治理的",
      "学院；（美式）大学；（英式）书院"
    ],
    "optionWordIds": [
      "legible",
      "legend",
      "collegial",
      "college"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-legend",
    "type": "spell",
    "wordIds": [
      "legend"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "传说，传奇；传奇人物",
    "rootHint": "leg = 拣选·阅读",
    "accepted": [
      "legend"
    ]
  },
  {
    "id": "cloze-leg-legend",
    "type": "cloze",
    "wordIds": [
      "legend"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In local ______, the saint could calm storms by ringing a bell.",
    "requiredPos": "n",
    "correctWordId": "legend",
    "options": [
      "collegial",
      "nutritious",
      "legible",
      "legend"
    ]
  },
  {
    "id": "mcq-legion",
    "type": "meaning-mcq",
    "wordIds": [
      "legion"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legion",
    "options": [
      "军团；大批（人或事物）",
      "字迹清楚的；易读的",
      "同事般友好的；共同治理的",
      "传说，传奇；传奇人物"
    ],
    "optionWordIds": [
      "legion",
      "legible",
      "collegial",
      "legend"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-legion",
    "type": "spell",
    "wordIds": [
      "legion"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "军团；大批（人或事物）",
    "rootHint": "leg = 拣选·阅读",
    "accepted": [
      "legion"
    ]
  },
  {
    "id": "cloze-leg-legion",
    "type": "cloze",
    "wordIds": [
      "legion"
    ],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A ______ of protesters waited outside the ministry, each holding a hand-painted sign.",
    "requiredPos": "n",
    "correctWordId": "legion",
    "options": [
      "colorless",
      "legible",
      "legion",
      "collegial"
    ]
  },
  {
    "id": "mm-leg",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "leg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "leg",
    "options": [
      "拣选·阅读",
      "生长·壮大",
      "时间",
      "神经·筋腱"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-legislation",
    "type": "meaning-mcq",
    "wordIds": [
      "legislation"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legislation",
    "options": [
      "立法者；议员",
      "合法性；法律性",
      "法律；立法过程",
      "立法的；与制定法律有关的"
    ],
    "optionWordIds": [
      "legislator",
      "legality",
      "legislation",
      "legislative"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-legislation",
    "type": "spell",
    "wordIds": [
      "legislation"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "法律；立法过程",
    "rootHint": "leg-law = 法律·规则",
    "accepted": [
      "legislation"
    ]
  },
  {
    "id": "cloze-leg-law-legislation",
    "type": "cloze",
    "wordIds": [
      "legislation"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Parliament passed new ______ requiring all factories to report emissions.",
    "requiredPos": "n",
    "correctWordId": "legislation",
    "options": [
      "legislative",
      "conform",
      "legislation",
      "legitimate"
    ]
  },
  {
    "id": "mcq-legislator",
    "type": "meaning-mcq",
    "wordIds": [
      "legislator"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legislator",
    "options": [
      "合法的；正当的，合理的",
      "法律；立法过程",
      "合法性；法律性",
      "立法者；议员"
    ],
    "optionWordIds": [
      "legitimate",
      "legislation",
      "legality",
      "legislator"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-legislator",
    "type": "spell",
    "wordIds": [
      "legislator"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "立法者；议员",
    "rootHint": "leg-law = 法律·规则",
    "accepted": [
      "legislator"
    ]
  },
  {
    "id": "cloze-leg-law-legislator",
    "type": "cloze",
    "wordIds": [
      "legislator"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The veteran ______ sponsored the bill after consulting local farmers.",
    "requiredPos": "n",
    "correctWordId": "legislator",
    "options": [
      "disparate",
      "legislator",
      "legitimate",
      "legislative"
    ]
  },
  {
    "id": "mcq-legislative",
    "type": "meaning-mcq",
    "wordIds": [
      "legislative"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legislative",
    "options": [
      "合法性；法律性",
      "立法者；议员",
      "立法的；与制定法律有关的",
      "法律；立法过程"
    ],
    "optionWordIds": [
      "legality",
      "legislator",
      "legislative",
      "legislation"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-legislative",
    "type": "spell",
    "wordIds": [
      "legislative"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "立法的；与制定法律有关的",
    "rootHint": "leg-law = 法律·规则",
    "accepted": [
      "legislative"
    ]
  },
  {
    "id": "cloze-leg-law-legislative",
    "type": "cloze",
    "wordIds": [
      "legislative"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A ______ review found that the agency had exceeded its authority.",
    "requiredPos": "adj",
    "correctWordId": "legislative",
    "options": [
      "legislative",
      "legality",
      "legislation",
      "legislator"
    ]
  },
  {
    "id": "mcq-legitimate",
    "type": "meaning-mcq",
    "wordIds": [
      "legitimate"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legitimate",
    "options": [
      "合法的；正当的，合理的",
      "合法性；法律性",
      "立法的；与制定法律有关的",
      "法律；立法过程"
    ],
    "optionWordIds": [
      "legitimate",
      "legality",
      "legislative",
      "legislation"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-legitimate",
    "type": "spell",
    "wordIds": [
      "legitimate"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "合法的；正当的，合理的",
    "rootHint": "leg-law = 法律·规则",
    "accepted": [
      "legitimate"
    ]
  },
  {
    "id": "cloze-leg-law-legitimate",
    "type": "cloze",
    "wordIds": [
      "legitimate"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The union argued that the strike was a ______ response to months of unpaid wages.",
    "requiredPos": "adj",
    "correctWordId": "legitimate",
    "options": [
      "legality",
      "legislation",
      "legislator",
      "legitimate"
    ]
  },
  {
    "id": "mcq-legality",
    "type": "meaning-mcq",
    "wordIds": [
      "legality"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legality",
    "options": [
      "法律；立法过程",
      "合法的；正当的，合理的",
      "立法的；与制定法律有关的",
      "合法性；法律性"
    ],
    "optionWordIds": [
      "legislation",
      "legitimate",
      "legislative",
      "legality"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-legality",
    "type": "spell",
    "wordIds": [
      "legality"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "合法性；法律性",
    "rootHint": "leg-law = 法律·规则",
    "accepted": [
      "legality"
    ]
  },
  {
    "id": "cloze-leg-law-legality",
    "type": "cloze",
    "wordIds": [
      "legality"
    ],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The judge asked counsel to address the ______ of the search before hearing testimony.",
    "requiredPos": "n",
    "correctWordId": "legality",
    "options": [
      "legality",
      "legitimate",
      "legislative",
      "describe"
    ]
  },
  {
    "id": "mm-leg-law",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "leg-law"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-law' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "leg-law",
    "options": [
      "推动",
      "双倍·对折",
      "法律·规则",
      "折叠·层叠"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-lexicon",
    "type": "meaning-mcq",
    "wordIds": [
      "lexicon"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lexicon",
    "options": [
      "词库；某一语言或领域内的全部词汇",
      "方言；某一地区特有的语言变体",
      "开场白；（戏剧或书籍的）序言",
      "（学术著作前的）长篇序论；导论"
    ],
    "optionWordIds": [
      "lexicon",
      "dialect",
      "prologue",
      "prolegomenon"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-lexicon",
    "type": "spell",
    "wordIds": [
      "lexicon"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "词库；某一语言或领域内的全部词汇",
    "rootHint": "leg-say = 言说·陈述",
    "accepted": [
      "lexicon"
    ]
  },
  {
    "id": "cloze-leg-say-lexicon",
    "type": "cloze",
    "wordIds": [
      "lexicon"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Translators checked each term against the approved ______ of legal terminology.",
    "requiredPos": "n",
    "correctWordId": "lexicon",
    "options": [
      "rotate",
      "normative",
      "lexicon",
      "lexical"
    ]
  },
  {
    "id": "mcq-prolegomenon",
    "type": "meaning-mcq",
    "wordIds": [
      "prolegomenon"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prolegomenon",
    "options": [
      "（学术著作前的）长篇序论；导论",
      "词汇的；与词项或词语选择有关的",
      "词库；某一语言或领域内的全部词汇",
      "开场白；（戏剧或书籍的）序言"
    ],
    "optionWordIds": [
      "prolegomenon",
      "lexical",
      "lexicon",
      "prologue"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-prolegomenon",
    "type": "spell",
    "wordIds": [
      "prolegomenon"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（学术著作前的）长篇序论；导论",
    "rootHint": "leg-say = 言说·陈述",
    "accepted": [
      "prolegomenon"
    ]
  },
  {
    "id": "cloze-leg-say-prolegomenon",
    "type": "cloze",
    "wordIds": [
      "prolegomenon"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The scholar’s dense ______ prepares readers for the arguments that follow in eight chapters.",
    "requiredPos": "n",
    "correctWordId": "prolegomenon",
    "options": [
      "lexical",
      "prolegomenon",
      "annotate",
      "verisimilar"
    ]
  },
  {
    "id": "mcq-dialect",
    "type": "meaning-mcq",
    "wordIds": [
      "dialect"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dialect",
    "options": [
      "词汇的；与词项或词语选择有关的",
      "开场白；（戏剧或书籍的）序言",
      "方言；某一地区特有的语言变体",
      "（学术著作前的）长篇序论；导论"
    ],
    "optionWordIds": [
      "lexical",
      "prologue",
      "dialect",
      "prolegomenon"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-dialect",
    "type": "spell",
    "wordIds": [
      "dialect"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "方言；某一地区特有的语言变体",
    "rootHint": "leg-say = 言说·陈述",
    "accepted": [
      "dialect"
    ]
  },
  {
    "id": "cloze-leg-say-dialect",
    "type": "cloze",
    "wordIds": [
      "dialect"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Although they all spoke the national language, the workers used a local ______ during breaks.",
    "requiredPos": "n",
    "correctWordId": "dialect",
    "options": [
      "lexical",
      "dialect",
      "labile",
      "efficient"
    ]
  },
  {
    "id": "mcq-prologue",
    "type": "meaning-mcq",
    "wordIds": [
      "prologue"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prologue",
    "options": [
      "（学术著作前的）长篇序论；导论",
      "词库；某一语言或领域内的全部词汇",
      "词汇的；与词项或词语选择有关的",
      "开场白；（戏剧或书籍的）序言"
    ],
    "optionWordIds": [
      "prolegomenon",
      "lexicon",
      "lexical",
      "prologue"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-prologue",
    "type": "spell",
    "wordIds": [
      "prologue"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "开场白；（戏剧或书籍的）序言",
    "rootHint": "leg-say = 言说·陈述",
    "accepted": [
      "prologue"
    ]
  },
  {
    "id": "cloze-leg-say-prologue",
    "type": "cloze",
    "wordIds": [
      "prologue"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The director wrote a brief ______ that set the story thirty years before the main action.",
    "requiredPos": "n",
    "correctWordId": "prologue",
    "options": [
      "lexical",
      "corporate",
      "scissile",
      "prologue"
    ]
  },
  {
    "id": "mcq-lexical",
    "type": "meaning-mcq",
    "wordIds": [
      "lexical"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lexical",
    "options": [
      "词汇的；与词项或词语选择有关的",
      "开场白；（戏剧或书籍的）序言",
      "词库；某一语言或领域内的全部词汇",
      "方言；某一地区特有的语言变体"
    ],
    "optionWordIds": [
      "lexical",
      "prologue",
      "lexicon",
      "dialect"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-lexical",
    "type": "spell",
    "wordIds": [
      "lexical"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "词汇的；与词项或词语选择有关的",
    "rootHint": "leg-say = 言说·陈述",
    "accepted": [
      "lexical"
    ]
  },
  {
    "id": "cloze-leg-say-lexical",
    "type": "cloze",
    "wordIds": [
      "lexical"
    ],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Teachers should ask learners to collect ______ items from authentic newspaper articles.",
    "requiredPos": "adj",
    "correctWordId": "lexical",
    "options": [
      "prolegomenon",
      "lexical",
      "lexicon",
      "prologue"
    ]
  },
  {
    "id": "mm-leg-say",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "leg-say"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-say' group-15"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "leg-say",
    "options": [
      "编排·整顿",
      "统治·起始",
      "水·洪流",
      "言说·陈述"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-plan-wander-planet",
    "translation": "在太阳系中，只有一颗行星已知能在其表面维持液态水。",
    "explanation": "Only one 后需要单数名词，in our solar system 把范围限定在太阳系内，support liquid water 则指向“有表面环境的天体”。plan(漂泊的星) + -et(天体) 正是“游走的星”，故选 planet；exoplanet 按定义位于太阳系之外，与 in our solar system 直接冲突，planetary 是形容词不能作 one 的同位中心词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-wander-exoplanet",
    "translation": "太空望远镜发现了一颗绕着距地球仅十二光年的恒星运行的系外行星。",
    "explanation": "an 后需要以元音音素开头的单数名词，circling a star 与 twelve light-years from Earth 说明目标在太阳系外且围绕另一颗恒星；space telescope 是发现工具。exo-(外部) + plan(游走的星) + -et(天体) 正是“系外行星”，故选 exoplanet；planet 缺少 an 的读音条件，也未说明“太阳系外”，planetary 为形容词不能作 spotted 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-wander-planetary",
    "translation": "研究人员模拟了把尘埃输送到火星表面各处的行星风。",
    "explanation": "the 后、winds 前需要形容词，transport dust across the surface of Mars 把语境限定为火星这一颗行星内部的大气活动；modelled 说明这是对行星尺度现象的模拟。plan(游走的星) + -ary(与…有关的) 构成“行星的”，故选 planetary；interplanetary 强调行星之间而非火星表面，planet 是名词无法修饰 winds。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-wander-planetarium",
    "translation": "讲座结束后，全班在天文馆观看了一场关于四季的现场演示。",
    "explanation": "in the 后需要表示场所的名词，watched a live show 说明这里是可以观看演示的建筑；after the lecture 与 the class 提示校园参观场景。plan(游走的星) + -arium(展示场所) 即“展示游走天体的场所”，故选 planetarium；planet 与 exoplanet 是天体而非地点，planetary 是形容词，均不能跟在 in the 之后。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-wander-interplanetary",
    "translation": "探测器离开地球轨道后，如今正漂浮在行星际空间中。",
    "explanation": "through 后需要名词，space 是中心词，after leaving Earth’s orbit 说明探测器已进入地球与其它行星之间的区域；drifting 强调无动力的漫长漂移。inter-(在…之间) + plan(游走的星) + -ary(与…有关的) 正是“行星际的”，interplanetary space 是固定说法，故选 interplanetary；planetary space 不是该语境的固定表达，planet 是名词无法作 space 的前置修饰语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-ger-bear-suggest",
    "translation": "经理征求想法时，实习生开始建议一种更简单的工作流程。",
    "explanation": "began to 后需要动词，a simpler workflow 是被提出的方案，asked for ideas 说明这是征询建议的会议场景；intern 是提出想法的人。sub-(从下往上) + ger(携带) 在 suggest 中拼作 gest，讲成“把想法托到别人面前”，故选 suggest；digest 需要先有信息或食物作对象，congestion 与 belligerent 是名词和形容词，均不能作 to 的谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-ger-bear-digest",
    "translation": "那场研讨会内容太密，我们需要一天时间消化它的结论，然后再起草回应。",
    "explanation": "need a day to 后需要动词，its conclusions 是需要被处理的对象，before drafting a response 表明这是从信息到行动的中间步骤；dense 说明内容难以一次吸收。dis-(分开) + ger(处理) 讲成“把信息分成小块逐项带走”，故选 digest；suggest 要求提出新方案，而这里是对已有结论的理解整理，congestion 与 belligerent 不是动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-ger-bear-congestion",
    "translation": "一辆抛锚的卡车导致高速公路严重拥堵近四个小时。",
    "explanation": "severe 后需要名词，on the motorway 与 for nearly four hours 说明道路被车辆占满且持续时间长；broken-down lorry 是堵塞源头。con-(聚到一起) + gest(运到一起) + -ion(结果) 正是“太多东西运到同一处却无法流动”，故选 congestion；gesture 是身体动作，belligerent 是形容词，suggest 与 digest 是动词，都不能跟在 severe 之后。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-ger-bear-gesture",
    "translation": "裁判举起一面旗，这个清楚的示意动作表明比赛应当停止。",
    "explanation": "a clear 后需要名词，that play should stop 解释这个动作传达的内容，referee 与 flag 构成体育裁判场景。gest(用身体携带意思) + -ure(动作) 正是“用手势把意思带出来”，故选 gesture；congestion 是拥堵状态，belligerent 是态度形容词，suggest 与 digest 是动词，均不能作 a clear 的中心词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-ger-bear-belligerent",
    "translation": "她那寻衅的提问让证人缩回了话筒后面。",
    "explanation": "questions 前需要形容词，made the witness shrink back 说明言辞带有攻击性，microphone 与 witness 提示质询场合。belli-(战争) + ger(承担、进行) + -ent(正在…的) 讲成“随身带着战争、随时要开战的”，故选 belligerent；gesture 是名词，congestion 是名词，suggest 与 digest 是动词，都无法修饰 questions。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-college",
    "translation": "中学毕业后，她进入附近的一所学院学习护理。",
    "explanation": "enrolled at 后需要表示学校的名词，a nearby 限定地点，to study nursing 指明入学目的；after secondary school 说明她刚完成中学阶段。col-(共同) + leg(拣选、聚拢) + -e(团体) 讲成“被共同选出的人组成的共同体”，故选 college；collegial 是形容词，legible 与 legend 不能作 enrolled at 的宾语，legion 虽是名词但指军队或大批人而非学校。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-collegial",
    "translation": "尽管来自不同系，这些教授在每次会议上都保持着同事般友好的气氛。",
    "explanation": "atmosphere 前需要形容词，despite their different departments 与 at every meeting 说明不同专业的人仍平等相处；maintained 提示这是一种持续的组织氛围。col-(共同) + leg(同选共同体) + -ial(与…有关的) 正是“同事般友好的”，故选 collegial；college 是名词，legible 修饰字迹，legend 与 legion 均不能作 atmosphere 的前置定语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-legible",
    "translation": "请用墨水重填这张表，因为原来的字迹几乎看不清楚。",
    "explanation": "barely 后需要形容词，rewrite the form in ink 是补救措施，original handwriting 是被评价的对象；barely 与 barely 后的状态构成“勉强能读”的对照。leg(读) + -ible(能够…的) 即“字能够被读出来”，故选 legible；college 与 legend 是名词，collegial 修饰人际关系，legion 指大批人，均不能说明字迹。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-legend",
    "translation": "在当地传说中，那位圣人只要敲钟就能平息风暴。",
    "explanation": "In local 后需要名词，the saint could calm storms by ringing a bell 是被传述的神奇故事；local 提示这是地方性的口头传统。leg(读) + -enda(应被读之物) 讲成“一代代读下去的故事”，故选 legend；legion 指军团或大批人，不能与“圣人平息风暴”构成传统故事，legible 是形容词，college 与 collegial 也不符合故事语境。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-legion",
    "translation": "一大群抗议者等在部门外，每人手里都举着一块手绘标语牌。",
    "explanation": "A 后需要单数可数名词，of protesters 是数量结构，each holding a hand-painted sign 说明人数众多且分散站立；outside the ministry 指明抗议现场。leg(拣选、聚拢) + -ion(结果) 把“一大群人”讲成“被聚成一支大军”，故选 legion；college 与 legend 不能与 of protesters 构成数量表达，collegial 与 legible 是形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-law-legislation",
    "translation": "议会通过了要求所有工厂公布排放数据的新法律。",
    "explanation": "passed 后需要名词作宾语，new 是前置定语，requiring all factories to report emissions 解释条文内容；Parliament 与 factories 指向国家层面的成文规定。leg(法律) + -islation(制定行为) 即“制定出来的法律条文”，故选 legislation；legislative 是形容词不能作 passed 的宾语，legislator 指人，legitimate 与 legality 是形容词和抽象名词，均不指“通过的条文”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-law-legislator",
    "translation": "这位资深议员在听取当地农民意见后提出了该法案。",
    "explanation": "The veteran 后需要表示人的名词，sponsored the bill 是立法行为，after consulting local farmers 说明其工作需要听取选民意见；bill 是待审议的法案。leg(法律) + -islator(制定者) 正是“制定或推动法律的人”，故选 legislator；legislation 是法律本身，legislative 是形容词，legitimate 与 legality 无法作 sponsored 的主语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-law-legislative",
    "translation": "一次立法审查发现，该机构已经越权。",
    "explanation": "review 前需要形容词，found that the agency had exceeded its authority 说明审查针对机构是否有权采取行动；A 与 review 构成一项正式检查。leg(法律) + -islative(制定的) 即“与立法过程有关的”，故选 legislative；legislation 是名词不能修饰 review，legislator 指人，legitimate 描述事物是否正当，legality 是抽象名词，均不符合定语位置。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-law-legitimate",
    "translation": "工会辩称，这次罢工是对数月欠薪的正当回应。",
    "explanation": "response 前需要形容词，to months of unpaid wages 说明罢工有现实原因，The union argued 提示这是一场正当性争论；a 与 response 构成单数名词短语。leg(规则) + -itimate(符合) 即“符合公认理由的”，故选 legitimate；legislative response 可能被误解为“立法机关作出的回应”，但主语是工会，语义不合，legality 是名词、legislation 是条文、legislator 是人。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-law-legality",
    "translation": "法官要求律师先说明搜查的合法性，然后再听取证词。",
    "explanation": "the 后、of the search 前需要抽象名词，address 表示在法庭上论述，before hearing testimony 说明先解决程序问题；judge 与 counsel 构成庭审场景。leg(法律) + -ality(性质) 即“是否符合法律的性质”，故选 legality；legitimate 是形容词不能作 address 的宾语，legislation 指法律条文而非该项搜查的性质，legislator 与 legislative 分别指人和立法过程。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-say-lexicon",
    "translation": "译者把每个术语都与获准使用的法律术语词库核对了一遍。",
    "explanation": "approved 后需要名词，of legal terminology 限定这份清单的专业范围，checked each term against 说明译者在比对已有词汇；translators 与 project 语境指向术语管理。leg(说、说出的词) + -icon(词汇名词) 即“词的总和”，故选 lexicon；dialect 是地区语言变体，prologue 与 prolegomenon 是文本的开头部分，lexical 是形容词，均不能作 against 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-say-prolegomenon",
    "translation": "这位学者内容艰深的序论，为后面八章将要展开的论证做好了准备。",
    "explanation": "dense 后需要名词，prepares readers for the arguments 表明它位于正文论证之前并承担铺垫功能，in eight chapters 说明这是一部篇幅较长的学术著作。pro-(在前) + leg(说) + -omenon(正在被说出的) 即“正文前先说的话”，故选 prolegomenon；prologue 通常是故事或戏剧的简短开场，不能自然搭配 eight chapters 的理论前提，lexicon 与 dialect 不是文本前言，lexical 是形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-say-dialect",
    "translation": "尽管他们都说国语，工人们休息时仍会使用当地方言。",
    "explanation": "a local 后需要名词，during breaks 说明这是非正式的日常交谈，although they all spoke the national language 构成“国语之外还有地区变体”的对照；workers 与 local 提示同一地区人群。dia-(在人群之间穿行) + leg(说) + -ect(说话方式) 即“在本地人群之间流通的说法”，故选 dialect；lexicon 是词汇清单，prologue 与 prolegomenon 是文本前言，lexical 是形容词，都不能被 a local 修饰。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-say-prologue",
    "translation": "导演写了一段简短的开场白，把故事时间设定在主要情节发生的三十年前。",
    "explanation": "a brief 后需要名词，that set the story thirty years before the main action 解释这段文字的叙事功能；director 与 story 指向戏剧或影视作品。pro-(在前) + leg(叙述) + -ogue(话语) 正是“在主要故事之前说出的话”，故选 prologue；prolegomenon 指学术著作的长篇序论，与 director 和 main action 的语境不合，lexicon 与 dialect 是词汇和语言变体，lexical 是形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-say-lexical",
    "translation": "教师应让学习者从真实的报纸文章中收集词汇项。",
    "explanation": "items 前需要形容词，from authentic newspaper articles 指语料来源，collect ... items 说明任务是记录词语单位；learners 与 teachers 构成语言课堂。leg(说出的词) + -ical(与…有关的) 即“与词项有关的”，故选 lexical；lexicon 是名词“词库”不能修饰 items，prologue 与 prolegomenon 是文本前言，dialect 是语言变体，均不构成“词汇项”这一搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "plan-wander",
    "senses": [
      {
        "sense": "天空中游走的星",
        "gloss": "plan + -et：在恒星背景上移动、看似迷途的天体",
        "hook": "恒星钉在跑道中央，planet 是不停绕圈的跑者",
        "words": [
          "planet"
        ]
      },
      {
        "sense": "门外的游走星",
        "gloss": "exo- + plan + -et：太阳系之外围绕另一恒星运行的行星",
        "hook": "把太阳系想成一栋房子，exo 把跑者推到门外",
        "words": [
          "exoplanet"
        ]
      },
      {
        "sense": "属于游走星的属性",
        "gloss": "plan + -et + -ary：与行星这一游走天体有关的",
        "hook": "把 planet 放进形容词模具，贴上“属于它的”标签",
        "words": [
          "planetary"
        ]
      },
      {
        "sense": "看游走星的场所",
        "gloss": "plan + -et + -arium：专门展示游走天体运行的建筑",
        "hook": "屋顶是黑幕，投影仪让游走的星在头顶重新跑一圈",
        "words": [
          "planetarium"
        ]
      },
      {
        "sense": "行星与行星之间",
        "gloss": "inter- + plan + -et + -ary：发生在游走星彼此之间的",
        "hook": "航天器从一颗跑者的轨道跳到另一颗，走的正是这条门缝",
        "words": [
          "interplanetary"
        ]
      }
    ],
    "memoryHook": "πλάνος/πλανάομαι「漂泊、迷途」：plan 是那颗总在绕圈的跑者——它是 planet，跑到太阳系外是 exoplanet，贴上属性标签是 planetary，被关进展厅是 planetarium，走在两颗星之间是 interplanetary；本根不含 plānus 平坦义。",
    "analogies": [
      "planet 与 exoplanet 共用 plan + -et「游走的星」：planet 是太阳系内的跑者，exo- 把它推到太阳系外；一个讲位置，一个讲身份。",
      "planetary 与 interplanetary 都由 plan + -ary 构成：planetary 是“属于一颗游走星的”，inter- 则把范围夹在两颗游走星之间；一个向内描述天体，一个向外连接天体。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "rootId": "ger-bear",
    "senses": [
      {
        "sense": "把想法托上来",
        "gloss": "sub- + ger(拼作 gest)：把一个想法从下面递到别人面前",
        "hook": "桌底托出一张写有方案的纸，纸一露头全桌都看见",
        "words": [
          "suggest"
        ]
      },
      {
        "sense": "分开带走处理",
        "gloss": "dis- + ger(拼作 gest)：把食物或信息分成小块逐项承担",
        "hook": "胃是分拣传送带，报告也要拆成要点再装进脑子",
        "words": [
          "digest"
        ]
      },
      {
        "sense": "一起运到同一处",
        "gloss": "con- + ger(拼作 gest) + -ion：聚拢到一处而无法流动",
        "hook": "几条传送带同时把箱子运进同一扇门，门口越堆越高",
        "words": [
          "congestion"
        ]
      },
      {
        "sense": "用身体带出意思",
        "gloss": "gest + -ure：把一句话装进手臂和肩膀再送出去",
        "hook": "身体当信使，嘴还没开口，手势已经送达",
        "words": [
          "gesture"
        ]
      },
      {
        "sense": "把战争带在身上",
        "gloss": "belli- + ger + -ent：正在承担战争、把冲突带进来",
        "hook": "把 bellum 当背包背进会议室，坐下前已摆出开战姿势",
        "words": [
          "belligerent"
        ]
      }
    ],
    "memoryHook": "gero/gestus「承担、携带」：ger/gest 是搬运工——把想法托上来是 suggest，把东西分开带走是 digest，把太多东西运到一处是 congestion，把意思用手带出来是 gesture，把战争背在身上是 belligerent；geront-/gerasc- 老年义不在本根。",
    "analogies": [
      "suggest 与 gesture 都是“把意思带出去”：suggest 用言语把想法从下面托上来，gesture 用身体把意思直接送到对方面前；一个靠词，一个靠动作。",
      "congestion 与 belligerent 都是 ger 的“承担”放大：con- 把东西一起运到一处造成堵塞，belli- 把战争一起带进现场造成敌意；一个堵在门口，一个带进房间。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "rootId": "leg",
    "senses": [
      {
        "sense": "共同选出的共同体",
        "gloss": "col-(共同) + leg(拣选)：被聚到一起学习或共事的人",
        "hook": "一张共同入选的名单，把人围到同一张长桌旁",
        "words": [
          "college"
        ]
      },
      {
        "sense": "同选共事的气氛",
        "gloss": "col- + leg + -ial：属于同一共同体、彼此平等的",
        "hook": "没有主管座位的办公室，咖啡壶在中间转",
        "words": [
          "collegial"
        ]
      },
      {
        "sense": "能够被读出",
        "gloss": "leg(读) + -ible(能够…的)：字迹清楚、文本易读",
        "hook": "字肯不肯被灯下的读者读出来，就是 legible 与 illegible 的差别",
        "words": [
          "legible"
        ]
      },
      {
        "sense": "应被读下去的文本",
        "gloss": "leg + -enda：一代代读出来、讲下去的故事",
        "hook": "村口老人把同一张羊皮纸上的故事念给每一代孩子听",
        "words": [
          "legend"
        ]
      },
      {
        "sense": "被聚成的大队伍",
        "gloss": "leg(拣选、聚拢) + -ion(结果)：一支被选出的军团",
        "hook": "名册上的名字被 leg 到一起，在广场上站成方阵",
        "words": [
          "legion"
        ]
      }
    ],
    "memoryHook": "legere「拣选、阅读」：leg 有两副手——挑人时把大家聚到一起是 college / collegial / legion，读文本时把字送到眼前是 legible / legend；leg-law 的 lex/legis 与 leg-say 的 λέγω 各自成家，三根 cognates 不互借。",
    "analogies": [
      "college 与 legion 都是 leg 的“聚人”：college 把人拣选成共同学习的学院，legion 把人拣选成共同作战的军团；一个围桌，一个列阵。",
      "legible 与 legend 都是 leg 的“读文本”：legible 描述字迹能不能被读出，legend 描述被反复读出后流传下来的故事；一个看表面，一个听内容。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "rootId": "leg-law",
    "senses": [
      {
        "sense": "把规则制定成条文",
        "gloss": "leg(法律) + -islation(制定)：法律制定的过程与结果",
        "hook": "议员把建议推进机器，出来的是成捆的正式条文",
        "words": [
          "legislation"
        ]
      },
      {
        "sense": "制定规则的人",
        "gloss": "leg + -islator(制定者)：负责推动法律的人",
        "hook": "名字写在提案首页，责任压在肩上",
        "words": [
          "legislator"
        ]
      },
      {
        "sense": "与规则制定有关的属性",
        "gloss": "leg + -islative(制定的)：修饰程序、机构与权力",
        "hook": "凡经过红笔、听证和表决的环节，都盖上 legislative 的章",
        "words": [
          "legislative"
        ]
      },
      {
        "sense": "符合规则的状态",
        "gloss": "leg + -itimate(符合)：合法的；有充分理由的",
        "hook": "通行证与理由都盖了章，门才会打开",
        "words": [
          "legitimate"
        ]
      },
      {
        "sense": "是否符合法律的性质",
        "gloss": "leg + -ality(性质)：对合法性的抽象判断",
        "hook": "天平上的绿灯，只回答“亮不亮”",
        "words": [
          "legality"
        ]
      }
    ],
    "memoryHook": "lex / legis「法律、规则」：leg-law 的 leg 是一本规则手册——写成条文是 legislation，拿手册的人是 legislator，描述流程是 legislative，符合手册是 legitimate，手册给出的性质判断是 legality；leg(legere) 的 college / legend 与 leg-say 的 leg- 词族都不进本根。",
    "analogies": [
      "legislation 与 legislative 同用 leg(lex/legis)：legislation 是已经制定出的条文或立法行为，legislative 只是描述“与立法有关”的属性；一个是成品，一个是标签。",
      "legitimate 与 legality 都在判断规则：legitimate 描述某事物本身合法、正当，legality 把这种判断抽象成“合法性”这一性质；一个答“是不是”，一个答“是什么性质”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  },
  {
    "rootId": "leg-say",
    "senses": [
      {
        "sense": "被说出的词的总和",
        "gloss": "lex(说出口的词) + -icon(清单)：一门语言或领域的词库",
        "hook": "词语的收件箱，翻译时一封封取词",
        "words": [
          "lexicon"
        ]
      },
      {
        "sense": "正文前先说的话",
        "gloss": "pro-(在前) + leg(说) + -omenon：长篇学术序论",
        "hook": "开场前那盏迟迟不关的灯，先交代我们凭什么这样谈",
        "words": [
          "prolegomenon"
        ]
      },
      {
        "sense": "在人群之间流通的说法",
        "gloss": "dia-(穿行) + leg(说) + -ect(方式)：地区方言",
        "hook": "从巷口到巷尾，同一条地方话传送带",
        "words": [
          "dialect"
        ]
      },
      {
        "sense": "故事之前的一段话",
        "gloss": "pro-(在前) + leg(叙述) + -ogue(话语)：开场白或序言",
        "hook": "大幕拉开前的那束追光，先替故事说一句来历",
        "words": [
          "prologue"
        ]
      },
      {
        "sense": "与说出的词有关的属性",
        "gloss": "lex(词) + -ical(与…有关的)：词汇的，用词选择的",
        "hook": "词语衣帽间里的标签，作者每次换词都在做 lexical 选择",
        "words": [
          "lexical"
        ]
      }
    ],
    "memoryHook": "λέγω「说、陈述」：leg-say 的 leg 是一张嘴——装下所有词是 lexicon，正文前先说是 prolegomenon，地方人群之间流通是 dialect，故事前先说是 prologue，描述用词属性是 lexical；lex/leg/lect/logue 只是同一条“说话”线上的拼写变体。",
    "analogies": [
      "lexicon 与 lexical 同用 lex(说出的词)：lexicon 是装词的箱子，lexical 是贴在词项上的属性标签；一个名词，一个形容词。",
      "prologue 与 prolegomenon 都是 pro-(在前) + 说：prologue 是故事开场的追光，prolegomenon 是学术正文前的前提说明；一个简短叙事，一个长篇理论。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-15.draft.ts（group-15）"
      ]
    }
  }
];
