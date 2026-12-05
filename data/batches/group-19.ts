/**
 * 组批次 group-19（自动生成：assemble-batch@round6-D15 · 2026-12-01T00:00:00Z）——禁止手改。
 * 词条 25 · 题目 80 · 语境解析 25 · 根记忆 5；草稿 → 证据 → 模板 → 闸门 → 签署后落盘。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

export const WORDS: WordCard[] =
  [
  {
    "id": "diploma",
    "surface": "diploma",
    "ipa": {
      "uk": "/dɪˈpləʊmə/",
      "us": "/dɪˈploʊmə/"
    },
    "pos": "n",
    "rootIds": [
      "dipl"
    ],
    "cefr": "A2",
    "frequencyRank": 3000,
    "difficulty": 1,
    "gloss": "文凭，毕业证书",
    "decomposition": [
      {
        "form": "dipl",
        "lemma": "διπλόος / δίπλωμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "双倍·对折"
      },
      {
        "form": "oma",
        "lemma": "-ωμα（折好的文书）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "折叠成的文书"
      }
    ],
    "morphemeGloss": "dipl-(διπλόος 双倍、对折) + -oma(-ωμα 折成的文书)：对折起来并盖章的一张授权纸 → 文凭、毕业证书",
    "mnemonic": "古希腊官府的介绍信要先对折、再用火漆封口，dipl(对折) 的那张纸就是 diploma；今天校长递到你手里的那张纸，正是两千年前那封对折的信",
    "examples": [
      {
        "en": "She framed her diploma and hung it above the kitchen door.",
        "zh": "她把文凭装裱起来，挂在厨房门上方。"
      }
    ],
    "collocations": [
      "earn a diploma",
      "a high-school diploma",
      "hold a diploma in nursing"
    ],
    "synonyms": [
      "degree certificate",
      "graduation certificate",
      "academic credential"
    ],
    "cognates": [
      "diplomacy",
      "diplomatic",
      "diploid",
      "diplopia"
    ],
    "irregularities": [
      "root-teaching-required：diploma 是 dipl 根 A2 入口——把“文凭”讲成“对折起来的一张授权纸”，学生第一次看到 dipl 不是随机字母组合，而是一张被对折的 δίπλωμα；由此再进 diplomacy(持折纸办国事)、diploid(对折成双)、diplopia(看出双份) 就有同一抓手。",
      "词义引申：diploma 原指古希腊官府对折后盖章的特许文书(拉丁语 diplōma 即“对折的纸”)，近代收窄为学校颁发的学历证书；“对折的纸”这一本义贯穿全程。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diploma'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{PIE word|en|dwóh₁}}\nFrom {{bor|en|la|diplōma}}, from {{der|en|grc|δίπλωμα||folded paper, license}}, from {{m|grc|διπλόω||to double, fold over}}, from {{m|grc|διπλόος||double}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/diploma",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diplomacy",
    "surface": "diplomacy",
    "ipa": {
      "uk": "/dɪˈpləʊməsi/",
      "us": "/dɪˈploʊməsi/"
    },
    "pos": "n",
    "rootIds": [
      "dipl"
    ],
    "cefr": "B2",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "外交；外交手腕",
    "decomposition": [
      {
        "form": "dipl",
        "lemma": "διπλόος / δίπλωμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "双倍·对折"
      },
      {
        "form": "omacy",
        "lemma": "-omacy（政务·文书往来）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "文书往来·政务"
      }
    ],
    "morphemeGloss": "dipl-(对折的授权国书) + -omacy(政务)：拿着对折的国书去办国与国的事 → 外交；引申为圆滑周到的办事方式 → 外交手腕",
    "mnemonic": "大使拎着皮箱走进对方首都，箱底躺着一封对折、盖火漆的国书——diplomacy 就是这封 dipl(对折) 国书换来的一整套周旋功夫",
    "examples": [
      {
        "en": "Smart diplomacy kept the border dispute from turning into a trade war.",
        "zh": "高明的外交手腕使边境争端没有演变成贸易战。"
      }
    ],
    "collocations": [
      "shuttle diplomacy",
      "a career in diplomacy",
      "quiet diplomacy"
    ],
    "synonyms": [
      "foreign relations",
      "statecraft",
      "diplomatic skill"
    ],
    "cognates": [
      "diploma",
      "diplomatic",
      "diploid",
      "diplopia"
    ],
    "irregularities": [
      "root-teaching-required：diplomacy 是 dipl 根 B2 锚点——dipl(对折国书) + -omacy(政务) 把“外交”还原成“持对折国书办国事”，学生由此把 diploma(那张纸) 与 diplomacy(那套事) 连成一条线，再进 diplomatic 就水到渠成；两个义项(国与国的交往 / 个人的圆滑) 都来自“把硬邦邦的立场折一折再递出去”。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diplomacy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|diplomatie}}, a {{back-formation|fr|diplomatique|nocap=1|nocat=1}}, ultimately from {{der|en|la|diploma||a letter of recommendation or authority}}; see {{m|en|diploma}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/diplomacy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diplomatic",
    "surface": "diplomatic",
    "ipa": {
      "uk": "/ˌdɪpləˈmætɪk/",
      "us": "/ˌdɪpləˈmætɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "dipl"
    ],
    "cefr": "B2",
    "frequencyRank": 5000,
    "difficulty": 1,
    "gloss": "外交的；（说话）圆滑得体的",
    "decomposition": [
      {
        "form": "dipl",
        "lemma": "διπλόος / δίπλωμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "双倍·对折"
      },
      {
        "form": "omat",
        "lemma": "-οματ-（国书·外交职务）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "国书·外交职务"
      },
      {
        "form": "ic",
        "lemma": "-ic（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的·形容词"
      }
    ],
    "morphemeGloss": "dipl-(国书) + -omat(-οματ- 外交职务与制度) + -ic(与…有关的)：属于外交那一行的 → 外交的；在外交场合说出口的话 → 圆滑得体的",
    "mnemonic": "谈判僵住时，那位外交官把“你们错了”咽回去，换成“贵方的考虑很有启发”——这句话 diplomatic(圆滑) 得像给国书套了层绒布",
    "examples": [
      {
        "en": "Her diplomatic reply avoided naming either government directly.",
        "zh": "她那番圆滑得体的回答避免了直接点名任何一方政府。"
      }
    ],
    "collocations": [
      "diplomatic relations",
      "a diplomatic solution",
      "a diplomatic way of saying"
    ],
    "synonyms": [
      "tactful",
      "suave",
      "of foreign affairs"
    ],
    "cognates": [
      "diploma",
      "diplomacy",
      "diploid",
      "diplopia"
    ],
    "irregularities": [
      "root-teaching-required：diplomatic 是 dipl 根 B2 锚点——dipl(国书) + -omat(外交职务) + -ic(与…有关的) 讲成“跟那张对折国书同一行的”，学生由此同时接住“外交的”(diplomatic immunity 外交豁免) 与“会说话的”(a diplomatic answer) 两个义项，二者共用同一个“把话折一折再说出口”的动作。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diplomatic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{bor|en|fr|diplomatique}} and its etymon {{bor|en|la-new|diplōmaticus}}.<ref>{{R:OED Online|pos=''adj.'' and ''n.''|noformat=1|id=7747771233}}</ref><ref>{{R:Online Etymology Dictionary|pos=adj}}</ref> {{surf|en|diplomat|-ic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/diplomatic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diploid",
    "surface": "diploid",
    "ipa": {
      "uk": "/ˈdɪˌplɔɪd/",
      "us": "/ˈdɪploiːʔ/"
    },
    "pos": "adj",
    "rootIds": [
      "dipl"
    ],
    "cefr": "C2",
    "frequencyRank": 45000,
    "difficulty": 3,
    "gloss": "二倍体的（染色体成对的）",
    "decomposition": [
      {
        "form": "dipl",
        "lemma": "διπλόος / δίπλωμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "双倍·对折"
      },
      {
        "form": "oid",
        "lemma": "-οειδής（具有…形状的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "具有…性质的"
      }
    ],
    "morphemeGloss": "dipl-(διπλόος 双倍) + -oid(εἶδος 形状、具有…性质的)：染色体两两成对的 → 二倍体的；体细胞通常携带两套染色体，即 diploid",
    "mnemonic": "生物课上老师把两套染色体摆成并排的两列——dipl(双) 让每条染色体都找到自己的孪生兄弟，这样数出两套的细胞，就是 diploid",
    "examples": [
      {
        "en": "Human body cells are diploid, carrying two complete sets of chromosomes.",
        "zh": "人体体细胞是二倍体，携带两整套染色体。"
      }
    ],
    "collocations": [
      "diploid cells",
      "a diploid organism",
      "the diploid chromosome number"
    ],
    "synonyms": [
      "having paired chromosomes",
      "2n"
    ],
    "antonyms": [
      "haploid"
    ],
    "cognates": [
      "diploma",
      "diplomacy",
      "diplomatic",
      "diplopia"
    ],
    "irregularities": [
      "构词注记：diploid = diplo-(διπλόος 双倍) + -oid(εἶδος 形状)，字面“具有双倍配对形状的”；与 haploid(单倍体) 成对，教学时用 dipl(双) / haplo(单) 对照，一次记住两个生物学高频词。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diploid'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{af|en|diplo-|-oid}}. {{surf|en|di-|-ploid}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/diploid",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diplopia",
    "surface": "diplopia",
    "ipa": {
      "uk": "/dɪpˈləʊpiə/",
      "us": "/dɪpˈləʊpiə/"
    },
    "pos": "n",
    "rootIds": [
      "dipl"
    ],
    "cefr": "C1",
    "frequencyRank": 38000,
    "difficulty": 2,
    "gloss": "复视（把一个物体看成两个的视觉症状）",
    "decomposition": [
      {
        "form": "dipl",
        "lemma": "διπλόος / δίπλωμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "双倍·对折"
      },
      {
        "form": "opia",
        "lemma": "-ωπία（视力状态）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "视力·视觉状态"
      }
    ],
    "morphemeGloss": "dipl-(双份) + -opia(-ωπία 视力状态)：一只眼看出双份的视力状态 → 复视；配镜与神经科问诊时常作为主诉",
    "mnemonic": "醒来发誓桌上明明只有一个杯子，可它旁边偏偏多出一个半透明的孪生——dipl(双份) 混进了眼睛，那个多出来的杯子就是 diplopia",
    "examples": [
      {
        "en": "After the fall, she reported diplopia and was sent for a scan.",
        "zh": "摔倒之后，她说自己看东西重影，随即被送去扫描检查。"
      }
    ],
    "collocations": [
      "binocular diplopia",
      "episodic diplopia",
      "diplopia after the head injury"
    ],
    "synonyms": [
      "double vision",
      "seeing double"
    ],
    "cognates": [
      "diploma",
      "diplomacy",
      "diplomatic",
      "diploid"
    ],
    "irregularities": [
      "医学后缀：-opia(ὄψ 视力) 与 myopia(近视)、hyperopia(远视) 同尾；dipl- + -opia 字面“双份视力”，即同一个物体被看成两个。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diplopia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|diplo-|-opia|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/diplopia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "phrenic",
    "surface": "phrenic",
    "ipa": {
      "uk": "/ˈfɹɛnɪk/",
      "us": "/ˈfɹɛnɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "phren"
    ],
    "cefr": "C2",
    "frequencyRank": 50000,
    "difficulty": 3,
    "gloss": "膈的（与膈或膈神经有关的）",
    "decomposition": [
      {
        "form": "phren",
        "lemma": "φρήν",
        "type": "root",
        "lang": "greek",
        "coreImage": "心·心智"
      },
      {
        "form": "ic",
        "lemma": "-ic（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的·形容词"
      }
    ],
    "morphemeGloss": "phren-(φρήν，古希腊人视为心与魂所在的膈) + -ic(与…有关的)：与膈有关的 → 膈的；医学语境中 phrenic nerve 即支配膈肌的膈神经",
    "mnemonic": "解剖课上老师指着锁骨下方那根一路下行、牵动呼吸的神经说“它叫 phrenic”——古希腊人以为 φρήν 是心魂所在，这根神经正好从“心”的位置路过",
    "examples": [
      {
        "en": "The surgeon mapped the phrenic nerve before closing the incision.",
        "zh": "外科医生在缝合切口前先辨清了膈神经的走向。"
      }
    ],
    "collocations": [
      "the phrenic nerve",
      "phrenic nerve injury",
      "bilateral phrenic stimulation"
    ],
    "synonyms": [
      "of the diaphragm",
      "diaphragmatic"
    ],
    "cognates": [
      "phrenology",
      "phrenitis",
      "schizophrenia",
      "schizophrenic"
    ],
    "irregularities": [
      "词义分层：φρήν 在古希腊既指“膈”又指“心·心智”，phrenic 的现代医学义收窄为“膈的”(phrenic nerve 膈神经)，心智义只在 phrenology 等派生词里残留；教学时把“位置(膈)”与“功能(心智)”分成两条线。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phrenic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{lbor|en|la-new|phrēnicus}}, from {{m|la|phrēn|t=diaphragm|ng=; from {{der|en|grc|φρήν}}}} + {{der|en|la|-icus}}.<ref>{{R:OED Online|pos=''adj.'' and ''n.''|noformat=1|id=1044411826}}</ref> {{surf|en|phren|-ic}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/phrenic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "phrenology",
    "surface": "phrenology",
    "ipa": {
      "uk": "/frənˈɑlədʒi/",
      "us": "/frənˈɑlədʒi/"
    },
    "pos": "n",
    "rootIds": [
      "phren"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "颅相学（凭头骨凸起推断性格的伪科学）",
    "decomposition": [
      {
        "form": "phren",
        "lemma": "φρήν",
        "type": "root",
        "lang": "greek",
        "coreImage": "心·心智"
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
        "lemma": "-λογία（学科）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "学科·论述"
      }
    ],
    "morphemeGloss": "phren-(φρήν 心智) + -o-(连接) + -logy(学科)：研究“心智住在头骨哪里”的学问 → 颅相学；19 世纪盛行，如今已被判定为伪科学",
    "mnemonic": "19 世纪的诊所里，医生张开手掌在你头骨上摸来摸去，说“这块凸起说明你诚实”——把 phren(心智) 摸在头骨上的那门学问，就是 phrenology",
    "examples": [
      {
        "en": "Phrenology was once taught in universities as a serious science.",
        "zh": "颅相学一度被当作严肃科学在大学里讲授。"
      }
    ],
    "collocations": [
      "the claims of phrenology",
      "a phrenology chart",
      "the history of phrenology"
    ],
    "synonyms": [
      "the study of skull bumps (discredited)",
      "craniometry (related)"
    ],
    "cognates": [
      "phrenic",
      "phrenitis",
      "schizophrenia",
      "schizophrenic"
    ],
    "irregularities": [
      "学科后缀：-o-logy 与 biology / psychology 同模板；phrenology 现为贬义词，教学须点明它是被证伪的伪科学，不与 phrenic(仍在使用的解剖学术语) 混为一谈。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phrenology'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|phreno-|-logy|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/phrenology",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "phrenitis",
    "surface": "phrenitis",
    "ipa": {
      "uk": "/fɹəˈnʌɪtɪs/",
      "us": "/fɹəˈnaɪtəs/"
    },
    "pos": "n",
    "rootIds": [
      "phren"
    ],
    "cefr": "C2",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "脑炎（心智所在之处的炎症）；古义指疯狂",
    "decomposition": [
      {
        "form": "phren",
        "lemma": "φρήν",
        "type": "root",
        "lang": "greek",
        "coreImage": "心·心智"
      },
      {
        "form": "itis",
        "lemma": "-itis（炎症）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "炎症·病症"
      }
    ],
    "morphemeGloss": "phren-(φρήν 心·心智，古人以此指脑) + -itis(炎症)：心智所在之处发炎 → 脑炎；古代也指由脑炎引起的疯狂状态",
    "mnemonic": "病房记录上写着 phrenitis：φρήν(心脑) 上了火，-itis(发炎)——高烧的人满口胡话，古人便说他的“心”烧起来了",
    "examples": [
      {
        "en": "Untreated infection can progress to phrenitis with confusion and seizures.",
        "zh": "未经治疗的感染可发展为脑炎，出现意识混乱与抽搐。"
      }
    ],
    "collocations": [
      "acute phrenitis",
      "a case of phrenitis",
      "phrenitis with high fever"
    ],
    "synonyms": [
      "encephalitis",
      "inflammation of the brain"
    ],
    "cognates": [
      "phrenic",
      "phrenology",
      "schizophrenia",
      "schizophrenic"
    ],
    "irregularities": [
      "医学后缀：-itis 是希腊语“炎症”通用尾，与 tonsillitis(扁桃体炎)、arthritis(关节炎) 同尾；现代英语多用 encephalitis，phrenitis 属古典医籍用语，词源引文待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phrenitis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{uder|en|la|phrenītis}}, from {{uder|en|grc|φρενῖτις}}, from {{m|grc|φρήν||mind}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/phrenitis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "schizophrenia",
    "surface": "schizophrenia",
    "ipa": {
      "uk": "/skɪtsə(ʊ)ˈfɹiːniə/",
      "us": "/ˌskɪtsəˈfɹiniə/"
    },
    "pos": "n",
    "rootIds": [
      "phren"
    ],
    "cefr": "C1",
    "frequencyRank": 6000,
    "difficulty": 1,
    "gloss": "精神分裂症",
    "decomposition": [
      {
        "form": "schizo",
        "lemma": "σχίζω（分裂）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "分裂·劈开"
      },
      {
        "form": "phren",
        "lemma": "φρήν",
        "type": "root",
        "lang": "greek",
        "coreImage": "心·心智"
      },
      {
        "form": "ia",
        "lemma": "-ια（状态·病症名词）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "病症状态名词"
      }
    ],
    "morphemeGloss": "schizo-(σχίζω 劈开) + phren-(φρήν 心·心智) + -ia(病症状态)：心智被劈开来的状态 → 精神分裂症；患者常出现思维与现实脱节",
    "mnemonic": "Bleuler 造这个词时想的不是“多重人格”，而是 schizo(劈开) 的 φρήν——一个人的思维与现实被劈成两半，各说各话",
    "examples": [
      {
        "en": "The documentary followed a musician living with schizophrenia for a decade.",
        "zh": "这部纪录片跟拍了一位与精神分裂症共处十年的音乐人。"
      }
    ],
    "collocations": [
      "a diagnosis of schizophrenia",
      "schizophrenia spectrum disorders",
      "treatment for schizophrenia"
    ],
    "synonyms": [
      "dementia praecox (historical)",
      "the split-mind condition"
    ],
    "cognates": [
      "phrenic",
      "phrenology",
      "phrenitis",
      "schizophrenic"
    ],
    "irregularities": [
      "常见误读：schizophrenia 字面“分裂的心智”，但不等于“多重人格”(dissociative identity disorder)；教学须点破，落点在 -phren- 即本根 φρήν 心·心智。",
      "造词史：1911 年由瑞士精神科医生 Eugen Bleuler 据德语 Schizophrenie 造出，σχίζω(劈开) + φρήν(心智)。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'schizophrenia'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{root|en|ine-pro|*skey-}}\n{{root|en|ine-pro|*skeyd-|*gʷʰren-}}\nFrom {{der|en|de|Schizophrenie}} (coined by {{w|Eugen Bleuler}}), from {{der|en|grc|-}} {{af|grc|σχίζω|t1=to split|φρήν|t2=mind, heart, diaphragm|lang3=en|-ia|nocat=1}}. A combination of {{af|en|schizo-|-phrenia}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/schizophrenia",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "schizophrenic",
    "surface": "schizophrenic",
    "ipa": {
      "uk": "/ˌskɪtsəˈfɹɛnɪk/",
      "us": "/ˌskɪtsəˈfɹɛnɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "phren"
    ],
    "cefr": "C1",
    "frequencyRank": 9000,
    "difficulty": 2,
    "gloss": "患精神分裂症的；精神分裂症患者的",
    "decomposition": [
      {
        "form": "schizo",
        "lemma": "σχίζω（分裂）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "分裂·劈开"
      },
      {
        "form": "phren",
        "lemma": "φρήν",
        "type": "root",
        "lang": "greek",
        "coreImage": "心·心智"
      },
      {
        "form": "ic",
        "lemma": "-ic（与…有关的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "与…有关的·形容词"
      }
    ],
    "morphemeGloss": "schizo-(分裂) + phren-(φρήν 心智) + -ic(与…有关的)：与精神分裂症有关的 → 患精神分裂症的；也可作名词指患者本人",
    "mnemonic": "诊断书最后一行落笔的词是 schizophrenic——schizo(劈开) 的 phren(心智) 再扣上 -ic(…的)，一个词把“这种病”和“得这种病的人”都盖住了",
    "examples": [
      {
        "en": "The ward’s language guide asks staff to write “person with schizophrenia” rather than “schizophrenic person”.",
        "zh": "病房的语言规范要求医护人员写“精神分裂症患者”，而不是“精神分裂的人”。"
      }
    ],
    "collocations": [
      "a schizophrenic patient",
      "schizophrenic symptoms",
      "diagnosed as schizophrenic"
    ],
    "synonyms": [
      "of schizophrenia",
      "schizoaffective (related)"
    ],
    "cognates": [
      "phrenic",
      "phrenology",
      "phrenitis",
      "schizophrenia"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：本词由 Claude 依 originForm φρήν 补，词源引文与 IPA 已在证据缓存中，语义分层为 ai-draft。",
      "语用警示：schizophrenic 被用来形容一个人“自相矛盾、反复无常”(如 You’re being schizophrenic) 已属冒犯性误用；教学须区分医学义与流行误用，倡导 person-first 表达。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'schizophrenic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|schizophrenia|-ic|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/schizophrenic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sophism",
    "surface": "sophism",
    "ipa": {
      "uk": "/ˈsɔfɪzəm/",
      "us": "/ˈsɔfɪzəm/"
    },
    "pos": "n",
    "rootIds": [
      "soph"
    ],
    "cefr": "C1",
    "frequencyRank": 28000,
    "difficulty": 2,
    "gloss": "诡辩；似是而非的论点",
    "decomposition": [
      {
        "form": "soph",
        "lemma": "σοφός / σοφία / σόφισμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "智慧·巧智"
      },
      {
        "form": "ism",
        "lemma": "-ism（一套说法）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "学说·做法·名词"
      }
    ],
    "morphemeGloss": "soph-(σοφός 聪明、巧智) + -ism(一套说法或做法)：把聪明劲全用在嘴上的那套说法 → 诡辩；听起来正确、实则偷换前提的论点",
    "mnemonic": "辩论赛上有人用“没有证据就等于没有发生”把对方噎住，全场先愣住后鼓掌——那句机灵却偷换前提的话，就是 sophism",
    "examples": [
      {
        "en": "The ad’s claim that the product is “natural” is a familiar sophism.",
        "zh": "那则广告宣称产品“纯天然”，是一句常见的诡辩。"
      }
    ],
    "collocations": [
      "a clever sophism",
      "expose a sophism",
      "the sophism of the salesman"
    ],
    "synonyms": [
      "fallacy",
      "specious argument",
      "quibble"
    ],
    "cognates": [
      "sophistry",
      "sophist",
      "sophisticate",
      "sophomore"
    ],
    "irregularities": [
      "词性提示：sophism 是可数名词，指“一条”诡辩；表示“诡辩这种做法”的不可数义多由 sophistry 承担，教学时两词成对区分。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sophism'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology 1===\nFrom {{inh|en|enm|sophim}}, from {{der|en|fro|soffime}}, {{m|fro|sofime}}, {{m|fro|sofisme}}, {{m|fro|sophisme}}, from {{der|en|la|sophisma||fallacy, sophism}}, from {{der|en|grc|σόφῐσμᾰ}}, from {{m|grc|σοφίζω}} + {{m|grc|-μα}}.\n\n====Noun====\n{{en-noun|~}}\n\n# {{lb|en|uncountable|historical}} The [[school]] of the [[sophist]]s in [[antiquity]]; their [[belief]]s and [[method]] of [[teach|teaching]] [[philosophy]] and [[rhetoric]].\n#: {{syn|en|sophistic}}\n#* {{quote-book|en|year=1958|author=Sophie Trenkner|title=The Greek Novella in the Classical Period|page=15|pageurl=https://books.google.co.uk/books?id=RIxxBAAAQBAJ&pg=PA15|text=Within the framework of democracy a new ideology, born of '''sophism''', took root and proclaimed the rights of the individual in all spheres, political as well as moral.}}\n#* {{quote-book|en|year=2003|author=w:Murray Leaf|editor=Alfonso Morales|chapter=Ethnography and Pragmatism|title=Renascent Pragmatism: Studies in Law and Social Science|isbn=9780754621805|page=92|pageurl=https://books.google.co.uk/books?id=fzUrDwAAQBAJ&pg=PA92|text=Empiricism has its roots in Greek and Roman '''sophism''' and skepticism, and continues through Kant and American pragmatism.}}\n#* {{quote-book|en|year=2009|author=Richard M. Berthold|title=Dare to Struggle: The History and Society of Greece|isbn=9781440163951|page=75|pageurl=https://books.google.co.uk/books?id=F7mKgKSNE44C&pg=PA75|text=Sophistic teachers did not, in general, consciously aim at corrupting the young or turning them against their parents, but the radical skepticism and moral relativism of later '''sophism''' indirectly achieved something like this.}}\n# {{lb|en|countable}} A [[flaw]]ed [[argument]], [[superficial]]ly correct in its reasoning, usually designed to [[deceive]].\n#: {{syn|en|sophistry|quibbling|pilpul|pilpulism}}\n#* {{RQ:Landon Romance|page=232|volume=I|passage=The hope of improvement is a quality at once so strong and so excellent in the human mind, that I, for one, disapprove of any '''sophism'''—or, if you will, argument—that tends to repress it.}}\n# {{lb|en|countable}} An [[intentional]] [[fallacy]].\n# {{lb|en|uncountable}} Sophistic, fallacious reasoning or argumentation.\n#: {{syn|en|sophistry|quibbling|pilpul|pilpulism}}\n#* '''1779''', {{w|David Hume}}, [[S:Dialogues Concerning Natural Religion/Part 2|Dialogues Concerning Natural Religion]]:\n#*: What! No demonstration of the Being of God! No abstract arguments! No proofs a priori! Are these, which have hitherto been so much insisted on by philosophers, all fallacy, all '''sophism'''? Can we reach no further in this subject than experience and probability?\n#* 30 Oct '''1980''', {{w|H. Dieter Zeh}}, letter to {{w|John Archibald Wheeler}}.\n#*: I expect that the {{w|Copenhagen interpretation}} will some time be called the greatest '''sophism''' in the history of science, but I would consider it a terrible injustice if—when some day a solution should be found—some people claim that ‘this is of course what [[w:Niels Bohr|Bohr]] always meant’, only because he was sufficiently vague.\n\n=====Related terms=====\n* {{l|en|sophist}}\n* {{l|en|sophistic}}\n* {{l|en|sophisticate}}\n* {{l|en|sophisticated}}\n* {{l|en|sophistry}}\n\n=====Translations=====\n{{trans-top|method of teaching}}\n* Catalan: {{t|ca|sofisma|m}}\n* Finnish: {{t|fi|sofistiikka}}\n* French: {{t+|fr|sophisme|m}}\n* Portuguese: {{t+|pt|sofisma|f}}\n* Romanian: {{t+|ro|sofistică|f}}\n* Sicilian: {{t|scn|sufìstica|f}}\n{{trans-bottom}}\n\n{{trans-top|flawed argument superficially correct in its reasoning, usually designed to deceive}}\n* Arabic: {{t|ar|سَفْسَطَة|f}}, {{t+|ar|مُغَالَطَة|f}}.\n* Armenian: {{t+|hy|սոփեստաբանություն}}\n* Catalan: {{t|ca|sofisma|m}}\n* Chinese:\n*: Mandarin: {{t+|cmn|詭辯|tr=guǐbiàn}}\n* Czech: {{t|cs|sofisma|n}}\n* Dutch: {{t+|nl|sofisme|n}}, {{t+|nl|drogreden|f|m}}\n* Finnish: {{t|fi|sofismi}}\n* French: {{t+|fr|sophisme|m}}\n* German: {{t+|de|Sophismus|m}}\n* Greek: {{t+|el|σόφισμα|n}}, {{t+|el|σοφιστεία|f}}\n*: Ancient Greek: {{t|grc|σόφισμα|n}}\n* Italian: {{t+|it|sofisma|m}}\n* Japanese: {{t+|ja|詭弁|tr=きべん, kiben}}\n* Macedonian: {{t|mk|софизам|m}}\n* Malayalam: {{t+|ml|കുതർക്കം}}, {{t|ml|കള്ളന്യായം}}\n* Polish: {{t|pl|sofizmat|m}}, {{t+|pl|sofizm|m}} {{qualifier|historical}}\n* Portuguese: {{t+|pt|sofisma|m}}\n* Romanian: {{t+|ro|sofism|n}}\n* Russian: {{t+|ru|софи́зм|m}}\n* Sicilian: {{t|scn|fìsima|m|f}}\n* Spanish: {{t+|es|sofisma|m}}, {{t|es|sofismo|m}}\n* Ukrainian: {{t|uk|софі́зм|m}}\n{{trans-bottom}}\n\n=====See also=====\n* {{l|en|half-truth}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/sophism",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sophistry",
    "surface": "sophistry",
    "ipa": {
      "uk": "/ˈsɒ.fɪ.stɹi/",
      "us": "/ˈsɑ.fɪ.stɹi/"
    },
    "pos": "n",
    "rootIds": [
      "soph"
    ],
    "cefr": "C1",
    "frequencyRank": 25000,
    "difficulty": 2,
    "gloss": "诡辩术；花言巧语的论证",
    "decomposition": [
      {
        "form": "soph",
        "lemma": "σοφός / σοφία / σόφισμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "智慧·巧智"
      },
      {
        "form": "istry",
        "lemma": "-istry（行为·技艺）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "技艺·做法名词"
      }
    ],
    "morphemeGloss": "soph-(σοφός 巧智) + -istry(一套技艺)：把巧智当手艺来施展 → 诡辩术；一整篇滴水不漏却站不住脚的花言巧语",
    "mnemonic": "律师把黑说成白、把白说成灰，整整二十分钟滴水不漏——那种把 soph(巧智) 当吃饭手艺使的本事，就是 sophistry",
    "examples": [
      {
        "en": "No amount of sophistry can hide the fact that emissions rose again.",
        "zh": "再多的诡辩也掩盖不了排放量再度上升的事实。"
      }
    ],
    "collocations": [
      "verbal sophistry",
      "a piece of sophistry",
      "cut through the sophistry"
    ],
    "synonyms": [
      "specious reasoning",
      "quibbling",
      "fallacious argumentation"
    ],
    "cognates": [
      "sophism",
      "sophist",
      "sophisticate",
      "sophomore"
    ],
    "irregularities": [
      "抽象名词：sophistry 既可数(一篇论证)也可不可数(诡辩这门做法)，比 sophism(一条诡辩) 更偏“方法、技艺”层面；词形 = sophist + -ry。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sophistry'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{inh|en|enm|safistre}}, {{m|enm|soffistre}}, {{m|enm|sofystry}}, {{m|enm|sophestrie}}, {{m|enm|sophestry}}, {{m|enm|sophestrye}}, {{m|enm|sophistre}}, {{m|enm|sophistri}}, {{m|enm|sophistrie}}, {{m|enm|sophistry}}, {{m|enm|sophistrye}}, {{m|enm|sophystrye}}, from {{der|en|fro|sofisterie}}, {{m|fro|sophistrie}} and {{der|en|la-med|sophistria}}, Anglo-{{der|en|la|sophestria}}, from {{der|en|la|sophista}}, from {{der|en|grc|σοφιστής||wise man}}, from {{m|grc|σοφίζω||to be wise}}, from {{m|grc|σοφός||wise}}, equivalent to {{af|en|sophist|-ry}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sophistry",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sophist",
    "surface": "sophist",
    "ipa": {
      "uk": "/ˈsɒfɪst/",
      "us": "/ˈsoʊfɪst/"
    },
    "pos": "n",
    "rootIds": [
      "soph"
    ],
    "cefr": "C2",
    "frequencyRank": 40000,
    "difficulty": 3,
    "gloss": "诡辩家；（古希腊）智者学派教师",
    "decomposition": [
      {
        "form": "soph",
        "lemma": "σοφός / σοφία / σόφισμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "智慧·巧智"
      },
      {
        "form": "ist",
        "lemma": "-ist（以…为业的人）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "…的人·名词"
      }
    ],
    "morphemeGloss": "soph-(智慧、巧智) + -ist(以…为业的人)：自称有智慧、以此授课谋生的人 → 智者学派教师；后世指用巧智诡辩的人 → 诡辩家",
    "mnemonic": "古希腊集市上有人支起摊子收费教“怎么把话说到赢”——靠 soph(巧智) 收学费的那位先生，就是 sophist",
    "examples": [
      {
        "en": "Plato distrusted the sophist, who taught persuasion rather than truth.",
        "zh": "柏拉图不信任智者派教师，因为他们教的是说服术而非真理。"
      }
    ],
    "collocations": [
      "a Greek sophist",
      "the sophists of Athens",
      "dismissed as a sophist"
    ],
    "synonyms": [
      "casuist",
      "quibbler",
      "rhetorician"
    ],
    "cognates": [
      "sophism",
      "sophistry",
      "sophisticate",
      "sophomore"
    ],
    "irregularities": [
      "褒贬翻转：sophist 在古希腊原指“有智慧的教师”(σοφιστής)，经苏格拉底、柏拉图的批评后逐渐带上“收钱卖嘴、诡辩”的贬义，现代英语几乎只用贬义；教学时把这段词义反转本身当故事讲。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sophist'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{lbor|en|la|sophista}} and {{m|la|sophistes}}, borrowed from {{der|en|grc|σοφιστής|t=wise one}}, from {{m|grc|σοφίζομαι|t=to become wise}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sophist",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sophisticate",
    "surface": "sophisticate",
    "ipa": {
      "uk": "/səˈfɪstɪkeɪt/",
      "us": "/səˈfɪstɪkeɪt/"
    },
    "pos": "v",
    "rootIds": [
      "soph"
    ],
    "cefr": "C2",
    "frequencyRank": 55000,
    "difficulty": 3,
    "gloss": "掺假，动手脚；使（装置）复杂精密",
    "decomposition": [
      {
        "form": "soph",
        "lemma": "σοφός / σοφία / σόφισμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "智慧·巧智"
      },
      {
        "form": "istic",
        "lemma": "-isticus（用巧智处理的）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "以巧智处理·掺杂"
      },
      {
        "form": "ate",
        "lemma": "-āre（动词）",
        "type": "suffix",
        "lang": "latin",
        "coreImage": "动词化"
      }
    ],
    "morphemeGloss": "soph-(巧智、造假的心眼) + -istic(用巧智处理过的) + -ate(动词)：动了手脚把东西弄“做过手脚” → 掺假、弄虚作假；技术语境指往复杂精密方向改造 → 使复杂精密",
    "mnemonic": "酒商往桶里兑了水，还在标签上写“陈酿”——他用一点 soph(心眼) 对这桶酒动过手脚，这个动作就叫 sophisticate",
    "examples": [
      {
        "en": "The workshop was shut down for trying to sophisticate the fuel with cheap solvents.",
        "zh": "那家作坊因试图用廉价溶剂往燃油里掺假而被查封。"
      }
    ],
    "collocations": [
      "sophisticate the fuel",
      "sophisticate a chemical sample",
      "attempts to sophisticate the records"
    ],
    "synonyms": [
      "adulterate",
      "doctor",
      "tamper with"
    ],
    "antonyms": [
      "purify",
      "refine"
    ],
    "cognates": [
      "sophism",
      "sophistry",
      "sophist",
      "sophomore"
    ],
    "irregularities": [
      "词性难点：sophisticate 作动词在现代英语中极罕见，高频的是形容词 sophisticated(精密复杂的、老练的) 与名词 sophistication；本台账取动词义，主取中古英语“掺假、动过手脚”本义(sophisticāre)，技术义“使复杂化”为后来的专业用法。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sophisticate'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "====Etymology====\nFrom {{inh|en|enm|sophisticaten|t=to mix (something) with a foreign or inferior substance, adulterate}},<ref name=\"MED\">{{R:MED Online|entry=sophisticāten|pos=v|id=MED41608}}</ref> from {{der|en|la-med|sophisticātus}}, the {{glossary|perfect}} {{glossary|passive}} {{glossary|participle}} of {{m|la-med|sophisticāre|t=to disguise; to tamper with; to trick using words}} (see {{affix|en|-ate|id1=verb|pos1=verb-forming suffix}} for more).<ref>{{R:OED Online|pos=v|id=184762|date=June 2022}}</ref><ref name=\"Dictionary.com\">{{R:Dictionary.com|pos=n.'', ''adj.'', and ''v|source=Random House}}</ref> {{m|la-med||Sophisticāre}} is derived from {{der|en|la|sophisticus|t=pertaining to the ancient Sophists, sophistic; pertaining to sophistry, sophistic, sophistical}} (from {{der|en|grc|σοφιστικός}}, from {{m|grc|σοφιστής|t=master of a craft; prudent or wise person; philosopher; teacher, tutor; (''derogatory'') one who profits from false wisdom, cheat, swindler}},<ref>{{R:OED Online|entry=sophistic|pos=adj.'' and ''n|id=184757|date=March 2022}}</ref><ref>{{R:Dictionary.com|entry=sophistic|pos=adj|source=Random House}}</ref> from {{m|grc|σοφός|t=able, skilful; clever, intelligent, prudent, wise; cunning}}, further etymology unknown) + {{m|la|-ō|pos=first conjugation {{glossary|verb}}-forming suffix}}.\n\n{{col-top|2|cog}}\n* {{cog|fr|sophistiquer}}\n* {{cog|it|sofisticare}}\n* {{cog|es|sofisticar}}\n{{col-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/sophisticate",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "sophomore",
    "surface": "sophomore",
    "ipa": {
      "uk": "/ˈsɒf.ə.mɔː/",
      "us": "/ˈsɑf.mɔɹ/"
    },
    "pos": "n",
    "rootIds": [
      "soph"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "（大学或高中的）二年级学生",
    "decomposition": [
      {
        "form": "soph",
        "lemma": "σοφός / σοφία / σόφισμα",
        "type": "root",
        "lang": "greek",
        "coreImage": "智慧·巧智"
      },
      {
        "form": "o",
        "lemma": "-ο（连接元音）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "连接元音"
      },
      {
        "form": "more",
        "lemma": "μωρός（愚笨）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "愚笨·不成熟"
      }
    ],
    "morphemeGloss": "soph-(σοφός 聪明) + -o- + -more(μωρός 愚笨)：聪明的傻瓜 —— 什么都懂一点、又什么都还不熟 → 二年级学生",
    "mnemonic": "一年级还新鲜，三年级已经老练，夹在中间的 sophomore 最像“聪明的傻瓜”：soph(聪明) 顶着 more(傻)，自以为什么都懂，其实刚刚摸到门",
    "examples": [
      {
        "en": "As a sophomore she joined the debate team and lost every first round of the season.",
        "zh": "大二那年她加入辩论队，赛季第一轮全败。"
      }
    ],
    "collocations": [
      "a college sophomore",
      "sophomore year",
      "the sophomore slump"
    ],
    "synonyms": [
      "second-year student",
      "second-former"
    ],
    "cognates": [
      "sophism",
      "sophistry",
      "sophist",
      "sophisticate"
    ],
    "irregularities": [
      "root-teaching-required：sophomore 是 soph 根 B2 锚点——soph-(σοφός 聪明) + -more(μωρός 愚笨) 字面“聪明的傻瓜”，学生第一次看到 soph 不只躲在学术词里，还藏在最日常的年级词中；由此记住 soph = 那点聪明劲，再进 sophism(拿聪明骗人) 与 sophist(拿聪明谋生) 就有情绪记忆。",
      "构词注记：sophomore 历史上经 sophum / sophism(一场辩论练习) 演变，词形很可能受希腊语 sophos(聪明) + moros(愚笨) 的民间词源影响；现代记忆取“聪明的傻瓜”，与 oxymoron(锐-钝) 同属矛盾构词，词源引文待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'sophomore'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:der|sophumer|tree=+}}\nFrom earlier {{m|en|sophumer}}, from the obsolete {{m|en|sophom}}, {{m|en|sophum||sophism or dialectical exercise}}, from {{der|en|grc|σόφισμα}}. Likely influenced by Ancient Greek {{m|grc|σοφός||wise}} + {{m|grc|μωρός||fool}}. Compare {{m|en|oxymoron|lit=sharp-dull}}, a similar contradiction.",
      "sourceUrl": "https://en.wiktionary.org/wiki/sophomore",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "agnostic",
    "surface": "agnostic",
    "ipa": {
      "uk": "/aɡˈnɒstɪk/",
      "us": "/æɡˈnɑstɪk/"
    },
    "pos": "adj",
    "rootIds": [
      "gno"
    ],
    "cefr": "C1",
    "frequencyRank": 14000,
    "difficulty": 2,
    "gloss": "不可知的（对终极问题不作断言的）",
    "decomposition": [
      {
        "form": "a",
        "lemma": "ἀ-（不·否定）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "不·否定"
      },
      {
        "form": "gno",
        "lemma": "γιγνώσκω / γνῶναι, γνωτός / γνωστός",
        "type": "root",
        "lang": "greek",
        "coreImage": "认识·知晓"
      },
      {
        "form": "stic",
        "lemma": "-στικός（…的）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "…的·形容词化"
      }
    ],
    "morphemeGloss": "a-(不) + gno-(γιγνώσκω 认识、知道) + -stic(…的)：不可知的 → 对上帝是否存在这类终极问题不作断言的；也泛指对某事存疑不下结论的",
    "mnemonic": "有人追问“宇宙到底有没有造物主”，他只答“我不知道，而且我也无法知道”——a(不) + gno(知道) + stic(…的)，这句话本身就是 agnostic",
    "examples": [
      {
        "en": "He describes himself as agnostic rather than atheist.",
        "zh": "他称自己是不可知论者，而不是无神论者。"
      }
    ],
    "collocations": [
      "an agnostic position",
      "remain agnostic about",
      "agnostic on the question of"
    ],
    "synonyms": [
      "undecided",
      "withholding judgement",
      "of unknown"
    ],
    "antonyms": [
      "dogmatic",
      "convinced"
    ],
    "cognates": [
      "diagnosis",
      "prognosis",
      "physiognomy",
      "anagnorisis",
      "cognition",
      "cognoscenti",
      "precognition"
    ],
    "irregularities": [
      "造词注记：agnostic 由 T. H. Huxley 于 1870 年仿 Gnostic(诺斯替派) 造出，a-(不) + γνωστός(可知的)；它只表示“不下断言”，与直接否定的无神论(atheism) 不同，教学须点破这一层差别。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'agnostic'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|grc:ἄγνωστος|:af|a-<id:not>|Gnostic|tree=1}}\n{{root|en|ine-pro|*ǵneh₃-}}\n{{coin|en|Thomas Henry Huxley|in=1870}}. Either from {{der|en|grc|ἄγνωστος|t=ignorant, not knowing}}, or from {{af|en|a-<id:not>|Gnostic}}, deriving (either way) from {{der|en|grc|ἀ-|t=not}} + {{m|grc|γιγνώσκω|t=I know}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/agnostic",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "diagnosis",
    "surface": "diagnosis",
    "ipa": {
      "uk": "/daɪəɡˈnəʊsɪs/",
      "us": "/daɪəɡˈnəʊsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "gno"
    ],
    "cefr": "B2",
    "frequencyRank": 4000,
    "difficulty": 1,
    "gloss": "诊断；诊断结论",
    "decomposition": [
      {
        "form": "dia",
        "lemma": "διά（通过·分别）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "通过·分辨"
      },
      {
        "form": "gno",
        "lemma": "γιγνώσκω / γνῶναι, γνωτός / γνωστός",
        "type": "root",
        "lang": "greek",
        "coreImage": "认识·知晓"
      },
      {
        "form": "sis",
        "lemma": "-σις（行为·结果）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "dia-(通过、分辨) + gno-(认识) + -sis(行为或结果)：通过分辨而弄清是什么病 → 诊断；医生据此写出的结论本身也叫 diagnosis",
    "mnemonic": "医生把化验单、影像和症状 dia(逐一) 对照着 gno(弄明白)，笔尖在最后一栏停下——写下的那行结论，就是 diagnosis",
    "examples": [
      {
        "en": "An early diagnosis of the infection made a full recovery possible.",
        "zh": "对感染的早期诊断使完全康复成为可能。"
      }
    ],
    "collocations": [
      "make a diagnosis",
      "a diagnosis of diabetes",
      "differential diagnosis"
    ],
    "synonyms": [
      "identification",
      "medical finding",
      "assessment"
    ],
    "cognates": [
      "agnostic",
      "prognosis",
      "physiognomy",
      "anagnorisis",
      "cognition",
      "precognition",
      "incognito"
    ],
    "irregularities": [
      "root-teaching-required：diagnosis 是 gno 根 B2 锚点——dia-(通过、分辨) + gno-(认识) + -sis(结果) 把“诊断”还原成“通过分辨而弄清”，学生由此看到 diagnosis 与 prognosis(事先知晓) 只差一个前缀方向：一个向现在看穿，一个向未来看见；已落盘的 cognition(认识) 与 precognition(预知) 里也是同一支 gno-。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'diagnosis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:der|la:diagnōsis<ety:der<grc:δῐᾰ́γνωσῐς>>|tree=1}}\n{{root|en|ine-pro|*ǵneh₃-}}\nFrom {{der|en|la|diagnōsis}}, from {{der|en|grc|διάγνωσις}}, from {{m|grc|διαγιγνώσκω||to discern}}, from {{m|grc|διά||through}} + {{m|grc|γιγνώσκω|t=to know}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/diagnosis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "prognosis",
    "surface": "prognosis",
    "ipa": {
      "uk": "/pɹɒɡˈnəʊsɪs/",
      "us": "/pɹɑɡˈnoʊsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "gno"
    ],
    "cefr": "B2",
    "frequencyRank": 7000,
    "difficulty": 1,
    "gloss": "预后；（对病情或事态的）预测",
    "decomposition": [
      {
        "form": "pro",
        "lemma": "πρό（在前·事先）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "事先·在前"
      },
      {
        "form": "gno",
        "lemma": "γιγνώσκω / γνῶναι, γνωτός / γνωστός",
        "type": "root",
        "lang": "greek",
        "coreImage": "认识·知晓"
      },
      {
        "form": "sis",
        "lemma": "-σις（行为·结果）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "行为·结果名词"
      }
    ],
    "morphemeGloss": "pro-(事先、在前) + gno-(知晓) + -sis(行为或结果)：事先知晓会怎样 → 对病情走向的估计，即预后；也泛指对事态的预测",
    "mnemonic": "大夫看完片子说“三个月就能下地”——pro(提前) gno(知道) 这病会怎么走，那句提前说出的走向，就是 prognosis",
    "examples": [
      {
        "en": "The surgeon gave a guarded prognosis after the six-hour operation.",
        "zh": "六小时手术后，外科医生给出了谨慎的预后判断。"
      }
    ],
    "collocations": [
      "a poor prognosis",
      "the prognosis for recovery",
      "prognosis varies by stage"
    ],
    "synonyms": [
      "forecast",
      "outlook",
      "predicted course"
    ],
    "cognates": [
      "agnostic",
      "diagnosis",
      "physiognomy",
      "anagnorisis",
      "cognition",
      "precognition",
      "incognito"
    ],
    "irregularities": [
      "root-teaching-required：prognosis 是 gno 根 B2 锚点——pro-(事先) + gno-(知晓) + -sis(结果) 把“预后”讲成“提前知道会怎样”，与 diagnosis(通过分辨而弄清) 构成方向对照；学生用“一个对准现在、一个对准未来”一次记牢两个医学高频词。",
      "医学语境：prognosis 专指对疾病进程与结局的估计(预后)，日常泛指“预测”时更常用 forecast / prediction；不规则复数为 prognoses。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'prognosis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{etymon|en|:lbor|la-lat:prognōsis|tree=1}}\n{{lbor|en|la-lat|prognōsis|t=forecast, prediction; forecast of the course and outcome of a disease}}, itself borrowed from {{der|en|grc|πρόγνωσις|t=forecast of the course and outcome of a disease; (''Koine'') foreknowledge, perceiving beforehand, prediction}}, from {{m|grc|προ-|pos={{glossary|prefix}} meaning ‘before; beforehand’}} + {{m|grc|γνῶσῐς|t=inquiry, investigation; knowledge}}.<ref>{{R:OED Online|pos=n|id=152202|date=December 2022|nodot=1}}; {{R:Lexico|pos=n}}</ref> The {{glossary|plural}} {{m|en|prognoses}} is a {{lbor|en|la-lat|prognōsēs|nocap=1}}.\n\n{{col-top|2|cog}}\n* {{cog|frm|prognosie|t=forecast, prediction}} (modern {{cog|fr|prognosie}} {{qualifier|obsolete}}, {{m|fr|prognose|t=forecast of the course and outcome of a disease}})\n* {{cog|sa|प्रज्ञा|t=intelligence, wisdom; judgment; knowledge}}\n{{col-bottom}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/prognosis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "physiognomy",
    "surface": "physiognomy",
    "ipa": {
      "uk": "/fɪziˈɒnəmi/",
      "us": "/fɪziˈɑ(ɡ)nəmi/"
    },
    "pos": "n",
    "rootIds": [
      "gno"
    ],
    "cefr": "C2",
    "frequencyRank": 35000,
    "difficulty": 3,
    "gloss": "相貌，面相；据相貌推断性格的做法（观人术）",
    "decomposition": [
      {
        "form": "physio",
        "lemma": "φύσις（外貌·体格）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "外貌·体格"
      },
      {
        "form": "gno",
        "lemma": "γιγνώσκω / γνῶναι, γνωτός / γνωστός",
        "type": "root",
        "lang": "greek",
        "coreImage": "认识·知晓"
      },
      {
        "form": "my",
        "lemma": "-μία（认识·判断方式）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "认识·判断方式"
      }
    ],
    "morphemeGloss": "physio-(φύσις 外貌、体格) + gno-(认识) + -my(-μία 判断方式)：靠外貌来认识一个人 → 相貌、面相；也指据面相推断性格的观人术",
    "mnemonic": "老板只扫了一眼应聘者的脸就断定“这人靠不住”——他自以为 physio(长相) 能 gno(认识) 灵魂，这套本领就叫 physiognomy",
    "examples": [
      {
        "en": "Her physiognomy—a sharp chin and a level gaze—made her an easy subject for portrait painters.",
        "zh": "她的相貌——尖下巴、平直的目光——让肖像画家很容易捕捉。"
      }
    ],
    "collocations": [
      "read a person’s physiognomy",
      "facial physiognomy",
      "the physiognomy of the district"
    ],
    "synonyms": [
      "facial features",
      "countenance",
      "visage"
    ],
    "cognates": [
      "agnostic",
      "diagnosis",
      "prognosis",
      "anagnorisis",
      "cognition",
      "cognoscenti",
      "precognition"
    ],
    "irregularities": [
      "双义分层：physiognomy 本义“相貌、面容”，引申义“观人术”(凭面相推断性格) 源于古代相面传统，19 世纪已被证伪；现代用法以“外貌特征”为主。",
      "形近警示：physiognomy(相貌) 与 physiology(生理学) 前半段相同、后半段不同：前者落点在 gno(认识外貌)，后者落点在 -logy(学科)，须对比记忆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'physiognomy'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{inh+|en|enm|phisonomie}}, from {{der|en|xno|phisenomie}}, {{der|en|frm|phisonomie}} et al., ultimately from {{der|en|la-lat|physiognomia}}, from {{der|en|grc|φυσιογνωμία||physiology}}, from {{m|grc|φύσις||physique, appearance}} + {{m|grc|γνώμη||means of knowing}}. {{m+|enm|phisonomie}} would regularly develop into {{m|en||*physnomy}} {{IPAchar|/ˈfɪznəmi/}} (forms of this type are common in Early Modern English, such as {{m|en|fisnomie}} in ''{{w|All's Well that Ends Well}}''); the modern spelling and pronunciation are due to learned influence.",
      "sourceUrl": "https://en.wiktionary.org/wiki/physiognomy",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "anagnorisis",
    "surface": "anagnorisis",
    "ipa": {
      "uk": "/ˌænəɡˈnɒrɪsɪs/",
      "us": "/ˌænəɡˈnɒrɪsɪs/"
    },
    "pos": "n",
    "rootIds": [
      "gno"
    ],
    "cefr": "C2",
    "frequencyRank": 60000,
    "difficulty": 3,
    "gloss": "认出，发现；（戏剧中）真相大白的时刻",
    "decomposition": [
      {
        "form": "ana",
        "lemma": "ἀνα-（重新·向上）",
        "type": "prefix",
        "lang": "greek",
        "coreImage": "重新·再认"
      },
      {
        "form": "gno",
        "lemma": "γιγνώσκω / γνῶναι, γνωτός / γνωστός",
        "type": "root",
        "lang": "greek",
        "coreImage": "认识·知晓"
      },
      {
        "form": "risis",
        "lemma": "-ρισις（识别动作）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "识别·动作名词"
      }
    ],
    "morphemeGloss": "ana-(重新) + gno-(认识) + -risis(识别动作)：重新认出来 → 认出、发现；亚里士多德诗学中特指剧情里身份或真相被揭破的“发现”",
    "mnemonic": "《俄狄浦斯王》结尾，那句“我就是我要找的凶手”一出口——ana(再) gno(认) 出自己是谁，全剧轰然塌陷的那一刻，就是 anagnorisis",
    "examples": [
      {
        "en": "The anagnorisis in the final act reveals that the stranger is the hero’s brother.",
        "zh": "最后一幕的真相大白揭示出，那位陌生人正是主人公的兄弟。"
      }
    ],
    "collocations": [
      "a moment of anagnorisis",
      "the play’s anagnorisis",
      "Aristotle on anagnorisis"
    ],
    "synonyms": [
      "recognition",
      "discovery",
      "revelation"
    ],
    "cognates": [
      "agnostic",
      "diagnosis",
      "prognosis",
      "physiognomy",
      "cognition",
      "cognoscenti",
      "incognito"
    ],
    "irregularities": [
      "学术术语：anagnorisis(ἀναγνώρισις) 是亚里士多德《诗学》所列情节要素之一，专指剧情中“从不知到知”的转折，常与 peripeteia(突转) 成对出现；日常英语几乎不用，多见于文学批评。",
      "词干变体：本词经 ἀναγνωρίζειν 的 -gnōri- 变体而来，gno- 的 o 后接 -risis，属 gno 根的同源派生，词源引文待证据层核验。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'anagnorisis'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{lbor|en|grc|ἀναγνώρισις}}, from {{m|grc|ἀναγνωρίζειν|t=to recognise, discover}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/anagnorisis",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "heptagon",
    "surface": "heptagon",
    "ipa": {
      "uk": "/ˈhɛp.tə.ɡɒn/",
      "us": "/ˈhɛp.tə.ɡən/"
    },
    "pos": "n",
    "rootIds": [
      "hept"
    ],
    "cefr": "C1",
    "frequencyRank": 22000,
    "difficulty": 2,
    "gloss": "七边形",
    "decomposition": [
      {
        "form": "hept",
        "lemma": "ἑπτά",
        "type": "root",
        "lang": "greek",
        "coreImage": "七·七重"
      },
      {
        "form": "agon",
        "lemma": "-γωνος（角）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "角·边形"
      }
    ],
    "morphemeGloss": "hept-(ἑπτά 七) + -agon(γωνία 角)：七个角围成的图形 → 七边形",
    "mnemonic": "儿童拼图里那块怎么也对不上边的板子，数一数正好 hept(七) 个角——它就是 heptagon，比六边形多一个不肯妥协的角",
    "examples": [
      {
        "en": "The garden pavilion is a perfect heptagon, with seven benches facing inward.",
        "zh": "那座园林凉亭是标准的七边形，七条长凳朝内而设。"
      }
    ],
    "collocations": [
      "a regular heptagon",
      "the sides of a heptagon",
      "draw a heptagon"
    ],
    "synonyms": [
      "seven-sided polygon",
      "septagon"
    ],
    "cognates": [
      "heptathlon",
      "heptathlete",
      "heptode",
      "heptane"
    ],
    "irregularities": [
      "构词对照：-agon 与 hexagon(六边形)、octagon(八边形) 同尾；正七边形无法用尺规作出，几何课上常把它当作“不可作图多边形”的例子，教学可借此加深 hept = 七 的印象。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heptagon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nSince 16th century, from {{uder|en|grc|ἑπτάγωνον}}, from {{m|grc|ἑπτά||seven}} + {{m|grc|γωνία||angle}}. {{surf|+con|en|hepta|gon}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/heptagon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "heptathlon",
    "surface": "heptathlon",
    "ipa": {
      "uk": "/hɛpˈtæθlɒn/",
      "us": "/hɛpˈtæθlɒn/"
    },
    "pos": "n",
    "rootIds": [
      "hept"
    ],
    "cefr": "C1",
    "frequencyRank": 18000,
    "difficulty": 2,
    "gloss": "七项全能（由七个项目组成的田径综合赛事）",
    "decomposition": [
      {
        "form": "hept",
        "lemma": "ἑπτά",
        "type": "root",
        "lang": "greek",
        "coreImage": "七·七重"
      },
      {
        "form": "athlon",
        "lemma": "ἄθλον（竞赛）",
        "type": "suffix",
        "lang": "greek",
        "coreImage": "竞赛·项目"
      }
    ],
    "morphemeGloss": "hept-(ἑπτά 七) + -athlon(ἄθλον 竞赛)：由七个项目组成的全能赛 → 七项全能；与 decathlon(十项全能) 同构",
    "mnemonic": "运动员两天之内要跑、要跳、要投 hept(七) 次——七场 athlon(较量) 连轴转，熬下来的那个称号就是 heptathlon",
    "examples": [
      {
        "en": "The heptathlon tests an athlete over seven events across two gruelling days.",
        "zh": "七项全能要求运动员在艰苦的两天里完成七个项目的考验。"
      }
    ],
    "collocations": [
      "world record in the heptathlon",
      "compete in the heptathlon",
      "Olympic heptathlon gold"
    ],
    "synonyms": [
      "seven-event combined contest",
      "combined events competition"
    ],
    "cognates": [
      "heptagon",
      "heptathlete",
      "heptode",
      "heptane"
    ],
    "irregularities": [
      "项目后缀：-athlon 与 decathlon(十项)、pentathlon(五项)、triathlon(三项) 同尾，意为“多项竞赛”；室内七项全能称 indoor heptathlon，项目构成与室外不同。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heptathlon'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|hepta-|-athlon|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/heptathlon",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "heptathlete",
    "surface": "heptathlete",
    "ipa": {
      "uk": "/ˈhɛp.tæθ.lit/",
      "us": "/ˈhɛp.tæθ.lit/"
    },
    "pos": "n",
    "rootIds": [
      "hept"
    ],
    "cefr": "C1",
    "frequencyRank": 26000,
    "difficulty": 2,
    "gloss": "七项全能运动员",
    "decomposition": [
      {
        "form": "hept",
        "lemma": "ἑπτά",
        "type": "root",
        "lang": "greek",
        "coreImage": "七·七重"
      },
      {
        "form": "athlete",
        "lemma": "athlete（运动员）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "参赛运动员"
      }
    ],
    "morphemeGloss": "hept-(七项) + athlete(运动员)：参加七项全能的运动员 → 七项全能选手",
    "mnemonic": "赛场上那个跑完跨栏还能掷标枪的姑娘，胸前号码布上印着 heptathlete——hept(七) 场较量，换来一个名字",
    "examples": [
      {
        "en": "The heptathlete collapsed at the finish of the 800 metres, then stood to salute the crowd.",
        "zh": "那位七项全能选手在800米冲线后瘫倒在地，随后起身向观众致意。"
      }
    ],
    "collocations": [
      "an Olympic heptathlete",
      "train like a heptathlete",
      "the year’s top heptathlete"
    ],
    "synonyms": [
      "seven-event competitor",
      "combined-events athlete"
    ],
    "cognates": [
      "heptagon",
      "heptathlon",
      "heptode",
      "heptane"
    ],
    "irregularities": [
      "构词对照：-athlete 与 decathlete(十项全能选手)、triathlete(三项选手) 同尾；本词可看作 heptathlon(项目) 换词尾指人，项目名与选手名成对记忆。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heptathlete'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\n{{ety|en|:af|hepta-|athlete|text=+|tree=1}}",
      "sourceUrl": "https://en.wiktionary.org/wiki/heptathlete",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "heptode",
    "surface": "heptode",
    "ipa": {
      "uk": "/ˈhɛp.təʊd/",
      "us": "/ˈhɛpˌtoʊd/"
    },
    "pos": "n",
    "rootIds": [
      "hept"
    ],
    "cefr": "C2",
    "frequencyRank": 70000,
    "difficulty": 3,
    "gloss": "七极管（有七个电极的电子管）",
    "decomposition": [
      {
        "form": "hept",
        "lemma": "ἑπτά",
        "type": "root",
        "lang": "greek",
        "coreImage": "七·七重"
      },
      {
        "form": "ode",
        "lemma": "-ode（电极管）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "电子器件"
      }
    ],
    "morphemeGloss": "hept-(ἑπτά 七) + -ode(电极管)：有七个电极的电子管 → 七极管；与 pentode(五极管)、hexode(六极管) 同系列",
    "mnemonic": "老收音机的玻璃管里排着一圈电极，拆下来数一数正好 hept(七) 根引脚——这只管子就是 heptode",
    "examples": [
      {
        "en": "The restorer replaced a burnt heptode in the receiver’s mixer stage.",
        "zh": "修复者更换了接收机混频级中一只烧毁的七极管。"
      }
    ],
    "collocations": [
      "a glass heptode",
      "the heptode mixer stage",
      "replace a faulty heptode"
    ],
    "synonyms": [
      "seven-electrode tube",
      "seven-electrode vacuum tube"
    ],
    "cognates": [
      "heptagon",
      "heptathlon",
      "heptathlete",
      "heptane"
    ],
    "irregularities": [
      "技术词后缀：电子管按电极数命名——diode(二极管)、triode(三极管)、pentode(五极管)、hexode(六极管)、heptode(七极管)、octode(八极管)；其中 hept- 只负责“七”这个数字。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heptode'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|hept|ode}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/heptode",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  },
  {
    "id": "heptane",
    "surface": "heptane",
    "ipa": {
      "uk": "/ˈhɛpteɪn/",
      "us": "/ˈhɛpteɪn/"
    },
    "pos": "n",
    "rootIds": [
      "hept"
    ],
    "cefr": "C2",
    "frequencyRank": 48000,
    "difficulty": 3,
    "gloss": "庚烷（含七个碳的直链烷烃）",
    "decomposition": [
      {
        "form": "hept",
        "lemma": "ἑπτά",
        "type": "root",
        "lang": "greek",
        "coreImage": "七·七重"
      },
      {
        "form": "ane",
        "lemma": "-ane（烷烃）",
        "type": "suffix",
        "lang": "other",
        "coreImage": "饱和烃·名词"
      }
    ],
    "morphemeGloss": "hept-(ἑπτά 七) + -ane(烷烃)：分子中有七个碳的烷烃 → 庚烷；正庚烷的辛烷值被规定为 0，是标度的另一端",
    "mnemonic": "化学品柜里那瓶标着 C₇H₁₆ 的透明液体——hept(七) 个碳连成一条链，尾巴扣上 -ane，就是 heptane，烧起来最不耐震",
    "examples": [
      {
        "en": "Pure heptane is blended into test fuels to calibrate the octane scale.",
        "zh": "纯庚烷被掺入试验燃料，用于标定辛烷值刻度。"
      }
    ],
    "collocations": [
      "n-heptane solvent",
      "a heptane rinse",
      "the boiling point of heptane"
    ],
    "synonyms": [
      "C7 alkane",
      "n-heptane"
    ],
    "cognates": [
      "heptagon",
      "heptathlon",
      "heptathlete",
      "heptode"
    ],
    "irregularities": [
      "台账 origin=claude-fallback：本词由 Claude 依 originForm ἑπτά 补，词源引文与 IPA 已在证据缓存中，语义分层为 ai-draft。",
      "化学后缀：-ane 是烷烃通名后缀(methane 甲烷、ethane 乙烷、octane 辛烷)，hept- 在此只提供碳链长度“七”；正庚烷 n-heptane 的辛烷值被定为 0，与高抗爆的 iso-octane(100) 构成标度两端。"
    ],
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'heptane'"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "verification": {
      "method": "source-quote",
      "quote": "===Etymology===\nFrom {{confix|en|hept|ane}}.",
      "sourceUrl": "https://en.wiktionary.org/wiki/heptane",
      "checkedBy": "wiktionary-assemble@round5",
      "checkedAt": "2026-12-01"
    },
    "reviewStatus": "verified"
  }
];

export const QUESTIONS: Question[] =
  [
  {
    "id": "mcq-diploma",
    "type": "meaning-mcq",
    "wordIds": [
      "diploma"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diploma",
    "options": [
      "文凭，毕业证书",
      "外交；外交手腕",
      "复视（把一个物体看成两个的视觉症状）",
      "外交的；（说话）圆滑得体的"
    ],
    "optionWordIds": [
      "diploma",
      "diplomacy",
      "diplopia",
      "diplomatic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-diploma",
    "type": "spell",
    "wordIds": [
      "diploma"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "文凭，毕业证书",
    "rootHint": "dipl = 双倍·对折",
    "accepted": [
      "diploma"
    ]
  },
  {
    "id": "cloze-dipl-diploma",
    "type": "cloze",
    "wordIds": [
      "diploma"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The scholarship paid her tuition but not the fee for the ______ she would collect in June.",
    "requiredPos": "n",
    "correctWordId": "diploma",
    "options": [
      "corporeal",
      "diplomatic",
      "diploma",
      "diploid"
    ]
  },
  {
    "id": "mcq-diplomacy",
    "type": "meaning-mcq",
    "wordIds": [
      "diplomacy"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diplomacy",
    "options": [
      "文凭，毕业证书",
      "外交；外交手腕",
      "二倍体的（染色体成对的）",
      "复视（把一个物体看成两个的视觉症状）"
    ],
    "optionWordIds": [
      "diploma",
      "diplomacy",
      "diploid",
      "diplopia"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-diplomacy",
    "type": "spell",
    "wordIds": [
      "diplomacy"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "外交；外交手腕",
    "rootHint": "dipl = 双倍·对折",
    "accepted": [
      "diplomacy"
    ]
  },
  {
    "id": "cloze-dipl-diplomacy",
    "type": "cloze",
    "wordIds": [
      "diplomacy"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Years of quiet ______ persuaded both capitals to reopen the crossing.",
    "requiredPos": "n",
    "correctWordId": "diplomacy",
    "options": [
      "diplomatic",
      "verbal",
      "diploid",
      "diplomacy"
    ]
  },
  {
    "id": "mcq-diplomatic",
    "type": "meaning-mcq",
    "wordIds": [
      "diplomatic"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diplomatic",
    "options": [
      "二倍体的（染色体成对的）",
      "外交；外交手腕",
      "文凭，毕业证书",
      "外交的；（说话）圆滑得体的"
    ],
    "optionWordIds": [
      "diploid",
      "diplomacy",
      "diploma",
      "diplomatic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-diplomatic",
    "type": "spell",
    "wordIds": [
      "diplomatic"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "外交的；（说话）圆滑得体的",
    "rootHint": "dipl = 双倍·对折",
    "accepted": [
      "diplomatic"
    ]
  },
  {
    "id": "cloze-dipl-diplomatic",
    "type": "cloze",
    "wordIds": [
      "diplomatic"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Her ______ phrasing kept the guests from realising the dinner had been cancelled.",
    "requiredPos": "adj",
    "correctWordId": "diplomatic",
    "options": [
      "diploma",
      "diplomatic",
      "diplopia",
      "diplomacy"
    ]
  },
  {
    "id": "mcq-diploid",
    "type": "meaning-mcq",
    "wordIds": [
      "diploid"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diploid",
    "options": [
      "二倍体的（染色体成对的）",
      "复视（把一个物体看成两个的视觉症状）",
      "外交的；（说话）圆滑得体的",
      "外交；外交手腕"
    ],
    "optionWordIds": [
      "diploid",
      "diplopia",
      "diplomatic",
      "diplomacy"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-diploid",
    "type": "spell",
    "wordIds": [
      "diploid"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "二倍体的（染色体成对的）",
    "rootHint": "dipl = 双倍·对折",
    "accepted": [
      "diploid"
    ]
  },
  {
    "id": "cloze-dipl-diploid",
    "type": "cloze",
    "wordIds": [
      "diploid"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Because each chromosome in the cell had a matching partner, the sample was ______.",
    "requiredPos": "adj",
    "correctWordId": "diploid",
    "options": [
      "diploid",
      "diplomacy",
      "diplopia",
      "diploma"
    ]
  },
  {
    "id": "mcq-diplopia",
    "type": "meaning-mcq",
    "wordIds": [
      "diplopia"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diplopia",
    "options": [
      "外交；外交手腕",
      "复视（把一个物体看成两个的视觉症状）",
      "二倍体的（染色体成对的）",
      "文凭，毕业证书"
    ],
    "optionWordIds": [
      "diplomacy",
      "diplopia",
      "diploid",
      "diploma"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-diplopia",
    "type": "spell",
    "wordIds": [
      "diplopia"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "复视（把一个物体看成两个的视觉症状）",
    "rootHint": "dipl = 双倍·对折",
    "accepted": [
      "diplopia"
    ]
  },
  {
    "id": "cloze-dipl-diplopia",
    "type": "cloze",
    "wordIds": [
      "diplopia"
    ],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The ophthalmologist recorded ______ as the cause of her blurred vision and tested each eye in turn.",
    "requiredPos": "n",
    "correctWordId": "diplopia",
    "options": [
      "legislative",
      "diploid",
      "diplomatic",
      "diplopia"
    ]
  },
  {
    "id": "mm-dipl",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "dipl"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'dipl' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "dipl",
    "options": [
      "双倍·对折",
      "颌骨·颚",
      "智慧·巧智",
      "月亮·月光"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-phrenic",
    "type": "meaning-mcq",
    "wordIds": [
      "phrenic"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phrenic",
    "options": [
      "颅相学（凭头骨凸起推断性格的伪科学）",
      "患精神分裂症的；精神分裂症患者的",
      "脑炎（心智所在之处的炎症）；古义指疯狂",
      "膈的（与膈或膈神经有关的）"
    ],
    "optionWordIds": [
      "phrenology",
      "schizophrenic",
      "phrenitis",
      "phrenic"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-phrenic",
    "type": "spell",
    "wordIds": [
      "phrenic"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "膈的（与膈或膈神经有关的）",
    "rootHint": "phren = 心·心智",
    "accepted": [
      "phrenic"
    ]
  },
  {
    "id": "cloze-phren-phrenic",
    "type": "cloze",
    "wordIds": [
      "phrenic"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "During the transplant the team clamped the ______ nerve so that the diaphragm would stay still.",
    "requiredPos": "adj",
    "correctWordId": "phrenic",
    "options": [
      "phrenology",
      "schizophrenia",
      "phrenic",
      "phrenitis"
    ]
  },
  {
    "id": "mcq-phrenology",
    "type": "meaning-mcq",
    "wordIds": [
      "phrenology"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phrenology",
    "options": [
      "患精神分裂症的；精神分裂症患者的",
      "颅相学（凭头骨凸起推断性格的伪科学）",
      "膈的（与膈或膈神经有关的）",
      "脑炎（心智所在之处的炎症）；古义指疯狂"
    ],
    "optionWordIds": [
      "schizophrenic",
      "phrenology",
      "phrenic",
      "phrenitis"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-phrenology",
    "type": "spell",
    "wordIds": [
      "phrenology"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "颅相学（凭头骨凸起推断性格的伪科学）",
    "rootHint": "phren = 心·心智",
    "accepted": [
      "phrenology"
    ]
  },
  {
    "id": "cloze-phren-phrenology",
    "type": "cloze",
    "wordIds": [
      "phrenology"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Visitors to the museum can see the brass head model once used to teach ______.",
    "requiredPos": "n",
    "correctWordId": "phrenology",
    "options": [
      "judicial",
      "phrenic",
      "schizophrenic",
      "phrenology"
    ]
  },
  {
    "id": "mcq-phrenitis",
    "type": "meaning-mcq",
    "wordIds": [
      "phrenitis"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phrenitis",
    "options": [
      "精神分裂症",
      "颅相学（凭头骨凸起推断性格的伪科学）",
      "膈的（与膈或膈神经有关的）",
      "脑炎（心智所在之处的炎症）；古义指疯狂"
    ],
    "optionWordIds": [
      "schizophrenia",
      "phrenology",
      "phrenic",
      "phrenitis"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-phrenitis",
    "type": "spell",
    "wordIds": [
      "phrenitis"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "脑炎（心智所在之处的炎症）；古义指疯狂",
    "rootHint": "phren = 心·心智",
    "accepted": [
      "phrenitis"
    ]
  },
  {
    "id": "cloze-phren-phrenitis",
    "type": "cloze",
    "wordIds": [
      "phrenitis"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The fever climbed and the scan revealed ______, which explained the sudden confusion.",
    "requiredPos": "n",
    "correctWordId": "phrenitis",
    "options": [
      "phrenitis",
      "export",
      "schizophrenic",
      "phrenic"
    ]
  },
  {
    "id": "mcq-schizophrenia",
    "type": "meaning-mcq",
    "wordIds": [
      "schizophrenia"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "schizophrenia",
    "options": [
      "精神分裂症",
      "患精神分裂症的；精神分裂症患者的",
      "膈的（与膈或膈神经有关的）",
      "颅相学（凭头骨凸起推断性格的伪科学）"
    ],
    "optionWordIds": [
      "schizophrenia",
      "schizophrenic",
      "phrenic",
      "phrenology"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-schizophrenia",
    "type": "spell",
    "wordIds": [
      "schizophrenia"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "精神分裂症",
    "rootHint": "phren = 心·心智",
    "accepted": [
      "schizophrenia"
    ]
  },
  {
    "id": "cloze-phren-schizophrenia",
    "type": "cloze",
    "wordIds": [
      "schizophrenia"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "By early adulthood he received a diagnosis of ______ and began a long course of treatment.",
    "requiredPos": "n",
    "correctWordId": "schizophrenia",
    "options": [
      "phrenic",
      "schizophrenia",
      "proficient",
      "schizophrenic"
    ]
  },
  {
    "id": "mcq-schizophrenic",
    "type": "meaning-mcq",
    "wordIds": [
      "schizophrenic"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "schizophrenic",
    "options": [
      "膈的（与膈或膈神经有关的）",
      "患精神分裂症的；精神分裂症患者的",
      "精神分裂症",
      "脑炎（心智所在之处的炎症）；古义指疯狂"
    ],
    "optionWordIds": [
      "phrenic",
      "schizophrenic",
      "schizophrenia",
      "phrenitis"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-schizophrenic",
    "type": "spell",
    "wordIds": [
      "schizophrenic"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "患精神分裂症的；精神分裂症患者的",
    "rootHint": "phren = 心·心智",
    "accepted": [
      "schizophrenic"
    ]
  },
  {
    "id": "cloze-phren-schizophrenic",
    "type": "cloze",
    "wordIds": [
      "schizophrenic"
    ],
    "rootIds": [
      "phren"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The study followed 400 people diagnosed as ______ and tracked their employment over a decade.",
    "requiredPos": "adj",
    "correctWordId": "schizophrenic",
    "options": [
      "schizophrenia",
      "schizophrenic",
      "phrenitis",
      "phrenology"
    ]
  },
  {
    "id": "mm-phren",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "phren"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'phren' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "phren",
    "options": [
      "心·心智",
      "播种·植栽",
      "憎恨·嫌恶",
      "真实"
    ],
    "correctIndex": 0
  },
  {
    "id": "mcq-sophism",
    "type": "meaning-mcq",
    "wordIds": [
      "sophism"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sophism",
    "options": [
      "诡辩；似是而非的论点",
      "（大学或高中的）二年级学生",
      "诡辩术；花言巧语的论证",
      "诡辩家；（古希腊）智者学派教师"
    ],
    "optionWordIds": [
      "sophism",
      "sophomore",
      "sophistry",
      "sophist"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-sophism",
    "type": "spell",
    "wordIds": [
      "sophism"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "诡辩；似是而非的论点",
    "rootHint": "soph = 智慧·巧智",
    "accepted": [
      "sophism"
    ]
  },
  {
    "id": "cloze-soph-sophism",
    "type": "cloze",
    "wordIds": [
      "sophism"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The claim that “no news means good news” is a comforting ______, not a reliable rule.",
    "requiredPos": "n",
    "correctWordId": "sophism",
    "options": [
      "obstruct",
      "innumerable",
      "sophism",
      "sophisticate"
    ]
  },
  {
    "id": "mcq-sophistry",
    "type": "meaning-mcq",
    "wordIds": [
      "sophistry"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sophistry",
    "options": [
      "诡辩术；花言巧语的论证",
      "诡辩；似是而非的论点",
      "诡辩家；（古希腊）智者学派教师",
      "掺假，动手脚；使（装置）复杂精密"
    ],
    "optionWordIds": [
      "sophistry",
      "sophism",
      "sophist",
      "sophisticate"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-sophistry",
    "type": "spell",
    "wordIds": [
      "sophistry"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "诡辩术；花言巧语的论证",
    "rootHint": "soph = 智慧·巧智",
    "accepted": [
      "sophistry"
    ]
  },
  {
    "id": "cloze-soph-sophistry",
    "type": "cloze",
    "wordIds": [
      "sophistry"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The minister’s ______ about “creative accounting” fooled no one on the committee.",
    "requiredPos": "n",
    "correctWordId": "sophistry",
    "options": [
      "sophistry",
      "domineer",
      "circumspect",
      "sophisticate"
    ]
  },
  {
    "id": "mcq-sophist",
    "type": "meaning-mcq",
    "wordIds": [
      "sophist"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sophist",
    "options": [
      "诡辩术；花言巧语的论证",
      "掺假，动手脚；使（装置）复杂精密",
      "诡辩家；（古希腊）智者学派教师",
      "（大学或高中的）二年级学生"
    ],
    "optionWordIds": [
      "sophistry",
      "sophisticate",
      "sophist",
      "sophomore"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-sophist",
    "type": "spell",
    "wordIds": [
      "sophist"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "诡辩家；（古希腊）智者学派教师",
    "rootHint": "soph = 智慧·巧智",
    "accepted": [
      "sophist"
    ]
  },
  {
    "id": "cloze-soph-sophist",
    "type": "cloze",
    "wordIds": [
      "sophist"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In the agora, the ______ charged a fee to teach young men how to win any argument.",
    "requiredPos": "n",
    "correctWordId": "sophist",
    "options": [
      "countermand",
      "manic",
      "sophist",
      "sophisticate"
    ]
  },
  {
    "id": "mcq-sophisticate",
    "type": "meaning-mcq",
    "wordIds": [
      "sophisticate"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sophisticate",
    "options": [
      "诡辩术；花言巧语的论证",
      "诡辩家；（古希腊）智者学派教师",
      "掺假，动手脚；使（装置）复杂精密",
      "（大学或高中的）二年级学生"
    ],
    "optionWordIds": [
      "sophistry",
      "sophist",
      "sophisticate",
      "sophomore"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-sophisticate",
    "type": "spell",
    "wordIds": [
      "sophisticate"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "掺假，动手脚；使（装置）复杂精密",
    "rootHint": "soph = 智慧·巧智",
    "accepted": [
      "sophisticate"
    ]
  },
  {
    "id": "cloze-soph-sophisticate",
    "type": "cloze",
    "wordIds": [
      "sophisticate"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The lab had to ______ the procedure so that it could run on much smaller samples.",
    "requiredPos": "v",
    "correctWordId": "sophisticate",
    "options": [
      "sophist",
      "sophisticate",
      "sophism",
      "sophistry"
    ]
  },
  {
    "id": "mcq-sophomore",
    "type": "meaning-mcq",
    "wordIds": [
      "sophomore"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "sophomore",
    "options": [
      "诡辩家；（古希腊）智者学派教师",
      "掺假，动手脚；使（装置）复杂精密",
      "（大学或高中的）二年级学生",
      "诡辩术；花言巧语的论证"
    ],
    "optionWordIds": [
      "sophist",
      "sophisticate",
      "sophomore",
      "sophistry"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-sophomore",
    "type": "spell",
    "wordIds": [
      "sophomore"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "（大学或高中的）二年级学生",
    "rootHint": "soph = 智慧·巧智",
    "accepted": [
      "sophomore"
    ]
  },
  {
    "id": "cloze-soph-sophomore",
    "type": "cloze",
    "wordIds": [
      "sophomore"
    ],
    "rootIds": [
      "soph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The university pairs each ______ with an upper-year mentor during the first term.",
    "requiredPos": "n",
    "correctWordId": "sophomore",
    "options": [
      "sophisticate",
      "innate",
      "sophomore",
      "symbiotic"
    ]
  },
  {
    "id": "mm-soph",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "soph"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'soph' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "soph",
    "options": [
      "鲜血",
      "闭眼·眯合",
      "气味·嗅",
      "智慧·巧智"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-agnostic",
    "type": "meaning-mcq",
    "wordIds": [
      "agnostic"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "agnostic",
    "options": [
      "诊断；诊断结论",
      "相貌，面相；据相貌推断性格的做法（观人术）",
      "不可知的（对终极问题不作断言的）",
      "认出，发现；（戏剧中）真相大白的时刻"
    ],
    "optionWordIds": [
      "diagnosis",
      "physiognomy",
      "agnostic",
      "anagnorisis"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-agnostic",
    "type": "spell",
    "wordIds": [
      "agnostic"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "不可知的（对终极问题不作断言的）",
    "rootHint": "gno = 认识·知晓",
    "accepted": [
      "agnostic"
    ]
  },
  {
    "id": "cloze-gno-agnostic",
    "type": "cloze",
    "wordIds": [
      "agnostic"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Asked whether the universe has a creator, she gave an ______ answer instead of a yes or no.",
    "requiredPos": "adj",
    "correctWordId": "agnostic",
    "options": [
      "prognosis",
      "anagnorisis",
      "agnostic",
      "physiognomy"
    ]
  },
  {
    "id": "mcq-diagnosis",
    "type": "meaning-mcq",
    "wordIds": [
      "diagnosis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "diagnosis",
    "options": [
      "认出，发现；（戏剧中）真相大白的时刻",
      "相貌，面相；据相貌推断性格的做法（观人术）",
      "不可知的（对终极问题不作断言的）",
      "诊断；诊断结论"
    ],
    "optionWordIds": [
      "anagnorisis",
      "physiognomy",
      "agnostic",
      "diagnosis"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-diagnosis",
    "type": "spell",
    "wordIds": [
      "diagnosis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "诊断；诊断结论",
    "rootHint": "gno = 认识·知晓",
    "accepted": [
      "diagnosis"
    ]
  },
  {
    "id": "cloze-gno-diagnosis",
    "type": "cloze",
    "wordIds": [
      "diagnosis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Waiting for the biopsy result, the family hoped the ______ would rule out cancer.",
    "requiredPos": "n",
    "correctWordId": "diagnosis",
    "options": [
      "agnostic",
      "lexical",
      "diagnosis",
      "prescribe"
    ]
  },
  {
    "id": "mcq-prognosis",
    "type": "meaning-mcq",
    "wordIds": [
      "prognosis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prognosis",
    "options": [
      "诊断；诊断结论",
      "认出，发现；（戏剧中）真相大白的时刻",
      "相貌，面相；据相貌推断性格的做法（观人术）",
      "预后；（对病情或事态的）预测"
    ],
    "optionWordIds": [
      "diagnosis",
      "anagnorisis",
      "physiognomy",
      "prognosis"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-prognosis",
    "type": "spell",
    "wordIds": [
      "prognosis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "预后；（对病情或事态的）预测",
    "rootHint": "gno = 认识·知晓",
    "accepted": [
      "prognosis"
    ]
  },
  {
    "id": "cloze-gno-prognosis",
    "type": "cloze",
    "wordIds": [
      "prognosis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Given the tumour’s size, the oncologist offered a guarded ______.",
    "requiredPos": "n",
    "correctWordId": "prognosis",
    "options": [
      "factitious",
      "prognosis",
      "prescient",
      "agnostic"
    ]
  },
  {
    "id": "mcq-physiognomy",
    "type": "meaning-mcq",
    "wordIds": [
      "physiognomy"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "physiognomy",
    "options": [
      "相貌，面相；据相貌推断性格的做法（观人术）",
      "诊断；诊断结论",
      "认出，发现；（戏剧中）真相大白的时刻",
      "不可知的（对终极问题不作断言的）"
    ],
    "optionWordIds": [
      "physiognomy",
      "diagnosis",
      "anagnorisis",
      "agnostic"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-physiognomy",
    "type": "spell",
    "wordIds": [
      "physiognomy"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "相貌，面相；据相貌推断性格的做法（观人术）",
    "rootHint": "gno = 认识·知晓",
    "accepted": [
      "physiognomy"
    ]
  },
  {
    "id": "cloze-gno-physiognomy",
    "type": "cloze",
    "wordIds": [
      "physiognomy"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Casting directors once relied on ______, assuming a kindly face meant a kindly nature.",
    "requiredPos": "n",
    "correctWordId": "physiognomy",
    "options": [
      "hieroglyphic",
      "physiognomy",
      "lucid",
      "agnostic"
    ]
  },
  {
    "id": "mcq-anagnorisis",
    "type": "meaning-mcq",
    "wordIds": [
      "anagnorisis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "anagnorisis",
    "options": [
      "认出，发现；（戏剧中）真相大白的时刻",
      "诊断；诊断结论",
      "不可知的（对终极问题不作断言的）",
      "预后；（对病情或事态的）预测"
    ],
    "optionWordIds": [
      "anagnorisis",
      "diagnosis",
      "agnostic",
      "prognosis"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-anagnorisis",
    "type": "spell",
    "wordIds": [
      "anagnorisis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "认出，发现；（戏剧中）真相大白的时刻",
    "rootHint": "gno = 认识·知晓",
    "accepted": [
      "anagnorisis"
    ]
  },
  {
    "id": "cloze-gno-anagnorisis",
    "type": "cloze",
    "wordIds": [
      "anagnorisis"
    ],
    "rootIds": [
      "gno"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The detective’s careful questioning brings about the play’s ______: the butler is the missing heir.",
    "requiredPos": "n",
    "correctWordId": "anagnorisis",
    "options": [
      "subscribe",
      "agnostic",
      "primary",
      "anagnorisis"
    ]
  },
  {
    "id": "mm-gno",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "gno"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'gno' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "gno",
    "options": [
      "通报·宣告",
      "圆环·旋环",
      "婚配·结合",
      "认识·知晓"
    ],
    "correctIndex": 3
  },
  {
    "id": "mcq-heptagon",
    "type": "meaning-mcq",
    "wordIds": [
      "heptagon"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "heptagon",
    "options": [
      "七项全能（由七个项目组成的田径综合赛事）",
      "七极管（有七个电极的电子管）",
      "庚烷（含七个碳的直链烷烃）",
      "七边形"
    ],
    "optionWordIds": [
      "heptathlon",
      "heptode",
      "heptane",
      "heptagon"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-heptagon",
    "type": "spell",
    "wordIds": [
      "heptagon"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "七边形",
    "rootHint": "hept = 七·七重",
    "accepted": [
      "heptagon"
    ]
  },
  {
    "id": "cloze-hept-heptagon",
    "type": "cloze",
    "wordIds": [
      "heptagon"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The architect chose a ______ so that no single wall would dominate the meeting room.",
    "requiredPos": "n",
    "correctWordId": "heptagon",
    "options": [
      "heptagon",
      "transport",
      "nomothetic",
      "lingual"
    ]
  },
  {
    "id": "mcq-heptathlon",
    "type": "meaning-mcq",
    "wordIds": [
      "heptathlon"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "heptathlon",
    "options": [
      "七边形",
      "七极管（有七个电极的电子管）",
      "七项全能（由七个项目组成的田径综合赛事）",
      "庚烷（含七个碳的直链烷烃）"
    ],
    "optionWordIds": [
      "heptagon",
      "heptode",
      "heptathlon",
      "heptane"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-heptathlon",
    "type": "spell",
    "wordIds": [
      "heptathlon"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "七项全能（由七个项目组成的田径综合赛事）",
    "rootHint": "hept = 七·七重",
    "accepted": [
      "heptathlon"
    ]
  },
  {
    "id": "cloze-hept-heptathlon",
    "type": "cloze",
    "wordIds": [
      "heptathlon"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "She trained for the ______ by rotating through hurdles, shot put and the high jump each week.",
    "requiredPos": "n",
    "correctWordId": "heptathlon",
    "options": [
      "respond",
      "omniscient",
      "heptathlon",
      "deplane"
    ]
  },
  {
    "id": "mcq-heptathlete",
    "type": "meaning-mcq",
    "wordIds": [
      "heptathlete"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "heptathlete",
    "options": [
      "七项全能（由七个项目组成的田径综合赛事）",
      "七边形",
      "七极管（有七个电极的电子管）",
      "七项全能运动员"
    ],
    "optionWordIds": [
      "heptathlon",
      "heptagon",
      "heptode",
      "heptathlete"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-heptathlete",
    "type": "spell",
    "wordIds": [
      "heptathlete"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "七项全能运动员",
    "rootHint": "hept = 七·七重",
    "accepted": [
      "heptathlete"
    ]
  },
  {
    "id": "cloze-hept-heptathlete",
    "type": "cloze",
    "wordIds": [
      "heptathlete"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Every ______ must be equally strong at sprinting and at throwing.",
    "requiredPos": "n",
    "correctWordId": "heptathlete",
    "options": [
      "heptathlete",
      "elucidate",
      "innate",
      "rehabilitate"
    ]
  },
  {
    "id": "mcq-heptode",
    "type": "meaning-mcq",
    "wordIds": [
      "heptode"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "heptode",
    "options": [
      "七极管（有七个电极的电子管）",
      "七边形",
      "庚烷（含七个碳的直链烷烃）",
      "七项全能运动员"
    ],
    "optionWordIds": [
      "heptode",
      "heptagon",
      "heptane",
      "heptathlete"
    ],
    "correctIndex": 0
  },
  {
    "id": "spell-heptode",
    "type": "spell",
    "wordIds": [
      "heptode"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "七极管（有七个电极的电子管）",
    "rootHint": "hept = 七·七重",
    "accepted": [
      "heptode"
    ]
  },
  {
    "id": "cloze-hept-heptode",
    "type": "cloze",
    "wordIds": [
      "heptode"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The receiver’s front end used a single ______ to amplify the weak incoming signal.",
    "requiredPos": "n",
    "correctWordId": "heptode",
    "options": [
      "multicolor",
      "purport",
      "improvident",
      "heptode"
    ]
  },
  {
    "id": "mcq-heptane",
    "type": "meaning-mcq",
    "wordIds": [
      "heptane"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "heptane",
    "options": [
      "七项全能（由七个项目组成的田径综合赛事）",
      "庚烷（含七个碳的直链烷烃）",
      "七极管（有七个电极的电子管）",
      "七项全能运动员"
    ],
    "optionWordIds": [
      "heptathlon",
      "heptane",
      "heptode",
      "heptathlete"
    ],
    "correctIndex": 1
  },
  {
    "id": "spell-heptane",
    "type": "spell",
    "wordIds": [
      "heptane"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "庚烷（含七个碳的直链烷烃）",
    "rootHint": "hept = 七·七重",
    "accepted": [
      "heptane"
    ]
  },
  {
    "id": "cloze-hept-heptane",
    "type": "cloze",
    "wordIds": [
      "heptane"
    ],
    "rootIds": [
      "hept"
    ],
    "difficulty": 3,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "Lab technicians rinse the glassware with ______ before running the octane test.",
    "requiredPos": "n",
    "correctWordId": "heptane",
    "options": [
      "abnormal",
      "diaphanous",
      "heptane",
      "notify"
    ]
  },
  {
    "id": "mm-hept",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "hept"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'hept' group-19"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "hept",
    "options": [
      "切割·切分",
      "展示·警示",
      "智慧·巧智",
      "七·七重"
    ],
    "correctIndex": 3
  }
];

export const CLOZE_NOTES: ClozeNote[] =
  [
  {
    "questionId": "cloze-dipl-diploma",
    "translation": "奖学金支付了她的学费，但不包括她六月去领取的那张证书的工本费。",
    "explanation": "空位在 the fee for the 之后，是介词 for 的宾语中心词，需单数名词；she would collect in June 说明这是一件要亲手领取的实体凭证，并与 tuition(学费) 构成“交钱”与“领纸”的对比。dipl-(双倍、对折) + -oma(折成的文书) 正是“对折盖章的那张纸”，故选 diploma；diplomacy 与 diplomatic 指抽象的外交事务与属性，无法被“领取”，diplopia 是症状，与 fee 无搭配关系。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-dipl-diplomacy",
    "translation": "多年的低调外交说服两国首都重新开放了那处边境口岸。",
    "explanation": "Years of quiet ____ 是名词短语作主语，后接 persuaded both capitals，说明空位是一种能够促成双方妥协的手段或活动，需抽象名词；reopen the crossing 指国与国之间的让步。dipl-(对折国书) + -omacy(政务) 即“持国书办国与国的事”，故选 diplomacy；diploma 是单张文书，不能被 years of 修饰，diplomatic 是形容词不能作主语中心词，diplopia 与首都口岸无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-dipl-diplomatic",
    "translation": "她那番圆滑得体的措辞让宾客们始终没有察觉晚宴其实已经被取消。",
    "explanation": "空位位于属格 Her 与名词 phrasing 之间，必须是形容词作前置定语；kept the guests from realising 说明措辞的目的是委婉遮掩，而不是直说。dipl-(国书) + -omat(外交职务) + -ic(与…有关的) 构成 diplomatic，a diplomatic way of saying 是固定表达，故选 diplomatic；diplomacy 是名词，不能直接修饰 phrasing，diplopia 与 diploid 语义上也无法修饰措辞。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-dipl-diploid",
    "translation": "由于细胞中每条染色体都有与之配对的伙伴，该样本被判定为二倍体。",
    "explanation": "空位在 was 之后作表语，描述 the sample 的性质，需形容词；each chromosome had a matching partner 给出“成双配对”的核心线索，直接对应染色体组数。dipl-(双倍) + -oid(具有…性质的) 即“具有双倍配对结构的”，故选 diploid；diploma 与 diplopia 是名词，无法作 was 的表语，diplomatic 与染色体无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-dipl-diplopia",
    "translation": "眼科医生把复视记录为她视力模糊的原因，并逐眼进行了检查。",
    "explanation": "recorded ____ as the cause 中空位是谓语动词的宾语，需表示病症的名词；her blurred vision 与 tested each eye in turn 指向眼科主诉，cause 提示要填的是症状本身。dipl-(双份) + -opia(视力状态) 即“一只眼看出双份”，故选 diplopia；diploma 是文书，diplomacy 是事务，diplomatic 与 diploid 是形容词，都不能作 recorded 的宾语中心词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-phren-phrenic",
    "translation": "移植过程中，手术团队夹住了那根膈神经，让膈肌保持静止。",
    "explanation": "空位在 the 与 nerve 之间，需形容词修饰 nerve 以指明是哪一根神经；so that the diaphragm would stay still 说明该神经支配膈肌运动，这是解剖定位线索。phren-(φρήν，古希腊所指的膈与心) + -ic(与…有关的) 构成 phrenic，phrenic nerve(膈神经) 是固定说法，故选 phrenic；phrenology 与 phrenitis 是名词，schizophrenia 是病症名词，均不能直接置于 nerve 之前。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-phren-phrenology",
    "translation": "博物馆的参观者可以看到那具曾经用于讲授颅相学的黄铜头颅模型。",
    "explanation": "teach 后需要名词作宾语；a brass head model 与 once used 把场景锁定为旧式头骨教具。phren-(φρήν 心智) + -o-(连接) + -logy(学科) 即“研究心智住在头骨哪里的学问”，故选 phrenology；phrenic 是形容词不能作 teach 的宾语，phrenitis 与 schizophrenia 是病症，黄铜头颅模型不是用来演示疾病的。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-phren-phrenitis",
    "translation": "高烧不退，扫描显示存在脑炎，这解释了患者为何突然意识混乱。",
    "explanation": "revealed 后需要名词作宾语；The fever climbed 与 sudden confusion 构成“感染—脑部炎症—精神症状”的因果链，scan 提示影像学证据。phren-(φρήν 心·心智，古人以此指脑) + -itis(炎症) 即“心智所在之处发炎”，故选 phrenitis；phrenic 是形容词，phrenology 是伪科学学科，schizophrenia 是慢性精神疾病而非高热影像所见。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-phren-schizophrenia",
    "translation": "刚步入成年，他就被诊断为精神分裂症，并开始了漫长的治疗。",
    "explanation": "a diagnosis of 后需要名词；by early adulthood 指发病年龄，a long course of treatment 说明这是需要长期管理的重性精神疾病。schizo-(σχίζω 劈开) + phren-(φρήν 心智) + -ia(病症状态) 即“心智被劈开来的状态”，故选 schizophrenia；phrenic 是形容词，phrenology 是学科名词，schizophrenic 是形容词，均不能接在 of 之后。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-phren-schizophrenic",
    "translation": "研究跟踪了400名被诊断为精神分裂症的人，并记录他们十年间的就业情况。",
    "explanation": "diagnosed as 后需补足语，且空位前没有冠词，单数可数名词不能直接跟在 as 之后，故必须是形容词；400 people 与 tracked their employment 说明研究对象是患者人群。schizo-(分裂) + phren-(心智) + -ic(与…有关的) 构成 schizophrenic，diagnosed as schizophrenic 是常用临床表述，故选该项；schizophrenia 是名词但缺冠词无法填入，phrenic 指膈、与就业研究无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-soph-sophism",
    "translation": "“没有消息就是好消息”是一句安慰人的诡辩，而不是可靠的规律。",
    "explanation": "is a comforting ____ 中空位是 be 动词后的表语名词，被 a 限定为单数；not a reliable rule 把它与“可靠规律”对立，说明空位是听起来有理、实则站不住的说法。soph-(巧智) + -ism(一套说法) 即“靠聪明包装出来的论点”，故选 sophism；sophistry 是不可数的诡辩术，不能被 a 修饰，sophist 指人，sophisticate 是动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-soph-sophistry",
    "translation": "部长那套关于“创造性会计”的花言巧语，没能骗过委员会里的任何一个人。",
    "explanation": "The minister’s 后需要名词作介词 about 的中心词；fooled no one 说明论证虽巧却无人买账，about “creative accounting” 指向替违规操作辩解的整套说辞。soph-(巧智) + -istry(一套技艺) 即“把巧智当手艺施展”，故选 sophistry；sophism 指单条论点，与“整套论述”不匹配，sophist 指人，sophisticate 是动词。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-soph-sophist",
    "translation": "在古希腊集市上，那位智者派教师收费教年轻人如何在任何争论中取胜。",
    "explanation": "the 后与 charged a fee 之间需要表示人的名词；in the agora 把场景锁定为古希腊广场讲学，teach young men 指其职业内容。soph-(σοφός 智慧、巧智) + -ist(以…为业的人) 即“靠巧智授课谋生的人”，故选 sophist；sophism 与 sophistry 是抽象的说法与技艺，不能 charged a fee，sophisticate 是动词，sophomore 指学生而非教师。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-soph-sophisticate",
    "translation": "实验室不得不改造这项流程，使它能在更小得多的样本上运行。",
    "explanation": "had to 后需要动词，the procedure 是宾语，so that it could run on much smaller samples 说明动作目的是让流程适配更小样本、变得更精细复杂。soph-(巧智、动过手脚) + -istic + -ate(动词) 即“往复杂精密方向改造或动手脚”，故选 sophisticate；sophism / sophistry / sophist / sophomore 均为名词，不能作 had to 的谓语。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-soph-sophomore",
    "translation": "大学把每位二年级学生与一位高年级学长配对，在第一学期提供指导。",
    "explanation": "each 后必须跟名词，with an upper-year mentor 构成“把某类学生与学长配对”的结构，during the first term 指入学适应阶段。soph-(σοφός 聪明) + -more(μωρός 愚笨) 字面“聪明的傻瓜”，正是半生不熟的二年级学生，故选 sophomore；sophism / sophistry / sophist 指诡辩与诡辩家，sophisticate 是动词，都不能跟在 each 之后。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-gno-agnostic",
    "translation": "当被问及宇宙是否有造物主时，她给出的是不可知的回答，而非简单的“是”或“否”。",
    "explanation": "an 后需要形容词修饰 answer，且 an 要求空位以元音音素开头；rather than a yes or no 说明她回避下断言，the universe has a creator 锁定终极问题。a-(不) + gno-(γιγνώσκω 认识) + -stic(…的) 即“不可知的”，agnostic answer 是常见搭配，故选 agnostic；diagnosis 与 prognosis 是名词且不以元音音素开头，physiognomy 指相貌，与造物主问题无关。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-gno-diagnosis",
    "translation": "等待活检结果时，全家都希望诊断能排除癌症。",
    "explanation": "Waiting for the biopsy result 与 would rule out cancer 把空位限定为由活检给出的医学判断，the 后需单数名词。dia-(通过、分辨) + gno-(认识) + -sis(结果) 即“通过分辨而弄清是什么病”，故选 diagnosis；prognosis 是对未来的预测而非当下判明，physiognomy 指面相，anagnorisis 是戏剧术语，三者都不是活检得出的结论。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-gno-prognosis",
    "translation": "考虑到肿瘤的大小，肿瘤科医生给出的预后相当谨慎。",
    "explanation": "offered a guarded ____ 中空位是及物动词的宾语，a 限定为单数名词；the tumour’s size 与 oncologist 说明判断针对疾病将来的走向，guarded 意为“不乐观但留有余地”。pro-(事先) + gno-(知晓) + -sis(结果) 即“提前知道会怎样”，故选 prognosis；diagnosis 是对现状的判明，physiognomy 指面相，anagnorisis 是戏剧术语，均不能被 oncologist 用来“给出”。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-gno-physiognomy",
    "translation": "选角导演过去常依赖面相学，以为一张和善的脸就意味着和善的天性。",
    "explanation": "relied on 后需要名词；once 与 assuming a kindly face meant a kindly nature 说明这是一套已被摒弃的推断习惯。physio-(φύσις 外貌) + gno-(认识) + -my(判断方式) 即“靠外貌认识一个人”，故选 physiognomy；diagnosis 与 prognosis 属医学判断，anagnorisis 是戏剧中的相认，都不能被 casting directors 用来推断天性。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-gno-anagnorisis",
    "translation": "侦探步步为营的询问引出了这部剧的真相大白：管家正是失散多年的继承人。",
    "explanation": "brings about the play’s 后需要名词；冒号后的 the butler is the missing heir 揭示身份反转，play’s 指向戏剧结构术语。ana-(重新) + gno-(认识) + -risis(识别动作) 即“重新认出来”，正是亚里士多德所说的“发现”，故选 anagnorisis；physiognomy 是面相，diagnosis 与 prognosis 属医学，都不能充当剧情转折的名称。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-hept-heptagon",
    "translation": "建筑师选了七边形，这样没有任何一面墙能主导整间会议室。",
    "explanation": "chose 后需要名词，so that no single wall would dominate 说明平面形状被用来分散视觉重心，a 限定为单数。hept-(ἑπτά 七) + -agon(γωνία 角) 即“七个角围成的图形”，故选 heptagon；heptathlon 与 heptathlete 是体育项目与运动员，heptode 与 heptane 是电子元件与化学品，均不能作建筑选型。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-hept-heptathlon",
    "translation": "她通过每周轮换跨栏、铅球和跳高来备战七项全能。",
    "explanation": "trained for the 后需要名词；by rotating through hurdles, shot put and the high jump 列出多个田径项目，说明备战对象是一项综合赛事。hept-(ἑπτά 七) + -athlon(竞赛) 即“由七个项目组成的全能赛”，故选 heptathlon；heptathlete 指人，不能跟在 for the 之后，heptagon 是图形，heptane 是化学品。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-hept-heptathlete",
    "translation": "每一位七项全能选手都必须在短跑和投掷项目上同样出色。",
    "explanation": "Every 后必须是单数可数名词；must be equally strong at sprinting and at throwing 说明此人要同时胜任短跑与投掷两类能力。hept-(七项) + athlete(运动员) 即“参加七项全能的运动员”，故选 heptathlete；heptathlon 指项目本身、不能“擅长短跑”，heptagon 是图形，heptode 是电子管。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-hept-heptode",
    "translation": "这台接收机的前端用一只七极管来放大微弱的输入信号。",
    "explanation": "used a single 后需要名词；to amplify the weak incoming signal 指明该元件的功能是信号放大，front end 锁定无线电接收电路。hept-(七) + -ode(电极管) 即“有七个电极的电子管”，故选 heptode；heptane 是液体燃料，heptagon 是图形，heptathlon 与 heptathlete 属体育，都不能装进接收机。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "questionId": "cloze-hept-heptane",
    "translation": "技术人员在做辛烷值测试前，用庚烷冲洗玻璃器皿。",
    "explanation": "rinse the glassware with 后需要名词；before running the octane test 把场景锁定在燃料实验室，with 引出用作冲洗的试剂。hept-(七) + -ane(烷烃) 即“七个碳的烷烃”，庚烷正是实验室常用溶剂，故选 heptane；heptode 是电子管，heptagon 是图形，heptathlon 与 heptathlete 属体育，均不能用作冲洗试剂。",
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  }
];

export const ROOT_MEMORIES: RootMemoryEntry[] =
  [
  {
    "rootId": "dipl",
    "senses": [
      {
        "sense": "对折盖章的授权文书",
        "gloss": "dipl- + -oma：折叠并盖章的官府文书，近代收窄为学历证书",
        "hook": "古希腊信使怀里的对折介绍信，今天挂在厨房门上就是 diploma",
        "words": [
          "diploma"
        ]
      },
      {
        "sense": "持国书办国事",
        "gloss": "-omacy / -omat：由那张折纸衍生出的政务、职务与说话方式",
        "hook": "大使皮箱里那封对折国书换来的一整套周旋是 diplomacy；把话折一折再说出口是 diplomatic",
        "words": [
          "diplomacy",
          "diplomatic"
        ]
      },
      {
        "sense": "染色体对折成双",
        "gloss": "dipl- + -oid：具有双倍配对结构的生物状态",
        "hook": "体细胞里每条染色体都有孪生兄弟，这样的细胞是 diploid",
        "words": [
          "diploid"
        ]
      },
      {
        "sense": "一只眼看出双份",
        "gloss": "dipl- + -opia：一个物体被看成两份的视力状态",
        "hook": "桌上明明一个杯子，眼前偏偏多出一个透明孪生，就是 diplopia",
        "words": [
          "diplopia"
        ]
      }
    ],
    "memoryHook": "διπλόος / δίπλωμα「双倍·对折」：dipl 是那张被对折的纸——对折盖章是 diploma，持纸办国事是 diplomacy / diplomatic，染色体对折成双是 diploid，一只眼看成两份是 diplopia；一条主线：把“一”折成“二”。",
    "analogies": [
      "diploma 与 diplopia 是 dipl 的“收”与“散”两端：前者是把一张纸对折起来收进手里，后者是把一个物体散看成眼前的两份；纸合上了，眼睛却打开了。",
      "dipl 的“双倍”与 hept 的“七”都是希腊数字词头：diploid 靠 dipl- 把染色体数翻成原来的两倍，heptagon 靠 hept- 把边数数成固定的七；一个算倍数，一个数个数。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "rootId": "phren",
    "senses": [
      {
        "sense": "膈与膈神经",
        "gloss": "phren- + -ic：φρήν 所指的膈，现代医学由此得名",
        "hook": "支配呼吸的那根神经从“心”的位置一路下行，叫 phrenic nerve",
        "words": [
          "phrenic"
        ]
      },
      {
        "sense": "心智住进头骨",
        "gloss": "phren- + -o- + -logy：19 世纪把性格摸在头骨凸起上的伪科学",
        "hook": "医生用手掌在头骨上摸凸起，说这块代表诚实，就是 phrenology",
        "words": [
          "phrenology"
        ]
      },
      {
        "sense": "心脑发炎",
        "gloss": "phren- + -itis：心智所在之处的炎症",
        "hook": "高烧说胡话，古人便说他的 φρήν 烧起来了，即 phrenitis",
        "words": [
          "phrenitis"
        ]
      },
      {
        "sense": "心智被劈开",
        "gloss": "schizo-(分裂) + phren- + -ia / -ic：精神分裂症及其患者",
        "hook": "思维与现实被劈成两半、各说各话是 schizophrenia；描述这个人是 schizophrenic",
        "words": [
          "schizophrenia",
          "schizophrenic"
        ]
      }
    ],
    "memoryHook": "φρήν「心·心智」：phren- 是古希腊人心与魂的所在——往下是膈(phrenic)，摸在头上是颅相学(phrenology)，发炎是脑炎(phrenitis)，被劈开是精神分裂症(schizophrenia / schizophrenic)；“心”有两个地址，医学与玄学各占一个。",
    "analogies": [
      "phrenic 与 phrenology 是 φρήν 的“解剖”与“玄学”两端：-ic 只老实标出“膈的”，-logy 却把心智硬安在头骨凸起上；一个留在医学里，一个进了伪科学史。",
      "phren 的“心”与已落盘的 cardiac 不是一回事：φρήν 在古希腊指膈与心智，card-(kardia) 才指解剖学的心脏；同一个中文“心”，词源上是两栋房子，教学须先划界。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "rootId": "soph",
    "senses": [
      {
        "sense": "靠巧智行骗的说法",
        "gloss": "soph- + -ism / -istry：听起来正确、实则骗人的论点与整套技艺",
        "hook": "“没有证据就是没发生”是一条 sophism；把它当手艺整场施展是 sophistry",
        "words": [
          "sophism",
          "sophistry"
        ]
      },
      {
        "sense": "靠巧智谋生的人",
        "gloss": "soph- + -ist：古代收费教说服术的教师，后转为贬义的诡辩家",
        "hook": "广场上支摊收学费、教“怎么把话说到赢”的那位是 sophist",
        "words": [
          "sophist"
        ]
      },
      {
        "sense": "动过手脚",
        "gloss": "soph- + -istic + -ate：用巧智掺假，或把装置往复杂方向改造",
        "hook": "酒商兑了水还写“陈酿”，那个动作是 sophisticate",
        "words": [
          "sophisticate"
        ]
      },
      {
        "sense": "聪明的傻瓜",
        "gloss": "soph-(σοφός 聪明) + -more(μωρός 愚笨)：半生不熟的二年级学生",
        "hook": "什么都懂一点、又什么都不熟的夹心层，是 sophomore",
        "words": [
          "sophomore"
        ]
      }
    ],
    "memoryHook": "σοφός / σοφία / σόφισμα「智慧·巧智」：soph 是那点聪明劲——用来说谎是 sophism / sophistry，用来谋生是 sophist，用来动手脚是 sophisticate，用来形容半吊子是 sophomore(聪明的傻瓜)；聪明一旦不走正道，就一路滑向诡辩。",
    "analogies": [
      "sophism 与 sophistry 是“一条”与“一套”：sophism 可数，指单个似是而非的论点；sophistry 指施展这套技艺的整体，砍断 sophistry 才能逐条拆穿 sophism。",
      "sophomore 与 agnostic 是词根“自我拆台”的两个方向：soph 把聪明折成“聪明的傻瓜”，gno 根的 agnostic 把认识折成“不可知”；一个聪明得过了头，一个知道得适可而止。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "rootId": "gno",
    "senses": [
      {
        "sense": "不肯下断言",
        "gloss": "a-(不) + gno- + -stic：对终极问题悬置判断",
        "hook": "面对“有没有造物主”，只说“我不知道也无法知道”，就是 agnostic",
        "words": [
          "agnostic"
        ]
      },
      {
        "sense": "向现在看穿",
        "gloss": "dia-(通过、分辨) + gno- + -sis：通过分辨弄清是什么病",
        "hook": "把化验单、影像和症状逐一对照，写下结论的那一刻是 diagnosis",
        "words": [
          "diagnosis"
        ]
      },
      {
        "sense": "向未来看见",
        "gloss": "pro-(事先) + gno- + -sis：提前知道病程会怎么走",
        "hook": "看完片子说出“三个月能下地”，那句话给出 prognosis",
        "words": [
          "prognosis"
        ]
      },
      {
        "sense": "靠外貌认识",
        "gloss": "physio-(外貌) + gno- + -my：凭面相判断性格",
        "hook": "扫一眼脸就断定“这人靠不住”，这套本领是 physiognomy",
        "words": [
          "physiognomy"
        ]
      },
      {
        "sense": "重新认出来",
        "gloss": "ana-(重新) + gno- + -risis：身份或真相被揭破",
        "hook": "俄狄浦斯说出“我就是凶手”的那一句，是 anagnorisis",
        "words": [
          "anagnorisis"
        ]
      }
    ],
    "memoryHook": "γιγνώσκω「认识·知晓」：gno 是那支“弄明白”的笔——不肯断言是 agnostic，向现在看穿是 diagnosis，向未来看见是 prognosis，靠脸认识是 physiognomy，重新认出是 anagnorisis；已落盘的 cognition(认识) 与 precognition(预知) 里也藏着同一支 gno-。",
    "analogies": [
      "diagnosis 与 prognosis 只差一个前缀方向：dia-(通过、分辨) 对准眼前的病，pro-(事先) 对准还没到的结局；同一个 gno，一横一纵。",
      "agnostic 与 sophomore 是两个词根的“自我拆台”：gno 根把“知道”折成“不可知”，soph 根把“聪明”折成“聪明的傻瓜”；一个适可而止，一个聪明过头。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  },
  {
    "rootId": "hept",
    "senses": [
      {
        "sense": "七个角",
        "gloss": "hept- + -agon：七条边围成的平面图形",
        "hook": "数一数凉亭里的长凳正好七条，那是 heptagon",
        "words": [
          "heptagon"
        ]
      },
      {
        "sense": "七场较量",
        "gloss": "hept- + -athlon / -athlete：七个项目组成的全能赛与参赛的人",
        "hook": "两天跑、跳、投七次，熬下来是 heptathlon，做这件事的人是 heptathlete",
        "words": [
          "heptathlon",
          "heptathlete"
        ]
      },
      {
        "sense": "七根引脚",
        "gloss": "hept- + -ode：有七个电极的电子管",
        "hook": "从老收音机里拆下的玻璃管，引脚数出七根，是 heptode",
        "words": [
          "heptode"
        ]
      },
      {
        "sense": "七个碳",
        "gloss": "hept- + -ane：碳链长度为七的烷烃",
        "hook": "标着 C₇H₁₆ 的那瓶透明液体，是 heptane",
        "words": [
          "heptane"
        ]
      }
    ],
    "memoryHook": "ἑπτά「七·七重」：hept- 是数字七的希腊词头——图形数出七边是 heptagon，竞赛凑够七项是 heptathlon / heptathlete，电子管点出七极是 heptode，碳链排到七个是 heptane；hept- 从不表示别的数字，只管“七”。",
    "analogies": [
      "heptathlon 与 heptathlete 是“项目”与“人”的镜像：-athlon 收下七场较量，-athlete 收下做这七场较量的人；记住项目名，人称只换词尾。",
      "hept- 的“七”与 dipl 的“双倍”是两种计数方式：heptagon 把边数数成固定的七，diploid 把染色体数翻成原来的两倍；一个数个数，一个算倍数。"
    ],
    "reviewStatus": "ai-draft",
    "provenance": {
      "generatedBy": "assemble-batch@round6-D15:notes-memory",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "组草稿 data/drafts/group-19.draft.ts（group-19）"
      ]
    }
  }
];
