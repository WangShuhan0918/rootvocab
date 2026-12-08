/**
 * 组批次 group-42（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "distinguish",
    "surface": "distinguish",
    "ipa": {
      "uk": "/dɪˈstɪŋ.ɡwɪʃ/",
      "us": "/dɪˈstɪŋ.ɡwɪʃ/"
    },
    "pos": "v",
    "rootIds": [
      "stingu"
    ],
    "cefr": "B1",
    "frequencyRank": 1700,
    "difficulty": 2,
    "gloss": "区分，辨别；使有别于",
    "decomposition": [
      {
        "form": "disting",
        "lemma": "stinguo",
        "type": "root",
        "lang": "latin",
        "coreImage": "熄灭·区隔",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "disting-（拉丁 stinguō「熄灭、区隔」的英语化词干，本身含前缀 di-/dis-「apart 分开」）：dis-「分开」+ stinguō「区隔、划开」→ 把…从其余事物中分开区隔 → 区分、辨别；“使…有别于”是同一区隔动作的使役用法",
    "mnemonic": "鉴宝师把两枚铜钱并排放在灯下，一枚边缘有锈斑一枚没有——他要做的就是 dis(分开) stingu(区隔)：把它们分清楚，这个动作就是 distinguish",
    "examples": [
      {
        "en": "It is surprisingly hard to distinguish the twins on the phone when they both whisper.",
        "zh": "两人在电话里都压低声音时，很难分辨出谁是谁。"
      }
    ],
    "collocations": [
      "distinguish between A and B",
      "distinguish right from wrong",
      "difficult to distinguish"
    ],
    "synonyms": [
      "tell apart",
      "differentiate",
      "discriminate",
      "tell one from another"
    ],
    "antonyms": [
      "confuse",
      "mix up"
    ],
    "cognates": [
      "distinct",
      "extinct",
      "extinguish",
      "instinct"
    ],
    "irregularities": [
      "root-teaching-required：distinguish 是 stinguo「熄灭·区隔」根 B1 动词入口，也是本根机械池唯一的 harvest 词——disting-（dis-「分开」+ stinguō「区隔」）把“区分、辨别”还原成“把…分开区隔”，学生由此抓住 stingu- = 区隔/掐灭，再进 distinct(区隔后的) / extinct(掐灭后的) / extinguish(掐灭) / instinct(被激起的) 就有统一抓手。",
      "词源引文：distinguish < 中古英语 distingwen < 古法语 distinguer < 拉丁 distinguo, distinguere「to separate, divide, set off, adorn, literally mark off」= di-, dis-「apart」+ stinguo, stinguere；cache 并注 related to stink、compare extinguish。",
      "构词注记：cache 原文 literally mark off「字面即划线隔开」——distinguish 的“区分”就是字面意义的“划开”，与 extinguish 的“掐灭”同出 stinguō，靠前缀 dis-/ex- 分家。",
      "词频注记：frequencyRank 1700 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'distinguish'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|distingwen}}, from {{der|en|fro|distinguer}}, from {{der|en|la|distinguo|distinguere|to separate, divide, distinguish, set off, adorn, literally mark off}}, from {{m|la|di-}}, {{m|la|dis-||apart}} + {{m|la|stinguo|stinguere}}, related to {{cog|en|stink}}. Compare {{m|en|extinguish}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/distinguish",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "distinct",
    "surface": "distinct",
    "ipa": {
      "uk": "/dɪˈstɪŋkt/",
      "us": "/dɪˈstɪŋkt/"
    },
    "pos": "adj",
    "rootIds": [
      "stingu"
    ],
    "cefr": "B1",
    "frequencyRank": 2100,
    "difficulty": 2,
    "gloss": "截然不同的，明显有别的；清晰分明的",
    "decomposition": [
      {
        "form": "distinct",
        "lemma": "stinguo",
        "type": "root",
        "lang": "latin",
        "coreImage": "熄灭·区隔",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "distinct-（拉丁 distinguere 的完成被动分词 distinctus「被区隔开的」的词干，含 dis-「apart 分开」）：dis-「分开」+ stinguō → 被区隔开、与其余分开的 → 截然不同的、明显有别的；界限划得清清楚楚的 → 清晰分明的",
    "mnemonic": "桌上两堆豆子，一堆全红一堆全黑，中间那道缝一眼可见——被 dis(分开) 区隔得清清楚楚的状态，就是 distinct",
    "examples": [
      {
        "en": "The two species are distinct enough that they never interbreed in the wild.",
        "zh": "这两个物种差异明显，在野外从不杂交。"
      }
    ],
    "collocations": [
      "distinct advantage",
      "distinct possibility",
      "distinct from",
      "a distinct style"
    ],
    "synonyms": [
      "different",
      "distinguishable",
      "clear-cut",
      "discrete",
      "noticeable"
    ],
    "antonyms": [
      "similar",
      "identical",
      "ambiguous",
      "vague"
    ],
    "cognates": [
      "distinguish",
      "extinct",
      "extinguish",
      "instinct"
    ],
    "irregularities": [
      "root-teaching-required：distinct 是 stinguo「熄灭·区隔」根 B1 形容词入口，也是本根 claude-fallback 词——distinctus 是 distinguer 的完成被动分词，把“截然不同的”还原成“被区隔开的状态”，学生由此看到 stingu- 的“区隔”义从动词 distinguish 到形容词 distinct 的形态传递，再进 extinct / extinguish / instinct 就能按前缀分家。",
      "词源引文：distinct < 中古英语 distincte（distincten「to distinguish, discern」的过去分词）< 古法语 destincter < 拉丁 distinctus，distinguere 的完成被动分词；cache 注 see distinguish。",
      "形近辨析：distinct（截然不同的）与 extinct（灭绝的）、instinct（本能）共享 -stinct- 但前缀不同——dis- 区隔、ex- 掐灭、in- 激起；distinct 只保留“区隔”义，与“熄灭”无涉。",
      "词频注记：frequencyRank 2100 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'distinct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|distincte}}, past participle of {{m|enm|distincten||to distinguish, discern}}, from {{der|en|fro|destincter}}, from {{der|en|la|distinctus}}, past participle of {{m|la|distinguere||to distinguish}}; see {{m|en|distinguish}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/distinct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "extinct",
    "surface": "extinct",
    "ipa": {
      "uk": "/ɪkˈstɪŋkt/",
      "us": "/ɪkˈstɪŋkt/"
    },
    "pos": "adj",
    "rootIds": [
      "stingu"
    ],
    "cefr": "B1",
    "frequencyRank": 4200,
    "difficulty": 1,
    "gloss": "（物种）灭绝的；（火、光）熄灭的",
    "decomposition": [
      {
        "form": "extinct",
        "lemma": "stinguo",
        "type": "root",
        "lang": "latin",
        "coreImage": "熄灭·区隔",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "extinct-（拉丁 extinguō「掐灭」的完成被动分词 extīnctus「被掐灭的」的词干，含 ex-「out 向外、彻底」）：ex-「彻底掐掉」+ stinguō「掐灭」→ 被彻底掐灭、不再存在的 → （物种）灭绝的；（火、光）已熄灭的",
    "mnemonic": "博物馆里恐龙骨架下挂着“6600 万年前”的牌子——那个物种被 ex(彻底) + stingu(掐灭) 彻底掐掉，再也点不着了，就是 extinct",
    "examples": [
      {
        "en": "Experts fear the giant panda will become extinct if its bamboo forest keeps shrinking.",
        "zh": "专家担心，如果竹林继续萎缩，大熊猫将会灭绝。"
      }
    ],
    "collocations": [
      "an extinct species",
      "an extinct volcano",
      "long extinct",
      "declare extinct"
    ],
    "synonyms": [
      "vanished",
      "no longer living",
      "dead and gone"
    ],
    "antonyms": [
      "living",
      "surviving",
      "extant"
    ],
    "cognates": [
      "distinguish",
      "distinct",
      "extinguish",
      "instinct"
    ],
    "irregularities": [
      "root-teaching-required：extinct 是 stinguo「熄灭·区隔」根 B1 形容词入口，claude-fallback 词——extīnctus 是 extinguō 的完成被动分词，把“灭绝的”还原成“被掐灭的状态”，学生由此抓住 ex- + stingu-「彻底掐灭」，与 extinguish(掐灭的动作) 构成一动一静的同根对照，再进 distinct / instinct 就能按前缀分家。",
      "词源引文：extinct < 中古英语 extinct「eliminated, eradicated, extinguished」< 拉丁 extīnctus / exstīnctus「extinguished, quenched; destroyed, killed; made extinct」，exstinguō「to extinguish, put out, quench; figurative abolish, destroy, kill」的完成被动分词，由 ex-「away」+ stinguere 构成；cache 注 doublet extinguish。",
      "多义注记：extinct 两义同根同构——“物种灭绝”是“生命之火被掐灭”，“火山熄灭”是“火被掐灭”，都是 ex- + stinguō 的结果；与 extinct volcano（死火山）对照的是 active / dormant volcano。",
      "词频注记：frequencyRank 4200 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'extinct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{word|en|ine|h₁éǵʰs}}{{root|en|ine-pro|*stengʷ-}}\nFrom Late {{inh|en|enm|extinct|t=eliminated, eradicated, extinguished}},<ref>{{R:MED Online|pos=ppl|id=MED15040}}</ref> from {{der|en|la|extīnctus}}, {{m|la|exstīnctus|t=extinguished, quenched; destroyed, killed; made extinct}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}}s of {{m|la|extinguō}}, {{m|la|exstinguō|t=to extinguish, put out, quench; (''figurative'') to abolish; to destroy, kill}},<ref>Compare {{R:OED Online|pos=adj|id=1126648025|date=March 2024|nodot=1}}; {{R:Lexico|pos=adj}}</ref> from {{m|la|ex-|pos={{glossary|prefix}} meaning ‘away; out’}} + {{m|la|stinguō|t=to extinguish, put out, quench}} (from {{der|en|ine-pro|*stengʷ-|t=to push}}). The Middle English word displaced {{noncog|enm|aqueint}}, {{m|enm|aquenched|t=extinct; extinguished}}. {{doublet|en|extinguish}}.\n\n====Adjective====\n{{en-adj|-}}\n\n# {{lb|en|archaic}} Of [[fire#Noun|fire]], etc.: [[no longer]] [[alight#Adjective|alight]]; of a [[light#Noun|light]], etc.: no longer [[shine#Verb|shining]]; [[extinguished#Adjective|extinguished]], [[quenched#Adjective|quenched]].\n#: {{ant|en|alight|burning}}\n#: {{ux|en|Edward’s cigarillo was '''extinct''' by the time he had finished talking.}}\n#* {{RQ:Cowper Task|page=256|passage=Ah pleaſant proof! / That piety has ſtill in human hearts / Some place, a ſpark or tvvo not yet '''extinct'''.}}\n#* {{RQ:Landon Francesca Carrara|volume=I|page=311|passage=Most of the lamps were '''extinct''', but they glittered golden in the morning light, and in some few a pale white flame yet struggled with day.}}\n# {{lb|en|figurative}}\n## Of [[feeling#Noun|feelings]], a [[person#Noun|person]]'s [[spirit#Noun|spirit]], a [[state of affairs]], etc.: [[put out]], as if like a fire; quenched, [[suppress]]ed.\n##* {{RQ|en|KJV|JOB|17:1|passage=My breath is corrupt, my dayes are '''extinct''', the graues ''are ready'' for me.|column=2|page=628}}\n##* {{RQ|en|KJV|ISA|43:15-17|passage=I ''am'' the {{smallcaps|Lord}}, your holy one, the Creatour of Iſrael, your King. {{...}} Which bringeth foorth the charet and horſe, the armie and the power: they ſhall lie downe together, they ſhall not rise: they are '''extinct''', they are quenched as towe.|column=1|page=798}}\n##* {{RQ:Disraeli Vivian Grey|volume=III|chapter=XII|page=236|passage=Conversation seemed nearly '''extinct''', and yet neither offered to turn back.}}\n##* {{RQ:Scott Canongate 2|volume=III|chapter=I|page=19|passage=I knew at Paris a criminal condemned to die by the halter, {{...}} He was cut down, and given to his friends before life was '''extinct''', and I had the good fortune to recover him.}}\n## Of [[custom#Noun|customs]], [[idea]]s, [[law#Noun|laws]] and [[legal#Adjective|legal]] [[right#Noun|rights]], [[office#Noun|offices]], [[organization]]s, [[language]]s, etc.: no longer [[existing#Adjective|existing]] or [[in use]]; [[defunct#Adjective|defunct]], [[discontinued#Adjective|discontinued]], [[obsolete#Adjective|obsolete]]; specifically, of a [[title#Noun|title]] of [[nobility]]: no longer having any person [[qualified#Adjective|qualified]] to [[hold#Verb|hold]] it.\n##: {{syn|en|Thesaurus:obsolete}}\n##: {{ant|en|inextinct<q:archaic>|unextinct|Thesaurus:active}}\n##: {{ux|en|Luckily, such ideas about race are '''extinct''' in current sociological theory.}}\n##: {{ux|en|The title became '''extinct''' when the last baron died.}}\n##* {{RQ:Speed Historie of Great Britaine|book=9|chapter=[[w:Edward I of England|Edward the First]],{{nb...|Lord of Ireland, and Duke of Aquitaine, &c. The Fortie-seaventh Monarch of England, His Raigne, Acts, and Issue.}}|page=652|column=2|para=23|passage=[King Edward] as being deſcended of the eldeſt Daughter of [[w:David, Earl of Huntingdon|''Dauid'', Earle of ''Huntingdon'']], a yonger ſonne of [[w:Henry of Scotland|[Henry of] ''Scotland'']]; vvhoſe iſſue (the line of the elder brother being '''extinct''') vvas to inherite, vvithout queſtion.}}\n##* {{RQ:Coke Institutes|part=1|chaptertitle=Of Warrantie|book=3|section=733|folio=384|verso=1|passage=[I]f the father bee infeoffed with warrantie to him and his heyres, the father infeoffeth his eldeſt ſon with warrantie and dieth, the Law giueth to the ſonne aduantage of the Warrantie made to his father, becauſe by act in Law the Warrantie betweene the father and the ſonne is '''extinct'''.}}\n##* {{RQ:Hobbes Leviathan|chapter=Of Those Things that Weaken, or Tend to the Dissolution of a Common-wealth|page=174|passage=[W]hen the Povver of an Aſſembly is once ſuppreſſed, the Right of the ſame periſheth utterly; becauſe the Aſſembly it ſelfe is '''extinct'''; and conſequently, there is no poſſibility for the Soveraignty to re-enter.}}\n##* {{RQ:Ayliffe Juris Canonici|chapter=Of Ecclesiastical Censures, and the Division thereof|page=156|passage=An Eccleſiaſtical Cenſure is tvvofold; the one inflicted by Lavv; and the other inflicted by Man. {{...}} Some ſay, That a Cenſure ''ab Homine'', ceaſes on the Death of the Perſon, that pronounced the ſame; but a Cenſure inflicted ''à Jure'' continues, tho' ſuch Lavv be '''extinct''', or the Lavv-giver removed from his Office.}}\n##* {{RQ:Macaulay History of England|volume=I|chapter=V|page=36|passage=The hatred with which he &#91;{{w|George Jeffreys, 1st Baron Jeffreys}}&#93; was regarded by the people of Somersetshire has no parallel in our history. {{...}} When he had been many years dead, when his name and title were '''extinct''', his granddaughter, the Countess of Pomfret &#91;{{w|Henrietta Louisa Fermor}}&#93;, travelling along the western road, was insulted by the populace, and found that she could not safely venture herself among the descendants of those who had witnessed the bloody assizes.}}\n##* {{quote-journal|en|author=[[w:H. C. Casserley|H[enry] C[yril] Casserley]]|title=Crane Engines|journal=w:The Railway Magazine|location=London|publisher=Tothill Press|month=October|year=1951|page=660|issn=0033-8923|oclc=1256058197|passage=The withdrawal in past months of the former North London Railway locomotive from Bow, and one of the three ''ex''-Great Eastern engines from Stratford works, indicates that the crane locomotive will soon be '''extinct''' on British Railways.}}\n##* {{quote-journal|en|journal=[[w:Modern Railways|Trains Illustrated]]|location=London|publisher=w:Ian Allan Publishing|month=January|year=1961|section=photograph caption|page=59|issn=0141-9935|oclc=35845948|passage=The ex-G.C. Class A5 4-6-2T, of which No. 69820 was one, is now '''extinct'''.}}\n##* {{quote-book|en|author=[[w:Andrew Radford (linguist)|Andrew Radford]]|chapter=Other Phrases|title=Transformational Grammar: A First Course|series=Cambridge Textbooks in Linguistics|location=Cambridge, Cambridgeshire&#59; New York, N.Y.|publisher=w:Cambridge University Press|year=1988|year_published=1989|page=275|pageurl=https://archive.org/details/transformational00radf/page/275/mode/1up|isbn=978-0-521-34506-4|passage=Indeed the very fact that the English spelling system writes ''in there'' as two words but ''therein'' as one word might be taken as suggesting that only the former is a productive syntactic construction in Modern English, the latter being a now '''extinct''' construction which has left behind a few fossil remnants in the form of compound words such as ''thereby''.}}\n## {{senseid|en|biology adj}}{{lb|en|biology}} Of an [[animal]] or [[plant#Noun|plant]] [[species]] or group of species, a [[group]] of [[person#Noun|people]], a [[family#Noun|family]], etc., having no living members, representatives, or descendants. {{tea room sense|en|y=2025|m=November}}\n##: {{syn|en|Thesaurus:inexistent}}\n##: {{ant|en|extant|inextinct<q:archaic>|living|nonextinct|unextinct|Thesaurus:existent}}\n##: {{ux|en|Dinosaurs have been '''extinct''' for millions of years.}}\n##* {{RQ:Defoe Crusoe|page=331|passage=I vvent dovvn aftervvards into ''Yorkſhire''; but my Father vvas dead, and my Mother, and all the Family '''extinct''', except that I found tvvo Siſters, and tvvo of the Children of one of my Brothers; {{...}}}}\n##* {{RQ:Macaulay History of England|volume=I|chapter=III|page=312|passage=[M]any breeds, now '''extinct''' or rare, both of quadrupeds and birds, were still common.}}\n##* {{RQ:Darwin Origin of Species|page=6|passage=I am fully convinced that species are not immutable; but that those belonging to what are called the same genera are lineal descendants of some other and generally '''extinct''' species, in the same manner as the acknowledged varieties of any one species are the descendants of that species.}}\n##* {{quote-video game|en|developer=w:BioWare|title=w:Mass Effect 3|location=Redwood City, Calif.|publisher=w:Electronic Arts|year=2012|system=P.C.|scene=Citadel|oclc=962368035|passage=Wrex: And before you die, I want you to know I'm calling off our support for Earth! If my people go '''extinct''', so do yours!}}\n##* {{quote-journal|en|author=Antara|title=11 Indigenous Languages Declared Extinct: Education Ministry|magazine=w:Jakarta Globe|url=https://jakartaglobe.id/news/11-indigenous-languages-declared-extinct-education-ministry|date=2024-03-08|passage=Muksin specifically mentioned 11 '''extinct''' indigenous languages, such as Tandia and Mawes in West Papua and Papua, along with Kajeli, Piru, Moksela, Palumata, Ternateno, Hukumina, Hoti, Serua, and Nila in different areas of Maluku.|archiveurl=https://web.archive.org/web/20260207171751/https://jakartaglobe.id/news/11-indigenous-languages-declared-extinct-education-ministry|archivedate=7 February 2026}}\n##* {{RQ:en:CNN|author=Katie Hunt|title=Scientists say they have resurrected the dire wolf|url=https://www.cnn.com/2025/04/07/science/dire-wolf-de-extinction-cloning-colossal/index.html|date=2025-04-07|passage=The result is essentially a hybrid species similar in appearance to its '''extinct''' forerunner.|archiveurl=https://web.archive.org/web/20261010003052/https://www.cnn.com/2025/04/07/science/dire-wolf-de-extinction-cloning-colossal/index.html|archivedate=10 October 2026}}\n## {{lb|en|geology}} Of a [[geological]] [[feature#Noun|feature]]: no longer [[active#Adjective|active]]; specifically, of a [[volcano#Noun|volcano]]: no longer [[erupt]]ing.\n##: {{syn|en|Thesaurus:dead}}\n##: {{ant|en|active|dormant|nonextinct|unextinct}}\n##: {{ux|en|Most of the volcanos on this island are now '''extinct'''.}}\n##: {{ux|en|They found the sites of '''extinct''' geysers.}}\n## {{lb|en|nuclear physics}} Of a [[radioisotope]]: no longer [[occur]]ring [[primordially]] due to having [[decay#Verb|decayed]] away [[completely]], because it has a [[relatively]] [[short#Adjective|short]] [[half-life]].\n## {{lb|en|obsolete}} Of a person: [[dead#Adjective|dead]]; also, [[permanently]] [[separate#Verb|separated]] from others.\n##* {{RQ:John Heywood Four PP|sig=D.iii.|page=68|passage=[H]e may at lybertie / Paſſe ſaue without hys ieopardy / Tyll that he be from vs '''extyncte''' / And clerely out of helles precincte}}\n\n=====Derived terms=====\n{{col|en|coextinct|extinctic|extinctness|extinctor|extinctual|extincture|nonextinct|pseudoextinct|semiextinct|unextinct\n|extinct language\n|extinctness\n|inextinct<ll:archaic>\n|nonextinct\n|semiextinct\n|unextinct\n}}\n\n=====Related terms=====\n{{col3|en\n|distinct\n|extinction\n|extinctive\n|extinctively\n|extinguish\n|nonextinction\n|semiextinction\n}}\n\n=====Translations=====\n{{trans-top-also|of fire, etc.: no longer alight; of a light, etc.: no longer shining|extinguished|quenched}}\n* Armenian: {{t+|hy|հանգած}}, {{t|hy|մարած}}\n* Azerbaijani: {{t|az|sönmüş}}\n* Bulgarian: {{t+|bg|изгаснал}}\n* Catalan: {{t+|ca|extint}}\n* Dutch: {{t+|nl|uit}}, {{t+|nl|uitgedoofd}}\n* Finnish: {{t+|fi|sammunut}}\n* French: {{t+|fr|éteint}}\n* German: {{t+|de|erloschen}}\n* Hebrew: {{t+|he|כבוי|tr=kavuy}}\n* Hungarian: {{t|hu|elhamvadt}}, {{t+|hu|kialudt}}\n* Indonesian: {{t+|id|mati}}, {{t+|id|padam}}\n* Japanese: {{t+|ja|消える|alt=消えた|tr=きえた, kieta}}\n* Korean: {{t|ko|멸종된}}\n* Lithuanian: {{t|lt|užgesęs|m}}\n* Macedonian: {{t|mk|изумрен}}\n* Polish: {{t|pl|wygasły|m}}, {{t|pl|zagasły|m}}\n* Portuguese: {{t+|pt|apagado}}, {{t|pt|extinguido}}\n* Russian: {{t+|ru|поту́хший}}, {{t+|ru|уга́сший}}\n* Spanish: {{t+|es|extinto}}\n* Swedish: {{t+|sv|släckt}}, {{t+|sv|slocknad}}\n* Turkish: {{t+|tr|söndürülmek}}\n* Ukrainian: {{t|uk|згаслий|pf}}\n{{trans-bottom}}\n\n{{trans-top-also|of feelings, a person’s spirit, a state of affairs, etc.: put out, as if like a fire|quenched|suppressed}}\n* Finnish: {{t|fi|hiipunut}}\n* Macedonian: {{t-needed|mk}}\n{{trans-bottom}}\n\n{{trans-top-also|of customs, offices, etc.: no longer existing or in use; of a title of nobility: no longer having any person qualified to hold it|defunct|discontinued|obsolete}}\n* Dutch: {{t|nl|in onbruik}}\n* Finnish: {{t+|fi|kadonnut}}, {{t+|fi|poistunut}}\n* Hungarian: {{t+|hu|megszűnt}}\n* Japanese: {{t+|ja|廃れる|alt=廃れた|tr=すたれた, sutareta}}\n* Lithuanian: {{t|lt|nebenaudojamas|m}}, {{t|lt|išnykęs|m}}\n* Macedonian: {{t-needed|mk}}\n* Polish: {{t+|pl|martwy|m}}\n* Portuguese: {{t+|pt|obsoleto}}, {{t+|pt|ultrapassado}}\n* Russian: {{t+|ru|устаре́вший}}\n* Swedish: {{t+|sv|utdöd}}\n{{trans-bottom}}\n\n{{trans-top|of an animal or plant species, a class of people, a family, etc.: having died out completely; no longer in existence}}\n* Arabic: {{t|ar|مُنْقَرِض|m}}\n* Armenian: {{t|hy|վերացած}}\n* Azerbaijani: {{t|az|nəsli kəsilmiş}}, {{t|az|münqəriz}} {{q|archaic}}\n* Bengali: {{t+|bn|নাস্তানাবুদ}}\n* Bulgarian: {{t+|bg|измрял}}\n* Catalan: {{t+|ca|extint}}\n* Czech: {{t+|cs|vyhynulý|m}}, {{t|cs|vymřelý|m}}\n* Danish: {{t|da|uddød}}\n* Dutch: {{t+|nl|uitgestorven}}\n* Esperanto: {{t|eo|formortinta}}\n* Faroese: {{t|fo|útdeyður}}\n* Finnish: {{t|fi|[[sukupuutto]]on [[kuollut]]}} {{qualifier|of a species}}\n* French: {{t+|fr|éteint}}, {{t+|fr|disparu}}\n* Galician: {{t|gl|extinto}}\n* German: {{t+|de|aussterben|alt=ausgestorben}}\n* Hawaiian: {{t|haw|halapohe}}, {{t|haw|make}}, {{t|haw|nalowale}}\n* Hebrew: {{t|he|נכחד|tr=nikḥád}}\n* Hindi: {{t|hi|विलुप्त}}\n* Hungarian: {{t+|hu|kihalt}}\n* Indonesian: {{t+|id|punah}}\n* Japanese: {{t+|ja|死に絶える|alt=死に絶えた|tr=しにたえた, shunitaeta}}, {{t+|ja|絶滅|alt=絶滅した|tr=ぜつめつした, zetsumetsu shita}}\n* Korean: {{t|ko|멸종된}}, {{t|ko|멸종한}}\n* Lithuanian: {{t|lt|išnykęs|m}}\n* Malay: {{t+|ms|pupus}}\n* Norwegian:\n*: Bokmål: {{t|nb|utdødd}}\n*: Nynorsk: {{t|nn|utdødd}}, {{t|nn|utdøydd}}\n* Persian: {{t+|fa|منقرض|tr=monqarez}}\n* Polish: {{t+|pl|wymarły|m}}\n* Portuguese: {{t+|pt|extinto}}\n* Russian: {{t+|ru|вы́мерший}}\n* Slovak: {{t|sk|vymretý}}, {{t+|sk|vyhynutý}}\n* Spanish: {{t+|es|extinto}}\n* Swedish: {{t+|sv|utdöd}}\n* Thai: {{t+|th|สูญพันธุ์}}\n* Ukrainian: {{t|uk|ви́мерлий}}\n* Welsh: {{t+|cy|diflanedig}}\n* Yiddish: {{t|yi|אויסגעשטאָרבן}}\n{{trans-bottom}}\n\n{{trans-top|of a geological feature: no longer active; of a volcano: no longer erupting}}\n* Bulgarian: {{t+|bg|изгаснал}}\n* Catalan: {{t+|ca|extint}}\n* Czech: {{t|cs|vyhaslý|m}}\n* Dutch: {{t+|nl|dood}}, {{t+|nl|slapend}}, {{t+|nl|uitgedoofd}}\n* Finnish: {{t+|fi|sammunut}}\n* Galician: {{t|gl|extinto}}\n* German: {{t+|de|erloschen}}\n* Hebrew: {{t+|he|כבוי|tr=kavuy}}\n* Hungarian: {{t+|hu|kialudt}}\n* Indonesian: {{t+|id|mati}}\n* Japanese: {{t+|ja|死ぬ|alt=死んだ|tr=しんだ, shinda}}\n* Lithuanian: {{t|lt|užgesęs|m}}\n* Malay: {{t+|ms|mati}}\n* Polish: {{t|pl|wygasły|m}}\n* Portuguese: {{t+|pt|extinto}}\n* Russian: {{t+|ru|поту́хший}}\n* Spanish: {{t+|es|extinto}}\n* Swedish: {{t+|sv|slocknad}}\n* Welsh: {{t+|cy|marw}}\n{{trans-bottom}}\n\n{{trans-top|of a radioisotope: no longer occurring primordially due to having decayed away completely}}\n* Finnish: {{t+|fi|hävinnyt}}\n* Macedonian: {{t-needed|mk}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/extinct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "extinguish",
    "surface": "extinguish",
    "ipa": {
      "uk": "/ɪkˈstɪŋ.ɡwɪʃ/",
      "us": "/ɪkˈstɪŋ.ɡwɪʃ/"
    },
    "pos": "v",
    "rootIds": [
      "stingu"
    ],
    "cefr": "B2",
    "frequencyRank": 6500,
    "difficulty": 2,
    "gloss": "扑灭（火）；使终结，废除",
    "decomposition": [
      {
        "form": "extinguish",
        "lemma": "stinguo",
        "type": "root",
        "lang": "latin",
        "coreImage": "熄灭·区隔",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "extinguish-（拉丁 ex-「out 向外、彻底」+ stinguō「to put out, quench 掐灭」的英语化词干 extinguō）：ex-「向外掐掉」+ stinguō「掐灭」→ 把火向外掐掉 → 扑灭；把某事物彻底掐掉 → 使终结、废除",
    "mnemonic": "消防员把湿毛毯盖在着火的油锅上，火苗被 ex(向外压) + stingu(掐) 两下就没了——这个动作就是 extinguish",
    "examples": [
      {
        "en": "Firefighters struggled for hours to extinguish the blaze in the warehouse.",
        "zh": "消防员奋战数小时才扑灭仓库里的大火。"
      }
    ],
    "collocations": [
      "extinguish a fire",
      "extinguish a cigarette",
      "extinguish all hope",
      "fully extinguished"
    ],
    "synonyms": [
      "put out",
      "quench",
      "douse",
      "snuff out",
      "stamp out"
    ],
    "antonyms": [
      "ignite",
      "light",
      "kindle",
      "spark"
    ],
    "cognates": [
      "distinguish",
      "distinct",
      "extinct",
      "instinct"
    ],
    "irregularities": [
      "root-teaching-required：extinguish 是 stinguo「熄灭·区隔」根 B2 动词入口，claude-fallback 词——整词直接对应拉丁 extinguō = ex-「out」+ stinguō「to put out」，是本根“掐灭”本义最透明的英语化身，学生由此锁定 stingu- = 掐灭，再进 extinct(被掐灭的) / instinct(被激起的，同动词反前缀) / distinct(被区隔的) 就能一张前缀表管住全根。",
      "词源引文：extinguish 借自拉丁 extinguo「to put out what is burning, quench, extinguish, deprive of life, destroy, abolish」= ex「out」+ stinguo, stinguere「to put out, quench, extinguish」；cache 注 doublet extinct。",
      "拼写与同根辨析：extinguish 与 instinct 同出 stinguō 但前缀方向相反——ex- 把火掐灭、in- 把冲动激起，一灭一燃；与 distinct/extinct 的 -stinct- 相比，extinguish 保留动词词干 extingu-（+ -ish 动词尾）。",
      "词频注记：frequencyRank 6500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'extinguish'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|la|extinguo||to put out (what is burning), quench, extinguish, deprive of life, destroy, abolish}}, from {{m|la|ex||out}} + {{m|la|stinguo|stinguere|to put out, quench, extinguish}}. {{doublet|en|extinct}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/extinguish",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "instinct",
    "surface": "instinct",
    "ipa": {
      "uk": "/ˈɪn.stɪŋkt/",
      "us": "/ˈɪn.stɪŋkt/"
    },
    "pos": "n",
    "rootIds": [
      "stingu"
    ],
    "cefr": "B2",
    "frequencyRank": 3600,
    "difficulty": 2,
    "gloss": "本能，天性；直觉",
    "decomposition": [
      {
        "form": "instinct",
        "lemma": "stinguo",
        "type": "root",
        "lang": "latin",
        "coreImage": "熄灭·区隔",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "instinct-（拉丁 in-「in, on 向内、在…上」+ stinguō「to prick 刺、激起」的完成被动分词 īnstīnctus「被激起的」的词干）：in-「从内部刺起」+ stinguō「激起」→ 被从内部激起的冲动 → 本能、天性；无需推理就被激起的判断 → 直觉",
    "mnemonic": "兔子一闻到狐狸气味就窜进灌木丛，没经过任何思考——那股 in(向内) 被 stingu(刺、激起) 的冲动，就是 instinct",
    "examples": [
      {
        "en": "The kitten’s first instinct was to hide under the sofa when the doorbell rang.",
        "zh": "门铃一响，小猫的第一反应就是躲到沙发底下。"
      }
    ],
    "collocations": [
      "survival instinct",
      "maternal instinct",
      "gut instinct",
      "by instinct",
      "natural instinct"
    ],
    "synonyms": [
      "innate tendency",
      "drive",
      "urge",
      "intuition",
      "sixth sense"
    ],
    "cognates": [
      "distinguish",
      "distinct",
      "extinct",
      "extinguish"
    ],
    "irregularities": [
      "root-teaching-required：instinct 是 stinguo「熄灭·区隔」根 B2 名词入口，claude-fallback 词——cache 原文明写 īnstīnctus 是 īnstinguō「to incite, to instigate」的过去分词，由 in「in, on」+ stinguō「to prick」构成，把“本能”还原成“被从内部刺起的冲动”，学生由此看到 stinguō 不只有“掐灭”一面，还有“刺、激起”的原始意象，是本根讲同动词异前缀的最佳样本。",
      "词源引文：instinct < 拉丁 īnstīnctus，īnstinguō「to incite, to instigate」的过去分词 = in「in, on」+ stinguō「to prick」（cache 标 etystub）。",
      "王牌对照：instinct 与 extinguish 同出 stinguō、前缀相反——ex- 把火向外掐灭（扑灭），in- 把冲动从内刺起（本能）；教学按“一灭一燃”配对，避免学生把 instinct 误记成“熄灭”义。",
      "词频注记：frequencyRank 3600 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'instinct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|la|īnstīnctus}}, past participle of {{m|la|īnstinguō||to incite, to instigate}}, from {{m|la|in||in, on}} + {{m|la|stinguō||to prick}}. {{etystub|en}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/instinct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dental",
    "surface": "dental",
    "ipa": {
      "uk": "/ˈdɛn.təl/",
      "us": "/ˈdɛn.təl/"
    },
    "pos": "adj",
    "rootIds": [
      "dent"
    ],
    "cefr": "B1",
    "frequencyRank": 3900,
    "difficulty": 1,
    "gloss": "牙的，牙齿的；牙科的",
    "decomposition": [
      {
        "form": "dent",
        "lemma": "dens / dentis",
        "type": "root",
        "lang": "latin",
        "coreImage": "牙齿·咬合",
        "stemVariant": "present"
      },
      {
        "form": "al",
        "lemma": "-ālis（…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与牙齿有关的"
      }
    ],
    "morphemeGloss": "dent-（拉丁 dēns, dentis「tooth 牙齿」的词干 dent-）+ -al（-ālis 形容词尾「…的」）：与牙齿有关的 → 牙的、牙齿的；涉及牙齿检查与治疗的 → 牙科的",
    "mnemonic": "牙医诊所门牌上写着 dental care，探针、补牙、拔牙全围绕 dent(牙齿) 展开——凡是 dent-al 的词，都挂在同一张嘴里",
    "examples": [
      {
        "en": "Regular dental check-ups can catch cavities long before they start to hurt.",
        "zh": "定期牙科检查能在蛀牙开始疼之前很久就发现问题。"
      }
    ],
    "collocations": [
      "dental care",
      "dental clinic",
      "dental hygiene",
      "dental surgeon"
    ],
    "synonyms": [
      "tooth-related",
      "odontic"
    ],
    "cognates": [
      "denture",
      "indent",
      "trident",
      "dentifrice"
    ],
    "irregularities": [
      "root-teaching-required：dental 是 dens/dentis「牙齿」根 B1 形容词入口，也是本根最透明的派生——dent-(牙齿) + -al(-ālis …的) 直接把 dēns 变成“牙的”，学生由此锁定 dent- = 牙齿，再进 denture(一副牙)/indent(咬进去的缺口)/trident(三颗牙)/dentifrice(磨牙之物) 就有统一抓手。",
      "词源引文：dental < 中古法语 dental 或拉丁中世纪 dentālis，由 dēns「a tooth」+ -ālis「-al 形容词尾」构成——cache 原文明写 dēns<t:a tooth> -ālis。",
      "术语边界：dental 是“牙齿的”总称形容词（dental care / dental clinic），与 dentist「牙医」、dentistry「牙科学」分工——三者共享 dens，后缀分别造形容词、治牙的人、学科。",
      "换根注记：dent 为证据封锁换根顶替 iter（偏差⑩）——原定 iter（重来·反复）系词证据封锁，台账已冻结换根，本根只收 dens/dentis「牙齿」义词。",
      "词频注记：frequencyRank 3900 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dental'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|frm:dental<ety:der<la-med:dentālis>>|la-lat:dentālis|tree=1}}\n{{bor+|en|frm|dental}} or {{bor|en|la-lat|dentālis}}, from {{af|la|dēns<t:a tooth>|-ālis<t:-al><pos:adjectival suffix>|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dental",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "denture",
    "surface": "denture",
    "ipa": {
      "uk": "/ˈdɛntjə(ɹ)/",
      "us": "/ˈdɛnt͡ʃə(ɹ)/"
    },
    "pos": "n",
    "rootIds": [
      "dent"
    ],
    "cefr": "B2",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "假牙，义齿（一副）",
    "decomposition": [
      {
        "form": "dent",
        "lemma": "dens / dentis",
        "type": "root",
        "lang": "latin",
        "coreImage": "牙齿·咬合",
        "stemVariant": "present"
      },
      {
        "form": "ure",
        "lemma": "-ūra / -ura（表“一套、一组”的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一副"
      }
    ],
    "morphemeGloss": "dent-（拉丁 dēns, dentis「tooth 牙齿」）+ -ure（-ūra/-ura，表“一套、一组”的名词尾）：一副牙齿 → 假牙、义齿",
    "mnemonic": "爷爷睡前把整副假牙泡进玻璃杯，杯里那“一套牙”就是 dent(牙齿) + ure(一套) 拼出的 denture",
    "examples": [
      {
        "en": "After losing two molars, she had a partial denture fitted on the lower left side.",
        "zh": "掉了两颗臼齿后，她在左下侧戴上了一副局部假牙。"
      }
    ],
    "collocations": [
      "a full denture",
      "a partial denture",
      "denture adhesive",
      "upper denture"
    ],
    "synonyms": [
      "false teeth",
      "prosthesis"
    ],
    "antonyms": [
      "natural teeth"
    ],
    "cognates": [
      "dental",
      "indent",
      "trident",
      "dentifrice"
    ],
    "irregularities": [
      "root-teaching-required：denture 是 dens/dentis「牙齿」根 B2 名词入口——dent-(牙齿) + -ure(-ūra 表“一套”) 把“假牙”还原成“一副牙齿”，学生由此抓住 dens 的“牙齿”实体义与 -ure“一套”的组合逻辑，再进 dental(牙的)/indent(咬进去)/trident(三颗牙)/dentifrice(磨牙之物) 就有共同抓手。",
      "词源引文：denture < 法语 denture「set of teeth 一套牙齿」< 拉丁 dens, dentis「tooth」+ -ūrus / -ūra / -ūrum（表“一套”的后缀）——cache 原文明写 suffix implying a set。",
      "单复数注记：denture 可数，一副假牙 a denture，两副 two dentures；日常俗称 false teeth（总用复数），正式与牙科文本用 denture。",
      "词频注记：frequencyRank 14000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'denture'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|fr|denture||set of teeth}}, from {{uder|en|la|dens|dens, dentis|tooth}} + {{m|la|-urus|-urus, -ura, -urum}}, a suffix implying a set.",
      "sourceUrl": "https://en.wiktionary.org/wiki/denture",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "indent",
    "surface": "indent",
    "ipa": {
      "uk": "/ˈɪndɛnt/",
      "us": "/ɪnˈdɛnt/"
    },
    "pos": "v",
    "rootIds": [
      "dent"
    ],
    "cefr": "B2",
    "frequencyRank": 9800,
    "difficulty": 2,
    "gloss": "缩进（段落）；压出凹痕，刻出锯齿边",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in- / en-（into 进入）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向内咬进去"
      },
      {
        "form": "dent",
        "lemma": "dens / dentis",
        "type": "root",
        "lang": "latin",
        "coreImage": "牙齿·咬合",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "in-（in-, en-「into 进入」）+ dent-（拉丁 dēns, dentis「tooth 牙齿」）：用牙齿咬进去 → 压出凹痕、刻出缺口与锯齿边；在行首“咬”掉一块空白 → 段落缩进",
    "mnemonic": "打字员按一下 Tab，段落开头往里“咬”进四个空格——in(进入) + dent(牙齿咬) 留下的那个缺口，就是 indent",
    "examples": [
      {
        "en": "Please indent the first line of every paragraph in the report.",
        "zh": "报告中每个段落的第一行都请缩进。"
      }
    ],
    "collocations": [
      "indent the first line",
      "deeply indented",
      "indented edge",
      "indent by two spaces"
    ],
    "synonyms": [
      "inset",
      "notch",
      "recess"
    ],
    "antonyms": [
      "flush",
      "align left"
    ],
    "cognates": [
      "dental",
      "denture",
      "trident",
      "dentifrice"
    ],
    "irregularities": [
      "root-teaching-required：indent 是 dens/dentis「牙齿」根 B2 动词入口——in-(进入) + dent-(牙齿) 把“缩进、压凹”还原成“用牙齿咬进去留下的缺口”，学生由此把排版术语与 dens 的“咬合”意象连起来，再进 dental(牙的)/denture(一副牙)/trident(三颗牙)/dentifrice(磨牙之物) 就有统一抓手。",
      "词源引文：indent 一支来自中古英语 indenten「to dent in」，相当于 in + dent；另一支来自中古英语 indenten / endenten < 古法语 endenter「to cut notches into」= en-「in-, en-」+ dent「tooth」< 拉丁 dēns——cache 两支都落在 dens/dentis「牙齿」上。",
      "多义注记：排版“缩进”与“压出凹痕、刻锯齿边”同源同构——都是“用牙咬进去”留下的缺口；缩进是往行首空白里咬，凹痕是往材料表面里咬。",
      "词频注记：frequencyRank 9800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'indent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nPartly from {{inh|en|enm|indenten||to dent in}}, equivalent to {{prefix|en|in|dent}} (see {{l|en|dent}}); partly from {{inh|en|enm|indenten}}, {{m|enm|endenten}}, from {{uder|en|fro|endenter||to cut notches into}}, from {{m|fro|en-||in-, en-}} + {{m|fro|dent||tooth}}, from {{uder|en|la|dēns}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/indent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "trident",
    "surface": "trident",
    "ipa": {
      "uk": "/ˈtɹaɪ̯dənt/",
      "us": "/ˈtɹaɪ̯dənt/"
    },
    "pos": "n",
    "rootIds": [
      "dent"
    ],
    "cefr": "B2",
    "frequencyRank": 16000,
    "difficulty": 2,
    "gloss": "三叉戟",
    "decomposition": [
      {
        "form": "tri",
        "lemma": "tri-（three 三）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "三"
      },
      {
        "form": "dent",
        "lemma": "dens / dentis",
        "type": "root",
        "lang": "latin",
        "coreImage": "牙齿·咬合",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "tri-（tri-「three 三」）+ dent-（拉丁 dēns, dentis「tooth 牙齿」）：三颗牙齿 → 三叉戟（三根如齿的尖叉兵器）",
    "mnemonic": "海神举起三根尖齿的兵器往海面一砸，浪头裂开——tri(三) + dent(齿) 就是那把三叉戟 trident",
    "examples": [
      {
        "en": "The bronze statue of Poseidon grips a trident in his raised right hand.",
        "zh": "波塞冬的铜像高举右手，握着一柄三叉戟。"
      }
    ],
    "collocations": [
      "a golden trident",
      "brandish a trident",
      "three-pronged trident"
    ],
    "synonyms": [
      "three-pronged spear"
    ],
    "cognates": [
      "dental",
      "denture",
      "indent",
      "dentifrice"
    ],
    "irregularities": [
      "root-teaching-required：trident 是 dens/dentis「牙齿」根 B2 名词入口——tri-(三) + dent-(牙齿) 把“三叉戟”还原成“三颗牙齿”，是本根前缀组合最直观的样本，学生由此看到 dens 的“齿”可以是兵器的尖齿，再进 dental/denture/indent/dentifrice 就能把 dens 的“牙齿·咬合”意象从口腔扩展到兵器与排版。",
      "词源引文：trident < 拉丁 tridēns = tri-「three 三」+ dēns「tooth 牙齿」——cache 原文明写 tri- three, dēns tooth。",
      "文化钩子：希腊海神波塞冬、罗马海神尼普顿的三叉戟（trident）即本词本义；三根尖叉正像三颗獠牙，是 dens「牙齿」从口腔走向兵器的典型引申。",
      "词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'trident'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{PIE word|en|tréyes}}\nFrom {{uder|en|la|tridēns}}, from {{af|la|tri-|t1=three|dēns|t2=tooth|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/trident",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "dentifrice",
    "surface": "dentifrice",
    "ipa": {
      "uk": "/ˈdɛnt.ɪ.frɪs/",
      "us": "/ˈdɛnt.ɪ.frɪs/"
    },
    "pos": "n",
    "rootIds": [
      "dent"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "洁牙剂，牙粉（靠摩擦清洁牙齿的制剂）",
    "decomposition": [
      {
        "form": "dentifr",
        "lemma": "dens / dentis",
        "type": "root",
        "lang": "latin",
        "coreImage": "牙齿·咬合",
        "stemVariant": "present"
      },
      {
        "form": "ice",
        "lemma": "-icium（-fricare「磨擦」派生的名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "用来磨的东西"
      }
    ],
    "morphemeGloss": "dentifr-（拉丁 dens, dentis「tooth 牙齿」+ fricō, fricāre「to rub 磨擦」合成的词干 dentifric-）+ -ice（-icium 擦磨之物的名词尾）：用来磨擦牙齿的东西 → 洁牙剂、牙粉",
    "mnemonic": "老式广告里一罐白粉配一把湿刷，罐身印着 dentifrice——dent(牙) + fric(磨)，磨牙的东西就是它",
    "examples": [
      {
        "en": "Early twentieth-century dentifrice was often sold as a loose powder rather than a paste.",
        "zh": "二十世纪初的洁牙剂常以散粉而非膏体的形式出售。"
      }
    ],
    "collocations": [
      "fluoride dentifrice",
      "herbal dentifrice",
      "a tin of dentifrice"
    ],
    "synonyms": [
      "toothpaste",
      "tooth powder"
    ],
    "cognates": [
      "dental",
      "denture",
      "indent",
      "trident"
    ],
    "irregularities": [
      "词源引文：dentifrice < 中古英语 dentifricie < 拉丁 dentifricium「powder for rubbing the teeth 擦牙用的粉」= dens「tooth」+ fricō, fricāre「to rub」——cache 原文明写 dens + fricāre「to rub」，并注 compare 法语 dentifrice。",
      "语域注记：C2 专业 / 古雅词，日常口语说 toothpaste（牙膏）；本词本义特指“靠摩擦清洁牙齿的剂 / 粉”，现代多泛指牙膏，正式或药学文本（fluoride dentifrice 含氟洁牙剂）才用——例句落在其“散粉而非膏体”的历史本义上。",
      "构词钩子：dent-（牙）+ fric-（磨，同 friction 摩擦）——“磨牙之物”，与 dental / denture / indent / trident 同根 dens/dentis，只是尾巴接的是“磨”而不是“一副 / 进入 / 三”。",
      "词频注记：frequencyRank 60000 为起草期词频常识估计，无权威源；C2 低频专业词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dentifrice'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₃ed- (bite)}}\nFrom {{inh|en|enm|dentifricie}}, from {{der|en|la|dentifricium|t=powder for rubbing the teeth}}, from {{m|la|dens|t=tooth}} + {{m|la|fricō|fricāre|t=to rub}}. Compare {{cog|fr|dentifrice}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/dentifrice",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pedal",
    "surface": "pedal",
    "ipa": {
      "uk": "/ˈpɛdəl/",
      "us": "/ˈpiːdəl/"
    },
    "pos": "n",
    "rootIds": [
      "ped"
    ],
    "cefr": "B1",
    "frequencyRank": 4100,
    "difficulty": 1,
    "gloss": "踏板（脚踩的操纵部件）",
    "decomposition": [
      {
        "form": "ped",
        "lemma": "pes / pedis",
        "type": "root",
        "lang": "latin",
        "coreImage": "脚掌踏地",
        "stemVariant": "present"
      },
      {
        "form": "al",
        "lemma": "-ālis（…的 / …之物的名词化）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "脚踩之物"
      }
    ],
    "morphemeGloss": "ped-（拉丁 pēs, pedis「foot 脚」的词干 ped-）+ -al（-ālis 形容词尾名词化「脚踩之物」）：用脚踩的部件 → 踏板",
    "mnemonic": "骑自行车下坡时右脚踩住 pedal 不放，脚掌的每一下下压都在给车发指令——ped(脚) + al(之物) 就是脚下那块踏板",
    "examples": [
      {
        "en": "She pressed the brake pedal gently as the car rolled into the garage.",
        "zh": "车子缓缓驶入车库时，她轻轻踩下了刹车踏板。"
      }
    ],
    "collocations": [
      "brake pedal",
      "accelerator pedal",
      "press the pedal",
      "piano pedal"
    ],
    "synonyms": [
      "treadle",
      "foot lever"
    ],
    "cognates": [
      "centipede",
      "pedestrian",
      "expedite",
      "impede"
    ],
    "irregularities": [
      "root-teaching-required：pedal 是 pes/pedis「脚掌踏地」根 B1 名词入口——ped-(脚) + -al(-ālis 脚踩之物) 把“踏板”还原成“用脚踩的部件”，学生由此锁定 ped- = 脚，再进 centipede(一百只脚)/pedestrian(靠脚走路的人)/expedite(把脚抽出)/impede(把脚绊住) 就有统一抓手。",
      "词源引文：pedal < 法语 pédale < 意大利语 pedale < 拉丁 pedālis；surf ped-[foot] + -al——cache 原文明写 ped-[foot] -al，本义即“脚的、脚踩的”。",
      "同形排除红线：机械池中 pedant / pediatric / pedagogy 属希腊 παῖς / paid-「孩子」（pais 而非拉丁 pes），台账已剔除——本根 pedal 只走拉丁 pes/pedis「脚」，两族不互列 cognates、lemma 不互串。",
      "词频注记：frequencyRank 4100 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pedal'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n[[File:Bicycle pedal animation.gif|thumb|Animation of a Bicycle Pedal]]\n{{root|en|ine-pro|*ped-}}\n{{ety|en|id=lever|:bor|fr:pédale<id:lever>|tree=1}}\n{{bor+|en|fr|pédale}}, itself borrowed from {{der|en|it|pedale}}, from {{der|en|la|pedālis}}. {{surf|en|ped-<id:foot>|-al}}.\n\n====Noun====\n{{en-noun}}\n\n# A [[lever]] operated by one's [[foot]] that is used to control or power a machine or mechanism, such as a [[bicycle]] or [[piano]].\n#: {{ux|en|There are three '''pedals''' on manual cars, two on automatics.}}\n#: {{ux|en|A piano usually has two or three '''pedals'''.}}\n#: {{ux|en|the '''pedal''' of a loom}}\n#* {{quote-journal|en|author=Galen Crane|title=Gear without Fear|magazine=w:Adirondack Life|location=Keene, N.Y.|publisher=Adirondack Life|year=1996|volume=27–28|page=4|oclc=1983651|passage=Of the Adirondackers who make their homes here and then rarely use them—the outdoorsiest of the outdoorspeople—some climb mountains, others cliffs; some push '''pedals''', other paddles; {{...}}}}\n# {{lb|en|medicine}} an orthopedic structure or a footlike part.\n# {{lb|en|music}} An [[effects unit]], especially one designed to be activated by being stepped on.\n# {{lb|en|equestrian|jocular}} A stirrup.\n# {{lb|en|music}} The ranks of pipes played from the pedal-board of an organ.\n#: {{ux|en|A small organ commonly has only one or two ranks on the '''pedal'''.}}\n\n=====Derived terms=====\n{{col|en|ambipedal|carpopedal|cerebropedal|equipedal|footpedal|hexapedal|hydropedal|interpedal|intrapedal|lateropedal|monopedal|multipedal|overpedal|pedalboard|pedalboat|pedality|pedaller|pedally|pentapedal|plesiopedal|pleuropedal|quadripedal|sesquipedal|suprapedal|unipedal\n|brake pedal|pedal pub\n|pedal car\n|pedal pushers\n|soft-pedal,soft pedal|foot pedal\n|backpedal\n|sostenuto pedal|pedal note\n|sustaining pedal\n|back pedal brake|back-pedal|clutch pedal|combination pedal|gas pedal|go pedal|loop pedal|pedal bin|pedal bone|pedal curve|pedal cycle|pedal cyclist|pedal keyboard|pedal point|pedal pusher|pedal squares|pedal steel|pedal steel guitar|pedal steel guitarist|pedal stool|pedal stroke|pedal to the metal|pedal-stool|put pedal to the metal|put the pedal to the metal|soft-pedal|una corda pedal|wah pedal|wah-wah pedal}}\n\n=====Descendants=====\n* {{desc|pga|bedal|bor=1}}\n* {{desc|sw|pedeli|bor=1}}\n\n=====Translations=====\n{{trans-top|lever operated by one’s foot}}\n* Afrikaans: {{t|af|pedaal}}\n* Albanian: {{t|sq|pedal|m}}\n* Arabic: {{t|ar|دَوَّاسَة|f}}\n* Aramaic:\n*: Assyrian Neo-Aramaic: {{t|aii|ܕܵܘܣܵܐ|m}}\n* Armenian: {{t+|hy|պեդալ}}, {{t+|hy|ոտնակ}}\n* Azerbaijani: {{t|az|pedal}}\n* Belarusian: {{t|be|педа́ль|f}}, {{t|be|пэда́ль|f}} {{qualifier|Taraškievica}}\n* Bengali: {{t+|bn|প্যাডেল}}\n* Bulgarian: {{t+|bg|педа́л|m}}\n* Burmese: {{t+|my|ခြေနင်း}}\n* Catalan: {{t+|ca|pedal|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|踏板|tr=tàbǎn}} {{qualifier|car}}, {{t|cmn|腳蹬子|tr=jiǎodēngzi}} {{qualifier|bicycle}}, {{t|cmn|腳蹬|tr=jiǎodēng}}\n* Czech: {{t+|cs|pedál|m}}\n* Danish: {{t|da|pedal|c}}\n* Dutch: {{t+|nl|pedaal|m|n}}\n* Esperanto: {{t|eo|pedalo}}\n* Estonian: {{t|et|pedaal}}\n* Finnish: {{t+|fi|poljin}}, {{q|in instruments}} {{t+|fi|pedaali}}\n* French: {{t+|fr|pédale|f}}\n* Galician: {{t|gl|pedal|m}}\n* Georgian: {{t|ka|პედალი}}\n* German: {{t+|de|Pedal|n}}, {{t|de|Fußhebel|m}}\n* Hebrew: {{t+|he|פֵּדָל|m|tr=pedál}}\n* Hindi: {{t|hi|पेडल|m}}\n* Hungarian: {{t+|hu|pedál}}\n* Icelandic: {{t|is|fótstig}}\n* Ido: {{t+|io|pedalo}}\n* Indonesian: {{t+|id|pedal}}\n* Irish: {{t+|ga|troitheán|m}}\n* Italian: {{t+|it|pedale|m}}\n* Japanese: {{t+|ja|ペダル|tr=pedaru}}\n* Kazakh: {{t|kk|педаль}}\n* Khmer: {{t+|km|ឈ្នាន់}}\n* Korean: {{t+|ko|페달}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|pedal}}\n* Kyrgyz: {{t|ky|педаль}}\n* Lao: {{t|lo|ເຄື່ອງຖີບ}}\n* Latin: {{t|la|insilia|n-p}}\n* Latvian: {{t|lv|pedālis|m}}\n* Lithuanian: {{t|lt|pedalas|m}}\n* Macedonian: {{t|mk|педа́л|m}}\n* Malay: {{t|ms|rakap}}, {{t|ms|pedal}}, {{t|ms|injak}}\n* Manx: {{t|gv|coshal}}\n* Māori: {{t|mi|takahi}}, {{t|mi|taumanu}}\n* Mongolian: {{t+|mn|дөрөө}}, {{t+|mn|гишгүүр}}\n* Norman: {{t|nrf|pédale|f}}\n* Norwegian:\n*: Bokmål: {{t+|nb|pedal|m}}\n*: Nynorsk: {{t|nn|pedal|m}}\n* Pashto: {{t|ps|پایډل|m|tr=pāyḍál}}, {{t|ps|پيډل|m|tr=payḍál}}\n* Persian: {{t+|fa|رکاب|tr=rekâb}}, {{t+|fa|پدال|tr=pedâl}}\n* Polish: {{t+|pl|pedał|m}}\n* Portuguese: {{t+|pt|pedal|m}}\n* Romanian: {{t+|ro|pedală|f}}\n* Russian: {{t+|ru|педа́ль|f}}\n* Scottish Gaelic: {{t|gd|casachan|f}}, {{t|gd|troighean|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|педа́ла|f}}\n*: Latin: {{t+|sh|pedála|f}}\n* Slovak: {{t|sk|pedál|m}}\n* Slovene: {{t|sl|pedal|m}}\n* Spanish: {{t+|es|pedal|m}}\n* Swahili: {{t|sw|kanyagio}}, {{t+|sw|pedeli}}\n* Swedish: {{t+|sv|pedal|c}}, {{t+|sv|trampa|c}}\n* Tajik: {{t|tg|педал}}\n* Tamil: {{t+|ta|மிதி}}\n* Thai: {{t|th|คันเหยียบ}}\n* Tibetan: {{t|bo|རྐང་རྟེན}}\n* Tooro: {{t|ttj|ekigere|7}}\n* Turkish: {{t+|tr|pedal}}, {{t+|tr|ayaklık}}\n*: Ottoman Turkish: {{t|ota|په‌دال|tr=pedal}}\n* Turkmen: {{t|tk|pedal}}\n* Ukrainian: {{t|uk|педа́ль|f}}\n* Urdu: {{t|ur|پیڈل|m|tr=peḍal}}\n* Uzbek: {{t+|uz|pedal}}\n* Vietnamese: {{t+|vi|bàn đạp}}\n* Vilamovian: {{t|wym|pedaoł|m}}\n* Welsh: {{t|cy|pedal|m}}\n{{trans-bottom}}\n\n====Verb====\n{{en-verb|+l}}\n\n# To operate a pedal attached to a wheel in a continuous circular motion.\n#: {{ux|en|to '''pedal''' one's loom}}\n# {{lb|en|intransitive}} To operate a [[bicycle]].\n#: {{ux|en|He was out of breath from '''pedalling''' up the steep hill.}}\n#* {{quote-journal|en|author=Jack Weatherly|title=Dallas or Bust|journal=The Courier News|location=Blytheville, Ark.|date=1975-04-17|volume=80|issue=286|page=8|column=3|passage=In the 1890’s “women were behind the stove,” he relates. But they cycled, too. “And they had difficulty '''pedalling''' bicycles with ankle-length skirts. “At the time,” Taylor said, “the most sinful thing a woman could do was to show light between her legs. “The original culotte was designed by a LAW member’s wife. The churches (in the East) termed this bepantsed female activity of biking “sinful bicycling,” he noted.}}\n#* {{quote-book|en|year=2009|author=Dennis Bailey; Keith Gates|title=Bike Repair and Maintenance For Dummies|publisher=John Wiley & Sons|isbn=9780470480366\n|passage=Crucial to the crankset is the bottom bracket. Of all the bearings on a bike, the bottom bracket is the one that has to bear the heaviest load. Not only does the bottom bracket have to spin while you '''pedal''', but it takes the force of all the twisting and turning that occurs during '''pedaling'''.}}\n#* {{quote-book|en|author=w:Wendelin Van Draanen|chapter=Vinnie Gets Grilled|title=The Power Potion|series=The Gecko & Sticky|location=New York, N.Y.|publisher=w:Alfred A. Knopf|month=June|year=2010|page=46|pageurl=https://books.google.com/books?id=BmwIooz0bAwC&pg=PA46|isbn=978-0-375-84379-2|passage=The old man's backside fizgigged with laughter. \"See ya, kid!\" he called as Dave '''pedaled''' away.}}\n#* {{RQ:Guardian|date=2020-08-29|author=Jeremy Whittle|title=Alexander Kristoff takes Tour de France yellow jersey after day of crashe|url=https://www.theguardian.com/sport/2020/aug/29/alexander-kristoff-wins-tour-de-france-stage-one-crashes-cycling|passage=Pinot was among those involved in the huge pile-up just as the race entered the final three kilometres. Grazes were visible under his torn clothing as he '''pedalled''', with a face like thunder, to the finish line.|archiveurl=https://web.archive.org/web/20261018054524/https://www.theguardian.com/sport/2020/aug/29/alexander-kristoff-wins-tour-de-france-stage-one-crashes-cycling|archivedate=18 October 2026}}\n\n=====Translations=====\n{{trans-top|to operate a pedal}}\n* Catalan: {{t+|ca|pedalejar}}, {{t+|ca|pedalar}}\n* Dutch: {{t+|nl|trappen}}\n* Esperanto: {{t|eo|pedali}}\n* Finnish: {{t+|fi|polkea}}\n* French: {{t+|fr|pédaler}}\n* Galician: {{t+|gl|pedalear}}\n* German: {{t+|de|pedalieren}}, {{t|de|in die Pedale treten}}\n* Ido: {{t+|io|pedalagar}}\n* Irish: {{t|ga|troitheánaigh}}\n* Italian: {{t+|it|pedalare}}\n* Macedonian: {{t|mk|педали́ра}}\n* Malay: {{t+|ms|kayuh}}\n* Polish: {{t+|pl|pedałować}}\n* Portuguese: {{t+|pt|pedalar}}\n* Romanian: {{t+|ro|pedala}}\n* Russian: {{t+|ru|педали́ровать|impf}}\n* Spanish: {{t+|es|pedalear}}\n* Swedish: {{t+|sv|trampa}}\n* Tamil: {{t+|ta|மிதி}}\n* Ukrainian: {{t|uk|педалюва́ти|impf}}, {{t|uk|педалізува́ти|impf|pf}}\n* Vietnamese: {{t+|vi|đạp}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/pedal",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "centipede",
    "surface": "centipede",
    "ipa": {
      "uk": "/ˈsɛn.tɪ.pid/",
      "us": "/ˈsɛn.tɪ.pid/"
    },
    "pos": "n",
    "rootIds": [
      "ped"
    ],
    "cefr": "B1",
    "frequencyRank": 11000,
    "difficulty": 1,
    "gloss": "蜈蚣",
    "decomposition": [
      {
        "form": "centi",
        "lemma": "centi-（hundred 一百）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "一百"
      },
      {
        "form": "ped",
        "lemma": "pes / pedis",
        "type": "root",
        "lang": "latin",
        "coreImage": "脚掌踏地",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "centi-（centi-「hundred 一百」）+ ped-（拉丁 pēs, pedis「foot 脚」）：一百只脚 → 蜈蚣（古人想象它有百足）",
    "mnemonic": "蜈蚣从石缝里钻出来，一节一节的腿看得人眼花——centi(一百) + ped(脚)，名字就是“一百只脚的家伙”",
    "examples": [
      {
        "en": "A centipede scuttled across the kitchen floor and vanished behind the refrigerator.",
        "zh": "一只蜈蚣飞快地爬过厨房地板，消失在冰箱后面。"
      }
    ],
    "collocations": [
      "a giant centipede",
      "house centipede",
      "a long centipede"
    ],
    "synonyms": [
      "hundred-legger"
    ],
    "cognates": [
      "pedal",
      "pedestrian",
      "expedite",
      "impede"
    ],
    "irregularities": [
      "root-teaching-required：centipede 是 pes/pedis「脚掌踏地」根 B1 名词入口——centi-(一百) + ped-(脚) 把“蜈蚣”还原成“一百只脚”，是本根前缀组合最直观的样本，学生由此看到 ped- 不只拼 pedal，还能与数量前缀合成动物名，再进 pedestrian/expedite/impede 就能按“人、抽出、绊住”分家。",
      "词源引文：centipede < 法语 centipède < 拉丁 centipeda, centipēs = centi-「hundred」+ pēs「foot」，等义于 centi-「hundred」+ pede——cache 原文明写 centi hundred, pēs foot。",
      "事实注记：centi- 是约数夸张——现代蜈蚣通常 15–177 对足，并非正好一百只脚；名字保留的是古人“百足”的想象。",
      "词频注记：frequencyRank 11000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'centipede'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ped-}}\nFrom {{uder|en|fr|centipède}}, from {{der|en|la|centipeda}}, {{m|la|centipēs}}, from {{m|la|centi-||hundred}} + {{m|la|pēs||foot}};<ref>{{R:OED Online|pos=n}}</ref><ref>{{R:Online Etymology Dictionary|pos=n}}</ref> equivalent to {{confix|en|centi<id:hundred>|pede}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/centipede",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "pedestrian",
    "surface": "pedestrian",
    "ipa": {
      "uk": "/pəˈdɛstɹiən/",
      "us": "/pəˈdɛstɹiən/"
    },
    "pos": "n",
    "rootIds": [
      "ped"
    ],
    "cefr": "B1",
    "frequencyRank": 5400,
    "difficulty": 1,
    "gloss": "行人，步行者",
    "decomposition": [
      {
        "form": "ped",
        "lemma": "pes / pedis",
        "type": "root",
        "lang": "latin",
        "coreImage": "脚掌踏地",
        "stemVariant": "present"
      },
      {
        "form": "estrian",
        "lemma": "-ester + -ānus（pedester「步行的」+ …的人）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "靠脚走路的人"
      }
    ],
    "morphemeGloss": "ped-（拉丁 pēs, pedis「foot 脚」）+ -estrian（拉丁 pedester「on foot 步行的、靠脚的」+ -ānus「…的人」）：靠两只脚走路的人 → 行人、步行者",
    "mnemonic": "红灯亮起，斑马线上一群人抱着购物袋小跑过街——他们没有车，全靠 ped(脚) 走，就是 pedestrian",
    "examples": [
      {
        "en": "The new bridge gives pedestrians a safe crossing above the busy ring road.",
        "zh": "这座新桥让行人在繁忙的环路上方有了安全的通道。"
      }
    ],
    "collocations": [
      "pedestrian crossing",
      "pedestrian zone",
      "pedestrian bridge",
      "pedestrian area"
    ],
    "synonyms": [
      "walker",
      "foot passenger"
    ],
    "antonyms": [
      "driver",
      "cyclist"
    ],
    "cognates": [
      "pedal",
      "centipede",
      "expedite",
      "impede"
    ],
    "irregularities": [
      "root-teaching-required：pedestrian 是 pes/pedis「脚掌踏地」根 B1 名词入口——ped-(脚) + -estrian(pedester「步行的」+ -ānus「…的人」) 把“行人”还原成“靠脚走路的人”，学生由此抓住 ped- = 脚的人体落点，再进 pedal(脚踩之物)/centipede(一百只脚)/expedite(把脚抽出)/impede(把脚绊住) 就有统一抓手。",
      "词源引文：pedestrian < 拉丁 pedester（斜格词干 pedestri-「on foot 步行的、靠脚的」）+ -an——cache 原文明写 pedester oblique stem pedestri- + -an。",
      "引申注记：pedestrian 作形容词还有“平淡无奇的、缺乏想象力的”义——“只有两只脚、毫无特别”，本台账 pos=n 取“行人”主干；名词义的教学落点是 pedestrian crossing / pedestrian zone。",
      "词频注记：frequencyRank 5400 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pedestrian'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:af|la:pedester<ng:oblique stem {{m|la||pedestri-}}>|-an|tree=1|text=+}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/pedestrian",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "expedite",
    "surface": "expedite",
    "ipa": {
      "uk": "/ˈɛk.spəˌdaɪt/",
      "us": "/ˈɛk.spɪˌdaɪt/"
    },
    "pos": "v",
    "rootIds": [
      "ped"
    ],
    "cefr": "B2",
    "frequencyRank": 8700,
    "difficulty": 2,
    "gloss": "加快，加速办理",
    "decomposition": [
      {
        "form": "ex",
        "lemma": "ex-（out 向外、出来）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把脚抽出来"
      },
      {
        "form": "ped",
        "lemma": "pes / pedis",
        "type": "root",
        "lang": "latin",
        "coreImage": "脚掌踏地",
        "stemVariant": "perfect"
      },
      {
        "form": "ite",
        "lemma": "-ītus / -īre（完成被动分词 + 动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "解开脚后的行动"
      }
    ],
    "morphemeGloss": "ex-（ex-「out 向外」）+ ped-（pēs, pedis「foot 脚」，完成分词词干 expedit-）+ -ite（-ītus 完成被动分词 + -īre 动词尾）：把脚从束缚中抽出来 → 不再被绊住、行动利落 → 加快、加速办理",
    "mnemonic": "快递员被顾客催单，他把缠在脚上的包装绳一把扯开（ex 出 + ped 脚），转身就跑去送货——把脚抽出来才能快，就是 expedite",
    "examples": [
      {
        "en": "The manager promised to expedite the visa application so the team could travel on Friday.",
        "zh": "经理承诺加急办理签证，好让团队周五就能出行。"
      }
    ],
    "collocations": [
      "expedite the process",
      "expedite delivery",
      "expedite a decision",
      "expedite matters"
    ],
    "synonyms": [
      "accelerate",
      "hasten",
      "speed up",
      "fast-track"
    ],
    "antonyms": [
      "delay",
      "hinder",
      "slow down",
      "impede"
    ],
    "cognates": [
      "pedal",
      "centipede",
      "pedestrian",
      "impede"
    ],
    "irregularities": [
      "root-teaching-required：expedite 是 pes/pedis「脚掌踏地」根 B2 动词入口，也是本根王牌钩子——ex-(out 抽出) + ped-(脚) 把“加快”还原成“把脚从束缚中抽出来、不再被绊住”，学生由此抓住 ped- 的“脚”可以是比喻性的“拖累”，再进 impede(im+pes 绊脚→阻碍) 正好构成一对反义，一张“脚的前缀表”管住两词。",
      "词源引文：expedite < 拉丁 expeditus「unimpeded, unfettered 没有阻碍的、未被束缚的」，expediō「bring forward, set right 带到前面、理顺」的完成被动分词——cache 原文明写 ex + ped「把脚解出来」。",
      "王牌对照：expedite = ex + pes 把脚抽出 → 加快；impede = im + pes 把脚绊住 → 阻碍——同一只 pēs，前缀一出一进，词义一快一慢，是本根最该成对教的反义组。",
      "词频注记：frequencyRank 8700 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'expedite'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ped-}}\nFrom {{der|en|la|expedītus||unimpeded, unfettered}}, perfect passive participle of {{m|la|expediō||bring forward, set right}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/expedite",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "impede",
    "surface": "impede",
    "ipa": {
      "uk": "/ɪmˈpiːd/",
      "us": "/ɪmˈpiːd/"
    },
    "pos": "v",
    "rootIds": [
      "ped"
    ],
    "cefr": "B2",
    "frequencyRank": 7900,
    "difficulty": 2,
    "gloss": "阻碍，妨碍",
    "decomposition": [
      {
        "form": "im",
        "lemma": "im- / in-（into 进入、向内缠住）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把脚缠进去"
      },
      {
        "form": "ped",
        "lemma": "pes / pedis",
        "type": "root",
        "lang": "latin",
        "coreImage": "脚掌踏地",
        "stemVariant": "present"
      },
      {
        "form": "e",
        "lemma": "-e（-īre 动词英语化词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被缠住的行动"
      }
    ],
    "morphemeGloss": "im-（im-, in-「into 进入、向内缠住」）+ ped-（拉丁 pēs, pedis「foot 脚」，词干 imped-）+ -e（-īre 动词英语化词尾）：把脚绊住、缠进去 → 阻碍、妨碍",
    "mnemonic": "越野选手跑到沼泽边，双脚陷进烂泥，每拔一步都被拽回去——im(缠入) + ped(脚) 把脚困住，就是 impede",
    "examples": [
      {
        "en": "Heavy snowfall impeded rescue teams trying to reach the stranded hikers.",
        "zh": "大雪阻碍了救援队赶往受困徒步者的脚步。"
      }
    ],
    "collocations": [
      "impede progress",
      "impede the investigation",
      "seriously impede",
      "impede access"
    ],
    "synonyms": [
      "hinder",
      "obstruct",
      "block",
      "hamper"
    ],
    "antonyms": [
      "assist",
      "facilitate",
      "expedite",
      "speed up"
    ],
    "cognates": [
      "pedal",
      "centipede",
      "pedestrian",
      "expedite"
    ],
    "irregularities": [
      "root-teaching-required：impede 是 pes/pedis「脚掌踏地」根 B2 动词入口，也是本根王牌钩子——im-(into 缠入) + ped-(脚) 把“阻碍”还原成“把脚绊住、缠进去”，学生由此抓住 ped- 的“脚”在比喻层面既是加速的工具也是被拖累的对象，再进 expedite(ex+pes 抽脚→加快) 正好构成一对反义，一张“脚的前缀表”管住两词。",
      "词源引文：impede 借自拉丁 impediō「to shackle 给…上脚镣」，由 pēs「foot 脚」构成（cache 注 compare pedestrian）；首个动词用例见莎士比亚《麦克白》。",
      "王牌对照：impede = im + pes 把脚绊住 → 阻碍；expedite = ex + pes 把脚抽出 → 加快——同一只 pēs，前缀一进一出，词义一慢一快；拉丁 impediō 字面“上脚镣”正是“绊住脚”的本义。",
      "词频注记：frequencyRank 7900 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'impede'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*ped-}}\nBorrowed from {{bor|en|la|impediō||to shackle}}, from {{m|la|pēs||foot}} (compare {{m|en|pedestrian}}). First attested use as a verb was in {{w|William Shakespeare}}'s ''{{w|Macbeth}}'', see quotations.",
      "sourceUrl": "https://en.wiktionary.org/wiki/impede",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "neuron",
    "surface": "neuron",
    "ipa": {
      "uk": "/ˈnjʊəɹɒn/",
      "us": "/ˈn(j)ʊɹɑn/"
    },
    "pos": "n",
    "rootIds": [
      "neur"
    ],
    "cefr": "B2",
    "frequencyRank": 9500,
    "difficulty": 2,
    "gloss": "神经元（神经细胞）",
    "decomposition": [
      {
        "form": "neur",
        "lemma": "νεῦρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "神经·筋腱",
        "stemVariant": "present"
      },
      {
        "form": "on",
        "lemma": "-on（表单元的名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "神经的最小单元"
      }
    ],
    "morphemeGloss": "neur-（古希腊语 νεῦρον「nerve 神经、sinew 筋腱」的词干 neur-）+ -on（-on 表单元的名词尾）：神经系统的最小单元 → 神经元",
    "mnemonic": "生物课本上一个细胞伸出长长短短的树突，像电话线的接线盒——neur(神经) + on(单元)，神经系统里那个“格子”就是 neuron",
    "examples": [
      {
        "en": "Each neuron passes its signal to the next one across a tiny gap called a synapse.",
        "zh": "每个神经元都通过一个叫做突触的微小间隙把信号传给下一个。"
      }
    ],
    "collocations": [
      "motor neuron",
      "neuron firing",
      "single neuron",
      "nerve cell"
    ],
    "synonyms": [
      "nerve cell"
    ],
    "cognates": [
      "neurotic",
      "neurosis",
      "neural",
      "neurology"
    ],
    "irregularities": [
      "root-teaching-required：neuron 是 νεῦρον「神经·筋腱」根 B2 名词入口——neur-(神经) + -on(单元) 把“神经元”还原成“神经的最小单元”，学生由此锁定 neur- = 神经，再进 neurotic(神经的异常状态)/neurosis(神经的病变)/neural(神经的)/neurology(神经学) 就有统一抓手。",
      "词源引文：neuron 经拉丁 < 古希腊语 νεῦρον「nerve 神经」，surf neuro- + -on「unit 单元」；cache 注 doublet nerve, sinew（nerve 与 sinew 是 νεῦρον 的同源双式词）。",
      "术语边界：neuron 是单个神经细胞，区别于 nerve「神经」（一束神经纤维构成的解剖结构）；英式拼写 neurone 亦常见，本台账 surface=neuron。",
      "词频注记：frequencyRank 9500 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neuron'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*(s)neh₁-}}\nFrom {{der|en|la-new|-}}, from {{der|en|grc|νεῦρον||nerve}}, {{doublet|en|nerve|sinew|nocap=1}}. {{surf|en|neuro-|-on|id2=unit}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/neuron",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "neurotic",
    "surface": "neurotic",
    "ipa": {
      "uk": "/n(j)ʊəˈɹɒtɪk/",
      "us": "/n(j)əˈɹɒtɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "neur"
    ],
    "cefr": "B2",
    "frequencyRank": 10500,
    "difficulty": 2,
    "gloss": "神经质的，焦虑多疑的；神经官能症的",
    "decomposition": [
      {
        "form": "neur",
        "lemma": "νεῦρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "神经·筋腱",
        "stemVariant": "present"
      },
      {
        "form": "otic",
        "lemma": "-otic（-o 连接 + -tikos「…的」，含异常状态义）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "处于异常状态的"
      }
    ],
    "morphemeGloss": "neur-（νεῦρον「nerve 神经」）+ -otic（-o 连接 + -tikos「…的」，兼有“异常状态”义）：与神经有关且处于异常状态的 → 神经质的、焦虑多疑的；医学语境指神经官能症的",
    "mnemonic": "同事听到打印机一响就跳起来，还要反复检查门锁三遍——他的 neur(神经) 一直绷在 otic(异常) 状态上，就是 neurotic",
    "examples": [
      {
        "en": "He became neurotic about tiny scratches on his new car and washed it twice a week.",
        "zh": "他对新车上细小的划痕变得神经质，一周要洗两次车。"
      }
    ],
    "collocations": [
      "neurotic anxiety",
      "neurotic behaviour",
      "neurotic obsession",
      "a neurotic fear"
    ],
    "synonyms": [
      "anxious",
      "high-strung",
      "overwrought",
      "obsessive"
    ],
    "antonyms": [
      "calm",
      "level-headed",
      "relaxed"
    ],
    "cognates": [
      "neuron",
      "neurosis",
      "neural",
      "neurology"
    ],
    "irregularities": [
      "root-teaching-required：neurotic 是 νεῦρον「神经·筋腱」根 B2 形容词入口——neur-(神经) + -otic(异常状态的) 把“神经质的”还原成“神经处于异常状态的”，学生由此抓住 neur- 的“神经”义可直接拼出心理状态词，再进 neurosis(同根名词“神经症”)/neuron(神经元)/neural(神经的)/neurology(神经学) 就有统一抓手。",
      "词源引文：neurotic 由 neuro-「of nerves 神经的」+ -otic「having abnormal condition 处于异常状态的」构成；neuro- 来自借用古希腊语 νεῦρον「nerve 神经」，cache 注 compare 法语 névrotique。",
      "术语边界：日常义“神经质的、过分焦虑的”带轻微贬义（neurotic about… 为高频搭配）；精神医学史上 neurotic 指“神经官能症的”，与 psychotic「精神病性的」相对——两义都来自“神经 / 心理失调”，本台账 pos=adj 两义同根同词。",
      "词频注记：frequencyRank 10500 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neurotic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFormed of {{affix|en|neuro-|-otic|t1=of nerves or the nervous system|t2=having abnormal condition}}. The initial element, in turn, is from {{bor|en|grc|νεῦρον||nerve}}. Attested from the 17th century. Compare {{cog|fr|névrotique}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/neurotic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "neurosis",
    "surface": "neurosis",
    "ipa": {
      "uk": "/n(j)ʊˈɹəʊ̯.sɪs/",
      "us": "/n(j)ʊˈɹoʊ̯.sɪs/"
    },
    "pos": "n",
    "rootIds": [
      "neur"
    ],
    "cefr": "B2",
    "frequencyRank": 15000,
    "difficulty": 2,
    "gloss": "神经官能症，神经症",
    "decomposition": [
      {
        "form": "neur",
        "lemma": "νεῦρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "神经·筋腱",
        "stemVariant": "present"
      },
      {
        "form": "osis",
        "lemma": "-osis（表“病变、异常状态”的名词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "神经的病变状态"
      }
    ],
    "morphemeGloss": "neur-（νεῦρον「nerve 神经」）+ -osis（-osis 表“病变、异常状态”的名词尾）：神经系统的病变状态 → 神经官能症、神经症",
    "mnemonic": "医生在病历上写下 neur(神经) + osis(病)，告诉患者这不是器官损伤，而是长期焦虑拧出来的症——neurosis",
    "examples": [
      {
        "en": "The therapist explained that her insomnia was a form of neurosis rooted in work stress.",
        "zh": "治疗师解释说，她的失眠是一种源于工作压力的神经症。"
      }
    ],
    "collocations": [
      "anxiety neurosis",
      "obsessive neurosis",
      "war neurosis",
      "a mild neurosis"
    ],
    "synonyms": [
      "anxiety disorder",
      "nervous disorder"
    ],
    "cognates": [
      "neuron",
      "neurotic",
      "neural",
      "neurology"
    ],
    "irregularities": [
      "root-teaching-required：neurosis 是 νεῦρον「神经·筋腱」根 B2 名词入口——neur-(神经) + -osis(病变) 把“神经症”还原成“神经的病变状态”，是本根“词干 + 疾病后缀”最典型的样本，学生由此抓住 neur- = 神经并顺带学会 -osis 病变尾（同型：tuberculosis 结核、psychosis 精神病），再进 neurotic/neuron/neural/neurology 就有统一抓手。",
      "词源引文：neurosis = neuro- + -sis（cache 词级引文为 af 模板引文 neuro- + -sis）；-osis 病变尾与 νεῦρον 词根侧证据来自 roots.sample 冻结 originForm，词级展开留证据层比对——needs-review，不在此编造更细的希腊词源结论。",
      "术语边界：neurosis 现代精神医学多由 anxiety disorder 等具体诊断名取代，但文献与日常仍用“神经症 / 神经官能症”；与 neurotic（形容词“神经质的”）词性分工——neurosis 是病症名词，neurotic 是人的状态。",
      "词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neurosis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|neuro-|-sis|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/neurosis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "neural",
    "surface": "neural",
    "ipa": {
      "uk": "/ˈnjʊəɹəl/",
      "us": "/ˈnʊɹəl/"
    },
    "pos": "adj",
    "rootIds": [
      "neur"
    ],
    "cefr": "C1",
    "frequencyRank": 11500,
    "difficulty": 2,
    "gloss": "神经的，神经系统的",
    "decomposition": [
      {
        "form": "neur",
        "lemma": "νεῦρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "神经·筋腱",
        "stemVariant": "present"
      },
      {
        "form": "al",
        "lemma": "-alos（…的形容词尾）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "与神经有关的"
      }
    ],
    "morphemeGloss": "neur-（νεῦρον「nerve 神经、sinew 筋腱」）+ -al（-alos 形容词尾「…的」）：与神经有关的 → 神经的、神经系统的",
    "mnemonic": "解剖图上用蓝色标出的一束束纤维从脊髓通向四肢——neur(神经) + al(…的)，图纸上那片蓝色区域就是 neural tissue",
    "examples": [
      {
        "en": "The injury damaged the neural pathways that carry signals from the brain to the left hand.",
        "zh": "这次损伤破坏了把信号从大脑传到左手的神经通路。"
      }
    ],
    "collocations": [
      "neural pathway",
      "neural network",
      "neural activity",
      "neural tissue"
    ],
    "synonyms": [
      "nervous",
      "neurological"
    ],
    "cognates": [
      "neuron",
      "neurotic",
      "neurosis",
      "neurology"
    ],
    "irregularities": [
      "root-teaching-required：neural 是 νεῦρον「神经·筋腱」根 C1 形容词入口——neur-(神经) + -al(-alos …的) 直接把 νεῦρον 变成“神经的”，是本根最短最透明的派生，学生由此锁定 neur- = 神经，再进 neuron(神经元)/neurotic(神经质的)/neurosis(神经症)/neurology(神经学) 就有统一抓手。",
      "词源引文：neural < 古希腊语 νεῦρον「a sinew, nerve 筋腱、神经」+ suffix -al——cache 原文明写 from grc νεῦρον「a sinew, nerve」suffix -al。",
      "术语边界：neural 修饰“神经或神经通路”（neural pathway 神经通路、neural network 神经网络、neural activity 神经活动），与 neurological（神经学的、神经病学的）近义但分工不同——neural 偏结构与通路，neurological 偏学科与诊断；与 nervous（紧张的 / 神经的）相比 neural 更书面、更解剖学。",
      "词频注记：frequencyRank 11500 为起草期词频常识估计，无权威源；C1 书面学术词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neural'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|grc|νεῦρον||a sinew, nerve}} {{suffix|en||al}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/neural",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "neurology",
    "surface": "neurology",
    "ipa": {
      "uk": "/n(j)ʊ(ə)ˈɹɒləd͡ʒi/",
      "us": "/n(j)ʊ(ə)ˈɹɒləd͡ʒi/"
    },
    "pos": "n",
    "rootIds": [
      "neur"
    ],
    "cefr": "C1",
    "frequencyRank": 13000,
    "difficulty": 2,
    "gloss": "神经学，神经病学",
    "decomposition": [
      {
        "form": "neur",
        "lemma": "νεῦρον",
        "type": "root",
        "lang": "greek",
        "coreImage": "神经·筋腱",
        "stemVariant": "present"
      },
      {
        "form": "ology",
        "lemma": "-logia（λόγος「言说、学科」→ …学）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "研究神经的学科"
      }
    ],
    "morphemeGloss": "neur-（νεῦρον「nerve 神经」）+ -ology（-logia「λόγος 言说、学科」→ …学）：研究神经的学科 → 神经学、神经病学",
    "mnemonic": "医院走廊尽头的门牌写着 Dept. of Neurology，里面专看中风、癫痫、帕金森——neur(神经) + ology(…学)，整间诊室都在研究神经",
    "examples": [
      {
        "en": "She spent twelve years training in neurology before specialising in movement disorders.",
        "zh": "她花了十二年接受神经学训练，之后专攻运动障碍。"
      }
    ],
    "collocations": [
      "department of neurology",
      "clinical neurology",
      "neurology ward",
      "study neurology"
    ],
    "synonyms": [
      "neuroscience",
      "neurological science"
    ],
    "cognates": [
      "neuron",
      "neurotic",
      "neurosis",
      "neural"
    ],
    "irregularities": [
      "root-teaching-required：neurology 是 νεῦρον「神经·筋腱」根 C1 名词入口——neur-(神经) + -ology(-logia …学) 把 νεῦρον 直接送进“…学”的学科命名槽，是本根学科词的模板（同型：psychology 心理学、biology 生物学），学生由此抓住 neur- = 神经并学会整类 -ology 学科词的造词法，再进 neuron/neurotic/neurosis/neural 就有统一抓手。",
      "词源引文：neurology < 拉丁新语 neurologia < 古希腊语 νεῦρον「nerve 神经」+ -logia，surf neuro- + -logy——cache 原文明写 neuro- + -logy。",
      "术语边界：neurology 是“神经病学 / 神经学”（医学学科，看中风、癫痫、帕金森等），与 neuroscience“神经科学”（涵盖生理、心理、计算等更广的研究领域）分工不同——neurologist 是神经科医生，neurological 是其形容词；本词与 neural 共享 neur-，仅后缀不同。",
      "词频注记：frequencyRank 13000 为起草期词频常识估计，无权威源；C1 学科名词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neurology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|la-new|neurologia}}.<ref>{{R:Etymonline}}</ref> {{surf|en|neuro-|-logy}}.<ref>{{R:Merriam-Webster}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/neurology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ordinary",
    "surface": "ordinary",
    "ipa": {
      "uk": "/ˈɔːdɪnəɹi/",
      "us": "/ˈɔɹdɪnɛɹi/"
    },
    "pos": "adj",
    "rootIds": [
      "ordin"
    ],
    "cefr": "B1",
    "frequencyRank": 1600,
    "difficulty": 1,
    "gloss": "普通的，平常的；平庸的",
    "decomposition": [
      {
        "form": "ordin",
        "lemma": "ōrdō / ordinis",
        "type": "root",
        "lang": "latin",
        "coreImage": "排列·序列",
        "stemVariant": "present"
      },
      {
        "form": "ary",
        "lemma": "-ārius（属于…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "排在常规序列里的"
      }
    ],
    "morphemeGloss": "ordin-（拉丁 ōrdō, ordinis「order 排列、序列」的词干 ordin-）+ -ary（-ārius「属于…的」形容词尾）：排在常规序列里的 → 普通的、平常的；毫无出格之处的 → 平庸的",
    "mnemonic": "早高峰的地铁车厢里所有人都低头刷手机，没有谁多看谁一眼——排在 ordin(常规序列) 里的样子，就是 ordinary",
    "examples": [
      {
        "en": "It was just an ordinary Tuesday until the fire alarm went off during lunch.",
        "zh": "那本来只是个普通的星期二，直到午餐时火警突然响起。"
      }
    ],
    "collocations": [
      "ordinary people",
      "ordinary day",
      "ordinary circumstances",
      "ordinary life"
    ],
    "synonyms": [
      "normal",
      "commonplace",
      "routine",
      "everyday"
    ],
    "antonyms": [
      "extraordinary",
      "unusual",
      "exceptional"
    ],
    "cognates": [
      "extraordinary",
      "coordinate",
      "coordination",
      "subordinate"
    ],
    "irregularities": [
      "root-teaching-required：ordinary 是 ōrdō / ordinis「排列·序列」根 B1 形容词入口——ordin-(序列) + -ary(属于…的) 把“普通的”还原成“排在常规序列里的”，学生由此锁定 ordin- = 序列 / 常规，再进 extraordinary(跳出序列)/coordinate(排进同一序列)/coordination(协同)/subordinate(排在序列下) 就有统一抓手。",
      "词源引文：ordinary < 古诺曼语 ordenarie < 古法语 ordinaire 等 < 古法语 ordinaire < 拉丁中世纪 ordinarius（ōrdinārius「regular, orderly 有规律的、有序的」的名词用法），来自拉丁 ōrdō「order 排列、序列」——cache 原文明写 from la ōrdinārius from la ordo ōrdō「order」。",
      "词源钩子：ōrdō「排列」→ 排在序列之内 → 常规 → 普通；ordinary 的“平常”不是“不存在”，而是“正好排在队列里、毫不出格”。",
      "词频注记：frequencyRank 1600 为起草期词频常识估计，无权威源；下同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordinary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*h₂er-}}\nFrom {{der|en|xno|ordenarie}}, {{m|fro|ordenaire}} et al., {{der|en|frm|ordinaire}}, and their source, {{der|en|la-med|ordinarius}}, noun use of {{der|en|la|ōrdinārius||regular, orderly}}, from {{m|la|ordo|ōrdō|order}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/ordinary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "extraordinary",
    "surface": "extraordinary",
    "ipa": {
      "uk": "/ɪkˈstɹɔːdɪn(ə)ɹi/",
      "us": "/ɪkˈstɹɔɹdɪnɛɹi/"
    },
    "pos": "adj",
    "rootIds": [
      "ordin"
    ],
    "cefr": "B1",
    "frequencyRank": 2300,
    "difficulty": 1,
    "gloss": "非凡的，惊人的；特别的",
    "decomposition": [
      {
        "form": "extra",
        "lemma": "extra-（beyond 超出、在…之外）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "跳出序列"
      },
      {
        "form": "ordin",
        "lemma": "ōrdō / ordinis",
        "type": "root",
        "lang": "latin",
        "coreImage": "排列·序列",
        "stemVariant": "present"
      },
      {
        "form": "ary",
        "lemma": "-ārius（属于…的形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "超出序列的"
      }
    ],
    "morphemeGloss": "extra-（extra-「beyond 超出、在…之外」）+ ordin-（ōrdō, ordinis「order 序列」）+ -ary（-ārius …的）：超出常规序列之外的 → 非凡的、惊人的；需要特别安排的 → 特别的",
    "mnemonic": "奥运选手跳出超出世界纪录的一米，全场起立——那一下跳出了 ordin(序列) 之外，extra(超出) 了所有人的预期，就是 extraordinary",
    "examples": [
      {
        "en": "The young pianist gave an extraordinary performance that left the audience silent.",
        "zh": "那位年轻钢琴家献上了一场惊人的演奏，观众久久鸦雀无声。"
      }
    ],
    "collocations": [
      "extraordinary ability",
      "extraordinary meeting",
      "extraordinary circumstances",
      "an extraordinary achievement"
    ],
    "synonyms": [
      "remarkable",
      "exceptional",
      "astonishing",
      "outstanding"
    ],
    "antonyms": [
      "ordinary",
      "unremarkable",
      "mediocre"
    ],
    "cognates": [
      "ordinary",
      "coordinate",
      "coordination",
      "subordinate"
    ],
    "irregularities": [
      "root-teaching-required：extraordinary 是 ōrdō / ordinis「排列·序列」根 B1 形容词入口——extra-(超出) + ordin-(序列) + -ary 把“非凡的”还原成“超出常规序列之外的”，学生由此看到 ordin- 的“序列”既造 ordinary(排在序列里) 也造 extraordinary(跳出序列)，一个前缀完成反义翻转，是本根最直观的前缀教学样本。",
      "词源引文：extraordinary < 拉丁 extrāōrdinārius = extra-「outside 在…之外」+ ordinary；cache 注 doublet extraordinaire（法语同源双式词）。",
      "对照钩子：extraordinary 与 ordinary 只差一个 extra-「beyond 超出」前缀——排在序列里是普通，跳出序列外是非凡；同型对照：extraordinary expenses 特别开支（超出常规预算）。",
      "词频注记：frequencyRank 2300 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'extraordinary'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|la:extrāōrdinārius|:af<surf>|extra-|ordinary|doublet=extraordinaire|text=++|tree=+}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/extraordinary",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "coordinate",
    "surface": "coordinate",
    "ipa": {
      "uk": "/kəʊˈɔː.dɪ.nɪt/",
      "us": "/koʊˈɔɹ.də.nɪt/"
    },
    "pos": "v",
    "rootIds": [
      "ordin"
    ],
    "cefr": "B2",
    "frequencyRank": 6800,
    "difficulty": 2,
    "gloss": "协调，配合；使动作协同",
    "decomposition": [
      {
        "form": "co",
        "lemma": "co- / com-（together 一起）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把各方排到一起"
      },
      {
        "form": "ordin",
        "lemma": "ōrdō / ordinis",
        "type": "root",
        "lang": "latin",
        "coreImage": "排列·序列",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-āre（第一变位动词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一起安排的动作"
      }
    ],
    "morphemeGloss": "co-（co-, com-「together 一起」）+ ordin-（ōrdō, ordinis「order 排列」）+ -ate（-āre 动词尾）：把…排到同一序列里、一起安排 → 协调、配合；使各方动作协同",
    "mnemonic": "乐队指挥左手压拍、右手抬拍，让弦乐和管乐踩在同一个拍点上——co(一起) + ordin(排列) 把大家排进同一序列，就是 coordinate",
    "examples": [
      {
        "en": "The two departments coordinate their schedules so the exhibition opens on the same day.",
        "zh": "两个部门协调日程，好让展览在同一天开幕。"
      }
    ],
    "collocations": [
      "coordinate efforts",
      "coordinate closely",
      "coordinate with",
      "coordinate the teams"
    ],
    "synonyms": [
      "harmonise",
      "synchronise",
      "organise together",
      "collaborate"
    ],
    "antonyms": [
      "conflict",
      "work at cross purposes"
    ],
    "cognates": [
      "ordinary",
      "extraordinary",
      "coordination",
      "subordinate"
    ],
    "irregularities": [
      "root-teaching-required：coordinate 是 ōrdō / ordinis「排列·序列」根 B2 动词入口——co-(一起) + ordin-(排列) + -ate 把“协调”还原成“把各方排进同一序列”，学生由此抓住 ordin- 的“排列”义在协作语境中的动词化，再进 coordination(其抽象名词)/ordinary/extraordinary/subordinate 就有统一抓手。",
      "词源引文：coordinate < 拉丁中世纪 coōrdinātus，coōrdinō「arrange together 一起安排」的完成被动分词，由 co- + ōrdinō「to order 排列」构成——cache 原文明写 co- + ōrdinō。",
      "词性注记：台账 pos=v 取“协调、配合”动词主干；同形 coordinate 还有形容词“并列的、同等级的”义（coordinate terms 并列项）与名词“坐标”义（x-y coordinate），动词用法是本组考查口径——coordinate with / coordinate the teams。",
      "同根成对：本根同时收录其名词 coordination，动词与名词共享 co- + ordin-，教学按词性分家。",
      "词频注记：frequencyRank 6800 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'coordinate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{bor|en|la-med|coōrdinātus}}, {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la-med|coōrdinō||arrange together}}, from {{af|la|co-|ōrdinō|nocat=1}}, equivalent to {{pre|en|co|ordinate}}. See {{af|en|-ate|id1=adjective|pos1=adjective-forming suffix}} for more. See also [[ordain]] and [[ordinate]].\n\n====Adjective====\n{{en-adj|-}}\n\n# Of the same rank; [[equal]].\n#: {{hypo|en|cohyponymous}}\n#: {{ux|en|two '''coordinate''' terms}}\n#* {{quote-book|en|author=w:Edmund Law|title=Considerations on the State of the World with regard to the Theory of Religion|year=1745|passage=whether there was one Supreme Governor of the world, or many '''co-ordinate''' powers presiding over each country}}\n\n=====Usage notes=====\n* The usual pronunciation of ‘oo’ in English is /uː/ or /ʊ/. The [[dieresis]] in the spelling [[coördinate]] emphasizes that the second o begins a separate syllable. However, the dieresis is becoming increasingly rare in US English typography, and was never common elsewhere, so the spelling [[coordinate]] predominates.\n\n=====Derived terms=====\n{{col4|en|hexacoordinate|incoordinate|nonacoordinate|noncoordinate|pentacoordinate|tetracoordinate|tricoordinate}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/coordinate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "coordination",
    "surface": "coordination",
    "ipa": {
      "uk": "/kəʊˌɔːdɪˈneɪʃən/",
      "us": "/koʊˌoɹdɪˈneɪʃən/"
    },
    "pos": "n",
    "rootIds": [
      "ordin"
    ],
    "cefr": "B2",
    "frequencyRank": 7400,
    "difficulty": 2,
    "gloss": "协调，协同；配合能力",
    "decomposition": [
      {
        "form": "co",
        "lemma": "co- / con-（together 一起）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "把各方排到一起"
      },
      {
        "form": "ordin",
        "lemma": "ōrdō / ordinis",
        "type": "root",
        "lang": "latin",
        "coreImage": "排列·序列",
        "stemVariant": "present"
      },
      {
        "form": "ation",
        "lemma": "-ātiō（动作抽象名词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "一起安排的状态"
      }
    ],
    "morphemeGloss": "co-（co-, con-「together 一起」）+ ordin-（ōrdō, ordinis「order 排列」）+ -ation（-ātiō 抽象动作名词尾）：把各方排进同一序列的动作与状态 → 协调、协同",
    "mnemonic": "啦啦队七人同时把花球抛起再接住，一次都没掉——那种 co(一起) + ordin(排列) 拉齐的本事，就是 coordination",
    "examples": [
      {
        "en": "The rescue operation depended on tight coordination between police, medics and volunteers.",
        "zh": "这次救援行动有赖于警方、医护与志愿者之间的紧密协同。"
      }
    ],
    "collocations": [
      "hand-eye coordination",
      "close coordination",
      "in coordination with",
      "improve coordination"
    ],
    "synonyms": [
      "cooperation",
      "harmony",
      "synchronisation",
      "teamwork"
    ],
    "antonyms": [
      "disorder",
      "confusion",
      "discord"
    ],
    "cognates": [
      "ordinary",
      "extraordinary",
      "coordinate",
      "subordinate"
    ],
    "irregularities": [
      "root-teaching-required：coordination 是 ōrdō / ordinis「排列·序列」根 B2 名词入口，与本根 coordinate 构成动词—名词同根对——co-(一起) + ordin-(排列) + -ation 把“协调、协同”凝固成抽象名词，学生由此看到 ordin- 的“排列”既造动作也造状态，再进 ordinary/extraordinary/subordinate 就有统一抓手。",
      "词源引文：coordination < 法语 coordination < 拉丁中世纪 coōrdinātiōnem（coōrdinātiō 的宾格），由 co- + ōrdinātiō 构成；形态上即 coordinate + -ion——cache 原文明写 co- + ōrdinātiō。",
      "形近辨析：coordination 与 corporation 都是长名词但不同源——coordin- 是 co-「一起」+ ordin-「排列」，corpor- 是 corpus「身体、团体」；勿把 coordination 的 -ordin- 与 -domin-（dominate 支配）混读。",
      "搭配注记：hand-eye coordination（手眼协调）是本词最高频的教学落点，指肢体动作彼此拉齐的能力——正是“把各方排进同一序列”的字面引申。",
      "词频注记：frequencyRank 7400 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'coordination'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{der|en|frm|coordination}}, from {{der|en|la-lat|coōrdinātiōnem}} (accusative of {{m|la|coōrdinātiō}}), from {{af|la|con-|ōrdinātiō|nocat=1}}. Morphologically {{suffix|en|coordinate|ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/coordination",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "subordinate",
    "surface": "subordinate",
    "ipa": {
      "uk": "/səˈbɔːdɪnət/",
      "us": "/səˈbɔɹdɪnət/"
    },
    "pos": "adj",
    "rootIds": [
      "ordin"
    ],
    "cefr": "B2",
    "frequencyRank": 8100,
    "difficulty": 2,
    "gloss": "下级的，从属的；次要的",
    "decomposition": [
      {
        "form": "sub",
        "lemma": "sub-（under 在…之下）",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "排在序列之下"
      },
      {
        "form": "ordin",
        "lemma": "ōrdō / ordinis",
        "type": "root",
        "lang": "latin",
        "coreImage": "排列·序列",
        "stemVariant": "present"
      },
      {
        "form": "ate",
        "lemma": "-ātus（完成被动分词形容词尾）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "被排在下方的"
      }
    ],
    "morphemeGloss": "sub-（sub-「under 在…之下」）+ ordin-（ōrdō, ordinis「order 序列」）+ -ate（-ātus 完成被动分词形容词尾）：被排在序列之下的 → 下级的、从属的；重要性排在后面的 → 次要的",
    "mnemonic": "公司组织架构图上，主管那一格正好画在经理下面一格——sub(在下) + ordin(序列)，被排在序列下方的那格，就是 subordinate",
    "examples": [
      {
        "en": "In this sentence, the clause beginning with “although” plays a subordinate role.",
        "zh": "在这个句子里，以 although 开头的分句处于从属地位。"
      }
    ],
    "collocations": [
      "subordinate clause",
      "subordinate position",
      "subordinate to",
      "a subordinate role"
    ],
    "synonyms": [
      "secondary",
      "inferior",
      "junior",
      "subservient"
    ],
    "antonyms": [
      "superior",
      "dominant",
      "principal"
    ],
    "cognates": [
      "ordinary",
      "extraordinary",
      "coordinate",
      "coordination"
    ],
    "irregularities": [
      "root-teaching-required：subordinate 是 ōrdō / ordinis「排列·序列」根 B2 形容词入口——sub-(在下) + ordin-(序列) + -ate 把“下级的、从属的”还原成“被排在序列之下的”，学生由此抓住 ordin- 的“序列”天然携带上下方位，再进 ordinary/extraordinary/coordinate/coordination 就能用“进序列、出序列、同序列、下序列”四个方位管住全根。",
      "词源引文：subordinate < 中古英语 subordinat < 拉丁中世纪 subōrdinātus，subōrdināre「to place in a lower order 把…排进较低序列」的过去分词 = sub-「under 在…之下」+ ōrdināre「to order 排列」——cache 原文明写 sub- + ordino ōrdināre「to order」。",
      "词性注记：台账 pos=adj 取“下级的、从属的、次要的”形容词主干；同形 subordinate 还有动词“使从属、使服从”义——sub-「在下」+ ordin-「排列」同源同构，两词性共用一个词干。",
      "语法钩子：subordinate clause（从句）——从属于主句的句子，是“从属”义在语言教学中最常用的落点；与 coordinate（并列 / 协调）在语法语境中恰好构成“并列 vs 从属”的对照。",
      "词频注记：frequencyRank 8100 为起草期词频常识估计，无权威源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'subordinate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|subordinat}}, from {{der|en|la-med|subōrdinātus}}, past participle of {{m|la|subordino|subōrdināre}}, from {{m|la|sub-}} + {{m|la|ordino|ōrdināre|to order}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/subordinate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-distinguish",
    "type": "meaning-mcq",
    "wordIds": [
      "distinguish"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "distinguish",
    "options": [
      "本能，天性；直觉",
      "区分，辨别；使有别于",
      "截然不同的，明显有别的；清晰分明的",
      "（物种）灭绝的；（火、光）熄灭的"
    ],
    "optionWordIds": [
      "instinct",
      "distinguish",
      "distinct",
      "extinct"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-distinguish",
    "type": "spell",
    "wordIds": [
      "distinguish"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "区分，辨别；使有别于",
    "rootHint": "stingu = 熄灭·区隔",
    "accepted": [
      "distinguish"
    ]
  },
  {
    "id": "cloze-stingu-distinguish",
    "type": "cloze",
    "wordIds": [
      "distinguish"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Even under the microscope, the two minerals are hard to ______ because their crystals look alike.",
    "requiredPos": "v",
    "correctWordId": "distinguish",
    "options": [
      "extinct",
      "distinct",
      "distinguish",
      "instinct"
    ]
  },
  {
    "id": "mcq-distinct",
    "type": "meaning-mcq",
    "wordIds": [
      "distinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "distinct",
    "options": [
      "区分，辨别；使有别于",
      "（物种）灭绝的；（火、光）熄灭的",
      "截然不同的，明显有别的；清晰分明的",
      "本能，天性；直觉"
    ],
    "optionWordIds": [
      "distinguish",
      "extinct",
      "distinct",
      "instinct"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-distinct",
    "type": "spell",
    "wordIds": [
      "distinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "截然不同的，明显有别的；清晰分明的",
    "rootHint": "stingu = 熄灭·区隔",
    "accepted": [
      "distinct"
    ]
  },
  {
    "id": "cloze-stingu-distinct",
    "type": "cloze",
    "wordIds": [
      "distinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Although the two neighbourhoods share a name, their street grids are ______ and easy to tell apart.",
    "requiredPos": "adj",
    "correctWordId": "distinct",
    "options": [
      "distinct",
      "distinguish",
      "instinct",
      "extinguish"
    ]
  },
  {
    "id": "mcq-extinct",
    "type": "meaning-mcq",
    "wordIds": [
      "extinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "extinct",
    "options": [
      "扑灭（火）；使终结，废除",
      "本能，天性；直觉",
      "（物种）灭绝的；（火、光）熄灭的",
      "截然不同的，明显有别的；清晰分明的"
    ],
    "optionWordIds": [
      "extinguish",
      "instinct",
      "extinct",
      "distinct"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-extinct",
    "type": "spell",
    "wordIds": [
      "extinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（物种）灭绝的；（火、光）熄灭的",
    "rootHint": "stingu = 熄灭·区隔",
    "accepted": [
      "extinct"
    ]
  },
  {
    "id": "cloze-stingu-extinct",
    "type": "cloze",
    "wordIds": [
      "extinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The island’s last known tortoise died in 2012, so the subspecies is now ______.",
    "requiredPos": "adj",
    "correctWordId": "extinct",
    "options": [
      "extinguish",
      "instinct",
      "distinguish",
      "extinct"
    ]
  },
  {
    "id": "mcq-extinguish",
    "type": "meaning-mcq",
    "wordIds": [
      "extinguish"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "extinguish",
    "options": [
      "扑灭（火）；使终结，废除",
      "区分，辨别；使有别于",
      "截然不同的，明显有别的；清晰分明的",
      "本能，天性；直觉"
    ],
    "optionWordIds": [
      "extinguish",
      "distinguish",
      "distinct",
      "instinct"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-extinguish",
    "type": "spell",
    "wordIds": [
      "extinguish"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "扑灭（火）；使终结，废除",
    "rootHint": "stingu = 熄灭·区隔",
    "accepted": [
      "extinguish"
    ]
  },
  {
    "id": "cloze-stingu-extinguish",
    "type": "cloze",
    "wordIds": [
      "extinguish"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Crews used foam rather than water to ______ the chemical fire on the dock.",
    "requiredPos": "v",
    "correctWordId": "extinguish",
    "options": [
      "extinguish",
      "distinct",
      "instinct",
      "extinct"
    ]
  },
  {
    "id": "mcq-instinct",
    "type": "meaning-mcq",
    "wordIds": [
      "instinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "instinct",
    "options": [
      "（物种）灭绝的；（火、光）熄灭的",
      "截然不同的，明显有别的；清晰分明的",
      "扑灭（火）；使终结，废除",
      "本能，天性；直觉"
    ],
    "optionWordIds": [
      "extinct",
      "distinct",
      "extinguish",
      "instinct"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-instinct",
    "type": "spell",
    "wordIds": [
      "instinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "本能，天性；直觉",
    "rootHint": "stingu = 熄灭·区隔",
    "accepted": [
      "instinct"
    ]
  },
  {
    "id": "cloze-stingu-instinct",
    "type": "cloze",
    "wordIds": [
      "instinct"
    ],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the smoke alarm sounded, her ______ was to grab the children and run outside.",
    "requiredPos": "n",
    "correctWordId": "instinct",
    "options": [
      "extinct",
      "extinguish",
      "distinguish",
      "instinct"
    ]
  },
  {
    "id": "mm-stingu",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "stingu"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'stingu' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "stingu",
    "options": [
      "甘甜·惬意",
      "均等·对等",
      "熄灭·区隔",
      "磨·损耗"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-dental",
    "type": "meaning-mcq",
    "wordIds": [
      "dental"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dental",
    "options": [
      "假牙，义齿（一副）",
      "牙的，牙齿的；牙科的",
      "洁牙剂，牙粉（靠摩擦清洁牙齿的制剂）",
      "三叉戟"
    ],
    "optionWordIds": [
      "denture",
      "dental",
      "dentifrice",
      "trident"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-dental",
    "type": "spell",
    "wordIds": [
      "dental"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "牙的，牙齿的；牙科的",
    "rootHint": "dent = 牙齿·咬合",
    "accepted": [
      "dental"
    ]
  },
  {
    "id": "cloze-dent-dental",
    "type": "cloze",
    "wordIds": [
      "dental"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The clinic offers free ______ screenings for children under twelve every June.",
    "requiredPos": "adj",
    "correctWordId": "dental",
    "options": [
      "trident",
      "dental",
      "indent",
      "denture"
    ]
  },
  {
    "id": "mcq-denture",
    "type": "meaning-mcq",
    "wordIds": [
      "denture"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "denture",
    "options": [
      "牙的，牙齿的；牙科的",
      "假牙，义齿（一副）",
      "洁牙剂，牙粉（靠摩擦清洁牙齿的制剂）",
      "三叉戟"
    ],
    "optionWordIds": [
      "dental",
      "denture",
      "dentifrice",
      "trident"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-denture",
    "type": "spell",
    "wordIds": [
      "denture"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "假牙，义齿（一副）",
    "rootHint": "dent = 牙齿·咬合",
    "accepted": [
      "denture"
    ]
  },
  {
    "id": "cloze-dent-denture",
    "type": "cloze",
    "wordIds": [
      "denture"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Grandpa keeps his ______ soaking in a glass by the sink overnight.",
    "requiredPos": "n",
    "correctWordId": "denture",
    "options": [
      "dental",
      "denture",
      "recurve",
      "indent"
    ]
  },
  {
    "id": "mcq-indent",
    "type": "meaning-mcq",
    "wordIds": [
      "indent"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "indent",
    "options": [
      "三叉戟",
      "牙的，牙齿的；牙科的",
      "缩进（段落）；压出凹痕，刻出锯齿边",
      "假牙，义齿（一副）"
    ],
    "optionWordIds": [
      "trident",
      "dental",
      "indent",
      "denture"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-indent",
    "type": "spell",
    "wordIds": [
      "indent"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "缩进（段落）；压出凹痕，刻出锯齿边",
    "rootHint": "dent = 牙齿·咬合",
    "accepted": [
      "indent"
    ]
  },
  {
    "id": "cloze-dent-indent",
    "type": "cloze",
    "wordIds": [
      "indent"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "To make the quotation stand out, the editor asked the designer to ______ the whole passage.",
    "requiredPos": "v",
    "correctWordId": "indent",
    "options": [
      "dental",
      "indent",
      "trident",
      "denture"
    ]
  },
  {
    "id": "mcq-trident",
    "type": "meaning-mcq",
    "wordIds": [
      "trident"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "trident",
    "options": [
      "假牙，义齿（一副）",
      "三叉戟",
      "洁牙剂，牙粉（靠摩擦清洁牙齿的制剂）",
      "牙的，牙齿的；牙科的"
    ],
    "optionWordIds": [
      "denture",
      "trident",
      "dentifrice",
      "dental"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-trident",
    "type": "spell",
    "wordIds": [
      "trident"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "三叉戟",
    "rootHint": "dent = 牙齿·咬合",
    "accepted": [
      "trident"
    ]
  },
  {
    "id": "cloze-dent-trident",
    "type": "cloze",
    "wordIds": [
      "trident"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "At the harbour entrance, a bronze sea god holds a ______ above the crashing waves.",
    "requiredPos": "n",
    "correctWordId": "trident",
    "options": [
      "indent",
      "dental",
      "trident",
      "pterygoid"
    ]
  },
  {
    "id": "mcq-dentifrice",
    "type": "meaning-mcq",
    "wordIds": [
      "dentifrice"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dentifrice",
    "options": [
      "缩进（段落）；压出凹痕，刻出锯齿边",
      "洁牙剂，牙粉（靠摩擦清洁牙齿的制剂）",
      "三叉戟",
      "假牙，义齿（一副）"
    ],
    "optionWordIds": [
      "indent",
      "dentifrice",
      "trident",
      "denture"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-dentifrice",
    "type": "spell",
    "wordIds": [
      "dentifrice"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "洁牙剂，牙粉（靠摩擦清洁牙齿的制剂）",
    "rootHint": "dent = 牙齿·咬合",
    "accepted": [
      "dentifrice"
    ]
  },
  {
    "id": "cloze-dent-dentifrice",
    "type": "cloze",
    "wordIds": [
      "dentifrice"
    ],
    "rootIds": [
      "dent"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The exhibit reconstructs how Victorian households stored ______ in porcelain jars by the washstand.",
    "requiredPos": "n",
    "correctWordId": "dentifrice",
    "options": [
      "dental",
      "videlicet",
      "dentifrice",
      "indent"
    ]
  },
  {
    "id": "mm-dent",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "dent"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dent' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dent",
    "options": [
      "真实",
      "牙齿·咬合",
      "相信·信赖",
      "芦苇·管"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-pedal",
    "type": "meaning-mcq",
    "wordIds": [
      "pedal"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pedal",
    "options": [
      "蜈蚣",
      "踏板（脚踩的操纵部件）",
      "加快，加速办理",
      "行人，步行者"
    ],
    "optionWordIds": [
      "centipede",
      "pedal",
      "expedite",
      "pedestrian"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-pedal",
    "type": "spell",
    "wordIds": [
      "pedal"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "踏板（脚踩的操纵部件）",
    "rootHint": "ped = 脚掌踏地",
    "accepted": [
      "pedal"
    ]
  },
  {
    "id": "cloze-ped-pedal",
    "type": "cloze",
    "wordIds": [
      "pedal"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The driving instructor reminded him to ease off the ______ when approaching the crosswalk.",
    "requiredPos": "n",
    "correctWordId": "pedal",
    "options": [
      "impede",
      "pedal",
      "compensate",
      "expedite"
    ]
  },
  {
    "id": "mcq-centipede",
    "type": "meaning-mcq",
    "wordIds": [
      "centipede"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "centipede",
    "options": [
      "加快，加速办理",
      "蜈蚣",
      "阻碍，妨碍",
      "行人，步行者"
    ],
    "optionWordIds": [
      "expedite",
      "centipede",
      "impede",
      "pedestrian"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-centipede",
    "type": "spell",
    "wordIds": [
      "centipede"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "蜈蚣",
    "rootHint": "ped = 脚掌踏地",
    "accepted": [
      "centipede"
    ]
  },
  {
    "id": "cloze-ped-centipede",
    "type": "cloze",
    "wordIds": [
      "centipede"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The children screamed when a long ______ with dozens of legs crawled out from under the log.",
    "requiredPos": "n",
    "correctWordId": "centipede",
    "options": [
      "centipede",
      "expedite",
      "express",
      "impede"
    ]
  },
  {
    "id": "mcq-pedestrian",
    "type": "meaning-mcq",
    "wordIds": [
      "pedestrian"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pedestrian",
    "options": [
      "加快，加速办理",
      "蜈蚣",
      "行人，步行者",
      "踏板（脚踩的操纵部件）"
    ],
    "optionWordIds": [
      "expedite",
      "centipede",
      "pedestrian",
      "pedal"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-pedestrian",
    "type": "spell",
    "wordIds": [
      "pedestrian"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "行人，步行者",
    "rootHint": "ped = 脚掌踏地",
    "accepted": [
      "pedestrian"
    ]
  },
  {
    "id": "cloze-ped-pedestrian",
    "type": "cloze",
    "wordIds": [
      "pedestrian"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A ______ stepped off the kerb without looking, and the bus had to brake hard.",
    "requiredPos": "n",
    "correctWordId": "pedestrian",
    "options": [
      "expedite",
      "immanent",
      "pedestrian",
      "impede"
    ]
  },
  {
    "id": "mcq-expedite",
    "type": "meaning-mcq",
    "wordIds": [
      "expedite"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "expedite",
    "options": [
      "蜈蚣",
      "阻碍，妨碍",
      "加快，加速办理",
      "行人，步行者"
    ],
    "optionWordIds": [
      "centipede",
      "impede",
      "expedite",
      "pedestrian"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-expedite",
    "type": "spell",
    "wordIds": [
      "expedite"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "加快，加速办理",
    "rootHint": "ped = 脚掌踏地",
    "accepted": [
      "expedite"
    ]
  },
  {
    "id": "cloze-ped-expedite",
    "type": "cloze",
    "wordIds": [
      "expedite"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "If we file the forms today, customs should be able to ______ our shipment before the weekend.",
    "requiredPos": "v",
    "correctWordId": "expedite",
    "options": [
      "pedal",
      "centipede",
      "expedite",
      "pedestrian"
    ]
  },
  {
    "id": "mcq-impede",
    "type": "meaning-mcq",
    "wordIds": [
      "impede"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "impede",
    "options": [
      "阻碍，妨碍",
      "蜈蚣",
      "加快，加速办理",
      "行人，步行者"
    ],
    "optionWordIds": [
      "impede",
      "centipede",
      "expedite",
      "pedestrian"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-impede",
    "type": "spell",
    "wordIds": [
      "impede"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "阻碍，妨碍",
    "rootHint": "ped = 脚掌踏地",
    "accepted": [
      "impede"
    ]
  },
  {
    "id": "cloze-ped-impede",
    "type": "cloze",
    "wordIds": [
      "impede"
    ],
    "rootIds": [
      "ped"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Fallen branches across the trail did little to ______ the experienced climbers.",
    "requiredPos": "v",
    "correctWordId": "impede",
    "options": [
      "centipede",
      "pedal",
      "impede",
      "pedestrian"
    ]
  },
  {
    "id": "mm-ped",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ped"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ped' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ped",
    "options": [
      "七·七重",
      "憎恨·嫌恶",
      "脚掌踏地",
      "投石·抛掷"
    ],
    "correctIndex": 2
  },
  {
    "id": "mcq-neuron",
    "type": "meaning-mcq",
    "wordIds": [
      "neuron"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "neuron",
    "options": [
      "神经官能症，神经症",
      "神经质的，焦虑多疑的；神经官能症的",
      "神经学，神经病学",
      "神经元（神经细胞）"
    ],
    "optionWordIds": [
      "neurosis",
      "neurotic",
      "neurology",
      "neuron"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-neuron",
    "type": "spell",
    "wordIds": [
      "neuron"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "神经元（神经细胞）",
    "rootHint": "neur = 神经·筋腱",
    "accepted": [
      "neuron"
    ]
  },
  {
    "id": "cloze-neur-neuron",
    "type": "cloze",
    "wordIds": [
      "neuron"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A single ______ can transmit an electrical impulse in a fraction of a millisecond.",
    "requiredPos": "n",
    "correctWordId": "neuron",
    "options": [
      "neuron",
      "neurotic",
      "tenable",
      "neural"
    ]
  },
  {
    "id": "mcq-neurotic",
    "type": "meaning-mcq",
    "wordIds": [
      "neurotic"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "neurotic",
    "options": [
      "神经质的，焦虑多疑的；神经官能症的",
      "神经学，神经病学",
      "神经元（神经细胞）",
      "神经的，神经系统的"
    ],
    "optionWordIds": [
      "neurotic",
      "neurology",
      "neuron",
      "neural"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-neurotic",
    "type": "spell",
    "wordIds": [
      "neurotic"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "神经质的，焦虑多疑的；神经官能症的",
    "rootHint": "neur = 神经·筋腱",
    "accepted": [
      "neurotic"
    ]
  },
  {
    "id": "cloze-neur-neurotic",
    "type": "cloze",
    "wordIds": [
      "neurotic"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the third break-in, she grew ______ about locking every window twice.",
    "requiredPos": "adj",
    "correctWordId": "neurotic",
    "options": [
      "neurology",
      "neurotic",
      "neurosis",
      "neuron"
    ]
  },
  {
    "id": "mcq-neurosis",
    "type": "meaning-mcq",
    "wordIds": [
      "neurosis"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "neurosis",
    "options": [
      "神经质的，焦虑多疑的；神经官能症的",
      "神经的，神经系统的",
      "神经官能症，神经症",
      "神经元（神经细胞）"
    ],
    "optionWordIds": [
      "neurotic",
      "neural",
      "neurosis",
      "neuron"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-neurosis",
    "type": "spell",
    "wordIds": [
      "neurosis"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "神经官能症，神经症",
    "rootHint": "neur = 神经·筋腱",
    "accepted": [
      "neurosis"
    ]
  },
  {
    "id": "cloze-neur-neurosis",
    "type": "cloze",
    "wordIds": [
      "neurosis"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The doctor attributed his compulsive hand-washing to a mild ______ rather than a physical illness.",
    "requiredPos": "n",
    "correctWordId": "neurosis",
    "options": [
      "neurosis",
      "neurotic",
      "oxytone",
      "neural"
    ]
  },
  {
    "id": "mcq-neural",
    "type": "meaning-mcq",
    "wordIds": [
      "neural"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "neural",
    "options": [
      "神经元（神经细胞）",
      "神经学，神经病学",
      "神经质的，焦虑多疑的；神经官能症的",
      "神经的，神经系统的"
    ],
    "optionWordIds": [
      "neuron",
      "neurology",
      "neurotic",
      "neural"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-neural",
    "type": "spell",
    "wordIds": [
      "neural"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "神经的，神经系统的",
    "rootHint": "neur = 神经·筋腱",
    "accepted": [
      "neural"
    ]
  },
  {
    "id": "cloze-neur-neural",
    "type": "cloze",
    "wordIds": [
      "neural"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Damage to the ______ tissue in his spine left him unable to move his legs.",
    "requiredPos": "adj",
    "correctWordId": "neural",
    "options": [
      "neuron",
      "neurology",
      "neurosis",
      "neural"
    ]
  },
  {
    "id": "mcq-neurology",
    "type": "meaning-mcq",
    "wordIds": [
      "neurology"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "neurology",
    "options": [
      "神经质的，焦虑多疑的；神经官能症的",
      "神经学，神经病学",
      "神经的，神经系统的",
      "神经元（神经细胞）"
    ],
    "optionWordIds": [
      "neurotic",
      "neurology",
      "neural",
      "neuron"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-neurology",
    "type": "spell",
    "wordIds": [
      "neurology"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "神经学，神经病学",
    "rootHint": "neur = 神经·筋腱",
    "accepted": [
      "neurology"
    ]
  },
  {
    "id": "cloze-neur-neurology",
    "type": "cloze",
    "wordIds": [
      "neurology"
    ],
    "rootIds": [
      "neur"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After her father’s stroke, she volunteered at the hospital’s ______ clinic every summer.",
    "requiredPos": "n",
    "correctWordId": "neurology",
    "options": [
      "neural",
      "inspire",
      "neurotic",
      "neurology"
    ]
  },
  {
    "id": "mm-neur",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "neur"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'neur' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "neur",
    "options": [
      "神经·筋腱",
      "黑色·幽暗",
      "停留·恒在",
      "行走·退让"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-ordinary",
    "type": "meaning-mcq",
    "wordIds": [
      "ordinary"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ordinary",
    "options": [
      "协调，配合；使动作协同",
      "非凡的，惊人的；特别的",
      "协调，协同；配合能力",
      "普通的，平常的；平庸的"
    ],
    "optionWordIds": [
      "coordinate",
      "extraordinary",
      "coordination",
      "ordinary"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-ordinary",
    "type": "spell",
    "wordIds": [
      "ordinary"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "普通的，平常的；平庸的",
    "rootHint": "ordin = 排列·序列",
    "accepted": [
      "ordinary"
    ]
  },
  {
    "id": "cloze-ordin-ordinary",
    "type": "cloze",
    "wordIds": [
      "ordinary"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The recipe calls for ______ flour, so there is no need to buy anything special.",
    "requiredPos": "adj",
    "correctWordId": "ordinary",
    "options": [
      "coordinate",
      "ordinary",
      "patriarch",
      "coordination"
    ]
  },
  {
    "id": "mcq-extraordinary",
    "type": "meaning-mcq",
    "wordIds": [
      "extraordinary"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "extraordinary",
    "options": [
      "下级的，从属的；次要的",
      "非凡的，惊人的；特别的",
      "普通的，平常的；平庸的",
      "协调，配合；使动作协同"
    ],
    "optionWordIds": [
      "subordinate",
      "extraordinary",
      "ordinary",
      "coordinate"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-extraordinary",
    "type": "spell",
    "wordIds": [
      "extraordinary"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "非凡的，惊人的；特别的",
    "rootHint": "ordin = 排列·序列",
    "accepted": [
      "extraordinary"
    ]
  },
  {
    "id": "cloze-ordin-extraordinary",
    "type": "cloze",
    "wordIds": [
      "extraordinary"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The volunteers showed ______ patience while rebuilding the village school brick by brick.",
    "requiredPos": "adj",
    "correctWordId": "extraordinary",
    "options": [
      "volvulus",
      "extraordinary",
      "coordination",
      "coordinate"
    ]
  },
  {
    "id": "mcq-coordinate",
    "type": "meaning-mcq",
    "wordIds": [
      "coordinate"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "coordinate",
    "options": [
      "协调，配合；使动作协同",
      "下级的，从属的；次要的",
      "协调，协同；配合能力",
      "普通的，平常的；平庸的"
    ],
    "optionWordIds": [
      "coordinate",
      "subordinate",
      "coordination",
      "ordinary"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-coordinate",
    "type": "spell",
    "wordIds": [
      "coordinate"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "协调，配合；使动作协同",
    "rootHint": "ordin = 排列·序列",
    "accepted": [
      "coordinate"
    ]
  },
  {
    "id": "cloze-ordin-coordinate",
    "type": "cloze",
    "wordIds": [
      "coordinate"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "As project lead, it is her job to ______ the work of the design and engineering teams.",
    "requiredPos": "v",
    "correctWordId": "coordinate",
    "options": [
      "coordination",
      "coordinate",
      "ordinary",
      "extraordinary"
    ]
  },
  {
    "id": "mcq-coordination",
    "type": "meaning-mcq",
    "wordIds": [
      "coordination"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "coordination",
    "options": [
      "协调，协同；配合能力",
      "非凡的，惊人的；特别的",
      "协调，配合；使动作协同",
      "普通的，平常的；平庸的"
    ],
    "optionWordIds": [
      "coordination",
      "extraordinary",
      "coordinate",
      "ordinary"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-coordination",
    "type": "spell",
    "wordIds": [
      "coordination"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "协调，协同；配合能力",
    "rootHint": "ordin = 排列·序列",
    "accepted": [
      "coordination"
    ]
  },
  {
    "id": "cloze-ordin-coordination",
    "type": "cloze",
    "wordIds": [
      "coordination"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Juggling three flaming torches requires years of practice and flawless hand-eye ______.",
    "requiredPos": "n",
    "correctWordId": "coordination",
    "options": [
      "subordinate",
      "ordinary",
      "extraordinary",
      "coordination"
    ]
  },
  {
    "id": "mcq-subordinate",
    "type": "meaning-mcq",
    "wordIds": [
      "subordinate"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "subordinate",
    "options": [
      "协调，协同；配合能力",
      "普通的，平常的；平庸的",
      "非凡的，惊人的；特别的",
      "下级的，从属的；次要的"
    ],
    "optionWordIds": [
      "coordination",
      "ordinary",
      "extraordinary",
      "subordinate"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-subordinate",
    "type": "spell",
    "wordIds": [
      "subordinate"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "下级的，从属的；次要的",
    "rootHint": "ordin = 排列·序列",
    "accepted": [
      "subordinate"
    ]
  },
  {
    "id": "cloze-ordin-subordinate",
    "type": "cloze",
    "wordIds": [
      "subordinate"
    ],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The teacher asked the students to underline every ______ clause in the paragraph.",
    "requiredPos": "adj",
    "correctWordId": "subordinate",
    "options": [
      "coordination",
      "coordinate",
      "subordinate",
      "semantics"
    ]
  },
  {
    "id": "mm-ordin",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "ordin"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ordin' group-42"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ordin",
    "options": [
      "大地·土地",
      "排列·序列",
      "躯体·肉身",
      "吞食·噬"
    ],
    "correctIndex": 1
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-stingu-distinguish",
    "translation": "即使在显微镜下，这两种矿物也很难区分，因为它们的晶体看起来一模一样。",
    "explanation": "be hard to ______ because their crystals look alike 构成因果：两样东西外观相似，所以难以把它们分开辨认，空位在 to 之后接动词原形；disting-（dis-「分开」+ stinguō「区隔」）即“分开区隔”，故选 distinguish；distinct 是形容词、不能作 hard to 之后的动词，extinct 是形容词、extinguish 虽是动词但句意是“相似而难分辨”不是“扑灭”，instinct 是名词、词性与 to 之后的动词位都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-stingu-distinct",
    "translation": "尽管两个街区同名，它们的街道格局截然不同，很容易分辨。",
    "explanation": "their street grids are ______ and easy to tell apart 中空位在系动词 are 之后作表语，修饰 street grids，与 easy to tell apart 并列，语义是“两者差异明显”；distinct-（distinctus「被区隔开的」，dis-「分开」+ stinguō）即“被区隔开的、明显有别的”，故选 distinct；distinguish 是动词、不能作 are 的表语，extinct 是“灭绝的”、不能形容街道格局，extinguish 是动词、instinct 是名词，词性都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-stingu-extinct",
    "translation": "这座岛上最后一只已知的陆龟已于 2012 年死亡，因此该亚种现已灭绝。",
    "explanation": "the subspecies is now ______ 中空位在系动词 is 之后作表语，主语是亚种、线索词 last known tortoise died 指向“一个物种已不复存在”；extinct-（extīnctus「被掐灭的」，ex- + stinguō「掐灭」）即“被彻底掐灭、不再存在的”，故选 extinct；distinguish 是动词、distinct 是“截然不同的”、extinguish 是动词、instinct 是名词，词性都不合 is 之后的表语，且语义都对不上“物种消失”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-stingu-extinguish",
    "translation": "救援人员用泡沫而不是水扑灭了码头上的化学火灾。",
    "explanation": "to ______ the chemical fire 中空位是 to 之后的动词原形，宾语是 the chemical fire，语义是“把火弄灭”；extinguish-（ex-「out」+ stinguō「to put out」）即“扑灭”，故选 extinguish；distinguish 是“区分”、宾语不能是 fire，distinct/extinct 是形容词、instinct 是名词，词性都不合 to 之后的动词位，且三者都无法与 the chemical fire 构成动宾搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-stingu-instinct",
    "translation": "警报响起时，她的第一反应是抓起孩子往外跑。",
    "explanation": "her ______ was to grab the children and run outside 中空位是所有格 her 修饰的单数名词，表语 to grab and run 描述“未加思考就做出的行为”，语义是“本能反应”；instinct-（īnstīnctus「被激起的」，in- + stinguō「to prick」）即“被从内部刺起的冲动”，故选 instinct；distinguish/extinguish 是动词、distinct/extinct 是形容词，词性都不合 her 之后的名词位，且“区分”“扑灭”“截然不同”“灭绝”都无法作 was 的主语来引出逃跑动作。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-dent-dental",
    "translation": "这家诊所每年六月为十二岁以下儿童提供免费牙齿检查。",
    "explanation": "free ______ screenings for children 中空位是 screenings 之前的定语，被 free 修饰、给儿童做的检查，语义是“与牙齿有关的检查”；dent-(牙齿) + -al(-ālis …的) 即“牙的”，故选 dental；denture 是名词“假牙”、不能作 screenings 的定语，indent/trident 是动词与名词、dentifrice 是名词“洁牙剂”，词性都不合 screenings 前的形容词位，且“假牙检查”“缩进检查”“三叉戟检查”“洁牙剂检查”均不成立。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-dent-denture",
    "translation": "爷爷每晚把假牙泡在水槽边的玻璃杯里。",
    "explanation": "Grandpa keeps his ______ soaking in a glass 中空位是所有格 his 修饰的名词，与 keeps soaking（泡着）搭配，语义是“可以泡在杯子里的牙齿替代物”；dent-(牙齿) + -ure(-ūra 一套) 即“一副牙齿”，故选 denture；dental 是形容词、不能作 his 之后的名词，indent 是动词、trident 是“三叉戟”不会泡在杯里，dentifrice 是“洁牙剂”、与 keeps soaking 的宾语逻辑不合——刷牙用的制剂不会整夜泡在杯中。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-dent-indent",
    "translation": "为了突出这段引文，编辑请排版员把整段缩进。",
    "explanation": "to ______ the whole passage 中空位是 to 之后的动词原形，宾语是 the whole passage，语境是排版编辑调整版面；in-(进入) + dent-(牙齿咬) 即“往里咬进去、留出缺口”，故选 indent；dental/denture/trident/dentifrice 均为名词或形容词，词性不合 to 之后的动词位，且“牙齿检查整段”“假牙整段”“三叉戟整段”“洁牙剂整段”都无法构成排版动作。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-dent-trident",
    "translation": "港口入口处，一尊青铜海神像高举一柄三叉戟，指向翻涌的浪涛。",
    "explanation": "holds a ______ above the crashing waves 中空位是 a 之后、holds 的宾语，主语是 sea god（海神），语义是“海神手持的兵器”；tri-(三) + dent-(牙齿) 即“三颗牙齿的兵器”，故选 trident；dental 是形容词、denture 是“假牙”不会被海神像高举为兵器，indent 是动词、dentifrice 是“洁牙剂”，词性与“海神手持”的宾语逻辑都不合，且三者都不是兵器。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-dent-dentifrice",
    "translation": "这件展品复原了维多利亚时代家庭如何在盥洗台旁的瓷罐里存放洁牙剂。",
    "explanation": "stored ______ in porcelain jars by the washstand 中空位是 stored 的宾语，地点线索 by the washstand（盥洗台旁）与容器 porcelain jars（瓷罐）指向“洗漱用的清洁制剂”；dentifr-(dens + fricare「磨」) + -ice 即“磨牙之物、洁牙剂”，故选 dentifrice；dental 是形容词、不能作 stored 的宾语，denture 是“假牙”、不会整罐存放于盥洗台，indent 是动词、trident 是兵器，词性与“盥洗台旁罐装洗漱品”的语境都不合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ped-pedal",
    "translation": "驾驶教练提醒他接近人行横道时要松开踏板。",
    "explanation": "ease off the ______ when approaching the crosswalk 中空位是 ease off（松开）的宾语，语境是开车经过人行横道时脚下要松开的部件；ped-(脚) + -al(脚踩之物) 即“踏板”，故选 pedal；centipede 是“蜈蚣”、pedestrian 是“行人”、expedite/impede 是动词，词性都不合 the 之后的名词宾语位，且“松开蜈蚣 / 松开行人”“松开加快 / 松开阻碍”在驾驶语境中均不成立。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ped-centipede",
    "translation": "当一只长着几十条腿的长虫从圆木下爬出来时，孩子们尖叫起来。",
    "explanation": "a long ______ with dozens of legs crawled out 中空位是 a long 修饰的单数名词，with dozens of legs（长着几十条腿）直接描述它的外形，crawled out 指向爬行的虫子；centi-(一百) + ped-(脚) 即“百足之虫”，故选 centipede；pedal 是“踏板”、pedestrian 是“行人”、expedite/impede 是动词，词性都不合 a long 之后的名词位，且只有 centipede 能与 dozens of legs 和 crawled 构成匹配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ped-pedestrian",
    "translation": "一名行人没看就走下路缘，公交车不得不急刹。",
    "explanation": "A ______ stepped off the kerb without looking 中空位是句子的主语，动作 stepped off the kerb（走下路缘）且没看路，语义是“走在路上的人”；ped-(脚) + -estrian(pedester「步行的」+ -ānus「…的人」) 即“靠脚走路的人”，故选 pedestrian；pedal 是“踏板”、centipede 是“蜈蚣”、expedite/impede 是动词，词性都不合句首主语的名词位，且只有“行人”会 stepped off the kerb 并触发公交急刹。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ped-expedite",
    "translation": "如果我们今天递交表格，海关应该能在周末前放行我们的货物。",
    "explanation": "customs should be able to ______ our shipment 中空位是 able to 之后的动词原形，宾语是 our shipment，施事是 customs（海关），语义是“让清关变快”；ex-(out 抽出) + ped-(脚) 即“把脚抽出来、不再被绊住”，故选 expedite；pedal/centipede/pedestrian 是名词、词性不合 to 之后的动词位，impede 虽是动词但词义是“阻碍”，与 should be able to 和 before the weekend 期待的“加速放行”方向相反——这正是本根 ex- 与 im- 的反义对照。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ped-impede",
    "translation": "横在小径上的断枝几乎没能阻碍这些经验丰富的登山者。",
    "explanation": "did little to ______ the experienced climbers 中空位是 to 之后的动词原形，宾语是 the experienced climbers，主语 Fallen branches（断枝）是障碍物，语义是“障碍对行进的影响”；im-(into 缠入) + ped-(脚) 即“把脚绊住”，故选 impede；pedal/centipede/pedestrian 是名词、词性不合 to 之后的动词位，expedite 虽是动词但词义是“加快”，与障碍物作主语和 did little to（几乎没能…）的让步语气不合——断枝只会“阻碍”不会“加快”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-neur-neuron",
    "translation": "单个神经元能在不到一毫秒的时间内传递一次电信号。",
    "explanation": "A single ______ can transmit an electrical impulse 中空位是 A single 修饰的主语，动作是 transmit an electrical impulse（传递电信号），时间线索 in a fraction of a millisecond 指向神经系统的传导单元；neur-(神经) + -on(单元) 即“神经的最小单元”，故选 neuron；neurotic 是形容词、neurosis 是“神经症”、neural 是形容词、neurology 是“神经学”，词性都不合 A single 之后的名词主语位，且只有 neuron 能作为传导电信号的细胞。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-neur-neurotic",
    "translation": "第三次入室盗窃后，她对每扇窗都要锁两遍变得神经质。",
    "explanation": "she grew ______ about locking every window twice 中空位在 grew 之后作表语，about locking every window twice 描述她对锁窗这件事的过度反应，语义是“变得过分焦虑、神经质”；neur-(神经) + -otic(异常状态的) 即“神经处于异常状态的”，故选 neurotic；neuron/neurosis/neurology 是名词、neural 是“神经的（结构）”，词性都不合 grew 之后的表语位，且“神经元 about 锁窗”“神经症 about 锁窗”“神经的组织 about 锁窗”均不成立——只有 neurotic 能修饰人的焦虑状态。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-neur-neurosis",
    "translation": "医生把他强迫性洗手归因于一种轻度神经症，而非身体疾病。",
    "explanation": "attributed his compulsive hand-washing to a mild ______ rather than a physical illness 中空位是 a mild 修饰的名词，与 rather than a physical illness（而非身体疾病）对照，语义是“一种心理 / 神经层面的病症”；neur-(神经) + -osis(病变) 即“神经的病变状态”，故选 neurosis；neuron 是“神经元”（细胞单位，不是病症）、neural 是形容词、neurotic 是形容词、neurology 是“学科”，词性都不合 a mild 之后的名词位，且只有 neurosis 能与 compulsive hand-washing 和 rather than a physical illness 构成“病症而非器质病”的对照。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-neur-neural",
    "translation": "他脊髓中的神经组织受损，导致双腿无法动弹。",
    "explanation": "Damage to the ______ tissue in his spine 中空位是 tissue（组织）之前的定语，地点线索 in his spine（脊髓中）与结果 left him unable to move his legs 指向“传导运动信号的组织”；neur-(神经) + -al(…的) 即“神经的”，故选 neural；neuron/neurosis/neurology 是名词、neurotic 是形容词但指“人的焦虑状态”，词性与语义都不合 tissue 之前的结构定语位——只有 neural tissue（神经组织）是解剖学上成立的搭配。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-neur-neurology",
    "translation": "父亲中风后，她每年夏天都到医院的神经科门诊做志愿者。",
    "explanation": "volunteered at the hospital’s ______ clinic 中空位是所有格 hospital’s 修饰、clinic 之前的定语，语境是父亲 stroke（中风）之后她去服务的科室；neur-(神经) + -ology(…学 / …科) 即“神经学、神经病学”，故选 neurology；neuron 是“神经元”、neurotic 是形容词、neurosis 是“神经症”、neural 是“神经的”，词性都不合 clinic 之前的学科 / 科室定语位，且只有 neurology clinic（神经科门诊）与中风后的就医场景直接对应。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ordin-ordinary",
    "translation": "这个食谱用的是普通面粉，所以不需要买任何特别的东西。",
    "explanation": "The recipe calls for ______ flour 中空位是 flour 之前的定语，与 so there is no need to buy anything special（所以不必买特别的东西）构成因果，语义是“平平常常、不需特别采购的”；ordin-(序列) + -ary(属于…的) 即“排在常规序列里的”，故选 ordinary；extraordinary 意为“非凡的”，与 no need to buy anything special 方向相反，coordinate/coordination/subordinate 是动词与名词、词性不合 flour 之前的形容词位，且“协调面粉”“协同面粉”“从属面粉”均不成立。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ordin-extraordinary",
    "translation": "志愿者们在砖瓦重砌乡村小学时表现出了非凡的耐心。",
    "explanation": "showed ______ patience 中空位是 patience 之前的定语，语境是 volunteers（志愿者）重建学校的长期付出，语义是“超出平常水平的”；extra-(超出) + ordin-(序列) + -ary 即“超出常规序列之外的”，故选 extraordinary；ordinary 虽是形容词但意为“普通的”，与重建学校所需的毅力语义相反，coordinate/coordination/subordinate 是动词与名词、词性不合 patience 之前的形容词位，且“协调的耐心”“协同的耐心”“从属的耐心”搭配均不自然。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ordin-coordinate",
    "translation": "作为项目负责人，她的工作是协调设计团队与工程团队的工作。",
    "explanation": "it is her job to ______ the work of the design and engineering teams 中空位是 to 之后的动词原形，宾语是 the work of … teams，施事是项目负责人，语义是“把两个团队的安排拉到一起”；co-(一起) + ordin-(排列) + -ate 即“把各方排进同一序列”，故选 coordinate；ordinary/extraordinary 是形容词、coordination 是名词、subordinate 是形容词，词性都不合 to 之后的动词位，且只有 coordinate 能以 the work of two teams 为宾语表达“让两队配合”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ordin-coordination",
    "translation": "抛接三支燃烧的火把需要多年练习和无懈可击的手眼协调。",
    "explanation": "flawless hand-eye ______ 中空位是 hand-eye 修饰的名词，与 requires years of practice 并列，语义是“肢体动作彼此拉齐的能力”；co-(一起) + ordin-(排列) + -ation(抽象名词) 即“把各方排进同一序列的状态”，故选 coordination；ordinary/extraordinary/subordinate 是形容词、coordinate 是动词，词性都不合 hand-eye 之后的名词位，且“手眼普通”“手眼非凡”“手眼从属”均无法与 juggling（抛接杂耍）搭配——只有 coordination 能构成 hand-eye coordination 这一固定短语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "questionId": "cloze-ordin-subordinate",
    "translation": "老师让学生把段落中每一个从属分句划出来。",
    "explanation": "underline every ______ clause 中空位是 clause 之前的定语，由 every 修饰，语境是语法练习中给分句分类，语义是“从属于主句的”；sub-(在下) + ordin-(序列) + -ate 即“被排在序列之下的”，故选 subordinate；ordinary/extraordinary 是“普通的 / 非凡的”、coordinate 是动词、coordination 是名词，词性都不合 clause 之前的形容词位，且语法体系中与主句相对的分句正是 subordinate clause（从句），只有 subordinate 能与 clause 构成这一标准术语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "stingu",
    "senses": [
      {
        "sense": "区隔·分开",
        "gloss": "di-/dis-「apart」+ stinguō「区隔、划开」：把…与其余分开",
        "hook": "鉴宝师在灯下把两枚铜钱并排分开，一枚有锈斑一枚没有",
        "words": [
          "distinguish",
          "distinct"
        ]
      },
      {
        "sense": "掐灭·熄掉",
        "gloss": "ex-「out 彻底」+ stinguō「to put out 掐灭」：火或物种被掐没",
        "hook": "消防员用湿毛毯盖住油锅火苗，两下掐掉",
        "words": [
          "extinguish",
          "extinct"
        ]
      },
      {
        "sense": "内部刺起",
        "gloss": "in-「in 向内」+ stinguō「to prick 刺、激起」：被从内部激起的冲动",
        "hook": "兔子闻到狐狸气味不假思索窜进灌木丛",
        "words": [
          "instinct"
        ]
      }
    ],
    "memoryHook": "stinguō 一个动词三个方向：dis-「分开」区隔 → distinguish/distinct（分清、有别），ex-「向外」掐火 → extinguish/extinct（扑灭、灭绝），in-「向内」刺起 → instinct（本能）——记住“隔·灭·激”三个前缀动作，五词全通；instinct 与 extinguish 同动词反前缀，一燃一灭是本根王牌对照。",
    "analogies": [
      "distinguish 与 distinct 是一动一静：distinguish 是“把…区隔开”的动作，distinct 是区隔之后“界限分明”的结果——distinctus 正是 distinguer 的完成被动分词。",
      "extinguish 与 extinct 也是一动一静：extinguish 是正在掐灭，extinct 是已经被掐没的状态——extīnctus 是 extinguō 的完成被动分词，cache 注二者互为 doublet。",
      "instinct 与 extinguish 同出 stinguō、前缀相反：ex- 把火向外掐灭（扑灭），in- 把冲动从内刺起（本能），一灭一燃，靠前缀分家。",
      "词源近亲：cache 注 stinguō related to stink——“刺鼻气味”与“掐灭”在原始词源上都来自“刺、扎”的意象，distinguish 的字面义 literally mark off「划线隔开」也是同一个“扎一下做记号”的动作。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "rootId": "dent",
    "senses": [
      {
        "sense": "牙齿本体",
        "gloss": "dēns, dentis「tooth 牙齿」：与牙有关的 / 一副牙",
        "hook": "牙医门牌上的 dental care，爷爷泡在杯里的整副假牙",
        "words": [
          "dental",
          "denture"
        ]
      },
      {
        "sense": "咬进去的缺口",
        "gloss": "in-/en-「into」+ dēns「tooth」：用牙咬进去留下的缺口",
        "hook": "按一下 Tab，段落开头往里咬进四个空格",
        "words": [
          "indent"
        ]
      },
      {
        "sense": "三颗牙齿的兵器",
        "gloss": "tri-「three」+ dēns「tooth」：三根如齿的尖叉",
        "hook": "海神举起三根尖齿的兵器砸开海面",
        "words": [
          "trident"
        ]
      },
      {
        "sense": "磨牙之物",
        "gloss": "dēns「tooth」+ fricāre「to rub 磨擦」：擦牙用的粉 / 剂",
        "hook": "老式广告里一罐白粉配一把湿刷，罐身印着 dentifrice",
        "words": [
          "dentifrice"
        ]
      }
    ],
    "memoryHook": "dens / dentis「牙齿·咬合」是本根的牙齿本体：dental(牙的) 与 denture(一副假牙) 围着它转，indent 是“用牙咬进去”留下的缺口（缩进、凹痕），trident 是“三颗牙齿”的兵器，dentifrice(dens + fricare「磨」) 是磨牙的洁牙剂——五词都在围绕同一张嘴做文章，前缀与后缀只决定是形容词、一套、往里、三个还是磨擦。",
    "analogies": [
      "dental 与 denture：同出 dēns，-al(-ālis) 造形容词“牙的”，-ure(-ūra) 造名词“一副牙”——同一颗牙齿，尾巴决定是属性还是一套实体。",
      "indent 与 trident 方向相对：indent 是 in-「往里咬」（缩进、凹痕），trident 是 tri-「三颗牙」向外张开的兵器——前缀一个表进入一个表数量，同一个 dens 做出两种完全不同的东西。",
      "dentifrice 与 friction 共享 fric-「磨擦」：dentifrice 是“磨牙之物”，friction 是“磨出来的阻力”——dens + fricāre 的“磨”与日常 friction 的“磨”是同一个拉丁动词。",
      "换根背景：dent 顶替原定 iter（Latin iterum / itero 重来·反复）——iter 系词证据封锁（偏差⑩），台账已冻结换根，本根 dens/dentis 词干一律回指“牙齿·咬合”，勿按旧 fillable 榜回填 iter 词。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "rootId": "ped",
    "senses": [
      {
        "sense": "脚下踩的部件",
        "gloss": "pēs, pedis「foot」+ -ālis：脚踩的操纵部件",
        "hook": "骑车下坡时右脚踩住不放的那块板",
        "words": [
          "pedal"
        ]
      },
      {
        "sense": "靠脚走路的人",
        "gloss": "pedester「on foot」+ -ānus：用两只脚走路的人",
        "hook": "红灯亮起斑马线上抱袋小跑的一群人",
        "words": [
          "pedestrian"
        ]
      },
      {
        "sense": "一百只脚",
        "gloss": "centi-「hundred」+ pēs「foot」：百足之虫",
        "hook": "石缝里钻出来一节一节腿看花眼的虫",
        "words": [
          "centipede"
        ]
      },
      {
        "sense": "把脚抽出来",
        "gloss": "ex-「out」+ pēs「foot」→ expeditus「unfettered」：加快",
        "hook": "快递员扯开缠在脚上的包装绳转身就跑",
        "words": [
          "expedite"
        ]
      },
      {
        "sense": "把脚绊住",
        "gloss": "im-「into」+ pēs「foot」→ impediō「to shackle」：阻碍",
        "hook": "越野选手双脚陷进烂泥，每拔一步被拽回去",
        "words": [
          "impede"
        ]
      }
    ],
    "memoryHook": "pēs / pedis「脚掌踏地」是本根的脚：脚下踩的 pedal(踏板)、靠脚走的 pedestrian(行人)、一百只脚的 centipede(蜈蚣)，再到两条脚习语——ex + pes 把脚抽出 = expedite 加快，im + pes 把脚绊住 = impede 阻碍。记住“抽出就快、绊住就慢”，本根五词全部咬住同一只脚。",
    "analogies": [
      "expedite 与 impede 是本根王牌反义对：同一只 pēs「脚」，ex- 把脚抽出来（加快），im- 把脚缠进去（阻碍）——一出一进，方向相反，词义相反。",
      "pedal 与 pedestrian：pedal 是脚踩的“物”（-al 名词化），pedestrian 是用脚走的“人”（pedester + -ānus）——同一只脚，尾巴决定是部件还是行人。",
      "centipede 与 pedestrian：centipede 是“一百只脚”的虫（centi- + pēs），pedestrian 是“两只脚”的人（pedester + -ānus）——数量夸张与普通步行者之间的幽默反差，两词一虫一人却共享同一只 pēs。",
      "同形异义红线：机械池中的 pedant / pediatric / pedagogy 属希腊 παῖς / paid-「孩子」（pais 而非拉丁 pes），台账已剔除——本根只走 pes/pedis「脚」，两族不互列 cognates、lemma 不互串。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "rootId": "neur",
    "senses": [
      {
        "sense": "神经的单元",
        "gloss": "νεῦρον「nerve」+ -on：神经系统的最小单元",
        "hook": "课本上一个细胞伸出树突，像电话线的接线盒",
        "words": [
          "neuron"
        ]
      },
      {
        "sense": "神经的病变",
        "gloss": "neur- + -osis / -otic：神经的病变（名词）与异常状态（形容词）",
        "hook": "医生写下“神经 + 病”，患者长期焦虑拧出来的症",
        "words": [
          "neurosis",
          "neurotic"
        ]
      },
      {
        "sense": "神经的结构",
        "gloss": "νεῦρον + -alos：与神经或神经通路有关的",
        "hook": "解剖图上从脊髓通向四肢的那片蓝色纤维",
        "words": [
          "neural"
        ]
      },
      {
        "sense": "神经的学科",
        "gloss": "νεῦρον + -logia：研究神经的医学学科",
        "hook": "医院走廊尽头门牌 Dept. of Neurology",
        "words": [
          "neurology"
        ]
      }
    ],
    "memoryHook": "νεῦρον「神经·筋腱」是本根的电线：单根电线是 neuron(神经元)，电线绷坏出状态是 neurosis / neurotic(神经症 / 神经质)，说“电线的”是 neural(神经的)，整门研究电线的学问是 neurology(神经学)——五词全部接在同一根 νεῦρον 上，后缀只决定是单元、病变、属性还是学科。",
    "analogies": [
      "neuron 与 proton / electron：νεῦρον + -on 的 -on 与 proton(质子)、electron(电子) 的 -on 同为“单元”尾——神经系统的“基本粒子”就是神经元。",
      "neurosis 与 neurotic：-osis 是名词的“病”，-otic 是形容词的“处于异常状态的”——同一个 neur-，尾巴决定是病症还是人的状态，两词常在同一诊断语境成对出现。",
      "neural 与 neurology：-al 造形容词“神经的”，-ology 造名词“神经学”——希腊 νεῦρον 进入英语后词干几乎不变，全靠后缀分工，是本根“词干稳定、后缀活跃”的样本。",
      "换根背景：neur 顶替原定 haem（Ancient Greek αἷμα 鲜血）——haem 系词证据封锁（偏差⑩），台账已冻结换根，本根词干一律回指 νεῦρον，勿按旧 fillable 榜回填 haem 词。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  },
  {
    "rootId": "ordin",
    "senses": [
      {
        "sense": "排在序列之内",
        "gloss": "ōrdō「order 序列」+ -ārius：属于常规序列的",
        "hook": "早高峰地铁里人人低头刷手机，没人多看谁一眼",
        "words": [
          "ordinary"
        ]
      },
      {
        "sense": "跳出序列之外",
        "gloss": "extra-「beyond」+ ordin- + -ārius：超出常规序列的",
        "hook": "奥运选手跳出超出世界纪录的一米，全场起立",
        "words": [
          "extraordinary"
        ]
      },
      {
        "sense": "排进同一序列",
        "gloss": "co-「together」+ ōrdinō「to order」：把各方排进同一序列",
        "hook": "乐队指挥让弦乐和管乐踩在同一个拍点上",
        "words": [
          "coordinate",
          "coordination"
        ]
      },
      {
        "sense": "排在序列之下",
        "gloss": "sub-「under」+ ōrdināre：被排进较低序列",
        "hook": "组织架构图上主管那一格正好画在经理下面",
        "words": [
          "subordinate"
        ]
      }
    ],
    "memoryHook": "ōrdō / ordinis「排列·序列」是一条看不见的队列：排在队列里 = ordinary(普通)，跳出队列 = extraordinary(非凡)，把大家排进同一队列 = coordinate / coordination(协调 / 协同)，排在队列下方 = subordinate(下级的、从属的)——记住“进队列、出队列、同队列、下队列”四个方位，五词全通。",
    "analogies": [
      "ordinary 与 extraordinary 只差一个 extra-「beyond 超出」前缀：排在序列内是普通，跳出序列外是非凡——本根最直观的前缀反义对照。",
      "coordinate 与 coordination 是动词与名词的同根对：co-「一起」+ ordin-「排列」，-āre 造“一起安排”的动作，-ātiō 把动作凝固成抽象名词“协调、协同”，两词本组成对收录。",
      "subordinate 与 coordinate 方向相反：co- 把各方拉到同一序列（平级协作），sub- 把一方压到序列之下（上下从属）——同一个 ōrdō，前缀决定是平还是下；语法语境中 coordinate（并列）与 subordinate（从属）正好是分句关系的两极。",
      "ordin 根与英语 order 直通：ordinary / extraordinary / coordinate / subordinate 的 -ordin- 全部来自 ōrdō，而英语 order 本身就是拉丁 ōrdō 经古法语 ordre 借入的直系后裔——学这四词等于同时在学 order 的词源。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-42.draft.ts（group-42）"
      ]
    }
  }
];
