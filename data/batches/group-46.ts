/**
 * 组批次 group-46（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "society",
    "surface": "society",
    "ipa": {
      "uk": "/səˈsaɪ.ə.ti/",
      "us": "/səˈsaɪ.ə.ti/"
    },
    "pos": "n",
    "rootIds": [
      "soci"
    ],
    "cefr": "B1",
    "frequencyRank": 1200,
    "difficulty": 1,
    "gloss": "社会；社团，协会",
    "decomposition": [
      {
        "form": "societ",
        "lemma": "socius / socio",
        "type": "root",
        "lang": "latin",
        "coreImage": "同伴·结社"
      },
      {
        "form": "y",
        "lemma": "-etās（群体、抽象状态的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "同伴结成的群体"
      }
    ],
    "morphemeGloss": "societ-(socius「同伴、盟友」的名词词干) + -y(-etās「群体、状态」名词尾)：同伴与盟友组成的共同体 → 社会；有共同章程的共同体 → 社团、协会",
    "mnemonic": "小区业主在公告栏前开会，决定共同请保安、修花园——一群本来不相干的邻居结成共同体，这个共同体就是 society",
    "examples": [
      {
        "en": "Modern society depends on trust between strangers who share the same public institutions.",
        "zh": "现代社会依赖于陌生人之间对共同公共制度的信任。"
      }
    ],
    "collocations": [
      "modern society",
      "civil society",
      "a member of society"
    ],
    "synonyms": [
      "community",
      "nation",
      "association"
    ],
    "antonyms": [
      "isolation",
      "individual solitude"
    ],
    "cognates": [
      "social",
      "associate",
      "sociable",
      "dissociate"
    ],
    "irregularities": [
      "root-teaching-required：society 是 socius「同伴·结社」根 B1 名词入口——societ-(同伴共同体) + -y(群体名词尾) 把“社会”还原成“同伴结成的共同体”，学生由此抓住 soci- = 同伴、结社，再进 social(同伴关系的) / associate(结伴) / sociable(宜结伴的) / dissociate(拆开结伴) 就有共同抓手。",
      "词源引文：cache 原文明写 society 借自古法语 societé，来自拉丁 societas「fellowship, association, alliance, union, community」，再来自 socius「associated, allied; partner, companion, ally」。",
      "术语边界：society 既可指宏观的“社会”（modern society），也可指有组织的“社团、协会”（a student society）；两义都落在 soci-「同伴结社」上，教学时用“共同体规模”区分，不另立词根。",
      "词频注记：frequencyRank 1200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'society'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*sekʷ-|id=follow}}\n{{etymon|en|:bor|frm:societé<id:society>|id=companionship|tree=1}}\nBorrowed from {{bor|en|frm|societé}}, from {{der|en|fro|societé}}, from {{der|en|la|societas|societās, societātem|fellowship, association, alliance, union, community}}, from {{m|la|socius||associated, allied; partner, companion, ally}}, from {{der|en|ine-pro|*sokʷ-yo-||companion}}, from {{der|en|ine-pro|*sekʷ-||to follow}}. {{etydate|1530s}}.<ref>{{R:Etymonline}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/society",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "social",
    "surface": "social",
    "ipa": {
      "uk": "/ˈsəʊ.ʃəl/",
      "us": "/ˈsoʊ.ʃəl/"
    },
    "pos": "adj",
    "rootIds": [
      "soci"
    ],
    "cefr": "B1",
    "frequencyRank": 800,
    "difficulty": 1,
    "gloss": "社会的；社交的",
    "decomposition": [
      {
        "form": "social",
        "lemma": "socius / socio",
        "type": "root",
        "lang": "latin",
        "coreImage": "同伴·结社"
      }
    ],
    "morphemeGloss": "social-(拉丁 sociālis「of or belonging to a companion or companionship or association」)：与同伴、结社、群体关系有关的 → 社会的；与人交往有关的 → 社交的",
    "mnemonic": "新同学不会聊天，只会低头刷手机；老师提醒他：午饭时问问别人的周末安排，先把“同伴关系”接上——这就是 social 场景",
    "examples": [
      {
        "en": "Learning to listen well is one of the most useful social skills in a new workplace.",
        "zh": "学会好好倾听是新工作环境中最有用的社交技能之一。"
      }
    ],
    "collocations": [
      "social skills",
      "social life",
      "social media"
    ],
    "synonyms": [
      "relational",
      "communal",
      "interpersonal"
    ],
    "antonyms": [
      "antisocial",
      "unsociable"
    ],
    "cognates": [
      "society",
      "associate",
      "sociable",
      "dissociate"
    ],
    "irregularities": [
      "root-teaching-required：social 是 socius「同伴·结社」根 B1 形容词入口——social- 直接来自拉丁 sociālis「与同伴、结社有关的」，把“社交的、社会的”还原成“与同伴关系有关的”，学生由此抓住 soci- = 同伴关系，再进 society(共同体) / associate(结伴) / sociable(宜结伴的) / dissociate(拆开结伴) 就有共同抓手。",
      "词源引文：cache 原文明写 social 借自古法语 social，来自拉丁 sociālis「of or belonging to a companion or companionship or association, social」，再来自 socius，并注明与 sequor「follow」有关。",
      "术语边界：social 既可修饰制度、结构（social policy），也可修饰个人能力、生活（social skills / social life）；不要与 sociable（人本身“好交际的”）混用。",
      "词频注记：frequencyRank 800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'social'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|frm:social|tree=1}}\nFrom {{bor|en|frm|social}}, from {{der|en|la|sociālis|t=of or belonging to a companion or companionship or association, social}}, from {{m|la|socius|t=a companion, fellow, partner, associate, ally}}, from {{m|la|sequor|t=follow}}. Cognate with {{cog|en|seg|t=man, companion, fellow}}. More at {{l|en|seg}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/social",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "associate",
    "surface": "associate",
    "ipa": {
      "uk": "/əˈsəʊʃieɪt/",
      "us": "/əˈsəʊsieɪt/"
    },
    "pos": "v",
    "rootIds": [
      "soci"
    ],
    "cefr": "B2",
    "frequencyRank": 1800,
    "difficulty": 2,
    "gloss": "联系，联想；结交，合作",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-（向、与）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把某人或某物接到一起"
      },
      {
        "form": "soci",
        "lemma": "socius / socio",
        "type": "root",
        "lang": "latin",
        "coreImage": "同伴·结社"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "执行结伴或联结的动作"
      }
    ],
    "morphemeGloss": "ad-(向、与) + soci-(socius 同伴、结社) + -ate(-āre 动词尾)：使某人与同伴接上、使某物与另一物接上 → 联系、联想；与人结伴 → 结交、合作",
    "mnemonic": "侦探闻到旧书的气味，立刻把它和童年书店联系起来；调查员再把这条线索与案发现场接上——把两个点“接到一起”就是 associate",
    "examples": [
      {
        "en": "Readers often associate the smell of rain with childhood afternoons spent outdoors.",
        "zh": "读者常常把雨的气味与童年在户外度过的午后联系起来。"
      }
    ],
    "collocations": [
      "associate A with B",
      "business associate",
      "closely associated"
    ],
    "synonyms": [
      "connect",
      "link",
      "relate",
      "partner"
    ],
    "antonyms": [
      "dissociate",
      "separate"
    ],
    "cognates": [
      "society",
      "social",
      "sociable",
      "dissociate"
    ],
    "irregularities": [
      "root-teaching-required：associate 是 socius「同伴·结社」根 B2 动词入口——ad-(与) + soci-(结伴) + -ate(动词尾) 把“联系、结交”还原成“把人或物接到一起”，学生由此抓住 soci- = 结伴、联结，再进 society(共同体) / social(社交的) / sociable(好交际的) / dissociate(拆开) 就有共同抓手。",
      "词源引文：cache 原文明写 associate 来自拉丁 associātus，即 associō 的完成被动分词，associō 由 ad- + sociō 构成，sociō 来自 socius「shared, common, kindred」。",
      "术语边界：本卡台账 pos=v，故讲解以动词 associate A with B「把 A 与 B 联系起来」为主；associate 也可作名词“同事、伙伴”，但本组台账只收动词义，needs-review：词性边界留人工审核。",
      "词频注记：frequencyRank 1800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'associate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*sekʷ-|id=follow}}\nFrom {{inh|en|enm|associat|alt=associat(e)}} (used [[participially]] as well as [[adjectively]] up to {{w|Early Modern English}}), from {{der|en|la|associātus|nocat=1}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|associō||to join, unite}}, from {{af|la|ad-|sociō|nocat=1}}, from {{af|la|socius|-ō|t1=shared, common, kindred|id2=denominative|pos2=first conjugation verb-forming suffix|nocat=1}}.\n\n====Adjective====\n{{en-adj|-}}\n\n# Joined with another or others and having lower [[status]].\n#: {{ux|en|The '''associate''' editor is someone who has some experience in editing but not sufficient experience to qualify for a senior post.}}\n# Having [[partial]] status or [[privileges]].\n#: {{ux|en|He is an '''associate''' member of the club.}}\n# Following or accompanying; [[concomitant]].\n# {{lb|en|biology|dated}} Connected by [[habit]] or [[sympathy]].\n#: {{coi|en|'''associate''' motions|motions that occur sympathetically, in consequence of preceding motions}}\n#* {{quote-book|en|year=1794|author=Erasmus Darwin|title=Zoonomia; Or, The Laws of Organic Life|page=36|text=These '''associate''' ideas are gradually formed into habits of acting together, by frequent repetition, while they are yet separately obedient to the will; as is evident from the difficulty we experience in gaining so exact an idea of the front of St. Paul's church, as to be able to delineate it with accuracy, or in recollecting a poem of a few pages.}}\n\n=====Derived terms=====\n{{col2|en|associate professor|physician associate}}\n\n=====Translations=====\n{{trans-top|joined with others and having equal or near equal status}}\n* Danish: {{t|da|med-}}\n* Finnish: {{t|fi|apulais-}}, {{t+|fi|vara-}} {{q|near equal}}\n* Hungarian: {{t|hu|társ-}}\n* Japanese: [[一緒]][[に]][[やる|やって]][[いる]] ([[いっしょ]][[に]][[やる|やって]][[いる]], issho ni yatte iru), {{t+|ja|仲間|alt=仲間の|tr=[[なかま|なかまの]], nakama no}}, {{t+|ja|同僚|alt=同僚の|tr=[[どうりょう|どうりょうの]], dōryō no}}\n* Korean: {{t|ko|연합(聯合)하다}}, {{t|ko|[[한패(牌)]]-의}}, {{t|ko|[[동료(同僚)]]-의}}\n* Manx: {{t|gv|co-}}\n* Māori: {{t|mi|tuarua}}, {{t|mi|teputi}}, {{t|mi|tūhono}}\n* Portuguese: {{t+|pt|associado}}\n* Romanian: {{t+|ro|asociat}}\n* Russian: {{t+|ru|свя́занный}}\n* Ukrainian: {{t+|uk|пов'я́заний}}\n{{trans-bottom}}\n\n{{trans-top|having partial status or privileges}}\n* Danish: {{t|da|tilknyttet}}\n* Finnish: {{t|fi|apulais-}}, {{t+|fi|vara-}}, {{t+|fi|ulko-}}\n* Hungarian: {{t+|hu|társult}}, {{t+|hu|kül-}}\n* Japanese: {{t+|ja|準|tr=[[じゅん]], jun}}, {{t+|ja|副|tr=[[ふく]], fuku}}\n* Korean: {{t+|ko|준(準)}}\n* Portuguese: {{t+|pt|associado}}\n* Romanian: {{t+|ro|asociat}}\n{{trans-bottom}}\n\n{{trans-top|following or accompanying}}\n* Danish: {{t|da|ledsagende}}\n* Finnish: {{t+|fi|lisä-}}\n* Japanese: {{t+|ja|連想|alt=連想される|tr=[[れんそう|れんそうさせる]], rensōsaseru}}\n* Korean: {{t|ko|[[연상(聯想)]]-의}}\n* Māori: {{t|mi|whakapiri}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/associate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sociable",
    "surface": "sociable",
    "ipa": {
      "uk": "/ˈsoʊʃəbəl/",
      "us": "/ˈsoʊʃəbəl/"
    },
    "pos": "adj",
    "rootIds": [
      "soci"
    ],
    "cefr": "B2",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "好交际的，合群的",
    "decomposition": [
      {
        "form": "sociab",
        "lemma": "socius / socio",
        "type": "root",
        "lang": "latin",
        "coreImage": "同伴·结社"
      },
      {
        "form": "le",
        "lemma": "-ilis（能够、易于…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "容易与人结成同伴的"
      }
    ],
    "morphemeGloss": "sociab-(socius 同伴、结社的词干) + -le(-ābilis「能够、易于…的」)：容易与人结成同伴、乐于与人相处的 → 好交际的、合群的",
    "mnemonic": "聚会上总有人主动给新客人递饮料、介绍共同爱好，把原本陌生的几桌人连成一桌——这种自带“结社能力”的人就是 sociable",
    "examples": [
      {
        "en": "The new neighbor is sociable enough to organize a street barbecue within her first month.",
        "zh": "新邻居很合群，搬来第一个月就组织了一场街头烧烤。"
      }
    ],
    "collocations": [
      "a sociable person",
      "sociable personality",
      "sociable and welcoming"
    ],
    "synonyms": [
      "outgoing",
      "friendly",
      "companionable"
    ],
    "antonyms": [
      "unsociable",
      "reserved",
      "withdrawn"
    ],
    "cognates": [
      "society",
      "social",
      "associate",
      "dissociate"
    ],
    "irregularities": [
      "root-teaching-required：sociable 是 socius「同伴·结社」根 B2 形容词入口——sociab-(易结伴) + -le(能够、易于) 把“好交际的”还原成“容易与人结成同伴”，学生由此抓住 soci- = 同伴能力，再进 society(共同体) / social(社交的) / associate(结伴) / dissociate(拆开) 就有共同抓手。",
      "词源引文：cache 原文明写 sociable 借自古法语 sociable，来自拉丁 sociābilis；cache 未展开拉丁词条释义，本卡只按 socius 同伴义与 -ābilis 易于义作形态串讲。",
      "术语边界：sociable 描述人的性格倾向“好交际的”，social 描述关系、制度、技能“社会的、社交的”；一个人可以 social skills 很好但性格 reserved，不宜把两词当同义词。",
      "词频注记：frequencyRank 12000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sociable'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|sociable}}, from {{der|en|la|sociābilis}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sociable",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dissociate",
    "surface": "dissociate",
    "ipa": {
      "uk": "/dɪˈsəʊ.ʃi.eɪt/",
      "us": "/dɪˈsoʊ.ʃi.eɪt/"
    },
    "pos": "v",
    "rootIds": [
      "soci"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 3,
    "gloss": "分离，拆开；使脱离关系",
    "decomposition": [
      {
        "form": "dis",
        "lemma": "dis-（分开、解除）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把接好的关系拆开"
      },
      {
        "form": "soci",
        "lemma": "socius / socio",
        "type": "root",
        "lang": "latin",
        "coreImage": "同伴·结社"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "执行拆开结伴的动作"
      }
    ],
    "morphemeGloss": "dis-(分开、解除) + soci-(socius 同伴、结社) + -ate(动词尾)：把已经联结的关系拆开 → 分离、拆开；把某人或某观点从关系网中摘出 → 使脱离关系",
    "mnemonic": "研究员把“相关”与“因果”两个词写在卡片两端，再用力把它们撕开：相关不等于因果，先 dissociate 这两个概念，结论才可靠",
    "examples": [
      {
        "en": "The article tried to dissociate rising rents from the city’s overall population growth.",
        "zh": "这篇文章试图把租金上涨与该市整体人口增长区分开来。"
      }
    ],
    "collocations": [
      "dissociate A from B",
      "dissociate oneself from",
      "mentally dissociate"
    ],
    "synonyms": [
      "separate",
      "detach",
      "disconnect",
      "disentangle"
    ],
    "antonyms": [
      "associate",
      "connect",
      "link"
    ],
    "cognates": [
      "society",
      "social",
      "associate",
      "sociable"
    ],
    "irregularities": [
      "root-teaching-required：dissociate 是 socius「同伴·结社」根 C1 动词入口——dis-(分开) + soci-(结伴) + -ate(动词尾) 把“分离、脱离关系”还原成“把已经接上的关系拆开”，学生由此抓住 soci- 的反向操作，再进 society / social / associate / sociable 就能看到“结社—拆社”的完整动作。",
      "词源引文：cache 原文明写 dissociate 来自拉丁 dissociō 加英语动词尾 -ate，dissociō 由 dis-「apart」 + sociō「join」构成，socius 注为 related, leagued。",
      "术语边界：dissociate 比 separate 更强调“从概念、身份或关系网中摘出”；也可用于心理学语境“解离”，但本卡先教认知与关系分离的通用义。",
      "词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dissociate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|la:dissociō|-ate<id:verb>|tree=1}}\n\nFrom {{af|en|la:dissociō|-ate<id:verb><pos:verb-forming suffix>}}, from {{af|la|dis-<t:apart>|sociō<t:join>|nocat=1}}, from {{m|la|socius||related, leagued}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dissociate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "corner",
    "surface": "corner",
    "ipa": {
      "uk": "/ˈkɔː.nə(ɹ)/",
      "us": "/ˈkɔɹ.nɚ/"
    },
    "pos": "n",
    "rootIds": [
      "corn"
    ],
    "cefr": "A2",
    "frequencyRank": 1000,
    "difficulty": 1,
    "gloss": "角落；街角，拐角",
    "decomposition": [
      {
        "form": "corn",
        "lemma": "cornū",
        "type": "root",
        "lang": "latin",
        "coreImage": "牛角·号角"
      },
      {
        "form": "er",
        "lemma": "-er（指小或结果的名词尾）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "像角一样凸出的转角处"
      }
    ],
    "morphemeGloss": "corn-(cornū「角、凸出的尖端」) + -er(名词尾)：像角一样凸出的地点 → 角落；街道相交形成的转角 → 街角、拐角",
    "mnemonic": "站在十字路口等红灯，两条街道像两根角一样从你两侧伸出，那个凸出的交点就是 corner",
    "examples": [
      {
        "en": "Please wait for me at the street corner beside the bakery, not in front of the bank.",
        "zh": "请在面包店旁的街角等我，不要在银行门前。"
      }
    ],
    "collocations": [
      "street corner",
      "in the corner",
      "around the corner"
    ],
    "synonyms": [
      "angle",
      "nook",
      "intersection"
    ],
    "antonyms": [
      "center",
      "middle"
    ],
    "cognates": [
      "unicorn",
      "cornea",
      "cornucopia",
      "Capricorn"
    ],
    "irregularities": [
      "root-teaching-required：corner 是 cornū「牛角·号角」根 A2 名词入口——corn-(角、凸出尖端) + -er(名词尾) 把“角落、街角”还原成“像角一样凸出的地点”，学生由此抓住 corn- = 角，再进 unicorn(独角) / cornea(角膜) / cornucopia(丰饶之角) / Capricorn(羊角) 就有共同抓手。",
      "词源引文：cache 原文明写 corner 经中古英语、诺曼法语 cornere 来自古法语 corne「corner, angle」，字面义为 “a horn, projecting point”，再来自拉丁 cornū「projecting point, end, horn」。",
      "术语边界：corner 的“角落”是 cornū 凸出尖端义的地点延伸，不是谷物 corn；教学时明确本根为拉丁角义，避免与玉米词形混淆。",
      "词频注记：frequencyRank 1000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corner'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{ety|en|id=angle|:inh|enm:corner}}\nFrom {{inh|en|enm|corner}}, from {{der|en|xno|cornere}} (compare {{cog|fro|cornier}}, {{m|fro|corniere|t=corner}}), from {{der|en|fro|corne|t=corner, angle|lit=a horn, projecting point}}, from {{der|en|la-vul|*corna|t=horn}}, from {{der|en|la|cornua}}, plural of {{m|la|cornū|t=projecting point, end, horn}}. The sense of \"angle, corner\" in Old French is not found in Latin or other Romance languages. It was possibly calqued from {{cog|frk|*hurnijā|t=corner, angle}}, which is similar to, and derived from {{m|frk|*hurn}}, the Frankish word for \"horn\".\n\n* Displaced native cognate {{cog|enm|hirn}}, {{m|enm|herne}}, from {{cog|ang|hyrne}}, from {{cog|gem-pro|*hurnijǭ|t=little horn, hook, angle, corner}}, whence modern {{m+|en|hirn|t=nook, corner}}, itself related to {{m|en|horn}}. Also displaced native {{ncog|ang|sċēat}}.\n\n====Noun====\n{{en-noun}}\n[[File:Street corner (7419470322).jpg|right|thumb|A corner (junction of streets) in [[Cork]], [[Ireland]], circa 1910]]\n\n# The [[point]] where two converging lines meet; an [[angle]], either external or internal.\n#: {{ux|en|The '''corners''' of the wire mesh were reinforced with little blobs of solder.}}\n## The space in the angle between converging lines or walls which meet in a point.\n##: {{ux|en|The chimney '''corner''' was full of cobwebs.}}\n##* {{RQ:Jefferies Amateur Poacher|chapter=1|passage=They burned the old gun that used to stand in the dark '''corner''' up in the garret, close to the stuffed fox that always grinned so fiercely. Perhaps the reason why he seemed in such a ghastly rage was that he did not come by his death fairly. Otherwise his pelt would not have been so perfect. And why else was he put away up there out of sight?—and so magnificent a brush as he had too.}}\n##* {{quote-book\n|en\n|year=1982\n|title=The Desert Realm\n|url=https://archive.org/details/desertrealmlands00nati_0/\n|publisher=w:National Geographic Society\n|ISBN=0-87044-331-3\n|LCCN=80-7568\n|OCLC=8281437\n|OL=8343363M\n|page=221\n|pageurl=https://archive.org/details/desertrealmlands00nati_0/page/221/\n|passage=The Altay Mountains to the north prevent rain clouds from reaching the Gurbantünggüt Desert, which fills the center of the Junggar Basin in China's northwest '''corner'''.}}\n## The [[projection]] into space of an angle in a solid object.\n##: {{ux|en|Herbert bruised his shin on the '''corner''' of the coffee table.}}\n## An [[intersection]] of two streets; any of the four outer points off the street at that intersection.\n##: {{ux|en|The liquor store on the '''corner''' also sold lottery tickets.}}\n## {{lb|en|Maine}} The neighborhood surrounding an intersection of rural roads.\n## {{lb|en|attributive}} {{non-gloss|Denoting a premises that is in a convenient local location, notionally, but not necessarily literally, on the corner of two streets.}}\n##: {{ux|en|'''corner''' store'', '''''corner''' deli'', '''''corner''' newsagent}}\n# An edge or [[extremity]]; the part farthest from the center; hence, any [[quarter]] or part, or the direction in which it lies.\n#: {{ux|en|Shining a light in the dark '''corners''' of the mind.&emsp; {{nowrap|I took a trip out to his '''corner''' of town.}}}}\n#* {{RQ:Shakespeare Merchant of Venice|2|7|text=Why, that’s the lady: all the world desires her; / From the four '''corners''' of the earth they come, / To kiss this shrine, this mortal-breathing saint:}}\n#* {{quote-journal|en|year=2018|author=James Lambert|title=Anglo-Indian slang in dictionaries on historical principles|journal=World Englishes|volume=37|page=248|text=Indian English is today one of the most widespread and abundantly used varieties of English, in extensive use not only throughout South Asia but in virtually every '''corner''' of the globe.}}\n# A secret or [[secluded]] place; a remote or out of the way place; a [[nook]].\n#: {{ux|en|On weekends, Emily liked to find a quiet '''corner''' and curl up with a good book.}}\n# An [[embarrassing]] situation; a [[difficulty]].\n# {{lb|en|business|finance}} A [[sufficient]] [[interest]] in a salable [[security]] or commodity to allow the cornering party to influence prices.\n#: {{ux|en|In the 1970s, private investors tried to get a '''corner''' on the silver market, but were ultimately unsuccessful.}}\n#* {{quote-book|en|year=1955|year_published=1959|author=w:Ian Fleming|title={{w|Moonraker (novel)|Moonraker}}|volume=|location=London|publisher=Pan Books|chapter=The Columbite King|page=17|passage=He must have got hold of about £10,000 from somewhere because the Express says that in 1946 he'd bought three tons of Columbite, which cost him around £3000 a ton. He got a £5000 premium on this lot from an American aircraft firm who wanted it in a hurry. Then he started buying futures in the stuff, six months, nine months, a year forward. In three years he'd made a '''corner'''.}}\n## {{lb|en|figuratively}} Complete [[control]] or [[ownership]] of something.\n##* {{quote-journal|en|date=6 April 74|journal=Gay Community News|page=4|author=Sheri|title=Women's Oppression and Separatism vs. Gay Liberation for All|text=It's not my oppression, it's not your oppression but rather ''our'' oppression. No one of us has a '''corner''' on oppression.}}\n# {{lb|en|heading}} ''Relating to the playing field.''\n## {{lb|en|baseball}} One of the four vertices of the [[strike zone]].\n##: {{ux|en|The pitch was just off the '''corner''', low and outside.}}\n## {{lb|en|baseball}} [[first base|First base]] or [[third base]].\n##: {{ux|en|There are runners on the '''corners''' with just one out.}}\n## {{lb|en|football}} A [[corner kick]].\n##* {{quote-journal|en|date=2 December 2026|author=Grace McGrory|title=Boy removed from stadium over alleged racial abuse|journal=w:BBC News|text=Colchester United's Moses Sesay reported hearing discriminatory language as he prepared to take a '''corner''' towards the end of the first half of his club's match at Grimsby Town's Blundell Park on Tuesday night.|accessdate=2 December 2026|archiveurl=https://web.archive.org/web/20261202133426/https://www.bbc.co.uk/news/articles/cm1dvzz7pxw6o}}\n## {{lb|en|American football}} A [[cornerback]].\n## {{lb|en|boxing}} The corner of the [[ring]], which is where the boxer rests before and during a fight.\n## {{lb|en|boxing|by extension}} The group of people who assist a boxer during a [[bout]].\n# A place where people meet for a particular purpose.\n#: {{ux|en|Welcome to our English '''corner'''.}}\n# {{lb|en|obsolete}} A [[point]] scored in a [[rubber]] at [[whist]].\n\n=====Quotations=====\n* '''2006''', Kelly K. Chappell, ''Effects of Concept-based Instruction on Calculus Students’ Acquisition of Conceptual Understanding and Procedural Skill'', in John Dossey, Solomon Friedberg, Glenda Lappan, W. James Lewis (editorial committee), ''Research in Collegiate Mathematics Education VI'', [http://books.google.com/books?id=09UAoCkMa8UC&pg=PA41&dq=%22derivative+at+a+corner%22&hl=en&ei=fzT6TYXqCorEvQP6ht26Aw&sa=X&oi=book_result&ct=result&resnum=1&ved=0CCkQ6AEwAA#v=onepage&q=%22derivative%20at%20a%20corner%22&f=false page 41],\n*: Of the students enrolled in a traditional learning environment, 65% (42 of 65) correctly answered that the function <math>f(x) =|x-3|+4</math> was not differentiable (or had no derivative) at <math>x=3</math>. Of those, 55% (23 of 42) argued that a function did not have a derivative at a '''corner'''.\n\n=====Synonyms=====\n{{col|en\n|angle\n|bend\n|cranny\n|hern\n|hideaway\n|hirn\n|nook\n|recess\n}}\n\n=====Derived terms=====\n{{col3|en|title=Terms derived from ''corner''\n|Bridgewater Corners\n|cater-corner\n|Clinton Corners\n|cornercap|cornerless|cornerlike|cornerman|cornerpiece|cornersome|tricorner\n|Dangerous Corner\n|coffin corner\n|cornerback|Neds Corner\n|corner case\n|corner flag\n|corner kick\n|corner shop\n|cornerstone\n|corner store|chimney-corner|happy corner|kitty wants a corner|pussy wants a corner\n|corner throw\n|corner time\n|corner tooth|photo corner\n|cornerways\n|cornerwise\n|cow corner|soft corner\n|Coxs Corner\n|Crooked Corner|red corner\n|cut corners\n|Dark Corner\n|fight one's corner|every nook and corner\n|Hell Corner|cornerball|cornerboard\n|Hyde Park Corner\n|kitty corner\n|long corner<!--Field hockey term-->\n|Newlands Corner\n|paint oneself into a corner\n|pick corners\n|Pye Corner|write oneself into a corner\n|round the corner\n|Scotch Corner\n|short corner<!--Field hockey term-->\n|street corner,streetcorner\n|Sunny Corner\n|Tattenham Corner\n|turn the corner\n|around the corner|at the corner|back oneself into a corner|boundary corner|box oneself into a corner|catty-corner|chimney corner|corner bath|corner boy|corner bracket|corner forward|corner infield|corner infielder|corner man|corner of the eye|corner of the mouth|corner office|corner pub|corner quote|corner solution|corner-stone|cut off a corner|Dutch corner|elephant in the corner|hole-and-corner|hospital corner|hot corner|in a corner|keystone corner|kitty-corner|nook and corner|out of the corner of one's eye|penalty corner|pincushion corner|puss in the corner|short-corner|turn a corner|in someone's corner|in one's corner}}\n\n=====Descendants=====\n* {{desc|de|Corner|bor=1}}\n* {{desc|ja|コーナー|tr=kōnā|bor=1}}\n* {{desc|ko|코너|bor=1}}\n\n=====Translations=====\n{{trans-see|point where two converging lines meet|angle|vertex}}\n\n{{trans-top-see|space in the angle between converging lines or walls|angle|nook}}\n* Afrikaans: {{t+|af|hoek}}\n* Albanian: {{t+|sq|cep}}, {{t+|sq|skaj}}\n* Arabic: {{t|ar|زَاوِيَة|f}}, {{t|ar|رُكْن|m}}\n*: Algerian Arabic: {{t|arq|قنت|tr=qent}}, {{t|arq|شوكة|tr=šūka}}\n*: Hijazi Arabic: {{t|acw|ركن|m|tr=rukun}}\n*: Moroccan Arabic: {{t|ary|قنت|tr=qunt}}\n*: Omani Arabic: {{t|acx|ربع|tr=rabuʕ}}\n*: Tunisian Arabic: {{t|aeb|تركينة|f|tr=tærkīna}}\n* Armenian: {{t+|hy|անկյուն}}\n* Azerbaijani: {{t+|az|guşə}}, {{t+|az|künc}}\n* Bashkir: {{t|ba|мөйөш}}\n* Basque: {{t|eu|izkina}}\n* Belarusian: {{t|be|кут|m}}\n* Bengali: {{t|bn|কোণার}}, {{t+|bn|কোণ}}\n* Bhojpuri: {{t|bho|कोना}}\n* Bislama: {{t|bi|kona}}\n* Bulgarian: {{t+|bg|ъ́гъл|m}}\n* Burmese: {{t+|my|ထောင့်}}\n* Catalan: {{t+|ca|racó|m}}\n* Chamicuro: {{t|ccc|itso'me}}\n* Chechen: {{t|ce|са}}\n* Chinese:\n*: Cantonese: {{t|yue|角落|tr=gok3 lok6 / gok3 lok1}}, {{t|yue|角落頭|tr=gok3 lok1 tau2}}\n*: Mandarin: {{t+|cmn|角落|tr=jiǎoluò}}, {{t+|cmn|拐角|tr=guǎijiǎo}}, {{t+|cmn|隅|tr=yú}}, {{t+|cmn|旮旯|tr=gālá}}, {{t+|cmn|牆角|tr=qiángjiǎo}} {{qualifier|formed by two walls}}\n* Czech: {{t+|cs|kout|m}}, {{t+|cs|roh|m}}\n* Danish: {{t|da|hjørne|n}}\n* Dutch: {{t+|nl|hoek|m}}\n* Esperanto: {{t+|eo|angulo}}\n* Estonian: {{t+|et|nurk}}\n* Finnish: {{t+|fi|nurkka}}, {{t+|fi|kulma}}\n* French: {{t+|fr|coin|m}}\n* Galician: {{t|gl|recuncho|m}}, {{t|gl|curruncho|m}}, {{t+|gl|canto|m}}\n* Georgian: {{t+|ka|კუთხე}}\n* German: {{t+|de|Ecke|f}}, {{t+|de|Winkel|m}}\n* Gothic: {{t|got|𐍅𐌰𐌹𐌷𐍃𐍄𐌰}}\n* Greek: {{t+|el|γωνία|f}}\n*: Ancient Greek: {{t|grc|γωνία|f}}\n* Hebrew: {{t+|he|פינה|f|tr=piná|alt=פינה \\ פִּנָּה}}\n* Hindi: {{t+|hi|कोना|m}}, {{t|hi|नुक्कड़|m}}\n* Hungarian: {{t+|hu|sarok}}, {{t+|hu|csücsök}}\n* Icelandic: {{t+|is|horn|n}}\n* Igbo: {{t|ig|nchinchi}}\n* Ingrian: {{t|izh|nurkka}}, {{t|izh|kolkka}}, {{t|izh|nukka}}\n* Ingush: {{t|inh|са}}\n* Irish: {{t|ga|cúinne|m}}\n* Italian: {{t+|it|angolo|m}}\n* Japanese: {{t+|ja|隅|tr=すみ, sumi}}, {{t+|ja|コーナー|tr=kōnā}}\n* Kabuverdianu: {{t|kea|béke}}, {{t|kea|béku}}, {{t|kea|kantu}}\n* Kazakh: {{t|kk|бұрыш}}\n* Khmer: {{t+|km|ជ្រុង}}, {{t+|km|កោណ}}\n* Komi:\n*: Komi-Zyrian: {{t|kpv|пельӧс}}\n* Korean: {{t+|ko|구석}}, {{t+|ko|모서리}}, {{t+|ko|코너}}\n* Kyrgyz: {{t+|ky|бурч}}\n* Lao: {{t+|lo|ມຸມ}}\n* Latgalian: {{t|ltg|styurs}}\n* Latin: {{t|la|angulus|m}}\n* Latvian: {{t+|lv|stūris|m}}, {{t|lv|kakts|m}}\n* Lithuanian: {{t|lt|kampas|m}}\n* Lutuv: {{t|clt|kiy}}\n* Macedonian: {{t|mk|агол|m}}, {{t+|mk|ќош|m}}, {{t|mk|ќоше|n}}\n* Malay: {{t+|ms|penjuru}}\n* Malayalam: {{t+|ml|മൂല}}\n* Maltese: {{t|mt|rokna|f}}\n* Manchu: {{t|mnc|ᡥᠣᡧᠣ}}\n* Mansi:\n*: Northern Mansi: {{t-check|mns-nor|ло̄х}} {{attention|mns-nor|check that this is Northern Mansi and not some other variety}}\n* Māori: {{t+|mi|poti}}\n* Mari:\n*: Eastern Mari: {{t|mhr|лук}}, {{t|mhr|пусак}}\n* Middle English: {{t|enm|corner}}, {{t|enm|herne}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|булан}}\n* Norwegian:\n*: Bokmål: {{t+|nb|hjørne|n}}\n* Occitan: {{t+|oc|canton|m}}\n* Old Church Slavonic:\n*: Cyrillic: {{t|cu|кѫтъ|m}}, {{t|cu|ѫгълъ|m}}\n* Old English: {{t|ang|hyrne|f}}\n* Pannonian Rusyn: {{t|rsk|угел|m}}\n* Pashto: {{t+|ps|زاويه|f|tr=zāweyá}}\n* Persian:\n*: Dari: {{t|prs|گوشَه}}, {{t|prs|کُنْج}}\n*: Iranian Persian: {{t|fa-ira|گوشِه}}, {{t|fa-ira|کُنْج}}\n* Plautdietsch: {{t|pdt|Akj|f}}, {{t|pdt|Winkjel|n}}\n* Polish: {{t+|pl|kąt|m}}, {{t+|pl|kącik|m}}, {{t+|pl|węgieł|m}}, {{t+|pl|róg|m}}\n* Portuguese: {{t+|pt|canto|m}}\n* Romanian: {{t+|ro|ungher}}, {{t+|ro|colț}}\n* Russian: {{t+|ru|у́гол|m}}, {{t+|ru|уголо́к|m}}\n* Sanskrit: {{t+|sa|कोण|m}}, {{t+|sa|अश्रि|f}}\n* Scottish Gaelic: {{t|gd|oisinn|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|ку̑т|m}}\n*: Latin: {{t+|sh|kȗt|m}}\n* Shan: {{t|shn|ထွင်ႉ}}\n* Sicilian: {{t+|scn|agnuni|m}}, {{t+|scn|àngulu|m}}\n* Slovak: {{t|sk|kút|m}}, {{t|sk|roh|m}}\n* Slovene: {{t+|sl|vogal|m}}\n* Sorbian:\n*: Lower Sorbian: {{t|dsb|rog|m}}\n* Spanish: {{t+|es|rincón|m}} {{q|inside}}, {{t+|es|esquina|f}} {{q|outside}}, {{t+|es|ostugo|m}} {{q|inside}}, {{t+|es|sucucho|m}} {{q|inside}}\n* Subanen:\n*: Lapuyan Subanun: {{t|laa|shelengayan}}\n* Swahili: {{t+|sw|kona}}\n* Swedish: {{t+|sv|hörn|n}}\n* Tajik: {{t|tg|гӯша}}, {{t|tg|кунҷ}}\n* Tamil: {{t+|ta|மூலை}}, {{t+|ta|கோடி}}\n* Tatar: {{t+|tt|почмак}}, {{t|tt|мөеш}}\n* Telugu: {{t+|te|మూల}}\n* Thai: {{t+|th|มุม}}\n* Tibetan: {{t|bo|ཟུར}}\n* Tongan: {{t|to|tuliki}}\n* Turkish: {{t+|tr|köşe}}, {{t+|tr|bucak}}\n*: Ottoman Turkish: {{t|ota|بوجاق|tr=bucak}}, {{t|ota|كوشه|tr=köşe}}, {{t|ota|زاویه|tr=zâviye}}, {{t|ota|كنج|tr=künc}}\n* Turkmen: {{t|tk|künjek}}, {{t|tk|çüňk}}\n* Udmurt: {{t|udm|сэрег}}\n* Ukrainian: {{t|uk|кут|m}}, {{t|uk|куто́к|m}}\n* Urdu: {{t|ur|کونا|m}}, {{t|ur|نُکَّڑ|m}}, {{t|ur|گوشَہ|m}}\n* Uyghur: {{t|ug|بۇرجەك}}\n* Uzbek: {{t+|uz|burchak}}\n* Vietnamese: {{t+|vi|góc}}\n* Welsh: {{t|cy|congl|f}}, {{t+|cy|cornel|m|f}}\n* Yaghnobi: {{t|yai|бурҷ}}\n* Yiddish: {{t|yi|ווינקל|m|n}}\n{{trans-bottom}}\n\n{{trans-top|projection into space of an angular solid}}\n* Bulgarian: {{t+|bg|връх|m}}, {{t+|bg|ъ́гъл|m}}, {{t+|bg|ръб|m}}\n* Finnish: {{t+|fi|kulma}}\n* Georgian: {{t-needed|ka}}\n* German: {{t+|de|Ecke|f}}\n* Greek: {{t+|el|γωνία|f}}\n*: Ancient Greek: {{t|grc|γωνία|f}}\n* Hindi: {{t+|hi|कोण|m}}\n* Irish: {{t|ga|coirneál|m}}\n* Italian: {{t+|it|sporgenza|f}}, {{t|it|angolo sporgente}}, {{t|it|pietra d'angolo}}\n* Japanese: {{t+|ja|角|tr=かど, kado}}\n* Macedonian: {{t|mk|агол|m}}, {{t+|mk|ќош|m}}, {{t|mk|ќоше|n}}\n* Portuguese: {{t+|pt|quina|f}}\n* Russian: {{t+|ru|у́гол|m}}\n* Sorbian:\n*: Lower Sorbian: {{t|dsb|rog|m}}\n* Swahili: {{t+|sw|kona}}\n{{trans-bottom}}\n\n{{trans-top|intersection of two streets}}\n* Albanian: {{t+|sq|kënd|m}}\n* Armenian: {{t+|hy|անկյուն}}\n* Basque: {{t|eu|izkina}}\n* Belarusian: {{t|be|рог|m}}\n* Bulgarian: {{t+|bg|ъ́гъл|m}}\n* Catalan: {{t+|ca|cantonada|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|角|tr=jiǎo}}, {{t+|cmn|街角}}\n* Czech: {{t+|cs|roh|m}}\n* Danish: {{t|da|hjørne|n}}\n* Dutch: {{t+|nl|hoek}}\n* Esperanto: {{t|eo|stratangulo}}, {{t+|eo|angulo}}\n* Estonian: {{t+|et|nurk}}\n* Finnish: {{t+|fi|kulma}}, {{t|fi|kadunkulma}}\n* French: {{t+|fr|coin|m}}\n* Galician: {{t+|gl|esquina|f}}\n* Georgian: {{t+|ka|კუთხე}}\n* German: {{t+|de|Ecke|f}}\n* Greek: {{t+|el|γωνία|f}}, {{t+|el|γωνιά|f}}\n* Hebrew: {{t+|he|פינה|f|tr=piná|alt=פינה / פִּנָּה}}\n* Hindi: {{t|hi|नुक्कड़}}\n* Hungarian: {{t+|hu|sarok}}\n* Irish: {{t|ga|coirneál|m}}\n* Italian: {{t+|it|angolo|m}}\n* Japanese: {{t+|ja|街角|tr=まちかど, machikado}}, {{t+|ja|角|tr=かど, kado}}, {{t+|ja|コーナー|tr=kōnā}}\n* Kabuverdianu: {{t|kea|béke}}, {{t|kea|béku}}\n* Korean: {{t+|ko|모퉁이}}, {{t+|ko|가각(街角)}}, {{t+|ko|코너}}\n* Latvian: {{t+|lv|stūris|m}}\n* Lithuanian: {{t|lt|kampas|m}}\n* Macedonian: {{t|mk|а́гол|m}}, {{t+|mk|ќош|m}}, {{t|mk|ќо́ше|n}}\n* Norwegian:\n*: Bokmål: {{t+|nb|hjørne|n}}\n* Old English: {{t|ang|hyrne|f}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|نَبْش}}\n* Polish: {{t+|pl|róg|m}}\n* Portuguese: {{t+|pt|esquina|f}}\n* Romanian: {{t+|ro|colț}}\n* Russian: {{t+|ru|у́гол|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|у̏гао|m}}\n*: Latin: {{t+|sh|ȕgao|m}}\n* Slovak: {{t|sk|roh|m}}\n* Slovene: {{t+|sl|vogal|m}}\n* Spanish: {{t+|es|esquina|f}}\n* Swahili: {{t+|sw|kona}}\n* Swedish: {{t+|sv|korsning|c}}, {{t+|sv|hörn|n}}\n* Tamil: {{t+|ta|முனை}}\n* Telugu: {{t+|te|మూల}}\n* Turkish: {{t+|tr|kavşak}}\n* Ukrainian: {{t+|uk|ріг|m}}\n* Uzbek: {{t+|uz|muyush}}\n* Vietnamese: {{t+|vi|góc}}\n* Yiddish: {{t|yi|ראָג|m}}, {{t|yi|ווינקל|m|n}}\n{{trans-bottom}}\n\n{{trans-top|part or region farthest from the center}}\n* Albanian: {{t+|sq|skaj}}\n* Bulgarian: {{t+|bg|край|m}}, {{t+|bg|кът|m}}\n* Finnish: {{t+|fi|perä}} {{qualifier|geographically}}; {{t+|fi|sopukka}} {{qualifier|of mind}}\n* Galician: {{t+|gl|canto|m}}\n* Irish: {{t|ga|deireadh|m}}\n* Māori: {{t|mi|pī}} {{qualifier|of the eye or mouth}}, {{t|mi|pī o te kanohi}} {{qualifier|of the eye}}, {{t|mi|pī o te waha}} {{qualifier|of the mouth}}, {{t|mi|pito}} {{qualifier|of the Earth}}\n* Portuguese: {{t+|pt|canto|m}}\n* Russian: {{t+|ru|уголо́к|m}}, {{t+|ru|коне́ц|m}}\n* Swahili: {{t+|sw|kona}}\n* Tamil: {{t+|ta|கோடி}}\n{{trans-bottom}}\n\n{{trans-top|secret or secluded place}}\n* Armenian: {{t+|hy|անկյուն}}\n* Bulgarian: {{t+|bg|кътче|n}}, {{t+|bg|кът|m}}\n* Catalan: {{t+|ca|amagatall|m}}, {{t+|ca|racó|m}}\n* Finnish: {{t+|fi|soppi}}, {{t+|fi|sopukka}}, {{t+|fi|nurkkaus}}\n* French: {{t+|fr|coin|m}}\n* German: {{t+|de|Ecke|f}}\n* Greek: {{t+|el|γωνιά|f}}\n* Irish: {{t|ga|cearn|f}}\n* Japanese: {{t+|ja|コーナー|tr=kōnā}}\n* Latin: {{t|la|angulus|m}}\n* Macedonian: {{t|mk|ка́тче|n}}, {{t|mk|ќоше|n}}\n* Middle English: {{t|enm|corner}}, {{t|enm|herne}}\n* Portuguese: {{t+|pt|canto|m}}\n* Russian: {{t+|ru|у́гол|m}}, {{t+|ru|уголо́к|m}}, {{t+|ru|закуто́к|m}}\n* Sicilian: {{t+|scn|agnuni|m}}\n* Swahili: {{t+|sw|kona}}\n* Swedish: {{t+|sv|hörna|c}}\n* Telugu: {{t+|te|మూల}}\n* Turkish:\n*: Ottoman Turkish: {{t|ota|زاویه|tr=zâviye}}\n* Ukrainian: {{t|uk|куто́к|m}}, {{t|uk|за́куток|m}}\n* Yiddish: {{t|yi|ווינקל|m|n}}, {{t|yi|ווינקעלע|n}}\n{{trans-bottom}}\n\n{{trans-top|business: interest that is sufficient for price manipulation}}\n* Finnish: {{t+|fi|nurkka}}\n* Irish: {{t|ga|monaplacht|f}}\n* Swahili: {{t+|sw|kona}}\n{{trans-bottom}}\n\n{{trans-top|baseball: one of the four vertices of the strike zone}}\n{{trans-bottom}}\n\n{{trans-top|baseball: first or third base}}\n* Spanish: {{t+|es|esquina|f}}\n{{trans-bottom}}\n\n{{trans-see|football: corner kick|corner kick}}\n\n{{checktrans-top}}\n* Georgian: {{t+check|ka|კუთხე}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To [[drive]] (someone or something) into a corner or other [[confined]] space.\n#: {{ux|en|The cat had '''cornered''' a cricket between the sofa and the television stand.}}\n#* {{RQ:en:New York Times|date=2013-06-18|author=w:Simon Romero|title=Protests Widen as Brazilians Chide Leaders|url=http://www.nytimes.com/2013/06/19/world/americas/brazilian-leaders-brace-for-more-protests.html|accessdate=21 June 2013\n|passage=In Juazeiro do Norte, demonstrators '''cornered''' the mayor inside a bank for hours and called for his impeachment, while thousands of others protested teachers’ salaries.|archiveurl=https://web.archive.org/web/20250901064728/https://www.nytimes.com/2013/06/19/world/americas/brazilian-leaders-brace-for-more-protests.html|archivedate=1 September 2025}}\n# {{lb|en|transitive}} To [[trap]] in a position of great difficulty or hopeless embarrassment.\n#: {{ux|en|The reporter '''cornered''' the politician by pointing out the hypocrisy of his position on mandatory sentencing, in light of the politician's own actions in court.}}\n# {{lb|en|transitive}} To put (someone) in an [[awkward]] [[situation]].\n# {{lb|en|finance|business|transitive}} To get sufficient [[command]] of (a stock, [[commodity]], etc.), so as to be able to [[manipulate]] its [[price]].\n#: {{ux|en|The buyers attempted to '''corner''' the shares of the railroad stock, so as to facilitate their buyout.}}\n#: {{ux|en|It's extremely hard to '''corner''' the petroleum market because there are so many players.}}\n# {{lb|en|automotive|transitive}} To [[turn]] a corner or drive around a [[curve]].\n#: {{ux|en|As the stock car driver '''cornered''' the last turn, he lost control and spun out.}}\n#* {{quote-book|en|year=1955|year_published=1959|author=w:Ian Fleming|title={{w|Moonraker (novel)|Moonraker}}|volume=|location=London|publisher=Pan Books|chapter=Missing Person|page=143|passage=Could he hope to keep up with the Mercedes on A20? Drax had two passengers. His car might not be tuned. But with that independent springing he could '''corner''' better than Bond. The old Bentley was a bit high off the ground for this sort of work.}}\n# {{anchor|handle}}{{lb|en|automotive|intransitive}} To [[handle]] while moving around a corner in a road or otherwise turning.\n#: {{ux|en|That BMW '''corners''' well, but the suspension is too stiff.}}\n# {{lb|en|transitive}} To supply with corners.\n#* {{quote-book|en|year=1937|title=Mechanical World and Engineering Record|volume=102|page=208\n|passage=Tool for '''cornering''' and cutting off copper switch blades}}\n\n=====Derived terms=====\n{{col|en|corner the market|corner up|cornerer|outcorner|cornerable\n}}\n\n=====Translations=====\n{{trans-top|to drive into a corner}}\n* Catalan: {{t+|ca|arraconar}}, {{t+|ca|acular}}\n* Finnish: {{t+|fi|saartaa}}; {{t|fi|[[ajaa]] [[nurkkaan]]}}, {{t|fi|[[ahdistaa]] [[nurkkaan]]}}\n* French: {{t+|fr|rencogner}}\n* Galician: {{t+|gl|acantoar}}\n* Greek: {{t+|el|στριμώχνω}}\n* Portuguese: {{t+|pt|encurralar}}\n* Russian: {{t|ru|[[загонять]] [[в]] [[угол]]}} {{q|literally}}\n* Spanish: {{t+|es|acorralar}}\n* Swahili: {{t+|sw|kona}}\n* Swedish: {{t+|sv|tränga in}}\n* Ukrainian: {{t|uk|заганя́ти в кут|impf}}, {{t|uk|заганя́ти у ву́гол|impf}}\n{{trans-bottom}}\n\n{{trans-top|to trap in a difficult position}}\n* Catalan: {{t+|ca|acular}}\n* Dutch: {{t+|nl|klemzetten}}\n* Finnish: {{t|fi|[[ajaa]] [[nurkkaan]]}}, {{t+|fi|pussittaa}}\n* French: {{t+|fr|piéger}}, {{t+|fr|acculer}}\n* German: {{t|de|in die Enge treiben}}\n* Hebrew: {{t|he|דחק לפינה|tr=dakhák l'finá}}, {{t+|he|סגר|alt=סגר (על)|tr=sagár (al)}}\n* Hungarian: {{t+|hu|sarokba szorít}}\n* Polish: {{t|pl|zapędzać w kozi róg|impf}}, {{t+|pl|zapędzić w kozi róg|pf}}\n* Portuguese: {{t+|pt|encurralar}}\n* Russian: {{t+|ru|ставить в тупик}}, {{t|ru|загонять в у́гол}}\n* Spanish: {{t+|es|acorralar}}\n* Swahili: {{t+|sw|kona}}\n* Ukrainian: {{t|uk|заганя́ти у глухи́й кут|impf}}\n{{trans-bottom}}\n\n{{trans-top|business: to get sufficient command of a stock or commodity to be able to manipulate prices}}\n* Esperanto: {{t|eo|akapari}}\n* Finnish: {{t+|fi|nurkata}}\n* French: {{t-check|fr|[[négocier]] un [[prix de gros]]}}, {{t+|fr|cornériser}}\n* Swahili: {{t+|sw|kona}}\n{{trans-bottom}}\n\n{{trans-top|automotive: to turn a corner}}\n* Finnish: {{t+|fi|kääntää}}\n* French: {{t+|fr|tourner}}\n* Greek: {{t+|el|στρίβω}}\n* Portuguese: {{t+|pt|dobrar}}, {{t+|pt|virar}}\n* Spanish: {{t+|es|girar}}, {{t+|es|virar}}\n{{trans-bottom}}\n\n{{trans-top|automotive: to handle while turning}}\n* Finnish: {{t+|fi|kääntyä}}\n* French: {{t+|fr|manœuvrer}}\n* Spanish: {{t+|es|maniobrar}}\n* Swahili: {{t+|sw|kona}}\n{{trans-bottom}}\n\n====Interjection====\n{{en-intj}}\n\n# {{n-g|Spoken by service staff such as waiters when walking around a corner, to warn other staff and prevent a collision.}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/corner",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "unicorn",
    "surface": "unicorn",
    "ipa": {
      "uk": "/ˈjuː.nɪ.kɔːn/",
      "us": "/ˈju.nɪ.kɔɹn/"
    },
    "pos": "n",
    "rootIds": [
      "corn"
    ],
    "cefr": "B1",
    "frequencyRank": 6000,
    "difficulty": 2,
    "gloss": "独角兽",
    "decomposition": [
      {
        "form": "uni",
        "lemma": "ūnus（一）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "只有一根"
      },
      {
        "form": "corn",
        "lemma": "cornū",
        "type": "root",
        "lang": "latin",
        "coreImage": "牛角·号角"
      }
    ],
    "morphemeGloss": "uni-(ūnus 一) + corn-(cornū horn 角)：只有一根角的生物 → 独角兽",
    "mnemonic": "童话里的白色骏马额前只长一根螺旋角，像一根孤独的号角立在额头——“一只角”的动物就是 unicorn",
    "examples": [
      {
        "en": "In the children’s play, a child wearing a paper horn proudly played the unicorn.",
        "zh": "在儿童剧中，一个戴着纸制独角的孩子自豪地扮演独角兽。"
      }
    ],
    "collocations": [
      "a white unicorn",
      "unicorn horn",
      "the legend of the unicorn"
    ],
    "synonyms": [
      "mythical horned horse",
      "alicorn beast"
    ],
    "antonyms": [
      "ordinary horse",
      "multi-horned beast"
    ],
    "cognates": [
      "corner",
      "cornea",
      "cornucopia",
      "Capricorn"
    ],
    "irregularities": [
      "root-teaching-required：unicorn 是 cornū「牛角·号角」根 B1 名词入口——uni-(一) + corn-(角) 把“独角兽”还原成“只有一根角的生物”，学生由此抓住 corn- = 角，再进 corner(凸出转角) / cornea(角膜) / cornucopia(丰饶之角) / Capricorn(羊角) 就有共同抓手。",
      "词源引文：cache 原文明写 unicorn 来自中古英语 unicorne，再来自古法语 unicorne 与拉丁 ūnicornis，由 ūnus「one」 + cornū「horn」构成。",
      "术语边界：unicorn 字面义是“一角兽”，神话形象常被画成马形；现代商业语境 “unicorn company” 是估值超十亿美元的初创公司，属于比喻延伸，本卡先教本义。",
      "词频注记：frequencyRank 6000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'unicorn'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:unicorne|tree=1}}\nFrom {{inh|en|enm|unicorne}}, {{m|enm|unikorn}}, from {{der|en|xno|unicorne}}, {{der|en|fro|unicorne}}, and their source, {{der|en|la|ūnicornis}}, (from {{com|la|ūnus|t1=one|cornū|t2=horn|nocat=1}}), a {{clq|la|grc|μονόκερως|t=having one horn|pos=(from {{com|grc|μόνος|t1=one|κέρας|t2=horn|nocat=1}})|nocap=1|nocat=1}}. Displaced native {{ncog|ang|ānhorn}}, itself a calque of the Latin term. {{etydate|early 13th c.}} {{doublet|en|licorne}}.\n\n* Other senses from either rarity (''e.g.'', possessing multiple skills) or by physical resemblance to having a horn (''e.g.'', howitzer). The finance sense was {{coin|en|Q19663074|nocap=1|nobycat=1}} and first used in a 2013 article.<ref>{{cite-web|work={{w|TechCrunch}}|title=Welcome to the Unicorn Club: Learning from Billion-Dollar Startups|author=Aileen Lee|authorlink=Aileen Lee|date=2 November 2013|titleurl=https://techcrunch.com/2013/11/02/welcome-to-the-unicorn-club/|passage=We found 39 companies belong to what we call the “Unicorn Club” (by our definition, U.S.-based software companies started since 2003 and valued at over $1 billion by public or private market investors).|archiveurl=https://web.archive.org/web/20261006000818/https://techcrunch.com/2013/11/02/welcome-to-the-unicorn-club/|archivedate=6 October 2026}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/unicorn",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cornea",
    "surface": "cornea",
    "ipa": {
      "uk": "/ˈkɔː(ɹ)ni.ə/",
      "us": "/ˈkɔː(ɹ)ni.ə/"
    },
    "pos": "n",
    "rootIds": [
      "corn"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 3,
    "gloss": "角膜",
    "decomposition": [
      {
        "form": "corn",
        "lemma": "cornū",
        "type": "root",
        "lang": "latin",
        "coreImage": "牛角·号角"
      },
      {
        "form": "ea",
        "lemma": "-ea（解剖组织的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "角质的透明组织"
      }
    ],
    "morphemeGloss": "corn-(cornū「角」，引出角质) + -ea(组织名词尾)：眼球前方那层角质般坚韧、透明的组织 → 角膜",
    "mnemonic": "眼科医生把眼睛比作相机：镜头最前面那片透明保护罩就是 cornea，像一层磨得很薄的角质镜片",
    "examples": [
      {
        "en": "The surgeon replaced the patient’s damaged cornea with tissue from a donor eye.",
        "zh": "外科医生用捐献眼球的组织为患者移植了受损的角膜。"
      }
    ],
    "collocations": [
      "corneal transplant",
      "damaged cornea",
      "cornea and lens"
    ],
    "synonyms": [
      "corneal tissue",
      "transparent eye covering"
    ],
    "antonyms": [
      "retina",
      "lens"
    ],
    "cognates": [
      "corner",
      "unicorn",
      "cornucopia",
      "Capricorn"
    ],
    "irregularities": [
      "root-teaching-required：cornea 是 cornū「牛角·号角」根 C1 解剖名词入口——corn-(角质) + -ea(组织名词尾) 把“角膜”还原成“角质般的透明组织”，学生由此抓住 corn- 的角质延伸，再进 corner / unicorn / cornucopia / Capricorn 就能看到“角”从形状到材质的扩展。",
      "词源引文：cache 原文明写 cornea 来自拉丁 cornea tela「horny tissue」，由 cornū「horn」构成。",
      "术语边界：cornea 是眼球前部透明的角膜，不是整个眼球，也不是 retina（视网膜）；与 corner 拼写相近但一个指地点、一个指组织。",
      "词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cornea'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|cornea tela||horny tissue}}, from {{m|la|cornu||horn}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cornea",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cornucopia",
    "surface": "cornucopia",
    "ipa": {
      "uk": "/ˌkɔː.njəˈkəʊ.pi.ə/",
      "us": "/ˌkɔɹ.nəˈkoʊ.pi.ə/"
    },
    "pos": "n",
    "rootIds": [
      "corn"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "丰饶之角；富足的象征",
    "decomposition": [
      {
        "form": "corn",
        "lemma": "cornū",
        "type": "root",
        "lang": "latin",
        "coreImage": "牛角·号角"
      },
      {
        "form": "ucopia",
        "lemma": "copia（充足、丰饶）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "角中不断涌出的丰饶"
      }
    ],
    "morphemeGloss": "corn-(cornū「角」) + -ucopia(copia「充足、丰饶」)：装着无限食物与财富的角 → 丰饶之角；比喻资源极大丰富",
    "mnemonic": "丰收庆典上，柳条编的大角不断倒出苹果、麦穗和葡萄，怎么倒都倒不完——那只永远装不满的角就是 cornucopia",
    "examples": [
      {
        "en": "The harvest table became a cornucopia of bread, fruit, cheese, and wildflowers.",
        "zh": "丰收餐桌上摆满了面包、水果、奶酪和野花，宛如丰饶之角。"
      }
    ],
    "collocations": [
      "a cornucopia of",
      "harvest cornucopia",
      "symbol of abundance"
    ],
    "synonyms": [
      "abundance",
      "plenty",
      "profusion"
    ],
    "antonyms": [
      "scarcity",
      "dearth"
    ],
    "cognates": [
      "corner",
      "unicorn",
      "cornea",
      "Capricorn"
    ],
    "irregularities": [
      "root-teaching-required：cornucopia 是 cornū「牛角·号角」根 C2 名词入口——corn-(角) + copia(丰饶) 把“丰饶之角”还原成“装满富足的角”，学生由此抓住 corn- 的丰饶意象，再进 corner / unicorn / cornea / Capricorn 就能看到同一根从形状、材质到象征的多层延伸。",
      "词源引文：cache 词源字段仅写 borrowed from Latin cornūcōpia；本卡按词内 cornū「角」 + copia「丰饶」作形态拆解，needs-review：拉丁词条细节待证据层补全。",
      "术语边界：cornucopia 既是具体图像“丰饶之角”，也是抽象比喻“极丰富的一批事物”；a cornucopia of 后接可数或不可数名词，强调数量与种类之多。",
      "词频注记：frequencyRank 40000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cornucopia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:cornūcōpia|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/cornucopia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "capricorn",
    "surface": "Capricorn",
    "ipa": {
      "uk": "/ˈkæp.ɹɪˌkɔːn/",
      "us": "/ˈkæp.ɹɪˌkɔɹn/"
    },
    "pos": "n",
    "rootIds": [
      "corn"
    ],
    "cefr": "C2",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "摩羯座；摩羯宫",
    "decomposition": [
      {
        "form": "capri",
        "lemma": "caper / capr-（山羊）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "山羊的角"
      },
      {
        "form": "corn",
        "lemma": "cornū",
        "type": "root",
        "lang": "latin",
        "coreImage": "牛角·号角"
      }
    ],
    "morphemeGloss": "capri-(caper 山羊) + corn-(cornū horn 角)：长着山羊角的星象形象 → 摩羯座、摩羯宫",
    "mnemonic": "冬夜的星空里，山羊角从海平线探出头来；占星图把那对角标成一个符号，出生于一月下旬的人说自己属于这个符号——Capricorn",
    "examples": [
      {
        "en": "My sister, born in late January, proudly says her star sign is Capricorn.",
        "zh": "我姐姐生于一月下旬，她自豪地说自己的星座是摩羯座。"
      }
    ],
    "collocations": [
      "the sign of Capricorn",
      "born under Capricorn",
      "Capricorn season"
    ],
    "synonyms": [
      "Goat sign",
      "tenth zodiac sign"
    ],
    "cognates": [
      "corner",
      "unicorn",
      "cornea",
      "cornucopia"
    ],
    "irregularities": [
      "root-teaching-required：Capricorn 是 cornū「牛角·号角」根 C2 星象名词入口——capri-(山羊) + corn-(角) 把“摩羯座”还原成“山羊角的星象形象”，学生由此抓住 corn- 的角义，再进 corner / unicorn / cornea / cornucopia 就能看到“角”从地点、动物、组织到象征的扩展。",
      "词源引文：cache 原文明写 Capricorn 来自拉丁 Capricornus，并给出表面分析 capri-「山羊」 + corn「角」。",
      "术语边界：Capricorn 首字母大写是专名与星座名的书写要求；本卡 surface 照抄台账大写，cloze 与 clozeNotes.wordId 统一写小写 capricorn。与 capricornus 的小写生物学用法分开，needs-review：大小写语域留人工审核。",
      "词频注记：frequencyRank 30000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'Capricorn'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|Capricornus}}. {{surface analysis|en|capri-|corn|t2=horn}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/Capricorn",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "distich",
    "surface": "distich",
    "ipa": {
      "uk": "/ˈdɪstɪk/",
      "us": "/ˈdɪstɪk/"
    },
    "pos": "n",
    "rootIds": [
      "stich"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "对句；两行诗",
    "decomposition": [
      {
        "form": "di",
        "lemma": "δίς（二、两）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "两行并列"
      },
      {
        "form": "stich",
        "lemma": "στείχω / στίχος",
        "type": "root",
        "lang": "greek",
        "coreImage": "行列·诗行"
      }
    ],
    "morphemeGloss": "di-(δίς 二) + stich-(στίχος line 行)：由两行构成的诗体单位 → 对句、两行诗",
    "mnemonic": "诗人在纸上只写两行，像两根平行的铁轨并排伸向远方，押韵在末尾合拢——这个两行单位就是 distich",
    "examples": [
      {
        "en": "The editor praised the couplet’s balanced rhythm, calling the two-line unit a distich.",
        "zh": "编辑称赞这副对句节奏匀称，称这个两行单位为对句。"
      }
    ],
    "collocations": [
      "a heroic distich",
      "an elegiac distich",
      "two-line distich"
    ],
    "synonyms": [
      "couplet",
      "two-line verse",
      "elegiac couplet"
    ],
    "antonyms": [
      "monostich",
      "stanza"
    ],
    "cognates": [
      "monostich",
      "hemistich",
      "stichomythia",
      "distichous"
    ],
    "irregularities": [
      "root-teaching-required：distich 是 στίχος「行列·诗行」根 C2 文学术语入口——di-(二) + stich-(行) 把“对句”还原成“两行构成的诗体单位”，学生由此抓住 stich- = 行，再进 monostich(单行诗) / hemistich(半行) / stichomythia(对白交锋) / distichous(两列的) 就有共同抓手。",
      "词源引文：cache 原文明写 distich 借自拉丁 distichon「a poem of two verses, a distich consisting of a hexameter and a pentameter」，再来自希腊 δίστιχον。",
      "术语边界：distich 是 C2 文学术语，属于诗体学与古典韵律批评语域，不是日常“两句话”；与 distichous 形近但一个是名词“对句”，一个是形容词“两列的”。",
      "词频注记：frequencyRank 90000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'distich'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:distichon|tree=1}}\nFrom {{bor|en|la|distichon|t=a poem of two verses, a distich consisting of a hexameter and a pentameter}}, from {{der|en|grc|δίστιχον}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/distich",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "monostich",
    "surface": "monostich",
    "ipa": {
      "uk": "/məˈnɒstɪk/",
      "us": "/məˈnɒstɪk/"
    },
    "pos": "n",
    "rootIds": [
      "stich"
    ],
    "cefr": "C2",
    "frequencyRank": 120000,
    "difficulty": 3,
    "gloss": "单行诗；独行诗",
    "decomposition": [
      {
        "form": "mono",
        "lemma": "μόνος（单独的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "只有一行"
      },
      {
        "form": "stich",
        "lemma": "στείχω / στίχος",
        "type": "root",
        "lang": "greek",
        "coreImage": "行列·诗行"
      }
    ],
    "morphemeGloss": "mono-(μόνος alone, single) + stich-(στίχος line 行)：只由一行构成的诗 → 单行诗、独行诗",
    "mnemonic": "比赛要求“一首诗只能写一行”，选手把全部意象压进一条横线里，交上去的那一件作品就是 monostich",
    "examples": [
      {
        "en": "For the poetry contest, she composed a complete monostich in a single line rather than a stanza.",
        "zh": "为了参加诗歌比赛，她用一行而不是一个诗节写成了一首完整的单行诗。"
      }
    ],
    "collocations": [
      "a monostich poem",
      "write a monostich",
      "single-line monostich"
    ],
    "synonyms": [
      "single-line poem",
      "one-line verse"
    ],
    "antonyms": [
      "distich",
      "stanza"
    ],
    "cognates": [
      "distich",
      "hemistich",
      "stichomythia",
      "distichous"
    ],
    "irregularities": [
      "root-teaching-required：monostich 是 στίχος「行列·诗行」根 C2 文学术语入口——mono-(单独) + stich-(行) 把“单行诗”还原成“只有一行的诗”，学生由此抓住 stich- = 行，再进 distich(两行诗) / hemistich(半行) / stichomythia(对白交锋) / distichous(两列的) 就有共同抓手。",
      "词源引文：cache 原文明写 monostich 由希腊 μόνος「alone, single」 + στίχος「line」构成，并指向 en:stich。",
      "术语边界：monostich 是 C2 文学术语，指一首诗只有一行，不等于“诗里只有一个词”；语域限于诗体学、创作比赛与文学评论。",
      "词频注记：frequencyRank 120000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monostich'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|μόνος||alone, single}} + {{m|grc|στίχος||line}}. See {{m|en|stich}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/monostich",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hemistich",
    "surface": "hemistich",
    "ipa": {
      "uk": "/ˈhɛmɪstiːʃ/",
      "us": "/ˈhɛmɪstɪk/"
    },
    "pos": "n",
    "rootIds": [
      "stich"
    ],
    "cefr": "C2",
    "frequencyRank": 150000,
    "difficulty": 3,
    "gloss": "半行诗；诗行的一半",
    "decomposition": [
      {
        "form": "hemi",
        "lemma": "ἡμι-（一半）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "一行被切成两半"
      },
      {
        "form": "stich",
        "lemma": "στείχω / στίχος",
        "type": "root",
        "lang": "greek",
        "coreImage": "行列·诗行"
      }
    ],
    "morphemeGloss": "hemi-(ἡμι- half) + stich-(στίχος verse 行)：一行诗的一半 → 半行诗、诗行的一半",
    "mnemonic": "古诗抄本残破，只剩一行的前半截，学者用尺子比着节拍，把这半行单独编号——那半截就是 hemistich",
    "examples": [
      {
        "en": "When the ancient verse was divided for scanning, only the first hemistich was preserved in the manuscript.",
        "zh": "当这首古诗被切分以供吟诵分析时，手稿中只保存了前半行。"
      }
    ],
    "collocations": [
      "the first hemistich",
      "a caesura after the hemistich",
      "preserve a hemistich"
    ],
    "synonyms": [
      "half-line",
      "semi-verse"
    ],
    "antonyms": [
      "full line",
      "distich"
    ],
    "cognates": [
      "distich",
      "monostich",
      "stichomythia",
      "distichous"
    ],
    "irregularities": [
      "root-teaching-required：hemistich 是 στίχος「行列·诗行」根 C2 文学术语入口——hemi-(一半) + stich-(行) 把“半行诗”还原成“一行诗的一半”，学生由此抓住 stich- = 行，再进 distich / monostich / stichomythia / distichous 就能看到 stich- 在数量与结构上的组合。",
      "词源引文：cache 原文明写 hemistich 借自法语 hémistiche，来自拉丁 hēmistichium，再来自希腊 ἡμιστίχιον，由 ἡμι-「half」 + στίχος「verse」构成。",
      "术语边界：hemistich 是 C2 古典诗学与文本校勘术语，常与 caesura（停顿）一起讨论；不是日常“半句话”，语域写入本卡 irregularities。",
      "词频注记：frequencyRank 150000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hemistich'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|hémistiche}}, from {{der|en|la|hēmistichium}}, from {{der|en|grc|ἡμιστίχιον}}, from {{affix|nocat=1|grc|ἡμι-|t1=half|στίχος|t2=verse}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hemistich",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stichomythia",
    "surface": "stichomythia",
    "ipa": {
      "uk": "/stɪkəˈmɪθɪə/",
      "us": "/stɪkəˈmɪθɪə/"
    },
    "pos": "n",
    "rootIds": [
      "stich"
    ],
    "cefr": "C2",
    "frequencyRank": 180000,
    "difficulty": 3,
    "gloss": "对白交锋；轮唱式对答",
    "decomposition": [
      {
        "form": "stich",
        "lemma": "στείχω / στίχος",
        "type": "root",
        "lang": "greek",
        "coreImage": "行列·诗行"
      },
      {
        "form": "omythia",
        "lemma": "-mythia（μῦθος speech 对白）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "一行接一行的快速对白"
      }
    ],
    "morphemeGloss": "stich-(στίχος line of verse 诗行) + -omythia(μῦθος speech 对白)：角色轮流以一行接一行的方式对答 → 戏剧中的对白交锋、轮唱式对答",
    "mnemonic": "法庭戏里律师问一句、证人答一句，台词像乒乓球在舞台两侧来回弹射，谁也不肯多说半句——这种一行接一行的交锋就是 stichomythia",
    "examples": [
      {
        "en": "The playwright intensified the courtroom scene with rapid back-and-forth replies, a technique known as stichomythia.",
        "zh": "剧作家用快速你来我往的答句强化了法庭场景，这种技巧被称为对白交锋。"
      }
    ],
    "collocations": [
      "rapid stichomythia",
      "a scene of stichomythia",
      "use stichomythia"
    ],
    "synonyms": [
      "alternating dialogue",
      "rapid verbal duel",
      "line-for-line exchange"
    ],
    "antonyms": [
      "long monologue",
      "narrative aside"
    ],
    "cognates": [
      "distich",
      "monostich",
      "hemistich",
      "distichous"
    ],
    "irregularities": [
      "root-teaching-required：stichomythia 是 στίχος「行列·诗行」根 C2 戏剧术语入口——stich-(一行诗、一行台词) + mythia(对白) 把“对白交锋”还原成“一行接一行的快速对答”，学生由此抓住 stich- = 行，再进 distich / monostich / hemistich / distichous 就有共同抓手。",
      "词源引文：cache 原文明写 stichomythia 来自希腊 στιχομυθία，由 στίχος「line of verse」 + μῦθος「speech」构成；morphemeGloss 必须拆到 στίχος「行」，不可只记长词外形。",
      "术语边界：stichomythia 是 C2 戏剧学与古典文学批评术语，指角色快速轮流、以短行对答制造张力；不是普通“吵架”，也不是诗歌里的 distich。",
      "词频注记：frequencyRank 180000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stichomythia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|-}}, from {{uder|en|grc|στιχομυθία}}, from {{m|grc|στίχος||line of verse}} (see {{af|en|sticho-}}) + {{m|grc|μῦθος||speech}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/stichomythia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "distichous",
    "surface": "distichous",
    "ipa": {
      "uk": "/ˈdɪstɪkəs/",
      "us": "/ˈdɪstɪkəs/"
    },
    "pos": "adj",
    "rootIds": [
      "stich"
    ],
    "cefr": "C2",
    "frequencyRank": 140000,
    "difficulty": 3,
    "gloss": "两列的，二列的（植物叶序）",
    "decomposition": [
      {
        "form": "di",
        "lemma": "δίς（二、两）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "分成两列"
      },
      {
        "form": "stich",
        "lemma": "στείχω / στίχος",
        "type": "root",
        "lang": "greek",
        "coreImage": "行列·诗行"
      },
      {
        "form": "ous",
        "lemma": "-ous（具有…性质的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有两列排列性质的"
      }
    ],
    "morphemeGloss": "di-(二、两) + stich-(στίχος 行、列) + -ous(具有…性质的)：叶片或结构排成两列的 → 两列的、二列的（植物叶序）",
    "mnemonic": "植物园的标本牌写着“叶两列”，你沿茎向上看，左边一片、右边一片，像两条平行的队列——这种排列就是 distichous",
    "examples": [
      {
        "en": "The botanist identified the plant because its leaves were distichous, with one blade on each side of the stem.",
        "zh": "植物学家鉴定出这种植物，因为它的叶子呈两列排列，茎的两侧各有一片。"
      }
    ],
    "collocations": [
      "distichous leaves",
      "distichous arrangement",
      "two-ranked distichous foliage"
    ],
    "synonyms": [
      "two-ranked",
      "biseriate",
      "paired in rows"
    ],
    "antonyms": [
      "alternate",
      "whorled",
      "radial"
    ],
    "cognates": [
      "distich",
      "monostich",
      "hemistich",
      "stichomythia"
    ],
    "irregularities": [
      "root-teaching-required：distichous 是 στίχος「行列·诗行」根 C2 植物学术语入口——di-(两) + stich-(列、行) + -ous(具有…性质的) 把“两列的”还原成“排成两列的”，学生由此抓住 stich- 的“行列”义，再进 distich / monostich / hemistich / stichomythia 就能看到同一根在文学与植物学中的分流。",
      "词源引文：cache 原文明写 distichous 由 distich + -ous 构成；distich 的词源再回指希腊 δίστιχον，故本卡把 -ous 作为形容词尾单独标出。",
      "术语边界：distichous 是 C2 植物学描述术语，特指叶或其他器官在茎上排成两列；与 distich（名词“对句”）形近但语域完全不同，needs-review：植物学术语例句留人工审核。",
      "词频注记：frequencyRank 140000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'distichous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|distich|-ous|tree=1}}\nFrom {{af|en|distich|-ous}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/distichous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "seminate",
    "surface": "seminate",
    "ipa": {
      "uk": "/ˈsɛmɪneɪt/",
      "us": "/ˈsɛmɪneɪt/"
    },
    "pos": "v",
    "rootIds": [
      "ser-sow"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "播种；传播",
    "decomposition": [
      {
        "form": "semin",
        "lemma": "sero / satus",
        "type": "root",
        "lang": "latin",
        "coreImage": "播种·植栽"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "执行把种子撒入土中的动作"
      }
    ],
    "morphemeGloss": "semin-(sēmen seed 种子、sēmināre 播种的词干) + -ate(-āre 动词尾)：把种子撒入土中 → 播种；把观点像种子一样撒开 → 传播",
    "mnemonic": "农人蹲在田埂上，一把把把种子撒进沟里，再轻轻覆土——这个把种子放进土地的动作就是 seminate",
    "examples": [
      {
        "en": "The gardener used a small hand tool to seminate the tomato seeds in evenly spaced furrows.",
        "zh": "园丁用一把小手工具把番茄种子播进间距均匀的浅沟里。"
      }
    ],
    "collocations": [
      "seminate seeds",
      "seminate a field",
      "seminate ideas"
    ],
    "synonyms": [
      "sow",
      "plant",
      "scatter seed"
    ],
    "antonyms": [
      "harvest",
      "reap"
    ],
    "cognates": [
      "disseminate",
      "inseminate",
      "seminary",
      "seminal"
    ],
    "irregularities": [
      "root-teaching-required：seminate 是 sero/satus「播种·植栽」根 C1 动词入口——semin-(种子、播种词干) + -ate(动词尾) 把“播种”还原成“把种子撒入土中”，学生由此抓住 ser-sow 的 sēmin- 链，再进 disseminate(撒播) / inseminate(授精、植入种子) / seminary(种子培育所) / seminal(种子的、有深远影响的) 就有共同抓手。",
      "词源引文：cache 原文明写 seminate 借自拉丁 seminatus / seminat-，即 seminō「to plant, sow」的完成被动分词词干。",
      "术语边界：seminate 主要是“播种”的正式或技术说法，也可比喻“传播观点”；本卡先教具体播种义，needs-review：比喻义是否进入后续批次留人工审核。",
      "词频注记：frequencyRank 45000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'seminate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la|seminatus|seminat-}}, perfect passive participial stem of {{m|la|seminō||to plant, sow}}. {{doublet|en|semé|semined}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/seminate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "disseminate",
    "surface": "disseminate",
    "ipa": {
      "uk": "/dɪˈsɛmɪˌneɪt/",
      "us": "/dɪˈsɛmɪˌneɪt/"
    },
    "pos": "v",
    "rootIds": [
      "ser-sow"
    ],
    "cefr": "C1",
    "frequencyRank": 8000,
    "difficulty": 2,
    "gloss": "传播，散布",
    "decomposition": [
      {
        "form": "dis",
        "lemma": "dis-（向各方、散开）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把种子撒向四面八方"
      },
      {
        "form": "semin",
        "lemma": "sero / satus",
        "type": "root",
        "lang": "latin",
        "coreImage": "播种·植栽"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "执行散播的动作"
      }
    ],
    "morphemeGloss": "dis-(向各方、散开) + semin-(sēmen seed 种子、播种) + -ate(动词尾)：把种子或信息向四面八方撒开 → 传播、散布",
    "mnemonic": "公共卫生部门把新版洗手指南印成传单、发进每间诊所，像把种子撒向整片田野——让信息遍布各处就是 disseminate",
    "examples": [
      {
        "en": "The health agency worked to disseminate the new safety guidelines across rural clinics.",
        "zh": "卫生部门努力把新的安全指南传播到各地农村诊所。"
      }
    ],
    "collocations": [
      "disseminate information",
      "disseminate research",
      "widely disseminated"
    ],
    "synonyms": [
      "spread",
      "circulate",
      "distribute",
      "propagate"
    ],
    "antonyms": [
      "suppress",
      "withhold",
      "conceal"
    ],
    "cognates": [
      "seminate",
      "inseminate",
      "seminary",
      "seminal"
    ],
    "irregularities": [
      "root-teaching-required：disseminate 是 sero/satus「播种·植栽」根 C1 动词入口——dis-(向各方) + semin-(播种) + -ate(动词尾) 把“传播”还原成“把种子撒向四方”，学生由此抓住 sēmin- 播种链，再进 seminate / inseminate / seminary / seminal 就有共同抓手。",
      "词源引文：cache 原文明写 disseminate 来自拉丁 dissēminātus，即 dissēminō「to broadcast, disseminate」的完成被动分词；dissēminō 由 dis-「asunder, in all directions」 + sēminō「to plant, sow」构成，sēminō 来自 sēmen「seed」。",
      "术语边界：disseminate 的宾语常是 information / research / ideas / disease；本卡以信息传播为主，医学“散播病原”是同根比喻延伸。",
      "词频注记：frequencyRank 8000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'disseminate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:dissēminātus|text=+|tree=1|nodot=1}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|dissēminō||to broadcast, disseminate}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}}), further from {{m|la|dis-||asunder, in all directions}} + {{m|la|sēminō||to plant, sow}}, from {{m|la|sēmen||seed}} + {{m|la|-ō|id=denominative|pos=verb-forming suffix}}. See also {{cog|enm|disseminat|disseminat(e)|t=disseminated}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/disseminate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "inseminate",
    "surface": "inseminate",
    "ipa": {
      "uk": "/ɪnˈsɛmɪneɪt/",
      "us": "/ɪnˈsɛmɪneɪt/"
    },
    "pos": "v",
    "rootIds": [
      "ser-sow"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 3,
    "gloss": "授精；植入种子",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-（进入、向内）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把种子或精子送入内部"
      },
      {
        "form": "semin",
        "lemma": "sero / satus",
        "type": "root",
        "lang": "latin",
        "coreImage": "播种·植栽"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "执行植入的动作"
      }
    ],
    "morphemeGloss": "in-(进入、向内) + semin-(sēmen seed 种子、播种) + -ate(动词尾)：把精子或种子送入内部使其开始生长 → 授精；把种子植入土中",
    "mnemonic": "兽医戴上手套，按流程把精子样本送入母马体内，等待新生命开始——这个“送入内部播种”的技术动作就是 inseminate",
    "examples": [
      {
        "en": "The veterinarian carefully inseminated the mare after examining her reproductive cycle.",
        "zh": "兽医在检查母马的生殖周期后，谨慎地为其进行了人工授精。"
      }
    ],
    "collocations": [
      "artificially inseminate",
      "inseminate an animal",
      "inseminate a mare"
    ],
    "synonyms": [
      "impregnate",
      "implant seed",
      "fertilize"
    ],
    "antonyms": [
      "sterilize",
      "prevent conception"
    ],
    "cognates": [
      "seminate",
      "disseminate",
      "seminary",
      "seminal"
    ],
    "irregularities": [
      "root-teaching-required：inseminate 是 sero/satus「播种·植栽」根 C1 动词入口——in-(进入) + semin-(播种) + -ate(动词尾) 把“授精、植入种子”还原成“把种子送入内部”，学生由此抓住 sēmin- 播种链，再进 seminate / disseminate / seminary / seminal 就有共同抓手。",
      "词源引文：cache 原文明写 inseminate 借自拉丁 inseminātus，即 insemināre「to sow」的完成被动分词；英语表面分析为 in- + seminate。",
      "术语边界：inseminate 的现代常用义是人工授精，农业语境仍可指把种子植入土中；本卡以 veterinary / medical 语境的“授精”为主，needs-review：农业义是否并列留人工审核。",
      "词频注记：frequencyRank 25000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'inseminate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|la|inseminātus}}, the [[perfect passive participle]] of {{m|la|insemino|insemināre|to sow}}. {{surf|en|in-|seminate}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/inseminate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "seminary",
    "surface": "seminary",
    "ipa": {
      "uk": "/ˈsɛmɪnəɹi/",
      "us": "/ˈsɛmənɛɹi/"
    },
    "pos": "n",
    "rootIds": [
      "ser-sow"
    ],
    "cefr": "B2",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "神学院；培训机构",
    "decomposition": [
      {
        "form": "semin",
        "lemma": "sero / satus",
        "type": "root",
        "lang": "latin",
        "coreImage": "播种·植栽"
      },
      {
        "form": "ary",
        "lemma": "-ārium（培育场所的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "培育种子或人才的地方"
      }
    ],
    "morphemeGloss": "semin-(sēmen seed 种子) + -ary(-ārium 培育场所)：培育种子的苗床 → 培育人才的场所 → 神学院、培训机构",
    "mnemonic": "古老的修道院把年轻学生像幼苗一样集中照料，教他们读经、辩论、写讲章——培育未来牧者的苗床就是 seminary",
    "examples": [
      {
        "en": "He enrolled at a seminary to study theology and train for parish ministry.",
        "zh": "他进入一所神学院学习神学，并为教区牧职接受训练。"
      }
    ],
    "collocations": [
      "attend a seminary",
      "a Catholic seminary",
      "seminary student"
    ],
    "synonyms": [
      "theological college",
      "divinity school",
      "training institution"
    ],
    "antonyms": [
      "laity",
      "secular academy"
    ],
    "cognates": [
      "seminate",
      "disseminate",
      "inseminate",
      "seminal"
    ],
    "irregularities": [
      "root-teaching-required：seminary 是 sero/satus「播种·植栽」根 B2 名词入口——semin-(种子、苗床) + -ary(培育场所) 把“神学院”还原成“培育人才的苗床”，学生由此抓住 sēmin- 播种链，再进 seminate / disseminate / inseminate / seminal 就有共同抓手。",
      "词源引文：cache 原文明写 seminary 借自拉丁 sēminārium，来自 sēmen「seed」；cache 同时注明 ground sense 经中古英语 semynair / semynary 延续。",
      "术语边界：seminary 的本义是“种子培育所、苗床”，现代最常用义是“神学院”，也可泛指专门培训机构；教学按“苗床 → 培育所 → 神学院”的语义链走。",
      "词频注记：frequencyRank 20000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'seminary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*seh₁-|id=sow}}\nFrom {{bor|en|la|sēminārium}}, from {{m|la|sēmen||seed}}. Compare {{m|en|seminar}}. In the ground sense, from {{inh|en|enm|semynair}}, {{m|enm|semynary}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/seminary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "seminal",
    "surface": "seminal",
    "ipa": {
      "uk": "/ˈsɛmɪnəl/",
      "us": "/ˈsɛmɪnəl/"
    },
    "pos": "adj",
    "rootIds": [
      "ser-sow"
    ],
    "cefr": "C1",
    "frequencyRank": 12000,
    "difficulty": 3,
    "gloss": "有深远影响的；种子的",
    "decomposition": [
      {
        "form": "semin",
        "lemma": "sero / satus",
        "type": "root",
        "lang": "latin",
        "coreImage": "播种·植栽"
      },
      {
        "form": "al",
        "lemma": "-ālis（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "带有种子般孕育能力的"
      }
    ],
    "morphemeGloss": "semin-(sēmen seed 种子) + -al(-ālis 与…有关的)：与种子有关的 → 种子的；像种子一样能孕育后续思想的 → 有深远影响的、开创性的",
    "mnemonic": "教授把一篇旧论文放进投影仪，说“后面三十年的研究都从这里发芽”——像一粒种子长出整片森林的论文，就是 seminal",
    "examples": [
      {
        "en": "The professor called the article a seminal work because later researchers built directly on its theory.",
        "zh": "教授称这篇文章是开创性著作，因为后来的研究者直接在其理论基础上展开研究。"
      }
    ],
    "collocations": [
      "seminal work",
      "seminal idea",
      "seminal influence"
    ],
    "synonyms": [
      "groundbreaking",
      "influential",
      "pioneering",
      "foundational"
    ],
    "antonyms": [
      "derivative",
      "unoriginal",
      "minor"
    ],
    "cognates": [
      "seminate",
      "disseminate",
      "inseminate",
      "seminary"
    ],
    "irregularities": [
      "root-teaching-required：seminal 是 sero/satus「播种·植栽」根 C1 形容词入口——semin-(种子) + -al(与…有关的) 把“有深远影响的”还原成“像种子一样孕育后续思想”，学生由此抓住 sēmin- 播种链，再进 seminate / disseminate / inseminate / seminary 就有共同抓手。",
      "词源引文：cache 原文明写 seminal 来自中古英语 semynal，再来自古法语 seminal，最终来自拉丁 sēminālis，由 sēmen「seed」的间接格词干 + -al 构成。",
      "术语边界：seminal 有两个层次：字面“种子的、精液的”与常用比喻“开创性、有深远影响的”；本卡以 academic / intellectual 语境的比喻义为主，needs-review：字面生物学义留人工审核。",
      "词频注记：frequencyRank 12000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'seminal'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:seminal<ety:bor<fro:seminal<ety:inh<la:sēminālis>>>>|tree=1}}\nFrom {{inh|en|enm|seminal}}, {{m|enm|semynal}}, from {{der|en|fro|seminal}}, {{m|fro|seminale}}, from {{der|en|la|sēminālis}}, ultimately from oblique stem of {{der|en|la|sēmen|alt=sēmen, sēminis|t=seed}} {{suf|en||-al}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/seminal",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "series",
    "surface": "series",
    "ipa": {
      "uk": "/ˈsɪə.ɹiːz/",
      "us": "/ˈsɪɹ.iz/"
    },
    "pos": "n",
    "rootIds": [
      "ser"
    ],
    "cefr": "B1",
    "frequencyRank": 2000,
    "difficulty": 1,
    "gloss": "一系列；系列",
    "decomposition": [
      {
        "form": "series",
        "lemma": "sero / sertus",
        "type": "root",
        "lang": "latin",
        "coreImage": "连缀·串接"
      }
    ],
    "morphemeGloss": "series(拉丁 seriēs「line, row; succession」)：一个接一个连缀起来的事物 → 一系列、系列",
    "mnemonic": "博物馆把化石按年代排成一条长队，最古老的在最前，最新的在最后，参观者沿队伍就能读出时间——这条连成串的队伍就是 series",
    "examples": [
      {
        "en": "The museum arranged the fossils in a series from oldest to newest so visitors could follow evolutionary change.",
        "zh": "博物馆把化石按由古到新的顺序排成系列，让参观者能追踪演化变化。"
      }
    ],
    "collocations": [
      "a series of",
      "in series",
      "TV series"
    ],
    "synonyms": [
      "sequence",
      "succession",
      "chain",
      "set"
    ],
    "antonyms": [
      "random collection",
      "single item"
    ],
    "cognates": [
      "desert",
      "assert",
      "insert",
      "dissertation"
    ],
    "irregularities": [
      "root-teaching-required：series 是 sero/sertus「连缀·串接」根 B1 名词入口——series 直接来自拉丁 seriēs，把“系列、一系列”还原成“一个接一个连缀起来的事物”，学生由此抓住 ser- = 连缀、成行，再进 desert(背弃连缀) / assert(把话接上) / insert(插入连缀) / dissertation(层层铺陈) 就有共同抓手。",
      "词源引文：cache 原文明写 series 借自拉丁 seriēs，来自 sero / serere「to join together, bind」，最终来自原始印欧语 *ser-「to bind, put together, to line up」；cache 同时注明与 desert / insert / sermon / sorcerer 相关。",
      "术语边界：series 可作“一系列事物”，也可作“系列作品”（a TV series）；单复数同形，教学时用“连缀成行”的钩子统一。",
      "词频注记：frequencyRank 2000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'series'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:seriēs|tree=1}}\nAttested from the 1610s;<ref>{{R:Etymonline|series}}</ref> {{bor+|nocap=1|en|la|seriēs}}, from {{m|la|sero|serere|t=to join together, bind}}, ultimately from {{der|en|ine-pro|*ser-|t=to bind, put together, to line up|id=bind}}. Related to {{m|en|desert}}, {{m|en|insert}}, {{m|en|sermon}}, and {{m|en|sorcerer}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/series",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "desert",
    "surface": "desert",
    "ipa": {
      "uk": "/ˈdɛz.ət/",
      "us": "/ˈdɛz.ɚt/"
    },
    "pos": "n",
    "rootIds": [
      "ser"
    ],
    "cefr": "B1",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "沙漠；荒原",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-（离开、解除）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把连缀解开"
      },
      {
        "form": "sert",
        "lemma": "sero / sertus",
        "type": "root",
        "lang": "latin",
        "coreImage": "连缀·串接"
      },
      {
        "form": "",
        "lemma": "-um（拉丁中性名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被放弃连缀后的荒芜之地"
      }
    ],
    "morphemeGloss": "de-(离开、解除) + sert-(serere 连缀、连接的分词词干) + -um(名词尾)：解开与人的连缀、被放弃的地方 → 荒芜之地 → 沙漠、荒原",
    "mnemonic": "地图上那片土地没有村庄、没有道路，像一串珠子被从生活中拆走，只剩下沙和风——被“解开连缀”的地方就是 desert",
    "examples": [
      {
        "en": "After days of travel, the explorers finally reached a sandy desert with no water or vegetation.",
        "zh": "经过数日跋涉，探险者终于抵达一片没有水和植被的沙质沙漠。"
      }
    ],
    "collocations": [
      "a sandy desert",
      "cross the desert",
      "desert landscape"
    ],
    "synonyms": [
      "wilderness",
      "arid land",
      "wasteland"
    ],
    "antonyms": [
      "oasis",
      "fertile land"
    ],
    "cognates": [
      "series",
      "assert",
      "insert",
      "dissertation"
    ],
    "irregularities": [
      "root-teaching-required：desert 是 sero/sertus「连缀·串接」根 B1 名词入口——de-(离开、解除) + sert-(连缀分词词干) 把“沙漠、荒原”还原成“被放弃连缀后的荒芜之地”，学生由此抓住 ser- 的反向操作，再进 series(成串) / assert(接上话) / insert(插入) / dissertation(铺陈) 就能看到连缀义的多向延伸。",
      "词源引文：cache 原文明写 desert 来自中古英语 desert「wilderness」、古法语 desert、拉丁 dēsertum，即 desero / dēserō「to abandon」的过去分词；cache 根标记为 *ser- (bind)。",
      "术语边界：本卡台账 pos=n，故只教“沙漠、荒原”义；英语中 desert 也可作动词“抛弃”，与 dessert（甜点）形近，needs-review：词性与形近词辨析留人工审核，pos 字段照抄 n。",
      "词频注记：frequencyRank 3000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'desert'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n[[File:Gusev Spirit 01.jpg|thumb|A desert on [[Mars]]]]\n{{root|en|ine-pro|*ser- (bind)}}\nFrom {{inh|en|enm|desert|t=wilderness|id=wilderness}}, from {{der|en|fro|desert}}, from {{der|en|la|dēsertum}}, past participle of {{m|la|desero|dēserō|to abandon}}. Generally displaced native {{ncog|ang|wēsten}}. {{false cognate|egy|dšrt}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈdɛz.ət/|a=RP}}\n* {{audio|en|LL-Q1860 (eng)-Vealhurl-desert.wav|a=Southern England}}\n* {{enPR|dĕz'ərt|a=GA}}, {{IPA|en|/ˈdɛz.ɚt/}}\n** {{audio|en|en-us-desert-noun.ogg|a=US|pos=noun}}\n* {{enPR|dəzärt'|a=Appalachians,obsolete}}, {{IPA|en|/dəˈzɑɹt/}}<ref>{{R:en:Hall:1942|1|12|42}}</ref>\n* {{rhymes|en|ɛzə(ɹ)t|s=2}}\n\n====Noun====\n{{en-noun|~}}\n\n# A [[barren]] area of land or [[desolate]] [[terrain]], especially one with little water or [[vegetation]]; a [[wasteland]].\n#* {{RQ:Spenser Daphnaida|sig=&#91;C4&#93;|page=28|passage=And [[ye]] [[poor]]e [[pilgrims|Pilgrimes]], that [[with|vvith]] [[restless|reſtleſſe]] [[toil|toyle]] <br> [[weary|VVearie]] [[yourselves|your ſelues]] in [[wandering|vvandring]] '''deſert''' [[ways|vvayes]] {{...}}}}\n#* {{RQ:Pope Windsor Forest|passage=Not thus the land [[appeared|appear'd]] in ages past, <br> A dreary '''desert''' and a gloomy waste.}}\n## In particular, a barren, [[arid]] area of land which is [[hot]], with [[sandy]], rocky, or [[parched]] ground.<!--in contrast to polar deserts covered in ice which are deserts in sense 1 but not 1.1-->\n##* {{quote-journal|en|year=1805|month=December|author=Julius Griffiths|title=A Journey across the Desert|journal=The Monthly Mirror|page=362\n|passage=It is wholly out of the power of language to convey any idea of the blissful enjoyment of obtaining water, after an almost total want of it, during eight and forty hours, in the scorching regions of an Arabian '''desert''', in the month of July.}}\n##* {{quote-book|en|year=1892|author=w:James Yoxall| chapter=5|title=The Lonely Pyramid|passage=The '''desert''' storm was riding in its strength; the travellers lay beneath the mastery of the fell [[simoom]]. Whirling wreaths and columns of burning wind, rushed around and over them.}}\n# {{lb|en|figuratively}} Any barren place or situation.\n#* {{quote-book|en|year=1858|author=William Howitt|title=Land, Labour, and Gold; Or, Two Years in Victoria|page=54|passage=He declared that the country was an intellectual '''desert'''; that he was famishing for spiritual aliment, and for discourse on matters beyond mere nuggets, prospectings, and the price of gold.}}\n#* {{quote-journal|en|year=1964|month=March|title=News and Comment: Which way to the West?|journal=Modern Railways|page=147|text=By contrast, the WR route is an economic '''desert''' between [[Newbury]] and [[Taunton]].}}\n#* {{quote-book|en|year=2006|author=Philip N. Cooke|title=Creative Industries in Wales: Potential and Pitfalls|page=34|passage=So the question that is commonly asked is, why put a media incubator in a media '''desert''' and have it managed by a civil servant?}}\n\n=====Derived terms=====\n{{col|en|Asian desert sparrow\n|Asian desert warbler\n|Central Desert\n|Chinese desert cat\n|concrete desert\n|daughter of the desert\n|deagle\n|desert apricot\n|desert bean\n|desert bloom\n|desert blue\n|desert boot\n|desert candle\n|desert cardinal\n|desert cat\n|Desert Center\n|desert chicory\n|desert cooler\n|desert cottontail|desert broomrape|desert fever|desert lemon|desert lime|desert dandelion\n|desert date\n|desert dolly\n|desert fox\n|desert fruit cake\n|desertful\n|desert glue\n|desert hare\n|desert holly\n|desertian\n|desertic\n|deserticole\n|deserticolous\n|desertification\n|desertify\n|desert ironwood\n|desert island\n|desert kite\n|desert kit fox\n|desertland\n|desert lark\n|desert lavender\n|desertlike\n|desert lily\n|desert locust\n|desert lynx\n|desert marigold\n|desert mistletoe\n|desert mole rat\n|desert monitor\n|desert mouse\n|desert oak\n|desert onion\n|desertophile\n|desert pavement\n|desert pea\n|desert peach\n|desert pear\n|desert physa\n|desert raisin\n|desert rat\n|desert rheumatism\n|desert rock\n|desert rose\n|desert rue\n|desert sand\n|desertscape\n|desert soil\n|desert sore\n|desert sparrow\n|desert tea\n|desert-thorn\n|desert tomato\n|desert tortoise\n|desert truffle\n|desert varnish\n|desertward\n|desertwards\n|desert whale\n|desert wheatear\n|desert willow\n|desertworthy\n|deserty\n|flowering desert\n|food desert\n|medical desert\n|Mojave Desert\n|nondesert\n|Nubian Desert\n|palaeodesert\n|paleodesert\n|Peruvian desert fox\n|polar desert\n|preach in the desert\n|Sahara Desert\n|Sechura desert fox\n|semi-desert,semidesert\n|ship of the desert\n|son of the desert\n|Sturt's desert pea\n|Sturt's desert rose\n|subdesert\n|sub-desert\n|transdesert\n}}\n\n=====Translations=====\n{{trans-top|barren area}}{{multitrans|data=\n* Abkhaz: {{tt|ab|ацәҳәыра}}\n* Afrikaans: {{tt+|af|woestyn}}\n* Akkadian: {{t|akk|idīnum|m}}\n* Albanian: {{tt+|sq|shkretëtirë|f}}\n* Altai:\n*: Southern Altai: {{t|alt|чӧл}}\n* Amharic: {{tt|am|በረሃ}}\n* Arabic: {{tt+|ar|صَحْرَاء|f}}\n*: Egyptian Arabic: {{tt|arz|صحرة|f|tr=ṣaḥara}}\n*: Hijazi Arabic: {{t|acw|صحرا|f|tr=ṣaḥra}}, {{t|acw|بَرّ|m|tr=barr}}\n*: South Levantine Arabic: {{t|ajp|صحرا|f|tr=ṣaḥra}}\n* Aramaic:\n*: Assyrian Neo-Aramaic: {{t|aii|ܡܲܕ݂ܒܪܵܐ|m}}\n*: Hebrew script: {{tt|arc|מדברא|m|tr=maḏbrā}}\n*: Syriac: {{tt|arc|ܡܕܒܪܐ|m|tr=maḏbrā}}\n* Armenian: {{tt+|hy|անապատ}}\n* Aromanian: {{tt|rup|irnjii|f}}, {{tt|rup|pundii|f}}, {{tt|rup|pustilii|f}}\n* Assamese: {{tt|as|মৰুভূমি}}\n* Asturian: {{tt+|ast|ermu|m}}, {{tt+|ast|desiertu|m}}\n* Azerbaijani: {{tt+|az|çöl}}, {{tt+|az|səhra}}\n* Bashkir: {{tt|ba|сүл}}, {{tt|ba|сүллек}}\n* Basque: {{tt+|eu|basamortu}}\n* Belarusian: {{tt|be|пусты́ня|f}}\n* Bengali: {{tt+|bn|মরুভূমি}}\n* Bhojpuri: {{tt|bho|रेगिस्तान}}\n* Bontoc:\n*: Eastern Bontoc: {{tt|ebk|potaw}}, {{tt|ebk|nakkaiang ay lota}}\n* Breton: {{tt|br|dezerzh|f}}\n* Bulgarian: {{tt+|bg|пусти́ня|f}}\n* Burmese: {{tt+|my|သဲကန္တာရ}}, {{tt+|my|ကန္တာရ}}\n* Buryat: {{tt|bua|сүл}}\n* Carpathian Rusyn: {{tt|rue|пустыня|f}}\n* Catalan: {{tt+|ca|desert|m}}\n* Chechen: {{tt|ce|гӏум-аре}}\n* Cherokee: {{tt|chr|ᎢᎾᎨ}}\n* Chichewa: {{tt|ny|chipalamba|7}}, {{tt|ny|chipululu|7}}, {{tt|ny|nkhwangala|7}}\n* Chinese:\n*: Cantonese: {{tt|yue|沙漠|tr=saa1 mok6}}\n*: Dungan: {{tt|dng|гуәбый}}, {{tt|dng|гуәбыйтан}}, {{tt|dng|кунтан}}, {{tt|dng|савә}}, {{tt|dng|сатан}}\n*: Eastern Min: {{tt|cdo|沙漠|tr=să-mŏk}}\n*: Hakka: {{tt|hak|沙漠|tr=sâ-mo̍k}}\n*: Hokkien: {{tt|nan-hbl|沙漠|tr=soa-bô͘, soa-bo̍k, see-bô͘, sa-bo̍k, sa-bô͘}}\n*: Mandarin: {{tt+|cmn|沙漠|tr=shāmò}}, {{tt+|cmn|砂漠|tr=shāmò}}\n*: Wu: {{tt|wuu|沙漠}}\n* Chuvash: {{tt|cv|пушхир}}\n* Circassian:\n*: West Circassian: {{tt|ady|бгынэн}}\n* Czech: {{tt+|cs|poušť|f}}\n* Danish: {{tt+|da|ørken|c}}\n* Dutch: {{tt+|nl|woestijn|f}}, {{tt+|nl|woestenij|f}}\n* Egyptian: {{t-egy|mrw|h=U7:D21-G43-N25}}\n* Emilian: {{tt|egl|desêrt|m}}\n* Esperanto: {{tt|eo|dezerto}}\n* Estonian: {{tt+|et|kõrb}}\n* Faroese: {{tt+|fo|oyðimørk|f}}, {{tt|fo|oyða|f}}\n* Fiji Hindi: {{tt|hif|desert}}\n* Finnish: {{tt+|fi|aavikko}}, {{tt+|fi|autiomaa}}\n* French: {{tt+|fr|désert|m}}\n* Frisian:\n*: North Frisian: {{tt|frr|wüüst|f}}\n*: West Frisian: {{tt+|fy|woastyn}}\n* Friulian: {{tt|fur|disiert}}\n* Galician: {{tt+|gl|deserto|m}}, {{tt+|gl|ermo|m}}\n* Georgian: {{tt|ka|უდაბნო}}\n* German: {{tt+|de|Wüste|f}}\n*: Alemannic German: {{tt|gsw|Wüeschti|f}}\n*: Bavarian: {{tt|bar|Wiastn|f}}\n* Gothic: {{tt|got|𐌰𐌿𐌸𐌹𐌳𐌰|f}}\n* Greek: {{tt+|el|έρημος|f}}\n*: Mycenaean Greek: {{t|gmy|𐀁𐀩𐀗}}\n* Guarani:\n*: Paraguayan Guarani: {{tt-check|gug|tave'ÿ}}, {{tt-check|gug|yvyku'ipasu}}\n* Haitian Creole: {{tt|ht|dezè}}\n* Hausa: {{tt+|ha|hamada}}\n* Hebrew: {{tt+|he|מִדְבָּר|m|tr=midbār}}, {{t+|he|יְשִׁימוֹן|m|tr=y'shimón}}\n* Hindi: {{tt+|hi|मरुस्थल|m}}, {{tt+|hi|मरुभूमि}}, {{tt+|hi|मरु|m}}, {{tt+|hi|रेगिस्तान|m}}, {{tt+|hi|सहरा|m}}, {{tt+|hi|वीराना|m}}, {{tt+|hi|बयाबान|m}}, {{tt+|hi|दश्त|m}}\n* Hungarian: {{tt+|hu|sivatag}}\n* Icelandic: {{tt+|is|eyðimörk|f}}, {{tt+|is|auðn|f}}, {{tt+|is|öræfi|n-p}}\n* Ido:  {{t-needed|io}}\n* Ifugao:\n*: Tuwali Ifugao: {{tt|ifk|mamaga}}\n* Ilocano: {{tt|ilo|kadaratan}}, {{tt|ilo|desierto}}\n* Indonesian: {{tt+|id|gurun}}\n* Ingrian: {{t|izh|liivikko}}\n* Interlingua:  {{t-needed|ia}}\n* Irish: {{tt+|ga|fásach}} ''m1'', {{tt|ga|gaineamhlach}} ''m1'' (sandy desert)\n* Istriot: {{tt|ist|dazierto|m}}\n* Italian: {{tt+|it|deserto|m}}\n* Japanese: {{tt+|ja|砂漠|tr=sabaku}}, {{tt+|ja|荒野|tr=kōya, arano}}\n* Javanese: {{tt|jv|segara wedhi}}\n* Kalinga:\n*: Lubuagan Kalinga: {{tt|knb|leglegen}}, {{tt|knb|igew un lappun tagu}}\n*: Southern Kalinga: {{tt|ksc|lagrakan}}\n* Kalmyk: {{tt|xal|көдә}}, {{tt|xal|цөл}}\n* Kannada: {{tt+|kn|ಮರುಭೂಮಿ}}\n* Karachay-Balkar: {{tt|krc|къуругъан тюз|tr=quruğan tüz}}\n* Karaim: {{tt|kdr|данъгъыл}}, {{tt|kdr|чӧл}}\n* Kashubian: {{tt|csb|pustiniowi}}, {{tt|csb|piôszczëzna|f}}\n* Kazakh: {{tt|kk|шөл}}\n* Khakas: {{tt|kjh|сӧл чазы}}\n* Khmer: {{tt+|km|វាលខ្សាច់}}\n* Korean: {{tt+|ko|사막(沙漠)}}\n* Kumyk: {{tt|kum|чёл}}\n* Kurdish:\n*: Central Kurdish: {{tt|ckb|دەشت}}\n*: Northern Kurdish: {{tt+|kmr|deşt}}, {{t|kmr|beyeban}}, {{t+|kmr|çol}}, {{t+|kmr|sehra}}\n* Kyrgyz: {{tt+|ky|чөл}}\n* Ladino: {{tt|lad|desyerto|m}}\n* Lak: {{tt|lbe|чул}}\n* Lao: {{tt+|lo|ທະເລຊາຍ}}\n* Latin: {{tt+|la|dēsertum|n}}\n* Latvian: {{tt|lv|tuksnesis|m}}\n* Limburgish: {{tt|li|wósdje|f}}, {{tt|li|weuste|f}}\n* Lithuanian: {{tt+|lt|dykuma|f}}\n* Lombard: {{tt|lmo|desert|m}}\n* Low German:\n*: Dutch Low Saxon: {{tt|nds-nl|weuste|f}}\n*: German Low German: {{tt|nds-de|Wööst|f}}\n* Luxembourgish: {{tt|lb|Wüst|f}}\n* Macedonian: {{tt|mk|пустина|f}}\n* Malagasy: {{tt+|mg|efitra}}\n* Malay: {{tt|ms|padang pasir}}, {{tt|ms|gurun}}\n* Malayalam: {{tt+|ml|മരുഭൂമി}}\n* Maltese: {{tt|mt|deżert|m}}\n* Manchu: {{tt|mnc|ᡤᠣᠪᡳ}}\n* Māori: {{tt|mi|koraha}}\n* Marathi: {{tt+|mr|वाळवंट|n}}\n* Middle English: {{tt|enm|desert}}\n* Mirandese: {{tt|mwl|zerto|m}}\n* Mongolian:\n*: Cyrillic: {{tt+|mn|цөл}}\n*: Mongolian script: {{tt|mn|ᠴᠥᠯ}}\n* Nahuatl: {{tt|nah|huāccāīxtlāhuatl}}\n* Navajo: {{tt|nv|doo nidahałtingóó}}\n* Ndonga: {{tt|ng|ombuga|9}}\n* Nepali: {{tt|ne|मरुभूमि}}\n* Newar: {{tt|new|फिसःबुँ}}\n* Norman: {{tt|nrf|desert}}\n* Norman: {{qualifier|Jersey}} {{tt|nrf|d'sèrt|m}}, {{qualifier|Guernsey}} {{tt|nrf|désaert|m}}, {{qualifier|continental Normandy}} {{tt|nrf|desert|m}}\n* Norwegian:\n*: Bokmål: {{tt+|nb|ørken|m}}\n*: Nynorsk: {{tt|nn|ørken|m}}\n* Occitan: {{tt+|oc|desèrt|m}}, {{tt+|oc|èrm|m}}\n* Old Church Slavonic:\n*: Cyrillic: {{tt|cu|поустꙑни|f}}\n*: Glagolitic: {{tt|cu|ⱂⱆⱄⱅⱏⰻⱀⰻ|f}}, {{tt|cu|ⱂⱆⱄⱅⱏⰹⱀⰻ|f}}\n* Old English: {{tt|ang|wēsten}}\n* Ossetian: {{tt|os|ӕдзӕрӕгран}}\n* Pannonian Rusyn: {{t|rsk|пустиня|f}}\n* Pashto: {{tt+|ps|صحرا|f|tr=sahrā}}, {{t+|ps|بيابان|m|tr=byābān}}\n* Persian:\n*: Dari: {{tt|prs|بِیَابَان}}, {{tt|prs|صَحْرَا}}\n*: Iranian Persian: {{tt|fa-ira|بِیابان}}, {{tt|fa-ira|صَحْرا}}\n* Plautdietsch: {{tt|pdt|Eed}}\n* Polish: {{tt+|pl|pustynia|f}}\n* Portuguese: {{tt+|pt|deserto|m}}\n* Punjabi:\n*: Gurmukhi: {{tt|pa|ਮਾਰੂਥਲ}}, {{tt|pa|ਰੇਗਿਸਤਾਨ|m}}, {{tt+|pa|ਸਹਿਰਾ|m}}\n*: Shahmukhi: {{tt|pa|ریگِسْتان|m}}, {{tt|pa|صَحِرا|m}}\n* Quechua: {{tt|qu|ch'in pacha}}\n* Romanian: {{tt+|ro|deșert}}, {{tt+|ro|pustiu}}\n* Romansh: {{tt|rm|desert|m}}, {{tt|rm|desiert|m}}, {{tt|rm|dasiert|m}}\n* Russian: {{tt+|ru|пусты́ня|f}}\n* Samoan: {{tt|sm|toafa}}\n* Samogitian: {{tt|sgs|dīkīnė|f}}\n* Sanskrit: {{tt+|sa|मरुभूमि|f}}, {{tt+|sa|मरु|m}}, {{tt+|sa|वालुकाब्धि}}\n* Scottish Gaelic: {{tt|gd|fàsach|m|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{tt+|sh|пу́стиња|f}}\n*: Latin: {{tt+|sh|pústinja|f}}\n* Shona: {{tt|sn|gwenga}}\n* Shor: {{tt|cjs|шӧл}}\n* Sicilian: {{tt+|scn|disertu}}\n* Silesian: {{tt|szl|půstyńijo}}\n* Sinhalese: {{tt|si|කාන්තාර}}\n* Slovak: {{tt|sk|púšť|f}}\n* Slovene: {{tt+|sl|puščava|f}}, {{tt|sl|pustínja|f}}\n* Somali: {{tt|so|bataax|m}}\n* Sorbian:\n*: Upper Sorbian: {{tt|hsb|pusćina|f}}\n* Spanish: {{tt+|es|desierto|m}}\n*: Old Spanish: {{tt|osp|desierto|m}}, {{tt|osp|deserto|m}}, {{tt|osp|disierto|m}}\n* Sranan Tongo: {{t|srn|dreisabana}}\n* Swahili: {{tt+|sw|jangwa}}\n* Swedish: {{tt+|sv|öken|c}}\n* Tagalog: {{tt|tl|disyerto}}\n* Tajik: {{tt+|tg|биёбон}}, {{tt|tg|чӯл}}, {{tt+|tg|саҳро}}\n* Tamil: {{tt+|ta|பாலைவனம்}}\n* Tarantino: {{tt|roa-tar|deserte|m}}\n* Tatar: {{tt+|tt|чүл}}\n* Telugu: {{tt+|te|ఎడారి}}, {{tt+|te|మరుభూమి}}\n* Thai: {{tt+|th|ทะเลทราย}}\n* Tibetan: {{tt|bo|བྱེ་ཐང}}\n* Tocharian B: {{tt|txb|pälkiye}}\n* Tongan: {{t|to|lala}}\n* Tuareg: {{tt|tmh|tenere|f}}\n* Turkish: {{tt+|tr|çöl}}\n*: Ottoman Turkish: {{t|ota|چول|tr=çöl}}\n* Turkmen: {{tt|tk|çöl}}\n* Tuvan: {{tt|tyv|кум}}\n* Udmurt: {{t|udm|бушкыр}}, {{t|udm|такырму}}, {{t|udm|пустыня}}\n* Ugaritic: {{tt|uga|𐎎𐎄𐎁𐎗}}\n* Ukrainian: {{tt+|uk|пусте́ля|f}}, {{tt|uk|пусти́ня|f}}\n* Urdu: {{tt|ur|ریگِسْتان|m}}, {{tt|ur|صَحْرا|m}}, {{tt+|ur|دَشْت|m}}, {{tt|ur|بَیابان|m}}, {{tt|ur|بِیابان|m}}, {{tt|ur|وِیرانَہ|m}}, {{t|ur|مَرُوسْتَھل|m}}\n* Uyghur: {{tt|ug|چۆل}}, {{tt|ug|باياۋان}}\n* Uzbek: {{tt+|uz|choʻl}}, {{tt+|uz|sahro}}, {{tt+|uz|biyobon}}\n* Vietnamese: {{tt+|vi|sa mạc}} ({{tt|vi|沙漠}}), {{tt+|vi|hoang mạc}} ({{tt|vi|荒漠}})\n* Volapük: {{tt+|vo|däsärt}}\n* Võro: {{tt|vro|kõrbõ}}\n* Waray-Waray: {{tt|war|desyerto}}\n* Welsh: {{tt+|cy|anialwch}}, {{tt|cy|diffeithdir}}, {{tt+|cy|anialdir|m}}\n* Wolof: {{tt|wo|yay}}\n* Xhosa: {{tt|xh|intlango|c9|c10}}\n* Yakut: {{tt|sah|кумах куйаар}}\n* Yiddish: {{tt|yi|מדבר|m|tr=midber}}\n* Yoruba: {{tt|yo|aṣálẹ̀}}\n* Zulu: {{tt|zu|umqothu|c3|c4}}, {{tt|zu|ugwadule|c11|c10}}\n}}\n{{trans-bottom}}\n\n{{trans-top|figuratively: any barren place or situation}}{{multitrans|data=\n* German: {{t+|de|Wüste|f}}\n* Hungarian: {{tt+|hu|puszta}}, {{tt+|hu|pusztaság}}, {{tt+|hu|posvány}}\n}}\n{{trans-bottom}}\n\n====Adjective====\n{{en-adj|-}}\n\n# ''Usually of a place'': [[abandoned#Adjective|abandoned]], [[deserted#Adjective|deserted]], or [[uninhabited]].\n#: {{syn|en|forsaken|peopleless|vacant|Thesaurus:abandoned|Thesaurus:uninhabited}}\n#: {{ux|en|They were marooned on a '''desert''' island in the Pacific.}}\n#* {{RQ|en|KJV|MRK|6:31|passage=And he said vnto them, Come yee your selues apart into a '''desert''' place, and rest a while. For there were many comming and going, and they had no leisure so much as to eate.}}\n#* {{RQ|en|KJV|LUK|9:10|passage=He {{...}} went aside privately into a '''desert''' place.}}\n#* {{RQ:Dryden Virgil|chapter=The Eighth Book of the [[w:Aeneid|Æneis]]|page=441|lines=252–255|passage=See, from afar, yon Rock that mates the Sky, / About whoſe Feet ſuch Heaps of Rubbiſh lye: / Such indigeſted Ruin; bleak and bare, / How '''deſart''' now it ſtands, expos'd in Air!}}\n#* {{quote-book|en|year=1750|author=Thomas Gray|title=Elegy Written in a Country Churchyard|section=Stanza 14\n|passage=Full many a flower is born to blush unseen, / And waste its sweetness on the '''desert''' air.}}\n\n=====Translations=====\n{{trans-top|abandoned, deserted, or uninhabited}}{{multitrans|data=\n* Albanian: {{t+|sq|shkretuar}}\n* Bulgarian: {{tt+|bg|пуст}}, {{tt+|bg|пусти́нен}}\n* Catalan: {{tt+|ca|desert}}\n* French: {{tt+|fr|désert}}\n* Galician: {{tt+|gl|deserto}}, {{tt+|gl|ermo}}\n* German: {{tt+|de|wüst}}, {{t+|de|verlassen}}, {{t+|de|einsam}}\n* Hungarian: {{t+|hu|lakatlan}}, {{t+|hu|kietlen}}, {{t+|hu|elhagyatott}}, {{t+|hu|puszta}}\n* Italian: {{tt+|it|deserto}}\n* Middle English: {{tt|enm|desert}}\n* Polish: {{t+|pl|pustynny}}\n* Portuguese: {{tt+|pt|deserto}}\n* Russian: {{tt+|ru|пусто́й}}, {{tt+|ru|пусты́нный}}\n* Slovene: {{tt+|sl|samoten}}\n* Spanish: {{tt+|es|desierto}}\n* Swedish: {{t+|sv|öde}}\n* Turkish:\n*: Ottoman Turkish: {{t|ota|قیصیر|tr=kısır}}, {{t|ota|قیراچ|tr=kıraç}}, {{t|ota|چوراق|tr=çorak}} {{qualifier|barren, infertile}}\n}}\n* Wolaytta: {{t|wal|bazzuwa}}\n{{trans-bottom}}\n\n====References====\n{{reflist}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/desert",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "assert",
    "surface": "assert",
    "ipa": {
      "uk": "/əˈsɜːt/",
      "us": "/əˈsɝt/"
    },
    "pos": "v",
    "rootIds": [
      "ser"
    ],
    "cefr": "B2",
    "frequencyRank": 2500,
    "difficulty": 2,
    "gloss": "断言，声称；主张",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-（向、朝向）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把话接向某事"
      },
      {
        "form": "sert",
        "lemma": "sero / sertus",
        "type": "root",
        "lang": "latin",
        "coreImage": "连缀·串接"
      },
      {
        "form": "",
        "lemma": "-ere（第三变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "执行接上并确立的动作"
      }
    ],
    "morphemeGloss": "ad-(向、朝向) + sert-(serere 连缀、成行) + -ere(动词尾)：把自己的话接到某个主张上并确立下来 → 断言、声称、主张",
    "mnemonic": "辩论赛上选手把证据一条条排好，再把结论牢牢接在证据末端：“因此……”——把话“接上”并说死，就是 assert",
    "examples": [
      {
        "en": "The lawyer chose not to assert that the witness was lying until the evidence was examined.",
        "zh": "在证据接受审查之前，律师选择不断言证人在撒谎。"
      }
    ],
    "collocations": [
      "assert that",
      "assert one’s rights",
      "firmly assert"
    ],
    "synonyms": [
      "declare",
      "claim",
      "maintain",
      "contend"
    ],
    "antonyms": [
      "deny",
      "reject",
      "refute"
    ],
    "cognates": [
      "series",
      "desert",
      "insert",
      "dissertation"
    ],
    "irregularities": [
      "root-teaching-required：assert 是 sero/sertus「连缀·串接」根 B2 动词入口——ad-(向) + sert-(连缀、成行) + -ere(动词尾) 把“断言、主张”还原成“把自己的话接到某个主张上并确立”，学生由此抓住 ser- = 接上、成行，再进 series / desert / insert / dissertation 就有共同抓手。",
      "词源引文：cache 原文明写 assert 来自拉丁 assertus，即 asserō 的完成被动分词；asserō 由 ad- + serō「join, range in a row」构成，cache 根标记为 *ser- (bind)。",
      "术语边界：assert 强调“明确、坚定地主张”，不是普通 say；assert oneself 是“维护自己的权利或立场”，教学按“接上并确立”钩子讲。",
      "词频注记：frequencyRank 2500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'assert'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ser- (bind)}}\nFrom {{der|en|la|assertus}}, perfect passive participle of {{m|la|asserō||declare someone free or a slave by laying hands upon him; hence free from, protect, defend; lay claim to, assert, declare}}, from {{m|la|ad||to}} + {{m|la|serō||join, range in a row}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/assert",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "insert",
    "surface": "insert",
    "ipa": {
      "uk": "/ɪnˈsɜːt/",
      "us": "/ɪnˈsɝt/"
    },
    "pos": "v",
    "rootIds": [
      "ser"
    ],
    "cefr": "B2",
    "frequencyRank": 1600,
    "difficulty": 2,
    "gloss": "插入，嵌入；添加",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-（进入、向内）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把一件东西接进另一件里面"
      },
      {
        "form": "sert",
        "lemma": "sero / sertus",
        "type": "root",
        "lang": "latin",
        "coreImage": "连缀·串接"
      },
      {
        "form": "",
        "lemma": "-ere（第三变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "执行插入连缀的动作"
      }
    ],
    "morphemeGloss": "in-(进入、向内) + sert-(serere join, bind together 连缀、交织) + -ere(动词尾)：把某物接进另一物内部 → 插入、嵌入；把内容加进文本或结构 → 添加",
    "mnemonic": "读书时把一张书签插进书页之间，书签就接进了书的行列；写短信时在句中补一个日期，也是把信息 insert 进去",
    "examples": [
      {
        "en": "Use the slim card to insert the marked page without tearing the book.",
        "zh": "用这张薄卡片插入标记页，以免撕坏书页。"
      }
    ],
    "collocations": [
      "insert A into B",
      "insert a comment",
      "insert an image"
    ],
    "synonyms": [
      "put in",
      "embed",
      "introduce",
      "interpose"
    ],
    "antonyms": [
      "remove",
      "extract",
      "delete"
    ],
    "cognates": [
      "series",
      "desert",
      "assert",
      "dissertation"
    ],
    "irregularities": [
      "root-teaching-required：insert 是 sero/sertus「连缀·串接」根 B2 动词入口——in-(进入) + sert-(连缀、交织) + -ere(动词尾) 把“插入、嵌入”还原成“把一件东西接进另一件里面”，学生由此抓住 ser- = 连缀、编织，再进 series / desert / assert / dissertation 就有共同抓手。",
      "词源引文：cache 原文明写 insert 来自拉丁 insertus，即 inserō 的过去分词，由 in- + serō「join, bind together, connect, entwine, interweave」构成，最终来自原始印欧语 *ser-「to bind, put together, to line up」。",
      "术语边界：insert 是把对象接进现有结构，不是 replace（替换）；既可指物理插入，也可指文本、数据或图像的添加。",
      "词频注记：frequencyRank 1600 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'insert'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ser- (bind)}}\nFrom {{der|en|la|insertus}}, past participle of {{m|la|inserō}}, from {{affix|la|in-|serō|t2=join, bind together, connect, entwine, interweave|id1=in|nocat=1}}, ultimately from {{der|en|ine-pro|*ser-|t=to bind, put together, to line up|id=bind}}. Compare [[exsert]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/insert",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dissertation",
    "surface": "dissertation",
    "ipa": {
      "uk": "/ˌdɪsəˈteɪʃən/",
      "us": "/ˌdɪsɚˈteɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "ser"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 3,
    "gloss": "学位论文；长篇论述",
    "decomposition": [
      {
        "form": "dissert",
        "lemma": "sero / sertus",
        "type": "root",
        "lang": "latin",
        "coreImage": "连缀·串接"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（行为、过程、结果的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "把论点层层串接成的长篇成果"
      }
    ],
    "morphemeGloss": "dissert-(拉丁 disserere「讨论、铺陈、依次说明」的词干，cache 根标记 *ser- bind) + -ation(-ātiō 行为、结果名词尾)：把论点按顺序层层串接、铺陈出来的长篇成果 → 学位论文、长篇论述",
    "mnemonic": "博士生把问题、方法、证据、结论排成一条长链，每个章节接住前一章，最后把整条链交给答辩委员会——这条层层铺陈的长链就是 dissertation",
    "examples": [
      {
        "en": "Before defending her dissertation, the doctoral student revised the argument after her advisor’s feedback.",
        "zh": "在答辩学位论文之前，博士生根据导师的反馈修改了论证。"
      }
    ],
    "collocations": [
      "doctoral dissertation",
      "defend a dissertation",
      "write a dissertation"
    ],
    "synonyms": [
      "thesis",
      "treatise",
      "long academic essay"
    ],
    "antonyms": [
      "abstract",
      "summary",
      "oral remark"
    ],
    "cognates": [
      "series",
      "desert",
      "assert",
      "insert"
    ],
    "irregularities": [
      "root-teaching-required：dissertation 是 sero/sertus「连缀·串接」根 C1 名词入口——dissert-(把论点依次铺陈的词干) + -ation(行为、结果名词尾) 把“学位论文、长篇论述”还原成“层层串接出来的长篇成果”，学生由此抓住 ser- 的连缀、成行义，再进 series / desert / assert / insert 就有共同抓手。",
      "词源引文：cache 原文明写 dissertation 借自拉丁 dissertātiō，来自 dissertō；cache 根标记为 *ser- (bind)，本卡把 dissert- 作为 sero/sertus 的词干变体回指。",
      "术语边界：dissertation 是正式学术语，常指博士学位论文，也可泛指长篇论述；与 thesis、essay 相比更强调系统铺陈与研究贡献。",
      "词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dissertation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ser- (bind)}}\nFrom {{bor|en|la|dissertātiō}}, from {{m|la|dissertō}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dissertation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-society",
    "type": "meaning-mcq",
    "wordIds": [
      "society"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "society",
    "options": [
      "好交际的，合群的",
      "联系，联想；结交，合作",
      "分离，拆开；使脱离关系",
      "社会；社团，协会"
    ],
    "optionWordIds": [
      "sociable",
      "associate",
      "dissociate",
      "society"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-society",
    "type": "spell",
    "wordIds": [
      "society"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "社会；社团，协会",
    "rootHint": "soci = 同伴·结社",
    "accepted": [
      "society"
    ]
  },
  {
    "id": "cloze-soci-society",
    "type": "cloze",
    "wordIds": [
      "society"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The residents formed a voluntary ______ to preserve the old library and organize neighborhood events.",
    "requiredPos": "n",
    "correctWordId": "society",
    "options": [
      "dissociate",
      "sociable",
      "society",
      "associate"
    ]
  },
  {
    "id": "mcq-social",
    "type": "meaning-mcq",
    "wordIds": [
      "social"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "social",
    "options": [
      "联系，联想；结交，合作",
      "社会的；社交的",
      "分离，拆开；使脱离关系",
      "好交际的，合群的"
    ],
    "optionWordIds": [
      "associate",
      "social",
      "dissociate",
      "sociable"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-social",
    "type": "spell",
    "wordIds": [
      "social"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "社会的；社交的",
    "rootHint": "soci = 同伴·结社",
    "accepted": [
      "social"
    ]
  },
  {
    "id": "cloze-soci-social",
    "type": "cloze",
    "wordIds": [
      "social"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new employee was friendly but needed to improve her ______ skills during team meetings.",
    "requiredPos": "adj",
    "correctWordId": "social",
    "options": [
      "associate",
      "social",
      "dissociate",
      "society"
    ]
  },
  {
    "id": "mcq-associate",
    "type": "meaning-mcq",
    "wordIds": [
      "associate"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "associate",
    "options": [
      "好交际的，合群的",
      "联系，联想；结交，合作",
      "分离，拆开；使脱离关系",
      "社会；社团，协会"
    ],
    "optionWordIds": [
      "sociable",
      "associate",
      "dissociate",
      "society"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-associate",
    "type": "spell",
    "wordIds": [
      "associate"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "联系，联想；结交，合作",
    "rootHint": "soci = 同伴·结社",
    "accepted": [
      "associate"
    ]
  },
  {
    "id": "cloze-soci-associate",
    "type": "cloze",
    "wordIds": [
      "associate"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She helped ______ the charity with the university’s environmental club.",
    "requiredPos": "v",
    "correctWordId": "associate",
    "options": [
      "sociable",
      "associate",
      "society",
      "social"
    ]
  },
  {
    "id": "mcq-sociable",
    "type": "meaning-mcq",
    "wordIds": [
      "sociable"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sociable",
    "options": [
      "联系，联想；结交，合作",
      "好交际的，合群的",
      "分离，拆开；使脱离关系",
      "社会；社团，协会"
    ],
    "optionWordIds": [
      "associate",
      "sociable",
      "dissociate",
      "society"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-sociable",
    "type": "spell",
    "wordIds": [
      "sociable"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "好交际的，合群的",
    "rootHint": "soci = 同伴·结社",
    "accepted": [
      "sociable"
    ]
  },
  {
    "id": "cloze-soci-sociable",
    "type": "cloze",
    "wordIds": [
      "sociable"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Our host was so ______ that she introduced every guest to someone with a shared interest.",
    "requiredPos": "adj",
    "correctWordId": "sociable",
    "options": [
      "associate",
      "sociable",
      "society",
      "dissociate"
    ]
  },
  {
    "id": "mcq-dissociate",
    "type": "meaning-mcq",
    "wordIds": [
      "dissociate"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dissociate",
    "options": [
      "分离，拆开；使脱离关系",
      "社会的；社交的",
      "好交际的，合群的",
      "联系，联想；结交，合作"
    ],
    "optionWordIds": [
      "dissociate",
      "social",
      "sociable",
      "associate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-dissociate",
    "type": "spell",
    "wordIds": [
      "dissociate"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "分离，拆开；使脱离关系",
    "rootHint": "soci = 同伴·结社",
    "accepted": [
      "dissociate"
    ]
  },
  {
    "id": "cloze-soci-dissociate",
    "type": "cloze",
    "wordIds": [
      "dissociate"
    ],
    "rootIds": [
      "soci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The study tried to ______ memory accuracy from a witness’s confidence in the courtroom.",
    "requiredPos": "v",
    "correctWordId": "dissociate",
    "options": [
      "social",
      "sociable",
      "society",
      "dissociate"
    ]
  },
  {
    "id": "mm-soci",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "soci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soci' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "soci",
    "options": [
      "同伴·结社",
      "按压",
      "肾脏",
      "滑落·失足"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-corner",
    "type": "meaning-mcq",
    "wordIds": [
      "corner"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "corner",
    "options": [
      "摩羯座；摩羯宫",
      "角膜",
      "角落；街角，拐角",
      "丰饶之角；富足的象征"
    ],
    "optionWordIds": [
      "capricorn",
      "cornea",
      "corner",
      "cornucopia"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-corner",
    "type": "spell",
    "wordIds": [
      "corner"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "角落；街角，拐角",
    "rootHint": "corn = 牛角·号角",
    "accepted": [
      "corner"
    ]
  },
  {
    "id": "cloze-corn-corner",
    "type": "cloze",
    "wordIds": [
      "corner"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the accident, the bus stopped at the street ______ and blocked traffic.",
    "requiredPos": "n",
    "correctWordId": "corner",
    "options": [
      "corner",
      "digest",
      "hydraulic",
      "emigrate"
    ]
  },
  {
    "id": "mcq-unicorn",
    "type": "meaning-mcq",
    "wordIds": [
      "unicorn"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "unicorn",
    "options": [
      "角落；街角，拐角",
      "摩羯座；摩羯宫",
      "独角兽",
      "角膜"
    ],
    "optionWordIds": [
      "corner",
      "capricorn",
      "unicorn",
      "cornea"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-unicorn",
    "type": "spell",
    "wordIds": [
      "unicorn"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "独角兽",
    "rootHint": "corn = 牛角·号角",
    "accepted": [
      "unicorn"
    ]
  },
  {
    "id": "cloze-corn-unicorn",
    "type": "cloze",
    "wordIds": [
      "unicorn"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the children’s play, a child wearing a paper horn played the mythical ______.",
    "requiredPos": "n",
    "correctWordId": "unicorn",
    "options": [
      "unicorn",
      "turbid",
      "rheumatic",
      "miscellaneous"
    ]
  },
  {
    "id": "mcq-cornea",
    "type": "meaning-mcq",
    "wordIds": [
      "cornea"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cornea",
    "options": [
      "摩羯座；摩羯宫",
      "角落；街角，拐角",
      "角膜",
      "独角兽"
    ],
    "optionWordIds": [
      "capricorn",
      "corner",
      "cornea",
      "unicorn"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-cornea",
    "type": "spell",
    "wordIds": [
      "cornea"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "角膜",
    "rootHint": "corn = 牛角·号角",
    "accepted": [
      "cornea"
    ]
  },
  {
    "id": "cloze-corn-cornea",
    "type": "cloze",
    "wordIds": [
      "cornea"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The eye doctor explained that a small cut had damaged the ______ covering the front of the eyeball.",
    "requiredPos": "n",
    "correctWordId": "cornea",
    "options": [
      "cornea",
      "stellar",
      "cryptic",
      "contradict"
    ]
  },
  {
    "id": "mcq-cornucopia",
    "type": "meaning-mcq",
    "wordIds": [
      "cornucopia"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cornucopia",
    "options": [
      "角落；街角，拐角",
      "角膜",
      "丰饶之角；富足的象征",
      "摩羯座；摩羯宫"
    ],
    "optionWordIds": [
      "corner",
      "cornea",
      "cornucopia",
      "capricorn"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-cornucopia",
    "type": "spell",
    "wordIds": [
      "cornucopia"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "丰饶之角；富足的象征",
    "rootHint": "corn = 牛角·号角",
    "accepted": [
      "cornucopia"
    ]
  },
  {
    "id": "cloze-corn-cornucopia",
    "type": "cloze",
    "wordIds": [
      "cornucopia"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "At the harvest festival, the table’s ______ spilled over with fruit, bread, and flowers.",
    "requiredPos": "n",
    "correctWordId": "cornucopia",
    "options": [
      "contrite",
      "levitate",
      "cornucopia",
      "export"
    ]
  },
  {
    "id": "mcq-capricorn",
    "type": "meaning-mcq",
    "wordIds": [
      "capricorn"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "Capricorn",
    "options": [
      "丰饶之角；富足的象征",
      "独角兽",
      "角膜",
      "摩羯座；摩羯宫"
    ],
    "optionWordIds": [
      "cornucopia",
      "unicorn",
      "cornea",
      "capricorn"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-capricorn",
    "type": "spell",
    "wordIds": [
      "capricorn"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "摩羯座；摩羯宫",
    "rootHint": "corn = 牛角·号角",
    "accepted": [
      "Capricorn"
    ]
  },
  {
    "id": "cloze-corn-capricorn",
    "type": "cloze",
    "wordIds": [
      "capricorn"
    ],
    "rootIds": [
      "corn"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "My sister, born in late January, proudly says her star sign is ______.",
    "requiredPos": "n",
    "correctWordId": "capricorn",
    "options": [
      "sclerotic",
      "capricorn",
      "disperse",
      "schizophrenic"
    ]
  },
  {
    "id": "mm-corn",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "corn"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'corn' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "corn",
    "options": [
      "引导·带领",
      "牛角·号角",
      "重来·反复",
      "举起·减轻"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-distich",
    "type": "meaning-mcq",
    "wordIds": [
      "distich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "distich",
    "options": [
      "半行诗；诗行的一半",
      "两列的，二列的（植物叶序）",
      "对句；两行诗",
      "对白交锋；轮唱式对答"
    ],
    "optionWordIds": [
      "hemistich",
      "distichous",
      "distich",
      "stichomythia"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-distich",
    "type": "spell",
    "wordIds": [
      "distich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "对句；两行诗",
    "rootHint": "stich = 行列·诗行",
    "accepted": [
      "distich"
    ]
  },
  {
    "id": "cloze-stich-distich",
    "type": "cloze",
    "wordIds": [
      "distich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The editor praised the couplet’s balanced rhythm, calling the two-line unit a ______.",
    "requiredPos": "n",
    "correctWordId": "distich",
    "options": [
      "rehabilitate",
      "distichous",
      "prescient",
      "distich"
    ]
  },
  {
    "id": "mcq-monostich",
    "type": "meaning-mcq",
    "wordIds": [
      "monostich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "monostich",
    "options": [
      "对白交锋；轮唱式对答",
      "对句；两行诗",
      "单行诗；独行诗",
      "两列的，二列的（植物叶序）"
    ],
    "optionWordIds": [
      "stichomythia",
      "distich",
      "monostich",
      "distichous"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-monostich",
    "type": "spell",
    "wordIds": [
      "monostich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "单行诗；独行诗",
    "rootHint": "stich = 行列·诗行",
    "accepted": [
      "monostich"
    ]
  },
  {
    "id": "cloze-stich-monostich",
    "type": "cloze",
    "wordIds": [
      "monostich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For the poetry contest, she composed a complete ______ in a single line rather than a stanza.",
    "requiredPos": "n",
    "correctWordId": "monostich",
    "options": [
      "distichous",
      "adjacent",
      "monostich",
      "credulous"
    ]
  },
  {
    "id": "mcq-hemistich",
    "type": "meaning-mcq",
    "wordIds": [
      "hemistich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hemistich",
    "options": [
      "半行诗；诗行的一半",
      "单行诗；独行诗",
      "两列的，二列的（植物叶序）",
      "对句；两行诗"
    ],
    "optionWordIds": [
      "hemistich",
      "monostich",
      "distichous",
      "distich"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-hemistich",
    "type": "spell",
    "wordIds": [
      "hemistich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "半行诗；诗行的一半",
    "rootHint": "stich = 行列·诗行",
    "accepted": [
      "hemistich"
    ]
  },
  {
    "id": "cloze-stich-hemistich",
    "type": "cloze",
    "wordIds": [
      "hemistich"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the ancient verse was divided for scanning, only the first ______ was preserved in the manuscript.",
    "requiredPos": "n",
    "correctWordId": "hemistich",
    "options": [
      "innovative",
      "impede",
      "distichous",
      "hemistich"
    ]
  },
  {
    "id": "mcq-stichomythia",
    "type": "meaning-mcq",
    "wordIds": [
      "stichomythia"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stichomythia",
    "options": [
      "对句；两行诗",
      "两列的，二列的（植物叶序）",
      "对白交锋；轮唱式对答",
      "单行诗；独行诗"
    ],
    "optionWordIds": [
      "distich",
      "distichous",
      "stichomythia",
      "monostich"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-stichomythia",
    "type": "spell",
    "wordIds": [
      "stichomythia"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "对白交锋；轮唱式对答",
    "rootHint": "stich = 行列·诗行",
    "accepted": [
      "stichomythia"
    ]
  },
  {
    "id": "cloze-stich-stichomythia",
    "type": "cloze",
    "wordIds": [
      "stichomythia"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The playwright intensified the courtroom scene with rapid back-and-forth replies, a technique known as ______.",
    "requiredPos": "n",
    "correctWordId": "stichomythia",
    "options": [
      "prejudicial",
      "stichomythia",
      "distichous",
      "programmatic"
    ]
  },
  {
    "id": "mcq-distichous",
    "type": "meaning-mcq",
    "wordIds": [
      "distichous"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "distichous",
    "options": [
      "两列的，二列的（植物叶序）",
      "对句；两行诗",
      "单行诗；独行诗",
      "对白交锋；轮唱式对答"
    ],
    "optionWordIds": [
      "distichous",
      "distich",
      "monostich",
      "stichomythia"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-distichous",
    "type": "spell",
    "wordIds": [
      "distichous"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "两列的，二列的（植物叶序）",
    "rootHint": "stich = 行列·诗行",
    "accepted": [
      "distichous"
    ]
  },
  {
    "id": "cloze-stich-distichous",
    "type": "cloze",
    "wordIds": [
      "distichous"
    ],
    "rootIds": [
      "stich"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The leaves were clearly ______, with one blade on each side of the stem.",
    "requiredPos": "adj",
    "correctWordId": "distichous",
    "options": [
      "distich",
      "hemistich",
      "monostich",
      "distichous"
    ]
  },
  {
    "id": "mm-stich",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "stich"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stich' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stich",
    "options": [
      "雕刻·刻符",
      "肾脏",
      "建造·堆叠",
      "行列·诗行"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-seminate",
    "type": "meaning-mcq",
    "wordIds": [
      "seminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "seminate",
    "options": [
      "神学院；培训机构",
      "播种；传播",
      "有深远影响的；种子的",
      "传播，散布"
    ],
    "optionWordIds": [
      "seminary",
      "seminate",
      "seminal",
      "disseminate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-seminate",
    "type": "spell",
    "wordIds": [
      "seminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "播种；传播",
    "rootHint": "ser-sow = 播种·植栽",
    "accepted": [
      "seminate"
    ]
  },
  {
    "id": "cloze-ser-sow-seminate",
    "type": "cloze",
    "wordIds": [
      "seminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The gardener used a small hand tool to ______ the tomato seeds in evenly spaced furrows.",
    "requiredPos": "v",
    "correctWordId": "seminate",
    "options": [
      "carnival",
      "seminal",
      "seminate",
      "seminary"
    ]
  },
  {
    "id": "mcq-disseminate",
    "type": "meaning-mcq",
    "wordIds": [
      "disseminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "disseminate",
    "options": [
      "授精；植入种子",
      "播种；传播",
      "神学院；培训机构",
      "传播，散布"
    ],
    "optionWordIds": [
      "inseminate",
      "seminate",
      "seminary",
      "disseminate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-disseminate",
    "type": "spell",
    "wordIds": [
      "disseminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "传播，散布",
    "rootHint": "ser-sow = 播种·植栽",
    "accepted": [
      "disseminate"
    ]
  },
  {
    "id": "cloze-ser-sow-disseminate",
    "type": "cloze",
    "wordIds": [
      "disseminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The health agency worked to ______ the new safety guidelines across rural clinics.",
    "requiredPos": "v",
    "correctWordId": "disseminate",
    "options": [
      "apterous",
      "disseminate",
      "seminal",
      "seminary"
    ]
  },
  {
    "id": "mcq-inseminate",
    "type": "meaning-mcq",
    "wordIds": [
      "inseminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "inseminate",
    "options": [
      "授精；植入种子",
      "有深远影响的；种子的",
      "神学院；培训机构",
      "播种；传播"
    ],
    "optionWordIds": [
      "inseminate",
      "seminal",
      "seminary",
      "seminate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-inseminate",
    "type": "spell",
    "wordIds": [
      "inseminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "授精；植入种子",
    "rootHint": "ser-sow = 播种·植栽",
    "accepted": [
      "inseminate"
    ]
  },
  {
    "id": "cloze-ser-sow-inseminate",
    "type": "cloze",
    "wordIds": [
      "inseminate"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The veterinarian carefully ______ the mare after examining her reproductive cycle.",
    "requiredPos": "v",
    "correctWordId": "inseminate",
    "options": [
      "seminary",
      "inseminate",
      "lithography",
      "seminal"
    ]
  },
  {
    "id": "mcq-seminary",
    "type": "meaning-mcq",
    "wordIds": [
      "seminary"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "seminary",
    "options": [
      "播种；传播",
      "神学院；培训机构",
      "有深远影响的；种子的",
      "传播，散布"
    ],
    "optionWordIds": [
      "seminate",
      "seminary",
      "seminal",
      "disseminate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-seminary",
    "type": "spell",
    "wordIds": [
      "seminary"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "神学院；培训机构",
    "rootHint": "ser-sow = 播种·植栽",
    "accepted": [
      "seminary"
    ]
  },
  {
    "id": "cloze-ser-sow-seminary",
    "type": "cloze",
    "wordIds": [
      "seminary"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He enrolled at a ______ to study theology and train for parish ministry.",
    "requiredPos": "n",
    "correctWordId": "seminary",
    "options": [
      "inseminate",
      "disseminate",
      "seminary",
      "seminal"
    ]
  },
  {
    "id": "mcq-seminal",
    "type": "meaning-mcq",
    "wordIds": [
      "seminal"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "seminal",
    "options": [
      "有深远影响的；种子的",
      "授精；植入种子",
      "神学院；培训机构",
      "传播，散布"
    ],
    "optionWordIds": [
      "seminal",
      "inseminate",
      "seminary",
      "disseminate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-seminal",
    "type": "spell",
    "wordIds": [
      "seminal"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "有深远影响的；种子的",
    "rootHint": "ser-sow = 播种·植栽",
    "accepted": [
      "seminal"
    ]
  },
  {
    "id": "cloze-ser-sow-seminal",
    "type": "cloze",
    "wordIds": [
      "seminal"
    ],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The professor called the article a ______ work because later researchers built directly on its theory.",
    "requiredPos": "adj",
    "correctWordId": "seminal",
    "options": [
      "seminate",
      "seminal",
      "seminary",
      "disseminate"
    ]
  },
  {
    "id": "mm-ser-sow",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ser-sow"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser-sow' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ser-sow",
    "options": [
      "父亲·祖先",
      "播种·植栽",
      "沉重·负重",
      "破裂"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-series",
    "type": "meaning-mcq",
    "wordIds": [
      "series"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "series",
    "options": [
      "沙漠；荒原",
      "一系列；系列",
      "学位论文；长篇论述",
      "断言，声称；主张"
    ],
    "optionWordIds": [
      "desert",
      "series",
      "dissertation",
      "assert"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-series",
    "type": "spell",
    "wordIds": [
      "series"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "一系列；系列",
    "rootHint": "ser = 连缀·串接",
    "accepted": [
      "series"
    ]
  },
  {
    "id": "cloze-ser-series",
    "type": "cloze",
    "wordIds": [
      "series"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The museum arranged the fossils in a ______ from oldest to newest so visitors could follow evolutionary change.",
    "requiredPos": "n",
    "correctWordId": "series",
    "options": [
      "assert",
      "series",
      "contrite",
      "insert"
    ]
  },
  {
    "id": "mcq-desert",
    "type": "meaning-mcq",
    "wordIds": [
      "desert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "desert",
    "options": [
      "一系列；系列",
      "断言，声称；主张",
      "沙漠；荒原",
      "插入，嵌入；添加"
    ],
    "optionWordIds": [
      "series",
      "assert",
      "desert",
      "insert"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-desert",
    "type": "spell",
    "wordIds": [
      "desert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "沙漠；荒原",
    "rootHint": "ser = 连缀·串接",
    "accepted": [
      "desert"
    ]
  },
  {
    "id": "cloze-ser-desert",
    "type": "cloze",
    "wordIds": [
      "desert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After days of travel, the explorers finally reached a sandy ______ with no water or vegetation.",
    "requiredPos": "n",
    "correctWordId": "desert",
    "options": [
      "desert",
      "insert",
      "assimilate",
      "assert"
    ]
  },
  {
    "id": "mcq-assert",
    "type": "meaning-mcq",
    "wordIds": [
      "assert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "assert",
    "options": [
      "插入，嵌入；添加",
      "断言，声称；主张",
      "学位论文；长篇论述",
      "一系列；系列"
    ],
    "optionWordIds": [
      "insert",
      "assert",
      "dissertation",
      "series"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-assert",
    "type": "spell",
    "wordIds": [
      "assert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "断言，声称；主张",
    "rootHint": "ser = 连缀·串接",
    "accepted": [
      "assert"
    ]
  },
  {
    "id": "cloze-ser-assert",
    "type": "cloze",
    "wordIds": [
      "assert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lawyer chose not to ______ that the witness was lying until the evidence was examined.",
    "requiredPos": "v",
    "correctWordId": "assert",
    "options": [
      "series",
      "assert",
      "desert",
      "dissertation"
    ]
  },
  {
    "id": "mcq-insert",
    "type": "meaning-mcq",
    "wordIds": [
      "insert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "insert",
    "options": [
      "插入，嵌入；添加",
      "学位论文；长篇论述",
      "一系列；系列",
      "沙漠；荒原"
    ],
    "optionWordIds": [
      "insert",
      "dissertation",
      "series",
      "desert"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-insert",
    "type": "spell",
    "wordIds": [
      "insert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "插入，嵌入；添加",
    "rootHint": "ser = 连缀·串接",
    "accepted": [
      "insert"
    ]
  },
  {
    "id": "cloze-ser-insert",
    "type": "cloze",
    "wordIds": [
      "insert"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Use the slim card to ______ the marked page without tearing the book.",
    "requiredPos": "v",
    "correctWordId": "insert",
    "options": [
      "desert",
      "dissertation",
      "insert",
      "series"
    ]
  },
  {
    "id": "mcq-dissertation",
    "type": "meaning-mcq",
    "wordIds": [
      "dissertation"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dissertation",
    "options": [
      "断言，声称；主张",
      "学位论文；长篇论述",
      "插入，嵌入；添加",
      "沙漠；荒原"
    ],
    "optionWordIds": [
      "assert",
      "dissertation",
      "insert",
      "desert"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-dissertation",
    "type": "spell",
    "wordIds": [
      "dissertation"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "学位论文；长篇论述",
    "rootHint": "ser = 连缀·串接",
    "accepted": [
      "dissertation"
    ]
  },
  {
    "id": "cloze-ser-dissertation",
    "type": "cloze",
    "wordIds": [
      "dissertation"
    ],
    "rootIds": [
      "ser"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before defending her ______, the doctoral student revised the argument after her advisor’s feedback.",
    "requiredPos": "n",
    "correctWordId": "dissertation",
    "options": [
      "assert",
      "dissertation",
      "insert",
      "absorb"
    ]
  },
  {
    "id": "mm-ser",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ser"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ser' group-46"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ser",
    "options": [
      "青春·少年",
      "隐藏·秘密",
      "光·照亮",
      "连缀·串接"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-soci-society",
    "translation": "居民们成立了一个志愿社团来保护旧图书馆并组织社区活动。",
    "explanation": "formed a voluntary ______ 与 to preserve … and organize … 要求填入一个有章程、能开展公共活动的组织名称；societ-(同伴共同体) + -y(群体名词尾) 即“社团、协会”，故选 society；social 是形容词、不能作 a voluntary 后的中心语，associate / sociable 是动词或形容词，dissociate 是“拆开关系”的动词，均不能被 formed a … to 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-soci-social",
    "translation": "新员工很友好，但需要在团队会议中提高自己的社交技能。",
    "explanation": "improve her ______ skills 要求填入修饰 skills 的形容词，team meetings 给出“与人交往”的场景；social skills 是固定搭配，social-(与同伴关系有关的) 即“社交的”，故选 social；society 是名词、sociable 虽是形容词但通常描述人“好交际的”，associate / dissociate 是动词，词性或语义均不匹配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-soci-associate",
    "translation": "她帮助把这个慈善机构与大学的环保社团联系起来。",
    "explanation": "helped ______ the charity with the environmental club 要求填入能带 A with B 的动词，语境是把两个组织接上；ad-(与) + soci-(结伴、联结) + -ate(动词尾) 即“联系、结交”，故选 associate；society / social / sociable 不能作此动词，dissociate 虽可带 from、但语义是“拆开”，与 with 的联结方向相反。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-soci-sociable",
    "translation": "我们的主人十分好交际，她把每一位客人都介绍给有共同兴趣的人。",
    "explanation": "Our host was so ______ 中空位位于系动词后作表语，描述主人的性格；sociab-(易结伴) + -le(易于…) 即“好交际的、合群的”，故选 sociable；social 虽可作表语但更常修饰技能、生活或制度，society 是名词，associate / dissociate 是动词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-soci-dissociate",
    "translation": "这项研究试图在法庭语境中把记忆准确性与证人的自信程度区分开来。",
    "explanation": "tried to ______ memory accuracy from a witness’s confidence 要求填入可接 A from B 的动词，语义是把两个变量拆开；dis-(分开) + soci-(联结) + -ate(动词尾) 即“分离、使脱离关系”，故选 dissociate；associate 接 with 表联结、方向相反，society / social / sociable 是名词或形容词，不能作 to 后的动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-corn-corner",
    "translation": "事故发生后，公交车停在街角，挡住了交通。",
    "explanation": "at the street ______ 与 blocked traffic 要求填入街道上的地点名词；corn-(角、凸出尖端) + -er(地点名词尾) 即“街角、拐角”，故选 corner；unicorn / cornea / cornucopia / Capricorn 都不是街道位置，且词性或语义无法与 at the street 搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-corn-unicorn",
    "translation": "在儿童剧中，一个戴着纸制独角的孩子扮演了神话中的独角兽。",
    "explanation": "a child wearing a paper horn 与 the mythical ______ 锁定“长一只角的神话生物”；uni-(一) + corn-(角) 即“独角兽”，故选 unicorn；corner 是地点，cornea 是眼部组织，cornucopia 是丰饶之角，Capricorn 是星座，均不能被 wearing a paper horn 与 mythical 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-corn-cornea",
    "translation": "眼科医生解释说，一道小伤口损伤了眼球透明的外层覆盖物。",
    "explanation": "the clear outer covering of the eyeball 是解剖位置线索，damaged 说明它是一层可受伤的组织；corn-(角质) + -ea(组织名词尾) 即“角膜”，故选 cornea；corner 是地点，unicorn 是神话生物，cornucopia 是丰饶之角，Capricorn 是星座，均不符合眼球结构。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-corn-cornucopia",
    "translation": "丰收节上，桌上的丰饶之角装满了水果、面包和鲜花。",
    "explanation": "the table’s ______ spilled over with fruit, bread, and flowers 要求填入一个能盛放大量食物的容器或象征物；corn-(角) + copia(丰饶) 即“丰饶之角”，故选 cornucopia；corner 不能装食物，unicorn / Capricorn 是生物或星座，cornea 是组织，均无法与 spilled over with 搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-corn-capricorn",
    "translation": "我姐姐生于一月下旬，她自豪地说自己的星座是摩羯座。",
    "explanation": "born in late January 与 her star sign is ______ 要求填入对应一月下旬的星座名；capri-(山羊) + corn-(角) 即“摩羯座”，故选 Capricorn；corner / unicorn / cornea / cornucopia 都不是星象名称，不能作 star sign 的表语。本题 wordId 按规则写小写 capricorn，surface 在词卡中保留台账大写。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-stich-distich",
    "translation": "编辑称赞这副对句节奏匀称，称这个两行单位为对句。",
    "explanation": "the two-line unit 与 calling … a ______ 要求填入两行诗体的名称；di-(二) + stich-(行) 即“对句、两行诗”，故选 distich；monostich 是单行诗、hemistich 是半行、stichomythia 是戏剧对答技巧、distichous 是形容词“两列的”，均不能作 a 后的两行诗名称。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-stich-monostich",
    "translation": "为了参加诗歌比赛，她用一行而不是一个诗节写成了一首完整的单行诗。",
    "explanation": "in a single line rather than a stanza 直接给出“一行、非诗节”的结构线索；mono-(单独) + stich-(行) 即“单行诗”，故选 monostich；distich 是两行诗、hemistich 是半行、stichomythia 是戏剧术语、distichous 是形容词，均与 single line 的数量冲突。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-stich-hemistich",
    "translation": "当这首古诗被切分以供吟诵分析时，手稿中只保存了前半行。",
    "explanation": "divided for scanning 与 only the first ______ 要求填入被切分后的一半诗行；hemi-(一半) + stich-(行) 即“半行诗、诗行的一半”，故选 hemistich；distich 是两行整体、monostich 是单行整体、stichomythia 是对答技巧、distichous 是形容词，均不表示“一半”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-stich-stichomythia",
    "translation": "剧作家用快速你来我往的答句强化了法庭场景，这种技巧被称为对白交锋。",
    "explanation": "rapid back-and-forth replies 与 a technique known as ______ 要求填入一种戏剧对答技巧；stich-(一行台词) + mythia(对白) 即“对白交锋”，故选 stichomythia；distich / monostich / hemistich 是诗体单位，distichous 是植物学形容词，均不能被 a technique 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-stich-distichous",
    "translation": "这些叶子明显呈两列排列，茎的两侧各有一片。",
    "explanation": "one blade on each side of the stem 给出“两侧各一、成两列”的叶序线索，were clearly ______ 要求形容词；di-(两) + stich-(列) + -ous(具有…性质的) 即“两列的”，故选 distichous；distich / monostich / hemistich / stichomythia 都是名词，不能作 were 后的表语形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-sow-seminate",
    "translation": "园丁用一把小手工具把番茄种子播进间距均匀的浅沟里。",
    "explanation": "to ______ the tomato seeds in evenly spaced furrows 要求填入“把种子放入土中”的动词；semin-(种子、播种) + -ate(动词尾) 即“播种”，故选 seminate；disseminate 强调向四方传播、inseminate 强调送入内部授精，seminary 是名词，seminal 是形容词，均不能作 seeds 的直接动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-sow-disseminate",
    "translation": "卫生部门努力把新的安全指南传播到各地农村诊所。",
    "explanation": "to ______ the new safety guidelines across rural clinics 要求填入能带 information 类宾语、并有 across 范围的动词；dis-(向各方) + semin-(播种) + -ate(动词尾) 即“传播、散布”，故选 disseminate；seminate 主要接 seeds、inseminate 接生物体内授精，seminary 是名词，seminal 是形容词，均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-sow-inseminate",
    "translation": "兽医在检查母马的生殖周期后，谨慎地为其进行了人工授精。",
    "explanation": "The veterinarian … the mare after examining her reproductive cycle 要求填入与动物繁殖有关的动词；in-(进入) + semin-(种子、播种) + -ate(动词尾) 即“授精、植入种子”，故选 inseminate；seminate 是把种子撒入土中、disseminate 是向各方传播信息，seminary 是名词，seminal 是形容词，均不匹配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-sow-seminary",
    "translation": "他进入一所神学院学习神学，并为教区牧职接受训练。",
    "explanation": "enrolled at a ______ to study theology 与 train for parish ministry 要求填入培养神职人员的机构名词；semin-(种子、苗床) + -ary(培育场所) 即“神学院”，故选 seminary；seminate / disseminate / inseminate 是动词，seminal 是形容词，均不能作 enrolled at 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-sow-seminal",
    "translation": "教授称这篇文章是开创性著作，因为后来的研究者直接在其理论基础上展开研究。",
    "explanation": "a ______ work 与 later researchers built directly on its theory 要求填入能修饰 work、表示“孕育后续研究”的形容词；semin-(种子) + -al(与…有关的) 即“有深远影响的、开创性的”，故选 seminal；seminate / disseminate / inseminate 是动词，seminary 是名词，词性或语义均不匹配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-series",
    "translation": "博物馆把化石按由古到新的顺序排成系列，让参观者能追踪演化变化。",
    "explanation": "arranged the fossils in a ______ from oldest to newest 要求填入由顺序连接起来的一组事物；series 直接来自拉丁 seriēs「连缀、成行」，即“一系列、系列”，故选 series；desert 是荒地，assert 是动词，insert 是动词，dissertation 是单篇长论文，均不能作 in a 后表示顺序集合的名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-desert",
    "translation": "经过数日跋涉，探险者终于抵达一片没有水和植被的沙质沙漠。",
    "explanation": "a sandy ______ with no water or vegetation 要求填入干旱、贫瘠的地理区域名词；de-(解除连缀) + sert-(连缀分词词干) 即“被放弃后的荒芜之地”，故选 desert；series 是一系列事物，assert / insert 是动词，dissertation 是学术论文，词性与语义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-assert",
    "translation": "在证据接受审查之前，律师选择不断言证人在撒谎。",
    "explanation": "chose not to ______ that the witness was lying 要求填入可接 that 从句的动词，until the evidence was examined 表示证据尚未确定；ad-(向) + sert-(接上、成行) 即“断言、主张”，故选 assert；series / desert / dissertation 是名词，insert 虽是动词但不能接 that 从句表达“声称”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-insert",
    "translation": "用这张薄卡片插入标记页，以免撕坏书页。",
    "explanation": "Use the slim card to ______ the marked page without tearing the book 要求填入“把卡片送进书页之间”的动词；in-(进入) + sert-(连缀、交织) 即“插入、嵌入”，故选 insert；series / desert / dissertation 是名词，assert 是“断言、主张”，语义与 to the marked page 不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "questionId": "cloze-ser-dissertation",
    "translation": "在答辩学位论文之前，博士生根据导师的反馈修改了论证。",
    "explanation": "Before defending her ______ 与 the doctoral student … her advisor’s feedback 要求填入需要答辩、由博士生撰写的长篇学术成果；dissert-(依次铺陈、串接论点) + -ation(结果名词尾) 即“学位论文、长篇论述”，故选 dissertation；series 是一系列事物，desert 是荒地，assert / insert 是动词，均不能被 defending her 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "soci",
    "senses": [
      {
        "sense": "同伴结成共同体",
        "gloss": "socius 同伴、盟友 → societ- 社会、社团",
        "hook": "邻居开会共同请保安、修花园，把陌生人结成共同体",
        "words": [
          "society"
        ]
      },
      {
        "sense": "同伴关系的属性",
        "gloss": "social 社会的、社交的；sociable 好交际的",
        "hook": "午餐时主动问别人周末安排，练习社交技能",
        "words": [
          "social",
          "sociable"
        ]
      },
      {
        "sense": "把关系接上或拆开",
        "gloss": "associate 联系、结交；dissociate 分离、脱离",
        "hook": "侦探把气味与童年联系起来，研究员再把相关与因果拆开",
        "words": [
          "associate",
          "dissociate"
        ]
      }
    ],
    "memoryHook": "socius「同伴·结社」：同伴结成共同体是 society，关系属性是 social，人本身好交际是 sociable，把两点接上是 associate，把关系拆开是 dissociate——五词围绕“同伴如何聚散”展开。",
    "analogies": [
      "associate 与 dissociate 是 soci- 的正反动作：前者 ad-「与」把人或概念接上，后者 dis-「分开」把关系拆开。",
      "social 与 sociable 都是形容词，但 social 修饰关系、制度、技能，sociable 描述人的性格倾向。",
      "society 既可指宏观社会，也可指具体社团；教学按共同体规模区分，不另立词根。",
      "soci- 与已落盘的 socialize / sociality 若后续入库，应保持 socius 同伴义，不与希腊 poli- 城邦义混讲。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "rootId": "corn",
    "senses": [
      {
        "sense": "角的形状 → 地点",
        "gloss": "cornū 凸出的尖端 → corner 角落、街角",
        "hook": "两条街道像两根角从两侧伸出，交点就是街角",
        "words": [
          "corner"
        ]
      },
      {
        "sense": "角的数量 → 神话生物",
        "gloss": "ūnus 一 + cornū 角 → unicorn 独角兽",
        "hook": "童话骏马额前只立一根螺旋角",
        "words": [
          "unicorn"
        ]
      },
      {
        "sense": "角质 → 眼部组织",
        "gloss": "cornū 角 → cornea 角质般的透明角膜",
        "hook": "眼睛镜头最前面那片透明保护罩",
        "words": [
          "cornea"
        ]
      },
      {
        "sense": "角的丰饶与星象",
        "gloss": "cornū + copia → cornucopia；capri 山羊 + cornū → Capricorn",
        "hook": "柳条角不断倒出苹果麦穗，冬夜山羊角从海平线升起",
        "words": [
          "cornucopia",
          "capricorn"
        ]
      }
    ],
    "memoryHook": "cornū「牛角·号角」：凸出的转角是 corner，只有一只角的神话马是 unicorn，角质般的透明组织是 cornea，装满富足的角是 cornucopia，山羊角的星座是 Capricorn——五词都从“角”这一个具体形象生长。",
    "analogies": [
      "corner 与 unicorn 都保留“角”的核心意象：前者取凸出形状，后者取数量“一 + 角”。",
      "cornea 与 horn 都涉及角质材质，但 cornea 是眼科组织，不要把它与动物角的实际功能混讲。",
      "cornucopia 与 Capricorn 都把 cornū 推向象征：一个是富足之角，一个是山羊角星象。",
      "corner 是 A2 常用词，其余四词是进阶或专名；教学可先用街角建立 corn- 形状感，再扩展到专业词。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "rootId": "stich",
    "senses": [
      {
        "sense": "诗行的数量结构",
        "gloss": "di- 两、mono- 单、hemi- 半 + στίχος 行",
        "hook": "两行并排是 distich，独占一行是 monostich，只剩前半截是 hemistich",
        "words": [
          "distich",
          "monostich",
          "hemistich"
        ]
      },
      {
        "sense": "台词一行接一行",
        "gloss": "στίχος 行 + μῦθος 对白 → stichomythia",
        "hook": "法庭戏里律师一句、证人一句，台词像乒乓球来回弹射",
        "words": [
          "stichomythia"
        ]
      },
      {
        "sense": "植物排成两列",
        "gloss": "di- 两 + στίχος 列 + -ous 形容词尾",
        "hook": "沿茎向上看，左边一片、右边一片，像两条平行队列",
        "words": [
          "distichous"
        ]
      }
    ],
    "memoryHook": "στίχος「行列·诗行」：两行诗是 distich，一行诗是 monostich，半行是 hemistich，台词一行接一行是 stichomythia，叶子排成两列是 distichous——五词全在“行/列”这一条线上。",
    "analogies": [
      "distich、monostich、hemistich 是 stich- 的数量三兄弟：两行、一行、半行。",
      "stichomythia 与 distich 都来自“行”，但前者是戏剧台词的快速轮替，后者是诗体的两行单位。",
      "distichous 与 distich 共享 di- + stich-，前者落到植物叶序，后者落到诗歌结构，按语域分家。",
      "stich- 族五词均为 C2 术语，教学应明确语域：文学批评、古典韵律或植物分类，不把它们当日常词。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "rootId": "ser-sow",
    "senses": [
      {
        "sense": "把种子撒入土中",
        "gloss": "sēmin- 种子、播种 → seminate 播种",
        "hook": "农人把番茄种子撒进浅沟，再覆土等待发芽",
        "words": [
          "seminate"
        ]
      },
      {
        "sense": "向四方撒开",
        "gloss": "dis- 向各方 + sēmin- 播种 → disseminate 传播",
        "hook": "安全指南像种子一样撒进每间乡村诊所",
        "words": [
          "disseminate"
        ]
      },
      {
        "sense": "送入内部开始生长",
        "gloss": "in- 进入 + sēmin- 播种 → inseminate 授精",
        "hook": "兽医按流程把精子样本送入母马体内",
        "words": [
          "inseminate"
        ]
      },
      {
        "sense": "培育种子与思想",
        "gloss": "seminary 苗床→神学院；seminal 种子的→开创性的",
        "hook": "修道院像苗床培育学生，旧论文像种子长出整片研究森林",
        "words": [
          "seminary",
          "seminal"
        ]
      }
    ],
    "memoryHook": "ser-sow 只取纯拉丁 sēmin- 播种链：播下去是 seminate，撒向四方是 disseminate，送入内部是 inseminate，培育种子与人才的地方是 seminary，像种子一样孕育思想的是 seminal。本根与 ser 连缀族在 roots.sample 注为「或为同动词异义项，待 B 核验」，教学与 cognates 严格分开。",
    "analogies": [
      "seminate、disseminate、inseminate 都是“播种”动作的三个方向：直接播、向各方播、向内部播。",
      "seminary 与 seminar 形近同源，前者是机构、后者是研讨班；教学可从“苗床培育”钩子带出。",
      "seminal 与 seminal work 是学术高频搭配，种子义转为“开创性、奠基性”影响。",
      "ser-sow 与 ser 虽共享拉丁 serere 的词源线索，但本组按台账严格分家：ser-sow 只列 sēmin- 五词，ser 只列连缀五词，互不 cognates。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  },
  {
    "rootId": "ser",
    "senses": [
      {
        "sense": "连缀成行",
        "gloss": "serere 连接、成行 → series 一系列、系列",
        "hook": "化石按年代排成一条长队，参观者沿队伍读出时间",
        "words": [
          "series"
        ]
      },
      {
        "sense": "解开连缀",
        "gloss": "de- 解除 + sert- 连缀 → desert 荒芜之地、沙漠",
        "hook": "没有村庄与道路的土地，像被从生活中拆走的珠串",
        "words": [
          "desert"
        ]
      },
      {
        "sense": "把话接上并确立",
        "gloss": "ad- 向 + sert- 连缀 → assert 断言、主张",
        "hook": "辩论选手把证据排好，再把结论牢牢接在证据末端",
        "words": [
          "assert"
        ]
      },
      {
        "sense": "接进另一物内部",
        "gloss": "in- 进入 + sert- 连缀 → insert 插入、嵌入",
        "hook": "书签插进书页之间，日期补进句子中间",
        "words": [
          "insert"
        ]
      },
      {
        "sense": "层层铺陈成长篇",
        "gloss": "dissert- 铺陈、串接 + -ation 结果 → dissertation 学位论文",
        "hook": "博士生把问题、方法、证据、结论排成一条长链交给答辩委员会",
        "words": [
          "dissertation"
        ]
      }
    ],
    "memoryHook": "sero/sertus「连缀·串接」：连成一串是 series，解开连缀后被放弃的荒地是 desert，把自己的话接上并确立是 assert，接进另一物内部是 insert，把论点层层串接成的长篇成果是 dissertation——五词围绕“连缀如何成形、拆开或铺陈”展开。",
    "analogies": [
      "series 与 insert 都是“连缀”的正向动作：前者把多个事物连成行，后者把一件事物接进另一件内部。",
      "assert 与 desert 是“接上”与“解开”的对照：assert 把话接到主张上，desert 表示放弃、解除连缀。",
      "dissertation 与 series 都强调顺序，但 dissertation 是单篇长篇论述，series 是多个事物构成的序列。",
      "desert 与 dessert 形近：本卡按台账教名词“沙漠”，拼写多一个 s 的 dessert 是“甜点”，needs-review：形近词辨析留人工审核。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-46.draft.ts（group-46）"
      ]
    }
  }
];
