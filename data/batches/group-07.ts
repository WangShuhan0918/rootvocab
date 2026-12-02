/**
 * 组批次 group-07（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "abduct",
    "surface": "abduct",
    "ipa": {
      "uk": "/æbˈdʌkt/",
      "us": "/æbˈdʌkt/"
    },
    "pos": "v",
    "rootIds": [
      "duct"
    ],
    "cefr": "C1",
    "frequencyRank": 11500,
    "difficulty": 2,
    "gloss": "劫持，诱拐",
    "decomposition": [
      {
        "form": "ab",
        "lemma": "ab-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "离开·夺走"
      },
      {
        "form": "duct",
        "lemma": "dūcere",
        "type": "root",
        "lang": "latin",
        "coreImage": "引导",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "ab-(夺走、离开) + duct(引导)：把人从原处强行引走 → 劫持、诱拐",
    "mnemonic": "ab(夺走) + duct(引导)：坏人把路人 duct(引)上一辆没有牌照的车，然后 abduct(劫走)——本义就是“引离原地”。",
    "examples": [
      {
        "en": "The film’s plot turns on a plan to abduct an heiress for ransom.",
        "zh": "这部电影的情节围绕一桩为勒索赎金而绑架女继承人的阴谋展开。"
      }
    ],
    "collocations": [
      "abduct a child",
      "attempt to abduct",
      "abduct for ransom"
    ],
    "synonyms": [
      "kidnap",
      "seize",
      "snatch"
    ],
    "antonyms": [
      "rescue",
      "release"
    ],
    "cognates": [
      "adduct",
      "conduct",
      "deduct",
      "induction"
    ],
    "irregularities": [
      "ab-(离开、夺走) 与 ad-(朝向) 仅一字母之差、方向相反：abduct 把人引离原地，adduct 把肢体引向中线——两词成对讲授。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'abduct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|la:abductus|tree=1}}\nFrom {{der|en|la|abductus}}, perfect passive participle of {{m|la|abduco||to lead away}}, from {{m|la|ab||away}} + {{m|la|duco||to lead}}.<ref>{{R:CDOE|page=2}}</ref>\n* {{sense|physiology}} {{back-form|en|abduction}}.<ref>{{R:MW3 1976|page=3}}</ref>",
      "sourceUrl": "https://en.wiktionary.org/wiki/abduct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "adduct",
    "surface": "adduct",
    "ipa": {
      "uk": "/əˈdʌkt/",
      "us": "/ˈæ.dʌkt/"
    },
    "pos": "v",
    "rootIds": [
      "duct"
    ],
    "cefr": "C2",
    "frequencyRank": 18500,
    "difficulty": 3,
    "gloss": "（解剖）内收",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向"
      },
      {
        "form": "duct",
        "lemma": "dūcere",
        "type": "root",
        "lang": "latin",
        "coreImage": "引导",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "ad-(朝向) + duct(引)：把肢体朝身体中线引 → 内收",
    "mnemonic": "ad(朝向) + duct(引导)：解剖课上把手臂 duct(引)回身体一侧，这个动作叫 adduct——和 abduct(引离)正好相反。",
    "examples": [
      {
        "en": "To test the nerve, the doctor will ask you to adduct your fingers against resistance.",
        "zh": "为了检查神经，医生会让你在阻力下内收手指。"
      }
    ],
    "collocations": [
      "adduct the thumb",
      "adduct a limb",
      "adduct vs abduct"
    ],
    "synonyms": [
      "draw inward",
      "bring toward the midline"
    ],
    "cognates": [
      "abduct",
      "conduct",
      "deduct",
      "induction"
    ],
    "irregularities": [
      "adduct 的 -duct 是动词词干，名词形式是 adduction；与 abduct 成对，分别对应解剖“内收”与“外展”（abduct 另有“劫持”义）。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'adduct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*dewk-}}\nBorrowed from {{bor|en|la|adductus}}, past participle of {{m|la|adduco}}. See [[adduce]].",
      "sourceUrl": "https://en.wiktionary.org/wiki/adduct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "conduct",
    "surface": "conduct",
    "ipa": {
      "uk": "/ˈkɒndʌkt/",
      "us": "/ˈkɑndʌkt/"
    },
    "pos": "v",
    "rootIds": [
      "duct"
    ],
    "cefr": "B2",
    "frequencyRank": 2600,
    "difficulty": 1,
    "gloss": "指挥；实施",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·彻底"
      },
      {
        "form": "duct",
        "lemma": "dūcere",
        "type": "root",
        "lang": "latin",
        "coreImage": "引导",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "con-(共同、彻底地) + duct(引导)：把一群人或一件事整体引向目标 → 指挥、带领、实施",
    "mnemonic": "con(一起) + duct(引导)：指挥家把几十只手一起 duct(引)向同一个节拍，他做的事就是 conduct 乐队。",
    "examples": [
      {
        "en": "The inspector will conduct a full safety audit of the plant next month.",
        "zh": "检查员下个月将对工厂进行一次全面安全审计。"
      }
    ],
    "collocations": [
      "conduct an orchestra",
      "conduct a survey",
      "conduct business"
    ],
    "synonyms": [
      "direct",
      "lead",
      "carry out"
    ],
    "cognates": [
      "abduct",
      "adduct",
      "deduct",
      "induction"
    ],
    "irregularities": [
      "root-teaching-required：conduct 是 duct 家族最高频的入口词——学习者先认识“指挥、实施”，教学时拆回 con-(彻底地) + duct(引导)，说明指挥乐队与实施审计共用同一个“引导”动作，后续 abduct/deduct/induction 才有抓手。",
      "con- 在此宜理解为“彻底地、全程地”：conduct an orchestra 是把全场引向同一节拍，conduct a survey 是把整个过程引到底，不要只按“共同”理解。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'conduct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*dewk-}}\nFrom {{der|en|la-lat|conductus|t=defense, escort}}, from {{der|en|la|conductus}}, perfect passive participle of {{m|la|condūcō|t=bring together}}; see also {{m|en|conduce}}. Displaced native {{noncog|ang|þēaw}}. {{doublet|en|conduit}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/conduct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "deduct",
    "surface": "deduct",
    "ipa": {
      "uk": "/dɪˈdʌkt/",
      "us": "/dɪˈdʌkt/"
    },
    "pos": "v",
    "rootIds": [
      "duct"
    ],
    "cefr": "B2",
    "frequencyRank": 5800,
    "difficulty": 2,
    "gloss": "扣除，减去",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向下·引走"
      },
      {
        "form": "duct",
        "lemma": "dūcere",
        "type": "root",
        "lang": "latin",
        "coreImage": "引导",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "de-(向下、引走) + duct(引导)：把一笔钱从总额里引出去 → 扣除、减去",
    "mnemonic": "de(向下) + duct(引导)：工资条上被 de(向下)拉走的那一栏，就是被 deduct(扣掉)的税款。",
    "examples": [
      {
        "en": "The insurer will deduct the excess from any reimbursement it sends you.",
        "zh": "保险公司会从给你的任何赔付中扣除免赔额。"
      }
    ],
    "collocations": [
      "deduct from",
      "deduct tax",
      "deduct a fee"
    ],
    "synonyms": [
      "subtract",
      "withhold",
      "take off"
    ],
    "antonyms": [
      "add",
      "refund"
    ],
    "cognates": [
      "abduct",
      "adduct",
      "conduct",
      "induction"
    ],
    "irregularities": [
      "root-teaching-required：deduct 是“从总额中引走一部分”的教学锚点——de-(引走) + duct(引导)直接对应名词 deduction，先教动词再教 deduction 更顺。",
      "deduct(扣除) 与 deduce(推断) 同为 de- + dūcere，但前缀 de- 在两词里分别取“引走”与“向下探究”，词义分家——须并排辨析，勿混写。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'deduct'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*dewk-}}\nBorrowed from {{bor|en|la|deductus}}, perfect passive participle of verb {{m|la|deduco|deducere|lead from}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/deduct",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "induction",
    "surface": "induction",
    "ipa": {
      "uk": "/ɪnˈdʌkʃən/",
      "us": "/ɪnˈdʌkʃən/"
    },
    "pos": "n",
    "rootIds": [
      "duct"
    ],
    "cefr": "C1",
    "frequencyRank": 9500,
    "difficulty": 2,
    "gloss": "归纳；电磁感应",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "进入·朝内",
        "polysemy": "into"
      },
      {
        "form": "duc",
        "lemma": "dūcere",
        "type": "root",
        "lang": "latin",
        "coreImage": "引导",
        "stemVariant": "present"
      },
      {
        "form": "tion",
        "lemma": "-tio",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "in-(引入) + duc(引导) + -tion(结果名词)：把个别观察引成一般结论 → 归纳；把磁场影响引入线圈 → 感应",
    "mnemonic": "in(引入) + duc(引导)：从几只白天鹅归纳出“天鹅是白的”，就是把零散观察 in(引)成一条规律。",
    "examples": [
      {
        "en": "The textbook separates deductive proof from induction, which builds a claim case by case.",
        "zh": "教材把演绎证明与归纳区分开来，后者逐个案例地建立结论。"
      }
    ],
    "collocations": [
      "induction reasoning",
      "electromagnetic induction",
      "job induction"
    ],
    "synonyms": [
      "inference",
      "generalization"
    ],
    "cognates": [
      "abduct",
      "adduct",
      "conduct",
      "deduct"
    ],
    "irregularities": [
      "induction 的 -tion 是名词后缀，词根用现在词干 duc-（dūcere），与 conduct/abduct/deduct 的分词词干 duct- 同源而形态不同——同根两词干对照讲授。",
      "induction 的 in- 是“引入”（polysemy: into），与 innocent 的否定 in- 方向相反；按 polysemy 分流，勿串味。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'induction'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*dewk-}}\n{{inh+|en|enm|induction}}, from {{der|en|fro|induction}}, from {{der|en|la|inductiō}}, from {{m|la|indūcō|t=to lead}}. {{surf|en|induct|-ion}} or {{af|en|induce|-tion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/induction",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "progress",
    "surface": "progress",
    "ipa": {
      "uk": "/ˈpɹəʊ.ɡɹɛs/",
      "us": "/ˈpɹɑ.ɡɹɛs/"
    },
    "pos": "n",
    "rootIds": [
      "gress"
    ],
    "cefr": "B2",
    "frequencyRank": 1800,
    "difficulty": 1,
    "gloss": "进步，进展",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "pro-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向前"
      },
      {
        "form": "gress",
        "lemma": "gradī",
        "type": "root",
        "lang": "latin",
        "coreImage": "行走",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "pro-(向前) + gress(步、走)：一直向前迈出的步子 → 进步、进展",
    "mnemonic": "pro(往前) + gress(迈步)：进度条每向前 gress 一格，项目就多一分 progress。",
    "examples": [
      {
        "en": "With every chapter finished, the writer could see real progress toward her deadline.",
        "zh": "每写完一章，这位作家都能看到自己正稳步接近截稿日。"
      }
    ],
    "collocations": [
      "make progress",
      "steady progress",
      "progress on"
    ],
    "synonyms": [
      "advancement",
      "headway",
      "development"
    ],
    "antonyms": [
      "stagnation",
      "setback"
    ],
    "cognates": [
      "aggression",
      "transgress",
      "regress",
      "ingress"
    ],
    "irregularities": [
      "root-teaching-required：progress 是 gress 家族最高频的入口词——pro-(向前) + gress(步)字面即“往前迈的步子”，把名词“进展”还原成可见的迈步动作，regress(往回走) 才能成对记住。",
      "gress 是完成分词词干 gressus，现在词干为 grad-/gred-；progress 落在 gress- 上，拼写保留了“步”的完整形态。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'progress'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*per-|id1=before|*gʰredʰ-}}\nFrom {{inh|en|enm|progresse}}, from {{der|en|fro|progres||a going forward}}, from {{der|en|la|prōgressus||an advance}}, from the participle stem of {{m|la|prōgredī||to go forward, advance, develop}}, from {{prefix|la|pro-|t1=forth, before|gradior|alt2=gradi|t2=to walk, go|nocat=1}}. Displaced native {{ncog|ang|forþgang}}.\n\n====Pronunciation====\n* {{enPR|prō'grĕs|a=RP}}, {{IPA|en|/ˈpɹəʊ.ɡɹɛs/}}\n* {{audio|en|en-uk-progress.ogg|a=UK}}\n* {{enPR|prä'grĕs|a=GA}}, {{IPA|en|/ˈpɹɑ.ɡɹɛs/|/-ɹəs/}}\n* {{audio|en|en-us-progress-noun.ogg|a=US}}\n* {{IPA|en|/ˈpɹoʊ.ɡɹɛs/|[ˈp(ʰ)ɹoː.ɡɹɛs]|a=CA}}\n* {{IPA|en|/ˈpɹəʉ.ɡɹes/|[ˈpɹɐʉ.ɡɹes]|a=AU}}\n* {{IPA|en|/ˈpɹɐʉ.ɡɹes/|a=NZ}}\n* {{rhymes|en|əʊɡɹɛs|ɒɡɹɛs|s=2}}\n\n====Noun====\n{{en-noun|-|es}}\n\n# [[movement|Movement]] or [[advancement]] through a series of events, or points in time; development through time. {{defdate|from 15th c.}}\n#: {{ux|en|Testing for the new antidote is currently in '''progress'''.}}\n# Specifically, advancement to a [[higher]] or more developed state; [[development]], [[growth]]. {{defdate|from 15th c.}}\n#: {{ux|en|Science has made extraordinary '''progress''' in the last fifty years.}}\n#* {{RQ:Wolfe New Sun|4|XXVIII|239|You wish for '''progress'''? The Ascians have it. They are deafened by it, crazed by the death of Nature till they are ready to accept Erebus and the rest as gods.}}\n#* {{quote-journal\n|en\n|date=2012-01\n|author=Stephen Ledoux\n|title=Behaviorism at 100\n|volume=100\n|issue=1\n|page=60\n|magazine=w:American Scientist\n|url=http://www.americanscientist.org/issues/feature/2012/1/behaviorism-at-100\n|passage=Becoming more aware of the '''progress''' that scientists have made on behavioral fronts can reduce the risk that other natural scientists will resort to mystical agential accounts when they exceed the limits of their own disciplinary training.\n|accessdate=12 May 2013\n|archiveurl=https://web.archive.org/web/20131110010832/http://www.americanscientist.org/issues/feature/2012/1/behaviorism-at-100\n|archivedate=10 November 2013\n}}\n# An official [[journey]] made by a [[monarch]] or other high personage; a state journey, a [[circuit]]. {{defdate|from 15th c.}}\n#* {{RQ:Thackeray Vanity Fair|passage=... Queen Elizabeth in one of her '''progresses''', stopping at Crawley to breakfast, was so delighted with some remarkably fine Hampshire beer which was then presented to her by the Crawley of the day (a handsome gentleman with a trim beard and a good leg), that she forthwith erected Crawley into a borough to send two members to Parliament ...|7}}\n#* {{quote-book|en|year=2011|author=Thomas Penn|title=Winter King|page=124|publisher=Penguin|year_published=2012\n|passage=With the king about to go on '''progress''', the trials and executions were deliberately timed.}}\n# {{lb|en|now|_|rare}} A [[journey]] forward; [[travel]]. {{defdate|from 15th c.}}\n#* {{RQ:Hardy Woodlanders|text=Now Tim began to be struck with these loitering '''progresses''' along the garden boundaries in the gloaming, and wondered what they boded.}}\n# Movement [[onwards]], [[forwards]], or towards a specific objective or direction; [[advance]]. {{defdate|from 16th c.}}\n#: {{ux|en|The thick branches overhanging the path made '''progress''' difficult.}}\n\n=====Usage notes=====\n* To ''[[make]] progress'' is often used instead of the verb ''[[progress]]''. This allows complex modification of ''progress'' in ways that cannot be well approximated by adverbs modifying the verb. See '''[[:Appendix:Collocations of do, have, make, and take]]'''\n\n=====Derived terms=====\n{{col|en|antiprogress|nonprogress|progressist|progressless|progressophobe|progressor|unprogress|in progress|progress bar|royal progress|work in progress|anti-progress|cross-progress|practice makes progress|progress report|pilgrim's progress}}\n\n=====Translations=====\n{{trans-top|movement or advancement through a series of events, or points in time}}\n* Bulgarian: {{t+|bg|напре́дване|n}}\n* Danish: {{t|da|fremrykning|c}}\n* Dutch: {{t+|nl|voortgang|m}}\n* Esperanto: {{t+|eo|progreso}}\n* Finnish: {{t+|fi|eteneminen}}, {{t+|fi|edistyminen}}, {{t+|fi|edistys}}, {{t+|fi|kulku}}, {{t|fi|menossa}} {{q|in progress}}, {{t+|fi|kehitys}}, {{t|fi|kehityksessä}} {{q|in progress}}\n* Gothic: {{t|got|𐍆𐍂𐌰𐌼𐌲𐌰𐌷𐍄𐍃|f}}\n* Hindi: {{t+|hi|उन्नति|f}}, {{t+|hi|प्रगति|f}}, {{t+|hi|विकास|m}}\n* Hungarian: {{t+|hu|folyamat}}\n* Latin: {{t|la|prōgressus|m}}\n* Malayalam: {{t+|ml|പുരോഗതി}}\n* Polish: {{t+|pl|postęp|m}}\n* Russian: {{t+|ru|продвиже́ние|n}}\n* Swedish: {{t+|sv|framryckning|c}}\n{{trans-bottom}}\n\n{{trans-top|advancement to a more developed state}}\n* Albanian: {{t+|sq|progres|m}}\n* Arabic: {{t|ar|تَقَدُّم|m}}\n*: Egyptian Arabic: {{t|arz|تقدم|m|tr=taʔaddum}}\n* Armenian: {{t+|hy|առաջընթաց}}\n* Azerbaijani: {{t+|az|tərəqqi}}, {{t|az|proqress}}, {{t|az|irəliləmə}}, {{t|az|irəliləyiş}}\n* Belarusian: {{t+|be|прагрэ́с|m}}\n* Bengali: {{t+|bn|প্রগতি}}, {{t+|bn|উন্নতি|tr=unnôti}}<!--manual translit probably required-->, {{t+|bn|তরক্কী|tr=tôrôkkī}}\n* Bulgarian: {{t+|bg|прогре́с|m}}, {{t+|bg|напре́дък|m}}\n* Burmese: {{t|my|တိုးတက်ခြင်း}}\n* Catalan: {{t+|ca|avenç|m}}, {{t+|ca|progrés|m}}\n* Chinese:\n*: Cantonese: {{t|yue|進步}}\n*: Dungan: {{t|dng|җинбу}}\n*: Hokkien: {{t+|nan-hbl|進步|tr=chìn-pō͘}}\n*: Mandarin: {{t+|cmn|進步}}\n* Czech: {{t+|cs|pokrok|m}}\n* Danish: {{t|da|fremskridt|n}}\n* Dutch: {{t+|nl|vooruitgang|m}}\n* Estonian: {{t+|et|areng}}, {{t+|et|progress}}\n* Finnish: {{t+|fi|edistys}}\n* French: {{t+|fr|progrès|m}}\n* Georgian: {{t|ka|წინსვლა}}, {{t|ka|პროგრესი}}\n* German: {{t+|de|Fortschritt|m}}\n* Greek: {{t+|el|πρόοδος|f}}\n*: Ancient Greek: {{t|grc|προκοπή|f}}\n* Haitian Creole: {{t|ht|pwogrè}}\n* Hebrew: {{t|he|הִתקַדְמוּת|f|tr=hitkadmút}}\n* Hindi: {{t+|hi|प्रगति|f}}, {{t+|hi|उन्नति|f}}, {{t+|hi|विकास|m}}, {{t|hi|तरक़्क़ी|f}}\n* Hungarian: {{t+|hu|haladás}}, {{t+|hu|fejlődés}}\n* Icelandic: {{t|is|framför|f}}, {{t+|is|framsókn|f}}\n* Italian: {{t+|it|progresso|m}}\n* Japanese: {{t+|ja|進歩|tr=しんぽ, shinpo}}\n* Kazakh: {{t|kk|прогресс}}, {{t|kk|жақсарыс}}, {{t|kk|озықтық}}, {{t|kk|оңалыс}}, {{t|kk|ілгерілік}}\n* Khmer: {{t+|km|វឌ្ឍន}}\n* Korean: {{t+|ko|진보(進步)}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|pêşketin}}, {{t+|kmr|pêşveçûn}}\n* Kyrgyz: {{t|ky|прогресс}}\n* Lao: {{t|lo|ຄວາມກ້າວໜ້າ}}\n* Latin: {{t|la|prōgressus|m}}\n* Latvian: {{t|lv|progress|m}}\n* Lithuanian: {{t|lt|progresas|m}}, {{t|lt|pažangà|f}}\n* Luxembourgish: {{t|lb|Progrès|m}}, {{t|lb|Fortschrëtt|m}}\n* Macedonian: {{t+|mk|напредок|m}}, {{t|mk|прогрес|m}}\n* Malay: {{t+|ms|kemajuan}}\n* Malayalam: {{t+|ml|പുരോഗതി}}, {{t|ml|പുരോഗമനം}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|дэвшил}}\n*: Mongolian script: {{t|mn|ᠳᠡᠪᠰᠢᠯ}}\n* Norwegian:\n*: Bokmål: {{t|nb|framgang|m}}\n* Old English: {{t|ang|forþgang|m}}\n* Pali: {{t|pi|vaḍḍhana|n}}\n* Pashto: {{t|ps|پرمختګ|m|tr=pərməxtag}}, {{t+|ps|ترقي|f|tr=taraqī}}\n* Persian:\n*: Dari: {{t|prs|پیشْرَفْت}}, {{t|prs|تَرَقِّی}}\n*: Iranian Persian: {{t|fa-ira|پیشْرَفْت}}, {{t|fa-ira|تَرَقّی}}, {{t|fa-ira|پِروگْرِس|tr=perogres}}\n* Polish: {{t+|pl|postęp|m}}\n* Portuguese: {{t+|pt|progresso|m}}\n* Romanian: {{t+|ro|progres|n}}\n* Russian: {{t+|ru|прогре́сс|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|на̀предак|m}}, {{t|sh|про̀грес|m}}\n*: Latin: {{t+|sh|nàpredak|m}}, {{t+|sh|prògres|m}}\n* Slovak: {{t|sk|pokrok|m}}\n* Slovene: {{t+|sl|napredek|m}}\n* Spanish: {{t+|es|progreso|m}}\n* Swedish: {{t+|sv|framsteg|n}}, {{t+|sv|framgång|c}}\n* Tagalog: {{t|tl|pagsulong}}, {{t|tl|sasulong}}\n* Tajik: {{t|tg|пешрафт}}, {{t|tg|прогресс}}, {{t|tg|тараққӣ}}, {{t|tg|тараққиёт}}\n* Thai: {{t+|th|การพัฒนา}}\n* Turkish: {{t+|tr|ilerleme}}, {{t|tr|terakkî etme}} {{qualifier|obsolescent}}, {{t+|tr|terakki}}, {{t|tr|terakkiyat}} {{qualifier|archaic}}\n*: Ottoman Turkish: {{t|ota|ترقی|tr=terakki}}\n* Turkmen: {{t|tk|progres}}, {{t|tk|ýetişik}}\n* Ukrainian: {{t|uk|прогре́с|m}}\n* Urdu: {{t|ur|تَرَقّی|f}}\n* Uyghur: {{t|ug|تەرەققىيات}}\n* Uzbek: {{t+|uz|progress}}, {{t+|uz|taraqqiyot}}\n* Vietnamese: {{t+|vi|tiến bộ}} ({{t|vi|進步}}), {{t+|vi|tiến bộ|alt=sự tiến bộ}}\n* Walloon: {{t+|wa|progrès|m}}\n{{trans-bottom}}\n\n{{trans-top|official journey}}\n* Finnish: {{t+|fi|vierailu}}, {{t+|fi|valtiovierailu}}\n{{trans-bottom}}\n\n{{trans-top|journey forward; travel}}\n* Bulgarian: {{t+|bg|ход|m}}\n* Finnish: {{t+|fi|kulkeminen}}, {{t+|fi|kulku}}, {{t+|fi|matka}}\n{{trans-bottom}}\n\n{{trans-top|movement onwards or forwards}}\n* Arabic: {{t|ar|تَقَدُّم|m}}\n* Armenian: {{t+|hy|առաջընթաց}}\n* Azerbaijani: {{t|az|irəliləyiş}}, {{t|az|irəliləmə}}\n* Bulgarian: {{t+|bg|напре́дък|m}}\n* Catalan: {{t+|ca|progrés|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|進步|tr=jìnbù}}, {{t+|cmn|進行|tr=jìnxíng}}\n* Czech: {{t+|cs|pokrok|m}}, {{t|cs|posun|m}}\n* Danish: {{t|da|fremskridt|n}}\n* Dutch: {{t+|nl|vordering|f}}, {{t+|nl|voortgang|m}}, {{t+|nl|vooruitgang|m}}\n* Esperanto: {{t+|eo|progreso}}\n* Estonian: {{t|et|kulg}}, {{t|et|edenemine}}\n* Finnish: {{t+|fi|eteneminen}}, {{t+|fi|kulku}}\n* French: {{t+|fr|progrès|m}}, {{t+|fr|amélioration|f}}\n* Galician: {{t+|gl|progreso|m}}\n* Georgian: {{t|ka|წინსვლა}}\n* German: {{t+|de|Fortschritt|m}}\n* Greek: {{t+|el|πρόοδος|f}}, {{t+|el|εξέλιξη|f}}\n* Haitian Creole: {{t|ht|pwogrè}}\n* Hebrew: {{t|he|הִתְקַדְּמוּת|f|tr=hitqadmut}}\n* Hindi: {{t+|hi|प्रगति|f}}, {{t+|hi|उन्नति|f}}\n* Hungarian: {{t+|hu|haladás}}, {{t+|hu|előrehaladás}}\n* Ido: {{t+|io|progreso}}\n* Irish: {{t|ga|forás|m}}\n* Italian: {{t+|it|progresso|m}}\n* Japanese: {{t+|ja|進歩|tr=しんぽ, shinpo}}, {{t+|ja|進行|tr=しんこう, shinkō}}\n* Korean: {{t+|ko|진보(進步)}}, {{t+|ko|진행(進行)}}, {{t+|ko|전진(前進)}}\n* Latvian: {{t|lv|progress|m}}\n* Luxembourgish: {{t|lb|Progrès|m}}, {{t|lb|Fortschrëtt|m}}\n* Macedonian: {{t+|mk|напредок|m}}, {{t|mk|прогрес|m}}\n* Malayalam: {{t|ml|പുരോഗമനം}}\n* Māori: {{t|mi|kaneke}}, {{t|mi|kauneke}}\n* Polish: {{t+|pl|postęp|m}}\n* Portuguese: {{t+|pt|progresso|m}}\n* Russian: {{t+|ru|прогре́сс|m}}, {{t+|ru|продвиже́ние|n}}\n* Scottish Gaelic: {{qualifier|abstract}} {{t|gd|piseach|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|на̀предак|m}}, {{t|sh|про̀грес|m}}\n*: Latin: {{t+|sh|nàpredak|m}}, {{t+|sh|prògres|m}}\n* Spanish: {{t+|es|progreso|m}}\n* Swedish: {{t+|sv|framsteg|n}} {{qualifier|improvement}}\n* Tagalog: {{t|tl|pagsulong}}, {{t|tl|sasulong}}\n* Turkish: {{t+|tr|ilerleme}}\n* Ukrainian: {{t|uk|прогре́с|m}}\n* Vietnamese: {{t+|vi|tiến bộ}} ({{t|vi|進步}})\n* Walloon: {{t+|wa|progrès|m}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/progress",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "aggression",
    "surface": "aggression",
    "ipa": {
      "uk": "/əˈɡɹɛʃən/",
      "us": "/əˈɡɹɛʃən/"
    },
    "pos": "n",
    "rootIds": [
      "gress"
    ],
    "cefr": "B2",
    "frequencyRank": 4800,
    "difficulty": 1,
    "gloss": "侵略，攻击",
    "decomposition": [
      {
        "form": "ag",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·逼近"
      },
      {
        "form": "gress",
        "lemma": "gradī",
        "type": "root",
        "lang": "latin",
        "coreImage": "行走",
        "stemVariant": "participle"
      },
      {
        "form": "ion",
        "lemma": "-io",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "ag-(=ad- 朝向) + gress(走) + -ion(行为)：朝着别人步步逼近的行为 → 侵略、攻击",
    "mnemonic": "ag(=ad 逼近) + gress(走)：对手一步一步朝你 gress(走)过来——这种不请自来的逼近就是 aggression。",
    "examples": [
      {
        "en": "Dog trainers distinguish playful nipping from genuine aggression.",
        "zh": "驯犬师能区分玩耍时的轻咬与真正的攻击性。"
      }
    ],
    "collocations": [
      "an act of aggression",
      "verbal aggression",
      "territorial aggression"
    ],
    "synonyms": [
      "attack",
      "hostility",
      "offense"
    ],
    "antonyms": [
      "defense",
      "restraint"
    ],
    "cognates": [
      "progress",
      "transgress",
      "regress",
      "ingress"
    ],
    "irregularities": [
      "root-teaching-required：aggression 是 gress“走”义的教学锚点——ag-(=ad- 朝向) + gress(走) + -ion(行为)字面是“朝别人步步逼近”，把抽象的“侵略”还原成一个可看见的逼近动作。",
      "ad- 在 g 前同化为 ag-：aggression 不能按现代拼写拆成 a + gg，前缀 lemma 仍是 ad-；与 attract 的 at- 同属一条同化规则。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'aggression'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:bor|frm:aggression<ety:der<la:aggressiō>>|tree=1}}\nFrom {{bor|en|frm|aggression}}, from {{der|en|la|aggressio}}, from {{m|la|aggressus}}, past participle of {{m|la|aggredior||to approach, address, attack}}. {{surf|en|ag-|aggress|alt2=-gress|-ion}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/aggression",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "transgress",
    "surface": "transgress",
    "ipa": {
      "uk": "/tɹænzˈɡɹɛs/",
      "us": "/tɹænzˈɡɹɛs/"
    },
    "pos": "v",
    "rootIds": [
      "gress"
    ],
    "cefr": "C1",
    "frequencyRank": 14500,
    "difficulty": 2,
    "gloss": "越界；违反（规范、法律）",
    "decomposition": [
      {
        "form": "trans",
        "lemma": "trans-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "越过·贯穿"
      },
      {
        "form": "gress",
        "lemma": "gradī",
        "type": "root",
        "lang": "latin",
        "coreImage": "行走",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "trans-(越过) + gress(走)：走到界线的另一边 → 越界、违反规范",
    "mnemonic": "trans(越过) + gress(走)：围栏上那块“禁止翻越”的牌子，transgress 就是明知故犯地迈过去。",
    "examples": [
      {
        "en": "The regulator fined the bank for allowing advisers to transgress the new disclosure rules.",
        "zh": "监管机构因该银行纵容顾问违反新的披露规定而对其罚款。"
      }
    ],
    "collocations": [
      "transgress the law",
      "transgress a boundary",
      "transgress morally"
    ],
    "synonyms": [
      "violate",
      "breach",
      "infringe"
    ],
    "antonyms": [
      "comply",
      "observe"
    ],
    "cognates": [
      "progress",
      "aggression",
      "regress",
      "ingress"
    ],
    "irregularities": [
      "transgress 的 trans-(越过) + gress(走) 自带“跨过边界”的空间意象，比 violate 多一层“走到线外”的画面。",
      "transgress 与 digress 仅差一个前缀：前者越过的是规矩，后者走开的是正题——勿拼混。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'transgress'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|transgressen}}, from {{der|en|fro|transgresser}} and {{der|en|la|transgressus}}, past participle of {{m|la|transgredior}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/transgress",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "regress",
    "surface": "regress",
    "ipa": {
      "uk": "/ˈɹiːˌɡɹɛs/",
      "us": "/ˈɹiːˌɡɹɛs/"
    },
    "pos": "v",
    "rootIds": [
      "gress"
    ],
    "cefr": "C1",
    "frequencyRank": 12500,
    "difficulty": 2,
    "gloss": "倒退，退化",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后·回"
      },
      {
        "form": "gress",
        "lemma": "gradī",
        "type": "root",
        "lang": "latin",
        "coreImage": "行走",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "re-(向后) + gress(走)：朝来的方向退回 → 倒退、退化",
    "mnemonic": "re(往回) + gress(走)：手机系统越更新越卡，进度条像 re(回退)了几格——它 regress 了。",
    "examples": [
      {
        "en": "Critics feared the country would regress into the instability of the previous decade.",
        "zh": "批评者担心这个国家会倒退回前十年的动荡状态。"
      }
    ],
    "collocations": [
      "regress to",
      "regress into",
      "regress developmentally"
    ],
    "synonyms": [
      "retreat",
      "deteriorate",
      "backslide"
    ],
    "antonyms": [
      "advance",
      "flourish"
    ],
    "cognates": [
      "progress",
      "aggression",
      "transgress",
      "ingress"
    ],
    "irregularities": [
      "regress 与 progress 是同根反向组合：re-(回) + gress(走) 对 pro-(前) + gress(走)，可成对记忆，方向前缀决定词义。",
      "regress 的统计义“回归”与日常义“倒退”同源，都指回到旧状态——术语与生活义可并排讲。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'regress'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n(verb) From {{uder|en|la|regressus}}, past participle of {{m|la|regredior||to go back}}, from {{m|la|re-||back}} + {{m|la|gradior||to go}}. {{dbt|en|regressus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/regress",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "ingress",
    "surface": "ingress",
    "ipa": {
      "uk": "/ˈɪŋɡɹɛs/",
      "us": "/ɪŋˈɡɹɛs/"
    },
    "pos": "n",
    "rootIds": [
      "gress"
    ],
    "cefr": "C2",
    "frequencyRank": 17500,
    "difficulty": 3,
    "gloss": "进入；入口",
    "decomposition": [
      {
        "form": "in",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "进入",
        "polysemy": "into"
      },
      {
        "form": "gress",
        "lemma": "gradī",
        "type": "root",
        "lang": "latin",
        "coreImage": "行走",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "in-(进入) + gress(走)：走进去的动作或通道 → 进入、入口",
    "mnemonic": "in(进入) + gress(走)：停车场入口那块“车辆驶入”的牌子写的就是 ingress，出去那块叫 egress。",
    "examples": [
      {
        "en": "The aquarium’s filtration system controls water ingress at three separate valves.",
        "zh": "水族馆的过滤系统在三个独立阀门处控制进水。"
      }
    ],
    "collocations": [
      "point of ingress",
      "ingress and egress",
      "restrict ingress"
    ],
    "synonyms": [
      "entry",
      "admission",
      "access"
    ],
    "antonyms": [
      "egress",
      "exit"
    ],
    "cognates": [
      "progress",
      "aggression",
      "transgress",
      "regress"
    ],
    "irregularities": [
      "ingress 的 in- 是“进入”（polysemy: into），与 innocent 的否定 in- 不同；gress 为完成分词词干 gressus，合起来就是“走进来”。",
      "ingress 与 egress 构成设施语境的固定对词（进入 / 离开），与 progress 只差前缀：in-(进) vs pro-(前)。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'ingress'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:bor|la:ingressus|tree=1}}\nFrom {{der|en|la|ingressus}}, from the verb {{m|la|ingredior}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/ingress",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "attract",
    "surface": "attract",
    "ipa": {
      "uk": "/əˈtɹækt/",
      "us": "/əˈtɹækt/"
    },
    "pos": "v",
    "rootIds": [
      "tract"
    ],
    "cefr": "B2",
    "frequencyRank": 2400,
    "difficulty": 1,
    "gloss": "吸引；引起（注意）",
    "decomposition": [
      {
        "form": "at",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向"
      },
      {
        "form": "tract",
        "lemma": "trahere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拉·拖",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "at-(=ad- 朝向) + tract(拉)：把目光或脚步朝自己这边拉 → 吸引",
    "mnemonic": "at(=ad 朝向) + tract(拉)：磁铁把回形针 tract(拉)过来，attract 就是把你朝它那边拉。",
    "examples": [
      {
        "en": "Bright colors and bold type are often used to attract the eye on crowded shelves.",
        "zh": "在拥挤的货架上，明亮的色彩和醒目的字体常用来吸引目光。"
      }
    ],
    "collocations": [
      "attract attention",
      "attract investment",
      "attract visitors"
    ],
    "synonyms": [
      "draw",
      "appeal to",
      "lure"
    ],
    "antonyms": [
      "repel",
      "deter"
    ],
    "cognates": [
      "abstract",
      "contract",
      "retract",
      "detract"
    ],
    "irregularities": [
      "root-teaching-required：attract 是 tract 家族最高频的入口词——at-(=ad- 朝向) + tract(拉)字面就是“拉向自己”，先建立“拉”的空间意象，再看 abstract/retract/detract 才不会只靠死记。",
      "ad- 在 t 前同化为 at-：attract 的前缀 lemma 记 ad-(朝向)，与 aggression 的 ag- 同属一条同化规则，勿按现代拼写拆成 a + ttract。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'attract'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|attractus}}, past participle of {{m|la|attrahere||to draw to, attract}}, from {{m|la|ad||to}} + {{m|la|traho|trahere|to draw}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/attract",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "abstract",
    "surface": "abstract",
    "ipa": {
      "uk": "/ˈæbˌstɹækt/",
      "us": "/ˈæbˌstɹækt/"
    },
    "pos": "adj",
    "rootIds": [
      "tract"
    ],
    "cefr": "B2",
    "frequencyRank": 3900,
    "difficulty": 1,
    "gloss": "抽象的",
    "decomposition": [
      {
        "form": "ab",
        "lemma": "ab-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "脱离·离开"
      },
      {
        "form": "tract",
        "lemma": "trahere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拉·拖",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "ab-(脱离) + tract(拉)：从具体事物上拉离出来 → 抽象的",
    "mnemonic": "ab(脱离) + tract(拉)：把“正义”从法庭、捐款这些具体场景里 ab(抽)tract(拉)出来，剩下的就是抽象概念。",
    "examples": [
      {
        "en": "Philosophy seminars often begin with an abstract question before moving to real cases.",
        "zh": "哲学研讨课常从一个抽象问题开始，再过渡到现实案例。"
      }
    ],
    "collocations": [
      "abstract concept",
      "highly abstract",
      "abstract thought"
    ],
    "synonyms": [
      "theoretical",
      "conceptual",
      "notional"
    ],
    "antonyms": [
      "concrete",
      "tangible"
    ],
    "cognates": [
      "attract",
      "contract",
      "retract",
      "detract"
    ],
    "irregularities": [
      "root-teaching-required：abstract 是 tract“拉”义的教学锚点——ab-(脱离) + tract(拉)即“从实物上拉走”，所以“抽象”不是“难懂”，而是“脱离了具体形象”，须借 concrete example 才能落地。",
      "abstract 作形容词（抽象的）与作名词（摘要）同形同源，本批按台账冻结为 adj；词尾 -act 不是 act(行动) 词根，勿拆错。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'abstract'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:abstract}}\nFrom {{inh|en|enm|abstract}}, borrowed from {{der|en|la|abstractus}}, perfect passive participle of {{m|la|abstrahō||draw away}}, formed from {{m|la|abs-||away}} + {{m|la|trahō||to pull, draw}}. The verbal sense is first attested in 1542.",
      "sourceUrl": "https://en.wiktionary.org/wiki/abstract",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "contract",
    "surface": "contract",
    "ipa": {
      "uk": "/ˈkɒntɹækt/",
      "us": "/ˈkɑntɹækt/"
    },
    "pos": "n",
    "rootIds": [
      "tract"
    ],
    "cefr": "B2",
    "frequencyRank": 2200,
    "difficulty": 1,
    "gloss": "合同，契约",
    "decomposition": [
      {
        "form": "con",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·一起"
      },
      {
        "form": "tract",
        "lemma": "trahere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拉·拖",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "con-(共同) + tract(拉到一起)：双方把各自条件拉进同一份文件 → 合同、契约",
    "mnemonic": "con(一起) + tract(拉)：甲乙双方各执一份，把条款 con(拉)到中间那张纸上——那张纸就是 contract。",
    "examples": [
      {
        "en": "The supplier refused to sign the contract until the delivery penalties were rewritten.",
        "zh": "在交货违约条款重写之前，供应商拒绝签署合同。"
      }
    ],
    "collocations": [
      "sign a contract",
      "breach of contract",
      "fixed-term contract"
    ],
    "synonyms": [
      "agreement",
      "pact",
      "deal"
    ],
    "cognates": [
      "attract",
      "abstract",
      "retract",
      "detract"
    ],
    "irregularities": [
      "root-teaching-required：contract 是 tract 家族的名词教学锚点——con-(拉到一起) + tract(拉)表示双方把条件拉进同一份文件，“合同”的本质是拉到一起，而不是控制。",
      "contract 作名词（合同）与作动词（收缩）同形同源：合同把双方拉到一起，收缩把物体拉到一起，都是 con- + tract；本批按台账取名词义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'contract'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{der|en|enm|-}}, from {{der|en|fro|contract}}, from {{der|en|la|contractus|pos=noun}}, from {{m|la|contraho|contrahere|to bring together, to bring about, to conclude a bargain}} [from {{m|la|con-||with, together}} + {{m|la|traho|trahere|to draw, to pull}}] {{suf|la|nocat=1||-tus<pos:suffix forming nouns from verbs>}}.\n\n====Pronunciation====\n* {{enPR|kŏn'trăkt}}\n* {{IPA|en|/ˈkɒntɹækt/|a=RP}}\n* {{IPA|en|/ˈkɔntɹakt/|a=SSB}}\n** {{audio|en|En-uk-contract.ogg|a=SSB}}\n** {{audio|en|en-uk-contract (noun).ogg|a=SSB}}\n* {{IPA|en|/ˈkɑntɹækt/|a=US}}\n** {{audio|en|en-us-contract-noun.ogg|a=US}}\n* {{IPA|en|/ˈkɔntɹækt/|a=AU}}\n* {{IPA|en|/ˈkɒntɹɛkt/|a=NZ}}\n* {{IPA|en|/ˈkɔntɾakt/|a=Scotland}}\n* {{IPA|en|/ˈkɒntɾakt/|a=Wales}}\n\n====Noun====\n{{en-noun}}\n\n# An [[agreement]] between two or more parties, to perform a specific [[job]] or [[work]] order, often [[temporary]] or of fixed [[duration]] and usually governed by a written agreement.\n#: {{syn|en|compact|pact}}\n#: {{coi|en|sign a '''contract'''}}\n#: {{coi|en|write up a '''contract'''}}\n#: {{coi|en|read a '''contract'''}}\n#: {{coi|en|countersign a '''contract'''}}\n#: {{coi|en|legally-binding '''contract'''}}\n#: {{coi|en|unwritten '''contract'''}}\n#: {{ux|en|Marriage is a '''contract'''.}}\n#: {{co|en|hired on a short-term '''contract'''}}\n#* {{RQ:Economist|date=2013-08-10|volume=408|issue=8848|author=Lexington\n|title=Keeping the mighty honest\n|url=http://www.economist.com/news/united-states/21583274-new-wave-press-barons-should-not-allow-newspapers-become-niche-products-keeping\n|passage=British journalists shun complete respectability, feeling a duty to be ready to savage the mighty, or rummage through their bins. Elsewhere in Europe, government '''contracts''' and subsidies ensure that press barons will only defy the mighty so far.}}\n## A period of work agreed to under a temporary contract.\n##: {{ux|en|He worked a six-month '''contract''' on an oil rig.}}\n# {{lb|en|legal}} An [[agreement]] which the [[law]] will [[enforce]] in some way. A [[legally]] [[binding]] contract must [[contain]] at least one [[promise]], i.e., a [[commitment]] or [[offer]], by an [[offeror]] to and [[accepted]] by an [[offeree]] to do something in the [[future]]. A contract is thus [[executory]] rather than [[executed]].\n# {{lb|en|legal}} The [[document]] containing such an agreement.\n# {{lb|en|legal}} A part of legal studies dealing with [[law]]s and [[jurisdiction]] related to contracts.\n# {{lb|en|informal}} An order, usually given to a hired [[assassin]], to kill someone.\n#: {{ux|en|The mafia boss put a '''contract''' out on the man who betrayed him.}}\n# {{lb|en|bridge}} The declarer's [[undertaking]] to win the number of [[tricks]] bid with a stated suit as trump.\n#* {{quote-book|en|year=1955|year_published=1959|author=w:Ian Fleming|title={{w|Moonraker (novel)|Moonraker}}|volume=|location=London|publisher=Pan Books|chapter=Cards With A Stranger|page=47|passage=On Meyer's deal they went one down in five diamonds, but on the next hand M. opened four spades and Bond's three small trumps and an outside king, queen were all M. needed for the '''contract'''.}}\n\n=====Synonyms=====\n* {{sense|part of legal studies}} [[contract law]]\n\n=====Hypernyms=====\n* {{sense|agreement that is legally binding}} {{l|en|agreement}}, {{l|en|indenture}}\n\n=====Hyponyms=====\n* {{sense|agreement that is legally binding}} {{l|en|bailment}}\n\n=====Derived terms=====\n{{col2|en|contract packing|permanent contract|contract of employment|contractual|fixed-term contract|adhesion contract|breach of contract|contract agent|contract awarding|contract bridge|contract cheating|contract curve|contract killer|contract of sale|contract out|contract programming|contract system|deposit contract|design by contract|e-contract|employment contract|forward contract|freedom of contract|future contract|futures contract|insurance contract|nominate contract|open-book contract|open-ended contract|pink contract|prime contract|programming by contract|quasi-contract|requirements contract|retirement annuity contract|smart contract|social contract|specific contract|sweetheart contract|unilateral contract|will contract|yellow dog contract|zero-hour contract|zero-hours contract|contract killing|contract period|contract time|contractarianism|contractee|contractless|contractocracy|contraktnik|hypercontract|noncontract|precontract|subcontract|supercontract|one-dollar contract|contractarian}}\n\n=====Translations=====\n{{trans-top|agreement that is legally binding}}\n* Afrikaans: {{t+|af|kontrak}}, {{t|af|ooreenkoms}}\n* Albanian: {{t+|sq|kontratë|f}}, {{t+|sq|marrëveshje|f}}, {{t+|sq|fejesë|f}}\n* Arabic: {{t+|ar|عَقْد|m}}, {{t+|ar|مُعَاهَدَة|f}}, {{t|ar|مُقَاوَلَة|f}}\n* Armenian: {{t+|hy|պայմանագիր}}\n* Azerbaijani: {{t+|az|müqavilə}}, {{t|az|kontrakt}}\n* Belarusian: {{t|be|кантра́кт|m}}, {{t+|be|дагаво́р|m}}, {{t|be|дамо́ва|f}}\n* Bengali: {{t+|bn|চুক্তি}}\n* Bulgarian: {{t+|bg|до́говор|m}}, {{t+|bg|контра́кт|m}}\n* Burmese: {{t+|my|ကန်ထရိုက်}}, {{t+|my|စာချုပ်}}\n* Catalan: {{t+|ca|contracte|m}}\n* Chinese:\n*: Cantonese: {{t|yue|合同}}, {{t|yue|合約}}, {{t|yue|契約}}\n*: Mandarin: {{t+|cmn|合同|tr=hétóng}}, {{t+|cmn|合約}}, {{t+|cmn|契約}}\n* Czech: {{t+|cs|smlouva|f}}, {{t+|cs|kontrakt|m}}, {{t+|cs|dohoda|f}}\n* Danish: {{t+|da|kontrakt|c}}, {{t|da|traktat|c}}\n* Dutch: {{t+|nl|contract|n}}, {{t+|nl|overeenkomst|f}}\n* Esperanto: {{t|eo|kontrakto}}\n* Estonian: {{t+|et|leping}}, {{t|et|kontraht}}\n* Faroese: {{t|fo|sáttmáli|m}}, {{t|fo|semja|f}}, {{t|fo|avtala|f}}\n* Finnish: {{t+|fi|sopimus}}\n* French: {{t+|fr|contrat|m}}\n* Georgian: {{t|ka|კონტრაქტი}}, {{t|ka|ხელშეკრულება}}\n* German: {{t+|de|Vertrag|m}}, {{t+|de|Kontrakt|m}}, {{t+|de|Übereinkommen|n}}, {{t+|de|Übereinkunft|f}}\n* Greek: {{t+|el|συμβόλαιο|n}}\n* Hawaiian: {{t|haw|ʻaelike}}, {{t|haw|palapala ʻaelike}}\n* Hebrew: {{t+|he|חוֹזֶה|m|tr=khozé}}\n* Hindi: {{t+|hi|संविदा|m}}, {{t+|hi|ठेका|m}}, {{t+|hi|अनुबंध|m}}\n* Hungarian: {{t+|hu|szerződés}}\n* Icelandic: {{t+|is|samningur|m}}\n* Indonesian: {{t+|id|kontrak}}\n* Irish: {{t|ga|conradh|m}}\n* Italian: {{t+|it|contratto|m}}\n* Japanese: {{t+|ja|契約|tr=けいやく, keiyaku}}\n* Kazakh: {{t|kk|келісім}}, {{t|kk|келісім-шарт}}, {{t|kk|шарт}}\n* Khmer: {{t+|km|សន្យា}}, {{t+|km|កតិកា}}\n* Korean: {{t+|ko|계약(契約)}}\n* Kurdish:\n*: Northern Kurdish: {{t+|kmr|peyman}}, {{t|kmr|mercname}}\n* Kyrgyz: {{t|ky|контракт}}, {{t+|ky|келишим}}\n* Lao: {{t+|lo|ສັນຍາ}}, {{t+|lo|ກະຕິກາ}}\n* Latin: {{t+|la|foedus|n}}, {{t+|la|contractus|m}}, {{t|la|sponsus|m}}\n* Latvian: {{t|lv|līgums|m}}, {{t|lv|kontrakts|m}}\n* Lithuanian: {{t|lt|sutartis|m}}, {{t|lt|kontraktas|m}}\n* Macedonian: {{t+|mk|до́говор|m}}, {{t|mk|контра́кт|m}}\n* Malay: {{t|ms|kontrak}}\n* Māori: {{t|mi|kānataraka}}\n* Marathi: {{t|mr|कंत्राट|n}}, {{t|mr|ठेका|m}}\n* Melanau:\n*: Central Melanau: {{t|mel|kontrek}}\n* Mongolian:\n*: Cyrillic: {{t+|mn|гэрээ}}, {{t+|mn|контракт}}\n* Navajo: {{t|nv|ahaʼdeetʼaah}}\n* Norman: {{t|nrf|contrat|m}}\n* Norwegian:\n*: Bokmål: {{t|nb|kontrakt|m}}, {{t|nb|traktat|m}}, {{t|nb|overenskomst|m}}\n* Old English: {{t|ang|wedd|n}}\n* Pashto: {{t+|ps|شرطنامه|f|tr=šartnāma}}, {{t|ps|عقد|m|tr='aqd}}, {{t|ps|عهدنامه|f|tr='ahdnāma}}, {{t|ps|مقاوله|f|tr=moqāwela}}\n* Persian:\n*: Iranian Persian: {{t|fa-ira|قَرارْداد}}, {{t|fa-ira|عَقْد}}, {{t|fa-ira|پِیْمان}}, {{t|fa-ira|مُعاهِدِه}}, {{t|fa-ira|کُنْتْرات}}, {{t|fa-ira|مُقاوِلِه}}, {{t|fa-ira|شَرْطْنامِه}}\n* Polish: {{t+|pl|umowa|f}}, {{t+|pl|kontrakt|m}}\n* Portuguese: {{t+|pt|contrato|m}}\n* Romanian: {{t+|ro|contract|n}}\n* Russian: {{t+|ru|контра́кт|m}}, {{t+|ru|догово́р|m}}, {{t+|ru|до́говор|m}}\n* Scots: {{t|sco|contract}}\n* Scottish Gaelic: {{t|gd|cùmhnant|m}}\n* Serbo-Croatian:\n*: Cyrillic: {{t|sh|у̏гово̄р|m}}, {{t|sh|ко̀нтракт|m}}\n*: Latin: {{t+|sh|ȕgovōr|m}}, {{t+|sh|kòntrakt|m}}\n* Slovak: {{t|sk|zmluva|f}}, {{t+|sk|dohoda|f}}, {{t|sk|kontrakt|m}}\n* Slovene: {{t+|sl|pogọ̑dba|f}}, {{t|sl|dogȏvor|m}}\n* Spanish: {{t+|es|contrato|m}}, {{t|es|contracto|m}} {{q|archaic}}\n* Swahili: {{t+|sw|kandarasi}}\n* Swedish: {{t+|sv|avtal|n}}, {{t+|sv|fördrag|c}}, {{t+|sv|kontrakt|n}}, {{t+|sv|överenskommelse|c}}\n* Tagalog: {{t|tl|kontrata}}, {{t|tl|kasunduan}}\n* Tahitian: {{t|ty|faʻaauraʻa}}\n* Tajik: {{t|tg|аҳд}}, {{t|tg|шартнома}}, {{t|tg|аҳднома}}, {{t|tg|контракт}}, {{t|tg|ақд}}\n* Tatar: {{t|tt|шартнамә}}, {{t|tt|контракт}}\n* Thai: {{t+|th|สัญญา}}, {{t+|th|กติกา}}\n* Turkish: {{t+|tr|sözleşme}}, {{t+|tr|kontrat}}\n* Turkmen: {{t|tk|şertnama}}, {{t|tk|kontrakt}}\n* Ukrainian: {{t|uk|контра́кт|m}}, {{t|uk|до́говір|m}}, {{t|uk|догові́р|m}}\n* Urdu: {{t|ur|مُعاہَدَہ|m}}\n* Uyghur: {{t|ug|شەرتنامە}}\n* Uzbek: {{t+|uz|shartnoma}}, {{t+|uz|bitim}}, {{t+|uz|kontrakt}}\n* Vietnamese: {{t+|vi|hợp đồng}}, {{t+|vi|khế ước}}\n* Yiddish: {{t|yi|קאָנטראַקט|m}}, {{t|yi|אָבמאַך|f}}\n{{trans-bottom}}\n\n{{trans-top|job governed by a specific agreement}}\n* Belarusian: {{t|be|кантра́кт|m}}\n* Dutch: {{t+|nl|contract|n}}\n* Finnish: {{t+|fi|urakka}}\n* Hindi: {{t+|hi|अनुबंध|m}}, {{t+|hi|संविदा|f}}\n* Japanese: {{t+|ja|契約|tr=けいやく, keiyaku}}\n* Korean: {{t+|ko|계약(契約)}}\n* Polish: {{t+|pl|kontrakt|m}}\n* Russian: {{t+|ru|контра́кт|m}}\n* Swahili: {{t+|sw|kandarasi}}\n* Swedish: {{t+|sv|ackord|n}}, {{t+|sv|beting|n}}, {{t+|sv|entreprenad|c}}, {{t+|sv|kontrakt|n}}\n* Ukrainian: {{t|uk|контра́кт|m}}\n{{trans-bottom}}\n\n{{trans-top|part of legal studies}}\n* Finnish: {{t+|fi|sopimusoikeus}}\n* Irish: {{t|ga|conradh|m}}\n* Japanese: {{t|ja|[[契約]][[法学]]|tr=けいやくほうがく, keiyaku hōgaku}}\n* Swahili: {{t+|sw|makandarasi}}\n{{trans-bottom}}\n\n{{trans-top|order}}\n* Finnish: {{t+|fi|toimeksianto}}\n{{trans-bottom}}\n\n{{trans-top|bridge: declarer's undertaking}}\n* Bulgarian: {{t+|bg|контра́кт|m}}\n* Finnish: {{t+|fi|sitoumus}}\n* Polish: {{t+|pl|kontrakt|m}}\n* Russian: {{t+|ru|контра́кт|m}}\n{{trans-bottom}}\n\n====Adjective====\n{{en-adj|-}}\n\n# {{lb|en|obsolete}} Contracted; affianced; betrothed.\n#* {{quote-book|en|year=1609|author=w:William Shakespeare|title=w:Sonnet 1|passage=But thou, '''contracted''' to thine own bright eyes, feed'st thy light's flame with self-substantial fuel}}\n# {{lb|en|obsolete}} Not abstract; [[concrete]].\n#* {{RQ:Recorde Whetstone|passage=But now in eche kinde of these, there are certaine nombers named ''Abſtracte'': and other called nombers '''''Contracte'''''.}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/contract",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "retract",
    "surface": "retract",
    "ipa": {
      "uk": "/ɹɪˈtɹækt/",
      "us": "/ɹɪˈtɹækt/"
    },
    "pos": "v",
    "rootIds": [
      "tract"
    ],
    "cefr": "C1",
    "frequencyRank": 10500,
    "difficulty": 2,
    "gloss": "撤回，收回；缩回",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后·回"
      },
      {
        "form": "tract",
        "lemma": "trahere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拉·拖",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "re-(向后) + tract(拉)：把说出口或伸出去的东西拉回来 → 撤回、收回、缩回",
    "mnemonic": "re(往回) + tract(拉)：记者收回那句失言，像把钓线 re(拽)回来——retract。",
    "examples": [
      {
        "en": "The minister was forced to retract the claim after the figures proved to be wrong.",
        "zh": "数字被证明有误后，部长被迫收回了这一说法。"
      }
    ],
    "collocations": [
      "retract a statement",
      "retract the landing gear",
      "retract an offer"
    ],
    "synonyms": [
      "withdraw",
      "take back",
      "pull back"
    ],
    "antonyms": [
      "assert",
      "confirm"
    ],
    "cognates": [
      "attract",
      "abstract",
      "contract",
      "detract"
    ],
    "irregularities": [
      "retract 与 attract 只差前缀：re-(向后拉) 对 at-(朝向拉)，一个收回、一个吸引，方向相反，成对记忆。",
      "retract 既可指言语“撤回”，也可指机械“缩回”，两义共用“拉回来”的核心意象。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'retract'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\n{{root|en|ine-pro|*dʰregʰ-}}\nFrom Late {{inh|en|enm|retracten}}, {{m|enm|retract|t=to absorb, draw in}},<ref>{{R:MED Online|entry=retracten|pos=v|id=MED37247}}</ref> from {{der|en|la|retractus|t=withdrawn}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{der|en|la|retrahō|t=to draw or pull back, withdraw; to bring back; to compel to turn back; to recall; to get back, recover; to hold back, restrain, withhold; to remove, take away; to bring to light again; (Late Latin) to delay}}, from {{m|la|re-|pos={{glossary|prefix}} meaning ‘again’}} + {{m|la|trahō|t=to drag, pull; to extract, withdraw}}.<ref>{{R:OED Online|pos=''v.''{{sup|1}}|noformat=1|id=164370|date=September 2021}}</ref><ref name=\"Lexico\">{{R:Lexico|pos=v}}</ref> {{doublet|en|retreat}}.\n\n====Verb====\n{{en-verb}}\n\n# {{lb|en|transitive}}\n## To [[pull#Verb|pull]] (something) [[back#Adverb|back]] or back [[inside#Preposition|inside]].\n##: {{synonyms|en|pull back}}\n##: {{ux|en|An airplane '''retracts''' its wheels for flight.}}\n##* {{quote-journal|en|title=The Design of the S.R. Electro-diesels|journal=w:Modern Railways|location=Shepperton, Surrey|publisher=Ian Allen Publishing|month=June|year=1962|page=393|issn=0026-8356|oclc=884584817|passage=The collector shoes are automatically '''retracted''' when the electric handle is moved from \"service off\" to \"lock off\".}}\n### {{lb|en|specifically|zoology}} To [[draw#Verb|draw]] (an [[extended#Adjective|extended]] [[body part]]) back into the [[body]].\n###: {{antonyms|en|extend|protrude}}\n###: {{ux|en|A cat can '''retract''' its claws.}}\n## {{lb|en|rare}} To [[avert]] (one's [[eye#Noun|eyes]] or a [[gaze#Noun|gaze]]).\n## {{lb|en|phonetics}} To [[pronounce]] (a [[sound#Noun|sound]], especially a [[vowel]]) farther to the [[back#Noun|back]] of the [[vocal tract]].\n## {{lb|en|obsolete}} To [[hold back]] (something); to [[restrain]].\n# {{lb|en|intransitive}} To [[draw back]]; to [[draw up]]; to [[withdraw]].\n#: {{ux|en|The bus was stuck at the stop as its wheelchair ramp wouldn’t '''retract''' after use.}}\n#: {{ux|en|Muscles '''retract''' after amputation.}}\n\n=====Derived terms=====\n{{col|en|nonretracting|retracter|withtract\n|nonretractable\n|nonretractile\n|nonretracting\n|retractability,retractibility\n|retractable,retractible\n|retracted<pos:adjective>\n|retractile\n|retractility\n|[[retracting]] {{qualifier|adjective|noun}}\n|retractor\n|unretractable\n|unretracted\n|unretractile\n}}\n\n=====Related terms=====\n* {{l|en|nonretraction}}\n* {{l|en|retraction}}\n* {{l|en|retractive}}\n* {{l|en|retreat}}\n\n=====Translations=====\n{{trans-top|to pull (something) back or back inside}}\n* Bulgarian: {{t+|bg|прибирам}}\n* Chinese:\n*: Mandarin: {{t+|cmn|收起|tr=shōuqǐ}}, {{t+|cmn|收回}}\n* Czech: {{t|cs|vtáhnout}}, {{t+|cs|zatáhnout}}\n* Finnish: {{t|fi|[[vetää]] [[sisään]]}}\n* Greek: {{t+|el|συμπτύσσω}}\n* Hungarian: {{t+|hu|behúz}}, {{t+|hu|visszahúz}}\n* Māori: {{t|mi|whakakopa}}\n* Portuguese: {{t+|pt|retrair}}\n* Romanian: {{t+|ro|retracta}}, {{t+|ro|retrage}}\n* Russian: {{t+|ru|втягивать}}, {{t+|ru|вбира́ть}}\n* Spanish: {{t+|es|retraer}}\n{{trans-bottom}}\n\n{{trans-top|to draw (an extended body part) back into the body}}\n* Chinese:\n*: Mandarin: {{t+|cmn|縮|tr=suō}}\n{{trans-bottom}}\n\n{{trans-top|to avert (one's eyes or a gaze)}}\n{{trans-bottom}}\n\n{{trans-top|to pronounce (a sound, especially a vowel) farther to the back of the vocal tract}}\n* Chinese:\n*: Mandarin: {{t|cmn|後移|tr=hòuyí}}\n{{trans-bottom}}\n\n{{trans-top-also|to draw back; to draw up|withdraw}}\n* Bulgarian: {{t+|bg|отдръпвам}}, {{t|bg|отдръпвам се}}\n* Cornish: {{t|kw|denagha}}\n* French: {{t+|fr|rétracter}}\n* Hungarian: {{t+|hu|összehúzódik}}, {{t+|hu|visszahúzódik}}\n* Latin: {{t|la|retrahō}}\n* Portuguese: {{t+|pt|retrair}}\n* Spanish: {{t+|es|retraerse}}, {{t|es|remanir}}\n{{trans-bottom}}\n\n{{checktrans-top}}\n* Woiwurrung: {{t-check|wyi|twa-gorrak-ngooleen}}\n{{trans-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/retract",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "detract",
    "surface": "detract",
    "ipa": {
      "uk": "/dɪˈtɹækt/",
      "us": "/dɪˈtɹækt/"
    },
    "pos": "v",
    "rootIds": [
      "tract"
    ],
    "cefr": "C1",
    "frequencyRank": 13500,
    "difficulty": 2,
    "gloss": "贬损，减损",
    "decomposition": [
      {
        "form": "de",
        "lemma": "de-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向下·拉低"
      },
      {
        "form": "tract",
        "lemma": "trahere",
        "type": "root",
        "lang": "latin",
        "coreImage": "拉·拖",
        "stemVariant": "participle"
      }
    ],
    "morphemeGloss": "de-(减损、拉低) + tract(拉)：把价值或声誉往下拉 → 贬损、减损",
    "mnemonic": "de(拉低) + tract(拉)：一条错误引文把整篇文章的可信度 de(往下)tract(拉)——这就是 detract from。",
    "examples": [
      {
        "en": "The guidebook’s outdated map did not detract from an otherwise excellent trip.",
        "zh": "尽管旅游指南里的地图过时，这仍是一趟出色的旅行。"
      }
    ],
    "collocations": [
      "detract from",
      "detract from the value",
      "nothing to detract"
    ],
    "synonyms": [
      "diminish",
      "belittle",
      "disparage"
    ],
    "antonyms": [
      "enhance",
      "compliment"
    ],
    "cognates": [
      "attract",
      "abstract",
      "contract",
      "retract"
    ],
    "irregularities": [
      "detract 只接 from，表示“从某物上拉走价值”，名词 detractor（贬低者）同族。",
      "detract 与 attract 同根反向：de-(拉低) 对 at-(拉来)，一个减分、一个加分。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'detract'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nBorrowed from {{bor|en|frm|détracter}}, from {{der|en|la|detractum}}, past participle of {{m|la|detraho}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/detract",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "compel",
    "surface": "compel",
    "ipa": {
      "uk": "/kəmˈpɛl/",
      "us": "/kəmˈpɛl/"
    },
    "pos": "v",
    "rootIds": [
      "pel"
    ],
    "cefr": "C1",
    "frequencyRank": 6800,
    "difficulty": 2,
    "gloss": "强迫，迫使",
    "decomposition": [
      {
        "form": "com",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·彻底·强力"
      },
      {
        "form": "pel",
        "lemma": "pellere",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "com-(强力、彻底) + pel(推)：把人用力推到不得不做 → 强迫、迫使",
    "mnemonic": "com(用力) + pel(推)：证据摆到面前，像一只手 com(使劲) pel(推)着你不得不承认——compel。",
    "examples": [
      {
        "en": "The director did not want to compel anyone to work over the weekend, but the launch date left no choice.",
        "zh": "导演并不想强迫任何人周末加班，但上线日期已别无选择。"
      }
    ],
    "collocations": [
      "compel somebody to",
      "feel compelled to",
      "compel compliance"
    ],
    "synonyms": [
      "force",
      "oblige",
      "drive"
    ],
    "antonyms": [
      "deter",
      "release"
    ],
    "cognates": [
      "expel",
      "propel",
      "repel",
      "impulse"
    ],
    "irregularities": [
      "compel 的 com- 是 con- 在 p 前的同化形式，词素 lemma 仍记 con-；pel 为 pellere 现在词干，与 impulse 的 puls-(分词词干) 同族。",
      "compel 的句型为 compel sb to do sth，宾语后必须接带 to 的不定式，不接动词原形。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'compel'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:compellen|tree=1}}\nFrom {{inh|en|enm|compellen}}, borrowed from {{der|en|frm|compellir}}, from {{der|en|la|compello|compellere}}, itself from {{m|la|com-||together}} + {{m|la|pellere||to drive}}. Displaced native {{ncog|ang|nīedan}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/compel",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "expel",
    "surface": "expel",
    "ipa": {
      "uk": "/ɪkˈspɛl/",
      "us": "/ɪkˈspɛl/"
    },
    "pos": "v",
    "rootIds": [
      "pel"
    ],
    "cefr": "B2",
    "frequencyRank": 7500,
    "difficulty": 1,
    "gloss": "驱逐，开除",
    "decomposition": [
      {
        "form": "ex",
        "lemma": "ex-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向外·出去"
      },
      {
        "form": "pel",
        "lemma": "pellere",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "ex-(向外) + pel(推)：把人或物向外推出去 → 驱逐、开除",
    "mnemonic": "ex(往外) + pel(推)：校长把作弊的学生 ex(往外) pel(推)出校门——expel。",
    "examples": [
      {
        "en": "The club voted to expel the member who had leaked confidential meeting notes.",
        "zh": "俱乐部投票开除了那名泄露内部会议记录的会员。"
      }
    ],
    "collocations": [
      "expel from school",
      "expel a diplomat",
      "expel air"
    ],
    "synonyms": [
      "dismiss",
      "oust",
      "evict"
    ],
    "antonyms": [
      "admit",
      "enroll"
    ],
    "cognates": [
      "compel",
      "propel",
      "repel",
      "impulse"
    ],
    "irregularities": [
      "root-teaching-required：expel 是 pellere“推”义的教学锚点——ex-(向外) + pel(推)就是一个完整的“推出去”动作，学校开除、国家驱逐、机器排气都用它。",
      "expel 的名词是 expulsion，其中 puls- 是 pellere 的完成分词词干，与 impulse 的 puls- 同形——动词用 pel-、名词用 puls-。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'expel'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*pel-|id=drive}}\nLate Middle English: from {{der|en|la|expellere}}, from {{prefix|la|ex-|t1=out|pellere|t2=to drive|nocat=1}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/expel",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "propel",
    "surface": "propel",
    "ipa": {
      "uk": "/pɹəˈpɛl/",
      "us": "/pɹəˈpɛl/"
    },
    "pos": "v",
    "rootIds": [
      "pel"
    ],
    "cefr": "C1",
    "frequencyRank": 8500,
    "difficulty": 2,
    "gloss": "推进，驱动",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "pro-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向前"
      },
      {
        "form": "pel",
        "lemma": "pellere",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "pro-(向前) + pel(推)：持续向前推 → 推进、驱动",
    "mnemonic": "pro(往前) + pel(推)：船尾那台发动机一直在 pro(向前) pel(推)水——propel。",
    "examples": [
      {
        "en": "The rocket engines had to fire for eight minutes to propel the capsule into orbit.",
        "zh": "火箭发动机必须点火八分钟，才能把飞船推入轨道。"
      }
    ],
    "collocations": [
      "propel forward",
      "be propelled by",
      "propel the rocket"
    ],
    "synonyms": [
      "drive",
      "push",
      "thrust"
    ],
    "cognates": [
      "compel",
      "expel",
      "repel",
      "impulse"
    ],
    "irregularities": [
      "propel 与 repel、expel 共用 pel(推)，只有前缀区分方向：pro-(前推)、re-(推回)、ex-(推出)——一组方向词。",
      "propel 的名词 propulsion 与推进器 propeller 都保留 pel 词干。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'propel'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*per-|id1=before|*pel-|id2=drive}}\nFrom {{inh|en|enm|propellen|t=drive out, expel}}, from {{der|en|la|propellō}}, from {{m|la|pro-||forward}} and {{m|la|pellō||to push, to move}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/propel",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "repel",
    "surface": "repel",
    "ipa": {
      "uk": "/ɹɪˈpɛl/",
      "us": "/ɹɪˈpɛl/"
    },
    "pos": "v",
    "rootIds": [
      "pel"
    ],
    "cefr": "C1",
    "frequencyRank": 9800,
    "difficulty": 2,
    "gloss": "击退；排斥",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "向后·回"
      },
      {
        "form": "pel",
        "lemma": "pellere",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "re-(向后) + pel(推)：把逼近的东西向后推 → 击退、排斥",
    "mnemonic": "re(向后) + pel(推)：雨滴落在荷叶上被 re(向后) pel(推)回去，一颗都留不住——repel。",
    "examples": [
      {
        "en": "The fortress walls were built high enough to repel attackers carrying ladders.",
        "zh": "堡垒的墙建得足够高，足以击退扛着梯子的进攻者。"
      }
    ],
    "collocations": [
      "repel an attack",
      "repel water",
      "repel insects"
    ],
    "synonyms": [
      "drive back",
      "reject",
      "repulse"
    ],
    "antonyms": [
      "attract",
      "welcome"
    ],
    "cognates": [
      "compel",
      "expel",
      "propel",
      "impulse"
    ],
    "irregularities": [
      "repel 与 repeal 仅差一个字母：repel(击退、排斥) 来自 pellere“推”，repeal(废除法令) 来自 appellāre“呼吁”，词源不同，勿混。",
      "repel 既是物理“排斥”，也是心理“使反感”，两义共用“推回去”的核心意象。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'repel'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*pel-|id=drive}}\nFrom {{inh|en|enm|repellen}}, a borrowing from {{der|en|fro||*repeller}}, from {{der|en|la|repellere||to drive back}}, from {{m|la|re-||back}} + {{m|la|pellere||to drive}}.  {{doublet|en|repeal}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/repel",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "impulse",
    "surface": "impulse",
    "ipa": {
      "uk": "/ˈɪmpʌls/",
      "us": "/ˈɪmpʌls/"
    },
    "pos": "n",
    "rootIds": [
      "pel"
    ],
    "cefr": "B2",
    "frequencyRank": 3200,
    "difficulty": 1,
    "gloss": "冲动；脉冲·推力",
    "decomposition": [
      {
        "form": "im",
        "lemma": "in-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝里·施加",
        "polysemy": "into"
      },
      {
        "form": "puls",
        "lemma": "pellere",
        "type": "root",
        "lang": "latin",
        "coreImage": "推动",
        "stemVariant": "participle"
      },
      {
        "form": "e",
        "lemma": "-e",
        "type": "suffix",
        "lang": "other",
        "coreImage": "名词拼写尾"
      }
    ],
    "morphemeGloss": "im-(朝里施加) + puls(推动) + -e(名词词尾)：朝心里推一下的力量 → 冲动；物理学的脉冲、推力",
    "mnemonic": "im(朝里) + puls(推)：心里突然被 puls(推)了一下就下单，那一下叫 impulse；买完第二天退货。",
    "examples": [
      {
        "en": "The athlete ignored the impulse to check her phone and kept her eyes on the track.",
        "zh": "这名运动员忍住查看手机的冲动，目光始终盯着跑道。"
      }
    ],
    "collocations": [
      "on impulse",
      "a sudden impulse",
      "buy on impulse"
    ],
    "synonyms": [
      "urge",
      "drive",
      "spur"
    ],
    "antonyms": [
      "deliberation",
      "restraint"
    ],
    "cognates": [
      "compel",
      "expel",
      "propel",
      "repel"
    ],
    "irregularities": [
      "root-teaching-required：impulse 是 pel 家族唯一直接可感的“推”——im-(朝里施加) + puls(推动)指内心被推一下的冲动，先讲它，compel/propel/repel 的 pel- 才有对照物。",
      "词干变体：compel/expel/propel/repel 用现在词干 pel-，impulse 用分词词干 puls-（RootDefinition.verificationNote：pel 与 puls 同族，lemma 均为 pellere）；末尾 e 为名词拼写尾，不承载词素义。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'impulse'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*pel-|id=drive}}\nBorrowed from {{bor|en|frm|impulser}}, from {{der|en|la|impulsus}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/impulse",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "transmit",
    "surface": "transmit",
    "ipa": {
      "uk": "/tɹænsˈmɪt/",
      "us": "/tɹænzˈmɪt/"
    },
    "pos": "v",
    "rootIds": [
      "mit"
    ],
    "cefr": "B2",
    "frequencyRank": 4200,
    "difficulty": 1,
    "gloss": "传输，发射；传播",
    "decomposition": [
      {
        "form": "trans",
        "lemma": "trans-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "穿过·贯穿"
      },
      {
        "form": "mit",
        "lemma": "mittere",
        "type": "root",
        "lang": "latin",
        "coreImage": "发送",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "trans-(穿过) + mit(发送)：隔着距离把信号发出去 → 传输、发射、传播",
    "mnemonic": "trans(穿过) + mit(发送)：卫星把画面 trans(穿过)几千公里 mit(发送)回地面——transmit。",
    "examples": [
      {
        "en": "Fiber-optic cables can transmit far more data per second than copper lines.",
        "zh": "光纤每秒能传输的数据远多于铜缆。"
      }
    ],
    "collocations": [
      "transmit a signal",
      "transmit data",
      "transmit live"
    ],
    "synonyms": [
      "send",
      "relay",
      "broadcast"
    ],
    "cognates": [
      "commit",
      "admit",
      "intermittent",
      "remit"
    ],
    "irregularities": [
      "root-teaching-required：transmit 是 mittere“发送”族最高频的入口词——trans-(穿过) + mit(发送)字面即“隔着距离发出去”，把卫星、广播、感染传播统一到一个“送出去”的动作上。",
      "同形异义红线：本词属 mittere 发送族；写成 mit 但意为 μίτος 丝线的 mitosis/mitochondrion 属另一根 mit-thread，严禁混收。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'transmit'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|transmitten}}, borrowed from {{der|en|la|trānsmittō||transmit|lit=across-send|pos=verb}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/transmit",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "commit",
    "surface": "commit",
    "ipa": {
      "uk": "/kəˈmɪt/",
      "us": "/kəˈmɪt/"
    },
    "pos": "v",
    "rootIds": [
      "mit"
    ],
    "cefr": "B2",
    "frequencyRank": 1900,
    "difficulty": 1,
    "gloss": "承诺；投入（资金）；犯（罪行）",
    "decomposition": [
      {
        "form": "com",
        "lemma": "con-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "共同·彻底·交付"
      },
      {
        "form": "mit",
        "lemma": "mittere",
        "type": "root",
        "lang": "latin",
        "coreImage": "发送",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "com-(交付、彻底) + mit(发送)：把资源、案件或承诺交出去并承担责任 → 投入、承诺、犯（罪）",
    "mnemonic": "com(交出去) + mit(发送)：董事会把一笔钱 com(交)出去并认账，就是 commit funds。",
    "examples": [
      {
        "en": "Investors were reluctant to commit capital to a startup with no proven revenue.",
        "zh": "投资者不愿把资金投入一家尚无成熟营收的初创公司。"
      }
    ],
    "collocations": [
      "commit funds",
      "commit a crime",
      "commit to"
    ],
    "synonyms": [
      "pledge",
      "entrust",
      "devote"
    ],
    "cognates": [
      "transmit",
      "admit",
      "intermittent",
      "remit"
    ],
    "irregularities": [
      "root-teaching-required：commit 是 mittere 族的“交付”锚点——com-(交出去) + mit(发送)指把资金、案件或承诺交到某处并承担责任，commit funds / commit a crime / commit to 共用这一“交出并认账”的动作。",
      "com- 是 con- 在 m 前的同化形式，与 mittere 的 m 相叠写成 mm；lemma 记 con-，拼写双 m 属同化结果，勿拆成 co + mmit。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'commit'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:inh|enm:committen<id:commit>|id=dedicate}}\n{{inh+|en|enm|committen}}, itself borrowed from {{der|en|la|committō||to bring together, join, compare, commit (a wrong), incur, give in charge, etc.}}, from {{m|la|com-||together}} + {{m|la|mittō||to [[send]]}}. See {{m|en|mission}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/commit",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "admit",
    "surface": "admit",
    "ipa": {
      "uk": "/ədˈmɪt/",
      "us": "/ədˈmɪt/"
    },
    "pos": "v",
    "rootIds": [
      "mit"
    ],
    "cefr": "B2",
    "frequencyRank": 1600,
    "difficulty": 1,
    "gloss": "承认；准许进入",
    "decomposition": [
      {
        "form": "ad",
        "lemma": "ad-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "朝向·纳入"
      },
      {
        "form": "mit",
        "lemma": "mittere",
        "type": "root",
        "lang": "latin",
        "coreImage": "发送",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "ad-(纳入、朝向) + mit(发送)：把人或事实放进来 → 准许进入；把事实纳入自己的话 → 承认",
    "mnemonic": "ad(纳入) + mit(发送)：把一句不好意思说出口的事实 ad(纳入)自己的话里——admit that。",
    "examples": [
      {
        "en": "She would only admit to the mistake after her colleague showed her the duplicated entry.",
        "zh": "直到同事把重复记录指给她看，她才承认这个错误。"
      }
    ],
    "collocations": [
      "admit that",
      "admit to",
      "be admitted to"
    ],
    "synonyms": [
      "acknowledge",
      "confess",
      "let in"
    ],
    "antonyms": [
      "deny",
      "refuse"
    ],
    "cognates": [
      "transmit",
      "commit",
      "intermittent",
      "remit"
    ],
    "irregularities": [
      "root-teaching-required：admit 是 mittere 族的“纳入”锚点——ad-(纳入) + mit(发送)本义是“放进来”，由“放进门”引申为“把事实放进自己的话里”，即承认。",
      "admit 的两义都来自“放进来”：be admitted to hospital 是放人进来，admit that 是把事实放进来——一实一虚，同根同源。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'admit'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*mey- (change)}}\nFrom {{inh|en|enm|admitten}}, {{m|enm|amitten}}, borrowed from {{der|en|fro|admettre}}, {{m|fro|amettre||to admit}}, from {{der|en|la|admittō||to allow entrance, [[inlet]]|lit=to send to}}, from {{m|la|ad-}} + {{m|la|mittere||to send}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/admit",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "intermittent",
    "surface": "intermittent",
    "ipa": {
      "uk": "/ˌɪntəˈmɪtn̩t/",
      "us": "/ˌɪntɚˈmɪtn̩t/"
    },
    "pos": "adj",
    "rootIds": [
      "mit"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "间歇的，断断续续的",
    "decomposition": [
      {
        "form": "inter",
        "lemma": "inter-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "在……之间"
      },
      {
        "form": "mitt",
        "lemma": "mittere",
        "type": "root",
        "lang": "latin",
        "coreImage": "发送",
        "stemVariant": "present"
      },
      {
        "form": "ent",
        "lemma": "-ens",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "处于……状态的"
      }
    ],
    "morphemeGloss": "inter-(在……之间) + mitt(发送) + -ent(处于……状态的)：发送一阵、停一阵的状态 → 间歇的、断断续续的",
    "mnemonic": "inter(在中间) + mitt(发送)：山脊上的信号 mitt(送)一阵、停一阵——intermittent。",
    "examples": [
      {
        "en": "The patient described an intermittent pain that flared up only after long walks.",
        "zh": "病人描述了一种间歇性疼痛，只在长时间步行后发作。"
      }
    ],
    "collocations": [
      "intermittent fasting",
      "intermittent rain",
      "intermittent signal"
    ],
    "synonyms": [
      "sporadic",
      "irregular",
      "occasional"
    ],
    "antonyms": [
      "constant",
      "continuous"
    ],
    "cognates": [
      "transmit",
      "commit",
      "admit",
      "remit"
    ],
    "irregularities": [
      "intermittent 的词根是现在词干 mitt-(双写 t 为拼写需要)，-ent 为现在分词后缀，整体来自 intermittere“在间隔中停止发送”。",
      "intermittent 与 mit(μίτος 丝线) 同写 mit 但不同源：本词属 mittere 发送族，mitosis/mitochondrion 才属丝线族 mit-thread。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'intermittent'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|frm|intermittent}}, from {{der|en|la|intermittens||sending between}}, from prefix {{m|la|inter-||among, on}} + {{m|la|mittens||sending}}, from {{m|la|mittere||to send}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/intermittent",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "remit",
    "surface": "remit",
    "ipa": {
      "uk": "/ɹɪˈmɪt/",
      "us": "/ɹiˈmɪt/"
    },
    "pos": "v",
    "rootIds": [
      "mit"
    ],
    "cefr": "C1",
    "frequencyRank": 15500,
    "difficulty": 2,
    "gloss": "汇寄（款项）；免除，宽恕",
    "decomposition": [
      {
        "form": "re",
        "lemma": "re-",
        "type": "prefix",
        "lang": "latin",
        "coreImage": "回·往回送"
      },
      {
        "form": "mit",
        "lemma": "mittere",
        "type": "root",
        "lang": "latin",
        "coreImage": "发送",
        "stemVariant": "present"
      }
    ],
    "morphemeGloss": "re-(回、往回送) + mit(发送)：把款项或责任送回去 → 汇寄；把罪责送走 → 免除、宽恕",
    "mnemonic": "re(往回送) + mit(发送)：每月把发票金额 re(汇)到供应商账户——remit payment。",
    "examples": [
      {
        "en": "The supplier reminded the client to remit payment before the end of the billing cycle.",
        "zh": "供应商提醒客户在结算周期结束前汇付款项。"
      }
    ],
    "collocations": [
      "remit payment",
      "remit the fee",
      "remit to"
    ],
    "synonyms": [
      "send",
      "transfer",
      "forward"
    ],
    "cognates": [
      "transmit",
      "commit",
      "admit",
      "intermittent"
    ],
    "irregularities": [
      "remit 的 re- 是“回、往回送”，remit payment 即汇付款项；名词 remittance(汇款) 同族。",
      "remit 与 commit 同用现在词干 mit-：前缀决定“汇出”(re-) 与“投入”(com-)，两词常在商务语境成对出现。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'remit'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*mey- (change)}}\nFrom {{inh|en|enm|remitten}}, from {{der|en|la|remittō|remittere|t=to send, send back}}. Compare {{cog|fro|remettre}}, {{m|fro|remetre}}, {{m|fro|remitter}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/remit",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-abduct",
    "type": "meaning-mcq",
    "wordIds": [
      "abduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "abduct",
    "options": [
      "归纳；电磁感应",
      "（解剖）内收",
      "指挥；实施",
      "劫持，诱拐"
    ],
    "optionWordIds": [
      "induction",
      "adduct",
      "conduct",
      "abduct"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-abduct",
    "type": "spell",
    "wordIds": [
      "abduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "劫持，诱拐",
    "rootHint": "duct = 引导",
    "accepted": [
      "abduct"
    ]
  },
  {
    "id": "cloze-duct-abduct",
    "type": "cloze",
    "wordIds": [
      "abduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Witnesses said the gang tried to _____ the banker before the police arrived.",
    "requiredPos": "v",
    "correctWordId": "abduct",
    "options": [
      "abduct",
      "revocation",
      "induction",
      "orthodox"
    ]
  },
  {
    "id": "mcq-adduct",
    "type": "meaning-mcq",
    "wordIds": [
      "adduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "adduct",
    "options": [
      "扣除，减去",
      "劫持，诱拐",
      "指挥；实施",
      "（解剖）内收"
    ],
    "optionWordIds": [
      "deduct",
      "abduct",
      "conduct",
      "adduct"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-adduct",
    "type": "spell",
    "wordIds": [
      "adduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（解剖）内收",
    "rootHint": "duct = 引导",
    "accepted": [
      "adduct"
    ]
  },
  {
    "id": "cloze-duct-adduct",
    "type": "cloze",
    "wordIds": [
      "adduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "During the exam, the surgeon asked the patient to _____ her right arm toward the midline and hold it.",
    "requiredPos": "v",
    "correctWordId": "adduct",
    "options": [
      "induction",
      "adduct",
      "improvident",
      "orthographic"
    ]
  },
  {
    "id": "mcq-conduct",
    "type": "meaning-mcq",
    "wordIds": [
      "conduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "conduct",
    "options": [
      "指挥；实施",
      "劫持，诱拐",
      "扣除，减去",
      "归纳；电磁感应"
    ],
    "optionWordIds": [
      "conduct",
      "abduct",
      "deduct",
      "induction"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-conduct",
    "type": "spell",
    "wordIds": [
      "conduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "指挥；实施",
    "rootHint": "duct = 引导",
    "accepted": [
      "conduct"
    ]
  },
  {
    "id": "cloze-duct-conduct",
    "type": "cloze",
    "wordIds": [
      "conduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The festival invited a well-known musician to _____ the youth orchestra in its season finale.",
    "requiredPos": "v",
    "correctWordId": "conduct",
    "options": [
      "induction",
      "providence",
      "conduct",
      "microscope"
    ]
  },
  {
    "id": "mcq-deduct",
    "type": "meaning-mcq",
    "wordIds": [
      "deduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "deduct",
    "options": [
      "归纳；电磁感应",
      "（解剖）内收",
      "扣除，减去",
      "指挥；实施"
    ],
    "optionWordIds": [
      "induction",
      "adduct",
      "deduct",
      "conduct"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-deduct",
    "type": "spell",
    "wordIds": [
      "deduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "扣除，减去",
    "rootHint": "duct = 引导",
    "accepted": [
      "deduct"
    ]
  },
  {
    "id": "cloze-duct-deduct",
    "type": "cloze",
    "wordIds": [
      "deduct"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "From each monthly payment, the landlord agreed to _____ a fixed amount for utilities.",
    "requiredPos": "v",
    "correctWordId": "deduct",
    "options": [
      "induction",
      "introspection",
      "deduct",
      "portable"
    ]
  },
  {
    "id": "mcq-induction",
    "type": "meaning-mcq",
    "wordIds": [
      "induction"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "induction",
    "options": [
      "扣除，减去",
      "（解剖）内收",
      "劫持，诱拐",
      "归纳；电磁感应"
    ],
    "optionWordIds": [
      "deduct",
      "adduct",
      "abduct",
      "induction"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-induction",
    "type": "spell",
    "wordIds": [
      "induction"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "归纳；电磁感应",
    "rootHint": "duct = 引导",
    "accepted": [
      "induction"
    ]
  },
  {
    "id": "cloze-duct-induction",
    "type": "cloze",
    "wordIds": [
      "induction"
    ],
    "rootIds": [
      "duct"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the coil moved into the magnetic field, the engineer measured the voltage produced and attributed it to _____.",
    "requiredPos": "n",
    "correctWordId": "induction",
    "options": [
      "induction",
      "adduct",
      "conduct",
      "deduct"
    ]
  },
  {
    "id": "mm-duct",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "duct"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'duct' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "duct",
    "options": [
      "犬·忠犬",
      "引导",
      "看",
      "中心·圆心"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-progress",
    "type": "meaning-mcq",
    "wordIds": [
      "progress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "progress",
    "options": [
      "进入；入口",
      "倒退，退化",
      "越界；违反（规范、法律）",
      "进步，进展"
    ],
    "optionWordIds": [
      "ingress",
      "regress",
      "transgress",
      "progress"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-progress",
    "type": "spell",
    "wordIds": [
      "progress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "进步，进展",
    "rootHint": "gress = 行走",
    "accepted": [
      "progress"
    ]
  },
  {
    "id": "cloze-gress-progress",
    "type": "cloze",
    "wordIds": [
      "progress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After months of stalled talks, the two sides finally reported _____ on the hostage release.",
    "requiredPos": "n",
    "correctWordId": "progress",
    "options": [
      "import",
      "regress",
      "progress",
      "transgress"
    ]
  },
  {
    "id": "mcq-aggression",
    "type": "meaning-mcq",
    "wordIds": [
      "aggression"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "aggression",
    "options": [
      "倒退，退化",
      "进步，进展",
      "越界；违反（规范、法律）",
      "侵略，攻击"
    ],
    "optionWordIds": [
      "regress",
      "progress",
      "transgress",
      "aggression"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-aggression",
    "type": "spell",
    "wordIds": [
      "aggression"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "侵略，攻击",
    "rootHint": "gress = 行走",
    "accepted": [
      "aggression"
    ]
  },
  {
    "id": "cloze-gress-aggression",
    "type": "cloze",
    "wordIds": [
      "aggression"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The review concluded that the tank had crossed the border as an act of outright _____.",
    "requiredPos": "n",
    "correctWordId": "aggression",
    "options": [
      "invidious",
      "transgress",
      "regress",
      "aggression"
    ]
  },
  {
    "id": "mcq-transgress",
    "type": "meaning-mcq",
    "wordIds": [
      "transgress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "transgress",
    "options": [
      "倒退，退化",
      "进入；入口",
      "侵略，攻击",
      "越界；违反（规范、法律）"
    ],
    "optionWordIds": [
      "regress",
      "ingress",
      "aggression",
      "transgress"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-transgress",
    "type": "spell",
    "wordIds": [
      "transgress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "越界；违反（规范、法律）",
    "rootHint": "gress = 行走",
    "accepted": [
      "transgress"
    ]
  },
  {
    "id": "cloze-gress-transgress",
    "type": "cloze",
    "wordIds": [
      "transgress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "By publishing the sealed testimony, the outlet chose to _____ the court’s standing gag order.",
    "requiredPos": "v",
    "correctWordId": "transgress",
    "options": [
      "ingress",
      "progress",
      "transgress",
      "aggression"
    ]
  },
  {
    "id": "mcq-regress",
    "type": "meaning-mcq",
    "wordIds": [
      "regress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "regress",
    "options": [
      "进入；入口",
      "倒退，退化",
      "越界；违反（规范、法律）",
      "侵略，攻击"
    ],
    "optionWordIds": [
      "ingress",
      "regress",
      "transgress",
      "aggression"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-regress",
    "type": "spell",
    "wordIds": [
      "regress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "倒退，退化",
    "rootHint": "gress = 行走",
    "accepted": [
      "regress"
    ]
  },
  {
    "id": "cloze-gress-regress",
    "type": "cloze",
    "wordIds": [
      "regress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "After the software update, the app began to _____, crashing on features that had worked for years.",
    "requiredPos": "v",
    "correctWordId": "regress",
    "options": [
      "progress",
      "aggression",
      "regress",
      "ingress"
    ]
  },
  {
    "id": "mcq-ingress",
    "type": "meaning-mcq",
    "wordIds": [
      "ingress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "ingress",
    "options": [
      "侵略，攻击",
      "越界；违反（规范、法律）",
      "倒退，退化",
      "进入；入口"
    ],
    "optionWordIds": [
      "aggression",
      "transgress",
      "regress",
      "ingress"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-ingress",
    "type": "spell",
    "wordIds": [
      "ingress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "进入；入口",
    "rootHint": "gress = 行走",
    "accepted": [
      "ingress"
    ]
  },
  {
    "id": "cloze-gress-ingress",
    "type": "cloze",
    "wordIds": [
      "ingress"
    ],
    "rootIds": [
      "gress"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The maintenance crew sealed the service corridor to prevent unauthorized _____ into the restricted wing.",
    "requiredPos": "n",
    "correctWordId": "ingress",
    "options": [
      "regress",
      "transgress",
      "ingress",
      "purport"
    ]
  },
  {
    "id": "mm-gress",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "gress"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gress' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gress",
    "options": [
      "撒播·飞溅",
      "切分·份额",
      "播种·植栽",
      "行走"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-attract",
    "type": "meaning-mcq",
    "wordIds": [
      "attract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "attract",
    "options": [
      "贬损，减损",
      "抽象的",
      "吸引；引起（注意）",
      "撤回，收回；缩回"
    ],
    "optionWordIds": [
      "detract",
      "abstract",
      "attract",
      "retract"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-attract",
    "type": "spell",
    "wordIds": [
      "attract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "吸引；引起（注意）",
    "rootHint": "tract = 拉·拖",
    "accepted": [
      "attract"
    ]
  },
  {
    "id": "cloze-tract-attract",
    "type": "cloze",
    "wordIds": [
      "attract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The new exhibit was designed to _____ families with young children on weekday mornings.",
    "requiredPos": "v",
    "correctWordId": "attract",
    "options": [
      "abstract",
      "contract",
      "attract",
      "verdict"
    ]
  },
  {
    "id": "mcq-abstract",
    "type": "meaning-mcq",
    "wordIds": [
      "abstract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "abstract",
    "options": [
      "撤回，收回；缩回",
      "抽象的",
      "贬损，减损",
      "合同，契约"
    ],
    "optionWordIds": [
      "retract",
      "abstract",
      "detract",
      "contract"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-abstract",
    "type": "spell",
    "wordIds": [
      "abstract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "抽象的",
    "rootHint": "tract = 拉·拖",
    "accepted": [
      "abstract"
    ]
  },
  {
    "id": "cloze-tract-abstract",
    "type": "cloze",
    "wordIds": [
      "abstract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The professor asked the class to replace one _____ concept in the essay with a concrete example.",
    "requiredPos": "adj",
    "correctWordId": "abstract",
    "options": [
      "retract",
      "abstract",
      "detract",
      "attract"
    ]
  },
  {
    "id": "mcq-contract",
    "type": "meaning-mcq",
    "wordIds": [
      "contract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "contract",
    "options": [
      "贬损，减损",
      "撤回，收回；缩回",
      "抽象的",
      "合同，契约"
    ],
    "optionWordIds": [
      "detract",
      "retract",
      "abstract",
      "contract"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-contract",
    "type": "spell",
    "wordIds": [
      "contract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "合同，契约",
    "rootHint": "tract = 拉·拖",
    "accepted": [
      "contract"
    ]
  },
  {
    "id": "cloze-tract-contract",
    "type": "cloze",
    "wordIds": [
      "contract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Before renting the shop, the tenant asked a lawyer to review the _____ for hidden renewal clauses.",
    "requiredPos": "n",
    "correctWordId": "contract",
    "options": [
      "detract",
      "abstract",
      "retract",
      "contract"
    ]
  },
  {
    "id": "mcq-retract",
    "type": "meaning-mcq",
    "wordIds": [
      "retract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "retract",
    "options": [
      "撤回，收回；缩回",
      "贬损，减损",
      "抽象的",
      "合同，契约"
    ],
    "optionWordIds": [
      "retract",
      "detract",
      "abstract",
      "contract"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-retract",
    "type": "spell",
    "wordIds": [
      "retract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "撤回，收回；缩回",
    "rootHint": "tract = 拉·拖",
    "accepted": [
      "retract"
    ]
  },
  {
    "id": "cloze-tract-retract",
    "type": "cloze",
    "wordIds": [
      "retract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "When the lab could not reproduce the finding, the authors agreed to _____ the paper.",
    "requiredPos": "v",
    "correctWordId": "retract",
    "options": [
      "retract",
      "contract",
      "oration",
      "abstract"
    ]
  },
  {
    "id": "mcq-detract",
    "type": "meaning-mcq",
    "wordIds": [
      "detract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "detract",
    "options": [
      "撤回，收回；缩回",
      "贬损，减损",
      "合同，契约",
      "抽象的"
    ],
    "optionWordIds": [
      "retract",
      "detract",
      "contract",
      "abstract"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-detract",
    "type": "spell",
    "wordIds": [
      "detract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "贬损，减损",
    "rootHint": "tract = 拉·拖",
    "accepted": [
      "detract"
    ]
  },
  {
    "id": "cloze-tract-detract",
    "type": "cloze",
    "wordIds": [
      "detract"
    ],
    "rootIds": [
      "tract"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The minor factual errors did little to _____ from the book’s overall argument.",
    "requiredPos": "v",
    "correctWordId": "detract",
    "options": [
      "contract",
      "abstract",
      "detract",
      "prenatal"
    ]
  },
  {
    "id": "mm-tract",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "tract"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'tract' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "tract",
    "options": [
      "过滤·滤清",
      "拉·拖",
      "迟晚·滞后",
      "拉伸·绷长"
    ],
    "correctIndex": 1
  },
  {
    "id": "mcq-compel",
    "type": "meaning-mcq",
    "wordIds": [
      "compel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "compel",
    "options": [
      "冲动；脉冲·推力",
      "强迫，迫使",
      "驱逐，开除",
      "推进，驱动"
    ],
    "optionWordIds": [
      "impulse",
      "compel",
      "expel",
      "propel"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-compel",
    "type": "spell",
    "wordIds": [
      "compel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "强迫，迫使",
    "rootHint": "pel = 推动",
    "accepted": [
      "compel"
    ]
  },
  {
    "id": "cloze-pel-compel",
    "type": "cloze",
    "wordIds": [
      "compel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The city’s housing code may _____ landlords to repair unsafe wiring within thirty days.",
    "requiredPos": "v",
    "correctWordId": "compel",
    "options": [
      "compel",
      "impulse",
      "noble",
      "introspection"
    ]
  },
  {
    "id": "mcq-expel",
    "type": "meaning-mcq",
    "wordIds": [
      "expel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "expel",
    "options": [
      "强迫，迫使",
      "击退；排斥",
      "推进，驱动",
      "驱逐，开除"
    ],
    "optionWordIds": [
      "compel",
      "repel",
      "propel",
      "expel"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-expel",
    "type": "spell",
    "wordIds": [
      "expel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "驱逐，开除",
    "rootHint": "pel = 推动",
    "accepted": [
      "expel"
    ]
  },
  {
    "id": "cloze-pel-expel",
    "type": "cloze",
    "wordIds": [
      "expel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The university decided to _____ two students after both were caught selling copies of the final exam.",
    "requiredPos": "v",
    "correctWordId": "expel",
    "options": [
      "impulse",
      "opera",
      "expel",
      "misnomer"
    ]
  },
  {
    "id": "mcq-propel",
    "type": "meaning-mcq",
    "wordIds": [
      "propel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "propel",
    "options": [
      "驱逐，开除",
      "推进，驱动",
      "击退；排斥",
      "强迫，迫使"
    ],
    "optionWordIds": [
      "expel",
      "propel",
      "repel",
      "compel"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-propel",
    "type": "spell",
    "wordIds": [
      "propel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "推进，驱动",
    "rootHint": "pel = 推动",
    "accepted": [
      "propel"
    ]
  },
  {
    "id": "cloze-pel-propel",
    "type": "cloze",
    "wordIds": [
      "propel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "A sudden gust was enough to _____ the sailboat past the harbor marker in seconds.",
    "requiredPos": "v",
    "correctWordId": "propel",
    "options": [
      "periscope",
      "verbal",
      "propel",
      "impulse"
    ]
  },
  {
    "id": "mcq-repel",
    "type": "meaning-mcq",
    "wordIds": [
      "repel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "repel",
    "options": [
      "驱逐，开除",
      "推进，驱动",
      "强迫，迫使",
      "击退；排斥"
    ],
    "optionWordIds": [
      "expel",
      "propel",
      "compel",
      "repel"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-repel",
    "type": "spell",
    "wordIds": [
      "repel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "击退；排斥",
    "rootHint": "pel = 推动",
    "accepted": [
      "repel"
    ]
  },
  {
    "id": "cloze-pel-repel",
    "type": "cloze",
    "wordIds": [
      "repel"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The coating is engineered to _____ water so that droplets slide off without leaving a mark.",
    "requiredPos": "v",
    "correctWordId": "repel",
    "options": [
      "impulse",
      "mania",
      "repel",
      "verisimilitude"
    ]
  },
  {
    "id": "mcq-impulse",
    "type": "meaning-mcq",
    "wordIds": [
      "impulse"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "impulse",
    "options": [
      "强迫，迫使",
      "推进，驱动",
      "驱逐，开除",
      "冲动；脉冲·推力"
    ],
    "optionWordIds": [
      "compel",
      "propel",
      "expel",
      "impulse"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-impulse",
    "type": "spell",
    "wordIds": [
      "impulse"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "冲动；脉冲·推力",
    "rootHint": "pel = 推动",
    "accepted": [
      "impulse"
    ]
  },
  {
    "id": "cloze-pel-impulse",
    "type": "cloze",
    "wordIds": [
      "impulse"
    ],
    "rootIds": [
      "pel"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She bought the coat on a sudden _____ and returned it the following morning.",
    "requiredPos": "n",
    "correctWordId": "impulse",
    "options": [
      "impulse",
      "compel",
      "propel",
      "repel"
    ]
  },
  {
    "id": "mm-pel",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "pel"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'pel' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "pel",
    "options": [
      "推动",
      "牙齿·齿列",
      "大地·土地",
      "蚕丝·绸"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-transmit",
    "type": "meaning-mcq",
    "wordIds": [
      "transmit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "transmit",
    "options": [
      "传输，发射；传播",
      "承诺；投入（资金）；犯（罪行）",
      "承认；准许进入",
      "汇寄（款项）；免除，宽恕"
    ],
    "optionWordIds": [
      "transmit",
      "commit",
      "admit",
      "remit"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-transmit",
    "type": "spell",
    "wordIds": [
      "transmit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "传输，发射；传播",
    "rootHint": "mit = 发送",
    "accepted": [
      "transmit"
    ]
  },
  {
    "id": "cloze-mit-transmit",
    "type": "cloze",
    "wordIds": [
      "transmit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The satellite is able to _____ live images back to the ground station while it passes overhead.",
    "requiredPos": "v",
    "correctWordId": "transmit",
    "options": [
      "intermittent",
      "etymology",
      "novitiate",
      "transmit"
    ]
  },
  {
    "id": "mcq-commit",
    "type": "meaning-mcq",
    "wordIds": [
      "commit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "commit",
    "options": [
      "承认；准许进入",
      "汇寄（款项）；免除，宽恕",
      "承诺；投入（资金）；犯（罪行）",
      "传输，发射；传播"
    ],
    "optionWordIds": [
      "admit",
      "remit",
      "commit",
      "transmit"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-commit",
    "type": "spell",
    "wordIds": [
      "commit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "承诺；投入（资金）；犯（罪行）",
    "rootHint": "mit = 发送",
    "accepted": [
      "commit"
    ]
  },
  {
    "id": "cloze-mit-commit",
    "type": "cloze",
    "wordIds": [
      "commit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The board refused to _____ funds to the project until the cost estimates were independently reviewed.",
    "requiredPos": "v",
    "correctWordId": "commit",
    "options": [
      "novitiate",
      "morphological",
      "intermittent",
      "commit"
    ]
  },
  {
    "id": "mcq-admit",
    "type": "meaning-mcq",
    "wordIds": [
      "admit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "admit",
    "options": [
      "承诺；投入（资金）；犯（罪行）",
      "汇寄（款项）；免除，宽恕",
      "传输，发射；传播",
      "承认；准许进入"
    ],
    "optionWordIds": [
      "commit",
      "remit",
      "transmit",
      "admit"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-admit",
    "type": "spell",
    "wordIds": [
      "admit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "承认；准许进入",
    "rootHint": "mit = 发送",
    "accepted": [
      "admit"
    ]
  },
  {
    "id": "cloze-mit-admit",
    "type": "cloze",
    "wordIds": [
      "admit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The clinic had to _____ that it had lost track of several hundred patient records.",
    "requiredPos": "v",
    "correctWordId": "admit",
    "options": [
      "admit",
      "intermittent",
      "verisimilar",
      "pending"
    ]
  },
  {
    "id": "mcq-intermittent",
    "type": "meaning-mcq",
    "wordIds": [
      "intermittent"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "intermittent",
    "options": [
      "传输，发射；传播",
      "承诺；投入（资金）；犯（罪行）",
      "间歇的，断断续续的",
      "承认；准许进入"
    ],
    "optionWordIds": [
      "transmit",
      "commit",
      "intermittent",
      "admit"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-intermittent",
    "type": "spell",
    "wordIds": [
      "intermittent"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "间歇的，断断续续的",
    "rootHint": "mit = 发送",
    "accepted": [
      "intermittent"
    ]
  },
  {
    "id": "cloze-mit-intermittent",
    "type": "cloze",
    "wordIds": [
      "intermittent"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Hikers should expect _____ phone signal along the ridge, with long stretches of dead air.",
    "requiredPos": "adj",
    "correctWordId": "intermittent",
    "options": [
      "transmit",
      "intermittent",
      "commit",
      "admit"
    ]
  },
  {
    "id": "mcq-remit",
    "type": "meaning-mcq",
    "wordIds": [
      "remit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "remit",
    "options": [
      "传输，发射；传播",
      "汇寄（款项）；免除，宽恕",
      "承诺；投入（资金）；犯（罪行）",
      "间歇的，断断续续的"
    ],
    "optionWordIds": [
      "transmit",
      "remit",
      "commit",
      "intermittent"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-remit",
    "type": "spell",
    "wordIds": [
      "remit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "汇寄（款项）；免除，宽恕",
    "rootHint": "mit = 发送",
    "accepted": [
      "remit"
    ]
  },
  {
    "id": "cloze-mit-remit",
    "type": "cloze",
    "wordIds": [
      "remit"
    ],
    "rootIds": [
      "mit"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Each month the contractor must _____ the full invoice amount to the supplier’s account within ten days.",
    "requiredPos": "v",
    "correctWordId": "remit",
    "options": [
      "innocence",
      "introspection",
      "intermittent",
      "remit"
    ]
  },
  {
    "id": "mm-mit",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "mit"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'mit' group-07"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "mit",
    "options": [
      "发送",
      "流动·流淌",
      "硬化·僵硬",
      "声音"
    ],
    "correctIndex": 0
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-duct-abduct",
    "translation": "目击者称，警察赶到前，那伙人曾试图绑架这名银行家。",
    "explanation": "tried to _____ the banker 要填动词原形，the banker 是被带走的对象，before the police arrived 又把场景限定为有预谋的强行带走。abduct 由 ab-(夺走、离开) 与 duct(引导) 构成，字面就是“把人从原地引走”，正对应目击者描述的劫持。arrest 意为依法逮捕，与 the gang 的行为主体矛盾；release 意为释放，方向与 tried to 相反，因此只有 abduct 兼顾句法与“引离原地”的词根抓手。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-duct-adduct",
    "translation": "检查时，外科医生让病人把右臂向身体中线内收并保持住。",
    "explanation": "asked the patient to _____ her right arm 要填动词原形，toward the midline 明确给出方向——朝身体中线移动，hold it 则说明该姿势需保持。adduct 由 ad-(朝向) 与 duct(引导) 构成，字面即“把肢体引向中线”，是解剖学的“内收”。abduct 同根反向，意为外展或劫持，与 toward the midline 直接冲突；extend 意为伸展，不限定朝向中线，故答案是 adduct。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-duct-conduct",
    "translation": "音乐节邀请了一位知名音乐家在闭幕式上指挥这支青年管弦乐团。",
    "explanation": "invited a musician to _____ the youth orchestra 要填动词原形，宾语是乐团，season finale 提供演出场景，因此空格应是“带领乐队演奏”的动作。conduct 由 con-(彻底地) 与 duct(引导) 构成，表示把众人引向同一节拍，即指挥。lead 虽可带团队，但与 orchestra 搭配的惯用动词是 conduct；perform 意为演奏，动作主体应是乐队而非被邀请的音乐家，故选 conduct。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-duct-deduct",
    "translation": "房东同意从每月租金中扣除一笔固定费用来抵扣水电。",
    "explanation": "agreed to _____ a fixed amount 要填动词原形，From each monthly payment 把起点定为一笔总额，for utilities 说明被取走部分的用途。deduct 由 de-(向下、引走) 与 duct(引导) 构成，字面就是“从总额里引出一部分”，常接 from。charge 意为收费，动作方向是向对方索取而非从总额中取走；refund 意为退款，与 agreed to 的扣除约定相反，因此 deduct 最贴合租金结算语境。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-duct-induction",
    "translation": "线圈移入磁场时，工程师测出了产生的电压，并将其归因于电磁感应。",
    "explanation": "attributed it to _____ 要填单数名词，the voltage produced 是被解释的结果，magnetic field 与 coil 把场景锁定在电磁实验。induction 由 in-(引入)、duc(引导) 与 -tion(结果名词) 构成，指磁场变化在线圈中“引入”电流的电磁感应。reaction 意为反应，不能说明电压为何产生；magnetism 过于宽泛，无法对应“移动线圈产生电压”这一具体机制，故答案是 induction。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-gress-progress",
    "translation": "数月谈判停滞之后，双方终于通报在人质释放问题上取得了进展。",
    "explanation": "finally reported _____ 要填名词作 reported 的宾语，on the hostage release 限定议题，months of stalled talks 又用“停滞”反衬此处需要一个表示向好变化的词。progress 由 pro-(向前) 与 gress(步、走) 构成，字面即“往前迈的步子”，作名词指进展。process 意为过程，不含“终于向前”的转折意味；pressure 意为压力，与 finally 的积极语气冲突，故 progress 最贴合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-gress-aggression",
    "translation": "评估结论认为，坦克越过边境是一次彻头彻尾的侵略行为。",
    "explanation": "an act of outright _____ 要填抽象名词，the tank had crossed the border 提供军事越境事实，outright 强调行为性质毫不含糊。aggression 由 ag-(=ad- 朝向)、gress(走) 与 -ion(行为) 构成，字面是“朝别人步步逼近”，与坦克越境的进攻动作吻合。defense 意为防御，与 crossed the border 的主动越界相反；presence 意为存在，不构成被定性的行为，故答案是 aggression。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-gress-transgress",
    "translation": "通过公布封存的证词，这家媒体机构选择违反法庭现行的禁言令。",
    "explanation": "chose to _____ the gag order 要填动词原形，宾语是法庭命令，publishing the sealed testimony 是具体的越线举动。transgress 由 trans-(越过) 与 gress(走) 构成，字面是“走到界线另一边”，引申为违反规则或禁令。obey 意为遵守，与 chose to 的主动违抗矛盾；publish 意为公布，是行为本身而非对命令的关系，空格处必须表达“违抗命令”，故选 transgress。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-gress-regress",
    "translation": "软件更新后，这款应用开始退化，在一些多年来一直正常的功能上崩溃。",
    "explanation": "began to _____ 是不及物动词结构，crashing on features that had worked for years 说明它退回了旧问题，After the software update 交代触发时点。regress 由 re-(向后) 与 gress(走) 构成，字面即“往回走”，指状态倒退、退化。digress 意为偏离话题，与软件崩溃的语境无关；advance 意为前进，与 crashing 的负面结果方向相反，因此答案是 regress。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-gress-ingress",
    "translation": "维修班组封闭了服务通道，以阻止未经授权的人员进入限制区域。",
    "explanation": "prevent unauthorized _____ 要填名词，into the restricted wing 说明这一名词指“进入”这一动作。ingress 由 in-(进入) 与 gress(走) 构成，字面即“走进去”，指进入或入口。access 虽可接 into，但更泛指“使用权限”，不如 ingress 精确对应“走进入口”的空间动作；output 意为输出，方向与 into 相反，故排除，答案是 ingress。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-tract-attract",
    "translation": "这个新展览的设计目的是在工作日上午吸引带小孩的家庭。",
    "explanation": "designed to _____ families 要填动词原形，宾语是参观者群体，on weekday mornings 指出需要引流的冷门时段。attract 由 at-(=ad- 朝向) 与 tract(拉) 构成，字面是“把人朝自己这边拉”，即吸引。invite 意为邀请，需要具体的邀约行为，展览只能“吸引”而非逐一邀请每个家庭；interest 意为使感兴趣，通常不直接以 families 作宾语，故 attract 最合适。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-tract-abstract",
    "translation": "教授让全班把文章中一个抽象概念替换成具体例子。",
    "explanation": "replace one _____ concept with a concrete example 要填形容词修饰 concept，with a concrete example 给出替换目标，因此空格与 concrete 构成对照。abstract 由 ab-(脱离) 与 tract(拉) 构成，指从具体事物上“拉离”出来的，即抽象的。detailed 意为详细的，与 concrete example 的替换方向不构成反义；useful 意为有用的，也不对应“需要例子来落地”的问题，故选 abstract。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-tract-contract",
    "translation": "租下店铺前，租户请律师审查合同，看是否有隐藏的续约条款。",
    "explanation": "review the _____ for hidden renewal clauses 要填名词，Before renting the shop 与 the tenant 指明这是租赁双方的书面约定。contract 由 con-(共同) 与 tract(拉到一起) 构成，指把双方条件拉进同一份文件的合同。signature 意为签名，是合同上的动作而非被审查的文件；renewal 意为续约，是条款内容本身而非文件，故答案是 contract。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-tract-retract",
    "translation": "当实验室无法复现该发现时，作者们同意撤回这篇论文。",
    "explanation": "agreed to _____ the paper 要填动词原形，could not reproduce the finding 提供撤稿理由，the paper 是被收回的对象。retract 由 re-(向后) 与 tract(拉) 构成，字面是“拉回来”，指收回已发表的言论或论文。publish 意为发表，与无法复现的后果方向相反；cite 意为引用，不是论文作者对自己成果的处置动作，故 retract 正确。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-tract-detract",
    "translation": "几处细小的事实错误几乎没有减损全书的论证。",
    "explanation": "did little to _____ from 要填动词原形，from 是 detract 的固定搭配介词，the book’s overall argument 是被影响的整体评价。detract 由 de-(拉低) 与 tract(拉) 构成，字面是“往下拉”，即贬损、减损价值。subtract 是数值运算，不能评价论证质量；praise 意为称赞，与 did little to 的否定语气冲突，故答案是 detract。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-pel-compel",
    "translation": "该市的住房法规可能迫使房东在三十天内修好不安全的线路。",
    "explanation": "may _____ landlords to repair 要填动词原形，landlords 是被要求行动的一方，within thirty days 给出法定期限。compel 由 com-(强力) 与 pel(推) 构成，字面是“把人推到不得不做”，即迫使。allow 意为允许，语气比法规的强制性弱；persuade 意为说服，依赖自愿，与 housing code 的约束力不符，故 compel 最准确。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-pel-expel",
    "translation": "大学决定开除两名学生，因为他们都被抓到出售期末试卷副本。",
    "explanation": "decided to _____ two students 要填动词原形，after 从句交代被处罚的违纪事实。expel 由 ex-(向外) 与 pel(推) 构成，字面是“向外推出”，指把成员逐出组织，即开除。suspend 意为停学，处罚程度低于句中决定开除的语境；punish 意为惩罚，过于宽泛，不能说明学生身份的变化，故选 expel。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-pel-propel",
    "translation": "一阵突如其来的强风足以在几秒内把帆船推过港口标志。",
    "explanation": "was enough to _____ the sailboat past 要填动词原形，A sudden gust 是动力来源，past the harbor marker in seconds 说明产生了明显的位移。propel 由 pro-(向前) 与 pel(推) 构成，指提供持续向前的推力。pull 意为拉，方向与 gust 推动船身的受力方式不符；float 意为漂浮，只说明状态，不解释加速越过标志，故 propel 正确。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-pel-repel",
    "translation": "这种涂层经过特殊设计，能排开水分，使水珠滑落而不留痕迹。",
    "explanation": "engineered to _____ water 要填动词原形，宾语是 water，so that 从句说明结果是水珠滑落。repel 由 re-(向后) 与 pel(推) 构成，字面是“向后推回”，指排斥、击退。absorb 意为吸收，与 droplets slide off 的表面滑落结果相反；attract 意为吸引，方向与“不留痕迹”矛盾，故 repel 唯一符合。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-pel-impulse",
    "translation": "她一时冲动买下了这件外套，第二天早上就退掉了。",
    "explanation": "on a sudden _____ 要填单数名词，bought 与 returned it 的前后反差说明购买未经考虑。impulse 由 im-(朝里施加)、puls(推动，pellere 的分词词干) 与名词词尾 e 构成，指内心被推一下而产生的冲动。intention 意为意图，通常经过考虑，与 sudden 的语境冲突；sale 意为促销，虽可解释购买，却无法对应随后退货的冲动决定，故答案是 impulse。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-transmit",
    "translation": "这颗卫星能够在飞越上空时把实时图像传回地面站。",
    "explanation": "is able to _____ live images back 要填动词原形，宾语是 live images，back to the ground station 指明传送终点。transmit 由 trans-(穿过) 与 mit(发送) 构成，指把信号跨越距离发送出去。broadcast 意为广播，通常面向公众而非定点地面站；record 意为录制，与 back to 的回传方向不符，故 transmit 最准确。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-commit",
    "translation": "董事会拒绝向该项目投入资金，直到成本估算经过独立审查。",
    "explanation": "refused to _____ funds to the project 要填动词原形，until 从句给出拨款的前提条件。commit 在此由 com-(交付) 与 mit(发送) 构成，字面是“把资源交出去并承担责任”，commit funds 表示投入、拨付资金。spend 意为花费，是事后支出而非事先承诺投入；mention 意为提及，与 funds 的处置无关，故选 commit。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-admit",
    "translation": "诊所不得不承认，它弄丢了数百份病人记录。",
    "explanation": "had to _____ that 要填动词原形，宾语是 that 从句所述的失误，had to 又带有不情愿的意味。admit 由 ad-(纳入) 与 mit(发送) 构成，本义是“放进来”，引申为把事实纳入自己的陈述，即承认。deny 意为否认，与 had to 的让步语气相反；confirm 意为确认，无需被迫，也不能搭配失误语境，故 admit 正确。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-intermittent",
    "translation": "徒步者应料到山脊上手机信号时断时续，会有很长一段完全无信号。",
    "explanation": "expect _____ phone signal 要填形容词修饰 signal，with long stretches of dead air 说明信号不是持续而是断续出现。intermittent 由 inter-(在……之间)、mitt(发送，mittere 的现在词干) 与 -ent(处于……状态的) 构成，指发送一阵停一阵，即间歇的。constant 意为持续的，与 long stretches of dead air 矛盾；strong 意为强的，只描述强度不描述断续，故选 intermittent。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "questionId": "cloze-mit-remit",
    "translation": "承包商每月必须在十天内把发票全额汇入供应商的账户。",
    "explanation": "must _____ the full invoice amount 要填动词原形，to the supplier’s account 指明款项去向，within ten days 给出期限。remit 由 re-(回、往回送) 与 mit(发送) 构成，本义是“送回去、汇出”，remit payment 表示汇付款项。charge 意为收费，方向是向对方索取而非汇出；receive 意为收到，与 to the supplier’s account 的去向相反，故答案是 remit。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "duct",
    "senses": [
      {
        "sense": "引导·带领",
        "gloss": "把人或事引向某个方向",
        "hook": "指挥家挥棒、导游举旗，都是把众人往一处引",
        "words": [
          "conduct",
          "abduct",
          "adduct"
        ]
      },
      {
        "sense": "引走·扣除",
        "gloss": "把一部分从整体中引出去",
        "hook": "工资条上被引走的一栏是 deduct，零散观察被引成规律是 induction",
        "words": [
          "deduct",
          "induction"
        ]
      }
    ],
    "memoryHook": "duct 是一根“引导线”：con- 把众人引到一起叫 conduct，ab- 把人引走叫 abduct，ad- 把肢体引向中线叫 adduct，de- 把钱引走叫 deduct，in- 把观察引成规律叫 induction。",
    "analogies": [
      "与 tract(拉) 对比：duct 引导方向，tract 施加拉力——conduct 带路，attract 拉人，动作质感不同。",
      "与 pel(推) 对比：三根同属 movement-force 家族——duct 引、tract 拉、pel 推，具体方向由前缀决定。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "rootId": "gress",
    "senses": [
      {
        "sense": "向前迈步",
        "gloss": "朝着目标持续前进",
        "hook": "进度条向前走一格就是一步",
        "words": [
          "progress"
        ]
      },
      {
        "sense": "朝别人逼近",
        "gloss": "带着敌意地走近",
        "hook": "一步步逼近的不是问候，而是 aggression",
        "words": [
          "aggression"
        ]
      },
      {
        "sense": "跨过或退回",
        "gloss": "方向前缀决定越过还是倒退",
        "hook": "trans- 越过界线，re- 退回原处，in- 走进入口",
        "words": [
          "transgress",
          "regress",
          "ingress"
        ]
      }
    ],
    "memoryHook": "gress 是“迈出去的那一步”：pro- 向前是 progress，ag- 朝人逼近是 aggression，trans- 跨过是 transgress，re- 往回是 regress，in- 进门是 ingress。",
    "analogies": [
      "与 port(搬运) 对比：gress 用脚走，port 用手搬，同属 movement-force 家族但施力方式不同。",
      "词干对照：grad-/gred- 是现在词干，gress- 是完成分词词干（gressus）；本组 5 词全部落在 gress- 上。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "rootId": "tract",
    "senses": [
      {
        "sense": "拉向自己",
        "gloss": "把注意力或人群拉过来",
        "hook": "磁铁把回形针拉过去",
        "words": [
          "attract"
        ]
      },
      {
        "sense": "拉离实物",
        "gloss": "从具体形象上脱离",
        "hook": "把概念从场景里抽出来才是 abstract",
        "words": [
          "abstract"
        ]
      },
      {
        "sense": "拉拢与拉回",
        "gloss": "聚合成约，或收回原处、拉低评价",
        "hook": "双方条件拉成 contract，失言拉回是 retract，往下拉是 detract",
        "words": [
          "contract",
          "retract",
          "detract"
        ]
      }
    ],
    "memoryHook": "tract 是“一股拉力”：at- 朝你拉是 attract，ab- 拉离实物是 abstract，con- 拉到一起是 contract，re- 拉回来是 retract，de- 往下拉是 detract。",
    "analogies": [
      "与 spect(看) 对比：spect 是视觉动作，tract 是力学动作——prospect 向前看，contract 拉到一起。",
      "tract 全部落在完成分词词干 tractus（trahere 的分词）上；与 pel 家族一样，前缀决定方向。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "rootId": "pel",
    "senses": [
      {
        "sense": "向外推出",
        "gloss": "把人或物逐出原处",
        "hook": "校门、国境线、排气阀都是出口",
        "words": [
          "expel"
        ]
      },
      {
        "sense": "向前推进",
        "gloss": "提供持续的前进动力",
        "hook": "船尾发动机一直往前推水",
        "words": [
          "propel"
        ]
      },
      {
        "sense": "强推与推回",
        "gloss": "逼人就范，或把逼近者挡回去",
        "hook": "证据逼你承认是 compel，荷叶弹回雨滴是 repel",
        "words": [
          "compel",
          "repel"
        ]
      },
      {
        "sense": "推一下",
        "gloss": "内心受到的一次短促推动",
        "hook": "心里被推一下就下单的那一下是 impulse",
        "words": [
          "impulse"
        ]
      }
    ],
    "memoryHook": "pel 就是“推”这一个动作：com- 用力推是 compel，ex- 往外推是 expel，pro- 往前推是 propel，re- 往回推是 repel，im- 推进心里的一下是 impulse。",
    "analogies": [
      "与 duct(引导) 对比：duct 把人“带”到目标，pel 把人“逼”到目标——conduct 带队，compel 逼迫。",
      "词干对照：pel- 是现在词干，puls- 是完成分词词干（pulsus），词素 lemma 均为 pellere；compel 用 pel-，impulse 用 puls-。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  },
  {
    "rootId": "mit",
    "senses": [
      {
        "sense": "发送·传输",
        "gloss": "把信号或款项跨越距离送出去",
        "hook": "卫星发图、每月汇款",
        "words": [
          "transmit",
          "remit"
        ]
      },
      {
        "sense": "交付·托付",
        "gloss": "把资源或人交到某处并承担责任",
        "hook": "把资金交出去是 commit，把人放进来是 admit",
        "words": [
          "commit",
          "admit"
        ]
      },
      {
        "sense": "断续发送",
        "gloss": "送一阵、停一阵",
        "hook": "山脊上时有时无的手机信号",
        "words": [
          "intermittent"
        ]
      }
    ],
    "memoryHook": "mit 是“放出去”：trans- 穿过去是 transmit，com- 交出去是 commit，ad- 放进来是 admit，re- 汇出去是 remit，inter- 送一阵停一阵是 intermittent。",
    "analogies": [
      "同形异义红线：本根 mittere 发送（transmit/commit），mit(μίτος 丝线) 属另一根 mit-thread（mitosis/mitochondrion），两族不可混收。",
      "词干对照：mit-/mitt- 是现在词干，miss- 是完成分词词干（mission/missile 类）；本组 5 词全部用现在词干。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-07.draft.ts（group-07）"
      ]
    }
  }
];
