/**
 * 组批次 group-23（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "respond",
    "surface": "respond",
    "ipa": {
      "uk": "/ɹɪˈspɒnd/",
      "us": "/ɹɪˈspɑnd/"
    },
    "pos": "v",
    "rootIds": [
      "spond"
    ],
    "cefr": "B2",
    "frequencyRank": 1200,
    "difficulty": 1,
    "gloss": "回应，答复；作出反应",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回·向后"
      },
      {
        "form": "spond",
        "lemma": "spondeo / sponsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "许诺·担保"
      }
    ],
    "morphemeGloss": "re-(回、向后) + spond(许诺、应答，spondēre)：别人发出一句话或一个请求，你把承诺与答复送回去 → 回应，答复；受到刺激后给出对应举动 → 作出反应",
    "mnemonic": "客户在邮件里追着问“到底什么时候发货”，你写一封回信把处理时限和道歉一起寄回去——把 spond(承诺) 沿原路 re(送回)，这个动作就是 respond",
    "examples": [
      {
        "en": "The embassy did not respond to the reporter’s questions before the deadline.",
        "zh": "在截止时间前，大使馆没有回应记者的提问。"
      }
    ],
    "collocations": [
      "respond to a question",
      "respond quickly",
      "respond with a short email"
    ],
    "synonyms": [
      "reply to",
      "answer",
      "react to"
    ],
    "cognates": [
      "correspond",
      "sponsor",
      "correspondence",
      "despond"
    ],
    "irregularities": [
      "root-teaching-required：respond 是 spondeo「许诺·担保」根 B2 入口——re-(回) + spond(承诺应答) 把“回应”还原成“把承诺送回去”，学生由此先立 spond = 许诺应答，再进 correspond(彼此承诺对应)/sponsor(替人担保者) 就有共同抓手。",
      "动词拼写与搭配：respond 规则变化（responded）；最常见搭配是 respond to + 问题、来信、刺激，单独使用时多指“作出反应”（The skin responded to the cream 皮肤对药膏有反应）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'respond'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|respounden}}, from {{der|en|fro|respondre}}, from {{der|en|la-lat|respondō}}, from {{der|en|la|respondeō}}. Cf. Modern {{cog|fr|répondre}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/respond",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "correspond",
    "surface": "correspond",
    "ipa": {
      "uk": "/ˌkɒɹɪˈspɒnd/",
      "us": "/ˌkoɹəˈspɑnd/"
    },
    "pos": "v",
    "rootIds": [
      "spond"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "相一致，相符合；通信",
    "decomposition": [
      {
        "form": "cor",
        "lemma": "com-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·相互"
      },
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回·向后"
      },
      {
        "form": "spond",
        "lemma": "spondeo / sponsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "许诺·担保"
      }
    ],
    "morphemeGloss": "cor-(共同、相互，com- 在 r 前同化) + re-(回) + spond(许诺应答)：双方各自把承诺与答复送回给对方 → 彼此一致、相符合；长期互相写信应答 → 通信",
    "mnemonic": "两位笔友的信封一来一回，邮戳日期总能对上：各自把承诺 re(寄回) 给对方、cor(两人) 的 spond(应答) 在路上接力——承诺能严丝合缝对上的两方，就是 correspond",
    "examples": [
      {
        "en": "The results from the two laboratories correspond closely, so the finding looks reliable.",
        "zh": "两家实验室的结果高度一致，因此这个发现看起来可靠。"
      }
    ],
    "collocations": [
      "correspond to the facts",
      "correspond closely",
      "correspond with a friend"
    ],
    "synonyms": [
      "match",
      "agree",
      "coincide with"
    ],
    "cognates": [
      "respond",
      "sponsor",
      "correspondence",
      "despond"
    ],
    "irregularities": [
      "root-teaching-required：correspond 是 spondeo「许诺·担保」根 B2 锚点——cor-(相互) + re-(回) + spond(应答) 把“相符”还原成“双方承诺来回应答、严丝合缝”，学生由此看到 spond 的“承诺”既能指一次回应(respond)，也能指两方长期对得上(correspond)。",
      "一词两义与搭配分工：correspond 指“相符合”时用 correspond to/with + 对照物（The copy corresponds to the original 副本与原件相符），指“通信”时用 correspond with + 人；两个义项都走“应答回去”主线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'correspond'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|correspondre|}}, from {{der|en|la|com-||with}} + {{m|la|respondeo||to match, to answer to}}, equivalent to {{pre|en|co-|respond}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/correspond",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sponsor",
    "surface": "sponsor",
    "ipa": {
      "uk": "/ˈspɒn.səː/",
      "us": "/ˈspɑn.sɚ/"
    },
    "pos": "n",
    "rootIds": [
      "spond"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "赞助者，赞助商；担保人",
    "decomposition": [
      {
        "form": "spons",
        "lemma": "spondeo / sponsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "许诺·担保",
        "stemVariant": "participle"
      },
      {
        "form": "or",
        "lemma": "-or",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的人（施动者）"
      }
    ],
    "morphemeGloss": "spons(承诺、担保，sponsus 是 spondeo 的完成分词，英语里词干写作 spons-) + -or(…的人)：替别人作出承诺与担保的那个人 → 赞助者，赞助商；法律与金融中指担保人",
    "mnemonic": "马拉松选手的运动衫胸口印着一家公司的名字：那家公司许下承诺、签下字，替选手的训练开销 spond(担保)——这个在合同上落笔的 spons(承诺者)，就是 sponsor",
    "examples": [
      {
        "en": "A local bakery became the sponsor of the youth football league for three seasons.",
        "zh": "一家本地面包店连续三个赛季担任青少年足球联赛的赞助商。"
      }
    ],
    "collocations": [
      "a sponsor company",
      "become a sponsor",
      "sponsor a child"
    ],
    "synonyms": [
      "patron",
      "backer",
      "guarantor"
    ],
    "cognates": [
      "respond",
      "correspond",
      "correspondence",
      "despond"
    ],
    "irregularities": [
      "root-teaching-required：sponsor 是 spondeo「许诺·担保」根 B2 名词锚点——spons(承诺担保) + -or(…的人) 把“赞助商”还原成“替人担保的那个人”，学生由此看到 spond 不只表示“回应”，更表示“签下承诺”，再进 correspondence(承诺往来的书信) 就不难。",
      "台账 origin=claude-fallback：机械池未命中 spondeo「许诺·担保」义行，本词由 Claude 依 originForm spondeo / sponsus 补，词源引文待证据层核验。",
      "动词同形：sponsor 也作动词“赞助、资助”（sponsor a team 赞助一支队伍），与名词同形同源；台账取名词“赞助者、担保人”，动词义是同一个人作出承诺的动作。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sponsor'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=person|:der|la:sponsor|tree=1}}\n{{lbor|en|la|spōnsor|t=a surety\", in Late Latin \"a sponsor in baptism}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sponsor",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "correspondence",
    "surface": "correspondence",
    "ipa": {
      "uk": "/ˌkɒɹ.ɪˈspɒn.dəns/",
      "us": "/ˌkoɹ.ɪˈspɑn.dəns/"
    },
    "pos": "n",
    "rootIds": [
      "spond"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "通信往来；一致，相符",
    "decomposition": [
      {
        "form": "cor",
        "lemma": "com-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·相互"
      },
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回·向后"
      },
      {
        "form": "spond",
        "lemma": "spondeo / sponsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "许诺·担保"
      },
      {
        "form": "ence",
        "lemma": "-entia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·状态名词"
      }
    ],
    "morphemeGloss": "cor-(相互) + re-(回) + spond(许诺应答) + -ence(行为与状态名词)：双方来回应答的总和 → 通信往来；也指两事物彼此相符的状态 → 一致，相符",
    "mnemonic": "律师的档案柜里码着两摞信封，一摞寄出、一摞贴着回执，承诺在委托人与律师之间 re(来回) 跑了两年——这一整柜 cor(相互) spond(应答) 的记录，就是 correspondence",
    "examples": [
      {
        "en": "Their correspondence over two years shows how a research partnership slowly took shape.",
        "zh": "他们两年的通信往来，记录了一个研究合作关系如何慢慢成形。"
      }
    ],
    "collocations": [
      "enter into correspondence",
      "correspondence between the two",
      "keep up a correspondence"
    ],
    "synonyms": [
      "letters",
      "agreement",
      "consistency"
    ],
    "cognates": [
      "respond",
      "correspond",
      "sponsor",
      "despond"
    ],
    "irregularities": [
      "可数与不可数：correspondence 指“通信往来”这一行为或一段关系时不可数（a correspondence with the editor），指“一批信件”时可数（a box of correspondence）；指“一致”时也多不可数。",
      "与 correspond 的派生链：correspond(动“相符、通信”) → correspondence(名“通信往来、一致”)；-ence 把来回应答的动作凝固成一件事或一种状态。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'correspondence'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|correspondence}}, from {{der|en|la|correspondentia}}.<ref>{{R:OED Online|pos=n|id=9344766064}}</ref> {{surf|en|correspond|-ence}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/correspondence",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "despond",
    "surface": "despond",
    "ipa": {
      "uk": "/dɪˈspɒnd/",
      "us": "/ˈdɛspɒnd/"
    },
    "pos": "v",
    "rootIds": [
      "spond"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "沮丧，灰心，丧失信心",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "离开·失去"
      },
      {
        "form": "spond",
        "lemma": "spondeo / sponsus",
        "type": "root",
        "lang": "latin",
        "coreImage": "许诺·担保"
      }
    ],
    "morphemeGloss": "de-(离开、失去) + spond(承诺、信心)：把曾经许下的承诺与信心抽走 → 丧失勇气，沮丧",
    "mnemonic": "查完成绩那天，他把贴在墙上的考研倒计时表一张张撕下来——de(失去)了当初对自己许下的 spond(承诺)，人就 despond 起来，连书都不想翻开",
    "examples": [
      {
        "en": "After three rejections she began to despond, but her mentor urged her to keep applying.",
        "zh": "被拒三次后她开始灰心，但导师鼓励她继续申请。"
      }
    ],
    "collocations": [
      "begin to despond",
      "despond over the loss",
      "not despond in hardship"
    ],
    "synonyms": [
      "lose heart",
      "become dejected",
      "despair"
    ],
    "cognates": [
      "respond",
      "correspond",
      "sponsor",
      "correspondence"
    ],
    "irregularities": [
      "罕用动词：despond 在现代英语中属书面、低频用法，常见形态是现在分词 desponding 与形容词 despondent；教学以 de-(失去) + spond(承诺信心) 的“信心被抽走”为主线，不必强记其拼写。",
      "与 despondent 的分工：despond 是动词“变得沮丧”，despondent 是形容词“沮丧的”，后者在当代文本中出现得更多；两个形式共用 de-(失去) + spond(承诺)。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'despond'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|dēspondeō||give up, abandon}}, from {{compound|la|dē|spondeō|t1=from|t2=promise|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/despond",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "photograph",
    "surface": "photograph",
    "ipa": {
      "uk": "/ˈfəʊ.təˌɡɹɑːf/",
      "us": "/ˈfoʊ.təˌɡɹæf/"
    },
    "pos": "n",
    "rootIds": [
      "graph"
    ],
    "cefr": "B2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "照片，相片",
    "decomposition": [
      {
        "form": "photo",
        "lemma": "φῶς",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "光"
      },
      {
        "form": "graph",
        "lemma": "γράφω / γραφικός / γραφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "书写·描画"
      }
    ],
    "morphemeGloss": "photo-(光，φῶς) + graph(描画、写下)：让光把影像描画并固定下来 → 照片，相片",
    "mnemonic": "暗房里相纸泡进显影液，人影一点点被光 graph(画)出来——photograph 字面就是“用光作画”，快门按下的那一瞬，光替你执了笔",
    "examples": [
      {
        "en": "She pinned a faded photograph of her grandmother above the writing desk.",
        "zh": "她把一张祖母的褪色照片钉在写字台上方。"
      }
    ],
    "collocations": [
      "take a photograph",
      "a black-and-white photograph",
      "photograph album"
    ],
    "synonyms": [
      "photo",
      "picture",
      "snapshot"
    ],
    "cognates": [
      "paragraph",
      "autograph",
      "telegraph",
      "orthography",
      "biography"
    ],
    "irregularities": [
      "root-teaching-required：photograph 是 γράφω「书写·描画」根 B2 入口——photo-(光) + graph(描画) 把“照片”还原成“用光作画”，学生由此先立 graph = 写、画，再进 paragraph(在旁边画出段落)/autograph(亲手写下名字)/telegraph(把字画到远处) 就都落在“画”这条线上。",
      "词性扩展：photograph 也作动词“给…拍照”，与名词同形同源；台账取名词“照片”，动词义是同一“作画”动作的施加。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'photograph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:af|photo-|-graph|tree=1}}\nFrom {{confix|en|photo|graph}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/photograph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "paragraph",
    "surface": "paragraph",
    "ipa": {
      "uk": "/ˈpæɹəɡɹɑːf/",
      "us": "/ˈpæɹəɡɹæf/"
    },
    "pos": "n",
    "rootIds": [
      "graph"
    ],
    "cefr": "B2",
    "frequencyRank": 4500,
    "difficulty": 1,
    "gloss": "段落；段",
    "decomposition": [
      {
        "form": "para",
        "lemma": "παρά",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "在…旁边·向一旁"
      },
      {
        "form": "graph",
        "lemma": "γράφω / γραφικός / γραφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "书写·描画"
      }
    ],
    "morphemeGloss": "para-(在…旁边、向一旁) + graph(书写)：写在正文旁边、用来标示另起一节的那一笔 → 段落；由这一记号圈出的书写单位 → 段",
    "mnemonic": "编辑改稿时在正文旁边画一条短竖线，示意这里该停一停、换个话题——那条 graph(画在旁边)的记号所圈出的一块文字，就是 paragraph",
    "examples": [
      {
        "en": "The editor asked her to split the second paragraph because it jumped between two ideas.",
        "zh": "编辑请她把第二段拆开，因为那一段在两个想法之间跳来跳去。"
      }
    ],
    "collocations": [
      "the opening paragraph",
      "write a paragraph",
      "a single paragraph"
    ],
    "synonyms": [
      "section",
      "passage",
      "segment"
    ],
    "cognates": [
      "photograph",
      "autograph",
      "telegraph",
      "orthography",
      "biography"
    ],
    "irregularities": [
      "root-teaching-required：paragraph 是 γράφω「书写·描画」根 B2 段落锚点——para-(在旁边) + graph(书写) 把“段落”还原成“在正文旁另起一笔划出的单位”，学生由此看到 graph 不只指成篇的“画”，还能指写作中的一个结构记号。",
      "词源细节：古希腊人用写在页边的记号 παράγραφος 提示另起一节，英语 paragraph 由此固化为“段落”；该页边记号可视为现代段首缩进的前身。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'paragraph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|paragraf}}, from {{der|en|frm|paragraphe}} from {{der|en|la|paragraphus|t=sign for start of a new section of discourse}}, from {{der|en|grc|παράγραφος}}, from {{m|grc|παρά||beside}} and {{m|grc|γράφω||to write}}. {{doublet|en|paragraphos}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/paragraph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "autograph",
    "surface": "autograph",
    "ipa": {
      "uk": "/ˈɔːtəɡɹɑːf/",
      "us": "/ˈɔtəɡɹæf/"
    },
    "pos": "n",
    "rootIds": [
      "graph"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "亲笔签名（多指名人签名）",
    "decomposition": [
      {
        "form": "auto",
        "lemma": "αὐτός",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "自己·亲自"
      },
      {
        "form": "graph",
        "lemma": "γράφω / γραφικός / γραφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "书写·描画"
      }
    ],
    "morphemeGloss": "auto-(自己、亲自) + graph(写、画)：由本人亲手写下或画下的字迹 → 亲笔签名；也指带有本人亲笔签名的物品",
    "mnemonic": "球星在球衣背面写下自己名字的那一笔，是 auto(自己)的手 graph(写)下的 graph——这张签了名的球衣因此叫 autograph，别人代签就不算数",
    "examples": [
      {
        "en": "At the book fair she waited an hour just to get the novelist’s autograph on the title page.",
        "zh": "在书展上，她等了一个小时，只为拿到小说家在扉页上的亲笔签名。"
      }
    ],
    "collocations": [
      "ask for an autograph",
      "an autograph session",
      "sign an autograph"
    ],
    "synonyms": [
      "signature",
      "signed name",
      "holograph"
    ],
    "cognates": [
      "photograph",
      "paragraph",
      "telegraph",
      "orthography",
      "biography"
    ],
    "irregularities": [
      "一词两义：autograph 作名词指“亲笔签名”，也可指“有亲笔签名的物品”（an autograph book 签名册）；作动词指“亲笔签名”，与 auto-(自己) + graph(写) 的组合义完全一致。",
      "与 signature 的分工：signature 泛指任何签名（含代签、电子签名），autograph 强调“本人亲手所写”，多用于名人签名场景；本台账取名词“亲笔签名”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'autograph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:uder|la:autographum}}\nFrom {{uder|en|la|autographum}}, in turn from {{uder|en|grc|αὐτόγραφον||a writing in one’s own hand}}. Equivalent to {{af|en|auto-|id1=self|-graph}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/autograph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "telegraph",
    "surface": "telegraph",
    "ipa": {
      "uk": "/ˈtɛl.ɪ.ɡɹɑːf/",
      "us": "/ˈtɛl.ɪ.ɡɹæf/"
    },
    "pos": "n",
    "rootIds": [
      "graph"
    ],
    "cefr": "B2",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "电报；电报机，电报系统",
    "decomposition": [
      {
        "form": "tele",
        "lemma": "τῆλε",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "远·在远处"
      },
      {
        "form": "graph",
        "lemma": "γράφω / γραφικός / γραφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "书写·描画"
      }
    ],
    "morphemeGloss": "tele-(远、在远处) + graph(书写、传讯)：把文字送到远处的通信方式 → 电报；也指电报机与整套电报系统",
    "mnemonic": "十九世纪的报务员把纸带塞进机器，哒哒声把字母 graph(写)进电线，几十公里外另一台机器同步把它抄出来——tele(远) + graph(写) 正是这支能跨距离的笔",
    "examples": [
      {
        "en": "The museum’s telegraph room still taps out messages in Morse code for visiting school groups.",
        "zh": "博物馆的电报室至今仍用摩尔斯电码为来访的学生团体敲出发报。"
      }
    ],
    "collocations": [
      "send a telegraph",
      "the electric telegraph",
      "a telegraph operator"
    ],
    "synonyms": [
      "telegram",
      "wire",
      "cable message"
    ],
    "cognates": [
      "photograph",
      "paragraph",
      "autograph",
      "orthography",
      "biography"
    ],
    "irregularities": [
      "root-teaching-required：telegraph 是 γράφω「书写·描画」根 B2 距离锚点——tele-(远) + graph(写) 把“电报”还原成“把字送到远处”，学生由此看到 graph 的“画”能跨过距离，并与 telegram(gramm 根，“远道送来的文字成品”) 对照：一个强调传讯行为，一个强调收到的文字。",
      "词性扩展：telegraph 也作动词“用电报发送；无意中流露”，后者是引申用法；台账取名词“电报（机、系统）”。与 telegram 义近但词根分工不同，二者不互列 cognate。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'telegraph'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:télégraphe}}\n{{bor+|en|fr|télégraphe}}, {{eq|en|tele-|-graph|t1=far, distant|t2=writing|nocap=1}}, suggested as a new name for {{w|Claude Chappe}}'s overland [[semaphore]] network by {{w|André François Miot de Mélito}} in place of Chappe's original {{m|fr|tachygraphe||tachygraph, fast writer}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/telegraph",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "orthography",
    "surface": "orthography",
    "ipa": {
      "uk": "/ɔːˈθɒɡɹəfi/",
      "us": "/ɔɹˈθɑɡɹəfi/"
    },
    "pos": "n",
    "rootIds": [
      "graph"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "正字法；拼写体系",
    "decomposition": [
      {
        "form": "ortho",
        "lemma": "ὀρθός",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "直·正·正确"
      },
      {
        "form": "graph",
        "lemma": "γράφω / γραφικός / γραφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "书写·描画"
      },
      {
        "form": "y",
        "lemma": "-ία",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "学科·体系名词"
      }
    ],
    "morphemeGloss": "ortho-(直、正) + graph(书写) + -y(学科与体系名词)：把每个字写得正确、规范的整套规则 → 正字法；日常语境即一种语言的拼写体系",
    "mnemonic": "英语拼写测验里，accommodation 要连写两个 c、两个 m，少一个就扣分——这套规定“怎样把每个字写正”的规矩簿，就是 orthography",
    "examples": [
      {
        "en": "Japanese orthography mixes three writing systems, so learners must master each one separately.",
        "zh": "日语的正字法混用三种书写系统，因此学习者必须分别掌握每一种。"
      }
    ],
    "collocations": [
      "English orthography",
      "a reform of orthography",
      "orthography rules"
    ],
    "synonyms": [
      "spelling system",
      "writing convention"
    ],
    "cognates": [
      "photograph",
      "paragraph",
      "autograph",
      "telegraph",
      "biography"
    ],
    "irregularities": [
      "学科对应：orthography 在语言学中译作“正字法”，即一门语言规定“字怎么写才对”的规范体系；日常语境可直接理解为“拼写体系”，核心仍是 ortho-(正) + graph(写)。",
      "与 orthographic 的派生对照：orthography(名“正字法”) → orthographic(形“正字法的、拼写上的”)；orthographic 已落盘于 520 词池，可作本词的同根对照。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'orthography'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{multiple images\n|direction = vertical\n|image1 = First angle projecting.svg\n|caption1 = A [[diagram#Noun|diagram]] showing how orthography ''(sense 2)'' or [[orthographic]] [[projection]] is used to create [[two-dimensional]] projections of [[three]] [[different]] [[angle#Noun|angles]] of a [[three-dimensional]] [[object#Noun|object]] ''(arrows)''. All the projection [[line#Noun|lines]] ''(dotted)'' are [[orthogonal#Adjective|orthogonal]] or [[perpendicular#Adjective|perpendicular]] to the projection [[plane#Noun|planes]] on which the projections appear.\n|image2 = Drunk sign-writer - Open 24 Hours Alchohol Served sign.jpg\n|caption2 = A [[shop#Noun|shop]] [[sign#Noun|sign]] [[show#Verb|showing]] [[poor#Adjective|poor]] orthography ''(sense 1.4)''.\n}}\n\n{{root|en|ine-pro|*h₃erdʰ-|*gerbʰ-}}\nThe {{glossary|noun}} is derived from Late {{inh|en|enm|ortografie}}, {{m|enm|ortographie|t=spelling}}{{nb...|ortography, ortografye|otherforms=1}},<ref>{{R:MED Online|entry=ortografie|pos=n|id=MED30956}}</ref> and then either:<ref>{{R:OED Online|pos=n|id=132833|date=September 2022|nodot=1}}; {{R:Lexico|pos=n}}</ref>\n\n* from {{der|en|xno|ortografie}}, {{der|en|frm|orthographie}}, {{m|frm|ortografie}}, {{m|frm|ortographie|t=correct spelling; orthographic projection}} (compare {{cog|fro|ortografie}}; modern {{cog|fr|orthographe|t=spelling, orthography}}, {{m|fr|orthographie|t=orthographic project, orthography}}); or\n* from their {{glossary|etymon}} {{der|en|la|orthographia|t=correct spelling; building elevation}}, from {{der|en|grc-koi|ὀρθογραφία|t=correct spelling}}, from {{der|en|grc|ορθο-|pos={{glossary|prefix}} meaning ‘right, proper; upright’}} (from {{m|grc|ὀρθός|t=straight; erect, upright; correct, true}}, ultimately from {{der|en|ine-pro|*h₃erdʰ-|t=to grow, increase; high; upright}}) + {{m|grc|-γραφίᾱ|pos={{glossary|suffix}} meaning ‘drawing; writing’}} (from {{m|grc|γρᾰ́φω|t=to cut into, scratch; to write}}, ultimately from {{der|en|ine-pro|*gerbʰ-|t=to carve}}).\n\nThe English word is analyzable as {{affix|en|ortho-|pos1=prefix meaning ‘proper, right; straight’|-graphy|pos2=suffix denoting something written or otherwise represented in a specified manner, or about a specified subject}}.  The {{glossary|verb}} is derived from the noun.  First use appears before c. 1460.\n\n{{col-top|2|cog}}\n* {{cog|ca|ortografia}}\n* {{cog|it|ortografia}}\n* {{cog|pt|ortografia}}, {{m|pt|orthografia}} {{qualifier|obsolete}}\n* {{cog|es|ortografía}}\n{{col-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/orthography",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "judicial",
    "surface": "judicial",
    "ipa": {
      "uk": "/d͡ʒuˈdɪʃəl/",
      "us": "/d͡ʒuˈdɪʃəl/"
    },
    "pos": "adj",
    "rootIds": [
      "judic"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "司法的；法庭的",
    "decomposition": [
      {
        "form": "judic",
        "lemma": "iudex / iūdicis",
        "type": "root",
        "lang": "latin",
        "coreImage": "审判·裁断"
      },
      {
        "form": "ial",
        "lemma": "-iālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "judic(审判、裁断，iudic-) + -ial(与…有关的)：与审判活动和法庭制度有关的 → 司法的，法庭的",
    "mnemonic": "法院门口挂着“审判重地、闲人免进”的牌子，牌子背后坐着一整套 judic(审判)系统——judicial 就是贴在这套系统上的标签：司法的",
    "examples": [
      {
        "en": "The judicial council reviews every complaint against a sitting judge.",
        "zh": "司法委员会审查针对在任法官的每一起投诉。"
      }
    ],
    "collocations": [
      "the judicial system",
      "a judicial decision",
      "judicial review"
    ],
    "synonyms": [
      "legal",
      "court-related",
      "juridical"
    ],
    "cognates": [
      "judicious",
      "prejudice",
      "prejudicial",
      "adjudicate"
    ],
    "irregularities": [
      "root-teaching-required：judicial 是 iudex「审判·裁断」根 B2 入口——judic(审判) + -ial(与…有关的) 把“司法的”还原成“跟审判打交道的”，学生由此先立 judic = 审判，再进 judicious(有判断力的)/prejudice(抢先下的判断) 就能看到同一个“裁断”在不同方向上变形。",
      "与 judicious 的区分：judicial 指“司法的、法院的”（制度与程序层面），judicious 指“有判断力的、明智的”（人的能力层面）；两者共用 judic，但一个落在机构上，一个落在人身上。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judicial'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:iūdiciālis|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/judicial",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "judicious",
    "surface": "judicious",
    "ipa": {
      "uk": "/dʒuˈdɪʃ.əs/",
      "us": "/dʒuˈdɪʃ.əs/"
    },
    "pos": "adj",
    "rootIds": [
      "judic"
    ],
    "cefr": "C1",
    "frequencyRank": 22000,
    "difficulty": 2,
    "gloss": "明智的；有判断力的",
    "decomposition": [
      {
        "form": "judic",
        "lemma": "iudex / iūdicis",
        "type": "root",
        "lang": "latin",
        "coreImage": "审判·裁断"
      },
      {
        "form": "ious",
        "lemma": "-iōsus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "judic(判断、裁断) + -ious(具有…性质的)：具备作出正确裁断之能力的 → 明智的，有判断力的",
    "mnemonic": "两个同事同时拍桌子，只有她端起杯子慢慢说“先把数据摆出来”——judic(裁断)在手、不被情绪拽走的那份本事，就是 judicious",
    "examples": [
      {
        "en": "A judicious use of silence helped the negotiator steer the talks away from a deadlock.",
        "zh": "明智地保持沉默，帮助谈判代表把会谈从僵局中拉了出来。"
      }
    ],
    "collocations": [
      "a judicious use of funds",
      "judicious advice",
      "be judicious in spending"
    ],
    "synonyms": [
      "wise",
      "prudent",
      "sensible"
    ],
    "antonyms": [
      "reckless",
      "ill-advised"
    ],
    "cognates": [
      "judicial",
      "prejudice",
      "prejudicial",
      "adjudicate"
    ],
    "irregularities": [
      "褒义标签：judicious 是褒义词，形容人“善于判断、处事明智”，与 judicial(司法的) 只共享词根而不同义；教学用“法官审案(judicial) vs 朋友给出靠谱建议(judicious)”两个场景分开。",
      "近义辨析：judicious 与 wise / sensible 近义，但更强调“在权衡利弊之后作出的克制选择”，常修饰 use、choice、timing、pause 等名词，语体比 wise 正式。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judicious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂yew-|*deyḱ-}}\nFrom {{bor|en|fr|judicieux}}, ultimately derived from {{der|en|la|iudico}}. Related to {{m|en|judge}}, {{m|en|judicial}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/judicious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prejudice",
    "surface": "prejudice",
    "ipa": {
      "uk": "/ˈpɹɛd͡ʒədɪs/",
      "us": "/ˈpɹɛd͡ʒədɪs/"
    },
    "pos": "n",
    "rootIds": [
      "judic"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "偏见，成见；（使抱）偏见",
    "decomposition": [
      {
        "form": "pre",
        "lemma": "prae-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "先·在前"
      },
      {
        "form": "judic",
        "lemma": "iudex / iūdicis",
        "type": "root",
        "lang": "latin",
        "coreImage": "审判·裁断"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "拼写尾"
      }
    ],
    "morphemeGloss": "pre-(先、在前) + judic(判断、裁断) + -e(拼写尾)：在听到事实、看过证据之前就先落下的判断 → 先入之见，偏见",
    "mnemonic": "面试官只扫了一眼简历上的一行实习经历，心里就判了应聘者“能力不行”——judic(裁断)抢在证据前面 pre(先到)，这个抢跑的判决就是 prejudice",
    "examples": [
      {
        "en": "Growing up in a port city left her with no prejudice against newcomers.",
        "zh": "在港口城市长大，让她对新来的人毫无偏见。"
      }
    ],
    "collocations": [
      "racial prejudice",
      "a prejudice against newcomers",
      "overcome prejudice"
    ],
    "synonyms": [
      "bias",
      "partiality",
      "preconception"
    ],
    "cognates": [
      "judicial",
      "judicious",
      "prejudicial",
      "adjudicate"
    ],
    "irregularities": [
      "root-teaching-required：prejudice 是 iudex「审判·裁断」根 B2 核心锚点——pre-(先) + judic(判断) 把“偏见”还原成“抢先下的判决”，学生由此把偏见从一个抽象名词变成一个可拆的动作：还没听证就先宣判；再进 prejudicial(造成偏见的) 与 adjudicate(正式裁决) 就都在“裁断”这条线上。",
      "多词性：prejudice 也作动词“使抱偏见、损害”（The scandal prejudiced his chances 丑闻损害了他的机会）；台账取名词“偏见；歧视”，动词义由“预先作出不利裁断”引申而来。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prejudice'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|prejudice}}, from {{der|en|fro|prejudice}}, derived from {{der|en|la|praeiūdicium||previous judgment or damage}}, from {{m|la|prae-||before}} + {{m|la|iūdicium||judgment}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/prejudice",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prejudicial",
    "surface": "prejudicial",
    "ipa": {
      "uk": "/ˌprɛdʒʊˈdɪʃl/",
      "us": "/ˌprɛdʒʊˈdɪʃl/"
    },
    "pos": "adj",
    "rootIds": [
      "judic"
    ],
    "cefr": "C1",
    "frequencyRank": 35000,
    "difficulty": 3,
    "gloss": "造成偏见的；有害的，不利的",
    "decomposition": [
      {
        "form": "pre",
        "lemma": "prae-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "先·在前"
      },
      {
        "form": "judic",
        "lemma": "iudex / iūdicis",
        "type": "root",
        "lang": "latin",
        "coreImage": "审判·裁断"
      },
      {
        "form": "ial",
        "lemma": "-iālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "pre-(先) + judic(判断) + -ial(与…有关的)：会让人在了解事实前就产生不利判断的 → 造成偏见的；引申为对…有害的、不利的",
    "mnemonic": "庭审前律师最怕证人当众说出那句 prejudicial 的话——它让陪审团 pre(提前) judic(下了判决)，案子还没开审，天平已经歪了一半",
    "examples": [
      {
        "en": "The judge ruled that the leaked testimony was prejudicial and ordered it struck from the record.",
        "zh": "法官认定泄露的证词会造成不公正的预断，下令将其从庭审记录中删除。"
      }
    ],
    "collocations": [
      "prejudicial to the case",
      "prejudicial evidence",
      "prejudicial remarks"
    ],
    "synonyms": [
      "harmful",
      "damaging",
      "biasing"
    ],
    "antonyms": [
      "beneficial",
      "fair-minded"
    ],
    "cognates": [
      "judicial",
      "judicious",
      "prejudice",
      "adjudicate"
    ],
    "irregularities": [
      "法律精确术语：prejudicial 在法律英语中指“会使裁判者产生不当预断的（证据、言论）”，法官可据此排除该证据（prejudicial to a fair trial 妨碍公正审判）；日常英语中弱化为“有害的、不利的”。",
      "与 prejudice 的派生分工：prejudice(名/动“偏见；使抱偏见”) → prejudicial(形“造成偏见的、有害的”)；-ial 把“抢先判断”这一动作转成性质描述，主语多为会带来负面影响的事物。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prejudicial'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|prejudiceele}}, {{m|enm|prejudicial}}, {{m|enm|prejudiciall}}, {{m|enm|prejudiciel}}, {{m|enm|prejudiciell}}, {{m|enm|prejudycyall}}, from {{der|en|fro|prejudicial}}, {{m|fro|prejudiciel}} and {{der|en|la-med|prēiūdiciālis}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/prejudicial",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "adjudicate",
    "surface": "adjudicate",
    "ipa": {
      "uk": "/əˈd͡ʒuː.dɪ.keɪt/",
      "us": "/əˈd͡ʒu.dɪˌkeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "judic"
    ],
    "cefr": "C1",
    "frequencyRank": 28000,
    "difficulty": 2,
    "gloss": "裁决，判定；仲裁",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·加以"
      },
      {
        "form": "judic",
        "lemma": "iudex / iūdicis",
        "type": "root",
        "lang": "latin",
        "coreImage": "审判·裁断"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "ad-(朝向、加以) + judic(审判、裁断) + -ate(动词)：把裁断正式作出并加以执行 → 裁决，判定；由第三方主持裁断 → 仲裁",
    "mnemonic": "评委席正中那位终于敲下木槌——ad(加以) judic(裁断)：把悬了很久的胜负一次性判下去，这一记落槌的动作就是 adjudicate",
    "examples": [
      {
        "en": "An independent panel will adjudicate the dispute between the two publishers.",
        "zh": "一个独立的专家小组将裁决这两家出版社之间的纠纷。"
      }
    ],
    "collocations": [
      "adjudicate a dispute",
      "adjudicate on the claims",
      "adjudicate the competition"
    ],
    "synonyms": [
      "arbitrate",
      "judge",
      "settle"
    ],
    "cognates": [
      "judicial",
      "judicious",
      "prejudice",
      "prejudicial"
    ],
    "irregularities": [
      "正式语体：adjudicate 是书面、正式用词，多用于仲裁、评奖、法庭等拥有裁决权的场合；日常“决定、解决”更常说 decide 或 settle。",
      "及物与不及物：adjudicate a dispute（及物，裁决某纠纷）与 adjudicate on a claim（不及物 + on，对某主张作出裁决）两种搭配均常见；不及物用法强调对议题下判断，及物用法强调对案件收口。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'adjudicate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|la|adiudico|adiūdicō, adiūdicātus}}, from {{m|la|ad}} + {{m|la|iūdicō||to judge}}. {{doublet|en|adjudge}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/adjudicate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "grammar",
    "surface": "grammar",
    "ipa": {
      "uk": "/ˈɡɹæm.ə(ɹ)/",
      "us": "/ˈɡɹæm.ɚ/"
    },
    "pos": "n",
    "rootIds": [
      "gramm"
    ],
    "cefr": "B2",
    "frequencyRank": 2000,
    "difficulty": 1,
    "gloss": "语法，文法；语法书",
    "decomposition": [
      {
        "form": "gramm",
        "lemma": "γράφω / γράμμα / γραμματικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "文字·字迹"
      },
      {
        "form": "ar",
        "lemma": "-āria（拉丁化名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "学问·技艺名词"
      }
    ],
    "morphemeGloss": "gramm(文字、字母，γράμμα) + -ar(-āria，学问与技艺名词尾)：关于如何把文字摆对位置的那门学问 → 语法，文法；也指讲这门学问的书 → 语法书",
    "mnemonic": "语文课上老师用红笔圈出“的地得”用错的地方——那本教人把 gramm(文字) 按规矩摆好位置的手册，就叫 grammar",
    "examples": [
      {
        "en": "Her grammar improved quickly once she started reading her own essays aloud.",
        "zh": "一旦开始大声朗读自己的文章，她的语法就进步很快。"
      }
    ],
    "collocations": [
      "English grammar",
      "a grammar book",
      "correct grammar"
    ],
    "synonyms": [
      "syntax rules",
      "usage rules"
    ],
    "cognates": [
      "programmatic",
      "pangrammatic",
      "telegram",
      "program",
      "electrocardiogram"
    ],
    "irregularities": [
      "root-teaching-required：grammar 是 γράμμα「文字·字迹」根 B2 入口——gramm(文字) + -ar(学问尾) 把“语法”还原成“关于文字的那门学问”，学生由此先立 gramm = 写下来的文字成品，再进 telegram(远道送来的文字)/program(预先写好的文字) 就都落在“文字成品”这条线上。",
      "与 graph 的分工：graph(γράφω) 指“书写、描画”这一行为，gramm(γράμμα) 指“写下来的文字、字母”这一成品；两根同源但互不列 cognate，教学以“动作 vs 成品”分开，decomposition lemma 不得互串。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'grammar'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:gramere|tree=1}}\n{{root|en|ine-pro|*gerbʰ-}}\nFrom {{inh|en|enm|gramere}}, from {{der|en|fro|gramaire||classical learning}}, from unattested {{der|en|la-vul|*grammāria}}, an alteration of {{der|en|la|grammatica}}, from {{der|en|grc|γραμματική||skilled in writing}}, from {{m|grc|γράμμα||line of writing}}, from {{m|grc|γράφω||write}}, from {{der|en|ine-pro|*gerbʰ-||to carve, scratch}}. Displaced native {{ncog|ang|stæfcræft}}; a {{doublet|en|glamour|glamoury|gramarye|grimoire|nocap=1}}. {{piecewise doublet|en|grammatic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/grammar",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "programmatic",
    "surface": "programmatic",
    "ipa": {
      "uk": "/ˌpɹəʊ.ɡɹəˈmæt.ɪk/",
      "us": "/ˌpɹoʊ.ɡɹəˈmæt.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "gramm"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "纲领性的；按计划、按程序推进的",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "πρό",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "在前·预先"
      },
      {
        "form": "gramm",
        "lemma": "γράφω / γράμμα / γραμματικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "文字·字迹"
      },
      {
        "form": "atic",
        "lemma": "-ατικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "pro-(在前、预先) + gramm(预先写好的文字) + -atic(与…有关的)：与预先写就的纲领、程序有关的 → 纲领性的；计算机语境指按既定程序自动执行的",
    "mnemonic": "政党把五年计划 program(提前写在纸上)、一条条列清楚，之后每一步都照着这张 gramm(文字) 走——这种“照单推进”的性质，就是 programmatic",
    "examples": [
      {
        "en": "The party published a programmatic document outlining its energy policy for the next decade.",
        "zh": "该党发布了一份纲领性文件，勾勒出未来十年的能源政策。"
      }
    ],
    "collocations": [
      "a programmatic approach",
      "programmatic music",
      "a programmatic document"
    ],
    "synonyms": [
      "systematic",
      "plan-based",
      "schematic"
    ],
    "cognates": [
      "grammar",
      "pangrammatic",
      "telegram",
      "program",
      "electrocardiogram"
    ],
    "irregularities": [
      "多领域义：programmatic 在政治语境指“纲领性的”（有明确施政纲领的），在音乐术语中指“标题音乐的、按剧情展开的”，在计算机语境指“程序的、按程序自动执行的”；三个义项都走 pro-(预先写好) + gramm(文字) 主线。",
      "与 program 的派生：program(名/动“节目单、程序；编制程序”) → programmatic(形)；-atic 把“预先写好的安排”转成性质描述。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'programmatic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|programme|-atic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/programmatic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pangrammatic",
    "surface": "pangrammatic",
    "ipa": {
      "uk": "/pæŋɡɹəˈmætɪk/",
      "us": "/pæŋɡɹəˈmætɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "gramm"
    ],
    "cefr": "C2",
    "frequencyRank": 80000,
    "difficulty": 3,
    "gloss": "全字母句的（含全部字母的）",
    "decomposition": [
      {
        "form": "pan",
        "lemma": "πᾶν",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "全部·所有"
      },
      {
        "form": "gramm",
        "lemma": "γράφω / γράμμα / γραμματικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "文字·字迹"
      },
      {
        "form": "atic",
        "lemma": "-ατικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "pan-(全部、所有) + gramm(字母、文字) + -atic(与…有关的)：与“包含全部字母”的句子有关的 → 全字母句的",
    "mnemonic": "打字练习里那句“敏捷的棕色狐狸跳过懒狗”一口气用齐了二十六个字母——pan(全部) gramm(字母) 都挤在这一句里，这种句子的性质就是 pangrammatic",
    "examples": [
      {
        "en": "The puzzle designer wrote a pangrammatic caption that used all twenty-six letters exactly once.",
        "zh": "谜题设计者写了一句全字母说明文字，二十六个字母每个恰好用了一次。"
      }
    ],
    "collocations": [
      "a pangrammatic sentence",
      "pangrammatic text",
      "a pangrammatic exercise"
    ],
    "synonyms": [
      "all-letter",
      "alphabetic-complete"
    ],
    "cognates": [
      "grammar",
      "programmatic",
      "telegram",
      "program",
      "electrocardiogram"
    ],
    "irregularities": [
      "术语链条：pangram(全字母句，pan-(全部) + -gram(来自 γράμμα 字母)) → pangrammatic(全字母句的)；最著名的例子是 “The quick brown fox jumps over the lazy dog.”，一句话含全部 26 个字母，常被用作字体预览与打字练习句。",
      "低频形容词：pangrammatic 属 C2 低频学术与谜题用词，日常表达多直接说 a sentence containing every letter；教学以 pangram 为记忆主体，-matic 只是把名词转成“与…有关的”形容词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pangrammatic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{affix|en|pangram|-atic}}, based on {{m|en|grammatic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pangrammatic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "telegram",
    "surface": "telegram",
    "ipa": {
      "uk": "/ˈtɛləˌɡɹæm/",
      "us": "/ˈtɛləˌɡɹeə̯m/"
    },
    "pos": "n",
    "rootIds": [
      "gramm"
    ],
    "cefr": "B2",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "电报（由电报线路传送的文字消息）",
    "decomposition": [
      {
        "form": "tele",
        "lemma": "τῆλε",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "远·在远处"
      },
      {
        "form": "gramm",
        "lemma": "γράφω / γράμμα / γραμματικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "文字·字迹"
      }
    ],
    "morphemeGloss": "tele-(远、在远处) + gramm(写下来的文字成品)：从远处送来的那一纸写好的文字 → 电报",
    "mnemonic": "老电影里报童举着一张纸冲进门大喊“加急电报”——那张从 tele(远处)寄到你手中的 gramm(文字)，就是 telegram，它是一件收到手的成品",
    "examples": [
      {
        "en": "In 1912 the ship’s crew sent a telegram begging a nearby vessel for help.",
        "zh": "1912 年，那艘船的船员发出一封电报，恳请附近的一艘船救援。"
      }
    ],
    "collocations": [
      "send a telegram",
      "an urgent telegram",
      "receive a telegram"
    ],
    "synonyms": [
      "cable",
      "wire message",
      "telegraph message"
    ],
    "cognates": [
      "grammar",
      "programmatic",
      "pangrammatic",
      "program",
      "electrocardiogram"
    ],
    "irregularities": [
      "root-teaching-required：telegram 是 γράμμα「文字·字迹」根 B2 成品锚点——tele-(远) + gramm(写好的文字) 把“电报”还原成“从远处送到的文字成品”，学生由此把 gramm 与 telegraph(graph 根，“传讯的行为”) 对照：一个收的是写好的字，一个做的是传的动作，两词义近而根不同，互不列 cognate。",
      "台账 origin=claude-fallback：机械池未命中 γράμμα「文字」义行，本词由 Claude 依 originForm γράφω / γράμμα / γραμματικός 补，词源引文待证据层核验。",
      "历史词：telegram 在当代英语中多见于历史叙述与固定说法，日常通信已被 email 与即时消息取代；教学以“远处送来的文字”为记忆锚点。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'telegram'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=telegraph message|:af|tele-<id:over a distance>|-gram<id:something recorded>}}\nFrom {{af|en|tele-|-gram}}.<ref>{{cite-journal|date=April 6, 1852|work=Albany Evening Journal|passage=A friend desires us to {{...}} introduce a new word into the vocabulary. It is ''telegram'', instead of ''telegraphic dispatch'', or ''telegraphic communication''.}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/telegram",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "program",
    "surface": "program",
    "ipa": {
      "uk": "/ˈpɹəʊ̯ˌɡɹæm/",
      "us": "/ˈpɹoʊ̯ˌɡɹæm/"
    },
    "pos": "n",
    "rootIds": [
      "gramm"
    ],
    "cefr": "B2",
    "frequencyRank": 800,
    "difficulty": 1,
    "gloss": "节目单；程序；计划，方案",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "πρό",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "在前·预先"
      },
      {
        "form": "gramm",
        "lemma": "γράφω / γράμμα / γραμματικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "文字·字迹"
      }
    ],
    "morphemeGloss": "pro-(在前、预先) + gramm(写好的文字)：预先写好的那一纸安排 → 节目单；照这份清单一步步执行的指令集 → 程序；也指活动计划、方案",
    "mnemonic": "晚会开场前，主持人手里那份按顺序列好节目的单子——pro(提前)写好的 gramm(文字)，观众照它知道下一个演什么，演员照它知道自己何时上场，这就是 program",
    "examples": [
      {
        "en": "The theatre printed a program listing every act, intermission, and cast member.",
        "zh": "剧院印了一份节目单，列出每一幕、每一次中场休息和全体演员。"
      }
    ],
    "collocations": [
      "a TV program",
      "a training program",
      "the program of events"
    ],
    "synonyms": [
      "schedule",
      "software",
      "curriculum"
    ],
    "cognates": [
      "grammar",
      "programmatic",
      "pangrammatic",
      "telegram",
      "electrocardiogram"
    ],
    "irregularities": [
      "root-teaching-required：program 是 γράμμα「文字·字迹」根 B2 入口——pro-(预先) + gramm(写好的文字) 把“节目单、程序”还原成“提前写好的那张单子”，学生由此先立 gramm = 写好的文字成品，再进 programmatic(照纲领执行的)/telegram(远道送来的文字) 就能沿“成品”迁移。",
      "台账 origin=claude-fallback：机械池未命中 γράμμα「文字」义行，本词由 Claude 依 originForm γράφω / γράμμα / γραμματικός 补，词源引文待证据层核验。",
      "美式拼写：美式英语一律作 program；英式英语中“节目单、计划”作 programme，但计算机“程序”两侧均作 program；本台账采用美式 program。",
      "多义项：program 名词可指节目单、计算机程序、活动计划三层含义，三层共用“预先写好的文字”主线；本台账取最常用的名词义，不细分语域。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'program'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per-|id1=before|*gerbʰ-}}\n{{bor+|en|fr|programme}}, from {{der|en|la-lat|programma||a proclamation, edict}}, from {{der|en|grc|πρόγραμμα||a written public notice, an edict}}, from {{m|grc|προγράφω||to set forth as a public notice}}, from {{m|grc|πρό||before}} + {{m|grc|γράφω||to write}}. {{doublet|en|programma}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/program",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "liberal",
    "surface": "liberal",
    "ipa": {
      "uk": "/ˈlɪb.(ə.)ɹəl/",
      "us": "/ˈləb.(ə.)ɹəl/"
    },
    "pos": "adj",
    "rootIds": [
      "liber"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "开明的，思想自由的；慷慨的",
    "decomposition": [
      {
        "form": "liber",
        "lemma": "liber / liberare",
        "type": "root",
        "lang": "latin",
        "coreImage": "自由·解放"
      },
      {
        "form": "al",
        "lemma": "-ālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "liber(自由的) + -al(与…有关的)：具有自由气质的 → 开明的、思想不设防的；对财物不设防 → 慷慨的",
    "mnemonic": "图书馆把冷门书全部摆上开架区、谁都能取——这种 liber(自由) 不设防的态度贴在人身上，就是 liberal 的气质",
    "examples": [
      {
        "en": "The university’s liberal arts curriculum asks students to sample subjects far outside their major.",
        "zh": "这所大学的博雅课程要求学生涉猎远超自己专业的学科。"
      }
    ],
    "collocations": [
      "a liberal education",
      "a liberal attitude",
      "liberal with praise"
    ],
    "synonyms": [
      "open-minded",
      "progressive",
      "generous"
    ],
    "antonyms": [
      "narrow-minded",
      "close-minded"
    ],
    "cognates": [
      "liberate",
      "liberty",
      "liberation",
      "libertine"
    ],
    "irregularities": [
      "root-teaching-required：liberal 是 liber「自由·解放」根 B2 入口——liber(自由的) + -al(与…有关的) 把“开明的”还原成“有自由气质的”，学生由此先立 liber = 自由，再进 liberate(使之自由)/liberty(自由之状态) 就都落在同一根上。",
      "多义项：liberal 有“开明的、思想自由的”“慷慨的”“博雅的（liberal arts）”与英式“量大的”等义项；本台账取最常用的“开明的；自由的”与“慷慨的”，各义项共用“不受拘束”主线。",
      "政治语域：美式英语中 Liberal / liberalism 指“自由派 / 自由主义”，与 conservative 相对；该义项由“思想不受传统束缚”引申而来。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liberal'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₁lewdʰ-}}\nThe adjective is from {{der|en|fro|liberal}}, from {{der|en|la|līberālis|t=befitting a freeman}}, from {{m|la|līber|t=free}}; it is attested since the 14th century. The noun is first attested in the 1800s.",
      "sourceUrl": "https://en.wiktionary.org/wiki/liberal",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "liberate",
    "surface": "liberate",
    "ipa": {
      "uk": "/ˈlɪbəɹeɪt/",
      "us": "/ˈlɪbəˌɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "liber"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 1,
    "gloss": "解放；释放；使摆脱束缚",
    "decomposition": [
      {
        "form": "liber",
        "lemma": "liber / liberare",
        "type": "root",
        "lang": "latin",
        "coreImage": "自由·解放"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "liber(自由的) + -ate(-āre，动词)：把自由交出去、使…处于自由状态 → 解放，释放；从某种束缚中脱出 → 使摆脱",
    "mnemonic": "监狱铁门打开、那人迈出门槛的那一步——liber(自由) 被重新交回他手里，这个“把自由交回去”的动作就是 liberate",
    "examples": [
      {
        "en": "The rescue team worked through the night to liberate the miners trapped below ground.",
        "zh": "救援队连夜作业，救出被困地下的矿工。"
      }
    ],
    "collocations": [
      "liberate a city",
      "liberate prisoners",
      "liberate resources"
    ],
    "synonyms": [
      "free",
      "release",
      "set free"
    ],
    "cognates": [
      "liberal",
      "liberty",
      "liberation",
      "libertine"
    ],
    "irregularities": [
      "root-teaching-required：liberate 是 liber「自由·解放」根 B2 动词锚点——liber(自由) + -ate(-āre 动词) 把“解放”还原成“把自由交出去”，学生由此把“使自由”与 liberal(自由的，性质) 配成一对：一个是动作，一个是状态。",
      "军事与社会用法：liberate 可指“解放（城市、战俘）”，也可用于抽象对象 liberate resources（盘活资源）、liberate sb from sth（使某人摆脱某种束缚）；核心始终是“交给自由”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liberate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*h₁lewdʰ-}}\n{{lbor|en|la|līberātus|t=freed, liberated; absolved, acquitted; released}}; see {{m+|en|-ate|w=1|pos={{lg|suffix}} forming {{lg|verb}}s, and used as the ending of [[participial adjective]]s and obsolete {{lg|past tense|past}} {{lg|participles}} from Latin}}. {{m|la||Līberātus}} is the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|līberō|t=to free, liberate; to absolve, acquit; to release}}, from {{m|la|līber|t=free, unrestricted}},<ref>{{R:OED Online|pos=v|id=7909774552|date=December 2025|nodot=1}}; {{R:Lexico|pos=v}}</ref><ref>{{R:OED Online|entry=† liberate|pos=adj|id=1207827202|date=December 2025}}</ref> + {{m|la|-ō|pos=suffix forming regular first-{{lg|conjugation}} verbs}}; and {{m|la||līberō}} is ultimately from {{der|en|ine-pro|*h₁léwdʰeros|t=free}}, from {{m|ine-pro|*h₁lewdʰ-|t=to grow; people}} + {{m|ine-pro|*-teros|pos=contrastive or oppositional adjectival suffix}} ({{m|ine-pro||*h₁léwdʰeros}} possibly originally meant ‘belonging to one’s own people’, excluding slaves who were captured from other groups of people, and thus later came to mean “free (not enslaved)”). Not related to {{m|en|deliberate}}.\n\n====Pronunciation====\n* {{lg|Verb}}:\n** {{IPA|en|/ˈlɪbəɹeɪt/|a=RP}}\n** {{IPA|en|/ˈlɪbəɹɛjt/|a=SSB}}\n** {{audio|en|LL-Q1860 (eng)-Vealhurl-liberate.wav|a=Southern England}}\n** {{IPA|en|/ˈlɪbəˌɹeɪt/|a=GA}}\n* {{lg|Adjective}} and {{lg|participle}}:\n** {{IPA|en|/ˈlɪbəɹet/|a=RP}}\n** {{IPA|en|/ˈlɪbəˌɹet/|a=GA}}\n* {{hyphenation|en|lib|er|ate}}\n\n====Verb====\n{{en-verb|+|+|+|+,liberate#Verb 2<l:obsolete>}} {{tlb|en|transitive}}\n\n# ''Often followed by'' '''[[from]]''': to [[allow]] or [[cause#Verb|cause]] (someone or something) to be [[free#Adjective|free]]; to [[set free]], to [[release#Verb|release]].\n#* {{RQ:Cowper Task|page=142|passage=Thus ſitting and ſurveying thus at eaſe / The globe and its concerns, I ſeem advanced / To ſome ſecure and more than mortal height, / That '''lib'rates''' and exempts me from them all.}}\n#* {{quote-book|en|year=1828|author=James Watson|chapter=Wrongous Imprisonment|title=A Practical View of the Statute Law of Scotland, from the Year MCCCCXXIV to the Close of the Session of Parliament MDCCCXXVII,{{nb...|in a Series of Titles, Alphabetically Arranged.}}|location=Edinburgh|publisher={{...|Printed [by]}} [James Walker] for Bell & Bradfute, and Thomas M. Shiells|volume=II|page=415|pageurl=https://archive.org/details/apracticalviews00watsgoog/page/n427/mode/1up|oclc=25620408|passage=[T]he prisoner being '''liberate''' in manner foresaid, it shall not be lawful to put or detain him in prison for the same crime, under the penalty of wrongous imprisonment, {{...}}}}\n#* {{RQ:Lane Arabian Nights|volume=I|story=Continuation of the Story of the Fisherman|page=97|passage=This is not a time for telling stories, when I am in this prison; but when thou '''liberatest''' me, I will relate to thee their case.}}\n#* {{RQ:Robert Browning La Saisiaz|page=52|passage=Walking slow to beating bosom surest solace soonest gives, / '''Liberates''' the brain o'erloaded—best of all restoratives.}}\n#* {{quote-book|en|year=1927|author=&#91;{{w|Karma Lingpa}}&#93;|chapter=[The General Conclusion]|translator=[[w:Kazi Dawa Samdup|Kazi Dawa-Samdup]]|editor=[[w:Walter Evans-Wentz|W[alter] Y[eeling] Evans-Wentz]]|title=[[w:Bardo Thodol|The Tibetan Book of the Dead: Or The After-death Experiences on the Bardo Plane, According to Lāma Kazi Dawa-Samdup’s English Rendering]]|location=London|publisher={{w|Oxford University Press}}; [[w:Humphrey Sumner Milford|Humphrey Milford]]|section=book II (The ''Sidpa Bardo''), part II (The Process of Rebirth)|page=196|pageurl=https://archive.org/details/tibetanbookofdea0000unse_w2j5/page/196/mode/1up|oclc=1862903|passage=The Doctrine {{quote-gloss|of the ''Bardo Thödol''}} is one which '''liberateth''' by being seen, without need of meditation or of ''sādhanā'' {{quote-gloss|perfected devotion}}; this Profound Teaching '''liberateth''' by being heard or being seen. This Profound Teaching '''liberateth''' those of great evil ''karma'' through the Secret Pathway.}}\n#* {{quote-journal|en|date=31 December 1978|author=Patricia Curtis|title=New Debate over Experimenting with Animals|journal=w:The New York Times Magazine|archiveurl=https://web.archive.org/web/20210122073330/https://www.nytimes.com/1978/12/31/archives/new-debate-over-experimenting-with-animals.html|location=New York, N.Y.|publisher=w:The New York Times Company|page=20|column=4|issn=0028-7822|oclc=762261046|passage=In Great Britain, where a vigorous antivivisection movement has existed for more than a century, a clandestine group called the Animal Liberation Front conducts commando-style raids on laboratories, '''liberating''' animals and sabotaging research equipment.}}\n## To [[free#Verb|free]] (someone or something) from [[discriminatory]] or [[oppressive]] [[attitude]]s, [[inhibition]], or [[restraint]].\n##: {{ux|en|You need to free your mind and '''liberate''' yourself from prejudice.}}\n##* {{RQ:Adam Smith Wealth of Nations|volume=II|chapter=Of Publick Debts|pages=568–569|pageref=568|passage=The moſt ſanguine projector, hovvever, could ſcarce flatter himſelf that any augmentation of this kind {{quote-gloss|in the form of certain taxes}} vvould be ſuch as could give any reaſonable hopes either of '''liberating''' the public revenue altogether, or even of making ſuch progress tovvards that liberation in time of peace, as either to prevent or to compenſate the further accumulation of the public debt in the next vvar.}}\n##* {{RQ:Edgeworth Leonora|volume=I|letter=XLI|lettername=Olivia to Madame de P——|page=273|passage=[A] little philosophy '''liberates''' our sex from the tyranny of custom, teaches us to disdain hypocrisy, and to glory in the simplicity of truth.}}\n##* {{RQ:Twain Roughing It|page=482|passage=They {{quote-gloss|the missionaries}} '''liberated''' woman and made her the equal of man.}}\n##* {{quote-av|en|year='''1991''' May 12 (first broadcast)|author=w:Clive Exton|actor=w:Stephen Fry|role=w:Jeeves|episode=[[w:Kidnapped! (Jeeves and Wooster)|Kidnapped!]]|title=w:Jeeves and Wooster|location=New York, N.Y.|publisher=[[w:A+E Global Media|A & E Home Video]]|season=2|number=5|isbn=978-0-7670-3562-0|passage=''Jeeves'': Foreign travel often '''liberates''' emotions best kept in check, sir. The air of North America is notoriously stimulating in this regard, as witness the regrettable behavior of its inhabitants in 1776. / ''{{w|Bertie Wooster}}'': Hm? What happened in 1776, Jeeves? / ''Jeeves'': I prefer not to dwell on it, if it's convenient to you, sir.}}\n## To release (someone) from [[slavery]]; to [[manumit]].\n## {{senseid|en|to free from occupying force}}{{lb|en|sometimes|ironic}} To free (a [[place#Noun|place]] such as a [[country#Noun|country]], or the [[resident#Noun|residents]] thereof) from an [[occupying#Adjective|occupying]] [[force#Noun|force]], or from [[oppression]] such as [[unjust]] [[rule#Noun|rule]].\n##* {{RQ:Shaw Young Actress|date=4 December 1944|page=181|passage=All your Italian friends must be starving now that we have \"'''liberated'''\" them.}}\n##* {{quote-book|en|year=1986|author=w:Jack Hemingway|chapter=14|title=Misadventures of a Fly Fisherman: My Life with and without Papa|location=Dallas, Tex.|publisher=Taylor Publishing Company|page=163|pageurl=https://archive.org/details/misadventuresoff00hemi/page/163/mode/1up|isbn=978-0-87833-379-0|passage=I announced that I was leaving with the two-and-a-half filled with with all of the automatic weapons from both camps plus all the plastique explosive, related equipment, and the pistols. They were to be used, I explained, in parts of France where the war was still going on, by Frenchmen who were still fighting to '''liberate''' their country from the Germans.}}\n## {{lb|en|chemistry|physics}} To cause ([[energy]] or a [[substance#Noun|substance]]) to be released through a [[chemical reaction]] or [[physical#Adjective|physical]] [[decomposition]].\n##: {{ux|en|Since the reaction '''liberates''' a large amount of chlorine gas, a powerful ventilation system is recommended.}}\n# {{lb|en|originally|military slang|euphemistic|informal}} To [[take#Verb|take]] ([[property#Noun|property]] [[belong#Verb|belonging]] to someone else) by force or [[theft]]; to [[loot#Verb|loot]], to [[rob#Verb|rob]], to [[steal#Verb|steal]].\n#: {{ux|en|We didn’t need IDs. We just '''liberated''' these beers from the back of the shop.}}\n#* {{quote-book|en|date=18 June 1969|author=Larry Clayton Powell, witness|chapter=Testimony of Mrs. Jean Powell and Larry Clayton Powell|title=Riots, Civil and Criminal Disorders: Hearings before the Permanent Subcommittee on Investigations of the Committee on Government Operations, United States Senate, Ninety-first Congress, First Session: Pursuant to Senate Resolution 26, 91th Cengress{{nb...|June 18, 24, and 25, 1969: Part 13: Printed for the Use of the Committee on Government Operations}}|location=Washington, D.C.|publisher=[[w:United States Government Publishing Office|U.S. Government Printing Office]]|volume_plain=part 19|page=3796|pageurl=https://books.google.com/books?id=ZS7pZS-4CxMC&pg=PA3796|oclc=640939909|passage=All members of the Black Guard must be willing to perform acts of violence before they are nominated. I had proven myself, when I was required to '''liberate''' (steal) dynamite, steal cars for robberies, and to perform disciplinary action against party members.}}\n#* {{quote-book|en|year=1977|author=[[w:Collin Wilcox (writer)|Collin Wilcox]]|chapter=14|title=Doctor, Lawyer&nbsp;…|location=New York, N.Y.|publisher=w:Random House|page=112|pageurl=https://archive.org/details/doctorlawyer00wilc/page/112/mode/1up|oclc=1272914117|passage=He was trying to '''liberate''' some funds for the revolution from a liquor store, and he got caught. It was his first time out, and he got flat-ass caught.}}\n#* {{quote-book|en|year=1986|author=w:Jack Hemingway|chapter=13|title=Misadventures of a Fly Fisherman: My Life with and without Papa|location=Dallas, Tex.|publisher=Taylor Publishing Company|pages=157–158|pageurl=https://archive.org/details/misadventuresoff00hemi/page/158/mode/1up|isbn=978-0-87833-379-0|passage=For expedience, he intended to use his talents to '''liberate''' a few choice bottles from the wine cellars without going through the difficulty of a formal requisition.}}\n\n=====Conjugation=====\n{{en-conj|old=1|stem=liberat|past_ptc_old=liberate}}\n\n=====Synonyms=====\n* {{l|en|befree}}\n* {{l|en|free}}\n\n=====Derived terms=====\n{{col3|en\n|liberated<pos:a>\n|liberating<pos:adjective, noun>\n|liberative\n|liberin\n|reliberate\n}}\n\n=====Related terms=====\n{{col3|en\n|liberal\n|liberation\n|liberator\n|liberatory\n|libertine\n|liberty\n}}\n\n=====Translations=====\n{{trans-top-also|to allow or cause (someone or something) to be free|set free|release}}\n* Afrikaans: {{t|af|bevry}}\n* Albanian: {{t+|sq|liroj}}, {{t+|sq|çliroj}}\n* Amharic: {{t|am|ለቀቀ}}\n* Arabic: {{t+|ar|حَرَّرَ}}\n* Aragonese: {{t-needed|an}}\n* Armenian: {{t+|hy|ազատագրել}}\n* Asturian: {{t|ast|lliberar}}\n* Azerbaijani: {{t|az|azad etmək}}\n* Belarusian: {{t|be|вызваля́ць|impf}}, {{t|be|вы́зваліць|pf}}\n* Breton: {{t|br|dieubi}}\n* Bulgarian: {{t+|bg|освобожда́вам|impf}}, {{t|bg|освободя́|pf}}\n* Burmese: {{t|my|လွတ်မြောက်စေ}}, {{t+|my|လွှတ်}} {{qualifier|set free}}\n* Catalan: {{t+|ca|alliberar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|解放}}\n* Czech: {{t|cs|osvobozovat|impf}}, {{t+|cs|osvobodit|pf}}\n* Danish: {{t|da|befri}}, {{t+|da|frigøre}}\n* Dhivehi: {{t-needed|dv}}\n* Dutch: {{t+|nl|bevrijden}}\n* Esperanto: {{t|eo|liberigi}}\n* Estonian: {{t+|et|vabastama}}\n* Extremaduran: {{t-needed|ext}}\n* Finnish: {{t+|fi|vapauttaa}}\n* French: {{t+|fr|libérer}}\n* Galician: {{t+|gl|liberar}}, {{t|gl|ceibar}}\n* Georgian: {{t|ka|გათავისუფლება}}\n* German: {{t+|de|befreien}}\n* Gothic: {{t|got|𐌲𐌰𐌻𐌰𐌿𐍃𐌾𐌰𐌽}}\n* Greek: {{t+|el|ελευθερώνω}}\n* Hebrew: {{t+|he|שחרר|tr=shikhrér|alt=שיחרר \\ שִׁחְרֵר}}\n* Hindi: {{t|hi|मुक्त करना}}, {{t|hi|आज़ाद करना}}, {{t|hi|रिहा करना}}\n* Hungarian: {{t+|hu|felszabadít}}\n* Icelandic: {{t+|is|frelsa}}\n* Ido: {{t+|io|libereskar}}\n* Indonesian: {{t+|id|membebaskan}}\n* Irish: {{t|ga|saor|id=free}}, {{t|ga|fuascail}}\n* Italian: {{t+|it|liberare}}\n* Japanese: {{t+|ja|解放|tr=かいほうする, kaihō suru|alt=解放する}}\n* Kazakh: {{t|kk|азат ету}}, {{t|kk|босату}}\n* Khmer: {{t+|km|រំដោះ}}, {{t+|km|បណ្ដោះ}}\n* Korean: {{t+|ko|해방(解放)하다}}\n* Kyrgyz: {{t+|ky|бошотуу}}, {{t|ky|азат кылуу}}\n* Lao: {{t|lo|ປົດປ່ອຍ}}\n* Latin: {{t|la|līberō}}, {{t|la|lībertō}}\n* Latvian: {{t|lv|atbrīvot}}\n* Lithuanian: {{t|lt|išlaisvinti}}, {{t|lt|išvaduoti}}\n* Luxembourgish: {{t|lb|befreien}}\n* Macedonian: {{t|mk|ослободува|impf}}, {{t|mk|ослободи|pf}}\n* Malay: {{t|ms|membebaskan}}\n* Māori: {{t+|mi|whakawātea}}, {{t|mi|wewete}}, {{t|mi|wetehere}}\n* Mirandese: {{t-needed|mwl}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|чөлөөлөх}}\n*: Mongolian script: {{t|mn|ᠴᠢᠯᠦᠭᠡᠯᠡᠬᠦ}}\n* Norwegian:\n*: Bokmål: {{t+|nb|frigjøre}}, {{t|nb|befri}}\n*: Nynorsk: {{t|nn|frigjere}}\n* Pashto: {{t+|ps|ازادول|tr=azādawǝl}}\n* Persian: {{t+|fa|آزاد کردن|tr=âzâd kardan}}, {{t+|fa|رهانیدن|tr=rahânidan}}\n* Polish: {{t+|pl|uwalniać|impf}}, {{t+|pl|uwolnić|pf}}, {{t+|pl|wyzwalać|impf}}, {{t+|pl|wyzwolić|pf}}, {{t|pl|oswabadzać|impf}}, {{t+|pl|oswobodzić|pf}}\n* Portuguese: {{t+|pt|libertar}}\n* Punjabi: {{t+|pa|ਅਜ਼ਾਦ ਕਰਨਾ}}, {{t|pa|ਰਿਹਾਈ ਦੇਣੀ}}\n* Quechua: {{t|qu|qispichiy}}\n* Romanian: {{t+|ro|elibera|alt=a elibera}}\n* Russian: {{t+|ru|освобожда́ть|impf}}, {{t+|ru|освободи́ть|pf}}, {{t+|ru|вызволя́ть|impf}}, {{t+|ru|вы́зволить|pf}}\n* Sanskrit: {{t+|sa|मुञ्चति}}\n* Scottish Gaelic: {{t|gd|sgaoil}}, {{t|gd|leig mu sgaoil}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|ослоба́ђати|impf}}, {{t|sh|ослобо̀дити|pf}}\n*: Latin: {{t+|sh|oslobáđati|impf}}, {{t+|sh|oslobòditi|pf}}\n* Slovak: {{t|sk|oslobodzovať|impf}}, {{t+|sk|oslobodiť|pf}}\n* Slovene: {{t|sl|osvobajati|impf}}, {{t|sl|osvoboditi|pf}}\n* Somali: {{t-needed|so}}\n* Spanish: {{t+|es|liberar}}, {{t+|es|librar}}, {{t+|es|libertar}}\n* Swedish: {{t+|sv|frigöra}}, {{t+|sv|befria}}\n* Tajik: {{t|tg|озод кардан}}, {{t|tg|раҳонидан}}\n* Tatar: {{t|tt|азат итәргә}}\n* Thai: {{t+|th|ปลดปล่อย}}\n* Turkish: {{t+|tr|serbest bırakmak}}, {{t+|tr|özgürleştirmek}}\n* Turkmen: {{t|tk|azat etmek}}\n* Ukrainian: {{t|uk|звільня́ти|impf}}, {{t|uk|звільни́ти|pf}}, {{t|uk|визволя́ти|impf}}, {{t|uk|ви́зволити|pf}}\n* Uyghur: {{t|ug|ئازاد قىلماق}}\n* Uzbek: {{t|uz|ozod qilmoq}}\n* Vietnamese: {{t+|vi|giải phóng}} ({{t+|vi|解放}})\n* Volapük: {{t-needed|vo}}\n* Walloon: {{t-needed|wa}}\n* Welsh: {{t+|cy|rhyddhau}}\n* Yiddish: {{t|yi|באַפֿרײַען}}\n{{trans-bottom}}\n\n{{trans-see|to release (someone) from slavery|manumit}}\n\n{{trans-top|to free (a place or the residents thereof) from an occupying force or from oppression}}\n* Bulgarian: {{t+|bg|освобожда́вам|impf}}, {{t|bg|освободя́|pf}}\n* Chinese:\n*: Mandarin: {{t+|cmn|解放}}\n* Finnish: {{t+|fi|vapauttaa}}\n* French: {{t-needed|fr}}\n{{trans-bottom}}\n\n{{trans-top|to cause (energy or a substance) to be released through a chemical reaction or physical decomposition}}\n* Bulgarian: {{t+check|bg|отде́лям|impf}}, {{t+check|bg|отделя́|pf}}\n* Chinese:\n*: Mandarin: {{t+|cmn|釋放}}\n* Finnish: {{t+|fi|vapauttaa}}\n* French: {{t-needed|fr}}\n{{trans-bottom}}\n\n{{trans-see|to take (property belonging to someone else) by force or theft|loot|rob|steal}}\n\n====Verb====\n{{head|en|verb form}}\n\n# {{alt of|en|liberated<ng:{{infl of|en|liberate||past|part}}>|from=obsolete}}.\n\n====Adjective====\n{{en-adj|-}}\n\n# {{lb|en|chiefly|Scotland|obsolete}} [[freed#Adjective|Freed]], [[released#Adjective|released]]; [[free#Adjective|free]].\n#* {{quote-book|en|year=1637|author=&#91;{{w|George Gillespie}}&#93;|chapter=That the Ceremonies are Inexpedient, because They Burden and Confirme the Papists|title=A Dispvte againﬆ the English-popish Ceremonies, Obtrvded vpon the Church of Scotland.{{nb...|Wherein Not Only Our ... against the Same are Strongly Confirmed but Likewise the Answeres and Defences of Our Opposites, such as Hooker, Mortovne, Bvrges, Sprinx, Paybody, Andrewes, Saravia, Tilen, Spotswood, Lindsey, Forbesse, &c. Particularly Confuted.}}|location=[Leiden, South Holland]|publisher={{...|Printed by}} [W. Christiaens]|section=section I, 2nd part (Against the Expediency of the Ceremonies)|page=24|pageurl=https://archive.org/details/bim_early-english-books-1475-1640_a-dispute-against-the-en_gillespie-george_1637/page/n81/mode/1up|oclc=79434542|passage=The Papiſts make advantage of the Ceremonies, and thereby confirme themſelves in Popery. {{...}} If vve vvere '''liberate''' from the Ceremonies, then might vve doe more againſt the Papiſts, and they ſhould not inſult as they doe.}}\n#* {{quote-book|en|year=1671|author=A Lover of Truth [pseudonym; [[d:Q18527342|Robert McWard]]]|chapter=The Third Dialogue Answered|title=The True Non-conformist: In Answere to the Modest and Free Conference betwixt a Conformist and a Non-conformist, about the Present Distempers of Scotland.{{nb...|By a Lover of Truth, and Published by Its Order.}}|location=[Amsterdam, South Holland?]|publisher=&#91;{{lg|s.n.}}&#93;|page=125|pageurl=https://archive.org/details/truemis00slsn/page/125/mode/1up|oclc=606639212|passage=[I]n place of eſtablishing true Chriſtian Liberty, vvhich you ſeem here to aſſert, it is evident, that you go about plainly to ſet up, an abſolute Spiritual tyranny, over the Church of [[w:God in Christianity|God]], and ſo load it vvith the Ceremonies, and innovations, a bondage more ſevere then the old diſpenſation, from vvhich vve are '''liberate'''; {{...}}}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/liberate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "liberty",
    "surface": "liberty",
    "ipa": {
      "uk": "/ˈlɪbəti/",
      "us": "/ˈlɪbəɾi/"
    },
    "pos": "n",
    "rootIds": [
      "liber"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "自由；自由权",
    "decomposition": [
      {
        "form": "liber",
        "lemma": "liber / liberare",
        "type": "root",
        "lang": "latin",
        "coreImage": "自由·解放"
      },
      {
        "form": "ty",
        "lemma": "-tās",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "状态·性质名词"
      }
    ],
    "morphemeGloss": "liber(自由的) + -ty(-tās，状态与性质名词)：处于自由之中的那种状态与权利 → 自由，自由权",
    "mnemonic": "自由女神像站在港口高举火炬——她手里的那束光标示的正是 liberty：想说什么、想去哪都不必先请示的那种状态",
    "examples": [
      {
        "en": "The protesters carried signs demanding liberty for the journalists held without trial.",
        "zh": "抗议者举着标语，要求给未经审判就被关押的记者以自由。"
      }
    ],
    "collocations": [
      "personal liberty",
      "take liberties with the rules",
      "at liberty to decide"
    ],
    "synonyms": [
      "freedom",
      "independence",
      "autonomy"
    ],
    "cognates": [
      "liberal",
      "liberate",
      "liberation",
      "libertine"
    ],
    "irregularities": [
      "root-teaching-required：liberty 是 liber「自由·解放」根 B2 名词锚点——liber(自由的) + -ty(状态名词) 把“自由”还原成“自由的那一种状态”，学生由此把 liberty(状态)、liberate(动作)、liberal(性质) 三词按“状态—动作—性质”排成一列。",
      "固定短语：take liberties with... 意为“对…随意篡改、放肆对待”，是 liberty 的惯用引申；at liberty to do 意为“有权、可以做…”；两个短语都保留“不受拘束”的核心。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liberty'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₁lewdʰ-}}\nFrom {{inh|en|enm|liberte}}, from {{der|en|fro|liberté}}, from {{der|en|la|libertas||freedom}}, from {{m|la|liber||free}}; see {{m|en|liberal}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/liberty",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "liberation",
    "surface": "liberation",
    "ipa": {
      "uk": "/ˌlɪbəˈɹeɪʃən/",
      "us": "/ˌlɪbəˈɹeɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "liber"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "解放；释放",
    "decomposition": [
      {
        "form": "liber",
        "lemma": "liber / liberare",
        "type": "root",
        "lang": "latin",
        "coreImage": "自由·解放"
      },
      {
        "form": "ation",
        "lemma": "-ātiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "liber(自由) + -ation(-ātiō，行为与结果名词)：把自由交出去这一行为及其结果 → 解放；从束缚中脱出 → 释放",
    "mnemonic": "城市解放日那天，老照片里人们涌上街头拆掉路障——liber(自由) + ation(那件事)：把自由还给整座城的那个历史性动作，就是 liberation",
    "examples": [
      {
        "en": "The museum’s new wing traces the city’s liberation and the difficult years that followed.",
        "zh": "博物馆的新展厅梳理了这座城市的解放历程及其后艰难的岁月。"
      }
    ],
    "collocations": [
      "national liberation",
      "the liberation of the city",
      "animal liberation"
    ],
    "synonyms": [
      "freeing",
      "release",
      "emancipation"
    ],
    "cognates": [
      "liberal",
      "liberate",
      "liberty",
      "libertine"
    ],
    "irregularities": [
      "抽象与集合：liberation 既可指“解放”这一抽象过程或事件（the liberation of the country 国家的解放），也可指一组人的“获释”（the liberation of the hostages 人质的获释）；-ation 把动词 liberate 凝固为名词。",
      "运动名称：liberation 在社会运动名称中常见（national liberation 民族解放、animal liberation 动物解放运动），核心均为“使其脱离束缚”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liberation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₁lewdʰ-}}\nBorrowed from {{bor|en|frm|libération}}, and from {{bor|en|la|liberatio|liberatio, liberationem|a freeing}}, from {{m|la|liberare}} past participle {{m|la|liberatus||set free}}; see {{m|en|liberate}}. By surface analysis, {{suf|en|liberate|ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/liberation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "libertine",
    "surface": "libertine",
    "ipa": {
      "uk": "/ˈlɪb.ə.tiːn/",
      "us": "/ˈlɪb.ɚ.tin/"
    },
    "pos": "n",
    "rootIds": [
      "liber"
    ],
    "cefr": "C2",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "放荡不羁者；放纵的人",
    "decomposition": [
      {
        "form": "liber",
        "lemma": "liber / liberare",
        "type": "root",
        "lang": "latin",
        "coreImage": "自由·解放"
      },
      {
        "form": "tine",
        "lemma": "-tīnus（指人名词）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…一类人"
      }
    ],
    "morphemeGloss": "liber(自由人、自由的) + -tine(-tīnus，指人名词)：本指“获释的自由人”（拉丁 libertinus），因“无人管束”被联想为“缺乏自制” → 放荡不羁者",
    "mnemonic": "古罗马获释奴隶第一次能自由支配自己，却没人管他几点回家——liber(自由) + tine(那类人)：一旦把“没人管”过成“什么都敢干”，就成了 libertine",
    "examples": [
      {
        "en": "The novel’s libertine hero spends his inheritance on parties and answers to no one.",
        "zh": "小说里那位放荡不羁的男主角把遗产挥霍在聚会上，谁的话也不听。"
      }
    ],
    "collocations": [
      "a literary libertine",
      "the libertine lifestyle",
      "play the libertine"
    ],
    "synonyms": [
      "debauchee",
      "hedonist",
      "profligate"
    ],
    "cognates": [
      "liberal",
      "liberate",
      "liberty",
      "liberation"
    ],
    "irregularities": [
      "语义演变红线：libertine 最初是中性词，指“获释奴隶及其子嗣”（拉丁 libertinus，liber“自由人” + -tīnus）；因“摆脱束缚”被联想为“不受礼法约束”，近代转为贬义“放荡不羁者”；教学必须讲清这条“假自由”演变线，不可直接当作“自由派”理解。",
      "与 liberal 的分家：liberal 是褒义“开明的、自由的”，libertine 是贬义“放纵的”，同出 liber(自由) 却在“自由是否需要自制”上分道扬镳；两句并列即可把褒贬钉死。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'libertine'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*h₁lewdʰ-}}\nFrom {{uder|en|la|libertinus||a freedman, prop. adj., of or belonging to the condition of a freedman}}, from {{m|la|libertus||a freedman}}, from {{m|la|liber||free}}; see [[liberal]], [[liberate]].\n\n====Noun====\n{{en-noun}}\n\n# {{lb|en|historical}} Someone freed from [[slavery]] in [[Ancient Rome]]; a [[freedman]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/libertine",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-respond",
    "type": "meaning-mcq",
    "wordIds": [
      "respond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "respond",
    "options": [
      "沮丧，灰心，丧失信心",
      "回应，答复；作出反应",
      "赞助者，赞助商；担保人",
      "通信往来；一致，相符"
    ],
    "optionWordIds": [
      "despond",
      "respond",
      "sponsor",
      "correspondence"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-respond",
    "type": "spell",
    "wordIds": [
      "respond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "回应，答复；作出反应",
    "rootHint": "spond = 许诺·担保",
    "accepted": [
      "respond"
    ]
  },
  {
    "id": "cloze-spond-respond",
    "type": "cloze",
    "wordIds": [
      "respond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When reporters asked when the data would be released, the director declined to ____.",
    "requiredPos": "v",
    "correctWordId": "respond",
    "options": [
      "sponsor",
      "correspondence",
      "legion",
      "respond"
    ]
  },
  {
    "id": "mcq-correspond",
    "type": "meaning-mcq",
    "wordIds": [
      "correspond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "correspond",
    "options": [
      "赞助者，赞助商；担保人",
      "回应，答复；作出反应",
      "沮丧，灰心，丧失信心",
      "相一致，相符合；通信"
    ],
    "optionWordIds": [
      "sponsor",
      "respond",
      "despond",
      "correspond"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-correspond",
    "type": "spell",
    "wordIds": [
      "correspond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "相一致，相符合；通信",
    "rootHint": "spond = 许诺·担保",
    "accepted": [
      "correspond"
    ]
  },
  {
    "id": "cloze-spond-correspond",
    "type": "cloze",
    "wordIds": [
      "correspond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The factory’s delivery records and the invoices ____ closely, so the auditor found no discrepancy.",
    "requiredPos": "v",
    "correctWordId": "correspond",
    "options": [
      "sponsor",
      "legality",
      "correspond",
      "correspondence"
    ]
  },
  {
    "id": "mcq-sponsor",
    "type": "meaning-mcq",
    "wordIds": [
      "sponsor"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sponsor",
    "options": [
      "通信往来；一致，相符",
      "回应，答复；作出反应",
      "沮丧，灰心，丧失信心",
      "赞助者，赞助商；担保人"
    ],
    "optionWordIds": [
      "correspondence",
      "respond",
      "despond",
      "sponsor"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-sponsor",
    "type": "spell",
    "wordIds": [
      "sponsor"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "赞助者，赞助商；担保人",
    "rootHint": "spond = 许诺·担保",
    "accepted": [
      "sponsor"
    ]
  },
  {
    "id": "cloze-spond-sponsor",
    "type": "cloze",
    "wordIds": [
      "sponsor"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The tech company became the main ____ of the city marathon, covering the cost of medals and water stations.",
    "requiredPos": "n",
    "correctWordId": "sponsor",
    "options": [
      "correspond",
      "respond",
      "despond",
      "sponsor"
    ]
  },
  {
    "id": "mcq-correspondence",
    "type": "meaning-mcq",
    "wordIds": [
      "correspondence"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "correspondence",
    "options": [
      "赞助者，赞助商；担保人",
      "相一致，相符合；通信",
      "沮丧，灰心，丧失信心",
      "通信往来；一致，相符"
    ],
    "optionWordIds": [
      "sponsor",
      "correspond",
      "despond",
      "correspondence"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-correspondence",
    "type": "spell",
    "wordIds": [
      "correspondence"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "通信往来；一致，相符",
    "rootHint": "spond = 许诺·担保",
    "accepted": [
      "correspondence"
    ]
  },
  {
    "id": "cloze-spond-correspondence",
    "type": "cloze",
    "wordIds": [
      "correspondence"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The archive preserved two boxes of ____ between the scientist and her former students.",
    "requiredPos": "n",
    "correctWordId": "correspondence",
    "options": [
      "correspond",
      "respond",
      "despond",
      "correspondence"
    ]
  },
  {
    "id": "mcq-despond",
    "type": "meaning-mcq",
    "wordIds": [
      "despond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "despond",
    "options": [
      "回应，答复；作出反应",
      "相一致，相符合；通信",
      "通信往来；一致，相符",
      "沮丧，灰心，丧失信心"
    ],
    "optionWordIds": [
      "respond",
      "correspond",
      "correspondence",
      "despond"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-despond",
    "type": "spell",
    "wordIds": [
      "despond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "沮丧，灰心，丧失信心",
    "rootHint": "spond = 许诺·担保",
    "accepted": [
      "despond"
    ]
  },
  {
    "id": "cloze-spond-despond",
    "type": "cloze",
    "wordIds": [
      "despond"
    ],
    "rootIds": [
      "spond"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Even after the grant was cut, the team refused to ____ and kept submitting proposals.",
    "requiredPos": "v",
    "correctWordId": "despond",
    "options": [
      "correspondence",
      "despond",
      "sponsor",
      "morphological"
    ]
  },
  {
    "id": "mm-spond",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "spond"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spond' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "spond",
    "options": [
      "直·正",
      "许诺·担保",
      "播种·植栽",
      "追问·搜寻"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-photograph",
    "type": "meaning-mcq",
    "wordIds": [
      "photograph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "photograph",
    "options": [
      "照片，相片",
      "电报；电报机，电报系统",
      "段落；段",
      "正字法；拼写体系"
    ],
    "optionWordIds": [
      "photograph",
      "telegraph",
      "paragraph",
      "orthography"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-photograph",
    "type": "spell",
    "wordIds": [
      "photograph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "照片，相片",
    "rootHint": "graph = 书写·描画",
    "accepted": [
      "photograph"
    ]
  },
  {
    "id": "cloze-graph-photograph",
    "type": "cloze",
    "wordIds": [
      "photograph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The wind scattered a pile of ____ across the studio floor, and she knelt to gather the ones showing her family.",
    "requiredPos": "n",
    "correctWordId": "photograph",
    "options": [
      "photograph",
      "terrify",
      "transport",
      "loquacious"
    ]
  },
  {
    "id": "mcq-paragraph",
    "type": "meaning-mcq",
    "wordIds": [
      "paragraph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "paragraph",
    "options": [
      "电报；电报机，电报系统",
      "正字法；拼写体系",
      "照片，相片",
      "段落；段"
    ],
    "optionWordIds": [
      "telegraph",
      "orthography",
      "photograph",
      "paragraph"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-paragraph",
    "type": "spell",
    "wordIds": [
      "paragraph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "段落；段",
    "rootHint": "graph = 书写·描画",
    "accepted": [
      "paragraph"
    ]
  },
  {
    "id": "cloze-graph-paragraph",
    "type": "cloze",
    "wordIds": [
      "paragraph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her editor underlined the opening ____ and asked her to move the thesis sentence into it.",
    "requiredPos": "n",
    "correctWordId": "paragraph",
    "options": [
      "terrific",
      "diaphanous",
      "paragraph",
      "dispense"
    ]
  },
  {
    "id": "mcq-autograph",
    "type": "meaning-mcq",
    "wordIds": [
      "autograph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "autograph",
    "options": [
      "段落；段",
      "电报；电报机，电报系统",
      "正字法；拼写体系",
      "亲笔签名（多指名人签名）"
    ],
    "optionWordIds": [
      "paragraph",
      "telegraph",
      "orthography",
      "autograph"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-autograph",
    "type": "spell",
    "wordIds": [
      "autograph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "亲笔签名（多指名人签名）",
    "rootHint": "graph = 书写·描画",
    "accepted": [
      "autograph"
    ]
  },
  {
    "id": "cloze-graph-autograph",
    "type": "cloze",
    "wordIds": [
      "autograph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A devoted fan waited outside the stage door for an hour just to ask the actor for an ____.",
    "requiredPos": "n",
    "correctWordId": "autograph",
    "options": [
      "expel",
      "optical",
      "conscientious",
      "autograph"
    ]
  },
  {
    "id": "mcq-telegraph",
    "type": "meaning-mcq",
    "wordIds": [
      "telegraph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "telegraph",
    "options": [
      "段落；段",
      "电报；电报机，电报系统",
      "照片，相片",
      "亲笔签名（多指名人签名）"
    ],
    "optionWordIds": [
      "paragraph",
      "telegraph",
      "photograph",
      "autograph"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-telegraph",
    "type": "spell",
    "wordIds": [
      "telegraph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "电报；电报机，电报系统",
    "rootHint": "graph = 书写·描画",
    "accepted": [
      "telegraph"
    ]
  },
  {
    "id": "cloze-graph-telegraph",
    "type": "cloze",
    "wordIds": [
      "telegraph"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The frontier town’s first ____ office opened in 1866, linking it to the capital by wire.",
    "requiredPos": "n",
    "correctWordId": "telegraph",
    "options": [
      "omniscient",
      "telegraph",
      "portable",
      "veracious"
    ]
  },
  {
    "id": "mcq-orthography",
    "type": "meaning-mcq",
    "wordIds": [
      "orthography"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "orthography",
    "options": [
      "段落；段",
      "照片，相片",
      "亲笔签名（多指名人签名）",
      "正字法；拼写体系"
    ],
    "optionWordIds": [
      "paragraph",
      "photograph",
      "autograph",
      "orthography"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-orthography",
    "type": "spell",
    "wordIds": [
      "orthography"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "正字法；拼写体系",
    "rootHint": "graph = 书写·描画",
    "accepted": [
      "orthography"
    ]
  },
  {
    "id": "cloze-graph-orthography",
    "type": "cloze",
    "wordIds": [
      "orthography"
    ],
    "rootIds": [
      "graph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Students of Arabic must learn its ____ before they can read a newspaper printed without vowel marks.",
    "requiredPos": "n",
    "correctWordId": "orthography",
    "options": [
      "volatile",
      "orthography",
      "describe",
      "humane"
    ]
  },
  {
    "id": "mm-graph",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "graph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'graph' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "graph",
    "options": [
      "书写·描画",
      "畜群·聚集",
      "矿藏·金属",
      "摊开·铺展"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-judicial",
    "type": "meaning-mcq",
    "wordIds": [
      "judicial"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "judicial",
    "options": [
      "明智的；有判断力的",
      "司法的；法庭的",
      "偏见，成见；（使抱）偏见",
      "裁决，判定；仲裁"
    ],
    "optionWordIds": [
      "judicious",
      "judicial",
      "prejudice",
      "adjudicate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-judicial",
    "type": "spell",
    "wordIds": [
      "judicial"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "司法的；法庭的",
    "rootHint": "judic = 审判·裁断",
    "accepted": [
      "judicial"
    ]
  },
  {
    "id": "cloze-judic-judicial",
    "type": "cloze",
    "wordIds": [
      "judicial"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Citizens can ask a higher court for a ____ review of the immigration ruling.",
    "requiredPos": "adj",
    "correctWordId": "judicial",
    "options": [
      "judicial",
      "adjudicate",
      "prejudice",
      "volition"
    ]
  },
  {
    "id": "mcq-judicious",
    "type": "meaning-mcq",
    "wordIds": [
      "judicious"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "judicious",
    "options": [
      "明智的；有判断力的",
      "裁决，判定；仲裁",
      "偏见，成见；（使抱）偏见",
      "造成偏见的；有害的，不利的"
    ],
    "optionWordIds": [
      "judicious",
      "adjudicate",
      "prejudice",
      "prejudicial"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-judicious",
    "type": "spell",
    "wordIds": [
      "judicious"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "明智的；有判断力的",
    "rootHint": "judic = 审判·裁断",
    "accepted": [
      "judicious"
    ]
  },
  {
    "id": "cloze-judic-judicious",
    "type": "cloze",
    "wordIds": [
      "judicious"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The manager chose her words with ____ care, praising the team’s effort without overpromising a bonus.",
    "requiredPos": "adj",
    "correctWordId": "judicious",
    "options": [
      "judicious",
      "adjudicate",
      "prejudice",
      "diploma"
    ]
  },
  {
    "id": "mcq-prejudice",
    "type": "meaning-mcq",
    "wordIds": [
      "prejudice"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prejudice",
    "options": [
      "裁决，判定；仲裁",
      "明智的；有判断力的",
      "司法的；法庭的",
      "偏见，成见；（使抱）偏见"
    ],
    "optionWordIds": [
      "adjudicate",
      "judicious",
      "judicial",
      "prejudice"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-prejudice",
    "type": "spell",
    "wordIds": [
      "prejudice"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "偏见，成见；（使抱）偏见",
    "rootHint": "judic = 审判·裁断",
    "accepted": [
      "prejudice"
    ]
  },
  {
    "id": "cloze-judic-prejudice",
    "type": "cloze",
    "wordIds": [
      "prejudice"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She argued that the juror’s ____ against immigrants had tainted the verdict.",
    "requiredPos": "n",
    "correctWordId": "prejudice",
    "options": [
      "adjudicate",
      "prejudicial",
      "prejudice",
      "judicious"
    ]
  },
  {
    "id": "mcq-prejudicial",
    "type": "meaning-mcq",
    "wordIds": [
      "prejudicial"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prejudicial",
    "options": [
      "明智的；有判断力的",
      "造成偏见的；有害的，不利的",
      "司法的；法庭的",
      "裁决，判定；仲裁"
    ],
    "optionWordIds": [
      "judicious",
      "prejudicial",
      "judicial",
      "adjudicate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-prejudicial",
    "type": "spell",
    "wordIds": [
      "prejudicial"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "造成偏见的；有害的，不利的",
    "rootHint": "judic = 审判·裁断",
    "accepted": [
      "prejudicial"
    ]
  },
  {
    "id": "cloze-judic-prejudicial",
    "type": "cloze",
    "wordIds": [
      "prejudicial"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The defence asked the judge to bar the image because it was ____ to a fair trial.",
    "requiredPos": "adj",
    "correctWordId": "prejudicial",
    "options": [
      "prejudice",
      "adjudicate",
      "alternate",
      "prejudicial"
    ]
  },
  {
    "id": "mcq-adjudicate",
    "type": "meaning-mcq",
    "wordIds": [
      "adjudicate"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "adjudicate",
    "options": [
      "裁决，判定；仲裁",
      "明智的；有判断力的",
      "造成偏见的；有害的，不利的",
      "偏见，成见；（使抱）偏见"
    ],
    "optionWordIds": [
      "adjudicate",
      "judicious",
      "prejudicial",
      "prejudice"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-adjudicate",
    "type": "spell",
    "wordIds": [
      "adjudicate"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "裁决，判定；仲裁",
    "rootHint": "judic = 审判·裁断",
    "accepted": [
      "adjudicate"
    ]
  },
  {
    "id": "cloze-judic-adjudicate",
    "type": "cloze",
    "wordIds": [
      "adjudicate"
    ],
    "rootIds": [
      "judic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The two neighbours hired a retired magistrate to ____ the boundary dispute without going to court.",
    "requiredPos": "v",
    "correctWordId": "adjudicate",
    "options": [
      "prejudicial",
      "prejudice",
      "judicious",
      "adjudicate"
    ]
  },
  {
    "id": "mm-judic",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "judic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'judic' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "judic",
    "options": [
      "排尿·尿",
      "审判·裁断",
      "连接·接合",
      "运动·启动"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-grammar",
    "type": "meaning-mcq",
    "wordIds": [
      "grammar"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "grammar",
    "options": [
      "电报（由电报线路传送的文字消息）",
      "节目单；程序；计划，方案",
      "语法，文法；语法书",
      "纲领性的；按计划、按程序推进的"
    ],
    "optionWordIds": [
      "telegram",
      "program",
      "grammar",
      "programmatic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-grammar",
    "type": "spell",
    "wordIds": [
      "grammar"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "语法，文法；语法书",
    "rootHint": "gramm = 文字·字迹",
    "accepted": [
      "grammar"
    ]
  },
  {
    "id": "cloze-gramm-grammar",
    "type": "cloze",
    "wordIds": [
      "grammar"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The proofreader circled every error of ____ in the manuscript before it went to print.",
    "requiredPos": "n",
    "correctWordId": "grammar",
    "options": [
      "programmatic",
      "pangrammatic",
      "incognito",
      "grammar"
    ]
  },
  {
    "id": "mcq-programmatic",
    "type": "meaning-mcq",
    "wordIds": [
      "programmatic"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "programmatic",
    "options": [
      "语法，文法；语法书",
      "全字母句的（含全部字母的）",
      "节目单；程序；计划，方案",
      "纲领性的；按计划、按程序推进的"
    ],
    "optionWordIds": [
      "grammar",
      "pangrammatic",
      "program",
      "programmatic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-programmatic",
    "type": "spell",
    "wordIds": [
      "programmatic"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "纲领性的；按计划、按程序推进的",
    "rootHint": "gramm = 文字·字迹",
    "accepted": [
      "programmatic"
    ]
  },
  {
    "id": "cloze-gramm-programmatic",
    "type": "cloze",
    "wordIds": [
      "programmatic"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The composer’s ____ piece follows the story of the play from the overture to the final chord.",
    "requiredPos": "adj",
    "correctWordId": "programmatic",
    "options": [
      "grammar",
      "program",
      "programmatic",
      "telegram"
    ]
  },
  {
    "id": "mcq-pangrammatic",
    "type": "meaning-mcq",
    "wordIds": [
      "pangrammatic"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pangrammatic",
    "options": [
      "全字母句的（含全部字母的）",
      "节目单；程序；计划，方案",
      "电报（由电报线路传送的文字消息）",
      "语法，文法；语法书"
    ],
    "optionWordIds": [
      "pangrammatic",
      "program",
      "telegram",
      "grammar"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-pangrammatic",
    "type": "spell",
    "wordIds": [
      "pangrammatic"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "全字母句的（含全部字母的）",
    "rootHint": "gramm = 文字·字迹",
    "accepted": [
      "pangrammatic"
    ]
  },
  {
    "id": "cloze-gramm-pangrammatic",
    "type": "cloze",
    "wordIds": [
      "pangrammatic"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For the typography challenge she wrote a ____ caption in which all twenty-six letters appeared at least once.",
    "requiredPos": "adj",
    "correctWordId": "pangrammatic",
    "options": [
      "program",
      "grammar",
      "telegram",
      "pangrammatic"
    ]
  },
  {
    "id": "mcq-telegram",
    "type": "meaning-mcq",
    "wordIds": [
      "telegram"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "telegram",
    "options": [
      "全字母句的（含全部字母的）",
      "语法，文法；语法书",
      "节目单；程序；计划，方案",
      "电报（由电报线路传送的文字消息）"
    ],
    "optionWordIds": [
      "pangrammatic",
      "grammar",
      "program",
      "telegram"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-telegram",
    "type": "spell",
    "wordIds": [
      "telegram"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "电报（由电报线路传送的文字消息）",
    "rootHint": "gramm = 文字·字迹",
    "accepted": [
      "telegram"
    ]
  },
  {
    "id": "cloze-gramm-telegram",
    "type": "cloze",
    "wordIds": [
      "telegram"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The butler hurried in with a ____ saying the master’s train had been delayed until midnight.",
    "requiredPos": "n",
    "correctWordId": "telegram",
    "options": [
      "telegram",
      "programmatic",
      "pangrammatic",
      "androgynous"
    ]
  },
  {
    "id": "mcq-program",
    "type": "meaning-mcq",
    "wordIds": [
      "program"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "program",
    "options": [
      "节目单；程序；计划，方案",
      "全字母句的（含全部字母的）",
      "纲领性的；按计划、按程序推进的",
      "语法，文法；语法书"
    ],
    "optionWordIds": [
      "program",
      "pangrammatic",
      "programmatic",
      "grammar"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-program",
    "type": "spell",
    "wordIds": [
      "program"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "节目单；程序；计划，方案",
    "rootHint": "gramm = 文字·字迹",
    "accepted": [
      "program"
    ]
  },
  {
    "id": "cloze-gramm-program",
    "type": "cloze",
    "wordIds": [
      "program"
    ],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The festival’s printed ____ lists the films, talk times, and venue for each day.",
    "requiredPos": "n",
    "correctWordId": "program",
    "options": [
      "program",
      "maneuver",
      "pangrammatic",
      "programmatic"
    ]
  },
  {
    "id": "mm-gramm",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "gramm"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gramm' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gramm",
    "options": [
      "光",
      "文字·字迹",
      "黑暗·幽暗",
      "手指·脚趾"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-liberal",
    "type": "meaning-mcq",
    "wordIds": [
      "liberal"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "liberal",
    "options": [
      "自由；自由权",
      "开明的，思想自由的；慷慨的",
      "解放；释放",
      "放荡不羁者；放纵的人"
    ],
    "optionWordIds": [
      "liberty",
      "liberal",
      "liberation",
      "libertine"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-liberal",
    "type": "spell",
    "wordIds": [
      "liberal"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "开明的，思想自由的；慷慨的",
    "rootHint": "liber = 自由·解放",
    "accepted": [
      "liberal"
    ]
  },
  {
    "id": "cloze-liber-liberal",
    "type": "cloze",
    "wordIds": [
      "liberal"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The club takes a ____ view of its dress code, so members show up in anything from suits to sneakers.",
    "requiredPos": "adj",
    "correctWordId": "liberal",
    "options": [
      "liberal",
      "libertine",
      "liberate",
      "liberation"
    ]
  },
  {
    "id": "mcq-liberate",
    "type": "meaning-mcq",
    "wordIds": [
      "liberate"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "liberate",
    "options": [
      "解放；释放；使摆脱束缚",
      "放荡不羁者；放纵的人",
      "自由；自由权",
      "解放；释放"
    ],
    "optionWordIds": [
      "liberate",
      "libertine",
      "liberty",
      "liberation"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-liberate",
    "type": "spell",
    "wordIds": [
      "liberate"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "解放；释放；使摆脱束缚",
    "rootHint": "liber = 自由·解放",
    "accepted": [
      "liberate"
    ]
  },
  {
    "id": "cloze-liber-liberate",
    "type": "cloze",
    "wordIds": [
      "liberate"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Volunteers worked for three days to ____ the injured hikers from the collapsed ravine.",
    "requiredPos": "v",
    "correctWordId": "liberate",
    "options": [
      "liberation",
      "liberate",
      "liberty",
      "libertine"
    ]
  },
  {
    "id": "mcq-liberty",
    "type": "meaning-mcq",
    "wordIds": [
      "liberty"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "liberty",
    "options": [
      "解放；释放；使摆脱束缚",
      "开明的，思想自由的；慷慨的",
      "自由；自由权",
      "解放；释放"
    ],
    "optionWordIds": [
      "liberate",
      "liberal",
      "liberty",
      "liberation"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-liberty",
    "type": "spell",
    "wordIds": [
      "liberty"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "自由；自由权",
    "rootHint": "liber = 自由·解放",
    "accepted": [
      "liberty"
    ]
  },
  {
    "id": "cloze-liber-liberty",
    "type": "cloze",
    "wordIds": [
      "liberty"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The judge reminded the jury that the accused is entitled to ____ until the trial begins.",
    "requiredPos": "n",
    "correctWordId": "liberty",
    "options": [
      "liberate",
      "liberal",
      "liberty",
      "heterogeneous"
    ]
  },
  {
    "id": "mcq-liberation",
    "type": "meaning-mcq",
    "wordIds": [
      "liberation"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "liberation",
    "options": [
      "自由；自由权",
      "开明的，思想自由的；慷慨的",
      "解放；释放",
      "放荡不羁者；放纵的人"
    ],
    "optionWordIds": [
      "liberty",
      "liberal",
      "liberation",
      "libertine"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-liberation",
    "type": "spell",
    "wordIds": [
      "liberation"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "解放；释放",
    "rootHint": "liber = 自由·解放",
    "accepted": [
      "liberation"
    ]
  },
  {
    "id": "cloze-liber-liberation",
    "type": "cloze",
    "wordIds": [
      "liberation"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The anniversary parade marked sixty years since the ____ of the capital from occupying forces.",
    "requiredPos": "n",
    "correctWordId": "liberation",
    "options": [
      "liberation",
      "liberate",
      "agnostic",
      "liberal"
    ]
  },
  {
    "id": "mcq-libertine",
    "type": "meaning-mcq",
    "wordIds": [
      "libertine"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "libertine",
    "options": [
      "放荡不羁者；放纵的人",
      "开明的，思想自由的；慷慨的",
      "解放；释放",
      "自由；自由权"
    ],
    "optionWordIds": [
      "libertine",
      "liberal",
      "liberation",
      "liberty"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-libertine",
    "type": "spell",
    "wordIds": [
      "libertine"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "放荡不羁者；放纵的人",
    "rootHint": "liber = 自由·解放",
    "accepted": [
      "libertine"
    ]
  },
  {
    "id": "cloze-liber-libertine",
    "type": "cloze",
    "wordIds": [
      "libertine"
    ],
    "rootIds": [
      "liber"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the painter’s letters he bragged about living like a ____ and answering to no one.",
    "requiredPos": "n",
    "correctWordId": "libertine",
    "options": [
      "liberal",
      "liberate",
      "libertine",
      "dictate"
    ]
  },
  {
    "id": "mm-liber",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "liber"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liber' group-23"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "liber",
    "options": [
      "自由·解放",
      "突出·耸立",
      "追问·搜寻",
      "温热·暖流"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-spond-respond",
    "translation": "记者们询问数据何时公布时，那位主任拒绝回应。",
    "explanation": "declined to ____ 中空位是不带宾语的动词，When reporters asked 给出“有人提问”的语境，整句的自然解读是“被问后给出答复”；on the record 一类新闻场景强化了应答指向。re-(回) + spond(承诺应答) 正是“把答复送回去”，故选 respond；correspond 表示“彼此一致”或“通信”时通常需要 to / with 引出对照物或对象，despond(沮丧) 与“记者提问”没有施受关系，两者都被句法和语境排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-spond-correspond",
    "translation": "工厂的发货记录与发票高度一致，因此审计员没有发现差异。",
    "explanation": "records 与 invoices 作并列主语、后接 closely，空位需要一个能连接两份单据、表示“对得上”的动词；auditor 与 no discrepancy 锁定核对账目的场景。cor-(相互) + re-(回) + spond(应答) 即“双方应答严丝合缝”，故选 correspond；respond(回应) 需要以提问或请求为前提，此处两份单据不会互相提问，despond(沮丧) 是情绪动词，无法让记录与发票相符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-spond-sponsor",
    "translation": "那家科技公司成了城市马拉松的主赞助商，承担奖牌和供水站的费用。",
    "explanation": "became the main ____ of 中空位是名词，covering the cost 说明它承担赛事开支，与公司、马拉松构成“出资换名分”的关系；tech company 与 marathon 指体育营销场景。spons(承诺担保，sponsus 分词词干) + -or(…的人) 即“替赛事担保出资的人”，故选 sponsor；correspondence 指“通信往来或一致”，与“承担费用”不构成同义关系，作 became 的补足语在语义上无法成立。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-spond-correspondence",
    "translation": "档案馆保存了那位科学家与她昔日学生之间的两箱通信。",
    "explanation": "two boxes of ____ 中空位是 of 后的名词，between the scientist and her former students 限定它属于两人之间的往来物，archive 与 preserved 指信件被长期收藏；boxes 是可数复数，提示空位可表示“一批信件”。cor-(相互) + re-(回) + spond(应答) + -ence(名词) 即“来回应答的记录”，故选 correspondence；sponsor 指“赞助者”这一类人，不能被 two boxes of 量化，也无法在科学家与学生之间成批存在。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-spond-despond",
    "translation": "即使科研经费被砍，团队也拒绝灰心，继续提交申请。",
    "explanation": "refused to ____ 与 and kept submitting proposals 构成转折：前半句是受挫（grant was cut），后半句是坚持行动，空位应是一种“因受挫而垮掉”的情绪状态；Even after 提示让步关系。de-(失去) + spond(承诺信心) 即“信心被抽走”，故选 despond；respond(回应) 要求有提问或请求作触发，此处没有对话对象，correspond(一致、通信) 需要 to / with 引出对象且与“继续申请”无语义对照。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-graph-photograph",
    "translation": "风吹散了散落在影棚地板上的一叠照片，她跪下来把显示家人身影的那些收拢起来。",
    "explanation": "a pile of ____ 与 the ones showing her family 中空位是可数名词复数，picked/gather 的对象必须是一件件能“显示家人”的物品，studio 与 wind 给出纸片被吹散的场景；photo-(光) + graph(描画) 即“光作的画”，故选 photographs；paragraph(段落) 是文字单位，不能 showing her family，telegraph 与 orthography 是通信系统与拼写体系，无法被风吹散成显示家人的纸片，autograph 是签名，与 family image 无对应。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-graph-paragraph",
    "translation": "她的编辑在开头段下画了线，请她把主题句移进这一段。",
    "explanation": "the opening ____ 与 into it 说明空位是一个位于文章开头、能容纳一个句子的文字单位；editor 与 thesis sentence 锁定改稿语境。para-(在旁边) + graph(书写) 即“在正文旁圈出的书写单位”，故选 paragraph；photograph、telegraph、orthography 分别是影像、通信系统与拼写体系，都不能 underlined 也无法装入一个主题句，autograph 是签名，不构成文章的可容纳单元。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-graph-autograph",
    "translation": "一位忠实粉丝在舞台门口等了一小时，只为向那位演员讨一个亲笔签名。",
    "explanation": "ask the actor for an ____ 中空位是 an 后的单数名词，fan 与 stage door 给出追星场景，waited an hour 强调它值得等待；an 排除了以辅音音素开头的 photograph。auto-(自己) + graph(写) 即“本人亲手写下的字迹”，故选 autograph；orthography 虽以元音开头、语法上可接 an，但它是抽象的拼写体系，演员不可能“给”出一套正字法，paragraph 与 telegraph 同样无法被粉丝逐个讨要。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-graph-telegraph",
    "translation": "这座边疆小镇的第一家电报局于 1866 年开业，用线路把它与首都连通。",
    "explanation": "the first ____ office 中空位是 office 的前置修饰语，opening in 1866 与 linking it to the capital by wire 说明它是一处靠线路传递文字的机构；frontier town 指十九世纪的通信建设。tele-(远) + graph(写) 即“把字送到远处”，telegraph office 是历史固定说法，故选 telegraph；photograph office、autograph office、paragraph office 在英语中均无此机构义，orthography 是规则体系，不能成为一间有开业日期、铺设有线线路的办公室。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-graph-orthography",
    "translation": "学习阿拉伯语的学生必须先掌握它的正字法，才能读不带元音符号的报纸。",
    "explanation": "learn its ____ 与 read a newspaper printed without vowel marks 说明空位是一套关于“字怎么写、怎么标”的规则体系，Students of Arabic 锁定文字系统学习场景。ortho-(正) + graph(写) + -y(体系名词) 即“把字写正的规范”，故选 orthography；photograph 是具体影像、不能被 learn 掌握为规则，paragraph 是文章单位，telegraph 是通信方式，autograph 是某人的签名，三者都无法解释“不带元音符号仍能阅读”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-judic-judicial",
    "translation": "公民可以请求上级法院对那项移民裁决进行司法复核。",
    "explanation": "a higher court 与 of the immigration ruling 把空位锁定为法院体系内部的一种审查活动，judicial review（司法复核）是英语法律中的固定术语，空位是修饰 review 的形容词；Citizens can ask 说明这是制度赋予的救济渠道。judic(审判) + -ial(与…有关的) 即“与司法审判有关的”，故选 judicial；judicious(明智的) 可作定语，但“明智的复核”不是法律术语，且句中没有任何评价此人明智的线索，prejudicial(造成偏见的) 与“公民请求上级法院审查”这一纠错机制方向相反，均被语境排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-judic-judicious",
    "translation": "经理措辞很讲究，既表扬了团队的努力，又没有对奖金作出过度承诺。",
    "explanation": "chose her words with ____ care 与 without overpromising 说明空位修饰 care，描述的是一种“说话说得有分寸”的做事方式；praising 与 overpromising 构成两难，需要权衡后开口。judic(裁断) + -ious(具有…性质的) 即“有判断力的”，故选 judicious；judicial(司法的) 只能修饰法院、判决一类名词，不能修饰一个人的措辞，prejudicial(造成偏见的) 是贬义，与“表扬又不过度承诺”的得体表现不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-judic-prejudice",
    "translation": "她主张，那名陪审员对移民的偏见已经玷污了判决。",
    "explanation": "the juror’s ____ 与 against immigrants 中空位是名词，tainted the verdict 说明它是一种先于证据、影响裁判的心理倾向；jury 与 verdict 把语境锁在庭审。pre-(先) + judic(判断) 即“抢先落下的判决”，故选 prejudice；本根其余四词均为形容词或动词（judicial / judicious / prejudicial / adjudicate），在 juror’s 之后无法充当名词中心语，词性隔离即给出唯一解。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-judic-prejudicial",
    "translation": "辩方请求法官排除那张图片，因为它会妨碍公正审判。",
    "explanation": "it was ____ to a fair trial 中空位是形容词，to 引出受影响的对象，bar the image 说明辩方认为该图片会对裁判者产生不当影响；defence 与 judge 指庭审中的证据排除申请。pre-(先) + judic(判断) + -ial(与…有关的) 即“会让人提前下判断的”，prejudicial to a fair trial 是法律固定说法，故选 prejudicial；judicial(司法的) 描述制度属性，无法解释“为什么要排除一张图片”，judicious(明智的) 是褒义，与 bar 的排除动作方向相反。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-judic-adjudicate",
    "translation": "两位邻居雇了一位退休治安官来裁决边界纠纷，免得对簿公堂。",
    "explanation": "hired a retired magistrate to ____ the boundary dispute 中空位是 to 后的动词，without going to court 说明这次裁断由第三方在庭外完成；neighbours 与 boundary dispute 给出民事纠纷场景。ad-(加以) + judic(裁断) + -ate(动词) 即“把裁断正式作出”，故选 adjudicate；本根其余四词均为形容词或名词（judicial / judicious / prejudice / prejudicial），无法跟在 hired…to 之后作谓语动词，词性隔离即排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-gramm-grammar",
    "translation": "校对员把稿子里每一处语法错误都圈了出来，然后才送去付印。",
    "explanation": "every error of ____ 中空位是 of 后的名词，proofreader 与 manuscript 锁定出版前的文字检查场景，error 说明它是一套关于“怎么写才对”的规则出了问题。gramm(文字) + -ar(学问名词尾) 即“关于文字的学问”，故选 grammar；本根其余四词为形容词（programmatic / pangrammatic）与名词 telegram / program，telegram 是一则具体消息、program 是一张清单或软件，都不能被 every error of 修饰为错误的类型，词性与语义共同排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-gramm-programmatic",
    "translation": "作曲家那部标题性乐曲从序曲到最后一个和弦，一路跟随着剧本的故事展开。",
    "explanation": "____ piece 与 follows the story of the play 中空位是修饰 piece 的形容词，from the overture to the final chord 说明整首乐曲按剧情线索推进；composer 与 play 指标题音乐。pro-(预先写好的) + gramm(文字) + -atic(与…有关的) 在音乐中即“依标题或剧情写成的”，programmatic piece 是术语，故选 programmatic；pangrammatic(全字母句的) 只能描述文字游戏，与序曲、和弦、剧情没有语义关联，其余三词为名词，无法放在 piece 之前。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-gramm-pangrammatic",
    "translation": "为了参加字体排印挑战，她写了一句全字母说明文字，二十六个字母每一个至少出现一次。",
    "explanation": "____ caption 与 all twenty-six letters appeared at least once 直接给出判据：空位必须表示“包含全部字母”这一性质；typography challenge 锁定字体与字母展示场景。pan-(全部) + gramm(字母) + -atic(与…有关的) 正是“与全字母有关的”，故选 pangrammatic；programmatic(按计划的) 与“二十六个字母都出现”没有必然联系，句子没有任何剧情、节目或执行计划的线索，其余三词为名词，不能修饰 caption。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-gramm-telegram",
    "translation": "管家匆匆走进来，递上一封电报，说主人的火车晚点到午夜。",
    "explanation": "with a ____ saying 中空位是单数名词，saying 后接消息内容，hurried in 强调它是一则刚送到、需要立刻转交的讯息；master 与 train 指电报时代的宅邸场景。tele-(远) + gramm(写好的文字) 即“从远处送来的文字成品”，故选 telegram；本根其余名词 grammar 是一门学问、program 是一张清单，都无法被 saying 修饰成传递消息的物件，programmatic 与 pangrammatic 是形容词，不能作 with 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-gramm-program",
    "translation": "电影节印出的节目单列出了每天的影片、讲座时间和场地。",
    "explanation": "The festival’s printed ____ 与 lists the films, talk times, and venue 说明空位是一份印出来、按天罗列活动安排的纸面文件；festival 与 printed 给出活动指南的场景。pro-(预先) + gramm(写好的文字) 即“提前写好的那张安排单”，故选 program；本根其余名词 grammar 是语言规则、telegram 是一则消息，都不能逐日 lists 一场电影节的全部日程，programmatic 与 pangrammatic 是形容词，无法被 printed 直接修饰为一份文件。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-liber-liberal",
    "translation": "这家俱乐部对着装要求持宽松态度，所以会员穿什么的都有，从西装到运动鞋都有人穿。",
    "explanation": "takes a ____ view of 中空位是形容词，修饰 view，anything from suits to sneakers 说明规矩被放得很宽；dress code 给出社交场合的着装规则场景。liber(自由的) + -al(与…有关的) 即“不受拘束的”，a liberal view of the dress code 是自然搭配，故选 liberal；本根其余四词为动词 liberate 与名词 liberty / liberation / libertine，均不能放在 a 与 view 之间作前置定语，词性隔离即给出唯一解。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-liber-liberate",
    "translation": "志愿者连续工作三天，把受伤的徒步者从坍塌的峡谷中救出。",
    "explanation": "worked for three days to ____ the injured hikers 中空位是 to 后的动词，from the collapsed ravine 给出被救者所处的物理束缚，injured 说明这是一次人道救援。liber(自由) + -ate(-āre 动词) 即“使…获得自由”，故选 liberate；本根其余四词为形容词 liberal 与名词 liberty / liberation / libertine，无法跟在 worked…to 之后作谓语动词，词性隔离即排除。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-liber-liberty",
    "translation": "法官提醒陪审团，在审判开始之前，被告有权获得保释（人身自由）。",
    "explanation": "is entitled to ____ 中空位是 to 后的名词，until the trial begins 限定它只持续到开庭，judge 与 jury 锁定刑事庭审中“开庭前不被关押”的权利场景。liber(自由的) + -ty(状态名词) 即“人身自由的状态”，be entitled to liberty 是“有权获得保释/人身自由”的正式说法，故选 liberty；liberation 指“解放、释放”这一事件或过程，不能被 entitled to 修饰成一项当下享有的权利，libertine 是“放纵的人”，与权利无关，liberal 是形容词，无法作 to 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-liber-liberation",
    "translation": "周年纪念游行纪念了首都从占领军手中获得解放六十周年。",
    "explanation": "since the ____ of the capital 中空位是名词，from occupying forces 说明它是一次从占领状态中脱离出来的历史性事件，anniversary parade 与 sixty years 指周年纪念。liber(自由) + -ation(行为与结果名词) 即“把自由还给首都的那件事”，故选 liberation；liberty 指“自由”这种状态而非一次事件，不能被 sixty years since 修饰为周年起点，libertine 是“放纵的人”，与占领、解放无语义关联，liberal 是形容词，不能作 of 的宾语中心语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "questionId": "cloze-liber-libertine",
    "translation": "在那位画家的书信里，他吹嘘自己过得像个浪荡子，谁的话也不听。",
    "explanation": "living like a ____ 中空位是名词，bragged 与 answering to no one 说明空位所指的人以不受约束、纵情享乐为荣；painter’s letters 给出人物自述场景。liber(自由人) + -tine(-tīnus，指人名词) 经语义演变指“放荡不羁者”，living like a libertine 是惯用说法，故选 libertine；liberty(自由) 与 liberation(解放) 是状态与事件名词，不能被 like a 修饰成一类活法的人，liberal(开明的) 是形容词，无法作 living like 的宾语中心语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "spond",
    "senses": [
      {
        "sense": "把承诺送回去",
        "gloss": "re- + spond：对方发出请求或提问，你把答复与承诺回赠过去",
        "hook": "把处理时限与道歉一起寄回客户的那封邮件",
        "words": [
          "respond"
        ]
      },
      {
        "sense": "双方应答严丝合缝",
        "gloss": "cor- + re- + spond：两方的承诺来回对得上",
        "hook": "笔友信封上日期总能对上的邮戳",
        "words": [
          "correspond"
        ]
      },
      {
        "sense": "替人担保的那个人",
        "gloss": "spons(sponsus 分词词干) + -or：签下承诺与担保的施动者",
        "hook": "在赞助合同上落笔、名字印上球衣的公司代表",
        "words": [
          "sponsor"
        ]
      },
      {
        "sense": "来回应答的记录与状态",
        "gloss": "cor- + re- + spond + -ence：通信往来的总和，或彼此相符的状态",
        "hook": "档案柜里一摞寄出、一摞贴回执的两箱信",
        "words": [
          "correspondence"
        ]
      },
      {
        "sense": "信心被抽走",
        "gloss": "de- + spond：失去曾经许下的承诺与信心",
        "hook": "成绩出来那天被一张张撕下的倒计时表",
        "words": [
          "despond"
        ]
      }
    ],
    "memoryHook": "spondeo / sponsus「许诺、担保」：spond 是“许下承诺”——把承诺送回去是 respond，双方承诺对得上是 correspond，替人担保的人是 sponsor，来回承诺的记录是 correspondence，承诺与信心被抽走是 despond；五词都绕“承诺在不在、送没送到”转。",
    "analogies": [
      "respond 与 correspond 是 spond 的两种方向：respond 让承诺沿原路 re(送回) 给对方，correspond 让承诺 cor(在双方之间) 往返到彼此对得上；一个是单程回信，一个是双向咬合。",
      "sponsor 与 despond 是 spond 的一正一反：spons(签下承诺) 用 -or 指向一个站出来担保的人，de-(失去) 抽掉承诺，把人推向沮丧；一个把承诺加上去，一个把承诺拿下来。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "rootId": "graph",
    "senses": [
      {
        "sense": "用光作画",
        "gloss": "photo-(光) + graph(描画)：让光把影像描下来并固定",
        "hook": "显影液里一点点浮出人影的那张相纸",
        "words": [
          "photograph"
        ]
      },
      {
        "sense": "在旁边画出的书写单位",
        "gloss": "para-(在旁边) + graph(书写)：标示另起一节的那一笔所圈出的一块文字",
        "hook": "编辑在正文旁画下的那条短竖线",
        "words": [
          "paragraph"
        ]
      },
      {
        "sense": "亲手写下的字迹",
        "gloss": "auto-(自己) + graph(写)：本人亲自落笔的签名",
        "hook": "球星在球衣背面亲手写下的名字",
        "words": [
          "autograph"
        ]
      },
      {
        "sense": "把字画到远处",
        "gloss": "tele-(远) + graph(写)：跨越距离的传讯方式",
        "hook": "哒哒作响、把字母送进电线的那台发报机",
        "words": [
          "telegraph"
        ]
      },
      {
        "sense": "把每个字写正的体系",
        "gloss": "ortho-(正) + graph(写) + -y(体系名词)：规范拼写的整套规则",
        "hook": "accommodation 要连写两个 c、两个 m 的那条规矩",
        "words": [
          "orthography"
        ]
      }
    ],
    "memoryHook": "γράφω「书写、描画」：graph 是“画与写”——用光画是 photograph，在旁边画出段落是 paragraph，亲手画下名字是 autograph，把字画到远处是 telegraph，把每个字画正的体系是 orthography；五词都是 γράφω 这支笔的不同握法。",
    "analogies": [
      "photograph 与 autograph 是 graph 的两种“谁在执笔”：photograph 让光执笔，画下眼前的世界；autograph 让本人执笔，画下自己的名字；一个记录外物，一个留下自己。",
      "paragraph 与 orthography 是 graph 的两个层面：paragraph 是书写行为中圈出的一个结构单位，orthography 是规定书写是否正确的整套规则；一个是格子里的内容，一个是格子的划法。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "rootId": "judic",
    "senses": [
      {
        "sense": "与审判制度有关",
        "gloss": "judic + -ial：司法的、法庭的，落在机构与程序上",
        "hook": "法院门口“闲人免进”牌子背后的那套系统",
        "words": [
          "judicial"
        ]
      },
      {
        "sense": "具备正确裁断的能力",
        "gloss": "judic + -ious：有判断力的、明智的，落在人身上",
        "hook": "拍桌子声中唯一说“先把数据摆出来”的那个人",
        "words": [
          "judicious"
        ]
      },
      {
        "sense": "抢先落下的判决",
        "gloss": "pre-(先) + judic + -e：没听证就先下的判断",
        "hook": "面试官扫一眼简历就在心里判完的那一下",
        "words": [
          "prejudice"
        ]
      },
      {
        "sense": "会让人提前下不利判断的",
        "gloss": "pre- + judic + -ial：造成偏见的、有害的",
        "hook": "庭审前当众说出、让陪审团提前宣判的那句话",
        "words": [
          "prejudicial"
        ]
      },
      {
        "sense": "把裁断正式作出",
        "gloss": "ad- + judic + -ate：对纠纷落槌收口",
        "hook": "评委席正中敲下的那一记木槌",
        "words": [
          "adjudicate"
        ]
      }
    ],
    "memoryHook": "iudex / iūdicis「审判、裁断」：judic 是“判”——制度层面的判是 judicial，能力层面的判是 judicious，抢先的判是 prejudice，造成预断的是 prejudicial，正式落槌的判是 adjudicate；五词都在回答“谁在什么时候下判决”。",
    "analogies": [
      "judicial 与 judicious 是 judic 的两副面孔：-ial 把“判”挂到法院与程序上，-ious 把“判”挂到人的判断力上；一个说“这里由谁判”，一个说“这个人会不会判”。",
      "prejudice 与 adjudicate 是 judic 的一歪一正：pre-(先) 让判断跑在证据前面，形成偏见；ad-(加以) 让判断压在证据之后，成为裁决；一个抢跑，一个落槌。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "rootId": "gramm",
    "senses": [
      {
        "sense": "关于文字的学问",
        "gloss": "gramm + -ar：教人把文字按规则摆对位置",
        "hook": "被红笔圈出“的地得”的那本语法手册",
        "words": [
          "grammar"
        ]
      },
      {
        "sense": "照预先写好的单子推进",
        "gloss": "pro- + gramm + -atic：纲领性的、按程序执行的",
        "hook": "五年计划里一条条列好、逐项兑现的条款",
        "words": [
          "programmatic"
        ]
      },
      {
        "sense": "一句话装下全部字母",
        "gloss": "pan- + gramm + -atic：全字母句的",
        "hook": "那句用齐二十六个字母的打字练习句",
        "words": [
          "pangrammatic"
        ]
      },
      {
        "sense": "从远处送到的文字",
        "gloss": "tele- + gramm：电报这一纸消息成品",
        "hook": "报童举着冲进门喊“加急”的那张纸",
        "words": [
          "telegram"
        ]
      },
      {
        "sense": "预先写好的那张单子",
        "gloss": "pro- + gramm：节目单、程序、计划",
        "hook": "主持人手里按顺序列好节目的那张纸",
        "words": [
          "program"
        ]
      }
    ],
    "memoryHook": "γράμμα「写下来的文字、字母」：gramm 是“成品”——关于成品的学问是 grammar，按成品执行是 programmatic，装下全部字母的成品是 pangrammatic，远道送来的成品是 telegram，提前写好的成品是 program；与 graph（书写行为）同源分工，互不列 cognate。",
    "analogies": [
      "telegram 与 telegraph 是 graph / gramm 两根的最近对照：telegraph(graph 根) 描述“把字传到远处”这一行为与机器，telegram(gramm 根) 描述“送到你手上的那一纸文字”这一成品；一个动词性的过程，一个名词性的结果。",
      "program 与 programmatic 是同一条线上的两级：program 是预先写好的那张单子本身，programmatic 是“照着这张单子推进”的性质；一个是可以握在手里的纸，一个是按纸行事的方式。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  },
  {
    "rootId": "liber",
    "senses": [
      {
        "sense": "不受拘束的气质",
        "gloss": "liber + -al：开明的、慷慨的，落在人的态度上",
        "hook": "把冷门书全摆上开架区的那座图书馆",
        "words": [
          "liberal"
        ]
      },
      {
        "sense": "把自由交出去",
        "gloss": "liber + -ate(-āre)：使…获得自由的动作",
        "hook": "监狱铁门打开、那人迈出门槛的那一步",
        "words": [
          "liberate"
        ]
      },
      {
        "sense": "自由的那一种状态",
        "gloss": "liber + -ty(-tās)：人身自由与自由权",
        "hook": "港口高举火炬的自由女神像",
        "words": [
          "liberty"
        ]
      },
      {
        "sense": "把自由还回去的那件事",
        "gloss": "liber + -ation(-ātiō)：解放事件与获释结果",
        "hook": "解放日涌上街头拆掉路障的人群",
        "words": [
          "liberation"
        ]
      },
      {
        "sense": "把自由过成了放纵",
        "gloss": "liber(自由人) + -tine(-tīnus)：获释自由人 → 放荡不羁者",
        "hook": "挥霍遗产、谁的话也不听的那位浪荡子",
        "words": [
          "libertine"
        ]
      }
    ],
    "memoryHook": "liber / liberare「自由、使自由」：liber 是“自由”——态度上的自由是 liberal，动作上的自由是 liberate，状态上的自由是 liberty，事件上的自由是 liberation，被过成放纵的自由是 libertine；褒贬之间只差“要不要自制”。",
    "analogies": [
      "liberty 与 liberate 是 liber 的一静一动：-ty(-tās) 把自由凝固成一种可以主张的状态，-ate(-āre) 把自由放回手里变成一个交付的动作；一个是握在手里的权利，一个是把权利交出去的那一下。",
      "liberal 与 libertine 是 liber 的褒贬两端：liberal 让自由表现为不设防的开明，libertine 让自由滑向不设防的放纵；同是“不受拘束”，前者不伤害他人，后者先伤害自己。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-23.draft.ts（group-23）"
      ]
    }
  }
];
