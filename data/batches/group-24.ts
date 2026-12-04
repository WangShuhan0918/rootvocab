/**
 * 组批次 group-24（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "credit",
    "surface": "credit",
    "ipa": {
      "uk": "/ˈkɹɛd.ɪt/",
      "us": "/ˈkɹɛd.ɪt/"
    },
    "pos": "n",
    "rootIds": [
      "cred"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "信用；信贷额度；学分",
    "decomposition": [
      {
        "form": "cred",
        "lemma": "credo / creditus",
        "type": "root",
        "lang": "latin",
        "coreImage": "相信·信赖"
      },
      {
        "form": "it",
        "lemma": "-itum / -itus（状态名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被相信的状态"
      }
    ],
    "morphemeGloss": "cred-(相信) + -it(状态名词尾)：可以被相信、可以先支取后偿还的状态 → 信用、信贷额度；学校里“可被承认的学习成果” → 学分",
    "mnemonic": "大学生每月收到银行短信“您的 credit 额度已提升”——银行敢先把钱交给你，是因为你每次都按时还；cred(信) 先行，钱在后面追",
    "examples": [
      {
        "en": "After two years of paying every bill on time, she qualified for a much larger credit limit.",
        "zh": "连续两年按时还清每笔账单后，她获得了高得多的信贷额度。"
      }
    ],
    "collocations": [
      "build up credit",
      "credit limit",
      "store credit"
    ],
    "synonyms": [
      "credit line",
      "borrowing power",
      "financial trust"
    ],
    "antonyms": [
      "debt",
      "default"
    ],
    "cognates": [
      "credible",
      "credence",
      "credulous",
      "incredible"
    ],
    "irregularities": [
      "root-teaching-required：credit 是 cred「相信」根 B2 入口——cred-(被相信) + -it(状态) 把“信用”还原成“先被相信、后兑付”，学生由此抓住“银行凭什么敢先把钱给你”这条根，再进 credible(能被相信的) / incredible(不能被相信的) 就有共同抓手。",
      "多义与词性：credit 名词有“信用、学分、贷方余额”三常用义，三者共用“可被承认、可被兑付的信任”；作动词时意为“记入贷方、把…归功于”（credit the success to her team），本台账取名词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'credit'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ḱerd-|*dʰeh₁-}}\nBorrowed from {{bor|en|frm|crédit||belief, trust}}, from {{der|en|la|crēditum||a loan, credit}}, neuter of {{m|la|crēditus}}, past participle of {{m|la|crēdere||to believe}}. The verb is from the noun. {{doublet|en|shraddha}}, {{m|en|creed}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/credit",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "credible",
    "surface": "credible",
    "ipa": {
      "uk": "/ˈkɹɛdəbl̩/",
      "us": "/ˈkɹɛdəbl̩/"
    },
    "pos": "adj",
    "rootIds": [
      "cred"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "可信的，可靠的",
    "decomposition": [
      {
        "form": "cred",
        "lemma": "credo / creditus",
        "type": "root",
        "lang": "latin",
        "coreImage": "相信·信赖"
      },
      {
        "form": "ible",
        "lemma": "-ibilis（能被…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能被…的"
      }
    ],
    "morphemeGloss": "cred-(相信) + -ible(能被…的)：能被人相信的 → 可信的、可靠的（多修饰证据、说法、人）",
    "mnemonic": "记者拿到匿名爆料，先问一句“这人的话能信吗”：能被 cred(相信) 的才发稿，不能的直接进回收站——credible 就是这道发稿闸门",
    "examples": [
      {
        "en": "The witness was the only credible source who could confirm the date of the meeting.",
        "zh": "这名证人是唯一能证实会议日期的可靠来源。"
      }
    ],
    "collocations": [
      "a credible witness",
      "credible evidence",
      "a credible explanation"
    ],
    "synonyms": [
      "believable",
      "trustworthy",
      "plausible"
    ],
    "antonyms": [
      "implausible",
      "dubious"
    ],
    "cognates": [
      "credit",
      "credence",
      "credulous",
      "incredible"
    ],
    "irregularities": [
      "root-teaching-required：credible 是 cred 根 C1 形容词锚点——cred(相信) + -ible(能被…的) 即“能被相信的”，与 credulous(太容易去相信的，贬) 一褒一贬构成同根对照，是讲清“相信的方向”的最省力入口。",
      "词义边界：credible 描述证据、说法、人“值得相信”，方向是“别人信它”；不要与 credulous(主动去信、且信得太快) 混用，两者只差一个后缀，语义方向相反。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'credible'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ḱerd-|*dʰeh₁-}}\nFrom {{inh|en|enm|credible}}, borrowed from {{der|en|frm|credible}}, from {{der|en|la|crēdibilis||worthy of belief}}, from {{m|la|crēdō||believe}}; see [[credit]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/credible",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "credence",
    "surface": "credence",
    "ipa": {
      "uk": "/ˈkɹiː.dəns/",
      "us": "/ˈkɹi.dəns/"
    },
    "pos": "n",
    "rootIds": [
      "cred"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "（书面）信任；采信",
    "decomposition": [
      {
        "form": "cred",
        "lemma": "credo / creditus",
        "type": "root",
        "lang": "latin",
        "coreImage": "相信·信赖"
      },
      {
        "form": "ence",
        "lemma": "-entia（状态名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "处于…的状态"
      }
    ],
    "morphemeGloss": "cred-(相信) + -ence(状态)：相信这一状态 → （书面语）信任、采信；give / lend credence to = 让某种说法被采信",
    "mnemonic": "学术会议上，教授把陶片纹样比对表摊开，全场对“此城曾与埃及通商”的说法才第一次有了 credence——信任不是喊出来的，是证据摆出来之后给出去的",
    "examples": [
      {
        "en": "The fossil evidence lent credence to the theory that birds evolved from small theropods.",
        "zh": "这批化石证据让“鸟类由小型兽脚类恐龙演化而来”的理论多了几分可信度。"
      }
    ],
    "collocations": [
      "give credence to",
      "lend credence to",
      "lack credence"
    ],
    "synonyms": [
      "credibility",
      "belief",
      "trust"
    ],
    "cognates": [
      "credit",
      "credible",
      "credulous",
      "incredible"
    ],
    "irregularities": [
      "书面语与搭配：credence 几乎只活在 give / lend credence to 与 lack credence 两个框架里，口语更常说 add weight to 或 make people believe；它指“说法被采信的状态”，不指钱包里的信用，与 credit 的金融义严格分开。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'credence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ḱerd-|*dʰeh₁-}}\nFrom {{inh|en|enm|credence}}, from {{der|en|fro|credence}}, from {{der|en|la-med|crēdentia||belief, faith}}, from {{der|en|la|crēdēns}}, present active participle of {{m|la|crēdō||loan, confide in, trust, believe}}. Compare {{cog|fr|croyance}}, {{cog|fr|créance}}, {{cog|it|credenza}}, {{cog|pt|crença}}, {{cog|ro|credință}}, {{cog|es|creencia}}. {{doublet|en|credenza}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/credence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "credulous",
    "surface": "credulous",
    "ipa": {
      "uk": "/ˈkɹɛd͡ʒələs/",
      "us": "/ˈkɹɛdjələs/"
    },
    "pos": "adj",
    "rootIds": [
      "cred"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "轻信的，易上当的（贬）",
    "decomposition": [
      {
        "form": "cred",
        "lemma": "credo / creditus",
        "type": "root",
        "lang": "latin",
        "coreImage": "相信·信赖"
      },
      {
        "form": "ulous",
        "lemma": "-ulus + -ōsus（倾向于…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "倾向于…的"
      }
    ],
    "morphemeGloss": "cred-(相信) + -ulous(倾向于…的)：总是倾向于去相信的 → 轻信的、易上当的（贬义，指不加辨别地信）",
    "mnemonic": "诈骗短信里那句“恭喜您中奖”专发给 credulous 的人——他们不是不聪明，只是太愿意相信好消息先砸中自己",
    "examples": [
      {
        "en": "The con artist emailed only the most credulous subscribers, promising returns no bank could match.",
        "zh": "骗子只给最轻信的订阅者发邮件，许诺的回报高得没有哪家银行给得出。"
      }
    ],
    "collocations": [
      "credulous investors",
      "a credulous audience",
      "credulous about claims"
    ],
    "synonyms": [
      "gullible",
      "naive",
      "over-trusting"
    ],
    "antonyms": [
      "sceptical",
      "wary",
      "doubtful"
    ],
    "cognates": [
      "credit",
      "credible",
      "credence",
      "incredible"
    ],
    "irregularities": [
      "词义方向与词性：credulous 是“主动去相信、且信得太快”，通常修饰人，带明显贬义；credible 是“能被人相信”，修饰证据与说法，中性偏褒。二者只差一个后缀，方向相反，是本根最需要对比教学的一对。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'credulous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ḱerd-|*dʰeh₁-}}\nOriginated in 1576, borrowed from {{bor|en|la|crēdulus||that easily believes a thing, credulous}}, from {{m|la|crēdō||I believe}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/credulous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "incredible",
    "surface": "incredible",
    "ipa": {
      "uk": "/ɪŋˈkɹɛdɪbəl/",
      "us": "/ɪn-/"
    },
    "pos": "adj",
    "rootIds": [
      "cred"
    ],
    "cefr": "B2",
    "frequencyRank": 2000,
    "difficulty": 1,
    "gloss": "难以置信的；极好的，了不起的",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-（否定）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "不·否定"
      },
      {
        "form": "cred",
        "lemma": "credo / creditus",
        "type": "root",
        "lang": "latin",
        "coreImage": "相信·信赖"
      },
      {
        "form": "ible",
        "lemma": "-ibilis（能被…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能被…的"
      }
    ],
    "morphemeGloss": "in-(不) + cred(相信) + -ible(能被…的)：不能被人相信的 → 难以置信的；口语中由“好到不敢信”转为“极好的，了不起的”",
    "mnemonic": "跳水选手入水几乎不溅水花，全场第一反应是“我没法相信刚才那一跳”——incredible 既是“不信”，也是“太棒了”",
    "examples": [
      {
        "en": "The climbers reached the summit in a blizzard, an incredible feat no one in the valley had expected.",
        "zh": "登山者在暴风雪中登顶，这一惊人壮举是山谷里任何人都没料到的。"
      }
    ],
    "collocations": [
      "incredible speed",
      "an incredible story",
      "simply incredible"
    ],
    "synonyms": [
      "unbelievable",
      "amazing",
      "astonishing"
    ],
    "antonyms": [
      "ordinary",
      "expected"
    ],
    "cognates": [
      "credit",
      "credible",
      "credence",
      "credulous"
    ],
    "irregularities": [
      "root-teaching-required：incredible 是 cred 根 B2 教学入口——in-(不) + cred(相信) + -ible(能被…的) 把“难以置信”与“极好”讲成同一件事：好到让人不敢信；学生由此同时拿下否定前缀 in- 与 cred 根，再进 credible 就只剩一个 in- 的差别。",
      "否定前缀 in-：此处 in- 读 /ɪn/，纯否定且不改变重音；与 incredible 构成最小对照的是 credible，板书时并排写 in-credible / credible 强化“加一个否定头”这一构词动作。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'incredible'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ḱerd-|*dʰeh₁-}}\n{{etymon|en|:inh|enm:incredible<ety:der<la:incrēdibilis>>|tree=1}}\nFrom {{inh|en|enm|incredible}}, from {{der|en|la|incrēdibilis||that cannot be believed}}, from {{m|la|in-||not}} + {{m|la|crēdibilis||worthy of belief}}, from {{m|la|crēdō||believe}}, equivalent to {{af|en|in-|credible}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/incredible",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cantata",
    "surface": "cantata",
    "ipa": {
      "uk": "/kənˈtɑːtə/",
      "us": "/kənˈtɑːtə/"
    },
    "pos": "n",
    "rootIds": [
      "can"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 2,
    "gloss": "康塔塔，声乐套曲",
    "decomposition": [
      {
        "form": "cant",
        "lemma": "cano / cantus",
        "type": "root",
        "lang": "latin",
        "coreImage": "高歌·鸣唱"
      },
      {
        "form": "ata",
        "lemma": "-ata（意大利语动作名词尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "被做出来的一部作品"
      }
    ],
    "morphemeGloss": "cant-(唱) + -ata(意大利语动作名词尾)：被唱出来的一部完整作品 → 康塔塔（含独唱、合唱与乐队的声乐曲）",
    "mnemonic": "教堂周日演出的节目单上，Cantata 那一栏全是唱的——cant(唱) + ata(作品)，和 sonata(奏鸣曲，靠乐器响的) 一字之差：一个用人声，一个用琴弦",
    "examples": [
      {
        "en": "The choir rehearsed a festive cantata for Sunday, with two soloists and a small string ensemble.",
        "zh": "合唱团为周日排练了一首欢快的康塔塔，由两名独唱和一支小型弦乐团伴奏。"
      }
    ],
    "collocations": [
      "a choral cantata",
      "a Bach cantata",
      "perform a cantata"
    ],
    "synonyms": [
      "choral work",
      "vocal composition"
    ],
    "cognates": [
      "incantation",
      "recant",
      "canto",
      "canticle"
    ],
    "irregularities": [
      "意大利语借词与对照：cantata 字面“被唱出来的（作品）”，与 sonata（被奏响的）相对；演唱编制常含独唱、合唱与乐队，篇幅小于歌剧，是巴洛克教堂音乐的常见体裁。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cantata'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|it|cantata}}. {{doublet|en|chanty}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cantata",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "incantation",
    "surface": "incantation",
    "ipa": {
      "uk": "/ɪnkænˈteɪʃən/",
      "us": "/ɪnkænˈteɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "can"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 2,
    "gloss": "咒语，符咒（有节奏的念诵）",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-（对着、向内）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "对着·施加于"
      },
      {
        "form": "cant",
        "lemma": "cano / cantus",
        "type": "root",
        "lang": "latin",
        "coreImage": "高歌·鸣唱"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（行为名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为或其结果"
      }
    ],
    "morphemeGloss": "in-(对着) + cant(唱) + -ation(行为名词)：对着某物有节奏地唱念 → 咒语，符咒",
    "mnemonic": "女巫围着药锅低声哼一段有韵律的话——那串 cant(唱) 出来、专对着锅里“施法”的声音，就是 incantation；魔法世界里的咒语，本职都是唱歌",
    "examples": [
      {
        "en": "Before opening the sealed jar, she recited an incantation her grandmother had taught her.",
        "zh": "打开那只封死的罐子之前，她念了一遍祖母教给她的咒语。"
      }
    ],
    "collocations": [
      "mutter an incantation",
      "chant an incantation",
      "a magic incantation"
    ],
    "synonyms": [
      "spell",
      "charm",
      "conjuration"
    ],
    "cognates": [
      "cantata",
      "recant",
      "canto",
      "canticle"
    ],
    "irregularities": [
      "搭配与语域：incantation 作可数名词，常与 chant / mutter / recite 连用，强调固定节奏与韵律；与普通 words 的区别在于，念诵者相信它能改变现实，多见于神话、奇幻与民俗叙述。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'incantation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*keh₂n-}}\nFrom {{inh|en|enm|incantacioun}}, from {{der|en|fro|incantation}}, from {{der|en|la|incantatio}}. More at {{m|en|enchant}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/incantation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "recant",
    "surface": "recant",
    "ipa": {
      "uk": "/ɹəˈkænt/",
      "us": "/ɹəˈkænt/"
    },
    "pos": "v",
    "rootIds": [
      "can"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "公开撤回（言论、信仰）；放弃",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（回、向后）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回·向后"
      },
      {
        "form": "cant",
        "lemma": "cano / cantus",
        "type": "root",
        "lang": "latin",
        "coreImage": "高歌·鸣唱"
      }
    ],
    "morphemeGloss": "re-(回) + cant(唱)：把唱出去的话再唱回来 → 公开撤回先前的言论或信仰",
    "mnemonic": "法庭上话一出口就后悔，于是 re(回) + cant(唱)：把刚才那句“我看见了”原样唱回去——说出去的话被唱回头，就是 recant",
    "examples": [
      {
        "en": "Faced with contradictory evidence, the historian chose to recant the claim in his next lecture.",
        "zh": "面对相互矛盾的证据，这位历史学家决定在下一次讲座中撤回那个说法。"
      }
    ],
    "collocations": [
      "recant a statement",
      "recant under pressure",
      "refuse to recant"
    ],
    "synonyms": [
      "retract",
      "withdraw",
      "take back"
    ],
    "antonyms": [
      "affirm",
      "maintain"
    ],
    "cognates": [
      "cantata",
      "incantation",
      "canto",
      "canticle"
    ],
    "irregularities": [
      "正式动词与宾语：recant 的宾语通常是 statement / belief / confession；宗教史语境指公开放弃被指为异端的信仰，新闻语境指收回先前言论，均含“当众改口”这一正式性。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'recant'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*keh₂n-}}\nFirst attested in 1535, from {{bor|en|la|recanto|recantare|t=to sing back, reecho, sing again, repeat in singing, recant, recall, revoke, charm back or away}}, from {{m|la|re-||back}} + {{m|la|canto||to chant, to sing}}, frequentative of {{m|la|cano}}.<br>\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|ambitransitive}} To [[withdraw]] or [[repudiate]] a statement or opinion formerly expressed, especially formally and publicly.\n#: {{syn|en|abjure|disavow|disown|recall|retract|revoke|take back|unsay|withcall|Thesaurus:recant}}\n#: {{ux|en|Convince me that I am wrong, and I will '''recant'''.}}\n#* {{RQ:Milton Paradise Lost|book=4|passage=How soon {{...}} ease would '''recant''' / Vows made in pain, as violent and void!|year=1873}}\n#* {{RQ:en:New York Times|date=2020-09-06|title=Joe Biden’s China Journey|url=https://www.nytimes.com/2020/09/06/us/politics/biden-china.html|passage=But as Mr. Trump denounces what he describes as failures by the Washington establishment on China, Mr. Biden, an avatar of that establishment, is not '''recanting''' his past enthusiasm for engagement.|archiveurl=https://web.archive.org/web/20260216034649/https://www.nytimes.com/2020/09/06/us/politics/biden-china.html|archivedate=16 February 2026}}\n\n=====Derived terms=====\n{{col|en|recantable|unrecanted|recantingly}}\n\n=====Related terms=====\n* {{l|en|recantation}}\n* {{l|en|recanter}}\n\n=====Translations=====\n{{trans-top|to withdraw or repudiate formally and publicly}}\n* Bulgarian: {{t|bg|отричам се}}, {{t|bg|отмятам се}}\n* Chinese:\n*: Mandarin: {{t+|cmn|撤回|tr=chèhuí}}\n* Czech: {{t+|cs|odvolat}}\n* Dutch: {{t+|nl|intrekken}}, {{t+|nl|terugtrekken}}\n* Finnish: {{t|fi|vetää takaisin}}, {{t|fi|perua puheensa}}; {{t|fi|[[muuttaa]] [[lausunto|lausuntoaan]]}} {{qualifier|in court}}\n* French: {{t+|fr|rétracter}}, {{t+|fr|se rétracter}}, {{t+|fr|retirer}}\n* German: {{t+|de|zurücknehmen}}, {{t+|de|zurückziehen}}, {{t+|de|widerrufen}}\n* Greek: {{t+|el|αποκηρύσσω}}, {{t+|el|αναιρώ}}, {{t+|el|παλινωδώ}}\n* Icelandic: {{t|is|taka aftur}}, {{t|is|draga til baka}}\n* Māori: {{t|mi|whakakore}}\n* Norwegian:\n*: Bokmål: {{t|nb|dementere}}\n* Russian: {{t+|ru|отрека́ться}}\n* Serbo-Croatian: {{t+|sh|opozvati}}, {{t+|sh|poreći}}\n* Spanish: {{t+|es|retractarse}}\n* Thai: {{t+|th|กลับคำ|tr=glàp-kam}}, {{t+|th|คืนคำ|tr=kʉʉn-kam}}, {{t|th|ถอนคำ|tr=tɔ̌ɔn-kam}}, {{t|th|ถอนคำพูด|tr=tɔ̌ɔn-kam-pûut}}\n{{trans-bottom}}\n\n=====See also=====\n* {{l|en|contradict}}\n* {{l|en|recall}}\n* {{l|en|revoke}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/recant",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canto",
    "surface": "canto",
    "ipa": {
      "uk": "/ˈkæntəʊ/",
      "us": "/ˈkæntoʊ/"
    },
    "pos": "n",
    "rootIds": [
      "can"
    ],
    "cefr": "C2",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "（长诗的）章，歌",
    "decomposition": [
      {
        "form": "cant",
        "lemma": "cano / cantus",
        "type": "root",
        "lang": "latin",
        "coreImage": "高歌·鸣唱"
      },
      {
        "form": "o",
        "lemma": "-o（意大利语名词尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "可唱诵的一段"
      }
    ],
    "morphemeGloss": "cant-(唱) + -o(意大利语名词尾)：长诗中可以唱诵的一段 → （长诗的）章，歌",
    "mnemonic": "《神曲》每一段的开头都写着“唱”：但丁把诗分成三部、上百个 canto——cant(唱) + o(段)，一部长诗里能唱出来的一章，就是一 canto",
    "examples": [
      {
        "en": "The scholar devoted an entire seminar to the opening canto of Dante’s Inferno.",
        "zh": "这位学者用了一整节研讨课来讲但丁《地狱篇》的开篇一歌。"
      }
    ],
    "collocations": [
      "the opening canto",
      "each canto of the poem",
      "canto twelve"
    ],
    "synonyms": [
      "chapter",
      "book",
      "section"
    ],
    "cognates": [
      "cantata",
      "incantation",
      "recant",
      "canticle"
    ],
    "irregularities": [
      "文学术语与复数：canto 特指长篇叙事诗的分章（但丁《神曲》、拜伦《唐璜》），不是普通 chapter；复数写作 cantos 或沿用意大利语 canti 两种形式并存。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canto'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|it|canto|t=song}}. {{doublet|en|chant}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/canto",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canticle",
    "surface": "canticle",
    "ipa": {
      "uk": "/ˈkæntɪkəl/",
      "us": "/ˈkæntɪkəl/"
    },
    "pos": "n",
    "rootIds": [
      "can"
    ],
    "cefr": "C2",
    "frequencyRank": 65000,
    "difficulty": 3,
    "gloss": "圣歌，赞美歌",
    "decomposition": [
      {
        "form": "cant",
        "lemma": "cano / cantus",
        "type": "root",
        "lang": "latin",
        "coreImage": "高歌·鸣唱"
      },
      {
        "form": "icle",
        "lemma": "-culus（指小后缀）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "短小的"
      }
    ],
    "morphemeGloss": "cant-(唱) + -icle(指小)：短小的唱诵 → 圣歌，赞美歌（礼拜中唱的短歌）",
    "mnemonic": "教堂里没有乐器，会众清唱一首古老的小歌——cant(唱) + -icle(小)，短到人人会背、张口就来的那几行，就是 canticle",
    "examples": [
      {
        "en": "The nuns rose at dawn to sing an ancient canticle of praise in the quiet chapel.",
        "zh": "修女们黎明起身，在安静的小教堂里唱起一首古老的赞美圣歌。"
      }
    ],
    "collocations": [
      "sing a canticle",
      "an ancient canticle",
      "the Canticle of Canticles"
    ],
    "synonyms": [
      "hymn",
      "psalm",
      "chant"
    ],
    "cognates": [
      "cantata",
      "incantation",
      "recant",
      "canto"
    ],
    "irregularities": [
      "文体与体量：canticle 指礼拜仪式中的短赞美歌，多出自《诗篇》或《雅歌》；比 cantata 短得多，通常无乐队编制，靠会众齐唱，是“小称后缀”在词义上留下体量提示的实例。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canticle'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|canticulum}}, diminutive of {{m|la|cantus||song}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/canticle",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canine",
    "surface": "canine",
    "ipa": {
      "uk": "/ˈkeɪnaɪn/",
      "us": "/ˈkænaɪn/"
    },
    "pos": "adj",
    "rootIds": [
      "can-dog"
    ],
    "cefr": "C1",
    "frequencyRank": 35000,
    "difficulty": 2,
    "gloss": "犬的；犬科的；似犬的",
    "decomposition": [
      {
        "form": "can",
        "lemma": "canis",
        "type": "root",
        "lang": "latin",
        "coreImage": "犬·忠犬"
      },
      {
        "form": "ine",
        "lemma": "-īnus（属于…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "can-(犬) + -ine(属于…的)：属于犬的 → 犬的、犬科的；形状似犬牙的 → canine teeth 犬齿",
    "mnemonic": "宠物医院挂号单上有一栏 species，写 dog 太口语，写 canine 才专业——can(犬) + ine(属于)，犬科专用的形容词",
    "examples": [
      {
        "en": "The shelter vaccinates every canine resident before it is put up for adoption.",
        "zh": "收容所在每只犬科住客被送出领养之前，都会先给它接种疫苗。"
      }
    ],
    "collocations": [
      "canine behaviour",
      "canine teeth",
      "a canine vaccine"
    ],
    "synonyms": [
      "doglike",
      "of dogs",
      "canid"
    ],
    "antonyms": [
      "feline"
    ],
    "cognates": [
      "canary",
      "canicule",
      "canid",
      "canaille"
    ],
    "irregularities": [
      "词义扩展与词性：canine 本义“犬的”，解剖学中 canine teeth 指犬齿（尖牙，因形似犬牙得名）；作名词时 canine 可泛指犬科动物或指一颗犬齿，本台账取形容词“犬的、犬科的”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canine'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|canīnus||of [[dogs]], [[doglike]], [[dogtooth]]}}, from {{m|la|canis||[[dog]]}}. Compare {{cog|fr|canin}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/canine",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canary",
    "surface": "canary",
    "ipa": {
      "uk": "/kəˈnɛəɹi/",
      "us": "/kəˈnɛːɹɪj/"
    },
    "pos": "n",
    "rootIds": [
      "can-dog"
    ],
    "cefr": "B2",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "金丝雀",
    "decomposition": [
      {
        "form": "can",
        "lemma": "canis",
        "type": "root",
        "lang": "latin",
        "coreImage": "犬·忠犬"
      },
      {
        "form": "ary",
        "lemma": "-āriae / -y（来自…之地）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "来自某地的事物"
      }
    ],
    "morphemeGloss": "can-(犬) + -ary(来自…之地)：来自“多犬之岛”的鸟 → 金丝雀（加那利群岛拉丁名 Canariae insulae“多犬之岛”，岛上的鸟遂称 canary）",
    "mnemonic": "金丝雀为什么和狗有关？加那利群岛的古名是 Canariae insulae“狗很多的岛”——can(犬) 有了地名，地名又给了鸟名；矿工再把它带下井，canary 从此是替人试毒的预警员",
    "examples": [
      {
        "en": "Miners once carried a canary into the shaft, and its silence warned them of deadly gas.",
        "zh": "矿工过去会把一只金丝雀带进坑道，鸟一安静，就说明瓦斯正在积聚。"
      }
    ],
    "collocations": [
      "sing like a canary",
      "a canary in the coal mine",
      "a pet canary"
    ],
    "synonyms": [
      "serin",
      "cage bird"
    ],
    "cognates": [
      "canine",
      "canicule",
      "canid",
      "canaille"
    ],
    "irregularities": [
      "root-teaching-required：canary 是 canis「犬」根 B2 教学入口——金丝雀与狗看似无关，词源链 Canariae insulae（“多犬之岛”）→ Canary Islands → canary 却把群岛名与 can(犬) 直接连起来；学生一旦记住“加那利＝犬岛”，canis 根就有了第一个 B2 锚点。",
      "习语与比喻：sing like a canary 指“告密、招供”（借笼中鸟引吭之意），a canary in the coal mine 比喻“早期预警指标”；两个习语都建立在金丝雀鸣叫与警觉的特性上。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|canarie}}, from {{der|en|es|canario}}, from the {{der|en|la|Canariae insulae||[[Canary Islands]]}} ({{m+|es|Islas Canarias}}); from the largest island {{m|la|Insula Canaria||Dog Island\" or \"Canine Island}}, named for its dogs, from {{m|la|canārius||canine}}, from {{m|la|canis||dog}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/canary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canicule",
    "surface": "canicule",
    "ipa": {
      "uk": "/ˈkanɪkjuːl/",
      "us": "/ˈkanɪkjuːl/"
    },
    "pos": "n",
    "rootIds": [
      "can-dog"
    ],
    "cefr": "C2",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "伏天，酷暑期",
    "decomposition": [
      {
        "form": "cani",
        "lemma": "canis",
        "type": "root",
        "lang": "latin",
        "coreImage": "犬·忠犬（此处指大犬座）"
      },
      {
        "form": "cule",
        "lemma": "-culus（指小后缀）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "指小"
      }
    ],
    "morphemeGloss": "cani-(犬，指大犬座 Sirius“狗星”) + -cule(指小，canicula“小犬”)：小犬星座偕日升起的时段 → 伏天，一年中最热的日子",
    "mnemonic": "夏夜天边升起大犬座 Sirius，老农说“狗星出来了，天要烤人了”——cani(犬座) + -cule(小)，那几天就是 canicule，中文的“三伏天”",
    "examples": [
      {
        "en": "Offices close for two weeks in August when the canicule turns the city into an oven.",
        "zh": "八月的伏天把城市变成烤炉，办公室会连着关上两个星期。"
      }
    ],
    "collocations": [
      "the August canicule",
      "endure the canicule",
      "a canicule warning"
    ],
    "synonyms": [
      "dog days",
      "heat wave"
    ],
    "cognates": [
      "canine",
      "canary",
      "canid",
      "canaille"
    ],
    "irregularities": [
      "词源链：canicule 源自拉丁 canicula“小犬”，是 canis 的指小形式，本指天狼星 Sirius（Dog Star“狗星”）偕日升的时节；古罗马人以狗星升起为一年最热的开端，故该词由星象转指“伏天”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canicule'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|fr|canicule}}, from {{der|en|la|-}}. {{doublet|en|chenille}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/canicule",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canid",
    "surface": "canid",
    "ipa": {
      "uk": "/ˈkeɪnəd/",
      "us": "/ˈkænəd/"
    },
    "pos": "n",
    "rootIds": [
      "can-dog"
    ],
    "cefr": "C2",
    "frequencyRank": 75000,
    "difficulty": 3,
    "gloss": "犬科动物",
    "decomposition": [
      {
        "form": "can",
        "lemma": "canis",
        "type": "root",
        "lang": "latin",
        "coreImage": "犬·忠犬"
      },
      {
        "form": "id",
        "lemma": "-id（…科成员）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "科属中的一员"
      }
    ],
    "morphemeGloss": "can-(犬) + -id(科属成员)：犬科（Canidae）的一员 → 犬科动物（狗、狼、狐、豺等）",
    "mnemonic": "动物园解说牌上写着 canid，下面才列出 dog / wolf / fox——can(犬) + id(科的成员)，凡是“长得像狗的”，都挂在这一行",
    "examples": [
      {
        "en": "The fox, a highly adaptable canid, now hunts both forest mice and city scraps.",
        "zh": "狐狸是一种适应力极强的犬科动物，如今既捕食林间田鼠，也翻找城市里的残羹。"
      }
    ],
    "collocations": [
      "a wild canid",
      "canid species",
      "a small canid"
    ],
    "synonyms": [
      "canine",
      "dog relative"
    ],
    "cognates": [
      "canine",
      "canary",
      "canicule",
      "canaille"
    ],
    "irregularities": [
      "术语分工：canid 是动物分类学名词，指犬科（Canidae）成员；canine 既可作形容词“犬的”也可泛指犬科动物，canid 则几乎只出现在分类学与科普文本中，精确度更高、日常使用更少。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBy {{glossary|surface analysis}}, an [[appellativization]] from {{m|mul|Canidae|Canid(ae)}} minus {{m|en|-ae}} (a pattern that recurs with many {{m|mul|-idae}} names).",
      "sourceUrl": "https://en.wiktionary.org/wiki/canid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canaille",
    "surface": "canaille",
    "ipa": {
      "uk": "/kəˈnaɪ/",
      "us": "/kəˈneɪl/"
    },
    "pos": "n",
    "rootIds": [
      "can-dog"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "暴民，下层人（贬）",
    "decomposition": [
      {
        "form": "can",
        "lemma": "canis",
        "type": "root",
        "lang": "latin",
        "coreImage": "犬·忠犬"
      },
      {
        "form": "aille",
        "lemma": "-aille（法语集合名词尾）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "一群…的人"
      }
    ],
    "morphemeGloss": "can-(犬) + -aille(法语集合后缀，一群…)：被蔑视为“狗一样”的人群 → 暴民，下层民众（贬义，法语 canaille 借词）",
    "mnemonic": "贵族关窗骂街上的“狗东西”，法语把这群人叫 canaille——can(犬) + -aille(一群)，字面“一群狗”，词典释义“暴民”",
    "examples": [
      {
        "en": "The royalist pamphlet dismissed the marchers as canaille who understood nothing of policy.",
        "zh": "那份保皇派小册子把游行者贬作一伙什么都不懂的暴民。"
      }
    ],
    "collocations": [
      "the Parisian canaille",
      "a mob of canaille",
      "despise the canaille"
    ],
    "synonyms": [
      "rabble",
      "mob",
      "riffraff"
    ],
    "antonyms": [
      "aristocracy",
      "elite"
    ],
    "cognates": [
      "canine",
      "canary",
      "canicule",
      "canid"
    ],
    "irregularities": [
      "语体与态度：canaille 是法语借词，字面“一群狗”，用于指“暴民、下层人”，带明显的阶层蔑视；现代英语极少使用，只见于历史叙述或刻意居高临下的文字，教学必须标明贬义与冒犯性。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canaille'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|frm:canaille<ety:bor<it:canaglia<ety:inh<la-vul:*canālia<ety:der<la:canis>>>>>>|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/canaille",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cane",
    "surface": "cane",
    "ipa": {
      "uk": "/keɪn/",
      "us": "/keɪn/"
    },
    "pos": "n",
    "rootIds": [
      "can-reed"
    ],
    "cefr": "B2",
    "frequencyRank": 22000,
    "difficulty": 1,
    "gloss": "手杖；甘蔗；藤条",
    "decomposition": [
      {
        "form": "can",
        "lemma": "κάννα / κανών",
        "type": "root",
        "lang": "greek",
        "coreImage": "芦苇·管"
      },
      {
        "form": "e",
        "lemma": "-a / -e（词尾元音）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "名词词尾"
      }
    ],
    "morphemeGloss": "can-(芦苇、管，一根中空的直杆) + -e(词尾)：芦苇般直而中空的杆 → 手杖；茎秆可榨糖的植物 → 甘蔗；柔韧的杆 → 藤条",
    "mnemonic": "甘蔗和手杖看起来风马牛不相及，共同点是“一根直杆子”——can(芦苇杆) + e：手里拄的是 cane，嘴里咬的也是 cane",
    "examples": [
      {
        "en": "He cut a length of hazel and whittled it into a walking cane for his grandmother.",
        "zh": "他砍下一段榛木，削成一根手杖送给祖母。"
      }
    ],
    "collocations": [
      "a walking cane",
      "sugar cane",
      "a cane chair"
    ],
    "synonyms": [
      "walking stick",
      "reed stalk",
      "sugarcane"
    ],
    "cognates": [
      "canon",
      "canister",
      "cannon",
      "canna"
    ],
    "irregularities": [
      "root-teaching-required：cane 是 κάννα/κανών「芦苇·管」根 B2 入口——手杖与甘蔗看似无关，共用“一根中空直杆”这一核心意象，学生由此抓住 can=杆子，再进 canon(芦苇做的直尺→准则) 就有了共同抓手；与 can(鸣唱)/canis(犬) 同形异源，严禁混讲。",
      "多义与可数性：cane 三个常用义（手杖、甘蔗、藤条）都指向同一意象；指甘蔗时为不可数名词（sugar cane），指手杖或藤条时为可数名词，本台账取名词主用义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cane'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:cane<id:stem>|id=grass|tree=1}}\nFrom {{inh|en|enm|cane}}, {{m|enm|canne}}, from {{der|en|fro|cane|t=sugar cane}}, from {{der|en|la|canna|t=reed}}, from {{der|en|grc|κάννα}}, from {{der|en|akk|qanûm|𒄀|t=reed|tr=qanû}}. {{doublet|en|canna|kaneh}}. Related to {{m|en|channel}} and {{m|en|canal}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cane",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canon",
    "surface": "canon",
    "ipa": {
      "uk": "/ˈkæn.ən/",
      "us": "/ˈkæn.ən/"
    },
    "pos": "n",
    "rootIds": [
      "can-reed"
    ],
    "cefr": "B2",
    "frequencyRank": 28000,
    "difficulty": 2,
    "gloss": "准则，规范；正典",
    "decomposition": [
      {
        "form": "can",
        "lemma": "κάννα / κανών",
        "type": "root",
        "lang": "greek",
        "coreImage": "芦苇·管"
      },
      {
        "form": "on",
        "lemma": "-ων（希腊语名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "名词词尾"
      }
    ],
    "morphemeGloss": "can-(芦苇做的直尺，κανών 本义“直尺”) + -on(名词尾)：用来比直的尺 → 引申为衡量一切的标准 → 准则、规范；被公认为标准的作品集合 → 正典",
    "mnemonic": "古希腊木匠拿一根直芦苇当尺子量木头，κανών 本义“直尺”；后来不量木头、改量规矩——canon 就是“那把人人都得照着比的尺”",
    "examples": [
      {
        "en": "Medieval scholars spent centuries arguing over which gospels belonged in the biblical canon.",
        "zh": "中世纪学者花了几个世纪争论哪些福音书应当列入《圣经》正典。"
      }
    ],
    "collocations": [
      "the literary canon",
      "a moral canon",
      "the biblical canon"
    ],
    "synonyms": [
      "standard",
      "rule",
      "accepted body of works"
    ],
    "cognates": [
      "cane",
      "canister",
      "cannon",
      "canna"
    ],
    "irregularities": [
      "root-teaching-required：canon 是 κανών「芦苇·管」根 B2 核心隐喻锚点——“芦苇做的直尺 → 准则 → 正典”这条链把一根中空草杆变成文化标准，学生一旦记住“canon 是那把尺”，希腊词根的隐喻力就立住了；与 can(鸣唱)/canis(犬) 同形异源，严禁混列 cognates。",
      "一词多义与专名：canon 既指规范、正典（the literary canon），也指教规（canon law）与教会咏祷教士（a cathedral canon）；作专有名词 Canon 是相机品牌，与词根本义无关。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{inh|en|enm|canoun}}, from {{der|en|fro|canon}} and {{inh|en|ang|canon}}, both from {{der|en|la|canōn}}, from {{der|en|grc|κανών||measuring rod, standard}}, akin to {{m|grc|κάννα||reed}}, from {{der|en|sem|-}} (compare {{cog|he|קָנֶה||reed|tr=qane}} and {{cog|ar|قَنَاة||reed}}). {{doublet|en|qanun}}. See also {{m|en|cane}}, {{m|en|cannon}}, {{m|en|canyon}}, {{m|en|canal}}.\n\n====Pronunciation====\n* {{enPR|kăn'ən}}, {{IPA|en|/ˈkæn.ən/}}\n** {{audio|en|LL-Q1860 (eng)-Vealhurl-canon.wav|a=Southern England}}\n* {{rhymes|en|ænən|s=2}}\n* {{homophones|en|cannon}}\n\n====Noun====\n[[File:Bury St Johns Church 4.JPG|right|thumb|120px|{{l|en|canon|id=bell|Canons}} cast into the top of a bell - used for attaching to a headstock]]\n{{en-noun|~}}\n\n# A generally [[accept]]ed [[principle]]; a [[rule]].\n#: {{ux|en|The trial must proceed according to the '''canons''' of law.}}\n#* {{RQ:Shakespeare Hamlet|I|ii|passage=Or that the Everlasting had not fixed His '''canon''' 'gainst self-slaughter.}}\n## {{anchor|artistic}} A formally [[codify|codified]] set of [[criterion|criteria]] deemed [[mandatory]] for a particular artistic style of [[figurative]] art.\n##: {{co|en|the '''Canon''' of Polykleitos}}\n##* {{quote-journal|en|author=Richard Tobin |title= The Canon of Polykleitos | journal= American Journal of Archaeology |volume= 79 | number= 4 | year= 1975 |pages = 307{{ndash}}321 | doi= 10.2307/503064 | jstor= 503064 |url= https://www.jstor.org/stable/503064 |accessdate= 2 October 2020 |passage=Despite the many advances made by modern scholars towards a clearer comprehension of the theoretical basis of the '''Canon''' of Polykleitos, the results of these studies show an absence of any general agreement upon the practical application of that '''canon''' in works of art.}}\n# {{anchor|literary}} A group of [[literary]] [[work]]s that are generally accepted as [[represent]]ing a [[field]].\n#* {{quote-journal|en|date=2 Feb 92|volume=19|number=28|journal=Gay Community News|page=12|author=Mitzel|title=Clay Shaw, The Quean Network & That Kennedy Killing|text=Russo had been working as a salesman, selling ''Great Books of the Western World'', hawking the '''canon''' to the rubes.}}\n#* {{quote-book|en|year=2015|author=w:William Styron|chapter=w:Irwin Shaw|title=My Generation: Collected Nonfiction|pageurl=https://books.google.com/books?id=KwFwDwAAQBAJ&pg=PA463&dq=%22the+durable+%27%27%27canon%27%27%27+of+American+short+fiction%22&hl=en&newbks=1&newbks_redir=0&sa=X&ved=2ahUKEwick5bT8-XnAhUph-AKHfPeDPkQ6AEwAHoECAEQAg#v=onepage&q=%22the%20durable%20canon%20of%20American%20short%20fiction%22&f=false|page=456\n|passage=the durable '''canon''' of American short fiction}}\n# The works of a [[writer]] that have been accepted as [[authentic]].\n#: {{co|en|the entire Shakespearean '''canon'''}}\n# A [[eucharistic]] [[prayer]], particularly the [[Roman Canon]].\n# A [[religious]] [[law]] or body of law [[decree]]d by the [[church]].\n#: {{ux|en|We must proceed according to '''canon''' law.}}\n# A [[catalogue]] of [[saint]]s acknowledged and [[canonize]]d in the [[Roman Catholic Church]].\n# In monasteries, a book containing the rules of a religious order.\n# A piece of [[music]] in which the same [[melody]] is played by different [[voice]]s, but beginning at different times; a [[round]].\n#: {{ux|en|Pachelbel’s '''''Canon''''' has become very popular.}}\n# {{lb|en|Roman law}} A rent or stipend payable at some regular time, generally annual, e.g., ''canon frumentarius''\n#* {{quote-journal|en|author=Charles P. Sherman|editor=|editors=|title=A Brief History of Imperial Roman Canon Law| journal=California Law Review|location=Berkeley, California| publisher=University of California| date=January 1919| volume=7| issue=2| pages=96–97| pageurl=https://books.google.com/books?id=ctooAAAAYAAJ&pg=PA96&lpg=PA96&dq=canon+frumentarius&source=bl&ots=ZHsZ-P1ZXE&sig=Yd1m9WyonpxCHSwF-A1Rh6BERqw&hl=en&sa=X&ved=2ahUKEwiC9-uNzbPaAhVPs1kKHQipAgEQ6AEwCXoECAMQAQ#v=onepage&q&f=false| passage=The lessees of public lands had to pay a perpetual rent or '''\"canon\"''' at some periodical time.}}\n# {{senseid|en|Q53815}} {{lb|en|chiefly|_|fandom|uncountable}} The officially recognized continuity, events, characters, relationships, etc. of a work of fiction.\n#: {{cot|en|lore#Noun}}\n#: {{ux|en|A spin-off book series revealed the aliens to be originally from Earth, but it's not '''canon'''.}}\n#* {{quote-av|en|year=2014|title={{w|Phineas and Ferb: Star Wars}}\n|passage=Meanwhile, having learned the whereabouts of the Death Star's plans, the rebels send their best platypus agent to obtain them, in hopes of finding a weakness. And none of this is '''canon''', so just relax.}}\n# {{lb|en|cookery}} {{alternative form of|en|cannon||[[roll]]ed and [[fillet]]ed [[loin]] of [[meat]]}}.\n#: {{co|en|a '''canon''' of beef or lamb}}\n# {{lb|en|printing|dated|uncountable}} A [[large]] [[size]] of [[type]] [[formerly]] [[use]]d for [[printing]] the [[church]] canons, [[standardize]]d as 48-[[point]].\n# {{senseid|en|bell}}The part of a [[bell]] by which it is suspended; the [[ear]] or [[shank]] of a bell.<ref>{{R:Knight AMD}}</ref>\n\n=====Synonyms=====\n* {{sense|48-point type}} {{l|en|French canon}}\n\n=====Derived terms=====\n{{col|en|canonistic|canonlike|canonship|canon by contrary motion|enigma canon|enigmatic canon|enigmatical canon|mirror canon|puzzle canon|riddle canon\n|canon law\n|canonic|canon event\n|canonicity\n|canonical\n|canonise,canonize\n|canonisation,canonization\n|canonist\n|canon bit|canon bone|crab canon|minor canon|Morgan's canon|soft canon|deuterocanonical\n|double canon\n|fanon\n|headcanon\n|non-canon\n|noncanonical\n|infinite canon|postcanon|precanon\n|perpetual canon\n|protocanonical\n}}\n\n=====Translations=====\n{{trans-top|generally accepted principle}}\n* Albanian: {{t+|sq|kanun|m}}, {{t+|sq|doke|f}}\n* Bulgarian: {{t+|bg|канон|m}}\n* Catalan: {{t+|ca|cànon|m}}\n* Danish: {{t|da|kanon}}\n* Finnish: {{t+|fi|kirjain}} {{qualifier|context: law}}; {{t+|fi|periaate}}\n* Middle English: {{t|enm|canoun}}\n* Polish: {{t+|pl|kanon|m}}\n{{trans-bottom}}\n\n{{trans-top|group of literary works accepted as representative}}\n* Catalan: {{t+|ca|cànon|m}}\n* Chinese:\n*: Cantonese: {{t|yue|真傳}}\n* Danish: {{t|da|kanon}}\n* Dutch: {{t+|nl|canon|m}}\n* Esperanto: {{t|eo|kanono}}\n* Finnish: {{t+|fi|kaanon}}\n* French: {{t+|fr|canon|m}}\n* Greek: {{t+|el|κανόνας|m}}\n* Hungarian: {{t+|hu|kánon}}\n* Japanese: {{t+|ja|正史|tr=seishi}}\n* Korean: {{t|ko|캐논}}\n* Norwegian: {{t+|no|kanon|m}}\n* Polish: {{t+|pl|kanon|m}}\n* Portuguese: {{t+|pt|cânone|m}}\n* Spanish: {{t+|es|canon|m}}\n{{trans-bottom}}\n\n{{trans-top|works of a writer that have been accepted as authentic}}\n* Chinese:\n*: Mandarin: {{t+|cmn|正史|tr=zhèng shǐ}}\n* Danish: {{t|da|kanon}}\n* Dutch: {{t+|nl|oeuvre|m}}\n* Finnish: {{t|fi|[[kootut]] [[teokset]]}}\n* Greek: {{t|el|αυθεντικά συγγράμματα|n-p}}, {{t+|el|άπαντα|n-p}}\n* Portuguese: {{t+|pt|cânone|m}}\n{{trans-bottom}}\n\n{{trans-top|eucharistic prayer}}\n* Catalan: {{t+|ca|cànon|m}}\n* Dutch: {{t+|nl|canon|m}}\n* Finnish: {{t|fi|ehtoollisrukous}}\n* Greek: {{t+|el|κανών|m}}\n* Irish: {{t|ga|canóin|f}}\n* Manx: {{t|gv|oardagh|m|alt=oardagh (yn erin)}}\n* Polish: {{t+|pl|kanon|m}}\n* Portuguese: {{t+|pt|cânone|m}}\n{{trans-bottom}}\n\n{{trans-top|religious law}}\n* Bulgarian: {{t+|bg|канон|m}}\n* Catalan: {{t+|ca|cànon|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|教規|tr=jiàoguī}}, {{t|cmn|教會法|tr=jiàohuìfǎ}}\n* Danish: {{t|da|kanon}}\n* Dutch: {{t+|nl|canon|m}}\n* Finnish: {{t+|fi|kaanon}}\n* French: {{t+|fr|canon|m}}\n* German: {{t+|de|Kanon|m}}\n* Greek: {{t+|el|κανών|m}}\n* Hungarian: {{t+|hu|kánon}}\n* Indonesian: {{t+|id|kanon}}\n* Italian: {{t+|it|canone|m}}\n* Japanese: {{t|ja|教会法|tr=きょうかいほう, kyōkaihō}}\n* Middle English: {{t|enm|canoun}}\n* Polish: {{t+|pl|kanon|m}}\n* Portuguese: {{t+|pt|cânone|m}}\n* Russian: {{t+|ru|кано́н|m}}, {{t+|ru|пра́вило|n}}\n* Slovak: {{t|sk|kánon|m}}\n* Spanish: {{t+|es|canon|m}}\n{{trans-bottom}}\n\n{{trans-top|catalogue of saints acknowledged and canonized in the Roman Catholic Church}}\n* Danish: {{t|da|kanon}}\n* Finnish: {{t+|fi|kaanon}}, {{t|fi|pyhimysluettelo}}\n* Japanese: {{t|ja|[[聖人]][[録]]|tr=せいじんろく, seijin-roku}}\n{{trans-bottom}}\n\n{{trans-top|in monasteries, a book containing the rules of a religious order}}\n* Catalan: {{t+|ca|cànon|m}}\n* Danish: {{t|da|kanon}}\n* Finnish: {{t+|fi|säännöt|p}}\n{{trans-bottom}}\n\n{{trans-top|piece of music}}\n* Bulgarian: {{t+|bg|канон|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|卡農|tr=kǎnóng}}\n* Czech: {{t|cs|kánon|m}}\n* Danish: {{t|da|kanon}}\n* Dutch: {{t+|nl|canon|m}}\n* Finnish: {{t+|fi|kaanon}}\n* French: {{t+|fr|canon|m}}\n* German: {{t+|de|Kanon|m}}\n* Hungarian: {{t+|hu|kánon}}\n* Indonesian: {{t+|id|kanon}}\n* Irish: {{t|ga|canóin|f}}\n* Italian: {{t+|it|canone|m}}\n* Manx: {{t|gv|canoin|f}}\n* Māori: {{t|mi|rangi inaki}}\n* Norwegian: {{t+|no|kanon|m}}\n* Polish: {{t+|pl|kanon|m}}\n* Portuguese: {{t+|pt|cânone|m}}\n* Russian: {{t+|ru|кано́н|m}}\n* Spanish: {{t+|es|canon|m}}\n* Swedish: {{t+|sv|kanon|c}}\n{{trans-bottom}}\n\n{{trans-top|fandom: the works considered authoritative regarding a fictional universe}}\n* Chinese:\n*: Mandarin: {{t+|cmn|正史|tr=zhèng shǐ}}, {{t|cmn|原設|tr=yuánshè}}, {{t+|cmn|官設|tr=guānshè}}\n* Danish: {{t|da|kanon}}\n* Finnish: {{t|fi|alkuperäisteokset|p}}\n* Indonesian: {{t+|id|kanon}}\n* Japanese: {{t+|ja|カノン|tr=kanon}}\n* Norwegian: {{t+|no|kanon|m}}\n* Polish: {{t+|pl|kanon|m}}\n* Portuguese: {{t+|pt|cânone|m}}\n* Russian: {{t+|ru|кано́н}}\n* Swedish: {{t+|sv|kanon}}\n{{trans-bottom}}\n\n{{trans-top|cookery: rolled and filleted loin of meat}}\n{{trans-bottom}}\n\n{{trans-top|printing: 48-point type}}\n* Finnish: {{t+|fi|kaanon}}\n* French: {{t+|fr|gros-canon}}\n* German: {{t+|de|Missal}}\n* Italian: {{t+|it|canone}}\n* Polish: {{t+|pl|kanon|m}}\n* Spanish: {{t+|es|canon|m}}\n{{trans-bottom}}\n\n{{trans-top|part of a bell by which it is suspended}}\n* Finnish: {{t+|fi|kruunu}}\n* French: {{t+|fr|anses|f-p}}\n{{trans-bottom}}\n\n{{trans-see|billiards: carom|carom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/canon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canister",
    "surface": "canister",
    "ipa": {
      "uk": "/ˈkænɪstɚ/",
      "us": "/ˈkænɪstɚ/"
    },
    "pos": "n",
    "rootIds": [
      "can-reed"
    ],
    "cefr": "C1",
    "frequencyRank": 42000,
    "difficulty": 2,
    "gloss": "（金属）罐，筒，容器",
    "decomposition": [
      {
        "form": "can",
        "lemma": "κάννα / κανών",
        "type": "root",
        "lang": "greek",
        "coreImage": "芦苇·管"
      },
      {
        "form": "ister",
        "lemma": "-istrum / -ister（容器名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "用来装东西的容器"
      }
    ],
    "morphemeGloss": "can-(管、筒) + -ister(容器)：管状的容器 → 罐，筒（金属或密封容器）；词源经希腊 kanastron（形似中空管的编篮）→ 拉丁 canistrum → 英语 canister",
    "mnemonic": "消防员从腰带上拧下一个密封 canister——“一根中空管子拿来装东西”，can(管) + ister(容器)，和 cane(杆子) 本是一家",
    "examples": [
      {
        "en": "The firefighter pulled a fresh filter from a sealed canister before entering the smoke.",
        "zh": "消防员在进入烟雾前，从一只密封罐里取出一枚新滤芯。"
      }
    ],
    "collocations": [
      "a metal canister",
      "a gas canister",
      "a canister of film"
    ],
    "synonyms": [
      "container",
      "tin",
      "drum"
    ],
    "cognates": [
      "cane",
      "canon",
      "cannon",
      "canna"
    ],
    "irregularities": [
      "词义与搭配：canister 指小型密封容器，常见于 gas canister（气罐）、coffee canister（咖啡罐）与 a canister of film（胶卷罐）；词源经希腊 kanastron 进入拉丁 canistrum，保留“中空管状”的核心。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canister'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{dercat|en|grc|akk|qsb-grc}}\nFrom {{inh|en|enm|canustyr|t=basket}}, a borrowing from {{der|en|la|canistrum}}.<ref name=\"Etymonline\">{{R:Online Etymology Dictionary|pos=n}}</ref><ref>{{R:MED Online|pos=n|id=MED6669}}</ref> {{doublet|en|canaster|knaster}}.\n* {{sense|metal receptacle}} Through influence of unrelated {{m|en|can}}.<ref name=\"Etymonline\"/>\n* {{sense|projectile}} Short for {{m|en|canister shot}}, so called for its casing.<ref name=\"Etymonline\"/>",
      "sourceUrl": "https://en.wiktionary.org/wiki/canister",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cannon",
    "surface": "cannon",
    "ipa": {
      "uk": "/ˈkæn.ən/",
      "us": "/ˈkæn.ən/"
    },
    "pos": "n",
    "rootIds": [
      "can-reed"
    ],
    "cefr": "B2",
    "frequencyRank": 30000,
    "difficulty": 1,
    "gloss": "大炮，加农炮",
    "decomposition": [
      {
        "form": "cann",
        "lemma": "κάννα / κανών",
        "type": "root",
        "lang": "greek",
        "coreImage": "芦苇·管"
      },
      {
        "form": "on",
        "lemma": "-one（意大利语指大后缀）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "指大：巨大的…"
      }
    ],
    "morphemeGloss": "cann-(管、筒，经拉丁 canna / 意大利语 canna“管”) + -on(-one 指大)：一根巨大的管子 → 大炮，加农炮",
    "mnemonic": "造船厂里工人把一根粗得离谱的 canna(管) 叫 cannone“大管子”，can(管) + -one(大)：管子粗到能塞进炮弹，就是 cannon",
    "examples": [
      {
        "en": "From the fortress wall the defenders fired a single cannon at the ship in the bay.",
        "zh": "守军从堡垒城墙上朝海湾里的那艘船开了一炮。"
      }
    ],
    "collocations": [
      "fire a cannon",
      "a cannon shot",
      "cannon fodder"
    ],
    "synonyms": [
      "artillery piece",
      "gun",
      "ordnance"
    ],
    "cognates": [
      "cane",
      "canon",
      "canister",
      "canna"
    ],
    "irregularities": [
      "root-teaching-required：cannon 是 κάννα/κανών「芦苇·管」根 B2 形象锚点——大炮的本体就是“一根巨大的管子”，can(管) + -one(大) 让 B2 学生一眼记住“管子放大的武器”；与 can(鸣唱)/canis(犬) 同形异源，严禁互列 cognates。",
      "台账 origin=claude-fallback：机械池未命中 κάννα/κανών「芦苇·管」义行，本词由 Claude 依 originForm 补，词源引文待证据层核验；词源链为希腊 κάννα → 拉丁 canna → 意大利语 cannone“大管子” → 英语 cannon。",
      "复数与派生：指具体火炮时复数 cannons，指炮的总类或总称时 cannon 亦可作复数；cannonade（炮击）、cannonball（炮弹）为同根派生。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cannon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nAttested from around 1400 as {{inh|en|enm|canon}}, {{m|enm|canoun}}, from {{der|en|fro|canon}}, from {{der|en|it|cannone}}, from {{der|en|la|canna}}, from {{der|en|grc|κάννα||reed}}, from {{der|en|akk|𒄀||reed|tr=qanû}}, from {{der|en|sux|𒄀𒈾|||tr=gi.na}} (for more, see {{m|en|cane}}). {{doublet|en|canyon}}. This spelling was not fixed until about 1800.<ref>Barnhart, Robert K.; Editor. ''The Barnhart Concise Dictionary of Etymology''. 1995 HarperResource/HarperCollins P.102.</ref><ref>''Webster's Third New International Dictionary, Unabridged.'' Merriam-Webster, 2002. http://unabridged.merriam-webster.com (December 26, 2006).</ref>\n\n====Pronunciation====\n* {{enPR|kăn'ən}}, {{IPA|en|/ˈkæn.ən/}}\n* {{audio|en|En-us-cannon.ogg|a=US}}\n* {{rhymes|en|ænən|s=2}}\n* {{homophones|en|canon}}\n\n====Noun====\n{{en-noun|~|s|*<l:mainly,UK>}}<ref>Cambridge Advanced Learner’s Dictionary & Thesaurus, 4th ed. (Cambridge University Press, 2013).</ref>\n\n# A complete [[assembly]], consisting of an [[artillery tube]] and a [[breech]] mechanism, [[firing]] mechanism or [[base cap]], which is a component of a [[gun]], [[howitzer]] or [[mortar]], which may [[include]] [[muzzle]] [[appendage]]s.<ref name=\"JP102\">(JP 1-02 Department of Defense Dictionary of Military and Associated Terms).</ref>\n#: {{hol|en|gun#Noun|field gun|;|howitzer|;|mortar}}\n# Any similar device for shooting material out of a tube.\n#: {{co|en|[[water cannon|water '''cannon''']]; glitter '''cannon'''; confetti '''cannon'''; potato '''cannon'''}}\n## {{lb|en|military|chiefly|aviation}} An [[autocannon]].\n# A [[bone]] of a [[horse]]’s [[leg]], between the [[fetlock]] joint and the [[knee]] or [[hock]].\n# {{lb|en|cookery}} A [[roll]]ed and [[fillet]]ed [[loin]] of [[meat]].\n#: {{co|en|a '''canon''' of beef or lamb}}\n# A [[cannon bit]].\n# {{lb|en|historical}} A large [[muzzle-loading]] [[artillery]] piece.\n#: {{cot|en|firearm|small arm}}\n#: {{nearsyn|en|gun#Noun<qq:often synonymous>}}\n# {{lb|en|sports|billiards|snooker|pool}} A [[carom]].\n#: {{ux|en|In English billiards, a '''cannon''' is when one’s cue ball strikes the other player’s cue ball and the red ball on the same shot; and it is worth two points.}}\n# {{lb|en|baseball|figuratively|informal}} The [[arm]] of a [[player]] who can [[throw]] [[well]].\n#: {{ux|en|He’s got a '''cannon''' out in right.}}\n# {{lb|en|engineering}} A hollow cylindrical piece carried by a revolving [[shaft]], on which it may, however, revolve independently.\n# {{lb|en|historical}} A cylindrical item of [[plate]] [[armor]] protecting the arm, particularly one of a pair of such cylinders worn with a [[couter]], the ''upper cannon'' protecting the upper arm and the ''lower cannon'' protecting the forearm.\n#: {{cot|en|rerebrace|vambrace}}\n#* {{quote-journal|en|year=1949|journal=The Connoisseur| passage=The pauldrons are rather weak, but the '''cannons''' of the vambraces are good and come from an Italian armour of considerably earlier date, for they have the tulip form of the first half of the century.}}\n#* {{quote-book|en|year=1972|author=Claude Blair|title=European Armour: Circa 1066 to Circa 1700| passage=During the second half of the century the upper '''cannons''' were often joined to the pauldrons {{...}} Here the '''cannons''' and the couter, although separate, are joined together when worn by the points securing them to the arming {{...}}}}\n#* {{quote-book|en|year=2007|author=Kelly DeVries; Robert Douglas Smith|title=Medieval Weapons: An Illustrated History of Their Impact|publisher=ABC-CLIO|isbn=9781851095261|page=178| passage=The breastplate was now usually globular in shape with attached tassets. The arm defenses were almost always in one piece, the lower and upper '''cannons''' joined permanently to the couter with internal leathers and rivets, and the whole frequently also joined permanently to the pauldron.}}\n# {{lb|en|printing|uncountable}} {{alternative form of|en|canon||a large size of type}}.\n# {{lb|en|Chinese chess}} A piece which moves horizontally and vertically like a [[rook]] but captures another piece by jumping over a different piece in the line of attack.\n# {{lb|en|US|slang}} A [[pickpocket]].\n#* {{quote-book|en|year=1977|author=Robert S. Weppner|title=Street ethnography|page=70| passage=I also learned never to conspicuoulsy{{sic}} watch a '''cannon''' while he was working. Pickpockets dislike being watched, even by those who may be \"right,\" because they become uneasy and clumsy and feel conspicuous.}}\n#* {{quote-book|en|year=2009|author=James Thomson|title=Bedlam City: Savage Worlds Edition|page=377| passage=A good pickpocket is known to his fellows as a pistol. Rufus Dayne is a '''cannon'''. One of the best pickpockets in the country, he makes close to a million dollars a year and has no criminal record at all.}}\n\n=====Derived terms=====\n{{col|en|cannoner|cannonlike|cannonproof|cannonry|demi-cannon|megacannon|supercannon|autocannon|calcium cannon|potato cannon|cannonade|cannonball|cannon bit|cannon bone|cannon box|cannoneer|glass cannon|hand cannon|nursery cannon|cannon ball|cannon cocker|cannon cracker|cannon fodder|cannon game|cannon lock|cannon metal|cannon pinion|cannon shot|cannon-ball|cannon-fodder|chicken cannon|custard cannon|hypercannon|microcannon|loose cannon|noob cannon|snow cannon|spool cannon|Vulcan cannon|slum cannon|water cannon|cannon roll}}\n\n=====Descendants=====\n*{{desc|bn|কামান|bor=1}}\n\n=====Translations=====\n{{trans-top|artillery piece}}\n* Abkhaz: {{t|ab|абзарбзан}}\n* Afrikaans: {{t|af|kanon}}\n* Albanian: {{t+|sq|top|m}}\n* Amharic: {{t|am|መድፍ}}\n* Arabic: {{t+|ar|مِدْفَع|m}}\n*: Egyptian Arabic: {{t|arz|مدفع|m|tr=mádfaʕ}}\n*: Hijazi Arabic: {{t|acw|مِدْفَع|m|tr=midfaʕ}}\n*: South Levantine Arabic: {{t|ajp|مدفع|tr=mádfaʕ}}\n* Armenian: {{t+|hy|թնդանոթ}}\n* Assamese: {{t|as|হিলৈ}}, {{t|as|তোপ}}\n* Asturian: {{t+|ast|cañón|m}}\n* Azerbaijani: {{t|az|döyüş topu}}, {{t+|az|top}}\n* Basque: {{t|eu|kanoi}}\n* Belarusian: {{t+|be|гарма́та|f}}, {{t|be|пу́шка|f}}\n* Bengali: {{t+|bn|কামান}}, {{t+|bn|তোপ}}\n* Bulgarian: {{t+|bg|топ}}, {{t+|bg|оръ́дие|n}}\n* Burmese: {{t+|my|အမြောက်}}\n* Catalan: {{t+|ca|canó|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|炮|tr=pào}}, {{t+|cmn|大砲|tr=dàpào}}, {{t+|cmn|加農炮|tr=jiānóngpào}}, {{t+|cmn|加農|tr=jiānóng}}\n* Chuvash: {{t|cv|тупӑ}}\n* Circassian:\n*: East Circassian: {{t+|kbd|топ}}\n* Czech: {{t+|cs|dělo|n}}\n* Danish: {{t|da|kanon|c}}\n* Dutch: {{t+|nl|kanon|n}}\n* Esperanto: {{t|eo|kanono}}, {{t+|eo|pafilego}}\n* Estonian: {{t+|et|kahur}}\n* Finnish: {{t+|fi|tykki}}\n* French: {{t+|fr|canon|m}}\n* Galician: {{t+|gl|canón|m}}\n* Georgian: {{t|ka|ქვემეხი}}\n* German: {{t+|de|Kanone|f}}\n* Greek: {{t+|el|κανόνι}}\n* Guarani:\n*: Paraguayan Guarani: {{t-check|gug|kañõ}}\n* Gujarati: {{t|gu|તોપ}}\n* Hawaiian: {{t|haw|pū kuni ahi}}, {{t|haw|olohao}}\n* Hebrew: {{t+|he|תּוֹתָח|m|tr=totákh}}\n* Hindi: {{t+|hi|तोप|f}}, {{t+|hi|कमान|f}}\n* Hungarian: {{t+|hu|ágyú}}, {{t+|hu|löveg}}\n* Icelandic: {{t|is|fallbyssa|f}}\n* Indonesian: {{t+|id|meriam}}\n* Ingrian: {{t|izh|tykki}}\n* Irish: {{t|ga|canóin|f}}\n* Italian: {{t+|it|cannone|m}}\n* Japanese: {{t+|ja|大砲|tr=たいほう, taihō}}, {{t+|ja|キャノン|tr=kyanon}}, {{t+|ja|カノン砲|tr=カノンほう, kanon hō}}\n* Javanese: {{t|jv|mriem}}\n* Kalmyk: {{t|xal|тов}}\n* Kannada: {{t+|kn|ತೋಪು}}\n* Kashubian: {{t+|csb|kanóna|f}}, {{t+|csb|armata|f}}\n* Kazakh: {{t|kk|зеңбірек}}\n* Khmer: {{t|km|កាំភ្លើងមេរៀម}}, {{t|km|កាំភ្លើងធំ}}\n* Korean: {{t+|ko|캐넌}}, {{t+|ko|대포(大砲)}}\n* Kurdish:\n*: Central Kurdish: {{t|ckb|لولەتۆپ}}\n*: Northern Kurdish: {{t+|kmr|top|f}}, {{t+|kmr|moşek|f}}, {{t+|kmr|sarox|f}}\n* Kyrgyz: {{t+|ky|замбирек}}\n* Lao: {{t+|lo|ປືນໃຫຍ່}}\n* Latin: {{t|la|tormentum|n}}, {{t|la|pyrobolus|m}}\n* Latvian: {{t|lv|lielgabals|m}}\n* Lezgi: {{t|lez|туп}}\n* Lithuanian: {{t|lt|patranka|f}}\n* Luxembourgish: {{t|lb|Kanoun|f}}\n* Macedonian: {{t|mk|топ|m}}\n* Malagasy: {{t+|mg|tafondro}}, {{t+|mg|tafondro}}\n* Malay: {{t+|ms|meriam}}, {{t+|ms|bedil}}\n* Malayalam: {{t|ml|പീരങ്കി}}\n* Manchu: {{t|mnc|ᡦᠣᠣ}}\n* Māori: {{t|mi|pū repo}}\n* Marathi: {{t|mr|तोफ}}\n* Middle English: {{t|enm|canon}}, {{t|enm|bombard}}\n* Mongolian:\n*: Cyrillic: {{t|mn|их буу}}\n* Nanai: {{t|gld|пао}}\n* Nauruan: {{t+|na|ekanen}}\n* Nepali: {{t|ne|तोप}}\n* Norman: {{t|nrf|canon|m}}\n* Norwegian:\n*: Bokmål: {{t+|nb|kanon|m}}\n* Occitan: {{t+|oc|canon|m}}\n* Old East Slavic: {{t|orv|пушка|f}}, {{t|orv|пушька|f}}\n* Pashto: {{t+|ps|توپ|m|tr=top}}\n* Persian:\n*: Dari: {{t+|prs|توپ}}\n*: Iranian Persian: {{t+|fa-ira|توپ}}\n* Plautdietsch: {{t|pdt|Kanoon|f}}\n* Polish: {{t+|pl|armata|f}}, {{t+|pl|działo|n}}\n* Portuguese: {{t+|pt|canhão|m}}\n* Quechua: {{t|qu|hatun illapa}}, {{t|qu|kañun}}\n* Romanian: {{t+|ro|tun|n}}\n* Russian: {{t+|ru|пу́шка|f}}, {{t+|ru|ору́дие|n}}\n* Samogitian: {{t|sgs|armata}}\n* Sanskrit: {{t+|sa|नळिकम्}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|то̏п|m}}\n*: Latin: {{t+|sh|tȍp|m}}\n* Slovak: {{t|sk|delo|n}}\n* Slovene: {{t+|sl|top|m}}\n* Sorbian:\n*: Lower Sorbian: {{t|dsb|kanuna|f}}\n* Spanish: {{t+|es|cañón|m}}\n* Swahili: {{t+|sw|mzinga}}\n* Swedish: {{t+|sv|kanon|c}}\n* Tagalog: {{t+|tl|kanyon}}\n* Tajik: {{t|tg|тӯп}}\n* Tarifit: {{t|rif|rburqi|m}}\n* Telugu: {{t+|te|ఫిరంగి}}\n* Thai: {{t+|th|ปืนใหญ่}}\n* Tigrinya: {{t|ti|መድፍዕ}}\n* Turkish: {{t+|tr|top}}, {{t|tr|savaş topu}}\n*: Ottoman Turkish: {{t|ota|طوپ|tr=top}}\n* Turkmen: {{t|tk|top}}\n* Ukrainian: {{t+|uk|гарма́та|f}}\n* Urdu: {{t|ur|توپ|f}}\n* Uyghur: {{t|ug|توپ}}\n* Uzbek: {{t+|uz|toʻp}}\n* Vietnamese: {{t+|vi|pháo}} ({{t|vi|砲}}), {{t|vi|đại pháo}} ({{t|vi|大砲}}), {{t|vi|súng thần công}}\n* Volapük: {{t+|vo|kän}}\n* Welsh: {{t|cy|canon|m}}\n* Zhuang: {{t|za|bauq}}\n{{trans-bottom}}\n\n{{trans-see|bone of horse's leg|cannon bone}}\n\n{{trans-top|large muzzle-loading artillery piece}}\n* Czech: {{t+|cs|kanón|m}}\n* Finnish: {{t+|fi|kanuuna}}\n{{trans-bottom}}\n\n{{trans-top|billiard shot}}\n* Bulgarian: {{t|bg|карамбо́л|m}}\n* Czech: {{t+|cs|karambol|m}}\n* Greek: {{t+|el|καραμπόλα|f}}\n* Italian: {{t+|it|carambola|f}}\n* Macedonian: {{t|mk|карамбол|m}}\n* Polish: {{t+|pl|karambol|m}}\n* Russian: {{t+|ru|карамбо́ль|m}}\n{{trans-bottom}}\n\n{{trans-top|baseball: good throwing hand}}\n* Finnish: {{t+|fi|kanuuna}}, {{t|fi|heittokäsi}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Georgian: {{t+check|ka|ზარბაზანი}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# To [[bombard]] with [[#Noun|cannon]]s.\n# {{lb|en|sports|billiards|snooker|pool}} To play the [[carom]] billiard shot; to strike two balls with the [[cue ball]].\n#: {{ux|en|The white '''cannoned''' off the red onto the pink.}}\n# To [[fire]] something, especially spherical, rapidly.\n#* {{quote-journal|en|date=September 2, 2011\n|author=\n|title=Wales 2-1 Montenegro\n|work=BBC\n|url=http://news.bbc.co.uk/sport2/hi/football/14660870.stm\n|page=\n|passage=Montenegro had hardly threatened in the second period but served notice they were still potent as Nikola Vukcevic took a smart pass from Jovetic and '''cannoned''' a shot off Hennessey's shins.|archiveurl=https://web.archive.org/web/20120106200222/http://news.bbc.co.uk/sport2/hi/football/14660870.stm|archivedate=6 January 2012}}\n# To collide or strike violently, especially so as to glance off or rebound.\n#* {{quote-book|en|year=1898|author=w:Rudyard Kipling|chapter=The Maltese Cat|title=The Day's Work|url=http://www.gutenberg.org/files/2569/2569-h/2569-h.htm\n|passage={{...}} he heard the right-hand goal post crack as a pony '''cannoned''' into it&mdash;crack, splinter, and fall like a mast.}}\n#* {{quote-book|en|year=1952|author=w:C. S. Lewis|title=w:The Voyage of the Dawn Treader|publisher=Collins|year_published=1998|chapter=11\n|passage=She ran down the stairs which she had come up so nervously that morning and '''cannoned''' into Edmund at the bottom.}}\n\n=====Translations=====\n{{trans-top|to bombard with cannons}}\n* Catalan: {{t+|ca|canonejar}}\n* Finnish: {{t+|fi|tykittää}}, {{t|fi|[[ampua]] [[tykki|tykillä]]}}, {{t+|fi|tulittaa}}\n* Hungarian: {{t+|hu|ágyúz}}\n* Italian: {{t|it|cannonare}} {{qualifier|rare}}, {{t+|it|cannoneggiare}}\n{{trans-bottom}}\n\n{{trans-top|billiards: to play carom shot}}\n* Czech: {{t|cs|zahrát karambol|pf}}\n* Manx: {{t|gv|aavenn}}\n{{trans-bottom}}\n\n{{trans-top|to fire something rapidly}}\n* Finnish: {{t+|fi|tykittää}}\n{{trans-bottom}}\n\n====See also====\n{{table:xiangqi pieces/en}}\n\n====References====\n{{reflist}}\n\n====Further reading====\n* {{pedia}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/cannon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "canna",
    "surface": "canna",
    "ipa": {
      "uk": "/ˈkænə/",
      "us": "/ˈkænə/"
    },
    "pos": "n",
    "rootIds": [
      "can-reed"
    ],
    "cefr": "C2",
    "frequencyRank": 85000,
    "difficulty": 3,
    "gloss": "美人蕉（多年生观赏植物）",
    "decomposition": [
      {
        "form": "cann",
        "lemma": "κάννα / κανών",
        "type": "root",
        "lang": "greek",
        "coreImage": "芦苇·管"
      },
      {
        "form": "a",
        "lemma": "-a（植物名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "植物名称"
      }
    ],
    "morphemeGloss": "cann-(芦苇) + -a(植物名词尾)：长得像芦苇的观赏植物 → 美人蕉（Canna，叶宽花红的多年生草本）",
    "mnemonic": "花坛里那株叶子像芭蕉、花红得发亮的植物，学名就叫 canna——can(芦苇) + a(植物名尾)：芦苇的亲戚，花开得却张扬得多",
    "examples": [
      {
        "en": "The gardener lined the pond with canna, whose red flowers draw hummingbirds in summer.",
        "zh": "园丁沿着池塘种了一圈美人蕉，夏天鲜红的花朵会引来蜂鸟。"
      }
    ],
    "collocations": [
      "a bed of canna",
      "canna lily",
      "plant canna"
    ],
    "synonyms": [
      "canna lily",
      "ornamental reed"
    ],
    "cognates": [
      "cane",
      "canon",
      "canister",
      "cannon"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池未命中 κάννα/κανών「芦苇·管」义行，本词由 Claude 依 originForm 补，词源引文待证据层核验；教学以“芦苇 → 观赏植物”为主线。",
      "与 cane 的分工：canna 指具体的观赏植物（学名 Canna 属），cane 取“手杖、甘蔗、藤条”的杆义；前者是花坛里的一株，后者是手里的一根，词面同源、所指不同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'canna'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n[[File:Canna 'Pacific Beauty' Flowers Closeup 1800px.jpg|thumb]]\n{{bor+|en|mul-tax|Canna}}, from {{der|en|la|canna||reed}}, from {{der|en|grc|κᾰ́ννᾰ||reed}}, from {{der|en|akk|qanûm|𒂵𒉡𒌑𒌝|tr=qanûm}}. Cognates {{cog|hbo|קָנֶה|tr=qané}}, {{cog|arc|קַנְיָא|tr=qanyā}}, {{cog|syc|ܩܢܝܐ|||tr=qanya|pos=|g=|id=}}, and {{cog|en|canon}}, {{m|en|cannon}}, {{m|en|canal}}{{,}} and {{m|en|channel}}. {{doublet|en|cane|kaneh}}.\n\n====Noun====\n{{en-noun}}\n\n# Any member of the [[genus]] ''[[Canna]]'' of [[tropical]] [[plant]]s with large leaves and often showy flowers.\n#: {{syn|en|{{vern|canna lily}}}}\n#* {{quote-book|en|year=2000|author=w:JG Ballard|title=Super-Cannes|page=7|publisher=Fourth Estate|year_published=2011\n|passage=A palisade of Canary palms formed an honour guard along the verges, while beds of golden '''cannas''' flamed from the central reservation.}}\n#* {{RQ:en:New York Times|date=January 18, 2007|author=Anne Raver|title=Is It Spring? Winter? What’s a Flower to Think?|url=http://www.nytimes.com/2007/01/18/garden/18garden.html\n|passage=Still, some of Mr. Cooper’s tender salvias are wintering over, and he plans to leave a few clumps of '''cannas''' in the ground next fall.|archiveurl=https://web.archive.org/web/20230421204741/https://www.nytimes.com/2007/01/18/garden/18garden.html|archivedate=21 April 2023}}\n\n=====Translations=====\n{{trans-top|tropical plant of the genus ''Canna''}}\n* Arabic: {{t|ar|قَنَّا|m}}\n* Finnish: {{t+|fi|kanna}}\n* German: {{t|de|Blumenrohr|n}}\n* Japanese: {{t|ja|美人蕉|tr=bijinshō}}\n* Marathi: {{t|mr|कर्दळी|f}}\n* Polish: {{t|pl|paciorecznik|m-in}}, {{t+|pl|kanna|f}}\n* Russian: {{t+|ru|ка́нна|f}}\n* Turkish: {{t+|tr|kana çiçeği}}, {{t+|tr|kana}}\n* Ukrainian: {{t|uk|ка́нна|f}}, {{t|uk|ка́на|f}}\n{{trans-bottom}}\n\n====Further reading====\n* {{pedialite|Canna (plant)|Canna|i=1}}\n* {{specieslite|Canna|i=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/canna",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "synonym",
    "surface": "synonym",
    "ipa": {
      "uk": "/ˈsɪn.əˌnɪm/",
      "us": "/ˈsɪn.ə.nɪm/"
    },
    "pos": "n",
    "rootIds": [
      "onym"
    ],
    "cefr": "B2",
    "frequencyRank": 12000,
    "difficulty": 1,
    "gloss": "同义词",
    "decomposition": [
      {
        "form": "syn",
        "lemma": "σύν（共同）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "共同·一起"
      },
      {
        "form": "onym",
        "lemma": "ὄνυμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "名字·称号"
      }
    ],
    "morphemeGloss": "syn-(共同) + onym(名字、词)：共用一个意思的名字 → 同义词",
    "mnemonic": "作文老师在 happy 下面批了一行：换 content、cheerful——同一个“意思的名字”换了件衣裳，这就是 synonym",
    "examples": [
      {
        "en": "To avoid repeating the word, she looked up a synonym for “empty” in her notebook.",
        "zh": "为了不再重复用词，她在笔记本里查了一个“empty”的同义词。"
      }
    ],
    "collocations": [
      "a synonym for happy",
      "an exact synonym",
      "a near synonym"
    ],
    "synonyms": [
      "equivalent word",
      "same-meaning word"
    ],
    "cognates": [
      "acronym",
      "anonymous",
      "pseudonym",
      "eponym"
    ],
    "irregularities": [
      "root-teaching-required：synonym 是 ὄνυμα「名字」根 B2 入口——syn-(共同) + onym(名字) 即“共用一个意思的名字”，学生由此抓住 onym=名字，再进 acronym(首字母拼成的名字)/anonymous(没有名字的)/pseudonym(换掉本名的名字) 就有统一抓手；与 nom(拉丁 nomen) 根分工，勿混讲。",
      "构词对照：synonym 的反义词 antonym(anti- 相反 + onym) 同根，一并教可让“前缀改写同一根”的规则立刻见效；syn- 在元音与 y 前不变形。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'synonym'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:sinonyme<ety:der<la:synōnymum>>|tree=1}}\nFrom {{der|en|enm|sinonyme}}, from {{der|en|la|synōnymum}}, from {{der|en|grc|συνώνυμον}}, neuter singular form of {{m|grc|συνώνυμος||synonymous}}, from {{m|grc|σύν||with}} + {{m|grc|ὄνομα||name}}. {{surf|en|syn-|-onym<id:word/name>}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/synonym",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "acronym",
    "surface": "acronym",
    "ipa": {
      "uk": "/ˈækɹənɪm/",
      "us": "/ˈækɹəˌnɪm/"
    },
    "pos": "n",
    "rootIds": [
      "onym"
    ],
    "cefr": "B2",
    "frequencyRank": 20000,
    "difficulty": 1,
    "gloss": "首字母缩略词",
    "decomposition": [
      {
        "form": "acro",
        "lemma": "ἄκρος（顶点、首）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "顶点·首位"
      },
      {
        "form": "onym",
        "lemma": "ὄνυμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "名字·称号"
      }
    ],
    "morphemeGloss": "acro-(顶、首) + onym(名字)：取每个词“首位字母”拼成的名字 → 首字母缩略词",
    "mnemonic": "把 National Aeronautics and Space Administration 每个词掐头留一个字母，NASA 就这样诞生——acro(取顶) + onym(名字)，一个被造出来的“首字母名字”",
    "examples": [
      {
        "en": "NASA is an acronym formed from the initial letters of a long government agency name.",
        "zh": "NASA 是由一家政府机构冗长全称的首字母构成的缩略词。"
      }
    ],
    "collocations": [
      "form an acronym",
      "a pronounceable acronym",
      "an acronym for"
    ],
    "synonyms": [
      "initialism",
      "abbreviation"
    ],
    "cognates": [
      "synonym",
      "anonymous",
      "pseudonym",
      "eponym"
    ],
    "irregularities": [
      "root-teaching-required：acronym 是 ὄνυμα「名字」根 B2 教学锚点——acro-(首) + onym(名字) 把“首字母缩略词”讲成“取每个词顶部字母拼出的新名字”，学生由此看到 onym 不只是人的名字，还可以是被造出来的词名；与 synonym 的 syn-(共同) 一前一后，正好示范希腊前缀如何改写同一个根。",
      "acronym 与 initialism 之别：acronym 通常可整体读出（NASA、NATO），initialism 逐字母念（FBI、BBC）；教学以“能否读成一个音”区分，不强行归并。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'acronym'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂eḱ-}}\n{{ety|en|:bor|de:Akronym}}\n{{bor+|en|de|Akronym}} (from {{der|en|grc|ἄκρον|t=end; peak}} + {{m|grc|ὄνυμα|t=name}}), modelled after {{m|de|Homonym}} and {{m|de|Synonym}}, first attested in German in the early 1900s<ref>Gerhard Stilz, ''Studien zur englischen Philologie, Nummer 21'', Niemeyer., 1905</ref> and in English in 1940.<ref name=\"OED\">{{R:OED Online|pos=n|id=1190518958|date=September 2024|nodot=1}}; {{R:Lexico|pos=n|us=1}}</ref> {{surf|en|acro-|pos1={{lg|prefix}} meaning ‘beginning; high’|-onym<id:word/name>|pos2={{lg|suffix}} meaning ‘name’}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/acronym",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anonymous",
    "surface": "anonymous",
    "ipa": {
      "uk": "/əˈnɒn.ɪ.məs/",
      "us": "/əˈnɑ.nə.məs/"
    },
    "pos": "adj",
    "rootIds": [
      "onym"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "匿名的，不具名的",
    "decomposition": [
      {
        "form": "an",
        "lemma": "ἀν-（无、没有）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "无·没有"
      },
      {
        "form": "onym",
        "lemma": "ὄνυμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "名字·称号"
      },
      {
        "form": "ous",
        "lemma": "-οῦς（具有…性质的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "an-(无) + onym(名字) + -ous(具有…性质的)：不具备名字的 → 匿名的，不具名的",
    "mnemonic": "匿名信的信封上，寄件人一栏空着——an(没有) + onym(名字) + ous(的)：一个“没有名字”的人，把话塞进了信箱",
    "examples": [
      {
        "en": "The gallery displayed an anonymous painting whose artist refused to be named.",
        "zh": "画廊展出了一幅无名氏画作，作者拒绝透露自己的身份。"
      }
    ],
    "collocations": [
      "an anonymous letter",
      "an anonymous donor",
      "remain anonymous"
    ],
    "synonyms": [
      "nameless",
      "unidentified",
      "incognito"
    ],
    "antonyms": [
      "named",
      "identified",
      "signed"
    ],
    "cognates": [
      "synonym",
      "acronym",
      "pseudonym",
      "eponym"
    ],
    "irregularities": [
      "拼写规则：an-(无) 中的 n 在元音 o 前脱落，词面写作 anonymous 而非 *anononymous；同一省音规则见 anarchy(无统治)、apathy(无情)。词义不限于人，也可指来源、捐赠与作品不署名。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anonymous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la-lat:anonymus}}\nBorrowed into English around 1600 from {{der|en|la-lat|anonymus}}, from {{der|en|grc|ᾰ̓νώνῠμος|t=without name}}, from {{m|grc|ἀ-|ᾰ̓ν-|t=un-}} with {{m|grc|ὄνῠμᾰ}}, Aeolic and Doric dialectal form of {{m|grc|ὄνομᾰ|t=name}}. English equivalent {{suf|en|an-|-onymous}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anonymous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pseudonym",
    "surface": "pseudonym",
    "ipa": {
      "uk": "/ˈs(j)uː.də(ʊ).nɪm/",
      "us": "/ˈsu.də.nɪm/"
    },
    "pos": "n",
    "rootIds": [
      "onym"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "笔名，假名",
    "decomposition": [
      {
        "form": "pseudo",
        "lemma": "ψευδής（假的、伪）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "假的·伪"
      },
      {
        "form": "onym",
        "lemma": "ὄνυμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "名字·称号"
      }
    ],
    "morphemeGloss": "pseudo-(假的、非本真的) + onym(名字)：假的、非本名的名字 → 笔名，假名",
    "mnemonic": "侦探小说女王 Agatha Christie 化名 Mary Westmacott 写言情小说——pseudo(假的) + onym(名字)：名字换了马甲，写谜案的手还是那双手",
    "examples": [
      {
        "en": "The journalist published the memoir under a pseudonym to protect her family.",
        "zh": "这名记者以笔名出版了回忆录，为的是保护家人。"
      }
    ],
    "collocations": [
      "write under a pseudonym",
      "adopt a pseudonym",
      "publish under a pseudonym"
    ],
    "synonyms": [
      "pen name",
      "alias",
      "nom de plume"
    ],
    "antonyms": [
      "real name",
      "legal name"
    ],
    "cognates": [
      "synonym",
      "acronym",
      "anonymous",
      "eponym"
    ],
    "irregularities": [
      "用法与语域：pseudonym 特指作家、艺术家、网民使用的“笔名、假名”，语域中性；alias 多用于法律与掩护身份，nom de plume 是法语同义借词。数据脱敏术语 pseudonymise/pseudonymize 属动词派生，本台账取名词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pseudonym'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{ety|en|id=noun|:bf|pseudonymous|:bor|fr:pseudonyme<id:Q61002>|tree=1}}\n{{back-formation|en|pseudonymous}}, from {{der|en|la|pseudonymus|pos=a}}, from {{der|en|grc|ψευδώνυμος|pos=a}}, from {{af|nocat=1|grc|ψευδής<t:false>|ὄνυμα<pos:a dialectal form of {{m|grc|ὄνομα|t=name}}>|-ος<id:adjective><pos:adjective-forming suffix>}}. Alternatively, {{bor+|nocap=1|en|fr|pseudonyme<id:Q61002><t:fictitious name><pos:n>}}, coined in 1834 from {{af|nocat=1|fr|pseud-|-onyme<id:noun><pos:noun-forming suffix>}}. {{surf|en|pseudo-|-onym<id:word/name><pos:noun-forming suffix>}}.\n\n====Noun====\n{{en-noun}}\n\n# {{sid|en|Q61002}} A [[fictitious]] name (more [[literally]], a [[false]] [[name]]), as [[those]] [[use]]d by [[writer]]s and [[movie star]]s.\n#: {{syn|en|anonym<id:pseudonym>|byname|to-name}}\n#: {{ant|en|autonym|orthonym|alethonym}}\n#: {{hypo|en|allonym|;|ananym|;|stage name|;|pen name|nom de plume|;|nom de clavier|nom de Web|;|nom de guerre}}\n#: {{cot|en|alias|;|nickname|moniker|handle}}\n#: {{ux|en|The Reverend Charles Lutwidge Dodgson wrote \"Alice's Adventures in Wonderland\" under the '''pseudonym''' Lewis Carroll.}}\n#* {{quote-book|en|year=c. 1911|author=w:H. G. Wells|title=s:The Obliterated Man|text=I doubt, indeed, whether I should not abandon the struggle altogether—leave this sad world of ordinary life for which I am so ill fitted, abandon the name of Cummins for some professional '''pseudonym''', complete my self-effacement, and—a thing of tricks and tatters, of posing and pretence—go upon the stage.}}\n#* {{quote-book|en|year=1928|author=w:H.P. Lovecraft|title=s:Supernatural Horror in Literature|text=The best example of its literary use so far are the German novel ''The Golem'', by Gustav Meyrink, and the drama ''The Dybbuk'', by the jewish writer using the '''pseudonym''' \"Ansky\".}}\n#* {{quote-song|en|year=1980|author=w:Kate Bush|title={{w|Babooshka (song)|Babooshka}}|passage=She wanted to test her husband / She knew exactly what to do / A '''pseudonym''' to fool him}}\n#* {{quote-journal|en|author=Nico Lang|title=“Simply Trying to Exist”: How Trans Americans Are Navigating the Confusion and Chaos of Trump’s Passport Policy|magazine={{w|Them (magazine)|Them}}|url=https://www.them.us/story/trans-americans-navigating-trump-passport-policy-changes-documents-gender-markers|date=2025-03-03|passage=“I, at first, tried to say, ‘Well, maybe it was an accident. Maybe it got stuck in a printer.’ That was my first thought,” Parker, who requested to go by a '''pseudonym''' due to fear of retaliation, tells ''Them''.|archiveurl=https://web.archive.org/web/20250404232424/https://www.them.us/story/trans-americans-navigating-trump-passport-policy-changes-documents-gender-markers}}\n\n=====Derived terms=====\n{{col|en\n|pseudonymic\n|pseudonymisation\n|pseudonymise\n|pseudonymiser\n|pseudonymization\n|pseudonymize\n|pseudonymizer\n|pseudonymousness\n|pseudonymity\n|pseudonymized\n|pseudonymous\n|pseudonymously\n}}\n\n=====Translations=====\n{{trans-top|fictitious name (more literally, a false name)}}\n* Afrikaans: {{t|af|skuilnaam}}\n* Albanian: {{t+|sq|pseudonim|m}}, {{t|sq|emër i rremë|m}}\n* Arabic: {{t|ar|اِسْم مُسْتَعَار|m}}\n* Armenian: {{t+|hy|կեղծանուն}}\n* Azerbaijani: {{t|az|təxəllüs}}\n* Belarusian: {{t|be|псеўдані́м|m}}\n* Breton: {{t+|br|anv-pluenn|m}}\n* Bulgarian: {{t+|bg|псевдони́м|m}}\n* Catalan: {{t+|ca|pseudònim|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|假名|tr=jiǎmíng}} {{q|fake name}}, {{t+|cmn|化名|tr=huàmíng}} {{q|assumed name}}, {{t+|cmn|筆名|tr=bǐmíng}} {{q|pen name}}, {{t+|cmn|藝名|tr=yìmíng}} {{q|stage name}}\n* Czech: {{t+|cs|pseudonym|m}}\n* Danish: {{t|da|pseudonym|n}}\n* Dutch: {{t+|nl|pseudoniem|n}}, {{t+|nl|schuilnaam|m}}, {{t+|nl|deknaam|m}}\n* Esperanto: {{t+|eo|pseŭdonimo}}, {{t+|eo|kaŝnomo}}\n* Estonian: {{t|et|varjunimi}}, {{t|et|pseudonüüm}}\n* Finnish: {{t+|fi|salanimi}}, {{t+|fi|nimimerkki}}, {{t+|fi|pseudonyymi}}\n* French: {{t+|fr|pseudonyme|id=Q61002|m}}, {{t+|fr|nom de guerre|m}}\n* Georgian: {{t+|ka|ფსევდონიმი}}\n* German: {{t+|de|Pseudonym|n}}\n* Greek: {{t+|el|ψευδώνυμο|n}}\n* Gujarati: {{t|gu|તખલ્લુસ|m}}\n* Hindi: {{t|hi|छद्मनाम|m}}, {{t|hi|तख़ल्लुस|m}}\n* Hungarian: {{t+|hu|álnév}}\n* Icelandic: {{t|is|höfundarnafn|n}}, {{t|is|dulnefni|n}}, {{t|is|leyninafn|n}}\n* Ido: {{t+|io|pseudonimo}}\n* Indonesian: {{t+|id|pseudonim}}\n* Irish: {{t|ga|ainm bréige|m}}, {{t|ga|ainm cleite|m}} {{q|pen name}}\n* Italian: {{t+|it|pseudonimo|id=Q61002|m}}\n* Japanese: {{t+|ja|仮名|tr=かめい, kamei}}, {{t+|ja|偽名|tr=ぎめい, gimei}}, {{t+|ja|変名|tr=へんめい, henmei}}, {{t+|ja|雅号|tr=がごう, gagō}}, {{t+|ja|筆名|tr=ひつめい, hitsumei}}, {{t+|ja|ペンネーム|tr=pennēmu}}, {{t+|ja|芸名|tr=geimei}}, {{t+|ja|武号}} {{q|used by a martial artist}}\n* Kazakh: {{t+|kk|бүркеншік ат}}, {{t|kk|лақап ат}}\n* Korean: {{t+|ko|익명(匿名)}}, {{t+|ko|필명(筆名)}}, {{t+|ko|가명(假名)}}\n* Kurdish:\n*: Central Kurdish: {{t|ckb|زِڕناو}}\n*: Northern Kurdish: {{t|kmr|zirrnav}}\n*: Southern Kurdish: {{t|sdh|زِڕناو}}\n* Latin: {{q|New Latin}} {{t|la|pseudōnymum|id=Q61002|n}}\n* Latvian: {{t+|lv|pseidonīms|m}}\n* Lithuanian: {{t|lt|slapyvardis|m}}, {{t|lt|pseudonimas|m}}\n* Macedonian: {{t|mk|псевдони́м|m}}\n* Norman: {{t|nrf|nom-d'plieunme|m}} {{q|Jersey; pen name}}\n* Norwegian:\n*: Bokmål: {{t+|nb|pseudonym|n}}, {{t|nb|psevdonym|n}}\n*: Nynorsk: {{t|nn|pseudonym|n}}, {{t|nn|psevdonym|n}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|نامِ مُسْتَعار}}\n* Polish: {{t+|pl|pseudonim|m}}\n* Portuguese: {{t+|pt|pseudónimo|m}} {{q|European Portuguese spelling}}, {{t+|pt|pseudônimo|m}} {{q|Brazilian spelling}}\n* Romanian: {{t+|ro|pseudonim|n}}\n* Russian: {{t+|ru|псевдони́м|m}}, {{t|ru|вы́мышленное и́мя|n}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|псеудо̀ним|m}}\n*: Latin: {{t+|sh|pseudònim|m}}\n* Sicilian: {{t|scn|psiudònimu|m}}\n* Slovak: {{t|sk|pseudonym|m}}\n* Slovene: {{t+|sl|psevdonim|m}}\n* Spanish: {{t+|es|seudónimo|m}}, {{t+|es|pseudónimo|m}}\n* Swahili: {{t+|sw|jina bandia}}\n* Swedish: {{t+|sv|pseudonym|c}}\n* Thai: {{t+|th|นามแฝง}}\n* Tibetan: {{t|bo|མིང་རྫུས་མ}}\n* Turkish: {{t+|tr|mahlas}}, {{t|tr|psödonim}}\n* Ukrainian: {{t|uk|псевдоні́м|m}}\n* Urdu: {{t|ur|عَرْف|m}}, {{t|ur|عُرْف|m}}, {{t|ur|تَخَلُّص|m}}\n* Uzbek: {{t+|uz|taxallus}}\n* Vietnamese: {{t+|vi|biệt hiệu}} ({{t|vi|別號}}), {{t+|vi|bút danh}} ({{t|vi|筆名}}), {{t+|vi|tên chữ}} ({{t|vi|[[𠸛]][[𡨸]]}}), {{t+|vi|tên tự}} ({{t|vi|[[𠸛]][[字]]}})\n* Welsh: {{t|cy|ffugenw|m}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/pseudonym",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "eponym",
    "surface": "eponym",
    "ipa": {
      "uk": "/ˈɛpənɪm/",
      "us": "/ˈɛpənɪm/"
    },
    "pos": "n",
    "rootIds": [
      "onym"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "词源名；被用作命名来源的人或物",
    "decomposition": [
      {
        "form": "epi",
        "lemma": "ἐπί（在…之上、朝向）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "安放在…之上"
      },
      {
        "form": "onym",
        "lemma": "ὄνυμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "名字·称号"
      }
    ],
    "morphemeGloss": "epi-(安放在…之上) + onym(名字)：名字被安放到某物之上的来源 → 被拿来命名的人或物，即命名来源、词源名",
    "mnemonic": "sandwich 这个词盖在三明治上，名字来自 Sandwich 伯爵——epi(安在…上) + onym(名字)：把名字“安”在食物上的那个人，就是这个词的 eponym",
    "examples": [
      {
        "en": "The Earl of Sandwich is the eponym of the food, since the dish carries his title.",
        "zh": "三明治这道菜以 Sandwich 伯爵的爵位命名，伯爵本人就是它的命名来源。"
      }
    ],
    "collocations": [
      "an eponym for the drug",
      "the eponym of the species",
      "an eponymous founder"
    ],
    "synonyms": [
      "name-giver",
      "eponymous source"
    ],
    "cognates": [
      "synonym",
      "acronym",
      "anonymous",
      "pseudonym"
    ],
    "irregularities": [
      "双向词义：eponym 既可指“拿来命名的源头”（Earl of Sandwich 是 sandwich 的 eponym），也可指“由某人名字命名的产物”（the drug is the eponym of its discoverer）；教学以“名字从谁身上落到谁头上”为轴，与 pseudonym(换掉本名的假名) 区分。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'eponym'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:éponyme<id:adjective>|tree=1}}\n{{bor+|en|fr|éponyme<id:person><t:eponymous person>}}, from the nominalization of the adjective {{m|fr|éponyme|id=adjective|t=eponymous}}, from {{der|en|la|epōnymus<pos:a>}}, from {{der|en|grc|ἐπώνῠμος<pos:a>}}, from {{af|nocat=1|grc|ἐπί<t:[[upon]], [[epi-]]>|ὄνυμα<t:[[name]]>|-ος<pos:suffix forming compound adjectives (often nominalizable)>}}. {{surf|en|epi-|-onym<id:-onymous>}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/eponym",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-credit",
    "type": "meaning-mcq",
    "wordIds": [
      "credit"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "credit",
    "options": [
      "难以置信的；极好的，了不起的",
      "信用；信贷额度；学分",
      "（书面）信任；采信",
      "可信的，可靠的"
    ],
    "optionWordIds": [
      "incredible",
      "credit",
      "credence",
      "credible"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-credit",
    "type": "spell",
    "wordIds": [
      "credit"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "信用；信贷额度；学分",
    "rootHint": "cred = 相信·信赖",
    "accepted": [
      "credit"
    ]
  },
  {
    "id": "cloze-cred-credit",
    "type": "cloze",
    "wordIds": [
      "credit"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The bank raised her ______ after she repaid every loan months ahead of schedule.",
    "requiredPos": "n",
    "correctWordId": "credit",
    "options": [
      "credulous",
      "credit",
      "incredible",
      "credible"
    ]
  },
  {
    "id": "mcq-credible",
    "type": "meaning-mcq",
    "wordIds": [
      "credible"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "credible",
    "options": [
      "轻信的，易上当的（贬）",
      "可信的，可靠的",
      "（书面）信任；采信",
      "难以置信的；极好的，了不起的"
    ],
    "optionWordIds": [
      "credulous",
      "credible",
      "credence",
      "incredible"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-credible",
    "type": "spell",
    "wordIds": [
      "credible"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "可信的，可靠的",
    "rootHint": "cred = 相信·信赖",
    "accepted": [
      "credible"
    ]
  },
  {
    "id": "cloze-cred-credible",
    "type": "cloze",
    "wordIds": [
      "credible"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The editor would print the story only if a ______ source confirmed the dates in the memo.",
    "requiredPos": "adj",
    "correctWordId": "credible",
    "options": [
      "credit",
      "oneiromancy",
      "credible",
      "credence"
    ]
  },
  {
    "id": "mcq-credence",
    "type": "meaning-mcq",
    "wordIds": [
      "credence"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "credence",
    "options": [
      "轻信的，易上当的（贬）",
      "难以置信的；极好的，了不起的",
      "（书面）信任；采信",
      "信用；信贷额度；学分"
    ],
    "optionWordIds": [
      "credulous",
      "incredible",
      "credence",
      "credit"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-credence",
    "type": "spell",
    "wordIds": [
      "credence"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（书面）信任；采信",
    "rootHint": "cred = 相信·信赖",
    "accepted": [
      "credence"
    ]
  },
  {
    "id": "cloze-cred-credence",
    "type": "cloze",
    "wordIds": [
      "credence"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new excavation findings lent ______ to the claim that the port once traded with Egypt.",
    "requiredPos": "n",
    "correctWordId": "credence",
    "options": [
      "credulous",
      "credible",
      "incredible",
      "credence"
    ]
  },
  {
    "id": "mcq-credulous",
    "type": "meaning-mcq",
    "wordIds": [
      "credulous"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "credulous",
    "options": [
      "难以置信的；极好的，了不起的",
      "（书面）信任；采信",
      "轻信的，易上当的（贬）",
      "可信的，可靠的"
    ],
    "optionWordIds": [
      "incredible",
      "credence",
      "credulous",
      "credible"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-credulous",
    "type": "spell",
    "wordIds": [
      "credulous"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "轻信的，易上当的（贬）",
    "rootHint": "cred = 相信·信赖",
    "accepted": [
      "credulous"
    ]
  },
  {
    "id": "cloze-cred-credulous",
    "type": "cloze",
    "wordIds": [
      "credulous"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The fraudster kept targeting the club’s most ______ members with fake prize notices.",
    "requiredPos": "adj",
    "correctWordId": "credulous",
    "options": [
      "credit",
      "credence",
      "liberate",
      "credulous"
    ]
  },
  {
    "id": "mcq-incredible",
    "type": "meaning-mcq",
    "wordIds": [
      "incredible"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "incredible",
    "options": [
      "信用；信贷额度；学分",
      "轻信的，易上当的（贬）",
      "（书面）信任；采信",
      "难以置信的；极好的，了不起的"
    ],
    "optionWordIds": [
      "credit",
      "credulous",
      "credence",
      "incredible"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-incredible",
    "type": "spell",
    "wordIds": [
      "incredible"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "难以置信的；极好的，了不起的",
    "rootHint": "cred = 相信·信赖",
    "accepted": [
      "incredible"
    ]
  },
  {
    "id": "cloze-cred-incredible",
    "type": "cloze",
    "wordIds": [
      "incredible"
    ],
    "rootIds": [
      "cred"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The piano student played the whole sonata from memory, an ______ feat for a seven-year-old.",
    "requiredPos": "adj",
    "correctWordId": "incredible",
    "options": [
      "credence",
      "rupture",
      "credit",
      "incredible"
    ]
  },
  {
    "id": "mm-cred",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "cred"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cred' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cred",
    "options": [
      "相信·信赖",
      "字母·文句",
      "粪肥·腐殖",
      "迟晚·滞后"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-cantata",
    "type": "meaning-mcq",
    "wordIds": [
      "cantata"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cantata",
    "options": [
      "圣歌，赞美歌",
      "咒语，符咒（有节奏的念诵）",
      "（长诗的）章，歌",
      "康塔塔，声乐套曲"
    ],
    "optionWordIds": [
      "canticle",
      "incantation",
      "canto",
      "cantata"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-cantata",
    "type": "spell",
    "wordIds": [
      "cantata"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "康塔塔，声乐套曲",
    "rootHint": "can = 高歌·鸣唱",
    "accepted": [
      "cantata"
    ]
  },
  {
    "id": "cloze-can-cantata",
    "type": "cloze",
    "wordIds": [
      "cantata"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The choir sang a festive ______ for four soloists and a chamber orchestra on Christmas Eve.",
    "requiredPos": "n",
    "correctWordId": "cantata",
    "options": [
      "cantata",
      "intranasal",
      "recant",
      "diploid"
    ]
  },
  {
    "id": "mcq-incantation",
    "type": "meaning-mcq",
    "wordIds": [
      "incantation"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "incantation",
    "options": [
      "公开撤回（言论、信仰）；放弃",
      "圣歌，赞美歌",
      "咒语，符咒（有节奏的念诵）",
      "（长诗的）章，歌"
    ],
    "optionWordIds": [
      "recant",
      "canticle",
      "incantation",
      "canto"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-incantation",
    "type": "spell",
    "wordIds": [
      "incantation"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "咒语，符咒（有节奏的念诵）",
    "rootHint": "can = 高歌·鸣唱",
    "accepted": [
      "incantation"
    ]
  },
  {
    "id": "cloze-can-incantation",
    "type": "cloze",
    "wordIds": [
      "incantation"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The old woman muttered a rhythmic ______ over the herbs to drive sickness from the house.",
    "requiredPos": "n",
    "correctWordId": "incantation",
    "options": [
      "incantation",
      "recant",
      "virescent",
      "innocent"
    ]
  },
  {
    "id": "mcq-recant",
    "type": "meaning-mcq",
    "wordIds": [
      "recant"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "recant",
    "options": [
      "（长诗的）章，歌",
      "圣歌，赞美歌",
      "康塔塔，声乐套曲",
      "公开撤回（言论、信仰）；放弃"
    ],
    "optionWordIds": [
      "canto",
      "canticle",
      "cantata",
      "recant"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-recant",
    "type": "spell",
    "wordIds": [
      "recant"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "公开撤回（言论、信仰）；放弃",
    "rootHint": "can = 高歌·鸣唱",
    "accepted": [
      "recant"
    ]
  },
  {
    "id": "cloze-can-recant",
    "type": "cloze",
    "wordIds": [
      "recant"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the witness saw the security footage, he agreed to ______ the story he had told police.",
    "requiredPos": "v",
    "correctWordId": "recant",
    "options": [
      "canticle",
      "canto",
      "incantation",
      "recant"
    ]
  },
  {
    "id": "mcq-canto",
    "type": "meaning-mcq",
    "wordIds": [
      "canto"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canto",
    "options": [
      "咒语，符咒（有节奏的念诵）",
      "公开撤回（言论、信仰）；放弃",
      "（长诗的）章，歌",
      "圣歌，赞美歌"
    ],
    "optionWordIds": [
      "incantation",
      "recant",
      "canto",
      "canticle"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-canto",
    "type": "spell",
    "wordIds": [
      "canto"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（长诗的）章，歌",
    "rootHint": "can = 高歌·鸣唱",
    "accepted": [
      "canto"
    ]
  },
  {
    "id": "cloze-can-canto",
    "type": "cloze",
    "wordIds": [
      "canto"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Each seminar this term examines one ______ of Dante’s long journey through the afterlife.",
    "requiredPos": "n",
    "correctWordId": "canto",
    "options": [
      "converse",
      "recant",
      "planar",
      "canto"
    ]
  },
  {
    "id": "mcq-canticle",
    "type": "meaning-mcq",
    "wordIds": [
      "canticle"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canticle",
    "options": [
      "圣歌，赞美歌",
      "（长诗的）章，歌",
      "咒语，符咒（有节奏的念诵）",
      "康塔塔，声乐套曲"
    ],
    "optionWordIds": [
      "canticle",
      "canto",
      "incantation",
      "cantata"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-canticle",
    "type": "spell",
    "wordIds": [
      "canticle"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "圣歌，赞美歌",
    "rootHint": "can = 高歌·鸣唱",
    "accepted": [
      "canticle"
    ]
  },
  {
    "id": "cloze-can-canticle",
    "type": "cloze",
    "wordIds": [
      "canticle"
    ],
    "rootIds": [
      "can"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The nuns rose at dawn to sing an ancient ______ of praise in the quiet chapel.",
    "requiredPos": "n",
    "correctWordId": "canticle",
    "options": [
      "recant",
      "rescind",
      "suppress",
      "canticle"
    ]
  },
  {
    "id": "mm-can",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "can"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "can",
    "options": [
      "搅乱·浑浊",
      "高歌·鸣唱",
      "真实",
      "自由·解放"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-canine",
    "type": "meaning-mcq",
    "wordIds": [
      "canine"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canine",
    "options": [
      "犬科动物",
      "金丝雀",
      "暴民，下层人（贬）",
      "犬的；犬科的；似犬的"
    ],
    "optionWordIds": [
      "canid",
      "canary",
      "canaille",
      "canine"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-canine",
    "type": "spell",
    "wordIds": [
      "canine"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "犬的；犬科的；似犬的",
    "rootHint": "can-dog = 犬·忠犬",
    "accepted": [
      "canine"
    ]
  },
  {
    "id": "cloze-can-dog-canine",
    "type": "cloze",
    "wordIds": [
      "canine"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new volunteers learned to read each ______ visitor’s posture before opening the kennel door.",
    "requiredPos": "adj",
    "correctWordId": "canine",
    "options": [
      "canine",
      "canary",
      "canid",
      "canicule"
    ]
  },
  {
    "id": "mcq-canary",
    "type": "meaning-mcq",
    "wordIds": [
      "canary"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canary",
    "options": [
      "伏天，酷暑期",
      "暴民，下层人（贬）",
      "犬的；犬科的；似犬的",
      "金丝雀"
    ],
    "optionWordIds": [
      "canicule",
      "canaille",
      "canine",
      "canary"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-canary",
    "type": "spell",
    "wordIds": [
      "canary"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "金丝雀",
    "rootHint": "can-dog = 犬·忠犬",
    "accepted": [
      "canary"
    ]
  },
  {
    "id": "cloze-can-dog-canary",
    "type": "cloze",
    "wordIds": [
      "canary"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The miner tied a ______ to the cage’s perch, knowing the bird would fall silent in bad air.",
    "requiredPos": "n",
    "correctWordId": "canary",
    "options": [
      "nutritious",
      "canine",
      "spermatic",
      "canary"
    ]
  },
  {
    "id": "mcq-canicule",
    "type": "meaning-mcq",
    "wordIds": [
      "canicule"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canicule",
    "options": [
      "犬的；犬科的；似犬的",
      "暴民，下层人（贬）",
      "伏天，酷暑期",
      "金丝雀"
    ],
    "optionWordIds": [
      "canine",
      "canaille",
      "canicule",
      "canary"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-canicule",
    "type": "spell",
    "wordIds": [
      "canicule"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "伏天，酷暑期",
    "rootHint": "can-dog = 犬·忠犬",
    "accepted": [
      "canicule"
    ]
  },
  {
    "id": "cloze-can-dog-canicule",
    "type": "cloze",
    "wordIds": [
      "canicule"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Every August the ______ drives office workers to the river in the late afternoon.",
    "requiredPos": "n",
    "correctWordId": "canicule",
    "options": [
      "canine",
      "adumbrate",
      "canicule",
      "maneuver"
    ]
  },
  {
    "id": "mcq-canid",
    "type": "meaning-mcq",
    "wordIds": [
      "canid"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canid",
    "options": [
      "金丝雀",
      "犬科动物",
      "暴民，下层人（贬）",
      "犬的；犬科的；似犬的"
    ],
    "optionWordIds": [
      "canary",
      "canid",
      "canaille",
      "canine"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-canid",
    "type": "spell",
    "wordIds": [
      "canid"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "犬科动物",
    "rootHint": "can-dog = 犬·忠犬",
    "accepted": [
      "canid"
    ]
  },
  {
    "id": "cloze-can-dog-canid",
    "type": "cloze",
    "wordIds": [
      "canid"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Biologists confirmed the tracks belonged to a wild ______, most likely a red fox.",
    "requiredPos": "n",
    "correctWordId": "canid",
    "options": [
      "canine",
      "canid",
      "prescient",
      "colorful"
    ]
  },
  {
    "id": "mcq-canaille",
    "type": "meaning-mcq",
    "wordIds": [
      "canaille"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canaille",
    "options": [
      "暴民，下层人（贬）",
      "犬的；犬科的；似犬的",
      "伏天，酷暑期",
      "金丝雀"
    ],
    "optionWordIds": [
      "canaille",
      "canine",
      "canicule",
      "canary"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-canaille",
    "type": "spell",
    "wordIds": [
      "canaille"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "暴民，下层人（贬）",
    "rootHint": "can-dog = 犬·忠犬",
    "accepted": [
      "canaille"
    ]
  },
  {
    "id": "cloze-can-dog-canaille",
    "type": "cloze",
    "wordIds": [
      "canaille"
    ],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The pamphlet blamed the riot on the ______, whom it described as drunk and lawless.",
    "requiredPos": "n",
    "correctWordId": "canaille",
    "options": [
      "morphological",
      "canine",
      "canaille",
      "prenatal"
    ]
  },
  {
    "id": "mm-can-dog",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "can-dog"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-dog' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "can-dog",
    "options": [
      "放牧·喂养",
      "山峦·峰",
      "突出·耸立",
      "犬·忠犬"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-cane",
    "type": "meaning-mcq",
    "wordIds": [
      "cane"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cane",
    "options": [
      "大炮，加农炮",
      "手杖；甘蔗；藤条",
      "（金属）罐，筒，容器",
      "准则，规范；正典"
    ],
    "optionWordIds": [
      "cannon",
      "cane",
      "canister",
      "canon"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-cane",
    "type": "spell",
    "wordIds": [
      "cane"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "手杖；甘蔗；藤条",
    "rootHint": "can-reed = 芦苇·管",
    "accepted": [
      "cane"
    ]
  },
  {
    "id": "cloze-can-reed-cane",
    "type": "cloze",
    "wordIds": [
      "cane"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Grandfather refused a wheelchair and walked everywhere with his own carved ______.",
    "requiredPos": "n",
    "correctWordId": "cane",
    "options": [
      "cane",
      "despond",
      "oval",
      "aposematic"
    ]
  },
  {
    "id": "mcq-canon",
    "type": "meaning-mcq",
    "wordIds": [
      "canon"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canon",
    "options": [
      "（金属）罐，筒，容器",
      "美人蕉（多年生观赏植物）",
      "大炮，加农炮",
      "准则，规范；正典"
    ],
    "optionWordIds": [
      "canister",
      "canna",
      "cannon",
      "canon"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-canon",
    "type": "spell",
    "wordIds": [
      "canon"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "准则，规范；正典",
    "rootHint": "can-reed = 芦苇·管",
    "accepted": [
      "canon"
    ]
  },
  {
    "id": "cloze-can-reed-canon",
    "type": "cloze",
    "wordIds": [
      "canon"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Scholars still debate which ancient letters belong in the Christian ______.",
    "requiredPos": "n",
    "correctWordId": "canon",
    "options": [
      "converse",
      "canon",
      "unique",
      "planetary"
    ]
  },
  {
    "id": "mcq-canister",
    "type": "meaning-mcq",
    "wordIds": [
      "canister"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canister",
    "options": [
      "美人蕉（多年生观赏植物）",
      "手杖；甘蔗；藤条",
      "大炮，加农炮",
      "（金属）罐，筒，容器"
    ],
    "optionWordIds": [
      "canna",
      "cane",
      "cannon",
      "canister"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-canister",
    "type": "spell",
    "wordIds": [
      "canister"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（金属）罐，筒，容器",
    "rootHint": "can-reed = 芦苇·管",
    "accepted": [
      "canister"
    ]
  },
  {
    "id": "cloze-can-reed-canister",
    "type": "cloze",
    "wordIds": [
      "canister"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The explorer refilled her stove from a small fuel ______ before the climb.",
    "requiredPos": "n",
    "correctWordId": "canister",
    "options": [
      "veracious",
      "admit",
      "translucent",
      "canister"
    ]
  },
  {
    "id": "mcq-cannon",
    "type": "meaning-mcq",
    "wordIds": [
      "cannon"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cannon",
    "options": [
      "准则，规范；正典",
      "大炮，加农炮",
      "美人蕉（多年生观赏植物）",
      "（金属）罐，筒，容器"
    ],
    "optionWordIds": [
      "canon",
      "cannon",
      "canna",
      "canister"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-cannon",
    "type": "spell",
    "wordIds": [
      "cannon"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "大炮，加农炮",
    "rootHint": "can-reed = 芦苇·管",
    "accepted": [
      "cannon"
    ]
  },
  {
    "id": "cloze-can-reed-cannon",
    "type": "cloze",
    "wordIds": [
      "cannon"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "From the cliff-top battery the soldiers fired a single ______ at the retreating ship.",
    "requiredPos": "n",
    "correctWordId": "cannon",
    "options": [
      "cannon",
      "coplanar",
      "remonstrate",
      "monogamous"
    ]
  },
  {
    "id": "mcq-canna",
    "type": "meaning-mcq",
    "wordIds": [
      "canna"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "canna",
    "options": [
      "大炮，加农炮",
      "美人蕉（多年生观赏植物）",
      "（金属）罐，筒，容器",
      "准则，规范；正典"
    ],
    "optionWordIds": [
      "cannon",
      "canna",
      "canister",
      "canon"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-canna",
    "type": "spell",
    "wordIds": [
      "canna"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "美人蕉（多年生观赏植物）",
    "rootHint": "can-reed = 芦苇·管",
    "accepted": [
      "canna"
    ]
  },
  {
    "id": "cloze-can-reed-canna",
    "type": "cloze",
    "wordIds": [
      "canna"
    ],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Along the pond edge the gardener planted ______ whose broad red flowers feed the hummingbirds.",
    "requiredPos": "n",
    "correctWordId": "canna",
    "options": [
      "nocuous",
      "canna",
      "manifest",
      "export"
    ]
  },
  {
    "id": "mm-can-reed",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "can-reed"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'can-reed' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "can-reed",
    "options": [
      "心·心智",
      "鸟卵·蛋",
      "芦苇·管",
      "意志·心愿"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-synonym",
    "type": "meaning-mcq",
    "wordIds": [
      "synonym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "synonym",
    "options": [
      "词源名；被用作命名来源的人或物",
      "笔名，假名",
      "匿名的，不具名的",
      "同义词"
    ],
    "optionWordIds": [
      "eponym",
      "pseudonym",
      "anonymous",
      "synonym"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-synonym",
    "type": "spell",
    "wordIds": [
      "synonym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "同义词",
    "rootHint": "onym = 名字·称号",
    "accepted": [
      "synonym"
    ]
  },
  {
    "id": "cloze-onym-synonym",
    "type": "cloze",
    "wordIds": [
      "synonym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The teacher asked for a ______ for “happy” so the essay would not repeat the same word.",
    "requiredPos": "n",
    "correctWordId": "synonym",
    "options": [
      "unanimous",
      "synonym",
      "anonymous",
      "malevolent"
    ]
  },
  {
    "id": "mcq-acronym",
    "type": "meaning-mcq",
    "wordIds": [
      "acronym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "acronym",
    "options": [
      "笔名，假名",
      "同义词",
      "词源名；被用作命名来源的人或物",
      "首字母缩略词"
    ],
    "optionWordIds": [
      "pseudonym",
      "synonym",
      "eponym",
      "acronym"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-acronym",
    "type": "spell",
    "wordIds": [
      "acronym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "首字母缩略词",
    "rootHint": "onym = 名字·称号",
    "accepted": [
      "acronym"
    ]
  },
  {
    "id": "cloze-onym-acronym",
    "type": "cloze",
    "wordIds": [
      "acronym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "NASA is an ______ built from the first letters of the agency’s full name.",
    "requiredPos": "n",
    "correctWordId": "acronym",
    "options": [
      "expel",
      "acronym",
      "videlicet",
      "anonymous"
    ]
  },
  {
    "id": "mcq-anonymous",
    "type": "meaning-mcq",
    "wordIds": [
      "anonymous"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anonymous",
    "options": [
      "匿名的，不具名的",
      "首字母缩略词",
      "同义词",
      "笔名，假名"
    ],
    "optionWordIds": [
      "anonymous",
      "acronym",
      "synonym",
      "pseudonym"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-anonymous",
    "type": "spell",
    "wordIds": [
      "anonymous"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "匿名的，不具名的",
    "rootHint": "onym = 名字·称号",
    "accepted": [
      "anonymous"
    ]
  },
  {
    "id": "cloze-onym-anonymous",
    "type": "cloze",
    "wordIds": [
      "anonymous"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The museum received an ______ letter praising the new wing but naming no sender.",
    "requiredPos": "adj",
    "correctWordId": "anonymous",
    "options": [
      "acronym",
      "pseudonym",
      "synonym",
      "anonymous"
    ]
  },
  {
    "id": "mcq-pseudonym",
    "type": "meaning-mcq",
    "wordIds": [
      "pseudonym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pseudonym",
    "options": [
      "首字母缩略词",
      "笔名，假名",
      "匿名的，不具名的",
      "同义词"
    ],
    "optionWordIds": [
      "acronym",
      "pseudonym",
      "anonymous",
      "synonym"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-pseudonym",
    "type": "spell",
    "wordIds": [
      "pseudonym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "笔名，假名",
    "rootHint": "onym = 名字·称号",
    "accepted": [
      "pseudonym"
    ]
  },
  {
    "id": "cloze-onym-pseudonym",
    "type": "cloze",
    "wordIds": [
      "pseudonym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Writing under a ______, the shy author sold far more novels than under her own name.",
    "requiredPos": "n",
    "correctWordId": "pseudonym",
    "options": [
      "gyrate",
      "portable",
      "anonymous",
      "pseudonym"
    ]
  },
  {
    "id": "mcq-eponym",
    "type": "meaning-mcq",
    "wordIds": [
      "eponym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "eponym",
    "options": [
      "首字母缩略词",
      "匿名的，不具名的",
      "词源名；被用作命名来源的人或物",
      "同义词"
    ],
    "optionWordIds": [
      "acronym",
      "anonymous",
      "eponym",
      "synonym"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-eponym",
    "type": "spell",
    "wordIds": [
      "eponym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "词源名；被用作命名来源的人或物",
    "rootHint": "onym = 名字·称号",
    "accepted": [
      "eponym"
    ]
  },
  {
    "id": "cloze-onym-eponym",
    "type": "cloze",
    "wordIds": [
      "eponym"
    ],
    "rootIds": [
      "onym"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The dish is said to take its name from an earl, making the earl its ______.",
    "requiredPos": "n",
    "correctWordId": "eponym",
    "options": [
      "omniscient",
      "adverse",
      "eponym",
      "anonymous"
    ]
  },
  {
    "id": "mm-onym",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "onym"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'onym' group-24"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "onym",
    "options": [
      "肉身·血肉",
      "道路·行程",
      "单一·合一",
      "名字·称号"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-cred-credit",
    "translation": "在她提前数月还清每笔贷款后，银行提高了她的信贷额度。",
    "explanation": "raised her ____ 中空位是单数名词，after she repaid every loan 与 months ahead of schedule 说明它与按时还款表现挂钩，The bank 把场景锁定在金融授信；cred-(被相信) + -it(状态) 即“可被兑付的信任”，故选 credit；本根另一个名词 credence 指“相信”这一心理状态，固定用于 give / lend credence to，既不能被银行 raised，也不随还款行为提高。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-cred-credible",
    "translation": "只有当可靠来源证实备忘录中的日期后，编辑才会刊登这篇报道。",
    "explanation": "a ____ source 中空位是形容词修饰名词，The editor would print 与 only if 说明这是一道新闻真实性的门槛，confirmed the dates 是可核验的事实；cred-(相信) + -ible(能被…的) 即“能被人相信的”，故选 credible；credulous 通常修饰“人”且指信得太快（贬），不能修饰 source，incredible 意为不可信的，会让 only if 的条件自相矛盾。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-cred-credence",
    "translation": "新的发掘发现让“这个港口曾与埃及通商”的说法多了几分可信度。",
    "explanation": "lent ____ to the claim 是固定框架，空位需单数名词，且宾语是说法而非物品，The new excavation findings 是提供支持的证据；cred-(相信) + -ence(状态) 即“被采信的状态”，故选 credence；credit 虽同为名词，但指“信用、学分、信贷”，与 lend 连用会变成“把功劳记给某人”，无法表达证据使说法更可信。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-cred-credulous",
    "translation": "骗子一直用虚假中奖通知，专挑俱乐部里最轻信的成员下手。",
    "explanation": "the club’s most ____ members 中空位是形容词最高级修饰人，The fraudster kept targeting 与 fake prize notices 说明受害者是不加辨别就相信的人；cred-(相信) + -ulous(倾向于…的) 即“总倾向于相信”，故选 credulous；credible 描述证据或说法“值得相信”，不能修饰成员的受骗倾向，incredible 是“难以置信的”，与“上当”之间没有因果。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-cred-incredible",
    "translation": "那个七岁的钢琴学生凭记忆弹完了整首奏鸣曲，这对她来说是不可思议的成就。",
    "explanation": "an ____ feat for a seven-year-old 中空位是形容词修饰名词 feat，played the whole sonata from memory 与 seven-year-old 形成年龄与难度的反差；in-(不) + cred(相信) + -ible(能被…的) 即“好到不敢相信”，故选 incredible；credible 只是“可信的”，放在 feat 前是普通评价，表达不出年龄反差带来的震惊，credulous 修饰“人”而非成就。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-cantata",
    "translation": "圣诞夜，合唱团为四名独唱歌手和一支室内乐队演唱了一首欢快的康塔塔。",
    "explanation": "sang a festive ____ 中空位是单数名词，for four soloists and a chamber orchestra 说明这是一部配独唱与乐队的完整声乐作品，The choir 与 Christmas Eve 锁定教堂演出；cant-(唱) + -ata(意大利语作品尾) 即“被唱出来的作品”，故选 cantata；canticle 是短小的会众圣歌，不会配四名独唱与乐队，canto 是长诗的章，与 orchestra 无法搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-incantation",
    "translation": "老妇人在草药上方低声念诵一段有节奏的咒语，要把病痛赶出屋子。",
    "explanation": "muttered a rhythmic ____ 中空位是单数名词，rhythmic 与 muttered 说明它是有韵律的念诵，over the herbs 与 drive sickness 设定了施法场景；in-(对着) + cant(唱) + -ation(行为) 即“对着某物唱念”，故选 incantation；cantata 与 canticle 都是正式演唱的音乐作品，不会被 muttered over the herbs，canto 是诗歌的章，不能驱赶病痛。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-recant",
    "translation": "看到监控录像后，证人同意撤回他先前告诉警方的说法。",
    "explanation": "agreed to 后需要动词，the story he had told police 是它的宾语，After the witness saw the security footage 说明新证据使旧话作废；re-(回) + cant(唱) 即“把唱出去的话唱回来”，故选 recant；本根其余四词均为名词，无法填在 to 之后，词性隔离即排除全部干扰。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-canto",
    "translation": "本学期每节研讨课精读但丁《神曲》中关于死后旅程的一“歌”。",
    "explanation": "examines one ____ 中空位是单数名词，one 提示长篇作品的分段单位，Dante’s long journey 与 each seminar 指向但丁长诗的章节；cant-(唱) + -o(意大利语名词尾) 即长诗中可唱诵的一段，故选 canto；cantata 是独立的声乐作品，canticle 是礼拜短歌，都不能被 Dante’s long journey 切成 many segments。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-canticle",
    "translation": "修女们黎明起身，在安静的小教堂里唱起一首古老的赞美圣歌。",
    "explanation": "rose at dawn to sing an ancient ____ 中空位是单数名词，in the quiet chapel 与 of praise 指明礼拜用的短歌，The nuns 与无乐队编制暗示靠人声齐唱；cant-(唱) + -icle(指小) 即短小的唱诵，故选 canticle；cantata 是带独唱与乐队的大型作品，与修女无伴奏齐唱的场景不符，canto 是长诗的章，不能在教堂中被 sing。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-dog-canine",
    "translation": "新来的志愿者在打开狗舍门之前，先学会读懂每一只犬科住客的姿态。",
    "explanation": "each ____ visitor’s posture 中空位是形容词修饰名词 visitor，opened the kennel door 与 volunteers 把场景锁定在犬舍照护，read each visitor’s posture 是上岗前的必修训练；can-(犬) + -ine(属于…的) 即“属于犬的”，故选 canine；本根其余四词在台账中均为名词，无法放在 visitor 前作定语，词性隔离即排除全部干扰。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-dog-canary",
    "translation": "矿工把一只金丝雀系在笼中栖木上，他知道空气变坏时鸟会安静下来。",
    "explanation": "tied a ____ to the perch 中空位是单数名词，The miner 与 fall silent in bad air 指向矿井瓦斯预警这一历史场景，the bird 一词直接点明答案是鸟；can-(犬，经“多犬之岛”的地名而来) + -ary(来自…之地) 即加那利群岛的鸟，故选 canary；canid 与 canine 是犬科动物、canicule 是酷暑期，都不会被矿工当作气体检測器。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-dog-canicule",
    "translation": "每年八月，伏天的酷热把上班族赶到傍晚的河边。",
    "explanation": "Every August the ____ drives office workers 中空位是单数名词作主语，drives…to the river 与 in the late afternoon 说明它是逼人避暑的天气现象，Every August 给出季节坐标；cani-(大犬座 Sirius“狗星”) + -cule(指小) 即“狗星升起的时节”，故选 canicule；canid 是动物、canary 是鸟、canaille 是人群，都不能 drives office workers 去河边。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-dog-canid",
    "translation": "生物学家确认这些足迹属于一只野生犬科动物，很可能是赤狐。",
    "explanation": "belonged to a wild ____ 中空位是单数名词，Biologists confirmed 与 most likely a red fox 是分类学判断，tracks 是野外动物留下的痕迹；can-(犬) + -id(科属成员) 即犬科一员，故选 canid；本根台账中 canine 的词性是形容词，a wild ____ 后需要名词，词性隔离即排除 canine，canary 是鸟、canaille 指人群，都不可能留下兽迹。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-dog-canaille",
    "translation": "那份小册子把骚乱归咎于暴民，称他们醉酒且无法无天。",
    "explanation": "blamed the riot on the ____ 中空位是单数名词作介词宾语，whom it described as drunk and lawless 说明被指认的是一群行为粗暴的人，The pamphlet 与 blamed 设定了推诿责任的立场；can-(犬) + -aille(法语集合尾) 即“一群狗一样的人”，故选 canaille；canid 与 canary 是动物，不能作 whom 的先行词，canicule 是天气现象，同样不能被描述为 drunk and lawless。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-reed-cane",
    "translation": "爷爷不肯坐轮椅，拄着自己亲手削的木手杖走遍了整个镇子。",
    "explanation": "with his own carved ____ 中空位是单数名词，refused a wheelchair 与 walked everywhere 说明它替代轮椅用来支撑行走，carved 指向木制日常器具；can-(芦苇·杆，一根中空直杆) + -e(词尾) 即“一根杆子”，故选 cane；canon 是抽象准则、canister 是容器、cannon 是武器、canna 是植物，都不能被 carved 后拿来走路。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-reed-canon",
    "translation": "学者们至今仍在争论哪些古代书信应当被列入基督教正典。",
    "explanation": "belong in the Christian ____ 中空位是单数名词，Scholars still debate 与 ancient letters 说明争论的是“哪些文本被承认”，the Christian 限定范围；can-(芦苇做的直尺) + -on(名词尾) 即“衡量文本取舍的标准”，故选 canon；cane 是手杖或甘蔗，装不进文本集合，canister / cannon / canna 分别是容器、武器、植物，与 letters 无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-reed-canister",
    "translation": "登山前，探险者用一小罐燃料重新装满了她的炉子。",
    "explanation": "from a small fuel ____ 中空位是单数名词，refilled her stove 说明容器里装的是驱动炉子的燃料，before the climb 设定了野外补给场景；can-(管、筒) + -ister(容器) 即管状容器，故选 canister；cannon 是武器、canna 是植物，装不下 fuel，cane 是杆子，不能 refill a stove。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-reed-cannon",
    "translation": "岸防炮台上，士兵们朝撤退的船只开了一炮。",
    "explanation": "fired a single ____ 中空位是单数名词作宾语，From the cliff-top battery 与 at the retreating ship 是海防作战场景，fired 直接限定它是一件发射武器；cann-(管、筒) + -one(指大) 即“一根大管子”，故选 cannon；canister 虽可被 held 却不能 fired，cane 与 canna 是杆与植物，canon 是抽象准则，均不作 fired 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-can-reed-canna",
    "translation": "花园沿着池塘边种满了美人蕉，宽大的红花为蜂鸟提供食物。",
    "explanation": "planted ____ whose broad red flowers 中空位是单数名词作宾语，whose broad red flowers feed the hummingbirds 是观赏花卉的典型线索，Along the pond edge 给出栽种位置；cann-(芦苇) + -a(植物名词尾) 即“像芦苇的观赏植物”，故选 canna；cane 也可指植物，但取甘蔗或芦苇杆义，不会有 broad red flowers，canon、canister、cannon 分别是准则、容器、武器，与 flowers 无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-onym-synonym",
    "translation": "老师要求给出“happy”的一个同义词，好让作文不再重复同一个词。",
    "explanation": "a ____ for “happy” 中空位是单数名词，so the essay would not repeat the same word 说明它必须与 happy 意思相近，The teacher 与 asked 设定了词汇练习场景；syn-(共同) + onym(名字) 即“共用一个意思的名字”，故选 synonym；pseudonym 指笔名或假名，虽同为名词却与 happy 的意义无关，acronym 由首字母拼成，eponym 是命名来源，都不能替代 happy 的意思。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-onym-acronym",
    "translation": "NASA 是由该机构全称各词首字母构成的首字母缩略词。",
    "explanation": "built from the first letters of the agency’s full name 中空位是单数名词，NASA 与 first letters 直接给出构词定义，is an ____ 提示它是一个词；acro-(首、顶) + onym(名字) 即“取每个词顶部字母拼成的名字”，故选 acronym；pseudonym 是假名、不来自首字母，synonym 要求意思相同而不涉及字母，eponym 是命名来源，三者都不能由 first letters 构成。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-onym-anonymous",
    "translation": "博物馆收到一封匿名信，信中称赞新馆却没有署名。",
    "explanation": "an ____ letter 中空位是形容词修饰名词 letter，naming no sender 说明信件不具名；an-(无) + onym(名字) + -ous(的) 即“不具备名字的”，故选 anonymous；pseudonym 是名词“笔名”，无法放在 letter 前作定语，词性隔离即排除，且笔名终究是一个名字，与“没有署名”的语境相悖；synonym、acronym、eponym 也都是名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-onym-pseudonym",
    "translation": "化名写作的那位腼腆作家，卖出的小说比用本名时多得多。",
    "explanation": "Writing under a ____ 中空位是单数名词，under 表示“以…身份”，the shy author 与 under her own name 形成对照，说明笔下名字与本名不同；pseudo-(假的) + onym(名字) 即“假的、非本名的名字”，故选 pseudonym；synonym 是意思相同的词、acronym 是首字母缩略词，都不能与 her own name 构成身份对照，eponym 是命名来源，也不作作者的署名。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "questionId": "cloze-onym-eponym",
    "translation": "据说这道菜的名字来自一位伯爵，那位伯爵就是它的命名来源。",
    "explanation": "making the earl its ____ 中空位是单数名词作宾语补足语，take its name from an earl 说明名字从伯爵传给食物，is said to 提示这是词源传说；epi-(安放在…之上) + onym(名字) 即“名字被安放上去的来源”，故选 eponym；synonym 与 acronym 都描述词与词或词与字母的关系，pseudonym 是作者用的假名，均不能被“名字从伯爵传给食物”定义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "cred",
    "senses": [
      {
        "sense": "可被兑付的信任",
        "gloss": "cred- + -it：被相信的状态，可先支取、后偿付",
        "hook": "按时还款两年后，银行悄悄把额度调高",
        "words": [
          "credit"
        ]
      },
      {
        "sense": "能被人相信",
        "gloss": "cred- + -ible：证据或说法值得采信",
        "hook": "记者发稿前核对的那条匿名线索",
        "words": [
          "credible"
        ]
      },
      {
        "sense": "被采信的状态（书面）",
        "gloss": "cred- + -ence：让某种说法获得信任",
        "hook": "陶片比对表摆上桌，通商说不再只是猜想",
        "words": [
          "credence"
        ]
      },
      {
        "sense": "总倾向于相信",
        "gloss": "cred- + -ulous：信得太快、不加辨别（贬）",
        "hook": "收到“恭喜中奖”还立刻点开链接的人",
        "words": [
          "credulous"
        ]
      },
      {
        "sense": "不能被相信 / 好到不敢信",
        "gloss": "in- + cred- + -ible：否定“可相信”，口语转褒",
        "hook": "七岁孩子凭记忆弹完整首奏鸣曲",
        "words": [
          "incredible"
        ]
      }
    ],
    "memoryHook": "credo / creditus「相信」：先被相信才能 credit，能被相信是 credible，让说法获得信任是 credence，信得太快是 credulous，好到不敢信是 incredible；cred 五词的分歧只在“相信的方向与程度”。",
    "analogies": [
      "credible 与 credulous 是同根的褒贬两面：-ible 问“这个说法配不配被相信”，-ulous 问“这个人是不是太急着相信”；证据值得信是褒，人见什么都信是贬。",
      "credit 与 credence 是“信任”的两种落点：credit 落在账上，是能先支取后偿还的钱；credence 落在心里，是证据摆出来之后说法被采信。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "rootId": "can",
    "senses": [
      {
        "sense": "被唱出来的声乐作品",
        "gloss": "cant- + -ata：含独唱、合唱与乐队的完整声乐曲",
        "hook": "教堂节目单上“这一栏全是唱的”",
        "words": [
          "cantata"
        ]
      },
      {
        "sense": "对着某物唱念",
        "gloss": "in- + cant- + -ation：有节奏地念诵以施加影响",
        "hook": "围着药锅低声哼出的那段韵文",
        "words": [
          "incantation"
        ]
      },
      {
        "sense": "把唱出去的话唱回来",
        "gloss": "re- + cant-：公开收回先前的言论或信仰",
        "hook": "法庭上把“我看见了”原样唱回头",
        "words": [
          "recant"
        ]
      },
      {
        "sense": "长诗中可唱诵的一段",
        "gloss": "cant- + -o：长篇叙事诗的分章",
        "hook": "但丁《神曲》每一段开头的“唱”",
        "words": [
          "canto"
        ]
      },
      {
        "sense": "短小的唱诵",
        "gloss": "cant- + -icle：礼拜中人人齐唱的短歌",
        "hook": "无伴奏、张口就来的几行赞美词",
        "words": [
          "canticle"
        ]
      }
    ],
    "memoryHook": "cano / cantus「高歌·鸣唱」：cant 是“唱”——唱出来的作品是 cantata，对着施法地唱是 incantation，把话唱回来是 recant，长诗里能唱的一段是 canto，短到人人会唱的圣歌是 canticle。",
    "analogies": [
      "cantata 与 canticle 都是“唱出来的”，但体量不同：cantata 像一部有独唱与乐队的声乐剧，canticle 是礼拜里人人齐唱的几行短歌；一个搬上舞台，一个留在教堂。",
      "recant 与其余四词方向相反：cantata / canto / canticle 把唱做出来，recant 把唱出来的话收回去；re-(回) 一转身，同一根就从“创作”变成“撤回”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "rootId": "can-dog",
    "senses": [
      {
        "sense": "属于犬的",
        "gloss": "canis + -īnus：犬科的、似犬的",
        "hook": "宠物医院挂号单上 species 一栏的正式写法",
        "words": [
          "canine"
        ]
      },
      {
        "sense": "来自“多犬之岛”的鸟",
        "gloss": "canis → Canariae insulae → Canary → canary",
        "hook": "矿工提灯旁那只会因毒气安静下来的黄鸟",
        "words": [
          "canary"
        ]
      },
      {
        "sense": "狗星升起的酷暑期",
        "gloss": "canis 指小 canicula → Sirius 偕日升的时节",
        "hook": "夏夜天边升起大犬座，老农说天要烤人",
        "words": [
          "canicule"
        ]
      },
      {
        "sense": "犬科的一员",
        "gloss": "canis + -id：犬科（Canidae）成员",
        "hook": "动物园解说牌上 dog / wolf / fox 共享的那一行",
        "words": [
          "canid"
        ]
      },
      {
        "sense": "被蔑称为“一群狗”的人（贬）",
        "gloss": "canis + 法语 -aille：一群狗一样的人",
        "hook": "贵族关窗骂街上的“狗东西”",
        "words": [
          "canaille"
        ]
      }
    ],
    "memoryHook": "canis「犬」：能被叫作犬的是 canine，来自“犬岛”的鸟是 canary，狗星升起的伏天是 canicule，犬科一员是 canid，被蔑称为“一群狗”的是 canaille；犬根五词从解剖、地名、星象、分类一路走到阶层蔑称。",
    "analogies": [
      "canary 与 canicule 都绕着犬做转译：一个把“犬岛”的地名戴在鸟头上，一个把“狗星”的星象戴在酷暑头上；两个词面都看不见犬，词源却都从 canis 出发。",
      "canine 与 canid 是同一根的两种说法：canine 是日常与解剖里的“犬的”，canid 是分类学里的“犬科成员”；前者上口，后者精准。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "rootId": "can-reed",
    "senses": [
      {
        "sense": "一根直杆：手杖与甘蔗",
        "gloss": "κάννα + -e：芦苇般中空直立的杆",
        "hook": "手里拄的是 cane，嘴里咬的也是 cane",
        "words": [
          "cane"
        ]
      },
      {
        "sense": "芦苇做的直尺：准则与正典",
        "gloss": "κανών + -on：由量木头的尺变为量规矩的标准",
        "hook": "木匠拿直芦苇比木头，后人拿它比作品",
        "words": [
          "canon"
        ]
      },
      {
        "sense": "管状容器",
        "gloss": "κάννα + -ister：中空管子拿来装东西",
        "hook": "消防员腰带上拧下来的那只密封罐",
        "words": [
          "canister"
        ]
      },
      {
        "sense": "巨大的管子：大炮",
        "gloss": "κάννα → canna(管) + -one(指大)",
        "hook": "造船厂里粗得能塞进炮弹的那根铁管",
        "words": [
          "cannon"
        ]
      },
      {
        "sense": "像芦苇的观赏植物",
        "gloss": "κάννα + -a：芦苇的观赏亲戚",
        "hook": "池塘边叶子像芭蕉、花红得发亮的美人蕉",
        "words": [
          "canna"
        ]
      }
    ],
    "memoryHook": "κάννα / κανών「芦苇·管」：直杆是 cane，直尺变成 canon，管子装东西是 canister，管子放大是 cannon，芦苇的观赏亲戚是 canna；can-reed 五词都围着“中空的杆与管”转，与 can(鸣唱)/canis(犬) 同形异源。",
    "analogies": [
      "canon 与 cannon 是同一根的“尺”与“炮”：直芦苇量木头得到准则，粗铁管填火药得到大炮；一个把管子变成尺，一个把管子变成武器。",
      "cane 与 canna 是芦苇的两种命运：cane 把杆子削成手杖或榨成糖，canna 把杆子养成开花的观赏草；一个被用，一个被看。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  },
  {
    "rootId": "onym",
    "senses": [
      {
        "sense": "共用一个意思的名字",
        "gloss": "σύν + ὄνυμα：意思相同、可互换的词",
        "hook": "作文里把 happy 换成 content 的那一行批注",
        "words": [
          "synonym"
        ]
      },
      {
        "sense": "取首字母拼成的名字",
        "gloss": "ἄκρος + ὄνυμα：各词首字母合成的新词",
        "hook": "每个词掐头留一字，NASA 就此诞生",
        "words": [
          "acronym"
        ]
      },
      {
        "sense": "不具备名字的",
        "gloss": "ἀν- + ὄνυμα + -οῦς：没有名字、不署名",
        "hook": "信封上寄件人一栏空着的那封信",
        "words": [
          "anonymous"
        ]
      },
      {
        "sense": "假的、非本名的名字",
        "gloss": "ψευδής + ὄνυμα：代替本名使用的另一个名字",
        "hook": "Agatha Christie 换马甲写言情小说",
        "words": [
          "pseudonym"
        ]
      },
      {
        "sense": "名字被安放上去的来源",
        "gloss": "ἐπί + ὄνυμα：被拿来给事物命名的人或物",
        "hook": "sandwich 的名字盖在三明治上",
        "words": [
          "eponym"
        ]
      }
    ],
    "memoryHook": "ὄνυμα「名字」：onym 是名字——共用意思的名字是 synonym，首字母拼成的名字是 acronym，没有名字的是 anonymous，换掉本名的是 pseudonym，把名字安到别人头上的是 eponym；五个前缀 syn-/acro-/an-/pseudo-/epi- 各自改写同一个根。",
    "analogies": [
      "synonym 与 antonym 是 onym 一根的两极：syn-(共同) 让两个词共用一个意思，anti-(相反) 让两个词共用一个意义轴却各占一端；同一根，只换前缀。",
      "anonymous 与 pseudonym 都处理“名字”，方向相反：anonymous 是名字被拿掉，pseudonym 是名字被换掉；一个不留名，一个留的是另一个名。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-24.draft.ts（group-24）"
      ]
    }
  }
];
