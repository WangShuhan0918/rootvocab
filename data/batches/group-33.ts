/**
 * 组批次 group-33（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "intrude",
    "surface": "intrude",
    "ipa": {
      "uk": "/ɪnˈtɹuːd/",
      "us": "/ɪnˈtɹuːd/"
    },
    "pos": "v",
    "rootIds": [
      "trud"
    ],
    "cefr": "B2",
    "frequencyRank": 3200,
    "difficulty": 2,
    "gloss": "闯入，侵入",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-（朝、向内）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝里、向内"
      },
      {
        "form": "trud",
        "lemma": "trudo / trusus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推挤·闯入",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ēre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做这个推的动作"
      }
    ],
    "morphemeGloss": "in-(朝、向内) + trud-(推、挤) + -e(-ēre 动词尾)：朝里硬推进去 → 闯入、侵入",
    "mnemonic": "面试进行到一半，推销员没敲门就推门探头——他那一“朝里硬推”，就是 in(内) + trud(推)，intrude。",
    "examples": [
      {
        "en": "The hikers managed to intrude into the reserve without a permit, so the ranger wrote down their names.",
        "zh": "那几位徒步者擅自闯入了保护区，护林员记下了他们的名字。"
      }
    ],
    "collocations": [
      "intrude on someone's privacy",
      "intrude into a room",
      "guests who intrude"
    ],
    "synonyms": [
      "trespass",
      "encroach",
      "butt in"
    ],
    "cognates": [
      "extrude",
      "protrude",
      "obtrude",
      "abstruse"
    ],
    "irregularities": [
      "root-teaching-required：intrude 是 trudo/trusus「推挤·闯入」根 B2 入口——in-(朝内) + trud-(推) + -e(动词尾) 把“闯入”还原成“朝里硬推进去”，学生由此抓住 trud- 家族“推”的意象，再进 extrude(朝外挤) / protrude(朝前凸) / obtrude(朝人强加) / abstruse(推远藏起→深奥) 就有共同抓手。",
      "介词划界：intrude into a place 表示“闯入某地”，intrude on someone's privacy / time 表示“侵犯隐私、占用时间”，两个介词分属“闯入”与“打扰”两义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'intrude'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*trewd-}}\nFrom {{uder|en|la|intrudere}}, from {{m|la|[[in-]] + [[trudere]]|gloss=to thrust}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/intrude",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "extrude",
    "surface": "extrude",
    "ipa": {
      "uk": "/ɪkˈstɹuːd, ɛk-/",
      "us": "/ɪkˈstɹuːd, ɛk-/"
    },
    "pos": "v",
    "rootIds": [
      "trud"
    ],
    "cefr": "C1",
    "frequencyRank": 13000,
    "difficulty": 3,
    "gloss": "挤出，压出",
    "decomposition": [
      {
        "form": "ex",
        "lemma": "ex-（向外）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝外、向外"
      },
      {
        "form": "trud",
        "lemma": "trudo / trusus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推挤·闯入",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ēre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做这个推的动作"
      }
    ],
    "morphemeGloss": "ex-(朝外) + trud-(推、挤) + -e(-ēre 动词尾)：朝外挤出去 → 挤出、压出（把材料压过模具成型）",
    "mnemonic": "牙膏管尾部一挤，白色膏体从管口“朝外”被推出来——ex(外) + trud(推)，extrude 就是把材料挤出成型。",
    "examples": [
      {
        "en": "The factory can extrude molten plastic through a narrow die to make the tubing.",
        "zh": "工厂能把熔化的塑料从狭窄的模具中挤出，制成管材。"
      }
    ],
    "collocations": [
      "extrude metal",
      "extruded aluminium",
      "extrude through a die"
    ],
    "synonyms": [
      "force out",
      "push out",
      "expel"
    ],
    "cognates": [
      "intrude",
      "protrude",
      "obtrude",
      "abstruse"
    ],
    "irregularities": [
      "词源引文：cache 给出 extrūdō < ex- + trūdō「to push, shove」，拉丁 -ū- 长音在英语拼写中不标，故词干读 /uː/，与 intrude 同音律。",
      "语域注记：extrude 是工业与材料术语（extrude aluminium / extrude plastic），日常“挤牙膏”多用 squeeze；本词考点在“挤出成型”这一专业义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'extrude'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:extrūdō<alt:extrūdere>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/extrude",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "protrude",
    "surface": "protrude",
    "ipa": {
      "uk": "/pɹəˈtɹuːd/",
      "us": "/pɹəˈtɹud/"
    },
    "pos": "v",
    "rootIds": [
      "trud"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 3,
    "gloss": "凸出，伸出",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "pro-（向前）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝前、向前"
      },
      {
        "form": "trud",
        "lemma": "trudo / trusus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推挤·闯入",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ēre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做这个推的动作"
      }
    ],
    "morphemeGloss": "pro-(朝前) + trud-(推、挤) + -e(-ēre 动词尾)：朝前顶出去 → 凸出、伸出",
    "mnemonic": "行李箱的轮子摔坏了，一截金属轴从箱底朝前戳出来——pro(前) + trud(推)，protrude 就是“朝前顶出来”。",
    "examples": [
      {
        "en": "One broken tile may protrude from the kitchen wall and catch every sleeve that passes.",
        "zh": "厨房墙上有一块翘起的瓷砖凸出来，过往的衣袖都会被它挂到。"
      }
    ],
    "collocations": [
      "protrude from the wall",
      "a bone protruding",
      "protruding eyes"
    ],
    "synonyms": [
      "stick out",
      "jut",
      "bulge"
    ],
    "cognates": [
      "intrude",
      "extrude",
      "obtrude",
      "abstruse"
    ],
    "irregularities": [
      "词源引文：prōtrūdere = prō-(向前) + trūdō(推)，cache 明写 to push or thrust forwards——与 intrude(朝内闯)、extrude(朝外挤) 构成“同推不同向”的三联。",
      "多义注记：protrude 既可指人有意“伸出手”（protrude one's tongue），更多指物体无意识地“凸出来”（a bone protrudes），本卡取后者。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'protrude'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*pro-|*trewd-}}\n{{lbor|en|la|prōtrūdere}}, the {{lg|present}} {{lg|active}} {{lg|infinitive}} of {{m|la|prōtrūdō|t=to push or thrust forwards; to protrude}}, from {{m|la|prō-|t={{lg|prefix}} denoting a forward direction or movement}} (from {{der|en|ine-pro|*pro-|t=forward; toward}}) + {{m|la|trūdō|t=to push, shove, thrust}} (ultimately from {{der|en|ine-pro|*trewd-|t=to push, thrust}}).<ref>{{R:OED Online|pos=v|id=1841496317|date=December 2025|nodot=1}}; {{R:Lexico|pos=v}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/protrude",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "obtrude",
    "surface": "obtrude",
    "ipa": {
      "uk": "/əbˈtɹuːd/",
      "us": "/ɒbˈtɹuːd/"
    },
    "pos": "v",
    "rootIds": [
      "trud"
    ],
    "cefr": "C2",
    "frequencyRank": 38000,
    "difficulty": 3,
    "gloss": "强加，硬闯进（话题或视野）",
    "decomposition": [
      {
        "form": "ob",
        "lemma": "ob-（对着、迎面）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "对着人、迎面"
      },
      {
        "form": "trud",
        "lemma": "trudo / trusus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推挤·闯入",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ēre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做这个推的动作"
      }
    ],
    "morphemeGloss": "ob-(对着、迎面) + trud-(推、挤) + -e(-ēre 动词尾)：硬朝别人面前推 → 强加于人、硬闯进话题或视野",
    "mnemonic": "聚会聊得正欢，有人偏要把自己的倒霉事推到每个人面前讲——ob(对着) + trud(推)，obtrude 就是把什么硬推到别人眼前。",
    "examples": [
      {
        "en": "She did not want to obtrude her opinions on a group that had already made up its mind.",
        "zh": "她不想把自己的意见强加给一个已经拿定主意的小组。"
      }
    ],
    "collocations": [
      "obtrude oneself on others",
      "obtrude on someone's grief",
      "obtruding memories"
    ],
    "synonyms": [
      "impose",
      "intrude",
      "butt in"
    ],
    "cognates": [
      "intrude",
      "extrude",
      "protrude",
      "abstruse"
    ],
    "irregularities": [
      "搭配双式：obtrude oneself on somebody 表示“不请自来地打扰某人”，obtrude something on somebody 表示“把某物强加给某人”——与 intrude 的差别在 ob- 强调“对着人硬推”，语气更重、更书面。",
      "词源引文：obtrūdō < ob- + trūdō，cache 原文 to thrust off or against「对着人推、把人推开」，与“强加、打扰”的现代义直接衔接。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'obtrude'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*trewd-}}\nFrom {{der|en|la|obtrūdō||thrust off or against}}, from {{m|la|ob-||[[ob-]]}} + {{m|la|trudo|trūdō|thrust}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/obtrude",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "abstruse",
    "surface": "abstruse",
    "ipa": {
      "uk": "/əbˈstɹuːs/",
      "us": "/əbˈstɹus/"
    },
    "pos": "adj",
    "rootIds": [
      "trud"
    ],
    "cefr": "C1",
    "frequencyRank": 26000,
    "difficulty": 3,
    "gloss": "深奥的，难懂的",
    "decomposition": [
      {
        "form": "abs",
        "lemma": "ab-（离开；abs- 为 ab- 在 tr 前的形式）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "推到一边、藏离身"
      },
      {
        "form": "trus",
        "lemma": "trudo / trusus",
        "type": "root",
        "lang": "latin",
        "coreImage": "推挤·闯入",
        "stemVariant": "participle"
      },
      {
        "form": "e",
        "lemma": "-us（-a -um 完成分词形容词尾，英语化为 -e）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被推藏起来的"
      }
    ],
    "morphemeGloss": "abs-(推到一边、藏起来) + trus-(推，abstrūsus 是 abstrūdō「藏匿」的完成分词) + -e(-us 分词形容词尾)：被推藏起来的 → 深奥难解的",
    "mnemonic": "教授把最难的那章讲义推到文件柜最深处，谁也够不着——abs(推到一边) + trus(推)，abstruse 就是“被藏得够不着的道理”。",
    "examples": [
      {
        "en": "The philosopher's abstruse argument about free will lost the audience within ten minutes.",
        "zh": "那位哲学家关于自由意志的深奥论证，不到十分钟就让听众云里雾里。"
      }
    ],
    "collocations": [
      "an abstruse theory",
      "abstruse reasoning",
      "abstruse terminology"
    ],
    "synonyms": [
      "obscure",
      "recondite",
      "arcane"
    ],
    "antonyms": [
      "lucid",
      "straightforward"
    ],
    "cognates": [
      "intrude",
      "extrude",
      "protrude",
      "obtrude"
    ],
    "irregularities": [
      "Claude fallback 登记：池内 abstrude 为罕用 C2 动词、教学价值低被弃用，台账改选同族更常用的 abstruse（abstrūsus < ab+trudere 向内推藏→深奥难解的，机械池未收录），英语读音 + 英文 Etymology 审计 PASS。",
      "词干变形：本词走 abstrūsus 完成分词一支，词干 trud→trus（assimilation 口径），故 root 词素 form 写 trus、lemma 仍回指冻结 originForm trudo / trusus；与 intrude / extrude / protrude / obtrude 的 trud- 现在词干同根不同形。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'abstruse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{PIE word|en|h₂epó}}{{root|en|ine-pro|*trewd-}}\n{{lbor|en|la|abstrūsus|t=concealed, hidden; having been concealed}}, an {{glossary|adjective}} use of the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|abstrūdō|t=to conceal, hide; to push or thrust away}},<ref>Compare {{R:OED Online|pos=adj|id=783|date=December 2021|nodot=1}}; {{R:Lexico|pos=adj}}</ref> from {{m|la|abs-}} (from {{m|la|ab-|pos={{glossary|prefix}} meaning ‘away; from; away from’}}) + {{m|la|trūdō|t=to push, shove; to thrust}} (ultimately from {{der|en|ine-pro|*trewd-|t=to push; to thrust}}).\n\n{{col-top|2|cog}}\n* {{cog|ca|abstrús}}\n* {{cog|de|abstrus|t=abstruse}}\n* {{cog|it|astruso|t=abstruse}}\n* {{cog|frm|abstruse}} (modern {{cog|fr|abstrus}}, {{m|fr|abstruse|t=(''derogatory, literary'') abstruse}}\n* {{cog|pt|abstruso|t=abstruse}}\n* {{cog|es|abstruso|t=abstruse}}\n{{col-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/abstruse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gravity",
    "surface": "gravity",
    "ipa": {
      "uk": "/ˈɡɹævɪti/",
      "us": "/ˈɡɹævɪɾi/"
    },
    "pos": "n",
    "rootIds": [
      "grav"
    ],
    "cefr": "B1",
    "frequencyRank": 850,
    "difficulty": 1,
    "gloss": "重力；严重性，严肃",
    "decomposition": [
      {
        "form": "grav",
        "lemma": "gravis",
        "type": "root",
        "lang": "latin",
        "coreImage": "沉重·负重"
      },
      {
        "form": "ity",
        "lemma": "-itās（性质抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的性质、…的状态"
      }
    ],
    "morphemeGloss": "grav-(重) + -ity(-itās 名词尾：…的性质、…的状态)：重的性质 → 重量、重力；事情的分量重 → 严重性、严肃",
    "mnemonic": "苹果从桌上滚落，直直砸向地面——那份“往下拽”的重量，就是 grav(重) + ity(性质)，gravity。",
    "examples": [
      {
        "en": "Astronauts float because the space station is falling around Earth, not because gravity vanishes.",
        "zh": "宇航员会漂浮，是因为空间站一直在绕地球下落，而不是因为重力消失了。"
      }
    ],
    "collocations": [
      "the law of gravity",
      "the gravity of the situation",
      "centre of gravity"
    ],
    "synonyms": [
      "heaviness",
      "weight",
      "gravitation"
    ],
    "antonyms": [
      "weightlessness"
    ],
    "cognates": [
      "aggravate",
      "gravitas",
      "gravitate",
      "gravid"
    ],
    "irregularities": [
      "root-teaching-required：gravity 是 gravis「沉重·负重」根 B1 入口——grav-(重) + -ity(-itās 性质名词) 把“重力”还原成“重的性质”，学生由此抓住 grav- 家族“重”的意象，再进 aggravate(加重→恶化) / gravitas(分量→威重) / gravitate(受重而移→被吸引) / gravid(负重→怀孕) 就有共同抓手。",
      "多义注记：gravity 在日常语境还表示“严重性、严肃”（the gravity of the situation），与物理“重力”同源——事情的“分量”重，所以严重。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gravity'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:gravité|:lbor|la:gravitās|:afeq|grave<id:heavy>|-ity|tree=1}}\n{{bor+|en|fr|gravité|t=seriousness, solemnity; severity; (''physics'') gravity}}, or from its {{lg|etymon}} {{lbor|en|la|gravitās|t=heaviness, weight; seriousness; severity|notext=1}}, equivalent to {{affix|en|grave|t1=serious|-ity|pos2={{lg|suffix}} forming {{lg|noun}}s, especially {{lg|abstract noun}}s}}. {{m|la||Gravitās}} is derived from {{m|la|gravis|t=heavy; grave, serious}} (ultimately from {{der|en|ine-pro|*gʷreh₂-|t=heavy}}) + {{m|la|-tās|pos={{lg|suffix}} forming {{lg|feminine}} {{lg|abstract noun}}s indicating states of being}}. The English word was first used figuratively, and gained the senses relating to physical qualities in the 17th century.<ref>{{R:OED Online|pos=n|id=6018750558|date=September 2025|nodot=1}}; {{R:Lexico|pos=n|url=https://web.archive.org/web/20220818204330/https://www.lexico.com/definition/gravity}}</ref> {{doublet|en|gravitas}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gravity",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "aggravate",
    "surface": "aggravate",
    "ipa": {
      "uk": "/ˈæɡ.ɹə.veɪ̯t/",
      "us": "/ˈæɡɹəvət/"
    },
    "pos": "v",
    "rootIds": [
      "grav"
    ],
    "cefr": "B2",
    "frequencyRank": 3600,
    "difficulty": 2,
    "gloss": "使恶化，加重；激怒",
    "decomposition": [
      {
        "form": "ag",
        "lemma": "ad-（朝、向；在 g 前同化为 ag-）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把重量压上去"
      },
      {
        "form": "grav",
        "lemma": "gravis",
        "type": "root",
        "lang": "latin",
        "coreImage": "沉重·负重"
      },
      {
        "form": "ate",
        "lemma": "-āre（使动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使…变成…"
      }
    ],
    "morphemeGloss": "ag-(ad- 朝、向，受 g 影响同化) + grav-(使变重) + -ate(-āre 动词尾)：把重量加上去 → 使恶化、加重；把火气加起来 → 激怒",
    "mnemonic": "病人只是普通感冒，家属又让他熬夜排队挂号——ag(加) + grav(重)，aggravate 就是“再压上一层重量”，病情被加重。",
    "examples": [
      {
        "en": "Skipping breakfast did not cause her headache, but it can aggravate it badly before an exam.",
        "zh": "没吃早饭并非她头痛的原因，但在考试前这会让头痛严重许多。"
      }
    ],
    "collocations": [
      "aggravate the problem",
      "aggravate the pain",
      "an aggravating delay"
    ],
    "synonyms": [
      "worsen",
      "exacerbate",
      "intensify"
    ],
    "antonyms": [
      "alleviate",
      "ease",
      "mitigate"
    ],
    "cognates": [
      "gravity",
      "gravitas",
      "gravitate",
      "gravid"
    ],
    "irregularities": [
      "root-teaching-required：aggravate 是 gravis「沉重·负重」根 B2 动词入口——ag-(朝、向，同化) + grav-(变重) + -ate(动词尾) 把“加重、恶化”还原成“再压上一层重量”，学生由此抓住 grav- 家族“重”的意象，再进 gravity / gravitas / gravitate / gravid 就有共同抓手。",
      "词源引文：cache 明写 aggravō = ad- + gravō「to make heavy」，拉丁原义 to add to the weight of，make worse——“使变重”即“使恶化”；gravō < gravis。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'aggravate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*gʷreh₂-}}\nThe {{glossary|adjective}} is {{etydate|1471|nocap=1}} in {{w|Middle English}}, the {{glossary|verb}} in 1530; from {{lbor|en|la|aggravātus|notext=1}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|aggravō||to add to the weight of, make worse, oppress, annoy}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}} and {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{m|la|ad-||to}} + {{m|la|gravō||to make heavy}}, from {{m|la|gravis||heavy}} + {{m|la|-ō|id=denominative|pos=verb-forming suffix}}. See {{m|en|grave}} and compare {{m|en|aggrieve}} and {{m|en|aggrege}}. Participial usage of the adjective up until {{w|Early Modern English}}. {{surf|en|ag-|grave|t2=heavy|-ate|t3=verb suffix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/aggravate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gravitas",
    "surface": "gravitas",
    "ipa": {
      "uk": "/ˈɡɹæv.ɪ.tɑːs/",
      "us": "/ˈɡɹævɪtɑs/"
    },
    "pos": "n",
    "rootIds": [
      "grav"
    ],
    "cefr": "C1",
    "frequencyRank": 21000,
    "difficulty": 3,
    "gloss": "庄重，威严（气场）",
    "decomposition": [
      {
        "form": "grav",
        "lemma": "gravis",
        "type": "root",
        "lang": "latin",
        "coreImage": "沉重·负重"
      },
      {
        "form": "itas",
        "lemma": "-itās（性质名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的分量"
      }
    ],
    "morphemeGloss": "grav-(重) + -itas(-itās 性质名词尾)：重的分量 → 庄重、威严的气场",
    "mnemonic": "法官走进法庭时全场自动安静——那种压得住场的“分量感”，就是 grav(重) + itas(性质)，gravitas。",
    "examples": [
      {
        "en": "The young CEO gained gravitas when she stopped joking and spoke slowly about the layoffs.",
        "zh": "当这位年轻的首席执行官不再开玩笑、放缓语速谈论裁员时，她身上多了一份威重。"
      }
    ],
    "collocations": [
      "speak with gravitas",
      "a sense of gravitas",
      "lend gravitas to the occasion"
    ],
    "synonyms": [
      "solemnity",
      "dignity",
      "authority"
    ],
    "antonyms": [
      "levity",
      "flippancy"
    ],
    "cognates": [
      "gravity",
      "aggravate",
      "gravitate",
      "gravid"
    ],
    "irregularities": [
      "同根双式：gravitas 与 gravity 同为拉丁 gravitās 的借词（cache 注 doublet with gravity），gravitas 直接借自拉丁、保留学术语域，多指人的庄重气场；gravity 走法语 gravité，更常指物理重力与事态严重性。",
      "词源引文：cache 给出 gravitās「weight, heaviness」，英语 gravitas 借其“分量”义转指人格上的“压得住场”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gravitas'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*gʷreh₂-}}\n{{ety|en|:bor|la:gravitās|tree=1}}\n{{bor+|en|la|gravitās|t=weight, heaviness}}. {{doublet|en|gravity}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gravitas",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gravitate",
    "surface": "gravitate",
    "ipa": {
      "uk": "/ˈɡɹævɪteɪt/",
      "us": "/ˈɡɹævɪteɪt/"
    },
    "pos": "v",
    "rootIds": [
      "grav"
    ],
    "cefr": "B2",
    "frequencyRank": 26000,
    "difficulty": 3,
    "gloss": "受引力趋向，被吸引",
    "decomposition": [
      {
        "form": "grav",
        "lemma": "gravis",
        "type": "root",
        "lang": "latin",
        "coreImage": "沉重·负重"
      },
      {
        "form": "itate",
        "lemma": "-itāre（受…作用而移动）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "受重量牵引而动"
      }
    ],
    "morphemeGloss": "grav-(重、引力) + -itate(-itāre 动词尾：受…作用而移动)：受重量牵引而移动 → 受引力趋向、被吸引",
    "mnemonic": "自助餐厅一开门，人群就齐刷刷往甜品台那边挪——grav(重、引力) + itate(受牵引而动)，gravitate toward 就是“被什么拽过去”。",
    "examples": [
      {
        "en": "After years of studio work, the painter began to gravitate back to the coastal light of her hometown.",
        "zh": "做了多年工作室创作之后，这位画家又被故乡海边的光线吸引了回去。"
      }
    ],
    "collocations": [
      "gravitate toward the city",
      "gravitate to a career in law",
      "populations gravitating north"
    ],
    "synonyms": [
      "be drawn to",
      "tend toward",
      "lean toward"
    ],
    "cognates": [
      "gravity",
      "aggravate",
      "gravitas",
      "gravid"
    ],
    "irregularities": [
      "root-teaching-required：gravitate 是 gravis「沉重·负重」根 B2 动词入口——grav-(重、引力) + -itate(受牵引而移动) 把“被吸引”还原成“受重量牵引而移动”，学生由此抓住 grav- 家族“重”的意象，再进 gravity / aggravate / gravitas / gravid 就有共同抓手。",
      "搭配注记：gravitate 后接 toward / to，主语是人或群体，表示“逐渐被吸引过去”；与 aggravate(把问题加重) 恰成对照——一个被拽过去，一个被压下去。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gravitate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*gʷreh₂-}}\nBorrowed from {{bor|en|la-new||gravitāt-}}, {{glossary|past participle|past participial}} {{glossary|stem}} of {{m|la|gravitō}}.<ref>{{R:OED Online|pos=v|id=7164551754}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/gravitate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gravid",
    "surface": "gravid",
    "ipa": {
      "uk": "/ˈɡɹævɪd/",
      "us": "/ˈɡɹævɪd/"
    },
    "pos": "adj",
    "rootIds": [
      "grav"
    ],
    "cefr": "C2",
    "frequencyRank": 46000,
    "difficulty": 3,
    "gloss": "怀孕的，妊娠的",
    "decomposition": [
      {
        "form": "grav",
        "lemma": "gravis",
        "type": "root",
        "lang": "latin",
        "coreImage": "沉重·负重"
      },
      {
        "form": "id",
        "lemma": "-idus（具有…状态的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "处于负重状态的"
      }
    ],
    "morphemeGloss": "grav-(负重) + -id(-idus 形容词尾)：负着重的 → 怀孕的",
    "mnemonic": "孕妇走路时手扶腰、步子放慢——腹中那一“份沉甸甸的重量”，就是 grav(重) + id(处于…状态)，gravid。",
    "examples": [
      {
        "en": "The veterinarian confirmed that the rescued stray was gravid and would need extra care.",
        "zh": "兽医确认那只救助的流浪猫已经怀孕，需要额外照顾。"
      }
    ],
    "collocations": [
      "a gravid mare",
      "gravid females",
      "gravid with eggs"
    ],
    "synonyms": [
      "pregnant",
      "expectant",
      "laden"
    ],
    "cognates": [
      "gravity",
      "aggravate",
      "gravitas",
      "gravitate"
    ],
    "irregularities": [
      "术语边界：gravid 是医学 / 兽医书面语，日常英语更常说 pregnant；拉丁 gravidus < gravis「heavy」，字面“负重的”，与 pregnancy(< prae + gnasci 生) 不同源。",
      "词源引文：cache 给出 gravidus「laden, pregnant」< gravis——“腹中有重量”即“怀孕的”，是 grav- 家族把“重”用到身体上的一个支。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gravid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|la:gravidus|tree=1}}\n{{root|en|ine-pro|*gʷreh₂-}}\nFrom {{der|en|la|gravidus||laden, pregnant}}, from {{m|la|gravis||heavy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gravid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "kinetic",
    "surface": "kinetic",
    "ipa": {
      "uk": "/kɪˈnɛtɪk/",
      "us": "/kɪˈnɛtɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "kine"
    ],
    "cefr": "C1",
    "frequencyRank": 12500,
    "difficulty": 3,
    "gloss": "运动的，动能的",
    "decomposition": [
      {
        "form": "kinet",
        "lemma": "κινέω / κίνησις / κίνημα",
        "type": "root",
        "lang": "greek",
        "coreImage": "运动·启动",
        "stemVariant": "participle"
      },
      {
        "form": "ic",
        "lemma": "-ikos（形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…的"
      }
    ],
    "morphemeGloss": "kinet-(κινητ-，κινέω「运动」的分词词干) + -ic(-ikos 形容词尾)：与运动有关的 → 运动的、动能的",
    "mnemonic": "保龄球馆里那颗球一路滚动带倒球瓶——“正在动”的那股劲，就是 kinet(动) + ic(…的)，kinetic。",
    "examples": [
      {
        "en": "The sculpture converts wind into kinetic energy that drives its slow rotation.",
        "zh": "这座雕塑把风转化为动能，驱动它缓缓旋转。"
      }
    ],
    "collocations": [
      "kinetic energy",
      "kinetic art",
      "the kinetic theory of gases"
    ],
    "synonyms": [
      "dynamic",
      "motion-related",
      "moving"
    ],
    "antonyms": [
      "static",
      "potential"
    ],
    "cognates": [
      "kinetics",
      "kinematics",
      "kinesiology",
      "telekinesis"
    ],
    "irregularities": [
      "词源引文：kinetic < 希腊 κινητικός「puts in motion」< κινέω「I move, put in motion」；-ic <-ικός。kinetic energy(动能) 与 potential energy(势能) 成对出现，是本词最常考的搭配。",
      "词性提示：kinetic 是形容词，kinetics(-ics 学科名词) 与 kinematics 仅一尾之差，阅读时须按词尾区分性质与学科。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kinetic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|grc:κινητικός|tree=1}}\nFrom {{der|en|grc|κινητικός||puts in motion}}, from {{m|grc|κινέω||I move, put in motion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/kinetic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "kinetics",
    "surface": "kinetics",
    "ipa": {
      "uk": "/kɪˈnɛt.ɪks/",
      "us": "/kɪˈnɛt.ɪks/"
    },
    "pos": "n",
    "rootIds": [
      "kine"
    ],
    "cefr": "C1",
    "frequencyRank": 27000,
    "difficulty": 3,
    "gloss": "动力学（研究运动与力、变化速率的学科）",
    "decomposition": [
      {
        "form": "kinet",
        "lemma": "κινέω / κίνησις / κίνημα",
        "type": "root",
        "lang": "greek",
        "coreImage": "运动·启动",
        "stemVariant": "participle"
      },
      {
        "form": "ics",
        "lemma": "-ikā（学科名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…学"
      }
    ],
    "morphemeGloss": "kinet-(运动) + -ics(-ikā 学科名词尾)：研究运动与变化速率的学科 → 动力学",
    "mnemonic": "工程师盯着示波器上那条受力曲线，算火箭推力够不够——研究“动与力”的那门学问，就是 kinet(动) + ics(学)，kinetics。",
    "examples": [
      {
        "en": "In chemical kinetics, a catalyst speeds up a reaction without being consumed.",
        "zh": "在化学动力学中，催化剂能加快反应而自身不被消耗。"
      }
    ],
    "collocations": [
      "chemical kinetics",
      "population kinetics",
      "study kinetics"
    ],
    "synonyms": [
      "dynamics",
      "the science of rates and forces"
    ],
    "cognates": [
      "kinetic",
      "kinematics",
      "kinesiology",
      "telekinesis"
    ],
    "irregularities": [
      "学科边界：kinetics 指“研究运动与力、变化速率的学科”，chemical kinetics(化学动力学) 是其化学分支；与 kinematics(只描述运动、不涉及力) 的差别在于是否处理力。",
      "构词注记：cache 词源为 kinetic + -ics；-ics 学科尾在英语中常作单数处理（chemical kinetics explains...），作主语时谓语用单数。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kinetics'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|κινητικός||kinetic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/kinetics",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "kinematics",
    "surface": "kinematics",
    "ipa": {
      "uk": "/ˌkɪnəˈmætɪks/",
      "us": "/ˌkɪnəˈmætɪks/"
    },
    "pos": "n",
    "rootIds": [
      "kine"
    ],
    "cefr": "C2",
    "frequencyRank": 42000,
    "difficulty": 3,
    "gloss": "运动学（只描述运动、不涉及力的学科）",
    "decomposition": [
      {
        "form": "kinemat",
        "lemma": "κινέω / κίνησις / κίνημα",
        "type": "root",
        "lang": "greek",
        "coreImage": "运动·启动"
      },
      {
        "form": "ics",
        "lemma": "-ikā（学科名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…学"
      }
    ],
    "morphemeGloss": "kinemat-(κινηματ-，κίνημα「运动」名词的词干，经法语 cinématique) + -ics(学科尾)：只描述运动的学科 → 运动学",
    "mnemonic": "机器人手臂画出一条弧线，工程师先不管电机多大力，只记录“它走到了哪儿”——只描“动”的那门学问，就是 kinemat(运动) + ics，kinematics。",
    "examples": [
      {
        "en": "Kinematics describes the arm's trajectory, while kinetics explains the torques that produce it.",
        "zh": "运动学描述机械臂的运动轨迹，动力学则解释产生这些轨迹的力矩。"
      }
    ],
    "collocations": [
      "robot kinematics",
      "forward kinematics",
      "a kinematics problem"
    ],
    "synonyms": [
      "the geometry of motion",
      "descriptive mechanics"
    ],
    "cognates": [
      "kinetic",
      "kinetics",
      "kinesiology",
      "telekinesis"
    ],
    "irregularities": [
      "词源引文：cache 给出 cinématique < 希腊 κίνημα「motion」+ -ics，英语 kinematics 是法语词形的拉丁化改写——词干 kinemat- 即 κινηματ-。",
      "学科划界：kinematics 只描述位置、速度、加速度等运动学量，明确不管力与力矩；与 kinetics(动力学) 在机器人学与机械工程教材中成对出现。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kinematics'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:uder|fr:cinématique}}\n{{uder|en|fr|cinématique}}, from {{uder|en|grc|κίνημα||motion}}{{suffix|en||ics}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/kinematics",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "kinesiology",
    "surface": "kinesiology",
    "ipa": {
      "uk": "/kəˌni.ziˈɔ.lə.d͡ʒɪ/",
      "us": "/kəˌni.ziˈɔ.lə.d͡ʒɪ/"
    },
    "pos": "n",
    "rootIds": [
      "kine"
    ],
    "cefr": "C2",
    "frequencyRank": 48000,
    "difficulty": 3,
    "gloss": "人体运动学（研究人体动作的学科）",
    "decomposition": [
      {
        "form": "kinesi",
        "lemma": "κινέω / κίνησις / κίνημα",
        "type": "root",
        "lang": "greek",
        "coreImage": "运动·启动"
      },
      {
        "form": "ology",
        "lemma": "-logia（学科名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…学"
      }
    ],
    "morphemeGloss": "kinesi-(κινησι-，κίνησις「运动」的词干) + -ology(-logia 学科名词尾)：研究人体运动的学科 → 人体运动学",
    "mnemonic": "物理治疗师让你慢慢抬臂，边看边记哪块肌肉在用力——研究“身体怎么动”的那门学问，就是 kinesi(动) + ology(学)，kinesiology。",
    "examples": [
      {
        "en": "A kinesiology assessment helped the coach correct the runner's asymmetric stride.",
        "zh": "一次人体运动学评估帮助教练纠正了这名跑者左右不对称的步态。"
      }
    ],
    "collocations": [
      "exercise kinesiology",
      "a kinesiology lab",
      "study kinesiology"
    ],
    "synonyms": [
      "human movement science",
      "the study of body motion"
    ],
    "cognates": [
      "kinetic",
      "kinetics",
      "kinematics",
      "telekinesis"
    ],
    "irregularities": [
      "词源引文：cache 直接给出 kinesi- + -ology 的派生结构；kinesi- < κίνησις「movement」，-ology < -λογία「the study of」。",
      "术语边界：kinesiology 研究人体动作模式，与 biomechanics(生物力学，用力与力矩分析) 相关但不等同；也常见拼写 kinesiology / kinesiology，本台账取 kinesiology。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kinesiology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|kinesi-|-ology|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/kinesiology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "telekinesis",
    "surface": "telekinesis",
    "ipa": {
      "uk": "/ˌtɛləkɪˈniːsɪs/",
      "us": "/ˌtɛləkɪˈniːsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "kine"
    ],
    "cefr": "C2",
    "frequencyRank": 33000,
    "difficulty": 3,
    "gloss": "心灵致动（用意念移动物体）",
    "decomposition": [
      {
        "form": "tele",
        "lemma": "τῆλε（远、隔着距离）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "隔着距离、隔空"
      },
      {
        "form": "kinesis",
        "lemma": "κινέω / κίνησις / κίνημα",
        "type": "root",
        "lang": "greek",
        "coreImage": "运动·启动"
      }
    ],
    "morphemeGloss": "tele-(隔着距离) + kinesis(κίνησις「运动」)：隔着距离让东西动 → 心灵致动（用意念移动物体）",
    "mnemonic": "科幻片里主角一抬眉，桌上的笔就悬空飘过去——“隔空让它动”，就是 tele(远) + kinesis(动)，telekinesis。",
    "examples": [
      {
        "en": "The sideshow performer claimed telekinesis, but the bent spoon was gone before the lights went down.",
        "zh": "那场余兴表演的艺人自称能心灵致动，但弯掉的勺子早在灯暗之前就被做了手脚。"
      }
    ],
    "collocations": [
      "alleged telekinesis",
      "telekinesis powers",
      "believe in telekinesis"
    ],
    "synonyms": [
      "psychokinesis"
    ],
    "cognates": [
      "kinetic",
      "kinetics",
      "kinematics",
      "kinesiology"
    ],
    "irregularities": [
      "词源引文：cache 词源为 tele + kinesis 的 confix 拼合——tele-(远) + kinesis(运动)，故拆解只标 tele- 前缀与 kinesis 一个 root。",
      "术语注记：telekinesis 与 psychokinesis(意念致动) 常作同义词，tele- 强调“隔着距离”，psycho- 强调“出自心智”；本词属超心理学 / 流行文化语域，与 kine 家族的科学学科词并列时须留意语域差异。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'telekinesis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|tele|kinesis}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/telekinesis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "quash",
    "surface": "quash",
    "ipa": {
      "uk": "/kwɒʃ/",
      "us": "/kwɑʃ/"
    },
    "pos": "v",
    "rootIds": [
      "quati"
    ],
    "cefr": "C1",
    "frequencyRank": 26000,
    "difficulty": 3,
    "gloss": "驳回，撤销（判决 / 请求）；镇压",
    "decomposition": [
      {
        "form": "quash",
        "lemma": "quatio",
        "type": "root",
        "lang": "latin",
        "coreImage": "摇动·震动",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "quash(quassāre「反复震摇」< quatio「震」，经古法语 quasser、中古英语 quaschen 进入英语)：把请求或判决震散、震回去 → 驳回、撤销；把动乱震下去 → 镇压",
    "mnemonic": "上诉法院大笔一挥，把下级法院的判决“震了回去”——quash a verdict 就是把判决驳回作废。",
    "examples": [
      {
        "en": "The high court decided to quash the conviction after the key witness admitted that she had lied.",
        "zh": "关键证人承认撒谎后，高等法院决定撤销那项定罪。"
      }
    ],
    "collocations": [
      "quash a rebellion",
      "quash a rumour",
      "quash the appeal"
    ],
    "synonyms": [
      "overturn",
      "revoke",
      "suppress"
    ],
    "antonyms": [
      "uphold",
      "confirm"
    ],
    "cognates": [
      "concussion",
      "percussion",
      "repercussion",
      "discuss"
    ],
    "irregularities": [
      "Claude fallback 登记：机械池 0/5（冻结拼写 quati 无候选行命中），5 词全部依 originForm quatio / quatere「摇·震」补，台账 FALLBACK_ROOTS 已登记（英语读音 + 英文 Etymology 审计 PASS）。",
      "词源引文：quash < 中古英语 quaschen < 古法语 quasser < 拉丁 quassāre「to shake」，受 cassō「to annul」影响——“把请求震散驳回”即驳回、镇压；英语拼写 quash 为整借词，故拆解只标一个 root 词素，lemma 回指冻结 originForm quatio。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quash'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:quaschen}}\nFrom {{inh|en|enm|quaschen}}, {{m|enm|quasshen}}, {{m|enm|cwessen}}, {{m|enm|quassen}}, from {{der|en|fro|quasser}}, from {{der|en|la|quassō|quassāre}}, under the influence of {{m|la|cassō|t=to annul}}, from {{der|en|la|quatiō||to shake}} Cognate with {{cog|nl|kwetsen|t=to hurt, injure}}, {{cog|de|quetschen|t=to crush, squash}}, {{cog|es|quejar|t=to complain}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/quash",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "concussion",
    "surface": "concussion",
    "ipa": {
      "uk": "/kənˈkʌʃən/",
      "us": "/kənˈkʌʃn̩/"
    },
    "pos": "n",
    "rootIds": [
      "quati"
    ],
    "cefr": "B2",
    "frequencyRank": 8200,
    "difficulty": 2,
    "gloss": "脑震荡；猛烈震动",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-（一起、加强语气）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "狠狠地、一起"
      },
      {
        "form": "cuss",
        "lemma": "quatio",
        "type": "root",
        "lang": "latin",
        "coreImage": "摇动·震动",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-iō（动作 · 结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的动作 / 结果"
      }
    ],
    "morphemeGloss": "con-(一起、加强) + cuss-(震，concutere「猛摇」的完成分词词干) + -ion(-iō 名词尾)：被猛摇一记的结果 → 脑震荡；猛烈震动",
    "mnemonic": "足球争顶时两头相撞，球员倒地后队友围上来喊他的名字——那“猛摇一下脑袋”的伤，就是 con(猛) + cuss(震) + ion，concussion。",
    "examples": [
      {
        "en": "After the goalkeeper hit the post, the team doctor ruled out a concussion and let him finish.",
        "zh": "守门员撞上门柱后，队医排除了脑震荡，让他继续比赛。"
      }
    ],
    "collocations": [
      "suffer a concussion",
      "a mild concussion",
      "suspected concussion"
    ],
    "synonyms": [
      "brain injury",
      "head trauma"
    ],
    "cognates": [
      "quash",
      "percussion",
      "repercussion",
      "discuss"
    ],
    "irregularities": [
      "root-teaching-required：concussion 是 quatio「摇动·震动」根 B2 入口——con-(猛烈) + cuss-(震，concutere 的完成分词词干) + -ion(名词尾) 把“脑震荡”还原成“脑袋被猛摇一下的伤”，学生由此抓住 quass- / cuss- 家族“震”的意象，再进 percussion(敲击) / repercussion(回震→余波) / discuss(抖散→讨论) / quash(震散→驳回) 就有共同抓手。",
      "词源引文：concussiō < concutere「to shake violently」（con- + quatere），英语 concussion 字面“被猛摇”；日常义为脑震荡，书面义仍可指“猛烈震动”（a concussion of explosions）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'concussion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|concussiō}}. Equivalent to {{suf|en|concuss|ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/concussion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "percussion",
    "surface": "percussion",
    "ipa": {
      "uk": "/pɚˈkʌʃən/",
      "us": "/pɚˈkʌʃən/"
    },
    "pos": "n",
    "rootIds": [
      "quati"
    ],
    "cefr": "B2",
    "frequencyRank": 14500,
    "difficulty": 2,
    "gloss": "打击乐器；敲击",
    "decomposition": [
      {
        "form": "per",
        "lemma": "per-（彻底、贯穿）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "彻底地、结结实实"
      },
      {
        "form": "cuss",
        "lemma": "quatio",
        "type": "root",
        "lang": "latin",
        "coreImage": "摇动·震动",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-iō（动作 · 结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的动作 / 结果"
      }
    ],
    "morphemeGloss": "per-(彻底、贯穿) + cuss-(击、震，percutere 的完成分词词干) + -ion(-iō 名词尾)：结结实实打下去 → 敲击、打击乐器",
    "mnemonic": "乐队最后排那面定音鼓被鼓槌狠狠砸下，全场跟着一震——用“打”发声的那组乐器，就是 per(彻底) + cuss(击) + ion，percussion。",
    "examples": [
      {
        "en": "The orchestra added a triangle to the percussion section for the final crescendo.",
        "zh": "乐团在打击乐声部加了一面三角铁，用于最后的渐强。"
      }
    ],
    "collocations": [
      "the percussion section",
      "percussion instruments",
      "a percussion solo"
    ],
    "synonyms": [
      "rhythm instruments",
      "striking"
    ],
    "cognates": [
      "quash",
      "concussion",
      "repercussion",
      "discuss"
    ],
    "irregularities": [
      "root-teaching-required：percussion 是 quatio「摇动·震动」根 B2 入口——per-(彻底) + cuss-(击、震) + -ion(名词尾) 把“打击乐”还原成“结结实实敲下去”，学生由此抓住 cuss- 家族“震”的意象，再进 concussion(猛摇→脑震荡) / repercussion(回震→余波) / discuss(抖散→讨论) / quash 就有共同抓手。",
      "词源引文：percussiō < percutiō「to strike」= per-(彻底) + quatio(震)——英语 percussion 的“敲击动作”与“打击乐器”两义同出“打下去”这一动作。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'percussion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|percussioun}}, from {{der|en|frm|-}}, {{der|en|fro|percussion}}, from {{der|en|la|percussiō||striking}}, from {{m|la|percutiō||to strike}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/percussion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "repercussion",
    "surface": "repercussion",
    "ipa": {
      "uk": "/ˌɹiː.pəˈkʌʃ.ən/",
      "us": "/ˌɹi.pɚˈkʌʃ.ən/"
    },
    "pos": "n",
    "rootIds": [
      "quati"
    ],
    "cefr": "C1",
    "frequencyRank": 10500,
    "difficulty": 2,
    "gloss": "（不良）后果，影响；回响",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（回、反向）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "弹回来、反向"
      },
      {
        "form": "percuss",
        "lemma": "quatio",
        "type": "root",
        "lang": "latin",
        "coreImage": "摇动·震动",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-iō（动作 · 结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的动作 / 结果"
      }
    ],
    "morphemeGloss": "re-(回) + percuss-(per- 彻底 + quatio 震 → 击) + -ion(-iō 名词尾)：反弹回来的一击 → 回响；引申为波及的后果",
    "mnemonic": "往池塘扔一块石头，涟漪一圈圈荡回岸边——那“弹回来的波”，就是 re(回) + percuss(击) + ion，repercussion。",
    "examples": [
      {
        "en": "The board never modelled the full financial repercussion of laying off its senior engineers.",
        "zh": "董事会从未建模预估裁掉资深工程师会带来的全部财务后果。"
      }
    ],
    "collocations": [
      "serious repercussions",
      "political repercussions",
      "the repercussions of the war"
    ],
    "synonyms": [
      "consequences",
      "aftermath",
      "fallout"
    ],
    "cognates": [
      "quash",
      "concussion",
      "percussion",
      "discuss"
    ],
    "irregularities": [
      "多义注记：repercussion 本义“回响、回弹”（声波的 repercussion），日常多用复数 repercussions 指“连带的（不良）后果”；主语常是决定、事件，介词用 of。",
      "词源引文：repercussio「rebounding」< repercutio「cause to rebound」= re-(回) + percutio(打)，cache 原文明写 cause to rebound, reflect, strike against。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'repercussion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|frm|répercussion}}, from {{uder|en|la|repercussio||rebounding; repercussion}}, from {{m|la|repercutio||cause to rebound, reflect, strike against}}, from {{m|la|re-|}} + {{m|la|percutio||beat, strike}}, from {{m|la|per-||thoroughly}} + {{m|la|quatio||shake}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/repercussion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "discuss",
    "surface": "discuss",
    "ipa": {
      "uk": "/dɪˈskʌs/",
      "us": "/dɪˈskʌs/"
    },
    "pos": "v",
    "rootIds": [
      "quati"
    ],
    "cefr": "B1",
    "frequencyRank": 420,
    "difficulty": 1,
    "gloss": "讨论，谈论",
    "decomposition": [
      {
        "form": "dis",
        "lemma": "dis-（分开、散开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "散开、拆开来"
      },
      {
        "form": "cuss",
        "lemma": "quatio",
        "type": "root",
        "lang": "latin",
        "coreImage": "摇动·震动",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "dis-(分开、散开) + cuss-(震，discutere 的完成分词词干)：把问题震散、抖开来看 → 讨论",
    "mnemonic": "开会时主管把一团乱的进度写在白板上，一条条拆开问——“把问题抖散了一条条谈”，就是 dis(散) + cuss(震)，discuss。",
    "examples": [
      {
        "en": "The committee will discuss the revised timetable before voting on it next week.",
        "zh": "委员会将在下周表决前讨论修订后的时间表。"
      }
    ],
    "collocations": [
      "discuss the issue",
      "discuss with a colleague",
      "a heated discussion"
    ],
    "synonyms": [
      "talk over",
      "debate",
      "deliberate"
    ],
    "cognates": [
      "quash",
      "concussion",
      "percussion",
      "repercussion"
    ],
    "irregularities": [
      "root-teaching-required：discuss 是 quatio「摇动·震动」根 B1 入口——dis-(分开、散开) + cuss-(震，discutere 的完成分词词干) 把“讨论”还原成“把问题震散、抖开来看”，学生由此发现日常词 discuss 的拉丁底色是“抖散”，再进 concussion / percussion / repercussion / quash 就有共同抓手。",
      "词源引文：discuss < 拉丁 discussus < discutio「to strike or shake apart, break up, scatter; examine」= dis-(apart) + quatio(shake)——“抖散问题”即逐项讨论，古义 examine by argument 仍保留在现代 discuss 中。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'discuss'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|discussen}}, from {{der|en|frm|-}} and {{der|en|xno|discusser}} ({{cog|fr|discuter}}), from {{der|en|la|discussus}}, past participle of {{m|la|discutiō||to strike or shake apart, break up, scatter; examine, discuss}}, from {{m|la|dis-||apart}} + {{m|la|quatiō||to shake}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/discuss",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "adhere",
    "surface": "adhere",
    "ipa": {
      "uk": "/ædˈhɪə/",
      "us": "/ædˈhɪɹ/"
    },
    "pos": "v",
    "rootIds": [
      "here"
    ],
    "cefr": "B2",
    "frequencyRank": 8400,
    "difficulty": 2,
    "gloss": "黏附，附着；坚持（准则）",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-（朝、向；贴近）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝着、贴近"
      },
      {
        "form": "haer",
        "lemma": "haereo / haesus",
        "type": "root",
        "lang": "latin",
        "coreImage": "黏附·胶着",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ēre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做这个黏的动作"
      }
    ],
    "morphemeGloss": "ad-(朝、向、贴近) + haer-(黏) + -e(-ēre 动词尾)：朝某物黏上去 → 黏附、附着；黏在某条准则上 → 坚持、遵守",
    "mnemonic": "墙纸刷好胶贴上墙，边角一压就牢牢扒住——ad(朝) + haer(黏)，adhere 就是“朝墙黏上去”。",
    "examples": [
      {
        "en": "The tiles will not adhere to a damp wall unless the surface is primed first.",
        "zh": "如果不先给墙面做基层处理，瓷砖就贴不住潮湿的墙。"
      }
    ],
    "collocations": [
      "adhere to the rules",
      "adhere to a surface",
      "strictly adhere"
    ],
    "synonyms": [
      "stick",
      "cling",
      "abide by"
    ],
    "cognates": [
      "adherent",
      "cohere",
      "coherence",
      "inherent"
    ],
    "irregularities": [
      "root-teaching-required：adhere 是 haereo / haesus「黏附·胶着」根 B2 入口——ad-(朝、向) + haer-(黏) + -e(动词尾) 把“黏附”还原成“朝某物黏上去”，学生由此抓住 haer- 家族“黏”的意象，再进 adherent(黏上去的→贴壁的·拥护的) / cohere(互相黏→连贯) / coherence(连贯性) / inherent(里面黏着→固有) 就有共同抓手。",
      "搭配双义：adhere to a surface 是物理“黏附”，adhere to a rule 是抽象“坚持遵守”——同一层“胶”用在两个层面。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'adhere'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:*adheren<ety:der<la:adhaereō>>|tree=1}}\nFrom {{inh|en|enm|*adheren}} (suggested by {{cog|enm|adherande|t=adhering, adherent|pos=present participle}}), from {{der|en|la|adhaereō|adhaerēre}}, {{m|la|adhaesum}}: {{m|la|ad||to}} + {{m|la|haerēre||to stick}}. Compare {{cog|fr|adhérer}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/adhere",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "adherent",
    "surface": "adherent",
    "ipa": {
      "uk": "/ædˈ(h)ɪə.ɹənt/",
      "us": "/ædˈ(h)ɪɹ.ənt/"
    },
    "pos": "adj",
    "rootIds": [
      "here"
    ],
    "cefr": "C1",
    "frequencyRank": 21000,
    "difficulty": 3,
    "gloss": "黏附的；拥护（某种主张）的",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-（朝、向；贴近）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝着、贴近"
      },
      {
        "form": "haer",
        "lemma": "haereo / haesus",
        "type": "root",
        "lang": "latin",
        "coreImage": "黏附·胶着",
        "stemVariant": "present"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在…、黏着的"
      }
    ],
    "morphemeGloss": "ad-(朝、向) + haer-(黏) + -ent(-ēns 现在分词尾)：正黏上去的 → 黏附的；认定并黏住某一主张的 → 拥护的",
    "mnemonic": "细胞培养皿里，贴壁细胞牢牢扒在皿底不漂走——ad(朝) + haer(黏) + ent，adherent 就是“黏上去的”。",
    "examples": [
      {
        "en": "Stem cells kept in an adherent culture stay attached to the flask bottom instead of floating.",
        "zh": "贴壁培养的干细胞会附着在培养瓶底部，而不是漂在培养液里。"
      }
    ],
    "collocations": [
      "adherent cells",
      "adherent to the protocol",
      "cells remain adherent"
    ],
    "synonyms": [
      "sticking fast",
      "attached",
      "clinging"
    ],
    "cognates": [
      "adhere",
      "cohere",
      "coherence",
      "inherent"
    ],
    "irregularities": [
      "词性分歧 needs-review：adherent 在通用语料中更常作名词“拥护者、信徒”(the adherents of the leader)，台账 pos=adj，本卡按台账取现在分词形容词义(adherent cells 贴壁细胞；adherent to the rules 坚守规则)；如人工审核判定应为名词，请改台账后同步本卡。",
      "词源引文：adhaerēns 是 adhaereō「to stick to, cling」的现在分词，cache 原文 present participle of adhaerēre——形容词义“黏着的”与名词义“拥护者(黏住主张的人)”同出一分词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'adherent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:adherent<ety:bor<fro:adherent<ety:der<la:adhaerēns>>>>|tree=1}}\nFrom {{inh|en|enm|adherent}}, from {{der|en|fro|adherent}}, from {{der|en|la|adhaerēns}}, present participle of {{m|la|adhaereō|t=to stick to, cling}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/adherent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cohere",
    "surface": "cohere",
    "ipa": {
      "uk": "/kəʊˈhɪə/",
      "us": "/koʊˈhɪɚ/"
    },
    "pos": "v",
    "rootIds": [
      "here"
    ],
    "cefr": "C1",
    "frequencyRank": 22000,
    "difficulty": 3,
    "gloss": "连贯，前后一致；凝聚",
    "decomposition": [
      {
        "form": "co",
        "lemma": "co-（共同、一起）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "一起、互相"
      },
      {
        "form": "haer",
        "lemma": "haereo / haesus",
        "type": "root",
        "lang": "latin",
        "coreImage": "黏附·胶着",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ēre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做这个黏的动作"
      }
    ],
    "morphemeGloss": "co-(共同、一起) + haer-(黏) + -e(-ēre 动词尾)：互相黏在一起 → 凝聚；各部分黏合成一体 → 连贯、前后一致",
    "mnemonic": "一碗肉馅顺一个方向搅上劲，肉丸才抱团不散——co(一起) + haer(黏)，cohere 就是“彼此黏成一体”。",
    "examples": [
      {
        "en": "If the middle section does not support the claim, the whole argument will not cohere.",
        "zh": "如果中间部分不支撑论点，整篇论证就连贯不起来。"
      }
    ],
    "collocations": [
      "ideas that cohere",
      "a theory that coheres",
      "cohere into a single argument"
    ],
    "synonyms": [
      "hold together",
      "be consistent",
      "unify"
    ],
    "cognates": [
      "adhere",
      "adherent",
      "coherence",
      "inherent"
    ],
    "irregularities": [
      "词源引文：cohaereō = co-(together) + haerēre(to stick)，cache 给出 cohere, cling closely together, harmonise, be consistent——物理“凝聚”与逻辑“连贯”同出“互相黏住”。",
      "用法注记：cohere 不及物，后不直接接宾语；“使连贯”要用及物的 make / render coherent，或用 coherent 作补语。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cohere'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:cohaereō<t:cohere, cling (closely) together, harmonise, be consistent (with), be in agreement with>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/cohere",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "coherence",
    "surface": "coherence",
    "ipa": {
      "uk": "/kəʊˈhɪə.ɹən(t)s/",
      "us": "/koʊˈhɪɹ.ən(t)s/"
    },
    "pos": "n",
    "rootIds": [
      "here"
    ],
    "cefr": "B2",
    "frequencyRank": 9500,
    "difficulty": 2,
    "gloss": "连贯性，条理性；凝聚",
    "decomposition": [
      {
        "form": "co",
        "lemma": "co-（共同、一起）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "一起、互相"
      },
      {
        "form": "haer",
        "lemma": "haereo / haesus",
        "type": "root",
        "lang": "latin",
        "coreImage": "黏附·胶着",
        "stemVariant": "present"
      },
      {
        "form": "ence",
        "lemma": "-entia（抽象性质名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的性质"
      }
    ],
    "morphemeGloss": "co-(共同) + haer-(黏) + -ence(-entia 抽象名词尾)：黏合成一体的那种性质 → 连贯性、条理性",
    "mnemonic": "面试回答像串珠子，一句接一句不掉线——那份“串得起来”的劲，就是 co(一起) + haer(黏) + ence，coherence。",
    "examples": [
      {
        "en": "The editor asked for a rewrite because the report lacked coherence between sections.",
        "zh": "编辑要求重写，因为这份报告各部分之间缺乏连贯性。"
      }
    ],
    "collocations": [
      "lack coherence",
      "internal coherence",
      "a thread of coherence"
    ],
    "synonyms": [
      "consistency",
      "logical flow",
      "unity"
    ],
    "cognates": [
      "adhere",
      "adherent",
      "cohere",
      "inherent"
    ],
    "irregularities": [
      "root-teaching-required：coherence 是 haereo / haesus「黏附·胶着」根 B2 入口——co-(共同) + haer-(黏) + -ence(抽象名词尾) 把“连贯性”还原成“各部分黏合成一体的性质”，学生由此抓住 haer- 家族“黏”的意象，再进 adhere / adherent / cohere / inherent 就有共同抓手。",
      "构词注记：coherence = cohere + -nce(cache surf 注记 cohere + -ence)，-ence 是拉丁 -entia 的英语化；与 coherent(连贯的) 成对。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'coherence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|frm:coherence<ety:der<la:cohaerentia>>|tree=1}}\nFrom {{der|en|frm|coherence}}, from {{der|en|la|cohaerentia}}. {{surf|en|cohere|-ence}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/coherence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "inherent",
    "surface": "inherent",
    "ipa": {
      "uk": "/ɪnˈhɪəɹənt/",
      "us": "/ɪnˈhɛɹənt/"
    },
    "pos": "adj",
    "rootIds": [
      "here"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "固有的，内在的",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-（在…里面，处所义）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "在…里面"
      },
      {
        "form": "haer",
        "lemma": "haereo / haesus",
        "type": "root",
        "lang": "latin",
        "coreImage": "黏附·胶着",
        "stemVariant": "present"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在…、黏着的"
      }
    ],
    "morphemeGloss": "in-(在…里面，处所义) + haer-(黏) + -ent(-ēns 现在分词尾)：在里面黏着、拿不掉的 → 固有的、内在的",
    "mnemonic": "木头里的纹理是长出来的，怎么刨也刨不掉——in(在…里) + haer(黏) + ent，inherent 就是“天生黏在里头的”。",
    "examples": [
      {
        "en": "Curiosity is an inherent part of the job for anyone who wants to be a good field researcher.",
        "zh": "对任何想成为优秀野外研究者的人来说，好奇心是这份工作固有的一部分。"
      }
    ],
    "collocations": [
      "an inherent risk",
      "inherent weakness",
      "inherent in the system"
    ],
    "synonyms": [
      "innate",
      "intrinsic",
      "built-in"
    ],
    "antonyms": [
      "acquired",
      "extrinsic"
    ],
    "cognates": [
      "adhere",
      "adherent",
      "cohere",
      "coherence"
    ],
    "irregularities": [
      "root-teaching-required：inherent 是 haereo / haesus「黏附·胶着」根 B2 入口——in-(在…里面) + haer-(黏) + -ent(分词尾) 把“固有的”还原成“在里面黏着、拿不掉的”，学生由此抓住 haer- 家族“黏”的意象，再进 adhere / adherent / cohere / coherence 就有共同抓手。",
      "前缀划界：此处 in- 是处所义“在…里面”(inhaerēre)，不是否定义；对比 incoherent(不连贯的) 里的 in- 才是否定前缀。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'inherent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:inhaerēns<alt:inhaerentem>|tree=1}}\nFrom {{bor|en|la|inhaerentem}}, accusative singular of {{m|la|inhaerēns}}, present active participle of {{m|la|inhaereō||to be closely connected with; to adhere to}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/inherent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-intrude",
    "type": "meaning-mcq",
    "wordIds": [
      "intrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "intrude",
    "options": [
      "深奥的，难懂的",
      "强加，硬闯进（话题或视野）",
      "凸出，伸出",
      "闯入，侵入"
    ],
    "optionWordIds": [
      "abstruse",
      "obtrude",
      "protrude",
      "intrude"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-intrude",
    "type": "spell",
    "wordIds": [
      "intrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "闯入，侵入",
    "rootHint": "trud = 推挤·闯入",
    "accepted": [
      "intrude"
    ]
  },
  {
    "id": "cloze-trud-intrude",
    "type": "cloze",
    "wordIds": [
      "intrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Hikers who ____ into the closed reserve will be fined on the spot.",
    "requiredPos": "v",
    "correctWordId": "intrude",
    "options": [
      "intrude",
      "abstruse",
      "oneironaut",
      "habit"
    ]
  },
  {
    "id": "mcq-extrude",
    "type": "meaning-mcq",
    "wordIds": [
      "extrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "extrude",
    "options": [
      "深奥的，难懂的",
      "挤出，压出",
      "闯入，侵入",
      "凸出，伸出"
    ],
    "optionWordIds": [
      "abstruse",
      "extrude",
      "intrude",
      "protrude"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-extrude",
    "type": "spell",
    "wordIds": [
      "extrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "挤出，压出",
    "rootHint": "trud = 推挤·闯入",
    "accepted": [
      "extrude"
    ]
  },
  {
    "id": "cloze-trud-extrude",
    "type": "cloze",
    "wordIds": [
      "extrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The press ____ molten plastic through a narrow die to shape the pipe.",
    "requiredPos": "v",
    "correctWordId": "extrude",
    "options": [
      "abstruse",
      "paternal",
      "portico",
      "extrude"
    ]
  },
  {
    "id": "mcq-protrude",
    "type": "meaning-mcq",
    "wordIds": [
      "protrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "protrude",
    "options": [
      "深奥的，难懂的",
      "凸出，伸出",
      "强加，硬闯进（话题或视野）",
      "挤出，压出"
    ],
    "optionWordIds": [
      "abstruse",
      "protrude",
      "obtrude",
      "extrude"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-protrude",
    "type": "spell",
    "wordIds": [
      "protrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "凸出，伸出",
    "rootHint": "trud = 推挤·闯入",
    "accepted": [
      "protrude"
    ]
  },
  {
    "id": "cloze-trud-protrude",
    "type": "cloze",
    "wordIds": [
      "protrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "One rusted bolt ____ from the railing, ready to snag a passing coat.",
    "requiredPos": "v",
    "correctWordId": "protrude",
    "options": [
      "protrude",
      "abstruse",
      "biopsy",
      "concise"
    ]
  },
  {
    "id": "mcq-obtrude",
    "type": "meaning-mcq",
    "wordIds": [
      "obtrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "obtrude",
    "options": [
      "强加，硬闯进（话题或视野）",
      "挤出，压出",
      "深奥的，难懂的",
      "闯入，侵入"
    ],
    "optionWordIds": [
      "obtrude",
      "extrude",
      "abstruse",
      "intrude"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-obtrude",
    "type": "spell",
    "wordIds": [
      "obtrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "强加，硬闯进（话题或视野）",
    "rootHint": "trud = 推挤·闯入",
    "accepted": [
      "obtrude"
    ]
  },
  {
    "id": "cloze-trud-obtrude",
    "type": "cloze",
    "wordIds": [
      "obtrude"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He did not want to ____ his grief on colleagues who were already struggling.",
    "requiredPos": "v",
    "correctWordId": "obtrude",
    "options": [
      "abstruse",
      "hegemon",
      "monologue",
      "obtrude"
    ]
  },
  {
    "id": "mcq-abstruse",
    "type": "meaning-mcq",
    "wordIds": [
      "abstruse"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "abstruse",
    "options": [
      "强加，硬闯进（话题或视野）",
      "深奥的，难懂的",
      "挤出，压出",
      "凸出，伸出"
    ],
    "optionWordIds": [
      "obtrude",
      "abstruse",
      "extrude",
      "protrude"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-abstruse",
    "type": "spell",
    "wordIds": [
      "abstruse"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "深奥的，难懂的",
    "rootHint": "trud = 推挤·闯入",
    "accepted": [
      "abstruse"
    ]
  },
  {
    "id": "cloze-trud-abstruse",
    "type": "cloze",
    "wordIds": [
      "abstruse"
    ],
    "rootIds": [
      "trud"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lecture was so ____ that even the teaching assistants gave up taking notes.",
    "requiredPos": "adj",
    "correctWordId": "abstruse",
    "options": [
      "obtrude",
      "abstruse",
      "protrude",
      "extrude"
    ]
  },
  {
    "id": "mm-trud",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "trud"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trud' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "trud",
    "options": [
      "搅乱·浑浊",
      "脚掌踏地",
      "伤害",
      "推挤·闯入"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-gravity",
    "type": "meaning-mcq",
    "wordIds": [
      "gravity"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gravity",
    "options": [
      "使恶化，加重；激怒",
      "怀孕的，妊娠的",
      "重力；严重性，严肃",
      "受引力趋向，被吸引"
    ],
    "optionWordIds": [
      "aggravate",
      "gravid",
      "gravity",
      "gravitate"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-gravity",
    "type": "spell",
    "wordIds": [
      "gravity"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "重力；严重性，严肃",
    "rootHint": "grav = 沉重·负重",
    "accepted": [
      "gravity"
    ]
  },
  {
    "id": "cloze-grav-gravity",
    "type": "cloze",
    "wordIds": [
      "gravity"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Astronauts feel weightless because they are falling around Earth, not because ____ has disappeared.",
    "requiredPos": "n",
    "correctWordId": "gravity",
    "options": [
      "aggravate",
      "gravity",
      "gravitate",
      "gravid"
    ]
  },
  {
    "id": "mcq-aggravate",
    "type": "meaning-mcq",
    "wordIds": [
      "aggravate"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "aggravate",
    "options": [
      "使恶化，加重；激怒",
      "受引力趋向，被吸引",
      "重力；严重性，严肃",
      "怀孕的，妊娠的"
    ],
    "optionWordIds": [
      "aggravate",
      "gravitate",
      "gravity",
      "gravid"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-aggravate",
    "type": "spell",
    "wordIds": [
      "aggravate"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使恶化，加重；激怒",
    "rootHint": "grav = 沉重·负重",
    "accepted": [
      "aggravate"
    ]
  },
  {
    "id": "cloze-grav-aggravate",
    "type": "cloze",
    "wordIds": [
      "aggravate"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The rash itched badly, and scratching it only seemed to ____ the inflammation.",
    "requiredPos": "v",
    "correctWordId": "aggravate",
    "options": [
      "gravid",
      "aggravate",
      "gravitas",
      "gravity"
    ]
  },
  {
    "id": "mcq-gravitas",
    "type": "meaning-mcq",
    "wordIds": [
      "gravitas"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gravitas",
    "options": [
      "怀孕的，妊娠的",
      "重力；严重性，严肃",
      "使恶化，加重；激怒",
      "庄重，威严（气场）"
    ],
    "optionWordIds": [
      "gravid",
      "gravity",
      "aggravate",
      "gravitas"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-gravitas",
    "type": "spell",
    "wordIds": [
      "gravitas"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "庄重，威严（气场）",
    "rootHint": "grav = 沉重·负重",
    "accepted": [
      "gravitas"
    ]
  },
  {
    "id": "cloze-grav-gravitas",
    "type": "cloze",
    "wordIds": [
      "gravitas"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ambassador spoke slowly and without notes, and the room fell silent with her ____.",
    "requiredPos": "n",
    "correctWordId": "gravitas",
    "options": [
      "gravitate",
      "aggravate",
      "gravid",
      "gravitas"
    ]
  },
  {
    "id": "mcq-gravitate",
    "type": "meaning-mcq",
    "wordIds": [
      "gravitate"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gravitate",
    "options": [
      "庄重，威严（气场）",
      "受引力趋向，被吸引",
      "重力；严重性，严肃",
      "使恶化，加重；激怒"
    ],
    "optionWordIds": [
      "gravitas",
      "gravitate",
      "gravity",
      "aggravate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-gravitate",
    "type": "spell",
    "wordIds": [
      "gravitate"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "受引力趋向，被吸引",
    "rootHint": "grav = 沉重·负重",
    "accepted": [
      "gravitate"
    ]
  },
  {
    "id": "cloze-grav-gravitate",
    "type": "cloze",
    "wordIds": [
      "gravitate"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Most graduates ____ toward the capital, where the specialist jobs concentrate.",
    "requiredPos": "v",
    "correctWordId": "gravitate",
    "options": [
      "gravid",
      "gravitas",
      "gravity",
      "gravitate"
    ]
  },
  {
    "id": "mcq-gravid",
    "type": "meaning-mcq",
    "wordIds": [
      "gravid"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gravid",
    "options": [
      "受引力趋向，被吸引",
      "重力；严重性，严肃",
      "使恶化，加重；激怒",
      "怀孕的，妊娠的"
    ],
    "optionWordIds": [
      "gravitate",
      "gravity",
      "aggravate",
      "gravid"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-gravid",
    "type": "spell",
    "wordIds": [
      "gravid"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "怀孕的，妊娠的",
    "rootHint": "grav = 沉重·负重",
    "accepted": [
      "gravid"
    ]
  },
  {
    "id": "cloze-grav-gravid",
    "type": "cloze",
    "wordIds": [
      "gravid"
    ],
    "rootIds": [
      "grav"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The rescue team set a trap near the nest because the female badger was ____.",
    "requiredPos": "adj",
    "correctWordId": "gravid",
    "options": [
      "aggravate",
      "gravid",
      "gravity",
      "gravitate"
    ]
  },
  {
    "id": "mm-grav",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "grav"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grav' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "grav",
    "options": [
      "眼睛·目光",
      "沉重·负重",
      "春天·新生",
      "憎恨·嫌恶"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-kinetic",
    "type": "meaning-mcq",
    "wordIds": [
      "kinetic"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "kinetic",
    "options": [
      "运动学（只描述运动、不涉及力的学科）",
      "人体运动学（研究人体动作的学科）",
      "运动的，动能的",
      "心灵致动（用意念移动物体）"
    ],
    "optionWordIds": [
      "kinematics",
      "kinesiology",
      "kinetic",
      "telekinesis"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-kinetic",
    "type": "spell",
    "wordIds": [
      "kinetic"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "运动的，动能的",
    "rootHint": "kine = 运动·启动",
    "accepted": [
      "kinetic"
    ]
  },
  {
    "id": "cloze-kine-kinetic",
    "type": "cloze",
    "wordIds": [
      "kinetic"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The pendulum keeps trading potential energy for ____ energy as it swings.",
    "requiredPos": "adj",
    "correctWordId": "kinetic",
    "options": [
      "telekinesis",
      "kinetics",
      "kinetic",
      "kinesiology"
    ]
  },
  {
    "id": "mcq-kinetics",
    "type": "meaning-mcq",
    "wordIds": [
      "kinetics"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "kinetics",
    "options": [
      "心灵致动（用意念移动物体）",
      "运动学（只描述运动、不涉及力的学科）",
      "人体运动学（研究人体动作的学科）",
      "动力学（研究运动与力、变化速率的学科）"
    ],
    "optionWordIds": [
      "telekinesis",
      "kinematics",
      "kinesiology",
      "kinetics"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-kinetics",
    "type": "spell",
    "wordIds": [
      "kinetics"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "动力学（研究运动与力、变化速率的学科）",
    "rootHint": "kine = 运动·启动",
    "accepted": [
      "kinetics"
    ]
  },
  {
    "id": "cloze-kine-kinetics",
    "type": "cloze",
    "wordIds": [
      "kinetics"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Reaction ____ explains why the catalyst makes this process finish in seconds.",
    "requiredPos": "n",
    "correctWordId": "kinetics",
    "options": [
      "kinetic",
      "instruct",
      "sporadic",
      "kinetics"
    ]
  },
  {
    "id": "mcq-kinematics",
    "type": "meaning-mcq",
    "wordIds": [
      "kinematics"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "kinematics",
    "options": [
      "运动学（只描述运动、不涉及力的学科）",
      "心灵致动（用意念移动物体）",
      "动力学（研究运动与力、变化速率的学科）",
      "运动的，动能的"
    ],
    "optionWordIds": [
      "kinematics",
      "telekinesis",
      "kinetics",
      "kinetic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-kinematics",
    "type": "spell",
    "wordIds": [
      "kinematics"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "运动学（只描述运动、不涉及力的学科）",
    "rootHint": "kine = 运动·启动",
    "accepted": [
      "kinematics"
    ]
  },
  {
    "id": "cloze-kine-kinematics",
    "type": "cloze",
    "wordIds": [
      "kinematics"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In robotics, ____ tells the engineer where the gripper ends up, regardless of torque.",
    "requiredPos": "n",
    "correctWordId": "kinematics",
    "options": [
      "purport",
      "kinetic",
      "formal",
      "kinematics"
    ]
  },
  {
    "id": "mcq-kinesiology",
    "type": "meaning-mcq",
    "wordIds": [
      "kinesiology"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "kinesiology",
    "options": [
      "心灵致动（用意念移动物体）",
      "人体运动学（研究人体动作的学科）",
      "动力学（研究运动与力、变化速率的学科）",
      "运动的，动能的"
    ],
    "optionWordIds": [
      "telekinesis",
      "kinesiology",
      "kinetics",
      "kinetic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-kinesiology",
    "type": "spell",
    "wordIds": [
      "kinesiology"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "人体运动学（研究人体动作的学科）",
    "rootHint": "kine = 运动·启动",
    "accepted": [
      "kinesiology"
    ]
  },
  {
    "id": "cloze-kine-kinesiology",
    "type": "cloze",
    "wordIds": [
      "kinesiology"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The physiotherapist used ____ to work out which muscle was making her shoulder hike.",
    "requiredPos": "n",
    "correctWordId": "kinesiology",
    "options": [
      "kinetic",
      "rescind",
      "kinesiology",
      "disparate"
    ]
  },
  {
    "id": "mcq-telekinesis",
    "type": "meaning-mcq",
    "wordIds": [
      "telekinesis"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "telekinesis",
    "options": [
      "动力学（研究运动与力、变化速率的学科）",
      "运动的，动能的",
      "人体运动学（研究人体动作的学科）",
      "心灵致动（用意念移动物体）"
    ],
    "optionWordIds": [
      "kinetics",
      "kinetic",
      "kinesiology",
      "telekinesis"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-telekinesis",
    "type": "spell",
    "wordIds": [
      "telekinesis"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "心灵致动（用意念移动物体）",
    "rootHint": "kine = 运动·启动",
    "accepted": [
      "telekinesis"
    ]
  },
  {
    "id": "cloze-kine-telekinesis",
    "type": "cloze",
    "wordIds": [
      "telekinesis"
    ],
    "rootIds": [
      "kine"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The magician joked that the floating ring was pure ____ and not a hidden wire.",
    "requiredPos": "n",
    "correctWordId": "telekinesis",
    "options": [
      "telekinesis",
      "expel",
      "kinetic",
      "asynchronous"
    ]
  },
  {
    "id": "mm-kine",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "kine"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'kine' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "kine",
    "options": [
      "引导",
      "扶起·竖立",
      "悬挂",
      "运动·启动"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-quash",
    "type": "meaning-mcq",
    "wordIds": [
      "quash"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "quash",
    "options": [
      "脑震荡；猛烈震动",
      "驳回，撤销（判决 / 请求）；镇压",
      "打击乐器；敲击",
      "讨论，谈论"
    ],
    "optionWordIds": [
      "concussion",
      "quash",
      "percussion",
      "discuss"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-quash",
    "type": "spell",
    "wordIds": [
      "quash"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "驳回，撤销（判决 / 请求）；镇压",
    "rootHint": "quati = 摇动·震动",
    "accepted": [
      "quash"
    ]
  },
  {
    "id": "cloze-quati-quash",
    "type": "cloze",
    "wordIds": [
      "quash"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The appeal court moved to ____ the verdict after the evidence was ruled inadmissible.",
    "requiredPos": "v",
    "correctWordId": "quash",
    "options": [
      "concussion",
      "repercussion",
      "quash",
      "percussion"
    ]
  },
  {
    "id": "mcq-concussion",
    "type": "meaning-mcq",
    "wordIds": [
      "concussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "concussion",
    "options": [
      "脑震荡；猛烈震动",
      "驳回，撤销（判决 / 请求）；镇压",
      "讨论，谈论",
      "打击乐器；敲击"
    ],
    "optionWordIds": [
      "concussion",
      "quash",
      "discuss",
      "percussion"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-concussion",
    "type": "spell",
    "wordIds": [
      "concussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "脑震荡；猛烈震动",
    "rootHint": "quati = 摇动·震动",
    "accepted": [
      "concussion"
    ]
  },
  {
    "id": "cloze-quati-concussion",
    "type": "cloze",
    "wordIds": [
      "concussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the goalkeeper hit the post, the team doctor checked him for a ____.",
    "requiredPos": "n",
    "correctWordId": "concussion",
    "options": [
      "quash",
      "concussion",
      "discuss",
      "subterranean"
    ]
  },
  {
    "id": "mcq-percussion",
    "type": "meaning-mcq",
    "wordIds": [
      "percussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "percussion",
    "options": [
      "讨论，谈论",
      "打击乐器；敲击",
      "驳回，撤销（判决 / 请求）；镇压",
      "脑震荡；猛烈震动"
    ],
    "optionWordIds": [
      "discuss",
      "percussion",
      "quash",
      "concussion"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-percussion",
    "type": "spell",
    "wordIds": [
      "percussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "打击乐器；敲击",
    "rootHint": "quati = 摇动·震动",
    "accepted": [
      "percussion"
    ]
  },
  {
    "id": "cloze-quati-percussion",
    "type": "cloze",
    "wordIds": [
      "percussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For the finale, the composer added a ____ player to make the rhythm unmistakable.",
    "requiredPos": "n",
    "correctWordId": "percussion",
    "options": [
      "quash",
      "expand",
      "discuss",
      "percussion"
    ]
  },
  {
    "id": "mcq-repercussion",
    "type": "meaning-mcq",
    "wordIds": [
      "repercussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "repercussion",
    "options": [
      "（不良）后果，影响；回响",
      "打击乐器；敲击",
      "驳回，撤销（判决 / 请求）；镇压",
      "讨论，谈论"
    ],
    "optionWordIds": [
      "repercussion",
      "percussion",
      "quash",
      "discuss"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-repercussion",
    "type": "spell",
    "wordIds": [
      "repercussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（不良）后果，影响；回响",
    "rootHint": "quati = 摇动·震动",
    "accepted": [
      "repercussion"
    ]
  },
  {
    "id": "cloze-quati-repercussion",
    "type": "cloze",
    "wordIds": [
      "repercussion"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The CEO ignored the union warning, never expecting such costly ____.",
    "requiredPos": "n",
    "correctWordId": "repercussion",
    "options": [
      "discuss",
      "quash",
      "repercussion",
      "abnormal"
    ]
  },
  {
    "id": "mcq-discuss",
    "type": "meaning-mcq",
    "wordIds": [
      "discuss"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "discuss",
    "options": [
      "打击乐器；敲击",
      "（不良）后果，影响；回响",
      "讨论，谈论",
      "驳回，撤销（判决 / 请求）；镇压"
    ],
    "optionWordIds": [
      "percussion",
      "repercussion",
      "discuss",
      "quash"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-discuss",
    "type": "spell",
    "wordIds": [
      "discuss"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "讨论，谈论",
    "rootHint": "quati = 摇动·震动",
    "accepted": [
      "discuss"
    ]
  },
  {
    "id": "cloze-quati-discuss",
    "type": "cloze",
    "wordIds": [
      "discuss"
    ],
    "rootIds": [
      "quati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The students will ____ the short story in small groups before writing their essays.",
    "requiredPos": "v",
    "correctWordId": "discuss",
    "options": [
      "discuss",
      "concussion",
      "repercussion",
      "percussion"
    ]
  },
  {
    "id": "mm-quati",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "quati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quati' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "quati",
    "options": [
      "摇动·震动",
      "升起·发端",
      "养育·滋养",
      "播种·植栽"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-adhere",
    "type": "meaning-mcq",
    "wordIds": [
      "adhere"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "adhere",
    "options": [
      "连贯，前后一致；凝聚",
      "黏附，附着；坚持（准则）",
      "黏附的；拥护（某种主张）的",
      "连贯性，条理性；凝聚"
    ],
    "optionWordIds": [
      "cohere",
      "adhere",
      "adherent",
      "coherence"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-adhere",
    "type": "spell",
    "wordIds": [
      "adhere"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黏附，附着；坚持（准则）",
    "rootHint": "here = 黏附·胶着",
    "accepted": [
      "adhere"
    ]
  },
  {
    "id": "cloze-here-adhere",
    "type": "cloze",
    "wordIds": [
      "adhere"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The sticker will not ____ to a dusty surface, no matter how hard you press.",
    "requiredPos": "v",
    "correctWordId": "adhere",
    "options": [
      "inherent",
      "coherence",
      "adhere",
      "adherent"
    ]
  },
  {
    "id": "mcq-adherent",
    "type": "meaning-mcq",
    "wordIds": [
      "adherent"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "adherent",
    "options": [
      "连贯性，条理性；凝聚",
      "固有的，内在的",
      "黏附的；拥护（某种主张）的",
      "连贯，前后一致；凝聚"
    ],
    "optionWordIds": [
      "coherence",
      "inherent",
      "adherent",
      "cohere"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-adherent",
    "type": "spell",
    "wordIds": [
      "adherent"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "黏附的；拥护（某种主张）的",
    "rootHint": "here = 黏附·胶着",
    "accepted": [
      "adherent"
    ]
  },
  {
    "id": "cloze-here-adherent",
    "type": "cloze",
    "wordIds": [
      "adherent"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Cells in an ____ culture cling to the flask wall instead of floating free.",
    "requiredPos": "adj",
    "correctWordId": "adherent",
    "options": [
      "adhere",
      "cohere",
      "coherence",
      "adherent"
    ]
  },
  {
    "id": "mcq-cohere",
    "type": "meaning-mcq",
    "wordIds": [
      "cohere"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cohere",
    "options": [
      "固有的，内在的",
      "连贯性，条理性；凝聚",
      "连贯，前后一致；凝聚",
      "黏附，附着；坚持（准则）"
    ],
    "optionWordIds": [
      "inherent",
      "coherence",
      "cohere",
      "adhere"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-cohere",
    "type": "spell",
    "wordIds": [
      "cohere"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "连贯，前后一致；凝聚",
    "rootHint": "here = 黏附·胶着",
    "accepted": [
      "cohere"
    ]
  },
  {
    "id": "cloze-here-cohere",
    "type": "cloze",
    "wordIds": [
      "cohere"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The essay did not ____ until she cut two paragraphs that repeated the same point.",
    "requiredPos": "v",
    "correctWordId": "cohere",
    "options": [
      "coherence",
      "adherent",
      "inherent",
      "cohere"
    ]
  },
  {
    "id": "mcq-coherence",
    "type": "meaning-mcq",
    "wordIds": [
      "coherence"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "coherence",
    "options": [
      "黏附，附着；坚持（准则）",
      "连贯性，条理性；凝聚",
      "连贯，前后一致；凝聚",
      "固有的，内在的"
    ],
    "optionWordIds": [
      "adhere",
      "coherence",
      "cohere",
      "inherent"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-coherence",
    "type": "spell",
    "wordIds": [
      "coherence"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "连贯性，条理性；凝聚",
    "rootHint": "here = 黏附·胶着",
    "accepted": [
      "coherence"
    ]
  },
  {
    "id": "cloze-here-coherence",
    "type": "cloze",
    "wordIds": [
      "coherence"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The interviewer praised the answer for its logical ____ from start to finish.",
    "requiredPos": "n",
    "correctWordId": "coherence",
    "options": [
      "coherence",
      "adhere",
      "inherent",
      "cohere"
    ]
  },
  {
    "id": "mcq-inherent",
    "type": "meaning-mcq",
    "wordIds": [
      "inherent"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "inherent",
    "options": [
      "固有的，内在的",
      "黏附的；拥护（某种主张）的",
      "连贯，前后一致；凝聚",
      "连贯性，条理性；凝聚"
    ],
    "optionWordIds": [
      "inherent",
      "adherent",
      "cohere",
      "coherence"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-inherent",
    "type": "spell",
    "wordIds": [
      "inherent"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "固有的，内在的",
    "rootHint": "here = 黏附·胶着",
    "accepted": [
      "inherent"
    ]
  },
  {
    "id": "cloze-here-inherent",
    "type": "cloze",
    "wordIds": [
      "inherent"
    ],
    "rootIds": [
      "here"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The plan carries ____ risks that no amount of insurance can remove.",
    "requiredPos": "adj",
    "correctWordId": "inherent",
    "options": [
      "coherence",
      "adhere",
      "cohere",
      "inherent"
    ]
  },
  {
    "id": "mm-here",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "here"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'here' group-33"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "here",
    "options": [
      "运动·启动",
      "黏附·胶着",
      "城邦·都市",
      "十字·交叉"
    ],
    "correctIndex": 1
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-trud-intrude",
    "translation": "擅自闯入封闭保护区的徒步者将被当场罚款。",
    "explanation": "空位在关系从句中作谓语动词，主语 Hikers 是人，into the closed reserve 给出“进入某地”的方向，句意是“进入禁区会被罚款”；in-(朝内) + trud-(推) 即“朝里硬推进去”，故选 intrude。extrude(挤出)、protrude(凸出)、obtrude(强加) 都不能以人为主语“into 保护区”，abstruse 是形容词，词性直接排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-trud-extrude",
    "translation": "压机把熔化的塑料从狭窄的模具中挤出，塑成管材。",
    "explanation": "The press 之后、molten plastic 之前的空位要求一个及物动词，through a narrow die 给出“从模具里出去”的方向，to shape the pipe 说明动作的结果是成型；ex-(朝外) + trud-(推) 即“朝外挤出去”，故选 extrude。intrude / obtrude 需要 into / on 这类“进入、打扰”的介词，protrude 是不及物的“凸出”、不能带 molten plastic 作宾语，abstruse 是形容词，搭配与词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-trud-protrude",
    "translation": "栏杆上有一颗生锈的螺栓凸出来，随时会挂住路过的外套。",
    "explanation": "空位作谓语，主语 One rusted bolt 是物，from the railing 表示“从某处伸出来”，ready to snag a passing coat 说明它朝外戳出、会勾住东西；pro-(朝前) + trud-(推) 即“朝前顶出来”，故选 protrude。intrude 需要人为主语且后接 into / on，extrude 是“挤出材料”的及物动词，obtrude 是“强加”，abstruse 是形容词，均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-trud-obtrude",
    "translation": "他不想把自己的悲伤强加给本就在苦苦支撑的同事。",
    "explanation": "空位在 did not want to 之后，后接 his grief on colleagues，要求一个“把自己的情绪推给别人”的及物动词，already struggling 说明同事已不堪重负；ob-(对着) + trud-(推) 即“硬朝别人面前推”，故选 obtrude。本句结构是 obtrude sth. on sb.(把某物强加于人)，intrude 只能说 intrude on someone's grief(打扰某人的悲伤)、不能带 grief 作宾语，extrude 需要材料宾语，protrude 不及物，abstruse 是形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-trud-abstruse",
    "translation": "那堂课深奥到连助教都放弃了记笔记。",
    "explanation": "was so ____ that 是形容词作表语的结构，even the teaching assistants gave up 说明连专业人士都听不懂，语义指向“难懂、深奥”；abs-(推到一边藏起) + trus-(推，完成分词词干) 即“被藏起来的、够不着的”，故选 abstruse。intrude / extrude / protrude / obtrude 都是动词，无法放在 was 之后作表语，词性直接排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-grav-gravity",
    "translation": "宇航员感觉失重，是因为他们正绕着地球下落，而不是因为重力消失了。",
    "explanation": "空位在 because 从句中作主语，后接 has disappeared，且与 weightless(失重)、falling around Earth(绕地坠落) 的物理语境对应；grav-(重) + -ity(-itās 性质名词) 即“重的性质”，故选 gravity。aggravate 与 gravitate 是动词、gravitas 与 gravid 是名词但“威重、怀孕”不会“消失”后让人失重，词义与搭配唯一指向重力。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-grav-aggravate",
    "translation": "皮疹痒得厉害，而抓挠似乎只会加重炎症。",
    "explanation": "空位在 seemed to 之后、the inflammation 之前，要求带宾语的及物动词原形，and 并列的前半句说“痒得厉害”，抓挠带来的只能是更糟；ag-(朝、向，同化) + grav-(变重) 即“再压上一层重量”，故选 aggravate。gravitate 是“被吸引”、不能带 inflammation 作宾语，gravity / gravitas 是名词，gravid 是形容词，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-grav-gravitas",
    "translation": "大使不带讲稿、语速平缓地发言，全场在她的威重之下安静下来。",
    "explanation": "空位在 with her 之后是名词，fell silent with... 表示“在某种气场之下安静”，spoke slowly and without notes 说明她靠的是人格分量而非讲稿；grav-(重、分量) + -itas(性质名词) 即“重的分量、庄重的气场”，故选 gravitas。gravity 是“重力、严重性”，不会让人“在她的重力下安静”；gravitate 是动词，gravid 是“怀孕的”形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-grav-gravitate",
    "translation": "大多数毕业生都被吸引到首都，因为专业岗位都集中在那里。",
    "explanation": "空位在主语之后作谓语，toward the capital 给出“朝某处移动”的方向，where 从句解释被吸引的原因；grav-(重、引力) + -itate(受牵引而移动) 即“受重量牵引而移动”，故选 gravitate。gravitas 是名词、gravid 是形容词、gravity 是名词，aggravate 虽为动词但意为“加重”，不能接 toward 表示被吸引过去。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-grav-gravid",
    "translation": "救援队在巢穴附近设了陷阱，因为那只雌獾已经怀孕。",
    "explanation": "The rescue team... was ____ 中空位在系动词 was 之后作表语，near the nest(巢穴附近) 与 female(雌性) 的语境指向繁殖状态；grav-(负重) + -id(-idus 形容词尾) 即“负着重的”，故选 gravid。gravity / gravitas 是名词、aggravate 与 gravitate 是动词，都无法在 was 之后描述雌獾的状态。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-kine-kinetic",
    "translation": "钟摆摆动时不断把势能转化为动能。",
    "explanation": "空位在 potential energy 之后、构成名词短语的中心语，trading ... for ... 说明它与势能成对、在摆动中相互转化；kinet-(运动词干) + -ic(-ikos 形容词尾) 即“运动的”，故选 kinetic(kinetic energy 动能)。kinetics / kinematics / kinesiology / telekinesis 都是学科或现象名词，不能构成 kinetic energy 这一固定搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-kine-kinetics",
    "translation": "反应动力学解释了为什么催化剂能让这一过程在几秒内完成。",
    "explanation": "空位在 Reaction 之后、explains 之前，是学科名词作主语，why 从句讲“反应为什么变快”；kinet-(运动) + -ics(学科名词尾) 即“研究变化速率的学科”，故选 kinetics(chemical kinetics 化学动力学)。kinetic 是形容词，kinematics 与 kinesiology 分别指“运动描述”和“人体运动”、不解释催化剂，telekinesis 是超自然现象，词义与搭配都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-kine-kinematics",
    "translation": "在机器人学中，运动学告诉工程师夹爪最终到达哪里，而不涉及力矩。",
    "explanation": "空位在 In robotics 之后作主语，tells the engineer where... 说明它是一门“描述位置与轨迹”的学问，regardless of torque(不考虑力矩) 正好把它与涉及力的 kinetics 分开；kinemat-(κίνημα 运动的词干) + -ics(学科尾) 即“只描述运动的学科”，故选 kinematics。kinetics 研究力与运动的关系、与 regardless of torque 冲突，kinetic 是形容词，kinesiology 限人体，telekinesis 是意念移物，均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-kine-kinesiology",
    "translation": "理疗师运用人体运动学，找出是哪块肌肉让她的肩膀耸了起来。",
    "explanation": "空位在 used 之后作宾语，The physiotherapist(理疗师) 与 shoulder(肩膀) 的语境把学科限定在人体动作上；kinesi-(κίνησις 运动) + -ology(-λογία 学科) 即“研究人体运动的学科”，故选 kinesiology。kinetics 与 kinematics 不限定人体、telekinesis 是意念移物、kinetic 是形容词，词义与语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-kine-telekinesis",
    "translation": "魔术师开玩笑说，那枚悬浮的戒指纯属心灵致动，并非暗藏细线。",
    "explanation": "空位在 was pure 之后作表语，floating ring(悬浮的戒指) 与 hidden wire(暗藏细线) 的语境指向“用意念让物体移动”的超自然说法；tele-(隔着距离) + kinesis(运动) 即“隔空让东西动”，故选 telekinesis(近义 psychokinesis)。kinetics / kinematics / kinesiology 都是正规学科名词，不会被说成“纯属某学科”，kinetic 是形容词，词性与语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-quati-quash",
    "translation": "在该证据被裁定不可采纳后，上诉法院着手撤销判决。",
    "explanation": "空位在 moved to 之后，后接 the verdict 作宾语，inadmissible evidence(不可采纳的证据) 说明结果只能是“判决作废”；quass-(反复震摇 < quatio 震) 即“把判决震散驳回”，故选 quash。concussion / percussion / repercussion 是名词，discuss 虽为动词但意为“讨论”，都不能与 verdict 搭配表示“撤销”，词义唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-quati-concussion",
    "translation": "守门员撞上门柱后，队医检查他是否有脑震荡。",
    "explanation": "空位在 for a 之后是单数名词，goalkeeper hit the post(守门员撞上门柱) 与 checked(检查) 的语境指向头部受伤的排查；con-(猛烈) + cuss-(震) + -ion(名词尾) 即“脑袋被猛摇一下的伤”，故选 concussion。percussion 是打击乐、repercussion 是后果，quash 与 discuss 是动词，词性与语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-quati-percussion",
    "translation": "为了终曲，作曲家加进一名打击乐手，让节奏清晰可辨。",
    "explanation": "空位在 a 与 player 之间作名词修饰成分，a ____ player 即“演奏某类乐器的人”，finale(终曲) 与 rhythm(节奏) 的语境把它限定在乐队声部；per-(彻底) + cuss-(击) + -ion(名词尾) 即“敲击(乐器)”，故选 percussion。concussion 是脑震荡、repercussion 是后果，不会有人去“演奏”它们，quash 与 discuss 是动词，词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-quati-repercussion",
    "translation": "首席执行官无视了工会的警告，万万没想到会有如此代价高昂的后果。",
    "explanation": "空位在 such costly 之后是复数名词，never expecting(没想到) 说明它是前面那个决定带来的连带影响，costly 指代价高；re-(回) + percuss-(击) + -ion(名词尾) 即“反弹回来的一击”，引申“波及的后果”，故选 repercussion。concussion(脑震荡) 与 percussion(打击乐) 虽也是名词，但不表示“决定带来的影响”，quash 与 discuss 是动词，词性排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-quati-discuss",
    "translation": "学生们将分小组讨论这篇短篇小说，然后写读后感。",
    "explanation": "空位在 will 之后作谓语，后接 the short story 作宾语，in small groups 与 before writing their essays 给出课堂讨论的场景；dis-(散开) + cuss-(震) 即“把问题震散、逐项谈开”，故选 discuss。quash 是“驳回”、不能“驳回一篇短篇小说”，concussion / percussion / repercussion 是名词，词性直接排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-here-adhere",
    "translation": "无论你按得多用力，贴纸都不会粘在有灰的表面上。",
    "explanation": "空位在 will not 之后作谓语，to a dusty surface 给出“朝某表面黏附”的方向，how hard you press 说明动作是物理按压；ad-(朝、向) + haer-(黏) + -e(动词尾) 即“朝某物黏上去”，故选 adhere。cohere 是“互相黏合”、不及物且不接 to a surface，inherent 与 adherent 是形容词，词性与搭配都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-here-adherent",
    "translation": "贴壁培养的细胞会贴住培养瓶壁，而不是自由漂浮。",
    "explanation": "空位在 an 与 culture 之间作定语，cling to the flask wall(贴住瓶壁) 与 floating free(自由漂浮) 构成语义对照，指向“贴壁的”；ad-(朝、向) + haer-(黏) + -ent(-ēns 分词尾) 即“正黏上去的”，故选 adherent。inherent 是“固有的”、与 cling 不搭，coherence 是名词，cohere 与 adhere 是动词，词性都不合 an ____ culture 的定语位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-here-cohere",
    "translation": "她删掉两段重复同一观点的文字后，文章才连贯起来。",
    "explanation": "空位在 did not 之后作谓语且不带宾语，until 从句说明“删掉重复段落”之后文章才成一体，语义指向“前后连贯”；co-(共同) + haer-(黏) + -e(动词尾) 即“各部分黏合成一体”，故选 cohere。adhere 需要 to 加表面，inherent 与 adherent 是形容词，coherence 是名词，词性与句法位置都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-here-coherence",
    "translation": "面试官称赞这个回答从头到尾逻辑连贯。",
    "explanation": "空位在 its logical 之后是名词，from start to finish 与 praised(称赞) 说明它描述回答的组织质量；co-(共同) + haer-(黏) + -ence(-entia 抽象名词尾) 即“各部分黏合成一体的性质”，故选 coherence。cohere 是动词、inherent 是形容词、adhere 是动词、adherent 是形容词或名词，都不能被 logical 修饰并作 praised 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "questionId": "cloze-here-inherent",
    "translation": "这个方案带有固有风险，再多保险也消除不掉。",
    "explanation": "空位在 The plan carries 之后作定语修饰 risks，that 从句“再多保险也消除不掉”说明这些风险是方案自带的；in-(在…里面，处所义) + haer-(黏) + -ent(-ēns 分词尾) 即“在里面黏着、拿不掉的”，故选 inherent。coherence 是名词，adherent 是形容词但意为“黏附的 / 拥护的”，cohere 与 adhere 是动词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "trud",
    "senses": [
      {
        "sense": "朝内推进去",
        "gloss": "intrūdere = in- + trūdere：闯入、侵入",
        "hook": "推销员没敲门就推门探头",
        "words": [
          "intrude"
        ]
      },
      {
        "sense": "朝外挤出去",
        "gloss": "extrūdere = ex- + trūdere：挤出、压出",
        "hook": "牙膏从管口被挤出成型",
        "words": [
          "extrude"
        ]
      },
      {
        "sense": "朝前顶出来",
        "gloss": "prōtrūdere = prō- + trūdere：凸出、伸出",
        "hook": "坏掉的金属轴从箱底戳出来",
        "words": [
          "protrude"
        ]
      },
      {
        "sense": "朝人面前硬推",
        "gloss": "obtrūdere = ob- + trūdere：强加、硬闯进话题",
        "hook": "有人把自己的倒霉事推到每个人面前讲",
        "words": [
          "obtrude"
        ]
      },
      {
        "sense": "推远藏起来",
        "gloss": "abstrūsus = ab- + trūdere 的完成分词：深奥难解的",
        "hook": "最难的讲义被推到文件柜最深处",
        "words": [
          "abstruse"
        ]
      }
    ],
    "memoryHook": "trudo / trusus「推挤·闯入」：同一个“推”，方向决定词义——in 推进去 = intrude(闯入)，ex 挤出来 = extrude(挤出)，pro 顶出来 = protrude(凸出)，ob 朝人推 = obtrude(强加)，abs 推远藏起来 = abstruse(深奥的)。",
    "analogies": [
      "intrude 与 extrude 是 trud- 的“进”与“出”：一个朝里硬闯，一个朝外挤出，只差一个方向前缀。",
      "protrude 与 obtrude 都是“朝前/朝人推”：protrude 是物体自己凸出来，obtrude 是人把自己的东西朝别人面前硬推。",
      "abstruse 与其余四词同根不同形：四词是 trud- 现在词干的动词，abstruse 走 abstrūsus 完成分词(trud→trus)，从“被推藏起来的”转成“难懂的”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "rootId": "grav",
    "senses": [
      {
        "sense": "物理的重",
        "gloss": "gravitās：重量、重力",
        "hook": "苹果直直砸向地面",
        "words": [
          "gravity"
        ]
      },
      {
        "sense": "把事情加重",
        "gloss": "aggravō = ad- + gravāre：使恶化、激怒",
        "hook": "感冒了又让他熬夜排队挂号",
        "words": [
          "aggravate"
        ]
      },
      {
        "sense": "人格的分量",
        "gloss": "gravitās：庄重、威严的气场",
        "hook": "法官走进法庭全场自动安静",
        "words": [
          "gravitas"
        ]
      },
      {
        "sense": "受重力牵引",
        "gloss": "gravitō：受重力作用而移动、被吸引",
        "hook": "人群齐刷刷往甜品台挪",
        "words": [
          "gravitate"
        ]
      },
      {
        "sense": "负着的重量",
        "gloss": "gravidus < gravis：怀孕的",
        "hook": "孕妇手扶腰、步子放慢",
        "words": [
          "gravid"
        ]
      }
    ],
    "memoryHook": "gravis「沉重·负重」：物理上是 gravity(重力)，把重量加上去是 aggravate(加重→恶化)，人格上的分量是 gravitas(威重)，受重量牵引而移动是 gravitate(被吸引)，负着一份重量是 gravid(怀孕的)——grav- 家族五词都在说“重”。",
    "analogies": [
      "gravity 与 gravitas 同为拉丁 gravitās 的借词(互为 doublet)：一个把“重”用在物理与事态的分量上，一个把“重”用在人的气场上。",
      "aggravate 与 gravitate 是“压下去”与“被拽过去”：aggravate 把问题的重量加上去使其恶化，gravitate 让人被某种引力吸过去。",
      "gravid 与 pregnancy 都指怀孕却不同源：gravid < gravis(重)，是“负重的”医学书面语；pregnancy < prae + gnasci(生)，是日常词。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "rootId": "kine",
    "senses": [
      {
        "sense": "运动的性质",
        "gloss": "kinētikos < kineō：运动的、动能的",
        "hook": "保龄球滚动带倒球瓶",
        "words": [
          "kinetic"
        ]
      },
      {
        "sense": "研究运动与力的学科",
        "gloss": "-ikā 学科尾：动力学",
        "hook": "工程师看受力曲线算火箭推力",
        "words": [
          "kinetics"
        ]
      },
      {
        "sense": "只描述运动的学科",
        "gloss": "kinēma + -ics：运动学",
        "hook": "机械臂先不管电机多大力，只记录走到哪儿",
        "words": [
          "kinematics"
        ]
      },
      {
        "sense": "研究人体动作的学科",
        "gloss": "kinēsis + -logia：人体运动学",
        "hook": "治疗师看患者抬臂，记录哪块肌肉在用力",
        "words": [
          "kinesiology"
        ]
      },
      {
        "sense": "隔空让东西动",
        "gloss": "tēle + kinēsis：心灵致动",
        "hook": "主角一抬眉，桌上的笔悬空飘过去",
        "words": [
          "telekinesis"
        ]
      }
    ],
    "memoryHook": "κινέω / κίνησις / κίνημα「运动·启动」：kinetic(运动的) → kinetics(动力学，研究运动与力) → kinematics(运动学，只描述运动) → kinesiology(人体运动学，只研究人的动作) → telekinesis(心灵致动，隔空让它动)——五词共一个希腊词根“动”，后缀决定它是性质、学科，还是超自然现象。",
    "analogies": [
      "kinetics 与 kinematics 是“带力”与“不带力”的两门学问：kinetics 解释力如何改变运动，kinematics 只记录运动到了哪里。",
      "kinetics 与 kinesiology 都是学科名词，但对象不同：前者是物理或化学中的速率与力，后者是人体动作模式。",
      "telekinesis 是 kine- 家族里唯一走出科学语域的词：tele-(远) + kinesis(运动)，把“运动”放进了超自然想象，近义 psychokinesis 只是把前缀从“远”换成“心智”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "rootId": "quati",
    "senses": [
      {
        "sense": "把请求震回去",
        "gloss": "quassāre < quatio：反复震摇 → 驳回、镇压",
        "hook": "上诉法院把下级判决“震了回去”",
        "words": [
          "quash"
        ]
      },
      {
        "sense": "脑袋被猛摇",
        "gloss": "concussiō < concutere：猛烈震动 → 脑震荡",
        "hook": "争顶撞头后队友围上来喊名字",
        "words": [
          "concussion"
        ]
      },
      {
        "sense": "结结实实打下去",
        "gloss": "percussiō < percutere：敲击 → 打击乐器",
        "hook": "定音鼓被鼓槌砸下，全场一震",
        "words": [
          "percussion"
        ]
      },
      {
        "sense": "反弹回来的一击",
        "gloss": "repercussiō < repercutere：回震 → 后果、余波",
        "hook": "石子落进池塘，涟漪荡回岸边",
        "words": [
          "repercussion"
        ]
      },
      {
        "sense": "把问题震散",
        "gloss": "discussus < discutere：抖开、散开 → 讨论",
        "hook": "主管把乱成一团的进度写上白板，一条条拆开问",
        "words": [
          "discuss"
        ]
      }
    ],
    "memoryHook": "quatio「摇动·震动」：quash(把判决震回去→驳回)、concussion(脑袋被猛摇→脑震荡)、percussion(结结实实敲下去→打击乐)、repercussion(弹回来的一击→后果)、discuss(把问题抖散→讨论)——同一个 quatio，前缀决定往哪儿震，cuss- 分词词干把五词缝在一起。",
    "analogies": [
      "concussion 与 percussion 只差一个前缀：con-(一起、加强) 猛摇出伤，per-(彻底) 打出乐音，同一“震”一个伤人、一个成乐。",
      "repercussion 与 percussion 是“一击”与“回击”：percussion 是打下去的动作，repercussion 是那一击弹回来后的连带影响。",
      "quash 与 discuss 是 quatio 的一“合”一“分”：quash 把请求“震回去”(驳回)，discuss 把问题“震散开”(讨论)，都靠前缀指示震动的方向。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  },
  {
    "rootId": "here",
    "senses": [
      {
        "sense": "朝某物黏上去",
        "gloss": "adhaerēre = ad- + haerēre：黏附、坚持",
        "hook": "墙纸刷胶贴上墙，一压就扒住",
        "words": [
          "adhere"
        ]
      },
      {
        "sense": "正黏上去的",
        "gloss": "adhaerēns：黏附的、拥护的",
        "hook": "贴壁细胞扒在培养皿底不漂走",
        "words": [
          "adherent"
        ]
      },
      {
        "sense": "互相黏成一体",
        "gloss": "cohaerēre = co- + haerēre：连贯、凝聚",
        "hook": "肉馅顺一个方向搅上劲才抱团",
        "words": [
          "cohere"
        ]
      },
      {
        "sense": "黏合成一体的性质",
        "gloss": "cohaerentia：连贯性、条理性",
        "hook": "面试回答像串珠子，一句接一句",
        "words": [
          "coherence"
        ]
      },
      {
        "sense": "在里面黏着拿不掉",
        "gloss": "inhaerēns = in- + haerēre：固有的、内在的",
        "hook": "木头里的纹理怎么刨也刨不掉",
        "words": [
          "inherent"
        ]
      }
    ],
    "memoryHook": "haereo / haesus「黏附·胶着」：adhere(朝上黏→黏附)、adherent(正黏上去的→贴壁的·拥护的)、cohere(互相黏→连贯)、coherence(黏合成体的性质→连贯性)、inherent(在里面黏着→固有的)——前缀决定往哪儿黏、和谁黏，haer- 永远是那层胶。",
    "analogies": [
      "adhere 与 cohere 是“黏到别处”与“彼此黏合”：adhere 强调依附一个表面或一条准则，cohere 强调各部分自己抱成团。",
      "coherence 与 inherent 都靠 -ence / -ent 抽象化：coherence 是“黏成一体的性质”、用于文章与论证，inherent 是“黏在里面的状态”、用于属性与风险。",
      "adherent 的两个义项同出一“黏”：黏在器壁上是 adherent cells(贴壁细胞)，黏在一个主张上是 an adherent of the party(拥护者)——本台账 pos=adj，取贴壁形容词义。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-33.draft.ts（group-33）"
      ]
    }
  }
];
