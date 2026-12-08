/**
 * 组批次 group-48（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "endemic",
    "surface": "endemic",
    "ipa": {
      "uk": "/ɛnˈdɛm.ɪk/",
      "us": "/ɛnˈdɛm.ɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "dem"
    ],
    "cefr": "B2",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "地方性的；（疾病）某地常发的",
    "decomposition": [
      {
        "form": "en",
        "lemma": "ἐν（在…之中）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "进入当地人群之中"
      },
      {
        "form": "dem",
        "lemma": "δῆμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "民众·人口"
      },
      {
        "form": "ic",
        "lemma": "-ikos（与…有关的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与当地人群有关的状态"
      }
    ],
    "morphemeGloss": "en-(ἐν 在…之中) + dem-(δῆμος 民众、人口) + -ic(-ikos 与…有关的形容词尾)：存在于某一人群或某一地区人群之中的 → 地方性的；用于疾病时指某地长期常发的",
    "mnemonic": "海岛上的医生发现某种发热只在山谷村落里反复出现，外地游客却不会得——这种“只在当地人中常驻”的病，就是 endemic",
    "examples": [
      {
        "en": "The parasite is endemic in the highland villages, where families have lived with it for generations.",
        "zh": "这种寄生虫在高地村落是地方性的，那里的人家已经与它共处了好几代。"
      }
    ],
    "collocations": [
      "an endemic disease",
      "endemic to the region",
      "endemic malaria"
    ],
    "synonyms": [
      "native to the area",
      "locally prevalent"
    ],
    "antonyms": [
      "imported",
      "exotic"
    ],
    "cognates": [
      "epidemic",
      "pandemic",
      "demography",
      "demonym"
    ],
    "irregularities": [
      "root-teaching-required：endemic 是 δῆμος「民众·人口」根 B2 形容词入口——en-(在…之中) + dem-(当地人群) + -ic 把“地方性的”还原成“长在当地人群之中的”，学生由此抓住 dem- = 人群，再进 epidemic / pandemic / demography / demonym 就有共同抓手。",
      "术语边界：endemic 既可指“某地特有的动植物”，也可指“某地长期存在的疾病”；本卡 gloss 同列两义，疾病义是 B2 教学高频入口，勿把 endemic 只记成 epidemic 的反义词。",
      "来源注记：origin=harvest；frequencyRank 15000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'endemic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|grc:ἐν<l:in>|grc:δῆμος<l:people>|-ic|tree=1}}\nFrom {{der|en|grc|ἐν||in}} + {{m|grc|δῆμος||people}} {{suffix|en||ic}}.<ref>{{R:OED Online|pos=''adj.'' and ''n.''|noformat=1|id=1049319916}}</ref> Possibly via {{der|en|grc|ἔνδημος||among one's people, at home, native}}<ref>{{R:Online Etymology Dictionary|pos=adj}}</ref> and/or {{der|en|fr|endémique}}. {{surf|en|en-|demic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/endemic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "epidemic",
    "surface": "epidemic",
    "ipa": {
      "uk": "/ˌɛpɪˈdɛmɪk/",
      "us": "/ˌɛpɪˈdɛmɪk/"
    },
    "pos": "n",
    "rootIds": [
      "dem"
    ],
    "cefr": "B2",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "流行病；（坏事）迅速蔓延",
    "decomposition": [
      {
        "form": "epi",
        "lemma": "ἐπί（在…之上、在人群中）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "在人群中扩散开来"
      },
      {
        "form": "dem",
        "lemma": "δῆμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "民众·人口"
      },
      {
        "form": "ic",
        "lemma": "-ikos（与…有关的名词/形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "发生在人群中的现象"
      }
    ],
    "morphemeGloss": "epi-(ἐπί 在人群中、遍及) + dem-(δῆμος 民众、人口) + -ic(-ikos 与…有关的尾)：在人群中迅速扩展开来的现象 → 流行病；也可比喻坏事像传染病一样扩散",
    "mnemonic": "学校食堂的呕吐事件从一个班传到整层楼，校医在通报里写下 epidemic——人群像被点燃的纸，火势一圈圈向外扩",
    "examples": [
      {
        "en": "A sudden epidemic of food poisoning forced the school to close its dining hall for a week.",
        "zh": "一场突如其来的食物中毒流行病迫使学校把食堂关闭了一周。"
      }
    ],
    "collocations": [
      "a flu epidemic",
      "the epidemic spread quickly",
      "an outbreak becomes an epidemic"
    ],
    "synonyms": [
      "outbreak",
      "widespread infectious disease"
    ],
    "antonyms": [
      "endemic disease"
    ],
    "cognates": [
      "endemic",
      "pandemic",
      "demography",
      "demonym"
    ],
    "irregularities": [
      "root-teaching-required：epidemic 是 δῆμος「民众·人口」根 B2 名词入口——epi-(在人群中) + dem-(人群) + -ic 把“流行病”还原成“在人群中扩散的现象”，学生由此抓住 dem- = 人群，并能与 endemic（当地常驻）和 pandemic（全球扩散）形成范围对照。",
      "术语边界：epidemic 的本义是“在人群中迅速扩散的疾病”，现代英语也常用来比喻 violence / obesity / misinformation 等坏事的快速蔓延；比喻义仍保留“人群扩散”的抓手。",
      "来源注记：origin=harvest；frequencyRank 9000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'epidemic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|fr|épidémique}}, from {{m|fr|épidémie}}, from {{der|en|la-med|epidēmia}}, reanalysis of plural {{der|en|la-lat|epidēmia}}, from {{der|en|grc|ἐπιδήμιος}}, from {{m|grc|ἐπί|t=upon}} + {{m|grc|δῆμος|t=people}}. {{surf|en|epi-|t1=on|demic|t2=of the people}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/epidemic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pandemic",
    "surface": "pandemic",
    "ipa": {
      "uk": "/pænˈdɛmɪk/",
      "us": "/pænˈdɛmɪk/"
    },
    "pos": "n",
    "rootIds": [
      "dem"
    ],
    "cefr": "B2",
    "frequencyRank": 12000,
    "difficulty": 2,
    "gloss": "大流行病；全球性大疫",
    "decomposition": [
      {
        "form": "pan",
        "lemma": "πᾶν（全部、全体）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "覆盖全体民众"
      },
      {
        "form": "dem",
        "lemma": "δῆμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "民众·人口"
      },
      {
        "form": "ic",
        "lemma": "-ikos（与…有关的名词/形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "全体人群共同经历的现象"
      }
    ],
    "morphemeGloss": "pan-(πᾶν 全部) + dem-(δῆμος 全体民众) + -ic(-ikos 与…有关的尾)：波及全体民众的大规模疾病 → 大流行病；pan- 在这里不是单独的“全”根，而是与 δῆμος 组合的前缀",
    "mnemonic": "新闻主播把地图上的红点连成一整片，说“这已经不是一国的 outbreak，而是 pandemic”——全体民众同时被卷入，就是 pan + demos",
    "examples": [
      {
        "en": "The pandemic changed how millions of people worked, studied, and cared for their families.",
        "zh": "这场大流行病改变了数百万人工作、学习和照顾家人的方式。"
      }
    ],
    "collocations": [
      "a global pandemic",
      "declare a pandemic",
      "the pandemic response"
    ],
    "synonyms": [
      "global outbreak",
      "worldwide epidemic"
    ],
    "antonyms": [
      "localized outbreak"
    ],
    "cognates": [
      "endemic",
      "epidemic",
      "demography",
      "demonym"
    ],
    "irregularities": [
      "root-teaching-required：pandemic 是 δῆμος「民众·人口」根 B2 名词入口——pan-(全体) + dem-(全体民众) + -ic 把“大流行病”还原成“波及全体民众的疾病”，学生由此看到 pandemic 属于 dem 民众根，而不是另一个 pan-「全」根的独立词。",
      "术语边界：pandemic 与 epidemic 都是“流行病”，区别在范围——epidemic 强调在某人群或某地区迅速扩散，pandemic 强调跨国家、跨大陆波及全体民众；日常口语有时把两者混用，考试与医学语境应区分。",
      "来源注记：origin=harvest；frequencyRank 12000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pandemic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*peh₂-|*deh₂-}}\nFrom {{der|en|grc|πάνδημος|t=of or belonging to all the people, public}} + {{m+|en|-ic|w=1|pos=suffix forming {{glossary|adjective}}s from {{glossary|noun}}s with the sense ‘of or pertaining to’}}. {{lang|grc|πάνδημος}} is derived from {{m|grc|παν-|pos=prefix meaning ‘all, every’}} (ultimately from {{der|en|ine-pro|*peh₂-|t=to protect, shepherd}}) + {{m|grc|δῆμος|t=the common people; free citizens, sovereign people}} (ultimately from {{der|en|ine-pro|*deh₂-|t=to divide, share}}). Compare {{cog|la-lat|pandēmus|t=affecting all the people, general, public}}.<ref>{{R:OED Online|pos=adj.'' and ''n|id=136746|date=March 2005|nodot=yes}}; {{R:Lexico|pos=adj.'' and ''n}}</ref>\n\n====Adjective====\n{{en-adj}}\n\n# {{lb|en|epidemiology}} Of a [[disease#Noun|disease]]: [[epidemic#Adjective|epidemic]] over a [[wide]] [[geographical]] [[area]] and [[affect#Verb|affecting]] a [[large]] [[proportion]] of the [[population]]; also, of or pertaining to a disease of this [[nature]].\n#: {{synonyms|en|pandemial|q1=obsolete|pandemical|q2=obsolete|panepidemic}}\n#: {{antonyms|en|nonpandemic}}\n#: {{cot|en|q=humans|subepidemic#Adjective|epidemic#Adjective|hyperepidemic#Adjective|q4=nonhuman animals|enzootic#Adjective|epizootic#Adjective|panzootic#Adjective|;|q7=plants|enphytotic#Adjective|epiphytotic#Adjective|panphytotic#Adjective}}\n#: {{ux|en|The chaotic breakdown of public health as World War I dragged on is widely recognized as exacerbating the disease burden of the '''pandemic''' outbreak of influenza in 1918.}}\n#* {{quote-book|en|author=Gideon Harvey|chapter=Of the Original and Contagion of Consumptions|title=Morbus Anglicus, or A Theoretick and Practical Discourse of Consumptions, and Hypochondriack Melancholy.{{nb...|Comprizing Their Nature, Subject, Kinds, Causes, Signs, Prognosticks, and Cures. Likewise a Discourse of Spitting of Blood, Its Differences, Causes, Signs, Prognosticks, and Cure.}}|location=London|publisher=Printed for William Thackeray,{{nb...|bookseller in Duck-Lane.}}|year=[1672?]|pages=1–2|pageurl=https://archive.org/details/BIUSante_38152/page/n9/mode/1up|oclc=81325032|passage=Among diſeaſes, ſome do more generally haunt a Country, by reaſon of a certain property in the air, produced through a particular influence of the climat; and the fuming of malign ſtreams out of the earth; whence ſuch diſeaſes are termed ''Endemick'' or '''''Pandemick''''': Others, though they are general, do only rage at a certain ſeaſon of the year, and are therefore called ''Epidemick''; [...]|footer={{small|A use of the word as a synonym of {{m|en|endemic}}.}}|brackets=on}}\n#* {{quote-book|en|author=[[w:Richard Brookes|R[ichard] Brookes]]|chapter=Of Pathology|title=An Introduction to Physic and Surgery:{{nb...|Containing I. Medicinal Institutions, or Physiology, Hygieine, Pathology, Semiotice, and Therapeutice. II. A Compendious System of Anatomy. III. A General Account of Wounds, Ulcers, Tumors, Operations, and Dressings; as also, the Meditines Used in Surgery. IV. Botany, and the Materia Medica. V. Pharmacy, as well Chemical as Galenical. VI. A Dispensatory, Containing a Great Variety of the Most Efficacious Officinal Compositions, and Extemporaneous Prescriptions. Vii. A Syllabus of the Symptoms of All the Diseases Incident to the Human Body. VIII. An Index of Diseases and Their Remedies. IX. A Posologic Table, Containing the Doses of All the Simples and Compounds. X. An Explanation of the Terms of Art, Accented as They are to be Pronounced.}}|location=London|publisher=Printed for [[w:John Newbery|J[ohn] Newbery]],{{nb...|at the Bible and Sun, in St. Paul’s Church-yard.}}|year=1754|page=41|pageurl=https://books.google.com/books?id=akFWAAAAYAAJ&pg=PA41|oclc=642229646|passage=''Diſeaſes'' are likewise {{smallcaps|endemic}} and '''{{smallcaps|pandemic}}'''. [...] The '''''pandemic''''' affect the ''People in general'' at one and the ſame Time, without Regard to ''Sex'', ''Age'', ''Condition'', or ''Temperament''; ſuch as ''peſtilential Diſeaſes''.}}\n#* {{quote-book|en|author=John Treanor; Brian Murphy|chapter=Genes Involved in the Restriction of Replication of Avian Influenza A Viruses in Primates|editors=Edouard Kerstak; R. G. Marusyk; F. A. Murphy; [[w:Marc H. V. van Regenmortel|M[arc] H[ubert] V[ictor] van Regenmortel]]|title=Virus Variability, Epidemiology, and Control|series=Applied Virology Research|seriesvolume=2|location=New York, N.Y.; London|publisher=[[w:Springer Science+Business Media|Plenum Medical Book Company]]|year=1990|page=165|pageurl=https://books.google.com/books?id=8IqP-MqI36MC&pg=PA165|isbn=978-0-306-43359-7|passage=Avian–human influenza A reassortant viruses with the phenotype of restricted replication in primates would not be able to spread efficiently from human to human, and therefore viruses with these gene constellations would not be expected to give rise to '''pandemic''' human influenza viruses. This represents one possible obstacle to the emergence of new '''pandemic''' influenza A viruses in humans, namely, the presence of avian–human influenza gene constellations that restrict viral replication in primates.}}\n#* {{RQ:Atlantic|url=https://www.theatlantic.com/business/archive/2018/01/more-taxes-less-death/551519/|title=More Taxes, Less Death?|date=2018-01-25|author=Annie Lowrey|passage=The rate of obesity has tripled in lower-income countries that have adopted Western diets and lifestyles, with doctors warning that the threat of diabetes has become '''pandemic'''.|archiveurl=https://web.archive.org/web/20260318102712/https://www.theatlantic.com/business/archive/2018/01/more-taxes-less-death/551519/|archivedate=18 March 2026}}\n# {{lb|en|usually|derogatory}} [[general#Adjective|General]], [[widespread]].\n#: {{synonyms|en|common|ubiquitous|universal|Thesaurus:widespread}}\n#* {{quote-journal|en|title=Art. VI.—''On Superstitions Connected with the History and Practice of Medicine and Surgery.'' By John Joseph Pettigrew, {{...|F.R.S, F.S.A., Doctor of Philosophy of the University of Göttingen, &c. &c. &c.}} London: Churchill. [book review]|journal=[[w:Monthly Review (London)|The Monthly Review]]|location=London|publisher=G. Henderson,{{nb...|2 Old Bailey, Ludgate-Hill.}}|month=May|year=1844|volume=II (New and Improved Series)|pages=70–71|pageurl=https://books.google.com/books?id=UJIeAQAAMAAJ&pg=PA70|oclc=977712396|passage=A former age insisted upon the efficacy of scarlet curtains and red broad-cloth in small-pox—a succeeding age thinks it has proved the practice superstitious,—or they refer to it ''fancy''. Now that said ''fancy'' is an element in the constitution of man, possibly more powerful in its effects upon the cure or aggravation of disease, than all the drugs in all the chemists' laboratories in all the towns of the world. For it is universal and not partial, '''pandemic''' and not solitary.}}\n#* {{quote-book|en|author=w:Yakov Malkiel|chapter=The Transmission into Romance of Latin NŌDUS, NǓPTIAE, NǓRUS, and NǓX: Diachronic Interplay of Phonetic and Semantic Analogies|title=General Linguistics|year=1987|volume=27|issue=4|pages=239–260|newversion=republished in|title2=Diachronic Studies in Lexicology, Affixation, Phonology|series2=Edita and Inedita, 1979–1988|seriesvolume2=II|location2=Amsterdam; Philadelphia, Pa.|publisher2=w:John Benjamins Publishing Company|year2=1992|page2=207|pageurl2=https://books.google.com/books?id=icxBAAAAQBAJ&pg=PA207|isbn2=978-90-272-2072-1|passage=Allow Class[ical] Ō and Ǔ to merge into a single phoneme, namely {{IPAchar|/o/}}, [...] and the specimens under investigation will emerge as {{IPAchar|/nodo/}}, {{IPAchar|/nokʼe/}}, and {{IPAchar|/noro/}}, the last-mentioned driven by an early '''pandemic''' tendency to change into {{IPAchar|/nora/}} as, inherently, the designation of a female.}}\n\n=====Derived terms=====\n{{col|en|antipandemic|pancession|pandemicky|tridemic\n|nonpandemic\n|pandemical<ll:obsolete>\n|pandemically\n|pandemicity\n|quademic\n|tripledemic\n|twindemic\n|scamdemic\n|shamdemic\n|pandemic baby\n|xandemic\n}}\n\n=====Related terms=====\n{{col|en\n|endemic\n|epidemic\n|hyperepidemic<pos:adj>\n|nonendemic\n|nonepidemic\n|pandemia<ll:rare>\n|pandemial<ll:obsolete>\n|pandemian\n|Pandemic\n|pingdemic\n}}\n\n=====Translations=====\n{{trans-top|epidemic over a wide geographical area and affecting a large proportion of the population}}\n* Arabic: {{t+check|ar|جَائِحَة|f}}<!--it's an adjective sense translation, not noun-->\n* Azerbaijani: {{t|az|pandemik}}\n* Belarusian: {{t|be|пандэмі́чны}}\n* Bulgarian: {{t|bg|пандеми́чен}}\n* Catalan: {{t+|ca|pandèmic}}\n* Chinese:\n*: Mandarin: {{t+|cmn|瘟疫}}, {{t|cmn|大流行|tr=dàliúxíng}}\n* Czech: {{t|cs|pandemický}}\n* Danish: {{t|da|pandemisk}}\n* Finnish: {{t|fi|pandeeminen}}\n* French: {{t+|fr|pandémique}}\n* Galician: {{t+|gl|pandémico}}\n* German: {{t+|de|pandemisch}}\n* Greek: {{t+|el|πανδημικός}}\n* Hindi: {{t|hi|सर्वव्यापी महामारी|f}}\n* Hungarian: {{t+|hu|pandémia}}, {{t+|hu|világjárvány}}\n* Icelandic: {{t+|is|heimsfaraldur}}\n* Italian: {{t+|it|pandemico}}\n* Lithuanian: {{t|lt|pandeminis}}\n* Macedonian: {{t|mk|панде́мичен}}\n* Norwegian:\n*: Bokmål: {{t|nb|pandemisk}}\n*: Nynorsk: {{t|nn|pandemisk}}\n* Occitan: {{t|oc|pandemic}}\n* Persian:\n*: Iranian Persian: {{t+|fa-ira|دُنْیاگیر}}\n* Polish: {{t+|pl|pandemiczny}}\n* Portuguese:\n*: Brazilian Portuguese: {{t+|pt|pandêmico}}\n*: European Portuguese: {{t|pt|pandémico}}\n* Romanian: {{t+|ro|pandemic}}\n* Russian: {{t+|ru|пандеми́ческий|tr=pandɛmíčeskij}}\n* Sicilian: {{t|scn|pannìmicu|m}}\n* Slovak: {{t|sk|pandemický}}\n* Spanish: {{t+|es|pandémico}}\n* Swedish: {{t+|sv|pandemisk}}\n* Telugu: {{t+|te|మహామ్మారి}}\n* Thai: {{t|th|ระบาดทั่ว}}\n* Tok Pisin: {{t|tpi|pandemik}}\n* Turkish: {{t+|tr|pandemi}}, {{t|tr|dayık}}\n* Ukrainian: {{t|uk|пандемі́чний}}\n* Vietnamese: (thuộc) {{t+|vi|đại dịch}}\n* Welsh: {{t+|cy|pandemig|m}}\n* Yiddish: {{t|yi|פּאַנדעמיש}}\n{{trans-bottom}}\n\n{{trans-see|general, widespread|general|widespread}}\n\n====Noun====\n{{en-noun}}\n\n# {{lb|en|epidemiology}} A [[#Adjective|pandemic]] [[disease#Noun|disease]]; a disease that [[affect#Verb|affects]] a [[wide]] [[geographical]] [[area]] and a [[large]] [[proportion]] of the [[population]].\n#: {{synonyms|en|pandemia|Thesaurus:pandemic}}\n#: {{cot|en|q=humans|endemic#Noun|epidemic#Noun|q3=nonhuman animals|enzootic#Noun|epizootic#Noun|panzootic#Noun|;|q6=plants|enphytotic#Noun|epiphytotic#Noun}}\n#* {{quote-journal|en|author=J. A. Allen|title=Epidemics. Remarks on the Etiology and Character of Epidemics.|journal=[[w:The New England Journal of Medicine|The Boston Medical and Surgical Journal]]|location=Boston, Mass.|publisher=Printed and published by Clapp & Hull,{{nb...|184 Washington Street, Boston.}}|date=5 September 1832|volume=VII|issue=4|page=53|pageurl=https://books.google.com/books?id=5co9AQAAMAAJ&pg=PA53|oclc=191121705|passage=Those diseases which have some strong resemblance in their general characters, and attack many individuals in a large extent of country at about the same time, are commonly called ''epidemics''. If all, or about all the inhabitants of a country be similarly attacked, at or near the same time, with a particular complaint, it is more properly called a '''''pandemic'''''.}}\n#* {{quote-book|en|author=w:Charles Creighton|chapter=Influenzas and Epidemic Agues|title=A History of Epidemics in Britain|location=Cambridge, Cambridgeshire|publisher=At the [[w:Cambridge University Press|University Press]]|year=1894|volume=II (From the Extinction of Plague to the Present Time)|page=431|pageurl=https://archive.org/details/historyofepidemi02unse/page/431/mode/1up|oclc=1080919601|passage=The full and correct theory of influenza will not be reached by the great '''pandemics''' only. On the other hand some very localized epidemics may prove to be signal instances for the pathology, although they do not bear upon the source of the great historic waves of influenza.}}\n#* {{quote-journal|en|author=Jessie I. Wood|title=Three Billion Dollars a Year|editor=Alfred Stefferud|journal=The Yearbook of Agriculture 1953: Plant Diseases|series=83d [[w:United States Congress|Congress]], 1st Session, [[w:United States House of Representatives|House]] Document|seriesvolume=no. 122|location=Washington, D.C.|publisher=w:United States Department of Agriculture|year=1953|page=6|pageurl=https://books.google.com/books?id=8WNRAQAAMAAJ&pg=PA6|column=1|oclc=439699869|passage=The outbreak [of potato blight] in Ireland was part of a '''pandemic'''—that is, the disease suddenly became widespread and destructive almost simultaneously in several European countries and in the United States as well. [...] [T]he pathogen increased and became widely distributed, so that when the weather became generally and extremely favorable, as happened during the years of the '''pandemic''', it could attack rapidly and in force over a wide area at once.}}\n#* {{quote-book|en|author=w:Jackson Katz|chapter=The Sounds of Silence: Notes on the Personal Politics of Men’s Leadership in Gender-based Violence Prevention Education|editor=Nancy Lesko|title=Masculinities at School|series=Research on Men and Masculinities|seriesvolume=11|location=Thousand Oaks, Calif.; London|publisher=w:SAGE Publications|year=2000|section=part 4 (Pedagogies, Polices, and Leadership)|page=283|pageurl=https://books.google.com/books?id=L_RyAwAAQBAJ&pg=PA283|isbn=978-0-7619-1493-8|passage=The American '''pandemic''' of men's violence against women is one of the greatest tragedies of our time.}}\n#* {{quote-journal|en|author=Katie L. Burke|title=Ecological Dependency [review of ''Spillover: Animal Infections and the Next Human Pandemic'' (2012) by David Quammen]|archiveurl=https://web.archive.org/web/20161110104154/http://www.americanscientist.org/bookshelf/pub/ecological-dependency|archivedate=10 November 2016|magazine=w:American Scientist|location=New Haven, Conn.|publisher=[[w:Sigma Xi|Sigma Xi, the Scientific Research Society]]|month=January–February|year=2013|volume=101|issue=1|page=64|issn=0003-0996|oclc=891112584|passage=In his first book since the 2008 essay collection ''Natural Acts: A Sidelong View of Science and Nature'', {{w|David Quammen}} looks at the natural world from yet another angle: the search for the next human '''pandemic''', what epidemiologists call \"the next big one.\"}}\n#* {{RQ:Wired|year=2016|month=October|title=Barack Obama Talks AI, Robo Cars, and the Future of the World|quotee=Barack Obama|author=Scott Dadich|url=https://www.wired.com/2016/10/president-obama-mit-joi-ito-interview/|passage=What I spend a lot of time worrying about are things like '''pandemics'''. You can’t build walls in order to prevent the next airborne lethal flu from landing on our shores.|archiveurl=https://web.archive.org/web/20261012075542/https://www.wired.com/2016/10/president-obama-mit-joi-ito-interview/|archivedate=12 October 2026}}\n#* {{quote-web|en|author=[[w:Tedros Adhanom|Tedros Adhanom Ghebreyesus]]|title=WHO Director-General’s Opening Remarks at the Media Briefing on COVID-19|archiveurl=https://web.archive.org/web/20200311204240/https://www.who.int/dg/speeches/detail/who-director-general-s-opening-remarks-at-the-media-briefing-on-covid-19---11-march-2020|archivedate=11 March 2020|work=w:World Health Organization|date=11 March 2020|passage=WHO has been assessing this outbreak around the clock and we are deeply concerned both by the alarming levels of spread and severity, and by the alarming levels of inaction. We have therefore made the assessment that COVID-19 can be characterized as a '''pandemic'''. [...] We have never before seen a '''pandemic''' sparked by a coronavirus. This is the first '''pandemic''' caused by a coronavirus. And we have never before seen a '''pandemic''' that can be controlled, at the same time.}}\n#* {{quote-journal|en|date=2020 April 8|author=Dr David Turner|title=How railway staff were conduits and victims of a '''pandemic'''|journal=Rail|page=31|text=When the '''pandemic''' broke out, transport as a site of transmission was therefore at the forefront of medical experts' minds. And it was something they were not afraid to address publicly.}}\n#* {{quote-av\n|en\n|date=April 26, 2022\n|author=w:Anthony Fauci\n|title=Dr. Fauci on why the U.S. is ‘out of the pandemic phase’\n|archiveurl=https://web.archive.org/web/20220428000205/https://www.youtube.com/watch?v=EytCayckVtw\n|archivedate=28 April 2022\n|publisher=w:PBS NewsHour\n|time=6:12\n|text=We are certainly right now, in this country, out of the '''pandemic''' phase- namely, we don't have 900,000 new infections a day and tens and tens and tens of thousands of hospitalizations and thousands of deaths. We are at a low level right now. So if you're saying, 'are we out of the '''pandemic''' phase in this country?', we are.}}\n## {{lb|en|specifically}} The [[COVID-19]] pandemic.\n\n=====Derived terms=====\n{{col|en\n|interpandemic\n|intrapandemic\n|pandumbic\n|plandemic\n|postpandemic,post-pandemic\n|prepandemic,pre-pandemic\n}}\n\n=====Related terms=====\n{{col|en\n|hyperepidemic<pos:n>\n|interepidemic\n|infodemic\n|interepidemic\n|intraepidemic\n|panepidemic\n|postepidemic\n|preepidemic\n}}\n\n=====Translations=====\n{{trans-top|disease that affects a wide geographical area and a large proportion of the population}}\n* Afrikaans: {{t|af|pandemie}}\n* Albanian: {{t|sq|pandemi|f}}\n* Arabic: {{t+|ar|جَائِحَة|f}}\n* Armenian: {{t|hy|պանդեմիա}}, {{t|hy|համավարակ}}\n* Azerbaijani: {{t|az|pandemiya}}\n* Basque: {{t+|eu|pandemia}}\n* Belarusian: {{t|be|пандэмі́я|f}}\n* Bengali: {{t+|bn|অতিমারী|tr=otimari}}\n* Bulgarian: {{t|bg|панде́мия|f}}\n* Burmese: {{t|my|ကမ္ဘာကပ်ရောဂါ}}\n* Carpathian Rusyn: {{t|rue|пандемія|f}}\n* Catalan: {{t+|ca|pandèmia|f}}\n* Chinese:\n*: Cantonese: {{t|yue|瘟疫|tr=wan1 jik6}}\n*: Hokkien: {{t+|nan-hbl|瘟疫|tr=un-e̍k}}\n*: Mandarin: {{t+|cmn|大流行病|tr=dà liúxíngbìng}}, {{t+|cmn|瘟疫|tr=wēnyì}}\n* Czech: {{t+|cs|pandemie|f}}\n* Danish: {{t+|da|pandemi|c}}\n* Dutch: {{t+|nl|pandemie|f}}\n* Esperanto: {{t|eo|pandemio}}\n* Estonian: {{t+|et|pandeemia}}\n* Faroese: {{t|fo|heimsfarsótt|f}}\n* Finnish: {{t+|fi|pandemia}}\n* French: {{t+|fr|pandémie|f}}\n* Galician: {{t+|gl|pandemia|f}}\n* Georgian: {{t|ka|პანდემია}}\n* German: {{t+|de|Pandemie|f}}\n* Greek: {{t+|el|πανδημία|f}}\n* Hebrew: {{t|he|פַּנְדֶּמְיָה|f|tr=pandemyá}}\n* Hindi: {{t+|hi|महामारी|f}}\n* Hungarian: {{t+|hu|pandémia}}, {{t+|hu|világjárvány}}\n* Icelandic: {{t+|is|heimsfaraldur|m}}\n* Indonesian: {{t+|id|pandemi}}\n* Irish: {{t|ga|paindéim|f}}\n* Italian: {{t+|it|pandemia|f}}\n* Japanese: {{t+|ja|パンデミック|tr=pandemikku}}, {{t|ja|汎流行|tr=はんりゅうこう, hanryūkō}}\n* Kazakh: {{t|kk|індет}}, {{t|kk|пандемия}}\n* Khmer: {{t|km|ជំងឺរាតត្បាត}}\n* Korean: {{t|ko|범유행(汎流行)}}, {{t|ko|팬데믹}}\n* Kyrgyz: {{t|ky|пандемия}}\n* Ladino: {{t|lad|pandemia|f}}\n* Latvian: {{t|lv|pandēmija|f}}\n* Lithuanian: {{t|lt|pandemija|f}}\n* Macedonian: {{t|mk|панде́мија|f}}\n* Malay: {{t+|ms|pandemik}}\n* Maltese: {{t|mt|pandemija|f}}\n* Mongolian:\n*: Cyrillic: {{t|mn|пандеми}}, {{t|mn|цар тахал}}\n* Norwegian:\n*: Bokmål: {{t|nb|pandemi|m}}\n*: Nynorsk: {{t|nn|pandemi|m}}\n* Occitan: {{t|oc|pandemia|f}}\n* Persian:\n*: Iranian Persian: {{t+|fa-ira|دُنْیاگیری}}, {{t+|fa-ira|پانْدِمی}}\n* Polish: {{t+|pl|pandemia|f}}\n* Portuguese: {{t+|pt|pandemia|f}}\n* Romanian: {{t+|ro|pandemie|f}}\n* Russian: {{t+|ru|пандеми́я|f|tr=pandɛmíja}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|пандѐмија|f}}\n*: Latin: {{t+|sh|pandèmija|f}}\n* Sicilian: {{t|scn|pannimìa|f}}\n* Silesian: {{t|szl|pandymijŏ|f}}\n* Slovak: {{t+|sk|pandémia}}\n* Slovene: {{t+|sl|pandemija|f}}\n* Spanish: {{t+|es|pandemia|f}}\n* Swahili: {{t|sw|pandemia}}\n* Swedish: {{t+|sv|pandemi|c}}\n* Tagalog: {{t|tl|pandemya}}\n* Tajik: {{t|tg|пандемия}}, {{t|tg|дунёгирӣ}}\n* Tamil: {{t|ta|பெருந்தொற்று}}\n* Tatar: {{t|tt|пандемия}}\n* Thai: {{t|th|โรคระบาดทั่ว}}\n* Turkish: {{t+|tr|pandemi}}\n* Turkmen: {{t|tk|pandemiýa}}\n* Ukrainian: {{t|uk|пандемі́я|f}}, {{t|uk|панде́мія|f}}\n* Urdu: {{t|ur|عالَم گِیر وَبا|f}}, {{t|ur|عالَمی وَبا|f}}\n* Uzbek: {{t+|uz|pandemiya}}\n* Vietnamese: {{t+|vi|đại dịch}} ({{t|vi|大疫}})\n* Yiddish: {{t|yi|פּאַנדעמיע|f}}\n{{trans-bottom}}\n\n====See also====\n* {{l|en|Black Death}}\n* {{l|en|bubonic plague}}\n* {{l|en|COVID-19}} ({{l|en|coronavirus}}, {{l|en|Chinese virus}}, {{l|en|Wuhan virus}})\n* {{l|en|plague}}\n* {{l|en|Spanish flu}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/pandemic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "demography",
    "surface": "demography",
    "ipa": {
      "uk": "/dɪˈmɒɡɹəfi/",
      "us": "/dɪˈmɒɡɹəfi/"
    },
    "pos": "n",
    "rootIds": [
      "dem"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "人口统计学；人口结构研究",
    "decomposition": [
      {
        "form": "demo",
        "lemma": "δῆμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "民众·人口"
      },
      {
        "form": "graphy",
        "lemma": "-γραφία（书写、描述）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "把人口情况写下来"
      }
    ],
    "morphemeGloss": "demo-(δῆμος 民众、人口) + -graphy(-γραφία 书写、描述)：把人口的数量、结构与变化写下来 → 人口统计学、人口结构研究",
    "mnemonic": "城市规划局把出生、死亡、迁移和年龄画成一张曲线图，开会时说“先看 demography 再决定建学校”——人口被写成数据，就是 demo + graphy",
    "examples": [
      {
        "en": "The report used demography to explain why the city needed more schools and fewer factories.",
        "zh": "这份报告用人口统计学解释了为什么这座城市需要更多学校、更少工厂。"
      }
    ],
    "collocations": [
      "population demography",
      "urban demography",
      "the demography of the region"
    ],
    "synonyms": [
      "population study",
      "population statistics"
    ],
    "antonyms": [
      "anecdotal description"
    ],
    "cognates": [
      "endemic",
      "epidemic",
      "pandemic",
      "demonym"
    ],
    "irregularities": [
      "root-teaching-required：demography 是 δῆμος「民众·人口」根 C1 名词入口——demo-(人口) + -graphy(书写、描述) 把“人口统计学”还原成“把人口写下来”，学生由此抓住 dem- = 人群，并与 demonym（人群的名字）形成“统计 vs 命名”的对照。",
      "术语边界：demography 研究的是人口的出生、死亡、迁移、年龄结构等可统计特征；它不等于 sociology（社会学）或 economics（经济学），虽然三者常交叉使用数据。",
      "来源注记：origin=harvest；frequencyRank 30000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'demography'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|demo|graphy|gloss1=people|gloss2=written representation of}} (From {{der|en|grc|δῆμος||people}} and {{borrowed|en|grc|-γραφία||}}, from {{m|grc|γραφή||writing, drawing, description}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/demography",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "demonym",
    "surface": "demonym",
    "ipa": {
      "uk": "/ˈdɛmənɪm/",
      "us": "/ˈdɛmənɪm/"
    },
    "pos": "n",
    "rootIds": [
      "dem"
    ],
    "cefr": "C2",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "（某地居民的）地名衍生称呼；居民称谓",
    "decomposition": [
      {
        "form": "demo",
        "lemma": "δῆμος",
        "type": "root",
        "lang": "greek",
        "coreImage": "民众·人口"
      },
      {
        "form": "onym",
        "lemma": "-ὄνυμα（名字）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "给某一人群起的名字"
      }
    ],
    "morphemeGloss": "demo-(δῆμος 民众、某一地区的人群) + -onym(-ὄνυμα 名字)：某一地区居民群体的名称 → 地名衍生称呼、居民称谓",
    "mnemonic": "语言课上老师问“巴黎人叫什么”，学生答 Parisian，老师在黑板写下 demonym——给一群住在某地的人贴上名字，就是 demo + onym",
    "examples": [
      {
        "en": "The travel writer collected a demonym for every town she visited, from locals to nicknames.",
        "zh": "这位旅行作家收集了她到过的每个城镇的居民称谓，从正式叫法到昵称都有。"
      }
    ],
    "collocations": [
      "the demonym for London",
      "a regional demonym",
      "collect demonyms"
    ],
    "synonyms": [
      "inhabitant name",
      "place-based nickname"
    ],
    "antonyms": [
      "place name only"
    ],
    "cognates": [
      "endemic",
      "epidemic",
      "pandemic",
      "demography"
    ],
    "irregularities": [
      "root-teaching-required：demonym 是 δῆμος「民众·人口」根 C2 名词入口——demo-(某一人群) + -onym(名字) 把“居民称谓”还原成“给一群人取的名字”，学生由此抓住 dem- = 人群，并与 demography（统计人群）形成“命名 vs 统计”的对照。",
      "术语边界：demonym 是语言学与地名学术语，指“某地居民的名称”，如 Tokyoite、Cardiffian；它不是“绰号”的统称，只有当称呼由地名或居民身份衍生时才叫 demonym。",
      "来源注记：origin=harvest；frequencyRank 70000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'demonym'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|demo-|-onym<id:word/name>}}, from {{der|en|grc|δῆμος||people}} + {{m|grc|ὄνυμα||name}}.<ref>{{R:OED Online|pos=n|id=7155529824}}</ref> Possibly revived in 1997 by Paul Dickson of [[w:Merriam-Webster|Merriam-Webster]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/demonym",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dome",
    "surface": "dome",
    "ipa": {
      "uk": "/dəʊm/",
      "us": "/dəʊm/"
    },
    "pos": "n",
    "rootIds": [
      "dem-build"
    ],
    "cefr": "B1",
    "frequencyRank": 18000,
    "difficulty": 1,
    "gloss": "圆顶建筑；穹顶",
    "decomposition": [
      {
        "form": "dom",
        "lemma": "δέμω / δῶμα",
        "type": "root",
        "lang": "other",
        "coreImage": "建造·筑成的房屋"
      }
    ],
    "morphemeGloss": "dom-(英语词干，回指 δῶμα「建成的房屋」与 δέμω「建造」，经拉丁 domus 进入英语)：建成的房屋顶部 → 圆顶、穹顶",
    "mnemonic": "走进大教堂，抬头看见石头一块块向中心合拢成半球，讲解员说“这座 dome 像一只倒扣的碗”——用建造出的房屋顶部记住 dome",
    "examples": [
      {
        "en": "The ancient temple was crowned by a smooth stone dome that echoed when the choir sang.",
        "zh": "那座古代神庙顶部覆着一个光滑的石制穹顶，合唱团歌唱时回声阵阵。"
      }
    ],
    "collocations": [
      "a glass dome",
      "the dome of the cathedral",
      "under the dome"
    ],
    "synonyms": [
      "cupola",
      "vaulted roof"
    ],
    "antonyms": [
      "flat roof"
    ],
    "cognates": [
      "domain",
      "domestic",
      "domicile",
      "domiciliary"
    ],
    "irregularities": [
      "root-teaching-required：dome 是 δέμω / δῶμα「建造·筑成」根 B1 名词入口——英语词干 dom- 回指 δῶμα「建成的房屋」，经拉丁 domus 进入英语，学生由此抓住 dom- = 盖成的房子，再进 domain / domestic / domicile / domiciliary 就有共同抓手。",
      "同源链口径：δῶμα 指建成的建筑，拉丁 domus 指房屋，古法语 dome / 意大利语 duomo 进入英语 dome；本卡讲解按“δῶμα 建筑 → domus 房屋 → dome 圆顶”的认同源故事，不与 dem（δῆμος 民众）混讲。",
      "术语边界：dome 本义是圆顶建筑，也可比喻“像圆顶一样罩住的区域”，如 media dome / sports dome；本卡 gloss 取建筑本义。",
      "来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 18000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dome'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|frm|dome}}, {{m|frm|domme}} (modern {{cog|fr|dôme}}), from {{der|en|it|duomo}}, from {{der|en|la|[[domus]] ([[ecclesiae]])|lit=house (of the church)}}, a {{cal|en|grc|[[οἶκος]] [[τῆς]] [[ἐκκλησία|ἐκκλησίας]]|nocat=1|nocap=1}}. {{doublet|en|domus|duomo}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dome",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "domain",
    "surface": "domain",
    "ipa": {
      "uk": "/ˌdəʊˈmeɪ̯n/",
      "us": "/ˌdoʊ̯ˈmeɪ̯n/"
    },
    "pos": "n",
    "rootIds": [
      "dem-build"
    ],
    "cefr": "B2",
    "frequencyRank": 10000,
    "difficulty": 2,
    "gloss": "领域；领土，势力范围",
    "decomposition": [
      {
        "form": "dom",
        "lemma": "δέμω / δῶμα",
        "type": "root",
        "lang": "other",
        "coreImage": "建造·筑成的房屋及其属地"
      }
    ],
    "morphemeGloss": "dom-(英语词干，经拉丁 domus / dominium「房屋及其所有权」进入英语)：房屋与屋产所及的范围 → 领域、领土、势力范围",
    "mnemonic": "中世纪领主站在城堡塔楼上，指着城墙外的农田和村庄说“这都是我的 domain”——从房子延伸到屋产与管辖范围，就是 dom + ain",
    "examples": [
      {
        "en": "The historian explained that the castle controlled the surrounding farmland as its feudal domain.",
        "zh": "历史学家解释说，这座城堡把周围的农田作为自己的封建领地加以控制。"
      }
    ],
    "collocations": [
      "a royal domain",
      "the domain of science",
      "within someone’s domain"
    ],
    "synonyms": [
      "territory",
      "sphere of influence",
      "field"
    ],
    "antonyms": [
      "outskirts",
      "no-man’s-land"
    ],
    "cognates": [
      "dome",
      "domestic",
      "domicile",
      "domiciliary"
    ],
    "irregularities": [
      "root-teaching-required：domain 是 δέμω / δῶμα「建造·筑成」根 B2 名词入口——英语词干 dom- 经拉丁 domus / dominium 从“房屋”延伸到“屋产与管辖范围”，学生由此抓住 dom- = 建成的房屋及其属地，再进 dome / domestic / domicile / domiciliary 就有共同抓手。",
      "同源链口径：domain 的直接词源是古法语 demaine，来自拉丁 dominium「property, right of ownership」，与 domus 同属房屋—所有权链；本卡按 fallback 登记口径把它归入 δέμω / δῶμα 建造根，不与 dem（δῆμος 民众）混讲。",
      "术语边界：domain 既可指地理上的领土，也可指知识、活动或技术的抽象领域；抽象义仍保留“一个有边界、可管辖的范围”这一屋产隐喻。",
      "来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 10000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'domain'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:inh|enm:demayne<ety:bor<fro:demaine<id:domain>>>|tree=+}}\nFrom {{inh|en|enm|demayne}}, {{m|enm|demain||rule}}, from {{der|en|fro|demeine}}, {{m|fro|demaine}}, {{m|fro|demeigne}}, {{m|fro|domaine||power}}, ({{cog|fr|domaine}}), from {{der|en|la|dominium||property, right of ownership}}, from {{m|la|dominus||master, proprietor, owner}}. {{doublet|en|demesne|dominium}}, and closely related to {{m|en|dominion}} and {{m|en|domino}}. See also {{m|en|dame}}, and compare {{m|en|demain}}, {{m|en|danger}}, {{m|en|dungeon}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/domain",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "domestic",
    "surface": "domestic",
    "ipa": {
      "uk": "/dəˈmɛs.tɪk/",
      "us": "/dəˈmɛs.tɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "dem-build"
    ],
    "cefr": "B1",
    "frequencyRank": 8000,
    "difficulty": 1,
    "gloss": "家庭的；国内的",
    "decomposition": [
      {
        "form": "dom",
        "lemma": "δέμω / δῶμα",
        "type": "root",
        "lang": "other",
        "coreImage": "建造·筑成的房屋"
      },
      {
        "form": "estic",
        "lemma": "-esticus（与家有关的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "发生在房屋之内的"
      }
    ],
    "morphemeGloss": "dom-(英语词干，经拉丁 domus「房屋」进入英语) + -estic(-esticus 与家有关的形容词尾)：发生在房屋之内的 → 家庭的；由“一国之内”进一步引申为国内的",
    "mnemonic": "外交官把新闻分成两栏：一栏写 domestic flights and family dinners，另一栏写 foreign policy——屋子里的事与一国之内的事，都用 dom- 抓住",
    "examples": [
      {
        "en": "The report compared domestic violence with crime committed in public spaces across the region.",
        "zh": "这份报告把家庭暴力与该地区公共场所发生的犯罪进行了比较。"
      }
    ],
    "collocations": [
      "domestic violence",
      "domestic flights",
      "domestic policy"
    ],
    "synonyms": [
      "household",
      "internal",
      "home"
    ],
    "antonyms": [
      "foreign",
      "international"
    ],
    "cognates": [
      "dome",
      "domain",
      "domicile",
      "domiciliary"
    ],
    "irregularities": [
      "root-teaching-required：domestic 是 δέμω / δῶμα「建造·筑成」根 B1 形容词入口——dom-(房屋) + -estic(与家有关的形容词尾) 把“家庭的”还原成“发生在房屋之内的”，学生由此抓住 dom- = 房屋，并能理解“国内的”是从“一国屋内”延伸出来的。",
      "同源链口径：domestic 的词源是拉丁 domesticus，来自 domus「house, home」；本卡按 fallback 登记口径把它归入 δέμω / δῶμα 建造根，不与 dem（δῆμος 民众）混讲。",
      "术语边界：domestic 有两个常用方向——家庭/家务（domestic violence, domestic chores）与国家内部（domestic market, domestic flight）；两个义项都来自“房屋之内”的空间隐喻。",
      "来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 8000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'domestic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*dem-}}\nFrom {{uder|en|frm|domestique}}, from {{uder|en|la|domesticus}}, from {{m|la|domus||house, home}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/domestic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "domicile",
    "surface": "domicile",
    "ipa": {
      "uk": "/ˈdɒm.ɪ.saɪl/",
      "us": "/ˈdɑ.mɪ.saɪl/"
    },
    "pos": "n",
    "rootIds": [
      "dem-build"
    ],
    "cefr": "C1",
    "frequencyRank": 45000,
    "difficulty": 2,
    "gloss": "住处；正式住所",
    "decomposition": [
      {
        "form": "domicil",
        "lemma": "δέμω / δῶμα",
        "type": "root",
        "lang": "other",
        "coreImage": "建造·筑成的房屋与正式居所"
      }
    ],
    "morphemeGloss": "domicil-(英语词干，经拉丁 domicilium「dwelling」回指 domus 与 δῶμα「建成的房屋」)：一个人正式居住的房屋 → 住处、正式住所",
    "mnemonic": "办护照时表格问 permanent domicile，你必须填长期住的那套房，而不是偶尔借住的朋友家——法律意义上的“家”就是 domicile",
    "examples": [
      {
        "en": "The court asked the witness to provide proof of her legal domicile before accepting her testimony.",
        "zh": "法庭要求证人在采纳她的证词前提供其法定住所的证明。"
      }
    ],
    "collocations": [
      "permanent domicile",
      "legal domicile",
      "establish a domicile"
    ],
    "synonyms": [
      "residence",
      "dwelling place",
      "habitation"
    ],
    "antonyms": [
      "temporary lodging"
    ],
    "cognates": [
      "dome",
      "domain",
      "domestic",
      "domiciliary"
    ],
    "irregularities": [
      "root-teaching-required：domicile 是 δέμω / δῶμα「建造·筑成」根 C1 名词入口——英语词干 domicil- 经拉丁 domicilium 回指 domus 与 δῶμα「建成的房屋」，学生由此抓住“正式住所”仍是房屋根，并能与 domicile 的形容词形式 domiciliary 对照。",
      "同源链口径：domicile 的词源是拉丁 domicilium，与 domus 同源；本卡按 fallback 登记口径把它归入 δέμω / δῶμα 建造根，不与 dem（δῆμος 民众）混讲。",
      "术语边界：domicile 比 residence 更正式，常用于法律、税务与户籍语境，指一个人被认定的常住或法定住所；普通口语说 home / house 即可，不一定用 domicile。",
      "来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 45000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'domicile'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*dem-}}\n{{inh+|en|enm|domicelle}}, {{m|enm|domicylie}}, from {{der|en|frm|domicile}} and directly from {{der|en|la|domicilium}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/domicile",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "domiciliary",
    "surface": "domiciliary",
    "ipa": {
      "uk": "/ˌdɒm.ɪˈsɪl.jə.ɹi/",
      "us": "/ˌdɑ.mɪˈsɪl.jə.ɹi/"
    },
    "pos": "adj",
    "rootIds": [
      "dem-build"
    ],
    "cefr": "C1",
    "frequencyRank": 75000,
    "difficulty": 3,
    "gloss": "住处的；家庭住所内的",
    "decomposition": [
      {
        "form": "domicil",
        "lemma": "δέμω / δῶμα",
        "type": "root",
        "lang": "other",
        "coreImage": "建造·筑成的房屋与正式居所"
      },
      {
        "form": "iary",
        "lemma": "-iārius（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与住处有关的"
      }
    ],
    "morphemeGloss": "domicil-(住处、正式住所) + -iary(-iārius 与…有关的)：与住处或家庭场所有关的 → 住处的、家庭住所内的；常见于 domiciliary care（上门照护）",
    "mnemonic": "护士带着药箱敲门，不到医院也能给老人换药，病历上写着 domiciliary care——把照护搬进住处，就是 domicil + iary",
    "examples": [
      {
        "en": "Nurses visited elderly patients at home and provided domiciliary care instead of moving them to a hospital.",
        "zh": "护士上门探访老年患者，提供住处内的照护，而不是把他们转到医院。"
      }
    ],
    "collocations": [
      "domiciliary care",
      "domiciliary visit",
      "domiciliary order"
    ],
    "synonyms": [
      "home-based",
      "household-related",
      "in-home"
    ],
    "antonyms": [
      "hospital-based",
      "institutional"
    ],
    "cognates": [
      "dome",
      "domain",
      "domestic",
      "domicile"
    ],
    "irregularities": [
      "root-teaching-required：domiciliary 是 δέμω / δῶμα「建造·筑成」根 C1 形容词入口——domicil-(住处) + -iary(与…有关的) 把“住处的”还原成“与正式住所或家庭场所有关的”，学生由此抓住 domicil- = 居所，并能与名词 domicile 成对记忆。",
      "同源链口径：domiciliary 来自拉丁 domiciliārius，源自 domicilium「dwelling」；本卡按 fallback 登记口径把它归入 δέμω / δῶμα 建造根，不与 dem（δῆμος 民众）混讲。",
      "术语边界：domiciliary 主要用于法律、社会照护与行政语境，如 domiciliary care（上门照护）、domiciliary visit（住所探访）；它强调“在住处内进行”，不是泛指“国内的”，国内的应说 domestic。",
      "来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 75000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'domiciliary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|domiciliaire}}, from {{der|en|la-med|domiciliārius}}, from {{der|en|la|domicilium|t=dwelling}}.<ref>{{R:Lexico}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/domiciliary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "mountain",
    "surface": "mountain",
    "ipa": {
      "uk": "/ˈmaʊn.tɪn/",
      "us": "/ˈmaʊn.t(ə)n/"
    },
    "pos": "n",
    "rootIds": [
      "mont"
    ],
    "cefr": "A2",
    "frequencyRank": 1200,
    "difficulty": 1,
    "gloss": "山；高山",
    "decomposition": [
      {
        "form": "mountain",
        "lemma": "mons / montis",
        "type": "root",
        "lang": "other",
        "coreImage": "山峦·峰"
      }
    ],
    "morphemeGloss": "mountain-(英语词干，经古法语 montaigne < 拉丁 montānia < mōns, montem「山」)：高耸于地面的山体 → 山、高山",
    "mnemonic": "火车穿过隧道后，窗外突然竖起一座雪峰，向导说“那就是 mountain”——先记住它是一座突出地面的大山，再看 montane / montage 就不陌生",
    "examples": [
      {
        "en": "We watched the sunrise from a ridge above the valley, with the highest mountain covered in snow.",
        "zh": "我们从山谷上方的山脊看日出，最高的那座山覆盖着积雪。"
      }
    ],
    "collocations": [
      "a snowy mountain",
      "mountain range",
      "climb a mountain"
    ],
    "synonyms": [
      "peak",
      "highland"
    ],
    "antonyms": [
      "valley",
      "plain"
    ],
    "cognates": [
      "mount",
      "montane",
      "montage",
      "piedmont"
    ],
    "irregularities": [
      "root-teaching-required：mountain 是 mons / montis「山峦·峰」根 A2 名词入口——英语词干 mountain 经古法语 montaigne 回指拉丁 mōns, montem，学生由此抓住 mont- = 山，再进 mount / montane / montage / piedmont 就有共同抓手。",
      "来源与形态：origin=claude-fallback，FALLBACK_ROOTS 已登记；按 settle 先例 form 使用英语词干 mountain，lemma 回指 mons / montis，lang 用 other，不把 mountain 的古法语来源误写成池内 harvest。",
      "术语边界：mountain 指高大、明显的山体，常与 hill（小山丘）区分；本卡 gloss 取 A2 基础义“山”，不要求学生先掌握 geology 术语。",
      "词频注记：frequencyRank 1200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mountain'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*men-|id=stand out}}\nFrom {{inh|en|enm|mountayne}}, {{m|enm|mountain}}, {{m|enm|montaigne}}, from {{der|en|xno|montaigne|muntaine}}, {{m|fro|montaigne|muntaigne}}, from {{der|en|la-eme|montānia}}, a collective based on {{der|en|la|mōns|montem|t=mountain}}, from {{der|en|ine-pro|*monti}} (compare {{cog|cy|mynydd||mountain}}, {{cog|sq|mat||bank, shore}}, {{cog|ae|𐬨𐬀𐬙𐬌|t=promontory}}), from {{m|ine-pro|*men-||to project, stick out}}. Displaced native {{ncog|en|barrow}} (from {{ncog|ang|beorg}}) and {{m|en|down}} (from {{ncog|ang|dūn}}), and partially displaced non-native {{cog|ang|munt}}, from Latin {{m|la|mōns}} (whence {{cog|en|mount}}).",
      "sourceUrl": "https://en.wiktionary.org/wiki/mountain",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "mount",
    "surface": "mount",
    "ipa": {
      "uk": "/maʊnt/",
      "us": "/maʊnt/"
    },
    "pos": "n",
    "rootIds": [
      "mont"
    ],
    "cefr": "B1",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "山丘，小山；可攀登的高地",
    "decomposition": [
      {
        "form": "mount",
        "lemma": "mons / montis",
        "type": "root",
        "lang": "other",
        "coreImage": "山峦·峰"
      }
    ],
    "morphemeGloss": "mount-(英语词干，经古英语 / 拉丁 mōns「山」进入英语)：一座可供站立或攀登的山丘、高地 → 山丘、小山",
    "mnemonic": "越野赛的终点设在一座圆鼓鼓的土丘上，牌子写着 Mount Laurel——不是险峻雪峰，而是能一口气跑上去的 mount",
    "examples": [
      {
        "en": "The climbers reached the small mount before noon and planted a flag on its flat top.",
        "zh": "登山者在中午前登上了那座小山，并在平坦的山顶插上了一面旗。"
      }
    ],
    "collocations": [
      "a volcanic mount",
      "Mount Everest",
      "climb a mount"
    ],
    "synonyms": [
      "hill",
      "peak"
    ],
    "antonyms": [
      "valley"
    ],
    "cognates": [
      "mountain",
      "montane",
      "montage",
      "piedmont"
    ],
    "irregularities": [
      "root-teaching-required：mount 是 mons / montis「山峦·峰」根 B1 名词入口——英语词干 mount 回指拉丁 mōns「山」，学生由此抓住 mount- = 山头或高地，并能理解 mountain 是更大的山体、mount 是可单独攀登的山丘。",
      "来源与形态：origin=claude-fallback，FALLBACK_ROOTS 已登记；按 settle 先例 form 使用英语词干 mount，lemma 回指 mons / montis，lang 用 other。",
      "术语边界：mount 作名词比 mountain 更简短，常出现在地名或“小山、土丘”语境；它不是动词“安装、登上”的词性，本卡台账 pos=n，讲解只取名词义。",
      "词频注记：frequencyRank 6000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mount'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*men-|id=stand out}}\nFrom {{inh|en|enm|mount}}, {{m|enm|munt}}, from {{inh|en|ang|munt}}, from {{der|en|la|mōns|t=a hill, mountain}}, from a root seen also in {{m|la|ēmineō||to project, to protrude}} (English {{m|en|eminent}}). {{doublet|en|mons}}. Not related to {{m|en|mound}}.\n\n====Noun====\n{{en-noun}}\n\n# A [[hill]] or [[mountain]].\n# {{lb|en|palmistry}} Any of seven [[fleshy]] [[prominence]]s in the [[palm]] of the [[hand]], taken to represent the [[influence]]s of various [[heavenly body|heavenly bodies]].\n#: {{ux|en|the '''mount''' of Jupiter}}\n# {{lb|en|obsolete}} A [[bulwark]] for offence or defence; a [[mound]].\n#* {{RQ|en|KJV|JER|6:6|passage=⸿ For thus hath the {{smc|Lord}} of hoſtes said&nbsp;; Hew yee downe trees and ‖ caſt a '''mount''' againſt Jeruſalem&nbsp;: this is the citie to be viſited, ſhe {{small|is}} wholly oppreſſion in the midſt of her.|columns=2–1|page=823}}\n# {{lb|en|obsolete}} A [[bank]]; a [[fund]].\n# {{lb|en|heraldry}} A [[green]] [[hillock]] in the [[base]] of a [[shield]].\n#: {{coordinate terms|en|trimount|coupeaux}}\n\n=====Usage notes=====\nAs with the names of {{m|en|river|rivers}} and {{m|en|lake|lakes}}, the names of mountains are typically formed by adding the word before or after the unique term. {{m|en||Mount}} is used in situations where the word precedes the unique term: {{m|en|Mount Everest}}, {{m|en|Mount Rushmore}}, {{m|en|Mount Tai}}. Except in the misunderstood translation of foreign names (as with China's {{m|en|Mount Hua}}), the terms used with {{m|en||mount}} will therefore usually be nouns: {{m|en|Mount Olympus}} but {{m|en|Rugged Mountain}} and {{m|en|Crowfoot Mountain}}. It thus corresponds to the earlier {{m|en||the mount}} or {{m|en||mountain of ~}}.\n\n{{m|en||Mount}} is no longer used as a generic synonym for {{m|en|mountain}} except in poetry and other literary contexts. An example is the [[fossil word|fossilized]] form within the phrase ''{{w|Sermon on the Mount}}''.\n\n=====Synonyms=====\n* {{sense|palmistry}} {{l|en|mons}} {{q|obsolete}}\n\n=====Derived terms=====\n{{col|en|Boona Mount\n|Dehiwala-Mount Lavinia\n|Fitzgeralds Mount\n|Lower Mount Walker\n|marchmount\n|Marshall Mount\n|Marys Mount\n|montuous\n|Mount Abundance\n|Mount Adams\n|Mount Adrah\n|Mount Alexander\n|Mount Alford\n|Mount Alfred\n|Mount Alma\n|Mount Anketell\n|Mount Annan\n|Mount Aquila\n|Mount Archer\n|Mount Arlington\n|Mount Arthur\n|Mount Atkinson\n|Mount Austin\n|Mount Ayr\n|Mount Barker\n|Mount Barker Junction\n|Mount Barker Springs\n|Mount Barker Summit\n|Mount Barney\n|Mountbatten\n|Mount Batten\n|Mount Beauty\n|Mount Beckworth\n|Mount Benson\n|Mount Beppo\n|Mount Berryman\n|Mount Best\n|Mount Bethel\n|Mount Bindango\n|Mount Binga\n|Mount Bolton\n|Mount Borah\n|Mount Britton\n|Mount Bruno\n|Mount Bryan\n|Mount Bryan East\n|Mount Budd\n|Mount Buffalo\n|Mount Buller\n|Mount Bundey\n|Mount Bures\n|Mount Burges\n|Mount Burnett\n|Mount Burr\n|Mount Burrell\n|Mount Bute\n|Mount Byron\n|Mount Camel\n|Mount Cameron\n|Mount Carbine\n|Mount Carmel\n|Mount Caroline\n|Mount Carroll\n|Mount Catherine\n|Mount Chalmers\n|Mount Charles\n|Mount Claremont\n|Mount Clarence\n|Mount Clear\n|Mount Clemens\n|Mount Colah\n|Mount Cole\n|Mount Cole Creek\n|Mount Colliery\n|Mount Collins\n|Mount Compass\n|Mount Coolon\n|Mount Cooper\n|Mount Coot-tha\n|Mount Cotton\n|Mount Cottrell\n|Mount Crawford\n|Mount Crested Butte\n|Mount Crosby\n|Mount Currie\n|Mount Dampier\n|Mount Dandenong\n|Mount Darragh\n|Mount Darry\n|Mount Data\n|Mount David\n|Mount Debateable\n|Mount Dee\n|Mount Delaney\n|Mount Deli\n|Mount Desert\n|Mount Direction\n|Mount Dora\n|Mount Doran\n|Mount Druitt\n|Mount Drummond\n|Mount Dryden\n|Mount Duneed\n|Mount Eccle\n|Mount Edwards\n|Mount Egerton\n|Mount Eisenhower\n|Mount Elbert\n|Mount Eliza\n|Mount Elliot\n|Mount Elphinstone\n|Mount Emlyn\n|Mount Emu\n|Mount Enniskillen\n|Mount Ephraim\n|Mount Erebus\n|Mount Erin\n|Mount Etna\n|Mount Evelyn\n|Mount Everest\n|Mount Fairy\n|Mount Fern\n|Mountfield,Mount Field\n|Mount Florida\n|Mount Forbes\n|Mount Foster\n|Mount Fox\n|Mount Franklin\n|Mount Freedom\n|Mount French\n|Mount Frome\n|Mount Gambier\n|Mount Gardiner\n|Mount Garnet\n|Mount George\n|Mount Gerdine\n|Mount Gilead\n|Mount Gipps\n|Mount Glasgow\n|Mount Glorious\n|Mount Godwin-Austen\n|Mount Gould\n|Mount Gravatt\n|Mount Gravatt East\n|Mount Hallen\n|Mount Hampden\n|Mount Hampton\n|Mount Hardey\n|Mount Hardman\n|Mount Harris\n|Mount Hawthorn\n|Mount Helen\n|Mount Helena\n|Mount Hicks\n|Mount Hill\n|Mount Holland\n|Mount Holly\n|Mount Hooghly\n|Mount Hope\n|Mount Horeb\n|Mount Horner\n|Mount Howe\n|Mount Hubbard\n|Mount Hunter\n|Mount Hutton\n|Mount Ida\n|Mount Iliamna\n|Mount Irvine\n|Mount Irving\n|Mount Isa\n|Mount Isa City\n|Mount Ive\n|Mount Ivy\n|Mount Jackson\n|Mount Jagged\n|Mount Jewett\n|Mount Johns\n|Mount Joy\n|Mount Jukes\n|Mount Julian\n|Mount Keira\n|Mount Kelly\n|Mount Kelsey\n|Mount Kembla\n|Mount Kilcoy\n|Mount Kingiman\n|Mount Kisco\n|Mount Knowles\n|Mount Kuring-Gai\n|Mount Kynoch\n|Mount Lambie\n|Mount Larcom\n|Mount Laurel\n|Mount Lawless\n|Mount Lawley\n|Mount Lebanon\n|mountlet\n|Mount Lewis\n|Mount Liebig\n|Mount Light\n|Mount Lindesay\n|Mount Lindsey\n|Mount Lloyd\n|Mount Lofty\n|Mount Logan\n|Mount Lonarch\n|Mount Louisa\n|Mount Low\n|Mount Luke\n|Mount Macarthur\n|Mount Macedon\n|Mount Mackay\n|Mount Madden\n|Mount Magnet\n|Mount Magnificent\n|Mount Major\n|Mount Marcus Baker\n|Mount Maria\n|Mount Marlow\n|Mount Marrow\n|Mount Marsden\n|Mount Marsh\n|Mount Marshall\n|Mount Martha\n|Mount Martin\n|Mount Mary\n|Mount Maunganui\n|Mount McEuen\n|Mount McIntyre\n|Mount McKenzie\n|Mount Mee\n|Mount Mellum\n|Mount Melville\n|Mount Mercer\n|Mount Mitchell\n|Mount Moffatt\n|Mount Molar\n|Mount Molloy\n|Mount Morgan\n|Mount Moriac\n|Mount Moriah\n|Mount Morris\n|Mount Mort\n|Mount Mulgrave\n|Mount Mulligan\n|Mount Murchison\n|Mount Murray\n|Mount Napier\n|Mount Nasura\n|Mount Nathan\n|Mount Nebo\n|Mount Nelson\n|Mount Ney\n|Mount Observation\n|Mount of Olives\n|Mount of the Holy Cross\n|mount of Venus\n|Mount Olive\n|Mount Olivet\n|Mount Olympus\n|Mount Ommaney\n|Mount Osmond\n|Mount Ossa\n|Mount Ousley\n|Mount Palmer\n|Mount Panorama\n|Mount Pavlof\n|Mount Pelion\n|Mount Perry\n|Mount Peter\n|Mount Pleasant\n|Mount Pluto\n|Mount Poinsur\n|Mount Pritchard\n|Mount Prospect\n|Mount Rankin\n|Mount Rascal\n|Mount Remarkable\n|Mount Richmond\n|Mount Richon\n|Mount Rivers\n|Mount Riverview\n|Mount Roland\n|Mount Romance\n|Mount Rooper\n|Mount Rowan\n|Mount Royal\n|Mount Ruapehu\n|Mount Rumney\n|Mount Russell\n|Mount Sabine\n|Mount Saint Thomas\n|Mount Samson\n|Mount Schank\n|Mount Seaview\n|Mount Serle\n|Mount Seymour\n|Mount Sharp\n|Mount Sheila\n|Mount Sheridan\n|Mount Sinai\n|Mount Solon\n|Mount Sovereign\n|Mount Spurr\n|Mount Stanley\n|Mount Steadman\n|Mount Stephen\n|Mount Sterling\n|Mount St. Helens\n|Mount Stirling\n|Mount St John\n|Mount Stuart\n|Mount Sturt\n|Mount Sunapee\n|Mount Surprise\n|Mount Surround\n|Mount Sustina\n|Mount Sylvia\n|Mount Tabor\n|Mount Tarampa\n|Mount Tarcoola\n|Mount Tassie\n|Mount Taylor\n|Mount Templeton\n|Mount Tenandra\n|Mount Thorley\n|Mount Tom\n|Mount Tomah\n|Mount Toolebewong\n|Mount Torbert\n|Mount Torrens\n|Mount Tully\n|Mount Tyson\n|Mount Union\n|Mount Urah\n|Mount Vernon\n|Mount Victoria\n|Mount View\n|Mount Vincent\n|Mount Walker\n|Mount Walker West\n|Mount Wallace\n|Mount Warning\n|Mount Warren Park\n|Mount Warrigal\n|Mount Washington\n|Mount Waverley\n|Mount Wedge\n|Mount Wells\n|Mount Werong\n|Mount White\n|Mount Whitestone\n|Mount Whitney\n|Mount William\n|Mount Willoughby\n|Mount Wilson\n|Mount Wrangell\n|Mount Wyatt\n|Mount Zeil\n|Mount Zion\n|Mt.<ll:abbreviation>\n|Rocky Mount\n|Rosemount\n|seamount\n|South Mount Cameron\n|Stewarts Mount\n|St Michael's Mount\n|Tannas Mount\n|trimount\n|Upper Mount Gravatt\n|Westmount\n\n}}\n\n=====Translations=====\n{{trans-top-see|mountain}}\n* Spanish: {{t+|es|monte|m}}, {{t+|es|peñón|m}} {{q|rocky}}\n{{trans-bottom}}\n\n{{trans-top|palmistry: prominence}}\n* Finnish: {{t+|fi|kukkula}}\n* French: {{t+|fr|éminence|f}}\n* German: {{t+|de|Auffälligkeit|f}}, {{t|de|erhöhte Stelle|f}}\n* Hungarian: {{t+|hu|domb}}\n{{trans-bottom}}\n\n====See also====\n* {{l|en|mont}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/mount",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "montane",
    "surface": "montane",
    "ipa": {
      "uk": "/ˈmɒnteɪn/",
      "us": "/mɑnˈteɪn/"
    },
    "pos": "adj",
    "rootIds": [
      "mont"
    ],
    "cefr": "C1",
    "frequencyRank": 65000,
    "difficulty": 2,
    "gloss": "山地的；生长于山地的",
    "decomposition": [
      {
        "form": "mont",
        "lemma": "mons / montis",
        "type": "root",
        "lang": "other",
        "coreImage": "山峦·峰"
      },
      {
        "form": "ane",
        "lemma": "-ānus（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "属于山地环境的"
      }
    ],
    "morphemeGloss": "mont-(山) + -ane(-ānus 与…有关的形容词尾)：属于山地环境的 → 山地的；常用来描述山地森林、气候或物种",
    "mnemonic": "生态课上老师指着树线以上的冷杉说“这是 montane forest”——不是山的名字，而是“山地环境里的”那片森林",
    "examples": [
      {
        "en": "The park protects rare birds that live only in montane forests near the tree line.",
        "zh": "这座公园保护着只生活在林线附近山地森林里的珍稀鸟类。"
      }
    ],
    "collocations": [
      "montane forest",
      "montane climate",
      "montane species"
    ],
    "synonyms": [
      "mountainous",
      "high-altitude"
    ],
    "antonyms": [
      "lowland",
      "coastal"
    ],
    "cognates": [
      "mountain",
      "mount",
      "montage",
      "piedmont"
    ],
    "irregularities": [
      "root-teaching-required：montane 是 mons / montis「山峦·峰」根 C1 形容词入口——mont-(山) + -ane(与…有关的) 把“山地的”还原成“属于山地环境的”，学生由此抓住 mont- = 山，并能与名词 mountain、mount 形成词性与语域对照。",
      "术语边界：montane 是生态学、地理学与植物学常用形容词，强调“山地环境中的”，常修饰 forest / species / climate；它不等于 mountainous（多山的），后者更口语化，描述地形起伏。",
      "来源注记：origin=harvest；frequencyRank 65000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'montane'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*men-|id=stand out}}\nThe {{glossary|adjective}} is derived from {{der|en|la|montānus|t=of or pertaining to a mountain}}. Synchronically, it can be seen to have the suffix {{m+|en|-ane|w=1}} (variant of {{m|en|-an|pos=suffix meaning ‘of or pertaining to’ forming adjectives}}).<ref>{{R:OED Online|pos=adj|id=121775|date=December 2002|nodot=1}}; {{R:Lexico|pos=adj}}</ref> ''Montānus'' is derived from {{m|la|mōns|t=mount, mountain}} (from {{der|en|ine-pro|*men-|t=to stand out, to tower}}) + {{m|la|-ānus|pos=suffix meaning ‘of or pertaining to’}}.\n\nThe {{glossary|noun}} is probably derived from the adjective.",
      "sourceUrl": "https://en.wiktionary.org/wiki/montane",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "montage",
    "surface": "montage",
    "ipa": {
      "uk": "/mɒnˈtɑːʒ/",
      "us": "/mɑnˈtɑʒ/"
    },
    "pos": "n",
    "rootIds": [
      "mont"
    ],
    "cefr": "C1",
    "frequencyRank": 35000,
    "difficulty": 2,
    "gloss": "蒙太奇；剪辑组合的画面序列",
    "decomposition": [
      {
        "form": "mont",
        "lemma": "mons / montis",
        "type": "root",
        "lang": "other",
        "coreImage": "山峦·峰，亦指“装配、登上”的动作基础"
      },
      {
        "form": "age",
        "lemma": "-āge（行为或结果名词尾）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "把片段装配起来的结果"
      }
    ],
    "morphemeGloss": "mont-(与“登高、装配、组合”有关的词干，归 mons / montis 山根) + -age(-āge 行为、结果名词尾)：把不同片段装配在一起的结果 → 蒙太奇、剪辑组合的画面序列",
    "mnemonic": "短片开头三十秒闪过地铁、早餐摊、校门和钟楼，剪辑师说“这段 montage 要让城市自己说话”——把画面一块块拼装起来，就是 mont + age",
    "examples": [
      {
        "en": "The director opened the film with a rapid montage of train stations, street markets, and crowded platforms.",
        "zh": "导演用一组快速蒙太奇开场，画面掠过火车站、街市和拥挤的站台。"
      }
    ],
    "collocations": [
      "a photo montage",
      "a montage of memories",
      "an opening montage"
    ],
    "synonyms": [
      "collage",
      "sequence of clips"
    ],
    "antonyms": [
      "continuous shot"
    ],
    "cognates": [
      "mountain",
      "mount",
      "montane",
      "piedmont"
    ],
    "irregularities": [
      "root-teaching-required：montage 是 mons / montis「山峦·峰」根 C1 名词入口——mont- 与“装配、登上”的动作链相关，-age 表示行为或结果，学生由此抓住 mont- 不只出现在 mountain，还能构成“把片段装配起来”的艺术术语。",
      "词源口径：cache 原文给出 montage 借自法语 montage，意为 assembly, set-up；本卡按台账把 montage 归入 mont 根，讲解时把“装配、组合”作为 mont- 的动作延伸，不把它误写成 dem 或 phos 词。",
      "术语边界：montage 指把不同图像、镜头或声音拼接成一个新序列，既可用于电影，也可用于照片拼贴或文字拼贴；它强调“组合后的整体效果”，不是单张图片。",
      "来源注记：origin=harvest；frequencyRank 35000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'montage'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n[[File:I.K. Bonset 001.jpg|thumb|I. K. Bonset [pseudonym; {{w|Theo van Doesburg}}], ''La matière denaturalisée. Destruction 2.'' (''Denatured Matter. Destruction 2.''; {{circa2|1923|short=yes}}), from the collection of the {{w|Fries Museum}} in [[Leeuwarden]], [[Friesland]], [[Netherlands]]. The work is a [[collage]], a type of montage.]]\n{{dercat|en|fro|la-vul|la|ine-pro}}\n{{ubor|en|fr|montage|t=assembly, set-up}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/montage",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "piedmont",
    "surface": "piedmont",
    "ipa": {
      "uk": "/ˈpiːdmɒnt/",
      "us": "/ˈpiːdmɒnt/"
    },
    "pos": "n",
    "rootIds": [
      "mont"
    ],
    "cefr": "C1",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "山麓；山脚平原",
    "decomposition": [
      {
        "form": "pied",
        "lemma": "pied（脚）",
        "type": "prefix",
        "lang": "french",
        "coreImage": "山的脚下"
      },
      {
        "form": "mont",
        "lemma": "mons / montis",
        "type": "root",
        "lang": "other",
        "coreImage": "山峦·峰"
      }
    ],
    "morphemeGloss": "pied-(脚) + mont-(山)：山脚下的地方 → 山麓、山脚平原；意大利语 piemonte 字面就是 foot of a mountain",
    "mnemonic": "地图上高山与河流之间有一条宽阔的冲积带，地理老师说“这里是 piedmont，山脚伸出来的平原”——山脚下的土地就是 pied + mont",
    "examples": [
      {
        "en": "The vineyards stretched across the gentle piedmont slopes between the high range and the river plain.",
        "zh": "葡萄园绵延在高山与河流平原之间平缓的山麓坡地上。"
      }
    ],
    "collocations": [
      "piedmont region",
      "piedmont plateau",
      "the piedmont slopes"
    ],
    "synonyms": [
      "foothill area",
      "mountain foot"
    ],
    "antonyms": [
      "summit",
      "high peak"
    ],
    "cognates": [
      "mountain",
      "mount",
      "montane",
      "montage"
    ],
    "irregularities": [
      "root-teaching-required：piedmont 是 mons / montis「山峦·峰」根 C1 名词入口——pied-(脚) + mont-(山) 把“山麓”还原成“山脚下的地方”，学生由此抓住 mont- = 山，并能用 pied- 的“脚”义快速拆解这个地名式术语。",
      "术语边界：piedmont 可指一般的“山麓、山脚平原”，也可作为地名 Piedmont（皮埃蒙特）出现；本卡 gloss 取地理义，地名义通过字面 foot of a mountain 记忆。",
      "来源注记：origin=harvest；frequencyRank 70000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'piedmont'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{m|en|Piedmont}}, ultimately from {{uder|en|it|piemonte||foot of a mountain}}; cognate with {{cog|fr|piémont}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/piedmont",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "phosphorus",
    "surface": "phosphorus",
    "ipa": {
      "uk": "/ˈfɒs.fə.ɹəs/",
      "us": "/ˈfɒs.fɹəs/"
    },
    "pos": "n",
    "rootIds": [
      "phos"
    ],
    "cefr": "C1",
    "frequencyRank": 40000,
    "difficulty": 2,
    "gloss": "磷；磷元素",
    "decomposition": [
      {
        "form": "phosphor",
        "lemma": "φῶς / φωτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "光·照亮"
      },
      {
        "form": "us",
        "lemma": "-us（拉丁名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "带光的化学物质"
      }
    ],
    "morphemeGloss": "phosphor-(φῶς 光、φέρω 携带，字面“带光者”) + -us(拉丁名词尾)：一种能在特定条件下发光的化学元素 → 磷、磷元素",
    "mnemonic": "化学老师把一小块白色固体放进暗室，它表面慢慢泛出冷光，标签上写着 phosphorus——“带光的元素”就是磷",
    "examples": [
      {
        "en": "The chemistry teacher warned students that white phosphorus can ignite if it is left exposed to moist air.",
        "zh": "化学老师提醒学生，白磷如果暴露在潮湿空气中可能会自燃。"
      }
    ],
    "collocations": [
      "white phosphorus",
      "phosphate and phosphorus",
      "phosphorus cycle"
    ],
    "synonyms": [
      "the element P"
    ],
    "antonyms": [
      "non-luminous compound"
    ],
    "cognates": [
      "phosphor",
      "photon",
      "photosynthesis",
      "phosphorescent"
    ],
    "irregularities": [
      "root-teaching-required：phosphorus 是 φῶς / φωτός「光·照亮」根 C1 名词入口——phosphor-(带光者) + -us(拉丁名词尾) 把“磷”还原成“带光的化学物质”，学生由此抓住 phosphor- = 光，并能理解 phosphorescent（发磷光的）为什么也来自同一条光根。",
      "术语边界：phosphorus 是化学元素名称，符号 P，不要与 phosphate（磷酸盐）混淆；phosphorus 本身不等于“磷光”，但其化合物可表现出发光性质。",
      "来源注记：origin=harvest；frequencyRank 40000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phosphorus'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|la:phōsphorus|tree=1}}\nBorrowed from {{bor|en|la|phōsphorus}}, from {{der|en|grc|φωσφόρος|t=the bearer of light}}, from {{m|grc|φῶς|t=light}} + {{m|grc|φέρω|t=to bear, carry}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/phosphorus",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "phosphor",
    "surface": "phosphor",
    "ipa": {
      "uk": "/ˈfɒsfə/",
      "us": "/ˈfɑsfɚ/"
    },
    "pos": "n",
    "rootIds": [
      "phos"
    ],
    "cefr": "C2",
    "frequencyRank": 65000,
    "difficulty": 3,
    "gloss": "磷光体；荧光粉",
    "decomposition": [
      {
        "form": "phosphor",
        "lemma": "φῶς / φωτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "光·照亮"
      }
    ],
    "morphemeGloss": "phosphor-(φῶς 光、带光者)：受到激发后能发光的材料 → 磷光体、荧光粉",
    "mnemonic": "旧式电视机屏幕之所以会亮，是因为玻璃内侧涂了一层 phosphor——电子打上去，粉末把电变成可见光",
    "examples": [
      {
        "en": "The old television screen glowed because a thin phosphor coating converted electrons into visible light.",
        "zh": "老式电视机屏幕会发光，是因为一层薄薄的荧光粉把电子转换成了可见光。"
      }
    ],
    "collocations": [
      "a phosphor coating",
      "green phosphor",
      "phosphor screen"
    ],
    "synonyms": [
      "fluorescent powder",
      "luminescent material"
    ],
    "antonyms": [
      "non-luminescent coating"
    ],
    "cognates": [
      "phosphorus",
      "photon",
      "photosynthesis",
      "phosphorescent"
    ],
    "irregularities": [
      "root-teaching-required：phosphor 是 φῶς / φωτός「光·照亮」根 C2 名词入口——phosphor- 直接回指“带光者”，学生由此抓住“发光材料”的共同抓手，并能与 phosphorus（磷元素）、phosphorescent（发磷光的）串成一条材料—现象链。",
      "术语边界：phosphor 指能被激发而发光的固体材料，常见于显示屏、夜光涂层和荧光灯；它与 phosphorus（化学元素磷）不同，前者是材料，后者是元素。",
      "来源注记：origin=harvest；frequencyRank 65000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phosphor'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la-med|-}} {{m|la|phosphorus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/phosphor",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "photon",
    "surface": "photon",
    "ipa": {
      "uk": "/ˈfəʊtɒn/",
      "us": "/ˈfəʊtɒn/"
    },
    "pos": "n",
    "rootIds": [
      "phos"
    ],
    "cefr": "C1",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "光子；光的量子",
    "decomposition": [
      {
        "form": "phot",
        "lemma": "φῶς / φωτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "光·照亮"
      },
      {
        "form": "on",
        "lemma": "-on（粒子或量子名词尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "光被切成的一小份"
      }
    ],
    "morphemeGloss": "phot-(φῶς 光) + -on(粒子名词尾)：光的最小能量单位 → 光子；强调光可以被看成一份一份传播的量子",
    "mnemonic": "激光笔射出的不是连续的水柱，而像一串一颗颗飞出去的小珠子，物理老师说“每一颗就是一个 photon”",
    "examples": [
      {
        "en": "Each flash of the laser released a stream of photons that traveled at the speed of light.",
        "zh": "激光的每一次闪光都释放出一串以光速传播的光子。"
      }
    ],
    "collocations": [
      "a photon detector",
      "photon energy",
      "emit photons"
    ],
    "synonyms": [
      "light quantum"
    ],
    "antonyms": [
      "classical wave only"
    ],
    "cognates": [
      "phosphorus",
      "phosphor",
      "photosynthesis",
      "phosphorescent"
    ],
    "irregularities": [
      "root-teaching-required：photon 是 φῶς / φωτός「光·照亮」根 C1 名词入口——phot-(光) + -on(粒子尾) 把“光子”还原成“光的一小份”，学生由此抓住 phot- = 光，并能与 photosynthesis（利用光合成）形成“光的粒子 vs 光的用途”对照。",
      "术语边界：photon 是物理学概念，指电磁辐射的能量量子；日常说 light 时不需要区分光子，但在量子物理、光学工程语境中 photon 是精确术语。",
      "来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 30000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'photon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{affix|en|photo-|-on}}. {{coin|en|Leonard Troland|nobycat=1|nat=American|occ=physicist|in=1916}} as a unit of light hitting the retina, and later popularized in a more modern sense by {{w|Gilbert N. Lewis}}, with the term gaining acceptance in the physics community by the late 1920s.",
      "sourceUrl": "https://en.wiktionary.org/wiki/photon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "photosynthesis",
    "surface": "photosynthesis",
    "ipa": {
      "uk": "/ˌfəʊ.təʊˈsɪn.θə.sɪs/",
      "us": "/ˌfoʊ.toʊˈsɪn.θə.sɪs/"
    },
    "pos": "n",
    "rootIds": [
      "phos"
    ],
    "cefr": "B2",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "光合作用",
    "decomposition": [
      {
        "form": "phot",
        "lemma": "φῶς / φωτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "光·照亮"
      },
      {
        "form": "synthesis",
        "lemma": "σύνθεσις（合成、组合）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "把简单物质组合成有机物"
      }
    ],
    "morphemeGloss": "phot-(φῶς 光) + -synthesis(σύνθεσις 合成、组合)：利用光把简单物质合成为有机物 → 光合作用",
    "mnemonic": "生物老师把绿叶放在透明箱里，灯光一开，气泡开始上升——叶子借光把水和二氧化碳“做饭”，这就是 photosynthesis",
    "examples": [
      {
        "en": "In the greenhouse experiment, the leaves produced sugar only when light was available for photosynthesis.",
        "zh": "在温室实验中，只有在有光可供光合作用时，叶子才会产生糖分。"
      }
    ],
    "collocations": [
      "carry out photosynthesis",
      "the process of photosynthesis",
      "rate of photosynthesis"
    ],
    "synonyms": [
      "light-driven synthesis"
    ],
    "antonyms": [
      "respiration"
    ],
    "cognates": [
      "phosphorus",
      "phosphor",
      "photon",
      "phosphorescent"
    ],
    "irregularities": [
      "root-teaching-required：photosynthesis 是 φῶς / φωτός「光·照亮」根 B2 名词入口——phot-(光) + synthesis(合成) 把“光合作用”还原成“用光进行合成”，学生由此抓住 phot- = 光，并能理解它为什么属于光根而不是化学里的普通 synthesis。",
      "术语边界：photosynthesis 是植物、藻类和某些细菌把光能转化为化学能的过程，产物通常包括糖类和氧气；它与 cellular respiration（细胞呼吸）方向相反，常成对讲解。",
      "来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 25000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'photosynthesis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|photo-|synthesis|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/photosynthesis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "phosphorescent",
    "surface": "phosphorescent",
    "ipa": {
      "uk": "/ˌfɑs.fɔɹ.ˈɛ.sənt/",
      "us": "/ˌfɑs.fɔɹ.ˈɛ.sənt/"
    },
    "pos": "adj",
    "rootIds": [
      "phos"
    ],
    "cefr": "C1",
    "frequencyRank": 70000,
    "difficulty": 2,
    "gloss": "发磷光的；能在黑暗中持续发光的",
    "decomposition": [
      {
        "form": "phosphoresc",
        "lemma": "φῶς / φωτός",
        "type": "root",
        "lang": "greek",
        "coreImage": "光·照亮"
      },
      {
        "form": "ent",
        "lemma": "-ent（形容词尾）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "具有发光性质的"
      }
    ],
    "morphemeGloss": "phosphoresc-(φῶς 光、磷光现象的词干) + -ent(形容词尾)：具有在黑暗中持续发光性质的 → 发磷光的",
    "mnemonic": "露营时手电筒关掉后，帐篷拉链上的绿色条纹还亮了好几分钟，向导说“那是 phosphorescent tape”——关灯后仍发光，就是这个形容词",
    "examples": [
      {
        "en": "After the flashlight was switched off, the safety tape remained visible because it was phosphorescent.",
        "zh": "手电筒关掉后，安全胶带仍然可见，因为它会发磷光。"
      }
    ],
    "collocations": [
      "phosphorescent paint",
      "a phosphorescent glow",
      "phosphorescent material"
    ],
    "synonyms": [
      "glow-in-the-dark",
      "luminescent"
    ],
    "antonyms": [
      "non-luminescent",
      "reflective only"
    ],
    "cognates": [
      "phosphorus",
      "phosphor",
      "photon",
      "photosynthesis"
    ],
    "irregularities": [
      "root-teaching-required：phosphorescent 是 φῶς / φωτός「光·照亮」根 C1 形容词入口——phosphoresc-(发光、磷光) + -ent(形容词尾) 把“发磷光的”还原成“具有持续发光性质的”，学生由此抓住光根，并能与名词 phosphorescence 的词干和 phosphorus 的材料义建立联系。",
      "术语边界：phosphorescent 与 fluorescent 不同——phosphorescent 能在激发停止后继续发光一段时间，fluorescent 通常在激发停止后很快熄灭；两者都属于 luminescence，但持续性不同。",
      "来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 70000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phosphorescent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{af|en|phosphorus|-escent}}.<br>\nIt's interesting to note that phosphorus is not phosphorescent. Some phosphoric mixtures can be [[luminescent]] through chemical reactions, but none exhibit literal [[phosphorescence]].<ref>John Emsley, ''The Shocking History of Phosphorus'', {{ISBN|0-330-39005-8}}.</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/phosphorescent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hydrogen",
    "surface": "hydrogen",
    "ipa": {
      "uk": "/ˈhaɪdɹəd͡ʒ(ə)n/",
      "us": "/ˈhɑɪdɹəd͡ʒ(ə)n/"
    },
    "pos": "n",
    "rootIds": [
      "hydr"
    ],
    "cefr": "B1",
    "frequencyRank": 12000,
    "difficulty": 1,
    "gloss": "氢；氢气",
    "decomposition": [
      {
        "form": "hydr",
        "lemma": "ὕδωρ / ὕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "水·洪流"
      },
      {
        "form": "gen",
        "lemma": "-gène（生成…者）",
        "type": "suffix",
        "lang": "french",
        "coreImage": "能够生成水的元素"
      }
    ],
    "morphemeGloss": "hydr-(ὕδωρ 水) + -gen(-gène 生成…者)：氧化时能生成水的元素 → 氢；名字本身就说明它与水的关系",
    "mnemonic": "老师把氢气灌进气球，气球立刻向上飞——这种最轻的气体，燃烧后会变成水，所以叫 hydrogen",
    "examples": [
      {
        "en": "The balloon rose quickly because it was filled with a gas lighter than air, namely hydrogen.",
        "zh": "气球迅速升空，因为它充入了一种比空气轻的气体，也就是氢气。"
      }
    ],
    "collocations": [
      "hydrogen fuel",
      "hydrogen atom",
      "produce hydrogen"
    ],
    "synonyms": [
      "H",
      "hydrogen gas"
    ],
    "antonyms": [
      "oxygen"
    ],
    "cognates": [
      "hydraulic",
      "dehydrate",
      "hydrate",
      "hydrophobia"
    ],
    "irregularities": [
      "root-teaching-required：hydrogen 是 ὕδωρ / ὕδρα「水·洪流」根 B1 名词入口——hydr-(水) + -gen(生成…者) 把“氢”还原成“生成水的元素”，学生由此抓住 hydr- = 水，并能理解为什么这个看似与水无关的化学词属于水根。",
      "术语边界：hydrogen 既是元素名称，也可指氢气；在能源语境中 hydrogen fuel 指氢燃料，注意它与 water vapor（水蒸气）不是同一概念。",
      "来源注记：origin=harvest；frequencyRank 12000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydrogen'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|fr:hydrogène|tree=1}}\nBorrowed from {{bor|en|fr|hydrogène|t=hydrogen}}, {{lg|coined}} by the French chemists {{w|Louis-Bernard Guyton de Morveau}} (1737–1816) and {{w|Antoine Lavoisier}} (1743–1794) from {{m|fr|hydro-|pos={{lg|prefix}} meaning ‘water’}} + {{m|fr|-gène|pos={{lg|suffix}} denoting a producer of something}},<ref>Compare {{R:OED Online|pos=n|id=1557804719|date=September 2024|nodot=1}}; {{R:Lexico|pos=n}}</ref> from the fact that water is produced as a compound when hydrogen is oxidized.\n\n* The prefix {{m|fr||hydro-}} is borrowed from {{der|en|grc|ῠ̔δρο-}}, from {{m|grc|ῡ̆̔́δωρ|t=water}}, ultimately from {{der|en|ine-pro|*wed-|t=water}}.\n* The suffix {{m|fr||-gène}} is borrowed from {{der|en|grc|-γενής|pos=suffix meaning ‘born in a certain condition or place’}}, from {{m|grc|γένος|t=descendant, offspring; race; etc.}} (ultimately from {{der|en|ine-pro|*ǵenh₁-|t=to beget, produce; to give birth}}) + {{m|grc|-ης|pos=suffix forming some third-{{lg|declension}} {{lg|adjective}}s}}.\n\n{{surf|en|hydro-|pos1=prefix meaning ‘water’|id1=water|-gen|pos2=suffix denoting a producer of something}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hydrogen",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hydraulic",
    "surface": "hydraulic",
    "ipa": {
      "uk": "/haɪˈdɹɒlɪk/",
      "us": "/haɪˈdɹɔːlɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "hydr"
    ],
    "cefr": "B2",
    "frequencyRank": 30000,
    "difficulty": 2,
    "gloss": "液压的；水力的",
    "decomposition": [
      {
        "form": "hydr",
        "lemma": "ὕδωρ / ὕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "水·洪流"
      },
      {
        "form": "aulic",
        "lemma": "-aulikos（与管或演奏有关的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "用水管传递力量的装置"
      }
    ],
    "morphemeGloss": "hydr-(ὕδωρ 水) + -aulic(-aulikos 与管、演奏有关)：用水或液体在管道中传递力量的 → 液压的、水力的",
    "mnemonic": "汽车维修间里，技师踩一下踏板，千斤顶就靠油液把车顶起——那台机器叫 hydraulic lift，液体像水一样在管子里推动力量",
    "examples": [
      {
        "en": "The engineer used a hydraulic lift to raise the bus so the mechanic could inspect its wheels.",
        "zh": "工程师用液压升降机把公共汽车抬起，以便机械师检查车轮。"
      }
    ],
    "collocations": [
      "hydraulic system",
      "hydraulic pressure",
      "hydraulic brake"
    ],
    "synonyms": [
      "fluid-powered",
      "water-pressure-driven"
    ],
    "antonyms": [
      "manual",
      "pneumatic"
    ],
    "cognates": [
      "hydrogen",
      "dehydrate",
      "hydrate",
      "hydrophobia"
    ],
    "irregularities": [
      "root-teaching-required：hydraulic 是 ὕδωρ / ὕδρα「水·洪流」根 B2 形容词入口——hydr-(水) + -aulic(与管、演奏有关) 把“液压的”还原成“用水管传递力量的”，学生由此抓住 hydr- = 水，并能理解 hydraulic 不是“氢的”，而是与液体传力有关。",
      "术语边界：hydraulic 现代常指“液压的”，即用油或水等液体传递压力；历史来源与“水管风琴”有关，但教学只需抓住“液体在管中传力”的机械场景。",
      "来源注记：origin=harvest；frequencyRank 30000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydraulic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*wed-}}<!--component 2 is {{word|en|ine|h₂ewlós}}-->\n{{ety|en|:bor|fr:hydraulique}}\nFrom {{bor|en|fr|hydraulique}}, from {{der|en|la|hydraulicus}}, from {{der|en|grc|ὑδραυλικός||of a water organ}}, from {{m|grc|ὕδραυλις||water organ}}, from {{af|grc|ὕδωρ|gloss1=water|αὐλός|gloss2=pipe|nocat=1}}.<ref>{{R:Etymonline}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/hydraulic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dehydrate",
    "surface": "dehydrate",
    "ipa": {
      "uk": "/diːhaɪˈdɹeɪt/",
      "us": "/ˌdihaɪˈdɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "hydr"
    ],
    "cefr": "B2",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "使脱水；（食物）脱水",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-（去掉、除去）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把水拿走"
      },
      {
        "form": "hydr",
        "lemma": "ὕδωρ / ὕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "水·洪流"
      },
      {
        "form": "ate",
        "lemma": "-ate（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "完成去掉水的动作"
      }
    ],
    "morphemeGloss": "de-(去掉) + hydr-(水) + -ate(动词尾)：把水去掉 → 使脱水；用于食物时指去除水分以便保存",
    "mnemonic": "远足包里的苹果片又薄又脆，包装写着 dehydrated fruit——原本多汁的水果被“去水”后能放很久，就是 dehydrate",
    "examples": [
      {
        "en": "The dried soup mix was designed to dehydrate quickly so hikers could carry it without extra weight.",
        "zh": "这种干汤料被设计成能快速脱水，这样徒步者携带时就不用增加额外重量。"
      }
    ],
    "collocations": [
      "dehydrated food",
      "become dehydrated",
      "dehydrate the sample"
    ],
    "synonyms": [
      "dry out",
      "remove water from"
    ],
    "antonyms": [
      "hydrate",
      "moisten"
    ],
    "cognates": [
      "hydrogen",
      "hydraulic",
      "hydrate",
      "hydrophobia"
    ],
    "irregularities": [
      "root-teaching-required：dehydrate 是 ὕδωρ / ὕδρα「水·洪流」根 B2 动词入口——de-(去掉) + hydr-(水) + -ate(动词尾) 把“脱水”还原成“把水去掉”，学生由此抓住 hydr- = 水，并能与反向动作 hydrate 成对记忆。",
      "术语边界：dehydrate 既可指“使身体或物体失去水分”，也可指“对食物进行脱水加工”；医学语境常用 become dehydrated 表示身体缺水，食品语境常用 dehydrated fruit / vegetables。",
      "来源注记：origin=harvest；frequencyRank 25000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dehydrate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|de-|hydrate|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/dehydrate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hydrate",
    "surface": "hydrate",
    "ipa": {
      "uk": "/haɪˈdɹeɪt/",
      "us": "/haɪˈdɹeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "hydr"
    ],
    "cefr": "C1",
    "frequencyRank": 28000,
    "difficulty": 2,
    "gloss": "补水；使与水结合",
    "decomposition": [
      {
        "form": "hydr",
        "lemma": "ὕδωρ / ὕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "水·洪流"
      },
      {
        "form": "ate",
        "lemma": "-ate（动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "加水或与水结合的动作"
      }
    ],
    "morphemeGloss": "hydr-(水) + -ate(动词尾)：加水、补水，或让物质与水结合 → 补水；使水合",
    "mnemonic": "跑完十公里后，教练递来一瓶电解质饮料说“现在要 hydrate”——把失去的水补回去，就是 hydr + ate",
    "examples": [
      {
        "en": "Before the long run, the coach told every athlete to hydrate well and bring a bottle of water.",
        "zh": "长跑开始前，教练告诉每位运动员要好好补水，并带一瓶水。"
      }
    ],
    "collocations": [
      "hydrate the body",
      "stay hydrated",
      "hydrate the soil"
    ],
    "synonyms": [
      "water",
      "moisten",
      "supply with water"
    ],
    "antonyms": [
      "dehydrate",
      "dry out"
    ],
    "cognates": [
      "hydrogen",
      "hydraulic",
      "dehydrate",
      "hydrophobia"
    ],
    "irregularities": [
      "root-teaching-required：hydrate 是 ὕδωρ / ὕδρα「水·洪流」根 C1 动词入口——hydr-(水) + -ate(动词尾) 把“补水”还原成“加水或与水结合”，学生由此抓住 hydr- = 水，并能与 dehydrate 形成“加水 vs 去水”的反向对照。",
      "术语边界：hydrate 作动词既可指“给身体补水”，也可指化学中的“水合”，即物质与水结合；日常运动语境多用 stay hydrated / hydrate well，化学语境才强调水合反应。",
      "来源注记：origin=harvest；frequencyRank 28000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydrate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|fr:hydrate|tree=1}}\nFrom {{bor|en|fr|hydrate}}, from {{uder|en|grc|ὕδωρ||water}} + {{m|fr|-ate}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hydrate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "hydrophobia",
    "surface": "hydrophobia",
    "ipa": {
      "uk": "/ˌhaɪ.dɹə(ʊ)ˈfəʊ.bi.ə/",
      "us": "/ˌhaɪ.dɹəˈfoʊ.bi.ə/"
    },
    "pos": "n",
    "rootIds": [
      "hydr"
    ],
    "cefr": "C1",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "恐水症；狂犬病",
    "decomposition": [
      {
        "form": "hydr",
        "lemma": "ὕδωρ / ὕδρα",
        "type": "root",
        "lang": "greek",
        "coreImage": "水·洪流"
      },
      {
        "form": "phobia",
        "lemma": "φοβία（恐惧）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "对水产生恐惧"
      }
    ],
    "morphemeGloss": "hydr-(ὕδωρ 水) + -phobia(φοβία 恐惧)：对水产生恐惧 → 恐水症；医学上常作为狂犬病的旧称或典型症状",
    "mnemonic": "医生看到病人一见水就喉头痉挛，立刻想到狂犬病——那种“怕水”的症状叫 hydrophobia，hydr- 是水，phobia 是怕",
    "examples": [
      {
        "en": "The doctor suspected rabies when the patient became afraid to swallow water, a sign of hydrophobia.",
        "zh": "当病人变得害怕吞水时，医生怀疑是狂犬病，这是恐水症的征象。"
      }
    ],
    "collocations": [
      "symptoms of hydrophobia",
      "a case of hydrophobia",
      "fear of water"
    ],
    "synonyms": [
      "rabies",
      "fear of water"
    ],
    "antonyms": [
      "hydrophilia"
    ],
    "cognates": [
      "hydrogen",
      "hydraulic",
      "dehydrate",
      "hydrate"
    ],
    "irregularities": [
      "root-teaching-required：hydrophobia 是 ὕδωρ / ὕδρα「水·洪流」根 C1 名词入口——hydr-(水) + -phobia(恐惧) 把“恐水症”还原成“对水产生恐惧”，学生由此抓住 hydr- = 水，并能理解为什么这个看似心理恐惧的词属于水根。",
      "医学语义：hydrophobia 字面是“恐水症”，在医学史上常作为狂犬病的名称或典型症状；本卡 gloss 同列“恐水症；狂犬病”，讲解以恐水症状连接狂犬病。",
      "术语边界：hydrophobia 与普通 aquaphobia（怕水）不同，前者是狂犬病相关的医学症状或旧称，后者是心理层面的恐水；考试与医学语境不要混用。",
      "来源注记：origin=harvest；frequencyRank 60000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydrophobia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|idroforbia||hydrophobia}}, from {{der|en|la|hydrophobia}},<ref>{{R:MED Online|entry=idroforbia|part of speech=n|id=MED21709|accessdate=13 November 2018}}</ref> from {{der|en|grc|ὑδροφοβία}},<ref>{{R:Lexico}}</ref> from {{m|grc|ὑδρο-}}, combining form of {{m|grc|ῠ̔́δωρ||water}}, + {{m|grc|φοβία||phobia}}. The word is analysable as {{confix|en|hydro|phobia}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/hydrophobia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-endemic",
    "type": "meaning-mcq",
    "wordIds": [
      "endemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "endemic",
    "options": [
      "地方性的；（疾病）某地常发的",
      "大流行病；全球性大疫",
      "流行病；（坏事）迅速蔓延",
      "人口统计学；人口结构研究"
    ],
    "optionWordIds": [
      "endemic",
      "pandemic",
      "epidemic",
      "demography"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-endemic",
    "type": "spell",
    "wordIds": [
      "endemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "地方性的；（疾病）某地常发的",
    "rootHint": "dem = 民众·人口",
    "accepted": [
      "endemic"
    ]
  },
  {
    "id": "cloze-dem-endemic",
    "type": "cloze",
    "wordIds": [
      "endemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The fever has become ______ in the coastal villages, so doctors say it is always present among the local residents.",
    "requiredPos": "adj",
    "correctWordId": "endemic",
    "options": [
      "demonym",
      "epidemic",
      "endemic",
      "demography"
    ]
  },
  {
    "id": "mcq-epidemic",
    "type": "meaning-mcq",
    "wordIds": [
      "epidemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "epidemic",
    "options": [
      "流行病；（坏事）迅速蔓延",
      "地方性的；（疾病）某地常发的",
      "（某地居民的）地名衍生称呼；居民称谓",
      "人口统计学；人口结构研究"
    ],
    "optionWordIds": [
      "epidemic",
      "endemic",
      "demonym",
      "demography"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-epidemic",
    "type": "spell",
    "wordIds": [
      "epidemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "流行病；（坏事）迅速蔓延",
    "rootHint": "dem = 民众·人口",
    "accepted": [
      "epidemic"
    ]
  },
  {
    "id": "cloze-dem-epidemic",
    "type": "cloze",
    "wordIds": [
      "epidemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the unsafe water supply, a sudden ______ spread through the town and filled the clinic within days.",
    "requiredPos": "n",
    "correctWordId": "epidemic",
    "options": [
      "achromatic",
      "epidemic",
      "endemic",
      "reverse"
    ]
  },
  {
    "id": "mcq-pandemic",
    "type": "meaning-mcq",
    "wordIds": [
      "pandemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pandemic",
    "options": [
      "大流行病；全球性大疫",
      "地方性的；（疾病）某地常发的",
      "（某地居民的）地名衍生称呼；居民称谓",
      "人口统计学；人口结构研究"
    ],
    "optionWordIds": [
      "pandemic",
      "endemic",
      "demonym",
      "demography"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-pandemic",
    "type": "spell",
    "wordIds": [
      "pandemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "大流行病；全球性大疫",
    "rootHint": "dem = 民众·人口",
    "accepted": [
      "pandemic"
    ]
  },
  {
    "id": "cloze-dem-pandemic",
    "type": "cloze",
    "wordIds": [
      "pandemic"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new virus reached every continent, and health agencies finally declared a global ______.",
    "requiredPos": "n",
    "correctWordId": "pandemic",
    "options": [
      "pandemic",
      "pangrammatic",
      "endemic",
      "prolific"
    ]
  },
  {
    "id": "mcq-demography",
    "type": "meaning-mcq",
    "wordIds": [
      "demography"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "demography",
    "options": [
      "大流行病；全球性大疫",
      "人口统计学；人口结构研究",
      "（某地居民的）地名衍生称呼；居民称谓",
      "地方性的；（疾病）某地常发的"
    ],
    "optionWordIds": [
      "pandemic",
      "demography",
      "demonym",
      "endemic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-demography",
    "type": "spell",
    "wordIds": [
      "demography"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "人口统计学；人口结构研究",
    "rootHint": "dem = 民众·人口",
    "accepted": [
      "demography"
    ]
  },
  {
    "id": "cloze-dem-demography",
    "type": "cloze",
    "wordIds": [
      "demography"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The city hired a researcher to study birth rates, migration, and age groups, a task that relies on ______.",
    "requiredPos": "n",
    "correctWordId": "demography",
    "options": [
      "morphological",
      "labile",
      "endemic",
      "demography"
    ]
  },
  {
    "id": "mcq-demonym",
    "type": "meaning-mcq",
    "wordIds": [
      "demonym"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "demonym",
    "options": [
      "流行病；（坏事）迅速蔓延",
      "（某地居民的）地名衍生称呼；居民称谓",
      "大流行病；全球性大疫",
      "地方性的；（疾病）某地常发的"
    ],
    "optionWordIds": [
      "epidemic",
      "demonym",
      "pandemic",
      "endemic"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-demonym",
    "type": "spell",
    "wordIds": [
      "demonym"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（某地居民的）地名衍生称呼；居民称谓",
    "rootHint": "dem = 民众·人口",
    "accepted": [
      "demonym"
    ]
  },
  {
    "id": "cloze-dem-demonym",
    "type": "cloze",
    "wordIds": [
      "demonym"
    ],
    "rootIds": [
      "dem"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the travel blogger moved to Cardiff, she learned that Cardiffians is the ______ based on the place name.",
    "requiredPos": "n",
    "correctWordId": "demonym",
    "options": [
      "endemic",
      "demonym",
      "denature",
      "assimilate"
    ]
  },
  {
    "id": "mm-dem",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "dem"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dem",
    "options": [
      "民众·人口",
      "看",
      "腾跃·跳起",
      "心脏"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-dome",
    "type": "meaning-mcq",
    "wordIds": [
      "dome"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dome",
    "options": [
      "领域；领土，势力范围",
      "家庭的；国内的",
      "住处；正式住所",
      "圆顶建筑；穹顶"
    ],
    "optionWordIds": [
      "domain",
      "domestic",
      "domicile",
      "dome"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-dome",
    "type": "spell",
    "wordIds": [
      "dome"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "圆顶建筑；穹顶",
    "rootHint": "dem-build = 建造·筑成",
    "accepted": [
      "dome"
    ]
  },
  {
    "id": "cloze-dem-build-dome",
    "type": "cloze",
    "wordIds": [
      "dome"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ancient temple was crowned by a smooth stone ______ that echoed when the choir sang.",
    "requiredPos": "n",
    "correctWordId": "dome",
    "options": [
      "domestic",
      "dome",
      "voluntary",
      "domiciliary"
    ]
  },
  {
    "id": "mcq-domain",
    "type": "meaning-mcq",
    "wordIds": [
      "domain"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "domain",
    "options": [
      "圆顶建筑；穹顶",
      "住处的；家庭住所内的",
      "领域；领土，势力范围",
      "家庭的；国内的"
    ],
    "optionWordIds": [
      "dome",
      "domiciliary",
      "domain",
      "domestic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-domain",
    "type": "spell",
    "wordIds": [
      "domain"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "领域；领土，势力范围",
    "rootHint": "dem-build = 建造·筑成",
    "accepted": [
      "domain"
    ]
  },
  {
    "id": "cloze-dem-build-domain",
    "type": "cloze",
    "wordIds": [
      "domain"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The historian explained that the castle controlled the surrounding farmland as its feudal ______.",
    "requiredPos": "n",
    "correctWordId": "domain",
    "options": [
      "domestic",
      "efficient",
      "domain",
      "domiciliary"
    ]
  },
  {
    "id": "mcq-domestic",
    "type": "meaning-mcq",
    "wordIds": [
      "domestic"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "domestic",
    "options": [
      "住处；正式住所",
      "住处的；家庭住所内的",
      "圆顶建筑；穹顶",
      "家庭的；国内的"
    ],
    "optionWordIds": [
      "domicile",
      "domiciliary",
      "dome",
      "domestic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-domestic",
    "type": "spell",
    "wordIds": [
      "domestic"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "家庭的；国内的",
    "rootHint": "dem-build = 建造·筑成",
    "accepted": [
      "domestic"
    ]
  },
  {
    "id": "cloze-dem-build-domestic",
    "type": "cloze",
    "wordIds": [
      "domestic"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The report compared ______ violence with crime committed in public spaces across the region.",
    "requiredPos": "adj",
    "correctWordId": "domestic",
    "options": [
      "domain",
      "domicile",
      "dome",
      "domestic"
    ]
  },
  {
    "id": "mcq-domicile",
    "type": "meaning-mcq",
    "wordIds": [
      "domicile"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "domicile",
    "options": [
      "家庭的；国内的",
      "领域；领土，势力范围",
      "住处；正式住所",
      "圆顶建筑；穹顶"
    ],
    "optionWordIds": [
      "domestic",
      "domain",
      "domicile",
      "dome"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-domicile",
    "type": "spell",
    "wordIds": [
      "domicile"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "住处；正式住所",
    "rootHint": "dem-build = 建造·筑成",
    "accepted": [
      "domicile"
    ]
  },
  {
    "id": "cloze-dem-build-domicile",
    "type": "cloze",
    "wordIds": [
      "domicile"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The court asked the witness to provide proof of her legal ______ before accepting her testimony.",
    "requiredPos": "n",
    "correctWordId": "domicile",
    "options": [
      "domestic",
      "domiciliary",
      "expansive",
      "domicile"
    ]
  },
  {
    "id": "mcq-domiciliary",
    "type": "meaning-mcq",
    "wordIds": [
      "domiciliary"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "domiciliary",
    "options": [
      "家庭的；国内的",
      "领域；领土，势力范围",
      "圆顶建筑；穹顶",
      "住处的；家庭住所内的"
    ],
    "optionWordIds": [
      "domestic",
      "domain",
      "dome",
      "domiciliary"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-domiciliary",
    "type": "spell",
    "wordIds": [
      "domiciliary"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "住处的；家庭住所内的",
    "rootHint": "dem-build = 建造·筑成",
    "accepted": [
      "domiciliary"
    ]
  },
  {
    "id": "cloze-dem-build-domiciliary",
    "type": "cloze",
    "wordIds": [
      "domiciliary"
    ],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Nurses visited elderly patients at home and provided ______ care instead of moving them to a hospital.",
    "requiredPos": "adj",
    "correctWordId": "domiciliary",
    "options": [
      "domicile",
      "domiciliary",
      "domain",
      "dome"
    ]
  },
  {
    "id": "mm-dem-build",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "dem-build"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dem-build' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dem-build",
    "options": [
      "民众·人口",
      "建造·筑成",
      "举起·减轻",
      "塑形·模样"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-mountain",
    "type": "meaning-mcq",
    "wordIds": [
      "mountain"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mountain",
    "options": [
      "山地的；生长于山地的",
      "蒙太奇；剪辑组合的画面序列",
      "山麓；山脚平原",
      "山；高山"
    ],
    "optionWordIds": [
      "montane",
      "montage",
      "piedmont",
      "mountain"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-mountain",
    "type": "spell",
    "wordIds": [
      "mountain"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "山；高山",
    "rootHint": "mont = 山峦·峰",
    "accepted": [
      "mountain"
    ]
  },
  {
    "id": "cloze-mont-mountain",
    "type": "cloze",
    "wordIds": [
      "mountain"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "We watched the sunrise from a ridge above the valley, with the highest ______ covered in snow.",
    "requiredPos": "n",
    "correctWordId": "mountain",
    "options": [
      "compensate",
      "mountain",
      "loquacious",
      "montane"
    ]
  },
  {
    "id": "mcq-mount",
    "type": "meaning-mcq",
    "wordIds": [
      "mount"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mount",
    "options": [
      "山丘，小山；可攀登的高地",
      "山麓；山脚平原",
      "山；高山",
      "蒙太奇；剪辑组合的画面序列"
    ],
    "optionWordIds": [
      "mount",
      "piedmont",
      "mountain",
      "montage"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-mount",
    "type": "spell",
    "wordIds": [
      "mount"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "山丘，小山；可攀登的高地",
    "rootHint": "mont = 山峦·峰",
    "accepted": [
      "mount"
    ]
  },
  {
    "id": "cloze-mont-mount",
    "type": "cloze",
    "wordIds": [
      "mount"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The climbers reached the small ______ before noon and planted a flag on its flat top.",
    "requiredPos": "n",
    "correctWordId": "mount",
    "options": [
      "mount",
      "montane",
      "quadrennial",
      "annotate"
    ]
  },
  {
    "id": "mcq-montane",
    "type": "meaning-mcq",
    "wordIds": [
      "montane"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "montane",
    "options": [
      "蒙太奇；剪辑组合的画面序列",
      "山麓；山脚平原",
      "山地的；生长于山地的",
      "山丘，小山；可攀登的高地"
    ],
    "optionWordIds": [
      "montage",
      "piedmont",
      "montane",
      "mount"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-montane",
    "type": "spell",
    "wordIds": [
      "montane"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "山地的；生长于山地的",
    "rootHint": "mont = 山峦·峰",
    "accepted": [
      "montane"
    ]
  },
  {
    "id": "cloze-mont-montane",
    "type": "cloze",
    "wordIds": [
      "montane"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The park protects rare birds that live only in ______ forests near the tree line.",
    "requiredPos": "adj",
    "correctWordId": "montane",
    "options": [
      "mount",
      "montage",
      "piedmont",
      "montane"
    ]
  },
  {
    "id": "mcq-montage",
    "type": "meaning-mcq",
    "wordIds": [
      "montage"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "montage",
    "options": [
      "山地的；生长于山地的",
      "蒙太奇；剪辑组合的画面序列",
      "山丘，小山；可攀登的高地",
      "山麓；山脚平原"
    ],
    "optionWordIds": [
      "montane",
      "montage",
      "mount",
      "piedmont"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-montage",
    "type": "spell",
    "wordIds": [
      "montage"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "蒙太奇；剪辑组合的画面序列",
    "rootHint": "mont = 山峦·峰",
    "accepted": [
      "montage"
    ]
  },
  {
    "id": "cloze-mont-montage",
    "type": "cloze",
    "wordIds": [
      "montage"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The director opened the film with a rapid ______ of train stations, street markets, and crowded platforms.",
    "requiredPos": "n",
    "correctWordId": "montage",
    "options": [
      "montane",
      "volitional",
      "corporate",
      "montage"
    ]
  },
  {
    "id": "mcq-piedmont",
    "type": "meaning-mcq",
    "wordIds": [
      "piedmont"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "piedmont",
    "options": [
      "山丘，小山；可攀登的高地",
      "山；高山",
      "山地的；生长于山地的",
      "山麓；山脚平原"
    ],
    "optionWordIds": [
      "mount",
      "mountain",
      "montane",
      "piedmont"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-piedmont",
    "type": "spell",
    "wordIds": [
      "piedmont"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "山麓；山脚平原",
    "rootHint": "mont = 山峦·峰",
    "accepted": [
      "piedmont"
    ]
  },
  {
    "id": "cloze-mont-piedmont",
    "type": "cloze",
    "wordIds": [
      "piedmont"
    ],
    "rootIds": [
      "mont"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The vineyards stretched across the gentle ______ slopes between the high range and the river plain.",
    "requiredPos": "n",
    "correctWordId": "piedmont",
    "options": [
      "trophic",
      "piedmont",
      "montane",
      "volant"
    ]
  },
  {
    "id": "mm-mont",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "mont"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mont' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mont",
    "options": [
      "发送",
      "道路·行程",
      "山峦·峰",
      "甘甜·惬意"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-phosphorus",
    "type": "meaning-mcq",
    "wordIds": [
      "phosphorus"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phosphorus",
    "options": [
      "磷；磷元素",
      "光子；光的量子",
      "发磷光的；能在黑暗中持续发光的",
      "光合作用"
    ],
    "optionWordIds": [
      "phosphorus",
      "photon",
      "phosphorescent",
      "photosynthesis"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-phosphorus",
    "type": "spell",
    "wordIds": [
      "phosphorus"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "磷；磷元素",
    "rootHint": "phos = 光·照亮",
    "accepted": [
      "phosphorus"
    ]
  },
  {
    "id": "cloze-phos-phosphorus",
    "type": "cloze",
    "wordIds": [
      "phosphorus"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The chemistry teacher warned students that white ______ can ignite if it is left exposed to moist air.",
    "requiredPos": "n",
    "correctWordId": "phosphorus",
    "options": [
      "mitochondrial",
      "phosphorus",
      "phosphorescent",
      "inject"
    ]
  },
  {
    "id": "mcq-phosphor",
    "type": "meaning-mcq",
    "wordIds": [
      "phosphor"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phosphor",
    "options": [
      "磷；磷元素",
      "光合作用",
      "磷光体；荧光粉",
      "光子；光的量子"
    ],
    "optionWordIds": [
      "phosphorus",
      "photosynthesis",
      "phosphor",
      "photon"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-phosphor",
    "type": "spell",
    "wordIds": [
      "phosphor"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "磷光体；荧光粉",
    "rootHint": "phos = 光·照亮",
    "accepted": [
      "phosphor"
    ]
  },
  {
    "id": "cloze-phos-phosphor",
    "type": "cloze",
    "wordIds": [
      "phosphor"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The old television screen glowed because a thin ______ coating converted electrons into visible light.",
    "requiredPos": "n",
    "correctWordId": "phosphor",
    "options": [
      "phosphor",
      "phosphorescent",
      "circumspect",
      "mandatory"
    ]
  },
  {
    "id": "mcq-photon",
    "type": "meaning-mcq",
    "wordIds": [
      "photon"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "photon",
    "options": [
      "光子；光的量子",
      "磷；磷元素",
      "磷光体；荧光粉",
      "发磷光的；能在黑暗中持续发光的"
    ],
    "optionWordIds": [
      "photon",
      "phosphorus",
      "phosphor",
      "phosphorescent"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-photon",
    "type": "spell",
    "wordIds": [
      "photon"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "光子；光的量子",
    "rootHint": "phos = 光·照亮",
    "accepted": [
      "photon"
    ]
  },
  {
    "id": "cloze-phos-photon",
    "type": "cloze",
    "wordIds": [
      "photon"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Each flash of the laser released a stream of ______ that traveled at the speed of light.",
    "requiredPos": "n",
    "correctWordId": "photon",
    "options": [
      "credible",
      "phosphorescent",
      "photon",
      "immigrate"
    ]
  },
  {
    "id": "mcq-photosynthesis",
    "type": "meaning-mcq",
    "wordIds": [
      "photosynthesis"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "photosynthesis",
    "options": [
      "光子；光的量子",
      "发磷光的；能在黑暗中持续发光的",
      "磷；磷元素",
      "光合作用"
    ],
    "optionWordIds": [
      "photon",
      "phosphorescent",
      "phosphorus",
      "photosynthesis"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-photosynthesis",
    "type": "spell",
    "wordIds": [
      "photosynthesis"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "光合作用",
    "rootHint": "phos = 光·照亮",
    "accepted": [
      "photosynthesis"
    ]
  },
  {
    "id": "cloze-phos-photosynthesis",
    "type": "cloze",
    "wordIds": [
      "photosynthesis"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the greenhouse experiment, the leaves produced sugar only when light was available for ______.",
    "requiredPos": "n",
    "correctWordId": "photosynthesis",
    "options": [
      "phosphorescent",
      "compel",
      "photosynthesis",
      "extraordinary"
    ]
  },
  {
    "id": "mcq-phosphorescent",
    "type": "meaning-mcq",
    "wordIds": [
      "phosphorescent"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phosphorescent",
    "options": [
      "光合作用",
      "磷；磷元素",
      "光子；光的量子",
      "发磷光的；能在黑暗中持续发光的"
    ],
    "optionWordIds": [
      "photosynthesis",
      "phosphorus",
      "photon",
      "phosphorescent"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-phosphorescent",
    "type": "spell",
    "wordIds": [
      "phosphorescent"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "发磷光的；能在黑暗中持续发光的",
    "rootHint": "phos = 光·照亮",
    "accepted": [
      "phosphorescent"
    ]
  },
  {
    "id": "cloze-phos-phosphorescent",
    "type": "cloze",
    "wordIds": [
      "phosphorescent"
    ],
    "rootIds": [
      "phos"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the flashlight was switched off, the safety tape remained visible because it was ______.",
    "requiredPos": "adj",
    "correctWordId": "phosphorescent",
    "options": [
      "phosphorus",
      "photon",
      "photosynthesis",
      "phosphorescent"
    ]
  },
  {
    "id": "mm-phos",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "phos"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phos' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phos",
    "options": [
      "脚掌踏地",
      "光·照亮",
      "闭眼·眯合",
      "知道"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-hydrogen",
    "type": "meaning-mcq",
    "wordIds": [
      "hydrogen"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hydrogen",
    "options": [
      "液压的；水力的",
      "使脱水；（食物）脱水",
      "补水；使与水结合",
      "氢；氢气"
    ],
    "optionWordIds": [
      "hydraulic",
      "dehydrate",
      "hydrate",
      "hydrogen"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-hydrogen",
    "type": "spell",
    "wordIds": [
      "hydrogen"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "氢；氢气",
    "rootHint": "hydr = 水·洪流",
    "accepted": [
      "hydrogen"
    ]
  },
  {
    "id": "cloze-hydr-hydrogen",
    "type": "cloze",
    "wordIds": [
      "hydrogen"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The balloon rose quickly because it was filled with a gas lighter than air, namely ______.",
    "requiredPos": "n",
    "correctWordId": "hydrogen",
    "options": [
      "hydraulic",
      "hydrate",
      "dehydrate",
      "hydrogen"
    ]
  },
  {
    "id": "mcq-hydraulic",
    "type": "meaning-mcq",
    "wordIds": [
      "hydraulic"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hydraulic",
    "options": [
      "氢；氢气",
      "液压的；水力的",
      "恐水症；狂犬病",
      "补水；使与水结合"
    ],
    "optionWordIds": [
      "hydrogen",
      "hydraulic",
      "hydrophobia",
      "hydrate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-hydraulic",
    "type": "spell",
    "wordIds": [
      "hydraulic"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "液压的；水力的",
    "rootHint": "hydr = 水·洪流",
    "accepted": [
      "hydraulic"
    ]
  },
  {
    "id": "cloze-hydr-hydraulic",
    "type": "cloze",
    "wordIds": [
      "hydraulic"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The engineer used a ______ lift to raise the bus so the mechanic could inspect its wheels.",
    "requiredPos": "adj",
    "correctWordId": "hydraulic",
    "options": [
      "hydrate",
      "dehydrate",
      "hydrogen",
      "hydraulic"
    ]
  },
  {
    "id": "mcq-dehydrate",
    "type": "meaning-mcq",
    "wordIds": [
      "dehydrate"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dehydrate",
    "options": [
      "补水；使与水结合",
      "使脱水；（食物）脱水",
      "液压的；水力的",
      "恐水症；狂犬病"
    ],
    "optionWordIds": [
      "hydrate",
      "dehydrate",
      "hydraulic",
      "hydrophobia"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-dehydrate",
    "type": "spell",
    "wordIds": [
      "dehydrate"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "使脱水；（食物）脱水",
    "rootHint": "hydr = 水·洪流",
    "accepted": [
      "dehydrate"
    ]
  },
  {
    "id": "cloze-hydr-dehydrate",
    "type": "cloze",
    "wordIds": [
      "dehydrate"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The hiker felt dizzy after failing to drink water, so the guide said he had begun to ______.",
    "requiredPos": "v",
    "correctWordId": "dehydrate",
    "options": [
      "dehydrate",
      "hydrogen",
      "hydrophobia",
      "hydraulic"
    ]
  },
  {
    "id": "mcq-hydrate",
    "type": "meaning-mcq",
    "wordIds": [
      "hydrate"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hydrate",
    "options": [
      "补水；使与水结合",
      "恐水症；狂犬病",
      "使脱水；（食物）脱水",
      "氢；氢气"
    ],
    "optionWordIds": [
      "hydrate",
      "hydrophobia",
      "dehydrate",
      "hydrogen"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-hydrate",
    "type": "spell",
    "wordIds": [
      "hydrate"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "补水；使与水结合",
    "rootHint": "hydr = 水·洪流",
    "accepted": [
      "hydrate"
    ]
  },
  {
    "id": "cloze-hydr-hydrate",
    "type": "cloze",
    "wordIds": [
      "hydrate"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before the long run, the coach told every athlete to ______ well and bring a bottle of water.",
    "requiredPos": "v",
    "correctWordId": "hydrate",
    "options": [
      "hydrophobia",
      "hydraulic",
      "hydrogen",
      "hydrate"
    ]
  },
  {
    "id": "mcq-hydrophobia",
    "type": "meaning-mcq",
    "wordIds": [
      "hydrophobia"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hydrophobia",
    "options": [
      "补水；使与水结合",
      "氢；氢气",
      "恐水症；狂犬病",
      "液压的；水力的"
    ],
    "optionWordIds": [
      "hydrate",
      "hydrogen",
      "hydrophobia",
      "hydraulic"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-hydrophobia",
    "type": "spell",
    "wordIds": [
      "hydrophobia"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "恐水症；狂犬病",
    "rootHint": "hydr = 水·洪流",
    "accepted": [
      "hydrophobia"
    ]
  },
  {
    "id": "cloze-hydr-hydrophobia",
    "type": "cloze",
    "wordIds": [
      "hydrophobia"
    ],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The doctor suspected rabies when the patient became afraid to swallow water, a sign of ______.",
    "requiredPos": "n",
    "correctWordId": "hydrophobia",
    "options": [
      "hydrophobia",
      "dehydrate",
      "hydrate",
      "hydraulic"
    ]
  },
  {
    "id": "mm-hydr",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "hydr"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hydr' group-48"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hydr",
    "options": [
      "摇动·震动",
      "做·制造",
      "漂泊·迷途",
      "水·洪流"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-dem-endemic",
    "translation": "这种发热在沿海村落已经成为地方性的，所以医生说它在当地居民中一直存在。",
    "explanation": "become ______ 与 always present among the local residents 要求填入一个形容词，表示“在当地人群中长期存在”；endemic 的 en-(在…之中) + dem-(当地人群) + -ic 正好对应“地方性的”，故选 endemic；epidemic 与 pandemic 是名词，不能跟在 become 后作表语，demography 与 demonym 也不是疾病状态的形容词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-epidemic",
    "translation": "由于供水不安全，一场突如其来的流行病传遍全镇，几天内就挤满了诊所。",
    "explanation": "a sudden ______ spread through the town 要求填入一个名词，表示“在人群中迅速扩散的疾病”；epidemic 的 epi-(在人群中) + dem-(人群) + -ic 正好对应“流行病”，故选 epidemic；pandemic 虽也是名词，但语境只说 spread through the town，没有全球范围，endemic 是形容词，demography 与 demonym 与疾病扩散无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-pandemic",
    "translation": "这种新病毒到达了每个大洲，卫生机构终于宣布了一场全球大流行病。",
    "explanation": "reached every continent 与 declared a global ______ 要求填入一个表示“跨国家、跨大陆波及全体民众”的名词；pandemic 的 pan-(全体) + dem-(全体民众) + -ic 正好对应“大流行病”，故选 pandemic；epidemic 也可作名词，但通常只强调某人群或某地区扩散，endemic 是形容词，demography 与 demonym 不是疾病名称。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-demography",
    "translation": "该市聘请一名研究者研究出生率、迁移和年龄结构，这项工作依赖人口统计学。",
    "explanation": "study birth rates, migration, and age groups 与 relies on ______ 要求填入一个“研究人口结构”的学科名词；demography 的 demo-(人口) + -graphy(书写、描述) 正好对应“人口统计学”，故选 demography；demonym 是居民称谓，endemic 与 epidemic 是疾病相关词，pandemic 是疾病名称，均不能接在 relies on 后表示研究方法。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-demonym",
    "translation": "当这位旅行博主搬到卡迪夫时，她了解到 Cardiffians 是由地名衍生的居民称谓。",
    "explanation": "Cardiffians is the ______ based on the place name 要求填入一个“由地名衍生的居民名称”术语；demonym 的 demo-(某一人群) + -onym(名字) 正好对应“居民称谓”，故选 demonym；demography 是人口统计学，不是名称，endemic 与 epidemic 与疾病有关，pandemic 是疾病名称，均不能被 based on the place name 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-build-dome",
    "translation": "那座古代神庙顶部覆着一个光滑的石制穹顶，合唱团歌唱时回声阵阵。",
    "explanation": "crowned by a smooth stone ______ 要求填入一个“位于建筑顶部的圆顶”名词；dome 的 dom- 回指 δῶμα「建成的房屋」与拉丁 domus，正好对应“圆顶建筑”，故选 dome；domain 是领域，不能被 crowned by 选中，domestic 是形容词，domicile 是正式住所，domiciliary 是形容词，四者都不能表示建筑顶部。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-build-domain",
    "translation": "历史学家解释说，这座城堡把周围的农田作为自己的封建领地加以控制。",
    "explanation": "controlled the surrounding farmland as its feudal ______ 要求填入一个“房屋或领主管辖的属地范围”名词；domain 的 dom- 经拉丁 domus / dominium 从房屋延伸到屋产与势力范围，正好对应“封建领地”，故选 domain；dome 是圆顶，domestic 是形容词，domicile 是个人正式住所，domiciliary 是形容词，均不能被 feudal 与 farmland 共同选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-build-domestic",
    "translation": "这份报告把家庭暴力与该地区公共场所发生的犯罪进行了比较。",
    "explanation": "compared ______ violence 与 in public spaces 要求填入一个与“家庭内部”相对的形容词；domestic 的 dom-(房屋) + -estic(与家有关的) 正好对应“家庭的、家内的”，故选 domestic；dome、domain、domicile 都是名词，domiciliary 虽是形容词但特指与住处有关的照护或探访，不与 violence 构成常用搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-build-domicile",
    "translation": "法庭要求证人在采纳她的证词前提供其法定住所的证明。",
    "explanation": "proof of her legal ______ 与 court 语境要求填入一个正式的“法定住所”名词；domicile 的 domicil- 经拉丁 domicilium 回指房屋根，正好对应法律语境的“正式住所”，故选 domicile；domain 是领土或领域，domestic 与 domiciliary 是形容词，dome 是圆顶，均不能被 legal 与 proof 共同选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-dem-build-domiciliary",
    "translation": "护士上门探访老年患者，提供住处内的照护，而不是把他们转到医院。",
    "explanation": "visited elderly patients at home 与 provided ______ care 要求填入一个“在住处内进行的”形容词；domiciliary 的 domicil-(住处) + -iary(与…有关的) 正好对应“住处内的”，故选 domiciliary；domestic 也可表示“家庭的”，但 domiciliary care 是固定搭配，专指上门或住所内的照护，dome、domain、domicile 都是名词，不能修饰 care。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-mont-mountain",
    "translation": "我们从山谷上方的山脊看日出，最高的那座山覆盖着积雪。",
    "explanation": "the highest ______ covered in snow 与 ridge above the valley 要求填入一个“高大的山体”名词；mountain 的英语词干回指 mons / montis，正好对应“高山”，故选 mountain；mount 虽也是山的名词，但 the highest mount 不如 mountain 自然，且本句强调连绵山体而非单一小丘，montane 与 montage 是形容词/艺术术语，piedmont 是山脚平原。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-mont-mount",
    "translation": "登山者在中午前登上了那座小山，并在平坦的山顶插上了一面旗。",
    "explanation": "the small ______ before noon 与 flat top 要求填入一个“可单独攀登的小山或高地”名词；mount 的英语词干回指 mons / montis，正好对应“小山”，故选 mount；mountain 虽是山，但 the small mountain 与 flat top 的语境更像可一口气登上的 mount，montane 是形容词，montage 是剪辑组合，piedmont 是山脚平原。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-mont-montane",
    "translation": "这座公园保护着只生活在林线附近山地森林里的珍稀鸟类。",
    "explanation": "______ forests near the tree line 要求填入一个“属于山地环境的”形容词；montane 的 mont-(山) + -ane(与…有关的) 正好对应“山地的”，故选 montane；mountain 与 mount 是名词，不能直接修饰 forests，montage 是名词，piedmont 是山脚平原，均不能被 forests 与 tree line 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-mont-montage",
    "translation": "导演用一组快速蒙太奇开场，画面掠过火车站、街市和拥挤的站台。",
    "explanation": "a rapid ______ of train stations, street markets, and crowded platforms 要求填入一个“把多个画面或片段组合起来”的名词；montage 的 mont- 装配链 + -age 结果尾正好对应“蒙太奇”，故选 montage；mountain 与 mount 是山的名词，montane 是形容词，piedmont 是山脚平原，四者都不能被 a rapid of 表示的多个片段选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-mont-piedmont",
    "translation": "葡萄园绵延在高山与河流平原之间平缓的山麓坡地上。",
    "explanation": "gentle ______ slopes between the high range and the river plain 要求填入一个“位于山脚或山前”的形容词/名词修饰语；piedmont 的 pied-(脚) + mont-(山) 正好对应“山麓的”，故选 piedmont；montane 强调“山地环境中的”，但不能表达“山脚与平原之间”的位置，mountain 与 mount 是名词，montage 是艺术术语，均不能修饰 slopes 表示山前地带。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-phos-phosphorus",
    "translation": "化学老师提醒学生，白磷如果暴露在潮湿空气中可能会自燃。",
    "explanation": "white ______ can ignite 与 chemistry teacher 要求填入一个“化学元素”名词；phosphorus 的 phosphor-(带光者) + -us 正好对应元素名称，故选 phosphorus；phosphor 是发光材料，不是元素，photon 是光的量子，photosynthesis 是生物过程，phosphorescent 是形容词，均不能被 white 与 ignite 共同选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-phos-phosphor",
    "translation": "老式电视机屏幕会发光，是因为一层薄薄的荧光粉把电子转换成了可见光。",
    "explanation": "a thin ______ coating converted electrons into visible light 要求填入一个“能把电子变成可见光的涂层材料”名词；phosphor 的词根义“带光者”正好对应荧光粉，故选 phosphor；phosphorus 是化学元素，不能作 coating，photon 是光子，photosynthesis 是过程，phosphorescent 是形容词，四者都不能被 thin coating 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-phos-photon",
    "translation": "激光的每一次闪光都释放出一串以光速传播的光子。",
    "explanation": "a stream of ______ that traveled at the speed of light 与 laser 要求填入一个“光的粒子或量子”名词；photon 的 phot-(光) + -on(粒子尾) 正好对应“光子”，故选 photon；phosphorus 与 phosphor 是材料，photosynthesis 是过程，phosphorescent 是形容词，均不能被 a stream of 与 speed of light 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-phos-photosynthesis",
    "translation": "在温室实验中，只有在有光可供光合作用时，叶子才会产生糖分。",
    "explanation": "light was available for ______ 与 leaves produced sugar 要求填入一个“利用光制造糖”的生物过程名词；photosynthesis 的 phot-(光) + synthesis(合成) 正好对应“光合作用”，故选 photosynthesis；photon 是光的粒子，phosphorus 与 phosphor 是材料，phosphorescent 是形容词，均不能被 leaves produced sugar 与 light was available 共同选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-phos-phosphorescent",
    "translation": "手电筒关掉后，安全胶带仍然可见，因为它会发磷光。",
    "explanation": "After the flashlight was switched off 要求填入一个“激发停止后仍能发光”的形容词；phosphorescent 的 phosphoresc-(磷光) + -ent(形容词尾) 正好对应“发磷光的”，故选 phosphorescent；phosphorus 与 phosphor 是名词材料，photon 是名词光子，photosynthesis 是名词过程，四者都不能跟在 because it was 后作表语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-hydr-hydrogen",
    "translation": "气球迅速升空，因为它充入了一种比空气轻的气体，也就是氢气。",
    "explanation": "a gas lighter than air, namely ______ 要求填入一个“比空气轻的气体”名称；hydrogen 的 hydr-(水) + -gen(生成…者) 正好对应元素名称，故选 hydrogen；hydraulic、dehydrate、hydrate、hydrophobia 都不是气体名称，也不能跟在 namely 后作 balloon 充入物。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-hydr-hydraulic",
    "translation": "工程师用液压升降机把公共汽车抬起，以便机械师检查车轮。",
    "explanation": "used a ______ lift to raise the bus 要求填入一个“利用液体压力抬升”的机械装置形容词；hydraulic 的 hydr-(水) + -aulic(与管有关) 正好对应“液压的”，故选 hydraulic；hydrogen 是气体，dehydrate 与 hydrate 是动词，hydrophobia 是疾病名词，四者都不能修饰 lift。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-hydr-dehydrate",
    "translation": "这名徒步者因为没喝水而感到头晕，所以向导说他已经开始脱水。",
    "explanation": "failed to drink water 与 felt dizzy 要求填入一个“身体失去水分”的动词；dehydrate 的 de-(去掉) + hydr-(水) + -ate 正好对应“脱水”，故选 dehydrate；hydrate 表示补水，与 failed to drink 的语境相反，hydraulic 是形容词，hydrogen 是气体，hydrophobia 是疾病，均不能跟在 begun to 后作身体状态动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-hydr-hydrate",
    "translation": "长跑开始前，教练告诉每位运动员要好好补水，并带一瓶水。",
    "explanation": "Before the long run 与 bring a bottle of water 要求填入一个“补水”的动词；hydrate 的 hydr-(水) + -ate 正好对应“补水”，故选 hydrate；dehydrate 是脱水，与运动前准备相反，hydraulic 是形容词，hydrogen 是气体，hydrophobia 是疾病，均不能被 coach told every athlete to 选中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "questionId": "cloze-hydr-hydrophobia",
    "translation": "当病人变得害怕吞水时，医生怀疑是狂犬病，这是恐水症的征象。",
    "explanation": "suspected rabies 与 afraid to swallow water 要求填入一个“狂犬病相关、对水恐惧”的疾病名词；hydrophobia 的 hydr-(水) + -phobia(恐惧) 正好对应“恐水症”，故选 hydrophobia；hydrogen 是气体，hydraulic 是形容词，dehydrate 与 hydrate 是动词，四者都不能作 rabies 的同位症状名称。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "dem",
    "senses": [
      {
        "sense": "民众·人口",
        "gloss": "表示某一人群、全体人民及其分布、数量和名称",
        "hook": "把 dem- 想成“人堆”，前缀决定人堆的范围，-graphy / -onym 决定是统计人堆还是给人堆命名",
        "words": [
          "endemic",
          "epidemic",
          "pandemic",
          "demography",
          "demonym"
        ]
      }
    ],
    "memoryHook": "前缀决定“人堆”的边界：en- 是当地常住人口，epi- 是在人群中扩散，pan- 是覆盖全体民众；demo- 后面接 -graphy 就是统计人口，接 -onym 就是给人群起名字。",
    "analogies": [
      "endemic 像本地常住居民，epidemic 像突然涌入人群的访客，pandemic 像全国甚至全球同时到场。",
      "demography 是给人堆拍照并做统计，demonym 是给人堆贴上一张地名标签。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "rootId": "dem-build",
    "senses": [
      {
        "sense": "建造·居所",
        "gloss": "房屋、屋产、家庭场所以及与正式住所有关的英语词",
        "hook": "δῶμα 是盖好的房子，拉丁 domus 把它带进英语的 dom- / domicil-，看到这些词干就先想“房子”",
        "words": [
          "dome",
          "domain",
          "domestic",
          "domicile",
          "domiciliary"
        ]
      }
    ],
    "memoryHook": "看到 dom- / domicil- 就先想“盖好的房子”：圆顶是房子的顶，domain 是屋产与管辖范围，domestic 是屋内或一国之内的事，domicile 是法律上的正式住所，domiciliary 是在住所内进行的服务。",
    "analogies": [
      "dome 是房子的顶，domain 是房子周围的地，domestic 是房子里面的事，domicile 是法律认定你在哪套房子里住。",
      "δῶμα 像一块块砌成的石屋，domus 是拉丁人说的“家”，英语 dom- 则把屋顶、领土、家务和住址串成一条建造链。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "rootId": "mont",
    "senses": [
      {
        "sense": "山峦·峰",
        "gloss": "表示山体、山地环境、山脚地带以及与“登上、装配”有关的延伸词",
        "hook": "mons / montis 是突出地表的山，经古法语进入 mountain / mount，再构成 montane / montage / piedmont",
        "words": [
          "mountain",
          "mount",
          "montane",
          "montage",
          "piedmont"
        ]
      }
    ],
    "memoryHook": "先抓住“凸出地表的山”：mountain 是整座高山，mount 是可以站上去的山头，montane 是山地环境里的事物，piedmont 是山脚伸出来的平原，montage 则把“装配、组合”的动作从登山延伸到剪辑。",
    "analogies": [
      "mountain 像整座山，mount 像山头或土丘，montane 像住在山上的物种，piedmont 像山脚下的冲积扇。",
      "地理课看山形，电影课看画面装配，两个 montage / mountain 都用同一个 mont- 抓住“突出与组合”的形状感。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "rootId": "phos",
    "senses": [
      {
        "sense": "光·照亮",
        "gloss": "表示光、发光材料、光的粒子以及利用光进行合成或发光的现象",
        "hook": "φῶς 是可见的光，phosphor- 强调“带光/发光”，phot- 进入 photon 与 photosynthesis，-escent 描述持续发光的性质",
        "words": [
          "phosphorus",
          "phosphor",
          "photon",
          "photosynthesis",
          "phosphorescent"
        ]
      }
    ],
    "memoryHook": "把 phos- / phot- 当成“开灯”：phosphorus 是带光的元素，phosphor 是让屏幕亮起的粉末，photon 是光的一小份，photosynthesis 是植物借光做饭，phosphorescent 是关灯后还能亮一阵。",
    "analogies": [
      "phosphorus 像会自发光的化学元素，phosphor 像荧光屏上的涂层，photon 像光的子弹，photosynthesis 像植物的太阳能板。",
      "荧光灯一关就暗，磷光胶带关灯后还亮，两者都来自光根，但 phosphorescent 抓住的是“持续发光”。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  },
  {
    "rootId": "hydr",
    "senses": [
      {
        "sense": "水·洪流",
        "gloss": "表示水、含水或缺水状态、液体传力以及与水有关的恐惧或反应",
        "hook": "ὕδωρ 是水，hydr- 进入 hydrogen、hydraulic、hydrate、dehydrate 和 hydrophobia，看到它先找“水”",
        "words": [
          "hydrogen",
          "hydraulic",
          "dehydrate",
          "hydrate",
          "hydrophobia"
        ]
      }
    ],
    "memoryHook": "hydr- 一出现就先找“水”：hydrogen 是能生成水的元素，hydraulic 是用水或油传力，hydrate 是加水，dehydrate 是去水，hydrophobia 是对水产生恐惧。",
    "analogies": [
      "hydrate 像给植物浇水，dehydrate 像把水果晒成干，hydraulic 像用水管推动机器，hydrophobia 像狂犬病患者见到水就害怕。",
      "同一个水根可以进入化学、机械、运动和医学四个场景，只要先抓住“水”就能把五词串起来。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-48.draft.ts（group-48）"
      ]
    }
  }
];
