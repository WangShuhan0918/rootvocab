import type { WordCard } from '../src/types/schema';

/**
 * 批次 #2（spect）词卡 —— scripts/assemble-batch.ts 生成，勿手改。
 * 语义层来自 data/drafts/batch2-spect.draft.ts（Claude 起草，provenance 见各卡）；
 * 机械字段（IPA、词源引文）来自 data/cache/etymology.json（Wiktionary 证据，抽取不生成）。
 * 回溯：npm run batch:assemble -- --sign --apply（确定性重跑应逐字节一致）。
 */
export const WORDS_BATCH2: WordCard[] = [
  {
    "id": "circumspect",
    "surface": "circumspect",
    "ipa": {
      "uk": "/ˈsɜː.kəm.spɛkt/",
      "us": "/ˈsɝ.kəm.spɛkt/"
    },
    "pos": "adj",
    "rootIds": [
      "spect"
    ],
    "cefr": "C1",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "谨慎的，考虑周全的",
    "decomposition": [
      {
        "form": "circum",
        "lemma": "circum",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "围绕·四周"
      },
      {
        "form": "spect",
        "lemma": "specere",
        "type": "root",
        "lang": "latin",
        "coreImage": "看"
      }
    ],
    "morphemeGloss": "circum-(围绕) + spect(看)：四处都看一遍再落脚 → 谨慎的、考虑周全的",
    "mnemonic": "circum(环绕) + spect(看)：先环顾四周(spect)再迈步 → a circumspect approach 慎重的做法",
    "examples": [
      {
        "en": "The board was circumspect in approving a deal of that scale.",
        "zh": "董事会在批准那样规模的交易时十分谨慎。"
      }
    ],
    "collocations": [
      "circumspect in judgment",
      "a circumspect approach",
      "circumspect about the risks"
    ],
    "synonyms": [
      "cautious",
      "prudent",
      "wary"
    ],
    "antonyms": [
      "reckless",
      "rash"
    ],
    "cognates": [
      "introspection",
      "retrospect",
      "suspect",
      "prospect"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'circumspect'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*speḱ-}}\nFrom {{der|en|la|circumspectō|t=look around}}.\nCompare {{m|en|periscope}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/circumspect",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "introspection",
    "surface": "introspection",
    "ipa": {
      "uk": "/ɪntɹəˈspɛkʃən/",
      "us": "/ɪntɹəˈspɛkʃən/"
    },
    "pos": "n",
    "rootIds": [
      "spect"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "内省，自我反思",
    "decomposition": [
      {
        "form": "intro",
        "lemma": "intro-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向内"
      },
      {
        "form": "spect",
        "lemma": "specere",
        "type": "root",
        "lang": "latin",
        "coreImage": "看"
      },
      {
        "form": "ion",
        "lemma": "-io",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "intro-(向内) + spect(看) + -ion(行为·结果)：把目光转向自己 → 内省、自我反思",
    "mnemonic": "intro(向内) + spect(看)：把视线从外部收回内心 → deep introspection 深度自省",
    "examples": [
      {
        "en": "The novel's power lies in its unflinching introspection.",
        "zh": "这部小说的力量在于它毫不回避的自我剖析。"
      }
    ],
    "collocations": [
      "deep introspection",
      "a moment of introspection",
      "engage in introspection"
    ],
    "synonyms": [
      "self-reflection",
      "self-examination"
    ],
    "cognates": [
      "circumspect",
      "retrospect",
      "suspect",
      "prospect"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'introspection'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la|intrōspectiō}},<ref>{{R:OED Online|pos=n|id=2777489092}}</ref> noun of action (with {{m|la|-iō}}) from past-participle ({{m|la|intrōspectus}}) stem of {{m|la|intrōspiciō|t=to look into, look at, examine, observe attentively}}, from {{m|la|intro-|t=inward}} + {{m|la|speciō}}, {{m|la|spiciō|t=to look at}}.<ref>{{R:Online Etymology Dictionary|pos=n|v=12172}}</ref> {{surf|en|introspect|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/introspection",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "retrospect",
    "surface": "retrospect",
    "ipa": {
      "uk": "/ˈɹɛtɹəˌspɛkt/",
      "us": "/ˈɹɛtɹəˌspɛkt/"
    },
    "pos": "n",
    "rootIds": [
      "spect"
    ],
    "cefr": "C1",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "回顾，追忆",
    "decomposition": [
      {
        "form": "retro",
        "lemma": "retro-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后·回溯"
      },
      {
        "form": "spect",
        "lemma": "specere",
        "type": "root",
        "lang": "latin",
        "coreImage": "看"
      }
    ],
    "morphemeGloss": "retro-(向后) + spect(看)：把视线调回走过的路 → 回顾、追忆",
    "mnemonic": "retro(往后) + spect(看)：目光折返过去 → in retrospect 事后看来",
    "examples": [
      {
        "en": "The exhibition was a fond retrospect of the studio's early experiments.",
        "zh": "这场展览是对该工作室早期实验的一次温情回顾。"
      }
    ],
    "collocations": [
      "in retrospect",
      "with the benefit of retrospect",
      "a retrospect of"
    ],
    "synonyms": [
      "recollection",
      "reflection"
    ],
    "cognates": [
      "circumspect",
      "introspection",
      "suspect",
      "prospect"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'retrospect'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*speḱ-}}\nBorrowed from {{bor|en|la|retrōspectum}}, from {{m|la|retrōspicio||to look back at}}, equivalent to {{confix|en|retro|spect}}. Compare {{m|en|review}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/retrospect",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "suspect",
    "surface": "suspect",
    "ipa": {
      "uk": "/səˈspɛkt/",
      "us": "/səˈspɛkt/"
    },
    "pos": "v",
    "rootIds": [
      "spect"
    ],
    "cefr": "C1",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "怀疑，不信任（动词）",
    "decomposition": [
      {
        "form": "sus",
        "lemma": "sub",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "在下·暗中"
      },
      {
        "form": "spect",
        "lemma": "specere",
        "type": "root",
        "lang": "latin",
        "coreImage": "看"
      }
    ],
    "morphemeGloss": "sus-(=sub- 在下、暗中) + spect(看)：从暗处往上盯看 → 怀疑、不信任（s 与 spect 首字母相叠）",
    "mnemonic": "sus(暗处) + spect(看)：躲在暗处盯着看 → suspect a hoax 怀疑是骗局",
    "examples": [
      {
        "en": "Investigators suspect that the fire was started deliberately.",
        "zh": "调查人员怀疑火灾是人为纵火。"
      }
    ],
    "collocations": [
      "suspect a hoax",
      "suspect foul play",
      "suspect that"
    ],
    "synonyms": [
      "doubt",
      "question",
      "distrust"
    ],
    "antonyms": [
      "trust",
      "believe"
    ],
    "cognates": [
      "circumspect",
      "introspection",
      "retrospect",
      "prospect"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'suspect'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*speḱ-}}\nFrom {{der|en|fro|suspect}}, from {{der|en|la|suspectus}}, perfect passive participle of {{m|la|suspiciō|t=mistrust, suspect}}, from {{m|la|sub||under}}, + {{m|la|speciō||watch, look at}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/suspect",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prospect",
    "surface": "prospect",
    "ipa": {
      "uk": "/ˈpɹɒspɛkt/",
      "us": "/ˈpɹɑspɛkt/"
    },
    "pos": "n",
    "rootIds": [
      "spect"
    ],
    "cefr": "C1",
    "frequencyRank": 4500,
    "difficulty": 1,
    "gloss": "前景，展望",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "pro-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向前·在前"
      },
      {
        "form": "spect",
        "lemma": "specere",
        "type": "root",
        "lang": "latin",
        "coreImage": "看"
      }
    ],
    "morphemeGloss": "pro-(向前) + spect(看)：向前看所见的 → 前景、展望",
    "mnemonic": "pro(往前) + spect(看)：把视线投向前方 → bright prospect 光明前景",
    "examples": [
      {
        "en": "The merger opens up fresh prospects for expansion in Asia.",
        "zh": "这笔并购为在亚洲扩张开辟了新前景。"
      }
    ],
    "collocations": [
      "bright prospects",
      "career prospects",
      "prospects for growth"
    ],
    "synonyms": [
      "outlook",
      "promise",
      "potential"
    ],
    "cognates": [
      "circumspect",
      "introspection",
      "retrospect",
      "suspect"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prospect'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*speḱ-}}\nFrom {{inh|en|enm|prospecte}}, from {{der|en|la|prōspectus|t=view, sight, prospect; panorama}}, from {{m|la|prōspiciō|t=to look forward}} + {{m|la|-tus|pos=suffix forming action nouns}}, from {{m|la|pro||before, forward}} + {{m|la|speciō}}, {{m|la|spiciō|t=to look, to see}}.<ref>{{R:OED Online|pos=n|id=3574110376}}</ref> {{surf|en|pro-|-spect}}. {{doublet|en|prospectus|prospekt}}. {{senseno|en|prospekt|cap=1}} is a {{semantic loan|en|ru|проспе́кт|nocap=1}}. The verb is from the noun.<ref>{{R:OED Online|pos=''v.''{{sup|2}}|noformat=1|id=6664283087}}</ref>\n\n====Noun====\n{{en-noun}}\n\n# The [[region]] which the [[eye]] [[overlook]]s at one [[time]]; a view; a scene; an outlook.\n#* {{RQ:Milton Paradise Lost|book=III|lines=543–552|passage=As when a Scout{{...}}Obtains the brow of ſome high-climbing Hill, / Which to his eye diſcovers unaware / The goodly '''proſpect''' of ſome forein land / Firſt-ſeen, or ſome renownd Metropolis / With gliſtering Spires and Pinnacles adornd, / Which now the Riſing Sun guilds with his beams.|year=1873}}\n# A picturesque or panoramic view; a landscape; hence, a sketch of a landscape.\n#* {{quote-book|en|date=1649-06-20|author=w:John Evelyn|editor=[[w:William Bray (antiquary)|William Bray]]|title=w:John Evelyn's Diary|volume=1|location=London|publisher=Henry Colburn|year_published=1850|page=251|pageurl=https://archive.org/stream/diarycorresponde01eveliala#page/251|passage=I went to Putney, and other places on the Thames, to take '''prospects''' in crayon, to carry into France, where I thought to have them engraved.}}\n#* {{quote-book|en|year=1815|author=w:Jane Austen|title=w:Emma| volume=III| section=chapter 6| passage=She felt all the honest pride and complacency which her alliance with the present and future proprietor could fairly warrant, as she viewed the respectable size and style of the building, its suitable, becoming, characteristic situation, low and sheltered—its ample gardens stretching down to meadows washed by a stream, of which the Abbey, with all the old neglect of '''prospect''', had scarcely a sight ...}}\n#* {{quote-journal|en|year=1947|month=January and February|author=O. S. Nock|title=\"The Aberdonian\" in Wartime|journal=Railway Magazine|page=7|text=The wide '''prospect''' up stream was grey and lowering, the long still-distant waterfront of Dundee, and the Fife shore were alike colourless, and there was ample evidence of rough weather not far ahead.}}\n# A [[position]] [[afford]]ing a [[fine]] [[view]]; a [[lookout]].\n#* {{RQ:Milton Paradise Lost|book=III|lines=77–79|passage=Him God beholding from his '''proſpect''' high, / Wherein paſt, preſent, future he beholds, / Thus to his onely Son forſeeing ſpake.|year=1873}}\n# A [[relative]] [[position]] of the front of a building or other structure; a face; a relative aspect.\n#* {{RQ|en|KJV|EZK|40:44|passage=Their '''prospect''' was toward the south.}}\n# The act of looking forward; foresight; anticipation.\n#* {{RQ:Locke Human Understanding|text=a very ill '''prospect''' of a future state}}\n#* {{quote-book|en|year=1663|author=w:John Tillotson|title=The Wisdom of being Religious\n|passage=Is he a prudent man as to his temporal estate, that lays designs only for a day, without any '''prospect''' to, or provision for, the remaining part of life?}}\n# The [[potential]] things that may come to pass, often favorable.\n#: {{syn|en|outcome|}}\n#* {{quote-book|en|title=Theory of the earth|page=166|author=w:James Hutton| year=1788| passage=The result, therefore, of this physical inquiry is, that we find no vestige of a beginning,— no '''prospect''' of an end.}}\n#* {{RQ:Churchill Celebrity|chapter=2|passage=We drove back to the office with some concern on my part at the '''prospect''' of so large a case. Sunning himself on the board steps, I saw for the first time Mr. Farquhar Fenelon Cooke. He was dressed out in broad gaiters and bright tweeds, like an English tourist, and his face might have belonged to Dagon, idol of the Philistines.}}\n#* {{quote-journal|en|date=1960 March|title=The Channel Tunnel Scheme|journal=Railway Magazine|page=148|text='''Prospects''' for the construction of a Channel tunnel now appear to be brighter than they have been for some time.}}\n#* {{quote-journal|en|date=September 2, 2011|author=Phil McNulty|work=BBC| title=Bulgaria 0-3 England|url=http://news.bbc.co.uk/sport2/hi/football/14770875.stm| passage=And a further boost to England's qualification '''prospects''' came after the final whistle when Wales recorded a 2-1 home win over group rivals Montenegro, who Capello's men face in their final qualifier.}}\n#* {{quote-journal|en|date=2013-06-07|author=w:Joseph Stiglitz| volume=188| issue=26| page=19| magazine=w:The Guardian Weekly| title=Globalisation is about taxes too|url=http://www.guardian.co.uk/commentisfree/2013/may/27/globalisation-is-about-taxes-too| passage=It is time the international community faced the reality: we have an unmanageable, unfair, distortionary global tax regime. [&hellip;] It is the starving of the public sector which has been pivotal in America no longer being the land of opportunity – with a child's life '''prospects''' more dependent on the income and education of its parents than in other advanced countries.}}\n# A [[hope]]; a [[hopeful]].\n#* {{RQ:Telegraph|date=November 10, 2011|author=Jeremy Wilson| title=England Under 21 5 Iceland Under 21 0: match report| url=http://www.telegraph.co.uk/sport/football/teams/england/8882713/England-Under-21-5-Iceland-Under-21-0-match-report.html| passage=The most persistent tormentor was {{w|Alex Oxlade-Chamberlain}}, who scored a hat-trick in last month’s corresponding fixture in Iceland. His ability to run at defences is instantly striking, but it is his clever use of possession that has persuaded some shrewd judges that he is an even better '''prospect''' than {{w|Theo Walcott}}.}}\n# {{lb|en|sports}} Any [[player]] whose rights are owned by a top-level professional [[team]], but who has yet to play a game for said team.\n# {{lb|en|sales}} A potential [[client]] or [[customer]].\n# {{lb|en|music}} The [[façade]] of an organ.\n# {{senseid|en|prospekt}} {{alternative spelling of|en|prospekt}}.\n#* {{RQ:NYT|date=20 July 1917|author=Harold Williams|title=Trouble’s Origin Obscure. Little Enthusiasm Shown by the Mutinous Soldiery.|url=https://www.nytimes.com/1917/07/20/archives/troubles-origin-obscure-little-enthusiasm-shown-by-the-mutinous.html|passage=PETROGRAD, July 17, (Evening.)—After a lull this morning disturbances began again about midday. Motor cars with machine guns appeared and fired volleys straight down the Nevsky and Liteiny '''Prospects''', causing a panic and wounding many persons.}}\n#* {{quote-journal|en|date=28 October 1917|author=w:Herman Bernstein|title=[[w:Vladimir Lenin|{{quote-gloss|Vladimir}} Lenin]]’s Outrages Had Petrograd in a State of Chaos{{nb...|Maximalists Try to Destroy Incriminating Evidence Against Them; Feared Publication of Relations With German Propagandists and Provocateurs}}|journal=w:The Philadelphia Inquirer|volume=177|issue=120|location=Philadephia, Pa.|publisher=The Philadelphia Inquirer Co.|section=news section|page=6|pageurl=https://www.newspapers.com/newspage/169021136/|column=3|oclc=10330394|passage=During the shooting on Nevsky and Liteiny '''prospects''' the rioters plundered shops and houses.}}\n#* {{RQ:Guardian|date=12 July 2008|author=w:Catriona Kelly|title=Russia with love|archiveurl=https://web.archive.org/web/20150916151013/https://www.theguardian.com/books/2008/jul/12/saturdayreviewsfeatres.guardianreview10|passage=On February 26 1803, a carriage and six draped in black cloth and accompanied by policemen, clergy, choirs and icon-bearers made its slow way from the Fountain Palace in St Petersburg, down Liteiny and Nevsky '''Prospects''' to the Alexander Nevsky Monastery, the premier burial ground in the city.}}\n\n=====Derived terms=====\n{{col|en\n|Mount Prospect\n|nonprospect\n|prospectless\n|Prospect Park\n|Prospect Vale\n|unqualified prospect\n}}\n\n=====Translations=====\n{{trans-top|region which the eye overlooks at one time}}\n* Armenian: {{t+|hy|տեսարան}}, {{t+|hy|տեսադաշտ}}\n* Belarusian: {{t+|be|вы́гляд|m}}\n* Bulgarian: {{t+|bg|изглед|m}}\n* Finnish: {{t+|fi|näkökenttä}}, {{t+|fi|näköala}}, {{t+|fi|näkymä}}\n* French: {{t+|fr|perspective|f}}\n* Galician: {{t+|gl|perspectiva|f}}\n* German: {{t+|de|Sicht}}, {{t+|de|Perspektive}}\n* Italian: {{t+|it|prospettiva|f}}\n* Occitan: {{t+|oc|perspectiva}}\n* Portuguese: {{t+|pt|perspectiva}}\n* Russian: {{t+|ru|вид|m}}\n* Spanish: {{t+|es|perspectiva|f}}\n* Ukrainian: {{t+|uk|ви́гляд|m}}\n{{trans-bottom}}\n\n{{trans-top|picturesque or panoramic view; landscape, sketch of landscape}}\n* Armenian: {{t+|hy|տեսարան}}\n* Belarusian: {{t+|be|вы́гляд|m}}\n* Bulgarian: {{t+|bg|гледка|f}}\n* Finnish: {{t+|fi|maisema}}\n* Galician: {{t+|gl|vista|f}}\n* German: {{t+|de|Aussicht}}, {{t+|de|Blick|m}}\n* Russian: {{t+|ru|вид|m}}\n* Spanish: {{t+|es|vista|f}}, {{t+|es|panorama|m}}\n* Ukrainian: {{t+|uk|ви́гляд|m}}\n{{trans-bottom}}\n\n{{trans-see|position affording a fine view|lookout}}\n\n{{trans-top|relative position of the front of a building or other structure; face}}\n* Finnish: {{t+|fi|julkisivu}}; {{t+|fi|kasvot|p}}\n* German: {{t+|de|Ausrichtung|f}}\n{{trans-bottom}}\n\n{{trans-top|act of looking forward; foresight; anticipation}}\n* Bulgarian: {{t+|bg|очакване|n}}\n* Finnish: {{t|fi|[[eteenpäin]] [[katsominen]]}}; {{t+|fi|näkymä}}\n* French: {{t+|fr|perspective}}\n* Galician: {{t|gl|expectativa|f}}\n* German: {{t+|de|Erwartung}}, {{t+|de|Chance}}, {{t+|de|Aussicht|f}}, {{t+|de|Hoffnung|f}}\n* Italian: {{t+|it|lungimiranza|f}}\n* Portuguese: {{t+|pt|expectativa}}\n* Russian: {{t+|ru|ожида́ние|n}}\n* Spanish: {{t+|es|expectativa|f}}, {{t+|es|prospección|f}}, {{t+|es|prospectiva|f}}\n{{trans-bottom}}\n\n{{trans-top|potential things that may come to pass, usually favorable}}\n* Arabic: {{t|ar|توقع}}, {{t|ar|احتمال}}, {{t|ar|أمل}}, {{t+|ar|إِمْكَانِيَّة}}\n* Armenian: {{t+|hy|հեռանկար}}\n* Belarusian: {{t|be|пэрспэкты́ва|f}}\n* Bulgarian: {{t+|bg|перспектива|f}}\n* Catalan: {{t|ca|prospeccions}}\n* Czech: {{t+|cs|vyhlídka|f}}\n* Dutch: {{t+|nl|vooruitzicht|n}}\n* Finnish: {{t+|fi|mahdollisuus}}, {{t+|fi|näkymä}}, {{t|fi|tulevaisuudennäkymä}}\n* French: {{t+|fr|perspective|f}}\n* Galician: {{t|gl|expectativa|f}}, {{t+|gl|perspectiva|f}}\n* German: {{t+|de|Aussicht|f}}, {{t+|de|Perspektive|f}}, {{t+|de|Erwartung|f}}, {{t+|de|Zukunftsaussicht|f}}\n* Greek: {{t+|el|προοπτική|f}}\n* Hungarian: {{t+|hu|kilátás}}\n* Italian: {{t+|it|possibilità|f}}, {{t+|it|eventualità|f}}\n* Japanese: {{t+|ja|見通し|tr=mitoushi}}\n* Polish: {{t+|pl|perspektywa|f}}\n* Portuguese: {{t+|pt|expectativa|f}}\n* Russian: {{t+|ru|перспекти́ва}}\n* Scottish Gaelic: {{t|gd|dùil|f}}\n* Spanish: {{t+|es|perspectiva|f}}, {{t+|es|expectativa|f}}, {{t+|es|porvenir|m}}, {{t+|es|prospecto|m}}, {{t+|es|prospectiva|f}}\n* Ukrainian: {{t|uk|перспекти́ва|f}}\n{{trans-bottom}}\n\n{{trans-top|hope, hopeful}}\n* Bulgarian: {{t+|bg|надежда|f}}\n* Finnish: {{t+|fi|toivo}}\n* German: {{t+|de|Hoffnung|f}}, {{t+|de|Talent|n}}, {{t+|de|Kandidat|m}}\n* Russian: {{t+|ru|наде́жда|f}}\n{{trans-bottom}}\n\n{{trans-top|sports: player whose rights are owned by a top-level professional team, but who has yet to play a game for said team}}\n* Finnish: {{t+|fi|varaus}}\n{{trans-bottom}}\n\n{{trans-top|music: façade of an organ}}\n* Finnish: {{t|fi|julkisivupillistö}}, {{t+|fi|julkisivu}}\n* German: {{t+|de|Ansicht|f}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|intransitive}} To search, as for [[gold]].\n#* {{quote-book\n|en\n|year=1904\n|author=w:M. A. Stein\n|chapter=A Journey of Geographical and Archaeological Exploration in Chinese Turkestan\n|title=Annual report of the Board of Regents of the Smithsonian Institution 1903\n|url=https://archive.org/details/annualreportofbo1903smith/\n|location=[[Washington, D.C.]]\n|publisher=w:Government Printing Office\n|pages=762–763\n|OCLC=860997481\n|pageurl=https://archive.org/details/annualreportofbo1903smith/page/762/\n|passage=Among the ancient sites in the Taklamakan Desert which are frequented by Khotan \"treasure seekers,\" and which the '''prospecting''' parties sent out by me had visited, none seemed to offer better opportunities for systematic excavations than the one known to them as Dandan-Uilik.}}\n# {{lb|en|geology|mining}} To determine which minerals or metals are present in a location.\n\n=====Derived terms=====\n{{col|en|bioprospect|prospector|unprospected\n}}\n\n=====Translations=====\n{{trans-top|to search, as for gold}}\n* Bulgarian: {{t+|bg|търся}}\n* Catalan: {{t|ca|[[fer]] [[prospecció|prospeccions]]}}\n* Finnish: {{t+|fi|etsiä}}\n* French: {{t+|fr|prospecter}}\n* German: {{t+|de|schürfen}}\n* Māori: {{t|mi|haurapa}}\n* Polish: {{t+|pl|poszukiwać}}\n* Portuguese: {{t+|pt|garimpar}}\n* Russian: {{t+|ru|иска́ть|impf}}\n* Spanish: {{t+|es|catear}}\n{{trans-bottom}}\n\n{{trans-top|to determine which minerals or metals are present in a location}}\n* Arabic: {{t+|ar|تَنْقِيب|m}}\n* Bulgarian: {{t+|bg|проучвам}}\n* Catalan: {{t+|ca|prospectar}}\n* Chinese:\n*: Mandarin: {{t+|cmn|勘探|tr=kāntàn}}\n* French: {{t+|fr|prospecter}}\n* Portuguese: {{t|pt|prospectar}} {{q|Brazil}}\n* Russian: {{t+|ru|разве́дка|f}}\n* Spanish: {{t+|es|prospectar}}\n* Swedish: {{t+|sv|prospektera}}\n* Turkish: {{t+|tr|aramak}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/prospect",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];
