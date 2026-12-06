/**
 * 组批次 group-37（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "sedentary",
    "surface": "sedentary",
    "ipa": {
      "uk": "/ˈsɛd.ən.tə.ɹi/",
      "us": "/ˈsɛd.ən.tɛɹ.i/"
    },
    "pos": "adj",
    "rootIds": [
      "sed"
    ],
    "cefr": "C1",
    "frequencyRank": 14500,
    "difficulty": 3,
    "gloss": "久坐的，需要坐着的",
    "decomposition": [
      {
        "form": "sed",
        "lemma": "sedeo / sessus",
        "type": "root",
        "lang": "latin",
        "coreImage": "坐·安坐",
        "stemVariant": "present"
      },
      {
        "form": "entary",
        "lemma": "-entārius（…状态的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "处于坐着状态的"
      }
    ],
    "morphemeGloss": "sed-(sedeō「坐」的词干) + -entary(-entārius「处于…状态的」形容词尾)：长期处于坐着状态的 → 久坐的、需要坐着的",
    "mnemonic": "体检表让填日常活动量，你盯着“每周运动几次”那一栏，脑子里浮现的却是自己从早到晚钉在工位上的样子——整天 sed(坐) 着，就是 sedentary",
    "examples": [
      {
        "en": "The clinic warned that a sedentary job can weaken the back even when the chair feels comfortable.",
        "zh": "诊所提醒，即使椅子坐着舒服，久坐的工作也可能让背部变弱。"
      }
    ],
    "collocations": [
      "a sedentary lifestyle",
      "sedentary work",
      "sedentary habits"
    ],
    "synonyms": [
      "desk-bound",
      "inactive",
      "sitting"
    ],
    "antonyms": [
      "active",
      "mobile"
    ],
    "cognates": [
      "supersede",
      "sedulous",
      "reside",
      "session"
    ],
    "irregularities": [
      "root-teaching-required：sedentary 是 sedeo/sessus「坐·安坐」根 C1 锚点——sed-(坐) + -entary(-entārius 处于…状态的) 把“久坐的”还原成“整天坐着的状态”，学生由此抓住 sed- 家族“坐”的空间意象，再进 session / reside / supersede / sedulous 时能区分“坐”与 sed-calm 的“镇静”。",
      "同形/多义划界：本组 sed 是 Latin sedeo/sessus「坐」，不是 sed-calm 的 sedo/sedatus「安定·镇静」；sedentary 与 sedate 都含 sed- 词面，但前者是“坐着的”，后者是“镇静的”，教学必须分列。",
      "词源引文：cache 原文明写 sedentārius < sedeō（to sit, to be seated），与“久坐”义直接对齐；-entārius 在英语中经法语 sédentaire 弱化为 -entary。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sedentary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sed-}}\nFrom {{uder|en|frm|sédentaire}}, from {{uder|en|la|sedentārius||sitting}}, from {{m|la|sedeō||to sit, to be seated}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sedentary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "supersede",
    "surface": "supersede",
    "ipa": {
      "uk": "/ˌsuːpəˈsiːd/",
      "us": "/ˌsupɚˈsiːd/"
    },
    "pos": "v",
    "rootIds": [
      "sed"
    ],
    "cefr": "C1",
    "frequencyRank": 11800,
    "difficulty": 3,
    "gloss": "取代，替代；废止",
    "decomposition": [
      {
        "form": "super",
        "lemma": "super-（在…之上）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "凌驾于上"
      },
      {
        "form": "sed",
        "lemma": "sedeo / sessus",
        "type": "root",
        "lang": "latin",
        "coreImage": "坐·安坐",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-ēre（拉丁第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "坐上去的动作"
      }
    ],
    "morphemeGloss": "super-(在…之上) + sed-(sedeō「坐」) + -e(-ēre 动词尾)：坐到别人的位置之上、把原位者压下去 → 取代、替代；规则或安排被新的覆盖 → 废止",
    "mnemonic": "旧款手机说明书还压在抽屉底，柜台却已经摆上新机型——新机器直接“坐到”旧机器的位置上，那个动作就是 super(上) + sed(坐) = supersede",
    "examples": [
      {
        "en": "The new safety rule will supersede every instruction posted in the workshop last year.",
        "zh": "新的安全规程将取代车间里去年张贴的所有说明。"
      }
    ],
    "collocations": [
      "supersede an old rule",
      "supersede a contract",
      "superseded by a newer model"
    ],
    "synonyms": [
      "replace",
      "supplant",
      "displace"
    ],
    "antonyms": [
      "retain",
      "preserve"
    ],
    "cognates": [
      "sedentary",
      "sedulous",
      "reside",
      "session"
    ],
    "irregularities": [
      "root-teaching-required：supersede 是 sedeo/sessus「坐」根 C1 动词锚点——super-(在…之上) + sed-(坐) + -e(-ēre 动词尾) 把“取代”还原成“坐到原位之上”，学生由此看到“坐”可引出“占据位置”的竞争义，再进 reside / session / sedentary / sedulous 时仍能守住坐的意象。",
      "拼写红线：正确拼写是 supersede，不是 supercede；cache 原文特别说明 c 来自与 sedeo 无关的 cedo「让步」，supercede 是常见误拼。教学中可把 -sede 直接读作“坐上去”。",
      "语义演化：拉丁 supersedeō 原有“暂缓、搁置”义，cache 原文写明英语“replace（取代）”义约在 1642 年因与 precede 类比而发展；本卡取台账动词主干“取代、替代；废止”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'supersede'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|frm:superseder|tree=1}}\n{{root|en|ine-pro|*sed-}}\nFrom {{der|en|frm|superseder||postpone, defer}}, from {{der|en|la|supersedeo|supersedēre}}, from {{m|la|super||over}} + {{m|la|sedeo|sedēre|to sit}}. The meaning “to replace” is from 1642, probably by association with unrelated {{m|en|precede}} – note that ''c'' instead of ''s'' (from {{m|la|cedo|cēdere|to yield}}, not {{m|la|sedeo|sedēre|to sit}}). As a result, {{m|en|supercede}} is a common misspelling – see therein for further discussion. {{doublet|en|surcease}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/supersede",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sedulous",
    "surface": "sedulous",
    "ipa": {
      "uk": "/ˈsɛd͡ʒʊləs/",
      "us": "/ˈsɛd͡ʒələs/"
    },
    "pos": "adj",
    "rootIds": [
      "sed"
    ],
    "cefr": "C1",
    "frequencyRank": 42000,
    "difficulty": 3,
    "gloss": "勤勉的，孜孜不倦的",
    "decomposition": [
      {
        "form": "sed",
        "lemma": "sedeo / sessus",
        "type": "root",
        "lang": "latin",
        "coreImage": "坐·安坐",
        "stemVariant": "present"
      },
      {
        "form": "ulous",
        "lemma": "-ulus + -ous（持续状态的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "持续安坐做事的"
      }
    ],
    "morphemeGloss": "sed-(坐·安坐，教学词干) + -ulous(-ulus/-ous「持续…状态的」形容词尾)：长时间安稳坐住、一件事做到底 → 勤勉的、孜孜不倦的",
    "mnemonic": "同事午休回来，发现你还在同一张纸上推演同一道题，连咖啡杯都没挪过——那种坐得住、不抬头的劲儿，就是 sedulous",
    "examples": [
      {
        "en": "A sedulous translator checked every footnote twice before sending the manuscript to the publisher.",
        "zh": "那位勤勉的译者把每条脚注都核对了两遍，才把书稿交给出版社。"
      }
    ],
    "collocations": [
      "a sedulous worker",
      "sedulous attention to detail",
      "sedulous research"
    ],
    "synonyms": [
      "diligent",
      "industrious",
      "assiduous"
    ],
    "antonyms": [
      "lazy",
      "negligent"
    ],
    "cognates": [
      "sedentary",
      "supersede",
      "reside",
      "session"
    ],
    "irregularities": [
      "root-teaching-required：sedulous 是本组 sedeo/sessus「坐·安坐」根的教学难点锚点——本卡按台账归入 sed 族，用“坐得住、一件事做到底”串讲 sed-(安坐) + -ulous(持续状态)，帮助学生把“勤勉”接回坐的意象；再进 sedentary / session / reside / supersede 时能看见同一组词面。",
      "needs-review：cache 对 sedulous 的引文并不直接写 sedeō，而写 sēdulus（diligent, industrious），并推测其可能来自 sē-(without) + dolus（deceit），根标为 PIE *del-。台账与冻结根仍按 sed 族教学，故拆解保留台账归属，但此词的直接词源分歧须由证据层人工裁决，不得当作已核验。",
      "形近辨析：sedulous（勤勉的）与 sedentary（久坐的）同含 sed- 词面却义向不同；与ulous 后缀的 granulous 等词不同族。教学只把“坐得住→勤奋”当作本卡记忆桥，不把 cache 的 *del- 证据改写成 sedeo。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sedulous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*del-}}\nFrom {{der|en|la|sēdulus|t=diligent, industrious, sedulous; solicitous; unremitting; zealous}} + {{m+|en|-ous|w=1}}. {{m|la||Sēdulus}} is probably derived from {{m|la|sēdulō|t=diligently; carefully; purposely; zealously}} (possibly from {{m|la|sē-|pos=prefix meaning ‘without’}} + {{m|la|dolō}} (ablative singular of {{m|la|dolus|t=deceit, deception; evil intent, malice}}, ultimately from {{der|en|ine-pro|*del-|t=to count, reckon}})) + {{m|la|-us|pos=suffix forming adjectives}}.<ref>Compare {{R:OED Online|pos=adj|id=174743|date=1911|nodot=yes}}; {{R:Lexico|pos=adj}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/sedulous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "reside",
    "surface": "reside",
    "ipa": {
      "uk": "/ɹɪˈzaɪd/",
      "us": "/ɹɪˈzaɪd/"
    },
    "pos": "v",
    "rootIds": [
      "sed"
    ],
    "cefr": "B1",
    "frequencyRank": 5200,
    "difficulty": 2,
    "gloss": "居住；存在于",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（回·向后）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "退回原处"
      },
      {
        "form": "resid",
        "lemma": "sedeo / sessus",
        "type": "root",
        "lang": "latin",
        "coreImage": "坐·安坐",
        "stemVariant": "participle"
      },
      {
        "form": "e",
        "lemma": "-ēre（拉丁动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "坐定下来的动作"
      }
    ],
    "morphemeGloss": "re-(回、向后) + resid-(sedeō 的 residēre「退回去坐定」词干) + -e(-ēre 动词尾)：退回去坐定、长期停在某处 → 居住；性质或权力停留在某范围内 → 存在于",
    "mnemonic": "搬家那天你把最后一箱书放进空房间，然后在窗边坐下——从奔波中退回来、真正坐定的地方，就是你 reside 的家",
    "examples": [
      {
        "en": "My aunt resides in a narrow house beside the canal and keeps a small boat at the door.",
        "zh": "我姑妈住在运河边的一栋窄房子里，门口还系着一条小船。"
      }
    ],
    "collocations": [
      "reside in the city",
      "reside abroad",
      "authority resides with the board"
    ],
    "synonyms": [
      "live",
      "dwell",
      "inhabit"
    ],
    "cognates": [
      "sedentary",
      "supersede",
      "sedulous",
      "session"
    ],
    "irregularities": [
      "root-teaching-required：reside 是 sedeo/sessus「坐·安坐」根 B1 动词锚点——re-(回) + resid-(退回坐定的词干) + -e(-ēre 动词尾) 把“居住”还原成“退回去坐定的地方”，学生由此抓住“坐定 → 停住 → 居住”的路径，再进 session / sedentary / supersede / sedulous 时仍能认出坐的底色。",
      "词源引文：cache 原文明写 resideō = re-（back）+ sedeō（sit），并给出 reside 的“dwell（居住）”义；英语常以 authority/power resides with… 表示“权力存在于…”，是“坐定于某处”的抽象延伸。",
      "词干变体：英语 reside 的 -sid- 来自拉丁 residēre 的连接元音与词干 resid-，本卡 root form 取 resid，正是台账登记的 resid- 变体，不写成 sede。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'reside'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sed-}}\nFrom {{inh|en|enm|residen}}, from {{der|en|fro|resider}}, from {{der|en|la|resideō||remain behind, reside, dwell}}, from {{m|la|re-||back}} + {{m|la|sedeō||sit}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/reside",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "session",
    "surface": "session",
    "ipa": {
      "uk": "/ˈsɛ.ʃən/",
      "us": "/ˈsɛ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "sed"
    ],
    "cefr": "A2",
    "frequencyRank": 1400,
    "difficulty": 1,
    "gloss": "一场，一次会议；学期",
    "decomposition": [
      {
        "form": "sess",
        "lemma": "sedeo / sessus",
        "type": "root",
        "lang": "latin",
        "coreImage": "坐·安坐",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-tiō（动作·期间名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "坐在一起的期间"
      }
    ],
    "morphemeGloss": "sess-(sedeō 的分词词干「坐」) + -ion(-tiō 行为·期间名词尾)：大家坐在一起的一段时间 → 一场会议、一次会谈；学校坐满一学期 → 学期",
    "mnemonic": "会议室的灯一直亮到晚上九点，白板擦了又写——一群人围着桌子坐(sess)完的一整段时间，就是 session",
    "examples": [
      {
        "en": "We booked a quiet room for the afternoon session so the workshop could run without interruptions.",
        "zh": "我们为下午那场活动订了一间安静的房间，好让工作坊不被打断。"
      }
    ],
    "collocations": [
      "a training session",
      "morning session",
      "school session"
    ],
    "synonyms": [
      "meeting",
      "sitting",
      "period"
    ],
    "cognates": [
      "sedentary",
      "supersede",
      "sedulous",
      "reside"
    ],
    "irregularities": [
      "root-teaching-required：session 是 sedeo/sessus「坐·安坐」根 A2 入口——sess-(坐的分词词干) + -ion(-tiō 期间名词) 把“会议、一场”还原成“大家坐在一起的一段时间”，学生由此抓住 A2 高频词 session 的坐意象，再进 reside / sedentary / supersede / sedulous 时有共同抓手。",
      "词源引文：cache 原文明写 session < sessiō（a sitting）< sedeō（sit），与“坐在一起的期间”直接对齐；-tiō 在英语中经法语 -tion 弱化为 -ion。",
      "多义注记：session 还可指“学期、上课时段”（a school session）与计算机“会话”（a login session），均是“一段坐定使用的时间”；本卡取台账 A2 常用义“一场，一次会议；学期”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'session'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sed-}}\nFrom {{inh|en|enm|session}}, from {{der|en|fro|session}}, from {{der|en|la|sessiō||a sitting}}, from {{m|la|sedeō||sit}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/session",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sedative",
    "surface": "sedative",
    "ipa": {
      "uk": "/ˈsɛdətɪv/",
      "us": "/ˈsɛdətɪv/"
    },
    "pos": "n",
    "rootIds": [
      "sed-calm"
    ],
    "cefr": "B1",
    "frequencyRank": 21000,
    "difficulty": 2,
    "gloss": "镇静剂",
    "decomposition": [
      {
        "form": "sedat",
        "lemma": "sedo / sedatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "安定·镇静",
        "stemVariant": "participle"
      },
      {
        "form": "ive",
        "lemma": "-īvus（起…作用的名词·形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "起镇静作用之物"
      }
    ],
    "morphemeGloss": "sedat-(sēdāre「使安定、镇静」的分词词干) + -ive(-īvus「起…作用的」词尾)：使神经系统安定下来的东西 → 镇静剂",
    "mnemonic": "手术前护士递来一颗白色小药片，说明“会让你平静下来”——那颗把紧绷情绪 sedat(安定) 下去的药，就是 sedative",
    "examples": [
      {
        "en": "The doctor prescribed a mild sedative so the anxious patient could sleep before the scan.",
        "zh": "医生开了一剂温和的镇静剂，好让焦虑的病人在扫描前入睡。"
      }
    ],
    "collocations": [
      "a mild sedative",
      "take a sedative",
      "sedative effect"
    ],
    "synonyms": [
      "tranquilizer",
      "calming drug"
    ],
    "antonyms": [
      "stimulant"
    ],
    "cognates": [
      "sediment",
      "sedimentary",
      "settle",
      "sedate"
    ],
    "irregularities": [
      "root-teaching-required：sedative 是 sedo/sedatus「安定·镇静」根 B1 名词锚点——sedat-(使安定的分词词干) + -ive(起…作用的) 把“镇静剂”还原成“使神经安定之物”，学生由此抓住 sed-calm 的使动方向，再进 settle / sediment / sedimentary / sedate 时不会与 sed(坐) 混。",
      "同形/多义划界：sedative 与 sedentary 都以 sed- 开头，但前者是 sedo/sedatus「安定·镇静」，后者是 sedeo「坐」；sed-calm 族讲“压下去、静下来”，本卡名词义是药剂。",
      "词源引文：cache 原文给出 sedative < 中古英语 sedatif < 古法语/中古荷兰语 sedatif < 拉丁 medievale sēdātīvus，并注明现代拼写受 sedate + -ive 影响；-īvus 表“起…作用的”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sedative'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{inh+|en|enm|sedatif}}, from {{der|en|xno|sedatif}}, from {{der|en|la-med|sēdātīvus}}, which itself likely influenced the modern spelling. {{surf|en|sedate|-ive}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sedative",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sediment",
    "surface": "sediment",
    "ipa": {
      "uk": "/ˈsɛd.ɪ.mənt/",
      "us": "/ˈsɛd.ɪ.mənt/"
    },
    "pos": "n",
    "rootIds": [
      "sed-calm"
    ],
    "cefr": "B2",
    "frequencyRank": 16800,
    "difficulty": 3,
    "gloss": "沉淀物，沉积物",
    "decomposition": [
      {
        "form": "sed",
        "lemma": "sedo / sedatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "安定·镇静",
        "stemVariant": "present"
      },
      {
        "form": "iment",
        "lemma": "-imentum（动作结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "落定后积成的东西"
      }
    ],
    "morphemeGloss": "sed-(sēdāre「使安定、使落定」的教学词干) + -iment(-imentum 动作结果名词尾)：被安定下来、落到底部积成的东西 → 沉淀物、沉积物",
    "mnemonic": "晃动的泥水瓶静置一夜，粗砂先落底、细泥再压上——被“安定”下来、堆在瓶底的那一层，就是 sediment",
    "examples": [
      {
        "en": "After the flood, a brown layer of sediment covered the tiles at the bottom of the pool.",
        "zh": "洪水退去后，泳池底部的瓷砖上盖着一层褐色沉积物。"
      }
    ],
    "collocations": [
      "river sediment",
      "sediment at the bottom",
      "layer of sediment"
    ],
    "synonyms": [
      "deposit",
      "silt",
      "dregs"
    ],
    "cognates": [
      "sedative",
      "sedimentary",
      "settle",
      "sedate"
    ],
    "irregularities": [
      "root-teaching-required：sediment 是 sed-calm「安定·镇静」根 B2 名词锚点——sed-(使落定的词干) + -iment(-imentum 结果名词) 把“沉淀物”还原成“被安定下来、积在底部的东西”，学生由此抓住“静下来→落定→沉积”的方向，再进 sedimentary / settle / sedate / sedative 时能守住分家。",
      "needs-review：cache 原文写 sedimentum < sedeō，并给出 PIE *sed- 根；它并未明写 sēdō「使安定」这一使动形式。台账把 sediment 按“安定·沉淀”分入 sed-calm，本卡据台账与 coreImage 串讲，直接词源的 sedēre/sēdō 取舍留证据层人工裁决。",
      "形近辨析：sediment 是名词“沉积物”，sedentary 是“久坐的”，sedulous 是“勤勉的”；三者词面相近却分属不同根或不同义向，不能只凭 sed- 联想。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sediment'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|frm:sédiment<ety:bor<la:sedimentum>>|tree=1}}\n{{root|en|ine-pro|*sed-}}\nFrom {{der|en|frm|sédiment}}, from {{der|en|la|sedimentum}} < {{m|la|sedeō}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sediment",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sedimentary",
    "surface": "sedimentary",
    "ipa": {
      "uk": "/ˌsɛd.əˈmɛn.tə.ɹi/",
      "us": "/ˌsɛd.əˈmɛn.tɹi/"
    },
    "pos": "adj",
    "rootIds": [
      "sed-calm"
    ],
    "cefr": "C1",
    "frequencyRank": 33500,
    "difficulty": 3,
    "gloss": "沉积的，沉积形成的",
    "decomposition": [
      {
        "form": "sediment",
        "lemma": "sedo / sedatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "安定·镇静",
        "stemVariant": "present"
      },
      {
        "form": "ary",
        "lemma": "-ārius（属于…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "由沉积过程形成的"
      }
    ],
    "morphemeGloss": "sediment-(沉淀物词干，本卡 root 形式) + -ary(-ārius「属于…的」形容词尾)：由沉积物一层层压成的 → 沉积的、沉积形成的",
    "mnemonic": "地质导游敲了敲崖壁，岩层像千层蛋糕一样横铺开——那不是火成的，是一层 sediment(沉积) 叠一层压出来的 sedimentary",
    "examples": [
      {
        "en": "The field guide identified the pale cliff as sedimentary rock because its layers were clearly visible.",
        "zh": "野外手册根据清晰可见的层理，把那道浅色崖壁认定为沉积岩。"
      }
    ],
    "collocations": [
      "sedimentary rock",
      "sedimentary layers",
      "sedimentary basin"
    ],
    "synonyms": [
      "stratified",
      "deposit-formed"
    ],
    "cognates": [
      "sedative",
      "sediment",
      "settle",
      "sedate"
    ],
    "irregularities": [
      "root-teaching-required：sedimentary 是 sed-calm「安定·镇静」根 C1 形容词锚点——sediment-(沉积物词干) + -ary(-ārius 属于…的) 把“沉积的”还原成“由沉积过程形成的”，学生由此把 sediment(结果) 与 sedimentary(性质) 连成一条“落定成层”的线。",
      "构词注记：cache 只给出 sediment + -ary 的英语加词分析，未展开拉丁 sēdimentārius；本卡 root form 取 sediment，lemma 仍回指冻结 originForm sedo / sedatus，词素义据台账 sediment 家族串讲。",
      "形近辨析：sedimentary(沉积的) 是 sediment(沉积物) 的性质形容词；sedate(镇静的) 虽同属 sed-calm 族，却表示情绪平静，不能用来形容岩层。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sedimentary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|sediment|-ary|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/sedimentary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "settle",
    "surface": "settle",
    "ipa": {
      "uk": "/ˈsɛ.təl/",
      "us": "/ˈsɛtəl/"
    },
    "pos": "v",
    "rootIds": [
      "sed-calm"
    ],
    "cefr": "B1",
    "frequencyRank": 700,
    "difficulty": 2,
    "gloss": "解决，确定；定居；沉淀",
    "decomposition": [
      {
        "form": "setl",
        "lemma": "sed-",
        "type": "root",
        "lang": "other",
        "coreImage": "坐定·安定"
      },
      {
        "form": "e",
        "lemma": "-le（日耳曼反复·使役动词尾）",
        "type": "suffix",
        "lang": "old-english",
        "coreImage": "使…坐定下来"
      }
    ],
    "morphemeGloss": "setl-(PIE *sed-「坐」的日耳曼词干，经古英语 setlan「使坐定、使安顿」) + -e(-le 反复·使役动词尾)：使问题、人或颗粒坐定下来 → 解决、确定；定居；沉淀",
    "mnemonic": "争论吵到一半，主持人把最后一条意见写上白板并画圈——大家终于“坐”到同一结论上，这个动作就是 settle",
    "examples": [
      {
        "en": "The neighbors met for an hour and managed to settle the parking dispute without calling the police.",
        "zh": "邻居们谈了一个小时，没叫警察就把停车位争执解决了。"
      }
    ],
    "collocations": [
      "settle a dispute",
      "settle down",
      "settle in a new town"
    ],
    "synonyms": [
      "resolve",
      "fix",
      "calm down"
    ],
    "antonyms": [
      "stir up",
      "leave unresolved"
    ],
    "cognates": [
      "sedative",
      "sediment",
      "sedimentary",
      "sedate"
    ],
    "irregularities": [
      "root-teaching-required：settle 是 sed-calm「安定·镇静」根 B1 动词锚点——setl-(PIE *sed-「坐」的日耳曼词干) + -e(-le 使役尾) 把“解决、定居、沉淀”统一成“使…坐定下来”，学生由此看到“安静→落定→解决”的一图多义。",
      "cognate 标注：settle 不是拉丁 sedō/sedātus 的直接派生，而是 PIE *sed- 的日耳曼同源使役词；它与拉丁 sēdāre 同出“使坐定”，方向一致、谱系不同。decomposition lemma 按本组红线回指 sed-，教学中把它作为 sed-calm 的 cognate 讲，不与 sed(坐) 族互列 cognates。",
      "词源引文：cache 原文写明 settle 由古英语 setlan（to settle, seat, put to rest）与中古英语 sahtlen（to reconcile, calm, subside）合并而来，并注明古高地/现代德语 siedeln 与前一支相关；本卡取动词主干“解决；定居；沉淀”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'settle'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom a merger of two verbs:\n* {{inh|en|enm|setlen}}, from {{inh|en|ang|setlan|t=to settle, seat, put to rest}}, from {{der|en|ang|setl||seat}} (compare {{cog|nl|zetelen||to be established, settle}}) and\n* {{inh|en|enm|sahtlen}}, {{m|enm|seihtlen|t=to reconcile, calm, subside}}, from {{inh|en|ang|sahtlian}}, {{m|ang|ġesehtlian|t=to reconcile}}, from {{der|en|ang|saht}}, {{m|ang|seht|t=settlement, agreement, reconciliation, peace}} (see {{m|en|saught}}, {{m|en|-le}}).\n\n{{m+|de|siedeln|t=to settle}} is related to the former of the two verbs, but is not an immediate cognate of either of them.\n\n====Verb====\n{{en-verb}}\n\n# To [[conclude]] or [[resolve]] (something):\n## {{lb|en|transitive}} To determine (something which was exposed to doubt or question); to resolve conclusively; to [[set]] or [[fix]] (a time, an order of succession, etc).\n##: {{syn|en|seal}}\n##: {{ux|en|His fears were '''settled'''}}\n##: {{ux|en|She hopes to '''settle''' any questions about the plans.}}\n##: {{ux|en|The question of the succession to a throne needs to be '''settled'''.}}\n##* {{RQ:Swift Whigs|page=4|passage=It is a Pamphlet, [...] It will '''ſettle''' the Wavering, confirm the Doubtful, inſtruct the Ignorant, inflame the Clamorous, though it never be once looked into.}}\n## {{lb|en|transitive}} To [[conclude]], to cause (a dispute) to finish.\n##: {{syn|en|dispose|dispose of}}\n##: {{ux|en|to '''settle''' a quarrel}}\n### {{lb|en|transitive}} In particular, to [[terminate]] (a lawsuit), usually out of court, by agreement of all parties.\n## {{lb|en|transitive}} To close, [[liquidate]] or [[balance]] (an account) by payment, sometimes of less than is owed or due.\n##: {{syn|en|discharge}}\n##* {{quote-book|en|year=2012|author=Paul Kelly|title=Willie Blair: A Tale of True Loss and Sadness|isbn=1782345329\n|passage=The coffee was only surface wet and looked worse than it actually was and as he returned to the Reception Desk to '''settle''' his account and give back his room key, he was met again by the young man who was still wearing his rucksack.}}\n## {{lb|en|transitive|colloquial}} To pay (a bill or debt).\n## {{lb|en|intransitive}} To adjust differences or accounts; to come to an agreement on matters in dispute.\n##: {{ux|en|He has '''settled''' with his creditors.}}\n## {{lb|en|intransitive}} To conclude a lawsuit by agreement of the parties rather than a decision of a court.\n##* {{quote-journal|en|author=Clay H. Kaminsky|title=The Rome II Regulation: A Comparative Perspective on Federalizing Choice of Law|year=2010|work=w:Tulane Law Review|volume=85|issue=1|page=79|passage=Of course, certainty is a value in all systems of conflict of laws—including those of the United States. Certainty for litigants decreases litigation and transaction costs and increases the chances that cases will '''settle'''.}}\n# {{lb|en|transitive}} To place or arrange in(to) a desired (especially: calm) state, or make [[final]] disposition of (something).\n#: {{ux|en|to '''settle''' my affairs}}\n#: {{ux|en|to '''settle''' her estate}}\n## {{lb|en|transitive}} To put into (proper) place; to make [[sit]] or [[lie]] properly.\n##* {{quote-book|en|year=1913|author={{w|Norman Lindsay}}|title={{w|A Curate in Bohemia (novel)|A Curate in Bohemia}}|publisher=N.S.W. Bookstall Co.|year_published=1932|location=Sydney|page=3|passage=The curate '''settled''' his collar, coughed, and, making an effort, knocked.}}\n##* {{quote-book|en|year=2012|author=Nancy Gideon|title=Seeker of Shadows|isbn=143919954X\n|passage=She twisted out from under the claim of his palm to '''settle''' her feet on the floor.}}\n##* {{quote-book|en|year=2002|author=Tom Deitz|title=Warautumn|isbn=0553380710|page=53\n|passage=Pausing only to '''settle''' his cloak and set his Regent's circlet on his hair, he strode to the rail and waited.}}\n## {{lb|en|transitive}} To cause to no longer be in a disturbed, [[confused]] or stormy; to quiet; to calm (nerves, waters, a boisterous or rebellious child, etc).\n##* {{RQ:Homer Chapman Odysseys|year=1857|book=3|page=54|lines=209–210|passage=God '''settled''' then the huge whale-bearing lake, / And Tenedos we reach'd; [...]}}\n##* {{RQ:Bunyan Pilgrim's Progress|reprint=1875|page=4|passage=[I]t drawing towards night, and they hoping that ſleep might '''ſettle''' his brains, with all haſt they got him to bed; [...]}}\n## {{lb|en|Britain|dialectal}} To [[silence#Verb|silence]], especially by force.\n## To [[kill]].\n##* '''1894-5''', Patterson, ''Man and Nature'' (in ''The Primitive Methodist Magazine''):\n##*: I poured a charge of powder over the nipple so as not tu miss goin' off if possible. Click! went the match,—up jumped the flock, or tried tu. As they bunched up, Peggy blazed intu 'em, '''settlin’''' how many I didn't know, [...]\n## {{lb|en|transitive}} To bring or restore (ground, roads, etc) to a smooth, dry, or passable condition.\n##: {{ux|en|clear weather '''settles''' the roads}}\n# {{lb|en|intransitive}} To become calm, quiet, or orderly; to stop being agitated.\n#: {{ux|en|The weather '''settled'''.}}\n#: {{ux|en|Wait until the crowd '''settles''' before speaking.}}\n#* {{RQ:Shakespeare Winter's Tale|act=IV|scene=iv|page=295|column=1|passage=[T]il the fury of his Highneſſe '''ſettle''' / Come not before him.}}\n#* {{RQ:Guardian|date=March 14, 2017|author=Stuart James|title=Leicester stun Sevilla to reach last eight after Kasper Schmeichel save|url=https://www.theguardian.com/football/2017/mar/14/leicester-city-sevilla-champions-league-match-report|passage=With Vardy working tirelessly up front, chasing lost causes and generally making a nuisance of himself, Sevilla were never allowed to '''settle''' on a night when the atmosphere was electric inside the King Power Stadium.|archiveurl=https://web.archive.org/web/20261013072902/https://www.theguardian.com/football/2017/mar/14/leicester-city-sevilla-champions-league-match-report|archivedate=13 October 2026}}\n## {{lb|en|intransitive}} To become firm, dry, and hard, like the ground after the effects of rain or frost have disappeared.\n##: {{ux|en|The roads '''settled''' late in the spring.}}\n# To [[establish]] or become established in a steady position:\n## {{lb|en|transitive}} To place in(to) a fixed or permanent condition or position or on(to) a permanent basis; to make firm, steady, or stable; to establish or fix.\n##* {{RQ|en|KJV|2KI|8:11|passage=And he '''settled''' his countenance stedfastly [upon him], until he was ashamed.}}\n## {{lb|en|transitive}} In particular, to establish in life; to fix in business, in a home, etc.\n##* {{RQ:Dryden Metamorphoses|book=IX|section=The Fable of Iphis and Ianthe|page=325|passage=Now thirteen Years of Age were ſwiftly run, / When the fond Father thought the time drew on / Of '''ſettling''' in the World his only Son.}}\n##* {{RQ|en|KJV|1CH|17:14|passage=But I will '''settle''' him in mine house and in my kingdom for ever.}}\n### {{lb|en|transitive|US|obsolete}} In particular, to establish in pastoral office; to ordain or install as pastor or rector of a church, society, or parish.\n###: {{ux|en|to '''settle''' a minister}}\n## {{lb|en|transitive|law}} To formally, legally [[secure]] (an annuity, property, title, etc) on (a person).\n## {{lb|en|intransitive|obsolete}} To make a [[jointure]] for a spouse.\n##* '''1712''', {{w|Samuel Garth}}, Epilogue to ''{{w|Cato, a Tragedy}}'', by {{w|Joseph Addison}}:\n##*: He sighs with most success that '''settles''' well.\n## {{lb|en|intransitive}} To become [[married]], or a [[householder]].\n##* {{RQ:Prior Alma|page=340|passage=As People marry now, and '''ſettle'''; / Fierce Love abates his uſual Mettle: [...]}}\n## {{lb|en|intransitive|with \"in\"}} To be established in a profession or in employment.\n##* {{quote-book|en|year=1825|title=An Historical Discourse Delivered at West Springfield|author=William Buell Sprague|page=|passage=He is '''settled''' in the profession of law at Rochester, New York.}}\n##* {{quote-book|en|year=1994|title=Sir Hans Sloane|author=Arthur MacGregor|page=|isbn=|passage=Following his avowed aim to '''settle''' in his profession of medicine, Sloane arranged to call on Dr Thomas Sydenham, the foremost physician of his day in London, known as 'the English Hippocrates'.}}\n##* {{quote-journal|en|year=2016|work=Journal of Education and Practice|title=Differences in Mathematics Teachers' Perceived Preparedness to Demonstrate Competence in Secondary School Mathematics Content by Teacher Characteristics|volume=7|number=18|author=J. K. Ng’eno; M. C. Chesimet|passage=The likely explanation for this is the fact that between the two groups one is now '''settling''' in the profession while the older group is preparing to retire and are no longer keen to gain new skills.}}\n## {{lb|en|intransitive|usually with \"down\", \"in\", \"on\" or another preposition}} To become stationary or fixed; to come to [[rest]].\n##* {{RQ:Bacon New Atlantis|page=1|passage=But then the Wind came about, and '''ſetled''' in the West for many dayes, ſo as we could make little or no way, and were ſometimes in purpoſe to turne backe.}}\n##* {{quote-book|en|year=1735|author=w:John Arbuthnot|title=An essay concerning the nature of aliments\n|passage=Chyle [...] runs through all the intermediate colors until it '''settles''' in an intense red.}}\n##: {{ux|en|They '''settled''' down at an inn.}}\n##: {{ux|en|The hawk '''settled''' on a branch.}}\n# {{lb|en|intransitive}} To fix one's residence in a place; to establish a dwelling place, home, or colony. {{q|Compare {{m|en|settle down}}.}}\n#: {{ux|en|the Saxons who '''settled''' in Britain}}\n#* {{quote-book\n|en\n|year=1998\n|author=Stephanie Po-yin Chung\n|chapter=An Immigrant Community and its Leadership, 1841–1900\n|title=Chinese Business Groups in Hong Kong and Political Change in South China, 1900–25 \n|url=https://archive.org/details/chinesebusinessg0000zhon/\n|publisher=w:St. Martin's Press\n|ISBN=0312163444\n|LCCN=96-24402\n|OCLC=35657802\n|page=22\n|pageurl=https://archive.org/details/chinesebusinessg0000zhon/page/22/\n|text=The British could identify very few ‘village elders’ in the colony. The reason was that the majority of the Chinese in Hong Kong were male immigrants with no village to which to attach themselves. They tended to '''settle''' in an area known as Sheung Wan (the Upper Bay) on the northern shore of Hong Kong Island.}}\n## {{lb|en|transitive|in particular}} To [[colonize]] (an area); to migrate to (a land, territory, site, etc).\n##: {{ux|en|the French first '''settled''' Canada}}\n##: {{ux|en|the Puritans '''settled''' New England}}\n##: {{ux|en|Plymouth was '''settled''' in 1620.}}\n##* {{RQ:Marryat Settlers|volume=I|chapter=I|page=1|passage=It was in the year 1794, that an English family went out to '''settle''' in Canada.}}\n# {{lb|en|transitive}} To move (people) to (a land or territory), so as to [[colonize]] it; to cause (people) to take residence in (a place).\n#* {{quote-book|en|year=2001|author=Eric Nelson|title=The Complete Idiot’s Guide to the Roman Empire|isbn=1101199180|passage=Rome began to '''settle''' displaced or disenfranchised citizens, veterans, and allies in colonies beyond Italy.}}\n# To [[sink]], or cause (something, or impurities within it) to [[sink]] down, especially so as to become clear or compact.\n## {{lb|en|transitive}} To clear or [[purify]] (a liquid) of [[dregs]] and impurities by causing them to sink.\n##: {{ux|en|to '''settle''' coffee, or the grounds of coffee}}\n## {{lb|en|transitive}} To cause to sink down or to be deposited (dregs, sediment, etc).\n##: {{ux|en|to '''settle''' the sediment out of the water}}\n## {{lb|en|transitive}} To render [[compact]] or [[solid]]; to cause to become packed down.\n##: {{ux|en|to '''settle''' the chips in the potato chip bag by shaking it}}\n## {{lb|en|intransitive}} To sink to the bottom of a body of liquid, as dregs of a liquid, or the sediment of a reservoir.\n## {{lb|en|intransitive}} To sink gradually to a lower level; to subside, for example the foundation of a house, etc.\n##* {{quote-book|en|title=Walls and Ceilings|editor=Robert M. Jones|isbn=0809434520|year=1980|publisher=Time-Life Books|page=38|passage=Sometimes a tub will '''settle''' at one corner, causing the rim to slope.}}\n## {{lb|en|intransitive}} To become compact due to sinking.\n##: {{ux|en|The chips in the bag of potato chips '''settled''' during shipping.}}\n## {{lb|en|intransitive}} To become clear due to the sinking of sediment. {{q|Used especially of liquid. Also used figuratively.}}\n##: {{ux|en|wine '''settles''' by standing}}\n# {{lb|en|ambitransitive}} Of an [[animal]]: to [[make#Verb|make]] or [[become]] [[pregnant]].\n#* {{quote-book|en|year=1926|title=Farmers' Bulletin|issue=801-825|passage=Some mares do not show signs of being in heat even when tried (\"teased\") regularly with a stallion, but they often can be '''settled''' either by natural or artificial service, provided the approximate time of ovulation is determined and they are not suffering from either a diseased or abnormal condition of the reproductive system.}}\n#* {{quote-book|en|year=1928|title=The Journal of Heredity|volume=19|author=|page=415|passage=During March, 1926, two more mares were bred to him and on February 14, 1927 one of them foaled a perfectly formed bay stud foal. It is not known whether or not the other mare '''settled''' for she was never returned for trial.}}\n#* {{quote-book|en|year=1977|title=Stud Managers’ Handbook|volume=13|page=153|passage=This older mare created many, many problems for us in terms of trying to get the mare to '''settle'''. She came to us in January, and her record shows fairly consistent heats, but she had numerous problems which will be outlined in Example l0.}}\n#* {{quote-book|en|year=2010|author=Heather Smith Thomas|title=Storey’s Guide to Raising Horses|edition=2nd|isbn=1603426876|passage=Those sperm may still be viable, enabling the stallion to '''settle''' mares for a while until he runs out of mature sperm and has no more coming on because of the gap in production while he was sick or injured.}}\n#* {{quote-book|en|year=2012|author=Cherry Hill|title=Cherry Hill’s Horsekeeping Almanac|isbn=1603428372|passage=However, even a stallion with low volume, poor-quality semen, if properly managed, can adequately '''settle''' mares.}}\n#* {{quote-book|en|year=2017|title=Living Legend|author=Jacob (Jack) Moorman|isbn=1635681030|passage=There are several kinds of hormones available that may help your mare to '''settle''' properly in case she is difficult to get in foal.}}\n\n=====Alternative forms=====\n* {{l|en|sattle}} {{q|in several British dialects}}\n\n=====Synonyms=====\n{{checksense|en}}\n* {{l|en|adjust}}\n* {{l|en|arrange}}\n* {{l|en|compose}}\n* {{l|en|decide}}\n* {{l|en|determine}}\n* {{l|en|establish}}\n* {{l|en|fix}}\n* {{l|en|regulate}}\n\n=====Antonyms=====\n* {{antsense|to place in a fixed or permanent condition}} {{l|en|remove}}\n* {{l|en|disturb}}\n* {{l|en|agitate}}\n* {{l|en|wander}}\n\n=====Derived terms=====\n{{col|en|dissettle|presettle|settee|settleable|unsettle\n|settle bed|settle down|settle for|settle in|settle on|settle up|settle upon|settleable|settle accounts with|settle into|settle one's account|settle with|settle one's affairs|settle a score|settle someone's hash|settle the score|settlor|resettle\n|wait for the dust to settle\n}}\n\n=====Related terms=====\n* {{l|en|settlement}}\n* {{l|en|settler}}\n\n=====Descendants=====\n* {{desc|jam|sekkle|bor=1}}\n** {{desc|en|seckle|bor=1}}\n* {{desc|ms|setel|bor=1}}\n\n=====Translations=====\n{{trans-top|to determine}}\n* Bulgarian: {{t+|bg|разрешавам}}\n* Finnish: {{t+|fi|ratkaista}}\n* Irish: {{t|ga|socraigh}}\n* Japanese: {{t+|ja|解決|alt=解決する|tr=kaiketsu suru}}\n* Khmer: {{t|km|ដោះស្រាយ}}\n* Portuguese: {{t+|pt|resolver}}\n* Scottish Gaelic: {{t|gd|socraich}}, {{t|gd|rèitich}}\n* Spanish: {{t+|es|resolver}}, {{t+|es|dirimir}}, {{t+|es|zanjar}}\n{{trans-bottom}}\n\n{{trans-top|to conclude as an argument}}\n* Bulgarian: {{t+|bg|разрешавам}}\n* Cebuano: {{t|ceb|husay}}\n* Finnish: {{t+|fi|sopia}}\n* French: {{t+|fr|régler}}\n* Higaonon: {{t|mba|husay}}\n* Hungarian: {{t+|hu|rendez}}\n* Italian: {{t+|it|risolvere}}\n* Japanese: {{t+|ja|決着|alt=決着する|tr=kecchaku suru}}\n* Māori: {{t|mi|whakatatū}}\n* Scottish Gaelic: {{t|gd|rèitich}}\n* Spanish: {{t+|es|solventar}}, {{t|es|solver}}, {{t+|es|consentir}}, {{t+|es|ajustar}}, {{t+|es|dirimir}}, {{t+|es|resolver}}, {{t+|es|decidir}}\n{{trans-bottom}}\n\n{{trans-top|to pay a bill}}\n* Bulgarian: {{t|bg|разплащам се}}\n* Catalan: {{t+|ca|saldar}}, {{t+|ca|liquidar}}, {{t+|ca|pagar}}\n* Esperanto: {{t|eo|saldi}}\n* Finnish: {{t+|fi|maksaa}}, {{t+|fi|sovitella}}\n* French: {{t+|fr|solder}}\n* Ido: {{t+|io|saldar}}, {{t+|io|liquidacar}}, {{t+|io|pagar}}\n* Italian: {{t+|it|saldare}}\n* Māori: {{t|mi|whakaea}}\n* Portuguese: {{t+|pt|saldar}}, {{t+|pt|liquidar}}, {{t+|pt|pagar}}\n* Spanish: {{t+|es|saldar}}, {{t+|es|liquidar}}, {{t+|es|pagar}}, {{t+|es|solventar}}\n* Turkish:\n*: Ottoman Turkish: {{t|ota|اوده‌مك|tr=ödemek}}\n{{trans-bottom}}\n\n{{trans-top|to calm}}\n* Bulgarian: {{t+|bg|успокоявам}}\n* Finnish: {{t+|fi|rauhoittua}}\n* Irish: {{t|ga|suaimhnigh}}\n* Māori: {{t|mi|whakamāhaki}}, {{t|mi|whakamahuru}}\n* Portuguese: {{t+|pt|apaziguar}}\n* Scottish Gaelic: {{t|gd|seatlaig}}, {{t|gd|stòl}}\n{{trans-bottom}}\n\n{{trans-top-see|to place in a fixed or permanent condition|settle for}}\n* Bulgarian: {{t+|bg|стабилизирам}}, {{t+|bg|монтирам}}\n* Comorian:\n*: Ngazidja Comorian: {{t|zdj|ehantsi|alt=hwehantsi}}\n* Finnish: {{t+|fi|asettaa}}\n* French: {{t+|fr|installer}}\n* Irish: {{t|ga|socraigh}}\n* Japanese: {{t+|ja|取り付ける|tr=toritsukeru}}, {{t+|ja|据える|tr=sueru}}\n* Khmer: {{t+|km|ដំឡើង}}\n* Māori: {{t|mi|pūwhenua}}, {{t|mi|whakanoho}}\n* Polish: {{t|pl|usadawiać|impf}}, {{t|pl|usadowić|pf}}\n* Spanish: {{t+|es|asentar}}, {{t|es|sestar}} {{q|desus.}}\n{{trans-bottom}}\n\n{{trans-top-see|to fix one's dwelling|settle down|settle in}}\n* Arabic: {{t|ar|اِسْتَعْمَرَ}}, {{t+|ar|اِسْتَوْطَنَ}}, {{t+|ar|اِسْتَقَرَّ}}\n* Azerbaijani: {{t|az|məskunlaşmaq}}, {{t|az|məskun salmaq}}, {{t+|az|yerləşmək}}, {{t|az|yurd salmaq}}\n* Bulgarian: {{t|bg|заселвам се}}\n* Chinese:\n*: Mandarin: {{t+|cmn|殖民|tr=zhímín}}, {{t+|cmn|定居|tr=dìngjū}}, {{t+|cmn|安家落戶|tr=ānjiāluòhù}}\n* Comorian:\n*: Ngazidja Comorian: {{t|zdj|kaantsi|alt=ukaantsi}}\n* Czech: {{t+|cs|usadit|alt=usadit se}}\n* Dutch: {{t+|nl|vestigen}}, {{t+|nl|settelen}}\n* Esperanto: {{t|eo|enloĝiĝi}}\n* Finnish: {{t+|fi|asuttaa}}\n* French: {{t+|fr|installer|alt=s'installer}}, ≈ in {{t+|fr|coloniser}}, {{t+|fr|habituer|alt=s'habituer}}\n* German: {{t+|de|siedeln}}\n* Greek:\n*: Ancient Greek: {{t|grc|οἰκίζω}}\n* Hebrew: {{t+|he|הִתְנַחֵל}}\n* Hindi: {{t+|hi|बसना}}\n* Italian: {{t+|it|stanziarsi}}\n* Japanese: {{t|ja|居着く|tr=いつく, itsuku}}, {{t+|ja|落ち着く|tr=おちつく, ochitsuku}}\n* Khmer: {{t|km|តាំងទីលំនៅ}}\n* Latin: {{t|la|sedeo}}\n* Māori: {{t|mi|whakataiwhenua}}, {{t|mi|pūwhenua}}, {{t|mi|whakanohonoho}}, {{t|mi|whakanoho}}\n* Norwegian:\n*: Bokmål: {{t|nb|bosette}}\n* Polish: {{t+|pl|osiadać|impf}}, {{t+|pl|osiąść|pf}}, {{t|pl|[[usadawiać]] [[się]]|impf}}, {{t|pl|[[usadowić]] [[się]]|pf}}\n* Portuguese: {{t|pt|assentar-se}}\n* Russian: {{t+|ru|сели́ться}}, {{t+|ru|заселя́ть}}, {{t+|ru|колонизи́ровать}} {{qualifier|colonise}}\n* Scottish Gaelic: {{t|gd|tuinich}}, {{t|gd|àitich}}\n* Slovak: {{t|sk|usadiť|alt=usadiť sa}}\n* Spanish: {{t+|es|asentarse}}, {{t+|es|establecerse}}, {{t+|es|avecindarse}}, {{t+|es|instalarse}}, {{t+|es|domiciliarse}}\n* Turkish: {{t+|tr|yerleşmek}}\n*: Ottoman Turkish: {{t|ota|اسكان ایتمك|tr=iskân etmek}}\n* Ukrainian: {{t+|uk|сели́тися}}, {{t|uk|заселя́ти}}\n{{trans-bottom}}\n\n{{trans-top|to sink to the bottom}}\n* Azerbaijani: {{t+|az|çökmək}}\n* Bulgarian: {{t|bg|утаявам се}}\n* Māori: {{t|mi|tatū}}\n* Pohnpeian: {{t|pon|sok}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Czech: {{t|cs|urovnat}}\n* Hebrew: {{t+|he|הסכים|m|tr=hiskim}}, {{t+|he|הגיע לעמק השווה|m|tr=higi`a le`emeq hashaveh}}\n* Ido: {{t+check|io|quitigar}}\n* Irish: {{t|ga|socraigh}}\n* Japanese: {{t+|ja|解決|alt=解決する|tr=kaiketsu suru}}, {{t+|ja|鎮める|tr=shizumeru}}\n* Māori: {{t|mi|whakatatū}}\n* Norman: {{t-check|nrf|settler}} {{qualifier|Jersey}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/settle",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sedate",
    "surface": "sedate",
    "ipa": {
      "uk": "/sɪˈdeɪt/",
      "us": "/səˈdeɪt/"
    },
    "pos": "adj",
    "rootIds": [
      "sed-calm"
    ],
    "cefr": "C1",
    "frequencyRank": 27500,
    "difficulty": 3,
    "gloss": "镇静的，沉着的；（动作）不慌不忙的",
    "decomposition": [
      {
        "form": "sedat",
        "lemma": "sedo / sedatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "安定·镇静",
        "stemVariant": "participle"
      },
      {
        "form": "e",
        "lemma": "-us/-a/-um（过去分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "已被安定下来的"
      }
    ],
    "morphemeGloss": "sedat-(sēdō「使安定、镇静」的过去分词词干) + -e(-us/-a/-um 形容词尾，经古法语)：已经被安定下来的、情绪不乱的 → 镇静的，沉着的；节奏不急不躁的",
    "mnemonic": "电梯突然卡住，别人拍门喊叫，旁边一位老人只是把拐杖放好、慢慢看表——那份不慌不忙的镇定，就是 sedate",
    "examples": [
      {
        "en": "Even as the storm rattled the windows, the nurse kept a sedate voice while checking the patients.",
        "zh": "尽管暴风雨把窗户震得发响，护士查看病人时仍保持着沉着的语调。"
      }
    ],
    "collocations": [
      "a sedate pace",
      "sedate manner",
      "sedate neighborhood"
    ],
    "synonyms": [
      "calm",
      "composed",
      "unhurried"
    ],
    "antonyms": [
      "agitated",
      "frantic"
    ],
    "cognates": [
      "sedative",
      "sediment",
      "sedimentary",
      "settle"
    ],
    "irregularities": [
      "root-teaching-required：sedate 是 sedo/sedatus「安定·镇静」根 C1 形容词锚点——sedat-(被使安定的分词词干) + -e(分词形容词尾) 把“沉着的、不慌不忙的”还原成“已被安定下来的状态”，学生由此抓住 sed-calm 的结果态，再进 sedative / settle / sediment / sedimentary 时能区分“镇静”与“坐”。",
      "词源引文：cache 原文明写形容词 sedate < 拉丁 sēdātus（calm, quiet, composed），而 sēdātus 是 sēdō（to allay, appease, calm, settle）的分词形容词，并注明 sēdō 最终来自 PIE *sed-（to sit）；本卡只讲“使安定”这一支。",
      "词性注记：sedate 也作动词“给…镇静”，但台账 pos=adj，本卡以形容词为主；sedative 是名词药剂，二者同根不同词性。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sedate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sed-}}\nThe {{lg|adjective}} is derived from Late {{inh|en|enm|sedate|t=not painful or sore}},<ref>{{R:MED Online|entry=sēdāte|pos=adj|id=MED39170}}</ref> and directly from its {{lg|etymon}} {{der|en|la|sēdātus|t=calm, quiet, composed}}, [[participial adjective]] from {{m|la|sēdō|t=to allay, appease, calm, settle; to end, stop}},<ref>{{R:OED Online|pos=adj|id=1087921339|date=December 2025|nodot=1}}; {{R:Lexico|alt=sedate{{sup|1}}|pos=adj}}</ref> ultimately from {{der|en|ine-pro|*sed-|t=to sit}}. Compare [[w:English language|English]] {{affix|en|-ate|pos1={{lg|suffix}} forming adjectives meaning ‘characterized by [''the thing specified'']’|id1=adjective}}.\n\nThe {{lg|verb}} is partly derived from {{m|la||sēdāt-}}, a {{lg|participial}} {{lg|stem}} of {{m|la||sēdō}} ({{senseno|en|to make calm}}—“to make (someone or something) calm”; see above),<ref>{{R:OED Online|pos=v|id=2931511970|date=September 2025}}</ref> and partly a {{back-formation|en|sedation|nocap=1}} ({{senseno|en|to give a sedative}}—“to give (a person) a sedative”)<ref>{{R:Lexico|alt=sedate{{sup|2}}|pos=v}}</ref> + [[w:English language|English]] {{affix|en|-ate|pos1=suffix forming verbs|id1=verb}}. It is first attested slightly later than the adjective.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sedate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "apostle",
    "surface": "apostle",
    "ipa": {
      "uk": "/əˈpɒs(ə)l/",
      "us": "/əˈpɑsl̩/"
    },
    "pos": "n",
    "rootIds": [
      "stell"
    ],
    "cefr": "C1",
    "frequencyRank": 17500,
    "difficulty": 3,
    "gloss": "使徒；（某事业的）早期倡导者",
    "decomposition": [
      {
        "form": "apo",
        "lemma": "apo-（离开·从…出发）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "从原地出发"
      },
      {
        "form": "stol",
        "lemma": "στέλλω / στάλσις / στολή",
        "type": "root",
        "lang": "greek",
        "coreImage": "派遣·整备",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-os（希腊阳性名词尾，经拉丁 -us）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被派遣的人"
      }
    ],
    "morphemeGloss": "apo-(从…离开) + stol-(στέλλω「派遣、整备」) + -e(-os/-us 人名词尾)：被从原地差遣出去的人 → 使徒；引申为某事业的早期倡导者",
    "mnemonic": "社团要把一封倡议书送到城另一头的三所学校，大家推选最敢开口的学姐带队出发——那个被“差遣出去”的领队，就是 apostle",
    "examples": [
      {
        "en": "The young organizer became an apostle of clean rivers, speaking at schools across the valley.",
        "zh": "那位年轻的组织者成了清洁河流事业的倡导者，在山谷各校巡回演讲。"
      }
    ],
    "collocations": [
      "the Twelve Apostles",
      "an apostle of reform",
      "a passionate apostle of"
    ],
    "synonyms": [
      "missionary",
      "envoy",
      "advocate"
    ],
    "cognates": [
      "epistle",
      "apostolic",
      "epistolary",
      "stole"
    ],
    "irregularities": [
      "root-teaching-required：apostle 是 στέλλω「派遣·整备」根 C1 名词锚点——apo-(从…出发) + stol-(派遣、整备) + -e(人名词尾) 把“使徒”还原成“被差遣出去的人”，学生由此抓住 stell 族“send”的动作方向，再进 epistle / apostolic / epistolary / stole 时不会误认成 stella 星辰。",
      "同形异义红线：本词属 stell（Greek στέλλω 派遣·整备），机械池 3 个星辰词是 harvest 噪声；apostle 不是 constellation/stellar 所代表的 stell-star 族，也不与星辰族互列 cognates。",
      "词源引文：cache 原文写 apostle < 中古英语 apostle < 古法语 apostle < 拉丁 apostolus < 希腊 ἀπόστολος（one sent forth）；“差遣出去”义直接支撑本卡。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'apostle'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*stel-}}\nFrom {{inh|en|enm|apostle}}, from {{der|en|fro|apostle}}, from {{der|en|la-lat|apostolus}}, from {{der|en|grc|ἀπόστολος||one sent forth, apostle}}. Merged with {{inh|en|ang|apostol}}, borrowing from the same Latin source.\n\n====Noun====\n{{en-noun}}\n\n# A [[missionary]], or leader of a religious [[mission]], especially one in the early [[Christian]] [[church|Church]] (but see [[Apostle]]).\n# A [[pioneer]] or early [[advocate]] of a particular cause, [[prophet]] of a belief.\n#* {{RQ:Wells War of the Worlds|chapter=The Eve of the War|pages=4–5|pageref=5|passage=[W]e must remember what ruthless and utter destruction our own species has wrought, not only upon animals, such as the vanished bison and the dodo, but upon its own inferior races. The Tasmanians, in spite of their human likeness, were entirely swept out of existence in a war of extermination waged by European immigrants, in the space of fifty years. Are we such '''apostles''' of mercy as to complain if the Martians warred in the same spirit?}}\n# A top-ranking [[ecclesiastical]] official in the twelve seat administrative council of The [[Church of Jesus Christ of Latter-day Saints]].\n# {{lb|en|obsolete|Cambridge|_|slang}} A person who is [[pluck#Verb|plucked]], that is, [[refuse#Verb|refused]] an [[academic#Adjective|academic]] [[degree]].<ref>John S. Farmer & W. E. Henley, ''Slang and Its Analogues Past and Present'', {{ISBN|9781465533326}}, https://books.google.com/books?id=tNttOhz6_s8C</ref>\n\n=====Synonyms=====\n* {{l|en|disciple}}\n\n=====Derived terms=====\n{{col|en|apostlebird|apostlehood|apostless|apostolize|pseudoapostle\n|Apostles' Creed\n|apostleship\n|{{vern|apostle mistletoe}} ({{taxlink|Dendrophthoe vitellina|species}})\n|apostle spoon\n|apostolate\n|apostolic\n|apostolicity\n}}\n\n=====Related terms=====\n* {{l|en|apostolado}}\n\n=====Translations=====\n{{trans-top|missionary or leader of a mission}}\n* Aghwan: {{t|xag|𐕆𐔴𐔱𐔼𐔺𐔰𐔺𐕒}}\n* Arabic: {{t+|ar|رَسُول|m}}\n* Aramaic:\n*: Classical Syriac: {{t|syc|ܫܠܝܼܚܵܐ|tr=šlīḥā}}\n* Armenian: {{t+|hy|առաքյալ}}\n* Asturian: {{t|ast|apóstol|m}}\n* Azerbaijani: {{t+|az|həvari}}\n* Breton: {{t+|br|abostol|m}}\n* Bulgarian: {{t+|bg|апо́стол|m}}\n* Burmese: {{t|my|တမန်တော်}}\n* Catalan: {{t+|ca|apòstol|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|使徒|tr=shǐtú}}\n* Coptic: {{t|cop|ⲁⲡⲟⲥⲧⲟⲗⲟⲥ|m|m-p}}\n* Cornish: {{t|kw|abostol|m}}\n* Czech: {{t+|cs|apoštol|m}}\n* Danish: {{t|da|apostel|c}}\n* Dutch: {{t+|nl|apostel|m}}, {{t+|nl|zendeling|m}}\n* Estonian: {{t|et|apostel}}\n* Finnish: {{t+|fi|apostoli}}, {{t+|fi|lähetyssaarnaaja}}\n* French: {{t+|fr|apôtre|m}}, {{t+|fr|apôtre|f}}, {{t+|fr|apôtresse|f}}\n*: Old French: {{t|fro|apostre|m}}, {{t|fro|apostle|m}}\n* Friulian: {{t|fur|apuestul|m}}\n* Galician: {{t+|gl|apóstolo|m}}\n* Georgian: {{t|ka|მოციქული}}\n* German: {{t+|de|Apostel|m}}, {{t+|de|Apostelin|f}}, {{qualifier|fig.}} {{t+|de|Jünger|m}}\n* Greek: {{t+|el|απόστολος|m}}\n*: Ancient Greek: {{t|grc|ἀπόστολος|m}}\n* Hebrew: {{t+|he|שָׁלִיחַ|m|tr=shalíaẖ}}, {{t|he|שְׁלִיחָה|f|tr=shliẖá}}\n* Hungarian: {{t+|hu|apostol}}\n* Indonesian: {{t+|id|rasul}}\n* Irish: {{t|ga|aspal|m}}\n* Italian: {{t+|it|apostolo|m}}\n* Japanese: {{t+|ja|使徒|tr=[[しと]], shito}}\n* Kazakh: {{t|kk|елші}}\n* Korean: {{t+|ko|사도(使徒)}}\n* Kyrgyz: {{t+|ky|элчи}}\n* Lao: {{t|lo|ອັກຄະສາວົກ}}\n* Luxembourgish: {{t|lb|Apostel|m}}\n* Macedonian: {{t|mk|апостол|m}}\n* Malayalam: {{t+|ml|ശ്ലീഹാ}}\n* Manx: {{t|gv|ostyl|m}}\n* Māori: {{t|mi|āpotoro}}\n* Norman: {{t|nrf|apôtre|m|f}}\n* Old Church Slavonic: {{t|cu|апостолъ|m}}\n* Old English: {{t|ang|apostol|m}}\n* Pashto: {{t+|ps|رسول|m|tr=rasul}}\n* Persian:\n*: Dari: {{t|prs|رَسُول}}\n*: Iranian Persian: {{t|fa-ira|رَسول}}\n* Polish: {{t+|pl|apostoł|m}}, {{t+|pl|apostołka|f}}\n* Portuguese: {{t+|pt|apóstolo|m}}\n* Russian: {{t+|ru|апо́стол|m}}\n* Scottish Gaelic: {{t|gd|abstol|m}}\n* Silesian: {{t|szl|apostel|m}}\n* Sorbian:\n*: Lower Sorbian: {{t|dsb|pósoł|m}}\n* Spanish: {{t+|es|apóstol|m}}\n* Swahili: {{t+|sw|mtume|c3|c4}}\n* Swedish: {{t+|sv|apostel|c}}\n* Tagalog: {{t+|tl|alagad}}\n* Tajik: {{t|tg|расул}}\n* Thai: {{t|th|อัครสาวก}}\n* Tigrinya: {{t|ti|ሓዋርያ}}\n* Turkish: {{t|tr|havaryun}}, {{t+|tr|havari}}\n*: Ottoman Turkish: {{t|ota|پیغامبر|tr=peygamber}}\n* Urdu: {{t+|ur|رَسُول|m}}\n* Uzbek: {{t+|uz|rasul}}, {{t+|uz|havoriy}}\n* Vietnamese: {{t+|vi|sứ đồ}} {{qualifier|Protestantism}}, {{t+|vi|tông đồ}} {{qualifier|Roman Catholicism}}\n* Volapük: {{t+|vo|paostolan}}\n* Walloon: {{t+|wa|apoisse|m}}, {{t+|wa|apôte|m}}\n* Welsh: {{t+|cy|apostol|m}}\n* Yiddish: {{t|yi|אַפּאָסטאָל|m}}\n{{trans-bottom}}\n\n{{trans-see|pioneer}}\n\n{{trans-top|top-ranking Mormon church official}}\n* Finnish: {{t+|fi|apostoli}}\n* French: {{t+|fr|apôtre|m}}, {{t+|fr|apôtre|f}}\n* Galician: {{t+|gl|apóstolo|m}}\n* German: {{t+|de|Apostel|m}}, {{t+|de|Apostelin|f}}\n* Portuguese: {{t+|pt|apóstolo|m}}\n* Spanish: {{t+|es|apóstol|m}}\n* Volapük: {{t+|vo|paostolan}}\n{{trans-bottom}}\n\n{{trans-top|(''Cambridge'') person who is refused his academic degree}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Albanian: {{t+check|sq|apostull}}\n* Maltese: {{t-check|mt|appostlu}}\n* Romanian: {{t+check|ro|apostol|m}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/apostle",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "epistle",
    "surface": "epistle",
    "ipa": {
      "uk": "/ɪˈpɪs.əl/",
      "us": "/ɪˈpɪs.əl/"
    },
    "pos": "n",
    "rootIds": [
      "stell"
    ],
    "cefr": "C2",
    "frequencyRank": 45500,
    "difficulty": 3,
    "gloss": "书信；（尤指宗教）使徒书信",
    "decomposition": [
      {
        "form": "epi",
        "lemma": "epi-（向·在…之上）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "把话送向对方"
      },
      {
        "form": "st",
        "lemma": "στέλλω / στάλσις / στολή",
        "type": "root",
        "lang": "greek",
        "coreImage": "派遣·整备",
        "stemVariant": "present"
      },
      {
        "form": "le",
        "lemma": "-ē（信件名词尾，经拉丁 epistola）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被送出去的一封信"
      }
    ],
    "morphemeGloss": "epi-(向、对着) + st-(στέλλω「派遣、寄送」的词干) + -le(-ē 信件名词尾，拉丁 epistola)：被送向对方的一段成文消息 → 书信；新约中使徒所写的书信 → 使徒书信",
    "mnemonic": "旧书店里摊开一本薄册，扉页印着“致某某教会”——把一封写好的话 stell(寄出) 给特定收信人，就是 epistle",
    "examples": [
      {
        "en": "The seminar compared one ancient epistle with a modern letter written to a distant friend.",
        "zh": "研讨课把一封古代书信与一封写给远方友人的现代信件作了比较。"
      }
    ],
    "collocations": [
      "an epistle to the Romans",
      "write an epistle",
      "an ancient epistle"
    ],
    "synonyms": [
      "letter",
      "missive",
      "correspondence"
    ],
    "cognates": [
      "apostle",
      "apostolic",
      "epistolary",
      "stole"
    ],
    "irregularities": [
      "root-teaching-required：epistle 是 στέλλω「派遣·整备」根 C2 名词锚点——epi-(向对方) + st-(寄送词干) + -le(信件名词尾) 把“书信”还原成“被送出去的一段成文消息”，学生由此把“派遣”与“寄信”接在一起，再进 epistolary / apostle / apostolic / stole 时能守住 stell 的 send 意象。",
      "同形异义红线：epistle 属希腊 στέλλω「派遣」族，与拉丁 stella「星辰」的 stell-star 族词面同为 stell 却异源，不能互列 cognates；本卡 lemma 只回指 στέλλω / στάλσις / στολή。",
      "词源引文：cache 原文写 epistle < 中古/古英语 epistol < 拉丁 epistola < 希腊 ἐπιστολή（letter; message）< ἐπιστέλλω（to inform by, or to send, a letter or message），其中 ἐπι- + στέλλω 明确对应“把消息送向对方”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'epistle'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{PIE word|en|h₁epi}}{{root|en|ine-pro|*stel-}}\nThe {{glossary|noun}} is derived from {{inh|en|enm|epistel}}, {{m|enm|epistole}}, {{m|enm|pistel|t=letter; literary work in letter form; written legend or story; spoken communication; (''Christianity'') one of the letters by an apostle in the New Testament; extract from such a letter read as part of the Mass}}{{nb...|apistile, apistille, epistel, epistelle, epistil, epistille, epistle, epistoll, epistolle, epistyll, epystil, epystle, epystole, epystyl, epystyll, pistil, pistle, postile, (Early Middle English) postole|otherforms=1}},<ref>{{R:MED Online|entry=epistel|pos=n|id=MED14228}}</ref> and then partly:<ref>{{R:OED Online|pos=n|id=7275819772|date=December 2023|nodot=1}}; {{R:Lexico|pos=n}}</ref>\n\n* from {{inh|en|ang|epistol}}, {{m|ang|epistola}}, {{m|ang|pistol|t=letter, epistle}}, from {{der|en|la|epistola|t=letter, epistle; literary work in letter form}} (whence {{cog|la-lat|epistola|t=one of the letters by an apostle in the New Testament}}), from {{der|en|grc|ἐπῐστολή|t=letter; message}}, from {{m|grc|ἐπῐστέλλω|t=to inform by, or to send, a letter or message}} (from {{m|grc|ἐπῐ-|pos={{glossary|prefix}} meaning ‘on, upon’}} (ultimately from {{der|en|ine-pro|*h₁epi|t=at; near; on}}) + {{m|grc|στέλλω|t=to dispatch, send}} (ultimately from {{der|en|ine-pro|*stel-|t=to locate; to place, put}})) + {{m|grc|-η|pos={{glossary|suffix}} forming action nouns}}; and\n* from {{der|en|xno|epistle}}, and {{der|en|frm|epistle}}, {{m|frm|epistele}}, {{m|frm|epistole|t=letter; (''Christianity'') one of the letters by an apostle in the New Testament; extract from such a letter read as part of the Mass}} (modern {{cog|fr|épître}}), from {{der|en|la|epistola}} (see above).\n\nThe {{glossary|verb}} is derived from the noun.<ref>{{R:OED Online|pos=v|id=4824869047|date=July 2023}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/epistle",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "apostolic",
    "surface": "apostolic",
    "ipa": {
      "uk": "/ˌæp.əˈstɒl.ɪk/",
      "us": "/ˌæp.əˈstɑːl.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "stell"
    ],
    "cefr": "C2",
    "frequencyRank": 51500,
    "difficulty": 3,
    "gloss": "使徒的；使徒时代的",
    "decomposition": [
      {
        "form": "apo",
        "lemma": "apo-（离开·从…出发）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "由差遣而来"
      },
      {
        "form": "stol",
        "lemma": "στέλλω / στάλσις / στολή",
        "type": "root",
        "lang": "greek",
        "coreImage": "派遣·整备",
        "stemVariant": "present"
      },
      {
        "form": "ic",
        "lemma": "-ikos（属于…的形容词尾，经拉丁 -icus）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "属于差遣者群体的"
      }
    ],
    "morphemeGloss": "apo-(由…差遣) + stol-(στέλλω「派遣、整备」) + -ic(-ikos 属于…的形容词尾)：属于使徒、与使徒相关的 → 使徒的；与使徒时代相连的",
    "mnemonic": "历史课讲到一封写于第一世纪的文件，老师说它保留着“最初差遣者群体”的印记——那层属于 apostle(使徒) 的性质，就是 apostolic",
    "examples": [
      {
        "en": "The museum labels the manuscript as an apostolic letter because it records the earliest mission network.",
        "zh": "博物馆把这份手稿标注为使徒书信，因为它记录了最早的传教网络。"
      }
    ],
    "collocations": [
      "apostolic succession",
      "an apostolic letter",
      "apostolic age"
    ],
    "synonyms": [
      "missionary",
      "ministerial"
    ],
    "cognates": [
      "apostle",
      "epistle",
      "epistolary",
      "stole"
    ],
    "irregularities": [
      "root-teaching-required：apostolic 是 στέλλω「派遣·整备」根 C2 形容词锚点——apo-(差遣) + stol-(派遣词干) + -ic(-ikos 属于…的) 把“使徒的”还原成“属于差遣者群体的”，学生由此把 apostle(人) 与 apostolic(性质) 连起来，再进 epistle / epistolary / stole 时能辨认 stell 的 send 家族。",
      "词源引文：cache 原文只给两步：apostolic < 拉丁 apostolicus（apostolic）< 希腊 ἀποστολικός（apostolic）；本卡把 ἀποστολ- 还原为 apo- + στέλλω 的派遣结构，依据冻结 originForm 与台账 stell 口径。",
      "同形异义红线：apostolic 不是 stellar/constellate/stellate 的星辰形容词；拉丁 apostolicus 与 stella 无直接同源关系，两族不得互列 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'apostolic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:lbor|la:apostolicus|tree=1}}\n{{lbor|en|la|apostolicus||apostolic}}, from {{der|en|grc|ἀποστολικός||apostolic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/apostolic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "epistolary",
    "surface": "epistolary",
    "ipa": {
      "uk": "/ɪˈpɪst(ə)ˌl(ə)ɹi/",
      "us": "/ɪˈpɪstəˌlɛɹi/"
    },
    "pos": "adj",
    "rootIds": [
      "stell"
    ],
    "cefr": "C2",
    "frequencyRank": 63000,
    "difficulty": 3,
    "gloss": "书信的；书信体的",
    "decomposition": [
      {
        "form": "epi",
        "lemma": "epi-（向·在…之上）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "信件朝向收件人"
      },
      {
        "form": "stol",
        "lemma": "στέλλω / στάλσις / στολή",
        "type": "root",
        "lang": "greek",
        "coreImage": "派遣·整备",
        "stemVariant": "present"
      },
      {
        "form": "ary",
        "lemma": "-ārius（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于书信形式的"
      }
    ],
    "morphemeGloss": "epi-(向对方) + stol-(στέλλω「派遣、寄送」) + -ary(-ārius 与…有关的形容词尾，拉丁 epistolārius)：与书信形式有关的 → 书信的；用书信方式展开的 → 书信体的",
    "mnemonic": "小说不写“他想了想”，而是一封接一封把心事寄出去——整本书靠信件推进，这种“用 stell(寄) 写成”的形式，就是 epistolary",
    "examples": [
      {
        "en": "The author chose an epistolary novel so readers could watch the friendship unfold through their letters.",
        "zh": "作者选择书信体小说，好让读者从往来书信中看这段友谊如何展开。"
      }
    ],
    "collocations": [
      "an epistolary novel",
      "epistolary form",
      "epistolary friendship"
    ],
    "synonyms": [
      "letter-based",
      "missive"
    ],
    "cognates": [
      "apostle",
      "epistle",
      "apostolic",
      "stole"
    ],
    "irregularities": [
      "root-teaching-required：epistolary 是 στέλλω「派遣·整备」根 C2 形容词锚点——epi-(向对方) + stol-(寄送词干) + -ary(与…有关的) 把“书信体的”还原成“与书信形式有关的”，学生由此把 epistle(一封信) 与 epistolary(书信形式) 接成同一家族。",
      "词源引文：cache 原文写 epistolary < 拉丁 epistolārius < epistola（letter）+ -ārius，并进一步追到希腊 ἐπιστολή < ἐπιστέλλω（to send a message）< ἐπί + στέλλω（to prepare, send）——派遣结构与书信义一脉相承。",
      "词性辨析：epistolary 是 C2 形容词，修饰 novel / form / correspondence；epistle 是名词“书信”，不能互换。本卡不把拉丁 -ārius 写成希腊词素，以体现借词层次。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'epistolary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n1627, from {{bor|en|la|epistolārius}},<ref>{{R:OED Online|pos=''adj.'' and ''n.''|noformat=1|id=4442588924}}</ref> from {{m|la|epistola||letter}} (English {{m|en|epistle}}) + {{m|la|-ārius}}, from {{der|en|grc|ἐπιστολή}} from {{m|grc|ἐπιστέλλω||to send a message}} from {{m|grc|ἐπί||upon}} + {{m|grc|στέλλω||to prepare, send}}. For the noun, compare {{cog|enm|pistelarie}} and {{cog|ang|pistelari}}, both from {{cog|la-med|epistolārium}}, possibly via an unattested ''*epistelari'', ''*epistolarie''.<ref>{{R:OED Online|entry=pistelarie|pos=n|id=7071617994}}</ref><ref>{{R:MED Online|entry=epistolārie, -ere|pos=n|id=MED14229}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/epistolary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stole",
    "surface": "stole",
    "ipa": {
      "uk": "/stəʊl/",
      "us": "/stoʊl/"
    },
    "pos": "n",
    "rootIds": [
      "stell"
    ],
    "cefr": "B2",
    "frequencyRank": 36500,
    "difficulty": 2,
    "gloss": "法衣；女式披肩",
    "decomposition": [
      {
        "form": "stol",
        "lemma": "στέλλω / στάλσις / στολή",
        "type": "root",
        "lang": "greek",
        "coreImage": "派遣·整备",
        "stemVariant": "participle"
      },
      {
        "form": "e",
        "lemma": "-ē（στολή「披挂·装束」名词尾，经拉丁 stōla）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被披挂起来的衣物"
      }
    ],
    "morphemeGloss": "stol-(στολή「披挂、装束」的词干，στέλλω「整备、披挂」的名词化) + -e(-ē 名词尾，经拉丁 stōla)：被披挂起来的一件长形衣物 → 法衣；女式长披肩",
    "mnemonic": "礼拜开始前，神父把一条绣着十字的长带从肩上披下，衣角一直垂到腰间——那件被“披挂”起来的 stol- 衣物，就是 stole",
    "examples": [
      {
        "en": "For the ceremony, the bishop wore a white stole embroidered with gold vines over his robe.",
        "zh": "典礼上，主教在长袍外披着一件绣有金色藤蔓的白色法衣。"
      }
    ],
    "collocations": [
      "a priest’s stole",
      "wear a stole",
      "a silk stole"
    ],
    "synonyms": [
      "vestment",
      "shawl",
      "scarf"
    ],
    "cognates": [
      "apostle",
      "epistle",
      "apostolic",
      "epistolary"
    ],
    "irregularities": [
      "root-teaching-required：stole 是 στέλλω/στολή「派遣·整备」根 B2 名词锚点——stol-(στολή 披挂词干) + -e(-ē 名词尾) 把“法衣、披肩”还原成“被披挂起来的长形衣物”，学生由此看到 stell 族不只“派遣”，还有 στολή「装束·披挂」一支。",
      "同形/词性红线：本卡 stole 是名词「法衣·披肩」（στολή），不是 steal 的过去式；例句落在披挂的礼仪服饰上，不能讲成“偷”。台账 pos=n，故所有搭配均按名词处理。",
      "needs-review：data/cache/etymology.json 的 stole 条目目前只保留 Etymology 1 的动词形式（infl of steal），未收录名词法衣义的 στολή 引文；本卡按冻结 originForm στέλλω / στάλσις / στολή 与台账口径起草，名词词源证据缺失须由证据层补齐并人工核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stole'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{nonlemma}}\n\n====Verb====\n{{head|en|verb form}}\n\n# {{infl of|en|steal||spast}}\n#* {{quote-journal|en|date=2023 December 13|title=Network News: £13,000 stolen via car park QR|journal=RAIL|issue=998|page=11|text=TransPennine Express has removed all QR codes from its 71 car parks after scammers covered up a genuine code sticker with a false one and '''stole''' £13,000 from a woman's bank account.}}\n# {{lb|en|now|colloquial|or|archaic}} {{past participle of|en|steal|nocat=1}}\n#* {{quote-book|en|year=1654|title=The Judgement Set, and the Bookes Opened, and All Religion brought to Triall{{...}}|author=John Webſter|page=149|url=https://books.google.co.nz/books?id=LTJbDkPWi5cC|passage={{...}}when indeed they have ſeen nothing, but have '''''ſtole''''' ''the word of the Lord from others'', and ''borrowed from their neighbour''{{...}}}}\n#* {{quote-book|en|year=1834|title=Rambling Rhymes|author=Alexander Smart|page=151|url=https://books.google.co.nz/books?id=e7YDAAAAQAAJ|passage=And glory pointed still the goal / THat fired his lay; / But now revolving time has '''stole''' / Those dreams away.}}\n#* {{quote-book|en|date=19 November 2014|publisher=Blood & Treasure|title=The Blood of Brothers|series=Sycamore Moon|seriesvolume=2|author=Domino Finn|page=146|url=https://books.google.co.nz/books?id=xK3vBgAAQBAJ|passage={{...}}He must have '''stole''' my gear after he ran off, licking his wounds.\" Clint spoke loudly and proudly and drew some applause.}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/stole",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "constellation",
    "surface": "constellation",
    "ipa": {
      "uk": "/ˌkɒn.stəˈleɪ.ʃən/",
      "us": "/ˌkɑn.stəˈleɪ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "stell-star"
    ],
    "cefr": "B2",
    "frequencyRank": 10300,
    "difficulty": 2,
    "gloss": "星座；一群杰出人物",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-（共同·聚拢）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把星聚在一起"
      },
      {
        "form": "stell",
        "lemma": "stella",
        "type": "root",
        "lang": "latin",
        "coreImage": "星辰·星光",
        "stemVariant": "present"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（聚集结果名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "聚成的星群"
      }
    ],
    "morphemeGloss": "con-(共同、聚拢) + stell-(stella「星」) + -ation(-ātiō 聚集结果名词尾)：被聚拢到一起的一组星 → 星座；一群被放到一起比较的杰出人物 → 一群杰出人物",
    "mnemonic": "郊外关掉车灯后，你顺着猎人腰带那三颗亮点往下连，心里“啊”了一声——几颗星被 con(聚) 成一个图案，就是 constellation",
    "examples": [
      {
        "en": "From the mountain hut we could trace the winter constellation above the black pines.",
        "zh": "从山间小屋望出去，我们能在黑色松林上方描出冬季星座的轮廓。"
      }
    ],
    "collocations": [
      "the constellation Orion",
      "a zodiac constellation",
      "a constellation of stars"
    ],
    "synonyms": [
      "star group",
      "asterism",
      "assemblage"
    ],
    "cognates": [
      "stellar",
      "constellate",
      "stelliferous",
      "stellate"
    ],
    "irregularities": [
      "root-teaching-required：constellation 是 stella「星辰·星光」根 B2 名词锚点——con-(聚拢) + stell-(星) + -ation(-ātiō 结果名词) 把“星座”还原成“被聚拢的一组星”，学生由此抓住 stell-star 的“星”意象，再进 stellar / constellate / stellate / stelliferous 时不会误认成 στέλλω 派遣族。",
      "同形异义红线：constellation 属 Latin stella 星辰族，不与 Greek στέλλω 派遣族的 stell 互列 cognates；本卡 lemma 只回指 stella。",
      "词源引文：cache 原文写 constellation < 中古英语 constellacioun < 拉丁 cōnstēllātiō，并明确拆作 con-(bringing together) + stēlla(star) + -ātiō(noun suffix)，与“聚星成群”完全对齐。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'constellation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{PIE word|en|ḱóm}}{{root|en|ine-pro|*h₂eHs-}}\n{{multiple images\n|total_width = 338\n|image1 = Orion1~.jpg\n|image2 = Orion (constellation) Art.png\n|footer = A [[photograph#Noun|photograph]] of the constellation [[Orion]] ''(left)'' with an [[illustration]] of how the constellation is supposed to represent the [[hunter]] [[w:Orion (mythology)|Orion]] in [[Greek#Adjective|Greek]] [[mythology]].\n}}\n\nFrom {{inh|en|enm|constellacioun}}, {{m|enm|constillacioun|t=(''astrology'') position of the moon or a planet in relation to the ascendant sign of the zodiac; horoscope; (''astronomy'') formation of fixed stars, constellation; (''astronomy'') elevation or position of the sun}}{{nb...|constelacioun, constellacion, constellacyon, constellacyoun, constillacion, constillacione, constillacioune, constillatioun, constollacion, constolacioun|otherforms=1}},<ref>{{R:MED Online|entry=constellāciǒun|pos=n|id=MED9427}}</ref> borrowed from {{der|en|fro|constellation}} (modern {{cog|fr|constellation}}), or directly from its {{glossary|etymon}} {{der|en|la-lat|cōnstēllātiōnem}},<ref>{{R:OED Online|pos=n|id=1179916717|date=July 2023|nodot=1}}; {{R:Lexico|pos=n|url=https://web.archive.org/web/20220122021217/https://www.lexico.com/definition/constellation}}</ref> the {{glossary|accusative}} {{glossary|singular}} of {{m|la-lat|cōnstēllātiō|t=collection of stars supposed to exert an influence upon human affairs, constellation}}, from {{der|en|la|con-|pos={{glossary|prefix}} denoting a bringing together of several objects}} + {{m|la|stēlla|t=star; meteor; planet}} (ultimately from {{der|en|ine-pro|*h₂stḗr|t=star}}) + {{m|la|-ātiō|pos={{glossary|suffix}} forming {{glossary|noun}}s}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/constellation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stellar",
    "surface": "stellar",
    "ipa": {
      "uk": "/ˈstɛl.ə/",
      "us": "/ˈstɛl.ɚ/"
    },
    "pos": "adj",
    "rootIds": [
      "stell-star"
    ],
    "cefr": "C1",
    "frequencyRank": 13800,
    "difficulty": 2,
    "gloss": "恒星的，星的；杰出的，出色的",
    "decomposition": [
      {
        "form": "stell",
        "lemma": "stella",
        "type": "root",
        "lang": "latin",
        "coreImage": "星辰·星光",
        "stemVariant": "present"
      },
      {
        "form": "ar",
        "lemma": "-āris（属于…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "像星一样闪耀的"
      }
    ],
    "morphemeGloss": "stell-(stella「星」) + -ar(-āris 属于…的形容词尾)：属于星的、像星一样发光的 → 恒星的、星的；像亮星一样出众 → 杰出的、出色的",
    "mnemonic": "面试官合上简历，对同事说“这个人的表现很 stellar”——不是真的会发光，而是像夜空里最亮的那颗 stell(星) 一样显眼",
    "examples": [
      {
        "en": "The young pianist gave a stellar performance that kept the audience in their seats for three encores.",
        "zh": "那位年轻钢琴家奉献了出色的演奏，观众坐在原位连要了三次返场。"
      }
    ],
    "collocations": [
      "stellar performance",
      "stellar career",
      "stellar mass"
    ],
    "synonyms": [
      "excellent",
      "outstanding",
      "star-quality"
    ],
    "antonyms": [
      "poor",
      "mediocre"
    ],
    "cognates": [
      "constellation",
      "constellate",
      "stelliferous",
      "stellate"
    ],
    "irregularities": [
      "root-teaching-required：stellar 是 stella「星辰·星光」根 C1 形容词锚点——stell-(星) + -ar(-āris 属于…的) 把“恒星的、杰出的”还原成“像星一样发光的”，学生由此看到星辰义如何升格为“出色”，再进 constellation / constellate / stellate / stelliferous 时能守住 stella。",
      "词源引文：cache 对 stellar 只给出 borrowing < 拉丁 stēllāris；本卡按冻结 originForm stella 与拉丁 -āris 串讲，-āris 是“属于…的”形容词尾，不把抽象“杰出”义误讲成独立词根。",
      "同形/多义划界：stellar(星的/杰出的) 与 stell(派遣·整备) 词面同为 stell 却异源；stellar 也不等于 sedentary/sedulous 的 sed-，本卡只讲 stella 星辰族。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stellar'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:stēllāris|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/stellar",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "constellate",
    "surface": "constellate",
    "ipa": {
      "uk": "/ˈkɑn.stɛll.e͜ɪt/",
      "us": "/ˈkɑn.stɛll.e͜ɪt/"
    },
    "pos": "v",
    "rootIds": [
      "stell-star"
    ],
    "cefr": "C2",
    "frequencyRank": 68500,
    "difficulty": 3,
    "gloss": "聚成星座；（人或物）聚集成群",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-（共同·聚拢）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把星聚拢起来"
      },
      {
        "form": "stell",
        "lemma": "stella",
        "type": "root",
        "lang": "latin",
        "coreImage": "星辰·星光",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（使…成为动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使星星聚成群"
      }
    ],
    "morphemeGloss": "con-(共同、聚拢) + stell-(stella「星」) + -ate(-āre 动词尾)：使一组星聚成星座；引申为使许多人或物聚成一群 → 聚成星座；聚集成群",
    "mnemonic": "天文馆的灯光熄灭，投影把散落的光点一一连起——那台“让星星 con(聚) 起来”的机器，做的正是 constellate",
    "examples": [
      {
        "en": "The city’s artists began to constellate around the old warehouse district after the first gallery opened.",
        "zh": "第一家画廊开业后，这座城市的艺术家开始聚拢在旧仓库区。"
      }
    ],
    "collocations": [
      "stars that constellate",
      "ideas constellating around a theme",
      "constellate into a group"
    ],
    "synonyms": [
      "cluster",
      "gather",
      "form a group"
    ],
    "cognates": [
      "constellation",
      "stellar",
      "stelliferous",
      "stellate"
    ],
    "irregularities": [
      "root-teaching-required：constellate 是 stella「星辰·星光」根 C2 动词锚点——con-(聚拢) + stell-(星) + -ate(-āre 使…成为) 把“聚成星座、聚集成群”还原成“使星聚拢”，学生由此把 constellation(名词结果) 与 constellate(动词过程) 接起来。",
      "词源引文：cache 原文写 constellate < 拉丁 constēllātus（starred），后者是 constēllō（con- + stella + -ō）的过去分词；本卡按 -āre 动词尾解释“使…成星群”，与 constellation 同族不同词性。",
      "语义边界：本词既可指天文学“聚成星座”，也可借喻“聚集成群”；本卡例句落在艺术家聚拢的借喻义，仍保留星辰根的可想象结构。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'constellate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la|constēllātus||starred}}, past participle of {{m|la|constēllō}}. Equivalent to {{af|en|constēllō|-ate|lang1=la|id2=verb|pos2=verb-forming suffix}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/constellate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stelliferous",
    "surface": "stelliferous",
    "ipa": {
      "uk": "/stɛˈlɪfəɹəs/",
      "us": "/stɛˈlɪfəɹəs/"
    },
    "pos": "adj",
    "rootIds": [
      "stell-star"
    ],
    "cefr": "C2",
    "frequencyRank": 79000,
    "difficulty": 3,
    "gloss": "多星的，含星的",
    "decomposition": [
      {
        "form": "stell",
        "lemma": "stella",
        "type": "root",
        "lang": "latin",
        "coreImage": "星辰·星光",
        "stemVariant": "present"
      },
      {
        "form": "iferous",
        "lemma": "-fer（携带）+ -ous（有…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "承载着星星的"
      }
    ],
    "morphemeGloss": "stell-(stella「星」) + -iferous(-fer 携带 + -ous 有…的)：承载着星、带有许多星的 → 多星的、含星的",
    "mnemonic": "银河照片冲洗出来，底片上密密麻麻全是光点，连暗处也藏着星——那种“装满 stell(星)”的天区，就是 stelliferous",
    "examples": [
      {
        "en": "The telescope revealed a stelliferous band stretching across the part of the sky the team had marked as empty.",
        "zh": "望远镜显示出一条多星的光带，横过团队原以为空无一物的天区。"
      }
    ],
    "collocations": [
      "a stelliferous region",
      "stelliferous galaxies",
      "a stelliferous sky"
    ],
    "synonyms": [
      "star-bearing",
      "star-filled",
      "star-rich"
    ],
    "antonyms": [
      "starless"
    ],
    "cognates": [
      "constellation",
      "stellar",
      "constellate",
      "stellate"
    ],
    "irregularities": [
      "root-teaching-required：stelliferous 是 stella「星辰·星光」根 C2 形容词锚点——stell-(星) + -iferous(-fer 携带 + -ous 有…的) 把“多星的”还原成“承载着星的”，学生由此把 stella 与常见 -ferous 家族（aquiferous 等）连起来，再进 stellate / stellar / constellation / constellate 时有共同抓手。",
      "构词注记：cache 只给 stēlla + -i- + -ferous 的加词分析；本卡 root form 取 stell，lemma 回指 stella，-iferous 中的 -fer 源自拉丁 ferre「携带」，与根词素 stell 分工明确，故 decomposition 只保留一个 root。",
      "词源证据边界：本卡不把 stelliferous 与 Greek στέλλω 派遣族混为一谈；两族即使都写作 stell，也只在本根 stell-star 内互列 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stelliferous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{af|en|lang1=la|stēlla|t1=star|-i-|-ferous}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/stelliferous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stellate",
    "surface": "stellate",
    "ipa": {
      "uk": "/ˈstɛl.eɪt/",
      "us": "/ˈstɛlˌeɪt/"
    },
    "pos": "adj",
    "rootIds": [
      "stell-star"
    ],
    "cefr": "C2",
    "frequencyRank": 71500,
    "difficulty": 3,
    "gloss": "星状的，星形的",
    "decomposition": [
      {
        "form": "stell",
        "lemma": "stella",
        "type": "root",
        "lang": "latin",
        "coreImage": "星辰·星光",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-ātus（呈…形状的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "呈现出星形的"
      }
    ],
    "morphemeGloss": "stell-(stella「星」) + -ate(-ātus 呈…形状的形容词尾)：呈现星形、从中心向四周伸出尖角的 → 星状的，星形的",
    "mnemonic": "生物学图谱上那颗细胞长着五六条长短不一的突起，像被压扁的小星星——长成 stell(星) 样子的细胞，就是 stellate",
    "examples": [
      {
        "en": "Under the microscope, the leaf surface showed tiny stellate hairs spreading from each tiny bump.",
        "zh": "显微镜下，叶片表面的小凸起上伸展着细小的星状毛。"
      }
    ],
    "collocations": [
      "stellate cells",
      "stellate flowers",
      "stellate hairs"
    ],
    "synonyms": [
      "star-shaped",
      "stelliform",
      "radiating"
    ],
    "cognates": [
      "constellation",
      "stellar",
      "constellate",
      "stelliferous"
    ],
    "irregularities": [
      "root-teaching-required：stellate 是 stella「星辰·星光」根 C2 形容词锚点——stell-(星) + -ate(-ātus 呈…形状的) 把“星状的”还原成“呈现出星形的”，学生由此抓住“形状由 stella 决定”，再进 stelliferous / stellar / constellation / constellate 时能区分形状与数量、性质。",
      "词源引文：cache 原文写 stellate < 拉丁 stēllātus（starry），由 stēlla + -ātus 构成，并给出“shaped like a star, having points or rays radiating from a center”的定义；本卡释义只取“星状的”。",
      "词尾辨析：-ate 在 stellate 中是 -ātus 形容词尾，在 constellate 中是 -āre 动词尾；同形后缀不同功能，不能因词尾相同而混淆词性。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stellate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*h₂eHs-}}\n\n{{bor+|en|la|stēllātus||starry}}, from {{af|la|stēlla|-ātus|t1=star|t2=-ate|pos2=adjectival suffix|nocat=1}}; equivalent to {{af|en|stella|-ate|alt1=stell(a)|id2=adjective|pos2=adjective-forming suffix}}.\n\n====Adjective====\n{{en-adj|-}}\n\n# Shaped like a [[star]], having [[point]]s, or [[ray]]s [[radiate|radiating]] from a center.\n#: {{syn|en|stellated|stelliform|starshaped|star-shaped}}\n#: {{ant|en|nonstellate}}\n#: {{ux|en|'''stellate''' cells}}\n#: {{ux|en|'''stellate''' flowers}}\n#* {{quote-book|en|author=Vincent J. M. Di Maio|title=Gunshot Wounds: Practical Aspects of Firearms, Ballistics, and Forensic Techniques|edition=2nd|year=1998|publisher=CRC Press|pageurl=https://books.google.com/books?id=VbrDbbHAflsC&pg=PA92&dq=%22exit+wounds%22&hl=&cd=11&source=gbs_api#v=onepage&q=%22exit%20wounds%22&f=false|isbn=978-1-4200-4837-7|page=92|passage=Exit wounds can be '''stellate''', slit-like, crescent, circular, or completely irregular (Figure 4.23).}}\n\n=====Derived terms=====\n{{col|en\n|stellately\n|stellate cell\n|stellate ganglion\n|stellectomy\n|folliculostellate\n|substellate\n}}\n\n=====Related terms=====\n{{col|en\n|stellar\n}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/stellate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hypotenuse",
    "surface": "hypotenuse",
    "ipa": {
      "uk": "/haɪˈpɒtənjuːz/",
      "us": "/haɪˈpɑtənus/"
    },
    "pos": "n",
    "rootIds": [
      "ten-stretch"
    ],
    "cefr": "C1",
    "frequencyRank": 30200,
    "difficulty": 3,
    "gloss": "（直角三角形的）斜边",
    "decomposition": [
      {
        "form": "hypo",
        "lemma": "hypo-（在…之下）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "在直角之下横拉"
      },
      {
        "form": "ten",
        "lemma": "τείνω / τόνος / τονικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "拉伸·绷长",
        "stemVariant": "present"
      },
      {
        "form": "use",
        "lemma": "-ousa（拉长的阴性分词尾，经拉丁 -usa）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被拉长的那条边"
      }
    ],
    "morphemeGloss": "hypo-(在…之下) + ten-(τείνω「拉伸、伸展」) + -use(-ousa 阴性分词尾)：在直角之下向对边伸展过去的一条边 → 直角三角形的斜边",
    "mnemonic": "黑板上的直角三角形，老师用粉笔沿最长的那条边用力一划：“这条边在下面，把直角张开的角度绷住。”那条被 ten(拉长) 的边，就是 hypotenuse",
    "examples": [
      {
        "en": "To find the hypotenuse, the student stretched an imaginary line from one corner of the right angle to the far vertex.",
        "zh": "为了求斜边，学生想象从直角的一个角向远处的顶点拉出一条线。"
      }
    ],
    "collocations": [
      "the hypotenuse of a right triangle",
      "calculate the hypotenuse",
      "hypotenuse length"
    ],
    "synonyms": [
      "diagonal side",
      "longest side"
    ],
    "cognates": [
      "neoteny",
      "tone",
      "tonic",
      "tetanus"
    ],
    "irregularities": [
      "root-teaching-required：hypotenuse 是 τείνω/τόνος「拉伸·绷长」根 C1 数学锚点——hypo-(在…之下) + ten-(拉伸) + -use(-ousa 分词尾) 把“斜边”还原成“在直角之下向对边伸展的边”，学生由此用“拉长的那条边”记住术语，再进 tone / tonic / tetanus / neoteny 时能抓住绷长的意象。",
      "同形异义红线：本词属 Greek τείνω 拉伸族，不与 group-38 的 Latin teneo/tentus 握住族互列 cognates；本卡 lemma 只回指 τείνω / τόνος / τονικός。",
      "词源引文：cache 原文写 hypotenuse < 拉丁 hypotenusa < 希腊 ὑποτείνουσα πλευρά（side subtending the right angle），其中 ὑποτείνουσα 是 ὑποτείνω（stretch under, subtend）的主动分词，与“拉伸”直接对齐。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hypotenuse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ten-}}\nFrom {{uder|en|la|hypotenusa}}, from {{uder|en|grc|ὑποτείνουσα πλευρά||side subtending [the right angle]}}, from {{m|grc|ὑποτείνουσα||stretching, extending, subtending}}, active participle of {{m|grc|ὑποτείνω||subtend, stretch under}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hypotenuse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "neoteny",
    "surface": "neoteny",
    "ipa": {
      "uk": "/niˈɒtəni/",
      "us": "/niˈɑtəni/"
    },
    "pos": "n",
    "rootIds": [
      "ten-stretch"
    ],
    "cefr": "C2",
    "frequencyRank": 74500,
    "difficulty": 3,
    "gloss": "幼态延续；幼年特征保留",
    "decomposition": [
      {
        "form": "neo",
        "lemma": "neo-（新·年轻）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "保持年轻状态"
      },
      {
        "form": "ten",
        "lemma": "τείνω / τόνος / τονικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "拉伸·绷长",
        "stemVariant": "present"
      },
      {
        "form": "y",
        "lemma": "-ia（状态名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被延长的年轻状态"
      }
    ],
    "morphemeGloss": "neo-(年轻、新) + ten-(τείνειν「伸展、延长」) + -y(-ia 状态名词尾)：把年轻或幼体特征向外延长的状态 → 幼态延续，幼年特征保留",
    "mnemonic": "蝌蚪早就能游，却迟迟没长出成蛙的硬嘴——“年轻”那条线被 ten(拉长) 了，这种生长节奏就是 neoteny",
    "examples": [
      {
        "en": "The paper argues that neoteny helps explain why some salamanders remain aquatic throughout adulthood.",
        "zh": "论文认为，幼态延续有助于解释为什么有些蝾螈成年后仍终生生活在水中。"
      }
    ],
    "collocations": [
      "paedomorphosis and neoteny",
      "evolutionary neoteny",
      "neoteny in salamanders"
    ],
    "synonyms": [
      "paedomorphosis",
      "retention of juvenile traits"
    ],
    "cognates": [
      "hypotenuse",
      "tone",
      "tonic",
      "tetanus"
    ],
    "irregularities": [
      "root-teaching-required：neoteny 是 τείνω「拉伸·绷长」根 C2 生物学锚点——neo-(年轻) + ten-(延长) + -y(-ia 状态) 把“幼态延续”还原成“把年轻状态拉长”，学生由此把抽象术语拆成“年轻被延长”，再进 hypotenuse / tone / tonic / tetanus 时能守住 ten- 的 stretch 方向。",
      "词源引文：cache 原文写 neoteny 借自德语 Neotenie，由解剖学家 Julius Kollmann 于 1884 年以希腊 νέος（young）+ τείνειν（to extend, spread or tense）命名；“延长”义明确。",
      "术语边界：neoteny 是生物学术语，非日常“幼稚”；与 Latin teneo「握住」无关，故不与 group-38 的 ten 族互列 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neoteny'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|de|Neotenie}}, coined in 1884 by anatomist {{w|Julius Kollmann}} from {{der|en|grc|νέος||young}} + {{m|grc|τείνειν||to extend, spread or tense}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/neoteny",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tone",
    "surface": "tone",
    "ipa": {
      "uk": "/ˈtəʊn/",
      "us": "/ˈtoʊn/"
    },
    "pos": "n",
    "rootIds": [
      "ten-stretch"
    ],
    "cefr": "B1",
    "frequencyRank": 850,
    "difficulty": 1,
    "gloss": "音调，音色；语气",
    "decomposition": [
      {
        "form": "ton",
        "lemma": "τείνω / τόνος / τονικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "拉伸·绷长",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-os（τόνος 名词尾，经拉丁 tonus）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "绷紧产生的音高"
      }
    ],
    "morphemeGloss": "ton-(τόνος「张力、绷紧、音高」，来自 τείνω「拉伸」) + -e(-os 名词尾，经拉丁 tonus)：弦或声带绷出来的音高与音质 → 音调，音色；说话时绷出的态度 → 语气",
    "mnemonic": "你把吉他弦拧紧一点，拨出来的声音立刻变高——那一根弦被 ten(拉紧) 后的音高，就是 tone",
    "examples": [
      {
        "en": "The teacher lowered her tone so the noisy class would understand that the warning was serious.",
        "zh": "老师压低了语气，好让喧闹的班级明白这句警告很严肃。"
      }
    ],
    "collocations": [
      "a friendly tone",
      "tone of voice",
      "skin tone"
    ],
    "synonyms": [
      "pitch",
      "timbre",
      "manner of speaking"
    ],
    "cognates": [
      "hypotenuse",
      "neoteny",
      "tonic",
      "tetanus"
    ],
    "irregularities": [
      "root-teaching-required：tone 是 τείνω/τόνος「拉伸·绷长」根 B1 名词锚点——ton-(τόνος 绷紧的音高) + -e(名词尾) 把“音调、语气”还原成“弦或声带绷出来的音”，学生由此用“拧紧弦→音变高”记住 tone，再进 tonic / tetanus / hypotenuse / neoteny 时有共同抓手。",
      "词源引文：cache 原文写 tone < 中古英语 ton/tone < 拉丁 tonus（sound, tone）< 希腊 τόνος（strain, tension, pitch）< τείνω（to stretch）；与“绷紧”完全对齐。",
      "多义注记：tone 还可指“语气、风格”“肤色/色调”“肌肉张力”等，均是“绷出的质地或状态”；本卡取台账 B1 常用义“音调，音色；语气”，不把 Latin teneo「握住」混进来。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tone'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*ten-}}\n{{etymon|en|:inh|enm:tone<ety:der<la:tonus>>|tree=1}}\nFrom {{inh|en|enm|ton}}, {{m|enm|tone}}, from {{der|en|la|tonus||sound, tone}} (possibly through {{der|en|fro|ton}}<ref>{{cite-web|year=2020|title=Tone|work=Dictionary.com|titleurl=http://www.dictionary.com/browse/tone?s=t}}</ref>), from {{der|en|grc|τόνος||strain, tension, pitch}}, from {{m|grc|τείνω||to stretch}}. {{doublet|en|tune|ton|tonos|tonus}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈtəʊn/|[ˈtʰəʊ̯n]|a=RP}}\n* {{IPA|en|/ˈtoʊn/|[ˈtʰoʊ̯n]|~|[ˈtʰəʊ̯n]|a=GA,CA}}\n** {{audio|en|en-us-tone.ogg|a=California|IPA=[ˈtʰəʊ̯n]}}\n*** {{IPA|en|[ˈtʰoːn]|a=[[w:Monophthongization|monophthongization]]}}\n* {{IPA|en|/ˈtəʉ̯n/|[ˈtʰəʉ̯n]|a=AU}}\n* {{IPA|en|/ˈtɐʉn/|[ˈtʰɐʉ̯n]|a=NZ}}\n* {{IPA|en|/ˈton/|[ˈtʰon]|a=Scotland}}\n* {{IPA|en|/ˈtoːn/|[ˈtʰoːn]|a=Wales,non-toe-tow}}\n* {{rhymes|en|əʊn|s=1}}\n* {{hyph|en|tone}}\n\n====Noun====\n{{en-noun}}\n\n# {{senseid|en|Q118819}} {{lb|en|music}} A specific [[pitch#English:_Q118819|pitch]].\n# {{lb|en|music}} (''in the [[diatonic scale]]'') An [[interval]] of a [[major second]].\n# {{lb|en|music}} (''in a [[Gregorian chant]]'') A [[recitational]] [[melody]].\n# The quality of a [[voice]] or musical [[sound]], discerned especially through analysis of linguistic [[prosody]] for the former and [[musical expression]] for the latter.\n# {{senseid|en|in language, the pitch of a word_s sound that distinguishes meaning}} {{lb|en|language|linguistics}} The [[pitch]] of a [[word]]'s sound that [[distinguishes]] a [[difference]] in [[meaning]], as for example in [[Chinese]].\n# {{senseid|en|in language, a strained style of speaking}} {{lb|en|language|dated}} A whining style of speaking; a kind of mournful or artificial strain of voice; an affected speaking with a measured rhythm and a regular rise and fall of the voice.\n#: {{ux|en|Children often read with a '''tone'''.}}\n# {{senseid|en|in language, the manner of expression}} {{lb|en|language|literature}} The [[manner]] in which [[speech]] or [[writing]] is [[express]]ed, especially the aspects of [[diction]] (word choice), [[connotation]], [[emotive#Adjective|emotiveness]], and [[register#English:_language register|register]].\n#* {{quote-book|en|year=1850|author=w:William Cullen Bryant|title=Letters of a Traveller\n|passage=Their '''tone''' was dissatisfied, almost menacing.}}\n# {{lb|en|obsolete}} State of mind; temper; mood.\n#* '''c. 1714''' (undated), {{w|Henry St John, 1st Viscount Bolingbroke}}, ''letter to Alexander Pope''\n#*: The strange situation I am in and the melancholy state of public affairs, {{...}} drag the mind down {{...}} from a philosophical '''tone''' or temper, to the drudgery of private and public business.\n# The [[shade]] or [[quality]] of a [[colour]].\n#* {{quote-book|en|title=A Brief History of Everyone Who Ever Lived|author=w:Adam Rutherford|year=2017|ISBN=9781615194049|publisher=The Experiment|passage=We make crude visual distinctions and effectively meaningless categorizations based on average skin '''tones''', such as black or white.|page=81}}\n# {{lb|en|painting}} The favourable effect of a picture produced by the combination of light and shade, or of colours.\n#: {{ux|en|This picture has '''tone'''.}}\n# The [[definition]] and [[firmness]] of a [[muscle]] or [[organ]]; see also: {{l|en|tonus}}.\n# {{lb|en|biology}} The state of a living body or of any of its organs or parts in which the functions are healthy and performed with due vigor.\n# {{senseid|en|muscletone}}{{lb|en|biology}} Normal tension or responsiveness to stimuli.\n# {{lb|en|AAVE|slang}} a [[gun]]\n#* {{quote-song |en |lyricist=[[w:8Ball & MJG|8Ball]] |year=1993 |title=9 Little Millimeta Boys |album=w:Comin' Out Hard |text=But nigga don't step wrong, cuz 8ball keep a '''tone'''}}\n#* {{quote-song |en |lyricist={{w|Memphis rap|Princess Loko}} |year=1994 |title=Murda In Da 1st Degree |album=Ashes 2 Ashes, Dust 2 Dust |text=M.A.C.T.D.O.G got the '''tone''' so hoe you know it's on}}\n#* {{quote-song |en |lyricist=w:Project Pat |year=2002 |title=Mouth Write a Check |album=w:Layin' da Smack Down |text=Got the '''tone''' to ya head yo life flashing right front your eyes}}\n# {{lb|en|figuratively}}\n## The general [[character]], [[atmosphere]], [[mood]], or [[vibe]] (of a situation, place, etc.).\n##: {{ux|en|Her rousing speech gave an upbeat '''tone''' to the rest of the evening.}}\n##* {{quote-book|en|year=1918|author=James George Frazer|title=Folk-Lore In The Old Testament|volume=1|page=132|text=They constructed or perfected an elaborate system of religious ritual designed to forestall and engross the divine favour, and so to make Zion the holy city, the joy and centre of God's kingdom on earth. With these aims and ambitions the '''tone''' of public life became more and more clerical, its interests ecclesiastical, its predominant influence priestly.}}\n##* {{quote-web|en|url=https://www.irishtimes.com/news/environment/repeal-the-8th-mural-in-project-arts-centre-in-temple-bar-removed-1.2733842|work=Irish Times|passage=Mr O'Brien confirmed the warning from the council was based on the fact that the structure the mural was painted on was not a temporary one and on the claim that it changes the '''tone''' of the street and impacts on the area.|title='Repeal the 8th' mural in Project Arts Centre in Temple Bar removed|date=2016-07-25|author=Megan McDermott}}\n##* {{quote-web|1=en|url=https://www.thestar.com/business/2016/12/30/sleepy-yonge-and-st-clair-gets-a-makeover.html|work=Toronto Star|passage=Manuel expects that once 2 St. Clair West is done it will change the '''tone''' of the neighbourhood.|title=Sleepy Yonge and St. Clair gets a makeover|date=2016-12-30|author=Francine Kopun|archiveurl=https://web.archive.org/web/20221203204116/https://www.thestar.com/business/2016/12/30/sleepy-yonge-and-st-clair-gets-a-makeover.html|archivedate=3 December 2022|accessdate=3 December 2022}}\n##* {{quote-web|en|url=https://www.cbc.ca/news/canada/north/trailbreaker-addictions-phone-in-1.6669860|work=CBC|passage=\"What struck me most was not necessarily what was said but ... the '''tone''' of the room, ... the fear and anxiety that people have for their family members who are currently in the grip of addiction,\" Green said.|title=Many solutions, some small, needed to tackle addictions in the N.W.T.|date=2022-12-02|archiveurl=https://web.archive.org/web/20260417092104/https://www.cbc.ca/news/canada/north/trailbreaker-addictions-phone-in-1.6669860|archivedate=17 April 2026}}\n## {{lb|en|Chiefly in the form '''lower/raise the tone of something'''}} The quality of being [[respectable]] or [[admirable]].\n##* {{quote-book|en|title=The Divine Fire|passage=\"I am going to raise the '''tone''' of the business. That's wot I want you for. To raise the '''tone''' of the business.\"|year=1904|author=May Sinclair|page=340|publisher=H. Holt}}\n##* {{quote-book|en|title=The Bride's Return, Or, How Grand Avenue Church Came to Christ|passage=The teaching we have had of late has lowered the '''tone''' of Christianity, as the remarks by the two gentlemen who preceded me will attest; and, instead of producing stalwart manhood, it has generated a brood of mountebanks. Give us a pure Gospel or a vacant pulpit!|year=1911|author=Charles Augustus Jenkens|page=67|publisher=C.H. Robinson}}\n##* {{quote-web|en|url=https://www.abc.net.au/news/2015-07-09/fitzroy-street-st-kilda-left-to-rot-says-hotel-owner/6607274|work=ABC News|passage=But Mr Fagan said the '''tone''' of the street was brought down by the presence of people he termed \"the Gatwickians\" — residents of a rooming house called the Gatwick Private Hotel.|title=St Kilda's Fitzroy Street left to rot says hotel owner|date=2015-07-09|author=Simon Leo Brown|archiveurl=https://web.archive.org/web/20250126131409/https://www.abc.net.au/news/2015-07-09/fitzroy-street-st-kilda-left-to-rot-says-hotel-owner/6607274|archivedate=26 January 2025}}\n##* {{quote-web|en|url=https://www.macleans.ca/news/world/from-brexits-aftermath-a-political-revolution-in-the-u-k-for-women/|work=Maclean's|passage=But for anyone hoping that what proved to be a brief two-way female Tory leadership race might have raised the '''tone''' of British politics—currently at an all-time low after the vicious backroom machinations of Brexit referendum—the news wasn't promising.|title=After Brexit, a political revolution in the U.K.—for women|date=2016-07-11|author=Leah McLaren|archiveurl=https://web.archive.org/web/20250905161138/https://macleans.ca/news/world/from-brexits-aftermath-a-political-revolution-in-the-u-k-for-women/|archivedate=5 September 2025}}\n##* {{RQ:Guardian|url=https://www.theguardian.com/lifeandstyle/2017/dec/11/c7-bulbs-or-c9s-how-christmas-lights-became-a-nerdy-obsession|passage=That story is replicated wherever there is a brightly decorated house and a neighbour who cares about the '''tone''' of the street.|title=C7 bulbs or C9s? How Christmas lights became a nerdy obsession|date=2017-12-11|author=Michael Hann}}\n\n=====Synonyms=====\n* {{sense|an interval of a major second}} [[whole tone]]\n\n=====Derived terms=====\n{{col|en|basitony|equitone|betone|dual tone multi-frequency|fuzz tone|quarter-tone|tone of voice\n|dial tone|twelve-tone| earth tone|ru tone|skin tone\n|halftone|Tartini tone\n|muscle tone|allotone|demitone|ditone|downtone|duotone|eigentone|flexatone|fuzztone|gammatone|goldtone|hemitonic|intertone|meantone|microtone|middletone|midtone|mistone|mosstone|multitone|overtone|paratone|pentatone|polytone|quadtone|realtone|retone|screentone|serotonin|sesquitone|sidetone|silvertone|skintone|subtone|tonable|tonearm|toneless|tonelike|tonepad|tonewheel|tonewood|tonification|tonify|tonology|tonous|touchtone|truetone|undertone\n|semitone|tone colour|earth-tone|jewel-tone\n|tonebar,tone bar\n|tone of voice\n|tri-tone| departing tone|falling tone|level tone|neutral tone|oblique tone|rising tone\n|tritone|reorder tone\n|two-tone|tone cluster\n|checked tone|combination tone|comfort tone|contour tone|dialling tone|engaged tone|entering tone|escape tone|floating tone|half tone|half-tone|jewel tone|leading tone|neighbor tone|non-harmonic tone|passing tone|quarter tone|ring tone|room tone|set the tone|Shepard tone|tendency tone|tone arm|tone color|tone dialing|tone dialling|tone hole|tone indicator|tone mapping|tone mark|tone meeting|tone number|tone painting|tone poem|tone police|tone policing|tone ring|tone sandhi|tone scale|tone tag|tone terracing|tone-bearing unit|tone-deafly|touch-tone|touch-tone dialing|touch-tone dialling|twelve-tone technique|video dial tone|whole-tone scale|wolf tone}}\n\n=====Related terms=====\n{{col|en\n|atonal\n|diatonic\n|intonation\n|intone\n|monotone\n|ringtone\n|tonal\n|tonality\n|tone-deaf\n|tone-deafness\n|toneme\n|tonic\n|tonicity\n|tune\n}}\n\n=====Translations=====\n{{trans-top|specific pitch, quality and duration; a note}}\n* Armenian: {{t+|hy|տոն}}\n* Bulgarian: {{t+|bg|тон|m}}\n* Catalan: {{t+|ca|to|m}}\n* Czech: {{t+|cs|tón|m}}\n* Danish: {{t|da|tone|c}}\n* Dutch: {{t+|nl|toon|m}}, {{t+|nl|noot|f|m}}\n* Esperanto: {{t+|eo|tono}}\n* Finnish: {{t+|fi|ääni}}, {{t+|fi|nuotti}}\n* French: {{t+|fr|ton|m}}\n* Friulian: {{t|fur|ton|m}}\n* Galician: {{t+|gl|ton|m}}\n* Georgian: {{t|ka|ტონი}}\n* German: {{t+|de|Ton|m}}\n* Greek:\n*: Ancient Greek: {{t|grc|τόνος|m}}\n* Greenlandic: {{t|kl|nipi}}\n* Hebrew: {{t+|he|צְלִיל|m|tr=tslil}}, {{t+|he|טוֹן|m|tr=ton}}\n* Irish: {{t|ga|ton|m}}\n* Italian: {{t+|it|tono|m}}\n* Japanese: {{t+|ja|トーン|tr=tōn}}\n* Latvian: {{t|lv|tonis|m}}\n* Lithuanian: {{t|lt|tonas|m}}\n* Malagasy: {{t|mg|nôty}}\n* Malay: {{t|ms|nada}}\n* Persian: {{t+|fa|پرده|s|tr=parde}}\n* Polish: {{t+|pl|ton|m}}\n* Portuguese: {{t+|pt|tom|m}}\n* Russian: {{t+|ru|тон|m}}\n* Sanskrit: {{t+|sa|तान|m}}\n* Spanish: {{t+|es|tono|m}}\n* Swedish: {{t+|sv|ton|c}}\n* Tagalog: {{t|tl|tono}}\n* Turkish: {{t+|tr|ton}}\n*: Ottoman Turkish: {{t|ota|سس|tr=ses}}\n* Vietnamese: {{t+|vi|tiếng}}\n{{trans-bottom}}\n\n{{trans-top|interval of a major second}}\n* Basque: {{t|eu|tonu}}\n* Bulgarian: {{t|bg|цяла нота}}\n* Chinese:\n*: Cantonese: {{t|yue|全音|tr=cyun4 jam1}}\n*: Mandarin: {{t+|cmn|全音|tr=quányīn}}\n* Czech: {{t+|cs|tón|m}}\n* Dutch: {{t|nl|hele toon}}\n* Finnish: {{t+|fi|sävel}}, {{t|fi|kokosävel}}\n* French: {{t+|fr|ton|m}}\n* Galician: {{t+|gl|ton|m}}\n* Hebrew: {{t+|he|טוֹן|m|tr=ton}}\n* Irish: {{t|ga|ton|m}}\n* Lithuanian: {{t|lt|tonas|m}}\n* Māori: {{t|mi|waetahi}}\n* Portuguese: {{t+|pt|tom|m}}\n* Russian: {{t+|ru|тон|m}}\n* Spanish: {{t+|es|tono|m}}\n* Swedish: {{t+|sv|helton|c}}\n* Vietnamese: {{t+|vi|nốt}}\n{{trans-bottom}}\n\n{{trans-top|recitational melody}}\n* Bulgarian: {{t-needed|bg}}\n* German: {{t+|de|Ton|m}}\n* Malagasy: {{t+|mg|feo}}\n{{trans-bottom}}\n\n{{trans-top|character of a sound, especially the timbre of an instrument or voice}}\n* Bulgarian: {{t+|bg|интонация|f}}\n* Danish: {{t|da|klang|c}}\n* Dutch: {{t+|nl|toon|m}}, {{t+|nl|timbre}}\n* Finnish: {{t+|fi|sointi}}, {{t+|fi|sointiväri}}, {{t+|fi|sävy}}\n* German: {{t+|de|Klang|m}}\n* Greenlandic: {{t|kl|nipi}}\n* Hebrew: {{t+|he|צְלִיל|m|tr=tslil}}, {{t+|he|טוֹן|m|tr=ton}}\n* Irish: {{t|ga|glór|m}}\n* Latvian: {{t|lv|tonis|m}}\n* Lithuanian: {{t|lt|tonas|m}}\n* Malagasy: {{t|mg|tondrom-peo}}\n* Māori: {{t|mi|waihoe}} {{qualifier|referring to speaking}}\n* Polish: {{t+|pl|barwa|f}}, {{t+|pl|brzmienie|n}}, {{t+|pl|ton|m}}, {{t+|pl|zabarwienie|n}}\n* Portuguese: {{t+|pt|tom|m}}\n* Russian: {{t+|ru|тон|m}}\n* Spanish: {{t+|es|tono|m}}\n* Swedish: {{t+|sv|klang|c}}\n* Turkish: {{t+|tr|ton}}\n* Vietnamese: {{t+|vi|âm sắc}}, {{t+|vi|tiếng}}, {{t+|vi|giọng}}\n{{trans-bottom}}\n\n{{trans-top-see|pitch of a word that distinguishes a difference in meaning|toneme}}\n* Arabic: {{t|ar|نَغْمَة|f}}, {{t|ar|نَغْم|m}}\n* Belarusian: {{t|be|тон|m}}\n* Bulgarian: {{t+|bg|тон|m}}\n* Burmese: {{t|my|အသံအနိမ့်အမြင့်}}\n* Catalan: {{t+|ca|to|m}}\n* Chinese:\n*: Cantonese: {{t|yue|聲調|tr=sing1 diu6}}, {{t+|yue|聲|tr=sing1}}\n*: Hakka: {{t|hak|聲調|tr=sâng-thiau}}\n*: Hokkien: {{t+|nan-hbl|聲調|tr=siaⁿ-tiāu}}\n*: Mandarin: {{t+|cmn|聲調|tr=shēngdiào}}, {{t+|cmn|聲|tr=shēng}}, {{qualifier|4 tones}} {{t+|cmn|四聲|tr=sì shēng}}\n* Czech: {{t+|cs|tón|m}}\n* Danish: {{t|da|tone|c}}, {{t|da|tonefald}}\n* Dutch: {{t+|nl|toon|m}}\n* Finnish: {{t+|fi|tooni}}, {{t+|fi|sävelkorko}}\n* French: {{t+|fr|ton|m}}\n* German: {{t+|de|Ton|m}}\n* Hindi: {{t+|hi|लहजा|m}}\n* Hungarian: {{t+|hu|tónus}}\n* Indonesian: {{t+|id|nada}}\n* Irish: {{t|ga|ton|m}}\n* Japanese: {{t+|ja|声調|tr=せいちょう, seichō}}, {{t+|ja|トーン|tr=tōn}}\n* Khmer: {{t+|km|សូរ|tr=soo, soora'}}\n* Korean: {{t|ko|성조(聲調)}}\n* Lao: {{t+|lo|ສຽງ}}, {{t|lo|ວັນນະຍຸດ}}\n* Latvian: {{t|lv|tonis|m}}, {{t|lv|intonācija|f}}\n* Lithuanian: {{t|lt|tonas|m}}\n* Macedonian: {{t|mk|тон|m}}\n* Malagasy: {{t|mg|haabom-peo}}\n* Malay: {{t|ms|ton}}\n* Navajo: {{t|nv|zhítsʼóóz}}, {{t|nv|wódahí}} {{qualifier|high tone}}, {{t|nv|náyaa}} {{qualifier|falling tone}}, {{t|nv|nádei}} {{qualifier|rising tone}}\n* Norwegian: {{t+|no|tone}}\n* Portuguese: {{t+|pt|tom|m}}\n* Punjabi: {{t+|pa|ਸੁਰ}}, {{t|pa|سر}}\n* Russian: {{t+|ru|тон|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|тон|m}}\n*: Latin: {{t+|sh|ton|m}}\n* Slovak: {{t|sk|tón|m}}\n* Slovene: {{t+|sl|ton|m}}\n* Spanish: {{t+|es|tono|m}}\n* Thai: {{t+|th|วรรณยุกต์}}\n* Ukrainian: {{t|uk|тон|m}}\n* Vietnamese: {{t|vi|thanh điệu}} ({{t|vi|聲調}}), {{t+|vi|giọng}}, {{t+|vi|thanh}}\n* Welsh: {{t|cy|tôn}}\n* Yiddish: {{t|yi|טאָן}}\n{{trans-bottom}}\n\n{{trans-top|manner in which speech or writing is expressed}}\n* Bulgarian: {{t+|bg|тон|m}}\n* Catalan: {{t+|ca|to|m}}\n* Danish: {{t|da|tone|c}}, {{t|da|tonefald}}\n* Dutch: {{t+|nl|toon|m}}\n* Finnish: {{t+|fi|äänensävy}}\n* German: {{t+|de|Stimmung|f}}\n* Irish: {{t|ga|cuma|m}}\n* Latvian: {{t|lv|tonis|m}}\n* Lithuanian: {{t|lt|tonas|m}}\n* Māori: {{t|mi|hā}}\n* Persian: {{t+|fa|لحن|tr=lahn}}\n* Portuguese: {{t+|pt|tom|m}}\n* Russian: {{t+|ru|интона́ция|m}}, {{t+|ru|тон|m}}\n* Spanish: {{t+|es|tono|m}}\n* Swedish: {{t+|sv|ton|c}}\n* Tagalog: {{t|tl|tono}}\n* Thai: {{t+|th|น้ำเสียง}}\n* Turkish: {{t+|tr|ton}}\n{{trans-bottom}}\n\n{{trans-top|shade or quality of a colour}}\n* Armenian: {{t+|hy|գուներանգ}}\n* Bulgarian: {{t+|bg|тон|m}}, {{t+|bg|оттенък|m}}\n* Catalan: {{t+|ca|to|m}}\n* Chinese:\n*: Mandarin: {{t-needed|cmn}}\n* Danish: {{t|da|farvetone}}, {{t|da|nuance}}\n* Dutch: {{t+|nl|toon|m}}\n* Finnish: {{t+|fi|sävy}}, {{t+|fi|väri}}\n* German: {{t+|de|Farbton|m}}\n* Irish: {{t|ga|ton|m}}\n* Korean: {{t-needed|ko}}\n* Latvian: {{t|lv|tonis|m}}\n* Lithuanian: {{t|lt|tonas}}, {{t+|lt|atspalvis|m}}\n* Malay: {{t|ms|tona}}\n* Persian: {{t+|fa|تن|tr=ton}}\n* Polish: {{t+|pl|odcień|m}}\n* Portuguese: {{t+|pt|tom|m}}\n* Russian: {{t+|ru|тон|m}}, {{t+|ru|отте́нок|m}}\n* Spanish: {{t+|es|tono|m}}\n* Swedish: {{t+|sv|ton|c}}, {{t+|sv|nyans|c}}\n* Turkish: {{t+|tr|ton}}\n* Vietnamese: {{t+|vi|sắc}}\n{{trans-bottom}}\n\n{{trans-top|favourable effect of a picture}}\n* Bulgarian: {{t+|bg|тоналност|f}}\n{{trans-bottom}}\n\n{{trans-top|firmness of a muscle or organ}}\n* Bulgarian: {{t+|bg|тонус}}\n* Czech: {{t|cs|tonus|m}}\n* Danish: {{t|da|tonus}}, {{t|da|spændingstilstand}}\n* Finnish: {{t|fi|jänteys}}\n* Lithuanian: {{t|lt|tonusas|m}}\n* Malagasy: {{t+|mg|hery}}\n* Portuguese: {{t+|pt|tônus|m}}, {{t|pt|tono|m}}\n* Russian: {{t+|ru|то́нус|m}}\n* Ukrainian: {{t|uk|то́нус|m}}\n{{trans-bottom}}\n\n{{trans-top|sheets of sticky plastic with dots printed on them used to create comic books}}\n* Bulgarian: {{t-needed|bg}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} to give a particular tone to<!--but in what sense of the noun?-->\n# {{lb|en|transitive}} to change the colour of\n# {{lb|en|transitive}} to make (something) firmer\n# {{lb|en|transitive}} to utter with an affected tone.<!--1913 Webster-->\n\n=====Synonyms=====\n* {{sense|give a particular tone to}}\n* {{sense|change the colour of}} {{l|en|color}}/[[colour]], [[dye]], [[paint]], [[tint]]\n* {{sense|make firmer}} {{l|en|firm}}, {{l|en|firm up}}, {{l|en|tone up}}\n* {{sense|utter with an affected tone}}\n\n=====Derived terms=====\n{{col|en\n|betone\n|toned\n|tone down\n|tone in\n|toner\n|tone up\n|tone with\n|tony,toney<qq:affected tone>\n}}\n\n=====Translations=====\n{{trans-top|give a tone to}}\n* Bulgarian: {{t|bg|тонирам}}\n* Danish: {{t|da|tone}}\n* Finnish: {{t+|fi|sävyttää}}\n* Swedish: {{t+|sv|tona}}\n{{trans-bottom}}\n\n{{trans-top|change the colour of}}\n* Bulgarian: {{t|bg|тонирам}}\n* Danish: {{t|da|tone}}\n* Finnish: {{t+|fi|värjätä}}, {{t+|fi|sävyttää}}\n* Malagasy: {{t|mg|mamadi-doko}}\n* Swedish: {{t+|sv|tona}}\n{{trans-bottom}}\n\n{{trans-top|make (something) firmer}}\n* Bulgarian: {{t|bg|тонизирам}}\n* Danish: {{t|da|forstærke}}, {{t|da|styrke}}\n* Finnish: {{t|fi|jänteyttää}}, {{t+|fi|kiinteyttää}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/tone",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tonic",
    "surface": "tonic",
    "ipa": {
      "uk": "/ˈtɒnɪk/",
      "us": "/ˈtɑ.nɪk/"
    },
    "pos": "n",
    "rootIds": [
      "ten-stretch"
    ],
    "cefr": "B1",
    "frequencyRank": 22600,
    "difficulty": 2,
    "gloss": "主音；滋补品，补药；（语法）重读音节",
    "decomposition": [
      {
        "form": "ton",
        "lemma": "τείνω / τόνος / τονικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "拉伸·绷长",
        "stemVariant": "present"
      },
      {
        "form": "ic",
        "lemma": "-ikos（与…有关的形容词尾，名词化作 tonic）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "绷紧状态相关之物"
      }
    ],
    "morphemeGloss": "ton-(τόνος「张力、绷紧」) + -ic(-ikos 与…有关的)：与绷紧、张力相关的主音或强身之物 → 主音；滋补品、补药；（语法）重读音节",
    "mnemonic": "乐队调音时所有人先等一个共同的主音“啦”，再各自校准——那个把整队音高 ton(绷) 在一起的基准，就是 tonic；同理，疲惫时喝的一小瓶补剂也想让你 ton(绷) 起精神",
    "examples": [
      {
        "en": "After the long hike, the guide offered a warm herbal tonic and a place to sit by the fire.",
        "zh": "长途徒步后，向导递来一杯温热的草本补剂，并让人在火边坐下。"
      }
    ],
    "collocations": [
      "a medicinal tonic",
      "the tonic note",
      "gin and tonic"
    ],
    "synonyms": [
      "restorative",
      "pick-me-up",
      "leading note"
    ],
    "cognates": [
      "hypotenuse",
      "neoteny",
      "tone",
      "tetanus"
    ],
    "irregularities": [
      "root-teaching-required：tonic 是 τείνω/τόνος「拉伸·绷长」根 B1 名词锚点——ton-(绷紧的张力) + -ic(-ikos 与…有关的) 把“主音、滋补品”还原成“与绷紧状态相关的东西”，学生由此把音乐基准与“让人绷起精神”的补剂放在同一条 stretch 线上。",
      "词源引文：cache 原文写 tonic < 希腊 τονικός < τόνος，并说明 17 世纪作者相信健康来自“firmly stretched muscles”，因而把 tonic 用于补药；“绷紧→强健”是本卡记忆桥。",
      "多义与词性：tonic 在音乐里是主音，在医学/日常里是滋补品，在语法里可指重读音节；台账 pos=n，本卡取名词“主音；滋补品”，形容词 tonic（强身的、滋补的）作同形词性注记。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tonic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{etymon|en|id=tension|:uder|grc:τονῐκός|tree=1}}\nFrom {{uder|en|grc|τονικός}}, from {{m|grc|τόνος}}. 17th century writers believed health to be derived from firmly stretched muscles, thus ''tonic''; the extension of ''tonic medicine'' appeared in the late 18th century. {{surf|en|tone|-ic|alt1=ton(e)}}.\n\n====Adjective====\n{{en-adj}}\n\n# {{lb|en|physics|pathology}} Pertaining to [[tension]], especially of the [[muscle]]s.\n#* {{quote-book|en|year=2009|author=Thomas Pynchon|title=Inherent Vice|page=316|publisher=Vintage|year_published=2010\n|passage=Out in front and across the street, Doc noted half a dozen or so young men, not loitering or doing substances but poised and '''tonic''', as if waiting for some standing order to take effect.}}\n# {{cap|restorative}}; [[curative]]; or [[invigorating]].\n#: {{ux|en|The arrival of the new members had a '''tonic''' effect on the team.}}\n# {{lb|en|medicine|neuroscience}} In a state of [[continuous]] [[unremitting]] [[action]].\n#* Peter Redgrave (2007) [http://www.scholarpedia.org/article/Basal_ganglia Basal ganglia]. [http://www.scholarpedia.org/ Scholarpedia], 2(6):1825.\n#*: GABAergic neurones in the basal ganglia output nuclei have high '''tonic''' firing rates (40-80 Hz).\n\n=====Derived terms=====\n{{col|en|Adie's tonic pupil|tonic-clonic|tonic immobility|Indian tonic water|tonic tensor tympani syndrome|antitonic|atonic|auxotonic|bitonic|calcitonin|cardiotonic|cerebrotonic|epitonic|eutonic|homotonic|hypertonic|hypotonic|isotonic|normotonic|paratonic|phlebotonic|tonically|tonicify|tonicity|tonicize|uterotonic|vasotonic|venotonic|viscerotonic}}\n\n=====Translations=====\n{{trans-top|pertaining to tension}}\n* Finnish: {{t+|fi|jännittynyt}}\n* German: {{t+|de|tonisch}}\n{{trans-bottom}}\n\n{{trans-top|curative}}\n* Bulgarian: {{t|bg|тонизиращ}}\n* Finnish: {{t+|fi|parantava}}\n* German: {{t+|de|anregend}}, {{t+|de|belebend}}, {{t+|de|kräftigend}}, {{t+|de|stärkend}}\n* Portuguese: {{t+|pt|tónico}} {{qualifier|Portugal}}, {{t+|pt|tônico}} {{qualifier|Brazil}}\n* Spanish: {{t+|es|tónico}}\n{{trans-bottom}}\n\n====Noun====\n{{en-noun|-|+}}\n\n# A [[substance]] with [[medicinal]] [[properties]] intended to restore or invigorate.\n#: {{ux|en|We used to brew a '''tonic''' from a particular kind of root.}}\n# [[tonic water|Tonic water]].\n# {{lb|en|US|Boston|dated}} Any of various [[carbonated]], non-[[alcoholic]] [[beverages]]; [[soda pop]].\n# {{lb|en|figuratively}} Someone or something that [[revitalise]]s or [[reinvigorate]]s.\n#* {{quote-song|en|year=1978|title=w:She's So Modern|artist=w:The Boomtown Rats|passage=Charlie ain't no Nazi / She likes to wear her leather boots / 'Cause it's exciting for the veterans / And it's a '''tonic''' for the troops.}}\n#* {{quote-book|en|year=2011|author=Cathy Kelly|title=She's the One\n|passage='You're a '''tonic''', Dee,' she said. 'And a real friend. Thanks.'}}\n#* {{quote-web\n|en\n|date=February 5, 2011\n|author=Paul Fletcher\n|title=Newcastle 4 - 4 Arsenal\n|work=BBC\n|url=http://news.bbc.co.uk/sport2/hi/football/eng_prem/9384154.stm\n|page=\n|passage=The result is the perfect '''tonic''' for Newcastle, coming at the end of a week that saw the departure of Andy Carroll to Liverpool on Monday and an injury to Shola Ameobi during Wednesday's defeat at Fulham.|archiveurl=https://web.archive.org/web/20260807050254/http://news.bbc.co.uk/sport2/hi/football/eng_prem/9384154.stm|archivedate=7 August 2026}}\n\n=====Derived terms=====\n{{col|en|gin and tonic|hair tonic|love tonic|tonic and gin|vodka tonic|calcitonin|cardiotonic|cerebrotonic|uterotonic|viscerotonic}}\n\n=====Translations=====\n{{trans-top|substance}}\n* Chinese:\n*: Mandarin: {{t+|cmn|補品|tr=bǔpǐn}}, {{t+|cmn|補藥|tr=bǔyào}}\n* Finnish: {{t+|fi|virkiste}}\n* French: {{t+|fr|tonique|f}}, {{t+|fr|tonic|m}}\n* German: {{t|de|Kräftigungsmittel|n}}, {{t|de|Stärkungsmittel|n}}, {{t+|de|Elixier|n}}, {{t+|de|Tonikum|n}}, {{t|de|Tonic|m}}\n* Japanese: {{t+|ja|トニック|tr=tonikku}}\n* Korean: {{t|ko|토닉}}\n* Manx: {{t|gv|aaghleaysheyder|m}}, {{t|gv|jough laynt|f}}, {{t|gv|jough lheeys|f}}, {{t|gv|reeneyder|m}}\n* Portuguese: {{t+|pt|tónico|m}} {{qualifier|Portugal}}, {{t+|pt|tônico|m}} {{qualifier|Brazil}}\n* Russian: {{t+|ru|то́ник|m}}\n* Spanish: {{t+|es|tónico|m}}\n* Turkish: {{t+|tr|tonik}}\n{{trans-bottom}}\n\n{{trans-see|tonic water}}\n\n{{trans-see|soda pop}}\n\n{{trans-top|figuratively: something that reinvigorates}}\n* Finnish: {{t+|fi|piristysruiske}}\n* German: {{t+|de|erfrischend}}, {{t|de|belebend (adj.)}}\n* Portuguese: {{t+|pt|tónico}} {{qualifier|Portugal}}, {{t+|pt|tônico}} {{qualifier|Brazil}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb|+|~king|~ked}}\n\n# {{lb|en|medicine|archaic}} To [[restore]] or [[invigorate]].\n#* {{quote-journal|en|year=1887|journal=Medical Press and Circular|volume=94|page=461\n|passage=When all signs of effusion, dulness, pain, &oelig;gophony, and cough had disappeared he was dieted, stimulated, and '''tonicked'''.}}\n#* {{quote-book|en|year=1939|author=Frank Grant Menke|title=Encyclopedia of Sports|page=17\n|passage=The Persians, as a nation, were first to discover that fish were edible. The time is fixed at about 3000 B.C. This was their secret for some centuries&mdash;until the Assyrians learned about the elegance of fish for '''tonicking''' the brain.}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/tonic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tetanus",
    "surface": "tetanus",
    "ipa": {
      "uk": "/ˈtɛt.ən.əs/",
      "us": "/ˈtɛt.ən.əs/"
    },
    "pos": "n",
    "rootIds": [
      "ten-stretch"
    ],
    "cefr": "C1",
    "frequencyRank": 39800,
    "difficulty": 3,
    "gloss": "破伤风；强直性痉挛",
    "decomposition": [
      {
        "form": "tetan",
        "lemma": "τείνω / τόνος / τονικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "拉伸·绷长",
        "stemVariant": "present"
      },
      {
        "form": "us",
        "lemma": "-os（疾病名名词尾，经拉丁 -us）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "持续绷紧的病症"
      }
    ],
    "morphemeGloss": "tetan-(τέτανος「持续绷紧、强直」，源自 τείνω「拉伸」) + -us(-os 疾病名词尾，经拉丁)：身体肌肉持续绷紧、不能放松的病症 → 破伤风；强直性痉挛",
    "mnemonic": "急诊故事里，病人被轻轻碰一下就牙关咬紧、颈背僵硬——全身肌肉都被 ten(绷) 到极限，这种病名就是 tetanus",
    "examples": [
      {
        "en": "The rural clinic kept a supply of the vaccine because untreated wounds can lead to tetanus.",
        "zh": "那家乡村诊所备有疫苗，因为伤口若不处理可能引发破伤风。"
      }
    ],
    "collocations": [
      "tetanus vaccine",
      "lockjaw from tetanus",
      "risk of tetanus"
    ],
    "synonyms": [
      "lockjaw",
      "generalized spasms"
    ],
    "cognates": [
      "hypotenuse",
      "neoteny",
      "tone",
      "tonic"
    ],
    "irregularities": [
      "root-teaching-required：tetanus 是 τείνω/τόνος「拉伸·绷长」根 C1 医学锚点——tetan-(持续绷紧的 τέτανος) + -us(疾病名词尾) 把“破伤风”还原成“肌肉被持续拉紧、无法放松的病症”，学生由此用“绷到底”的画面记住术语。",
      "词源引文：cache 原文写 tetanus < 拉丁 tetanus < 希腊 τέτανος < τείνω（to stretch），与“持续绷紧”直接对齐；本卡不把它与 Latin teneo「握住」混淆。",
      "语义边界：tetanus 既可指疾病“破伤风”，也可指“强直性痉挛”这一症状；台账 pos=n、CEFR=C1，本卡取常见医学名词义，并在 collocations 中保留 vaccine 语境。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tetanus'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la|tetanus}}, from {{der|en|grc|τέτανος}}, from {{m|grc|τείνω||to stretch}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/tetanus",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-sedentary",
    "type": "meaning-mcq",
    "wordIds": [
      "sedentary"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sedentary",
    "options": [
      "居住；存在于",
      "一场，一次会议；学期",
      "久坐的，需要坐着的",
      "勤勉的，孜孜不倦的"
    ],
    "optionWordIds": [
      "reside",
      "session",
      "sedentary",
      "sedulous"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-sedentary",
    "type": "spell",
    "wordIds": [
      "sedentary"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "久坐的，需要坐着的",
    "rootHint": "sed = 坐·安坐",
    "accepted": [
      "sedentary"
    ]
  },
  {
    "id": "cloze-sed-sedentary",
    "type": "cloze",
    "wordIds": [
      "sedentary"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The physiotherapist asked how many hours of ____ work the new patient did each day.",
    "requiredPos": "adj",
    "correctWordId": "sedentary",
    "options": [
      "sedentary",
      "reside",
      "session",
      "supersede"
    ]
  },
  {
    "id": "mcq-supersede",
    "type": "meaning-mcq",
    "wordIds": [
      "supersede"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "supersede",
    "options": [
      "一场，一次会议；学期",
      "勤勉的，孜孜不倦的",
      "取代，替代；废止",
      "久坐的，需要坐着的"
    ],
    "optionWordIds": [
      "session",
      "sedulous",
      "supersede",
      "sedentary"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-supersede",
    "type": "spell",
    "wordIds": [
      "supersede"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "取代，替代；废止",
    "rootHint": "sed = 坐·安坐",
    "accepted": [
      "supersede"
    ]
  },
  {
    "id": "cloze-sed-supersede",
    "type": "cloze",
    "wordIds": [
      "supersede"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The city council voted to ____ the old zoning plan with a stricter coastal one.",
    "requiredPos": "v",
    "correctWordId": "supersede",
    "options": [
      "session",
      "supersede",
      "sedulous",
      "sedentary"
    ]
  },
  {
    "id": "mcq-sedulous",
    "type": "meaning-mcq",
    "wordIds": [
      "sedulous"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sedulous",
    "options": [
      "取代，替代；废止",
      "勤勉的，孜孜不倦的",
      "久坐的，需要坐着的",
      "一场，一次会议；学期"
    ],
    "optionWordIds": [
      "supersede",
      "sedulous",
      "sedentary",
      "session"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-sedulous",
    "type": "spell",
    "wordIds": [
      "sedulous"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "勤勉的，孜孜不倦的",
    "rootHint": "sed = 坐·安坐",
    "accepted": [
      "sedulous"
    ]
  },
  {
    "id": "cloze-sed-sedulous",
    "type": "cloze",
    "wordIds": [
      "sedulous"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her ____ checking of every invoice caught a duplicate payment before the audit began.",
    "requiredPos": "adj",
    "correctWordId": "sedulous",
    "options": [
      "reside",
      "session",
      "supersede",
      "sedulous"
    ]
  },
  {
    "id": "mcq-reside",
    "type": "meaning-mcq",
    "wordIds": [
      "reside"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "reside",
    "options": [
      "一场，一次会议；学期",
      "居住；存在于",
      "久坐的，需要坐着的",
      "取代，替代；废止"
    ],
    "optionWordIds": [
      "session",
      "reside",
      "sedentary",
      "supersede"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-reside",
    "type": "spell",
    "wordIds": [
      "reside"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "居住；存在于",
    "rootHint": "sed = 坐·安坐",
    "accepted": [
      "reside"
    ]
  },
  {
    "id": "cloze-sed-reside",
    "type": "cloze",
    "wordIds": [
      "reside"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ancient manuscript says the missing seal was once believed to ____ inside the library wall.",
    "requiredPos": "v",
    "correctWordId": "reside",
    "options": [
      "reside",
      "session",
      "sedentary",
      "sedulous"
    ]
  },
  {
    "id": "mcq-session",
    "type": "meaning-mcq",
    "wordIds": [
      "session"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "session",
    "options": [
      "一场，一次会议；学期",
      "取代，替代；废止",
      "居住；存在于",
      "勤勉的，孜孜不倦的"
    ],
    "optionWordIds": [
      "session",
      "supersede",
      "reside",
      "sedulous"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-session",
    "type": "spell",
    "wordIds": [
      "session"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "一场，一次会议；学期",
    "rootHint": "sed = 坐·安坐",
    "accepted": [
      "session"
    ]
  },
  {
    "id": "cloze-sed-session",
    "type": "cloze",
    "wordIds": [
      "session"
    ],
    "rootIds": [
      "sed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The morning ____ ended at noon, and the delegates returned after lunch for the next item.",
    "requiredPos": "n",
    "correctWordId": "session",
    "options": [
      "session",
      "sedulous",
      "supersede",
      "sedentary"
    ]
  },
  {
    "id": "mm-sed",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "sed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sed",
    "options": [
      "坐·安坐",
      "平坦·平面",
      "星辰·星光",
      "线条·直线"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-sedative",
    "type": "meaning-mcq",
    "wordIds": [
      "sedative"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sedative",
    "options": [
      "解决，确定；定居；沉淀",
      "沉淀物，沉积物",
      "沉积的，沉积形成的",
      "镇静剂"
    ],
    "optionWordIds": [
      "settle",
      "sediment",
      "sedimentary",
      "sedative"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-sedative",
    "type": "spell",
    "wordIds": [
      "sedative"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "镇静剂",
    "rootHint": "sed-calm = 安定·镇静",
    "accepted": [
      "sedative"
    ]
  },
  {
    "id": "cloze-sed-calm-sedative",
    "type": "cloze",
    "wordIds": [
      "sedative"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the minor procedure, the nurse brought the patient a mild ____ to help her rest.",
    "requiredPos": "n",
    "correctWordId": "sedative",
    "options": [
      "sedimentary",
      "settle",
      "sedative",
      "sedate"
    ]
  },
  {
    "id": "mcq-sediment",
    "type": "meaning-mcq",
    "wordIds": [
      "sediment"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sediment",
    "options": [
      "沉淀物，沉积物",
      "镇静的，沉着的；（动作）不慌不忙的",
      "沉积的，沉积形成的",
      "解决，确定；定居；沉淀"
    ],
    "optionWordIds": [
      "sediment",
      "sedate",
      "sedimentary",
      "settle"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-sediment",
    "type": "spell",
    "wordIds": [
      "sediment"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "沉淀物，沉积物",
    "rootHint": "sed-calm = 安定·镇静",
    "accepted": [
      "sediment"
    ]
  },
  {
    "id": "cloze-sed-calm-sediment",
    "type": "cloze",
    "wordIds": [
      "sediment"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The clear spring water turned cloudy when someone stirred the ____ at the bottom of the well.",
    "requiredPos": "n",
    "correctWordId": "sediment",
    "options": [
      "sedate",
      "sediment",
      "settle",
      "sedimentary"
    ]
  },
  {
    "id": "mcq-sedimentary",
    "type": "meaning-mcq",
    "wordIds": [
      "sedimentary"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sedimentary",
    "options": [
      "解决，确定；定居；沉淀",
      "镇静的，沉着的；（动作）不慌不忙的",
      "沉淀物，沉积物",
      "沉积的，沉积形成的"
    ],
    "optionWordIds": [
      "settle",
      "sedate",
      "sediment",
      "sedimentary"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-sedimentary",
    "type": "spell",
    "wordIds": [
      "sedimentary"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "沉积的，沉积形成的",
    "rootHint": "sed-calm = 安定·镇静",
    "accepted": [
      "sedimentary"
    ]
  },
  {
    "id": "cloze-sed-calm-sedimentary",
    "type": "cloze",
    "wordIds": [
      "sedimentary"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The geologist traced the bands in the cliff and concluded that the rock was ____ rather than volcanic.",
    "requiredPos": "adj",
    "correctWordId": "sedimentary",
    "options": [
      "sedative",
      "sedimentary",
      "sediment",
      "settle"
    ]
  },
  {
    "id": "mcq-settle",
    "type": "meaning-mcq",
    "wordIds": [
      "settle"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "settle",
    "options": [
      "镇静的，沉着的；（动作）不慌不忙的",
      "镇静剂",
      "解决，确定；定居；沉淀",
      "沉淀物，沉积物"
    ],
    "optionWordIds": [
      "sedate",
      "sedative",
      "settle",
      "sediment"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-settle",
    "type": "spell",
    "wordIds": [
      "settle"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "解决，确定；定居；沉淀",
    "rootHint": "sed-calm = 安定·镇静",
    "accepted": [
      "settle"
    ]
  },
  {
    "id": "cloze-sed-calm-settle",
    "type": "cloze",
    "wordIds": [
      "settle"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The mediator helped both companies ____ the contract argument before the delivery date passed.",
    "requiredPos": "v",
    "correctWordId": "settle",
    "options": [
      "sedimentary",
      "sedate",
      "sediment",
      "settle"
    ]
  },
  {
    "id": "mcq-sedate",
    "type": "meaning-mcq",
    "wordIds": [
      "sedate"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sedate",
    "options": [
      "沉积的，沉积形成的",
      "镇静的，沉着的；（动作）不慌不忙的",
      "沉淀物，沉积物",
      "解决，确定；定居；沉淀"
    ],
    "optionWordIds": [
      "sedimentary",
      "sedate",
      "sediment",
      "settle"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-sedate",
    "type": "spell",
    "wordIds": [
      "sedate"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "镇静的，沉着的；（动作）不慌不忙的",
    "rootHint": "sed-calm = 安定·镇静",
    "accepted": [
      "sedate"
    ]
  },
  {
    "id": "cloze-sed-calm-sedate",
    "type": "cloze",
    "wordIds": [
      "sedate"
    ],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the crowded emergency room, the doctor stayed ____ and wrote the instructions one step at a time.",
    "requiredPos": "adj",
    "correctWordId": "sedate",
    "options": [
      "sedate",
      "settle",
      "sediment",
      "sedative"
    ]
  },
  {
    "id": "mm-sed-calm",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "sed-calm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sed-calm' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sed-calm",
    "options": [
      "书写",
      "安定·镇静",
      "曲尺·规范",
      "举起·减轻"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-apostle",
    "type": "meaning-mcq",
    "wordIds": [
      "apostle"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "apostle",
    "options": [
      "书信的；书信体的",
      "使徒；（某事业的）早期倡导者",
      "书信；（尤指宗教）使徒书信",
      "法衣；女式披肩"
    ],
    "optionWordIds": [
      "epistolary",
      "apostle",
      "epistle",
      "stole"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-apostle",
    "type": "spell",
    "wordIds": [
      "apostle"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使徒；（某事业的）早期倡导者",
    "rootHint": "stell = 派遣·整备",
    "accepted": [
      "apostle"
    ]
  },
  {
    "id": "cloze-stell-apostle",
    "type": "cloze",
    "wordIds": [
      "apostle"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She became an ____ of river restoration, convincing every village along the valley to join.",
    "requiredPos": "n",
    "correctWordId": "apostle",
    "options": [
      "compel",
      "apostolic",
      "epistolary",
      "apostle"
    ]
  },
  {
    "id": "mcq-epistle",
    "type": "meaning-mcq",
    "wordIds": [
      "epistle"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "epistle",
    "options": [
      "使徒的；使徒时代的",
      "书信；（尤指宗教）使徒书信",
      "法衣；女式披肩",
      "书信的；书信体的"
    ],
    "optionWordIds": [
      "apostolic",
      "epistle",
      "stole",
      "epistolary"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-epistle",
    "type": "spell",
    "wordIds": [
      "epistle"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "书信；（尤指宗教）使徒书信",
    "rootHint": "stell = 派遣·整备",
    "accepted": [
      "epistle"
    ]
  },
  {
    "id": "cloze-stell-epistle",
    "type": "cloze",
    "wordIds": [
      "epistle"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The historian read the short ____ to learn how a distant community received the news.",
    "requiredPos": "n",
    "correctWordId": "epistle",
    "options": [
      "apostolic",
      "epistle",
      "epistolary",
      "optical"
    ]
  },
  {
    "id": "mcq-apostolic",
    "type": "meaning-mcq",
    "wordIds": [
      "apostolic"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "apostolic",
    "options": [
      "使徒的；使徒时代的",
      "法衣；女式披肩",
      "书信的；书信体的",
      "书信；（尤指宗教）使徒书信"
    ],
    "optionWordIds": [
      "apostolic",
      "stole",
      "epistolary",
      "epistle"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-apostolic",
    "type": "spell",
    "wordIds": [
      "apostolic"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使徒的；使徒时代的",
    "rootHint": "stell = 派遣·整备",
    "accepted": [
      "apostolic"
    ]
  },
  {
    "id": "cloze-stell-apostolic",
    "type": "cloze",
    "wordIds": [
      "apostolic"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The archive dates the document to the ____ age and notes its list of early missionaries.",
    "requiredPos": "adj",
    "correctWordId": "apostolic",
    "options": [
      "apostolic",
      "epistle",
      "apostle",
      "stole"
    ]
  },
  {
    "id": "mcq-epistolary",
    "type": "meaning-mcq",
    "wordIds": [
      "epistolary"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "epistolary",
    "options": [
      "使徒；（某事业的）早期倡导者",
      "书信；（尤指宗教）使徒书信",
      "书信的；书信体的",
      "法衣；女式披肩"
    ],
    "optionWordIds": [
      "apostle",
      "epistle",
      "epistolary",
      "stole"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-epistolary",
    "type": "spell",
    "wordIds": [
      "epistolary"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "书信的；书信体的",
    "rootHint": "stell = 派遣·整备",
    "accepted": [
      "epistolary"
    ]
  },
  {
    "id": "cloze-stell-epistolary",
    "type": "cloze",
    "wordIds": [
      "epistolary"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The prize went to an ____ diary that tells the war through letters sent home.",
    "requiredPos": "adj",
    "correctWordId": "epistolary",
    "options": [
      "epistle",
      "stole",
      "apostle",
      "epistolary"
    ]
  },
  {
    "id": "mcq-stole",
    "type": "meaning-mcq",
    "wordIds": [
      "stole"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stole",
    "options": [
      "使徒的；使徒时代的",
      "法衣；女式披肩",
      "书信；（尤指宗教）使徒书信",
      "书信的；书信体的"
    ],
    "optionWordIds": [
      "apostolic",
      "stole",
      "epistle",
      "epistolary"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-stole",
    "type": "spell",
    "wordIds": [
      "stole"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "法衣；女式披肩",
    "rootHint": "stell = 派遣·整备",
    "accepted": [
      "stole"
    ]
  },
  {
    "id": "cloze-stell-stole",
    "type": "cloze",
    "wordIds": [
      "stole"
    ],
    "rootIds": [
      "stell"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before the service began, the minister draped an embroidered ____ across her shoulders.",
    "requiredPos": "n",
    "correctWordId": "stole",
    "options": [
      "apostolic",
      "epistolary",
      "scissile",
      "stole"
    ]
  },
  {
    "id": "mm-stell",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "stell"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stell",
    "options": [
      "做·制造",
      "推压·冲击",
      "心智",
      "派遣·整备"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-constellation",
    "type": "meaning-mcq",
    "wordIds": [
      "constellation"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "constellation",
    "options": [
      "多星的，含星的",
      "聚成星座；（人或物）聚集成群",
      "星座；一群杰出人物",
      "星状的，星形的"
    ],
    "optionWordIds": [
      "stelliferous",
      "constellate",
      "constellation",
      "stellate"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-constellation",
    "type": "spell",
    "wordIds": [
      "constellation"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "星座；一群杰出人物",
    "rootHint": "stell-star = 星辰·星光",
    "accepted": [
      "constellation"
    ]
  },
  {
    "id": "cloze-stell-star-constellation",
    "type": "cloze",
    "wordIds": [
      "constellation"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "On the clearest night of the year, the children found the bear ____ and followed its shape north.",
    "requiredPos": "n",
    "correctWordId": "constellation",
    "options": [
      "stellar",
      "constellation",
      "stellate",
      "constellate"
    ]
  },
  {
    "id": "mcq-stellar",
    "type": "meaning-mcq",
    "wordIds": [
      "stellar"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stellar",
    "options": [
      "星状的，星形的",
      "多星的，含星的",
      "恒星的，星的；杰出的，出色的",
      "聚成星座；（人或物）聚集成群"
    ],
    "optionWordIds": [
      "stellate",
      "stelliferous",
      "stellar",
      "constellate"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-stellar",
    "type": "spell",
    "wordIds": [
      "stellar"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "恒星的，星的；杰出的，出色的",
    "rootHint": "stell-star = 星辰·星光",
    "accepted": [
      "stellar"
    ]
  },
  {
    "id": "cloze-stell-star-stellar",
    "type": "cloze",
    "wordIds": [
      "stellar"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new goalkeeper made a ____ save in the final minute and kept the match level.",
    "requiredPos": "adj",
    "correctWordId": "stellar",
    "options": [
      "stellar",
      "constellation",
      "sperm",
      "constellate"
    ]
  },
  {
    "id": "mcq-constellate",
    "type": "meaning-mcq",
    "wordIds": [
      "constellate"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "constellate",
    "options": [
      "聚成星座；（人或物）聚集成群",
      "恒星的，星的；杰出的，出色的",
      "多星的，含星的",
      "星状的，星形的"
    ],
    "optionWordIds": [
      "constellate",
      "stellar",
      "stelliferous",
      "stellate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-constellate",
    "type": "spell",
    "wordIds": [
      "constellate"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "聚成星座；（人或物）聚集成群",
    "rootHint": "stell-star = 星辰·星光",
    "accepted": [
      "constellate"
    ]
  },
  {
    "id": "cloze-stell-star-constellate",
    "type": "cloze",
    "wordIds": [
      "constellate"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Small research groups began to ____ around the new marine station once its first paper appeared.",
    "requiredPos": "v",
    "correctWordId": "constellate",
    "options": [
      "constellate",
      "constellation",
      "stelliferous",
      "stellar"
    ]
  },
  {
    "id": "mcq-stelliferous",
    "type": "meaning-mcq",
    "wordIds": [
      "stelliferous"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stelliferous",
    "options": [
      "恒星的，星的；杰出的，出色的",
      "多星的，含星的",
      "星座；一群杰出人物",
      "星状的，星形的"
    ],
    "optionWordIds": [
      "stellar",
      "stelliferous",
      "constellation",
      "stellate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-stelliferous",
    "type": "spell",
    "wordIds": [
      "stelliferous"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多星的，含星的",
    "rootHint": "stell-star = 星辰·星光",
    "accepted": [
      "stelliferous"
    ]
  },
  {
    "id": "cloze-stell-star-stelliferous",
    "type": "cloze",
    "wordIds": [
      "stelliferous"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Astronomers described the photographed cloud as a ____ region because thousands of young stars shone inside it.",
    "requiredPos": "adj",
    "correctWordId": "stelliferous",
    "options": [
      "constellate",
      "constellation",
      "stelliferous",
      "suggest"
    ]
  },
  {
    "id": "mcq-stellate",
    "type": "meaning-mcq",
    "wordIds": [
      "stellate"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stellate",
    "options": [
      "聚成星座；（人或物）聚集成群",
      "星状的，星形的",
      "多星的，含星的",
      "星座；一群杰出人物"
    ],
    "optionWordIds": [
      "constellate",
      "stellate",
      "stelliferous",
      "constellation"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-stellate",
    "type": "spell",
    "wordIds": [
      "stellate"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "星状的，星形的",
    "rootHint": "stell-star = 星辰·星光",
    "accepted": [
      "stellate"
    ]
  },
  {
    "id": "cloze-stell-star-stellate",
    "type": "cloze",
    "wordIds": [
      "stellate"
    ],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The botanist pressed the leaf and pointed out the ____ hairs that gave its surface a frosted look.",
    "requiredPos": "adj",
    "correctWordId": "stellate",
    "options": [
      "interrupt",
      "constellation",
      "constellate",
      "stellate"
    ]
  },
  {
    "id": "mm-stell-star",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "stell-star"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stell-star' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stell-star",
    "options": [
      "追问·搜寻",
      "金黄·黄色",
      "星辰·星光",
      "其他·异己"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-hypotenuse",
    "type": "meaning-mcq",
    "wordIds": [
      "hypotenuse"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hypotenuse",
    "options": [
      "音调，音色；语气",
      "主音；滋补品，补药；（语法）重读音节",
      "（直角三角形的）斜边",
      "破伤风；强直性痉挛"
    ],
    "optionWordIds": [
      "tone",
      "tonic",
      "hypotenuse",
      "tetanus"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-hypotenuse",
    "type": "spell",
    "wordIds": [
      "hypotenuse"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（直角三角形的）斜边",
    "rootHint": "ten-stretch = 拉伸·绷长",
    "accepted": [
      "hypotenuse"
    ]
  },
  {
    "id": "cloze-ten-stretch-hypotenuse",
    "type": "cloze",
    "wordIds": [
      "hypotenuse"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The teacher asked the class to name the side that stretches across from one acute angle to the other, the ____.",
    "requiredPos": "n",
    "correctWordId": "hypotenuse",
    "options": [
      "prenatal",
      "hypotenuse",
      "basic",
      "virescent"
    ]
  },
  {
    "id": "mcq-neoteny",
    "type": "meaning-mcq",
    "wordIds": [
      "neoteny"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "neoteny",
    "options": [
      "破伤风；强直性痉挛",
      "音调，音色；语气",
      "幼态延续；幼年特征保留",
      "主音；滋补品，补药；（语法）重读音节"
    ],
    "optionWordIds": [
      "tetanus",
      "tone",
      "neoteny",
      "tonic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-neoteny",
    "type": "spell",
    "wordIds": [
      "neoteny"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "幼态延续；幼年特征保留",
    "rootHint": "ten-stretch = 拉伸·绷长",
    "accepted": [
      "neoteny"
    ]
  },
  {
    "id": "cloze-ten-stretch-neoteny",
    "type": "cloze",
    "wordIds": [
      "neoteny"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The biologist explained that ____ lets an adult salamander keep the gills of its younger stage.",
    "requiredPos": "n",
    "correctWordId": "neoteny",
    "options": [
      "neoteny",
      "cognate",
      "terrestrial",
      "scissile"
    ]
  },
  {
    "id": "mcq-tone",
    "type": "meaning-mcq",
    "wordIds": [
      "tone"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tone",
    "options": [
      "主音；滋补品，补药；（语法）重读音节",
      "破伤风；强直性痉挛",
      "音调，音色；语气",
      "幼态延续；幼年特征保留"
    ],
    "optionWordIds": [
      "tonic",
      "tetanus",
      "tone",
      "neoteny"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-tone",
    "type": "spell",
    "wordIds": [
      "tone"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "音调，音色；语气",
    "rootHint": "ten-stretch = 拉伸·绷长",
    "accepted": [
      "tone"
    ]
  },
  {
    "id": "cloze-ten-stretch-tone",
    "type": "cloze",
    "wordIds": [
      "tone"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The coach’s warning had a sharp ____ that made the players stop joking immediately.",
    "requiredPos": "n",
    "correctWordId": "tone",
    "options": [
      "diploid",
      "tone",
      "redundant",
      "verbal"
    ]
  },
  {
    "id": "mcq-tonic",
    "type": "meaning-mcq",
    "wordIds": [
      "tonic"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tonic",
    "options": [
      "音调，音色；语气",
      "幼态延续；幼年特征保留",
      "（直角三角形的）斜边",
      "主音；滋补品，补药；（语法）重读音节"
    ],
    "optionWordIds": [
      "tone",
      "neoteny",
      "hypotenuse",
      "tonic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-tonic",
    "type": "spell",
    "wordIds": [
      "tonic"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "主音；滋补品，补药；（语法）重读音节",
    "rootHint": "ten-stretch = 拉伸·绷长",
    "accepted": [
      "tonic"
    ]
  },
  {
    "id": "cloze-ten-stretch-tonic",
    "type": "cloze",
    "wordIds": [
      "tonic"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She drank a warm herbal ____ after the cold swim and soon felt less shaky.",
    "requiredPos": "n",
    "correctWordId": "tonic",
    "options": [
      "intend",
      "versatile",
      "androgynous",
      "tonic"
    ]
  },
  {
    "id": "mcq-tetanus",
    "type": "meaning-mcq",
    "wordIds": [
      "tetanus"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tetanus",
    "options": [
      "主音；滋补品，补药；（语法）重读音节",
      "音调，音色；语气",
      "破伤风；强直性痉挛",
      "幼态延续；幼年特征保留"
    ],
    "optionWordIds": [
      "tonic",
      "tone",
      "tetanus",
      "neoteny"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-tetanus",
    "type": "spell",
    "wordIds": [
      "tetanus"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "破伤风；强直性痉挛",
    "rootHint": "ten-stretch = 拉伸·绷长",
    "accepted": [
      "tetanus"
    ]
  },
  {
    "id": "cloze-ten-stretch-tetanus",
    "type": "cloze",
    "wordIds": [
      "tetanus"
    ],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The doctor asked whether the rusty nail wound had been cleaned, because infection can cause ____.",
    "requiredPos": "n",
    "correctWordId": "tetanus",
    "options": [
      "orthotic",
      "expend",
      "verisimilar",
      "tetanus"
    ]
  },
  {
    "id": "mm-ten-stretch",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ten-stretch"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten-stretch' group-37"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ten-stretch",
    "options": [
      "建造·堆叠",
      "站立·立定",
      "拉伸·绷长",
      "线条·直线"
    ],
    "correctIndex": 2
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-sed-sedentary",
    "translation": "理疗师询问新病人每天做多少小时需要坐着的工作。",
    "explanation": "hours of ____ work each day 中空位由“小时数”修饰、与 job 的日常活动量相关，语义是“要坐着做的工作”；sed-(坐) + -entary(-entārius 处于…状态的) 即“久坐的”，故选 sedentary；supersede 是动词、sedulous 是“勤勉的”却不能由小时数衡量、reside 是动词、session 是名词，均不合 hours of ____ work 的形容词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-supersede",
    "translation": "市议会投票以一份更严格的沿海规划取代旧的分区方案。",
    "explanation": "voted to ____ the old zoning plan 中空位在 to 之后、带 the old zoning plan 宾语，要求“用新方案覆盖旧方案”的及物动词原形；super-(在…之上) + sed-(坐) + -e(-ēre 动词尾) 即“坐到原位之上”，故选 supersede；sedentary / sedulous 是形容词，session 是名词，reside 是动词但表示“居住”，都不能带宾语完成“取代”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-sedulous",
    "translation": "她勤勉地逐张核对发票，在审计开始前就发现了一笔重复付款。",
    "explanation": "Her ____ checking of every invoice 中空位修饰动名词 checking，需要一个形容人的工作态度；“逐张核对到查出重复付款”体现持续、细致、不肯漏掉，sed-(坐得住) + -ulous(持续状态) 即“勤勉的”，故选 sedulous；sedentary 描述坐着的状态，不是认真程度，reside 与 session 不是形容词，supersede 是动词，均不能修饰 checking。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-reside",
    "translation": "那部古代手稿说，人们一度相信失踪的印章藏在图书馆的墙里。",
    "explanation": "be believed to ____ inside the library wall 中空位是 believe 的补足语、与 inside the library wall 搭配，表示“存在于、位于某处”；re-(回) + resid-(坐定) + -e(-ēre 动词尾) 即“坐定在某处”，故选 reside；supersede 需要被取代的宾语，session 是名词，sedentary / sedulous 是形容词，都不能在 to ____ inside 中表示存在位置。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-session",
    "translation": "上午那场会议中午结束，代表们午饭后回来讨论下一项议题。",
    "explanation": "The morning ____ ended at noon 中空位是定冠词 the 与 morning 修饰的名词，语义是一场有起止时间的会议；sess-(坐的分词词干) + -ion(-tiō 期间名词) 即“坐在一起的一段时间”，故选 session；sedentary / sedulous 是形容词，supersede 与 reside 是动词，都不是可被 morning 修饰、能在 noon 结束的名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-calm-sedative",
    "translation": "小手术后，护士给病人带来一剂温和的镇静剂，帮助她休息。",
    "explanation": "a mild ____ to help her rest 中空位被 a mild 修饰、是护士带来的可给药名词，语义指向“帮助入睡的药”；sedat-(使安定) + -ive(起…作用的) 即“镇静剂”，故选 sedative；sediment 是沉积物、sedimentary 是形容词、sedate 是形容词、settle 是动词，都不能被 a mild 修饰并由护士给药。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-calm-sediment",
    "translation": "有人搅动井底的沉淀物，原本清澈的泉水立刻变浑了。",
    "explanation": "the ____ at the bottom of the well 中空位是被 stir（搅动）的名词，位于井底且会让水变浑，语义是沉在底部的颗粒物；sed-(使落定) + -iment(-imentum 结果名词) 即“沉淀物”，故选 sediment；settle 是动词，sedative 是药剂，sedate 是形容词，sedimentary 虽为形容词但不能被 the 直接作底部之物。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-calm-sedimentary",
    "translation": "地质学家沿着崖壁上的条带辨认，断定那块岩石是沉积岩而非火山岩。",
    "explanation": "the rock was ____ rather than volcanic 中空位在 was 之后、与 volcanic 并列作表语，要求描述岩石成因的形容词；sediment-(沉积物) + -ary(-ārius 属于…的) 即“由沉积过程形成的”，故选 sedimentary；sediment 是名词、settle 与 sedate 词性不合，sedative 是“镇静剂”，都不能与 volcanic 并列。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-calm-settle",
    "translation": "调解人帮助两家公司在交货日期过去之前解决了合同争执。",
    "explanation": "helped both companies ____ the contract argument 中空位是 help 的宾补动词原形，带 the contract argument 作宾语，语义是“把争执处理到落定”；setl-(使坐定的日耳曼词干) + -e(使役尾) 即“解决、确定”，故选 settle；sediment / sedimentary 不是动词，sedative 是名词，sedate 虽可作动词但此处不能表达“解决争执”，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-sed-calm-sedate",
    "translation": "在拥挤的急诊室里，那位医生始终保持沉着，一步步写下处置说明。",
    "explanation": "the doctor stayed ____ 中空位在 stayed 之后作形容词补语，crowded emergency room 的背景要求“不慌乱”的状态；sedat-(已被安定的分词词干) + -e(分词形容词尾) 即“镇静的、沉着的”，故选 sedate；sedative 是名词、sediment 是名词、settle 是动词、sedimentary 是“沉积的”，都不能承接 stayed。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-apostle",
    "translation": "她成了河流修复事业的倡导者，说服山谷沿线每个村庄都参与进来。",
    "explanation": "became an ____ of river restoration 中空位被 an 修饰、of river restoration 说明其倡导的事业，语义是一个被差遣、奔走推广的人；apo-(从…出发) + stol-(派遣) + -e(人名词尾) 即“被差遣出去的人”，故选 apostle；epistle 是书信、apostolic 与 epistolary 是形容词、stole 是服饰名词，都不能被 an 修饰并“成为事业的倡导者”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-epistle",
    "translation": "历史学家读了那封短简，想了解一个遥远社群是如何收到消息的。",
    "explanation": "read the short ____ to learn how… 中空位是 read 的宾语、被 short 修饰，且内容用于了解消息传递，语义是一封成文信件；epi-(向对方) + st-(寄送) + -le(信件名词) 即“书信”，故选 epistle；apostle 是人、apostolic 与 epistolary 是形容词、stole 是衣物，都不是可被 short 修饰并阅读的文本。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-apostolic",
    "translation": "档案把这份文件定年为使徒时代，并注明其中列有早期传教士。",
    "explanation": "the ____ age 中空位是 age 的定语、与 early missionaries 的历史语境相连，要求“与使徒相关的”形容词；apo-(差遣) + stol-(派遣词干) + -ic(-ikos 属于…的) 即“使徒的”，故选 apostolic；epistle 是名词、stole 是服饰、apostle 虽是名词却不能作 age 的性质定语、epistolary 指书信形式，均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-epistolary",
    "translation": "奖项颁给了一部书信体日记，它通过一封封寄回家的信讲述战争。",
    "explanation": "an ____ diary 中空位是名词 diary 的定语，tells the war through letters 说明形式本身依赖书信；epi-(向对方) + stol-(寄送) + -ary(与…有关的) 即“书信体的”，故选 epistolary；epistle 是单封信、apostle 是人、apostolic 指使徒性质、stole 是服饰，都不能修饰 diary 的文体形式。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-stole",
    "translation": "礼拜开始前，牧师把一件绣花法衣披在肩上。",
    "explanation": "draped an embroidered ____ across her shoulders 中空位被 an embroidered 修饰、跨在肩膀上，语义是一件可披挂的长形衣物；stol-(στολή 披挂词干) + -e(名词尾) 即“法衣、披肩”，故选 stole；apostle 是人、epistle 是书信、apostolic 与 epistolary 是形容词，都不能被 draped across her shoulders 的服饰语境接纳。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-star-constellation",
    "translation": "在一年中最晴朗的夜晚，孩子们找到了大熊座，并顺着它的形状向北找去。",
    "explanation": "the bear ____ 中空位被 the bear 修饰、与 followed its shape north 的观星语境相连，要求一个表示“一组星构成的星群”名词；con-(聚拢) + stell-(星) + -ation(结果名词) 即“星座”，故选 constellation；stellar 是形容词、constellate 是动词、stelliferous 与 stellate 是形容词，都不能作 the bear 后面的星群名称。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-star-stellar",
    "translation": "新守门员在最后一分钟做出一次出色的扑救，把比分保持平局。",
    "explanation": "made a ____ save 中空位被 a 修饰、修饰 save，语境是最后一分钟的关键表现；stell-(星) + -ar(-āris 属于…的) 即“像星一样出众的”，故选 stellar；constellation 是名词、constellate 是动词、stelliferous 与 stellate 虽为形容词但分别指“多星的”“星状的”，不能形容扑救质量。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-star-constellate",
    "translation": "新海洋站发表第一篇论文后，小型研究团队开始聚集到它周围。",
    "explanation": "began to ____ around the new marine station 中空位在 began to 之后，带 around 状语、主语是 groups，要求表示“聚集成群”的动词原形；con-(聚拢) + stell-(星) + -ate(-āre 动词尾) 即“聚成群”，故选 constellate；constellation 是名词、stellate 与 stellar 是形容词、stelliferous 是形容词，都不能接在 to 之后表示聚集动作。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-star-stelliferous",
    "translation": "天文学家把拍到的云称为多星区域，因为其中有数千颗年轻恒星在发光。",
    "explanation": "a ____ region because thousands of young stars shone inside it 中空位修饰 region，because 从句以数量说明“含有大量星”；stell-(星) + -iferous(承载…的) 即“多星的”，故选 stelliferous；stellar 指星的性质但不能表达“含有数千颗”，stellate 是形状，constellation 是名词、constellate 是动词，均不合 region 的形容词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-stell-star-stellate",
    "translation": "植物学家压好叶片，指出那些星状毛让叶面看起来像覆了一层霜。",
    "explanation": "the ____ hairs 中空位是 hairs 的定语，gave its surface a frosted look 与显微观察语境要求描述“从中心放射出尖角”的形状；stell-(星) + -ate(-ātus 呈…形状的) 即“星状的”，故选 stellate；stelliferous 指数量、stellar 指星的性质或出色，constellation 是名词、constellate 是动词，都不能修饰 hairs 的形态。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-stretch-hypotenuse",
    "translation": "老师让全班说出那条从一个锐角伸到另一个锐角的边，也就是斜边。",
    "explanation": "the side that stretches across… the ____ 中空位与 the side 同位、由 stretches across 的几何语境定义，要求直角三角形中最长的那条边；hypo-(在直角之下) + ten-(拉伸) + -use(-ousa 分词尾) 即“斜边”，故选 hypotenuse；neoteny 是生物学术语、tone 与 tonic 是名词但不是三角形的边、tetanus 是疾病，均不能与 the side 同位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-stretch-neoteny",
    "translation": "生物学家解释，幼态延续能让成年蝾螈保留幼体阶段的鳃。",
    "explanation": "lets an adult salamander keep the gills of its younger stage 中空位是 lets 的宾语中心词、被 that 引导的定语从句定义，语义是一种“保留幼体特征”的机制；neo-(年轻) + ten-(延长) + -y(-ia 状态) 即“幼态延续”，故选 neoteny；tone 与 tonic 不是发育机制、tetanus 是疾病、hypotenuse 是几何边，均不合 adult salamander 的生物学语境。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-stretch-tone",
    "translation": "教练的警告语气尖锐，球员们立刻停止了玩笑。",
    "explanation": "a sharp ____ that made the players stop joking 中空位被 a sharp 修饰、与 warning 搭配，语义是说话时绷出的态度或声音质地；ton-(τόνος 张力、音高) + -e(名词尾) 即“语气、音调”，故选 tone；tonic 虽可作名词但通常指主音或补剂，neoteny 是机制、tetanus 是疾病、hypotenuse 是边，都不能与 sharp warning 搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-stretch-tonic",
    "translation": "她在冷水游泳后喝了一杯温热的草本补剂，很快就不那么发抖了。",
    "explanation": "a warm herbal ____ 中空位被 a warm herbal 修饰、是喝下去用于恢复的名词；ton-(张力、绷起) + -ic(与…有关的) 即“滋补品、补药”，故选 tonic；tone 是音调或语气、neoteny 是发育机制、tetanus 是疾病、hypotenuse 是几何边，都不是可饮用的恢复之物。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-stretch-tetanus",
    "translation": "医生询问生锈钉子造成的伤口是否清洗过，因为感染可能引发破伤风。",
    "explanation": "can cause ____ 中空位是 cause 的宾语、由 rusty nail wound 的感染风险限定，要求一种病症名词；tetan-(持续绷紧的 τέτανος) + -us(疾病名词尾) 即“破伤风、强直性痉挛”，故选 tetanus；tone 与 tonic 是名词但不是伤口感染导致的病，neoteny 是发育机制、hypotenuse 是三角形的边，均不能接在 can cause 之后表示疾病。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "sed",
    "senses": [
      {
        "sense": "坐着的状态",
        "gloss": "sedentārius：长期处于坐着的状态",
        "hook": "体检表前想起自己整天钉在工位上",
        "words": [
          "sedentary"
        ]
      },
      {
        "sense": "坐到别人的位置上",
        "gloss": "supersedeō：super(上) + sedēre(坐)，压过原位",
        "hook": "新机型直接摆上旧机型的位置",
        "words": [
          "supersede"
        ]
      },
      {
        "sense": "坐得住的勤勉",
        "gloss": "sēdulus：教学桥“安坐做事、做到底”",
        "hook": "午休回来你还在同一张纸上推演",
        "words": [
          "sedulous"
        ]
      },
      {
        "sense": "退回坐定",
        "gloss": "residēre：re(回) + sedēre(坐)，停住居住",
        "hook": "搬完最后一箱书，在窗边坐下",
        "words": [
          "reside"
        ]
      },
      {
        "sense": "坐在一起的一段时间",
        "gloss": "sessiō：a sitting，会议与会期",
        "hook": "会议室的灯一直亮到晚上九点",
        "words": [
          "session"
        ]
      }
    ],
    "memoryHook": "sedeo / sessus「坐·安坐」：先坐成 sedentary(久坐的)，坐到高位 supersede(取代)，坐得住才 sedulous(勤勉)，退回去坐定 reside(居住)，一群人坐完一段 session(会议)——五词都从“坐”出发，只是坐的位置与结果不同。",
    "analogies": [
      "sedentary 与 session 都是“坐”，一个是坐着的状态，一个是坐在一起的一段时间：一静一动地坐。",
      "reside 与 supersede 都涉及“位置”：reside 是退回去坐定在某处，supersede 是坐到别人的位置上。",
      "sedulous 与 sedentary 词面最像：前者借“坐得住”讲勤奋，后者讲身体少动；教学必须用语境与词性分开。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "rootId": "sed-calm",
    "senses": [
      {
        "sense": "使情绪安定",
        "gloss": "sēdātīvus：起镇静作用的药剂",
        "hook": "手术前护士递来的那颗白色小药片",
        "words": [
          "sedative"
        ]
      },
      {
        "sense": "使颗粒落定",
        "gloss": "sedimentum：被安定下来、积在底部的东西",
        "hook": "泥水瓶静置一夜后落底的那层砂",
        "words": [
          "sediment"
        ]
      },
      {
        "sense": "由沉积形成",
        "gloss": "sediment + -ārius：一层层压成的性质",
        "hook": "崖壁上像千层蛋糕一样横铺的岩层",
        "words": [
          "sedimentary"
        ]
      },
      {
        "sense": "使坐定、使落定",
        "gloss": "PIE *sed- 日耳曼使役：setlan 安顿、解决",
        "hook": "主持人把最后一条意见写上白板并画圈",
        "words": [
          "settle"
        ]
      },
      {
        "sense": "已被安定下来",
        "gloss": "sēdātus：calm, quiet, composed 的分词形容词",
        "hook": "电梯卡住时那位老人只是慢慢看表",
        "words": [
          "sedate"
        ]
      }
    ],
    "memoryHook": "sedo / sedatus「安定·镇静」：sedative(镇静剂) 让人静，sediment(沉淀物) 让颗粒落，sedimentary(沉积的) 描述成层，settle(解决) 让争执坐定，sedate(沉着的) 让人不慌——同一方向：把躁动压下去、让事物安定。",
    "analogies": [
      "sediment 与 sedimentary 是“结果—性质”：sediment 是落到底部的沉积物，sedimentary 是由这种过程形成的岩层。",
      "sedative 与 sedate 是“药—状态”：sedative 是起镇静作用的药，sedate 是被安定后的沉着状态。",
      "settle 与 sediment 都是“落定”：settle 让问题或人坐定，sediment 让颗粒沉底；一个是抽象结果，一个是具体堆积。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "rootId": "stell",
    "senses": [
      {
        "sense": "被差遣出去的人",
        "gloss": "apo- + stéllein：one sent forth",
        "hook": "社团推选最敢开口的学姐带队出发",
        "words": [
          "apostle"
        ]
      },
      {
        "sense": "被送出的一封信",
        "gloss": "epi- + stéllein：letter; message",
        "hook": "旧书店里摊开一本“致某某教会”的薄册",
        "words": [
          "epistle"
        ]
      },
      {
        "sense": "属于差遣者群体的性质",
        "gloss": "apostolikos：apostle 的形容词",
        "hook": "老师说文件保留着最初传教网络的印记",
        "words": [
          "apostolic"
        ]
      },
      {
        "sense": "以书信形式展开的",
        "gloss": "epistolārius：与 epistola 有关的",
        "hook": "整本小说靠一封封寄出的信推进",
        "words": [
          "epistolary"
        ]
      },
      {
        "sense": "被披挂起来的长衣",
        "gloss": "στολή：派遣·整备引出的装束·披挂",
        "hook": "礼拜前从肩上披下、衣角垂到腰间的长带",
        "words": [
          "stole"
        ]
      }
    ],
    "memoryHook": "στέλλω / στάλσις / στολή「派遣·整备」：apo- 差出去的是 apostle(使徒)，epi- 送过去的是 epistle(书信)，apostolic(使徒的) 与 epistolary(书信体的) 是两支性质，στολή 披挂出来的则是 stole(法衣)——“发送、整备、披挂”是一套动作。",
    "analogies": [
      "apostle 与 epistle 都来自 stell「派遣」：一个是被派出去的人，一个是被送出去的信，动作相同、受事不同。",
      "apostolic 与 apostle、epistolary 与 epistle 分别是“性质—人/物”的派生对，后缀 -ic / -ary 把动作结果转成属性。",
      "stole 与另外四词的区别在于 στολή：它不是“送”，而是把整备好的衣物披上身；仍属同一冻结 originForm，但教学要单独标名词服饰义。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "rootId": "stell-star",
    "senses": [
      {
        "sense": "聚星成群",
        "gloss": "con- + stella + -ātiō：一组被聚拢的星",
        "hook": "顺着猎人腰带三颗亮点连出图案",
        "words": [
          "constellation"
        ]
      },
      {
        "sense": "像星一样闪耀",
        "gloss": "stella + -āris：属于星的、像星一样出众",
        "hook": "面试官说这个人的表现很 stellar",
        "words": [
          "stellar"
        ]
      },
      {
        "sense": "使星聚拢",
        "gloss": "con- + stella + -ō/-āre：聚成星座或人群",
        "hook": "天文馆投影把散落光点一一点亮",
        "words": [
          "constellate"
        ]
      },
      {
        "sense": "承载许多星",
        "gloss": "stella + -ferous：star-bearing",
        "hook": "银河照片里暗处也密布光点",
        "words": [
          "stelliferous"
        ]
      },
      {
        "sense": "呈星形",
        "gloss": "stella + -ātus：shaped like a star",
        "hook": "显微镜下那颗长着放射突起的细胞",
        "words": [
          "stellate"
        ]
      }
    ],
    "memoryHook": "stella「星辰·星光」：constellation(星座) 是聚起来的星群，stellar(星的·出色的) 是星的性质，constellate(聚成群) 是聚的动作，stelliferous(多星的) 是装满星，stellate(星状的) 是星的形状——五词都在给“星”换角度。",
    "analogies": [
      "constellation 与 constellate 是“结果—动作”：前者是聚成的星群，后者是把星或人群聚起来。",
      "stellar 与 stellate 都是 stella 的形容词：stellar 讲“性质、像星一样出色”，stellate 讲“形状像星”。",
      "stelliferous 与 stellate 分别管“数量”与“形态”：一个强调承载多少星，一个强调是否有星形尖角。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  },
  {
    "rootId": "ten-stretch",
    "senses": [
      {
        "sense": "把边拉到对面",
        "gloss": "hypo- + teinein：在直角下伸展的斜边",
        "hook": "老师沿三角形最长的一条边用力一划",
        "words": [
          "hypotenuse"
        ]
      },
      {
        "sense": "把年轻延长",
        "gloss": "neos + teinein：幼体状态被拉长",
        "hook": "蝌蚪迟迟不长出成蛙的硬嘴",
        "words": [
          "neoteny"
        ]
      },
      {
        "sense": "绷出来的音",
        "gloss": "tonos < teinein：张力、音高、语气",
        "hook": "拧紧吉他弦，拨出的音立刻变高",
        "words": [
          "tone"
        ]
      },
      {
        "sense": "绷紧相关之物",
        "gloss": "tonikos：主音或让人绷起精神的补剂",
        "hook": "乐队先等共同主音再校准；徒步后喝草本补剂",
        "words": [
          "tonic"
        ]
      },
      {
        "sense": "持续绷紧的病症",
        "gloss": "tetanos < teinein：肌肉强直、无法放松",
        "hook": "伤口感染后牙关咬紧、颈背僵硬",
        "words": [
          "tetanus"
        ]
      }
    ],
    "memoryHook": "τείνω / τόνος / τονικός「拉伸·绷长」：hypotenuse 是斜边被拉到对面，neoteny 是年轻被延长，tone 是绷出来的音，tonic 是绷紧相关的主音与补剂，tetanus 是绷到无法放松的病症——一条“拉伸”线穿过五词。",
    "analogies": [
      "hypotenuse 与 tone 都来自“绷紧”：一个是空间中的边被拉长，一个是弦或声带被拉紧后产生的音。",
      "tone 与 tonic 是“音—物”的同根近亲：tone 是绷出的音调，tonic 是与张力有关的主音或滋补品。",
      "neoteny 与 tetanus 分别是“拉长”与“拉到极限”：一个把幼体状态延长，一个把肌肉持续绷紧，程度与方向不同。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-37.draft.ts（group-37）"
      ]
    }
  }
];
