/**
 * 组批次 group-39（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "tropical",
    "surface": "tropical",
    "ipa": {
      "uk": "/ˈtɹɒp.ɪ.kəl/",
      "us": "/ˈtɹɑ.pɪ.kəl/"
    },
    "pos": "adj",
    "rootIds": [
      "trep"
    ],
    "cefr": "B1",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "热带的，产于热带的；炎热湿热的",
    "decomposition": [
      {
        "form": "tropic",
        "lemma": "τρέπω / τρέψις / τροπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "转向·扭转",
        "stemVariant": "present"
      },
      {
        "form": "al",
        "lemma": "-ālis（形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于转向之域的"
      }
    ],
    "morphemeGloss": "tropic-(τροπικός「of or pertaining to a turn or change」< τροπή「turn; solstice」< τρέπω「to turn」，太阳到此「折返」转向) + -al(-ālis 形容词尾)：属于回归线以内、太阳折返所圈之地的 → 热带的；该地气候终年炎热 → 炎热潮湿的",
    "mnemonic": "你在赤道机场下机，出廊桥热浪像掀开的蒸笼盖——太阳在这里折(转)trop 回头、不再往南走，脚下的土地就是 tropical",
    "examples": [
      {
        "en": "The port city receives heavy tropical rain almost every afternoon in summer.",
        "zh": "这座港口城市夏季几乎每天下午都会降下滂沱的热带暴雨。"
      }
    ],
    "collocations": [
      "a tropical island",
      "tropical rainforest",
      "tropical climate"
    ],
    "synonyms": [
      "equatorial",
      "sultry",
      "humid"
    ],
    "antonyms": [
      "arctic",
      "polar",
      "temperate"
    ],
    "cognates": [
      "tropic",
      "trope",
      "tropism",
      "protreptic"
    ],
    "irregularities": [
      "root-teaching-required：tropical 是 τρέπω「转向·扭转」根 B1 形容词入口，台账 origin=claude-fallback——tropic-(τροπικός < τροπή「turn; solstice」< τρέπω「to turn」，太阳到此折返转向) + -al(-ālis 形容词尾) 把“热带的”还原成“属于太阳折返所圈之地的”，学生由此抓住 trop- = 转向，再进 tropic(回归线·转折) / trope(语义转向→修辞格) / tropism(向性→转向生长) / protreptic(劝人转向→劝勉的) 就有共同抓手；FALLBACK_ROOTS 已登记理由（机械池 5 词全为 τρέπω 罕用派生、4 缺口依 originForm 补，读音 + 词源审计 PASS）。",
      "词源引文：tropical < tropic + -al 形容词尾（cache 引文 {{ety|en|:af|tropic|-al}}），tropic 的 cache 引文明写 from la tropicus「of or pertaining to the solstice」< grc τροπικός < grc τροπή「turn; solstice; trope」，词源链整段可回指 τρέπω。",
      "术语边界：tropical 既指地理带（tropical island / tropical rainforest 位于回归线之间），也指气候感受（a tropical shower 热带暴雨、tropical heat 酷热）；与 tropic 的分工是“形容词 vs 名词”——tropical 只作定语或表语修饰名词，本台账 pos=adj。",
      "词频注记：frequencyRank 3000 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tropical'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|tropic|-al<id:adjectival suffix>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/tropical",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tropic",
    "surface": "tropic",
    "ipa": {
      "uk": "/ˈtɹɒpɪk/",
      "us": "/ˈtɹɒpɪk/"
    },
    "pos": "n",
    "rootIds": [
      "trep"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "回归线；（修辞、诗学）转义，比喻",
    "decomposition": [
      {
        "form": "trop",
        "lemma": "τρέπω / τρέψις / τροπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "转向·扭转",
        "stemVariant": "present"
      },
      {
        "form": "ic",
        "lemma": "-icus（拉丁 -icus 名词尾，tropicus）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "转向点之名"
      }
    ],
    "morphemeGloss": "trop-(τροπή「turn; solstice」< τρέπω「to turn」：太阳运行到此「折返转向」) + -ic(-icus 名词尾，拉丁 tropicus)：太阳转向折回的纬度线 → 回归线；语义转向的用法 → 转义、比喻",
    "mnemonic": "地理老师用激光笔在地球仪上画出两条虚线，说“太阳走到这条线就掉头”——那条让太阳 trop(转) 弯折返的线，就是 tropic",
    "examples": [
      {
        "en": "The ship crossed the Tropic of Capricorn on the third day of the voyage.",
        "zh": "航程第三天，这艘船越过了南回归线。"
      }
    ],
    "collocations": [
      "the Tropic of Cancer",
      "the Tropic of Capricorn",
      "poetry tropics"
    ],
    "synonyms": [
      "circle of latitude",
      "solstitial line"
    ],
    "antonyms": [
      "equator"
    ],
    "cognates": [
      "tropical",
      "trope",
      "tropism",
      "protreptic"
    ],
    "irregularities": [
      "词源引文：tropic 的 cache 引文明写 {{root|en|ine-pro|*trep-}}，from la tropicus「of or pertaining to the solstice, as a noun, one of the tropics」< grc τροπικός「of or pertaining to a turn or change」< grc τροπή「turn; solstice; trope」——回归线 = 太阳折返转向之线，与 trop-「转向」直接对齐。",
      "术语边界：tropic 作名词两义——地理义“回归线”（the Tropic of Cancer / the Tropic of Capricorn，单数可指任一条）与修辞义“转义、比喻”（与 trope 相关）；与 tropical 形近易混：tropic 是名词（本台账 pos=n），tropical 是形容词，前者可独立作宾语、后者只修饰名词。needs-review：台账 pos=n 取名词义，若证据层判定本组应考修辞义“转义”而非地理义，需在 gloss 层收窄。",
      "词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tropic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*trep-}}\nFrom {{der|en|la-lat|tropicus|t=of or pertaining to the solstice, as a noun, one of the tropics}}, from {{der|en|grc|τροπικός|t=of or pertaining to a turn or change; or the solstice; or a trope or figure; tropic; tropical; etc.}}, from {{m|grc|τροπή|t=turn; solstice; trope}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/tropic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "trope",
    "surface": "trope",
    "ipa": {
      "uk": "/tɹəʊp/",
      "us": "/tɹoʊp/"
    },
    "pos": "n",
    "rootIds": [
      "trep"
    ],
    "cefr": "C2",
    "frequencyRank": 18000,
    "difficulty": 3,
    "gloss": "（修辞）转义，比喻；（叙事）套路，惯用手法",
    "decomposition": [
      {
        "form": "trop",
        "lemma": "τρέπω / τρέψις / τροπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "转向·扭转",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-us（拉丁 tropus 名词尾，进入英语去 -us）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "转向而成的说法"
      }
    ],
    "morphemeGloss": "trop-(τρόπος「a turn; a manner, style, way; a trope or figure of speech」< τρέπω「to turn」：词义转向离开本义) + -e(拉丁 tropus 的名词词尾)：把词义 turn 一下、不直说的说法 → 转义、比喻；叙事里 turn 到惯用轨道的套路 → 套路，惯用手法",
    "mnemonic": "侦探小说结尾又是“最不可能的朋友才是凶手”——读者已经看腻了这个 turn(转) 了八百遍的叙事手段，它就是一个 trope",
    "examples": [
      {
        "en": "The detective story leans on the tired trope of the trusted friend turning out to be the killer.",
        "zh": "这部侦探小说依赖那个老掉牙的套路：最被信任的朋友才是真凶。"
      }
    ],
    "collocations": [
      "a narrative trope",
      "a tired trope",
      "a common literary trope"
    ],
    "synonyms": [
      "figure of speech",
      "motif",
      "cliché",
      "convention"
    ],
    "cognates": [
      "tropical",
      "tropic",
      "tropism",
      "protreptic"
    ],
    "irregularities": [
      "词源引文：trope 的 cache 引文明写 {{root|en|ine-pro|*trep-}}，from la tropus < grc τρόπος「a manner, style, turn, way; a trope or figure of speech」，并 related to grc τροπή「solstice; trope; turn」与 grc τρέπειν「to turn」，compare turn of phrase——词义“转向”即修辞转义，与 trop- 直接对齐。",
      "术语边界：trope 是 C2 专业词，修辞学指“词义转向本义之外”的转义/比喻，当代文学批评泛指叙事套路（a tired trope / the villain trope）；与 metaphor 的区别：metaphor 是“以 A 喻 B”的具体比喻动作，trope 是“反复出现、已成惯例”的转义类型；语域为学术与文学评论，日常口语少用。",
      "词干注记：trope 词尾的 -e 不是独立语义词素，是拉丁 tropus 进入英语后脱落 -us 的遗留；本卡把 -e 标作名词词尾，是结构标注。",
      "词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*trep-}}\nFrom {{der|en|la|tropus}}, from {{der|en|grc|τρόπος||a [[manner]], [[style#Noun|style]], [[turn#Noun|turn]], [[way]]; a trope or [[figure of speech]]; a [[mode]] in [[music]]; a mode or [[mood]] in [[logic]]}}, related to {{m|grc|τροπή||[[solstice]]; trope; turn}} and {{m|grc|τρέπειν||to [[turn#Verb|turn]]}}; compare {{m|en|turn of phrase}}. The verb is derived from the noun.",
      "sourceUrl": "https://en.wiktionary.org/wiki/trope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tropism",
    "surface": "tropism",
    "ipa": {
      "uk": "/ˈtɹəʊpɪz(ə)m/",
      "us": "/ˈtɹoʊˌpɪzəm/"
    },
    "pos": "n",
    "rootIds": [
      "trep"
    ],
    "cefr": "C2",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "（生物）向性，趋向性",
    "decomposition": [
      {
        "form": "trop",
        "lemma": "τρέπω / τρέψις / τροπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "转向·扭转",
        "stemVariant": "present"
      },
      {
        "form": "ism",
        "lemma": "-ismus（-ism 行为、过程、结果名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "转向生长的过程"
      }
    ],
    "morphemeGloss": "trop-(τρόπος「a turn; a way」< τρέπω「to turn」，-tropism 意为 growth towards; movement, turning) + -ism(-ismus 表行为、过程、结果)：生物体向某刺激 turn 转向、调整生长方向的过程 → 向性，趋向性",
    "mnemonic": "窗台上的豆苗全都歪向玻璃那侧——植物感光后 turn(转) 身追光的本能反应，植物学名词就叫 tropism",
    "examples": [
      {
        "en": "The seedlings curved toward the window, a clear example of phototropism in action.",
        "zh": "幼苗弯向窗户一侧，是向光性在起作用的明证。"
      }
    ],
    "collocations": [
      "phototropism",
      "geotropism",
      "positive tropism"
    ],
    "synonyms": [
      "tropistic response",
      "directional growth"
    ],
    "cognates": [
      "tropical",
      "tropic",
      "trope",
      "protreptic"
    ],
    "irregularities": [
      "词源引文：tropism 的 cache 引文明写 {{root|en|ine-pro|*trep-}}，from -tropism「growth towards; movement, turning」，from la tropus + -ism「suffix forming nouns of action, process, or result」，tropus derived from grc τρόπος「a turn; a manner, style, way」——“转向生长”的过程即向性，与 trop- 直接对齐。",
      "术语边界：tropism 是 C2 生物学专业词，指生物体（尤指植物）对光、重力、化学刺激等作出的定向生长反应，复合词 phototropism（向光性）/ geotropism（向地性）/ chemotropism（向化性）为高频搭配；与 trope 都含 trop-，tropism 是“身体转向生长”，trope 是“语义转向说法”，一个生物学一个修辞学，教学分家。",
      "词频注记：frequencyRank 30000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tropism'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*trep-}}\nFrom {{m|en|-tropism|pos={{glossary|suffix}} meaning ‘growth towards; movement, turning’}}<ref name=\"OED\">{{R:OED Online|pos=n|id=8779523178|date=July 2023}}</ref><ref>{{R:Dictionary.com|pos=n|source=Random House}}</ref> (possibly based on {{m|en|geotropism}} and {{m|en|heliotropism}}),<ref>{{R:Online Etymology Dictionary}}</ref> from {{der|en|la|tropus}} + {{m+|en|-ism|w=1|pos=suffix forming {{glossary|noun}}s of action, process, or result}}. {{m|la||Tropus}} is derived from {{der|en|grc|τρόπος|t=a turn; a manner, style, way; figure of speech, trope; etc.}},<ref>{{R:OED Online|entry=-tropism|pos=comb. form|id=1663719475|date=July 2023}}</ref><ref>{{R:Collins English Dictionary|entry=-tropism|pos=comb. form}}</ref> from {{m|grc|τρέπω|t=to turn; to divert; to rotate or change orientation}} (from {{der|en|ine-pro|*trep-|t=to turn}}) + {{m|grc|-ος|pos=suffix forming nouns of result or {{glossary|abstract noun}}s of action}}.\n\n{{senseno|en|biology|uc=1}} (“turning of an organism or part of an organism towards or away from a stimulus”) is modelled after {{cog|de|Tropismus}}.<ref name=\"OED\"/>",
      "sourceUrl": "https://en.wiktionary.org/wiki/tropism",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "protreptic",
    "surface": "protreptic",
    "ipa": {
      "uk": "/pɹəʊˈtɹɛptɪk/",
      "us": "/pɹoʊˈtɹɛptɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "trep"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "劝勉的，劝诱的；序论性的",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "πρό（向前、为了）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "把人往前推"
      },
      {
        "form": "trept",
        "lemma": "τρέπω / τρέψις / τροπικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "转向·扭转",
        "stemVariant": "present"
      },
      {
        "form": "ic",
        "lemma": "-icus（拉丁 -icus 形容词尾，προτρεπτικός）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "起劝转作用的"
      }
    ],
    "morphemeGloss": "pro-(πρό「before, forward」向前) + trept-(προτρέπω「to urge on」，πρό + τρέπω「to turn」：把人向前 turn、转向正确道路) + -ic(-icus 形容词尾)：旨在把人劝得 turn 过来、转向应行之事的 → 劝勉的，劝诱的；置于作品之首作劝导的 → 序论性的",
    "mnemonic": "毕业典礼上校长不报数据、只讲“去支教一年”，把全场的念头从找工作 turn 向远方——这篇讲话是 protreptic 的",
    "examples": [
      {
        "en": "Her protreptic speech convinced several graduates to volunteer in rural schools.",
        "zh": "她那番劝勉的演说，说服了几位毕业生去乡村学校支教。"
      }
    ],
    "collocations": [
      "a protreptic address",
      "protreptic discourse",
      "protreptic philosophy"
    ],
    "synonyms": [
      "hortatory",
      "exhortative",
      "persuasive"
    ],
    "cognates": [
      "tropical",
      "tropic",
      "trope",
      "tropism"
    ],
    "irregularities": [
      "词源引文：protreptic 的 cache 引文明写 Borrowed from grc προτρεπτικός「hortatory」，from grc προτρέπω「to urge on」——προτρέπω = πρό「forward」 + τρέπω「to turn」，把人向前劝转即“劝勉的”，与 τρέπω 直接对齐。",
      "术语边界：protreptic 是 C2 哲学与修辞专业词，指旨在把听者劝得转向某种生活方式或信念的劝勉性言说（亚里士多德有 protrepticus 一体裁，可译“劝勉篇”）；与 hortatory 同义但更学术，语域为哲学史与古典学文献，日常英语几乎不用；台账 pos=adj，本卡取形容词主干。",
      "词频注记：frequencyRank 50000 为起草期词频常识估计，无权威源（罕用学术词，无词频表覆盖）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'protreptic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|grc|προτρεπτικός||hortatory}}, from {{m|grc|προτρέπω||to [[urge on]]}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/protreptic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "minor",
    "surface": "minor",
    "ipa": {
      "uk": "/ˈmaɪnə/",
      "us": "/ˈmaɪ.nəɹ/"
    },
    "pos": "adj",
    "rootIds": [
      "min"
    ],
    "cefr": "B1",
    "frequencyRank": 1400,
    "difficulty": 1,
    "gloss": "较小的，次要的；未成年的",
    "decomposition": [
      {
        "form": "minor",
        "lemma": "minor / minus",
        "type": "root",
        "lang": "latin",
        "coreImage": "减少·缩小",
        "stemVariant": "present"
      },
      {
        "form": "or",
        "lemma": "-ior（拉丁比较级形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "更小一等的"
      }
    ],
    "morphemeGloss": "minor-(拉丁 minor「lesser, young」比较级 < parvus「small」的比较体系，PIE *mey-「small」) + -or(-ior 比较级词尾)：更小的一等 → 较小的；分量不重的 → 次要的；法律上“更小的年龄” → 未成年的",
    "mnemonic": "超市里两盒草莓，你拿起小的那盒说“这个就行”——比标准装 minor(更小) 一号的，就是 minor",
    "examples": [
      {
        "en": "The broken window was a minor problem compared with the flooded basement.",
        "zh": "与被淹的地下室相比，窗户碎了只是个小问题。"
      }
    ],
    "collocations": [
      "a minor injury",
      "a minor role",
      "a minor offence"
    ],
    "synonyms": [
      "lesser",
      "slight",
      "small",
      "insignificant"
    ],
    "antonyms": [
      "major",
      "significant",
      "considerable"
    ],
    "cognates": [
      "minority",
      "administer",
      "administration",
      "minuscule"
    ],
    "irregularities": [
      "root-teaching-required：minor 是 minor/minus「减少·缩小」根 B1 形容词入口——minor-(拉丁比较级 minor「lesser」< PIE *mey-「small」) + -or(-ior 比较级词尾) 把“较小的、次要的”还原成“更小一等的”，学生由此抓住 min- = 减少缩小，再进 minority(少数·未成年) / administer(让较小者去操办→管理) / administration(管理的总称) / minuscule(更小的小写字母) 就有共同抓手。",
      "词源引文：minor 的 cache 引文明写 {{root|en|ine-pro|*mey- (small)}}，From enm minor < la minor「lesser; young」，{{doublet|en|minus}}，Cognate with minister、minify、Minorca——“更小一等”与“减少缩小”直接对齐，且 minister 同源证据在 cache 本条。",
      "同形红线：本词 lemma 回指 minor/minus「减少·缩小」，与 min-jut 的 mineo「突出·耸立」异源——imminent/prominent 的 -min- 不回指 minor，本卡 lemma 一字不串。",
      "多义注记：minor 还可作名词“未成年人”（a minor）与音乐“小调”；本台账 pos=adj，取“较小的、次要的、未成年的”形容词主干。",
      "词频注记：frequencyRank 1400 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'minor'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*mey- (small)}}\nFrom {{inh|en|enm|minor}}, {{m|enm|menor}}, {{m|en|menour}}, etc., from {{der|en|la|minor||[[lesser]]; [[young]]; [[young]] [[person]]}} both directly and via {{der|en|nrf|-}} and {{der|en|frm|menor}}, {{m|frm|menour}}, etc. {{doublet|en|minus}} but not {{m|en|mini-}}. Cognate with {{m|en|minister}}, {{m|en|minify}}, {{m|en|Minorca}}, {{m|en|Menshevik}}{{,}} and possibly {{m|en|minnow}}. Compare {{cog|la|minimum}} and {{m|la|minuō}}, {{cog|goh|minniro}}, {{cog|kw|minow}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/minor",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "minority",
    "surface": "minority",
    "ipa": {
      "uk": "/maɪˈnɒɹ.ɪ.ti/",
      "us": "/maɪˈnoɹ.ɪ.ti/"
    },
    "pos": "n",
    "rootIds": [
      "min"
    ],
    "cefr": "B1",
    "frequencyRank": 2900,
    "difficulty": 1,
    "gloss": "少数，少数群体；未成年（期）",
    "decomposition": [
      {
        "form": "minor",
        "lemma": "minor / minus",
        "type": "root",
        "lang": "latin",
        "coreImage": "减少·缩小",
        "stemVariant": "present"
      },
      {
        "form": "ity",
        "lemma": "-itās（-ity 抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "较小一方的状态"
      }
    ],
    "morphemeGloss": "minor-(minor「lesser; young」词干，拉丁 minōritās) + -ity(-itās 抽象名词尾)：人数上缩小的那一方、较少的一方 → 少数，少数群体；年龄上较小的一方 → 未成年（期）",
    "mnemonic": "班里四十个同学，只有三人选了天文社——那 minority(少数一方) 在社团招新表上被单独圈了出来",
    "examples": [
      {
        "en": "The law protects the rights of every minority group in the region.",
        "zh": "这部法律保护该地区每个少数群体的权利。"
      }
    ],
    "collocations": [
      "an ethnic minority",
      "a minority language",
      "in the minority"
    ],
    "synonyms": [
      "the few",
      "a disadvantaged group"
    ],
    "antonyms": [
      "the majority",
      "the mainstream"
    ],
    "cognates": [
      "minor",
      "administer",
      "administration",
      "minuscule"
    ],
    "irregularities": [
      "root-teaching-required：minority 是 minor/minus「减少·缩小」根 B1 名词入口——minor-(minor「lesser」词干，拉丁 minōritās) + -ity(-itās 抽象名词尾) 把“少数、少数群体”还原成“人数缩小的那一方”，学生由此抓住 min- = 减少缩小，再进 minor(较小的) / administer / administration / minuscule 就有共同抓手。",
      "词源引文：minority 的 cache 引文明写 From la minōritās，from la minor，Morphologically suffix minor + ity——minōritās 的“较少一方”与 minor「lesser」直接对齐，词素划分与本卡拆解一致。",
      "术语边界：minority 有两层——群体义“少数群体”（an ethnic minority / a minority language）与数量义“少数”（in the minority、a two-thirds minority 不常用，多说 a small minority）；还可指法律“未成年”，与 minor 的形容词义呼应。与 majority 构成反义，min- + -ority 与 ma-jority 的对比是本根教学的天然反义钩。",
      "词频注记：frequencyRank 2900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'minority'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom Late {{inh|en|enm|minoritie}}, from {{der|en|frm|minorité}}, and its source {{der|en|la-lat|minōritās}}, from {{der|en|la|minor}}. Morphologically {{suffix|en|minor|ity}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/minority",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "administer",
    "surface": "administer",
    "ipa": {
      "uk": "/ədˈmɪn.ɪ.stə/",
      "us": "/ədˈmɪn.ɪ.stɚ/"
    },
    "pos": "v",
    "rootIds": [
      "min"
    ],
    "cefr": "B2",
    "frequencyRank": 3100,
    "difficulty": 2,
    "gloss": "管理，支配；执行，施行；给予（药物、治疗）",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-（朝向、对）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把事交到…手上"
      },
      {
        "form": "ministr",
        "lemma": "minor / minus",
        "type": "root",
        "lang": "latin",
        "coreImage": "减少·缩小",
        "stemVariant": "present"
      },
      {
        "form": "er",
        "lemma": "-āre（第一变位动词尾，administrāre）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "操办照料的动作"
      }
    ],
    "morphemeGloss": "ad-(朝向、对，administrāre = ad + ministrāre) + ministr-(minister「servant」的词干；minister 字面为“较小者”——master 之下的人，minister < minor 的同源缩小) + -er(-āre 动词尾)：让那个“较小者、仆从”去 attend、serve、把事办了 → 管理、支配；照单执行 → 执行，施行；给病人用上 → 给予（药物、治疗）",
    "mnemonic": "护士核对腕带后把药推进输液管——她替医生把药 administer(操办着用上) 到病人身上，正是“较小者去 serve”的古老动作",
    "examples": [
      {
        "en": "A trained nurse may administer the injection after checking the dosage twice.",
        "zh": "核对过两遍剂量后，训练有素的护士可以施打这一针。"
      }
    ],
    "collocations": [
      "administer justice",
      "administer a test",
      "administer an injection"
    ],
    "synonyms": [
      "manage",
      "supervise",
      "govern",
      "carry out"
    ],
    "cognates": [
      "minor",
      "minority",
      "administration",
      "minuscule"
    ],
    "irregularities": [
      "root-teaching-required：administer 是 minor/minus「减少·缩小」根 B2 动词入口——ad-(朝向) + ministr-(minister「servant」词干；minister 字面“较小者”，master 之下的人) + -er(-āre 动词尾) 把“管理、施行”还原成“让那个较小者、仆从去操办照料”，学生由此看到 min- 家族最反直觉的一支：minister/administer 的“管理”竟来自“小”，再进 minor / minority / minuscule 就有共同抓手；教学链 minor（小的）→ minister（较小者·仆从）→ administrāre（管理）的词源铁证在 cache 两处（见下）。",
      "词源引文：administer 的 cache 引文明写 From enm administren < fro aminister < la administrare「to manage, execute」，from la ad「to」 + la ministrare「to attend, serve」，from la minister「servant」；see minister——minister「servant」与 minor「lesser」的同源关系另有 cache 铁证：minor 条 cache 明写 “Cognate with minister”——两条引文合起来即任务书要求的 administer 教学链，全部出自 cache 原文。",
      "同形红线：administer 的 lemma 回指 minor/minus「减少·缩小」（ministr- 是 minor 的同源仆从义派生），与 min-jut 的 mineo 异源——imminent/prominent 的 -min- 不是这里“较小者”的 ministr，两族不串 lemma、不互列 cognates。",
      "术语边界：administer 三义（管理事务、执行法律或测试、给予药物治疗）共用“替人把事办了”的钩子；与 administration（名词，行政机关、管理）同根但词性不同，administration 的名词义比动词更高频。needs-review：三义在教学上跨度较大（管理 vs 打针），若证据层判定本组只考“管理”义，需在 gloss 层收窄。",
      "词频注记：frequencyRank 3100 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'administer'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|administren}}, from {{der|en|fro|aminister}}, from {{der|en|la|administrare||to manage, execute}}, from {{m|la|ad||to}} + {{m|la|ministrare||to attend, serve}}, from {{m|la|minister||servant}}; see {{m|en|minister}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/administer",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "administration",
    "surface": "administration",
    "ipa": {
      "uk": "/ədˌmɪn.ɪˈstɹeɪ.ʃən/",
      "us": "/ədˌmɪn.əˈstɹeɪ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "min"
    ],
    "cefr": "B2",
    "frequencyRank": 900,
    "difficulty": 1,
    "gloss": "管理，行政；政府，行政部门",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-（朝向、对，administrātiō 的词首）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把事交到…手上"
      },
      {
        "form": "ministr",
        "lemma": "minor / minus",
        "type": "root",
        "lang": "latin",
        "coreImage": "减少·缩小",
        "stemVariant": "present"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（-ation 动作与机构名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "操办照料的总称"
      }
    ],
    "morphemeGloss": "ad-(朝向、对) + ministr-(minister「servant」词干，字面“较小者、仆从”) + -ation(-ātiō 动作与结果抽象名词，administrāre 的名词化)：让较小者去操办照料这件事 → 管理，行政；操办照料的那套班子 → 政府，行政部门",
    "mnemonic": "大学官网上“Contact Administration”那一栏永远转接三次电话——那间让“较小者”替全校操办事务的办公室，就是 administration",
    "examples": [
      {
        "en": "The university administration approved the new scholarship after a long meeting.",
        "zh": "大学行政部门开了很久的会之后，批准了这项新的奖学金。"
      }
    ],
    "collocations": [
      "public administration",
      "the school administration",
      "during the Bush administration"
    ],
    "synonyms": [
      "management",
      "the authorities",
      "the government",
      "governance"
    ],
    "cognates": [
      "minor",
      "minority",
      "administer",
      "minuscule"
    ],
    "irregularities": [
      "root-teaching-required：administration 是 minor/minus「减少·缩小」根 B2 名词入口——ad-(朝向) + ministr-(minister「servant」词干) + -ation(-ātiō 抽象名词尾) 把“行政、行政部门”还原成“让较小者、仆从去操办照料的总称与那套班子”，学生由此看到 min- 不只拼出 minor/minority，还藏在 administration 的 -ministr- 里，再进 administer / minuscule 就有共同抓手。",
      "词源引文：administration 的 cache 引文明写 From enm administracioun < fro administration < la administrātiō，from la administrare；see administer，Equivalent to administrate + ion——与本卡「administrāre + -ātiō」的拆解一致。",
      "术语边界：administration 有三层——行为义“管理、行政”（a degree in public administration）、机构义“行政部门、政府”（the school administration、during the Bush administration）、医疗义“给药”（the administration of a vaccine，与动词 administer 的打针义对应）；与 minister（名词，大臣）同出 ministr-，大臣即“替君主操办的较小者”。",
      "拼写注记：administration 拼作 -ministr-（admin + istr），不是 -minister；minister 才是“大臣、牧师”的名词，administration 是它的 -ātiō 派生名词，勿互串。",
      "词频注记：frequencyRank 900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'administration'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:administracioun<ety:der<fro:administration<ety:der<la:administrātiō>>>>}}\nFrom {{inh|en|enm|administracioun}}, from {{der|en|fro|administration}}, from {{der|en|la|administratio}}, from {{m|la|administrare}}; see [[administer]]; compare {{cog|fr|administration}}. Equivalent to {{suf|en|administrate|ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/administration",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "minuscule",
    "surface": "minuscule",
    "ipa": {
      "uk": "/ˈmɪnɪˌskjuːl/",
      "us": "/ˈmɪnəˌskjul/"
    },
    "pos": "adj",
    "rootIds": [
      "min"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "极小的，微小的；小写的",
    "decomposition": [
      {
        "form": "minuscul",
        "lemma": "minor / minus",
        "type": "root",
        "lang": "latin",
        "coreImage": "减少·缩小",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-us（拉丁 minusculus「rather small」的词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "缩小再缩小的"
      }
    ],
    "morphemeGloss": "minuscul-(拉丁 minusculus「rather less, rather small」< minus「less, smaller」 + -culus 小化后缀) + -e(拉丁词尾)：在“少”的基础上再小化一次 → 极小的，微小的；抄经僧写小写字母时的“小号字” → 小写的",
    "mnemonic": "海关单据上那行免责条款印得比蚂蚁还小，得拿放大镜才看得清——minus(少) 再 minus 一次、小到 minuscule 的字号",
    "examples": [
      {
        "en": "The difference between the two bids was minuscule, so the committee chose by lot.",
        "zh": "两份标书的差额微乎其微，委员会只好抽签决定。"
      }
    ],
    "collocations": [
      "a minuscule amount",
      "a minuscule chance",
      "minuscule lettering"
    ],
    "synonyms": [
      "tiny",
      "negligible",
      "infinitesimal",
      "trivial"
    ],
    "antonyms": [
      "enormous",
      "substantial",
      "considerable"
    ],
    "cognates": [
      "minor",
      "minority",
      "administer",
      "administration"
    ],
    "irregularities": [
      "词源引文：minuscule 的 cache 引文明写 {{root|en|ine-pro|*mey- (small)}}，From fr minuscule < la minuscula，feminine of la minusculus「rather less, rather small」，from la minus「less, smaller」 + la -culus「diminutive suffix」——“少”上再加小化后缀，与“极小的”直接对齐，词素划分与本卡拆解一致。",
      "术语边界：minuscule 有两层——程度义“极小的、微小的”（a minuscule amount / a minuscule chance，强调小到可忽略）与字体义“小写的”（minuscule letter，与 majuscule“大写的”相对）；本卡 gloss 两义并列，例句取程度义。与 tiny 的区别：tiny 是日常词，minuscule 是书面语，含“小到不值一提”的评价色彩。",
      "词干注记：minuscule 词尾的 -e 不是独立语义词素，是拉丁 minusculus（阴性 minuscula）进入英语的遗留；本卡把 -e 标作词尾，是结构标注。",
      "词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'minuscule'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*mey- (small)}}\nFrom {{der|en|fr|minuscule}}, from {{der|en|la|minuscula}}, feminine of {{m|la|minusculus||rather less, rather small}}, from {{m|la|minus||less, smaller}} + {{m|la|-culus|pos=diminutive suffix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/minuscule",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "imminent",
    "surface": "imminent",
    "ipa": {
      "uk": "/ˈɪm.ɪ.nənt/",
      "us": "/ˈɪm.ɪ.nənt/"
    },
    "pos": "adj",
    "rootIds": [
      "min-jut"
    ],
    "cefr": "B2",
    "frequencyRank": 4200,
    "difficulty": 2,
    "gloss": "（坏事）即将发生的，迫近的",
    "decomposition": [
      {
        "form": "im",
        "lemma": "in-（在…之上，m 前同化为 im-）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "悬在头顶"
      },
      {
        "form": "minent",
        "lemma": "mineo",
        "type": "root",
        "lang": "latin",
        "coreImage": "突出·耸立",
        "stemVariant": "present"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正悬着压下来的"
      }
    ],
    "morphemeGloss": "im-(in-「upon」在…之上，m 前同化) + minent-(拉丁 imminēre「to overhang」的现在分词词干，mineō「to project, overhang」突出悬空) + -ent(-ēns 现在分词形容词尾)：正高悬在头顶、压将下来的 → 迫近的；多指坏事 → 即将发生的",
    "mnemonic": "乌云压到塔吊顶端还没落雨，气象台发了暴雨红色预警——那块 im(在…上)min(悬)ent(正悬着) 压在头顶的云，预示 imminent 的大雨",
    "examples": [
      {
        "en": "With the river rising fast, the villagers faced imminent flooding and packed their belongings.",
        "zh": "河水急速上涨，村民们面临迫在眉睫的洪水，纷纷打包行李。"
      }
    ],
    "collocations": [
      "imminent danger",
      "an imminent threat",
      "imminent collapse"
    ],
    "synonyms": [
      "impending",
      "approaching",
      "looming"
    ],
    "antonyms": [
      "remote",
      "distant",
      "unlikely"
    ],
    "cognates": [
      "prominent",
      "prominence",
      "eminent",
      "preeminent"
    ],
    "irregularities": [
      "root-teaching-required：imminent 是 mineo「突出·耸立」根 B2 形容词入口——im-(in-「upon」在…之上) + minent-(imminēre「to overhang」< mineō「to project, overhang」的现在分词词干) + -ent(-ēns 现在分词形容词尾) 把“即将发生的、迫近的”还原成“正高悬在头顶、压将下来的”，学生由此抓住 min-jut 的 min- = 突出悬空，再进 prominent(向前突出) / prominence(突出之处) / eminent(向外突出→杰出) / preeminent(高出众人→卓越) 就有共同抓手。",
      "词源引文：imminent 的 cache 引文明写 {{root|en|ine-pro|*men-「stand out」}}，From the present participle of la imminēre「to overhang」，from la mineō「to project, overhang」，related to la minae(English menace)与 la mons(English mount)，Compare with eminent——“悬在头顶”与“突出悬空”直接对齐。",
      "同形红线（本组核点）：imminent 的 lemma 回指 mineo「突出·耸立」（immin-），与 min 的 minor/minus「减少·缩小」异源——minor/minority 的 min- 是“缩小”，imminent 的 min- 是“悬空突出”，两族共享机械池 35 按台账逐词归家，lemma 不互串、cognates 不互列。",
      "术语边界：imminent 几乎总修饰坏事（imminent danger / an imminent threat / imminent collapse），与 impending 近义但 imminent 更强调“已在头顶、随时落下”，impending 侧重“逼近的过程”；与 eminent 形近易混，im- 是“在…之上”，em-/ex- 是“向外”。",
      "词频注记：frequencyRank 4200 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'imminent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*men-|id=stand out}}\nFrom the present participle of {{uder|en|la|imminēre||to overhang}}, from {{m|la|mineō}} (\"to project, overhang\"), related to {{m|la|minae}} (English {{m|en|menace}}) and {{m|la|mons}} (English {{m|en|mount}}). Compare with {{m|la|eminent}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/imminent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prominent",
    "surface": "prominent",
    "ipa": {
      "uk": "/ˈpɹɒmɪnənt/",
      "us": "/ˈpɹɑmɪnənt/"
    },
    "pos": "adj",
    "rootIds": [
      "min-jut"
    ],
    "cefr": "B2",
    "frequencyRank": 3300,
    "difficulty": 2,
    "gloss": "突出的，凸出的；著名的，杰出的",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "prō（向前、在前）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "往前顶出来"
      },
      {
        "form": "minent",
        "lemma": "mineo",
        "type": "root",
        "lang": "latin",
        "coreImage": "突出·耸立",
        "stemVariant": "present"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正向前顶着的"
      }
    ],
    "morphemeGloss": "pro-(prō「before, forward」向前) + minent-(prōmineō「to jut out, to project」= prō + mineō 的现在分词词干) + -ent(-ēns 现在分词形容词尾)：正向前 jut 出来的 → 凸出的，突出的；在人群中往前顶出、一眼可见的 → 著名的，杰出的",
    "mnemonic": "会议室里只有她敢把反对意见拍在桌上，全场目光唰地聚过去——那个 pro(向前)min(突出)ent 的身影，就是 prominent",
    "examples": [
      {
        "en": "A prominent local doctor led the campaign to keep the hospital open.",
        "zh": "一位当地名医牵头发起了保住这家医院的运动。"
      }
    ],
    "collocations": [
      "a prominent position",
      "a prominent role",
      "a prominent feature"
    ],
    "synonyms": [
      "conspicuous",
      "noticeable",
      "eminent",
      "leading"
    ],
    "antonyms": [
      "obscure",
      "insignificant",
      "unnoticed"
    ],
    "cognates": [
      "imminent",
      "prominence",
      "eminent",
      "preeminent"
    ],
    "irregularities": [
      "root-teaching-required：prominent 是 mineo「突出·耸立」根 B2 形容词入口——pro-(prō 向前) + minent-(prōmineō「to jut out, to project」< prō + mineō 的现在分词词干) + -ent(-ēns 现在分词形容词尾) 把“突出的、著名的”还原成“正向前顶出来的”，学生由此抓住 min-jut 的 min- = 向前突出，再进 prominence / eminent / preeminent / imminent 就有共同抓手。",
      "词源引文：prominent 的 cache 引文明写 {{root|en|ine-pro|*per-「before」 *men-「stand out」}}，from la prōminēns，present active participle of la prōmineō「jut out, to project」，from la prō「before, forward」 + la mineō (in compounds, “jut, project”)——“向前突出”与本卡拆解一致。",
      "同形红线：prominent 的 lemma 回指 mineo「突出·耸立」，与 min 的 minor/minus「减少·缩小」异源——prom- 的 -min- 是“顶出”，不是“缩小”，两族 lemma 不互串、cognates 不互列。",
      "术语边界：prominent 有空间义“凸出的、显眼的”（a prominent feature / a prominent position）与人事义“著名的、杰出的”（a prominent doctor / a prominent role）；与 eminent 近义，prominent 更强调“在环境中一眼可见”，eminent 更强调“在专业领域内受尊敬”。",
      "词频注记：frequencyRank 3300 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prominent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per-|id1=before|*men-|id2=stand out}}\nFrom obsolete {{der|en|fr|prominent}} (compare {{m|fr|proéminent}}), from {{der|en|la|prōminēns}}, present active participle of {{m|la|prōmineō|t=jut out, to project}}, from {{m|la|prō|t=before, forward}} + {{m|la||mineō}} (in compounds, “[[jut]], [[project]]”).",
      "sourceUrl": "https://en.wiktionary.org/wiki/prominent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prominence",
    "surface": "prominence",
    "ipa": {
      "uk": "/ˈpɹɒm.ɪ.nəns/",
      "us": "/ˈpɹɑ.mɪ.nəns/"
    },
    "pos": "n",
    "rootIds": [
      "min-jut"
    ],
    "cefr": "C1",
    "frequencyRank": 6800,
    "difficulty": 2,
    "gloss": "突出；显著；名望，声望",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "prō（向前、在前）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "往前顶出来"
      },
      {
        "form": "minenc",
        "lemma": "mineo",
        "type": "root",
        "lang": "latin",
        "coreImage": "突出·耸立",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-entia（-ence 抽象名词尾，拉丁 prominentia）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "顶出的状态"
      }
    ],
    "morphemeGloss": "pro-(向前) + minenc-(拉丁 prominentia，prominent 的名词词干，mineō「to project」的派生) + -e(-entia 抽象名词尾)：向前顶出这一状态与结果 → 突出（部位）；引人注目的程度 → 显著；在人前顶出的名声 → 名望，声望",
    "mnemonic": "山谷对面那块红色岩壁在整片青灰山体里格外扎眼，登山地图把它标成“醒目地标”——那块 prom(向前)min(顶出)ence(的状态)，就是 prominence",
    "examples": [
      {
        "en": "The essay rose to national prominence after it was shared by several major newspapers.",
        "zh": "几份大报转载之后，这篇文章声名鹊起，举国瞩目。"
      }
    ],
    "collocations": [
      "rise to prominence",
      "a position of prominence",
      "prominence in the field"
    ],
    "synonyms": [
      "visibility",
      "eminence",
      "distinction",
      "note"
    ],
    "antonyms": [
      "obscurity",
      "anonymity"
    ],
    "cognates": [
      "imminent",
      "prominent",
      "eminent",
      "preeminent"
    ],
    "irregularities": [
      "词源引文：prominence 的 cache 引文明写 From obsolete fr prominence，from la prominentia——prominentia 即 prominent 的拉丁名词，cache 未展开 -entia 的词素划分，该划分（-entia 抽象名词尾）作 ai-draft 结构标注，词源链整体回指 mineo。",
      "术语边界：prominence 三层——空间义“突出部位”（the prominence of the cliff 悬崖的凸出）、程度义“显著、重要”（a topic of growing prominence）、人事义“声望、名望”（rise to national prominence）；rise to prominence 是高频搭配，指“崭露头角、声名上升”；与 prominent（形容词）同根，pos=n。",
      "词干注记：prominence 词尾的 -ence 不是 -ent + -e 两个独立词素，是拉丁 -entia 的英语化（-entia → -ence）；本卡把 -e 标作抽象名词尾，是结构标注。needs-review：cache 未明写 prominentia 的内部划分，若证据层要求词素逐字有据，需回标。",
      "词频注记：frequencyRank 6800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prominence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom obsolete {{uder|en|fr|prominence}} (compare {{m|fr|proéminence}}), from {{der|en|la|prominentia}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/prominence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "eminent",
    "surface": "eminent",
    "ipa": {
      "uk": "/ˈɛm.ɪ.nənt/",
      "us": "/ˈɛm.ɪ.nənt/"
    },
    "pos": "adj",
    "rootIds": [
      "min-jut"
    ],
    "cefr": "C1",
    "frequencyRank": 8000,
    "difficulty": 2,
    "gloss": "杰出的，卓越的；著名的",
    "decomposition": [
      {
        "form": "e",
        "lemma": "ex-（向外，词首元音前作 em-）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外顶出来"
      },
      {
        "form": "minent",
        "lemma": "mineo",
        "type": "root",
        "lang": "latin",
        "coreImage": "突出·耸立",
        "stemVariant": "present"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词形容词尾，ēminēns）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正向外立着的"
      }
    ],
    "morphemeGloss": "e-(ex-「out of, from」向外，词首元音前 em-) + minent-(ēmineō「to project, protrude」= ex- + mineō 的现在分词词干) + -ent(-ēns 现在分词形容词尾)：向外立出、从人群中突出来的 → 杰出的，卓越的；在业内立得住、被公认的 → 著名的",
    "mnemonic": "学术会议上全场起立鼓掌的那位，正是提出该理论三十年的老人——em(向外)min(突出)ent 的身影，即 eminent 学者",
    "examples": [
      {
        "en": "She is an eminent scholar of medieval law and lectures across Europe each spring.",
        "zh": "她是一位杰出的中世纪法学者，每年春天都在欧洲各地讲学。"
      }
    ],
    "collocations": [
      "an eminent scholar",
      "an eminent historian",
      "of eminent good sense"
    ],
    "synonyms": [
      "distinguished",
      "renowned",
      "illustrious",
      "preeminent"
    ],
    "antonyms": [
      "obscure",
      "unknown",
      "undistinguished"
    ],
    "cognates": [
      "imminent",
      "prominent",
      "prominence",
      "preeminent"
    ],
    "irregularities": [
      "词源引文：eminent 的 cache 引文明写 {{root|en|ine-pro|*men-「stand out」}}，from la - present participle ēminēns, ēminentis，from verb la ēmineō「to project, protrude」，from la ex-「out of, from」 + la mineō，related to la mons(English mount)，Compare with imminent；Unrelated to emanate，which is instead from la mānō「to flow」——“向外突出”与本卡拆解一致，且 cache 明确排除了 emanate（同形但异源）。",
      "术语边界：eminent 几乎只修饰人（an eminent scholar / an eminent historian），指在专业领域内公认杰出；与 prominent 的分工——prominent 可修饰“位置、特征、作用”，eminent 只修饰“人”（偶见 of eminent good sense 这类古旧用法）；与 imminent 形近易混：em- = 向外突出（杰出），im- = 悬在头顶（迫近）。",
      "同形红线：eminent 的 lemma 回指 mineo「突出·耸立」，与 min 的 minor/minus「减少·缩小」异源——emin- 的 -min- 是“向外立出”，不是“缩小”，两族 lemma 不互串、cognates 不互列。",
      "词频注记：frequencyRank 8000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'eminent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*men-|id=stand out}}\nFrom {{der|en|frm|éminent}}, from {{der|en|la|-}} present participle {{m|la|ēminēns}}, {{m|la|ēminentis}}, from verb {{m|la|ēmineō||to project, protrude}}, from {{m|la|ex-||out of, from}} + {{m|la|mineō}}, related to {{m|la|mons}} (English {{m|en|mount}}). Compare with {{m|en|imminent}}. Unrelated to {{m|en|emanate}}, which is instead from {{m|la|mānō||to flow}}. Displaced native {{ncog|ang|deal}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/eminent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "preeminent",
    "surface": "preeminent",
    "ipa": {
      "uk": "/pɹiːˈɛmɪnənt/",
      "us": "/priˈɛm ə nənt/"
    },
    "pos": "adj",
    "rootIds": [
      "min-jut"
    ],
    "cefr": "C1",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "卓越的，出类拔萃的；地位最高的",
    "decomposition": [
      {
        "form": "pre",
        "lemma": "prae-（在…之前、超过）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "立在众人之前"
      },
      {
        "form": "eminent",
        "lemma": "mineo",
        "type": "root",
        "lang": "latin",
        "coreImage": "突出·耸立",
        "stemVariant": "present"
      },
      {
        "form": "",
        "lemma": "-ēns（eminent 内含的现在分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "高出一截的"
      }
    ],
    "morphemeGloss": "pre-(prae-「before」在…之前、超过) + eminent-(ēmineō「to project, protrude」= ex- + mineō 的现在分词，向外突出) + -ent(-ēns 现在分词形容词尾)：立在所有突出者之前的 → 卓越的，出类拔萃的；居于众人之上的 → 地位最高的",
    "mnemonic": "马拉松终点线前，冠军比第二名早到整整两分钟——她 pro(在…之前)eminent(突出者) 地立着，就是 preeminent 的冠军",
    "examples": [
      {
        "en": "The institute is preeminent in the study of infectious diseases and attracts researchers worldwide.",
        "zh": "该研究所在传染病学领域首屈一指，吸引着世界各地的研究者。"
      }
    ],
    "collocations": [
      "preeminent in the field",
      "a preeminent position",
      "the preeminent scholar"
    ],
    "synonyms": [
      "supreme",
      "foremost",
      "paramount",
      "outstanding"
    ],
    "antonyms": [
      "minor",
      "obscure",
      "unremarkable"
    ],
    "cognates": [
      "imminent",
      "prominent",
      "prominence",
      "eminent"
    ],
    "irregularities": [
      "词源引文：preeminent 的 cache 引文明写 bor+ en frm preeminent and its source，bor en la praeēminēns，present participle of la praeēmineō「to stand out, excel」，from la prae-「pre-」 + la ēmineō——“立在突出者之前”与本卡拆解一致。",
      "术语边界：preeminent 是 eminent 的强化级——eminent 是“杰出的”，preeminent 是“高出所有杰出者、首屈一指的”，几乎只用于“在某领域地位最高”（preeminent in the field / the preeminent scholar）；与 prominent 的级差：prominent（显眼）< eminent（杰出）< preeminent（最杰出），三词共享 mineo，教学按“顶出的高度”分级。",
      "拼写注记：preeminent 拼作 pre + eminent（双 e 相接 pre·em·i·nent），不要漏写中间的 e；与 eminent 只差词首 pre-，与 imminent 的词首 im- 完全不同。",
      "同形红线：preeminent 的 lemma 回指 mineo「突出·耸立」，与 min 的 minor/minus「减少·缩小」异源——-minent- 全部是“立出”，不是“缩小”，两族 lemma 不互串、cognates 不互列。",
      "词频注记：frequencyRank 11000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'preeminent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|frm|preeminent}} and its source, {{bor|en|la|praeēminēns}}, present participle of {{m|la|praeēmineō||to stand out, excel}}, from {{m|la|prae-||pre-}} + {{m|la|ēmineō}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/preeminent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "duration",
    "surface": "duration",
    "ipa": {
      "uk": "/dʒʊˈɹeɪ.ʃən/",
      "us": "/dəˈɹeɪ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "dur"
    ],
    "cefr": "B1",
    "frequencyRank": 2600,
    "difficulty": 1,
    "gloss": "持续时间，期间",
    "decomposition": [
      {
        "form": "dur",
        "lemma": "durus / durare",
        "type": "root",
        "lang": "latin",
        "coreImage": "坚硬·持久",
        "stemVariant": "present"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（-ation 动作与状态名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "持续下去的状态"
      }
    ],
    "morphemeGloss": "dur-(拉丁 dūrō「to harden, to make hard」< dūrus「hard」，硬得住即撑得住) + -ation(-ātiō 动作与状态抽象名词，dūrātiō)：撑住、硬撑着持续下去这一状态 → 持续时间，期间",
    "mnemonic": "电影院散场时你盯着票根上的“片长 148 分钟”——那部电影 dur(撑) 了整整 148 分钟的 duration",
    "examples": [
      {
        "en": "The average duration of a power cut in the village is just over two hours.",
        "zh": "该村停电的平均持续时间略超过两小时。"
      }
    ],
    "collocations": [
      "for the duration",
      "the duration of the course",
      "equal duration"
    ],
    "synonyms": [
      "length",
      "period",
      "span",
      "continuance"
    ],
    "antonyms": [
      "instant",
      "moment"
    ],
    "cognates": [
      "durable",
      "endure",
      "endurance",
      "obdurate"
    ],
    "irregularities": [
      "root-teaching-required：duration 是 durus/durare「坚硬·持久」根 B1 名词入口——dur-(dūrō「to harden」< dūrus「hard」，硬得住即撑得住) + -ation(-ātiō 状态抽象名词尾) 把“持续时间”还原成“硬撑着持续下去的状态”，学生由此抓住 dur- = 持久，再进 durable(耐久的) / endure(撑住) / endurance(耐力) / obdurate(硬到底的) 就有共同抓手。",
      "词源引文：duration 的 cache 引文明写 From enm duracioun，from late fro duracion，from la-med dūrātiō——dūrātiō 即 dūrō「to harden」的名词化，与“硬撑着持续”直接对齐。",
      "术语边界：duration 指“事件从开始到结束的时间长度”（the duration of the course、for the duration），常与 for 连用（for the duration = 在整个持续期间）；与 length of time 近义但更正式；与 durable（形容词）同出 dur-，一为时间长度，一为抗损能力。",
      "词频注记：frequencyRank 2600 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duration'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:duracioun|tree=1}}\nFrom {{inh|en|enm|duracioun}}, from late {{der|en|fro|duracion}}, from {{der|en|la-med|dūrātiō}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/duration",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "durable",
    "surface": "durable",
    "ipa": {
      "uk": "/ˈdjʊəɹəbəl/",
      "us": "/ˈdʊɹəbəl/"
    },
    "pos": "adj",
    "rootIds": [
      "dur"
    ],
    "cefr": "B2",
    "frequencyRank": 4500,
    "difficulty": 2,
    "gloss": "耐用的，持久的；坚固的",
    "decomposition": [
      {
        "form": "dur",
        "lemma": "durus / durare",
        "type": "root",
        "lang": "latin",
        "coreImage": "坚硬·持久",
        "stemVariant": "present"
      },
      {
        "form": "able",
        "lemma": "-ābilis（能够…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能够硬撑下去的"
      }
    ],
    "morphemeGloss": "dur-(dūrō「to harden, to make hard」，拉丁 dūrābilis「lasting, permanent」) + -able(-ābilis 能够…的形容词尾)：能够硬得住、撑得下去的 → 耐用的，持久的；材料硬实不坏的 → 坚固的",
    "mnemonic": "你那双穿了八年的登山靴鞋底还没磨穿，店主说“这皮子 durable”——硬(dur) 得住、经得起磨，就是 durable",
    "examples": [
      {
        "en": "The bench is made of durable hardwood that can survive years of rain and sun.",
        "zh": "这张长椅由耐久的硬木制成，能够经受多年的日晒雨淋。"
      }
    ],
    "collocations": [
      "a durable material",
      "durable goods",
      "durable peace"
    ],
    "synonyms": [
      "long-lasting",
      "sturdy",
      "hard-wearing",
      "enduring"
    ],
    "antonyms": [
      "fragile",
      "perishable",
      "flimsy"
    ],
    "cognates": [
      "duration",
      "endure",
      "endurance",
      "obdurate"
    ],
    "irregularities": [
      "root-teaching-required：durable 是 durus/durare「坚硬·持久」根 B2 形容词入口——dur-(dūrō「to harden」，拉丁 dūrābilis「lasting, permanent」) + -able(-ābilis 能够…的) 把“耐用的、持久的”还原成“能够硬得住、撑得下去的”，学生由此抓住 dur- = 耐久，再进 duration(持续时间) / endure(撑住) / endurance(耐力) / obdurate(硬到底) 就有共同抓手。",
      "词源引文：durable 的 cache 引文明写 From enm durable < fro durable < la dūrābilis「lasting, permanent」，from la dūrō「harden, make hard」——“能够硬下去”与 durable 直接对齐，词素划分与本卡拆解一致。",
      "术语边界：durable 修饰“经得起损耗与时间的东西”（a durable material / durable goods 耐用品），引申义“持久的”可修饰抽象事物（durable peace 持久和平、a durable friendship 深厚持久的友谊）；与 enduring 近义，durable 更强调材料与物品的耐用，enduring 更强调时间上的延续。",
      "词频注记：frequencyRank 4500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'durable'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|durable}}, from {{der|en|fro|durable}}, from {{der|en|la|dūrābilis||lasting, permanent}}, from {{m|la|dūrō||harden, make hard}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/durable",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "endure",
    "surface": "endure",
    "ipa": {
      "uk": "/ɪnˈd͡ʒʊə(ɹ)/",
      "us": "/ɪnˈd(j)ʊɹ/"
    },
    "pos": "v",
    "rootIds": [
      "dur"
    ],
    "cefr": "B2",
    "frequencyRank": 2700,
    "difficulty": 2,
    "gloss": "忍受，忍耐；持久，持续存在",
    "decomposition": [
      {
        "form": "en",
        "lemma": "in-（进入、使处于，en- 形式）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把自己按进硬撑状态"
      },
      {
        "form": "dur",
        "lemma": "durus / durare",
        "type": "root",
        "lang": "latin",
        "coreImage": "坚硬·持久",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-āre（第一变位动词尾，indūrāre）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "硬撑下去的动作"
      }
    ],
    "morphemeGloss": "en-(in-「into」进入、使处于，经古法语 endurer) + dur-(拉丁 indūrō「to make hard」= in- + dūrō，使自己变硬) + -e(-āre 动词尾)：把自己变硬、硬撑下去 → 忍受，忍耐；硬挺着不垮 → 持久，持续存在",
    "mnemonic": "暴雨里你用身体护住帐篷门帘，冻得发抖仍不肯松手——把自己 endu(按进) 硬撑状态，就是在 endure",
    "examples": [
      {
        "en": "The villagers endured three days without clean water before the tanker arrived.",
        "zh": "运水车抵达之前，村民们忍受了三天没有干净水的日子。"
      }
    ],
    "collocations": [
      "endure hardship",
      "endure criticism",
      "cannot endure him"
    ],
    "synonyms": [
      "bear",
      "tolerate",
      "withstand",
      "suffer"
    ],
    "antonyms": [
      "yield",
      "surrender"
    ],
    "cognates": [
      "duration",
      "durable",
      "endurance",
      "obdurate"
    ],
    "irregularities": [
      "root-teaching-required：endure 是 durus/durare「坚硬·持久」根 B2 动词入口——en-(in-「into」使处于) + dur-(拉丁 indūrō「to make hard」= in- + dūrō) + -e(-āre 动词尾) 把“忍受、持久”还原成“把自己变硬、硬撑下去”，学生由此抓住 dur- 不只说物品耐用，还说人“硬挺着扛住”，再进 duration / durable / endurance / obdurate 就有共同抓手。",
      "词源引文：endure 的 cache 引文明写 From enm enduren < fro endurer < la indūrō「to make hard」，Displaced Old English drēogan，{{doublet|en|dure}}——indūrō「to make hard」与“把自己变硬”直接对齐，词素划分与本卡拆解一致。",
      "术语边界：endure 两层——忍受义“忍耐、承受（苦难、批评、无聊）”（endure hardship / endure criticism）与持续义“持久、持续存在”（The custom has endured for centuries）；与 tolerate 的区别：tolerate 是“容忍但不喜欢”，endure 是“硬撑着扛过”，语义更重、更书面。",
      "词频注记：frequencyRank 2700 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'endure'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=tolerate|:inh|enm:enduren<id:tolerate>|tree=1}}\nFrom {{inh|en|enm|enduren}}, from {{der|en|fro|endurer}}, from {{der|en|la|indūrō||to make hard}}. Displaced Old English {{m|ang|drēogan}}, which survives dialectally as {{m|en|dree}}. {{doublet|en|dure}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/endure",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "endurance",
    "surface": "endurance",
    "ipa": {
      "uk": "/ɪnˈdjʊəɹəns/",
      "us": "/ɪnˈdʊɹəns/"
    },
    "pos": "n",
    "rootIds": [
      "dur"
    ],
    "cefr": "B2",
    "frequencyRank": 5200,
    "difficulty": 2,
    "gloss": "耐力，持久力；忍耐力",
    "decomposition": [
      {
        "form": "en",
        "lemma": "in-（进入、使处于，endure 的词首）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "硬撑状态"
      },
      {
        "form": "dur",
        "lemma": "durus / durare",
        "type": "root",
        "lang": "latin",
        "coreImage": "坚硬·持久",
        "stemVariant": "present"
      },
      {
        "form": "ance",
        "lemma": "-antia（-ance 抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "硬撑下去的能力"
      }
    ],
    "morphemeGloss": "en-(in-「into」使处于，endure 的词首) + dur-(indūrō「to make hard」硬撑的词干) + -ance(-antia 抽象名词尾，endurance < endure + ance)：硬撑下去这一能力与状态 → 耐力，持久力；情绪上扛得住 → 忍耐力",
    "mnemonic": "马拉松最后五公里你双腿灌铅仍机械迈步——那股 dur(撑) 得住的劲儿，就是 endurance",
    "examples": [
      {
        "en": "Marathon runners train for months to build the endurance needed for the final ten miles.",
        "zh": "马拉松选手训练数月，以培养跑完最后十英里所需的耐力。"
      }
    ],
    "collocations": [
      "stamina and endurance",
      "an endurance test",
      "patient endurance"
    ],
    "synonyms": [
      "stamina",
      "fortitude",
      "perseverance",
      "tolerance"
    ],
    "antonyms": [
      "weakness",
      "impatience"
    ],
    "cognates": [
      "duration",
      "durable",
      "endure",
      "obdurate"
    ],
    "irregularities": [
      "root-teaching-required：endurance 是 durus/durare「坚硬·持久」根 B2 名词入口——en-(in- 使处于) + dur-(indūrō 硬撑的词干) + -ance(-antia 抽象名词尾) 把“耐力、忍耐力”还原成“硬撑下去的能力”，学生由此抓住 dur- 不只说物品 durable，还说人 endurance(耐力)，再进 endure / duration / obdurate 就有共同抓手。",
      "词源引文：endurance 的 cache 引文明写 From fr endurance，from fro endurance，Morphologically suffix endure + ance——与本卡「endure + -ance」的拆解一致，词源链经 endure 回指 indūrō「to make hard」。",
      "术语边界：endurance 指“长时间持续用力或忍耐的能力”（stamina and endurance 体能与耐力、an endurance test 耐力测试、patient endurance 忍耐），与 stamina 近义——stamina 偏“体力续航”，endurance 偏“扛住艰苦的耐受力”，两者常并列；与 endure（动词）同根，pos=n。",
      "词频注记：frequencyRank 5200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'endurance'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etydate|late 15th century}}. From {{uder|en|frm|endurance}}, from {{uder|en|fro|endurance}}. Morphologically {{suffix|en|endure|ance}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/endurance",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "obdurate",
    "surface": "obdurate",
    "ipa": {
      "uk": "/ˈɒbdʒʊɹɪt/",
      "us": "/ˈɑbd(j)ʊɹɪt/"
    },
    "pos": "adj",
    "rootIds": [
      "dur"
    ],
    "cefr": "C1",
    "frequencyRank": 22000,
    "difficulty": 3,
    "gloss": "顽固的，执拗不化的；冷酷无情的",
    "decomposition": [
      {
        "form": "ob",
        "lemma": "ob-（对着、逆着）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "顶着硬来"
      },
      {
        "form": "dur",
        "lemma": "durus / durare",
        "type": "root",
        "lang": "latin",
        "coreImage": "坚硬·持久",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-ātus（过去分词形容词尾，obdūrātus）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被硬成一块的"
      }
    ],
    "morphemeGloss": "ob-(ob-「against」对着、逆着) + dur-(dūrō「to harden」使变硬；拉丁 obdūrō = ob- + dūrō) + -ate(-ātus 过去分词形容词尾，obdūrātus「hardened」)：对着劝说也硬成一块、被硬化的 → 顽固的，执拗不化的；心肠硬得不为所动 → 冷酷无情的",
    "mnemonic": "全村人轮番劝他签字保住老屋，他坐在门槛上一言不发——ob(对着)du(硬)rate 的心肠，就是 obdurate",
    "examples": [
      {
        "en": "Despite every appeal, the landlord remained obdurate and refused to lower the rent.",
        "zh": "尽管各方恳求，房东仍顽固不化，拒绝降租。"
      }
    ],
    "collocations": [
      "an obdurate refusal",
      "obdurate in his views",
      "obdurate silence"
    ],
    "synonyms": [
      "stubborn",
      "unyielding",
      "inflexible",
      "adamant"
    ],
    "antonyms": [
      "yielding",
      "compliant",
      "amenable"
    ],
    "cognates": [
      "duration",
      "durable",
      "endure",
      "endurance"
    ],
    "irregularities": [
      "词源引文：obdurate 的 cache 引文明写 borrowed from la obdūrātus「hardened」，perfect passive participle of la obdūrō「to harden」，from la ob-「against」 + la dūrō「to harden, render hard」，from la dūrus「hard」，Compare with durable、endure——“对着也硬成一块”与本卡拆解一致，且 cache 自带 durable/endure 对照。",
      "术语边界：obdurate 是 C1 书面词，指“态度、心肠硬到不为劝说或感情所动”（an obdurate refusal / obdurate in his views / obdurate silence），比 stubborn 更正式、程度更重，含“冷酷、不通人情”的评价；与 stubborn 的区别：stubborn 是日常词，obdurate 是文学与社论用语，几乎总带贬义；与 durable 同出 dūrus，但 obdurate 是“人硬”，durable 是“物耐用”。",
      "词频注记：frequencyRank 22000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'obdurate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{etydate|1450s}}, in {{w|Middle English}}; {{inh+|en|enm|obdurat|obdurat(e)|nocap=1}}, borrowed from {{der|en|la|obdūrātus||hardened}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|obdūrō||to harden}} (see {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{m|la|ob-||against}} + {{m|la|dūrō||to harden, render hard}}, from {{m|la|dūrus||hard}}.<ref>{{R:Online Etymology Dictionary}}</ref> Compare {{m|en|durable}}, {{m|en|endure}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈɒbdʒʊɹɪt/|/ˈɒbdjʊɹɪt/|/ˈɒbdʒəɹɪt/|/-ət/|a=RP}}\n* {{IPA|en|/ˈɑbd(j)ʊɹɪt/|/ˈɑbd(j)əɹɪt/|/-ət/|a=GA}}\n* {{audio|en|en-us-obdurate.ogg|a=US}}\n* Sometimes accented on the second syllable, especially by the older poets.\n\n====Adjective====\n{{en-adj}}\n\n# [[stubbornly|Stubbornly]] [[persistent]], generally in [[wrongdoing]]; refusing to reform or repent.\n#: {{syn|en|hardened|hard-hearted|impertinent|intractable|unrepentant|unyielding|recalcitrant|headstrong|obdure<q:obsolete>}}\n#* {{RQ:Hooker Laws|text={{...}} sometimes the very custom of evil making the heart '''obdurate''' against whatsoever instructions to the contrary {{...}}}}\n#* {{RQ:Shakespeare Venus and Adonis|year=1594|verse=34|lines=199–200|page=17|text=Art thou '''obdurate''', flintie, hard as ſteele? / Nay more then flint, for ſtone at raine relenteth: {{...}}}}\n#* {{RQ:Milton Paradise Lost|book=1|lines=56–58|text={{...}} round he throws his baleful eyes<br>That witness'd huge affliction and dismay<br>Mixt with '''obdurate''' pride and stedfast hate:|year=1873}}\n#* {{RQ:Shelley Revolt of Islam|9|text=But custom maketh blind and '''obdurate'''<br>The loftiest hearts.}}\n#* {{quote-book|en|year=1913|author={{w|Edgar Rice Burroughs}}|title={{w|The Return of Tarzan}}|publisher=Ballantine Books|location=New York|year_published=1963|page=220|passage=Late the next afternoon Tarzan and his Waziri returned with the first load of “belongings,” and when the party saw the ancient ingots of virgin gold they swarmed upon the ape-man with a thousand questions; but he was smilingly '''obdurate''' to their appeals—he declined to give them the slightest clew as to the source of his immense treasure.}}\n#* {{quote-journal\n|en\n|date=February 12, 2011\n|author=Les Roopanarine\n|title=Birmingham 1 - 0 Stoke\n|work=BBC\n|url=http://news.bbc.co.uk/sport2/hi/football/eng_prem/9391008.stm\n|page=\n|passage=An injury-time goal from {{w|Nikola Zigic}} against an '''obdurate''' Stoke side gave Birmingham back-to back Premier League wins for the first time in 14 months.|archiveurl=https://web.archive.org/web/20260823164427/http://news.bbc.co.uk/sport2/hi/football/eng_prem/9391008.stm|archivedate=23 August 2026}}\n#* {{quote-journal\n|en\n|author=Ferdinand Mount\n|title=Umbrageousness\n|work=London Review of Books\n|date=September 7 2017\n|url=https://www.lrb.co.uk/v39/n17/ferdinand-mount/umbrageousness\n|passage=What Tharoor dismisses as mere ‘positive by-products’ Lalvani sees as central to the India the British left behind: the botanic gardens, the forest conservancies, the Archaeological Survey of India (brainchild of the otherwise '''obdurate''' Curzon) and the free press.|archiveurl=https://web.archive.org/web/20191017161637/https://www.lrb.co.uk/v39/n17/ferdinand-mount/umbrageousness|archivedate=17 October 2019}}\n# {{lb|en|obsolete}} Physically [[harden]]ed, [[toughen]]ed.\n#* {{RQ:King 11/22/63|page=827|passage=The past is '''obdurate''' for the same reason a turtle's shell is '''obdurate''': because the living flesh inside is tender and defenseless.}}\n# Hardened against feeling; hard-hearted.\n#* {{RQ:Thackeray Vanity Fair|13|text=I fear the gentleman to whom Miss Amelia's letters were addressed was rather an '''obdurate''' critic.}}\n\n=====Derived terms=====\n{{col|en|obdurately|obdurateness|unobdurate\n|obduracy}}\n\n=====Related terms=====\n{{col|en|durable|during|duration|endure|endurance|enduring}}\n\n=====Translations=====\n{{trans-top|Stubbornly persistent, generally in wrongdoing; refusing to reform or repent}}\n* Breton: {{t+|br|pennek}}\n* Bulgarian: {{t+|bg|закоравял}}\n* Czech: {{t+|cs|zatvrzelý}}, {{t|cs|zarytý}}, {{t+|cs|umíněný}}\n* Danish: {{t|da|hårdnakket}}\n* Dutch: {{t+|nl|koppig}}, {{t+|nl|weerbarstig}}, {{t+|nl|hardleers}}, {{t+|nl|onverzettelijk}}\n* Esperanto: {{t+|eo|obstina}}\n* Finnish: {{t+|fi|itsepintainen}}\n* French: {{t+|fr|opiniâtre|m|f}}, {{t+|fr|têtu|m}}\n* German: {{t+|de|stur}}, {{t+|de|hartnäckig}}\n* Greek: {{t+|el|άκαμπτος|m}}, {{t+|el|πωρωμένος|m}}, {{t+|el|σκληρόκαρδος|m}}\n* Hungarian: {{t+|hu|megrögzött}}, {{t+|hu|megátalkodott}}\n* Irish: {{t|ga|aindiúideach}}, {{t|ga|dáigh}}, {{t|ga|dígeanta}}, {{t|ga|ceanndána}}, {{t|ga|dolúbtha}}, {{t|ga|righin}}, {{t|ga|docht}}\n* Māori: {{t|mi|hōkeke}}, {{t|mi|taringa pākura}}, {{t|mi|houkeke}}, {{t|mi|kakī mārō}}, {{t|mi|upoko mārō}}, {{t|mi|taumārō}}\n* Norwegian:\n*: Bokmål: {{t|nb|hardnakket}}\n* Plautdietsch: {{t|pdt|baulstierich}}\n* Russian: {{t+|ru|упря́мый}}, {{t+|ru|закосне́лый}}\n* Spanish: {{t|es|obduro}}, {{t|es|obdurado}}\n* Swedish: {{t+|sv|hårdnackat}}\n{{trans-bottom}}\n\n{{trans-top|Physically hardened, toughened}}\n* Bulgarian: {{t+|bg|закален}}\n* Dutch: {{t+|nl|keihard}}\n* Finnish: {{t|fi|kovitettu}}, {{t|fi|lujitettu}}\n* French: {{t|fr|dur comme un roc}}\n* German: {{t+|de|hart}}\n* Russian: {{t+|ru|закалённый}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/obdurate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "miscellaneous",
    "surface": "miscellaneous",
    "ipa": {
      "uk": "/ˌmɪsəˈleɪnɪəs/",
      "us": "/ˌmɪsəˈleɪniəs/"
    },
    "pos": "adj",
    "rootIds": [
      "misc"
    ],
    "cefr": "B2",
    "frequencyRank": 5500,
    "difficulty": 2,
    "gloss": "各种各样的，混杂的；杂项的",
    "decomposition": [
      {
        "form": "miscell",
        "lemma": "misceo / mixtus",
        "type": "root",
        "lang": "latin",
        "coreImage": "混合·掺杂",
        "stemVariant": "present"
      },
      {
        "form": "aneous",
        "lemma": "-āneus（-aneous 形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被混在一起的"
      }
    ],
    "morphemeGloss": "miscell-(拉丁 miscellus「mixed」< misceō「to mix」，词干 miscell-) + -aneous(-āneus 形容词尾，miscellāneus)：被混在一处、种类不一的 → 各种各样的，混杂的；归不到具体一类的 → 杂项的",
    "mnemonic": "搬家纸箱侧面写着“杂项”：充电线、旧电池、三把没钥匙的锁全塞在一格里——misc(混) 各种不搭的东西，就是 miscellaneous",
    "examples": [
      {
        "en": "The drawer held a miscellaneous collection of cables, buttons, and old keys.",
        "zh": "抽屉里装着各式各样的数据线、纽扣和旧钥匙。"
      }
    ],
    "collocations": [
      "miscellaneous expenses",
      "a miscellaneous item",
      "miscellaneous goods"
    ],
    "synonyms": [
      "assorted",
      "varied",
      "diverse",
      "sundry"
    ],
    "antonyms": [
      "uniform",
      "homogeneous",
      "identical"
    ],
    "cognates": [
      "miscellany",
      "promiscuous",
      "admixture",
      "meddle"
    ],
    "irregularities": [
      "root-teaching-required：miscellaneous 是 misceo/mixtus「混合·掺杂」根 B2 形容词入口——miscell-(拉丁 miscellus「mixed」< misceō「to mix」) + -aneous(-āneus 形容词尾) 把“各种各样的、杂项的”还原成“被混在一处、种类不一的”，学生由此抓住 misc- = 混合，再进 miscellany(混装集子) / promiscuous(混作一团→不加选择) / admixture(混入物) / meddle(插手混事) 就有共同抓手。",
      "词源引文：miscellaneous 的 cache 引文明写 {{root|en|ine-pro|*meyḱ-}}，Borrowed from la miscellāneus，from la miscellus「mixed」，from la misceō「mix」——“混合的”与 miscellaneous 直接对齐，词素划分与本卡拆解一致。",
      "术语边界：miscellaneous 指“把不同种类的东西归在一类”（a miscellaneous collection、miscellaneous expenses 杂费、miscellaneous goods 杂货），核心是“种类混杂、归不到具体类”，与 various（各种各样的，中性罗列）近义但 miscellaneous 更强调“混装、杂项”；与 miscellany 同根，miscellaneous 是形容词、miscellany 是名词。",
      "词频注记：frequencyRank 5500 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'miscellaneous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*meyḱ-}}\nBorrowed from {{bor|en|la|miscellāneus}}, from {{m|la|miscellus||mixed}}, from {{m|la|misceō||mix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/miscellaneous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "miscellany",
    "surface": "miscellany",
    "ipa": {
      "uk": "/mɪˈsɛləni/",
      "us": "/ˈmɪsəleɪni/"
    },
    "pos": "n",
    "rootIds": [
      "misc"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 3,
    "gloss": "混合物，杂集；杂记，杂录",
    "decomposition": [
      {
        "form": "miscell",
        "lemma": "misceo / mixtus",
        "type": "root",
        "lang": "latin",
        "coreImage": "混合·掺杂",
        "stemVariant": "present"
      },
      {
        "form": "any",
        "lemma": "-ānea（-any 抽象名词尾，拉丁 miscellānea 中性复数）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "混装成集的东西"
      }
    ],
    "morphemeGloss": "miscell-(miscellus「mixed」< misceō「to mix」，拉丁 miscellānea) + -any(-ānea 抽象名词尾，中性复数名词化)：混装在一起的一堆 → 混合物，杂集；文字上的杂录 → 杂记，杂录",
    "mnemonic": "旧书店最里排有一本《1920 年代小品文杂集》，诗歌、菜谱、游记订在一起——那本 misc(混) 成一册的书，就是 miscellany",
    "examples": [
      {
        "en": "The magazine published a miscellany of essays, sketches, and readers' letters each month.",
        "zh": "这本杂志每月刊登一辑散文、速写与读者来信的杂集。"
      }
    ],
    "collocations": [
      "a literary miscellany",
      "a miscellany of poems",
      "a seasonal miscellany"
    ],
    "synonyms": [
      "anthology",
      "collection",
      "assortment",
      "medley"
    ],
    "cognates": [
      "miscellaneous",
      "promiscuous",
      "admixture",
      "meddle"
    ],
    "irregularities": [
      "词源引文：miscellany 的 cache 引文明写 Borrowed from fr miscellanées，from la mīscellānea，from la miscellus「mixed」，from la misceō「to mix」——混装成集与 miscellany 直接对齐，词素划分与本卡拆解一致。",
      "术语边界：miscellany 是 C1 书面词，指“把不同题材或种类的作品汇编成的一集”（a literary miscellany 文学杂集、a miscellany of poems 诗选杂集），与 anthology 近义——anthology 多指“名家名篇选集”，miscellany 更强调“题材杂、不拘一格”；还可指“混合物、杂拌”（a seasonal miscellany 当季杂拌），本卡 gloss 两义并列，例句取文集义。与 miscellaneous 分工：miscellaneous 是“混杂的”（形容词），miscellany 是“混装成的集子”（名词）。",
      "拼写注记：miscellany 拼作 miscell- + any（两个 l），不要写成 miscelany；与 miscellaneous 共享 miscell- 词干，是本根“混装”义的名词代表。",
      "词频注记：frequencyRank 25000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'miscellany'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|fr|miscellanées}}, from {{der|en|la|mīscellānea}}, from {{m|la|miscellus||mixed}}, from {{m|la|misceō||to mix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/miscellany",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "promiscuous",
    "surface": "promiscuous",
    "ipa": {
      "uk": "/pɹəˈmɪs.kju.əs/",
      "us": "/pɹəˈmɪs.kju.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "misc"
    ],
    "cefr": "C1",
    "frequencyRank": 10000,
    "difficulty": 2,
    "gloss": "滥交的；不加选择的，杂乱的",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "prō（向前、不分彼此地）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "一股脑全揽进来"
      },
      {
        "form": "miscu",
        "lemma": "misceo / mixtus",
        "type": "root",
        "lang": "latin",
        "coreImage": "混合·掺杂",
        "stemVariant": "present"
      },
      {
        "form": "ous",
        "lemma": "-uus（-ous 形容词尾，prōmiscuus）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "混作一团的"
      }
    ],
    "morphemeGloss": "pro-(prō「forth」向前、一股脑) + miscu-(拉丁 prōmiscuus「mixed, not separated」= prō + misceō，混在一起、不加分开) + -ous(-uus 形容词尾)：不分对象、一股脑混作一团的 → 滥交的；不分好坏、全揽进来的 → 不加选择的，杂乱的",
    "mnemonic": "自助餐台上他每样都夹一筷子、甜的咸的堆成小山——pro(一股脑)misc(混)ous 的吃法，就是 promiscuous",
    "examples": [
      {
        "en": "The old hard drive held a promiscuous mix of work files, games, and family photos.",
        "zh": "那块旧硬盘里混杂着工作文件、游戏和家庭照片，毫无分类。"
      }
    ],
    "collocations": [
      "a promiscuous mix",
      "promiscuous use of",
      "promiscuous browsing"
    ],
    "synonyms": [
      "indiscriminate",
      "random",
      "haphazard",
      "unselective"
    ],
    "antonyms": [
      "selective",
      "discriminating",
      "orderly"
    ],
    "cognates": [
      "miscellaneous",
      "miscellany",
      "admixture",
      "meddle"
    ],
    "irregularities": [
      "词源引文：promiscuous 的 cache 引文明写 {{root|en|ine-pro|*per-「before」 *meyḱ-}}，From la prōmiscuus「mixed, not separated」，from la prō「forth」 + la misceō「mix」——“不分彼此地混作一团”与本卡拆解一致，词素划分直接来自 cache。",
      "术语边界：promiscuous 两层——性道德义“滥交的”（含贬义）与一般义“不加选择的、杂乱的”（a promiscuous mix、promiscuous use of technical terms 不加分辨地乱用术语）；本卡 gloss 两义并列，例句取“杂乱混合”义，是 C1 学术语境更中性的用法。与 miscellaneous 的区别：miscellaneous 是“种类混杂”（中性），promiscuous 是“不分对象、不加筛选”（含贬义评价）。needs-review：两义在教学上跨度较大，若证据层判定本组只考“滥交的”义，需在 gloss 层收窄或调整例句。",
      "同形辨析：promiscuous 的 pro- 来自拉丁 prō「forth」（一股脑），与 min-jut prominent 的 prō「forward」（向前突出）拼写相同但词源不同——本词的词根是 miscu-「混合」，不是 mineo「突出」，两根不同组、不互串。",
      "词频注记：frequencyRank 10000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'promiscuous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per-|id1=before|*meyḱ-}}\nFrom {{bor|en|la|prōmiscuus||mixed, not separated}}, from {{m|la|prō||forth}} + {{m|la|misceō||mix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/promiscuous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "admixture",
    "surface": "admixture",
    "ipa": {
      "uk": "/ədˈmɪkst͡ʃɚ/",
      "us": "/ædˈmɪkst͡ʃɚ/"
    },
    "pos": "n",
    "rootIds": [
      "misc"
    ],
    "cefr": "C1",
    "frequencyRank": 28000,
    "difficulty": 3,
    "gloss": "混合，掺和；混合物，掺入物",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-（朝向、加到…上）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "加进去"
      },
      {
        "form": "mixt",
        "lemma": "misceo / mixtus",
        "type": "root",
        "lang": "latin",
        "coreImage": "混合·掺杂",
        "stemVariant": "participle"
      },
      {
        "form": "ure",
        "lemma": "-ūra（-ure 行为与结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "混进去的结果"
      }
    ],
    "morphemeGloss": "ad-(ad-「to, towards」朝向、加到…上，admisceō = ad + misceō) + mixt-(拉丁 admixtus，admisceō「to mix in」的过去分词词干 mixt- < misceō「to mix」) + -ure(-ūra 行为与结果名词尾，admixtūra)：加进去混一混这一动作 → 混合，掺和；加进去混成的那部分 → 混合物，掺入物",
    "mnemonic": "调酒师往基酒里滴了两滴苦精——ad(加进去)mixt(混)ure(的结果) 那两滴，就是 admixture",
    "examples": [
      {
        "en": "The alloy is an admixture of copper and tin, with the tin giving it extra hardness.",
        "zh": "这种合金是铜与锡的混合物，锡使其更加坚硬。"
      }
    ],
    "collocations": [
      "an admixture of",
      "a slight admixture",
      "an admixture of truth"
    ],
    "synonyms": [
      "mixture",
      "blend",
      "addition",
      "combination"
    ],
    "antonyms": [
      "pure substance",
      "separation"
    ],
    "cognates": [
      "miscellaneous",
      "miscellany",
      "promiscuous",
      "meddle"
    ],
    "irregularities": [
      "词源引文：admixture 的 cache 引文明写 From la admixtūra，from la admixtus，past participle of la admisceō「to mix in」，from la misceō「to mix」，Analyzable as ad + mixture——“加进去混”与本卡拆解一致，且 cache 明写 analyzable as ad + mixture，与本卡 ad- + mixt- + -ure 的划分对应；台账 origin=claude-fallback（池内 miscible/immiscible 系为透明合成 stub 无 IPA 废弃，依 misceo「混合」补 admixtūra），FALLBACK_ROOTS 已登记理由。",
      "术语边界：admixture 是 C1 科技书面词，指“往某物里加进另一种东西形成的混合”（an admixture of copper and tin、a slight admixture of truth 一丝真相的掺入），与 mixture 的区别：mixture 是泛指“混合物”，admixture 强调“额外掺进来的那一部分”，常带 an admixture of 结构；语域为材料科学、化学与正式写作。",
      "词干注记：admixture 的词尾 -ure 不是 mixture 的 -ure 残留，是拉丁 -ūra 行为与结果名词尾——admixtūra 是“混进去”这一动作的结果名词；本卡把 -ure 标作 -ūra，是结构标注。",
      "词频注记：frequencyRank 28000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'admixture'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|admixtūra}}, from {{m|la|admixtus}}, past participle of {{m|la|admisceō||to mix in}}, from {{m|la|misceō||to mix}}. Analyzable as {{pre|en|ad|mixture}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/admixture",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "meddle",
    "surface": "meddle",
    "ipa": {
      "uk": "/ˈmɛd.əl/",
      "us": "/ˈmɛɾəɫ/"
    },
    "pos": "v",
    "rootIds": [
      "misc"
    ],
    "cefr": "B2",
    "frequencyRank": 8500,
    "difficulty": 2,
    "gloss": "干涉，管闲事；乱动，瞎摆弄",
    "decomposition": [
      {
        "form": "medl",
        "lemma": "misceo / mixtus",
        "type": "root",
        "lang": "latin",
        "coreImage": "混合·掺杂",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ulāre（-le 频繁变动词尾，古法语 medler）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "反复插手的动作"
      }
    ],
    "morphemeGloss": "medl-(古法语 medler「to mix」< 晚期拉丁 misculāre「to mix」< misceō「to mix」，英语作 medl-) + -e(-ulāre 频繁变动词尾，-le 反复)：反复往别人的事里 mix 插一手 → 干涉，管闲事；反复乱动 → 乱动，瞎摆弄",
    "mnemonic": "你妈不敲门进你房间，把你刚理好的桌面又翻了个底朝天——她总爱 medl(插手混) 一下你的事，就是 meddle",
    "examples": [
      {
        "en": "The head teacher warned parents not to meddle in how teachers handled discipline.",
        "zh": "校长告诫家长，不要干涉教师处理纪律的方式。"
      }
    ],
    "collocations": [
      "meddle in other people's business",
      "meddle with the settings",
      "do not meddle"
    ],
    "synonyms": [
      "interfere",
      "intrude",
      "tamper",
      "pry"
    ],
    "antonyms": [
      "mind one's own business",
      "abstain"
    ],
    "cognates": [
      "miscellaneous",
      "miscellany",
      "promiscuous",
      "admixture"
    ],
    "irregularities": [
      "root-teaching-required：meddle 是 misceo/mixtus「混合·掺杂」根 B2 动词入口，台账 origin=claude-fallback——medl-(古法语 medler「to mix」< 晚期拉丁 misculāre < misceō「to mix」) + -e(-ulāre 频繁变动词尾) 把“干涉、管闲事”还原成“反复往别人的事里插一手、搅混水”，学生由此抓住 misc- 不只拼出 miscellaneous，还生成 meddle(插手混事) 这类日常动词，再进 miscellany / promiscuous / admixture 就有共同抓手；FALLBACK_ROOTS 已登记理由（池内 miscible/immiscible 系 stub 废弃，依 miscēre「混合→插手干涉」补 medlen，读音 + 词源审计 PASS）。",
      "词源引文：meddle 的 cache 引文明写 {{root|en|ine-pro|*meyḱ-}}，From enm medlen < xno mesler「medler」< la-eme misculō / misculāre，derived from la misceō「to mix」——“插手干涉”源自“混合”，与本卡拆解一致，词源链整段可回指 misceō。",
      "术语边界：meddle 两层——人际义“干涉、管闲事”（meddle in other people's business）与物品义“乱动、瞎摆弄”（meddle with the settings 乱动设置，常含“弄坏风险”）；与 interfere 的区别：interfere 是中性“介入、干扰”，meddle 是贬义“多管闲事、不该插手”，几乎总带负面评价；与 mingle（混合）形近易混，mingle 是“混在一起”（中性），meddle 的词根虽也是“混”，但语义已转为“插手搅和”。",
      "词频注记：frequencyRank 8500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meddle'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*meyḱ-}}\nFrom {{inh|en|enm|medlen}}, from {{der|en|xno|mesler|medler}}, from {{der|en|la-eme|misculō|misculāre}}, derived from {{der|en|la|misceō|t=to mix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/meddle",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-tropical",
    "type": "meaning-mcq",
    "wordIds": [
      "tropical"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tropical",
    "options": [
      "（修辞）转义，比喻；（叙事）套路，惯用手法",
      "回归线；（修辞、诗学）转义，比喻",
      "热带的，产于热带的；炎热湿热的",
      "劝勉的，劝诱的；序论性的"
    ],
    "optionWordIds": [
      "trope",
      "tropic",
      "tropical",
      "protreptic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-tropical",
    "type": "spell",
    "wordIds": [
      "tropical"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "热带的，产于热带的；炎热湿热的",
    "rootHint": "trep = 转向·扭转",
    "accepted": [
      "tropical"
    ]
  },
  {
    "id": "cloze-trep-tropical",
    "type": "cloze",
    "wordIds": [
      "tropical"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The Pacific islands near the equator have a ______ climate where rain falls nearly every afternoon.",
    "requiredPos": "adj",
    "correctWordId": "tropical",
    "options": [
      "tropic",
      "tropical",
      "tropism",
      "trope"
    ]
  },
  {
    "id": "mcq-tropic",
    "type": "meaning-mcq",
    "wordIds": [
      "tropic"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tropic",
    "options": [
      "（修辞）转义，比喻；（叙事）套路，惯用手法",
      "劝勉的，劝诱的；序论性的",
      "回归线；（修辞、诗学）转义，比喻",
      "热带的，产于热带的；炎热湿热的"
    ],
    "optionWordIds": [
      "trope",
      "protreptic",
      "tropic",
      "tropical"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-tropic",
    "type": "spell",
    "wordIds": [
      "tropic"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "回归线；（修辞、诗学）转义，比喻",
    "rootHint": "trep = 转向·扭转",
    "accepted": [
      "tropic"
    ]
  },
  {
    "id": "cloze-trep-tropic",
    "type": "cloze",
    "wordIds": [
      "tropic"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "On the globe, the two dashed ______ mark where the sun turns back north or south.",
    "requiredPos": "n",
    "correctWordId": "tropic",
    "options": [
      "mental",
      "tropical",
      "protreptic",
      "tropic"
    ]
  },
  {
    "id": "mcq-trope",
    "type": "meaning-mcq",
    "wordIds": [
      "trope"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "trope",
    "options": [
      "（修辞）转义，比喻；（叙事）套路，惯用手法",
      "回归线；（修辞、诗学）转义，比喻",
      "劝勉的，劝诱的；序论性的",
      "（生物）向性，趋向性"
    ],
    "optionWordIds": [
      "trope",
      "tropic",
      "protreptic",
      "tropism"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-trope",
    "type": "spell",
    "wordIds": [
      "trope"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（修辞）转义，比喻；（叙事）套路，惯用手法",
    "rootHint": "trep = 转向·扭转",
    "accepted": [
      "trope"
    ]
  },
  {
    "id": "cloze-trep-trope",
    "type": "cloze",
    "wordIds": [
      "trope"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The detective story leans on the old ______ of a friend turning out to be the killer.",
    "requiredPos": "n",
    "correctWordId": "trope",
    "options": [
      "demonstrate",
      "protreptic",
      "trope",
      "tropical"
    ]
  },
  {
    "id": "mcq-tropism",
    "type": "meaning-mcq",
    "wordIds": [
      "tropism"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tropism",
    "options": [
      "（生物）向性，趋向性",
      "热带的，产于热带的；炎热湿热的",
      "（修辞）转义，比喻；（叙事）套路，惯用手法",
      "劝勉的，劝诱的；序论性的"
    ],
    "optionWordIds": [
      "tropism",
      "tropical",
      "trope",
      "protreptic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-tropism",
    "type": "spell",
    "wordIds": [
      "tropism"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（生物）向性，趋向性",
    "rootHint": "trep = 转向·扭转",
    "accepted": [
      "tropism"
    ]
  },
  {
    "id": "cloze-trep-tropism",
    "type": "cloze",
    "wordIds": [
      "tropism"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The bean seedlings on the sill all bent toward the glass, a ______ to the light.",
    "requiredPos": "n",
    "correctWordId": "tropism",
    "options": [
      "tropical",
      "purport",
      "protreptic",
      "tropism"
    ]
  },
  {
    "id": "mcq-protreptic",
    "type": "meaning-mcq",
    "wordIds": [
      "protreptic"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "protreptic",
    "options": [
      "热带的，产于热带的；炎热湿热的",
      "（生物）向性，趋向性",
      "劝勉的，劝诱的；序论性的",
      "回归线；（修辞、诗学）转义，比喻"
    ],
    "optionWordIds": [
      "tropical",
      "tropism",
      "protreptic",
      "tropic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-protreptic",
    "type": "spell",
    "wordIds": [
      "protreptic"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "劝勉的，劝诱的；序论性的",
    "rootHint": "trep = 转向·扭转",
    "accepted": [
      "protreptic"
    ]
  },
  {
    "id": "cloze-trep-protreptic",
    "type": "cloze",
    "wordIds": [
      "protreptic"
    ],
    "rootIds": [
      "trep"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The headmaster gave a(n) ______ address urging the leavers to spend a year teaching abroad.",
    "requiredPos": "adj",
    "correctWordId": "protreptic",
    "options": [
      "tropism",
      "trope",
      "tropic",
      "protreptic"
    ]
  },
  {
    "id": "mm-trep",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "trep"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trep' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "trep",
    "options": [
      "转向·扭转",
      "园圃·庭园",
      "花朵·绽放",
      "硬化·僵硬"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-minor",
    "type": "meaning-mcq",
    "wordIds": [
      "minor"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "minor",
    "options": [
      "较小的，次要的；未成年的",
      "少数，少数群体；未成年（期）",
      "管理，行政；政府，行政部门",
      "极小的，微小的；小写的"
    ],
    "optionWordIds": [
      "minor",
      "minority",
      "administration",
      "minuscule"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-minor",
    "type": "spell",
    "wordIds": [
      "minor"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "较小的，次要的；未成年的",
    "rootHint": "min = 减少·缩小",
    "accepted": [
      "minor"
    ]
  },
  {
    "id": "cloze-min-minor",
    "type": "cloze",
    "wordIds": [
      "minor"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The cracked screen was a ______ glitch compared with the dead battery inside.",
    "requiredPos": "adj",
    "correctWordId": "minor",
    "options": [
      "administer",
      "administration",
      "minor",
      "minority"
    ]
  },
  {
    "id": "mcq-minority",
    "type": "meaning-mcq",
    "wordIds": [
      "minority"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "minority",
    "options": [
      "少数，少数群体；未成年（期）",
      "管理，行政；政府，行政部门",
      "管理，支配；执行，施行；给予（药物、治疗）",
      "极小的，微小的；小写的"
    ],
    "optionWordIds": [
      "minority",
      "administration",
      "administer",
      "minuscule"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-minority",
    "type": "spell",
    "wordIds": [
      "minority"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "少数，少数群体；未成年（期）",
    "rootHint": "min = 减少·缩小",
    "accepted": [
      "minority"
    ]
  },
  {
    "id": "cloze-min-minority",
    "type": "cloze",
    "wordIds": [
      "minority"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Only a small ______ of voters backed the plan to close the local clinic.",
    "requiredPos": "n",
    "correctWordId": "minority",
    "options": [
      "minuscule",
      "minor",
      "administer",
      "minority"
    ]
  },
  {
    "id": "mcq-administer",
    "type": "meaning-mcq",
    "wordIds": [
      "administer"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "administer",
    "options": [
      "较小的，次要的；未成年的",
      "管理，行政；政府，行政部门",
      "极小的，微小的；小写的",
      "管理，支配；执行，施行；给予（药物、治疗）"
    ],
    "optionWordIds": [
      "minor",
      "administration",
      "minuscule",
      "administer"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-administer",
    "type": "spell",
    "wordIds": [
      "administer"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "管理，支配；执行，施行；给予（药物、治疗）",
    "rootHint": "min = 减少·缩小",
    "accepted": [
      "administer"
    ]
  },
  {
    "id": "cloze-min-administer",
    "type": "cloze",
    "wordIds": [
      "administer"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the allergy check, the paramedic ______ the patient with an epinephrine shot on site.",
    "requiredPos": "v",
    "correctWordId": "administer",
    "options": [
      "minor",
      "administration",
      "administer",
      "minuscule"
    ]
  },
  {
    "id": "mcq-administration",
    "type": "meaning-mcq",
    "wordIds": [
      "administration"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "administration",
    "options": [
      "管理，支配；执行，施行；给予（药物、治疗）",
      "管理，行政；政府，行政部门",
      "极小的，微小的；小写的",
      "少数，少数群体；未成年（期）"
    ],
    "optionWordIds": [
      "administer",
      "administration",
      "minuscule",
      "minority"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-administration",
    "type": "spell",
    "wordIds": [
      "administration"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "管理，行政；政府，行政部门",
    "rootHint": "min = 减少·缩小",
    "accepted": [
      "administration"
    ]
  },
  {
    "id": "cloze-min-administration",
    "type": "cloze",
    "wordIds": [
      "administration"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ has posted new rules about where staff may park their cars.",
    "requiredPos": "n",
    "correctWordId": "administration",
    "options": [
      "minuscule",
      "minor",
      "administer",
      "administration"
    ]
  },
  {
    "id": "mcq-minuscule",
    "type": "meaning-mcq",
    "wordIds": [
      "minuscule"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "minuscule",
    "options": [
      "管理，行政；政府，行政部门",
      "极小的，微小的；小写的",
      "管理，支配；执行，施行；给予（药物、治疗）",
      "少数，少数群体；未成年（期）"
    ],
    "optionWordIds": [
      "administration",
      "minuscule",
      "administer",
      "minority"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-minuscule",
    "type": "spell",
    "wordIds": [
      "minuscule"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "极小的，微小的；小写的",
    "rootHint": "min = 减少·缩小",
    "accepted": [
      "minuscule"
    ]
  },
  {
    "id": "cloze-min-minuscule",
    "type": "cloze",
    "wordIds": [
      "minuscule"
    ],
    "rootIds": [
      "min"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The amount of saffron left in the jar was ______, barely enough for one pot of rice.",
    "requiredPos": "adj",
    "correctWordId": "minuscule",
    "options": [
      "administration",
      "minuscule",
      "administer",
      "minority"
    ]
  },
  {
    "id": "mm-min",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "min"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "min",
    "options": [
      "生命·活物",
      "直·正",
      "坚实·立体",
      "减少·缩小"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-imminent",
    "type": "meaning-mcq",
    "wordIds": [
      "imminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "imminent",
    "options": [
      "杰出的，卓越的；著名的",
      "突出；显著；名望，声望",
      "卓越的，出类拔萃的；地位最高的",
      "（坏事）即将发生的，迫近的"
    ],
    "optionWordIds": [
      "eminent",
      "prominence",
      "preeminent",
      "imminent"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-imminent",
    "type": "spell",
    "wordIds": [
      "imminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（坏事）即将发生的，迫近的",
    "rootHint": "min-jut = 突出·耸立",
    "accepted": [
      "imminent"
    ]
  },
  {
    "id": "cloze-min-jut-imminent",
    "type": "cloze",
    "wordIds": [
      "imminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "With the dam cracking at its base, the valley below faced ______ flooding.",
    "requiredPos": "adj",
    "correctWordId": "imminent",
    "options": [
      "imminent",
      "hypothesis",
      "intersperse",
      "prominence"
    ]
  },
  {
    "id": "mcq-prominent",
    "type": "meaning-mcq",
    "wordIds": [
      "prominent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prominent",
    "options": [
      "突出的，凸出的；著名的，杰出的",
      "杰出的，卓越的；著名的",
      "突出；显著；名望，声望",
      "（坏事）即将发生的，迫近的"
    ],
    "optionWordIds": [
      "prominent",
      "eminent",
      "prominence",
      "imminent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-prominent",
    "type": "spell",
    "wordIds": [
      "prominent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "突出的，凸出的；著名的，杰出的",
    "rootHint": "min-jut = 突出·耸立",
    "accepted": [
      "prominent"
    ]
  },
  {
    "id": "cloze-min-jut-prominent",
    "type": "cloze",
    "wordIds": [
      "prominent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The surgeon gave a ______ interview on the evening news about the new heart procedure.",
    "requiredPos": "adj",
    "correctWordId": "prominent",
    "options": [
      "pastor",
      "prominent",
      "monarch",
      "prominence"
    ]
  },
  {
    "id": "mcq-prominence",
    "type": "meaning-mcq",
    "wordIds": [
      "prominence"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prominence",
    "options": [
      "（坏事）即将发生的，迫近的",
      "杰出的，卓越的；著名的",
      "卓越的，出类拔萃的；地位最高的",
      "突出；显著；名望，声望"
    ],
    "optionWordIds": [
      "imminent",
      "eminent",
      "preeminent",
      "prominence"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-prominence",
    "type": "spell",
    "wordIds": [
      "prominence"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "突出；显著；名望，声望",
    "rootHint": "min-jut = 突出·耸立",
    "accepted": [
      "prominence"
    ]
  },
  {
    "id": "cloze-min-jut-prominence",
    "type": "cloze",
    "wordIds": [
      "prominence"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After years of quiet lab work, her research rose to national ______ last autumn.",
    "requiredPos": "n",
    "correctWordId": "prominence",
    "options": [
      "prominent",
      "prominence",
      "imminent",
      "preeminent"
    ]
  },
  {
    "id": "mcq-eminent",
    "type": "meaning-mcq",
    "wordIds": [
      "eminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "eminent",
    "options": [
      "杰出的，卓越的；著名的",
      "（坏事）即将发生的，迫近的",
      "突出；显著；名望，声望",
      "卓越的，出类拔萃的；地位最高的"
    ],
    "optionWordIds": [
      "eminent",
      "imminent",
      "prominence",
      "preeminent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-eminent",
    "type": "spell",
    "wordIds": [
      "eminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "杰出的，卓越的；著名的",
    "rootHint": "min-jut = 突出·耸立",
    "accepted": [
      "eminent"
    ]
  },
  {
    "id": "cloze-min-jut-eminent",
    "type": "cloze",
    "wordIds": [
      "eminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lecture series opened with ______ historians from three different universities.",
    "requiredPos": "adj",
    "correctWordId": "eminent",
    "options": [
      "eminent",
      "removal",
      "prominence",
      "lapse"
    ]
  },
  {
    "id": "mcq-preeminent",
    "type": "meaning-mcq",
    "wordIds": [
      "preeminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "preeminent",
    "options": [
      "突出；显著；名望，声望",
      "卓越的，出类拔萃的；地位最高的",
      "突出的，凸出的；著名的，杰出的",
      "（坏事）即将发生的，迫近的"
    ],
    "optionWordIds": [
      "prominence",
      "preeminent",
      "prominent",
      "imminent"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-preeminent",
    "type": "spell",
    "wordIds": [
      "preeminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "卓越的，出类拔萃的；地位最高的",
    "rootHint": "min-jut = 突出·耸立",
    "accepted": [
      "preeminent"
    ]
  },
  {
    "id": "cloze-min-jut-preeminent",
    "type": "cloze",
    "wordIds": [
      "preeminent"
    ],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The conservatoire is ______ in baroque performance and draws students from across the world.",
    "requiredPos": "adj",
    "correctWordId": "preeminent",
    "options": [
      "oneiromancy",
      "preeminent",
      "mandate",
      "prominence"
    ]
  },
  {
    "id": "mm-min-jut",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "min-jut"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'min-jut' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "min-jut",
    "options": [
      "出生·产生",
      "突出·耸立",
      "胃·腹腔",
      "甄别·分辨"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-duration",
    "type": "meaning-mcq",
    "wordIds": [
      "duration"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "duration",
    "options": [
      "持续时间，期间",
      "耐力，持久力；忍耐力",
      "忍受，忍耐；持久，持续存在",
      "耐用的，持久的；坚固的"
    ],
    "optionWordIds": [
      "duration",
      "endurance",
      "endure",
      "durable"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-duration",
    "type": "spell",
    "wordIds": [
      "duration"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "持续时间，期间",
    "rootHint": "dur = 坚硬·持久",
    "accepted": [
      "duration"
    ]
  },
  {
    "id": "cloze-dur-duration",
    "type": "cloze",
    "wordIds": [
      "duration"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The museum ticket covers entry for the ______ of the whole exhibition season.",
    "requiredPos": "n",
    "correctWordId": "duration",
    "options": [
      "duration",
      "obdurate",
      "endure",
      "durable"
    ]
  },
  {
    "id": "mcq-durable",
    "type": "meaning-mcq",
    "wordIds": [
      "durable"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "durable",
    "options": [
      "耐用的，持久的；坚固的",
      "持续时间，期间",
      "顽固的，执拗不化的；冷酷无情的",
      "忍受，忍耐；持久，持续存在"
    ],
    "optionWordIds": [
      "durable",
      "duration",
      "obdurate",
      "endure"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-durable",
    "type": "spell",
    "wordIds": [
      "durable"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "耐用的，持久的；坚固的",
    "rootHint": "dur = 坚硬·持久",
    "accepted": [
      "durable"
    ]
  },
  {
    "id": "cloze-dur-durable",
    "type": "cloze",
    "wordIds": [
      "durable"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The hiker chose a ______ waterproof jacket for the week of rain ahead.",
    "requiredPos": "adj",
    "correctWordId": "durable",
    "options": [
      "endurance",
      "endure",
      "durable",
      "duration"
    ]
  },
  {
    "id": "mcq-endure",
    "type": "meaning-mcq",
    "wordIds": [
      "endure"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "endure",
    "options": [
      "忍受，忍耐；持久，持续存在",
      "耐力，持久力；忍耐力",
      "耐用的，持久的；坚固的",
      "持续时间，期间"
    ],
    "optionWordIds": [
      "endure",
      "endurance",
      "durable",
      "duration"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-endure",
    "type": "spell",
    "wordIds": [
      "endure"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "忍受，忍耐；持久，持续存在",
    "rootHint": "dur = 坚硬·持久",
    "accepted": [
      "endure"
    ]
  },
  {
    "id": "cloze-dur-endure",
    "type": "cloze",
    "wordIds": [
      "endure"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The miners had to ______ sixteen hours underground after the lift broke down.",
    "requiredPos": "v",
    "correctWordId": "endure",
    "options": [
      "durable",
      "obdurate",
      "endure",
      "endurance"
    ]
  },
  {
    "id": "mcq-endurance",
    "type": "meaning-mcq",
    "wordIds": [
      "endurance"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "endurance",
    "options": [
      "持续时间，期间",
      "顽固的，执拗不化的；冷酷无情的",
      "忍受，忍耐；持久，持续存在",
      "耐力，持久力；忍耐力"
    ],
    "optionWordIds": [
      "duration",
      "obdurate",
      "endure",
      "endurance"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-endurance",
    "type": "spell",
    "wordIds": [
      "endurance"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "耐力，持久力；忍耐力",
    "rootHint": "dur = 坚硬·持久",
    "accepted": [
      "endurance"
    ]
  },
  {
    "id": "cloze-dur-endurance",
    "type": "cloze",
    "wordIds": [
      "endurance"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Cycling across the desert demanded unusual levels of ______ from every rider.",
    "requiredPos": "n",
    "correctWordId": "endurance",
    "options": [
      "durable",
      "obdurate",
      "endure",
      "endurance"
    ]
  },
  {
    "id": "mcq-obdurate",
    "type": "meaning-mcq",
    "wordIds": [
      "obdurate"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "obdurate",
    "options": [
      "持续时间，期间",
      "忍受，忍耐；持久，持续存在",
      "顽固的，执拗不化的；冷酷无情的",
      "耐用的，持久的；坚固的"
    ],
    "optionWordIds": [
      "duration",
      "endure",
      "obdurate",
      "durable"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-obdurate",
    "type": "spell",
    "wordIds": [
      "obdurate"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "顽固的，执拗不化的；冷酷无情的",
    "rootHint": "dur = 坚硬·持久",
    "accepted": [
      "obdurate"
    ]
  },
  {
    "id": "cloze-dur-obdurate",
    "type": "cloze",
    "wordIds": [
      "obdurate"
    ],
    "rootIds": [
      "dur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The landlord stayed ______ and would not sign even the revised contract.",
    "requiredPos": "adj",
    "correctWordId": "obdurate",
    "options": [
      "duration",
      "endure",
      "endurance",
      "obdurate"
    ]
  },
  {
    "id": "mm-dur",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "dur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dur' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dur",
    "options": [
      "背脊·背面",
      "其他·异己",
      "坚硬·持久",
      "停留·恒在"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-miscellaneous",
    "type": "meaning-mcq",
    "wordIds": [
      "miscellaneous"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "miscellaneous",
    "options": [
      "各种各样的，混杂的；杂项的",
      "滥交的；不加选择的，杂乱的",
      "混合，掺和；混合物，掺入物",
      "混合物，杂集；杂记，杂录"
    ],
    "optionWordIds": [
      "miscellaneous",
      "promiscuous",
      "admixture",
      "miscellany"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-miscellaneous",
    "type": "spell",
    "wordIds": [
      "miscellaneous"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "各种各样的，混杂的；杂项的",
    "rootHint": "misc = 混合·掺杂",
    "accepted": [
      "miscellaneous"
    ]
  },
  {
    "id": "cloze-misc-miscellaneous",
    "type": "cloze",
    "wordIds": [
      "miscellaneous"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The garage shelf holds a ______ assortment of rope, paint tins, and old tools.",
    "requiredPos": "adj",
    "correctWordId": "miscellaneous",
    "options": [
      "admixture",
      "miscellany",
      "miscellaneous",
      "meddle"
    ]
  },
  {
    "id": "mcq-miscellany",
    "type": "meaning-mcq",
    "wordIds": [
      "miscellany"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "miscellany",
    "options": [
      "混合，掺和；混合物，掺入物",
      "各种各样的，混杂的；杂项的",
      "混合物，杂集；杂记，杂录",
      "干涉，管闲事；乱动，瞎摆弄"
    ],
    "optionWordIds": [
      "admixture",
      "miscellaneous",
      "miscellany",
      "meddle"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-miscellany",
    "type": "spell",
    "wordIds": [
      "miscellany"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "混合物，杂集；杂记，杂录",
    "rootHint": "misc = 混合·掺杂",
    "accepted": [
      "miscellany"
    ]
  },
  {
    "id": "cloze-misc-miscellany",
    "type": "cloze",
    "wordIds": [
      "miscellany"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The editor assembled a ______ of short stories, recipes, and travel notes for the holiday issue.",
    "requiredPos": "n",
    "correctWordId": "miscellany",
    "options": [
      "miscellany",
      "meddle",
      "promiscuous",
      "miscellaneous"
    ]
  },
  {
    "id": "mcq-promiscuous",
    "type": "meaning-mcq",
    "wordIds": [
      "promiscuous"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "promiscuous",
    "options": [
      "混合，掺和；混合物，掺入物",
      "干涉，管闲事；乱动，瞎摆弄",
      "滥交的；不加选择的，杂乱的",
      "各种各样的，混杂的；杂项的"
    ],
    "optionWordIds": [
      "admixture",
      "meddle",
      "promiscuous",
      "miscellaneous"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-promiscuous",
    "type": "spell",
    "wordIds": [
      "promiscuous"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "滥交的；不加选择的，杂乱的",
    "rootHint": "misc = 混合·掺杂",
    "accepted": [
      "promiscuous"
    ]
  },
  {
    "id": "cloze-misc-promiscuous",
    "type": "cloze",
    "wordIds": [
      "promiscuous"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The charity accepted donations in a ______ fashion, from bicycles to broken furniture.",
    "requiredPos": "adj",
    "correctWordId": "promiscuous",
    "options": [
      "admixture",
      "meddle",
      "miscellany",
      "promiscuous"
    ]
  },
  {
    "id": "mcq-admixture",
    "type": "meaning-mcq",
    "wordIds": [
      "admixture"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "admixture",
    "options": [
      "混合物，杂集；杂记，杂录",
      "滥交的；不加选择的，杂乱的",
      "混合，掺和；混合物，掺入物",
      "干涉，管闲事；乱动，瞎摆弄"
    ],
    "optionWordIds": [
      "miscellany",
      "promiscuous",
      "admixture",
      "meddle"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-admixture",
    "type": "spell",
    "wordIds": [
      "admixture"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "混合，掺和；混合物，掺入物",
    "rootHint": "misc = 混合·掺杂",
    "accepted": [
      "admixture"
    ]
  },
  {
    "id": "cloze-misc-admixture",
    "type": "cloze",
    "wordIds": [
      "admixture"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The potter's glaze is an ______ of quartz, feldspar, and wood ash.",
    "requiredPos": "n",
    "correctWordId": "admixture",
    "options": [
      "miscellaneous",
      "meddle",
      "admixture",
      "promiscuous"
    ]
  },
  {
    "id": "mcq-meddle",
    "type": "meaning-mcq",
    "wordIds": [
      "meddle"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "meddle",
    "options": [
      "滥交的；不加选择的，杂乱的",
      "混合，掺和；混合物，掺入物",
      "各种各样的，混杂的；杂项的",
      "干涉，管闲事；乱动，瞎摆弄"
    ],
    "optionWordIds": [
      "promiscuous",
      "admixture",
      "miscellaneous",
      "meddle"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-meddle",
    "type": "spell",
    "wordIds": [
      "meddle"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "干涉，管闲事；乱动，瞎摆弄",
    "rootHint": "misc = 混合·掺杂",
    "accepted": [
      "meddle"
    ]
  },
  {
    "id": "cloze-misc-meddle",
    "type": "cloze",
    "wordIds": [
      "meddle"
    ],
    "rootIds": [
      "misc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new manager was told not to ______ with the schedule that the team had already agreed on.",
    "requiredPos": "v",
    "correctWordId": "meddle",
    "options": [
      "miscellany",
      "meddle",
      "promiscuous",
      "miscellaneous"
    ]
  },
  {
    "id": "mm-misc",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "misc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misc' group-39"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "misc",
    "options": [
      "混合·掺杂",
      "减少·缩小",
      "握住·守住",
      "心脏·心"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-trep-tropical",
    "translation": "赤道附近的太平洋岛屿属于热带气候，几乎每天下午都会下雨。",
    "explanation": "The Pacific islands near the equator have a ______ climate 中空位是 climate(气候) 之前的定语，与 near the equator(靠近赤道) 构成地理—气候对应：赤道附近、终年炎热的气候；tropic-(τροπικός「of or pertaining to a turn」< τρέπω「to turn」，太阳折返所圈之地) + -al(-ālis 形容词尾) 即“属于太阳折返所圈之地的”，故选 tropical；tropic 是名词、trope 是名词、tropism 是名词、protreptic 是形容词但指“劝勉的”，词性与语义都不合 climate 之前的定语位（气候不能“劝勉的”）。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-trep-tropic",
    "translation": "地球仪上，那两条虚线纬度标记着太阳折返回北或返回南的位置。",
    "explanation": "the two dashed ______ mark where the sun turns back 中空位是 dashes(虚线) 位置、被 latitude(纬度) 语义限定的名词，语义是“太阳折返之处的纬度线”；trop-(τροπή「turn; solstice」< τρέπω「to turn」，太阳到此折返) + -ic(-icus 名词尾) 即“太阳转向折回的纬度线”，故选 tropic；tropical / protreptic 是形容词、trope 是名词但指“修辞转义”、tropism 是名词但指“生物向性”，词性上 tropical 与 protreptic 不合 lines 之后的名词位，trope 与 tropism 语义不合太阳折返的地理语境。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-trep-trope",
    "translation": "这部侦探小说依赖那个老套的叙事手法：朋友竟是凶手。",
    "explanation": "the old ______ of a friend turning out to be the killer 中空位被 old(老套的) 与 of a friend turning out to be the killer 修饰，语义是“反复出现、已成惯例的叙事套路”；trop-(τρόπος「a turn; a manner, style」< τρέπω「to turn」，词义转向→修辞转义) + -e(拉丁 tropus 名词尾) 即“转向而成的惯常说法/套路”，故选 trope；tropical / protreptic 是形容词、tropism 是名词但指“生物向性”、tropic 是名词但指“回归线”，词性上两个形容词不合 of 之后的名词位，tropism 与 tropic 语义不合文学叙事语境。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-trep-tropism",
    "translation": "窗台上的豆苗全都弯向玻璃一侧，这是对光作出的反应。",
    "explanation": "The bean seedlings … bent toward the glass, a ______ to the light 中空位与 seedlings(幼苗)、bent toward the glass(弯向玻璃)、to the light(对光) 共同框定：植物定向生长的反应；trop-(τρόπος「a turn」< τρέπω「to turn」，-tropism = growth towards; movement, turning) + -ism(行为、过程名词尾) 即“向某刺激转向生长的过程”，故选 tropism；tropical / protreptic 是形容词、trope 是名词但指“叙事套路”、tropic 是名词但指“回归线”，词性上两个形容词不合 responding 之后补出的名词位，trope 与 tropic 语义不合植物向光生长的语境。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-trep-protreptic",
    "translation": "校长作了一番劝勉的讲话，鼓励毕业生去国外教一年书。",
    "explanation": "a(n) ______ address urging the leavers 中空位是 address(讲话) 之前的定语，由 urging(劝勉、敦促) 同义强化：一场旨在把人劝得转向行动的讲话；pro-(πρό 向前) + trept-(προτρέπω「to urge on」< πρό + τρέπω「to turn」) + -ic(-icus 形容词尾) 即“旨在把人劝得转过来的”，故选 protreptic；tropic / trope / tropism 是名词、词性不合 address 之前的形容词位，tropical 虽是形容词但指“热带的”，与 urging 的劝勉语义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-minor",
    "translation": "与里面那块报废的电池相比，屏幕裂纹只是个小毛病。",
    "explanation": "The cracked screen was a ______ glitch compared with the dead battery 中空位是 glitch(毛病) 之前的形容词，与 compared with the dead battery 构成大小对比：相对大问题而言是小问题；minor-(拉丁比较级 minor「lesser」< PIE *mey-「small」) + -or(-ior 比较级词尾) 即“更小一等的”，故选 minor；minority / administration 是名词、minuscule 是形容词但修饰“小到可忽略的量”、administer 是动词，词性上两个名词与动词不合 glitch 之前的形容词位，minuscule 作定语时强调“极小、微不足道”，与 “a ______ glitch” 的常规搭配不合（不说 a minuscule glitch）。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-minority",
    "translation": "只有少数选民支持关闭当地诊所的计划。",
    "explanation": "Only a small ______ of voters backed the plan 中空位是 a small … of voters 结构里的名词，语义是“选民中较少的一方”；minor-(minor「lesser」词干，minōritās) + -ity(-itās 抽象名词尾) 即“人数缩小的那一方”，故选 minority（a small minority of voters 是固定搭配）；minor / minuscule 是形容词、administer 是动词，词性不合 a small 之后的名词位，administration 是名词但指“管理、行政机关”，不能填进 “a small ______ of voters” 表示“部分选民”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-administer",
    "translation": "做完过敏检查后，急救员当场给病人注射了一针肾上腺素。",
    "explanation": "the paramedic ______ the patient with an epinephrine shot 中空位要求一个“把药用到病人身上”的及物动词（epinephrine shot 是药物，急救语境）；ad-(朝向) + ministr-(minister「servant」词干，替人操办照料) + -er(-āre 动词尾) 即“让照料者把药办上”，故选 administer（administer an injection 是固定搭配）；minor / minority / minuscule 是形容词或名词，词性不合 the paramedic 之后的动词位，administration 是名词、不能带 the patient 作宾语执行打针动作。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-administration",
    "translation": "行政部门公布了关于员工停车地点的新规定。",
    "explanation": "The ______ has posted new rules 中空位是句子主语、单数，语义是“发出规定的机构”；ad-(朝向) + ministr-(minister「servant」词干) + -ation(-ātiō 名词尾) 即“操办照料的那套班子”，故选 administration（the administration 指行政部门，与 posted new rules 的机构行为契合）；minor / minuscule 是形容词、administer 是动词，词性不合主语位的名词要求，minority 是名词但指“少数群体”，不会以单数机构身份发布规定。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-minuscule",
    "translation": "罐子里剩下的藏红花少得可怜，几乎不够煮一锅饭。",
    "explanation": "The amount of saffron left … was ______, barely enough for one pot of rice 中空位在 was 之后作表语，被 barely enough(几乎不够) 释义强化：量小到可忽略；minuscul-(拉丁 minusculus「rather less, rather small」< minus + -culus 小化后缀) + -e(拉丁词尾) 即“少上再小化”，故选 minuscule（a minuscule amount 是固定搭配）；minor 是形容词但指“次要的、较小的”，不用于修饰 saffron 的绝对分量，minority / administration 是名词、词性不合 was 之后的表语位，administer 是动词，不能作 amount 的表语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-jut-imminent",
    "translation": "水坝底部出现裂缝，下面的山谷面临迫在眉睫的洪水。",
    "explanation": "the valley below faced ______ flooding 中空位是 flooding(洪水) 之前的定语，与 the dam cracking at its base(水坝底部开裂) 构成因果：危险已经悬在头顶、随时落下；im-(in-「upon」在…之上) + minent-(imminēre「to overhang」< mineō「to project, overhang」的现在分词词干) + -ent(-ēns 现在分词形容词尾) 即“正高悬压将下来的”，故选 imminent；prominent / eminent / preeminent 是形容词但指“杰出的、突出的”，不能修饰 flooding 表示“即将发生的”，prominence 是名词、词性不合 flooding 之前的形容词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-jut-prominent",
    "translation": "这位外科医生就那项新的心脏手术在晚间新闻上作了重要访谈。",
    "explanation": "gave a ______ interview on the evening news 中空位是 interview(访谈) 之前的定语，on the evening news(晚间新闻) 暗示受访谈者是“被媒体请到镜头前的名人”；pro-(prō 向前) + minent-(prōmineō「to jut out, to project」< prō + mineō 的现在分词词干) + -ent(-ēns 现在分词形容词尾) 即“向前顶出、引人注目的”，故选 prominent（a prominent interview 指“重要人物的访谈”，是新闻常用语）；prominence 是名词、词性不合 a 之后的定语位，eminent / preeminent 虽是形容词但修饰“人”而非“访谈”，imminent 是形容词但指“坏事迫近”，与晚间新闻的名人访谈语义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-jut-prominence",
    "translation": "多年的实验室默默耕耘之后，她的研究于去年秋天声名鹊起，举国瞩目。",
    "explanation": "her research rose to national ______ 中空位是 rose to 之后、national 修饰的名词，语义是“上升到全国性的高度”，rose to prominence 是固定搭配；pro-(向前) + minenc-(拉丁 prominentia，prominent 的名词词干) + -e(-entia 抽象名词尾) 即“向前顶出的状态与名声”，故选 prominence；prominent / imminent / eminent / preeminent 是形容词，词性不合 rose to 之后的名词位，不能说 rose to national prominent。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-jut-eminent",
    "translation": "该系列讲座由来自三所不同大学的杰出历史学家开场。",
    "explanation": "The lecture series opened with ______ historians from three different universities 中空位是 historians(历史学家) 之前的定语，与 three different universities(三所大学) 共同框定：受邀请讲学的资深学者；e-(ex-「out of」向外) + minent-(ēmineō「to project, protrude」< ex- + mineō 的现在分词词干) + -ent(-ēns 现在分词形容词尾) 即“向外立出、杰出的”，故选 eminent（an eminent historian 是学术场合高频搭配）；prominence 是名词、词性不合 historians 之前的形容词位，imminent 是形容词但指“坏事迫近”、不能形容 historians，prominent 虽可修饰人但“显眼”不如“杰出”贴合大学讲座的受邀学者，preeminent 指“首屈一指”、语气过强，三所大学的学者不必是全领域第一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-min-jut-preeminent",
    "translation": "这所音乐学院在巴洛克演奏领域首屈一指，吸引着世界各地的学生。",
    "explanation": "The conservatoire is ______ in baroque performance 中空位在 is 之后作表语，由 in baroque performance(在巴洛克演奏领域) 界定范围，draws students from across the world(吸引全球学生) 印证其顶尖地位；pre-(prae-「before」在…之前、超过) + eminent-(ēmineō 向外突出) + -ent(-ēns 现在分词形容词尾) 即“立在所有突出者之前的”，故选 preeminent（is preeminent in the field 是固定搭配）；prominence 是名词、词性不合 is 之后的表语位，prominent / eminent 虽是形容词但分别是“显眼的”“杰出的”，都可作表语，然而 draw students from across the world 与 conservatoire 的世界级声誉要求“最高级”，eminent 的“杰出”与 prominent 的“显眼”都达不到“首屈一指”的程度，imminent 指坏事迫近、语义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-dur-duration",
    "translation": "这张博物馆门票在整个展览季期间都有效。",
    "explanation": "The museum ticket covers entry for the ______ of the whole exhibition season 中空位是 for 之后、of the whole exhibition season 修饰的名词，语义是“贯穿整个展览季的时间长度”；dur-(dūrō「to harden, to make hard」硬撑得住) + -ation(-ātiō 状态抽象名词尾) 即“硬撑着持续下去的状态”，故选 duration（for the duration of 是固定搭配）；durable 是形容词、endure 是动词，词性不合 for 之后的名词位，endurance 是名词但指“耐力”，obdurate 是形容词，都不能与 for … of the season 搭配表示时间长度。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-dur-durable",
    "translation": "徒步者为接下来一周的雨天挑了一件耐用的防水夹克。",
    "explanation": "a ______ waterproof jacket for the week of rain ahead 中空位是 waterproof jacket(防水夹克) 之前的定语，与 for the week of rain(一周的雨) 构成耐用性要求：经得起连日雨水冲刷；dur-(dūrō「to harden」，dūrābilis「lasting, permanent」) + -able(-ābilis 能够…的) 即“能够硬得住、撑得下去的”，故选 durable（a durable waterproof jacket 是户外用品常见宣传语）；duration / endurance 是名词、obdurate 是形容词但指“人顽固的”，词性上两个名词不合 jacket 之前的形容词位，obdurate 语义不合衣物，endure 是动词，不能作 jacket 的定语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-dur-endure",
    "translation": "电梯瘫痪后，矿工们不得不在井下忍受十六个小时。",
    "explanation": "The miners had to ______ sixteen hours underground 中空位在 had to 之后、不带宾语，要求一个不及物或接时长作状语的动词，语义是“硬撑着熬过这十六小时”；en-(in-「into」使处于) + dur-(indūrō「to make hard」使变硬) + -e(-āre 动词尾) 即“把自己变硬、硬撑下去”，故选 endure；duration 是名词、词性不合 had to 之后的动词位，durable / obdurate 是形容词，endurance 是名词，都不能构成“had to ______ sixteen hours”的动词结构。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-dur-endurance",
    "translation": "穿越沙漠的骑行对每位车手都提出了非同寻常的耐力要求。",
    "explanation": "Cycling across the desert demanded unusual levels of ______ from every rider 中空位是 unusual levels of 之后的名词，与 cycling across the desert(穿越沙漠骑行) 构成“运动—体能”对应；en-(in- 使处于) + dur-(indūrō 硬撑的词干) + -ance(-antia 抽象名词尾) 即“硬撑下去的能力”，故选 endurance（levels of endurance 耐力水平是固定搭配）；durable / obdurate 是形容词、endure 是动词，词性不合 levels of 之后的名词位，duration 是名词但指“持续时间”、不能说“unusual levels of duration”，且与 desert cycling 的体能语境不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-dur-obdurate",
    "translation": "房东顽固不化，连修订后的合同也不肯签。",
    "explanation": "The landlord stayed ______ and would not sign even the revised contract 中空位在 stayed 之后作表语，与 would not sign even the revised contract(连修订后的合同都不签) 构成态度印证：对一切让步都无动于衷；ob-(ob-「against」对着、逆着) + dur-(dūrō「to harden」使变硬) + -ate(-ātus 过去分词形容词尾) 即“对着劝说也硬成一块的”，故选 obdurate；duration / endurance 是名词、词性不合 stayed 之后的表语位，durable 虽是形容词但指“物品耐用”，不能形容房东的态度，endure 是动词，不能作 stayed 的表语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-misc-miscellaneous",
    "translation": "车库架子上放着绳索、油漆罐和旧工具等各种各样的东西。",
    "explanation": "The garage shelf holds a ______ assortment of rope, paint tins, and old tools 中空位是 assortment(杂集) 之前的定语，rope, paint tins, and old tools(绳索、油漆罐、旧工具) 列举了互不相干的三类物品；miscell-(拉丁 miscellus「mixed」< misceō「to mix」) + -aneous(-āneus 形容词尾) 即“被混在一处、种类不一的”，故选 miscellaneous（a miscellaneous assortment 是常见搭配）；miscellany / admixture 是名词、词性不合 assortment 之前的形容词位，promiscuous 是形容词但含“不加选择”的贬义、用于慈善捐赠或人际关系，不用于车库物品的中性罗列，meddle 是动词，不能作 assortment 的定语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-misc-miscellany",
    "translation": "编辑为假日专号编选了一辑短篇小说、菜谱和游记。",
    "explanation": "The editor assembled a ______ of short stories, recipes, and travel notes 中空位是 a … of 结构里的名词，语义是“汇编成的一集”；miscell-(miscellus「mixed」< misceō「to mix」，拉丁 miscellānea) + -any(-ānea 抽象名词尾) 即“混装成集的东西”，故选 miscellany（a miscellany of 是固定搭配）；miscellaneous 是形容词、meddle 是动词，词性不合 a 之后的名词位，promiscuous 是形容词，不能作 assembled 的宾语中心语，admixture 是名词但指“掺入物”，与 editor assembled（编辑汇编文稿）的语义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-misc-promiscuous",
    "translation": "这家慈善机构来者不拒地接收捐赠，从自行车到破旧家具都收。",
    "explanation": "The charity accepted donations in a ______ fashion, from bicycles to broken furniture 中空位是 in a … fashion 结构里的形容词，from bicycles to broken furniture(从自行车到破家具) 印证“不分类别、一股脑全收”；pro-(prō「forth」一股脑) + miscu-(prōmiscuus「mixed, not separated」= prō + misceō) + -ous(-uus 形容词尾) 即“不分对象混作一团的”，故选 promiscuous（in a promiscuous fashion 不加分辨地）；miscellaneous 是形容词但指“种类混杂”、是中性描述，而本句 in a … fashion 要求“接收方式不加筛选”，promiscuous 的“不加选择”更贴合，miscellany / admixture 是名词、词性不合 fashion 之前的形容词位，meddle 是动词，不能作 fashion 的定语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-misc-admixture",
    "translation": "陶工的釉料是石英、长石和木灰的混合物。",
    "explanation": "The potter's glaze is an ______ of quartz, feldspar, and wood ash 中空位是 is 之后、an … of 结构里的名词，与 quartz, feldspar, and wood ash(石英、长石、木灰) 构成“多成分混合”的材料语境；ad-(ad-「to」加到…上) + mixt-(拉丁 admixtus，admisceō「to mix in」的过去分词词干) + -ure(-ūra 行为与结果名词尾) 即“加进去混成的那部分”，故选 admixture（an admixture of 是材料科学常见搭配）；miscellaneous 是形容词、meddle 是动词，词性不合 is 之后的名词位，miscellany 是名词但指“文集、杂集”，不能指釉料的材料成分，promiscuous 是形容词，不能作 glaze 的表语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "questionId": "cloze-misc-meddle",
    "translation": "有人告诫这位新经理，不要插手团队已经商定好的排班表。",
    "explanation": "The new manager was told not to ______ with the schedule that the team had already agreed on 中空位在 not to 之后、带 with the schedule 作宾语，要求一个及物动词原形，语义是“插手、乱动已经定好的东西”；medl-(古法语 medler「to mix」< 晚期拉丁 misculāre < misceō「to mix」) + -e(-ulāre 频繁变动词尾) 即“反复往别人的事里插一手”，故选 meddle（meddle with 是固定搭配，指“乱动、瞎摆弄”）；miscellaneous / promiscuous 是形容词、miscellany / admixture 是名词，词性都不合 not to 之后的动词位，四个候选都不能与 with the schedule 构成“插手排班表”的动宾结构。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "trep",
    "senses": [
      {
        "sense": "太阳折返之域",
        "gloss": "τροπικός「of or pertaining to a turn」< τροπή「solstice」< τρέπω",
        "hook": "赤道机场下机，热浪像掀开的蒸笼盖",
        "words": [
          "tropical",
          "tropic"
        ]
      },
      {
        "sense": "语义转向的说法",
        "gloss": "τρόπος「a turn; a trope or figure of speech」< τρέπω",
        "hook": "侦探小说结尾又是“最信任的朋友才是凶手”",
        "words": [
          "trope"
        ]
      },
      {
        "sense": "身体转向生长",
        "gloss": "-tropism「growth towards; movement, turning」< tropus < τρόπος",
        "hook": "窗台豆苗全都歪向玻璃追光",
        "words": [
          "tropism"
        ]
      },
      {
        "sense": "把人劝得转过来",
        "gloss": "προτρέπω「to urge on」= πρό + τρέπω",
        "hook": "校长不报数据，只讲“去支教一年”",
        "words": [
          "protreptic"
        ]
      }
    ],
    "memoryHook": "τρέπω「转向·扭转」：太阳到 tropic(回归线) 折返、脚下是 tropical(热带) 的土地，词义从本义 trope(转义) 出发、植物靠 tropism(向性) 转身追光，最后 protreptic(劝勉的) 把人劝得 turn 过来——五词都在做同一件事：转一个弯。",
    "analogies": [
      "tropical 与 tropic 是“转向”的地理双生：tropic 是“太阳折返的那条线”（名词），tropical 是“那条线圈住的土地与气候”（形容词），一线一地。",
      "trope 与 tropism 共享 trop-：trope 是“词义转向”（修辞），tropism 是“身体转向生长”（生物），一个在语言里转，一个在植物里转。",
      "protreptic 是 trop- 的“劝转”义：πρό 向前 + τρέπω 转向 = 把人从现状转到应行之道，是本根唯一带前缀的词。",
      "与已落盘 treph（τρέφω 哺育·生长）分家：本组 trep 来自 τρέπω「转向」，trope/tropism 的 -trop- 与 atrophy/trophic 的 -troph- 词源不同，不互列 cognates。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "rootId": "min",
    "senses": [
      {
        "sense": "更小一等的",
        "gloss": "minor「lesser」比较级 < PIE *mey-「small」",
        "hook": "两盒草莓里你拿起小的那盒说“这个就行”",
        "words": [
          "minor"
        ]
      },
      {
        "sense": "人数缩小的一方",
        "gloss": "minōritās < minor + -itās",
        "hook": "班里四十人只有三人选天文社",
        "words": [
          "minority"
        ]
      },
      {
        "sense": "让较小者去操办",
        "gloss": "administrāre = ad + ministrāre；minister「servant」< minor 的仆从义派生",
        "hook": "护士核对腕带后把药推进输液管",
        "words": [
          "administer"
        ]
      },
      {
        "sense": "操办照料的班子",
        "gloss": "administrātiō = administrāre + -ātiō",
        "hook": "大学官网“Contact Administration”永远转接三次电话",
        "words": [
          "administration"
        ]
      },
      {
        "sense": "少上再小化",
        "gloss": "minusculus「rather small」= minus + -culus",
        "hook": "海关免责条款印得比蚂蚁还小，要拿放大镜看",
        "words": [
          "minuscule"
        ]
      }
    ],
    "memoryHook": "minor / minus「减少·缩小」：东西要 minor(小一点)，人占 minority(少数一方)，事交给“较小者” minister 去 administer(操办)，机关是 administration(行政部门)，小到极点叫 minuscule(极小的)——五词都在做同一件事：往小里缩。核心反直觉点：minister/administer 的“管理”来自“较小者、仆从”，min- 的“小”既能说尺寸，也能说地位。",
    "analogies": [
      "minor 与 minority 共享 minor-：minor 是“一个东西更小”（形容词），minority 是“人少的一方”（名词），一物一人，都往小里算。",
      "administer 与 administration 是同一条“较小者操办”链的动词与名词：administer 是动作（操办、打针），administration 是总称与机构（行政、行政部门）。",
      "administer 与 minor 的连接靠 minister：minister 字面是“较小者、仆从”（master 之下的人），minister → administrāre 才有了“管理”——这是本根最反直觉也最有教学价值的一跳。",
      "minuscule 与 minority 的反义对照：minority 与 majority 相对，minuscule 与 enormous 相对——min- 的“小”在两处分别以“人数”和“程度”出现。",
      "同形异义红线：本族 min- 全部回指 minor/minus「减少·缩小」，与 min-jut 的 mineo「突出·耸立」异源——imminent/prominent 的 -min- 是“耸立”，不是“缩小”，两族 lemma 不互串、cognates 不互列。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "rootId": "min-jut",
    "senses": [
      {
        "sense": "悬在头顶的",
        "gloss": "imminēre = in- + mineō「to overhang」",
        "hook": "乌云压到塔吊顶端还没落雨，预警已发",
        "words": [
          "imminent"
        ]
      },
      {
        "sense": "向前顶出的",
        "gloss": "prōmineō = prō + mineō「to jut out, to project」",
        "hook": "会议室里只有她敢把反对意见拍在桌上",
        "words": [
          "prominent"
        ]
      },
      {
        "sense": "顶出的状态与名声",
        "gloss": "prominentia「突出」→ prominence",
        "hook": "山谷对面那块红岩壁在青灰山体里格外扎眼",
        "words": [
          "prominence"
        ]
      },
      {
        "sense": "向外立出的",
        "gloss": "ēmineō = ex- + mineō「to project, protrude」",
        "hook": "学术会议上全场起立鼓掌的那位老人",
        "words": [
          "eminent"
        ]
      },
      {
        "sense": "立在众人之前的",
        "gloss": "praeēmineō = prae- + ēmineō「to stand out, excel」",
        "hook": "马拉松冠军比第二名早到整整两分钟",
        "words": [
          "preeminent"
        ]
      }
    ],
    "memoryHook": "mineo「突出·耸立」：坏事 imminent(悬在头顶) 要来，人靠 prominent(向前突出) 被看见，名声成了 prominence(声望)，业内 eminent(向外立出) 即杰出，再加 pre- 就是 preeminent(立在众人之前·首屈一指)——五词都在做同一件事：往高处、往外处立。",
    "analogies": [
      "imminent 与 eminent 是本根最易混的一对：im-「upon」悬在头顶 = 迫近的（多指坏事），e-/ex-「out」向外立出 = 杰出的（指人），一上一下、一危一誉。",
      "prominent、eminent、preeminent 是 mineo 的三级台阶：prominent（显眼）→ eminent（杰出）→ preeminent（最杰出），顶出的高度逐级抬升。",
      "prominent 与 prominence 是同一条“向前顶出”链的形容词与名词：前者修饰人或特征，后者是状态与名声（rise to prominence）。",
      "imminent 与 prominence 的对比：imminent 的 min- 是“悬空压下”，prominence 的 min- 是“向上顶出”，同出 mineo 却方向相反——“突出”既是耸立也是悬垂。",
      "同形异义红线（本组核点）：本族全部回指 mineo「突出·耸立」，与 min 的 minor/minus「减少·缩小」异源——minor/minority/minuscule 的 min- 是“缩小”，imminent/prominent 的 min- 是“立出”，共享机械池 35 按台账归家，两族 lemma 不互串、cognates 互不引用。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "rootId": "dur",
    "senses": [
      {
        "sense": "撑住的时间",
        "gloss": "dūrātiō < dūrō「to harden」",
        "hook": "票根上印着“片长 148 分钟”",
        "words": [
          "duration"
        ]
      },
      {
        "sense": "硬得住的物",
        "gloss": "dūrābilis「lasting, permanent」= dūrō + -ābilis",
        "hook": "穿了八年的登山靴鞋底还没磨穿",
        "words": [
          "durable"
        ]
      },
      {
        "sense": "把自己变硬",
        "gloss": "indūrō「to make hard」= in- + dūrō",
        "hook": "暴雨里用身体护住帐篷门帘，冻得发抖仍不松手",
        "words": [
          "endure"
        ]
      },
      {
        "sense": "硬撑的能力",
        "gloss": "endurance < endure + -ance",
        "hook": "马拉松最后五公里双腿灌铅仍机械迈步",
        "words": [
          "endurance"
        ]
      },
      {
        "sense": "硬成一块的人",
        "gloss": "obdūrātus「hardened」= ob- + dūrō",
        "hook": "全村轮番劝他签字，他坐在门槛上一言不发",
        "words": [
          "obdurate"
        ]
      }
    ],
    "memoryHook": "durus / durare「坚硬·持久」：撑住的时间是 duration(持续时间)，硬得住的物叫 durable(耐用的)，人把自己变硬就 endure(忍受)，硬撑的能力叫 endurance(耐力)，对着劝也硬成一块是 obdurate(顽固的)——五词都在做同一件事：硬住、撑住。",
    "analogies": [
      "duration 与 durable 是 dur- 的“时间”与“物性”两面：duration 说“撑了多久”，durable 说“能撑多久”，一计时一计寿。",
      "endure 与 endurance 是同一条“把自己变硬”链的动词与名词：endure 是动作（忍受、撑住），endurance 是能力（耐力）。",
      "durable 与 obdurate 是 dur- 的明暗两面：durable 是褒义“耐用的”，obdurate 是贬义“顽固的”，同一个“硬”，物硬是优点、人心硬是缺点。",
      "endure 与 obdurate 的对照：endure 是“自己变硬去扛”，obdurate 是“对别人硬到不听”，一内一外，都从 dūrō「使变硬」出发。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  },
  {
    "rootId": "misc",
    "senses": [
      {
        "sense": "混在一处的种类",
        "gloss": "miscellus「mixed」< misceō + -āneus",
        "hook": "搬家纸箱上写着“杂项”：充电线、旧电池、没钥匙的锁",
        "words": [
          "miscellaneous"
        ]
      },
      {
        "sense": "混装成的集子",
        "gloss": "miscellānea < miscellus「mixed」",
        "hook": "旧书店里诗歌、菜谱、游记订在一起的杂集",
        "words": [
          "miscellany"
        ]
      },
      {
        "sense": "不分对象地混",
        "gloss": "prōmiscuus「mixed, not separated」= prō + misceō",
        "hook": "自助餐台上甜的咸的堆成小山",
        "words": [
          "promiscuous"
        ]
      },
      {
        "sense": "加进去混成的那部分",
        "gloss": "admixtūra < admisceō「to mix in」= ad + misceō",
        "hook": "调酒师往基酒里滴了两滴苦精",
        "words": [
          "admixture"
        ]
      },
      {
        "sense": "反复插手搅混",
        "gloss": "medlen < mesler < misculāre < misceō「to mix」",
        "hook": "你妈不敲门进你房间，把理好的桌面翻了个底朝天",
        "words": [
          "meddle"
        ]
      }
    ],
    "memoryHook": "misceo / mixtus「混合·掺杂」：东西 miscellaneous(各种各样的) 就装成一册 miscellany(杂集)，不分对象 promiscuous(不加选择地) 全混进来，多出来的那部分是 admixture(掺入物)，往别人的事里插手就是 meddle(干涉)——五词都在做同一件事：往一块儿混。日常“mix”就是这个词根的直系后代。",
    "analogies": [
      "miscellaneous 与 miscellany 是同一条“混装”链的形容词与名词：miscellaneous 是“混杂的”（修饰物品与费用），miscellany 是“混装成的集子”（文集、杂拌）。",
      "promiscuous 与 miscellaneous 都说“混”，但评价不同：miscellaneous 是中性“种类混杂”，promiscuous 是贬义“不加筛选地混”。",
      "admixture 与 miscellany 的“混”层次不同：admixture 是“掺进来的那一小部分”（材料科学），miscellany 是“汇编成的一整集”（文学），一微一宏。",
      "meddle 是 misc- 的动作代表：把 mix 用在人际关系上就变成“插手搅和”——meddle in（干涉事务）与 meddle with（乱动物品）两条搭配正好对应“人际”与“物品”两层。",
      "与 misc 前缀分家：本根 misc- 是拉丁 misceō「混合」，与英语前缀 mis-「错误」（mistake/mislead）拼写相近但词源无关——mis-「错误」非本根，教学明确排除。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-39.draft.ts（group-39）"
      ]
    }
  }
];
