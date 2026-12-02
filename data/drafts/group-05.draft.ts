import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-1 组草稿 group-05：fac（做·制造 facere）· fic（facere 弱化词干）
 * · struct（建造·堆叠 struere）· man（手 manus）· man-stay（停留·恒在 maneo）
 * ——M4 wave-1 台账切片（25 词，5 根 × 5 词）。
 *
 * 执行序红线（PLAN.md:125）：本文件是**第一步草稿**（ai 语义），机械字段
 * （IPA、词源引文）由 scripts/fetch-etymology.ts 从 Wiktionary 证据抽取，
 * 题目由组装器按模板生成，闸门校验通过后才允许 --sign 签署。
 * 本文件**只含语义层**：verification / ipa / reviewStatus / provenance
 * 不得出现在 DraftWord 中，它们只能由证据层与签署步骤产生。
 *
 * 同族 / 同形异义分流（本组最易错，按 coreImage 严格执行）：
 *  - fac 与 fic 共享 F#4 大池（池 43 + 池 36），台账已按词干形态分流：fac 收
 *    facere 现在 / 分词显形词（facilitate / artifact / facsimile / factitious /
 *    benefactor），fic 只收弱化词干 fic/fec/fect 词（efficient / proficient /
 *    prolific / efficacy / sacrifice）。两根 lemma 均指 facere。
 *  - man 与 man-stay 共享 order 25 大池（池 71），台账已按 coreImage 分流：
 *    man 只收 manus「手」义（manuscript / emancipate / manufacture / manifest /
 *    maneuver）；man-stay 只收 maneo「停留·恒在」义（permanent / immanent /
 *    permanence / manor / mansion）——手义词绝不写入 man-stay，停留义词绝不
 *    写入 man。另有 man-crazy（μαίνομαι 疯狂）、man-flow（manō 流淌）同形异义。
 *  - 本组多词含第二词根（artifact 的 ars、manuscript 的 scribere、sacrifice 的
 *    sacer、manufacture 的 facere 等）：为守住「恰好 1 个 root 词素」红线，
 *    非目标词根按前缀 / 后缀形记录（同 odont 在 orthodontist 的口径），并在
 *    irregularities 注明，待证据层核验。
 *
 * provenance 诚实标注：surface/pos/cefr 逐字沿用 M4 wave-1 台账（Claude 估计，
 * ai-draft）；gloss / 拆解 / 例句 / 搭配 / 助记 / 解析 / 记忆为 Claude 教学语义
 * 起草；frequencyRank / difficulty 按词频常识估填，**无权威源**。
 */

/** fac / fic / struct / man / man-stay 五根同组，cognates 可跨根对照 */
const GROUP25 = [
  'facilitate',
  'artifact',
  'facsimile',
  'factitious',
  'benefactor',
  'efficient',
  'proficient',
  'prolific',
  'efficacy',
  'sacrifice',
  'construct',
  'construction',
  'instruct',
  'obstruct',
  'structure',
  'manuscript',
  'emancipate',
  'manufacture',
  'manifest',
  'maneuver',
  'permanent',
  'immanent',
  'permanence',
  'manor',
  'mansion',
] as const;

/** 已落盘 70 词（批次1 gen/nat/cog ×15 + 批次2 spect ×5 + 组 group-01 ×25 + group-02 ×25） */
const EXISTING70 = [
  'congenital',
  'progeny',
  'homogeneous',
  'heterogeneous',
  'degenerate',
  'nascent',
  'innate',
  'prenatal',
  'cognate',
  'denature',
  'cognizant',
  'incognito',
  'precognition',
  'cognition',
  'cognoscenti',
  'circumspect',
  'introspection',
  'retrospect',
  'suspect',
  'prospect',
  'orthodox',
  'orthodontist',
  'orthopedic',
  'orthographic',
  'orthotic',
  'notice',
  'notify',
  'notion',
  'noble',
  'notorious',
  'innocent',
  'innocuous',
  'nocebo',
  'innocence',
  'nocuous',
  'innovation',
  'innovative',
  'novice',
  'renovation',
  'novitiate',
  'conscience',
  'conscious',
  'conscientious',
  'omniscient',
  'prescient',
  'rescind',
  'scissors',
  'rescission',
  'scissile',
  'scissure',
  'mental',
  'mentality',
  'dementia',
  'memento',
  'dement',
  'measurement',
  'dimension',
  'immense',
  'commensurate',
  'mensuration',
  'evident',
  'providence',
  'invidious',
  'improvident',
  'videlicet',
  'scope',
  'microscope',
  'telescope',
  'periscope',
  'stethoscope',
] as const;

// 运行时断言：上述两池合并即 validate-drafts 的合法 cognates 池（draft-rules §2.8 / §6.5）
const COGNATE_POOL: ReadonlySet<string> = new Set<string>([...EXISTING70, ...GROUP25]);

// ───────────────────────── fac（做·制造，originForm facere） ─────────────────────────

const FAC_WORDS: DraftWord[] = [
  {
    surface: 'facilitate',
    pos: 'v',
    cefr: 'B2',
    gloss: '使…更容易，促进',
    decomposition: [
      { form: 'facil', lemma: 'facere', type: 'root', lang: 'latin', coreImage: '做·制造' },
      { form: 'itate', lemma: '-itāre', type: 'suffix', lang: 'latin', coreImage: '使成为…' },
    ],
    morphemeGloss:
      'facil(做得动、容易，facere 派生形容词) + -itate(使…)：把某件事变得做得动 → 使…更容易、促进',
    mnemonic:
      'fac(做) + -itate(使…)：把挡在流程中间的石头搬开——facilitate the process 就是「让流程走得动」',
    examples: [
      {
        en: 'The new payment gateway should facilitate purchases for customers abroad.',
        zh: '新的支付网关应当方便海外顾客购物。',
      },
    ],
    collocations: ['facilitate discussion', 'facilitate learning', 'facilitate the process'],
    synonyms: ['ease', 'promote', 'enable'],
    antonyms: ['hinder', 'obstruct'],
    cognates: ['artifact', 'facsimile', 'factitious', 'benefactor'],
    irregularities: [
      'root-teaching-required：facilitate 是 fac「做」根的 B2 高频入口——facil(做得动 → 容易) + -itate(使…) 把「做」变成「让别人做得动」，学生由此第一次看到 fac 不只在 factory 里，还能直接「促进」一件事。',
      '词干说明：facil- 是 facere 的形容词化词干(facilis 容易的)，与本组 fic 根的 efficient / efficacy 所走的弱化词干 fic 并列——同属 facere，拼写不同词干，见 RootDefinition.assimilationNotes。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'artifact',
    pos: 'n',
    cefr: 'B2',
    gloss: '人工制品，手工艺品',
    decomposition: [
      { form: 'art', lemma: 'ars', type: 'prefix', lang: 'latin', coreImage: '技艺·加工' },
      {
        form: 'fact',
        lemma: 'facere',
        type: 'root',
        lang: 'latin',
        coreImage: '做·制造',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'art(技艺，ars) + fact(做出来的，facere 分词词干)：靠技艺做出来的东西 → 人工制品、手工艺品',
    mnemonic:
      'art(技艺) + fact(做)：博物馆里标着「手工」的那只陶罐——凡不是天生的、是被人做出来的，都是 artifact',
    examples: [
      {
        en: 'The bronze mirror was the finest artifact recovered from the burial mound.',
        zh: '那面青铜镜是从墓丘中出土的最精美的人工制品。',
      },
    ],
    collocations: ['a priceless artifact', 'cultural artifacts', 'excavated artifacts'],
    synonyms: ['relic', 'object', 'antiquity'],
    cognates: ['facsimile', 'factitious', 'manufacture', 'manuscript'],
    irregularities: [
      'root-teaching-required：artifact 是 fac 根「做出来的东西」的实物锚点——art(技艺) + fact(做出的，facere 分词词干) 字面「技艺做成之物」，把 fac「制造」从动词落到一件可触摸的展品上。',
      '双词素记录口径：art 源自 ars「技艺」是独立词根，为守住「恰好 1 个 root 词素」按前缀形记录（同 odont 在 orthodontist 的口径）；本词唯一 root 是 fact，词源取自拉丁 arte factum「技艺做成的」，待证据层核验。',
      '同头词防混：artifact 的 art- 是「技艺」，artifice(诡计) 的后半 -fice 走本组 fic 弱化词干——同头不同根，artifice 未入本组台账，不入 cognates。',
    ],
    frequencyRank: 11000,
    difficulty: 2,
  },
  {
    surface: 'facsimile',
    pos: 'n',
    cefr: 'C1',
    gloss: '摹本，传真副本，复制品',
    decomposition: [
      { form: 'fac', lemma: 'facere', type: 'root', lang: 'latin', coreImage: '做·制造' },
      { form: 'sim', lemma: 'similis', type: 'prefix', lang: 'latin', coreImage: '相同·相似' },
      { form: 'ile', lemma: '-ile', type: 'suffix', lang: 'latin', coreImage: '…之物' },
    ],
    morphemeGloss:
      'fac(做) + sim(相同，similis) + -ile(…之物)：做得一模一样的那件东西 → 摹本、传真副本',
    mnemonic:
      'fac(做) + sim(像)：印刷术之前没有复印机，文书官照着原稿「做一份像的」——facsimile 就是传真 / 摹本',
    examples: [
      {
        en: 'The archive digitised a facsimile of the medieval manuscript for public viewing.',
        zh: '档案馆把那份中世纪手稿的摹本数字化，供公众阅览。',
      },
    ],
    collocations: ['an exact facsimile', 'a facsimile of the original', 'send a facsimile'],
    synonyms: ['replica', 'copy', 'reproduction'],
    cognates: ['artifact', 'factitious', 'benefactor', 'manuscript'],
    irregularities: [
      '构词拆读：fac(做) + simil(像) = make alike，字面「做成一样的」；-ile 在此是「…之物」的名词后缀（同 codicile 手抄本的 -ile 口径），不是 facile(容易的) 的形容词后缀。',
      '缩写渊源：fax 就是 facsimile 的截短形——传真机传真(fax)的字面意思仍是「做一份像的」，两词同根同义、一长一短。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'factitious',
    pos: 'adj',
    cefr: 'C2',
    gloss: '人工做成的，虚假的',
    decomposition: [
      {
        form: 'fact',
        lemma: 'facere',
        type: 'root',
        lang: 'latin',
        coreImage: '做·制造',
        stemVariant: 'participle',
      },
      { form: 'itious', lemma: '-icius', type: 'suffix', lang: 'latin', coreImage: '由…构成的' },
    ],
    morphemeGloss:
      'fact(做出来的，facere 分词词干) + -itious(由…构成的)：不是长出来的、是做出来的 → 人工的、虚假的',
    mnemonic:
      'fact(做) + itious：需求被曝是「artificial 人造」的丑闻——factitious 强调那股热乎气是刻意造出来的假',
    examples: [
      {
        en: "Investigators found that the surge in demand had been factitious, propped up by the seller's own orders.",
        zh: '调查人员发现需求激增是人为造出来的，靠卖方自己的订单在撑。',
      },
    ],
    collocations: ['factitious demand', 'a factitious air of calm', 'factitious enthusiasm'],
    synonyms: ['artificial', 'contrived', 'fake'],
    antonyms: ['genuine', 'natural'],
    cognates: ['artifact', 'facsimile', 'benefactor'],
    irregularities: [
      '词干形态：fact- 是 facere 的分词词干(factus)，与 artifact / benefactor 同形同源——三个词的 -fact- 都指向「做出来」，教学可并排对照。',
      '语义方向：factitious 的「假」不是 wicked(邪恶的)，而是 made-up(造出来的)——回指 fac「制造」本义，比 artificial 多一层「刻意为之」。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
  {
    surface: 'benefactor',
    pos: 'n',
    cefr: 'C1',
    gloss: '恩人，捐助者',
    decomposition: [
      { form: 'bene', lemma: 'bene', type: 'prefix', lang: 'latin', coreImage: '好·善' },
      {
        form: 'fact',
        lemma: 'facere',
        type: 'root',
        lang: 'latin',
        coreImage: '做·制造',
        stemVariant: 'participle',
      },
      { form: 'or', lemma: '-or', type: 'suffix', lang: 'latin', coreImage: '做…的人' },
    ],
    morphemeGloss:
      'bene-(做好事) + fact(做，facere 分词词干) + -or(做…的人)：做好事的人 → 恩人、捐助者',
    mnemonic:
      'bene(好) + fact(做) + or(人)：给图书馆捐楼、还愿意留名的那位，就是 benefactor',
    examples: [
      {
        en: 'The new science wing was funded by an anonymous benefactor.',
        zh: '新建的科学楼由一位匿名捐助者出资。',
      },
    ],
    collocations: ['an anonymous benefactor', 'a generous benefactor', 'benefactor of the museum'],
    synonyms: ['patron', 'donor', 'sponsor'],
    cognates: ['facilitate', 'artifact', 'factitious', 'sacrifice'],
    irregularities: [
      '构词对照：benefactor 的 fact 同样是 facere 分词词干(fact)；同族 malefactor(作恶者) 用同一 -fact- 结构，mala(坏) 对 bene(好)——bene- 方向决定褒贬。',
      '近义分家：benefactor(施恩者) 与 donor(捐赠者) 词源不同——前者强调「做好事」的行为(bene + fact)，后者只指「给出」之物，本词以 fac「做善事」为锚。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
];

const FAC_CLOZE: DraftCloze[] = [
  {
    wordId: 'facilitate',
    sentence:
      'The new self-checkout lanes should ______ purchases for commuters who only buy a coffee and a pastry.',
  },
  {
    wordId: 'artifact',
    sentence:
      'The bronze vessel was the most complete ______ recovered from the tomb, though the paint had faded.',
  },
  {
    wordId: 'facsimile',
    sentence:
      'Before the original scroll was locked away, the curator commissioned a full-size ______ for researchers to study.',
  },
  {
    wordId: 'factitious',
    sentence:
      "Auditors concluded that the sudden spike in orders was ______, engineered by the supplier's own front companies.",
  },
  {
    wordId: 'benefactor',
    sentence:
      'The university named its new library wing after the ______ who paid for the entire renovation.',
  },
];

const FAC_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'facilitate',
    translation: '新的自助结账通道应当让只买一杯咖啡和一份糕点的通勤者购物更方便。',
    explanation:
      '______ 在 should 之后作动词原形，需要动词；for commuters who only buy a coffee and a pastry(给只买一杯咖啡一份糕点的通勤者) 说明要解决的是「排长队买小件」的门槛问题，缺的是「使…更容易」。facil(做得动 → 容易，facere 派生形容词) + -itate(使…)：把流程变得做得动，即 facilitate。speed up(加快) 只强调速度、不降低排队门槛；simplify(简化) 指步骤变少，而语境是自助通道这一「少花时间」的便利；permit(允许) 只表许可、不含便利义，故选 facilitate。',
  },
  {
    wordId: 'artifact',
    translation: '那只青铜器是墓中出土的最完整的人工制品，只是彩绘已经褪色。',
    explanation:
      '______ 在 the most complete 之后作中心名词，需要名词；recovered from the tomb(从墓中出土) 与 the bronze vessel(那只青铜器) 指明它是一件古代器物，缺的是「人工制造的器物」这一总称。art(技艺，ars) + fact(做出来的，facere 分词词干)：靠技艺做成的东西，即 artifact。relic(遗物) 强调遗留年代、不区分天然与人造；torso(躯干雕像) 义项过窄且与 vessel 不符；vessel(器皿) 是本句已出现的类别词、不能回填自身类别，故选 artifact。',
  },
  {
    wordId: 'facsimile',
    translation: '在原卷轴被封存之前，馆长委托制作了一份等大的摹本供研究人员研习。',
    explanation:
      '______ 在 a full-size 之后作中心名词，需要名词；before the original scroll was locked away(在原卷轴被封存前) 与 for researchers to study(供研究人员研习) 说明原作将不再公开，需要一件可供日常研究的替代品。fac(做) + sim(相同，similis) + -ile(…之物)：做得一模一样的那件东西，即 facsimile。copy(副本) 语义可用但不体现「做得像原作」的词根抓手，且本题考 fac + sim 的构词；scan(扫描件) 指电子版、不能说 full-size；carbon copy(复写件) 依赖复写纸、不适用于卷轴，故选 facsimile。',
  },
  {
    wordId: 'factitious',
    translation: '审计师得出结论，订单的突然激增是人为造出来的，由供应商自己的空壳公司一手策划。',
    explanation:
      '______ 在 was 之后作表语，需要形容词；engineered by the supplier\'s own front companies(由供应商自己的空壳公司策划) 点明这波增长不是真实需求，而是被造出来的。fact(做出来的，facere 分词词干) + -itious(由…构成的)：刻意做出来的，即 factitious。artificial(人造的) 义近但本题考 fact- 词根，且 artificial 只标「非天然」、不强调造假意图；genuine(真实的) 方向相反；unstable(不稳定的) 只描述波动、不判断真伪，故选 factitious。',
  },
  {
    wordId: 'benefactor',
    translation: '大学以那位出资完成全部翻修的捐助者的名字，为新图书馆侧翼命名。',
    explanation:
      '______ 在 The 与 who paid for 之间作中心名词，需要名词；paid for the entire renovation(出资完成全部翻修) 说明此人提供了资金，named ... after(以…命名) 说明校方要致谢。bene(好) + fact(做) + -or(做…的人)：做好事的人，即 benefactor。donor(捐赠者) 只指捐出款项或物品、不含「恩人」的褒扬色彩；founder(创立者) 指创办机构的人、与 paying for a renovation 不符；patron(赞助人) 偏长期艺术赞助，语境是一次性翻修出资，故选 benefactor。',
  },
];

const FAC_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '使…做成·促进',
      gloss: '把难做的事变容易：促进、便利',
      hook: 'facil(做得动) + -itate(使…)：把挡路的石头搬开，让流程走得动',
      words: ['facilitate'],
    },
    {
      sense: '做成之物·虚假造物',
      gloss: '靠技艺做出的成品，以及刻意做出的假',
      hook: 'art(技艺) + fact(做) = 人工制品；fac + sim(像) = 摹本；fact + itious = 人工造出来的假',
      words: ['artifact', 'facsimile', 'factitious'],
    },
    {
      sense: '做好事的人',
      gloss: 'bene(好) + fact(做) + -or(人)：施恩者',
      hook: '给图书馆捐楼、还留名的那位 benefactor，把 fac「做」的方向转向善',
      words: ['benefactor'],
    },
  ],
  memoryHook:
    'facere「做」：fac 是「做」的现在 / 分词显形词干——让别人做得动(facilitate)、做出的成品(artifact)、做得像的摹本(facsimile)、做出来的假(factitious)、做好事的人(benefactor)。',
  analogies: [
    'fac 与 fic 是同一动词 facere 的两个词干：fac 走现在 / 分词显形(facilitate, factitious)，fic 走弱化词干(efficient, efficacy)——同族两形，见 RootDefinition.assimilationNotes「fac → fic」。',
    'fac「做」与 struct「建造」同属 action-making 家族：facere 是「做出一件东西」，struere 是「一块块堆起来」——手工品与摹本靠 fac，桥梁与大楼靠 struct。',
  ],
};

// ───────────────── fic（做·制造，facere 弱化词干 fic/fec/fect） ─────────────────

const FIC_WORDS: DraftWord[] = [
  {
    surface: 'efficient',
    pos: 'adj',
    cefr: 'B2',
    gloss: '效率高的，能干的',
    decomposition: [
      { form: 'ef', lemma: 'ex', type: 'prefix', lang: 'latin', coreImage: '向外·彻底' },
      { form: 'fic', lemma: 'facere', type: 'root', lang: 'latin', coreImage: '做·制造' },
      { form: 'ient', lemma: '-iens', type: 'suffix', lang: 'latin', coreImage: '正在…的' },
    ],
    morphemeGloss:
      'ef-(=ex- 彻底) + fic(做，facere 弱化词干) + -ient(正在…的)：把事情彻底做出来的 → 效率高的、能干的',
    mnemonic:
      'ef(彻底) + fic(做)：一小时干完别人一天的活——efficient 的反面是 busy(忙) 却不产出',
    examples: [
      {
        en: 'The new sorting line is far more efficient than the manual process it replaced.',
        zh: '新的分拣线比它取代的人工流程高效得多。',
      },
    ],
    collocations: ['an efficient way', 'highly efficient', 'efficient use of time'],
    synonyms: ['effective', 'productive', 'economical'],
    antonyms: ['inefficient', 'wasteful'],
    cognates: ['efficacy', 'proficient', 'prolific', 'facilitate'],
    irregularities: [
      'root-teaching-required：efficient 是 fic 根的 B2 高频入口——ef-(彻底) + fic(做) + -ient(正在…的) 把「把事做出来」凝成一个日常形容词，由此引出同族 efficacy(功效)、proficient(熟练)，是弱化词干 fic 第一次进入学生视野。',
      '拼读提示：efficient 的 ef- 是 ex- 在 f 前的同化形，双写 f 把「彻底」藏进拼写里——ef- 与 fic 同现，正是 facere 弱化词干的典型信号。',
    ],
    frequencyRank: 3500,
    difficulty: 1,
  },
  {
    surface: 'proficient',
    pos: 'adj',
    cefr: 'C1',
    gloss: '熟练的，精通的',
    decomposition: [
      { form: 'pro', lemma: 'pro', type: 'prefix', lang: 'latin', coreImage: '向前·在前' },
      { form: 'fic', lemma: 'facere', type: 'root', lang: 'latin', coreImage: '做·制造' },
      { form: 'ient', lemma: '-iens', type: 'suffix', lang: 'latin', coreImage: '正在…的' },
    ],
    morphemeGloss:
      'pro-(向前) + fic(做，facere 弱化词干) + -ient(正在…的)：能一直往前做下去的 → 熟练的、精通的',
    mnemonic:
      'pro(向前) + fic(做)：新手磕磕绊绊，proficient 是能一路「做下去」不停顿的那个人',
    examples: [
      {
        en: 'By her second year she was proficient enough to train the new intake.',
        zh: '到第二年，她已足够熟练，可以培训新入职的员工。',
      },
    ],
    collocations: ['proficient in English', 'proficient with tools', 'become proficient at'],
    synonyms: ['skilled', 'adept', 'competent'],
    antonyms: ['incompetent', 'amateurish'],
    cognates: ['efficient', 'efficacy', 'prolific'],
    irregularities: [
      '搭配分介词：proficient in(语言 / 学科) 对 proficient with(工具)——同一词根 fic「做」落在不同对象上，介词由对象决定，不是词义差别。',
      '与 efficient 分家：efficient 比较投入产出(省)，proficient 描述技能水平(熟)——都含「把事做出来」，一个算账，一个看手上功夫。',
    ],
    frequencyRank: 14000,
    difficulty: 2,
  },
  {
    surface: 'prolific',
    pos: 'adj',
    cefr: 'C1',
    gloss: '多产的，丰富的',
    decomposition: [
      { form: 'prol', lemma: 'proles', type: 'prefix', lang: 'latin', coreImage: '后代·子嗣' },
      { form: 'ific', lemma: 'facere', type: 'root', lang: 'latin', coreImage: '做·制造' },
    ],
    morphemeGloss:
      'prol-(后代，proles) + -ific(使…产生，facere)：不断生出后代的 → 多产的、丰富的',
    mnemonic:
      'prol(子嗣) + ific(做出来)：一位写了二十本小说的作家，像一户不断添丁的人家——prolific',
    examples: [
      {
        en: 'The prolific composer wrote a new string quartet almost every winter.',
        zh: '这位多产的作曲家几乎每年冬天都写出一部新的弦乐四重奏。',
      },
    ],
    collocations: ['a prolific writer', 'prolific output', 'a prolific period'],
    synonyms: ['productive', 'fertile', 'abundant'],
    antonyms: ['barren', 'unproductive'],
    cognates: ['proficient', 'efficient', 'efficacy', 'sacrifice'],
    irregularities: [
      '词源分层：prolific 的 -ific 来自 facere「做·产生」，前半 prol- 是 proles「后代」的词干——本词按台账归 fic 根，prol- 作前缀形记录，词根义「使…产生」不变，待证据层核验。',
      '语义跨度：从「多生子嗣」到「作品多产」是同一 -ific「使之产生」的语域迁移——生物学与文艺批评共用一个 facere。',
    ],
    frequencyRank: 15500,
    difficulty: 2,
  },
  {
    surface: 'efficacy',
    pos: 'n',
    cefr: 'C1',
    gloss: '功效，效力',
    decomposition: [
      { form: 'ef', lemma: 'ex', type: 'prefix', lang: 'latin', coreImage: '向外·彻底' },
      { form: 'fic', lemma: 'facere', type: 'root', lang: 'latin', coreImage: '做·制造' },
      { form: 'acy', lemma: '-ācia', type: 'suffix', lang: 'latin', coreImage: '性质·状态名词' },
    ],
    morphemeGloss:
      'ef-(彻底) + fic(做，facere 弱化词干) + -acy(性质名词)：能被彻底做出来的那种力量 → 功效、效力',
    mnemonic:
      'effic(彻底做) + acy(状态)：疫苗到底有没有 efficacy——打了管不管用，靠数据说话',
    examples: [
      {
        en: "Trials measured the vaccine's efficacy against the new variant at just over sixty per cent.",
        zh: '试验测得该疫苗对新变种的功效略高于百分之六十。',
      },
    ],
    collocations: ['the efficacy of', 'clinical efficacy', 'demonstrate efficacy'],
    synonyms: ['effectiveness', 'potency', 'power'],
    cognates: ['efficient', 'proficient', 'prolific', 'sacrifice'],
    irregularities: [
      '近义分家：efficacy(功效，试验中测得的效力) 与 effect(效果，实际发生的结果) 词源同出 effic-，testing / trial 语境只用 efficacy——一个谈能不能，一个谈有没有。',
      '与 efficient 对照：efficient 是「做事省」(投入产出)，efficacy 是「作用灵」(剂量与疗效)——ef- + fic 同构，比较对象不同。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'sacrifice',
    pos: 'n',
    cefr: 'B2',
    gloss: '牺牲；祭品，祭祀',
    decomposition: [
      { form: 'sacri', lemma: 'sacer', type: 'prefix', lang: 'latin', coreImage: '神圣·奉献' },
      { form: 'fic', lemma: 'facere', type: 'root', lang: 'latin', coreImage: '做·制造' },
      { form: 'e', lemma: '-e', type: 'suffix', lang: 'other', coreImage: '词尾' },
    ],
    morphemeGloss:
      'sacr-(神圣，sacer) + -fic(做，facere 弱化词干)：把东西做成献给神的 → 祭祀、祭品；引申为付出代价 → 牺牲',
    mnemonic:
      'sacr(神圣) + fic(做)：古代把羊「做成献礼」放上祭坛；今天 sacrifice a weekend 就是把周末「献出去」',
    examples: [
      {
        en: 'She was unwilling to sacrifice her health for the promotion.',
        zh: '她不愿为了升职牺牲健康。',
      },
    ],
    collocations: ['make a sacrifice', 'sacrifice for', 'a huge sacrifice'],
    synonyms: ['forfeit', 'give up'],
    antonyms: ['gain', 'keep'],
    cognates: ['efficient', 'proficient', 'efficacy', 'benefactor'],
    irregularities: [
      'root-teaching-required：sacrifice 是 fic 根唯一进入 B2 的生活词——把 sacr-(神圣) + fic(做) 讲成「做成献礼」，学生才能理解现代义 sacrifice(牺牲) 不是词源突变，而是「把自己的一份献出去」。',
      '双词素记录与兼类：sacr- 源自 sacer「神圣的」是独立词根，按前缀形记录、本词唯一 root 是 fic；台账冻结为 n，但 sacrifice 在英语中高频兼作 v(sacrifice time / health)，题面按名词位出。',
    ],
    frequencyRank: 5500,
    difficulty: 1,
  },
];

const FIC_CLOZE: DraftCloze[] = [
  {
    wordId: 'efficient',
    sentence:
      'The revised timetable lets the depot move twice as many parcels with the same number of vans — a far more ______ system.',
  },
  {
    wordId: 'proficient',
    sentence:
      'After six months on the river, she was ______ enough with the tiller to handle the boat alone in fog.',
  },
  {
    wordId: 'prolific',
    sentence:
      'The ______ screenwriter sold three scripts in a single year and still found time to write novels.',
  },
  {
    wordId: 'efficacy',
    sentence:
      "The trial measured the drug's ______ against the resistant strain, not its effect on healthy volunteers.",
  },
  {
    wordId: 'sacrifice',
    sentence:
      'He treated the weekend as a small ______, giving up fishing to help his sister move house.',
  },
];

const FIC_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'efficient',
    translation: '修改后的时刻表让该场站用同样数量的货车运送两倍的包裹——这套系统效率高得多。',
    explanation:
      '______ 在 a far more 之后修饰 system，需要形容词；twice as many parcels with the same number of vans(同样车辆运两倍包裹) 是典型的「投入不变、产出翻倍」，缺的是「效率高的」。ef-(=ex- 彻底) + fic(做) + -ient(正在…的)：把事情彻底做出来的，即 efficient。effective(有效的) 只说达成目标、不比较投入产出；busy(忙碌的) 与 productive(多产的) 都不隐含「用更少资源」；sustainable(可持续的) 指长期可维持，故选 efficient。',
  },
  {
    wordId: 'proficient',
    translation: '在河上干了六个月后，她对舵柄已经足够熟练，能在雾中独自驾船。',
    explanation:
      '______ 在 was 与 enough 之间作表语，需要形容词；to handle the boat alone in fog(能在雾中独自驾船) 说明她已具备独立操作的技能水平。pro-(向前) + fic(做) + -ient(正在…的)：能一路做下去、不停顿的，即 proficient。skilled(有技巧的) 不接 enough with 结构、也不强调持续操作的熟练程度；experienced(有经验的) 指经历多寡、与操作能力无必然联系；talented(有天赋的) 指先天禀赋，与六个月训练的语境矛盾，故选 proficient。',
  },
  {
    wordId: 'prolific',
    translation: '那位多产的编剧一年内卖出了三个剧本，还抽空写小说。',
    explanation:
      '______ 在 screenwriter 之前作定语，需要形容词；three scripts in a single year and still ... novels(一年三个剧本还写小说) 说明产出数量远超常人。prol-(后代，proles) + -ific(使…产生，facere)：不断生出作品的，即 prolific。productive(多产的) 语义可用但不体现 -fic 词根，本题考 proles + facere 的构词；successful(成功的) 与数量无关；fast(快的) 强调速度、而非总量，故选 prolific。',
  },
  {
    wordId: 'efficacy',
    translation: '试验测的是该药物对耐药菌株的功效，而不是它对健康志愿者的效果。',
    explanation:
      "______ 在 the drug's 之后作中心名词，需要名词；measured(测得) 与 against the resistant strain(针对耐药菌株) 指出这是在受控条件下取得的效力数据。ef-(彻底) + fic(做) + -acy(性质名词)：能被彻底做出来的那种力量，即 efficacy。effect(效果) 指实际发生的结果、与 measured 的试验口径不符；efficiency(效率) 指投入产出比、不用于药效；potency(药效强度) 指强度而非综合效力，故选 efficacy。",
  },
  {
    wordId: 'sacrifice',
    translation: '他把那个周末当作一次小小的付出，放弃钓鱼去帮姐姐搬家。',
    explanation:
      '______ 在 a small 之后作中心名词，需要名词；giving up fishing(放弃钓鱼) 与 to help his sister move house(去帮姐姐搬家) 说明他为别人放弃了自己的安排。sacr-(神圣，sacer) + -fic(做)：把属于自己的东西做成献出去的，即 sacrifice。loss(损失) 只强调失去、不含「为他人付出」的语义；cost(代价) 指客观花费、无主动让予义；offering(供品) 只保留祭祀本义、不能用于放弃休闲，故选 sacrifice。',
  },
];

const FIC_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '彻底做成·高效',
      gloss: 'ex/fic 把事情做出来：效率与功效',
      hook: 'ef(彻底) + fic(做)：一小时干完一天的活(efficient)，试验测出的效力(efficacy)',
      words: ['efficient', 'efficacy'],
    },
    {
      sense: '往前做成·熟练与多产',
      gloss: 'pro/fic 做得下去、生得出来：熟练、多产',
      hook: 'pro(向前) + fic(做)：一路做不停(proficient)；proles(后代) + fic：不断生出作品(prolific)',
      words: ['proficient', 'prolific'],
    },
    {
      sense: '做成献礼·牺牲',
      gloss: 'sacr(神圣) + fic(做)：把属于自己的献出去',
      hook: '把羊做成献礼(sacrifice 本义) → 今天把周末「献」出去帮人搬家',
      words: ['sacrifice'],
    },
  ],
  memoryHook:
    'fic 是 facere 的弱化词干：ef + fic(彻底做出) → efficient / efficacy，pro + fic(做得下去 / 生得出来) → proficient / prolific，sacr + fic(做成献礼) → sacrifice。',
  analogies: [
    'fic 与 fac 同族异形：facilitate 的 facil 与 artifact 的 fact 来自 facere 的显形词干，efficient 的 fic 是它的弱化形——同义「做」，拼写不同词干，两根台账分列、词源同族。',
    'sacrifice 与 benefactor 对照：都含 facere 的影子，一个把东西献出去(sacr + fic)，一个为别人做好事(bene + fact)——facere 的两个方向，一取一予。',
  ],
};

// ──────────────────────── struct（建造·堆叠，originForm struere） ────────────────────────

const STRUCT_WORDS: DraftWord[] = [
  {
    surface: 'construct',
    pos: 'v',
    cefr: 'B2',
    gloss: '建造，构筑；创立（理论）',
    decomposition: [
      { form: 'con', lemma: 'con', type: 'prefix', lang: 'latin', coreImage: '共同·一起' },
      {
        form: 'struct',
        lemma: 'struere',
        type: 'root',
        lang: 'latin',
        coreImage: '建造·堆叠',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'con-(一起) + struct(建造，struere 分词词干)：把材料堆到一起 → 建造、构筑',
    mnemonic:
      'con(一起) + struct(堆)：砖一块块摞起来——construct a bridge 造桥；理论也可以 construct(建构)',
    examples: [
      {
        en: 'The city plans to construct a pedestrian bridge over the canal by next spring.',
        zh: '该市计划在明年春天前在运河上建一座步行桥。',
      },
    ],
    collocations: ['construct a building', 'construct an argument', 'construct a model'],
    synonyms: ['build', 'erect', 'assemble'],
    antonyms: ['demolish', 'destroy'],
    cognates: ['construction', 'instruct', 'obstruct', 'structure'],
    irregularities: [
      'root-teaching-required：construct 是 struct 根的动词入口——con-(一起) + struct(堆叠) 呈现「一块块堆上去」的建造过程，由此引出名词 construction、教学义 instruct(往头脑里建)，一根贯穿三个词性。',
      '词干说明：struct 是 struere 的分词词干(struere → structus)，所以 construct / structure / construction 共享 struct 而非原形 stru——originForm 已声明「分词 structus」。',
    ],
    frequencyRank: 6500,
    difficulty: 1,
  },
  {
    surface: 'construction',
    pos: 'n',
    cefr: 'B2',
    gloss: '建造，施工；建筑物',
    decomposition: [
      { form: 'con', lemma: 'con', type: 'prefix', lang: 'latin', coreImage: '共同·一起' },
      {
        form: 'struct',
        lemma: 'struere',
        type: 'root',
        lang: 'latin',
        coreImage: '建造·堆叠',
        stemVariant: 'participle',
      },
      { form: 'ion', lemma: '-iō', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'con-(一起) + struct(建造) + -ion(行为·结果名词)：把东西堆到一起这件事或其结果 → 建造、施工、建筑物',
    mnemonic:
      'construct(建) + ion(这件事)：工地围挡上那行字 construction site——建造这件事本身',
    examples: [
      {
        en: 'The construction of the new terminal delayed every flight for a week.',
        zh: '新航站楼的施工使所有航班延误了一周。',
      },
    ],
    collocations: ['under construction', 'construction work', 'road construction'],
    synonyms: ['building', 'erection', 'assembly'],
    antonyms: ['demolition'],
    cognates: ['construct', 'instruct', 'obstruct', 'structure'],
    irregularities: [
      'root-teaching-required：construction 是 struct 根最高频的名词锚点——under construction(施工中) 是学生最先遇到的整块短语，用它把 struct「堆叠」意象固定下来，再迁移到 obstruct / instruct 才有落脚点。',
      '义项跨度：「建造 / 施工」(过程) 与「建筑物」(结果) 同源——-ion 同时标记行为与结果，回指 struct「堆起来」。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'instruct',
    pos: 'v',
    cefr: 'B2',
    gloss: '指导，教授；指示',
    decomposition: [
      { form: 'in', lemma: 'in', type: 'prefix', lang: 'latin', coreImage: '进入·向内' },
      {
        form: 'struct',
        lemma: 'struere',
        type: 'root',
        lang: 'latin',
        coreImage: '建造·堆叠',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'in-(进入、向内) + struct(建造，struere 分词词干)：在某人头脑里搭建知识结构 → 指导、教授、指示',
    mnemonic:
      'in(往里) + struct(建)：师傅把门道一点点「建」进学徒脑子里——instruct sb to do 就是给出一套做法',
    examples: [
      {
        en: 'Experienced mentors instruct new staff on emergency procedures during their first week.',
        zh: '有经验的导师在新员工入职第一周就指导他们掌握应急流程。',
      },
    ],
    collocations: ['instruct sb to do', 'instruct students in', 'well-instructed'],
    synonyms: ['teach', 'direct', 'coach'],
    antonyms: ['mislead'],
    cognates: ['construct', 'construction', 'obstruct', 'structure'],
    irregularities: [
      'root-teaching-required：instruct 是 struct 根从「建实物」跨到「建知识」的桥——in-(向内) + struct(建)：把结构建进别人脑子里，就是 instruct(指导)，学生由此理解同一个词根既能砌砖也能授课。',
      '义项分层：instruct 学科 / 技能(教授) 与 instruct sb to(指示) 同源——都是「往某人脑中放入一套做法」，前者装知识，后者装指令。',
    ],
    frequencyRank: 7000,
    difficulty: 1,
  },
  {
    surface: 'obstruct',
    pos: 'v',
    cefr: 'B2',
    gloss: '阻挡，阻塞',
    decomposition: [
      { form: 'ob', lemma: 'ob', type: 'prefix', lang: 'latin', coreImage: '朝向·迎面' },
      {
        form: 'struct',
        lemma: 'struere',
        type: 'root',
        lang: 'latin',
        coreImage: '建造·堆叠',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'ob-(朝向、迎面) + struct(建造，struere 分词词干)：在路的正对面堆起东西 → 挡住、阻塞',
    mnemonic:
      'ob(迎面) + struct(堆)：把一车砖倒在路中间——obstruct the view 挡住视线，obstruct the flow 堵住人流',
    examples: [
      {
        en: 'Delivery trucks parked on the pavement will obstruct the entrance to the clinic all morning.',
        zh: '停在人行道上的送货卡车整个上午都会挡住诊所入口。',
      },
    ],
    collocations: ['obstruct the view', 'obstruct justice', 'obstruct the passage'],
    synonyms: ['block', 'hinder', 'impede'],
    antonyms: ['clear', 'facilitate'],
    cognates: ['construct', 'construction', 'instruct', 'structure'],
    irregularities: [
      'root-teaching-required：obstruct 是 struct 根的「反向」锚点——ob-(迎面) + struct(建)：往正前方堆，自然就挡住路；与 fac 根的 facilitate(让人走得动) 互为 antonym，两根对照一次讲清「做」与「挡」。',
      '法律语域：obstruct justice(妨碍司法) 是正式法律用语，与 obstruct the view 同构——都是「在正前方堆起阻碍」，一个挡路，一个挡办案。',
    ],
    frequencyRank: 9500,
    difficulty: 2,
  },
  {
    surface: 'structure',
    pos: 'n',
    cefr: 'B2',
    gloss: '结构，构造；体系',
    decomposition: [
      {
        form: 'struct',
        lemma: 'struere',
        type: 'root',
        lang: 'latin',
        coreImage: '建造·堆叠',
        stemVariant: 'participle',
      },
      { form: 'ure', lemma: '-ūra', type: 'suffix', lang: 'latin', coreImage: '结果·状态名词' },
    ],
    morphemeGloss:
      'struct(建造，struere 分词词干) + -ure(结果名词)：被建起来的样子 → 结构、构造、体系',
    mnemonic:
      'struct(建) + ure(结果)：建完之后的骨架就是 structure——大楼有 structure，文章、社会也有',
    examples: [
      {
        en: 'The tax code has a structure so complex that few citizens understand it.',
        zh: '税法的结构十分复杂，很少有公民能读懂。',
      },
    ],
    collocations: ['social structure', 'sentence structure', 'organisational structure'],
    synonyms: ['framework', 'system', 'arrangement'],
    cognates: ['construct', 'construction', 'instruct', 'obstruct'],
    irregularities: [
      'root-teaching-required：structure 是 struct 根的名词总称——struct(建) + -ure(结果) 直译「建出来的东西」，是理解 construct / instruct / obstruct 三个动词共享同一意象的坐标原点。',
      '兼类提示：structure 也高频作 v(structure the essay 组织文章)，台账冻结为 n，题面按名词位出；其 -ure 与 facsimile 的 -ile 同为结果 / 成品名词后缀，可并排对照。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
];

const STRUCT_CLOZE: DraftCloze[] = [
  {
    wordId: 'construct',
    sentence:
      'A team of volunteers will ______ raised beds along the school fence so the children can grow vegetables.',
  },
  {
    wordId: 'construction',
    sentence:
      '______ of the riverside cycle path forced cyclists onto the narrow lane for the whole summer.',
  },
  {
    wordId: 'instruct',
    sentence:
      'Before take-off, the safety video will ______ passengers to fasten their seat belts.',
  },
  {
    wordId: 'obstruct',
    sentence:
      'Scaffolding on the pavement will ______ the pharmacy entrance all week, so staff have put up a detour sign.',
  },
  {
    wordId: 'structure',
    sentence:
      "Reviewers praised the essay's argument but asked the author to rethink its overall ______.",
  },
];

const STRUCT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'construct',
    translation: '一队志愿者将在学校围栏边搭建高架种植床，让孩子们能种菜。',
    explanation:
      '______ 在 will 之后作动词原形，需要动词；raised beds(高架种植床) 作宾语，along the school fence(沿学校围栏) 与 so the children can grow vegetables(让孩子们种菜) 说明要造的是供种植使用的实体设施。con-(一起) + struct(建造，struere 分词词干)：把材料堆到一起，即 construct。install(安装) 指装配已制成的部件、不强调从零搭建；arrange(布置) 只调整位置、不建造实物；produce(生产) 在工厂语境制造产品、不用于就地搭建，故选 construct。',
  },
  {
    wordId: 'construction',
    translation: '滨河自行车道的施工使骑行者在整个夏天都只能走那条狭窄的小路。',
    explanation:
      '空在句首作主语，且与 forced(迫使) 搭配，需要名词；the riverside cycle path(滨河自行车道) 与 for the whole summer(整个夏天) 说明是持续进行的工程占用了道路。con-(一起) + struct(建造) + -ion(行为名词)：把材料堆到一起这件事，即 construction。development(开发) 泛指区域发展、不含施工占道的语境；maintenance(维护) 指保养既有设施、与新路语境不符；installation(安装) 指设备装配、不用于道路工程，故选 construction。',
  },
  {
    wordId: 'instruct',
    translation: '起飞前，安全视频将指导乘客系好安全带。',
    explanation:
      '______ 在 will 之后作动词原形，后接 passengers to fasten their seat belts(乘客系好安全带)，是典型的「给出操作指示」结构；Before take-off(起飞前) 与 safety video(安全视频) 说明这是即时的、必须执行的指令。in-(向内) + struct(建造)：在他人脑中搭起一套做法，即 instruct。advise(建议) 语气是劝告、而非必须执行的指示；remind(提醒) 指想起已知之事、不含给出步骤；teach(教) 需要较长学习过程，与一段起飞前视频的即时指令不符，故选 instruct。',
  },
  {
    wordId: 'obstruct',
    translation: '人行道上的脚手架整个星期都会挡住药店入口，于是工作人员立起了一块绕行指示牌。',
    explanation:
      '______ 在 will 之后作动词原形，Scaffolding(脚手架) 作主语；the pharmacy entrance(药店入口) 与 put up a detour sign(立起绕行牌) 说明入口被挡住、行人必须改道。ob-(朝向、迎面) + struct(建造)：在正前方堆起东西，即 obstruct。block(阻挡) 语义可用但不体现 -struct 词根，本题考 ob- + struct 的构词；guard(守卫) 指派人看守、不含挡住去路；decorate(装饰) 方向无关，故选 obstruct。',
  },
  {
    wordId: 'structure',
    translation: '审稿人称赞了文章的论证，但请作者重新考虑其整体结构。',
    explanation:
      "______ 在 its overall 之后作中心名词，需要名词；Reviewers praised the essay's argument but(审稿人称赞论证但…) 的转折说明问题不在论点本身，而在文章的组织形态。struct(建造) + -ure(结果名词)：被建起来的样子，即 structure。outline(提纲) 是写作前的计划、不是成品的组织方式；content(内容) 与 praised the argument 重复、且不是被 rethink 的对象；format(格式) 指排版样式，故选 structure。",
  },
];

const STRUCT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '建成实体',
      gloss: '把材料堆到一起：建造、施工',
      hook: 'con(一起) + struct(堆)：砖一块块摞成桥；工地写着 under construction',
      words: ['construct', 'construction'],
    },
    {
      sense: '建进头脑',
      gloss: '在人的脑子里搭结构：指导、教授、指示',
      hook: 'in(向内) + struct(建)：把门道建进学徒脑中，就是 instruct',
      words: ['instruct'],
    },
    {
      sense: '建成的形态与路上的堆垒',
      gloss: '建起来的骨架是结构；堆在正前方则成为阻挡',
      hook: 'struct + ure = 结构；ob(迎面) + struct(堆) = 把路堵住 obstruct',
      words: ['structure', 'obstruct'],
    },
  ],
  memoryHook:
    'struere「建造」：struct 是「一块块堆上去」的词根——堆成实体(construct)、堆成工程(construction)、堆进头脑(instruct)、堆在路中(obstruct)、堆出的骨架(structure)。',
  analogies: [
    'struct 与 port 邻近意象但不同根：portāre 是把东西从 A 搬到 B，struere 是在原地把它堆起来——export 先搬走，construct 才堆成。',
    'instruct 与 manufacture 都可译「制造」：一个制造知识(把结构建进脑子)，一个制造产品(用手和机器做出来)——struct 与 manu / fact 的分工。',
  ],
};

// ────────────────────────── man（手，originForm manus） ──────────────────────────

const MAN_WORDS: DraftWord[] = [
  {
    surface: 'manuscript',
    pos: 'n',
    cefr: 'B2',
    gloss: '手稿，原稿',
    decomposition: [
      { form: 'manu', lemma: 'manus', type: 'root', lang: 'latin', coreImage: '手' },
      { form: 'script', lemma: 'scribere', type: 'suffix', lang: 'latin', coreImage: '写' },
    ],
    morphemeGloss:
      'manu(手，manus 的夺格) + script(写，scribere 分词词干)：用手写出来的东西 → 手稿、原稿',
    mnemonic:
      'manu(手) + script(写)：印刷术之前，每一本书都是 manus + script——手写之物',
    examples: [
      {
        en: 'The poet\'s notebook turned out to be the missing manuscript of her first collection.',
        zh: '诗人的笔记本原来正是她第一部诗集遗失的手稿。',
      },
    ],
    collocations: ['a medieval manuscript', 'submit the manuscript', 'handwritten manuscript'],
    synonyms: ['draft', 'document', 'scroll'],
    cognates: ['manufacture', 'emancipate', 'manifest', 'maneuver', 'facsimile'],
    irregularities: [
      'root-teaching-required：manuscript 是 man(手) 根最直白的入口——manu(手) + script(写) 字面「手写之物」，先把「manu- = 手」钉死，再进 emancipate / manufacture 才不会与 man-stay(停留)、man-crazy(疯狂) 的 man- 串味。',
      '词素记录口径：script 源自 scribere「写」是独立词根，为守住「恰好 1 个 root 词素」按后缀形记录（同 odont 在 orthodontist 的口径）；本词唯一 root 是 manu，词源取自拉丁 manu scriptus「手写的」，待证据层核验。',
      '同形异义边界：本词 manu- 是 manus「手」，man-stay 的 man- 是 maneo「停留」——同写 man-，一个在笔下，一个在时间里。',
    ],
    frequencyRank: 8500,
    difficulty: 2,
  },
  {
    surface: 'emancipate',
    pos: 'v',
    cefr: 'C1',
    gloss: '解放，使摆脱束缚',
    decomposition: [
      { form: 'e', lemma: 'e', type: 'prefix', lang: 'latin', coreImage: '向外·放出' },
      { form: 'man', lemma: 'manus', type: 'root', lang: 'latin', coreImage: '手' },
      { form: 'cip', lemma: 'capere', type: 'suffix', lang: 'latin', coreImage: '抓·取' },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '使…' },
    ],
    morphemeGloss:
      'e-(向外) + man(手，manus) + -cip(抓，capere) + -ate(使)：把原本攥在手里的放出去 → 解放、使摆脱束缚',
    mnemonic:
      'e(放出去) + man(手) + cip(抓)：把原本当财产攥在手里的那个人「放出手」——emancipate 就是给他自由',
    examples: [
      {
        en: 'The new constitution was designed to emancipate women from laws that treated them as legal minors.',
        zh: '新宪法旨在把女性从将她们视为法律上未成年人的法律中解放出来。',
      },
    ],
    collocations: ['emancipate women', 'emancipate tenants from', 'emancipate from tradition'],
    synonyms: ['liberate', 'free', 'release'],
    antonyms: ['enslave', 'restrict'],
    cognates: ['manuscript', 'manufacture', 'manifest', 'maneuver', 'permanent'],
    irregularities: [
      '复合词根记录：mancip- 是 manus「手」与 capere「抓」的复合（字面「抓入手心」即所有权），为守住唯一 root 词素，man 记 root、-cip- 记后缀形；词源路径待证据层核验。',
      '语义方向：emancipate 是「从手里放出」，与 capere 族 capture(抓住) 恰好相反——同一 man- 手，一握一放，决定解放与占有的分野。',
    ],
    frequencyRank: 17000,
    difficulty: 2,
  },
  {
    surface: 'manufacture',
    pos: 'v',
    cefr: 'B2',
    gloss: '（大量）制造，生产',
    decomposition: [
      { form: 'manu', lemma: 'manus', type: 'root', lang: 'latin', coreImage: '手' },
      {
        form: 'fact',
        lemma: 'facere',
        type: 'suffix',
        lang: 'latin',
        coreImage: '做·制成',
        stemVariant: 'participle',
      },
      { form: 'ure', lemma: '-ūra', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'manu(手，manus) + fact(制成，facere 分词词干) + -ure(结果名词)：用手做出来的东西或动作 → 制造、生产',
    mnemonic:
      'manu(手) + fact(做)：最初指工匠「用手做」；如今 manufacture 指工厂流水线批量造——手变成了机器',
    examples: [
      {
        en: 'The factory can manufacture circuit boards for medical equipment on a single line.',
        zh: '这家工厂用一条生产线就能为医疗设备生产电路板。',
      },
    ],
    collocations: ['manufacture goods', 'manufactured goods', 'manufacture cars'],
    synonyms: ['produce', 'make', 'fabricate'],
    antonyms: ['consume'],
    cognates: ['manuscript', 'emancipate', 'manifest', 'maneuver', 'artifact'],
    irregularities: [
      'root-teaching-required：manufacture 是 man(手) 根的高频动词入口——manu(手) + fact(做) 字面「用手做」，学生由此理解 factory(工厂)、artifact(人工制品) 同属「做」族，而本词以手为锚。',
      '双根提示与义项漂移：-fact- 来自 facere「做」（本组 fac 根的词干），为守住 man 为唯一 root 按后缀形记录；义项已从工匠手工漂移到机器批量生产——「手」保留在拼写里，功能交给了产线。',
    ],
    frequencyRank: 7500,
    difficulty: 1,
  },
  {
    surface: 'manifest',
    pos: 'adj',
    cefr: 'C1',
    gloss: '明显的，显然的',
    decomposition: [
      { form: 'mani', lemma: 'manus', type: 'root', lang: 'latin', coreImage: '手' },
      { form: 'fest', lemma: '-festus', type: 'suffix', lang: 'latin', coreImage: '击打·触碰' },
    ],
    morphemeGloss:
      'mani(手，manus) + -fest(击打、触碰)：手一碰就感觉得到的 → 明显的、显然的',
    mnemonic:
      'mani(手) + fest(拍)：伸手就能拍到的证据——manifest 是明明白白摊在台面上、藏不住的',
    examples: [
      {
        en: 'Her irritation was manifest in the way she stacked the cups without a word.',
        zh: '她的恼火从她一言不发地摞杯子的方式中明显流露出来。',
      },
    ],
    collocations: ['a manifest error', 'manifest in', 'clearly manifest'],
    synonyms: ['obvious', 'evident', 'apparent'],
    antonyms: ['hidden', 'obscure'],
    cognates: ['manuscript', 'emancipate', 'manufacture', 'maneuver', 'evident'],
    irregularities: [
      '构词化石：manifestus 字面「被手击中的、可触知的」，词尾 -fest 不是 festival(节日) 的 fest——两个 fest 异源，勿用节日意象记本词。',
      '跨根近义对照：manifest(手按得住的明显) 与 vid 根 evident(看得清的明显) 都译「显然」，一个靠触觉确认，一个靠视觉确认——可并排进 cognates 对照。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'maneuver',
    pos: 'v',
    cefr: 'B2',
    gloss: '操纵，机动；设法移动',
    decomposition: [
      { form: 'man', lemma: 'manus', type: 'root', lang: 'latin', coreImage: '手' },
      { form: 'euver', lemma: '-ōperā', type: 'suffix', lang: 'latin', coreImage: '工作·操作' },
    ],
    morphemeGloss:
      'man(手，manus) + -euver(操作，opera「工作」的法语形)：用手完成的精细操作 → 操纵、机动',
    mnemonic:
      'man(手) + 工作：把挂车倒进窄巷的一套手上功夫就是 maneuver；军事上一组协同动作也叫 maneuver',
    examples: [
      {
        en: 'The driver managed to maneuver the van through the gap between the barriers.',
        zh: '司机设法把厢式货车从护栏间的空隙倒了过去。',
      },
    ],
    collocations: ['maneuver a car', 'a clever maneuver', 'military maneuvers'],
    synonyms: ['steer', 'navigate', 'manipulate'],
    cognates: ['manuscript', 'emancipate', 'manufacture', 'manifest', 'structure'],
    irregularities: [
      'root-teaching-required：maneuver 是 man(手) 根的生活动词锚点——man(手) + 操作(opera 的法语形)：一切「手上功夫」都收进这个以 man- 开头的词，且它与 man-stay 的 manor / mansion 同写 man-，必须在这里先把「手」义钉死。',
      '拼写与同形异义：台账 surface 为美式 maneuver(英式 manoeuvre)，man- 是 manus 的截短形；与 man-stay「停留」、man-crazy「疯狂」、man-flow「流淌」的 man- 完全异源。',
    ],
    frequencyRank: 10500,
    difficulty: 2,
  },
];

const MAN_CLOZE: DraftCloze[] = [
  {
    wordId: 'manuscript',
    sentence:
      "The novelist's ______, found in a shoebox, revealed that the famous ending was a later addition.",
  },
  {
    wordId: 'emancipate',
    sentence:
      'The new law sought to ______ tenants from contracts that let landlords raise rent without limit.',
  },
  {
    wordId: 'manufacture',
    sentence:
      'The plant can ______ two thousand engines a week, but only if the supplier delivers parts on time.',
  },
  {
    wordId: 'manifest',
    sentence:
      'After months of denial, the strain between the two partners became ______ in every board meeting.',
  },
  {
    wordId: 'maneuver',
    sentence:
      'With a double clutch and a steady hand, the driver managed to ______ the trailer into the loading bay.',
  },
];

const MAN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'manuscript',
    translation: '小说家的手稿在一只鞋盒里被发现，它表明那个著名的结尾是后来才加上去的。',
    explanation:
      "______ 在 The novelist's 之后作主语中心词，需要名词；found in a shoebox(在鞋盒中发现) 与 revealed that ... a later addition(显示结尾是后加的) 说明这是一份作者亲笔的原始文本、可用于版本考证。manu(手，manus) + script(写，scribere 分词词干)：用手写出来的文本，即 manuscript。draft(草稿) 指尚未定稿、与 famous ending 的版本考证语境不符；notebook(笔记本) 是载体而非文本本身；archive(档案) 指归档集合、不指单份作者原稿，故选 manuscript。",
  },
  {
    wordId: 'emancipate',
    translation: '新法律旨在让租户摆脱房东可无限涨租的合同束缚。',
    explanation:
      '______ 在 sought to 之后作动词原形，后接 tenants 作宾语；from contracts that let landlords raise rent without limit(摆脱可无限涨租的合同) 说明要解除的是强加在租户身上的束缚。e-(向外) + man(手，manus) + -cip(抓) + -ate(使)：把原本攥在手里的放出去，即 emancipate。free(使自由) 语义可用但不体现 man- 词根，本题考「从手中放出」的构词；evict(驱逐) 是把人赶走、与保护租户方向相反；limit(限制) 只缩小范围、不解除既有约束，故选 emancipate。',
  },
  {
    wordId: 'manufacture',
    translation: '这家工厂每周能制造两千台发动机，但前提是供应商按时交付零件。',
    explanation:
      '______ 在 can 之后作动词原形，后接 two thousand engines 作宾语；a week 与 only if the supplier delivers parts on time(前提是供应商按时交付零件) 说明是工厂的批量生产能力。manu(手，manus) + fact(制成，facere 分词词干) + -ure(结果名词)：制造出产品，即 manufacture。assemble(组装) 指把现成部件拼起来、不含加工制造；build(建造) 用于建筑或从零搭建、不与 two thousand a week 这类量产搭配；process(加工) 只处理原料、不产出可计数的成品，故选 manufacture。',
  },
  {
    wordId: 'manifest',
    translation: '数月的否认之后，两位合伙人之间的紧张关系在每次董事会上都变得明显。',
    explanation:
      '______ 在 became 之后作表语，需要形容词；in every board meeting(在每次董事会上) 与 After months of denial(数月否认之后) 说明关系早已存在，现在再也藏不住。mani(手，manus) + -fest(击打、触碰)：手一碰就感觉得到的，即 manifest。noticeable(可察觉的) 指有心人才能发现、程度弱于藏不住；obvious(明显的) 语义可用但不体现 mani- 词根，本题考 manus + -festus 的构词；visible(可见的) 指肉眼看到的实体、不用于抽象关系，故选 manifest。',
  },
  {
    wordId: 'maneuver',
    translation: '凭借两次离合与稳定的手法，司机设法把挂车倒进了装卸区。',
    explanation:
      '______ 在 managed to 之后作动词原形，后接 the trailer into the loading bay(把挂车倒进装卸区)；double clutch(两次离合) 与 a steady hand(稳定的手) 说明这是一套精细的手上操作。man(手，manus) + -euver(操作，opera 工作的法语形)：用手完成的操纵动作，即 maneuver。reverse(倒车) 只表向后、不含通过狭窄空间的技巧；park(停放) 指停稳、不强调过程；push(推) 是单一方向的力，故选 maneuver。',
  },
];

const MAN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '写在手上·文本',
      gloss: 'manu(手) + script(写)：手写之物',
      hook: '印刷术之前每本书都是 manuscript——手写之物',
      words: ['manuscript'],
    },
    {
      sense: '从手中放出·解放',
      gloss: 'e + man(手) + cip(抓)：把攥在手里的放出去',
      hook: '把原本当财产攥在手里的那个人放出手中，就是 emancipate',
      words: ['emancipate'],
    },
    {
      sense: '手中做成·制造',
      gloss: 'manu + fact：手工做成，后指机器批量生产',
      hook: '从工匠用手做(manufacture)到工厂流水线——手变成了机器',
      words: ['manufacture'],
    },
    {
      sense: '手按得住·明显',
      gloss: 'mani(手) + fest(触碰)：一碰就感觉得到',
      hook: '手一按就摸得到的证据——藏不住的 manifest',
      words: ['manifest'],
    },
    {
      sense: '手上功夫·操纵',
      gloss: 'man(手) + 操作：精细的操控与机动',
      hook: '把挂车倒进窄巷的一套手上 maneuver',
      words: ['maneuver'],
    },
  ],
  memoryHook:
    'manus「手」：man- 是一切手上动作的词根——写(manuscript)、放出(emancipate)、做成(manufacture)、按得住(manifest)、操纵(maneuver)。',
  analogies: [
    'man 四个同形异义：本根 man 源自 manus(手)；man-stay 源自 maneo(停留)；man-crazy 源自希腊 μαίνομαι(疯狂)；man-flow 源自 manō(流淌)——同写 man-，按 coreImage 分流，永不互借词条。',
    'manufacture 与 construct 都译「制造」：前者字面「用手做」(manu + fact)，后者「堆起来」(con + struct)——一个意象是手，一个是砖，分流到 man 根与 struct 根。',
  ],
};

// ──────────────── man-stay（停留·恒在，originForm maneo / mansus） ────────────────

const MANSTAY_WORDS: DraftWord[] = [
  {
    surface: 'permanent',
    pos: 'adj',
    cefr: 'B2',
    gloss: '永久的，长期不变的',
    decomposition: [
      { form: 'per', lemma: 'per', type: 'prefix', lang: 'latin', coreImage: '贯穿·始终' },
      { form: 'man', lemma: 'maneo', type: 'root', lang: 'latin', coreImage: '停留·恒在' },
      { form: 'ent', lemma: '-ēns', type: 'suffix', lang: 'latin', coreImage: '正在…的' },
    ],
    morphemeGloss:
      'per-(贯穿、始终) + man(停留，maneo) + -ent(…的)：从头到尾都留下来的 → 永久的、长期不变的',
    mnemonic:
      'per(从头到尾) + man(留)：一趟不回头的停留——permanent 就是「一直留着」，per 是那个不松手的力',
    examples: [
      {
        en: 'The injury left her with a permanent limp.',
        zh: '那次受伤给她留下了永久的跛行。',
      },
    ],
    collocations: ['permanent address', 'permanent job', 'permanent damage'],
    synonyms: ['lasting', 'enduring', 'eternal'],
    antonyms: ['temporary', 'transient'],
    cognates: ['immanent', 'permanence', 'manor', 'mansion'],
    irregularities: [
      'root-teaching-required：permanent 是 man-stay 根的入口词——per(贯穿) + man(停留) + -ent(…的) 字面「始终留着的」，先把 man- = 留住 钉死，再与 man(手) 的 manuscript、man-crazy 的 mania 划清同形异义边界。',
      '同形异义防串味：本词 man- 源自 maneo「停留」，与 man(手)、μαίνομαι(疯狂)、manō(流淌) 三个 man- 同形——本根只收「留下」义，手义词绝不写入。',
    ],
    frequencyRank: 3500,
    difficulty: 1,
  },
  {
    surface: 'immanent',
    pos: 'adj',
    cefr: 'C1',
    gloss: '内在的，固有的；内在于…的',
    decomposition: [
      { form: 'im', lemma: 'in', type: 'prefix', lang: 'latin', coreImage: '在内·向内' },
      { form: 'man', lemma: 'maneo', type: 'root', lang: 'latin', coreImage: '停留·恒在' },
      { form: 'ent', lemma: '-ēns', type: 'suffix', lang: 'latin', coreImage: '正在…的' },
    ],
    morphemeGloss:
      'im-(在…之内，in-) + man(停留，maneo) + -ent(正在…的)：停留在事物内部的 → 内在的、固有的',
    mnemonic:
      'im(在…里) + man(留)：糖的甜味 immanent 于蜂蜜——不用添加，它本来就在里面；im 在此是「收进」，不是「否定」',
    examples: [
      {
        en: 'The monk taught that the divine is immanent in nature, not distant in some far-off heaven.',
        zh: '那位僧人教导说，神性内在于自然，而非远在某个遥不可及的天堂。',
      },
    ],
    collocations: ['immanent in nature', 'an immanent presence', 'immanent rather than transcendent'],
    synonyms: ['inherent', 'intrinsic', 'indwelling'],
    antonyms: ['extrinsic', 'transcendent'],
    cognates: ['permanent', 'permanence', 'manor', 'mansion'],
    irregularities: [
      '前缀方向（勿当否定）：im- 在此是 in-「在…之内」，不是否定前缀——immanēre = im- + manēre「停留在…之内」(见 etymology.json)，故 immanent 是「内在于」，与 impermanent(不留在) 的否定 im- 恰好相反，两词不可用同一前缀义套解。',
      '同形异义防串味：本词 man- 源自 maneo「停留」，与 man(手) 的 manuscript、μαίνομαι 的 mania、manō 的 emanate 异源；尤其 emanate(流出，e- + manō「流淌」) 与 immanent(留在里面) 拼写只差首缀、词根分属 man-flow 与 man-stay，不可互借词条。',
    ],
    frequencyRank: 26000,
    difficulty: 2,
  },
  {
    surface: 'permanence',
    pos: 'n',
    cefr: 'B2',
    gloss: '永久，持久；恒久性',
    decomposition: [
      { form: 'per', lemma: 'per', type: 'prefix', lang: 'latin', coreImage: '贯穿·始终' },
      { form: 'man', lemma: 'maneo', type: 'root', lang: 'latin', coreImage: '停留·恒在' },
      { form: 'ence', lemma: '-entia', type: 'suffix', lang: 'latin', coreImage: '状态·性质名词' },
    ],
    morphemeGloss:
      'per-(贯穿、始终) + man(停留，maneo) + -ence(状态名词)：从头到尾都留着的状态 → 永久、持久',
    mnemonic:
      'per(贯穿) + man(留) + ence(状态)：一座桥能撑两百年不塌，靠的就是 permanence——始终留着的那个状态',
    examples: [
      {
        en: 'The archivists chose acid-free boxes for the permanence of the documents, not for their appearance.',
        zh: '档案管理员选用无酸纸盒是为了文件的长久保存，而不是为了好看。',
      },
    ],
    collocations: ['the permanence of', 'a symbol of permanence', 'doubt its permanence'],
    synonyms: ['durability', 'endurance', 'perpetuity'],
    antonyms: ['transience', 'fleetingness'],
    cognates: ['permanent', 'immanent', 'manor', 'mansion'],
    irregularities: [
      'root-teaching-required：permanence 是 man-stay 根的 B2 名词锚点——per(贯穿) + man(停留) + -ence(状态) 把「始终留着」固化成可指称的状态名词，与 permanent(adj) 同根同层，学生由此把 maneo「停留」从形容词迁移到名词，并与同形异义的 man(手)、μαίνομαι(疯狂) 分家。',
      '词性成对：permanence(n) 与 permanent(adj) 共享 per- + man-，只差 -ence(状态名词) / -ent(…的) 后缀——同根两词性对照；-ence 与 -ance 异拼同能，本词以台账形 permanence 为准。',
    ],
    frequencyRank: 12000,
    difficulty: 1,
  },
  {
    surface: 'manor',
    pos: 'n',
    cefr: 'C1',
    gloss: '庄园，领地',
    decomposition: [
      { form: 'man', lemma: 'maneo', type: 'root', lang: 'latin', coreImage: '停留·恒在' },
      { form: 'or', lemma: '-ōrium', type: 'suffix', lang: 'latin', coreImage: '场所名词' },
    ],
    morphemeGloss:
      'man(居留，maneo) + -or(场所，-ōrium 的法语形)：能一直住下去的地方 → 庄园、领地',
    mnemonic:
      'man(留下住) + or(地方)：中世纪一家人「长住」的那片田产就是 manor——庄园主住在 manor house 里',
    examples: [
      {
        en: 'The Elizabethan manor is now a museum open to the public.',
        zh: '那座伊丽莎白时代的庄园如今是一座对公众开放的博物馆。',
      },
    ],
    collocations: ['a country manor', 'manor house', 'the village manor'],
    synonyms: ['estate', 'domain', 'landed property'],
    cognates: ['mansion', 'permanent', 'permanence', 'structure'],
    irregularities: [
      '同形异义核心例：manor 的 man- 源自 maneo「居留」(庄园是「长住之所」)，与 man(手) 的 manufacture、μαίνομαι 的 mania 完全异源——本词是 man-stay 根的词源试金石。',
      '构词路径：manerium(居留处) → 中古法语 maner → 英语 manor，-or 是 -ōrium「场所」的法语反射；词源细节待证据层核验。',
    ],
    frequencyRank: 16500,
    difficulty: 2,
  },
  {
    surface: 'mansion',
    pos: 'n',
    cefr: 'B2',
    gloss: '豪宅，大厦',
    decomposition: [
      {
        form: 'mans',
        lemma: 'maneo',
        type: 'root',
        lang: 'latin',
        coreImage: '停留·恒在',
        stemVariant: 'participle',
      },
      { form: 'ion', lemma: '-iō', type: 'suffix', lang: 'latin', coreImage: '场所·行为名词' },
    ],
    morphemeGloss:
      'mans(停留，maneo 的分词词干 mansus) + -ion(场所名词)：用来住下来的地方 → 豪宅、大厦',
    mnemonic:
      'mans(住) + ion：最初 mansiō 只是「住处」；后来能留人长住的大房子才叫 mansion——唐顿庄园那栋',
    examples: [
      {
        en: 'The financier bought a hillside mansion with a view of the harbour.',
        zh: '那位金融家买下了一栋可以俯瞰海港的山腰豪宅。',
      },
    ],
    collocations: ['a luxury mansion', 'mansion house', 'riverside mansion'],
    synonyms: ['villa', 'estate', 'manor'],
    cognates: ['manor', 'permanent', 'permanence', 'structure'],
    irregularities: [
      'root-teaching-required：mansion 是 B2 高频词，却是 man-stay 根的关键锚点——mans(住，maneo 分词词干) + -ion(场所) 字面「住处」，由它反推 manor(庄园) 与 permanent(留下来的) 同属「停留」义，学生才能把 man- 与 manus「手」彻底分开。',
      '词干变体：mans- 是 maneo 的分词词干(maneo → mansus)，与 permanent 用原形 man- 并存——同根两词干对照，见 RootDefinition.originForm「maneo / mansus」。',
    ],
    frequencyRank: 8000,
    difficulty: 1,
  },
];

const MANSTAY_CLOZE: DraftCloze[] = [
  {
    wordId: 'permanent',
    sentence:
      'The doctors warned that the hearing loss caused by the explosion could be ______.',
  },
  {
    wordId: 'immanent',
    sentence:
      'The philosopher held that the capacity for wonder is ______ in every child, waiting only to be drawn out.',
  },
  {
    wordId: 'permanence',
    sentence:
      'For generations the family has treated the farm as a symbol of ______, never selling off a single field.',
  },
  {
    wordId: 'manor',
    sentence:
      'The family rented a country ______ for the summer, with stables and a walled kitchen garden.',
  },
  {
    wordId: 'mansion',
    sentence:
      'The ______ on the hill has stood empty since the family business collapsed, and the county now wants to buy the site.',
  },
];

const MANSTAY_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'permanent',
    translation: '医生警告说，爆炸造成的听力损失可能是永久性的。',
    explanation:
      '______ 在 could be 之后作表语，需要形容词；caused by the explosion(由爆炸造成) 与 The doctors warned(医生警告) 说明伤情可能长期无法恢复。per-(贯穿、始终) + man(停留，maneo) + -ent(…的)：始终留下来的，即 permanent。lasting(持续的) 语义可用但不体现 per- + man- 构词，本题考 maneo「停留」；chronic(慢性的) 指病程长、不等于不可逆；severe(严重的) 指程度、不指存续时间，故选 permanent。',
  },
  {
    wordId: 'immanent',
    translation: '那位哲学家认为，对惊奇的能力内在于每个孩子，只需被唤起。',
    explanation:
      '______ 在 is 之后作表语，需要形容词；in every child(内在于每个孩子) 与 waiting only to be drawn out(只需被唤起) 说明这种能力本来就存在于孩子内部、不是外部赋予的。im-(在…之内，in-) + man(停留，maneo) + -ent(正在…的)：停留在事物内部的，即 immanent。permanent(永久的) 指时间上的持续、不指位置上的内在；inherent(固有的) 语义可用但本题考 maneo「停留」词根，immanent 多用于哲学 / 神学「内在于」；obvious(明显的) 与「只需被唤起」的语境无关，故选 immanent。',
  },
  {
    wordId: 'permanence',
    translation: '世世代代以来，这家人一直把这座农场视为恒久的象征，从不出售任何一块田地。',
    explanation:
      '______ 在 a symbol of 之后作介词宾语，需要名词；For generations(世世代代) 与 never selling off a single field(从不出售任何一块田地) 说明这家人珍视的是农场代代留存、始终不变的属性。per-(贯穿、始终) + man(停留，maneo) + -ence(状态名词)：从头到尾都留着的状态，即 permanence。importance(重要性) 与 never selling 的语境不符；memory(记忆) 是心理活动、不能被一座农场象征；duration(持续时间) 只表时间长短、不含「坚守不变」义，故选 permanence。',
  },
  {
    wordId: 'manor',
    translation: '这家人租下一栋乡间庄园度夏，配有马厩和带围墙的菜园。',
    explanation:
      '______ 在 a country 之后作中心名词，需要名词；with stables and a walled kitchen garden(配有马厩和带围墙的菜园) 说明这是一处带田产的大宅。man(居留，maneo) + -or(场所，-ōrium 的法语形)：能一直住下去的田产，即 manor。cottage(村舍) 面积小、与 stables 不符；castle(城堡) 以防御工事为特征、与 rented for the summer 的度假语境不符；farmhouse(农舍) 只是农居、不含庄园田产，故选 manor。',
  },
  {
    wordId: 'mansion',
    translation: '山丘上那栋豪宅自家族生意倒闭后一直空置，县政府如今有意买下这块地。',
    explanation:
      '______ 在 The 与 on the hill 之间作中心名词，需要名词；has stood empty since the family business collapsed(自家族生意倒闭后一直空置) 与 the county now wants to buy the site(县政府要买下地块) 说明这里曾有显赫人家居住。mans(住，maneo 的分词词干 mansus) + -ion(场所名词)：供人住下来的大房子，即 mansion。estates(庄园) 与 mansions 近义但本题考 mans- 分词词干 + -ion 构词；houses(房子) 过泛、不含「显赫大宅」义；villas(别墅) 指度假宅、与空置多年的语境不符，故选 mansion。',
  },
];

const MANSTAY_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '始终留下·永久',
      gloss: 'per(贯穿) + man(停留)：从头到尾都留着',
      hook: '一趟不回头的停留——permanent(adj) 与 permanence(n) 共享 per- + man-，只差后缀',
      words: ['permanent', 'permanence'],
    },
    {
      sense: '留在之内·内在',
      gloss: 'im(在…之内) + man(停留)：停留在事物内部',
      hook: '糖的甜味 immanent 于蜂蜜——不用添加，它本来就在里面；im 是「收进」不是「否定」',
      words: ['immanent'],
    },
    {
      sense: '长住之所·庄园与大宅',
      gloss: '能一直住下去的地方',
      hook: 'manerium(居留处) → manor(庄园)；mansiō(住处) → mansion(豪宅)',
      words: ['manor', 'mansion'],
    },
  ],
  memoryHook:
    'maneo「停留」：man-stay 的 man- 是「留住」的意象——始终留住(permanent / permanence)、留在事物之内(immanent)、留住人的地方(mansion)与长住的田产(manor)。',
  analogies: [
    'man-stay 与 man(手) 同形异义对照：permanent / manor 的 man- 是 maneo「停留」，manuscript / manufacture 的 man- 是 manus「手」——一个讲时间上的留存，一个讲肢体上的操作。',
    'permanent 与 structure 对照：per(贯穿) + man(停留) 指时间上的贯穿，con(一起) + struct(堆) 指空间上的堆叠——时间留得住叫 permanent，材料堆得成叫 construct。',
  ],
};

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'fac',
    words: FAC_WORDS,
    cloze: FAC_CLOZE,
    clozeNotes: FAC_CLOZE_NOTES,
    rootMemory: FAC_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 逐字沿用 M4 wave-1 台账；解析/记忆为教学语义（ai-draft）；frequencyRank/difficulty 按词频常识估填，无权威源',
    },
  },
  {
    rootId: 'fic',
    words: FIC_WORDS,
    cloze: FIC_CLOZE,
    clozeNotes: FIC_CLOZE_NOTES,
    rootMemory: FIC_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 逐字沿用 M4 wave-1 台账；解析/记忆为教学语义（ai-draft）；frequencyRank/difficulty 按词频常识估填，无权威源',
    },
  },
  {
    rootId: 'struct',
    words: STRUCT_WORDS,
    cloze: STRUCT_CLOZE,
    clozeNotes: STRUCT_CLOZE_NOTES,
    rootMemory: STRUCT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 逐字沿用 M4 wave-1 台账；解析/记忆为教学语义（ai-draft）；frequencyRank/difficulty 按词频常识估填，无权威源',
    },
  },
  {
    rootId: 'man',
    words: MAN_WORDS,
    cloze: MAN_CLOZE,
    clozeNotes: MAN_CLOZE_NOTES,
    rootMemory: MAN_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 逐字沿用 M4 wave-1 台账；解析/记忆为教学语义（ai-draft）；frequencyRank/difficulty 按词频常识估填，无权威源',
    },
  },
  {
    rootId: 'man-stay',
    words: MANSTAY_WORDS,
    cloze: MANSTAY_CLOZE,
    clozeNotes: MANSTAY_CLOZE_NOTES,
    rootMemory: MANSTAY_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 逐字沿用 M4 wave-1 台账；解析/记忆为教学语义（ai-draft）；frequencyRank/difficulty 按词频常识估填，无权威源',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-05',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-1 组起草：fac/fic/struct/man/man-stay',
};

// 起草期自检：cognates 越池 = 下游闸门 error（draft-rules §2.8 / §6.5）
for (const draft of DRAFTS) {
  for (const word of draft.words) {
    for (const c of word.cognates) {
      if (!COGNATE_POOL.has(c)) {
        throw new Error(`cognate 越池：${word.surface} → ${c}（不在已落盘 70 词或本组 25 词内）`);
      }
    }
  }
}
