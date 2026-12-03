/**
 * 组批次 group-20（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "alias",
    "surface": "alias",
    "ipa": {
      "uk": "/ˈeɪ.li.əs/",
      "us": "/ˈeɪ.li.əs/"
    },
    "pos": "n",
    "rootIds": [
      "ali"
    ],
    "cefr": "B2",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "别名，化名",
    "decomposition": [
      {
        "form": "ali",
        "lemma": "alius / alter",
        "type": "root",
        "lang": "latin",
        "coreImage": "其他·异己"
      },
      {
        "form": "as",
        "lemma": "-ās（拉丁副词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "以另一种方式"
      }
    ],
    "morphemeGloss": "ali-(其他，alius) + -as(以另一种方式)：用“另一种称呼”来指同一个人或事物 → 别名，化名",
    "mnemonic": "ali(另一个) + as(叫法)：同一个人在柜台报出的却是另一个名字——护照写真名，线上账号用 alias，名字换了，人没换",
    "examples": [
      {
        "en": "Using the alias “Northwind”, the journalist filed reports no editor could trace to her.",
        "zh": "记者以“北风”这个化名发稿，没有编辑能查出稿子出自她手。"
      }
    ],
    "collocations": [
      "under the alias",
      "an alias used online",
      "go by the alias"
    ],
    "synonyms": [
      "pseudonym",
      "assumed name",
      "cover name"
    ],
    "cognates": [
      "alibi",
      "alien",
      "adulterate",
      "alternate"
    ],
    "irregularities": [
      "root-teaching-required：alias 是 alius「其他」根 B2 入口——ali-(其他) + -as(以另一种方式) 把“化名”还原成“换一个称呼”，学生由此先立 ali = 别的，再进 alibi(人在别处) / alien(别处来的人) 就有共同抓手。",
      "词性扩展：alias 在计算机语境常作动词或技术名词（命令别名、别名记录），本台账取名词“别名、化名”；作介词短语 under the alias 后接名称。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'alias'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:lbor|la:alias<t:at another time; at another place, elsewhere, under other circumstances, otherwise>|text=1|tree=1|doublet=else,allo-}} See also {{m|en|alien}} and {{m|en|alter}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/alias",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "alibi",
    "surface": "alibi",
    "ipa": {
      "uk": "/ˈæl.ə.baɪ/",
      "us": "/ˈæl.ə.baɪ/"
    },
    "pos": "n",
    "rootIds": [
      "ali"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "不在场证明；推脱的借口",
    "decomposition": [
      {
        "form": "ali",
        "lemma": "alius / alter",
        "type": "root",
        "lang": "latin",
        "coreImage": "其他·异己"
      },
      {
        "form": "bi",
        "lemma": "-ibi（拉丁地点副词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "在别处"
      }
    ],
    "morphemeGloss": "ali-(其他、别处) + -bi(在别处，拉丁 -ibi)：案发那一刻人在“别处” → 不在场证明；日常语境引申为推脱的借口",
    "mnemonic": "ali(别处) + bi(在)：警察问“昨晚八点你在哪”，你掏出手机里带时间戳的电影票根——那张证明你在别处的票根，就是 alibi",
    "examples": [
      {
        "en": "The timestamped cinema ticket gave her an alibi that the police could verify independently.",
        "zh": "那张带时间戳的电影票给了她不在场证明，警方可以独立核实。"
      }
    ],
    "collocations": [
      "an alibi for the night",
      "establish an alibi",
      "a weak alibi"
    ],
    "synonyms": [
      "excuse",
      "defence",
      "cover story"
    ],
    "cognates": [
      "alias",
      "alien",
      "adulterate",
      "alternate"
    ],
    "irregularities": [
      "词源说明：alibi 是拉丁语 alius 的夺格形式，字面义“在别处”，借入英语后固定为法律名词“不在场证明”，口语中松化为“借口、托词”；词源引文待证据层核验。",
      "多词性注记：alibi 主作名词，非正式英语中也可作动词（He alibied for his friend），教学以名词“别处证明”为主线，不与 alien 混读：-ibi 是地点尾，不是 -en 的人的尾。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'alibi'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom the 18th century, from {{bor|en|pos=adv|la|alibī||elsewhere, at another place}}. Probably after {{der|en|fr|alibi}}, which has this use since the late 14th century.",
      "sourceUrl": "https://en.wiktionary.org/wiki/alibi",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "alien",
    "surface": "alien",
    "ipa": {
      "uk": "/ˈeɪ.li.ən/",
      "us": "/ˈeɪ.ljən/"
    },
    "pos": "n",
    "rootIds": [
      "ali"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "外星人；外国人，异乡人",
    "decomposition": [
      {
        "form": "ali",
        "lemma": "alius / alter",
        "type": "root",
        "lang": "latin",
        "coreImage": "其他·异己"
      },
      {
        "form": "en",
        "lemma": "-ānus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于…的人或物"
      }
    ],
    "morphemeGloss": "ali-(其他、别处) + -en(属于…的人或物)：属于“别处、别人”的那一个 → 外星人；来自别国的人 → 外国人、异乡人",
    "mnemonic": "会议室里唯一听不懂方言的人缩在角落，像刚降落的 alien——ali(别的地方) + en(的人)，别处来的人就是 alien",
    "examples": [
      {
        "en": "The lone alien in the story learns a human language before it learns to trust humans.",
        "zh": "故事里那个孤独的外星人，先学会了人类语言，才学会信任人类。"
      }
    ],
    "collocations": [
      "illegal alien",
      "feel like an alien",
      "alien species"
    ],
    "synonyms": [
      "stranger",
      "foreigner",
      "outsider"
    ],
    "antonyms": [
      "native",
      "local"
    ],
    "cognates": [
      "alias",
      "alibi",
      "adulterate",
      "alternate"
    ],
    "irregularities": [
      "root-teaching-required：alien 是 alius「其他」根 B2 入口——ali-(别处) + -en(属于…的人或物) 把“外星人、外国人”还原成“别处来的那一个”，学生由此看到同一个 ali 既能指名字的替换(alias)，也能指身份的他者(alien)，根义“别的”贯穿全根。",
      "词性扩展：alien 也作形容词（alien to the culture 对该文化格格不入），本台账取名词“外星人、外国人”；形容词义与名词义同源同核心意象，不另立词根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'alien'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂el- (other)}}\nFrom {{inh|en|enm|alien}}, a borrowing from {{der|en|fro|alien}}, {{m|fro|aliene}}, from {{der|en|la|aliēnus|t=belonging to someone else”, ''later'' “exotic, foreign}}, from {{der|en|la|alius|t=other}}, from {{der|en|ine-pro|*h₂élyos}}. Related to {{cog|en|else}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/alien",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "adulterate",
    "surface": "adulterate",
    "ipa": {
      "uk": "/əˈdʌltəɹət/",
      "us": "/əˈdʌltəɹət/"
    },
    "pos": "v",
    "rootIds": [
      "ali"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "掺假，掺杂（使品质不纯）",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·加进"
      },
      {
        "form": "ali",
        "lemma": "alius / alter",
        "type": "root",
        "lang": "latin",
        "coreImage": "其他·异己"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "ad-(朝向、加进) + ali(= alter 其他；本词词干写作 -ter-，元音弱化为 u) + -ate(动词)：往里面加进“别的东西” → 掺假，掺杂",
    "mnemonic": "ad(往里加) + ali(别的东西)：蜂蜜商往罐子里混进糖浆——原本纯的它被掺进 ali(别的)，蜂蜜就不再是它自己，这个动作就是 adulterate",
    "examples": [
      {
        "en": "Cutting the olive oil with cheaper seed oil would adulterate it and mislead buyers.",
        "zh": "用廉价籽油勾兑橄榄油会让它掺假，并误导消费者。"
      }
    ],
    "collocations": [
      "adulterate the product",
      "adulterate with water",
      "adulterated food"
    ],
    "synonyms": [
      "tamper with",
      "contaminate",
      "water down"
    ],
    "cognates": [
      "alias",
      "alibi",
      "alien",
      "alternate"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：机械池未命中 alius/alter「其他」义行，本词由 Claude 依 originForm alius / alter 补，词源引文待证据层核验。",
      "词干残段：本词 -ter- 是 alter 的词干弱化残段（adulterāre ≈ ad + alter + -āre，u 为连接元音）；为满足同根拆解口径，root 词素统一标 form='ali'、lemma='alius / alter'，-ter- 的读写由 morphemeGloss 讲清，不另立 root。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'adulterate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wikidata lexeme|L334292}}\n{{word|en|ine|h₂éd}}{{root|en|ine-pro|*h₂el- (other)}}\nFrom {{bor|en|la|adulterātus|t=adulterate, adulterated, defiled, polluted, counterfeited}},<ref>{{R:OED Online|pos=adj|id=2827|date=December 2011|nodot=1}}; {{R:OED Online|pos=v|id=2828|date=December 2011|nodot=1}}; {{R:Lexico|pos=v.'' and ''adj}}</ref> [[perfect passive participle]] of {{m|la|adulterō||to adulterate, defile, commit adultery (with), counterfeit}} (see {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{af|la|ad-|alter|-ō|t1=to, in the direction of|t2=other|pos3=verb-forming suffix|lit=to go after someone else|nocat=1}}. Equivalent to {{af|en|adultery|-ate|id2=adjective}}.\n\n====Pronunciation====\n* {{IPA|en|/əˈdʌltəɹət/|a=RP}}\n* {{audio|en|LL-Q1860 (eng)-Vealhurl-adulterate.wav|a=Southern England}}\n* {{IPA|en|/əˈdʌltəɹət/|[-ˈdəl-]|a=GA}}\n* {{hyphenation|en|adul|ter|ate}}\n\n====Adjective====\n{{en-adj}} {{tlb|en|archaic|literary}}\n\n# [[corrupted#Adjective|Corrupted]] or [[make#Verb|made]] [[impure]] by being [[mix#Verb|mixed]] with something else; [[adulterated#Adjective|adulterated]]. {{defdate|common in the 16th and 17th c.}}\n#* {{RQ:Milton Collected Works|work=Of Prelatical Episcopacy|page=242|passage=Theſe, and other like places in abundance through all thoſe ſhort Epiſtles, muſt either be '''adulterat''', or elſe [[w:Ignatius of Antioch|''Ignatius'' [of Antioch]]] was not ''Ignatius'', nor a Martyr, but moſt '''adulterate''', and corrupt himſelf.}}\n# [[tend#Verb|Tending]] to [[commit#Verb|commit]] [[adultery]]; [[relate|relating]] to or being the [[product]] of adultery; [[adulterous]]. {{defdate|common in the 16th and 17th c.}}\n#* {{RQ:Shakespeare Comedy of Errors|act=II|scene=ii|page=89|column=1|passage=I am poſſeſt with an '''adulterate''' blot, / My bloud is mingled with the crime of luſt: [...]}}\n#* {{RQ:Shakespeare Hamlet Q1-2|version=Q2|act=I|scene=v|page=27|passage=I [''i.e.'', ay] that inceſtuous, that '''adulterate''' beaſt, / With witchcraft of his wits, with trayterous gifts, / O wicked wit, and giftes that haue the power / So to ſeduce; wonne to his ſhamefull luſt / The will of my moſt ſeeming vertuous Queene; [...]}}\n#* {{RQ:Byron Childe Harold|canto=I|stanza=XLVIII|page=32|passage=[C]urse the day / When first Spain's queen beheld the black-ey'd boy, / And gore-fac'd Treason sprung from her '''adulterate''' joy.}}\n\n=====Derived terms=====\n* {{l|en|adulterateness}}\n* {{l|en|unadulterate}}\n\n=====Translations=====\n{{trans-see|corrupted or made impure by being mixed with something else|adulterated}}\n{{trans-see|tending to commit adultery; relating to or being the product of adultery|adulterous}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/adulterate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "alternate",
    "surface": "alternate",
    "ipa": {
      "uk": "/ɒlˈtɜː(ɹ).nət/",
      "us": "/ˈɔl.tɚ.nət/"
    },
    "pos": "v",
    "rootIds": [
      "ali"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "交替，轮流；间隔（做）",
    "decomposition": [
      {
        "form": "ali",
        "lemma": "alius / alter",
        "type": "root",
        "lang": "latin",
        "coreImage": "其他·异己"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "ali(= alter 另一个) + -ate(动词)：让两者一个接一个换到对方位置 → 交替，轮流；中间隔一个做 → 间隔（词干 altern- = alter + 构词鼻音 n）",
    "mnemonic": "红绿灯每一秒都在 alternate：这一秒红灯上岗，下一秒轮到绿灯——谁也不霸着位置，一替一换就是 alternate",
    "examples": [
      {
        "en": "The two guards alternate the night watch so neither has to stay awake alone.",
        "zh": "两名警卫轮流值夜班，这样谁也不必独自熬夜。"
      }
    ],
    "collocations": [
      "alternate between hope and fear",
      "alternate weekdays",
      "alternate layers of cake"
    ],
    "synonyms": [
      "take turns",
      "rotate",
      "interchange"
    ],
    "cognates": [
      "alias",
      "alibi",
      "alien",
      "adulterate"
    ],
    "irregularities": [
      "root-teaching-required：alternate 是 alius「其他」根 B2 动词锚点——ali(= alter 另一个) + -ate(动词) 把“轮流”讲成“一替一换地站到对方位置上”，学生由此把日常生活里的红绿灯、值日、隔行种植都挂到“换到另一个”上，并与 adulterate(往里掺进另一个) 分开：一个横向换位，一个纵向混入。",
      "台账 origin=claude-fallback：机械池未命中 alius/alter「其他」义行，本词由 Claude 依 originForm alius / alter 补，词源引文待证据层核验。",
      "词干残段与多词性：词干 altern- = alter + 构词鼻音 n，本词还有形容词“交替的、间隔的”与名词“候补者”两用，台账取动词“交替、轮流”；教学以“换到另一个位置”为主线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'alternate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂el- (other)}}\n{{bor+|en|la|alternātus}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{der|en|la|alternō||to take turns}} (see {{m|en|-ate|pos=1,2 and 3}}), from {{m|la|alternus||one after another, by turns}}, from {{m|la|alter||other}} + {{m|la|-nus}}. {{dbt|en|altern}}; see also {{m|en|alter}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/alternate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "amorphous",
    "surface": "amorphous",
    "ipa": {
      "uk": "/əˈmɔ(ɹ)fəs/",
      "us": "/eɪˈmɔ(ɹ)fəs/"
    },
    "pos": "adj",
    "rootIds": [
      "morph"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "无定形的；没有明确结构的",
    "decomposition": [
      {
        "form": "a",
        "lemma": "an-",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "无·没有"
      },
      {
        "form": "morph",
        "lemma": "μορφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "塑形·模样"
      },
      {
        "form": "ous",
        "lemma": "-οὐς",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "a-(无) + morph(形状、模样) + -ous(具有…性质的)：不具备固定形状的 → 无定形的；引申为没有组织、没有条理的",
    "mnemonic": "实验台上一摊水银 a 没有 morph(形状)，桌布一动它就换个样子，怎么捏都捏不出固定轮廓——那摊永远安顿不下来的，就是 amorphous",
    "examples": [
      {
        "en": "Under the lamp the wax softened into an amorphous grey puddle with no edges.",
        "zh": "台灯下，蜡软化成一摊没有边界的灰色无定形物。"
      }
    ],
    "collocations": [
      "an amorphous blob",
      "an amorphous mass",
      "amorphous structure"
    ],
    "synonyms": [
      "shapeless",
      "formless",
      "vague"
    ],
    "antonyms": [
      "well-defined",
      "structured"
    ],
    "cognates": [
      "metamorphosis",
      "morphology",
      "morpheme",
      "anthropomorphism",
      "morphological"
    ],
    "irregularities": [
      "否定前缀变体：a- 是 an- 在辅音前的省音形式（an- + morphē → amorphous），与 achromatic 的 a-(无颜色) 同属希腊语否定头，教学时两词并列，一个抹掉形状，一个抹掉颜色。",
      "词义延伸：amorphous 本指“无固定形状”，学术与日常中常引申为“无组织、无结构”（amorphous plan 含糊的计划）；两个义项共用“没有 morph(模样)”的核心。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'amorphous'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|grc:ἄμορφος}}\nFrom {{der|en|grc|ἄμορφος|t=without form, shapeless, deformed}}  (itself from {{m|grc|ἀ-|t=without}} + {{m|grc|μορφή|t=form}} {{suffix|en||-ous}}. {{surf|en|a-|-morphous|id1=not}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/amorphous",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "metamorphosis",
    "surface": "metamorphosis",
    "ipa": {
      "uk": "/ˌmɛtəˈmɔːfəsɪs/",
      "us": "/ˌmɛtəˈmoɹfəsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "morph"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "变形，蜕变；彻底改造",
    "decomposition": [
      {
        "form": "meta",
        "lemma": "μετά",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "变化·越过"
      },
      {
        "form": "morph",
        "lemma": "μορφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "塑形·模样"
      },
      {
        "form": "osis",
        "lemma": "-ωσις",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "过程·状态名词"
      }
    ],
    "morphemeGloss": "meta-(变化、越过) + morph(形状) + -osis(过程)：形状彻底改变的过程 → 变形，蜕变；用于组织或观念的彻底改造",
    "mnemonic": "毛毛虫在茧里把整个身体 meta 换成另一种 morph(模样)，破茧出来的已不是同一只虫——这场换形的全过程，就是 metamorphosis",
    "examples": [
      {
        "en": "The tadpole’s metamorphosis into a frog reorganises gills, lungs, and limbs within weeks.",
        "zh": "蝌蚪变成青蛙的蜕变，在几周内重组了鳃、肺和四肢。"
      }
    ],
    "collocations": [
      "undergo a metamorphosis",
      "a political metamorphosis",
      "the metamorphosis of the city"
    ],
    "synonyms": [
      "transformation",
      "changeover",
      "metamorphose"
    ],
    "cognates": [
      "amorphous",
      "morphology",
      "morpheme",
      "anthropomorphism",
      "morphological"
    ],
    "irregularities": [
      "前缀辨义：meta- 有“在后、超越、变化”多重义，本词取“变化、越过原有模样”；与 morphology 的“研究模样”不同，metamorphosis 强调“模样被换掉”的过程。",
      "术语对应：生物学变态发育（昆虫、两栖类）即 metamorphosis，文学中卡夫卡同名小说以此词为题，指人变成甲虫的彻底变形；两个语域共用同一 morph。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'metamorphosis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:lbor|la:metamorphōsis|tree=1}}\n{{lbor|en|la|metamorphōsis}}, from {{der|en|grc|μεταμόρφωσις|t=transformation}}, from {{m|grc|μεταμορφόω|t=to transform, disguise}} + {{m|grc|-σῐς|pos={{glossary|suffix}} forming {{glossary|abstract noun}}s or {{glossary|noun}}s of action, process, or result}}; the former is from {{m|grc|μετᾰ-|pos={{glossary|prefix}} forming terms concerning change}} + {{m|grc|μορφόω|t=to shape, form}}.<ref name=\"OED\">{{R:OED Online|pos=n|id=7374725284}}</ref><ref name=\"Etymonline\">{{R:Online Etymology Dictionary|pos=n}}</ref> The prefix is from the {{glossary|preposition}} {{m|grc|μετᾰ́|t=of sequence or succession; after|ng=; of uncertain origin}}, whereas the {{glossary|verb}} is from {{m|grc|μορφή|t=shape, form|ng=; also of uncertain origin}} + {{m|grc|-όω|pos=suffix forming verbs with a {{glossary|causative}} or {{glossary|factitive}} meaning}}. Analyzable as {{af|en|meta-<t:later, subsequent>|-morph<t:shape, form, structure>|-osis<t:process, action>}}.\n\nFirst attested in 1533 in the English politician, author, and philosopher {{w|Thomas More}}’s work ''The Debellacyon of Salem and Bizance'': {{l|en|metamorphosis|see the quotation|id=transformation}}.<ref name=\"OED\"/><ref name=\"Etymonline\"/> Compare {{cog|enm|Methamorphoseos,Methamorphosios,methamorphosyos|t=the poem ''{{w|Metamorphoses}}'' by the Roman poet {{w|Ovid}} or its contents}}, also attested in 1531 in the English politician and writer {{w|Thomas Elyot}}’s work ''{{w|The Book of the Governor}}'',<ref>{{RQ:Elyot Governour|ascite=1|chapter=What Ordre Shulde Be in Lernynge&nbsp;/ and Whiche Autours Shulde Be Fyrst Redde|folio=34|passage=I wolde ſet nexte vnto hym two bokes of Ouid&nbsp;/ the one called ''Metamoꝛphoſios''&nbsp;/ whiche is as moche to ſay&nbsp;/ as chaungynge of men in to other figure oꝛ fourme: {{...}}}}</ref> from the {{glossary|singular}} {{glossary|genitive}} form of the Ancient Greek term, {{m|grc|μετᾰμορφώσεως}}.<ref name=\"OED\"/><ref>{{R:MED Online|entry=Metamorphōseōs|pos=n|id=MED27536}}</ref>\n\nThe use of {{senseno|en|botany}} in [[botany]] was influenced by the German writer and polymath {{w|Johann Wolfgang von Goethe}}’s work ''{{lang|de|Versuch die Metamorphose der Pflanzen zu erklären}}'', known in English as ''{{w|Metamorphosis of Plants}}'' (1790).<ref name=\"OED\"/> The specific definition of {{senseno|en|chemical reaction}} in [[chemistry]] is a {{semantic loan|en|de|Metamorphose|nocap=1}}, this name having been applied in 1842 by the German chemist {{w|Justus von Liebig}} in his work ''Die Thierchemie oder die organische Chemie in ihrer Anwendung auf Physiologie und Pathologie'', with an English translation by [[w:William Gregory (chemist)|William Gregory]] published the same year as ''Animal Chemistry; or, Organic Chemistry in Its Applications to Physiology and Pathology''.<ref>{{cite-journal|editor=&#91;{{w|John Gibson Lockhart}}&#93;|month=June|year=1842|title=Art{{quote-gloss|icle}} IV.—''Animal Chemistry; or the Application of Organic Chemistry to the Elucidation of Physiology and Pathology''. By Justus Liebig, M.D. Edited from the German MS. by William Gregory,{{nb...|M.D., Professor of Chemistry, King’s College, Aberdeen. 8vo. London, 1842.}}|journal=[[w:Quarterly Review|The Quarterly Review]]|volume=LXX|issue=CXXXIX|location=London|publisher=[[w:John Murray (publishing house)|John Murray]],{{nb...|Albemarle Street.}}|page=99|pageurl=https://archive.org/details/sim_quarterly-review-1809_june-september-1842_70_139-140/page/99/mode/1up|oclc=1009026207|passage=Professor Liebig, then, applies the name of metamorphosis to those chemical actions in which a given compound, by the presence of a peculiar substance, is made to resolve itself into two or more new compounds: as, for example, when sugar, by the presence of ferment or yest, is made to yield alcohol and carbonic acid.}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/metamorphosis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "morphology",
    "surface": "morphology",
    "ipa": {
      "uk": "/mɔːˈfɒl.ə.d͡ʒi/",
      "us": "/moɹˈfɑ.lə.d͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "morph"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "形态学；生物的形态结构",
    "decomposition": [
      {
        "form": "morph",
        "lemma": "μορφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "塑形·模样"
      },
      {
        "form": "o",
        "lemma": "-ο（连接元音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接元音"
      },
      {
        "form": "logy",
        "lemma": "-λογία",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "学科·论述"
      }
    ],
    "morphemeGloss": "morph(形状、形式) + -o- + -logy(学科)：研究词的形式与结构的学科 → 形态学；生物学中指生物体的形态结构",
    "mnemonic": "凡是 -logy 都是“把…研究透”：morph(模样) + logy(学科)，把词拆成一小块一小块形状、逐块研究的那门课，就是 morphology",
    "examples": [
      {
        "en": "A full morphology of the verb would list every tense, stem, and ending it can take.",
        "zh": "对该动词的完整形态学分析会列出它能带的每一个时态、词干和词尾。"
      }
    ],
    "collocations": [
      "English morphology",
      "a course in morphology",
      "plant morphology"
    ],
    "synonyms": [
      "the study of word form",
      "form analysis"
    ],
    "cognates": [
      "amorphous",
      "metamorphosis",
      "morpheme",
      "anthropomorphism",
      "morphological"
    ],
    "irregularities": [
      "与 morpheme 分层：morphology 是“研究词形的学科”，morpheme 是“词形切出的最小单位”——一个是研究室，一个是研究室里的砖；教学时先立 morphology 的 -logy(学科)，再用 morpheme 收口。",
      "跨学科同形：语言学 morphology(形态学) 与生物学 morphology(形态学，研究生物外形结构) 是同一希腊词根进入两个学科，核心都是“模样长什么样”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morphology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|de|Morphologie}}. {{surf|+con|en|morpho-|-logy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/morphology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "morpheme",
    "surface": "morpheme",
    "ipa": {
      "uk": "/ˈmɔː.fiːm/",
      "us": "/ˈmɔɹ.fim/"
    },
    "pos": "n",
    "rootIds": [
      "morph"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "词素（语言中最小的意义单位）",
    "decomposition": [
      {
        "form": "morph",
        "lemma": "μορφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "塑形·模样"
      },
      {
        "form": "eme",
        "lemma": "-eme（最小单位）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "最小单位名词"
      }
    ],
    "morphemeGloss": "morph(形式、模样) + -eme(最小单位)：能从词里切出的最小形式—意义单位 → 词素；再切就不再是意义单位",
    "mnemonic": "把 un-believ-able 放上砧板，一刀刀切到不能再切，只剩一小块一小块“意义砖”——那种最小的、不能再切的砖块，就是 morpheme",
    "examples": [
      {
        "en": "In “unbreakable”, the prefix “un-” is a morpheme carrying the meaning of reversal.",
        "zh": "在 unbreakable 中，前缀 un- 是一个表示“否定、逆转”的词素。"
      }
    ],
    "collocations": [
      "a root morpheme",
      "the plural morpheme",
      "a bound morpheme"
    ],
    "synonyms": [
      "minimal meaning unit",
      "form-meaning unit"
    ],
    "cognates": [
      "amorphous",
      "metamorphosis",
      "morphology",
      "anthropomorphism",
      "morphological"
    ],
    "irregularities": [
      "后缀家族：-eme 借自语言学的“最小单位”命名传统，与音系学的音位术语同族；教学把 -eme 直接讲成“最小的那一块”，morph(形式) + eme(单位) 即词素。",
      "术语分层：词素分自由词素（可单独成词）与黏着词素（必须依附），两者都叫 morpheme；本台账取总称“最小意义单位”，不细分。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morpheme'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|morphème}}. Ultimately from {{der|en|grc|μορφή|t=shape, form}}. {{surf|+suf|en|morph|eme}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/morpheme",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anthropomorphism",
    "surface": "anthropomorphism",
    "ipa": {
      "uk": "/ˌænθɹəpəˈmɔɹfɪzəm/",
      "us": "/ˌænθɹəpəˈmɔɹfɪzəm/"
    },
    "pos": "n",
    "rootIds": [
      "morph"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "拟人化（把人的特征赋予非人事物）",
    "decomposition": [
      {
        "form": "anthropo",
        "lemma": "ἄνθρωπος",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "人类·人"
      },
      {
        "form": "morph",
        "lemma": "μορφή",
        "type": "root",
        "lang": "greek",
        "coreImage": "塑形·模样"
      },
      {
        "form": "ism",
        "lemma": "-ισμός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "行为·做法·主义"
      }
    ],
    "morphemeGloss": "anthropo-(人类) + morph(模样、形状) + -ism(行为、做法)：把非人之物塑造成人的模样与性情 → 拟人化",
    "mnemonic": "孩子给月亮画上一张笑脸，说它今晚不高兴——把天体 anthropo(人的模样) morph(塑出来)，这种做法就是 anthropomorphism",
    "examples": [
      {
        "en": "The cartoon’s anthropomorphism lets a storm cloud frown, weep, and eventually apologise.",
        "zh": "这部动画的拟人化手法让一朵雨云会皱眉、会哭泣，最后还会道歉。"
      }
    ],
    "collocations": [
      "a touch of anthropomorphism",
      "the anthropomorphism of nature",
      "avoid anthropomorphism"
    ],
    "synonyms": [
      "personification",
      "humanization"
    ],
    "cognates": [
      "amorphous",
      "metamorphosis",
      "morphology",
      "morpheme",
      "morphological"
    ],
    "irregularities": [
      "构词串讲：anthropo-(人) 是人类学 anthropology 的词头，-ism(做法、主义) 是抽象名词尾；anthropo + morph + ism 字面即“赋予人的模样”这一行为，词素三段各自可迁移。",
      "与 personification 的语体差：两者都指“拟人”，anthropomorphism 更学术、可用于哲学与认知语言学讨论，personification 更常见于文学修辞；本台账取学术词形。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anthropomorphism'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nCoined in the mid-1700s. From {{der|en|grc|ἄνθρωπος||man, human}} and {{m|grc|μορφή||form, shape}}. {{surf|en|anthropo-|-morphism}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anthropomorphism",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "chromatic",
    "surface": "chromatic",
    "ipa": {
      "uk": "/kɹəˈmæt.ɪk/",
      "us": "/kɹəˈmæt.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "chro"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "有色的；与颜色有关的",
    "decomposition": [
      {
        "form": "chro",
        "lemma": "χρῶμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "颜色·染"
      },
      {
        "form": "m",
        "lemma": "-m-（连接辅音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接辅音"
      },
      {
        "form": "atic",
        "lemma": "-ατικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "chro-(颜色，χρῶμα；英语里写作 chrom-) + -m-(连接辅音) + -atic(与…有关的)：与颜色的呈现与排列有关的 → 有色的；音乐中特指半音音阶的",
    "mnemonic": "电视测试卡上一格格 chro(颜色)按波长排开：chromatic 就是把每一种色都标注出来、逐格可辨的画面，连两色之间过渡的半格也不放过",
    "examples": [
      {
        "en": "Composers use the chromatic scale when they want a melody to slide through every semitone.",
        "zh": "作曲家想让旋律滑过每一个半音时，会使用半音音阶。"
      }
    ],
    "collocations": [
      "the chromatic scale",
      "chromatic aberration",
      "chromatic pigment"
    ],
    "synonyms": [
      "colored",
      "full-colour",
      "of color"
    ],
    "cognates": [
      "monochrome",
      "chrome",
      "chromium",
      "achromatic"
    ],
    "irregularities": [
      "同形异源警示：chronic / chronicle 来自 χρόνος（时间），chromatic 来自 χρῶμα（颜色），二者只在字母组合上相近，互不列 cognate；教学以“看色”与“计时”两个动作分开两根。",
      "跨学科义项：chromatic 在音乐术语中指“半音的”（chromatic scale 半音音阶），其“色”的意象被借用为“音色的全部过渡”；本台账取“有色的、与颜色有关的”总义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chromatic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wikidata lexeme|L335313}}\nBorrowed from {{bor|en|fr|chromatique|t=chromatic}} or directly from its {{glossary|etymon}} {{bor|en|la|chrōmaticus}}, from {{der|en|grc|χρωματικός|t=relating to colour; one of the three types of tetrachord in Greek music}}, from {{m|grc|χρῶμα|t=colour; pigment; chromatic scale in music; music}} (ultimately from {{der|en|ine-pro|*gʰer-|t=to grind; to rub; to stroke; to remove}}, perhaps in the sense of the grinding of pigments) + {{m|grc|-τῐκός|pos={{glossary|suffix}} forming {{glossary|adjective}}s}};<ref>{{R:Lexico|pos=adj|nodot=1}}; compare {{R:OED Online|pos=adj.'' and ''n|id=32504|date=December 2020}}</ref> analysable as {{suffix|en|chroma|tic}}.\n\n====Adjective====\n{{en-adj|-,more}}\n\n# {{non-gloss|Uses relating to colour}}\n## {{lb|en|uncomparable}} [[characterize|Characterized]] or [[cause#Verb|caused]] by, or [[relate|relating]] to, [[colour#Noun|colour]] or [[hue#Noun|hue]].\n##: {{antonyms|en|nonchromatic}}\n## {{lb|en|comparable}} [[brightly|Brightly]] [[coloured#Adjective|coloured]]; [[colourful]], [[vivid#Adjective|vivid]].\n##: {{antonyms|en|achromatic|drab|dull|colourless|nonchromatic}}\n## {{lb|en|uncomparable|optics}} Having the [[capacity]] to [[separate#Verb|separate]] [[spectral]] colours by [[refraction]].\n## {{lb|en|uncomparable|graph theory}} Relating to [[coloring]]s of [[graph]]s.\n# {{lb|en|uncomparable|music}}\n## {{lb|en|Ancient Greece|historical}} One of [[three]] [[type#Noun|types]] of [[tetrachord]] (the others being the [[diatonic]] and [[enharmonic]]), with an [[interval]] between [[half]] and [[four]]-[[fifth]]s of the [[total#Noun|total]] interval of a tetrachord.\n## Relating to or [[use#Verb|using]] [[note#Noun|notes]] not [[belong]]ing to the [[diatonic scale]] of the [[key#Noun|key]] in which a [[passage]] of [[music]] is [[write#Verb|written]].\n##: {{antonyms|en|achromatic|diatonic}}\n##* {{quote-book|en|author=[[w:William Batchelder Bradbury|William B[atchelder] Bradbury]]; [[w:George Frederick Root|George F[rederick] Root]]; assisted by [[w:Thomas Hastings (composer)|Thomas Hastings]]; T[imothy] B. Mason|chapter=The Singing Class|title=The Shawm: Library of Church Music:{{nb...|Embracing about One Thousand Pieces, Consisting of Psalm and Hymn Tunes Adapted to Every Meter in Use, Anthems, Chants, and Set Pieces; to which is Added an Original Cantata, Entitled Daniel; or, The Captivity and Restoration. Including, also, The Singing Class, an Entirely New and Practical Arrangement of the Elements of Music, Interspersed with Social Part-songs for Practice.}}|location=New York, N.Y.|publisher=Mason Brothers,{{nb...|596 Broadway, New York; 154 Tremont St., Boston. Philadelphia: J. B. Lippincott & Co.; Cincinnati: Sargent, Wilson & Hinkle; Chicago: Root & Cady.}}|year=1853|section=lesson VIII (Dynamics (Power of Sounds))|page=23|pageurl=https://books.google.com/books?id=QOi23dJSIG0C&pg=PA23|column=1|oclc=886676842|passage=All the intervals of the scale that are a whole tone (step) distant from each other may be divided into half tones, (small steps), forming an entire scale of small intervals, (half tones), called the '''Chromatic''' Scale. {{...}} All the tones (steps) of the scale being thus divided, either by means of the sharp or flat, we shall have for our '''Chromatic''' Scale thirteen intervals, of a half tone (small step) each.}}\n## Moving in [[semitone]]s.\n\n=====Derived terms=====\n{{col|en|amphichromatic|apochromat|bathochromatic|chorochromatic|chromaticize|fluorochromatic|heterochromatic|hexachromatic|idiochromatic|kinechromatic|omnichromatic|pentachromatic|perichromatic|quadchromatic|spatiochromatic|tetrachromat\n|achromatic\n|allochromatic\n|bichromatic\n|biochromatic\n|chromatic aberration\n|chromatic number\n|chromatic scale|chromatic semitone\n|chromatical|altermatic\n|chromatically\n|chromaticism\n|chromaticity\n|chromaticness\n|dichromatic\n|homochromatic\n|hyperchromatic\n|interchromatic\n|isochromatic\n|lithochromatic\n|monochromatic\n|multichromatic\n|nonchromatic\n|normochromatic\n|orthochromatic\n|panchromatic\n|photochromatic\n|polychromatic\n|tetrachromatic\n|thermochromatic\n|trichromatic\n|xanthochromatic\n}}\n\n=====Related terms=====\n{{col4|en\n|chromo-\n|chromato-\n|-chrome\n|chromosome\n}}\n\n=====Translations=====\n{{trans-top|characterized or caused by, or relating to, colour or hue}}\n* Armenian: {{t+|hy|գունային}}\n* Bulgarian: {{t|bg|хроматичен}}, {{t+|bg|цветен}}\n* Catalan: {{t+|ca|cromàtic}}\n* Czech: {{t|cs|chromatický}}\n* Esperanto: {{t|eo|kromata}}\n* Finnish: {{t|fi|[[väri]]-}}, {{t+|fi|kromaattinen}}\n* Icelandic: {{t|is|lit-}}, {{t|is|lita-}}\n* Ido: {{t+|io|kromatika}}\n* Indonesian: {{t+|id|kromatis}}\n* Irish: {{t|ga|crómatach}}, {{t|ga|glédhathach}}\n* Italian: {{t+|it|cromatico}}\n* Kazakh: {{t|kk|хроматикалық}}, {{t|kk|хроматтық}}, {{t|kk|түсті}}\n* Polish: {{t+|pl|chromatyczny}}\n* Portuguese: {{t+|pt|cromático}}\n* Romanian: {{t+|ro|cromatic}}\n* Russian: {{t+|ru|хромати́ческий}}, {{t+|ru|цветно́й}}\n* Spanish: {{t+|es|cromático}}\n* Swedish: {{t+|sv|kromatisk}}\n* Tagalog: {{t|tl|kulayin}}\n{{trans-bottom}}\n\n{{trans-see|brightly coloured|colourful|vivid}}\n\n{{trans-top|having the capacity to separate spectral colours by refraction}}\n{{trans-bottom}}\n\n{{trans-top|one of three types of tetrachord}}\n{{trans-bottom}}\n\n{{trans-top|relating to or using notes not belonging to the diatonic scale of the key in which a passage of music is written}}\n* Catalan: {{t+|ca|cromàtic}}\n* Esperanto: {{t|eo|kromata}}\n* Finnish: {{t+|fi|kromaattinen}}\n* French: {{t+|fr|chromatique}}\n* German: {{t+|de|chromatisch}}\n* Icelandic: {{t|is|krómatískur}}\n* Ido: {{t+|io|kromatika}}\n* Indonesian: {{t+|id|kromatis}}\n* Irish: {{t|ga|crómatach}}, {{t|ga|leath-thonach}}\n* Italian: {{t+|it|cromatico}}\n* Japanese: {{t|ja|クロマチック|tr=kuromachikku na|alt=クロマチックな}}\n* Norwegian:\n*: Bokmål: {{t|nb|kromatisk}}\n*: Nynorsk: {{t|nn|kromatisk}}\n* Polish: {{t+|pl|chromatyczny}}\n* Romanian: {{t+|ro|cromatic}}\n* Russian: {{t+|ru|хромати́ческий}}\n* Spanish: {{t+|es|cromático}}\n* Swedish: {{t+|sv|kromatisk}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/chromatic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "monochrome",
    "surface": "monochrome",
    "ipa": {
      "uk": "/ˈmɒn.əˌkɹəʊm/",
      "us": "/ˈmɑn.əˌkɹoʊm/"
    },
    "pos": "adj",
    "rootIds": [
      "chro"
    ],
    "cefr": "B2",
    "frequencyRank": 12000,
    "difficulty": 1,
    "gloss": "单色的；黑白的",
    "decomposition": [
      {
        "form": "mono",
        "lemma": "μόνος",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "单一·独自"
      },
      {
        "form": "chro",
        "lemma": "χρῶμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "颜色·染"
      },
      {
        "form": "m",
        "lemma": "-m-（连接辅音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接辅音"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "名词拼写尾"
      }
    ],
    "morphemeGloss": "mono-(单一) + chro(颜色，写作 chrom-) + -e(拼写尾)：整幅画面只用一种颜色 → 单色的；只用黑与白两极 → 黑白的",
    "mnemonic": "老照片只剩 mono(一种) chro(颜色) 的灰阶：整张画面从最深的黑到最浅的白一路铺开，却找不出第二种色彩，这种照片就是 monochrome",
    "examples": [
      {
        "en": "The studio printed a monochrome proof so the editor could judge contrast without distraction.",
        "zh": "影室印了一张黑白打样，让编辑不受色彩干扰地判断对比度。"
      }
    ],
    "collocations": [
      "a monochrome photograph",
      "a monochrome screen",
      "in monochrome"
    ],
    "synonyms": [
      "black-and-white",
      "one-colour",
      "achromatic"
    ],
    "cognates": [
      "chromatic",
      "chrome",
      "chromium",
      "achromatic"
    ],
    "irregularities": [
      "root-teaching-required：monochrome 是 χρῶμα 颜色根 B2 锚点——mono-(单一) + chro(颜色) 把“黑白照片”讲成“只剩一种 chro”，学生由此先立 chro = 颜色，再进 chromatic(全色) / achromatic(无色) 就能用“色的多少”一根串起。",
      "与 achromatic 的细微差：monochrome 是“只用一种颜色”（黑白也属单色），achromatic 是“不含任何颜色”，二者是 chro 的两个减法：减到一与减到零。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'monochrome'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|μονόχρωμος}}, from {{m|grc|μόνος||one}} + {{m|grc|χρῶμα||color}}; {{confix|en|mono-|-chrome}}.\n[[File:Schwelm_(91760277).jpeg|thumb|]]\n{{wp}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/monochrome",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "chrome",
    "surface": "chrome",
    "ipa": {
      "uk": "/kɹəʊm/",
      "us": "/kɹoʊm/"
    },
    "pos": "n",
    "rootIds": [
      "chro"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 1,
    "gloss": "铬；镀铬的光亮金属表面",
    "decomposition": [
      {
        "form": "chro",
        "lemma": "χρῶμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "颜色·染"
      },
      {
        "form": "m",
        "lemma": "-m-（连接辅音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接辅音"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "名词拼写尾"
      }
    ],
    "morphemeGloss": "chro(颜色，χρῶμα) + -e(名词尾)：因能染出鲜亮色泽而得名的金属 → 铬；日常也指镀铬的那层光亮金属表面",
    "mnemonic": "自行车把手上那圈亮得能照见人脸的金属——镀了 chrome 的表面，闪出来的正是它的名字：靠 chro(颜色) 出名的那层壳",
    "examples": [
      {
        "en": "The barber polished the chrome on the chair until it reflected the whole waiting room.",
        "zh": "理发师把椅子上的镀铬部分擦得能映出整个候客区。"
      }
    ],
    "collocations": [
      "chrome plating",
      "a chrome bumper",
      "shiny chrome"
    ],
    "synonyms": [
      "chromium plating",
      "bright metal finish"
    ],
    "cognates": [
      "chromatic",
      "monochrome",
      "chromium",
      "achromatic"
    ],
    "irregularities": [
      "root-teaching-required：chrome 是 χρῶμα 颜色根 B2 名词锚点——chro(颜色) + -e(名词尾) 把“铬”还原成“以能染色出名的金属”，学生由此看到一个“颜色”根还能长出金属名词，再进 chromium(元素名) 就是同一根的正式版。",
      "一词两域：chrome 既指金属“铬”，也指镀铬的光亮表面（car chrome）；浏览器产品名沿用该金属名，本台账取金属与镀层义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chrome'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:chrome|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/chrome",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "chromium",
    "surface": "chromium",
    "ipa": {
      "uk": "/ˈkɹoʊ.mi.əm/",
      "us": "/ˈkɹoʊ.mi.əm/"
    },
    "pos": "n",
    "rootIds": [
      "chro"
    ],
    "cefr": "B2",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "铬（元素符号 Cr，原子序数 24）",
    "decomposition": [
      {
        "form": "chro",
        "lemma": "χρῶμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "颜色·染"
      },
      {
        "form": "m",
        "lemma": "-m-（连接辅音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接辅音"
      },
      {
        "form": "ium",
        "lemma": "-ium",
        "type": "suffix",
        "lang": "other",
        "coreImage": "金属元素名词"
      }
    ],
    "morphemeGloss": "chro(颜色，写作 chrom-) + -m- + -ium(金属元素尾)：以“能染出鲜亮色泽”得名的金属元素 → 铬（Cr）",
    "mnemonic": "元素周期表上 Cr 这一格，名字里就写着 chro(颜色)：往钢里掺一点，金属表面立刻泛出 chromium 特有的青灰色亮光",
    "examples": [
      {
        "en": "A thin chromium layer keeps surgical tools bright after repeated sterilisation.",
        "zh": "薄薄一层铬能让手术器械在反复消毒后仍保持光亮。"
      }
    ],
    "collocations": [
      "chromium plating",
      "chromium steel",
      "traces of chromium"
    ],
    "synonyms": [
      "Cr",
      "chromium metal"
    ],
    "cognates": [
      "chromatic",
      "monochrome",
      "chrome",
      "achromatic"
    ],
    "irregularities": [
      "root-teaching-required：chromium 是 χρῶμα 颜色根 B2 元素锚点——chrom(颜色) + -ium(金属元素) 把元素名还原成“以 chro 得名的金属”，学生由此把日常词 chrome 与元素名 chromium 配成一对，并理解 -ium 是金属元素的通用尾巴。",
      "与 chrome 的称呼差：chromium 是元素全名与化学语境用法，chrome 是通俗名与镀层语境用法，二者同指一物 Cr；教学用“元素表 vs 生活物件”两个场景分层。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chromium'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la-new:chromium|tree=1}}\nFrom {{bor|en|la-new|-}}, from {{der|en|fr|chrome}} (from {{der|en|grc|χρῶμα||color}}) + {{m|la|-ium}}. So called because of the striking colors of its compounds.",
      "sourceUrl": "https://en.wiktionary.org/wiki/chromium",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "achromatic",
    "surface": "achromatic",
    "ipa": {
      "uk": "/ˌæk.ɹəˈmæt.ɪk/",
      "us": "/ˌæk.ɹəˈmæt.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "chro"
    ],
    "cefr": "C1",
    "frequencyRank": 35000,
    "difficulty": 3,
    "gloss": "无色的；消色差的",
    "decomposition": [
      {
        "form": "a",
        "lemma": "an-",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "无·没有"
      },
      {
        "form": "chro",
        "lemma": "χρῶμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "颜色·染"
      },
      {
        "form": "m",
        "lemma": "-m-（连接辅音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接辅音"
      },
      {
        "form": "atic",
        "lemma": "-ατικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "a-(无) + chro(颜色，写作 chrom-) + -atic(与…有关的)：不含颜色的 → 无色的；光学上指不把白光色散成彩虹的消色差的",
    "mnemonic": "老花镜擦干净后看路灯，光晕不再拖出一圈彩虹边——a 没有 chro(颜色) 拖尾的镜片，就是 achromatic 的",
    "examples": [
      {
        "en": "The achromatic doublet brings blue and red light to the same focus, killing the coloured fringe.",
        "zh": "消色差双合透镜把蓝光与红光聚到同一焦点，消除了彩色镶边。"
      }
    ],
    "collocations": [
      "an achromatic lens",
      "achromatic colours",
      "an achromatic solution"
    ],
    "synonyms": [
      "colourless",
      "uncoloured",
      "neutral"
    ],
    "cognates": [
      "chromatic",
      "monochrome",
      "chrome",
      "chromium"
    ],
    "irregularities": [
      "否定头对照：a- 是 an- 在辅音前的省音，与 amorphous 的 a-(无形状) 同一希腊否定头；两词并列教学，一个抹掉 morph(形状)，一个抹掉 chro(颜色)。",
      "术语分层：日常义“无色的”（achromatic solution 无色溶液），光学与摄影义“消色差的”（achromatic lens 消色差透镜，把不同色光聚到一处）；两个义项都走“不带 chro”主线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'achromatic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|ἀχρωμάτιστος|t=uncolored}}, from {{m|grc|ἀ-|t=not}} + {{m|grc|χρῶμα|t=color}}, equivalent to {{affix|en|a-|chromatic|id1=not}}; compare {{cog|fr|achromatique}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/achromatic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cyclic",
    "surface": "cyclic",
    "ipa": {
      "uk": "/ˈsaɪ.klɪk/",
      "us": "/ˈsaɪ.klɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "cycl"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "循环的，周期的",
    "decomposition": [
      {
        "form": "cycl",
        "lemma": "κύκλος / κυκλικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "圆环·循环"
      },
      {
        "form": "ic",
        "lemma": "-ικός",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "cycl(圆环、循环) + -ic(具有…性质的)：像圆环一样一圈圈回到原点的 → 循环的，周期的",
    "mnemonic": "潮汐表上每天的涨落都比前一天推迟五十分钟——潮水绕着一只看不见的圆环 cycl 转，永远回到昨天的位置，这种节律就是 cyclic",
    "examples": [
      {
        "en": "Scientists described the rainfall as cyclic because wet and dry years alternate in a fixed rhythm.",
        "zh": "科学家把降雨描述为周期性的，因为丰水年与枯水年按固定节律交替。"
      }
    ],
    "collocations": [
      "a cyclic pattern",
      "a cyclic process",
      "the cyclic nature of seasons"
    ],
    "synonyms": [
      "periodic",
      "recurring",
      "rotational"
    ],
    "antonyms": [
      "linear",
      "one-off"
    ],
    "cognates": [
      "cycle",
      "epicycle",
      "cycloid",
      "cyclone"
    ],
    "irregularities": [
      "与 circle 的同源注记：cycl 来自希腊 κύκλος，与拉丁 circus 同出印欧语“转圈”源，英语 circle 是拉丁支的后代；本组 cognates 只收 κύκλος 直系词，不把 circle 列入同根池。",
      "科学用法：cyclic 常见于描述自然与工程中的周期现象（cyclic process 循环过程、cyclic voltammetry 循环伏安法），核心始终是“绕回原点”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cyclic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|fr:cyclique|la-cla:cyclicus|tree=1}}\nFrom {{bor|en|fr|cyclique}} or its etymon {{bor|en|la-cla|cyclicus}}, from {{der|en|grc|κυκλικός}}.<ref>{{R:OED Online|pos=adj|id=1183994677}}</ref> {{surf|en|cycle|-ic}}. {{piecewise doublet|en|chakric}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cyclic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cycle",
    "surface": "cycle",
    "ipa": {
      "uk": "/ˈsaɪ.kəl/",
      "us": "/ˈsaɪ.kəl/"
    },
    "pos": "n",
    "rootIds": [
      "cycl"
    ],
    "cefr": "B2",
    "frequencyRank": 2500,
    "difficulty": 1,
    "gloss": "循环，周期；一轮",
    "decomposition": [
      {
        "form": "cycl",
        "lemma": "κύκλος / κυκλικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "圆环·循环"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "名词拼写尾"
      }
    ],
    "morphemeGloss": "cycl(圆环) + -e(名词尾)：绕一圈回到原点的一轮 → 循环，周期；也指以一轮为单位的事件序列",
    "mnemonic": "骑车时脚蹬绕着中轴 cycl 转满一整圈——那蹬出去又回到起点的一轮，就是 cycle；经济、季节、水循环都按这种圆环转",
    "examples": [
      {
        "en": "Engineers broke the feedback cycle by adding a sensor that cuts power before overheating.",
        "zh": "工程师加入一个能在过热前切断电源的传感器，打破了这个反馈循环。"
      }
    ],
    "collocations": [
      "a vicious cycle",
      "the water cycle",
      "a menstrual cycle"
    ],
    "synonyms": [
      "loop",
      "round",
      "circuit"
    ],
    "cognates": [
      "cyclic",
      "epicycle",
      "cycloid",
      "cyclone"
    ],
    "irregularities": [
      "root-teaching-required：cycle 是 κύκλος 圆环根 B2 入口——cycl(圆环) + -e(名词尾) 把“周期”还原成“绕一圈回到原点”，学生由此先立 cycl = 圆环，再进 cyclic(绕圈的) / epicycle(大圆上的小圆) / cyclone(旋转的风暴) 都能沿“圆”迁移。",
      "动词同形：cycle 也作动词“骑自行车、循环利用”，与名词同形同源；台账取名词“循环、周期”，动词义是同一圆环动作的施加。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycle'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{etymon|en|id=cicle|:inh|enm:cicle|tree=1}}\n{{root|en|ine-pro|*kʷel-}}\nFrom {{inh|en|enm|cicle|t=fixed length period of years}}, from {{der|en|la-lat|cyclus}}, from {{der|en|grc|κύκλος||circle}}, from {{der|en|grk-pro||*kúklos}}, {{m|grk-pro||*kʷókʷlos}}, from {{der|en|ine-pro|*kʷékʷlos||circle, wheel}}.\n\n{{doublet|en|chakra|chakram|charkha|chukker|cyclus|kike|wheel}} (see there for more).\n\n====Noun====\n{{en-noun}}\n\n# An interval of space or time in which one set of events or phenomena is completed.\n#: {{ux|en|the '''cycle''' of the seasons, or of the year}}\n#* {{RQ:Burke Scarcity|page=6|passage=VVages have been tvvice raiſed in my time, and they bear a full proportion, or even a greater than formerly, to the medium of proviſion during the laſt bad '''cycle''' of tvventy years.}}\n# A complete [[rotation]] of anything.\n# {{senseid|en|repeating process}}A process that returns to its beginning and then repeats itself in the same sequence.\n#: {{ux|en|electoral '''cycle'''&emsp;&emsp;&emsp; [[menstrual cycle|menstrual '''cycle''']]&emsp;&emsp;&emsp; [[news cycle|news '''cycle''']]}}\n#* {{RQ:Economist|date=2013-08-10|volume=408|issue=8848| title=Legal highs: A new prescription|url=http://www.economist.com/news/leaders/21583270-new-zealands-plan-regulate-designer-drugs-better-trying-ban-them-and-failing-new| passage=No sooner has a [synthetic] drug been blacklisted than chemists adjust their recipe and start churning out a subtly different one. These &ldquo;legal highs&rdquo; are sold for the few months it takes the authorities to identify and ban them, and then the '''cycle''' begins again.}}\n#* {{quote-web|en|url=https://www.bbc.com/news/world-asia-65491533|title=Thailand election: The young radicals shaking up politics|date=2023-05-08|work=BBC News (World)|author=Jonathan Head|text=Ice is one of a slate of young, idealistic candidates for Move Forward who have joined mainstream politics in the hope that this election allows Thailand to break the '''cycle''' of military coups {{...}}|archiveurl=https://web.archive.org/web/20260504025548/https://www.bbc.com/news/world-asia-65491533|archivedate=4 May 2026}}\n# The members of the sequence formed by such a process.\n# A series of [[poem]]s, [[song]]s or other works of art, typically longer than a [[trilogy]].\n#: {{ux|en|''[[w:Der Ring des Nibelungen|The Ring of the Nibelung]]'' is a '''cycle''' of four operas by Richard Wagner.}}\n# A [[programme]] on a [[washing machine]], [[dishwasher]], or other such device.\n#: {{ux|en|Put the washing in on a warm '''cycle'''.}}\n#: {{ux|en|the spin '''cycle'''}}\n# {{senseid|en|baseball}}{{lb|en|baseball}} A [[single]], a [[double]], a [[triple]], and a [[home run]] hit by the same player in the same game.\n#: {{ux|en|Jones hit for the '''cycle''' in the game.}}\n# {{lb|en|graph theory}} A [[closed]] [[walk]] or [[path]], with or without repeated [[vertices]] allowed.\n# {{lb|en|topology|algebraic topology}} A [[chain]] whose [[boundary]] is zero.\n# An imaginary circle or orbit in the heavens; one of the [[celestial sphere]]s.\n#* {{RQ:Milton Paradise Lost|passage=With centric and eccentric scribbled o'er, '''Cycle''' and epicycle, orb in orb|year=1873}}\n#* {{quote-book|en|author=[anonymous]|chapter=Appendix|mainauthor=w:Edmund Burke|title=The Inherent Evils of All State Governments Demonstrated; Being a Reprint of Edmund Burke’s Celebrated Essay, Entitled “{{w|A Vindication of Natural Society}}:”{{nb...|With Notes: Also an Appendix. Briefly Enunciating the Principles through which “Natural Society” may be Gradually Realized.}}|location=London|publisher=Holyoake and Company,{{nb...|147, Fleet Street.}}|year=1858|page=54|oclc=914944134|passage=There appears to be no absolute '''cycle''' in the universe; all is change and progression. No planet ever revolves twice precisely in the same orbit.}}\n# An [[age]]; a long period of time.\n#* {{RQ:Tennyson Poems 1842|volume=II|poem=Locksley Hall|page=110|passage=Thro' the shadow of the world we sweep into the younger day: / Better fifty years of Europe than a '''cycle''' of Cathay.}}\n# An orderly list for a given time; a [[calendar]].\n#* {{RQ:Evelyn Kalendarium|chaptername=Introduction|page=56|passage=[''H'']''ere'' we endeavour to preſent our ''Gard'ners'' with a compleat '''''Cycle''''' of what is requiſite to be done throughout every ''Moneth'' of the ''Year'': {{...}}}}\n# {{lb|en|botany}} One entire round in a circle or a spire.\n#* {{quote-book|en|year=1857|author=w:Asa Gray|title=First Lessons in Botany and Vegetable Physiology|passage=a '''cycle''' or set of leaves}}\n# {{lb|en|weaponry}} A [[discharge]] of a [[taser]].\n#* {{quote-book|en|year=2014|author=R.T. Wyant; Thomas Burns|title=Risk Management of Less Lethal Options|publisher=CRC Press|isbn=9781466563032|page={{gbooks|LZ9_AwAAQBAJ|211}}\n|passage=Officers have made the mistake of applying many Taser '''cycles''', expecting the suspect to relent.}}\n# {{lb|en|aviation}} One take-off and landing of an aircraft, referring to a {{m|en||pressurisation cycle}} which places stresses on the fuselage.\n# {{lb|en|sports}} A [[schedule]]d [[period of time]] of [[week]]s or [[month]]s wherein a {{w|performance-enhancing substance}} or, [[by extension]], [[supplement]] is [[apply|applied]], to be followed by another one where it is not or the [[dosage]] is [[lower]].\n#: {{ux|en|The deterioration of his physique may be a result of his being off '''cycle'''.}}\n# {{q|usually plural}} A [[hertz]]; [[cycle per second]].\n#* {{quote-journal|en|date=1958 January|author='Borderer'|title=Ten Years of British Railways|journal=Railway Magazine|page=15|text={{...}} the Plan incorporates in proper combination every available modern technique, including extensive electrification on the new standard high-voltage a.c. system at a frequency of 50 '''cycles'''; main-line diesel traction as a half-way house to electrification;  lightweight diesel trains for secondary and branch services; and a smaller wagon fleet doing more work by the use of continuous brakes in conjunction with modernised terminals and marshalling yards.}}\n\n=====Usage notes=====\n* {{sense|baseball sense}} As in the example sentence, one is usually said to {{m|en||hit for the cycle}}. However, other uses also occur, such as {{m|en||hit a cycle}} and {{m|en||complete the cycle}}.\n\n=====Hyponyms=====\n{{col4|en\n|aerocycle\n|allocycle\n|anthracycline\n|anticycle\n|anticyclic\n|barocycle\n|biocycle\n|biogeochemical cycle\n|Born-Haber cycle|Wilson cycle\n|Brayton cycle\n|break the cycle\n|business cycle\n|cadmium cycle\n|Calvin cycle\n|carbocycle\n|carbon cycle\n|carbon-nitrogen-oxygen cycle\n|Carnot cycle\n|Carnot's cycle\n|carrier cycle\n|cell cycle|citrate cycle\n|citric acid cycle|stretch shortening cycle\n|clock cycle\n|CNO cycle\n|cocycle\n|combined cycle\n|Cori cycle|canicular cycle|p-p cycle\n|cybercycle\n|duty cycle\n|ecocycle\n|endocycle\n|estrous cycle\n|Eulerian cycle\n|execution cycle\n|exercise cycle\n|fairy cycle\n|food cycle\n|four-cycle\n|gigacycle\n|glyoxylate cycle\n|Hamiltonian cycle\n|Hampson-Linde cycle\n|handcycle\n|hemicycle\n|hermeneutic cycle\n|heterocycle\n|hexacycle\n|homocycle\n|hovercycle\n|hydrocycle\n|hydrogen cycle\n|hydrolic cycle|Rabi cycle\n|hype cycle\n|hypercycle\n|instruction cycle\n|Jespersen's cycle\n|Joule's cycle\n|Juglar cycle\n|kilocycle\n|Kitchin cycle\n|Krebs cycle\n|Kuznets cycle\n|life cycle\n|limit cycle\n|love cycle\n|lunar cycle\n|lysogenic cycle\n|lytic cycle\n|machine cycle\n|macrocycle\n|megacycle\n|menstrual cycle\n|mesocycle\n|metallocycle\n|Metonic cycle\n|microcycle\n|midcycle\n|Milankovitch cycle\n|moon cycle\n|motor cycle\n|nasal cycle\n|nitrogen cycle\n|operating cycle\n|ornithine cycle|Bethe-Weizsäcker cycle|Bethe–Weizsäcker cycle|carbon-nitrogen cycle\n|Otto cycle\n|ovarian cycle\n|pedal cycle\n|phosphorus cycle\n|power cycle\n|pseudocycle\n|quasicycle\n|Rankine cycle\n|Schwabe cycle\n|Siemens cycle\n|software life cycle\n|solar cycle\n|Sothic cycle\n|subcycle\n|sulfur cycle\n|sulfur-iodine cycle\n|sulphur cycle\n|sunspot cycle\n|supercontinent cycle\n|supercycle\n|TCA cycle\n|teracycle|trade cycle\n|tetracycle\n|time cycle\n|topping cycle\n|tricarboxylic acid cycle\n|urea cycle\n|uterine cycle\n|vicious cycle\n|virtuous cycle\n|Walden cycle\n|walk cycle| Condorcet cycle\n|water cycle}}\n\n=====Derived terms=====\n{{col4|en\n|acyclic\n|cyclase\n|cycle chord\n|cycle group|in cycle\n|cycle of fifths\n|cycle per second\n|cycle polo\n|cycle shorts\n|cycle sort\n|cycle sport\n|cycle threshold|autocycle|cycleless|cycletruck|cyclocross|dicycle\n|cycle time\n|cyclecar\n|cycledom|two-cycle\n|cycleman\n|cyclene\n|cyclewear\n|cyclic\n|cyclin\n|cyclism\n|cyclize\n|cyclogaine\n|cyclol| hit for the cycle\n|decycle\n|downcycle\n|intercycle\n|intracycle|push-cycle\n|monocycle\n|motor-cycle\n|multicycle\n|outcycle\n|oxacycle\n|pentacycle\n|pericycle\n|photocycle\n|polycycle\n|power-cycle\n|sixty cycle hum\n|skycycle\n|up-cycle|cycle speedway}}\n\n=====Related terms=====\n{{col4|en\n|bicycle\n|cycle clip\n|cycle lane\n|cycle path\n|cycle rack\n|cycle rickshaw\n|cycle track\n|cycleway\n|motorcycle\n|quadricycle\n|tricycle\n|unicycle\n}}\n\n=====Descendants=====\n* {{desc|ja|サイクル|tr=saikuru|bor=1}}\n\n=====Translations=====\n{{trans-top|interval of space or time in which one set of events or phenomena is completed}}\n* Arabic: {{t+|ar|دَوْر|m}}, {{t+|ar|دَوْرَة|f}}\n* Finnish: {{t+|fi|kierto}}; {{t|fi|suhdannekierto}} {{q|in economics}}\n* German: {{t+|de|Zyklus|m}}\n* Hindi: {{t+|hi|अंतराल|m}}\n* Irish: {{t|ga|ciogal|m}}\n* Thai: {{t+|th|วัฏจักร|tr=wát-dtà-jàk, wát-tà-jàk}}\n* Turkish:\n*: Ottoman Turkish: {{t|ota|دوره|tr=devre}}\n{{trans-bottom}}\n\n{{trans-top|complete rotation}}\n* Arabic: {{t+|ar|دَوْرَة}}\n*: Moroccan Arabic: {{t|ary|دورة|tr=dawra, dūra}}\n* Belarusian: {{t|be|цыкл|m}}, {{t|be|абаро́т|m}}\n* Bulgarian: {{t+|bg|оборо́т|m}}, {{t+|bg|ци́къл|m}}\n* Catalan: {{t+|ca|cicle|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|周期|tr=zhōuqí}}\n* Danish: {{t+|da|cyklus}}, {{t|da|kredsløb}}\n* Dutch: {{t+|nl|cyclus|m}}\n* Esperanto: {{t|eo|ciklo}}\n* Estonian: {{t|et|tsükkel}}\n* Finnish: {{t+|fi|kierros}}, {{t+|fi|pyörähdys}}\n* French: {{t+|fr|tour|m}}\n* Galician: {{t+|gl|ciclo|m}}\n* German: {{t+|de|Zyklus|m}}\n* Greek: {{t+|el|κύκλος|m}}\n* Hindi: {{t+|hi|चक्र|m}}, {{t+|hi|चक्कर|m}}\n* Icelandic: {{t+|is|snúningur|m}}\n* Ido: {{t+|io|ciklo|m}}\n* Irish: {{t|ga|timthriall|m}}\n* Italian: {{t+|it|ciclo|m}}\n* Japanese: {{t+|ja|周期|tr=しゅうき, shūki}}\n* Korean: {{t+|ko|주기(週期)}}\n* Latin: {{t|la|cyclus|m}}\n* Latvian: {{t|lv|cikls|m}}\n* Macedonian: {{t|mk|циклус|m}}\n* Malay: {{t+|ms|kitaran}}\n* Māori: {{t|mi|hurihanga}}\n* Persian: {{t+|fa|چرخ|tr=čarx}}\n* Polish: {{t+|pl|cykl|m}}, {{t+|pl|obrót|m}}\n* Portuguese: {{t+|pt|ciclo|m}}\n* Romanian: {{t+|ro|ciclu|n}}, {{t+|ro|rotație|f}}\n* Russian: {{t+|ru|цикл|m}}, {{t+|ru|оборо́т|m}}\n* Spanish: {{t+|es|ciclo|m}}\n* Swedish: {{t+|sv|cykel|c}}\n* Tamil: {{t+|ta|சுழற்சி}}\n* Thai: {{t+|th|รอบ|tr=rɔ̂ɔp}}\n* Tocharian B: {{t|txb|serke}}\n* Turkish: {{t+|tr|çevirim}}, {{t+|tr|devir}}\n*: Ottoman Turkish: {{t|ota|دوره|tr=devre}}\n* Ukrainian: {{t+|uk|цикл|m}}, {{t|uk|оборо́т|m}}\n* Yiddish: {{t|yi|ציקל|m}}\n{{trans-bottom}}\n\n{{trans-top|process that repeats itself}}\n* Bulgarian: {{t+|bg|ци́къл|m}}\n* Catalan: {{t+|ca|cicle|m}}\n* Czech: {{t+|cs|cyklus|m}}\n* Dutch: {{t+|nl|cyclus|m}}\n* Esperanto: {{t|eo|ciklo}}\n* Estonian: {{t|et|tsükkel}}\n* Finnish: {{t+|fi|kierros}}, {{t+|fi|sykli}}\n* French: {{t+|fr|cycle|m}}\n* Galician: {{t+|gl|ciclo|m}}\n* German: {{t+|de|Zyklus|m}}\n* Greek: {{t+|el|κύκλος|m}}\n*: Ancient Greek: {{t|grc|κύκλος|m}}\n* Hebrew: {{t+|he|מחזור|m|tr=makhzor}}\n* Hindi: {{t+|hi|चक्र|m}}\n* Ido: {{t+|io|ciklo|m}}\n* Irish: {{t|ga|timthriall|m}}\n* Italian: {{t+|it|ciclo|m}}\n* Japanese: {{t+|ja|周期|tr=しゅうき, shūki}}\n* Korean: {{t+|ko|주기(週期)}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|sûr}}\n* Latin: {{t|la|cyclus|m}}\n* Latvian: {{t|lv|cikls|m}}\n* Persian: {{t+|fa|چرخه|tr=čarxe}}\n* Portuguese: {{t+|pt|ciclo|m}}\n* Romanian: {{t+|ro|ciclu|n}}\n* Russian: {{t+|ru|цикл|m}}\n* Spanish: {{t+|es|ciclo|m}}\n* Swedish: {{t+|sv|cykel|c}}\n* Tamil: {{t+|ta|சுழற்சி}}\n* Thai: {{t+|th|วัฏจักร|tr=wát-dtà-jàk, wát-tà-jàk}}, {{t+|th|วงจร|tr=wong-jɔɔn}}\n* Tocharian B: {{t|txb|serke}}\n* Turkish: {{t+|tr|çevirim}}, {{t+|tr|devir}}\n{{trans-bottom}}\n\n{{trans-top|member of the sequence formed by such a process}}\n* Finnish: {{t+|fi|kierros}}\n{{trans-bottom}}\n\n{{trans-see|music: interval cycle|interval cycle}}\n\n{{trans-top|series of works of art}}\n* Bulgarian: {{t+|bg|ци́къл|m}}\n* Czech: {{t+|cs|cyklus|m}}\n* Estonian: {{t+|et|sari}}\n* Finnish: {{t+|fi|sarja}}\n* German: {{t+|de|Zyklus|m}}\n* Greek: {{t+|el|κύκλος|m}}\n*: Ancient Greek: {{t|grc|κύκλος|m}}\n* Polish: {{t+|pl|cykl|m}}\n* Romanian: {{t+|ro|ciclu|n}}\n* Russian: {{t+|ru|цикл|m}}\n* Swedish: {{t+|sv|cykel|c}}\n{{trans-bottom}}\n\n{{trans-top|program on a washing machine etc.}}\n* Bulgarian: {{t+|bg|ци́къл|m}}\n* Danish: {{t|da|(vaske)-program}}\n* Dutch: {{t+|nl|programma|n}}\n* Finnish: {{t+|fi|ohjelma}}\n* French: {{t+|fr|cycle|m}}\n* German: {{t+|de|Programm|n}}\n* Italian: {{t+|it|ciclo|m}}, {{t+|it|programma|m}}\n* Latvian: {{t|lv|cikls|m}}\n* Persian: {{t+|fa|چرخه|tr=čarxe}}\n* Portuguese: {{t+|pt|ciclo|m}}\n* Russian: {{t+|ru|цикл|m}}\n* Swedish: {{t+|sv|program|n}}\n* Turkish: {{t+|tr|program}}\n{{trans-bottom}}\n\n{{trans-top|baseball: single, double, triple and home run hit by the same player in the same game}}\n* Japanese: {{t|ja|サイクル安打|tr=サイクルあんだ, saikuru anda}}\n* Korean: {{t|ko|사이클링 히트}}\n{{trans-bottom}}\n\n{{trans-top|graph theory: closed walk or path}}\n* Czech: {{t+|cs|cyklus|m}}\n* Finnish: {{t+|fi|sykli}}\n* German: {{t+|de|Kreis|m}}\n* Italian: {{t+|it|ciclo|m}}\n* Norwegian:\n*: Bokmål: {{t+|nb|sykel|m}}\n{{trans-bottom}}\n\n{{trans-top|topology: chain whose boundary is zero}}\n{{trans-bottom}}\n\n{{trans-see|imaginary circle or orbit in the heavens|celestial sphere}}\n\n{{trans-top|long period of time}}\n{{trans-bottom}}\n\n{{trans-top|orderly list for a given time}}\n* Finnish: {{t+|fi|ohjelma}}, {{t+|fi|kalenteri}}\n{{trans-bottom}}\n\n{{trans-top|botany: entire round in a circle or a spire}}\n* Finnish: {{t+|fi|kierros}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# To go through a cycle or to put through a cycle.\n#* {{RQ:en:Christian Science Monitor|url=https://www.csmonitor.com/The-Culture/The-Home-Forum/2026/0116/family-kids-dad-laundry|title=An empty nester’s ode to the cycles of laundry – and life|author=Danny Heitman|date=2026-01-16|passage=When my wife and I heard a plaintive whinny from our laundry room the other day, we knew that our old dryer had '''cycled''' its last load.|archiveurl=https://web.archive.org/web/20260212184747/https://www.csmonitor.com/The-Culture/The-Home-Forum/2026/0116/family-kids-dad-laundry|archivedate=12 February 2026}}\n# {{lb|en|electronics}} To turn [[power]] off and back on\n#: {{ux|en|Avoid '''cycling''' the device unnecessarily.}}\n# {{lb|en|ice hockey}} To maintain a team's possession of the puck in the offensive zone by handling and passing the puck in a loop from the boards near the goal up the side boards and passing to back to the boards near the goal\n#: {{ux|en|They have their '''cycling''' game going tonight.}}\n\n=====Derived terms=====\n{{col|en|cycle off|e-cycle|cyclability|cyclable|precycle|upcycle|cycle-a-thon|cycleathon}}\n\n=====Related terms=====\n* {{l|en|recycle}}\n\n=====Translations=====\n{{trans-top|to go through a cycle or to put through a cycle}}\n* Finnish: {{t+|fi|pyörähtää}}; {{t+|fi|pyöräyttää}}\n* French: {{t|fr|[[passer]] par un cycle}}\n* Spanish: {{t|es|ciclear}}\n{{trans-bottom}}\n\n{{trans-top|to turn power off and back on}}\n* Danish: {{t|da|tænde for}}/{{t|da|slå til}} (turn on), {{t|da|slukke for}}/{{t|da|slå fra}} (turn off)\n* Dutch: {{t|nl|[[inschakelen|in-]] en [[uitschakelen]]}}, {{t|nl|[[aanzetten|aan-]] en [[uitzetten|uit-]]/[[afzetten]]}}\n* Finnish: {{t|fi|[[kytkeä]] [[päälle]] [[ja]] [[pois]]}}; {{t+|fi|räplätä}} {{q|colloquial}}\n{{trans-bottom}}\n\n{{trans-top|ice hockey: to maintain a team's possession of the puck in the offensive zone}}\n* Finnish: {{t+|fi|pyörittää}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/cycle",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "epicycle",
    "surface": "epicycle",
    "ipa": {
      "uk": "/ˈɛpɪˌsaɪkəl/",
      "us": "/ˈɛpɪˌsaɪkəl/"
    },
    "pos": "n",
    "rootIds": [
      "cycl"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "本轮（天文学中沿大圆滚动的小圆）",
    "decomposition": [
      {
        "form": "epi",
        "lemma": "ἐπί",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "在…之上·附着"
      },
      {
        "form": "cycl",
        "lemma": "κύκλος / κυκλικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "圆环·循环"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "名词拼写尾"
      }
    ],
    "morphemeGloss": "epi-(在…之上、附着) + cycl(圆) + -e(名词尾)：套在大圆之上滚动的小圆 → 本轮；托勒密体系用它解释行星的逆行",
    "mnemonic": "大转盘边上再拴一只小转盘，小转盘自己还在转——这只骑在大圆上的 epicycle(小圆)，正是古人让行星绕圈又倒退的机关",
    "examples": [
      {
        "en": "Each epicycle in the old star map was a circle drawn to make a planet’s loop fit observation.",
        "zh": "旧星图上的每一个本轮都是一只画出来的小圆，好让行星的环路符合观测。"
      }
    ],
    "collocations": [
      "the epicycle of Mars",
      "Ptolemaic epicycles",
      "a model with epicycles"
    ],
    "synonyms": [
      "subsidiary circle",
      "deferent’s circle"
    ],
    "cognates": [
      "cyclic",
      "cycle",
      "cycloid",
      "cyclone"
    ],
    "irregularities": [
      "历史术语：epicycle 是托勒密地心说的核心构件——行星沿本轮转，本轮中心沿大圆(均轮)转，用两个 cycl 的叠加凑出观测到的逆行；哥白尼体系之后退出实用天文学，但仍是科学史高频术语。",
      "前缀对照：epi-(在…之上) 与 epidermis 的 epi 同头同义，永远是“附着在表面之上”；epicycle 就是“贴在大圆上的那只小圆”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'epicycle'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|epicyclus}}, from {{uder|en|grc|ἐπίκυκλος}}, from {{m|grc|ἐπί||upon}} + {{m|grc|κύκλος||circle}}. The ad hoc complication sense is a generalization from the archetype supplied by the Ptolemaic astronomy sense.",
      "sourceUrl": "https://en.wiktionary.org/wiki/epicycle",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cycloid",
    "surface": "cycloid",
    "ipa": {
      "uk": "/ˈsaɪklɔɪd/",
      "us": "/ˈsaɪklɔɪd/"
    },
    "pos": "n",
    "rootIds": [
      "cycl"
    ],
    "cefr": "C2",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "摆线（圆沿直线滚动时圆周上一点画出的曲线）",
    "decomposition": [
      {
        "form": "cycl",
        "lemma": "κύκλος / κυκλικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "圆环·循环"
      },
      {
        "form": "oid",
        "lemma": "-οειδής",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "形状如…的"
      }
    ],
    "morphemeGloss": "cycl(圆) + -oid(形状如…的)：由圆滚出来的形状 → 摆线；车轮边缘一点随车前进在地面拖出的拱形轨迹",
    "mnemonic": "在自行车轮胎上粘一点荧光泥，推车走过夜路，那点光在地面画出一串拱形——车轮 cycl 滚出来的这条曲线，就是 cycloid",
    "examples": [
      {
        "en": "A flashing lamp on a bicycle wheel draws a cycloid across the road as the wheel rolls.",
        "zh": "车轮滚动时，轮上一盏闪动的灯在路面上画出一条摆线。"
      }
    ],
    "collocations": [
      "the cycloid curve",
      "the brachistochrone cycloid",
      "trace a cycloid"
    ],
    "synonyms": [
      "roulette curve",
      "wheel curve"
    ],
    "cognates": [
      "cyclic",
      "cycle",
      "epicycle",
      "cyclone"
    ],
    "irregularities": [
      "数学背景：cycloid 是几何与物理里的经典曲线——它同时是“最快下降线”(brachistochrone)与“等时曲线”(tautochrone)，都由同一个“圆滚出来的形状”定义；教学以“轮胎上一点的轨迹”入门即可。",
      "后缀家族：-oid 表“形状像…”，与 asteroid(星状的) 同尾；cycl + oid 字面即“像圆、由圆生成的形”，不是圆本身。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycloid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|cyclo|oid}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cycloid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "cyclone",
    "surface": "cyclone",
    "ipa": {
      "uk": "/ˈsaɪ.kləʊn/",
      "us": "/ˈsaɪ.kloʊn/"
    },
    "pos": "n",
    "rootIds": [
      "cycl"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "气旋，旋风",
    "decomposition": [
      {
        "form": "cycl",
        "lemma": "κύκλος / κυκλικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "圆环·循环"
      },
      {
        "form": "one",
        "lemma": "-ων",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "旋转现象名词"
      }
    ],
    "morphemeGloss": "cycl(圆环、旋转) + -one(…的现象)：绕中心旋转、卷成环的空气涡旋 → 气旋，旋风",
    "mnemonic": "卫星云图上那团白云绕着风眼转成标准圆环——把整片海面卷进这只大圆里的，就是 cyclone",
    "examples": [
      {
        "en": "The cyclone stripped roofs from villages along the coast before weakening over land.",
        "zh": "气旋掀掉了沿海村庄的屋顶，随后在陆地上减弱。"
      }
    ],
    "collocations": [
      "a tropical cyclone",
      "the eye of the cyclone",
      "a cyclone warning"
    ],
    "synonyms": [
      "whirlwind",
      "storm system",
      "typhoon"
    ],
    "antonyms": [
      "anticyclone"
    ],
    "cognates": [
      "cyclic",
      "cycle",
      "epicycle",
      "cycloid"
    ],
    "irregularities": [
      "地域称呼注记：同一天气系统在北大西洋称 hurricane、西北太平洋称 typhoon，cyclone 是“绕中心旋转的低压系统”的通称与南半球常用称呼；三者所指的 cycl(旋转成环) 机制相同。",
      "反义词成对：anticyclone(反气旋) = anti-(相反) + cyclone，中心气压高、气流向外旋转，与 cyclone 方向相反；教学成对呈现。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cyclone'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der<unc>|grc:κύκλος|grc:κυκλόω|tree=1}}\n{{coin|en|Q3133011|nobycat=1}}, probably in the 1840s, and based on some term in {{uder|en|grc|-}}. Sources disagree on the date and on which Ancient Greek term, though it had to be something derived from either {{m|grc|κύκλος||circle, wheel}} or {{m|grc|κυκλόω||go around in a circle, form a circle, encircle}}, for example the present active participle {{m|grc|κυκλῶν}}. See {{l|en|cycle}} and {{l|en|wheel}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/cyclone",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "plane",
    "surface": "plane",
    "ipa": {
      "uk": "/pleɪn/",
      "us": "/pleɪn/"
    },
    "pos": "n",
    "rootIds": [
      "plan"
    ],
    "cefr": "A2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "平面；水平面",
    "decomposition": [
      {
        "form": "plan",
        "lemma": "plānus",
        "type": "root",
        "lang": "latin",
        "coreImage": "平坦·平面"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "名词拼写尾"
      }
    ],
    "morphemeGloss": "plan(平，plānus) + -e(名词尾)：平坦无起伏、向四周延展的面 → 平面；几何中指无厚度的平面",
    "mnemonic": "桌面上的水摊成 plan(平) 的一层，边界直直铺开、没有一处隆起——几何课本里那张铺平的面，就是 plane",
    "examples": [
      {
        "en": "A sheet of glass lying flat on a table offers a concrete model of a geometric plane.",
        "zh": "平放在桌上的一块玻璃，为几何中的平面提供了一个具体模型。"
      }
    ],
    "collocations": [
      "a horizontal plane",
      "the XY plane",
      "on a different plane"
    ],
    "synonyms": [
      "flat surface",
      "level",
      "surface"
    ],
    "cognates": [
      "esplanade",
      "planar",
      "coplanar",
      "deplane"
    ],
    "irregularities": [
      "root-teaching-required：plane 是 plānus 平坦根 A2 入口——plan(平) + -e(名词尾) 把“平面”还原成“铺平的那张面”，学生由此先立 plan = 平，再进 planar(平面的) / coplanar(共面的) / esplanade(铺开的平地) 都能沿“平”迁移；必须与 group-15 plan-wander(漂泊) 划界：本词属 Latin plānus，不属 Greek πλανάομαι。",
      "一词两义：plane 也常作“飞机”(aeroplane 的简称)，其词源仍是“平的翼面”——飞机因平展的机翼得名；台账取名词“平面”，两个义项共用 plānus 的“平”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plane'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{etymon|en|id=flat|:der|la:plānum|tree=1}}\n{{root|en|ine-pro|*pleh₂-}}\nFrom {{der|en|la|plānum|t=flat surface}}, a noun use of the neuter of {{m|la|plānus|t=plain}}. The word was introduced in the 17th century to distinguish the geometrical senses from the other senses of {{m|en|plain}}. {{doublet|en|llano|piano|plain|plan}}.\n\n====Adjective====\n{{en-adj|er}}\n\n# Of a surface: [[flat]] or [[level]].\n\n=====Derived terms=====\n{{col|en|planeness|planiform}}\n\n=====Translations=====\n{{trans-top|of a surface: flat or level.}}\n* Albanian: {{t+|sq|rrafsh}}\n* Armenian: {{t+|hy|հարթ}}, {{t+|hy|տափակ}}\n* Bashkir: {{t|ba|тигеҙ}}, {{t|ba|яҫы}}\n* Bulgarian: {{t+|bg|равен}}, {{t+|bg|плосък}}\n* Catalan: {{t+|ca|pla}}\n* Chinese:\n*: Mandarin: {{t+|cmn|水平|alt=水平的|tr=shuǐpíng de}}, {{t+|cmn|平面|alt=平面的|tr=píngmiàn de}}\n* Czech: {{t+|cs|plochý}}, {{t+|cs|rovinný}}\n* Danish: {{t+|da|plan}}\n* Dutch: {{t+|nl|vlak}}\n* Esperanto: {{t|eo|ebena}}\n* Finnish: {{t+|fi|tasainen}}\n* French: {{t+|fr|plan}}, {{t+|fr|plat}}\n* Friulian: {{t|fur|plan}}\n* Georgian: {{t|ka|ბრტყელი}}\n* German: {{t+|de|eben}}\n* Greek: {{t+|el|επίπεδος}}, {{t+|el|ίσος|m}}\n* Hebrew: {{t|he|מישורי|tr=mishori}}\n* Hindi: {{t+|hi|समतल}}\n* Hungarian: {{t+|hu|sík}}, {{t+|hu|lapos}}\n* Irish: {{t|ga|plánach}}\n* Italian: {{t+|it|piano}}\n* Latvian: {{t|lv|līdzens}}, {{t|lv|gluds}}\n* Mongolian: {{t+|mn|тэгш}}\n* Neapolitan: {{t|nap|schianato}}\n* Norwegian: {{t+|no|plan}}\n* Polish: {{t+|pl|płaski}}, {{t+|pl|równy}}, {{t+|pl|poziomy}}\n* Portuguese: {{t+|pt|plano}}\n* Russian: {{t+|ru|пло́ский}}, {{t+|ru|ро́вный}}\n* Spanish: {{t+|es|plano}}\n* Swedish: {{t+|sv|plan}}\n* Thai: {{t+|th|เรียบ}}, {{t+|th|ราบ}}\n* Unami: {{t|unm|pàke}}\n* Vietnamese: {{t+|vi|bằng}}, {{t+|vi|phẳng}}, {{t+|vi|bằng phẳng}}\n{{trans-bottom}}\n\n====Noun====\n{{en-noun}}\n\n# A level or flat surface.\n# {{senseid|en|geo}}{{lb|en|geometry}} A flat [[surface]] extending infinitely in all directions (e.g. horizontal or vertical plane); a bounded portion thereof<!--e.g., a planar portion of a geometric shape-->. {{C|en|Surfaces}}\n#* {{quote-journal|en|year=1979|month=August|author=Graham Burtenshaw; Michael S. Welch|title=O.V.S. Bulleid's SR loco-hauled coaches - 1|journal=Railway World|page=396|text=Mirrors in the compartments have been canted out of the vertical '''plane''' to reduce reflections to the passengers when seated.}}\n## {{lb|en|anatomy}} An imaginary plane which divides the body into two portions.\n# A level of existence or development.\n#: {{ux|en|[[astral '''plane''']]}}\n#* {{quote-journal|en|date=04 Dec 82|volume=10|number=20|journal=Gay Community News|page=8|title=Empowered into Enlightenment|author=Catherine Joseph|text=Nettie's stories about her experiences in Africa point out many parallels between the African and American ways of life. Her stories about the African lifestyle and family structure, in particular, point out the sexist and oppressive conditions that women are forced to submit to on a global '''plane'''.}}\n# A roughly flat, thin, often moveable structure used to create lateral force by the flow of air or water over its surface, found on aircraft, submarines, etc.\n#: {{hypo|en|airfoil|hydrofoil|wing#Noun|foreplane|canard|tailplane|stabilizer|horizontal stabilizer|vertical stabilizer}}\n# {{lb|en|computing|Unicode}} Any of 17 designated [[range]]s of 2<sup>16</sup> (65,536) [[sequential]] [[code point]]s each.\n\n=====Hyponyms=====\n* {{sense|mathematics}} {{l|en|real plane}}, {{l|en|complex plane}}\n* {{sense|anatomy}} {{l|en|coronal plane}}, {{l|en|frontal plane}}, {{l|en|sagittal plane}}, {{l|en|transverse plane}}\n* {{s|level of existence}} {{l|en|astral plane}}\n* {{s|control surface}} {{l|en|diving plane}}\n* {{s|Unicode}} {{l|en|BMP}}, {{l|en|PUP}}, {{l|en|SIP}}, {{l|en|SMP}}, {{l|en|SPUA}}, {{l|en|SSP}}, {{l|en|supplementary plane}}, {{l|en|TIP}}\n\n=====Derived terms=====\n{{col|en|planeswalker|backplane|centerplane|antiplane|Moufang plane|biplane|Bragg plane|inclined plane|interplane|intraplane|monoplane|multiplane|plane geometry|plane of existence|planeswalker|quadruplane|sesquiplane|subplane|convexoplane|coplane|triplane|aerospace plane|astral plane|axial plane|bedding plane|bit plane|capping plane|Cartesian plane|chase plane|compass plane|data plane|datum plane|divisional plane|doomsday plane|ecliptic plane|equatorial plane|Euclidean plane|false plane tree|Fano plane| ghost plane|gutter plane|fault plane|fighter plane|focal plane|fracture plane|Frankfurt plane|gliding plane|half-plane|horizontal plane|hyperbolic plane|inclined plane|invariable plane|jack plane|jet plane|jointer plane|plane of insertion|land the plane|Laplace plane|lead plane|London plane|London plane tree|median plane|mesial plane|oblique plane|orbital plane|paper plane|phase plane|picture plane|plane angle|plane curve|plane fright|plane graph|plane iron|plane mirror|plane of ecliptic|plane of symmetry|plane polarized light|plane sailing|plane table|plane tree,planetree|plane wave|plane-mate|plane-parallel|projective plane|proof plane|rabbet plane|radical plane|real projective plane|reed plane|reglet plane|rocket plane|spaceplane|aquaplane|S plane|scaleboard plane|sniffer plane|spotter plane|spy plane|tangent plane|transaxial plane|transpyloric plane|view plane|X-plane|zoo plane|bow plane|planelike|coordinate plane|death plane|fairwater plane|plane joint|stern plane|symmetry plane| plan ahead|time plane|in-plane switching|eigenplane|hyperplane|inplane|mainplane|microplane|midplane|nonplane|omniplane|phylloplane|planal|planation|planigon|rhizoplane|superplane|waterplane|abstract plane|control plane|emotional plane|forwarding plane|mail plane|mental plane|physical plane|spiritual plane|user plane|Argand plane}}\n\n=====Related terms=====\n* {{l|en|plain}}\n* {{l|en|planar}}\n* {{l|en|planate}}\n\n=====Descendants=====\n* {{desc|bor=1|ga|plána}}\n\n=====Translations=====\n{{trans-top|level or flat surface}}\n* Albanian: {{t+|sq|rrafsh|m}}\n* Azerbaijani: {{t|az|yastılıq}}\n* Bulgarian: {{t+|bg|равнина|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|平面}}\n* Czech: {{t+|cs|rovina|f}}\n* Dutch: {{t+|nl|vlak}}\n* Finnish: {{t+|fi|taso}}\n* Greek: {{t+|el|επίπεδο|n}}\n* Gujarati: {{t|gu|સપાટ}}, {{t|gu|સમતલ}}, {{t|gu|સમતળ}}\n* Hindi: {{t+|hi|समतल}}\n* Hungarian: {{t+|hu|sík}}\n* Italian: {{t+|it|piano|m}}\n* Japanese: {{t+|ja|平面|tr=heimen}}\n* Kannada: {{t+|kn|ಸಮತಲ}}\n* Korean: {{t+|ko|평면(平面)}}\n* Māori: {{t|mi|haupapa}}\n* Polish: {{t|pl|równia|f}}\n* Slovene: {{t+|sl|ravnina|f}}\n* Spanish: {{t+|es|plano|m}}\n* Swedish: {{t+|sv|plan|n}}\n* Thai: {{t+|th|ระนาบ}}\n* Turkish: {{t+|tr|yüzey}}\n* Unami: {{t|unm|shinkae}}\n{{trans-bottom}}\n\n{{trans-top|geometry: flat surface extending infinitely in all directions}}\n* Armenian: {{t+|hy|հարթություն}}\n* Azerbaijani: {{t+|az|müstəvi}}\n* Bulgarian: {{t+|bg|равнина|f}}\n* Catalan: {{t+|ca|pla|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|平面}}\n* Czech: {{t+|cs|rovina|f}}, {{t+|cs|plocha|f}}\n* Danish: {{t+|da|plan|c}}\n* Dutch: {{t+|nl|vlak|n}}\n* Esperanto: {{t+|eo|ebeno}}\n* Estonian: {{t|et|tasand}}\n* Finnish: {{t+|fi|taso}}\n* French: {{t+|fr|plan|m}}\n* German: {{t+|de|Ebene|f}}\n* Greek: {{t+|el|επίπεδο|n}}\n* Hebrew: {{t+check|he|מישור|m|tr=mishor}}\n* Hindi: {{t+|hi|समतल}}\n* Hungarian: {{t+|hu|sík}}\n* Ido: {{t+check|io|plano}}\n* Irish: {{t|ga|plána|m}}\n* Italian: {{t+|it|piano|m}}\n* Japanese: {{t+|ja|平面|tr=heimen}}\n* Kannada: {{t+|kn|ಸಮತಲ}}\n* Khmer: {{t|km|ផ្ទៃរាប}}\n* Korean: {{t+|ko|평면(平面)}}\n* Latin: {{t|la|planum|n}}\n* Latvian: {{t+|lv|plakne|f}}\n* Lithuanian: {{t|lt|plokštuma}}\n* Malay: {{t|ms|satah}}\n* Norwegian: {{t+|no|plan|n}}\n* Persian: {{t+check|fa|صفحه}}\n* Polish: {{t+|pl|płaszczyzna|f}}\n* Portuguese: {{t+|pt|plano|m}}\n* Romanian: {{t+|ro|plan|n}}\n* Russian: {{t+|ru|пло́скость|f}}\n* Slovak: {{t-check|sk|rovina|f}}\n* Spanish: {{t+|es|plano|m}}\n* Swedish: {{t+|sv|plan|n}}\n* Tagalog: {{t|tl|lapya}}\n* Telugu: {{t+check|te|తలము}}\n* Thai: {{t+|th|ระนาบ}}\n* Turkish: {{t+|tr|düzlem}}\n* Vietnamese: {{t+|vi|mặt phẳng}}\n{{trans-bottom}}\n\n{{trans-top|level of existence}}\n* Armenian: {{t+|hy|մակարդակ}}\n* Bashkir: {{t|ba|кимәл}}\n* Bulgarian: {{t+|bg|измерение|n}}\n* Chinese:\n*: Mandarin: {{t|cmn|位面}}, {{t+|cmn|界}}\n* Czech: {{t+|cs|rovina|f}}\n* Danish: {{t+|da|plan|n}}\n* Dutch: {{t+|nl|vlak|n}}\n* Finnish: {{t+|fi|taso}}\n* German: {{t+|de|Ebene|f}}\n* Italian: {{t+|it|piano|m}}\n* Norwegian: {{t+|no|plan|n}}\n* Polish: {{t+|pl|wymiar|m-in}}, {{t+|pl|poziom|m-in}}\n* Portuguese: {{t+|pt|plano|m}}\n* Russian: {{t+|ru|у́ровень|m}}\n* Slovak: {{t|sk|rovina|f}}\n* Slovene: {{t+|sl|raven|f}}\n* Swedish: {{t+|sv|plan|n}}\n* Vietnamese: {{t+|vi|trình độ}}, {{t+|vi|mức}}\n{{trans-bottom}}\n\n{{trans-top|structure to create lateral force}}\n* Finnish: {{t+|fi|siipi}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/plane",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "esplanade",
    "surface": "esplanade",
    "ipa": {
      "uk": "/ˈɛspləˌneɪd/",
      "us": "/ˈɛspləˌneɪd/"
    },
    "pos": "n",
    "rootIds": [
      "plan"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "（临海或临河的）平坦广场，散步大道",
    "decomposition": [
      {
        "form": "es",
        "lemma": "ex-",
        "type": "prefix",
        "lang": "french",
        "coreImage": "向外·展开"
      },
      {
        "form": "plan",
        "lemma": "plānus",
        "type": "root",
        "lang": "latin",
        "coreImage": "平坦·平面"
      },
      {
        "form": "ade",
        "lemma": "-āta",
        "type": "suffix",
        "lang": "french",
        "coreImage": "场所·地带名词"
      }
    ],
    "morphemeGloss": "es-(= ex- 向外) + plan(平) + -ade(场所、地带)：向外铺开的一整片平地 → 平坦广场；常特指临海或临河的散步大道",
    "mnemonic": "海滨那条 plan(平) 铺开、专门给人 es(走出去) 散步的长街——脚下一路没有台阶，两侧是海风，这条路就是 esplanade",
    "examples": [
      {
        "en": "Musicians set up speakers along the esplanade for the open-air summer festival.",
        "zh": "音乐家们沿着这条滨海广场架起音箱，举办露天夏季节。"
      }
    ],
    "collocations": [
      "a seaside esplanade",
      "stroll along the esplanade",
      "the hotel esplanade"
    ],
    "synonyms": [
      "promenade",
      "waterfront walk",
      "plaza"
    ],
    "cognates": [
      "plane",
      "planar",
      "coplanar",
      "deplane"
    ],
    "irregularities": [
      "前缀形变：es- 是 ex-(向外) 经法语传入的变体，与 es- + plate → esplanade 的“向外铺平”字面一致；教学把 es 讲成“走出去”，与 deplane 的 de(离开) 对照。",
      "与 group-15 plan-wander 划界：本词是 Latin plānus“平坦”的派生，与 Greek πλανάομαι“漂泊”无关，不进 plan-wander 的词群与 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'esplanade'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n1590s, from {{bor|en|fr|esplanade||clear, level space}}, from either {{der|en|es|esplanada}} ({{m|es|explanada}}), form of {{m|es|esplanar||to flatten, to make level}} or {{cog|it|spianata}}, form of {{m|it|spianare}} (of the same meaning), both from {{der|en|la|explānāre}}, from which English {{m|en|explain}}; see also {{m|en|plain||level area, to flatten}}.<ref>{{R:Online Etymology Dictionary}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/esplanade",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "planar",
    "surface": "planar",
    "ipa": {
      "uk": "/ˈpleɪnə/",
      "us": "/ˈpleɪnɚ/"
    },
    "pos": "adj",
    "rootIds": [
      "plan"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "平面的；在同一平面内铺展的",
    "decomposition": [
      {
        "form": "plan",
        "lemma": "plānus",
        "type": "root",
        "lang": "latin",
        "coreImage": "平坦·平面"
      },
      {
        "form": "ar",
        "lemma": "-āris",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "plan(平面) + -ar(与…有关的)：具有平面这一属性的 → 平面的；如 planar graph 平面图（所有边都可画在同一平面内）",
    "mnemonic": "把一张图的所有边都画在同一张纸上、谁也不用跨过谁——整张图 plan(平) 铺在一个面上，这种性质叫 planar",
    "examples": [
      {
        "en": "Organic chemists draw benzene as a planar hexagon so every bond length reads as equal.",
        "zh": "有机化学家把苯画成平面六边形，这样每个键长看起来都相等。"
      }
    ],
    "collocations": [
      "planar geometry",
      "a planar molecule",
      "a planar graph"
    ],
    "synonyms": [
      "flat",
      "two-dimensional",
      "level"
    ],
    "antonyms": [
      "non-planar",
      "three-dimensional"
    ],
    "cognates": [
      "plane",
      "esplanade",
      "coplanar",
      "deplane"
    ],
    "irregularities": [
      "后缀家族：-ar 与 molecular(分子的)、solar(太阳的) 的 -ar 同为拉丁 -āris“与…有关的”，plan + ar 字面即“平面的”；教学把 -ar 当可替换尾巴。",
      "与 coplanar 分层：planar 说“本身是平的”，coplanar 说“几个对象共用同一个平面”；一个是属性判断，一个是关系判断。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'planar'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*pleh₂-}}\nFrom {{bor|en|la-lat|plānārius||relating to a plane}}, derived from {{der|en|la|plānus|t=flat”, “level}}, equivalent to {{suf|en|plane|ar}}, ultimately from {{der|en|ine-pro|*pleh₂-||flat}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/planar",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "coplanar",
    "surface": "coplanar",
    "ipa": {
      "uk": "/kəʊˈpleɪnə(ɹ)/",
      "us": "/kəʊˈpleɪnə(ɹ)/"
    },
    "pos": "adj",
    "rootIds": [
      "plan"
    ],
    "cefr": "C2",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "共面的（位于同一平面内）",
    "decomposition": [
      {
        "form": "co",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·一起"
      },
      {
        "form": "plan",
        "lemma": "plānus",
        "type": "root",
        "lang": "latin",
        "coreImage": "平坦·平面"
      },
      {
        "form": "ar",
        "lemma": "-āris",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "co-(共同) + plan(平面) + -ar(与…有关的)：几个对象处在同一个平面上 → 共面的；几何与向量中的常用判定",
    "mnemonic": "三枚硬币同时贴在同一块玻璃上，谁也不悬空——co(一起) 落在 plan(同一张平面) 上，三者就是 coplanar",
    "examples": [
      {
        "en": "The surveyor proved the three control points were coplanar by checking them with a laser level.",
        "zh": "测量员用激光水平仪验证了这三个控制点是共面的。"
      }
    ],
    "collocations": [
      "coplanar points",
      "coplanar vectors",
      "the three axes are coplanar"
    ],
    "synonyms": [
      "lying in the same plane",
      "co-level"
    ],
    "antonyms": [
      "non-coplanar"
    ],
    "cognates": [
      "plane",
      "esplanade",
      "planar",
      "deplane"
    ],
    "irregularities": [
      "前缀同化：co- 是 con-(共同) 在 p 前的同化形式，与 cooperate(合作) 的 co- 同一机制；co + plan + ar 即“共同处于平面上”。",
      "判定语境：coplanar 常与 points / vectors / lines 搭配，回答“它们能不能落在同一张纸上”；教学用硬币贴玻璃的场景把关系判断讲成可见的摆放。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'coplanar'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|co-|planar|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/coplanar",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "deplane",
    "surface": "deplane",
    "ipa": {
      "uk": "/diːˈpleɪn/",
      "us": "/diːˈpleɪn/"
    },
    "pos": "v",
    "rootIds": [
      "plan"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "下飞机",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向下·离开"
      },
      {
        "form": "plan",
        "lemma": "plānus",
        "type": "root",
        "lang": "latin",
        "coreImage": "平坦·平面"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "动词拼写尾"
      }
    ],
    "morphemeGloss": "de-(向下、离开) + plan(平面，指机舱地板所在的那一层平的面) + -e(动词)：从飞机所在的那层平面上下来 → 下飞机",
    "mnemonic": "舱门一开，旅客 de(下来) 离开机舱那层 plan(平面)，一个接一个走下舷梯——这个走下平面的动作，就是 deplane",
    "examples": [
      {
        "en": "Passengers deplane in small groups so the jet bridge never becomes crowded.",
        "zh": "乘客分批下飞机，免得廊桥变得拥挤。"
      }
    ],
    "collocations": [
      "deplane at the gate",
      "passengers began to deplane",
      "deplane via the rear stairs"
    ],
    "synonyms": [
      "disembark",
      "get off the plane",
      "leave the aircraft"
    ],
    "antonyms": [
      "emplane",
      "board"
    ],
    "cognates": [
      "plane",
      "esplanade",
      "planar",
      "coplanar"
    ],
    "irregularities": [
      "构词对照：deplane(下飞机) 与 emplane(上飞机) 一对，de-(离开) 与 em-(= en- 进入) 方向相反，中间都挂着 plānus 的“机舱平面”；航空语域专用词。",
      "与 group-15 plan-wander 划界：本词是 Latin plānus“平坦·平面”的动词化，与 Greek πλάνη“漂泊”无关，不进 plan-wander 词群。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'deplane'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n[[File:Operation Smile-2006 05 02 Baghdad.jpg|thumb|Iraqi children and their escorts '''deplane''' an Air Force C-17 Globemaster III at Baghdad International Airport in 2006.]]\nFrom {{prefix|en|de|plane}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/deplane",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-alias",
    "type": "meaning-mcq",
    "wordIds": [
      "alias"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "alias",
    "options": [
      "交替，轮流；间隔（做）",
      "不在场证明；推脱的借口",
      "外星人；外国人，异乡人",
      "别名，化名"
    ],
    "optionWordIds": [
      "alternate",
      "alibi",
      "alien",
      "alias"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-alias",
    "type": "spell",
    "wordIds": [
      "alias"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "别名，化名",
    "rootHint": "ali = 其他·异己",
    "accepted": [
      "alias"
    ]
  },
  {
    "id": "cloze-ali-alias",
    "type": "cloze",
    "wordIds": [
      "alias"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The spy ran the operation under an invented ______ that appeared on no official list.",
    "requiredPos": "n",
    "correctWordId": "alias",
    "options": [
      "unanimous",
      "alternate",
      "alias",
      "adulterate"
    ]
  },
  {
    "id": "mcq-alibi",
    "type": "meaning-mcq",
    "wordIds": [
      "alibi"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "alibi",
    "options": [
      "外星人；外国人，异乡人",
      "交替，轮流；间隔（做）",
      "掺假，掺杂（使品质不纯）",
      "不在场证明；推脱的借口"
    ],
    "optionWordIds": [
      "alien",
      "alternate",
      "adulterate",
      "alibi"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-alibi",
    "type": "spell",
    "wordIds": [
      "alibi"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "不在场证明；推脱的借口",
    "rootHint": "ali = 其他·异己",
    "accepted": [
      "alibi"
    ]
  },
  {
    "id": "cloze-ali-alibi",
    "type": "cloze",
    "wordIds": [
      "alibi"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The defendant’s hotel key records gave him a solid ______ for the hour of the robbery.",
    "requiredPos": "n",
    "correctWordId": "alibi",
    "options": [
      "adulterate",
      "alibi",
      "primordial",
      "alternate"
    ]
  },
  {
    "id": "mcq-alien",
    "type": "meaning-mcq",
    "wordIds": [
      "alien"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "alien",
    "options": [
      "交替，轮流；间隔（做）",
      "掺假，掺杂（使品质不纯）",
      "外星人；外国人，异乡人",
      "别名，化名"
    ],
    "optionWordIds": [
      "alternate",
      "adulterate",
      "alien",
      "alias"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-alien",
    "type": "spell",
    "wordIds": [
      "alien"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "外星人；外国人，异乡人",
    "rootHint": "ali = 其他·异己",
    "accepted": [
      "alien"
    ]
  },
  {
    "id": "cloze-ali-alien",
    "type": "cloze",
    "wordIds": [
      "alien"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the film, the lone ______ struggles to understand why humans fear what they cannot name.",
    "requiredPos": "n",
    "correctWordId": "alien",
    "options": [
      "adulterate",
      "immense",
      "alternate",
      "alien"
    ]
  },
  {
    "id": "mcq-adulterate",
    "type": "meaning-mcq",
    "wordIds": [
      "adulterate"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "adulterate",
    "options": [
      "交替，轮流；间隔（做）",
      "别名，化名",
      "掺假，掺杂（使品质不纯）",
      "外星人；外国人，异乡人"
    ],
    "optionWordIds": [
      "alternate",
      "alias",
      "adulterate",
      "alien"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-adulterate",
    "type": "spell",
    "wordIds": [
      "adulterate"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "掺假，掺杂（使品质不纯）",
    "rootHint": "ali = 其他·异己",
    "accepted": [
      "adulterate"
    ]
  },
  {
    "id": "cloze-ali-adulterate",
    "type": "cloze",
    "wordIds": [
      "adulterate"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The inspector warned that watering the milk would ______ it and break the purity standard.",
    "requiredPos": "v",
    "correctWordId": "adulterate",
    "options": [
      "alias",
      "adulterate",
      "alibi",
      "alien"
    ]
  },
  {
    "id": "mcq-alternate",
    "type": "meaning-mcq",
    "wordIds": [
      "alternate"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "alternate",
    "options": [
      "交替，轮流；间隔（做）",
      "不在场证明；推脱的借口",
      "别名，化名",
      "外星人；外国人，异乡人"
    ],
    "optionWordIds": [
      "alternate",
      "alibi",
      "alias",
      "alien"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-alternate",
    "type": "spell",
    "wordIds": [
      "alternate"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "交替，轮流；间隔（做）",
    "rootHint": "ali = 其他·异己",
    "accepted": [
      "alternate"
    ]
  },
  {
    "id": "cloze-ali-alternate",
    "type": "cloze",
    "wordIds": [
      "alternate"
    ],
    "rootIds": [
      "ali"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "On the night shift, nurses ______ between monitoring the machine and updating the chart.",
    "requiredPos": "v",
    "correctWordId": "alternate",
    "options": [
      "alibi",
      "alien",
      "alias",
      "alternate"
    ]
  },
  {
    "id": "mm-ali",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ali"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ali' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ali",
    "options": [
      "胃·腹腔",
      "其他·异己",
      "绷紧的弦",
      "命名"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-amorphous",
    "type": "meaning-mcq",
    "wordIds": [
      "amorphous"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "amorphous",
    "options": [
      "词素（语言中最小的意义单位）",
      "拟人化（把人的特征赋予非人事物）",
      "无定形的；没有明确结构的",
      "变形，蜕变；彻底改造"
    ],
    "optionWordIds": [
      "morpheme",
      "anthropomorphism",
      "amorphous",
      "metamorphosis"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-amorphous",
    "type": "spell",
    "wordIds": [
      "amorphous"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "无定形的；没有明确结构的",
    "rootHint": "morph = 塑形·模样",
    "accepted": [
      "amorphous"
    ]
  },
  {
    "id": "cloze-morph-amorphous",
    "type": "cloze",
    "wordIds": [
      "amorphous"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Under the microscope the sample looked like an ______ grey smear with no clear outline.",
    "requiredPos": "adj",
    "correctWordId": "amorphous",
    "options": [
      "anthropomorphism",
      "morphology",
      "metamorphosis",
      "amorphous"
    ]
  },
  {
    "id": "mcq-metamorphosis",
    "type": "meaning-mcq",
    "wordIds": [
      "metamorphosis"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "metamorphosis",
    "options": [
      "词素（语言中最小的意义单位）",
      "拟人化（把人的特征赋予非人事物）",
      "变形，蜕变；彻底改造",
      "无定形的；没有明确结构的"
    ],
    "optionWordIds": [
      "morpheme",
      "anthropomorphism",
      "metamorphosis",
      "amorphous"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-metamorphosis",
    "type": "spell",
    "wordIds": [
      "metamorphosis"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "变形，蜕变；彻底改造",
    "rootHint": "morph = 塑形·模样",
    "accepted": [
      "metamorphosis"
    ]
  },
  {
    "id": "cloze-morph-metamorphosis",
    "type": "cloze",
    "wordIds": [
      "metamorphosis"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The caterpillar’s ______ into a butterfly takes place inside a sealed chrysalis.",
    "requiredPos": "n",
    "correctWordId": "metamorphosis",
    "options": [
      "amorphous",
      "pellucid",
      "metamorphosis",
      "regress"
    ]
  },
  {
    "id": "mcq-morphology",
    "type": "meaning-mcq",
    "wordIds": [
      "morphology"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "morphology",
    "options": [
      "拟人化（把人的特征赋予非人事物）",
      "变形，蜕变；彻底改造",
      "词素（语言中最小的意义单位）",
      "形态学；生物的形态结构"
    ],
    "optionWordIds": [
      "anthropomorphism",
      "metamorphosis",
      "morpheme",
      "morphology"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-morphology",
    "type": "spell",
    "wordIds": [
      "morphology"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "形态学；生物的形态结构",
    "rootHint": "morph = 塑形·模样",
    "accepted": [
      "morphology"
    ]
  },
  {
    "id": "cloze-morph-morphology",
    "type": "cloze",
    "wordIds": [
      "morphology"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her thesis compares the ______ of three unrelated languages spoken along the river.",
    "requiredPos": "n",
    "correctWordId": "morphology",
    "options": [
      "morphology",
      "manufacture",
      "amorphous",
      "degenerate"
    ]
  },
  {
    "id": "mcq-morpheme",
    "type": "meaning-mcq",
    "wordIds": [
      "morpheme"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "morpheme",
    "options": [
      "拟人化（把人的特征赋予非人事物）",
      "变形，蜕变；彻底改造",
      "形态学；生物的形态结构",
      "词素（语言中最小的意义单位）"
    ],
    "optionWordIds": [
      "anthropomorphism",
      "metamorphosis",
      "morphology",
      "morpheme"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-morpheme",
    "type": "spell",
    "wordIds": [
      "morpheme"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "词素（语言中最小的意义单位）",
    "rootHint": "morph = 塑形·模样",
    "accepted": [
      "morpheme"
    ]
  },
  {
    "id": "cloze-morph-morpheme",
    "type": "cloze",
    "wordIds": [
      "morpheme"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Linguists count “-ed” as a single ______ that carries the meaning of past time.",
    "requiredPos": "n",
    "correctWordId": "morpheme",
    "options": [
      "amorphous",
      "morpheme",
      "detract",
      "homogeneous"
    ]
  },
  {
    "id": "mcq-anthropomorphism",
    "type": "meaning-mcq",
    "wordIds": [
      "anthropomorphism"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anthropomorphism",
    "options": [
      "拟人化（把人的特征赋予非人事物）",
      "无定形的；没有明确结构的",
      "形态学；生物的形态结构",
      "词素（语言中最小的意义单位）"
    ],
    "optionWordIds": [
      "anthropomorphism",
      "amorphous",
      "morphology",
      "morpheme"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-anthropomorphism",
    "type": "spell",
    "wordIds": [
      "anthropomorphism"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "拟人化（把人的特征赋予非人事物）",
    "rootHint": "morph = 塑形·模样",
    "accepted": [
      "anthropomorphism"
    ]
  },
  {
    "id": "cloze-morph-anthropomorphism",
    "type": "cloze",
    "wordIds": [
      "anthropomorphism"
    ],
    "rootIds": [
      "morph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Naming the storm and giving it a temper is a form of ______ that helps children follow forecasts.",
    "requiredPos": "n",
    "correctWordId": "anthropomorphism",
    "options": [
      "anthropomorphism",
      "compel",
      "detract",
      "amorphous"
    ]
  },
  {
    "id": "mm-morph",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "morph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'morph' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "morph",
    "options": [
      "感受·受苦",
      "手指·脚趾",
      "攀登·登爬",
      "塑形·模样"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-chromatic",
    "type": "meaning-mcq",
    "wordIds": [
      "chromatic"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "chromatic",
    "options": [
      "有色的；与颜色有关的",
      "无色的；消色差的",
      "铬；镀铬的光亮金属表面",
      "单色的；黑白的"
    ],
    "optionWordIds": [
      "chromatic",
      "achromatic",
      "chrome",
      "monochrome"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-chromatic",
    "type": "spell",
    "wordIds": [
      "chromatic"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "有色的；与颜色有关的",
    "rootHint": "chro = 颜色·染",
    "accepted": [
      "chromatic"
    ]
  },
  {
    "id": "cloze-chro-chromatic",
    "type": "cloze",
    "wordIds": [
      "chromatic"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The instrument’s ______ scale adds the sharpened notes between the familiar white keys.",
    "requiredPos": "adj",
    "correctWordId": "chromatic",
    "options": [
      "chrome",
      "chromium",
      "chromatic",
      "pericardium"
    ]
  },
  {
    "id": "mcq-monochrome",
    "type": "meaning-mcq",
    "wordIds": [
      "monochrome"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "monochrome",
    "options": [
      "铬；镀铬的光亮金属表面",
      "单色的；黑白的",
      "无色的；消色差的",
      "铬（元素符号 Cr，原子序数 24）"
    ],
    "optionWordIds": [
      "chrome",
      "monochrome",
      "achromatic",
      "chromium"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-monochrome",
    "type": "spell",
    "wordIds": [
      "monochrome"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "单色的；黑白的",
    "rootHint": "chro = 颜色·染",
    "accepted": [
      "monochrome"
    ]
  },
  {
    "id": "cloze-chro-monochrome",
    "type": "cloze",
    "wordIds": [
      "monochrome"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The old newsroom printer could produce only ______ images, so every front page came out grey.",
    "requiredPos": "adj",
    "correctWordId": "monochrome",
    "options": [
      "monochrome",
      "chromium",
      "blastula",
      "chrome"
    ]
  },
  {
    "id": "mcq-chrome",
    "type": "meaning-mcq",
    "wordIds": [
      "chrome"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "chrome",
    "options": [
      "单色的；黑白的",
      "无色的；消色差的",
      "铬（元素符号 Cr，原子序数 24）",
      "铬；镀铬的光亮金属表面"
    ],
    "optionWordIds": [
      "monochrome",
      "achromatic",
      "chromium",
      "chrome"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-chrome",
    "type": "spell",
    "wordIds": [
      "chrome"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "铬；镀铬的光亮金属表面",
    "rootHint": "chro = 颜色·染",
    "accepted": [
      "chrome"
    ]
  },
  {
    "id": "cloze-chro-chrome",
    "type": "cloze",
    "wordIds": [
      "chrome"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After years of salt spray, the bumper’s ______ had begun to blister and flake.",
    "requiredPos": "n",
    "correctWordId": "chrome",
    "options": [
      "chrome",
      "monochrome",
      "achromatic",
      "chromatic"
    ]
  },
  {
    "id": "mcq-chromium",
    "type": "meaning-mcq",
    "wordIds": [
      "chromium"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "chromium",
    "options": [
      "单色的；黑白的",
      "铬；镀铬的光亮金属表面",
      "无色的；消色差的",
      "铬（元素符号 Cr，原子序数 24）"
    ],
    "optionWordIds": [
      "monochrome",
      "chrome",
      "achromatic",
      "chromium"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-chromium",
    "type": "spell",
    "wordIds": [
      "chromium"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "铬（元素符号 Cr，原子序数 24）",
    "rootHint": "chro = 颜色·染",
    "accepted": [
      "chromium"
    ]
  },
  {
    "id": "cloze-chro-chromium",
    "type": "cloze",
    "wordIds": [
      "chromium"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Adding a small amount of ______ to the steel gave the blade its blue-grey hardness.",
    "requiredPos": "n",
    "correctWordId": "chromium",
    "options": [
      "chromatic",
      "achromatic",
      "chromium",
      "monochrome"
    ]
  },
  {
    "id": "mcq-achromatic",
    "type": "meaning-mcq",
    "wordIds": [
      "achromatic"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "achromatic",
    "options": [
      "有色的；与颜色有关的",
      "铬（元素符号 Cr，原子序数 24）",
      "无色的；消色差的",
      "铬；镀铬的光亮金属表面"
    ],
    "optionWordIds": [
      "chromatic",
      "chromium",
      "achromatic",
      "chrome"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-achromatic",
    "type": "spell",
    "wordIds": [
      "achromatic"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "无色的；消色差的",
    "rootHint": "chro = 颜色·染",
    "accepted": [
      "achromatic"
    ]
  },
  {
    "id": "cloze-chro-achromatic",
    "type": "cloze",
    "wordIds": [
      "achromatic"
    ],
    "rootIds": [
      "chro"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A well-corrected ______ lens brings light to one focus without fringing it into a rainbow.",
    "requiredPos": "adj",
    "correctWordId": "achromatic",
    "options": [
      "achromatic",
      "virago",
      "chrome",
      "chromium"
    ]
  },
  {
    "id": "mm-chro",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "chro"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chro' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "chro",
    "options": [
      "蛇·蜿蜒",
      "弯曲·弧形",
      "颜色·染",
      "水"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-cyclic",
    "type": "meaning-mcq",
    "wordIds": [
      "cyclic"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cyclic",
    "options": [
      "摆线（圆沿直线滚动时圆周上一点画出的曲线）",
      "循环，周期；一轮",
      "气旋，旋风",
      "循环的，周期的"
    ],
    "optionWordIds": [
      "cycloid",
      "cycle",
      "cyclone",
      "cyclic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-cyclic",
    "type": "spell",
    "wordIds": [
      "cyclic"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "循环的，周期的",
    "rootHint": "cycl = 圆环·循环",
    "accepted": [
      "cyclic"
    ]
  },
  {
    "id": "cloze-cycl-cyclic",
    "type": "cloze",
    "wordIds": [
      "cyclic"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Tidal patterns are ______, repeating the same rise and fall with clockwork regularity.",
    "requiredPos": "adj",
    "correctWordId": "cyclic",
    "options": [
      "cycle",
      "epicycle",
      "cyclone",
      "cyclic"
    ]
  },
  {
    "id": "mcq-cycle",
    "type": "meaning-mcq",
    "wordIds": [
      "cycle"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cycle",
    "options": [
      "摆线（圆沿直线滚动时圆周上一点画出的曲线）",
      "循环，周期；一轮",
      "循环的，周期的",
      "本轮（天文学中沿大圆滚动的小圆）"
    ],
    "optionWordIds": [
      "cycloid",
      "cycle",
      "cyclic",
      "epicycle"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-cycle",
    "type": "spell",
    "wordIds": [
      "cycle"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "循环，周期；一轮",
    "rootHint": "cycl = 圆环·循环",
    "accepted": [
      "cycle"
    ]
  },
  {
    "id": "cloze-cycl-cycle",
    "type": "cloze",
    "wordIds": [
      "cycle"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Drought, flood, and recovery form a ______ that the valley has repeated for centuries.",
    "requiredPos": "n",
    "correctWordId": "cycle",
    "options": [
      "eloquent",
      "monogamous",
      "cycle",
      "cyclic"
    ]
  },
  {
    "id": "mcq-epicycle",
    "type": "meaning-mcq",
    "wordIds": [
      "epicycle"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "epicycle",
    "options": [
      "气旋，旋风",
      "循环，周期；一轮",
      "本轮（天文学中沿大圆滚动的小圆）",
      "摆线（圆沿直线滚动时圆周上一点画出的曲线）"
    ],
    "optionWordIds": [
      "cyclone",
      "cycle",
      "epicycle",
      "cycloid"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-epicycle",
    "type": "spell",
    "wordIds": [
      "epicycle"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "本轮（天文学中沿大圆滚动的小圆）",
    "rootHint": "cycl = 圆环·循环",
    "accepted": [
      "epicycle"
    ]
  },
  {
    "id": "cloze-cycl-epicycle",
    "type": "cloze",
    "wordIds": [
      "epicycle"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In Ptolemy’s sky map, each planet rides a small ______ around a larger circle.",
    "requiredPos": "n",
    "correctWordId": "epicycle",
    "options": [
      "impressive",
      "cyclic",
      "epicycle",
      "compensate"
    ]
  },
  {
    "id": "mcq-cycloid",
    "type": "meaning-mcq",
    "wordIds": [
      "cycloid"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cycloid",
    "options": [
      "循环的，周期的",
      "气旋，旋风",
      "摆线（圆沿直线滚动时圆周上一点画出的曲线）",
      "循环，周期；一轮"
    ],
    "optionWordIds": [
      "cyclic",
      "cyclone",
      "cycloid",
      "cycle"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-cycloid",
    "type": "spell",
    "wordIds": [
      "cycloid"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "摆线（圆沿直线滚动时圆周上一点画出的曲线）",
    "rootHint": "cycl = 圆环·循环",
    "accepted": [
      "cycloid"
    ]
  },
  {
    "id": "cloze-cycl-cycloid",
    "type": "cloze",
    "wordIds": [
      "cycloid"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A point on a rolling wheel traces a ______, the curve a bicycle lamp draws on wet pavement.",
    "requiredPos": "n",
    "correctWordId": "cycloid",
    "options": [
      "cyclic",
      "cycloid",
      "oppress",
      "prolific"
    ]
  },
  {
    "id": "mcq-cyclone",
    "type": "meaning-mcq",
    "wordIds": [
      "cyclone"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cyclone",
    "options": [
      "本轮（天文学中沿大圆滚动的小圆）",
      "气旋，旋风",
      "循环，周期；一轮",
      "摆线（圆沿直线滚动时圆周上一点画出的曲线）"
    ],
    "optionWordIds": [
      "epicycle",
      "cyclone",
      "cycle",
      "cycloid"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-cyclone",
    "type": "spell",
    "wordIds": [
      "cyclone"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "气旋，旋风",
    "rootHint": "cycl = 圆环·循环",
    "accepted": [
      "cyclone"
    ]
  },
  {
    "id": "cloze-cycl-cyclone",
    "type": "cloze",
    "wordIds": [
      "cyclone"
    ],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The harbour closed as the ______ gathered strength and began to rotate around a clear eye.",
    "requiredPos": "n",
    "correctWordId": "cyclone",
    "options": [
      "express",
      "cyclone",
      "diploid",
      "cyclic"
    ]
  },
  {
    "id": "mm-cycl",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "cycl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cycl' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cycl",
    "options": [
      "圆环·循环",
      "坐席·安坐",
      "形状",
      "变化·多样"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-plane",
    "type": "meaning-mcq",
    "wordIds": [
      "plane"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "plane",
    "options": [
      "共面的（位于同一平面内）",
      "平面的；在同一平面内铺展的",
      "平面；水平面",
      "下飞机"
    ],
    "optionWordIds": [
      "coplanar",
      "planar",
      "plane",
      "deplane"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-plane",
    "type": "spell",
    "wordIds": [
      "plane"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "平面；水平面",
    "rootHint": "plan = 平坦·平面",
    "accepted": [
      "plane"
    ]
  },
  {
    "id": "cloze-plan-plane",
    "type": "cloze",
    "wordIds": [
      "plane"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A flat table top is a useful everyday model of a geometric ______.",
    "requiredPos": "n",
    "correctWordId": "plane",
    "options": [
      "coplanar",
      "planar",
      "deplane",
      "plane"
    ]
  },
  {
    "id": "mcq-esplanade",
    "type": "meaning-mcq",
    "wordIds": [
      "esplanade"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "esplanade",
    "options": [
      "平面；水平面",
      "下飞机",
      "共面的（位于同一平面内）",
      "（临海或临河的）平坦广场，散步大道"
    ],
    "optionWordIds": [
      "plane",
      "deplane",
      "coplanar",
      "esplanade"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-esplanade",
    "type": "spell",
    "wordIds": [
      "esplanade"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（临海或临河的）平坦广场，散步大道",
    "rootHint": "plan = 平坦·平面",
    "accepted": [
      "esplanade"
    ]
  },
  {
    "id": "cloze-plan-esplanade",
    "type": "cloze",
    "wordIds": [
      "esplanade"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Every evening the old couples promenade along the seafront ______ as the sun goes down.",
    "requiredPos": "n",
    "correctWordId": "esplanade",
    "options": [
      "planar",
      "deplane",
      "coplanar",
      "esplanade"
    ]
  },
  {
    "id": "mcq-planar",
    "type": "meaning-mcq",
    "wordIds": [
      "planar"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "planar",
    "options": [
      "平面；水平面",
      "共面的（位于同一平面内）",
      "平面的；在同一平面内铺展的",
      "下飞机"
    ],
    "optionWordIds": [
      "plane",
      "coplanar",
      "planar",
      "deplane"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-planar",
    "type": "spell",
    "wordIds": [
      "planar"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "平面的；在同一平面内铺展的",
    "rootHint": "plan = 平坦·平面",
    "accepted": [
      "planar"
    ]
  },
  {
    "id": "cloze-plan-planar",
    "type": "cloze",
    "wordIds": [
      "planar"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Because all its vertices can be drawn without crossing edges, the graph is ______.",
    "requiredPos": "adj",
    "correctWordId": "planar",
    "options": [
      "deplane",
      "plane",
      "planar",
      "esplanade"
    ]
  },
  {
    "id": "mcq-coplanar",
    "type": "meaning-mcq",
    "wordIds": [
      "coplanar"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "coplanar",
    "options": [
      "下飞机",
      "平面的；在同一平面内铺展的",
      "共面的（位于同一平面内）",
      "平面；水平面"
    ],
    "optionWordIds": [
      "deplane",
      "planar",
      "coplanar",
      "plane"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-coplanar",
    "type": "spell",
    "wordIds": [
      "coplanar"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "共面的（位于同一平面内）",
    "rootHint": "plan = 平坦·平面",
    "accepted": [
      "coplanar"
    ]
  },
  {
    "id": "cloze-plan-coplanar",
    "type": "cloze",
    "wordIds": [
      "coplanar"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The surveyor confirmed that the three boundary markers were ______ and lay on one level.",
    "requiredPos": "adj",
    "correctWordId": "coplanar",
    "options": [
      "deplane",
      "coplanar",
      "esplanade",
      "plane"
    ]
  },
  {
    "id": "mcq-deplane",
    "type": "meaning-mcq",
    "wordIds": [
      "deplane"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "deplane",
    "options": [
      "共面的（位于同一平面内）",
      "平面的；在同一平面内铺展的",
      "下飞机",
      "平面；水平面"
    ],
    "optionWordIds": [
      "coplanar",
      "planar",
      "deplane",
      "plane"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-deplane",
    "type": "spell",
    "wordIds": [
      "deplane"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "下飞机",
    "rootHint": "plan = 平坦·平面",
    "accepted": [
      "deplane"
    ]
  },
  {
    "id": "cloze-plan-deplane",
    "type": "cloze",
    "wordIds": [
      "deplane"
    ],
    "rootIds": [
      "plan"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Passengers must stay seated until the seat-belt sign is off and they are told to ______.",
    "requiredPos": "v",
    "correctWordId": "deplane",
    "options": [
      "deplane",
      "coplanar",
      "esplanade",
      "plane"
    ]
  },
  {
    "id": "mm-plan",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "plan"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plan' group-20"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "plan",
    "options": [
      "绷紧的弦",
      "平坦·平面",
      "滑落·失足",
      "头·脑壳"
    ],
    "correctIndex": 1
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-ali-alias",
    "translation": "间谍用一个凭空起的别名执行这次行动，这个名字没出现在任何官方名单上。",
    "explanation": "空位在 an invented 与 that 从句之间，需要单数名词，且后接“不在官方名单上的名字”，说明它是一个替代称呼；The spy 与 no official list 提示这是身份掩护。ali-(其他) + -as(以另一种方式) 正是“用另一种称呼指同一人”，故选 alias；alibi 是“人在别处”的证明，不是名单上的名字，名词词性虽同却无法被 invented 修饰成一个称呼。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-ali-alibi",
    "translation": "被告的酒店房卡记录为他在抢劫发生的那个时段提供了有力的不在场证明。",
    "explanation": "gave him a solid ____ 中空位是单数名词，for the hour of the robbery 限定它必须能覆盖案发时段，hotel key records 是可核验的时间证据；defendant 与 robbery 把语境锁定在法庭抗辩。ali-(别处) + -bi(在别处) 即“案发时人在别处”，故选 alibi；alias 只是一个名字，无法证明人在哪个时段身处何地。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-ali-alien",
    "translation": "在这部电影里，那个孤独的外星人努力理解：为什么人类会害怕自己叫不出名字的东西。",
    "explanation": "the lone ____ struggles to understand 中空位是单数名词作主语，humans fear what they cannot name 说明主语不是人类，而是来自别处的生命；In the film 锁定科幻场景。ali-(别处) + -en(属于…的人或物) 即“别处来的那一个”，故选 alien；alibi 与 alias 都是与名字、证明相关的抽象名词，不能作 struggles 的施动者。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-ali-adulterate",
    "translation": "检查员警告说，往牛奶里掺水会让它掺假，从而违反纯度标准。",
    "explanation": "would 后需要动词，it 回指 the milk，break the purity standard 说明动作使物品变质、不纯；watering the milk 是典型掺假手段。ad-(加进) + ali(= alter 其他，词干写作 -ter-) + -ate(动词) 即“往里加进别的东西”，故选 adulterate；alternate(轮流) 要求两个对象交换位置，与“掺水破纯度”没有语义关联，且会与 between 搭配才自然。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-ali-alternate",
    "translation": "夜班时，护士们在监测仪器和更新病历之间轮流。",
    "explanation": "nurses 后需要谓语动词，between monitoring the machine and updating the chart 是两个可互换的任务，On the night shift 表明人力有限需分工；主语是复数护士。ali(= alter 另一个) + -ate(动词) 即“一替一换站到对方位置”，故选 alternate；adulterate(掺假) 的宾语应是可被污染的物品，不能在两项任务之间进行。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-morph-amorphous",
    "translation": "显微镜下，样本看起来像一摊没有清晰轮廓的无定形灰色涂抹物。",
    "explanation": "an ______ grey smear 中空位是前置形容词，修饰 smear，no clear outline 直接给出“没有轮廓”的线索；Under the microscope 锁定观察微小样本的场景。a-(无) + morph(形状) + -ous(具有…性质的) 正是“不具备固定形状的”，故选 amorphous；metamorphosis 是“变形的过程”名词，不能放在 an 与 smear 之间作定语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-morph-metamorphosis",
    "translation": "毛虫变成蝴蝶的蜕变发生在一只封闭的蛹里。",
    "explanation": "The caterpillar’s ______ into a butterfly 中空位是名词，into a butterfly 指明它通向的目标形态，takes place 强调这是一个发生中的过程；sealed chrysalis 给出变态发育的场景。meta-(变化) + morph(形状) + -osis(过程) 即“形状彻底改变的过程”，故选 metamorphosis；amorphous 是形容词，不能接 into a butterfly，morphology 是学科，不会在蛹里发生。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-morph-morphology",
    "translation": "她的论文比较了沿河而居的三种互不相关语言的形态结构。",
    "explanation": "compares the ______ of three unrelated languages 中空位是名词，of 结构要求它能作为语言的一个可比较侧面；thesis 与 three unrelated languages 指语言学的学术比较。morph(形式) + -o- + -logy(学科) 即研究词形与结构的形态学，故选 morphology；morpheme 是最小单位，单数形式无法被“三种语言”整体比较，amorphous 是形容词，不能作 compares 的宾语中心词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-morph-morpheme",
    "translation": "语言学家把 -ed 算作一个单独的词素，它承载“过去时”这一意义。",
    "explanation": "count “-ed” as a single ______ 中空位是宾语补足语，需要单数名词，carries the meaning of past time 说明这个单位本身携带意义；Linguists 与 “-ed” 锁定词法分析。morph(形式) + -eme(最小单位) 即能切出的最小形式—意义单位，故选 morpheme；morphology 是学科名称，不能被 a single 修饰，也不能只承载一个时态意义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-morph-anthropomorphism",
    "translation": "给风暴起名字、给它安上脾气，是一种帮助孩子理解预报的拟人化手法。",
    "explanation": "a form of ______ 中空位是不可数抽象名词，Naming the storm and giving it a temper 是其具体内容，helps children follow forecasts 说明这种手法有教学功能。anthropo-(人类) + morph(模样) + -ism(做法) 正是“把非人事物塑成人的模样”，故选 anthropomorphism；metamorphosis 指形态的真实改变过程，风暴不会真的变成人，morphology 是研究学科，均无法与“起名字、安脾气”构成同义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-chro-chromatic",
    "translation": "这件乐器的半音音阶在人们熟悉的白键之间加入了升高的音。",
    "explanation": "The instrument’s ______ scale 中空位是前置形容词，修饰 scale，the sharpened notes between the familiar white keys 说明音阶包含了白键之外的音；instrument 与 white keys 指键盘乐器。chro-(颜色，写作 chrom-) + -m- + -atic(与…有关的) 在音乐中特指“半音的”，chromatic scale 是固定说法，故选 chromatic；monochrome(单色的) 与 achromatic(无色的) 不能修饰音阶的音数，chromium 是金属名词，无法放在 scale 之前。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-chro-monochrome",
    "translation": "旧式报社打印机只能印出黑白图像，所以每张头版都是灰色的。",
    "explanation": "could produce only ______ images 中空位是前置形容词，only 与 so every front page came out grey 说明输出被限制为单一色调；old newsroom printer 给出黑白印刷的年代场景。mono-(单一) + chro(颜色) + -e 即“只用一种颜色”，故选 monochrome；achromatic 指完全不含颜色，而句子说“灰色”，灰仍属单色范围，且 monochrome 才是打印语境的常用搭配；chromium 是金属名词，不能作定语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-chro-chrome",
    "translation": "多年盐雾侵蚀后，保险杠上的镀铬层开始起泡剥落。",
    "explanation": "the bumper’s ______ 中空位是名词所有格后的中心词，blister and flake 说明它是覆盖在金属件表面、会被腐蚀的一层材料；salt spray 与 bumper 指汽车外观件。chro(颜色) + -e 即“以能染色出名的金属”，chrome plating 是保险杠的常见镀层，故选 chrome；chromium 是元素名，通常不这样指称物件表面的镀层，monochrome 与 achromatic 是形容词，不能被 the bumper’s 限定为一层材料。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-chro-chromium",
    "translation": "在钢里加入少量铬，使刀刃获得了青灰色的硬度。",
    "explanation": "Adding a small amount of ______ to the steel 中空位是 of 后的不可数名词，指加入钢中的合金元素，its blue-grey hardness 说明它改变了钢材性能；blade 与 steel 锁定冶金语境。chrom(颜色) + -ium(金属元素) 即“以 chro 得名的金属元素”，故选 chromium；chrome 是通俗名，指元素时化学语境更常用 chromium，monochrome 与 achromatic 是形容词，无法跟在 a small amount of 之后表示一种材料。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-chro-achromatic",
    "translation": "校正良好的消色差透镜把光线聚到同一个焦点，而不会让它镶上彩虹色边。",
    "explanation": "A well-corrected ______ lens 中空位是前置形容词，without fringing it into a rainbow 直接说明它不产生彩色色散；well-corrected 与 focus 指光学镜片的像差校正。a-(无) + chro(颜色) + -atic(与…有关的) 即“不含颜色、不把白光拆色”，故选 achromatic；monochrome 是“只用一种颜色”，仍保留颜色，无法解释“不出现彩虹边”，chromium 是金属名词，不能修饰 lens。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-cycl-cyclic",
    "translation": "潮汐的模式是周期性的，以钟表般的规律重复着同样的涨落。",
    "explanation": "Tidal patterns are ______ 中空位是系动词后的表语形容词，repeating the same rise and fall 与 with clockwork regularity 直接给出“固定节律、周而复始”的线索；Tidal patterns 指自然现象的规律。cycl(圆环) + -ic(具有…性质的) 即“像圆环一样绕回原点”，故选 cyclic；cycle 是名词，不能作 are 后的形容词表语，epicycle 是具体的天文学小圆，不用于描述潮汐节律。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-cycl-cycle",
    "translation": "干旱、洪水与恢复构成了这个山谷几百年来不断重复的一个循环。",
    "explanation": "form a ______ 中空位是不定冠词后的单数名词，that 从句说明它是一个可被重复的整体序列；Drought, flood, and recovery 是三个先后出现的阶段。cycl(圆环) + -e(名词尾) 即“绕一圈回到原点的一轮”，故选 cycle；cyclic 是形容词，不能被 a 限定为一个阶段序列，cyclone 是旋转风暴，与旱涝更替无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-cycl-epicycle",
    "translation": "在托勒密的星图上，每颗行星都绕着一个较大的圆骑在一只小本轮上运行。",
    "explanation": "rides a small ______ around a larger circle 中空位是宾语，需要单数名词，a small 与 a larger circle 构成“小圆套大圆”的两层结构；In Ptolemy’s sky map 把语境锁定在古代地心说模型。epi-(在…之上) + cycl(圆) + -e 即“附着在大圆之上滚动的小圆”，故选 epicycle；cycle 单用只表示一般的循环，没有“大圆套小圆”的层级含义，cyclone 是风暴，不会出现在星图里。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-cycl-cycloid",
    "translation": "滚动车轮上的一点会描出一条摆线，也就是自行车灯在湿路面上画出的那条曲线。",
    "explanation": "traces a ______ 中空位是宾语，需要单数名词，the curve 同位语说明它是一条几何曲线，A point on a rolling wheel 给出“圆沿直线滚动时圆周上一点”的生成条件。cycl(圆) + -oid(形状如…的) 即“由圆滚出来的形状”，故选 cycloid；cycle 指循环周期而非一条曲线，epicycle 是天文学中的小圆，都不能被 the curve 解释为滚动轨迹。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-cycl-cyclone",
    "translation": "气旋增强并开始绕着清晰的风眼旋转，港口随之关闭。",
    "explanation": "the ______ gathered strength 与 began to rotate around a clear eye 中空位是主语，需要单数名词，gathered strength 与 eye of the storm 指强烈旋转的低压天气系统；The harbour closed 说明灾害性天气。cycl(旋转成环) + -one(…的现象) 即“卷成环的空气涡旋”，故选 cyclone；cycle 是抽象的循环周期，不会 gathered strength，epicycle 与 cycloid 是几何概念，都不会让港口关闭。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-plane",
    "translation": "平整的桌面是几何学中平面的一个有用的日常模型。",
    "explanation": "a geometric ______ 中空位是名词短语的中心词，a flat table top 与 a useful everyday model 说明它是一个可被实物模拟的几何对象；geometric 直接限定学科领域。plan(平，plānus) + -e(名词尾) 即“铺平、无起伏的面”，故选 plane；esplanade 是具体的广场场所，不能作为几何对象被 table top 模拟，planar 与 coplanar 是形容词，不能跟在 geometric 之后作中心词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-esplanade",
    "translation": "每天傍晚，老夫妇们在夕阳西下时沿着这条临海大道散步。",
    "explanation": "along the seafront ______ 中空位是介词 along 后的名词，与 seafront 搭配指沿海岸铺开的一片平地，promenade 与 Every evening 说明这是供人散步的公共空间。es-(向外) + plan(平) + -ade(场所) 即“向外铺开的一片平地”，故选 esplanade；plane 是抽象的几何平面，没有“供人散步的海岸场所”这一功能，planar 是形容词，不能作 along 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-planar",
    "translation": "由于它的所有顶点都能在不交叉边的情况下画出，这个图是平面图。",
    "explanation": "the graph is ______ 中空位是系动词后的表语形容词，Because 从句给出判定依据——顶点与边可全部画在同一平面内而不交叉；vertices 与 edges 锁定图论语境。plan(平面) + -ar(与…有关的) 即“具有平面属性的”，故选 planar；coplanar 强调“几个对象共处同一平面”，主语是单数的 the graph，谈的是图本身的可平面性而非多对象关系，plane 是名词不能作表语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-coplanar",
    "translation": "测量员确认这三个界桩是共面的，都处在同一水平面上。",
    "explanation": "the three boundary markers were ______ 中空位是系动词后的表语形容词，主语是三个并列对象，lay on one level 直接给出“位于同一平面”的同义线索；surveyor 与 boundary markers 指测量场景。co-(共同) + plan(平面) + -ar(与…有关的) 即“共用同一平面的”，故选 coplanar；planar 谈单个对象是否平坦，不能表达“三个对象之间的共面关系”，plane 是名词，无法跟在 were 之后。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "questionId": "cloze-plan-deplane",
    "translation": "乘客必须系好安全带坐在座位上，直到安全带指示灯熄灭并被告知可以下飞机。",
    "explanation": "they are told to ______ 中空位是不定式补足语，需要动词，Passengers must stay seated 与 the seat-belt sign is off 给出“飞机停稳后才可离开座位”的登机口场景。de-(离开、向下) + plan(机舱那层平面) + -e(动词) 即“从飞机所在的平面上下来”，故选 deplane；plane 是名词，不能作 told to 的补足语，esplanade 是场所名词，同样词性不符且与登机口广播无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "ali",
    "senses": [
      {
        "sense": "换一个称呼",
        "gloss": "ali- + -as：用另一种方式称呼同一个人或事物",
        "hook": "护照真名之外，线上账号另起的名字",
        "words": [
          "alias"
        ]
      },
      {
        "sense": "人在别处",
        "gloss": "ali- + -bi(在别处)：案发那一刻身处另一个地方",
        "hook": "带时间戳的电影票根，证明你不在现场",
        "words": [
          "alibi"
        ]
      },
      {
        "sense": "别处来的那一个",
        "gloss": "ali- + -en(属于…的人或物)：属于别处、别人的身份",
        "hook": "会议室里唯一听不懂方言、缩在角落的人",
        "words": [
          "alien"
        ]
      },
      {
        "sense": "往里掺进另一个",
        "gloss": "ad- + ali(= alter，词干 -ter-) + -ate：把别的东西加进原本纯净的物品",
        "hook": "往纯蜂蜜罐里混进糖浆的手",
        "words": [
          "adulterate"
        ]
      },
      {
        "sense": "一替一换地站到对方位置",
        "gloss": "ali(= alter) + -ate：让两者轮流占据彼此的位置",
        "hook": "红灯上岗，下一秒让位给绿灯",
        "words": [
          "alternate"
        ]
      }
    ],
    "memoryHook": "alius / alter「其他、异己」：ali 是“别的”——换一个称呼是 alias，证明人在别处是 alibi，别处来的人是 alien，往里掺进别的东西是 adulterate，一替一换站到对方位置是 alternate；五词都绕着“不是本来那个”转。",
    "analogies": [
      "alias 与 alibi 同为“站在别处”的两种形式：alias 让你换一个名字站在人前，alibi 让你证明案发时人站在别处；一个换称呼，一个换所在。",
      "alien 与 adulterate 是 ali 一根的两端：-en(属于…的人) 把“别的”指成一个外来的人，ad-(加进) 把“别的”倒进一件物品里面；一个指向外人，一个指向内掺。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "rootId": "morph",
    "senses": [
      {
        "sense": "没有形状",
        "gloss": "a-(无) + morph + -ous：不具备可辨认的固定模样",
        "hook": "台灯下永远捏不出轮廓的那摊水银",
        "words": [
          "amorphous"
        ]
      },
      {
        "sense": "模样被换掉的过程",
        "gloss": "meta-(变化) + morph + -osis：形状彻底改变的过程",
        "hook": "茧里换掉整个身体、破茧已非同一只虫",
        "words": [
          "metamorphosis"
        ]
      },
      {
        "sense": "研究模样的学科",
        "gloss": "morph + -o- + -logy：把词的形式与结构当对象研究",
        "hook": "把词拆成小块形状、逐块研究的那门课",
        "words": [
          "morphology"
        ]
      },
      {
        "sense": "最小的形式单位",
        "gloss": "morph + -eme：能切出的最小形式—意义单位",
        "hook": "砧板上切到不能再切的那块意义砖",
        "words": [
          "morpheme"
        ]
      },
      {
        "sense": "塑成人的模样",
        "gloss": "anthropo-(人类) + morph + -ism：把非人之物赋予人的性情",
        "hook": "给孩子笔下会皱眉、会道歉的那朵雨云",
        "words": [
          "anthropomorphism"
        ]
      }
    ],
    "memoryHook": "μορφή「形状、模样」：morph 是“长什么样”——没有样是 amorphous，换样是 metamorphosis，研究样是 morphology，最小的样是 morpheme，换成人的样是 anthropomorphism；五词都回答同一个问题：模样从哪来、怎么变、怎么切。",
    "analogies": [
      "morphology 与 morpheme 一学科一单位：morphology 是把词的形状当对象研究的学问，morpheme 是研究中切出的最小形状单位；一个研究室，一块砖。",
      "amorphous 与 anthropomorphism 是 morph 加方向的两端：a-(无) 把形状抹成空白，anthropo-(人类) 把形状指定成人的模样；一个减到没有，一个加到像人。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "rootId": "chro",
    "senses": [
      {
        "sense": "全色并列、逐色可辨",
        "gloss": "chro- + -atic：与颜色的呈现与排列有关",
        "hook": "测试卡上一格格排开、连半格过渡也不放过的色带",
        "words": [
          "chromatic"
        ]
      },
      {
        "sense": "只剩一种颜色",
        "gloss": "mono-(单一) + chro + -e：整幅画面只用一种 chro",
        "hook": "从最深黑到最浅白一路铺开、找不出第二种色彩的老照片",
        "words": [
          "monochrome"
        ]
      },
      {
        "sense": "以染色出名的金属",
        "gloss": "chro + -e：靠鲜亮色泽得名的金属及镀层",
        "hook": "自行车把手上能照见人脸的那圈亮壳",
        "words": [
          "chrome"
        ]
      },
      {
        "sense": "颜色金属元素",
        "gloss": "chrom- + -ium：元素表上的 Cr",
        "hook": "掺进钢里泛出青灰亮光的那一小撮",
        "words": [
          "chromium"
        ]
      },
      {
        "sense": "不含任何颜色",
        "gloss": "a-(无) + chro + -atic：不带 chro、不产生色散",
        "hook": "擦干净后看路灯、光晕不再拖彩虹边的镜片",
        "words": [
          "achromatic"
        ]
      }
    ],
    "memoryHook": "χρῶμα「颜色、染」：chro 是色——全色排开是 chromatic，减到一种是 monochrome，减到零是 achromatic，靠色出名的金属是 chrome，它的元素名是 chromium；减法与命名都围着“色”转。",
    "analogies": [
      "monochrome 与 achromatic 是 chro 的两个减法：mono-(单一) 把色减到一，a-(无) 把色减到零；一个还留着灰阶，一个连灰也不带。",
      "chrome 与 chromium 同指一物的两种称呼：chrome 是生活里的镀层亮面，chromium 是元素周期表上的 Cr；一个是物件表面，一个是元素本身。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "rootId": "cycl",
    "senses": [
      {
        "sense": "绕回原点的节律",
        "gloss": "cycl + -ic：像圆环一样周而复始的性质",
        "hook": "每天推迟五十分钟、却永远回到原位的潮汐表",
        "words": [
          "cyclic"
        ]
      },
      {
        "sense": "绕一圈的一轮",
        "gloss": "cycl + -e：从起点出发又回到起点的单位",
        "hook": "脚蹬绕中轴蹬满一圈的那一下",
        "words": [
          "cycle"
        ]
      },
      {
        "sense": "骑在大圆上的小圆",
        "gloss": "epi-(在…之上) + cycl + -e：附着在大圆上滚动的小圆",
        "hook": "大转盘边上再拴一只自己还在转的小转盘",
        "words": [
          "epicycle"
        ]
      },
      {
        "sense": "圆滚出来的曲线",
        "gloss": "cycl + -oid(形状如…)：由圆的滚动生成的形",
        "hook": "轮胎上一点的荧光在夜路上拖出的拱形",
        "words": [
          "cycloid"
        ]
      },
      {
        "sense": "卷成环的风暴",
        "gloss": "cycl + -one：绕中心旋转的空气涡旋",
        "hook": "卫星云图上绕着风眼转的标准白云环",
        "words": [
          "cyclone"
        ]
      }
    ],
    "memoryHook": "κύκλος「圆环」：cycl 是圈——周而复始是 cyclic，一圈一轮是 cycle，大圈套小圈是 epicycle，圆滚出的曲线是 cycloid，风卷成圈是 cyclone；从钟表到星图到风暴，都是“转回原点”。",
    "analogies": [
      "cyclic 与 cycle 一形一名：cyclic 是“绕圈的”属性，cycle 是绕出来的那一轮；先有圆环的动作，再有周期的名词。",
      "epicycle 与 cyclone 都是 cycl 加位置：epi-(在…之上) 把小圆架在大圆上，cyclone 把圆环立在风暴中心；一个圆骑圆，一个风卷圆。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  },
  {
    "rootId": "plan",
    "senses": [
      {
        "sense": "铺平的那张面",
        "gloss": "plan + -e：平坦无起伏、向四周延展的面",
        "hook": "桌上摊成一层、边界直直铺开的那摊水",
        "words": [
          "plane"
        ]
      },
      {
        "sense": "向外铺开的一片平地",
        "gloss": "es-(向外) + plan + -ade：一块供人行走的平坦场所",
        "hook": "脚下一路无台阶、两侧吹海风的长街",
        "words": [
          "esplanade"
        ]
      },
      {
        "sense": "具有平面属性",
        "gloss": "plan + -ar(与…有关的)：本身可铺展在一个平面上",
        "hook": "所有边都画在同一张纸上、互不跨越的图",
        "words": [
          "planar"
        ]
      },
      {
        "sense": "共用同一平面",
        "gloss": "co-(共同) + plan + -ar：几个对象落在同一张面上",
        "hook": "三枚硬币同时贴在一块玻璃上、谁也不悬空",
        "words": [
          "coplanar"
        ]
      },
      {
        "sense": "离开那层平面",
        "gloss": "de-(离开) + plan + -e：从机舱所在的平面上下来",
        "hook": "舱门一开，旅客一个接一个走下舷梯",
        "words": [
          "deplane"
        ]
      }
    ],
    "memoryHook": "plānus「平坦、平面」：plan 是“平”——面是 plane，场所是 esplanade，属性是 planar，关系是 coplanar，走下这层平面是 deplane；group-15 的 plan-wander(πλάνος 漂泊) 是同形异源的另一根，五词互不串门。",
    "analogies": [
      "planar 与 coplanar 都挂 plānus：-ar(与…有关的) 说“是平的”，co-(共同) 说“几者共用同一张平的”；一个定属性，一个定关系。",
      "esplanade 与 deplane 一铺一收：es-(向外) 把平地铺开给人散步，de-(离开) 把人从机舱那层平面上送下来；一个向外展开，一个向下离开。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-20.draft.ts（group-20）"
      ]
    }
  }
];
