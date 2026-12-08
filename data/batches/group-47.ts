/**
 * 组批次 group-47（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "gastric",
    "surface": "gastric",
    "ipa": {
      "uk": "/ˈɡæstɹɪk/",
      "us": "/ˈɡæstɹɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "gastr"
    ],
    "cefr": "B2",
    "frequencyRank": 6500,
    "difficulty": 2,
    "gloss": "胃的；胃部的",
    "decomposition": [
      {
        "form": "gastr",
        "lemma": "γαστήρ, γαστρός",
        "type": "root",
        "lang": "greek",
        "coreImage": "胃·腹腔"
      },
      {
        "form": "-ic",
        "lemma": "-ikos（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与胃有关的"
      }
    ],
    "morphemeGloss": "gastr-(希腊 γαστήρ「胃、腹腔」) + -ic(-ikos 与…有关的形容词尾)：与胃有关的 → 胃的、胃部的",
    "mnemonic": "体检报告上印着 Gastric ulcer，旁边配一张胃的示意图——gastr- 就是「胃」，-ic 把它变成形容词，像给胃贴了一张标签",
    "examples": [
      {
        "en": "The biopsy confirmed that the ulcer lining her stomach was gastric in origin.",
        "zh": "活检证实，她胃里那处溃疡属于胃源性。"
      }
    ],
    "collocations": [
      "gastric ulcer",
      "gastric juice",
      "gastric cancer",
      "gastric bypass"
    ],
    "synonyms": [
      "stomach-related",
      "stomachic"
    ],
    "cognates": [
      "gastronomy",
      "gastropod",
      "gastroenterology",
      "gastroschisis"
    ],
    "irregularities": [
      "root-teaching-required：gastric 是 γαστήρ「胃·腹腔」根 B2 形容词入口——gastr-(胃) + -ic(-ikos 与…有关的) 把“胃的”还原成“与胃有关的”，学生由此抓住 gastr- = 胃，再进 gastronomy(美食学) / gastropod(腹足动物) / gastroenterology(胃肠病学) / gastroschisis(腹裂) 就有共同抓手。",
      "术语边界：gastric 只作形容词修饰胃部相关名词（gastric ulcer / gastric juice），名词“胃”是 stomach；gastro- 是词头形式，gastr- 是词干，两者同指 γαστήρ。",
      "词频注记：frequencyRank 6500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastric'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la-new|gastricus}}, from {{der|en|grc|γαστήρ|γαστήρ, γαστρός|t=stomach}}. {{surf|en|gastr-|-ic}}; {{doublet|en|gastrique}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gastric",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gastronomy",
    "surface": "gastronomy",
    "ipa": {
      "uk": "/ɡæˈstɹɒnəmi/",
      "us": "/ɡæˈstɹɒnəmi/"
    },
    "pos": "n",
    "rootIds": [
      "gastr"
    ],
    "cefr": "B2",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "美食学，烹饪艺术",
    "decomposition": [
      {
        "form": "gastr",
        "lemma": "γαστήρ, γαστρός",
        "type": "root",
        "lang": "greek",
        "coreImage": "胃·腹腔"
      },
      {
        "form": "-onomy",
        "lemma": "-nomia（知识、法则体系）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "一门学问的体系"
      }
    ],
    "morphemeGloss": "gastr-(胃) + -onomy(-nomia 知识、法则体系，来自 νόμος「法则、知识」)：关于胃与食物的学问体系 → 美食学、烹饪艺术",
    "mnemonic": "美食节目主持人举着分子料理说“这是 gastronomy 不是 stuffing your face”——把“吃”做成一门有法则的学问，就是 gastronomy",
    "examples": [
      {
        "en": "Her degree in gastronomy taught her to pair regional cheeses with the wines grown on the same hillsides.",
        "zh": "她的美食学学位教会她把地方奶酪与产自同一片山坡的葡萄酒搭配起来。"
      }
    ],
    "collocations": [
      "molecular gastronomy",
      "French gastronomy",
      "the gastronomy of a region"
    ],
    "synonyms": [
      "culinary art",
      "the art of good eating"
    ],
    "antonyms": [
      "junk food culture"
    ],
    "cognates": [
      "gastric",
      "gastropod",
      "gastroenterology",
      "gastroschisis"
    ],
    "irregularities": [
      "root-teaching-required：gastronomy 是 γαστήρ「胃·腹腔」根 B2 名词入口——gastr-(胃) + -onomy(-nomia 关于…的知识体系) 把“美食学”还原成“关于胃与食物的学问”，学生由此抓住 gastr- 不只出现在医学词里，还能长出生活词，再进 gastric / gastropod / gastroenterology / gastroschisis 就有共同抓手。",
      "词源引文：gastronomy 源自希腊 γαστρονομία = γαστήρ(stomach) + νόμος(knowledge, law)，cache 原文给出 gloss1 cooking、gloss2 a system of rules or laws about a particular field。",
      "术语边界：gastronomy 是“关于美食的学问”，比 cooking(烹饪) 更强调理论与文化；与 gastroenterology(胃肠病学，医学) 一字之差，-nomia 对 -logia，方向分别是美食与疾病。",
      "词频注记：frequencyRank 14000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastronomy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{derived|en|fr|gastronomie}}, from {{derived|en|grc|γαστρονομία}}, from {{m|grc|γαστήρ||stomach}} + {{m|grc|νόμος||knowledge, law}}; {{surf|en|gastro-|t1=cooking|-nomy|t2=a system of rules or laws about a particular field|nocap=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gastronomy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gastropod",
    "surface": "gastropod",
    "ipa": {
      "uk": "/ˈɡæstɹəˌpɑd/",
      "us": "/ˈɡæstɹəˌpɑd/"
    },
    "pos": "n",
    "rootIds": [
      "gastr"
    ],
    "cefr": "C1",
    "frequencyRank": 42000,
    "difficulty": 3,
    "gloss": "腹足动物（如蜗牛、蛞蝓）",
    "decomposition": [
      {
        "form": "gastr",
        "lemma": "γαστήρ, γαστρός",
        "type": "root",
        "lang": "greek",
        "coreImage": "胃·腹腔"
      },
      {
        "form": "-pod",
        "lemma": "πούς, ποδός（足）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "足"
      }
    ],
    "morphemeGloss": "gastr-(胃、腹腔) + -pod(πούς「足」)：内脏集中在腹部、靠一只腹足爬行的动物 → 腹足动物，如蜗牛、蛞蝓、帽贝",
    "mnemonic": "菜园里蜗牛拖着壳爬过生菜，它的胃和脚都长在腹部那一坨上——gastro(腹) + pod(足) = gastropod",
    "examples": [
      {
        "en": "A garden snail is a gastropod: it crawls on one muscular foot with its stomach packed above that foot.",
        "zh": "菜园里的蜗牛是一种腹足动物：它靠一只肌肉足爬行，胃就堆在那只足的上方。"
      }
    ],
    "collocations": [
      "marine gastropod",
      "freshwater gastropod",
      "gastropod shell"
    ],
    "synonyms": [
      "mollusk of the class Gastropoda"
    ],
    "cognates": [
      "gastric",
      "gastronomy",
      "gastroenterology",
      "gastroschisis"
    ],
    "irregularities": [
      "词源引文：gastropod 经法语 gastéropode，来自 gastro- + -poda，cache 原文写明 from Greek γαστήρ(stomach) and πούς(foot)——“胃足”。",
      "术语边界：gastropod 指软体动物门腹足纲（蜗牛、蛞蝓、帽贝、海螺），不是任何“用肚子走路的动物”；bivalve(双壳类)、cephalopod(头足类) 是并列类群，不是同义词。",
      "词频注记：frequencyRank 42000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastropod'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fr|gastéropode}},<ref>{{cite-journal |fr |last=Cuvier |first=G |authorlink=Georges Cuvier |year=1795 |title=Second mémoire sur l'organisation et les rapports des animaux à sang blanc, dans lequel on traite de la structure des Mollusques et de leur division en ordres, lu à la Société d'histoire naturelle de Paris, le 11 Prairial, an III |journal=Magazin Encyclopédique, ou Journal des Sciences, des Lettres et des Arts |volume=2 |page=448 |url=https://archive.org/stream/magazinencyclop12pari#page/448/mode/1up |archiveurl=https://web.archive.org/web/20170725031628/https://archive.org/stream/magazinencyclop12pari#page/448/mode/1up |archivedate=2017-07-25}}</ref> from {{confix|mul|gastro-|-poda|nocat=1}}, {{der|en|la-new|-}}, from {{der|en|grc|γαστήρ||stomach}} and {{m|grc|πούς||foot}}.\n{{rfe|en|If descended from French, why isn't the internal -e- retained from Greek γαστήρ? Likely rather a direct borrowing from {{cog|mul|Gastropoda}}.}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/gastropod",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gastroenterology",
    "surface": "gastroenterology",
    "ipa": {
      "uk": "/ˌɡæstɹɔ.entəɹˈɑləd͡ʒi/",
      "us": "/ˌɡæstɹɔ.entəɹˈɑləd͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "gastr"
    ],
    "cefr": "C1",
    "frequencyRank": 38000,
    "difficulty": 3,
    "gloss": "胃肠病学",
    "decomposition": [
      {
        "form": "gastr",
        "lemma": "γαστήρ, γαστρός",
        "type": "root",
        "lang": "greek",
        "coreImage": "胃·腹腔"
      },
      {
        "form": "-enterology",
        "lemma": "-entero- + -logia（肠 + 学科）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "肠道研究的学科"
      }
    ],
    "morphemeGloss": "gastr-(胃) + entero-(希腊 ἔντερον「肠」) + -logy(-logia 学科)：研究胃与肠的学科 → 胃肠病学",
    "mnemonic": "消化内科门诊牌上写着 Gastroenterology，拆开就是“胃 + 肠 + 学科”——医生把从食道到肛门这条管道都归自己管",
    "examples": [
      {
        "en": "After four years of training in gastroenterology, Dr. Lee specialized in treating inflammatory bowel disease.",
        "zh": "经过四年胃肠病学培训，李医生专攻炎症性肠病的治疗。"
      }
    ],
    "collocations": [
      "department of gastroenterology",
      "board-certified in gastroenterology",
      "pediatric gastroenterology"
    ],
    "synonyms": [
      "digestive disease medicine"
    ],
    "cognates": [
      "gastric",
      "gastronomy",
      "gastropod",
      "gastroschisis"
    ],
    "irregularities": [
      "词源引文：gastroenterology = γαστήρ(belly) + ἔντερον(intestine) + -λογία，cache 原文拆成 gastro- + enterology 两段。",
      "术语边界：gastroenterology 是消化系统（胃与肠）的学科与专科，不等于 hepatology(肝病学) 或 nephrology(肾脏病学)；拼写长但只有 gastr- 一个本根词素，entero- 是另一个希腊词素 ἔντερον「肠」。",
      "词频注记：frequencyRank 38000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastroenterology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|γαστήρ||belly}} + {{der|en|grc|ἔντερον||intestine}} + {{der|en|grc|-λογία}}. {{surf|en|gastro-|enterology}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/gastroenterology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "gastroschisis",
    "surface": "gastroschisis",
    "ipa": {
      "uk": "/ɡæˈstrɑs.kə.səs/",
      "us": "/ɡæˈstrɑs.kə.səs/"
    },
    "pos": "n",
    "rootIds": [
      "gastr"
    ],
    "cefr": "C2",
    "frequencyRank": 90000,
    "difficulty": 3,
    "gloss": "腹裂（先天腹壁缺损）",
    "decomposition": [
      {
        "form": "gastr",
        "lemma": "γαστήρ, γαστρός",
        "type": "root",
        "lang": "greek",
        "coreImage": "胃·腹腔"
      },
      {
        "form": "-schisis",
        "lemma": "σχίσις（裂开）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "裂开"
      }
    ],
    "morphemeGloss": "gastr-(腹腔、腹壁) + -schisis(希腊 σχίσις「裂开」)：腹壁先天裂开 → 腹裂，一种新生儿腹壁缺损畸形",
    "mnemonic": "产科超声图上，胎儿的肠子泡在羊水里、挂在肚子外面，报告写着 gastroschisis——腹壁裂了个口，schisis 就是“裂”",
    "examples": [
      {
        "en": "The ultrasound revealed gastroschisis, a congenital defect in which the infant’s intestines develop outside the abdominal wall.",
        "zh": "超声检查发现了腹裂——一种先天性腹壁缺损，患儿的肠子长在腹壁之外。"
      }
    ],
    "collocations": [
      "prenatal diagnosis of gastroschisis",
      "repair of gastroschisis",
      "gastroschisis closure"
    ],
    "synonyms": [
      "congenital abdominal wall defect"
    ],
    "cognates": [
      "gastric",
      "gastronomy",
      "gastropod",
      "gastroenterology"
    ],
    "irregularities": [
      "术语边界：gastroschisis(腹裂) 是腹壁全层裂开、肠管外露且无膜覆盖，必须与 omphalocele(脐膨出，有膜包裹、经脐环突出) 区分——两者都是先天腹壁缺损但处理与预后不同，勿混。",
      "词源引文：gastroschisis = gastro- + schisis(裂开)，cache 原文以 affix 形式给出组合式；schisis 同见于 schism(分裂)。",
      "词频注记：frequencyRank 90000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastroschisis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|gastro-|schisis|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/gastroschisis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "topic",
    "surface": "topic",
    "ipa": {
      "uk": "/ˈtɒpɪk/",
      "us": "/ˈtɑpɪk/"
    },
    "pos": "n",
    "rootIds": [
      "top"
    ],
    "cefr": "B1",
    "frequencyRank": 1000,
    "difficulty": 1,
    "gloss": "话题，题目",
    "decomposition": [
      {
        "form": "top",
        "lemma": "τόπος",
        "type": "root",
        "lang": "greek",
        "coreImage": "地点·场所"
      },
      {
        "form": "-ic",
        "lemma": "-ikos（与…有关的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与那个“地方”有关的"
      }
    ],
    "morphemeGloss": "top-(希腊 τόπος「地点、场所」) + -ic(-ikos 与…有关的)：与一个可摆放讨论的“场所”有关的 → 话题、题目；把话“摆在一个地方”让大家讨论",
    "mnemonic": "开会时主持人敲敲白板：“Today’s topic goes here”——话题就是摆在台面上那个让大家集中讨论的“地方”",
    "examples": [
      {
        "en": "The topic for this week’s seminar is marine conservation, and every speaker must address it directly.",
        "zh": "本周研讨会的话题是海洋保护，每位发言人都必须直接切入它。"
      }
    ],
    "collocations": [
      "a hot topic",
      "change the topic",
      "on the topic of",
      "a sensitive topic"
    ],
    "synonyms": [
      "subject",
      "theme",
      "issue"
    ],
    "cognates": [
      "utopia",
      "dystopia",
      "isotope",
      "topiary"
    ],
    "irregularities": [
      "root-teaching-required：topic 是 τόπος「地点·场所」根 B1 名词入口——top-(地点) + -ic(与…有关的) 把“话题”还原成“摆在面前、供大家讨论的那个地方”，学生由此抓住 top- = 地点（不是“顶部”！），再进 utopia / dystopia / isotope / topiary 就有共同抓手。",
      "术语边界：topic 来自 τόπος「地点」，与 top(顶端) 完全不同源——topiary 里的 top- 同样是“地点”而非“顶部”，记 root- 时务必剥离英语 top 的干扰。",
      "词频注记：frequencyRank 1000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'topic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|topica}}, from {{der|en|grc|τοπικός||pertaining to a place, local, pertaining to a common place, or topic, topical}}, from {{m|grc|τόπος||a place}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/topic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "utopia",
    "surface": "utopia",
    "ipa": {
      "uk": "/juːˈtəʊ.pi.ə/",
      "us": "/juˈtoʊ.pi.ə/"
    },
    "pos": "n",
    "rootIds": [
      "top"
    ],
    "cefr": "B2",
    "frequencyRank": 8500,
    "difficulty": 2,
    "gloss": "乌托邦，理想国",
    "decomposition": [
      {
        "form": "u",
        "lemma": "οὐ（不、无）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "无、非"
      },
      {
        "form": "utopi",
        "lemma": "τόπος",
        "type": "root",
        "lang": "greek",
        "coreImage": "地点·场所"
      },
      {
        "form": "-a",
        "lemma": "-ia（地名尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…之地"
      }
    ],
    "morphemeGloss": "ou-(希腊 οὐ「不、无」，拼作 u-) + -topi-(τόπος 地点) + -a(地名尾)：不存在的地方 → 乌托邦、理想国；莫尔 1516 年造词，与 eu-topia(好地方) 同音双关",
    "mnemonic": "旅游手册封面上一座完美小岛，翻遍地图却找不到——ou-(无) + topos(地方) = utopia，“无何有之乡”",
    "examples": [
      {
        "en": "The reformers kept chasing an economic utopia, but every policy they tried left ordinary families worse off.",
        "zh": "改革者们不断追逐一个经济乌托邦，可他们试过的每一项政策都让普通家庭的处境更糟。"
      }
    ],
    "collocations": [
      "a Marxist utopia",
      "a technological utopia",
      "build a utopia",
      "utopian dream"
    ],
    "synonyms": [
      "ideal society",
      "paradise"
    ],
    "antonyms": [
      "dystopia"
    ],
    "cognates": [
      "topic",
      "dystopia",
      "isotope",
      "topiary"
    ],
    "irregularities": [
      "root-teaching-required：utopia 是 τόπος「地点·场所」根 B2 名词入口——ou-(无) + -topi-(地点) 把“乌托邦”还原成“不存在的地方”，学生由此看到 top- 家族能靠前缀造出完全相反的想象地名，再进 dystopia / isotope / topic / topiary 就有共同抓手。",
      "词源引文：utopia 为托马斯·莫尔 1516 年书名所造，cache 原文写明 coined from Greek οὐ(not) + τόπος(place, region) + -ία，并提示与 eu-topia(好地方) 同音。",
      "术语边界：utopia 字面是“无处”，既可指美好的理想社会，也可反讽“不切实际的空想”——与 dystopia(坏地方) 相对，但两者都含 -topia。",
      "词频注记：frequencyRank 8500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'utopia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|la-new:Ūtopia|tree=1}}\nFrom {{der|en|la-new|Ūtopia}}, the name of a fictional island possessing a seemingly perfect socio-politico-legal system in the book ''{{w|Utopia (book)|Utopia}}'' (1516) by {{w|Sir Thomas More}}. Coined from {{der|en|grc|οὐ||not}} + {{m|grc|τόπος|t=place, region}} + {{m|grc|-ία}}.<ref>Craig, John (F.G.S.). [https://books.google.com/books?id=vuAOaDdR5IEC&pg=PA1001&dq=%22eu%22+%22topos%22+%22utopia%22&hl=en&sa=X&ved=0ahUKEwjPxo-xjaTXAhWK2BoKHbFEAR4Q6AEIQDAE#v=onepage&q=%22eu%22%20%22topos%22%20%22utopia%22&f=false ''A New Universal Etymological, Technological, and Pronouncing Dictionary of the English Language, Embracing All the Terms Used in Science, Literature and Art'']. Vol. II. George Routledge & Company, London 1858, p. 1001.</ref> Compare {{cog|en|topos}} and {{m|en|-ia}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/utopia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dystopia",
    "surface": "dystopia",
    "ipa": {
      "uk": "/dɪsˈtəʊ.pi.ə/",
      "us": "/dɪsˈtoʊ.pi.ə/"
    },
    "pos": "n",
    "rootIds": [
      "top"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "反乌托邦，噩梦般的社会",
    "decomposition": [
      {
        "form": "dys",
        "lemma": "δυσ-（坏的、不良的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "坏的、不良的"
      },
      {
        "form": "dystopi",
        "lemma": "τόπος",
        "type": "root",
        "lang": "greek",
        "coreImage": "地点·场所"
      },
      {
        "form": "-a",
        "lemma": "-ia（地名尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…之地"
      }
    ],
    "morphemeGloss": "dys-(希腊 δυσ-「坏的、不良的」) + -topi-(τόπος 地点) + -a(地名尾)：坏的地方 → 反乌托邦、噩梦般的社会；仿 utopia 造出的反义地名",
    "mnemonic": "《1984》里电幕无处不在的城市——dys-(坏) + topos(地方) = dystopia，乌托邦的黑暗镜像",
    "examples": [
      {
        "en": "The novel paints a climate dystopia where water is rationed by the state and private gardens are illegal.",
        "zh": "这部小说描绘了一个气候反乌托邦：水由国家配给，私人花园被列为违法。"
      }
    ],
    "collocations": [
      "a corporate dystopia",
      "a technological dystopia",
      "dystopian fiction"
    ],
    "synonyms": [
      "nightmarish society",
      "anti-utopia"
    ],
    "antonyms": [
      "utopia"
    ],
    "cognates": [
      "topic",
      "utopia",
      "isotope",
      "topiary"
    ],
    "irregularities": [
      "词源引文：dystopia 由 dys- + -topia 仿 utopia 而成，cache 原文写明 as if from Greek δυσ-(bad) + τόπος(place, region) + -ία，并指出它是把 utopia 重新分析为 eu-topia 之后造出的反义词。",
      "术语边界：dystopia 是“坏的地方”，即反乌托邦；与 atopia(异位、不在正常位置，医学词) 一字之差，dys- 是“坏”，a- 是“无、非”，不要混。",
      "词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dystopia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{af|en|dys-|-topia}}, as if from {{der|en|grc|δυσ-||bad}} + {{m|grc|τόπος||place, region}} + {{m|grc|-ία}}, based on {{m|en|utopia}} being reinterpreted as {{m|en|[[eu-]][[-topia|topia]]}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dystopia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "isotope",
    "surface": "isotope",
    "ipa": {
      "uk": "/ˈaɪ.sə.təʊp/",
      "us": "/ˈaɪ.sə.toʊp/"
    },
    "pos": "n",
    "rootIds": [
      "top"
    ],
    "cefr": "C1",
    "frequencyRank": 21000,
    "difficulty": 3,
    "gloss": "同位素",
    "decomposition": [
      {
        "form": "iso",
        "lemma": "ἰσος（相等的）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "相等的"
      },
      {
        "form": "isotop",
        "lemma": "τόπος",
        "type": "root",
        "lang": "greek",
        "coreImage": "地点·场所"
      }
    ],
    "morphemeGloss": "iso-(希腊 ἴσος「相等的」) + -top-(τόπος 位置、地点)：占据相等位置的 → 同位素；因同一元素的各种同位素在周期表中总占同一位置而得名",
    "mnemonic": "元素周期表上碳-12、碳-13、碳-14 三个家伙挤在同一个格子里——iso(相等) + topos(位置) = isotope，“位置相等”的兄弟",
    "examples": [
      {
        "en": "Each isotope of carbon occupies the same position in the periodic table but carries a different number of neutrons.",
        "zh": "碳的每一种同位素在周期表中都占同一个位置，却带有不同数量的中子。"
      }
    ],
    "collocations": [
      "a radioactive isotope",
      "carbon-14 isotope",
      "isotope ratio",
      "stable isotope"
    ],
    "synonyms": [
      "nuclide of an element"
    ],
    "cognates": [
      "topic",
      "utopia",
      "dystopia",
      "topiary"
    ],
    "irregularities": [
      "术语边界：isotope = iso-(相等) + tope(位置)，指同一元素中中子数不同的原子，它们在周期表中占同一“位置”；与 isoline(等值线)、isobar(等压线/同量异位素) 的 iso- 同源，但 tope 只指位置。",
      "词源引文：isotope 为 Margaret Todd 1909 年造词、1913 年由 Frederick Soddy 首次公开使用，cache 原文写明 because the different isotopes of an element always occupy the same place in the periodic table。",
      "词频注记：frequencyRank 21000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'isotope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{confix|en|iso|tope|gloss1=equal|gloss2=place}}, because the different isotopes of an element always occupy the same place in the [[periodic table]]. The term was {{coin|en|nocap=1|nobycat=1|nat=Scottish|occ=doctor|w=Margaret Todd (doctor)|Margaret Todd|in=1909}} and first used publicly on February 27, 1913 by English chemist {{w|Frederick Soddy}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈaɪ.sə.təʊp/|a=RP}}\n* {{enPR|ī'sətōp|a=US}}, {{IPA|en|/ˈaɪ.sə.toʊp/}}\n* {{audio|en|en-us-isotope.ogg|a=US}}\n\n====Noun====\n{{en-noun}}\n\n# {{lb|en|nuclear physics}} Any of two or more forms of an [[element]] where the [[atom]]s have the same number of [[proton]]s, but a different number of [[neutron]]s within their [[nuclei]]. Thus, isotopes have the same [[atomic number]] but a different [[mass number]].\n\n=====Usage notes=====\nTechnically, isotopes are [[nuclide]]s having the same atomic number but different mass number. In practice, the term ''isotope'' is often used instead of ''nuclide''.\n\n=====Derived terms=====\n{{col|en|clumped isotope\n|daughter isotope\n|deisotope\n|isoscape\n|isotope analysis\n|isotope dilution\n|isotope effect\n|isotope exchange\n|isotope geochemistry\n|isotope hydrology\n|isotope map\n|isotope separation\n|isotope shift\n|isotope signature\n|isotope table\n|isotopics\n|isotopism\n|isotopologue\n|isotopometry\n|medical isotope\n|monoisotope\n|nonisotope\n|radio-isotope\n|radioisotope\n\n}}\n\n=====Translations=====\n{{trans-top|atoms of the same element having a different number of neutrons}}\n* Arabic: {{t+|ar|نَظِير|m}}\n* Armenian: {{t+|hy|իզոտոպ}}\n* Asturian: {{t|ast|isótopu|m}}\n* Basque: {{t+|eu|isotopo}}\n* Belarusian: {{t|be|ізато́п|m}}\n* Breton: {{t+|br|izotop|m}}\n* Bulgarian: {{t+|bg|изото́п|m}}\n* Catalan: {{t+|ca|isòtop|m}}\n* Chinese:\n*: Hokkien: {{t|nan-hbl|tông-ūi-sò͘}}\n*: Mandarin: {{t+|cmn|同位素|tr=tóngwèisù}}\n* Czech: {{t+|cs|izotop|m}}\n* Danish: {{t|da|isotop|c}}\n* Dutch: {{t+|nl|isotoop|m}}\n* Esperanto: {{t|eo|izotopo}}\n* Estonian: {{t|et|isotoop}}\n* Finnish: {{t+|fi|isotooppi}}\n* French: {{t+|fr|isotope|m}}\n* Galician: {{t+|gl|isótopo|m}}\n* Georgian: {{t|ka|იზოტოპი}}\n* German: {{t+|de|Isotop|n}}\n* Greek: {{t+|el|ισότοπο|n}}\n* Hindi: {{t|hi|समस्थानिक}}\n* Hungarian: {{t+|hu|izotóp}}\n* Icelandic: {{t|is|samsæta|f}}, {{t|is|ísótópur|m}}\n* Ido: {{t+|io|izotopo}}\n* Irish: {{t|ga|iseatóp|m}}\n* Italian: {{t+|it|isotopo|m}}\n* Japanese: {{t+|ja|同位体|tr=どういたい, dōitai}}\n* Khmer: {{t|km|អ៊ីសូតូប}}\n* Korean: {{t|ko|동위 원소}}\n* Lithuanian: {{t|lt|izotopas|m}}\n* Malay: {{t+|ms|isotop}}\n* Māori: {{t|mi|kanoirite}}\n* Norwegian:\n*: Bokmål: {{t+|nb|isotop|m}}\n*: Nynorsk: {{t|nn|isotop|m}}\n* Persian: {{t+|fa|ایزوتوپ|tr=izotop}}\n* Polish: {{t+|pl|izotop|m}}\n* Portuguese: {{t+|pt|isótopo|m}}\n* Romanian: {{t+|ro|izotop|m}}\n* Russian: {{t+|ru|изото́п|m}}\n* Slovene: {{t+|sl|izotop|m}}\n* Spanish: {{t+|es|isótopo|m}}\n* Swedish: {{t+|sv|isotop|c}}\n* Tagalog: {{t|tl|kahasik}}\n* Ukrainian: {{t|uk|ізото́п|m}}\n* Vietnamese: {{t+|vi|đồng vị}}\n{{trans-bottom}}\n\n====See also====\n* {{l|en|isobar}}\n* {{l|en|isotone}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/isotope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "topiary",
    "surface": "topiary",
    "ipa": {
      "uk": "/ˈtəʊpjəɹi/",
      "us": "/ˈtoʊpiˌɛəɹi/"
    },
    "pos": "n",
    "rootIds": [
      "top"
    ],
    "cefr": "C2",
    "frequencyRank": 68000,
    "difficulty": 3,
    "gloss": "园艺造型，绿雕",
    "decomposition": [
      {
        "form": "topiar",
        "lemma": "τόπος",
        "type": "root",
        "lang": "greek",
        "coreImage": "地点·场所"
      },
      {
        "form": "-y",
        "lemma": "-ia（技艺、领域尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…的技艺"
      }
    ],
    "morphemeGloss": "topiar-(希腊 τόπιον「风景、地貌」< τόπος 地点) + -y(-ia 技艺、领域)：把植物按设想的“景致”摆放修剪成形的技艺 → 园艺造型、绿雕",
    "mnemonic": "庄园门口两棵黄杨被剪成大象和孔雀——园丁把植物“放”(topos) 成设计好的形状，这门手艺就是 topiary",
    "examples": [
      {
        "en": "The estate’s famous topiary turns ordinary boxwood hedges into peacocks, spirals, and chess-piece shapes.",
        "zh": "这座庄园著名的园艺造型把普通的黄杨树篱修剪成了孔雀、螺旋和棋子的形状。"
      }
    ],
    "collocations": [
      "formal topiary",
      "a topiary garden",
      "ornamental topiary"
    ],
    "synonyms": [
      "ornamental hedge shaping",
      "living sculpture"
    ],
    "cognates": [
      "topic",
      "utopia",
      "dystopia",
      "isotope"
    ],
    "irregularities": [
      "术语边界：topiary 是“把植物修剪、摆放成造型的园艺艺术”，名词指作品或这门技艺；与 topology(拓扑学，研究位置关系)、topical(话题的、局部的) 同出 τόπος 但方向完全不同。",
      "词源引文：topiary 经拉丁 topiarius、topia，回溯希腊 τόπια / τόπιον(field, landscape) < τόπος(place)，cache 原文给出完整链条；adjective 用法始于 1592，noun 用法始于 1908。",
      "词频注记：frequencyRank 68000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'topiary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|topiarius||of or relating to ornamental gardening; an ornamental garden, an ornamental gardener}}, from {{uder|en|la|topia||ornamental gardening, landscape painting}}, from {{uder|en|grc|τόπια||artistic representation in which natural or artificial features of a place are used as the medium}}, plural of {{uder|en|grc|τόπιον||field, landscape}}, from {{m|grc|τόπος||place}}. The adjective use dates to 1592, the noun use dates to 1908.",
      "sourceUrl": "https://en.wiktionary.org/wiki/topiary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "crucial",
    "surface": "crucial",
    "ipa": {
      "uk": "/ˈkɹuː.ʃəl/",
      "us": "/ˈkɹuː.ʃəl/"
    },
    "pos": "adj",
    "rootIds": [
      "cruc"
    ],
    "cefr": "B2",
    "frequencyRank": 1900,
    "difficulty": 1,
    "gloss": "至关重要的，决定性的",
    "decomposition": [
      {
        "form": "cruci",
        "lemma": "crux, crucis",
        "type": "root",
        "lang": "latin",
        "coreImage": "十字·交叉"
      },
      {
        "form": "-al",
        "lemma": "-alis（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与十字路口有关的"
      }
    ],
    "morphemeGloss": "cruci-(拉丁 crux「十字、交叉」) + -al(-alis 与…有关的)：处在十字交叉点上的 → 至关重要的、决定性的；培根所谓“十字路口的指路牌”，逼人做出选择",
    "mnemonic": "地图上两条主干道交叉的那一点画着红圈，导游说“这里 crucial，走错就绕两小时”——十字路口的抉择点就是 crucial",
    "examples": [
      {
        "en": "Whether the treaty passes this month is crucial to the future of trade between the two regions.",
        "zh": "这份条约能否在本月通过，对两个地区未来的贸易至关重要。"
      }
    ],
    "collocations": [
      "crucial role",
      "crucial factor",
      "crucial decision",
      "play a crucial part in"
    ],
    "synonyms": [
      "vital",
      "decisive",
      "pivotal"
    ],
    "antonyms": [
      "trivial",
      "negligible"
    ],
    "cognates": [
      "crucify",
      "crucifixion",
      "excruciate",
      "cruciferous"
    ],
    "irregularities": [
      "root-teaching-required：crucial 是 crux / crucis「十字·交叉」根 B2 形容词入口——cruci-(十字交叉) + -al(与…有关的) 把“至关重要的”还原成“处在十字路口、必须做出选择的那个点”，学生由此抓住 cruc- = 十字/交叉，再进 crucify / crucifixion / excruciate / cruciferous 就有共同抓手。",
      "词源引文：crucial 借自法语，本是膝关节交叉韧带的医学术语，cache 原文进一步给出培根 Novum Organum 的“Instantias Crucis（十字实例）”——十字路口的指路牌标志，故引申为“决定性的”。",
      "术语边界：crucial 是“决定性的重要”，语气强于 important、接近 vital；与 cruciferous(十字花科的) 同根但义域完全不同，勿因拼写相近而混。",
      "词频注记：frequencyRank 1900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'crucial'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*(s)ker- (turn)}}\n1706, from {{bor|en|fr|crucial}}, a medical term for ligaments of the knee (which cross each other), from Latin {{m|la|crux|crux, crucis|cross}} (English {{m|en|crux}}), from the {{der|en|ine-pro|*(s)ker-||to turn, to bend}}.\n\nThe meaning “decisive, critical” is extended from a logical term, ''Instantias [[Crucis]]'', adopted by {{w|Francis Bacon}} in his influential ''{{w|Novum Organum}}'' (1620); the notion is of cross fingerboard signposts at forking roads, thus a requirement to choose.<ref>{{cite-book|la|year=1620|title={{w|Novum Organum}}|trans-title=New Organon|author={{w|Francis Bacon}}|volume=Two|section=XXXVI|passage=Inter praerogativas instantiarum, ponemus loco decimo quarto '''Instantias Crucis;''' translato vocabulo a Crucibus, quae erectae in biviis indicant et signant viarum separationes.}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/crucial",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "crucify",
    "surface": "crucify",
    "ipa": {
      "uk": "/ˈkɹuːsɪfaɪ/",
      "us": "/ˈkɹuːsɪfaɪ/"
    },
    "pos": "v",
    "rootIds": [
      "cruc"
    ],
    "cefr": "C1",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "把…钉死在十字架上；严惩",
    "decomposition": [
      {
        "form": "crucif",
        "lemma": "crux, crucis",
        "type": "root",
        "lang": "latin",
        "coreImage": "十字·交叉"
      },
      {
        "form": "-y",
        "lemma": "-are（使…、做…的动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "施加十字架刑"
      }
    ],
    "morphemeGloss": "crucif-(拉丁 crucifigere「钉上十字架」的词干) + -y(-are 动词尾)：把人钉上十字架 → 处十字架刑；引申为公开严厉地惩罚、抨击",
    "mnemonic": "历史剧里士兵举起木梁，把俘虏钉在十字架上——crux(十字) + figere(钉住) = crucify，后来比喻“把人钉在舆论的十字架上”",
    "examples": [
      {
        "en": "In the historical drama, the captured rebels were crucified on wooden crosses at the city gate.",
        "zh": "在这部历史剧中，被俘的起义者在城门口被钉死在木制十字架上。"
      }
    ],
    "collocations": [
      "crucify a prisoner",
      "crucify sb in the press",
      "be crucified for a mistake"
    ],
    "synonyms": [
      "execute on a cross",
      "pillory"
    ],
    "cognates": [
      "crucial",
      "crucifixion",
      "excruciate",
      "cruciferous"
    ],
    "irregularities": [
      "词源引文：crucify 经中古英语 crucifien、古法语 crucefier，源自拉丁 crucificō < crucifigō(钉上十字架)，cache 原文给出完整链条，figō = 钉。",
      "术语边界：crucify 本义是“钉十字架”，现代更常见的是比喻义“公开严厉谴责、整垮”(The tabloids crucified him)；名词形式是 crucifixion，勿把两者词性互换。",
      "词频注记：frequencyRank 12000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'crucify'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|crucifien}}, from {{der|en|fro|crucefier}}, from {{der|en|la-lat|crucificō}}, from {{der|en|la|crucifigō}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/crucify",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "crucifixion",
    "surface": "crucifixion",
    "ipa": {
      "uk": "/ˌkɹuːsɪˈfɪkʃən/",
      "us": "/ˌkɹuːsɪˈfɪkʃən/"
    },
    "pos": "n",
    "rootIds": [
      "cruc"
    ],
    "cefr": "C1",
    "frequencyRank": 17000,
    "difficulty": 2,
    "gloss": "钉十字架之刑；十字架受难",
    "decomposition": [
      {
        "form": "crucifix",
        "lemma": "crux, crucis",
        "type": "root",
        "lang": "latin",
        "coreImage": "十字·交叉"
      },
      {
        "form": "-ion",
        "lemma": "-io（行为、过程名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "受刑的过程"
      }
    ],
    "morphemeGloss": "crucifix-(拉丁 crucifīxus「被固定在十字架上的」) + -ion(-io 行为与过程名词尾)：被钉上十字架这件事 → 钉十字架之刑；基督教艺术中也指十字架受难像",
    "mnemonic": "教堂彩窗上那个人影张开双臂贴在十字架上，说明牌写着 The Crucifixion——-ion 把那场刑罚变成一个名词事件",
    "examples": [
      {
        "en": "The museum’s exhibit on the crucifixion includes ancient nails, a crown of thorns, and a painted wooden cross.",
        "zh": "博物馆关于钉十字架之刑的展品包括古代铁钉、荆棘冠和一具彩绘木十字架。"
      }
    ],
    "collocations": [
      "the Crucifixion of Jesus",
      "depict the crucifixion",
      "a painting of the crucifixion"
    ],
    "synonyms": [
      "execution on a cross"
    ],
    "cognates": [
      "crucial",
      "crucify",
      "excruciate",
      "cruciferous"
    ],
    "irregularities": [
      "词源引文：crucifixion 来自拉丁名词过程式 crucifīxiō，其完成分词 crucifīxus = crux(十字架) + fīgō(钉住)，cache 原文明确拆出 crux + figō 两部分。",
      "术语边界：crucifixion 是“钉十字架之刑”这一事件/刑罚，crucifix 是“十字架受难像”这一物件，crucify 是动词——三者同根但 -ion / -ifix / -y 决定词性与所指。",
      "词频注记：frequencyRank 17000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'crucifixion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|crucifixioun}}, from {{der|en|la-lat|-}} noun of process {{m|la|crucifīxiō}}, from perfect passive participle {{m|la|crucifīxus||fixed to a cross}}, from {{m|la|crux||cross}} + {{m|la|fīgō}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/crucifixion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "excruciate",
    "surface": "excruciate",
    "ipa": {
      "uk": "/ɪkˈskɹuːʃi.eɪt/",
      "us": "/ɪkˈskɹuʃi.eɪt/"
    },
    "pos": "v",
    "rootIds": [
      "cruc"
    ],
    "cefr": "C1",
    "frequencyRank": 52000,
    "difficulty": 3,
    "gloss": "使极度痛苦，折磨",
    "decomposition": [
      {
        "form": "ex",
        "lemma": "ex-（出、离，加强语气）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "出、离；加强"
      },
      {
        "form": "excruci",
        "lemma": "crux, crucis",
        "type": "root",
        "lang": "latin",
        "coreImage": "十字·交叉"
      },
      {
        "form": "-ate",
        "lemma": "-āre（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "施加…之苦"
      }
    ],
    "morphemeGloss": "ex-(拉丁 ex- 出、离，此处加强) + cruci-(crux 十字架、十字架酷刑) + -ate(-āre 动词尾)：像上十字架一样施加痛苦 → 使极度痛苦、折磨；过去分词 excruciātus 造出 excruciating(极痛苦的)",
    "mnemonic": "牙医钻头一响，整个人从椅子上弹起来——那种像被钉上十字架的疼，动词就叫 excruciate",
    "examples": [
      {
        "en": "The acid burn continued to excruciate his forearm long after the accident was treated.",
        "zh": "那次事故处理过后很久，酸灼伤仍在折磨他的前臂。"
      }
    ],
    "collocations": [
      "excruciate sb with pain",
      "a pain that excruciates",
      "mentally excruciate"
    ],
    "synonyms": [
      "torture",
      "agonize"
    ],
    "cognates": [
      "crucial",
      "crucify",
      "crucifixion",
      "cruciferous"
    ],
    "irregularities": [
      "词源引文：excruciate 源自拉丁 excruciātus，excruciō = ex-(加强) + cruciō(使受十字架刑)，cache 原文写明 from the base of crux(cross)——“施加十字架般的酷刑”。",
      "术语边界：台账本词形 excruciate 是 C1 动词，日常更高频的是其现在分词形容词 excruciating(B1，“极痛苦的”)；excruciate 作动词多为及物、文学语域，口语表达剧痛更常说 agony / unbearable pain。",
      "词频注记：frequencyRank 52000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'excruciate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|excruciatus|excruciātus}}, past participle of {{m|la|excrucio|excruciō}}, from {{prefix|la|ex|crucio|alt2=cruciō|nocat=1}}, from the base of {{m|la|crux||cross}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/excruciate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cruciferous",
    "surface": "cruciferous",
    "ipa": {
      "uk": "/kɹuˈsɪfəɹəs/",
      "us": "/kɹuˈsɪfəɹəs/"
    },
    "pos": "adj",
    "rootIds": [
      "cruc"
    ],
    "cefr": "C2",
    "frequencyRank": 47000,
    "difficulty": 3,
    "gloss": "十字花科的（如白菜、油菜、芥菜）",
    "decomposition": [
      {
        "form": "crucifer",
        "lemma": "crux, crucis",
        "type": "root",
        "lang": "latin",
        "coreImage": "十字·交叉"
      },
      {
        "form": "-ous",
        "lemma": "-osus（充满…的、具有…的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有十字形特征的"
      }
    ],
    "morphemeGloss": "crucifer-(拉丁 crucifer「十字形的、持十字架的」，crux 十字 + ferre 携带) + -ous(-osus 具有…的)：花朵呈十字形排列的 → 十字花科的，如白菜、西兰花、油菜、芥菜",
    "mnemonic": "白菜花开四片花瓣、两长两短摆成一个十字——cruc-(十字) + -ferous(具有…的) = cruciferous，厨房里的十字花科蔬菜",
    "examples": [
      {
        "en": "The farmer planted broccoli and kale in the same bed because both are cruciferous vegetables.",
        "zh": "农夫把西兰花和羽衣甘蓝种在同一畦里，因为它们都是十字花科蔬菜。"
      }
    ],
    "collocations": [
      "cruciferous vegetables",
      "cruciferous crops",
      "a cruciferous plant"
    ],
    "synonyms": [
      "of the mustard family"
    ],
    "cognates": [
      "crucial",
      "crucify",
      "crucifixion",
      "excruciate"
    ],
    "irregularities": [
      "词源引文：cruciferous = crucifer(cross-bearing) + -ous，cache 原文以 suffix 形式给出组合式；crucifer 本身是 crux + ferre(携带)。",
      "术语边界：cruciferous 指十字花科植物，因四片花瓣呈十字排列得名，不是“背着十字架的”；与 Solanaceae(茄科)、Fabaceae(豆科) 并列，常见的白菜、油菜、西兰花、芥菜、萝卜都属此科。",
      "词频注记：frequencyRank 47000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruciferous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{suffix|en|la-lat:crucifer<t:cross-bearing>|ous}}.<ref>{{R:Dictionary.com|pos=adj}}</ref><ref>{{R:OED Online|pos=adj|id=9752527946}}</ref> {{surf|en|crucifer|-ous}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cruciferous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stereotype",
    "surface": "stereotype",
    "ipa": {
      "uk": "/ˈstɛɹ.i.əˌtaɪp/",
      "us": "/ˈstɛɹ.i.əˌtaɪp/"
    },
    "pos": "n",
    "rootIds": [
      "stere"
    ],
    "cefr": "B2",
    "frequencyRank": 7500,
    "difficulty": 2,
    "gloss": "老套，刻板印象",
    "decomposition": [
      {
        "form": "stereotyp",
        "lemma": "στερεός",
        "type": "root",
        "lang": "greek",
        "coreImage": "坚实·立体"
      },
      {
        "form": "type",
        "lemma": "τύπος（铸型、印记）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "铸出来的印记"
      }
    ],
    "morphemeGloss": "stereo-(希腊 στερεός「坚实、实心的」) + type(τύπος 铸型、印记)：用实心铅版浇铸出的同一枚印版 → 反复压印出的固定模式 → 老套、刻板印象",
    "mnemonic": "老式印刷厂里一块沉甸甸的铅版压出一千张一模一样的海报——stereo(实心) + type(印版) = stereotype，后来比喻“一个模子刻出来的偏见”",
    "examples": [
      {
        "en": "Calling every engineering student shy is a stereotype that ignores how different their personalities really are.",
        "zh": "说每个工科学生都内向是一种刻板印象，忽视了他们性格上的真实差异。"
      }
    ],
    "collocations": [
      "gender stereotype",
      "break a stereotype",
      "reinforce stereotypes",
      "a racial stereotype"
    ],
    "synonyms": [
      "cliché",
      "fixed image",
      "preconception"
    ],
    "antonyms": [
      "individual judgment"
    ],
    "cognates": [
      "stereoscope",
      "stereophonic",
      "stereotomy",
      "stereometry"
    ],
    "irregularities": [
      "root-teaching-required：stereotype 是 στερεός「坚实·立体」根 B2 名词入口——stereo-(实心) + type(铸型) 把“刻板印象”还原成“用实心铅版压印出的同一枚印记”，学生由此抓住 stereo- = 实心/立体，再进 stereoscope / stereophonic / stereotomy / stereometry 就有共同抓手。",
      "词源引文：stereotype 借自法语 stéréotype，本义印刷术语（1817）；cache 原文写明“老套、公式化、过度简化的观念”义项录于 1922 年 Walter Lippmann《Public Opinion》——本义链“实心铅版 → 反复压印的固定印记 → 刻板印象”有原文支撑。",
      "术语边界：stereotype 作名词是“刻板印象”，作动词是“把…模式化”；与 stereotype printing(铅版印刷) 的本义同形，教学时先讲铅版再讲偏见，勿倒置。",
      "词频注记：frequencyRank 7500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stereotype'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:stéréotype|tree=1}}\n{{bor+|en|fr|stéréotype|pos=adjective}},<ref name=\"OED\">{{R:OED Online|pos=''n.'' and ''adj.''|noformat=1|id=7045181567}}</ref> equivalent to {{af|en|stereo-|type}}. Printing sense is from 1817; the “conventional, formulaic, and oversimplified conception, opinion, or image” sense is recorded from 1922 in {{w|Walter Lippmann}}’s book ''[[w:Public Opinion (book)|Public Opinion]]''.<ref>{{R:Etymonline|accessdate=12 November 2020}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/stereotype",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stereoscope",
    "surface": "stereoscope",
    "ipa": {
      "uk": "/ˈstɛɹioʊ̯skoʊ̯p/",
      "us": "/ˈstɛɹioʊ̯skoʊ̯p/"
    },
    "pos": "n",
    "rootIds": [
      "stere"
    ],
    "cefr": "C2",
    "frequencyRank": 72000,
    "difficulty": 3,
    "gloss": "实体镜（看立体照片的仪器）",
    "decomposition": [
      {
        "form": "stereoscop",
        "lemma": "στερεός",
        "type": "root",
        "lang": "greek",
        "coreImage": "坚实·立体"
      },
      {
        "form": "scope",
        "lemma": "σκοπεῖν（观看）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "观看的仪器"
      }
    ],
    "morphemeGloss": "stereo-(坚实、立体) + -scope(σκοπεῖν 观看的仪器)：用来看立体影像的仪器 → 实体镜，透过它两张平面照片会合成一幅有纵深的图像",
    "mnemonic": "维多利亚时代照相馆里那台双镜头木盒子——凑上去一看，平平的巴黎街景忽然鼓了起来，那就是 stereoscope",
    "examples": [
      {
        "en": "Visitors at the fair peered through a Victorian stereoscope and watched two flat photographs merge into one raised image.",
        "zh": "博览会上的游客透过一台维多利亚时代的实体镜，看着两张平面照片合成了一幅凸起的图像。"
      }
    ],
    "collocations": [
      "handheld stereoscope",
      "a pair of stereoscope cards",
      "view through a stereoscope"
    ],
    "synonyms": [
      "stereoscopic viewer",
      "3-D viewer"
    ],
    "cognates": [
      "stereotype",
      "stereophonic",
      "stereotomy",
      "stereometry"
    ],
    "irregularities": [
      "词源引文：stereoscope = stereo + scope 的组合式，cache 原文以 confix 形式给出；scope 同见于 telescope / microscope / periscope。",
      "术语边界：stereoscope 是“看立体照片的仪器”，stereoscopic 是其形容词“实体镜的、立体视觉的”；与 telescope(望远镜)、microscope(显微镜) 同 -scope 但观看对象不同。",
      "词频注记：frequencyRank 72000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stereoscope'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|stereo|scope}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/stereoscope",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stereophonic",
    "surface": "stereophonic",
    "ipa": {
      "uk": "/ˌstɛɹi.əˈfɒnɪk/",
      "us": "/ˌstɛɹi.əˈfɑnɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "stere"
    ],
    "cefr": "C2",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "立体声的",
    "decomposition": [
      {
        "form": "stereophon",
        "lemma": "στερεός",
        "type": "root",
        "lang": "greek",
        "coreImage": "坚实·立体"
      },
      {
        "form": "ic",
        "lemma": "φωνή（声音）+ -ikos",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与立体声音有关的"
      }
    ],
    "morphemeGloss": "stereo-(立体) + -phonic(希腊 φωνή「声音」+ -ikos 与…有关的)：声音有立体空间感的 → 立体声的，即左右声道分开放送、有方位与层次的声音",
    "mnemonic": "戴上耳机听现场录音，左边鼓手右边小提琴，中间指挥咳嗽——stereo(立体) + phonic(声音) = stereophonic",
    "examples": [
      {
        "en": "The concert hall’s stereophonic system lets listeners hear the violins on the left and the cellos on the right.",
        "zh": "音乐厅的立体声系统让听众听见小提琴在左、大提琴在右。"
      }
    ],
    "collocations": [
      "stereophonic sound",
      "stereophonic recording",
      "a stereophonic receiver"
    ],
    "synonyms": [
      "stereo",
      "spatial sound"
    ],
    "antonyms": [
      "monophonic"
    ],
    "cognates": [
      "stereotype",
      "stereoscope",
      "stereotomy",
      "stereometry"
    ],
    "irregularities": [
      "词源引文：stereophonic 由 stereo + phonic 组合而成，cache 原文注明 by analogy with stereoscopic——仿“立体视觉”造出“立体声音”。",
      "术语边界：stereophonic 是正式形容词，日常更常说 stereo；与 monophonic(单声道) 相对，与 surround sound(环绕声，多于两声道) 是不同层级的概念。",
      "词频注记：frequencyRank 55000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stereophonic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{con|en|stereo|phonic}}, by analogy with [[stereoscopic]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/stereophonic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stereotomy",
    "surface": "stereotomy",
    "ipa": {
      "uk": "/stɛɹiːˈɒtəmi/",
      "us": "/stɛɹiːˈɒtəmi/"
    },
    "pos": "n",
    "rootIds": [
      "stere"
    ],
    "cefr": "C2",
    "frequencyRank": 95000,
    "difficulty": 3,
    "gloss": "实体切割术（切石、解剖切片技艺）",
    "decomposition": [
      {
        "form": "stereotom",
        "lemma": "στερεός",
        "type": "root",
        "lang": "greek",
        "coreImage": "坚实·立体"
      },
      {
        "form": "y",
        "lemma": "τομία（切割）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "切割的技艺"
      }
    ],
    "morphemeGloss": "stereo-(固体、实体) + -tomy(希腊 τέμνειν 切割的技艺)：对固体进行切割的技艺 → 实体切割术，尤指把整块石材切成拱券石、解剖学中的切片术",
    "mnemonic": "石匠把一整块大理石按弧线切成十几块楔形拱石，拼起来就是穹顶——stereo(固体) + tomy(切) = stereotomy",
    "examples": [
      {
        "en": "The mason’s course in stereotomy taught him to cut solid stone into the wedge-shaped blocks used in a vaulted ceiling.",
        "zh": "石匠的实体切割术课程教会他把整块石头切成用于拱顶的楔形石块。"
      }
    ],
    "collocations": [
      "descriptive stereotomy",
      "stereotomy of stone",
      "anatomy stereotomy"
    ],
    "synonyms": [
      "solid cutting",
      "sectional cutting"
    ],
    "cognates": [
      "stereotype",
      "stereoscope",
      "stereophonic",
      "stereometry"
    ],
    "irregularities": [
      "词源引文：stereotomy 经法语 stéréotomie，等价于 stereo- + -tomy，cache 原文以 affix 形式给出；-tomy 同见于 anatomy / appendectomy。",
      "术语边界：stereotomy 是“对固体（石材、解剖标本）的切割术”，与 lobotomy(脑叶切断术)、tonsillectomy(扁桃体切除) 的 -tomy 同尾但对象是实体材料或器官切面；stereotactic(立体定向的，脑外科) 拼写相近但属另一词。",
      "词频注记：frequencyRank 95000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stereotomy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|fr|stéréotomie}}, equivalent to {{af|en|stereo-|-tomy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/stereotomy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "stereometry",
    "surface": "stereometry",
    "ipa": {
      "uk": "/stɛɹiːˈɒmətɹi/",
      "us": "/stɛɹiːˈɒmətɹi/"
    },
    "pos": "n",
    "rootIds": [
      "stere"
    ],
    "cefr": "C2",
    "frequencyRank": 98000,
    "difficulty": 3,
    "gloss": "体积测定，立体几何测量",
    "decomposition": [
      {
        "form": "stereometr",
        "lemma": "στερεός",
        "type": "root",
        "lang": "greek",
        "coreImage": "坚实·立体"
      },
      {
        "form": "y",
        "lemma": "μετρία（测量）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "测量的学问"
      }
    ],
    "morphemeGloss": "stereo-(固体、立体) + -metry(希腊 μετρία 测量)：对立体物的测量 → 体积测定、立体几何测量，即测定实体的体积、容积与密度",
    "mnemonic": "装修师傅量完台面的长宽还要乘厚度算立方米——stereo(立体) + metry(测量) = stereometry，量的是“占多大地方”",
    "examples": [
      {
        "en": "To calculate the granite countertop’s volume, the installer relied on stereometry rather than guessing from its surface area.",
        "zh": "为了算出花岗岩台面的体积，安装师傅依靠体积测定，而不是凭表面积估算。"
      }
    ],
    "collocations": [
      "lunar stereometry",
      "stereometry of solids",
      "planetary stereometry"
    ],
    "synonyms": [
      "solid mensuration",
      "volumetry"
    ],
    "cognates": [
      "stereotype",
      "stereoscope",
      "stereophonic",
      "stereotomy"
    ],
    "irregularities": [
      "词源引文：stereometry 经拉丁，源自希腊 στερεομετρία，cache 原文写明 from Greek στερεός(solid)——“对固体的测量”。",
      "术语边界：stereometry 测的是立体的体积与容积，geometry(几何) 是更宽的学科；symmetry(对称) 拼写相近但与 stereo- 无关，勿混。",
      "词频注记：frequencyRank 98000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stereometry'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la-lat|-}}, from {{uder|en|grc|στερεομετρία}}, from {{m|grc|στερεός||solid}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/stereometry",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diuretic",
    "surface": "diuretic",
    "ipa": {
      "uk": "/daɪ(j)əˈɹɛtɪk/",
      "us": "/daɪ(j)əˈɹɛtɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "ur"
    ],
    "cefr": "C1",
    "frequencyRank": 33000,
    "difficulty": 3,
    "gloss": "利尿的",
    "decomposition": [
      {
        "form": "di",
        "lemma": "δι-（通过、经由）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "通过、经由"
      },
      {
        "form": "diuret",
        "lemma": "οὐρέω / οὖρον / οὔρησις",
        "type": "root",
        "lang": "greek",
        "coreImage": "排尿·尿"
      },
      {
        "form": "ic",
        "lemma": "-ikos（与…有关的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与促进排尿有关的"
      }
    ],
    "morphemeGloss": "di-(希腊 δι- 通过、经由，此处表排出) + -uret-(οὐρέω 排尿) + -ic(与…有关的)：促进尿液排出的 → 利尿的；名词用法指利尿剂",
    "mnemonic": "医生说“这药 diuretic，晚上少喝水”——吃完老想跑厕所，di-(排出) + uretic(排尿) 就是“让你多尿的”",
    "examples": [
      {
        "en": "The doctor warned that the new blood-pressure pill had a diuretic effect, so she should drink water before bed.",
        "zh": "医生提醒，这种新的降压药有利尿作用，所以她睡前要喝水。"
      }
    ],
    "collocations": [
      "a diuretic effect",
      "diuretic drugs",
      "mildly diuretic",
      "prescribe a diuretic"
    ],
    "synonyms": [
      "urine-promoting",
      "aquaretic"
    ],
    "cognates": [
      "diuresis",
      "urea",
      "urethra",
      "urology"
    ],
    "irregularities": [
      "词源引文：diuretic 经中古英语 diuretyk、古法语 diuretique，最终源自希腊 διουρητικός，cache 原文给出 diuresis + -etic 的组合式；形态上可析为 δι- + οὐρέω。",
      "术语边界：台账本词 pos=adj（利尿的），医学语境常作名词“利尿剂”(prescribe a diuretic)；本根不含 uroboros(衔尾蛇) 等尾义词，ur- 始终是排尿链。",
      "词频注记：frequencyRank 33000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diuretic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|diuretyk}}, from {{der|en|fro|diuretique}}; ultimately from {{der|en|grc|διουρητικός}}. {{surf|en|diuresis|-etic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/diuretic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diuresis",
    "surface": "diuresis",
    "ipa": {
      "uk": "/ˌdaɪjʊˈɹiːsɪs/",
      "us": "/ˌdaɪjʊˈɹiːsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "ur"
    ],
    "cefr": "C1",
    "frequencyRank": 58000,
    "difficulty": 3,
    "gloss": "利尿作用，多尿",
    "decomposition": [
      {
        "form": "di",
        "lemma": "δι-（通过、经由）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "通过、经由"
      },
      {
        "form": "diures",
        "lemma": "οὐρέω / οὖρον / οὔρησις",
        "type": "root",
        "lang": "greek",
        "coreImage": "排尿·尿"
      },
      {
        "form": "is",
        "lemma": "-sis（过程、状态名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "排尿的过程"
      }
    ],
    "morphemeGloss": "di-(δι- 通过、排出) + -ures-(διουρέω 排尿) + -is(-σις 过程、状态名词尾)：尿液被排出的过程 → 利尿作用、多尿；diuresis 是现象，diuretic 是造成它的性质或药物",
    "mnemonic": "打完点滴后病人一小时跑三趟厕所，护士在病历上写下 diuresis——-sis 把“多尿”记成一个生理过程",
    "examples": [
      {
        "en": "After the intravenous drip, the patient experienced rapid diuresis and needed help reaching the bathroom every hour.",
        "zh": "输液之后，患者出现快速利尿，每隔一小时就要人扶着去卫生间。"
      }
    ],
    "collocations": [
      "osmotic diuresis",
      "induce diuresis",
      "salt and water diuresis"
    ],
    "synonyms": [
      "increased urine output",
      "profuse urination"
    ],
    "cognates": [
      "diuretic",
      "urea",
      "urethra",
      "urology"
    ],
    "irregularities": [
      "词源引文：diuresis 经近代拉丁 diūrēsis，源自希腊 διουρέω(to urinate) + -σις，cache 原文另注形态上可析为 δι- + οὐρέω。",
      "术语边界：diuresis 是“排尿增多”这一过程/状态(名词)，diuretic 是“利尿的”(台账 adj) 或“利尿剂”——一个是现象，一个是属性或干预手段，勿互换；-sis 名词尾也见于 analysis / mitosis。",
      "词频注记：frequencyRank 58000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diuresis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la-new|diūrēsis}}, from {{der|en|grc|διουρέω|t=to urinate}} + {{m|grc|-σις}}.\n\nMorphologically, {{m|grc|δῐουρέω}} can be analysed as {{m|grc|δι-}} + {{m|grc|οὐρέω}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/diuresis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "urea",
    "surface": "urea",
    "ipa": {
      "uk": "/jʊˈɹiːə/",
      "us": "/jʊˈɹiə/"
    },
    "pos": "n",
    "rootIds": [
      "ur"
    ],
    "cefr": "C1",
    "frequencyRank": 26000,
    "difficulty": 2,
    "gloss": "尿素",
    "decomposition": [
      {
        "form": "ure",
        "lemma": "οὐρέω / οὖρον / οὔρησις",
        "type": "root",
        "lang": "greek",
        "coreImage": "排尿·尿"
      },
      {
        "form": "-a",
        "lemma": "-a（化学物质名尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "化学物名"
      }
    ],
    "morphemeGloss": "ure-(希腊 οὖρον 尿，经法语 urée、拉丁) + -a(化学物质名尾)：从尿中分离出的含氮废物 → 尿素，哺乳动物蛋白质代谢的主要终产物",
    "mnemonic": "化肥袋上印着 Urea 46%——农民撒的正是尿素，它最早就是从尿里熬出来的那种白色结晶",
    "examples": [
      {
        "en": "The lab measured the amount of urea in the blood sample to check how well the patient’s kidneys were filtering waste.",
        "zh": "化验室测定了血样中的尿素含量，以检查患者的肾脏过滤废物的效率。"
      }
    ],
    "collocations": [
      "blood urea nitrogen",
      "urea cycle",
      "urea fertilizer",
      "serum urea"
    ],
    "synonyms": [
      "carbamide"
    ],
    "cognates": [
      "diuretic",
      "diuresis",
      "urethra",
      "urology"
    ],
    "irregularities": [
      "词源引文：urea 经拉丁、法语 urée，源自希腊 οὖρον(urine)，cache 原文给出 urine → urée → urea 的完整借入链。",
      "术语边界：urea(尿素) 是体内含氮代谢废物，urea nitrogen(BUN) 是临床指标；与 uric acid(尿酸，来自嘌呤代谢) 不是同一种物质，两者都经肾排出但来源与临床意义不同。",
      "词频注记：frequencyRank 26000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'urea'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|la-new:-<ety:der<fr:urée<ety:der<grc:οὖρον<id:urine>>>>>|tree=1}}\nFrom {{der|en|la-new|-}}, from {{der|en|fr|urée}}, from {{der|en|grc|οὖρον||urine}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/urea",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "urethra",
    "surface": "urethra",
    "ipa": {
      "uk": "/jʊəˈɹiːθɹə/",
      "us": "/jʊˈɹiθɹə/"
    },
    "pos": "n",
    "rootIds": [
      "ur"
    ],
    "cefr": "C1",
    "frequencyRank": 31000,
    "difficulty": 3,
    "gloss": "尿道",
    "decomposition": [
      {
        "form": "urethr",
        "lemma": "οὐρέω / οὖρον / οὔρησις",
        "type": "root",
        "lang": "greek",
        "coreImage": "排尿·尿"
      },
      {
        "form": "-a",
        "lemma": "-a（解剖名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "排尿的管道"
      }
    ],
    "morphemeGloss": "urethr-(希腊 οὐρήθρα 尿液通道 < οὐρέω 排尿) + -a(解剖名词尾)：尿液流出的管道 → 尿道；拉丁作 ūrēthra，1634 年起见于英语",
    "mnemonic": "解剖图上从膀胱通到体外的那根细管标注着 Urethra——oure(尿) + -thra(管道)，尿的“出口”",
    "examples": [
      {
        "en": "The infection travelled up the urethra and caused a burning sensation each time the patient urinated.",
        "zh": "感染沿尿道上行，患者每次排尿都有灼痛感。"
      }
    ],
    "collocations": [
      "female urethra",
      "urethral stricture",
      "catheterize the urethra"
    ],
    "synonyms": [
      "urinary passage"
    ],
    "cognates": [
      "diuretic",
      "diuresis",
      "urea",
      "urology"
    ],
    "irregularities": [
      "词源引文：urethra 为拉丁借词 ūrēthra，源自希腊 οὐρήθρα(the passage for urine) < οὐρέω(to make water)，cache 原文注明 1634 年起录于英语，并给出词根 *h₁wers-。",
      "术语边界：urethra(尿道) 是排出尿液的管道，ureter(输尿管) 是肾到膀胱的管道，两者英文仅差一个字母却位置不同——urethra 在膀胱之后、体外之前，ureter 在肾与膀胱之间。",
      "词频注记：frequencyRank 31000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'urethra'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₁wers-}}\n{{ety|en|:lbor|la:ūrēthra|tree=1}}\n{{lbor|en|la|ūrēthra}}, from {{der|en|grc|οὐρήθρα|t=the passage for urine}}, from {{m|grc|οὐρέω|t=to make water}}. Recorded in English since 1634.",
      "sourceUrl": "https://en.wiktionary.org/wiki/urethra",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "urology",
    "surface": "urology",
    "ipa": {
      "uk": "/jʊəˈɹɒlədʒi/",
      "us": "/jʊəˈɹɒlədʒi/"
    },
    "pos": "n",
    "rootIds": [
      "ur"
    ],
    "cefr": "C1",
    "frequencyRank": 36000,
    "difficulty": 3,
    "gloss": "泌尿学，泌尿科",
    "decomposition": [
      {
        "form": "urol",
        "lemma": "οὐρέω / οὖρον / οὔρησις",
        "type": "root",
        "lang": "greek",
        "coreImage": "排尿·尿"
      },
      {
        "form": "-ogy",
        "lemma": "-logia（学科）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "研究尿液与泌尿系统的学科"
      }
    ],
    "morphemeGloss": "uro-(希腊 οὖρον 尿) + -logy(-logia 学科)：研究尿液与泌尿系统的学科 → 泌尿学、泌尿外科；覆盖肾、输尿管、膀胱、尿道与男性生殖器官",
    "mnemonic": "医院电梯楼层牌上 Urology 旁边画着一颗肾——uro(尿) + logy(学科)，整条产尿排尿的流水线都归它管",
    "examples": [
      {
        "en": "He spent six years studying urology before joining a clinic that treats kidney stones and prostate conditions.",
        "zh": "他花了六年研究泌尿学，之后加入一家治疗肾结石和前列腺疾病的诊所。"
      }
    ],
    "collocations": [
      "department of urology",
      "pediatric urology",
      "board certification in urology"
    ],
    "synonyms": [
      "urinary tract medicine"
    ],
    "cognates": [
      "diuretic",
      "diuresis",
      "urea",
      "urethra"
    ],
    "irregularities": [
      "词源引文：urology = uro-(urine) + -logy，cache 原文以 affix 组合式给出；uro- 同见于 urology / urogenital。",
      "术语边界：urology 涵盖泌尿系统外科与男科，nephrology(肾脏内科) 只管肾的内科问题——肾结石的手术归 urology，肾衰竭的内科管理偏 nephrology；本根无尾义词，uroboros 不在此族。",
      "词频注记：frequencyRank 36000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'urology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|uro-<id:urine>|-logy|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/urology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-gastric",
    "type": "meaning-mcq",
    "wordIds": [
      "gastric"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gastric",
    "options": [
      "胃肠病学",
      "胃的；胃部的",
      "腹足动物（如蜗牛、蛞蝓）",
      "腹裂（先天腹壁缺损）"
    ],
    "optionWordIds": [
      "gastroenterology",
      "gastric",
      "gastropod",
      "gastroschisis"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-gastric",
    "type": "spell",
    "wordIds": [
      "gastric"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "胃的；胃部的",
    "rootHint": "gastr = 胃·腹腔",
    "accepted": [
      "gastric"
    ]
  },
  {
    "id": "cloze-gastr-gastric",
    "type": "cloze",
    "wordIds": [
      "gastric"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The biopsy confirmed that the ulcer lining her stomach was ______ in origin.",
    "requiredPos": "adj",
    "correctWordId": "gastric",
    "options": [
      "gastropod",
      "gastric",
      "gastroenterology",
      "gastronomy"
    ]
  },
  {
    "id": "mcq-gastronomy",
    "type": "meaning-mcq",
    "wordIds": [
      "gastronomy"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gastronomy",
    "options": [
      "胃的；胃部的",
      "腹裂（先天腹壁缺损）",
      "美食学，烹饪艺术",
      "胃肠病学"
    ],
    "optionWordIds": [
      "gastric",
      "gastroschisis",
      "gastronomy",
      "gastroenterology"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-gastronomy",
    "type": "spell",
    "wordIds": [
      "gastronomy"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "美食学，烹饪艺术",
    "rootHint": "gastr = 胃·腹腔",
    "accepted": [
      "gastronomy"
    ]
  },
  {
    "id": "cloze-gastr-gastronomy",
    "type": "cloze",
    "wordIds": [
      "gastronomy"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her degree in ______ taught her to pair regional cheeses with the wines grown on the same hillsides.",
    "requiredPos": "n",
    "correctWordId": "gastronomy",
    "options": [
      "resilient",
      "gastronomy",
      "conspire",
      "gastric"
    ]
  },
  {
    "id": "mcq-gastropod",
    "type": "meaning-mcq",
    "wordIds": [
      "gastropod"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gastropod",
    "options": [
      "胃肠病学",
      "腹裂（先天腹壁缺损）",
      "腹足动物（如蜗牛、蛞蝓）",
      "胃的；胃部的"
    ],
    "optionWordIds": [
      "gastroenterology",
      "gastroschisis",
      "gastropod",
      "gastric"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-gastropod",
    "type": "spell",
    "wordIds": [
      "gastropod"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "腹足动物（如蜗牛、蛞蝓）",
    "rootHint": "gastr = 胃·腹腔",
    "accepted": [
      "gastropod"
    ]
  },
  {
    "id": "cloze-gastr-gastropod",
    "type": "cloze",
    "wordIds": [
      "gastropod"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A garden snail is a ______ because it crawls on one muscular foot with its stomach packed above that foot.",
    "requiredPos": "n",
    "correctWordId": "gastropod",
    "options": [
      "gastropod",
      "gastric",
      "minuscule",
      "interplanetary"
    ]
  },
  {
    "id": "mcq-gastroenterology",
    "type": "meaning-mcq",
    "wordIds": [
      "gastroenterology"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gastroenterology",
    "options": [
      "胃的；胃部的",
      "胃肠病学",
      "腹裂（先天腹壁缺损）",
      "美食学，烹饪艺术"
    ],
    "optionWordIds": [
      "gastric",
      "gastroenterology",
      "gastroschisis",
      "gastronomy"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-gastroenterology",
    "type": "spell",
    "wordIds": [
      "gastroenterology"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "胃肠病学",
    "rootHint": "gastr = 胃·腹腔",
    "accepted": [
      "gastroenterology"
    ]
  },
  {
    "id": "cloze-gastr-gastroenterology",
    "type": "cloze",
    "wordIds": [
      "gastroenterology"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After four years of training in ______, Dr. Lee specialized in treating inflammatory bowel disease.",
    "requiredPos": "n",
    "correctWordId": "gastroenterology",
    "options": [
      "gastroenterology",
      "cognate",
      "nominal",
      "gastric"
    ]
  },
  {
    "id": "mcq-gastroschisis",
    "type": "meaning-mcq",
    "wordIds": [
      "gastroschisis"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gastroschisis",
    "options": [
      "美食学，烹饪艺术",
      "腹裂（先天腹壁缺损）",
      "腹足动物（如蜗牛、蛞蝓）",
      "胃的；胃部的"
    ],
    "optionWordIds": [
      "gastronomy",
      "gastroschisis",
      "gastropod",
      "gastric"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-gastroschisis",
    "type": "spell",
    "wordIds": [
      "gastroschisis"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "腹裂（先天腹壁缺损）",
    "rootHint": "gastr = 胃·腹腔",
    "accepted": [
      "gastroschisis"
    ]
  },
  {
    "id": "cloze-gastr-gastroschisis",
    "type": "cloze",
    "wordIds": [
      "gastroschisis"
    ],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Surgeons closed the newborn’s open abdominal wall within hours of birth, a repair usually prompted by ______.",
    "requiredPos": "n",
    "correctWordId": "gastroschisis",
    "options": [
      "gastroschisis",
      "liberal",
      "gastric",
      "dement"
    ]
  },
  {
    "id": "mm-gastr",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "gastr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gastr' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gastr",
    "options": [
      "山峦·峰",
      "线条·直线",
      "胃·腹腔",
      "首先·初始"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-topic",
    "type": "meaning-mcq",
    "wordIds": [
      "topic"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "topic",
    "options": [
      "反乌托邦，噩梦般的社会",
      "园艺造型，绿雕",
      "同位素",
      "话题，题目"
    ],
    "optionWordIds": [
      "dystopia",
      "topiary",
      "isotope",
      "topic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-topic",
    "type": "spell",
    "wordIds": [
      "topic"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "话题，题目",
    "rootHint": "top = 地点·场所",
    "accepted": [
      "topic"
    ]
  },
  {
    "id": "cloze-top-topic",
    "type": "cloze",
    "wordIds": [
      "topic"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ for this week’s seminar is marine conservation, and every speaker must address it directly.",
    "requiredPos": "n",
    "correctWordId": "topic",
    "options": [
      "topic",
      "prescribe",
      "androgynous",
      "rejoin"
    ]
  },
  {
    "id": "mcq-utopia",
    "type": "meaning-mcq",
    "wordIds": [
      "utopia"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "utopia",
    "options": [
      "乌托邦，理想国",
      "话题，题目",
      "反乌托邦，噩梦般的社会",
      "园艺造型，绿雕"
    ],
    "optionWordIds": [
      "utopia",
      "topic",
      "dystopia",
      "topiary"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-utopia",
    "type": "spell",
    "wordIds": [
      "utopia"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "乌托邦，理想国",
    "rootHint": "top = 地点·场所",
    "accepted": [
      "utopia"
    ]
  },
  {
    "id": "cloze-top-utopia",
    "type": "cloze",
    "wordIds": [
      "utopia"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The reformers kept chasing an economic ______, but every policy they tried left ordinary families worse off.",
    "requiredPos": "n",
    "correctWordId": "utopia",
    "options": [
      "spermatic",
      "trite",
      "suspend",
      "utopia"
    ]
  },
  {
    "id": "mcq-dystopia",
    "type": "meaning-mcq",
    "wordIds": [
      "dystopia"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dystopia",
    "options": [
      "话题，题目",
      "反乌托邦，噩梦般的社会",
      "园艺造型，绿雕",
      "乌托邦，理想国"
    ],
    "optionWordIds": [
      "topic",
      "dystopia",
      "topiary",
      "utopia"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-dystopia",
    "type": "spell",
    "wordIds": [
      "dystopia"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "反乌托邦，噩梦般的社会",
    "rootHint": "top = 地点·场所",
    "accepted": [
      "dystopia"
    ]
  },
  {
    "id": "cloze-top-dystopia",
    "type": "cloze",
    "wordIds": [
      "dystopia"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The novel paints a climate ______ where water is rationed by the state and private gardens are illegal.",
    "requiredPos": "n",
    "correctWordId": "dystopia",
    "options": [
      "pastoral",
      "quash",
      "digest",
      "dystopia"
    ]
  },
  {
    "id": "mcq-isotope",
    "type": "meaning-mcq",
    "wordIds": [
      "isotope"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "isotope",
    "options": [
      "园艺造型，绿雕",
      "乌托邦，理想国",
      "同位素",
      "反乌托邦，噩梦般的社会"
    ],
    "optionWordIds": [
      "topiary",
      "utopia",
      "isotope",
      "dystopia"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-isotope",
    "type": "spell",
    "wordIds": [
      "isotope"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "同位素",
    "rootHint": "top = 地点·场所",
    "accepted": [
      "isotope"
    ]
  },
  {
    "id": "cloze-top-isotope",
    "type": "cloze",
    "wordIds": [
      "isotope"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Each ______ of carbon occupies the same position in the periodic table but carries a different number of neutrons.",
    "requiredPos": "n",
    "correctWordId": "isotope",
    "options": [
      "turbid",
      "suggest",
      "contend",
      "isotope"
    ]
  },
  {
    "id": "mcq-topiary",
    "type": "meaning-mcq",
    "wordIds": [
      "topiary"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "topiary",
    "options": [
      "园艺造型，绿雕",
      "乌托邦，理想国",
      "反乌托邦，噩梦般的社会",
      "话题，题目"
    ],
    "optionWordIds": [
      "topiary",
      "utopia",
      "dystopia",
      "topic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-topiary",
    "type": "spell",
    "wordIds": [
      "topiary"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "园艺造型，绿雕",
    "rootHint": "top = 地点·场所",
    "accepted": [
      "topiary"
    ]
  },
  {
    "id": "cloze-top-topiary",
    "type": "cloze",
    "wordIds": [
      "topiary"
    ],
    "rootIds": [
      "top"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The estate’s famous ______ turns ordinary boxwood hedges into peacocks, spirals, and chess-piece shapes.",
    "requiredPos": "n",
    "correctWordId": "topiary",
    "options": [
      "gravitate",
      "permanent",
      "oxygenate",
      "topiary"
    ]
  },
  {
    "id": "mm-top",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "top"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'top' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "top",
    "options": [
      "地点·场所",
      "放置·安置",
      "犬·忠犬",
      "放置·摆定"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-crucial",
    "type": "meaning-mcq",
    "wordIds": [
      "crucial"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "crucial",
    "options": [
      "钉十字架之刑；十字架受难",
      "至关重要的，决定性的",
      "使极度痛苦，折磨",
      "把…钉死在十字架上；严惩"
    ],
    "optionWordIds": [
      "crucifixion",
      "crucial",
      "excruciate",
      "crucify"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-crucial",
    "type": "spell",
    "wordIds": [
      "crucial"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "至关重要的，决定性的",
    "rootHint": "cruc = 十字·交叉",
    "accepted": [
      "crucial"
    ]
  },
  {
    "id": "cloze-cruc-crucial",
    "type": "cloze",
    "wordIds": [
      "crucial"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Whether the treaty passes this month is ______ to the future of trade between the two regions.",
    "requiredPos": "adj",
    "correctWordId": "crucial",
    "options": [
      "crucifixion",
      "crucify",
      "excruciate",
      "crucial"
    ]
  },
  {
    "id": "mcq-crucify",
    "type": "meaning-mcq",
    "wordIds": [
      "crucify"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "crucify",
    "options": [
      "至关重要的，决定性的",
      "把…钉死在十字架上；严惩",
      "使极度痛苦，折磨",
      "十字花科的（如白菜、油菜、芥菜）"
    ],
    "optionWordIds": [
      "crucial",
      "crucify",
      "excruciate",
      "cruciferous"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-crucify",
    "type": "spell",
    "wordIds": [
      "crucify"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "把…钉死在十字架上；严惩",
    "rootHint": "cruc = 十字·交叉",
    "accepted": [
      "crucify"
    ]
  },
  {
    "id": "cloze-cruc-crucify",
    "type": "cloze",
    "wordIds": [
      "crucify"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the historical drama, the captured rebels were ______ on wooden crosses at the city gate.",
    "requiredPos": "v",
    "correctWordId": "crucify",
    "options": [
      "crucify",
      "crucifixion",
      "cruciferous",
      "crucial"
    ]
  },
  {
    "id": "mcq-crucifixion",
    "type": "meaning-mcq",
    "wordIds": [
      "crucifixion"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "crucifixion",
    "options": [
      "十字花科的（如白菜、油菜、芥菜）",
      "把…钉死在十字架上；严惩",
      "钉十字架之刑；十字架受难",
      "至关重要的，决定性的"
    ],
    "optionWordIds": [
      "cruciferous",
      "crucify",
      "crucifixion",
      "crucial"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-crucifixion",
    "type": "spell",
    "wordIds": [
      "crucifixion"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "钉十字架之刑；十字架受难",
    "rootHint": "cruc = 十字·交叉",
    "accepted": [
      "crucifixion"
    ]
  },
  {
    "id": "cloze-cruc-crucifixion",
    "type": "cloze",
    "wordIds": [
      "crucifixion"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The museum’s exhibit on the ______ includes ancient nails, a crown of thorns, and a painted wooden cross.",
    "requiredPos": "n",
    "correctWordId": "crucifixion",
    "options": [
      "crucifixion",
      "excruciate",
      "crucial",
      "cruciferous"
    ]
  },
  {
    "id": "mcq-excruciate",
    "type": "meaning-mcq",
    "wordIds": [
      "excruciate"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "excruciate",
    "options": [
      "使极度痛苦，折磨",
      "把…钉死在十字架上；严惩",
      "十字花科的（如白菜、油菜、芥菜）",
      "钉十字架之刑；十字架受难"
    ],
    "optionWordIds": [
      "excruciate",
      "crucify",
      "cruciferous",
      "crucifixion"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-excruciate",
    "type": "spell",
    "wordIds": [
      "excruciate"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使极度痛苦，折磨",
    "rootHint": "cruc = 十字·交叉",
    "accepted": [
      "excruciate"
    ]
  },
  {
    "id": "cloze-cruc-excruciate",
    "type": "cloze",
    "wordIds": [
      "excruciate"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The acid burn continued to ______ his forearm long after the accident was treated.",
    "requiredPos": "v",
    "correctWordId": "excruciate",
    "options": [
      "excruciate",
      "crucifixion",
      "crucial",
      "cruciferous"
    ]
  },
  {
    "id": "mcq-cruciferous",
    "type": "meaning-mcq",
    "wordIds": [
      "cruciferous"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cruciferous",
    "options": [
      "使极度痛苦，折磨",
      "十字花科的（如白菜、油菜、芥菜）",
      "钉十字架之刑；十字架受难",
      "把…钉死在十字架上；严惩"
    ],
    "optionWordIds": [
      "excruciate",
      "cruciferous",
      "crucifixion",
      "crucify"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-cruciferous",
    "type": "spell",
    "wordIds": [
      "cruciferous"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "十字花科的（如白菜、油菜、芥菜）",
    "rootHint": "cruc = 十字·交叉",
    "accepted": [
      "cruciferous"
    ]
  },
  {
    "id": "cloze-cruc-cruciferous",
    "type": "cloze",
    "wordIds": [
      "cruciferous"
    ],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The farmer planted broccoli and kale in the same bed because both are ______ vegetables.",
    "requiredPos": "adj",
    "correctWordId": "cruciferous",
    "options": [
      "excruciate",
      "crucify",
      "crucifixion",
      "cruciferous"
    ]
  },
  {
    "id": "mm-cruc",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "cruc"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cruc' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cruc",
    "options": [
      "侧身·旁侧",
      "搬运",
      "毒液·毒害",
      "十字·交叉"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-stereotype",
    "type": "meaning-mcq",
    "wordIds": [
      "stereotype"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stereotype",
    "options": [
      "立体声的",
      "老套，刻板印象",
      "实体切割术（切石、解剖切片技艺）",
      "体积测定，立体几何测量"
    ],
    "optionWordIds": [
      "stereophonic",
      "stereotype",
      "stereotomy",
      "stereometry"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-stereotype",
    "type": "spell",
    "wordIds": [
      "stereotype"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "老套，刻板印象",
    "rootHint": "stere = 坚实·立体",
    "accepted": [
      "stereotype"
    ]
  },
  {
    "id": "cloze-stere-stereotype",
    "type": "cloze",
    "wordIds": [
      "stereotype"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Calling every engineering student shy is a ______ that ignores how different their personalities really are.",
    "requiredPos": "n",
    "correctWordId": "stereotype",
    "options": [
      "stereophonic",
      "stereotype",
      "apterous",
      "intranasal"
    ]
  },
  {
    "id": "mcq-stereoscope",
    "type": "meaning-mcq",
    "wordIds": [
      "stereoscope"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stereoscope",
    "options": [
      "体积测定，立体几何测量",
      "实体镜（看立体照片的仪器）",
      "立体声的",
      "实体切割术（切石、解剖切片技艺）"
    ],
    "optionWordIds": [
      "stereometry",
      "stereoscope",
      "stereophonic",
      "stereotomy"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-stereoscope",
    "type": "spell",
    "wordIds": [
      "stereoscope"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "实体镜（看立体照片的仪器）",
    "rootHint": "stere = 坚实·立体",
    "accepted": [
      "stereoscope"
    ]
  },
  {
    "id": "cloze-stere-stereoscope",
    "type": "cloze",
    "wordIds": [
      "stereoscope"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Visitors at the fair peered through a Victorian ______ and watched two flat photographs merge into one raised image.",
    "requiredPos": "n",
    "correctWordId": "stereoscope",
    "options": [
      "abnormal",
      "stereophonic",
      "heterogeneous",
      "stereoscope"
    ]
  },
  {
    "id": "mcq-stereophonic",
    "type": "meaning-mcq",
    "wordIds": [
      "stereophonic"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stereophonic",
    "options": [
      "实体切割术（切石、解剖切片技艺）",
      "立体声的",
      "老套，刻板印象",
      "实体镜（看立体照片的仪器）"
    ],
    "optionWordIds": [
      "stereotomy",
      "stereophonic",
      "stereotype",
      "stereoscope"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-stereophonic",
    "type": "spell",
    "wordIds": [
      "stereophonic"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "立体声的",
    "rootHint": "stere = 坚实·立体",
    "accepted": [
      "stereophonic"
    ]
  },
  {
    "id": "cloze-stere-stereophonic",
    "type": "cloze",
    "wordIds": [
      "stereophonic"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The concert hall’s ______ system lets listeners hear the violins on the left and the cellos on the right.",
    "requiredPos": "adj",
    "correctWordId": "stereophonic",
    "options": [
      "stereophonic",
      "stereometry",
      "stereoscope",
      "stereotype"
    ]
  },
  {
    "id": "mcq-stereotomy",
    "type": "meaning-mcq",
    "wordIds": [
      "stereotomy"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stereotomy",
    "options": [
      "实体切割术（切石、解剖切片技艺）",
      "老套，刻板印象",
      "实体镜（看立体照片的仪器）",
      "立体声的"
    ],
    "optionWordIds": [
      "stereotomy",
      "stereotype",
      "stereoscope",
      "stereophonic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-stereotomy",
    "type": "spell",
    "wordIds": [
      "stereotomy"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "实体切割术（切石、解剖切片技艺）",
    "rootHint": "stere = 坚实·立体",
    "accepted": [
      "stereotomy"
    ]
  },
  {
    "id": "cloze-stere-stereotomy",
    "type": "cloze",
    "wordIds": [
      "stereotomy"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The mason’s course in ______ taught him to cut solid stone into the wedge-shaped blocks used in a vaulted ceiling.",
    "requiredPos": "n",
    "correctWordId": "stereotomy",
    "options": [
      "accurate",
      "stereotomy",
      "stereophonic",
      "phonetic"
    ]
  },
  {
    "id": "mcq-stereometry",
    "type": "meaning-mcq",
    "wordIds": [
      "stereometry"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stereometry",
    "options": [
      "体积测定，立体几何测量",
      "实体镜（看立体照片的仪器）",
      "实体切割术（切石、解剖切片技艺）",
      "立体声的"
    ],
    "optionWordIds": [
      "stereometry",
      "stereoscope",
      "stereotomy",
      "stereophonic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-stereometry",
    "type": "spell",
    "wordIds": [
      "stereometry"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "体积测定，立体几何测量",
    "rootHint": "stere = 坚实·立体",
    "accepted": [
      "stereometry"
    ]
  },
  {
    "id": "cloze-stere-stereometry",
    "type": "cloze",
    "wordIds": [
      "stereometry"
    ],
    "rootIds": [
      "stere"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "To calculate the granite countertop’s volume, the installer relied on ______ rather than guessing from its surface area.",
    "requiredPos": "n",
    "correctWordId": "stereometry",
    "options": [
      "stereometry",
      "corporeal",
      "stereophonic",
      "meddle"
    ]
  },
  {
    "id": "mm-stere",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "stere"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stere' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stere",
    "options": [
      "神明·神性",
      "坚实·立体",
      "时间",
      "折叠·层叠"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-diuretic",
    "type": "meaning-mcq",
    "wordIds": [
      "diuretic"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diuretic",
    "options": [
      "尿道",
      "泌尿学，泌尿科",
      "尿素",
      "利尿的"
    ],
    "optionWordIds": [
      "urethra",
      "urology",
      "urea",
      "diuretic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-diuretic",
    "type": "spell",
    "wordIds": [
      "diuretic"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "利尿的",
    "rootHint": "ur = 排尿·尿",
    "accepted": [
      "diuretic"
    ]
  },
  {
    "id": "cloze-ur-diuretic",
    "type": "cloze",
    "wordIds": [
      "diuretic"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The doctor warned that the new blood-pressure pill had a ______ effect, so she should drink water before bed.",
    "requiredPos": "adj",
    "correctWordId": "diuretic",
    "options": [
      "urea",
      "diuretic",
      "diuresis",
      "urology"
    ]
  },
  {
    "id": "mcq-diuresis",
    "type": "meaning-mcq",
    "wordIds": [
      "diuresis"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diuresis",
    "options": [
      "利尿作用，多尿",
      "尿道",
      "泌尿学，泌尿科",
      "尿素"
    ],
    "optionWordIds": [
      "diuresis",
      "urethra",
      "urology",
      "urea"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-diuresis",
    "type": "spell",
    "wordIds": [
      "diuresis"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "利尿作用，多尿",
    "rootHint": "ur = 排尿·尿",
    "accepted": [
      "diuresis"
    ]
  },
  {
    "id": "cloze-ur-diuresis",
    "type": "cloze",
    "wordIds": [
      "diuresis"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the intravenous drip, the patient experienced rapid ______ and needed help reaching the bathroom every hour.",
    "requiredPos": "n",
    "correctWordId": "diuresis",
    "options": [
      "diuresis",
      "terrify",
      "verdant",
      "diuretic"
    ]
  },
  {
    "id": "mcq-urea",
    "type": "meaning-mcq",
    "wordIds": [
      "urea"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "urea",
    "options": [
      "利尿的",
      "尿素",
      "尿道",
      "泌尿学，泌尿科"
    ],
    "optionWordIds": [
      "diuretic",
      "urea",
      "urethra",
      "urology"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-urea",
    "type": "spell",
    "wordIds": [
      "urea"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "尿素",
    "rootHint": "ur = 排尿·尿",
    "accepted": [
      "urea"
    ]
  },
  {
    "id": "cloze-ur-urea",
    "type": "cloze",
    "wordIds": [
      "urea"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lab measured the amount of ______ in the blood sample to check how well the kidneys were filtering waste.",
    "requiredPos": "n",
    "correctWordId": "urea",
    "options": [
      "diuretic",
      "urea",
      "nomothetic",
      "contradict"
    ]
  },
  {
    "id": "mcq-urethra",
    "type": "meaning-mcq",
    "wordIds": [
      "urethra"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "urethra",
    "options": [
      "利尿的",
      "泌尿学，泌尿科",
      "尿道",
      "利尿作用，多尿"
    ],
    "optionWordIds": [
      "diuretic",
      "urology",
      "urethra",
      "diuresis"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-urethra",
    "type": "spell",
    "wordIds": [
      "urethra"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "尿道",
    "rootHint": "ur = 排尿·尿",
    "accepted": [
      "urethra"
    ]
  },
  {
    "id": "cloze-ur-urethra",
    "type": "cloze",
    "wordIds": [
      "urethra"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The infection travelled up the ______ and caused a burning sensation each time the patient urinated.",
    "requiredPos": "n",
    "correctWordId": "urethra",
    "options": [
      "diuretic",
      "volplane",
      "urethra",
      "accurate"
    ]
  },
  {
    "id": "mcq-urology",
    "type": "meaning-mcq",
    "wordIds": [
      "urology"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "urology",
    "options": [
      "尿素",
      "利尿作用，多尿",
      "泌尿学，泌尿科",
      "尿道"
    ],
    "optionWordIds": [
      "urea",
      "diuresis",
      "urology",
      "urethra"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-urology",
    "type": "spell",
    "wordIds": [
      "urology"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "泌尿学，泌尿科",
    "rootHint": "ur = 排尿·尿",
    "accepted": [
      "urology"
    ]
  },
  {
    "id": "cloze-ur-urology",
    "type": "cloze",
    "wordIds": [
      "urology"
    ],
    "rootIds": [
      "ur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He spent six years studying ______ before joining a clinic that treats kidney stones and prostate conditions.",
    "requiredPos": "n",
    "correctWordId": "urology",
    "options": [
      "urology",
      "discolor",
      "terrible",
      "diuretic"
    ]
  },
  {
    "id": "mm-ur",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ur' group-47"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ur",
    "options": [
      "排尿·尿",
      "色彩·染色",
      "同伴·结社",
      "耕作·栖居"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-gastr-gastric",
    "translation": "活检证实，她胃里那处溃疡属于胃源性。",
    "explanation": "was ______ in origin 要求填入一个作表语的形容词，说明溃疡的来源部位；gastr-(胃) + -ic(与…有关的) 即“胃的”，故选 gastric；gastroschisis 是腹壁裂开的病名名词，gastropod 是动物，gastroenterology 是学科名，gastronomy 是美食学，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-gastr-gastronomy",
    "translation": "她的美食学学位教会她把地方奶酪与产自同一片山坡的葡萄酒搭配起来。",
    "explanation": "Her degree in ______ 与 pair regional cheeses with the wines 要求填入一门关于食物搭配的学问；gastr-(胃、吃) + -onomy(知识体系) 即“美食学”，故选 gastronomy；gastroenterology 是治疗胃肠道疾病的医学学科，不是研究奶酪与酒搭配的领域，gastroschisis 是先天畸形，gastropod 是动物，gastric 是形容词，均不能被 degree in 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-gastr-gastropod",
    "translation": "菜园里的蜗牛是一种腹足动物，因为它靠一只肌肉足爬行，胃堆在那只足的上方。",
    "explanation": "A garden snail is a ______ 与 crawls on one muscular foot 要求填入动物类群名；gastr-(腹部) + -pod(πούς「足」) 即“腹足动物”，故选 gastropod；gastric 是形容词“胃的”，不能作 snail 的上位类名，gastronomy 是美食学，gastroenterology 是学科，gastroschisis 是畸形，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-gastr-gastroenterology",
    "translation": "经过四年胃肠病学培训，李医生专攻炎症性肠病的治疗。",
    "explanation": "training in ______ 与 specialized in treating inflammatory bowel disease 要求填入一个消化内科的医学学科；gastr-(胃) + entero-(肠) + -logy(学科) 即“胃肠病学”，故选 gastroenterology；gastronomy 是美食学，不会训练出治疗肠病的专科医生，gastroschisis 是一种病名，gastropod 是动物，gastric 是形容词，词性与语义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-gastr-gastroschisis",
    "translation": "医生在出生后几小时内为新生儿缝合了裂开的腹壁，这类手术通常是因腹裂而做的。",
    "explanation": "closed the newborn’s open abdominal wall 与 a repair usually prompted by ______ 要求填入导致腹壁裂开的先天病名；gastr-(腹壁) + -schisis(σχίσις「裂开」) 即“腹裂”，故选 gastroschisis；gastronomy 是美食学，与新生儿手术无关，gastropod 是动物，gastric 是形容词不能被 prompted by 选中，gastroenterology 是学科，不是这次修复的直接病因。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-top-topic",
    "translation": "本周研讨会的话题是海洋保护，每位发言人都必须直接切入它。",
    "explanation": "The ______ for this week’s seminar 与 every speaker must address it 要求填入研讨会上大家要谈的题目；top-(地点) + -ic(与…有关的)，把“摆在台面上供大家讨论的地方”即“话题”，故选 topic；utopia 是理想社会，dystopia 是噩梦社会，isotope 是化学概念，topiary 是园艺造型，语义都不合，且 utopia / dystopia / topiary 不能被 the … for this week’s seminar 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-top-utopia",
    "translation": "改革者们不断追逐一个经济乌托邦，可他们试过的每一项政策都让普通家庭的处境更糟。",
    "explanation": "kept chasing an economic ______ 与 every policy they tried left families worse off 要求填入一个被追逐却实现不了的完美社会蓝图；ou-(无) + -topi-(地点) 即“不存在的地方”→乌托邦，故选 utopia；dystopia 是“坏地方”，不会有人去“追逐”，isotope 是同位素，topiary 是绿雕，topic 是话题，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-top-dystopia",
    "translation": "这部小说描绘了一个气候反乌托邦：水由国家配给，私人花园被列为违法。",
    "explanation": "paints a climate ______ 与 water is rationed、private gardens are illegal 要求填入一个压抑、噩梦般的虚构社会；dys-(坏) + -topi-(地点) 即“坏的地方”→反乌托邦，故选 dystopia；utopia 是美好理想社会，与“水被配给、花园违法”的黑暗设定相反，isotope 是化学概念，topiary 是园艺，topic 是话题，均不能被 paints a climate 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-top-isotope",
    "translation": "碳的每一种同位素在周期表中都占同一个位置，却带有不同数量的中子。",
    "explanation": "Each ______ of carbon 与 occupies the same position in the periodic table 要求填入元素的一种原子形式；iso-(相等) + -top-(位置) 即“位置相等的”→同位素，故选 isotope；utopia / dystopia 是社会想象，topiary 是园艺造型，topic 是话题，都不是周期表里的东西，词义直接隔离。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-top-topiary",
    "translation": "这座庄园著名的园艺造型把普通的黄杨树篱修剪成了孔雀、螺旋和棋子的形状。",
    "explanation": "turns ordinary boxwood hedges into peacocks, spirals, and chess-piece shapes 要求填入把植物修剪成造型的园艺艺术；topiar-(τόπος 地点、景致) + -y(技艺) 即“园艺造型”，故选 topiary；topic 是话题，utopia / dystopia 是社会，isotope 是化学概念，都不能把树篱变成孔雀，语义与搭配都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-cruc-crucial",
    "translation": "这份条约能否在本月通过，对两个地区未来的贸易至关重要。",
    "explanation": "Whether the treaty passes this month is ______ to the future of trade 要求填入一个作表语、表示“对…至关重要”的形容词；cruci-(十字交叉点) + -al(与…有关的) 即“处在十字路口、必须抉择的”→至关重要的，故选 crucial；cruciferous 是“十字花科的”，与条约无关，crucify 是动词“钉十字架”，crucifixion 是“钉十字架之刑”，excruciate 是动词“折磨”，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-cruc-crucify",
    "translation": "在这部历史剧中，被俘的起义者在城门口被钉死在木制十字架上。",
    "explanation": "were ______ on wooden crosses at the city gate 要求填入一个以 on wooden crosses 为方式状语的及物动词被动式；crucif-(crux 十字架) + -y(施加刑罚) 即“钉上十字架”，故选 crucify；crucifixion 是名词“钉十字架之刑”，不能与 were 直接构成被动谓语，cruciferous 是形容词“十字花科的”，crucial 是形容词“重要的”，excruciate 是“使痛苦”而非“上十字架”，语义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-cruc-crucifixion",
    "translation": "博物馆关于钉十字架之刑的展品包括古代铁钉、荆棘冠和一具彩绘木十字架。",
    "explanation": "The museum’s exhibit on the ______ 与 includes ancient nails, a crown of thorns, and a wooden cross 要求填入那个受难事件的名称；crucifix-(被固定在十字架上的) + -ion(行为过程) 即“钉十字架之刑”，故选 crucifixion；crucify 是动词，不能作 exhibit on 的宾语中心语，cruciferous 是形容词“十字花科的”，crucial 是形容词“重要的”，excruciate 是动词“折磨”，词性与语义均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-cruc-excruciate",
    "translation": "那次事故处理过后很久，酸灼伤仍在折磨他的前臂。",
    "explanation": "continued to ______ his forearm 要求填入一个以身体部位为宾语的及物动词，表示持续施加剧痛；ex-(加强) + cruci-(crux 十字架酷刑) + -ate(动词尾) 即“像上十字架一样折磨”，故选 excruciate；crucify 是“钉十字架”这一具体刑罚，不是灼伤带来的疼痛作用，crucifixion 是名词“钉十字架之刑”，cruciferous / crucial 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-cruc-cruciferous",
    "translation": "农夫把西兰花和羽衣甘蓝种在同一畦里，因为它们都是十字花科蔬菜。",
    "explanation": "both are ______ vegetables 要求填入修饰 vegetables 的形容词，说明这两样菜的科属；crucifer-(crux 十字，花瓣呈十字) + -ous(具有…的) 即“十字花科的”，故选 cruciferous；crucial 是“至关重要的”，不会修饰 vegetables 表科属，crucify / crucifixion / excruciate 是动词或刑罚名词，词性直接隔离，语义也不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-stere-stereotype",
    "translation": "说每个工科学生都内向是一种刻板印象，忽视了他们性格上的真实差异。",
    "explanation": "is a ______ that ignores how different their personalities really are 要求填入一个以偏概全的固定观念；stereo-(实心铅版) + type(印版) 即“一个模子压出来的印记”→老套、刻板印象，故选 stereotype；stereoscope 是观看仪器，stereophonic 是形容词“立体声的”，stereotomy 是切割术，stereometry 是体积测定，语义都不合，且后四者不能被 is a … that ignores 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-stere-stereoscope",
    "translation": "博览会上的游客透过一台维多利亚时代的实体镜，看着两张平面照片合成了一幅凸起的图像。",
    "explanation": "peered through a Victorian ______ 与 watched two flat photographs merge into one raised image 要求填入一台能把平面照片看成立体的观片仪器；stereo-(立体) + -scope(观看仪器) 即“实体镜”，故选 stereoscope；stereophonic 是“立体声的”形容词，不能被 peered through 选中，stereotomy 是切割术，stereometry 是体积测定，stereotype 是刻板印象，都不是可供窥视的仪器。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-stere-stereophonic",
    "translation": "音乐厅的立体声系统让听众听见小提琴在左、大提琴在右。",
    "explanation": "______ system 与 hear the violins on the left and the cellos on the right 要求填入修饰系统、能分出左右方位的形容词；stereo-(立体) + -phonic(声音) 即“立体声的”，故选 stereophonic；stereoscope 是名词“实体镜”，stereotype 是名词“刻板印象”，stereotomy / stereometry 是名词学科，词性直接隔离，语义也不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-stere-stereotomy",
    "translation": "石匠的实体切割术课程教会他把整块石头切成用于拱顶的楔形石块。",
    "explanation": "The mason’s course in ______ 与 cut solid stone into the wedge-shaped blocks 要求填入一门关于切割固体石材的技艺；stereo-(固体) + -tomy(切割) 即“实体切割术”，故选 stereotomy；stereometry 是“体积测定”，不会教人动凿子切石头，stereoscope 是观片仪器，stereophonic 是形容词“立体声的”，stereotype 是刻板印象，词义与搭配均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-stere-stereometry",
    "translation": "为了算出花岗岩台面的体积，安装师傅依靠体积测定，而不是凭表面积估算。",
    "explanation": "To calculate the granite countertop’s volume 与 relied on ______ rather than guessing from its surface area 要求填入一种测定立体体积的方法；stereo-(立体) + -metry(测量) 即“体积测定”，故选 stereometry；stereotomy 是切割术，切石头不能得出体积，stereoscope 是观片仪器，stereophonic 是形容词“立体声的”，stereotype 是刻板印象，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-ur-diuretic",
    "translation": "医生提醒，这种新的降压药有利尿作用，所以她睡前要喝水。",
    "explanation": "had a ______ effect 与 drink water before bed 要求填入一个修饰 effect 的形容词，表示会让人排出更多尿液；di-(经由、排出) + -uret-(排尿) + -ic(与…有关的) 即“利尿的”，故选 diuretic；diuresis 是名词“利尿作用”，不能用 a … effect 的形容词位置选中，urea 是“尿素”、urethra 是“尿道”、urology 是“泌尿学”，均为名词且语义不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-ur-diuresis",
    "translation": "输液之后，患者出现快速利尿，每隔一小时就要人扶着去卫生间。",
    "explanation": "experienced rapid ______ 与 needed help reaching the bathroom every hour 要求填入一个表示排尿剧增的名词；di-(排出) + -ures-(排尿) + -is(-σις 过程) 即“利尿作用、多尿”，故选 diuresis；diuretic 是形容词“利尿的”（台账 pos=adj），不能跟在 rapid 后作 experienced 的宾语，urea 是化学物质，urethra 是管道，urology 是学科，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-ur-urea",
    "translation": "化验室测定了血样中的尿素含量，以检查患者的肾脏过滤废物的效率。",
    "explanation": "measured the amount of ______ in the blood sample 与 kidneys were filtering waste 要求填入血液中一种含氮代谢废物；ure-(οὖρον 尿) + -a(化学物质名尾) 即“尿素”，故选 urea；diuretic 是形容词“利尿的”，diuresis 是“利尿作用”这一过程，都不是血样中可被测量含量的物质，urethra 是管道，urology 是学科，语义与搭配均不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-ur-urethra",
    "translation": "感染沿尿道上行，患者每次排尿都有灼痛感。",
    "explanation": "travelled up the ______ 与 burning sensation each time the patient urinated 要求填入尿液流出所经、可被感染上行的管道；urethr-(οὐρήθρα 尿液通道) + -a(解剖名词尾) 即“尿道”，故选 urethra；urea 是尿素这种化学物质，不能“travelled up”，diuretic 是形容词，diuresis 是“利尿作用”这一过程，urology 是学科，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "questionId": "cloze-ur-urology",
    "translation": "他花了六年研究泌尿学，之后加入一家治疗肾结石和前列腺疾病的诊所。",
    "explanation": "spent six years studying ______ 与 treats kidney stones and prostate conditions 要求填入一个研究泌尿系统疾病、与肾结石和前列腺相关的医学学科；uro-(尿) + -logy(学科) 即“泌尿学”，故选 urology；diuresis 是“利尿作用”这一生理过程，不是可被“study six years”的学科，diuretic 是形容词“利尿的”，urea 是尿素这种物质，urethra 是尿道这条管道，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "gastr",
    "senses": [
      {
        "sense": "胃 → 胃部的",
        "gloss": "γαστήρ 胃 → 与胃有关的",
        "hook": "体检报告上胃的示意图旁印着 gastric ulcer",
        "words": [
          "gastric"
        ]
      },
      {
        "sense": "胃 → 关于吃的学问",
        "gloss": "γαστήρ 胃 + νόμος 法则 → 美食学",
        "hook": "分子料理节目里主厨把“吃”讲成一门有法则的学问",
        "words": [
          "gastronomy"
        ]
      },
      {
        "sense": "腹 → 腹足动物",
        "gloss": "γαστήρ 腹 + πούς 足 → 靠腹足爬行的软体动物",
        "hook": "蜗牛背着壳，胃和一只大脚都挤在腹部那一坨上",
        "words": [
          "gastropod"
        ]
      },
      {
        "sense": "胃 + 肠 → 消化专科",
        "gloss": "γαστήρ 胃 + ἔντερον 肠 + -λογία 学科",
        "hook": "消化内科门诊牌：从食道到肛门这条管道都归它管",
        "words": [
          "gastroenterology"
        ]
      },
      {
        "sense": "腹裂 → 先天畸形",
        "gloss": "γαστήρ 腹 + σχίσις 裂 → 腹壁先天裂开",
        "hook": "超声图上肠子泡在羊水里、挂在肚子外面的那张报告",
        "words": [
          "gastroschisis"
        ]
      }
    ],
    "memoryHook": "γαστήρ 胃·腹腔：gastric 是胃的，gastronomy 是关于胃与食物的学问，gastropod 是腹部长足的蜗牛，gastroenterology 是研究胃与肠的学科，gastroschisis 是腹壁裂开——五词都从“胃/腹”这一块长出来；-ic / -onomy / -pod / -enterology / -schisis 决定各自的分支方向。",
    "analogies": [
      "gastronomy 与 gastroenterology 同是“gastr- + 学科尾”，方向相反：前者管怎么吃得好，后者管吃坏了怎么治。",
      "gastropod 与 gastroschisis 都把 gastr- 当“腹部”，但一个讲动物的足，一个讲人的腹壁裂口。",
      "gastric 是唯一的 B2 形容词，其余四词都是名词——词性隔离本身就是一组辨析线索。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "rootId": "top",
    "senses": [
      {
        "sense": "摆在台面的地方 → 话题",
        "gloss": "τόπος 地点 → 供大家讨论的题目",
        "hook": "主持人敲敲白板：Today’s topic goes here",
        "words": [
          "topic"
        ]
      },
      {
        "sense": "不存在的地方 → 乌托邦",
        "gloss": "οὐ 无 + τόπος 地方 → 理想国",
        "hook": "旅游手册上那座地图上找不到的完美小岛",
        "words": [
          "utopia"
        ]
      },
      {
        "sense": "坏的地方 → 反乌托邦",
        "gloss": "δυσ- 坏 + τόπος 地方 → 噩梦社会",
        "hook": "《1984》里电幕无处不在的城市",
        "words": [
          "dystopia"
        ]
      },
      {
        "sense": "相等的位置 → 同位素",
        "gloss": "ἰσος 相等 + τόπος 位置 → 周期表同格的原子",
        "hook": "碳-12、碳-13、碳-14 挤在周期表同一个格子里",
        "words": [
          "isotope"
        ]
      },
      {
        "sense": "按景致摆放 → 绿雕",
        "gloss": "τόπιον 景致 < τόπος 地点 → 园艺造型",
        "hook": "庄园门口被剪成大象和孔雀的黄杨树",
        "words": [
          "topiary"
        ]
      }
    ],
    "memoryHook": "τόπος 地点·场所：摆在台面上的地方是 topic，不存在的地方是 utopia，坏地方是 dystopia，位置相等的是 isotope，把植物“放”成形的是 topiary——前缀 ou-/dys-/iso- 与后缀 -y 各自决定方向；注意 top- 与英语 top(顶端) 不同源。",
    "analogies": [
      "utopia 与 dystopia 是同一枚硬币两面：u- 实为 ou-(无)，dys- 是“坏”，都落在 -topia(地方) 上。",
      "utopia 与 isotope 都含 top-，一个去“无处”，一个讲“同一格”——top- 从不指“顶部”。",
      "topic 与 topiary 是本根仅有的两个“摆弄位置”的日常词：一个把话摆上台面，一个把植物摆成形。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "rootId": "cruc",
    "senses": [
      {
        "sense": "十字路口 → 至关重要",
        "gloss": "crux 十字交叉 → 必须抉择的决定性关口",
        "hook": "地图上两条主干道交叉点画着的那枚红圈",
        "words": [
          "crucial"
        ]
      },
      {
        "sense": "钉上十字架 → 处刑",
        "gloss": "crucifigere = crux + figere 钉住",
        "hook": "历史剧里士兵举起木梁的城门口",
        "words": [
          "crucify"
        ]
      },
      {
        "sense": "钉十字架之刑 → 受难",
        "gloss": "crucifixus 被固定在十字架上的 + -io 过程",
        "hook": "教堂彩窗上张开双臂贴在十字架上的那个人影",
        "words": [
          "crucifixion"
        ]
      },
      {
        "sense": "十字架酷刑 → 极度痛苦",
        "gloss": "ex- 加强 + cruciare 使受十字架刑",
        "hook": "牙医钻头一响、人从椅子上弹起来的那一下",
        "words": [
          "excruciate"
        ]
      },
      {
        "sense": "十字形花朵 → 十字花科",
        "gloss": "crucifer 十字形的 + -osus 具有…的",
        "hook": "白菜花开四片花瓣、两长两短摆成一个十字",
        "words": [
          "cruciferous"
        ]
      }
    ],
    "memoryHook": "crux / crucis 十字·交叉：十字路口的抉择是 crucial，把人钉上十字架是 crucify，那场刑罚是 crucifixion，像上十字架一样疼是 excruciate，花瓣排成十字的菜是 cruciferous——一切从“十字”与“交叉”长出来。",
    "analogies": [
      "crucify / crucifixion / excruciate 构成“刑罚三角”：动词“施刑”、名词“刑罚事件”、动词“施加剧痛”，词尾决定各自位置。",
      "crucial 与 cruciferous 都是 -al / -ous 形容词，但一个讲“路口的抉择”，一个讲“花的形状”。",
      "excruciate 与 crucify 同含 cruci-：前者把十字架的痛抽象成“折磨”，后者保留具体的“钉刑”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "rootId": "stere",
    "senses": [
      {
        "sense": "实心印版 → 刻板印象",
        "gloss": "στερεός 实心 + τύπος 铸型 → 反复压印的固定印记",
        "hook": "印刷厂里一块沉甸甸的铅版压出一千张一模一样的海报",
        "words": [
          "stereotype"
        ]
      },
      {
        "sense": "立体观看 → 实体镜",
        "gloss": "στερεός 立体 + σκοπεῖν 观看 → 看立体照片的仪器",
        "hook": "维多利亚照相馆那台双镜头木盒子，凑上去街景鼓了起来",
        "words": [
          "stereoscope"
        ]
      },
      {
        "sense": "立体声音 → 立体声",
        "gloss": "στερεός 立体 + φωνή 声音 → 有方位层次的声音",
        "hook": "耳机里左边鼓手、右边小提琴、中间指挥咳嗽",
        "words": [
          "stereophonic"
        ]
      },
      {
        "sense": "切割固体 → 切割术",
        "gloss": "στερεός 固体 + τέμνειν 切割 → 实体切割术",
        "hook": "石匠把整块大理石切成十几块楔形拱石拼成穹顶",
        "words": [
          "stereotomy"
        ]
      },
      {
        "sense": "测量立体 → 体积测定",
        "gloss": "στερεός 立体 + μετρία 测量 → 测体积与容积",
        "hook": "量完台面长宽还要乘厚度算立方米的装修师傅",
        "words": [
          "stereometry"
        ]
      }
    ],
    "memoryHook": "στερεός 坚实·立体：压出来的固定印记是 stereotype，看立体照片的仪器是 stereoscope，有空间感的声音是 stereophonic，切固体的技艺是 stereotomy，测体积的学问是 stereometry——stereo- 始终是“实心/立体”，后半段 -type / -scope / -phonic / -tomy / -metry 决定分支。",
    "analogies": [
      "stereotype 与 stereoscope 都从“实心/立体”出发：一个把立体压成一枚平面印记，一个把平面看出立体。",
      "stereotomy 与 stereometry 一“切”一“量”，都处理固体——先切成块，再算体积。",
      "stereophonic 与 stereoscopic(立体视觉的) 仿造成对，前者管耳朵，后者管眼睛。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  },
  {
    "rootId": "ur",
    "senses": [
      {
        "sense": "促进排尿 → 利尿的",
        "gloss": "δι- 经由 + οὐρέω 排尿 + -ikos → 促排尿的性质",
        "hook": "医生嘱咐“这药 diuretic，睡前记得喝水”",
        "words": [
          "diuretic"
        ]
      },
      {
        "sense": "排尿过程 → 利尿作用",
        "gloss": "διουρέω 排尿 + -σις 过程 → 尿液被排出的过程",
        "hook": "输液后一小时跑三趟厕所，病历上记下 diuresis",
        "words": [
          "diuresis"
        ]
      },
      {
        "sense": "尿 → 尿素",
        "gloss": "οὖρον 尿 → 从尿中得到的含氮废物",
        "hook": "化肥袋上印着 Urea 46% 的那袋白色结晶",
        "words": [
          "urea"
        ]
      },
      {
        "sense": "尿 → 尿液管道",
        "gloss": "οὐρήθρα 排尿通道 → 尿道",
        "hook": "解剖图上从膀胱通到体外的那根细管",
        "words": [
          "urethra"
        ]
      },
      {
        "sense": "尿 → 泌尿学科",
        "gloss": "οὖρον 尿 + -λογία 学科 → 泌尿学",
        "hook": "医院电梯牌上 Urology 旁画着的那颗肾",
        "words": [
          "urology"
        ]
      }
    ],
    "memoryHook": "οὐρέω / οὖρον / οὔρησις 排尿·尿：能让你多尿的是 diuretic，排尿增多这个过程是 diuresis，从尿里炼出的是 urea，尿液走的管道是 urethra，研究这一整套的是 urology——五词全在排尿链上，本根无尾义词（uroboros 归别族，不互列 cognates）。",
    "analogies": [
      "diuretic 与 diuresis 一“性”一“过程”：diuretic 是“利尿的”(台账 adj)，diuresis 是“利尿作用”(名词)，药造出现象。",
      "urea 与 urethra 都以 ure- 开头却差一个字母方向：urea 是尿里的一种物质，urethra 是尿走的一条管道。",
      "urology 与 gastroenterology 同是“器官 + 学科”，一个管泌尿系统，一个管消化系统。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-47.draft.ts（group-47）"
      ]
    }
  }
];
