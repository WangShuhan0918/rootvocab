/**
 * 组批次 group-25（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "literature",
    "surface": "literature",
    "ipa": {
      "uk": "/ˈlɪt.(ə.)ɹə.t͡ʃə(ɹ)/",
      "us": "/ˈlɪt.ə.t͡ʃɚ/"
    },
    "pos": "n",
    "rootIds": [
      "liter"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "文学；文学作品",
    "decomposition": [
      {
        "form": "liter",
        "lemma": "littera",
        "type": "root",
        "lang": "latin",
        "coreImage": "字母·文句"
      },
      {
        "form": "ature",
        "lemma": "-ātūra",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的事物"
      }
    ],
    "morphemeGloss": "liter-(字母、文句，littera) + -ature(与…有关的事物)：由字母写成的成篇作品集合 → 文学；具体的一部作品也称 literature",
    "mnemonic": "图书馆的每一排都在做同一件事：把散落的 litter(字母) 组织成能读下去的文句——把整座馆的作品当作一件事来称呼，就是 literature",
    "examples": [
      {
        "en": "The seminar read one novel from postwar literature and compared it with an earlier wartime diary.",
        "zh": "研讨班读了一部战后文学小说，并把它与更早的战时日记作了比较。"
      }
    ],
    "collocations": [
      "study literature",
      "world literature",
      "oral literature"
    ],
    "synonyms": [
      "letters",
      "literary works",
      "writing"
    ],
    "cognates": [
      "literacy",
      "literal",
      "literate",
      "obliterate"
    ],
    "irregularities": [
      "root-teaching-required：literature 是 littera 字母/文句根 B2 入口——liter-(文句) + -ature(相关事物) 把“文学”还原成“由字母写成的成篇作品”，学生由此先立 liter = 字母与文句，再进 literacy(读写能力) / literal(逐字的) 就有同一抓手。",
      "义项范围：literature 既可指文学这一领域，也可指一部或一批文学作品；本台账取常用总义，不与“文献、资料”泛义混讲。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'literature'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:literature<ety:bor<fro:littérature<ety:der<la:litterātūra>>>>|tree=1}}\nFrom {{inh|en|enm|literature}}, from {{der|en|fro|littérature}}, from {{der|en|la|literatura}} or {{m|la|litteratura}}, from {{m|la|littera||letter}}, from {{der|en|ett|-}}, from {{der|en|grc|διφθέρᾱ||tablet}}. Displaced native {{noncog|ang|bōccræft}}, literally \"''[[book]]'' + ''[[-craft]]''\", see [[Modern English]] [[bookcraft]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/literature",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "literacy",
    "surface": "literacy",
    "ipa": {
      "uk": "/ˈlɪtəɹəsi/",
      "us": "/ˈlɪtəɹəsi/"
    },
    "pos": "n",
    "rootIds": [
      "liter"
    ],
    "cefr": "B2",
    "frequencyRank": 11000,
    "difficulty": 1,
    "gloss": "读写能力；素养",
    "decomposition": [
      {
        "form": "liter",
        "lemma": "littera",
        "type": "root",
        "lang": "latin",
        "coreImage": "字母·文句"
      },
      {
        "form": "acy",
        "lemma": "-ācia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "性质·能力名词"
      }
    ],
    "morphemeGloss": "liter-(字母、文字) + -acy(性质、能力)：认识字母并能把文字读出来、写下去的能力 → 读写能力；扩展为某种基础素养",
    "mnemonic": "识字班的黑板上每天只做一件事：让学员认出一个 litter(字母)，再把它写进自己的句子——能认能写的状态，就是 literacy",
    "examples": [
      {
        "en": "The library opened a weekend programme to improve digital literacy among older residents.",
        "zh": "图书馆开设周末课程，提升老年居民的数字素养。"
      }
    ],
    "collocations": [
      "literacy rate",
      "improve literacy",
      "financial literacy"
    ],
    "synonyms": [
      "ability to read and write",
      "education",
      "proficiency"
    ],
    "cognates": [
      "literature",
      "literal",
      "literate",
      "obliterate"
    ],
    "irregularities": [
      "root-teaching-required：literacy 是 littera 字母根 B2 能力锚点——liter-(文字) + -acy(能力) 把“识字”讲成“能把字母读写成句”，学生由此看到 liter 不只指作品，也指掌握文字的基础能力，并能迁移出 functional literacy(实用读写能力)。",
      "词义扩展：本词常与 digital / financial 等搭配，形成“某领域的基本素养”；扩展义仍以“会处理文字与符号”为主线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'literacy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{suf|en|literate|alt1=liter(ate)|-acy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/literacy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "literal",
    "surface": "literal",
    "ipa": {
      "uk": "/ˈlɪt(ə)ɹəl/",
      "us": "/www.oxforddictionaries.com/"
    },
    "pos": "adj",
    "rootIds": [
      "liter"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 1,
    "gloss": "字面的；逐字的",
    "decomposition": [
      {
        "form": "liter",
        "lemma": "littera",
        "type": "root",
        "lang": "latin",
        "coreImage": "字母·文句"
      },
      {
        "form": "al",
        "lemma": "-ālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "liter-(字母、文字) + -al(与…有关的)：按照文字表面、而不是引申义来理解的 → 字面的；按原字逐个照搬的 → 逐字的",
    "mnemonic": "朋友说“我快饿死了”，你却去查他有没有写遗嘱——只抓 litter(字面文字)、不看语境的读法，就是 literal",
    "examples": [
      {
        "en": "The editor asked for the literal wording because the legal clause could not bear a metaphor.",
        "zh": "编辑要求保留字面措辞，因为这条法律条款不能承受隐喻。"
      }
    ],
    "collocations": [
      "literal meaning",
      "a literal translation",
      "literal interpretation"
    ],
    "synonyms": [
      "word-for-word",
      "exact",
      "unmetaphorical"
    ],
    "antonyms": [
      "figurative",
      "metaphorical"
    ],
    "cognates": [
      "literature",
      "literacy",
      "literate",
      "obliterate"
    ],
    "irregularities": [
      "root-teaching-required：literal 是 littera 字母根 B2 语义锚点——liter-(字母) + -al(与…有关的) 把“字面的”还原成“按字母写出来的表面义”，学生由此能把 literal 与 figurative 对照，并理解“字面翻译”为什么叫 literal translation。",
      "语境提示：literal 的反义不是“错误”，而是 figurative / metaphorical；教学宜用同一句话的字面义与比喻义并列。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'literal'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:literal<ety:bor<fro:literal>>|tree=1}}\n\nFrom {{inh|en|enm|literal}}, from {{der|en|fro|literal}}, from {{der|en|la-lat|litteralis}} or {{m|la|literalis||of or pertaining to letters or to writing}}, from {{der|en|la|littera}} or {{m|la|litera||a letter}}. See {{m|en|letter}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/literal",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "literate",
    "surface": "literate",
    "ipa": {
      "uk": "/ˈlɪtəɹət/",
      "us": "/ˈlɪtəɹət/"
    },
    "pos": "adj",
    "rootIds": [
      "liter"
    ],
    "cefr": "C1",
    "frequencyRank": 13000,
    "difficulty": 2,
    "gloss": "有读写能力的；熟练的",
    "decomposition": [
      {
        "form": "liter",
        "lemma": "littera",
        "type": "root",
        "lang": "latin",
        "coreImage": "字母·文句"
      },
      {
        "form": "ate",
        "lemma": "-ātus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "具备…的"
      }
    ],
    "morphemeGloss": "liter-(字母、文字) + -ate(具备…的)：具备处理文字能力的 → 有读写能力的；在某领域读写熟练的 → 熟练的",
    "mnemonic": "刚学会认字的孩子把 bus stop 念给奶奶听——能靠着 litter(字母) 独立读出路牌的人，就是 literate",
    "examples": [
      {
        "en": "The project aimed to make every graduate financially literate before leaving campus.",
        "zh": "这个项目希望让每位毕业生在离校前都具备基本的理财知识。"
      }
    ],
    "collocations": [
      "computer literate",
      "financially literate",
      "become literate"
    ],
    "synonyms": [
      "educated",
      "proficient",
      "able to read and write"
    ],
    "cognates": [
      "literature",
      "literacy",
      "literal",
      "obliterate"
    ],
    "irregularities": [
      "词源后缀：-ate 在本词是形容词性“具备…的”，与 obliterate 的动词尾 -ate 不同；教学时把 literate 当“具备 liter 的人”，把 obliterate 当“对 liter 施加动作”，避免同形尾混淆。",
      "搭配扩展：literate 可与 computer / financially 等连用，表示某方面熟练；本台账取“有读写能力的、熟练的”总义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'literate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{inh+|en|enm|litterate}}, borrowed from {{der|en|la|lītterātus}}, {{m|la|līterātus}}, see {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}} and {{af|en|-ate|id1=substantive|pos1=noun-forming suffix}}. {{dbt|en|literato|literatus}}.\n\nDisplaced native {{ncog|ang|stæfwīs}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/literate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "obliterate",
    "surface": "obliterate",
    "ipa": {
      "uk": "/əˈblɪtəɹeɪt/",
      "us": "/əˈblɪtəˌɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "liter"
    ],
    "cefr": "C1",
    "frequencyRank": 26000,
    "difficulty": 3,
    "gloss": "抹掉；彻底消灭",
    "decomposition": [
      {
        "form": "ob",
        "lemma": "ob-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "覆盖·压倒"
      },
      {
        "form": "liter",
        "lemma": "littera",
        "type": "root",
        "lang": "latin",
        "coreImage": "字母·文句"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "使成为·做"
      }
    ],
    "morphemeGloss": "ob-(覆盖) + liter(文字、字迹) + -ate(使成为)：用覆盖的方式把字迹抹去 → 抹掉；把痕迹彻底压掉 → 彻底消灭",
    "mnemonic": "涂改液盖住信纸上的字，再用力一擦，连纸面的压痕都消失——ob(盖住) + liter(字迹) + ate(做) 这个动作，就是 obliterate",
    "examples": [
      {
        "en": "The wildfire advanced so quickly that it threatened to obliterate the wooden watchtower.",
        "zh": "野火蔓延得极快，眼看就要把那座木制瞭望塔彻底烧毁。"
      }
    ],
    "collocations": [
      "obliterate the records",
      "obliterate a village",
      "obliterate all traces"
    ],
    "synonyms": [
      "erase",
      "destroy completely",
      "wipe out"
    ],
    "antonyms": [
      "preserve",
      "record"
    ],
    "cognates": [
      "literature",
      "literacy",
      "literal",
      "literate"
    ],
    "irregularities": [
      "词源讲法：obliterate 的字面路径是“覆盖文字”——古代用新墨或刮除方式盖掉字迹，进而引申为“抹除、毁灭”；词源引文仍待证据层核验。",
      "宾语选择：既可接可抹掉的 records / traces，也可接会被毁灭的 buildings / villages；教学以“痕迹被覆盖至不可见”为主线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'obliterate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{wikidata lexeme|L227576}}\n{{PIE word|en|h₁epi}}{{root|en|ine-pro|*h₁lengʷʰ-}}\n(start of 17th century) From earlier {{m|en|obliterat}}, {{lbor|en|la|obliterātus|nocap=1}}, {{m|la|oblitterātus|t=having been blotted out, effaced, erased; having been forgotten}} (see {{l|en|-ate|id=verb|pos=verb-forming suffix, of participial origin}}). {{m|la||Obliterātus}} and {{m|la||oblitterātus}} are respectively the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}}s of {{m|la|obliterō}} and {{m|la|oblitterō|t=to blot out, efface, erase, obliterate; to cause to be forgotten}}, probably either:\n\n* from {{m|la|ob-|pos={{glossary|prefix}} meaning ‘against; towards’}} + {{m|la|littera|t=letter of the alphabet; (''metonymically'') handwriting}} (further etymology unknown);<ref>{{R:OED Online|pos=v|id=129732|date=December 2022|nodot=1}}; {{R:Lexico|pos=v}}</ref> or\n* from {{m|la|oblītus|t=disregarded, neglected; forgotten}}, influenced by {{m|la|littera}}. {{m|la||Oblītus}} is the perfect passive participle of {{m|la|oblinō|t=to daub over, besmear}}, from {{m|la|ob-}} + possibly ultimately from {{der|en|ine-pro|*h₁lengʷʰ-|t=not heavy, light; brief; swift}}.\n\n{{col-top|2|cog}}\n* {{cog|ca|obliterar|t=to erase; to cancel (a stamp); to close up or fill (a body cavity, vessel, etc.)}}\n* {{cog|frm|oblitérer}} (modern {{cog|fr|oblitérer|t=to cause (memories) to fade; to block, obstruct; to cancel (a stamp, ticket, etc.) so it cannot be reused}})\n* {{cog|pt|obliterar|t=to destroy completely; to erase}}\n* {{cog|es|obliterar|t=to destroy completely; to erase}}\n{{col-bottom}}\n\n====Pronunciation====\n* {{IPA|en|/əˈblɪtəɹeɪt/|a=RP}}\n* {{IPA|en|/əˈblɪtəˌɹeɪt/|/oʊ-/|[-ɾə-]|a=GA}}\n* {{audio|en|En-us-obliterate.ogg|a=GA}}\n* {{hyphenation|en|ob|lit|er|ate}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}}\n## To [[destroy]] (someone or something) [[completely]], [[leave#Verb|leaving]] no [[trace#Noun|trace]]; to [[annihilate]], to [[wipe out]].\n##: {{synonyms|en|bedash|do away with|eradicate|extirpate|raze|uproot|Thesaurus:destroy}}\n##* {{RQ:Bacon Learning|book=1|folio=31|passage=[H]e &#91;{{w|Pope Gregory I}}&#93; deſigned to '''obliterate''' and extinguiſh the memorie of Heathen antiquitie and Authors.}}\n##* {{RQ:Baxter Catholick Theologie|part=1|section=XVIII|sectionname=A Confutation of Dr. [[w:William Twisse|Twisse]]'s Digr. 5. l. 2. Sect. 1. Vind. Grat|para=588|page=94|passage=This opinion ſeemeth to me, to leave very little or no place for the Chriſtian Religion. For {{...}} It '''obliterateth''' the notion of Gods Holineſs, vvhich to be no Holineſs, but a common or indifferent thing.}}\n##* {{RQ:Grew Cosmologia Sacra|chapter=Of Mind. And First, of Phancy, or Phantastick Mind.|para=21|page=43|passage=VVhen vve forget Things; either the Impreſſions are '''obliterated''', or the Images diſſolved into their firſt Principles, or Exterminated from the Brain, vvith the Current of the Animal Spirits into the Nerves.}}\n##* {{RQ:Macaulay History of England|volume=I|chapter=IV|page=450|passage=All tenderness for the feelings of others, all selfrespect,<!--sic--> all sense of the becoming, were '''obliterated''' from his &#91;{{w|George Jeffreys, 1st Baron Jeffreys}}'s&#93; mind.}}\n##* {{RQ:Whitman Specimen Days|chapter=Preface, 1872|page=279|passage=The Four Years' War is over— {{...}} A new race, a young and lusty generation, already sweeps in with oceanic currents, '''obliterating''' the war, and all its scars, its mounded graves, and all its reminiscences of hatred, conflict, death. So let it be '''obliterated'''.}}\n##* {{RQ:Black Madcap Violet|volume=II|chapter=England, Farewell!|pages=182–183|pageref=182|passage=That is what distance does for us; the harsh and bitter feelings of this or that experience are slowly '''obliterated''', and memory begins to look kindly on the past.}}\n##* {{quote-book|en|author=[[w:E. A. Wallis Budge|E[rnest] A[lfred Thompson] Wallis Budge]]|chapter=Appendix: Translations from the Pyramid Texts of [[w:Pepi I Meryre|Pepi I]], [[w:Merenre Nemtyemsaf I|Mer-en-Rā]], and [[w:Pepi II Neferkare|Pepi II]]|title={{w|Osiris}} and the Egyptian Resurrection{{nb...|[...] Illustrated after Drawings from Egyptian Papyri and Monuments}}|location=London|publisher=Philip Lee Warner; New York, N.Y.: [[w:G. P. Putnam's Sons|G[eorge] P[almer] Putnam’s Sons]]|year=1911|page=363|pageurl=https://archive.org/details/osirisegyptianre02budg/page/363/mode/1up|oclc=1686705|passage=The seal of Pepi is in the House of Rurutȧ. The god who '''obliterateth''' sin, Ȧṭer-ȧsfet, '''obliterateth''' the transgressions which belong to Pepi in the presence of Khenti-merti in Sekhem.}}\n##* {{quote-journal|en|author=Benedict le Vay|title=The Heroes of Soham&nbsp;…|magazine=[[w:Rail (magazine)|Rail]]|location=Peterborough, Cambridgeshire|publisher=[[w:Bauer Media Group|Bauer Media]]|date=12 January 2022|issue=948|page=43|issn=0953-4563|oclc=999467860|passage=Soham's station had been completely '''obliterated''' (the replacement was to close in 1965 and is only now being reopened).}}\n##* {{RQ:en:New York Times|author=Julian E. Barnes|title=Strike Set Back Iran’s Nuclear Program by Only a Few Months, U.S. Report Says|date=2025-06-24|url=https://www.nytimes.com/2025/06/24/us/politics/iran-nuclear-sites.html|author2=Helene Cooper|author3=Eric Schmitt|author4=Ronen Bergman|author5=Maggie Haberman|passage=The initial damage assessment suggests that President Trump’s claim that Iran’s nuclear facilities were “'''obliterated'''” was overstated.}}\n## To [[hide#Verb|hide]] (something) by [[cover#Verb|covering]] it; to [[conceal]], to obscure.\n##: {{ux|en|The rainclouds '''obliterated''' the sun as they swept across the sky.}}\n##* {{RQ:Topsell Foure-footed Beastes|chapter=The English Bloudhounde|page=152|passage=Likevviſe the fragrancy of euery greene herbe yeeldeth ſuch a ſauour, as doth not a little '''obliterate''' and ouerſvvay the ſauour of the beaſt: {{...}}}}\n##* {{quote-book|en|author=[[w:George Horne (bishop)|George Horne]]|chapter=Discourse II. The Sinner Called.|title=Discourses on Several Subjects and Occasions|edition=4th|location=Oxford, Oxfordshire|publisher={{...|Printed for}} J. Cooke; and [[w:George Robinson (bookseller)|G. G. J. and J. Robinson]], [[w:Thomas Cadell (publisher)|T[homas] Cadell]], and [[w:Rivington (publishers)|F[rancis] and C[harles] Rivington]],{{nb...|London.}}|month=(date written)|year=a. 1793<!--year after author's death-->|year_published=1793|volume=II|page=33|pageurl=https://books.google.com/books?id=RkIRAAAAIAAJ&pg=PA33|oclc=1205091892|passage=When the ſhadows of the evening are ſtretched out, {{...}} when the veil, that is caſt over the face of nature, '''obliterateth''' the variety of colours which owe their being to the light, and aboliſheth all the diſtinction of objects thence ariſing, introducing a joyleſs and uncomfortable uniformity, and rendering it impoſſible for any to \"go forth to their labour;\" {{...}} then it is that deep ſleep falleth upon man.}}\n## {{lb|en|also|figuratively}} To [[make#Verb|make]] (a [[drawing#Noun|drawing]], [[text#Noun|text]] which is [[print#Verb|printed]] or [[write#Verb|written]], etc.) [[indecipherable]], either by [[erase#Verb|erasing]] or [[obscure#Verb|obscuring]] it; to [[blot out]], to [[efface]], to [[delete#Verb|delete]].\n##: {{hyponyms|en|deface|paint out|q3=of text|mark out|q4=of text|strike through|Thesaurus:delete}}\n##* {{RQ:Speed Historie of Great Britaine|chapter=[[w:Elagabalus|Antoninus Heliogabalus]]|page=235|column=1|para=6|passage=The ''Senate'' approuing all that vvas done, decreed that his name ſhould bee '''obliterated''' out of all monuments in ''Rome'', and neuer any ''Antoninus'' (a name before very gratious) ſhould rule againe their ''Empire'': ſo odious vvas the remembrance of this ''Image of Ignominy''.}}\n##* {{quote-book|en|author=w:Daniel Featley|chapter=The Danger of Relapse. The LVI Sermon.|title=Clavis Mystica: A Key Opening Divers Difficult and Mysterious Texts of Holy Scripture;{{nb...|Handled in Seventy Sermons, Preached at Solemn and Most Celebrious Assemblies, upon Speciall Occasions, in England and France.}}|location=London|publisher={{...|Printed by}} R[obert] Y[oung] for Nicolas Bourne,{{nb...|at the south entrance of the Royall Exchange}}|year=1636|page=773|pageurl=https://books.google.com/books?id=RSWUl6AKxs4C&pg=PA773|oclc=1356168089|passage=[A]s one foule blot or daſh vvith a pen defaceth a vvhole vvriting, ſo one foule and enormous crime ''daſheth'' and '''''obliterateth''''' the ''faireſt copy'' of a vertuous life.}}\n##* {{RQ:More Psychodia|chapter=Psychathanasia|book=2|canto=3|stanza=11|page=51|passage=As vvhen a name lodg'd in the memory, / But yet through time almoſt '''obliterate''', / Confuſely hovers near the phantaſie: / The man that's thus affected bids relate / A catologue of names.}}\n##* {{RQ:Hale Contemplations|chapter=Of the Knowledge of Christ Crucified|page=247|passage=Becauſe our Conſcience is ſprinkled by the blood of Chriſt, vvhich defaceth and '''obliterateth''' all thoſe black ''Items'', that othervviſe vvould be continually calling upon us.}}\n##* {{quote-book|en|author=Hyam Isaacs|chapter=Remarks on the Traditions and Ceremonies of the Jews|title=Ceremonies, Customs, Rites, and Traditions of the Jews,{{nb...|Interspersed with Gleanings from the Jerusalem and Babylonish Talmud, and the Targums, Mishna, Gemara, Maimonides, Abarbanel, Zohar, Aben-Ezra, Oral Law, etc. etc. in a Manner Never Before Published. Also, a Copious Selection from Some of Their Prayers, as Translated and used by the Polish and German Jews, at the Present Time, in Their Different Synagogues.}}|edition=2nd|location=London|publisher={{...|Printed by}} T. and C. Buck,{{nb...|4, Cullum Street, Fenchurch Street; and published by}} [for] S. Holdworth,{{nb...|Amen Corner, Paternoster Row.}}|year=1836|page=58|pageurl=https://archive.org/details/ceremoniescustom00isaa/page/58/mode/1up|oclc=18734594|passage=Blessed art thou, O Lord, universal King! who pardonest and forgivest our sins, and the sins of thy people Israel, and '''obliteratest''' our guilt year after year; {{...}}}}\n##* {{RQ:Bulwer-Lytton Last of the Barons|volume=I|chapter=Ill Fares the Country Mouse in the Traps of Town|page=66|passage=The walls had been rudely painted, (for arras then was rare, even among the wealthiest,) but the colours were half '''obliterated''' by time and damp.}}\n##* {{RQ:Hardy Tess|passage=At least she could not be comfortable there till long years should have '''obliterated''' her keen consciousness of it.}}\n##* {{RQ:Chambers Younger Set|chapter=Silverside|page=316|passage=Elbows almost touching they leaned at ease, idly reading the almost '''obliterated''' lines engraved there. \"I never understood it,\" she observed, lightly scornful. \"What occult meaning has a sun-dial for the spooney? ''I'm'' sure I don't want to read riddles in a strange gentleman's optics.\"|footer=An adjective use.}}\n## {{lb|en|biology|pathology|surgery|chiefly|passive}} To [[impair#Verb|impair]] the [[function#Noun|function]] and/or [[structure#Noun|structure]] of (a [[body#Noun|body]] [[cavity]], [[vessel]], etc.) by [[ablate|ablating]] or [[occlude|occluding]] it (in the latter case, chiefly by [[fill#Verb|filling it]] with [[tissue#Noun|tissue]]).\n##* {{quote-journal|en|author=F. Ronald Edwards|title=Vascular Compression of the Trachea and Oesophagus|editors=[[w:Norman Barrett|N[orman] R[upert] Barrett]]; [[w:John Guyett Scadding|J[ohn] G[uyett] Scadding]]|journal=[[w:Thorax (journal)|Thorax]]|location=London|publisher=w:British Medical Association|month=September|year=1959|volume=XIV|issue=3|page=187|pageurl=https://archive.org/details/in.ernet.dli.2015.71424/page/n185/mode/1up|column=1|doi=10.1136/thx.14.3.187|issn=0040-6376|oclc=1035671178|pmid=13819403|passage=In the developing embryo the foregut is surrounded by a group of vascular structures of bilateral distribution connected with the branchial arches. Portions of these arches are '''obliterated''' to form the normally described aorta and great vessels. The ultimate persistence of only one main vascular arch, the left, as the aorta, permits the trachea and oesophagus to lie freely to its right side.}}\n##* {{quote-journal|en|author=R. H. Elphinstone; R. G. Spector|title=Sarcoma of the Pulmonary Artery|editors=[[w:Norman Barrett|N[orman] R[upert] Barrett]]; [[w:John Guyett Scadding|J[ohn] G[uyett] Scadding]]|journal=[[w:Thorax (journal)|Thorax]]|url=https://thorax.bmj.com/content/14/4/333.long|location=London|publisher=w:British Medical Association|month=December|year=1959|volume=XIV|issue=4|page=335|pageurl=https://archive.org/details/in.ernet.dli.2015.71424/page/n335/mode/1up|column=1|doi=10.1136/thx.14.4.333|issn=0040-6376|oclc=1035671178|pmid=13820092|passage=The pleural sac was '''obliterated''' by firm fibrous adhesions over the right upper lobe.}}\n##* {{quote-journal|en|author=Ira W. DuBrow; Sheldon O. Burman; Decio O. Elias; Alois R. Hastreiter; Raymond J. Pietras|title=Aortic Arch in the Neck|journal=w:The Journal of Thoracic and Cardiovascular Surgery|location=[St. Louis, Mo.|publisher=[[w:Mosby (imprint)|Mosby]]?]|month=July|year=1974|volume=68|issue=1|page=27|column=1|doi=10.1016/s0022-5223(19)41681-4|issn=0022-5223|pmid=4834061|passage=Compression of an aneurysm of the left carotid artery should '''obliterate''' only the pulses of the distribution of this artery, not those of the femoral arteries. If the mass is an aneurysm of the right common carotid artery, manual compression should '''obliterate''' the distribution of this vessel and, because of its location, may also '''obliterate''' the vessels of the right arm. However, femoral pulsations should be preserved.}}\n## {{lb|en|philately}} To [[cancel#Verb|cancel]] (a [[postage stamp]]) with a [[postmark#Noun|postmark]] so it cannot be [[reuse#Verb|reused]].\n# {{lb|en|intransitive}}\n## To be destroyed completely, leaving no trace.\n## {{lb|en|biology|pathology}} Of a body cavity, vessel, etc.: to close up or fill with tissue; of [[perfusion]] or a [[pulse#Noun|pulse]]: to [[cease]] owing to [[obstruction]].\n##: {{ux|en|distal pulses '''obliterate''' until perfusion is restored}}\n\n=====Conjugation=====\n{{en-conj|old=1|stem=obliterat}}\n\n=====Derived terms=====\n{{col3|en\n|obliterable\n|obliterated<pos:adjective>\n|[[obliterating]] {{qualifier|adjective|noun}}\n|obliteratingly\n|obliterative\n|obliterator\n|obliterature<qq:obsolete, rare in one sense>\n|unobliterable\n|unobliterated\n|abliterate\n}}\n\n=====Related terms=====\n* {{l|en|obliteration}}\n\n=====Translations=====\n{{trans-top|to destroy (someone or something) completely, leaving no trace}}\n* Albanian: {{t-needed|sq}}\n* Arabic: {{t|ar|عَفَا}}\n* Aramaic:\n*: Classical Syriac: {{t|syc|ܟܦܪ}}\n* Armenian: {{t-needed|hy}}\n* Belarusian: {{t|be|вынішчыць|pf}}, {{t|be|вынішчаць|impf}}, {{t|be|знішчыць|pf}}, {{t|be|знішчаць|impf}}\n* Bulgarian: {{t+|bg|изличавам}}, {{t+|bg|унищожавам}}, {{t+|bg|ни́щя|impf}} {{qualifier|dialectal}}\n* Catalan: {{t+|ca|anihilar}}, {{t+|ca|aniquilar}}, {{t+|ca|destrossar}}, {{t+|ca|destruir}}, {{t+|ca|esmicolar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|滅}}, {{t+|cmn|衊}}, {{t+|cmn|泯}}, {{t+|cmn|夷}}\n* Danish: {{t+|da|tilintetgøre}}, {{t|da|udslette}}\n* Dutch: {{t|nl|ecraseren}}, {{qualifier|archaic}}{{t+|nl|uitwissen}}\n* Esperanto: {{t|eo|neniigi}}\n* Estonian: {{t-needed|et}}\n* Finnish: {{t+|fi|hävittää}}, {{t+|fi|tuhota}}\n* French: {{t+|fr|annihiler}}, {{t+|fr|effacer}}, {{t+|fr|écraser}}, {{t+|fr|volatiliser}}, {{t+|fr|anéantir}}, {{t+|fr|pulvériser}}\n* Georgian: {{t-needed|ka}}\n* German: {{t+|de|auslöschen}}, {{t+|de|verwischen}}\n* Greek: {{t+|el|εξαφανίζω}}\n* Hebrew: {{t+|he|מָחָה|m|tr=makha}}, {{t|he|הִכְחִיד|m|tr=hikh-khid}}\n* Hungarian: {{t+|hu|eltöröl}}, {{t+|hu|kiirt}}\n* Icelandic: {{t|is|afmá}}\n* Italian: {{t+|it|obliterare}}, {{t+|it|annullare}}, {{t+|it|spazzare}}\n* Japanese: {{t|ja|[[撃破]][[する]]|tr=げきはする, gekiha suru}}, {{t+|ja|滅|tr=めつ, metsu}}\n* Korean: {{t+|ko|말살하다}}, {{t+|ko|멸(滅)}}, {{t+|ko|멸망하다}}\n* Latin: {{t|la|oblitterō}}, {{t+|la|annihilō}}\n* Latvian: {{t-needed|lv}}\n* Lithuanian: {{t-needed|lt}}\n* Macedonian: {{t|mk|сотре}}\n* Māori: {{t|mi|urupatu}}\n* Marathi: {{t|mr|पुसणे}}\n* Norwegian:\n*: Bokmål: {{t|nb|utslette}}, {{t|nb|utrydde}}\n*: Nynorsk: {{t|nn|utslette}}, {{t|nn|utsletta}}\n* Polish: {{t+|pl|wyniszczać|impf}}, {{t+|pl|wyniszczyć|pf}}, {{t+|pl|zabijać|impf}}, {{t+|pl|zabić|pf}}, {{t+|pl|wymazywać|impf}}, {{t+|pl|wymazać|pf}}\n* Portuguese: {{t+|pt|obliterar}}, {{t+|pt|aniquilar}}\n* Romanian: {{t-needed|ro}}\n* Russian: {{t+|ru|уничтожа́ть|impf}}, {{t+|ru|уничто́жить|pf}}\n* Spanish: {{t+|es|obliterar}}, {{t+|es|aniquilar}}, {{t+|es|arrasar}}, {{t+|es|borrar}}, {{t+|es|destruir}}, {{t+|es|remover}}\n* Swedish: {{t+|sv|utplåna}}\n* Tamil: {{t+|ta|அழி}}\n* Thai: {{t+|th|ล้าง}}\n* Turkish: {{t+|tr|yok etmek}} {{t|tr|yerle bir etmek}}\n*: Ottoman Turkish: {{t|ota|افنا ایتمك|tr=ifna etmek}}, {{t|ota|قازیمق|tr=kazımak}}\n* Ukrainian: {{t|uk|зни́щувати|impf}}, {{t|uk|зни́щити|pf}}\n* Vietnamese: {{t+|vi|mạt sát}} {{qualifier|archaic}}\n* Welsh: {{t+|cy|dileu}}, {{t+|cy|difodi}}\n{{trans-bottom}}\n\n{{trans-see|to make (a drawing, text which is printed or written, etc.) indecipherable|efface|erase}}\n{{trans-see|to hide (something) by covering it|conceal|obscure}}\n\n{{trans-top|to impair the function and/or structure of (a body cavity, vessel, etc.) by ablating or occluding it}}\n* Catalan: {{t+|ca|obliterar}}\n* Finnish: {{t+|fi|täyttää}}\n* Macedonian: {{t-needed|mk}}\n* Polish: {{t+|pl|zacierać|impf}}, {{t+|pl|zatrzeć|pf}}\n{{trans-bottom}}\n\n{{trans-see|to cancel (a postage stamp) with a postmark so it cannot be reused|cancel}}\n\n{{trans-top|to destroy completely, leaving no trace}}\n* Finnish: {{t+|fi|hävittää}}, {{t+|fi|tuhota}}\n* Macedonian: {{t-needed|mk}}\n* Polish: {{t+|pl|kasować|impf}}, {{t+|pl|skasować|pf}}, {{t+|pl|usuwać|impf}}, {{t+|pl|usunąć|pf}}\n{{trans-bottom}}\n\n{{trans-top|of a body cavity, vessel, etc.: to close up or fill with tissue; of perfusion or a pulse: to cease owing to obstruction}}\n* Finnish: {{t+|fi|täyttyä}}\n* Macedonian: {{t-needed|mk}}\n* Polish: {{t+|pl|zarastać|impf}}, {{t+|pl|zarosnąć|pf}}, {{t+|pl|zanikać|impf}}, {{t+|pl|zaniknąć|pf}}, {{t+|pl|zamykać|impf}}, {{t+|pl|zamknąć|pf}}\n{{trans-bottom}}\n\n====See also====\n* {{l|en|obliviate}}, {{l|en|oblivion}}<!--often obliteration leads to oblivion; erasure and being forgotten are themes in common-->",
      "sourceUrl": "https://en.wiktionary.org/wiki/obliterate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "resonance",
    "surface": "resonance",
    "ipa": {
      "uk": "/ˈɹɛzənəns/",
      "us": "/ˈɹɛzənəns/"
    },
    "pos": "n",
    "rootIds": [
      "son"
    ],
    "cefr": "C1",
    "frequencyRank": 17000,
    "difficulty": 2,
    "gloss": "共鸣；回响",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回·反复"
      },
      {
        "form": "son",
        "lemma": "sonus",
        "type": "root",
        "lang": "latin",
        "coreImage": "声响·鸣响"
      },
      {
        "form": "ance",
        "lemma": "-antia",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "状态·性质名词"
      }
    ],
    "morphemeGloss": "re-(回、反复) + son(声响) + -ance(状态)：声音反复回来的状态 → 回响；声音或话语在人心中反复振荡 → 共鸣",
    "mnemonic": "空教堂里敲一下钟，re(回来) 的 son(声响) 沿着石壁绕了好几圈才散——那股反复回来的余音，就是 resonance",
    "examples": [
      {
        "en": "The empty hall gave the singer’s last note a long resonance that faded behind the balcony.",
        "zh": "空旷的大厅让歌手最后一个音拖出长长的回响，才在楼座后方渐渐消散。"
      }
    ],
    "collocations": [
      "a resonance with readers",
      "natural resonance",
      "resonance in the room"
    ],
    "synonyms": [
      "echo",
      "reverberation",
      "affinity"
    ],
    "cognates": [
      "resonate",
      "consonant",
      "sonata",
      "ultrasonic"
    ],
    "irregularities": [
      "抽象引申：resonance 从物理“回响”转为情感、思想上的“共鸣”；两个义项共用 re-(回) + son(响)，教学可用空厅余音作物理起点。",
      "搭配注意：与 readers / audience 搭配时，resonance 强调话语在对方心里持续产生影响，不宜直接等同于 agree。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'resonance'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fro|resonance}} (French {{m|fr|résonance}}), from {{uder|en|la|resonantia||echo}}, from {{m|la|resonō||to resound}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/resonance",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "resonate",
    "surface": "resonate",
    "ipa": {
      "uk": "/ˈɹɛz.əˌneɪt/",
      "us": "/ˈɹɛz.əˌneɪt/"
    },
    "pos": "v",
    "rootIds": [
      "son"
    ],
    "cefr": "C1",
    "frequencyRank": 21000,
    "difficulty": 2,
    "gloss": "产生共鸣；回响",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回·反复"
      },
      {
        "form": "son",
        "lemma": "sonus",
        "type": "root",
        "lang": "latin",
        "coreImage": "声响·鸣响"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "re-(回、反复) + son(声响) + -ate(动词)：让声音反复回来地响 → 回响；让话语在听者心里反复振荡 → 引起共鸣",
    "mnemonic": "演讲者讲到“第一次离家”的细节时，台下有人点头、有人红了眼眶——那句话在听众心里 re(来回) son(响) 起来，就是 resonate",
    "examples": [
      {
        "en": "The speaker’s story about leaving home made the audience resonate with memories of their own.",
        "zh": "演讲者离家的故事让观众与自己的回忆产生了共鸣。"
      }
    ],
    "collocations": [
      "resonate with readers",
      "ideas that resonate",
      "resonate through the room"
    ],
    "synonyms": [
      "echo",
      "strike a chord",
      "appeal"
    ],
    "cognates": [
      "resonance",
      "consonant",
      "sonata",
      "ultrasonic"
    ],
    "irregularities": [
      "及物与不及物：resonate 常以 resonate with 出现，也可用及物结构表达“使……共鸣”；教学重点是声音反复回来的意象，而非死记两种句型。",
      "与名词形式分层：resonance 是“共鸣、回响”这一状态，resonate 是“产生共鸣”这一动作；两者词根与引申路径相同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'resonate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:resonō|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/resonate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "consonant",
    "surface": "consonant",
    "ipa": {
      "uk": "/ˈkɒn.sə.nənt/",
      "us": "/ˈkɑn.sə.nənt/"
    },
    "pos": "n",
    "rootIds": [
      "son"
    ],
    "cefr": "C1",
    "frequencyRank": 19000,
    "difficulty": 2,
    "gloss": "辅音；和音，和谐音",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·一起"
      },
      {
        "form": "son",
        "lemma": "sonus",
        "type": "root",
        "lang": "latin",
        "coreImage": "声响·鸣响"
      },
      {
        "form": "ant",
        "lemma": "-āns",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "发出…的"
      }
    ],
    "morphemeGloss": "con-(共同) + son(响) + -ant(发出…的)：与元音共同发声的音 → 辅音；在音乐里，与主音一起鸣响的音 → 和音、和谐音",
    "mnemonic": "字母 b、c、d 自己唱不出长音，必须和 vowel 一起 son(响)：con(共同) 发出的那一半，就是 consonant",
    "examples": [
      {
        "en": "The teacher asked the class to repeat the hard consonant at the start of “cat”.",
        "zh": "老师让全班重复 cat 开头那个硬辅音。"
      }
    ],
    "collocations": [
      "final consonant",
      "a voiced consonant",
      "a consonant chord"
    ],
    "synonyms": [
      "speech sound",
      "harmony",
      "accord"
    ],
    "cognates": [
      "resonance",
      "resonate",
      "sonata",
      "ultrasonic"
    ],
    "irregularities": [
      "语言学义项：consonant 取“辅音”义时是名词，取“和谐的、一致的”义时是形容词；本台账取名词，教学可由“与元音共同发声”过渡到“与某事一致”。",
      "音乐义项：consonant 也可指与主音协调的和音，与 dissonant（不协和音）相对；该义项仍以 con-(共同) + son(响) 为核心。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'consonant'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:consonant<ety:bor<fro:consonant<ety:inh<la:cōnsonāns>>>>|tree=1}}\nFrom {{inh|en|enm|consonant}} or {{m|enm|consonaunt}}, from {{der|en|fro|consonant}}, from {{der|en|la|cōnsonāns||sounding with}}, from the prefix {{m|la|con-||with}} + the present participle {{m|la|sonāns||sounding}}, from {{m|la|sonāre||to sound}}. The Latin is a calque of {{der|en|grc|σύμφωνον}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/consonant",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sonata",
    "surface": "sonata",
    "ipa": {
      "uk": "/səˈnɑːtə/",
      "us": "/soʊˈneɪtə/"
    },
    "pos": "n",
    "rootIds": [
      "son"
    ],
    "cefr": "C1",
    "frequencyRank": 24000,
    "difficulty": 2,
    "gloss": "奏鸣曲",
    "decomposition": [
      {
        "form": "son",
        "lemma": "sonus / sonāre",
        "type": "root",
        "lang": "latin",
        "coreImage": "声响·鸣响"
      },
      {
        "form": "ata",
        "lemma": "-āta（意大利语阴性分词尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "被演奏出来的乐曲"
      }
    ],
    "morphemeGloss": "son(响、演奏) + -ata(被…的，意大利语分词尾)：被“响起来”的器乐作品 → 奏鸣曲；强调由乐器奏出、具有多乐章结构的乐曲",
    "mnemonic": "意大利乐谱封面写着 sonare“让它响”——把一件乐器单独 son(响) 出来的完整作品，就是 sonata",
    "examples": [
      {
        "en": "The pianist rehearsed a four-movement sonata before the festival’s opening night.",
        "zh": "钢琴家在音乐节开幕前排练了一首四个乐章的奏鸣曲。"
      }
    ],
    "collocations": [
      "a piano sonata",
      "play a sonata",
      "a four-movement sonata"
    ],
    "synonyms": [
      "instrumental composition",
      "sonata form piece"
    ],
    "cognates": [
      "resonance",
      "resonate",
      "consonant",
      "ultrasonic"
    ],
    "irregularities": [
      "借词说明：sonata 经意大利语进入英语，词源与拉丁 sonāre「鸣响」相连；教学以“让乐器响起来的曲子”为入口，不必把 -ata 当英语后缀。",
      "术语边界：sonata 是体裁名，与 sonata form（奏鸣曲式）相关但不完全等同；本台账取“奏鸣曲”这一常用总称。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sonata'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|it|sonata}}, from the feminine past participle of ''sonare'' (modern {{m|it|suonare}}), from {{der|en|la|sonāre||to make sound}}.  {{doublet|en|sounded}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sonata",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ultrasonic",
    "surface": "ultrasonic",
    "ipa": {
      "uk": "/ʌltɹəˈsɒnɪk/",
      "us": "/ʌltɹəˈsɒnɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "son"
    ],
    "cefr": "C1",
    "frequencyRank": 28000,
    "difficulty": 2,
    "gloss": "超声的；超声波的",
    "decomposition": [
      {
        "form": "ultra",
        "lemma": "ultra-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "超出·超过"
      },
      {
        "form": "son",
        "lemma": "sonus",
        "type": "root",
        "lang": "latin",
        "coreImage": "声响·鸣响"
      },
      {
        "form": "ic",
        "lemma": "-icus",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "ultra-(超出) + son(声响、频率) + -ic(与…有关的)：频率超出人耳可听范围的声波 → 超声的；指使用这种声波的技术或设备",
    "mnemonic": "人耳的 son(听觉) 上限像一堵墙，ultra(超过) 那道墙的声波听不见，却能让清洁机把缝隙里的油泥震出来——这就是 ultrasonic",
    "examples": [
      {
        "en": "The mechanic used an ultrasonic cleaner to loosen grease from the tiny valve.",
        "zh": "机修工用超声波清洗机松动了小阀门里的油污。"
      }
    ],
    "collocations": [
      "ultrasonic waves",
      "ultrasonic cleaning",
      "an ultrasonic sensor"
    ],
    "synonyms": [
      "above-audible-frequency",
      "high-frequency sound"
    ],
    "cognates": [
      "resonance",
      "resonate",
      "consonant",
      "sonata"
    ],
    "irregularities": [
      "术语对应：ultrasonic 指频率高于人耳听觉上限的声波，与 sonic（声的、音速的）和 infrasonic（次声的）构成频率分层；教学以 ultra-(超过) + son(声响) 为锚。",
      "设备搭配：ultrasonic cleaning / sensor 是常见技术搭配，形容词修饰的是设备所使用的声波，而非声音本身“很大”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ultrasonic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|ultra-|sonic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/ultrasonic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pronunciation",
    "surface": "pronunciation",
    "ipa": {
      "uk": "/pɹəˌnʌn.siˈeɪ.ʃən/",
      "us": "/pɹəˌnaʊn.siˈeɪ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "nunci"
    ],
    "cefr": "B2",
    "frequencyRank": 8000,
    "difficulty": 1,
    "gloss": "发音；读法",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "pro-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向前·公开"
      },
      {
        "form": "nunci",
        "lemma": "nuntius / nuntiāre（英语词面 pronunci-）",
        "type": "root",
        "lang": "latin",
        "coreImage": "通报·宣告"
      },
      {
        "form": "ation",
        "lemma": "-ātiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "pro-(向前、公开) + nunci(通报、说出) + -ation(行为结果)：把声音公开说出来的做法 → 发音；同一个词在不同语言或地区中的读法 → 读法",
    "mnemonic": "第一次念陌生的地名时，你在心里 pro(向前) 地把每个音 nunci(说出来)——那套把字变成声的办法，就是 pronunciation",
    "examples": [
      {
        "en": "Her pronunciation of the city’s name changed after she lived there for a year.",
        "zh": "在那座城市住了一年后，她对城市名的发音变了。"
      }
    ],
    "collocations": [
      "improve pronunciation",
      "a clear pronunciation",
      "British pronunciation"
    ],
    "synonyms": [
      "accent",
      "way of speaking",
      "articulation"
    ],
    "cognates": [
      "enunciate",
      "enunciation",
      "announce",
      "nuncio"
    ],
    "irregularities": [
      "root-teaching-required：pronunciation 是 nuntius 通报根 B2 发声锚点——pro-(向前、公开) + nunci(说出) + -ation(行为) 把“发音”讲成“把声音向前说出来的方式”，学生由此先立 nunci = 通报/说出，再进 enunciate(清楚说出) / announce(公开宣告) 就能沿“说出”迁移。",
      "拼写变化：英语词面写 pronunci-，中间是 -nunc- 而不是 nunti-；morphemeGloss 以语音适应解释这一变化，不把拼写差异当成另一根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pronunciation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|pronunciacioun}}, from {{der|en|frm|prononciation}}, {{m|frm|pronunciation}}, from {{der|en|la|prōnūntiātiō}}, noun of action from perfect passive participle {{m|la|prōnūntiātus}}, from verb {{m|la|prōnūntiāre||proclaim}}, from {{m|la|prō-||for}} + {{m|la|nūntiāre||announce}}. {{doublet|en|pronuntiatio}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/pronunciation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "enunciate",
    "surface": "enunciate",
    "ipa": {
      "uk": "/ɪˈnʌnsiˌeɪt/",
      "us": "/ɪˈnʌnsiˌeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "nunci"
    ],
    "cefr": "C1",
    "frequencyRank": 27000,
    "difficulty": 3,
    "gloss": "清楚地说出；阐明",
    "decomposition": [
      {
        "form": "e",
        "lemma": "e-/ex-（向外）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外"
      },
      {
        "form": "nunci",
        "lemma": "nuntiāre（英语词面 enunci-）",
        "type": "root",
        "lang": "latin",
        "coreImage": "通报·宣告"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "e-(向外) + nunci(通报、说出) + -ate(动词)：把声音向外逐个说清楚 → 清楚地说出；把观点向外讲明白 → 阐明",
    "mnemonic": "播音员在麦克风前把每个 consonant 都往外送——e(送出去) + nunci(说出来) 这个放慢咬字的动作，就是 enunciate",
    "examples": [
      {
        "en": "The actor had to enunciate each consonant so the back row could follow the speech.",
        "zh": "演员必须把每个辅音都说清楚，后排观众才能跟上这段台词。"
      }
    ],
    "collocations": [
      "enunciate clearly",
      "enunciate every word",
      "enunciate a policy"
    ],
    "synonyms": [
      "articulate",
      "pronounce clearly",
      "state clearly"
    ],
    "cognates": [
      "pronunciation",
      "enunciation",
      "announce",
      "nuncio"
    ],
    "irregularities": [
      "与 pronunciation 分层：pronunciation 是“发音”这一名词概念，enunciate 是“清楚说出”这一动作；教学时把 en- 当作“向外送出”，避免只记成“发音好”。",
      "抽象用法：enunciate 可接 principles / policy，表示“明确阐明”；核心仍是把内部内容向外说清楚。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'enunciate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{uder|en|la|ēnūntiātus}}, past participle of {{m|la|ēnūntiō||to report, declare}}, from {{m|la|ē-}} + {{m|la|nūntiō||to report}}. {{doublet|en|enounce}}.\n\n====Pronunciation====\n* {{IPA|en|/ɪˈnʌnsiˌeɪt/}}\n* {{audio|en|en-us-enunciate.ogg|a=US}}\n* {{hyphenation|en|e|nun|ci|ate}}\n* {{homophone|en|annunciate}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To make a definite or systematic statement of.\n# To [[announce]], proclaim.\n#* '''1829''', Reverend James Marsh, Preface to {{w|Samuel Taylor Coleridge}}'s ''Aids to Reflection'' (originally published 1825)\n#*: the terms in which he '''enunciates''' the great doctrines of the gospel\n# {{lb|en|transitive}} To [[articulate]], [[pronounce]].\n#: {{ux|en|You must '''enunciate''' all the syllables.}}\n# {{lb|en|intransitive}} To make sounds clearly.\n#: {{ux|en|'''Enunciate''' when you speak.}}\n\n=====Derived terms=====\n{{col|en|misenunciate|overenunciate\n}}\n\n=====Related terms=====\n* {{l|en|enunciable}}\n* {{l|en|enunciation}}\n* {{l|en|enunciator}}\n\n=====Translations=====\n{{trans-top-see|to articulate, pronounce|articulate|pronounce|utter|profer|syllabify}}\n* Bulgarian: {{t+|bg|изговарям}}, {{t+|bg|произнасям}}\n* Catalan: {{t+|ca|enunciar}}\n* Czech: {{t|cs|vyslovovat|impf}}, {{t+|cs|artikulovat}}\n* Dutch: {{t+|nl|articuleren}}\n* Finnish: {{t+|fi|ääntää}}, {{t+|fi|lausua}}\n* German: {{t+|de|artikulieren}}, {{t+|de|aussprechen}}, {{t+|de|verkünden}}\n* Greek: {{t+|el|προφέρω}}, {{t+|el|διατυπώνω}}\n* Irish: {{t|ga|fuaimnigh}}\n* Macedonian: {{t|mk|изго́вори}}\n* Polish: {{t+|pl|wypowiadać|impf}}, {{t+|pl|wypowiedzieć|pf}}, {{t+|pl|wymawiać|impf}}, {{t+|pl|wymówić|pf}}\n* Russian: {{t+|ru|отчётливо}} {{t+|ru|произноси́ть}}, {{t+|ru|проговаривать|impf}}, {{t+|ru|чеканить|impf}}, {{t+|ru|отчеканить|pf}}, {{t+|ru|провозгласить}}\n* Spanish: {{t+|es|enunciar}}, {{t|es|letrear}} {{q|by syllables}}\n* Swedish: {{t+|sv|uttala}}\n* Turkish: {{t+|tr|beyan etmek}} {{q|obsolescent}}, {{t+|tr|bildirmek}}, {{t+|tr|ilan etmek}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/enunciate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "enunciation",
    "surface": "enunciation",
    "ipa": {
      "uk": "/ɪˌnʌn.sɪˈeɪ.ʃən/",
      "us": "/ɪˌnʌn.siˈeɪ.ʃən/"
    },
    "pos": "n",
    "rootIds": [
      "nunci"
    ],
    "cefr": "C1",
    "frequencyRank": 31000,
    "difficulty": 3,
    "gloss": "清晰的发音；阐明",
    "decomposition": [
      {
        "form": "e",
        "lemma": "e-/ex-（向外）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外"
      },
      {
        "form": "nunci",
        "lemma": "nuntiāre（英语词面 enunci-）",
        "type": "root",
        "lang": "latin",
        "coreImage": "通报·宣告"
      },
      {
        "form": "ation",
        "lemma": "-ātiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "e-(向外) + nunci(通报、说出) + -ation(行为结果)：把声音向外说清楚的行为或结果 → 清晰的发音；把观点说清楚 → 阐明",
    "mnemonic": "演讲比赛的评委不只听内容，还听选手有没有把每个 syllable e(送出去) 说全——那种清楚说出的状态，就是 enunciation",
    "examples": [
      {
        "en": "Clear enunciation made the captain’s warning audible above the engine.",
        "zh": "清晰的发音让船长的警告在引擎声之上也听得见。"
      }
    ],
    "collocations": [
      "clear enunciation",
      "perfect enunciation",
      "practice enunciation"
    ],
    "synonyms": [
      "articulation",
      "clarity of speech",
      "diction"
    ],
    "cognates": [
      "pronunciation",
      "enunciate",
      "announce",
      "nuncio"
    ],
    "irregularities": [
      "名词化对应：enunciation 是 enunciate 的名词形式，前者描述“清晰发音”这一表现或行为，后者描述“把话说清楚”这一动作；两者共享 e-(向外) + nunci(说出)。",
      "语体提示：enunciation 常见于演讲、表演、播音评价，比普通 pronunciation 更强调吐字是否清楚。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'enunciation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la|ēnuntiātiō}}. {{surf|en|enunciate|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/enunciation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "announce",
    "surface": "announce",
    "ipa": {
      "uk": "/əˈnaʊns/",
      "us": "/əˈnaʊn(t)s/"
    },
    "pos": "v",
    "rootIds": [
      "nunci"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "宣布，宣告",
    "decomposition": [
      {
        "form": "a",
        "lemma": "ad-/a-（朝向）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·加在…上"
      },
      {
        "form": "nunci",
        "lemma": "nuntiāre（英语词面 announc-）",
        "type": "root",
        "lang": "latin",
        "coreImage": "通报·宣告"
      },
      {
        "form": "e",
        "lemma": "-e（拼写尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "动词拼写尾"
      }
    ],
    "morphemeGloss": "a-(朝向、加在…上) + nunci(通报、说出) + -e(动词尾)：把消息向公众说出来 → 宣布，宣告；词面 announc- 是 nuntiāre 进入英语后的拼写适应",
    "mnemonic": "校长站在升旗台前，a(面向全场) 地 nunci(通报) 假期安排——把消息投向所有人，这个动作就是 announce",
    "examples": [
      {
        "en": "The committee will announce the shortlisted projects at Monday’s assembly.",
        "zh": "委员会将在周一的集会上宣布入围项目。"
      }
    ],
    "collocations": [
      "announce a decision",
      "announce the results",
      "announce plans to"
    ],
    "synonyms": [
      "declare",
      "proclaim",
      "make known"
    ],
    "cognates": [
      "pronunciation",
      "enunciate",
      "enunciation",
      "nuncio"
    ],
    "irregularities": [
      "root-teaching-required：announce 是 nuntius 通报根 B2 公开宣告锚点——a-(面向公众) + nunci(通报) 把“宣布”讲成“把消息向大家说出来”，学生由此看到同一 nunci 既能描述发音(pro-nunciation)，也能描述公开发布(announce)，根义“通报”贯穿两域。",
      "fallback 注记：台账 origin=claude-fallback，本词由 Claude 依 nuntius / nuntiāre 补入，词源引文待证据层核验；词面 announc- 的拼写变化在 morphemeGloss 中说明。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'announce'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|fro:anoncier|tree=1}}\nFrom {{der|en|fro|anoncier}}, from {{der|en|la|annuntio|annūntiāre}}, from {{m|la|ad}} + {{m|la|nūntiō|t=report, relate}}, from {{m|la|nūntius|t=messenger, bearer of news}}. See {{m|en|nuncio}}. {{doublet|en|annunciate|}}. See also {{af|en|an-#Etymology_4}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/announce",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "nuncio",
    "surface": "nuncio",
    "ipa": {
      "uk": "/ˈnʌnʃiˌoʊ/",
      "us": "/-siˌoʊ/"
    },
    "pos": "n",
    "rootIds": [
      "nunci"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "教廷大使；通报者",
    "decomposition": [
      {
        "form": "nunci",
        "lemma": "nuntius（意大利语 nunzio / nuncio）",
        "type": "root",
        "lang": "latin",
        "coreImage": "通报·宣告"
      },
      {
        "form": "o",
        "lemma": "-ō（阳性名词尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "指人名词"
      }
    ],
    "morphemeGloss": "nunci(通报者、使者) + -o(指人名词尾)：承担通报与外交联络职责的人 → 教廷大使；也可泛指通报者",
    "mnemonic": "在外交场上，nuncio 就是把一方的话 nunci(通报) 给另一方的人；在教廷语境里，这个头衔专指派驻外国的大使",
    "examples": [
      {
        "en": "The nuncio carried the pope’s letter to the ambassador and requested a private meeting.",
        "zh": "教廷大使把教皇的信交给大使，并请求一次私下会晤。"
      }
    ],
    "collocations": [
      "the papal nuncio",
      "meet the nuncio",
      "credentials of the nuncio"
    ],
    "synonyms": [
      "papal ambassador",
      "emissary",
      "envoy"
    ],
    "cognates": [
      "pronunciation",
      "enunciate",
      "enunciation",
      "announce"
    ],
    "irregularities": [
      "专有名词义：nuncio 主要指罗马教廷派驻外国的外交使节，中文常译“教廷大使”；不要与普通 messenger 混为一谈，语境通常是外交与宗教。",
      "借词说明：nuncio 经意大利语进入英语，保留了 -io 指人形式；词根仍回指 nuntius「通报者、使者」。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nuncio'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|es|nuncio}},\nfrom {{der|en|la|nūntius||envoy}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/nuncio",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "note",
    "surface": "note",
    "ipa": {
      "uk": "/nəʊ̯t/",
      "us": "/noʊ̯t/"
    },
    "pos": "n",
    "rootIds": [
      "not"
    ],
    "cefr": "B2",
    "frequencyRank": 1200,
    "difficulty": 1,
    "gloss": "记号；笔记",
    "decomposition": [
      {
        "form": "not",
        "lemma": "noto / nota",
        "type": "root",
        "lang": "latin",
        "coreImage": "标记·注记"
      }
    ],
    "morphemeGloss": "not(标记、注记)：为提醒或说明而留下的可见痕迹 → 记号；为记录而写下的短文 → 笔记",
    "mnemonic": "做饭时手边的便利贴写着“少放盐”——那张提醒你留意某一点的小纸片，就是 note",
    "examples": [
      {
        "en": "She left a note beside the recipe to remind herself which spice was missing.",
        "zh": "她在食谱旁留了一张便条，提醒自己少了哪种香料。"
      }
    ],
    "collocations": [
      "take a note",
      "leave a note",
      "a short note"
    ],
    "synonyms": [
      "memo",
      "reminder",
      "annotation"
    ],
    "cognates": [
      "notable",
      "notation",
      "annotate",
      "denote"
    ],
    "irregularities": [
      "root-teaching-required：note 是 noto「标记·注记」根 B2 入口——not(标记) 把“笔记”还原成“为提醒而留下的可见记号”，学生由此先立 not = 做标记，再进 notation(记号系统) / annotate(加注) / denote(用记号指称) 就能沿“标记”迁移，并与 notice / notion 的“知道”义分开。",
      "fallback 注记：台账 origin=claude-fallback，note 由 Claude 依 noto / nota 补入，词源引文待证据层核验；本词只取“记号、笔记”义，不取“音符、纸币”等扩展义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'note'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{etymon|en|id=remark|:inh|enm:note<id:remark>}}\nFrom {{inh|en|enm|note<id:remark>}}, from {{inh|en|ang|not}}, {{m|ang|nōt||note, mark, sign}} and {{der|en|fro|note||letter, note}}, both from {{der|en|la|nota||mark, sign, remark, note}}.\n\n====Noun====\n{{en-noun|~}}\n\n# ''A [[symbol]] or [[annotation]].''\n## A [[mark]] or [[token]] by which a thing may be known; a visible sign; a [[character]]; a distinctive mark or feature; a characteristic quality.\n##* {{quote-book|en|year=1594|author=w:Richard Hooker|title=Of the Lawes of Ecclesiastical Politie|section=book III|location=London|publisher=[[w:William Stansby|William Stansbye]]|year_published=1622|page=89|pageurl=https://archive.org/stream/gri_ofthelawesof00hook#page/n148|passage=As therefore they that are of the Myſticall Body of Chriſt, haue thoſe inward Graces and Vertues, whereby they differ from all others which are not of the ſame Body ; againe, whoſoeuer appertaine to the Viſible Body of the Church, they haue alſo the '''notes''' of externall Profeſſion, whereby the World knoweth what they are.}}\n##* {{quote-book|en|year=1841|author=w:John Henry Newman|title=A Letter to the Right Reverend Father in God, Richard, Lord Bishop of Oxford, on Occasion of No. 90, in the Series Called ''[[w:Tracts for the Times|The Tracts for the Times]]''|location=Oxford|publisher=w:John Henry Parker|pageurl=https://books.google.com/books?id=lcsUAAAAQAAJ&pg=PA39|page=39\n|passage=She [the Anglican church] has the '''Note''' of possession, the '''Note''' of freedom from party-titles ; the '''Note''' of life, a tough life and a vigorous ; she has ancient descent, unbroken continuance, agreement in doctrine with the ancient Church.}}\n##* {{quote-book|en|year=1888|author=w:Mary Augusta Ward|title=w:Robert Elsmere|volume=I|location=London|publisher=w:Macmillan and Co.|page=217|pageurl=https://books.google.com/books?id=dG41AAAAMAAJ&pg=PA217|passage=What a '''note''' of youth, of imagination, of impulsive eagerness, there was through it all !}}\n##* {{quote-journal|en|year=1962|month=October|author=Brian Haresnape|title=Focus on B.R. passenger stations|journal=Modern Railways|page=251|text=For the first ten years of nationalisation a further '''note''' of overall gloom was added by the depressing policy of unimaginative Regional colour schemes, indifferently applied.}}\n##* {{RQ:Allingham China Governess|chapter=20|passage=The story struck the depressingly familiar '''note''' with which true stories ring in the tried ears of experienced policemen. No one queried it. It was in the classic pattern of human weakness, mean and embarrassing and sad.}}\n## A mark, or [[sign]], made to call attention, to point out something to notice, or the like; a sign, or token, proving or giving evidence.\n## A brief [[remark]]; a marginal comment or explanation; hence, an [[annotation]] on a text or author; a [[comment]]; a critical, explanatory, or illustrative observation.\n# ''A written or printed communication or commitment.''\n## A brief piece of writing intended to assist the memory; a [[memorandum]]; a [[minute]].\n##: {{ux|en|I left him a '''note''' to remind him to take out the trash.}}\n## A short informal [[letter]]; a [[billet]].\n##* {{quote-video game|en|developer=w:BioWare|title={{w|Mass Effect: Andromeda}}|genre=[[science fiction|Science Fiction]]|location=Redwood City|publisher=Electronic Arts|year=2017|system=PC|scene=Ark Hyperion|oclc=1261299044|text=Garson: Drop me a '''note''' sometime. I'd love to hear how we're doing.}}\n## {{lb|en|academic}} An academic [[treatise]] (often without regard to length); a [[treatment]]; a [[discussion]] [[paper]]; (loosely) any contribution to an academic [[discourse]].\n## {{senseid|en|Q12278792}} A diplomatic [[missive#Noun|missive]] (written communication) of a certain class of [[formality]].\n##: {{hyper|en|document#Noun|<|communication#Noun}}\n##: {{cot|en|note verbale<id:Q905972><!--idiomatically coordinate not hyponymous among diplomatic communications-->|aide-mémoire}}\n##: {{coi|en|diplomatic '''note'''<!--disambiguated utterance (for contexts outside diplomatic contexts); has strong collocation strength-->}}\n## {{senseid|en|document promising payment}} {{lb|en|finance}} A written or printed paper (or digital equivalent) acknowledging a [[debt#Noun|debt]], and promising [[payment#Noun|payment]].\n##: {{nearsyn|en|draft<id:order for payment>|bond<id:Q11693>|paper<id:assets>|commercial paper#Noun|IOU#Noun|letter of credit#Noun}}\n##: {{ux|en|a [[promissory note|promissory '''note''']]}}\n##: {{ux|en|a '''note''' of hand}}\n##: {{ux|en|a negotiable '''note'''}}\n##* {{quote-song|en|year=1974|author={{w|Shirley Brown}}|title={{w|Woman to Woman (Shirley Brown song)|Woman to Woman}}|album=Woman to Woman|text=The car he drives / I pay the '''note''' every month}}\n## {{lb|en|obsolete}} A list of items or of charges; an account.\n##* {{RQ:Shakespeare Henry 4-2|act=V|scene=i|passage=Heere is now the Smithes '''note,''' for Shooing, / And Plough-Irons.}}\n## A piece of paper or polymer [[money]]; a [[banknote]].\n##: {{syn|en|bill}}\n##: {{ux|en|I didn't have any coins to pay with, so I used a '''note'''.}}\n##* {{quote-journal|en|journal=w:National Geographic|year=1990|month=August|volume=178|number=2|title=Yugoslavia: A House Much Divided|author=Kenneth C. Danforth|page=110\n|text=Seven months ago Prime Minister Ante Marković, a Croat, attacked Yugoslavia's 2,600 percent inflation rate by making the dinar convertible to Western currencies and lopping off four zeroes. The million-dinar '''note''' shrank to a hundred dinars.}}\n## {{lb|en|extension}} A small size of paper used for writing letters or notes.\n# {{lb|en|music}} ''A sound.''\n## {{senseid|en|Q263478}}A character, variously formed, to indicate the length of a tone, and variously placed upon the staff to indicate its pitch.\n## A musical sound; a [[tone]]; an utterance; a tune; a [[beat]] of a [[drum]].\n##* {{RQ:Milton Paradise Lost|book=III|lines=37–40|passage=Then feed on thoughts, that voluntarie move / Harmonious numbers ; as the wakeful Bird / Sings darkling, and in ſhadieſt Covert hid / Tunes her nocturnal '''Note'''.|year=1873}}\n##* {{RQ:Churchill Celebrity|IV|47|Judge Short had gone to town, and Farrar was off for a three days' cruise up the lake. I was bitterly regretting I had not gone with him when the distant '''notes''' of a coach horn reached my ear, and I descried a four-in-hand winding its way up the inn road from the direction of Mohair.}}\n##* {{quote-book|en|year=1922|author=w:Michael Arlen|title=“Piracy”: A Romantic Chronicle of These Days|url=http://openlibrary.org/works/OL1519647W|chapter=Ep./4/2\n|passage=As they turned into Hertford Street they startled a robin from the poet's head on a barren fountain, and he fled away with a cameo '''note'''.}}\n##* {{RQ:Bramah Eyes of Max Carrados|passage=\"That's Fred,\" said Mrs Fitzwilliam as the iron gate beyond the little plot of beaten earth that had once been a garden gave its individual '''note'''.}}\n## {{lb|en|by extension}} A [[key]] of the piano or organ.\n## {{lb|en|by extension}} A call or song of a bird.\n##* {{quote-book|en|year=1886|translator=H.L. Br&aelig;kstad|author=w:Peter Christen Asbjørnsen|title=Folk and Fairy Tales|page=85|passage=We heard the peculiar '''note''' of the woodcock, which resembles the repeated croaking of the frog, followed by a sharp hissing sound, somewhat like the noisy chirping of the wagtail[.]}}\n## {{lb|en|rhythm games}} An indicator to which the [[player]] must correctly time some [[input]].\n# {{lb|en|perfumery}} An element of a scent, fragrance, or perfume, especially as a descriptor or category.\n#: {{hypo|en|top note|middle note|heart note|base note}}\n#* {{quote-journal|en|journal=w:National Geographic|year=1987|month=October|volume=172|number=4|title=Results of the Smell Survey|author=Avery N. Gilbert and Charles J. Wysocki|page=216\n|text=Isoamyl acetate (''banana''): This familiar scent is known to most noses as the primary odor '''note''' in bananas and pears.}}\n# {{lb|en|uncountable}} [[observation|Observation]]; [[notice]]; [[heed]].\n#* {{RQ:Shakespeare Merchant of Venice|V|i|passage=Go in ''Nerriſſa,'' / Giue order to my ſeruants, that they take / No '''note''' at all of our being abſent hence, / Nor you ''Lorenzo, Ieſſica'' nor you.}}\n#* {{quote-book|en|year=1625|author=w:Francis Bacon|chapter=Of ceremonies and reſpects|title=The Works of Francis Bacon|volume=III|location=London|publisher=J. and J. Knapton et al.|year_published=1730|page=373|pageurl=https://books.google.com/books?id=VHNUAAAAYAAJ&pg=PA373|passage=So it is true, that ſmall matters win great commendation, becauſe they are continually in uſe, and in '''note''' ; whereas the occaſion of any great virtue cometh but on feſtivals.}}\n# {{lb|en|uncountable}} [[reputation|Reputation]]; [[distinction]].\n#: {{ux|en|a poet of '''note'''}}\n# A [[critical]] [[comment]].\n#: {{ux|en|Your performance was fantastic! I have just one '''note''': you were a little flat in bars 35 and 36.}}\n# {{lb|en|obsolete}} [[notification|Notification]]; [[information]]; [[intelligence]].\n# {{lb|en|obsolete}} Mark of [[disgrace]].\n#* {{RQ:Shakespeare Lucrece|passage=That my poſteritie ſham’d with the '''note''' / Shall curſe my bones, and hold it for no ſinne, / To wiſh that I their father had not beene.}}\n#* {{RQ:Shakespeare Richard 2|I|i|23|2|Once more, the more to aggrauate the '''note''',<br>With a foule Traitors name ſtuffe I thy throte,<br>And wiſh (ſo pleaſe my Soueraigne) ere I moue,<br>What my tong ſpeaks, my right drawn ſword may proue}}\n\n=====Synonyms=====\n* {{sense|mark of disgrace}} {{l|en|blemish}}, {{l|en|blot}}, {{l|en|brand}}, {{l|en|reproach}}, {{l|en|stain}}, {{l|en|stigma}}, {{l|en|taint}}\n* {{sense|observation, notice, heed}} {{l|en|attention}}, {{l|en|mark}}; see also [[Thesaurus:attention]]\n\n=====Derived terms=====\n{{col|en|afternote|endnote|fieldnote|fistnote|forenote|hatnote|headnote|hypernote|keynote|notability|notate|notecard|notecase|notefile|notehead|noteholder|noteholding|notekin|notelet|notelike|notepaper|notetake|notetaking|notewise|noteworthy|prenote|sidenote|technote|undernote|voicenote|woodnote|128th note\n|16th note\n|256th note|Community Note\n|gathering note\n|32nd note\n|512th note|tasting note\n|64th note\n|8th note\n|after-note\n|atomic note\n|banana note\n|banknote//bank note|bridge note|on a different note\n|base note\n|bass note|Welsh note|bearer note\n|bent as a nine-bob note\n|big-note|ghost note shuffle|car note\n|black note|bum note|on another note\n|blue note\n|bread-and-butter note\n|briefing note\n|brown note\n|buckwheat note\n|call note\n|case note\n|changing note|community note\n|chest note\n|circular note\n|c note//c-note\n|cognovit note\n|collateral note|queer as a nine bob note\n|collective note\n|consignment note\n|content note\n|couldn't carry a note in a bucket\n|cover note\n|credit-linked note\n|credit note\n|crib note\n|death note\n|debit note\n|delivery note\n|demand note\n|discount note\n|d-note\n|doctor's note\n|dotted note\n|double note\n|double whole note\n|eighth note|gold note\n|Euro-note\n|false note\n|Federal Reserve note\n|fit note\n|fleeting note\n|flip-flop note\n|footnote\n|ghost note\n|G-note\n|g note//g-note\n|government note\n|grace note\n|half note\n|head-note\n|head note\n|heart note\n|hedge-note\n|high note\n|holding note\n|home note\n|hundred twenty-eighth note\n|Johnny-one-note\n|keep note\n|leading note\n|liner notes\n|marginal note\n|mash note\n|medium-term note\n|mental note\n|middle note\n|mortgage note\n|municipal note\n|musical note\n|nickel note\n|note-bash//note bash\n|note book\n|note card\n|note job\n|notemaker\n|notemaking\n|note of admiration\n|note of exclamation\n|note of hand\n|note of interjection\n|note of interrogation\n|note pad//notepad\n|note paper\n|note payable\n|note-perfect\n|note shaver\n|note-take\n|note taker\n|note-taking\n|note to self\n|note value\n|note verbale\n|off-note\n|of note\n|one-note\n|on that note\n|passing note\n|pedal note\n|postal note\n|post-it note\n|post note\n|postum note\n|promissory note\n|quadruple whole note\n|quarter note\n|ransom note effect\n|reciting note\n|reporter's note\n|request note\n|satisfaction note\n|secured note\n|senior note\n|shape-note\n|shape note\n|shipping note\n|sick note\n|side note\n|sixteenth note\n|sixty-fourth note\n|sour note\n|stamp note\n|star note\n|stick note\n|sticky note\n|sticky-note\n|strike a false note\n|strike a note\n|structured note\n|suicide note\n|super-note\n|take note\n|thirty-second note\n|time note\n|Tironian note\n|top note\n|treasury note\n|twelve-note\n|two hundred fifty-sixth note\n|United States note\n|verbal note\n|whistle note\n|white note\n|whole note\n|wildcat note\n|wolf note\n|wood note//wood-note\n|zero-coupon note\n}}\n\n=====Translations=====\n{{trans-top|visible sign}}\n* Belarusian: {{t+|be|знак|m}}\n* Bulgarian: {{t+|bg|знак|m}}\n* Esperanto: {{t+|eo|noto}}\n* Finnish: {{t+|fi|merkki}}\n* Greek: {{t+|el|ένδειξη|f}}, {{t+|el|σήμα|n}}\n* Latin: {{t+|la|nota|f}}\n* Romanian: {{t+|ro|notă|f}}, {{t+|ro|semn|n}}\n* Russian: {{t+|ru|знак|m}}\n* Ukrainian: {{t|uk|знак|m}}\n* Welsh: {{t+|cy|nodyn|m}}\n{{trans-bottom}}\n\n{{trans-top|mark, or sign, made to call attention}}\n* Arabic: {{t|ar|مُلَاحَظَة|f}}, {{t|ar|مَلْحُوظَة|f}}\n* Basque: {{t|eu|ohar}}\n* Finnish: {{t+|fi|merkki}}\n* Italian: {{t+|it|nota|f}}, {{t+|it|richiamo|m}}\n* Latin: {{t+|la|nota|f}}\n* Macedonian: {{t|mk|забелешка|f}}, {{t|mk|белешка|f}}\n* Romanian: {{t+|ro|marcaj|n}}, {{t+|ro|semn|n}}\n* Russian: {{t+|ru|примеча́ние|n}}, {{t+|ru|поме́тка|f}}\n* Spanish: {{t+|es|nota|f}}, {{t|es|anotación|f}}, {{t+|es|membrete|m}} {{qualifier|rare}}\n* Welsh: {{t+|cy|nodyn|m}}\n{{trans-bottom}}\n\n{{trans-top|marginal comment or explanation}}\n* Bulgarian: {{t+|bg|беле́жка|f}}\n* Catalan: {{t+|ca|nota|f}}\n* Czech: {{t+|cs|poznámka|f}}\n* Dutch: {{t+|nl|noot|m|f}}\n* Esperanto: {{t+|eo|noto}}\n* Estonian: {{t|et|märkus}}\n* Finnish: {{t+|fi|huomio}}, {{t+|fi|kommentaari}}\n* French: {{t+|fr|note|f}}\n* Georgian: {{t|ka|შენიშვნა}}\n* German: {{t+|de|Notiz|f}}\n* Greek: {{t+|el|σημείωση|f}}\n* Italian: {{t+|it|nota|f}}, {{t|it|nota a margine|f}}\n* Kurdish:\n*: Central Kurdish: {{t|ckb|تێبیبی}}\n* Latin: {{t+|la|nota|f}}\n* Latvian: {{t|lv|piezīme|f}}\n* Macedonian: {{t|mk|забелешка|f}}\n* Malayalam: {{t+|ml|കുറിപ്പ്}}\n* Māori: {{t|mi|tuhipoka}}\n* Polish: {{t+|pl|wzmianka|f}}\n* Portuguese: {{t+|pt|nota|f}}\n* Romanian: {{t+|ro|notă|f}}, {{t+|ro|comentariu|n}}, {{t+|ro|adnotare|f}}\n* Russian: {{t+|ru|примеча́ние|n}}, {{t+|ru|поме́тка|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|бѝљешка|f}}, {{t|sh|на̏помена|f}}, {{t|sh|о̀паска|f}}\n*: Latin: {{t+|sh|bìlješka|f}}, {{t+|sh|nȁpomena|f}}, {{t+|sh|òpaska|f}}\n* Slovene: {{t+|sl|opomba|f}}\n* Spanish: {{t+|es|nota|f}}\n* Swedish: {{t+|sv|not|c}}, {{t+|sv|anteckning|c}}\n* Turkish: {{t+|tr|not}}, {{t+|tr|işaret}}, {{t+|tr|tezkere}}\n* Ukrainian: {{t+|uk|примі́тка|f}}\n* Venetan: {{t+|vec|nòda|f}}\n* Welsh: {{t+|cy|nodyn|m}}\n* Yiddish: {{t|yi|נאָטיץ|f}}\n{{trans-bottom}}\n\n{{trans-top|memorandum}}\n* Arabic: {{t|ar|مُذَكَّرَة|f}}\n* Assamese: {{t|as|টোকা}}\n* Belarusian: {{t|be|запі́ска|f}}, {{t|be|цыду́лка|f}}, {{t|be|заме́тка|f}}, {{t|be|ната́тка|f}}\n* Bulgarian: {{t+|bg|запи́ска|f}}, {{t+|bg|беле́жка|f}}\n* Burmese: {{t+|my|မှတ်စု}}\n* Chinese:\n*: Mandarin: {{t+|cmn|字條|tr=zìtiáo}}, {{t+|cmn|筆記|tr=bǐjì}}\n* Czech: {{t+|cs|zápis|m}}, {{t+|cs|zápisek|m}}\n* Danish: {{t|da|notat|n}}, {{t+|da|note|c}}\n* Dutch: {{t+|nl|aantekening|f}}, {{t+|nl|nota|f}}\n* Esperanto: {{t+|eo|noto}}\n* Finnish: {{t+|fi|muistiinpano}}, {{t+|fi|muistilappu}}, {{t+|fi|muistutus}}\n* French: {{t+|fr|note|f}}\n* German: {{t+|de|Notiz|f}}, {{t+|de|Zettel|m}}\n* Greek: {{t+|el|σημείωση|f}}\n* Hungarian: {{t+|hu|jegyzet}}\n* Italian: {{t+|it|nota|f}}, {{t+|it|memoria|f}}\n* Japanese: {{t+|ja|メモ|tr=memo}}, {{t+|ja|ノート|tr=nōto}}\n* Korean: {{t+|ko|기록(記錄)}}, {{t+|ko|메모}}, {{t+|ko|노트}}\n* Latvian: {{t|lv|zīmīte|f}}\n* Macedonian: {{t|mk|белешка|f}}, {{t|mk|прибелешка|f}}, {{t|mk|забелешка|f}}\n* Norwegian:\n*: Bokmål: {{t+|nb|note|m}}\n* Persian: {{t+|fa|نت|tr=not}}, {{t+|fa|یادداشت|tr=yâddâšt}}\n* Plautdietsch: {{t|pdt|Zadel|m}}\n* Polish: {{t+|pl|notatka|f}}, {{t+|pl|notka|f}}\n* Portuguese: {{t+|pt|nota|f}}\n* Romanian: {{t+|ro|notă|f}}, {{t+|ro|notiță|f}}\n* Russian: {{t+|ru|запи́ска|f}}, {{t+|ru|заме́тка|f}}\n* Scottish Gaelic: {{t|gd|not|m}}, {{t|gd|nota|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|за̏белешка|f}}, {{t|sh|за̏биљешка|f}}\n*: Latin: {{t+|sh|zȁbeleška|f}}, {{t+|sh|zȁbilješka|f}}\n* Spanish: {{t+|es|nota|f}}\n* Swedish: {{t+|sv|anteckning|c}}, {{t+|sv|lapp|c}}\n* Turkish: {{t+|tr|muhtıra}}\n*: Ottoman Turkish: {{t|ota|تذكره|tr=tezkere}}, {{t|ota|پوصوله|tr=pusula}}\n* Ukrainian: {{t|uk|запи́ска|f}}, {{t|uk|циду́лка|f}}, {{t|uk|циду́ла|f}}, {{t|uk|замі́тка|f}}, {{t|uk|нота́тка|f}}\n* Vietnamese: {{t|vi|bút ký}}\n* Welsh: {{t+|cy|nodyn|m}}\n{{trans-bottom}}\n\n{{trans-top|short informal letter}}\n* Assamese: {{t|as|টোকা}}\n* Belarusian: {{t|be|запі́ска|f}}, {{t|be|ната́тка|f}}\n* Bulgarian: {{t+|bg|беле́жка|f}}, {{t+|bg|забеле́жка|f}}, {{t|bg|писъмце́|n}}, {{t+|bg|запи́ска|f}}\n* Catalan: {{t+|ca|nota|f}}, {{t+|ca|missatge|m}}, {{t+|ca|ratlles|f-p}}\n* Chinese:\n*: Mandarin: {{t+|cmn|便條|tr=biàntiáo}}\n* Czech: {{t+|cs|zprávička|f}}\n* Dutch: {{t+|nl|briefje|n}}, {{t+|nl|notitie|f}}\n* Esperanto: {{t|eo|letereto}}\n* Finnish: {{t+|fi|viesti}}\n* French: {{t+|fr|note|f}}\n* Georgian: {{t|ka|ჩანაწერი}}\n* German: {{t+|de|Notiz|f}}, {{t+|de|Zettel|m}}\n* Greek: {{t+|el|σημείωμα|n}}\n* Italian: {{t+|it|memoria|f}}\n* Japanese: {{t+|ja|ノート|tr=nōto}}, {{t+|ja|メモ|tr=memo}}\n* Korean: {{t+|ko|노트}}, {{t+|ko|메모}}\n* Macedonian: {{t|mk|прибелешка|f}}, {{t|mk|забелешка|f}}\n* Polish: {{t+|pl|notatka|f}}, {{t+|pl|notka|f}}\n* Portuguese: {{t+|pt|bilhete}}, {{t+|pt|aviso|m}}\n* Romanian: {{t+|ro|notă|f}}, {{t|ro|notă de informare|f}}, {{t|ro|notă informațională|f}}\n* Russian: {{t+|ru|запи́ска|f}}, {{t+|ru|письмецо́|n}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|це̏дуља|f}}, {{t|sh|писа́мце|n}}\n*: Latin: {{t+|sh|cȅdulja|f}}, {{t+|sh|pisámce|n}}\n* Spanish: {{t+|es|nota|f}}\n* Swedish: {{t+|sv|not|c}}, {{t+|sv|lapp|c}}, {{t+|sv|meddelande|n}}, {{t+|sv|brev|n}}\n* Ukrainian: {{t|uk|запи́ска|f}}, {{t|uk|циду́ла|f}}, {{t|uk|циду́лка|f}}\n* Vietnamese: {{t-needed|vi}}\n{{trans-bottom}}\n{{trans-top|diplomatic missive or written communication}}\n* Belarusian: {{t|be|но́та|f}}\n* Bulgarian: {{t+|bg|но́та|f}}\n* Czech: {{t+|cs|nóta|f}}\n* Finnish: {{t+|fi|nootti}}\n* Georgian: {{t|ka|დიპლომატიური ნოტა}}, {{t|ka|ნოტა}}\n* German: {{t+|de|Note|f}}\n* Greek: {{t+|el|διακοίνωση|f}}\n* Macedonian: {{t|mk|нота|f}}\n* Polish: {{t+|pl|nota|f}}\n* Romanian: {{t+|ro|notă|f}}\n* Russian: {{t+|ru|но́та|f}}\n* Slovene: {{t+|sl|nota|f}}\n* Turkish: {{t+|tr|nota}}\n* Ukrainian: {{t+|uk|но́та|f}}\n{{trans-bottom}}\n\n{{trans-top|written or printed paper acknowledging a debt, and promising payment}}\n* Finnish: {{t+|fi|velkakirja}}\n* Greek: {{t|el|υποσχετική επιστολή|f}}\n* Māori: {{t|mi|nōti}}\n{{trans-bottom}}\n\n{{trans-see|banknote}}\n\n{{trans-top|character indicating the length and pitch of a tone}}\n* Altai:\n*: Southern Altai: {{t|alt|нота}}\n* Belarusian: {{t|be|но́та|f}}\n* Bulgarian: {{t+|bg|но́та|f}}\n* Catalan: {{t+|ca|nota|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|音符|tr=yīnfú}}\n* Czech: {{t+|cs|nota|f}}\n* Danish: {{t|da|node|c}}\n* Dutch: {{t+|nl|noot|c}}\n* Finnish: {{t+|fi|nuotti}}\n* German: {{t+|de|Note|f}}\n* Greek: {{t+|el|νότα|f}}\n* Hungarian: {{t+|hu|hangjegy}}\n* Japanese: {{t+|ja|音符|tr=おんぷ, onpu}}\n* Korean: {{t+|ko|음표(音標)}}\n* Malayalam: {{t+|ml|സ്വരം}}\n* Persian: {{t+|fa|نت|tr=not}}\n* Polish: {{t+|pl|nuta|f}}\n* Portuguese: {{t+|pt|nota|f}}\n* Romanian: {{t+|ro|notă|f}}\n* Russian: {{t+|ru|но́та|f}}\n* Scottish Gaelic: {{t|gd|nota|m}}\n* Slovene: {{t+|sl|nota|f}}\n* Swedish: {{t+|sv|not|c}}\n* Ukrainian: {{t+|uk|но́та|f}}\n* Vietnamese: {{t|vi|âm phù}}\n* Welsh: {{t+|cy|nodyn|m}}\n{{trans-bottom}}\n\n{{trans-top|musical sound}}\n* Afrikaans: {{t|af|noot}}\n* Albanian: {{t+|sq|notë|f}}\n* Altai:\n*: Southern Altai: {{t|alt|нота}}\n* Arabic: {{t|ar|دَرَجَة|f}}\n* Armenian: {{t+|hy|ձայնանիշ}}, {{t+|hy|նոտա}}\n* Azerbaijani: {{t+|az|not}}\n* Belarusian: {{t|be|но́та|f}}\n* Bulgarian: {{t+|bg|но́та|f}}\n* Catalan: {{t+|ca|nota|f}}\n* Chinese:\n*: Mandarin: {{t+|cmn|音符|tr=yīnfú}}\n* Czech: {{t+|cs|nota|f}}, {{t+|cs|tón|m}}\n* Danish: {{t|da|node|c}}\n* Dutch: {{t+|nl|toon|c}}, {{t+|nl|noot|c}}\n* Esperanto: {{t|eo|muziknoto}}\n* Estonian: {{t+|et|noot}}\n* Finnish: {{t+|fi|nuotti}}, {{t+|fi|sävel}}\n* French: {{t+|fr|note|f}}\n* Georgian: {{t|ka|ნოტა}}\n* German: {{t+|de|Ton|m}}\n* Greek: {{t+|el|νότα|f}}\n* Hebrew: {{t+|he|תָּו|m|tr=tav}}\n* Hindi: {{t+|hi|सुर|m}}, {{t+|hi|स्वर|m}}\n* Hungarian: {{t+|hu|hangjegy}}\n* Icelandic: {{t|is|nóta|f}}\n* Indonesian: {{t+|id|not}}\n* Italian: {{t+|it|nota}}\n* Japanese: {{t+|ja|音符|tr=おんぷ, onpu}}\n* Kannada: {{t+|kn|ಸ್ವರ}}\n* Kazakh: {{t|kk|нота}}\n* Korean: {{t+|ko|음표(音標)}}\n* Kyrgyz: {{t|ky|нота}}\n* Latvian: {{t+|lv|nots|m}}\n* Lithuanian: {{t+|lt|nata|f}}\n* Macedonian: {{t|mk|нота|f}}\n* Malay: {{t|ms|nada}}\n* Malayalam: {{t+|ml|സ്വരം}}\n* Māori: {{t|mi|orotangi}}, {{t|mi|oro}}\n* Norwegian:\n*: Bokmål: {{t+|nb|note|m}}\n* Persian: {{t+|fa|نت|tr=not}}\n* Polish: {{t+|pl|nuta|f}}\n* Portuguese: {{t+|pt|nota|f}}\n* Romanian: {{t+|ro|notă|f}}\n* Russian: {{t+|ru|но́та|f}}\n* Scottish Gaelic: {{t|gd|nota|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t+|sh|nóta|f}}, {{t+|sh|tȏn|m}}\n*: Latin: {{t|sh|но́та|f}}, {{t|sh|то̑н|m}}\n* Slovak: {{t|sk|nota|f}}\n* Slovene: {{t+|sl|nota|f}}\n* Spanish: {{t+|es|nota}}\n* Swahili: {{t+|sw|noti}}\n* Swedish: {{t+|sv|not|c}}\n* Tagalog: {{t+|tl|nota}}, {{t|tl|tiknig}}\n* Tajik: {{t|tg|нота}}\n* Tamil: {{t+|ta|சுரம்}}\n* Telugu: {{t+|te|స్వరము}}\n* Thai: {{t+|th|โน้ต}}\n* Turkish: {{t+|tr|nota}}\n* Turkmen: {{t|tk|nota}}\n* Ukrainian: {{t+|uk|но́та|f}}\n* Uzbek: {{t+|uz|nota}}\n* Vietnamese: {{t|vi|âm phù}}, {{t|vi|nốt nhạc}}\n* Welsh: {{t+|cy|nodyn|m}}\n{{trans-bottom}}\n\n{{trans-top|key of the piano or organ}}\n* Czech: {{t+|cs|nota|f}}\n* Finnish: {{t+|fi|kosketin}}\n* Greek: {{t+|el|πλήκτρο|n}}, {{t+|el|νότα|f}}\n* Macedonian: {{t|mk|нота|f}}\n* Russian: {{t+|ru|кла́виша|f}}\n* Spanish: {{t+|es|tecla|f}}\n{{trans-bottom}}\n\n{{trans-top|element of a scent}}\n* French: {{t|fr|note|f}}\n{{trans-bottom}}\n\n{{trans-top|observation}}\n* Czech: {{t+|cs|poznámka|f}}\n* Dutch: {{t+|nl|bemerking|f}}, {{t+|nl|opmerking|f}}\n* Finnish: {{t+|fi|huomio}}, {{t+|fi|havainto}}\n* Greek: {{t+|el|σημείωση|f}}, {{t+|el|παρατήρηση|f}}\n* Macedonian: {{t|mk|забелешка|f}}\n* Polish: {{t+|pl|uwaga|f}}\n* Russian: {{t+|ru|замеча́ние|n}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|запа́жа̄ње|n}}\n*: Latin: {{t+|sh|zapážānje|f}}\n* Slovene: {{t|sl|opazka|f}}\n{{trans-bottom}}\n\n{{trans-top|reputation; distinction}}\n* Dutch: {{t+|nl|faam|c}}\n* Finnish: {{t+|fi|maine}}\n* Greek: {{t+|el|φήμη|f}}, {{t+|el|διάκριση|f}}\n* Polish: {{t+|pl|renoma|f}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|зна̏ча̄ј|m}}, {{t|sh|у̏гле̄д|m}}\n*: Latin: {{t+|sh|znȁčāj|m}}, {{t+|sh|ȕglēd|m}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* German: {{t+check|de|Notiz|f}}\n* Ido: {{t+check|io|noto}}\n* Korean: {{t+check|ko|메모}}, {{t+check|ko|쪽지}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}} To notice with care; to [[observe]]; to [[remark]]; to [[heed]].\n#: {{ux|en|If you look to the left, you can '''note''' the old cathedral.}}\n#: {{ux|en|'''Note''' the difference between ''progesterone'' and ''progrestogen'': the former is simply a type of the latter.}}\n#* {{RQ:Marlowe Tamburlaine|part=1|scene=iii|page=49|passage='''Note''' the preſumption of this Scythian ſlaue:<br>I tel thee villaine, thoſe that lead my horſe<br>Haue to their names tytles of dignitie,<br>And dar’ſt thou bluntly cal me ''Baiazeth''?}}\n# {{lb|en|transitive}} To record in writing; to make a memorandum of.\n#: {{ux|en|We '''noted''' his speech.}}\n# {{lb|en|transitive}} To [[denote]]; to [[designate]].\n#: {{ux|en|The modular multiplicative inverse of ''x'' may be '''noted''' ''x''<sup>−1</sup>.}}\n# {{lb|en|transitive}} To [[annotate]].\n# {{lb|en|transitive}} To set down in musical characters.\n# {{lb|en|transitive|law}} To record on the back of (a bill, draft, etc.) a refusal of acceptance, as the ground of a protest, which is done officially by a [[notary]].\n#* '''2020''' October 28, Kimberly Budd for the Supreme Judicial Court of Massachusetts, case SJC-12769:\n#*: By '''noting''' the protest, notaries could date certificates when they were received, making it easier to comply with time restrictions associated with protesting.\n\n=====Derived terms=====\n* {{l|en|misnote}}\n* {{l|en|note down}}\n\n=====Related vocabulary=====\n* {{l|en|nota bene}}, {{l|en|n.b.}}\n\n=====Translations=====\n{{trans-top|to notice with care}}\n* Bulgarian: {{t+|bg|забелязвам}}\n* Catalan: {{t+|ca|notar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|留心|tr=liúxīn}}, {{t+|cmn|注意|tr=zhùyì}}\n* Czech: {{t+|cs|poznamenat}}, {{t+|cs|všimnout si}}\n* Dutch: {{t+|nl|opmerken}}, {{t+|nl|constateren}}, {{t|nl|achter komen}}\n* Esperanto: {{t|eo|percepti}}\n* Estonian: {{t|et|märkama}}\n* Finnish: {{t+|fi|panna merkille}}, {{t+|fi|huomata}}, {{t+|fi|noteerata}}\n* French: {{t+|fr|noter}}, {{t+|fr|remarquer}}\n* German: {{t+|de|bemerken}}\n* Gothic: {{t|got|𐌲𐌰𐌺𐌿𐌽𐌽𐌰𐌽}}\n* Greek: {{t+|el|επισημαίνω}}, {{t+|el|παρατηρώ}}\n* Hebrew: {{t+|he|שם לב}}, {{t|he|לקח לתשומת לב}}\n* Latin: {{t+|la|video}}\n* Macedonian: {{t|mk|забеле́жува}}\n* Malayalam: {{t+|ml|ശ്രദ്ധിക്കുക}}\n* Māori: {{t|mi|mātai}}\n* Polish: {{t+|pl|zauważać|impf}}, {{t+|pl|zauważyć|pf}} \n* Portuguese: {{t+|pt|notar}}, {{t+|pt|perceber}}\n* Slovene: {{t|sl|opaziti}}\n* Spanish: {{t+|es|notar}}, {{t+|es|tener en cuenta}}\n{{trans-bottom}}\n\n{{trans-top|to record in writing}}\n* Bulgarian: {{t+|bg|отбелязвам}}\n* Catalan: {{t+|ca|anotar}}, {{t+|ca|apuntar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|記錄|tr=jìlù}}\n* Czech: {{t+|cs|poznamenat}}, {{t+|cs|zaznamenat}}\n* Dutch: {{t+|nl|aantekenen}}, {{t+|nl|noteren}}, {{t+|nl|opschrijven}}\n* Esperanto: {{t|eo|noti}}\n* Finnish: {{t|fi|merkitä muistiin}}, {{t|fi|kirjoittaa ylös}}\n* French: {{t+|fr|noter}}, {{t+|fr|prendre note}}\n* Gothic: {{t|got|𐌲𐌰𐍄𐌰𐍂𐌷𐌾𐌰𐌽}}\n* Greek: {{t+|el|σημειώνω}}, {{t+|el|καταγράφω}}\n* Hebrew: {{t+|he|רשם}}\n* Italian: {{t+|it|annotare}}, {{t+|it|prendere nota}}, {{t+|it|segnare}}\n* Japanese: {{t+|ja|記す|tr=shirusu}}, {{t+|ja|記録|alt=記録する|tr=kiroku suru}}, {{t+|ja|表記|alt=表記する|tr=hyōki suru}}\n* Latvian: {{t|lv|pierakstīt}}\n* Macedonian: {{t|mk|бе́лежи}}, {{t|mk|прибеле́жува}}\n* Malayalam: {{t|ml|കുറിക്കുക}}\n* Portuguese: {{t+|pt|anotar}}\n* Romanian: {{t+|ro|nota}}\n* Slovene: {{t|sl|zapisati}}\n* Spanish: {{t+|es|anotar}}\n* Turkish: {{t+|tr|not almak}}, {{t+|tr|not etmek}}\n{{trans-bottom}}\n\n{{trans-top|to denote, designate}}\n* Bulgarian: {{t+|bg|обозначавам}}\n* Catalan: {{t+|ca|designar}}\n* Dutch: {{t+|nl|aanduiden}}\n* Finnish: {{t+|fi|merkitä}}, {{t+|fi|tarkoittaa}}, {{t+|fi|nimittää}}, {{t+|fi|valita}}, {{t+|fi|määrittää}}, {{t+|fi|osoittaa}}\n* Greek: {{t+|el|σημαίνω}}, {{t+|el|υποδηλώνω}}\n* Macedonian: {{t|mk|озна́чува}}\n* Portuguese: {{t+|pt|denotar}}\n* Spanish: {{t+|es|denotar}}\n{{trans-bottom}}\n\n{{trans-top|to annotate}}\n* Bulgarian: {{t+|bg|отбелязвам}}\n* Catalan: {{t+|ca|anotar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|註解|tr=zhùjiě}}\n* Dutch: {{t+|nl|noteren}}\n* Finnish: {{t+|fi|kommentoida}}, {{t+|fi|huomauttaa}}\n* Greek: {{t|el|επισημειώνω}}, {{t+|el|σχολιάζω}}, {{t+|el|υπομνηματίζω}}\n* Macedonian: {{t|mk|прибеле́жува}}\n* Portuguese: {{t+|pt|anotar}}\n* Romanian: {{t+|ro|adnota}}, {{t|ro|însemna pe margine}}\n* Spanish: {{t+|es|anotar}}\n{{trans-bottom}}\n\n{{trans-top|to set down in musical characters}}\n* Bulgarian: {{t|bg|нотирам}}\n* Dutch: {{t+|nl|noteren}}\n* Estonian: {{t|et|noteerima}}\n* Finnish: {{t|fi|nuotittaa}}\n* Macedonian: {{t|mk|ноти́ра}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Ido: {{t+check|io|notar}}\n* Irish: {{t-check|ga|nótáil}}\n* Korean: {{t-check|ko|메모를 적어 두다}}\n{{trans-bottom}}\n\n====See also====\n* {{l|en|notable}}\n* {{l|en|noteless}}\n* {{l|en|benote}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/note",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "notable",
    "surface": "notable",
    "ipa": {
      "uk": "/ˈnəʊtəbl̩/",
      "us": "/ˈnoʊtəbl̩/"
    },
    "pos": "adj",
    "rootIds": [
      "not"
    ],
    "cefr": "C1",
    "frequencyRank": 10000,
    "difficulty": 2,
    "gloss": "值得注意的；显著的",
    "decomposition": [
      {
        "form": "not",
        "lemma": "noto / nota",
        "type": "root",
        "lang": "latin",
        "coreImage": "标记·注记"
      },
      {
        "form": "able",
        "lemma": "-ābilis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "可被…的"
      }
    ],
    "morphemeGloss": "not(标记、注意) + -able(可被…的)：值得被做出标记、让人留意的 → 值得注意的；变化或特征明显可见的 → 显著的",
    "mnemonic": "成绩单上被老师画圈的那一栏，总会让人 not(标记) 一下——值得画圈留意的成绩，就是 notable",
    "examples": [
      {
        "en": "The scientist made a notable improvement in battery life after changing the electrode.",
        "zh": "更换电极后，这位科学家在电池续航上取得了显著改进。"
      }
    ],
    "collocations": [
      "a notable exception",
      "notable progress",
      "notable figures"
    ],
    "synonyms": [
      "remarkable",
      "significant",
      "distinguished"
    ],
    "antonyms": [
      "unremarkable",
      "ordinary"
    ],
    "cognates": [
      "note",
      "notation",
      "annotate",
      "denote"
    ],
    "irregularities": [
      "构词对应：notable = not(标记、注意) + -able(可被…的)，字面即“可被注意的”；教学可与 noun notable（名人）区分，本台账取形容词义。",
      "语义强度：notable 不等于“最重要的”，而是“明显值得留意的”；a notable exception 强调例外本身醒目。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'notable'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{inh+|en|enm|notable|t=worthy of note, profitable, useful}}, in some senses from {{der|en|xno|notable|t=noteworthy}}, from {{der|en|la|notābilis|t=noteworthy, extraordinary}}, from {{m|la|notō|t=to note, mark}}; in some senses from {{der|en|enm|note|t=benefit, profit, use, advantage}}, from {{der|en|ang|notu|t=use, profit, advantage, employment}} + {{m|enm|-able}}. {{surf|+suf|en|note|able}}. ''Cf.'' {{cog|en|noteful|t=useful}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/notable",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "notation",
    "surface": "notation",
    "ipa": {
      "uk": "/noʊˈteɪʃən/",
      "us": "/noʊˈteɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "not"
    ],
    "cefr": "C1",
    "frequencyRank": 23000,
    "difficulty": 2,
    "gloss": "记号系统；标记法",
    "decomposition": [
      {
        "form": "not",
        "lemma": "noto / nota",
        "type": "root",
        "lang": "latin",
        "coreImage": "标记·注记"
      },
      {
        "form": "ation",
        "lemma": "-ātiō",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·系统名词"
      }
    ],
    "morphemeGloss": "not(标记、注记) + -ation(行为、系统)：把标记组织成可重复使用的形式 → 记号系统；音乐、数学等领域用来记录信息的标记法",
    "mnemonic": "五线谱上那些圆点和竖线不是装饰，而是一套让人照着 not(标记) 演奏的符号——这套记法，就是 notation",
    "examples": [
      {
        "en": "The composer explained the notation before asking the orchestra to read the score.",
        "zh": "作曲家先解释了记谱法，再请乐团读谱。"
      }
    ],
    "collocations": [
      "musical notation",
      "mathematical notation",
      "a system of notation"
    ],
    "synonyms": [
      "notation system",
      "symbol system",
      "written symbols"
    ],
    "cognates": [
      "note",
      "notable",
      "annotate",
      "denote"
    ],
    "irregularities": [
      "术语对应：notation 既可指“记号、标记”本身，也可指一套成系统的记法；音乐、数学、化学语境都常用，核心仍是“把信息写成可辨认的标记”。",
      "与 note 分层：note 是单个记号或一段笔记，notation 是把记号组织起来的系统；教学用“一张便条 vs 一套谱号”区分层级。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'notation'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la|notātiō}}, equivalent to {{suf|en|notate|-ion}} or {{af|en|note|-ation}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/notation",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "annotate",
    "surface": "annotate",
    "ipa": {
      "uk": "/ˈæn.ə.teɪt/",
      "us": "/ˈæn.ə.teɪt/"
    },
    "pos": "v",
    "rootIds": [
      "not"
    ],
    "cefr": "C1",
    "frequencyRank": 29000,
    "difficulty": 3,
    "gloss": "加注释，作注解",
    "decomposition": [
      {
        "form": "an",
        "lemma": "ad-/an-（加在…上）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "加在…上·朝向"
      },
      {
        "form": "not",
        "lemma": "noto / nota",
        "type": "root",
        "lang": "latin",
        "coreImage": "标记·注记"
      },
      {
        "form": "ate",
        "lemma": "-āre",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "an-(加在…上) + not(标记、注记) + -ate(动词)：在原文旁边加上标记与说明 → 加注释，作注解",
    "mnemonic": "读诗时你在页边写下“这里的 river 指故乡”——an(加在页上) + not(注记)，这个动作就是 annotate",
    "examples": [
      {
        "en": "Students were asked to annotate the map with the routes used by migrating birds.",
        "zh": "学生们被要求在地图上标出候鸟使用的迁徙路线。"
      }
    ],
    "collocations": [
      "annotate a text",
      "annotate the map",
      "annotate with comments"
    ],
    "synonyms": [
      "comment on",
      "gloss",
      "add notes to"
    ],
    "cognates": [
      "note",
      "notable",
      "notation",
      "denote"
    ],
    "irregularities": [
      "前缀说明：an- 在本词是 ad- 在 n 前的同化形式，义为“加在…上”；不要把它读成否定前缀 in-，教学可对照 denote（向下/指定）中的 de-。",
      "对象范围：annotate 可用于文本、地图、图像、代码等，凡是在原有内容旁增加解释性标记都可用。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'annotate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la|annotātus}}, past participle of {{m|la|[[annoto|annotāre]]}} (an alternative form of {{m|la|[[adnoto|adnotāre]]}}), from {{af|la|ad-|[[noto|notāre]]|t1=to|t2=to mark, note|nocat=1}}. {{surf|en|an-#Etymology_4|note|-ate#Etymology_2}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/annotate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "denote",
    "surface": "denote",
    "ipa": {
      "uk": "/dɪˈnəʊt/",
      "us": "/dɪˈnoʊt/"
    },
    "pos": "v",
    "rootIds": [
      "not"
    ],
    "cefr": "C1",
    "frequencyRank": 20000,
    "difficulty": 2,
    "gloss": "表示，意味着；指示",
    "decomposition": [
      {
        "form": "de",
        "lemma": "dē-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向下·指定"
      },
      {
        "form": "not",
        "lemma": "noto / nota",
        "type": "root",
        "lang": "latin",
        "coreImage": "标记·注记"
      },
      {
        "form": "e",
        "lemma": "-e（拼写尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "动词拼写尾"
      }
    ],
    "morphemeGloss": "de-(向下、指定) + not(标记、注记) + -e(动词尾)：用一个记号指定某个对象 → 表示，意味着；在图表或定义中指明 → 指示",
    "mnemonic": "地图图例里一小段红色线段 de(指向) 一条特定路线——让记号替你指名道姓的动作，就是 denote",
    "examples": [
      {
        "en": "In the diagram, the dashed line is used to denote an underground cable.",
        "zh": "在图中，虚线用来表示地下电缆。"
      }
    ],
    "collocations": [
      "denote a change",
      "the word denotes",
      "denote by a symbol"
    ],
    "synonyms": [
      "indicate",
      "mean",
      "signify"
    ],
    "cognates": [
      "note",
      "notable",
      "notation",
      "annotate"
    ],
    "irregularities": [
      "与 connote 区分：denote 是“直接表示、字面指称”，connote 是“附带暗示、内涵意义”；教学以“记号直接指向对象”作为 denote 的边界。",
      "符号用法：denote 常用于数学、图例、定义语境，主语可以是 word / symbol / line，宾语是被指称的对象。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'denote'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|denoter}}, from {{der|en|la|denotare}}, from {{m|la|de-||complete}} and {{m|la|notare||to mark out}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/denote",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "bilingual",
    "surface": "bilingual",
    "ipa": {
      "uk": "/baɪˈlɪŋ.ɡwəl/",
      "us": "/baɪˈlɪŋ.ɡju.əl/"
    },
    "pos": "adj",
    "rootIds": [
      "lingu"
    ],
    "cefr": "B2",
    "frequencyRank": 9500,
    "difficulty": 1,
    "gloss": "双语的；会两种语言的",
    "decomposition": [
      {
        "form": "bi",
        "lemma": "bis / bi-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "二·两"
      },
      {
        "form": "lingu",
        "lemma": "lingua",
        "type": "root",
        "lang": "latin",
        "coreImage": "舌头·语言"
      },
      {
        "form": "al",
        "lemma": "-ālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "bi-(二、两) + lingu(舌头、语言) + -al(与…有关的)：与两种语言有关的 → 双语的；能使用两种语言的 → 会两种语言的",
    "mnemonic": "机场广播用两种口音播同一句话，bi(两) 种 lingu(语言) 同时在耳边响——能在这两套系统间切换的人，就是 bilingual",
    "examples": [
      {
        "en": "The guide worked in two cities and became bilingual enough to translate the museum tour without notes.",
        "zh": "这位导游在两座城市工作，已经能不看笔记把博物馆导览翻译成两种语言。"
      }
    ],
    "collocations": [
      "bilingual education",
      "a bilingual dictionary",
      "become bilingual"
    ],
    "synonyms": [
      "two-language",
      "able to speak two languages",
      "dual-language"
    ],
    "cognates": [
      "multilingual",
      "lingual",
      "linguine",
      "sublingual"
    ],
    "irregularities": [
      "root-teaching-required：bilingual 是 lingua 舌头/语言根 B2 入口——bi-(二) + lingu(语言) + -al(与…有关的) 把“双语”还原成“有两条舌头说话”，学生由此先立 lingu = 语言，再进 multilingual(多语) / sublingual(舌下的) 就能沿“舌—语”双义迁移。",
      "搭配对象：bilingual 既可修饰人，也可修饰 education / dictionary / label 等制度或材料；教学以“两种语言并存”为主线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'bilingual'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|bilinguis}} {{suf|en||al}}; equivalent to {{af|en|bi-|lingual|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/bilingual",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "multilingual",
    "surface": "multilingual",
    "ipa": {
      "uk": "/ˌmʌltiˈlɪŋɡwəl/",
      "us": "/ˌmʌltiˈlɪŋɡju.əl/"
    },
    "pos": "adj",
    "rootIds": [
      "lingu"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "多语的；使用多种语言的",
    "decomposition": [
      {
        "form": "multi",
        "lemma": "multus / multi-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "多·许多"
      },
      {
        "form": "lingu",
        "lemma": "lingua",
        "type": "root",
        "lang": "latin",
        "coreImage": "舌头·语言"
      },
      {
        "form": "al",
        "lemma": "-ālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "multi-(多) + lingu(舌头、语言) + -al(与…有关的)：与多种语言有关的 → 多语的；能在多种语言之间使用的 → 使用多种语言的",
    "mnemonic": "国际会议的桌牌排着六种语言，multi(多) 种 lingu(语言) 同时等在同一页纸上——这块区域就是 multilingual",
    "examples": [
      {
        "en": "The airport’s multilingual signs helped travelers find the medical centre in four scripts.",
        "zh": "机场的多语标识帮助旅客用四种文字找到医疗中心。"
      }
    ],
    "collocations": [
      "a multilingual city",
      "multilingual signs",
      "multilingual workforce"
    ],
    "synonyms": [
      "many-language",
      "polyglot",
      "international"
    ],
    "cognates": [
      "bilingual",
      "lingual",
      "linguine",
      "sublingual"
    ],
    "irregularities": [
      "与 bilingual 的数量差：multi- 比 bi- 更宽泛，不规定具体数量；教学可用“二 vs 许多”对比两个前缀。",
      "地理与制度义：multilingual 常形容城市、课堂、网站、 workforce 等存在多语并用的环境，不一定要求每个人都掌握全部语言。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'multilingual'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|multi-|lingual|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/multilingual",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "lingual",
    "surface": "lingual",
    "ipa": {
      "uk": "/ˈlɪŋ.ɡwəl/",
      "us": "/ˈlɪŋ.ɡju.əl/"
    },
    "pos": "adj",
    "rootIds": [
      "lingu"
    ],
    "cefr": "C2",
    "frequencyRank": 34000,
    "difficulty": 3,
    "gloss": "舌的；语言的",
    "decomposition": [
      {
        "form": "lingu",
        "lemma": "lingua",
        "type": "root",
        "lang": "latin",
        "coreImage": "舌头·语言"
      },
      {
        "form": "al",
        "lemma": "-ālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "lingu(舌头、语言) + -al(与…有关的)：与舌头有关的 → 舌的；与语言有关的 → 语言的",
    "mnemonic": "牙医让你把 lingual(舌侧) 的牙齿露出来检查——同一个 lingu 既指那块肌肉，也指它承担的语言功能",
    "examples": [
      {
        "en": "The surgeon examined the patient’s lingual muscles before deciding whether to operate.",
        "zh": "外科医生检查了患者的舌部肌肉，才决定是否手术。"
      }
    ],
    "collocations": [
      "lingual surface",
      "lingual nerve",
      "lingual approach"
    ],
    "synonyms": [
      "of the tongue",
      "tongue-related",
      "linguistic"
    ],
    "cognates": [
      "bilingual",
      "multilingual",
      "linguine",
      "sublingual"
    ],
    "irregularities": [
      "医学义优先：lingual 在解剖与牙科语境中主要指“舌的”，如 lingual nerve；在语言学语境中可指“语言的”，教学宜先给舌部场景。",
      "与 linguistic 的分工：linguistic 是“语言学的、与语言有关的”常用形容词，lingual 更偏舌体部位或较专门的构词；两者共享 lingu 词根。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingual'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:lbor|la:linguālis|id=related to the tongue|tree=1}}\n{{lbor|en|la-med|linguālis}}, from {{af|la|lingua|-ālis|t1=the tongue; a language, speech|t2=-al|pos2=adjectival suffix|nocat=1}}; equivalent to {{af|en|lingua|-al}}. {{dbt|en|lingualis}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/lingual",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "linguine",
    "surface": "linguine",
    "ipa": {
      "uk": "/lɪŋˈɡwiːnɪ/",
      "us": "/lɪŋˈɡwini/"
    },
    "pos": "n",
    "rootIds": [
      "lingu"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "扁面条（意大利细扁面）",
    "decomposition": [
      {
        "form": "lingu",
        "lemma": "lingua（意大利语 linguina 小舌头）",
        "type": "root",
        "lang": "latin",
        "coreImage": "舌头·语言"
      },
      {
        "form": "ine",
        "lemma": "-īna（意大利语指小尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "指小名词"
      }
    ],
    "morphemeGloss": "lingu(舌头) + -ine(指小、类似…)：像小舌头一样的细长扁面条 → 扁面条；词源经意大利语 linguina 进入英语",
    "mnemonic": "一盘煮好的 linguine 平铺开来，每根都像一条小 lingu(舌头)——用舌头的形状给面条命名，就是这个词",
    "examples": [
      {
        "en": "The chef served linguine with clams and a sauce of garlic, oil, and white wine.",
        "zh": "厨师端上了配蛤蜊、蒜、油和白葡萄酒酱汁的扁面条。"
      }
    ],
    "collocations": [
      "plate of linguine",
      "linguine with clams",
      "fresh linguine"
    ],
    "synonyms": [
      "Italian flat noodles",
      "long flat pasta",
      "ribbon pasta"
    ],
    "cognates": [
      "bilingual",
      "multilingual",
      "lingual",
      "sublingual"
    ],
    "irregularities": [
      "食物词例：linguine 是意大利语指小形式，字面接近“小舌头”，因面条形似而得名；例句取真实菜式，不把 -ine 当英语普通形容词尾。",
      "与语言义的边界：linguine 只是借 lingua 的“舌头”形似来命名，不表示它与 linguistic / bilingual 有语义关联；同根拆解是词源层面的，不是使用层面的。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'linguine'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|it|linguine|lit=little tongues}}, from {{m|it|lingua||tongue}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/linguine",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sublingual",
    "surface": "sublingual",
    "ipa": {
      "uk": "/sʌbˈlɪŋ.ɡwəl/",
      "us": "/ˌsʌbˈlɪŋ.ɡwəl/"
    },
    "pos": "adj",
    "rootIds": [
      "lingu"
    ],
    "cefr": "C2",
    "frequencyRank": 38000,
    "difficulty": 3,
    "gloss": "舌下的",
    "decomposition": [
      {
        "form": "sub",
        "lemma": "sub-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "在…下面"
      },
      {
        "form": "lingu",
        "lemma": "lingua",
        "type": "root",
        "lang": "latin",
        "coreImage": "舌头·语言"
      },
      {
        "form": "al",
        "lemma": "-ālis",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的"
      }
    ],
    "morphemeGloss": "sub-(在…下面) + lingu(舌头) + -al(与…有关的)：位于舌头下面的 → 舌下的；药物可在此处溶解吸收的 → 舌下含服的",
    "mnemonic": "药盒上画着药片贴在舌根下方，sub(下面) + lingu(舌头) 这个位置说明它会快速入口——舌下的，就是 sublingual",
    "examples": [
      {
        "en": "The doctor prescribed a sublingual tablet that dissolves beneath the tongue.",
        "zh": "医生开了一种在舌下溶解的舌下片。"
      }
    ],
    "collocations": [
      "sublingual tablet",
      "sublingual administration",
      "sublingual gland"
    ],
    "synonyms": [
      "under-the-tongue",
      "beneath the tongue",
      "subglossal"
    ],
    "cognates": [
      "bilingual",
      "multilingual",
      "lingual",
      "linguine"
    ],
    "irregularities": [
      "解剖与给药义：sublingual 常见于舌下腺、舌下神经以及舌下含服药物；sub-(下面) + lingu(舌头) 直接给出位置线索。",
      "与 oral 的分工：oral 泛指口腔内或口头的，sublingual 特指舌头下方；教学用“口腔整体 vs 舌下一点”划清范围。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sublingual'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la-new|sublinguālis}}, from {{af|la|sub-|linguālis|t1=under, below, beneath|t2=relating to the tongue|nocat=1}}; equivalent to {{af|en|sub-|lingual}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sublingual",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-literature",
    "type": "meaning-mcq",
    "wordIds": [
      "literature"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "literature",
    "options": [
      "读写能力；素养",
      "文学；文学作品",
      "有读写能力的；熟练的",
      "字面的；逐字的"
    ],
    "optionWordIds": [
      "literacy",
      "literature",
      "literate",
      "literal"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-literature",
    "type": "spell",
    "wordIds": [
      "literature"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "文学；文学作品",
    "rootHint": "liter = 字母·文句",
    "accepted": [
      "literature"
    ]
  },
  {
    "id": "cloze-liter-literature",
    "type": "cloze",
    "wordIds": [
      "literature"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "For the final essay, each student chose one ______ movement and traced its main ideas.",
    "requiredPos": "n",
    "correctWordId": "literature",
    "options": [
      "obliterate",
      "literal",
      "literate",
      "literature"
    ]
  },
  {
    "id": "mcq-literacy",
    "type": "meaning-mcq",
    "wordIds": [
      "literacy"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "literacy",
    "options": [
      "有读写能力的；熟练的",
      "读写能力；素养",
      "文学；文学作品",
      "抹掉；彻底消灭"
    ],
    "optionWordIds": [
      "literate",
      "literacy",
      "literature",
      "obliterate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-literacy",
    "type": "spell",
    "wordIds": [
      "literacy"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "读写能力；素养",
    "rootHint": "liter = 字母·文句",
    "accepted": [
      "literacy"
    ]
  },
  {
    "id": "cloze-liter-literacy",
    "type": "cloze",
    "wordIds": [
      "literacy"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The evening class helped adults who had left school early gain basic ______ for work and daily life.",
    "requiredPos": "n",
    "correctWordId": "literacy",
    "options": [
      "literate",
      "literal",
      "literacy",
      "obliterate"
    ]
  },
  {
    "id": "mcq-literal",
    "type": "meaning-mcq",
    "wordIds": [
      "literal"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "literal",
    "options": [
      "字面的；逐字的",
      "文学；文学作品",
      "抹掉；彻底消灭",
      "读写能力；素养"
    ],
    "optionWordIds": [
      "literal",
      "literature",
      "obliterate",
      "literacy"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-literal",
    "type": "spell",
    "wordIds": [
      "literal"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "字面的；逐字的",
    "rootHint": "liter = 字母·文句",
    "accepted": [
      "literal"
    ]
  },
  {
    "id": "cloze-liter-literal",
    "type": "cloze",
    "wordIds": [
      "literal"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the editor asked for the ______ wording, the poet stopped defending the metaphor.",
    "requiredPos": "adj",
    "correctWordId": "literal",
    "options": [
      "obliterate",
      "literacy",
      "literal",
      "literature"
    ]
  },
  {
    "id": "mcq-literate",
    "type": "meaning-mcq",
    "wordIds": [
      "literate"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "literate",
    "options": [
      "有读写能力的；熟练的",
      "字面的；逐字的",
      "抹掉；彻底消灭",
      "读写能力；素养"
    ],
    "optionWordIds": [
      "literate",
      "literal",
      "obliterate",
      "literacy"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-literate",
    "type": "spell",
    "wordIds": [
      "literate"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "有读写能力的；熟练的",
    "rootHint": "liter = 字母·文句",
    "accepted": [
      "literate"
    ]
  },
  {
    "id": "cloze-liter-literate",
    "type": "cloze",
    "wordIds": [
      "literate"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After two years of tutoring, the boy could read a bus timetable and call himself ______.",
    "requiredPos": "adj",
    "correctWordId": "literate",
    "options": [
      "literature",
      "literate",
      "obliterate",
      "literacy"
    ]
  },
  {
    "id": "mcq-obliterate",
    "type": "meaning-mcq",
    "wordIds": [
      "obliterate"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "obliterate",
    "options": [
      "抹掉；彻底消灭",
      "读写能力；素养",
      "文学；文学作品",
      "有读写能力的；熟练的"
    ],
    "optionWordIds": [
      "obliterate",
      "literacy",
      "literature",
      "literate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-obliterate",
    "type": "spell",
    "wordIds": [
      "obliterate"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "抹掉；彻底消灭",
    "rootHint": "liter = 字母·文句",
    "accepted": [
      "obliterate"
    ]
  },
  {
    "id": "cloze-liter-obliterate",
    "type": "cloze",
    "wordIds": [
      "obliterate"
    ],
    "rootIds": [
      "liter"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A single flood can ______ the paper archives stored in the basement within an hour.",
    "requiredPos": "v",
    "correctWordId": "obliterate",
    "options": [
      "literature",
      "literal",
      "literate",
      "obliterate"
    ]
  },
  {
    "id": "mm-liter",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "liter"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'liter' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "liter",
    "options": [
      "光",
      "骨骼·骨架",
      "字母·文句",
      "投石·抛掷"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-resonance",
    "type": "meaning-mcq",
    "wordIds": [
      "resonance"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "resonance",
    "options": [
      "奏鸣曲",
      "共鸣；回响",
      "超声的；超声波的",
      "辅音；和音，和谐音"
    ],
    "optionWordIds": [
      "sonata",
      "resonance",
      "ultrasonic",
      "consonant"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-resonance",
    "type": "spell",
    "wordIds": [
      "resonance"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "共鸣；回响",
    "rootHint": "son = 声响·鸣响",
    "accepted": [
      "resonance"
    ]
  },
  {
    "id": "cloze-son-resonance",
    "type": "cloze",
    "wordIds": [
      "resonance"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The empty hall gave the singer’s last note a long ______ that faded behind the balcony.",
    "requiredPos": "n",
    "correctWordId": "resonance",
    "options": [
      "resonance",
      "ultrasonic",
      "resonate",
      "abduct"
    ]
  },
  {
    "id": "mcq-resonate",
    "type": "meaning-mcq",
    "wordIds": [
      "resonate"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "resonate",
    "options": [
      "产生共鸣；回响",
      "奏鸣曲",
      "辅音；和音，和谐音",
      "超声的；超声波的"
    ],
    "optionWordIds": [
      "resonate",
      "sonata",
      "consonant",
      "ultrasonic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-resonate",
    "type": "spell",
    "wordIds": [
      "resonate"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "产生共鸣；回响",
    "rootHint": "son = 声响·鸣响",
    "accepted": [
      "resonate"
    ]
  },
  {
    "id": "cloze-son-resonate",
    "type": "cloze",
    "wordIds": [
      "resonate"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The speaker’s story about leaving home made the audience ______ with memories of their own.",
    "requiredPos": "v",
    "correctWordId": "resonate",
    "options": [
      "resonance",
      "ultrasonic",
      "consonant",
      "resonate"
    ]
  },
  {
    "id": "mcq-consonant",
    "type": "meaning-mcq",
    "wordIds": [
      "consonant"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "consonant",
    "options": [
      "共鸣；回响",
      "辅音；和音，和谐音",
      "奏鸣曲",
      "超声的；超声波的"
    ],
    "optionWordIds": [
      "resonance",
      "consonant",
      "sonata",
      "ultrasonic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-consonant",
    "type": "spell",
    "wordIds": [
      "consonant"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "辅音；和音，和谐音",
    "rootHint": "son = 声响·鸣响",
    "accepted": [
      "consonant"
    ]
  },
  {
    "id": "cloze-son-consonant",
    "type": "cloze",
    "wordIds": [
      "consonant"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the alphabet lesson, the teacher asked the class to repeat the hard ______ at the start of “cat”.",
    "requiredPos": "n",
    "correctWordId": "consonant",
    "options": [
      "ultrasonic",
      "consonant",
      "resonate",
      "interplanetary"
    ]
  },
  {
    "id": "mcq-sonata",
    "type": "meaning-mcq",
    "wordIds": [
      "sonata"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sonata",
    "options": [
      "产生共鸣；回响",
      "奏鸣曲",
      "辅音；和音，和谐音",
      "超声的；超声波的"
    ],
    "optionWordIds": [
      "resonate",
      "sonata",
      "consonant",
      "ultrasonic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-sonata",
    "type": "spell",
    "wordIds": [
      "sonata"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "奏鸣曲",
    "rootHint": "son = 声响·鸣响",
    "accepted": [
      "sonata"
    ]
  },
  {
    "id": "cloze-son-sonata",
    "type": "cloze",
    "wordIds": [
      "sonata"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The pianist rehearsed a four-movement ______ before the festival’s opening night.",
    "requiredPos": "n",
    "correctWordId": "sonata",
    "options": [
      "resonate",
      "ultrasonic",
      "suspend",
      "sonata"
    ]
  },
  {
    "id": "mcq-ultrasonic",
    "type": "meaning-mcq",
    "wordIds": [
      "ultrasonic"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ultrasonic",
    "options": [
      "共鸣；回响",
      "超声的；超声波的",
      "奏鸣曲",
      "产生共鸣；回响"
    ],
    "optionWordIds": [
      "resonance",
      "ultrasonic",
      "sonata",
      "resonate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-ultrasonic",
    "type": "spell",
    "wordIds": [
      "ultrasonic"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "超声的；超声波的",
    "rootHint": "son = 声响·鸣响",
    "accepted": [
      "ultrasonic"
    ]
  },
  {
    "id": "cloze-son-ultrasonic",
    "type": "cloze",
    "wordIds": [
      "ultrasonic"
    ],
    "rootIds": [
      "son"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The mechanic used an ______ cleaner to loosen grease from the tiny valve.",
    "requiredPos": "adj",
    "correctWordId": "ultrasonic",
    "options": [
      "resonance",
      "resonate",
      "ultrasonic",
      "consonant"
    ]
  },
  {
    "id": "mm-son",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "son"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'son' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "son",
    "options": [
      "声响·鸣响",
      "尖锐·敏锐",
      "踏步·行走",
      "肿胀·隆起"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-pronunciation",
    "type": "meaning-mcq",
    "wordIds": [
      "pronunciation"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pronunciation",
    "options": [
      "发音；读法",
      "清楚地说出；阐明",
      "清晰的发音；阐明",
      "教廷大使；通报者"
    ],
    "optionWordIds": [
      "pronunciation",
      "enunciate",
      "enunciation",
      "nuncio"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-pronunciation",
    "type": "spell",
    "wordIds": [
      "pronunciation"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "发音；读法",
    "rootHint": "nunci = 通报·宣告",
    "accepted": [
      "pronunciation"
    ]
  },
  {
    "id": "cloze-nunci-pronunciation",
    "type": "cloze",
    "wordIds": [
      "pronunciation"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After moving abroad, he kept a notebook of the local ______ for words he heard on the bus.",
    "requiredPos": "n",
    "correctWordId": "pronunciation",
    "options": [
      "pangrammatic",
      "announce",
      "pronunciation",
      "enunciate"
    ]
  },
  {
    "id": "mcq-enunciate",
    "type": "meaning-mcq",
    "wordIds": [
      "enunciate"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "enunciate",
    "options": [
      "清晰的发音；阐明",
      "清楚地说出；阐明",
      "教廷大使；通报者",
      "宣布，宣告"
    ],
    "optionWordIds": [
      "enunciation",
      "enunciate",
      "nuncio",
      "announce"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-enunciate",
    "type": "spell",
    "wordIds": [
      "enunciate"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "清楚地说出；阐明",
    "rootHint": "nunci = 通报·宣告",
    "accepted": [
      "enunciate"
    ]
  },
  {
    "id": "cloze-nunci-enunciate",
    "type": "cloze",
    "wordIds": [
      "enunciate"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The radio host slowed down and began to ______ every syllable before the breaking-news bulletin.",
    "requiredPos": "v",
    "correctWordId": "enunciate",
    "options": [
      "pronunciation",
      "enunciate",
      "enunciation",
      "nuncio"
    ]
  },
  {
    "id": "mcq-enunciation",
    "type": "meaning-mcq",
    "wordIds": [
      "enunciation"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "enunciation",
    "options": [
      "清楚地说出；阐明",
      "发音；读法",
      "宣布，宣告",
      "清晰的发音；阐明"
    ],
    "optionWordIds": [
      "enunciate",
      "pronunciation",
      "announce",
      "enunciation"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-enunciation",
    "type": "spell",
    "wordIds": [
      "enunciation"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "清晰的发音；阐明",
    "rootHint": "nunci = 通报·宣告",
    "accepted": [
      "enunciation"
    ]
  },
  {
    "id": "cloze-nunci-enunciation",
    "type": "cloze",
    "wordIds": [
      "enunciation"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The debate coach praised her ______ because each final consonant reached the microphone cleanly.",
    "requiredPos": "n",
    "correctWordId": "enunciation",
    "options": [
      "announce",
      "enunciate",
      "nomothetic",
      "enunciation"
    ]
  },
  {
    "id": "mcq-announce",
    "type": "meaning-mcq",
    "wordIds": [
      "announce"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "announce",
    "options": [
      "发音；读法",
      "教廷大使；通报者",
      "清楚地说出；阐明",
      "宣布，宣告"
    ],
    "optionWordIds": [
      "pronunciation",
      "nuncio",
      "enunciate",
      "announce"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-announce",
    "type": "spell",
    "wordIds": [
      "announce"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "宣布，宣告",
    "rootHint": "nunci = 通报·宣告",
    "accepted": [
      "announce"
    ]
  },
  {
    "id": "cloze-nunci-announce",
    "type": "cloze",
    "wordIds": [
      "announce"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The university plans to ______ its new scholarship scheme at Monday’s assembly.",
    "requiredPos": "v",
    "correctWordId": "announce",
    "options": [
      "pronunciation",
      "nuncio",
      "announce",
      "enunciation"
    ]
  },
  {
    "id": "mcq-nuncio",
    "type": "meaning-mcq",
    "wordIds": [
      "nuncio"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nuncio",
    "options": [
      "宣布，宣告",
      "清晰的发音；阐明",
      "清楚地说出；阐明",
      "教廷大使；通报者"
    ],
    "optionWordIds": [
      "announce",
      "enunciation",
      "enunciate",
      "nuncio"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-nuncio",
    "type": "spell",
    "wordIds": [
      "nuncio"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "教廷大使；通报者",
    "rootHint": "nunci = 通报·宣告",
    "accepted": [
      "nuncio"
    ]
  },
  {
    "id": "cloze-nunci-nuncio",
    "type": "cloze",
    "wordIds": [
      "nuncio"
    ],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "At the embassy reception, the ______ presented credentials and asked for a meeting with the foreign minister.",
    "requiredPos": "n",
    "correctWordId": "nuncio",
    "options": [
      "nuncio",
      "terrestrial",
      "announce",
      "enunciate"
    ]
  },
  {
    "id": "mm-nunci",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "nunci"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'nunci' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "nunci",
    "options": [
      "通报·宣告",
      "心·心智",
      "生命·活物",
      "连接·接合"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-note",
    "type": "meaning-mcq",
    "wordIds": [
      "note"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "note",
    "options": [
      "记号；笔记",
      "值得注意的；显著的",
      "记号系统；标记法",
      "表示，意味着；指示"
    ],
    "optionWordIds": [
      "note",
      "notable",
      "notation",
      "denote"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-note",
    "type": "spell",
    "wordIds": [
      "note"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "记号；笔记",
    "rootHint": "not = 标记·注记",
    "accepted": [
      "note"
    ]
  },
  {
    "id": "cloze-not-note",
    "type": "cloze",
    "wordIds": [
      "note"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She left a ______ beside the recipe to remind herself which spice was missing.",
    "requiredPos": "n",
    "correctWordId": "note",
    "options": [
      "notable",
      "note",
      "denote",
      "annotate"
    ]
  },
  {
    "id": "mcq-notable",
    "type": "meaning-mcq",
    "wordIds": [
      "notable"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "notable",
    "options": [
      "值得注意的；显著的",
      "记号；笔记",
      "表示，意味着；指示",
      "加注释，作注解"
    ],
    "optionWordIds": [
      "notable",
      "note",
      "denote",
      "annotate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-notable",
    "type": "spell",
    "wordIds": [
      "notable"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "值得注意的；显著的",
    "rootHint": "not = 标记·注记",
    "accepted": [
      "notable"
    ]
  },
  {
    "id": "cloze-not-notable",
    "type": "cloze",
    "wordIds": [
      "notable"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The scientist made a ______ improvement in battery life after changing the electrode.",
    "requiredPos": "adj",
    "correctWordId": "notable",
    "options": [
      "notable",
      "notation",
      "note",
      "annotate"
    ]
  },
  {
    "id": "mcq-notation",
    "type": "meaning-mcq",
    "wordIds": [
      "notation"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "notation",
    "options": [
      "记号；笔记",
      "记号系统；标记法",
      "值得注意的；显著的",
      "表示，意味着；指示"
    ],
    "optionWordIds": [
      "note",
      "notation",
      "notable",
      "denote"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-notation",
    "type": "spell",
    "wordIds": [
      "notation"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "记号系统；标记法",
    "rootHint": "not = 标记·注记",
    "accepted": [
      "notation"
    ]
  },
  {
    "id": "cloze-not-notation",
    "type": "cloze",
    "wordIds": [
      "notation"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The composer explained the ______ before asking the orchestra to read the score.",
    "requiredPos": "n",
    "correctWordId": "notation",
    "options": [
      "denote",
      "notation",
      "annotate",
      "notable"
    ]
  },
  {
    "id": "mcq-annotate",
    "type": "meaning-mcq",
    "wordIds": [
      "annotate"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "annotate",
    "options": [
      "加注释，作注解",
      "记号；笔记",
      "值得注意的；显著的",
      "记号系统；标记法"
    ],
    "optionWordIds": [
      "annotate",
      "note",
      "notable",
      "notation"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-annotate",
    "type": "spell",
    "wordIds": [
      "annotate"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "加注释，作注解",
    "rootHint": "not = 标记·注记",
    "accepted": [
      "annotate"
    ]
  },
  {
    "id": "cloze-not-annotate",
    "type": "cloze",
    "wordIds": [
      "annotate"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Students were asked to ______ the map with the routes used by migrating birds.",
    "requiredPos": "v",
    "correctWordId": "annotate",
    "options": [
      "notable",
      "notation",
      "annotate",
      "note"
    ]
  },
  {
    "id": "mcq-denote",
    "type": "meaning-mcq",
    "wordIds": [
      "denote"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "denote",
    "options": [
      "加注释，作注解",
      "记号系统；标记法",
      "表示，意味着；指示",
      "记号；笔记"
    ],
    "optionWordIds": [
      "annotate",
      "notation",
      "denote",
      "note"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-denote",
    "type": "spell",
    "wordIds": [
      "denote"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "表示，意味着；指示",
    "rootHint": "not = 标记·注记",
    "accepted": [
      "denote"
    ]
  },
  {
    "id": "cloze-not-denote",
    "type": "cloze",
    "wordIds": [
      "denote"
    ],
    "rootIds": [
      "not"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the diagram, the dashed line is used to ______ an underground cable.",
    "requiredPos": "v",
    "correctWordId": "denote",
    "options": [
      "notation",
      "denote",
      "notable",
      "note"
    ]
  },
  {
    "id": "mm-not",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "not"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'not' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "not",
    "options": [
      "出生·产生",
      "标记·注记",
      "腾跃·跳起",
      "做工·做功"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-bilingual",
    "type": "meaning-mcq",
    "wordIds": [
      "bilingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "bilingual",
    "options": [
      "双语的；会两种语言的",
      "扁面条（意大利细扁面）",
      "多语的；使用多种语言的",
      "舌的；语言的"
    ],
    "optionWordIds": [
      "bilingual",
      "linguine",
      "multilingual",
      "lingual"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-bilingual",
    "type": "spell",
    "wordIds": [
      "bilingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "双语的；会两种语言的",
    "rootHint": "lingu = 舌头·语言",
    "accepted": [
      "bilingual"
    ]
  },
  {
    "id": "cloze-lingu-bilingual",
    "type": "cloze",
    "wordIds": [
      "bilingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The guide worked in two cities and became ______ enough to translate the museum tour without notes.",
    "requiredPos": "adj",
    "correctWordId": "bilingual",
    "options": [
      "bilingual",
      "melanin",
      "linguine",
      "verisimilitude"
    ]
  },
  {
    "id": "mcq-multilingual",
    "type": "meaning-mcq",
    "wordIds": [
      "multilingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "multilingual",
    "options": [
      "扁面条（意大利细扁面）",
      "多语的；使用多种语言的",
      "舌下的",
      "舌的；语言的"
    ],
    "optionWordIds": [
      "linguine",
      "multilingual",
      "sublingual",
      "lingual"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-multilingual",
    "type": "spell",
    "wordIds": [
      "multilingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "多语的；使用多种语言的",
    "rootHint": "lingu = 舌头·语言",
    "accepted": [
      "multilingual"
    ]
  },
  {
    "id": "cloze-lingu-multilingual",
    "type": "cloze",
    "wordIds": [
      "multilingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The airport’s ______ signs helped travelers find the medical centre in four scripts.",
    "requiredPos": "adj",
    "correctWordId": "multilingual",
    "options": [
      "multilingual",
      "liberate",
      "gynoid",
      "linguine"
    ]
  },
  {
    "id": "mcq-lingual",
    "type": "meaning-mcq",
    "wordIds": [
      "lingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lingual",
    "options": [
      "双语的；会两种语言的",
      "多语的；使用多种语言的",
      "舌的；语言的",
      "扁面条（意大利细扁面）"
    ],
    "optionWordIds": [
      "bilingual",
      "multilingual",
      "lingual",
      "linguine"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-lingual",
    "type": "spell",
    "wordIds": [
      "lingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "舌的；语言的",
    "rootHint": "lingu = 舌头·语言",
    "accepted": [
      "lingual"
    ]
  },
  {
    "id": "cloze-lingu-lingual",
    "type": "cloze",
    "wordIds": [
      "lingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The surgeon examined the patient’s ______ muscles before deciding whether to operate.",
    "requiredPos": "adj",
    "correctWordId": "lingual",
    "options": [
      "lingual",
      "biology",
      "similitude",
      "linguine"
    ]
  },
  {
    "id": "mcq-linguine",
    "type": "meaning-mcq",
    "wordIds": [
      "linguine"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "linguine",
    "options": [
      "扁面条（意大利细扁面）",
      "多语的；使用多种语言的",
      "双语的；会两种语言的",
      "舌下的"
    ],
    "optionWordIds": [
      "linguine",
      "multilingual",
      "bilingual",
      "sublingual"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-linguine",
    "type": "spell",
    "wordIds": [
      "linguine"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "扁面条（意大利细扁面）",
    "rootHint": "lingu = 舌头·语言",
    "accepted": [
      "linguine"
    ]
  },
  {
    "id": "cloze-lingu-linguine",
    "type": "cloze",
    "wordIds": [
      "linguine"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The chef served ______ with clams and a sauce of garlic, oil, and white wine.",
    "requiredPos": "n",
    "correctWordId": "linguine",
    "options": [
      "linguine",
      "sublingual",
      "multilingual",
      "bilingual"
    ]
  },
  {
    "id": "mcq-sublingual",
    "type": "meaning-mcq",
    "wordIds": [
      "sublingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sublingual",
    "options": [
      "舌的；语言的",
      "舌下的",
      "多语的；使用多种语言的",
      "扁面条（意大利细扁面）"
    ],
    "optionWordIds": [
      "lingual",
      "sublingual",
      "multilingual",
      "linguine"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-sublingual",
    "type": "spell",
    "wordIds": [
      "sublingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "舌下的",
    "rootHint": "lingu = 舌头·语言",
    "accepted": [
      "sublingual"
    ]
  },
  {
    "id": "cloze-lingu-sublingual",
    "type": "cloze",
    "wordIds": [
      "sublingual"
    ],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The doctor prescribed a ______ tablet that dissolves beneath the tongue.",
    "requiredPos": "adj",
    "correctWordId": "sublingual",
    "options": [
      "microbiology",
      "innovation",
      "sublingual",
      "linguine"
    ]
  },
  {
    "id": "mm-lingu",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "lingu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'lingu' group-25"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "lingu",
    "options": [
      "舌头·语言",
      "沉重·负重",
      "握有·安居",
      "知道"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-liter-literature",
    "translation": "期末论文中，每位学生选了一个文学流派，并梳理了它的主要思想。",
    "explanation": "Each student chose one ____ movement 中空位是单数名词作定语，修饰 movement，final essay 与 traced its main ideas 说明这是学术写作中的流派选择；chose 提示空位是一个可被选择的领域名称。liter-(文句) + -ature(相关事物) 正是“由字母写成的成篇作品”，故选 literature；literacy 是能力名词，不能修饰 movement，literal 与 literate 是形容词，不符合 one ____ movement 的名词中心结构。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-liter-literacy",
    "translation": "晚间课程帮助早年辍学的成年人获得工作和日常生活所需的基本读写能力。",
    "explanation": "gain basic ____ for work and daily life 中空位是名词宾语，evening class、left school early 与 daily life 共同指向教育补习场景，basic 说明它是入门级能力；空位需要能与 gain 搭配的抽象名词。liter-(文字) + -acy(能力) 即“读写能力”，故选 literacy；literature 是作品集合，不能被 gain，literate 是形容词，不能作 basic 修饰的宾语中心词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-liter-literal",
    "translation": "编辑要求使用字面措辞时，诗人不再为这个隐喻辩解。",
    "explanation": "the ______ wording 中空位是前置形容词，修饰 wording，asked for 与 could not bear a metaphor 说明这里要的是照字面理解的表达；poet 与 metaphor 形成语义对照。liter-(字母、文字) + -al(与…有关的) 即“按文字表面理解的”，故选 literal；literate 是“有读写能力的”，不能修饰 wording，literature 是名词，不能作定语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-liter-literate",
    "translation": "经过两年辅导，这个男孩能读懂公交时刻表，也就能称自己有读写能力了。",
    "explanation": "could read a bus timetable and call himself ____ 中空位是宾语补足语，需形容词描述主语的能力；two years of tutoring 与 read a timetable 给出识字训练的语境。liter-(文字) + -ate(具备…的) 即“具备处理文字能力的”，故选 literate；literate 与 literacy 词性不同，此处需要形容词，literature 是名词，不能作 himself 的补语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-liter-obliterate",
    "translation": "一场洪水就能在一小时内把存放在地下室的纸质档案彻底抹掉。",
    "explanation": "A single flood can ____ the paper archives 中空位是情态动词 can 后的谓语动词，宾语是可被破坏的纸质档案，within an hour 强调破坏迅速彻底；basement 与 flood 给出灾害场景。ob-(覆盖) + liter(字迹、文字) + -ate(使成为) 即“把痕迹覆盖掉”，故选 obliterate；literate 是形容词，literature 是名词，均不能作 can 后的动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-son-resonance",
    "translation": "空旷的大厅让歌手最后一个音拖出长长的回响，才在楼座后方渐渐消散。",
    "explanation": "gave the singer’s last note a long ____ 中空位是名词宾语，that faded 说明它是会逐渐消失的听觉现象；empty hall 与 balcony 给出大厅回声的物理场景。re-(回) + son(声响) + -ance(状态) 即“声音反复回来的状态”，故选 resonance；consonant 是辅音或和音，不能描述整段逐渐消散的余音，sonata 是乐曲，ultrasonic 是形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-son-resonate",
    "translation": "演讲者离家的故事让观众与自己的回忆产生了共鸣。",
    "explanation": "made the audience ____ with memories of their own 中空位是使役结构中的动词，with 引出被触动的对象，audience 与 memories 说明这里讨论的是情感反应而非单纯听觉；story about leaving home 是触发点。re-(回、反复) + son(响) + -ate(动词) 即“在心里反复回响”，故选 resonate；resonance 是名词，不能作 made 的宾语补足语，consonant 是名词，ultrasonic 是形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-son-consonant",
    "translation": "在字母课上，老师让全班重复 cat 开头那个硬辅音。",
    "explanation": "repeat the hard ____ at the start of “cat” 中空位是名词，hard 与 at the start of 说明它是一个具体音类；alphabet lesson 与 teacher 锁定语音教学场景。con-(共同) + son(响) + -ant(发出…的) 即“与元音共同发声的音”，故选 consonant；resonance 是回响状态，sonata 是乐曲，ultrasonic 是形容词，均不能与 hard 修饰的具体音搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-son-sonata",
    "translation": "钢琴家在音乐节开幕前排练了一首四个乐章的奏鸣曲。",
    "explanation": "a four-movement ____ 中空位是名词中心词，four-movement 说明它是一部有多个乐章的乐曲；pianist 与 festival’s opening night 给出器乐演出场景。son(鸣响、演奏) + -ata(被演奏的乐曲) 即“奏鸣曲”，故选 sonata；resonance 是声音效果，consonant 是音素或和音，ultrasonic 是形容词，都不能被 four-movement 修饰为一部作品。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-son-ultrasonic",
    "translation": "机修工用超声波清洗机松动了小阀门里的油污。",
    "explanation": "an ______ cleaner 中空位是前置形容词，修饰 cleaner，loosen grease 与 tiny valve 说明设备要清除细小零件里的油污；mechanic 锁定维修场景。ultra-(超出) + son(声波) + -ic(与…有关的) 即“使用超出人耳范围的声波的”，故选 ultrasonic；sonata 是名词乐曲，consonant 是名词音素，resonance 是回响，均不能作 cleaner 的定语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-nunci-pronunciation",
    "translation": "搬到国外后，他记了一本笔记本，写下在公交车上听到的当地词语读法。",
    "explanation": "a notebook of the local ____ for words 中空位是名词，words he heard on the bus 说明他记录的是声音形式；moving abroad 与 local 提示不同地区的读法差异。pro-(向前、公开) + nunci(说出) + -ation(行为结果) 即“把声音说出来的做法”，故选 pronunciation；enunciation 更强调吐字清晰，不能自然概括“当地读法”，announce 是动词，nuncio 是人物名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-nunci-enunciate",
    "translation": "电台主持人放慢速度，在突发新闻播报前开始把每个音节都说清楚。",
    "explanation": "began to ____ every syllable 中空位是不定式动词，宾语是 every syllable，slowed down 与 breaking-news bulletin 说明播音员在调整吐字；radio host 锁定广播场景。e-(向外) + nunci(说出) + -ate(动词) 即“把声音向外逐个说清楚”，故选 enunciate；pronunciation 是名词，enunciation 也是名词，均不能作 began to 后的动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-nunci-enunciation",
    "translation": "辩论教练称赞她的清晰发音，因为每个词尾辅音都干净地传到了麦克风。",
    "explanation": "praised her ____ 中空位是名词宾语，because 从句说明评价依据是 consonant reaching the microphone cleanly；debate coach 与 microphone 给出演讲训练场景。e-(向外) + nunci(说出) + -ation(行为结果) 即“清晰说出的行为或结果”，故选 enunciation；pronunciation 是总称，不能直接解释“每个词尾辅音都干净传出”，announce 与 enunciate 词性不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-nunci-announce",
    "translation": "大学计划在周一的集会上宣布新的奖学金方案。",
    "explanation": "plans to ____ its new scholarship scheme 中空位是不定式动词，宾语是可供公众知晓的消息，at Monday’s assembly 说明发布场合；university 与 scholarship scheme 锁定校务通知。a-(面向公众) + nunci(通报) + -e 即“把消息向大家说出来”，故选 announce；pronunciation 与 enunciation 是名词，nuncio 是人物，均不能作 plans to 后的动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-nunci-nuncio",
    "translation": "在大使馆招待会上，教廷大使递交了国书，并请求与外交部长会面。",
    "explanation": "the ____ presented credentials 中空位是名词作主语，presented credentials 与 foreign minister 说明这是外交场合的使节；embassy reception 给出正式会面场景。nunci(通报者、使者) + -o(指人名词尾) 即承担通报与外交联络的人，故选 nuncio；pronunciation 与 enunciation 是发音名词，announce 是动词，均不能递交国书。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-not-note",
    "translation": "她在食谱旁留了一张便条，提醒自己少了哪种香料。",
    "explanation": "left a ____ beside the recipe 中空位是单数名词，to remind herself 说明它是用来提醒的短小文字记录；recipe 与 spice 给出厨房场景。not(标记、注记) 直接构成“为提醒而留下的痕迹”，故选 note；notation 是成套记号系统，不能被 a beside the recipe 限定为一张便条，notable 与 annotate 词性不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-not-notable",
    "translation": "更换电极后，这位科学家在电池续航上取得了显著改进。",
    "explanation": "made a ______ improvement 中空位是前置形容词，修饰 improvement，after changing the electrode 说明变化有明确原因且可被观察；scientist 与 battery life 指技术进展。not(标记、注意) + -able(可被…的) 即“值得被留意的”，故选 notable；note 是名词，notation 是名词系统，annotate 是动词，均不能放在 a 与 improvement 之间。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-not-notation",
    "translation": "作曲家先解释了记谱法，再请乐团读谱。",
    "explanation": "explained the ____ before asking the orchestra to read the score 中空位是名词宾语，score 与 orchestra 说明这里讲的是乐谱上的符号规则；explained 提示它是一套可讲解的系统。not(标记) + -ation(系统、行为) 即“把标记组织成可重复使用的形式”，故选 notation；note 只是一条笔记或记号，不能涵盖整套读谱规则，notable 与 annotate 词性不符。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-not-annotate",
    "translation": "学生们被要求在地图上标出候鸟使用的迁徙路线。",
    "explanation": "were asked to ____ the map 中空位是不定式动词，宾语是 the map，with the routes used by migrating birds 说明动作是在原有内容上增加路线说明；students 与 map 给出课堂作业场景。an-(加在…上) + not(注记) + -ate(动词) 即“在原文旁加上标记与说明”，故选 annotate；denote 只表示“用记号指称”，不能表达在地图上补画多条路线的动作，note 与 notation 是名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-not-denote",
    "translation": "在图中，虚线用来表示地下电缆。",
    "explanation": "the dashed line is used to ____ an underground cable 中空位是不定式动词，主语是图中的一种线条，宾语是被指称的对象；In the diagram 与 dashed line 给出图例语境。de-(指定) + not(标记) + -e 即“用记号指定某个对象”，故选 denote；annotate 需要在图上添加解释性内容，而这里只是解释已有线型的含义，note 与 notation 是名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-lingu-bilingual",
    "translation": "这位导游在两座城市工作，已经能不看笔记把博物馆导览翻译成两种语言。",
    "explanation": "became ______ enough to translate the museum tour 中空位是形容词作系表结构，enough to 说明它描述的是完成翻译所需的能力；worked in two cities 与 without notes 给出两种语言反复使用的场景。bi-(二) + lingu(语言) + -al(与…有关的) 即“会两种语言的”，故选 bilingual；multilingual 通常指三种或更多，与句中 two cities 的数量线索不完全贴合，lingual 是舌的/语言的，不能表达“会两种语言”，linguine 是名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-lingu-multilingual",
    "translation": "机场的多语标识帮助旅客用四种文字找到医疗中心。",
    "explanation": "The airport’s ______ signs 中空位是前置形容词，修饰 signs，in four scripts 直接给出四种文字的数量线索；airport 与 travelers 说明标识要服务不同语言群体。multi-(多) + lingu(语言) + -al(与…有关的) 即“使用多种语言的”，故选 multilingual；bilingual 只涉及两种，与 four scripts 冲突，lingual 不能修饰 signs 的语种数量，linguine 是名词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-lingu-lingual",
    "translation": "外科医生检查了患者的舌部肌肉，才决定是否手术。",
    "explanation": "the patient’s ______ muscles 中空位是前置形容词，修饰 muscles，before deciding whether to operate 说明检查对象与手术部位相关；surgeon 与 patient 锁定医疗场景。lingu(舌头) + -al(与…有关的) 即“舌的”，故选 lingual；multilingual 与 bilingual 描述语言能力，不能修饰 anatomical muscles，sublingual 特指舌下位置，而句中说的是舌部整体肌肉。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-lingu-linguine",
    "translation": "厨师端上了配蛤蜊、蒜、油和白葡萄酒酱汁的扁面条。",
    "explanation": "served ______ with clams 中空位是名词宾语，with clams 与 garlic, oil, and white wine 说明它是一道意式面食的主体；chef 与 sauce 给出餐厅烹饪场景。lingu(舌头) + -ine(指小、类似…) 即“像小舌头一样的细长扁面条”，故选 linguine；bilingual / multilingual / lingual / sublingual 都是形容词，不能作 served 的宾语中心词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "questionId": "cloze-lingu-sublingual",
    "translation": "医生开了一种在舌下溶解的舌下片。",
    "explanation": "a ______ tablet that dissolves beneath the tongue 中空位是前置形容词，定语从句直接给出“在舌下溶解”的位置线索；doctor 与 prescribed 说明这是给药方式。sub-(在…下面) + lingu(舌头) + -al(与…有关的) 即“舌下的”，故选 sublingual；lingual 只说与舌有关，未指明舌下位置，bilingual 与 multilingual 是语言能力形容词，不能修饰 tablet。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "liter",
    "senses": [
      {
        "sense": "由字母写成的作品",
        "gloss": "liter- + -ature：把字母组织成的成篇作品",
        "hook": "图书馆里一排排由字母垒起来的书",
        "words": [
          "literature"
        ]
      },
      {
        "sense": "处理文字的能力",
        "gloss": "liter- + -acy：认读与书写文字的基础能力",
        "hook": "黑板上每天认一个字母、再写进自己的句子",
        "words": [
          "literacy"
        ]
      },
      {
        "sense": "按文字表面理解",
        "gloss": "liter- + -al：照字面而不是引申义来读",
        "hook": "把“我快饿死了”当成真实求救信号",
        "words": [
          "literal"
        ]
      },
      {
        "sense": "具备读写能力",
        "gloss": "liter- + -ate：能独立处理文字的人",
        "hook": "孩子靠路牌上的字母带奶奶找到公交站",
        "words": [
          "literate"
        ]
      },
      {
        "sense": "把字迹覆盖掉",
        "gloss": "ob- + liter- + -ate：抹除痕迹乃至彻底毁灭",
        "hook": "涂改液盖住信上的字，再把压痕擦平",
        "words": [
          "obliterate"
        ]
      }
    ],
    "memoryHook": "littera「字母·文句」：liter 是“文字”——写下的是 literature，会用文字是 literacy，照文字读是 literal，具备文字能力是 literate，把文字覆盖掉是 obliterate；五词都在处理“字”这件事。",
    "analogies": [
      "literacy 与 literate 一能力一状态：literacy 是“读写能力”这个名词概念，literate 是“具备这种能力的人”这一形容词状态；一个说会什么，一个说是什么样的人。",
      "literal 与 obliterate 是 liter 加方向的两端：literal 让文字保持可见、照原样理解，obliterate 用覆盖让文字不再可见；一个保留表面，一个抹掉表面。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "rootId": "son",
    "senses": [
      {
        "sense": "声音反复回来",
        "gloss": "re- + son + -ance：回响与情感上的共鸣",
        "hook": "空教堂里钟声沿石壁绕行数圈才散",
        "words": [
          "resonance"
        ]
      },
      {
        "sense": "让声音反复回荡",
        "gloss": "re- + son + -ate：话语在听者心中引起共鸣",
        "hook": "演讲说到离家细节时，观众同时想起自己的家",
        "words": [
          "resonate"
        ]
      },
      {
        "sense": "与元音共同发声",
        "gloss": "con- + son + -ant：辅音；也指和谐音",
        "hook": "字母自己唱不出长音，必须和 vowel 一起响",
        "words": [
          "consonant"
        ]
      },
      {
        "sense": "被奏响的器乐作品",
        "gloss": "son + -ata：由乐器响出来的多乐章乐曲",
        "hook": "意大利乐谱封面上的 sonare“让它响”",
        "words": [
          "sonata"
        ]
      },
      {
        "sense": "超出听觉范围的声波",
        "gloss": "ultra- + son + -ic：频率超过人耳上限",
        "hook": "听不见却能把阀门油污震出来的清洗机",
        "words": [
          "ultrasonic"
        ]
      }
    ],
    "memoryHook": "sonus「声响·鸣响」：son 是“响”——回来响是 resonance，引人响是 resonate，一起响是 consonant，被奏响是 sonata，超过听觉的响是 ultrasonic；五词都围绕声音如何发出、回来与被使用。",
    "analogies": [
      "resonance 与 resonate 是同一响动的名词与动词：resonance 是声音或话语回荡的状态，resonate 是让它在听者心中回荡的动作；一个说余音，一个说被触动。",
      "consonant 与 ultrasonic 是 son 的两个尺度：consonant 讨论声音如何与元音配合，ultrasonic 讨论声音频率如何越过人耳；一个看协作，一个看范围。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "rootId": "nunci",
    "senses": [
      {
        "sense": "把声音向前说出来",
        "gloss": "pro- + nunci + -ation：发音与读法",
        "hook": "第一次念陌生地名时在心里逐音试读",
        "words": [
          "pronunciation"
        ]
      },
      {
        "sense": "把声音向外说清楚",
        "gloss": "e- + nunci + -ate：清楚咬字或阐明观点",
        "hook": "播音员把每个辅音送到麦克风前",
        "words": [
          "enunciate"
        ]
      },
      {
        "sense": "清晰说出的行为或结果",
        "gloss": "e- + nunci + -ation：吐字清晰的表现",
        "hook": "演讲比赛中每个词尾都听得见的选手",
        "words": [
          "enunciation"
        ]
      },
      {
        "sense": "把消息投向公众",
        "gloss": "a- + nunci + -e：宣布、宣告",
        "hook": "校长在升旗台前向全场通报假期安排",
        "words": [
          "announce"
        ]
      },
      {
        "sense": "承担通报的使者",
        "gloss": "nunci + -o：教廷大使与外交通报者",
        "hook": "把一方的信件递交给另一方的使者",
        "words": [
          "nuncio"
        ]
      }
    ],
    "memoryHook": "nuntius「通报·宣告」：nunci 是“把话送出去”——向前送是 pronunciation，向外送清楚是 enunciate / enunciation，向公众送是 announce，负责送话的人是 nuncio；五词都从“通报”走到“说与发布”。",
    "analogies": [
      "pronunciation 与 enunciation 都谈说话，却侧重不同：pronunciation 是“怎么读”，enunciation 是“是否吐字清楚”；一个看音值，一个看送出的清晰度。",
      "announce 与 nuncio 一动作一人物：announce 是把消息说出来，nuncio 是以通报为职责的人；同一个 nunci，一个作动词发布，一个作名词身份。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "rootId": "not",
    "senses": [
      {
        "sense": "为提醒留下记号",
        "gloss": "not：单个标记或一段笔记",
        "hook": "食谱旁写着“少放盐”的便利贴",
        "words": [
          "note"
        ]
      },
      {
        "sense": "值得被标记",
        "gloss": "not + -able：明显值得留意的",
        "hook": "成绩单上被老师画圈的那一栏",
        "words": [
          "notable"
        ]
      },
      {
        "sense": "成套的标记法",
        "gloss": "not + -ation：把记号组织成可复用系统",
        "hook": "五线谱上照着就能演奏的那套符号",
        "words": [
          "notation"
        ]
      },
      {
        "sense": "在原文旁加注",
        "gloss": "an- + not + -ate：添加解释性标记",
        "hook": "页边写下“这里的 river 指故乡”",
        "words": [
          "annotate"
        ]
      },
      {
        "sense": "用记号指定对象",
        "gloss": "de- + not + -e：表示、指示",
        "hook": "图例里用一段线指名一条电缆",
        "words": [
          "denote"
        ]
      }
    ],
    "memoryHook": "noto「标记·注记」：not 是“做标记”——留下标记是 note，值得标记是 notable，组织标记是 notation，补上标记是 annotate，用标记指名是 denote；这条根不等于“知道”，notice / notion / noble 等 *gnō- 词不在本根 cognates。",
    "analogies": [
      "note 与 notation 是标记的两个层级：note 是一次具体的记下，notation 是让许多记号按规则运行的系统；一张便条与整套谱号。",
      "annotate 与 denote 是标记的两个动作：annotate 把新说明加到原文旁边，denote 让已有记号直接指向对象；一个补充，一个指称。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  },
  {
    "rootId": "lingu",
    "senses": [
      {
        "sense": "两种语言并用",
        "gloss": "bi- + lingu + -al：双语的人或材料",
        "hook": "机场广播用两种口音播同一句话",
        "words": [
          "bilingual"
        ]
      },
      {
        "sense": "多种语言并存",
        "gloss": "multi- + lingu + -al：多语环境",
        "hook": "国际会议桌牌排着六种语言",
        "words": [
          "multilingual"
        ]
      },
      {
        "sense": "与舌体有关",
        "gloss": "lingu + -al：舌的，也可指语言的",
        "hook": "牙医让你露出舌侧的牙齿",
        "words": [
          "lingual"
        ]
      },
      {
        "sense": "像小舌头的面条",
        "gloss": "lingu + -ine：意大利语 linguina 的指小形式",
        "hook": "平铺开来的一根根细长扁面",
        "words": [
          "linguine"
        ]
      },
      {
        "sense": "舌头下面的",
        "gloss": "sub- + lingu + -al：舌下位置或给药方式",
        "hook": "药片贴在舌根下方快速入口",
        "words": [
          "sublingual"
        ]
      }
    ],
    "memoryHook": "lingua「舌头·语言」：lingu 同时握住“舌”与“语”——两条舌头是 bilingual，许多舌头是 multilingual，舌体本身是 lingual，像小舌头的面是 linguine，舌下位置是 sublingual；身体部位与语言能力从同一个词根分岔。",
    "analogies": [
      "bilingual 与 multilingual 是 lingu 的数量阶梯：bi-(二) 把语言数定为两种，multi-(多) 则放宽为三种以上；一个精确，一个开放。",
      "lingual 与 sublingual 是舌的范围：lingual 指舌体或舌侧整体，sublingual 把位置收紧到舌下；一个说部位，一个说方位。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-25.draft.ts（group-25）"
      ]
    }
  }
];
