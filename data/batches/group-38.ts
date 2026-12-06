/**
 * 组批次 group-38（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "tenant",
    "surface": "tenant",
    "ipa": {
      "uk": "/ˈtɛ.nənt/",
      "us": "/ˈtɛ.nənt/"
    },
    "pos": "n",
    "rootIds": [
      "ten"
    ],
    "cefr": "B1",
    "frequencyRank": 2800,
    "difficulty": 2,
    "gloss": "房客，租户；（法律）承租人",
    "decomposition": [
      {
        "form": "ten",
        "lemma": "teneo / tentus",
        "type": "root",
        "lang": "latin",
        "coreImage": "握住·守住",
        "stemVariant": "present"
      },
      {
        "form": "ant",
        "lemma": "-āns（现在分词名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在握着…的人"
      }
    ],
    "morphemeGloss": "ten-(teneō「握住、守住」的现在分词词干 ten-) + -ant(-āns 现在分词名词化)：正握着某物、占有某物的人 → 手里租握着房子的人 → 房客、租户；法律语境下握住承租权的人 → 承租人",
    "mnemonic": "中介把钥匙交给新租客，钥匙扣上还挂着房东的旧标签——握住这串钥匙、按月续握居住权的那个人，就是 ten(握) + ant(的人) 拼出的 tenant",
    "examples": [
      {
        "en": "The new tenant signed a one-year lease before moving her furniture in.",
        "zh": "新租客在搬进家具之前签了一年租约。"
      }
    ],
    "collocations": [
      "a sitting tenant",
      "tenant farmer",
      "the tenant of a flat"
    ],
    "synonyms": [
      "renter",
      "lessee",
      "occupant"
    ],
    "antonyms": [
      "landlord",
      "owner"
    ],
    "cognates": [
      "tenable",
      "tenet",
      "tenacious",
      "maintenance"
    ],
    "irregularities": [
      "root-teaching-required：tenant 是 teneo/tentus「握住·守住」根 B1 名词入口——ten-(握住) + -ant(现在分词名词化「正握着…的人」) 把“房客、租户”还原成“正握着居住权的人”，学生由此抓住 ten- = 握住，再进 tenable(守得住的) / tenet(守住的信条) / tenacious(握得紧的) / maintenance(手中握住) 就有共同抓手。",
      "词源引文：tenant < 中古英语 tenaunt < 古诺曼语 + 古法语 tenant，古法语 tenir「to hold」的现在分词 < 拉丁 tenēre「hold, keep」——cache 原文明写 present participle of tenir「to hold」。",
      "同形辨析：与 lawyer / attorney 同属法律租佃语，但 attorney 是“受托人”（attorn 转授），tenant 才是握住房屋或土地承租权的当事人；与 eleven 无关（ten-ant ≠ ten + ant“蚂蚁”）。",
      "词频注记：frequencyRank 2800 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tenant'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*ten-}}\nFrom {{inh|en|enm|tenaunt}}, from {{der|en|xno|tenaunt}} and {{der|en|fro|tenant}}, present participle of {{m|fro|tenir||to hold}}, from {{der|en|la|teneō|tenēre|t=hold, keep}}.\n\n====Pronunciation====\n* {{IPA|en|/ˈtɛ.nənt/}}, {{enPR|tĕnənt}}\n** {{audio|en|LL-Q1860 (eng)-Vealhurl-tenant.wav|a=Southern England}}\n* {{rhymes|en|ɛnənt|s=2}}\n\n====Noun====\n{{wp|Leasehold estate}}\n{{en-noun}}\n\n# {{senseid|en|P13047}} One who holds a [[lease]] (a [[tenancy]]).\n#: {{syn|en|renter|lessee|rentee|q3=rare|leaseholder}}\n#: {{hypo|en|subtenant|undertenant|sublessee|underlessee}}\n#* {{quote-book|en|year=a. 1945|passage=Long even before the last '''tenant''' had occupied it, the room had been regarded with fear and aversion, and the end of that last tenant had in no way lightened the gloom that hung about the place.|title=The Thing in the Upper Room|author=w:Arthur Morrison|url=http://gutenberg.net.au/ebooks06/0606141h.html|archiveurl=https://web.archive.org/web/20260419213423/https://www.gutenberg.net.au/ebooks06/0606141h.html|archivedate=19 April 2026}}\n#* {{quote-song|en|title=The Sitting Room|album=The Sitting Room|artist=Anne Clark|year=1982| passage=You are just a '''tenant''' here, you say / Living in and out of this life / As cheaply as you can}}\n# {{senseid|en|occupant, with possession of a place}} {{lb|en|by extension}} One who has possession of any place.\n#: {{syn|en|dweller|occupant}}\n#* '''c. 1782-1783''', {{w|William Cowper}}, ''Joy in Martyrdom''\n#*: sweet '''tenants''' of this grove\n#* {{quote-book|en|year=1647|author=w:Abraham Cowley|title=[[s:The Hundred Best Poems (lyrical) in the English language - second series/The Wish|The Wish]]\n|passage=the happy '''tenant''' of your shade}}\n#* {{RQ:Byron Childe Harold|canto=II|stanza=XXVIII|page=75|passage=But not in silence pass [[w:Calypso (mythology)|Calypso]]'s isles, / The sister '''tenants''' of the middle deep; [...]}}\n#* {{RQ:Tennyson In Memoriam|XVI|26|What words are these have fall’n from me?<br>⁠Can calm despair and wild unrest<br>⁠Be '''tenants''' of a single breast,<br>Or sorrow such a changeling be?}}\n# {{senseid|en|customer sharing an instance, in computing}} {{lb|en|computing}} Any of a number of [[customer]]s serviced through the same [[instance]] of an [[application]].\n#: {{cot|en|seat#Noun|;|user#Noun}}\n#: {{ux|en|multi-'''tenant''' hosting}}\n# {{senseid|en|holder of feudal tenure in real property}} {{lb|en|chiefly|historic}} One who holds a [[feudal]] [[tenure]] in [[real property]].\n# {{senseid|en|owner of real estate other than by allodial title}} {{lb|en|property law|by extension}} One who owns [[real estate]] other than via [[allodial title]].\n\n=====Derived terms=====\n{{col|en|cotenant|multitenant|nontenant|protenant|tenantable|tenantism|tenantlike|tenantship|under-tenant|untenant\n|multitenancy|sitting tenant|tenancy|tenantless|tenantry|anchor tenant|head tenant|joint tenant|kindly tenant|lead tenant|life tenant|nominated tenant|se-tenant|sub-tenant|superior tenant|tenant at will|tenant farmer|tenant in common|tenant saw|tenant-in-chief|tenant-right|ter-tenant|terre-tenant|undertenant\n|Tenants Harbor<qq:provisional listing>|satellite tenant\n}}\n\n=====Related terms=====\n* {{l|en|tenement}}\n\n=====Descendants=====\n* {{desc|cy|tenant|bor=1}}\n\n=====Translations=====\n{{trans-top|one who pays a fee in return for the use of land, etc.}}\n* Arabic: {{t|ar|مُسْتَأْجِر}}\n* Armenian: {{t+|hy|վարձակալ}}, {{t+|hy|տնվոր}}\n* Basque: {{t|eu|etxetiar}}, {{t+|eu|maizter}}\n* Bulgarian: {{t|bg|наемател|m}}, {{t|bg|арендатор|m}}\n* Catalan: {{t+|ca|llogater|m}}; {{t+|ca|inquilí|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|房客|tr=fángkè}}, {{qualifier|farmer}} {{t+|cmn|佃戶|tr=diànhù}}, {{t+|cmn|租戶|tr=zūhù}}\n* Cornish: {{t|kw|gobrener|m}}, {{t|kw|gobrenores|f}}\n* Czech: {{t+|cs|nájemce|m}}, {{t+|cs|nájemník|m}}\n* Danish: {{t+|da|lejer|c}}\n* Dutch: {{t+|nl|pachter|m}}\n* Esperanto: {{t-needed|eo}}\n* Finnish: {{t+|fi|vuokralainen}}, {{t+|fi|vuokraaja}}, {{t|fi|vuokramies}}, {{t+|fi|torppari}}\n* French: {{t+|fr|locataire|m|f}}\n* Galician: {{t|gl|rendeiro|m}}, {{t+|gl|inquilino|m}}, {{t+|gl|arrendatario|m}}, {{t+|gl|caseiro|m}}\n* Georgian: {{t-needed|ka}}\n* German: {{t+|de|Mieter|m}}, {{t+|de|Pächter|m}}\n* Greek: {{t+|el|ενοικιαστής|m}}, {{t+|el|μισθωτής|m}}\n* Gujarati: {{t|gu|ભાડૂત|m}}, {{t|gu|કિરાયાદાર|m}}\n* Hungarian: {{t+|hu|bérlő}}, {{q|in the Middle Ages, [[serf]] or [[villein]]}} {{t+|hu|jobbágy}}\n* Icelandic: {{t+|is|leigjandi|m}}, {{t+|is|leigutaki|m}}\n* Ido: {{t+|io|lokacanto}}, {{t+|io|lokacero}}\n* Irish: {{t|ga|tionónta|m}}\n* Italian: {{t+|it|inquilino}}, {{t+|it|locatario}}\n* Japanese: {{t|ja|借地人|tr=shakuchi-nin}}, {{sense|farmer}} {{t+|ja|小作人|tr=kosaku-nin}}\n* Kalmyk: {{t|xal|патьрлач}}\n* Khmer: {{t|km|អ្នក​ជួល}}\n* Ladino: {{t|lad|kiradjí}}\n* Latin: {{t|la|inquilīnus|m}}\n* Māori: {{t|mi|kairīhi}}\n* Mongolian: {{t-needed|mn}}\n* Norman: {{t|nrf|locataithe|m|f}}\n* Norwegian:\n*: Bokmål: {{t|nb|leieboer|m}}\n* Persian: {{t+|fa|مست}}, {{t+|fa|مستاجر|tr=mosta'jer}}\n* Polish: {{t+|pl|dzierżawca|m}}, {{t+|pl|najemca|m}}, {{t+|pl|lokator|m}}\n* Portuguese: {{t+|pt|inquilino|m}}\n* Russian: {{t+|ru|аренда́тор|m}}, {{t+|ru|съёмщик|m}}, {{t+|ru|квартиросъёмщик|m}} {{qualifier|of an apartment}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|станар|m}}, {{t|sh|станарка|f}}\n*: Latin: {{t+|sh|stanar|m}}, {{t+|sh|stanarka|f}}\n* Spanish: {{t+|es|inquilino}}, {{t+|es|arrendatario|m}}\n* Swedish: {{qualifier|of an apartment}} {{t+|sv|hyresgäst|c}}, {{qualifier|usually of land}} {{t+|sv|arrendator|c}}\n* Thai: {{t-needed|th}}\n* Turkish: {{t+|tr|kiracı}}, {{t+|tr|müstecir}} (dated)\n* Ukrainian: {{t|uk|квартирант|m}}\n* Urdu: {{t|ur|کِرایَہ دار|m}}\n* Vietnamese: {{t|vi|người thuê}}\n* Welsh: {{t|cy|tenant|m}}\n{{trans-bottom}}\n\n{{trans-top|one who has possession of any place; a dweller; an occupant}}\n* Bulgarian: {{t+|bg|обитател|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|房客|tr=fángkè}}\n* Danish: {{t+|da|beboer}}\n* Dutch: {{t+|nl|bewoner|m}}, {{t+|nl|huurder|m}}\n* Finnish: {{t+|fi|asukas}}\n* French: {{t+|fr|occupant|m}}\n* German: {{t+|de|Bewohner|m}}, {{t+|de|Mieter|m}}\n* Greek: {{t+|el|ένοικος|m|f}}\n* Hungarian: {{t+|hu|lakó}}\n* Icelandic: {{t|is|ábúandi|m}}\n* Ido: {{t+|io|okupanto}}, {{t+|io|okupero}}, {{t+|io|habitanto}}, {{t+|io|habitero}}\n* Japanese: {{t|ja|借り主|tr=kari-nushi}}\n* Latin: {{t|la|inquilīnus|m}}\n* Norwegian: {{t|no|leieboer}}\n* Russian: {{t+|ru|жиле́ц|m}}, {{t+|ru|квартиросъёмщик|m}} {{qualifier|of an apartment}}\n* Spanish: {{t+|es|habitante|m}}, {{t+|es|residente|m}}\n* Swedish: {{t+|sv|hyresgäst}}\n* Turkish: {{t+|tr|kiracı}}, {{t+|tr|sakin}}\n{{trans-bottom}}\n\n{{trans-top|law: one who holds property}}\n* Armenian: {{t-needed|hy}}\n* Bulgarian: {{t+|bg|со́бственик|m}}\n* Chinese:\n*: Mandarin: {{t-needed|cmn}}\n* Czech: {{t+|cs|vlastník|m}}\n* Dutch: {{t+|nl|eigenaar|m}}\n* Esperanto: {{t-needed|eo}}\n* Finnish: {{t|fi|([[kiinteistö|kiinteistön]]) [[haltija]]}}\n* Georgian: {{t-needed|ka}}\n* German: {{t+|de|Eigentümer|m}}, {{t+|de|Besitzer|m}}\n* Greek: {{t+|el|νομέας|m}}, {{t+|el|επικαρπωτής|m}}\n* Hungarian: {{t+|hu|tulajdonos}}\n* Irish: {{t|ga|tionónta|m}}\n* Japanese: {{t+|ja|賃借人|tr=chinshaku-nin}}, {{t+|ja|賃借人|tr=chingari-nin}}\n* Mongolian: {{t-needed|mn}}\n* Russian: {{t+|ru|владелец|m}}, {{t+|ru|собственник}}\n* Spanish: {{t+|es|propietario|m}}, {{t+|es|dueño|m}}\n* Thai: {{t-needed|th}}\n* Turkish: {{t+|tr|sahip}}\n* Vietnamese: {{t|vi|[[chủ]] [[sở hữu]]}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Chinese:\n*: Mandarin: {{t+check|cmn|承租人}}\n* Dutch: {{t+check|nl|huurder}}\n* Italian: {{t+check|it|inquilino}}\n* Serbo-Croatian: {{t+check|sh|zakupac}}\n* Slovak: {{t-check|sk|nájomník|m}}, {{t-check|sk|nájomca|m}}\n* Swedish: {{t-check|sv|Arrendera}}\n{{trans-bottom}}\n\n=====See also=====\n* {{l|en|tenet}}\n\n====Verb====\n{{en-verb}}\n\n# To [[hold]] as, or be, a tenant.\n#: {{syn|en|lodge}}\n# {{lb|en|transitive}} To [[inhabit]].\n#* {{RQ:Scott Waverley|passage=His thin legs '''tenanted''' a pair of gambadoes fastened at the side with rusty clasps.}}\n#* {{RQ:Lyell Principles|volume=III|chapter=IX|edition=4th|book=III|page=129|passage=The felling of dense and lofty forests, which covered, even within the records of history, a considerable space on the globe, now '''tenanted''' by civilized man, must generally have lessened the amount of vegetable food throughout the space where these woods grew.}}\n#* {{quote-book|en|year=1922|title=Zoroastrian Civilization|author=w:Maneckji Nusserwanji Dhalla|url=https://archive.org/details/in.ernet.dli.2015.41950|page=235|passage=They lived in palatial residences{{...}}their harems '''tenanted''' by numerous women{{...}}}}\n\n=====Translations=====\n{{trans-top|to hold as, or be, a tenant}}\n* Catalan: {{t+|ca|llogar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|租借|tr=zūjiè}}, {{t+|cmn|租|tr=zū}}\n* Finnish: {{t+|fi|vuokrata}}\n* French: {{t+|fr|louer}}\n* German: {{t+|de|mieten}}\n* Greek: {{t+|el|ενοικιάζω}}, {{t+|el|μισθώνω}}\n* Japanese: {{t+|ja|借りる|tr=kariru}}, {{sense|land}} {{t|ja|[[土地]][[を]][[借りる]]|tr=tochi o kariru}}\n* Russian: {{t+|ru|арендова́ть|impf}}, {{t+|ru|снима́ть|impf}}\n* Swedish: {{t+|sv|hyra}}, {{t+|sv|arrendera}}\n* Turkish: {{t+|tr|kiralamak}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/tenant",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tenable",
    "surface": "tenable",
    "ipa": {
      "uk": "/ˈtɛn.ə.bəl/",
      "us": "/ˈtɛn.ə.bəl/"
    },
    "pos": "adj",
    "rootIds": [
      "ten"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "（观点、立场）站得住脚的；可守住的",
    "decomposition": [
      {
        "form": "ten",
        "lemma": "teneo / tentus",
        "type": "root",
        "lang": "latin",
        "coreImage": "握住·守住",
        "stemVariant": "present"
      },
      {
        "form": "able",
        "lemma": "-ābilis（能够…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能够守住的"
      }
    ],
    "morphemeGloss": "ten-(守住、站住) + -able(-ābilis 能够…的)：能够守得住、握得住的 → 立场或观点经得起推敲、守得住的 → 站得住脚的；据点能够守住的 → 可守住的",
    "mnemonic": "辩论到第三轮，对方翻不出你立论里的漏洞——你那套说法还 ten(守) 得住，没有被推倒，就是 tenable",
    "examples": [
      {
        "en": "Her argument that the dam has outlived its purpose is tenable given the new flood data.",
        "zh": "考虑到新的洪水数据，她那套“大坝已超出使用年限”的论点站得住脚。"
      }
    ],
    "collocations": [
      "a tenable position",
      "a tenable argument",
      "no longer tenable"
    ],
    "synonyms": [
      "defensible",
      "sustainable",
      "justifiable"
    ],
    "antonyms": [
      "untenable",
      "indefensible"
    ],
    "cognates": [
      "tenant",
      "tenet",
      "tenacious",
      "maintenance"
    ],
    "irregularities": [
      "词源引文：tenable < 16 世纪法语 tenable，源自 tenir「to hold」< 拉丁 tenēre——cache 原文明写 able to be held，与“能够守住”直接对齐。",
      "术语边界：tenable 修饰的是“观点、立场、据点、协议”等可被守住或守住不了的东西，核心是“经得起反驳或维持得住”，不是单纯的“可使用的”（usable）或“可靠的”（reliable）；反义 untenable 是学术与政策写作的高频搭配（no longer tenable）。",
      "词干注记：法语 tenable 中 ten- 未变，-able 即拉丁 -ābilis；与 tenant 的 -ant(现在分词) 不同，-able 表示“能够被…的”，故 tenable 是“能够被守住的”。",
      "词频注记：frequencyRank 14000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tenable'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom the {{uder|en|fr|tenable}}, from {{m|fr|tenir||to hold}}; compare {{m|en|tenible}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/tenable",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tenet",
    "surface": "tenet",
    "ipa": {
      "uk": "/ˈtɛnɪt/",
      "us": "/ˈtɛnɪt/"
    },
    "pos": "n",
    "rootIds": [
      "ten"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "信条，教义，宗旨",
    "decomposition": [
      {
        "form": "ten",
        "lemma": "teneo / tentus",
        "type": "root",
        "lang": "latin",
        "coreImage": "握住·守住",
        "stemVariant": "perfect"
      },
      {
        "form": "et",
        "lemma": "-et（拉丁第三人称单数动词直陈式 → 名词化）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被握定的东西"
      }
    ],
    "morphemeGloss": "ten-(teneō 第三人称单数 tenet「他握着、他信守」，完成分词词干 tent-) + -et(-et 直陈式第三人称单数词尾，整句凝固为名词)：一句“他握着、他信守”的话凝固成被众人握住的东西 → 信条、教义、宗旨",
    "mnemonic": "宗教改革的小册子扉页上印着五条纲领，信众逐条背诵——每条都是组织用手握住不放的核心主张，拉丁文写作 tenet（他握着），就是 tenet",
    "examples": [
      {
        "en": "The party's central tenet is that every citizen deserves access to clean water.",
        "zh": "该党的核心信条是：每个公民都应有权获得洁净的水。"
      }
    ],
    "collocations": [
      "a core tenet",
      "a guiding tenet",
      "religious tenets"
    ],
    "synonyms": [
      "principle",
      "doctrine",
      "creed",
      "belief"
    ],
    "cognates": [
      "tenant",
      "tenable",
      "tenacious",
      "maintenance"
    ],
    "irregularities": [
      "root-teaching-required：tenet 是 teneo/tentus「握住·守住」根 C1 名词入口——整词直接借自拉丁 teneō 第三人称单数“他握着、他信守”，把“信条”还原成“一句被众人握住不放的话”，学生由此看到 ten- 不只拼出 tenant(握着居住权的人)，还凝固成“握定的主张”，再进 tenable / tenacious / maintenance 就有共同抓手。",
      "词源引文：tenet 直接借用拉丁 tenet「he, she, or it holds」< teneō「hold; have」——cache 原文明写 from la tenet「he, she, or it holds」，并注明 compare obsolete tenent、see tenable。",
      "形近辨析：tenet 与 tenant 同源不同层——tenant 是“正握着…的人”（现在分词名词化），tenet 是“被握定的一句话”（整句动词凝固为名词）；tenet 不是 tenets 的笔误，单复数同形均可（a tenet / several tenets）。",
      "词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tenet'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ten-}}\n{{bor+|en|la|tenet|t=he, she, or it holds}}, from {{m|la|teneō|t=hold; have}}. Compare obsolete {{m|en|tenent}}. See [[tenable]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/tenet",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "tenacious",
    "surface": "tenacious",
    "ipa": {
      "uk": "/təˈneɪʃəs/",
      "us": "/təˈneɪʃəs/"
    },
    "pos": "adj",
    "rootIds": [
      "ten"
    ],
    "cefr": "C1",
    "frequencyRank": 7500,
    "difficulty": 2,
    "gloss": "顽强的，坚韧的；紧握不放的",
    "decomposition": [
      {
        "form": "tenac",
        "lemma": "teneo / tentus",
        "type": "root",
        "lang": "latin",
        "coreImage": "握住·守住",
        "stemVariant": "present"
      },
      {
        "form": "ious",
        "lemma": "-ius（-āx + -ius 形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有握紧倾向的"
      }
    ],
    "morphemeGloss": "tenac-(拉丁 tenāx「holding fast, clinging」的词干，tenēre 的派生) + -ious(-ius 形容词尾)：有握紧、抓紧倾向的 → 紧握不放的；咬定目标不松手的 → 顽强的、坚韧的",
    "mnemonic": "登山者被风刮下岩脊，手套磨穿了仍用手指抠住石缝往上爬——那种 ten(握) 紧了就不松手的劲儿，就是 tenacious",
    "examples": [
      {
        "en": "The tenacious researcher spent six years testing the same theory before it was confirmed.",
        "zh": "这位坚韧的研究者花了六年时间反复检验同一理论，才最终获得证实。"
      }
    ],
    "collocations": [
      "a tenacious grip",
      "tenacious defender",
      "tenacious negotiator"
    ],
    "synonyms": [
      "persistent",
      "dogged",
      "resolute",
      "gritty"
    ],
    "antonyms": [
      "yielding",
      "irresolute"
    ],
    "cognates": [
      "tenant",
      "tenable",
      "tenet",
      "maintenance"
    ],
    "irregularities": [
      "词源引文：tenacious < 15 世纪拉丁 tenāx「holding fast, clinging」，源自动词 tenēre「to hold」，加 -ious 后缀——cache 原文明写 from la tenāx「holding fast, clinging」, from teneo tenēre「to hold」, suffix -ious。",
      "术语边界：tenacious 形容的是“咬定并坚持”的韧性（人、球队、谈判者、疾病都可被形容为 tenacious），核心是握紧不放，不是单纯的“固执”（stubborn，常含贬义）；与 tenacity（名词，坚韧）同根，与 tenet（信条）形近易混，tenac- 的 -ax 才是“握紧”的记号。",
      "同源辨析：tenacious 与 tenable 共享 ten-「守住」，但方向不同——tenable 是“能被守住的（立场）”，tenacious 是“主动握紧的（人或作风）”，一被动一主动，教学按词性与句法分家。",
      "词频注记：frequencyRank 7500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tenacious'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ten-}}\nFrom {{uder|en|la|tenāx||holding fast, clinging}}, from {{m|la|teneo|tenēre|to hold}}, {{suffix|en||ious}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/tenacious",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "maintenance",
    "surface": "maintenance",
    "ipa": {
      "uk": "/ˈmeɪnt(ə)nəns/",
      "us": "/ˈmeɪnt(ə)nəns/"
    },
    "pos": "n",
    "rootIds": [
      "ten"
    ],
    "cefr": "B1",
    "frequencyRank": 1900,
    "difficulty": 1,
    "gloss": "维护，保养；维持，赡养费",
    "decomposition": [
      {
        "form": "ten",
        "lemma": "teneo / tentus",
        "type": "root",
        "lang": "latin",
        "coreImage": "握住·守住",
        "stemVariant": "present"
      },
      {
        "form": "ance",
        "lemma": "-antia（-āre 动作抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "握住·维持的状态"
      }
    ],
    "morphemeGloss": "ten-(拉丁 tenēre「握住」，经古法语 maintenir「manus tenēre 手中握住」) + -ance(-antia 动作抽象名词，-āre 动词的名词化)：把它握在手里、不让它坏掉的动作 → 维护、保养；让它一直保持住 → 维持；依法握住不放的赡养 → 赡养费",
    "mnemonic": "机修工每月给电梯换一次钢丝绳，手册上那一栏写着“例行 maintenance”——把机器握在手里照看好，别让它垮掉，就是 mainten(手握) + ance(的动作)",
    "examples": [
      {
        "en": "Regular maintenance kept the old generator running through the entire storm season.",
        "zh": "定期保养让那台老发电机在整个风暴季都持续运转。"
      }
    ],
    "collocations": [
      "routine maintenance",
      "building maintenance",
      "alimony and maintenance"
    ],
    "synonyms": [
      "upkeep",
      "care",
      "servicing",
      "preservation"
    ],
    "cognates": [
      "tenant",
      "tenable",
      "tenet",
      "tenacious"
    ],
    "irregularities": [
      "root-teaching-required：maintenance 是 teneo/tentus「握住·守住」根 B1 名词入口——manus tenēre「手中握住」凝固成古法语 maintenir，再加 -ance 抽象名词尾，把“维护、保养”还原成“把它握在手里照看好”，学生由此抓住 ten- 不只拼 tenant/tenet，还藏在 maintain/maintenance 的 -tain- 里，再进 tenable / tenacious 就有共同抓手。",
      "词源引文：maintenance < 中古英语 mayntenaunce < 古法语 maintenance < maintenir < 拉丁 manūs tenēre「to hold in the hand」——cache 原文明写 from la manūs tenēre「to hold in the hand」，并注明 maintain 经音变拼作 -tain-、maintenance 仍保留 -ten- 词形。",
      "拼写陷阱：maintain 拼作 -tain- 是音变结果，maintenance 才显出 -ten- 原形；教学按“手握”钩子把两词串起来，勿把 -ance 当成 -ence（与 patience 的 -ence 不同）。",
      "多义注记：maintenance 还有“维持、赡养费”义（alimony and maintenance、the maintenance of peace）——都是“让它一直保持住”；本台账 pos=n，三义同属名词主干。",
      "词频注记：frequencyRank 1900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'maintenance'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ten-}}\nFrom {{inh|en|enm|mayntenaunce}}, from {{der|en|fro|maintenance}}, from {{m|fro|maintenir}}, from {{der|en|la||[[manus]] [[tenere|tenēre]]|to hold in the hand}}. {{surf|en|maintain|-ance}}.\n\nNote that {{m|en|maintain}} has undergone a sound and spelling change, hence is spelt with {{m|en||-tain-}}, rather than the {{m|en||-ten-}} still found in {{m|en||maintenance}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/maintenance",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "moderate",
    "surface": "moderate",
    "ipa": {
      "uk": "/ˈmɒdəɹət/",
      "us": "/ˈmɑdəɹət/"
    },
    "pos": "adj",
    "rootIds": [
      "mod"
    ],
    "cefr": "B1",
    "frequencyRank": 1700,
    "difficulty": 1,
    "gloss": "适度的，中等的；温和的",
    "decomposition": [
      {
        "form": "moder",
        "lemma": "modus",
        "type": "root",
        "lang": "latin",
        "coreImage": "尺度·分寸",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-ātus（过去分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被量定在度内的"
      }
    ],
    "morphemeGloss": "moder-(拉丁 moderor「to regulate, to restrain」的词干，与 modestus 同出 modus「measure」) + -ate(-ātus 过去分词形容词)：被量定在尺度之内、不过度的 → 适度的、中等的；态度不过激的 → 温和的",
    "mnemonic": "教练把配速表贴在跑步机上，只让你按“中等”那一档跑——mod(尺度) + ate(量定的) 把你卡在度的正中间，就是 moderate",
    "examples": [
      {
        "en": "A moderate rain fell overnight, enough to water the garden but not to flood the yard.",
        "zh": "夜里下了一场适度的雨，刚好浇灌花园，却还不至于淹没院子。"
      }
    ],
    "collocations": [
      "moderate speed",
      "moderate temperature",
      "a moderate amount"
    ],
    "synonyms": [
      "average",
      "mild",
      "temperate",
      "reasonable"
    ],
    "antonyms": [
      "extreme",
      "immoderate",
      "severe"
    ],
    "cognates": [
      "modest",
      "modicum",
      "modify",
      "accommodate"
    ],
    "irregularities": [
      "root-teaching-required：moderate 是 modus「尺度·分寸」根 B1 形容词入口——moder-(moderor「调节、约束」词干，与 modestus 同出 modus「measure」) + -ate(-ātus 过去分词形容词) 把“适度的、温和的”还原成“被量定在尺度之内的”，学生由此抓住 mod- = 尺度，再进 modest(守住分寸的) / modicum(一小度) / modify(按尺度改) / accommodate(调到合度) 就有共同抓手。",
      "词源引文：moderate < 中古英语 moderat < 拉丁 moderātus，moderor「to regulate, to restrain, to moderate」的完成主动分词，词干 moder- / modes- 也见于 modestus「moderate, discreet, modest」，源自 modus「a measure」——cache 原文明写 stem appearing also in la modestus, from la modus「a measure」。",
      "多义注记：moderate 还可作动词（moderate a debate 主持辩论、缓和）与名词（a political moderate 温和派）；本台账 pos=adj，取“适度的、中等的；温和的”形容词主干。needs-review：台账 pos=adj 与动词用法并存，若证据层判定本组应考动词义，需回改台账。",
      "词频注记：frequencyRank 1700 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'moderate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*med-}}\nFrom {{inh|en|enm|moderat|alt=moderat(e)||moderate, temperate}}, {{bor+|en|la|moderātus|nocap=1}}, {{glossary|perfect}} {{glossary|active}} {{glossary|participle}} of {{m|la|moderor||to regulate, to restrain, to moderate}} (see {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{m|la||moder-}}, {{m|la||modes-}}, a stem appearing also in {{m|la|modestus||moderate, discreet, modest}}, from {{m|la|modus||a measure}}; see [[mode]] and [[modest]]. {{doublet|en|moderato}}. Displaced native {{ncog|ang|ġemetlīċ||moderate}} and {{m|ang|metegian||to moderate}}. Cognate with {{cog|fr|modéré}}.\n\n====Adjective====\n{{en-adj}}\n\n# Not [[excessive]]; acting in [[moderation]].\n#: {{ux|en|'''moderate''' language}}\n#: {{ux|en|a '''moderate''' Calvinist}}\n#: {{ux|en|travelling at a '''moderate''' speed}}\n#* {{quote-book|en|year=1731|author=w:Jonathan Swift|title=[[s:The Works of the Rev. Jonathan Swift/Volume 5/The Presbyterians Plea of Merit|The Presbyterians Plea of Merit]]\n|passage=A number of '''moderate''' members managed {{...}} to obtain a majority in a thin house.}}\n# {{lb|en|pathology}} More than [[mild]] but less than [[severe]].\n# [[mediocre|Mediocre]].\n# {{U|average}} or [[middling]], for example in [[price]].\n# Not violent or rigorous; temperate; mild; gentle.\n#: {{ux|en|a '''moderate''' winter}}\n#* {{quote-book|en|year=1859|author=w:Arthur Hugh Clough|title=[[s:Plutarch's Lives (Clough)/Life of Sertorius|Life of Sertorius]]|text=These are called the Islands of the Blest; rains fall there seldom, and in '''moderate''' showers, but for the most part they have gentle breezes, bringing along with them soft dews}}\n# {{lb|en|US|politics}} Having an intermediate position between [[liberal]] and [[conservative]].\n#: {{syn|en|middle-of-the-road}}\n\n=====Synonyms=====\n* See also [[Thesaurus:moderate]]\n* See also [[Thesaurus:intermediate]]\n\n=====Derived terms=====\n{{col|en|moderate breeze|moderately|moderatism|moderatist|nonmoderate|ultramoderate|unmoderate|moderateness}}\n\n=====Translations=====\n{{trans-top|not excessive}}\n* Arabic: {{t|ar|مُعْتَدِل}}\n* Azerbaijani: {{t|az|mötədil}}\n* Belarusian: {{t|be|памярко́ўны}}, {{t|be|уме́раны}}, {{t|be|уме́рны}}, {{t|be|ме́рны}}, {{t|be|стры́маны}} {{qualifier|restrained, reserved}}\n* Bulgarian: {{t+|bg|уме́рен}}\n* Catalan: {{t+|ca|moderat}}\n* Chinese:\n*: Mandarin: {{t+|cmn|適中|tr=shìzhōng}}\n* Czech: {{t+|cs|mírný}}, {{t+|cs|umírněný}}\n* Dutch: {{t+|nl|gematigd}}, {{t+|nl|matig}}\n* Finnish: {{t+|fi|maltillinen}}, {{t+|fi|kohtuullinen}}, {{t+|fi|kohtalainen}}, {{t+|fi|vaatimaton}}\n* French: {{t+|fr|modéré}}\n* Galician: {{t|gl|moderado}}\n* Georgian: {{t|ka|ზომიერი}}\n* German: {{t+|de|moderat}}, {{t+|de|mäßig}}, {{t+|de|gemäßigt}}\n* Greek:\n*: Ancient Greek: {{t|grc|μέτριος}}\n* Hebrew: {{t+|he|מתון|tr=matún}}\n* Hindi: {{t|hi|मद्धम}}, {{t+|hi|मंद}}\n* Hungarian: {{t+|hu|mérsékelt}}\n* Irish: {{t|ga|réasúnta}}\n* Italian: {{t+|it|moderato}}\n* Japanese: {{t+|ja|適度|tr=てきどな, tekido na|alt=適度な}}\n* Kazakh: {{t|kk|орташа}}\n* Korean: {{t+|ko|적당하다}}\n* Latin: {{t|la|modicus}}, {{t|la|modestus}}\n* Macedonian: {{t|mk|умерен}}\n* Norman: {{t|nrf|modéthé}}\n* Norwegian:\n*: Bokmål: {{t|nb|moderat}}, {{t|nb|laber}} {{qualifier|breeze}}\n*: Nynorsk: {{t|nn|moderat}}, {{t|nn|laber}} {{qualifier|breeze}}\n* Occitan: {{t+|oc|moderat}}\n* Old English: {{t|ang|ġemetlīċ}}\n* Persian: {{t+|fa|معتدل|tr=mo'tadel}}\n* Polish: {{t+|pl|umiarkowany}}\n* Portuguese: {{t+|pt|moderado}}\n* Romanian: {{t+|ro|moderat}}\n* Russian: {{t+|ru|уме́ренный}}, {{t+|ru|сде́ржанный}} {{qualifier|restrained, reserved}}\n* Scottish Gaelic: {{t|gd|cuibheasach}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|у̀мерен}}, {{t|sh|у̀мјерен}}\n*: Latin: {{t|sh|ùmeren}}, {{t+|sh|ùmjeren}}\n* Slovak: {{t|sk|mierny}}, {{t|sk|umiernený}}\n* Slovene: {{t|sl|zmeren}}\n* Spanish: {{t+|es|moderado}}, {{t+|es|comedido}}, {{t+|es|módico}}\n* Swedish: {{t+|sv|måttlig}}, {{t+|sv|moderat}}\n* Tajik: {{t+|tg|мӯътадил}}\n* Thai: {{t+|th|ปานกลาง}}, {{t+|th|พอประมาณ}}\n* Ukrainian: {{t|uk|вимірни́й}}, {{t|uk|помі́рний}}, {{t|uk|помірко́ваний}}, {{t|uk|зде́ржаний}} {{qualifier|restrained, reserved}}\n* Vietnamese: {{t+|vi|vừa phải}}, {{t+|vi|phải chăng}}\n{{trans-bottom}}\n\n{{trans-top|pathology}}\n* Finnish: {{t+|fi|keskivaikea}}\n{{trans-bottom}}\n\n{{trans-top-see|mediocre}}\n* Belarusian: {{t|be|пасрэ́дны}}, {{t|be|пасрэ́дні}}\n* Bulgarian: {{t+|bg|посре́дствен}}\n* Catalan: {{t+|ca|moderat}}\n* Chinese:\n*: Mandarin: {{t+|cmn|中庸|tr=zhōngyōng}}\n* Dutch: {{t+|nl|middelmatig}}, {{t+|nl|matig}}, {{t+|nl|doorsnee}}\n* Finnish: {{t+|fi|keskinkertainen}}\n* French: {{t+|fr|modéré|m}}\n* Galician: {{t+|gl|mediocre|m|f}}\n* German: {{t+|de|mittelmäßig}}, {{t+|de|mäßig}}\n* Italian: {{t+|it|modesto}}\n* Latin: {{t+|la|mediocris}}\n* Norman: {{t|nrf|modéthé}}\n* Romanian: {{t+|ro|mediocru|m|n}}, {{t|ro|mediocră|f}}, {{t+|ro|mijlociu|m|n}}, {{t+|ro|mijlocie|f}}, {{t+|ro|mediu|m|n}}\n* Russian: {{t+|ru|посре́дственный}}, {{t+|ru|зауря́дный}}, {{t+|ru|сре́дний}}\n* Thai: {{t+|th|พอใช้}}\n* Ukrainian: {{t|uk|посере́дній}}, {{t|uk|сере́дній}}, {{t+|uk|аби́який}}\n{{trans-bottom}}\n\n{{trans-top|having an intermediate position in politics}}\n* Azerbaijani: {{t|az|mötədil}}\n* Catalan: {{t+|ca|moderat}}\n* Czech: {{t+|cs|umírněný}}\n* Dutch: {{t+|nl|gematigd}}\n* Finnish: {{t+|fi|maltillinen}}\n* French: {{t+|fr|modéré|m}}\n* Galician: {{t|gl|moderado|m}}\n* Georgian: {{t|ka|ზომიერი}}\n* German: {{t+|de|moderat}}\n* Hungarian: {{t+|hu|mérsékelt}}\n* Italian: {{t+|it|moderato}}\n* Norman: {{t|nrf|modéthé}}\n* Polish: {{t+|pl|umiarkowany}}\n* Romanian: {{t+|ro|moderat}}, {{t+|ro|centrist}}\n* Russian: {{t+|ru|уме́ренный}}\n* Spanish: {{t+|es|moderado}}\n* Ukrainian: {{t|uk|помірко́ваний}}\n{{trans-bottom}}\n\n{{trans-top-see|temperate|temperate|mild}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/moderate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "modest",
    "surface": "modest",
    "ipa": {
      "uk": "/ˈmɒdɪst/",
      "us": "/ˈmɑdəst/"
    },
    "pos": "adj",
    "rootIds": [
      "mod"
    ],
    "cefr": "B1",
    "frequencyRank": 2200,
    "difficulty": 1,
    "gloss": "谦虚的，谦逊的；不太大的，适度的",
    "decomposition": [
      {
        "form": "mod",
        "lemma": "modus",
        "type": "root",
        "lang": "latin",
        "coreImage": "尺度·分寸",
        "stemVariant": "present"
      },
      {
        "form": "est",
        "lemma": "-estus（modestus 形容词词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "守住分寸的"
      }
    ],
    "morphemeGloss": "mod-(modus「尺度、分寸」的词干) + -est(-estus 形容词尾)：把言行卡在分寸之内的 → 不张扬、有节制的 → 谦虚的、谦逊的；要求不高、量不大的 → 不太大的、适度的",
    "mnemonic": "获奖的科学家上台只说“我们运气好”，把奖杯往助手那边推——mod(分寸) + est(守住的) 把自己放在度以内，就是 modest",
    "examples": [
      {
        "en": "Despite winning the award, she remained modest and credited the whole lab.",
        "zh": "尽管获了奖，她依然谦逊，把功劳归于整个实验室。"
      }
    ],
    "collocations": [
      "a modest proposal",
      "modest income",
      "modest about her success"
    ],
    "synonyms": [
      "humble",
      "unassuming",
      "moderate",
      "restrained"
    ],
    "antonyms": [
      "arrogant",
      "boastful",
      "immodest"
    ],
    "cognates": [
      "moderate",
      "modicum",
      "modify",
      "accommodate"
    ],
    "irregularities": [
      "root-teaching-required：modest 是 modus「尺度·分寸」根 B1 形容词入口——mod-(modus「measure」词干) + -est(-estus 形容词尾) 把“谦虚的、不太大的”还原成“把言行或需求卡在分寸之内的”，学生由此抓住 mod- = 尺度，再进 moderate(量在度内) / modicum(一小度) / modify(按度调整) / accommodate(调到合度) 就有共同抓手。",
      "词源引文：modest < 16 世纪早期古法语 modeste < 拉丁 modestus「keeping the due measure」< modus「measure」——cache 原文给的是 modest < frm modeste < la modestus，modestus 的“keeping the due measure”与“守住分寸”直接对齐。",
      "术语边界：modest 有两层——对人谦虚（modest about her success），对物要求不高（a modest income / a modest house），两层共同点是“把自己或需求放在度以内”，不是“简陋的”（shabby）；与 moderate 都含 mod-，modest 偏“人的姿态”，moderate 偏“量与程度”。",
      "同源辨析：modest 与 immodest 构成反义（im- 否定前缀 + mod- 尺度 = 失度的、放肆的），池内 immodest / immodesty 是同一词干的否定派生，教学可作延伸钩子。",
      "词频注记：frequencyRank 2200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'modest'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*med-}}\nFrom {{uder|en|frm|modeste}}, from {{uder|en|la|modestus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/modest",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "modicum",
    "surface": "modicum",
    "ipa": {
      "uk": "/ˈmɒdɪkəm/",
      "us": "/ˈmɑdɪkəm/"
    },
    "pos": "n",
    "rootIds": [
      "mod"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "少量，一点点（常接 of）",
    "decomposition": [
      {
        "form": "modic",
        "lemma": "modus",
        "type": "root",
        "lang": "latin",
        "coreImage": "尺度·分寸",
        "stemVariant": "present"
      },
      {
        "form": "um",
        "lemma": "-cum（-icus 中性名词尾，拉丁 modicum）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一小度的量"
      }
    ],
    "morphemeGloss": "modic-(拉丁 modicus「moderate; restrained」< modus「a measure」+ -icus) + -um(-cum 中性名词尾)：量被压在一“度”以内的东西 → 小量、一点点",
    "mnemonic": "食堂阿姨给你打了一勺半的辣酱，你求她“再多一点点”——就那“一 mod(度)icum 的量”，就是 modicum",
    "examples": [
      {
        "en": "He added only a modicum of salt, then tasted the soup again.",
        "zh": "他只加了一点点盐，然后又尝了一口汤。"
      }
    ],
    "collocations": [
      "a modicum of sense",
      "a modicum of truth",
      "a modicum of respect"
    ],
    "synonyms": [
      "dash",
      "smidgen",
      "touch",
      "scrap"
    ],
    "antonyms": [
      "abundance",
      "plenty"
    ],
    "cognates": [
      "moderate",
      "modest",
      "modify",
      "accommodate"
    ],
    "irregularities": [
      "词源引文：modicum < 中古英语 modicum < 拉丁 modicum，拉丁 modicus「moderate; restrained, temperate; reasonable」的中性名词用法，modicus 由 modus「a measure; a bound, limit」+ -icus「of or pertaining to」构成——cache 原文明写 modicus is derived from la modus「a measure; a bound, limit」。",
      "术语边界：modicum 只作“少量”，几乎总以 a modicum of 出现，且多修饰抽象名词（a modicum of sense / truth / respect / decency），不修饰可数的具体小物（不用 a modicum of sugar，那要用 a pinch of）；与 modest 同出 modus，但 modicum 是名词的“一小度量”。",
      "拼写注记：modicum 的 -icum 不是 -ic + -um 两个独立词素的教学拆分，而是拉丁 -icus 的中性名词形式；本卡把 -um 标作中性名词尾，是结构标注而非独立语义。",
      "词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'modicum'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*med-}}\nFrom {{inh|en|enm|modicum}}, from {{der|en|la|modicum|t=a little, a small amount}}, a {{glossary|noun}} use of the {{glossary|neuter}} form of {{m|la|modicus|t=moderate; restrained, temperate; reasonable}} + {{m|la|-cum|pos=suffix forming neuter nouns}}. ''Modicus'' is derived from {{m|la|modus|t=a measure; a bound, limit}} (ultimately from {{der|en|ine-pro|*med-|t=to measure}}) + {{m|la|-icus|pos=suffix meaning ‘of or pertaining to’ forming {{glossary|adjective}}s}}.<ref>{{R:OED Online|pos=n|id=120641|date=September 2002|nodot=1}}; {{R:Lexico|pos=n}}</ref>\n\nThe plural form {{m|en|modica}} is derived from {{der|en|la|modica}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/modicum",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "modify",
    "surface": "modify",
    "ipa": {
      "uk": "/ˈmɒd.ɪ.faɪ/",
      "us": "/ˈmɑ.dɪˌfaɪ/"
    },
    "pos": "v",
    "rootIds": [
      "mod"
    ],
    "cefr": "B1",
    "frequencyRank": 1500,
    "difficulty": 1,
    "gloss": "修改，更改；修饰，限定",
    "decomposition": [
      {
        "form": "mod",
        "lemma": "modus",
        "type": "root",
        "lang": "latin",
        "coreImage": "尺度·分寸",
        "stemVariant": "present"
      },
      {
        "form": "ify",
        "lemma": "-ficāre（facere「做」的使动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使之合度"
      }
    ],
    "morphemeGloss": "mod-(modus「measure」，拉丁 modificārī「to measure off, set bound to」) + -ify(-ficāre，facere「to make」的使动尾)：使之有度、按尺度调整 → 修改、更改；语法上给词限定尺度 → 修饰，限定",
    "mnemonic": "你把航班改签成早一班，值机员在系统里把时间“按度”调了一格——mod(尺度) + ify(使之…) 把行程调到合用的度，就是 modify",
    "examples": [
      {
        "en": "The designer will modify the chair legs so they fit under the lower desk.",
        "zh": "设计师会修改椅腿，好让它们塞得进那张矮桌下面。"
      }
    ],
    "collocations": [
      "modify a design",
      "modify behaviour",
      "a modifying clause"
    ],
    "synonyms": [
      "alter",
      "adjust",
      "adapt",
      "revise"
    ],
    "antonyms": [
      "preserve",
      "retain"
    ],
    "cognates": [
      "moderate",
      "modest",
      "modicum",
      "accommodate"
    ],
    "irregularities": [
      "root-teaching-required：modify 是 modus「尺度」根 B1 动词入口——mod-(modificārī「to measure off, set bound to」< modus「measure」) + -ify(-ficāre，facere「to make」的使动尾) 把“修改、更改”还原成“使之按尺度调整”，学生由此抓住 mod- 不只表示“适度的”，还生成“修改”这一动作，再进 moderate / modest / accommodate 就有共同抓手。",
      "词源引文：modify < 中古英语 modifien < 古法语 modifier < 拉丁 modificāre「to limit, control, regulate」/ modificārī「to measure off, set bound to, moderate」< modus「measure」 + facere「to make」——cache 原文明写 from modus「measure」 + facere「to make」。",
      "术语边界：modify 有词典主干“修改、更改”（modify a design / modify behaviour）与语法术语“修饰、限定”（a modifying clause / adjective modifies a noun）两层；本台账 pos=v，两层都是动词，教学按“按尺度调整”钩子统一，勿与 mode / model（同出 modus 的名词）混淆。",
      "词频注记：frequencyRank 1500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'modify'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|modifien}}, from {{der|en|frm|modifier}}, from {{der|en|la|modificare||to limit, control, regulate, deponent}}, from {{m|la|modificari||to measure off, set bound to, moderate}}, from {{m|la|modus||measure}} + {{m|la|facere||to make}}; see {{m|en|mode}}.\n{{root|en|ine-pro|*dʰeh₁-}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/modify",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "accommodate",
    "surface": "accommodate",
    "ipa": {
      "uk": "/əˈkɒməˌdeɪt/",
      "us": "/əˈkɑməˌdeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "mod"
    ],
    "cefr": "B2",
    "frequencyRank": 3200,
    "difficulty": 2,
    "gloss": "容纳，为…提供住处；适应，迁就；调解",
    "decomposition": [
      {
        "form": "ac",
        "lemma": "ad-（朝向，c 前同化为 ac-）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "使…朝向合度"
      },
      {
        "form": "commod",
        "lemma": "modus",
        "type": "root",
        "lang": "latin",
        "coreImage": "尺度·分寸",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使之合度的动作"
      }
    ],
    "morphemeGloss": "ac-(ad- 朝向，c 前同化) + commod-(拉丁 commodō「to provide, lend; to make fit」，con- + modus「measure, proportion」词干) + -ate(-āre 动词尾)：使某物朝向合适的度、调到合身的度 → 容纳得下、为…提供住处；调适以合用 → 适应、迁就；让两边都合度 → 调解",
    "mnemonic": "酒店前台把加床推进三人房，又给带孩子的家庭换了低楼层——把人和房间都 accom(调向) 合适的度，就是 accommodate",
    "examples": [
      {
        "en": "The new library can accommodate up to four hundred readers during exam week.",
        "zh": "考试周期间，新图书馆最多能容纳四百名读者。"
      }
    ],
    "collocations": [
      "accommodate guests",
      "accommodate a request",
      "easily accommodated"
    ],
    "synonyms": [
      "house",
      "lodge",
      "adapt",
      "adjust"
    ],
    "cognates": [
      "moderate",
      "modest",
      "modicum",
      "modify"
    ],
    "irregularities": [
      "root-teaching-required：accommodate 是 modus「尺度·分寸」根 B2 动词入口——ad-(朝向) + commod-(con- + modus「measure」，commodō「make fit」词干) + -ate(-āre 动词尾) 把“容纳、适应、迁就”还原成“使…朝向合适的度”，学生由此抓住 mod- 家族“调到合度”的意象，再进 moderate / modest / modify 就有共同抓手；同时也示范前缀同化（ad- → ac-）与双写 c、双写 m 的拼写。",
      "词源引文：accommodate < 约 1530 年借用拉丁 accommodātus，accommodō 的完成被动分词，accommodō = ad-「to, towards, at」 + commodō「to provide, lend; to make fit, accommodate」，commodō = con- + modus「measure, proportion, limit」——cache 原文明写 from ad- + commodō, from con- + modus「measure, proportion, limit」。",
      "术语边界：accommodate 三义（容纳人或物、适应请求或变化、调解分歧）共用“调到合度”的钩子；与 accommodation（名词，住处、调节）同根，但 accommodation 是名词，本卡 pos=v。needs-review：三义在教学上跨度较大，若证据层判定本组只考“容纳”义，需在 gloss 层收窄。",
      "拼写注记：accommodate 两个 c、两个 m（ac-com-mod-ate），是 modus 家族最常见的拼写陷阱；与 common（com- + mun-）形近而词源不同，教学分家。",
      "词频注记：frequencyRank 3200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'accommodate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:accommodātus|tree=1}}\nFirst use appears c. the 1530s, {{bor+|en|la|accommodātus|nocap=1}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|accommodō}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}} and {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{m|la|ad-||to, towards, at}} + {{m|la|commodō||to provide, lend; to make fit, accommodate}}, from {{m|la|con-}} + {{m|la|modus||measure, proportion, limit}} + {{m|la|-ō|id=denominatve|pos=verb-forming suffix}} (see English {{m|en|mode}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/accommodate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "complicate",
    "surface": "complicate",
    "ipa": {
      "uk": "/ˈkɒmplɪkeɪt/",
      "us": "/ˈkɑmplɪkeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "plic"
    ],
    "cefr": "B1",
    "frequencyRank": 2400,
    "difficulty": 1,
    "gloss": "使复杂化，使难办；使（疾病）恶化",
    "decomposition": [
      {
        "form": "com",
        "lemma": "con-（一起、共同，p 前同化为 com-）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "叠到一起"
      },
      {
        "form": "plic",
        "lemma": "plico / plicatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "折叠·层叠",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "折叠起来的动作"
      }
    ],
    "morphemeGloss": "com-(con- 一起，p 前同化) + plic-(plicō「to fold, wind, coil」) + -ate(-āre 动词尾)：把好几层折到一起、叠在一起 → 事情缠成一团 → 使复杂化、使难办；病情叠重 → 使恶化",
    "mnemonic": "你只是想请两天假，结果流程要三级审批、两份表格、一个系统账号——一件事被 pleat(折) 成五六层压在你桌上，就是 complicate",
    "examples": [
      {
        "en": "Adding a second supplier would only complicate the already tight delivery schedule.",
        "zh": "再添一家供应商只会让本就紧张的交货计划更加复杂。"
      }
    ],
    "collocations": [
      "complicate matters",
      "a complicated issue",
      "to complicate things further"
    ],
    "synonyms": [
      "entangle",
      "involve",
      "obscure",
      "compound"
    ],
    "antonyms": [
      "simplify",
      "clarify"
    ],
    "cognates": [
      "duplicate",
      "replicate",
      "implicit",
      "explicit"
    ],
    "irregularities": [
      "root-teaching-required：complicate 是 plico/plicatus「折叠·层叠」根 B1 动词入口——com-(一起) + plic-(折叠) + -ate(动词尾) 把“使复杂化”还原成“把好几层折到一起”，学生由此抓住 plic- = 折，再进 duplicate(对折→复制) / replicate(折回→复制) / implicit(折进去的→含蓄) / explicit(摊开来的→明确) 就有共同抓手。",
      "词源引文：complicate < 17 世纪早期拉丁 complicātus，complicō「to fold together, fold up」的完成被动分词，complicō = con-「with, together」 + plicō「to fold, wind, coil」——cache 原文明写 from con- + plicō「to fold, wind, coil」，并 compare complex。",
      "术语边界：complicate 的主干是“使复杂化”（complicate matters / to complicate things further），医学义“使（病情）恶化”是引申；与 complication（名词，并发症、复杂情况）同根，complication 的医学义比动词更常用，教学可作延伸。",
      "词频注记：frequencyRank 2400 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'complicate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:lbor|la:complicātus<ety:from<complicō>>}}\n{{root|en|ine-pro|*pleḱ-}}\n{{etydate|early 17th century}}; {{bor+|en|la|complicātus|nocap=1}}, {{lg|perfect}} {{lg|passive voice|passive}} {{lg|participle}} of {{m|la|complicō|t=to fold together, fold up}} (see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}} and {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}), from {{af|la|con-<t:with, together with, in the company of, in connection with, along with, together, and>|plicō<t:to fold, wind, coil>|nocat=1}}; see {{m|en|plaid}}, and compare {{m|en|complex}}. See also {{cog|enm|complicate|t=involved}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/complicate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "duplicate",
    "surface": "duplicate",
    "ipa": {
      "uk": "/ˈd(j)uː.plɪ.kət/",
      "us": "/ˈd(j)u.plɪ.kət/"
    },
    "pos": "v",
    "rootIds": [
      "plic"
    ],
    "cefr": "B2",
    "frequencyRank": 4800,
    "difficulty": 2,
    "gloss": "复制，复写；重复（动作）",
    "decomposition": [
      {
        "form": "du",
        "lemma": "duo（二、双）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "对折成两份"
      },
      {
        "form": "plic",
        "lemma": "plico / plicatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "折叠·层叠",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "对折的动作"
      }
    ],
    "morphemeGloss": "du-(duo「二、双」，PIE *dwóh₁) + plic-(plicāre「to fold」) + -ate(-āre 动词尾)：把一张纸对折成两份 → 得到一模一样的第二份 → 复制、复写；再做一遍 → 重复",
    "mnemonic": "老师让把考卷对折再对折，你照做后发现折痕两边的字迹完全重合——du(二) + plic(折) 把它 pleat 成两份一样的，就是 duplicate",
    "examples": [
      {
        "en": "Please duplicate the key before you return the car to the rental desk.",
        "zh": "还车之前，请先把钥匙配一把一模一样的。"
      }
    ],
    "collocations": [
      "duplicate a file",
      "duplicate effort",
      "in duplicate"
    ],
    "synonyms": [
      "copy",
      "reproduce",
      "replicate",
      "repeat"
    ],
    "antonyms": [
      "original",
      "create"
    ],
    "cognates": [
      "complicate",
      "replicate",
      "implicit",
      "explicit"
    ],
    "irregularities": [
      "root-teaching-required：duplicate 是 plic/plicatus「折叠」根 B2 动词入口，台账 origin=claude-fallback——du-(duo「二、双」) + plic-(plicāre「to fold」) + -ate(动词尾) 把“复制”还原成“对折出第二份”，学生由此抓住 plic- 家族“折”的意象，再进 complicate(折到一起) / replicate(折回) / implicit / explicit 就有共同抓手；FALLBACK_ROOTS 已登记理由（池内 dupl- 系仅 centuplicate 等罕用词，duplicate 本词机械全池 1690 候选行均未命中，依 originForm 补词，读音+词源审计 PASS）。",
      "词源引文：duplicate 借自拉丁 duplicō 的完成被动分词 duplicātus，PIE 词根 *dwóh₁（二）——cache 原文明写 borrowed from la duplicō, perfect passive participle of duplicō，并给 PIE word *dwóh₁。",
      "同源辨析：duplicate 的词根是拉丁 duplicō「double」（du- + plic），与希腊 διπλόος/δίπλωμα（dipl 根）是印欧语同源的“双折”概念，但英语词形走拉丁一支，本卡 lemma 回指 plico/plicatus，不与 dipl 互列 cognates（不同根、不同池）。",
      "词频注记：frequencyRank 4800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duplicate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{PIE word|en|dwóh₁}}\n{{etymon|en|:bor|la:duplicō<alt:duplicātus>|tree=1}}\nBorrowed from {{bor|en|la|duplicātus}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|duplicō}}, see {{m|en|-ate}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/duplicate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "replicate",
    "surface": "replicate",
    "ipa": {
      "uk": "/ˈɹɛplɪkeɪt/",
      "us": "/ˈɹɛpləˌkeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "plic"
    ],
    "cefr": "C1",
    "frequencyRank": 6500,
    "difficulty": 2,
    "gloss": "复制，复现；重复（实验）",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-（回、再）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "折回来·再来一次"
      },
      {
        "form": "plic",
        "lemma": "plico / plicatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "折叠·层叠",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "折回来的动作"
      }
    ],
    "morphemeGloss": "re-(back、again) + plic-(plicāre「to fold」) + -ate(-āre 动词尾)：把折起来的东西再折回来、照原样再来一遍 → 得到同样的东西 → 复制、复现；按原步骤再做 → 重复（实验）",
    "mnemonic": "实验室要求你把上一届的步骤从头再走一遍，好看看结论能不能 re(再)pleat(折) 出同一张图——就是 replicate",
    "examples": [
      {
        "en": "Other labs failed to replicate her findings, so the team repeated the trials with a larger sample.",
        "zh": "其他实验室没能复现她的结论，于是团队用更大的样本重做了试验。"
      }
    ],
    "collocations": [
      "replicate a study",
      "replicate the results",
      "replicated experiment"
    ],
    "synonyms": [
      "reproduce",
      "copy",
      "reduplicate",
      "repeat"
    ],
    "cognates": [
      "complicate",
      "duplicate",
      "implicit",
      "explicit"
    ],
    "irregularities": [
      "词源引文：replicate < 拉丁 replicātus，replicāre「to fold or bend back; reply」的过去分词 = re「back」 + plicāre「to fold」，并注明是 reply 与 replica 的 doublet——cache 原文明写 from la re「back」 + la plicāre「to fold」, see ply, doublet of reply and replica。",
      "术语边界：replicate 在学术语境指“复现、重复实验以验证结果”（replicate a study / replicate the results），日常语境可指“复制、仿制”（replicate the effect）；与 duplicate 近义但层次不同——duplicate 强调“做出第二份一样的”，replicate 强调“按原样再做一遍、看能否得到同样结果”，科研写作用 replicate 更正式。",
      "同源辨析：replicate 与 replica 同出 replicāre，replica 是名词“复制品、摹本”，replicate 是动词；与 reply（re- + plicāre，把话折回来）是 doublet，cache 已明写，教学可作“折回来”的双钩子。",
      "词频注记：frequencyRank 6500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'replicate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*pleḱ-}}\nFrom {{der|en|la|replicātus}}, past participle of {{m|la|replicāre||to fold or bend back; reply}}, from {{m|la|re||back}} + {{m|la|plicāre||to fold}}; see {{m|en|ply}}. Doublet of {{m|en|reply}} and {{m|en|replica}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/replicate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "implicit",
    "surface": "implicit",
    "ipa": {
      "uk": "/ɪmˈplɪsɪt/",
      "us": "/ɪmˈplɪsɪt/"
    },
    "pos": "adj",
    "rootIds": [
      "plic"
    ],
    "cefr": "C1",
    "frequencyRank": 5200,
    "difficulty": 2,
    "gloss": "含蓄的，暗示的；内含的，无疑问的",
    "decomposition": [
      {
        "form": "im",
        "lemma": "in-（向内，p 前同化为 im-）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "折进里面"
      },
      {
        "form": "plic",
        "lemma": "plico / plicatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "折叠·层叠",
        "stemVariant": "perfect"
      },
      {
        "form": "it",
        "lemma": "-itus（过去分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被折进里面的状态"
      }
    ],
    "morphemeGloss": "im-(in- 向内，p 前同化) + plic-(implicō「to infold, involve, entangle」的过去分词 implic-) + -it(-itus 过去分词形容词)：被折进里面、包在里层的 → 没有明说但折在话里的 → 含蓄的、暗示的；折在里面、构成前提的 → 内含的、无疑问的",
    "mnemonic": "朋友说“你看着办吧”，语气里那层没挑明的意思要你自己从话缝里 pleat 出来——被 im(折进) 话里的那层，就是 implicit",
    "examples": [
      {
        "en": "There was an implicit promise in her letter that she would come back in the spring.",
        "zh": "她的信里含蓄地许诺了春天会回来。"
      }
    ],
    "collocations": [
      "implicit consent",
      "implicit assumption",
      "implicit in the contract"
    ],
    "synonyms": [
      "implied",
      "unstated",
      "tacit",
      "understood"
    ],
    "antonyms": [
      "explicit",
      "stated",
      "overt"
    ],
    "cognates": [
      "complicate",
      "duplicate",
      "replicate",
      "explicit"
    ],
    "irregularities": [
      "词源引文：implicit < 17 世纪早期法语 implicite < 拉丁 implicitus，implicō「to infold, involve, entangle」的过去分词——cache 原文明写 from la implicitus, past participle of la implico「to infold, involve, entangle」，see implicate。",
      "术语边界：implicit 修饰“没有明说但可推出的东西”（implicit consent / implicit assumption / implicit in the contract），核心是“折在里面、没摊开”，不是“复杂的”（complicated）；与 explicit 构成标准反义对（explicit instructions vs implicit promise），cache 在 explicit 词条的义项里已明写 ant implicit。",
      "形近辨析：implicit 与 implicate（动词“牵连、暗示”）同出 implicō，implicate 更偏“卷进麻烦”，implicit 是“含蓄的”；与 implication（名词“含义、影响”）也同源，教学按词性分层。",
      "词频注记：frequencyRank 5200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'implicit'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|frm|implicite}}, from {{uder|en|la|implicitus}}, past participle of {{m|la|implico||to infold, involve, entangle}}; see [[implicate]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/implicit",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "explicit",
    "surface": "explicit",
    "ipa": {
      "uk": "/ɪkˈsplɪs.ɪt/",
      "us": "/ɛk-/"
    },
    "pos": "adj",
    "rootIds": [
      "plic"
    ],
    "cefr": "B1",
    "frequencyRank": 2600,
    "difficulty": 1,
    "gloss": "明确的，清楚明白的；直言的，毫不隐晦的",
    "decomposition": [
      {
        "form": "ex",
        "lemma": "ex-（出、向外）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "摊开来向外"
      },
      {
        "form": "plic",
        "lemma": "plico / plicatus",
        "type": "root",
        "lang": "latin",
        "coreImage": "折叠·层叠",
        "stemVariant": "perfect"
      },
      {
        "form": "it",
        "lemma": "-itus（过去分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被摊开来的状态"
      }
    ],
    "morphemeGloss": "ex-(out、向外) + plic-(explicāre「to unfold, explain」的过去分词 explicitus/disentangled) + -it(-itus 过去分词形容词)：把折起来的东西摊开到外面 → 没有折痕、一眼看尽的 → 明确的、清楚明白的；把话摊到明面上 → 直言的、毫不隐晦的",
    "mnemonic": "说明书把每个螺丝的拧法都画成图、写上圈数，没有任何一笔藏在折页里——ex(摊出) + pleat(折) 全摊平了，就是 explicit",
    "examples": [
      {
        "en": "The contract gives explicit instructions about who pays for repairs after the first year.",
        "zh": "合同明确写明了一年之后由谁承担维修费用。"
      }
    ],
    "collocations": [
      "explicit instructions",
      "explicit consent",
      "explicitly stated"
    ],
    "synonyms": [
      "clear",
      "direct",
      "unambiguous",
      "express"
    ],
    "antonyms": [
      "implicit",
      "vague",
      "unstated"
    ],
    "cognates": [
      "complicate",
      "duplicate",
      "replicate",
      "implicit"
    ],
    "irregularities": [
      "root-teaching-required：explicit 是 plic/plicatus「折叠」根 B1 形容词入口——ex-(向外) + plic-(explicāre「to unfold」过去分词) + -it(-itus 形容词) 把“明确的”还原成“把折着的摊到外面”，学生由此抓住 plic- = 折、ex- = 摊出，再进 implicit(折进里面的→含蓄) 就构成标准反义对，pli- 家族“里外一折一摊”的意象一次讲透。",
      "词源引文：explicit < 17 世纪早期法语 explicite < 拉丁 explicitus「disentangled, easy」，explicātus 的变体——cache 原文明写 from la explicitus「disentangled, easy」, variant of la explicātus；其形容词义项还明写 ant implicit, implied, unexplicit。",
      "术语边界：explicit 修饰“被明说出来、不含糊的东西”（explicit instructions / explicit consent / explicitly stated），核心是“摊开了、有折痕也不藏”，不是“露骨的”（在内容审查语境 explicit 可指“露骨的”，那是次常用义，本卡取“明确的”主干）。",
      "同源辨析：explicit 与 implicate/implicit 是同一 plicō 的“出/进”两极——ex- 摊出即 explicit，in- 折进即 implicit；与 explicate（动词“详细解释”）同源，教学按“摊开”钩子统一。",
      "词频注记：frequencyRank 2600 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'explicit'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*pleḱ-}}\n{{bor+|en|fr|explicite|}}, from {{der|en|la|explicitus|t=disentangled, easy}}, variant of {{m|la|explicātus}}.\n\n====Adjective====\n{{en-adj}}\n\n# [[express#Verb|Expressed]]: [[state#Verb|stated]] rather than [[unstated]].\n#: {{ant|en|implicit|implied|unexplicit}}\n# Very [[specific]], [[clear]], or [[detail]]ed. {{defdate|from 1609}}\n#: {{syn|en|express|manifest|overt|Thesaurus:explicit}}\n#: {{ant|en|implicit|unexplicit|vague}}\n#: {{ux|en|I gave '''explicit''' instructions for him to stay here, but he followed me, anyway.}}\n#* {{quote-journal|en|date=January 1989|author={{w|Werner Winter (linguist)|Werner Winter}}|title=On a new claim concerning substratum influence upon Tocharian|journal={{w|Central Asiatic Journal}}|volume=33|number=1/2|page=127|publisher={{w|Harrassowitz Verlag }}|issn=0008-9192|url=https://www.jstor.org/stable/41927678|passage=If the task is indeed a difficult one, it may be worthwhile to attempt an '''explicit''' statement as to those aspects of the endeavor that appear to have the greatest importance for success or failure.}}\n# {{lb|en|euphemism}} Containing material (e.g. language or film footage) that might be deemed [[offensive]] or [[graphic]] through [[clear]] and [[direct]] expressions. {{defdate|from 1971}}\n#: {{syn|en|raunchy}}\n#: {{ant|en|circumspect}}\n#: {{ux|en|The film had several scenes including '''explicit''' language and sex.}}\n#* {{quote-video game|en|developer=w:BioWare|title=w:Mass Effect 3|genre=Science Fiction|location=Redwood City|publisher=Electronic Arts|year=2012|system=PC|scene=Cronos Station|oclc=962368035|text={{w|List_of_Mass_Effect_characters#Cerberus|Cerberus}} Scientist: I'm sorry, sir. None of {{w|Normandy_(Mass_Effect)|Normandy's}} surveillance feeds have been responding since Shepard went rogue.<br>Illusive Man: I want it back. Retry the remote lockdown protocols.<br>Cerberus Scientist: After our last attempt, {{w|List_of_Mass_Effect_characters#EDI|EDI}} flooded our server with seven zettabytes of '''explicit''' images. I think she was making a joke.}}\n\n=====Derived terms=====\n{{col3|en|explicitation|explicitize|explicitization|explicitly|explicitness|explicit modeling|explicit function|explicitally|explicitate|hyperexplicit|inexplicit|nonexplicit|overexplicit|semiexplicit|sexplicit\n}}\n\n=====Related terms=====\n{{col|en\n|explicate\n|explication\n|explicator\n}}\n\n=====Translations=====\n{{trans-top|very specific}}\n* Arabic: {{t+|ar|صريح|m}}\n* Belarusian: {{t+|be|яўны}}, {{t|be|выразны}}, {{t|be|дакладны}}, {{t+|be|ясны}}\n* Bulgarian: {{t+|bg|изричен}}\n* Catalan: {{t+|ca|explícit}}\n* Chinese:\n*: Mandarin: {{t+|cmn|精确|tr=jingque}}\n* Czech: {{t|cs|výslovný|m}}, {{t+|cs|explicitní}}\n* Danish: {{t|da|tydelig}}, {{t+|da|bestemt}}, {{t|da|udstrykkelig}}, {{t+|da|eksplicit}}\n* Dutch: {{t+|nl|expliciet}}, {{t+|nl|uitdrukkelijk}}\n* Esperanto: {{t-needed|eo}}\n* Finnish: {{t+|fi|täsmällinen}}, {{t+|fi|selkeä}}, {{t+|fi|eksplisiittinen}}\n* French: {{t+|fr|explicite}}\n* German: {{t+|de|eindeutig}}, {{t+|de|ausdrücklich}}, {{t+|de|deutlich}}, {{t+|de|explizit}}\n* Greek: {{t+|el|ρητός|m}}, {{t+|el|σαφής|m|f}}\n* Hungarian: {{t+|hu|explicit}}, {{t+|hu|világos}}, {{t+|hu|kifejezett}}, {{t+|hu|egyértelmű}}, {{t+|hu|nyílt}}, {{t+|hu|határozott}}\n* Ido: {{t+|io|explicita}}, {{t+|io|parenuncita}}\n* Italian: {{t+|it|specifico}}, {{t+|it|proprio}}\n* Japanese: {{t+|ja|明確|tr=meikaku}}, {{t+|ja|明白|tr=meihaku}}, {{t+|ja|明らか|tr=akiraka}}\n* Korean: {{t+|ko|명백(明白)하다}}, {{t+|ko|명확(明確)하다}}\n* Norwegian:\n*: Bokmål: {{t+|nb|eksplisitt}}\n*: Nynorsk: {{t|nn|eksplisitt}}\n* Persian: {{t+|fa|صریح|tr=sarih}}, {{t+|fa|واضح|tr=vâze}}\n* Polish: {{t+|pl|szczegółowy}}, {{t+|pl|jasny}}, {{t+|pl|wprost}}\n* Portuguese: {{t+|pt|explícito|m}}\n* Romanian: {{t+|ro|explicit}}, {{t+|ro|clar}}\n* Russian: {{t+|ru|я́вный}}, {{t+|ru|я́сный}}, {{t+|ru|чёткий}}\n* Spanish: {{t+|es|explícito}}\n* Swedish: {{t+|sv|uttrycklig}}, {{t+|sv|explicit}}\n* Tagalog: {{t|tl|lantad}}\n* Thai: {{t-needed|th}}\n* Vietnamese: {{t+|vi|rõ ràng}}\n{{trans-bottom}}\n\n{{trans-top|containing material that might be deemed offensive}}\n* Azerbaijani: {{t|az|açıq-saçıq}}\n* Catalan: {{t+|ca|explícit|m}}\n* Czech: {{t+|cs|explicitní}}, {{t+|cs|otevřený|m}}, {{t+|cs|vulgární}}\n* Dutch: {{t+|nl|expliciet}}\n* Esperanto: {{t|eo|maldeca}}\n* Finnish: {{t+|fi|sopimaton}}, {{t+|fi|epäsiveellinen}}\n* Hebrew: {{t+|he|בּוֹטֶה|m|tr=boté}}\n* Hungarian: {{t+|hu|szókimondó}}, {{t+|hu|nyers}}, {{t+|hu|kendőzetlen}}\n* Ido: {{t+|io|explicita}}\n* Italian: {{t+|it|esplicito}}\n* Japanese: {{t+|ja|どぎつい|tr=dogitsui}}, {{t+|ja|あからさま|tr=akarasama}}\n* Polish: {{t+|pl|wulgarny}}\n* Romanian: {{t+|ro|vulgar}}\n* Russian: {{t+|ru|открове́нный}}\n* Spanish: {{t+|es|vulgar}}, {{t+|es|explícito}}\n* Swedish: {{t+|sv|explicit}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/explicit",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "patient",
    "surface": "patient",
    "ipa": {
      "uk": "/ˈpeɪ̯ʃənt/",
      "us": "/ˈpɛjʃənt/"
    },
    "pos": "n",
    "rootIds": [
      "pati"
    ],
    "cefr": "A2",
    "frequencyRank": 900,
    "difficulty": 1,
    "gloss": "病人，患者；（护理）对象",
    "decomposition": [
      {
        "form": "pati",
        "lemma": "patior / passus",
        "type": "root",
        "lang": "latin",
        "coreImage": "受苦·隐忍",
        "stemVariant": "present"
      },
      {
        "form": "ent",
        "lemma": "-ēns（现在分词名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "正在承受的人"
      }
    ],
    "morphemeGloss": "pati-(patior「to suffer, endure」的现在分词词干 pati-) + -ent(-ēns 现在分词名词化)：正在承受痛苦的人 → 接受治疗、承受病痛的人 → 病人、患者",
    "mnemonic": "门诊叫号屏上你的号码亮了，护士推门喊“下一位”——那个坐进诊室、pati(受) 着不舒服等医生的人，就是 patient",
    "examples": [
      {
        "en": "The nurse asked the patient to describe exactly where the pain had started.",
        "zh": "护士请病人准确描述疼痛是从哪里开始的。"
      }
    ],
    "collocations": [
      "a hospital patient",
      "a patient with flu",
      "patient records"
    ],
    "synonyms": [
      "sufferer",
      "case",
      "invalid"
    ],
    "antonyms": [
      "doctor",
      "clinician"
    ],
    "cognates": [
      "patience",
      "compatible",
      "incompatible",
      "passion"
    ],
    "irregularities": [
      "root-teaching-required：patient 是 patior/passus「受苦·隐忍」根 A2 名词入口——pati-(承受) + -ent(-ēns 现在分词名词化) 把“病人”还原成“正在承受痛苦的人”，学生由此抓住 pati-/pass- = 承受，再进 patience(隐忍的品质) / compatible(一起受苦) / passion(所受之情) 就有共同抓手；patient 同时是该根最日常的锚点词。",
      "词源引文：patient < 中古英语 pacient < 古法语 patient < 拉丁 patiēns，patior「to suffer, endure」的现在分词——cache 原文明写 from la patiens, present participle of la patior「to suffer, endure」，并注明替代古英语 ġeþyldiġ。",
      "词性注记：台账 pos=n，取“病人、患者”名词义；patient 同形容词义“有耐心的”（be patient）是同形形容词，词源同为 patior 的现在分词，但词性不同。needs-review：A2 层 patient 的名词义与形容词义同等高频，若证据层判定本组应考形容词义，需回改台账 pos。",
      "词频注记：frequencyRank 900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'patient'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₁-}}\nFrom {{inh|en|enm|pacient}}, from {{der|en|frm|patient}}, from {{der|en|fro|pacient}}, from {{der|en|la|patiens}}, present participle of {{m|la|patior|t=to suffer, endure}}, from {{der|en|ine-pro|*peh₁-|t=to hate, hurt}}. Displaced native {{noncog|ang|ġeþyldiġ}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/patient",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "patience",
    "surface": "patience",
    "ipa": {
      "uk": "/ˈpeɪ̯.ʃəns/",
      "us": "/ˈpeɪ̯.ʃəns/"
    },
    "pos": "n",
    "rootIds": [
      "pati"
    ],
    "cefr": "B1",
    "frequencyRank": 2100,
    "difficulty": 1,
    "gloss": "耐心，忍耐力；（纸牌）单人纸牌戏",
    "decomposition": [
      {
        "form": "pati",
        "lemma": "patior / passus",
        "type": "root",
        "lang": "latin",
        "coreImage": "受苦·隐忍",
        "stemVariant": "present"
      },
      {
        "form": "ence",
        "lemma": "-entia（现在分词抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "隐忍的品质"
      }
    ],
    "morphemeGloss": "pati-(patior「suffer, experience, wait」现在分词词干) + -ence(-entia 抽象名词)：能够承受、能够等待的品质 → 耐心、忍耐力；靠耐心独自熬过的一局 → 单人纸牌戏",
    "mnemonic": "队伍排了四十分钟，你攥着号码牌没有插队也没有发火——那份 pati(受) 得住的定力，就是 patience",
    "examples": [
      {
        "en": "Teaching a toddler to tie his shoes takes far more patience than most people expect.",
        "zh": "教一个幼儿系鞋带，需要的耐心远比多数人想象的多。"
      }
    ],
    "collocations": [
      "have patience",
      "lose patience",
      "a game of patience"
    ],
    "synonyms": [
      "forbearance",
      "endurance",
      "tolerance",
      "fortitude"
    ],
    "antonyms": [
      "impatience",
      "haste"
    ],
    "cognates": [
      "patient",
      "compatible",
      "incompatible",
      "passion"
    ],
    "irregularities": [
      "root-teaching-required：patience 是 patior/passus「受苦·隐忍」根 B1 名词入口——pati-(承受、等待) + -ence(-entia 抽象名词) 把“耐心”还原成“能够承受与等待的品质”，学生由此抓住 pati- = 承受，再进 patient(正在承受的人) / compatible(一起承受) / passion(所受之情) 就有共同抓手。",
      "词源引文：patience < 中古英语 pacience < 古法语 pacience（现代法语 patience）< 拉丁 patientia「suffering; endurance, patience」< patiēns，patior「suffer, experience, wait」的现在分词——cache 原文明写 from la patientia「suffering; endurance, patience」, from la patiens, present active participle of la patior「suffer, experience, wait」。",
      "术语边界：patience 是“承受与等待的品质”，不是“宽容”（tolerance 容忍差异）或“坚毅”（perseverance 长期坚持）；词典另给“单人纸牌戏”义（a game of patience / solitaire），是同一“独自熬”的钩子，本台账 pos=n，两义同属名词。",
      "词频注记：frequencyRank 2100 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'patience'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*peh₁-}}\n{{ety|en|:inh|enm:pacience}}\n{{inh+|en|enm|pacience}}, from {{der|en|fro|pacience}} (modern {{cog|fr|patience}}), from {{der|en|la|patientia||suffering; endurance, patience}}, from {{m|la|patiens}}, present active participle of {{m|la|patior||suffer, experience, wait}}, ultimately from {{der|en|ine-pro|*peh₁-||to hurt}}. {{displaced|ang|ġeþyld}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/patience",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "compatible",
    "surface": "compatible",
    "ipa": {
      "uk": "/kəmˈpæt.ə.bəl/",
      "us": "/kəmˈpæt.ə.bəl/"
    },
    "pos": "adj",
    "rootIds": [
      "pati"
    ],
    "cefr": "B2",
    "frequencyRank": 4200,
    "difficulty": 2,
    "gloss": "兼容的；合得来的，协调的",
    "decomposition": [
      {
        "form": "com",
        "lemma": "com-/con-（一起、共同）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "一起承受"
      },
      {
        "form": "pat",
        "lemma": "patior / passus",
        "type": "root",
        "lang": "latin",
        "coreImage": "受苦·隐忍",
        "stemVariant": "present"
      },
      {
        "form": "ible",
        "lemma": "-ibilis（能够…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能够共处的"
      }
    ],
    "morphemeGloss": "com-(together 一起) + pat-(拉丁 patior「to suffer」，中世纪拉丁 compatior「to suffer with」) + -ible(-ibilis 能够…的)：能够一起承受、共处而不相斥的 → 兼容的；性格能合到一处的 → 合得来的、协调的",
    "mnemonic": "你把新买的充电器插进旧笔记本，指示灯亮了、风扇没叫——两件东西能 com(一起) pati(受) 得住同一电流，就是 compatible",
    "examples": [
      {
        "en": "The new filter is compatible with every kettle model the company has sold since 2015.",
        "zh": "这款新滤芯与该公司自 2015 年以来销售的每一种水壶型号都兼容。"
      }
    ],
    "collocations": [
      "compatible with",
      "mutually compatible",
      "a compatible partner"
    ],
    "synonyms": [
      "consistent",
      "congruent",
      "harmonious",
      "matching"
    ],
    "antonyms": [
      "incompatible",
      "conflicting"
    ],
    "cognates": [
      "patient",
      "patience",
      "incompatible",
      "passion"
    ],
    "irregularities": [
      "root-teaching-required：compatible 是 patior/passus「受苦·隐忍」根 B2 形容词入口——com-(together 一起) + pat-(patior 派生的 compatiō「to suffer with」) + -ible(-ibilis 能够…的) 把“兼容的、合得来的”还原成“能够一起承受、共处而不相斥”，学生由此抓住 pati- = 承受不只生成 patient/patience，还生成“共处”义的 compatible，再进 incompatible / passion 就有共同抓手。",
      "词源引文：compatible < 中古英语 compatible < 盎格鲁-诺曼语 compatible < 中世纪拉丁 compatibilis，见于 compatibile beneficium「a benefice which could be held together with another one」< 中世纪拉丁 compatiō「to suffer with」< 拉丁 com-「together」 + pati「to suffer」——cache 原文明写 from la com-「together」 + la pati「to suffer」, see passion。",
      "术语边界：compatible 修饰“能够共处、不相冲突的东西”（compatible with、mutually compatible），可以是设备接口（软件/硬件兼容），也可以是人或方案（合得来、协调）；核心是“能一起承受”，不是“相同的”（identical）——兼容允许差异，只要不相斥。",
      "needs-review：cache 引文明确 com-「together」 + pati「to suffer」 + -ibilis，decomposition 按此结构标注；但 selected.ts 台账 pos=adj 含前缀 com- 与 -ible（本组其余词多为词干+词尾的紧结构），若证据层要求本组只收纯词干拆解，需在台账或 note 层统一口径。",
      "词频注记：frequencyRank 4200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'compatible'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{inh+|en|enm|compatible}}, fron {{der|en|xno|compatible}}, from {{der|en|la-med|compatibilis||in ''compatibile beneficium'', a benefice which could be held together with another one}}, from {{der|en|la-lat|compator||to suffer with}}, from {{m|la|com-||together}} + {{m|la|pati||to suffer}}; see [[passion]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/compatible",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "incompatible",
    "surface": "incompatible",
    "ipa": {
      "uk": "/ˌɪŋkəmˈpætɪbəl/",
      "us": "/ˌɪnkəmˈpætɪbəl/"
    },
    "pos": "adj",
    "rootIds": [
      "pati"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 2,
    "gloss": "不兼容的；合不来的，矛盾的",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-（否定，不）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "不能共处"
      },
      {
        "form": "com",
        "lemma": "patior / passus",
        "type": "root",
        "lang": "latin",
        "coreImage": "受苦·隐忍",
        "stemVariant": "present"
      },
      {
        "form": "ible",
        "lemma": "-ibilis（能够…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "能够共处的"
      }
    ],
    "morphemeGloss": "in-(not 否定) + com-(together 一起；词干 com- 在 incompatible 中承接 compatibilis 的 com- + pat-) + pat-(patior「to suffer」经 compatibilis) + -ible(-ibilis 能够…的)：不能一起承受、不能共处的 → 不兼容的；性格或方案相斥的 → 合不来的、矛盾的",
    "mnemonic": "你把欧标插头硬塞进英标插座，火花一闪、跳闸了——两件东西 in(不能) com(一起) pati(受) 住同一电路，就是 incompatible",
    "examples": [
      {
        "en": "The update is incompatible with older tablets, so users must buy a new charger.",
        "zh": "这次系统更新与较旧的平板电脑不兼容，用户必须另买充电器。"
      }
    ],
    "collocations": [
      "incompatible with",
      "mutually incompatible",
      "an incompatible combination"
    ],
    "synonyms": [
      "conflicting",
      "inconsistent",
      "clashing",
      "irreconcilable"
    ],
    "antonyms": [
      "compatible",
      "consistent"
    ],
    "cognates": [
      "patient",
      "patience",
      "compatible",
      "passion"
    ],
    "irregularities": [
      "root-teaching-required：incompatible 是 patior/passus「受苦·隐忍」根 B2 形容词入口——in-(否定) + com-(一起) + pat-(承受) + -ible(能够…的) 把“不兼容的、合不来的”还原成“不能一起承受、共处即相斥”，与 compatible 构成标准反义对，学生由此抓住 pati- 家族“共处”义的两极，再进 patient / patience / passion 就有共同抓手。",
      "词源引文：incompatible 借自法语 incompatible——cache 引文仅给借用链（{{ety|en|:bor|fr:incompatible}}），未展开拉丁层。needs-review：com-/pat-/ible 的词素划分依据同根 compatible 的 cache 引文（com-「together」 + pati「to suffer」 + -ibilis），证据层需比对 in- 否定 + compatibilis 的完整链后再签署。",
      "术语边界：incompatible 与 compatible 构成标准反义对，同样覆盖设备（incompatible with older tablets）与人际/方案（mutually incompatible）两层；不是“不相同的”（different），而是“共处会相斥”。",
      "词干注记：incompatible 的词干承自 compatible 的整段（in- + compatibilis），故拆解 root form 取 com、再以 pat- 补出 patior 的位置；若证据层判定应整体回指 compatibilis，需在 lemma 层调整，当前按任务书 pati→pati-/pass- 词干分流标注。needs-review。",
      "词频注记：frequencyRank 7000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'incompatible'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|fr:incompatible|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/incompatible",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "passion",
    "surface": "passion",
    "ipa": {
      "uk": "/ˈpæʃən/",
      "us": "/ˈpæʃən/"
    },
    "pos": "n",
    "rootIds": [
      "pati"
    ],
    "cefr": "B1",
    "frequencyRank": 2000,
    "difficulty": 1,
    "gloss": "激情，强烈的情感；酷爱；（宗教）受难",
    "decomposition": [
      {
        "form": "pass",
        "lemma": "patior / passus",
        "type": "root",
        "lang": "latin",
        "coreImage": "受苦·隐忍",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-iō（动作·状态名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "所承受的状态"
      }
    ],
    "morphemeGloss": "pass-(拉丁 passiō「suffering」，patior 的完成被动分词 passus「suffered」的名词化) + -ion(-iō 动作·状态名词)：所承受的那种东西 → 强烈到像受苦一样的情感 → 激情、强烈的情感；使人倾尽全力的所受 → 酷爱；基督所受之苦 → 受难",
    "mnemonic": "演唱会开场灯光一暗，全场同时尖叫——那种把人整个卷进去、像被击中一样的强烈情绪，就是 pass(受) + ion(的状态) 拼出的 passion",
    "examples": [
      {
        "en": "Her passion for old maps turned a spare-room shelf into a small private archive.",
        "zh": "她对古地图的酷爱，把一间空房的书架变成了小型私人档案馆。"
      }
    ],
    "collocations": [
      "a passion for",
      "passionate debate",
      "the Passion of Christ"
    ],
    "synonyms": [
      "ardour",
      "zeal",
      "fervour",
      "enthusiasm"
    ],
    "antonyms": [
      "indifference",
      "apathy"
    ],
    "cognates": [
      "patient",
      "patience",
      "compatible",
      "incompatible"
    ],
    "irregularities": [
      "root-teaching-required：passion 是 patior/passus「受苦·隐忍」根 B1 名词入口，台账 origin=claude-fallback——pass-(patior 的完成被动分词 passus「suffered」名词化 passiō) + -ion(-iō 名词尾) 把“激情”还原成“强烈到像受苦一样的情感”，学生由此抓住 pati-/pass- 的变形（pati- → pass-），再进 patient / patience / compatible 就能识别同一根的两套词干；FALLBACK_ROOTS 已登记理由（池内 patient/patience/compatible/incompatible 4 词入选，第 5 词依 originForm 补 passion，读音+词源审计 PASS）。",
      "词源引文：passion < 中古英语 passioun < 古法语 passion < 拉丁 passiō「suffering」，patior 的完成被动分词 passus「suffered」的动作名词，patior「to suffer」——cache 原文明写 from la passio「suffering」, noun of action from perfect passive participle la passus「suffered」, from deponent verb la patior「to suffer」，并注明替代古英语 fēond 相关词。",
      "术语边界：passion 三义（激情、酷爱、受难）都是“所承受的那种强烈的东西”；本台账 pos=n，取“激情、强烈的情感；酷爱”主干，“受难”（the Passion of Christ）是宗教语境义，教学按“受苦 → 激情”的语义漂移钩子统一，勿与 patient（病人）的“受苦”义混为一谈——patient 是名词的人，passion 是名词的情。",
      "词频注记：frequencyRank 2000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'passion'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|id=desire|:inh|enm:passioun<id:suffering>|tree=1}}\n{{root|en|ine-pro|*peh₁-}}\nFrom {{inh|en|enm|passioun}}, {{m|enm|passion}}, from {{der|en|fro|passion}} (and in part from {{inh|en|ang|passion}}), from {{der|en|la|passio||suffering}}, noun of action from perfect passive participle {{m|la|passus||suffered}}, from [[deponent]] verb {{m|la|patior||to suffer}}, from {{der|en|ine-pro|*peh₁-||to hurt}}, see also {{cog|ang|fēond||devil, enemy}}, {{cog|got|𐍆𐌰𐌹𐌰𐌽||to blame}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/passion",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "electrolyte",
    "surface": "electrolyte",
    "ipa": {
      "uk": "/ɪˈlɛk.tɹəˌlaɪt/",
      "us": "/ɪˈlɛk.tɹəˌlaɪt/"
    },
    "pos": "n",
    "rootIds": [
      "ly"
    ],
    "cefr": "C1",
    "frequencyRank": 11000,
    "difficulty": 2,
    "gloss": "电解质（溶于水能导电的物质）",
    "decomposition": [
      {
        "form": "electro",
        "lemma": "electro-（电的，electric 的构词前缀）",
        "type": "prefix",
        "lang": "other",
        "coreImage": "靠电起作用"
      },
      {
        "form": "lyt",
        "lemma": "λύω / λυτός / λυτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "溶解·松解",
        "stemVariant": "participle"
      },
      {
        "form": "e",
        "lemma": "-e（-lyte 阴性/中性名词词干尾，电解质物质名词）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "被溶解出的东西"
      }
    ],
    "morphemeGloss": "electro-(electric「电的」构词前缀) + lyt-(λύω「to loosen, dissolve」的分词词干 λυτ-，经 electrolysis「电解」) + -e(-lyte 名词尾)：在电流作用下被 lyse(分解) 出来的那种东西 → 电解质：溶于水后能离解出带电离子、因而导电的物质",
    "mnemonic": "马拉松选手跑到终点瘫在躺椅上，队医递来一瓶运动饮料：“补电解质”——那群在水里 lyse(解离) 成离子、能 carry(导) 电的小家伙，就是 electro(电) + lyt(解)",
    "examples": [
      {
        "en": "After the long race the coach handed out drinks rich in electrolytes to prevent cramps.",
        "zh": "长跑结束后，教练分发富含电解质的饮料，以防抽筋。"
      }
    ],
    "collocations": [
      "an electrolyte solution",
      "replace lost electrolytes",
      "electrolyte balance"
    ],
    "synonyms": [
      "ion carrier",
      "conducting salt"
    ],
    "cognates": [
      "analysis",
      "catalyst",
      "paralysis",
      "hydrolysis"
    ],
    "irregularities": [
      "root-teaching-required：electrolyte 是 λύω「溶解·松解」根 C1 名词入口——electro-(电) + lyt-(λύω 分词词干，经 electrolysis) + -e(-lyte 名词尾) 把“电解质”还原成“在电流下被分解出的导电物质”，学生由此抓住 lyt- = 解、lyse 的意象，再进 analysis(彻底解开) / paralysis(解到一边→瘫) / hydrolysis(水解) / catalyst(促使解开) 就有共同抓手；本词是证据前审换入的池内词（顶替变体拼写页 analyse）。",
      "词源引文：electrolyte < electro- + -lyte，源自 electrolysis，1834 年造词——cache 原文明写 From affix electro- -lyte, from en electrolysis, coined 1834。",
      "术语边界：electrolyte 指“溶于水能离解出离子、从而导电的物质”（盐、酸、碱及其溶液中的离子），不是“电池”（battery）或“电流”（current）；日常“运动饮料补充电解质”是它最常见的科普语境，核心是“被 lyse 成带电离子”。",
      "needs-review：cache 词级引文只给 electro- + -lyte < electrolysis，未展开 -lyte 的希腊 λυτός/λύω 词源；λύω/λυτός/λυτικός 的根侧证据来自 roots.sample 冻结 originForm（希腊语原文 Derivatives 段给出 λῠσ- / λῠτ- 词干），词级展开留证据层比对。",
      "词频注记：frequencyRank 11000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'electrolyte'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{affix|en|electro-|-lyte}}, from {{m|en|electrolysis}}. {{coin|en|Q8750|in=1834}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/electrolyte",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "analysis",
    "surface": "analysis",
    "ipa": {
      "uk": "/əˈnælɪsɪs/",
      "us": "/əˈnælɪsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "ly"
    ],
    "cefr": "B1",
    "frequencyRank": 800,
    "difficulty": 1,
    "gloss": "分析，解析；分析结果（复数 analyses）",
    "decomposition": [
      {
        "form": "ana",
        "lemma": "ἀνά-（完全、彻底地）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "彻底地"
      },
      {
        "form": "lys",
        "lemma": "λύω / λυτός / λυτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "溶解·松解",
        "stemVariant": "present"
      },
      {
        "form": "is",
        "lemma": "-ισις（-sis 抽象名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "解开的过程"
      }
    ],
    "morphemeGloss": "ana-(ἀνά thoroughly 完全地) + lys-(λύω to loosen 松开) + -is(-ισις 过程名词)：把缠成一团的东西彻底 lyse(解开) 的过程 → 把整体拆成部分来查看 → 分析、解析；拆解出来的结果 → 分析结果",
    "mnemonic": "你把一封语焉不详的邮件逐句拆开：谁说的、对谁说、省了哪半句——ana(彻底) + lyse(解) 把它一段段解开，就是 analysis",
    "examples": [
      {
        "en": "The analysis of the survey responses revealed three clear patterns the team had missed.",
        "zh": "对问卷回复的分析揭示出团队此前忽略的三个清晰规律。"
      }
    ],
    "collocations": [
      "data analysis",
      "in-depth analysis",
      "a cost-benefit analysis"
    ],
    "synonyms": [
      "examination",
      "breakdown",
      "study",
      "interpretation"
    ],
    "antonyms": [
      "synthesis",
      "intuition"
    ],
    "cognates": [
      "electrolyte",
      "catalyst",
      "paralysis",
      "hydrolysis"
    ],
    "irregularities": [
      "root-teaching-required：analysis 是 λύω「溶解·松解」根 B1 名词入口——ana-(完全地) + lys-(λύω to loosen) + -is(-ισις 过程名词) 把“分析”还原成“把整体彻底解开”，学生由此抓住 lys- = 解，再进 catalyst(促使解开) / paralysis(解到一边) / hydrolysis(水解) / electrolyte(电解质) 就有共同抓手；analysis 同时是该根最日常的锚点词。",
      "词源引文：analysis < 中世纪拉丁 analysis < 希腊 ἀνάλυσις，ἀναλύω「to unravel, investigate」< ἀνά-「thoroughly」 + λύω「to loosen」——cache 原文明写 from grc ἀναλύω「to unravel, investigate」, from ἀνά-「thoroughly」 + λύω「to loosen」。",
      "术语边界：analysis 是“把整体拆成部分来检查”的过程或结果（data analysis / in-depth analysis / a cost-benefit analysis），反义是 synthesis(综合)，不是“summary(总结)”；复数 analyses 是希腊 -ισις 的复数变形，教学常作扩展钩子。",
      "词频注记：frequencyRank 800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'analysis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la-med:analysis|tree=1}}\nFrom {{der|en|la-med|analysis}}, from {{der|en|grc|ἀνάλυσις}}, from {{m|grc|ἀναλύω|t=to unravel, investigate}}, from {{m|grc|ἀνα-|t=thoroughly}} + {{m|grc|λύω|t=to loosen}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/analysis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "catalyst",
    "surface": "catalyst",
    "ipa": {
      "uk": "/ˈkæt.ɪ.lɪst/",
      "us": "/ˈkæt.ə.lɪst/"
    },
    "pos": "n",
    "rootIds": [
      "ly"
    ],
    "cefr": "B1",
    "frequencyRank": 3400,
    "difficulty": 1,
    "gloss": "催化剂；促成变化的人或因素",
    "decomposition": [
      {
        "form": "cata",
        "lemma": "κατά-（向下、完全地，催化语境作“促使”）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "促使、完全地"
      },
      {
        "form": "lys",
        "lemma": "λύω / λυτός / λυτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "溶解·松解",
        "stemVariant": "present"
      },
      {
        "form": "ist",
        "lemma": "-ist（…的人或物名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "促使解开的东西"
      }
    ],
    "morphemeGloss": "cata-(κατά 促使、完全地；catalysis「催化」的前缀) + lys-(λύω 松开、分解) + -ist(-ist 名词尾，经 catalysis + -ist)：促使反应被 lyse(解开、进行) 的那种东西 → 催化剂；比喻义：促使事情发生转变的推手 → 促成变化的人或因素",
    "mnemonic": "老师把一支粉笔掰成两段，全班瞬间安静下来开始复习——那个“一触即发”的小动作把复习这件事 catalyse(催化) 了，做这件事的 catalyst 就是你同桌",
    "examples": [
      {
        "en": "The new manager proved to be a catalyst for change, and within a year every team had redesigned its workflow.",
        "zh": "这位新任经理成了变革的催化剂，不到一年，每个团队都重新设计了工作流程。"
      }
    ],
    "collocations": [
      "act as a catalyst",
      "a catalyst for change",
      "chemical catalyst"
    ],
    "synonyms": [
      "trigger",
      "stimulus",
      "spark",
      "impetus"
    ],
    "cognates": [
      "electrolyte",
      "analysis",
      "paralysis",
      "hydrolysis"
    ],
    "irregularities": [
      "root-teaching-required：catalyst 是 λύω「溶解·松解」根 B1 名词入口——cata-(促使) + lys-(λύω 松开、分解) + -ist(-ist 名词尾，经 catalysis「催化」) 把“催化剂”还原成“促使反应被解开的推手”，学生由此抓住 lys- 不只出现在 analysis(彻底解开)，还生成 catalysis(催化) / catalyst(催化剂) 这一对科学高频词，再进 paralysis / hydrolysis / electrolyte 就有共同抓手。",
      "词源引文：catalyst = catalysis + -ist（cache 词级引文为模板引文 {{ety|en|:af|catalysis|-ist|text=+}}，未展开 catalysis 的希腊词源）——与希腊 κατάλυσις「分解」的关联属根侧证据（λύω/λυτός/λυτικός 冻结 originForm），needs-review：词级 catalysis 的 κατά- + λύω 展开留证据层比对。",
      "术语边界：catalyst 有化学本义（chemical catalyst 改变反应速率而自身不被消耗）与比喻义（a catalyst for change 促使变化的人或因素），两层都共用“促使 lyse、推动事情发生”的钩子；与 catalytic(形容词“催化的”)、catalysis(名词“催化”)同根，教学按“促使解开”统一。",
      "词频注记：frequencyRank 3400 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'catalyst'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|catalysis|-ist|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/catalyst",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "paralysis",
    "surface": "paralysis",
    "ipa": {
      "uk": "/pəˈɹæləsəs/",
      "us": "/pəˈɹæləsəs/"
    },
    "pos": "n",
    "rootIds": [
      "ly"
    ],
    "cefr": "B1",
    "frequencyRank": 5000,
    "difficulty": 2,
    "gloss": "瘫痪，麻痹；（喻）无力，停顿",
    "decomposition": [
      {
        "form": "para",
        "lemma": "παρά-（在一侧、偏离，παραλύω「disable on one side」的前缀）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "偏向一侧地"
      },
      {
        "form": "lys",
        "lemma": "λύω / λυτός / λυτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "溶解·松解",
        "stemVariant": "present"
      },
      {
        "form": "is",
        "lemma": "-ισις（-sis 过程名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "松解的过程"
      }
    ],
    "morphemeGloss": "para-(παρά to the side of、在一侧) + lys-(λύω to loosen、松解) + -is(-ισις 过程名词；παραλύω「to disable on one side」)：神经被 lyse(松掉) 到一侧、信号传不过去的状态 → 瘫痪、麻痹；比喻义：行动或决策被“松”到动不了 → 无力，停顿",
    "mnemonic": "暴雪封路，整座城市的通勤瞬间 paralysis(瘫) 了——信号像被 para(偏) + lyse(松) 掉的电线，动不了也传不出去",
    "examples": [
      {
        "en": "The strike caused a paralysis of public transport that stranded thousands of commuters.",
        "zh": "罢工造成公共交通瘫痪，数千名通勤者被困在路上。"
      }
    ],
    "collocations": [
      "facial paralysis",
      "economic paralysis",
      "a paralysis of decision-making"
    ],
    "synonyms": [
      "immobility",
      "stupor",
      "gridlock",
      "shutdown"
    ],
    "antonyms": [
      "mobility",
      "movement"
    ],
    "cognates": [
      "electrolyte",
      "analysis",
      "catalyst",
      "hydrolysis"
    ],
    "irregularities": [
      "root-teaching-required：paralysis 是 λύω「溶解·松解」根 B1 名词入口——para-(在一侧) + lys-(λύω 松解) + -is(-ισις 过程名词) 把“瘫痪、麻痹”还原成“信号/功能被松到动不了”，学生由此抓住 lys- = 解，再进 analysis(彻底解开) / catalyst(促使解开) / hydrolysis(水解) / electrolyte(电解质) 就有共同抓手；paralysis 同时是该根的医学锚点词。",
      "词源引文：paralysis 借自拉丁 paralysis < 希腊 παράλυσις「palsy」，παραλύω「to disable on one side」——cache 原文明写 from grc παράλυσις「palsy」, from παραλύω「to disable on one side」，surf para- -lysis，并注明 doublet of palsy。",
      "术语边界：paralysis 本义是“神经受损导致的瘫痪、麻痹”（facial paralysis 面瘫），比喻义是“系统或决策的彻底停摆”（economic paralysis / a paralysis of decision-making）；不是“昏迷”（coma）或“乏力”（weakness），核心是“信号/功能被 lyse 到动不了”。与 palsy 是 doublet（cache 已注明），教学可作“paralysis = palsy 的学术同源词”钩子。",
      "needs-review：cache 词级引文给出 παραλύω 的整体义“disable on one side”，但 para-「在一侧」与 -lysis「松解」的词素划分是结构标注，证据层需比对希腊语原文后再签署。",
      "词频注记：frequencyRank 5000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'paralysis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la|paralysis}}, from {{der|en|grc|παράλυσις||palsy}}, from {{m|grc|παραλύω||to disable on one side}}. {{surf|en|para-|-lysis}}. {{doublet|en|palsy}}.\n{{root|en|ine-pro|*preh₂-}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/paralysis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hydrolysis",
    "surface": "hydrolysis",
    "ipa": {
      "uk": "/haɪˈdɹɒlɪsɪs/",
      "us": "/haɪˈdɹɑləsəs/"
    },
    "pos": "n",
    "rootIds": [
      "ly"
    ],
    "cefr": "C2",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "水解（化合物与水反应而分解的化学过程）",
    "decomposition": [
      {
        "form": "hydro",
        "lemma": "ὕδωρ / ὑδρο-（水）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "靠水"
      },
      {
        "form": "lys",
        "lemma": "λύω / λυτός / λυτικός",
        "type": "root",
        "lang": "greek",
        "coreImage": "溶解·松解",
        "stemVariant": "present"
      },
      {
        "form": "is",
        "lemma": "-ισις（-sis 过程名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "分解的过程"
      }
    ],
    "morphemeGloss": "hydro-(ὕδωρ「water」水) + lys-(λύω to loosen 松开、分解) + -is(-ισις 过程名词)：靠水把化合物 lyse(拆开) 的过程 → 水解：大分子在水参与下分解成小分子的化学反应",
    "mnemonic": "把一块方糖丢进水里搅一搅，糖的甜味就散到每一滴水里——水把糖分子 hydro(水) + lyse(拆) 开了，这个过程就是 hydrolysis",
    "examples": [
      {
        "en": "In the lab, students measured how quickly starch undergoes hydrolysis when heated with dilute acid.",
        "zh": "实验课上，学生们测量了淀粉在稀酸中加热时发生水解的速度。"
      }
    ],
    "collocations": [
      "acid hydrolysis",
      "enzymatic hydrolysis",
      "undergo hydrolysis"
    ],
    "synonyms": [
      "water splitting",
      "aqueous decomposition"
    ],
    "cognates": [
      "electrolyte",
      "analysis",
      "catalyst",
      "paralysis"
    ],
    "irregularities": [
      "root-teaching-required：hydrolysis 是 λύω「溶解·松解」根 C2 科技术语入口——hydro-(水) + lys-(λύω 松开、分解) + -is(-ισις 过程名词) 把“水解”还原成“靠水把分子拆开”，学生由此抓住 lys- = 解这一科学构词主力，再进 analysis(彻底解开) / paralysis(解到一侧) / electrolyte(电解质) 就能读出 ly- 家族的技术词，C2 术语靠词根即可拆解，无需死记。",
      "词源引文：hydrolysis = hydro- + -lysis（cache 词级引文为模板引文 {{ety|en|id=chemical process|:af|hydro-|-lysis|text=+}}，未展开 -lysis 的希腊词源）——hydro-「水」与 -lysis「λύω 松解」的根侧证据来自 roots.sample 冻结 originForm 与希腊语原文 Derivatives 段（λῠσ- / λῠτ- 词干），needs-review：词级 -lysis 的 λύω 展开留证据层比对。",
      "术语边界：hydrolysis 特指“有水参与的分解反应”，区别于 pyrolysis(热解，靠热) 与 electrolysis(电解，靠电)——三者共享 -lysis「分解」，前缀决定“靠什么解”；教学按 hydro-「水」+ lyse「拆」的钩子，一次带出 ly- 家族的“解”族谱。",
      "词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydrolysis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|id=chemical process|:af|hydro-|-lysis|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/hydrolysis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-tenant",
    "type": "meaning-mcq",
    "wordIds": [
      "tenant"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tenant",
    "options": [
      "维护，保养；维持，赡养费",
      "房客，租户；（法律）承租人",
      "（观点、立场）站得住脚的；可守住的",
      "信条，教义，宗旨"
    ],
    "optionWordIds": [
      "maintenance",
      "tenant",
      "tenable",
      "tenet"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-tenant",
    "type": "spell",
    "wordIds": [
      "tenant"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "房客，租户；（法律）承租人",
    "rootHint": "ten = 握住·守住",
    "accepted": [
      "tenant"
    ]
  },
  {
    "id": "cloze-ten-tenant",
    "type": "cloze",
    "wordIds": [
      "tenant"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before the ______ moved out, she left the keys and a forwarding address with the agent.",
    "requiredPos": "n",
    "correctWordId": "tenant",
    "options": [
      "tenacious",
      "tenable",
      "tenant",
      "superjacent"
    ]
  },
  {
    "id": "mcq-tenable",
    "type": "meaning-mcq",
    "wordIds": [
      "tenable"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tenable",
    "options": [
      "维护，保养；维持，赡养费",
      "（观点、立场）站得住脚的；可守住的",
      "顽强的，坚韧的；紧握不放的",
      "信条，教义，宗旨"
    ],
    "optionWordIds": [
      "maintenance",
      "tenable",
      "tenacious",
      "tenet"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-tenable",
    "type": "spell",
    "wordIds": [
      "tenable"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（观点、立场）站得住脚的；可守住的",
    "rootHint": "ten = 握住·守住",
    "accepted": [
      "tenable"
    ]
  },
  {
    "id": "cloze-ten-tenable",
    "type": "cloze",
    "wordIds": [
      "tenable"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Once the survey showed the foundation was sinking, the argument for keeping the old hall became no longer ______.",
    "requiredPos": "adj",
    "correctWordId": "tenable",
    "options": [
      "maintenance",
      "tenable",
      "tenant",
      "tenet"
    ]
  },
  {
    "id": "mcq-tenet",
    "type": "meaning-mcq",
    "wordIds": [
      "tenet"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tenet",
    "options": [
      "维护，保养；维持，赡养费",
      "（观点、立场）站得住脚的；可守住的",
      "信条，教义，宗旨",
      "顽强的，坚韧的；紧握不放的"
    ],
    "optionWordIds": [
      "maintenance",
      "tenable",
      "tenet",
      "tenacious"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-tenet",
    "type": "spell",
    "wordIds": [
      "tenet"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "信条，教义，宗旨",
    "rootHint": "ten = 握住·守住",
    "accepted": [
      "tenet"
    ]
  },
  {
    "id": "cloze-ten-tenet",
    "type": "cloze",
    "wordIds": [
      "tenet"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The club's founding ______ is that every member must serve on at least one committee each year.",
    "requiredPos": "n",
    "correctWordId": "tenet",
    "options": [
      "assimilate",
      "tenet",
      "tenable",
      "tenacious"
    ]
  },
  {
    "id": "mcq-tenacious",
    "type": "meaning-mcq",
    "wordIds": [
      "tenacious"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tenacious",
    "options": [
      "信条，教义，宗旨",
      "（观点、立场）站得住脚的；可守住的",
      "房客，租户；（法律）承租人",
      "顽强的，坚韧的；紧握不放的"
    ],
    "optionWordIds": [
      "tenet",
      "tenable",
      "tenant",
      "tenacious"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-tenacious",
    "type": "spell",
    "wordIds": [
      "tenacious"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "顽强的，坚韧的；紧握不放的",
    "rootHint": "ten = 握住·守住",
    "accepted": [
      "tenacious"
    ]
  },
  {
    "id": "cloze-ten-tenacious",
    "type": "cloze",
    "wordIds": [
      "tenacious"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The defender was so ______ in the tackle that the striker never reached the edge of the box.",
    "requiredPos": "adj",
    "correctWordId": "tenacious",
    "options": [
      "maintenance",
      "tenet",
      "tenacious",
      "tenant"
    ]
  },
  {
    "id": "mcq-maintenance",
    "type": "meaning-mcq",
    "wordIds": [
      "maintenance"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "maintenance",
    "options": [
      "维护，保养；维持，赡养费",
      "房客，租户；（法律）承租人",
      "信条，教义，宗旨",
      "顽强的，坚韧的；紧握不放的"
    ],
    "optionWordIds": [
      "maintenance",
      "tenant",
      "tenet",
      "tenacious"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-maintenance",
    "type": "spell",
    "wordIds": [
      "maintenance"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "维护，保养；维持，赡养费",
    "rootHint": "ten = 握住·守住",
    "accepted": [
      "maintenance"
    ]
  },
  {
    "id": "cloze-ten-maintenance",
    "type": "cloze",
    "wordIds": [
      "maintenance"
    ],
    "rootIds": [
      "ten"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ferry was taken out of service for three weeks of engine ______ before the summer season began.",
    "requiredPos": "n",
    "correctWordId": "maintenance",
    "options": [
      "tenable",
      "accresce",
      "maintenance",
      "tenacious"
    ]
  },
  {
    "id": "mm-ten",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ten"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ten' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ten",
    "options": [
      "站立·立定",
      "漂泊·迷途",
      "握住·守住",
      "知道"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-moderate",
    "type": "meaning-mcq",
    "wordIds": [
      "moderate"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "moderate",
    "options": [
      "适度的，中等的；温和的",
      "谦虚的，谦逊的；不太大的，适度的",
      "修改，更改；修饰，限定",
      "容纳，为…提供住处；适应，迁就；调解"
    ],
    "optionWordIds": [
      "moderate",
      "modest",
      "modify",
      "accommodate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-moderate",
    "type": "spell",
    "wordIds": [
      "moderate"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "适度的，中等的；温和的",
    "rootHint": "mod = 尺度·分寸",
    "accepted": [
      "moderate"
    ]
  },
  {
    "id": "cloze-mod-moderate",
    "type": "cloze",
    "wordIds": [
      "moderate"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The forecast promises ______ winds tomorrow, so the ferry service should run as usual.",
    "requiredPos": "adj",
    "correctWordId": "moderate",
    "options": [
      "moderate",
      "modicum",
      "accommodate",
      "modify"
    ]
  },
  {
    "id": "mcq-modest",
    "type": "meaning-mcq",
    "wordIds": [
      "modest"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "modest",
    "options": [
      "谦虚的，谦逊的；不太大的，适度的",
      "容纳，为…提供住处；适应，迁就；调解",
      "修改，更改；修饰，限定",
      "少量，一点点（常接 of）"
    ],
    "optionWordIds": [
      "modest",
      "accommodate",
      "modify",
      "modicum"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-modest",
    "type": "spell",
    "wordIds": [
      "modest"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "谦虚的，谦逊的；不太大的，适度的",
    "rootHint": "mod = 尺度·分寸",
    "accepted": [
      "modest"
    ]
  },
  {
    "id": "cloze-mod-modest",
    "type": "cloze",
    "wordIds": [
      "modest"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Even after the price doubled, her ______ salary meant she still could not afford the deposit.",
    "requiredPos": "adj",
    "correctWordId": "modest",
    "options": [
      "modicum",
      "accommodate",
      "modest",
      "modify"
    ]
  },
  {
    "id": "mcq-modicum",
    "type": "meaning-mcq",
    "wordIds": [
      "modicum"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "modicum",
    "options": [
      "少量，一点点（常接 of）",
      "谦虚的，谦逊的；不太大的，适度的",
      "容纳，为…提供住处；适应，迁就；调解",
      "修改，更改；修饰，限定"
    ],
    "optionWordIds": [
      "modicum",
      "modest",
      "accommodate",
      "modify"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-modicum",
    "type": "spell",
    "wordIds": [
      "modicum"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "少量，一点点（常接 of）",
    "rootHint": "mod = 尺度·分寸",
    "accepted": [
      "modicum"
    ]
  },
  {
    "id": "cloze-mod-modicum",
    "type": "cloze",
    "wordIds": [
      "modicum"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The guide offered only a ______ of forbearance to tourists who kept asking the same question.",
    "requiredPos": "n",
    "correctWordId": "modicum",
    "options": [
      "modicum",
      "moderate",
      "modify",
      "modest"
    ]
  },
  {
    "id": "mcq-modify",
    "type": "meaning-mcq",
    "wordIds": [
      "modify"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "modify",
    "options": [
      "少量，一点点（常接 of）",
      "修改，更改；修饰，限定",
      "谦虚的，谦逊的；不太大的，适度的",
      "容纳，为…提供住处；适应，迁就；调解"
    ],
    "optionWordIds": [
      "modicum",
      "modify",
      "modest",
      "accommodate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-modify",
    "type": "spell",
    "wordIds": [
      "modify"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "修改，更改；修饰，限定",
    "rootHint": "mod = 尺度·分寸",
    "accepted": [
      "modify"
    ]
  },
  {
    "id": "cloze-mod-modify",
    "type": "cloze",
    "wordIds": [
      "modify"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The engineers will ______ the engine mounts to stop the vibration reaching the cabin.",
    "requiredPos": "v",
    "correctWordId": "modify",
    "options": [
      "modest",
      "moderate",
      "modicum",
      "modify"
    ]
  },
  {
    "id": "mcq-accommodate",
    "type": "meaning-mcq",
    "wordIds": [
      "accommodate"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "accommodate",
    "options": [
      "少量，一点点（常接 of）",
      "适度的，中等的；温和的",
      "容纳，为…提供住处；适应，迁就；调解",
      "谦虚的，谦逊的；不太大的，适度的"
    ],
    "optionWordIds": [
      "modicum",
      "moderate",
      "accommodate",
      "modest"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-accommodate",
    "type": "spell",
    "wordIds": [
      "accommodate"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "容纳，为…提供住处；适应，迁就；调解",
    "rootHint": "mod = 尺度·分寸",
    "accepted": [
      "accommodate"
    ]
  },
  {
    "id": "cloze-mod-accommodate",
    "type": "cloze",
    "wordIds": [
      "accommodate"
    ],
    "rootIds": [
      "mod"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The school hall is large enough to ______ every family at the autumn concert.",
    "requiredPos": "v",
    "correctWordId": "accommodate",
    "options": [
      "moderate",
      "modest",
      "accommodate",
      "modicum"
    ]
  },
  {
    "id": "mm-mod",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "mod"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mod' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mod",
    "options": [
      "光亮·照明",
      "地点·场所",
      "尺度·分寸",
      "犬·忠犬"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-complicate",
    "type": "meaning-mcq",
    "wordIds": [
      "complicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "complicate",
    "options": [
      "使复杂化，使难办；使（疾病）恶化",
      "含蓄的，暗示的；内含的，无疑问的",
      "复制，复现；重复（实验）",
      "复制，复写；重复（动作）"
    ],
    "optionWordIds": [
      "complicate",
      "implicit",
      "replicate",
      "duplicate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-complicate",
    "type": "spell",
    "wordIds": [
      "complicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使复杂化，使难办；使（疾病）恶化",
    "rootHint": "plic = 折叠·层叠",
    "accepted": [
      "complicate"
    ]
  },
  {
    "id": "cloze-plic-complicate",
    "type": "cloze",
    "wordIds": [
      "complicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The supplier's last-minute price change will only ______ an already fragile contract.",
    "requiredPos": "v",
    "correctWordId": "complicate",
    "options": [
      "implicit",
      "complicate",
      "circumspect",
      "explicit"
    ]
  },
  {
    "id": "mcq-duplicate",
    "type": "meaning-mcq",
    "wordIds": [
      "duplicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "duplicate",
    "options": [
      "明确的，清楚明白的；直言的，毫不隐晦的",
      "复制，复写；重复（动作）",
      "使复杂化，使难办；使（疾病）恶化",
      "复制，复现；重复（实验）"
    ],
    "optionWordIds": [
      "explicit",
      "duplicate",
      "complicate",
      "replicate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-duplicate",
    "type": "spell",
    "wordIds": [
      "duplicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "复制，复写；重复（动作）",
    "rootHint": "plic = 折叠·层叠",
    "accepted": [
      "duplicate"
    ]
  },
  {
    "id": "cloze-plic-duplicate",
    "type": "cloze",
    "wordIds": [
      "duplicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Could you ______ this form once more? The second page went missing from the file.",
    "requiredPos": "v",
    "correctWordId": "duplicate",
    "options": [
      "explicit",
      "type",
      "duplicate",
      "implicit"
    ]
  },
  {
    "id": "mcq-replicate",
    "type": "meaning-mcq",
    "wordIds": [
      "replicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "replicate",
    "options": [
      "含蓄的，暗示的；内含的，无疑问的",
      "复制，复现；重复（实验）",
      "复制，复写；重复（动作）",
      "明确的，清楚明白的；直言的，毫不隐晦的"
    ],
    "optionWordIds": [
      "implicit",
      "replicate",
      "duplicate",
      "explicit"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-replicate",
    "type": "spell",
    "wordIds": [
      "replicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "复制，复现；重复（实验）",
    "rootHint": "plic = 折叠·层叠",
    "accepted": [
      "replicate"
    ]
  },
  {
    "id": "cloze-plic-replicate",
    "type": "cloze",
    "wordIds": [
      "replicate"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before publishing, the journal asked a second team to ______ the experiment.",
    "requiredPos": "v",
    "correctWordId": "replicate",
    "options": [
      "implicit",
      "replicate",
      "sporadic",
      "explicit"
    ]
  },
  {
    "id": "mcq-implicit",
    "type": "meaning-mcq",
    "wordIds": [
      "implicit"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "implicit",
    "options": [
      "使复杂化，使难办；使（疾病）恶化",
      "含蓄的，暗示的；内含的，无疑问的",
      "复制，复写；重复（动作）",
      "明确的，清楚明白的；直言的，毫不隐晦的"
    ],
    "optionWordIds": [
      "complicate",
      "implicit",
      "duplicate",
      "explicit"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-implicit",
    "type": "spell",
    "wordIds": [
      "implicit"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "含蓄的，暗示的；内含的，无疑问的",
    "rootHint": "plic = 折叠·层叠",
    "accepted": [
      "implicit"
    ]
  },
  {
    "id": "cloze-plic-implicit",
    "type": "cloze",
    "wordIds": [
      "implicit"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her email carried an ______ warning: anyone who missed the deadline would be removed from the list.",
    "requiredPos": "adj",
    "correctWordId": "implicit",
    "options": [
      "replicate",
      "complicate",
      "implicit",
      "duplicate"
    ]
  },
  {
    "id": "mcq-explicit",
    "type": "meaning-mcq",
    "wordIds": [
      "explicit"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "explicit",
    "options": [
      "复制，复现；重复（实验）",
      "明确的，清楚明白的；直言的，毫不隐晦的",
      "使复杂化，使难办；使（疾病）恶化",
      "复制，复写；重复（动作）"
    ],
    "optionWordIds": [
      "replicate",
      "explicit",
      "complicate",
      "duplicate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-explicit",
    "type": "spell",
    "wordIds": [
      "explicit"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "明确的，清楚明白的；直言的，毫不隐晦的",
    "rootHint": "plic = 折叠·层叠",
    "accepted": [
      "explicit"
    ]
  },
  {
    "id": "cloze-plic-explicit",
    "type": "cloze",
    "wordIds": [
      "explicit"
    ],
    "rootIds": [
      "plic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The safety card gives ______ rules about where children must sit during take-off.",
    "requiredPos": "adj",
    "correctWordId": "explicit",
    "options": [
      "complicate",
      "duplicate",
      "explicit",
      "replicate"
    ]
  },
  {
    "id": "mm-plic",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "plic"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'plic' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "plic",
    "options": [
      "折叠·层叠",
      "严寒·冰冻",
      "托付·下令",
      "重来·反复"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-patient",
    "type": "meaning-mcq",
    "wordIds": [
      "patient"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "patient",
    "options": [
      "不兼容的；合不来的，矛盾的",
      "激情，强烈的情感；酷爱；（宗教）受难",
      "兼容的；合得来的，协调的",
      "病人，患者；（护理）对象"
    ],
    "optionWordIds": [
      "incompatible",
      "passion",
      "compatible",
      "patient"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-patient",
    "type": "spell",
    "wordIds": [
      "patient"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "病人，患者；（护理）对象",
    "rootHint": "pati = 受苦·隐忍",
    "accepted": [
      "patient"
    ]
  },
  {
    "id": "cloze-pati-patient",
    "type": "cloze",
    "wordIds": [
      "patient"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ______ in room four needs a fresh dressing changed before the evening round.",
    "requiredPos": "n",
    "correctWordId": "patient",
    "options": [
      "patient",
      "merge",
      "compatible",
      "incompatible"
    ]
  },
  {
    "id": "mcq-patience",
    "type": "meaning-mcq",
    "wordIds": [
      "patience"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "patience",
    "options": [
      "激情，强烈的情感；酷爱；（宗教）受难",
      "兼容的；合得来的，协调的",
      "耐心，忍耐力；（纸牌）单人纸牌戏",
      "病人，患者；（护理）对象"
    ],
    "optionWordIds": [
      "passion",
      "compatible",
      "patience",
      "patient"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-patience",
    "type": "spell",
    "wordIds": [
      "patience"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "耐心，忍耐力；（纸牌）单人纸牌戏",
    "rootHint": "pati = 受苦·隐忍",
    "accepted": [
      "patience"
    ]
  },
  {
    "id": "cloze-pati-patience",
    "type": "cloze",
    "wordIds": [
      "patience"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Restoring the clock took months of ______ with springs no larger than a fingernail.",
    "requiredPos": "n",
    "correctWordId": "patience",
    "options": [
      "patience",
      "compatible",
      "obstruct",
      "incompatible"
    ]
  },
  {
    "id": "mcq-compatible",
    "type": "meaning-mcq",
    "wordIds": [
      "compatible"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "compatible",
    "options": [
      "激情，强烈的情感；酷爱；（宗教）受难",
      "不兼容的；合不来的，矛盾的",
      "耐心，忍耐力；（纸牌）单人纸牌戏",
      "兼容的；合得来的，协调的"
    ],
    "optionWordIds": [
      "passion",
      "incompatible",
      "patience",
      "compatible"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-compatible",
    "type": "spell",
    "wordIds": [
      "compatible"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "兼容的；合得来的，协调的",
    "rootHint": "pati = 受苦·隐忍",
    "accepted": [
      "compatible"
    ]
  },
  {
    "id": "cloze-pati-compatible",
    "type": "cloze",
    "wordIds": [
      "compatible"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Check that the replacement cartridge is ______ with your printer before you order it.",
    "requiredPos": "adj",
    "correctWordId": "compatible",
    "options": [
      "compatible",
      "patient",
      "passion",
      "patience"
    ]
  },
  {
    "id": "mcq-incompatible",
    "type": "meaning-mcq",
    "wordIds": [
      "incompatible"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "incompatible",
    "options": [
      "兼容的；合得来的，协调的",
      "病人，患者；（护理）对象",
      "激情，强烈的情感；酷爱；（宗教）受难",
      "不兼容的；合不来的，矛盾的"
    ],
    "optionWordIds": [
      "compatible",
      "patient",
      "passion",
      "incompatible"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-incompatible",
    "type": "spell",
    "wordIds": [
      "incompatible"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "不兼容的；合不来的，矛盾的",
    "rootHint": "pati = 受苦·隐忍",
    "accepted": [
      "incompatible"
    ]
  },
  {
    "id": "cloze-pati-incompatible",
    "type": "cloze",
    "wordIds": [
      "incompatible"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The old charger is ______ with the new port, so the shop ordered an adapter.",
    "requiredPos": "adj",
    "correctWordId": "incompatible",
    "options": [
      "patient",
      "patience",
      "passion",
      "incompatible"
    ]
  },
  {
    "id": "mcq-passion",
    "type": "meaning-mcq",
    "wordIds": [
      "passion"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "passion",
    "options": [
      "病人，患者；（护理）对象",
      "激情，强烈的情感；酷爱；（宗教）受难",
      "耐心，忍耐力；（纸牌）单人纸牌戏",
      "不兼容的；合不来的，矛盾的"
    ],
    "optionWordIds": [
      "patient",
      "passion",
      "patience",
      "incompatible"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-passion",
    "type": "spell",
    "wordIds": [
      "passion"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "激情，强烈的情感；酷爱；（宗教）受难",
    "rootHint": "pati = 受苦·隐忍",
    "accepted": [
      "passion"
    ]
  },
  {
    "id": "cloze-pati-passion",
    "type": "cloze",
    "wordIds": [
      "passion"
    ],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "He followed his ______ for restoring boats and spent every weekend in the harbour.",
    "requiredPos": "n",
    "correctWordId": "passion",
    "options": [
      "precise",
      "compatible",
      "incompatible",
      "passion"
    ]
  },
  {
    "id": "mm-pati",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "pati"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pati' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pati",
    "options": [
      "受苦·隐忍",
      "健谈",
      "搬运",
      "声音"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-electrolyte",
    "type": "meaning-mcq",
    "wordIds": [
      "electrolyte"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "electrolyte",
    "options": [
      "水解（化合物与水反应而分解的化学过程）",
      "瘫痪，麻痹；（喻）无力，停顿",
      "分析，解析；分析结果（复数 analyses）",
      "电解质（溶于水能导电的物质）"
    ],
    "optionWordIds": [
      "hydrolysis",
      "paralysis",
      "analysis",
      "electrolyte"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-electrolyte",
    "type": "spell",
    "wordIds": [
      "electrolyte"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "电解质（溶于水能导电的物质）",
    "rootHint": "ly = 溶解·松解",
    "accepted": [
      "electrolyte"
    ]
  },
  {
    "id": "cloze-ly-electrolyte",
    "type": "cloze",
    "wordIds": [
      "electrolyte"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The sports drink claims to replace the ______ lost through sweat during a hard workout.",
    "requiredPos": "n",
    "correctWordId": "electrolyte",
    "options": [
      "evident",
      "electrolyte",
      "collapse",
      "anonymous"
    ]
  },
  {
    "id": "mcq-analysis",
    "type": "meaning-mcq",
    "wordIds": [
      "analysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "analysis",
    "options": [
      "电解质（溶于水能导电的物质）",
      "分析，解析；分析结果（复数 analyses）",
      "水解（化合物与水反应而分解的化学过程）",
      "瘫痪，麻痹；（喻）无力，停顿"
    ],
    "optionWordIds": [
      "electrolyte",
      "analysis",
      "hydrolysis",
      "paralysis"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-analysis",
    "type": "spell",
    "wordIds": [
      "analysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "分析，解析；分析结果（复数 analyses）",
    "rootHint": "ly = 溶解·松解",
    "accepted": [
      "analysis"
    ]
  },
  {
    "id": "cloze-ly-analysis",
    "type": "cloze",
    "wordIds": [
      "analysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The accountant's ______ of last year's spending showed that travel costs had tripled.",
    "requiredPos": "n",
    "correctWordId": "analysis",
    "options": [
      "analysis",
      "lucid",
      "incognito",
      "subscribe"
    ]
  },
  {
    "id": "mcq-catalyst",
    "type": "meaning-mcq",
    "wordIds": [
      "catalyst"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "catalyst",
    "options": [
      "瘫痪，麻痹；（喻）无力，停顿",
      "催化剂；促成变化的人或因素",
      "电解质（溶于水能导电的物质）",
      "水解（化合物与水反应而分解的化学过程）"
    ],
    "optionWordIds": [
      "paralysis",
      "catalyst",
      "electrolyte",
      "hydrolysis"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-catalyst",
    "type": "spell",
    "wordIds": [
      "catalyst"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "催化剂；促成变化的人或因素",
    "rootHint": "ly = 溶解·松解",
    "accepted": [
      "catalyst"
    ]
  },
  {
    "id": "cloze-ly-catalyst",
    "type": "cloze",
    "wordIds": [
      "catalyst"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The mayor's speech proved to be a ______ for the neighbourhood clean-up that followed.",
    "requiredPos": "n",
    "correctWordId": "catalyst",
    "options": [
      "revolve",
      "chronic",
      "catalyst",
      "portable"
    ]
  },
  {
    "id": "mcq-paralysis",
    "type": "meaning-mcq",
    "wordIds": [
      "paralysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "paralysis",
    "options": [
      "瘫痪，麻痹；（喻）无力，停顿",
      "催化剂；促成变化的人或因素",
      "电解质（溶于水能导电的物质）",
      "分析，解析；分析结果（复数 analyses）"
    ],
    "optionWordIds": [
      "paralysis",
      "catalyst",
      "electrolyte",
      "analysis"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-paralysis",
    "type": "spell",
    "wordIds": [
      "paralysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "瘫痪，麻痹；（喻）无力，停顿",
    "rootHint": "ly = 溶解·松解",
    "accepted": [
      "paralysis"
    ]
  },
  {
    "id": "cloze-ly-paralysis",
    "type": "cloze",
    "wordIds": [
      "paralysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the earthquake, a ______ of the water supply left the whole district without drinking water.",
    "requiredPos": "n",
    "correctWordId": "paralysis",
    "options": [
      "evident",
      "syntactic",
      "accrescent",
      "paralysis"
    ]
  },
  {
    "id": "mcq-hydrolysis",
    "type": "meaning-mcq",
    "wordIds": [
      "hydrolysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hydrolysis",
    "options": [
      "电解质（溶于水能导电的物质）",
      "催化剂；促成变化的人或因素",
      "水解（化合物与水反应而分解的化学过程）",
      "瘫痪，麻痹；（喻）无力，停顿"
    ],
    "optionWordIds": [
      "electrolyte",
      "catalyst",
      "hydrolysis",
      "paralysis"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-hydrolysis",
    "type": "spell",
    "wordIds": [
      "hydrolysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "水解（化合物与水反应而分解的化学过程）",
    "rootHint": "ly = 溶解·松解",
    "accepted": [
      "hydrolysis"
    ]
  },
  {
    "id": "cloze-ly-hydrolysis",
    "type": "cloze",
    "wordIds": [
      "hydrolysis"
    ],
    "rootIds": [
      "ly"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The textbook explains that starch breaks down into glucose through ______ in the presence of acid.",
    "requiredPos": "n",
    "correctWordId": "hydrolysis",
    "options": [
      "suspect",
      "hydrolysis",
      "mitochondrial",
      "xanthic"
    ]
  },
  {
    "id": "mm-ly",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ly"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ly' group-38"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ly",
    "options": [
      "溶解·松解",
      "乳清·浆水",
      "卵·蛋",
      "悬挂"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-ten-tenant",
    "translation": "在房客搬走之前，她把钥匙和转寄地址留给了中介。",
    "explanation": "the ______ moved out 与 left the keys、the agent 三处线索共同框定空位：这是一个搬离租赁房屋、向中介交还钥匙的当事人；ten-(握住、守住) + -ant(-āns 现在分词名词化「正握着…的人」) 即“正握着居住权的人”，故选 tenant；tenet 是“信条”、不会搬走或交钥匙，tenable 是形容词、tenacious 是形容词，词性都不合 the 之后接 moved out 的名词位，maintenance 是“保养、维持”，不会亲自搬离。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-tenable",
    "translation": "一旦测量显示地基在下沉，保留那座旧礼堂的论点就不再站得住脚了。",
    "explanation": "the argument … became no longer ______ 中空位跟在系动词 became 之后作表语，被 no longer 修饰，修饰对象是 argument(论点)，语义是“论点还守不守得住”；ten-(守住) + -able(-ābilis 能够…的) 即“能够守得住的”，故选 tenable；tenant / tenet 是名词、maintenance 是名词，都不能作 became 的表语来修饰论点，tenacious 虽是形容词但指“人顽强地握紧”，不能说论点 tenacious。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-tenet",
    "translation": "俱乐部的建会信条是：每名会员每年至少要在某个委员会任职一次。",
    "explanation": "the club's founding ______ 是所有格加 founding(创立的) 修饰的单数名词，语义是俱乐部创立时定下的核心主张；ten-(teneō 第三人称单数 tenet「他握着、他信守」) + -et(直陈式词尾凝固为名词) 即“被众人握住不放的话”，故选 tenet；tenant 是“房客”、不会被 founding 修饰，tenable 是形容词、maintenance 是“维护、维持”且与 founding 搭配不合，tenacious 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-tenacious",
    "translation": "这名防守队员在拼抢中咬得如此之紧，前锋始终没能摸到禁区边缘。",
    "explanation": "The defender was so ______ in the tackle 中空位在 was 之后作表语，由 so 修饰，描述这名防守队员在拼抢中的作风，语义是“咬住不放”；tenac-(tenēre 派生的 tenāx「holding fast」词干) + -ious(-ius 形容词尾) 即“握紧不放的”，故选 tenacious；tenant / tenet 是名词、maintenance 是名词，词性不合 was 之后的形容词位，tenable 虽是形容词但指“立场守得住”，不能形容防守队员在 tackle 中的表现。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ten-maintenance",
    "translation": "夏季航季开始前，这艘渡轮被停运三周，进行发动机保养。",
    "explanation": "three weeks of engine ______ 中空位是 of 之后、engine 修饰的抽象名词，与 taken out of service(停运) 构成因果：停运是为了做这件事；ten-(守住、握好) + -ance(-antia 抽象名词尾) 即“把它握在手里照看好”，故选 maintenance；tenant 是“房客”、tenet 是“信条”、tenable 是形容词、tenacious 是形容词，词性都不合 engine 之后的名词位，且前四者都不能与 taken out of service 构成停运检修的语义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-mod-moderate",
    "translation": "天气预报说明天有中等风力，渡轮服务应当照常运行。",
    "explanation": "The forecast promises ______ winds 中空位是 winds 之前的形容词，与 so the ferry service should run as usual 构成因果：风力不大，渡轮才能照常开；moder-(modus「measure」派生的 moderor「调节」词干) + -ate(-ātus 过去分词形容词) 即“量定在尺度之内的”，故选 moderate；modest 修饰人的姿态或收入、不修饰 wind，modicum 是名词、modify 是动词、accommodate 是动词，词性都不合 winds 之前的形容词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-mod-modest",
    "translation": "即便工资翻了一倍，她那点微薄的薪水仍让她付不起押金。",
    "explanation": "her ______ salary 中空位被 her 修饰、作 salary 的定语，语义是“薪水不高”；mod-(modus「尺度、分寸」词干) + -est(-estus 形容词尾) 即“把量放在分寸之内的、不大的”，故选 modest；moderate 虽可修饰数量但通常说 a moderate salary 时不带 her salary 与 still could not afford 的强烈反差，且 modest 更突出“不多”，modicum 是名词、modify 是动词、accommodate 是动词，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-mod-modicum",
    "translation": "导游对不停重复问同一个问题的游客只给了一点点包容。",
    "explanation": "offered only a ______ of forbearance to tourists 中空位是 a … of 结构里的名词，被 only 修饰，语义是“少量的包容”；modic-(modicus「moderate」< modus「a measure」词干) + -um(中性名词尾) 即“压在一“度”以内的量”，故选 modicum；modest 是形容词、modify 是动词、accommodate 是动词，词性不合 a … of 的名词位，moderate 是形容词且不能填进 a ______ of 的名词槽。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-mod-modify",
    "translation": "工程师们会改动发动机机脚，好让震动不再传进座舱。",
    "explanation": "The engineers will ______ the engine mounts 中空位在 will 之后、带宾语 the engine mounts，要求一个及物动词原形，语义是“改动、调整”；mod-(modificārī「to measure off」< modus) + -ify(-ficāre facere「to make」的使动尾) 即“使之按尺度调整”，故选 modify；moderate / modest 是形容词、modicum 是名词、accommodate 是动词但宾语需是“人或请求”，不能接 engine mounts 作“改动机脚”，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-mod-accommodate",
    "translation": "学校礼堂足够大，能容纳秋季音乐会的每一个家庭。",
    "explanation": "The school hall is large enough to ______ every family 中空位在 to 之后、带宾语 every family，要求一个及物动词原形，语义是“容纳得下这些人”；ac-(ad- 朝向) + commod-(con- + modus「measure」，commodō「make fit」) + -ate(-āre 动词尾) 即“使空间朝向合度、装得下”，故选 accommodate；moderate / modest 是形容词、modicum 是名词，词性不合 to 之后的动词位，modify 虽是动词但宾语通常是“设计、行为、条款”，不用于“礼堂容纳家庭”的语义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-plic-complicate",
    "translation": "供应商临阵提价只会让本就脆弱的合同更加难办。",
    "explanation": "will only ______ an already fragile contract 中空位在 will only 之后、带宾语 contract，要求一个及物动词原形，语义是“让合同更棘手”；com-(一起) + plic-(折叠) + -ate(动词尾) 即“把好几层折到一起、缠成一团”，故选 complicate；duplicate 是“复制”、不会让合同变复杂，replicate 是“复现”、implicit 是形容词、explicit 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-plic-duplicate",
    "translation": "你能再把这张表复印一份吗？第二页从档案里弄丢了。",
    "explanation": "Could you ______ this form once more 中空位在 Could you 之后、带宾语 this form，要求一个及物动词原形，once more 与 the second page went missing 指向“再做出一份一样的”；du-(duo 二) + plic-(对折) + -ate(动词尾) 即“对折出第二份”，故选 duplicate；complicate 是“使复杂”、replicate 虽近义但偏“按步骤复现”，且科研语境才用，此处是补一份表格，duplicate 更直接；implicit / explicit 是形容词，词性不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-plic-replicate",
    "translation": "发表之前，期刊请另一支团队重复这个实验。",
    "explanation": "asked a second team to ______ the experiment 中空位在 to 之后、带宾语 the experiment，要求一个及物动词原形，a second team 与 before publishing 指向“换个团队按原样再做一遍”；re-(back、again) + plic-(折叠) + -ate(动词尾) 即“照原样再来一遍”，故选 replicate；duplicate 虽可接宾语但“复制实验”在学术语境不如 replicate 地道，complicate 是“使复杂”、implicit / explicit 是形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-plic-implicit",
    "translation": "她的邮件里带着一条含蓄的警告：任何错过截止日期的人都会被从名单上除名。",
    "explanation": "Her email carried an ______ warning 中空位被 an 修饰、作 warning 的定语，后接冒号解释那条警告的内容——话没有明说却折在里面；im-(in- 向内) + plic-(implicō「infold」过去分词) + -it(-itus 形容词) 即“被折进里面的”，故选 implicit；explicit 是“明确的”、与 carried an ______ warning 加冒号的“没明说”语境相反，duplicate / complicate 是动词、replicate 是动词，词性都不合 an 之后的形容词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-plic-explicit",
    "translation": "安全卡上明确写明了起飞期间儿童必须坐在哪里。",
    "explanation": "gives ______ rules about where children must sit 中空位是 rules 之前的形容词，语义是“写得清清楚楚的规矩”；ex-(out 向外) + plic-(explicāre「unfold」过去分词) + -it(-itus 形容词) 即“摊到外面、一眼看尽的”，故选 explicit；implicit 是“含蓄的”、与 safety card 要求乘客照做的“明文规定”语境相反，duplicate / complicate / replicate 是动词，词性都不合 rules 之前的形容词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-pati-patient",
    "translation": "四号病房的病人需要在夜班查房前换一次新敷料。",
    "explanation": "The ______ in room four 与 needs a fresh dressing changed 共同框定空位：这是住在病房里、需要医护换药的当事人；pati-(承受) + -ent(-ēns 现在分词名词化) 即“正在承受痛苦的人”，故选 patient；patience 是“耐心”、不会住在病房或需要换药，compatible 是形容词、incompatible 是形容词、passion 是“激情”抽象名词，词性与语义都不合 in room four 之后的名词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-pati-patience",
    "translation": "修复那座钟花了数月的耐心，弹簧还没有指甲盖大。",
    "explanation": "months of ______ 中空位是 of 之后的抽象名词，被 months 修饰，语义是“需要长期隐忍与等待的品质”，与 no larger than a fingernail 的精细活构成因果；pati-(承受、等待) + -ence(-entia 抽象名词) 即“能够承受与等待的品质”，故选 patience；patient 是“病人”具体名词、passion 是“激情”且与精细修复不合，compatible 是形容词、incompatible 是形容词，词性都不合 months of 之后的抽象名词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-pati-compatible",
    "translation": "下单前请确认替换墨盒与你的打印机兼容。",
    "explanation": "is ______ with your printer 中空位在系动词 is 之后作表语，与 with your printer 构成“与…相容”的句式，语义是“能不能配套用”；com-(together 一起) + pat-(patior 派生的 compatior「suffer with」) + -ible(-ibilis 能够…的) 即“能够一起承受、共处不相斥”，故选 compatible；incompatible 是否定反义、与 check that … before you order 的“确认能用”语境相反，patient / passion 是名词、compatible 才是表语形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-pati-incompatible",
    "translation": "旧充电器与新接口不兼容，所以店里订了一个转接头。",
    "explanation": "The old charger is ______ with the new port 中空位在系动词 is 之后作表语，与 with the new port 构成“与…是否相容”的句式，so the shop ordered an adapter(转接头) 是不相容的结果；in-(否定) + com-(一起) + pat-(承受) + -ible(能够…的) 即“不能一起承受、共处相斥”，故选 incompatible；compatible 是反义、与 ordered an adapter 的补救结果相反，patient / passion 是名词、compatible 才是表语形容词，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-pati-passion",
    "translation": "他追随自己对修船的酷爱，每个周末都泡在港口。",
    "explanation": "followed his ______ for restoring boats 中空位被 his 修饰、后接 for + 动名词短语，语义是“强烈的爱好、倾注情感的所爱”；pass-(patior 完成分词 passus「suffered」名词化 passiō) + -ion(-iō 名词尾) 即“强烈到像受苦一样的情感”，故选 passion；patience 是“耐心”、与 every weekend 的投入不构成“酷爱”语义，patient 是“病人”、compatible / incompatible 是形容词，词性都不合 his 之后、for 之前的名词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ly-electrolyte",
    "translation": "这款运动饮料声称能补充高强度锻炼时随汗液流失的电解质。",
    "explanation": "replace the ______ lost through sweat 中空位是 replace 的宾语、被 lost through sweat 修饰，语义是“随汗液流失、需要补回的物质”；electro-(电) + lyt-(λύω 分词词干，经 electrolysis) + -e(-lyte 名词尾) 即“在电流下被分解出的导电物质”，故选 electrolyte；analysis 是“分析”、不会随汗液流失，catalyst 是“催化剂”、paralysis 是“瘫痪”、hydrolysis 是“水解”过程，都不是运动饮料里补回的物质，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ly-analysis",
    "translation": "会计师对去年支出的分析显示，差旅费用涨了两倍。",
    "explanation": "The accountant's ______ of last year's spending 中空位被 accountant's 与 of 短语修饰，语义是“对账目进行的拆解审查”；ana-(完全地) + lys-(λύω 松开) + -is(-ισις 过程名词) 即“把整体彻底解开”，故选 analysis；catalyst 是“催化剂”、paralysis 是“瘫痪”、hydrolysis 是“水解”、electrolyte 是“电解质”，都不能与 of last year's spending 搭配表示“审查支出”，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ly-catalyst",
    "translation": "市长的演讲成了随后那场社区清扫活动的催化剂。",
    "explanation": "proved to be a ______ for the neighbourhood clean-up 中空位是 a + 表语名词，后接 for + 事件，语义是“促使该事件发生的人或因素”；cata-(促使) + lys-(λύω 松开、分解) + -ist(-ist 名词尾，经 catalysis) 即“促使反应进行的推手”，故选 catalyst；analysis 是“分析”、不具推动义，paralysis 是“瘫痪”、与 clean-up 的积极结果相反，hydrolysis 是“水解”过程、electrolyte 是“电解质”物质，词性与语义都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ly-paralysis",
    "translation": "地震后，供水系统瘫痪，整个片区都喝不上水。",
    "explanation": "a ______ of the water supply 中空位是 a … of 结构里的名词，修饰 the water supply，后接 left the whole district without drinking water 是停摆的结果；para-(在一侧) + lys-(λύω 松解) + -is(-ισις 过程名词) 即“信号/功能被松到动不了”，故选 paralysis；analysis 是“分析”、不会导致断水，catalyst 是“催化剂”、hydrolysis 是“水解”、electrolyte 是“电解质”，词性与语义都不合 a … of the water supply 的“系统停摆”语义。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "questionId": "cloze-ly-hydrolysis",
    "translation": "教科书解释说，淀粉在酸存在下通过水解分解为葡萄糖。",
    "explanation": "breaks down into glucose through ______ 中空位是 through 之后的抽象名词，与 in the presence of acid 构成化学条件，语义是“有水参与的分解过程”；hydro-(水) + lys-(λύω 松开、分解) + -is(-ισις 过程名词) 即“靠水把分子拆开”，故选 hydrolysis；paralysis 是“瘫痪”、与化学反应无关，analysis 是“分析”过程而非化学变化，catalyst 是“催化剂”、electrolyte 是“电解质”物质，词性与语义都不合 through 之后的过程名词位。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "ten",
    "senses": [
      {
        "sense": "握着居住权的人",
        "gloss": "tenēre + -āns：正握着、占有某物的人",
        "hook": "中介把钥匙交给新租客，钥匙扣上还挂着房东的旧标签",
        "words": [
          "tenant"
        ]
      },
      {
        "sense": "守得住的立场",
        "gloss": "tenēre + -ābilis：能够被守住、握得住的",
        "hook": "辩论到第三轮对方翻不出漏洞，你的立论还站得住",
        "words": [
          "tenable"
        ]
      },
      {
        "sense": "被握定的一句话",
        "gloss": "tenet = tenēre 第三人称单数「他握着、他信守」凝固为名词",
        "hook": "小册子扉页上信众逐条背诵的五条纲领",
        "words": [
          "tenet"
        ]
      },
      {
        "sense": "握紧不放的韧劲",
        "gloss": "tenāx「holding fast, clinging」+ -ius：有抓紧倾向的",
        "hook": "登山者手套磨穿仍用手指抠住石缝往上爬",
        "words": [
          "tenacious"
        ]
      },
      {
        "sense": "手中握住的照看",
        "gloss": "manūs tenēre「to hold in the hand」→ maintenir → maintenance",
        "hook": "机修工每月给电梯换钢丝绳，手册那一栏写着例行保养",
        "words": [
          "maintenance"
        ]
      }
    ],
    "memoryHook": "teneo / tentus「握住·守住」：先有 tenant(握着居住权的人)，立论要 tenable(守得住)，组织靠 tenet(握定的信条) 凝聚，作风要 tenacious(握紧不放)，机器靠 maintenance(手中握住的照看) 续命——五词都在做同一件事：把手握住、不让它掉。",
    "analogies": [
      "tenant 与 tenet 都是“握”，一个是人握住居住权，一个是众人握住一句话，一实一虚。",
      "tenable 与 tenacious 是“守住”的两面：tenable 是“能被守住的（立场）”，tenacious 是“主动握紧的（人）”，一被动一主动。",
      "maintenance 与 tenant 共享 ten-：tenant 是握着房子的人，maintenance 是握着机器照看它——“握住”既是占有，也是保养。",
      "与 group-37 ten-stretch 分家：本组 ten- 来自 teneo/tentus「握住」，tone/tetanus 的 ten- 来自 τείνω「拉伸」——同形异源，lemma 各归各家，不互列 cognates。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "rootId": "mod",
    "senses": [
      {
        "sense": "量定在度内",
        "gloss": "moderor < modus：被调节、约束在尺度之内",
        "hook": "教练把配速表贴在跑步机上，只让你按中等档跑",
        "words": [
          "moderate"
        ]
      },
      {
        "sense": "守住分寸的人",
        "gloss": "modestus「keeping the due measure」< modus",
        "hook": "获奖的科学家把奖杯往助手那边推",
        "words": [
          "modest"
        ]
      },
      {
        "sense": "一小度的量",
        "gloss": "modicus「a measure; a bound, limit」的中性名词",
        "hook": "食堂阿姨只给你打了半勺辣酱",
        "words": [
          "modicum"
        ]
      },
      {
        "sense": "按尺度调整",
        "gloss": "modificāre = modus + facere「to make」",
        "hook": "值机员在系统里把航班时间调了一格",
        "words": [
          "modify"
        ]
      },
      {
        "sense": "调到合度",
        "gloss": "accommodō = ad- + commodō「make fit」< con- + modus",
        "hook": "酒店前台把加床推进三人房、给带孩子的家庭换低楼层",
        "words": [
          "accommodate"
        ]
      }
    ],
    "memoryHook": "modus「尺度·分寸」：量要 moderate(适中)，人要 modest(守分寸)，给的量只有一点点 modicum(一小度)，不合度就去 modify(按度调整)，最后 accommodate(把一切调到合度)——五词都在做同一件事：量出一个度，再把东西放进去。",
    "analogies": [
      "moderate 与 modest 共享 mod-：moderate 是“量在度内”，modest 是“人在度内”，一个说物一个说人。",
      "modicum 与 modest 同源不同层：modicum 是“一小度的量”（名词），modest 是“守住分寸的”（形容词），一实量一姿态。",
      "modify 与 accommodate 是 mod- 的动作双璧：modify 是“按度调整它”，accommodate 是“把人或空间调到合度”，前者改物，后者安人。",
      "与 dipl（Greek διπλόος 双倍）分家：accommodate 的 com- + modus 不是 dipl 的“双折”，mod- 只表示“尺度”，不与 plic/dupl 互串。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "rootId": "plic",
    "senses": [
      {
        "sense": "折到一起",
        "gloss": "complicō = con- + plicō「fold together」",
        "hook": "请两天假却要三级审批、两份表格、一个系统账号",
        "words": [
          "complicate"
        ]
      },
      {
        "sense": "对折成两份",
        "gloss": "duplicō = duo + plicāre「double, fold in two」",
        "hook": "考卷对折后折痕两边的字迹完全重合",
        "words": [
          "duplicate"
        ]
      },
      {
        "sense": "折回来再来一遍",
        "gloss": "replicāre = re + plicāre「fold back」",
        "hook": "实验室把上一届的步骤从头再走一遍看能否得到同一张图",
        "words": [
          "replicate"
        ]
      },
      {
        "sense": "折进里面",
        "gloss": "implicō = in- + plicō「infold, involve」",
        "hook": "朋友说“你看着办吧”，话缝里那层没挑明的意思",
        "words": [
          "implicit"
        ]
      },
      {
        "sense": "摊到外面",
        "gloss": "explicāre = ex- + plicāre「unfold, explain」",
        "hook": "说明书把每个螺丝的拧法都画成图、写上圈数",
        "words": [
          "explicit"
        ]
      }
    ],
    "memoryHook": "plico / plicatus「折叠·层叠」：叠到一起就 complicate(复杂)，对折成两份就 duplicate(复制)，折回来再做一遍就 replicate(复现)，折进里面就是 implicit(含蓄)，摊到外面就是 explicit(明确)——五词是同一张纸的五种折法。",
    "analogies": [
      "implicit 与 explicit 是 plic 的里外两极：in- 折进去即含蓄，ex- 摊出来即明确，cache 在 explicit 词条里已明写二者互为反义。",
      "duplicate 与 replicate 是 plic 的“两份”与“两遍”：duplicate 强调做出一样的第二份，replicate 强调按原样再做一遍看能否复现。",
      "complicate 与 explicit 共享 plic：complicate 是“多层折到一起、看不清”，explicit 是“摊平了、一眼看尽”，一缠一展。",
      "与 group-37 ten-stretch / dipl 分家：本组 plic 只走拉丁 plicō，duplicate 的 du- 是拉丁 duo，不与希腊 diplōos 互列 cognates。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "rootId": "pati",
    "senses": [
      {
        "sense": "正在承受的人",
        "gloss": "patiēns = patior 的现在分词名词化「suffer, endure」",
        "hook": "门诊叫号屏亮了，坐进诊室 pati 着不舒服等医生的人",
        "words": [
          "patient"
        ]
      },
      {
        "sense": "承受与等待的品质",
        "gloss": "patientia「suffering; endurance, patience」",
        "hook": "队伍排了四十分钟，攥着号码牌既没插队也没发火",
        "words": [
          "patience"
        ]
      },
      {
        "sense": "能够一起承受",
        "gloss": "compatior = com-「together」 + pati「to suffer」",
        "hook": "新充电器插进旧笔记本，指示灯亮了、风扇没叫",
        "words": [
          "compatible"
        ]
      },
      {
        "sense": "不能一起承受",
        "gloss": "in- 否定 + compatibilis：共处即相斥",
        "hook": "欧标插头硬塞进英标插座，火花一闪跳闸",
        "words": [
          "incompatible"
        ]
      },
      {
        "sense": "所承受的强烈之情",
        "gloss": "passiō = passus（patior 完成分词）+ -iō",
        "hook": "演唱会开场灯光一暗，全场同时尖叫",
        "words": [
          "passion"
        ]
      }
    ],
    "memoryHook": "patior / passus「受苦·隐忍」：正在承受的人是 patient(病人)，能承受等待的品质是 patience(耐心)，能一起承受的是 compatible(兼容)，不能一起承受的是 incompatible(不兼容)，强烈到像受苦一样的情是 passion(激情)——五词都在回答同一个问题：你受得住什么。",
    "analogies": [
      "patient 与 patience 是“受苦”的人与品质：patient 是名词的“正在承受的人”，patience 是抽象的“承受与等待的能力”，同根不同层。",
      "compatible 与 incompatible 是 pati 的共处两极：com- 一起承受即兼容，in- 否定即不兼容，cache 在 compatible 词条已明写 com-「together」 + pati「to suffer」。",
      "passion 与 patience 是 pati 的“激”与“忍”：passion 是把情绪承受到底、烧起来，patience 是把不适承受到底、沉下去，一热一冷。",
      "与 group-37 pati 无关项分家：本组只走拉丁 patior/passus，不与 Greek pathos（πάθος，情感·受难）互列 cognates——pathos 是另一冻结根，池不同源不同。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  },
  {
    "rootId": "ly",
    "senses": [
      {
        "sense": "靠电分解",
        "gloss": "electro- + -lyte < electrolysis：电流把物质解离成离子",
        "hook": "马拉松选手喝运动饮料补回随汗流失的那群带电小家伙",
        "words": [
          "electrolyte"
        ]
      },
      {
        "sense": "彻底解开",
        "gloss": "ἀνά-「thoroughly」 + λύω「to loosen」= ἀνάλυσις",
        "hook": "把一封语焉不详的邮件逐句拆开：谁说的、对谁说、省了哪半句",
        "words": [
          "analysis"
        ]
      },
      {
        "sense": "促使解开",
        "gloss": "catalysis「催化」+ -ist：促使反应进行而不被消耗的东西",
        "hook": "同桌掰断一支粉笔，全班瞬间安静下来开始复习",
        "words": [
          "catalyst"
        ]
      },
      {
        "sense": "解到一侧",
        "gloss": "παραλύω「disable on one side」= παρά- + λύω",
        "hook": "暴雪封路，整座城市的通勤瞬间瘫掉",
        "words": [
          "paralysis"
        ]
      },
      {
        "sense": "靠水解开",
        "gloss": "ὕδωρ「water」 + λύω「loosen」= hydrolysis",
        "hook": "方糖丢进水里搅一搅，甜味散进每一滴水",
        "words": [
          "hydrolysis"
        ]
      }
    ],
    "memoryHook": "λύω / λυτός / λυτικός「溶解·松解」：靠电解出离子是 electrolyte(电解质)，彻底解开是 analysis(分析)，促使解开是 catalyst(催化剂)，解到一侧是 paralysis(瘫痪)，靠水解开是 hydrolysis(水解)——五词都在做同一件事：把缠紧的东西 lyse(解) 开，前缀告诉你“靠什么解”。",
    "analogies": [
      "analysis 与 synthesis 是 ly- 的解与合：analysis 把整体 lyse 成部分，synthesis 把部分合成整体，一解一合构成科研方法论。",
      "electrolysis / hydrolysis / catalysis 是 ly- 的“靠什么解”三兄弟：靠电、靠水、靠催化剂，前缀一换，场景全换，词根 ly- 不变。",
      "paralysis 与 analysis 共享 -lys-：analysis 是“把问题解开”，paralysis 是“把功能解掉、动不了”，一为方法一为病症。",
      "与 group-37 ten-stretch 分家：本组 ly- 是希腊 λύω「松解」，不是拉丁 tenēre「握住」，也不是 Greek τείνω「拉伸」——ly- 家族只走“解”，不与 ten- / ton- 互串。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-38.draft.ts（group-38）"
      ]
    }
  }
];
