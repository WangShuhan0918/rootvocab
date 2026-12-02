/**
 * 组批次 group-01（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "orthodox",
    "surface": "orthodox",
    "ipa": {
      "uk": "/ˈɔːθədɒks/",
      "us": "/ˈɔɹθədɑks/"
    },
    "pos": "adj",
    "rootIds": [
      "orth"
    ],
    "cefr": "B2",
    "frequencyRank": 8500,
    "difficulty": 2,
    "gloss": "正统的；传统的",
    "decomposition": [
      {
        "form": "orth",
        "lemma": "orthos（直的、正确的）",
        "type": "root",
        "lang": "greek",
        "coreImage": "直·正"
      },
      {
        "form": "dox",
        "lemma": "-doxa",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "观点·信条"
      }
    ],
    "morphemeGloss": "orth-(直·正) + -dox(观点)：被认为是正确而沿袭的观点 → 正统的、传统的",
    "mnemonic": "ortho(笔直) + dox(看法)：长辈用一把直尺把你的“旁门左道”看法压直 → orthodox belief 正统信仰",
    "examples": [
      {
        "en": "The pianist rejected orthodox training and taught himself through late-night recordings.",
        "zh": "这位钢琴家拒绝正统训练，靠深夜听录音自学成才。"
      }
    ],
    "collocations": [
      "orthodox belief",
      "orthodox practice",
      "remain orthodox"
    ],
    "synonyms": [
      "traditional",
      "conventional"
    ],
    "antonyms": [
      "unorthodox",
      "radical"
    ],
    "cognates": [
      "orthodontist",
      "orthopedic",
      "orthographic",
      "orthotic"
    ],
    "irregularities": [
      "root-teaching-required：orthodox 的含义表面像“传统”，教学锚点是 orth- 的“正”——传统意见之所以正统，是因为被共同体承认为正确；再借 -dox(观点) 把抽象信条接回词根。",
      "dox 在现代英语中不易独立识别，须与 -logy 等希腊来源后缀一起讲。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orthodox'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₃erdʰ-|*deḱ-}}\nFrom Late {{inh|en|enm|orthodoxe}}, from {{der|en|frm|orthodoxe}} and its [[etymon]] {{der|en|la-lat|orthodoxus}}, from {{der|en|grc|ὀρθόδοξος}}, from {{m|grc|ὀρθός|t=straight}} + {{m|grc|δόξα|t=opinion}}. Displaced native {{noncog|ang|wuldorlīċ}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/orthodox",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "orthodontist",
    "surface": "orthodontist",
    "ipa": {
      "uk": "/ˌɔː(ɹ)θəˈdɒntɪst/",
      "us": "/ˌɔː(ɹ)θəˈdɒntɪst/"
    },
    "pos": "n",
    "rootIds": [
      "orth"
    ],
    "cefr": "C1",
    "frequencyRank": 15500,
    "difficulty": 2,
    "gloss": "正畸医生",
    "decomposition": [
      {
        "form": "orth",
        "lemma": "orthos（直的、正确的）",
        "type": "root",
        "lang": "greek",
        "coreImage": "直·正"
      },
      {
        "form": "odont",
        "lemma": "-odous",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "牙齿"
      },
      {
        "form": "ist",
        "lemma": "-istes",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "专业从业者"
      }
    ],
    "morphemeGloss": "orth-(直) + odont(牙) + -ist(从业者)：把牙齿排直的人 → 正畸医生",
    "mnemonic": "在牙科诊所看墙上的排牙尺：正畸医生的工作就是用托槽把 teeth 排成 orth(直) 线",
    "examples": [
      {
        "en": "The orthodontist adjusted the wires before deciding whether the braces could come off.",
        "zh": "正畸医生调整了弓丝，再决定牙套能否拆除。"
      }
    ],
    "collocations": [
      "consult an orthodontist",
      "orthodontist appointment",
      "licensed orthodontist"
    ],
    "synonyms": [
      "braces specialist",
      "dental specialist"
    ],
    "cognates": [
      "orthodox",
      "orthopedic",
      "orthographic",
      "orthotic"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orthodontist'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|orthodontic|-ist<id:person>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/orthodontist",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "orthopedic",
    "surface": "orthopedic",
    "ipa": {
      "uk": "/ˌɔɹθəˈpidɪk/",
      "us": "/ˌɔɹθəˈpidɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "orth"
    ],
    "cefr": "C1",
    "frequencyRank": 12500,
    "difficulty": 2,
    "gloss": "骨科的；矫形的",
    "decomposition": [
      {
        "form": "orth",
        "lemma": "orthos（直的、正确的）",
        "type": "root",
        "lang": "greek",
        "coreImage": "直·正"
      },
      {
        "form": "ped",
        "lemma": "-pais, paidos",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "儿童"
      },
      {
        "form": "ic",
        "lemma": "-ikos",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "……的"
      }
    ],
    "morphemeGloss": "orth-(矫正) + ped(儿童) + -ic(……的)：原指矫正儿童骨骼的 → 骨科的、矫形的",
    "mnemonic": "把“ped(孩子)”想成坐在骨科长椅上的小患者，医生的任务是 orth(把弯曲的骨骼摆直)",
    "examples": [
      {
        "en": "After the fracture, she attended orthopedic physiotherapy three times a week.",
        "zh": "骨折后，她每周做三次骨科物理治疗。"
      }
    ],
    "collocations": [
      "orthopedic surgery",
      "orthopedic surgeon",
      "orthopedic clinic"
    ],
    "synonyms": [
      "musculoskeletal",
      "orthopaedic"
    ],
    "cognates": [
      "orthodox",
      "orthodontist",
      "orthographic",
      "orthotic"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orthopedic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:orthopédique|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/orthopedic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "orthographic",
    "surface": "orthographic",
    "ipa": {
      "uk": "/ˌɔːθəˈɡɹæfɪk/",
      "us": "/ˌɔːɹθəˈɡɹæfɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "orth"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 3,
    "gloss": "正字法的；拼写规范的",
    "decomposition": [
      {
        "form": "orth",
        "lemma": "orthos（直的、正确的）",
        "type": "root",
        "lang": "greek",
        "coreImage": "直·正"
      },
      {
        "form": "graph",
        "lemma": "-graphein",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "书写"
      },
      {
        "form": "ic",
        "lemma": "-ikos",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "……的"
      }
    ],
    "morphemeGloss": "orth-(正确) + graph(书写) + -ic(……的)：书写被规范为正确形式的 → 正字法的、拼写规范的",
    "mnemonic": "编辑在稿纸上画出 straight(直) 红线：graph(写) 必须 orth(写得正确)，否则退回重排",
    "examples": [
      {
        "en": "The textbook includes an orthographic section for learners who confuse British and American spellings.",
        "zh": "这本教材专设正字法部分，帮助学习者区分英式与美式拼写。"
      }
    ],
    "collocations": [
      "orthographic rules",
      "orthographic awareness",
      "orthographic variation"
    ],
    "synonyms": [
      "spelling-related",
      "orthographical"
    ],
    "cognates": [
      "orthodox",
      "orthodontist",
      "orthopedic",
      "orthotic"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orthographic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{affix|en|ortho-|-graph|-ic}}. Compare {{cog|fr|orthographique}}, {{uder|en|la|-}} {{lena}} {{m|la|orthographus}}, {{uder|en|grc|ὀρθογράφος|}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/orthographic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "orthotic",
    "surface": "orthotic",
    "ipa": {
      "uk": "/ɔː(ɹ)ˈθɒtɪk/",
      "us": "/ɔː(ɹ)ˈθɒtɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "orth"
    ],
    "cefr": "C1",
    "frequencyRank": 14500,
    "difficulty": 2,
    "gloss": "矫形的；矫正用的",
    "decomposition": [
      {
        "form": "orth",
        "lemma": "orthos（直的、正确的）",
        "type": "root",
        "lang": "greek",
        "coreImage": "直·正"
      },
      {
        "form": "otic",
        "lemma": "-otikos",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与……有关的"
      }
    ],
    "morphemeGloss": "orth-(矫正) + -otic(与……有关的)：与身体矫正有关的 → 矫形的、矫正用的",
    "mnemonic": "康复师在鞋垫背面画一条直线：orth(直) + otic，提醒这是 orthotic insole 矫形鞋垫。",
    "examples": [
      {
        "en": "The physiotherapist recommended an orthotic insert to correct the runner’s uneven gait.",
        "zh": "理疗师建议使用矫形鞋垫来矫正这名跑者不均衡的步态。"
      }
    ],
    "collocations": [
      "orthotic insole",
      "orthotic device",
      "wear an orthotic"
    ],
    "synonyms": [
      "corrective",
      "supportive",
      "therapeutic"
    ],
    "cognates": [
      "orthodox",
      "orthodontist",
      "orthopedic",
      "orthographic"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orthotic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af<surf>|ortho-|-tic|text=+|tree=1}} {{rfe|en}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/orthotic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "notice",
    "surface": "notice",
    "ipa": {
      "uk": "/ˈnəʊ.tɪs/",
      "us": "/ˈnoʊ.tɪs/"
    },
    "pos": "n",
    "rootIds": [
      "noc-know"
    ],
    "cefr": "B2",
    "frequencyRank": 2500,
    "difficulty": 1,
    "gloss": "通知；注意到",
    "decomposition": [
      {
        "form": "not",
        "lemma": "noscere（知道）",
        "type": "root",
        "lang": "latin",
        "coreImage": "知道"
      },
      {
        "form": "ice",
        "lemma": "-itia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "状态·行为名词"
      }
    ],
    "morphemeGloss": "not-(知道) + -ice(名词后缀)：使人知道某事的行为或文字 → 通知；也作动词表示“注意到”",
    "mnemonic": "办公室门上的白色通知单：not- 是“知道”，notice 就是让每个人都知道接下来停水。",
    "examples": [
      {
        "en": "The office issued a short notice about the temporary closure of the east entrance.",
        "zh": "办公室发布了一份简短通知，说明东门将暂时关闭。"
      }
    ],
    "collocations": [
      "issue a notice",
      "receive notice",
      "give notice"
    ],
    "synonyms": [
      "announcement",
      "notification"
    ],
    "antonyms": [
      "concealment"
    ],
    "cognates": [
      "notify",
      "notion",
      "noble",
      "notorious"
    ],
    "irregularities": [
      "root-teaching-required：notice 是 noc-know 的高频教学锚点——学习者熟悉“通知”，教学时把 not- 明确回指 noscere(知道)，通知的本质就是把信息带到众人面前。",
      "not- 是 nosc- 的弱化形式，比较 notice 与 incognito：两者都保留“知道”的核心，但拼写已发生 n/g 变化。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'notice'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|frm|notice}}, from the {{der|en|la|nōtitia}}. {{doublet|en|notitia}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/notice",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "notify",
    "surface": "notify",
    "ipa": {
      "uk": "/ˈnoʊtɪfaɪ/",
      "us": "/ˈnoʊtɪfaɪ/"
    },
    "pos": "v",
    "rootIds": [
      "noc-know"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "通知；告知",
    "decomposition": [
      {
        "form": "not",
        "lemma": "noscere（知道）",
        "type": "root",
        "lang": "latin",
        "coreImage": "知道"
      },
      {
        "form": "ify",
        "lemma": "-ificare",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使……"
      }
    ],
    "morphemeGloss": "not-(知道) + -ify(使……)：使某人知道信息 → 通知、告知",
    "mnemonic": "手机弹出红色通知：notify 就是把“知道”这个动作装进 ify 发射器，射向收件人。",
    "examples": [
      {
        "en": "The coordinator promised to notify every volunteer if the outdoor event moved indoors.",
        "zh": "协调员承诺，如果户外活动改在室内，会通知每位志愿者。"
      }
    ],
    "collocations": [
      "notify the police",
      "notify us immediately",
      "be notified of"
    ],
    "synonyms": [
      "inform",
      "alert",
      "tell"
    ],
    "cognates": [
      "notice",
      "notion",
      "noble",
      "notorious"
    ],
    "irregularities": [
      "root-teaching-required：notify 是本根的动词锚点——-ify(使)把 noc-know 的“知道”变成施加于他人的动作，适合与 notice 的名词义对照。",
      "not- < nosc-：词干 g 脱落并弱化为 t，不能按现代拼写把 not- 猜成“笔记”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'notify'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|notifien}}, a borrowing from {{der|en|fro|notifier}}, {{m|fro|notefiier}}.<ref name=Etymonline>{{R:Etymonline}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/notify",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "notion",
    "surface": "notion",
    "ipa": {
      "uk": "/ˈnəʊʃən/",
      "us": "/ˈnoʊʃən/"
    },
    "pos": "n",
    "rootIds": [
      "noc-know"
    ],
    "cefr": "B2",
    "frequencyRank": 5200,
    "difficulty": 2,
    "gloss": "概念；观念；想法",
    "decomposition": [
      {
        "form": "not",
        "lemma": "noscere（知道）",
        "type": "root",
        "lang": "latin",
        "coreImage": "知道"
      },
      {
        "form": "ion",
        "lemma": "-io",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "not-(知道) + -ion(结果名词)：被理解、被抓住的思想结果 → 概念、观念、想法",
    "mnemonic": "把一个模糊想法贴上标签放进抽屉：notion 是“已经知道并能说出来的概念”。",
    "examples": [
      {
        "en": "Her early notion of privacy changed once she began working in an open-plan office.",
        "zh": "她开始在开放式办公室工作后，早先对隐私的观念改变了。"
      }
    ],
    "collocations": [
      "a vague notion",
      "the notion that",
      "have no notion"
    ],
    "synonyms": [
      "concept",
      "idea",
      "belief"
    ],
    "cognates": [
      "notice",
      "notify",
      "noble",
      "notorious"
    ],
    "irregularities": [
      "root-teaching-required：notion 是 noc-know 的抽象名词锚点——-ion 表示思想结果，能帮助学习者从“通知”过渡到“概念”这类不可见的知道。",
      "notion 不等于 emotion：二者只在拼写后半部相近，词源与核心意象完全不同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'notion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ǵneh₃-}}\nFrom {{bor|en|la|nōtiō||a becoming acquainted, a taking cognizance, an examination, an investigation, a conception, idea, notion}}, from {{m|la|nōscō||to know}}. Compare {{cog|fr|notion}}. See {{m|en|know}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/notion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "noble",
    "surface": "noble",
    "ipa": {
      "uk": "/ˈnəʊbəl/",
      "us": "/ˈnoʊbəl/"
    },
    "pos": "adj",
    "rootIds": [
      "noc-know"
    ],
    "cefr": "B2",
    "frequencyRank": 6200,
    "difficulty": 2,
    "gloss": "高尚的；贵族的",
    "decomposition": [
      {
        "form": "nob",
        "lemma": "noscere（知道）",
        "type": "root",
        "lang": "latin",
        "coreImage": "知道"
      },
      {
        "form": "le",
        "lemma": "-ilis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有……性质的"
      }
    ],
    "morphemeGloss": "nob-(知名) + -le(具有……性质的)：因德行或出身而知名可敬的 → 高尚的、贵族的",
    "mnemonic": "古罗马广场上众人举手认识的名门：nob 来自“知道”，noble 就是大家都认识且敬重的人。",
    "examples": [
      {
        "en": "She described the nurse’s quiet care as a noble act that restored the patient’s dignity.",
        "zh": "她说护士默默的照护是一种高尚行为，恢复了病人的尊严。"
      }
    ],
    "collocations": [
      "noble cause",
      "noble gesture",
      "of noble birth"
    ],
    "synonyms": [
      "honorable",
      "dignified",
      "aristocratic"
    ],
    "antonyms": [
      "ignoble",
      "base"
    ],
    "cognates": [
      "notice",
      "notify",
      "notion",
      "notorious"
    ],
    "irregularities": [
      "root-teaching-required：noble 是本根最难直接看出的教学锚点——表面只有 nob-，却源自“知道”：一个人因出身或德行而知名，才会被尊为 noble。",
      "nob < gnob-/gno-：初始 g 脱落，compare 与 ignore 同属这条 gno/nosc 知道家族。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noble'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ǵneh₃-}}\nFrom {{inh|en|enm|noble}}, from {{der|en|fro|noble}}, borrowed from {{der|en|la|nōbilis|t=knowable, known, well-known, famous, celebrated, high-born, of noble birth, excellent}}, from {{m|la|nosco|nōscere}}, {{m|la|gnosco|gnōscere|t=to know}}.\n\n{{false cognate|ar|نبيل|tr=nabīl}}. Displaced native {{ncog|en|athel}}, from {{cog|ang|æþele|}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/noble",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "notorious",
    "surface": "notorious",
    "ipa": {
      "uk": "/nə(ʊ)ˈtɔː.ɹɪ.əs/",
      "us": "/nəˈtɔ.ɹi.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "noc-know"
    ],
    "cefr": "C1",
    "frequencyRank": 10500,
    "difficulty": 2,
    "gloss": "臭名昭著的；声名狼藉的",
    "decomposition": [
      {
        "form": "notori",
        "lemma": "noscere（知道）",
        "type": "root",
        "lang": "latin",
        "coreImage": "知道"
      },
      {
        "form": "ous",
        "lemma": "-osus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满……的"
      }
    ],
    "morphemeGloss": "notori-(知名) + -ous(充满……的)：因坏名声而广为人知的 → 臭名昭著的",
    "mnemonic": "八卦头条上反复出现的坏名字：notori 像“全城都知道”，ous 再把这股坏名声放大。",
    "examples": [
      {
        "en": "The bridge became notorious after three collapses exposed years of neglected inspections.",
        "zh": "三次坍塌暴露出多年疏于检查后，这座桥变得臭名昭著。"
      }
    ],
    "collocations": [
      "notorious for",
      "a notorious criminal",
      "notorious example"
    ],
    "synonyms": [
      "infamous",
      "disreputable"
    ],
    "antonyms": [
      "reputable",
      "celebrated"
    ],
    "cognates": [
      "notice",
      "notify",
      "notion",
      "noble"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'notorious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ǵneh₃-}}\nFrom Late {{inh|en|enm|notoryous}}, from {{der|en|la-med|nōtōrius|t=evident, known; famous, well-known; infamous}}, from {{der|en|la|nōtus|t=known, recognized; familiar, widely known; famous, well-known; infamous}} + {{m|la|-tōrius|pos={{glossary|suffix}} forming {{glossary|adjective}}s}}.<ref>Compare {{R:OED Online|pos=adj.''{{sup|1}} and ''adv|id=128640|date=December 2022|nodot=1}}; {{R:Lexico|pos=adj}}</ref> {{m|la||Nōtus}} is the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|nōscō|t=to become acquainted with or learn about (something); (''rare'') to be familiar with, recognize}}, ultimately from {{der|en|ine-pro|*ǵneh₃-|t=to know; to recognize}}.\n\n{{col-top|2|cognates}}\n* {{cog|ca|notori|t=well-known}}\n* {{cog|frm|notoire}} ({{cog|xno|notoire}}, {{m|xno|notoir}}, {{m|xno|notore}}, {{m|xno|notorie}}, modern {{cog|fr|notoire|t=notorious; well-known}})\n* {{cog|it|notorio|t=notorious; well-known}}\n* {{cog|pt|notorjo}} {{qualifier|obsolete}}, {{m|pt|notório|t=illustrious; open, public; notorious}}\n* {{cog|es|notorio|t=apparent, clear, obvious; well-known}}\n{{col-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/notorious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "innocent",
    "surface": "innocent",
    "ipa": {
      "uk": "/ˈɪnəsənt/",
      "us": "/ˈɪnəsənt/"
    },
    "pos": "adj",
    "rootIds": [
      "noc-harm"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "无辜的；无害的",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "不·无",
        "polysemy": "negation"
      },
      {
        "form": "noc",
        "lemma": "nocēre（伤害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "伤害"
      },
      {
        "form": "ent",
        "lemma": "-ens",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "处于……状态的"
      }
    ],
    "morphemeGloss": "in-(不) + noc(伤害) + -ent(处于……状态的)：不造成伤害、未作恶的 → 无辜的、无害的",
    "mnemonic": "法庭上的空手入场：in(没有) + noc(伤害) + ent，双手没拿凶器，innocent 就是“没有作恶”。",
    "examples": [
      {
        "en": "The review found that the volunteer was innocent of the data breach and restored her account.",
        "zh": "复核发现这名志愿者与数据泄露无关，于是恢复了她的账户。"
      }
    ],
    "collocations": [
      "innocent until proven guilty",
      "innocent bystander",
      "declare innocent"
    ],
    "synonyms": [
      "blameless",
      "uninvolved",
      "harmless"
    ],
    "antonyms": [
      "guilty",
      "culpable"
    ],
    "cognates": [
      "innocuous",
      "nocebo",
      "innocence",
      "nocuous"
    ],
    "irregularities": [
      "root-teaching-required：innocent 是 noc-harm 的首要教学锚点——高频 B2 词，in-(不)加 noc-(伤害)能一眼建立“没有伤害/没有作恶”的本义，再自然推出“无辜”。",
      "注意 in- 在这里是否定，而不是“进入”；in- 的两种含义须在同批词中用 coreImage 区分。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'innocent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*neḱ-}}\nFrom {{inh|en|enm|innocent}}, from {{der|en|fro|innocent}}, {{m|fro|inocent}}, borrowed from {{der|en|la|innocēns||harmless, inoffensive}}, from {{m|la|in-||not}} + {{m|la|nocēns}}, present participle of {{m|la|noceō||to hurt}}.<ref>{{R:OED Online|pos=''adj.'' and ''n.''|noformat=1|id=8980414922}}</ref> {{surf|en|in-<id:inverse><t:not>|nocent<t:harmful; guilty>}}. Displaced native {{noncog|ang|unsċyldiġ}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/innocent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "innocuous",
    "surface": "innocuous",
    "ipa": {
      "uk": "/ɪˈnɒkjuəs/",
      "us": "/ɪˈnɑkjuəs/"
    },
    "pos": "adj",
    "rootIds": [
      "noc-harm"
    ],
    "cefr": "C1",
    "frequencyRank": 13500,
    "difficulty": 2,
    "gloss": "无害的；不会引起冒犯的",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "不·无",
        "polysemy": "negation"
      },
      {
        "form": "noc",
        "lemma": "nocēre（伤害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "伤害"
      },
      {
        "form": "uous",
        "lemma": "-uosus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满……性质的"
      }
    ],
    "morphemeGloss": "in-(不) + noc(伤害) + -uous(具有……性质的)：不具备伤害性质的 → 无害的、不会引起冒犯的",
    "mnemonic": "实验室把“noc(有毒)”贴纸撕掉，样品只剩 in(没有)伤害性：innocuous comment 一句无害的话。",
    "examples": [
      {
        "en": "The chemist confirmed that the residue was innocuous at the concentration used in the trial.",
        "zh": "化学家确认，试验所用浓度下的残留物并无危害。"
      }
    ],
    "collocations": [
      "innocuous comment",
      "appear innocuous",
      "innocuous substance"
    ],
    "synonyms": [
      "harmless",
      "inoffensive",
      "benign"
    ],
    "antonyms": [
      "harmful",
      "deleterious"
    ],
    "cognates": [
      "innocent",
      "nocebo",
      "innocence",
      "nocuous"
    ],
    "irregularities": [
      "innocuous 与 innocent 都含 in- + noc-，但后缀不同：-uous 强调“性质无害”，-ent 更常用于人或状态“无辜”。",
      "勿按读音猜成 innocuous = “in + curious”；真正的语义抓手只有 noc- 伤害。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'innocuous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*neḱ-}}\nFrom {{bor|en|la|innocuus||harmless}} (therefore, no gemination ''in'' + ''[[nocuous]]'').",
      "sourceUrl": "https://en.wiktionary.org/wiki/innocuous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "nocebo",
    "surface": "nocebo",
    "ipa": {
      "uk": "/nəʊˈsiː.bəʊ/",
      "us": "/noʊˈsi.boʊ/"
    },
    "pos": "n",
    "rootIds": [
      "noc-harm"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 3,
    "gloss": "反安慰剂；预期性不良反应",
    "decomposition": [
      {
        "form": "noc",
        "lemma": "nocēre（伤害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "伤害"
      },
      {
        "form": "ebo",
        "lemma": "-ebō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "将来作用·效应"
      }
    ],
    "morphemeGloss": "noc-(伤害) + -ebo(效应)：因期待而产生的伤害效应 → 反安慰剂、预期性不良反应",
    "mnemonic": "药盒还没打开，病人先想着“这药会害我”：noc 的伤害预期自己应验，就是 nocebo。",
    "examples": [
      {
        "en": "Researchers described the headaches as a nocebo effect rather than a chemical reaction to the drug.",
        "zh": "研究人员称这些头痛是反安慰剂效应，而非药物的化学反应。"
      }
    ],
    "collocations": [
      "nocebo effect",
      "response to a nocebo",
      "induce a nocebo"
    ],
    "synonyms": [
      "negative expectancy effect",
      "anticipated harm"
    ],
    "antonyms": [
      "placebo"
    ],
    "cognates": [
      "innocent",
      "innocuous",
      "innocence",
      "nocuous"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nocebo'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*neḱ-}}\nBorrowed from {{bor|en|la|nocēbō||I will harm}}, the {{glossary|first-person}} {{glossary|singular}} {{glossary|future tense|future}} {{glossary|active voice|active}} {{glossary|indicative mood|indicative}} form of {{m|la|noceō||to harm}}, by analogy with {{m|en|placebo}}. The word was coined by Walter P. Kennedy in an article entitled “The Nocebo Reaction” (1961). (see quotation).",
      "sourceUrl": "https://en.wiktionary.org/wiki/nocebo",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "innocence",
    "surface": "innocence",
    "ipa": {
      "uk": "/ˈɪnəsn̩s/",
      "us": "/ˈɪnəsn̩s/"
    },
    "pos": "n",
    "rootIds": [
      "noc-harm"
    ],
    "cefr": "B2",
    "frequencyRank": 7500,
    "difficulty": 1,
    "gloss": "清白；无辜；纯洁",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "不·无",
        "polysemy": "negation"
      },
      {
        "form": "noc",
        "lemma": "nocēre（伤害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "伤害"
      },
      {
        "form": "ence",
        "lemma": "-entia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "状态·性质名词"
      }
    ],
    "morphemeGloss": "in-(不) + noc(伤害) + -ence(状态名词) → 不受伤害、未作恶的状态 → 清白无罪",
    "mnemonic": "法庭灯光照在空桌上：in(没有) + noc(伤害) + -ence，手里没有伤害他人的证据，innocence 就是清白。",
    "examples": [
      {
        "en": "The defense argued that the young clerk’s innocence was clear once the missing invoice was recovered.",
        "zh": "辩方指出，找回丢失的发票后，这名年轻职员的清白已十分明显。"
      }
    ],
    "collocations": [
      "prove innocence",
      "a symbol of innocence",
      "maintain innocence"
    ],
    "synonyms": [
      "purity",
      "blamelessness",
      "innocuousness"
    ],
    "antonyms": [
      "guilt",
      "culpability"
    ],
    "cognates": [
      "innocent",
      "innocuous",
      "nocebo",
      "nocuous"
    ],
    "irregularities": [
      "root-teaching-required：innocence 是 noc-harm 的人物化教学锚点——innocent 是该根最高频的可见载体，innocence 把“没有伤害/没有作恶”的状态名词化，便于从法庭语境回指 in- + noc-。",
      "innocence 的 in- 是否定，不要读成“进入”；-ence 与 innocent 的 -ent 同族。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'innocence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*neḱ-}}\n{{inh+|en|enm|innocence}}, from {{der|en|fro|innocence}}, {{m|fro|inocence}}, from {{der|en|la|innocentia}}.<ref>{{R:MED Online|entry=innocence|pos=n|id=MED22838}}</ref><ref>{{R:OED Online|pos=n|id=1338530171}}</ref> {{doublet|en|innocency}}. Displaced native {{noncog|ang|unsċyld}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/innocence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "nocuous",
    "surface": "nocuous",
    "ipa": {
      "uk": "/ˈnɑ.kju.əs/",
      "us": "/ˈnɑ.kju.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "noc-harm"
    ],
    "cefr": "C1",
    "frequencyRank": 16500,
    "difficulty": 3,
    "gloss": "有害的；致害的",
    "decomposition": [
      {
        "form": "noc",
        "lemma": "nocēre（伤害）",
        "type": "root",
        "lang": "latin",
        "coreImage": "伤害"
      },
      {
        "form": "uous",
        "lemma": "-uosus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满……性质的"
      }
    ],
    "morphemeGloss": "noc-(伤害) + -uous(具有……性质的)：具有伤害性质的 → 有害的、致害的",
    "mnemonic": "化学瓶上的骷髅标签写着 noc：nocuous 就是“会 noc(伤害)”的物质。",
    "examples": [
      {
        "en": "The committee rejected the spray because its nocuous fumes could irritate nearby residents.",
        "zh": "委员会否决了这种喷雾，因为其有害烟雾会刺激附近居民。"
      }
    ],
    "collocations": [
      "nocuous substance",
      "nocuous fumes",
      "render something nocuous"
    ],
    "synonyms": [
      "harmful",
      "injurious",
      "noxious"
    ],
    "antonyms": [
      "innocuous",
      "harmless"
    ],
    "cognates": [
      "innocent",
      "innocuous",
      "nocebo",
      "innocence"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nocuous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*neḱ-}}\nUltimately from {{der|en|la|nocuus|t=harmful}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/nocuous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "innovation",
    "surface": "innovation",
    "ipa": {
      "uk": "/ˌɪn.əˈveɪ.ʃən/",
      "us": "/ˌɪn.əˈveɪ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "nov"
    ],
    "cefr": "B2",
    "frequencyRank": 3800,
    "difficulty": 1,
    "gloss": "创新；新方法",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "进入·引入",
        "polysemy": "into"
      },
      {
        "form": "nov",
        "lemma": "novus（新的）",
        "type": "root",
        "lang": "latin",
        "coreImage": "新"
      },
      {
        "form": "ation",
        "lemma": "-atio",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "in-(引入) + nov(新) + -ation(行为·结果)：把新事物引入实践的行为或成果 → 创新、新方法",
    "mnemonic": "实验室门口贴着 nov(新) 的实验流程：in 把它推进生产，innovation 就是落地的新方法。",
    "examples": [
      {
        "en": "The city celebrated the transit innovation that cut commuter delays without adding more buses.",
        "zh": "该市庆祝这项交通创新：它在不增加公交车的情况下缩短了通勤延误。"
      }
    ],
    "collocations": [
      "technological innovation",
      "drive innovation",
      "a major innovation"
    ],
    "synonyms": [
      "novelty",
      "invention",
      "breakthrough"
    ],
    "cognates": [
      "innovative",
      "novice",
      "renovation",
      "novitiate"
    ],
    "irregularities": [
      "root-teaching-required：innovation 是 nov 的高频教学锚点——词中完整保留 nov，in-(引入)加 -ation(结果)能把“新”解释成可落地的创新，而不是单纯的新鲜感。",
      "innovation 的 in- 是“进入、引入”，与 innocent 的否定 in- 不同，教学时须用 polysemy 分流。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'innovation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|frm|innovation}}, from {{der|en|fro|innovacion}}, from {{der|en|la-lat|innovatio|innovatio, innovationem}}, from {{der|en|la|innovo|innovo, innovatus}}. Morphologically {{suffix|en|innovate|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/innovation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "innovative",
    "surface": "innovative",
    "ipa": {
      "uk": "/ɪnˈnɒ.və.tɪv/",
      "us": "/ˈɪn.əˌveɪtɪv/"
    },
    "pos": "adj",
    "rootIds": [
      "nov"
    ],
    "cefr": "B2",
    "frequencyRank": 5500,
    "difficulty": 1,
    "gloss": "创新的；革新的",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "进入·引入",
        "polysemy": "into"
      },
      {
        "form": "nov",
        "lemma": "novus（新的）",
        "type": "root",
        "lang": "latin",
        "coreImage": "新"
      },
      {
        "form": "ative",
        "lemma": "-ativus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有……性质的"
      }
    ],
    "morphemeGloss": "in-(引入) + nov(新) + -ative(具有……性质的)：具有引入新事物性质的 → 创新的、革新的",
    "mnemonic": "设计师把 nov(新) 塞进旧产品里，产品立刻变得有“创意火花”：innovative thinking 创新思维。",
    "examples": [
      {
        "en": "The museum’s innovative use of recycled aluminum made the shelter practical for emergency housing.",
        "zh": "博物馆创造性地使用再生铝，使这种避难所适合用作应急住房。"
      }
    ],
    "collocations": [
      "innovative approach",
      "highly innovative design",
      "innovative use of"
    ],
    "synonyms": [
      "inventive",
      "original",
      "creative"
    ],
    "antonyms": [
      "conventional",
      "imitative"
    ],
    "cognates": [
      "innovation",
      "novice",
      "renovation",
      "novitiate"
    ],
    "irregularities": [
      "root-teaching-required：innovative 与 innovation 成对出现，是 nov 的形容词教学锚点——-ative 把“引入新事物”变成描述人或方案的性质。",
      "innovative 不能仅按“很新”理解，它强调主动引入新方法；单纯新出现可选 novel 或 new。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'innovative'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|innovate|-ive|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/innovative",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "novice",
    "surface": "novice",
    "ipa": {
      "uk": "/ˈnɒvɪs/",
      "us": "/ˈnɒvɪs/"
    },
    "pos": "n",
    "rootIds": [
      "nov"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "新手；初学者",
    "decomposition": [
      {
        "form": "nov",
        "lemma": "novus（新的）",
        "type": "root",
        "lang": "latin",
        "coreImage": "新"
      },
      {
        "form": "ice",
        "lemma": "-itius",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "处于……状态的人"
      }
    ],
    "morphemeGloss": "nov-(新) + -ice(人)：刚进入某领域、经验尚新的人 → 新手、初学者",
    "mnemonic": "第一次进厨房就拿不稳刀：nov 像贴在围裙上的“新”字，novice 就是刚来的新人。",
    "examples": [
      {
        "en": "Although she was a complete novice at climbing, she learned to tie the safety knot within an hour.",
        "zh": "虽然她完全是攀岩新手，但一小时内就学会了系安全结。"
      }
    ],
    "collocations": [
      "a complete novice",
      "novice at",
      "for a novice driver"
    ],
    "synonyms": [
      "beginner",
      "learner",
      "rookie"
    ],
    "antonyms": [
      "expert",
      "veteran"
    ],
    "cognates": [
      "innovation",
      "innovative",
      "renovation",
      "novitiate"
    ],
    "irregularities": [
      "root-teaching-required：novice 是 nov 的人物化教学锚点——“新”的人就是新手，词义与核心意象几乎一一对应，适合建立从 novus 到 novice 的快速映射。",
      "novice 的 -ice 表示“人/状态”，不是名词后缀 ice(冰)，也不与 novice driver 的驾驶水平混淆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'novice'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*new- (new)}}\nFrom {{inh|en|enm|novice}}, {{m|enm|novys}}, from {{der|en|xno|novice}}, {{der|en|frm|novice}}, itself borrowed from {{der|en|la|novīcius}}, later {{m|la|novitius||new, newly arrived}} (in {{der|en|la-lat|-}} as a noun, masculine {{m|la|novicius}}, feminine {{m|la|novicia||one who has newly entered a monastery or a convent}}), from {{m|la|novus||new}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/novice",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "renovation",
    "surface": "renovation",
    "ipa": {
      "uk": "/ɹɛnəˈveɪʃən/",
      "us": "/ɹɛnəˈveɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "nov"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "翻新；整修",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "再次·重新"
      },
      {
        "form": "nov",
        "lemma": "novus（新的）",
        "type": "root",
        "lang": "latin",
        "coreImage": "新"
      },
      {
        "form": "ation",
        "lemma": "-atio",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "re-(重新) + nov(新) + -ation(行为·结果)：使旧物重新变新的行为或工程 → 翻新、整修",
    "mnemonic": "re(再来一次) + nov(新)：把斑驳的老墙重新变新，就是 renovation 工地上的防尘布。",
    "examples": [
      {
        "en": "The library paused its renovation so students could continue using the quiet reading room.",
        "zh": "图书馆暂停翻修，以便学生继续使用安静的阅览室。"
      }
    ],
    "collocations": [
      "building renovation",
      "home renovation",
      "major renovation"
    ],
    "synonyms": [
      "remodeling",
      "refurbishment",
      "restoration"
    ],
    "cognates": [
      "innovation",
      "innovative",
      "novice",
      "novitiate"
    ],
    "irregularities": [
      "root-teaching-required：renovation 是 nov 的高频应用锚点——re-(重新)直接触发“再次变新”的组合义，能帮学习者从建筑翻新扩展到 renewal 等同族词。",
      "renovation 强调让已有事物重新变新，不是“创新”；后者需要引入前所未有的方法。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'renovation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:renovacion<ety:bor<frm:renovation<ety:bor<la:renovatio<alt:renovātiō, renovātiōnem>>>><la:renovatio<alt:renovātiō, renovātiōnem>>>|:af<surf>|renovate|-ion|tree=1}}\nFrom {{inh|en|enm|renovacion,renovacyoun}}, from {{der|en|frm|renovation}} and its etymon, {{der|en|la|renovātiō}}.<ref>{{R:OED Online|pos=n|id=5475364909}}</ref> {{surf|en|renovate|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/renovation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "novitiate",
    "surface": "novitiate",
    "ipa": {
      "uk": "/nəˈvɪʃi.ət/",
      "us": "/nəʊ-/"
    },
    "pos": "n",
    "rootIds": [
      "nov"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 3,
    "gloss": "见习期；初学期；见习修士",
    "decomposition": [
      {
        "form": "nov",
        "lemma": "novus（新的）",
        "type": "root",
        "lang": "latin",
        "coreImage": "新"
      },
      {
        "form": "itiate",
        "lemma": "-iciatus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "处于……身份的时期"
      }
    ],
    "morphemeGloss": "nov-(新) + -itiate(身份时期)：以新手身份学习规则与生活的阶段 → 见习期、初学期",
    "mnemonic": "修道院把新人安排在单独的小院里学规矩：那段“新来者时期”就是 novitiate。",
    "examples": [
      {
        "en": "During his two-year novitiate at the monastery, he lived apart from family and worked in the garden.",
        "zh": "在修道院两年的见习期里，他与家人分开生活，并在园中劳作。"
      }
    ],
    "collocations": [
      "begin a novitiate",
      "complete the novitiate",
      "two-year novitiate"
    ],
    "synonyms": [
      "probationary period",
      "apprenticeship",
      "training period"
    ],
    "cognates": [
      "innovation",
      "innovative",
      "novice",
      "renovation"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'novitiate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etydate|1517}}; either {{bor+|en|frm|noviciat|noviciat, novitiat|nocap=1}} or from {{bor|en|la-med|noviciatus|noviciātus, novitiātus|t=a novitiate}}, from {{der|en|la|novicius|novicius, novitius}} + {{m|la|-ātus|id=abstract noun}} (see {{af|en|-ate|id1=rank or office|pos1=forming nouns denoting a rank or office}}), from {{m|la|novus||new}}. Sense 1 is not attested in cognates.",
      "sourceUrl": "https://en.wiktionary.org/wiki/novitiate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "scope",
    "surface": "scope",
    "ipa": {
      "uk": "/skəʊp/",
      "us": "/skoʊp/"
    },
    "pos": "n",
    "rootIds": [
      "sco"
    ],
    "cefr": "C1",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "范围；视野；观察仪器",
    "decomposition": [
      {
        "form": "scop",
        "lemma": "skopein（看、观察）",
        "type": "root",
        "lang": "greek",
        "coreImage": "观察"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "词尾"
      }
    ],
    "morphemeGloss": "scop-(观察) + -e(词尾)：可观察的范围或仪器 → 范围、视野；也指观察器械",
    "mnemonic": "项目会议在白板上画出“可看区域”：scope 就是这次调查允许 sco(观察) 到哪里为止。",
    "examples": [
      {
        "en": "The follow-up study was designed to stay within the scope of the original experiment.",
        "zh": "后续研究的设计被限定在原始实验的范围之内。"
      }
    ],
    "collocations": [
      "beyond the scope",
      "in scope",
      "out of scope"
    ],
    "synonyms": [
      "range",
      "extent",
      "reach"
    ],
    "cognates": [
      "microscope",
      "telescope",
      "periscope",
      "stethoscope"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*speḱ-}}\n{{etymon|en|id=aim|:der|it:scopo<t:purpose>|tree=1}}\nFrom {{der|en|it|scopo||purpose}}, from {{der|en|la|scopus||target}},<ref>{{R:Etymonline}}</ref><ref>{{R:Merriam-Webster Online}}</ref> from {{der|en|grc|σκοπός}}, from {{m|grc|σκέπτομαι}}, from {{der|en|ine-pro|*speḱ-}}. Etymologically related to {{m|en|skeptic}} and {{m|en|spectrum}}.\n\n====Noun====\n{{en-noun|~}}\n[[File:4x rifle scope.jpg|thumb|4x rifle '''scope''']]\n\n# {{senseid|en|domain of subject matter}} The [[breadth]], [[depth]] or [[reach]] of a subject; the [[extent]] of [[applicability]] or [[relevance]]; a [[domain]], [[purview]] or [[remit#Noun|remit]].\n#: {{syn|en|compass<id:scope><qq:formal>|ambit}}\n#: {{uxi|en|Environmental impacts lie outside the '''scope''' of this report.}}\n#: {{uxi|en|Such transactions fall within the '''scope''' of VAT.}}\n# {{lb|en|weapons}} A device used in aiming a [[projectile]], through which the person aiming looks at the intended target.\n#: {{syn|en|telescopic sight}}\n#* {{quote-book|en|year=2014|author=Sgt. Jack Coughlin; Donald A. Davis|title=On Scope: A Sniper Novel|publisher=St. Martin's Press|isbn=9781250037923\n|passage=Coastie yanked her eye away from the night '''scope''' when those big lights were caught by it and amplified in intensity. Her entire view had gone white in an instant. “I can't see!” Temporarily blinded, she let touch become her primary sense, dropped the M40, and grabbed her alternate weapon, an M16 with an ACOG day '''scope''' that was already registered for the same distance.}}\n# Potential range of action; degree of freedom; opportunity.\n#: {{uxi|en|My job doesn't give me much '''scope''' for personal development.}}\n#* {{quote-book|en|year=2001|author=Mike Hughes; Andy Vass|title=Strategies for Closing the Learning Gap|page=19\n|passage=It is also true that the vast majority of teachers are highly skilled and experienced professionals who are already doing an excellent job in the classroom, thus leaving relatively little '''scope''' for improvement.}}\n#* {{quote-book|en|year=2014|author=Mary Kitt-Neel|title=Lie Down in Princess Position\n|passage=She had in fact put in a resume at another firm that gave their graphics team much more '''scope'''.}}\n#* {{quote-journal|en|author=|title=Balijatra to celebrate classical Odia language, its authors in 2025|journal=[[w:The New Indian Express|The New Indian Express]]|date=2025-10-10|url=https://www.newindianexpress.com/states/odisha/2025/Oct/10/balijatra-to-celebrate-classical-odia-language-its-authors-in-2025|passage=VISITORS to Balijatra will get a '''scope''' to learn about the history and richness of classical Odia language and writers who contributed towards enriching it.|archiveurl=https://web.archive.org/web/20251108001608/https://www.newindianexpress.com/states/odisha/2025/Oct/10/balijatra-to-celebrate-classical-odia-language-its-authors-in-2025|archivedate=8 November 2025}}\n# {{lb|en|programming}} The region of program [[source code]] in which a given [[identifier]] is meaningful, or a given object can be accessed.\n#* {{quote-book|en|year=2001|author=Mary Campione; Kathy Walrath; Alison Huml|title=The Java Tutorial: A Short Course on the Basics|publisher=Addison-Wesley Professional|isbn=9780201703931|page=72\n|passage=A variable's '''scope''' is the region of a program within which the variable can be referred to by its simple name. Secondarily, '''scope''' also determines when the system creates and destroys memory for the variable. '''Scope''' is distinct from visibility, which applies only to member variables and determines whether the variable can be used from outside of the class within which it is declared.}}\n# {{lb|en|logic}} The shortest [[sub-]][[wff]] of which a given instance of a [[logical connective]] is a part.\n# {{lb|en|linguistics}} The region of an [[utterance]] to which some modifying element applies.\n#: {{ux|en|the '''scope''' of an adverb}}\n# {{senseid|en|ellipsis of optic instrument names}} ''Ellipsis of any word ending in [[-scope]], such as [[endoscope]], [[periscope]], [[telescope]], [[microscope]], [[oscilloscope]], and so on.''\n# {{senseid|en|ellipsis of endoscopy or the names of types thereof}} {{lb|en|medicine|colloquial}} Any [[medical]] [[procedure]] that ends in the suffix {{m|en|-scopy}}, such as {{m|en|endoscopy}}, {{m|en|colonoscopy}}, {{m|en|bronchoscopy}}, etc.\n\n=====Hyponyms=====\n{{col4|en|title=computing: region of program source where identifier is meaningful\n|block scope\n|child scope\n|dynamic scope\n|expression scope\n|file scope\n|function scope\n|global scope\n|isolated scope\n|lexical scope\n|module scope\n|multi-level scope\n|one-level scope\n|root scope|scope bite\n|scope block\n|scope creep\n|scope dope\n|static scope\n|three-level scope\n|two-level scope\n}}\n\n=====Derived terms=====\n*{{l|en|beyond one's scope}}/{{l|en|beyond someone's scope}}\n* {{l|en|in-scope}}\n* {{l|en|scopeless}}\n\n=====Descendants=====\n* {{desc|ga|scóp|bor=1}}\n\n=====Translations=====\n{{trans-top|breadth, depth or reach of a subject; extent of applicability or relevance}}\n* Arabic: {{t|ar|حَيِّز|m}}\n* Bulgarian: {{t+|bg|обхват|m}}, {{t+|bg|обсег|m}}, {{t+|bg|сфера|f}}\n* Catalan: {{t+|ca|àmbit|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|範圍|tr=fànwéi}}\n* Czech: {{t+|cs|rozsah|m}}\n* Dutch: {{t+|nl|domein}}, {{t+|nl|bereik}}, {{t+|nl|reikwijdte}}\n* Estonian: {{t|et|ulatus}}\n* Finnish: {{t+|fi|ulottuvuus}}, {{t+|fi|ala}}, {{t+|fi|laajuus}}\n* French: {{t+|fr|portée|f}}\n* German: {{t+|de|Umfang}}, {{t+|de|Bereich|m}}, {{t+|de|Umgebung|m}}, {{t+|de|Rahmen|m}}, {{t+|de|Feld|n}}, {{t+|de|Raum|m}}, {{t+|de|Gebiet|n}}, {{t+check|de|Ziel|n}}, {{t+|de|Reichweite|f}}, {{t+|de|Tragweite|f}}, {{t+|de|Ausmaß|n}}, {{t+|de|Maß|n}}, {{t+|de|Kreis|m}}, {{t+|de|Inhalt|m}}\n* Hebrew: {{t+|he|היקף|tr=heikef}}\n* Irish: {{t|ga|scóp|m}}\n* Italian: {{t+|it|ambito|m}}, {{t+|it|scopo|m}}, {{t+|it|motivo|m}}, {{t+|it|spazio|m}}, {{t+|it|portata|f}}\n* Kapampangan: {{t|pam|saklo}}\n* Kazakh: {{t|kk|өріс}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|berfirehî|f}}\n* Māori: {{t|mi|korahi}}, {{t|mi|kainga}}, {{t|mi|takiwātanga}}\n* Old English: {{t|ang|stede|m}}\n* Portuguese: {{t+|pt|âmbito|m}}, {{t+|pt|escopo|m}}\n* Russian: {{t+|ru|масшта́б|m}}, {{t+|ru|преде́л|m}}, {{t+|ru|разма́х|m}}, {{t+|ru|рамка|f-p|alt=ра́мки}}, {{t+|ru|сфе́ра|f}}\n* Spanish: {{t+|es|ámbito|m}}, {{t+|es|rubro|m}}, {{t|es|escopo|m}}\n* Swedish: {{t+|sv|omfattning}}\n* Tagalog: {{t|tl|saklaw}}\n* Thai: {{t+|th|ขอบข่าย}}\n* Turkish: {{t+|tr|kapsam}}\n{{trans-bottom}}\n\n{{trans-see|device used in aiming a projectile|telescopic sight}}\n\n{{trans-top|potential range of action; degree of freedom}}\n* Bulgarian: {{t+|bg|възможност|f}}, {{t+|bg|свобода|f}}\n* German: {{t+|de|Spielraum|m}}, {{t+|de|Bewegungsfreiheit|f}} {{q|fig.}}, {{t+|de|Raum|m}}, {{t+|de|Handlungsspielraum|m}}, {{t+|de|Betätigungsfeld|n}}, {{t+|de|Aufgabenstellung|f}}, {{t+|de|Rahmen|m}}, {{t|de|Kompetenzbereich|m}}, {{t+|de|Geschäftsbereich|m}}, {{t|de|Regelungsbereich|m}}, {{t+|de|Bewegungsraum|m}}, {{t|de|Entfaltungsmöglichkeit|f}}, {{t|de|Gestaltungsraum|m}}, {{t+|de|Aktionsradius|m}}, {{t|de|Aktionsspielraum|m}}\n{{trans-bottom}}\n\n{{trans-top|scope of an identifier}}\n* Bulgarian: {{t+|bg|област|f}}\n* Finnish: {{t+|fi|näkyvyysalue}}\n* French: {{t+|fr|portée}}\n* Galician: {{t|gl|alcance}}\n* German: {{t|de|Gültigkeitsbereich|m}}, {{t|de|Geltungsbereich|m}}, {{t|de|Anwendungsbereich|m}}, {{t|de|Skopus|m}}, {{t|de|Gegenstandsbereich|m}}\n* Persian: {{t+|fa|حوزه|tr=howze}}\n* Russian: {{t|ru|область видимости|f}}\n* Spanish: {{t+|es|alcance|m}}, {{t+|es|ámbito|m}}\n* Turkish: {{t+|tr|kapsam}}\n{{trans-bottom}}\n\n{{trans-top|shortened form of periscope, or telescope or oscilloscope}}\n* Bulgarian:  {{t-needed|bg}}\n* Dutch: {{t+|nl|scoop}}\n* Finnish: {{t|fi|skooppi}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|informal|transitive}} To perform a cursory investigation of; [[scope out]].\n#* {{quote-book|en|year=2004|author=Don Harris|title=The Drunk|passage=We don't know, so let's '''scope''' the action before having another shoot out.}}\n#* {{quote-book|en|year=2012|author=Khalid Patel|title=Hollow Shotguns|passage=“Let's '''scope''' the scene.” The gang advanced, searching for humanity.}}\n# {{lb|en|medicine|colloquial}} To [[perform]] any [[medical]] [[procedure]] that ends in the suffix {{m|en|-scopy}}, such as {{m|en|endoscopy}}, {{m|en|colonoscopy}}, {{m|en|bronchoscopy}}, etc.\n#: {{ux|en|The surgeon will '''scope''' the football player's knee to repair damage to a ligament.}}\n# To define the scope of something.\n#* {{quote-book|en|year=2003|title=An Introduction to Characterizing Sites Contaminated with DNAPLs|page=10\n|text=Before '''scoping''' the investigation and developing a work plan, it is necessary to establish reasonable goals and objectives.}}\n#* {{quote-book|en|date=2018-01-19|author=Judith Seddon|title=Practitioner's Guide to Global Investigations|publisher=Law Business Research Ltd.|isbn=9781912377831\n|text=The purpose of witness interviews is multi-faceted but generally includes '''scoping''' the investigation, understanding the facts and issues at play, and assessing the accountability of individuals and possible defences for the company and{{nb...}}}}\n# {{lb|en|programming}} To limit (an object or variable) to a certain [[region]] of program [[source code]].\n#: {{ux|en|If we locally '''scope''' the user's login name, it won't be accessible from outside this function.}}\n# {{lb|en|informal}} To examine under a microscope.\n#: {{ux|en|The entomologist explained that he could not tell what species of springtail we were looking at without '''scoping''' it.}}\n# {{lb|en|birdwatching|informal}} To observe a bird using a [[spotting scope]].\n#* {{quote-book|en|year=2005|author=w:Sean Dooley|title=The Big Twitch|publisher=Allen and Unwin|location=Sydney|page=199|passage=`Maybe there was another darker bird and it had flown away before we could '''scope''' it?' `Yes there must have been,' came the grim-faced reply.}}\n\n=====Derived terms=====\n* [[scope in]]\n\n=====Translations=====\n{{trans-top|To perform a cursory investigation}}\n* Bulgarian: {{t+|bg|разучавам|impf}}, {{t|bg|разуча|pf}}\n* Czech: {{t+|cs|prohlédnout}}, {{t+|cs|shlédnout}}\n* Finnish: {{t+|fi|tutkia}}\n* German: {{t+|de|betrachten}}, {{t+|de|untersuchen}}, {{t+|de|überblicken}}\n{{trans-bottom}}\n\n{{trans-top|To perform arthroscopic surgery}}\n* Bulgarian:  {{t-needed|bg}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/scope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "microscope",
    "surface": "microscope",
    "ipa": {
      "uk": "/ˈmaɪ.kɹəˌskəʊp/",
      "us": "/ˈmaɪ.kɹəˌskoʊp/"
    },
    "pos": "n",
    "rootIds": [
      "sco"
    ],
    "cefr": "B2",
    "frequencyRank": 6500,
    "difficulty": 1,
    "gloss": "显微镜",
    "decomposition": [
      {
        "form": "micro",
        "lemma": "mikros",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "小"
      },
      {
        "form": "scop",
        "lemma": "skopein（看、观察）",
        "type": "root",
        "lang": "greek",
        "coreImage": "观察"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "词尾"
      }
    ],
    "morphemeGloss": "micro-(小) + scop(观察) + -e(词尾)：观察微小物体的仪器 → 显微镜",
    "mnemonic": "实验室把一小片洋葱表皮推到镜头下：micro(小) 让肉眼看不见的东西进入 sco(观察)。",
    "examples": [
      {
        "en": "The technician adjusted the focus until the cells became sharp under the microscope.",
        "zh": "技术员调整焦距，直到细胞在显微镜下变得清晰。"
      }
    ],
    "collocations": [
      "under the microscope",
      "electron microscope",
      "microscope slide"
    ],
    "synonyms": [
      "magnifier",
      "optical instrument"
    ],
    "cognates": [
      "scope",
      "telescope",
      "periscope",
      "stethoscope"
    ],
    "irregularities": [
      "root-teaching-required：microscope 是 sco 的高频教学锚点——micro-(小)与 scop-(观察)组合直观，适合先建立“向小处观察”的器械模型，再迁移到其他 -scope 词。",
      "scope 在 microscope 中不是“范围”义，而是观察仪器的词尾；教学时须用 -e 词尾与前缀 micro- 分流。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'microscope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*speḱ-}}\n{{etymon|en|id=optical instrument|:bor|it:microscopio<id:optical instrument>|tree=1}}\nFrom {{bor|en|la-new|microscopium}} and {{bor|en|it|microscopio}}, from {{der|en|grc|μικρός||small}} + {{m|grc|σκοπέω||to look at}}, equivalent to {{af|en|micro-|-scope}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/microscope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "telescope",
    "surface": "telescope",
    "ipa": {
      "uk": "/ˈtɛl.ɪ.skəʊp/",
      "us": "/ˈtɛl.əˌskoʊp/"
    },
    "pos": "n",
    "rootIds": [
      "sco"
    ],
    "cefr": "B2",
    "frequencyRank": 6800,
    "difficulty": 1,
    "gloss": "望远镜",
    "decomposition": [
      {
        "form": "tele",
        "lemma": "tēle",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "远"
      },
      {
        "form": "scop",
        "lemma": "skopein（看、观察）",
        "type": "root",
        "lang": "greek",
        "coreImage": "观察"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "词尾"
      }
    ],
    "morphemeGloss": "tele-(远) + scop(观察) + -e(词尾)：从远处观察的仪器 → 望远镜",
    "mnemonic": "天文台的圆顶打开后，游客把眼睛贴近镜筒：tele(远) 把星空拉进 sco(观察)。",
    "examples": [
      {
        "en": "The new telescope revealed a faint ring around the distant planet.",
        "zh": "这台新望远镜发现了遥远行星周围的一圈暗淡光环。"
      }
    ],
    "collocations": [
      "use a telescope",
      "space telescope",
      "powerful telescope"
    ],
    "synonyms": [
      "long-range viewer",
      "optical instrument"
    ],
    "cognates": [
      "scope",
      "microscope",
      "periscope",
      "stethoscope"
    ],
    "irregularities": [
      "root-teaching-required：telescope 是 sco 的高频教学锚点——tele-(远)与 scop-(观察)把“看远处”直接编码进词形，能与 microscope 的 micro-(小)形成方向对照。",
      "telescope 的 -e 是词尾，不改变 scop 的观察义；勿把 tele- 与 telephone 的“远距离声音”混为一谈。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'telescope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|tele-|-scope}}.\nFrom {{der|en|la|tēlescopium}}, from {{der|en|grc|τηλεσκόπος||far-seeing}}, from {{m|grc|τῆλε||afar}} + {{m|grc|σκοπέω||to look at}}.\n\nCoined in 1611 by the Greek mathematician [[w:Giovanni Demisiani|Giovanni Demisiani]] for one of [[w:Galileo Galilei|Galileo Galilei]]'s instruments presented at a banquet at the [[w:Accademia dei Lincei|Accademia dei Lincei]]. {{doublet|en|Telescopium}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/telescope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "periscope",
    "surface": "periscope",
    "ipa": {
      "uk": "/ˈpɛɹɪskəʊp/",
      "us": "/ˈpɛɹɪskoʊp/"
    },
    "pos": "n",
    "rootIds": [
      "sco"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "潜望镜",
    "decomposition": [
      {
        "form": "peri",
        "lemma": "peri",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "周围·绕过障碍"
      },
      {
        "form": "scop",
        "lemma": "skopein（看、观察）",
        "type": "root",
        "lang": "greek",
        "coreImage": "观察"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "词尾"
      }
    ],
    "morphemeGloss": "peri-(绕过障碍) + scop(观察) + -e(词尾)：绕过遮挡进行观察的仪器 → 潜望镜",
    "mnemonic": "潜艇藏在水下，镜子却伸到水面：peri(绕过) 让观察者从隐蔽处 sco(看) 到海面。",
    "examples": [
      {
        "en": "The commander raised the periscope briefly to check the convoy’s position.",
        "zh": "指挥官短暂升起潜望镜，确认船队的位置。"
      }
    ],
    "collocations": [
      "raise a periscope",
      "periscope view",
      "submarine periscope"
    ],
    "synonyms": [
      "viewing instrument",
      "optical device"
    ],
    "cognates": [
      "scope",
      "microscope",
      "telescope",
      "stethoscope"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'periscope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFormed in English from {{confix|en|peri|scope}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/periscope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stethoscope",
    "surface": "stethoscope",
    "ipa": {
      "uk": "/ˈstɛθəskəʊp/",
      "us": "/ˈstɛθəsˌkoʊp/"
    },
    "pos": "n",
    "rootIds": [
      "sco"
    ],
    "cefr": "C1",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "听诊器",
    "decomposition": [
      {
        "form": "stetho",
        "lemma": "stēthos",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "胸"
      },
      {
        "form": "scop",
        "lemma": "skopein（看、观察）",
        "type": "root",
        "lang": "greek",
        "coreImage": "观察"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "词尾"
      }
    ],
    "morphemeGloss": "stetho-(胸) + scop(观察) + -e(词尾)：探查胸部状况的仪器 → 听诊器",
    "mnemonic": "医生把冷金属贴在胸口：stetho(胸) 让心跳与呼吸进入 sco(探查) 的范围。",
    "examples": [
      {
        "en": "The physician used a stethoscope to listen for fluid in the patient’s lungs.",
        "zh": "医生用听诊器倾听病人肺部是否有积液。"
      }
    ],
    "collocations": [
      "use a stethoscope",
      "digital stethoscope",
      "stethoscope exam"
    ],
    "synonyms": [
      "chest listener",
      "diagnostic instrument"
    ],
    "cognates": [
      "scope",
      "microscope",
      "telescope",
      "periscope"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stethoscope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|fr|stéthoscope}}, a word coined by its inventor, physician [[w:René Laennec|René Laennec]], equivalent to {{confix|en|stetho|scope}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/stethoscope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-orthodox",
    "type": "meaning-mcq",
    "wordIds": [
      "orthodox"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "orthodox",
    "options": [
      "正畸医生",
      "正字法的；拼写规范的",
      "正统的；传统的",
      "骨科的；矫形的"
    ],
    "optionWordIds": [
      "orthodontist",
      "orthographic",
      "orthodox",
      "orthopedic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-orthodox",
    "type": "spell",
    "wordIds": [
      "orthodox"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "正统的；传统的",
    "rootHint": "orth = 直·正",
    "accepted": [
      "orthodox"
    ]
  },
  {
    "id": "cloze-orth-orthodox",
    "type": "cloze",
    "wordIds": [
      "orthodox"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the redesign, the team abandoned every ____ assumption that had shaped its first product launch.",
    "requiredPos": "adj",
    "correctWordId": "orthodox",
    "options": [
      "orthodox",
      "orthodontist",
      "rescind",
      "scissors"
    ]
  },
  {
    "id": "mcq-orthodontist",
    "type": "meaning-mcq",
    "wordIds": [
      "orthodontist"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "orthodontist",
    "options": [
      "正字法的；拼写规范的",
      "骨科的；矫形的",
      "正畸医生",
      "正统的；传统的"
    ],
    "optionWordIds": [
      "orthographic",
      "orthopedic",
      "orthodontist",
      "orthodox"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-orthodontist",
    "type": "spell",
    "wordIds": [
      "orthodontist"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "正畸医生",
    "rootHint": "orth = 直·正",
    "accepted": [
      "orthodontist"
    ]
  },
  {
    "id": "cloze-orth-orthodontist",
    "type": "cloze",
    "wordIds": [
      "orthodontist"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After months of careful planning, her ____ recommended wearing the retainer every night after the final adjustment.",
    "requiredPos": "n",
    "correctWordId": "orthodontist",
    "options": [
      "orthodontist",
      "orthodox",
      "orthopedic",
      "orthotic"
    ]
  },
  {
    "id": "mcq-orthopedic",
    "type": "meaning-mcq",
    "wordIds": [
      "orthopedic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "orthopedic",
    "options": [
      "正统的；传统的",
      "正字法的；拼写规范的",
      "正畸医生",
      "骨科的；矫形的"
    ],
    "optionWordIds": [
      "orthodox",
      "orthographic",
      "orthodontist",
      "orthopedic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-orthopedic",
    "type": "spell",
    "wordIds": [
      "orthopedic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "骨科的；矫形的",
    "rootHint": "orth = 直·正",
    "accepted": [
      "orthopedic"
    ]
  },
  {
    "id": "cloze-orth-orthopedic",
    "type": "cloze",
    "wordIds": [
      "orthopedic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The runner visited an ____ clinic because the knee pain returned after every long session.",
    "requiredPos": "adj",
    "correctWordId": "orthopedic",
    "options": [
      "orthodontist",
      "memento",
      "orthopedic",
      "prospect"
    ]
  },
  {
    "id": "mcq-orthographic",
    "type": "meaning-mcq",
    "wordIds": [
      "orthographic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "orthographic",
    "options": [
      "矫形的；矫正用的",
      "骨科的；矫形的",
      "正畸医生",
      "正字法的；拼写规范的"
    ],
    "optionWordIds": [
      "orthotic",
      "orthopedic",
      "orthodontist",
      "orthographic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-orthographic",
    "type": "spell",
    "wordIds": [
      "orthographic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "正字法的；拼写规范的",
    "rootHint": "orth = 直·正",
    "accepted": [
      "orthographic"
    ]
  },
  {
    "id": "cloze-orth-orthographic",
    "type": "cloze",
    "wordIds": [
      "orthographic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before accepting the learner’s spelling submission, the language app flagged one ____ error in the completed exercise.",
    "requiredPos": "adj",
    "correctWordId": "orthographic",
    "options": [
      "cognition",
      "orthographic",
      "orthodontist",
      "denature"
    ]
  },
  {
    "id": "mcq-orthotic",
    "type": "meaning-mcq",
    "wordIds": [
      "orthotic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "orthotic",
    "options": [
      "矫形的；矫正用的",
      "正统的；传统的",
      "骨科的；矫形的",
      "正畸医生"
    ],
    "optionWordIds": [
      "orthotic",
      "orthodox",
      "orthopedic",
      "orthodontist"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-orthotic",
    "type": "spell",
    "wordIds": [
      "orthotic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "矫形的；矫正用的",
    "rootHint": "orth = 直·正",
    "accepted": [
      "orthotic"
    ]
  },
  {
    "id": "cloze-orth-orthotic",
    "type": "cloze",
    "wordIds": [
      "orthotic"
    ],
    "rootIds": [
      "orth"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the physiotherapy assessment, the specialist fitted the athlete with a custom ____ insole for each running shoe.",
    "requiredPos": "adj",
    "correctWordId": "orthotic",
    "options": [
      "dement",
      "dementia",
      "orthodontist",
      "orthotic"
    ]
  },
  {
    "id": "mm-orth",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "orth"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orth' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "orth",
    "options": [
      "光亮·照明",
      "大地·土地",
      "洗涤·冲刷",
      "直·正"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-notice",
    "type": "meaning-mcq",
    "wordIds": [
      "notice"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "notice",
    "options": [
      "通知；注意到",
      "概念；观念；想法",
      "高尚的；贵族的",
      "通知；告知"
    ],
    "optionWordIds": [
      "notice",
      "notion",
      "noble",
      "notify"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-notice",
    "type": "spell",
    "wordIds": [
      "notice"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "通知；注意到",
    "rootHint": "noc-know = 知道",
    "accepted": [
      "notice"
    ]
  },
  {
    "id": "cloze-noc-know-notice",
    "type": "cloze",
    "wordIds": [
      "notice"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the final inspection yesterday afternoon, the landlord posted a two-week ____ outside the apartment building.",
    "requiredPos": "n",
    "correctWordId": "notice",
    "options": [
      "noble",
      "notorious",
      "notify",
      "notice"
    ]
  },
  {
    "id": "mcq-notify",
    "type": "meaning-mcq",
    "wordIds": [
      "notify"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "notify",
    "options": [
      "通知；注意到",
      "高尚的；贵族的",
      "概念；观念；想法",
      "通知；告知"
    ],
    "optionWordIds": [
      "notice",
      "noble",
      "notion",
      "notify"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-notify",
    "type": "spell",
    "wordIds": [
      "notify"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "通知；告知",
    "rootHint": "noc-know = 知道",
    "accepted": [
      "notify"
    ]
  },
  {
    "id": "cloze-noc-know-notify",
    "type": "cloze",
    "wordIds": [
      "notify"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "If the elevator remains out of service after midnight, please ____ every resident immediately by text.",
    "requiredPos": "v",
    "correctWordId": "notify",
    "options": [
      "notify",
      "notice",
      "noble",
      "notorious"
    ]
  },
  {
    "id": "mcq-notion",
    "type": "meaning-mcq",
    "wordIds": [
      "notion"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "notion",
    "options": [
      "高尚的；贵族的",
      "概念；观念；想法",
      "通知；注意到",
      "臭名昭著的；声名狼藉的"
    ],
    "optionWordIds": [
      "noble",
      "notion",
      "notice",
      "notorious"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-notion",
    "type": "spell",
    "wordIds": [
      "notion"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "概念；观念；想法",
    "rootHint": "noc-know = 知道",
    "accepted": [
      "notion"
    ]
  },
  {
    "id": "cloze-noc-know-notion",
    "type": "cloze",
    "wordIds": [
      "notion"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her ____ that remote work always lowers productivity disappeared after she reviewed the team’s output.",
    "requiredPos": "n",
    "correctWordId": "notion",
    "options": [
      "notion",
      "notorious",
      "noble",
      "notify"
    ]
  },
  {
    "id": "mcq-noble",
    "type": "meaning-mcq",
    "wordIds": [
      "noble"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "noble",
    "options": [
      "通知；告知",
      "臭名昭著的；声名狼藉的",
      "高尚的；贵族的",
      "通知；注意到"
    ],
    "optionWordIds": [
      "notify",
      "notorious",
      "noble",
      "notice"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-noble",
    "type": "spell",
    "wordIds": [
      "noble"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "高尚的；贵族的",
    "rootHint": "noc-know = 知道",
    "accepted": [
      "noble"
    ]
  },
  {
    "id": "cloze-noc-know-noble",
    "type": "cloze",
    "wordIds": [
      "noble"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The small local charity’s ____ aim was to make clean water affordable for every rural household.",
    "requiredPos": "adj",
    "correctWordId": "noble",
    "options": [
      "notify",
      "noble",
      "notice",
      "notion"
    ]
  },
  {
    "id": "mcq-notorious",
    "type": "meaning-mcq",
    "wordIds": [
      "notorious"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "notorious",
    "options": [
      "通知；注意到",
      "通知；告知",
      "臭名昭著的；声名狼藉的",
      "高尚的；贵族的"
    ],
    "optionWordIds": [
      "notice",
      "notify",
      "notorious",
      "noble"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-notorious",
    "type": "spell",
    "wordIds": [
      "notorious"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "臭名昭著的；声名狼藉的",
    "rootHint": "noc-know = 知道",
    "accepted": [
      "notorious"
    ]
  },
  {
    "id": "cloze-noc-know-notorious",
    "type": "cloze",
    "wordIds": [
      "notorious"
    ],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The district is ____ for traffic jams that begin well before the morning rush hour.",
    "requiredPos": "adj",
    "correctWordId": "notorious",
    "options": [
      "notify",
      "notice",
      "notorious",
      "notion"
    ]
  },
  {
    "id": "mm-noc-know",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "noc-know"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-know' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "noc-know",
    "options": [
      "行走·退让",
      "弯曲·弧形",
      "知道",
      "阴影·遮蔽"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-innocent",
    "type": "meaning-mcq",
    "wordIds": [
      "innocent"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "innocent",
    "options": [
      "清白；无辜；纯洁",
      "无害的；不会引起冒犯的",
      "无辜的；无害的",
      "有害的；致害的"
    ],
    "optionWordIds": [
      "innocence",
      "innocuous",
      "innocent",
      "nocuous"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-innocent",
    "type": "spell",
    "wordIds": [
      "innocent"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "无辜的；无害的",
    "rootHint": "noc-harm = 伤害",
    "accepted": [
      "innocent"
    ]
  },
  {
    "id": "cloze-noc-harm-innocent",
    "type": "cloze",
    "wordIds": [
      "innocent"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The independent investigation cleared the young volunteer, confirming she had remained ____ throughout the entire incident.",
    "requiredPos": "adj",
    "correctWordId": "innocent",
    "options": [
      "innocence",
      "nocebo",
      "innocent",
      "measurement"
    ]
  },
  {
    "id": "mcq-innocuous",
    "type": "meaning-mcq",
    "wordIds": [
      "innocuous"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "innocuous",
    "options": [
      "有害的；致害的",
      "无辜的；无害的",
      "清白；无辜；纯洁",
      "无害的；不会引起冒犯的"
    ],
    "optionWordIds": [
      "nocuous",
      "innocent",
      "innocence",
      "innocuous"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-innocuous",
    "type": "spell",
    "wordIds": [
      "innocuous"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "无害的；不会引起冒犯的",
    "rootHint": "noc-harm = 伤害",
    "accepted": [
      "innocuous"
    ]
  },
  {
    "id": "cloze-noc-harm-innocuous",
    "type": "cloze",
    "wordIds": [
      "innocuous"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Although the warning sounded alarming, the stray email was completely ____ and changed no files.",
    "requiredPos": "adj",
    "correctWordId": "innocuous",
    "options": [
      "scissure",
      "innocence",
      "innocuous",
      "nocebo"
    ]
  },
  {
    "id": "mcq-nocebo",
    "type": "meaning-mcq",
    "wordIds": [
      "nocebo"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nocebo",
    "options": [
      "反安慰剂；预期性不良反应",
      "清白；无辜；纯洁",
      "无害的；不会引起冒犯的",
      "无辜的；无害的"
    ],
    "optionWordIds": [
      "nocebo",
      "innocence",
      "innocuous",
      "innocent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-nocebo",
    "type": "spell",
    "wordIds": [
      "nocebo"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "反安慰剂；预期性不良反应",
    "rootHint": "noc-harm = 伤害",
    "accepted": [
      "nocebo"
    ]
  },
  {
    "id": "cloze-noc-harm-nocebo",
    "type": "cloze",
    "wordIds": [
      "nocebo"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When anxious patients strongly expected dizziness, even the ____ they received during the trial produced headaches and fatigue.",
    "requiredPos": "n",
    "correctWordId": "nocebo",
    "options": [
      "innocuous",
      "nocuous",
      "innocent",
      "nocebo"
    ]
  },
  {
    "id": "mcq-innocence",
    "type": "meaning-mcq",
    "wordIds": [
      "innocence"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "innocence",
    "options": [
      "清白；无辜；纯洁",
      "反安慰剂；预期性不良反应",
      "无辜的；无害的",
      "有害的；致害的"
    ],
    "optionWordIds": [
      "innocence",
      "nocebo",
      "innocent",
      "nocuous"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-innocence",
    "type": "spell",
    "wordIds": [
      "innocence"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "清白；无辜；纯洁",
    "rootHint": "noc-harm = 伤害",
    "accepted": [
      "innocence"
    ]
  },
  {
    "id": "cloze-noc-harm-innocence",
    "type": "cloze",
    "wordIds": [
      "innocence"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the missing receipt surfaced, the prosecutor acknowledged the bookkeeper’s ____ and dropped the fraud charge.",
    "requiredPos": "n",
    "correctWordId": "innocence",
    "options": [
      "innocuous",
      "innocence",
      "nocuous",
      "innocent"
    ]
  },
  {
    "id": "mcq-nocuous",
    "type": "meaning-mcq",
    "wordIds": [
      "nocuous"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nocuous",
    "options": [
      "反安慰剂；预期性不良反应",
      "有害的；致害的",
      "无辜的；无害的",
      "清白；无辜；纯洁"
    ],
    "optionWordIds": [
      "nocebo",
      "nocuous",
      "innocent",
      "innocence"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-nocuous",
    "type": "spell",
    "wordIds": [
      "nocuous"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "有害的；致害的",
    "rootHint": "noc-harm = 伤害",
    "accepted": [
      "nocuous"
    ]
  },
  {
    "id": "cloze-noc-harm-nocuous",
    "type": "cloze",
    "wordIds": [
      "nocuous"
    ],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before testing the purified sample on healthy volunteers, researchers removed every ____ compound from the solution.",
    "requiredPos": "adj",
    "correctWordId": "nocuous",
    "options": [
      "scissors",
      "nocebo",
      "nocuous",
      "innocence"
    ]
  },
  {
    "id": "mm-noc-harm",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "noc-harm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'noc-harm' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "noc-harm",
    "options": [
      "心魂·精神",
      "伤害",
      "四·四角",
      "意志·心愿"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-innovation",
    "type": "meaning-mcq",
    "wordIds": [
      "innovation"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "innovation",
    "options": [
      "创新；新方法",
      "新手；初学者",
      "翻新；整修",
      "见习期；初学期；见习修士"
    ],
    "optionWordIds": [
      "innovation",
      "novice",
      "renovation",
      "novitiate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-innovation",
    "type": "spell",
    "wordIds": [
      "innovation"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "创新；新方法",
    "rootHint": "nov = 新",
    "accepted": [
      "innovation"
    ]
  },
  {
    "id": "cloze-nov-innovation",
    "type": "cloze",
    "wordIds": [
      "innovation"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The city credited the small transit ____ with cutting commuter delays without adding any more buses.",
    "requiredPos": "n",
    "correctWordId": "innovation",
    "options": [
      "innovative",
      "mental",
      "innovation",
      "homogeneous"
    ]
  },
  {
    "id": "mcq-innovative",
    "type": "meaning-mcq",
    "wordIds": [
      "innovative"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "innovative",
    "options": [
      "翻新；整修",
      "见习期；初学期；见习修士",
      "创新的；革新的",
      "创新；新方法"
    ],
    "optionWordIds": [
      "renovation",
      "novitiate",
      "innovative",
      "innovation"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-innovative",
    "type": "spell",
    "wordIds": [
      "innovative"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "创新的；革新的",
    "rootHint": "nov = 新",
    "accepted": [
      "innovative"
    ]
  },
  {
    "id": "cloze-nov-innovative",
    "type": "cloze",
    "wordIds": [
      "innovative"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Its highly ____ use of recycled aluminum made the lightweight shelter practical for rapid emergency housing.",
    "requiredPos": "adj",
    "correctWordId": "innovative",
    "options": [
      "innovative",
      "novice",
      "novitiate",
      "renovation"
    ]
  },
  {
    "id": "mcq-novice",
    "type": "meaning-mcq",
    "wordIds": [
      "novice"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "novice",
    "options": [
      "新手；初学者",
      "见习期；初学期；见习修士",
      "创新的；革新的",
      "创新；新方法"
    ],
    "optionWordIds": [
      "novice",
      "novitiate",
      "innovative",
      "innovation"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-novice",
    "type": "spell",
    "wordIds": [
      "novice"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "新手；初学者",
    "rootHint": "nov = 新",
    "accepted": [
      "novice"
    ]
  },
  {
    "id": "cloze-nov-novice",
    "type": "cloze",
    "wordIds": [
      "novice"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Although she was a complete ____ at climbing, she learned to tie the safety knot within an hour.",
    "requiredPos": "n",
    "correctWordId": "novice",
    "options": [
      "mental",
      "novice",
      "innate",
      "innovative"
    ]
  },
  {
    "id": "mcq-renovation",
    "type": "meaning-mcq",
    "wordIds": [
      "renovation"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "renovation",
    "options": [
      "见习期；初学期；见习修士",
      "创新的；革新的",
      "翻新；整修",
      "创新；新方法"
    ],
    "optionWordIds": [
      "novitiate",
      "innovative",
      "renovation",
      "innovation"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-renovation",
    "type": "spell",
    "wordIds": [
      "renovation"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "翻新；整修",
    "rootHint": "nov = 新",
    "accepted": [
      "renovation"
    ]
  },
  {
    "id": "cloze-nov-renovation",
    "type": "cloze",
    "wordIds": [
      "renovation"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The city library paused its costly ____ so students could continue using the quiet reading room.",
    "requiredPos": "n",
    "correctWordId": "renovation",
    "options": [
      "circumspect",
      "renovation",
      "innovative",
      "incognito"
    ]
  },
  {
    "id": "mcq-novitiate",
    "type": "meaning-mcq",
    "wordIds": [
      "novitiate"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "novitiate",
    "options": [
      "创新的；革新的",
      "新手；初学者",
      "翻新；整修",
      "见习期；初学期；见习修士"
    ],
    "optionWordIds": [
      "innovative",
      "novice",
      "renovation",
      "novitiate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-novitiate",
    "type": "spell",
    "wordIds": [
      "novitiate"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "见习期；初学期；见习修士",
    "rootHint": "nov = 新",
    "accepted": [
      "novitiate"
    ]
  },
  {
    "id": "cloze-nov-novitiate",
    "type": "cloze",
    "wordIds": [
      "novitiate"
    ],
    "rootIds": [
      "nov"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "During his two-year ____ at the monastery, he lived apart from family and worked in the garden.",
    "requiredPos": "n",
    "correctWordId": "novitiate",
    "options": [
      "innovative",
      "novitiate",
      "dement",
      "immense"
    ]
  },
  {
    "id": "mm-nov",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "nov"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nov' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nov",
    "options": [
      "黑暗·幽暗",
      "滑落·失足",
      "新",
      "认识·知晓"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-scope",
    "type": "meaning-mcq",
    "wordIds": [
      "scope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "scope",
    "options": [
      "范围；视野；观察仪器",
      "显微镜",
      "听诊器",
      "潜望镜"
    ],
    "optionWordIds": [
      "scope",
      "microscope",
      "stethoscope",
      "periscope"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-scope",
    "type": "spell",
    "wordIds": [
      "scope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "范围；视野；观察仪器",
    "rootHint": "sco = 观察",
    "accepted": [
      "scope"
    ]
  },
  {
    "id": "cloze-sco-scope",
    "type": "cloze",
    "wordIds": [
      "scope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The proposal was rejected because changing the payment system fell outside the ____ of the original contract.",
    "requiredPos": "n",
    "correctWordId": "scope",
    "options": [
      "nascent",
      "scope",
      "improvident",
      "incognito"
    ]
  },
  {
    "id": "mcq-microscope",
    "type": "meaning-mcq",
    "wordIds": [
      "microscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "microscope",
    "options": [
      "望远镜",
      "显微镜",
      "听诊器",
      "潜望镜"
    ],
    "optionWordIds": [
      "telescope",
      "microscope",
      "stethoscope",
      "periscope"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-microscope",
    "type": "spell",
    "wordIds": [
      "microscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "显微镜",
    "rootHint": "sco = 观察",
    "accepted": [
      "microscope"
    ]
  },
  {
    "id": "cloze-sco-microscope",
    "type": "cloze",
    "wordIds": [
      "microscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "To identify the mineral’s crystal pattern, the geologist placed the thin sample under a high-powered ____.",
    "requiredPos": "n",
    "correctWordId": "microscope",
    "options": [
      "cognate",
      "rescind",
      "omniscient",
      "microscope"
    ]
  },
  {
    "id": "mcq-telescope",
    "type": "meaning-mcq",
    "wordIds": [
      "telescope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "telescope",
    "options": [
      "范围；视野；观察仪器",
      "听诊器",
      "望远镜",
      "潜望镜"
    ],
    "optionWordIds": [
      "scope",
      "stethoscope",
      "telescope",
      "periscope"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-telescope",
    "type": "spell",
    "wordIds": [
      "telescope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "望远镜",
    "rootHint": "sco = 观察",
    "accepted": [
      "telescope"
    ]
  },
  {
    "id": "cloze-sco-telescope",
    "type": "cloze",
    "wordIds": [
      "telescope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The observatory opened its dome shortly before midnight so visitors could use the research ____ on Saturn.",
    "requiredPos": "n",
    "correctWordId": "telescope",
    "options": [
      "prescient",
      "heterogeneous",
      "telescope",
      "denature"
    ]
  },
  {
    "id": "mcq-periscope",
    "type": "meaning-mcq",
    "wordIds": [
      "periscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "periscope",
    "options": [
      "范围；视野；观察仪器",
      "显微镜",
      "听诊器",
      "潜望镜"
    ],
    "optionWordIds": [
      "scope",
      "microscope",
      "stethoscope",
      "periscope"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-periscope",
    "type": "spell",
    "wordIds": [
      "periscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "潜望镜",
    "rootHint": "sco = 观察",
    "accepted": [
      "periscope"
    ]
  },
  {
    "id": "cloze-sco-periscope",
    "type": "cloze",
    "wordIds": [
      "periscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "From the narrow hatch, the submarine commander raised a ____ to inspect the surface before ordering the vessel upward.",
    "requiredPos": "n",
    "correctWordId": "periscope",
    "options": [
      "congenital",
      "denature",
      "prenatal",
      "periscope"
    ]
  },
  {
    "id": "mcq-stethoscope",
    "type": "meaning-mcq",
    "wordIds": [
      "stethoscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stethoscope",
    "options": [
      "潜望镜",
      "望远镜",
      "听诊器",
      "显微镜"
    ],
    "optionWordIds": [
      "periscope",
      "telescope",
      "stethoscope",
      "microscope"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-stethoscope",
    "type": "spell",
    "wordIds": [
      "stethoscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "听诊器",
    "rootHint": "sco = 观察",
    "accepted": [
      "stethoscope"
    ]
  },
  {
    "id": "cloze-sco-stethoscope",
    "type": "cloze",
    "wordIds": [
      "stethoscope"
    ],
    "rootIds": [
      "sco"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After hearing a faint irregular rhythm, the nurse asked the physician to listen again with the ____.",
    "requiredPos": "n",
    "correctWordId": "stethoscope",
    "options": [
      "stethoscope",
      "videlicet",
      "degenerate",
      "prenatal"
    ]
  },
  {
    "id": "mm-sco",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "sco"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sco' group-01"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sco",
    "options": [
      "砍伐·杀",
      "流淌·漫溢",
      "人类·众人",
      "观察"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-orth-orthodox",
    "translation": "重新设计后，团队放弃了曾决定其首次产品发布的每一种正统假设。",
    "explanation": "句中 every ____ assumption 要求一个形容词修饰 assumption，且 abandoned 说明这些假设并非被当作创新，而是作为长期沿袭的标准被放弃。orthodox 的 orth-(直·正) 加 -dox(观点)，表示某观点被视作正确而成为正统；traditional 也能搭配，但本题考查的是“被认为正确”这一词根抓手。干扰思路若只看到“旧的”，会误选 historical；若把 orthodox 当成“强烈坚持”，则会选 zealous，但句法与语义都不支持。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-orth-orthodontist",
    "translation": "她的正畸医生建议在最后一次调整后每晚佩戴保持器。",
    "explanation": "Her ____ recommended... 需要一个表示医疗职业者的单数名词，后文的 retainer 与 final adjustment 又把场景限定在牙齿矫正。orthodontist 由 orth-(直)、odont(牙)和 -ist(从业者)组成，字面即“把牙排直的人”。dentist 虽也是牙科名词，但没有“矫正”的构词线索，也不是本题词根教学目标；hygienist 则负责洁牙，与佩戴保持器的治疗关系不符，因此答案唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-orth-orthopedic",
    "translation": "这名跑者去了骨科诊所，因为每次长跑后膝痛都会复发。",
    "explanation": "an ____ clinic 要填形容词，after every long session 与 knee pain 把语境限定为运动损伤后的专科就诊。orthopedic 含 orth-(矫正)与 ped(儿童)，原指矫正儿童骨骼，现代义扩展为骨科的、矫形的；它与 clinic 是固定医疗搭配。athletic 可以描述跑者，却不能自然修饰诊所的专业科室；pediatric 意为儿科的，与 knee pain 的成人运动场景不符，所以排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-orth-orthographic",
    "translation": "语言应用在接受学习者的拼写提交前，标出了一处正字法错误。",
    "explanation": "one ____ error 要求形容词，accepting the learner’s spelling submission 明确提示这里谈拼写规则而非普通语法。orthographic 由 orth-(正确)、graph(书写)和 -ic(……的)构成，正字法就是规定书写形式是否规范的知识。grammatical 也能修饰 error，但 grammatical 侧重句法，与 spelling submission 的直接线索不符；phonetic 侧重发音，也无法解释屏幕上对书面拼写的标记。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-orth-orthotic",
    "translation": "理疗评估后，专家为这名运动员每只跑鞋配了一副定制矫形鞋垫。",
    "explanation": "The specialist fitted the athlete with a custom ____ insole 要求形容词修饰 insole，after the physiotherapy assessment 与 for each running shoe 提供康复与穿戴场景，说明鞋垫用于矫正步态。orthotic 由 orth-(矫正)与 -otic(与……有关的)组成，表示矫形的、矫正用的；它与 insole 构成医疗辅具搭配。comfortable 只描述舒适，corrective 也可近义但不如 orthotic 精准锁定足部矫形语境；novel 意为新颖的，与评估后的功能需求无关，故选 orthotic。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-know-notice",
    "translation": "最终检查后，房东在公寓外贴出了一份为期两周的通知。",
    "explanation": "posted a two-week ____ outside the apartment 要求单数名词，two-week 说明它是一份有期限的书面信息，posted 又表明它被公开让人看见。notice 在此是“通知”，其中 not-(知道)加 -ice 正表示把事情带到众人面前。announcement 也能表示公告，但“提前两周告知搬迁或终止”这一行政语境中，a two-week notice 是固定表达；warning 侧重危险，句中没有风险线索，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-know-notify",
    "translation": "如果电梯到午夜后仍无法使用，请立即通知住户。",
    "explanation": "Please ____ the residents immediately 要求祈使句动词原形，the residents 是动作接受者，if 从句则规定触发通知的故障条件。notify 由 not-(知道)与 -ify(使……)组成，字面就是“使住户知道”，与 residents 和 immediately 自然搭配。caution 虽可接人，但主要用于警告风险；describe 只需传达描述，不能满足立即报修的紧急信息传递，因此选 notify。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-know-notion",
    "translation": "她认为远程办公总会降低效率，但查看团队产出后这种观念便消失了。",
    "explanation": "Her ____ that... disappeared 要填抽象名词，that 从句解释其具体内容，after she reviewed the team’s output 又说明这个想法经过证据检验而改变。notion 由 not-(知道)加 -ion(思想结果)构成，表示被持有的概念或观念。emotion 是情绪，不能直接接“远程办公总会降低效率”这一命题；function 指功能，也不符合观点被推翻的逻辑，故 notion 最准确。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-know-noble",
    "translation": "这家慈善机构的崇高目标，是让每个农村家庭都能负担清洁用水。",
    "explanation": "The charity’s ____ aim 是形容词修饰名词的结构，to make clean water affordable... 解释目标的利他内容，因此空格应表达令人敬佩的性质。noble 由 nob-(知名、可敬)加 -le 构成，可表示高尚的、贵族的；a noble aim 是常见搭配。notable 意为值得注意的，只评价重要性，不带道德敬意；novel 意为新颖的，与是否帮助农村家庭无关，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-know-notorious",
    "translation": "这个地区以交通拥堵著称，堵车早在早高峰开始前就出现了。",
    "explanation": "The district is ____ for... 要填形容词，for 后的交通拥堵是全城皆知的负面名声，begin well before the morning rush hour 进一步强化问题严重且长期存在。notorious 由 notori-(知名)与 -ous(充满……的)构成，专指因坏事而广为人知。famous 也可接 for，却是中性或褒义，无法表达批评语气；popular 更偏受欢迎，因此都不能准确传递“臭名昭著”的负面抓手。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-harm-innocent",
    "translation": "调查为这名志愿者洗清了嫌疑，确认整起事件中她始终是无辜的。",
    "explanation": "had remained ____ 要求形容词作系动词补语，confirming she... 与 investigation cleared... 共同说明这是对责任归属的判断。innocent 由 in-(不)、noc-(伤害)与 -ent(处于……状态的)组成，表示没有造成伤害或没有作恶，即无辜的。legal 虽能描述程序，却不能描述人的责任状态；ignorant 意为无知，与是否涉案无关，因此干扰项均未抓住“无伤害”的词根。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-harm-innocuous",
    "translation": "尽管警告听起来很吓人，这封误发邮件完全无害，没有改动任何文件。",
    "explanation": "was completely ____ 要填形容词，changed no files 直接说明邮件没有造成损害，although 又提示表面警告与实际后果形成转折。innocuous 含 in-(不)与 noc-(伤害)，表示无害的、不会引起冒犯的。infectious 指可传染的，与是否改文件无关；important 则与警告的威胁语气相反，均不能回应“无损害”的结果线索。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-harm-nocebo",
    "translation": "当患者预想自己会头晕时，即使接受的是反安慰剂，也会出现头痛和疲劳。",
    "explanation": "even the ____ they received 是名词短语，expected dizziness 表明不良症状源于负面预期，produced headaches and fatigue 则显示“预期伤害”真的发生。nocebo 由 noc-(伤害)加表示效应的 -ebo 构成，指反安慰剂或预期性不良反应。placebo 是安慰剂，常用于减轻症状，与句中负面预期导致症状的逻辑相反；medicine 过于宽泛，也没有词根“伤害”这一教学抓手。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-harm-innocence",
    "translation": "missing receipt 出现后，检察官承认记账员的清白，撤销了欺诈指控。",
    "explanation": "the prosecutor acknowledged the bookkeeper’s ____ 要求名词作所有格后的中心语，dropped the fraud charge 说明该名词与法律责任相关，after the missing receipt surfaced 又提供洗清嫌疑的新证据。innocence 由 in-(不)、noc(伤害)与 -ence(状态名词)组成，表示清白、无辜；它与 charge 的法律语境固定搭配。knowledge 意为知道，不能直接作为撤销指控的理由；carelessness 指粗心，会支持而非排除欺诈嫌疑，故词根“免于伤害/作恶”决定答案。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-noc-harm-nocuous",
    "translation": "研究人员在对健康志愿者测试纯化样品前，先除去了有害化合物。",
    "explanation": "removed the ____ compound 要求形容词修饰 compound，before testing... on healthy volunteers 说明移除动作是出于受试者安全考虑，因此空格必须表示物质具有伤害性。nocuous 由 noc-(伤害)与 -uous(具有……性质的)直接组成，即有害的。curious 只是拼写后半相似且意为好奇的；useful 意为有用的，与安全移除的逻辑相反，所以真正抓手只能是 noc-。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-nov-innovation",
    "translation": "该市将通勤延误的缩短归功于这项交通创新，而且没有增加公交车。",
    "explanation": "The city credited the transit ____ with... 要求名词作 with 的宾语，cutting commuter delays 说明它产生了实际效果，without adding more buses 又表明成效来自新方法而非资源增加。innovation 由 in-(引入)、nov(新)与 -ation(结果)构成，专指创新或新方法。increase 意为增加，恰与 without adding 冲突；traffic 是泛指，也不符合 credited...with 对成果来源的要求，故选 innovation。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-nov-innovative",
    "translation": "它创造性地使用再生铝，使轻型避难所适合用作应急住房。",
    "explanation": "Its ____ use of recycled aluminum 要求形容词修饰 use，made the lightweight shelter practical 说明这种使用方式具有突破性并改善了产品功能。innovative 含 in-(引入)与 nov(新)，表示具有创新性质的；highly innovative use 也是常见搭配。effective 意为有效的，却没有表达方法新颖；recycled 只是材料属性，不能修饰“使用方式”的创造性，因此词根 nov 决定答案。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-nov-novice",
    "translation": "虽然她完全是攀岩新手，但一小时内就学会了系安全结。",
    "explanation": "a complete ____ at climbing 是“在某方面完全……的人”，learned...within an hour 又表明她此前缺乏经验。novice 由 nov-(新)与表示人的 -ice 构成，意为新手、初学者，与 at climbing 自然搭配。tourist 指游客，不会因学习速度被评价为新手；professional 意为专业人士，与 complete 和句意转折相反，所以干扰项均不成立。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-nov-renovation",
    "translation": "图书馆暂停翻修，以便学生继续使用安静的阅览室。",
    "explanation": "The library paused its ____ 要填名词，so students could continue using... 表明这项工程会干扰馆内使用，因此它应是建筑整修活动。renovation 由 re-(重新)、nov(新)与 -ation(过程)组成，表示让旧建筑重新变新。innovation 意为创新，与学生能否使用阅览室的施工场景不符；celebration 虽可能暂停，却不会解释持续占用阅览室的问题，故选 renovation。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-nov-novitiate",
    "translation": "在修道院两年的见习期里，他与家人分开生活，并在园中劳作。",
    "explanation": "During his two-year ____ 要填表示时间段的名词，at the monastery 与 lived apart from family 共同限定这是宗教团体训练新人的阶段。novitiate 由 nov-(新)与 -itiate(身份时期)组成，指见习期、初学期或见习修士。holiday 虽是时段，却与修道院规则冲突；education 过于宽泛，不能体现新成员身份与试用性质，因此词根“新来者”是唯一抓手。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-sco-scope",
    "translation": "由于更改付款系统超出了原合同的范围，提案被拒绝。",
    "explanation": "fell outside the ____ of the original contract 要填名词，because changing the payment system 提供被排除的事项，original contract 则把“范围”限定为合同约定的边界。scope 由 scop-(观察、划定可观察区域)加词尾 -e 构成，表示范围、视野；outside the scope of 是固定搭配。range 也可表示范围，但 outside the range of contract 不如 outside the scope of contract 自然，且本题考查 sco 词根；area 过于具体，无法表达合同边界，因此选 scope。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-sco-microscope",
    "translation": "为了辨认矿物的晶体结构，地质学家把薄片样本放在高倍显微镜下。",
    "explanation": "placed the thin sample under a high-powered ____ 要填名词，to identify the mineral’s crystal pattern 说明需要放大观察微小结构，under... 则给出显微镜的典型位置搭配。microscope 由 micro-(小)、scop(观察)与 -e 构成，字面即“观察微小物体的仪器”。magnifier 虽可放大，却不是地质学中观察晶体的标准仪器名称；telescope 用于远距离观察，与 thin sample 和 crystal pattern 无关，故排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-sco-telescope",
    "translation": "天文台在午夜前不久打开穹顶，以便游客使用研究望远镜观察土星。",
    "explanation": "could use the research ____ on Saturn 要填名词，opened its dome shortly before midnight 与 on Saturn 提供天文观测语境，research 又说明它是专业观察仪器。telescope 由 tele-(远)、scop(观察)与 -e 构成，即远距离观察的望远镜。microscope 观察微小物体，与 Saturn 的远距离目标相反；periscope 用于从隐蔽处观察水面，不能安装在天文台穹顶，因此词根前缀决定答案。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-sco-periscope",
    "translation": "从狭窄舱口，潜艇指挥官升起潜望镜，在命令艇身上浮前观察海面。",
    "explanation": "raised a ____ to inspect the surface 要填名词，from the narrow hatch 与 submarine commander 提供潜艇内部的隐蔽观察场景，before ordering the vessel upward 又说明观察发生在上浮之前。periscope 由 peri-(周围、绕过障碍)、scop(观察)与 -e 构成，即潜望镜。telescope 用于开放空间远望，microscope 用于微小样本，stethoscope 用于听诊，均无法从潜艇舱口观察海面，故 periscope 唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "questionId": "cloze-sco-stethoscope",
    "translation": "听到微弱而不规则的心跳节律后，护士请医生再用听诊器听一次。",
    "explanation": "asked the physician to listen again with the ____ 要填名词，a faint irregular rhythm 与 listen 提供诊断心肺声音的线索，with 则说明它是医生贴身使用的诊断工具。stethoscope 由 stetho-(胸)、scop(观察、探查)与 -e 构成，即通过听取胸部声音进行检查的听诊器。telescope 与 microscope 都是光学仪器，不能传递声音；periscope 用于观察外部表面，也不符合 irregular rhythm 的临床语境，因此词根抓手决定答案。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "orth",
    "senses": [
      {
        "sense": "正确·正统",
        "gloss": "观点或规则被认定为正确而成为标准",
        "hook": "直尺压正观点：orthodox 正统，orthographic 写法正确",
        "words": [
          "orthodox",
          "orthographic"
        ]
      },
      {
        "sense": "矫正·变直",
        "gloss": "用医疗或机械方式使歪斜部位回到正确位置",
        "hook": "把弯的拉直：牙齿用 orthodontist，骨骼用 orthopedic，关节用 orthotic",
        "words": [
          "orthodontist",
          "orthopedic",
          "orthotic"
        ]
      }
    ],
    "memoryHook": "把 orth 想象成一把透明直尺：放在观点上叫正统，放在拼写上叫规范，放在牙齿、骨骼和关节上叫矫正。",
    "analogies": [
      "与 nov(新) 对比：orth 强调“直而正确”，nov 强调“新而不同”，所以 orthodox 不是 novel，novel 也不是 orthodox。",
      "与 noc-know 同 order 的“正误/知道”类词对比：orth 处理规范是否正确，noc-know 处理信息是否被人知道，两者都关乎“对”，但构词抓手不同。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "rootId": "noc-know",
    "senses": [
      {
        "sense": "使知道·传递信息",
        "gloss": "把消息带给他人或让自己察觉",
        "hook": "通知单发出：notice 名词通知，notify 动词通知",
        "words": [
          "notice",
          "notify"
        ]
      },
      {
        "sense": "已被知道·名声与观念",
        "gloss": "形成概念，或因某种特质而广为人知",
        "hook": "知道的结果：notion 是想法，noble 是可敬而知名，notorious 是因坏名而知名",
        "words": [
          "notion",
          "noble",
          "notorious"
        ]
      }
    ],
    "memoryHook": "noc-know 讲的是信息如何“被知道”：发出 notice，使用 notify，形成 notion；nob 让人尊敬，notori 让坏名传开。",
    "analogies": [
      "与 noc-harm 对比：两者表面都写 noc，但本根一律是“知道”义——notice/notify/noble 都没有伤害，innocent/nocuous 则只属于 noc-harm。",
      "与 sci(知道) 对比：sci 常保留“科学、意识”的清晰拼写；noc-know 在英语中弱化成 not-/nob-，更需要借 notice、noble 反推 noscere。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "rootId": "noc-harm",
    "senses": [
      {
        "sense": "施加伤害·有害",
        "gloss": "物质、行为或信号具有造成伤害的性质",
        "hook": "骷髅标签上的 noc：nocuous 有害，innocence 接收伤害信号",
        "words": [
          "nocuous",
          "nocebo",
          "innocence"
        ]
      },
      {
        "sense": "免于伤害·无辜",
        "gloss": "人未作恶，或事物不会造成伤害",
        "hook": "in- 把伤害拿走：innocent 没作恶，innocuous 没危害",
        "words": [
          "innocent",
          "innocuous"
        ]
      }
    ],
    "memoryHook": "noc-harm 就是一枚伤害警报器：它响起来是 nocuous 与 innocence，关掉警报则是 innocent 与 innocuous。",
    "analogies": [
      "与 noc-know 对比：两根都可能写成 noc，但本根只能接伤害语境——法庭上的 innocent、化学里的 nocuous 都不是“知道”，notice/notify 才属于 noscere。",
      "与 gen(出生·产生) 对比：gen 问东西怎样产生，noc-harm 问产生后是否造成伤害；innocent 不是没有出生，而是没有作恶。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "rootId": "nov",
    "senses": [
      {
        "sense": "引入新事物",
        "gloss": "把新的方法或设计带入实践",
        "hook": "in 把 nov 推进现实：innovation 是新成果，innovative 是有新意的",
        "words": [
          "innovation",
          "innovative"
        ]
      },
      {
        "sense": "重新变新",
        "gloss": "让旧物再次成为新状态",
        "hook": "re + nov：翻新一栋老房子就是 renovation",
        "words": [
          "renovation"
        ]
      },
      {
        "sense": "新来者",
        "gloss": "经验尚新的人及其训练阶段",
        "hook": "nov 的人像：novice 是新手，novitiate 是他接受训练的时期",
        "words": [
          "novice",
          "novitiate"
        ]
      }
    ],
    "memoryHook": "nov 就是一枚“NEW”标签：in- 把它贴进现实成为 innovation，re- 把旧物再贴一遍成为 renovation，人贴上它就是 novice。",
    "analogies": [
      "与 orth(直·正) 对比：orth 关心事物是否符合正确规范，nov 关心它是否足够新；orthodox 与 innovative 正好是一对教学反差。",
      "与 sco(观察) 对比：sco 关心通过仪器或视野看见对象，nov 关心对象是否足够新；观察到的旧问题可以催生创新，但观察本身不是创新。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  },
  {
    "rootId": "sco",
    "senses": [
      {
        "sense": "观察器械",
        "gloss": "用仪器把观察延伸到更小、更远、被遮挡或身体内部的对象",
        "hook": "micro 向小看，tele 向远看，peri 绕开遮挡看，stetho 探查胸部",
        "words": [
          "microscope",
          "telescope",
          "periscope",
          "stethoscope"
        ]
      },
      {
        "sense": "视野·范围",
        "gloss": "可观察或可处理的边界",
        "hook": "在合同白板上画边界：scope 决定观察与讨论到哪里为止",
        "words": [
          "scope"
        ]
      }
    ],
    "memoryHook": "sco 是“观察”这台相机：micro 调近景，tele 拉远景，peri 绕到侧面，stetho 对准胸口，scope 则决定取景框的边界。",
    "analogies": [
      "与 spect(看) 对比：spect 强调看的动作与呈现的外观，sco 强调用仪器观察或划定可观察范围；prospect 是向前看的前景，microscope 是向小处看的工具。",
      "与 sci(知道) 对比：sco 先通过眼睛或仪器观察，sci 则把观察与认识固化为知道；看到信号未必立即成为知识。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-01.draft.ts（group-01）"
      ]
    }
  }
];
