import type { Provenance, ReviewStatus } from '../src/types/schema';

/**
 * L2 语境填空题解析扩展（app 扩展，schema.ts 冻结）。
 *
 * cloze 题只存英文句子；学习时需要中文翻译 + 理解（语境线索、词性筛选、词根依据）。
 *  - translation：整句中文翻译，空位处填入正确词。
 *  - explanation：为什么是这个词——先讲句法/语境线索，再给词义与词根抓手。
 *
 * 硬约束（validateClozeNotes）：
 *  - questionId 必须命中某道 cloze 题，否则是死数据 → error 阻断。
 *  - translation / explanation 不得为空 → error。
 *  本批次均为 ai-draft → 仅 warning，UI 带参考声明。
 */
export interface ClozeNote {
  questionId: string;
  /** 整句中文翻译（空位处已填入正确词） */
  translation: string;
  /** 理解解析：句法/语境线索 + 词义与词根抓手 */
  explanation: string;
  reviewStatus: ReviewStatus;
  provenance: Provenance;
}

const PV: Provenance = {
  generatedBy: 'ai-draft@rootvocab-round2',
  generatedAt: '2026-11-30T00:00:00Z',
  sources: ['教学法依据：语境线索 + 词性筛选 + 词根拆解；句子与正确词沿用冻结 QUESTIONS 批次'],
};

const PV5: Provenance = {
  generatedBy: 'ai-draft@rootvocab-round5',
  generatedAt: '2026-12-01T00:00:00Z',
  sources: [
    '教学法依据：语境线索 + 词性筛选 + 词根拆解；句子与正确词沿用批次2题库 data/questions.batch2-spect.ts',
  ],
};

export const CLOZE_NOTES: ClozeNote[] = [
  {
    questionId: 'cloze-1',
    translation: '政策制定者仍在努力为新兴产业起草监管规则。',
    explanation:
      '空后是名词 industry，for 之后需要形容词作定语。still struggling to draft rules（还在为起草规则发愁）说明这个行业刚冒头、监管还没跟上——nascent 正是「新兴的、萌芽的」（nat 出生 → 刚出生的）。六个选项里只有 nascent 是形容词，词性先筛掉其余，再用语义锁定。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-2',
    translation: '代代近亲繁殖导致这批圈养狼群退化。',
    explanation:
      'cause ... to 后接动词原形，且 inbreeding（近亲繁殖）的后果必然是负面的——degenerate「退化、堕落」。词根抓手：de-（向下）+ gen（产生）→ 一代不如一代地产生，正是「退化」。干扰项 congenital/prenatal/cognate 都是形容词，词性不符。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-3',
    translation: '末代皇帝死后无嗣，王朝随他一同覆灭。',
    explanation:
      'died without 后接名词；后半句 the dynasty collapsed（王朝覆灭）点明缺的是王位继承人。progeny = 后代、子嗣（pro- 向前 + gen 产生 → 产生出来的下一代），without progeny 即「无后」。选项中只有 progeny 是名词，其余是形容词或动词。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-4',
    translation: '租户应当完全知晓租约中列明的条款。',
    explanation:
      'remain ... of 之间要形容词，固定搭配 be cognizant of = 意识到、知晓。fully 修饰「知晓的程度」，与租约条款这类需要明确知悉的内容搭配。词根抓手：cog(n) = 知道 → cognition 认知、cognizant 知晓的。选项中只有 cognizant 是形容词。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-5',
    translation: '生产商对实验室用乙醇做变性处理，使其无法饮用。',
    explanation:
      'so that 从句点明目的——让乙醇不能喝。denature = 使变性：de-（去掉）+ nature（本性）→ 改变其天然性质；工业酒精与实验室酒精添加变性剂正是这个操作。空处在主语 Manufacturers 之后作谓语，需动词原形；选项里只有 denature 是动词，词性先锁定。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-6',
    translation: '语言是人类认知领域中研究最活跃的方向之一。',
    explanation:
      'of 之后需要名词，domains of human ___（人类……的领域）。cognition = 认知（cog 知道 + -ition 行为过程），语言研究正是认知科学的核心对象。选项中只有 cognition 是名词，其余是形容词或动词。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-7',
    translation: '医生将患者的听力损失归因于一种先天性内耳畸形。',
    explanation:
      '空后 inner-ear malformation（名词短语）需要形容词作定语；hearing loss（听力损失）+ malformation（畸形）属于医学缺陷语域，且是出生即存在的问题 → congenital（con- 一起 + genit 出生 + -al …的：从出生那一刻起就带着）。干扰项全是名词或动词，词性先排除；此处讲医学缺陷用 congenital，讲能力禀赋才用 innate。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-8',
    translation: '为保持实验可控，研究者挑选了一组年龄在 25 至 30 岁之间、高度同质的受试者。',
    explanation:
      '空后 group 需要形容词定语；to keep the experiment controlled（控制变量）要求受试者尽可能一致，aged 25 to 30 也把差异压到最小 → homogeneous（homo- 相同 + gene 种类 + -ous …的：全部同一类）。干扰项词性不符；注意与 heterogeneous 意义相反。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-9',
    translation: '专家组刻意保持多元构成，让经济学家与工程师、艺术家和医生同席。',
    explanation:
      'was 之后作表语需要形容词；deliberately（刻意）+ 经济学家/工程师/艺术家/医生的跨学科名单 → heterogeneous（hetero- 不同 + gene 种类：不同种类混在一起）。与 homogeneous 相反；干扰项是名词或动词，词性先排除。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-10',
    translation: '国际象棋特级大师常把他们对棋局的感觉描述为一种与生俱来的能力，而非训练所得。',
    explanation:
      '空后 ability 需要形容词定语；rather than a trained one（不是练出来的）直接把「天生」与「训练」对立起来 → innate（in- 进入 + nat 出生：生下来就进入生命里的）。此处讲能力禀赋用 innate；讲疾病/缺陷的出生即存在才用 congenital。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-11',
    translation: '该诊所向孕早期的准妈妈免费提供产前维生素。',
    explanation:
      '空后 vitamins 需要形容词定语；expectant mothers（准妈妈）+ first trimester（孕早期）把时间范围锁定在出生之前 → prenatal（pre- 之前 + nat 出生 + -al …的）。干扰项是名词或动词，词性先排除。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-12',
    translation: "英语 winter 与德语 Winter 显然同源，二者都由同一个日耳曼词根传下来。",
    explanation:
      'are 之后作表语需要形容词；两种语言的对应词 + both descending from the same root（同一祖先词根）→ cognate（co- 共同 + gnat 出生：一起出生 = 同宗）。词根是 nat 的古体分词形式；勿与 cog「认识」根的 recognize/cognition 混淆——cognate 讲的是同宗出生。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-13',
    translation: '那位神秘买家全程隐姓埋名，委托代理人出面，好让自己的名字永不出现于拍卖记录。',
    explanation:
      'stayed 之后作表语需要形容词；using an agent + name would never appear（不让人知道身份）→ incognito（in- 不 + cogn 知道 + -ito 状态：不被人认识的）。干扰项是名词或动词，词性先排除；remain/stay incognito 是高频搭配。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-14',
    translation: '怀疑论者把她的预知之说斥为事后巧合。',
    explanation:
      'claim of 后接名词；dismissed as coincidence after the fact（事后说是巧合）说明她声称的是「事先就知道」→ precognition（pre- 预先 + cogn 认识 + -ition 名词：预先认识到）。干扰项全是形容词或动词，词性先排除；词根是 cog「认识」，不是 nat「出生」。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  {
    questionId: 'cloze-15',
    translation: '在这家小餐厅摘下第一颗星之前，只有本地的美食内行知道它。',
    explanation:
      '空在主语位置需要名词；culinary（美食的）+ before it won its first star（成名之前就先知道）→ cognoscenti（cogn 认识 + -enti 人们：特别懂门道的一群人）。意大利语借词，常单复数同形，谓语 knew 用复数形式；干扰项是形容词或动词，词性先排除。',
    reviewStatus: 'ai-draft',
    provenance: PV,
  },
  // ── spect 批次2（第五轮起草）──────────────────────────────
  {
    questionId: 'cloze-spect-circumspect',
    translation: '考虑到该地块的滑坡历史，工程师们对地基设计采取了十分谨慎的方案。',
    explanation:
      'took a _____ approach 中 approach 是名词，空处需要形容词作定语，词性先筛掉 introspection（名词）、suspect（动词）、retrospect（名词）。site history of landslides（滑坡史）是明确的风险信号，安全设计要求处处留心再落脚 → circumspect（circum 四周 + spect 看：四处都看一遍再动手）。',
    reviewStatus: 'ai-draft',
    provenance: PV5,
  },
  {
    questionId: 'cloze-spect-introspection',
    translation: '工作坊让每位参与者交出手机，换取一小时安静的内省时间。',
    explanation:
      'an hour of 后接名词，quiet _____ 需要名词，词性先排除 suspect（动词）、circumspect（形容词）、denature（动词）。交出手机、安静独处的活动指向自我反思 → introspection（intro 向内 + spect 看 + -ion 行为结果：把目光收向自己）。',
    reviewStatus: 'ai-draft',
    provenance: PV5,
  },
  {
    questionId: 'cloze-spect-retrospect',
    translation: '事后看来，委员会最初的谨慎与其说是犹豫，不如说是判断得当。',
    explanation:
      'In _____ 是固定框架，需要名词，词性先排除 circumspect（形容词）、suspect（动词）、nascent（形容词）。looks less like hesitation than good judgment 是对先前决定的当下评价，视角在时间上折返 → in retrospect 事后看来（retro 向后 + spect 看：把目光折回过去）。',
    reviewStatus: 'ai-draft',
    provenance: PV5,
  },
  {
    questionId: 'cloze-spect-suspect',
    translation: '在异常的第三季度报表浮出水面之前，审计人员没有任何理由怀疑存在舞弊。',
    explanation:
      'had no reason to 后接动词原形，词性先排除 introspection（名词）、circumspect（形容词）、retrospect（名词）。misconduct（不当行为）+ until the filings surfaced（线索出现之前没有理由）→ suspect misconduct 怀疑有舞弊（sus- = sub- 暗中 + spect 看：从暗处盯看 = 怀疑）。',
    reviewStatus: 'ai-draft',
    provenance: PV5,
  },
  {
    questionId: 'cloze-spect-prospect',
    translation: '码头长时间罢工的可能性让大宗商品交易员惴惴不安。',
    explanation:
      'The _____ of 后接名词，词性先排除 circumspect（形容词）、prenatal（形容词）、suspect（动词）。unsettled（使不安）说明交易员担心的是未来可能发生的事，a prolonged dock strike 作 of 的宾语即「一种前景」→ prospect（pro 向前 + spect 看：向前看所见的）。',
    reviewStatus: 'ai-draft',
    provenance: PV5,
  },
];
