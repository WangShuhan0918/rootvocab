/**
 * 组批次 group-41（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "sclerosis",
    "surface": "sclerosis",
    "ipa": {
      "uk": "/skləˈɹəʊ.sɪs/",
      "us": "/skləˈɹoʊ.sɪs/"
    },
    "pos": "n",
    "rootIds": [
      "scler"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "（组织或器官的）硬化；硬化症",
    "decomposition": [
      {
        "form": "scler",
        "lemma": "σκέλλω / σκληρός / σκληρότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "硬化·僵硬"
      },
      {
        "form": "osis",
        "lemma": "-ωσις（过程或状态名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "变硬的过程或状态"
      }
    ],
    "morphemeGloss": "scler-(σκληρόω「使变硬」、σκληρός「硬的」的词干) + -osis(-ωσις 过程/状态名词)：变硬的过程或状态 → 组织或器官的病理性硬化；特指某种硬化症",
    "mnemonic": "病理课上，老师把正常动脉与变硬的标本并排放在灯箱上：后者的管壁已 scler(硬) 成一根僵管，对应的“变硬过程”就是 sclerosis",
    "examples": [
      {
        "en": "The biopsy confirmed sclerosis of the heart valve, which kept it from opening fully.",
        "zh": "活检证实心脏瓣膜发生硬化，导致它无法完全打开。"
      }
    ],
    "collocations": [
      "multiple sclerosis",
      "arterial sclerosis",
      "cerebral sclerosis"
    ],
    "synonyms": [
      "hardening",
      "induration",
      "fibrosis"
    ],
    "antonyms": [
      "softening",
      "relaxation"
    ],
    "cognates": [
      "sclerotic",
      "sclera",
      "atherosclerosis",
      "sclerenchyma"
    ],
    "irregularities": [
      "词源引文：sclerosis < Greek σκλήρωσις「hardening」< σκληρόω「to harden」< σκληρός「hard」；cache 原文另注英语表面构成为 sclero- + -osis——scler- 的“变硬”主线不变。",
      "术语边界：sclerosis 指组织的病理硬化或某种硬化症，不泛指任何材质“变硬”；医学写作中要说明具体部位，如 arterial sclerosis、multiple sclerosis。",
      "词频注记：frequencyRank 14000 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sclerosis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*(s)kelh₁-}}\nFrom {{der|en|grc|σκλήρωσις||hardening}}, from {{m|grc|σκληρόω|t=to harden}}, from {{m|grc|σκληρός||hard}}; {{surf|en|sclero-|-osis|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sclerosis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sclerotic",
    "surface": "sclerotic",
    "ipa": {
      "uk": "/skləˈɹɒtɪk/",
      "us": "/skləˈɹɑtɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "scler"
    ],
    "cefr": "C1",
    "frequencyRank": 23000,
    "difficulty": 3,
    "gloss": "硬化的；患硬化症的",
    "decomposition": [
      {
        "form": "scler",
        "lemma": "σκέλλω / σκληρός / σκληρότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "硬化·僵硬"
      },
      {
        "form": "otic",
        "lemma": "-ωτικός（具有…性质的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有变硬性质的"
      }
    ],
    "morphemeGloss": "scler-(sclera「巩膜」与 sclerōsis「硬化」的词干) + -otic(-ωτικός 具有…性质的形容词)：处于硬化状态、具有硬化性质的 → 硬化的；患硬化症的",
    "mnemonic": "放射科医生指着片子说“这些管壁已经 scler(硬) 了”：能这样描述血管状态的形容词，就是 sclerotic",
    "examples": [
      {
        "en": "The surgeon could not clamp the sclerotic artery without tearing its brittle wall.",
        "zh": "外科医生若夹住这条硬化的动脉，就会撕裂它脆弱的管壁。"
      }
    ],
    "collocations": [
      "sclerotic tissue",
      "sclerotic plaques",
      "become sclerotic"
    ],
    "synonyms": [
      "hardened",
      "indurated",
      "rigid"
    ],
    "antonyms": [
      "pliable",
      "soft",
      "compliant"
    ],
    "cognates": [
      "sclerosis",
      "sclera",
      "atherosclerosis",
      "sclerenchyma"
    ],
    "irregularities": [
      "词源引文：sclerotic < sclera(alternative form scler-) + -otic——cache 给的是 af（analogy-forming）链，词根侧的 σκληρός「hard」由 roots.sample 冻结 originForm 与 sclera / sclerosis 的 cache 引文支撑，留证据层逐项比对。",
      "术语边界：sclerotic 主要用于医学或生物学，描写组织、血管、瓣膜“已硬化”的状态；修饰观点、制度僵化时多用比喻义，需上下文提示，不能替代普通形容词 rigid。",
      "形近辨析：sclerotic 与 sclerosis 共享 scler-，前者是“硬化的”状态形容词，后者是“硬化”的过程或病症名词；与 scleroma（硬化瘤）不同，后者是局灶性病变。",
      "词频注记：frequencyRank 23000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sclerotic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|sclera<alt:scler(a)>|-otic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/sclerotic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sclera",
    "surface": "sclera",
    "ipa": {
      "uk": "/ˈsklɛəɹə/",
      "us": "/ˈsklɛrə/"
    },
    "pos": "n",
    "rootIds": [
      "scler"
    ],
    "cefr": "C1",
    "frequencyRank": 36000,
    "difficulty": 3,
    "gloss": "巩膜（眼球外层的白色部分）",
    "decomposition": [
      {
        "form": "scler",
        "lemma": "σκέλλω / σκληρός / σκληρότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "硬化·僵硬"
      },
      {
        "form": "a",
        "lemma": "-α（希腊语阴性名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "硬而坚韧的膜状结构"
      }
    ],
    "morphemeGloss": "scler-(σκληρός「hard」的词干) + -a(-α 名词尾)：硬、坚韧的结构 → 眼球外层那层硬而有保护作用的白色膜 → 巩膜",
    "mnemonic": "体检时医生让你向左看，然后用棉签轻触眼球外侧的白色部分：那块硬壳叫 scler(硬) 膜，拉丁化名词就是 sclera",
    "examples": [
      {
        "en": "The nurse checked the patient's sclera for yellowing before the blood test.",
        "zh": "抽血前，护士检查患者巩膜是否发黄。"
      }
    ],
    "collocations": [
      "the sclera of the eye",
      "yellow sclera",
      "scleral rupture"
    ],
    "synonyms": [
      "white of the eye"
    ],
    "cognates": [
      "sclerosis",
      "sclerotic",
      "atherosclerosis",
      "sclerenchyma"
    ],
    "irregularities": [
      "词源引文：sclera < Neo-Latin sclera < Greek σκληρός「hard」——cache 原文直接给出“硬”的来源，故本词是 scler 根最直观的解剖学锚点。",
      "术语边界：sclera 是解剖学专有名词，指眼球外层的白色纤维膜，不等于整只眼睛或眼白在日常语境中的俗称；医学例句必须落在眼球结构上。",
      "拼写注记：sclera 中的 -a 是希腊阴性名词尾，不要与 scler-osis 的 -osis 混淆；两词共享“硬”，但 sclera 是具体结构，sclerosis 是硬化过程。",
      "词频注记：frequencyRank 36000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sclera'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|la-new|sclera}}, from {{der|en|grc|σκληρός||hard}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sclera",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "atherosclerosis",
    "surface": "atherosclerosis",
    "ipa": {
      "uk": "/ˌæθɚoʊskləˈɹoʊsəs/",
      "us": "/ˌæθɚoʊskləˈɹoʊsəs/"
    },
    "pos": "n",
    "rootIds": [
      "scler"
    ],
    "cefr": "C2",
    "frequencyRank": 39000,
    "difficulty": 3,
    "gloss": "动脉粥样硬化",
    "decomposition": [
      {
        "form": "athero",
        "lemma": "αθέρα（粥样斑块的希腊组合形式）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "粥样脂质沉积"
      },
      {
        "form": "scleros",
        "lemma": "σκέλλω / σκληρός / σκληρότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "硬化·僵硬",
        "stemVariant": "participle"
      },
      {
        "form": "is",
        "lemma": "-ισις（过程或状态名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "粥样沉积导致的硬化过程"
      }
    ],
    "morphemeGloss": "athero-(atheroma「粥样斑块」的组合前缀，脂质像粥一样沉积) + scleros-(σκληρόω「使硬化」的词干) + -is(-ισις 过程名词)：脂质沉积在动脉壁内并使其变硬 → 动脉粥样硬化",
    "mnemonic": "把血管想象成老水管：先有一层油腻的“粥”贴在内壁，久而久之把管壁 athero(粥样) + scler(硬) 掉，这就是 atherosclerosis",
    "examples": [
      {
        "en": "A diet low in saturated fat may slow the progression of atherosclerosis.",
        "zh": "低饱和脂肪饮食或可减缓动脉粥样硬化的进展。"
      }
    ],
    "collocations": [
      "coronary atherosclerosis",
      "atherosclerosis of the aorta",
      "slow the progression of atherosclerosis"
    ],
    "synonyms": [
      "arterial hardening",
      "atheromatous disease"
    ],
    "antonyms": [
      "arterial elasticity"
    ],
    "cognates": [
      "sclerosis",
      "sclerotic",
      "sclera",
      "sclerenchyma"
    ],
    "irregularities": [
      "词源引文：atherosclerosis < athero- + sclerosis——cache 为 af（analogy-forming）链，两个成分分别对应“粥样斑块”与“硬化”；本波任务书亦登记 Claude 补词理由：athero 粥样 + sclerosis 硬化。",
      "词干回指：根词素形作 scleros-，lemma 回指冻结 originForm σκέλλω / σκληρός / σκληρότης；本波词干变形明确允许 scler- / atheroscleros- 两形。",
      "术语边界：atherosclerosis 是动脉壁的脂质沉积与硬化过程，比 sclerosis 更具体；临床常用复数 plaques 描述病灶，但整词义不能缩成普通“血管变硬”。",
      "词频注记：frequencyRank 39000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'atherosclerosis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|athero-|sclerosis|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/atherosclerosis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sclerenchyma",
    "surface": "sclerenchyma",
    "ipa": {
      "uk": "/sklɪəɹˈɛŋkɪmə/",
      "us": "/skləɹˈɛŋkəmə/"
    },
    "pos": "n",
    "rootIds": [
      "scler"
    ],
    "cefr": "C2",
    "frequencyRank": 150000,
    "difficulty": 3,
    "gloss": "厚壁组织（植物中起支撑作用的硬化组织）",
    "decomposition": [
      {
        "form": "scler",
        "lemma": "σκέλλω / σκληρός / σκληρότης",
        "type": "root",
        "lang": "greek",
        "coreImage": "硬化·僵硬"
      },
      {
        "form": "enchyma",
        "lemma": "-εγχυμα（注入、组织构成的组合尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "注入并变硬的组织"
      }
    ],
    "morphemeGloss": "scler-(σκληρός「hard」的词干) + -enchyma(-εγχυμα，与组织构成相关的组合尾)：被硬化、变坚硬的植物组织 → 厚壁组织；以厚壁细胞支撑茎叶的组织",
    "mnemonic": "摸一摸芦苇空心的硬秆：真正撑住它的不是外皮，而是内层一层 scler(硬) 细胞，植物学把这层叫 sclerenchyma",
    "examples": [
      {
        "en": "The rigid stems owe their strength to thick-walled sclerenchyma beneath the epidermis.",
        "zh": "这些坚硬的茎之所以结实，是因为表皮下有细胞壁很厚的厚壁组织。"
      }
    ],
    "collocations": [
      "xylem sclerenchyma",
      "thick-walled sclerenchyma",
      "sclerenchyma fibres"
    ],
    "synonyms": [
      "supporting tissue",
      "hard plant tissue"
    ],
    "antonyms": [
      "parenchyma"
    ],
    "cognates": [
      "sclerosis",
      "sclerotic",
      "sclera",
      "atherosclerosis"
    ],
    "irregularities": [
      "词源引文：sclerenchyma < sclero- + enchyma——cache 原文是 confix（confix）链，scler- 的“硬”与 roots.sample 冻结 originForm 对齐，-enchyma 的细部词源留证据层比对。",
      "术语边界：sclerenchyma 是植物组织学专业词，例句必须落在“厚壁、支撑”的本义；与软组织 parenchyma（薄壁组织）形成教学对照，不能泛指所有植物细胞。",
      "语域注记：C2 植物学术语，中文常译“厚壁组织”；日常写作若无专业语境，优先用 supporting tissue 解释，正式术语保留 sclerenchyma。",
      "词频注记：frequencyRank 150000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sclerenchyma'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|sclero|enchyma}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sclerenchyma",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "disturb",
    "surface": "disturb",
    "ipa": {
      "uk": "/dɪˈstɜːb/",
      "us": "/dɪˈstɝb/"
    },
    "pos": "v",
    "rootIds": [
      "turb"
    ],
    "cefr": "B1",
    "frequencyRank": 1500,
    "difficulty": 1,
    "gloss": "打扰，干扰；搅乱，使紊乱",
    "decomposition": [
      {
        "form": "dis",
        "lemma": "dis-（加强语气的前缀）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "彻底地、加强地"
      },
      {
        "form": "turb",
        "lemma": "turba",
        "type": "root",
        "lang": "latin",
        "coreImage": "搅乱·浑浊"
      },
      {
        "form": "",
        "lemma": "-āre（拉丁第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做出搅乱的动作"
      }
    ],
    "morphemeGloss": "dis-(此处为加强语气，不是“分开”) + turb-(turbāre「throw into disorder」的词干) + -are(动词尾)：把人或事物更彻底地搅进混乱 → 打扰、干扰；使秩序或环境紊乱",
    "mnemonic": "图书馆里有人把椅子拖得刺耳，管理员敲敲门：“请不要 disturb(搅乱) 其他读者。”想到 turbare 就是“扔进混乱”，打扰也是一次小小的搅乱",
    "examples": [
      {
        "en": "Please turn off the porch light so it does not disturb the baby.",
        "zh": "请关掉门廊灯，免得打扰宝宝。"
      }
    ],
    "collocations": [
      "disturb the peace",
      "do not disturb",
      "disturb a sleeping child"
    ],
    "synonyms": [
      "interrupt",
      "bother",
      "unsettle"
    ],
    "antonyms": [
      "calm",
      "soothe",
      "leave undisturbed"
    ],
    "cognates": [
      "turbulence",
      "turbulent",
      "perturb",
      "turbid"
    ],
    "irregularities": [
      "root-teaching-required：disturb 是 turba「搅乱·浑浊」根 B1 动词入口——dis-(此处加强) + turb-(turbāre「throw into disorder」) + -are(动词尾) 把“打扰、干扰”还原成“把人或事彻底搅进混乱”，学生由此抓住 turb- = 搅乱，再进 turbulence(搅乱的状态) / turbulent(搅乱的) / perturb(把内心搅乱) / turbid(搅浑的) 就有共同抓手。",
      "词源引文：disturb < Latin disturbāre，cache 原文明写 intensifying for turbāre「to throw into disorder」——因此本词 dis- 按加强语气讲，不按“分开、除去”硬拆。",
      "术语边界：disturb 可指打断安静或休息，也可指搅乱秩序、环境、状态；与 annoy（使人恼火）相比，disturb 更强调对安静、平衡或正常进行的破坏。",
      "词频注记：frequencyRank 1500 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'disturb'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|destourben}}, from {{der|en|xno|distourber}} and {{der|en|fro|destorber}}, from {{der|en|la|disturbare}}, intensifying for {{m|la|turbare||to throw into disorder}}, ultimately from {{der|en|ine-pro|*twerH-|*(s)twerH-}}, {{m|ine-pro|*(s)turH-||to rotate, swirl, twirl, move around}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/disturb",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "turbulence",
    "surface": "turbulence",
    "ipa": {
      "uk": "/ˈtɜː.bjə.ləns/",
      "us": "/ˈtɝ.bjə.ləns/"
    },
    "pos": "n",
    "rootIds": [
      "turb"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 2,
    "gloss": "骚乱，动荡；（空气或液体的）湍流、紊流",
    "decomposition": [
      {
        "form": "turb",
        "lemma": "turba",
        "type": "root",
        "lang": "latin",
        "coreImage": "搅乱·浑浊"
      },
      {
        "form": "ulence",
        "lemma": "-ulentia（充满…、具有…性质的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满搅乱的状态"
      }
    ],
    "morphemeGloss": "turb-(turbulentus「troubled, disorderly」的词干) + -ulence(-ulentia 抽象名词，表示“具有搅乱性质的状态”)：被持续搅乱、充满无序运动的状态 → 社会或局势的骚乱、动荡；流体中的湍流、紊流",
    "mnemonic": "飞机越过云墙时杯里的水开始乱晃，广播说“前方有 turbulence(湍流)”；把整个社会也想象成这杯水，局面动荡同样叫 turbulence",
    "examples": [
      {
        "en": "The captain warned passengers that turbulence would begin as the plane crossed the storm front.",
        "zh": "机长提醒乘客，飞机穿过风暴锋面时将出现湍流。"
      }
    ],
    "collocations": [
      "political turbulence",
      "air turbulence",
      "market turbulence"
    ],
    "synonyms": [
      "upheaval",
      "turmoil",
      "instability",
      "agitation"
    ],
    "antonyms": [
      "calm",
      "stability",
      "smooth conditions"
    ],
    "cognates": [
      "disturb",
      "turbulent",
      "perturb",
      "turbid"
    ],
    "irregularities": [
      "root-teaching-required：turbulence 是 turba「搅乱·浑浊」根 B2 名词入口——turb-(被搅乱的词干) + -ulence(-ulentia 抽象名词) 把“骚乱、动荡、湍流”还原成“充满搅乱的状态”，学生由此抓住 turb- = 搅乱，再进 disturb(搅进去) / turbulent(正在搅乱的) / perturb / turbid 就有共同抓手。",
      "词源引文：turbulence < Middle English turbulence < Late Latin turbulentia「trouble, disquiet」，英语再以 turbulent + -ence 组合——cache 原文与本词的“无序、骚乱”义对齐。",
      "术语边界：turbulence 既可指社会、政治、市场的动荡，也可指空气或液体的湍流；物理义强调不规则流动，不能只译成“混乱的空气”。",
      "词频注记：frequencyRank 6000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turbulence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|turbulence|t=turbidity, cloudiness}}, from {{der|en|la-lat|turbulentia|t=trouble, disquiet}}.<ref>{{R:Online Etymology Dictionary|pos=n|v=38991}}</ref> {{surf|en|turbulent|-ence}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/turbulence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "turbulent",
    "surface": "turbulent",
    "ipa": {
      "uk": "/ˈtɜːbjələnt/",
      "us": "/ˈtɝbjələnt/"
    },
    "pos": "adj",
    "rootIds": [
      "turb"
    ],
    "cefr": "B2",
    "frequencyRank": 7500,
    "difficulty": 2,
    "gloss": "动荡的，混乱的；（水流、气流）汹涌的、湍急的",
    "decomposition": [
      {
        "form": "turb",
        "lemma": "turba",
        "type": "root",
        "lang": "latin",
        "coreImage": "搅乱·浑浊"
      },
      {
        "form": "ulent",
        "lemma": "-ulentus（充满…、具有…性质的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "充满搅乱性质的"
      }
    ],
    "morphemeGloss": "turb-(turbāre「to agitate」的词干) + -ulent(-ulentus 充满…的形容词)：不断被搅动、充满无序运动的 → 社会或局势动荡的、混乱的；流体汹涌的、湍急的",
    "mnemonic": "政变后的首都街头挤满抗议者，记者把这半个月称为 turbulent weeks——整个城市被 turb(搅) 得没有一刻平静",
    "examples": [
      {
        "en": "Investors sold shares during the turbulent two weeks that followed the merger.",
        "zh": "并购后的两周局势动荡，投资者纷纷抛售股票。"
      }
    ],
    "collocations": [
      "a turbulent period",
      "turbulent markets",
      "turbulent waters"
    ],
    "synonyms": [
      "unstable",
      "tumultuous",
      "stormy",
      "chaotic"
    ],
    "antonyms": [
      "calm",
      "stable",
      "tranquil"
    ],
    "cognates": [
      "disturb",
      "turbulence",
      "perturb",
      "turbid"
    ],
    "irregularities": [
      "root-teaching-required：turbulent 是 turba「搅乱·浑浊」根 B2 形容词入口——turb-(被搅乱的词干) + -ulent(-ulentus 充满…的) 把“动荡的、混乱的”还原成“充满搅乱性质的”，学生由此抓住 turb- = 搅乱，再进 turbulence(名词) / disturb(动词) / perturb / turbid 就有共同抓手。",
      "词源引文：turbulent < Old French turbulent < Latin turbulentus < turba「disorder, tumult, crowd」——cache 原文直接把形容词的“无序”义连回 turba。",
      "同形辨析：turbulent 与 turbulence 同源不同词性，前者修饰时期、市场、水面，后者是抽象状态或物理现象名词；不要把 turbulent 当成 turbulence 的拼写变体。",
      "词频注记：frequencyRank 7500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turbulent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|turbulent}}, from {{der|en|frm|turbulent}}, from {{der|en|la|turbulentus}}, from {{m|la|turba|t=disorder, tumult, crowd}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/turbulent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "perturb",
    "surface": "perturb",
    "ipa": {
      "uk": "/pəˈtɜːb/",
      "us": "/pəɹˈtɜɹb/"
    },
    "pos": "v",
    "rootIds": [
      "turb"
    ],
    "cefr": "C1",
    "frequencyRank": 19000,
    "difficulty": 2,
    "gloss": "扰乱，使不安；使心神不宁",
    "decomposition": [
      {
        "form": "per",
        "lemma": "per-（加强语气的前缀）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "彻底地、贯穿地"
      },
      {
        "form": "turb",
        "lemma": "turba",
        "type": "root",
        "lang": "latin",
        "coreImage": "搅乱·浑浊"
      },
      {
        "form": "",
        "lemma": "-āre（拉丁第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做出搅乱的动作"
      }
    ],
    "morphemeGloss": "per-(加强，不是“穿过”这一空间义) + turb-(perturbāre「to confuse, alarm」的词干) + -are(动词尾)：把内心或局面彻底搅乱 → 使不安、使心神不宁；扰乱某项进行中的事情",
    "mnemonic": "等待面试时，走廊里的电话每隔一分钟响一次；每一次铃声都 per(彻底) 地 turb(搅) 乱你的心跳，那种被扰乱的感觉就是 perturb",
    "examples": [
      {
        "en": "The missing comma did not perturb the editor until the quotation began to change meaning.",
        "zh": "起初那个缺失的逗号并未让编辑不安，直到引文开始改变意思。"
      }
    ],
    "collocations": [
      "deeply perturbed",
      "perturb the result",
      "nothing perturbs him"
    ],
    "synonyms": [
      "unsettle",
      "disturb",
      "alarm",
      "disquiet"
    ],
    "antonyms": [
      "reassure",
      "calm",
      "soothe"
    ],
    "cognates": [
      "disturb",
      "turbulence",
      "turbulent",
      "turbid"
    ],
    "irregularities": [
      "词源引文：perturb < Latin perturbāre「to confuse; to alarm」，cache 原文明写 per- 为 intensifying prefix + turbō「to agitate, unsettle」< turba「disorder, disturbance」——per- 按加强语气讲。",
      "术语边界：perturb 常指使人心神不宁，也可用于使计算、实验、局面受到扰乱；与 disturb 相比语气更“由内而外”，多用于心理、科学或正式语境。",
      "形近辨析：perturb 的 per- 与 perturbant（扰动源）相关，不是 prep（在…之前）或 per cent；记忆时抓住“彻底搅乱”，不把前缀误读成“每个”。",
      "词频注记：frequencyRank 19000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'perturb'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per-|id=fare|*(s)twerH-}}\nFrom Late {{inh|en|enm|perturben|t=to disturb (someone) mentally, disquiet; to cause disorder to (something), confuse; to hinder (something)}},<ref>{{R:MED Online|entry=perturben|pos=v|id=MED33142}}</ref> from {{der|en|fro|perturber}}, and from its {{lg|etymon}} {{der|en|la|perturbāre}}, the {{lg|present}} {{lg|active}} {{lg|infinitive}} of {{m|la|perturbō|t=to confuse; to alarm, disturb, trouble, perturb}}, from {{m|la|per-|pos={{lg|intensifying}} {{lg|prefix}}}} + {{m|la|turbō|t=to agitate, disturb, unsettle, perturb; to upset}}<ref>Compare {{R:OED Online|pos=v|id=5304084336|date=March 2025|nodot=1}}; {{R:Lexico|pos=v}}</ref> (from {{m|la|turba|t=disorder, disturbance, turmoil}} (possibly from {{der|en|grc|τῠ́ρβη|t=confusion, disorder, tumult}}, either from {{der|en|qsb-grc}}, or {{der|en|ine-pro|*(s)twerH-|t=to agitate, stir up; to urge on, propel}}) + {{m|la|-ō|pos={{lg|suffix}} forming {{lg|infinitive}}s of regular first-{{lg|conjugation}} {{lg|verb}}s}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/perturb",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "turbid",
    "surface": "turbid",
    "ipa": {
      "uk": "/ˈtɜː(ɹ)bɪd/",
      "us": "/ˈtɜː(ɹ)bɪd/"
    },
    "pos": "adj",
    "rootIds": [
      "turb"
    ],
    "cefr": "C2",
    "frequencyRank": 52000,
    "difficulty": 3,
    "gloss": "（液体）浑浊的，混浊的；（气氛、文字）混乱的",
    "decomposition": [
      {
        "form": "turb",
        "lemma": "turba",
        "type": "root",
        "lang": "latin",
        "coreImage": "搅乱·浑浊"
      },
      {
        "form": "id",
        "lemma": "-idus（具有…性质的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被搅浑、充满浊物的"
      }
    ],
    "morphemeGloss": "turb-(拉丁 turbidus「disturbed」的词干) + -id(-idus 具有…性质的形容词)：被搅动得不清澈、充满混杂物的 → 液体浑浊的；比喻气氛、思路、文字混乱不清的",
    "mnemonic": "雨后河面像被谁搅了一勺泥：水色 turb(浑) 得看不见河底，turbid 就是“被搅浑的”那层颜色",
    "examples": [
      {
        "en": "After heavy rain, the creek ran turbid with silt from the construction site.",
        "zh": "大雨过后，小溪因建筑工地的泥沙而变得浑浊。"
      }
    ],
    "collocations": [
      "turbid water",
      "a turbid stream",
      "turbid prose"
    ],
    "synonyms": [
      "muddy",
      "cloudy",
      "opaque",
      "murky"
    ],
    "antonyms": [
      "clear",
      "limpid",
      "transparent"
    ],
    "cognates": [
      "disturb",
      "turbulence",
      "turbulent",
      "perturb"
    ],
    "irregularities": [
      "词源引文：turbid < Latin turbidus「disturbed」，来自 turba「mass, throng, crowd, tumult, disturbance」——cache 原文给出“被搅动→浑浊”的语义链。",
      "术语边界：turbid 的本义是液体因悬浮物而不清澈，常用于水文、化学或环境描写；用于文章、气氛时是比喻义，需上下文说明“思路或表达不清”，不能替代普通 confusing。",
      "形近辨析：turbid 与 turbulent 都来自 turba，但 turbid 强调“浑浊、不透明”，turbulent 强调“动荡、汹涌”；一条河可以说 both turbulent and turbid，二义不可互换。",
      "词频注记：frequencyRank 52000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turbid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:turbide<ety:bor<la:turbidus>>|tree=1}}\nFrom {{inh|en|enm|turbide}}, borrowed from {{der|en|la|turbidus|t=disturbed}}, from {{m|la|turba|t=mass, throng, crowd, tumult, disturbance}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/turbid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "curve",
    "surface": "curve",
    "ipa": {
      "uk": "/kɜːv/",
      "us": "/kɚv/"
    },
    "pos": "n",
    "rootIds": [
      "curv"
    ],
    "cefr": "B1",
    "frequencyRank": 1800,
    "difficulty": 1,
    "gloss": "曲线；弯曲，转弯处",
    "decomposition": [
      {
        "form": "curv",
        "lemma": "curvus / curvare",
        "type": "root",
        "lang": "latin",
        "coreImage": "弯曲·弧形"
      },
      {
        "form": "e",
        "lemma": "-e（拉丁借词的名词化尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被弯出的弧形"
      }
    ],
    "morphemeGloss": "curv-(curvus「bent, curved」的词干) + -e(英语借词中的名词化尾)：一条被弯出的弧形 → 曲线；道路或线条的弯曲处 → 转弯",
    "mnemonic": "山路指示牌上画着一个大弯：那条 curv(弯) 出来的线就是 curve，司机看见它就要减速",
    "examples": [
      {
        "en": "The surveyor marked where the road makes a sharp curve around the hillside.",
        "zh": "测量员标出了道路绕山腰急转弯的位置。"
      }
    ],
    "collocations": [
      "a sharp curve",
      "learning curve",
      "demand curve"
    ],
    "synonyms": [
      "arc",
      "bend",
      "contour",
      "turn"
    ],
    "antonyms": [
      "straight line"
    ],
    "cognates": [
      "curvature",
      "curvaceous",
      "curvy",
      "recurve"
    ],
    "irregularities": [
      "root-teaching-required：curve 是 curvus / curvare「弯曲·弧形」根 B1 名词入口——curv-(curvus「bent」的词干) + -e(名词化尾) 把“曲线、转弯处”还原成“被弯出的弧形”，学生由此抓住 curv- = 弯曲，再进 curvature(弯曲程度) / curvaceous(有曲线的) / curvy(弯弯曲曲的) / recurve(弯回去) 就有共同抓手。",
      "词源引文：curve < Latin curvus「bent, curved」，cache 原文另注 ultimately from PIE * (s)ker-「to bend, curve, turn」——英语 curve 的“弯”义与冻结 originForm 直接对齐。",
      "术语边界：curve 作名词可指几何曲线、道路转弯、图表趋势线，也常用于 learning curve、demand curve 等比喻；不要把 curve 与动词 bend 完全等同，curve 更强调连续的弧线。",
      "词频注记：frequencyRank 1800 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curve'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*(s)ker- (turn)}}\n{{ety|en|:der|la:curvus}}\nAttested since the 1690s, from {{der|en|la|curvus|t=bent, curved}}, ultimately from {{der|en|ine-pro|*(s)ker-||to bend, curve, turn|id=turn}} + {{m|ine-pro|*-wós}}. {{doublet|en|curb|shrink|carcer|cancer}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/curve",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "curvature",
    "surface": "curvature",
    "ipa": {
      "uk": "/ˈkɜɹ.və.tʃəɹ/",
      "us": "/ˈkɜɹ.və.tʃəɹ/"
    },
    "pos": "n",
    "rootIds": [
      "curv"
    ],
    "cefr": "C1",
    "frequencyRank": 31000,
    "difficulty": 3,
    "gloss": "弯曲；曲率",
    "decomposition": [
      {
        "form": "curv",
        "lemma": "curvus / curvare",
        "type": "root",
        "lang": "latin",
        "coreImage": "弯曲·弧形"
      },
      {
        "form": "ature",
        "lemma": "-ātūra（动作结果或性质的抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "弯曲所呈现的程度或状态"
      }
    ],
    "morphemeGloss": "curv-(curvāre「to bend」的词干) + -ature(-ātūra 动作结果、性质的抽象名词)：弯曲所呈现出来的程度、状态或结果 → 弯曲；几何、医学或工程语境中的曲率",
    "mnemonic": "牙医把牙弓模型放在灯光下，量出它那道弯的“弯度”：curv(弯) 出来的数值就叫 curvature",
    "examples": [
      {
        "en": "Doctors measured the curvature of the child's spine at each check-up.",
        "zh": "医生在每次复查时都会测量孩子脊柱的弯曲程度。"
      }
    ],
    "collocations": [
      "spinal curvature",
      "surface curvature",
      "measure the curvature"
    ],
    "synonyms": [
      "bend",
      "arc",
      "bowed shape"
    ],
    "antonyms": [
      "straightness",
      "flatness"
    ],
    "cognates": [
      "curve",
      "curvaceous",
      "curvy",
      "recurve"
    ],
    "irregularities": [
      "词源引文：curvature < Latin curvatura < curvāre「to bend」——cache 原文直接给出“弯曲”的动词来源，-ātūra 表动作结果或性质。",
      "术语边界：curvature 不是简单的“弯曲动作”，而是弯曲所呈现的程度、形状或曲率；数学、医学、工程中常需量化，中文可译“曲率”，日常语境可译“弯曲程度”。",
      "形近辨析：curvature 与 curve 共享 curv-，但前者是抽象性质或程度名词，后者可指具体曲线、转弯；curve 的动词义是“弯曲、转弯”，curvature 通常不用来指一次转弯。",
      "词频注记：frequencyRank 31000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curvature'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|curvare}}, from {{der|en|la|curvatura}}. See also {{m|en|curve}}. Displaced native {{ncog|ang|ġebīeġednes}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/curvature",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "curvaceous",
    "surface": "curvaceous",
    "ipa": {
      "uk": "/kɚˈveɪ.ʃɪs/",
      "us": "/kɚˈveɪ.ʃɪs/"
    },
    "pos": "adj",
    "rootIds": [
      "curv"
    ],
    "cefr": "C2",
    "frequencyRank": 72000,
    "difficulty": 3,
    "gloss": "（身材）曲线优美的，丰满有致的",
    "decomposition": [
      {
        "form": "curv",
        "lemma": "curvus / curvare",
        "type": "root",
        "lang": "latin",
        "coreImage": "弯曲·弧形"
      },
      {
        "form": "aceous",
        "lemma": "-āceus（具有…性质的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有明显曲线轮廓的"
      }
    ],
    "morphemeGloss": "curv-(curva「弯曲」的词干) + -aceous(-āceus 具有…性质的形容词)：具有明显弧形轮廓的 → 身材曲线优美、丰满有致的",
    "mnemonic": "时装编辑在照片旁写下“a curvaceous silhouette”：那条 curv(弯) 得很有节奏的轮廓线，正是这个词的视觉钩子",
    "examples": [
      {
        "en": "The designer's curvaceous silhouette became the signature look of the collection.",
        "zh": "设计师那套曲线优美的廓形成为该系列的标志性造型。"
      }
    ],
    "collocations": [
      "a curvaceous figure",
      "curvaceous silhouette",
      "curvaceous actress"
    ],
    "synonyms": [
      "shapely",
      "voluptuous",
      "full-figured"
    ],
    "antonyms": [
      "straight",
      "angular",
      "slender"
    ],
    "cognates": [
      "curve",
      "curvature",
      "curvy",
      "recurve"
    ],
    "irregularities": [
      "词源引文：curvaceous < curve + -aceous(alternative form curv(e))，cache 原文注明 Originally American English、1930s——curv- 的“曲线”义由 curve 直接带入。",
      "语域与语义边界：curvaceous 主要形容人或服装轮廓的曲线美感，带有一定的赞美或描写性；不能用来形容道路的弯，也不能当作 curvature 的同义词。",
      "形近辨析：curvaceous 与 curvy 都含“曲线”，但 curvaceous 更正式、常用于时尚与文学描写，curvy 更口语；与 curvilinear（直线构成的曲线）不同，后者是几何或工程术语。",
      "词频注记：frequencyRank 72000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curvaceous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{suf|en|curve|aceous|alt1=curv(e)}}. Originally American English. {{etydate|1930s}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/curvaceous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "curvy",
    "surface": "curvy",
    "ipa": {
      "uk": "/ˈkɜː.vi/",
      "us": "/ˈkɚ.vi/"
    },
    "pos": "adj",
    "rootIds": [
      "curv"
    ],
    "cefr": "B2",
    "frequencyRank": 17000,
    "difficulty": 2,
    "gloss": "弯弯曲曲的；曲线优美的（口语）",
    "decomposition": [
      {
        "form": "curv",
        "lemma": "curvus / curvare",
        "type": "root",
        "lang": "latin",
        "coreImage": "弯曲·弧形"
      },
      {
        "form": "y",
        "lemma": "-y（构成形容词的后缀）",
        "type": "suffix",
        "lang": "old-english",
        "coreImage": "带有弯曲特征的"
      }
    ],
    "morphemeGloss": "curv-(curve「曲线」的词干) + -y(-y 形容词尾)：带有弯曲特征的 → 弯弯曲曲的；口语中形容身材、线条曲线优美的",
    "mnemonic": "山路上连续三个发夹弯，朋友在副驾喊“this road is so curvy”——curve 后面直接加 y，就是最口语的“弯弯曲曲”",
    "examples": [
      {
        "en": "The hiking trail is narrow and curvy, so drivers must use their horns at blind bends.",
        "zh": "这条徒步路线又窄又弯，司机在视线受阻的弯道必须鸣笛。"
      }
    ],
    "collocations": [
      "a curvy road",
      "curvy coastline",
      "a curvy figure"
    ],
    "synonyms": [
      "winding",
      "twisting",
      "bendy",
      "shapely"
    ],
    "antonyms": [
      "straight",
      "level"
    ],
    "cognates": [
      "curve",
      "curvature",
      "curvaceous",
      "recurve"
    ],
    "irregularities": [
      "root-teaching-required：curvy 是 curvus / curvare「弯曲·弧形」根 B2 形容词入口，台账 origin=claude-fallback——curve + -y 把“弯弯曲曲的、曲线优美的”还原成“带有曲线特征的”，学生由此抓住 curv- = 弯曲，再进 curvature(曲率) / curvaceous(曲线优美的) / recurve(反弯) 就有共同抓手；FALLBACK_ROOTS 已登记理由（curvilinear 仅 audio 废弃，curvy 为全池唯一可用补词，读音+词源审计 PASS）。",
      "语域：informal 口语——curvy 在日常口语与新闻描写中常见，正式科技或数学文本应优先用 curved、curvilinear 或 curvature；本词虽可形容身材，也可形容道路、海岸线。",
      "词源引文：curvy < curve + -y（adjectival）——cache 原文是 af（analogy-forming）链，curve 的 curv- 主干与冻结 originForm 对齐。",
      "词频注记：frequencyRank 17000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curvy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|curve|-y<id:adjectival>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/curvy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "recurve",
    "surface": "recurve",
    "ipa": {
      "uk": "/ɹɪˈkɜː(ɹ)v/",
      "us": "/ɹɪˈkɜː(ɹ)v/"
    },
    "pos": "v",
    "rootIds": [
      "curv"
    ],
    "cefr": "C2",
    "frequencyRank": 130000,
    "difficulty": 3,
    "gloss": "向后弯曲；使反弯",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（向后、返回的前缀）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后、再次"
      },
      {
        "form": "curv",
        "lemma": "curvus / curvare",
        "type": "root",
        "lang": "latin",
        "coreImage": "弯曲·弧形"
      },
      {
        "form": "",
        "lemma": "-āre（拉丁第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做出弯曲的动作"
      }
    ],
    "morphemeGloss": "re-(向后、回返) + curv-(curvāre「to bend」的词干) + -are(动词尾)：把某物向后弯回 → 使反弯；植物、箭或线条向后弯折",
    "mnemonic": "反曲弓的弓梢先向后弯，再向前弹出；re(向后) + curv(弯) 就是 recurve，箭飞出去前先把弓“弯回去”",
    "examples": [
      {
        "en": "The wind caused the outer petals to recurve toward the stem.",
        "zh": "风使外层花瓣向后弯，朝向花茎。"
      }
    ],
    "collocations": [
      "recurve a bow",
      "recurve toward the stem",
      "a recurved beak"
    ],
    "synonyms": [
      "bend back",
      "turn backward",
      "arch backward"
    ],
    "antonyms": [
      "straighten",
      "curve inward"
    ],
    "cognates": [
      "curve",
      "curvature",
      "curvaceous",
      "curvy"
    ],
    "irregularities": [
      "词源引文：recurve < Latin recurvō「to bend back」，cache 原文是 derivation 链——re- 的“向后”与 curvāre「to bend」直接对齐。",
      "术语边界：recurve 作动词强调“向后、反向弯曲”，常见于植物学、制弓、解剖或几何描写；与 curve 相比多了 re- 的方向信息，不能只译“弯曲”。",
      "形近辨析：recurve 与 recurved（形容词，向后弯的）同源，前者是动词，后者是描述弓、喙、花瓣形状的形容词；recurve 不是 recur（重现）的拼写错误。",
      "词频注记：frequencyRank 130000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'recurve'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|la:recurvō|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/recurve",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "fraction",
    "surface": "fraction",
    "ipa": {
      "uk": "/ˈfɹæk.ʃən/",
      "us": "/ˈfɹæk.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "frag"
    ],
    "cefr": "B1",
    "frequencyRank": 2200,
    "difficulty": 1,
    "gloss": "分数；一小部分",
    "decomposition": [
      {
        "form": "fract",
        "lemma": "frango / frāctus",
        "type": "root",
        "lang": "latin",
        "coreImage": "断裂·碎片",
        "stemVariant": "perfect"
      },
      {
        "form": "ion",
        "lemma": "-iō（动作、结果或抽象事物的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被折出的部分或动作"
      }
    ],
    "morphemeGloss": "fract-(frāctus「broken」< frangere「to break」的完成分词词干) + -ion(-iō 名词尾)：被折断后分出来的一份 → 数学上的分数；整体被折出的一小部分 → 小部分、微量",
    "mnemonic": "烘焙课上，师傅把面团折成八份，只给你 fract(折下) 的那一小块：把“断开的一份”写成数学符号，就是 fraction",
    "examples": [
      {
        "en": "She saved only a fraction of the dough because the recipe made far more than her family could eat.",
        "zh": "她只留下了一小块面团，因为食谱做的量远超一家人能吃完的。"
      }
    ],
    "collocations": [
      "a fraction of",
      "common fraction",
      "simple fraction"
    ],
    "synonyms": [
      "portion",
      "part",
      "proportion",
      "share"
    ],
    "antonyms": [
      "whole",
      "entirety"
    ],
    "cognates": [
      "fragile",
      "fragment",
      "fracture",
      "infringe"
    ],
    "irregularities": [
      "root-teaching-required：fraction 是 frango / frāctus「断裂·碎片」根 B1 名词入口，台账 origin=claude-fallback——fract-(frāctus「broken」的完成分词词干) + -ion(-iō 名词尾) 把“分数、小部分”还原成“被折断后分出来的一份”，学生由此抓住 fract- = 断，再进 fragile(易断的) / fragment(断片) / fracture(裂口) / infringe(触破) 就有共同抓手；FALLBACK_ROOTS 已登记理由（fractiō 折断→分数，读音+词源审计 PASS）。",
      "词源引文：fraction < Medieval Latin fractio「a fragment, portion」，更早 Latin fractio「a breaking」< fractus, past participle of frangere「to break」——cache 原文直接给出“断开→分成一份”的链条。",
      "术语边界：fraction 在数学中是分数，在日常语境是“一小部分”；与 proportion（比例）不同，fraction 更强调从整体中折出的一份，a fraction of 常表示“极小一部分”。",
      "词频注记：frequencyRank 2200 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fraction'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=part|:inh|enm:fraccioun<id:fracture>|tree=1}}\n{{root|en|ine-pro|*bʰreg-}}\nFrom {{inh|en|enm|fraccioun||a breaking}}, from {{der|en|xno|-}}, {{der|en|fro|fraccion}}, from {{der|en|la-med|fractio||a fragment, portion}}, from earlier {{der|en|la|fractio||a breaking, a breaking into pieces}}, from {{m|la|fractus}}, past participle of {{m|la|frangere||to break}} (whence English {{m|en|frangible}}), from {{der|en|ine-pro|*bʰreg-}} (English {{m|en|break}}). {{dbt|en|frazione}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/fraction",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "fragile",
    "surface": "fragile",
    "ipa": {
      "uk": "/ˈfɹæd͡ʒaɪl/",
      "us": "/ˈfɹæd͡ʒəl/"
    },
    "pos": "adj",
    "rootIds": [
      "frag"
    ],
    "cefr": "B1",
    "frequencyRank": 2500,
    "difficulty": 1,
    "gloss": "易碎的；脆弱的",
    "decomposition": [
      {
        "form": "frag",
        "lemma": "frango / frāctus",
        "type": "root",
        "lang": "latin",
        "coreImage": "断裂·碎片"
      },
      {
        "form": "ile",
        "lemma": "-ilis（容易…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "容易断的"
      }
    ],
    "morphemeGloss": "frag-(frangere「to break」的词干) + -ile(-ilis 容易…的形容词)：容易被折断的 → 易碎的；结构、关系或状态不牢固的 → 脆弱的",
    "mnemonic": "搬家公司在玻璃箱上贴红色标签：“FRAGILE”——提醒搬运者这东西 frag(易断)，一摔就成 fragment(碎片)",
    "examples": [
      {
        "en": "The courier wrapped the fragile vase twice before placing it in the crate.",
        "zh": "快递员把易碎的花瓶包了两层，才放进板条箱。"
      }
    ],
    "collocations": [
      "fragile glass",
      "fragile ecosystem",
      "in a fragile state"
    ],
    "synonyms": [
      "breakable",
      "delicate",
      "brittle",
      "vulnerable"
    ],
    "antonyms": [
      "sturdy",
      "robust",
      "durable"
    ],
    "cognates": [
      "fraction",
      "fragment",
      "fracture",
      "infringe"
    ],
    "irregularities": [
      "root-teaching-required：fragile 是 frango / frāctus「断裂·碎片」根 B1 形容词入口——frag-(frangere「to break」的词干) + -ile(-ilis 容易…的) 把“易碎的、脆弱的”还原成“容易被折断的”，学生由此抓住 frag- = 断，再进 fraction(折出的一份) / fragment(断片) / fracture(裂口) / infringe(触破) 就有共同抓手。",
      "词源引文：fragile < French fragile < Latin fragilis，formed on frag-, the root of frangere「to break」——cache 原文明确点出 frag- 这一词根，故本词是本根最直观的形容词锚点。",
      "术语边界：fragile 可指实物易碎，也可指关系、健康、局势、生态系统脆弱；与 frail（身体虚弱、年老体弱）相比，fragile 更强调“容易被破坏”，不必然指人老弱。",
      "词频注记：frequencyRank 2500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fragile'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*bʰreg-}}\n{{ety|en|:bor|frm:fragile|tree=1}}\n{{bor+|en|frm|fragile}}, from {{der|en|la|fragilis}}, formed on ''frag-'', the root of {{m|la|frangere||to break}}. Cognate with {{m|en|fraction}}, {{m|en|fracture}} and {{doublet|en|nocap=1|frail}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/fragile",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "fragment",
    "surface": "fragment",
    "ipa": {
      "uk": "/ˈfɹæɡmənt/",
      "us": "/fɹæɡˈmɛnt/"
    },
    "pos": "n",
    "rootIds": [
      "frag"
    ],
    "cefr": "B2",
    "frequencyRank": 3900,
    "difficulty": 2,
    "gloss": "碎片，断片；片段",
    "decomposition": [
      {
        "form": "frag",
        "lemma": "frango / frāctus",
        "type": "root",
        "lang": "latin",
        "coreImage": "断裂·碎片"
      },
      {
        "form": "ment",
        "lemma": "-mentum（动作结果或产物的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "断裂留下的东西"
      }
    ],
    "morphemeGloss": "frag-(frangō「to break」的词干) + -ment(-mentum 动作结果或产物名词)：被折断后留下的东西 → 碎片、断片；不完整的文字、声音或影像 → 片段",
    "mnemonic": "博物馆展柜里躺着一块陶片，标签写着“fragment of a Roman bowl”——它是 frag(断) 下来的产物，-ment 就是“断出来的东西”",
    "examples": [
      {
        "en": "After the glass bowl fell, she swept every fragment into a paper bag.",
        "zh": "玻璃碗摔碎后，她把每一片碎片都扫进了纸袋。"
      }
    ],
    "collocations": [
      "a fragment of glass",
      "a fragment of evidence",
      "read the fragments"
    ],
    "synonyms": [
      "piece",
      "shard",
      "scrap",
      "bit"
    ],
    "antonyms": [
      "whole",
      "complete object"
    ],
    "cognates": [
      "fraction",
      "fragile",
      "fracture",
      "infringe"
    ],
    "irregularities": [
      "root-teaching-required：fragment 是 frango / frāctus「断裂·碎片」根 B2 名词入口——frag-(frangō「to break」的词干) + -ment(-mentum 动作结果名词) 把“碎片、片段”还原成“断裂留下的东西”，学生由此抓住 frag- = 断，再进 fraction(折出的一份) / fragile(易断的) / fracture(裂口) / infringe(触破) 就有共同抓手。",
      "词源引文：fragment < Late Latin fragmentum「a fragment, remnant」，来自 suffixation of Latin frangō「to break」 + mentum——cache 原文把“断的动作”与“产物名词”写得很清楚。",
      "术语边界：fragment 既可指实物碎片，也可指文本、记忆、声音的不完整片段；与 fraction 的“一份”不同，fragment 更强调从整体断裂出来的残片。",
      "词频注记：frequencyRank 3900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fragment'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*bʰreg-}}\n{{ety|en|:inh|enm:fragment}}\nFrom Late {{inh|en|enm|fragment}}, from {{der|en|la|fragmentum|t=a fragment, remnant}}, from {{suf|la|frangō|t1=to break|mentum|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/fragment",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "fracture",
    "surface": "fracture",
    "ipa": {
      "uk": "/ˈfɹæk.t͡ʃʰəː/",
      "us": "/ˈfɹæk.t͡ʃɚ/"
    },
    "pos": "n",
    "rootIds": [
      "frag"
    ],
    "cefr": "B2",
    "frequencyRank": 4200,
    "difficulty": 2,
    "gloss": "骨折；断裂，裂缝",
    "decomposition": [
      {
        "form": "fract",
        "lemma": "frango / frāctus",
        "type": "root",
        "lang": "latin",
        "coreImage": "断裂·碎片",
        "stemVariant": "perfect"
      },
      {
        "form": "ure",
        "lemma": "-ūra（动作结果或状态的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "断裂形成的裂口"
      }
    ],
    "morphemeGloss": "fract-(frāctus「broken」< frangere「to break」的完成分词词干) + -ure(-ūra 动作结果或状态名词)：断裂形成的结果 → 骨折；物体上的裂缝或断裂面",
    "mnemonic": "急诊室里，护士把 X 光片举到灯下：那条细白线就是一根 fract(断) 开的骨头，医学名词叫 fracture",
    "examples": [
      {
        "en": "The X-ray showed a hairline fracture in the runner's ankle.",
        "zh": "X 光片显示这名跑步者的脚踝有一条发丝般的裂缝。"
      }
    ],
    "collocations": [
      "a skull fracture",
      "stress fracture",
      "fracture of the wrist"
    ],
    "synonyms": [
      "break",
      "crack",
      "rupture",
      "fissure"
    ],
    "antonyms": [
      "intact structure",
      "continuity"
    ],
    "cognates": [
      "fraction",
      "fragile",
      "fragment",
      "infringe"
    ],
    "irregularities": [
      "root-teaching-required：fracture 是 frango / frāctus「断裂·碎片」根 B2 名词入口，台账 origin=claude-fallback——fract-(frāctus「broken」的完成分词词干) + -ure(-ūra 动作结果名词) 把“骨折、裂缝”还原成“断裂形成的结果”，学生由此抓住 fract- = 断，再进 fraction / fragile / fragment / infringe 就有共同抓手；FALLBACK_ROOTS 已登记理由（fractūra 折裂→骨折·断裂，读音+词源审计 PASS）。",
      "词源引文：fracture < Late Latin frāctūra「a breach, fracture, cleft」< frango/frangere「to break」，past participle frāctus——cache 原文直接给出“断开的结果”。",
      "术语边界：fracture 作名词在医学中常指骨折，也可指岩石、材料的断裂或裂缝；与 break 相比更正式、技术化，不能用来表示“打破计划”这类抽象破坏。",
      "词频注记：frequencyRank 4200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fracture'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:fracture<ety:bor<fro:fracture<ety:der<la:frāctūra>>>>|tree=1}}\nFrom {{inh|en|enm|fracture}}, from {{der|en|fro|fracture}}, from {{der|en|la|frāctūra||a breach, fracture, cleft}}, from {{m|la|frango|frangere|to break}}, past participle {{m|la|frāctus}}, ultimately from {{der|en|ine-pro|*bʰreg-}}, whence also English {{m|en|break}}. See {{m|en|fraction}}. {{doublet|en|fraktur}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/fracture",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "infringe",
    "surface": "infringe",
    "ipa": {
      "uk": "/ɪnˈfɹɪnd͡ʒ/",
      "us": "/ɪnˈfɹɪnd͡ʒ/"
    },
    "pos": "v",
    "rootIds": [
      "frag"
    ],
    "cefr": "B2",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "违反（法律、协议等）；侵犯（权利）",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-（进入、触及的前缀）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "触及、进入"
      },
      {
        "form": "fring",
        "lemma": "frango / frāctus",
        "type": "root",
        "lang": "latin",
        "coreImage": "断裂·碎片"
      },
      {
        "form": "",
        "lemma": "-ere（拉丁第三变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做出触破的动作"
      }
    ],
    "morphemeGloss": "in-(触及、进入) + fring-(拉丁 īnfringere「to break」的词干，frangere 的鼻音化变体) + -ere(动词尾)：触到并折破 → 原义“折断、损伤”；法律语境中折破边界 → 违反、侵犯",
    "mnemonic": "版权页像一条警戒线：广告公司一脚踏进去，in(触及) + fring(折破) 了规则边界，就被罚 infringe",
    "examples": [
      {
        "en": "The company was fined when its advertisement began to infringe the artist's copyright.",
        "zh": "该公司的广告开始侵犯艺术家的版权后，被处以罚款。"
      }
    ],
    "collocations": [
      "infringe a patent",
      "infringe someone's rights",
      "infringe copyright"
    ],
    "synonyms": [
      "violate",
      "breach",
      "encroach",
      "transgress"
    ],
    "antonyms": [
      "comply with",
      "respect",
      "uphold"
    ],
    "cognates": [
      "fraction",
      "fragile",
      "fragment",
      "fracture"
    ],
    "irregularities": [
      "root-teaching-required：infringe 是 frango / frāctus「断裂·碎片」根 B2 动词入口，台账 origin=claude-fallback——in-(触及) + fring-(frangere 的词干变体) + -ere(动词尾) 把“违反、侵犯”还原成“触破规则边界”，学生由此抓住 frag-/fract-/fring- 的“断”家族，再进 fraction / fragile / fragment / fracture 就有共同抓手；FALLBACK_ROOTS 已登记理由（in+frangere 触破→违反·侵犯，读音+词源审计 PASS）。",
      "词源引文：infringe < Latin īnfringō, īnfringere「to break off, break, bruise, weaken, destroy」，in + frangere「to break」——cache 原文给出“触破、折断”的本义。",
      "术语边界：infringe 常与 law、rights、patent、copyright、privacy 搭配，表示“触破受保护的边界”；与 offend（冒犯）不同，它强调对规则或权利的实际侵犯。",
      "词频注记：frequencyRank 11000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'infringe'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*bʰreg-}}\nBorrowed from {{bor|en|la|īnfringō|īnfringō, īnfringere|t=to break off, break, bruise, weaken, destroy}}, from {{m|la|in||in}} + {{m|la|frangere||to break}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/infringe",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "misanthrope",
    "surface": "misanthrope",
    "ipa": {
      "uk": "/ˈmɪs.ənˌθɹəʊp/",
      "us": "/ˈmɪs.ənˌθɹoʊp/"
    },
    "pos": "n",
    "rootIds": [
      "mis"
    ],
    "cefr": "C1",
    "frequencyRank": 26000,
    "difficulty": 3,
    "gloss": "厌世者，厌恶人类的人",
    "decomposition": [
      {
        "form": "mis",
        "lemma": "μισέω / μῖσος",
        "type": "root",
        "lang": "greek",
        "coreImage": "憎恨·嫌恶"
      },
      {
        "form": "anthrope",
        "lemma": "-ἄνθρωπος（人的组合尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被憎恨或嫌恶的人类"
      }
    ],
    "morphemeGloss": "mis-(μισέω「I hate」、μῖσος「hatred」的词干) + -anthrope(-ἄνθρωπος 人)：憎恨或嫌恶人类的人 → 厌世者，厌恶人类的人",
    "mnemonic": "小说里的隐士把全村的信都退回，只在夜里给流浪猫喂食：mis(恨) + anthropos(人) 拼出的 misanthrope，就是那个把“人”从生活里删掉的人",
    "examples": [
      {
        "en": "The park ranger called him a cheerful misanthrope because he preferred repairing the trails alone to attending the town meeting.",
        "zh": "护林员戏称他是个快乐的厌世者，因为他宁愿独自修步道，也不愿参加镇民大会。"
      }
    ],
    "collocations": [
      "a famous misanthrope",
      "the misanthrope next door",
      "act like a misanthrope"
    ],
    "synonyms": [
      "recluse",
      "hermit",
      "cynic",
      "misanthropist"
    ],
    "antonyms": [
      "philanthropist",
      "sociable person",
      "humanist"
    ],
    "cognates": [
      "misanthropy",
      "misogyny",
      "misoneism",
      "misophonia"
    ],
    "irregularities": [
      "词源引文：misanthrope < Greek μισέω「I hate」 + ἄνθρωπος「man; human」——cache 原文直接给出“恨 + 人”的组合，故本词是 μισέω 根最直观的名词锚点。",
      "术语边界：misanthrope 指对整个人类抱有嫌恶或不信任态度的人，不等于孤僻的 introvert；它可以带文学或讽刺色彩，未必真的实施伤害行为。",
      "形近辨析：misanthrope（人）与 misanthropy（态度、厌世情绪）词性不同；与 philanthropist（博爱者）构成 phil-/mis- 的“爱/恨”对照，但本组只列本根其余 4 词为 cognates。",
      "词频注记：frequencyRank 26000 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misanthrope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|grc|-}} from {{m|grc|μισέω||I hate}} and {{m|grc|ἄνθρωπος||man; human}}; compare {{m|en|miser}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/misanthrope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "misanthropy",
    "surface": "misanthropy",
    "ipa": {
      "uk": "/mɪˈsæn.θɹə.pi/",
      "us": "/mɪˈsæn.θɹə.pi/"
    },
    "pos": "n",
    "rootIds": [
      "mis"
    ],
    "cefr": "C1",
    "frequencyRank": 64000,
    "difficulty": 3,
    "gloss": "厌世；对人类的厌恶",
    "decomposition": [
      {
        "form": "mis",
        "lemma": "μισέω / μῖσος",
        "type": "root",
        "lang": "greek",
        "coreImage": "憎恨·嫌恶"
      },
      {
        "form": "anthropy",
        "lemma": "-ἀνθρωπία（关于人的抽象名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "对人类的嫌恶态度"
      }
    ],
    "morphemeGloss": "mis-(μῖσος「hatred」的词干) + -anthropy(-ἀνθρωπία，关于人的抽象名词)：对人类的憎恨或嫌恶 → 厌世，厌恶人类的态度",
    "mnemonic": "看完一连串背叛新闻后，朋友说“that novel is pure misanthropy”——不是骂某个人，而是整部作品都在 mis(恨) 人",
    "examples": [
      {
        "en": "The novel presents misanthropy as a self-defeating response to the hero's fear of being hurt.",
        "zh": "这部小说把厌世表现为主人公害怕受伤后一种自我挫败的反应。"
      }
    ],
    "collocations": [
      "a philosophy of misanthropy",
      "general misanthropy",
      "veer into misanthropy"
    ],
    "synonyms": [
      "hatred of humanity",
      "cynicism",
      "misanthropical attitude"
    ],
    "antonyms": [
      "philanthropy",
      "humanism",
      "goodwill"
    ],
    "cognates": [
      "misanthrope",
      "misogyny",
      "misoneism",
      "misophonia"
    ],
    "irregularities": [
      "词源引文：misanthropy < Greek μισανθρωπία < μισάνθρωπος，由 μῖσος「hatred」 + ἄνθρωπος「human」构成；cache 原文注明英语可分析为 miso- + -anthropy。",
      "术语边界：misanthropy 是抽象名词，指对人类整体的嫌恶态度或哲学倾向；与个人的 angry、hostile 不同，它针对的是“人性、人类社会”这一更宽的对象。",
      "形近辨析：misanthropy 与 misanthrope 共享 mis- + anthrop-，前者是态度，后者是人；不要把 -thropy 误读成“营养”（-tropy 在 biology 中另有来源），本词的 -anthropy 来自 anthropos。",
      "词频注记：frequencyRank 64000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misanthropy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|μισανθρωπία}}, from {{m|grc|μισάνθρωπος}}, from {{m|grc|μῖσος|t=hatred}} + {{m|grc|ἄνθρωπος|t=human}}. The word is analysable as {{affix|en|miso-|-anthropy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/misanthropy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "misogyny",
    "surface": "misogyny",
    "ipa": {
      "uk": "/mɪˈsɒd͡ʒ.ɪ.ni/",
      "us": "/mɪˈsɑd͡ʒ.ɪ.ni/"
    },
    "pos": "n",
    "rootIds": [
      "mis"
    ],
    "cefr": "C1",
    "frequencyRank": 17000,
    "difficulty": 2,
    "gloss": "厌女；对女性的仇恨或偏见",
    "decomposition": [
      {
        "form": "mis",
        "lemma": "μισέω / μῖσος",
        "type": "root",
        "lang": "greek",
        "coreImage": "憎恨·嫌恶"
      },
      {
        "form": "gyny",
        "lemma": "-γυνή / -γυνία（女性、关于女性的组合尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被憎恨或贬低的女性"
      }
    ],
    "morphemeGloss": "mis-(μισέω「I hate」的词干) + -gyny(-γυνή 女性、-γυνία 抽象名词)：对女性的憎恨、贬低或系统性偏见 → 厌女，厌女症",
    "mnemonic": "新闻标题把歧视女性的言论归为 misogyny：mis(恨) + gynē(女人)，一词就把“针对女性的敌意”钉在词根上",
    "examples": [
      {
        "en": "The inquiry found that the coach's comments about female players reflected a pattern of misogyny.",
        "zh": "调查发现，这名教练对女运动员的评论反映出一种厌女模式。"
      }
    ],
    "collocations": [
      "structural misogyny",
      "casual misogyny",
      "an accusation of misogyny"
    ],
    "synonyms": [
      "sexism",
      "anti-female prejudice",
      "misogynistic attitude"
    ],
    "antonyms": [
      "respect for women",
      "feminism",
      "gender equality"
    ],
    "cognates": [
      "misanthrope",
      "misanthropy",
      "misoneism",
      "misophonia"
    ],
    "irregularities": [
      "词源引文：misogyny < Greek μισογυνία / μισογύνης，由 μισέω「I hate」 + γυνή「woman」构成，cache 原文另注英语可分析为 miso- + -gyny。",
      "术语边界：misogyny 指对女性的仇恨、贬低或系统性偏见，可指向个人态度，也可指向制度与文化；与一般 sexism 相比，语气更强调“憎恨或敌意”，不能泛指所有性别不平等。",
      "形近辨析：misogyny（厌女）与 androgyne（雌雄同体）共享 gyn- 但前缀不同；本组 mis- 是希腊 μισέω，不是英语 mis-「错误」，故 misogyny 不是“把女性弄错”。",
      "词频注记：frequencyRank 17000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misogyny'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|grc:μισογυνία|:af|miso-|-gyny|tree=1}}\nFrom {{der|en|grc|μισογυνία}} and {{m|grc|μισογύνης||woman hater}}, from {{m|grc|μισέω||I hate}} + {{m|grc|γυνή||woman}}. {{surf|en|miso-|-gyny}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/misogyny",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "misoneism",
    "surface": "misoneism",
    "ipa": {
      "uk": "/ˌmɪsəˈniː.ɪzəm/",
      "us": "/ˌmaɪsəˈniː.ɪzəm/"
    },
    "pos": "n",
    "rootIds": [
      "mis"
    ],
    "cefr": "C2",
    "frequencyRank": 200000,
    "difficulty": 3,
    "gloss": "厌新症，守旧倾向；对新事物的憎恶",
    "decomposition": [
      {
        "form": "mis",
        "lemma": "μισέω / μῖσος",
        "type": "root",
        "lang": "greek",
        "coreImage": "憎恨·嫌恶"
      },
      {
        "form": "oneism",
        "lemma": "-νεο- + -ισμός（新事物 + 主义的组合尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "对新事物的嫌恶倾向"
      }
    ],
    "morphemeGloss": "mis-(μισέω「to hate」的词干) + -oneism(英语组合中的 neo「新」 + -ism 主义)：憎恨或嫌恶新事物 → 厌新症，对变革的守旧、拒新倾向",
    "mnemonic": "办公室要把纸笔流程换成平板，老员工把通知揉成一团：mis(恨) 新的 neo，整套心态就是 misoneism",
    "examples": [
      {
        "en": "The committee's misoneism explained why it rejected every proposal to replace the old filing system.",
        "zh": "委员会的厌新心态解释了它为何否决每一份替换旧档案系统的提案。"
      }
    ],
    "collocations": [
      "political misoneism",
      "a culture of misoneism",
      "suffer from misoneism"
    ],
    "synonyms": [
      "resistance to change",
      "conservatism",
      "neophobia"
    ],
    "antonyms": [
      "openness to novelty",
      "neophilia",
      "progressivism"
    ],
    "cognates": [
      "misanthrope",
      "misanthropy",
      "misogyny",
      "misophonia"
    ],
    "irregularities": [
      "词源引文：misoneism < Italian misoneismo，cache 原文注明英语 equivalent to miso- + neo- + -ism——neo“新”与 -ism“主义”共同限定 mis- 的嫌恶对象。",
      "术语边界：misoneism 是对新事物、变革的憎恶或守旧倾向，属于心理学、社会学或政治评论中的正式词；与普通 cautious（谨慎）不同，它强调情绪性的拒新。",
      "形近辨析：misoneism 与 misoneist（厌新者）同源，前者是倾向或病症名词，后者是人；不要与 misogyny 混淆，二者只是共享 mis-，对象分别是“新”与“女性”。",
      "词频注记：frequencyRank 200000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misoneism'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|it:misoneismo|tree=1}}\nFrom {{bor|en|it|misoneismo}} (after {{w|Cesare Lombroso}}). Equivalent to {{af|en|miso-|neo-|-ism}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/misoneism",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "misophonia",
    "surface": "misophonia",
    "ipa": {
      "uk": "/ˌmɪ.səˈfəʊ.ni.ə/",
      "us": "/ˌmɪ.səˈfəʊ.ni.ə/"
    },
    "pos": "n",
    "rootIds": [
      "mis"
    ],
    "cefr": "C2",
    "frequencyRank": 180000,
    "difficulty": 3,
    "gloss": "恐音症；对特定声音的强烈厌恶",
    "decomposition": [
      {
        "form": "mis",
        "lemma": "μισέω / μῖσος",
        "type": "root",
        "lang": "greek",
        "coreImage": "憎恨·嫌恶"
      },
      {
        "form": "phonia",
        "lemma": "-φωνία（声音、听觉的组合尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "引发嫌恶的声音"
      }
    ],
    "morphemeGloss": "mis-(μισέω「to hate」的词干) + -phonia(-φωνία 声音、听觉)：对某些声音产生强烈嫌恶 → 恐音症，特定声音诱发的厌恶反应",
    "mnemonic": "同桌每咬一口薯片，你都想逃出教室：mis(恨) + phonē(声音) 把“怕某种声音”命名成 misophonia",
    "examples": [
      {
        "en": "The student could not study in the library because another reader's constant clicking triggered her misophonia.",
        "zh": "这名学生无法在图书馆学习，因为另一名读者不停地发出咔哒声，触发了她的恐音症。"
      }
    ],
    "collocations": [
      "suffer from misophonia",
      "trigger misophonia",
      "a misophonia trigger"
    ],
    "synonyms": [
      "sound sensitivity",
      "selective sound intolerance"
    ],
    "antonyms": [
      "comfort with everyday sounds",
      "auditory ease"
    ],
    "cognates": [
      "misanthrope",
      "misanthropy",
      "misogyny",
      "misoneism"
    ],
    "irregularities": [
      "词源引文：misophonia < miso- + -phonia，cache 原文明写 t1=hatred；phonē「声音」与 mis-「憎恨」共同构成“对声音的嫌恶”。",
      "术语边界：misophonia 指对特定重复声音产生强烈厌恶或情绪反应，常与 chewing、typing、breathing 等触发音相关；与一般 dislike noisy places 不同，它描述的是较强烈的、特定诱发的反应。",
      "形近辨析：misophonia 与 misoneism 都含 mis-，但对象不同：前者是声音，后者是新事物；与 phonophobia（恐声症、怕声音本身）也不同，misophonia 的核心是“嫌恶”而非单纯害怕。",
      "词频注记：frequencyRank 180000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misophonia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{af|en|miso-|-phonia|t1=hatred}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/misophonia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-sclerosis",
    "type": "meaning-mcq",
    "wordIds": [
      "sclerosis"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sclerosis",
    "options": [
      "动脉粥样硬化",
      "巩膜（眼球外层的白色部分）",
      "（组织或器官的）硬化；硬化症",
      "厚壁组织（植物中起支撑作用的硬化组织）"
    ],
    "optionWordIds": [
      "atherosclerosis",
      "sclera",
      "sclerosis",
      "sclerenchyma"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-sclerosis",
    "type": "spell",
    "wordIds": [
      "sclerosis"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（组织或器官的）硬化；硬化症",
    "rootHint": "scler = 硬化·僵硬",
    "accepted": [
      "sclerosis"
    ]
  },
  {
    "id": "cloze-scler-sclerosis",
    "type": "cloze",
    "wordIds": [
      "sclerosis"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The biopsy showed that the valve tissue had undergone ______, making it too stiff to open fully.",
    "requiredPos": "n",
    "correctWordId": "sclerosis",
    "options": [
      "intrude",
      "sclerosis",
      "apterous",
      "sclerotic"
    ]
  },
  {
    "id": "mcq-sclerotic",
    "type": "meaning-mcq",
    "wordIds": [
      "sclerotic"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sclerotic",
    "options": [
      "硬化的；患硬化症的",
      "厚壁组织（植物中起支撑作用的硬化组织）",
      "动脉粥样硬化",
      "（组织或器官的）硬化；硬化症"
    ],
    "optionWordIds": [
      "sclerotic",
      "sclerenchyma",
      "atherosclerosis",
      "sclerosis"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-sclerotic",
    "type": "spell",
    "wordIds": [
      "sclerotic"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "硬化的；患硬化症的",
    "rootHint": "scler = 硬化·僵硬",
    "accepted": [
      "sclerotic"
    ]
  },
  {
    "id": "cloze-scler-sclerotic",
    "type": "cloze",
    "wordIds": [
      "sclerotic"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The pathologist described the arteries as ______ and noted that their walls had lost their elasticity.",
    "requiredPos": "adj",
    "correctWordId": "sclerotic",
    "options": [
      "sclerenchyma",
      "sclera",
      "sclerotic",
      "atherosclerosis"
    ]
  },
  {
    "id": "mcq-sclera",
    "type": "meaning-mcq",
    "wordIds": [
      "sclera"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sclera",
    "options": [
      "（组织或器官的）硬化；硬化症",
      "巩膜（眼球外层的白色部分）",
      "动脉粥样硬化",
      "硬化的；患硬化症的"
    ],
    "optionWordIds": [
      "sclerosis",
      "sclera",
      "atherosclerosis",
      "sclerotic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-sclera",
    "type": "spell",
    "wordIds": [
      "sclera"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "巩膜（眼球外层的白色部分）",
    "rootHint": "scler = 硬化·僵硬",
    "accepted": [
      "sclera"
    ]
  },
  {
    "id": "cloze-scler-sclera",
    "type": "cloze",
    "wordIds": [
      "sclera"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before surgery, the anaesthetist examined the white of the eye, known as the ______, for unusual discoloration.",
    "requiredPos": "n",
    "correctWordId": "sclera",
    "options": [
      "hieroglyphic",
      "sclera",
      "minuscule",
      "sclerotic"
    ]
  },
  {
    "id": "mcq-atherosclerosis",
    "type": "meaning-mcq",
    "wordIds": [
      "atherosclerosis"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "atherosclerosis",
    "options": [
      "厚壁组织（植物中起支撑作用的硬化组织）",
      "动脉粥样硬化",
      "（组织或器官的）硬化；硬化症",
      "巩膜（眼球外层的白色部分）"
    ],
    "optionWordIds": [
      "sclerenchyma",
      "atherosclerosis",
      "sclerosis",
      "sclera"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-atherosclerosis",
    "type": "spell",
    "wordIds": [
      "atherosclerosis"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "动脉粥样硬化",
    "rootHint": "scler = 硬化·僵硬",
    "accepted": [
      "atherosclerosis"
    ]
  },
  {
    "id": "cloze-scler-atherosclerosis",
    "type": "cloze",
    "wordIds": [
      "atherosclerosis"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Because his cholesterol had remained high for years, the cardiologist warned him about ______.",
    "requiredPos": "n",
    "correctWordId": "atherosclerosis",
    "options": [
      "sclerotic",
      "adjudicate",
      "rheumatic",
      "atherosclerosis"
    ]
  },
  {
    "id": "mcq-sclerenchyma",
    "type": "meaning-mcq",
    "wordIds": [
      "sclerenchyma"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sclerenchyma",
    "options": [
      "（组织或器官的）硬化；硬化症",
      "动脉粥样硬化",
      "巩膜（眼球外层的白色部分）",
      "厚壁组织（植物中起支撑作用的硬化组织）"
    ],
    "optionWordIds": [
      "sclerosis",
      "atherosclerosis",
      "sclera",
      "sclerenchyma"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-sclerenchyma",
    "type": "spell",
    "wordIds": [
      "sclerenchyma"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "厚壁组织（植物中起支撑作用的硬化组织）",
    "rootHint": "scler = 硬化·僵硬",
    "accepted": [
      "sclerenchyma"
    ]
  },
  {
    "id": "cloze-scler-sclerenchyma",
    "type": "cloze",
    "wordIds": [
      "sclerenchyma"
    ],
    "rootIds": [
      "scler"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The plant's support tissue contained thick-walled ______, which kept the hollow stem upright.",
    "requiredPos": "n",
    "correctWordId": "sclerenchyma",
    "options": [
      "sclerenchyma",
      "cyclic",
      "melanic",
      "sclerotic"
    ]
  },
  {
    "id": "mm-scler",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "scler"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'scler' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "scler",
    "options": [
      "动物·生灵",
      "重来·反复",
      "轭·配对",
      "硬化·僵硬"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-disturb",
    "type": "meaning-mcq",
    "wordIds": [
      "disturb"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "disturb",
    "options": [
      "打扰，干扰；搅乱，使紊乱",
      "动荡的，混乱的；（水流、气流）汹涌的、湍急的",
      "骚乱，动荡；（空气或液体的）湍流、紊流",
      "（液体）浑浊的，混浊的；（气氛、文字）混乱的"
    ],
    "optionWordIds": [
      "disturb",
      "turbulent",
      "turbulence",
      "turbid"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-disturb",
    "type": "spell",
    "wordIds": [
      "disturb"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "打扰，干扰；搅乱，使紊乱",
    "rootHint": "turb = 搅乱·浑浊",
    "accepted": [
      "disturb"
    ]
  },
  {
    "id": "cloze-turb-disturb",
    "type": "cloze",
    "wordIds": [
      "disturb"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The researcher placed a note on the door asking visitors not to ______ the temperature-sensitive samples.",
    "requiredPos": "v",
    "correctWordId": "disturb",
    "options": [
      "turbid",
      "disturb",
      "turbulent",
      "turbulence"
    ]
  },
  {
    "id": "mcq-turbulence",
    "type": "meaning-mcq",
    "wordIds": [
      "turbulence"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "turbulence",
    "options": [
      "骚乱，动荡；（空气或液体的）湍流、紊流",
      "扰乱，使不安；使心神不宁",
      "动荡的，混乱的；（水流、气流）汹涌的、湍急的",
      "打扰，干扰；搅乱，使紊乱"
    ],
    "optionWordIds": [
      "turbulence",
      "perturb",
      "turbulent",
      "disturb"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-turbulence",
    "type": "spell",
    "wordIds": [
      "turbulence"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "骚乱，动荡；（空气或液体的）湍流、紊流",
    "rootHint": "turb = 搅乱·浑浊",
    "accepted": [
      "turbulence"
    ]
  },
  {
    "id": "cloze-turb-turbulence",
    "type": "cloze",
    "wordIds": [
      "turbulence"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Passengers were asked to fasten their seat belts when the aircraft entered ______ over the mountain range.",
    "requiredPos": "n",
    "correctWordId": "turbulence",
    "options": [
      "turbulent",
      "turbulence",
      "perturb",
      "disturb"
    ]
  },
  {
    "id": "mcq-turbulent",
    "type": "meaning-mcq",
    "wordIds": [
      "turbulent"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "turbulent",
    "options": [
      "扰乱，使不安；使心神不宁",
      "骚乱，动荡；（空气或液体的）湍流、紊流",
      "动荡的，混乱的；（水流、气流）汹涌的、湍急的",
      "（液体）浑浊的，混浊的；（气氛、文字）混乱的"
    ],
    "optionWordIds": [
      "perturb",
      "turbulence",
      "turbulent",
      "turbid"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-turbulent",
    "type": "spell",
    "wordIds": [
      "turbulent"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "动荡的，混乱的；（水流、气流）汹涌的、湍急的",
    "rootHint": "turb = 搅乱·浑浊",
    "accepted": [
      "turbulent"
    ]
  },
  {
    "id": "cloze-turb-turbulent",
    "type": "cloze",
    "wordIds": [
      "turbulent"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new prime minister struggled to govern during six months of ______ parliamentary debate.",
    "requiredPos": "adj",
    "correctWordId": "turbulent",
    "options": [
      "disturb",
      "perturb",
      "turbulence",
      "turbulent"
    ]
  },
  {
    "id": "mcq-perturb",
    "type": "meaning-mcq",
    "wordIds": [
      "perturb"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "perturb",
    "options": [
      "扰乱，使不安；使心神不宁",
      "骚乱，动荡；（空气或液体的）湍流、紊流",
      "（液体）浑浊的，混浊的；（气氛、文字）混乱的",
      "动荡的，混乱的；（水流、气流）汹涌的、湍急的"
    ],
    "optionWordIds": [
      "perturb",
      "turbulence",
      "turbid",
      "turbulent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-perturb",
    "type": "spell",
    "wordIds": [
      "perturb"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "扰乱，使不安；使心神不宁",
    "rootHint": "turb = 搅乱·浑浊",
    "accepted": [
      "perturb"
    ]
  },
  {
    "id": "cloze-turb-perturb",
    "type": "cloze",
    "wordIds": [
      "perturb"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Minor spelling errors in the index will not ______ readers who are searching by topic.",
    "requiredPos": "v",
    "correctWordId": "perturb",
    "options": [
      "turbulence",
      "turbid",
      "turbulent",
      "perturb"
    ]
  },
  {
    "id": "mcq-turbid",
    "type": "meaning-mcq",
    "wordIds": [
      "turbid"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "turbid",
    "options": [
      "（液体）浑浊的，混浊的；（气氛、文字）混乱的",
      "动荡的，混乱的；（水流、气流）汹涌的、湍急的",
      "扰乱，使不安；使心神不宁",
      "骚乱，动荡；（空气或液体的）湍流、紊流"
    ],
    "optionWordIds": [
      "turbid",
      "turbulent",
      "perturb",
      "turbulence"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-turbid",
    "type": "spell",
    "wordIds": [
      "turbid"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（液体）浑浊的，混浊的；（气氛、文字）混乱的",
    "rootHint": "turb = 搅乱·浑浊",
    "accepted": [
      "turbid"
    ]
  },
  {
    "id": "cloze-turb-turbid",
    "type": "cloze",
    "wordIds": [
      "turbid"
    ],
    "rootIds": [
      "turb"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the storm, the reservoir remained ______ for several days.",
    "requiredPos": "adj",
    "correctWordId": "turbid",
    "options": [
      "turbid",
      "disturb",
      "perturb",
      "turbulence"
    ]
  },
  {
    "id": "mm-turb",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "turb"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'turb' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "turb",
    "options": [
      "溶解·松解",
      "搅乱·浑浊",
      "洗涤·冲刷",
      "心智"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-curve",
    "type": "meaning-mcq",
    "wordIds": [
      "curve"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "curve",
    "options": [
      "弯曲；曲率",
      "（身材）曲线优美的，丰满有致的",
      "曲线；弯曲，转弯处",
      "弯弯曲曲的；曲线优美的（口语）"
    ],
    "optionWordIds": [
      "curvature",
      "curvaceous",
      "curve",
      "curvy"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-curve",
    "type": "spell",
    "wordIds": [
      "curve"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "曲线；弯曲，转弯处",
    "rootHint": "curv = 弯曲·弧形",
    "accepted": [
      "curve"
    ]
  },
  {
    "id": "cloze-curv-curve",
    "type": "cloze",
    "wordIds": [
      "curve"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The cyclist slowed before reaching the blind ______ near the abandoned quarry.",
    "requiredPos": "n",
    "correctWordId": "curve",
    "options": [
      "curvaceous",
      "curvy",
      "recurve",
      "curve"
    ]
  },
  {
    "id": "mcq-curvature",
    "type": "meaning-mcq",
    "wordIds": [
      "curvature"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "curvature",
    "options": [
      "弯曲；曲率",
      "向后弯曲；使反弯",
      "弯弯曲曲的；曲线优美的（口语）",
      "（身材）曲线优美的，丰满有致的"
    ],
    "optionWordIds": [
      "curvature",
      "recurve",
      "curvy",
      "curvaceous"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-curvature",
    "type": "spell",
    "wordIds": [
      "curvature"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "弯曲；曲率",
    "rootHint": "curv = 弯曲·弧形",
    "accepted": [
      "curvature"
    ]
  },
  {
    "id": "cloze-curv-curvature",
    "type": "cloze",
    "wordIds": [
      "curvature"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The optician used a laser scan to calculate the ______ of each contact lens.",
    "requiredPos": "n",
    "correctWordId": "curvature",
    "options": [
      "recurve",
      "curvy",
      "curvature",
      "curvaceous"
    ]
  },
  {
    "id": "mcq-curvaceous",
    "type": "meaning-mcq",
    "wordIds": [
      "curvaceous"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "curvaceous",
    "options": [
      "弯弯曲曲的；曲线优美的（口语）",
      "（身材）曲线优美的，丰满有致的",
      "向后弯曲；使反弯",
      "曲线；弯曲，转弯处"
    ],
    "optionWordIds": [
      "curvy",
      "curvaceous",
      "recurve",
      "curve"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-curvaceous",
    "type": "spell",
    "wordIds": [
      "curvaceous"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（身材）曲线优美的，丰满有致的",
    "rootHint": "curv = 弯曲·弧形",
    "accepted": [
      "curvaceous"
    ]
  },
  {
    "id": "cloze-curv-curvaceous",
    "type": "cloze",
    "wordIds": [
      "curvaceous"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The sculptor gave the bronze figure a ______ outline that suggested movement even while she stood still.",
    "requiredPos": "adj",
    "correctWordId": "curvaceous",
    "options": [
      "curvaceous",
      "recurve",
      "curve",
      "curvature"
    ]
  },
  {
    "id": "mcq-curvy",
    "type": "meaning-mcq",
    "wordIds": [
      "curvy"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "curvy",
    "options": [
      "（身材）曲线优美的，丰满有致的",
      "曲线；弯曲，转弯处",
      "弯曲；曲率",
      "弯弯曲曲的；曲线优美的（口语）"
    ],
    "optionWordIds": [
      "curvaceous",
      "curve",
      "curvature",
      "curvy"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-curvy",
    "type": "spell",
    "wordIds": [
      "curvy"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "弯弯曲曲的；曲线优美的（口语）",
    "rootHint": "curv = 弯曲·弧形",
    "accepted": [
      "curvy"
    ]
  },
  {
    "id": "cloze-curv-curvy",
    "type": "cloze",
    "wordIds": [
      "curvy"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Because the mountain road was steep and ______, our driver kept both hands on the wheel.",
    "requiredPos": "adj",
    "correctWordId": "curvy",
    "options": [
      "curvature",
      "curve",
      "curvy",
      "recurve"
    ]
  },
  {
    "id": "mcq-recurve",
    "type": "meaning-mcq",
    "wordIds": [
      "recurve"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "recurve",
    "options": [
      "弯曲；曲率",
      "弯弯曲曲的；曲线优美的（口语）",
      "向后弯曲；使反弯",
      "曲线；弯曲，转弯处"
    ],
    "optionWordIds": [
      "curvature",
      "curvy",
      "recurve",
      "curve"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-recurve",
    "type": "spell",
    "wordIds": [
      "recurve"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "向后弯曲；使反弯",
    "rootHint": "curv = 弯曲·弧形",
    "accepted": [
      "recurve"
    ]
  },
  {
    "id": "cloze-curv-recurve",
    "type": "cloze",
    "wordIds": [
      "recurve"
    ],
    "rootIds": [
      "curv"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the botanical illustration, the older leaves were shown with tips that ______ backward toward the stem.",
    "requiredPos": "v",
    "correctWordId": "recurve",
    "options": [
      "curvy",
      "curve",
      "curvature",
      "recurve"
    ]
  },
  {
    "id": "mm-curv",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "curv"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curv' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "curv",
    "options": [
      "弯曲·弧形",
      "细胞·腔",
      "生长·壮大",
      "婚配·结合"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-fraction",
    "type": "meaning-mcq",
    "wordIds": [
      "fraction"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "fraction",
    "options": [
      "分数；一小部分",
      "骨折；断裂，裂缝",
      "碎片，断片；片段",
      "违反（法律、协议等）；侵犯（权利）"
    ],
    "optionWordIds": [
      "fraction",
      "fracture",
      "fragment",
      "infringe"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-fraction",
    "type": "spell",
    "wordIds": [
      "fraction"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "分数；一小部分",
    "rootHint": "frag = 断裂·碎片",
    "accepted": [
      "fraction"
    ]
  },
  {
    "id": "cloze-frag-fraction",
    "type": "cloze",
    "wordIds": [
      "fraction"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She saved only a ______ of the dough because the recipe made far more than her family could eat.",
    "requiredPos": "n",
    "correctWordId": "fraction",
    "options": [
      "fragile",
      "infringe",
      "advocate",
      "fraction"
    ]
  },
  {
    "id": "mcq-fragile",
    "type": "meaning-mcq",
    "wordIds": [
      "fragile"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "fragile",
    "options": [
      "违反（法律、协议等）；侵犯（权利）",
      "碎片，断片；片段",
      "骨折；断裂，裂缝",
      "易碎的；脆弱的"
    ],
    "optionWordIds": [
      "infringe",
      "fragment",
      "fracture",
      "fragile"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-fragile",
    "type": "spell",
    "wordIds": [
      "fragile"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "易碎的；脆弱的",
    "rootHint": "frag = 断裂·碎片",
    "accepted": [
      "fragile"
    ]
  },
  {
    "id": "cloze-frag-fragile",
    "type": "cloze",
    "wordIds": [
      "fragile"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The courier wrapped the ______ vase twice before placing it in the crate.",
    "requiredPos": "adj",
    "correctWordId": "fragile",
    "options": [
      "fraction",
      "fragment",
      "fragile",
      "fracture"
    ]
  },
  {
    "id": "mcq-fragment",
    "type": "meaning-mcq",
    "wordIds": [
      "fragment"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "fragment",
    "options": [
      "碎片，断片；片段",
      "易碎的；脆弱的",
      "违反（法律、协议等）；侵犯（权利）",
      "骨折；断裂，裂缝"
    ],
    "optionWordIds": [
      "fragment",
      "fragile",
      "infringe",
      "fracture"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-fragment",
    "type": "spell",
    "wordIds": [
      "fragment"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "碎片，断片；片段",
    "rootHint": "frag = 断裂·碎片",
    "accepted": [
      "fragment"
    ]
  },
  {
    "id": "cloze-frag-fragment",
    "type": "cloze",
    "wordIds": [
      "fragment"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the glass bowl fell, she swept every ______ into a paper bag.",
    "requiredPos": "n",
    "correctWordId": "fragment",
    "options": [
      "fragile",
      "multilingual",
      "infringe",
      "fragment"
    ]
  },
  {
    "id": "mcq-fracture",
    "type": "meaning-mcq",
    "wordIds": [
      "fracture"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "fracture",
    "options": [
      "碎片，断片；片段",
      "分数；一小部分",
      "易碎的；脆弱的",
      "骨折；断裂，裂缝"
    ],
    "optionWordIds": [
      "fragment",
      "fraction",
      "fragile",
      "fracture"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-fracture",
    "type": "spell",
    "wordIds": [
      "fracture"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "骨折；断裂，裂缝",
    "rootHint": "frag = 断裂·碎片",
    "accepted": [
      "fracture"
    ]
  },
  {
    "id": "cloze-frag-fracture",
    "type": "cloze",
    "wordIds": [
      "fracture"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The X-ray showed a hairline ______ in the runner's ankle.",
    "requiredPos": "n",
    "correctWordId": "fracture",
    "options": [
      "fracture",
      "curative",
      "infringe",
      "fragile"
    ]
  },
  {
    "id": "mcq-infringe",
    "type": "meaning-mcq",
    "wordIds": [
      "infringe"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "infringe",
    "options": [
      "骨折；断裂，裂缝",
      "分数；一小部分",
      "易碎的；脆弱的",
      "违反（法律、协议等）；侵犯（权利）"
    ],
    "optionWordIds": [
      "fracture",
      "fraction",
      "fragile",
      "infringe"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-infringe",
    "type": "spell",
    "wordIds": [
      "infringe"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "违反（法律、协议等）；侵犯（权利）",
    "rootHint": "frag = 断裂·碎片",
    "accepted": [
      "infringe"
    ]
  },
  {
    "id": "cloze-frag-infringe",
    "type": "cloze",
    "wordIds": [
      "infringe"
    ],
    "rootIds": [
      "frag"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The company was fined when its advertisement began to ______ the artist's copyright.",
    "requiredPos": "v",
    "correctWordId": "infringe",
    "options": [
      "fracture",
      "fragile",
      "fraction",
      "infringe"
    ]
  },
  {
    "id": "mm-frag",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "frag"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'frag' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "frag",
    "options": [
      "哺育·生长",
      "断裂·碎片",
      "法律·规则",
      "七·七重"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-misanthrope",
    "type": "meaning-mcq",
    "wordIds": [
      "misanthrope"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "misanthrope",
    "options": [
      "厌世者，厌恶人类的人",
      "厌新症，守旧倾向；对新事物的憎恶",
      "恐音症；对特定声音的强烈厌恶",
      "厌女；对女性的仇恨或偏见"
    ],
    "optionWordIds": [
      "misanthrope",
      "misoneism",
      "misophonia",
      "misogyny"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-misanthrope",
    "type": "spell",
    "wordIds": [
      "misanthrope"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "厌世者，厌恶人类的人",
    "rootHint": "mis = 憎恨·嫌恶",
    "accepted": [
      "misanthrope"
    ]
  },
  {
    "id": "cloze-mis-misanthrope",
    "type": "cloze",
    "wordIds": [
      "misanthrope"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The park ranger called him a cheerful ______ because he preferred repairing the trails alone to attending the town meeting.",
    "requiredPos": "n",
    "correctWordId": "misanthrope",
    "options": [
      "misanthrope",
      "elucidate",
      "cyclic",
      "chronic"
    ]
  },
  {
    "id": "mcq-misanthropy",
    "type": "meaning-mcq",
    "wordIds": [
      "misanthropy"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "misanthropy",
    "options": [
      "厌世；对人类的厌恶",
      "厌世者，厌恶人类的人",
      "厌女；对女性的仇恨或偏见",
      "恐音症；对特定声音的强烈厌恶"
    ],
    "optionWordIds": [
      "misanthropy",
      "misanthrope",
      "misogyny",
      "misophonia"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-misanthropy",
    "type": "spell",
    "wordIds": [
      "misanthropy"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "厌世；对人类的厌恶",
    "rootHint": "mis = 憎恨·嫌恶",
    "accepted": [
      "misanthropy"
    ]
  },
  {
    "id": "cloze-mis-misanthropy",
    "type": "cloze",
    "wordIds": [
      "misanthropy"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The novel presents ______ as a self-defeating response to the hero's fear of being hurt.",
    "requiredPos": "n",
    "correctWordId": "misanthropy",
    "options": [
      "normative",
      "misanthropy",
      "replicate",
      "annotate"
    ]
  },
  {
    "id": "mcq-misogyny",
    "type": "meaning-mcq",
    "wordIds": [
      "misogyny"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "misogyny",
    "options": [
      "厌世者，厌恶人类的人",
      "厌女；对女性的仇恨或偏见",
      "厌新症，守旧倾向；对新事物的憎恶",
      "恐音症；对特定声音的强烈厌恶"
    ],
    "optionWordIds": [
      "misanthrope",
      "misogyny",
      "misoneism",
      "misophonia"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-misogyny",
    "type": "spell",
    "wordIds": [
      "misogyny"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "厌女；对女性的仇恨或偏见",
    "rootHint": "mis = 憎恨·嫌恶",
    "accepted": [
      "misogyny"
    ]
  },
  {
    "id": "cloze-mis-misogyny",
    "type": "cloze",
    "wordIds": [
      "misogyny"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The inquiry found that the coach's comments about female players reflected a pattern of ______.",
    "requiredPos": "n",
    "correctWordId": "misogyny",
    "options": [
      "misogyny",
      "lucid",
      "optical",
      "modify"
    ]
  },
  {
    "id": "mcq-misoneism",
    "type": "meaning-mcq",
    "wordIds": [
      "misoneism"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "misoneism",
    "options": [
      "厌女；对女性的仇恨或偏见",
      "恐音症；对特定声音的强烈厌恶",
      "厌新症，守旧倾向；对新事物的憎恶",
      "厌世者，厌恶人类的人"
    ],
    "optionWordIds": [
      "misogyny",
      "misophonia",
      "misoneism",
      "misanthrope"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-misoneism",
    "type": "spell",
    "wordIds": [
      "misoneism"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "厌新症，守旧倾向；对新事物的憎恶",
    "rootHint": "mis = 憎恨·嫌恶",
    "accepted": [
      "misoneism"
    ]
  },
  {
    "id": "cloze-mis-misoneism",
    "type": "cloze",
    "wordIds": [
      "misoneism"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The committee's ______ explained why it rejected every proposal to replace the old filing system.",
    "requiredPos": "n",
    "correctWordId": "misoneism",
    "options": [
      "misoneism",
      "subjacent",
      "nascent",
      "accresce"
    ]
  },
  {
    "id": "mcq-misophonia",
    "type": "meaning-mcq",
    "wordIds": [
      "misophonia"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "misophonia",
    "options": [
      "恐音症；对特定声音的强烈厌恶",
      "厌新症，守旧倾向；对新事物的憎恶",
      "厌女；对女性的仇恨或偏见",
      "厌世者，厌恶人类的人"
    ],
    "optionWordIds": [
      "misophonia",
      "misoneism",
      "misogyny",
      "misanthrope"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-misophonia",
    "type": "spell",
    "wordIds": [
      "misophonia"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "恐音症；对特定声音的强烈厌恶",
    "rootHint": "mis = 憎恨·嫌恶",
    "accepted": [
      "misophonia"
    ]
  },
  {
    "id": "cloze-mis-misophonia",
    "type": "cloze",
    "wordIds": [
      "misophonia"
    ],
    "rootIds": [
      "mis"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The student could not study in the library because another reader's constant clicking triggered her ______.",
    "requiredPos": "n",
    "correctWordId": "misophonia",
    "options": [
      "stable",
      "cryptic",
      "primary",
      "misophonia"
    ]
  },
  {
    "id": "mm-mis",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "mis"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mis' group-41"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mis",
    "options": [
      "十字·交叉",
      "腾跃·跳起",
      "扶起·竖立",
      "憎恨·嫌恶"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-scler-sclerosis",
    "translation": "活检显示瓣膜组织已经发生硬化，变得太僵硬而无法完全打开。",
    "explanation": "had undergone ______ 中空位是 undergo 的宾语，被 that 从句主语 the valve tissue 与 making it too stiff 的结果共同限定，语义是“组织进入了变硬的病理过程”；scler-(σκληρόω「使变硬」) + -osis(-ωσις 过程/状态名词) 即“硬化的过程或状态”，故选 sclerosis；sclerotic 是形容词、不能作 undergo 的宾语，sclera 是眼球的具体结构、atherosclerosis 是更具体的动脉病变，sclerenchyma 是植物组织，部位与语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-scler-sclerotic",
    "translation": "病理学家称这些动脉已硬化，并指出它们的管壁失去了弹性。",
    "explanation": "described the arteries as ______ 中空位跟在 as 之后作宾语补足语，由 had lost their elasticity 给出“硬化、失去弹性”的同义线索；scler-(硬) + -otic(-ωτικός 具有…性质的形容词) 即“具有硬化性质的”，故选 sclerotic；sclerosis / sclera / atherosclerosis / sclerenchyma 都是名词，不能填入 as 之后的形容词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-scler-sclera",
    "translation": "手术前，麻醉医生检查了眼球的白色部分——即巩膜——是否出现异常变色。",
    "explanation": "the white of the eye, known as the ______ 是同位语结构，空位是 the 之后的单数名词，直接被“眼白”定义；scler-(σκληρός「hard」) + -a(-α 名词尾) 即“硬而坚韧的膜状结构”，故选 sclera；sclerosis 是过程、sclerotic 是形容词、atherosclerosis 是动脉病变、sclerenchyma 是植物组织，词性与所指都不合“眼白的解剖学名称”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-scler-atherosclerosis",
    "translation": "由于他的胆固醇多年来一直偏高，心脏病医生提醒他警惕动脉粥样硬化。",
    "explanation": "warned him about ______ 中空位是 about 之后的疾病名词，由 cholesterol remained high for years 指向“脂质沉积造成的动脉病变”；athero-(粥样脂质沉积) + scleros-(使硬化的词干) + -is(过程名词) 即“粥样沉积导致的硬化”，故选 atherosclerosis；sclerosis 只说一般硬化、未抓住脂质沉积，sclera 是眼球结构，sclerotic 是形容词，sclerenchyma 是植物组织，均不能与高胆固醇语境搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-scler-sclerenchyma",
    "translation": "这种植物的支撑组织里有细胞壁很厚的厚壁组织，使中空的茎保持直立。",
    "explanation": "contained thick-walled ______ 与 which kept the hollow stem upright 共同限定空位：它是植物体内厚壁、起支撑作用的组织；scler-(硬) + -enchyma(组织构成的组合尾) 即“被硬化的植物组织”，故选 sclerenchyma；sclerosis 是病理硬化过程，sclerotic 是形容词，sclera 是眼球结构，atherosclerosis 是动脉病变，词性、部位与“厚壁支撑组织”的线索都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-turb-disturb",
    "translation": "研究人员在门上贴了便条，要求来访者不要打扰那些对温度敏感的样品。",
    "explanation": "not to ______ the temperature-sensitive samples 中空位是 to 不定式后的及物动词，宾语是需要保持稳定的样品，语义是“不要搅乱或干扰样品的状态”；dis-(加强) + turb-(turbāre「throw into disorder」) + -are 即“把…搅进混乱”，故选 disturb；turbulence / turbulence 的相关名词形式不能作不定式谓语，turbulent 是形容词，perturb 虽是动词但强调使人心神不宁或扰乱精密结果，且此处与“访客不要碰样品”的日常指令搭配不如 disturb 自然。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-turb-turbulence",
    "translation": "当飞机飞越山脉上空进入湍流时，乘客被要求系好安全带。",
    "explanation": "entered ______ over the mountain range 中空位是 entered 之后的名词，with seat belts 的安全提示与 over the mountain range 的飞行环境共同指向“空气不规则运动”；turb-(被搅乱的流体) + -ulence(-ulentia 抽象名词) 即“充满搅乱的状态”，故选 turbulence；disturb 是动词，不能填入 entered 之后的名词位，turbulent 是形容词，perturb 是动词，turbid 主要形容液体浑浊，均不构成 aircraft entered + 名词的物理现象。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-turb-turbulent",
    "translation": "新首相在长达六个月的激烈议会辩论中难以执政。",
    "explanation": "six months of ______ parliamentary debate 中空位位于 of 之后、parliamentary debate 之前，是修饰辩论的形容词，语义是“激烈、动荡、充满冲突”；turb-(被搅乱) + -ulent(-ulentus 充满…的) 即“充满搅乱性质的”，故选 turbulent；turbulence 是名词、不能修饰 debate，disturb 与 perturb 是动词，turbid 形容浑浊，词性与“辩论冲突”的语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-turb-perturb",
    "translation": "索引里的小拼写错误不会扰乱按主题检索的读者。",
    "explanation": "will not ______ readers 中空位是 will not 之后的及物动词，宾语是 readers，语义是“使检索者不安或受到扰乱”；per-(加强) + turb-(perturbāre「to confuse, alarm」) + -are 即“把内心或状态彻底搅乱”，故选 perturb；disturb 也能接 readers，但此处更正式、强调“扰动读者的检索判断”，且 disturb 在索引错误语境下不如 perturb 贴合正式书面语；turbulence 是名词，turbulent 是形容词，turbid 是形容词，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-turb-turbid",
    "translation": "暴风雨过后，水库连续几天都浑浊不堪。",
    "explanation": "the reservoir remained ______ 中空位在 remained 之后作表语，主语是水库，语义是“水体不清澈、悬浮物多”；turb-(被搅动) + -id(-idus 具有…性质的) 即“被搅浑的”，故选 turbid；disturb 与 perturb 是动词，turbulence 是名词，turbulent 虽可作表语但强调汹涌动荡，不能直接表达“水浑”，故词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-curv-curve",
    "translation": "自行车手在到达废弃采石场附近那处视线受阻的弯道前放慢了速度。",
    "explanation": "the blind ______ 中空位是 the 之后、blind 修饰的单数名词，与 cyclist slowed 共同指向道路转弯；curv-(curvus「bent」) + -e(名词化尾) 即“被弯出的弧形”，故选 curve；curvature 是“曲率、弯曲程度”，不是可到达的道路转弯，curvaceous 与 curvy 是形容词，recurve 是动词，词性与“blind + 名词”的结构都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-curv-curvature",
    "translation": "验光师用激光扫描计算每只隐形眼镜的曲率。",
    "explanation": "calculate the ______ of each contact lens 中空位是 calculate 的宾语，of 短语限定测量对象，语义是“可量化的弯曲程度”；curv-(curvāre「to bend」) + -ature(-ātūra 抽象名词) 即“弯曲所呈现的程度”，故选 curvature；curve 是具体曲线或转弯，不能与 calculate the … of each lens 的量化结构搭配，curvaceous 与 curvy 是形容词，recurve 是动词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-curv-curvaceous",
    "translation": "雕塑家给青铜人像一个曲线优美的轮廓，使她即便静立也仿佛在运动。",
    "explanation": "gave the bronze figure a ______ outline 中空位是 a 之后、outline 之前的形容词，语义是“轮廓具有明显弧度与曲线美”；curv-(曲线) + -aceous(-āceus 具有…性质的) 即“具有曲线轮廓的”，故选 curvaceous；curvature 是名词、不能修饰 outline，curvy 虽是形容词但更口语，且这里文学化的雕塑描写更贴合 curvaceous，curve 是名词，recurve 是动词，词性与语域都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-curv-curvy",
    "translation": "由于山路陡峭又弯弯曲曲，我们的司机始终双手紧握方向盘。",
    "explanation": "steep and ______ 中空位是 and 连接的形容词，修饰 mountain road，语义是“道路弯多、线条弯曲”；curv-(曲线) + -y(形容词尾) 即“带有弯曲特征的”，故选 curvy；curve 是名词、不能与 steep 并列作 road 的表语，curvature 是名词，curvaceous 形容人或服装的曲线美、不形容道路，recurve 是动词，词性与语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-curv-recurve",
    "translation": "植物插图中，较老叶片的叶尖被画成向后弯、朝向茎部。",
    "explanation": "tips that ______ backward toward the stem 中空位是 that 从句的谓语动词，backward 与 toward the stem 给出“向后弯”的方向线索；re-(向后) + curv-(curvāre「to bend」) + -are 即“向后弯曲”，故选 recurve；curve 也可作动词但缺少 backward 所要求的“回返”方向，curvature 是名词，curvaceous 与 curvy 是形容词，均不能作从句谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-frag-fraction",
    "translation": "她只留下了一小块面团，因为食谱做的量远超一家人能吃完的。",
    "explanation": "saved only a ______ of the dough 中空位是 a 之后、of 之前的数量名词，与 only 构成“整体中的一小份”；fract-(frāctus「broken」的完成分词词干) + -ion(-iō 名词尾) 即“被折断后分出来的一份”，故选 fraction；fragile 与 infringe 是形容词/动词，不能作 a … of 的数量名词，fragment 也可指碎片但此处是可食用的面团部分、不是残渣，fracture 指裂口或骨折，与 saved、eat 的语境不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-frag-fragile",
    "translation": "快递员把易碎的花瓶包了两层，才放进板条箱。",
    "explanation": "wrapped the ______ vase 中空位是 the 之后、vase 之前的形容词，wrapped twice 与 crate 给出“怕摔、需要保护”的线索；frag-(frangere「to break」) + -ile(-ilis 容易…的) 即“容易断的”，故选 fragile；fragment / fracture 是名词，infringe 是动词，均不能修饰 vase，curvy 等本组其他根的形容词虽词性可合但语义是“弯曲的”，不能解释为何要包两层。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-frag-fragment",
    "translation": "玻璃碗摔碎后，她把每一片碎片都扫进了纸袋。",
    "explanation": "swept every ______ into a paper bag 中空位是 every 之后的名词，与 glass bowl fell 共同指向摔碎后的残片；frag-(frangō「to break」) + -ment(-mentum 动作结果名词) 即“断裂留下的东西”，故选 fragment；fraction 是“一小部分、分数”、不是具体残片，fracture 是裂口或骨折，fragile 是形容词，infringe 是动词，词性与“摔碎后扫起来的物体”都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-frag-fracture",
    "translation": "X 光片显示这名跑步者的脚踝有一条发丝般的裂缝。",
    "explanation": "a hairline ______ in the runner's ankle 中空位是 a hairline 之后、in 身体部位之前的医学名词，X-ray 与 runner 给出“骨伤诊断”的语境；fract-(frāctus「broken」) + -ure(-ūra 动作结果名词) 即“断裂形成的结果”，故选 fracture；fragment 是碎片、不能与 hairline 搭配描述骨骼裂缝，fraction 是数量，fragile 是形容词，infringe 是动词，词性与医学语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-frag-infringe",
    "translation": "该公司的广告开始侵犯艺术家的版权后，被处以罚款。",
    "explanation": "began to ______ the artist's copyright 中空位是 began to 之后的及物动词，宾语是 copyright， fined 提示违反了受保护的边界；in-(触及) + fring-(frangere「to break」的词干变体) + -ere 即“触破规则边界”，故选 infringe；fragment / fraction / fracture 是名词，fragile 是形容词，均不能作 began to 后的谓语，且只有 infringe 能与 copyright 构成“侵犯版权”的固定搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-mis-misanthrope",
    "translation": "护林员戏称他是个快乐的厌世者，因为他宁愿独自修步道，也不愿参加镇民大会。",
    "explanation": "called him a cheerful ______ 中空位是 a cheerful 之后的名词，he preferred … alone to attending the town meeting 说明他是逃避人群、偏好独处的人；mis-(μισέω「I hate」) + -anthrope(-ἄνθρωπος 人) 即“憎恨或嫌恶人类的人”，故选 misanthrope；misanthropy 是抽象态度、不能作 him 的同位名词，misogyny / misoneism / misophonia 分别针对女性、新事物、声音，语义对象都不合“逃避人群”的线索。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-mis-misanthropy",
    "translation": "这部小说把厌世表现为主人公害怕受伤后一种自我挫败的反应。",
    "explanation": "presents ______ as a self-defeating response 中空位是 presents 的宾语，由 as 短语定义成一种“对人性的负面反应”，与 fear of being hurt 构成动机；mis-(μῖσος「hatred」) + -anthropy(-ἀνθρωπία 关于人的抽象名词) 即“对人类的嫌恶态度”，故选 misanthropy；misanthrope 是人、不能作“a response”的抽象内容，misogyny / misoneism / misophonia 的对象分别是女性、新事物、声音，均不能解释对整个人类的恐惧反应。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-mis-misogyny",
    "translation": "调查发现，这名教练对女运动员的评论反映出一种厌女模式。",
    "explanation": "a pattern of ______ 中空位是 of 之后的抽象名词，comments about female players 限定嫌恶对象是女性；mis-(μισέω「I hate」) + -gyny(-γυνή 女性) 即“对女性的憎恨或偏见”，故选 misogyny；misanthrope 是人，misanthropy 针对整个人类而非女性，misoneism 针对新事物，misophonia 针对声音，词性或语义对象都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-mis-misoneism",
    "translation": "委员会的厌新心态解释了它为何否决每一份替换旧档案系统的提案。",
    "explanation": "The committee's ______ explained why it rejected every proposal 中空位是所有格后的抽象名词，rejected every proposal 说明它排斥新方案，保留旧系统；mis-(憎恨新事物) + -oneism(neo 新 + -ism 主义) 即“对新事物的嫌恶倾向”，故选 misoneism；misanthrope 是人，misanthropy 针对人类，misogyny 针对女性，misophonia 针对声音，均不能解释“否决新提案”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "questionId": "cloze-mis-misophonia",
    "translation": "这名学生无法在图书馆学习，因为另一名读者不停地发出咔哒声，触发了她的恐音症。",
    "explanation": "triggered her ______ 中空位是物主代词后的名词，constant clicking 是直接诱因，语义是“某种声音引发强烈嫌恶”；mis-(μισέω「to hate」) + -phonia(-φωνία 声音) 即“对声音的嫌恶”，故选 misophonia；misanthrope 是人，misanthropy 针对人类，misogyny 针对女性，misoneism 针对新事物，词性与“clicking 作为触发音”的语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "scler",
    "senses": [
      {
        "sense": "变硬的过程",
        "gloss": "σκληρόω「使变硬」+ -ωσις：组织的病理性硬化或硬化症",
        "hook": "病理课灯箱上，正常瓣膜与僵硬瓣膜并排，后者已经打不开",
        "words": [
          "sclerosis"
        ]
      },
      {
        "sense": "已硬化的状态",
        "gloss": "scler- + -ωτικός：具有硬化性质的组织或血管",
        "hook": "外科医生夹住脆硬血管时，管壁像老橡皮一样失去弹性",
        "words": [
          "sclerotic"
        ]
      },
      {
        "sense": "硬而坚韧的眼膜",
        "gloss": "σκληρός「hard」+ -α：眼球外层的白色保护膜",
        "hook": "体检时你向左看，医生检查的就是那圈白色巩膜",
        "words": [
          "sclera"
        ]
      },
      {
        "sense": "粥样沉积再硬化",
        "gloss": "athero-「粥样」+ scleros-「硬化」+ -ισις：动脉壁病变",
        "hook": "老水管内壁先结油垢，再被油垢和硬壳一起堵死",
        "words": [
          "atherosclerosis"
        ]
      },
      {
        "sense": "硬化的支撑组织",
        "gloss": "scler-「硬」+ -enchyma「组织」：植物厚壁支撑组织",
        "hook": "摸一摸芦苇空秆，撑住它的是一层厚壁硬细胞",
        "words": [
          "sclerenchyma"
        ]
      }
    ],
    "memoryHook": "σκέλλω / σκληρός / σκληρότης「硬化·僵硬」：先有 sclerosis(硬化的过程)，组织进入 sclerotic(硬化状态)，眼球那层硬膜叫 sclera(巩膜)，动脉壁被粥样沉积弄硬叫 atherosclerosis，植物用厚壁硬组织支撑叫 sclerenchyma——五词都在说同一件事：scler(变硬)，前缀与部位决定“哪里硬、为什么硬”。",
    "analogies": [
      "sclerosis 与 sclerotic 是“过程与状态”：sclerosis 是组织变硬的病理过程或病症，sclerotic 是描述已经变硬的形容词。",
      "sclera 与 sclerenchyma 共享“硬”的意象，却分属解剖学与植物学：前者是眼球的硬膜，后者是茎叶的支撑组织。",
      "atherosclerosis 与普通 sclerosis 是“一般与具体”：前者强调脂质沉积加硬化，后者只给硬化主线，医学场景要选更具体者。",
      "不与英语普通 hard / rigid 互串：scler- 是希腊语源的技术词素，教学时保持“病理或生物组织变硬”的边界。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "rootId": "turb",
    "senses": [
      {
        "sense": "把人或事搅进混乱",
        "gloss": "dis- 加强 + turbāre：打扰、干扰，使秩序被搅乱",
        "hook": "图书馆里刺耳的拖椅声，把安静搅成一小片混乱",
        "words": [
          "disturb"
        ]
      },
      {
        "sense": "充满搅乱的状态",
        "gloss": "turbulentia「trouble, disquiet」→ turbulence：动荡或湍流",
        "hook": "飞机越过云墙，杯中水面开始乱晃",
        "words": [
          "turbulence"
        ]
      },
      {
        "sense": "充满搅乱性质的",
        "gloss": "turbulentus < turba「disorder, tumult」：动荡的、汹涌的",
        "hook": "政变后连续两周的街头抗议与股市抛售",
        "words": [
          "turbulent"
        ]
      },
      {
        "sense": "把内心彻底搅乱",
        "gloss": "per- 加强 + turbō「agitate」：使不安、扰乱",
        "hook": "面试前走廊里的电话每隔一分钟响一次",
        "words": [
          "perturb"
        ]
      },
      {
        "sense": "被搅浑的液体",
        "gloss": "turbidus「disturbed」：悬浮物多、不清澈",
        "hook": "雨后河面像被搅进一勺泥，看不见河底",
        "words": [
          "turbid"
        ]
      }
    ],
    "memoryHook": "turba「搅乱·浑浊」：有人来 disturb(搅进混乱)，社会陷入 turbulence(充满搅乱的状态)，时期变得 turbulent(动荡的)，内心被 perturb(彻底搅乱)，河水变成 turbid(浑浊的)——五词都在做同一件事：turb(搅)，前缀与后缀告诉你“谁被搅、搅成什么”。",
    "analogies": [
      "turbulence 与 turbulent 是“状态与性质”：turbulence 是充满搅乱的抽象状态或物理现象，turbulent 是描述动荡、汹涌的形容词。",
      "disturb 与 perturb 都能表示“搅乱”，但 disturb 偏向打扰安静或干扰进行，perturb 偏向使内心不安或扰乱精密结果，语气与场景不同。",
      "turbid 与 turbulent 一个“浑”、一个“乱”：浑浊是不透明，动荡是不规则运动；同一条暴雨后的河可以同时 turbid 且 turbulent。",
      "不与英语前缀 dis- 的“分开”义强行对应：本根 cache 明写 disturb 的 dis- 是 intensifying，教学按“加强搅乱”讲。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "rootId": "curv",
    "senses": [
      {
        "sense": "一条被弯出的弧线",
        "gloss": "curvus「bent, curved」+ 名词化尾：曲线、转弯处",
        "hook": "山路指示牌上那个要减速的大弯",
        "words": [
          "curve"
        ]
      },
      {
        "sense": "弯曲呈现的程度",
        "gloss": "curvāre「to bend」+ -ātūra：弯曲程度或曲率",
        "hook": "医生量脊柱那道弯，每次复查都记下同一个数值",
        "words": [
          "curvature"
        ]
      },
      {
        "sense": "具有曲线轮廓的",
        "gloss": "curve + -aceous：身材或服装线条曲线优美",
        "hook": "时装编辑在照片旁写下“curvaceous silhouette”",
        "words": [
          "curvaceous"
        ]
      },
      {
        "sense": "带弯曲特征的口语形容",
        "gloss": "curve + -y：弯弯曲曲的、曲线优美的",
        "hook": "副驾朋友在发夹弯上喊“this road is so curvy”",
        "words": [
          "curvy"
        ]
      },
      {
        "sense": "向后弯回",
        "gloss": "re-「back」 + curvāre「to bend」：使反弯",
        "hook": "反曲弓的弓梢先向后弯，再向前弹出",
        "words": [
          "recurve"
        ]
      }
    ],
    "memoryHook": "curvus / curvare「弯曲·弧形」：看见一条 curve(曲线)，量它的 curvature(曲率)，形容线条 curvaceous(曲线优美的)，口语说这条路 curvy(弯弯曲曲的)，再把弓梢 recurve(向后弯回)——五词都在做同一件事：curv(弯)，re- 与后缀告诉你“往哪弯、弯到什么程度”。",
    "analogies": [
      "curve 与 curvature 是“具体与抽象”：curve 是看得见的曲线或转弯，curvature 是可以测量的弯曲程度或曲率。",
      "curvaceous 与 curvy 都能表示“有曲线”，但语域不同：curvaceous 偏正式、时尚与文学描写，curvy 偏 informal 口语。",
      "recurve 是“把弯再弯回去”：re- 给方向，curv- 给动作；与普通 curve 的差别就在“向后、反向”。",
      "不与英语 bend、arch 完全互换：curv- 是拉丁语源词素，能进入 curvature、curvilinear 等技术词，教学时保持“弧形”而非任意弯曲的边界。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "rootId": "frag",
    "senses": [
      {
        "sense": "被折出的一份",
        "gloss": "frāctus「broken」+ -iō：分数；整体中的一小部分",
        "hook": "师傅把面团折成八份，只给你 fract(折下) 的那一小块",
        "words": [
          "fraction"
        ]
      },
      {
        "sense": "容易被折断的",
        "gloss": "frag- + -ilis：实物或状态易碎、脆弱",
        "hook": "搬家公司在玻璃箱上贴红色 FRAGILE 标签",
        "words": [
          "fragile"
        ]
      },
      {
        "sense": "断裂留下的东西",
        "gloss": "frangō「to break」+ -mentum：碎片、片段",
        "hook": "博物馆展柜里那块罗马陶碗的残片",
        "words": [
          "fragment"
        ]
      },
      {
        "sense": "断裂形成的结果",
        "gloss": "frāctūra「breach, cleft」：骨折或裂缝",
        "hook": "急诊室灯箱上那条发丝般的白线",
        "words": [
          "fracture"
        ]
      },
      {
        "sense": "触破规则边界",
        "gloss": "in- + frangere：原义折断，法律义违反、侵犯",
        "hook": "广告公司一脚踏进版权警戒线，立刻被罚",
        "words": [
          "infringe"
        ]
      }
    ],
    "memoryHook": "frango / frāctus「断裂·碎片」：把整体 fract(折) 出一份是 fraction(分数)，东西 frag(易断) 是 fragile(易碎的)，断下来的是 fragment(碎片)，断成裂缝是 fracture(骨折)，踩进规则边界把它 fring(触破) 是 infringe(违反)——五词都在做同一件事：frangere「break」，前缀与后缀告诉你“断成什么、碰到哪里”。",
    "analogies": [
      "fraction 与 fragment 都是“从整体分出来”，但 fraction 是可计量的一份，fragment 是断裂后的残片；分数可以是人为划分，碎片通常是破坏结果。",
      "fracture 与 fracture 的词素链展示 perfect stem：frāctus 是 frangere 的完成分词，fracture 的 fract- 与 fraction 的 fract- 同形，fragile 的 frag- 则保留现在动词词干。",
      "infringe 把“折断”从物理世界搬进法律世界：infringe a right 就像在受保护的边界上折出一个口子，规则被触破。",
      "不与英语 break、crack 完全互换：frango 家族能进入 fraction、fracture、infringement 等正式词，教学时保持“断裂”这一共同抓手。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  },
  {
    "rootId": "mis",
    "senses": [
      {
        "sense": "嫌恶人类的人",
        "gloss": "μισέω「I hate」 + ἄνθρωπος「human」：厌世者",
        "hook": "隐士把全村的信都退回，只在夜里给流浪猫喂食",
        "words": [
          "misanthrope"
        ]
      },
      {
        "sense": "嫌恶人类的态度",
        "gloss": "μῖσος「hatred」 + -anthropy：厌世、对人性的不信任",
        "hook": "整部小说都在写背叛，读完只想把所有人拉黑",
        "words": [
          "misanthropy"
        ]
      },
      {
        "sense": "嫌恶女性的偏见",
        "gloss": "μισέω + γυνή「woman」：厌女、系统性贬低",
        "hook": "新闻把歧视女性的言论归为一种 misogyny",
        "words": [
          "misogyny"
        ]
      },
      {
        "sense": "嫌恶新事物",
        "gloss": "miso- + neo-「new」 + -ism：守旧、拒新倾向",
        "hook": "老员工把平板化通知揉成一团，仍坚持纸笔流程",
        "words": [
          "misoneism"
        ]
      },
      {
        "sense": "嫌恶特定声音",
        "gloss": "miso- + phonē「voice, sound」：恐音症",
        "hook": "同桌每咬一口薯片，你都想逃出教室",
        "words": [
          "misophonia"
        ]
      }
    ],
    "memoryHook": "μισέω / μῖσος「憎恨·嫌恶」：恨人的人是 misanthrope(厌世者)，恨人的态度是 misanthropy(厌世)，恨女性是 misogyny(厌女)，恨新事物是 misoneism(厌新症)，恨特定声音是 misophonia(恐音症)——五词都在做同一件事：miso(嫌恶)，后面的组合词告诉你“恨什么”。",
    "analogies": [
      "misanthrope 与 misanthropy 是“人与态度”：前者是嫌恶人类的人，后者是嫌恶人类的抽象倾向，词尾 -e 与 -y 不是随意互换。",
      "misogyny 与 misoneism 共享 mis-，但对象不同：gynē(女性) 与 neo(新) 各自决定“恨什么”，不能把二者当成同义词。",
      "misophonia 把“恨”放进听觉：phonē(声音) 不是哲学抽象，而是触发强烈反应的具体刺激，故例句必须落在声音诱发的厌恶上。",
      "不与英语前缀 mis-「错误」互串：mistake、misunderstand 的 mis- 是 wrong/bad，本组 mis- 来自希腊 μισέω，表示 hatred。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-41.draft.ts（group-41）"
      ]
    }
  }
];
