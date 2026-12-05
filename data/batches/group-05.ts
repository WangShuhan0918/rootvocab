/**
 * 组批次 group-05（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "facilitate",
    "surface": "facilitate",
    "ipa": {
      "uk": "/fəˈsɪlɪteɪt/",
      "us": "/fəˈsɪləteɪt/"
    },
    "pos": "v",
    "rootIds": [
      "fac"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "使…更容易，促进",
    "decomposition": [
      {
        "form": "facil",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造"
      },
      {
        "form": "itate",
        "lemma": "-itāre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使成为…"
      }
    ],
    "morphemeGloss": "facil(做得动、容易，facere 派生形容词) + -itate(使…)：把某件事变得做得动 → 使…更容易、促进",
    "mnemonic": "fac(做) + -itate(使…)：把挡在流程中间的石头搬开——facilitate the process 就是「让流程走得动」",
    "examples": [
      {
        "en": "The new payment gateway should facilitate purchases for customers abroad.",
        "zh": "新的支付网关应当方便海外顾客购物。"
      }
    ],
    "collocations": [
      "facilitate discussion",
      "facilitate learning",
      "facilitate the process"
    ],
    "synonyms": [
      "ease",
      "promote",
      "enable"
    ],
    "antonyms": [
      "hinder",
      "obstruct"
    ],
    "cognates": [
      "artifact",
      "facsimile",
      "factitious",
      "benefactor"
    ],
    "irregularities": [
      "root-teaching-required：facilitate 是 fac「做」根的 B2 高频入口——facil(做得动 → 容易) + -itate(使…) 把「做」变成「让别人做得动」，学生由此第一次看到 fac 不只在 factory 里，还能直接「促进」一件事。",
      "词干说明：facil- 是 facere 的形容词化词干(facilis 容易的)，与本组 fic 根的 efficient / efficacy 所走的弱化词干 fic 并列——同属 facere，拼写不同词干，见 RootDefinition.assimilationNotes。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'facilitate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n[[anglicisation|Anglicisation]] of {{bor|en|fr|faciliter||facilitate}} through {{affix|en|-ate|id1=verb|pos1=verb-forming suffix}}, ultimately from {{der|en|la|facilis}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/facilitate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "artifact",
    "surface": "artifact",
    "ipa": {
      "uk": "/ˈɑːtɪfækt/",
      "us": "/ˈɑɹtɪfækt/"
    },
    "pos": "n",
    "rootIds": [
      "fac"
    ],
    "cefr": "B2",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "人工制品，手工艺品",
    "decomposition": [
      {
        "form": "art",
        "lemma": "ars",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "技艺·加工"
      },
      {
        "form": "fact",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "art(技艺，ars) + fact(做出来的，facere 分词词干)：靠技艺做出来的东西 → 人工制品、手工艺品",
    "mnemonic": "art(技艺) + fact(做)：博物馆里标着「手工」的那只陶罐——凡不是天生的、是被人做出来的，都是 artifact",
    "examples": [
      {
        "en": "The bronze mirror was the finest artifact recovered from the burial mound.",
        "zh": "那面青铜镜是从墓丘中出土的最精美的人工制品。"
      }
    ],
    "collocations": [
      "a priceless artifact",
      "cultural artifacts",
      "excavated artifacts"
    ],
    "synonyms": [
      "relic",
      "object",
      "antiquity"
    ],
    "cognates": [
      "facsimile",
      "factitious",
      "manufacture",
      "manuscript"
    ],
    "irregularities": [
      "root-teaching-required：artifact 是 fac 根「做出来的东西」的实物锚点——art(技艺) + fact(做出的，facere 分词词干) 字面「技艺做成之物」，把 fac「制造」从动词落到一件可触摸的展品上。",
      "双词素记录口径：art 源自 ars「技艺」是独立词根，为守住「恰好 1 个 root 词素」按前缀形记录（同 odont 在 orthodontist 的口径）；本词唯一 root 是 fact，词源取自拉丁 arte factum「技艺做成的」，待证据层核验。",
      "同头词防混：artifact 的 art- 是「技艺」，artifice(诡计) 的后半 -fice 走本组 fic 弱化词干——同头不同根，artifice 未入本组台账，不入 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'artifact'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|it:artefatto|tree=1}}\n{{root|en|ine-pro|*h₂er-}}\nAlteration of {{m|en|artefact}}, from {{der|en|it|artefatto}}, from {{der|en|la|arte||by skill}} ({{glossary|ablative}} of {{m|la|ars||art}}) + {{m|la|factum||thing made}} (from {{m|la|facio||to make, do}}).\n{{root|en|ine-pro|*dʰeh₁-}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/artifact",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "facsimile",
    "surface": "facsimile",
    "ipa": {
      "uk": "/fækˈsɪm.ə.li/",
      "us": "/fækˈsɪm.ə.li/"
    },
    "pos": "n",
    "rootIds": [
      "fac"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "摹本，传真副本，复制品",
    "decomposition": [
      {
        "form": "fac",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造"
      },
      {
        "form": "sim",
        "lemma": "similis",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "相同·相似"
      },
      {
        "form": "ile",
        "lemma": "-ile",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…之物"
      }
    ],
    "morphemeGloss": "fac(做) + sim(相同，similis) + -ile(…之物)：做得一模一样的那件东西 → 摹本、传真副本",
    "mnemonic": "fac(做) + sim(像)：印刷术之前没有复印机，文书官照着原稿「做一份像的」——facsimile 就是传真 / 摹本",
    "examples": [
      {
        "en": "The archive digitised a facsimile of the medieval manuscript for public viewing.",
        "zh": "档案馆把那份中世纪手稿的摹本数字化，供公众阅览。"
      }
    ],
    "collocations": [
      "an exact facsimile",
      "a facsimile of the original",
      "send a facsimile"
    ],
    "synonyms": [
      "replica",
      "copy",
      "reproduction"
    ],
    "cognates": [
      "artifact",
      "factitious",
      "benefactor",
      "manuscript"
    ],
    "irregularities": [
      "构词拆读：fac(做) + simil(像) = make alike，字面「做成一样的」；-ile 在此是「…之物」的名词后缀（同 codicile 手抄本的 -ile 口径），不是 facile(容易的) 的形容词后缀。",
      "缩写渊源：fax 就是 facsimile 的截短形——传真机传真(fax)的字面意思仍是「做一份像的」，两词同根同义、一长一短。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'facsimile'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=reproduction|:der|la:[[fac]] [[simile]]<ety:from<facio><similis>>}}\nFrom {{der|en|la||fac simile|make like}}, from {{m|la|fac||make}} (imperative of {{m|la|facere||make}}) + {{m|la|simile}} (neuter of {{m|la|similis||like, similar}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/facsimile",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "factitious",
    "surface": "factitious",
    "ipa": {
      "uk": "/fækˈtɪʃəs/",
      "us": "/fækˈtɪʃəs/"
    },
    "pos": "adj",
    "rootIds": [
      "fac"
    ],
    "cefr": "C2",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "人工做成的，虚假的",
    "decomposition": [
      {
        "form": "fact",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造",
        "stemVariant": "participle"
      },
      {
        "form": "itious",
        "lemma": "-icius",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "由…构成的"
      }
    ],
    "morphemeGloss": "fact(做出来的，facere 分词词干) + -itious(由…构成的)：不是长出来的、是做出来的 → 人工的、虚假的",
    "mnemonic": "fact(做) + itious：需求被曝是「artificial 人造」的丑闻——factitious 强调那股热乎气是刻意造出来的假",
    "examples": [
      {
        "en": "Investigators found that the surge in demand had been factitious, propped up by the seller's own orders.",
        "zh": "调查人员发现需求激增是人为造出来的，靠卖方自己的订单在撑。"
      }
    ],
    "collocations": [
      "factitious demand",
      "a factitious air of calm",
      "factitious enthusiasm"
    ],
    "synonyms": [
      "artificial",
      "contrived",
      "fake"
    ],
    "antonyms": [
      "genuine",
      "natural"
    ],
    "cognates": [
      "artifact",
      "facsimile",
      "benefactor"
    ],
    "irregularities": [
      "词干形态：fact- 是 facere 的分词词干(factus)，与 artifact / benefactor 同形同源——三个词的 -fact- 都指向「做出来」，教学可并排对照。",
      "语义方向：factitious 的「假」不是 wicked(邪恶的)，而是 made-up(造出来的)——回指 fac「制造」本义，比 artificial 多一层「刻意为之」。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'factitious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la|factītius||artificial}}, alternative form of {{m|la|factīcius}}, from {{m|la|faciō||to make, do}}. {{doublet|en|fetish}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/factitious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "benefactor",
    "surface": "benefactor",
    "ipa": {
      "uk": "/ˈbɛnəˌfæktəː/",
      "us": "/ˈbɛnəˌfæktɚ/"
    },
    "pos": "n",
    "rootIds": [
      "fac"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "恩人，捐助者",
    "decomposition": [
      {
        "form": "bene",
        "lemma": "bene",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "好·善"
      },
      {
        "form": "fact",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造",
        "stemVariant": "participle"
      },
      {
        "form": "or",
        "lemma": "-or",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做…的人"
      }
    ],
    "morphemeGloss": "bene-(做好事) + fact(做，facere 分词词干) + -or(做…的人)：做好事的人 → 恩人、捐助者",
    "mnemonic": "bene(好) + fact(做) + or(人)：给图书馆捐楼、还愿意留名的那位，就是 benefactor",
    "examples": [
      {
        "en": "The new science wing was funded by an anonymous benefactor.",
        "zh": "新建的科学楼由一位匿名捐助者出资。"
      }
    ],
    "collocations": [
      "an anonymous benefactor",
      "a generous benefactor",
      "benefactor of the museum"
    ],
    "synonyms": [
      "patron",
      "donor",
      "sponsor"
    ],
    "cognates": [
      "facilitate",
      "artifact",
      "factitious",
      "sacrifice"
    ],
    "irregularities": [
      "构词对照：benefactor 的 fact 同样是 facere 分词词干(fact)；同族 malefactor(作恶者) 用同一 -fact- 结构，mala(坏) 对 bene(好)——bene- 方向决定褒贬。",
      "近义分家：benefactor(施恩者) 与 donor(捐赠者) 词源不同——前者强调「做好事」的行为(bene + fact)，后者只指「给出」之物，本词以 fac「做善事」为锚。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'benefactor'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|benefactor}}, borrowed from {{der|en|la-med|benefactor||he who bestows a favor}}, from {{der|en|la|benefaciō||benefit someone}}, from {{m|la|bene||good}} + {{m|la|faciō||do, make}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/benefactor",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "efficient",
    "surface": "efficient",
    "ipa": {
      "uk": "/ɪˈfɪʃənt/",
      "us": "/ɪˈfɪʃənt/"
    },
    "pos": "adj",
    "rootIds": [
      "fic"
    ],
    "cefr": "B2",
    "frequencyRank": 3500,
    "difficulty": 1,
    "gloss": "效率高的，能干的",
    "decomposition": [
      {
        "form": "ef",
        "lemma": "ex",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·彻底"
      },
      {
        "form": "fic",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造"
      },
      {
        "form": "ient",
        "lemma": "-iens",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在…的"
      }
    ],
    "morphemeGloss": "ef-(=ex- 彻底) + fic(做，facere 弱化词干) + -ient(正在…的)：把事情彻底做出来的 → 效率高的、能干的",
    "mnemonic": "ef(彻底) + fic(做)：一小时干完别人一天的活——efficient 的反面是 busy(忙) 却不产出",
    "examples": [
      {
        "en": "The new sorting line is far more efficient than the manual process it replaced.",
        "zh": "新的分拣线比它取代的人工流程高效得多。"
      }
    ],
    "collocations": [
      "an efficient way",
      "highly efficient",
      "efficient use of time"
    ],
    "synonyms": [
      "effective",
      "productive",
      "economical"
    ],
    "antonyms": [
      "inefficient",
      "wasteful"
    ],
    "cognates": [
      "efficacy",
      "proficient",
      "prolific",
      "facilitate"
    ],
    "irregularities": [
      "root-teaching-required：efficient 是 fic 根的 B2 高频入口——ef-(彻底) + fic(做) + -ient(正在…的) 把「把事做出来」凝成一个日常形容词，由此引出同族 efficacy(功效)、proficient(熟练)，是弱化词干 fic 第一次进入学生视野。",
      "拼读提示：efficient 的 ef- 是 ex- 在 f 前的同化形，双写 f 把「彻底」藏进拼写里——ef- 与 fic 同现，正是 facere 弱化词干的典型信号。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'efficient'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*dʰeh₁-}}\n1398, “making,” from {{der|en|fro|-}}, from {{der|en|la|efficientem}}, nominative {{m|la|efficiēns}}, participle of {{m|la|efficere|t=work out, accomplish}} (see {{m|en|effect}}). Meaning “productive, skilled” is from 1787. ''[[efficiency|Efficiency]] apartment'' is first recorded [[wikipedia:1930|1930]], [[American English]]. <ref>{{R:Etymonline}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/efficient",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "proficient",
    "surface": "proficient",
    "ipa": {
      "uk": "/pɹəˈfɪʃ.ənt/",
      "us": "/pɹoʊˈfɪʃ.ənt/"
    },
    "pos": "adj",
    "rootIds": [
      "fic"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "熟练的，精通的",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "pro",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向前·在前"
      },
      {
        "form": "fic",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造"
      },
      {
        "form": "ient",
        "lemma": "-iens",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在…的"
      }
    ],
    "morphemeGloss": "pro-(向前) + fic(做，facere 弱化词干) + -ient(正在…的)：能一直往前做下去的 → 熟练的、精通的",
    "mnemonic": "pro(向前) + fic(做)：新手磕磕绊绊，proficient 是能一路「做下去」不停顿的那个人",
    "examples": [
      {
        "en": "By her second year she was proficient enough to train the new intake.",
        "zh": "到第二年，她已足够熟练，可以培训新入职的员工。"
      }
    ],
    "collocations": [
      "proficient in English",
      "proficient with tools",
      "become proficient at"
    ],
    "synonyms": [
      "skilled",
      "adept",
      "competent"
    ],
    "antonyms": [
      "incompetent",
      "amateurish"
    ],
    "cognates": [
      "efficient",
      "efficacy",
      "prolific"
    ],
    "irregularities": [
      "搭配分介词：proficient in(语言 / 学科) 对 proficient with(工具)——同一词根 fic「做」落在不同对象上，介词由对象决定，不是词义差别。",
      "与 efficient 分家：efficient 比较投入产出(省)，proficient 描述技能水平(熟)——都含「把事做出来」，一个算账，一个看手上功夫。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'proficient'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per-|id1=before|*dʰeh₁-}}\nFrom {{uder|en|la|proficiens}}, present participle of {{m|la|proficere||to go forward, advance, make progress, succeed, be profitable or useful}}, from {{m|la|pro||forth, forward}} + {{m|la|facere||to make, do}}; see {{m|en|fact}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/proficient",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prolific",
    "surface": "prolific",
    "ipa": {
      "uk": "/pɹəˈlɪf.ɪk/",
      "us": "/pɹəˈlɪf.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "fic"
    ],
    "cefr": "C1",
    "frequencyRank": 15500,
    "difficulty": 2,
    "gloss": "多产的，丰富的",
    "decomposition": [
      {
        "form": "prol",
        "lemma": "proles",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "后代·子嗣"
      },
      {
        "form": "ific",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造"
      }
    ],
    "morphemeGloss": "prol-(后代，proles) + -ific(使…产生，facere)：不断生出后代的 → 多产的、丰富的",
    "mnemonic": "prol(子嗣) + ific(做出来)：一位写了二十本小说的作家，像一户不断添丁的人家——prolific",
    "examples": [
      {
        "en": "The prolific composer wrote a new string quartet almost every winter.",
        "zh": "这位多产的作曲家几乎每年冬天都写出一部新的弦乐四重奏。"
      }
    ],
    "collocations": [
      "a prolific writer",
      "prolific output",
      "a prolific period"
    ],
    "synonyms": [
      "productive",
      "fertile",
      "abundant"
    ],
    "antonyms": [
      "barren",
      "unproductive"
    ],
    "cognates": [
      "proficient",
      "efficient",
      "efficacy",
      "sacrifice"
    ],
    "irregularities": [
      "词源分层：prolific 的 -ific 来自 facere「做·产生」，前半 prol- 是 proles「后代」的词干——本词按台账归 fic 根，prol- 作前缀形记录，词根义「使…产生」不变，待证据层核验。",
      "语义跨度：从「多生子嗣」到「作品多产」是同一 -ific「使之产生」的语域迁移——生物学与文艺批评共用一个 facere。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prolific'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFirst use appears c. 1635. From {{bor|en|fr|prolifique}} and its etymon {{bor|en|la|prōlificus}}, from {{m|la|prōlēs||offspring}} + {{m|la|-ficus||making}}.<ref>{{R:OED Online|pos=adj|id=1010967745}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/prolific",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "efficacy",
    "surface": "efficacy",
    "ipa": {
      "uk": "/ˈɛf.ɪ.kə.si/",
      "us": "/ˈɛf.ɪ.kə.si/"
    },
    "pos": "n",
    "rootIds": [
      "fic"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "功效，效力",
    "decomposition": [
      {
        "form": "ef",
        "lemma": "ex",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·彻底"
      },
      {
        "form": "fic",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造"
      },
      {
        "form": "acy",
        "lemma": "-ācia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "性质·状态名词"
      }
    ],
    "morphemeGloss": "ef-(彻底) + fic(做，facere 弱化词干) + -acy(性质名词)：能被彻底做出来的那种力量 → 功效、效力",
    "mnemonic": "effic(彻底做) + acy(状态)：疫苗到底有没有 efficacy——打了管不管用，靠数据说话",
    "examples": [
      {
        "en": "Trials measured the vaccine's efficacy against the new variant at just over sixty per cent.",
        "zh": "试验测得该疫苗对新变种的功效略高于百分之六十。"
      }
    ],
    "collocations": [
      "the efficacy of",
      "clinical efficacy",
      "demonstrate efficacy"
    ],
    "synonyms": [
      "effectiveness",
      "potency",
      "power"
    ],
    "cognates": [
      "efficient",
      "proficient",
      "prolific",
      "sacrifice"
    ],
    "irregularities": [
      "近义分家：efficacy(功效，试验中测得的效力) 与 effect(效果，实际发生的结果) 词源同出 effic-，testing / trial 语境只用 efficacy——一个谈能不能，一个谈有没有。",
      "与 efficient 对照：efficient 是「做事省」(投入产出)，efficacy 是「作用灵」(剂量与疗效)——ef- + fic 同构，比较对象不同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'efficacy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|fro:efficace<ety:der<la-lat:efficācia>>|tree=1}}\nFrom {{der|en|fro|efficace}}, from {{der|en|la-lat|efficācia||efficacy}} (whence {{suf|en|-acy}}), from {{m|la|efficāx||efficacious}}; see {{m|en|efficacious}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/efficacy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sacrifice",
    "surface": "sacrifice",
    "ipa": {
      "uk": "/ˈsæk.ɹɪ.faɪs/",
      "us": "/ˈsæk.ɹɪˌfaɪs/"
    },
    "pos": "n",
    "rootIds": [
      "fic"
    ],
    "cefr": "B2",
    "frequencyRank": 5500,
    "difficulty": 1,
    "gloss": "牺牲；祭品，祭祀",
    "decomposition": [
      {
        "form": "sacri",
        "lemma": "sacer",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "神圣·奉献"
      },
      {
        "form": "fic",
        "lemma": "facere",
        "type": "root",
        "lang": "latin",
        "coreImage": "做·制造"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "词尾"
      }
    ],
    "morphemeGloss": "sacr-(神圣，sacer) + -fic(做，facere 弱化词干)：把东西做成献给神的 → 祭祀、祭品；引申为付出代价 → 牺牲",
    "mnemonic": "sacr(神圣) + fic(做)：古代把羊「做成献礼」放上祭坛；今天 sacrifice a weekend 就是把周末「献出去」",
    "examples": [
      {
        "en": "She was unwilling to sacrifice her health for the promotion.",
        "zh": "她不愿为了升职牺牲健康。"
      }
    ],
    "collocations": [
      "make a sacrifice",
      "sacrifice for",
      "a huge sacrifice"
    ],
    "synonyms": [
      "forfeit",
      "give up"
    ],
    "antonyms": [
      "gain",
      "keep"
    ],
    "cognates": [
      "efficient",
      "proficient",
      "efficacy",
      "benefactor"
    ],
    "irregularities": [
      "root-teaching-required：sacrifice 是 fic 根唯一进入 B2 的生活词——把 sacr-(神圣) + fic(做) 讲成「做成献礼」，学生才能理解现代义 sacrifice(牺牲) 不是词源突变，而是「把自己的一份献出去」。",
      "双词素记录与兼类：sacr- 源自 sacer「神圣的」是独立词根，按前缀形记录、本词唯一 root 是 fic；台账冻结为 n，但 sacrifice 在英语中高频兼作 v(sacrifice time / health)，题面按名词位出。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sacrifice'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*seh₂k-|*dʰeh₁-}}\n{{etymon|en|id=offering|:inh|enm:sacrifice<id:offering>|tree=1}}\nFrom {{inh|en|enm|sacrifice|t=act of offering a life or object to a deity; the life or object so offered}},<ref>{{R:MED Online|entry=sacrifīce|pos=n|id=MED38220}}</ref> from {{der|en|xno|sacrefiz}}, and {{der|en|fro|sacrifice}}, {{m|fro|sacrifise}} (modern {{cog|fr|sacrifice}}), from {{der|en|la|sacrificium|t=something offered to a deity, sacrifice}}, from {{af|la|sacrum|faciō|-ium|t1=sacrifice, sacrificial rite|t2=to do, to make||pos3={{glossary|suffix}} forming {{glossary|abstract noun}}s|nocat=1}}. The noun {{m|la|sacrum}} is the nominalized neuter of the adjective {{m|la|sacer|t=devoted to a deity for sacrifice; holy, sacred}}, ultimately from {{der|en|ine-pro|*seh₂k-|t=ceremony, ritual; to make sacred}}, and the verb {{m|la|faciō}} is ultimately from {{der|en|ine-pro|*dʰeh₁-|t=to do; to place, put}}. Related Latin formations include {{m|la|sacrificus|t=of or pertaining to sacrifice, sacrificial}}<ref>Compare {{R:OED Online|pos=n|id=1376291913|date=March 2024|nodot=1}}; {{R:Lexico|pos=n}}</ref> and {{m|la|sacrificō|t=to make a sacrifice}}. Displaced native {{noncog|ang|blōt}}, ''{{l|ang|hūsl}}'', and ''{{l|ang|tifer||sacrifice, offering}}''.\n\n{{col-top|2|cog}}\n* {{cog|it|sagrifizio}}\n* {{cog|oc|sacrifici}}\n* {{cog|pt|sacrificio}}\n* {{cog|es|sacrificio}}\n{{col-bottom}}\n\n====Noun====\n{{en-noun|~}}\n\n# {{lb|en|religion}}\n## Originally, the [[killing#Noun|killing]] (and often [[burning#Noun|burning]]) of a [[human being]] or an [[animal]] as an [[offering#Noun|offering]] to a [[deity]]; later, also the offering of an [[object#Noun|object]] to a deity.\n##* {{RQ:T. Herbert Travaile|chapter=[Angola]|pages=9–10|pageref=10|passage=They firſt vvaſh the dead body, paint him, clothe him, and ſo conueigh him to his Dormitorie, vvhich is ſpacious and neat, vvherein they bury his Armolets, Bracelets, Shackles and ſuch Treaſure, concluding their Ceremonies vvith Mimmicke geſtures and eiaculations: vvhich, vvith the '''Sacrifice''' of a Goat, vpon his Graue, puts a period to their Burials.}}\n##* {{RQ:Hobbes Leviathan|chapter=Of the Kingdome of God by Nature|page=192|passage=[T]he Beaſts they offered in '''ſacrifice''', and the Gifts they offered, and their actions in VVorſhipping, vvere full of ſubmiſſion, and commemorative of benefits received, vvas according to reaſon, as proceeding from an intention to honour him {{quote-gloss|God}}.}}\n##* {{RQ:Milton Paradise Lost|book=I|lines=392–396|sig=&#91;B3&#93;|page=14|passage={{...}} ''{{w|Moloch}}'', horrid King beſmear'd with blood / Of human '''ſacrifice''', and parents tears, / Though for the noyſe of Drums and Timbrels loud / Their childrens cries unheard, that paſt through fire / To his grim Idol.}}\n##* {{RQ:Milton Samson|lines=435–439|page=32|passage=This day the ''Philiſtines'' a popular Feaſt / Here celebrate in ''Gaza''; and proclaim / Great Pomp, and '''Sacrifice''', and Praiſes loud / To ''{{w|Dagon}}'', as their God vvho hath deliver'd / Thee ''[[w:Samson|Samſon]]'' bound and blind into thir hands, {{...}}}}\n## A human being or an animal, or a [[physical#Adjective|physical]] object or [[immaterial#Adjective|immaterial]] [[thing]] ''(see {{senseno|en|immaterial}})'', offered to a deity.\n##* {{RQ:Marlowe Nashe Dido|sig=&#91;B4&#93;|verso=1|page=15|passage=O th'inchaunting vvords of that baſe ſlaue, / Made him to thinke ''[[w:Epeius of Phocis|Epeus]]'' pine-tree Horſe {{quote-gloss|''i.e.'', the {{w|Trojan Horse}}}} / A '''ſacrifize''' t'appeaſe ''[[w:Minerva|Mineruas]]'' vvrath: {{...}}}}\n##* {{RQ:Shakespeare Henry 8|act=II|scene=i|page=212|column=2|passage=Make of your Prayers one ſvveet '''Sacrifice''', / And lift my Soule to Heauen.}}\n##* {{RQ:Dryden All for Love|page=6|passage=Does the mute '''Sacrifice''' upbraid the Prieſt? / He knovvs him not his Executioner.}}\n## {{senseid|en|immaterial}}{{lb|en|figurative}} The offering of [[devotion]], [[penitence]], [[prayer]], [[thanksgiving]], etc., to a deity.\n##* {{RQ|en|Coverdale|HEB|13:15|passage=Let vs therfore by him {{quote-gloss|{{w|Jesus}}}} offre allwayes vnto God the '''ſacrifice''' of prayſe: that is to ſaye, the frute of thoſe lippes which confeſſe his name.|column=2|folio=ciiij}}\n##* {{RQ:Book of Common Prayer|chapter=The Supper of the Lorde, and the Holy Communion, Commonly Called the Masse|folio=cxxviii|verso=1|passage=[W]e thy humble ſeruauntes {{...}} entierely deſiryng thy fatherly goodnes, mercifully to accepte this our '''Sacrifice''' of praiſe and thankes geuing: {{...}}}}\n##* {{RQ|en|KJV|JER|17:26|passage=And they ſhall come {{...}} bringing '''ſacrifices''' of praiſe vnto the houſe of the {{smallcaps|Lord}}.|column=2|page=836}}\n## {{lb|en|Christianity|specifically}}\n### [[Jesus Christ]]'s [[voluntary#Adjective|voluntary]] offering of himself to [[God the Father]] to be [[crucify|crucified]] as [[atonement]] for the [[sin#Noun|sins]] of [[humankind]].\n### {{lb|en|by extension}} The [[rite#Noun|rite]] of [[Holy Communion]] or the [[Mass]], [[regard#Verb|regarded]] as {{lb|en|Protestantism}} an offering of thanksgiving to [[God]] for [[Christ]]'s [[crucifixion]], or {{lb|en|Roman Catholicism}} a [[perpetual#Adjective|perpetual]] [[re-presentation]] of Christ's [[sacrificial]] offering.\n###* {{RQ:Macaulay History of England|volume=II|chapter=VI|pages=109–110|pageref=110|passage=The pretensions of the holy see, the authority of tradition, purgatory, transubstantiation, the '''sacrifice''' of the mass, {{...}} were copiously discussed.}}\n# {{lb|en|figurative}}\n## The [[destruction]] or [[surrender#Noun|surrender]] of anything [[for the sake of]] something else regarded as more [[urgent]] or [[valuable#Adjective|valuable]]; also, the thing destroyed or surrendered for this [[purpose#Noun|purpose]].\n##: {{antonym|en|nonsacrifice}}\n##: {{ux|en|the '''sacrifice''' of one’s spare time in order to volunteer}}\n##* {{RQ:Shakespeare Romeo and Juliet Q1-2|act=V|scene=iii|sig=&#91;K4&#93;|page=80|passage=As rich ſhall {{w|R''omeo''}} by his Lady {{quote-gloss|{{w|Juliet}}}} lie, / Poore '''Sacrifices''' to our Enmitie.}}\n##* {{RQ:Hobbes Leviathan|chapter=Of Punishments, and Rewards|page=166|passage=The benefit vvhich a Soveraign beſtovveth on a Subject, {{...}} are rather '''Sacrifices''', vvhich the Soveraign (conſidered in his naturall perſon, and not in the perſon of the Common-vvealth) makes, for the appeaſing the diſcontent of him he thinks more potent than himſelfe; and encourage not to obedience, but on the contrary, to the continuance, and increaſing of further extortion.}}\n##* {{RQ:Gray Six Poems|page=12|passage=Ambition this ſhall tempt to riſe, / Then vvhirl the vvretch from high, / To bitter Scorn a '''ſacrifice''', / And grinning Infamy.}}\n##* {{RQ:Macaulay History of England|volume=II|chapter=X|page=647|passage=[[w:Henry Hyde, 2nd Earl of Clarendon|[Henry Hyde, 2nd Earl of] Clarendon]] saw that he was not likely to gain anything by the '''sacrifice''' of his principles, and determined to take them back again.}}\n##* {{quote-song|en|author=w:Elton John; w:Bernie Taupin|artist=Elton John|title=[[w:Sacrifice (Elton John song)|Sacrifice]]|album=w:Sleeping with the Past|location=London|publisher=w:The Rocket Record Company|date=29 August 1989|oclc=54448172|passage=And it's no '''sacrifice''' / Just a simple word / It's two hearts living / In two separate worlds / But it's no '''sacrifice''' / No '''sacrifice''' / It's no '''sacrifice''' at all}}\n## {{lb|en|baseball}} {{ellipsis of|en|sacrifice bunt,sacrifice hit|t=a play in which the batter intentionally hits the ball softly with a hands-spread batting stance at the cost of an out to advance one or more [[runner]]s}}.\n## {{lb|en|bridge}} ''In full'' '''sacrifice bid''': a [[bid#Noun|bid]] of a [[contract#Noun|contract]] which is [[unlikely#Adverb|unlikely]] to be [[fulfil]]led, that a [[player]] [[make#Verb|makes]] [[in the hope that]] they will [[incur]] fewer [[penalty]] [[point#Noun|points]] than the points likely to be [[gain#Verb|gained]] by [[opponent]]s in making their contract.\n##: {{synonyms|en|save}}\n## {{lb|en|business|slang|dated}} A [[monetary]] [[loss#Noun|loss]] incurred by [[sell#Verb|selling]] something at [[less#Adverb|less]] than its [[value#Noun|value]]; also, the thing thus sold.\n##* {{RQ:Dickens Chimes|pages=52–53|pageref=53|passage=The Old Year was already looked upon as dead; and its effects were selling cheap like some drowned mariner's aboardship. Its patterns were Last Year's and going at a '''sacrifice''', before its breath was gone. Its treasures were mere dirt, beside the riches of its unborn successor!}}\n##* {{RQ:Thackeray Pendennis|volume=II|chapter=Conversations|page=216|passage=[H]e bought a green shawl for Mrs. Bolton, and a yellow one for Fanny: the most brilliant \"'''sacrifices'''\" of a Regent-street haberdasher's window.}}\n## {{lb|en|chess}} An [[act#Noun|act]] of intentionally [[allow]]ing one's [[piece#Noun|piece]] to be [[capture#Verb|captured]] by the opponent in order to [[improve]] one's [[position#Noun|position]] in the [[game#Noun|game]].\n\n=====Derived terms=====\n{{col|en|presacrifice|pseudosacrifice|resacrifice|sacrificeless\n|human sacrifice\n|nonsacrifice\n|sac\n|sacrifice area\n|sacrifice bunt\n|sacrifice fly\n|sacrifice hit\n|sacrifice zone\n|salary sacrifice\n|self-sacrifice\n|supreme sacrifice\n|ultimate sacrifice\n}}\n\n=====Translations=====\n{{trans-top|killing (and often burning) of a human being or an animal as an offering to a deity; offering of an object to a deity}}\n* Albanian: {{t+|sq|flijim}}\n* Armenian: {{t-needed|hy}}\n* Belarusian: {{t|be|ахвярапрынашэ́нне|n}}, {{t|be|ахвярапрынашэ́ньне|n}}\n* Bengali: {{t|bn|কুরবানী}} {{qualifier|Islam}}, {{t+|bn|বলি}} {{qualifier|Hinduism}}\n* Bulgarian: {{t|bg|жертвоприноше́ние|n}}\n* Catalan: {{t+|ca|sacrifici|m}}, {{t+|ca|ofrena|f}}\n* Dutch: {{t+|nl|opoffering|f}}\n* Esperanto: {{t|eo|oferaĵo}}\n* Finnish: {{t+|fi|uhraaminen}}, {{t+|fi|uhraus}}\n* French: {{t+|fr|sacrifice|m}}, {{t+|fr|offrande|f}}\n* Gothic: {{t|got|𐍃𐌰𐌿𐌸𐍃|m}}, {{t|got|𐌷𐌿𐌽𐍃𐌻|n}}\n* Greek: {{t+|el|θυσία|f}}\n*: Ancient Greek: {{t|grc|θυσία|f}}\n* Hindi: {{t+|hi|बलि|m}}\n* Hungarian: {{t+|hu|áldozás}}\n* Italian: {{t+|it|sacrificio|m}}\n* Kashubian: {{t|csb|òfiara|f}}\n* Latin: {{t|la|sacrificium|n}}; {{qualifier|animal}} {{t|la|victima|f}}, {{t|la|hostia|f}}\n* Latvian: {{t+|lv|upuris|m}}\n* Macedonian: {{t-needed|mk}}\n* Malay: {{t+|ms|korban}}\n* Malayalam: {{t+|ml|ബലി}} {{qualifier| animal sacrifice}}\n* Maltese: {{t|mt|sagrifiċċju|m}}\n* Māori: {{t|mi|raukakai}} {{qualifier|refers to human sacrifice}}, {{t|mi|whakahere}}\n* Norwegian:\n*: Bokmål: {{t|nb|ofring|m|f}}\n*: Nynorsk: {{t|nn|ofring|f}}\n* Old Church Slavonic: {{t|cu|жрьтва|f}}\n* Old English: {{t|ang|offrung|f}}, {{t|ang|blōt|n}}\n* Plautdietsch: {{t|pdt|Opfa|n}}\n* Polish: {{t+|pl|ofiara|f}}, {{t+|pl|obiata|f}}\n* Romanian: {{t+|ro|jertfă|f}}\n* Russian: {{t+|ru|жертвоприноше́ние|n}}\n* Sindhi: {{t|sd|ٻَلِ|f|tr=ḇali}}\n* Swahili: {{t+|sw|dhabihu}}\n* Tocharian B: {{t|txb|telki}}\n* Ugaritic: {{t|uga|𐎄𐎁𐎈}}\n* Ukrainian: {{t|uk|жертвоприне́сення|n}}\n* Welsh: {{t|cy|aberth|m|f}}\n{{trans-bottom}}\n\n{{trans-top|human being or an animal, or a physical object or immaterial thing, offered to a deity}}\n* Albanian: {{t+check|sq|fli|f}}\n* Arabic: {{t|ar|تَضْحِيَة|f}}, {{t|ar|قُرْبَان|m}}, {{t|ar|ضَحِيَّة|f}}\n* Armenian: {{t+|hy|զոհ}}, {{t+|hy|զոհաբերություն}}\n* Asturian: {{t|ast|sacrificiu|m}}\n* Avar: {{t|av|къурбан}}\n* Azerbaijani: {{t+|az|qurban}}, {{t|az|qurbanlıq}}\n* Bashkir: {{t|ba|ҡорбан}}\n* Belarusian: {{t+|be|ахвя́ра|f}}\n* Bengali: {{t|bn|কুরবানী}}\n* Bulgarian: {{t+|bg|же́ртва|f}}\n* Catalan: {{t+|ca|sacrifici|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|犧牲}}\n* Comorian:\n*: Maore Comorian: {{t|swb|sadaka|c5|c6}}\n* Czech: {{t+|cs|oběť|f}}\n* Danish: {{t+|da|offer|n}}\n* Dutch: {{t+|nl|offer}}, {{t+|nl|opoffering|f}}\n* Esperanto: {{t+|eo|ofero}}\n* Estonian: {{t|et|ohverdus}}\n* Finnish: {{t+|fi|uhraus}}, {{t+|fi|uhri}}, {{t+|fi|uhrilahja}}\n* French: {{t+|fr|sacrifice|m}}\n*: Old French: {{t|fro|sacrifise}}\n* Galician: {{t+|gl|sacrificio|m}}\n* Georgian: {{t|ka|მსხვერპლი}}, {{t|ka|ზვარაკი}}\n* German: {{t+|de|Opfer|n}}\n* Greek: {{t+|el|θυσία|f}}\n*: Ancient Greek: {{t|grc|θυσία|f}}\n* Hebrew: {{t+|he|קורבן|m|tr=korbán|alt=קורבן / קׇרְבָּן}}\n* Hindi: {{t+|hi|त्याग|m}}, {{t+|hi|बलि|m}}\n* Hungarian: {{t+|hu|áldozat}}\n* Icelandic: {{t+|is|fórn|f}}\n* Ido: {{t+|io|sakrifikajo}}\n* Irish: {{t+|ga|íobairt|f}}\n* Italian: {{t+|it|sacrificio|m}}\n* Japanese: {{t+|ja|犠牲|tr=ぎせい, gisei}}, {{t+|ja|生贄|tr=いけにえ, ikenie}}\n* Kazakh: {{t|kk|құрбандық}}\n* Khmer: {{t+|km|យញ្ញ}}, {{t-check|km|ទេវតាពលី|tr=teevea’daapea’lii}}, {{t-check|km|បូជនកិច្ច|tr=boocea’nea’kəc}}, {{t-check|km|មហាយញ្ញ|tr=mea’haayaɲ}}\n* Korean: {{t+|ko|희생(犧牲)}}\n* Kurdish:\n*: Central Kurdish: {{t|ckb|قوربانی}}\n*: Northern Kurdish: {{t+|kmr|qurban}}\n* Kyrgyz: {{t+|ky|курмандык}}\n* Latin: {{t|la|sacrificium|n}}\n* Latvian: {{t+|lv|upuris|m}}\n* Lithuanian: {{t+|lt|auka|f}}\n* Macedonian: {{t|mk|жртва|f}}\n* Malayalam: {{t+|ml|ബലി}} {{qualifier|animal sacrifice}}\n* Maltese: {{t|mt|sagrifiċċju}}\n* Māori: {{t|mi|raupanga}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|тахил}}\n* Norwegian:\n*: Bokmål: {{t+|nb|offer|n}}\n*: Nynorsk: {{t|nn|offer|n}}\n* Old English: [[blot|blōt, ġeblōt]], {{t|ang|lāc|n}}\n* Pashto: {{t+|ps|قرباني|f|tr=qorbāní}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|قُرْبانی}}, {{t|fa-ira|ضَحِیِه}}\n* Plautdietsch: {{t|pdt|Opfa|n}}\n* Polish: {{t+|pl|ofiara|f}}\n* Portuguese: {{t+|pt|sacrifício|m}}\n* Romanian: {{t+|ro|sacrificiu|n}}, {{t+|ro|jertfă|f}}\n* Russian: {{t+|ru|же́ртва|f}}, {{t+|ru|поже́ртвование|n}}\n* Scottish Gaelic: {{qualifier|religious}} {{t|gd|ìobairt|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|жр̏тва|f}}\n*: Latin: {{t+|sh|žȑtva|f}}\n* Slovak: {{t|sk|obeta|f}}\n* Slovene: {{t+|sl|žrtev|f}}\n* Spanish: {{t+|es|sacrificio|m}}\n* Swedish: {{t+|sv|offer|n}}\n* Tajik: {{t|tg|қурбонӣ}}\n* Tatar: {{t+|tt|корбан}}\n* Telugu: {{t+|te|త్యాగం}}\n* Thai: {{t+|th|ยัญ}}, {{t|th|เมธ}}\n* Turkish: {{t+|tr|kurban}}, {{t+|tr|kurbanlık}}\n* Turkmen: {{t|tk|gurbanlyk}}, {{t|tk|gurban}}\n* Ukrainian: {{t|uk|же́ртва|f}}, {{t|uk|офі́ра|f}}, {{t|uk|поже́ртвування|n}}\n* Urdu: {{t|ur|قُرْبانی|f}}\n* Uyghur: {{t|ug|قۇربانلىق}}, {{t|ug|قۇربان}}\n* Uzbek: {{t+|uz|qurbonlik}}, {{t+|uz|qurbon}}\n* Vietnamese: {{t+|vi|lễ vật}}\n* Welsh: {{t|cy|aberth|m|f}}\n* Zazaki: {{t|zza|guvur}}\n{{trans-bottom}}\n\n{{trans-top|offering of devotion, etc., to a deity}}\n* Finnish: {{t+|fi|uhri}}\n* Macedonian: {{t-needed|mk}}\n{{trans-bottom}}\n\n{{trans-top|Jesus Christ’s voluntary offering of himself to God the Father to be crucified as atonement for the sins of humankind}}\n* Finnish: {{t+|fi|uhri}}\n* Macedonian: {{t-needed|mk}}\n{{trans-bottom}}\n\n{{trans-see|the rite of Holy Communion or the Mass|Holy Communion|Mass}}\n\n{{trans-top|destruction or surrender of anything for the sake of something else regarded as more urgent or valuable; the thing destroyed or surrendered for this purpose}}\n* Bulgarian: {{t|bg|же́ртване|n}}\n* Finnish: {{t+|fi|uhri}}\n* Hindi: {{t+|hi|बलिदान|m}}\n* Macedonian: {{t-needed|mk}}\n* Malay: {{t+|ms|pengorbanan}}\n* Malayalam: {{t+|ml|ത്യാഗം}}\n* Norwegian:\n*: Bokmål: {{t+|nb|oppofrelse|m}}, {{t|nb|oppofring|m|f}}\n*: Nynorsk: {{t|nn|oppofring|f}}\n* Polish: {{t+|pl|ofiara|f}}, {{t+|pl|poświęcenie|n}}\n* Russian: {{t+|ru|поже́ртвование|n}}\n{{trans-bottom}}\n\n{{trans-see|''synonym of'' sacrifice bunt|sacrifice bunt}}\n\n{{trans-top|(''bridge'') bid of a contract which is unlikely to be fulfilled}}\n* Finnish: {{t+|fi|uhraus}}\n* Macedonian: {{t-needed|mk}}\n{{trans-bottom}}\n\n{{trans-top|(''business'') monetary loss incurred by selling something at less than its value; the thing thus sold}}\n* Finnish: {{t+|fi|tappio}}\n* Macedonian: {{t-needed|mk}}\n{{trans-bottom}}\n\n{{trans-top|(''chess'') act of intentionally allowing one’s piece to be captured by the opponent}}\n* Finnish: {{t+|fi|uhraus}}\n* Macedonian: {{t-needed|mk}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/sacrifice",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "construct",
    "surface": "construct",
    "ipa": {
      "uk": "/ˈkɒn.stɹʌkt/",
      "us": "/ˈkɑn.stɹʌkt/"
    },
    "pos": "v",
    "rootIds": [
      "struct"
    ],
    "cefr": "B2",
    "frequencyRank": 6500,
    "difficulty": 1,
    "gloss": "建造，构筑；创立（理论）",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·一起"
      },
      {
        "form": "struct",
        "lemma": "struere",
        "type": "root",
        "lang": "latin",
        "coreImage": "建造·堆叠",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "con-(一起) + struct(建造，struere 分词词干)：把材料堆到一起 → 建造、构筑",
    "mnemonic": "con(一起) + struct(堆)：砖一块块摞起来——construct a bridge 造桥；理论也可以 construct(建构)",
    "examples": [
      {
        "en": "The city plans to construct a pedestrian bridge over the canal by next spring.",
        "zh": "该市计划在明年春天前在运河上建一座步行桥。"
      }
    ],
    "collocations": [
      "construct a building",
      "construct an argument",
      "construct a model"
    ],
    "synonyms": [
      "build",
      "erect",
      "assemble"
    ],
    "antonyms": [
      "demolish",
      "destroy"
    ],
    "cognates": [
      "construction",
      "instruct",
      "obstruct",
      "structure"
    ],
    "irregularities": [
      "root-teaching-required：construct 是 struct 根的动词入口——con-(一起) + struct(堆叠) 呈现「一块块堆上去」的建造过程，由此引出名词 construction、教学义 instruct(往头脑里建)，一根贯穿三个词性。",
      "词干说明：struct 是 struere 的分词词干(struere → structus)，所以 construct / structure / construction 共享 struct 而非原形 stru——originForm 已声明「分词 structus」。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'construct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:cōnstrūctus}}\n{{root|en|ine-pro|*strew-}}\nBorrowed from {{bor|en|la|cōnstrūctus}}, from {{m|la|cōnstruō||to heap together}}, from {{m|la|com-||together}} + {{m|la|struō||to heap up, pile}}. {{doublet|en|construe}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/construct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "construction",
    "surface": "construction",
    "ipa": {
      "uk": "/kənˈstɹʌkʃən/",
      "us": "/kənˈstɹʌkʃən/"
    },
    "pos": "n",
    "rootIds": [
      "struct"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "建造，施工；建筑物",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·一起"
      },
      {
        "form": "struct",
        "lemma": "struere",
        "type": "root",
        "lang": "latin",
        "coreImage": "建造·堆叠",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-iō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "con-(一起) + struct(建造) + -ion(行为·结果名词)：把东西堆到一起这件事或其结果 → 建造、施工、建筑物",
    "mnemonic": "construct(建) + ion(这件事)：工地围挡上那行字 construction site——建造这件事本身",
    "examples": [
      {
        "en": "The construction of the new terminal delayed every flight for a week.",
        "zh": "新航站楼的施工使所有航班延误了一周。"
      }
    ],
    "collocations": [
      "under construction",
      "construction work",
      "road construction"
    ],
    "synonyms": [
      "building",
      "erection",
      "assembly"
    ],
    "antonyms": [
      "demolition"
    ],
    "cognates": [
      "construct",
      "instruct",
      "obstruct",
      "structure"
    ],
    "irregularities": [
      "root-teaching-required：construction 是 struct 根最高频的名词锚点——under construction(施工中) 是学生最先遇到的整块短语，用它把 struct「堆叠」意象固定下来，再迁移到 obstruct / instruct 才有落脚点。",
      "义项跨度：「建造 / 施工」(过程) 与「建筑物」(结果) 同源——-ion 同时标记行为与结果，回指 struct「堆起来」。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'construction'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*strew-}}\nFrom {{inh|en|enm|construccioun}}, {{m|enm|construction}}, from {{der|en|fro|construction}}, from {{der|en|la|cōnstructiō}}, from {{m|la|cōnstruō|cōnstruere}}.\n\nMorphologically {{suffix|en|construct|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/construction",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "instruct",
    "surface": "instruct",
    "ipa": {
      "uk": "/ɪnˈstɹʌkt/",
      "us": "/ɪnˈstɹʌkt/"
    },
    "pos": "v",
    "rootIds": [
      "struct"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "指导，教授；指示",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "进入·向内"
      },
      {
        "form": "struct",
        "lemma": "struere",
        "type": "root",
        "lang": "latin",
        "coreImage": "建造·堆叠",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "in-(进入、向内) + struct(建造，struere 分词词干)：在某人头脑里搭建知识结构 → 指导、教授、指示",
    "mnemonic": "in(往里) + struct(建)：师傅把门道一点点「建」进学徒脑子里——instruct sb to do 就是给出一套做法",
    "examples": [
      {
        "en": "Experienced mentors instruct new staff on emergency procedures during their first week.",
        "zh": "有经验的导师在新员工入职第一周就指导他们掌握应急流程。"
      }
    ],
    "collocations": [
      "instruct sb to do",
      "instruct students in",
      "well-instructed"
    ],
    "synonyms": [
      "teach",
      "direct",
      "coach"
    ],
    "antonyms": [
      "mislead"
    ],
    "cognates": [
      "construct",
      "construction",
      "obstruct",
      "structure"
    ],
    "irregularities": [
      "root-teaching-required：instruct 是 struct 根从「建实物」跨到「建知识」的桥——in-(向内) + struct(建)：把结构建进别人脑子里，就是 instruct(指导)，学生由此理解同一个词根既能砌砖也能授课。",
      "义项分层：instruct 学科 / 技能(教授) 与 instruct sb to(指示) 同源——都是「往某人脑中放入一套做法」，前者装知识，后者装指令。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'instruct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*strew-}}\nFrom {{uder|en|la|īnstrūctus}}, perfect passive participle of {{m|la|īnstruō|gloss=I instruct; I arrange, furnish, or provide}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/instruct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "obstruct",
    "surface": "obstruct",
    "ipa": {
      "uk": "/əbˈstɹʌkt/",
      "us": "/əbˈstɹʌkt/"
    },
    "pos": "v",
    "rootIds": [
      "struct"
    ],
    "cefr": "B2",
    "frequencyRank": 9500,
    "difficulty": 2,
    "gloss": "阻挡，阻塞",
    "decomposition": [
      {
        "form": "ob",
        "lemma": "ob",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·迎面"
      },
      {
        "form": "struct",
        "lemma": "struere",
        "type": "root",
        "lang": "latin",
        "coreImage": "建造·堆叠",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "ob-(朝向、迎面) + struct(建造，struere 分词词干)：在路的正对面堆起东西 → 挡住、阻塞",
    "mnemonic": "ob(迎面) + struct(堆)：把一车砖倒在路中间——obstruct the view 挡住视线，obstruct the flow 堵住人流",
    "examples": [
      {
        "en": "Delivery trucks parked on the pavement will obstruct the entrance to the clinic all morning.",
        "zh": "停在人行道上的送货卡车整个上午都会挡住诊所入口。"
      }
    ],
    "collocations": [
      "obstruct the view",
      "obstruct justice",
      "obstruct the passage"
    ],
    "synonyms": [
      "block",
      "hinder",
      "impede"
    ],
    "antonyms": [
      "clear",
      "facilitate"
    ],
    "cognates": [
      "construct",
      "construction",
      "instruct",
      "structure"
    ],
    "irregularities": [
      "root-teaching-required：obstruct 是 struct 根的「反向」锚点——ob-(迎面) + struct(建)：往正前方堆，自然就挡住路；与 fac 根的 facilitate(让人走得动) 互为 antonym，两根对照一次讲清「做」与「挡」。",
      "法律语域：obstruct justice(妨碍司法) 是正式法律用语，与 obstruct the view 同构——都是「在正前方堆起阻碍」，一个挡路，一个挡办案。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'obstruct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*strew-}}\nFrom {{uder|en|la|-}} past participle stem {{m|la|obstructus|obstruct-|blocked up}}, from verb {{m|la|obstruere}}, from {{m|la|ob||against}} + {{m|la|struere||pile up, build}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/obstruct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "structure",
    "surface": "structure",
    "ipa": {
      "uk": "/ˈstɹʌk(t)ʃə/",
      "us": "/ˈstɹʌkt͡ʃɚ/"
    },
    "pos": "n",
    "rootIds": [
      "struct"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "结构，构造；体系",
    "decomposition": [
      {
        "form": "struct",
        "lemma": "struere",
        "type": "root",
        "lang": "latin",
        "coreImage": "建造·堆叠",
        "stemVariant": "participle"
      },
      {
        "form": "ure",
        "lemma": "-ūra",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "结果·状态名词"
      }
    ],
    "morphemeGloss": "struct(建造，struere 分词词干) + -ure(结果名词)：被建起来的样子 → 结构、构造、体系",
    "mnemonic": "struct(建) + ure(结果)：建完之后的骨架就是 structure——大楼有 structure，文章、社会也有",
    "examples": [
      {
        "en": "The tax code has a structure so complex that few citizens understand it.",
        "zh": "税法的结构十分复杂，很少有公民能读懂。"
      }
    ],
    "collocations": [
      "social structure",
      "sentence structure",
      "organisational structure"
    ],
    "synonyms": [
      "framework",
      "system",
      "arrangement"
    ],
    "cognates": [
      "construct",
      "construction",
      "instruct",
      "obstruct"
    ],
    "irregularities": [
      "root-teaching-required：structure 是 struct 根的名词总称——struct(建) + -ure(结果) 直译「建出来的东西」，是理解 construct / instruct / obstruct 三个动词共享同一意象的坐标原点。",
      "兼类提示：structure 也高频作 v(structure the essay 组织文章)，台账冻结为 n，题面按名词位出；其 -ure 与 facsimile 的 -ile 同为结果 / 成品名词后缀，可并排对照。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'structure'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|structure}}, from {{der|en|la|structūra||a fitting together, adjustment, building, erection, a building, edifice, structure}}, from {{m|la|struere}}, past participle {{m|la|structus||pile up, arrange, assemble, build}}. Compare {{m|en|construct}}, {{m|en|instruct}}, {{m|en|destroy}}, etc.",
      "sourceUrl": "https://en.wiktionary.org/wiki/structure",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "manuscript",
    "surface": "manuscript",
    "ipa": {
      "uk": "/ˈmæn.jəˌskɹɪpt/",
      "us": "/ˈmæn.jəˌskɹɪpt/"
    },
    "pos": "n",
    "rootIds": [
      "man"
    ],
    "cefr": "B2",
    "frequencyRank": 8500,
    "difficulty": 2,
    "gloss": "手稿，原稿",
    "decomposition": [
      {
        "form": "manu",
        "lemma": "manus",
        "type": "root",
        "lang": "latin",
        "coreImage": "手"
      },
      {
        "form": "script",
        "lemma": "scribere",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "写"
      }
    ],
    "morphemeGloss": "manu(手，manus 的夺格) + script(写，scribere 分词词干)：用手写出来的东西 → 手稿、原稿",
    "mnemonic": "manu(手) + script(写)：印刷术之前，每一本书都是 manus + script——手写之物",
    "examples": [
      {
        "en": "The poet's notebook turned out to be the missing manuscript of her first collection.",
        "zh": "诗人的笔记本原来正是她第一部诗集遗失的手稿。"
      }
    ],
    "collocations": [
      "a medieval manuscript",
      "submit the manuscript",
      "handwritten manuscript"
    ],
    "synonyms": [
      "draft",
      "document",
      "scroll"
    ],
    "cognates": [
      "manufacture",
      "emancipate",
      "manifest",
      "maneuver",
      "facsimile"
    ],
    "irregularities": [
      "root-teaching-required：manuscript 是 man(手) 根最直白的入口——manu(手) + script(写) 字面「手写之物」，先把「manu- = 手」钉死，再进 emancipate / manufacture 才不会与 man-stay(停留)、man-crazy(疯狂) 的 man- 串味。",
      "词素记录口径：script 源自 scribere「写」是独立词根，为守住「恰好 1 个 root 词素」按后缀形记录（同 odont 在 orthodontist 的口径）；本词唯一 root 是 manu，词源取自拉丁 manu scriptus「手写的」，待证据层核验。",
      "同形异义边界：本词 manu- 是 manus「手」，man-stay 的 man- 是 maneo「停留」——同写 man-，一个在笔下，一个在时间里。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'manuscript'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n1597, from {{bor|en|la-med|manūscrīptus}}, a {{calque|nocap=1|nocat=1|la|gem}} origin, equivalent to {{noncog|la|manū|pos=ablative of {{m|la|manus|t=hand}}}} + {{noncog|la|scrīptus|pos=past participle of {{m|la|scribere|t=to write}}}}. Not found in Classical Latin.\n\n====Adjective====\n{{en-adj|-}}\n\n# [[handwritten|Handwritten]], or by extension manually [[typewritten]], as opposed to being mechanically reproduced.\n\n=====Translations=====\n{{trans-top|handwritten, or by extension typewritten}}\n* Arabic: {{t|ar|مَخْطُوطَة|f}}\n* Azerbaijani: {{t+|az|əlyazma}}\n* Bashkir: {{t|ba|ҡулъяҙма}}, {{t|ba|ҡулдан}} {{t|ba|яҙылған}}\n* Bulgarian: {{t|bg|ръкопи́сен}}\n* Catalan: {{t+|ca|manuscrit|m}}\n* Chinese:\n*: Mandarin: {{t|cmn|[[手寫]][[的]]|tr=shǒuxiě de}}\n* Dutch: {{t+|nl|handgeschreven}}, {{t+|nl|geschreven}}\n* Finnish: {{t|fi|[[käsin]] [[kirjoitettu]]}}\n* French: {{t+|fr|manuscrit}}\n* Galician: {{t+|gl|manuscrito|m}}\n* Georgian: {{t+|ka|ხელნაწერი}}, {{t+|ka|მანუსკრიპტი}}\n* German: {{t+|de|Handschrift}}, {{t+|de|Manuskript}}\n* Greek: {{t+|el|χειρόγραφο|n}}\n* Hindi: {{t+|hi|हस्तलिपि|f}}\n* Italian: {{t+|it|manoscritto}}\n* Japanese: {{t+|ja|手書き|tr=てがきの, tegaki no|alt=手書きの}}\n* Khmer: {{t|km|អក្សរដៃ|tr=aksɑɑ day}}\n* Macedonian: {{t|mk|ракописен}}\n* Malay: {{t|ms|manuskrip}}\n* Persian: {{t+|fa|دست‌نوشته|tr=dast-nevešte}}, {{t|fa|دست‌نویس|tr=dast-nevis}}, {{t|fa|نسخه خطی|tr=nosxe xatti}}, {{t|fa|مخطوطه|tr=maxtute}}\n* Polish: {{t+|pl|odręczny}}, {{t+|pl|rękopis}}\n* Portuguese: {{t+|pt|manuscrito}}\n* Russian: {{t+|ru|рукопи́сный}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|рукописни}}, {{t|sh|руком писани}}\n*: Latin: {{t+|sh|rukopisni}}, {{t|sh|rukom pisani}}\n* Spanish: {{t+|es|manuscrito}}\n* Walloon: {{t|wa|[[scrît]] al [[mwin]]|m}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/manuscript",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "emancipate",
    "surface": "emancipate",
    "ipa": {
      "uk": "/ɪˈmæn(t)sɪpeɪt/",
      "us": "/əˈmæn(t)səˌpeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "man"
    ],
    "cefr": "C1",
    "frequencyRank": 17000,
    "difficulty": 2,
    "gloss": "解放，使摆脱束缚",
    "decomposition": [
      {
        "form": "e",
        "lemma": "e",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·放出"
      },
      {
        "form": "man",
        "lemma": "manus",
        "type": "root",
        "lang": "latin",
        "coreImage": "手"
      },
      {
        "form": "cip",
        "lemma": "capere",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "抓·取"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使…"
      }
    ],
    "morphemeGloss": "e-(向外) + man(手，manus) + -cip(抓，capere) + -ate(使)：把原本攥在手里的放出去 → 解放、使摆脱束缚",
    "mnemonic": "e(放出去) + man(手) + cip(抓)：把原本当财产攥在手里的那个人「放出手」——emancipate 就是给他自由",
    "examples": [
      {
        "en": "The new constitution was designed to emancipate women from laws that treated them as legal minors.",
        "zh": "新宪法旨在把女性从将她们视为法律上未成年人的法律中解放出来。"
      }
    ],
    "collocations": [
      "emancipate women",
      "emancipate tenants from",
      "emancipate from tradition"
    ],
    "synonyms": [
      "liberate",
      "free",
      "release"
    ],
    "antonyms": [
      "enslave",
      "restrict"
    ],
    "cognates": [
      "manuscript",
      "manufacture",
      "manifest",
      "maneuver",
      "permanent"
    ],
    "irregularities": [
      "复合词根记录：mancip- 是 manus「手」与 capere「抓」的复合（字面「抓入手心」即所有权），为守住唯一 root 词素，man 记 root、-cip- 记后缀形；词源路径待证据层核验。",
      "语义方向：emancipate 是「从手里放出」，与 capere 族 capture(抓住) 恰好相反——同一 man- 手，一握一放，决定解放与占有的分野。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'emancipate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{word|en|ine|h₁éǵʰs}}{{root|en|ine-pro|*(s)meh₂-|*kap-|id2=seize}}\n{{lbor|en|la|ēmancipātus|t=liberated, emancipated}} + [[w:English language|English]] {{affix|en|-ate|pos1={{lg|suffix}} forming {{lg|verb}}s, and {{lg|adjective}}s with the sense ‘characterized by the specified thing’|id1=adjective}}. {{m|la||Ēmancipātus}} is the {{lg|perfect}} {{lg|passive}} {{lg|participle}} of {{m|la|ēmancipō|t=to declare (someone) free and independent of another’s power, emancipate; to give (something) from one’s authority or power into that of another, to alienate, transfer; to cause (oneself or someone) to become another’s slave; to make (someone) subservient}}, from {{m|la|ē-}} (a variant of {{m|la|ex-|pos={{lg|prefix}} meaning ‘away; out’}}) + {{m|la|mancipō|t=to sell; to transfer}} (from {{m|la|manceps|t=owner, possessor; purchaser; etc.}} + {{m|la|-ō|pos=suffix forming {{lg|infinitive}}s of first-{{lg|conjugation}} verbs}}).<ref name=\"OED\">Compare {{R:OED Online|pos=v|id=2768195725|date=December 2024|nodot=1}}; {{R:Lexico|pos=v|us=1}}</ref><ref>{{R:OED Online|pos=adj|id=8615302187|date=December 2024}}</ref>\n\nThe verb ''emancipate'' has {{senseno|en|set free}} (“to set free”) and {{senseno|en|place under control}} (“(''obsolete'') to place under one’s control”) which are contradictory. The Latin word {{m|la|ēmancipō}} had the same senses, and the ''{{w|Oxford English Dictionary}}'' notes that according to the Latin grammarian Paulus Festus (''{{lg|fl.}}'' 8th century) this is because both actions were effected by the legal process of [[mancipation]].<ref name=\"OED\"/>",
      "sourceUrl": "https://en.wiktionary.org/wiki/emancipate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "manufacture",
    "surface": "manufacture",
    "ipa": {
      "uk": "/ˌmanjʊˈfaktʃə/",
      "us": "/ˌmænjuˈfækt͡ʃɚ/"
    },
    "pos": "v",
    "rootIds": [
      "man"
    ],
    "cefr": "B2",
    "frequencyRank": 7500,
    "difficulty": 1,
    "gloss": "（大量）制造，生产",
    "decomposition": [
      {
        "form": "manu",
        "lemma": "manus",
        "type": "root",
        "lang": "latin",
        "coreImage": "手"
      },
      {
        "form": "fact",
        "lemma": "facere",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "做·制成",
        "stemVariant": "participle"
      },
      {
        "form": "ure",
        "lemma": "-ūra",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "manu(手，manus) + fact(制成，facere 分词词干) + -ure(结果名词)：用手做出来的东西或动作 → 制造、生产",
    "mnemonic": "manu(手) + fact(做)：最初指工匠「用手做」；如今 manufacture 指工厂流水线批量造——手变成了机器",
    "examples": [
      {
        "en": "The factory can manufacture circuit boards for medical equipment on a single line.",
        "zh": "这家工厂用一条生产线就能为医疗设备生产电路板。"
      }
    ],
    "collocations": [
      "manufacture goods",
      "manufactured goods",
      "manufacture cars"
    ],
    "synonyms": [
      "produce",
      "make",
      "fabricate"
    ],
    "antonyms": [
      "consume"
    ],
    "cognates": [
      "manuscript",
      "emancipate",
      "manifest",
      "maneuver",
      "artifact"
    ],
    "irregularities": [
      "root-teaching-required：manufacture 是 man(手) 根的高频动词入口——manu(手) + fact(做) 字面「用手做」，学生由此理解 factory(工厂)、artifact(人工制品) 同属「做」族，而本词以手为锚。",
      "双根提示与义项漂移：-fact- 来自 facere「做」（本组 fac 根的词干），为守住 man 为唯一 root 按后缀形记录；义项已从工匠手工漂移到机器批量生产——「手」保留在拼写里，功能交给了产线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'manufacture'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|manufacture}}, from {{der|en|fro|-}}, from {{der|en|la-med|manūfactūra||a making by hand}}, from {{m|la|manūfactus}}, a compound of {{m|la||manū factus}}, {{m|la|manū}} being ablative of {{m|la|manus||hand}}, and {{m|la|factus}} past participle of {{m|la|faciō||to do, make}}.\n\nCompare {{m|en|manual}}, {{m|en|facture}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/manufacture",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "manifest",
    "surface": "manifest",
    "ipa": {
      "uk": "/ˈmæn.ɪ.fɛst/",
      "us": "/ˈmæn.ɪ.fɛst/"
    },
    "pos": "adj",
    "rootIds": [
      "man"
    ],
    "cefr": "C1",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "明显的，显然的",
    "decomposition": [
      {
        "form": "mani",
        "lemma": "manus",
        "type": "root",
        "lang": "latin",
        "coreImage": "手"
      },
      {
        "form": "fest",
        "lemma": "-festus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "击打·触碰"
      }
    ],
    "morphemeGloss": "mani(手，manus) + -fest(击打、触碰)：手一碰就感觉得到的 → 明显的、显然的",
    "mnemonic": "mani(手) + fest(拍)：伸手就能拍到的证据——manifest 是明明白白摊在台面上、藏不住的",
    "examples": [
      {
        "en": "Her irritation was manifest in the way she stacked the cups without a word.",
        "zh": "她的恼火从她一言不发地摞杯子的方式中明显流露出来。"
      }
    ],
    "collocations": [
      "a manifest error",
      "manifest in",
      "clearly manifest"
    ],
    "synonyms": [
      "obvious",
      "evident",
      "apparent"
    ],
    "antonyms": [
      "hidden",
      "obscure"
    ],
    "cognates": [
      "manuscript",
      "emancipate",
      "manufacture",
      "maneuver",
      "evident"
    ],
    "irregularities": [
      "构词化石：manifestus 字面「被手击中的、可触知的」，词尾 -fest 不是 festival(节日) 的 fest——两个 fest 异源，勿用节日意象记本词。",
      "跨根近义对照：manifest(手按得住的明显) 与 vid 根 evident(看得清的明显) 都译「显然」，一个靠触觉确认，一个靠视觉确认——可并排进 cognates 对照。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'manifest'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:manifest<alt:manifest, manifeste><ety:der<la:manifestus>>}}\nFrom {{inh|en|enm|manifest}}, {{m|enm|manifeste}}, from {{der|en|la|manifestus}}, {{m|la|manufestus||palpable, manifest}}, from {{der|en|la|manus|t=hand}} + an uncertain second element. {{doublet|en|manifesto}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/manifest",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "maneuver",
    "surface": "maneuver",
    "ipa": {
      "uk": "/məˈnuːvə/",
      "us": "/məˈnuvɚ/"
    },
    "pos": "v",
    "rootIds": [
      "man"
    ],
    "cefr": "B2",
    "frequencyRank": 10500,
    "difficulty": 2,
    "gloss": "操纵，机动；设法移动",
    "decomposition": [
      {
        "form": "man",
        "lemma": "manus",
        "type": "root",
        "lang": "latin",
        "coreImage": "手"
      },
      {
        "form": "euver",
        "lemma": "-ōperā",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "工作·操作"
      }
    ],
    "morphemeGloss": "man(手，manus) + -euver(操作，opera「工作」的法语形)：用手完成的精细操作 → 操纵、机动",
    "mnemonic": "man(手) + 工作：把挂车倒进窄巷的一套手上功夫就是 maneuver；军事上一组协同动作也叫 maneuver",
    "examples": [
      {
        "en": "The driver managed to maneuver the van through the gap between the barriers.",
        "zh": "司机设法把厢式货车从护栏间的空隙倒了过去。"
      }
    ],
    "collocations": [
      "maneuver a car",
      "a clever maneuver",
      "military maneuvers"
    ],
    "synonyms": [
      "steer",
      "navigate",
      "manipulate"
    ],
    "cognates": [
      "manuscript",
      "emancipate",
      "manufacture",
      "manifest",
      "structure"
    ],
    "irregularities": [
      "root-teaching-required：maneuver 是 man(手) 根的生活动词锚点——man(手) + 操作(opera 的法语形)：一切「手上功夫」都收进这个以 man- 开头的词，且它与 man-stay 的 manor / mansion 同写 man-，必须在这里先把「手」义钉死。",
      "拼写与同形异义：台账 surface 为美式 maneuver(英式 manoeuvre)，man- 是 manus 的截短形；与 man-stay「停留」、man-crazy「疯狂」、man-flow「流淌」的 man- 完全异源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'maneuver'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|manœuvre||manipulation, maneuver}} and {{m|frm|manouvrer||to maneuver}}, from {{der|en|fro|manovre||handwork, manual labor}}, from {{der|en|la-med|manopera}}, {{m|la|manuopera||work done by hand, handwork}}, from {{m|la|manu||by hand}} + {{m|la|operari||to work}}. First recorded in the Capitularies of Charlemagne (800 AD) to mean \"chore, manual task\", probably as a calque of the {{der|en|frk|*handuwerk||hand-work}}. Compare {{cog|ang|handweorc}}, {{cog|ang|handġeweorc}}, {{cog|de|Handwerk}}. The verb is a doublet of the verb {{doublet|en|manure|notext=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/maneuver",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "permanent",
    "surface": "permanent",
    "ipa": {
      "uk": "/ˈpɜː.mə.nənt/",
      "us": "/ˈpɝ.mə.nənt/"
    },
    "pos": "adj",
    "rootIds": [
      "man-stay"
    ],
    "cefr": "B2",
    "frequencyRank": 3500,
    "difficulty": 1,
    "gloss": "永久的，长期不变的",
    "decomposition": [
      {
        "form": "per",
        "lemma": "per",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "贯穿·始终"
      },
      {
        "form": "man",
        "lemma": "maneo",
        "type": "root",
        "lang": "latin",
        "coreImage": "停留·恒在"
      },
      {
        "form": "ent",
        "lemma": "-ēns",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在…的"
      }
    ],
    "morphemeGloss": "per-(贯穿、始终) + man(停留，maneo) + -ent(…的)：从头到尾都留下来的 → 永久的、长期不变的",
    "mnemonic": "per(从头到尾) + man(留)：一趟不回头的停留——permanent 就是「一直留着」，per 是那个不松手的力",
    "examples": [
      {
        "en": "The injury left her with a permanent limp.",
        "zh": "那次受伤给她留下了永久的跛行。"
      }
    ],
    "collocations": [
      "permanent address",
      "permanent job",
      "permanent damage"
    ],
    "synonyms": [
      "lasting",
      "enduring",
      "eternal"
    ],
    "antonyms": [
      "temporary",
      "transient"
    ],
    "cognates": [
      "immanent",
      "permanence",
      "manor",
      "mansion"
    ],
    "irregularities": [
      "root-teaching-required：permanent 是 man-stay 根的入口词——per(贯穿) + man(停留) + -ent(…的) 字面「始终留着的」，先把 man- = 留住 钉死，再与 man(手) 的 manuscript、man-crazy 的 mania 划清同形异义边界。",
      "同形异义防串味：本词 man- 源自 maneo「停留」，与 man(手)、μαίνομαι(疯狂)、manō(流淌) 三个 man- 同形——本根只收「留下」义，手义词绝不写入。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'permanent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*men- (stay)}}\n{{etymon|en|id=without end|:bor|frm:permanent<id:without end>}}\nFrom {{inh|en|enm|permanent}}, {{m|enm|permanente}}, from {{der|en|frm|permanent}}, from {{der|en|la|permanēns}}, from {{m|la|permaneō||to stay through}}. {{etydate|15th century}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/permanent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "immanent",
    "surface": "immanent",
    "ipa": {
      "uk": "/ˈɪm.ə.nənt/",
      "us": "/ˈɪm.ə.nənt/"
    },
    "pos": "adj",
    "rootIds": [
      "man-stay"
    ],
    "cefr": "C1",
    "frequencyRank": 26000,
    "difficulty": 2,
    "gloss": "内在的，固有的；内在于…的",
    "decomposition": [
      {
        "form": "im",
        "lemma": "in",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "在内·向内"
      },
      {
        "form": "man",
        "lemma": "maneo",
        "type": "root",
        "lang": "latin",
        "coreImage": "停留·恒在"
      },
      {
        "form": "ent",
        "lemma": "-ēns",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在…的"
      }
    ],
    "morphemeGloss": "im-(在…之内，in-) + man(停留，maneo) + -ent(正在…的)：停留在事物内部的 → 内在的、固有的",
    "mnemonic": "im(在…里) + man(留)：糖的甜味 immanent 于蜂蜜——不用添加，它本来就在里面；im 在此是「收进」，不是「否定」",
    "examples": [
      {
        "en": "The monk taught that the divine is immanent in nature, not distant in some far-off heaven.",
        "zh": "那位僧人教导说，神性内在于自然，而非远在某个遥不可及的天堂。"
      }
    ],
    "collocations": [
      "immanent in nature",
      "an immanent presence",
      "immanent rather than transcendent"
    ],
    "synonyms": [
      "inherent",
      "intrinsic",
      "indwelling"
    ],
    "antonyms": [
      "extrinsic",
      "transcendent"
    ],
    "cognates": [
      "permanent",
      "permanence",
      "manor",
      "mansion"
    ],
    "irregularities": [
      "前缀方向（勿当否定）：im- 在此是 in-「在…之内」，不是否定前缀——immanēre = im- + manēre「停留在…之内」(见 etymology.json)，故 immanent 是「内在于」，与 impermanent(不留在) 的否定 im- 恰好相反，两词不可用同一前缀义套解。",
      "同形异义防串味：本词 man- 源自 maneo「停留」，与 man(手) 的 manuscript、μαίνομαι 的 mania、manō 的 emanate 异源；尤其 emanate(流出，e- + manō「流淌」) 与 immanent(留在里面) 拼写只差首缀、词根分属 man-flow 与 man-stay，不可互借词条。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'immanent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nEntered English around 1530, via {{bor|en|fr|-}}, from {{der|en|la-lat|immanēns}}, present participle of {{der|en|la|immanēre}}, from {{m|la|im-||in}} + {{m|la|manēre||to dwell, remain, stay}}. Cognate with {{m|en|remain}} and {{m|en|manor}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/immanent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "permanence",
    "surface": "permanence",
    "ipa": {
      "uk": "/ˈpɜmənəns/",
      "us": "/ˈpɜɹmənəns/"
    },
    "pos": "n",
    "rootIds": [
      "man-stay"
    ],
    "cefr": "B2",
    "frequencyRank": 12000,
    "difficulty": 1,
    "gloss": "永久，持久；恒久性",
    "decomposition": [
      {
        "form": "per",
        "lemma": "per",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "贯穿·始终"
      },
      {
        "form": "man",
        "lemma": "maneo",
        "type": "root",
        "lang": "latin",
        "coreImage": "停留·恒在"
      },
      {
        "form": "ence",
        "lemma": "-entia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "状态·性质名词"
      }
    ],
    "morphemeGloss": "per-(贯穿、始终) + man(停留，maneo) + -ence(状态名词)：从头到尾都留着的状态 → 永久、持久",
    "mnemonic": "per(贯穿) + man(留) + ence(状态)：一座桥能撑两百年不塌，靠的就是 permanence——始终留着的那个状态",
    "examples": [
      {
        "en": "The archivists chose acid-free boxes for the permanence of the documents, not for their appearance.",
        "zh": "档案管理员选用无酸纸盒是为了文件的长久保存，而不是为了好看。"
      }
    ],
    "collocations": [
      "the permanence of",
      "a symbol of permanence",
      "doubt its permanence"
    ],
    "synonyms": [
      "durability",
      "endurance",
      "perpetuity"
    ],
    "antonyms": [
      "transience",
      "fleetingness"
    ],
    "cognates": [
      "permanent",
      "immanent",
      "manor",
      "mansion"
    ],
    "irregularities": [
      "root-teaching-required：permanence 是 man-stay 根的 B2 名词锚点——per(贯穿) + man(停留) + -ence(状态) 把「始终留着」固化成可指称的状态名词，与 permanent(adj) 同根同层，学生由此把 maneo「停留」从形容词迁移到名词，并与同形异义的 man(手)、μαίνομαι(疯狂) 分家。",
      "词性成对：permanence(n) 与 permanent(adj) 共享 per- + man-，只差 -ence(状态名词) / -ent(…的) 后缀——同根两词性对照；-ence 与 -ance 异拼同能，本词以台账形 permanence 为准。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'permanence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|permanence}}, {{m|enm|permanens}}, from {{der|en|frm|permanence}}, from {{der|en|la-med|permanentia}}, from {{der|en|la|permaneō||to remain; last}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/permanence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "manor",
    "surface": "manor",
    "ipa": {
      "uk": "/ˈmænə/",
      "us": "/ˈmænəɹ/"
    },
    "pos": "n",
    "rootIds": [
      "man-stay"
    ],
    "cefr": "C1",
    "frequencyRank": 16500,
    "difficulty": 2,
    "gloss": "庄园，领地",
    "decomposition": [
      {
        "form": "man",
        "lemma": "maneo",
        "type": "root",
        "lang": "latin",
        "coreImage": "停留·恒在"
      },
      {
        "form": "or",
        "lemma": "-ōrium",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "场所名词"
      }
    ],
    "morphemeGloss": "man(居留，maneo) + -or(场所，-ōrium 的法语形)：能一直住下去的地方 → 庄园、领地",
    "mnemonic": "man(留下住) + or(地方)：中世纪一家人「长住」的那片田产就是 manor——庄园主住在 manor house 里",
    "examples": [
      {
        "en": "The Elizabethan manor is now a museum open to the public.",
        "zh": "那座伊丽莎白时代的庄园如今是一座对公众开放的博物馆。"
      }
    ],
    "collocations": [
      "a country manor",
      "manor house",
      "the village manor"
    ],
    "synonyms": [
      "estate",
      "domain",
      "landed property"
    ],
    "cognates": [
      "mansion",
      "permanent",
      "permanence",
      "structure"
    ],
    "irregularities": [
      "同形异义核心例：manor 的 man- 源自 maneo「居留」(庄园是「长住之所」)，与 man(手) 的 manufacture、μαίνομαι 的 mania 完全异源——本词是 man-stay 根的词源试金石。",
      "构词路径：manerium(居留处) → 中古法语 maner → 英语 manor，-or 是 -ōrium「场所」的法语反射；词源细节待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'manor'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*men- (stay)}}\nFrom {{inh|en|enm|maner}}, {{m|enm|manour}}; from {{der|en|fro|manoir}}, from earlier {{m|fro|maneir}}, from {{der|en|la|manēre}}. {{doublet|en|maenor}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/manor",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "mansion",
    "surface": "mansion",
    "ipa": {
      "uk": "/ˈmæn.ʃən/",
      "us": "/ˈmæn.t͡ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "man-stay"
    ],
    "cefr": "B2",
    "frequencyRank": 8000,
    "difficulty": 1,
    "gloss": "豪宅，大厦",
    "decomposition": [
      {
        "form": "mans",
        "lemma": "maneo",
        "type": "root",
        "lang": "latin",
        "coreImage": "停留·恒在",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-iō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "场所·行为名词"
      }
    ],
    "morphemeGloss": "mans(停留，maneo 的分词词干 mansus) + -ion(场所名词)：用来住下来的地方 → 豪宅、大厦",
    "mnemonic": "mans(住) + ion：最初 mansiō 只是「住处」；后来能留人长住的大房子才叫 mansion——唐顿庄园那栋",
    "examples": [
      {
        "en": "The financier bought a hillside mansion with a view of the harbour.",
        "zh": "那位金融家买下了一栋可以俯瞰海港的山腰豪宅。"
      }
    ],
    "collocations": [
      "a luxury mansion",
      "mansion house",
      "riverside mansion"
    ],
    "synonyms": [
      "villa",
      "estate",
      "manor"
    ],
    "cognates": [
      "manor",
      "permanent",
      "permanence",
      "structure"
    ],
    "irregularities": [
      "root-teaching-required：mansion 是 B2 高频词，却是 man-stay 根的关键锚点——mans(住，maneo 分词词干) + -ion(场所) 字面「住处」，由它反推 manor(庄园) 与 permanent(留下来的) 同属「停留」义，学生才能把 man- 与 manus「手」彻底分开。",
      "词干变体：mans- 是 maneo 的分词词干(maneo → mansus)，与 permanent 用原形 man- 并存——同根两词干对照，见 RootDefinition.originForm「maneo / mansus」。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mansion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{inh+|en|enm|mansioun}}, borrowed from {{der|en|xno|mansion}}, {{m|fro|mansiun}}, from {{der|en|la|mānsiō||dwelling, stopping-place}}, from the past participle stem of {{m|la|manēre||stay}}. {{surf|en|manse|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/mansion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-facilitate",
    "type": "meaning-mcq",
    "wordIds": [
      "facilitate"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "facilitate",
    "options": [
      "人工做成的，虚假的",
      "人工制品，手工艺品",
      "摹本，传真副本，复制品",
      "使…更容易，促进"
    ],
    "optionWordIds": [
      "factitious",
      "artifact",
      "facsimile",
      "facilitate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-facilitate",
    "type": "spell",
    "wordIds": [
      "facilitate"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使…更容易，促进",
    "rootHint": "fac = 做·制造",
    "accepted": [
      "facilitate"
    ]
  },
  {
    "id": "cloze-fac-facilitate",
    "type": "cloze",
    "wordIds": [
      "facilitate"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new self-checkout lanes should ______ purchases for commuters who only buy a coffee and a pastry.",
    "requiredPos": "v",
    "correctWordId": "facilitate",
    "options": [
      "facsimile",
      "factitious",
      "facilitate",
      "artifact"
    ]
  },
  {
    "id": "mcq-artifact",
    "type": "meaning-mcq",
    "wordIds": [
      "artifact"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "artifact",
    "options": [
      "人工制品，手工艺品",
      "使…更容易，促进",
      "恩人，捐助者",
      "人工做成的，虚假的"
    ],
    "optionWordIds": [
      "artifact",
      "facilitate",
      "benefactor",
      "factitious"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-artifact",
    "type": "spell",
    "wordIds": [
      "artifact"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "人工制品，手工艺品",
    "rootHint": "fac = 做·制造",
    "accepted": [
      "artifact"
    ]
  },
  {
    "id": "cloze-fac-artifact",
    "type": "cloze",
    "wordIds": [
      "artifact"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The bronze vessel was the most complete ______ recovered from the tomb, though the paint had faded.",
    "requiredPos": "n",
    "correctWordId": "artifact",
    "options": [
      "facilitate",
      "factitious",
      "artifact",
      "resilient"
    ]
  },
  {
    "id": "mcq-facsimile",
    "type": "meaning-mcq",
    "wordIds": [
      "facsimile"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "facsimile",
    "options": [
      "使…更容易，促进",
      "人工做成的，虚假的",
      "摹本，传真副本，复制品",
      "人工制品，手工艺品"
    ],
    "optionWordIds": [
      "facilitate",
      "factitious",
      "facsimile",
      "artifact"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-facsimile",
    "type": "spell",
    "wordIds": [
      "facsimile"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "摹本，传真副本，复制品",
    "rootHint": "fac = 做·制造",
    "accepted": [
      "facsimile"
    ]
  },
  {
    "id": "cloze-fac-facsimile",
    "type": "cloze",
    "wordIds": [
      "facsimile"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before the original scroll was locked away, the curator commissioned a full-size ______ for researchers to study.",
    "requiredPos": "n",
    "correctWordId": "facsimile",
    "options": [
      "facilitate",
      "nomothetic",
      "factitious",
      "facsimile"
    ]
  },
  {
    "id": "mcq-factitious",
    "type": "meaning-mcq",
    "wordIds": [
      "factitious"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "factitious",
    "options": [
      "人工制品，手工艺品",
      "使…更容易，促进",
      "恩人，捐助者",
      "人工做成的，虚假的"
    ],
    "optionWordIds": [
      "artifact",
      "facilitate",
      "benefactor",
      "factitious"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-factitious",
    "type": "spell",
    "wordIds": [
      "factitious"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "人工做成的，虚假的",
    "rootHint": "fac = 做·制造",
    "accepted": [
      "factitious"
    ]
  },
  {
    "id": "cloze-fac-factitious",
    "type": "cloze",
    "wordIds": [
      "factitious"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Auditors concluded that the sudden spike in orders was ______, engineered by the supplier's own front companies.",
    "requiredPos": "adj",
    "correctWordId": "factitious",
    "options": [
      "facilitate",
      "factitious",
      "artifact",
      "facsimile"
    ]
  },
  {
    "id": "mcq-benefactor",
    "type": "meaning-mcq",
    "wordIds": [
      "benefactor"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "benefactor",
    "options": [
      "人工做成的，虚假的",
      "人工制品，手工艺品",
      "摹本，传真副本，复制品",
      "恩人，捐助者"
    ],
    "optionWordIds": [
      "factitious",
      "artifact",
      "facsimile",
      "benefactor"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-benefactor",
    "type": "spell",
    "wordIds": [
      "benefactor"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "恩人，捐助者",
    "rootHint": "fac = 做·制造",
    "accepted": [
      "benefactor"
    ]
  },
  {
    "id": "cloze-fac-benefactor",
    "type": "cloze",
    "wordIds": [
      "benefactor"
    ],
    "rootIds": [
      "fac"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The university named its new library wing after the ______ who paid for the entire renovation.",
    "requiredPos": "n",
    "correctWordId": "benefactor",
    "options": [
      "facilitate",
      "propel",
      "benefactor",
      "factitious"
    ]
  },
  {
    "id": "mm-fac",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "fac"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fac' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "fac",
    "options": [
      "驱动·作为",
      "手指·脚趾",
      "做·制造",
      "门"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-efficient",
    "type": "meaning-mcq",
    "wordIds": [
      "efficient"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "efficient",
    "options": [
      "牺牲；祭品，祭祀",
      "效率高的，能干的",
      "熟练的，精通的",
      "多产的，丰富的"
    ],
    "optionWordIds": [
      "sacrifice",
      "efficient",
      "proficient",
      "prolific"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-efficient",
    "type": "spell",
    "wordIds": [
      "efficient"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "效率高的，能干的",
    "rootHint": "fic = 做·制造",
    "accepted": [
      "efficient"
    ]
  },
  {
    "id": "cloze-fic-efficient",
    "type": "cloze",
    "wordIds": [
      "efficient"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The revised timetable lets the depot move twice as many parcels with the same number of vans — a far more ______ system.",
    "requiredPos": "adj",
    "correctWordId": "efficient",
    "options": [
      "paternity",
      "efficacy",
      "efficient",
      "sacrifice"
    ]
  },
  {
    "id": "mcq-proficient",
    "type": "meaning-mcq",
    "wordIds": [
      "proficient"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "proficient",
    "options": [
      "功效，效力",
      "牺牲；祭品，祭祀",
      "熟练的，精通的",
      "多产的，丰富的"
    ],
    "optionWordIds": [
      "efficacy",
      "sacrifice",
      "proficient",
      "prolific"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-proficient",
    "type": "spell",
    "wordIds": [
      "proficient"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "熟练的，精通的",
    "rootHint": "fic = 做·制造",
    "accepted": [
      "proficient"
    ]
  },
  {
    "id": "cloze-fic-proficient",
    "type": "cloze",
    "wordIds": [
      "proficient"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After six months on the river, she was ______ enough with the tiller to handle the boat alone in fog.",
    "requiredPos": "adj",
    "correctWordId": "proficient",
    "options": [
      "opponent",
      "sacrifice",
      "efficacy",
      "proficient"
    ]
  },
  {
    "id": "mcq-prolific",
    "type": "meaning-mcq",
    "wordIds": [
      "prolific"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prolific",
    "options": [
      "效率高的，能干的",
      "多产的，丰富的",
      "牺牲；祭品，祭祀",
      "熟练的，精通的"
    ],
    "optionWordIds": [
      "efficient",
      "prolific",
      "sacrifice",
      "proficient"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-prolific",
    "type": "spell",
    "wordIds": [
      "prolific"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多产的，丰富的",
    "rootHint": "fic = 做·制造",
    "accepted": [
      "prolific"
    ]
  },
  {
    "id": "cloze-fic-prolific",
    "type": "cloze",
    "wordIds": [
      "prolific"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ screenwriter sold three scripts in a single year and still found time to write novels.",
    "requiredPos": "adj",
    "correctWordId": "prolific",
    "options": [
      "verisimilitude",
      "sacrifice",
      "prolific",
      "efficacy"
    ]
  },
  {
    "id": "mcq-efficacy",
    "type": "meaning-mcq",
    "wordIds": [
      "efficacy"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "efficacy",
    "options": [
      "熟练的，精通的",
      "效率高的，能干的",
      "牺牲；祭品，祭祀",
      "功效，效力"
    ],
    "optionWordIds": [
      "proficient",
      "efficient",
      "sacrifice",
      "efficacy"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-efficacy",
    "type": "spell",
    "wordIds": [
      "efficacy"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "功效，效力",
    "rootHint": "fic = 做·制造",
    "accepted": [
      "efficacy"
    ]
  },
  {
    "id": "cloze-fic-efficacy",
    "type": "cloze",
    "wordIds": [
      "efficacy"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The trial measured the drug's ______ against the resistant strain, not its effect on healthy volunteers.",
    "requiredPos": "n",
    "correctWordId": "efficacy",
    "options": [
      "proficient",
      "efficacy",
      "prolific",
      "efficient"
    ]
  },
  {
    "id": "mcq-sacrifice",
    "type": "meaning-mcq",
    "wordIds": [
      "sacrifice"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sacrifice",
    "options": [
      "效率高的，能干的",
      "牺牲；祭品，祭祀",
      "功效，效力",
      "熟练的，精通的"
    ],
    "optionWordIds": [
      "efficient",
      "sacrifice",
      "efficacy",
      "proficient"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-sacrifice",
    "type": "spell",
    "wordIds": [
      "sacrifice"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "牺牲；祭品，祭祀",
    "rootHint": "fic = 做·制造",
    "accepted": [
      "sacrifice"
    ]
  },
  {
    "id": "cloze-fic-sacrifice",
    "type": "cloze",
    "wordIds": [
      "sacrifice"
    ],
    "rootIds": [
      "fic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He treated the weekend as a small ______, giving up fishing to help his sister move house.",
    "requiredPos": "n",
    "correctWordId": "sacrifice",
    "options": [
      "proficient",
      "sacrifice",
      "efficient",
      "prolific"
    ]
  },
  {
    "id": "mm-fic",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "fic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'fic' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "fic",
    "options": [
      "石柱·支柱",
      "吞食·噬",
      "温热·暖流",
      "做·制造"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-construct",
    "type": "meaning-mcq",
    "wordIds": [
      "construct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "construct",
    "options": [
      "阻挡，阻塞",
      "指导，教授；指示",
      "建造，构筑；创立（理论）",
      "结构，构造；体系"
    ],
    "optionWordIds": [
      "obstruct",
      "instruct",
      "construct",
      "structure"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-construct",
    "type": "spell",
    "wordIds": [
      "construct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "建造，构筑；创立（理论）",
    "rootHint": "struct = 建造·堆叠",
    "accepted": [
      "construct"
    ]
  },
  {
    "id": "cloze-struct-construct",
    "type": "cloze",
    "wordIds": [
      "construct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A team of volunteers will ______ raised beds along the school fence so the children can grow vegetables.",
    "requiredPos": "v",
    "correctWordId": "construct",
    "options": [
      "structure",
      "construction",
      "construct",
      "curative"
    ]
  },
  {
    "id": "mcq-construction",
    "type": "meaning-mcq",
    "wordIds": [
      "construction"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "construction",
    "options": [
      "指导，教授；指示",
      "结构，构造；体系",
      "阻挡，阻塞",
      "建造，施工；建筑物"
    ],
    "optionWordIds": [
      "instruct",
      "structure",
      "obstruct",
      "construction"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-construction",
    "type": "spell",
    "wordIds": [
      "construction"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "建造，施工；建筑物",
    "rootHint": "struct = 建造·堆叠",
    "accepted": [
      "construction"
    ]
  },
  {
    "id": "cloze-struct-construction",
    "type": "cloze",
    "wordIds": [
      "construction"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "______ of the riverside cycle path forced cyclists onto the narrow lane for the whole summer.",
    "requiredPos": "n",
    "correctWordId": "construction",
    "options": [
      "construct",
      "instruct",
      "construction",
      "obstruct"
    ]
  },
  {
    "id": "mcq-instruct",
    "type": "meaning-mcq",
    "wordIds": [
      "instruct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "instruct",
    "options": [
      "指导，教授；指示",
      "阻挡，阻塞",
      "建造，施工；建筑物",
      "建造，构筑；创立（理论）"
    ],
    "optionWordIds": [
      "instruct",
      "obstruct",
      "construction",
      "construct"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-instruct",
    "type": "spell",
    "wordIds": [
      "instruct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "指导，教授；指示",
    "rootHint": "struct = 建造·堆叠",
    "accepted": [
      "instruct"
    ]
  },
  {
    "id": "cloze-struct-instruct",
    "type": "cloze",
    "wordIds": [
      "instruct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before take-off, the safety video will ______ passengers to fasten their seat belts.",
    "requiredPos": "v",
    "correctWordId": "instruct",
    "options": [
      "structure",
      "construction",
      "instruct",
      "novice"
    ]
  },
  {
    "id": "mcq-obstruct",
    "type": "meaning-mcq",
    "wordIds": [
      "obstruct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "obstruct",
    "options": [
      "指导，教授；指示",
      "阻挡，阻塞",
      "建造，施工；建筑物",
      "结构，构造；体系"
    ],
    "optionWordIds": [
      "instruct",
      "obstruct",
      "construction",
      "structure"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-obstruct",
    "type": "spell",
    "wordIds": [
      "obstruct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "阻挡，阻塞",
    "rootHint": "struct = 建造·堆叠",
    "accepted": [
      "obstruct"
    ]
  },
  {
    "id": "cloze-struct-obstruct",
    "type": "cloze",
    "wordIds": [
      "obstruct"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Scaffolding on the pavement will ______ the pharmacy entrance all week, so staff have put up a detour sign.",
    "requiredPos": "v",
    "correctWordId": "obstruct",
    "options": [
      "structure",
      "construction",
      "virago",
      "obstruct"
    ]
  },
  {
    "id": "mcq-structure",
    "type": "meaning-mcq",
    "wordIds": [
      "structure"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "structure",
    "options": [
      "指导，教授；指示",
      "建造，构筑；创立（理论）",
      "结构，构造；体系",
      "阻挡，阻塞"
    ],
    "optionWordIds": [
      "instruct",
      "construct",
      "structure",
      "obstruct"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-structure",
    "type": "spell",
    "wordIds": [
      "structure"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "结构，构造；体系",
    "rootHint": "struct = 建造·堆叠",
    "accepted": [
      "structure"
    ]
  },
  {
    "id": "cloze-struct-structure",
    "type": "cloze",
    "wordIds": [
      "structure"
    ],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Reviewers praised the essay's argument but asked the author to rethink its overall ______.",
    "requiredPos": "n",
    "correctWordId": "structure",
    "options": [
      "instruct",
      "obstruct",
      "structure",
      "construct"
    ]
  },
  {
    "id": "mm-struct",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "struct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'struct' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "struct",
    "options": [
      "建造·堆叠",
      "车轮·旋转",
      "法律·规则",
      "安定·镇静"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-manuscript",
    "type": "meaning-mcq",
    "wordIds": [
      "manuscript"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "manuscript",
    "options": [
      "（大量）制造，生产",
      "手稿，原稿",
      "解放，使摆脱束缚",
      "明显的，显然的"
    ],
    "optionWordIds": [
      "manufacture",
      "manuscript",
      "emancipate",
      "manifest"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-manuscript",
    "type": "spell",
    "wordIds": [
      "manuscript"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "手稿，原稿",
    "rootHint": "man = 手",
    "accepted": [
      "manuscript"
    ]
  },
  {
    "id": "cloze-man-manuscript",
    "type": "cloze",
    "wordIds": [
      "manuscript"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The novelist's ______, found in a shoebox, revealed that the famous ending was a later addition.",
    "requiredPos": "n",
    "correctWordId": "manuscript",
    "options": [
      "emancipate",
      "manuscript",
      "manufacture",
      "manifest"
    ]
  },
  {
    "id": "mcq-emancipate",
    "type": "meaning-mcq",
    "wordIds": [
      "emancipate"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "emancipate",
    "options": [
      "明显的，显然的",
      "（大量）制造，生产",
      "解放，使摆脱束缚",
      "手稿，原稿"
    ],
    "optionWordIds": [
      "manifest",
      "manufacture",
      "emancipate",
      "manuscript"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-emancipate",
    "type": "spell",
    "wordIds": [
      "emancipate"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "解放，使摆脱束缚",
    "rootHint": "man = 手",
    "accepted": [
      "emancipate"
    ]
  },
  {
    "id": "cloze-man-emancipate",
    "type": "cloze",
    "wordIds": [
      "emancipate"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new law sought to ______ tenants from contracts that let landlords raise rent without limit.",
    "requiredPos": "v",
    "correctWordId": "emancipate",
    "options": [
      "manifest",
      "idioglossia",
      "manuscript",
      "emancipate"
    ]
  },
  {
    "id": "mcq-manufacture",
    "type": "meaning-mcq",
    "wordIds": [
      "manufacture"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "manufacture",
    "options": [
      "解放，使摆脱束缚",
      "操纵，机动；设法移动",
      "明显的，显然的",
      "（大量）制造，生产"
    ],
    "optionWordIds": [
      "emancipate",
      "maneuver",
      "manifest",
      "manufacture"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-manufacture",
    "type": "spell",
    "wordIds": [
      "manufacture"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（大量）制造，生产",
    "rootHint": "man = 手",
    "accepted": [
      "manufacture"
    ]
  },
  {
    "id": "cloze-man-manufacture",
    "type": "cloze",
    "wordIds": [
      "manufacture"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The plant can ______ two thousand engines a week, but only if the supplier delivers parts on time.",
    "requiredPos": "v",
    "correctWordId": "manufacture",
    "options": [
      "manufacture",
      "manuscript",
      "manifest",
      "subterranean"
    ]
  },
  {
    "id": "mcq-manifest",
    "type": "meaning-mcq",
    "wordIds": [
      "manifest"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "manifest",
    "options": [
      "操纵，机动；设法移动",
      "明显的，显然的",
      "（大量）制造，生产",
      "手稿，原稿"
    ],
    "optionWordIds": [
      "maneuver",
      "manifest",
      "manufacture",
      "manuscript"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-manifest",
    "type": "spell",
    "wordIds": [
      "manifest"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "明显的，显然的",
    "rootHint": "man = 手",
    "accepted": [
      "manifest"
    ]
  },
  {
    "id": "cloze-man-manifest",
    "type": "cloze",
    "wordIds": [
      "manifest"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After months of denial, the strain between the two partners became ______ in every board meeting.",
    "requiredPos": "adj",
    "correctWordId": "manifest",
    "options": [
      "maneuver",
      "manifest",
      "manuscript",
      "emancipate"
    ]
  },
  {
    "id": "mcq-maneuver",
    "type": "meaning-mcq",
    "wordIds": [
      "maneuver"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "maneuver",
    "options": [
      "操纵，机动；设法移动",
      "明显的，显然的",
      "（大量）制造，生产",
      "手稿，原稿"
    ],
    "optionWordIds": [
      "maneuver",
      "manifest",
      "manufacture",
      "manuscript"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-maneuver",
    "type": "spell",
    "wordIds": [
      "maneuver"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "操纵，机动；设法移动",
    "rootHint": "man = 手",
    "accepted": [
      "maneuver"
    ]
  },
  {
    "id": "cloze-man-maneuver",
    "type": "cloze",
    "wordIds": [
      "maneuver"
    ],
    "rootIds": [
      "man"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "With a double clutch and a steady hand, the driver managed to ______ the trailer into the loading bay.",
    "requiredPos": "v",
    "correctWordId": "maneuver",
    "options": [
      "maneuver",
      "manuscript",
      "manifest",
      "blastoma"
    ]
  },
  {
    "id": "mm-man",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "man"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "man",
    "options": [
      "手",
      "相信·信赖",
      "水",
      "谷粒·颗粒"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-permanent",
    "type": "meaning-mcq",
    "wordIds": [
      "permanent"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "permanent",
    "options": [
      "豪宅，大厦",
      "永久的，长期不变的",
      "内在的，固有的；内在于…的",
      "庄园，领地"
    ],
    "optionWordIds": [
      "mansion",
      "permanent",
      "immanent",
      "manor"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-permanent",
    "type": "spell",
    "wordIds": [
      "permanent"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "永久的，长期不变的",
    "rootHint": "man-stay = 停留·恒在",
    "accepted": [
      "permanent"
    ]
  },
  {
    "id": "cloze-man-stay-permanent",
    "type": "cloze",
    "wordIds": [
      "permanent"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The doctors warned that the hearing loss caused by the explosion could be ______.",
    "requiredPos": "adj",
    "correctWordId": "permanent",
    "options": [
      "manor",
      "permanence",
      "mansion",
      "permanent"
    ]
  },
  {
    "id": "mcq-immanent",
    "type": "meaning-mcq",
    "wordIds": [
      "immanent"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "immanent",
    "options": [
      "内在的，固有的；内在于…的",
      "庄园，领地",
      "豪宅，大厦",
      "永久的，长期不变的"
    ],
    "optionWordIds": [
      "immanent",
      "manor",
      "mansion",
      "permanent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-immanent",
    "type": "spell",
    "wordIds": [
      "immanent"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "内在的，固有的；内在于…的",
    "rootHint": "man-stay = 停留·恒在",
    "accepted": [
      "immanent"
    ]
  },
  {
    "id": "cloze-man-stay-immanent",
    "type": "cloze",
    "wordIds": [
      "immanent"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The philosopher held that the capacity for wonder is ______ in every child, waiting only to be drawn out.",
    "requiredPos": "adj",
    "correctWordId": "immanent",
    "options": [
      "permanence",
      "mansion",
      "immanent",
      "manor"
    ]
  },
  {
    "id": "mcq-permanence",
    "type": "meaning-mcq",
    "wordIds": [
      "permanence"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "permanence",
    "options": [
      "永久，持久；恒久性",
      "内在的，固有的；内在于…的",
      "豪宅，大厦",
      "永久的，长期不变的"
    ],
    "optionWordIds": [
      "permanence",
      "immanent",
      "mansion",
      "permanent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-permanence",
    "type": "spell",
    "wordIds": [
      "permanence"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "永久，持久；恒久性",
    "rootHint": "man-stay = 停留·恒在",
    "accepted": [
      "permanence"
    ]
  },
  {
    "id": "cloze-man-stay-permanence",
    "type": "cloze",
    "wordIds": [
      "permanence"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For generations the family has treated the farm as a symbol of ______, never selling off a single field.",
    "requiredPos": "n",
    "correctWordId": "permanence",
    "options": [
      "permanence",
      "sporadic",
      "immanent",
      "permanent"
    ]
  },
  {
    "id": "mcq-manor",
    "type": "meaning-mcq",
    "wordIds": [
      "manor"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "manor",
    "options": [
      "永久的，长期不变的",
      "庄园，领地",
      "永久，持久；恒久性",
      "豪宅，大厦"
    ],
    "optionWordIds": [
      "permanent",
      "manor",
      "permanence",
      "mansion"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-manor",
    "type": "spell",
    "wordIds": [
      "manor"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "庄园，领地",
    "rootHint": "man-stay = 停留·恒在",
    "accepted": [
      "manor"
    ]
  },
  {
    "id": "cloze-man-stay-manor",
    "type": "cloze",
    "wordIds": [
      "manor"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The family rented a country ______ for the summer, with stables and a walled kitchen garden.",
    "requiredPos": "n",
    "correctWordId": "manor",
    "options": [
      "permanent",
      "manor",
      "primitive",
      "immanent"
    ]
  },
  {
    "id": "mcq-mansion",
    "type": "meaning-mcq",
    "wordIds": [
      "mansion"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mansion",
    "options": [
      "永久的，长期不变的",
      "内在的，固有的；内在于…的",
      "豪宅，大厦",
      "庄园，领地"
    ],
    "optionWordIds": [
      "permanent",
      "immanent",
      "mansion",
      "manor"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-mansion",
    "type": "spell",
    "wordIds": [
      "mansion"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "豪宅，大厦",
    "rootHint": "man-stay = 停留·恒在",
    "accepted": [
      "mansion"
    ]
  },
  {
    "id": "cloze-man-stay-mansion",
    "type": "cloze",
    "wordIds": [
      "mansion"
    ],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ on the hill has stood empty since the family business collapsed, and the county now wants to buy the site.",
    "requiredPos": "n",
    "correctWordId": "mansion",
    "options": [
      "oppress",
      "immanent",
      "permanent",
      "mansion"
    ]
  },
  {
    "id": "mm-man-stay",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "man-stay"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'man-stay' group-05"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "man-stay",
    "options": [
      "许诺·担保",
      "面包·食粮",
      "头·脑壳",
      "停留·恒在"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-fac-facilitate",
    "translation": "新的自助结账通道应当让只买一杯咖啡和一份糕点的通勤者购物更方便。",
    "explanation": "______ 在 should 之后作动词原形，需要动词；for commuters who only buy a coffee and a pastry(给只买一杯咖啡一份糕点的通勤者) 说明要解决的是「排长队买小件」的门槛问题，缺的是「使…更容易」。facil(做得动 → 容易，facere 派生形容词) + -itate(使…)：把流程变得做得动，即 facilitate。speed up(加快) 只强调速度、不降低排队门槛；simplify(简化) 指步骤变少，而语境是自助通道这一「少花时间」的便利；permit(允许) 只表许可、不含便利义，故选 facilitate。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fac-artifact",
    "translation": "那只青铜器是墓中出土的最完整的人工制品，只是彩绘已经褪色。",
    "explanation": "______ 在 the most complete 之后作中心名词，需要名词；recovered from the tomb(从墓中出土) 与 the bronze vessel(那只青铜器) 指明它是一件古代器物，缺的是「人工制造的器物」这一总称。art(技艺，ars) + fact(做出来的，facere 分词词干)：靠技艺做成的东西，即 artifact。relic(遗物) 强调遗留年代、不区分天然与人造；torso(躯干雕像) 义项过窄且与 vessel 不符；vessel(器皿) 是本句已出现的类别词、不能回填自身类别，故选 artifact。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fac-facsimile",
    "translation": "在原卷轴被封存之前，馆长委托制作了一份等大的摹本供研究人员研习。",
    "explanation": "______ 在 a full-size 之后作中心名词，需要名词；before the original scroll was locked away(在原卷轴被封存前) 与 for researchers to study(供研究人员研习) 说明原作将不再公开，需要一件可供日常研究的替代品。fac(做) + sim(相同，similis) + -ile(…之物)：做得一模一样的那件东西，即 facsimile。copy(副本) 语义可用但不体现「做得像原作」的词根抓手，且本题考 fac + sim 的构词；scan(扫描件) 指电子版、不能说 full-size；carbon copy(复写件) 依赖复写纸、不适用于卷轴，故选 facsimile。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fac-factitious",
    "translation": "审计师得出结论，订单的突然激增是人为造出来的，由供应商自己的空壳公司一手策划。",
    "explanation": "______ 在 was 之后作表语，需要形容词；engineered by the supplier's own front companies(由供应商自己的空壳公司策划) 点明这波增长不是真实需求，而是被造出来的。fact(做出来的，facere 分词词干) + -itious(由…构成的)：刻意做出来的，即 factitious。artificial(人造的) 义近但本题考 fact- 词根，且 artificial 只标「非天然」、不强调造假意图；genuine(真实的) 方向相反；unstable(不稳定的) 只描述波动、不判断真伪，故选 factitious。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fac-benefactor",
    "translation": "大学以那位出资完成全部翻修的捐助者的名字，为新图书馆侧翼命名。",
    "explanation": "______ 在 The 与 who paid for 之间作中心名词，需要名词；paid for the entire renovation(出资完成全部翻修) 说明此人提供了资金，named ... after(以…命名) 说明校方要致谢。bene(好) + fact(做) + -or(做…的人)：做好事的人，即 benefactor。donor(捐赠者) 只指捐出款项或物品、不含「恩人」的褒扬色彩；founder(创立者) 指创办机构的人、与 paying for a renovation 不符；patron(赞助人) 偏长期艺术赞助，语境是一次性翻修出资，故选 benefactor。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fic-efficient",
    "translation": "修改后的时刻表让该场站用同样数量的货车运送两倍的包裹——这套系统效率高得多。",
    "explanation": "______ 在 a far more 之后修饰 system，需要形容词；twice as many parcels with the same number of vans(同样车辆运两倍包裹) 是典型的「投入不变、产出翻倍」，缺的是「效率高的」。ef-(=ex- 彻底) + fic(做) + -ient(正在…的)：把事情彻底做出来的，即 efficient。effective(有效的) 只说达成目标、不比较投入产出；busy(忙碌的) 与 productive(多产的) 都不隐含「用更少资源」；sustainable(可持续的) 指长期可维持，故选 efficient。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fic-proficient",
    "translation": "在河上干了六个月后，她对舵柄已经足够熟练，能在雾中独自驾船。",
    "explanation": "______ 在 was 与 enough 之间作表语，需要形容词；to handle the boat alone in fog(能在雾中独自驾船) 说明她已具备独立操作的技能水平。pro-(向前) + fic(做) + -ient(正在…的)：能一路做下去、不停顿的，即 proficient。skilled(有技巧的) 不接 enough with 结构、也不强调持续操作的熟练程度；experienced(有经验的) 指经历多寡、与操作能力无必然联系；talented(有天赋的) 指先天禀赋，与六个月训练的语境矛盾，故选 proficient。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fic-prolific",
    "translation": "那位多产的编剧一年内卖出了三个剧本，还抽空写小说。",
    "explanation": "______ 在 screenwriter 之前作定语，需要形容词；three scripts in a single year and still ... novels(一年三个剧本还写小说) 说明产出数量远超常人。prol-(后代，proles) + -ific(使…产生，facere)：不断生出作品的，即 prolific。productive(多产的) 语义可用但不体现 -fic 词根，本题考 proles + facere 的构词；successful(成功的) 与数量无关；fast(快的) 强调速度、而非总量，故选 prolific。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fic-efficacy",
    "translation": "试验测的是该药物对耐药菌株的功效，而不是它对健康志愿者的效果。",
    "explanation": "______ 在 the drug's 之后作中心名词，需要名词；measured(测得) 与 against the resistant strain(针对耐药菌株) 指出这是在受控条件下取得的效力数据。ef-(彻底) + fic(做) + -acy(性质名词)：能被彻底做出来的那种力量，即 efficacy。effect(效果) 指实际发生的结果、与 measured 的试验口径不符；efficiency(效率) 指投入产出比、不用于药效；potency(药效强度) 指强度而非综合效力，故选 efficacy。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-fic-sacrifice",
    "translation": "他把那个周末当作一次小小的付出，放弃钓鱼去帮姐姐搬家。",
    "explanation": "______ 在 a small 之后作中心名词，需要名词；giving up fishing(放弃钓鱼) 与 to help his sister move house(去帮姐姐搬家) 说明他为别人放弃了自己的安排。sacr-(神圣，sacer) + -fic(做)：把属于自己的东西做成献出去的，即 sacrifice。loss(损失) 只强调失去、不含「为他人付出」的语义；cost(代价) 指客观花费、无主动让予义；offering(供品) 只保留祭祀本义、不能用于放弃休闲，故选 sacrifice。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-struct-construct",
    "translation": "一队志愿者将在学校围栏边搭建高架种植床，让孩子们能种菜。",
    "explanation": "______ 在 will 之后作动词原形，需要动词；raised beds(高架种植床) 作宾语，along the school fence(沿学校围栏) 与 so the children can grow vegetables(让孩子们种菜) 说明要造的是供种植使用的实体设施。con-(一起) + struct(建造，struere 分词词干)：把材料堆到一起，即 construct。install(安装) 指装配已制成的部件、不强调从零搭建；arrange(布置) 只调整位置、不建造实物；produce(生产) 在工厂语境制造产品、不用于就地搭建，故选 construct。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-struct-construction",
    "translation": "滨河自行车道的施工使骑行者在整个夏天都只能走那条狭窄的小路。",
    "explanation": "空在句首作主语，且与 forced(迫使) 搭配，需要名词；the riverside cycle path(滨河自行车道) 与 for the whole summer(整个夏天) 说明是持续进行的工程占用了道路。con-(一起) + struct(建造) + -ion(行为名词)：把材料堆到一起这件事，即 construction。development(开发) 泛指区域发展、不含施工占道的语境；maintenance(维护) 指保养既有设施、与新路语境不符；installation(安装) 指设备装配、不用于道路工程，故选 construction。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-struct-instruct",
    "translation": "起飞前，安全视频将指导乘客系好安全带。",
    "explanation": "______ 在 will 之后作动词原形，后接 passengers to fasten their seat belts(乘客系好安全带)，是典型的「给出操作指示」结构；Before take-off(起飞前) 与 safety video(安全视频) 说明这是即时的、必须执行的指令。in-(向内) + struct(建造)：在他人脑中搭起一套做法，即 instruct。advise(建议) 语气是劝告、而非必须执行的指示；remind(提醒) 指想起已知之事、不含给出步骤；teach(教) 需要较长学习过程，与一段起飞前视频的即时指令不符，故选 instruct。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-struct-obstruct",
    "translation": "人行道上的脚手架整个星期都会挡住药店入口，于是工作人员立起了一块绕行指示牌。",
    "explanation": "______ 在 will 之后作动词原形，Scaffolding(脚手架) 作主语；the pharmacy entrance(药店入口) 与 put up a detour sign(立起绕行牌) 说明入口被挡住、行人必须改道。ob-(朝向、迎面) + struct(建造)：在正前方堆起东西，即 obstruct。block(阻挡) 语义可用但不体现 -struct 词根，本题考 ob- + struct 的构词；guard(守卫) 指派人看守、不含挡住去路；decorate(装饰) 方向无关，故选 obstruct。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-struct-structure",
    "translation": "审稿人称赞了文章的论证，但请作者重新考虑其整体结构。",
    "explanation": "______ 在 its overall 之后作中心名词，需要名词；Reviewers praised the essay's argument but(审稿人称赞论证但…) 的转折说明问题不在论点本身，而在文章的组织形态。struct(建造) + -ure(结果名词)：被建起来的样子，即 structure。outline(提纲) 是写作前的计划、不是成品的组织方式；content(内容) 与 praised the argument 重复、且不是被 rethink 的对象；format(格式) 指排版样式，故选 structure。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-manuscript",
    "translation": "小说家的手稿在一只鞋盒里被发现，它表明那个著名的结尾是后来才加上去的。",
    "explanation": "______ 在 The novelist's 之后作主语中心词，需要名词；found in a shoebox(在鞋盒中发现) 与 revealed that ... a later addition(显示结尾是后加的) 说明这是一份作者亲笔的原始文本、可用于版本考证。manu(手，manus) + script(写，scribere 分词词干)：用手写出来的文本，即 manuscript。draft(草稿) 指尚未定稿、与 famous ending 的版本考证语境不符；notebook(笔记本) 是载体而非文本本身；archive(档案) 指归档集合、不指单份作者原稿，故选 manuscript。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-emancipate",
    "translation": "新法律旨在让租户摆脱房东可无限涨租的合同束缚。",
    "explanation": "______ 在 sought to 之后作动词原形，后接 tenants 作宾语；from contracts that let landlords raise rent without limit(摆脱可无限涨租的合同) 说明要解除的是强加在租户身上的束缚。e-(向外) + man(手，manus) + -cip(抓) + -ate(使)：把原本攥在手里的放出去，即 emancipate。free(使自由) 语义可用但不体现 man- 词根，本题考「从手中放出」的构词；evict(驱逐) 是把人赶走、与保护租户方向相反；limit(限制) 只缩小范围、不解除既有约束，故选 emancipate。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-manufacture",
    "translation": "这家工厂每周能制造两千台发动机，但前提是供应商按时交付零件。",
    "explanation": "______ 在 can 之后作动词原形，后接 two thousand engines 作宾语；a week 与 only if the supplier delivers parts on time(前提是供应商按时交付零件) 说明是工厂的批量生产能力。manu(手，manus) + fact(制成，facere 分词词干) + -ure(结果名词)：制造出产品，即 manufacture。assemble(组装) 指把现成部件拼起来、不含加工制造；build(建造) 用于建筑或从零搭建、不与 two thousand a week 这类量产搭配；process(加工) 只处理原料、不产出可计数的成品，故选 manufacture。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-manifest",
    "translation": "数月的否认之后，两位合伙人之间的紧张关系在每次董事会上都变得明显。",
    "explanation": "______ 在 became 之后作表语，需要形容词；in every board meeting(在每次董事会上) 与 After months of denial(数月否认之后) 说明关系早已存在，现在再也藏不住。mani(手，manus) + -fest(击打、触碰)：手一碰就感觉得到的，即 manifest。noticeable(可察觉的) 指有心人才能发现、程度弱于藏不住；obvious(明显的) 语义可用但不体现 mani- 词根，本题考 manus + -festus 的构词；visible(可见的) 指肉眼看到的实体、不用于抽象关系，故选 manifest。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-maneuver",
    "translation": "凭借两次离合与稳定的手法，司机设法把挂车倒进了装卸区。",
    "explanation": "______ 在 managed to 之后作动词原形，后接 the trailer into the loading bay(把挂车倒进装卸区)；double clutch(两次离合) 与 a steady hand(稳定的手) 说明这是一套精细的手上操作。man(手，manus) + -euver(操作，opera 工作的法语形)：用手完成的操纵动作，即 maneuver。reverse(倒车) 只表向后、不含通过狭窄空间的技巧；park(停放) 指停稳、不强调过程；push(推) 是单一方向的力，故选 maneuver。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-stay-permanent",
    "translation": "医生警告说，爆炸造成的听力损失可能是永久性的。",
    "explanation": "______ 在 could be 之后作表语，需要形容词；caused by the explosion(由爆炸造成) 与 The doctors warned(医生警告) 说明伤情可能长期无法恢复。per-(贯穿、始终) + man(停留，maneo) + -ent(…的)：始终留下来的，即 permanent。lasting(持续的) 语义可用但不体现 per- + man- 构词，本题考 maneo「停留」；chronic(慢性的) 指病程长、不等于不可逆；severe(严重的) 指程度、不指存续时间，故选 permanent。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-stay-immanent",
    "translation": "那位哲学家认为，对惊奇的能力内在于每个孩子，只需被唤起。",
    "explanation": "______ 在 is 之后作表语，需要形容词；in every child(内在于每个孩子) 与 waiting only to be drawn out(只需被唤起) 说明这种能力本来就存在于孩子内部、不是外部赋予的。im-(在…之内，in-) + man(停留，maneo) + -ent(正在…的)：停留在事物内部的，即 immanent。permanent(永久的) 指时间上的持续、不指位置上的内在；inherent(固有的) 语义可用但本题考 maneo「停留」词根，immanent 多用于哲学 / 神学「内在于」；obvious(明显的) 与「只需被唤起」的语境无关，故选 immanent。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-stay-permanence",
    "translation": "世世代代以来，这家人一直把这座农场视为恒久的象征，从不出售任何一块田地。",
    "explanation": "______ 在 a symbol of 之后作介词宾语，需要名词；For generations(世世代代) 与 never selling off a single field(从不出售任何一块田地) 说明这家人珍视的是农场代代留存、始终不变的属性。per-(贯穿、始终) + man(停留，maneo) + -ence(状态名词)：从头到尾都留着的状态，即 permanence。importance(重要性) 与 never selling 的语境不符；memory(记忆) 是心理活动、不能被一座农场象征；duration(持续时间) 只表时间长短、不含「坚守不变」义，故选 permanence。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-stay-manor",
    "translation": "这家人租下一栋乡间庄园度夏，配有马厩和带围墙的菜园。",
    "explanation": "______ 在 a country 之后作中心名词，需要名词；with stables and a walled kitchen garden(配有马厩和带围墙的菜园) 说明这是一处带田产的大宅。man(居留，maneo) + -or(场所，-ōrium 的法语形)：能一直住下去的田产，即 manor。cottage(村舍) 面积小、与 stables 不符；castle(城堡) 以防御工事为特征、与 rented for the summer 的度假语境不符；farmhouse(农舍) 只是农居、不含庄园田产，故选 manor。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "questionId": "cloze-man-stay-mansion",
    "translation": "山丘上那栋豪宅自家族生意倒闭后一直空置，县政府如今有意买下这块地。",
    "explanation": "______ 在 The 与 on the hill 之间作中心名词，需要名词；has stood empty since the family business collapsed(自家族生意倒闭后一直空置) 与 the county now wants to buy the site(县政府要买下地块) 说明这里曾有显赫人家居住。mans(住，maneo 的分词词干 mansus) + -ion(场所名词)：供人住下来的大房子，即 mansion。estates(庄园) 与 mansions 近义但本题考 mans- 分词词干 + -ion 构词；houses(房子) 过泛、不含「显赫大宅」义；villas(别墅) 指度假宅、与空置多年的语境不符，故选 mansion。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "fac",
    "senses": [
      {
        "sense": "使…做成·促进",
        "gloss": "把难做的事变容易：促进、便利",
        "hook": "facil(做得动) + -itate(使…)：把挡路的石头搬开，让流程走得动",
        "words": [
          "facilitate"
        ]
      },
      {
        "sense": "做成之物·虚假造物",
        "gloss": "靠技艺做出的成品，以及刻意做出的假",
        "hook": "art(技艺) + fact(做) = 人工制品；fac + sim(像) = 摹本；fact + itious = 人工造出来的假",
        "words": [
          "artifact",
          "facsimile",
          "factitious"
        ]
      },
      {
        "sense": "做好事的人",
        "gloss": "bene(好) + fact(做) + -or(人)：施恩者",
        "hook": "给图书馆捐楼、还留名的那位 benefactor，把 fac「做」的方向转向善",
        "words": [
          "benefactor"
        ]
      }
    ],
    "memoryHook": "facere「做」：fac 是「做」的现在 / 分词显形词干——让别人做得动(facilitate)、做出的成品(artifact)、做得像的摹本(facsimile)、做出来的假(factitious)、做好事的人(benefactor)。",
    "analogies": [
      "fac 与 fic 是同一动词 facere 的两个词干：fac 走现在 / 分词显形(facilitate, factitious)，fic 走弱化词干(efficient, efficacy)——同族两形，见 RootDefinition.assimilationNotes「fac → fic」。",
      "fac「做」与 struct「建造」同属 action-making 家族：facere 是「做出一件东西」，struere 是「一块块堆起来」——手工品与摹本靠 fac，桥梁与大楼靠 struct。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "rootId": "fic",
    "senses": [
      {
        "sense": "彻底做成·高效",
        "gloss": "ex/fic 把事情做出来：效率与功效",
        "hook": "ef(彻底) + fic(做)：一小时干完一天的活(efficient)，试验测出的效力(efficacy)",
        "words": [
          "efficient",
          "efficacy"
        ]
      },
      {
        "sense": "往前做成·熟练与多产",
        "gloss": "pro/fic 做得下去、生得出来：熟练、多产",
        "hook": "pro(向前) + fic(做)：一路做不停(proficient)；proles(后代) + fic：不断生出作品(prolific)",
        "words": [
          "proficient",
          "prolific"
        ]
      },
      {
        "sense": "做成献礼·牺牲",
        "gloss": "sacr(神圣) + fic(做)：把属于自己的献出去",
        "hook": "把羊做成献礼(sacrifice 本义) → 今天把周末「献」出去帮人搬家",
        "words": [
          "sacrifice"
        ]
      }
    ],
    "memoryHook": "fic 是 facere 的弱化词干：ef + fic(彻底做出) → efficient / efficacy，pro + fic(做得下去 / 生得出来) → proficient / prolific，sacr + fic(做成献礼) → sacrifice。",
    "analogies": [
      "fic 与 fac 同族异形：facilitate 的 facil 与 artifact 的 fact 来自 facere 的显形词干，efficient 的 fic 是它的弱化形——同义「做」，拼写不同词干，两根台账分列、词源同族。",
      "sacrifice 与 benefactor 对照：都含 facere 的影子，一个把东西献出去(sacr + fic)，一个为别人做好事(bene + fact)——facere 的两个方向，一取一予。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "rootId": "struct",
    "senses": [
      {
        "sense": "建成实体",
        "gloss": "把材料堆到一起：建造、施工",
        "hook": "con(一起) + struct(堆)：砖一块块摞成桥；工地写着 under construction",
        "words": [
          "construct",
          "construction"
        ]
      },
      {
        "sense": "建进头脑",
        "gloss": "在人的脑子里搭结构：指导、教授、指示",
        "hook": "in(向内) + struct(建)：把门道建进学徒脑中，就是 instruct",
        "words": [
          "instruct"
        ]
      },
      {
        "sense": "建成的形态与路上的堆垒",
        "gloss": "建起来的骨架是结构；堆在正前方则成为阻挡",
        "hook": "struct + ure = 结构；ob(迎面) + struct(堆) = 把路堵住 obstruct",
        "words": [
          "structure",
          "obstruct"
        ]
      }
    ],
    "memoryHook": "struere「建造」：struct 是「一块块堆上去」的词根——堆成实体(construct)、堆成工程(construction)、堆进头脑(instruct)、堆在路中(obstruct)、堆出的骨架(structure)。",
    "analogies": [
      "struct 与 port 邻近意象但不同根：portāre 是把东西从 A 搬到 B，struere 是在原地把它堆起来——export 先搬走，construct 才堆成。",
      "instruct 与 manufacture 都可译「制造」：一个制造知识(把结构建进脑子)，一个制造产品(用手和机器做出来)——struct 与 manu / fact 的分工。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "rootId": "man",
    "senses": [
      {
        "sense": "写在手上·文本",
        "gloss": "manu(手) + script(写)：手写之物",
        "hook": "印刷术之前每本书都是 manuscript——手写之物",
        "words": [
          "manuscript"
        ]
      },
      {
        "sense": "从手中放出·解放",
        "gloss": "e + man(手) + cip(抓)：把攥在手里的放出去",
        "hook": "把原本当财产攥在手里的那个人放出手中，就是 emancipate",
        "words": [
          "emancipate"
        ]
      },
      {
        "sense": "手中做成·制造",
        "gloss": "manu + fact：手工做成，后指机器批量生产",
        "hook": "从工匠用手做(manufacture)到工厂流水线——手变成了机器",
        "words": [
          "manufacture"
        ]
      },
      {
        "sense": "手按得住·明显",
        "gloss": "mani(手) + fest(触碰)：一碰就感觉得到",
        "hook": "手一按就摸得到的证据——藏不住的 manifest",
        "words": [
          "manifest"
        ]
      },
      {
        "sense": "手上功夫·操纵",
        "gloss": "man(手) + 操作：精细的操控与机动",
        "hook": "把挂车倒进窄巷的一套手上 maneuver",
        "words": [
          "maneuver"
        ]
      }
    ],
    "memoryHook": "manus「手」：man- 是一切手上动作的词根——写(manuscript)、放出(emancipate)、做成(manufacture)、按得住(manifest)、操纵(maneuver)。",
    "analogies": [
      "man 四个同形异义：本根 man 源自 manus(手)；man-stay 源自 maneo(停留)；man-crazy 源自希腊 μαίνομαι(疯狂)；man-flow 源自 manō(流淌)——同写 man-，按 coreImage 分流，永不互借词条。",
      "manufacture 与 construct 都译「制造」：前者字面「用手做」(manu + fact)，后者「堆起来」(con + struct)——一个意象是手，一个是砖，分流到 man 根与 struct 根。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  },
  {
    "rootId": "man-stay",
    "senses": [
      {
        "sense": "始终留下·永久",
        "gloss": "per(贯穿) + man(停留)：从头到尾都留着",
        "hook": "一趟不回头的停留——permanent(adj) 与 permanence(n) 共享 per- + man-，只差后缀",
        "words": [
          "permanent",
          "permanence"
        ]
      },
      {
        "sense": "留在之内·内在",
        "gloss": "im(在…之内) + man(停留)：停留在事物内部",
        "hook": "糖的甜味 immanent 于蜂蜜——不用添加，它本来就在里面；im 是「收进」不是「否定」",
        "words": [
          "immanent"
        ]
      },
      {
        "sense": "长住之所·庄园与大宅",
        "gloss": "能一直住下去的地方",
        "hook": "manerium(居留处) → manor(庄园)；mansiō(住处) → mansion(豪宅)",
        "words": [
          "manor",
          "mansion"
        ]
      }
    ],
    "memoryHook": "maneo「停留」：man-stay 的 man- 是「留住」的意象——始终留住(permanent / permanence)、留在事物之内(immanent)、留住人的地方(mansion)与长住的田产(manor)。",
    "analogies": [
      "man-stay 与 man(手) 同形异义对照：permanent / manor 的 man- 是 maneo「停留」，manuscript / manufacture 的 man- 是 manus「手」——一个讲时间上的留存，一个讲肢体上的操作。",
      "permanent 与 structure 对照：per(贯穿) + man(停留) 指时间上的贯穿，con(一起) + struct(堆) 指空间上的堆叠——时间留得住叫 permanent，材料堆得成叫 construct。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-05.draft.ts（group-05）"
      ]
    }
  }
];
