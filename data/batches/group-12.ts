/**
 * 组批次 group-12（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "paternal",
    "surface": "paternal",
    "ipa": {
      "uk": "/pəˈtɜː.nəl/",
      "us": "/pəˈtɜɹ.nəl/"
    },
    "pos": "adj",
    "rootIds": [
      "pater"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 1,
    "gloss": "父亲的；父系的",
    "decomposition": [
      {
        "form": "patern",
        "lemma": "pater / patris",
        "type": "root",
        "lang": "latin",
        "coreImage": "父亲·祖先"
      },
      {
        "form": "al",
        "lemma": "-ālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "patern-(父亲) + -al(属于…的)：属于父亲或父系一侧的 → 父亲的、父系的",
    "mnemonic": "patern(父亲) + al(…的)：家族树上那条从父亲一侧垂下来的线，就是 paternal line（父系谱系）",
    "examples": [
      {
        "en": "The registry traced the surname through the paternal line.",
        "zh": "这份登记册沿着父系谱系追溯了该姓氏。"
      }
    ],
    "collocations": [
      "paternal line",
      "paternal grandfather",
      "paternal instincts"
    ],
    "synonyms": [
      "fatherly",
      "patrilineal"
    ],
    "antonyms": [
      "maternal",
      "matrilineal"
    ],
    "cognates": [
      "paternity",
      "patrimony",
      "patriarch",
      "paternoster"
    ],
    "irregularities": [
      "root-teaching-required：paternal 是 pater 根最直接的 B2 入口——patern-(父亲) + -al(…的) 字面就是“父亲的、父系的”，先建立“父亲”意象，再迁移到 paternity（父亲身份）与 patriarch（族长）。",
      "patern- 是 pater / patris 的派生词干，拼写多出 -n-；教学时按“父亲的”整体记忆，不必强行还原成单音节 pater。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'paternal'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂-}}\nFrom {{der|en|fro|paternal||of a father}} (12th c.), from {{der|en|la-vul|paternālis||paternal}}, from {{der|en|la|paternus||of or pertaining to a father, paternal}}, from {{m|la|pater||father}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/paternal",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "paternity",
    "surface": "paternity",
    "ipa": {
      "uk": "/pəˈtɜːnɪti/",
      "us": "/pəˈtɜɹnəti/"
    },
    "pos": "n",
    "rootIds": [
      "pater"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "父亲身份；父系血统",
    "decomposition": [
      {
        "form": "patern",
        "lemma": "pater / patris",
        "type": "root",
        "lang": "latin",
        "coreImage": "父亲·祖先"
      },
      {
        "form": "ity",
        "lemma": "-itās",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "状态·身份名词"
      }
    ],
    "morphemeGloss": "patern-(父亲) + -ity(状态·身份)：处于“是某人父亲”的状态 → 父亲身份、父系血统",
    "mnemonic": "patern(父亲) + ity(身份)：亲子鉴定报告上要确认的那一栏，就是 paternity（父亲身份）",
    "examples": [
      {
        "en": "The court ordered a DNA test to establish paternity.",
        "zh": "法院下令进行 DNA 检测以确认父子关系。"
      }
    ],
    "collocations": [
      "establish paternity",
      "paternity test",
      "questions of paternity"
    ],
    "synonyms": [
      "fatherhood",
      "fatherly status"
    ],
    "cognates": [
      "paternal",
      "patrimony",
      "patriarch",
      "paternoster"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'paternity'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂-}}\nFrom {{der|en|frm|paternité}}, from {{der|en|fro|-}}, from {{der|en|la|paternitās|t=paternity}}, from {{m|la|paternus|t=of or pertaining to a father, paternal}} + {{m|la|-itās}}, from {{m|la|pater|t=father}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/paternity",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "patrimony",
    "surface": "patrimony",
    "ipa": {
      "uk": "/ˈpat.ɹɪ.mə.ni/",
      "us": "/ˈpæt.ɹɪˌmoʊ.ni/"
    },
    "pos": "n",
    "rootIds": [
      "pater"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "祖传家产；世袭遗产",
    "decomposition": [
      {
        "form": "patri",
        "lemma": "pater / patris",
        "type": "root",
        "lang": "latin",
        "coreImage": "父亲·祖先"
      },
      {
        "form": "mony",
        "lemma": "-mōnium（所有物·归属）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "归属·财产"
      }
    ],
    "morphemeGloss": "patri-(父亲·祖先) + -mony(所有物·归属)：从父辈那里归属而来的财产 → 祖传家产、世袭遗产",
    "mnemonic": "patri(父亲) + mony(所有物)：老宅门楣上刻着祖辈姓氏，谁继承了它，谁就守住了 patrimony",
    "examples": [
      {
        "en": "The old house had been the family patrimony for four generations.",
        "zh": "这座老宅已经作为家族祖产传承了四代人。"
      }
    ],
    "collocations": [
      "the family patrimony",
      "a vast patrimony",
      "squander the patrimony"
    ],
    "synonyms": [
      "inheritance",
      "ancestral estate"
    ],
    "antonyms": [
      "bought property",
      "self-made fortune"
    ],
    "cognates": [
      "paternal",
      "paternity",
      "patriarch",
      "paternoster"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'patrimony'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂-}}\nFrom earlier {{m|en|patrimoyne}}, from {{m|en|patremoyne}}, from {{der|en|frm|patrimoine}}/{{m|frm|patremoine}}, semilearned borrowing from {{der|en|la|patrimōnium}}, from {{m|la|pater||father}} + {{m|la|-mōnium||state, condition}}. {{etydate|1513}}. {{surf|+con|en|patri|mony}}. Compare {{m|en|matrimony}}.\n\nDisplaced native {{ncog|ang|fæderġestrēon}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/patrimony",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "patriarch",
    "surface": "patriarch",
    "ipa": {
      "uk": "/ˈpeɪtɹɪɑːk/",
      "us": "/ˈpeɪtɹiɑɹk/"
    },
    "pos": "n",
    "rootIds": [
      "pater"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "族长；家长",
    "decomposition": [
      {
        "form": "patri",
        "lemma": "pater / patris",
        "type": "root",
        "lang": "latin",
        "coreImage": "父亲·祖先"
      },
      {
        "form": "arch",
        "lemma": "ἄρχω（统治·为首）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "统治·为首"
      }
    ],
    "morphemeGloss": "patri-(父亲·祖先) + -arch(统治·为首)：在家族中为首掌权的父亲 → 族长、家长",
    "mnemonic": "patri(父亲) + arch(统治)：除夕家宴上，掌着发号权的那位老人一落座，整桌才安静下来——他就是 patriarch",
    "examples": [
      {
        "en": "The patriarch gathered his sons to decide who would inherit the vineyard.",
        "zh": "族长把儿子们召集到一起，决定谁来继承葡萄园。"
      }
    ],
    "collocations": [
      "the clan patriarch",
      "a respected patriarch",
      "the patriarch of the family"
    ],
    "synonyms": [
      "clan leader",
      "family elder"
    ],
    "antonyms": [
      "junior member",
      "newcomer"
    ],
    "cognates": [
      "paternal",
      "paternity",
      "patrimony",
      "paternoster"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'patriarch'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₂-}}\nFrom {{inh|en|enm|patriark}}, {{m|enm|patriarche}}, from {{der|en|la-lat|patriarcha}}; later reinforced by {{der|en|fro|patriarche}}, from {{der|en|grc|πατριάρχης||the founder of the tribe/family}}, from {{der|en|grc|πατριά||generation, ancestry, descent, tribe, family}} + {{m|grc|-ᾰ́ρχης||[[-arch]]}}, with some senses likely influenced directly by {{noncog|la|pāter|t=father}} or {{noncog|grc|πᾰτήρ|t=father}}. Compare {{m|en|matriarch}}. {{surf|en|patri-|-arch}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/patriarch",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "paternoster",
    "surface": "paternoster",
    "ipa": {
      "uk": "/ˈpɑːtəˌnɒstə(ɹ)/",
      "us": "/ˈpɑtəɹˌnɔstɚ/"
    },
    "pos": "n",
    "rootIds": [
      "pater"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "主祷文；环形升降机",
    "decomposition": [
      {
        "form": "patern",
        "lemma": "pater / patris",
        "type": "root",
        "lang": "latin",
        "coreImage": "父亲·祖先"
      },
      {
        "form": "oster",
        "lemma": "noster（我们的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "我们的·祷词"
      }
    ],
    "morphemeGloss": "patern-(父) + -oster(我们的)：拉丁语“我们的父”→ 主祷文；老式环形升降机因像念珠循环运转而得名",
    "mnemonic": "patern(父) + oster(我们的)：合起来就是主祷文开头的 Pater noster「我们的父」——念珠转一圈，升降机也转一圈",
    "examples": [
      {
        "en": "The archive still uses a paternoster to move staff between the basement floors.",
        "zh": "这座档案馆仍使用环形升降机在地下室各层之间运送工作人员。"
      }
    ],
    "collocations": [
      "recite the paternoster",
      "a paternoster lift",
      "paternoster beads"
    ],
    "synonyms": [
      "Lord's Prayer",
      "loop lift"
    ],
    "cognates": [
      "paternal",
      "paternity",
      "patrimony",
      "patriarch"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'paternoster'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|paternoster}}, {{m|enm|pater noster}}, from {{inh|en|ang|Paternoster}}, from {{der|en|la|Pater noster||our father}} (the first two words of the {{m|la|Oratio Dominica||the [[Lord's prayer]]}}), from {{m|la|pater||father}} + {{m|la|noster||our}}. The lift and the fishing equipment are named from their resemblance to a rosary.",
      "sourceUrl": "https://en.wiktionary.org/wiki/paternoster",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "monogamy",
    "surface": "monogamy",
    "ipa": {
      "uk": "/məˈnɒɡəmi/",
      "us": "/məˈnɑɡəmi/"
    },
    "pos": "n",
    "rootIds": [
      "gam"
    ],
    "cefr": "B2",
    "frequencyRank": 8000,
    "difficulty": 1,
    "gloss": "一夫一妻制；单配偶制",
    "decomposition": [
      {
        "form": "mono",
        "lemma": "μόνος（单一的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "单一·一个"
      },
      {
        "form": "gam",
        "lemma": "γάμος / γαμέω",
        "type": "root",
        "lang": "greek",
        "coreImage": "婚配·结合"
      },
      {
        "form": "y",
        "lemma": "-γαμία",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "制度·状态名词"
      }
    ],
    "morphemeGloss": "mono-(单一) + gam(婚配) + -y(制度)：只与一位配偶结合的制度 → 一夫一妻制、单配偶制",
    "mnemonic": "mono(一个) + gam(婚配) + y(制度)：婚礼请柬上只印两个名字，这条“一对一”的规则就是 monogamy",
    "examples": [
      {
        "en": "The documentary questions whether monogamy is natural for every species.",
        "zh": "这部纪录片质疑一夫一妻制对每个物种来说是否天然。"
      }
    ],
    "collocations": [
      "practice monogamy",
      "a system of monogamy",
      "monogamy in birds"
    ],
    "synonyms": [
      "pair bonding",
      "single-partner marriage"
    ],
    "antonyms": [
      "polygamy",
      "promiscuity"
    ],
    "cognates": [
      "polygamy",
      "gamete",
      "exogamy",
      "monogamous"
    ],
    "irregularities": [
      "root-teaching-required：monogamy 是 gam 根最适合 B2 学生的锚点——mono-(单一) + gam(婚配) + -y(制度) 字面即“单一婚配”，先记住“一夫一妻制”，polygamy 与 exogamy 的前缀对比才有支点。",
      "gam 在 monogamy / polygamy / exogamy 中均取“婚配”义，-y 是制度名词后缀；不要与 game（游戏）混读。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monogamy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:monogamie|tree=1}}\nFrom {{der|en|fr|monogamie}}, from {{der|en|la-lat|monogamia}}, from {{der|en|grc|μονογαμία}}. {{surf|en|mono-|-gamy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/monogamy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "polygamy",
    "surface": "polygamy",
    "ipa": {
      "uk": "/pəˈlɪɡ.ə.mi/",
      "us": "/pəˈlɪɡ.ə.mi/"
    },
    "pos": "n",
    "rootIds": [
      "gam"
    ],
    "cefr": "C1",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "多配偶制；一夫多妻（或一妻多夫）制",
    "decomposition": [
      {
        "form": "poly",
        "lemma": "πολύς（多的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "多·许多"
      },
      {
        "form": "gam",
        "lemma": "γάμος / γαμέω",
        "type": "root",
        "lang": "greek",
        "coreImage": "婚配·结合"
      },
      {
        "form": "y",
        "lemma": "-γαμία",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "制度·状态名词"
      }
    ],
    "morphemeGloss": "poly-(多) + gam(婚配) + -y(制度)：同时与多位配偶结合的制度 → 多配偶制",
    "mnemonic": "poly(多) + gam(婚配) + y(制度)：一张婚约上列出不止一个配偶，这就是 polygamy",
    "examples": [
      {
        "en": "The region's legal reforms have narrowed the space for polygamy.",
        "zh": "该地区的法律改革已经压缩了多配偶制的空间。"
      }
    ],
    "collocations": [
      "legalise polygamy",
      "the practice of polygamy",
      "polygamy and monogamy"
    ],
    "synonyms": [
      "plural marriage",
      "multiple-partner marriage"
    ],
    "antonyms": [
      "monogamy"
    ],
    "cognates": [
      "monogamy",
      "gamete",
      "exogamy",
      "monogamous"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'polygamy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nRecorded since 1591, from {{der|en|la-lat|polygamia}}, from {{der|en|grc|πολυγαμία}}, itself from {{m|grc|πολύγαμος|t=married to many}}, from {{m|grc|πολύς|t=many}} + {{m|grc|γάμος|t=marriage}}. Relates to modern prefix and suffix {{af|en|poly-|-gamy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/polygamy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gamete",
    "surface": "gamete",
    "ipa": {
      "uk": "/ˈɡæmiːt/",
      "us": "/ˈɡæmiːt/"
    },
    "pos": "n",
    "rootIds": [
      "gam"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "配子；生殖细胞",
    "decomposition": [
      {
        "form": "gam",
        "lemma": "γαμέτης（配偶）",
        "type": "root",
        "lang": "greek",
        "coreImage": "婚配·结合"
      },
      {
        "form": "ete",
        "lemma": "-ητής（者·产物）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "者·产物名词"
      }
    ],
    "morphemeGloss": "gam-(配偶·婚配) + -ete(者·产物)：参与受精结合的生殖细胞 → 配子",
    "mnemonic": "gam(婚配) + ete(产物)：一个卵子和一个精子要“成婚”，各自必须先成为 gamete（配子）",
    "examples": [
      {
        "en": "The slide showed a single gamete waiting to fuse with its partner.",
        "zh": "玻片上显示一个配子正等待与它的伴侣融合。"
      }
    ],
    "collocations": [
      "male and female gamete",
      "a haploid gamete",
      "gamete formation"
    ],
    "synonyms": [
      "sex cell",
      "reproductive cell"
    ],
    "cognates": [
      "monogamy",
      "polygamy",
      "exogamy",
      "monogamous"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gamete'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|grc|γαμετή||wife}}, {{m|grc|γαμέτης||husband}}, ultimately from {{m|grc|γάμος||marriage}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gamete",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "exogamy",
    "surface": "exogamy",
    "ipa": {
      "uk": "/ɛkˈsɒ.ɡə.mi/",
      "us": "/ɛkˈsɑ.ɡə.mi/"
    },
    "pos": "n",
    "rootIds": [
      "gam"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "族外婚；异族通婚",
    "decomposition": [
      {
        "form": "exo",
        "lemma": "ἔξω（外面）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "外面·外部"
      },
      {
        "form": "gam",
        "lemma": "γάμος / γαμέω",
        "type": "root",
        "lang": "greek",
        "coreImage": "婚配·结合"
      },
      {
        "form": "y",
        "lemma": "-γαμία",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "制度·状态名词"
      }
    ],
    "morphemeGloss": "exo-(外部) + gam(婚配) + -y(制度)：与本群体之外的人婚配的制度 → 族外婚、异族通婚",
    "mnemonic": "exo(外面) + gam(婚配) + y(制度)：婚礼办到村子外面去，这条“向外找配偶”的规矩就是 exogamy",
    "examples": [
      {
        "en": "Anthropologists use exogamy to explain why some villages trade marriage partners.",
        "zh": "人类学家用族外婚来解释为什么有些村庄会互换通婚对象。"
      }
    ],
    "collocations": [
      "rules of exogamy",
      "practice exogamy",
      "exogamy and endogamy"
    ],
    "synonyms": [
      "out-marriage",
      "external marriage"
    ],
    "antonyms": [
      "endogamy"
    ],
    "cognates": [
      "monogamy",
      "polygamy",
      "gamete",
      "monogamous"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'exogamy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|exo|gamy}}. {{coinage|en|Q3499017}} in his ''Studies in Ancient History'', page 25.<ref>{{cite-book|author=J. D. Unwin|section=endnote 18|title=Sex and Culture|year=1934|isbn=1979867046|url=https://archive.org/details/b20442580/page/438|archivedate=2014-3-25}}</ref> Compare {{m|en|outmarriage}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/exogamy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "monogamous",
    "surface": "monogamous",
    "ipa": {
      "uk": "/məˈnɒɡəməs/",
      "us": "/məˈnɑɡəməs/"
    },
    "pos": "adj",
    "rootIds": [
      "gam"
    ],
    "cefr": "B2",
    "frequencyRank": 10000,
    "difficulty": 1,
    "gloss": "一夫一妻的；单配偶的",
    "decomposition": [
      {
        "form": "mono",
        "lemma": "μόνος（单一的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "单一·一个"
      },
      {
        "form": "gam",
        "lemma": "γάμος / γαμέω",
        "type": "root",
        "lang": "greek",
        "coreImage": "婚配·结合"
      },
      {
        "form": "ous",
        "lemma": "-γαμος",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "mono-(单一) + gam(婚配) + -ous(…的)：实行单一婚配的 → 一夫一妻的、单配偶的",
    "mnemonic": "mono(一个) + gam(婚配) + ous(…的)：把“一对一”贴在关系或物种上，就得到 monogamous",
    "examples": [
      {
        "en": "The pair remained monogamous even after their offspring had left the nest.",
        "zh": "即使后代已经离巢，这对伴侣仍然保持一夫一妻。"
      }
    ],
    "collocations": [
      "a monogamous relationship",
      "monogamous species",
      "strictly monogamous"
    ],
    "synonyms": [
      "pair-bonded",
      "single-partnered"
    ],
    "antonyms": [
      "polygamous",
      "promiscuous"
    ],
    "cognates": [
      "monogamy",
      "polygamy",
      "gamete",
      "exogamy"
    ],
    "irregularities": [
      "root-teaching-required：monogamous 是 monogamy 的形容词入口——mono-(单一) + gam(婚配) + -ous(…的) 直接对应“单配偶的”，用它描述关系或物种，比抽象名词更易迁移到句子中。",
      "monogamous 与 monogamy 同源，-ous 是形容词后缀；比较级与最高级仍按形容词规则变化。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monogamous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|mono-|-gamous|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/monogamous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sperm",
    "surface": "sperm",
    "ipa": {
      "uk": "/spɜːm/",
      "us": "/spɜɹm/"
    },
    "pos": "n",
    "rootIds": [
      "speir"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "精子；精液",
    "decomposition": [
      {
        "form": "sperm",
        "lemma": "σπείρω（播种）",
        "type": "root",
        "lang": "greek",
        "coreImage": "播种·撒种"
      }
    ],
    "morphemeGloss": "sperm(种子)：σπείρω“播种”所撒出的种子在生物学里成为“精子”",
    "mnemonic": "σπείρω(播种) 的种子 sperm 落进实验室语境：医生看的是 sperm count（精子数量），不是农田里的种子",
    "examples": [
      {
        "en": "The lab measured both sperm count and sperm motility in the sample.",
        "zh": "实验室测量了样本中的精子数量和精子活力。"
      }
    ],
    "collocations": [
      "sperm count",
      "sperm donation",
      "sperm cell"
    ],
    "synonyms": [
      "male gamete",
      "spermatozoon"
    ],
    "cognates": [
      "spore",
      "sporadic",
      "spermatozoon",
      "spermatic"
    ],
    "irregularities": [
      "池 0 Claude 补词：sperm 是 σπείρω「播种」的名词性后代，英语词面真实；词源引文与英语读音由后续 batch:fetch 核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sperm'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:sperme}}\nFrom {{inh|en|enm|sperme}}, from {{der|en|la|sperma}}, from {{der|en|grc|σπέρμα|t=seed, semen}}. Compare also {{cog|fro|esperme}}, {{m|fro|sparme}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sperm",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "spore",
    "surface": "spore",
    "ipa": {
      "uk": "/spɔː(ɹ)/",
      "us": "/spoɹ/"
    },
    "pos": "n",
    "rootIds": [
      "speir"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "孢子；芽孢",
    "decomposition": [
      {
        "form": "spor",
        "lemma": "σπορά（撒种·种子）",
        "type": "root",
        "lang": "greek",
        "coreImage": "播种·撒种"
      },
      {
        "form": "e",
        "lemma": "-ος",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "名词词尾"
      }
    ],
    "morphemeGloss": "spor-(种子·撒播) + -e(名词词尾)：被撒出去的微小繁殖体 → 孢子",
    "mnemonic": "spor(撒种) + e(词尾)：蘑菇撑开伞盖，把无数 spore 撒进风里——这就是“播种”在微观世界的版本",
    "examples": [
      {
        "en": "A single spore landed on the damp log and began to germinate.",
        "zh": "一个孢子落在潮湿的圆木上，开始萌发。"
      }
    ],
    "collocations": [
      "fungal spore",
      "spore formation",
      "a single spore"
    ],
    "synonyms": [
      "reproductive spore",
      "fungal seed"
    ],
    "cognates": [
      "sperm",
      "sporadic",
      "spermatozoon",
      "spermatic"
    ],
    "irregularities": [
      "池 0 Claude 补词：spore 的 spor- 回指 σπορά「撒种·种子」，英语词面真实；词源引文与英语读音由后续 batch:fetch 核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spore'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sper-}}\n{{dercat|en|grk-pro}}\nFrom {{bor|en|la-new|spora}}, from {{der|en|grc|σπορά||seed}}, related to {{m|grc|σπόρος||sowing}} and {{m|grc|σπείρω||to sow}}. Related to {{cog|en|spread}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/spore",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sporadic",
    "surface": "sporadic",
    "ipa": {
      "uk": "/spəˈɹæd.ɪk/",
      "us": "/spəˈɹæd.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "speir"
    ],
    "cefr": "C1",
    "frequencyRank": 7000,
    "difficulty": 2,
    "gloss": "零星的；偶发的",
    "decomposition": [
      {
        "form": "sporad",
        "lemma": "σποράς（零星散布的）",
        "type": "root",
        "lang": "greek",
        "coreImage": "播种·撒种"
      },
      {
        "form": "ic",
        "lemma": "-ικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "sporad-(像撒出去的种子一样零散) + -ic(…的)：零星出现的 → 偶发的、分散的",
    "mnemonic": "sporad(撒种般零散) + ic(…的)：雨点像被随手撒出去的种子，东一滴西一滴，就是 sporadic rain",
    "examples": [
      {
        "en": "Sporadic applause broke out before the speaker had finished the final sentence.",
        "zh": "演讲者还没说完最后一句话，场内就响起了零星的掌声。"
      }
    ],
    "collocations": [
      "sporadic outbreaks",
      "sporadic violence",
      "sporadic applause"
    ],
    "synonyms": [
      "intermittent",
      "irregular",
      "occasional"
    ],
    "antonyms": [
      "constant",
      "continuous",
      "regular"
    ],
    "cognates": [
      "sperm",
      "spore",
      "spermatozoon",
      "spermatic"
    ],
    "irregularities": [
      "池 0 Claude 补词：sporadic 的 sporad- 回指 σποράς「零星散布的」，不是 spore 的简单形容词；英语词面真实，词源引文与读音由后续 batch:fetch 核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sporadic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la-med|sporadicus}} (whence also {{cog|fr|sporadique}}, {{cog|it|sporadico}}, {{cog|es|esporádico}}), from {{der|en|grc|σποραδικός}}, from {{m|grc|σποράς||scattered, dispersed}}, from {{m|grc|σπορά}}, {{m|grc|σπόρος||a sowing [of seed]}}.<ref>''The Compact Edition of the Oxford English Dictionary'', p. 2978.</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/sporadic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "spermatozoon",
    "surface": "spermatozoon",
    "ipa": {
      "uk": "/ˌspɜːmətə(ʊ)ˈzəʊɒn/",
      "us": "/ˌspɜːmətə(ʊ)ˈzəʊɒn/"
    },
    "pos": "n",
    "rootIds": [
      "speir"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "精子细胞；游动精子",
    "decomposition": [
      {
        "form": "sperm",
        "lemma": "σπείρω（播种）",
        "type": "root",
        "lang": "greek",
        "coreImage": "播种·撒种"
      },
      {
        "form": "ato",
        "lemma": "-ατο-（种子·产物）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "种子·产物"
      },
      {
        "form": "zoon",
        "lemma": "ζῷον（动物）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "动物·细胞"
      }
    ],
    "morphemeGloss": "sperm-(种子) + -ato(种子·产物) + -zoon(动物)：会游动的“种子动物” → 精子细胞",
    "mnemonic": "sperm(种子) + ato(产物) + zoon(动物)：显微镜下那条带着尾巴、像小动物一样游动的种子，就是 spermatozoon",
    "examples": [
      {
        "en": "Each spermatozoon carries a haploid set of chromosomes toward the ovum.",
        "zh": "每个精子细胞都携带一套单倍体染色体游向卵子。"
      }
    ],
    "collocations": [
      "a motile spermatozoon",
      "human spermatozoon",
      "spermatozoon and ovum"
    ],
    "synonyms": [
      "sperm cell",
      "male gamete"
    ],
    "cognates": [
      "sperm",
      "spore",
      "sporadic",
      "spermatic"
    ],
    "irregularities": [
      "池 0 Claude 补词：spermatozoon 的 sperm- 回指 σπείρω「播种」，-zoon 是 ζῷον「动物」；英语词面真实，词源引文与读音由后续 batch:fetch 核验。",
      "spermatozoon 是较专业的 C2 词面，教学时优先用“会游动的精子细胞”这一具体形象，避免与 sperm（泛指精子/精液）混用。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spermatozoon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|-}} {{af|grc|σπέρμα|t1=sperm|ζῷον|t2=living thing|nocat=1}}, equivalent to {{af|en|spermato-|-zoon}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/spermatozoon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "spermatic",
    "surface": "spermatic",
    "ipa": {
      "uk": "/spəˈmætɪk/",
      "us": "/spɚˈmætɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "speir"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "精子的；与精子有关的（医学与生物学用语）",
    "decomposition": [
      {
        "form": "sperm",
        "lemma": "σπείρω（播种）",
        "type": "root",
        "lang": "greek",
        "coreImage": "播种·撒种"
      },
      {
        "form": "atic",
        "lemma": "-ατικός（与…有关的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "sperm-(精子·种子) + -atic(与…有关的)：与精子有关的 → 精子的",
    "mnemonic": "sperm(种子) + atic(与…有关的)：解剖课上老师捏出一条“只运送种子”的管道模型，命名它为 spermatic duct——“与精子有关的”由此而来",
    "examples": [
      {
        "en": "The ultrasound showed swelling around the left spermatic cord.",
        "zh": "超声检查显示左侧精索周围有肿胀。"
      }
    ],
    "collocations": [
      "spermatic fluid",
      "the spermatic cord",
      "the spermatic duct"
    ],
    "synonyms": [
      "sperm-related",
      "semen-related"
    ],
    "cognates": [
      "sperm",
      "spore",
      "sporadic",
      "spermatozoon"
    ],
    "irregularities": [
      "池 0 Claude 补词：spermatic 的 sperm- 回指 σπείρω「播种」，-atic 是“与…有关的”；英语词面真实，词源引文与英语读音由后续 batch:fetch 核验。",
      "spermatic 是医学语境中的形容词，教学时优先用 spermatic duct（输精管）与 spermatic cord（精索）两个具体名词短语建立搭配感，避免与名词 sperm（精子/精液）混用。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spermatic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sper-}}\nFrom {{inh|en|enm|spermatik}}, from {{der|en|la|spermaticus}}, from {{der|en|grc|σπερματικός}}. {{surf|en|spermat-|-ic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/spermatic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "atrophy",
    "surface": "atrophy",
    "ipa": {
      "uk": "/ˈæt.ɹə.fi/",
      "us": "/ˈæt.ɹə.fi/"
    },
    "pos": "n",
    "rootIds": [
      "treph"
    ],
    "cefr": "C1",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "萎缩；退化",
    "decomposition": [
      {
        "form": "a",
        "lemma": "ἀ-（无·不）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "无·不"
      },
      {
        "form": "troph",
        "lemma": "τρέφω（哺育·生长）",
        "type": "root",
        "lang": "greek",
        "coreImage": "哺育·生长"
      },
      {
        "form": "y",
        "lemma": "-ία",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "状态·过程名词"
      }
    ],
    "morphemeGloss": "a-(无·不) + troph(哺育·生长) + -y(状态)：得不到哺育而停止生长 → 萎缩、退化",
    "mnemonic": "a(没有) + troph(营养) + y(状态)：石膏下的手臂几个月不承重，肌肉因为“没被喂到”而 atrophy（萎缩）",
    "examples": [
      {
        "en": "Without resistance training, the injured leg began to show muscle atrophy.",
        "zh": "没有进行抗阻训练，受伤的腿开始出现肌肉萎缩。"
      }
    ],
    "collocations": [
      "muscle atrophy",
      "prevent atrophy",
      "tissue atrophy"
    ],
    "synonyms": [
      "wasting",
      "degeneration"
    ],
    "antonyms": [
      "growth",
      "development"
    ],
    "cognates": [
      "trophic",
      "autotroph",
      "heterotroph",
      "trophoblast"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'atrophy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|fr|atrophie}}, from {{der|en|la|atrophia}}, from {{der|en|grc|ἀτροφία||a wasting away}}, from {{m|grc|ἄτροφος||ill-fed, un-nourished}}, from {{m|grc|ἀ-||not}} + {{m|grc|τροφή||nourishment}}, from {{m|grc|τρέφω||to fatten}}. Equivalent to {{affix|en|a-|-trophy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/atrophy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "trophic",
    "surface": "trophic",
    "ipa": {
      "uk": "/ˈtɹɒfɪk/",
      "us": "/ˈtɹɑfɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "treph"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "营养的；与营养有关的",
    "decomposition": [
      {
        "form": "troph",
        "lemma": "τρέφω（哺育·生长）",
        "type": "root",
        "lang": "greek",
        "coreImage": "哺育·生长"
      },
      {
        "form": "ic",
        "lemma": "-ικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "troph-(营养·哺育) + -ic(…的)：与营养或食物链层级有关的 → 营养的",
    "mnemonic": "troph(营养) + ic(…的)：海洋食物链像一座楼梯，每一级台阶就是一个 trophic level（营养级）",
    "examples": [
      {
        "en": "The team mapped how energy moves between each trophic level in the reef.",
        "zh": "研究团队绘制了能量在珊瑚礁各个营养级之间流动的路径。"
      }
    ],
    "collocations": [
      "trophic level",
      "trophic cascade",
      "trophic interaction"
    ],
    "synonyms": [
      "nutritional",
      "feeding-related"
    ],
    "cognates": [
      "atrophy",
      "autotroph",
      "heterotroph",
      "trophoblast"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trophic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|grc|τροφικός||pertaining to food or nourishment}}, from {{m|grc|τροφή||food}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/trophic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "autotroph",
    "surface": "autotroph",
    "ipa": {
      "uk": "/ˈɔːtə(ʊ)tɹəʊf/",
      "us": "/ˈɔtəˌtɹoʊf/"
    },
    "pos": "n",
    "rootIds": [
      "treph"
    ],
    "cefr": "C2",
    "frequencyRank": 35000,
    "difficulty": 3,
    "gloss": "自养生物",
    "decomposition": [
      {
        "form": "auto",
        "lemma": "αὐτός（自己）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "自己·自身"
      },
      {
        "form": "troph",
        "lemma": "τρέφω（哺育·生长）",
        "type": "root",
        "lang": "greek",
        "coreImage": "哺育·生长"
      }
    ],
    "morphemeGloss": "auto-(自己) + troph(哺育·生长)：靠自己制造养分来养活自己的生物 → 自养生物",
    "mnemonic": "auto(自己) + troph(养)：植物把阳光变成食物，自己养活自己，就是 autotroph",
    "examples": [
      {
        "en": "A plant is an autotroph because it makes its own food from sunlight.",
        "zh": "植物是自养生物，因为它能利用阳光自己制造食物。"
      }
    ],
    "collocations": [
      "primary autotroph",
      "photosynthetic autotroph",
      "autotroph and heterotroph"
    ],
    "synonyms": [
      "self-feeder",
      "photoautotroph"
    ],
    "antonyms": [
      "heterotroph"
    ],
    "cognates": [
      "atrophy",
      "trophic",
      "heterotroph",
      "trophoblast"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'autotroph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|auto|troph|pos1=from {{der|en|grc|αὐτο-||[[self-]]}}|pos2=from {{der|en|grc|τροφή||nourishment}}}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/autotroph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "heterotroph",
    "surface": "heterotroph",
    "ipa": {
      "uk": "/ˈhɛt(ə)ɹə(ʊ)tɹəʊf/",
      "us": "/ˈhɛtəɹəˌtɹoʊf/"
    },
    "pos": "n",
    "rootIds": [
      "treph"
    ],
    "cefr": "C2",
    "frequencyRank": 38000,
    "difficulty": 3,
    "gloss": "异养生物",
    "decomposition": [
      {
        "form": "hetero",
        "lemma": "ἕτερος（不同的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "不同·其他"
      },
      {
        "form": "troph",
        "lemma": "τρέφω（哺育·生长）",
        "type": "root",
        "lang": "greek",
        "coreImage": "哺育·生长"
      }
    ],
    "morphemeGloss": "hetero-(不同的) + troph(哺育·生长)：靠摄取其他生物来获得养分的生物 → 异养生物",
    "mnemonic": "hetero(别的) + troph(养)：兔子不能自己做饭，必须吃草才能长肉，它就是 heterotroph",
    "examples": [
      {
        "en": "A rabbit is a heterotroph that must eat other organisms to obtain energy.",
        "zh": "兔子是异养生物，必须摄食其他生物才能获得能量。"
      }
    ],
    "collocations": [
      "heterotroph and autotroph",
      "heterotroph nutrition",
      "obligate heterotroph"
    ],
    "synonyms": [
      "consumer",
      "feeding on others"
    ],
    "antonyms": [
      "autotroph"
    ],
    "cognates": [
      "atrophy",
      "trophic",
      "autotroph",
      "trophoblast"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heterotroph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|hetero-<t:other>|-troph<t:nutrition>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/heterotroph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "trophoblast",
    "surface": "trophoblast",
    "ipa": {
      "uk": "/ˈtɹɒfə(ʊ)blɑːst/",
      "us": "/ˈtɹɒfə(ʊ)blɑːst/"
    },
    "pos": "n",
    "rootIds": [
      "treph"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "滋养层；滋养外胚层",
    "decomposition": [
      {
        "form": "troph",
        "lemma": "τρέφω（哺育·生长）",
        "type": "root",
        "lang": "greek",
        "coreImage": "哺育·生长"
      },
      {
        "form": "o",
        "lemma": "-ο-（连接元音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接元音"
      },
      {
        "form": "blast",
        "lemma": "βλαστός（胚芽·未分化细胞）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "胚芽·细胞"
      }
    ],
    "morphemeGloss": "troph-(滋养·哺育) + -o(连接) + -blast(胚芽·细胞)：承担滋养功能的早期细胞层 → 滋养层",
    "mnemonic": "troph(滋养) + blast(胚芽)：胚胎刚着床时，最外圈那层“负责喂养”的细胞就是 trophoblast",
    "examples": [
      {
        "en": "The trophoblast is the outer cell layer that helps the embryo implant in the uterus.",
        "zh": "滋养层是帮助胚胎在子宫内着床的外层细胞。"
      }
    ],
    "collocations": [
      "trophoblast layer",
      "trophoblast cells",
      "invasive trophoblast"
    ],
    "synonyms": [
      "outer cell layer",
      "implantation layer"
    ],
    "cognates": [
      "atrophy",
      "trophic",
      "autotroph",
      "heterotroph"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trophoblast'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|tropho|blast}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/trophoblast",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gynecology",
    "surface": "gynecology",
    "ipa": {
      "uk": "/ˌɡaɪnɪˈkɒlədʒi/",
      "us": "/ˌɡaɪnəˈkɑləd͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "gyn"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "妇科学；妇科",
    "decomposition": [
      {
        "form": "gyn",
        "lemma": "γυνή（女性）",
        "type": "root",
        "lang": "greek",
        "coreImage": "女性·母体"
      },
      {
        "form": "ecology",
        "lemma": "-οἰκολογία（…学）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…学"
      }
    ],
    "morphemeGloss": "gyn-(女性) + -ecology(…学)：研究女性身体与健康的学科 → 妇科学、妇科",
    "mnemonic": "gyn(女性) + ecology(…学)：把“女性健康”当成一门学科来学，就是 gynecology",
    "examples": [
      {
        "en": "She completed her residency in gynecology before moving into oncology.",
        "zh": "她在进入肿瘤科之前完成了妇科学住院医师培训。"
      }
    ],
    "collocations": [
      "a gynecology clinic",
      "department of gynecology",
      "gynecology appointment"
    ],
    "synonyms": [
      "women's health",
      "obstetrics and gynecology"
    ],
    "antonyms": [
      "andrology"
    ],
    "cognates": [
      "misogynist",
      "gynoid",
      "gynecomastia",
      "androgynous"
    ],
    "irregularities": [
      "root-teaching-required：gynecology 是 gyn 根最高频的 B2 教学锚点——gyn-(女性) + -ecology(…学) 字面即“研究女性健康的学科”，先建立“女性”核心意象，misogynist（厌女者）与 androgynous（两性并置）才能挂回同一根。",
      "gynecology 的 -ecology 在这里是“…学”整体后缀，不要按英语 ecology（生态学）的独立词义理解。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gynecology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fr|gynécologie}}, from {{der|en|grc|γυνή||woman|pos=stem ''γυναικ''-}} + {{m|fr|-logie||-logy}}. Replaced earlier {{m|en|gyniatrics}}. {{surf|en|gyneco-|-logy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gynecology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "misogynist",
    "surface": "misogynist",
    "ipa": {
      "uk": "/mɪˈsɒd͡ʒ.ən.ɪst/",
      "us": "/mɪˈsɑd͡ʒ.ən.ɪst/"
    },
    "pos": "n",
    "rootIds": [
      "gyn"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "厌女者；厌恶女性的人",
    "decomposition": [
      {
        "form": "mis",
        "lemma": "μῖσος（仇恨）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "仇恨·厌恶"
      },
      {
        "form": "gyn",
        "lemma": "γυνή（女性）",
        "type": "root",
        "lang": "greek",
        "coreImage": "女性·母体"
      },
      {
        "form": "ist",
        "lemma": "-ιστής（…的人）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "者·实践者"
      }
    ],
    "morphemeGloss": "mis-(仇恨) + gyn(女性) + -ist(…的人)：仇恨女性的人 → 厌女者",
    "mnemonic": "mis(恨) + gyn(女人) + ist(人)：把“恨女人”安在一个人身上，这个词就是 misogynist",
    "examples": [
      {
        "en": "The columnist was widely condemned as a misogynist after the interview.",
        "zh": "那次采访之后，这位专栏作家被广泛谴责为厌女者。"
      }
    ],
    "collocations": [
      "a misogynist remark",
      "openly misogynist",
      "misogynist rhetoric"
    ],
    "synonyms": [
      "woman-hater",
      "sexist"
    ],
    "antonyms": [
      "feminist ally",
      "woman-positive"
    ],
    "cognates": [
      "gynecology",
      "gynoid",
      "gynecomastia",
      "androgynous"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'misogynist'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|grc|μῑσογύνης}}, from {{m|grc|μῑσέω||I hate}} + {{m|grc|γυνή||woman}}, equivalent to {{suf|en|misogyny|ist}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/misogynist",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gynoid",
    "surface": "gynoid",
    "ipa": {
      "uk": "/ˈɡaɪˌnɔɪd/",
      "us": "/ˈɡaɪˌnɔɪd/"
    },
    "pos": "n",
    "rootIds": [
      "gyn"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "女性机器人；女形仿生人（科幻语境）",
    "decomposition": [
      {
        "form": "gyn",
        "lemma": "γυνή（女性）",
        "type": "root",
        "lang": "greek",
        "coreImage": "女性·母体"
      },
      {
        "form": "oid",
        "lemma": "εἰδής（形似…的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "形似…的人或物"
      }
    ],
    "morphemeGloss": "gyn-(女性) + -oid(形似)：外形像女性的机器人 → 女性机器人、女形仿生人",
    "mnemonic": "gyn(女) + oid(形似)：飞船维修舱里，一位长发机器人弯腰拧螺丝，船员喊她 gynoid 而不是 android",
    "examples": [
      {
        "en": "In the novel, the gynoid pilot guides the colony ship through the asteroid belt.",
        "zh": "在这部小说中，这位女性机器人领航员驾驶殖民飞船穿过小行星带。"
      }
    ],
    "collocations": [
      "a lifelike gynoid",
      "the gynoid crew member",
      "gynoid and android"
    ],
    "synonyms": [
      "female android",
      "feminine robot"
    ],
    "cognates": [
      "gynecology",
      "misogynist",
      "gynecomastia",
      "androgynous"
    ],
    "irregularities": [
      "harvest 池词：gynoid 的 gyn- 回指 γυνή「女性」，-oid 是“形似”，与 andr 根的 android 同构；教学时把 gynoid / android 成对对照，女形与男形的性别差异一目了然。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gynoid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wp}}\nFrom {{prefix|en|gyno|android}}.\n\n====Noun====\n{{en-noun}}\n\n# {{lb|en|science fiction}} An [[android]] (humanoid [[robot]]) in [[female]] form.\n#* {{quote-book|en|year=2000|author=Thomas J. Sanders|title=God's Fire|publisher=w:Trafford Publishing|pageurl=https://books.google.com.au/books?id=SbcB8xujYZ8C&pg=PA58&dq=%22gynoid%22%7C%22gynoids%22&hl=en&sa=X&ved=0ahUKEwiU37LqyoTkAhUUQH0KHaShDkcQ6AEIqgIwMg#v=onepage&q=%22gynoid%22%7C%22gynoids%22&f=false|page=58\n|passage=She was obviously a skillful surgeon. She expertly cleaned and sterilized the gaping holes in the '''gynoid'''’s chest and back.}}\n#* {{quote-book|en|year=2006|author=Sharalyn Orbagh|chapter=5: Frankenstein and the Cyborg Metropolis: The Evolution of Body and City in Science Fiction Narratives|editor=Steven T. Brown|title=Cinema Anime: Critical Engagements with Japanese Animation|publisher=Springer|pageurl=https://books.google.com.au/books?id=EV_HAAAAQBAJ&pg=PA99&dq=%22gynoid%22%7C%22gynoids%22&hl=en&sa=X&ved=0ahUKEwiU37LqyoTkAhUUQH0KHaShDkcQ6AEIRzAG#v=onepage&q=%22gynoid%22%7C%22gynoids%22&f=false|page=99\n|passage=Purchased as sex toys, the '''gynoids''' are programmed to love and sexually serve male humans; the aberrant violence of one particular model, called \"Hadaly,\" is a mystery to the company that manufactures them. They should not be able to kill humans, nor should they have any desire to commit suicide, since they should have no real sense of self.<sup>44</sup> Batõ and his new partner, Togusa (who was Kusanagi's partner in the previous film), spend the rest of the film trying to discover how the '''gynoids''' have acquired their faulty programming—is it the work of a terrorist hacker, for example, targeting prominent men?}}\n#* {{quote-book|en|year=2013|author=Nickie D. Phillips; Staci Strobl|title=Comic Book Crime: Truth, Justice, and the American Way|publisher=w:New York University Press|pageurl=https://books.google.com.au/books?id=N9Lb7uq1PREC&pg=PA82&dq=%22gynoid%22%7C%22gynoids%22&hl=en&sa=X&ved=0ahUKEwjMl-e1lIXkAhUPb30KHZQpDxA4ZBDoAQh9MBA#v=onepage&q=%22gynoid%22%7C%22gynoids%22&f=false|page=82\n|passage=She is embodied as a bright blue feminized robot, much like the mechanized '''gynoids''' in the classic film ''{{w|Metropolis (1927 film)|Metropolis}}'' (1928).}}\n\n=====Synonyms=====\n* {{l|en|fembot}}, {{l|en|robotess}}\n\n=====Hypernyms=====\n* {{l|en|android}}\n\n=====Translations=====\n{{trans-top|robot in female form}}\n* Bulgarian: {{t|bg|гино́ид|m}}, {{t|bg|робо́тка|f}}\n* Finnish: {{t+|fi|gynoidi}}\n* French: {{t+|fr|gynoïde|m}}\n* Russian: {{t+|ru|гино́ид}}, {{t|ru|женоро́бот}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/gynoid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gynecomastia",
    "surface": "gynecomastia",
    "ipa": {
      "uk": "/ˌɡaɪ.nɪ.kəʊˈmæs.tɪə/",
      "us": "/ˌɡaɪ.nɪ.koʊˈmæs.tiə/"
    },
    "pos": "n",
    "rootIds": [
      "gyn"
    ],
    "cefr": "C2",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "男性乳房发育症；女性型乳房",
    "decomposition": [
      {
        "form": "gyn",
        "lemma": "γυνή（女性）",
        "type": "root",
        "lang": "greek",
        "coreImage": "女性·母体"
      },
      {
        "form": "e",
        "lemma": "-ε-（连接元音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接元音"
      },
      {
        "form": "comastia",
        "lemma": "-κομαστία（乳房肥大）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "乳房·肥大"
      }
    ],
    "morphemeGloss": "gyn-(女性型) + -e(连接) + -comastia(乳房肥大)：出现女性型乳房肥大的状态 → 男性乳房发育症",
    "mnemonic": "gyn(女性型) + comastia(乳房肥大)：男性胸前出现女性型乳房，这个词描述的正是 gynecomastia",
    "examples": [
      {
        "en": "The doctor explained that gynecomastia can result from temporary hormonal changes.",
        "zh": "医生解释说，男性乳房发育症可能由暂时的激素变化引起。"
      }
    ],
    "collocations": [
      "gynecomastia in adolescents",
      "benign gynecomastia",
      "treatment of gynecomastia"
    ],
    "synonyms": [
      "male breast enlargement",
      "female-type breast tissue"
    ],
    "cognates": [
      "gynecology",
      "misogynist",
      "gynoid",
      "androgynous"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gynecomastia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{intnat|en}}. From {{af|en|gyneco-|-mastia}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gynecomastia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "androgynous",
    "surface": "androgynous",
    "ipa": {
      "uk": "/ænˈdɹɒd͡ʒ.ɪn.əs/",
      "us": "/ænˈdɹɑd͡ʒ.ən.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "gyn"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "雌雄同体的；兼具两性特征的",
    "decomposition": [
      {
        "form": "andro",
        "lemma": "ἀνήρ / ἀνδρός（男性）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "男性·雄性"
      },
      {
        "form": "gyn",
        "lemma": "γυνή（女性）",
        "type": "root",
        "lang": "greek",
        "coreImage": "女性·母体"
      },
      {
        "form": "ous",
        "lemma": "-ής（…的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "andro-(男性) + gyn(女性) + -ous(…的)：同时带有男性与女性特征的 → 雌雄同体的、兼具两性特征的",
    "mnemonic": "andro(男) + gyn(女) + ous(…的)：一件衣服既能穿出男装轮廓又能穿出女装气质，就是 androgynous",
    "examples": [
      {
        "en": "The designer favored an androgynous silhouette that ignored conventional gender lines.",
        "zh": "这位设计师偏爱无视传统性别界限的雌雄同体廓形。"
      }
    ],
    "collocations": [
      "an androgynous look",
      "androgynous style",
      "an androgynous figure"
    ],
    "synonyms": [
      "gender-neutral",
      "unisex"
    ],
    "antonyms": [
      "strictly gendered",
      "sex-typed"
    ],
    "cognates": [
      "gynecology",
      "misogynist",
      "gynoid",
      "gynecomastia"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'androgynous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|androgynus||man-woman, hermaphrodite}}, from {{der|en|grc|ἀνδρόγῠνος}}, from {{af|grc|ἀνήρ|γῠνή|-ος|t1=man|t2=woman|t3={{af|en|-ous}}|pos3=adjectival suffix|nocat=1}}, equivalent to {{af|en|andro-|gyno-|-ous}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/androgynous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-paternal",
    "type": "meaning-mcq",
    "wordIds": [
      "paternal"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "paternal",
    "options": [
      "父亲的；父系的",
      "主祷文；环形升降机",
      "族长；家长",
      "父亲身份；父系血统"
    ],
    "optionWordIds": [
      "paternal",
      "paternoster",
      "patriarch",
      "paternity"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-paternal",
    "type": "spell",
    "wordIds": [
      "paternal"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "父亲的；父系的",
    "rootHint": "pater = 父亲·祖先",
    "accepted": [
      "paternal"
    ]
  },
  {
    "id": "cloze-pater-paternal",
    "type": "cloze",
    "wordIds": [
      "paternal"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The inheritance passed down the ____ side of the family without a break.",
    "requiredPos": "adj",
    "correctWordId": "paternal",
    "options": [
      "paternoster",
      "patrimony",
      "patriarch",
      "paternal"
    ]
  },
  {
    "id": "mcq-paternity",
    "type": "meaning-mcq",
    "wordIds": [
      "paternity"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "paternity",
    "options": [
      "祖传家产；世袭遗产",
      "父亲的；父系的",
      "父亲身份；父系血统",
      "族长；家长"
    ],
    "optionWordIds": [
      "patrimony",
      "paternal",
      "paternity",
      "patriarch"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-paternity",
    "type": "spell",
    "wordIds": [
      "paternity"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "父亲身份；父系血统",
    "rootHint": "pater = 父亲·祖先",
    "accepted": [
      "paternity"
    ]
  },
  {
    "id": "cloze-pater-paternity",
    "type": "cloze",
    "wordIds": [
      "paternity"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the hearing, the court ordered a DNA test to settle the question of ____.",
    "requiredPos": "n",
    "correctWordId": "paternity",
    "options": [
      "psychedelic",
      "paternal",
      "repel",
      "paternity"
    ]
  },
  {
    "id": "mcq-patrimony",
    "type": "meaning-mcq",
    "wordIds": [
      "patrimony"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "patrimony",
    "options": [
      "父亲的；父系的",
      "父亲身份；父系血统",
      "族长；家长",
      "祖传家产；世袭遗产"
    ],
    "optionWordIds": [
      "paternal",
      "paternity",
      "patriarch",
      "patrimony"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-patrimony",
    "type": "spell",
    "wordIds": [
      "patrimony"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "祖传家产；世袭遗产",
    "rootHint": "pater = 父亲·祖先",
    "accepted": [
      "patrimony"
    ]
  },
  {
    "id": "cloze-pater-patrimony",
    "type": "cloze",
    "wordIds": [
      "patrimony"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She refused to squander the ____ passed down from her great-grandfather.",
    "requiredPos": "n",
    "correctWordId": "patrimony",
    "options": [
      "salient",
      "benevolent",
      "patrimony",
      "paternal"
    ]
  },
  {
    "id": "mcq-patriarch",
    "type": "meaning-mcq",
    "wordIds": [
      "patriarch"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "patriarch",
    "options": [
      "族长；家长",
      "父亲身份；父系血统",
      "主祷文；环形升降机",
      "祖传家产；世袭遗产"
    ],
    "optionWordIds": [
      "patriarch",
      "paternity",
      "paternoster",
      "patrimony"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-patriarch",
    "type": "spell",
    "wordIds": [
      "patriarch"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "族长；家长",
    "rootHint": "pater = 父亲·祖先",
    "accepted": [
      "patriarch"
    ]
  },
  {
    "id": "cloze-pater-patriarch",
    "type": "cloze",
    "wordIds": [
      "patriarch"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "At the funeral, every relative waited for the ____ to speak first.",
    "requiredPos": "n",
    "correctWordId": "patriarch",
    "options": [
      "patriarch",
      "paternal",
      "hegemonic",
      "nocuous"
    ]
  },
  {
    "id": "mcq-paternoster",
    "type": "meaning-mcq",
    "wordIds": [
      "paternoster"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "paternoster",
    "options": [
      "祖传家产；世袭遗产",
      "父亲的；父系的",
      "主祷文；环形升降机",
      "族长；家长"
    ],
    "optionWordIds": [
      "patrimony",
      "paternal",
      "paternoster",
      "patriarch"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-paternoster",
    "type": "spell",
    "wordIds": [
      "paternoster"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "主祷文；环形升降机",
    "rootHint": "pater = 父亲·祖先",
    "accepted": [
      "paternoster"
    ]
  },
  {
    "id": "cloze-pater-paternoster",
    "type": "cloze",
    "wordIds": [
      "paternoster"
    ],
    "rootIds": [
      "pater"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The archivist rode the ____ to reach the basement stacks.",
    "requiredPos": "n",
    "correctWordId": "paternoster",
    "options": [
      "paternal",
      "paternoster",
      "interjacent",
      "digest"
    ]
  },
  {
    "id": "mm-pater",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "pater"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pater' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pater",
    "options": [
      "引领·霸权",
      "甘甜·惬意",
      "地点·场所",
      "父亲·祖先"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-monogamy",
    "type": "meaning-mcq",
    "wordIds": [
      "monogamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "monogamy",
    "options": [
      "多配偶制；一夫多妻（或一妻多夫）制",
      "一夫一妻制；单配偶制",
      "族外婚；异族通婚",
      "一夫一妻的；单配偶的"
    ],
    "optionWordIds": [
      "polygamy",
      "monogamy",
      "exogamy",
      "monogamous"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-monogamy",
    "type": "spell",
    "wordIds": [
      "monogamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "一夫一妻制；单配偶制",
    "rootHint": "gam = 婚配·结合",
    "accepted": [
      "monogamy"
    ]
  },
  {
    "id": "cloze-gam-monogamy",
    "type": "cloze",
    "wordIds": [
      "monogamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Many species pair for life, but the documentary argues that ____ is far from universal among birds.",
    "requiredPos": "n",
    "correctWordId": "monogamy",
    "options": [
      "elucidate",
      "monogamous",
      "monogamy",
      "intermittent"
    ]
  },
  {
    "id": "mcq-polygamy",
    "type": "meaning-mcq",
    "wordIds": [
      "polygamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "polygamy",
    "options": [
      "族外婚；异族通婚",
      "配子；生殖细胞",
      "多配偶制；一夫多妻（或一妻多夫）制",
      "一夫一妻制；单配偶制"
    ],
    "optionWordIds": [
      "exogamy",
      "gamete",
      "polygamy",
      "monogamy"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-polygamy",
    "type": "spell",
    "wordIds": [
      "polygamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多配偶制；一夫多妻（或一妻多夫）制",
    "rootHint": "gam = 婚配·结合",
    "accepted": [
      "polygamy"
    ]
  },
  {
    "id": "cloze-gam-polygamy",
    "type": "cloze",
    "wordIds": [
      "polygamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The novel is set in a community where ____ has been practiced for generations.",
    "requiredPos": "n",
    "correctWordId": "polygamy",
    "options": [
      "polygamy",
      "resilient",
      "pellucid",
      "monogamous"
    ]
  },
  {
    "id": "mcq-gamete",
    "type": "meaning-mcq",
    "wordIds": [
      "gamete"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gamete",
    "options": [
      "配子；生殖细胞",
      "族外婚；异族通婚",
      "多配偶制；一夫多妻（或一妻多夫）制",
      "一夫一妻的；单配偶的"
    ],
    "optionWordIds": [
      "gamete",
      "exogamy",
      "polygamy",
      "monogamous"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-gamete",
    "type": "spell",
    "wordIds": [
      "gamete"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "配子；生殖细胞",
    "rootHint": "gam = 婚配·结合",
    "accepted": [
      "gamete"
    ]
  },
  {
    "id": "cloze-gam-gamete",
    "type": "cloze",
    "wordIds": [
      "gamete"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "During fertilization, the male and female ____ fuse to form a zygote.",
    "requiredPos": "n",
    "correctWordId": "gamete",
    "options": [
      "repel",
      "monogamous",
      "coplanar",
      "gamete"
    ]
  },
  {
    "id": "mcq-exogamy",
    "type": "meaning-mcq",
    "wordIds": [
      "exogamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "exogamy",
    "options": [
      "多配偶制；一夫多妻（或一妻多夫）制",
      "族外婚；异族通婚",
      "配子；生殖细胞",
      "一夫一妻制；单配偶制"
    ],
    "optionWordIds": [
      "polygamy",
      "exogamy",
      "gamete",
      "monogamy"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-exogamy",
    "type": "spell",
    "wordIds": [
      "exogamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "族外婚；异族通婚",
    "rootHint": "gam = 婚配·结合",
    "accepted": [
      "exogamy"
    ]
  },
  {
    "id": "cloze-gam-exogamy",
    "type": "cloze",
    "wordIds": [
      "exogamy"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The anthropologist studied how ____ rules prevent close kin from marrying within the village.",
    "requiredPos": "n",
    "correctWordId": "exogamy",
    "options": [
      "monogamous",
      "exogamy",
      "equivocal",
      "xanthic"
    ]
  },
  {
    "id": "mcq-monogamous",
    "type": "meaning-mcq",
    "wordIds": [
      "monogamous"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "monogamous",
    "options": [
      "一夫一妻的；单配偶的",
      "配子；生殖细胞",
      "族外婚；异族通婚",
      "多配偶制；一夫多妻（或一妻多夫）制"
    ],
    "optionWordIds": [
      "monogamous",
      "gamete",
      "exogamy",
      "polygamy"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-monogamous",
    "type": "spell",
    "wordIds": [
      "monogamous"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "一夫一妻的；单配偶的",
    "rootHint": "gam = 婚配·结合",
    "accepted": [
      "monogamous"
    ]
  },
  {
    "id": "cloze-gam-monogamous",
    "type": "cloze",
    "wordIds": [
      "monogamous"
    ],
    "rootIds": [
      "gam"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Although the couple remained ____ for forty years, the film shows how much work that commitment required.",
    "requiredPos": "adj",
    "correctWordId": "monogamous",
    "options": [
      "monogamy",
      "gamete",
      "exogamy",
      "monogamous"
    ]
  },
  {
    "id": "mm-gam",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "gam"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gam' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gam",
    "options": [
      "婚配·结合",
      "硬化·僵硬",
      "地点·场所",
      "推动"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-sperm",
    "type": "meaning-mcq",
    "wordIds": [
      "sperm"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sperm",
    "options": [
      "精子细胞；游动精子",
      "精子；精液",
      "零星的；偶发的",
      "孢子；芽孢"
    ],
    "optionWordIds": [
      "spermatozoon",
      "sperm",
      "sporadic",
      "spore"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-sperm",
    "type": "spell",
    "wordIds": [
      "sperm"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "精子；精液",
    "rootHint": "speir = 播种·撒种",
    "accepted": [
      "sperm"
    ]
  },
  {
    "id": "cloze-speir-sperm",
    "type": "cloze",
    "wordIds": [
      "sperm"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lab technician used a slide to confirm that the donor's sample contained active ____.",
    "requiredPos": "n",
    "correctWordId": "sperm",
    "options": [
      "terrify",
      "spermatic",
      "sperm",
      "sporadic"
    ]
  },
  {
    "id": "mcq-spore",
    "type": "meaning-mcq",
    "wordIds": [
      "spore"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "spore",
    "options": [
      "孢子；芽孢",
      "精子的；与精子有关的（医学与生物学用语）",
      "精子细胞；游动精子",
      "零星的；偶发的"
    ],
    "optionWordIds": [
      "spore",
      "spermatic",
      "spermatozoon",
      "sporadic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-spore",
    "type": "spell",
    "wordIds": [
      "spore"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "孢子；芽孢",
    "rootHint": "speir = 播种·撒种",
    "accepted": [
      "spore"
    ]
  },
  {
    "id": "cloze-speir-spore",
    "type": "cloze",
    "wordIds": [
      "spore"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After months of dry weather, the fungus finally released a single ____ into the air.",
    "requiredPos": "n",
    "correctWordId": "spore",
    "options": [
      "sporadic",
      "orthodox",
      "spermatic",
      "spore"
    ]
  },
  {
    "id": "mcq-sporadic",
    "type": "meaning-mcq",
    "wordIds": [
      "sporadic"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sporadic",
    "options": [
      "孢子；芽孢",
      "精子；精液",
      "零星的；偶发的",
      "精子细胞；游动精子"
    ],
    "optionWordIds": [
      "spore",
      "sperm",
      "sporadic",
      "spermatozoon"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-sporadic",
    "type": "spell",
    "wordIds": [
      "sporadic"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "零星的；偶发的",
    "rootHint": "speir = 播种·撒种",
    "accepted": [
      "sporadic"
    ]
  },
  {
    "id": "cloze-speir-sporadic",
    "type": "cloze",
    "wordIds": [
      "sporadic"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The city recorded ____ power cuts during the heatwave, but the grid stayed online.",
    "requiredPos": "adj",
    "correctWordId": "sporadic",
    "options": [
      "spermatozoon",
      "sporadic",
      "spore",
      "sperm"
    ]
  },
  {
    "id": "mcq-spermatozoon",
    "type": "meaning-mcq",
    "wordIds": [
      "spermatozoon"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "spermatozoon",
    "options": [
      "精子的；与精子有关的（医学与生物学用语）",
      "精子；精液",
      "零星的；偶发的",
      "精子细胞；游动精子"
    ],
    "optionWordIds": [
      "spermatic",
      "sperm",
      "sporadic",
      "spermatozoon"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-spermatozoon",
    "type": "spell",
    "wordIds": [
      "spermatozoon"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "精子细胞；游动精子",
    "rootHint": "speir = 播种·撒种",
    "accepted": [
      "spermatozoon"
    ]
  },
  {
    "id": "cloze-speir-spermatozoon",
    "type": "cloze",
    "wordIds": [
      "spermatozoon"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Under high magnification, the biologist watched each ____ swim toward the egg.",
    "requiredPos": "n",
    "correctWordId": "spermatozoon",
    "options": [
      "spermatic",
      "sporadic",
      "spermatozoon",
      "exult"
    ]
  },
  {
    "id": "mcq-spermatic",
    "type": "meaning-mcq",
    "wordIds": [
      "spermatic"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "spermatic",
    "options": [
      "孢子；芽孢",
      "精子细胞；游动精子",
      "精子的；与精子有关的（医学与生物学用语）",
      "零星的；偶发的"
    ],
    "optionWordIds": [
      "spore",
      "spermatozoon",
      "spermatic",
      "sporadic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-spermatic",
    "type": "spell",
    "wordIds": [
      "spermatic"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "精子的；与精子有关的（医学与生物学用语）",
    "rootHint": "speir = 播种·撒种",
    "accepted": [
      "spermatic"
    ]
  },
  {
    "id": "cloze-speir-spermatic",
    "type": "cloze",
    "wordIds": [
      "spermatic"
    ],
    "rootIds": [
      "speir"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lab manual classifies any fluid that carries sperm toward the egg as ____.",
    "requiredPos": "adj",
    "correctWordId": "spermatic",
    "options": [
      "spermatozoon",
      "spermatic",
      "spore",
      "portcullis"
    ]
  },
  {
    "id": "mm-speir",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "speir"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'speir' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "speir",
    "options": [
      "车轮·旋转",
      "播种·撒种",
      "细胞·腔",
      "甄别·分辨"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-atrophy",
    "type": "meaning-mcq",
    "wordIds": [
      "atrophy"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "atrophy",
    "options": [
      "异养生物",
      "自养生物",
      "滋养层；滋养外胚层",
      "萎缩；退化"
    ],
    "optionWordIds": [
      "heterotroph",
      "autotroph",
      "trophoblast",
      "atrophy"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-atrophy",
    "type": "spell",
    "wordIds": [
      "atrophy"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "萎缩；退化",
    "rootHint": "treph = 哺育·生长",
    "accepted": [
      "atrophy"
    ]
  },
  {
    "id": "cloze-treph-atrophy",
    "type": "cloze",
    "wordIds": [
      "atrophy"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Without resistance training, the patient's immobilized shoulder began to show signs of ____.",
    "requiredPos": "n",
    "correctWordId": "atrophy",
    "options": [
      "evocative",
      "digest",
      "trophic",
      "atrophy"
    ]
  },
  {
    "id": "mcq-trophic",
    "type": "meaning-mcq",
    "wordIds": [
      "trophic"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "trophic",
    "options": [
      "萎缩；退化",
      "异养生物",
      "滋养层；滋养外胚层",
      "营养的；与营养有关的"
    ],
    "optionWordIds": [
      "atrophy",
      "heterotroph",
      "trophoblast",
      "trophic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-trophic",
    "type": "spell",
    "wordIds": [
      "trophic"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "营养的；与营养有关的",
    "rootHint": "treph = 哺育·生长",
    "accepted": [
      "trophic"
    ]
  },
  {
    "id": "cloze-treph-trophic",
    "type": "cloze",
    "wordIds": [
      "trophic"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The researchers mapped each species' position in the marine ____ web.",
    "requiredPos": "adj",
    "correctWordId": "trophic",
    "options": [
      "autotroph",
      "heterotroph",
      "trophic",
      "atrophy"
    ]
  },
  {
    "id": "mcq-autotroph",
    "type": "meaning-mcq",
    "wordIds": [
      "autotroph"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "autotroph",
    "options": [
      "异养生物",
      "自养生物",
      "滋养层；滋养外胚层",
      "营养的；与营养有关的"
    ],
    "optionWordIds": [
      "heterotroph",
      "autotroph",
      "trophoblast",
      "trophic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-autotroph",
    "type": "spell",
    "wordIds": [
      "autotroph"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "自养生物",
    "rootHint": "treph = 哺育·生长",
    "accepted": [
      "autotroph"
    ]
  },
  {
    "id": "cloze-treph-autotroph",
    "type": "cloze",
    "wordIds": [
      "autotroph"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the pond ecosystem, algae act as the main ____ because they make their own food.",
    "requiredPos": "n",
    "correctWordId": "autotroph",
    "options": [
      "trophic",
      "autotroph",
      "anonymous",
      "purport"
    ]
  },
  {
    "id": "mcq-heterotroph",
    "type": "meaning-mcq",
    "wordIds": [
      "heterotroph"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "heterotroph",
    "options": [
      "自养生物",
      "异养生物",
      "滋养层；滋养外胚层",
      "营养的；与营养有关的"
    ],
    "optionWordIds": [
      "autotroph",
      "heterotroph",
      "trophoblast",
      "trophic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-heterotroph",
    "type": "spell",
    "wordIds": [
      "heterotroph"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "异养生物",
    "rootHint": "treph = 哺育·生长",
    "accepted": [
      "heterotroph"
    ]
  },
  {
    "id": "cloze-treph-heterotroph",
    "type": "cloze",
    "wordIds": [
      "heterotroph"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The fungus is a ____ that absorbs nutrients from decaying leaves.",
    "requiredPos": "n",
    "correctWordId": "heterotroph",
    "options": [
      "liberal",
      "accurate",
      "trophic",
      "heterotroph"
    ]
  },
  {
    "id": "mcq-trophoblast",
    "type": "meaning-mcq",
    "wordIds": [
      "trophoblast"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "trophoblast",
    "options": [
      "异养生物",
      "自养生物",
      "营养的；与营养有关的",
      "滋养层；滋养外胚层"
    ],
    "optionWordIds": [
      "heterotroph",
      "autotroph",
      "trophic",
      "trophoblast"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-trophoblast",
    "type": "spell",
    "wordIds": [
      "trophoblast"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "滋养层；滋养外胚层",
    "rootHint": "treph = 哺育·生长",
    "accepted": [
      "trophoblast"
    ]
  },
  {
    "id": "cloze-treph-trophoblast",
    "type": "cloze",
    "wordIds": [
      "trophoblast"
    ],
    "rootIds": [
      "treph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After implantation, the developing ____ begins to form the early placenta.",
    "requiredPos": "n",
    "correctWordId": "trophoblast",
    "options": [
      "mitochondrial",
      "maneuver",
      "trophic",
      "trophoblast"
    ]
  },
  {
    "id": "mm-treph",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "treph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'treph' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "treph",
    "options": [
      "哺育·生长",
      "真实",
      "粪肥·腐殖",
      "书卷·典籍"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-gynecology",
    "type": "meaning-mcq",
    "wordIds": [
      "gynecology"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gynecology",
    "options": [
      "雌雄同体的；兼具两性特征的",
      "男性乳房发育症；女性型乳房",
      "女性机器人；女形仿生人（科幻语境）",
      "妇科学；妇科"
    ],
    "optionWordIds": [
      "androgynous",
      "gynecomastia",
      "gynoid",
      "gynecology"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-gynecology",
    "type": "spell",
    "wordIds": [
      "gynecology"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "妇科学；妇科",
    "rootHint": "gyn = 女性·母体",
    "accepted": [
      "gynecology"
    ]
  },
  {
    "id": "cloze-gyn-gynecology",
    "type": "cloze",
    "wordIds": [
      "gynecology"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After moving to the new city, she booked an appointment at a ____ clinic.",
    "requiredPos": "n",
    "correctWordId": "gynecology",
    "options": [
      "volatile",
      "androgynous",
      "verbatim",
      "gynecology"
    ]
  },
  {
    "id": "mcq-misogynist",
    "type": "meaning-mcq",
    "wordIds": [
      "misogynist"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "misogynist",
    "options": [
      "厌女者；厌恶女性的人",
      "男性乳房发育症；女性型乳房",
      "妇科学；妇科",
      "女性机器人；女形仿生人（科幻语境）"
    ],
    "optionWordIds": [
      "misogynist",
      "gynecomastia",
      "gynecology",
      "gynoid"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-misogynist",
    "type": "spell",
    "wordIds": [
      "misogynist"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "厌女者；厌恶女性的人",
    "rootHint": "gyn = 女性·母体",
    "accepted": [
      "misogynist"
    ]
  },
  {
    "id": "cloze-gyn-misogynist",
    "type": "cloze",
    "wordIds": [
      "misogynist"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The senator dismissed the complaint as the work of a bitter ____.",
    "requiredPos": "n",
    "correctWordId": "misogynist",
    "options": [
      "primordial",
      "literal",
      "misogynist",
      "androgynous"
    ]
  },
  {
    "id": "mcq-gynoid",
    "type": "meaning-mcq",
    "wordIds": [
      "gynoid"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gynoid",
    "options": [
      "妇科学；妇科",
      "女性机器人；女形仿生人（科幻语境）",
      "男性乳房发育症；女性型乳房",
      "厌女者；厌恶女性的人"
    ],
    "optionWordIds": [
      "gynecology",
      "gynoid",
      "gynecomastia",
      "misogynist"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-gynoid",
    "type": "spell",
    "wordIds": [
      "gynoid"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "女性机器人；女形仿生人（科幻语境）",
    "rootHint": "gyn = 女性·母体",
    "accepted": [
      "gynoid"
    ]
  },
  {
    "id": "cloze-gyn-gynoid",
    "type": "cloze",
    "wordIds": [
      "gynoid"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The sci-fi museum's newest exhibit is a ____ that serves tea to visitors.",
    "requiredPos": "n",
    "correctWordId": "gynoid",
    "options": [
      "synchronize",
      "androgynous",
      "gynoid",
      "remonstrate"
    ]
  },
  {
    "id": "mcq-gynecomastia",
    "type": "meaning-mcq",
    "wordIds": [
      "gynecomastia"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gynecomastia",
    "options": [
      "男性乳房发育症；女性型乳房",
      "厌女者；厌恶女性的人",
      "女性机器人；女形仿生人（科幻语境）",
      "妇科学；妇科"
    ],
    "optionWordIds": [
      "gynecomastia",
      "misogynist",
      "gynoid",
      "gynecology"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-gynecomastia",
    "type": "spell",
    "wordIds": [
      "gynecomastia"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "男性乳房发育症；女性型乳房",
    "rootHint": "gyn = 女性·母体",
    "accepted": [
      "gynecomastia"
    ]
  },
  {
    "id": "cloze-gyn-gynecomastia",
    "type": "cloze",
    "wordIds": [
      "gynecomastia"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The adolescent was reassured that ____ often resolves as hormone levels stabilize.",
    "requiredPos": "n",
    "correctWordId": "gynecomastia",
    "options": [
      "androgynous",
      "immense",
      "nominate",
      "gynecomastia"
    ]
  },
  {
    "id": "mcq-androgynous",
    "type": "meaning-mcq",
    "wordIds": [
      "androgynous"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "androgynous",
    "options": [
      "厌女者；厌恶女性的人",
      "女性机器人；女形仿生人（科幻语境）",
      "雌雄同体的；兼具两性特征的",
      "男性乳房发育症；女性型乳房"
    ],
    "optionWordIds": [
      "misogynist",
      "gynoid",
      "androgynous",
      "gynecomastia"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-androgynous",
    "type": "spell",
    "wordIds": [
      "androgynous"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "雌雄同体的；兼具两性特征的",
    "rootHint": "gyn = 女性·母体",
    "accepted": [
      "androgynous"
    ]
  },
  {
    "id": "cloze-gyn-androgynous",
    "type": "cloze",
    "wordIds": [
      "androgynous"
    ],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The actor's ____ appearance allowed the director to cast them in either role.",
    "requiredPos": "adj",
    "correctWordId": "androgynous",
    "options": [
      "gynoid",
      "misogynist",
      "androgynous",
      "gynecology"
    ]
  },
  {
    "id": "mm-gyn",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "gyn"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gyn' group-12"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gyn",
    "options": [
      "放置·摆定",
      "女性·母体",
      "头颅·首要",
      "度量·标尺"
    ],
    "correctIndex": 1
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-pater-paternal",
    "translation": "遗产沿着家族的父系一侧代代相传，从未中断。",
    "explanation": "空位在定冠词 the 与名词 side 之间，必须是修饰 family 的形容词；“继承沿家族一侧传下去”又把语义限定为按血缘方向划分的一支。patern-(父亲) + -al(…的) 构成 paternal，paternal side 即“父系一侧”；maternal side（母系一侧）虽词性相同，却与 inheritance passed down 的家族方向线索不匹配，因此答案唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-pater-paternity",
    "translation": "庭审后，法院下令进行 DNA 检测，以解决父亲身份的问题。",
    "explanation": "空位在 of 之后，需要一个抽象名词，且前面的 DNA test 与 the question of 共同指向“确认谁是父亲”。patern-(父亲) + -ity(身份) 构成 paternity，establish paternity 是固定表达；fatherhood 虽近义，但本句强调法律程序要确认的身份，且不在本根词表内，故选 paternity。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-pater-patrimony",
    "translation": "她拒绝挥霍曾祖父传下来的祖传家产。",
    "explanation": "空位是 squander 的宾语，后面 passed down from her great-grandfather 又把语义限定为“从祖辈传下来的财产”，需要一个表示继承家产的名词；patri-(父亲·祖先) + -mony(所有物·归属) 构成 patrimony，正对应“祖传家产、世袭遗产”；同根的 patriarch 是人、paternity 是抽象的父亲身份，二者都无法被 squander（挥霍），paternoster 是祷词或升降机，也不构成可挥霍的家产，故选 patrimony。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-pater-patriarch",
    "translation": "葬礼上，每位亲属都等着族长先发言。",
    "explanation": "空位是 waited for the ____ 的宾语，后面 to speak first 要求先行词是能发言的人，前面 At the funeral 与 every relative 又提示要填一位在家族中居首位、被众人敬候的长辈；patri-(父亲·祖先) + -arch(统治·为首) 构成 patriarch，正对应“族长、家长”；patrimony 是祖传财产、paternity 是抽象的父子身份、paternoster 是祷词，三者都不能在葬礼上发言，故选 patriarch。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-pater-paternoster",
    "translation": "档案管理员乘环形升降机前往地下室各层。",
    "explanation": "空位是 rode 的宾语，后面 to reach the basement floors 提示一种在楼层间移动的装置；archive 与 basement 又排除了祈祷或祷词场景。patern-(父) + -oster(我们的) 构成 paternoster，源自拉丁语“我们的父”，老式环形升降机因像念珠一样循环运转而得名；paternity 等同根名词均不表示可乘坐的设备，因此答案唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gam-monogamy",
    "translation": "许多物种终身配对，但这部纪录片认为，一夫一妻制在鸟类中远非普遍。",
    "explanation": "空位是主语，后接 is far from universal，前面的 pair for life 与 among birds 把语义限定为一种配偶制度。mono-(单一) + gam(婚配) + -y(制度) 构成 monogamy，正对应“一夫一妻制”；monogamous 是形容词，不能作从句主语，因此词性与语境共同锁定答案。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gam-polygamy",
    "translation": "这部小说设定在一个世世代代实行多配偶制的社群里。",
    "explanation": "空位是 where 从句的主语，后接 has been practiced for generations，需要一个可被“实行”的制度名词；a community 与 for generations 又提示这是一种长期存在的婚配习俗。poly-(多) + gam(婚配) + -y(制度) 构成 polygamy，正对应“多配偶制”；monogamy 语义方向相反，exogamy 强调群体内外而非配偶数量，故选 polygamy。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gam-gamete",
    "translation": "受精时，雄性和雌性配子融合形成合子。",
    "explanation": "空位是 fuse 的主语，前面的 male and female 提示要填两种相对的生殖细胞，后面的 to form a zygote 把场景锁定在受精过程。gam-(婚配·结合) + -ete(者·产物) 构成 gamete，指参与结合的配子；sperm 虽是雄性配子之一，却不能同时涵盖 male and female，因此 gamete 是唯一同时满足数量与性别的答案。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gam-exogamy",
    "translation": "这位人类学家研究了族外婚规则如何阻止近亲在村内通婚。",
    "explanation": "空位修饰 rules，需要一个名词作定语，且 prevent close kin from marrying within the village 把制度限定为“向外找配偶”。exo-(外部) + gam(婚配) + -y(制度) 构成 exogamy，正对应“族外婚”；endogamy（族内婚）方向相反，monogamy / polygamy 讲配偶数量而非群体边界，故选 exogamy。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gam-monogamous",
    "translation": "尽管这对伴侣四十年来始终一夫一妻，影片仍展现了这份承诺需要付出多少努力。",
    "explanation": "空位在 remained 之后，需要形容词作表语，且 for forty years 与 how much work that commitment required 把语义限定为一种长期维持的关系状态。mono-(单一) + gam(婚配) + -ous(…的) 构成 monogamous，正对应“一夫一妻的”；monogamy 是名词，不能直接作表语，故选 monogamous。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-speir-sperm",
    "translation": "实验室技术员用玻片确认捐献者的样本中含有活跃的精子。",
    "explanation": "空位是 contained 的宾语，前面的 donor’s sample 与 active 把语境限定为生殖医学样本中的雄性生殖细胞。sperm(种子) 回指 σπείρω「播种」，在英语中泛指精子或精液，active sperm 是常见搭配；spore 虽也是“种子”类词，却属于真菌或植物繁殖，无法出现在捐精样本中，故选 sperm。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-speir-spore",
    "translation": "经过数月干旱，真菌终于向空气中释放了一个孢子。",
    "explanation": "空位是 released 的宾语，前面的 fungus 与 into the air 把语境限定为真菌的繁殖体。spor-(撒种·种子) + -e(名词词尾) 构成 spore，正对应真菌释放的孢子；sperm 虽同指“种子”义的后代，却属于动物生殖，与 fungus 的繁殖方式不符，因此答案唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-speir-sporadic",
    "translation": "这座城市在热浪期间记录了零星的断电，但电网仍保持在线。",
    "explanation": "空位修饰 power cuts，需要形容词，且 during the heatwave 与 but the grid stayed online 提示断电是偶发而非持续。sporad-(像撒种一样零散) + -ic(…的) 构成 sporadic，正对应“零星的”；constant 或 continuous 与 but the grid stayed online 的转折语义冲突，故选 sporadic。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-speir-spermatozoon",
    "translation": "在高倍放大下，生物学家观察到每个精子细胞游向卵子。",
    "explanation": "空位是 watched 的宾语，后接 swim toward the egg，前面的 Under high magnification 提示要观察一个会游动的单细胞。sperm-(种子) + -ato(产物) + -zoon(动物) 构成 spermatozoon，字面即“会游动的种子动物”，正对应单个精子细胞；sperm 泛指精子群体，不能与 each 搭配，故选 spermatozoon。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-speir-spermatic",
    "translation": "实验手册将任何携带精子游向卵子的液体都归为精子的。",
    "explanation": "空位在 as 之后，作 classifies 的宾语补足语，描述被归类液体的属性，因此必须是形容词，名词词性的干扰项无法承担这一属性描述功能；sperm-(精子·种子) + -atic(与…有关的) 构成 spermatic，即“与精子有关的”，classifies ... as spermatic 是固定分类说法。同根名词 sperm、spermatozoon 若填入，句子就变成“把液体本身归为精子”，与定语从句 carries sperm（液体携带精子）自相矛盾——携带者不可能同时就是被携带物；spore 属于真菌繁殖，更与动物生殖语境无关，故选 spermatic。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-treph-atrophy",
    "translation": "没有抗阻训练，患者被固定的肩膀开始出现萎缩迹象。",
    "explanation": "空位在 signs of 之后，需要一个抽象名词，且 Without resistance training 与 immobilized shoulder 把语境限定为肌肉因缺乏使用而退化。a-(无) + troph(哺育·生长) + -y(状态) 构成 atrophy，正对应“得不到营养或刺激而萎缩”；growth 与 development 方向相反，故选 atrophy。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-treph-trophic",
    "translation": "研究者绘制了每个物种在海洋营养网中的位置。",
    "explanation": "空位修饰 web，需要形容词，且 each species’ position in the marine 提示要填与食物链层级相关的词。troph-(营养·哺育) + -ic(…的) 构成 trophic，trophic web 是生态学中的“营养网”；nutritional 虽近义，却不与 web 构成生态学术语，故选 trophic。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-treph-autotroph",
    "translation": "在池塘生态系统中，藻类是主要的自养生物，因为它们能自己制造食物。",
    "explanation": "空位是 act as 的表语，后接 because they make their own food，语义明确指向“自己制造养分的生物”。auto-(自己) + troph(哺育·生长) 构成 autotroph，正对应自养生物；heterotroph 必须摄取其他生物，与 make their own food 直接矛盾，因此答案唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-treph-heterotroph",
    "translation": "这种真菌是异养生物，靠吸收腐烂叶片中的养分生存。",
    "explanation": "空位是 is a 之后的表语，后接 absorbs nutrients from decaying leaves，提示要填一种从外界摄取养分的生物。hetero-(不同的) + troph(哺育·生长) 构成 heterotroph，正对应异养生物；autotroph 能自己制造食物，与 absorbs nutrients from decaying leaves 不符，故选 heterotroph。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-treph-trophoblast",
    "translation": "着床后，发育中的滋养层开始形成早期胎盘。",
    "explanation": "空位是主语，后接 begins to form the early placenta，前面的 After implantation 把语境限定在胚胎着床后的早期组织。troph-(滋养) + -o(连接) + -blast(胚芽·细胞) 构成 trophoblast，正对应形成胎盘的滋养层；autotroph / heterotroph 是生态学中的生物类型，不能在子宫语境中作主语，因此答案唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gyn-gynecology",
    "translation": "搬到新城市后，她在一家妇科诊所预约了就诊。",
    "explanation": "空位修饰 clinic，需要名词作定语，且 appointment 与 she 把语境限定为女性就医场景。gyn-(女性) + -ecology(…学) 构成 gynecology，gynecology clinic 是“妇科诊所”的常见表达；andrology（男科）与主语 she 的语境不符，故选 gynecology。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gyn-misogynist",
    "translation": "这位参议员把投诉斥为一名心怀怨恨的厌女者所为。",
    "explanation": "空位是 as the work of a 之后的名词，且 bitter 与 dismissed the complaint 提示要填一个带有敌意的人。mis-(仇恨) + gyn(女性) + -ist(…的人) 构成 misogynist，正对应“厌女者”；同根的 gynoid 是科幻展品中的机器人、gynecology 是学科，都不表示“怀有仇恨的人”，无法与 bitter 和 the work of 搭配，故选 misogynist。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gyn-gynoid",
    "translation": "科幻博物馆最新的展品是一个为游客端茶的女性机器人。",
    "explanation": "空位在 is a 与定语从句 that serves tea to visitors 之间，需要一个可数名词作表语，因此形容词等异词性干扰项直接被排除。gyn-(女性) + -oid(形似) 构成 gynoid，字面即“外形像女性的机器人”，正对应科幻展陈中端茶迎客的人形机器；同根形容词 androgynous（兼具两性特征的）不能跟在 is a 之后作名词表语，misogynist 指怀有仇恨的人而非展品，gynecology 与 gynecomastia 是医学词，均不表示会服务的机器，故选 gynoid。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gyn-gynecomastia",
    "translation": "医生让这名青少年放心，男性乳房发育症通常会随着激素水平稳定而消退。",
    "explanation": "空位是 that 从句的主语，后接 often resolves as hormone levels stabilize，把语境限定为一种可能自行缓解的男性生理变化。gyn-(女性型) + -comastia(乳房肥大) 构成 gynecomastia，正对应男性乳房发育症；gynecology 是学科，不能“消退”，因此答案唯一。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "questionId": "cloze-gyn-androgynous",
    "translation": "这位演员雌雄同体的外表让导演可以让他们出演任何一个角色。",
    "explanation": "空位修饰 appearance，需要形容词，且 cast them in either role 提示外表跨越了传统性别分类。andro-(男性) + gyn(女性) + -ous(…的) 构成 androgynous，正对应“兼具两性特征的”；misogynist 是名词，不能修饰 appearance，故选 androgynous。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "pater",
    "senses": [
      {
        "sense": "父亲·父系",
        "gloss": "pater / patris 的直接后裔，讲父亲身份与父系方向",
        "hook": "家族树上从父亲一侧垂下来的线：paternal 是形容词，paternity 是要确认的身份",
        "words": [
          "paternal",
          "paternity"
        ]
      },
      {
        "sense": "家产·家族权威·祷词",
        "gloss": "把“父亲”放进祖传财产、家族权威与祷词里",
        "hook": "patrimony 是从父辈传下的家产，patriarch 是执掌家族权威的族长，paternoster 是“我们的父”",
        "words": [
          "patrimony",
          "patriarch",
          "paternoster"
        ]
      }
    ],
    "memoryHook": "pater「父亲」是一根“父系线”：paternal 描写这条线的方向，paternity 确认这条线上的身份，patrimony 是从父辈传下的家产，patriarch 是握着家族权威的长辈，paternoster 则把“父”写进祷词。",
    "analogies": [
      "与 maternal（母亲的）对照：paternal / maternal 共用 -al(…的) 后缀，区别全在 pater 与 mater 两根“父母”词干上。",
      "与 andr（雄性·男子）对照：pater 讲“父亲身份与家户权威”，andr 讲“男性/雄性”这一更宽的性别范畴，两者不可互换。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "rootId": "gam",
    "senses": [
      {
        "sense": "婚配制度",
        "gloss": "γάμος 的“婚配”义在 mono- / poly- / exo- 前缀下分成不同制度",
        "hook": "一张婚约上写几个名字、配偶来自群体内还是群体外，决定 monogamy / polygamy / exogamy",
        "words": [
          "monogamy",
          "polygamy",
          "exogamy"
        ]
      },
      {
        "sense": "生殖细胞",
        "gloss": "γαμέτης 的“配偶”义落到生物学，成为参与结合的配子",
        "hook": "gamete 是要“成婚”的细胞，monogamous 是对这场婚配制度的形容",
        "words": [
          "gamete",
          "monogamous"
        ]
      }
    ],
    "memoryHook": "γάμος「婚配」是一场“结合”：mono- 让结合只发生一次，poly- 让结合发生多次，exo- 让结合跨出群体，gamete 则是结合现场的细胞，monogamous 是对这种结合方式的形容。",
    "analogies": [
      "与 andr / gyn 对照：gam 讲“如何婚配”，andr / gyn 讲“婚配双方的性别范畴”，三根常在人类学与生物学语境里同时出现。",
      "与 gen（出生·产生）对照：gamete 是“参与结合的细胞”，gen 更偏“产生后代”这一结果，前者是配子，后者是后代或产生过程。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "rootId": "speir",
    "senses": [
      {
        "sense": "种子·繁殖体",
        "gloss": "σπείρω 的“播种”义在生物学里变成 sperm 与 spore",
        "hook": "把“撒出去的种子”放大：动物版本是 sperm，真菌版本是 spore",
        "words": [
          "sperm",
          "spore"
        ]
      },
      {
        "sense": "零散散布",
        "gloss": "σποράς 的“零星散布”义进入英语，成为 sporadic",
        "hook": "像随手撒出去的种子一样东一点西一点，就是 sporadic",
        "words": [
          "sporadic"
        ]
      },
      {
        "sense": "精子专业术语",
        "gloss": "sperm- 加上 -ato 与 -atic，组成精子相关的专业术语",
        "hook": "spermatozoon 是会游动的单个精子，spermatic 是修饰管道与体液的形容词",
        "words": [
          "spermatozoon",
          "spermatic"
        ]
      }
    ],
    "memoryHook": "σπείρω「播种」：把 speir 记成“撒种”——撒到动物身上是 sperm，撒到真菌身上是 spore，撒得东零西散是 sporadic，单个会游动的种子是 spermatozoon，描述精子相关管道与体液的形容词是 spermatic。",
    "analogies": [
      "与 gen（出生·产生）对照：speir 的“种子”是被撒出去的起点，gen 更强调“产生”这个动作或结果；精子本体 sperm / spermatozoon 属于 speir 的“种子”家族，精子如何产生则落在 gen 的词族里，spermatic 只负责描述与精子有关的属性。",
      "与 gam（婚配·结合）对照：gamete 是参与结合的配子，sperm 是雄性配子之一，二者在受精语境里会同时出现，但 speir 讲“种子/撒播”，gam 讲“婚配/结合”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "rootId": "treph",
    "senses": [
      {
        "sense": "营养·生长",
        "gloss": "τρέφω 的“哺育”义在个体层面表现为营养状态与组织变化",
        "hook": "得到营养就生长，得不到就 atrophy；trophic 描述这种营养关系",
        "words": [
          "atrophy",
          "trophic"
        ]
      },
      {
        "sense": "自养·异养",
        "gloss": "auto- / hetero- 把“谁来喂养”分成两条生态路线",
        "hook": "自己做饭的是 autotroph，必须吃别人的是 heterotroph",
        "words": [
          "autotroph",
          "heterotroph"
        ]
      },
      {
        "sense": "滋养层",
        "gloss": "troph- + -blast 落到胚胎学，成为承担滋养功能的细胞层",
        "hook": "胚胎着床后，最外圈那层负责“喂养”的细胞就是 trophoblast",
        "words": [
          "trophoblast"
        ]
      }
    ],
    "memoryHook": "τρέφω「哺育·生长」：把 treph 记成“养”——养分不够会 atrophy，食物链里每级都是 trophic level，自己养自己是 autotroph，靠别人养是 heterotroph，胚胎里负责滋养的细胞层是 trophoblast。",
    "analogies": [
      "与 gen（出生·产生）对照：treph 讲“如何被养大”，gen 讲“如何被生出来”；atrophy 是养分断供后的退化，不是出生意义上的消失。",
      "与 speir（播种·撒种）对照：speir 的 sperm / spore 是被撒出去的种子，treph 的 autotroph / heterotroph 是靠什么获得营养的生物，两者都常在生物学语境出现但分工不同。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  },
  {
    "rootId": "gyn",
    "senses": [
      {
        "sense": "女性·妇科",
        "gloss": "γυνή 的“女性”义直接进入医学与日常词汇",
        "hook": "gynecology 是研究女性健康的学科，misogynist 是把仇恨指向女性的人",
        "words": [
          "gynecology",
          "misogynist"
        ]
      },
      {
        "sense": "机器人与生理表现",
        "gloss": "gyn- 与 -oid / -mastia 组合，描述女性外形的机器人或女性型生理特征",
        "hook": "gynoid 是外形像女性的机器人，gynecomastia 是出现女性型乳房",
        "words": [
          "gynoid",
          "gynecomastia"
        ]
      },
      {
        "sense": "两性并置",
        "gloss": "andro- + gyn- 把男性与女性放进同一个形容词",
        "hook": "androgynous 是把“男”与“女”同时穿在身上或写在气质里",
        "words": [
          "androgynous"
        ]
      }
    ],
    "memoryHook": "γυνή「女性」是一面“女性镜”：照进医学是 gynecology，照进敌意是 misogynist，照进仿生机器人是 gynoid，照进生理是 gynecomastia，与 andro- 并置则是 androgynous。",
    "analogies": [
      "与 andr（雄性·男子）对照：gyn 与 andr 常成对出现——androgynous 同时含两根，misogynist 与 misandrist 共享 mis-(仇恨) 前缀，gynoid 与 android 则是同一“形似”模板下的女形与男形两版人形机器人。",
      "与 pater（父亲·祖先）对照：pater 讲父系身份与家户权威，gyn 讲女性范畴与女性健康，两者都从家庭/性别经验进入学术词汇，但核心意象不同。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-12.draft.ts（group-12）"
      ]
    }
  }
];
