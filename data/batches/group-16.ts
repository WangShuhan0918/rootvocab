/**
 * 组批次 group-16（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "delegation",
    "surface": "delegation",
    "ipa": {
      "uk": "/dɛlɪˈɡeɪʃən/",
      "us": "/dɛlɪˈɡeɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "leg-send"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "委派，授权；代表团",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "转出·交托"
      },
      {
        "form": "leg",
        "lemma": "lego / legis（遣使·委派）",
        "type": "root",
        "lang": "latin",
        "coreImage": "遣使·委派"
      },
      {
        "form": "ation",
        "lemma": "-ātiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "de-(转出、交托) + leg(遣使) + -ation(行为/结果)：把权限转交出去派人代行 → 委派、授权；把人送出去组成的一队 → 代表团",
    "mnemonic": "会议季，总经理把盖了章的委托书 de(转出) 推到秘书面前，让她 leg(出使) 去分公司代签——那张被转出去的纸叫 delegation，纸上站着的那队人也叫 delegation。",
    "examples": [
      {
        "en": "The board approved the delegation of contract oversight to an external auditor.",
        "zh": "董事会批准将合同监督权委派给一名外部审计师。"
      }
    ],
    "collocations": [
      "the delegation of authority",
      "a bilateral trade delegation",
      "delegation of responsibility"
    ],
    "synonyms": [
      "commission",
      "authorization",
      "deputation"
    ],
    "cognates": [
      "delegate",
      "relegate",
      "allegation",
      "legate"
    ],
    "irregularities": [
      "一词两向：delegation 既指“委派”这一行为(delegation of authority)，也指“代表团”(a trade delegation)——前者是把权限送出去，后者是把人送出去，都走 dēlēgāre「派出去」的同一条线。",
      "边界注记：leg-send 与 leg(legere 阅读) 支、leg-law(lex 法律) 支异源，本词 cognates 只在 delegation / delegate / relegate / allegation / legate 五个遣使·委派词内取。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'delegation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la|delegatio|dēlēgātiō, dēlēgātiōnis}}, from {{m|la|dēlēgō}}: compare {{cog|fr|délégation}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/delegation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "delegate",
    "surface": "delegate",
    "ipa": {
      "uk": "/ˈdɛlɪɡət/",
      "us": "/ˈdɛlɪɡət/"
    },
    "pos": "n",
    "rootIds": [
      "leg-send"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "代表；受托代他人行事的人",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "转出·交托"
      },
      {
        "form": "leg",
        "lemma": "lego / legis（遣使·委派）",
        "type": "root",
        "lang": "latin",
        "coreImage": "遣使·委派"
      },
      {
        "form": "ate",
        "lemma": "-ātus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被派出的人·分词名词"
      }
    ],
    "morphemeGloss": "de-(转出、交托) + leg(遣使) + -ate(被派出的人)：被转交授权、代他人行事的人 → 代表；会议上代表一方出席发言的人 → 会议代表",
    "mnemonic": "全公司三百号人去不了年会，只能 de(转出) 一位同事替大家 leg(出使)——戴着胸牌坐在前排、替你举手投票的那个人，就是 delegate。",
    "examples": [
      {
        "en": "Each member state sent one delegate to negotiate the revised trade pact.",
        "zh": "每个成员国派出一名代表谈判修订后的贸易协定。"
      }
    ],
    "collocations": [
      "a student delegate",
      "send a delegate to the talks",
      "the lead delegate"
    ],
    "synonyms": [
      "representative",
      "deputy",
      "envoy"
    ],
    "cognates": [
      "delegation",
      "relegate",
      "allegation",
      "legate"
    ],
    "irregularities": [
      "root-teaching-required：delegate 是 leg-send 根 B2 入口——de-(转出交托) + leg(遣使) 把“代表”还原成“被转交授权、替人出使的人”，学生由此第一次看到 leg 不只藏在 delegation(委派) 里，还能直接指人；delegate(n. 代表) 与 delegation(委派/代表团) 一次配对，再迁移到 legate(使节) 与 relegate(贬谪外放) 就有“派出去”的共同抓手。",
      "词性分层：delegate 台账取名词义，但同形动词 delegate(委派、授权) 也常用；教学以“被派出去的那个人”为主线，动词义是“把他派出去”的动作化。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'delegate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{inh|en|enm|delegat}}, from {{der|en|fro|delegat}}, from {{der|en|la|dēlēgātus}} [[substantivized]] from the {{glossary|nominative}} {{glossary|masculine}} {{glossary|singular}} of {{m|la|dēlēgātus}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|dēlēgō||to send, assign, delegate}}, see {{af|en|-ate|id1=substantive|pos1=noun-forming suffix}}. See also {{m|en|legate}}.\n\n====Pronunciation====\n* {{enPR|dĕlʹĭ-gət|a=RP}}, {{IPA|en|/ˈdɛlɪɡət/}}\n** {{audio|en|LL-Q1860 (eng)-Vealhurl-delegate (noun).wav|a=Southern England}}\n* {{IPA|en|/ˈdɛlɪɡət/|/ˈdɛləɡət/|a=GA,CA}}\n* {{IPA|en|/ˈdeləɡət/|a=AU,NZ}}\n\n====Noun====\n{{en-noun}}\n\n# A person [[authorized]] to act as [[representative]] for another; a [[deputy]].\n# A [[representative]] at a [[conference]], etc.\n# {{lb|en|US}} An [[appointed]] representative in some [[legislative]] [[body|bodies]].\n# {{lb|en|computing}} A type of [[variable]] storing a reference to a [[method]] with a particular [[signature]], analogous to a [[function pointer]].\n#* {{quote-book|en|year=2010|author=Trey Nash|title=Accelerated C# 2010|page=xxvi\n|passage=Historically, all viable frameworks have always provided a mechanism to implement callbacks. C# goes one step further and encapsulates callbacks into callable objects called '''delegates'''.}}\n# A member of a governmental legislature who lacks voting power.\n#: {{ux|en|The house of '''delegates''' in apartheid-era South Africa lacked any real voting power.}}\n\n=====Synonyms=====\n* See also [[Thesaurus:deputy]]\n\n=====Derived terms=====\n{{col|en|delegateship\n|delo\n|walking delegate\n}}\n\n=====Related terms=====\n* {{sense|computing}} [[function pointer]]\n\n=====Translations=====\n{{trans-top|deputy, envoy, representative}}\n* Albanian: {{t|sq|përfaqsues|m}}, {{t+|sq|delegat}}, {{t+|sq|delegate|f}}\n* Arabic: {{t|ar|مُوفَد|m}}, {{t+|ar|وَكِيل|m}}\n* Armenian: {{t+|hy|պատգամավոր}}, {{t+|hy|պատվիրակ}}, {{t+|hy|դելեգատ}}\n* Azerbaijani: {{t+|az|nümayəndə}}\n* Bashkir: {{t|ba|вәкил}}\n* Belarusian: {{t|be|дэлега́т|m}}, {{t|be|дэлега́тка|f}}, {{t|be|прадстаўні́к|m}}, {{t|be|прадстаўні́ца|f}}\n* Bengali: {{t+|bn|প্রতিনিধি}}\n* Bulgarian: {{t+|bg|делега́т|m}}, {{t|bg|делега́тка|f}}, {{t+|bg|представи́тел|m}}, {{t|bg|представи́телка|f}}\n* Burmese: {{t+|my|ကိုယ်စားလှယ်}}\n* Catalan: {{t+|ca|delegat|m}}, {{t+|ca|delegada|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|代表}}, {{t+|cmn|使節}}\n* Czech: {{t+|cs|delegát|m}}, {{t|cs|delegátka|f}}\n* Danish: {{t|da|delegeret|c}}, {{t|da|repræsentant|c}}, {{t|da|befuldmægtiget|c}}\n* Dutch: {{t+|nl|afgevaardigde|m}}, {{t+|nl|gedelegeerde|m}}\n* Estonian: {{t|et|delegaat}}, {{t+|et|esindaja}}\n* Finnish: {{t+|fi|edustaja}}\n* French: {{t+|fr|délégué|m}}, {{t+|fr|déléguée|f}}\n* Georgian: {{t|ka|დელეგატი}}\n* German: {{t+|de|Delegierter|m}}, {{t+|de|Delegierte|f}}, {{t+|de|Abgeordneter|m}}, {{t+|de|Abgeordnete|f}}, {{t+|de|Vertreter|m}}, {{t+|de|Vertreterin|f}}\n* Greek: {{t+|el|απεσταλμένος|m}}, {{t+|el|απεσταλμένη|f}}\n* Hebrew: {{t|he|בא-כוח|m|tr=bá-kóakh}}, {{t+|he|נָצִיג|m|tr=natsíg}}\n* Hindi: {{t+|hi|प्रतिनिधि|m}}, {{t|hi|डेलीगेट|m}}, {{t+|hi|नुमाइंदा|m}}\n* Hungarian: {{t+|hu|küldött}}, {{t+|hu|delegátus}}\n* Icelandic: {{t+|is|fulltrúi|m}}\n* Indonesian: {{t+|id|wakil}}\n* Interlingua: {{t|ia|delegato|m}}, {{t|ia|delegata|f}}\n* Italian: {{t+|it|delegato|m}}, {{t+|it|delegata|f}}\n* Japanese: {{t+|ja|代表|tr=だいひょう, daihyō}}, {{t+|ja|使節|tr=しせつ, shisetsu}}, {{t+|ja|代理人|tr=だいりにん, dairinin}}\n* Kazakh: {{t|kk|делегат}}, {{t|kk|өкіл}}\n* Khmer: {{t|km|បេសកជន}}, {{t+|km|ប្រតិភូ}}\n* Korean: {{t+|ko|대표(代表)}}, {{t+|ko|사절(使節)}}, {{t+|ko|대리인(代理人)}}, {{t+|ko|대리자(代理者)}}\n* Kyrgyz: {{t|ky|делегат}}\n* Lao: {{t|lo|ຜູ້ແທນ}}, {{t|lo|ຜູ້ຕາງຫນ້າ}}\n* Latvian: {{t|lv|delegāts|m}}, {{t|lv|delegāte|f}}, {{t|lv|pārstāvis|m}}, {{t|lv|pārstāve|f}}\n* Lithuanian: {{t|lt|delegatas|m}}, {{t|lt|delegatė|f}}, {{t|lt|atstovas|m}}, {{t|lt|atstovė|f}}\n* Macedonian: {{t|mk|делега́т|m}}, {{t|mk|делега́тка|f}}, {{t|mk|претставник|m}}, {{t|mk|претставничка|f}}\n* Malay: {{t+|ms|wakil}}\n* Māori: {{t|mi|taraketi}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|төлөөлөгч}}\n* Norman: {{t|nrf|d'lédgi|m}}\n* Norwegian:\n*: Bokmål: {{t|nb|delegat|m}}\n*: Nynorsk: {{t|nn|delegat|m}}\n* Pashto: {{t+|ps|نماينده|m|tr=namāyənda}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|نَمایَنْدِه}}, {{t|fa-ira|نِمایَنْدِه}}, {{t|fa-ira|نُمایَنْدِه}}, {{t|fa-ira|وَکیل}}\n* Polish: {{t+|pl|delegat|m}}, {{t+|pl|delegatka|f}}\n* Portuguese: {{t+|pt|delegado|m}}, {{t+|pt|delegada|f}}\n* Romanian: {{t+|ro|delegat|m}}, {{t+|ro|delegată|f}}\n* Russian: {{t+|ru|делега́т|m}}, {{t+|ru|делега́тка|f}}, {{t+|ru|представи́тель|m}}, {{t+|ru|представи́тельница|f}}\n* Scottish Gaelic: {{t|gd|neach-ionaid|m}}, {{t|gd|riochdaire|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|делѐга̄т|m}}\n*: Latin: {{t+|sh|delègāt|m}}\n* Slovak: {{t|sk|delegát|m}}, {{t|sk|delegátka|f}}\n* Slovene: {{t|sl|delegat|m}}, {{t|sl|delegatka|f}}\n* Spanish: {{t+|es|delegado|m}}, {{t+|es|delegada|f}}\n* Swedish: {{t+|sv|delegat|c}}\n* Tajik: {{t|tg|намоянда}}, {{t|tg|вакил}}\n* Tatar: {{t+|tt|вәкил}}, {{t|tt|делегат}}\n* Thai: {{t+|th|ตัวแทน}}, {{t+|th|ผู้แทน}}\n* Turkish: {{t+|tr|delege}}\n*: Ottoman Turkish: {{t|ota|ایلچی|tr=elçi}}, {{t|ota|سفیر|tr=sefir}}\n* Turkmen: {{t|tk|delegat}}\n* Ukrainian: {{t+|uk|делега́т|m}}, {{t|uk|делега́тка|f}}, {{t+|uk|представни́к|m}}, {{t+|uk|представни́ця|f}}\n* Urdu: {{t|ur|نُمائِنْدَہ|m}}, {{t+|ur|مَنْدُوب|m}}\n* Uyghur: {{t|ug|ۋەكىل}}\n* Uzbek: {{t+|uz|vakil}}, {{t+|uz|delegat}}, {{t+|uz|namoyanda}}\n* Vietnamese: {{t+|vi|đại biểu}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/delegate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "relegate",
    "surface": "relegate",
    "ipa": {
      "uk": "/ˈɹɛlɪˌɡeɪt/",
      "us": "/ˈɹɛlɪˌɡeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "leg-send"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "降级，贬黜；把…打发到（不重要的位置）",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后·退回"
      },
      {
        "form": "leg",
        "lemma": "lego / legis（遣使·委派）",
        "type": "root",
        "lang": "latin",
        "coreImage": "遣使·委派"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "re-(向后、退回) + leg(遣使·送走) + -ate(动词)：把人或事向后送走、逐出场外 → 贬黜、降级；球队跌入低级别联赛、任务被下放，都是同一个“送走”动作",
    "mnemonic": "赛季末积分垫底，教练朝更衣室 re(往后) 一指：“你们 leg(出发送走) 去乙级吧。”——积分榜上那个指向低一级的箭头，就是 relegate。",
    "examples": [
      {
        "en": "The league decided to relegate the club after it missed the licensing deadline.",
        "zh": "在该俱乐部错过执照截止日期后，联赛决定将其降级。"
      }
    ],
    "collocations": [
      "relegate the club to the second tier",
      "relegate a topic to the margins",
      "relegate the task to a junior colleague"
    ],
    "synonyms": [
      "demote",
      "downgrade",
      "banish"
    ],
    "antonyms": [
      "promote"
    ],
    "cognates": [
      "delegation",
      "delegate",
      "allegation",
      "legate"
    ],
    "irregularities": [
      "词义收窄注记：relēgāre 字面“送回去、派走”，古典义为放逐(把人送回行省)，近代体育“降级”(be relegated) 与职场“降格下放”(relegate a task to a junior) 都是同一“向外送走”的隐喻；台账词性为动词，与 delegation 的名词分工要分清。",
      "双形提醒：动词过去式与过去分词为 relegated，-g- 在元音前保留；勿与名词 delegation 的 -gātiōn- 变化混淆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'relegate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFirst attested in 1561, borrowed from {{bor|en|la|relēgātus}}, the past participle of {{m|la|relēgō|t=to dispatch, banish}}.\n\n====Alternative forms====\n* {{l|en|religate}} {{defdate|17th century}}\n\n====Pronunciation====\n* {{enPR|rĕʹlĭgāt|a=RP}}, {{IPA|en|/ˈɹɛlɪˌɡeɪt/}}\n* {{IPA|en|/ˈɹɛlɪˌɡeɪt/|/ˈɹɛləˌɡeɪt/|a=GA,CA}}\n* {{IPA|en|/ˈɹeləˌɡæɪt/|a=AU,NZ}}\n* {{audio|en|LL-Q1860 (eng)-Vealhurl-relegate1.wav|a=Southern England}}\n* {{audio|en|en-au-relegate.ogg|a=AU}}\n\n====Verb====\n{{en-verb}}\n\n# [[exile|Exile]], [[banish]], [[remove]], or send away.\n## {{lb|en|transitive|done to a person}} Exile or banish ''to'' a particular place.\n## {{lb|en|reflexive|obsolete|rare}} Remove (oneself) to a [[distance]] ''from'' something or somewhere.\n## {{lb|en|transitive|historical|Ancient Rome|done to a person}} Banish ''from [[proximity]]'' to [[Rome]] for a set time; compare ''[[relegate#Etymology 2|relegate]]''.\n##* {{quote-book|en|passage=Eventually his freedom of speech drove Vespasian to '''relegate''' him a second time, and shortly after he was executed {{...}}.\n|title=The Roman Philosophers\n|page=183\n|pageurl=http://www.google.ca/books?id=uUIh98flEIgC&pg=PA183&dq=relegate+roman&lr=&cd=12&redir_esc=y#v=onepage&q=relegate%20roman&f=false\n|author=Mark Morford\n|year=2002\n|isbn=0-415-18852-0}}\n## {{lb|en|transitive|figuratively}} Remove or send to a place far away.\n# {{lb|en|transitive|in extended use}} [[consign|Consign]] or [[assign]].\n## Consign (a person or thing) ''to'' a place, [[position]], or [[role]] of [[obscurity]], [[insignificance]], [[oblivion]], lower [[rank]] or (especially) [[inferiority]].\n##: {{syn|en|debase|demote|humble|Thesaurus:demean}}\n##: {{ux|en|Her bright ideas were '''relegated''' to \"tosh\" by her manager.}}\n##* {{quote-journal|en|year=1946|month=November and December|title=A Veteran French Tank Engine|journal=Railway Magazine|page=382|text=Our correspondent adds that, when he visited Rouen in 1910, the engine had been '''relegated''' to the shuttle service between Rouen (Rive Droite) and Rouen (Rive Gauche).}}\n##* {{quote-journal|en|date=2022 November 2|author=Paul Bigland|title=New trains, old trains, and splendid scenery|journal=RAIL|issue=969|page=57|text=A Class 158 '''relegated''' from express duties turns up to transport me via the flower-bedecked Brighouse station to the trans-Pennine main line at Bradley Junction and onwards to Huddersfield.}}\n## Assign (a thing) ''to'' an [[appropriate]] place or [[situation]] based on [[appraisal]] or [[classification]].\n## {{lb|en|sports|chiefly|soccer}} [[transfer|Transfer]] (a sports team) to a lower-[[rank]]ing [[league]] [[division]].\n##: {{ant|en|promote}}\n##: {{ux|en|After finishing second-bottom in the table, United were '''relegated''' from the division.}}\n# {{lb|en|transitive}} [[refer|Refer]] or [[submit]].\n## Refer (a point of [[contention]]) ''to'' an [[authority]] in [[deference]] to the [[judgment]] thereof.\n## Submit (something) ''to'' someone else for [[appropriate]] action thereby; compare {{m|en|delegate}}.\n## {{lb|en|now|_|rare}} Submit or refer (someone) ''to'' someone or something else ''for'' some [[reason]] or [[purpose]].\n\n=====Derived terms=====\n{{col|en|misrelegate|relegator|relegated|relegating}}\n\n=====Related terms=====\n* {{l|en|relegation}}\n\n=====Translations=====\n{{trans-top|to exile}}\n* Bulgarian: {{t+|bg|отпращам}}\n* Dutch: {{t+|nl|bannen}}, {{t+|nl|verbannen}}, {{t|nl|relegeren}}\n* Finnish: {{t+|fi|karkottaa}}\n* French: {{t+|fr|reléguer}}\n* German: {{t+|de|verbannen}}, {{t+|de|fortschicken}}, {{t+|de|absetzen}}, {{t+|de|relegieren}}\n* Japanese: {{t+|ja|追い払う|tr=oiharau}}\n* Māori: {{t|mi|tū(w)hiti}}, {{t|mi|whakapako}}\n* Russian: {{t+|ru|ссылать}}, {{t+|ru|изгонять}}, {{t+|ru|отстранять}}, {{t+|ru|отдалять}}\n* Spanish: {{t+|es|relegar}}\n{{trans-bottom}}\n\n{{trans-top|to consign}}\n* Bulgarian: {{t+|bg|разжалвам}}\n* Finnish: {{t+|fi|alentaa}}, {{t+|fi|sijoittaa}}\n* German: {{t+|de|zurückstufen}}, {{t+|de|herabsetzen}}, {{t+|de|degradieren}}, {{t+|de|zurückversetzen}}, {{t+|de|herabstufen}}, {{t|de|absteigen lassen}}, {{t+|de|einstufen}}, {{t+|de|zuweisen}}\n* Japanese: {{t+|ja|格下げ|alt=格下げする|tr=kakusage suru}}, {{t+|ja|降格|alt=降格させる|tr=kōkaku saseru}}\n* Norwegian: {{t|no|degradere}}\n* Russian: {{t+|ru|низводить}}, {{t+|ru|разжаловать}}, {{t+|ru|относить}} {{qualifier|к классу либо месту}}\n{{trans-bottom}}\n\n{{trans-top|to refer}}\n* Bulgarian: {{t+|bg|препращам}}\n* Finnish: {{t+|fi|siirtää}}\n* German: {{t+|de|zuweisen}}\n* Russian: {{t+|ru|отсылать|impf}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* French: {{t+check|fr|reléguer}}\n* Hungarian: {{t+check|hu|száműz}}, {{t+check|hu|leminősít}}\n{{trans-bottom}}\n\n====References====\n* “[http://ed2.oed.com/cgi/display/00201959 relegate, ''v.'']” listed in the ''Oxford English Dictionary'', second edition (1989)\n* “[http://dictionary.oed.com/cgi/entry/50201955 relegate, ''v.'']” listed in the ''Oxford English Dictionary'' (draft revision, March 2010)",
      "sourceUrl": "https://en.wiktionary.org/wiki/relegate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "allegation",
    "surface": "allegation",
    "ipa": {
      "uk": "/ˌæl.ɪˈɡeɪ.ʃən/",
      "us": "/ˌæl.əˈɡeɪ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "leg-send"
    ],
    "cefr": "C1",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "（未经证实的）指控，声称",
    "decomposition": [
      {
        "form": "al",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·递交"
      },
      {
        "form": "leg",
        "lemma": "lego / legis（遣使·委派）",
        "type": "root",
        "lang": "latin",
        "coreImage": "遣使·委派"
      },
      {
        "form": "ation",
        "lemma": "-ātiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "al-(= ad- 朝向、递交) + leg(遣使·送话) + -ation(行为/结果)：把一句指认的话递向对方 → （尚待证实的）指控、声称",
    "mnemonic": "节目开播前十分钟，主持人 al(指向) 屏幕念出对明星逃税的三点指控——播出时它还只是 allegation，等判决书下来才变成 conviction。",
    "examples": [
      {
        "en": "The newspaper printed an allegation of fraud that the company formally denied.",
        "zh": "报纸刊登了一项欺诈指控，该公司正式予以否认。"
      }
    ],
    "collocations": [
      "an allegation of corruption",
      "make a serious allegation",
      "deny the allegation"
    ],
    "synonyms": [
      "accusation",
      "charge",
      "claim"
    ],
    "cognates": [
      "delegation",
      "delegate",
      "relegate",
      "legate"
    ],
    "irregularities": [
      "词源分叉注记：allegation 来自拉丁 allegātiō(al-「朝向」+ lēgāre「送话过去」)，与 delegation(dēlēgātiō「把权限送出去」) 同根不同向——allegation 是把话递向对方，delegation 是把权限交出去；二者词尾同为 -ation，靠前缀方向区分，勿混为同义词。",
      "语用注记：allegation 自带“尚未证实”色彩，故常与 deny / unsubstantiated / make 连用；已定罪的结论不用 allegation。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'allegation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{bor+|en|frm|allégation}}, from {{der|en|la|allegatio}}, from {{m|la|allegare}}. {{surf|en|allege|-ation}}, see {{m|en|allege}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/allegation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "legate",
    "surface": "legate",
    "ipa": {
      "uk": "/ˈlɛɡɪt/",
      "us": "/ˈlɛɡət/"
    },
    "pos": "n",
    "rootIds": [
      "leg-send"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "（罗马教廷的）使节，特使；（古罗马的）军团副将",
    "decomposition": [
      {
        "form": "leg",
        "lemma": "lego / legis（遣使·委派）",
        "type": "root",
        "lang": "latin",
        "coreImage": "遣使·委派"
      },
      {
        "form": "ate",
        "lemma": "-ātus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被派出的人·分词名词"
      }
    ],
    "morphemeGloss": "leg(遣使) + -ate(被派出的人)：被正式派出执行使命的人 → 教廷使节、特使；古罗马行省总督与军团的副手也称 legate",
    "mnemonic": "教皇没法亲赴每一场谈判，便 leg(派遣) 一名红衣主教带着印戒出使——那位捧着教皇手谕跨进宫门的人，就是 legate。",
    "examples": [
      {
        "en": "The pope named a personal legate to mediate the border dispute.",
        "zh": "教皇任命了一名私人特使调解边境争端。"
      }
    ],
    "collocations": [
      "a papal legate",
      "the papal legate to France",
      "appoint a legate"
    ],
    "synonyms": [
      "envoy",
      "emissary",
      "ambassador"
    ],
    "cognates": [
      "delegation",
      "delegate",
      "relegate",
      "allegation"
    ],
    "irregularities": [
      "古语词注记：legate 现代多用于历史与宗教语境(papal legate 教廷使节、Roman legate 罗马军团副将)，日常“代表”说 delegate；它直承拉丁 lēgātus(lēgō 的完成被动分词「被派出的人」)，是 leg-send 根最古老的英语直系词。",
      "边界警示：legate 与 leg(legere 阅读) 支的 legend / legible、leg-law(lex 法律) 支的 legal / legislation 异源不同根，cognates 与 rootMemory 均不得互列。",
      "形近词警示：legate 与 legacy(遗产) 词源相近(都经 lēgāre「委派、遗赠」)，但 legacy 不在本组台账，教学时只作旁注、不列入 cognates。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'legate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{inh+|en|ang|legat|legat(e)}}, from {{der|en|fro|legat}}, from {{der|en|la|lēgātus}}, substantivized from the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|lēgō#Etymology 2||to bequeath, send as envoy}}.\n\n====Noun====\n{{en-noun}}\n\n# A [[deputy]] representing the [[pope]], specifically a papal [[ambassador]] sent on special [[ecclesiastical]] missions.\n# An [[ambassador]] or [[messenger]].\n#* {{RQ:Marlowe Tamburlaine|part=1|scene=i|page=43|passage=Moſt great and puiſant Monarke of the earth,<br>Your Baſſoe wil accompliſh your beheſt:<br>And ſhew your pleaſure to the Perſean,<br>As fits the '''Legate''' of the ſtately Turke.}}\n#* {{quote-book|en|year=1965|author=w:John Fowles|title={{w|The Magus (novel)|The Magus}}\n|passage=The dark figure on the raised white terrace; '''legate''' of the sun facing the sun; the most ancient royal power.}}\n# The [[deputy]] of a provincial governor or general in ancient Rome.\n#* {{quote-book|en|year=1911|author=w:Rudyard Kipling|chapter=The Roman Centurion’s Song|title=The History of England\n|passage='''Legate''', I had the news last night—my cohort ordered home<br>By ships to Portus Itius and thence by road to Rome.}}\n\n=====Derived terms=====\n{{col|en|legatee|legateship\n}}\n\n=====Related terms=====\n{{col|en|legatine|prolegate|legation|legacy}}\n\n=====Translations=====\n{{trans-top|deputy representing the pope}}\n* Armenian: {{t+|hy|նվիրակ}}, {{t+|hy|լեգատ}}\n* Bulgarian: {{t|bg|легат|m}}\n* Czech: {{t|cs|legát|m}}\n* Dutch: {{t+|nl|legaat|m}}\n* Esperanto: {{t|eo|legato}}\n* French: {{t+|fr|légat|m}}\n*: Middle French: {{t|frm|legat|m}}\n*: Old French: {{t|fro|legat|m}}\n* German: {{t+|de|Legat|m}}\n* Greek: {{t|el|παπικός έξαρχος|m}}\n* Hungarian: {{t+|hu|legátus}}, {{t+|hu|nuncius}}\n* Irish: {{t|ga|leagáid|m|id=legate}}\n* Macedonian: {{t|mk|легат|m}}\n* Nahuatl:\n*: Classical Nahuatl: {{t|nci|huēyi teōpixcātītlantli}}, {{t|nci|Santo Padre ītītlan}}\n* Polish: {{t+|pl|legat|m}}\n* Russian: {{t+|ru|лега́т|m}}\n* Spanish: {{t|es|[[legado]] pontificio|m}}\n{{trans-bottom}}\n\n{{trans-top|ambassador or messenger}}\n* Bulgarian: {{t+|bg|пратеник|m}}\n* Czech: {{t+|cs|vyslanec|m}}\n* German: {{t+|de|Gesandte|m}}\n* Greek: {{t+|el|απεσταλμένος|m}}, {{t+|el|εκπρόσωπος|m}}\n* Hungarian: {{t+|hu|követ}}\n* Irish: {{t|ga|leagáid|m|id=legate}}\n* Latin: {{t+|la|lēgātus|m}}\n* Macedonian: {{t|mk|пратеник|m}}\n* Spanish: {{t+|es|legado|m}} {{q|desus.}}\n* Turkish:\n*: Ottoman Turkish: {{t|ota|ایلچی|tr=elçi}}, {{t|ota|سفیر|tr=sefir}}\n{{trans-bottom}}\n\n{{trans-top|deputy of a provincial governor or general in ancient Rome}}\n* Armenian: {{t+|hy|նվիրակ}}, {{t+|hy|լեգատ}}\n* Dutch: {{t+|nl|legaat|m}}\n* Esperanto: {{t|eo|legato|n-p}}\n* French: {{t+|fr|légat|m}}\n* Greek: {{t+|el|έξαρχος|m}}\n* Hungarian: {{t+|hu|helytartó}}\n* Macedonian: {{t|mk|легат|m}}\n* Polish: {{t+|pl|legat|m}}\n* Russian: {{t+|ru|лега́т|m}}\n* Spanish: {{t+|es|legado|m}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/legate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "curator",
    "surface": "curator",
    "ipa": {
      "uk": "/kjʊəˈɹeɪtə(ɹ)/",
      "us": "/kjʊəˈɹeɪtɚ/"
    },
    "pos": "n",
    "rootIds": [
      "cur"
    ],
    "cefr": "B2",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "馆长，策展人；收藏品的监护人",
    "decomposition": [
      {
        "form": "cur",
        "lemma": "cūra / curare（挂念·照料）",
        "type": "root",
        "lang": "latin",
        "coreImage": "挂念·照料"
      },
      {
        "form": "ator",
        "lemma": "-ātor",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "负责…的人"
      }
    ],
    "morphemeGloss": "cur(挂念、照料) + -ator(负责…的人)：负责照看一件藏品或一个机构的人 → 馆长、策展人；博物馆里守护文物的那个人",
    "mnemonic": "闭馆后整层楼只剩他一人，他打着手电 cur(照看) 每一件展品，连展柜上的指纹都要擦掉——这份把别人藏品当自家孩子看的操心，就是 curator。",
    "examples": [
      {
        "en": "The curator rotated the photographs so that no single artist dominated the wall.",
        "zh": "馆长轮换了照片，使没有哪一位艺术家独占整面展墙。"
      }
    ],
    "collocations": [
      "a museum curator",
      "curator of modern art",
      "the museum’s chief curator"
    ],
    "synonyms": [
      "custodian",
      "keeper",
      "conservator"
    ],
    "cognates": [
      "curative",
      "accurate",
      "procure",
      "sinecure"
    ],
    "irregularities": [
      "root-teaching-required：curator 是 cur(cūra 挂念·照料) 根 B2 锚点——cur(照料) + -ator(负责…的人) 把“馆长”还原成“负责照看藏品的人”，学生由此第一次看到 cur 不是 current(流动) 的开头，而是一份操心；先立 cur = 挂念·照料，再进 accurate(用足心→精确)、curative(治疗照看)、procure(替人操办) 与 sinecure(无须操心) 就有共同抓手。",
      "同形异义警示：英语 current(当前的、水流) 的 cur- 来自 currere「奔跑」，与本根 cūra「挂念」无关；curator 的 cur 永远是“照料”，教学须点破。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curator'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|cūrātor||one who has care of a thing, a manager, guardian, trustee}}, from {{m|la|cūrō|cūrāre|to take care of}}, from {{m|la|cūra||care, heed, attention, anxiety, grief}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/curator",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "curative",
    "surface": "curative",
    "ipa": {
      "uk": "/ˈkjʊɹ.ə.tɪv/",
      "us": "/ˈkjʊɹ.ə.tɪv/"
    },
    "pos": "adj",
    "rootIds": [
      "cur"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "治疗的，有疗效的",
    "decomposition": [
      {
        "form": "cur",
        "lemma": "cūra / curare（挂念·照料）",
        "type": "root",
        "lang": "latin",
        "coreImage": "挂念·照料"
      },
      {
        "form": "ative",
        "lemma": "-īvus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有…作用的"
      }
    ],
    "morphemeGloss": "cur(照料、治好) + -ative(具有…作用的)：具有把病照料痊愈作用的 → 治疗的、有疗效的",
    "mnemonic": "医生把两瓶药并排放在托盘上：一瓶 cur(照料) 着病灶、负责把它治好，另一瓶只负责不让它复发——前者是 curative，后者是 preventive。",
    "examples": [
      {
        "en": "The trial found that the new extract had genuine curative properties.",
        "zh": "试验发现这种新提取物确有疗效。"
      }
    ],
    "collocations": [
      "curative powers",
      "a curative treatment",
      "curative measures"
    ],
    "synonyms": [
      "therapeutic",
      "healing",
      "remedial"
    ],
    "antonyms": [
      "preventive",
      "palliative"
    ],
    "cognates": [
      "curator",
      "accurate",
      "procure",
      "sinecure"
    ],
    "irregularities": [
      "词性注记：curative 既可作形容词(有疗效的)也可作名词(治疗剂)，本台账取形容词义；cur-(照料治好) + -ative(具有…作用的)，与 curator 的 -ator 同为 cūrāre 的派生后缀，只是方向不同：-ator 指人，-ative 指作用。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'curative'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{ety|en|:bor|frm:curatif|text=+|tree=1}}\n\n====Adjective====\n{{en-adj}}\n\n# Possessing the ability to [[cure]], to [[heal]] or [[treat]] [[illness]].\n#: {{ux|en|The '''curative''' power of the antibiotics introduced in the 1950s was amazing at the time.}}\n#* {{quote-book|en|year=1996|author=Macy Nulman|title=The Encyclopedia of Jewish Prayer|page=384|text=Making this request is not considered a '''curative''' measure but only for preventive purposes, as the ''Rambam'' rights, \"A healthy man may read scriptural passages and psalms in order to merit of this reading and be with him and protect him from danger and hurtful influences.\"}}\n#* {{quote-book|en|year=2022| title=The Facemaker|author=Lindsey Fitzharris| page=41| passage=He was just as interested in preventive care as he was in '''curative''' measures.}}\n# {{lb|en|figurative|by extension}} [[remediative|Remediative]].\n#: {{ux|en|a '''curative''' jury instruction to disregard the sheriff's testimony}}\n\n=====Derived terms=====\n{{col|en|curatively|curativeness|noncurative|subcurative}}\n\n=====Translations=====\n{{trans-top|possessing the ability to cure}}\n* Bashkir: {{t|ba|шифалы}}, {{t|ba|дарыу}}\n* Bulgarian: {{t+|bg|лечебен}}\n* Catalan: {{t|ca|curatiu}}\n* Dutch: {{t+|nl|curatief}}\n* Faroese: {{t|fo|lekjandi}}\n* Finnish: {{t+|fi|parantava}}\n* French: {{t+|fr|curatif}}\n* German: {{t+|de|heilend}}, {{t|de|heilkräftig}}\n* Greek: {{t+|el|ιαματικός}}\n*: Ancient Greek: {{t|grc|ἰαματικός}}\n* Hungarian: {{t+|hu|gyógyító}}, {{t+|hu|gyógyhatású}}, {{t+|hu|gyógy-}}\n* Indonesian: {{t+|id|kuratif}}\n* Italian: {{t+|it|curativo}}\n* Māori: {{t|mi|whakaoraora}}\n* Old Church Slavonic:\n*: Cyrillic: {{t|cu|цѣльбьнъ}}\n*: Glagolitic: {{t|cu|ⱌⱑⰾⱐⰱⱐⱀⱏ}}\n* Polish: {{t+|pl|leczniczy}}, {{t|pl|kuracyjny}}\n* Portuguese: {{t+|pt|curativo}}\n* Russian: {{t+|ru|целе́бный}}, {{t+|ru|цели́тельный}}\n* Sanskrit: {{t+|sa|भेषज}}\n* Spanish: {{t|es|curativo}}\n* Welsh: {{t+|cy|iachusol}}\n{{trans-bottom}}\n\n=====See also=====\n* {{l|en|therapeutic}}\n* {{l|en|remedial}}\n\n====Noun====\n{{en-noun}}\n\n# A substance that acts as a cure.",
      "sourceUrl": "https://en.wiktionary.org/wiki/curative",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "accurate",
    "surface": "accurate",
    "ipa": {
      "uk": "/ˈak.jʊ.ɹɪt/",
      "us": "/ˈæk.jə.ɹɪt/"
    },
    "pos": "adj",
    "rootIds": [
      "cur"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "精确的，准确的（与事实或标准相符、误差极小）",
    "decomposition": [
      {
        "form": "ac",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·加力"
      },
      {
        "form": "cur",
        "lemma": "cūra / curare（挂念·照料）",
        "type": "root",
        "lang": "latin",
        "coreImage": "挂念·照料"
      },
      {
        "form": "ate",
        "lemma": "-ātus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的·形容词尾"
      }
    ],
    "morphemeGloss": "ad-(朝向、加力) + cur(操心) + -ate(…的)：做事把心用足、一丝不苟 → 精确的、准确的——与事实或标准相符、误差极小",
    "mnemonic": "气象台发布台风路径前，预报员 ad(对着) 卫星云图 cur(核对) 每一个坐标点，误差压到十公里以内才敢签字——这份用足了心的准头，就是 accurate。",
    "examples": [
      {
        "en": "The witness gave an accurate description of the car that fled the scene.",
        "zh": "目击者对逃逸车辆作了准确的描述。"
      }
    ],
    "collocations": [
      "an accurate description",
      "an accurate account of",
      "accurate to within a millimetre"
    ],
    "synonyms": [
      "precise",
      "exact",
      "correct"
    ],
    "antonyms": [
      "inaccurate",
      "erroneous"
    ],
    "cognates": [
      "curator",
      "curative",
      "procure",
      "sinecure"
    ],
    "irregularities": [
      "root-teaching-required：accurate 是 cur(cūra 挂念·照料) 根 B2 入口——ad-(朝向、加力) + cur(操心) 把“精确”还原成“把心用足、一丝不苟”，学生由此第一次看到 cur 不只造 curator(照料藏品的人) 与 curative(照料治好)，还能造 accurate(用足心→准)；先立“准 = 用足了心”，再进 procure(替人操办) 与 sinecure(无须操心) 就能看出这一根一直在讲“心放到哪里、用到几分”。",
      "前缀形变注记：accurate 的 ac- 是 ad- 在 c 前的同化(ad- → ac-，与 accept、accuse 同型)，词源为拉丁 accurātus「用心做好的」；-ate 在此是 -ātus 形容词尾，不是动词后缀，故台账词性为 adj。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'accurate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:accūrātus|tree=1|text=++|etydate=1610}} Compare {{cog|en|cure}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/accurate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "procure",
    "surface": "procure",
    "ipa": {
      "uk": "/pɹəˈkjʊə/",
      "us": "/pɹəˈkjʊɹ/"
    },
    "pos": "v",
    "rootIds": [
      "cur"
    ],
    "cefr": "C1",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "取得，获得（设法弄到）；采购",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "prō-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "替人·向前"
      },
      {
        "form": "cur",
        "lemma": "cūra / curare（挂念·照料）",
        "type": "root",
        "lang": "latin",
        "coreImage": "挂念·照料"
      },
      {
        "form": "e",
        "lemma": "-ēre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词词尾"
      }
    ],
    "morphemeGloss": "prō-(替、代表) + cur(操心照料) + -e(动词)：替别人操心张罗、把东西弄到手 → 取得、获得；机构设法买进 → 采购",
    "mnemonic": "出差前同事托你带一台本地才有的示波器：你 pro(替他) 跑遍三条街 cur(操办) 才买到——这件替人张罗来的设备，就是你 procure 到的。",
    "examples": [
      {
        "en": "The clinic struggled to procure protective gear during the shortage.",
        "zh": "物资短缺期间，这家诊所难以弄到防护装备。"
      }
    ],
    "collocations": [
      "procure supplies for the mission",
      "procure a rare manuscript",
      "procure funding"
    ],
    "synonyms": [
      "obtain",
      "acquire",
      "secure"
    ],
    "cognates": [
      "curator",
      "curative",
      "accurate",
      "sinecure"
    ],
    "irregularities": [
      "边界注记：procure 源自拉丁 prōcūrāre(prō「替人」+ cūrāre「照料、操办」)，本义“替人照管事务”，英语收窄为“设法取得、采购”——“替人操心张罗”到“替人把东西弄来”的语义收窄仍挂在 挂念·照料 意象上，与 sinecure(sine + cura「无须操心」) 正是一正一反：一个替人操办，一个无须操心。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'procure'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*kʷeys-}}\nFrom {{inh|en|enm|procuren}}, from {{der|en|fro|procurer}}, from {{der|en|la-lat|prōcūrō|prōcūrāre|to manage, administer}}, from {{m|la|prō||on behalf of}} + {{m|la|cūrō||to care for}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/procure",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sinecure",
    "surface": "sinecure",
    "ipa": {
      "uk": "/ˈsaɪ.nɪˌkjʊə/",
      "us": "/ˈsaɪ.nəˌkjʊɹ/"
    },
    "pos": "n",
    "rootIds": [
      "cur"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "闲职，挂名职务（有薪水而几乎无实际工作）",
    "decomposition": [
      {
        "form": "sine",
        "lemma": "sine",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "没有·无须"
      },
      {
        "form": "cur",
        "lemma": "cūra / curare（挂念·照料）",
        "type": "root",
        "lang": "latin",
        "coreImage": "挂念·照料"
      },
      {
        "form": "e",
        "lemma": "-a",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "拉丁阴性名词尾"
      }
    ],
    "morphemeGloss": "sine(没有) + cur(操心照料) + -a(名词尾)：无须操心照料的职位 → 闲职、挂名职务——有薪水却不担实际责任",
    "mnemonic": "新同事每天十点到岗、四点喝茶看报，工资照发却没人给他派活——他坐的那把“无须 cur(操心)”的椅子，就是 sinecure。",
    "examples": [
      {
        "en": "After the merger, his directorship became a sinecure with no staff to manage.",
        "zh": "合并之后，他的董事职位成了一份无下属可管的闲职。"
      }
    ],
    "collocations": [
      "a comfortable sinecure",
      "turn the post into a sinecure",
      "a classic sinecure"
    ],
    "synonyms": [
      "cushy job",
      "plum job",
      "berth"
    ],
    "cognates": [
      "curator",
      "curative",
      "accurate",
      "procure"
    ],
    "irregularities": [
      "词源拆读注记：sinecure 直接借自中世纪拉丁语 beneficium sine cūrā「无须照管(灵魂)的圣俸」——sine「没有」+ cūrā「操心、照料」，最初指不用履行牧灵职责却照领薪俸的教职；现代泛指任何“有薪水、无实事”的闲职，cur 仍是“操心”的正面被 sine 取反。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sinecure'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la-ecc|[[sine]] [[cūrā]]|lit=without care}}, {{ellipsis|la-ecc|[[beneficium]] [[sine]] [[cūrā]]|nocat=1|nocap=1|t=benefice without [[cure]] [of souls, i.e. the office of a [[curate]]]}}, formed from {{der|en|la-med|sine|t=without}} + {{m|la-med|cūrā|t=care, charge, cure}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sinecure",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "query",
    "surface": "query",
    "ipa": {
      "uk": "/ˈkwɪə.ɹi/",
      "us": "/ˈkwɪɹ.i/"
    },
    "pos": "n",
    "rootIds": [
      "quer"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "查询，疑问；（数据库的）检索请求",
    "decomposition": [
      {
        "form": "quer",
        "lemma": "quaero / quaesītus（追问·搜寻）",
        "type": "root",
        "lang": "latin",
        "coreImage": "追问·搜寻"
      },
      {
        "form": "y",
        "lemma": "-y",
        "type": "suffix",
        "lang": "other",
        "coreImage": "抽象名词尾"
      }
    ],
    "morphemeGloss": "quer(追问、搜寻) + -y(抽象名词)：一次提出来寻求答案的追问 → 查询、疑问；数据库里一次向系统提出的检索 → 查询请求",
    "mnemonic": "客服电话里你 quer(追问) 了三遍“到底哪天发货”，对方把你的问题编号写进系统——那个被编了号的追问，就是一条 query。",
    "examples": [
      {
        "en": "The analyst ran a query to pull every order placed after midnight.",
        "zh": "分析师运行了一条查询，调出午夜之后的所有订单。"
      }
    ],
    "collocations": [
      "run a database query",
      "a query about delivery",
      "answer the reader’s query"
    ],
    "synonyms": [
      "question",
      "inquiry",
      "search request"
    ],
    "cognates": [
      "conquer",
      "question",
      "inquisition",
      "requisition"
    ],
    "irregularities": [
      "root-teaching-required：query 是 quer(quaero 追问·搜寻) 根 B2 入口——quer(追问) + -y(抽象名词) 把“查询”还原成“一次寻求答案的追问”，学生由此先立 quer = 追问·搜寻，再进 question(quaestiō 核心名词)、inquisition(深入查问)、requisition(正式索取) 就能看出这一家子都在“找答案 / 找东西”，而不是各记各的。",
      "词源形注记：query 是拉丁语 quaere(quaerō 的第二人称单数命令式「去搜寻吧」) 的英语化形式，可能再加 -y 抽象名词尾；命令式本身就是一个“要求对方去查”的追问。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'query'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nAn [[anglicisation]] of {{m|la|quere}}, an obsolete variant form of {{der|en|la|quaere}}, second-person singular present active imperative of {{m|la|quaerō||seek, look for; ask}}; perhaps suffixed with {{m|en|-y|id=abstract noun|t=abstract noun}}. Cognate with {{cog|fr|quérir}}, {{cog|it|chiedere}}, {{cog|pt|querer}}, {{cog|ro|cere}}, and {{cog|es|querer}}. Compare {{m|en|question}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/query",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "conquer",
    "surface": "conquer",
    "ipa": {
      "uk": "/ˈkɒŋkə/",
      "us": "/ˈkɑŋkɚ/"
    },
    "pos": "v",
    "rootIds": [
      "quer"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "征服，攻克；（经努力）赢得",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "全力·彻底"
      },
      {
        "form": "quer",
        "lemma": "quaero / quaesītus（追问·搜寻）",
        "type": "root",
        "lang": "latin",
        "coreImage": "追问·搜寻"
      }
    ],
    "morphemeGloss": "con-(彻底、全力) + quer(搜寻、夺取)：全力去搜取直到到手 → 征服、攻克；付出努力赢得比赛或人心也用这一“夺取”意象",
    "mnemonic": "攻城的士兵 con(全力) 向城墙 quer(搜取)——云梯一架架搭上去，直到城门被撬开的那一刻，他们 conquer(拿下) 了这座城。",
    "examples": [
      {
        "en": "The rebels failed to conquer the fortified capital.",
        "zh": "叛军未能攻克这座设防的首都。"
      }
    ],
    "collocations": [
      "conquer a city",
      "conquer your fears",
      "conquer the market"
    ],
    "synonyms": [
      "defeat",
      "overpower",
      "subdue"
    ],
    "cognates": [
      "query",
      "question",
      "inquisition",
      "requisition"
    ],
    "irregularities": [
      "root-teaching-required：conquer 是 quer 根 B2 锚点——con-(全力) + quer(搜取) 把“征服”还原成“使尽全力去夺取”，学生由此看到 quer 不只造 question(提问)，还能造 conquer(夺取)，一个动嘴问、一个动手夺，却共用“找、取”的同一条根；再进 inquisition / requisition 就不会把它们当孤立的长词。",
      "词义上浮注记：conquaerere 本义“竭力搜求、设法弄到”，古法语 conquerre 收窄为“通过战斗赢得”，现代又泛化到抽象对象(conquer your fears 战胜恐惧、conquer the market 打下市场)；“夺取”的主线未断。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'conquer'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|conqueren}}, from {{der|en|fro|conquerre}}, from {{der|en|la-lat|conquaero|conquaerere|to knock, strike; to search for, procure}}, from {{der|en|la|con-}} + {{m|la|quaero|quaerere|to seek, acquire}}. Displaced native {{ncog|ang|oferwinnan}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/conquer",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "question",
    "surface": "question",
    "ipa": {
      "uk": "/ˈkwɛs.tʃən/",
      "us": "/ˈkwɛs.tʃən/"
    },
    "pos": "n",
    "rootIds": [
      "quer"
    ],
    "cefr": "B2",
    "frequencyRank": 500,
    "difficulty": 1,
    "gloss": "问题，疑问；质询",
    "decomposition": [
      {
        "form": "quer",
        "lemma": "quaero / quaesītus（追问·搜寻）",
        "type": "root",
        "lang": "latin",
        "coreImage": "追问·搜寻"
      },
      {
        "form": "tion",
        "lemma": "-tiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "quer(追问·搜寻，此处取分词词干 ques-) + -tion(行为/结果)：一次寻求答案的搜问 → 问题、疑问；会议上向发言人提出的质询也用这一“追着要答案”的意象",
    "mnemonic": "全班鸦雀无声，你偏要举手把那个没人敢问的 ques(追问)抛给老师——答案落地前的几秒，整个教室都在听；那个问题就是 question。",
    "examples": [
      {
        "en": "The chair paused before answering the senator’s question on funding.",
        "zh": "主席停顿片刻才回答参议员关于拨款的提问。"
      }
    ],
    "collocations": [
      "a question of funding",
      "raise a question about",
      "answer the question directly"
    ],
    "synonyms": [
      "inquiry",
      "query",
      "interrogation"
    ],
    "cognates": [
      "query",
      "conquer",
      "inquisition",
      "requisition"
    ],
    "irregularities": [
      "root-teaching-required：question 是 quer 根 B2 教学锚点——quaes-(quer 的分词词干「搜寻」) + -tion(行为/结果) 把“问题”还原成“一次寻求答案的搜问”，学生由此把天天说的 question 挂到 quaero「追问·搜寻」上，再看 inquisition(深入查问)、requisition(正式索取) 就能认出 ques-/quis- 都是 quer 的分词词干，不再是三个互不相干的长词。",
      "台账 origin=claude-fallback：本词由 Claude 依 originForm quaero / quaesītus 补入，词源引文已在 data/cache/etymology.json 落盘待证据层核验。",
      "词干形变注记：quaes- 是 quaerō 的完成被动分词词干(quaesītus)，与现在词干 quer- 同根；本组 inquisition / requisition 的 quis- 同为这一分词词干，故本根五个词的 root 词素统一记 form quer、lemma quaero / quaesītus，阅读时按 ques-/quis- 识别实际拼写。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'question'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wikidata lexeme|L784}}\nFrom {{inh|en|enm|questioun}}, from {{der|en|xno|questiun}}, from {{der|en|fro|question}}, from {{der|en|la|quaestiōnem}}, accusative of {{m|la|quaestiō||a seeking, investigation, inquiry, question}}, from {{m|la|quaerere||to seek, ask, inquire}},<ref name=\"Cent1911\">{{R:Century}}</ref> of uncertain origin, but possibly from {{der|en|itc-pro|*kʷaizeō}}, from {{der|en|ine-pro|*kʷeh₂-||to acquire}}. {{doublet|en|quest}}.\n\nPartially displaced native {{ncog|ang|āscung}}, whence [[asking]]. Compare also {{cog|gml|quēstie|t=questioning; inquiry}}, {{cog|gmh|questje|t=question}}.\n\n====Noun====\n{{en-noun}}\n\n# A [[worded]] or [[expressed]] [[sentence]], [[phrase]], or only a [[word]] on its own, [[which]] [[asks]] [[for]] [[information]], a [[reply]], or a [[response]]; an [[interrogative]].\n#: {{syn|en|inquiry|enquiry|query|[[interrogation]] (''formal'')}}\n#: {{ux|en|What is your '''question'''?}}\n#* {{RQ:Lincoln Pratt's Patients|chapter=4|passage=I told him about everything I could think of; and what I couldn't think of he did. He asked about six '''questions''' during my yarn, but every '''question''' had a point to it. At the end he bowed and thanked me once more. As a thanker he was main-truck high; I never see anybody so polite.}}\n#* {{quote-av|en|date=2006 Feb 3|writer=w:Graham Linehan|title=w:The IT Crowd|season=1|number=4\n|text=Can I ask you two a '''question'''? / Please, [[Christ]], yes. / How can you two live like this? / How can... / Don't [[google]] the '''question''', Moss!}}\n#* {{RQ:Time|title=Can I Ask Someone if They’re on Ozempic?|author=Angela Haupt|date=Jan 29 2026\n|text=When bodies change quickly or noticeably, assumptions often follow—and so does the desire to ask one potentially fraught '''question''': Did medication play a role?\n|url=https://time.com/7358259/asking-about-ozempic-body-talk/\n|archiveurl=https://web.archive.org/web/20260201212757/https://time.com/7358259/asking-about-ozempic-body-talk/}}\n# A [[subject]] or [[topic]] for [[consideration]] or [[investigation]].\n#: {{syn|en|subject|topic|problem|consideration|proposition}}\n#: {{ux|en|The '''question''' of seniority will be discussed at the meeting.}}\n#: {{ux|en|There was a '''question''' of which material to use.}}\n#: {{ux|en|I've ordered it all, but there’s still the '''question''' of who’s going to pay.}}\n#* {{quote-journal|en|date=14 October 2014 |author=David Malcolm|page=173|title=The Great War Re-Remembered: Allohistory and Allohistorical Fiction|work=The Great War in Post-Memory Literature and Film|editors=Martin Löschnigg; Marzena Sokolowska-Paryz |url= https://books.google.co.nz/books?id=4Y_nBQAAQBAJ |publisher={{w|de Gruyter|Walter de Gruyter GmbH & Co KG.}}|isbn= 9783110363029 |passage= The '''question''' of the plausibility of the counter-factual is seen as key in all three discussions of allohistorical fiction (as it is in Demandt's and Ferguson's examinations of allohistory) (cf. Rodiek 25–26; Ritter 15–16; Helbig 32).}}\n# A doubt or [[challenge]] about the truth, accuracy{{,}} or validity of a matter.\n#: {{syn|en|issue|doubt}}\n#: {{ux|en|His claim to the property has come under '''question'''.}}\n#: {{ux|en|The story is true beyond '''question'''.}}\n#: {{ux|en|He obeyed without '''question'''.}}\n#: {{ux|en|There was no '''question''' of his blaming me for his frustration.}}\n#* {{RQ|en|KJV|JHN|3:25|passage=There arose a '''question''' between some of John's disciples and the Jews about purifying.}}\n#* {{RQ:Bacon Holy War|passage=It is to be to '''question''', whether it be lawful for Christian princes or states to make an invasive war, only and simply for the propagation of the faith.}}\n#* {{RQ:Time|author=Ciara Nugent|title=Can Public Transit Survive the Pandemic? London's New Transport Commissioner Wants You to Believe It Can|date=April 2 2021|passage=The pandemic has not only caused an immediate fall in ticket revenues for the world’s public transit networks—rail ridership in Barcelona, Moscow, Beijing and New York City at times plummeting 80%—in some cities it also has thrown into '''question''' the future of mass urban transportation.|url=https://time.com/5951769/andy-byford-mta-tfl-interview/|accessdate=6 April 2021|archiveurl=https://web.archive.org/web/20210403170844/https://time.com/5951769/andy-byford-mta-tfl-interview/|archivedate=3 April 2021}}\n# A [[proposal]] to a [[meeting]] as a [[topic]] for [[deliberation]].\n#: {{syn|en|proposal}}\n#: {{ux|en|I move that the '''question''' be put to a vote.}}\n# {{lb|en|now|archaic|historical|chiefly|with definite article}} [[interrogation|Interrogation]] by [[torture]].\n#* {{RQ:Smollett Peregrine Pickle|volume=II|chapter=LXXVII|passage=I, not at all ambitious of the crown of martyrdom, resolved to temporize: so that, when I was brought to the '''question''' the second time, I made a solemn recantation {{...}}}}\n#* {{RQ:Macaulay History of England|chapter=2|passage=The Scottish privy council had power to put state prisoners to the '''question'''.}}\n# {{lb|en|obsolete}} [[talk|Talk]]; [[conversation]]; [[speech]].\n#* {{RQ:Shakespeare King Lear|act=IV|scene=iii|passage=Made she no verbal '''question'''?}}\n\n=====Derived terms=====\n<!-- See also {{w|Questionnaire construction}} -->\n{{col4|en|Fermi question|kitbag question|pub quiz question|question of privilege\n|Adriatic Question\n|a question of|counterquestion|metaquestion|midquestion|nonquestion|questionary|questionee|questionful|questionize|requestion|subquestion|unquestionable|unquestionably\n|Armenian Question| binary question|close-ended question|yes-or-no question\n|begging the question\n|beyond question\n|bonus question\n|burning question\n|call into question\n|chicken-or-egg question\n|closed-ended question\n|cross-question|ask a stupid question\n|double-barreled question|first-order question\n|Eastern Question\n|essay question|it's a question of time|it's only a question of time|question master\n|federal question\n|frequently asked questions,FAQ\n|German Question,German question\n|in question| Cripps question\n|indirect question\n|Irish Question|doorknob question\n|Jewish Question|[[$1,000,000 question]]|daft laddie question|Irish question\n|Karelian Question\n|leading question|cash for questions\n|loaded question| complex question\n|multiple-choice question\n|national question\n|no questions asked\n|open question\n|open-ended question\n|out of question\n|out of the question\n|Polish Question\n|pop the question\n|previous question\n|put the question to\n|questionable\n|questionist\n|questionless\n|questionnaire\n|question mark\n|question-master\n|question sheet\n|question stem\n|question time\n|questionwise\n|reverse question\n|rhetorical question\n|Roman Question\n|scaled question\n|Schleswig-Holstein Question\n|tag question\n|toss-up question\n|West Lothian question\n|yes-no question\n|academic question|Armenian question|ask the question|beg the question|beggar the question|call the question|chicken and egg question|chicken or egg question|chicken-and-egg question|closed question|direct question|double-barreled question|Eastern question|elimination question|federal question jurisdiction|good question|I have a question|inverted question mark|Jewish question|Karelian question|million dollar question|million-dollar question|no question|polar question|private notice question|question of fact|question of law|question of time|question period|question tag|question the question|question word|question-begging|Roman question|Schleswig-Holstein question|sixty-four dollar question|sixty-four thousand dollar question|tail question|there are two sides to every question|there's no such thing as a stupid question|trick question|WH-question|wh-question|wife-beating question|without question|yes/no question|questions and commands|shoot first and ask questions later|there are no stupid questions|twenty questions}}\n\n=====Related terms=====\n* {{l|en|query}}\n* {{l|en|quest}}\n\n=====Translations=====\n{{trans-top|sentence, phrase or word}}{{multitrans|data=\n* Abkhaz: {{t|ab|азҵаара}}\n* Afrikaans: {{t+|af|vraag}}\n* Akan: {{t|ak|asɛmmisa}}\n* Albanian: {{t+|sq|pyetje|f}}\n* Altai:\n*: Northern Altai: {{t|atv|сурак}}, {{t|atv|сураг}}\n*: Southern Altai: {{t|alt|сурак}}\n* Amharic: {{t|am|ጥያቄ}}\n* Arabic: {{t+|ar|سُؤَال|m}}\n*: Hijazi Arabic: {{t|acw|سؤال|m|tr=suʔāl}}\n*: South Levantine Arabic: {{t|ajp|سؤال|m|tr=suʔāl}}\n* Aragonese: {{t-needed|an}}\n* Armenian: {{t+|hy|հարց}}\n* Aromanian: {{t|rup|ãntribari|f}}\n* Assamese: {{t|as|প্ৰশ্ন}}\n* Assyrian Neo-Aramaic: {{t-needed|aii}}\n* Asturian: {{t|ast|entruga|f}}, {{t|ast|pregunta|f}}\n* Avar: {{t|av|суал}}\n* Azerbaijani: {{t+|az|sual}}, {{t+|az|soru}}\n* Baluchi: {{t|bal|جست|tr=just}}, {{t|bal|سوال|tr=sawál, suwál}}\n* Bashkir: {{t|ba|һорау}}\n* Basque: {{t|eu|galdera}}, {{t|eu|itaun}}\n* Belarusian: {{t+|be|пыта́нне|n}}, {{t|be|пыта́ньне|n}}\n* Bengali: {{t+|bn|প্রশ্ন|tr=prôśnô}}, {{t+|bn|সওয়াল|tr=śôwal}}\n* Bikol:\n*: Central Bikol: {{t+|bcl|hapot}}\n* Breton: {{t+|br|goulenn|m}}\n* Bulgarian: {{t+|bg|въпро́с|m}}, {{t+|bg|пи́тане|n}}, {{t+|bg|запи́тване|n}}\n* Burmese: {{t+|my|ပုစ္ဆာ}}, {{t+|my|အမေး}}, {{t+|my|မေးခွန်း}}\n* Buryat: {{t|bua|асуудал}}\n* Catalan: {{t+|ca|pregunta|f}}, {{t+|ca|demanda|f}}, {{t+|ca|qüestió|f}}\n* Chamicuro: {{t|ccc|inajpeki}}\n* Chechen: {{t|ce|хаттар}}\n* Cherokee: {{t|chr|ᎠᏛᏛᎲᏍᎩ}}\n* Chichewa: {{t|ny|funso}}\n* Chinese:\n*: Cantonese: {{t|yue|問題}}\n*: Dungan: {{t|dng|вынти}}\n*: Eastern Min: {{t|cdo|問題}}\n*: Hakka: {{t|hak|問題|tr=mun-thì}}\n*: Hokkien: {{t+|nan-hbl|問題|tr=būn-tôe, būn-tê}}\n*: Mandarin: {{t+|cmn|問題}}\n*: Wu: {{t|wuu|問題|tr=6ven-di, 6men-di}}\n* Chukchi: {{t|ckt|пынԓён|tr=pynḷjon}}\n* Chuvash: {{t|cv|ыйту}}\n* Circassian:\n*: West Circassian: {{t|ady|упчӏэ}}\n* Cornish: {{t|kw|govyn|m}}, {{t|kw|kwestyon|m}}\n* Crimean Tatar: {{t|crh|sual}}\n* Czech: {{t+|cs|otázka|f}}\n* Danish: {{t+|da|spørgsmål|n}}\n* Dutch: {{t+|nl|vraag|f}}\n* Elfdalian: {{t|ovd|fråga|f}}\n* Esperanto: {{t+|eo|demando}}\n* Estonian: {{t+|et|küsimus}}\n* Faroese: {{t|fo|spurningur|m}}\n* Finnish: {{t+|fi|kysymys}}\n* French: {{t+|fr|question|f}}\n* Friulian: {{t|fur|domande|f}}\n* Galician: {{t+|gl|pregunta|f}}, {{t+|gl|cuestión|f}}\n* Georgian: {{t|ka|კითხვა}}, {{t|ka|საკითხი}}\n* German: {{t+|de|Frage|f}}, {{t+|de|Anfrage|f}}\n* Greek: {{t+|el|ερώτηση|f}}, {{t+|el|ερώτημα|n}}\n*: Ancient Greek: {{t|grc|ἐρώτημα|n}}, {{t|grc|ἐρώτησις|f}}\n*: Tsakonian: {{t|tsd|ερώκηση|f}}, {{t|tsd|ρώκημα|n}}\n* Greenlandic: {{t|kl|apeqqut}}\n* Gujarati: {{t|gu|પ્રશ્ન}}\n* Hanunoo: {{t|hnn|adliw}} {{qualifier|literary}}\n* Hausa: {{t+|ha|tambaya}}\n* Hawaiian: {{t|haw|nīnau}}, {{t|haw|ui}}\n* Hebrew: {{t+|he|שְׁאֵלָה|f|tr=she'elá}}\n* Hindi: {{t+|hi|प्रश्न|m}}, {{t+|hi|सवाल|m}}\n* Hmong:\n*: White Hmong: {{t|mww|lo lus noog}}\n* Hungarian: {{t+|hu|kérdés}}\n* Hunsrik: {{t|hrx|Froh|f}}\n* Icelandic: {{t+|is|spurning|f}}, {{t|is|spursmál|n}}\n* Ido: {{t+|io|questiono}}\n* Igbo: {{t-needed|ig}}\n* Indonesian: {{t+|id|pertanyaan}}, {{t+|id|soal}}\n* Interlingua: {{t|ia|question}}\n* Irish: {{t+|ga|ceist|f}}\n* Italian: {{t+|it|domanda|f}}\n* Japanese: {{t+|ja|質問|tr=しつもん, shitsumon}}\n* Javanese: {{t-needed|jv}}\n* Jeju: {{t|jje|질문}}\n* Kalmyk: {{t|xal|сурвр}}\n* Kannada: {{t+|kn|ಪ್ರಶ್ನೆ}}\n* Kapampangan: {{t|pam|kutang}}\n* Karachay-Balkar: {{t|krc|соруу|tr=soruw}}\n* Karakalpak: {{t|kaa|soraw}}, {{t|kaa|sawal}}\n* Kashmiri: {{t-needed|ks}}\n* Kazakh: {{t|kk|сұрақ}}, {{t|kk|сұрау}}, {{t+|kk|сауал}}\n* Khakas: {{t|kjh|сурағ}}, {{t|kjh|сурығ}}\n* Khmer: {{t+|km|សំនួរ}}\n* Khotanese: {{t|kho|brāska-}}\n* Korean: {{t+|ko|질문(質問)}}\n* Koryak: {{t|kpy|пыӈлон|tr=pəŋlon}}\n* Kumyk: {{t|kum|сорав|tr=}}, {{t|kum|суал|tr=}}\n* Kurdish:\n*: Central Kurdish: {{t|ckb|پرسیار}}\n*: Northern Kurdish: {{t+|kmr|pirs|f}}, {{t+|kmr|pirsiyar|f}}, {{t+|kmr|siwal|f}}\n* Kyrgyz: {{t+|ky|суроо}}\n* Ladino: {{t|lad|פריגונטה|tr=pregunto}}\n* Lao: {{t|lo|ຄຳຖາມ}}\n* Latin: {{t|la|rogātiō|f}}\n* Latvian: {{t|lv|jautājums|m}}\n* Lezgi: {{t|lez|суал}}, {{t|lez|жузна}}\n* Lithuanian: {{t+|lt|klausimas|m}}\n* Livonian: {{t|liv|kizzimi}}\n* Lombard: {{t|lmo|questión|f}}\n* Luxembourgish: {{t+|lb|Fro|f}}\n* Macedonian: {{t+|mk|прашање|n}}\n* Malagasy: {{t+|mg|fanontaniana}}\n* Malay: {{t+|ms|soalan}}, {{t+|ms|pertanyaan}}, {{t+|ms|tanya}}\n* Malayalam: {{t+|ml|ചോദ്യം}}\n* Maltese: {{t|mt|kwistjoni|f}}, {{t|mt|mistoqsija|f}}\n* Māori: {{t|mi|pātai}}, {{t|mi|ui}}, {{t|mi|whakaui}}\n* Marathi: {{t|mr|प्रश्न}}\n* Middle English: {{t|enm|questioun}}, {{t|enm|frain}}, {{t|enm|fraign}}\n* Mirandese: {{t-needed|mwl}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|асуудал}}\n* Navajo: {{t|nv|naʼídíkid}}\n* Nepali: {{t|ne|प्रश्न}}\n* Norman: {{t|nrf|tchestchion|f}}\n* Norwegian:\n*: Bokmål: {{t+|nb|spørsmål|n}}\n*: Nynorsk: {{t|nn|spørsmål|n}}\n* Occitan: {{t+|oc|question|f}}\n* Odia: {{t+|or|ପ୍ରଶ୍ନ}}\n* Old Church Slavonic:\n*: Cyrillic: {{t|cu|пытаниѥ|n}}, {{t|cu|въпросъ|m}}\n* Old East Slavic: {{t|orv|пытаниѥ|n}}\n* Old English: {{t|ang|āscung|f}}\n* Oromo: {{t|om|gaaffii}}\n* Ossetian: {{t|os|фарста}}, {{t|os|фарст}}\n* Pannonian Rusyn: {{t|rsk|питанє|n}}\n* Pashto: {{t+|ps|پوښتنه|f|tr=poṣtëna}}, {{t+|ps|سوال|m|tr=swāl}}, {{t|ps|مسأله|f|tr=masala}}\n* Persian:\n*: Dari: {{t|prs|پُرْسِش}}, {{t|prs|سُؤَال}}\n*: Iranian Persian: {{t|fa-ira|پُرْسِش}}, {{t|fa-ira|سُؤال}}\n*: Middle Persian: {{t|pal|tr-pursišn}}\n* Polish: {{t+|pl|pytanie|n}}\n* Portuguese: {{t+|pt|questão|f}}, {{t+|pt|pergunta|f}}\n* Punjabi: {{t+|pa|ਸਵਾਲ}}, {{t|pa|ਪ੍ਰਸ਼ਨ|m}}\n* Romanian: {{t+|ro|întrebare|f}}\n* Romansh: {{t|rm|dumonda|f}}\n* Russian: {{t+|ru|вопро́с|m}}\n* Sami:\n*: Northern Sami: {{t|se|gažaldat}}, {{t|se|jearaldat}}\n*: Skolt Sami: {{t|sms|kõõččmoš}}\n*: Southern Sami: {{t|sma|gyhtjelasse}}\n* Sanskrit: {{t+|sa|प्रश्न}}, {{t+|sa|पृच्छा|f}}\n* Scots: {{t|sco|quaisten}}\n* Scottish Gaelic: {{t|gd|ceist|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|пи́та̄ње|n}}\n*: Latin: {{t+|sh|pítānje|n}}\n* Shor: {{t|cjs|сурағ|tr=surağ}}\n* Sicilian: {{t+|scn|dumanna|f}}, {{t+|scn|dimanna|f}}, {{t+|scn|dimanna|f}}, {{t+|scn|dumanna|f}}\n* Sindhi: {{t-needed|sd}}\n* Sinhalese: {{t|si|ප්‍රශ්‍නය}}\n* Slovak: {{t+|sk|otázka|f}}\n* Slovene: {{t+|sl|vprašanje|n}}\n* Somali: {{t-needed|so}}\n* Spanish: {{t+|es|pregunta|f}}, {{t+|es|cuestión|f}}, {{t+|es|interrogante|mf}}\n* Swahili: {{t+|sw|swali}}\n* Swedish: {{t+|sv|fråga|c}}, {{t+|sv|spörsmål|n}}, {{t|sv|spörjning|c}}\n* Tabasaran: {{t|tab|суал}}\n* Tagalog: {{t+|tl|tanong}}\n* Tajik: {{t|tg|пурсиш}}, {{t+|tg|савол}}\n* Tamil: {{t+|ta|கேள்வி}}, {{t+|ta|வினா}}\n* Taos: {{t|twf|cìakǫʼóna}}\n* Tatar: {{t|tt|сорау}}\n* Telugu: {{t+|te|ప్రశ్న}}\n* Thai: {{t+|th|คำถาม}}\n* Tokelauan: {{t|tkl|fehili}}\n* Tibetan: {{t|bo|དོགས་གནད}}\n* Tigrinya: {{t|ti|ሕቶ}}\n* Tocharian B: {{t|txb|prāśśäṃ}}\n* Turkish: {{t+|tr|soru}}, {{t|tr|sival}}\n* Turkmen: {{t|tk|sorag}}, {{t|tk|sowal}}\n* Tuvan: {{t|tyv|айтырыг}}\n* Udmurt: {{t|udm|юан}}\n* Ukrainian: {{t+|uk|пита́ння|n}}\n* Ulithian: {{t|uli|kassi}}\n* Urdu: {{t|ur|سَوال|m}}\n* Uyghur: {{t|ug|سوئال}}, {{t|ug|سوراق}}\n* Uzbek: {{t+|uz|soʻroq}}, {{t+|uz|savol}}\n* Venetan: {{t|vec|dimanda|f}}\n* Vietnamese: {{t+|vi|câu hỏi}} ( {{t|vi|句𠳨}})\n* Volapük: {{t+|vo|säk}}\n* Walloon: {{t+|wa|kession|f}}\n* Waray-Waray: {{t|war|paki-ana}}, {{t|war|pangutana}}\n* Welsh: {{t+|cy|cwestiwn|m}}\n* Yakut: {{t|sah|ыйытыы}}\n* Yiddish: {{t|yi|פֿראַגע|f}}\n* Yoruba: {{t|yo|ìbéèrè}}\n* Yup'ik: {{t|esu|apyun}}\n{{trans-bottom}}\n\n{{trans-top-see|subject or topic|topic}}\n* Arabic: {{t+|ar|مَسْأَلَة|f}}\n* Armenian: {{t+|hy|հարց}}\n* Azerbaijani: {{t+|az|məsələ}}, {{t+|az|mövzu}}, {{t+|az|məqam}}, {{t|az|mətləb}}\n* Belarusian: {{t+|be|пыта́нне|n}}\n* Bengali: {{t+|bn|বিষয়}}, {{t+|bn|প্রসঙ্গ|tr=prôśôṅgô}}\n* Bulgarian: {{t+|bg|въпро́с|m}}, {{t+|bg|предме́т|m}}\n* Catalan: {{t+|ca|tema|m}}, {{t+|ca|assumpte|m}}, {{t+|ca|qüestió|f}}\n* Comorian:\n*: Ngazidja Comorian: {{t|zdj|suäla|c5|c6}}\n* Czech: {{t+|cs|otázka}}, {{t+|cs|téma}}\n* Danish: {{t+|da|spørgsmål|n}}\n* Dutch: {{t+|nl|thema|n}}, {{t+|nl|kwestie|f}}\n* Esperanto: {{t+|eo|temo}}\n* Finnish: {{t+|fi|kysymys}}, {{t+|fi|kyse}}\n* French: {{t+|fr|question|f}}\n* Georgian: {{t|ka|საკითხი}}\n* German: {{t+|de|Frage|f}}\n* Gothic: {{t|got|𐍃𐍉𐌺𐌽𐍃|f}}\n* Greek: {{t+|el|ερώτημα}}\n* Hebrew: {{t+|he|שְׁאֵלָה|f|tr=sh'elá}}\n* Hindi: {{t+|hi|विषय|m}}\n* Hungarian: {{t+|hu|téma}}, {{t+|hu|tárgy}}, {{t+|hu|kérdés}}, {{t+|hu|ügy}}\n* Irish: {{t+|ga|ceist|f}}\n* Italian: {{t+|it|questione}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|pirs|f}}\n* Macedonian: {{t+|mk|прашање|n}}\n* Malay: {{t|ms|persoalan}}\n* Māori: {{t|mi|marau}}\n* Middle English: {{t|enm|questioun}}\n* Norman: {{t|nrf|tchestchion|f}}\n* Persian: {{t+|fa|مَسْئَلِه|tr=masa'le}}\n* Polish: {{t+|pl|kwestia|f}}\n* Portuguese: {{t+|pt|questão|f}}, {{t+|pt|tema|m}}\n* Punjabi: {{t|pa|ਪ੍ਰਸ਼ਨ|m}}\n* Russian: {{t+|ru|вопро́с|m}}, {{t+|ru|предме́т|m}}\n* Slovene: {{t+|sl|vprašanje|n}}\n* Spanish: {{t+|es|tema|m}}, {{t+|es|asunto|m}}, {{t+|es|cuestión|f}}\n* Swahili: {{t+|sw|swali}}\n* Swedish: {{t+|sv|fråga|c}}\n* Tajik: {{t|tg|масъала}}\n* Ukrainian: {{t+|uk|пита́ння|n}}\n{{trans-bottom}}\n\n{{trans-top-see|doubt or challenge|doubt}}\n* Armenian: {{t+|hy|հարց}}\n* Bengali: {{t+|bn|সন্দেহ|tr=śôndehô}}\n* Bulgarian: {{t+|bg|съмне́ние|n}}\n* Catalan: {{t+|ca|qüestió|f}}, {{t+|ca|dubte|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|疑問|tr=yíwèn}}, {{t+|cmn|質詢|tr=zhìxún}}, {{t+|cmn|质问}}, {{t+|cmn|质疑}}\n* Danish: {{t+|da|spørgsmål|n}}\n* Dutch: {{t+|nl|twijfel|m}}\n* Esperanto: {{t+|eo|dubo}}\n* Finnish: {{t+|fi|kysymys}}, {{t+|fi|epäilys}}\n* French: {{t+|fr|doute|m}}\n* Georgian: {{t|ka|ეჭვი}}, {{t|ka|შეკითხვა}}\n* German: {{t+|de|Frage|f}}, {{t+|de|Zweifel|m}}\n* Greek: {{t+|el|απορία|f}}\n* Hindi: {{t+|hi|संदेह|m}}\n* Hungarian: {{t+|hu|kétség}}, {{t+|hu|kétely}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|pirs|f}}\n* Macedonian: {{t|mk|сомнеж|m}}, {{t|mk|сомнение|n}}, {{t|mk|сомневање|n}}\n* Māori: {{t|mi|urupounamu}}\n* Middle English: {{t|enm|questioun}}\n* Portuguese: {{t+|pt|questão|f}}\n* Russian: {{t+|ru|сомне́ние|n}}\n* Slovene: {{t+|sl|vprašanje|n}}\n* Spanish: {{t+|es|cuestión|f}}, {{t+|es|incógnita|f}}, {{t+|es|interrogante|m|f}}\n* Swahili: {{t+|sw|swali}}\n* Swedish: {{t+|sv|tvivel|n}}\n* Tamil: {{t+|ta|ஐயம்}}\n{{trans-bottom}}\n\n{{trans-top-see|proposal to a meeting as a topic for discussion and vote|motion}}\n* Bulgarian: {{t+|bg|пи́тане|n}}\n* Catalan: {{t+|ca|qüestió|f}}, {{t+|ca|assumpte|m}}, {{t+|ca|proposta|f}}, {{t+|ca|moció|f}}\n* Danish: {{t+|da|spørgsmål|n}}\n* Dutch: {{t+|nl|motie|f}}\n* Esperanto: {{t|eo|propono}}\n* Finnish: {{t+|fi|asia}}\n* French: {{t+|fr|motion|f}}\n* Georgian: {{t|ka|საკითხი}}\n* German: {{t+|de|Frage|f}}, {{t+|de|Anfrage|f}}\n* Greek: {{t+|el|ερώτημα}}\n* Hungarian: {{t+|hu|javaslat}}, {{t+|hu|indítvány}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|pirs|f}}, {{t+|kmr|mijar|f}}, {{t+|kmr|babet|m|f}}\n* Macedonian: {{t+|mk|прашање|n}}\n* Malay: {{t+|ms|pertanyaan}}\n* Slovene: {{t+|sl|vprašanje|n}}\n* Spanish: {{t+|es|cuestión|f}}, {{t+|es|asunto|m}}, {{t+|es|tema|m}}\n{{trans-bottom}}\n\n{{trans-top|interrogation by torture}}\n* Catalan: {{t|ca|interrogatori|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|拷问}}, {{t+|cmn|审问}}, {{t+|cmn|审讯}}\n* Finnish: {{t+|fi|kidutus}}\n* French: {{t+|fr|question|f}}\n* Greek: {{t+|el|ανάκριση|f}}\n* Hungarian: {{t+|hu|kihallgatás}}, {{t+|hu|vallatás}}\n* Polish: {{t+|pl|przesłuchanie|n}}\n* Russian: {{t+|ru|допро́с|m}}\n}}\n{{trans-bottom}}\n\n{{trans-see|talk; conversation; speech|talk|conversation|speech}}\n\n{{checktrans-top}}\n* Crimean Tatar: {{t-check|crh|sual}} <!-- was under \"something unknown\" -->\n* Dutch: {{t+check|nl|vraag|f}} <!-- was under \"something unknown\" -->\n* Icelandic: {{t+check|is|spurning}}\n* Romanian: {{t+check|ro|întrebare|f}}\n* Swahili: {{t+check|sw|swali}} <!-- was under \"something unknown\" -->\n* Telugu: {{t+check|te|ప్రశ్న}}\n* Turkish: {{t+check|tr|soru}}, {{t+check|tr|soru işareti}} <!-- was under \"something unknown\" -->\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/question",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "inquisition",
    "surface": "inquisition",
    "ipa": {
      "uk": "/ˌɪŋkwɪˈzɪʃən/",
      "us": "/ˌɪŋkwɪˈzɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "quer"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "彻底查问，审讯；（历史上的）宗教裁判所",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向内·深入"
      },
      {
        "form": "quer",
        "lemma": "quaero / quaesītus（追问·搜寻）",
        "type": "root",
        "lang": "latin",
        "coreImage": "追问·搜寻"
      },
      {
        "form": "ition",
        "lemma": "-itiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·过程名词"
      }
    ],
    "morphemeGloss": "in-(向内、深入) + quis-(quer 的分词词干「搜查」) + -ition(行为/过程)：向内一层层查问到底 → 彻底查问、审讯；中世纪由教会主持的审讯机构 → 宗教裁判所",
    "mnemonic": "海关把你的箱子翻了个底朝天，in(往里) 一层层 quer(查)——连夹层都撬开核对，这种查到骨头里的问法，就是 inquisition。",
    "examples": [
      {
        "en": "The commission launched an inquisition into the council’s contracting practices.",
        "zh": "委员会对市议会的合同做法展开了彻底调查。"
      }
    ],
    "collocations": [
      "launch an inquisition into",
      "a court of inquisition",
      "face a full inquisition"
    ],
    "synonyms": [
      "investigation",
      "interrogation",
      "inquiry"
    ],
    "cognates": [
      "query",
      "conquer",
      "question",
      "requisition"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：本词由 Claude 依 originForm quaero / quaesītus 补入，词源引文已在 data/cache/etymology.json 落盘待证据层核验。",
      "义项分层注记：inquisition 的“彻底查问”义(an inquisition into corruption 腐败彻查) 是普通用法；“宗教裁判所”(the Spanish Inquisition 西班牙宗教裁判所) 是历史专名，其迫害色彩由专名带入，不是 in- + quis- + -ition 的构词本义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'inquisition'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|fro|inquisicion}}, from {{uder|en|la|inquisitio}}, from {{m|la|inquirere}}. The sense implying persecution is influenced by the name of the [[Spanish Inquisition]], which is a cardinal exemplar of government inquisitions that give inquisitions [[give a bad name|a bad name]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/inquisition",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "requisition",
    "surface": "requisition",
    "ipa": {
      "uk": "/ˌɹɛkwɪˈzɪʃən/",
      "us": "/ˌɹɛkwɪˈzɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "quer"
    ],
    "cefr": "C2",
    "frequencyRank": 30000,
    "difficulty": 3,
    "gloss": "正式要求，征用；征用令",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "再次·追回"
      },
      {
        "form": "quer",
        "lemma": "quaero / quaesītus（追问·搜寻）",
        "type": "root",
        "lang": "latin",
        "coreImage": "追问·搜寻"
      },
      {
        "form": "ition",
        "lemma": "-itiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·过程名词"
      }
    ],
    "morphemeGloss": "re-(再次、追回) + quis-(quer 的分词词干「索取」) + -ition(行为/过程)：正式追着要回或要来一样东西 → 正式要求、征用；军方或政府签发的征用令也叫 requisition",
    "mnemonic": "部队进村征粮，军需官 re(追着要) 村长 quer(交出) 仓库钥匙，并当场写下一张盖章的 requisition——那张纸一亮，东西就是官方的了。",
    "examples": [
      {
        "en": "The council issued a requisition for the empty warehouse by the station.",
        "zh": "市议会签发了征用令，征用车站旁那座空仓库。"
      }
    ],
    "collocations": [
      "issue a requisition",
      "a requisition for supplies",
      "by official requisition"
    ],
    "synonyms": [
      "demand",
      "compulsory purchase",
      "levy"
    ],
    "cognates": [
      "query",
      "conquer",
      "question",
      "inquisition"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：本词由 Claude 依 originForm quaero / quaesītus 补入，词源引文已在 data/cache/etymology.json 落盘待证据层核验。",
      "词义收窄注记：requisitio 本义“再三搜求、提出要求”，英语收窄为官方与军事语境的“正式征用”(issue a requisition 签发征用令、requisition supplies 征调物资)——“正式追着要来”的主线未变，仍是 re-(再次) + quis-(索取)。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'requisition'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|requisicion}}, from {{der|en|fro|requisicion}}, from {{der|en|la-med|requisitio}}. {{surf|+suf|en|requisite|ion|alt1=requisit(e)}}<!-- or {{suf|en|require|ition}} in parallel to {{m|en|acquisition}}[Needs to be reformatted.]-->.",
      "sourceUrl": "https://en.wiktionary.org/wiki/requisition",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diameter",
    "surface": "diameter",
    "ipa": {
      "uk": "/daɪˈæmɪtə(ɹ)/",
      "us": "/daɪˈæmɪdɚ/"
    },
    "pos": "n",
    "rootIds": [
      "meter"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "直径；对径",
    "decomposition": [
      {
        "form": "dia",
        "lemma": "διά",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "穿过·横贯"
      },
      {
        "form": "meter",
        "lemma": "μέτρον（度量·标尺）",
        "type": "root",
        "lang": "greek",
        "coreImage": "度量·标尺"
      }
    ],
    "morphemeGloss": "dia-(穿过、横贯) + meter(度量)：从圆的一边量到另一边、穿过圆心的那条量线 → 直径",
    "mnemonic": "量一个井盖：尺子 dia(横穿) 整个圆面，从这头量到那头——这条穿过圆心的量线，就是 diameter。",
    "examples": [
      {
        "en": "The pipe has an internal diameter of exactly twelve centimetres.",
        "zh": "这根管子的内径恰好是十二厘米。"
      }
    ],
    "collocations": [
      "the diameter of a circle",
      "an internal diameter",
      "a tube with a large diameter"
    ],
    "synonyms": [
      "bore",
      "width across"
    ],
    "cognates": [
      "perimeter",
      "parameter",
      "chronometer",
      "hexameter"
    ],
    "irregularities": [
      "root-teaching-required：diameter 是 meter(μέτρον 度量·标尺) 根 B2 入口——dia-(穿过) + meter(度量) 把“直径”还原成“横穿圆心量出来的那条线”，学生由此先立 meter = 量，再进 perimeter(绕外围量)、parameter(参照量)、chronometer(量时间) 与 hexameter(量六个音步) 就有共同抓手，而不会把 -meter 一律读成长度单位“米”。",
      "单位假友警示：-meter 在 diameter / perimeter 里是“量”，不是“米”；kilometre 的 -metre 才是长度单位，两者同形不同义，教学须点破。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diameter'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:uder|fro:diametre<ety:uder<la:diametros>>|tree=1}}\nFrom {{uder|en|fro|diametre}} (French {{m|fr|diamètre}}), from {{uder|en|la|diametros}}, from {{uder|en|grc|διάμετρος}} ({{m|grc|γραμμή}}) (''diametros grammē'', “line measuring across”), from {{m|grc|διά||across}} + {{m|grc|μέτρον||measure}}. {{surf|en|dia-|-meter}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/diameter",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "perimeter",
    "surface": "perimeter",
    "ipa": {
      "uk": "/pɪˈɹɪm.ɪ.tə/",
      "us": "/pəˈɹɪm.ɪ.təɹ/"
    },
    "pos": "n",
    "rootIds": [
      "meter"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "周长；（场地的）外围边界",
    "decomposition": [
      {
        "form": "peri",
        "lemma": "περί",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "绕…周围"
      },
      {
        "form": "meter",
        "lemma": "μέτρον（度量·标尺）",
        "type": "root",
        "lang": "greek",
        "coreImage": "度量·标尺"
      }
    ],
    "morphemeGloss": "peri-(绕着周围) + meter(度量)：绕图形外围量一圈得到的长度 → 周长；一圈围起来的边界 → （场地的）外围",
    "mnemonic": "操场跑步时你 peri(绕着) 跑道外沿走了一整圈，数出四百米——这圈绕外围量出来的长度，就是 perimeter。",
    "examples": [
      {
        "en": "The guard patrolled the perimeter of the compound every hour.",
        "zh": "警卫每小时巡逻一次大院外围。"
      }
    ],
    "collocations": [
      "the perimeter of the field",
      "perimeter defence",
      "a security perimeter"
    ],
    "synonyms": [
      "circumference",
      "boundary",
      "outer edge"
    ],
    "cognates": [
      "diameter",
      "parameter",
      "chronometer",
      "hexameter"
    ],
    "irregularities": [
      "root-teaching-required：perimeter 是 meter 根 B2 锚点——peri-(绕周围) + meter(度量) 把“周长”还原成“绕外围量一圈”，与 dia-(穿过) + meter 的 diameter 正好一横一围；学生由此看出 -meter 是“量”不是“米”，再进 chronometer / hexameter 就不会被单位后缀误导。",
      "一词两向：perimeter 既指几何“周长”，也指场地“外围边界 / 警戒圈”(the perimeter of the airfield 机场外围)——两者都来自 peri-(绕一圈) + meter(量)，一个是量出的一圈，一个是圈出来的那条线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'perimeter'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|perimetros}}, {{uder|en|grc|περίμετρος}}.  Equivalent to {{prefix|en|peri-|meter}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/perimeter",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "parameter",
    "surface": "parameter",
    "ipa": {
      "uk": "/pəˈɹæm.ɪ.tə/",
      "us": "/pəˈɹæm.ə.tɚ/"
    },
    "pos": "n",
    "rootIds": [
      "meter"
    ],
    "cefr": "C1",
    "frequencyRank": 5000,
    "difficulty": 2,
    "gloss": "参数，参量；（限定操作的）限制因素",
    "decomposition": [
      {
        "form": "para",
        "lemma": "παρά",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "在旁边·参照"
      },
      {
        "form": "meter",
        "lemma": "μέτρον（度量·标尺）",
        "type": "root",
        "lang": "greek",
        "coreImage": "度量·标尺"
      }
    ],
    "morphemeGloss": "para-(在旁边、参照) + meter(度量)：放在一边作为参照的量 → 参数、参量；引申为限定做法的尺度 → 限制因素",
    "mnemonic": "调咖啡机：你 para(对照着) 说明书上的刻度 meter(量) 出水温与粉量——每个被摆在旁边当参照的刻度，就是一个 parameter。",
    "examples": [
      {
        "en": "Engineers adjusted the cooling parameter until the reactor stabilized.",
        "zh": "工程师调整了冷却参数，直到反应堆稳定下来。"
      }
    ],
    "collocations": [
      "a key parameter",
      "define each parameter",
      "the parameter in question"
    ],
    "synonyms": [
      "variable",
      "constraint",
      "specification"
    ],
    "cognates": [
      "diameter",
      "perimeter",
      "chronometer",
      "hexameter"
    ],
    "irregularities": [
      "义项漂移注记：parameter 源自希腊 παρά(在旁边) + μέτρον(量)，本义“辅助测量的参照量”，现代计算与工程中指可调的“参数”；日常语境又泛化为“行事的边界”(within the parameters of the law 在法律限度内)，两个义项都保留“摆在旁边供参照的量”这一内核。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'parameter'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|paramètre}}, from {{der|en|la-new|parametrum||parameter}}, from {{der|en|grc|παρα-||beside}} + {{m|grc|μέτρον||measure}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/parameter",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "chronometer",
    "surface": "chronometer",
    "ipa": {
      "uk": "/kɹəˈnɒm.ə.tə(ɹ)/",
      "us": "/krə(ʊ)ˈnɒmɪtər/"
    },
    "pos": "n",
    "rootIds": [
      "meter"
    ],
    "cefr": "C1",
    "frequencyRank": 35000,
    "difficulty": 2,
    "gloss": "精密计时器；航海天文钟",
    "decomposition": [
      {
        "form": "chrono",
        "lemma": "χρόνος",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "时间"
      },
      {
        "form": "meter",
        "lemma": "μέτρον（度量·标尺）",
        "type": "root",
        "lang": "greek",
        "coreImage": "度量·标尺"
      }
    ],
    "morphemeGloss": "chrono-(时间) + meter(度量、计量装置)：计量时间的精密装置 → 精密计时器；历史上特指航海用的高精度天文钟",
    "mnemonic": "十九世纪的远洋船上，航海官每天上弦两次，生怕 chronometer 慢一秒——它一偏，船在海上的经度就错开半英里；这台 chrono(量时间) 的机器，全船的命都押在上面。",
    "examples": [
      {
        "en": "The navigator compared the ship’s chronometer with the radio time signal.",
        "zh": "航海员把船上的精密计时器与无线电报时信号作了比对。"
      }
    ],
    "collocations": [
      "a marine chronometer",
      "the ship’s chronometer",
      "restore an antique chronometer"
    ],
    "synonyms": [
      "precision timepiece",
      "timekeeper"
    ],
    "cognates": [
      "diameter",
      "perimeter",
      "parameter",
      "hexameter"
    ],
    "irregularities": [
      "构词模板注记：chrono-(χρόνος 时间) + -meter(μέτρον 量) 是“量某物的装置”标准模板，同模板还有已落盘的 chronology(chrono + -logy 时间学)、synchronize(syn- + chron 同时)——chrono 永远是“时间”，meter 在此处是“计量装置”而非长度单位。",
      "词义收窄注记：chronometer 泛指高精度计时器，特指十九世纪以来用于航海定位的精密天文钟(marine chronometer)；现代 GPS 取代了它的导航职能，但“量时间的精密机器”这一构词义未变。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'chronometer'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{af|en|chrono-|-meter}}, possibly after the model of earlier {{der|en|fr|chronomètre||[[metronome]]}}, ultimately from {{der|en|grc|χρόνος||[[time]]}} + {{m|grc|μέτρον||[[meter]], [[measuring]] [[device]]}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/chronometer",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hexameter",
    "surface": "hexameter",
    "ipa": {
      "uk": "/hɛkˈsæmɪtə(ɹ)/",
      "us": "/hɛkˈsæmɪtə(ɹ)/"
    },
    "pos": "n",
    "rootIds": [
      "meter"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "六音步诗行（古典史诗常用格律）",
    "decomposition": [
      {
        "form": "hexa",
        "lemma": "ἕξ",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "六"
      },
      {
        "form": "meter",
        "lemma": "μέτρον（度量·标尺）",
        "type": "root",
        "lang": "greek",
        "coreImage": "度量·标尺"
      }
    ],
    "morphemeGloss": "hexa-(六) + meter(度量、音步计量)：以六个音步量出的诗行 → 六音步；古典史诗(如《奥德赛》)常用的标准格律",
    "mnemonic": "拉丁语课上老师 hexa(数着) 手指带读维吉尔：da-DUM-da-DUM……数满六下一换行——这一行被数成六拍的诗，就是 hexameter。",
    "examples": [
      {
        "en": "Homer’s epics were composed in Greek hexameter, not in rhyme.",
        "zh": "荷马史诗用的是希腊六音步，而不是押韵体。"
      }
    ],
    "collocations": [
      "dactylic hexameter",
      "a line of hexameter",
      "compose in hexameter"
    ],
    "synonyms": [
      "six-foot verse",
      "heroic verse"
    ],
    "cognates": [
      "diameter",
      "perimeter",
      "parameter",
      "chronometer"
    ],
    "irregularities": [
      "格律术语注记：hexameter 的 meter 不是“长度”而是“音步(foot)”——一个音步是一组轻重音的度量单位，hexa-(六) 计的是六个音步；这与 diameter / perimeter 的空间度量同用 μέτρον，只是量的对象从长度换成了节奏。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hexameter'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|grc|ἑξάμετρος}}. Equivalent to {{prefix|en|hexa|meter}}. {{piecewise doublet|en|sexameter}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hexameter",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "enumerate",
    "surface": "enumerate",
    "ipa": {
      "uk": "/ɪˈnjuː.məˌɹeɪt/",
      "us": "/ɪˈn(j)u.məˌɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "numer"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "列举，逐一点数",
    "decomposition": [
      {
        "form": "e",
        "lemma": "ex-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "逐条·向外"
      },
      {
        "form": "numer",
        "lemma": "numerus（数目·计数）",
        "type": "root",
        "lang": "latin",
        "coreImage": "数目·计数"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "e-(= ex- 逐条、向外) + numer(计数) + -ate(动词)：把数目一条条向外数出来 → 列举、逐一点数",
    "mnemonic": "搬家那天你 e(逐条) numer(数)：一箱书、两箱衣服、三箱锅碗……每报一个数就打一个勾——这种一件件数出来报上去的动作，就是 enumerate。",
    "examples": [
      {
        "en": "In the appendix, the authors enumerate the steps a clinic must follow after a data breach.",
        "zh": "在附录中，作者逐条列举了诊所发生数据泄露后必须采取的步骤。"
      }
    ],
    "collocations": [
      "enumerate the reasons",
      "carefully enumerate each item",
      "enumerate the rights of tenants"
    ],
    "synonyms": [
      "list",
      "itemize",
      "name one by one"
    ],
    "cognates": [
      "innumerable",
      "innumerate",
      "supernumerary",
      "numeracy"
    ],
    "irregularities": [
      "词干注记：enumerate 源自拉丁 ēnumerō(ex-「逐条」+ numerāre「计数」)，-ate 为动词后缀；教学可把“列举”直接画成一条条打勾的清单，再对照名词 enumeration。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'enumerate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:ēnumerātus|tree=1}}\n{{etydate|r|1600|1650}}; {{bor+|en|la|ēnumerātus|nocap=1}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la|ēnumerō}}, see {{af|en|-ate|id1=verb|pos1=verb-forming suffix}} and {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}}. Participial usage of the [[#Adjective|adjective]] up until {{w|Early Modern English}}. <!--using the very same wording as on other pages for consistency's sake, might have to be change altogether-->",
      "sourceUrl": "https://en.wiktionary.org/wiki/enumerate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "innumerable",
    "surface": "innumerable",
    "ipa": {
      "uk": "/ɪˈnjuːməɹ.əbəl/",
      "us": "/ɪˈnuːməɹ.əbəl/"
    },
    "pos": "adj",
    "rootIds": [
      "numer"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "数不清的，无数的",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "不·否定"
      },
      {
        "form": "numer",
        "lemma": "numerus（数目·计数）",
        "type": "root",
        "lang": "latin",
        "coreImage": "数目·计数"
      },
      {
        "form": "able",
        "lemma": "-ābilis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "可…的"
      }
    ],
    "morphemeGloss": "in-(不、否定) + numer(计数) + -able(可…的)：多到不可计数的 → 数不清的、无数的",
    "mnemonic": "演唱会散场后，地上的荧光棒 in(不) 能 numer(数) 清——保洁阿姨扫了三大袋，谁也说不出到底有几根：innumerable。",
    "examples": [
      {
        "en": "The night sky held innumerable stars above the desert camp.",
        "zh": "沙漠营地的夜空中缀着数不清的星星。"
      }
    ],
    "collocations": [
      "innumerable stars",
      "innumerable examples of",
      "an innumerable host"
    ],
    "synonyms": [
      "countless",
      "incalculable",
      "myriad"
    ],
    "cognates": [
      "enumerate",
      "innumerate",
      "supernumerary",
      "numeracy"
    ],
    "irregularities": [
      "前缀分叉注记：in- 在 numer 前取“不”义(innumerable 不可数的、innumerate 不懂数的)，与 in-(向内) 不同；已落盘 inquisition 的 in- 取“深入”义——同一个 in-，靠后面词根的搭配方向区分，教学须点破。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'innumerable'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*nem-|id=distribute}}\nFrom {{af|en|in-<id:inverse>|numerable}}; from {{inh|en|enm|innumerable}}, from {{der|en|la|innumerābilis}}, from {{af|la|in-|numerābilis|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/innumerable",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "innumerate",
    "surface": "innumerate",
    "ipa": {
      "uk": "/ɪˈnjuːmə.ɹət/",
      "us": "/ɪˈnuːmə.ɹət/"
    },
    "pos": "adj",
    "rootIds": [
      "numer"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "不懂数学的，数盲的",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "不·否定"
      },
      {
        "form": "numer",
        "lemma": "numerus（数目·计数）",
        "type": "root",
        "lang": "latin",
        "coreImage": "数目·计数"
      },
      {
        "form": "ate",
        "lemma": "-ātus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具有…属性的"
      }
    ],
    "morphemeGloss": "in-(不、否定) + numer(数目) + -ate(具有…的)：不具备数目能力的 → 不懂数学的、数盲的（与 illiterate「不识字的」成对）",
    "mnemonic": "会计指着一栏合计问他：“这数对吗？”他盯着数字 in(毫无) numer(数感)，只能笑笑——会写字却看不懂账，这种状态叫 innumerate。",
    "examples": [
      {
        "en": "The course was designed for adults who felt innumerate rather than illiterate.",
        "zh": "这门课是为那些自觉不懂数学而非不识字的成年人设计的。"
      }
    ],
    "collocations": [
      "mathematically innumerate",
      "an innumerate population",
      "feel hopelessly innumerate"
    ],
    "synonyms": [
      "mathematically illiterate",
      "number-blind"
    ],
    "cognates": [
      "enumerate",
      "innumerable",
      "supernumerary",
      "numeracy"
    ],
    "irregularities": [
      "构词配对注记：innumerate 仿 in + literate「不识字的」造出，1959 年与 numeracy、numerate 同期进入英语教育话语；in- 取否定，-ate 是与 numerate(懂数的) 配对的形容词尾，不是动词后缀——勿与动词 enumerate 的 -ate 混淆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'innumerate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|in-<id:not>|numerate|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/innumerate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "supernumerary",
    "surface": "supernumerary",
    "ipa": {
      "uk": "/ˌsuːpəˈnjuːm(ə)ɹ(ə)ɹi/",
      "us": "/ˌsupɚˈn(j)uməˌɹɛɹi/"
    },
    "pos": "adj",
    "rootIds": [
      "numer"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "额外的，编外的；超额的",
    "decomposition": [
      {
        "form": "super",
        "lemma": "super-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "超出·在上"
      },
      {
        "form": "numer",
        "lemma": "numerus（数目·计数）",
        "type": "root",
        "lang": "latin",
        "coreImage": "数目·计数"
      },
      {
        "form": "ary",
        "lemma": "-ārius",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于…的"
      }
    ],
    "morphemeGloss": "super-(超出) + numer(编制数目) + -ary(属于…的)：超出编制数目之外的 → 额外的、编外的；超出所需人数的 → 超额的",
    "mnemonic": "剧团名单只有二十个编制名额，导演偏又招进三个替身；多出来的 numer(名额) 挤在 super(编制上限) 之上，这三个编外演员就是 supernumerary。",
    "examples": [
      {
        "en": "In Shakespeare’s day, supernumerary players filled the crowd scenes without lines.",
        "zh": "在莎士比亚时代，额外演员参加群戏，但没有台词。"
      }
    ],
    "collocations": [
      "supernumerary staff",
      "a supernumerary year",
      "supernumerary candidates"
    ],
    "synonyms": [
      "extra",
      "additional",
      "surplus"
    ],
    "cognates": [
      "enumerate",
      "innumerable",
      "innumerate",
      "numeracy"
    ],
    "irregularities": [
      "专业义注记：supernumerary 源自拉丁 supernumerarius(super「超出」+ numerus「编制数目」+ -ārius)，本义“超出军团编制的额外士兵”，近代用于剧院“群众演员 / 替补”(supernumerary at the theatre) 与机关“编外人员”(supernumerary clerk)；形容词义“额外的、超额的”是同一条“超出编制数”的引申。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'supernumerary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n[[File:Tri-State medical journal and practitioner (1897) (14776085844).jpg|thumb|A supernumerary finger ''(adjective sense 2.1)''{{ref|group=n|name=n1|From {{cite-journal|author=Joseph C. Hughes|title=Supernumerary Finger Growing from First Metacarpal Bone|editor=James Moores Ball|journal=Tri-State Medical Journal and Practitioner|location=St. Louis, Mo.|publisher=[s.n.] 3509 Franklin Avenue|month=September|year=1897|volume=IV|issue=9|section=figure 2|page=436|pageurl=https://archive.org/stream/tristatemedicalj4189unse/tristatemedicalj4189unse#page/n449/mode/1up|oclc=50364530}}.}}]]\n\n{{ety|en|:bor|la-lat:supernumerarius|tree=1}}\nFrom {{bor|en|la-lat|supernumerarius||extra soldier added to a legion; supernumerary}}, from {{m|la|super||above; beyond}} + {{m|la|numerus||number; collection, quantity}} + {{m|la|-ārius|pos=suffix forming adjectives from nouns or numerals}}.<ref>{{R:Lexico}}</ref> The word is analysable as {{affix|en|super-|numeral|-ary}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/supernumerary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "numeracy",
    "surface": "numeracy",
    "ipa": {
      "uk": "/ˈnjuːməɹəsi/",
      "us": "/ˈnjuːməɹəsi/"
    },
    "pos": "n",
    "rootIds": [
      "numer"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "计算能力，数学素养",
    "decomposition": [
      {
        "form": "numer",
        "lemma": "numerus（数目·计数）",
        "type": "root",
        "lang": "latin",
        "coreImage": "数目·计数"
      },
      {
        "form": "acy",
        "lemma": "-cia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "性质·状态名词"
      }
    ],
    "morphemeGloss": "numer(数目、计数) + -acy(性质、状态)：具备数目计算能力的状态 → 计算能力、数学素养（与 literacy 识字能力成对）",
    "mnemonic": "超市结账时你 numer(心算) 出总价，又顺手算出哪种包装更划算——这种把数目玩转于股掌的能力状态，就是 numeracy。",
    "examples": [
      {
        "en": "Adult numeracy classes help parents support their children’s homework.",
        "zh": "成人计算能力课程帮助家长辅导孩子的家庭作业。"
      }
    ],
    "collocations": [
      "basic numeracy skills",
      "lack of numeracy",
      "improve adult numeracy"
    ],
    "synonyms": [
      "numerical literacy",
      "mathematical competence"
    ],
    "cognates": [
      "enumerate",
      "innumerable",
      "innumerate",
      "supernumerary"
    ],
    "irregularities": [
      "造词注记：numeracy 由英国克劳瑟委员会(Crowther Report)于 1959 年与 numerate 一同造出，仿 literacy(识字能力) 的 -acy 模式，词干直接取自拉丁 numerus；它是本根唯一不经法语、直接由拉丁词干加英语后缀构成的词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numeracy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|numerate<id:numeracy>|-cy|tree=1}}\nFrom {{suffix|en|numerate|cy}}, from {{der|en|la|numerus}}; coined with {{m|en||numerate}} in 1959 by the UK Committee on Education, presided over by {{w|Geoffrey Crowther, Baron Crowther|Sir Geoffrey Crowther}}.<ref>''Fowler's Modern English Usage'', R.W. Burchfield, ed.</ref><ref>{{R:OED Online|pos=n|id=1000401575}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/numeracy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-delegation",
    "type": "meaning-mcq",
    "wordIds": [
      "delegation"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "delegation",
    "options": [
      "代表；受托代他人行事的人",
      "（未经证实的）指控，声称",
      "降级，贬黜；把…打发到（不重要的位置）",
      "委派，授权；代表团"
    ],
    "optionWordIds": [
      "delegate",
      "allegation",
      "relegate",
      "delegation"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-delegation",
    "type": "spell",
    "wordIds": [
      "delegation"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "委派，授权；代表团",
    "rootHint": "leg-send = 遣使·委派",
    "accepted": [
      "delegation"
    ]
  },
  {
    "id": "cloze-leg-send-delegation",
    "type": "cloze",
    "wordIds": [
      "delegation"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ambassador arrived with a ____ of six policy advisers from the ministry.",
    "requiredPos": "n",
    "correctWordId": "delegation",
    "options": [
      "versatile",
      "delegation",
      "subterranean",
      "relegate"
    ]
  },
  {
    "id": "mcq-delegate",
    "type": "meaning-mcq",
    "wordIds": [
      "delegate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "delegate",
    "options": [
      "代表；受托代他人行事的人",
      "降级，贬黜；把…打发到（不重要的位置）",
      "委派，授权；代表团",
      "（未经证实的）指控，声称"
    ],
    "optionWordIds": [
      "delegate",
      "relegate",
      "delegation",
      "allegation"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-delegate",
    "type": "spell",
    "wordIds": [
      "delegate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "代表；受托代他人行事的人",
    "rootHint": "leg-send = 遣使·委派",
    "accepted": [
      "delegate"
    ]
  },
  {
    "id": "cloze-leg-send-delegate",
    "type": "cloze",
    "wordIds": [
      "delegate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The staff council elected Priya as its ____ to the national bargaining round.",
    "requiredPos": "n",
    "correctWordId": "delegate",
    "options": [
      "relegate",
      "delegate",
      "retract",
      "purport"
    ]
  },
  {
    "id": "mcq-relegate",
    "type": "meaning-mcq",
    "wordIds": [
      "relegate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "relegate",
    "options": [
      "（未经证实的）指控，声称",
      "降级，贬黜；把…打发到（不重要的位置）",
      "代表；受托代他人行事的人",
      "委派，授权；代表团"
    ],
    "optionWordIds": [
      "allegation",
      "relegate",
      "delegate",
      "delegation"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-relegate",
    "type": "spell",
    "wordIds": [
      "relegate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "降级，贬黜；把…打发到（不重要的位置）",
    "rootHint": "leg-send = 遣使·委派",
    "accepted": [
      "relegate"
    ]
  },
  {
    "id": "cloze-leg-send-relegate",
    "type": "cloze",
    "wordIds": [
      "relegate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Fans protested when the coach chose to ____ the veteran striker to the reserves.",
    "requiredPos": "v",
    "correctWordId": "relegate",
    "options": [
      "delegate",
      "delegation",
      "allegation",
      "relegate"
    ]
  },
  {
    "id": "mcq-allegation",
    "type": "meaning-mcq",
    "wordIds": [
      "allegation"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "allegation",
    "options": [
      "代表；受托代他人行事的人",
      "委派，授权；代表团",
      "降级，贬黜；把…打发到（不重要的位置）",
      "（未经证实的）指控，声称"
    ],
    "optionWordIds": [
      "delegate",
      "delegation",
      "relegate",
      "allegation"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-allegation",
    "type": "spell",
    "wordIds": [
      "allegation"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（未经证实的）指控，声称",
    "rootHint": "leg-send = 遣使·委派",
    "accepted": [
      "allegation"
    ]
  },
  {
    "id": "cloze-leg-send-allegation",
    "type": "cloze",
    "wordIds": [
      "allegation"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before any proof surfaced, the senator was already facing a public ____ of insider trading.",
    "requiredPos": "n",
    "correctWordId": "allegation",
    "options": [
      "allegation",
      "relegate",
      "correspond",
      "reject"
    ]
  },
  {
    "id": "mcq-legate",
    "type": "meaning-mcq",
    "wordIds": [
      "legate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "legate",
    "options": [
      "（罗马教廷的）使节，特使；（古罗马的）军团副将",
      "降级，贬黜；把…打发到（不重要的位置）",
      "委派，授权；代表团",
      "（未经证实的）指控，声称"
    ],
    "optionWordIds": [
      "legate",
      "relegate",
      "delegation",
      "allegation"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-legate",
    "type": "spell",
    "wordIds": [
      "legate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（罗马教廷的）使节，特使；（古罗马的）军团副将",
    "rootHint": "leg-send = 遣使·委派",
    "accepted": [
      "legate"
    ]
  },
  {
    "id": "cloze-leg-send-legate",
    "type": "cloze",
    "wordIds": [
      "legate"
    ],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The cardinal was dispatched to Vienna as the pope’s personal ____ for the coronation.",
    "requiredPos": "n",
    "correctWordId": "legate",
    "options": [
      "relegate",
      "retract",
      "legate",
      "virile"
    ]
  },
  {
    "id": "mm-leg-send",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "leg-send"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'leg-send' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "leg-send",
    "options": [
      "光",
      "遣使·委派",
      "驱动·作为",
      "尖锐·敏锐"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-curator",
    "type": "meaning-mcq",
    "wordIds": [
      "curator"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "curator",
    "options": [
      "馆长，策展人；收藏品的监护人",
      "精确的，准确的（与事实或标准相符、误差极小）",
      "治疗的，有疗效的",
      "取得，获得（设法弄到）；采购"
    ],
    "optionWordIds": [
      "curator",
      "accurate",
      "curative",
      "procure"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-curator",
    "type": "spell",
    "wordIds": [
      "curator"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "馆长，策展人；收藏品的监护人",
    "rootHint": "cur = 挂念·照料",
    "accepted": [
      "curator"
    ]
  },
  {
    "id": "cloze-cur-curator",
    "type": "cloze",
    "wordIds": [
      "curator"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new ____ negotiated a three-year loan of the tapestries from Vienna.",
    "requiredPos": "n",
    "correctWordId": "curator",
    "options": [
      "curator",
      "accurate",
      "procure",
      "curative"
    ]
  },
  {
    "id": "mcq-curative",
    "type": "meaning-mcq",
    "wordIds": [
      "curative"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "curative",
    "options": [
      "治疗的，有疗效的",
      "馆长，策展人；收藏品的监护人",
      "闲职，挂名职务（有薪水而几乎无实际工作）",
      "精确的，准确的（与事实或标准相符、误差极小）"
    ],
    "optionWordIds": [
      "curative",
      "curator",
      "sinecure",
      "accurate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-curative",
    "type": "spell",
    "wordIds": [
      "curative"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "治疗的，有疗效的",
    "rootHint": "cur = 挂念·照料",
    "accepted": [
      "curative"
    ]
  },
  {
    "id": "cloze-cur-curative",
    "type": "cloze",
    "wordIds": [
      "curative"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Doctors praised the hot springs for their ____ effects on arthritis.",
    "requiredPos": "adj",
    "correctWordId": "curative",
    "options": [
      "curator",
      "sinecure",
      "procure",
      "curative"
    ]
  },
  {
    "id": "mcq-accurate",
    "type": "meaning-mcq",
    "wordIds": [
      "accurate"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "accurate",
    "options": [
      "闲职，挂名职务（有薪水而几乎无实际工作）",
      "治疗的，有疗效的",
      "馆长，策展人；收藏品的监护人",
      "精确的，准确的（与事实或标准相符、误差极小）"
    ],
    "optionWordIds": [
      "sinecure",
      "curative",
      "curator",
      "accurate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-accurate",
    "type": "spell",
    "wordIds": [
      "accurate"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "精确的，准确的（与事实或标准相符、误差极小）",
    "rootHint": "cur = 挂念·照料",
    "accepted": [
      "accurate"
    ]
  },
  {
    "id": "cloze-cur-accurate",
    "type": "cloze",
    "wordIds": [
      "accurate"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Please check that every figure in the report is ____ before it goes to the board.",
    "requiredPos": "adj",
    "correctWordId": "accurate",
    "options": [
      "procure",
      "curator",
      "accurate",
      "sinecure"
    ]
  },
  {
    "id": "mcq-procure",
    "type": "meaning-mcq",
    "wordIds": [
      "procure"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "procure",
    "options": [
      "馆长，策展人；收藏品的监护人",
      "取得，获得（设法弄到）；采购",
      "精确的，准确的（与事实或标准相符、误差极小）",
      "治疗的，有疗效的"
    ],
    "optionWordIds": [
      "curator",
      "procure",
      "accurate",
      "curative"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-procure",
    "type": "spell",
    "wordIds": [
      "procure"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "取得，获得（设法弄到）；采购",
    "rootHint": "cur = 挂念·照料",
    "accepted": [
      "procure"
    ]
  },
  {
    "id": "cloze-cur-procure",
    "type": "cloze",
    "wordIds": [
      "procure"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The unit had to ____ clean drinking water from a village twenty kilometres away.",
    "requiredPos": "v",
    "correctWordId": "procure",
    "options": [
      "accurate",
      "sinecure",
      "procure",
      "curator"
    ]
  },
  {
    "id": "mcq-sinecure",
    "type": "meaning-mcq",
    "wordIds": [
      "sinecure"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sinecure",
    "options": [
      "馆长，策展人；收藏品的监护人",
      "精确的，准确的（与事实或标准相符、误差极小）",
      "闲职，挂名职务（有薪水而几乎无实际工作）",
      "取得，获得（设法弄到）；采购"
    ],
    "optionWordIds": [
      "curator",
      "accurate",
      "sinecure",
      "procure"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-sinecure",
    "type": "spell",
    "wordIds": [
      "sinecure"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "闲职，挂名职务（有薪水而几乎无实际工作）",
    "rootHint": "cur = 挂念·照料",
    "accepted": [
      "sinecure"
    ]
  },
  {
    "id": "cloze-cur-sinecure",
    "type": "cloze",
    "wordIds": [
      "sinecure"
    ],
    "rootIds": [
      "cur"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Colleagues joked that the advisory role had become a paid ____.",
    "requiredPos": "n",
    "correctWordId": "sinecure",
    "options": [
      "curative",
      "sinecure",
      "accurate",
      "procure"
    ]
  },
  {
    "id": "mm-cur",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "cur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'cur' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "cur",
    "options": [
      "挂念·照料",
      "肉身·血肉",
      "转向·扭转",
      "推压·冲击"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-query",
    "type": "meaning-mcq",
    "wordIds": [
      "query"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "query",
    "options": [
      "征服，攻克；（经努力）赢得",
      "查询，疑问；（数据库的）检索请求",
      "问题，疑问；质询",
      "彻底查问，审讯；（历史上的）宗教裁判所"
    ],
    "optionWordIds": [
      "conquer",
      "query",
      "question",
      "inquisition"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-query",
    "type": "spell",
    "wordIds": [
      "query"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "查询，疑问；（数据库的）检索请求",
    "rootHint": "quer = 追问·搜寻",
    "accepted": [
      "query"
    ]
  },
  {
    "id": "cloze-quer-query",
    "type": "cloze",
    "wordIds": [
      "query"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The engineer wrote a ____ that returned every record modified after midnight.",
    "requiredPos": "n",
    "correctWordId": "query",
    "options": [
      "emancipate",
      "conquer",
      "resilient",
      "query"
    ]
  },
  {
    "id": "mcq-conquer",
    "type": "meaning-mcq",
    "wordIds": [
      "conquer"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "conquer",
    "options": [
      "问题，疑问；质询",
      "征服，攻克；（经努力）赢得",
      "彻底查问，审讯；（历史上的）宗教裁判所",
      "查询，疑问；（数据库的）检索请求"
    ],
    "optionWordIds": [
      "question",
      "conquer",
      "inquisition",
      "query"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-conquer",
    "type": "spell",
    "wordIds": [
      "conquer"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "征服，攻克；（经努力）赢得",
    "rootHint": "quer = 追问·搜寻",
    "accepted": [
      "conquer"
    ]
  },
  {
    "id": "cloze-quer-conquer",
    "type": "cloze",
    "wordIds": [
      "conquer"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The army could not ____ the walled city until its water supply was cut.",
    "requiredPos": "v",
    "correctWordId": "conquer",
    "options": [
      "conquer",
      "inquisition",
      "question",
      "query"
    ]
  },
  {
    "id": "mcq-question",
    "type": "meaning-mcq",
    "wordIds": [
      "question"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "question",
    "options": [
      "问题，疑问；质询",
      "彻底查问，审讯；（历史上的）宗教裁判所",
      "征服，攻克；（经努力）赢得",
      "正式要求，征用；征用令"
    ],
    "optionWordIds": [
      "question",
      "inquisition",
      "conquer",
      "requisition"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-question",
    "type": "spell",
    "wordIds": [
      "question"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "问题，疑问；质询",
    "rootHint": "quer = 追问·搜寻",
    "accepted": [
      "question"
    ]
  },
  {
    "id": "cloze-quer-question",
    "type": "cloze",
    "wordIds": [
      "question"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The report left one ____ unanswered: who had approved the overspend?",
    "requiredPos": "n",
    "correctWordId": "question",
    "options": [
      "import",
      "question",
      "conspire",
      "conquer"
    ]
  },
  {
    "id": "mcq-inquisition",
    "type": "meaning-mcq",
    "wordIds": [
      "inquisition"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "inquisition",
    "options": [
      "查询，疑问；（数据库的）检索请求",
      "征服，攻克；（经努力）赢得",
      "正式要求，征用；征用令",
      "彻底查问，审讯；（历史上的）宗教裁判所"
    ],
    "optionWordIds": [
      "query",
      "conquer",
      "requisition",
      "inquisition"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-inquisition",
    "type": "spell",
    "wordIds": [
      "inquisition"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "彻底查问，审讯；（历史上的）宗教裁判所",
    "rootHint": "quer = 追问·搜寻",
    "accepted": [
      "inquisition"
    ]
  },
  {
    "id": "cloze-quer-inquisition",
    "type": "cloze",
    "wordIds": [
      "inquisition"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Residents demanded a full ____ into the missing council funds.",
    "requiredPos": "n",
    "correctWordId": "inquisition",
    "options": [
      "conquer",
      "achromatic",
      "inquisition",
      "innate"
    ]
  },
  {
    "id": "mcq-requisition",
    "type": "meaning-mcq",
    "wordIds": [
      "requisition"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "requisition",
    "options": [
      "正式要求，征用；征用令",
      "彻底查问，审讯；（历史上的）宗教裁判所",
      "征服，攻克；（经努力）赢得",
      "问题，疑问；质询"
    ],
    "optionWordIds": [
      "requisition",
      "inquisition",
      "conquer",
      "question"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-requisition",
    "type": "spell",
    "wordIds": [
      "requisition"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "正式要求，征用；征用令",
    "rootHint": "quer = 追问·搜寻",
    "accepted": [
      "requisition"
    ]
  },
  {
    "id": "cloze-quer-requisition",
    "type": "cloze",
    "wordIds": [
      "requisition"
    ],
    "rootIds": [
      "quer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The barracks filed a ____ for fuel and blankets before the convoy left.",
    "requiredPos": "n",
    "correctWordId": "requisition",
    "options": [
      "conquer",
      "verbose",
      "requisition",
      "obumbrate"
    ]
  },
  {
    "id": "mm-quer",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "quer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'quer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "quer",
    "options": [
      "举起·减轻",
      "心智",
      "播种·植栽",
      "追问·搜寻"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-diameter",
    "type": "meaning-mcq",
    "wordIds": [
      "diameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diameter",
    "options": [
      "周长；（场地的）外围边界",
      "直径；对径",
      "六音步诗行（古典史诗常用格律）",
      "精密计时器；航海天文钟"
    ],
    "optionWordIds": [
      "perimeter",
      "diameter",
      "hexameter",
      "chronometer"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-diameter",
    "type": "spell",
    "wordIds": [
      "diameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "直径；对径",
    "rootHint": "meter = 度量·标尺",
    "accepted": [
      "diameter"
    ]
  },
  {
    "id": "cloze-meter-diameter",
    "type": "cloze",
    "wordIds": [
      "diameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The engineer measured the ____ of the shaft before ordering the replacement bearing.",
    "requiredPos": "n",
    "correctWordId": "diameter",
    "options": [
      "prescient",
      "diameter",
      "elapse",
      "proficient"
    ]
  },
  {
    "id": "mcq-perimeter",
    "type": "meaning-mcq",
    "wordIds": [
      "perimeter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "perimeter",
    "options": [
      "精密计时器；航海天文钟",
      "六音步诗行（古典史诗常用格律）",
      "参数，参量；（限定操作的）限制因素",
      "周长；（场地的）外围边界"
    ],
    "optionWordIds": [
      "chronometer",
      "hexameter",
      "parameter",
      "perimeter"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-perimeter",
    "type": "spell",
    "wordIds": [
      "perimeter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "周长；（场地的）外围边界",
    "rootHint": "meter = 度量·标尺",
    "accepted": [
      "perimeter"
    ]
  },
  {
    "id": "cloze-meter-perimeter",
    "type": "cloze",
    "wordIds": [
      "perimeter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The alarm was triggered when someone crossed the ____ of the airfield.",
    "requiredPos": "n",
    "correctWordId": "perimeter",
    "options": [
      "synchronize",
      "perimeter",
      "exult",
      "prescribe"
    ]
  },
  {
    "id": "mcq-parameter",
    "type": "meaning-mcq",
    "wordIds": [
      "parameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "parameter",
    "options": [
      "周长；（场地的）外围边界",
      "参数，参量；（限定操作的）限制因素",
      "直径；对径",
      "六音步诗行（古典史诗常用格律）"
    ],
    "optionWordIds": [
      "perimeter",
      "parameter",
      "diameter",
      "hexameter"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-parameter",
    "type": "spell",
    "wordIds": [
      "parameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "参数，参量；（限定操作的）限制因素",
    "rootHint": "meter = 度量·标尺",
    "accepted": [
      "parameter"
    ]
  },
  {
    "id": "cloze-meter-parameter",
    "type": "cloze",
    "wordIds": [
      "parameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The coach can vary every tactical ____ except the number of substitutes allowed.",
    "requiredPos": "n",
    "correctWordId": "parameter",
    "options": [
      "parameter",
      "sporadic",
      "oppress",
      "literate"
    ]
  },
  {
    "id": "mcq-chronometer",
    "type": "meaning-mcq",
    "wordIds": [
      "chronometer"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "chronometer",
    "options": [
      "精密计时器；航海天文钟",
      "参数，参量；（限定操作的）限制因素",
      "直径；对径",
      "六音步诗行（古典史诗常用格律）"
    ],
    "optionWordIds": [
      "chronometer",
      "parameter",
      "diameter",
      "hexameter"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-chronometer",
    "type": "spell",
    "wordIds": [
      "chronometer"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "精密计时器；航海天文钟",
    "rootHint": "meter = 度量·标尺",
    "accepted": [
      "chronometer"
    ]
  },
  {
    "id": "cloze-meter-chronometer",
    "type": "cloze",
    "wordIds": [
      "chronometer"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The museum restored the brass ____ that once kept time aboard a nineteenth-century frigate.",
    "requiredPos": "n",
    "correctWordId": "chronometer",
    "options": [
      "preparatory",
      "virescent",
      "diplomatic",
      "chronometer"
    ]
  },
  {
    "id": "mcq-hexameter",
    "type": "meaning-mcq",
    "wordIds": [
      "hexameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hexameter",
    "options": [
      "六音步诗行（古典史诗常用格律）",
      "周长；（场地的）外围边界",
      "精密计时器；航海天文钟",
      "参数，参量；（限定操作的）限制因素"
    ],
    "optionWordIds": [
      "hexameter",
      "perimeter",
      "chronometer",
      "parameter"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-hexameter",
    "type": "spell",
    "wordIds": [
      "hexameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "六音步诗行（古典史诗常用格律）",
    "rootHint": "meter = 度量·标尺",
    "accepted": [
      "hexameter"
    ]
  },
  {
    "id": "cloze-meter-hexameter",
    "type": "cloze",
    "wordIds": [
      "hexameter"
    ],
    "rootIds": [
      "meter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Scholars identify the epic’s dominant verse form as dactylic ____.",
    "requiredPos": "n",
    "correctWordId": "hexameter",
    "options": [
      "nominate",
      "hexameter",
      "conscientious",
      "coplanar"
    ]
  },
  {
    "id": "mm-meter",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "meter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'meter' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "meter",
    "options": [
      "鲜血",
      "标志·征象",
      "平坦·平面",
      "度量·标尺"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-enumerate",
    "type": "meaning-mcq",
    "wordIds": [
      "enumerate"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "enumerate",
    "options": [
      "不懂数学的，数盲的",
      "计算能力，数学素养",
      "列举，逐一点数",
      "额外的，编外的；超额的"
    ],
    "optionWordIds": [
      "innumerate",
      "numeracy",
      "enumerate",
      "supernumerary"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-enumerate",
    "type": "spell",
    "wordIds": [
      "enumerate"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "列举，逐一点数",
    "rootHint": "numer = 数目·计数",
    "accepted": [
      "enumerate"
    ]
  },
  {
    "id": "cloze-numer-enumerate",
    "type": "cloze",
    "wordIds": [
      "enumerate"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The witness was asked to ____ the events of that evening in chronological order.",
    "requiredPos": "v",
    "correctWordId": "enumerate",
    "options": [
      "enumerate",
      "innumerable",
      "innumerate",
      "numeracy"
    ]
  },
  {
    "id": "mcq-innumerable",
    "type": "meaning-mcq",
    "wordIds": [
      "innumerable"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "innumerable",
    "options": [
      "计算能力，数学素养",
      "额外的，编外的；超额的",
      "不懂数学的，数盲的",
      "数不清的，无数的"
    ],
    "optionWordIds": [
      "numeracy",
      "supernumerary",
      "innumerate",
      "innumerable"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-innumerable",
    "type": "spell",
    "wordIds": [
      "innumerable"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "数不清的，无数的",
    "rootHint": "numer = 数目·计数",
    "accepted": [
      "innumerable"
    ]
  },
  {
    "id": "cloze-numer-innumerable",
    "type": "cloze",
    "wordIds": [
      "innumerable"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The canyon walls were pitted with ____ small caves that no survey had recorded.",
    "requiredPos": "adj",
    "correctWordId": "innumerable",
    "options": [
      "aggression",
      "numeracy",
      "enumerate",
      "innumerable"
    ]
  },
  {
    "id": "mcq-innumerate",
    "type": "meaning-mcq",
    "wordIds": [
      "innumerate"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "innumerate",
    "options": [
      "额外的，编外的；超额的",
      "计算能力，数学素养",
      "列举，逐一点数",
      "不懂数学的，数盲的"
    ],
    "optionWordIds": [
      "supernumerary",
      "numeracy",
      "enumerate",
      "innumerate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-innumerate",
    "type": "spell",
    "wordIds": [
      "innumerate"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "不懂数学的，数盲的",
    "rootHint": "numer = 数目·计数",
    "accepted": [
      "innumerate"
    ]
  },
  {
    "id": "cloze-numer-innumerate",
    "type": "cloze",
    "wordIds": [
      "innumerate"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She could read fluently yet remained ____ when faced with a household budget.",
    "requiredPos": "adj",
    "correctWordId": "innumerate",
    "options": [
      "innumerate",
      "enumerate",
      "rupture",
      "numeracy"
    ]
  },
  {
    "id": "mcq-supernumerary",
    "type": "meaning-mcq",
    "wordIds": [
      "supernumerary"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "supernumerary",
    "options": [
      "不懂数学的，数盲的",
      "计算能力，数学素养",
      "数不清的，无数的",
      "额外的，编外的；超额的"
    ],
    "optionWordIds": [
      "innumerate",
      "numeracy",
      "innumerable",
      "supernumerary"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-supernumerary",
    "type": "spell",
    "wordIds": [
      "supernumerary"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "额外的，编外的；超额的",
    "rootHint": "numer = 数目·计数",
    "accepted": [
      "supernumerary"
    ]
  },
  {
    "id": "cloze-numer-supernumerary",
    "type": "cloze",
    "wordIds": [
      "supernumerary"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The company hired three ____ clerks to cover the summer absences.",
    "requiredPos": "adj",
    "correctWordId": "supernumerary",
    "options": [
      "numeracy",
      "maneuver",
      "supernumerary",
      "enumerate"
    ]
  },
  {
    "id": "mcq-numeracy",
    "type": "meaning-mcq",
    "wordIds": [
      "numeracy"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "numeracy",
    "options": [
      "不懂数学的，数盲的",
      "计算能力，数学素养",
      "数不清的，无数的",
      "额外的，编外的；超额的"
    ],
    "optionWordIds": [
      "innumerate",
      "numeracy",
      "innumerable",
      "supernumerary"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-numeracy",
    "type": "spell",
    "wordIds": [
      "numeracy"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "计算能力，数学素养",
    "rootHint": "numer = 数目·计数",
    "accepted": [
      "numeracy"
    ]
  },
  {
    "id": "cloze-numer-numeracy",
    "type": "cloze",
    "wordIds": [
      "numeracy"
    ],
    "rootIds": [
      "numer"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The grant was aimed at raising ____ among primary school teachers.",
    "requiredPos": "n",
    "correctWordId": "numeracy",
    "options": [
      "supernumerary",
      "innumerable",
      "enumerate",
      "numeracy"
    ]
  },
  {
    "id": "mm-numer",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "numer"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'numer' group-16"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "numer",
    "options": [
      "数目·计数",
      "真实",
      "认识·知晓",
      "播种·植栽"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-leg-send-delegation",
    "translation": "大使带着由外交部六名政策顾问组成的代表团抵达。",
    "explanation": "with a ____ of six policy advisers 中空位是 with 引出的名词，of six policy advisers 表示“由六人组成的一队”，arrived with 结构要求指队伍的集合名词；ambassador 与 ministry 锁定外事场景。de-(转出交托) + leg(遣使) + -ation(结果) 即“送出去的一队人”，故选 delegation；relegate 是动词、不能作 of 的中心词，delegate 指单个人、不能与 of six policy advisers 的复数构成对应，allegation 指指控、与抵达出访无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-send-delegate",
    "translation": "员工委员会选举普里娅作为其参加全国谈判轮的代表。",
    "explanation": "elected Priya as its ____ 中空位是 as 后的宾语补足语，elected ... as 结构要求指人的名词，its 指员工委员会，to the national bargaining round 表明代表委员会出席会议，elected 与单数 Priya 说明空位是被选出的一个人。de-(转出) + leg(遣使) + -ate(被派出的人) 正是“被授权代委员会行事的人”，故选 delegate；delegation 指委派行为或整个代表团，不能与 as Priya 并列指同一个人，legate 专指教廷特使、与员工委员会语境不符，allegation 是抽象名词、指不出人。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-send-relegate",
    "translation": "球迷抗议教练选择把这名老将前锋下放到预备队。",
    "explanation": "chose to ____ 中空位是不定式动词，the veteran striker 是宾语，to the reserves 是下放目的地，protested 说明这是降格处置，coach 与 reserves 锁定球队人事场景。re-(向后) + leg(送走) + -ate(动词) 即“把人向后送走”，故选 relegate；同根的 delegation、delegate、allegation、legate 台账词性均为名词，均无法填入 to 之后的动词位置。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-send-allegation",
    "translation": "在任何证据浮出水面之前，这名参议员就已经面临一项关于内幕交易的公开指控。",
    "explanation": "facing a public ____ 中空位是 facing 的宾语，需要名词，of insider trading 是指控的具体内容，Before any proof surfaced 说明指控尚未证实，senator 与 insider trading 构成政治丑闻语境。al-(= ad- 朝向递交) + leg(送话) + -ation(结果) 即“递向对方的指认”，故选 allegation；delegation 指委派或代表团、delegate 指人、legate 指使节，三者都不能与“未经证实的指认”对应，relegate 是动词、作不了 facing 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-leg-send-legate",
    "translation": "红衣主教被派往维也纳，在加冕典礼上担任教皇的私人特使。",
    "explanation": "as the pope’s personal ____ 中空位是 as 引出的职务补足语，需要表示人的名词，the pope’s 与 coronation 把场景限定为教廷外事，dispatched to Vienna 表明此人由教廷派出。leg(遣使) + -ate(被派出的人) 即“被正式派出执行使命的人”，papal legate 是固定说法，故选 legate；delegation 指整个代表团或委派行为，delegate 是组织选举的普通代表，二者都不承担教皇特使的职衔，allegation 是抽象名词、relegate 是动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-cur-curator",
    "translation": "新任馆长谈妥了从维也纳出借这批挂毯的三年期协议。",
    "explanation": "The new ____ 中空位是定冠词后的主语中心词，需要表示人的名词，negotiated a three-year loan 表明此人代表馆方对外谈判，tapestries from Vienna 锁定博物馆外借藏品场景。cur(照料) + -ator(负责…的人) 即“负责照看藏品的人”，故选 curator；curative 是形容词、procure 是动词、sinecure 指闲职，均无法作 negotiated 的主语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-cur-curative",
    "translation": "医生称赞这些温泉水对关节炎有疗效。",
    "explanation": "their ____ effects 中空位是修饰 effects 的形容词，hot springs 与 on arthritis 给出水疗治病的语境，praised 说明功效被认可。cur(照料治好) + -ative(具有…作用的) 即“具有把病照料好作用的”，故选 curative；curator 与 sinecure 是名词、procure 是动词，都不能放在 effects 之前作定语，accurate 虽是形容词但指“精确的”，与温泉水治关节炎的语境不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-cur-accurate",
    "translation": "请核对报告中的每一个数字，确保它们准确无误，然后再提交董事会。",
    "explanation": "is ____ 中空位是系动词后的表语，需要形容词，every figure in the report 是被核对的对象，Please check ... before it goes to the board 要求数据分毫不差才能上报。ad-(朝向加力) + cur(操心) + -ate(…的) 即“把心用足、一丝不苟”，与事实相符、误差极小，故选 accurate；curator 与 sinecure 是名词、procure 是动词，均不能作 is 的表语，curative 指“有疗效的”，与 figures 数字的核对无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-cur-procure",
    "translation": "该小队不得不从二十公里外的一个村庄取得干净饮用水。",
    "explanation": "had to ____ 中空位是不定式动词，clean drinking water 是取得的对象，from a village twenty kilometres away 说明水源不在手边、需要设法弄来，The unit 与任务语境提示后勤采购。prō-(替人) + cur(操办照料) + -e(动词) 即“替人张罗把东西弄到手”，故选 procure；accurate 与 curative 是形容词、curator 与 sinecure 是名词，均不能填在 had to 之后作谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-cur-sinecure",
    "translation": "同事们开玩笑说，这个顾问职位已经变成一份拿钱不干事的闲职。",
    "explanation": "a paid ____ 中空位是不定冠词后的名词，had become 与 colleagues joked 说明职位性质发生变化，advisory role 与 paid 指有报酬却缺少实际职责。sine(没有) + cur(操心照料) 即“无须操心的职位”，故选 sinecure；curator 指照看藏品的馆长、要承担实际工作，与“become 闲职”的语义相反，curative 与 accurate 是形容词、procure 是动词，词性均不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-quer-query",
    "translation": "工程师写了一条查询，返回了午夜之后修改过的每一条记录。",
    "explanation": "wrote a ____ 中空位是 wrote 的宾语，需要名词，that returned every record modified after midnight 的定语从句说明它是一次向系统提出的检索，engineer 与 records 锁定数据库场景。quer(追问·搜寻) + -y(抽象名词) 即“一次寻求答案的追问”，在数据库语境即“查询请求”，故选 query；conquer 是动词、不能作 wrote 的宾语，inquisition 指彻查、requisition 指征用，都不与 returned every record 搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-quer-conquer",
    "translation": "直到切断水源，这支军队才攻下那座有城墙的城市。",
    "explanation": "could not ____ 中空位是情态动词后的动词，the walled city 是宾语，until its water supply was cut 给出久攻不下的语境，army 与 city 指军事征服。con-(全力) + quer(搜取) 即“使尽全力去夺取”，故选 conquer；同根的 query、question、inquisition、requisition 台账词性均为名词，均不能填在 could not 之后。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-quer-question",
    "translation": "报告留下了一个悬而未决的问题：到底是谁批准了这次超支？",
    "explanation": "left one ____ unanswered 中空位是 left 的宾语，需要名词，冒号后的 who had approved the overspend 是这个空位的具体内容，unanswered 说明它尚无答案。quer 的分词词干 ques- + -tion(行为/结果) 即“一次寻求答案的搜问”，故选 question；conquer 是动词、不能作宾语，inquisition 指深入彻查、requisition 指征用，均无法由“谁批准超支”这一单个待答事项充当。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-quer-inquisition",
    "translation": "居民要求对市议会资金失踪一事展开全面彻查。",
    "explanation": "demanded a full ____ 中空位是 demanded 的宾语，需要名词，into the missing council funds 指查问的对象，full 说明查问要彻底深入，Residents 与 demanded 构成民意问责语境。in-(向内深入) + quis-(quer 的分词词干) + -ition(过程) 即“向内一层层查问到底”，故选 inquisition；conquer 是动词、question 指单个待答问题且不与 full ... into 搭配，requisition 指征用、与追查资金无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-quer-requisition",
    "translation": "车队出发前，军营提交了一份申领燃料和毯子的征用单。",
    "explanation": "filed a ____ for fuel and blankets 中空位是 filed 的宾语，需要名词，for fuel and blankets 指索取的内容，before the convoy left 表明这是出发前的正式申请手续，barracks 与 convoy 锁定军事后勤场景。re-(再次、追回) + quis-(索取) + -ition(过程) 即“正式追着要来一样东西”，故选 requisition；conquer 是动词，question 与 inquisition 指提问与彻查，都不能被 filed for fuel 搭配为申领单。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-meter-diameter",
    "translation": "工程师测量了轴的直径，然后才订购替换轴承。",
    "explanation": "measured the ____ 中空位是 measured 的宾语，需要名词，of the shaft 指被量的对象，before ordering the replacement bearing 说明孔径决定轴承规格。dia-(横穿) + meter(度量) 即“穿过圆心量出的那条线”，故选 diameter；perimeter 指外围一圈的长度、与轴承内孔配合无关，parameter 指参照量而非轴的几何尺寸，空位由“订购轴承”锁定为可实测的直径。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-meter-perimeter",
    "translation": "有人越过机场外围边界时，警报被触发了。",
    "explanation": "crossed the ____ 中空位是 crossed 的宾语，需要名词，of the airfield 指被越过的边界，The alarm was triggered 说明这是一条设防的警戒线。peri-(绕周围) + meter(度量) 即“绕外围量出的一圈”，故选 perimeter；diameter 指穿过圆心的直线、parameter 指参照量，二者都不是可以被“越过”的一圈边界。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-meter-parameter",
    "translation": "教练可以变动每一项战术参数，唯独不能变允许换人的次数。",
    "explanation": "vary every tactical ____ 中空位是 vary 的宾语，需要名词，except the number of substitutes allowed 给出不可变的例外，说明空位指可调整的限制条件。para-(在旁边参照) + meter(度量) 即“摆在旁边当参照的量”，故选 parameter；diameter 与 perimeter 是可测量的几何长度，不能被“变动”来调整战术，与 vary 的搭配不成立。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-meter-chronometer",
    "translation": "博物馆修复了那台黄铜精密计时器，它曾为一艘十九世纪的护卫舰计时。",
    "explanation": "restored the brass ____ 中空位是 restored 的宾语，需要名词，that once kept time aboard a nineteenth-century frigate 的定语从句说明这是一台计时装置，frigate 与 nineteenth-century 锁定航海天文钟场景。chrono-(时间) + meter(计量装置) 即“计量时间的装置”，故选 chronometer；diameter 与 perimeter 是几何长度、parameter 是参照量，都无法“keep time”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-meter-hexameter",
    "translation": "学者们认定，这部史诗最主要的诗体是六音步。",
    "explanation": "as dactylic ____ 中空位是 as 引出的表语，需要名词，the epic’s dominant verse form 说明空位是一种诗体格律，epic 与 verse form 指古典史诗的节奏形式。hexa-(六) + meter(音步度量) 即“以六个音步量出的诗行”，dactylic hexameter 是固定术语，故选 hexameter；diameter 与 perimeter 是空间度量、parameter 是可调参照量，都不描述诗歌格律。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-numer-enumerate",
    "translation": "证人被要求按时间顺序逐条列举那天晚上的事件。",
    "explanation": "was asked to ____ 中空位是不定式动词，the events of that evening 是宾语，in chronological order 要求一条条按序报出，witness 与 asked 提示作证时的逐项陈述。e-(= ex- 逐条向外) + numer(计数) + -ate(动词) 即“把数目一条条数出来”，故选 enumerate；innumerable 与 supernumerary 是形容词、numeracy 是名词，均不能作 to 的谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-numer-innumerable",
    "translation": "峡谷岩壁上布满了数不清的小洞穴，没有任何一次勘测记录过它们。",
    "explanation": "were pitted with ____ small caves 中空位是修饰 caves 的形容词，that no survey had recorded 说明数量多到从未被完整记录，canyon walls 给出天然洞穴密集的场景。in-(否定) + numer(计数) + -able(可…的) 即“多到不可计数的”，故选 innumerable；innumerate 指人不懂数学、不能修饰 caves，numeracy 是名词，enumerate 是动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-numer-innumerate",
    "translation": "她阅读流畅，但一面对家庭预算就仍然不懂数。",
    "explanation": "remained ____ 中空位是系动词后的表语，需要形容词，yet 与 read fluently 构成转折，when faced with a household budget 给出“识字但不会算”的具体落点。in-(否定) + numer(数目) + -ate(具有…的) 即“不具备数目能力的”，与 illiterate 成对，故选 innumerate；innumerable 指数量数不清、不能描述人的能力，enumerate 与 numeracy 词性不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-numer-supernumerary",
    "translation": "公司额外雇了三名职员，以补夏季的缺勤。",
    "explanation": "hired three ____ clerks 中空位是修饰 clerks 的形容词，to cover the summer absences 说明这三人不在正式编制内、只是临时补缺。super-(超出) + numer(编制数目) + -ary(属于…的) 即“超出编制数目之外的”，故选 supernumerary；innumerable 指数量数不清、innumerate 指人数学差，都不能与“补缺”这一编外语境对应。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "questionId": "cloze-numer-numeracy",
    "translation": "这笔拨款旨在提高小学教师的计算能力。",
    "explanation": "raising ____ 中空位是动名词 raising 的宾语，需要名词，among primary school teachers 指受益人群，The grant 与 aimed at 说明这是一项教育能力提升计划。numer(数目计数) + -acy(性质状态) 即“具备计算能力的状态”，故选 numeracy；innumerable 与 supernumerary 是形容词、enumerate 是动词，均无法作 raising 的宾语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "leg-send",
    "senses": [
      {
        "sense": "权限送出去",
        "gloss": "de- + leg + -ation：把权限转交他人代行",
        "hook": "总经理把盖章委托书转交秘书去代签",
        "words": [
          "delegation"
        ]
      },
      {
        "sense": "人被派出去",
        "gloss": "de- + leg + -ate / leg + -ate：被授权代他人出使的人",
        "hook": "戴着胸牌替你举手投票的那个人是 delegate；捧着教皇手谕进门的是 legate",
        "words": [
          "delegate",
          "legate"
        ]
      },
      {
        "sense": "话递向对方",
        "gloss": "al-(= ad-) + leg + -ation：把一句指认递上去",
        "hook": "开播前主持人指向屏幕念出的那条指控",
        "words": [
          "allegation"
        ]
      },
      {
        "sense": "向后送走",
        "gloss": "re- + leg + -ate：把人或事逐出场外、降格下放",
        "hook": "积分榜上那个指向低一级联赛的箭头",
        "words": [
          "relegate"
        ]
      }
    ],
    "memoryHook": "lego / legis「遣使·委派」：leg 是一支令箭——把权限送出去是 delegation，把人送出去当代表是 delegate，把话递向对方是指控 allegation，把人向后送走是 relegate，把人正式派出去当使节是 legate。leg-read(阅读) 与 leg-law(法律) 是另外两支，本根一支都不进。",
    "analogies": [
      "delegation 与 delegate 一体两面：-ation 记“送出去”这个动作(委派)，-ate 记“被送出去”的那个人(代表)；同一支令箭，一个记动作，一个记持令的人。",
      "legate 与 allegation 是 leg 的两端：legate 把人派向教廷执行使命，allegation 把话递向对方要求回应；一个出使，一个递话。",
      "relegate 与 spend(花费，已落盘) 都可说“送出去”，但 relegate 的 re- 是向后退回、送走的是人的位置，spend 送走的是称好的资源；一个是位置移动，一个是资源交付，不同根。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "rootId": "cur",
    "senses": [
      {
        "sense": "照看藏品的人",
        "gloss": "cur + -ator：负责照看一组藏品的人",
        "hook": "闭馆后打手电逐件查看展品的那个人",
        "words": [
          "curator"
        ]
      },
      {
        "sense": "把病照料好",
        "gloss": "cur + -ative：具有把病照料痊愈的作用",
        "hook": "托盘上负责治好病灶的那瓶药",
        "words": [
          "curative"
        ]
      },
      {
        "sense": "把心用足才准",
        "gloss": "ad-(朝向加力) + cur + -ate：用足了心，误差极小",
        "hook": "预报员核对到十公里误差以内才敢签字的那份准头",
        "words": [
          "accurate"
        ]
      },
      {
        "sense": "替人操办张罗",
        "gloss": "prō- + cur：替别人操心把东西弄到手",
        "hook": "替同事跑遍三条街才买到的那台仪器",
        "words": [
          "procure"
        ]
      },
      {
        "sense": "无须操心",
        "gloss": "sine(没有) + cur：有薪水却不用承担照料责任",
        "hook": "十点到岗四点喝茶、没人派活的那把椅子",
        "words": [
          "sinecure"
        ]
      }
    ],
    "memoryHook": "cūra / curare「挂念·照料」：cur 是一份操心——照看藏品的人是 curator，把病照料好是 curative，用足心才准是 accurate，替人操办弄来是 procure，无须操心的闲职是 sinecure。英语 current(流动) 的 cur- 来自 currere「奔跑」，与它无关。",
    "analogies": [
      "accurate 与 curative 是 cur 根的两个形容词，一准一疗：ac-(ad- 加力) + cur + -ate 讲“把心用足→精确”，cur + -ive 讲“照料治好→有疗效”；后缀 -ātus 与 -īvus 把同一份操心分到“准头”和“疗效”两个方向。",
      "procure 与 sinecure 是 cūra 的一正一反：prō- 让你替人操办把东西弄来，sine 让你连操心都省掉；一个忙，一个闲。",
      "curative 与 respiration(呼吸，已落盘) 都是医学词，但 curative 挂在“照料治好”的 cūra 上，respiration 挂在 spirāre「呼吸」上；一个讲疗效，一个讲呼吸过程，不同根。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "rootId": "quer",
    "senses": [
      {
        "sense": "直接追问要答案",
        "gloss": "quer + -y：一次寻求答案的追问 / 查询",
        "hook": "客服系统里被编了号的那个追问",
        "words": [
          "query"
        ]
      },
      {
        "sense": "全力夺取到手",
        "gloss": "con-(全力) + quer：竭力搜取直到赢得",
        "hook": "云梯架上城墙、城门被撬开的那一刻",
        "words": [
          "conquer"
        ]
      },
      {
        "sense": "搜问的行为结果",
        "gloss": "ques-(quaerō 分词词干) + -tion：核心待答名词",
        "hook": "全场安静时你举手抛出的那个待答事项",
        "words": [
          "question"
        ]
      },
      {
        "sense": "深入查问到底",
        "gloss": "in-(深入) + quis- + -ition：向内逐层查问",
        "hook": "海关把箱子翻底、连夹层都撬开",
        "words": [
          "inquisition"
        ]
      },
      {
        "sense": "正式追着要来",
        "gloss": "re-(再次) + quis- + -ition：官方正式索取、征用",
        "hook": "军需官亮出的那张盖章征用单",
        "words": [
          "requisition"
        ]
      }
    ],
    "memoryHook": "quaero / quaesītus「追问·搜寻」：quer 是一个“要答案 / 要东西”的动作——张口追问是 query，全力夺取是 conquer，核心待答事项是 question，深入彻查是 inquisition，正式索取是 requisition；现在词干 quer- 与分词词干 ques-/quis- 同根。",
    "analogies": [
      "query 与 question 都是“问”，但 quer + -y 记的是一次可编号的查询动作，ques- + -tion 记的是被问出来的那个待答事项；一个记“查”，一个记“题”。",
      "inquisition 与 requisition 只差前缀方向：in- 向内追查真相，re- 向外追要东西；同是 quis- 分词词干，一个查人，一个征物。",
      "query 与 describe(描述，已落盘) 是语言动作的两端：describe 把所见写下来(de- + scrib)，query 把所缺问出来(quer)；一个输出，一个索取。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "rootId": "meter",
    "senses": [
      {
        "sense": "横穿量过去",
        "gloss": "dia-(穿过) + meter：穿过圆心的那条量线",
        "hook": "尺子横贯井盖、从一头量到另一头",
        "words": [
          "diameter"
        ]
      },
      {
        "sense": "绕外围量一圈",
        "gloss": "peri-(绕周围) + meter：外围一圈的长度",
        "hook": "沿跑道外沿走一整圈数出的四百米",
        "words": [
          "perimeter"
        ]
      },
      {
        "sense": "摆在旁边当参照",
        "gloss": "para-(在旁边) + meter：作为参照的量",
        "hook": "说明书上供对照调节的那些刻度",
        "words": [
          "parameter"
        ]
      },
      {
        "sense": "量时间的装置",
        "gloss": "chrono-(时间) + meter：计量时间的精密仪器",
        "hook": "全船经度押在上面的那台黄铜钟",
        "words": [
          "chronometer"
        ]
      },
      {
        "sense": "量六个音步",
        "gloss": "hexa-(六) + meter：以六个音步量出的诗行",
        "hook": "老师掰着手指数满六拍才换行的那句诗",
        "words": [
          "hexameter"
        ]
      }
    ],
    "memoryHook": "μέτρον「度量·标尺」：meter 是一把尺——横穿量是 diameter，绕圈量是 perimeter，旁边参照是 parameter，量时间是 chronometer，量六个音步是 hexameter；-meter 不等于长度单位“米”。",
    "analogies": [
      "diameter 与 perimeter 是 μέτρον 的一横一围：dia-(穿过) 量的是过圆心的直线，peri-(绕周围) 量的是外围一圈；同一个圆，两条不同的量法。",
      "chronometer 与 hexameter 把“量”从空间搬到别处：chrono-(时间) 量的是秒，hexa-(六) 量的是音步；-meter 量什么，由前面的词头决定。",
      "diameter 与 dimension(维度，已落盘) 都可译作“量出来的…”，但 dimension 是拉丁 dē-mētīrī(ment-measure 根)「量出来」，diameter 是希腊 διά + μέτρον「量过去」；一个是量出的维度，一个是量出的跨度，不同根。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  },
  {
    "rootId": "numer",
    "senses": [
      {
        "sense": "一条条数出来",
        "gloss": "e-(逐条) + numer + -ate：把数目逐项报出",
        "hook": "搬家时一件件数着打勾的那张清单",
        "words": [
          "enumerate"
        ]
      },
      {
        "sense": "多到数不清",
        "gloss": "in-(否定) + numer + -able：数量不可计数",
        "hook": "散场后地上扫出三大袋的荧光棒",
        "words": [
          "innumerable"
        ]
      },
      {
        "sense": "不具备数的能力",
        "gloss": "in-(否定) + numer + -ate：不懂数学的状态",
        "hook": "会读书却看不懂家庭预算的那个人",
        "words": [
          "innumerate"
        ]
      },
      {
        "sense": "超出编制数目",
        "gloss": "super-(超出) + numer + -ary：编制之外的额外名额",
        "hook": "名单外多招的那三名替补演员",
        "words": [
          "supernumerary"
        ]
      },
      {
        "sense": "计算能力的状态",
        "gloss": "numer + -acy：会算、能用数的素养",
        "hook": "结账时顺手算出哪种包装更划算",
        "words": [
          "numeracy"
        ]
      }
    ],
    "memoryHook": "numerus「数目·计数」：numer 是一串数——逐条数出来是 enumerate，数不清是 innumerable，不懂数是 innumerate，超出编制数是 supernumerary，会算的素养是 numeracy；in- 在这里永远是“不”，super- 是“超出”。",
    "analogies": [
      "innumerable 与 innumerate 只差 -able / -ate：in- + numer + -able 说的是“东西多到数不完”，in- + numer + -ate 说的是“人不会数”；一个讲物的数量，一个讲人的能力。",
      "enumerate 与 numeracy 是 numer 一根的动词、名词两端：enumerate 是“数出来”的动作，numeracy 是“会数”的状态。",
      "numeracy 与 measurement(测量，已落盘) 都可宽泛译作能力或过程，但 measurement 是 mensurāre(ment-measure 根)「量出来」的过程，numeracy 是 numerus「数目」的素养；一个量，一个数，不同根。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-16.draft.ts（group-16）"
      ]
    }
  }
];
