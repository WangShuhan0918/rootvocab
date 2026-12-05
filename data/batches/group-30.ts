/**
 * 组批次 group-30（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "glyph",
    "surface": "glyph",
    "ipa": {
      "uk": "/ɡlɪf/",
      "us": "/ɡlɪf/"
    },
    "pos": "n",
    "rootIds": [
      "glyph"
    ],
    "cefr": "C2",
    "frequencyRank": 65000,
    "difficulty": 3,
    "gloss": "字形；（石刻、碑铭上的）刻画符号",
    "decomposition": [
      {
        "form": "glyph",
        "lemma": "γλύφω / γλυφή / γλυπτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "雕刻·刻符"
      }
    ],
    "morphemeGloss": "希腊 glýphō「雕刻」、glyphē「刻出的作品」直接进入英语 → 一个被刻出来的符号，即字形、刻画符号",
    "mnemonic": "考古队清理神庙石碑，拓片上每一道凿痕都独立成形——队员问“数一数这行有几个 glyph”，指的就是刻进石头里的那一个个字",
    "examples": [
      {
        "en": "Each glyph on the temple wall had been cut by a mason’s chisel centuries ago.",
        "zh": "神庙墙壁上的每一个刻画符号，都是几百年前石匠用凿子凿出来的。"
      }
    ],
    "collocations": [
      "carved glyphs on the stele",
      "a row of glyphs in the inscription",
      "decode the glyphs"
    ],
    "synonyms": [
      "carved character",
      "inscription mark",
      "engraved symbol"
    ],
    "cognates": [
      "hieroglyph",
      "hieroglyphic",
      "petroglyph",
      "anaglyph"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:glyphe|tree=+}}\nFirst attested in 1727. {{bor+|en|fr|glyphe}}, from {{der|en|grc|γλυφή|t=carving}}, from {{m|grc|γλύφω|t=I carve, engrave}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/glyph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hieroglyph",
    "surface": "hieroglyph",
    "ipa": {
      "uk": "/ˈhaɪ.ɹəˌɡlɪf/",
      "us": "/ˈhaɪɚ.əˌɡlɪf/"
    },
    "pos": "n",
    "rootIds": [
      "glyph"
    ],
    "cefr": "C1",
    "frequencyRank": 28000,
    "difficulty": 3,
    "gloss": "圣书体象形文字；象形符号",
    "decomposition": [
      {
        "form": "hiero",
        "lemma": "ἱερός（神圣的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "神圣"
      },
      {
        "form": "glyph",
        "lemma": "γλύφω / γλυφή / γλυπτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "雕刻·刻符"
      }
    ],
    "morphemeGloss": "hiero-(神圣) + glyph(刻出的符号)：刻给神看的符号 → 古埃及圣书体象形文字",
    "mnemonic": "博物馆里罗塞塔石碑的展柜前，讲解员指着墙上的鸟、蛇、眼睛说，法老陵墓里那套刻给神看的字体叫 hieroglyph",
    "examples": [
      {
        "en": "The boy copied a hieroglyph of an owl into his notebook and tried to sound it out.",
        "zh": "男孩在笔记本上临摹了一只猫头鹰的象形符号，试着读出它的音。"
      }
    ],
    "collocations": [
      "ancient Egyptian hieroglyphs",
      "a wall of hieroglyphs",
      "decipher a hieroglyph"
    ],
    "synonyms": [
      "sacred carved character",
      "pictographic sign"
    ],
    "cognates": [
      "glyph",
      "hieroglyphic",
      "petroglyph",
      "anaglyph"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hieroglyph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bf|hieroglyphic|tree=+}}\n{{root|en|ine-pro|*glewbʰ-}}\n<div>First attested around 1598, a back-formation from {{m|en|hieroglyphic}} (1580s), from {{der|en|frm|hiéroglyphique}}, from {{der|en|la-lat|hieroglyphicus}}, from {{der|en|grc|ἱερογλυφικός}} (Plutarch τά ἱερογλυφικά [γράμματα] \"hieroglyphic [writing]),  {{m|grc|ἱερόγλυφος||carver of hieroglyphs}} (Ptolemy), a compound of {{m|grc|ἱερός||sacred, holy}} and {{m|grc|γλυφή||carved work}}, a [[calque]] of {{der|en|egy|mdw-nṯr||the god’s word}}, {{egy-h|nTr-md}}.<ref>{{R:egy:Allen|pages=2, 177}}</ref> {{surf|en|hiero-|glyph}}.</div>",
      "sourceUrl": "https://en.wiktionary.org/wiki/hieroglyph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hieroglyphic",
    "surface": "hieroglyphic",
    "ipa": {
      "uk": "/ˌhaɪɹəˈɡlɪfɪk/",
      "us": "/ˌhaɪɹəˈɡlɪfɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "glyph"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "圣书体的，象形文字式的；用象形符号表达的",
    "decomposition": [
      {
        "form": "hiero",
        "lemma": "ἱερός（神圣的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "神圣"
      },
      {
        "form": "glyph",
        "lemma": "γλύφω / γλυφή / γλυπτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "雕刻·刻符"
      },
      {
        "form": "ic",
        "lemma": "-ικός（…的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有该性质的"
      }
    ],
    "morphemeGloss": "hiero-(神圣) + glyph(雕刻) + -ic(…的)：像圣书体那样以刻符表意的 → 象形文字式的",
    "mnemonic": "朋友把地铁线路图画成一串鸟头、波浪和眼睛，笑说这页排版太 hieroglyphic，想看懂得先去考古",
    "examples": [
      {
        "en": "Her hieroglyphic notes combined little drawings with abbreviations only she could read.",
        "zh": "她那些象形符号般的笔记把小图画和只有她自己懂的缩写混在一起。"
      }
    ],
    "collocations": [
      "hieroglyphic script",
      "hieroglyphic inscriptions",
      "a hieroglyphic writing system"
    ],
    "synonyms": [
      "pictographic",
      "ideographic"
    ],
    "cognates": [
      "glyph",
      "hieroglyph",
      "petroglyph",
      "anaglyph"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hieroglyphic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:hiéroglyphique|tree=+}}\nFirst coined 1726, from {{bor|en|fr|hiéroglyphique}}, from {{der|en|la|hieroglyphicus}}, from {{der|en|grc|ἱερογλυφικός}}, from {{m|grc|ἱερογλυφέω||to represent hieroglyphically}}, from {{m|grc|ἱερός||sacred, holy}} + {{m|grc|γλύφω||to carve, to engrave, to cut out}}. {{surf|en|hiero-|glyphic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hieroglyphic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "petroglyph",
    "surface": "petroglyph",
    "ipa": {
      "uk": "/ˈpɛ.tɹəˌɡlɪf/",
      "us": "/ˈpɛ.tɹəˌɡlɪf/"
    },
    "pos": "n",
    "rootIds": [
      "glyph"
    ],
    "cefr": "C2",
    "frequencyRank": 75000,
    "difficulty": 3,
    "gloss": "岩画；岩石上的刻画",
    "decomposition": [
      {
        "form": "petro",
        "lemma": "πέτρα（岩石）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "岩石"
      },
      {
        "form": "glyph",
        "lemma": "γλύφω / γλυφή / γλυπτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "雕刻·刻符"
      }
    ],
    "morphemeGloss": "petro-(岩石) + glyph(刻符)：刻在石头上的符号 → 岩画",
    "mnemonic": "牧羊人在峡谷石壁上撞见几千年前猎人刻的鹿群和手印，向导说这面墙全是 petroglyph——石头上的古画",
    "examples": [
      {
        "en": "Hikers spotted a petroglyph of a running deer above the dry riverbed.",
        "zh": "徒步者在干涸的河床上方发现了一幅奔跑的鹿的岩画。"
      }
    ],
    "collocations": [
      "ancient petroglyphs",
      "a cliff covered with petroglyphs",
      "document the petroglyphs"
    ],
    "synonyms": [
      "rock carving",
      "rock art"
    ],
    "cognates": [
      "glyph",
      "hieroglyph",
      "hieroglyphic",
      "anaglyph"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'petroglyph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|pétroglyphe}}, from {{der|en|grc|πέτρα||rock}} + {{m|grc|γλυφή||carved work}}. {{surf|en|petro-<id:of stone>|glyph}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/petroglyph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anaglyph",
    "surface": "anaglyph",
    "ipa": {
      "uk": "/ˈæn.əˌɡlɪf/",
      "us": "/ˈæn.əˌɡlɪf/"
    },
    "pos": "n",
    "rootIds": [
      "glyph"
    ],
    "cefr": "C2",
    "frequencyRank": 95000,
    "difficulty": 3,
    "gloss": "浅浮雕；红蓝（立体）影像",
    "decomposition": [
      {
        "form": "ana",
        "lemma": "ἀνα-（向上、凸起）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "向上·凸起"
      },
      {
        "form": "glyph",
        "lemma": "γλύφω / γλυφή / γλυπτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "雕刻·刻符"
      }
    ],
    "morphemeGloss": "ana-(向上、凸起) + glyph(雕刻)：向上刻出、凸出平面的雕作 → 浅浮雕；引申为靠错位叠合呈现的立体影像",
    "mnemonic": "戴上红蓝纸眼镜看海报，平面照片忽然凸出纸面——那种“往上刻出来”的立体像就是 anaglyph",
    "examples": [
      {
        "en": "The museum sold postcards that turned into an anaglyph when viewed through red-and-blue glasses.",
        "zh": "博物馆出售的明信片，透过红蓝眼镜观看就会变成立体影像。"
      }
    ],
    "collocations": [
      "a red-and-blue anaglyph",
      "an anaglyph image",
      "anaglyph 3D"
    ],
    "synonyms": [
      "low relief",
      "stereoscopic image"
    ],
    "cognates": [
      "glyph",
      "hieroglyph",
      "hieroglyphic",
      "petroglyph"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anaglyph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|grc|ἀναγλυφή||work in low relief}}; from {{m|grc|ανα-|t=up}} + {{m|grc|γλῠ́φειν|t=carve out}}. {{surf|en|ana-|glyph}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anaglyph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "agent",
    "surface": "agent",
    "ipa": {
      "uk": "/ˈeɪ̯d͡ʒənt/",
      "us": "/ˈeɪ̯d͡ʒənt/"
    },
    "pos": "n",
    "rootIds": [
      "ag"
    ],
    "cefr": "B1",
    "frequencyRank": 1100,
    "difficulty": 1,
    "gloss": "代理人，中介；（起作用的）因素、剂",
    "decomposition": [
      {
        "form": "ag",
        "lemma": "ago / actus",
        "type": "root",
        "lang": "latin",
        "coreImage": "驱动·作为"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在做事的人或物"
      }
    ],
    "morphemeGloss": "ag(驱动、做事) + -ent(现在分词尾“正在…的人”)：正在把事情驱动往前的人 → 代理人、中介；也指起作用的因素或化学试剂",
    "mnemonic": "房东把钥匙和租约都交给 agent 去谈，自己去打高尔夫——agent 就是那个替你 ag-(驱动) 事情的人",
    "examples": [
      {
        "en": "The insurance agent walked her through every clause before she signed.",
        "zh": "保险代理人在她签字前逐条讲解了每项条款。"
      }
    ],
    "collocations": [
      "a real estate agent",
      "a secret agent",
      "a cleaning agent"
    ],
    "synonyms": [
      "representative",
      "broker",
      "delegate"
    ],
    "cognates": [
      "agile",
      "agitate",
      "agenda",
      "agency"
    ],
    "irregularities": [
      "root-teaching-required：agent 是 Latin ago「驱动·作为」根的 B1 教学锚点——“代理人就是替你把事情驱动起来的人”，一句大白话同时钉住 ag=驱动、做事 与 -ent=正在做的人，学生由此再进 agile/agenda/agency 便有共同抓手。",
      "词形辨析：agent 指具体的人或起作用的物，agency 指机构或代理关系、以及“自主行事的能力”，两者同根不同层，教学时用“人 vs 机构”分开。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'agent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|la:agēns|tree=1}}\n{{root|en|ine-pro|*h₂eǵ-|id=drive}}\nFrom {{der|en|la|agēns}}, present active participle of {{m|la|ago|agere|to drive, lead, conduct, manage, perform, do}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/agent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "agile",
    "surface": "agile",
    "ipa": {
      "uk": "/ˈæd͡ʒ.aɪl/",
      "us": "/ˈæd͡ʒ.aɪl/"
    },
    "pos": "adj",
    "rootIds": [
      "ag"
    ],
    "cefr": "B2",
    "frequencyRank": 5500,
    "difficulty": 2,
    "gloss": "敏捷的，灵活的",
    "decomposition": [
      {
        "form": "ag",
        "lemma": "ago / actus",
        "type": "root",
        "lang": "latin",
        "coreImage": "驱动·作为"
      },
      {
        "form": "ile",
        "lemma": "-ilis（具有…性质的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "带有某种能力"
      }
    ],
    "morphemeGloss": "ag(行动、驱动) + -ile(具有…性质的)：行动起来轻快利落的 → 敏捷的、灵活的",
    "mnemonic": "篮球场上那个变向过人的后卫被教练喊“够 agile”——腿脚 ag-(驱动自己) 又快又省力，防守人连衣角都摸不到",
    "examples": [
      {
        "en": "At seventy the mountain guide was still agile enough to lead us up the narrow ridge.",
        "zh": "那位向导虽已七十岁，身手依然敏捷，能带我们爬上狭窄的山脊。"
      }
    ],
    "collocations": [
      "agile fingers",
      "an agile mind",
      "agile software development"
    ],
    "synonyms": [
      "nimble",
      "quick",
      "lithe"
    ],
    "antonyms": [
      "clumsy",
      "sluggish"
    ],
    "cognates": [
      "agent",
      "agitate",
      "agenda",
      "agency"
    ],
    "irregularities": [
      "root-teaching-required：agile 是 ago「驱动·作为」根的 B2 教学锚点——“身体或头脑驱动得又快又轻”即敏捷，把 ag 记成“能驱动起来”，后续 agitate(搅动) 才有画面。",
      "术语边界：agile 在软件业有“敏捷开发”专义（agile development），是“行动轻快”本义的行业移植，非新词源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'agile'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂eǵ-|id=drive}}\nFrom earlier {{m|en|agil}}, borrowed from {{bor|en|la|agilis||agile, nimble}}, from {{m|la|agō||do, act; move}}. See {{m|en|agent}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/agile",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "agitate",
    "surface": "agitate",
    "ipa": {
      "uk": "/ˈæ.d͡ʒɪ.teɪt/",
      "us": "/ˈæ.d͡ʒɪ.teɪt/"
    },
    "pos": "v",
    "rootIds": [
      "ag"
    ],
    "cefr": "C1",
    "frequencyRank": 13000,
    "difficulty": 2,
    "gloss": "搅动，使动荡；使焦虑不安",
    "decomposition": [
      {
        "form": "ag",
        "lemma": "ago / actus",
        "type": "root",
        "lang": "latin",
        "coreImage": "驱动·作为"
      },
      {
        "form": "itate",
        "lemma": "-itāre（反复·致使动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "反复驱动"
      }
    ],
    "morphemeGloss": "ag(驱动) + -itate(反复地去做)：反复驱赶、来回推动 → 搅动；使人心里七上八下",
    "mnemonic": "咖啡机坏了，同事端着杯子来回晃那壶咖啡，越晃越急——手上在搅动，心里也被人搅得 agitate",
    "examples": [
      {
        "en": "The leaked recording continued to agitate voters weeks after the election.",
        "zh": "那段泄露的录音在选举数周后仍在搅动选民的情绪。"
      }
    ],
    "collocations": [
      "agitate for political reform",
      "a deeply agitated crowd",
      "agitate the solution"
    ],
    "synonyms": [
      "stir up",
      "disturb",
      "unsettle"
    ],
    "antonyms": [
      "calm",
      "soothe"
    ],
    "cognates": [
      "agent",
      "agile",
      "agenda",
      "agency"
    ],
    "irregularities": [
      "词形链：agitate 由 agō 的反复动词 agitō（“一再驱动”）加动词尾 -ate 构成，与 agent/agency 同根不同构；学术语境中 agitate for something 指“为…奔走鼓动”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'agitate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:agitat<t:set in motion><alt:agitat(e)><ety:bor<la:agitō<alt:agitātus>>>|tree=1}}\nFrom {{inh|en|enm|agitat|alt=agitat(e)|t=set in motion}}, {{bor+|en|la|agitātus|nocap=1}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|agitō||to put in motion}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}}), [[frequentative]] of {{m|la|agō||to drive, move, push}}, see {{m|la|-tō}}. Cognate with {{cog|fr|agiter}}. See also {{m|en|act}} and {{m|en|agent}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/agitate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "agenda",
    "surface": "agenda",
    "ipa": {
      "uk": "/əˈd͡ʒɛn.də/",
      "us": "/əˈd͡ʒɪn.də/"
    },
    "pos": "n",
    "rootIds": [
      "ag"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 2,
    "gloss": "议事日程；待办事项清单",
    "decomposition": [
      {
        "form": "ag",
        "lemma": "ago / actus",
        "type": "root",
        "lang": "latin",
        "coreImage": "驱动·作为"
      },
      {
        "form": "enda",
        "lemma": "-endum（应当被…的动形词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "有待去做的一串事"
      }
    ],
    "morphemeGloss": "ag(做、驱动) + -enda(应当被…的)：一串等着被驱动去完成的事 → 议事日程、待办清单",
    "mnemonic": "会议室白板上列着今天的五条 ag-(该做的事)，经理敲敲白板说“按 agenda 走”——拉丁语里它本来就是“该做的事”",
    "examples": [
      {
        "en": "We cleared the budget item early and moved to the final item on the agenda.",
        "zh": "我们提前处理完了预算议题，接着讨论日程上的最后一项。"
      }
    ],
    "collocations": [
      "at the top of the agenda",
      "set the agenda for the meeting",
      "a crowded agenda"
    ],
    "synonyms": [
      "schedule",
      "itinerary",
      "to-do list"
    ],
    "cognates": [
      "agent",
      "agile",
      "agitate",
      "agency"
    ],
    "irregularities": [
      "root-teaching-required：agenda 是 ago「驱动·作为」根的 B2 教学锚点——“一串等着被驱动去做的事”即日程，学生由此抓住 ag=去做，后续 agency(代理机构) 可顺推。",
      "词源形态：agenda 借入时已是拉丁动形词 agendus 的中性复数，本义“things to be done（应当做的事）”，英语沿用该形式作单数名词（an agenda），其单数形 agendum 现已罕用。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'agenda'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|la:agendus<alt:agenda>|tree=1}}\n{{root|en|ine-pro|*h₂eǵ-|id=drive}}\nFrom {{der|en|la|agendus|agenda|things that ought to be done}}, future passive participle ([[gerundive]]) of {{m|la|agō||to do, act, make}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/agenda",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "agency",
    "surface": "agency",
    "ipa": {
      "uk": "/ˈeɪ.d͡ʒən.si/",
      "us": "/ˈeɪ.d͡ʒən.si/"
    },
    "pos": "n",
    "rootIds": [
      "ag"
    ],
    "cefr": "B2",
    "frequencyRank": 3200,
    "difficulty": 2,
    "gloss": "代理机构，办事处；（自主行事的）力量、能动性",
    "decomposition": [
      {
        "form": "ag",
        "lemma": "ago / actus",
        "type": "root",
        "lang": "latin",
        "coreImage": "驱动·作为"
      },
      {
        "form": "ency",
        "lemma": "-entia（现在分词抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做事的机构或状态"
      }
    ],
    "morphemeGloss": "ag(做事) + -ency(…的机构或状态)：一群人聚在一起替人驱动事务的机构 → 代理机构、办事处；也指个人自主行动的能动性",
    "mnemonic": "留学中介挂着“XX agency”的牌子替客户跑学校申请——一屋子人专 ag-(驱动) 别人的事，这就是 agency",
    "examples": [
      {
        "en": "The charity delivers food to remote villages through a local aid agency.",
        "zh": "这家慈善机构通过当地一家援助机构把食物送到偏远村庄。"
      }
    ],
    "collocations": [
      "a travel agency",
      "a news agency",
      "a sense of personal agency"
    ],
    "synonyms": [
      "bureau",
      "office",
      "firm"
    ],
    "cognates": [
      "agent",
      "agile",
      "agitate",
      "agenda"
    ],
    "irregularities": [
      "root-teaching-required：agency 是 ago「驱动·作为」根的 B2 教学锚点——“替人驱动事务的机构”即代理机构，与 agent 一脉相承，学生由此把 ag=做事 的词族一次串起。",
      "fallback 说明：台账 origin=claude-fallback，Claude 依冻结 originForm ago/actus 补入（agentia ← agēns 行使代理），英语读音与英文 Etymology 已审计；共享池 14 按 coreImage 分流，agglomerate←glomus、aggregate←grex、aggression←gradior 均语义错位未收（aggression 已归 gress）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'agency'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la-med:agēntia|tree=1}}\nFrom {{bor|en|la-med|agentia}}, from {{der|en|la|agēns}} (present participle of {{m|la|agere||to act}}), {{m|la|agentis}} (cognate with {{cog|fr|agence}}, see also {{m|en|agent}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/agency",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "demagogue",
    "surface": "demagogue",
    "ipa": {
      "uk": "/ˈdɛməɡɒɡ/",
      "us": "/ˈdɛməɡɑɡ/"
    },
    "pos": "n",
    "rootIds": [
      "ag-lead"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 3,
    "gloss": "煽动家，蛊惑民心的政客",
    "decomposition": [
      {
        "form": "demo",
        "lemma": "δῆμος（民众）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "民众"
      },
      {
        "form": "agog",
        "lemma": "ἄγω / ἀγωγός",
        "type": "root",
        "lang": "greek",
        "coreImage": "引导·带领"
      }
    ],
    "morphemeGloss": "demo-(民众) + -agog(引导者)：引导民众的人 → 本为“民众领袖”，后专指靠煽动操纵群众的政客",
    "mnemonic": "广场上那个人把话筒越举越高，专挑人群最怕的事喊——他不是在带路，是在 demagogue：demo(民众) + agog(牵着走)",
    "examples": [
      {
        "en": "The young voters saw through what the demagogue promised within a single rally.",
        "zh": "那场集会还没开完，年轻选民就看穿了那个煽动家的承诺。"
      }
    ],
    "collocations": [
      "a ruthless demagogue",
      "the rhetoric of a demagogue",
      "rise to power as a demagogue"
    ],
    "synonyms": [
      "rabble-rouser",
      "inciter",
      "firebrand"
    ],
    "cognates": [
      "pedagogue",
      "pedagogy",
      "synagogue",
      "pedagogical"
    ],
    "irregularities": [
      "词义漂移：demagogue 希腊本义是“民众领袖”（δῆμος 民众 + ἀγωγός 引导者），近代英语转为贬义，专指靠情绪煽动、不以说理带领民众的人；与 pedagogue 同为 -agog- 族，但所引导的对象是“民众”而非“儿童”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'demagogue'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|frm|démagogue}}, from {{uder|en|grc|δημαγωγός||popular leader, mob leader}}, from {{m|grc|δῆμος||people}} + {{m|grc|ἀγωγός||guide}}. {{surf|en|demo-|alt1=dem-|-agogue}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/demagogue",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pedagogue",
    "surface": "pedagogue",
    "ipa": {
      "uk": "/ˈpɛdəɡɒɡ/",
      "us": "/ˈpɛdəɡɒɡ/"
    },
    "pos": "n",
    "rootIds": [
      "ag-lead"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "教师，教书先生（略带学究气）",
    "decomposition": [
      {
        "form": "ped",
        "lemma": "παῖς（儿童）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "儿童"
      },
      {
        "form": "agog",
        "lemma": "ἄγω / ἀγωγός",
        "type": "root",
        "lang": "greek",
        "coreImage": "引导·带领"
      }
    ],
    "morphemeGloss": "ped-(儿童) + -agog(引导者)：引导儿童的人 → 教师；英语里常带“刻板学究”色彩",
    "mnemonic": "古希腊的领路人把孩子牵去学堂，职责就是 ped-(孩子) + agog(领着走)；今天的 pedagogue 则是那位照本宣科、把“领孩子”做成规矩的先生",
    "examples": [
      {
        "en": "He was a brilliant scholar but a dull pedagogue who read every lecture from his notes.",
        "zh": "他学问精深，却是个乏味的教书先生，每堂课都照着讲稿念。"
      }
    ],
    "collocations": [
      "a stuffy pedagogue",
      "the strict pedagogue",
      "a pedagogue in the classroom"
    ],
    "synonyms": [
      "teacher",
      "instructor",
      "schoolmaster"
    ],
    "cognates": [
      "demagogue",
      "pedagogy",
      "synagogue",
      "pedagogical"
    ],
    "irregularities": [
      "语域提示：pedagogue 词源中性（“领孩子的人”），现代英语多含贬义，指拘泥方法、缺乏启发性的教书匠；正式介绍职业时用 teacher / educator 更稳妥。与 demagogue 只差首音节：ped-(儿童) 引导 → 教师，demo-(民众) 引导 → 煽动家。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pedagogue'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂w-}}\nFrom {{inh|en|enm|pedagoge}}, from {{der|en|frm|pedagogue}}, from {{der|en|la|paedagōgus}}, from {{der|en|grc|παιδαγωγός}}, from {{m|grc|παῖς|t=child}} + {{m|grc|ἀγωγός|t=guide}} (from {{m|grc|ἄγω|t=lead}}).<ref>{{R:Online Etymology Dictionary}}</ref> {{surf|en|ped-<t:child><id:child>|-agogue}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pedagogue",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pedagogy",
    "surface": "pedagogy",
    "ipa": {
      "uk": "/ˈpɛdəˌɡɒd͡ʒi/",
      "us": "/ˈpɛdəˌɡɑd͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "ag-lead"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "教育学，教学法",
    "decomposition": [
      {
        "form": "ped",
        "lemma": "παῖς（儿童）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "儿童"
      },
      {
        "form": "agog",
        "lemma": "ἄγω / ἀγωγός",
        "type": "root",
        "lang": "greek",
        "coreImage": "引导·带领"
      },
      {
        "form": "y",
        "lemma": "-ία（-ia 学问·体系名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "学问·体系"
      }
    ],
    "morphemeGloss": "ped-(儿童) + -agog(引导) + -y(学问、体系)：把引导儿童这件事做成一门学问 → 教育学、教学法",
    "mnemonic": "师范生的期末论文题目是“游戏化 pedagogy”，导师批注“别只谈怎么管孩子，要谈怎么领着他们自己走”——pedagogy 就是那门“领孩子”的学问",
    "examples": [
      {
        "en": "The course blends reading workshops with a hands-on pedagogy suited to young learners.",
        "zh": "这门课把阅读工作坊和适合低龄学习者的动手式教学法结合起来。"
      }
    ],
    "collocations": [
      "critical pedagogy",
      "language pedagogy",
      "a pedagogy of inquiry"
    ],
    "synonyms": [
      "teaching theory",
      "instructional method",
      "education studies"
    ],
    "cognates": [
      "demagogue",
      "pedagogue",
      "synagogue",
      "pedagogical"
    ],
    "irregularities": [
      "root-teaching-required：pedagogy 是希腊 ἄγω「引导·带领」根的 B2 教学锚点——“引导儿童的那门学问”即教育学，学生由此把 ped-(儿童) + agog-(引导) 的组合一次记住，再进 pedagogue/pedagogical 就不用重背。",
      "词形区分：pedagogy 是“学问、体系”（-y），pedagogue 是“从业者、人”，一个学科一个职业，不要混用；它不等于“育儿”，而是关于如何教学的理论与方法。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pedagogy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂w-}}\nFrom {{der|en|frm|pédagogie}}, from {{der|en|grc|παιδαγωγία}}. {{surf|en|ped-|-agogy|t1=child|id1=child}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pedagogy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "synagogue",
    "surface": "synagogue",
    "ipa": {
      "uk": "/ˈsɪnəɡɒɡ/",
      "us": "/ˈsɪnəˌɡɑɡ/"
    },
    "pos": "n",
    "rootIds": [
      "ag-lead"
    ],
    "cefr": "B2",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "犹太会堂；犹太教聚会礼拜的场所",
    "decomposition": [
      {
        "form": "syn",
        "lemma": "σύν（与…一起、共同）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "共同·聚合"
      },
      {
        "form": "agog",
        "lemma": "ἄγω / ἀγωγός",
        "type": "root",
        "lang": "greek",
        "coreImage": "引导·带领"
      }
    ],
    "morphemeGloss": "syn-(共同) + -agog(引领、聚集)：把人引领到一处的聚会 → 犹太会堂，也指其信众团体",
    "mnemonic": "周五傍晚铃声一响，街坊们朝同一扇门走——syn(一起) + agog(领过来)，被领到一处的人群，聚会的房子就是 synagogue",
    "examples": [
      {
        "en": "Every Saturday the family walked to the synagogue at the end of their street.",
        "zh": "每个星期六，这家人都会走到街尾的犹太会堂去。"
      }
    ],
    "collocations": [
      "attend the synagogue",
      "a historic synagogue",
      "the synagogue congregation"
    ],
    "synonyms": [
      "temple",
      "Jewish house of worship",
      "congregation"
    ],
    "cognates": [
      "demagogue",
      "pedagogue",
      "pedagogy",
      "pedagogical"
    ],
    "irregularities": [
      "root-teaching-required：synagogue 是希腊 ἄγω「引导·带领」根的 B2 教学锚点——syn-(一起) 把人“领到一处”，学生由此直观记住 agog=引领、聚集，与 pedagogy(引导儿童) 共用同一抓手。",
      "义项边界：synagogue 既可指聚会的建筑，也可指其信众团体；词源是“聚集”而非“神殿”，故严格意义上它是聚会所，与 temple 的语义侧重不同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'synagogue'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n[[File:Lauderdale Road Sephardic Synagogue (3).JPG|thumb|A ''synagogue'', with several of the architectural features traditional to such a building.]]\n\n{{root|en|ine-pro|*sem-|*h₂eǵ-|id2=drive}}\n{{inh+|en|enm|synagoge}}, from {{der|en|fro|synagoge}}, from {{der|en|la|synagōga}}, from {{der|en|grc|σῠνᾰγωγή||assembly, gathering}}, from {{m|grc|συνάγω||to gather together}}, from {{m|grc|σῠ́ν||with, together}} & {{m|grc|ᾰ̓́γω||to lead}}. {{surf|en|syn-|-agogue}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/synagogue",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pedagogical",
    "surface": "pedagogical",
    "ipa": {
      "uk": "/ˌpɛdəˈɡɒd͡ʒɪkəl/",
      "us": "/ˌpɛdəˈɡɑd͡ʒɪkəl/"
    },
    "pos": "adj",
    "rootIds": [
      "ag-lead"
    ],
    "cefr": "B2",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "教学法的；教育学的；有教导意味的",
    "decomposition": [
      {
        "form": "ped",
        "lemma": "παῖς（儿童）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "儿童"
      },
      {
        "form": "agog",
        "lemma": "ἄγω / ἀγωγός",
        "type": "root",
        "lang": "greek",
        "coreImage": "引导·带领"
      },
      {
        "form": "ical",
        "lemma": "-ικός + -αλ（…学的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "属于该学问的"
      }
    ],
    "morphemeGloss": "ped-(儿童) + -agog(引导) + -ical(…的)：属于“引导儿童”那套学问的 → 教学法的、教育学的",
    "mnemonic": "领导听课后评价“整堂课 pedagogical 得像教案展览”——每个环节都透着 pedagogy(教学法)，却少了点孩子自己摸索的劲儿",
    "examples": [
      {
        "en": "The museum redesigned its family tour with clearer pedagogical goals in mind.",
        "zh": "博物馆重新设计了家庭导览，心中带着更明确的教学目标。"
      }
    ],
    "collocations": [
      "pedagogical approach",
      "pedagogical content knowledge",
      "a pedagogical purpose"
    ],
    "synonyms": [
      "instructional",
      "educational",
      "didactic"
    ],
    "cognates": [
      "demagogue",
      "pedagogue",
      "pedagogy",
      "synagogue"
    ],
    "irregularities": [
      "root-teaching-required：pedagogical 是 ἄγω「引导·带领」根的 B2 教学锚点——ped-(儿童) + agog-(引导) + -ical(…的) 拆开即“教学法的”，学生顺着词尾判断形容词词性，再回看 pedagogy/pedagogue 就形成人—学科—属性的完整链条。",
      "fallback 说明：台账 origin=claude-fallback，Claude 依冻结 originForm ἄγω/ἀγωγός 补入（παιδαγωγικός 教学法的），英语读音与英文 Etymology 已审计；共享池 14 中 mystagogue 因证据前置审计无 English /.../ IPA 被弃。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pedagogical'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|pedagogic|-al<id:adjectival suffix>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/pedagogical",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hegemony",
    "surface": "hegemony",
    "ipa": {
      "uk": "/hɪˈɡɛ.mə.ni/",
      "us": "/hɪˈd͡ʒɛ.mə.ni/"
    },
    "pos": "n",
    "rootIds": [
      "heg"
    ],
    "cefr": "C1",
    "frequencyRank": 22000,
    "difficulty": 3,
    "gloss": "霸权，主导地位；支配权",
    "decomposition": [
      {
        "form": "heg",
        "lemma": "ἄγω / ἡγέομαι / ἡγούμενος",
        "type": "root",
        "lang": "greek",
        "coreImage": "引领·霸权"
      },
      {
        "form": "emony",
        "lemma": "-εμονία（-emonia 领导权·霸权名词）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "主导·统领"
      }
    ],
    "morphemeGloss": "heg-(引领) + -emony(领导权、支配地位)：在一群人或一国中居于引领、支配的位置 → 霸权、主导地位",
    "mnemonic": "班里那个总能定下周末去哪儿玩的同学，被大家私下称为“寝室 hegemony”——不是力气大，是大家默认听他领头",
    "examples": [
      {
        "en": "The island nation’s cultural hegemony shaped the music charts across the whole region.",
        "zh": "那个岛国的文化霸权塑造了整个地区的音乐排行榜。"
      }
    ],
    "collocations": [
      "economic hegemony",
      "under foreign hegemony",
      "a bid for hegemony"
    ],
    "synonyms": [
      "dominance",
      "supremacy",
      "command"
    ],
    "cognates": [
      "hegemonic",
      "hegemon",
      "exegesis",
      "hegumene"
    ],
    "irregularities": [
      "学术义界：hegemony 在政治学、文化研究中特指“通过认同而非单纯武力实现的支配”，葛兰西的 cultural hegemony（文化霸权）是其常见搭配；词根是 ἡγέομαι“引领”，故其底色是“带头”而非“压服”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hegemony'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*seh₂g-}}\nFrom {{der|en|grc|ἡγεμονία|t=supremacy or leadership, chief command}}, from {{m|grc|ἡγεμών|t=a leader, guide, commander, chief}}, from {{m|grc|ἡγέομαι|t=to lead}}.  Early 19th-century usage influenced by {{cog|de|Hegemonie}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hegemony",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hegemonic",
    "surface": "hegemonic",
    "ipa": {
      "uk": "/hɛɡ.ɪˈmɒn.ɪk/",
      "us": "/ˌhɛd͡ʒ.ɪˈmɑ.nɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "heg"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "霸权的，占支配地位的",
    "decomposition": [
      {
        "form": "heg",
        "lemma": "ἄγω / ἡγέομαι / ἡγούμενος",
        "type": "root",
        "lang": "greek",
        "coreImage": "引领·霸权"
      },
      {
        "form": "emonic",
        "lemma": "-εμονικός（-emonikos …霸权的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "处于主导地位的"
      }
    ],
    "morphemeGloss": "heg-(引领、支配) + -emonic(…的)：处于引领、支配位置的 → 霸权的、占主导地位的",
    "mnemonic": "论坛上某家媒体的稿子被全网转载，有人评论“这就是 hegemonic 的声音”——它不只是大声，是大家都顺着它说",
    "examples": [
      {
        "en": "Critics argued that the platform’s hegemonic position was squeezing out smaller rivals.",
        "zh": "批评者认为，该平台的霸权地位正在挤垮规模较小的竞争对手。"
      }
    ],
    "collocations": [
      "hegemonic power",
      "a hegemonic role",
      "hegemonic masculinity"
    ],
    "synonyms": [
      "dominant",
      "supreme",
      "preponderant"
    ],
    "antonyms": [
      "subordinate",
      "marginal"
    ],
    "cognates": [
      "hegemony",
      "hegemon",
      "exegesis",
      "hegumene"
    ],
    "irregularities": [
      "派生关系：hegemonic 是 hegemony + -ic 的形容词派生，台账把两个表面词都归入本根（非重复词），教学时成对呈现“名词 hegemony → 形容词 hegemonic”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hegemonic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|hegemony|-ic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/hegemonic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hegemon",
    "surface": "hegemon",
    "ipa": {
      "uk": "/ˈhɛ.ɡɪ.mɒn/",
      "us": "/ˈhɛ.d͡ʒɛ.mən/"
    },
    "pos": "n",
    "rootIds": [
      "heg"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "霸主，盟主；支配国",
    "decomposition": [
      {
        "form": "heg",
        "lemma": "ἄγω / ἡγέομαι / ἡγούμενος",
        "type": "root",
        "lang": "greek",
        "coreImage": "引领·霸权"
      }
    ],
    "morphemeGloss": "希腊 hēgemōn「领袖、统帅」直接进入英语：在联盟或体系中居引领、支配地位的国家或势力 → 霸主、支配国",
    "mnemonic": "五国结盟总要推一个说了算的，历史书上那个“带头大哥”就被叫作 hegemon——词根 heg(领头) 还挂在名字前面",
    "examples": [
      {
        "en": "After the war the victorious state emerged as the region’s undisputed hegemon.",
        "zh": "战后，那个获胜的国家成了该地区无可争议的霸主。"
      }
    ],
    "collocations": [
      "a regional hegemon",
      "the hegemon of the alliance",
      "hegemon in the balance of power"
    ],
    "synonyms": [
      "dominant power",
      "leader state",
      "overlord"
    ],
    "cognates": [
      "hegemony",
      "hegemonic",
      "exegesis",
      "hegumene"
    ],
    "irregularities": [
      "层级区分：hegemon 指“霸主”这一实体（国家、势力或领头者），hegemony 指“霸权”这一地位或状态，hegemonic 是其形容词——同一词根的实体、状态、属性三层，不要混用。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hegemon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*seh₂g-}}\nFrom {{bor|en|grc|ἡγεμών||a leader, guide, commander, chief}}, from {{m|grc|ἡγέομαι||to lead}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hegemon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "exegesis",
    "surface": "exegesis",
    "ipa": {
      "uk": "/ˌɛksɪˈd͡ʒiːsiːz/",
      "us": "/ˌɛksəˈd͡ʒisɪs/"
    },
    "pos": "n",
    "rootIds": [
      "heg"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "（对经文等的）阐释，注解",
    "decomposition": [
      {
        "form": "exe",
        "lemma": "ἐξ-（出、向外）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "引出·阐明"
      },
      {
        "form": "heg",
        "lemma": "ἄγω / ἡγέομαι / ἡγούμενος",
        "type": "root",
        "lang": "greek",
        "coreImage": "引领·霸权"
      },
      {
        "form": "esis",
        "lemma": "-σις（-sis 过程·结果名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "阐释的过程"
      }
    ],
    "morphemeGloss": "ex-(向外) + -heg(引领、讲解) + -esis(过程名词)：把文本里的意思“引领出来”的过程 → 阐释、注解",
    "mnemonic": "神学院的课堂上，教授逐字“牵出”经文背后的意思——ex-(带出来) + heg(领着走)，这份领人读懂的功夫就是 exegesis",
    "examples": [
      {
        "en": "The scholar devoted twenty years to a line-by-line exegesis of the ancient poem.",
        "zh": "那位学者花了二十年时间对那首古诗作逐行阐释。"
      }
    ],
    "collocations": [
      "biblical exegesis",
      "a close exegesis of the text",
      "literary exegesis"
    ],
    "synonyms": [
      "interpretation",
      "exposition",
      "commentary"
    ],
    "cognates": [
      "hegemony",
      "hegemonic",
      "hegemon",
      "hegumene"
    ],
    "irregularities": [
      "fallback 说明：台账 origin=claude-fallback，Claude 依冻结 originForm ἄγω/ἡγέομαι 补入（ἐξήγησις：ἐξηγέομαι「引领出、讲解」+ -σις），英语读音与英文 Etymology 已审计；池内 hegumen 因英语 Pronunciation 无 /.../ IPA 被弃。",
      "语义桥：exegesis 看似与“霸权”无关，实为同一 heg 根的引申——把经文的意思“引领出”来给人看，故归入本根「引领·霸权」的“引领出意义”义支。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'exegesis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂eǵ-|id=drive|*seh₂g-}}\n{{etymon|en|id=|:lbor|la-lat:exēgēsĭs<ety:der<grc:ἐξήγησῐς>>|grc:ἐξήγησῐς|tree=1|}}\n{{lbor|en|la-lat|exēgēsĭs|t=exposition}}, or from its {{lg|etymon}} {{lbor|en|grc|ἐξήγησῐς|t=explanation, interpretation; narration|notext=1}}, from {{m|grc|ἐξηγέομαι|t=to guide, lead; to expound, interpret; to explain, relate}} + {{m|grc|-σῐς|pos={{lg|suffix}} forming {{lg|abstract noun}}s or {{lg|noun}}s of action, process, or result}}.<ref>{{R:OED Online|pos=n|id=2115135948|date=June 2026|nodot=1}}; {{R:Lexico|pos=n}}</ref> {{m|grc||Ἐξηγέομαι}} is derived from {{m|grc|ἐξ-}} (a variant of {{m|grc|ἐκ-|pos={{lg|prefix}} meaning ‘away; off; out’}}) + {{m|grc|ἡγέομαι|t=to guide, lead}} (possibly ultimately from {{der|en|ine-pro|*h₂eǵ-|t=to drive}} or {{m|ine-pro|*seh₂g-|t=to follow; to seek out, trace}}).\n\nThe {{lg|plural}} form is a {{lbor|en|la-lat|exēgēsēs|nocap=1}} or its etymon {{lbor|en|grc|ἐξηγήσεις|notext=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/exegesis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hegumene",
    "surface": "hegumene",
    "ipa": {
      "uk": "/ˈhɛɡjəˌmiːn/",
      "us": "/ˈhɛɡjəˌmiːn/"
    },
    "pos": "n",
    "rootIds": [
      "heg"
    ],
    "cefr": "C2",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "住持，长上（修道院等团体的负责人）",
    "decomposition": [
      {
        "form": "heg",
        "lemma": "ἄγω / ἡγέομαι / ἡγούμενος",
        "type": "root",
        "lang": "greek",
        "coreImage": "引领·霸权"
      },
      {
        "form": "umene",
        "lemma": "-ούμενος（现在分词“引领着的人”）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "居于引领位置的人"
      }
    ],
    "morphemeGloss": "hēgoumenos 本是 ἡγέομαι 的现在分词“引领着的人”，借入英语作 hegumene：在修道团体中居引领位置的长上 → 住持",
    "mnemonic": "修道院里凡事由那位走在最前的长者定夺，文书里他被称作 hēgoumenos——“领头的那个”，英语写作 hegumene",
    "examples": [
      {
        "en": "The community asked its hegumene to mediate the dispute between the two wings.",
        "zh": "这个团体请住持来调解两派之间的争端。"
      }
    ],
    "collocations": [
      "the hegumene of the monastery",
      "an elected hegumene",
      "advice from the hegumene"
    ],
    "synonyms": [
      "abbot",
      "superior",
      "prior"
    ],
    "cognates": [
      "hegemony",
      "hegemonic",
      "hegemon",
      "exegesis"
    ],
    "irregularities": [
      "fallback 说明：台账 origin=claude-fallback，Claude 依冻结 originForm ἡγουμένος（ἡγέομαι 现在分词「引领着的人」）补入，英语读音与英文 Etymology 已审计；池内 hegumen 因英语 Pronunciation 无 /.../ IPA、protohegumen 无页面被弃。",
      "词形变体：hegumene 即希腊 ἡγούμενος 的拉丁化转写进入英语，与 hegemon 同出 ἡγέομαι；区别在于 hegemon 侧重“霸主”这一地位，hegumene 侧重“修道团体的长上”这一职务。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hegumene'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|ἡγουμένη}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hegumene",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "move",
    "surface": "move",
    "ipa": {
      "uk": "/muːv/",
      "us": "/muːv/"
    },
    "pos": "v",
    "rootIds": [
      "mov"
    ],
    "cefr": "A2",
    "frequencyRank": 300,
    "difficulty": 1,
    "gloss": "移动，搬家；打动（人）",
    "decomposition": [
      {
        "form": "move",
        "lemma": "moveo / motus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动·移动"
      }
    ],
    "morphemeGloss": "拉丁 moveō「移动、搬动」直接进入英语：改变位置 → 移动；改变心意 → 打动",
    "mnemonic": "搬家那天朋友来搭手，边搬箱子边喊“move！”——一个词既是“挪箱子”，也是“挪你的生活”",
    "examples": [
      {
        "en": "The couple decided to move closer to their daughter’s school next spring.",
        "zh": "这对夫妇决定明年春天搬到离女儿学校更近的地方。"
      }
    ],
    "collocations": [
      "move house",
      "move the furniture",
      "a film that moves audiences"
    ],
    "synonyms": [
      "shift",
      "relocate",
      "stir"
    ],
    "antonyms": [
      "stay",
      "remain"
    ],
    "cognates": [
      "movement",
      "remove",
      "removal",
      "promote"
    ],
    "irregularities": [
      "root-teaching-required：move 是 Latin moveo/motus「推动·移动」根的 A2 教学锚点——英语里最日常的“动”就来自 moveo，学生由 move/moving/moved 的口语肌肉记忆直接抓住 mov 根，再进 remove(挪走)/promote(往前推) 便水到渠成。",
      "多义提示：move 既指物理位置变化（move the chair），也指情感打动（The speech moved her）与“采取行动”（move on），三条义项共享“使脱离原位”的根义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'move'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:moven<ety:bor<fro-nor:movoir<alt:mover>>>|tree=1}}\nFrom {{inh|en|enm|moven}}, {{m|enm|moeven}}, {{m|enm|meven}}, borrowed from {{der|en|fro-nor|mover}}, {{m|fro|moveir}} and {{der|en|fro|mouver}}, {{m|fro|moveir|t=to move}} (compare modern French {{m|fr|mouvoir}} from Old French {{m|fro|movoir}}), from {{der|en|la|moveō|movēre|t=move; change, exchange, go in or out, quit}}, from {{der|en|ine-pro|*m(y)ewh₁-|t=to move, drive}}. Cognate with {{cog|lt|mauti|t=to push on, rush}}, {{cog|sa|मीवति|tr=mī́vati|t=pushes, presses, moves}}, {{cog|dum|mouwe|t=sleeve}}. Largely displaced native {{noncog|en|stir}}, from {{noncog|enm|stiren}}, {{m|enm|sturien}}, from {{noncog|ang|styrian}}. See also {{noncog|ang|hrēran}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/move",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "movement",
    "surface": "movement",
    "ipa": {
      "uk": "/ˈmuːv.mənt/",
      "us": "/ˈmuːv.mənt/"
    },
    "pos": "n",
    "rootIds": [
      "mov"
    ],
    "cefr": "A2",
    "frequencyRank": 600,
    "difficulty": 1,
    "gloss": "运动，移动；社会运动",
    "decomposition": [
      {
        "form": "move",
        "lemma": "moveo / motus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动·移动"
      },
      {
        "form": "ment",
        "lemma": "-mentum（动作·结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动作或其产物"
      }
    ],
    "morphemeGloss": "move(移动) + -ment(动作、结果名词)：移动这个动作或其形成的潮流 → 运动、移动；引申为有组织的社会运动",
    "mnemonic": "清晨公园里打太极的人流自成方向，领队说这是社区 movement——既是一群人身体的 move，也是一种“动起来”的潮流",
    "examples": [
      {
        "en": "The protest movement grew from a handful of students into a national campaign.",
        "zh": "这场抗议运动从寥寥数名学生发展成了全国性运动。"
      }
    ],
    "collocations": [
      "a labor movement",
      "movement of troops",
      "a youth movement"
    ],
    "synonyms": [
      "motion",
      "campaign",
      "drive"
    ],
    "cognates": [
      "move",
      "remove",
      "removal",
      "promote"
    ],
    "irregularities": [
      "root-teaching-required：movement 是 moveo/motus 根的 A2 教学锚点——move + -ment 一目了然地演示“动 → 动作/潮流”，学生由此理解 mov 根既能造具体动作词，也能造抽象运动词。",
      "义项分层：movement 可指身体或物体的“移动”（movement of the jaw），也可指有共同目标的“社会运动”（civil rights movement），后者是前者“汇成潮流”的引申。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'movement'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:mevement<ety:bor<fro:movement>>|tree=1}}\nFrom {{inh|en|enm|mevement}}, from {{der|en|fro|movement}} (modern {{cog|fr|mouvement}}), from {{m|fro|movoir}} + {{m|fro|-ment}}; cf. also {{der|en|la-med|movimentum}}, from {{der|en|la|movere||move}}. {{doublet|en|moment|momentum}}. In this sense, displaced native {{ncog|ang|styring}}, which led to {{w|Modern English}} {{m|en|stirring}}.\n\nMorphologically {{suffix|en|move|ment}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/movement",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "remove",
    "surface": "remove",
    "ipa": {
      "uk": "/ɹɪˈmuːv/",
      "us": "/ɹɪˈmuv/"
    },
    "pos": "v",
    "rootIds": [
      "mov"
    ],
    "cefr": "A2",
    "frequencyRank": 500,
    "difficulty": 1,
    "gloss": "移走，去除；把……免职",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（向后、离开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后·移开"
      },
      {
        "form": "move",
        "lemma": "moveo / motus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动·移动"
      }
    ],
    "morphemeGloss": "re-(向后、离开) + move(移动)：向后挪开、挪离原位 → 移走、去除；引申为把人从职位上挪开，即免职",
    "mnemonic": "厨房里妈妈一边 remove 鱼刺一边说“刺要去掉才安全”——re(挪开) + move(动)，把不想要的东西挪出原位",
    "examples": [
      {
        "en": "Please remove your shoes before stepping onto the freshly cleaned floor.",
        "zh": "请在踏上刚清洁过的地板前脱掉鞋子。"
      }
    ],
    "collocations": [
      "remove the lid",
      "remove from office",
      "remove a stain"
    ],
    "synonyms": [
      "take away",
      "eliminate",
      "detach"
    ],
    "antonyms": [
      "attach",
      "restore"
    ],
    "cognates": [
      "move",
      "movement",
      "removal",
      "promote"
    ],
    "irregularities": [
      "root-teaching-required：remove 是 moveo/motus 根的 A2 教学锚点——re-(挪开) + move(动) 是“加前缀改变方向”的活标本，学生一次记住 re- 表“移开”与 mov 表“动”，removal 与 promote 的拆解随之变简单。",
      "句型提示：remove something from somewhere（从某处移走某物）是核心构式；“免职”义说 remove somebody from a position，与物理移走同一构式。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'remove'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:removen<ety:bor<xno:remover<ety:from<fro:removoir>>>>|tree=1}}\nFrom {{inh|en|enm|removen}}, from {{der|en|xno|remover}}, {{m|fro|removeir}}, from {{der|en|fro|remouvoir}}, from {{der|en|la|removeo|removēre}}, from {{m|la|re-}} + {{m|la|moveo|movēre|to move}}, equivalent to {{affix|en|re-|move}}. Displaced native {{ncog|ang|āfierran}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/remove",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "removal",
    "surface": "removal",
    "ipa": {
      "uk": "/ɹɪˈmuː.vəl/",
      "us": "/ɹɪˈmu.vəl/"
    },
    "pos": "n",
    "rootIds": [
      "mov"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 2,
    "gloss": "去除，移除；搬迁",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（向后、离开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后·移开"
      },
      {
        "form": "move",
        "lemma": "moveo / motus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动·移动"
      },
      {
        "form": "al",
        "lemma": "-ālium（动作·过程名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动作的过程"
      }
    ],
    "morphemeGloss": "re-(离开) + move(移动) + -al(动作名词)：把东西挪离原位这件事 → 去除、移除；也指搬家",
    "mnemonic": "搬家公司报价单上印着“Removals”——re(挪开) + move(动) + al(这件事)，原来“搬家”在英式英语里就叫 removal",
    "examples": [
      {
        "en": "The removal of the old dam will restore fish to this stretch of the river.",
        "zh": "拆除那座旧水坝将使鱼类重新回到这段河道。"
      }
    ],
    "collocations": [
      "furniture removal",
      "the removal of restrictions",
      "waste removal"
    ],
    "synonyms": [
      "elimination",
      "withdrawal",
      "relocation"
    ],
    "cognates": [
      "move",
      "movement",
      "remove",
      "promote"
    ],
    "irregularities": [
      "root-teaching-required：removal 是 moveo/motus 根的 B2 教学锚点——remove + -al 演示“动词去 e 加 al 变名词”的规则，学生由此看懂 mov 词族的词性转换，而不是把 removal 当新词背。",
      "区域用法：英式英语 removals 指“搬家搬运（服务）”，美式英语更常说 moving；正式语体 removal 指“去除、撤销”（the removal of a ban）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'removal'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|remove|-al<id:nominal>|tree=1|text=+}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/removal",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "promote",
    "surface": "promote",
    "ipa": {
      "uk": "/pɹəˈməʊt/",
      "us": "/pɹəˈmoʊt/"
    },
    "pos": "v",
    "rootIds": [
      "mov"
    ],
    "cefr": "B1",
    "frequencyRank": 1800,
    "difficulty": 2,
    "gloss": "晋升，提拔；推广，促进",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "pro-（向前）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向前·推进"
      },
      {
        "form": "mote",
        "lemma": "moveo / motus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动·移动"
      }
    ],
    "morphemeGloss": "pro-(向前) + mote(moveo 推动)：把人或事向前推动 → 提拔、晋升；把商品向前推到市场 → 推广；促成好事 → 促进",
    "mnemonic": "销售总监在年会上宣布要 promote 三位组长，并说新产品也要 promote 到县城——把人往前推是升职，把货往前推是推广",
    "examples": [
      {
        "en": "The company decided to promote her to regional manager after she doubled the sales figures.",
        "zh": "她把销售额翻了一番后，公司决定提拔她为区域经理。"
      }
    ],
    "collocations": [
      "promote to the rank of",
      "promote a product",
      "promote healthy habits"
    ],
    "synonyms": [
      "advance",
      "further",
      "market"
    ],
    "antonyms": [
      "demote",
      "hinder"
    ],
    "cognates": [
      "move",
      "movement",
      "remove",
      "removal"
    ],
    "irregularities": [
      "root-teaching-required：promote 是 moveo/motus 根的 B1 教学锚点——pro-(向前) + mote(推动) 把“往前推”讲成升职、推广、促进三条义项，学生由此明白 mov 根经前缀换方向就能覆盖职场与市场两大高频场景。",
      "fallback 说明：台账 origin=claude-fallback，Claude 依冻结 originForm moveo/motus 补入（prōmoveō 向前推动的完成分词 prōmōtus），英语读音与英文 Etymology 已审计；池内 countermove 因英语 Pronunciation 无 /.../ IPA 被弃，admove/amove/movant/movent/transmove 等稀有词未收。",
      "词干变形：promote 词面是 mot-（moveo 完成分词词干 motus），并非 move-，教学时按“mov/mot 同根异形”处理，与 remove(移动中) 的 -ove 形成对照。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'promote'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:prōmōtus|tree=1}}\nFrom {{bor|en|la|prōmōtus}}, perfect passive participle of {{m|la|prōmoveō||move forward, advance}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/promote",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-glyph",
    "type": "meaning-mcq",
    "wordIds": [
      "glyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "glyph",
    "options": [
      "字形；（石刻、碑铭上的）刻画符号",
      "岩画；岩石上的刻画",
      "圣书体象形文字；象形符号",
      "圣书体的，象形文字式的；用象形符号表达的"
    ],
    "optionWordIds": [
      "glyph",
      "petroglyph",
      "hieroglyph",
      "hieroglyphic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-glyph",
    "type": "spell",
    "wordIds": [
      "glyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "字形；（石刻、碑铭上的）刻画符号",
    "rootHint": "glyph = 雕刻·刻符",
    "accepted": [
      "glyph"
    ]
  },
  {
    "id": "cloze-glyph-glyph",
    "type": "cloze",
    "wordIds": [
      "glyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The archaeologist counted every ____ carved along the base of the stone pillar.",
    "requiredPos": "n",
    "correctWordId": "glyph",
    "options": [
      "hieroglyphic",
      "glyph",
      "facilitate",
      "colorful"
    ]
  },
  {
    "id": "mcq-hieroglyph",
    "type": "meaning-mcq",
    "wordIds": [
      "hieroglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hieroglyph",
    "options": [
      "浅浮雕；红蓝（立体）影像",
      "字形；（石刻、碑铭上的）刻画符号",
      "圣书体象形文字；象形符号",
      "圣书体的，象形文字式的；用象形符号表达的"
    ],
    "optionWordIds": [
      "anaglyph",
      "glyph",
      "hieroglyph",
      "hieroglyphic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-hieroglyph",
    "type": "spell",
    "wordIds": [
      "hieroglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "圣书体象形文字；象形符号",
    "rootHint": "glyph = 雕刻·刻符",
    "accepted": [
      "hieroglyph"
    ]
  },
  {
    "id": "cloze-glyph-hieroglyph",
    "type": "cloze",
    "wordIds": [
      "hieroglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "On the tomb wall each ____ of an owl or a reed stood for a word in the priests’ language.",
    "requiredPos": "n",
    "correctWordId": "hieroglyph",
    "options": [
      "triune",
      "expend",
      "hieroglyphic",
      "hieroglyph"
    ]
  },
  {
    "id": "mcq-hieroglyphic",
    "type": "meaning-mcq",
    "wordIds": [
      "hieroglyphic"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hieroglyphic",
    "options": [
      "圣书体象形文字；象形符号",
      "字形；（石刻、碑铭上的）刻画符号",
      "浅浮雕；红蓝（立体）影像",
      "圣书体的，象形文字式的；用象形符号表达的"
    ],
    "optionWordIds": [
      "hieroglyph",
      "glyph",
      "anaglyph",
      "hieroglyphic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-hieroglyphic",
    "type": "spell",
    "wordIds": [
      "hieroglyphic"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "圣书体的，象形文字式的；用象形符号表达的",
    "rootHint": "glyph = 雕刻·刻符",
    "accepted": [
      "hieroglyphic"
    ]
  },
  {
    "id": "cloze-glyph-hieroglyphic",
    "type": "cloze",
    "wordIds": [
      "hieroglyphic"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The guide explained why the king’s ____ inscriptions were read from right to left.",
    "requiredPos": "adj",
    "correctWordId": "hieroglyphic",
    "options": [
      "hieroglyphic",
      "glyph",
      "hieroglyph",
      "petroglyph"
    ]
  },
  {
    "id": "mcq-petroglyph",
    "type": "meaning-mcq",
    "wordIds": [
      "petroglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "petroglyph",
    "options": [
      "圣书体的，象形文字式的；用象形符号表达的",
      "岩画；岩石上的刻画",
      "圣书体象形文字；象形符号",
      "字形；（石刻、碑铭上的）刻画符号"
    ],
    "optionWordIds": [
      "hieroglyphic",
      "petroglyph",
      "hieroglyph",
      "glyph"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-petroglyph",
    "type": "spell",
    "wordIds": [
      "petroglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "岩画；岩石上的刻画",
    "rootHint": "glyph = 雕刻·刻符",
    "accepted": [
      "petroglyph"
    ]
  },
  {
    "id": "cloze-glyph-petroglyph",
    "type": "cloze",
    "wordIds": [
      "petroglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Above the dry creek the hikers photographed a ____ of a deer with oversized antlers.",
    "requiredPos": "n",
    "correctWordId": "petroglyph",
    "options": [
      "petroglyph",
      "despond",
      "hieroglyphic",
      "extend"
    ]
  },
  {
    "id": "mcq-anaglyph",
    "type": "meaning-mcq",
    "wordIds": [
      "anaglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anaglyph",
    "options": [
      "岩画；岩石上的刻画",
      "字形；（石刻、碑铭上的）刻画符号",
      "圣书体象形文字；象形符号",
      "浅浮雕；红蓝（立体）影像"
    ],
    "optionWordIds": [
      "petroglyph",
      "glyph",
      "hieroglyph",
      "anaglyph"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-anaglyph",
    "type": "spell",
    "wordIds": [
      "anaglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "浅浮雕；红蓝（立体）影像",
    "rootHint": "glyph = 雕刻·刻符",
    "accepted": [
      "anaglyph"
    ]
  },
  {
    "id": "cloze-glyph-anaglyph",
    "type": "cloze",
    "wordIds": [
      "anaglyph"
    ],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Through the paper glasses the flat poster sprang forward as a red-and-blue ____.",
    "requiredPos": "n",
    "correctWordId": "anaglyph",
    "options": [
      "paternal",
      "aposematic",
      "hieroglyphic",
      "anaglyph"
    ]
  },
  {
    "id": "mm-glyph",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "glyph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'glyph' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "glyph",
    "options": [
      "雕刻·刻符",
      "舌头·方言",
      "洗涤·冲刷",
      "放牧·喂养"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-agent",
    "type": "meaning-mcq",
    "wordIds": [
      "agent"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "agent",
    "options": [
      "代理人，中介；（起作用的）因素、剂",
      "搅动，使动荡；使焦虑不安",
      "代理机构，办事处；（自主行事的）力量、能动性",
      "议事日程；待办事项清单"
    ],
    "optionWordIds": [
      "agent",
      "agitate",
      "agency",
      "agenda"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-agent",
    "type": "spell",
    "wordIds": [
      "agent"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "代理人，中介；（起作用的）因素、剂",
    "rootHint": "ag = 驱动·作为",
    "accepted": [
      "agent"
    ]
  },
  {
    "id": "cloze-ag-agent",
    "type": "cloze",
    "wordIds": [
      "agent"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The landlord handed the keys to an ____ who would show the flat after work.",
    "requiredPos": "n",
    "correctWordId": "agent",
    "options": [
      "cyclic",
      "agent",
      "agitate",
      "agile"
    ]
  },
  {
    "id": "mcq-agile",
    "type": "meaning-mcq",
    "wordIds": [
      "agile"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "agile",
    "options": [
      "敏捷的，灵活的",
      "代理机构，办事处；（自主行事的）力量、能动性",
      "议事日程；待办事项清单",
      "代理人，中介；（起作用的）因素、剂"
    ],
    "optionWordIds": [
      "agile",
      "agency",
      "agenda",
      "agent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-agile",
    "type": "spell",
    "wordIds": [
      "agile"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "敏捷的，灵活的",
    "rootHint": "ag = 驱动·作为",
    "accepted": [
      "agile"
    ]
  },
  {
    "id": "cloze-ag-agile",
    "type": "cloze",
    "wordIds": [
      "agile"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Despite the loose gravel the young climber stayed ____ on the steep path.",
    "requiredPos": "adj",
    "correctWordId": "agile",
    "options": [
      "agile",
      "agency",
      "agent",
      "agenda"
    ]
  },
  {
    "id": "mcq-agitate",
    "type": "meaning-mcq",
    "wordIds": [
      "agitate"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "agitate",
    "options": [
      "议事日程；待办事项清单",
      "代理人，中介；（起作用的）因素、剂",
      "搅动，使动荡；使焦虑不安",
      "敏捷的，灵活的"
    ],
    "optionWordIds": [
      "agenda",
      "agent",
      "agitate",
      "agile"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-agitate",
    "type": "spell",
    "wordIds": [
      "agitate"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "搅动，使动荡；使焦虑不安",
    "rootHint": "ag = 驱动·作为",
    "accepted": [
      "agitate"
    ]
  },
  {
    "id": "cloze-ag-agitate",
    "type": "cloze",
    "wordIds": [
      "agitate"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Stirring the paint too hard will only ____ it and trap bubbles in the finish.",
    "requiredPos": "v",
    "correctWordId": "agitate",
    "options": [
      "agenda",
      "agile",
      "agitate",
      "agency"
    ]
  },
  {
    "id": "mcq-agenda",
    "type": "meaning-mcq",
    "wordIds": [
      "agenda"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "agenda",
    "options": [
      "搅动，使动荡；使焦虑不安",
      "议事日程；待办事项清单",
      "代理人，中介；（起作用的）因素、剂",
      "代理机构，办事处；（自主行事的）力量、能动性"
    ],
    "optionWordIds": [
      "agitate",
      "agenda",
      "agent",
      "agency"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-agenda",
    "type": "spell",
    "wordIds": [
      "agenda"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "议事日程；待办事项清单",
    "rootHint": "ag = 驱动·作为",
    "accepted": [
      "agenda"
    ]
  },
  {
    "id": "cloze-ag-agenda",
    "type": "cloze",
    "wordIds": [
      "agenda"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Adding three new topics turned the short meeting into a packed ____.",
    "requiredPos": "n",
    "correctWordId": "agenda",
    "options": [
      "agile",
      "planar",
      "agenda",
      "agitate"
    ]
  },
  {
    "id": "mcq-agency",
    "type": "meaning-mcq",
    "wordIds": [
      "agency"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "agency",
    "options": [
      "搅动，使动荡；使焦虑不安",
      "代理人，中介；（起作用的）因素、剂",
      "议事日程；待办事项清单",
      "代理机构，办事处；（自主行事的）力量、能动性"
    ],
    "optionWordIds": [
      "agitate",
      "agent",
      "agenda",
      "agency"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-agency",
    "type": "spell",
    "wordIds": [
      "agency"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "代理机构，办事处；（自主行事的）力量、能动性",
    "rootHint": "ag = 驱动·作为",
    "accepted": [
      "agency"
    ]
  },
  {
    "id": "cloze-ag-agency",
    "type": "cloze",
    "wordIds": [
      "agency"
    ],
    "rootIds": [
      "ag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The couple signed with a local ____ to handle the paperwork for their adoption.",
    "requiredPos": "n",
    "correctWordId": "agency",
    "options": [
      "transport",
      "agile",
      "agitate",
      "agency"
    ]
  },
  {
    "id": "mm-ag",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ag",
    "options": [
      "卵·蛋",
      "观察",
      "驱动·作为",
      "硬化·僵硬"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-demagogue",
    "type": "meaning-mcq",
    "wordIds": [
      "demagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "demagogue",
    "options": [
      "教育学，教学法",
      "教师，教书先生（略带学究气）",
      "教学法的；教育学的；有教导意味的",
      "煽动家，蛊惑民心的政客"
    ],
    "optionWordIds": [
      "pedagogy",
      "pedagogue",
      "pedagogical",
      "demagogue"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-demagogue",
    "type": "spell",
    "wordIds": [
      "demagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "煽动家，蛊惑民心的政客",
    "rootHint": "ag-lead = 引导·带领",
    "accepted": [
      "demagogue"
    ]
  },
  {
    "id": "cloze-ag-lead-demagogue",
    "type": "cloze",
    "wordIds": [
      "demagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The crowd cheered the ____ until a reporter asked how he planned to pay for it all.",
    "requiredPos": "n",
    "correctWordId": "demagogue",
    "options": [
      "primary",
      "extend",
      "demagogue",
      "pedagogical"
    ]
  },
  {
    "id": "mcq-pedagogue",
    "type": "meaning-mcq",
    "wordIds": [
      "pedagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pedagogue",
    "options": [
      "犹太会堂；犹太教聚会礼拜的场所",
      "教师，教书先生（略带学究气）",
      "教育学，教学法",
      "教学法的；教育学的；有教导意味的"
    ],
    "optionWordIds": [
      "synagogue",
      "pedagogue",
      "pedagogy",
      "pedagogical"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-pedagogue",
    "type": "spell",
    "wordIds": [
      "pedagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "教师，教书先生（略带学究气）",
    "rootHint": "ag-lead = 引导·带领",
    "accepted": [
      "pedagogue"
    ]
  },
  {
    "id": "cloze-ag-lead-pedagogue",
    "type": "cloze",
    "wordIds": [
      "pedagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Our history teacher was a tireless ____ who made every student take notes in ink.",
    "requiredPos": "n",
    "correctWordId": "pedagogue",
    "options": [
      "pedagogical",
      "prepare",
      "lucid",
      "pedagogue"
    ]
  },
  {
    "id": "mcq-pedagogy",
    "type": "meaning-mcq",
    "wordIds": [
      "pedagogy"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pedagogy",
    "options": [
      "教育学，教学法",
      "教师，教书先生（略带学究气）",
      "煽动家，蛊惑民心的政客",
      "犹太会堂；犹太教聚会礼拜的场所"
    ],
    "optionWordIds": [
      "pedagogy",
      "pedagogue",
      "demagogue",
      "synagogue"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-pedagogy",
    "type": "spell",
    "wordIds": [
      "pedagogy"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "教育学，教学法",
    "rootHint": "ag-lead = 引导·带领",
    "accepted": [
      "pedagogy"
    ]
  },
  {
    "id": "cloze-ag-lead-pedagogy",
    "type": "cloze",
    "wordIds": [
      "pedagogy"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her research compares two classrooms to see which ____ produces stronger readers.",
    "requiredPos": "n",
    "correctWordId": "pedagogy",
    "options": [
      "verisimilar",
      "pedagogy",
      "describe",
      "pedagogical"
    ]
  },
  {
    "id": "mcq-synagogue",
    "type": "meaning-mcq",
    "wordIds": [
      "synagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "synagogue",
    "options": [
      "犹太会堂；犹太教聚会礼拜的场所",
      "煽动家，蛊惑民心的政客",
      "教育学，教学法",
      "教师，教书先生（略带学究气）"
    ],
    "optionWordIds": [
      "synagogue",
      "demagogue",
      "pedagogy",
      "pedagogue"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-synagogue",
    "type": "spell",
    "wordIds": [
      "synagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "犹太会堂；犹太教聚会礼拜的场所",
    "rootHint": "ag-lead = 引导·带领",
    "accepted": [
      "synagogue"
    ]
  },
  {
    "id": "cloze-ag-lead-synagogue",
    "type": "cloze",
    "wordIds": [
      "synagogue"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "On festival mornings the whole neighborhood walked together to the ____.",
    "requiredPos": "n",
    "correctWordId": "synagogue",
    "options": [
      "pedagogical",
      "decide",
      "demonstrate",
      "synagogue"
    ]
  },
  {
    "id": "mcq-pedagogical",
    "type": "meaning-mcq",
    "wordIds": [
      "pedagogical"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pedagogical",
    "options": [
      "教学法的；教育学的；有教导意味的",
      "煽动家，蛊惑民心的政客",
      "教育学，教学法",
      "犹太会堂；犹太教聚会礼拜的场所"
    ],
    "optionWordIds": [
      "pedagogical",
      "demagogue",
      "pedagogy",
      "synagogue"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-pedagogical",
    "type": "spell",
    "wordIds": [
      "pedagogical"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "教学法的；教育学的；有教导意味的",
    "rootHint": "ag-lead = 引导·带领",
    "accepted": [
      "pedagogical"
    ]
  },
  {
    "id": "cloze-ag-lead-pedagogical",
    "type": "cloze",
    "wordIds": [
      "pedagogical"
    ],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new app was clever, but its ____ design ignored how beginners actually learn.",
    "requiredPos": "adj",
    "correctWordId": "pedagogical",
    "options": [
      "pedagogy",
      "demagogue",
      "pedagogical",
      "synagogue"
    ]
  },
  {
    "id": "mm-ag-lead",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ag-lead"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ag-lead' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ag-lead",
    "options": [
      "健谈",
      "雕刻·刻符",
      "真实",
      "引导·带领"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-hegemony",
    "type": "meaning-mcq",
    "wordIds": [
      "hegemony"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hegemony",
    "options": [
      "霸权的，占支配地位的",
      "（对经文等的）阐释，注解",
      "住持，长上（修道院等团体的负责人）",
      "霸权，主导地位；支配权"
    ],
    "optionWordIds": [
      "hegemonic",
      "exegesis",
      "hegumene",
      "hegemony"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-hegemony",
    "type": "spell",
    "wordIds": [
      "hegemony"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "霸权，主导地位；支配权",
    "rootHint": "heg = 引领·霸权",
    "accepted": [
      "hegemony"
    ]
  },
  {
    "id": "cloze-heg-hegemony",
    "type": "cloze",
    "wordIds": [
      "hegemony"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Historians describe the century as one in which maritime trade gave the island its ____.",
    "requiredPos": "n",
    "correctWordId": "hegemony",
    "options": [
      "verify",
      "prolific",
      "hegemonic",
      "hegemony"
    ]
  },
  {
    "id": "mcq-hegemonic",
    "type": "meaning-mcq",
    "wordIds": [
      "hegemonic"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hegemonic",
    "options": [
      "霸权，主导地位；支配权",
      "霸主，盟主；支配国",
      "住持，长上（修道院等团体的负责人）",
      "霸权的，占支配地位的"
    ],
    "optionWordIds": [
      "hegemony",
      "hegemon",
      "hegumene",
      "hegemonic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-hegemonic",
    "type": "spell",
    "wordIds": [
      "hegemonic"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "霸权的，占支配地位的",
    "rootHint": "heg = 引领·霸权",
    "accepted": [
      "hegemonic"
    ]
  },
  {
    "id": "cloze-heg-hegemonic",
    "type": "cloze",
    "wordIds": [
      "hegemonic"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "No single party has held a ____ position in parliament since the coalition formed.",
    "requiredPos": "adj",
    "correctWordId": "hegemonic",
    "options": [
      "exegesis",
      "hegemonic",
      "hegemon",
      "hegumene"
    ]
  },
  {
    "id": "mcq-hegemon",
    "type": "meaning-mcq",
    "wordIds": [
      "hegemon"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hegemon",
    "options": [
      "霸主，盟主；支配国",
      "住持，长上（修道院等团体的负责人）",
      "霸权的，占支配地位的",
      "霸权，主导地位；支配权"
    ],
    "optionWordIds": [
      "hegemon",
      "hegumene",
      "hegemonic",
      "hegemony"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-hegemon",
    "type": "spell",
    "wordIds": [
      "hegemon"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "霸主，盟主；支配国",
    "rootHint": "heg = 引领·霸权",
    "accepted": [
      "hegemon"
    ]
  },
  {
    "id": "cloze-heg-hegemon",
    "type": "cloze",
    "wordIds": [
      "hegemon"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "By 1900 the empire had become the ____ of a loose alliance of smaller states.",
    "requiredPos": "n",
    "correctWordId": "hegemon",
    "options": [
      "inspire",
      "hegemonic",
      "hegemon",
      "melanic"
    ]
  },
  {
    "id": "mcq-exegesis",
    "type": "meaning-mcq",
    "wordIds": [
      "exegesis"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "exegesis",
    "options": [
      "霸主，盟主；支配国",
      "（对经文等的）阐释，注解",
      "霸权的，占支配地位的",
      "霸权，主导地位；支配权"
    ],
    "optionWordIds": [
      "hegemon",
      "exegesis",
      "hegemonic",
      "hegemony"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-exegesis",
    "type": "spell",
    "wordIds": [
      "exegesis"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（对经文等的）阐释，注解",
    "rootHint": "heg = 引领·霸权",
    "accepted": [
      "exegesis"
    ]
  },
  {
    "id": "cloze-heg-exegesis",
    "type": "cloze",
    "wordIds": [
      "exegesis"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The seminar’s reading list included a modern ____ of the prophet’s shortest sayings.",
    "requiredPos": "n",
    "correctWordId": "exegesis",
    "options": [
      "salient",
      "verbose",
      "hegemonic",
      "exegesis"
    ]
  },
  {
    "id": "mcq-hegumene",
    "type": "meaning-mcq",
    "wordIds": [
      "hegumene"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hegumene",
    "options": [
      "霸权的，占支配地位的",
      "霸主，盟主；支配国",
      "住持，长上（修道院等团体的负责人）",
      "霸权，主导地位；支配权"
    ],
    "optionWordIds": [
      "hegemonic",
      "hegemon",
      "hegumene",
      "hegemony"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-hegumene",
    "type": "spell",
    "wordIds": [
      "hegumene"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "住持，长上（修道院等团体的负责人）",
    "rootHint": "heg = 引领·霸权",
    "accepted": [
      "hegumene"
    ]
  },
  {
    "id": "cloze-heg-hegumene",
    "type": "cloze",
    "wordIds": [
      "hegumene"
    ],
    "rootIds": [
      "heg"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the abbey’s old leader died, the brothers chose a new ____ from among themselves.",
    "requiredPos": "n",
    "correctWordId": "hegumene",
    "options": [
      "hegemonic",
      "expel",
      "stable",
      "hegumene"
    ]
  },
  {
    "id": "mm-heg",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "heg"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heg' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "heg",
    "options": [
      "谷粒·颗粒",
      "手",
      "停留·恒在",
      "引领·霸权"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-move",
    "type": "meaning-mcq",
    "wordIds": [
      "move"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "move",
    "options": [
      "移动，搬家；打动（人）",
      "移走，去除；把……免职",
      "晋升，提拔；推广，促进",
      "运动，移动；社会运动"
    ],
    "optionWordIds": [
      "move",
      "remove",
      "promote",
      "movement"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-move",
    "type": "spell",
    "wordIds": [
      "move"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "移动，搬家；打动（人）",
    "rootHint": "mov = 推动·移动",
    "accepted": [
      "move"
    ]
  },
  {
    "id": "cloze-mov-move",
    "type": "cloze",
    "wordIds": [
      "move"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The snail seemed to take an hour to ____ one hand’s width across the path.",
    "requiredPos": "v",
    "correctWordId": "move",
    "options": [
      "removal",
      "sophistry",
      "movement",
      "move"
    ]
  },
  {
    "id": "mcq-movement",
    "type": "meaning-mcq",
    "wordIds": [
      "movement"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "movement",
    "options": [
      "晋升，提拔；推广，促进",
      "运动，移动；社会运动",
      "移走，去除；把……免职",
      "去除，移除；搬迁"
    ],
    "optionWordIds": [
      "promote",
      "movement",
      "remove",
      "removal"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-movement",
    "type": "spell",
    "wordIds": [
      "movement"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "运动，移动；社会运动",
    "rootHint": "mov = 推动·移动",
    "accepted": [
      "movement"
    ]
  },
  {
    "id": "cloze-mov-movement",
    "type": "cloze",
    "wordIds": [
      "movement"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Soldiers stood so still that only the ____ of an eyelid would give them away.",
    "requiredPos": "n",
    "correctWordId": "movement",
    "options": [
      "move",
      "movement",
      "promote",
      "remove"
    ]
  },
  {
    "id": "mcq-remove",
    "type": "meaning-mcq",
    "wordIds": [
      "remove"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "remove",
    "options": [
      "晋升，提拔；推广，促进",
      "运动，移动；社会运动",
      "去除，移除；搬迁",
      "移走，去除；把……免职"
    ],
    "optionWordIds": [
      "promote",
      "movement",
      "removal",
      "remove"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-remove",
    "type": "spell",
    "wordIds": [
      "remove"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "移走，去除；把……免职",
    "rootHint": "mov = 推动·移动",
    "accepted": [
      "remove"
    ]
  },
  {
    "id": "cloze-mov-remove",
    "type": "cloze",
    "wordIds": [
      "remove"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Use a damp cloth to ____ the pencil marks without scratching the desk.",
    "requiredPos": "v",
    "correctWordId": "remove",
    "options": [
      "microbiology",
      "remove",
      "movement",
      "removal"
    ]
  },
  {
    "id": "mcq-removal",
    "type": "meaning-mcq",
    "wordIds": [
      "removal"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "removal",
    "options": [
      "移走，去除；把……免职",
      "移动，搬家；打动（人）",
      "运动，移动；社会运动",
      "去除，移除；搬迁"
    ],
    "optionWordIds": [
      "remove",
      "move",
      "movement",
      "removal"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-removal",
    "type": "spell",
    "wordIds": [
      "removal"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "去除，移除；搬迁",
    "rootHint": "mov = 推动·移动",
    "accepted": [
      "removal"
    ]
  },
  {
    "id": "cloze-mov-removal",
    "type": "cloze",
    "wordIds": [
      "removal"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ____ of the toll booths cut ten minutes from every morning commute.",
    "requiredPos": "n",
    "correctWordId": "removal",
    "options": [
      "promote",
      "removal",
      "move",
      "remove"
    ]
  },
  {
    "id": "mcq-promote",
    "type": "meaning-mcq",
    "wordIds": [
      "promote"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "promote",
    "options": [
      "运动，移动；社会运动",
      "移动，搬家；打动（人）",
      "晋升，提拔；推广，促进",
      "移走，去除；把……免职"
    ],
    "optionWordIds": [
      "movement",
      "move",
      "promote",
      "remove"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-promote",
    "type": "spell",
    "wordIds": [
      "promote"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "晋升，提拔；推广，促进",
    "rootHint": "mov = 推动·移动",
    "accepted": [
      "promote"
    ]
  },
  {
    "id": "cloze-mov-promote",
    "type": "cloze",
    "wordIds": [
      "promote"
    ],
    "rootIds": [
      "mov"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The coach wants to ____ the talented reserve player into the first team.",
    "requiredPos": "v",
    "correctWordId": "promote",
    "options": [
      "removal",
      "promote",
      "ballista",
      "movement"
    ]
  },
  {
    "id": "mm-mov",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "mov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mov' group-30"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mov",
    "options": [
      "推动·移动",
      "园圃·庭园",
      "灼热·暖",
      "法则·秩序"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-glyph-glyph",
    "translation": "考古学家数清了石柱底座上凿出的每一个字形。",
    "explanation": "carved along the base of the stone pillar 说明空位是被凿在石头上的单数名词；glyph(γλύφω 雕刻) 本义就是“被刻出来的符号”，与 carved 直接呼应，故选 glyph；hieroglyph 必须带 hiero-(神圣) 限定、专指圣书体，petroglyph 必须是天然岩壁载体，anaglyph 是浅浮雕或红蓝立体影像，此句既无神圣语境也无岩壁或立体观看条件，三者均不成立。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-glyph-hieroglyph",
    "translation": "墓室墙上，每一个猫头鹰或芦苇的象形符号都代表祭司语言里的一个词。",
    "explanation": "tomb wall 与 owl、reed 的图画形象指向古埃及墓葬书写；hiero-(神圣) + glyph(刻符) 即“刻给神看的符号”，与墓墙语境吻合，故选 hieroglyph；glyph 泛指任何刻画符号、缺少神圣语境，petroglyph 只能刻在天然岩石上，anaglyph 是浅浮雕或红蓝立体影像，均无法“代表祭司语言里的一个词”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-glyph-hieroglyphic",
    "translation": "导游解释了为什么国王的象形文字铭文要从右向左读。",
    "explanation": "空位修饰 inscriptions，需要形容词；-ic 是典型形容词尾，hiero-(神圣) + glyph(雕刻) 组合即“圣书体的”，故选 hieroglyphic；hieroglyph、petroglyph、anaglyph 都是名词，词性不符，不能直接修饰 inscriptions，而铭文从右向左读正是古埃及圣书体的书写规则。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-glyph-petroglyph",
    "translation": "徒步者在干涸的小溪上方拍下了一幅长着夸张鹿角的鹿的岩画。",
    "explanation": "above the dry creek 提供天然岩壁载体，photographed a ____ of a deer 说明空位是单数名词；petro-(岩石) + glyph(刻符) 即“刻在石头上的图画”，故选 petroglyph；hieroglyph 必须是神圣书写系统而非野外岩画，glyph 太泛且不点明岩石载体，anaglyph 是浅浮雕或立体影像，干涸溪谷的石壁上并无立体观看条件。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-glyph-anaglyph",
    "translation": "透过纸眼镜，那张平面海报以红蓝立体影像的形式向前凸出。",
    "explanation": "through the paper glasses 与 red-and-blue 提示滤光观看方式，flat poster sprang forward 说明空位是能产生立体感的单数名词；ana-(向上、凸起) + glyph(雕刻) 即“凸出平面的影像”，故选 anaglyph；glyph、hieroglyph、petroglyph 均为刻在硬质材料上的符号，不会因眼镜而从平面海报上弹出，三者都与滤光立体成像无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-agent",
    "translation": "房东把钥匙交给一位下班后会带人看房的代理人。",
    "explanation": "handed the keys to an ____ 中空位是 an 后的单数可数名词，且后接 who would show the flat，指替房东办事的人；ag(驱动、做事) + -ent(正在做的人) 即“替你把事驱动起来的人”，故选 agent；agile 是形容词、词性不符，agitate 是动词，agenda 是待办清单不会“带人看房”，agency 虽可指机构，但 an agency 后通常不用 who 指代具体办事的人，此处语境锁定个人。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-agile",
    "translation": "尽管碎石松动，那位年轻攀登者在陡峭的山路上仍保持着敏捷的身手。",
    "explanation": "Despite the loose gravel 与 on the steep path 提示脚下不稳，stayed ____ 需要形容词描述身体控制力；ag(行动) + -ile(具有…性质的) 即“行动轻快的”，故选 agile；agent 与 agency 是名词、不能作 stayed 的表语，agitate 是动词，agenda 是清单，三者词性均不符，唯有形容词能说明攀登者在松动碎石上保持的灵活状态。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-agitate",
    "translation": "把油漆搅得太猛只会让它翻腾，把气泡裹进漆面。",
    "explanation": "Stirring the paint too hard 与 trap bubbles 说明空位是及物动词，描述过度搅拌带来的后果；ag(驱动) + -itate(反复地去做) 即“反复来回推动”，故选 agitate；agent、agenda、agency 均为名词，无法作 will 后的谓语，agile 是形容词、不能带宾语 it，四者中只有动词 agitate 能与 stir 形成同义呼应并支配油漆。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-agenda",
    "translation": "新增三个议题后，原本简短的会议变成了一份排得满满的日程。",
    "explanation": "Adding three new topics 与 a packed ____ 说明空位是单数名词，指被议题填满的一份列表；ag(做) + -enda(应当被做的事) 即“一串该做的事”，故选 agenda；agent 与 agency 指人或机构、不会被 topics 填满，agile 是形容词、agitate 是动词，词性均不符，唯有 agenda 能承载“议题多到排满”的说法。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-agency",
    "translation": "这对夫妇与当地一家机构签约，由其代办收养手续。",
    "explanation": "signed with a local ____ 与 handle the paperwork 说明空位是单数名词，指受托承办事务的组织；ag(做事) + -ency(…的机构) 即“替人驱动事务的机构”，故选 agency；agent 多指具体个人，且 signed with an agent 通常还要补出具体人名，agile 是形容词、agitate 是动词、agenda 是会议清单，三者词性或语义均不匹配，代办整套收养手续的只能是机构。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-lead-demagogue",
    "translation": "人群为那个煽动家欢呼，直到一位记者追问钱从何而来。",
    "explanation": "The crowd cheered the ____ 说明空位是单数名词，且后接 until a reporter asked… 显示此人靠煽动获取拥戴；demo-(民众) + -agog(引导者) 即“引导民众的人”，近代转为贬义的“煽动家”，故选 demagogue；pedagogue 只引导儿童、与成年选民和记者无关，pedagogy 是学科不是人，synagogue 是聚会场所、不会被欢呼，pedagogical 是形容词、不能作 cheered 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-lead-pedagogue",
    "translation": "我们的历史老师是位不知疲倦的教书先生，要求每个学生都用钢笔做笔记。",
    "explanation": "Our history teacher was a ____ 说明空位是单数名词，与 teacher 同指授课者；ped-(儿童) + -agog(引导者) 即“引导学生的人”，故选 pedagogue；demagogue 引导的是民众且含煽动贬义，与课堂笔记场景不符，pedagogy 是学问、synagogue 是场所，均不能与 teacher 并列指人，pedagogical 是形容词、词性不通。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-lead-pedagogy",
    "translation": "她的研究比较两个班级，看哪种教学法能培养出阅读能力更强的学生。",
    "explanation": "compares two classrooms 与 produces stronger readers 说明空位是单数名词，指被比较的一种教学方法体系；ped-(儿童) + -agog(引导) + -y(学问) 即“引导儿童的学问”，故选 pedagogy；demagogue 与 pedagogue 都是“人”，无法被 classroom 实验产出阅读效果，synagogue 是聚会场所，pedagogical 是形容词、不能作 which 后的名词，三者词性或语义均排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-lead-synagogue",
    "translation": "节日上午，整个街区的人一起步行前往犹太会堂。",
    "explanation": "On festival mornings 与 the whole neighborhood walked together 说明空位是单数名词，大家同行前往的聚会场所；syn-(共同) + -agog(引领聚集) 即“把人领到一处的聚会”，故选 synagogue；demagogue 与 pedagogue 是“人”、pedagogy 是学科，都不能成为人群步行前往的地点，pedagogical 是形容词、词性不符，唯有 synagogue 能同时承载“节日”“众人同行”“场所”三层线索。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-ag-lead-pedagogical",
    "translation": "这个新应用很巧妙，但它的教学设计忽略了初学者实际的学习方式。",
    "explanation": "The new app was clever, but its ____ design 说明空位是修饰 design 的形容词，且与“忽略初学者如何学习”构成转折；ped-(儿童、学习者) + -agog(引导) + -ical(…的) 即“教学法上的”，故选 pedagogical；demagogue、pedagogue、pedagogy、synagogue 四词均为名词，不能修饰 design，词性直接排除，而“设计是否适配初学者”正是教学法层面的评判。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-heg-hegemony",
    "translation": "历史学家把那个世纪描述为：海上贸易赋予该岛霸权地位。",
    "explanation": "gave the island its ____ 说明空位是单数名词，指由贸易带来的支配性地位；heg-(引领) + -emony(领导权、支配地位) 即“居于引领、支配的位置”，故选 hegemony；hegemonic 是形容词、不能作 gave 的宾语，hegemon 指具体的霸主实体而非地位，exegesis 是文本阐释、与贸易无关，hegumene 是修道院长上，均不能由海上贸易“赋予”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-heg-hegemonic",
    "translation": "自联合政府成立以来，没有任何单一政党在议会中占据霸权地位。",
    "explanation": "No single party has held a ____ position 说明空位是修饰 position 的形容词；heg-(引领、支配) + -emonic(…的) 即“处于主导地位的”，故选 hegemonic；hegemony 与 hegemon、exegesis、hegumene 均为名词，不能直接修饰 position，词性即排除，而“政党在议会中的支配性地位”正是 hegemonic 的典型用法。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-heg-hegemon",
    "translation": "到 1900 年，那个帝国已成为由若干小国组成的松散联盟的霸主。",
    "explanation": "had become the ____ of a loose alliance 说明空位是单数名词，指联盟中居首的实体；hegemon 即希腊 ἡγεμών“领袖、统帅”，指具体居支配地位的国家或势力，故选 hegemon；hegemony 指地位、状态而非实体，不能“成为联盟的……”并由 of 引出成员，hegemonic 是形容词，exegesis 是阐释行为，hegumene 是修道院长上，四者语义均不匹配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-heg-exegesis",
    "translation": "研讨班的阅读书目里包括一部对那位先知最短箴言的现代阐释。",
    "explanation": "reading list 与 a modern ____ of the prophet’s sayings 说明空位是单数名词，指对文本的解释性著作；ex-(向外) + -heg(引领讲解) + -esis(过程) 即“把意思引领出来的阐释”，故选 exegesis；hegemony 与 hegemon、hegumene 均指向权力或职务、无法解释箴言，hegemonic 是形容词、不能作 of 前的名词，唯有 exegesis 能与 reading list 和 of the sayings 构成语义搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-heg-hegumene",
    "translation": "老住持去世后，修士们从自己人中选出了一位新住持。",
    "explanation": "the abbey’s old leader died 与 the brothers chose a new ____ 说明空位是单数名词，指修道团体的新首领；hēgoumenos 本是 ἡγέομαι「引领」的现在分词“引领着的人”，借入英语作修道院长上，故选 hegumene；hegemon 多指国家或势力层面的霸主、不用于修道院职务，hegemony 是地位名词、hegemonic 是形容词，exegesis 是阐释，四者都无法由修士在内部选举产生。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-mov-move",
    "translation": "那只蜗牛似乎花了整整一个小时，才在小径上挪动了一掌宽的距离。",
    "explanation": "The snail seemed to take an hour to ____ one hand’s width 说明空位是不定式动词，描述缓慢改变位置；moveo/motus 本义“移动”，故选 move；remove 需带宾语且强调“移走、去除”，此处只有蜗牛自身位移、并无被挪走的对象，movement 是名词、不能作 to 后的动词，removal 亦为名词，promote 指提拔或推广、与蜗牛爬行无关，四者词性或语义均排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-mov-movement",
    "translation": "士兵们纹丝不动，只有眼皮的一次眨动才会暴露他们。",
    "explanation": "stood so still that only the ____ of an eyelid 说明空位是 of 前的单数名词，与 still 构成对比、指身体某处的微小动作；move + -ment 构成“动作”名词，故选 movement；move 与 remove、promote 均为动词、不能置于 the 与 of 之间，removal 指去除或搬迁这一整体事件、不与 of an eyelid 搭配指眼皮活动，唯有 movement 能表达“身体部位的微小动作”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-mov-remove",
    "translation": "用一块湿布擦掉铅笔痕迹，别刮花桌面。",
    "explanation": "Use a damp cloth to ____ the pencil marks 说明空位是不定式动词，后接被处理的对象；re-(挪开) + move(动) 即“把某物挪离原位”，故选 remove；move 单用只表示位置挪动、不如 remove 贴合“清掉痕迹”的去除义，movement 与 removal 是名词、不能作 to 后的动词，promote 指晋升或推广、不会让铅笔印消失，词义直接锁定 remove。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-mov-removal",
    "translation": "拆除收费站后，每天早上的通勤时间缩短了十分钟。",
    "explanation": "The ____ of the toll booths cut ten minutes 说明空位是 of 前的单数名词，指对收费站采取的处置行为；re-(离开) + move(移动) + -al(动作名词) 即“把收费站挪离原位这件事”，故选 removal；remove、move、promote 都是动词，不能作 The 后接 of 的名词短语中心语，movement 指运动或移动过程、与 cut ten minutes from the commute 的因果描述不符，唯有 removal 能与 of the toll booths 构成“拆除”之义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "questionId": "cloze-mov-promote",
    "translation": "教练想把那名出色的替补球员提拔进一线队。",
    "explanation": "The coach wants to ____ the talented reserve player into the first team 说明空位是不定式动词，结果是球员进入更高层级的队伍；pro-(向前) + mote(推动) 即“把人往前推”，故选 promote；move 与 remove 只表示位置挪动、无法表达“晋升到一线队”的层级提升，movement 与 removal 是名词、不能作 to 后的动词，promote 恰是体育语境中“提拔球员进主力阵容”的固定用法。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "glyph",
    "senses": [
      {
        "sense": "刻出来的符号",
        "gloss": "glýphō 雕刻 → 一个被凿出的字形",
        "hook": "石匠凿子落在石碑上的第一道痕",
        "words": [
          "glyph"
        ]
      },
      {
        "sense": "刻给神看的字",
        "gloss": "hiero- 神圣 + glyph 刻符",
        "hook": "罗塞塔石碑展柜前排长队的游客",
        "words": [
          "hieroglyph",
          "hieroglyphic"
        ]
      },
      {
        "sense": "石上的画",
        "gloss": "petro- 岩石 + glyph 刻符",
        "hook": "峡谷石壁上几千年前的鹿群与手印",
        "words": [
          "petroglyph"
        ]
      },
      {
        "sense": "凸出的像",
        "gloss": "ana- 向上 + glyph 雕刻",
        "hook": "红蓝纸眼镜里忽然立起来的海报",
        "words": [
          "anaglyph"
        ]
      }
    ],
    "memoryHook": "γλύφω / γλυφή / γλυπτός「雕刻·刻符」：光溜溜一个 glyph 是刻出来的字，前面站个 hiero- 就成了神庙里的 hieroglyph，换成 petro- 就刻到野外岩壁上成了 petroglyph，ana- 把它顶出平面就成了 anaglyph——五词共用一把凿子，变的只是“刻在哪、给谁看、凸不凸”。",
    "analogies": [
      "glyph 与 hieroglyph 是泛刻与圣刻：glyph 是任何刻出来的符号，hieroglyph 多一个 hiero-(神圣) 限定，专指古埃及那套刻给神看的字体。",
      "petroglyph 与 anaglyph 是载体之别：petroglyph 把 glyph 刻死在天然岩石上，anaglyph 则用 ana-(向上) 让影像从平面里凸出来，一个比的是石头，一个比的是纵深。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "rootId": "ag",
    "senses": [
      {
        "sense": "正在做事的人",
        "gloss": "ago + -ēns：正在驱动事情的人或物",
        "hook": "替你谈租约的那个人",
        "words": [
          "agent"
        ]
      },
      {
        "sense": "行动轻快",
        "gloss": "ago + -ilis：驱动起来轻快的性质",
        "hook": "变向过人摸不到衣角的后卫",
        "words": [
          "agile"
        ]
      },
      {
        "sense": "反复驱动",
        "gloss": "ago + -itāre：一再推动",
        "hook": "来回晃那壶煮坏的咖啡",
        "words": [
          "agitate"
        ]
      },
      {
        "sense": "该做的事",
        "gloss": "ago + -endum：等着被驱动完成的事项",
        "hook": "会议室白板上的五条待办",
        "words": [
          "agenda"
        ]
      },
      {
        "sense": "做事的机构",
        "gloss": "ago + -entia：替人驱动事务的机构或状态",
        "hook": "挂着“代理”招牌的一屋子人",
        "words": [
          "agency"
        ]
      }
    ],
    "memoryHook": "ago / actus「驱动·作为」：正在驱动事情的人是 agent，驱动得轻快是 agile，反复驱动是 agitate，等着被驱动的一串事项是 agenda，一群人合起来替人驱动就是 agency——五词是同一台发动机的五种转法。",
    "analogies": [
      "agent 与 agency 是 ag 的人与机构：agent 是替你驱动事情的那个人，agency 是容纳许多 agent、成建制替人驱动事务的地方。",
      "agile 与 agitate 是 ag 的可控与失控：agile 是把劲儿用得又快又稳，agitate 是劲儿来回乱使，东西被搅得动荡、人心被搅得不安。",
      "agenda 与 agent 是 ag 的物与人：agenda 是“等着被做的那串事”，agent 是“替你去做那串事的人”，一张清单与一个跑腿者正好配对。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "rootId": "ag-lead",
    "senses": [
      {
        "sense": "引导民众",
        "gloss": "demo- 民众 + agog- 引导 → 煽动家",
        "hook": "广场上越举越高的話筒",
        "words": [
          "demagogue"
        ]
      },
      {
        "sense": "引导儿童",
        "gloss": "ped- 儿童 + agog- 引导 → 教师",
        "hook": "把孩子领去学堂的那个人",
        "words": [
          "pedagogue"
        ]
      },
      {
        "sense": "引导的学问与属性",
        "gloss": "pedagogy = ped- + agog- + -y；pedagogical 加 -ical",
        "hook": "论文题目里的“游戏化教学”",
        "words": [
          "pedagogy",
          "pedagogical"
        ]
      },
      {
        "sense": "聚到一处",
        "gloss": "syn- 一起 + agog- 引领 → 会堂",
        "hook": "周五傍晚朝同一扇门走的人群",
        "words": [
          "synagogue"
        ]
      }
    ],
    "memoryHook": "ἄγω / ἀγωγός「引导·带领」：把 demo-(民众) 领起来是 demagogue，把 ped-(儿童) 领起来是 pedagogue，把这件事做成学问是 pedagogy、做成属性是 pedagogical，用 syn-(一起) 把人领到一处是 synagogue——领的对象一换，词就换，根始终是“领着走”。",
    "analogies": [
      "demagogue 与 pedagogue 是 agog 的两种“领”：同样是“引导者”，领民众走向广场的是 demagogue，领儿童走向课堂的是 pedagogue——对象决定褒贬。",
      "pedagogue、pedagogy、pedagogical 是 agog 的人、学、性三连：同一条 ped- + agog- 链，接人就是教师，接 -y 就是教育学，接 -ical 就是“教学法的”。",
      "synagogue 与 pedagogy 是 agog 的聚与教：syn- 把人领到一处形成聚会场所，ped- 把孩子领着走形成一门学问，同是“引领”，一个收人、一个育人。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "rootId": "heg",
    "senses": [
      {
        "sense": "居首的支配地位",
        "gloss": "ἡγεμονία：引领而成的霸权",
        "hook": "海上贸易喂出来的岛国地位",
        "words": [
          "hegemony"
        ]
      },
      {
        "sense": "处于主导的",
        "gloss": "hegemony + -ic",
        "hook": "一家独大、旁人只能跟跑的平台",
        "words": [
          "hegemonic"
        ]
      },
      {
        "sense": "霸主实体",
        "gloss": "ἡγεμών 领袖、统帅",
        "hook": "联盟里那个说了算的老大哥",
        "words": [
          "hegemon"
        ]
      },
      {
        "sense": "引领出意义",
        "gloss": "ἐξ- 出 + ἡγέομαι 引领 + -σις",
        "hook": "教授把经文里的意思一句句牵出来",
        "words": [
          "exegesis"
        ]
      },
      {
        "sense": "修道团体的长上",
        "gloss": "ἡγούμενος 引领着的人",
        "hook": "修士们推举出来的新住持",
        "words": [
          "hegumene"
        ]
      }
    ],
    "memoryHook": "ἄγω / ἡγέομαι / ἡγούμενος「引领·霸权」：一个国家带头是 hegemon，它坐拥的地位是 hegemony，形容它势力大用 hegemonic；把经文的意思“引领出来”是 exegesis，把修道院里的人“领着走”是 hegumene——五词都在问同一个“谁在前面带路”。",
    "analogies": [
      "hegemon 与 hegemony 是 heg 的“实体”与“地位”：hegemon 是站在前头带路的那个国家或势力，hegemony 是它靠带路积累出来的那块地盘。",
      "exegesis 与 hegemon 是 heg 的文与武：hegemon 用实力把国家领在前头，exegesis 用讲解把读者领过文本，同一“引领”，一个领疆土，一个领意义。",
      "hegumene 与 hegemon 是 heg 的内与外：hegemon 领的是一国或联盟，hegumene 领的是一个修道团体，都是 ἡγ-“居前引导”，只是场域大小不同。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  },
  {
    "rootId": "mov",
    "senses": [
      {
        "sense": "使脱离原位",
        "gloss": "moveo：改变位置，也改变心意",
        "hook": "搬家那天满屋喊的那声号子",
        "words": [
          "move"
        ]
      },
      {
        "sense": "动作汇成潮流",
        "gloss": "move + -mentum",
        "hook": "从几名学生滚成全国性的浪潮",
        "words": [
          "movement"
        ]
      },
      {
        "sense": "向后挪开",
        "gloss": "re- + moveo",
        "hook": "厨房里一根根挑出的鱼刺",
        "words": [
          "remove"
        ]
      },
      {
        "sense": "挪开这件事",
        "gloss": "remove + -al",
        "hook": "英式搬家卡车侧面印的 Removals",
        "words": [
          "removal"
        ]
      },
      {
        "sense": "向前推",
        "gloss": "pro- + moveo",
        "hook": "年会上念名字的升职名单",
        "words": [
          "promote"
        ]
      }
    ],
    "memoryHook": "moveo / motus「推动·移动」：自己动是 move，动的过程是 movement，re-(向后) 挪开是 remove，这件事是 removal，pro-(向前) 推是 promote——mov/mot 就是一台车，前缀决定往哪个方向开。",
    "analogies": [
      "remove 与 promote 是 mov 的两个方向：remove 用 re-(向后) 把东西挪离原位，promote 用 pro-(向前) 把人或货推往前头，同一个 moveo，前缀一反一正。",
      "move 与 movement 是 mov 的动词与名词：move 是“动”这个动作本身，movement 是动作沉淀下来的形态——身体的动作或社会的潮流。",
      "removal 与 promotion 是 mov 的撤与升：removal 把人或物撤下原位，promote 把人或事推上更高处，职场里一纸调令的两头。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-30.draft.ts（group-30）"
      ]
    }
  }
];
