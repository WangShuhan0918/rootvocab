/**
 * 组批次 group-21（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "umbrella",
    "surface": "umbrella",
    "ipa": {
      "uk": "/ʌmˈbɹɛl.ə/",
      "us": "/ʌmˈbɹɛl.ə/"
    },
    "pos": "n",
    "rootIds": [
      "umbr"
    ],
    "cefr": "B2",
    "frequencyRank": 14000,
    "difficulty": 1,
    "gloss": "伞；雨伞，阳伞",
    "decomposition": [
      {
        "form": "umbr",
        "lemma": "umbra",
        "type": "root",
        "lang": "latin",
        "coreImage": "阴影·遮蔽"
      },
      {
        "form": "ell",
        "lemma": "-ella（指小）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "小号的…"
      },
      {
        "form": "a",
        "lemma": "-a",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "名词尾"
      }
    ],
    "morphemeGloss": "umbra(阴影、遮蔽) + -ella(指小) → 一小片遮人的阴影 → 小伞；撑开后在头顶投下一圈阴影，挡雨遮阳 → 雨伞，阳伞",
    "mnemonic": "上学路上突然下雨，你把 umbrella 举过头顶——伞面撑开的形状，就是在你头上画出的一小圈 umbra(阴影)，雨全落在圈外",
    "examples": [
      {
        "en": "She shook the umbrella at the door before bringing a puddle of rainwater inside.",
        "zh": "她在门口抖了抖伞，才带着一路淌进来的雨水进了屋。"
      }
    ],
    "collocations": [
      "open an umbrella",
      "a folded umbrella",
      "under an umbrella"
    ],
    "synonyms": [
      "parasol",
      "brolly"
    ],
    "cognates": [
      "penumbra",
      "adumbrate",
      "umbrage",
      "obumbrate"
    ],
    "irregularities": [
      "root-teaching-required：umbrella 是 umbra「阴影·遮蔽」根 B2 入口——umbra(阴影) + -ella(指小) 把“伞”还原成“一小片遮人的阴影”，学生由此先立 umbr = 影，再进 penumbra(半影)/adumbrate(先描个影子)/umbrage(心里的影子)/obumbrate(把影子扣下来) 就都落在“影子的去处”上。",
      "构词链：umbrella 经意大利语 ombrello 借自晚期拉丁 umbella(umbra 的指小形式)，字面即“小阴影”；-ell- 是指小中缀，不是独立词根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbrella'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|it|ombrella|t=parasol, sunshade}}, from {{der|en|LL.|umbrella}} (influenced by {{m|la|umbra||shadow, shade}}), from {{der|en|la|umbella}}, from {{af|la|umbra|-lus|alt2=-la|pos2=diminutive suffix|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/umbrella",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "penumbra",
    "surface": "penumbra",
    "ipa": {
      "uk": "/pəˈnʌm.bɹə/",
      "us": "/pəˈnʌm.bɹə/"
    },
    "pos": "n",
    "rootIds": [
      "umbr"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "半影（明暗交界处的灰暗过渡带）",
    "decomposition": [
      {
        "form": "pen",
        "lemma": "paene-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "将近·几乎"
      },
      {
        "form": "umbr",
        "lemma": "umbra",
        "type": "root",
        "lang": "latin",
        "coreImage": "阴影·遮蔽"
      },
      {
        "form": "a",
        "lemma": "-a",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "名词尾"
      }
    ],
    "morphemeGloss": "paene-(将近、几乎) + umbra(阴影) + -a(名词) → 几乎算是阴影、明暗尚未分界的那一圈 → 半影；日食与灯光下物体边缘的灰暗过渡带",
    "mnemonic": "灯下的手指边缘，轮廓不是一刀切的黑，而是一圈由深到浅的灰——那圈 paene(将近) umbra(影子) 还没黑透的过渡带，就是 penumbra",
    "examples": [
      {
        "en": "During the eclipse the valley settled into a grey penumbra while the ridge stayed bright.",
        "zh": "日食期间，山谷陷入一片灰蒙蒙的半影，山脊却依旧明亮。"
      }
    ],
    "collocations": [
      "the penumbra of an eclipse",
      "a soft penumbra",
      "in the penumbra"
    ],
    "synonyms": [
      "partial shadow",
      "half-shade"
    ],
    "cognates": [
      "umbrella",
      "adumbrate",
      "umbrage",
      "obumbrate"
    ],
    "irregularities": [
      "术语分层：天文学与光学中，本影(umbra)是完全遮蔽的核心暗区，半影(penumbra)是外围只被部分遮蔽的过渡带；日食、月食与灯下投影都按这两层讲解。",
      "前缀识别：pen- 不是常见的 per-(贯穿) 或 pre-(先前)，而是拉丁 paene“将近、几乎”的缩约；教学以 pen- + umbra = “几乎成影”整块记忆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'penumbra'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la-new|pēnumbra}}, from {{der|en|la|paene||almost}} + {{m|la|umbra||shadow}}.<ref>{{R:Online Etymology Dictionary|passage={{...}}from Modern Latin ''penumbra'' \"partial shadow outside the complete shadow of an eclipse,\" coined 1604 by Kepler from Latin ''pæne'' \"nearly, almost, practically,\" which is of uncertain origin, + ''umbra'' \"shadow\" (see umbrage).|nodot=1}}</ref><ref>{{R:TheFreeDictionary|source=AHD|passage=New Latin {{monospace|pēnumbra}}&nbsp;: Latin {{monospace|paene}}, almost + Latin {{monospace|umbra}}, shadow.|nodot=1}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/penumbra",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "adumbrate",
    "surface": "adumbrate",
    "ipa": {
      "uk": "/ˈædʌmˌbɹeɪt/",
      "us": "/ˈædʌmˌbɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "umbr"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "勾勒…的轮廓；预示，暗示",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·加以"
      },
      {
        "form": "umbr",
        "lemma": "umbra",
        "type": "root",
        "lang": "latin",
        "coreImage": "阴影·遮蔽"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "ad-(加以) + umbra(阴影、大致轮廓) + -ate(动词) → 用阴影先描出大致轮廓 → 勾勒…的轮廓；把未来情形先描个影子 → 预示，暗示",
    "mnemonic": "画家起稿时先用淡炭笔 ad(涂上) umbra(影子)，不画细节，只留一个模糊轮廓——先涂影子定形的那一步，就是 adumbrate",
    "examples": [
      {
        "en": "The opening chapter adumbrates the detective’s guilt without ever naming a suspect.",
        "zh": "开篇一章就勾勒出这名警探有罪的轮廓，却从头到尾没点出任何嫌疑人。"
      }
    ],
    "collocations": [
      "adumbrate the outlines",
      "adumbrate a theory",
      "a speech that adumbrates reform"
    ],
    "synonyms": [
      "outline",
      "sketch",
      "foreshadow"
    ],
    "cognates": [
      "umbrella",
      "penumbra",
      "umbrage",
      "obumbrate"
    ],
    "irregularities": [
      "双义项共根：本词既有“勾勒轮廓”的描写义，也有“预示、暗示未来”的推断义；两者共用 ad-(加以) + umbra(影子)，教学先立“先描个影子”，再分“描现在的形”与“描将来的影”。",
      "语体：adumbrate 属书面学术词，口语中更常用 outline 或 hint at；本台账取“勾勒轮廓；预示”两个常用义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'adumbrate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la|adumbrātus||represented in outline}}, from {{m|la|adumbrō|adumbrāre|cast a shadow on}}, from {{m|la|umbra||shadow}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/adumbrate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "umbrage",
    "surface": "umbrage",
    "ipa": {
      "uk": "/ˈʌm.bɹɪd͡ʒ/",
      "us": "/ˈʌm.bɹɪd͡ʒ/"
    },
    "pos": "n",
    "rootIds": [
      "umbr"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "不满，恼怒（take umbrage at）",
    "decomposition": [
      {
        "form": "umbr",
        "lemma": "umbra",
        "type": "root",
        "lang": "latin",
        "coreImage": "阴影·遮蔽"
      },
      {
        "form": "age",
        "lemma": "-age",
        "type": "suffix",
        "lang": "french",
        "coreImage": "状态·名词化"
      }
    ],
    "morphemeGloss": "umbra(阴影) + -age(状态、名词) → 被投上一层阴影的心境 → 冒犯带来的不满、恼怒；固定搭配 take umbrage at = 对…感到恼火",
    "mnemonic": "同事当众开了个玩笑，你嘴上在笑，心里却像被 umbra(阴影) 笼住了一整天——心里那片挥不散的影子，就是 umbrage",
    "examples": [
      {
        "en": "She took umbrage at the joke about her hometown and did not speak to him all week.",
        "zh": "她对拿她家乡开的那个玩笑很不满，整整一周没和他说话。"
      }
    ],
    "collocations": [
      "take umbrage at",
      "cause umbrage",
      "take umbrage easily"
    ],
    "synonyms": [
      "offence",
      "resentment",
      "displeasure"
    ],
    "cognates": [
      "umbrella",
      "penumbra",
      "adumbrate",
      "obumbrate"
    ],
    "irregularities": [
      "习语固定：umbrage 几乎只出现在 take umbrage at 这一习语里，意为“对（一句话、一个举动）感到恼火”；脱离习语单独使用很罕见，教学以整块搭配记忆，不拆成“影子 + 状态”自由造句。",
      "词义演变：由“遮蔽、阴影”引申为“使人心里蒙上阴影的冒犯”，与 umbrella 同一根的两个去向——一个把影子撑在头上挡雨，一个让影子落进心里变成恼火。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbrage'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|frm|ombrage||umbrage}},<ref>{{cite-web |en |url=https://getpocket.com/explore/item/12-old-words-that-survived-by-getting-fossilized-in-idioms |author=Arika Okrent |date=2019-07-05 |publisher={{w|Pocket (service)|Pocket}} |accessdate=2021-10-08 |title=12 Old Words That Survived by Getting Fossilized in Idioms |work={{w|Mental Floss}}|archiveurl=https://web.archive.org/web/20250917141748/https://getpocket.com/explore/item/12-old-words-that-survived-by-getting-fossilized-in-idioms|archivedate=17 September 2025}}</ref> from {{der|en|fro|ombrage}}, from {{der|en|la|umbrāticus||in the shade}}, from {{m|la|umbra||shadow, shade}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/umbrage",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "obumbrate",
    "surface": "obumbrate",
    "ipa": {
      "uk": "/ɒˈbʌmbreɪt/",
      "us": "/ɑˈbəmˌbreɪt/"
    },
    "pos": "v",
    "rootIds": [
      "umbr"
    ],
    "cefr": "C2",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "遮蔽，使变暗；笼罩",
    "decomposition": [
      {
        "form": "ob",
        "lemma": "ob-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "覆盖·对着"
      },
      {
        "form": "umbr",
        "lemma": "umbra",
        "type": "root",
        "lang": "latin",
        "coreImage": "阴影·遮蔽"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "ob-(自上而下覆盖) + umbra(阴影) + -ate(动词) → 把阴影整个罩下来 → 遮蔽，使变暗；用于氛围时义为笼罩",
    "mnemonic": "雷雨云从山口压过来，ob(自上而下盖下) umbra(影子)，整座山谷瞬间没了光——云把影子扣在山谷上的那个动作，就是 obumbrate",
    "examples": [
      {
        "en": "Storm clouds obumbrated the harbour, and the crew struck sail before the squall hit.",
        "zh": "暴风云遮暗了港口，船员在狂风袭来前收起了帆。"
      }
    ],
    "collocations": [
      "clouds obumbrate the valley",
      "obumbrate the whole scene",
      "a grief that obumbrates daily life"
    ],
    "synonyms": [
      "overshadow",
      "darken",
      "cloud over"
    ],
    "cognates": [
      "umbrella",
      "penumbra",
      "adumbrate",
      "umbrage"
    ],
    "irregularities": [
      "极冷僻书面词：obumbrate 主要见于诗性与神学文本，日常表达“遮蔽”更常用 overshadow 或 darken；教学定位为 ob-(覆盖) + umbra 的字面组装，作为拉丁构词透明度的示范，不要求产出性使用。",
      "与 adumbrate 对照：两词都是 ad-/ob- + umbra + -ate；ad- 让影子成为“先描的轮廓”，ob- 让影子成为“后扣的暗罩”，一个起稿，一个收暗。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'obumbrate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|la|obumbrātus}}, {{lg|perfect}} {{lg|passive}} {{lg|participle}} of {{m|la|obumbrō||to overshadow, cloud}}, from {{m|la|ob}} + {{m|la|umbrō|to shade}}; see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}} and {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/obumbrate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "synopsis",
    "surface": "synopsis",
    "ipa": {
      "uk": "/sɪˈnɒpsɪs/",
      "us": "/sɪˈnɑpsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "ops"
    ],
    "cefr": "B2",
    "frequencyRank": 13000,
    "difficulty": 1,
    "gloss": "提要，梗概；内容简介",
    "decomposition": [
      {
        "form": "syn",
        "lemma": "σύν",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "一起·共同"
      },
      {
        "form": "ops",
        "lemma": "ὄψ / ὀπτ-",
        "type": "root",
        "lang": "greek",
        "coreImage": "眼睛·目光"
      },
      {
        "form": "is",
        "lemma": "-ις",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "看的结果·名词尾"
      }
    ],
    "morphemeGloss": "syn-(一起) + ops(看见，ὄψ) + -is(名词尾) → 把内容放到一起看一遍 → 一眼看全的概要 → 提要，梗概；作品的内容简介",
    "mnemonic": "论文有三百页，导师只读你贴在扉页的那一页纸——syn(合在一起) ops(看) 的这一页让你十秒钟看完所有章节，那张纸就是 synopsis",
    "examples": [
      {
        "en": "Before the meeting she circulated a one-page synopsis of the report so everyone arrived informed.",
        "zh": "开会前她发了一份一页纸的报告提要，让每个人到场时都心里有数。"
      }
    ],
    "collocations": [
      "a brief synopsis",
      "the synopsis of a novel",
      "write a synopsis"
    ],
    "synonyms": [
      "summary",
      "outline",
      "abstract"
    ],
    "cognates": [
      "autopsy",
      "biopsy",
      "cyclops",
      "optical"
    ],
    "irregularities": [
      "root-teaching-required：synopsis 是 ὄψ「眼睛·目光」根 B2 入口——syn-(一起) + ops(看) 把“提要”还原成“合在一起看一遍”，学生由此先立 ops = 看，再进 autopsy(亲眼看遗体→验尸) / biopsy(看活体组织→活检) 就都落在“用眼睛检查”上。",
      "构词与拼写：-opsis 是希腊语“看”的名词尾，synopsis 的尾字母 -s 是希腊主格残迹，复数作 synopses 而非 synopsis；教学以 syn + ops + is 三段切分，不把 -s 当词尾。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'synopsis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sem-|*h₃ekʷ-}}\nFrom {{uder|en|la-lat|synopsis}}, itself from {{uder|en|grc|σύνοψις}}, from {{m|grc|σύν||with or whole}} + {{m|grc|ὄψις||view}} meaning ''whole view''.",
      "sourceUrl": "https://en.wiktionary.org/wiki/synopsis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "autopsy",
    "surface": "autopsy",
    "ipa": {
      "uk": "/ˈɔː.tɒp.si/",
      "us": "/ˈɔ.tɑp.si/"
    },
    "pos": "n",
    "rootIds": [
      "ops"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "尸体剖验，验尸",
    "decomposition": [
      {
        "form": "auto",
        "lemma": "αὐτός",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "自己·亲自"
      },
      {
        "form": "ops",
        "lemma": "ὄψ / ὀπτ-",
        "type": "root",
        "lang": "greek",
        "coreImage": "眼睛·目光"
      },
      {
        "form": "y",
        "lemma": "-ia",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "名词尾"
      }
    ],
    "morphemeGloss": "autos-(自己、亲自) + ops(看见) + -ia(名词) → 对遗体的亲自察看、亲眼检验 → 尸体剖验，验尸",
    "mnemonic": "警方不听任何人的转述，法医把灯打亮、亲自 ops(看) 遗体内部——autos(亲自)看的那一遍，就是 autopsy",
    "examples": [
      {
        "en": "The autopsy revealed that the swimmer had suffered a cardiac arrest, not drowning.",
        "zh": "尸检显示，这名泳者死于心脏骤停，而不是溺水。"
      }
    ],
    "collocations": [
      "perform an autopsy",
      "the autopsy report",
      "an autopsy on the victim"
    ],
    "synonyms": [
      "post-mortem",
      "necropsy"
    ],
    "cognates": [
      "synopsis",
      "biopsy",
      "cyclops",
      "optical"
    ],
    "irregularities": [
      "同义变体：autopsy 与 post-mortem 指同一检查，autopsy 偏美式与医学语体，post-mortem 偏英式；autopsy 在新闻与复盘语境中也可比喻“对失败事件的彻底剖析”。",
      "词面提醒：auto- 是“自己”，与 automobile(自己动) 的 auto 同头；autopsy 的字面是“亲眼所见”，不是“自我检查”，教学以“亲眼看遗体”整块记忆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'autopsy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la-new|autopsia}}, from {{der|en|grc|αὐτοψῐ́ᾱ||seeing with one's own eyes: [[see for oneself|seeing for oneself]]}}. {{surf|en|auto-|-opsy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/autopsy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "biopsy",
    "surface": "biopsy",
    "ipa": {
      "uk": "/ˈbaɪɑpsi/",
      "us": "/ˈbaɪɑpsi/"
    },
    "pos": "n",
    "rootIds": [
      "ops"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "活体组织检查，活检",
    "decomposition": [
      {
        "form": "bio",
        "lemma": "βίος",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "生命·活体"
      },
      {
        "form": "ops",
        "lemma": "ὄψ / ὀπτ-",
        "type": "root",
        "lang": "greek",
        "coreImage": "眼睛·目光"
      },
      {
        "form": "y",
        "lemma": "-ia",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "名词尾"
      }
    ],
    "morphemeGloss": "bios-(生命、活的) + ops(察看) + -ia(名词) → 对活体取样后的显微察看 → 活体组织检查，活检",
    "mnemonic": "医生从可疑的痣上取下一小点 bio(活的) 组织，放到显微镜下 ops(看)——看活人身上取出的那一小块，就是 biopsy",
    "examples": [
      {
        "en": "Because the biopsy showed no malignant cells, the surgeon cancelled the wider excision.",
        "zh": "由于活检未发现恶性细胞，外科医生取消了更大范围的切除。"
      }
    ],
    "collocations": [
      "perform a biopsy",
      "a needle biopsy",
      "the biopsy results"
    ],
    "synonyms": [
      "tissue sampling",
      "histological examination"
    ],
    "cognates": [
      "synopsis",
      "autopsy",
      "cyclops",
      "optical"
    ],
    "irregularities": [
      "与 autopsy 的分工：biopsy 查活体(取一小块组织在镜下判读)，autopsy 查遗体(为判定死因而剖验)；两者共用 -opsy(察看)，bios 与 autos 是两个相反的取样前提，教学必须成对区分。",
      "复数与多词性：biopsy 复数 biopsies；其动词形式 biopsy(对…做活检) 与名词同形，本台账取名词“活体组织检查，活检”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'biopsy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|biopsie}}, from {{af|en|bi-|-opsy|id1=bio-}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/biopsy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cyclops",
    "surface": "cyclops",
    "ipa": {
      "uk": "/ˈsaɪˌklɑps/",
      "us": "/ˈsaɪˌklɒps/"
    },
    "pos": "n",
    "rootIds": [
      "ops"
    ],
    "cefr": "C1",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "独眼巨人（希腊神话）",
    "decomposition": [
      {
        "form": "cyclo",
        "lemma": "κύκλος",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "圆·圆环"
      },
      {
        "form": "ops",
        "lemma": "ὄψ / ὀπτ-",
        "type": "root",
        "lang": "greek",
        "coreImage": "眼睛·目光"
      }
    ],
    "morphemeGloss": "cyclo-(圆，κύκλος) + ops(眼睛) → 圆眼：额心长着一只圆眼的巨人族；小写时泛指独眼巨人",
    "mnemonic": "童话里的巨人把一只圆眼长在额头正中：cyclo(圆) 只剩一只 ops(眼)，正是一眼盯住你的 Cyclops",
    "examples": [
      {
        "en": "The museum’s new mural shows Odysseus lashing himself to the mast as the Cyclops gropes across the cave.",
        "zh": "博物馆的新壁画上，奥德修斯把自己绑在桅杆上，独眼巨人则在洞穴里四处摸索。"
      }
    ],
    "collocations": [
      "the Cyclops of Greek myth",
      "a one-eyed Cyclops",
      "face the Cyclops"
    ],
    "synonyms": [
      "one-eyed giant",
      "single-eyed monster"
    ],
    "cognates": [
      "synopsis",
      "autopsy",
      "biopsy",
      "optical"
    ],
    "irregularities": [
      "专名与通名：Cyclops 大写指荷马《奥德赛》中的独眼巨人波吕斐摩斯(Polyphemus)及其族类，小写 cyclops 泛指神话或传说中的独眼巨人；本台账取希腊神话义。",
      "词面分工：cyclops 的 cyclo- 属 κύκλος「圆」根，本根只认 ops(眼) 为 root 词素，cyclo 标为前缀；不与 cycl 组的 cycle/epicycle 等互列 cognate，避免跨根串味。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cyclops'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*klep-}}\n{{ety|en|:bor|la:cyclōps|tree=1}}\n{{bor+|en|la|cyclōps}}, from {{der|en|grc|Κύκλωψ||Cyclops ['round eyes']}}. The sense for copepods is a {{semantic loan|en|mul|Cyclops|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cyclops",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "optical",
    "surface": "optical",
    "ipa": {
      "uk": "/ˈɒptɪkəl/",
      "us": "/ˈɑptɪkəl/"
    },
    "pos": "adj",
    "rootIds": [
      "ops"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "视觉的，光学的",
    "decomposition": [
      {
        "form": "opt",
        "lemma": "ὄψ / ὀπτ-",
        "type": "root",
        "lang": "greek",
        "coreImage": "眼睛·目光"
      },
      {
        "form": "ical",
        "lemma": "-ικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "opt(看见、与视觉有关；ὀπτικός 的词干 opt-) + -ical(与…有关的) → 与眼睛和视觉有关的 → 视觉的，光学的",
    "mnemonic": "验光师让你盯着视力表 opt(看) 最下面那一行——凡是靠眼睛完成的事都归 optical 管：视力表、镜片、仪器读数",
    "examples": [
      {
        "en": "The lab compared the optical clarity of the two lens materials before choosing a supplier.",
        "zh": "实验室在选定供应商前，比较了两种镜片材料的光学清晰度。"
      }
    ],
    "collocations": [
      "optical illusions",
      "optical fiber",
      "optical character recognition"
    ],
    "synonyms": [
      "visual",
      "ocular",
      "sight-related"
    ],
    "cognates": [
      "synopsis",
      "autopsy",
      "biopsy",
      "cyclops"
    ],
    "irregularities": [
      "root-teaching-required：optical 是 ὄψ「眼睛·目光」根 B2 锚点——opt(看，ὀπτ-) + -ical(与…有关的) 把“光学的”还原成“与视觉有关的”，学生由此先立 opt/ops = 看，再进 synopsis(一起看→提要) / autopsy(亲眼看→验尸) 就有共同抓手。",
      "台账 origin=claude-fallback：机械池未命中 ὄψ「看」义行，本词由 Claude 依 originForm 补，词源引文待证据层核验。",
      "词面家族：opt- 与 -ops-/-op- 是同一 ὄψ 的三种词面写法（见 synopsis/autopsy/biopsy），教学按词面逐词标注，lemma 统一回指 ὄψ/ὀπτ-，不另立根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'optical'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|optic|-al<id:adjectival suffix>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/optical",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "xanthine",
    "surface": "xanthine",
    "ipa": {
      "uk": "/ˈzanθiːn/",
      "us": "/ˈzænθin/"
    },
    "pos": "n",
    "rootIds": [
      "xanth"
    ],
    "cefr": "C1",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "黄嘌呤（嘌呤代谢的中间产物）",
    "decomposition": [
      {
        "form": "xanth",
        "lemma": "ξανθός / ξανθότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "金黄·黄色"
      },
      {
        "form": "ine",
        "lemma": "-ine（生化物质尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "生化物质名词"
      }
    ],
    "morphemeGloss": "xanth(黄色) + -ine(生化物质名词尾) → 因其氧化物与结晶呈黄色而得名的嘌呤类物质 → 黄嘌呤（核酸代谢中的中间产物）",
    "mnemonic": "嘌呤代谢走到黄嘌呤这一步时，检测试纸上会显出黄色反应——名字里的 xanth(黄)，正是它结晶与氧化物的颜色",
    "examples": [
      {
        "en": "Caffeine and theophylline are methylated derivatives of xanthine rather than unrelated stimulants.",
        "zh": "咖啡因和茶碱都是黄嘌呤的甲基化衍生物，而不是互不相干的兴奋剂。"
      }
    ],
    "collocations": [
      "xanthine oxidase",
      "xanthine derivatives",
      "a xanthine compound"
    ],
    "synonyms": [
      "purine base",
      "xanthine base"
    ],
    "cognates": [
      "xanthic",
      "xanthous",
      "xanthoma",
      "xanthosis"
    ],
    "irregularities": [
      "术语准确性：xanthine 译“黄嘌呤”，是嘌呤代谢途径中的中间产物；咖啡因(1,3,7-三甲基黄嘌呤)与茶碱(1,3-二甲基黄嘌呤)都是它的甲基化衍生物，教学以“黄结晶”的命名钩子切入，不展开代谢路径。",
      "医学词例句纪律：本根多为医学/化学术语，例句只陈述通行事实，不引申日常语义，也不编造临床场景之外的用法。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanthine'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{w|international scientific vocabulary}}, from {{uder|en|fr|xanthine}}, reflecting New Latin {{w|classical compound|combining forms}}: {{af|en|xantho-<alt:xanth->|-ine}}; ultimately from {{uder|en|grc|ξανθός||yellow}}, because xanthine is yellowish-white. {{surface analysis|en|xanth-|-ine}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/xanthine",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "xanthic",
    "surface": "xanthic",
    "ipa": {
      "uk": "/ˈzænθɪk/",
      "us": "/ˈzænθɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "xanth"
    ],
    "cefr": "C2",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "黄色的（化学、生物学用语）",
    "decomposition": [
      {
        "form": "xanth",
        "lemma": "ξανθός / ξανθότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "金黄·黄色"
      },
      {
        "form": "ic",
        "lemma": "-ικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "xanth(黄色) + -ic(与…有关的) → 呈黄色或与黄色有关的 → 黄色的（多用于试剂、色素、化合物的呈色描述）",
    "mnemonic": "化学课上把试剂滴进锥形瓶，液体由无色转为淡黄——这抹 xanth(黄) 色调，就是 xanthic",
    "examples": [
      {
        "en": "Under the microscope, the pollen grains showed a faint xanthic hue against the glass slide.",
        "zh": "显微镜下，花粉粒在玻璃载片上泛出淡淡的黄色调。"
      }
    ],
    "collocations": [
      "a xanthic pigment",
      "xanthic compounds",
      "a xanthic tint"
    ],
    "synonyms": [
      "yellowish",
      "yellow-coloured"
    ],
    "cognates": [
      "xanthine",
      "xanthous",
      "xanthoma",
      "xanthosis"
    ],
    "irregularities": [
      "语域：xanthic 属科技书面词，日常说“黄色的”用 yellow；xanthic 多见于化学试剂颜色、生物色素与矿物描述，不用于口语。",
      "与 xanthous 的分工：xanthic 偏“化合物、色素呈黄”，xanthous 偏“毛发、肤色等天然的金黄”；两者共用 xanth，但搭配对象不同，教学按搭配域分家。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanthic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|xanth-|-ic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/xanthic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "xanthous",
    "surface": "xanthous",
    "ipa": {
      "uk": "/ˈzæn.θəs/",
      "us": "/ˈzæn.θəs/"
    },
    "pos": "adj",
    "rootIds": [
      "xanth"
    ],
    "cefr": "C2",
    "frequencyRank": 75000,
    "difficulty": 3,
    "gloss": "金黄色的；黄褐色的（多形容毛发、肤色）",
    "decomposition": [
      {
        "form": "xanth",
        "lemma": "ξανθός / ξανθότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "金黄·黄色"
      },
      {
        "form": "ous",
        "lemma": "-οῦς",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "xanth(金黄) + -ous(具有…性质的) → 具有金黄或黄褐之色的 → 金黄色的；常描述毛发与肤色",
    "mnemonic": "阳光把亚麻色头发照成金黄，那一头 xanth(金黄)色的人，就是 xanthous",
    "examples": [
      {
        "en": "The portraitist layered thin glazes to reproduce the sitter’s xanthous hair in late-summer light.",
        "zh": "肖像画家用层层薄釉，重现了画中人在夏末光线下的金黄色头发。"
      }
    ],
    "collocations": [
      "xanthous hair",
      "a xanthous complexion",
      "xanthous strands"
    ],
    "synonyms": [
      "golden-haired",
      "flaxen",
      "yellow-toned"
    ],
    "cognates": [
      "xanthine",
      "xanthic",
      "xanthoma",
      "xanthosis"
    ],
    "irregularities": [
      "描述对象：xanthous 主要描述毛发与肤色的金黄、黄褐，不用于警告色、试剂或病理性黄疸；与 xanthic 相比更“天然”，教学以“肖像里的发色”为锚。",
      "构词：-ous 是形容词尾，xanthous 与 dangerous 等同尾但来源语不同；本根只认 xanth 为词根，-ous 不另立根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanthous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{surface analysis|en|xanth-|-ous}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/xanthous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "xanthoma",
    "surface": "xanthoma",
    "ipa": {
      "uk": "/zænˈθoʊmə/",
      "us": "/zænˈθoʊmə/"
    },
    "pos": "n",
    "rootIds": [
      "xanth"
    ],
    "cefr": "C2",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "黄色瘤（皮肤或肌腱上脂质沉积的黄色斑块）",
    "decomposition": [
      {
        "form": "xanth",
        "lemma": "ξανθός / ξανθότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "金黄·黄色"
      },
      {
        "form": "oma",
        "lemma": "-ωμα（-oma）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "肿块·瘤样增生"
      }
    ],
    "morphemeGloss": "xanth(黄色) + -oma(肿块、瘤样增生) → 呈黄色的皮肤或肌腱肿块 → 黄色瘤（脂质沉积所致的斑块）",
    "mnemonic": "眼睑上一圈淡黄的小隆起，摸上去软软的——那是 xanth(黄)色的 oma(肿块)，皮肤科称之为 xanthoma",
    "examples": [
      {
        "en": "Yellowish plaques on the patient’s elbows raised suspicion of xanthoma and prompted a lipid panel.",
        "zh": "患者肘部的淡黄色斑块让人怀疑是黄色瘤，于是安排了血脂检查。"
      }
    ],
    "collocations": [
      "tendon xanthoma",
      "xanthoma of the eyelid",
      "a xanthoma plaque"
    ],
    "synonyms": [
      "yellow lipid plaque",
      "xanthomatous deposit"
    ],
    "cognates": [
      "xanthine",
      "xanthic",
      "xanthous",
      "xanthosis"
    ],
    "irregularities": [
      "-oma 不等于恶性：-oma 在 xanthoma 中指“瘤样肿块”，黄色瘤是脂质在皮肤、肌腱的沉积，并非癌症；与 melanoma(黑色素瘤) 的恶性 -oma 语义分量不同，教学须明确分开。",
      "诊断关联：xanthoma 常与血脂异常并见，睑黄瘤(xanthelasma)是最常见的类型之一；例句只陈述“提示怀疑、安排检查”的关联，不作诊断结论。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanthoma'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|xanth-|-oma|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/xanthoma",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "xanthosis",
    "surface": "xanthosis",
    "ipa": {
      "uk": "/zænˈθoʊsɪs/",
      "us": "/zænˈθoʊsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "xanth"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "黄变，黄化（组织或体液呈现异常黄色的状态）",
    "decomposition": [
      {
        "form": "xanth",
        "lemma": "ξανθός / ξανθότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "金黄·黄色"
      },
      {
        "form": "osis",
        "lemma": "-ωσις",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "过程·状态"
      }
    ],
    "morphemeGloss": "xanth(黄色) + -osis(病理过程、状态) → 组织或液体进入异常发黄的过程与状态 → 黄变，黄化",
    "mnemonic": "晶状体随着年龄慢慢泛黄，医生在报告里写下这个“变黄的过程”——xanth(黄) + osis(状态)，就是 xanthosis",
    "examples": [
      {
        "en": "The pathology report described the tissue’s faint yellow tinge simply as xanthosis, without naming a cause.",
        "zh": "病理报告只把该组织淡淡的黄色称为黄变，并未指明病因。"
      }
    ],
    "collocations": [
      "xanthosis of the tissue",
      "a diffuse xanthosis",
      "conjunctival xanthosis"
    ],
    "synonyms": [
      "yellowing",
      "yellow discoloration"
    ],
    "cognates": [
      "xanthine",
      "xanthic",
      "xanthous",
      "xanthoma"
    ],
    "irregularities": [
      "术语分层：xanthosis 只表示“变黄”这一状态本身，不指明病因，也不等于某种具体疾病；与 xanthic(呈黄的) 相比，xanthosis 更强调“进入黄色状态”的过程。",
      "-osis 家族：-osis 表病理过程或状态(如 neurosis、thrombosis)，xanthosis 即“进入黄色状态”；与 melanism(黑化) 构成一黄一黑的体色变化对照。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanthosis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|xanth-|-osis|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/xanthosis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "demonstrate",
    "surface": "demonstrate",
    "ipa": {
      "uk": "/ˈdɛm.ənˌstɹeɪt/",
      "us": "/ˈdɛm.ənˌstɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "monstra"
    ],
    "cefr": "B2",
    "frequencyRank": 3500,
    "difficulty": 1,
    "gloss": "演示，示范；证明，表明",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "彻底·加以"
      },
      {
        "form": "monstr",
        "lemma": "monstro",
        "type": "root",
        "lang": "latin",
        "coreImage": "展示·警示"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "de-(彻底地) + monstr(展示、指出) + -ate(动词) → 把东西彻底展示给人看 → 演示，示范；用事实清楚地指出 → 证明，表明",
    "mnemonic": "老师把烧杯架好，de(彻底) monstr(指给人看)：每一步都当众做一遍，直到全班都看清——这个“当众做给人看”的动作，就是 demonstrate",
    "examples": [
      {
        "en": "The mechanic demonstrated the fault by revving the engine until the belt squealed.",
        "zh": "机械师踩大油门直到皮带发出尖叫，以此演示了故障。"
      }
    ],
    "collocations": [
      "demonstrate a technique",
      "demonstrate against the bill",
      "results that demonstrate growth"
    ],
    "synonyms": [
      "show",
      "illustrate",
      "prove"
    ],
    "cognates": [
      "demonstration",
      "remonstrate",
      "remonstrance",
      "monstrance"
    ],
    "irregularities": [
      "root-teaching-required：demonstrate 是 monstro「展示·警示」根 B2 入口——de-(彻底) + monstr(展示) 把“证明”还原成“展示给人看”，学生由此先立 monstr = 指给人看，再进 demonstration(展示的结果) / remonstrate(把反对摆到明面上) 就都沿“摆出来”一条线走。",
      "一词两向：demonstrate 既指“演示、示范”，也指“游行抗议”(demonstrate against the bill)——后者是“把不满摆到街头给人看”，仍是 monstro 的展示义，教学按场景分义，不另立词根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'demonstrate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:dēmōnstrātus|tree=1}}\n{{root|en|ine-pro|*men- (think)}}\n{{bor+|en|la|dēmonstrātus}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|dēmonstrō||to show, point at}}, see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}}. Cognate with {{cog|fr|démontrer}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/demonstrate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "demonstration",
    "surface": "demonstration",
    "ipa": {
      "uk": "/dɛmənˈstɹeɪʃən/",
      "us": "/dɛmənˈstɹeɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "monstra"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "示范，演示；游行示威",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "彻底·加以"
      },
      {
        "form": "monstr",
        "lemma": "monstro",
        "type": "root",
        "lang": "latin",
        "coreImage": "展示·警示"
      },
      {
        "form": "ation",
        "lemma": "-ātiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "de-(彻底) + monstr(展示) + -ation(行为、结果) → 把东西展示出来这一行为及其结果 → 示范，演示；公开表达诉求的集会 → 游行示威",
    "mnemonic": "科技展台上那台现场冲泡咖啡的机器，一天要被 monstr(指给人看) 几十次——机器每表演一次，就是一场 demonstration",
    "examples": [
      {
        "en": "The pilot’s demonstration of the emergency landing procedure ended with the aircraft intact on the grass strip.",
        "zh": "飞行员对紧急降落程序的演示，以飞机完好停在草地跑道上结束。"
      }
    ],
    "collocations": [
      "a product demonstration",
      "a peaceful demonstration",
      "a demonstration of skill"
    ],
    "synonyms": [
      "exhibition",
      "display"
    ],
    "cognates": [
      "demonstrate",
      "remonstrate",
      "remonstrance",
      "monstrance"
    ],
    "irregularities": [
      "root-teaching-required：demonstration 是 monstro「展示·警示」根 B2 名词锚点——de-(彻底) + monstr(展示) + -ation(结果) 把“证明、示范、示威”三个常用义都收进“一次摆出来给人看”，学生由此把动词 demonstrate 的两个方向一并立住。",
      "义项跨度：demonstration 既可指“演示、示范”，也可指“证明”，还可指“游行示威”；三义共用 monstro(展示)，教学按场景分义而不是按词根分，MCQ 干扰项须给不同义项。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'demonstration'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|demonstracioun}}, from {{der|en|fro|demonstration}}, from {{der|en|la|dēmōnstrātiō|dēmōnstrātiōnem}}, from {{m|la|dēmōnstrō|dēmōnstrāre|show or explain}}, from {{m|la|dē-||of or concerning}} + {{m|la|mōnstrō|mōnstrāre|show}}.\nMorphologically {{suf|en|demonstrate|ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/demonstration",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "remonstrate",
    "surface": "remonstrate",
    "ipa": {
      "uk": "/ˈɹɛ.mən.stɹeɪt/",
      "us": "/ˈɹɛ.mən.stɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "monstra"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "抗议，强烈反对；规劝",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "反复·对着"
      },
      {
        "form": "monstr",
        "lemma": "monstro",
        "type": "root",
        "lang": "latin",
        "coreImage": "展示·警示"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "re-(对着、反复) + monstr(指出、摆出来) + -ate(动词) → 把对方的过错反复摆到他面前 → 抗议，强烈反对；正式场合的规劝",
    "mnemonic": "经理把报表拍在桌上，re(对着) monstr(指给人看)：逐条把错处指给负责人看——这种“把问题当面一条条摆出来”的抗议，就是 remonstrate",
    "examples": [
      {
        "en": "The delegation remonstrated with the board over the layoffs but left without a concession.",
        "zh": "代表团就裁员一事向董事会提出抗议，却没得到任何让步就离开了。"
      }
    ],
    "collocations": [
      "remonstrate with the manager",
      "remonstrate against the policy",
      "remonstrate over the delay"
    ],
    "synonyms": [
      "protest",
      "object"
    ],
    "cognates": [
      "demonstrate",
      "demonstration",
      "remonstrance",
      "monstrance"
    ],
    "irregularities": [
      "搭配固定：remonstrate 的常见句式是 remonstrate with 某人 about/against/over 某事，强调“当面、正式地表示反对”，比 complain 更书面、更有据可陈；教学以整块搭配记忆。",
      "与 demonstrate 同根反向：demonstrate 把成果摆出来给人看，remonstrate 把过错摆出来指给人看；re- 在此取“对着、反复”，不取“返回”，避免与 return 类 re- 混淆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'remonstrate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*men-|id=think}}\nFrom (the participle stem of) {{uder|en|la-lat|remōnstrō}}, from {{uder|en|la|re-}} + {{m|la|mōnstrō}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/remonstrate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "remonstrance",
    "surface": "remonstrance",
    "ipa": {
      "uk": "/ɹɪˈmɒnstɹəns/",
      "us": "/ɹɪˈmɒnstɹəns/"
    },
    "pos": "n",
    "rootIds": [
      "monstra"
    ],
    "cefr": "C2",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "抗议，谏言（正式书面的反对）",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "反复·对着"
      },
      {
        "form": "monstr",
        "lemma": "monstro",
        "type": "root",
        "lang": "latin",
        "coreImage": "展示·警示"
      },
      {
        "form": "ance",
        "lemma": "-antia（-ance）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "言辞·行为名词"
      }
    ],
    "morphemeGloss": "re-(对着) + monstr(指出) + -ance(言辞、行为) → 把反对摆到明处的那番言辞 → 抗议，谏言（正式、书面）",
    "mnemonic": "大臣把写满批注的奏章双手呈上，re(对着皇上) monstr(指出问题)——那份当面递上的反对书，就是 remonstrance",
    "examples": [
      {
        "en": "The senators filed a formal remonstrance, asking the governor to suspend the order pending review.",
        "zh": "参议员们提交了一份正式谏言，要求州长在复审期间暂停该命令。"
      }
    ],
    "collocations": [
      "a formal remonstrance",
      "file a remonstrance",
      "a remonstrance against the verdict"
    ],
    "synonyms": [
      "formal protest",
      "objection"
    ],
    "cognates": [
      "demonstrate",
      "demonstration",
      "remonstrate",
      "monstrance"
    ],
    "irregularities": [
      "语体与语域：remonstrance 属正式书面名词，多见于外交、议会与宗教文书；日常“反对”用 objection 或 protest，教学以“成文的反对”为锚。",
      "与 remonstrate 配对：remonstrate 是“提出抗议”这一动作，remonstrance 是该动作的言辞成品；与 demonstrate/demonstration 同为“动作—成品”构词对，-ance 与 -ation 的名词化分工清楚。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'remonstrance'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|frm|remonstrance}} (French {{m|fr|remontrance}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/remonstrance",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "monstrance",
    "surface": "monstrance",
    "ipa": {
      "uk": "/ˈmɒnstɹəns/",
      "us": "/ˈmɑnztɹəns/"
    },
    "pos": "n",
    "rootIds": [
      "monstra"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "圣体光座（天主教礼仪中展示圣体的镀金容器）",
    "decomposition": [
      {
        "form": "monstr",
        "lemma": "monstro",
        "type": "root",
        "lang": "latin",
        "coreImage": "展示·警示"
      },
      {
        "form": "ance",
        "lemma": "-antia（-ance）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "器具·名词"
      }
    ],
    "morphemeGloss": "monstr(展示) + -ance(…的器具) → 专为“展示”而造的器物 → 圣体光座：天主教礼仪中盛放并向信众展示祝圣圣体的镀金容器",
    "mnemonic": "游行队伍最前方，阳光穿过 monstrance 正中的玻璃窗，那块圣体被照得发亮——monstr(展示) 的字面义在这件器物上名副其实",
    "examples": [
      {
        "en": "At the Corpus Christi procession the priest carried the gilded monstrance beneath a canopy of silk.",
        "zh": "在基督圣体节的游行中，神父在丝绸华盖下捧着镀金的圣体光座。"
      }
    ],
    "collocations": [
      "a gilded monstrance",
      "the Blessed Sacrament in the monstrance",
      "carry the monstrance"
    ],
    "synonyms": [
      "ostensorium",
      "exposition vessel"
    ],
    "cognates": [
      "demonstrate",
      "demonstration",
      "remonstrate",
      "remonstrance"
    ],
    "irregularities": [
      "器物义特指：monstrance 是天主教礼拜用具，即圣体光座(ostensorium)，用于圣体降福(Benediction)与圣体游行；本词是 monstro“展示”义最字面的器物化，不是“怪物”，例句按礼仪事实如实写。",
      "与 monster 的分流：monster 虽也含 monstr-，但其语义经拉丁 monstrum(预兆、怪异之物)演变，与本词的礼仪器物义不属同一教学线；本组 cognates 只收台账五词，不把 monster 拉入池内。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstrance'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n[[Image:Koeln monstranz im Domschatz.jpg|thumb|right|150px|'''Antique Monstrance from Cologne''']]\nFrom {{inh|en|enm|mustraunce}}, from {{der|en|fro|mostrance}}, {{m|fro|monstrance}}, from post-classical {{der|en|la|mōnstrantia}}, from classical {{der|en|la|mōnstrāns}}, present participle of {{m|la|monstro|mōnstrāre|to show}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/monstrance",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "melanin",
    "surface": "melanin",
    "ipa": {
      "uk": "/ˈmɛlənɪn/",
      "us": "/ˈmɛlənɪn/"
    },
    "pos": "n",
    "rootIds": [
      "melan"
    ],
    "cefr": "C1",
    "frequencyRank": 17000,
    "difficulty": 2,
    "gloss": "黑色素（决定皮肤、毛发颜色的色素）",
    "decomposition": [
      {
        "form": "melan",
        "lemma": "μέλας / μελανότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "黑色·幽暗"
      },
      {
        "form": "in",
        "lemma": "-in（生化物质尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "生化物质名词"
      }
    ],
    "morphemeGloss": "melan(黑色) + -in(生化物质名词尾) → 使皮肤、毛发呈现深色的色素 → 黑色素（吸收紫外线、保护皮肤细胞）",
    "mnemonic": "夏天晒几天皮肤开始变黑：负责这层颜色的就是 melanin——名字里的 melan(黑) 直接点明它是什么",
    "examples": [
      {
        "en": "The pigment melanin absorbs ultraviolet light before it can damage the DNA in skin cells.",
        "zh": "黑色素这种色素能在紫外线损伤皮肤细胞的 DNA 之前将其吸收。"
      }
    ],
    "collocations": [
      "produce melanin",
      "melanin production",
      "a lack of melanin"
    ],
    "synonyms": [
      "dark pigment",
      "photoprotective pigment"
    ],
    "cognates": [
      "melanoma",
      "melancholy",
      "melanism",
      "melanic"
    ],
    "irregularities": [
      "功能定位：melanin 是吸收紫外线、保护皮肤细胞 DNA 的色素，也是毛发与虹膜颜色的决定因素；教学以“黑素”命名钩子切入，不展开酪氨酸酶等生化合成路径。",
      "与 melanoma 的分工：melanin 是正常色素，melanoma 是起源于黑色素细胞的恶性肿瘤；一字之差是“色素”与“瘤”，教学成对呈现。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melanin'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*melh₂-|id=black}}\nFrom {{der|en|la-new|-}}, from {{der|en|grc|-}} stem of {{m|grc|μέλας||black}} {{suffix|en||-in}}; {{surf|en|melan-|-in|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/melanin",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "melanoma",
    "surface": "melanoma",
    "ipa": {
      "uk": "/mɛləˈnoʊmə/",
      "us": "/mɛləˈnoʊmə/"
    },
    "pos": "n",
    "rootIds": [
      "melan"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "黑色素瘤（源于黑色素细胞的恶性肿瘤）",
    "decomposition": [
      {
        "form": "melan",
        "lemma": "μέλας / μελανότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "黑色·幽暗"
      },
      {
        "form": "oma",
        "lemma": "-ωμα（-oma）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "恶性肿瘤"
      }
    ],
    "morphemeGloss": "melan(黑色素) + -oma(肿瘤) → 源于黑色素细胞的恶性肿瘤 → 黑色素瘤（多见于皮肤，也见于眼睛与黏膜）",
    "mnemonic": "一颗痣的颜色、边界、大小都在变：皮肤科医生最警惕的 melan(黑)色肿瘤，就是 melanoma",
    "examples": [
      {
        "en": "A changing mole with uneven borders was biopsied, and the result came back as early melanoma.",
        "zh": "那颗边界不规则、持续变化的痣做了活检，结果显示为早期黑色素瘤。"
      }
    ],
    "collocations": [
      "diagnose melanoma",
      "a malignant melanoma",
      "melanoma of the skin"
    ],
    "synonyms": [
      "malignant melanoma",
      "melanocytic cancer"
    ],
    "cognates": [
      "melanin",
      "melancholy",
      "melanism",
      "melanic"
    ],
    "irregularities": [
      "医学事实：melanoma 是起源于黑色素细胞的恶性肿瘤，绝大多数发生于皮肤，也可出现于葡萄膜(眼)与黏膜；早发现时经手术切除预后较好，教学避免吓唬式表述，例句只写活检确诊这一通行流程。",
      "构词对照：melanoma(黑色素 + 瘤) 与 xanthoma(黄色 + 瘤) 同缀 -oma，但前者强调细胞来源与恶性，后者是脂质沉积的黄色瘤样肿块；两个根的教学须明确分开。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melanoma'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|melan|oma}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/melanoma",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "melancholy",
    "surface": "melancholy",
    "ipa": {
      "uk": "/ˈmɛlənkəli/",
      "us": "/ˈmɛl.ənˌkɑ.li/"
    },
    "pos": "n",
    "rootIds": [
      "melan"
    ],
    "cefr": "B2",
    "frequencyRank": 14000,
    "difficulty": 1,
    "gloss": "忧郁，深沉的悲伤",
    "decomposition": [
      {
        "form": "melan",
        "lemma": "μέλας / μελανότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "黑色·幽暗"
      },
      {
        "form": "choly",
        "lemma": "-χολία（χολή 胆汁）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "胆汁·体液"
      }
    ],
    "morphemeGloss": "melan(黑) + chole(胆汁，希腊 χολή，词面作 -chol-)：古人认为体内黑胆汁过多会使人消沉 → 黑胆汁体质；引申为忧郁，深沉的悲伤",
    "mnemonic": "古希腊医生认为人体有四种体液，melan(黑)的那一份 chole(胆汁)太多，人就会终日低落——这套“黑胆汁”说法留下来的词，就是 melancholy",
    "examples": [
      {
        "en": "A gentle melancholy settles over the town each autumn when the ferries stop running.",
        "zh": "每年秋天渡轮停航时，一种淡淡的忧郁便会笼罩这座小镇。"
      }
    ],
    "collocations": [
      "a sense of melancholy",
      "sink into melancholy",
      "melancholy music"
    ],
    "synonyms": [
      "gloom",
      "sorrow",
      "wistfulness"
    ],
    "cognates": [
      "melanin",
      "melanoma",
      "melanism",
      "melanic"
    ],
    "irregularities": [
      "root-teaching-required：melancholy 是 μέλας「黑色·幽暗」根 B2 入口——melan(黑) + chole(胆汁) 把“忧郁”还原成古希腊体液说里的“黑胆汁过多”，学生由此先立 melan = 黑，再进 melanin(黑色素)/melanism(黑化) 就能沿“黑”一条线迁移。",
      "词性与语域：melancholy 也可作形容词“忧郁的、令人伤感的”，本台账取名词“忧郁，悲伤”；其“忧郁”偏文学性、可带美感，比 depression 更轻、更抒情，例句用 gently 刻画这一语感。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melancholy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|malencolie}}, from {{der|en|fro|melancolie}}, from {{uder|en|grc|μελαγχολία|t=[[atrabiliousness]]}} (from {{m|grc|μέλας}}, {{m|grc|μελαν-|t=black, dark, murky}} + {{m|grc|χολή|t=bile}}), referring to the humour which ancient {{w|Hippocrates|Hippocratic}} and later {{w|Galen|Galenic}} medicine associated with sadness and despondency. Compare the {{cog|la|ātra bīlis||black bile}}. The adjectival use is a Middle English innovation, perhaps influenced by the suffixes {{m|en|-y}}, {{m|en|-ly}}. {{doublet|en|melancholia}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/melancholy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "melanism",
    "surface": "melanism",
    "ipa": {
      "uk": "/ˈmɛlənɪzəm/",
      "us": "/ˈmɛlənɪzəm/"
    },
    "pos": "n",
    "rootIds": [
      "melan"
    ],
    "cefr": "C2",
    "frequencyRank": 75000,
    "difficulty": 3,
    "gloss": "黑化，黑色素沉着（生物体因黑色素过多而整体变深）",
    "decomposition": [
      {
        "form": "melan",
        "lemma": "μέλας / μελανότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "黑色·幽暗"
      },
      {
        "form": "ism",
        "lemma": "-ισμός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "状态·现象"
      }
    ],
    "morphemeGloss": "melan(黑色素) + -ism(状态、现象) → 因黑色素过多而整体呈现深色的状态与现象 → 黑化，黑色素沉着",
    "mnemonic": "工业区的桦尺蛾一代代变黑，树皮上 melan(黑)色个体越来越多——这种种群体色整体转黑的现象，就是 melanism",
    "examples": [
      {
        "en": "Industrial melanism made the dark form of the peppered moth dominant over soot-darkened trees.",
        "zh": "工业黑化使桦尺蛾的深色型在被煤烟熏黑的树上占据了优势。"
      }
    ],
    "collocations": [
      "industrial melanism",
      "melanism in moths",
      "a case of melanism"
    ],
    "synonyms": [
      "darkening",
      "hyperpigmentation"
    ],
    "cognates": [
      "melanin",
      "melanoma",
      "melancholy",
      "melanic"
    ],
    "irregularities": [
      "学科语境：melanism 多用于生物学，描述动物或真菌因黑色素增加而整体变黑，最经典的例子是工业革命时期桦尺蛾的工业黑化；它描述体色状态，不指疾病。",
      "与 melanin 的分工：melanin 是“黑色素”这一物质，melanism 是“黑化”这一现象；-in 是物质尾，-ism 是状态尾，两词教学成对呈现。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melanism'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fr|mélanisme}}; {{surf|en|melan-|-ism|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/melanism",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "melanic",
    "surface": "melanic",
    "ipa": {
      "uk": "/məˈlæn.ɪk/",
      "us": "/məˈlæn.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "melan"
    ],
    "cefr": "C1",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "黑色的，深色的（生物体色）",
    "decomposition": [
      {
        "form": "melan",
        "lemma": "μέλας / μελανότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "黑色·幽暗"
      },
      {
        "form": "ic",
        "lemma": "-ικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "melan(黑色素) + -ic(与…有关的) → 富含黑色素、呈深色的 → 黑色的，深色的（多描述毛羽、昆虫体色）",
    "mnemonic": "黑猫的皮毛在阳光下泛出深棕，那是 melan(黑)色素把光吃掉后的样子——一身这样毛色的动物，就是 melanic",
    "examples": [
      {
        "en": "The melanic variant of the squirrel has almost jet-black fur instead of the usual grey.",
        "zh": "这种松鼠的黑色变种长着近乎漆黑的皮毛，而非通常的灰色。"
      }
    ],
    "collocations": [
      "melanic feathers",
      "a melanic variant",
      "melanic plumage"
    ],
    "synonyms": [
      "dark-pigmented",
      "blackish"
    ],
    "cognates": [
      "melanin",
      "melanoma",
      "melancholy",
      "melanism"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池未命中 μέλας「黑色」义行，本词由 Claude 依 originForm 补，词源引文待证据层核验。",
      "描述对象：melanic 主要描述动物毛羽、昆虫体色等由黑色素决定的深色，是 melanism(黑化现象) 的形容词形式；日常“黑色的”仍用 black，本词属书面科技语域。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melanic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{af|en|grc:μέλας|pos1=stem ''mélan-''|t1=black|-ic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/melanic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-umbrella",
    "type": "meaning-mcq",
    "wordIds": [
      "umbrella"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "umbrella",
    "options": [
      "半影（明暗交界处的灰暗过渡带）",
      "勾勒…的轮廓；预示，暗示",
      "不满，恼怒（take umbrage at）",
      "伞；雨伞，阳伞"
    ],
    "optionWordIds": [
      "penumbra",
      "adumbrate",
      "umbrage",
      "umbrella"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-umbrella",
    "type": "spell",
    "wordIds": [
      "umbrella"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "伞；雨伞，阳伞",
    "rootHint": "umbr = 阴影·遮蔽",
    "accepted": [
      "umbrella"
    ]
  },
  {
    "id": "cloze-umbr-umbrella",
    "type": "cloze",
    "wordIds": [
      "umbrella"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She left the ______ in the stand by the door, still dripping from the walk home.",
    "requiredPos": "n",
    "correctWordId": "umbrella",
    "options": [
      "obumbrate",
      "adumbrate",
      "umbrella",
      "noble"
    ]
  },
  {
    "id": "mcq-penumbra",
    "type": "meaning-mcq",
    "wordIds": [
      "penumbra"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "penumbra",
    "options": [
      "半影（明暗交界处的灰暗过渡带）",
      "伞；雨伞，阳伞",
      "遮蔽，使变暗；笼罩",
      "勾勒…的轮廓；预示，暗示"
    ],
    "optionWordIds": [
      "penumbra",
      "umbrella",
      "obumbrate",
      "adumbrate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-penumbra",
    "type": "spell",
    "wordIds": [
      "penumbra"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "半影（明暗交界处的灰暗过渡带）",
    "rootHint": "umbr = 阴影·遮蔽",
    "accepted": [
      "penumbra"
    ]
  },
  {
    "id": "cloze-umbr-penumbra",
    "type": "cloze",
    "wordIds": [
      "penumbra"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "As the moon edged across the sun, the valley settled into a grey ______.",
    "requiredPos": "n",
    "correctWordId": "penumbra",
    "options": [
      "adumbrate",
      "diaphanous",
      "penumbra",
      "obumbrate"
    ]
  },
  {
    "id": "mcq-adumbrate",
    "type": "meaning-mcq",
    "wordIds": [
      "adumbrate"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "adumbrate",
    "options": [
      "半影（明暗交界处的灰暗过渡带）",
      "勾勒…的轮廓；预示，暗示",
      "伞；雨伞，阳伞",
      "遮蔽，使变暗；笼罩"
    ],
    "optionWordIds": [
      "penumbra",
      "adumbrate",
      "umbrella",
      "obumbrate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-adumbrate",
    "type": "spell",
    "wordIds": [
      "adumbrate"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "勾勒…的轮廓；预示，暗示",
    "rootHint": "umbr = 阴影·遮蔽",
    "accepted": [
      "adumbrate"
    ]
  },
  {
    "id": "cloze-umbr-adumbrate",
    "type": "cloze",
    "wordIds": [
      "adumbrate"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The opening scene ______ the disaster to come by planting a hairline crack in the dam.",
    "requiredPos": "v",
    "correctWordId": "adumbrate",
    "options": [
      "umbrella",
      "adumbrate",
      "penumbra",
      "umbrage"
    ]
  },
  {
    "id": "mcq-umbrage",
    "type": "meaning-mcq",
    "wordIds": [
      "umbrage"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "umbrage",
    "options": [
      "遮蔽，使变暗；笼罩",
      "不满，恼怒（take umbrage at）",
      "伞；雨伞，阳伞",
      "勾勒…的轮廓；预示，暗示"
    ],
    "optionWordIds": [
      "obumbrate",
      "umbrage",
      "umbrella",
      "adumbrate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-umbrage",
    "type": "spell",
    "wordIds": [
      "umbrage"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "不满，恼怒（take umbrage at）",
    "rootHint": "umbr = 阴影·遮蔽",
    "accepted": [
      "umbrage"
    ]
  },
  {
    "id": "cloze-umbr-umbrage",
    "type": "cloze",
    "wordIds": [
      "umbrage"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He took ______ at the question about his resignation and answered with a glare.",
    "requiredPos": "n",
    "correctWordId": "umbrage",
    "options": [
      "adumbrate",
      "orthopedic",
      "obumbrate",
      "umbrage"
    ]
  },
  {
    "id": "mcq-obumbrate",
    "type": "meaning-mcq",
    "wordIds": [
      "obumbrate"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "obumbrate",
    "options": [
      "勾勒…的轮廓；预示，暗示",
      "遮蔽，使变暗；笼罩",
      "伞；雨伞，阳伞",
      "不满，恼怒（take umbrage at）"
    ],
    "optionWordIds": [
      "adumbrate",
      "obumbrate",
      "umbrella",
      "umbrage"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-obumbrate",
    "type": "spell",
    "wordIds": [
      "obumbrate"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "遮蔽，使变暗；笼罩",
    "rootHint": "umbr = 阴影·遮蔽",
    "accepted": [
      "obumbrate"
    ]
  },
  {
    "id": "cloze-umbr-obumbrate",
    "type": "cloze",
    "wordIds": [
      "obumbrate"
    ],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the fog rolled in, it ______ the trail and the hikers lost their bearings.",
    "requiredPos": "v",
    "correctWordId": "obumbrate",
    "options": [
      "umbrella",
      "obumbrate",
      "umbrage",
      "penumbra"
    ]
  },
  {
    "id": "mm-umbr",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "umbr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'umbr' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "umbr",
    "options": [
      "色彩·染色",
      "阴影·遮蔽",
      "混合·掺杂",
      "连缀·串接"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-synopsis",
    "type": "meaning-mcq",
    "wordIds": [
      "synopsis"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "synopsis",
    "options": [
      "尸体剖验，验尸",
      "提要，梗概；内容简介",
      "视觉的，光学的",
      "活体组织检查，活检"
    ],
    "optionWordIds": [
      "autopsy",
      "synopsis",
      "optical",
      "biopsy"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-synopsis",
    "type": "spell",
    "wordIds": [
      "synopsis"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "提要，梗概；内容简介",
    "rootHint": "ops = 眼睛·目光",
    "accepted": [
      "synopsis"
    ]
  },
  {
    "id": "cloze-ops-synopsis",
    "type": "cloze",
    "wordIds": [
      "synopsis"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The editor asked for a two-paragraph ______ that captured the plot without spoiling the ending.",
    "requiredPos": "n",
    "correctWordId": "synopsis",
    "options": [
      "viral",
      "primary",
      "synopsis",
      "optical"
    ]
  },
  {
    "id": "mcq-autopsy",
    "type": "meaning-mcq",
    "wordIds": [
      "autopsy"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "autopsy",
    "options": [
      "提要，梗概；内容简介",
      "独眼巨人（希腊神话）",
      "尸体剖验，验尸",
      "视觉的，光学的"
    ],
    "optionWordIds": [
      "synopsis",
      "cyclops",
      "autopsy",
      "optical"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-autopsy",
    "type": "spell",
    "wordIds": [
      "autopsy"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "尸体剖验，验尸",
    "rootHint": "ops = 眼睛·目光",
    "accepted": [
      "autopsy"
    ]
  },
  {
    "id": "cloze-ops-autopsy",
    "type": "cloze",
    "wordIds": [
      "autopsy"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ confirmed that the athlete’s collapse was caused by an undiagnosed heart condition.",
    "requiredPos": "n",
    "correctWordId": "autopsy",
    "options": [
      "autopsy",
      "optical",
      "converse",
      "immanent"
    ]
  },
  {
    "id": "mcq-biopsy",
    "type": "meaning-mcq",
    "wordIds": [
      "biopsy"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "biopsy",
    "options": [
      "提要，梗概；内容简介",
      "视觉的，光学的",
      "活体组织检查，活检",
      "尸体剖验，验尸"
    ],
    "optionWordIds": [
      "synopsis",
      "optical",
      "biopsy",
      "autopsy"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-biopsy",
    "type": "spell",
    "wordIds": [
      "biopsy"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "活体组织检查，活检",
    "rootHint": "ops = 眼睛·目光",
    "accepted": [
      "biopsy"
    ]
  },
  {
    "id": "cloze-ops-biopsy",
    "type": "cloze",
    "wordIds": [
      "biopsy"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The dermatologist took a small sample for ______, and the results came back benign a week later.",
    "requiredPos": "n",
    "correctWordId": "biopsy",
    "options": [
      "transgress",
      "biopsy",
      "portable",
      "optical"
    ]
  },
  {
    "id": "mcq-cyclops",
    "type": "meaning-mcq",
    "wordIds": [
      "cyclops"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cyclops",
    "options": [
      "活体组织检查，活检",
      "尸体剖验，验尸",
      "独眼巨人（希腊神话）",
      "提要，梗概；内容简介"
    ],
    "optionWordIds": [
      "biopsy",
      "autopsy",
      "cyclops",
      "synopsis"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-cyclops",
    "type": "spell",
    "wordIds": [
      "cyclops"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "独眼巨人（希腊神话）",
    "rootHint": "ops = 眼睛·目光",
    "accepted": [
      "cyclops"
    ]
  },
  {
    "id": "cloze-ops-cyclops",
    "type": "cloze",
    "wordIds": [
      "cyclops"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the epic, the hero blinds the one-eyed ______ and escapes by clinging to its flock.",
    "requiredPos": "n",
    "correctWordId": "cyclops",
    "options": [
      "degenerate",
      "optical",
      "cyclops",
      "suppress"
    ]
  },
  {
    "id": "mcq-optical",
    "type": "meaning-mcq",
    "wordIds": [
      "optical"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "optical",
    "options": [
      "提要，梗概；内容简介",
      "独眼巨人（希腊神话）",
      "尸体剖验，验尸",
      "视觉的，光学的"
    ],
    "optionWordIds": [
      "synopsis",
      "cyclops",
      "autopsy",
      "optical"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-optical",
    "type": "spell",
    "wordIds": [
      "optical"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "视觉的，光学的",
    "rootHint": "ops = 眼睛·目光",
    "accepted": [
      "optical"
    ]
  },
  {
    "id": "cloze-ops-optical",
    "type": "cloze",
    "wordIds": [
      "optical"
    ],
    "rootIds": [
      "ops"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Engineers redesigned the ______ sensor so it could read the dial in near darkness.",
    "requiredPos": "adj",
    "correctWordId": "optical",
    "options": [
      "biopsy",
      "optical",
      "autopsy",
      "synopsis"
    ]
  },
  {
    "id": "mm-ops",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ops"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ops' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ops",
    "options": [
      "洗涤·冲刷",
      "平坦·平面",
      "承担·携带",
      "眼睛·目光"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-xanthine",
    "type": "meaning-mcq",
    "wordIds": [
      "xanthine"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "xanthine",
    "options": [
      "黄色瘤（皮肤或肌腱上脂质沉积的黄色斑块）",
      "黄嘌呤（嘌呤代谢的中间产物）",
      "黄色的（化学、生物学用语）",
      "金黄色的；黄褐色的（多形容毛发、肤色）"
    ],
    "optionWordIds": [
      "xanthoma",
      "xanthine",
      "xanthic",
      "xanthous"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-xanthine",
    "type": "spell",
    "wordIds": [
      "xanthine"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黄嘌呤（嘌呤代谢的中间产物）",
    "rootHint": "xanth = 金黄·黄色",
    "accepted": [
      "xanthine"
    ]
  },
  {
    "id": "cloze-xanth-xanthine",
    "type": "cloze",
    "wordIds": [
      "xanthine"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Caffeine is a methylated form of ____, a purine base produced during the breakdown of nucleic acids.",
    "requiredPos": "n",
    "correctWordId": "xanthine",
    "options": [
      "xanthic",
      "synchronize",
      "xanthous",
      "xanthine"
    ]
  },
  {
    "id": "mcq-xanthic",
    "type": "meaning-mcq",
    "wordIds": [
      "xanthic"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "xanthic",
    "options": [
      "黄色的（化学、生物学用语）",
      "金黄色的；黄褐色的（多形容毛发、肤色）",
      "黄色瘤（皮肤或肌腱上脂质沉积的黄色斑块）",
      "黄嘌呤（嘌呤代谢的中间产物）"
    ],
    "optionWordIds": [
      "xanthic",
      "xanthous",
      "xanthoma",
      "xanthine"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-xanthic",
    "type": "spell",
    "wordIds": [
      "xanthic"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黄色的（化学、生物学用语）",
    "rootHint": "xanth = 金黄·黄色",
    "accepted": [
      "xanthic"
    ]
  },
  {
    "id": "cloze-xanth-xanthic",
    "type": "cloze",
    "wordIds": [
      "xanthic"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ solution stained the cloth a faint lemon colour within seconds.",
    "requiredPos": "adj",
    "correctWordId": "xanthic",
    "options": [
      "xanthic",
      "xanthosis",
      "xanthine",
      "xanthoma"
    ]
  },
  {
    "id": "mcq-xanthous",
    "type": "meaning-mcq",
    "wordIds": [
      "xanthous"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "xanthous",
    "options": [
      "黄嘌呤（嘌呤代谢的中间产物）",
      "黄变，黄化（组织或体液呈现异常黄色的状态）",
      "金黄色的；黄褐色的（多形容毛发、肤色）",
      "黄色瘤（皮肤或肌腱上脂质沉积的黄色斑块）"
    ],
    "optionWordIds": [
      "xanthine",
      "xanthosis",
      "xanthous",
      "xanthoma"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-xanthous",
    "type": "spell",
    "wordIds": [
      "xanthous"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "金黄色的；黄褐色的（多形容毛发、肤色）",
    "rootHint": "xanth = 金黄·黄色",
    "accepted": [
      "xanthous"
    ]
  },
  {
    "id": "cloze-xanth-xanthous",
    "type": "cloze",
    "wordIds": [
      "xanthous"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The portrait’s sitter had ______ hair pulled back in a loose knot.",
    "requiredPos": "adj",
    "correctWordId": "xanthous",
    "options": [
      "xanthosis",
      "xanthoma",
      "xanthine",
      "xanthous"
    ]
  },
  {
    "id": "mcq-xanthoma",
    "type": "meaning-mcq",
    "wordIds": [
      "xanthoma"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "xanthoma",
    "options": [
      "黄嘌呤（嘌呤代谢的中间产物）",
      "黄色瘤（皮肤或肌腱上脂质沉积的黄色斑块）",
      "黄色的（化学、生物学用语）",
      "金黄色的；黄褐色的（多形容毛发、肤色）"
    ],
    "optionWordIds": [
      "xanthine",
      "xanthoma",
      "xanthic",
      "xanthous"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-xanthoma",
    "type": "spell",
    "wordIds": [
      "xanthoma"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黄色瘤（皮肤或肌腱上脂质沉积的黄色斑块）",
    "rootHint": "xanth = 金黄·黄色",
    "accepted": [
      "xanthoma"
    ]
  },
  {
    "id": "cloze-xanth-xanthoma",
    "type": "cloze",
    "wordIds": [
      "xanthoma"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The dermatologist photographed the yellow plaque on the elbow and coded it as a ______.",
    "requiredPos": "n",
    "correctWordId": "xanthoma",
    "options": [
      "nominate",
      "xanthic",
      "xanthoma",
      "xanthous"
    ]
  },
  {
    "id": "mcq-xanthosis",
    "type": "meaning-mcq",
    "wordIds": [
      "xanthosis"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "xanthosis",
    "options": [
      "金黄色的；黄褐色的（多形容毛发、肤色）",
      "黄变，黄化（组织或体液呈现异常黄色的状态）",
      "黄色瘤（皮肤或肌腱上脂质沉积的黄色斑块）",
      "黄嘌呤（嘌呤代谢的中间产物）"
    ],
    "optionWordIds": [
      "xanthous",
      "xanthosis",
      "xanthoma",
      "xanthine"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-xanthosis",
    "type": "spell",
    "wordIds": [
      "xanthosis"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黄变，黄化（组织或体液呈现异常黄色的状态）",
    "rootHint": "xanth = 金黄·黄色",
    "accepted": [
      "xanthosis"
    ]
  },
  {
    "id": "cloze-xanth-xanthosis",
    "type": "cloze",
    "wordIds": [
      "xanthosis"
    ],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Because the ______ involved only a faint discoloration, the physician noted it and ordered no further tests.",
    "requiredPos": "n",
    "correctWordId": "xanthosis",
    "options": [
      "xanthous",
      "xanthosis",
      "xanthic",
      "congenital"
    ]
  },
  {
    "id": "mm-xanth",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "xanth"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'xanth' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "xanth",
    "options": [
      "金黄·黄色",
      "十字·交叉",
      "知道",
      "感受·受苦"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-demonstrate",
    "type": "meaning-mcq",
    "wordIds": [
      "demonstrate"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "demonstrate",
    "options": [
      "圣体光座（天主教礼仪中展示圣体的镀金容器）",
      "抗议，强烈反对；规劝",
      "演示，示范；证明，表明",
      "抗议，谏言（正式书面的反对）"
    ],
    "optionWordIds": [
      "monstrance",
      "remonstrate",
      "demonstrate",
      "remonstrance"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-demonstrate",
    "type": "spell",
    "wordIds": [
      "demonstrate"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "演示，示范；证明，表明",
    "rootHint": "monstra = 展示·警示",
    "accepted": [
      "demonstrate"
    ]
  },
  {
    "id": "cloze-monstra-demonstrate",
    "type": "cloze",
    "wordIds": [
      "demonstrate"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The coach asked her to ______ the stretch before the new runners attempted it.",
    "requiredPos": "v",
    "correctWordId": "demonstrate",
    "options": [
      "monstrance",
      "demonstrate",
      "remonstrance",
      "demonstration"
    ]
  },
  {
    "id": "mcq-demonstration",
    "type": "meaning-mcq",
    "wordIds": [
      "demonstration"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "demonstration",
    "options": [
      "示范，演示；游行示威",
      "抗议，谏言（正式书面的反对）",
      "圣体光座（天主教礼仪中展示圣体的镀金容器）",
      "演示，示范；证明，表明"
    ],
    "optionWordIds": [
      "demonstration",
      "remonstrance",
      "monstrance",
      "demonstrate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-demonstration",
    "type": "spell",
    "wordIds": [
      "demonstration"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "示范，演示；游行示威",
    "rootHint": "monstra = 展示·警示",
    "accepted": [
      "demonstration"
    ]
  },
  {
    "id": "cloze-monstra-demonstration",
    "type": "cloze",
    "wordIds": [
      "demonstration"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The protesters gathered outside the ministry in a peaceful ______.",
    "requiredPos": "n",
    "correctWordId": "demonstration",
    "options": [
      "demonstration",
      "demonstrate",
      "coplanar",
      "remonstrate"
    ]
  },
  {
    "id": "mcq-remonstrate",
    "type": "meaning-mcq",
    "wordIds": [
      "remonstrate"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "remonstrate",
    "options": [
      "抗议，强烈反对；规劝",
      "演示，示范；证明，表明",
      "圣体光座（天主教礼仪中展示圣体的镀金容器）",
      "示范，演示；游行示威"
    ],
    "optionWordIds": [
      "remonstrate",
      "demonstrate",
      "monstrance",
      "demonstration"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-remonstrate",
    "type": "spell",
    "wordIds": [
      "remonstrate"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "抗议，强烈反对；规劝",
    "rootHint": "monstra = 展示·警示",
    "accepted": [
      "remonstrate"
    ]
  },
  {
    "id": "cloze-monstra-remonstrate",
    "type": "cloze",
    "wordIds": [
      "remonstrate"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the city raised the bridge tolls, the ferry company wrote to ______ over the added cost.",
    "requiredPos": "v",
    "correctWordId": "remonstrate",
    "options": [
      "remonstrate",
      "remonstrance",
      "demonstration",
      "monstrance"
    ]
  },
  {
    "id": "mcq-remonstrance",
    "type": "meaning-mcq",
    "wordIds": [
      "remonstrance"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "remonstrance",
    "options": [
      "演示，示范；证明，表明",
      "抗议，谏言（正式书面的反对）",
      "抗议，强烈反对；规劝",
      "示范，演示；游行示威"
    ],
    "optionWordIds": [
      "demonstrate",
      "remonstrance",
      "remonstrate",
      "demonstration"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-remonstrance",
    "type": "spell",
    "wordIds": [
      "remonstrance"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "抗议，谏言（正式书面的反对）",
    "rootHint": "monstra = 展示·警示",
    "accepted": [
      "remonstrance"
    ]
  },
  {
    "id": "cloze-monstra-remonstrance",
    "type": "cloze",
    "wordIds": [
      "remonstrance"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The town council received a written ______ demanding that the quarry expansion be paused.",
    "requiredPos": "n",
    "correctWordId": "remonstrance",
    "options": [
      "demonstrate",
      "remonstrate",
      "remonstrance",
      "dispense"
    ]
  },
  {
    "id": "mcq-monstrance",
    "type": "meaning-mcq",
    "wordIds": [
      "monstrance"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "monstrance",
    "options": [
      "示范，演示；游行示威",
      "抗议，强烈反对；规劝",
      "圣体光座（天主教礼仪中展示圣体的镀金容器）",
      "演示，示范；证明，表明"
    ],
    "optionWordIds": [
      "demonstration",
      "remonstrate",
      "monstrance",
      "demonstrate"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-monstrance",
    "type": "spell",
    "wordIds": [
      "monstrance"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "圣体光座（天主教礼仪中展示圣体的镀金容器）",
    "rootHint": "monstra = 展示·警示",
    "accepted": [
      "monstrance"
    ]
  },
  {
    "id": "cloze-monstra-monstrance",
    "type": "cloze",
    "wordIds": [
      "monstrance"
    ],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "During the service the deacon placed the consecrated host in the ______ for the congregation to adore.",
    "requiredPos": "n",
    "correctWordId": "monstrance",
    "options": [
      "remonstrate",
      "demonstrate",
      "monstrance",
      "incognito"
    ]
  },
  {
    "id": "mm-monstra",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "monstra"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monstra' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "monstra",
    "options": [
      "标志·征象",
      "首先·初始",
      "展示·警示",
      "颜色·染"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-melanin",
    "type": "meaning-mcq",
    "wordIds": [
      "melanin"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "melanin",
    "options": [
      "黑色的，深色的（生物体色）",
      "黑色素瘤（源于黑色素细胞的恶性肿瘤）",
      "黑色素（决定皮肤、毛发颜色的色素）",
      "黑化，黑色素沉着（生物体因黑色素过多而整体变深）"
    ],
    "optionWordIds": [
      "melanic",
      "melanoma",
      "melanin",
      "melanism"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-melanin",
    "type": "spell",
    "wordIds": [
      "melanin"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黑色素（决定皮肤、毛发颜色的色素）",
    "rootHint": "melan = 黑色·幽暗",
    "accepted": [
      "melanin"
    ]
  },
  {
    "id": "cloze-melan-melanin",
    "type": "cloze",
    "wordIds": [
      "melanin"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Fair skin produces so little ______ in response to the sun that it burns long before it tans.",
    "requiredPos": "n",
    "correctWordId": "melanin",
    "options": [
      "oval",
      "equivocal",
      "melanin",
      "melanic"
    ]
  },
  {
    "id": "mcq-melanoma",
    "type": "meaning-mcq",
    "wordIds": [
      "melanoma"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "melanoma",
    "options": [
      "黑色的，深色的（生物体色）",
      "黑色素瘤（源于黑色素细胞的恶性肿瘤）",
      "黑化，黑色素沉着（生物体因黑色素过多而整体变深）",
      "黑色素（决定皮肤、毛发颜色的色素）"
    ],
    "optionWordIds": [
      "melanic",
      "melanoma",
      "melanism",
      "melanin"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-melanoma",
    "type": "spell",
    "wordIds": [
      "melanoma"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黑色素瘤（源于黑色素细胞的恶性肿瘤）",
    "rootHint": "melan = 黑色·幽暗",
    "accepted": [
      "melanoma"
    ]
  },
  {
    "id": "cloze-melan-melanoma",
    "type": "cloze",
    "wordIds": [
      "melanoma"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The biopsy confirmed that the irregular mole was an early-stage ____, so the surgeon removed it with wide margins.",
    "requiredPos": "n",
    "correctWordId": "melanoma",
    "options": [
      "melanic",
      "elucidate",
      "corporeal",
      "melanoma"
    ]
  },
  {
    "id": "mcq-melancholy",
    "type": "meaning-mcq",
    "wordIds": [
      "melancholy"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "melancholy",
    "options": [
      "黑化，黑色素沉着（生物体因黑色素过多而整体变深）",
      "忧郁，深沉的悲伤",
      "黑色素瘤（源于黑色素细胞的恶性肿瘤）",
      "黑色素（决定皮肤、毛发颜色的色素）"
    ],
    "optionWordIds": [
      "melanism",
      "melancholy",
      "melanoma",
      "melanin"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-melancholy",
    "type": "spell",
    "wordIds": [
      "melancholy"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "忧郁，深沉的悲伤",
    "rootHint": "melan = 黑色·幽暗",
    "accepted": [
      "melancholy"
    ]
  },
  {
    "id": "cloze-melan-melancholy",
    "type": "cloze",
    "wordIds": [
      "melancholy"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The old song carries a quiet ______ that reminds him of the winter his grandfather died.",
    "requiredPos": "n",
    "correctWordId": "melancholy",
    "options": [
      "pellucid",
      "melancholy",
      "melanic",
      "nutritional"
    ]
  },
  {
    "id": "mcq-melanism",
    "type": "meaning-mcq",
    "wordIds": [
      "melanism"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "melanism",
    "options": [
      "黑色素瘤（源于黑色素细胞的恶性肿瘤）",
      "黑色素（决定皮肤、毛发颜色的色素）",
      "忧郁，深沉的悲伤",
      "黑化，黑色素沉着（生物体因黑色素过多而整体变深）"
    ],
    "optionWordIds": [
      "melanoma",
      "melanin",
      "melancholy",
      "melanism"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-melanism",
    "type": "spell",
    "wordIds": [
      "melanism"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黑化，黑色素沉着（生物体因黑色素过多而整体变深）",
    "rootHint": "melan = 黑色·幽暗",
    "accepted": [
      "melanism"
    ]
  },
  {
    "id": "cloze-melan-melanism",
    "type": "cloze",
    "wordIds": [
      "melanism"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "On the soot-darkened cliffs, ______ had become the norm in the moth population.",
    "requiredPos": "n",
    "correctWordId": "melanism",
    "options": [
      "reverse",
      "melanism",
      "melanic",
      "corporate"
    ]
  },
  {
    "id": "mcq-melanic",
    "type": "meaning-mcq",
    "wordIds": [
      "melanic"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "melanic",
    "options": [
      "黑化，黑色素沉着（生物体因黑色素过多而整体变深）",
      "黑色的，深色的（生物体色）",
      "黑色素（决定皮肤、毛发颜色的色素）",
      "忧郁，深沉的悲伤"
    ],
    "optionWordIds": [
      "melanism",
      "melanic",
      "melanin",
      "melancholy"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-melanic",
    "type": "spell",
    "wordIds": [
      "melanic"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黑色的，深色的（生物体色）",
    "rootHint": "melan = 黑色·幽暗",
    "accepted": [
      "melanic"
    ]
  },
  {
    "id": "cloze-melan-melanic",
    "type": "cloze",
    "wordIds": [
      "melanic"
    ],
    "rootIds": [
      "melan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ beetle’s shell shone like polished jet against the pale sand.",
    "requiredPos": "adj",
    "correctWordId": "melanic",
    "options": [
      "melanoma",
      "melancholy",
      "melanism",
      "melanic"
    ]
  },
  {
    "id": "mm-melan",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "melan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'melan' group-21"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "melan",
    "options": [
      "法律·规则",
      "行走·退让",
      "背脊·背面",
      "黑色·幽暗"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-umbr-umbrella",
    "translation": "她把伞留在门边的伞架上，伞上还滴着走回家这一路的雨水。",
    "explanation": "空位在 the 与 in the stand 之间，是单数名词作 left 的宾语；still dripping from the walk home 说明它是刚被雨水淋过、可被留在门边伞架上的实体物品，场景是回家进门。umbra(阴影) + -ella(指小) 正是“一小片遮人的阴影”，伞撑开即在头顶投下这样一片阴影，故选 umbrella；penumbra(半影) 是光线形成的明暗过渡带、umbrage(恼怒) 是情绪，既不能被留在伞架上也不会滴水，词性同为名词仍被 in the stand 与 dripping 两条线索排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-umbr-penumbra",
    "translation": "月亮缓缓遮住太阳时，山谷沉入一片灰蒙蒙的半影。",
    "explanation": "空位是 grey 之后的中心名词，settled into 提示它是一种笼罩环境的状态，As the moon edged across the sun 把场景锁定在日食过程中，valley 与 ridge 的明暗对比给出“部分被遮”的空间关系。paene-(将近) + umbra(阴影) 即“几乎是阴影的那圈过渡”，故选 penumbra；umbrella(伞) 是手持物品、无法笼罩整座山谷，umbrage(恼怒) 是人的感受、不能由日食投下，两者词性同为名词却被 settled into a ... over the valley 与 grey 两条线索排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-umbr-adumbrate",
    "translation": "开场一幕在水坝上埋下一道细如发丝的裂缝，预示了即将到来的灾难。",
    "explanation": "空位在 The opening scene 之后是谓语动词，the disaster to come 作其宾语，by planting a hairline crack in the dam 给出实现方式——用一处细节暗示后面的大事件，The opening scene 指向叙事作品的开头。ad-(加以) + umbra(先描的影子) + -ate 即“先描个轮廓引出后面的东西”，故选 adumbrate；obumbrate(遮蔽) 是让光线变暗的物理动作，不能以“埋下裂缝”为手段去预告灾难，且其宾语通常是被罩暗的场景，同为动词仍被 by planting 与 the disaster to come 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-umbr-umbrage",
    "translation": "他对那个关于他辞职的问题很不满，瞪了一眼才作答。",
    "explanation": "He took ____ at the question 是固定句式，空位为单数名词，at 之后是激起情绪的起因，answered with a glare 说明他生了气，resignation 给出话题的敏感性。umbra(阴影) + -age(状态) 即“被冒犯后心里蒙上的阴影”，take umbrage at 是标准搭配，故选 umbrage；penumbra(半影) 与 umbrella(伞) 虽同为名词，却不能跟在 took 之后与 at 搭配，也无法被一个问题激起并以瞪眼作答，词性相同仍被 take ... at 的习语框架排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-umbr-obumbrate",
    "translation": "雾气涌进来遮暗了小径，徒步者于是失去了方向。",
    "explanation": "空位在 it 之后作谓语动词，the trail 作宾语，the hikers lost their bearings 说明该动作使能见度下降，When the fog rolled in 给出原因。ob-(自上而下覆盖) + umbra(阴影) + -ate 即“把阴影罩下来”，故选 obumbrate；adumbrate(勾勒轮廓、预示) 是描写性动作，不会让徒步者真的看不清路，且其典型宾语是 theory、outlines 等抽象内容，同为动词仍被 lost their bearings 与 fog 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-ops-synopsis",
    "translation": "编辑要求写一段两段话的提要，既概括情节又不剧透结局。",
    "explanation": "空位是 a two-paragraph 之后的中心名词，captured the plot without spoiling the ending 说明它用极短篇幅概括情节而不展开细节；The editor 与 the report 把场景设在出版编辑环节。syn-(一起) + ops(看，ὄψ) + -is(名词) 即“合在一起看一遍的概要”，故选 synopsis；autopsy(验尸)、biopsy(活检) 与 cyclops(独眼巨人) 虽同为名词，却与“两段话、概括情节、不剧透”三条线索毫无交集，词性相同仍被语境排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-ops-autopsy",
    "translation": "尸检证实，这名运动员的猝倒是未确诊的心脏问题所致。",
    "explanation": "空位是 The ____ confirmed that... 的主语，单数名词，confirmed 与 was caused by 表明它是一项能判定病因或死因的检查；the athlete’s collapse 在此指运动中猝倒身亡。autos-(亲自) + ops(看见) + -ia 即“对遗体的亲自察看”，故选 autopsy；biopsy(活检) 取样自活体、主要用于判断病变性质，不能为猝倒判定死因，synopsis(提要) 与 cyclops(独眼巨人) 更与医学检查无关，词性相同却被 the athlete’s collapse 与 confirmed cause 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-ops-biopsy",
    "translation": "皮肤科医生取了一小块样本做活检，一周后结果出来是良性的。",
    "explanation": "空位在 for 之后作名词，took a small sample for ____ 说明检查对象正是刚取出的样本，the results came back benign 描述活体组织的病理判读结果；The dermatologist 锁定皮肤科场景。bios-(活体) + ops(察看) + -ia 即“对活体样本的察看”，故选 biopsy；autopsy(验尸) 检查的是遗体、不以“取一小块样本”为起点，synopsis(提要) 与 cyclops(独眼巨人) 与医疗无关，词性相同却被 sample 与 benign 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-ops-cyclops",
    "translation": "在那部史诗里，英雄弄瞎了那只独眼巨人，并抱住它的羊群逃了出来。",
    "explanation": "空位在 the one-eyed 之后作名词宾语，blinds 与 clung to its flock 说明它是一个会被刺瞎、看守羊群的神话生物；In the epic 指向荷马史诗。cyclo-(圆) + ops(眼睛) 即“额心一只圆眼的巨人”，故选 cyclops；autopsy(验尸)、biopsy(活检) 与 synopsis(提要) 都不是能被刺瞎或看守羊群的生物，词性同为名词却与 epic、one-eyed、its flock 三条线索冲突。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-ops-optical",
    "translation": "工程师重新设计了光学传感器，使它能在近乎全黑的环境里读取表盘。",
    "explanation": "空位在 the 与 sensor 之间作前置形容词，read the dial in near darkness 说明该器件靠“看”来工作，redesigned 指工程上的改进。opt(视觉，ὀπτ-) + -ical(与…有关的) 即“与视觉有关的”，故选 optical；synopsis、autopsy、biopsy 与 cyclops 均为名词，无法放在 the 与 sensor 之间作定语，词性直接隔离排除，不依赖语义自检。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-xanth-xanthine",
    "translation": "咖啡因是黄嘌呤的甲基化形式，而黄嘌呤是核酸分解过程中产生的一种嘌呤碱。",
    "explanation": "空位在 a methylated form of 之后作名词，a purine base produced during the breakdown of nucleic acids 是同位语，直接点明它属于嘌呤碱；Caffeine 与 methylated 限定它是咖啡因的母体结构，breakdown of nucleic acids 给出代谢来源。xanth(黄色) + -ine(生化物质尾) 即“因黄色得名的嘌呤类物质”，故选 xanthine；xanthoma(黄色瘤) 是皮肤肿块、xanthosis(黄变) 是状态，都不能作 purine base 的同位语，xanthic 与 xanthous 为形容词，词性与 purine base 均不匹配，双重排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-xanth-xanthic",
    "translation": "那份溶液几秒钟内就把布染成淡淡的柠檬色。",
    "explanation": "空位在 the 与 solution 之间作前置形容词，stained the cloth a faint lemon colour 说明这是一份起染色作用的化学试剂，within seconds 强调反应迅速，stained the cloth 给出实验操作场景。xanth(黄色) + -ic(与…有关的) 即“呈黄色的（化学用语）”，故选 xanthic；xanthous(金黄色的) 主要形容毛发、肤色等天然色泽，不用于化学试剂，xanthine、xanthoma、xanthosis 为名词，无法修饰 solution，词性与搭配对象双重排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-xanth-xanthous",
    "translation": "肖像中的模特把一头金发松松地绾成一个髻。",
    "explanation": "空位在 had 与 hair 之间作前置形容词，pulled back in a loose knot 描述的是人的发型，The portrait’s sitter 把对象锁定为画中人物，hair 给出天然发色这一描写对象。xanth(金黄) + -ous(具有…性质的) 即“具有金黄之色的”，故选 xanthous；xanthic(黄色的) 偏化合物与色素呈色、不用来描写肖像人物的天然发色，xanthine、xanthoma、xanthosis 为名词，无法修饰 hair，词性与 portrait 的语境共同排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-xanth-xanthoma",
    "translation": "皮肤科医生拍下肘部的黄色斑块，并将其记为黄色瘤。",
    "explanation": "空位在 a 之后作单数名词，photographed the yellow plaque on the elbow 说明它是一处可见的皮肤病变，coded it as 表明医生给出的是病名，The dermatologist 锁定皮肤科。xanth(黄色) + -oma(瘤样肿块) 即“黄色的肿块”，故选 xanthoma；xanthosis(黄变) 只描述色泽改变、不是可被拍照并编码为病灶的实体肿块，xanthine 是体内代谢物，xanthic 与 xanthous 为形容词，词性与 plaque 的实体性共同排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-xanth-xanthosis",
    "translation": "由于这次黄变只表现为轻微的色泽改变，医生记录在案后没有安排进一步检查。",
    "explanation": "空位是 Because the ____ involved 的主语，单数名词，involved only a faint discoloration 直接把该名词解释为一种“轻微的色泽改变”，ordered no further tests 说明医生未把它当作需要处理的肿块。xanth(黄色) + -osis(病理状态) 即“进入黄色状态”，故选 xanthosis；xanthoma(黄色瘤) 是需进一步评估的实体肿块、与“无需进一步检查”矛盾，xanthine 是代谢物，xanthic 与 xanthous 为形容词，词性与 faint discoloration 的释义共同排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-monstra-demonstrate",
    "translation": "教练让她先示范这个拉伸动作，再让新队员尝试。",
    "explanation": "空位在 to 之后作动词原形，the stretch 作其宾语，before the new runners attempted it 说明这是先由他人做给新手看的动作；The coach 设定了教学场景。de-(彻底) + monstr(展示) + -ate 即“做给人看”，故选 demonstrate；remonstrate(抗议) 需要 with/against/over 引出抗议对象，不能以一个拉伸动作为宾语，词性同为动词仍被 the stretch 与 before...attempted 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-monstra-demonstration",
    "translation": "抗议者在部大楼外聚集，举行了一场和平示威。",
    "explanation": "空位在 a peaceful 之后作名词，gathered outside the ministry 说明这是一次人群聚集的事件，The protesters 限定参与者的身份与诉求，peaceful 是游行语境的常见修饰。de-(彻底) + monstr(展示) + -ation(结果) 即“把诉求摆到公开场合”，故选 demonstration；remonstrance(谏言) 是书面言辞、不是人群聚集的事件，monstrance(圣体光座) 是宗教器物，词性同为名词却被 gathered 与 outside the ministry 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-monstra-remonstrate",
    "translation": "城市上调过桥费后，渡轮公司致函，就新增成本提出抗议。",
    "explanation": "空位在 wrote to 之后作动词原形，over the added cost 是反对的由来，When the city raised the bridge tolls 给出抗议起因，The ferry company 是提出异议的一方。re-(对着) + monstr(把问题摆出来) + -ate 即“当面指出以示反对”，故选 remonstrate；demonstrate(演示、证明) 不与 over 搭配表达不满，也不以“新增成本”为反对理由，词性同为动词仍被 over the added cost 与 wrote to 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-monstra-remonstrance",
    "translation": "镇议会收到一份书面谏言，要求暂停采石场扩建。",
    "explanation": "空位是 a written 之后的中心名词，demanding that the quarry expansion be paused 说明它是一份提出正式要求的文书，The town council 是收文方，written 直接把对象锁定为文本。re-(对着) + monstr(指出) + -ance(言辞成品) 即“把反对写下来的那份谏言”，故选 remonstrance；demonstration(示威) 是人群聚集的事件、不能被 written 修饰，monstrance(圣体光座) 是器物、无法表达诉求，词性同为名词却被 written 与 demanding 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-monstra-monstrance",
    "translation": "礼拜中，辅祭把祝圣过的圣体放入圣体光座，供会众朝拜。",
    "explanation": "空位在 the 与 for the congregation 之间作名词，placed the consecrated host in ____ 说明它是一件可容纳祝圣圣体的容器；During the service 把场景设在天主教礼仪中，to adore 给出展示与朝拜的目的。monstr(展示) + -ance(器物) 即“专为展示而造的容器”，故选 monstrance；demonstration(示威、演示) 与 remonstrance(谏言) 都不是容器，无法让圣体被放入其中，词性同为名词却被 placed...in 与 consecrated host 排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-melan-melanin",
    "translation": "浅色皮肤在日晒下产生的黑色素如此之少，以至于它往往是先晒伤、后晒黑。",
    "explanation": "空位是 produces so little 之后的名词，in response to the sun 限定它是身体对日晒的产物，burns long before it tans 说明它与防晒、晒黑直接相关；Fair skin 指浅色皮肤人群，句式 so little...that 给出因果。melan(黑色) + -in(生化物质尾) 即“使人变黑的色素”，故选 melanin；melanoma(黑色素瘤) 是肿瘤、不是日晒下产生的保护性物质，melancholy(忧郁) 是情绪，melanism(黑化) 是现象，melanic 为形容词，词性与 in response to the sun 的产物义共同排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-melan-melanoma",
    "translation": "活检证实那颗边界不规则的痣是早期黑色素瘤，于是外科医生做了扩大切除。",
    "explanation": "空位在 an early-stage 之后作名词，The biopsy confirmed that... 给出病理诊断，the surgeon removed it with wide margins 描述针对恶性病变的手术方式；irregular mole 是皮肤镜下的可疑病灶，early-stage 限定分期。melan(黑色素) + -oma(恶性肿瘤) 即“源于黑色素细胞的恶性肿瘤”，故选 melanoma；melanin(黑色素) 是正常色素、不会被手术扩大切除，melancholy(忧郁) 是情绪，melanism(黑化) 是体色现象，melanic 为形容词，词性与 biopsy、wide margins 共同排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-melan-melancholy",
    "translation": "这首老歌带着一丝淡淡的忧郁，让他想起祖父去世的那个冬天。",
    "explanation": "空位是 carries a quiet 之后的中心名词，that reminds him of the winter... 说明它是一种被音乐唤起的心境；The old song 与 his grandfather died 设定了感伤场景，quiet 修饰情绪的浓度。melan(黑) + chole(胆汁) 即古希腊体液说中的“黑胆汁体质”，引申为忧郁，故选 melancholy；melanin(黑色素)、melanoma(黑色素瘤) 与 melanism(黑化) 都是可观察的生理对象、不能被一首歌“承载”，melanic 为形容词，词性与 reminds him of 共同排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-melan-melanism",
    "translation": "在被煤烟熏黑的崖壁上，黑化已成为这种蛾子种群中的常态。",
    "explanation": "空位作 had become the norm 的主语，in the moth population 限定它是一种种群层面的特征，On the soot-darkened cliffs 给出选择压力的环境；had become the norm 要求一个可成为“常态”的现象。melan(黑色素) + -ism(状态、现象) 即“种群体色整体转黑”，故选 melanism；melanin(黑色素) 是个体内的化学物质、不能被表述为“成为种群常态”，melanoma(黑色素瘤) 是疾病、不与 soot-darkened cliffs 构成适应关系，melancholy(忧郁) 是情绪，melanic 为形容词，词性与种群语境共同排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "questionId": "cloze-melan-melanic",
    "translation": "那只黑色甲虫的壳在浅色沙地上亮得像磨光的黑玉。",
    "explanation": "空位在 The 与 beetle 之间作前置形容词，shell shone like polished jet 说明该甲虫通体深黑发亮，against the pale sand 给出与浅色背景的对比。melan(黑色素) + -ic(与…有关的) 即“富含黑色素、呈深色的”，故选 melanic；melanin、melanoma、melancholy 与 melanism 均为名词，无法放在 The 与 beetle 之间作定语，词性直接隔离排除，不依赖语义自检。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "umbr",
    "senses": [
      {
        "sense": "一小片遮人的阴影",
        "gloss": "umbra + -ella(指小)：撑开后在头顶投下的一圈阴影",
        "hook": "雨中举过头顶、让雨落在圈外的那把伞",
        "words": [
          "umbrella"
        ]
      },
      {
        "sense": "几乎成影的过渡带",
        "gloss": "paene-(将近) + umbra：明暗交界的半影",
        "hook": "灯下手指边缘由深到浅的那圈灰",
        "words": [
          "penumbra"
        ]
      },
      {
        "sense": "先描一个影子轮廓",
        "gloss": "ad-(加以) + umbra + -ate：勾勒轮廓；预示未来",
        "hook": "画家用淡炭笔先涂影子定形的那一步",
        "words": [
          "adumbrate"
        ]
      },
      {
        "sense": "被阴影罩住的心境",
        "gloss": "umbra + -age(状态)：冒犯带来的不满、恼怒",
        "hook": "同事一句玩笑让你整天心里有片影子",
        "words": [
          "umbrage"
        ]
      },
      {
        "sense": "把阴影自上而下扣下来",
        "gloss": "ob-(覆盖) + umbra + -ate：遮蔽，使变暗",
        "hook": "雷雨云压过山口、山谷瞬间没了光",
        "words": [
          "obumbrate"
        ]
      }
    ],
    "memoryHook": "umbra「阴影·遮蔽」：阴影挡在头上是 umbrella，落在明暗交界是 penumbra，先描成轮廓是 adumbrate，罩进心里是 umbrage，自上而下扣下来是 obumbrate；五词都是同一片影子的不同去处。",
    "analogies": [
      "adumbrate 与 obumbrate 是同一 umbra 加不同方向的两个动作：ad-(加以) 让影子成为先描的轮廓，ob-(覆盖) 让影子成为后扣的暗罩；一个起稿，一个收暗。",
      "umbrella 与 umbrage 是 umbra 的两个落点：一个把阴影撑在头上挡雨，一个让阴影落进心里变成恼火；同一片影，一处在外，一处在内。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "rootId": "ops",
    "senses": [
      {
        "sense": "把内容合在一起看",
        "gloss": "syn-(一起) + ops + -is：一眼看全的概要",
        "hook": "扉页上让导师十秒读完三百页的那一页",
        "words": [
          "synopsis"
        ]
      },
      {
        "sense": "亲自察看遗体",
        "gloss": "autos-(亲自) + ops + -ia：判定死因的剖验",
        "hook": "法医把灯打亮后亲自看的那一遍",
        "words": [
          "autopsy"
        ]
      },
      {
        "sense": "察看活体组织",
        "gloss": "bios-(活体) + ops + -ia：取样后的镜下判读",
        "hook": "显微镜下那小点从活人身上取下的组织",
        "words": [
          "biopsy"
        ]
      },
      {
        "sense": "一只圆眼",
        "gloss": "cyclo-(圆) + ops：额心只长一只圆眼的巨人",
        "hook": "神话里把一只圆眼长在额头正中的巨人",
        "words": [
          "cyclops"
        ]
      },
      {
        "sense": "与视觉有关",
        "gloss": "opt(视觉) + -ical：属于眼睛与光学的性质",
        "hook": "验光师让你辨认的视力表最下一行",
        "words": [
          "optical"
        ]
      }
    ],
    "memoryHook": "ὄψ「眼睛·目光」：把内容合在一起看是 synopsis，亲自看遗体是 autopsy，看活体组织是 biopsy，只有一只圆眼是 cyclops，与视觉有关是 optical；词面虽有 -op-/-ops-/-opt- 三种写法，都回到同一个“看”。",
    "analogies": [
      "autopsy 与 biopsy 是 -opsy 的两个前提：autos(亲自、面对遗体) 与 bios(活体、取样) 决定了同一次“看”发生在死者还是活人身上；一个验尸，一个活检。",
      "synopsis 与 optical 是 ops 的两种用法：synopsis 把“看”压缩成一次概览，optical 把“看”扩成一个学科属性；一个收短，一个铺开。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "rootId": "xanth",
    "senses": [
      {
        "sense": "因黄得名的生化物质",
        "gloss": "xanth + -ine(生化物质尾)：黄嘌呤",
        "hook": "检测试纸上显出的那抹黄色反应",
        "words": [
          "xanthine"
        ]
      },
      {
        "sense": "化合物与色素呈黄",
        "gloss": "xanth + -ic(与…有关的)：试剂、色素的黄色",
        "hook": "试剂滴入后锥形瓶里泛起的淡黄",
        "words": [
          "xanthic"
        ]
      },
      {
        "sense": "天然的金黄体色",
        "gloss": "xanth + -ous(具有…性质的)：毛发、肤色的金黄",
        "hook": "夏末光线里画中人的一头金发",
        "words": [
          "xanthous"
        ]
      },
      {
        "sense": "黄色的瘤样肿块",
        "gloss": "xanth + -oma(肿块)：脂质沉积的黄色瘤",
        "hook": "眼睑上一圈淡黄的小隆起",
        "words": [
          "xanthoma"
        ]
      },
      {
        "sense": "进入黄色的状态",
        "gloss": "xanth + -osis(过程、状态)：组织黄变",
        "hook": "晶状体随年龄慢慢泛黄的过程",
        "words": [
          "xanthosis"
        ]
      }
    ],
    "memoryHook": "ξανθός「金黄·黄色」：xanth 是黄——因黄得名的生化物质是 xanthine，化合物呈黄是 xanthic，天然金发是 xanthous，黄色的肿块是 xanthoma，进入黄色状态是 xanthosis；本根五词几乎全是科技与医学用语，例句只陈述通行事实。",
    "analogies": [
      "xanthoma 与 xanthosis 是 xanth 加 -oma 与 -osis 的差别：一个是“黄的肿块”，一个是“变黄的过程”；一个可触摸，一个只是状态。",
      "xanthic 与 xanthous 是同一 xanth 的两个搭配域：xanthic 挂在试剂、色素、化合物上，xanthous 挂在毛发、肤色上；一个讲化学呈色，一个讲天然体色。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "rootId": "monstra",
    "senses": [
      {
        "sense": "当众做给人看",
        "gloss": "de-(彻底) + monstr + -ate：演示，示范；证明",
        "hook": "老师把烧杯架好、当众一步步做的那一遍",
        "words": [
          "demonstrate"
        ]
      },
      {
        "sense": "展示的行为与结果",
        "gloss": "de-(彻底) + monstr + -ation：示范，游行示威",
        "hook": "科技展台上一天表演几十次的那台机器",
        "words": [
          "demonstration"
        ]
      },
      {
        "sense": "把过错摆到明处",
        "gloss": "re-(对着) + monstr + -ate：正式抗议，规劝",
        "hook": "经理把报表拍在桌上逐条指给人看",
        "words": [
          "remonstrate"
        ]
      },
      {
        "sense": "反对的言辞成品",
        "gloss": "re-(对着) + monstr + -ance：书面谏言",
        "hook": "大臣双手呈上的那份写满批注的奏章",
        "words": [
          "remonstrance"
        ]
      },
      {
        "sense": "为展示而造的器物",
        "gloss": "monstr + -ance(器具)：圣体光座",
        "hook": "阳光穿过、正中圣体发亮的那只镀金容器",
        "words": [
          "monstrance"
        ]
      }
    ],
    "memoryHook": "monstro「展示·警示」：monstr 是摆出来给人看——彻底展示是 demonstrate，展示的结果是 demonstration，把过错摆出来是 remonstrate，摆出来的那份谏言是 remonstrance，专为展示而造的器物是 monstrance；动作、成品、器物一脉相承。",
    "analogies": [
      "demonstrate 与 remonstrate 是 monstro 的两个方向：de-(彻底) 把成果摆出来给人看，re-(对着) 把过错摆出来指给人看；一个演示功劳，一个抗议问题。",
      "demonstration 与 remonstrance 是“动作—成品”构词对：-ation 落在公开表达的行为与事件上，-ance 落在成文的反对言辞上；同是 monstr 的名词化，一个可走上街头，一个只留在纸上。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  },
  {
    "rootId": "melan",
    "senses": [
      {
        "sense": "黑色的色素",
        "gloss": "melan + -in(生化物质尾)：决定皮肤毛发颜色的黑色素",
        "hook": "挡在紫外线与皮肤细胞 DNA 之间的那层深色屏障",
        "words": [
          "melanin"
        ]
      },
      {
        "sense": "黑色素源的恶性肿瘤",
        "gloss": "melan + -oma(肿瘤)：黑色素细胞失控后的恶性病变",
        "hook": "皮肤科医生盯着边界不规则、持续变化的那颗痣",
        "words": [
          "melanoma"
        ]
      },
      {
        "sense": "黑胆汁引起的消沉",
        "gloss": "melan(黑) + chole(胆汁)：古希腊体液说的忧郁",
        "hook": "渡轮停航的秋天小镇上浮起的那层淡淡愁绪",
        "words": [
          "melancholy"
        ]
      },
      {
        "sense": "体色整体转黑的现象",
        "gloss": "melan + -ism(状态、现象)：生物体的黑化",
        "hook": "煤烟熏黑的树上占了上风的深色桦尺蛾",
        "words": [
          "melanism"
        ]
      },
      {
        "sense": "富含黑色素的深色",
        "gloss": "melan + -ic(与…有关的)：毛羽与体色的深黑",
        "hook": "浅色沙地上亮得像黑玉的那只甲虫",
        "words": [
          "melanic"
        ]
      }
    ],
    "memoryHook": "μέλας「黑色·幽暗」：melan 是黑——黑色素是 melanin，黑色素瘤是 melanoma，黑胆汁引出的忧郁是 melancholy，体色转黑是 melanism，呈深色的是 melanic；melancholy 是本根唯一的日常词，其余四词都停在生物学与医学里。",
    "analogies": [
      "melanin 与 melanoma 是 melan 的一体两面：-in 是保护皮肤的正常色素，-oma 是黑色素细胞失控后的恶性肿瘤；一个防晒，一个要命。",
      "melancholy 与 melanism 是 melan 的两个“黑”：黑胆汁落在人的情绪上成了忧郁，黑色素落在种群的体色上成了黑化；一个向内，一个向外。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-21.draft.ts（group-21）"
      ]
    }
  }
];
