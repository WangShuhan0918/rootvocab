/**
 * 组批次 group-34（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "merge",
    "surface": "merge",
    "ipa": {
      "uk": "/mɜːd͡ʒ/",
      "us": "/mɝd͡ʒ/"
    },
    "pos": "v",
    "rootIds": [
      "merge"
    ],
    "cefr": "B1",
    "frequencyRank": 1900,
    "difficulty": 2,
    "gloss": "合并，融合；（数据、系统）整合",
    "decomposition": [
      {
        "form": "merge",
        "lemma": "mergo",
        "type": "root",
        "lang": "latin",
        "coreImage": "浸入·沉没"
      }
    ],
    "morphemeGloss": "merge-(拉丁动词 mergō 原形，意为 to dip, plunge, sink down into, immerse)：两股水流浸入彼此、边界消失 → 合并、融合；两套数据浸到一起 → 整合",
    "mnemonic": "把两杯不同颜色的墨水倒进同一只玻璃缸，颜色在水里打着旋融成一种——那种“彼此没入、再也分不开”的状态，就是 merge",
    "examples": [
      {
        "en": "The newsroom decided to merge the two regional editions into one weekend paper.",
        "zh": "编辑部决定把两份地方版合并成一份周末报。"
      }
    ],
    "collocations": [
      "merge two files",
      "merge with another company",
      "merge into a single team"
    ],
    "synonyms": [
      "combine",
      "unite",
      "fuse"
    ],
    "antonyms": [
      "split",
      "divide"
    ],
    "cognates": [
      "emerge",
      "emergency",
      "submerge",
      "emergent"
    ],
    "irregularities": [
      "root-teaching-required：merge 是 mergo「浸入·沉没」根 B1 入口——词面即拉丁动词 mergō 原形，把“合并”还原成“两股水浸入彼此、边界消失”，学生由此抓住 merg- 家族“没入”的意象，再进 emerge(浮出水面) / submerge(沉到水下) / emergent(正在浮出的) / emergency(浮出水面的危急时刻) 就有共同抓手。",
      "词源引文：cache 原文 Borrowed from Latin mergō, “to dip; dip in; plunge; sink down into; immerse; overwhelm” —— 英语 merge 直接借自拉丁动词原形，核心即“浸入·沉没”。",
      "用法注记：merge 作及物动词接宾语（merge two files / merge the teams），也可作不及物动词与 with 连用（The two rivers merge downstream）；名词“合并后的新实体”由动词义派生。词面单语素，decomposition 只放 1 个 root 词素。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la|mergō|t=to dip; dip in; plunge; sink down into; immerse; overwhelm}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/merge",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "emerge",
    "surface": "emerge",
    "ipa": {
      "uk": "/ɪˈmɜːd͡ʒ/",
      "us": "/ɪˈmɝd͡ʒ/"
    },
    "pos": "v",
    "rootIds": [
      "merge"
    ],
    "cefr": "B1",
    "frequencyRank": 1300,
    "difficulty": 1,
    "gloss": "浮现，出现；（从困境中）摆脱出来",
    "decomposition": [
      {
        "form": "e",
        "lemma": "ex-（向外·从…出来）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·出水"
      },
      {
        "form": "merg",
        "lemma": "mergo",
        "type": "root",
        "lang": "latin",
        "coreImage": "浸入·沉没"
      },
      {
        "form": "e",
        "lemma": "-er（法语动词原形尾，英语保留末尾 e）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "浮出的动作"
      }
    ],
    "morphemeGloss": "e-(ex- 向外，ex- 在 m 前脱落 x) + merg-(mergō 浸入、沉没) + -e(-er 法语动词原形尾)：从水下没入之处向外出来 → 浮现、出现；从困境里浮出来 → 摆脱出来",
    "mnemonic": "潜水员憋着气沉在湖底找耳环，抬头的一瞬破水而出、水面哗地炸开——从 merg(没入) 里 e(出来) 的那一下，就是 emerge",
    "examples": [
      {
        "en": "A fox will often emerge from the hedge at dusk to hunt along the field edge.",
        "zh": "狐狸常在黄昏时从树篱里钻出来，沿着田边捕猎。"
      }
    ],
    "collocations": [
      "emerge from the water",
      "emerge as a leader",
      "patterns emerge over time"
    ],
    "synonyms": [
      "appear",
      "surface",
      "arise"
    ],
    "antonyms": [
      "submerge",
      "disappear"
    ],
    "cognates": [
      "merge",
      "emergency",
      "submerge",
      "emergent"
    ],
    "irregularities": [
      "root-teaching-required：emerge 是 mergo「浸入·沉没」根 B1 入口——e-(ex- 向外) + merg(浸没) 把“出现”还原成“从没入之处浮出来”，与 submerge(向下入水) 正是一上一下的反向运动，学生由此抓住 merg- 的方向性，再进 merge / emergency / emergent 就有共同抓手。",
      "词源引文：cache 原文 Borrowed from French emerger, from Latin ēmergō “to rise up or out”, from ē- (a variant of ex- “out, forth”) + mergō “to dip, to sink” —— “向外没入处升起”即出现。",
      "词干注记：拉丁 ēmergō 进入英语，前缀 ex- 在 m 前脱落 x，词面保留 e-；末尾 -e 来自法语动词原形 -er 的保留拼写，故拆解 suffix 取 -e 而非 -er。本词是 merg- 家族“向上出水”的方向。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'emerge'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etydate|late 16th century}}. Borrowed from {{bor|en|frm|emerger}}, from {{der|en|la|ēmergō|t=to rise up or out}}, from {{m|la|ē-}} (a variant of {{m|la|ex-||out, forth}}) + {{m|la|mergō|t=to dip, to sink}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/emerge",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "emergency",
    "surface": "emergency",
    "ipa": {
      "uk": "/ɪˈmɜː(ɹ).dʒən.si/",
      "us": "/ɪˈmɝ.d͡ʒən.si/"
    },
    "pos": "n",
    "rootIds": [
      "merge"
    ],
    "cefr": "B1",
    "frequencyRank": 950,
    "difficulty": 1,
    "gloss": "紧急情况，突发事件",
    "decomposition": [
      {
        "form": "e",
        "lemma": "ex-（向外·出）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·出水"
      },
      {
        "form": "merg",
        "lemma": "mergo",
        "type": "root",
        "lang": "latin",
        "coreImage": "浸入·沉没"
      },
      {
        "form": "ency",
        "lemma": "-entia（现在分词抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "浮出水面的危急状态"
      }
    ],
    "morphemeGloss": "e-(ex- 向外) + merg-(ēmergō 浮出的现在分词 emergens 词干 merg-) + -ency(-entia 抽象名词尾)：不得不浮出水面、再也沉不下去的那个危急状态 → 紧急情况、突发事件",
    "mnemonic": "深夜厨房冒烟，你一把拔掉电饭煲插头、抄起灭火毯盖上去——火苗刚探头就被按回去的那几秒钟，就是 emerg(浮出) 的险情，也就是 emergency",
    "examples": [
      {
        "en": "The hospital keeps a two-week supply of medicine in case an emergency disrupts the chain.",
        "zh": "医院储备了两周用量的药品，以防突发事件打断供应。"
      }
    ],
    "collocations": [
      "in an emergency",
      "emergency room",
      "declare a state of emergency"
    ],
    "synonyms": [
      "crisis",
      "urgency",
      "exigency"
    ],
    "antonyms": [
      "routine"
    ],
    "cognates": [
      "merge",
      "emerge",
      "submerge",
      "emergent"
    ],
    "irregularities": [
      "root-teaching-required：emergency 是 mergo「浸入·沉没」根 B1 入口——e-(向外) + merg(浮出的分词词干) + -ency(-entia 抽象名词) 把“紧急情况”还原成“浮出水面的危急时刻”，与 emerge 同构（动词对名词），学生由此一次拿下 emerge 的名词形态，再进 emergent / merge / submerge 就有共同抓手。",
      "词源引文：cache 原文 Borrowed from Late Latin emergentia, from emergens, present participle of emergo “to emerge, arise, come forth”, equivalent to emergent + -cy (or emerge + -ency); doublet of emergence —— emergency 与 emergence 为同源双式词。",
      "多义注记：emergency 还指“急诊室”（emergency room，口语 ER），由“紧急情况”引申为处理紧急情况的科室；与 emerge(动词 浮现) 同根异品。词面 e+merg+ency 共 9 字母，root 词素取 merg-，不重复计入 emerge。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'emergency'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=urgent situation|:bor|la:emergens<id:emerging>}}\nBorrowed from {{bor|en|la-med|emergentia}}, from {{der|en|la|emergens}}, present participle of {{m|la|emergo|t=to emerge, arise, come forth}}, equivalent to {{suffix|en|emergent|cy}} or {{suffix|en|emerge|ency}}. {{doublet|en|emergence}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/emergency",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "submerge",
    "surface": "submerge",
    "ipa": {
      "uk": "/səbˈmɜːd͡ʒ/",
      "us": "/səbˈmɝd͡ʒ/"
    },
    "pos": "v",
    "rootIds": [
      "merge"
    ],
    "cefr": "B2",
    "frequencyRank": 7600,
    "difficulty": 2,
    "gloss": "淹没，使浸没；（喻）完全压倒",
    "decomposition": [
      {
        "form": "sub",
        "lemma": "sub-（在…之下）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向下·水下"
      },
      {
        "form": "merge",
        "lemma": "mergo",
        "type": "root",
        "lang": "latin",
        "coreImage": "浸入·沉没"
      }
    ],
    "morphemeGloss": "sub-(sub- 在…之下) + merge(mergō 浸入、沉没)：往水面之下没进去 → 淹没、使浸没；被琐事压到水面之下 → 完全压倒",
    "mnemonic": "暴雨后河水漫过堤坝，整片向日葵田只剩最顶端的花盘还露在水上——被水 sub(从下往上) 盖住、merge(没入) 的那一刻，就是 submerge",
    "examples": [
      {
        "en": "Spring meltwater will submerge the lower trail until the creek drops back to its banks.",
        "zh": "春季融雪会让下游那段步道一直淹在水里，直到溪水退回河岸。"
      }
    ],
    "collocations": [
      "submerge in water",
      "submerge the vegetables",
      "feel submerged in work"
    ],
    "synonyms": [
      "flood",
      "immerse",
      "inundate"
    ],
    "antonyms": [
      "emerge",
      "surface"
    ],
    "cognates": [
      "merge",
      "emerge",
      "emergency",
      "emergent"
    ],
    "irregularities": [
      "root-teaching-required：submerge 是 mergo「浸入·沉没」根 B2 入口——sub-(在…之下) + merge(浸入) 把“淹没”还原成“往水面之下没进去”，与 emerge(e- 向外 + merg 向上出水) 正好一上一下，学生由此抓住 merg- 的方向性，再进 merge / emergency / emergent 就有共同抓手。",
      "词源引文：cache 原文 Borrowed from Latin submergere, from sub- “under” + mergere “to plunge”; surfact “sub- + merge” —— “在下面浸入”即淹没；cache 还标注了人们把它看作 sub + merge 的表层再切分。",
      "用法注记：submerge 本义是物理淹没（河水淹没步道），也可比喻被工作、情绪“没顶”（feel submerged in work）；派生有 submersible(可下潜的)、submersion(浸没)。例句取不及物“被淹没”义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'submerge'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|la|submergere}}, from {{m|la|sub||under}} + {{m|la|mergere||to plunge}}. {{surf|en|sub-|merge}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/submerge",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "emergent",
    "surface": "emergent",
    "ipa": {
      "uk": "/ɪˈmɜːd͡ʒənt/",
      "us": "/ɪˈmɝd͡ʒənt/"
    },
    "pos": "adj",
    "rootIds": [
      "merge"
    ],
    "cefr": "C1",
    "frequencyRank": 6200,
    "difficulty": 2,
    "gloss": "新兴的，刚出现的；应急的（医疗义）",
    "decomposition": [
      {
        "form": "e",
        "lemma": "ex-（向外·出）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·出水"
      },
      {
        "form": "merg",
        "lemma": "mergo",
        "type": "root",
        "lang": "latin",
        "coreImage": "浸入·沉没"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在浮出的"
      }
    ],
    "morphemeGloss": "e-(ex- 向外) + merg-(ēmergō 浮出的现在分词词干 emerg-) + -ent(-ēns 现在分词形容词)：正在从水面之下浮出来的 → 新兴的、刚出现的；医疗语境“处理突发状况的” → 应急的",
    "mnemonic": "清晨的湖面先是冒出一串气泡，接着一个湿漉漉的头盔破水而出——头盔还在往上、没完全露出的那一刻，就是 emergent：正在浮出的",
    "examples": [
      {
        "en": "Analysts watched three emergent markets for signs that consumer spending was recovering.",
        "zh": "分析师盯着三个新兴市场，寻找消费支出回暖的迹象。"
      }
    ],
    "collocations": [
      "emergent technologies",
      "emergent economies",
      "emergent leadership"
    ],
    "synonyms": [
      "rising",
      "developing",
      "nascent"
    ],
    "antonyms": [
      "established",
      "mature"
    ],
    "cognates": [
      "merge",
      "emerge",
      "emergency",
      "submerge"
    ],
    "irregularities": [
      "词源引文：cache 原文 From Latin ēmergēns, present participle of ēmergō; “The medical sense is a back-formation from emergency” —— 形容词“新兴的”走分词 ēmergēns 一支，医疗“应急的”义则是从 emergency 逆构而来。",
      "术语边界：emergent 作“新兴的、刚出现的”是社科、商科常用（emergent economies / emergent technologies）；“涌现的”是复杂系统术语（emergent properties 涌现属性），指整体表现出各部分没有的新性质，本卡 gloss 取前一主义。",
      "构词注记：e + merg + ent 共 8 字母，与 emerge 仅差词尾 -ent/-e；root 词素统一取 merg-、lemma 回指 mergo。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'emergent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|ēmergēns}}, present participle of {{m|la|ēmergō}}. The medical sense is a {{back-formation|en|emergency|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/emergent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "baritone",
    "surface": "baritone",
    "ipa": {
      "uk": "/ˈbæɹ.ɪ.təʊn/",
      "us": "/ˈbæɹ.ɪ.toʊn/"
    },
    "pos": "n",
    "rootIds": [
      "bar"
    ],
    "cefr": "B2",
    "frequencyRank": 14500,
    "difficulty": 2,
    "gloss": "男中音；男中音歌手",
    "decomposition": [
      {
        "form": "bari",
        "lemma": "βαρύς / βάρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "重压·秤砣"
      },
      {
        "form": "tone",
        "lemma": "τόνος（音调）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "沉重厚实的音"
      }
    ],
    "morphemeGloss": "bari-(βαρύς heavy「重的」) + -tone(τόνος tone「音调」，经意大利语 baritono)：音调低而厚重的声音 → 男中音、男中音歌手",
    "mnemonic": "合唱排练时指挥让男高音退一步、贝斯往前半步，站在中间那个嗓音既压得住全场又唱得出旋律的人——音色 bari(重) 的 ton(音)，就是 baritone",
    "examples": [
      {
        "en": "The concert ended with a baritone singing a folk ballad without any accompaniment.",
        "zh": "音乐会以一位男中音无伴奏演唱民谣收尾。"
      }
    ],
    "collocations": [
      "a rich baritone voice",
      "sing baritone",
      "baritone saxophone"
    ],
    "synonyms": [
      "barytone",
      "bass-baritone"
    ],
    "cognates": [
      "barometer",
      "bariatric",
      "baryon",
      "barometric"
    ],
    "irregularities": [
      "root-teaching-required：baritone 是 βαρύς/βάρος「重·压力」根 B2 入口——bari-(βαρύς heavy) + -tone(τόνος tone) 把“男中音”还原成“厚重低沉的音”，学生由此抓住 bari- = 重的意象，再进 barometer(量重→气压计) / bariatric(治重→减肥医学) / baryon(重粒子) / barometric(测压的) 就有共同抓手。",
      "词源引文：cache 原文 From Italian baritono, from Greek βαρύτονος, from βαρύς “heavy” + τόνος “tone”; doublet of baryton, barytone —— “重音”即男中音，异体拼写 baryton/barytone 为同源双式词，故 synonyms 列 barytone。",
      "术语边界：baritone 指介于 tenor(男高音) 与 bass(男低音) 之间的男声声部，也指该声部歌手；baritone saxophone(中音萨克斯) 是爵士乐队常见乐器，此处 baritone 只取“中低音区”义，不改台账 pos=n。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'baritone'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|it|baritono}}, from {{der|en|grc|βαρύτονος}}, from {{m|grc|βαρύς||heavy}} + {{m|grc|τόνος||tone}}. {{doublet|en|baryton|barytone}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/baritone",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "barometer",
    "surface": "barometer",
    "ipa": {
      "uk": "/bəˈɹɒm.ɪ.tə(ɹ)/",
      "us": "/bəˈɹɑ.mə.tɚ/"
    },
    "pos": "n",
    "rootIds": [
      "bar"
    ],
    "cefr": "B2",
    "frequencyRank": 13800,
    "difficulty": 2,
    "gloss": "气压计，晴雨表",
    "decomposition": [
      {
        "form": "baro",
        "lemma": "βαρύς / βάρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "重压·秤砣"
      },
      {
        "form": "meter",
        "lemma": "μέτρον（测量仪器）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "量重的仪器"
      }
    ],
    "morphemeGloss": "baro-(βάρος weight「重量·压力」的结合形) + -meter(μέτρον measure「测量仪器」)：量空气重量（压力）的仪器 → 气压计、晴雨表",
    "mnemonic": "出门前祖父总要看一眼壁炉上方那只圆盘——指针往上爬，他说“要变天”，往下掉，他说“放晴”；那只替天量 bari(重) 的 meter(表)，就是 barometer",
    "examples": [
      {
        "en": "The barometer fell sharply overnight, so the crew reefed the sails before dawn.",
        "zh": "气压计一夜之间急剧下降，船员们在黎明前就收小了风帆。"
      }
    ],
    "collocations": [
      "a mercury barometer",
      "barometer reading",
      "economic barometer"
    ],
    "synonyms": [
      "pressure gauge",
      "weather glass"
    ],
    "cognates": [
      "baritone",
      "bariatric",
      "baryon",
      "barometric"
    ],
    "irregularities": [
      "root-teaching-required：barometer 是 βαρύς/βάρος「重·压力」根 B2 入口——baro-(βάρος 重量·气压) + -meter(μέτρον 测量仪) 把“气压计”还原成“量空气重量的仪器”，学生由此看到 baro- 在现代英语里就是“气压”，再进 barometric(气压的) / bariatric / baryon 就有共同抓手。",
      "词源引文：cache 原文 From the affixation baro- + -meter; coined in 1665 by Robert Boyle as a name for the instrument invented by Torricelli some 20 years earlier —— cache 同时给出 PIE *gʷreh₂- 词根标注，bar- 与 grav- 同出“重”义源头。",
      "多义注记：barometer 本义是气象仪器（mercury barometer 水银气压计），引申为“晴雨表、风向标”，用来比喻衡量某种社会情绪的指标（an economic barometer）；其形容词形是 barometric。教学边界：本根 bar- 是希腊重量义，与日常名词 bar（柜台·吧台）拼写相同但不按本根口径处理。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'barometer'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*gʷreh₂-}}\n{{dercat|en|grc}}\nFrom {{af|en|baro-|-meter}}. Coined in 1665 by {{w|Robert Boyle}} as a name for the instrument invented by {{w|Evangelista Torricelli|Torricelli}} some 20 years earlier; soon thereafter borrowed from English into various languages.",
      "sourceUrl": "https://en.wiktionary.org/wiki/barometer",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "bariatric",
    "surface": "bariatric",
    "ipa": {
      "uk": "/ˌbæɹiˈætɹɪk/",
      "us": "/ˌbæɹiˈætɹɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "bar"
    ],
    "cefr": "C2",
    "frequencyRank": 42000,
    "difficulty": 3,
    "gloss": "（医学）肥胖症治疗的，减肥医学的",
    "decomposition": [
      {
        "form": "bari",
        "lemma": "βαρύς / βάρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "重压·秤砣"
      },
      {
        "form": "atric",
        "lemma": "ἰατρός + -ic（治疗医的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "治重的医"
      }
    ],
    "morphemeGloss": "bari-(βαρύς heavy「重」，指体重超重) + -atric(ἰατρός physician「医生」+ -ic)：处理“体重过重”的医学 → 肥胖症治疗的、减肥医学的",
    "mnemonic": "体检报告上体重一栏被医生圈了两圈，接着他没开药，而是把一张 bari(重) + iatric(医) 的转诊单递给你——去看肥胖门诊，就是 bariatric",
    "examples": [
      {
        "en": "After years of failed diets, she finally qualified for bariatric surgery at the teaching hospital.",
        "zh": "节食多年屡屡失败后，她终于在教学医院获得了接受减肥手术的资格。"
      }
    ],
    "collocations": [
      "bariatric surgery",
      "bariatric medicine",
      "a bariatric clinic"
    ],
    "synonyms": [
      "obesity-treating",
      "anti-obesity"
    ],
    "cognates": [
      "baritone",
      "barometer",
      "baryon",
      "barometric"
    ],
    "irregularities": [
      "词源引文：cache 原文 From Greek βαρύς “heavy” + ἰατρός “doctor” + -ic; cache 另标 PIE *gʷreh₂- 词根 —— “治重之医”即减肥医学。",
      "术语边界：bariatric 是专业医学术语，专指超重与肥胖的病因、预防和治疗（bariatric surgery 减肥手术包括胃旁路、袖状胃切除等）；它不是日常的“重”，而是临床意义上的体重管理，比 overweight / obese 的日常说法更技术化，教学按台账 C2 层级处理。",
      "构词注记：bari-(βαρύς) + -atric(ἰατρός「医生」的结合形，与 pediatric(儿科的)、psychiatric(精神病学的) 的 -iatric 同尾)——看到 -iatric 就知道“跟某科医生有关”，看到 bari- 就知道“跟体重有关”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bariatric'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*gʷreh₂-}}\nFrom {{bor|en|grc|βαρύς|t=heavy}} + {{m|grc|ἰατρός|t=doctor}} + {{m|en|-ic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/bariatric",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "baryon",
    "surface": "baryon",
    "ipa": {
      "uk": "/ˈbɛəɹiɒn/",
      "us": "/ˈbæɹiɒn/"
    },
    "pos": "n",
    "rootIds": [
      "bar"
    ],
    "cefr": "C2",
    "frequencyRank": 48000,
    "difficulty": 3,
    "gloss": "重子（粒子物理：由三个夸克构成的强子）",
    "decomposition": [
      {
        "form": "bary",
        "lemma": "βαρύς / βάρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "重压·秤砣"
      },
      {
        "form": "on",
        "lemma": "-on（粒子·量子名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "重的粒子"
      }
    ],
    "morphemeGloss": "bary-(βαρύς heavy「重」的结合形 bary-) + -on(基本粒子名词尾)：质量“重”的基本粒子 → 重子",
    "mnemonic": "物理课上老师把粒子分成三筐：最轻的 lepton(轻子)、不轻不重的 meson(介子)、最沉的 baryon(重子)——名字就是秤上的读数，bary(重) + on(粒子)",
    "examples": [
      {
        "en": "The proton is the lightest baryon, which is why it survives inside ordinary atoms.",
        "zh": "质子是最轻的重子，正因如此它才能稳定存在于普通原子中。"
      }
    ],
    "collocations": [
      "baryon number",
      "baryon asymmetry",
      "baryon decuplet"
    ],
    "synonyms": [
      "hadron",
      "nucleon"
    ],
    "cognates": [
      "baritone",
      "barometer",
      "bariatric",
      "barometric"
    ],
    "irregularities": [
      "词源引文：cache 原文 Equivalent to the confix baryo- + -on (“particle or quantum”); coined in 1953 by physicist Abraham Pais —— “重粒子”即重子，命名直接取“重”。",
      "术语边界：baryon 是强子(hadron)的一类，由三个夸克组成，包括质子、中子(合称 nucleon 核子)与超子；与之相对 meson(介子)由一正一反两个夸克构成、lepton(轻子)不参与强相互作用。synonyms 字段列 hadron / nucleon 为相邻分类词（上位与下位），教学按“重子 ⊂ 强子、核子 ⊂ 重子”的层级讲，不作严格同义处理。",
      "拼写注记：bary- 中的 y 来自 βαρύς 的 -υ，-on 是希腊粒子名词尾（proton 质子、neutron 中子、electron 电子同尾）；词面 bary + on 共 6 字母。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'baryon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:af|grc:βαρύς<t:heavy>|-on<id:particle or quantum>|tree=1|text=+}} {{coin|en|Abraham Pais|nat=Dutch-American|occ=physicist|in=1953}}. Equivalent to {{confix|en|baryo|on}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/baryon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "barometric",
    "surface": "barometric",
    "ipa": {
      "uk": "/ˌbæɹəˈmɛtɹɪk/",
      "us": "/ˌbæɹəˈmɛtɹɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "bar"
    ],
    "cefr": "C1",
    "frequencyRank": 36000,
    "difficulty": 2,
    "gloss": "气压的，气压计的",
    "decomposition": [
      {
        "form": "baro",
        "lemma": "βαρύς / βάρος",
        "type": "root",
        "lang": "greek",
        "coreImage": "重压·秤砣"
      },
      {
        "form": "metric",
        "lemma": "-μετρικός（测量的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "量重的"
      }
    ],
    "morphemeGloss": "baro-(βάρος weight「重量·压力」) + -metric(-μετρικός「测量的」，来自 μέτρον)：与气压测量相关的 → 气压的、气压计的",
    "mnemonic": "飞行员起飞前低头核对仪表，嘴里念着“barometric pressure 一千零十三”——那个跟气压读数绑在一起的形容词，就是 baro(重压) + metric(测量的)",
    "examples": [
      {
        "en": "Sudden changes in barometric pressure often trigger headaches in mountain climbers.",
        "zh": "气压的骤然变化常会诱发登山者的头痛。"
      }
    ],
    "collocations": [
      "barometric pressure",
      "barometric readings",
      "barometric altitude"
    ],
    "synonyms": [
      "atmospheric",
      "pressure-related"
    ],
    "cognates": [
      "baritone",
      "barometer",
      "bariatric",
      "baryon"
    ],
    "irregularities": [
      "词源引文：cache 原文 barometric = the affixation baro- + -metric —— baro- 即 βαρύς/βάρος 的结合形，-metric 来自 μέτρον “测量”，“测气压的”即气压的。",
      "术语边界：barometric pressure(气压) 是气象、航空核心指标，barometric altitude 指按气压推算的飞行高度；它与 barometer(仪器)、barometry(测量行为) 构成 n(仪器) / adj(读数的) / 行为名 三级，学生按“仪器—读数—读数的”链条记。",
      "形近辨析：barometric 与 baritone 同以 bari/baro- 起头但义分两向——前者通“气压”，后者通“重音”；教学以 -metric(测量的) vs -tone(音调) 的词尾分家。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'barometric'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|baro-|-metric|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/barometric",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "method",
    "surface": "method",
    "ipa": {
      "uk": "/ˈmɛθəd/",
      "us": "/ˈmɛtət/"
    },
    "pos": "n",
    "rootIds": [
      "hod"
    ],
    "cefr": "A2",
    "frequencyRank": 210,
    "difficulty": 1,
    "gloss": "方法，办法",
    "decomposition": [
      {
        "form": "meth",
        "lemma": "μετά（随…之后·循迹追踪）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "循着…走"
      },
      {
        "form": "od",
        "lemma": "ὁδός",
        "type": "root",
        "lang": "greek",
        "coreImage": "道路·行程"
      }
    ],
    "morphemeGloss": "meth-(μετά after「随…之后、循迹追踪」，与 ὁδός 组合时 τ 弱化) + od-(ὁδός way「道路」)：循着一条路往前走 → 方法、办法",
    "mnemonic": "第一次去山里的民宿，主人发来一张手绘路线图：先沿溪流，再过石桥，最后数到第七棵松树左转——照着这条 od(路) meth(循迹) 走，你就有 method 了",
    "examples": [
      {
        "en": "The lab adopted a new method for counting plankton that cut the work in half.",
        "zh": "实验室采用了一种数浮游生物的新方法，工作量减少了一半。"
      }
    ],
    "collocations": [
      "a reliable method",
      "the scientific method",
      "a method of payment"
    ],
    "synonyms": [
      "approach",
      "technique",
      "procedure"
    ],
    "cognates": [
      "methodology",
      "episode",
      "cathode",
      "period"
    ],
    "irregularities": [
      "root-teaching-required：method 是 ὁδός「道路·行程」根 A2 入口——meth-(μετά 循迹) + od-(ὁδός 道路) 把“方法”还原成“循着一条路走”，学生由此抓住 hod-/od- 的核心意象“路”，再进 methodology(关于方法的学问) / episode(走入其间→插曲) / period(绕行一周→周期) / cathode(下行之路→阴极) 就有共同抓手。",
      "词源引文：cache 原文 Borrowed from French méthode, from Latin methodus, from Greek μέθοδος; surfact “met- + hod-”, see also -ode and hodo- —— μέθοδος 即 μετά “循迹” + ὁδός “路”，“循路而行”就是方法。",
      "多义注记：method 作名词既指具体办法（a method of payment 支付方式），也指成体系的做法（the scientific method 科学方法）；cache 用法注记它后接 of / to / for 引出目的。教学边界：本根 hod- 是希腊“路”，与 method 词面的 meth- 前缀分家，root 词素只算 od-。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'method'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{etymon|en|:bor|frm:methode|tree=1}}\n{{root|en|ine-pro|*sed-}}\nFrom {{bor|en|frm|methode}}, from {{der|en|la|methodus}}, from {{der|en|grc|μέθοδος}}. {{surf|en|met-|-hod}}. See also [[-ode]] and [[hodo-]].\n\n====Noun====\n{{en-noun|~}}\n\n# {{lb|en|countable}} A [[process]] by which a [[task]] is [[completed]]; a way of doing something (followed by the [[adposition]] [[of]], [[to]] or [[for]] before the purpose of the process).\n#: {{ux|en|If one '''method''' doesn't work, you should ask a friend to help you.}}\n#* {{RQ:Maxwell Mirror and the Lamp|chapter=3|passage=He at once secured attention by his informal '''method''', and when presently the coughing of Jarvis {{...}} interrupted the sermon, he altogether captivated his audience with a remark about cough lozenges being cheap and easily procurable.}}\n#* {{quote-journal|en|year=2013|month=May-June|author=[http://www.americanscientist.org/authors/detail/william-e-conner-1 William E. Conner]|title=An Acoustic Arms Race|url=http://www.americanscientist.org/issues/feature/2013/3/an-acoustic-arms-race|volume=101|issue=3|page=206–7|magazine=w:American Scientist|passage=Many insects probably use this strategy, which is a close analogy to crypsis in the visible world—camouflage and other '''methods''' for blending into one’s visual background.|accessdate=2 July 2013|archiveurl=https://web.archive.org/web/20130717135348/http://www.americanscientist.org/issues/feature/2013/3/an-acoustic-arms-race|archivedate=17 July 2013}}\n# {{lb|en|uncountable}} [[systematicity|Systematicity]], [[methodicalness]], [[intentionality]], [[order]].\n#* {{RQ:Shakespeare Hamlet|act=II|scene=ii|page=261|column=2|passage=Though this be madneſſe, / Yet there is '''Method''' in 't: {{...}}}}\n#* {{quote-journal|en|date=06 Dec 80|volume=8|number=20|journal=Gay Community News|page=14|title=Mousie Mousie Wildflower (personal advertisement)|text=There's '''method''' in the universe.<br>We're lucky that things aren't worse.}}\n# {{lb|en|acting|often \"the method\"}} A technique for [[acting]] based on the ideas articulated by {{w|Konstantin Stanislavski}} and focusing on authentically experiencing the inner life of the character being portrayed.\n#: {{syn|en|method acting}}\n#* {{quote-book|en|author=w:Kenneth Branagh|title=Beginning|year=1989|publisher=Chatto & Windus|location=London |pageurl=https://archive.org/details/beginning0000bran_q0a2/page/64/mode/1up|page=64|isbn=978-0-7011-3388-7|passage=In this case, the application of the famous '''method''' was a little shaky. To be fair, the director was dealing with a pretty stroppy cast.}}\n# {{senseid|en|object-oriented programming}} {{lb|en|object-oriented}} A [[subroutine]] or [[function]] belonging to a [[class]] or [[object]].\n#: {{syn|en|member function}}\n#* {{quote-book|en|author=David A. Black; David Heinemeier Hansson|title=Ruby for Rails: Ruby Techniques for Rails Developers|year=2006|publisher=Manning|pageurl=https://books.google.com/books?id=ot_AYAVwokkC&q=%22call+the+method%22&dq=%22call+the+method%22&hl=en&cd=6&source=gbs_api|isbn=978-1-932394-69-6|page=101|passage=When you call the '''method''', you provide values corresponding to these variables in your method call.}}\n# {{lb|en|slang}} [[marijuana|Marijuana]].\n#: {{syn|en|Thesaurus:marijuana}}\n# {{lb|en|dated}} An [[instruction]] [[book]] systematically arranged.\n\n=====Hyponyms=====\n{{col4|en|title=process by which a task is completed\n|Abbott's method|chain-ladder method|doomsday method|Fowler's method|Wiener-Hopf method\n|Buteyko method\n|dialectical method\n|Feldenkrais Method|Charmat method\n|Gutmann method\n|Socratic method\n|comparative method|Cecchetti method|Copeland's method|Schulze method\n|historical method|loverboy method|time-domain electromagnetic method\n|methodical\n|methodology\n|scholarly method|elenctic method|pure virtual method|waterfall method\n|scientific method\n|philosophical method\n}}\n{{col4|en|title=programming, object-oriented: subroutine or function of a class or object\n|accessor method\n|convenience method\n|generator method|4-7-8 method|Sabouraud's method\n|getter method\n|mutator method|Hungarian method\n|setter method|Cornell method|middle-square method|midsquares method|Solid Snake method\n|virtual method|Carius halogen method|Knaus-Ogino method\n|Blissard's symbolic method|branch current method|Castigliano's method|Chorleywood method|d'Hondt method|Debye-Scherrer method|Duckworth-Lewis-Stern method|grid method|Hardy-Littlewood circle method|Hartree-Fock method|Lee-Kesler method|Nissl method|Tomatis method|Westergren method|Yuzpe method|abstract method\n|access method|psychoprophylactic method|zero method\n|annihilator method\n|barrier method|sexual method|Baconian method|Dioise method|ellipsoid method\n|Bates method\n|bisection method\n|calendar method\n|cascade method\n|Cash-Karp method\n|chakravala method\n|combinatorial method\n|concrete method\n|Condorcet method\n|Coppersmith method\n|Coppersmith's method\n|Cseh method\n|Czochralski method\n|Dayi method\n|D'Hondt method\n|Dodgson's method\n|Dormand-Prince method\n|Duckworth-Lewis method\n|Durand-Kerner method\n|Eisenhower method\n|erotematic method\n|Euler method\n|Euler's method\n|factory method pattern\n}}\n\n=====Derived terms=====\n{{col4|en|title=other derived terms (unsorted - many may be hyponyms too\n|Ferber method\n|final method\n|fluorine method\n|Freiburg method\n|Fridrich method\n|Gauss-Seidel method\n|Golgi's method\n|Gram's method\n|gray rock method\n|grey rock method\n|Halley's method\n|Heun's method\n|Horner's method\n|Householder's method\n|input method\n|input method editor\n|intermethod\n|Jefferson method\n|Joback method\n|Kjeldahl method\n|Korotkoff method\n|Kumon method\n|Kyropoulos method\n|lattice Boltzmann method\n|lumen method\n|macromethod\n|Martindale method\n|metamethod\n|method actor\n|method in the madness\n|Methodism\n|methodism\n|Methodist\n|methodist\n|methodization\n|methodize\n|methodless\n|method of indivisibles\n|method of loci\n|method of Weierstrass\n|methodolatry\n|methodologist\n|method overloading\n|method to one's madness\n|micromethod\n|monomethod\n|Monte Carlo method\n|multimethod\n|my very easy method just speeds up naming planets\n|Newton-Raphson method\n|Newton's method\n|plus-minus method\n|remote method invocation\n|rhythm method\n|Runge-Kutta method\n|Schwarzschild method\n|Schwarzschild's method\n|secant method\n|Solid Snake method\n|submethod\n|summability method\n|summation method\n|supermethod\n|Tabata method\n|Taguchi method\n|Tanzalin method\n|template method\n|template method pattern\n|test-retest method\n|Tukey's method\n|unmethod\n|Vaganova method\n|word method\n|Ziehl-Neelsen method\n|Ziehl-Neelsen's method\n}}\n\n=====Related terms=====\n{{col3|en\n|[[methodic]], [[methodical]] → [[methodically]]\n|Methodius\n|[[methodology]], [[methodological]] ([[methodologic]])\n}}\n\n=====Translations=====\n{{trans-top|process by which a task is completed}}\n* Afrikaans: {{t+|af|metode}}\n* Albanian: {{t+|sq|metodë|f}}\n* Arabic: {{t+|ar|طَرِيقَة|f}}, {{t|ar|مِنْهَج|m}}, {{t|ar|أُسْلُوب|m}}, {{t|ar|طَرْز|m}}\n* Armenian: {{t+|hy|եղանակ}}, {{t+|hy|մեթոդ}}, {{t+|hy|միջոց}}, {{t+|hy|կերպ}}\n* Asturian: {{t|ast|métodu|m}}\n* Azerbaijani: {{t+|az|üsul}}, {{t|az|metod}}\n* Bashkir: {{t|ba|ысул}}\n* Basque: {{t|eu|metodo}}\n* Belarusian: {{t|be|ме́тад|m}}, {{t|be|мэ́тад|m}}, {{t|be|спо́саб|m}}, {{t|be|прыём|m}}\n* Bengali: {{t+|bn|পদ্ধতি}}, {{t+|bn|প্রণালী}}\n* Bhojpuri: {{t|bho|विधि}}\n* Bulgarian: {{t+|bg|ме́тод|m}}, {{t+|bg|на́чин|m}}\n* Burmese: {{t+|my|နည်း}}, {{t+|my|နိဿယ}}, {{t+|my|နည်းစနစ်}}, {{t+|my|လုပ်နည်း}}\n* Catalan: {{t+|ca|mètode|m}}\n* Chinese:\n*: Cantonese: {{t|yue|方法}}, {{t|yue|方式}}\n*: Hokkien: {{t+|nan-hbl|方法|tr=hong-hoat}}, {{t+|nan-hbl|方式|tr=hong-sek}}\n*: Mandarin: {{t+|cmn|方法}}, {{t+|cmn|方式}}\n*: Wu: {{t|wuu|方法}}, {{t|wuu|方式}}\n* Czech: {{t+|cs|metoda|f}}, {{t+|cs|způsob|m}}\n* Danish: {{t|da|metode|c}}\n* Dutch: {{t+|nl|methode|f}}\n* Esperanto: {{t+|eo|metodo}}\n* Estonian: {{t|et|meetod}}, {{t+|et|viis}}\n* Finnish: {{t+|fi|menetelmä}}, {{t+|fi|metodi}}\n* French: {{t+|fr|méthode|f}}, {{t+|fr|manière|f}}\n* Galician: {{t+|gl|método|m}}\n* Georgian: {{t|ka|ხერხი}}, {{t+|ka|მეთოდი}}\n* German: {{t+|de|Art und Weise|f}}, {{t+|de|Methode|f}}, {{t+|de|Verfahren|n}}\n* Greek: {{t+|el|μέθοδος|f}}\n*: Ancient Greek: {{t|grc|μέθοδος|f}}\n* Hebrew: {{t+|he|מֶתוֹדָה|f|tr=metóda}}, {{t+|he|שיטה|f|tr=shitá}}\n* Hindi: {{t+|hi|विधि|f}}, {{t+|hi|तरीक़ा|m}}, {{t+|hi|तरह|f}}, {{t+|hi|रीति|f}}, {{t+|hi|पद्धति|f}}, {{t+|hi|ढंग|m}}, {{t+|hi|प्रणाली|f}}, {{t+|hi|शेवा|m}}\n* Hungarian: {{t+|hu|módszer}}, {{t+|hu|eljárás}}, {{t+|hu|metódus}}, {{t+|hu|mód}}, {{t+|hu|módozat}}\n* Icelandic: {{t+|is|aðferð|f}}, {{t+|is|háttur|m}}, {{t|is|skipulag|n}}\n* Indonesian: {{t+|id|metode}}\n* Irish: {{t|ga|slí|f}}\n* Italian: {{t+|it|metodo|m}}, {{t+|it|maniera|f}}\n* Japanese: {{t+|ja|方法|tr=ほうほう, hōhō}}, {{t+|ja|方式|tr=ほうしき, hōshiki}}\n* Kazakh: {{t|kk|әдіс}}, {{t|kk|ғилаж}}\n* Khmer: {{t+|km|ពិធី}}, {{t+|km|វិធី}}\n* Korean: {{t+|ko|방법(方法)}}, {{t+|ko|방식(方式)}}\n* Kurdish:\n*: Northern Kurdish: {{t|kmr|rebaz|f}}, {{t+|kmr|metod}}, {{t+|kmr|awa}}\n* Kyrgyz: {{t+|ky|усул}}, {{t+|ky|ыкма}}, {{t|ky|метод}}\n* Lao: {{t+|lo|ວິທີ}}\n* Latin: {{t+|la|via}}, {{t+|la|methodus|f}}, {{t|la|disciplina|f}}\n* Latvian: {{t|lv|metode|f}}\n* Lithuanian: {{t+|lt|metodas|m}}\n* Lü: {{t|khb|ᦞᦲᧉᦌᦱ}}\n* Macedonian: {{t|mk|метод|m}}, {{t|mk|мето́да|f}}, {{t|mk|начин|m}}\n* Malay: {{t|ms|kaedah}}, {{t|ms|metode}}, {{t+|ms|manhaj}}\n* Māori: {{t|mi|pēheatanga}}, {{t|mi|pēwheatanga}}, {{t|mi|aratuka}}\n* Marathi: {{t|mr|पद्धत|f}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|арга}}\n* Norwegian:\n*: Bokmål: {{t+|nb|metode|m}}\n*: Nynorsk: {{t|nn|metode|m}}\n* Occitan: {{t+|oc|metòde|m}}\n* Pali: {{t|pi|vidhi|m}}\n* Pashto: {{t+|ps|طريقه|f|tr=tariqá}}, {{t+|ps|مېتود|m|tr=metód}}, {{t+|ps|روش|m|tr=rawéš}}, {{t|ps|طرز|m|tr=tarz}}, {{t|ps|شيوه|f|tr=šiwá}}, {{t+|ps|اسلوب|m|tr=oslúb}}, {{t+|ps|نول|m|tr=nol}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|مِتُد}}, {{t|fa-ira|رَوِش}}, {{t|fa-ira|شیوِه}}, {{t|fa-ira|طَریقِه}}, {{t|fa-ira|اُسْلوب}}, {{t+|fa-ira|راه}}, {{t|fa-ira|طَریق}}, {{t|fa-ira|طَرْز}}\n* Plautdietsch: {{t|pdt|Wies|f}}\n* Polish: {{t+|pl|metoda|f}}, {{t+|pl|sposób|m}}\n* Portuguese: {{t+|pt|método|m}}\n* Romanian: {{t+|ro|metodă|f}}\n* Russian: {{t+|ru|ме́тод|m}}, {{t+|ru|спо́соб|m}}, {{t+|ru|приём|m}}, {{t+|ru|мето́да|f}} {{qualifier|dated}}\n* Rwanda-Rundi:\n*: Kinyarwanda: {{t|rw|ukuntu|c15}}\n* Sanskrit: {{t+|sa|मार्ग|m}}, {{t+|sa|विधि|m}}\n* Scottish Gaelic: {{t|gd|cor|m}}, {{t|gd|modh|m|f}}, {{t|gd|dòigh|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|мето́да|f}}, {{t|sh|метод|m}}, {{t|sh|на́чин|m}}\n*: Latin: {{t+|sh|metóda|f}}, {{t|sh|metod|m}}, {{t+|sh|náčin|m}}\n* Slovak: {{t|sk|metóda|f}}, {{t+|sk|spôsob|m}}\n* Slovene: {{t|sl|metoda|f}}, {{t|sl|način|m}}\n* Spanish: {{t+|es|método|m}}\n* Swedish: {{t+|sv|metod|c}}, {{t+|sv|tillvägagångssätt|n}}, {{t|sv|åtgärd}}, {{t|sv|tillvägagång}}\n* Tagalog: {{t|tl|pamamaraan}}\n* Tajik: {{t|tg|усул}}, {{t|tg|тарз}}, {{t|tg|тариқ}}, {{t|tg|метод}}, {{t|tg|равиш}}, {{t|tg|шива}}, {{t|tg|тариқа}}, {{t+|tg|услуб}}\n* Tamil: {{t+|ta|முறைமை}}, {{t+|ta|முறை}}\n* Tatar: {{t+|tt|ысул}}\n* Telugu: {{t+|te|పద్ధతి}}\n* Thai: {{t+|th|วิธี}}\n* Tocharian B: {{t|txb|upacār}}\n* Turkish: {{t+|tr|yöntem}}, {{t+|tr|usul}}, {{t+|tr|metod}}, {{t+|tr|tarz}}\n*: Ottoman Turkish: {{t|ota|چیغیر|tr=çığır}}\n* Turkmen: {{t|tk|usul}}, {{t|tk|metod}}\n* Tuvan: {{t|tyv|арга}}\n* Ukrainian: {{t+|uk|ме́тод|m}}, {{t+|uk|спо́сіб|m}}, {{t|uk|прийо́м|m}}\n* Urdu: {{t|ur|طَرِیقَہ|m}}, {{t|ur|طَرَح|f}}, {{t|ur|طَرْح|f}}, {{t|ur|طَرِیق|m}}, {{t|ur|اُسْلُوب|m}}, {{t|ur|رَوِش|f}}, {{t+|ur|طَرْز|m}}, {{t|ur|شیوَہ|m}}\n* Uyghur: {{t|ug|تېرىقە}}, {{t|ug|مېتود}}, {{t|ug|ئۇسۇل}}\n* Uzbek: {{t+|uz|usul}}, {{t+|uz|yoʻsin}}, {{t+|uz|metod}}, {{t+|uz|tariqa}}, {{t+|uz|tarz}}, {{t+|uz|uslub}}, {{t+|uz|yoʻl}}\n* Vietnamese: {{t+|vi|phương pháp}} ({{t|vi|方法}}), {{t+|vi|phương thức}} ({{t|vi|方式}})\n* Volapük: {{t|vo|metod}}\n* Welsh: {{t+|cy|dull}}\n* Yiddish: {{t|yi|מעטאָד|m}}\n* Zazaki: {{t|zza|metod}}, {{t|zza|usul}}, {{t|zza|uslub}}\n* Zulu: {{t+|zu|icebo|c5|c6}}, {{t+|zu|indlela|c9|c10}}, {{t|zu|isu|c5|c6}}\n{{trans-bottom}}\n\n{{trans-top|type of acting}}\n* Bashkir: {{t|ba|ысул}}\n* Finnish: {{t+|fi|metodinäytteleminen}}\n* French: {{t+|fr|méthode|f|alt=La Méthode}}\n* Galician: {{t+|gl|método|m}}\n* Greek: {{t+|el|μέθοδος|f}}\n* Italian: {{t+|it|metodo|m}}\n* Korean: {{t|ko|메서드 연기}}, {{t|ko|메소드 연기}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|rêbaz|f}}\n* Romagnol: {{t|rgn|régula|f}}\n* Romanian: {{t+|ro|metodă|f}}\n* Scottish Gaelic: {{t|gd|cor|m}}\n* Spanish: {{t+|es|method}}\n* Zazaki: {{t|zza|uslub}}\n{{trans-bottom}}\n\n{{trans-top|programming: subroutine or function in object-oriented languages}}\n* Catalan: {{t+|ca|mètode|m}}\n* Czech: {{t+|cs|metoda|f}}\n* Danish: {{t|da|metode|c}}\n* Finnish: {{t+|fi|jäsenfunktio}}, {{t+|fi|metodi}}\n* German: {{t+|de|Methode|f}}\n* Greek: {{t+|el|μέθοδος|f}}\n* Hebrew: {{t+|he|פעולה|tr=pe'ulah}}\n* Hungarian: {{t+|hu|metódus}}, {{t|hu|tagfüggvény}}\n* Icelandic: {{t+|is|aðferð|f}}\n* Italian: {{t+|it|metodo|m}}\n* Japanese: {{t+|ja|メソッド|tr=mesoddo}}\n* Korean: {{t|ko|메소드}}, {{t|ko|메서드}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|хэрэглүүр}}\n* Polish: {{t+|pl|metoda|f}}\n* Portuguese: {{t+|pt|método|m}}\n* Spanish: {{t+|es|método|m}}\n{{trans-bottom}}\n\n{{trans-top|instruction book}}\n* French: {{t+|fr|méthode|f}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To apply a method to.\n#* '''1809''', Rachel Russell (baroness.), [https://books.google.com/books?id=hjsIAAAAQAAJ&pg=PR64&dq=%22methoded%22&hl=en&sa=X&ved=0ahUKEwiGsqDenbbKAhVE02MKHY2OAy4Q6AEIJjAC#v=onepage&q=%22methoded%22&f=false Letters. To which is prefixed, an intr. vindicating the character of lord ...]\n#*: \"Says he, there is above ten thousand brisk boys are ready to follow me, whenever I hold up my finger : — Says I, how have you '''methoded''' this, that they shall not be crushed, for there will be a great force to oppose you?\"\n# {{lb|en|casting|by extension|transitive}} To apply particular treatment methods to (a [[mold]]).\n#: {{ux|en|The company employs extensive use of 3D modelling combined with solidification simulation to ensure that critical castings are properly '''methoded'''.}}\n\n=====Translations=====\n{{trans-top|to apply a method}}\n* Finnish: {{t|fi|[[käyttää]] [[menetelmää]]}}\n{{trans-bottom}}\n\n{{trans-top|to apply particular treatment methods to a mold}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/method",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "methodology",
    "surface": "methodology",
    "ipa": {
      "uk": "/ˌmɛθ.əˈdɒl.ə.d͡ʒi/",
      "us": "/ˌmɛθ.əˈdɑ.lə.d͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "hod"
    ],
    "cefr": "B2",
    "frequencyRank": 3200,
    "difficulty": 2,
    "gloss": "方法论，研究方法体系",
    "decomposition": [
      {
        "form": "meth",
        "lemma": "μετά（循迹追踪）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "循着…走"
      },
      {
        "form": "od",
        "lemma": "ὁδός",
        "type": "root",
        "lang": "greek",
        "coreImage": "道路·行程"
      },
      {
        "form": "ology",
        "lemma": "-λογία（…学）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "关于道路的学问"
      }
    ],
    "morphemeGloss": "meth-(循迹) + od-(道路) = method(方法) + -ology(-λογία 研究、学问)：关于“怎么选路、怎么走路”的学问 → 方法论、研究方法体系",
    "mnemonic": "两个调查组都在问同一个问题，却一个发问卷、一个做访谈——他们争的不是答案，是 meth·od(方法) 背后那套 -ology(学问)，也就是 methodology",
    "examples": [
      {
        "en": "Her doctoral thesis devoted two chapters to the methodology behind the field interviews.",
        "zh": "她的博士论文用了两章篇幅交代实地访谈背后的方法论。"
      }
    ],
    "collocations": [
      "research methodology",
      "teaching methodology",
      "methodology chapter"
    ],
    "synonyms": [
      "approach",
      "analytic framework"
    ],
    "cognates": [
      "method",
      "episode",
      "cathode",
      "period"
    ],
    "irregularities": [
      "root-teaching-required：methodology 是 ὁδός「道路」根 B2 入口——method(循路) + -ology(-λογία …学) 把“方法论”还原成“关于怎么走路的学问”，学生由此看到 method(具体做法) 与 methodology(方法论) 仅差一个 -ology 的层级差，再进 episode / period / cathode 就知道 od- 一路在“路”。",
      "词源引文：cache 原文 From French méthodologie; surfact “method + -ology” —— cache 直接给出表层再切分，-ology 即希腊 -λογία “…的研究”。",
      "术语边界：methodology 在学术写作中指研究设计的整体论证（为什么用这种方法、样本怎么抽、误差怎么控），比 method(具体做法) 高一层；日常口语偶被宽泛当 method 用，教学按 B2 学术语域处理，pos=名词与台账一致。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'methodology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|méthodologie}}. {{surf|en|method|-ology}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/methodology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "episode",
    "surface": "episode",
    "ipa": {
      "uk": "/ˈɛp.ɪ.səʊd/",
      "us": "/ˈɛp.ə.soʊd/"
    },
    "pos": "n",
    "rootIds": [
      "hod"
    ],
    "cefr": "B1",
    "frequencyRank": 2100,
    "difficulty": 1,
    "gloss": "（电视剧等的）一集；插曲，事件",
    "decomposition": [
      {
        "form": "epi",
        "lemma": "ἐπί（在其后·附加·岔入）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "随后·岔入"
      },
      {
        "form": "sod",
        "lemma": "ὁδός",
        "type": "root",
        "lang": "greek",
        "coreImage": "道路·行程"
      },
      {
        "form": "e",
        "lemma": "-ιον（希腊中性名词尾经拉丁 -ium 与法语 -e）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "一段路"
      }
    ],
    "morphemeGloss": "epi-(ἐπί on「在其后、附加」) + sod-(ὁδός way「道路」；希腊原形 ἐπεισόδιον ἐπί+εἰς+ὁδός，εἰς into「进入」的 s 融进词干) + -e(-ιον 经拉丁 -ium、法语 -e)：本来不在主路上、又“走入其间”的一段岔路 → 插曲、情节；播出带上的一段 → 电视剧的一集",
    "mnemonic": "追剧看到进度条只剩一小截却还没到高潮，原来这一集只是 epi(岔入) 一条 od(路) 的插曲——你走进的这一段，就是 episode",
    "examples": [
      {
        "en": "The final episode of the series left the detective’s fate deliberately unanswered.",
        "zh": "该剧的最后一集故意对侦探的命运留白。"
      }
    ],
    "collocations": [
      "a TV episode",
      "an embarrassing episode",
      "an episode of the podcast"
    ],
    "synonyms": [
      "installment",
      "chapter",
      "segment"
    ],
    "cognates": [
      "method",
      "methodology",
      "cathode",
      "period"
    ],
    "irregularities": [
      "root-teaching-required：episode 是 ὁδός「道路」根 B1 入口——epi-(ἐπί 岔入) + sod-(ὁδός 道路，希腊 εἰς「进入」融合其中) 把“一集、插曲”还原成“走入其间的一段岔路”，与 period(绕行一周→周期) 正好一入一绕，是本根教学主线的两个钩子，学生由此抓住 hodos 的叙事隐喻，再进 method / methodology / cathode 就有共同抓手。",
      "词源引文：cache 原文 From French épisode, from Late Latin *epīsodium, from Greek ἐπεισόδιον “a parenthetic addition, episode”, neuter of ἐπεισόδιος “following upon the entrance, coming in besides, adventitious”, from ἐπί “on” + εἰς “into” + ὁδός “way” —— “在其后进入的一段路”即插曲。",
      "fallback 登记：台账 origin=claude-fallback，FALLBACK_ROOTS（selected.ts wave-6）登记理由——池 14 中 method/methodology/cathode 3 词可用（methodic/hodophobia/hodometer/hodonym 证据前审无 English IPA 废弃），缺口 2 词依 originForm hodos「道路·行程」补 episode（ἐπεισόδιον epi+eisodos 走入其间→情节·插曲）与 period，英语读音 + 英文 Etymology 审计 PASS；本卡词源引文与该理由一致，不超出 cache 原文。",
      "词干注记：希腊原形含 εἰς「进入」一素，经拉丁 epīsodium、法语 épisode 进入英语后与词干融合，英语词面只保留 epi + sod 的主干；串讲按“走入其间”口径讲 εἰς，不把融合过程写成三个独立可见词素，root 词素取 sod-。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'episode'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|épisode}}, from {{der|en|la-new|*epīsodium}}, from {{der|en|grc|ἐπεισόδιον||a parenthetic addition, episode}}, neuter of {{m|grc|ἐπεισόδιος||following upon the entrance, coming in besides, adventitious}}, from {{m|grc|ἐπί||on}} + {{m|grc|εἰς||into}} + {{m|grc|ὁδός||way}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/episode",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cathode",
    "surface": "cathode",
    "ipa": {
      "uk": "/ˈkæθ.oʊd/",
      "us": "/kæt̪ʰoɖ/"
    },
    "pos": "n",
    "rootIds": [
      "hod"
    ],
    "cefr": "B2",
    "frequencyRank": 24000,
    "difficulty": 3,
    "gloss": "阴极（电解池或电子器件中电流流入的电极）",
    "decomposition": [
      {
        "form": "cath",
        "lemma": "κατα-（向下；cata- 在送气音前作 cath-）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "下行·往下"
      },
      {
        "form": "ode",
        "lemma": "ὁδός",
        "type": "root",
        "lang": "greek",
        "coreImage": "道路·行程"
      }
    ],
    "morphemeGloss": "cath-(κατα- down「向下」，在 h 前作 cath-) + ode-(ὁδός way「路」)：往下走的那条路 → 阴极；希腊 κάθοδος 即“下行、下降”",
    "mnemonic": "电池正极标“+”、负极标“−”，电子却偏要从标着 cath-ode 的那端往里钻——cath(往下) + ode(路)，电流“下行”进器件的入口",
    "examples": [
      {
        "en": "Corrosion formed first on the cathode, where dissolved oxygen picked up electrons.",
        "zh": "腐蚀最先出现在阴极，溶解氧在那里得到电子。"
      }
    ],
    "collocations": [
      "cathode ray",
      "cathode material",
      "the cathode of a battery"
    ],
    "synonyms": [
      "negative electrode",
      "negative pole"
    ],
    "cognates": [
      "method",
      "methodology",
      "episode",
      "period"
    ],
    "irregularities": [
      "root-teaching-required：cathode 是 ὁδός「道路」根 B2 入口——cath-(κατα- 向下) + ode-(ὁδός 路) 把“阴极”还原成“往下走的那条路”，与 anode(ἀνά 向上 + ὁδός 路 = 阳极) 正好反向成对，学生由此抓住 ode-“路”在电学里撑起一整对术语，再进 method / episode / period 就有共同抓手。",
      "词源引文：cache 原文 From Greek κατα- “down” and ὁδός “journey, way”, equivalent to Greek κάθοδος “way down, descent”; coined in 1834 for Michael Faraday, who introduced it later that year; surfact “cata- (alt. cath-) + -ode” —— “下行之路”即阴极，1834 年法拉第命名。",
      "术语配对注记：cathode(阴极) 与 anode(阳极) 是法拉第同年成对造词，希腊语源一为 κατά 向下、一为 ἀνά 向上，共用 ὁδός 路；在电解池里阴极发生还原、在二极管里阴极发射电子，方向定义随器件而变，教学以“路的方向”记词面即可。anode 不在本组 25 词内，仅作对照，不列 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cathode'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sed-}}\nFrom {{uder|en|grc|κατα-||down}} and {{m|grc|ὁδός||journey, way}}, equivalent to [[Ancient Greek]] {{m|grc|κάθοδος||way down, descent}}. \n\n{{coin|en|Q333922|in=1834}} for {{w|Michael Faraday}}, who introduced it later that year. {{surf|en|cata-|alt1=cath-|pos1=alternative form of ''[[cata-]]''|-ode}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cathode",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "period",
    "surface": "period",
    "ipa": {
      "uk": "/ˈpɪə.ɹi.əd/",
      "us": "/ˈpɪɚ.i.əd/"
    },
    "pos": "n",
    "rootIds": [
      "hod"
    ],
    "cefr": "B1",
    "frequencyRank": 620,
    "difficulty": 1,
    "gloss": "一段时间，时期；周期；句号",
    "decomposition": [
      {
        "form": "peri",
        "lemma": "περί（环绕·周围）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "绕一圈"
      },
      {
        "form": "od",
        "lemma": "ὁδός",
        "type": "root",
        "lang": "greek",
        "coreImage": "道路·行程"
      }
    ],
    "morphemeGloss": "peri-(περί around「环绕」) + od-(ὁδός way「路·行程」)：绕行一周所走完的那一段路 → 一段时间、时期；循环一圈 → 周期；说完一整圈句子 → 句号（句期）",
    "mnemonic": "操场外圈画着起跑线，跑完一整圈回到原点的那一格就是 peri(绕) + od(路) 的一个 period——起点即终点，周而复始",
    "examples": [
      {
        "en": "The museum is closed for renovation throughout the peak summer period.",
        "zh": "整个夏季高峰期，博物馆都在闭馆整修。"
      }
    ],
    "collocations": [
      "a trial period",
      "grace period",
      "at regular periods"
    ],
    "synonyms": [
      "stretch",
      "span",
      "interval"
    ],
    "cognates": [
      "method",
      "methodology",
      "episode",
      "cathode"
    ],
    "irregularities": [
      "root-teaching-required：period 是 ὁδός「道路」根 B1 入口——peri-(περί 环绕) + od-(ὁδός 路·行程) 把“时期、周期”还原成“绕行一周所走完的那段路”，与 episode(epi + od 走入其间→插曲) 一绕一入，是本根教学主线的两个钩子，学生由此抓住 hodos 既能量“时间”又能叙事，再进 method / methodology / cathode 就有共同抓手。",
      "词源引文：cache 原文 From Middle English periode, from Old French periode, from Medieval Latin periodus, from Greek περίοδος “circuit, orbit, a recurring interval of time, path around”, from περι- “around” + ὁδός “way” —— “绕一圈的路”即周期、句期。",
      "fallback 登记：台账 origin=claude-fallback，FALLBACK_ROOTS（selected.ts wave-6）登记理由——缺口 2 词依 originForm hodos「道路·行程」补 episode 与 period（περίοδος peri+hodos 绕行一周→周期·句期），英语读音 + 英文 Etymology 审计 PASS。",
      "多义注记：period 三主义——时期（a trial period 试用期）、周期（the rotation period 自转周期）、句号（put a period at the end）；修辞学里 period 还指“句期”（periodic sentence 圆周句），即说到最后才落点的一整圈句子，与句号义同源，三条义项都从“绕一圈”长出来。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'period'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:periode<ety:bor<frm:periode<ety:bor<la-med:periodus>>>>|tree=1}}\nFrom {{der|en|enm|periode}}, from {{der|en|frm|periode}}, from {{der|en|la-med|periodus}}, from {{der|en|grc|περίοδος||circuit, orbit, a recurring interval of time, path around}}, from {{m|grc|περι-||around}} + {{m|grc|ὁδός||way}}. Displaced native {{cog|enm|tide||interval, period, season}}, from {{cog|ang|tīd||time, period, season}}, as well as {{cog|enm|elde||age, period}}, from {{cog|ang|ieldu||age, period of time}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/period",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "helicopter",
    "surface": "helicopter",
    "ipa": {
      "uk": "/ˈhɛl.iˌkɒp.tə(ɹ)/",
      "us": "/ˈhɛlɪˌkɑptɜɹ/"
    },
    "pos": "n",
    "rootIds": [
      "pter"
    ],
    "cefr": "B1",
    "frequencyRank": 4200,
    "difficulty": 1,
    "gloss": "直升机",
    "decomposition": [
      {
        "form": "helico",
        "lemma": "ἕλιξ（螺旋·旋转，属格 helikos）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "螺旋旋转"
      },
      {
        "form": "pter",
        "lemma": "πτερόν / πτέρυξ / πτερίσκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "翅膀·羽翼"
      }
    ],
    "morphemeGloss": "helico-(ἕλιξ spiral「螺旋、旋转」) + pter-(πτερόν wing「翅膀」)：靠螺旋方式转动的翅膀 → 直升机",
    "mnemonic": "停机坪上的直升机还没起飞，顶上那片桨叶已经开始转成一圈虚影——转成螺旋(helico)的翅膀(pter)，就是 helicopter",
    "examples": [
      {
        "en": "A helicopter lifted the stranded hikers off the ridge before the storm arrived.",
        "zh": "暴风雨到来前，一架直升机把受困的徒步者从山脊上吊运脱险。"
      }
    ],
    "collocations": [
      "a rescue helicopter",
      "helicopter ride",
      "helicopter parent"
    ],
    "synonyms": [
      "chopper",
      "rotorcraft"
    ],
    "cognates": [
      "pterodactyl",
      "pterosaur",
      "pterygoid",
      "apterous"
    ],
    "irregularities": [
      "root-teaching-required：helicopter 是 πτερόν「翅膀」根 B1 入口——helico-(ἕλιξ 螺旋) + pter-(πτερόν 翅膀) 把“直升机”还原成“螺旋转动的翅膀”，学生由此抓住 pter- = 翅膀的意象，再进 pterodactyl(翼指→翼手龙) / pterosaur(翼蜥→翼龙) / pterygoid(翼状的) / apterous(无翅的) 就有共同抓手。",
      "词源引文：cache 原文 Borrowed from French hélicoptère, from Greek affixation of ἕλιξ “spiral” + πτερόν “wing”; surfact “helico- + -pter”; doublet of helicopteron —— “螺旋之翼”即直升机。",
      "构词注记：法语 hélicoptère 进入英语后被按 heli + copter 重新切分（口语 heli- 也成独立前缀），词典正统拆法是 helico- + -pter；本卡按 cache 的希腊语源拆成 helico(螺旋) + pter(翅膀)，root 词素取 pter-，与词源引文一致。dragonfly 蜻蜓义来自“像直升机一样悬停转向”的类比。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'helicopter'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|fr:hélicoptère|tree=1}}\n{{bor+|en|fr|hélicoptère}}, from {{uder|en|grc|-}} {{af|grc|ἕλιξ|t1=spiral|πτερόν|t2=wing|nocat=1}}. {{doublet|en|helicopteron}}. {{surf|en|helico-|-pter}}. The dragonfly sense is from a dragonfly's ability to hover and fly in any direction, like the flying machine.",
      "sourceUrl": "https://en.wiktionary.org/wiki/helicopter",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pterodactyl",
    "surface": "pterodactyl",
    "ipa": {
      "uk": "/ˌtɛɹ.əˈdæk.təl/",
      "us": "/ˌtɛɹ.əˈdæk.təl/"
    },
    "pos": "n",
    "rootIds": [
      "pter"
    ],
    "cefr": "C1",
    "frequencyRank": 19000,
    "difficulty": 2,
    "gloss": "翼手龙（翼龙的一类，翼膜由延长的第四指撑起）",
    "decomposition": [
      {
        "form": "ptero",
        "lemma": "πτερόν / πτέρυξ / πτερίσκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "翅膀·羽翼"
      },
      {
        "form": "dactyl",
        "lemma": "δάκτυλος（手指·足趾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "撑翼的手指"
      }
    ],
    "morphemeGloss": "ptero-(πτερόν wing「翅膀」) + -dactyl(δάκτυλος finger「手指」)：翅膀上那根像手指一样撑起翼膜的骨骼 → 翼手龙（原义“翼指”）",
    "mnemonic": "博物馆里那具骨架的翼展横过整面墙，最长的那根指骨从肩头一直伸到翼尖——像手指(dactyl)一样的翅膀(ptero)，就是 pterodactyl 的名字由来",
    "examples": [
      {
        "en": "The pterodactyl model in the museum has a wingspan wider than a small car.",
        "zh": "博物馆里那具翼手龙模型的翼展比一辆小汽车还宽。"
      }
    ],
    "collocations": [
      "a fossil pterodactyl",
      "pterodactyl wingspan",
      "model pterodactyl"
    ],
    "synonyms": [
      "pterosaur",
      "pteranodon"
    ],
    "cognates": [
      "helicopter",
      "pterosaur",
      "pterygoid",
      "apterous"
    ],
    "irregularities": [
      "词源引文：cache 原文 From French ptérodactyle, a term coined by Georges Cuvier from Greek πτερόν “wing” + δάκτυλος “finger”; surfact “ptero + dactyl” —— 居维叶按“翼指”命名，所指正是撑起翼膜的那根延长指骨。",
      "术语边界：pterodactyl 本指翼手龙属(Pterodactylus)，日常与科普里常泛指所有翼龙(= pterosaur)，严格分类上翼龙不是恐龙；synonyms 字段列 pterosaur / pteranodon 为近缘术语（下位与同族），教学按“翼指这一属 / 翼龙这一类”分层，不作严格同义。",
      "构词注记：ptero + dactyl 是本根“翅膀 + 身体部位”造词法的范例，与 pterosaur(翅膀 + 蜥蜴) 只换第二个词素就换一个物种名；root 词素取 ptero-，lemma 回指冻结 originForm。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pterodactyl'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|ptérodactyle}}, a term coined by {{w|Georges Cuvier|Cuvier}} from {{der|en|grc|πτερόν||wing}} + {{m|grc|δάκτυλος||finger}}. {{surf|+con|en|ptero|dactyl}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pterodactyl",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pterosaur",
    "surface": "pterosaur",
    "ipa": {
      "uk": "/ˈtɛɹəˌsɔː(ɹ)/",
      "us": "/ˈtɛɹəˌsɔɹ/"
    },
    "pos": "n",
    "rootIds": [
      "pter"
    ],
    "cefr": "C2",
    "frequencyRank": 29000,
    "difficulty": 2,
    "gloss": "翼龙（已灭绝的会飞爬行动物，非恐龙）",
    "decomposition": [
      {
        "form": "ptero",
        "lemma": "πτερόν / πτέρυξ / πτερίσκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "翅膀·羽翼"
      },
      {
        "form": "saur",
        "lemma": "σαῦρος（蜥蜴·爬行动物）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "长翅膀的爬虫"
      }
    ],
    "morphemeGloss": "ptero-(πτερόν feather, wing「羽毛·翅膀」) + -saur(σαῦρος lizard「蜥蜴、爬行动物」)：长翅膀的蜥蜴 → 翼龙",
    "mnemonic": "纪录片里那只翼龙四肢着地爬行时像只大蜥蜴(saur)，展开皮膜翅膀(ptero)却遮住了整片沙滩——名字就是它两副模样的合体",
    "examples": [
      {
        "en": "The newly described pterosaur had a toothless beak and a crest taller than its skull.",
        "zh": "新命名的这种翼龙长着无齿的喙，头冠比头骨本身还高。"
      }
    ],
    "collocations": [
      "a pterosaur fossil",
      "pterosaur species",
      "giant pterosaurs"
    ],
    "synonyms": [
      "pterodactyl",
      "flying reptile"
    ],
    "cognates": [
      "helicopter",
      "pterodactyl",
      "pterygoid",
      "apterous"
    ],
    "irregularities": [
      "词源引文：cache 原文 From the affixation ptero- + -saur (“wing lizard”), from Greek πτερόν “feather, wing” and σαῦρος “lizard, reptile”; cache 另标 PIE *peth₂- 词根 —— “翼蜥”即翼龙。",
      "术语边界：pterosaur(翼龙)是“会飞的爬行动物”这一类的总称，包含 pterodactyl、pteranodon 等属；它与恐龙(dinosaur)分属不同支系，“翼龙是恐龙”的说法不严谨。cache 给 πτερόν 的释义含 feather，故“翼”在古生物学语境可指皮膜翼，不必译成羽毛。",
      "近词对照：pterodactyl(翼指)与 pterosaur(翼蜥)共享 ptero-，差在词尾 dactyl(手指) / saur(蜥蜴)——一个点出撑翼的骨骼，一个点出动物的类属；synonyms 字段列 pterodactyl 为日常混用的近称，教学按属/类分层。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pterosaur'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peth₂-}}\nFrom {{af|en|ptero-|-saur|lit=wing lizard}}, from {{der|en|grc|πτερόν|t=feather, wing}} and {{m|grc|σαῦρος|t=lizard, reptile}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pterosaur",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pterygoid",
    "surface": "pterygoid",
    "ipa": {
      "uk": "/ˈtɛ.ɹɪ.ɡɔɪd/",
      "us": "/ˈtɛɹ.əˌɡɔɪd/"
    },
    "pos": "adj",
    "rootIds": [
      "pter"
    ],
    "cefr": "C2",
    "frequencyRank": 78000,
    "difficulty": 3,
    "gloss": "翼状的，似翼的（解剖学：翼突的）",
    "decomposition": [
      {
        "form": "pteryg",
        "lemma": "πτερόν / πτέρυξ / πτερίσκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "翅膀·羽翼"
      },
      {
        "form": "oid",
        "lemma": "-ειδής（如…形状的，-oid）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "像翅膀一样的"
      }
    ],
    "morphemeGloss": "pteryg-(πτέρυξ wing「翅膀、翼」的词干 pteryg-) + -oid(-ειδής like「如…形状的」)：形状像翅膀的 → 翼状的；解剖学指颅底那对翼突(pterygoid process)",
    "mnemonic": "牙医让你张大嘴、用口镜压住舌头去看智齿深处，那里有两片从颅骨垂下来的小翼——那两片 pteryg(翼) + oid(像…的) 骨板，就是 pterygoid",
    "examples": [
      {
        "en": "The surgeon anchored the implant to the pterygoid process to avoid the maxillary sinus.",
        "zh": "外科医生把种植体固定在翼突上，以避开上颌窦。"
      }
    ],
    "collocations": [
      "pterygoid bone",
      "pterygoid process",
      "lateral pterygoid muscle"
    ],
    "synonyms": [
      "wing-shaped",
      "aliform"
    ],
    "cognates": [
      "helicopter",
      "pterodactyl",
      "pterosaur",
      "apterous"
    ],
    "irregularities": [
      "root-teaching-required：pterygoid 是 πτέρυξ「翅膀」根 C2 入口——pteryg-(πτέρυξ 翼的词干) + -oid(-ειδής 如…形状的) 把“翼状的”还原成“像翅膀的”，学生由此看到 pter- 家族不只命名飞行动物，还能给解剖结构起名(翼突、翼板)，再进 pterodactyl / pterosaur / apterous / helicopter 就有共同抓手。",
      "词源引文：cache 原文 Borrowed from New Latin pterygoīdēs, from Greek πτερῠγοειδής “like a wing”, from affixation πτέρῠξ + -ο- + -ειδής (“a wing” + “like, -oid”) —— “如翼的”即翼状的。",
      "fallback 登记：台账 origin=claude-fallback，FALLBACK_ROOTS（selected.ts wave-6）登记理由——池 22 中 pteropod/pterygote/pterygium 证据前审无 English IPA、archaeopteryx 无 Etymology 废弃，池内可用 helicopter/pterodactyl/pterosaur/apterous 4 词，缺口 1 词依 originForm pteron「翅膀」补 pterygoid（πτερυγοειδής pteryx+eides 翼状的·解剖学术语），英语读音 + 英文 Etymology 审计 PASS。",
      "术语边界：pterygoid 是解剖学专业形容词，也常作名词指“翼突”(the pterygoid process / pterygoid bone)，是颅底蝶骨与腭骨上那对翼状骨突、咀嚼肌附着处；它不表示“会飞”，只表示“形状似翼”，与同根的动物学词汇分属两个语域。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pterygoid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la-new|pterygoīdēs}}, from {{der|en|grc|πτερῠγοειδής||like a wing}}, from {{af|grc|πτέρῠξ|-ο-|-ειδής|t1=a wing|t3=-like, -oid|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pterygoid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "apterous",
    "surface": "apterous",
    "ipa": {
      "uk": "/ˈæptərəs/",
      "us": "/ˈæptərəs/"
    },
    "pos": "adj",
    "rootIds": [
      "pter"
    ],
    "cefr": "C2",
    "frequencyRank": 66000,
    "difficulty": 3,
    "gloss": "无翅的，无翼的（动植物学）",
    "decomposition": [
      {
        "form": "a",
        "lemma": "ἀ-（否定·无，在辅音前）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "没有·缺少"
      },
      {
        "form": "pter",
        "lemma": "πτερόν / πτέρυξ / πτερίσκος",
        "type": "root",
        "lang": "greek",
        "coreImage": "翅膀·羽翼"
      },
      {
        "form": "ous",
        "lemma": "-οῦς / -ous（形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "有翅属性的否定"
      }
    ],
    "morphemeGloss": "a-(ἀ- without「无、没有」) + pter-(πτερόν wing「翅膀」) + -ous(形容词尾)：不带翅膀属性的 → 无翅的、无翼的",
    "mnemonic": "海滩上那种不会飞的甲虫被孩子们追着跑，昆虫学家却说“别追了，它是 apterous 的”——a(没有) + pter(翅膀)，连起飞的选项都没有",
    "examples": [
      {
        "en": "Many island insects are apterous because strong wind would blow them out to sea.",
        "zh": "许多海岛昆虫没有翅膀，因为强风会把它们吹进大海。"
      }
    ],
    "collocations": [
      "apterous insects",
      "apterous form",
      "apterous beetles"
    ],
    "synonyms": [
      "wingless",
      "unwinged"
    ],
    "cognates": [
      "helicopter",
      "pterodactyl",
      "pterosaur",
      "pterygoid"
    ],
    "irregularities": [
      "root-teaching-required：apterous 是 πτερόν「翅膀」根 C2 入口——a-(ἀ- 无) + pter-(翅膀) + -ous(形容词) 把“无翅的”还原成“没有翅膀的”，与 helicopter / pterodactyl / pterosaur / pterygoid 的“有翼”正面相对，学生由此看到 pter- 加否定前缀就翻面，是本根最干脆的正反对照，再进同族 apteryx(无翼鸟·几维鸟) 就有共同抓手。",
      "词源引文：cache 原文 a + -pterous, or aptery + -ous —— cache 给出两种表层切分，-pterous 即“有翅的”，a- 为希腊否定前缀 ἀ-。",
      "构词注记：apt- 的拼写是 ἀ- + πτ 的结果（π 在 ρ 前保留、τ 后接 e），并非 a + tpter；派生族有 apteryx(无翼鸟，几维鸟属名)、apterium(鸟类无羽区)，均同“无翼”义。台账 pos=adj，本卡取动植物学“无翅的”义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'apterous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{surf|en|a|-pterous}}, or {{surf|en|aptery|-ous|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/apterous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "rheumatism",
    "surface": "rheumatism",
    "ipa": {
      "uk": "/ˈɹu.məˌtɪz.əm/",
      "us": "/ˈɹu.məˌtɪz/"
    },
    "pos": "n",
    "rootIds": [
      "rhe"
    ],
    "cefr": "B1",
    "frequencyRank": 11500,
    "difficulty": 2,
    "gloss": "风湿病（关节、肌肉的慢性疼痛，旧称“体液乱流”之病）",
    "decomposition": [
      {
        "form": "rheumat",
        "lemma": "ῥέω / ῥυτός / ῥύσις",
        "type": "root",
        "lang": "greek",
        "coreImage": "流动·流淌"
      },
      {
        "form": "ism",
        "lemma": "-ισμός（病症·状态名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "流体失调的病症"
      }
    ],
    "morphemeGloss": "rheumat-(ῥεῦμα stream, flow「流动、体液」，来自 ῥέω to flow) + -ism(-ισμός 表病症、状态)：古人认为“体液乱流”所致的病 → 风湿病",
    "mnemonic": "阴雨天奶奶的膝盖比天气预报还准，她总说“老毛病又跟着湿气流(rheum)乱窜了”——体液 rheumat(流动) 失调成的 -ism(病)，就是 rheumatism",
    "examples": [
      {
        "en": "Cold, damp mornings are when her rheumatism makes it hardest to grip the garden shears.",
        "zh": "又冷又潮的清晨，是她的风湿病最让园艺剪难以握紧的时候。"
      }
    ],
    "collocations": [
      "suffer from rheumatism",
      "rheumatism treatment",
      "chronic rheumatism"
    ],
    "synonyms": [
      "rheumatic disease",
      "arthritis"
    ],
    "cognates": [
      "rheumatic",
      "rheum",
      "rheology",
      "logorrhea"
    ],
    "irregularities": [
      "root-teaching-required：rheumatism 是 ῥέω「流动」根 B1 入口——rheumat-(ῥεῦμα 流动·体液) + -ism(-ισμός 病症) 把“风湿病”还原成“体液乱流之病”，学生由此抓住 rheumat- 的“流动”底色，再进 rheumatic(风湿的) / rheum(稀涕·眵泪) / rheology(流变学) / logorrhea(言语流) 就有共同抓手。",
      "词源引文：cache 原文 First attested 1601, from Latin rheumatismus “rheum”, from Ancient Greek ῥευματισμός “humour, discharge, rheum”, from ῥευματίζομαι “to suffer from a rheum”, from ῥεῦμα “stream, flow”, from ῥέω “to flow”; cache 另标 PIE *srew- —— 逐级上溯到“流”，是本根证据链最完整的一词。",
      "术语边界：rheumatism 是旧称与统称，泛指关节、肌肉、结缔组织的风湿性疾病（风湿热 rheumatic fever、类风湿关节炎 rheumatoid arthritis 等）；现代医学更常说 rheumatic disease 或具体病名，教学按 B1 通俗层处理，pos=名词与台账一致。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rheumatism'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*srew-}}\nFirst attested [[w:1601|1601]], from {{uder|en|la|rheumatismus||rheum}}, from {{uder|en|grc|ῥευματισμός||humour, discharge, rheum}} from {{m|grc|ῥευματίζομαι||to suffer from a rheum}} from {{m|grc|ῥεῦμα||stream, flow}} from {{m|grc|ῥέω||to flow}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/rheumatism",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "rheumatic",
    "surface": "rheumatic",
    "ipa": {
      "uk": "/ɹuːˈmætɪk/",
      "us": "/ɹuːˈmætɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "rhe"
    ],
    "cefr": "B2",
    "frequencyRank": 28000,
    "difficulty": 2,
    "gloss": "患风湿的，风湿性的；（口语）阴雨天酸痛发作的",
    "decomposition": [
      {
        "form": "rheumat",
        "lemma": "ῥέω / ῥυτός / ῥύσις",
        "type": "root",
        "lang": "greek",
        "coreImage": "流动·流淌"
      },
      {
        "form": "ic",
        "lemma": "-ικός（…的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "随流动而来的"
      }
    ],
    "morphemeGloss": "rheumat-(ῥεῦμα 流动·体液) + -ic(-ικός 形容词尾)：与“体液流动失调”相关的 → 患风湿的、风湿性的",
    "mnemonic": "爷爷把护膝放进微波炉转了三十秒才戴上，嘴里嘟囔着“这条 rheumatic 腿一到回南天就罢工”——rheumat(流) + ic(的)，跟着湿气走的疼",
    "examples": [
      {
        "en": "The doctor warned that untreated strep throat can lead to rheumatic fever in children.",
        "zh": "医生提醒，儿童链球菌性咽炎若不治疗可能引发风湿热。"
      }
    ],
    "collocations": [
      "rheumatic fever",
      "rheumatic heart disease",
      "rheumatic pains"
    ],
    "synonyms": [
      "arthritic",
      "rheumatoid"
    ],
    "cognates": [
      "rheumatism",
      "rheum",
      "rheology",
      "logorrhea"
    ],
    "irregularities": [
      "root-teaching-required：rheumatic 是 ῥέω「流动」根 B2 入口——rheumat-(体液流动) + -ic(-ικός …的) 把“风湿性的”还原成“与体液乱流相关的”，与 rheumatism(病) 仅差词尾 -ism/-ic，学生由此一次拿下名词与形容词两品，再进 rheum / rheology / logorrhea 就有共同抓手。",
      "词源引文：cache 原文 From Middle English reumatic, from Old French reumatique and its etymon Latin rheumaticus, from Ancient Greek ῥευματικός, from ῥεῦμα “stream, flow” from ῥέω “to flow” —— 形容词走希腊 -ικός 一支，与名词同源。",
      "多义/词性注记：台账 pos=adj，本卡取形容词“风湿性的”；rheumatic 作名词时可指风湿病患者，口语中还常说 my rheumatic knee（我那条一到阴雨天就犯的老膝盖），是“风湿性”义的生活化用法；rheumatic fever(风湿热) 是链球菌感染后的免疫并发症，与 rheumatoid arthritis(类风湿关节炎) 不是同一病。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rheumatic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*srew-}}\nFrom {{inh|en|enm|reumatic,reumatik,rewmatik,rewmetike}}, from {{der|en|frm|reumatique}} and its etymon {{der|en|la|rheumaticus}} ({{der|en|ML.|reumaticus}}), from {{der|en|grc|ῥευματικός}}, from {{m|grc|ῥεῦμα||stream, flow}} from {{m|grc|ῥέω||to flow}}.<ref>{{R:MED Online|entry=reumatik|pos=adj|id=MED37296}}</ref><ref>{{R:OED Online|pos=''adj.'' and ''n.''|noformat=1|id=1181184444}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/rheumatic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "rheum",
    "surface": "rheum",
    "ipa": {
      "uk": "/ɹuːm/",
      "us": "/ɹuːm/"
    },
    "pos": "n",
    "rootIds": [
      "rhe"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "（眼、鼻流出的）稀薄黏液，眵泪",
    "decomposition": [
      {
        "form": "rheum",
        "lemma": "ῥέω / ῥυτός / ῥύσις",
        "type": "root",
        "lang": "greek",
        "coreImage": "流动·流淌"
      }
    ],
    "morphemeGloss": "rheum-(希腊 ῥεῦμα “stream, humour”，ῥέω “流” 的名词化；经拉丁 rheuma 借入英语，脱落词尾 -a)：从眼鼻流出的稀薄体液 → 眼眵、稀涕（旧医称“流液”）",
    "mnemonic": "早上醒来眼角积着一小坨黏糊糊的东西，得先擦掉才能睁开眼——那点从眼里 rheum(流) 出来又积住的，就是 rheum 本身",
    "examples": [
      {
        "en": "He wiped the morning rheum from his eyes before putting on his glasses.",
        "zh": "他擦掉眼角早晨的眵泪，才戴上眼镜。"
      }
    ],
    "collocations": [
      "rheum in the eyes",
      "morning rheum",
      "watery rheum"
    ],
    "synonyms": [
      "discharge",
      "mucus"
    ],
    "cognates": [
      "rheumatism",
      "rheumatic",
      "rheology",
      "logorrhea"
    ],
    "irregularities": [
      "词源引文：cache 原文 From Middle English reume, from Anglo-Norman reume, from Late Latin rheuma, from Ancient Greek ῥεῦμα “stream, humour”; doublet of stream —— “流动·体液”即稀涕，cache 明写与 stream 为同源双式词（stream 不在已落盘词池，故未列 cognates）。",
      "术语/语域边界：rheum 是旧医与文学用语，专指眼、鼻流出的稀薄黏液（眼眵、清涕），比 mucus(黏液)、discharge(分泌物) 更书面、更古旧；它不是“风湿病”（那是 rheumatism），也不是“风湿性的”（那是 rheumatic），三个词共享 rheum- 词干但义分三处。",
      "词面注记：词面单语素、即希腊 ῥεῦμα 经拉丁 rheuma 去尾 -a 后的形态，decomposition 只放 1 个 root 词素；cache 给出的 doublet stream 提示它与英语日常词 stream 同源，可作口头拓展但不入 cognates 字段。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rheum'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wp}}\n{{root|en|ine-pro|*srew-}}\nFrom {{inh|en|enm|reume}}, {{m|enm|rewme}}, from {{der|en|xno|reume}}, from {{der|en|la-lat|rheuma}}, from {{der|en|grc|ῥεῦμα|t=stream, humour}}. {{doublet|en|stream}}.\n\n====Noun====\n{{en-noun|~}}\n\n# {{lb|en|uncountable}} [[thin#Adjective|Thin]] or [[watery]] [[discharge#Noun|discharge]] of [[mucus]] or [[serum]], especially from the [[eye#Noun|eyes]] or [[nose#Noun|nose]], [[formerly]] [[think|thought]] to [[cause#Verb|cause]] [[disease#Noun|disease]]. {{defdate|from 14th c.}}\n#* {{RQ:Shakespeare Merchant of Venice|act=I|scene=iii|page=166|passage=You that did voide your '''rume''' vpon my beard, / And foote me as you ſpurne a ſtranger [[cur|curre]] / Ouer your threſhold, {{...}}}}\n#* {{RQ:Nashe Lenten Stuffe|page=10|passage=[T]thronging theaters of people (as well Aliens as Engliſhmen) hiued thither about the ſelling of fiſh and Herring, from Saint Michael to Saint Martin, and there built ſutlers booths and tabernacles, to canopie their heads in from the '''rhewme''' of the heauens, or the clouds diſſoluing Cataracts.}}\n#* {{RQ:Joyce Portrait|chapter=III|page=123|passage=He wore about his shoulders a heavy cloak; his pale face was drawn and his voice broken with '''rheum'''.}}\n# {{cap|illness}} or [[disease]] thought to be [[cause]]d by such [[secretion]]s; a [[catarrh]], a [[cold#Noun|cold]]; [[rheumatism]]. {{defdate|from 14th c.}}\n#* {{RQ:Montaigne Florio Essayes|book=II|chapter=Of the Recompences or Rewards of Honour|page=227|passage=And not as ſome yeeres ſince, I ſaw a Deane of S. ''Hillarie'' of Poictiers, reduced by reaſon and the incommoditie of his melancholy to ſuch a continuall ſolitarineſſe, that when I entered into his chamber he had never remooved one ſteppe out of it in twoo and twenty yeares before: yet had all his faculties free and eaſie, onely a '''rheume''' excepted that fell into his ſtomake.}}\n# {{lb|en|poetic}} [[tear#Noun|Tears]]. {{defdate|from 16th c.}}\n#* {{RQ:Shakespeare Richard 2|act=I|scene=iv|page=27|column=2|passage=''Rich.'' And ſay, what ſtore of parting tears were ſhed? / ''Aum.'' Faith none for me: except the Northeaſt wind / Which then grew bitterly againſt our face, / Awak’d the ſleepie '''rhewme''', and ſo by chance / Did grace our hollow parting with a teare.}}\n\n=====Hyponyms=====\n* {{sense|dried rheum around eyes}} {{l|en|crusty}} {{qualifier|slang}}, {{l|en|gound}} {{qualifier|UK dialectal}}, {{l|en|sleep}}, {{l|en|sleepy dust}} {{qualifier|informal}}\n\n=====Derived terms=====\n{{col|en|enrheum|rheumed\n\n|rheumatic\n|rheumatism\n|rheumic\n|rheumy\n|salt rheum\n}}\n\n=====Translations=====\n{{trans-top|nose discharge}}\n* Assamese: {{t|as|শেঙুন}}\n* Bulgarian: {{t+|bg|секреция|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|眵}}\n* Finnish: {{t+|fi|räkä}} {{qualifier|from nose}}, {{t+|fi|kuola}} {{qualifier|from mouth}}\n* French: {{t+|fr|chassie|f}}, {{t+|fr|morve|f}}\n* Galician: {{t+|gl|reuma|f}}\n* Georgian: {{t-needed|ka}}\n* Hungarian: {{t+|hu|takony}}\n* Indonesian: {{t+|id|selesma}}\n* Irish: {{t|ga|réama|m}}\n* Japanese: {{t-needed|ka}}\n* Korean: {{t|ko|점막 분비물}}\n* Macedonian: {{t|mk|слуз|m}}\n* Malay: {{t|ms|selesma}}\n* Polish: {{t+|pl|katar|m}}\n* Portuguese: {{t|pt|reuma|f}}\n* Romanian: {{t+|ro|urdoare}}\n* Russian: {{t|ru|[[носова́я]] [[слизь]]|f}}, {{t+|ru|слизь|f}}\n* Spanish: {{t+|es|mucosidad|f}}, {{t+|es|moco|m}}\n* Tamil: {{t+|ta|சளி}}\n* Turkish:\n*: Ottoman Turkish: {{t|ota|نزله|tr=nezle}}\n{{trans-bottom}}\n\n{{trans-top-also|eye discharge|sleep#English: crusty}}\n* Arabic: {{t|ar|غَمَص|m}} {{qualifier|semiliquid}}, {{t|ar|رَمَص|m}} {{qualifier|solid}}\n*: Egyptian Arabic: {{t|arz|عماص|m|tr=ʕumaaṣ, ʕemaaṣ}}\n* Armenian: {{t+|hy|ճպուռ}}\n* Bulgarian: {{t+|bg|гурел}}\n* Czech: {{t|cs|ospalek|m}}\n* Finnish: {{t+|fi|rähmä}}\n* Greek: {{t+|el|τσίμπλα|f}}\n*: Ancient Greek: {{t|grc|λήμη|f}}\n* Hungarian: {{t+|hu|csipa}}\n* Ingrian: {{t|izh|räämy}}, {{t|izh|sitta}}\n* Italian: {{t+|it|cispa|f}}\n* Japanese: {{t+|ja|目脂|tr=めやに, meyani}}\n* Kurdish:\n*: Central Kurdish: {{t|ckb|ڕیپۆق}}\n* Latin: {{t|la|grāmiae|f-p}}\n* Macedonian: {{t|mk|гурелка|f-p}}\n* Magahi: {{t|mag|𑂍𑂰𑂀𑂒𑂲|tr=kā̃cī}}\n* Malay: {{t|ms|tahi mata}}\n* Māori: {{t|mi|pīkari}}\n* Pohnpeian: {{t|pon|pwinan}}\n* Portuguese: {{t+|pt|remela|f}}\n* Punjabi: {{t|pa|ਗਿੱਡ|f}}\n* Romagnol: {{t|rgn|càcar|m}}, {{t|rgn|càcula|f}}\n* Spanish: {{t+|es|lagaña|f}}, {{t+|es|legaña|f}}, {{t+|es|pitarra|f}}, {{t+|es|pitaña|f}}, {{t+|es|chele|m}}, {{t|es|magaña|f}}, {{t+|es|chinguiña|f}} {{q|Mexico}}, {{t|es|chelito|m}} {{q|colloquial|El Salvador}}\n* Sundanese: {{t|su|cileuh}}\n* Tahitian: {{t|ty|vare}}\n* Tamil: {{t+|ta|பீளை}}, {{t+|ta|பூளை}}\n* Telugu: {{t|te|బూజ}}\n* Turkish: {{t+|tr|çapak}}\n*: Ottoman Turkish: {{t|ota|چاپاق|tr=çapak}}\n* Vietnamese: {{t+|vi|dử}}, {{t+|vi|nhử}}, {{t+|vi|ghèn}}, {{t|vi|rử}}, {{t+|vi|gỉ}}\n* Welsh: {{t|cy|môl}}\n{{trans-bottom}}\n\n{{trans-top|illness}}\n* Bulgarian: {{t|bg|хрема|f}}\n* Finnish: {{t+|fi|flunssa}} {{qualifier|cold}}, {{t+|fi|katarri}} {{qualifier|catarrh}}, {{t+|fi|reumatismi}} {{qualifier|rheumatism}}\n* Hungarian: {{t+|hu|nátha}}, {{t+|hu|hurut}}, {{t+|hu|csúz}}, {{t+|hu|reuma}}\n* Indonesian: {{t+|id|pilek}}\n* Macedonian: {{t|mk|хре́ма|f}}\n* Malay: {{t+|ms|pilek}}\n* Tamil: {{t+|ta|சளி}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/rheum",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "rheology",
    "surface": "rheology",
    "ipa": {
      "uk": "/ɹiːˈɒlədʒi/",
      "us": "/ɹiːˈɒlədʒi/"
    },
    "pos": "n",
    "rootIds": [
      "rhe"
    ],
    "cefr": "C2",
    "frequencyRank": 52000,
    "difficulty": 3,
    "gloss": "流变学（研究物质流动与变形规律的学科）",
    "decomposition": [
      {
        "form": "rheo",
        "lemma": "ῥέω / ῥυτός / ῥύσις",
        "type": "root",
        "lang": "greek",
        "coreImage": "流动·流淌"
      },
      {
        "form": "logy",
        "lemma": "-λογία（…学）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "研究流动的学问"
      }
    ],
    "morphemeGloss": "rheo-(ῥέω to flow「流」的结合形) + -logy(-λογία study「…学」)：研究“万物皆流”的学问 → 流变学",
    "mnemonic": "把番茄酱倒扣过来要拍半天瓶底，蜂蜜却慢慢爬下来——为什么有的“流”那么不听话？研究这个的学科就叫 rheo(流) + logy(学)",
    "examples": [
      {
        "en": "Food scientists use rheology to predict how chocolate will behave on the molding line.",
        "zh": "食品科学家用流变学预测巧克力在浇注线上的表现。"
      }
    ],
    "collocations": [
      "fluid rheology",
      "rheology of polymers",
      "a rheology laboratory"
    ],
    "synonyms": [
      "fluid mechanics",
      "flow mechanics"
    ],
    "cognates": [
      "rheumatism",
      "rheumatic",
      "rheum",
      "logorrhea"
    ],
    "irregularities": [
      "root-teaching-required：rheology 是 ῥέω「流动」根 C2 入口——rheo-(流) + -logy(-λογία …学) 把“流变学”还原成“研究流动的学问”，学生由此看到 rheo- 是英语里最透明的“流”结合形（与 diarrhea 腹泻同 -rrhea 词尾、与 rheostat 变阻器同 rheo-），再进 rheumatism / rheum / logorrhea 就有共同抓手。",
      "词源引文：cache 原文 Coined in 1920 by Eugene C. Bingham, following a suggestion by Markus Reiner, inspired by the aphorism πάντα ῥεῖ “everything flows” by Simplicius of Cilicia; formed from Greek ῥέω “flow” + -logy —— 命名直接来自赫拉克利特“万物皆流”。",
      "术语边界：rheology 研究的是物质的流动与变形（尤其非牛顿流体：油漆、血浆、高分子熔体），比 fluid mechanics（流体力学）更强调材料的黏弹性；synonyms 字段列 fluid mechanics / flow mechanics 为近邻学科，教学按“都研究流、rheology 多研究稠稠黏黏的东西”区分。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rheology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{coin|en|Eugene C. Bingham|in=1920|w=y|nat=American|occ=scientist|nobycat=1}}, following a suggestion by a colleague, {{w|Markus Reiner}};<ref>{{cite-book|author=J. F. Steffe|year=1996|title=Rheological Methods in Food Process Engineering|edition=2nd|ISBN=0-9632036-1-4|page=1}}</ref> inspired by [[aphorism]] {{m|grc||πάντα ῥεῖ|{{w|Panta rhei (Heraclitus)|everything flows}}}} by {{w|Simplicius of Cilicia}}. Formed from {{bor|en|grc|ῥέω||flow}} {{suffix|en||logy|t2=study of|pos2=suffix ultimately from {{uder|en|grc|-}}}}. See also {{m|en|rheo-}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/rheology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "logorrhea",
    "surface": "logorrhea",
    "ipa": {
      "uk": "/ˌlɒ.ɡəˈɹɪ.ə/",
      "us": "/ˌlɔ.ɡəˈɹi.ə/"
    },
    "pos": "n",
    "rootIds": [
      "rhe"
    ],
    "cefr": "C2",
    "frequencyRank": 58000,
    "difficulty": 3,
    "gloss": "多话症，话痨（病理性的喋喋不休）",
    "decomposition": [
      {
        "form": "logo",
        "lemma": "λόγος（言语·话语）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "话语"
      },
      {
        "form": "rrhea",
        "lemma": "ῥέω / ῥυτός / ῥύσις",
        "type": "root",
        "lang": "greek",
        "coreImage": "流动·流淌"
      }
    ],
    "morphemeGloss": "logo-(λόγος word, speech「言语」) + -rrhea(ῥοία flow「流动」，源自 ῥέω)：言语不断流出 → 多话症、话痨",
    "mnemonic": "开会时那位同事从天气聊到童年再聊到量子力学，主持人三次试图插话都被话头冲走——logo(话) rrhea(流) 一起涌出来，就是 logorrhea",
    "examples": [
      {
        "en": "The patient’s logorrhea eased once the stimulant dosage was reduced.",
        "zh": "减少兴奋剂剂量后，患者的话痨症状缓解了。"
      }
    ],
    "collocations": [
      "a bout of logorrhea",
      "drug-induced logorrhea",
      "suffer from logorrhea"
    ],
    "synonyms": [
      "garrulity",
      "loquacity",
      "volubility"
    ],
    "antonyms": [
      "taciturnity",
      "reticence"
    ],
    "cognates": [
      "rheumatism",
      "rheumatic",
      "rheum",
      "rheology"
    ],
    "irregularities": [
      "root-teaching-required：logorrhea 是 ῥέω「流动」根 C2 入口——logo-(λόγος 言语) + -rrhea(ῥοία 流动) 把“多话症”还原成“话语流个不停”，学生由此看到 rhe- 家族可以给“流”安上任何名词：体液(rheum)、关节(rheumatism)、物质(rheology)、话(logorrhea)，再进 rheumatic / rheum / rheology 就有共同抓手。",
      "词源引文：cache 原文 From the confix logo- (“word; speech”) + -rrhea (“flowing”), probably modelled after “verbal diarrhea”; logo- from Greek λόγος “word; speech; utterance”, while -rrhea is from Greek ῥοία “a flow, flux” (from ῥέω “to flow”, from PIE *srew-) —— “言语之流”即多话症。",
      "术语边界：logorrhea 本是神经、精神科术语（躁狂、脑损伤等可致病理性多话），日常里可作幽默夸张说法；它比 talkative（爱说话）、garrulous（唠叨）多一层“停不下来、有病理色彩”的意思，synonyms 字段的 garrulity / loquacity / volubility 均为普通“话多”义，教学按 C2 术语层级分家。",
      "词干注记：-rrhea 是 ῥοία「流动」（ῥέω 的名词形）的结合形，与 rheology 的 rheo- 同出 ῥέω；root 词素取 rrhea-，lemma 统一回指冻结 originForm ῥέω / ῥυτός / ῥύσις。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'logorrhea'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=talkativeness|:af|logo-<id:speech>|-rrhea<id:flowing>|tree=1}}\nFrom {{confix|en|logo|pos1=prefix meaning ‘word; speech’|rrhea|pos2=suffix meaning ‘flowing’}}, probably modelled after {{m|en|verbal diarrhea}}. {{m|en||logo-}} is derived from {{der|en|grc|λόγος|t=word; speech; utterance}} (from {{m|grc|λέγω|t=to say, speak; to arrange; to gather}}, from {{der|en|ine-pro|*leǵ-|t=to collect, gather}}), while {{m|en||-rrhea}} is from {{m|grc|ῥοία|t=a flow, flux}} (from {{m|grc|ῥέω|t=to flow}}, from {{der|en|ine-pro|*srew-|t=to flow}}).<ref>Compare {{R:OED Online|entry=logorrhœa {{!}} logorrhea|pos=n|id=109856|date=1932|nodot=1}}; {{R:Lexico|pos=n}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/logorrhea",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-merge",
    "type": "meaning-mcq",
    "wordIds": [
      "merge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "merge",
    "options": [
      "浮现，出现；（从困境中）摆脱出来",
      "合并，融合；（数据、系统）整合",
      "淹没，使浸没；（喻）完全压倒",
      "紧急情况，突发事件"
    ],
    "optionWordIds": [
      "emerge",
      "merge",
      "submerge",
      "emergency"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-merge",
    "type": "spell",
    "wordIds": [
      "merge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "合并，融合；（数据、系统）整合",
    "rootHint": "merge = 浸入·沉没",
    "accepted": [
      "merge"
    ]
  },
  {
    "id": "cloze-merge-merge",
    "type": "cloze",
    "wordIds": [
      "merge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The editors chose to ____ the sports desk with the city desk to save printing costs.",
    "requiredPos": "v",
    "correctWordId": "merge",
    "options": [
      "prospect",
      "merge",
      "emergency",
      "emergent"
    ]
  },
  {
    "id": "mcq-emerge",
    "type": "meaning-mcq",
    "wordIds": [
      "emerge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "emerge",
    "options": [
      "浮现，出现；（从困境中）摆脱出来",
      "紧急情况，突发事件",
      "新兴的，刚出现的；应急的（医疗义）",
      "淹没，使浸没；（喻）完全压倒"
    ],
    "optionWordIds": [
      "emerge",
      "emergency",
      "emergent",
      "submerge"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-emerge",
    "type": "spell",
    "wordIds": [
      "emerge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "浮现，出现；（从困境中）摆脱出来",
    "rootHint": "merge = 浸入·沉没",
    "accepted": [
      "emerge"
    ]
  },
  {
    "id": "cloze-merge-emerge",
    "type": "cloze",
    "wordIds": [
      "emerge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A rare orchid will ____ from the forest floor only after a summer wildfire has passed.",
    "requiredPos": "v",
    "correctWordId": "emerge",
    "options": [
      "emerge",
      "emergent",
      "emergency",
      "memento"
    ]
  },
  {
    "id": "mcq-emergency",
    "type": "meaning-mcq",
    "wordIds": [
      "emergency"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "emergency",
    "options": [
      "紧急情况，突发事件",
      "新兴的，刚出现的；应急的（医疗义）",
      "合并，融合；（数据、系统）整合",
      "浮现，出现；（从困境中）摆脱出来"
    ],
    "optionWordIds": [
      "emergency",
      "emergent",
      "merge",
      "emerge"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-emergency",
    "type": "spell",
    "wordIds": [
      "emergency"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "紧急情况，突发事件",
    "rootHint": "merge = 浸入·沉没",
    "accepted": [
      "emergency"
    ]
  },
  {
    "id": "cloze-merge-emergency",
    "type": "cloze",
    "wordIds": [
      "emergency"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the pipe burst, the caretaker pressed the ____ button and the building emptied in minutes.",
    "requiredPos": "n",
    "correctWordId": "emergency",
    "options": [
      "emergency",
      "submerge",
      "merge",
      "emerge"
    ]
  },
  {
    "id": "mcq-submerge",
    "type": "meaning-mcq",
    "wordIds": [
      "submerge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "submerge",
    "options": [
      "紧急情况，突发事件",
      "合并，融合；（数据、系统）整合",
      "淹没，使浸没；（喻）完全压倒",
      "新兴的，刚出现的；应急的（医疗义）"
    ],
    "optionWordIds": [
      "emergency",
      "merge",
      "submerge",
      "emergent"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-submerge",
    "type": "spell",
    "wordIds": [
      "submerge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "淹没，使浸没；（喻）完全压倒",
    "rootHint": "merge = 浸入·沉没",
    "accepted": [
      "submerge"
    ]
  },
  {
    "id": "cloze-merge-submerge",
    "type": "cloze",
    "wordIds": [
      "submerge"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Divers located the wreck where the current had begun to ____ the old landing stage.",
    "requiredPos": "v",
    "correctWordId": "submerge",
    "options": [
      "submerge",
      "emergent",
      "emergency",
      "cycle"
    ]
  },
  {
    "id": "mcq-emergent",
    "type": "meaning-mcq",
    "wordIds": [
      "emergent"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "emergent",
    "options": [
      "新兴的，刚出现的；应急的（医疗义）",
      "合并，融合；（数据、系统）整合",
      "浮现，出现；（从困境中）摆脱出来",
      "紧急情况，突发事件"
    ],
    "optionWordIds": [
      "emergent",
      "merge",
      "emerge",
      "emergency"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-emergent",
    "type": "spell",
    "wordIds": [
      "emergent"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "新兴的，刚出现的；应急的（医疗义）",
    "rootHint": "merge = 浸入·沉没",
    "accepted": [
      "emergent"
    ]
  },
  {
    "id": "cloze-merge-emergent",
    "type": "cloze",
    "wordIds": [
      "emergent"
    ],
    "rootIds": [
      "merge"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The report ranks ____ economies whose growth is outpacing the global average.",
    "requiredPos": "adj",
    "correctWordId": "emergent",
    "options": [
      "submerge",
      "merge",
      "emergent",
      "emergency"
    ]
  },
  {
    "id": "mm-merge",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "merge"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'merge' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "merge",
    "options": [
      "停留·恒在",
      "浸入·沉没",
      "鲜血",
      "推挤·闯入"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-baritone",
    "type": "meaning-mcq",
    "wordIds": [
      "baritone"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "baritone",
    "options": [
      "气压的，气压计的",
      "（医学）肥胖症治疗的，减肥医学的",
      "男中音；男中音歌手",
      "气压计，晴雨表"
    ],
    "optionWordIds": [
      "barometric",
      "bariatric",
      "baritone",
      "barometer"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-baritone",
    "type": "spell",
    "wordIds": [
      "baritone"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "男中音；男中音歌手",
    "rootHint": "bar = 重压·秤砣",
    "accepted": [
      "baritone"
    ]
  },
  {
    "id": "cloze-bar-baritone",
    "type": "cloze",
    "wordIds": [
      "baritone"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The choir still needed someone who could hold the ____ part through the final chorus.",
    "requiredPos": "n",
    "correctWordId": "baritone",
    "options": [
      "enormous",
      "bariatric",
      "barometric",
      "baritone"
    ]
  },
  {
    "id": "mcq-barometer",
    "type": "meaning-mcq",
    "wordIds": [
      "barometer"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "barometer",
    "options": [
      "重子（粒子物理：由三个夸克构成的强子）",
      "（医学）肥胖症治疗的，减肥医学的",
      "男中音；男中音歌手",
      "气压计，晴雨表"
    ],
    "optionWordIds": [
      "baryon",
      "bariatric",
      "baritone",
      "barometer"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-barometer",
    "type": "spell",
    "wordIds": [
      "barometer"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "气压计，晴雨表",
    "rootHint": "bar = 重压·秤砣",
    "accepted": [
      "barometer"
    ]
  },
  {
    "id": "cloze-bar-barometer",
    "type": "cloze",
    "wordIds": [
      "barometer"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Grandfather tapped the glass of the wall ____ each evening before reaching for his umbrella.",
    "requiredPos": "n",
    "correctWordId": "barometer",
    "options": [
      "barometer",
      "bariatric",
      "barometric",
      "deplane"
    ]
  },
  {
    "id": "mcq-bariatric",
    "type": "meaning-mcq",
    "wordIds": [
      "bariatric"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "bariatric",
    "options": [
      "男中音；男中音歌手",
      "气压计，晴雨表",
      "（医学）肥胖症治疗的，减肥医学的",
      "气压的，气压计的"
    ],
    "optionWordIds": [
      "baritone",
      "barometer",
      "bariatric",
      "barometric"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-bariatric",
    "type": "spell",
    "wordIds": [
      "bariatric"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（医学）肥胖症治疗的，减肥医学的",
    "rootHint": "bar = 重压·秤砣",
    "accepted": [
      "bariatric"
    ]
  },
  {
    "id": "cloze-bar-bariatric",
    "type": "cloze",
    "wordIds": [
      "bariatric"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The surgeon explained the risks of ____ surgery before booking the pre-operative tests.",
    "requiredPos": "adj",
    "correctWordId": "bariatric",
    "options": [
      "baritone",
      "barometer",
      "bariatric",
      "baryon"
    ]
  },
  {
    "id": "mcq-baryon",
    "type": "meaning-mcq",
    "wordIds": [
      "baryon"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "baryon",
    "options": [
      "重子（粒子物理：由三个夸克构成的强子）",
      "男中音；男中音歌手",
      "气压计，晴雨表",
      "气压的，气压计的"
    ],
    "optionWordIds": [
      "baryon",
      "baritone",
      "barometer",
      "barometric"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-baryon",
    "type": "spell",
    "wordIds": [
      "baryon"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "重子（粒子物理：由三个夸克构成的强子）",
    "rootHint": "bar = 重压·秤砣",
    "accepted": [
      "baryon"
    ]
  },
  {
    "id": "cloze-bar-baryon",
    "type": "cloze",
    "wordIds": [
      "baryon"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A proton counts as one ____ because it is built from three quarks.",
    "requiredPos": "n",
    "correctWordId": "baryon",
    "options": [
      "bariatric",
      "volitional",
      "baryon",
      "barometric"
    ]
  },
  {
    "id": "mcq-barometric",
    "type": "meaning-mcq",
    "wordIds": [
      "barometric"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "barometric",
    "options": [
      "男中音；男中音歌手",
      "气压计，晴雨表",
      "气压的，气压计的",
      "重子（粒子物理：由三个夸克构成的强子）"
    ],
    "optionWordIds": [
      "baritone",
      "barometer",
      "barometric",
      "baryon"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-barometric",
    "type": "spell",
    "wordIds": [
      "barometric"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "气压的，气压计的",
    "rootHint": "bar = 重压·秤砣",
    "accepted": [
      "barometric"
    ]
  },
  {
    "id": "cloze-bar-barometric",
    "type": "cloze",
    "wordIds": [
      "barometric"
    ],
    "rootIds": [
      "bar"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The pilot rejected the flight plan when ____ pressure dropped below the safe limit.",
    "requiredPos": "adj",
    "correctWordId": "barometric",
    "options": [
      "barometer",
      "baryon",
      "barometric",
      "baritone"
    ]
  },
  {
    "id": "mm-bar",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "bar"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bar' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "bar",
    "options": [
      "投石·抛掷",
      "重压·秤砣",
      "光·照亮",
      "停留·恒在"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-method",
    "type": "meaning-mcq",
    "wordIds": [
      "method"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "method",
    "options": [
      "一段时间，时期；周期；句号",
      "方法论，研究方法体系",
      "（电视剧等的）一集；插曲，事件",
      "方法，办法"
    ],
    "optionWordIds": [
      "period",
      "methodology",
      "episode",
      "method"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-method",
    "type": "spell",
    "wordIds": [
      "method"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "方法，办法",
    "rootHint": "hod = 道路·行程",
    "accepted": [
      "method"
    ]
  },
  {
    "id": "cloze-hod-method",
    "type": "cloze",
    "wordIds": [
      "method"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The teacher showed us a ____ for memorizing irregular verbs by grouping them by sound.",
    "requiredPos": "n",
    "correctWordId": "method",
    "options": [
      "expand",
      "mental",
      "method",
      "verify"
    ]
  },
  {
    "id": "mcq-methodology",
    "type": "meaning-mcq",
    "wordIds": [
      "methodology"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "methodology",
    "options": [
      "方法论，研究方法体系",
      "方法，办法",
      "阴极（电解池或电子器件中电流流入的电极）",
      "（电视剧等的）一集；插曲，事件"
    ],
    "optionWordIds": [
      "methodology",
      "method",
      "cathode",
      "episode"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-methodology",
    "type": "spell",
    "wordIds": [
      "methodology"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "方法论，研究方法体系",
    "rootHint": "hod = 道路·行程",
    "accepted": [
      "methodology"
    ]
  },
  {
    "id": "cloze-hod-methodology",
    "type": "cloze",
    "wordIds": [
      "methodology"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The doctoral panel rejected the proposal because its ____ chapter never explained how the sample was chosen.",
    "requiredPos": "n",
    "correctWordId": "methodology",
    "options": [
      "respond",
      "accrescent",
      "methodology",
      "lucid"
    ]
  },
  {
    "id": "mcq-episode",
    "type": "meaning-mcq",
    "wordIds": [
      "episode"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "episode",
    "options": [
      "（电视剧等的）一集；插曲，事件",
      "方法论，研究方法体系",
      "一段时间，时期；周期；句号",
      "阴极（电解池或电子器件中电流流入的电极）"
    ],
    "optionWordIds": [
      "episode",
      "methodology",
      "period",
      "cathode"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-episode",
    "type": "spell",
    "wordIds": [
      "episode"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（电视剧等的）一集；插曲，事件",
    "rootHint": "hod = 道路·行程",
    "accepted": [
      "episode"
    ]
  },
  {
    "id": "cloze-hod-episode",
    "type": "cloze",
    "wordIds": [
      "episode"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Fans were disappointed when the streaming service dropped the ____ mid-season without warning.",
    "requiredPos": "n",
    "correctWordId": "episode",
    "options": [
      "prejudicial",
      "abnormal",
      "episode",
      "procure"
    ]
  },
  {
    "id": "mcq-cathode",
    "type": "meaning-mcq",
    "wordIds": [
      "cathode"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cathode",
    "options": [
      "一段时间，时期；周期；句号",
      "方法，办法",
      "阴极（电解池或电子器件中电流流入的电极）",
      "方法论，研究方法体系"
    ],
    "optionWordIds": [
      "period",
      "method",
      "cathode",
      "methodology"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-cathode",
    "type": "spell",
    "wordIds": [
      "cathode"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "阴极（电解池或电子器件中电流流入的电极）",
    "rootHint": "hod = 道路·行程",
    "accepted": [
      "cathode"
    ]
  },
  {
    "id": "cloze-hod-cathode",
    "type": "cloze",
    "wordIds": [
      "cathode"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the electrolysis tank, bubbles formed at the anode while metal plated onto the ____.",
    "requiredPos": "n",
    "correctWordId": "cathode",
    "options": [
      "cathode",
      "kinetic",
      "verify",
      "innocuous"
    ]
  },
  {
    "id": "mcq-period",
    "type": "meaning-mcq",
    "wordIds": [
      "period"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "period",
    "options": [
      "（电视剧等的）一集；插曲，事件",
      "方法论，研究方法体系",
      "一段时间，时期；周期；句号",
      "方法，办法"
    ],
    "optionWordIds": [
      "episode",
      "methodology",
      "period",
      "method"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-period",
    "type": "spell",
    "wordIds": [
      "period"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "一段时间，时期；周期；句号",
    "rootHint": "hod = 道路·行程",
    "accepted": [
      "period"
    ]
  },
  {
    "id": "cloze-hod-period",
    "type": "cloze",
    "wordIds": [
      "period"
    ],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The landlord offered a one-month rent-free ____ while the shopfront was being repainted.",
    "requiredPos": "n",
    "correctWordId": "period",
    "options": [
      "superjacent",
      "period",
      "orthopedic",
      "subterranean"
    ]
  },
  {
    "id": "mm-hod",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "hod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hod' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hod",
    "options": [
      "灰白·斑白",
      "道路·行程",
      "熄灭·区隔",
      "出生·天生"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-helicopter",
    "type": "meaning-mcq",
    "wordIds": [
      "helicopter"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "helicopter",
    "options": [
      "翼龙（已灭绝的会飞爬行动物，非恐龙）",
      "翼手龙（翼龙的一类，翼膜由延长的第四指撑起）",
      "无翅的，无翼的（动植物学）",
      "直升机"
    ],
    "optionWordIds": [
      "pterosaur",
      "pterodactyl",
      "apterous",
      "helicopter"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-helicopter",
    "type": "spell",
    "wordIds": [
      "helicopter"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "直升机",
    "rootHint": "pter = 翅膀·羽翼",
    "accepted": [
      "helicopter"
    ]
  },
  {
    "id": "cloze-pter-helicopter",
    "type": "cloze",
    "wordIds": [
      "helicopter"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Rescuers lowered a ____ over the flooded valley to reach the cut-off village.",
    "requiredPos": "n",
    "correctWordId": "helicopter",
    "options": [
      "apterous",
      "pterygoid",
      "scribble",
      "helicopter"
    ]
  },
  {
    "id": "mcq-pterodactyl",
    "type": "meaning-mcq",
    "wordIds": [
      "pterodactyl"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pterodactyl",
    "options": [
      "翼手龙（翼龙的一类，翼膜由延长的第四指撑起）",
      "直升机",
      "翼龙（已灭绝的会飞爬行动物，非恐龙）",
      "无翅的，无翼的（动植物学）"
    ],
    "optionWordIds": [
      "pterodactyl",
      "helicopter",
      "pterosaur",
      "apterous"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-pterodactyl",
    "type": "spell",
    "wordIds": [
      "pterodactyl"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "翼手龙（翼龙的一类，翼膜由延长的第四指撑起）",
    "rootHint": "pter = 翅膀·羽翼",
    "accepted": [
      "pterodactyl"
    ]
  },
  {
    "id": "cloze-pter-pterodactyl",
    "type": "cloze",
    "wordIds": [
      "pterodactyl"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The children called it a ____ because its wing is held open by one giant finger.",
    "requiredPos": "n",
    "correctWordId": "pterodactyl",
    "options": [
      "apterous",
      "pterodactyl",
      "pterygoid",
      "respond"
    ]
  },
  {
    "id": "mcq-pterosaur",
    "type": "meaning-mcq",
    "wordIds": [
      "pterosaur"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pterosaur",
    "options": [
      "直升机",
      "无翅的，无翼的（动植物学）",
      "翼龙（已灭绝的会飞爬行动物，非恐龙）",
      "翼手龙（翼龙的一类，翼膜由延长的第四指撑起）"
    ],
    "optionWordIds": [
      "helicopter",
      "apterous",
      "pterosaur",
      "pterodactyl"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-pterosaur",
    "type": "spell",
    "wordIds": [
      "pterosaur"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "翼龙（已灭绝的会飞爬行动物，非恐龙）",
    "rootHint": "pter = 翅膀·羽翼",
    "accepted": [
      "pterosaur"
    ]
  },
  {
    "id": "cloze-pter-pterosaur",
    "type": "cloze",
    "wordIds": [
      "pterosaur"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The museum label identified the skeleton as a ____ — a winged lizard, not a dinosaur.",
    "requiredPos": "n",
    "correctWordId": "pterosaur",
    "options": [
      "append",
      "pterosaur",
      "apterous",
      "pterygoid"
    ]
  },
  {
    "id": "mcq-pterygoid",
    "type": "meaning-mcq",
    "wordIds": [
      "pterygoid"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pterygoid",
    "options": [
      "翼状的，似翼的（解剖学：翼突的）",
      "无翅的，无翼的（动植物学）",
      "翼手龙（翼龙的一类，翼膜由延长的第四指撑起）",
      "翼龙（已灭绝的会飞爬行动物，非恐龙）"
    ],
    "optionWordIds": [
      "pterygoid",
      "apterous",
      "pterodactyl",
      "pterosaur"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-pterygoid",
    "type": "spell",
    "wordIds": [
      "pterygoid"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "翼状的，似翼的（解剖学：翼突的）",
    "rootHint": "pter = 翅膀·羽翼",
    "accepted": [
      "pterygoid"
    ]
  },
  {
    "id": "cloze-pter-pterygoid",
    "type": "cloze",
    "wordIds": [
      "pterygoid"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The dentist pointed to the ____ foramen on the X-ray before numbing the area.",
    "requiredPos": "adj",
    "correctWordId": "pterygoid",
    "options": [
      "pterygoid",
      "helicopter",
      "pterodactyl",
      "pterosaur"
    ]
  },
  {
    "id": "mcq-apterous",
    "type": "meaning-mcq",
    "wordIds": [
      "apterous"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "apterous",
    "options": [
      "翼状的，似翼的（解剖学：翼突的）",
      "无翅的，无翼的（动植物学）",
      "翼龙（已灭绝的会飞爬行动物，非恐龙）",
      "直升机"
    ],
    "optionWordIds": [
      "pterygoid",
      "apterous",
      "pterosaur",
      "helicopter"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-apterous",
    "type": "spell",
    "wordIds": [
      "apterous"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "无翅的，无翼的（动植物学）",
    "rootHint": "pter = 翅膀·羽翼",
    "accepted": [
      "apterous"
    ]
  },
  {
    "id": "cloze-pter-apterous",
    "type": "cloze",
    "wordIds": [
      "apterous"
    ],
    "rootIds": [
      "pter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Scientists were puzzled that the cave beetles were all ____, though their surface relatives could fly.",
    "requiredPos": "adj",
    "correctWordId": "apterous",
    "options": [
      "helicopter",
      "pterodactyl",
      "pterosaur",
      "apterous"
    ]
  },
  {
    "id": "mm-pter",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "pter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pter' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pter",
    "options": [
      "胚芽·萌发",
      "遣使·委派",
      "翅膀·羽翼",
      "养育·滋养"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-rheumatism",
    "type": "meaning-mcq",
    "wordIds": [
      "rheumatism"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "rheumatism",
    "options": [
      "风湿病（关节、肌肉的慢性疼痛，旧称“体液乱流”之病）",
      "（眼、鼻流出的）稀薄黏液，眵泪",
      "患风湿的，风湿性的；（口语）阴雨天酸痛发作的",
      "多话症，话痨（病理性的喋喋不休）"
    ],
    "optionWordIds": [
      "rheumatism",
      "rheum",
      "rheumatic",
      "logorrhea"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-rheumatism",
    "type": "spell",
    "wordIds": [
      "rheumatism"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "风湿病（关节、肌肉的慢性疼痛，旧称“体液乱流”之病）",
    "rootHint": "rhe = 流动·流淌",
    "accepted": [
      "rheumatism"
    ]
  },
  {
    "id": "cloze-rhe-rheumatism",
    "type": "cloze",
    "wordIds": [
      "rheumatism"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her grandmother said swimming in the heated pool eased the ____ in her shoulders.",
    "requiredPos": "n",
    "correctWordId": "rheumatism",
    "options": [
      "rheumatism",
      "rheumatic",
      "achromatic",
      "manifest"
    ]
  },
  {
    "id": "mcq-rheumatic",
    "type": "meaning-mcq",
    "wordIds": [
      "rheumatic"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "rheumatic",
    "options": [
      "多话症，话痨（病理性的喋喋不休）",
      "患风湿的，风湿性的；（口语）阴雨天酸痛发作的",
      "（眼、鼻流出的）稀薄黏液，眵泪",
      "流变学（研究物质流动与变形规律的学科）"
    ],
    "optionWordIds": [
      "logorrhea",
      "rheumatic",
      "rheum",
      "rheology"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-rheumatic",
    "type": "spell",
    "wordIds": [
      "rheumatic"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "患风湿的，风湿性的；（口语）阴雨天酸痛发作的",
    "rootHint": "rhe = 流动·流淌",
    "accepted": [
      "rheumatic"
    ]
  },
  {
    "id": "cloze-rhe-rheumatic",
    "type": "cloze",
    "wordIds": [
      "rheumatic"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Untreated strep throat can sometimes trigger ____ fever in children.",
    "requiredPos": "adj",
    "correctWordId": "rheumatic",
    "options": [
      "logorrhea",
      "rheumatism",
      "rheology",
      "rheumatic"
    ]
  },
  {
    "id": "mcq-rheum",
    "type": "meaning-mcq",
    "wordIds": [
      "rheum"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "rheum",
    "options": [
      "流变学（研究物质流动与变形规律的学科）",
      "（眼、鼻流出的）稀薄黏液，眵泪",
      "多话症，话痨（病理性的喋喋不休）",
      "患风湿的，风湿性的；（口语）阴雨天酸痛发作的"
    ],
    "optionWordIds": [
      "rheology",
      "rheum",
      "logorrhea",
      "rheumatic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-rheum",
    "type": "spell",
    "wordIds": [
      "rheum"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（眼、鼻流出的）稀薄黏液，眵泪",
    "rootHint": "rhe = 流动·流淌",
    "accepted": [
      "rheum"
    ]
  },
  {
    "id": "cloze-rhe-rheum",
    "type": "cloze",
    "wordIds": [
      "rheum"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He wiped the morning ____ from his eyes before putting on his glasses.",
    "requiredPos": "n",
    "correctWordId": "rheum",
    "options": [
      "unanimous",
      "rheumatic",
      "rheum",
      "collapse"
    ]
  },
  {
    "id": "mcq-rheology",
    "type": "meaning-mcq",
    "wordIds": [
      "rheology"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "rheology",
    "options": [
      "（眼、鼻流出的）稀薄黏液，眵泪",
      "流变学（研究物质流动与变形规律的学科）",
      "患风湿的，风湿性的；（口语）阴雨天酸痛发作的",
      "多话症，话痨（病理性的喋喋不休）"
    ],
    "optionWordIds": [
      "rheum",
      "rheology",
      "rheumatic",
      "logorrhea"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-rheology",
    "type": "spell",
    "wordIds": [
      "rheology"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "流变学（研究物质流动与变形规律的学科）",
    "rootHint": "rhe = 流动·流淌",
    "accepted": [
      "rheology"
    ]
  },
  {
    "id": "cloze-rhe-rheology",
    "type": "cloze",
    "wordIds": [
      "rheology"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The company hired a specialist in food ____ to stop the sauce separating in the jar.",
    "requiredPos": "n",
    "correctWordId": "rheology",
    "options": [
      "rheumatic",
      "evident",
      "orthotic",
      "rheology"
    ]
  },
  {
    "id": "mcq-logorrhea",
    "type": "meaning-mcq",
    "wordIds": [
      "logorrhea"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "logorrhea",
    "options": [
      "患风湿的，风湿性的；（口语）阴雨天酸痛发作的",
      "多话症，话痨（病理性的喋喋不休）",
      "（眼、鼻流出的）稀薄黏液，眵泪",
      "风湿病（关节、肌肉的慢性疼痛，旧称“体液乱流”之病）"
    ],
    "optionWordIds": [
      "rheumatic",
      "logorrhea",
      "rheum",
      "rheumatism"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-logorrhea",
    "type": "spell",
    "wordIds": [
      "logorrhea"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多话症，话痨（病理性的喋喋不休）",
    "rootHint": "rhe = 流动·流淌",
    "accepted": [
      "logorrhea"
    ]
  },
  {
    "id": "cloze-rhe-logorrhea",
    "type": "cloze",
    "wordIds": [
      "logorrhea"
    ],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The interview ran over because the guest’s ____ gave the host no chance to ask the closing question.",
    "requiredPos": "n",
    "correctWordId": "logorrhea",
    "options": [
      "formal",
      "logorrhea",
      "rheumatic",
      "intrude"
    ]
  },
  {
    "id": "mm-rhe",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "rhe"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'rhe' group-34"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "rhe",
    "options": [
      "民众·人口",
      "流动·流淌",
      "蛇·蜿蜒",
      "劈开·切分"
    ],
    "correctIndex": 1
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-merge-merge",
    "translation": "编辑们选择把体育编辑部与都市编辑部合并，以节省印刷成本。",
    "explanation": "chose to ____ the sports desk with the city desk 中空位在 to 之后用动词原形、带宾语 the sports desk，with the city desk 表示“与…并到一起”，语义是把两个部门合成一个；merge-(mergō 浸入彼此、边界消失) 正是“并入彼此”，故选 merge。emerge 虽为动词却是不及物动词、接不住 the sports desk 这个宾语，且语义是“出现”；emergency 是名词、emergent 是形容词，词性都不合 to 之后的动词位；submerge 虽为及物动词却表示“淹没”，与两个编辑部无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-merge-emerge",
    "translation": "一场罕见的野火过后，一株稀有兰花才会从林地上冒出来。",
    "explanation": "will ____ from the forest floor 中空位在情态动词 will 之后用动词原形，from the forest floor 表示“从地面某处出来”，语义是植物破土现身；e-(ex- 向外) + merg(没入之处) 即“从没入处浮出”，故选 emerge。submerge 语义正好相反（沉入地下/水下），emergency 是名词、emergent 是形容词，词性都不合 will 之后的谓语位；merge 是及物动词、不能接 from 短语表“出现”，且“合并森林地面”不成话。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-merge-emergency",
    "translation": "水管爆裂时，管理员按下了紧急按钮，楼里的人几分钟内就撤空了。",
    "explanation": "pressed the ____ button 中空位位于 the 与 button 之间，作名词定语构成固定场景“按下紧急按钮”，building emptied 说明按钮的功能是应急疏散；emerg(浮出水面的危急状态) + -ency(-entia 抽象名词) → 紧急情况，故选 emergency。merge / emerge / submerge 是动词、emergent 是形容词，都不能像 emergency 那样以名词作定语表示“紧急”这一用途，且 emergent 表“新兴的”，与按钮的疏散功能不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-merge-submerge",
    "translation": "潜水员找到了那艘残骸，水流已经开始把旧码头泡进水里。",
    "explanation": "had begun to ____ the old landing stage 中空位在 begun to 之后用动词原形、带宾语 the old landing stage（旧码头），where 引导水流作用于码头的地点，语义是把码头泡到水下；sub-(在…之下) + merge(浸入) 即“没入水下”，故选 submerge。merge 表“合并”，不会与码头搭配；emerge 语义相反（浮出）；emergency 是名词、emergent 是形容词，词性都不合 begun to 之后的动词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-merge-emergent",
    "translation": "报告把那些增速超过全球平均水平的新兴经济体排了名。",
    "explanation": "ranks ____ economies 中空位在 ranks 之后、economies 之前作前置定语，whose growth is outpacing the global average 说明这些经济体增长快、刚刚崛起；e-(向外浮出) + merg + -ent(正在…的) 即“正在浮出水面的”，故选 emergent。merge / emerge / emergency / submerge 均非形容词（emerge 是不及物动词、不能修饰 economies），语义上也没有一个能表示“新兴”这一发展状态。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-bar-baritone",
    "translation": "合唱团仍需要有人把男中音声部稳稳唱到最后一段副歌。",
    "explanation": "hold the ____ part through the final chorus 中空位被 the 与 part 夹住，作声部名称的名词，hold a part 指“唱稳某个声部”；bari-(βαρύς 重) + tone(τόνος 音) 即“重而低的音”，故选 baritone。barometer 是气压计、baryon 是粒子，都不是声部；bariatric 与 barometric 是形容词，不能作 the … part 里的声部名，且语义与歌唱无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-bar-barometer",
    "translation": "祖父每晚都要敲一敲墙上那台气压计的玻璃罩，才决定要不要拿伞。",
    "explanation": "tapped the glass of the wall ____ 中空位是挂在墙上的仪器，tapped the glass（敲玻璃罩）是老式气象仪器的典型动作，before reaching for his umbrella 说明它预报天气；baro-(βάρος 气压) + -meter(μέτρον 测量仪) 即气压计，故选 barometer。baritone 是歌手、baryon 是粒子，均非墙上的表；bariatric / barometric 是形容词，不能作 wall 之后的名词，且 barometric 需要接 pressure 才成话。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-bar-bariatric",
    "translation": "外科医生在安排术前检查前，先解释了减肥手术的风险。",
    "explanation": "risks of ____ surgery before booking the pre-operative tests 中空位在 of 与 surgery 之间作定语，pre-operative tests（术前检查）与 surgeon（外科医生）说明这是一场减重手术；bari-(βαρύς 重，指超重) + -atric(ἰατρός 医) 即“治肥胖的医”，故选 bariatric。baritone / barometer / baryon 是名词、修饰不了 surgery；barometric 是形容词但意为“气压的”，“气压手术”不成话。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-bar-baryon",
    "translation": "质子算作一个重子，因为它由三个夸克构成。",
    "explanation": "counts as one ____ because it is built from three quarks 中空位是被 one 修饰的单数名词，because 从句给出的正是重子的定义（由三个夸克构成的强子）；bary-(βαρύς 重) + -on(粒子尾) 即“重粒子”，故选 baryon。baritone（歌手）与 barometer（气压计）是日常名词、与夸克无关；bariatric / barometric 是形容词，不能作 one 之后的名词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-bar-barometric",
    "translation": "气压降到安全限度以下时，飞行员否决了那份飞行计划。",
    "explanation": "when ____ pressure dropped below the safe limit 中空位在 pressure 之前作定语，dropped below the safe limit 是仪表读数下降、与飞行员拒飞的语境相合；baro-(βάρος 气压) + -metric(-μετρικός 测量的) 即“气压的”，故选 barometric。barometer 是名词，名词作定语时应说 the barometer showed… 而非 barometer pressure；baritone / bariatric / baryon 语义均与飞行仪表无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-hod-method",
    "translation": "老师教了我们一种按读音给不规则动词分组来记忆的方法。",
    "explanation": "a ____ for memorizing irregular verbs 中空位是 a 之后、for 之前的名词，语义是“记忆不规则动词的一种具体做法”；meth-(μετά 循迹) + od-(ὁδός 路) 即“循路而行”，故选 method。methodology 指成体系的方法论、层级高于日常的“一种做法”，a methodology for… 不合这一语境；episode 是一集、cathode 是电极、period 是时期，都不能表示“做法”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-hod-methodology",
    "translation": "博士论文答辩委员会驳回了那份提案，因为它的方法论一章从未解释样本如何选取。",
    "explanation": "because its ____ chapter never explained how the sample was chosen 中空位是 its 之后、chapter 之前的名词，一整章专门交代“样本怎么选”正是研究方法论的论证对象，且 methodology chapter 是学术写作的固定说法；method(具体做法) + -ology(-λογία 学问) 即“方法论”，故选 methodology。单个 method 是一项操作，撑不起一整章的方法论证；episode/cathode/period 是名词但与论文章节无关，词义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-hod-episode",
    "translation": "流媒体平台毫无预告地下架了那一集，粉丝们很失望。",
    "explanation": "dropped the ____ mid-season 中空位是 the 之后的单数名词，mid-season（季中）与 streaming service（流媒体平台）说明被下架的是播出单位“一集”；epi-(岔入) + sod-(路，希腊 εἰς「进入」融合其中) 即“走入其间的一段岔路”，故选 episode。period 是时期、method 是方法、methodology 是方法论，cathode 是电极，都不是能被下架的节目段落，语义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-hod-cathode",
    "translation": "电解槽里，阳极冒出气泡，金属同时沉积到阴极上。",
    "explanation": "while metal plated onto the ____ 中空位是 onto 之后的名词，while 前后是电解池里两个相对的电极，anode（阳极）已经给出，与之配对的自然是阴极；cath-(κατά 向下) + ode-(ὁδός 路) 即“下行之路”，故选 cathode。method/methodology/episode/period 都不是电极，也不能承接“金属沉积其上”的位置，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-hod-period",
    "translation": "店面重新粉刷期间，房东给了一个月的免租期。",
    "explanation": "a one-month rent-free ____ 中空位被 one-month（为期一个月）与 rent-free（免租）修饰，说明它是一段时间；peri-(περί 环绕) + od-(ὁδός 行程) 即“绕行一周走完的那段路→一段时间”，故选 period。method/methodology 是“做法”，episode 是“一集”，cathode 是“电极”，都不能被 one-month 修饰成免租时段，词性虽同为名词但语义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-pter-helicopter",
    "translation": "救援人员在洪泛山谷上空放下一架直升机，抵达被隔断的村庄。",
    "explanation": "lowered a ____ over the flooded valley 中空位是 a 之后的单数名词，over the flooded valley（在洪泛山谷上空）与 to reach the cut-off village（抵达被隔断的村庄）说明它是一架执行吊放任务的飞行器；helico-(ἕλιξ 螺旋) + pter-(πτερόν 翅膀) 即“螺旋转动的翅膀→直升机”，故选 helicopter。pterosaur / pterodactyl 是古生物、pterygoid / apterous 是形容词，词性与语义都不合“被放下、够到村庄”的救援语境。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-pter-pterodactyl",
    "translation": "孩子们管它叫翼手龙，因为它的翅膀由一根巨大的手指撑开。",
    "explanation": "called it a ____ because its wing is held open by one giant finger 中空位是 it 之后的名词，because 从句给出名字的来历——“翅膀由一根巨指撑开”；ptero-(翅膀) + -dactyl(δάκτυλος 手指) 即“翼指”，故选 pterodactyl。pterosaur 的名字意为“翼蜥”、与手指无关；pterygoid 与 apterous 是形容词、不能作 called it a 之后的名词，helicopter 是机器、没有手指撑翼。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-pter-pterosaur",
    "translation": "博物馆标签把这具骨架鉴定为翼龙——一种有翅膀的蜥蜴，而不是恐龙。",
    "explanation": "identified the skeleton as a ____ — a winged lizard, not a dinosaur 中空位是 as 之后的名词，破折号后的同位语直接给出释义“winged lizard（翼蜥）、not a dinosaur（不是恐龙）”；ptero-(翅膀) + -saur(σαῦρος 蜥蜴) 即“翼蜥→翼龙”，故选 pterosaur。pterodactyl 的名字意为“翼指”、释义不等于 winged lizard；pterygoid / apterous 是形容词，helicopter 是机器，都不能与“不是恐龙”的古生物同位语搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-pter-pterygoid",
    "translation": "牙医在麻醉该区域前，指着 X 光片上的翼突孔。",
    "explanation": "pointed to the ____ foramen on the X-ray 中空位在 the 与 foramen 之间作名词定语，dentist 与 X-ray 说明这是颌面部解剖结构；pteryg-(πτέρυξ 翼) + -oid(-ειδής 如…形状) 即“翼状的”，故选 pterygoid。apterous 意为“无翅的”、与骨头形状无关；helicopter / pterodactyl / pterosaur 是名词、不能修饰 foramen，词性与语义都不合“在 X 光片上指出某个孔”的语境。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-pter-apterous",
    "translation": "科学家感到困惑：这些洞穴甲虫都没有翅膀，可它们在地表的近亲却会飞。",
    "explanation": "the cave beetles were all ____ , though their surface relatives could fly 中空位在 were all 之后作形容词表语，though…could fly 构成“本该会飞却没有翅膀”的让步反差；a-(ἀ- 无) + pter-(翅膀) + -ous 即“无翅的”，故选 apterous。pterygoid 意为“翼状的”、有形状而无否定，接不上 could fly 的反差；helicopter / pterodactyl / pterosaur 是名词，词性都不合表语位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-rhe-rheumatism",
    "translation": "她祖母说，在温水泳池里游泳缓解了她肩膀的风湿疼痛。",
    "explanation": "eased the ____ in her shoulders 中空位是 the 之后的名词，eased（缓解）与 in her shoulders（在肩膀上）说明它是一种折磨肩部的病痛；rheumat-(ῥεῦμα 体液流动) + -ism(-ισμός 病症) 即“体液乱流之病→风湿病”，故选 rheumatism。rheumatic 是形容词、不能作 the 之后的名词；rheum 是稀涕、不会长在肩膀上；rheology 是学科、logorrhea 是话痨，语义都不合“缓解某处疼痛”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-rhe-rheumatic",
    "translation": "链球菌性咽炎若不治疗，有时会引发儿童风湿热。",
    "explanation": "trigger ____ fever in children 中空位在 fever 之前作定语，strep throat（链球菌性咽炎）未治疗后的并发症正是风湿热，rheumatic fever 是医学固定术语；rheumat-(体液流动) + -ic(-ικός …的) 即“风湿性的”，故选 rheumatic。rheumatism 是名词，“rheumatism fever” 不是术语（正确说法为 rheumatic fever）；rheum（稀涕）、rheology（学科）、logorrhea（话痨）均不能修饰 fever 表示这一并发症。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-rhe-rheum",
    "translation": "他擦掉眼角早晨的眵泪，才戴上眼镜。",
    "explanation": "wiped the morning ____ from his eyes 中空位是 the morning 之后的名词，wiped…from his eyes 是擦去眼部分泌物的动作；rheum-(ῥεῦμα 流动之体液，经拉丁 rheuma) 即“眼眵、稀涕”，故选 rheum。rheumatism / rheology / logorrhea 都是较长术语、不能被“从眼睛擦去”，rheumatic 是形容词、不能作 the morning 之后的名词，词性与语义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-rhe-rheology",
    "translation": "公司雇了一位食品流变学专家，以防止酱料在瓶中分层。",
    "explanation": "a specialist in food ____ 中空位是 in food 之后的名词，specialist（专家）说明它是一门学问，stop the sauce separating（防止酱料分层）正是食品流变学的典型应用；rheo-(ῥέω 流) + -logy(-λογία 学) 即“流变学”，故选 rheology。rheumatism / rheum 是病症或分泌物、不能与 food 搭配成学科；logorrhea 是多话症、与食品无关；rheumatic 是形容词、不能作 specialist in 之后的名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "questionId": "cloze-rhe-logorrhea",
    "translation": "采访超时了，因为嘉宾的话痨让主持人没机会问最后一个问题。",
    "explanation": "because the guest’s ____ gave the host no chance 中空位是 the guest’s 之后的名词、作 gave 的主语，gave the host no chance（让主持人插不上话）说明它是一种说个不停的表现；logo-(λόγος 言语) + -rrhea(ῥοία 流动) 即“言语流个不停→多话症”，故选 logorrhea。rheumatism 是风湿病、rheum 是稀涕、rheology 是学科，都不能“不给主持人机会”；rheumatic 是形容词，词性也不合 the guest’s 之后的名词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "merge",
    "senses": [
      {
        "sense": "浸入彼此",
        "gloss": "mergō：两股水没入彼此、边界消失",
        "hook": "两杯不同颜色的墨水倒进同一只玻璃缸",
        "words": [
          "merge"
        ]
      },
      {
        "sense": "浮出水面",
        "gloss": "ēmergō：从没入之处向外出来",
        "hook": "潜水员破水而出的那一瞬",
        "words": [
          "emerge"
        ]
      },
      {
        "sense": "危急浮出",
        "gloss": "emergentia：再也沉不下去的危急状态",
        "hook": "厨房冒烟时拔插头、盖灭火毯的几秒钟",
        "words": [
          "emergency"
        ]
      },
      {
        "sense": "沉入水下",
        "gloss": "submergere：往水面之下没进去",
        "hook": "洪水漫过堤坝，只剩向日葵花盘露在水上",
        "words": [
          "submerge"
        ]
      },
      {
        "sense": "正在浮出",
        "gloss": "ēmergēns：正在从水面之下浮出来",
        "hook": "头盔破水而出、还没完全露出的那一刻",
        "words": [
          "emergent"
        ]
      }
    ],
    "memoryHook": "mergo 浸入·沉没：先 submerge(沉下去)，浮上来是 emerge，正在浮出的是 emergent，浮出水面的危急时刻叫 emergency，而两股水没入彼此就 merge 了——五个词全在同一条水线上，方向与词性决定词义。",
    "analogies": [
      "emerge 与 submerge 是 merg- 的一上一下：一个是往外浮出来，一个是往水下沉进去，反义同根。",
      "emerge 与 emergency 是 merg- 的动词与名词：emerge 是“浮出来”这个动作，emergency 是浮出水面那一刻的危急局面。",
      "emergency 与 emergent 是“状态名词”与“进行形容词”：emergency 是已经发生的紧急情况，emergent 强调“正在浮出”的过程。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "rootId": "bar",
    "senses": [
      {
        "sense": "音之重",
        "gloss": "βαρύτονος：音调低而厚重",
        "hook": "合唱排练里压得住全场的那个中间声部",
        "words": [
          "baritone"
        ]
      },
      {
        "sense": "量重之器",
        "gloss": "βάρος + μέτρον：量空气重量（压力）的仪器",
        "hook": "祖父敲玻璃罩看指针再决定带不带伞",
        "words": [
          "barometer"
        ]
      },
      {
        "sense": "治重之医",
        "gloss": "βαρύς + ἰατρός：处理超重的医学",
        "hook": "体检单被圈出的体重与那张转诊单",
        "words": [
          "bariatric"
        ]
      },
      {
        "sense": "重的粒子",
        "gloss": "bary- + -on：由三个夸克构成的强子",
        "hook": "老师把粒子分成轻子、介子、重子三筐",
        "words": [
          "baryon"
        ]
      },
      {
        "sense": "测压的",
        "gloss": "βάρος + -μετρικός：与气压测量相关的",
        "hook": "飞行员起飞前念出的那串气压读数",
        "words": [
          "barometric"
        ]
      }
    ],
    "memoryHook": "βαρύς / βάρος「重·压力」：baritone 是重的音，barometer 是量重（气压）的表，barometric 是那读数的形容词，bariatric 是治重（肥胖）的医，baryon 是重的粒子——“重”被安在音、表、医、粒子四把不同的秤上。",
    "analogies": [
      "barometer 与 barometric 是“仪器”与“读数的”：一个是量气压的那只表，一个是气压读数本身的形容词。",
      "baritone 与 bariatric 都以 bari- 起头却义分两向：前者把“重”用在音色上，后者把“重”用在体重上，词尾 -tone / -atric 决定去向。",
      "baritone 与 baryon 是“重”的日常与物理两副面孔：一个是听得见的低音，一个是秤不出来的重粒子。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "rootId": "hod",
    "senses": [
      {
        "sense": "循路而行",
        "gloss": "μετά + ὁδός：循着一条路往前走",
        "hook": "照着手绘路线图找到山里的民宿",
        "words": [
          "method"
        ]
      },
      {
        "sense": "方法之学",
        "gloss": "method + -ology：关于怎么选路、怎么走路的学问",
        "hook": "两个调查组争的不是答案而是问卷与访谈",
        "words": [
          "methodology"
        ]
      },
      {
        "sense": "走入其间",
        "gloss": "ἐπί + εἰς + ὁδός：走入其间的一段岔路",
        "hook": "追剧时进度条只剩一小截的插曲",
        "words": [
          "episode"
        ]
      },
      {
        "sense": "下行之路",
        "gloss": "κατά + ὁδός：往下走的那条路",
        "hook": "电池上标 cath-ode 的那一端",
        "words": [
          "cathode"
        ]
      },
      {
        "sense": "绕行一周",
        "gloss": "περί + ὁδός：绕一圈所走完的那段路",
        "hook": "操场起跑线：跑回原点的那一格",
        "words": [
          "period"
        ]
      }
    ],
    "memoryHook": "ὁδός 道路·行程：循着路走是 method，研究怎么走路是 methodology，从旁边走入其间的一段岔路是 episode，往下走的那条路是 cathode，绕行一周的那段路是 period——路一变方向，词就换了一身，episode 与 period（走入其间 / 绕行一周）是本根教学主线。",
    "analogies": [
      "episode 与 period 是 hod- 的一入一绕：episode 是从旁边走进去的一段岔路，period 是绕一整圈回到原点的行程。",
      "method 与 methodology 是 hod- 的“走法”与“关于走法的学问”：method 是某一条路怎么走，methodology 是凭什么选这条路。",
      "cathode 与 period 都靠方向定词义：cath- 是“往下走”的那条路（阴极），peri- 是“绕一圈”的那段路（周期），前缀的方向感直接写进词义。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "rootId": "pter",
    "senses": [
      {
        "sense": "螺旋之翼",
        "gloss": "ἕλιξ + πτερόν：靠螺旋方式转动的翅膀",
        "hook": "停机坪上转成一圈虚影的桨叶",
        "words": [
          "helicopter"
        ]
      },
      {
        "sense": "翼指",
        "gloss": "πτερόν + δάκτυλος：像手指一样撑起翼膜",
        "hook": "骨架里从肩头伸到翼尖的那根长指骨",
        "words": [
          "pterodactyl"
        ]
      },
      {
        "sense": "翼蜥",
        "gloss": "πτερόν + σαῦρος：长翅膀的蜥蜴",
        "hook": "四肢爬行像蜥蜴、展翼遮住沙滩的纪录片画面",
        "words": [
          "pterosaur"
        ]
      },
      {
        "sense": "如翼的",
        "gloss": "πτέρυξ + -ειδής：形状像翅膀的",
        "hook": "牙医口镜里颅底那两片垂下的小翼",
        "words": [
          "pterygoid"
        ]
      },
      {
        "sense": "无翅",
        "gloss": "ἀ- + πτερόν + -ous：不带翅膀属性的",
        "hook": "海滩上被孩子追着跑却飞不起来的甲虫",
        "words": [
          "apterous"
        ]
      }
    ],
    "memoryHook": "πτερόν / πτέρυξ「翅膀·羽翼」：螺旋的翅膀是直升机，像手指撑起的翅膀是翼手龙，像蜥蜴长出的翅膀是翼龙，长得像翅膀的骨头是翼突，把翅膀否定掉就是无翅的——pter- 一出场，后面跟的词决定了这是机器、化石、骨骼，还是缺席。",
    "analogies": [
      "pterodactyl 与 pterosaur 是 pter- 的“指”与“类”：一个名字点出撑翼的那根手指，一个名字点出它像蜥蜴的类属。",
      "pterygoid 与 apterous 是 pter- 的“似翼”与“无翼”：一个只借翅膀的形状，一个直接把翅膀拿掉。",
      "helicopter 与 pterodactyl 是 pter- 的“转”与“撑”：直升机的翼在旋转，翼手龙的翼被一根手指撑开，同 pter- 不同动作。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  },
  {
    "rootId": "rhe",
    "senses": [
      {
        "sense": "体液之流",
        "gloss": "ῥευματισμός：体液乱流所致的病",
        "hook": "阴雨天奶奶报时一样的膝盖",
        "words": [
          "rheumatism"
        ]
      },
      {
        "sense": "随流而痛",
        "gloss": "ῥευματικός：与体液流动相关的",
        "hook": "微波炉转过的护膝与回南天",
        "words": [
          "rheumatic"
        ]
      },
      {
        "sense": "眼鼻之流",
        "gloss": "ῥεῦμα：眼鼻流出的稀薄体液",
        "hook": "清晨必须先擦掉才能睁眼的眵泪",
        "words": [
          "rheum"
        ]
      },
      {
        "sense": "研究流",
        "gloss": "ῥέω + -λογία：研究万物怎么流的学问",
        "hook": "拍半天瓶底也不出来的番茄酱",
        "words": [
          "rheology"
        ]
      },
      {
        "sense": "言语之流",
        "gloss": "λόγος + ῥοία：话语流个不停",
        "hook": "会议里让主持人三次插不上话的那位同事",
        "words": [
          "logorrhea"
        ]
      }
    ],
    "memoryHook": "ῥέω 流动·流淌：体液流乱了是 rheumatism，得了这病的是 rheumatic，眼睛鼻子流出的稀涕是 rheum，研究万物怎么流是 rheology，话流个不停是 logorrhea——“流”换一个容器，就换一种病、一门学科或一个话痨。",
    "analogies": [
      "rheumatism 与 rheumatic 是 rhe- 的名词与形容词：一个是“体液乱流”造出的病，一个是这种病的属性，-ism / -ic 之差。",
      "rheum 与 rheumatism 是 rhe- 的“液”与“病”：rheum 是流出来的那份分泌物，rheumatism 是古人认定由流液失调引起的病症。",
      "rheology 与 logorrhea 是 rhe- 的“物”与“话”：一个研究番茄酱怎么流，一个形容话怎么说个不停，同一个“流”装进实验室与会议室。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-34.draft.ts（group-34）"
      ]
    }
  }
];
