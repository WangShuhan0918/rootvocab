import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-1 组草稿 group-06：man-crazy（疯狂）· op（劳动）·
 * port（搬运）· porta（门）· pend（悬挂）——wave-1 台账切片（25 词，5 根 × 5 词）。
 *
 * 执行序红线（PLAN.md:125）：本文件是**第一步草稿**（ai 语义），机械字段
 * （IPA、词源引文）由 scripts/fetch-etymology.ts 从 Wiktionary 证据抽取，
 * 题目由组装器按模板生成，闸门校验通过后才允许 --sign 签署。
 * 本文件**只含语义层**：verification / ipa / reviewStatus / provenance，
 * 不得出现在 DraftWord 中，它们只能由证据层与签署步骤产生。
 *
 * 换根说明（台账已同步）：man-flow（拉丁 manāre 流淌）整根换出本组——
 * manāre 族英语词条（emanant / immanation / manation）证据审计发现几乎全部
 * 无 Pronunciation 段，英语读音证据不可得，与 vern 同处置；由 pend
 * （order 37，池 5 全 harvest、证据已齐）顶替。
 *
 * 同形异义按 coreImage 严格分流（本组易错点）：
 *  - port（拉丁 portāre 搬运）与 porta（拉丁 porta 门）同写 port：
 *    export / import / transport / portable / purport 走「搬」，
 *    portal / porter / porch / portcullis / portico 走「门」；
 *    porter 一形两根，台账 note 已冻结本组取门房义（porta），不入 port 根 cognates。
 *  - pend（拉丁 pendēre 悬挂，order 37）与 pend-body（拉丁 pendere 称量·支付，
 *    order 41，尚未建词的未来对位根）同写 pend：本组 5 词全部取「悬挂」义——
 *    pendant / pendulum 是垂挂的饰物与器具，depend 是「挂在…之下」引申出的依赖、取决于；
 *    称量 / 支付义词一律不入。
 *  - man-crazy（希腊 μανία 疯狂）与 man-stay（拉丁 maneo 停留）、man（拉丁
 *    manus 手）同写 man：本根只收「疯狂」义，permanent / maneuver / manual 不入。
 *
 * 台账 fallback（FALLBACK_ROOTS 已登记，词源证据待 batch:fetch 核验）：
 *  - op：池 3 均非 opus 劳动义（oppose / metope / opaion），可用 0 词，
 *    5 词全部 Claude 依 originForm opus, operis 补。
 *  - porta：池 15/5 混排 portāre 搬运义，门义池仅 portal / porter，
 *    补 porch / portcullis / portico（均 Latin porta 门家族）。
 *
 * provenance 诚实标注：surface / pos / cefr 逐字沿用 wave-1 台账（Claude 估计，
 * ai-draft）；gloss / 例句 / 搭配 / 助记 / 解析 / 根记忆为 Claude 教学语义起草；
 * frequencyRank / difficulty 按词频常识估填，**无权威源**。
 */

/** 已落盘 70 词（batch1 gen/nat/cog ×15 + batch2 spect ×5 + group-01 ×25 + group-02 ×25） */
const EXISTING_SURFACES = [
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

/** 本组 25 词（台账 surface，按 drafts 顺序：man-crazy, op, port, porta, pend） */
const GROUP25 = [
  'mania',
  'maniac',
  'manic',
  'megalomania',
  'kleptomania',
  'opera',
  'cooperate',
  'cooperative',
  'operator',
  'operetta',
  'export',
  'import',
  'transport',
  'portable',
  'purport',
  'portal',
  'porter',
  'porch',
  'portcullis',
  'portico',
  'append',
  'pendant',
  'depend',
  'pendulum',
  'suspend',
] as const;

// 合法 cognates 池 = 已落盘 70 词 + 本组 25 词（draft-rules §2.8 / §6.5）
const COGNATE_POOL: ReadonlySet<string> = new Set<string>([...EXISTING_SURFACES, ...GROUP25]);

// ───────────────────────── man-crazy（疯狂，originForm μαίνομαι / μανία） ─────────────────────────

const MAN_CRAZY_WORDS: DraftWord[] = [
  {
    surface: 'mania',
    pos: 'n',
    cefr: 'B2',
    gloss: '狂热，痴迷；躁狂（医学）',
    decomposition: [
      { form: 'mani', lemma: 'mania', type: 'root', lang: 'greek', coreImage: '疯狂·狂乱' },
      { form: 'a', lemma: '-ia', type: 'suffix', lang: 'greek', coreImage: '病症·状态名词' },
    ],
    morphemeGloss:
      'mani(疯狂，μανία) + -a(-ia 状态名词)：一种停不下来的疯狂状态 → 狂热、躁狂',
    mnemonic:
      'mani(疯) + a：球迷为一场球赛喊到失声的那种 mania——别只记「疯」，记「停不下来的狂热」',
    examples: [
      {
        en: 'His mania for renovation kept the household awake with power tools every weekend.',
        zh: '他对装修的狂热让全家每个周末都听电钻声睡不着。',
      },
    ],
    collocations: ['mania for collecting', 'a buying mania', 'suffer from mania'],
    synonyms: ['obsession', 'frenzy'],
    antonyms: ['apathy', 'calm'],
    cognates: ['maniac', 'manic', 'megalomania', 'kleptomania', 'dement'],
    irregularities: [
      'root-teaching-required：mania 是 man-crazy 根唯一的 B2 生活入口——先讲 mani(μανία 疯狂) + -ia(状态名词) 给出「停不下来的狂热」意象，maniac / manic / -mania 复合词才有统一抓手。',
      '词性与义项：mania 既是日常「狂热」(mania for ...) 也是医学「躁狂」(bipolar mania)，教学以「失控的狂热」统摄，避免把 B2 词只讲成病症。',
    ],
    frequencyRank: 12000,
    difficulty: 1,
  },
  {
    surface: 'maniac',
    pos: 'n',
    cefr: 'C1',
    gloss: '疯子；狂热分子',
    decomposition: [
      { form: 'mani', lemma: 'mania', type: 'root', lang: 'greek', coreImage: '疯狂·狂乱' },
      { form: 'ac', lemma: '-iacus', type: 'suffix', lang: 'greek', coreImage: '处于…状态的人' },
    ],
    morphemeGloss:
      'mani(疯狂) + -ac(-iacus …的人)：处于疯狂状态的人 → 疯子、狂热分子',
    mnemonic:
      'mani(疯) + ac(人)：凌晨三点在车库轰油门的那位邻居就是 a maniac——「疯子」的词根写法',
    examples: [
      {
        en: 'The speed maniac overtook three cars on the blind bend and narrowly missed a cyclist.',
        zh: '那个飙车疯子在盲弯连超三辆车，险些撞上一名骑车人。',
      },
    ],
    collocations: ['a speed maniac', 'a maniac driver', 'drive like a maniac'],
    synonyms: ['lunatic', 'madman', 'psycho'],
    cognates: ['mania', 'manic', 'megalomania', 'kleptomania', 'dementia'],
    irregularities: [
      '构词对照：maniac(疯子) 与 manic(疯的) 共享 mani——ac(-iacus) 指「人」、c(-ikos) 指「…的」，名词与形容词只差一个后缀，可并排记。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
  {
    surface: 'manic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '狂躁的；忙乱狂热的',
    decomposition: [
      { form: 'mani', lemma: 'mania', type: 'root', lang: 'greek', coreImage: '疯狂·狂乱' },
      { form: 'c', lemma: '-ikos', type: 'suffix', lang: 'greek', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'mani(疯狂) + -c(-ikos …的)：带有疯狂劲头的 → 狂躁的、忙乱狂热的',
    mnemonic:
      'mani(疯) + ic(…的)：截止日前连喝三杯咖啡、同时开五个窗口的那几天——a manic week',
    examples: [
      {
        en: 'Her manic burst of cleaning emptied every cupboard before the guests arrived.',
        zh: '她一阵疯狂打扫，在客人到达前清空了每一个橱柜。',
      },
    ],
    collocations: ['a manic episode', 'manic energy', 'a manic week'],
    synonyms: ['frenzied', 'frantic', 'overexcited'],
    antonyms: ['lethargic', 'placid'],
    cognates: ['mania', 'maniac', 'megalomania', 'kleptomania', 'dement'],
    irregularities: [
      '医学口径：manic episode(躁狂发作) 是双相障碍的诊断术语，与日常「忙疯了」的 manic 共用 mani——教学以「停不下来的劲头」统摄两个语境。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'megalomania',
    pos: 'n',
    cefr: 'C1',
    gloss: '自大狂，夸大妄想',
    decomposition: [
      { form: 'megalo', lemma: 'megas', type: 'prefix', lang: 'greek', coreImage: '巨大' },
      { form: 'mania', lemma: 'mania', type: 'root', lang: 'greek', coreImage: '疯狂·狂乱' },
    ],
    morphemeGloss:
      'megalo-(巨大) + mania(疯狂)：觉得自己无所不能的疯狂 → 自大狂、夸大妄想',
    mnemonic:
      'megalo(巨大) + mania(疯)：照镜子觉得自己能拯救世界的那种疯——megalomania，词首 mega- 就是「巨大」',
    examples: [
      {
        en: "The founder's megalomania turned a promising startup into a one-man empire.",
        zh: '创始人的自大狂把一家前景看好的初创公司变成了一个人的帝国。',
      },
    ],
    collocations: ['a case of megalomania', 'symptoms of megalomania', 'suffer from megalomania'],
    synonyms: ['delusions of grandeur', 'grandiosity'],
    cognates: ['mania', 'maniac', 'manic', 'kleptomania', 'dementia'],
    irregularities: [
      '前缀照见词义：megalo-(巨大，megas) 与英语 mega- 同源——mega- + mania 字面「巨大的狂」，学生认出 mega- 即可拆出「夸大到疯狂」。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
  {
    surface: 'kleptomania',
    pos: 'n',
    cefr: 'C1',
    gloss: '偷窃癖',
    decomposition: [
      { form: 'klepto', lemma: 'kleptēs', type: 'prefix', lang: 'greek', coreImage: '偷窃' },
      { form: 'mania', lemma: 'mania', type: 'root', lang: 'greek', coreImage: '疯狂·狂乱' },
    ],
    morphemeGloss:
      'klepto-(偷窃) + mania(停不下来的冲动)：控制不住的偷窃冲动 → 偷窃癖',
    mnemonic:
      'klepto(偷，如 kleptocrat 盗贼统治者) + mania(狂)：不是缺钱，是手「不听话」——kleptomania 偷窃癖',
    examples: [
      {
        en: 'The court ordered treatment for kleptomania after the shoplifting arrests repeated.',
        zh: '在多次因入店行窃被捕后，法院下令对偷窃癖进行治疗。',
      },
    ],
    collocations: ['a diagnosis of kleptomania', 'suffer from kleptomania', 'kleptomania defense'],
    synonyms: ['compulsive stealing', 'a stealing compulsion'],
    cognates: ['mania', 'maniac', 'manic', 'megalomania', 'dementia'],
    irregularities: [
      '构词对照：kleptomania 与 megalomania 都是「前缀 + mania」的冲动名词——把 -mania 记成「停不下来的冲动」，前缀决定冲动指向（偷 / 自大）。',
    ],
    frequencyRank: 30000,
    difficulty: 2,
  },
];

const MAN_CRAZY_CLOZE: DraftCloze[] = [
  {
    wordId: 'mania',
    sentence:
      'Football fans camped outside the stadium in a _____ that lasted from Friday night until kick-off.',
  },
  {
    wordId: 'maniac',
    sentence:
      'The _____ behind the wheel treated the school zone like a racetrack and had to be stopped by police.',
  },
  {
    wordId: 'manic',
    sentence:
      'Before the deadline she worked in a _____ rush, answering messages at two in the morning.',
  },
  {
    wordId: 'megalomania',
    sentence:
      "The director's _____ showed in every decision: nothing was too grand, no budget too large.",
  },
  {
    wordId: 'kleptomania',
    sentence:
      'The judge ordered counseling for the teenager, whose shoplifting was diagnosed as _____ rather than need.',
  },
];

const MAN_CRAZY_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'mania',
    translation: '球迷们周五晚上就在体育场外露营，这种狂热一直持续到开球。',
    explanation:
      '空在冠词 a 之后、that 定语从句之前作中心名词，需要名词；camped outside the stadium from Friday night until kick-off(从周五晚露营到开球) 描述的是一群人停不下来的投入状态。mani(疯狂) + -ia(状态名词)：停不下来的狂热即 mania。maniac 指「人」、manic 是形容词，词性不符；obsession(痴迷) 也可作名词但偏单人的内心执念，句中是群体外放的狂热，且本题考 mani 词根，故选 mania。',
  },
  {
    wordId: 'maniac',
    translation: '那个开车的人把学校路段当赛车场，最后不得不出动警察拦下。',
    explanation:
      '空在 The 之后、behind the wheel(在驾驶座上) 之前作主语中心词，需要指人的名词；treated the school zone like a racetrack(把学区当赛道) 与 had to be stopped by police(被警察拦下) 说明这是个开车不顾死活的人。mani(疯狂) + -ac(-iacus …的人)：疯狂的人即 maniac。mania 是「状态」名词、不指人，manic 是形容词，词性不符；driver(司机) 语义过泛、不含疯狂义，故选 maniac。',
  },
  {
    wordId: 'manic',
    translation: '截止日期前她一阵疯狂赶工，凌晨两点还在回消息。',
    explanation:
      '空在 a 与 rush(一阵…) 之间作定语，需要形容词；answering messages at two in the morning(凌晨两点还在回消息) 描述的是停不下来、近乎失控的忙碌状态。mani(疯狂) + -c(-ikos …的)：带疯狂劲头的即 manic。maniac 是名词、词性不符，mania 是名词、不能修饰 rush；frantic(慌乱的) 偏焦虑慌张，句中是高强度推进而非慌乱，故选 manic。',
  },
  {
    wordId: 'megalomania',
    translation: '导演的自大狂体现在每一个决定里：没有哪件事不够宏大，没有哪笔预算太大。',
    explanation:
      '空在 The director’s 之后作中心名词，需要名词；nothing was too grand, no budget too large(事事求大、预算不设上限) 是「觉得自己无所不能」的典型表现。megalo-(巨大) + mania(疯狂)：觉得自己无比强大的疯狂即 megalomania。mania 泛指狂热、不含「自大」义；vanity(虚荣) 指在意他人评价、与预算决策无关；ego(自我) 语义过宽，故选 megalomania。',
  },
  {
    wordId: 'kleptomania',
    translation: '法官命令这名少年接受心理咨询——他的入店行窃被诊断为偷窃癖，而非出于需求。',
    explanation:
      '空在 diagnosed as(被诊断为) 之后作表语，需要名词；rather than need(而非出于需要) 把行为归因指向一种冲动性障碍。klepto-(偷窃) + mania(停不下来的冲动)：控制不住的偷窃冲动即 kleptomania。theft(盗窃) 是行为本身、不是诊断名；poverty(贫困) 与 rather than need 的排除语义冲突；megalomania(自大狂) 与 shoplifting(入店行窃) 无关，故选 kleptomania。',
  },
];

const MAN_CRAZY_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '失控的狂热',
      gloss: 'mania 家族：泛指停不下来的狂热与医学躁狂',
      hook: 'mani(疯) + -ia(状态)：球迷、装修狂、躁狂发作——「停不下来」是共性',
      words: ['mania', 'maniac', 'manic'],
    },
    {
      sense: '复合冲动：-mania',
      gloss: '前缀 + mania：冲动指向何处',
      hook: 'megalo(巨大) → 自大狂；klepto(偷) → 偷窃癖——前缀是冲动的方向盘',
      words: ['megalomania', 'kleptomania'],
    },
  ],
  memoryHook:
    'μαίνομαι「发疯」：mani 是「停不下来的疯狂」——状态是 mania，人是 maniac，性质是 manic；前面加个前缀就变成某种具体的狂（megalo 自大、klepto 偷窃）。',
  analogies: [
    '同形异义路由：man-crazy(希腊 μανία 疯狂) 与 man-stay(拉丁 maneo 停留)、man(拉丁 manus 手) 同写 man——本根只收「疯狂」义，permanent / maneuver / manual 一律不入；man-flow(流淌) 已因英语读音证据不可得整根换出本组。',
    '跨根「失心智」网络：dement / dementia(拉丁 mens 心智，已落盘) 与 mania 共享「失去理智」的教学意象，但词源分属 mens 与 μανία 两根——可对照记忆，拆解不可互换。',
  ],
};

// ───────────────────────── op（劳动，originForm opus, operis；全根 fallback） ─────────────────────────

const OP_WORDS: DraftWord[] = [
  {
    surface: 'opera',
    pos: 'n',
    cefr: 'B2',
    gloss: '歌剧；歌剧演出',
    decomposition: [
      { form: 'op', lemma: 'opus', type: 'root', lang: 'latin', coreImage: '劳动·作品' },
      { form: 'era', lemma: '-era', type: 'suffix', lang: 'latin', coreImage: '复数·作品名词' },
    ],
    morphemeGloss:
      'op(劳动·作品，opus) + -era(复数名词化石)：拉丁语「作品们」在英语里凝成一部歌剧 → 歌剧',
    mnemonic:
      'op(作品) + era：opera 字面是「作品(们)」——把一部作品搬上舞台唱出来，就是歌剧',
    examples: [
      {
        en: 'The company revived a lesser-known opera by a composer usually staged only in Vienna.',
        zh: '剧团重排了一部不太知名的歌剧，其作曲家的作品通常只在维也纳上演。',
      },
    ],
    collocations: ['opera house', 'a grand opera', 'go to the opera'],
    synonyms: ['musical drama', 'stage work'],
    cognates: ['cooperate', 'cooperative', 'operator', 'operetta'],
    irregularities: [
      'root-teaching-required：opera 是 op(劳动·作品) 根唯一 B2 生活词——先讲 opus「作品」，学生才能理解为什么「歌剧」会挂在「劳动」根下，operator / cooper- 才有共同抓手。',
      '数与义：opera 是拉丁语 opus(作品) 的复数形式，在英语中按单数名词使用(一部歌剧 an opera)——「一部作品的集合呈现」凝成了歌剧义，待证据层核验。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
  {
    surface: 'cooperate',
    pos: 'v',
    cefr: 'B2',
    gloss: '合作，协作',
    decomposition: [
      { form: 'co', lemma: 'com-', type: 'prefix', lang: 'latin', coreImage: '共同·一起' },
      { form: 'oper', lemma: 'opus', type: 'root', lang: 'latin', coreImage: '劳动·工作' },
      { form: 'ate', lemma: '-are', type: 'suffix', lang: 'latin', coreImage: '动词不定式' },
    ],
    morphemeGloss:
      'co-(共同) + oper(劳动，opus 的属格词干) + -ate(动词)：把劳动合到一起 → 合作、协作',
    mnemonic:
      'co(一起) + oper(干活)：两个人一起干活就是 cooperate——co-op(合作社) 是它的缩写形态',
    examples: [
      {
        en: 'The two labs agreed to cooperate on the vaccine trial rather than race each other.',
        zh: '两家实验室同意在疫苗试验上合作，而不是互相竞争。',
      },
    ],
    collocations: ['cooperate with', 'cooperate fully', 'agree to cooperate'],
    synonyms: ['collaborate', 'work together', 'team up'],
    antonyms: ['compete', 'work alone'],
    cognates: ['cooperative', 'opera', 'operator', 'operetta'],
    irregularities: [
      'root-teaching-required：cooperate 把 op「劳动」根接上 co-(共同)，是日常最高频的 op 族动词——由它引出 co-op(合作社)，学生立刻抓住「一起干活」的词根义。',
      '词干来源：cooperate 的 -oper- 是 opus, operis(作品 / 劳动) 的属格词干 oper-，不是独立词根——decomposition 中 root 的 lemma 仍回指冻结 originForm opus，待证据层核验。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'cooperative',
    pos: 'adj',
    cefr: 'B2',
    gloss: '合作的，乐于配合的；合作社的',
    decomposition: [
      { form: 'co', lemma: 'com-', type: 'prefix', lang: 'latin', coreImage: '共同·一起' },
      { form: 'oper', lemma: 'opus', type: 'root', lang: 'latin', coreImage: '劳动·工作' },
      { form: 'ative', lemma: '-ativus', type: 'suffix', lang: 'latin', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'co-(共同) + oper(劳动) + -ative(具有…性质的)：愿意一起干活的 → 合作的、乐于配合的',
    mnemonic:
      'cooperate + ive：动词变形容词——乐于配合的租客、合作的同事，都是 cooperative',
    examples: [
      {
        en: 'The tenant proved cooperative about the inspection, clearing the hallway within an hour.',
        zh: '检查时这位租客很配合，一小时内就清空了走廊。',
      },
    ],
    collocations: ['a cooperative tenant', 'a cooperative agreement', 'remain cooperative'],
    synonyms: ['collaborative', 'accommodating', 'willing'],
    antonyms: ['uncooperative', 'obstructive'],
    cognates: ['cooperate', 'opera', 'operator', 'operetta'],
    irregularities: [
      'root-teaching-required：cooperative 是 cooperate 的形容词形，-ative 把「一起干活」变成性质——同时带出 cooperative(合作社) 的名词义，一形两用都挂在 op 劳动根下。',
    ],
    frequencyRank: 8000,
    difficulty: 1,
  },
  {
    surface: 'operator',
    pos: 'n',
    cefr: 'B2',
    gloss: '操作员，操作者；（电话）接线员',
    decomposition: [
      { form: 'oper', lemma: 'opus', type: 'root', lang: 'latin', coreImage: '劳动·工作' },
      { form: 'ator', lemma: '-ator', type: 'suffix', lang: 'latin', coreImage: '做…的人或装置' },
    ],
    morphemeGloss:
      'oper(劳动·操作，opus) + -ator(做…的人或装置)：动手操作机器的人或机器本身 → 操作员、操作装置',
    mnemonic:
      'oper(干活) + ator(人 / 器)：接电话的是 operator，执行指令的程序也是 operator——干活的「人或机器」',
    examples: [
      {
        en: 'The crane operator paused the lift when the wind crossed the safety limit.',
        zh: '风力超过安全上限时，塔吊操作员停下了吊装作业。',
      },
    ],
    collocations: ['a machine operator', 'a phone operator', 'the operator of'],
    synonyms: ['controller', 'handler', 'driver'],
    cognates: ['opera', 'cooperate', 'cooperative', 'operetta'],
    irregularities: [
      'root-teaching-required：operator 把 op「劳动」落到「动手干活的人或装置」上，是 op 根最可触摸的锚点——从它回看 opera(作品) 与 cooperate(一起干)，「劳动」义一以贯之。',
      '施事后缀：-ator 与 -er 同为施事后缀，但 -ator 保留拉丁底层、多用于技术 / 组织语境(operator / navigator / moderator)；-oper- 为 opus, operis 的属格词干，待证据层核验。',
    ],
    frequencyRank: 4500,
    difficulty: 1,
  },
  {
    surface: 'operetta',
    pos: 'n',
    cefr: 'C1',
    gloss: '轻歌剧，小歌剧',
    decomposition: [
      { form: 'oper', lemma: 'opus', type: 'root', lang: 'latin', coreImage: '劳动·作品' },
      { form: 'etta', lemma: '-etta', type: 'suffix', lang: 'other', coreImage: '小型…（指小后缀）' },
    ],
    morphemeGloss:
      'oper(作品，opus) + -etta(指小后缀「小」)：小一号的作品 → 轻歌剧、小歌剧',
    mnemonic:
      'oper(a)(歌剧) + etta(小)：比歌剧轻巧、带说白与笑料的「小歌剧」——-etta 是「小」，如 kitchenette 小厨房',
    examples: [
      {
        en: 'The conservatory staged a bright operetta that had the audience clapping along by the second act.',
        zh: '音乐学院上演了一部明快的轻歌剧，第二幕观众就跟着打起了拍子。',
      },
    ],
    collocations: ['a comic operetta', 'a Viennese operetta', 'stage an operetta'],
    synonyms: ['light opera', 'comic opera'],
    cognates: ['opera', 'cooperate', 'cooperative', 'operator'],
    irregularities: [
      '指小后缀：-etta 是意大利语 diminutive，与英语 -ette(kitchenette 小厨房 / cigarette 小雪茄) 同族——operetta = opera(歌剧) + -etta(小)，字面「小歌剧」；-oper- 为 opus, operis 的属格词干，待证据层核验。',
    ],
    frequencyRank: 28000,
    difficulty: 2,
  },
];

const OP_CLOZE: DraftCloze[] = [
  {
    wordId: 'opera',
    sentence:
      'For their anniversary they booked a balcony seat at the _____ and stayed for the whole five hours.',
  },
  {
    wordId: 'cooperate',
    sentence:
      'Police urged anyone with footage of the crash to _____ with the ongoing investigation.',
  },
  {
    wordId: 'cooperative',
    sentence:
      'The landlord praised the _____ tenants who moved their bikes without being asked twice.',
  },
  {
    wordId: 'operator',
    sentence:
      'The crane _____ signalled the driver to stop when the load began to swing in the crosswind.',
  },
  {
    wordId: 'operetta',
    sentence:
      'The student society staged a comic _____ in the assembly hall and sold out all three nights.',
  },
];

const OP_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'opera',
    translation: '为庆祝结婚纪念日，他们订了歌剧院楼座的座位，整场五小时看完。',
    explanation:
      '空在 the 之后、and stayed 之前，是 at 的宾语中心词，需要表示场所 / 活动的名词；balcony seat(楼座座位) 与 five hours(五小时) 是歌剧演出的典型特征。op(作品，opus) + -era(复数名词化石)：被搬上舞台的作品即 opera。theatre(剧院) 只是建筑、不含演出内容；concert(音乐会) 通常更短且无楼座传统；musical(音乐剧) 对白多于唱段，故选 opera。',
  },
  {
    wordId: 'cooperate',
    translation: '警方敦促任何有车祸影像的人配合正在进行的调查。',
    explanation:
      '空在 urged anyone ... to 之后作动词原形，后接 with the ongoing investigation(配合调查)；police(警方) 与 footage(影像) 说明缺的是「共同出力」这一动作。co-(共同) + oper(劳动) + -ate(动词)：一起干活即 cooperate。collaborate(协作) 多用于共同创作 / 研究、与警方调查搭配弱；comply(服从) 指遵守要求、不含主动提供线索；assist(协助) 语义可通但不体现「共同劳动」的构词，故选 cooperate。',
  },
  {
    wordId: 'cooperative',
    translation: '房东称赞那些不用催第二遍就挪走自行车的配合住户。',
    explanation:
      '空在 praised the 与 tenants(租客) 之间作定语，需要形容词；moved their bikes without being asked twice(不用催第二遍就挪车) 描述的是愿意配合的做事态度。co-(共同) + oper(劳动) + -ative(具有…性质的)：愿意一起出力的即 cooperative。obedient(顺从的) 含被动服从义、语境是主动配合；tidy(整洁的) 只关物品摆放；patient(耐心的) 不修饰「挪车」这一行为，故选 cooperative。',
  },
  {
    wordId: 'operator',
    translation: '塔吊操作员示意司机停下，因为吊载物开始在侧风中摆动。',
    explanation:
      '空在 The crane 之后作中心名词，与 signalled the driver to stop(示意司机停下) 构成主谓，需要指人的名词；the load began to swing in the crosswind(吊载在侧风中摆动) 点明这是工地起重场景。oper(劳动·操作，opus) + -ator(做…的人)：操作机器的人即 operator。driver(司机) 在本句已被指代、是另一个人；worker(工人) 语义过泛、不含「操控吊车」义；observer(观察员) 不发指令，故选 operator。',
  },
  {
    wordId: 'operetta',
    translation: '学生社团在礼堂上演了一部滑稽轻歌剧，三个晚上全部售罄。',
    explanation:
      '空在 a comic 之后作宾语中心词，需要名词；staged(上演) 与 sold out all three nights(三晚售罄) 说明这是一部完整舞台作品。oper(作品，opus) + -etta(指小后缀「小」)：小一号的歌剧即 operetta。opera(歌剧) 缺 comic(诙谐) 与小型制作的指向；play(话剧) 以对白为主、不含唱段；revue(时事讽刺剧) 由短段串成、无完整剧情，故选 operetta。',
  },
];

const OP_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '作品与呈现',
      gloss: 'opus(作品) 在舞台上的样子',
      hook: 'op(劳动) 的成品：歌剧是一部作品(opera)，轻歌剧是小一号的作品(operetta)',
      words: ['opera', 'operetta'],
    },
    {
      sense: '一起劳动',
      gloss: 'co-(共同) + oper(劳动)',
      hook: '把活合到一起：cooperate(动) 与 cooperative(形)——合作的词根就是「一起干活」',
      words: ['cooperate', 'cooperative'],
    },
    {
      sense: '干活的人与机器',
      gloss: 'oper + -ator：施事或装置',
      hook: '操作电话的是人，执行指令的程序也是 operator——干活的主体',
      words: ['operator'],
    },
  ],
  memoryHook:
    'opus, operis「工作 / 作品」：op 家族都在回答「活是怎么干出来的」——成品是 opera / operetta，方式是 cooperate / cooperative，干活的主体是 operator。',
  analogies: [
    'opus 三副面孔：作品(opera 歌剧)、共同劳动(cooperate 合作)、施事者(operator 操作员)——同一 op，靠后缀换角色。',
    '指小对照：operetta = opera + -etta(小)，与 kitchenette = kitchen + -ette 同型——见 -etta / -ette 即「小一号」。',
  ],
};

// ───────────────────────── port（搬运，originForm portāre） ─────────────────────────

const PORT_WORDS: DraftWord[] = [
  {
    surface: 'export',
    pos: 'v',
    cefr: 'B2',
    gloss: '出口，输出',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·出' },
      { form: 'port', lemma: 'portare', type: 'root', lang: 'latin', coreImage: '搬运' },
    ],
    morphemeGloss: 'ex-(向外) + port(搬运)：往外搬 → 出口、输出',
    mnemonic:
      'ex(出) + port(搬)：港口把货物「往外搬」就是 export——与 import 只差首字母方向',
    examples: [
      {
        en: 'The region will export most of its olive harvest to northern Europe this autumn.',
        zh: '今年秋天，该地区会把大部分橄榄收成出口到北欧。',
      },
    ],
    collocations: ['export goods to', 'export raw materials', 'free to export'],
    synonyms: ['ship abroad', 'send out'],
    antonyms: ['import'],
    cognates: ['import', 'transport', 'portable', 'purport'],
    irregularities: [
      'root-teaching-required：export 是 port「搬运」根最清晰的方向锚点——ex-(向外) + port(搬) 把「出口」变成一幅动作图，import / transport / portable 都能沿这个图展开。',
      '同根反义：export(ex- 向外) 与 import(im- 向内) 是 port 家族唯一一对方向相反的日常词，可并排板书。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'import',
    pos: 'v',
    cefr: 'B2',
    gloss: '进口，输入',
    decomposition: [
      { form: 'im', lemma: 'in-', type: 'prefix', lang: 'latin', coreImage: '向内·入' },
      { form: 'port', lemma: 'portare', type: 'root', lang: 'latin', coreImage: '搬运' },
    ],
    morphemeGloss: 'im-(in- 向内) + port(搬运)：往里搬 → 进口、输入',
    mnemonic:
      'im(in 进) + port(搬)：港口把货「往里搬」就是 import；im- 的双唇音正好像「进」',
    examples: [
      {
        en: 'The bakery must import most of its flour because the local wheat yield fell again.',
        zh: '由于本地小麦再次减产，这家面包房不得不进口大部分面粉。',
      },
    ],
    collocations: ['import goods from', 'import raw materials', 'forced to import'],
    synonyms: ['bring in', 'buy abroad'],
    antonyms: ['export'],
    cognates: ['export', 'transport', 'portable', 'purport'],
    irregularities: [
      'root-teaching-required：import 与 export 构成 port 根的方向双胞胎——im-(向内) / ex-(向外) + port(搬运)，学生记住「搬进 / 搬出」即可同时拿下两个 B2 词。',
      '前缀同化：im- 是 in- 在双唇音 p 前的同化形(in- + port → im·port)，与 immense(im- + mens) 同一规则。',
    ],
    frequencyRank: 4500,
    difficulty: 1,
  },
  {
    surface: 'transport',
    pos: 'v',
    cefr: 'B2',
    gloss: '运输，运送',
    decomposition: [
      { form: 'trans', lemma: 'trans-', type: 'prefix', lang: 'latin', coreImage: '横越·从一端到另一端' },
      { form: 'port', lemma: 'portare', type: 'root', lang: 'latin', coreImage: '搬运' },
    ],
    morphemeGloss: 'trans-(横越) + port(搬运)：从一处搬到另一处 → 运输、运送',
    mnemonic:
      'trans(横跨，如 transplant 移植) + port(搬)：跨城搬货就是 transport——通勤票上的「公共交通」也是它',
    examples: [
      {
        en: 'The ferry can transport both passengers and livestock across the strait in forty minutes.',
        zh: '这艘渡轮能在四十分钟内把乘客和牲畜运过海峡。',
      },
    ],
    collocations: ['transport goods', 'transport patients to', 'transport livestock'],
    synonyms: ['carry', 'convey', 'haul'],
    cognates: ['export', 'import', 'portable', 'purport'],
    irregularities: [
      'root-teaching-required：transport 把 port「搬运」接上 trans-(横越)，是 port 根「移动」义最完整的动词——对比 export / import 的内外方向，transport 强调位移本身。',
      'trans- 家族：transport(运输) / transplant(移植) / transatlantic(跨大西洋) 的 trans- 都是「横越」——port 在此仍是「搬」。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'portable',
    pos: 'adj',
    cefr: 'B2',
    gloss: '便携的，手提的',
    decomposition: [
      { form: 'port', lemma: 'portare', type: 'root', lang: 'latin', coreImage: '搬运' },
      { form: 'able', lemma: '-abilis', type: 'suffix', lang: 'latin', coreImage: '可…的' },
    ],
    morphemeGloss: 'port(搬运) + -able(可…的)：可以搬着走的 → 便携的、手提的',
    mnemonic: 'port(搬) + able(能)：能被搬走的电器就是 portable——充电宝、手提音箱',
    examples: [
      {
        en: 'The crew switched to a portable generator when the storm cut the main power line.',
        zh: '风暴切断主电缆后，船员换用了一台便携式发电机。',
      },
    ],
    collocations: ['a portable charger', 'a portable generator', 'portable oxygen'],
    synonyms: ['mobile', 'handheld', 'easy to carry'],
    antonyms: ['fixed', 'stationary'],
    cognates: ['export', 'import', 'transport', 'purport'],
    irregularities: [
      'root-teaching-required：portable 用 port(搬) + -able(可…的) 把词根义直接译成「可搬运的」，是 port 根最易迁移到新词的构词模板——见 portable 即可拆 export / import / transport。',
    ],
    frequencyRank: 6500,
    difficulty: 1,
  },
  {
    surface: 'purport',
    pos: 'v',
    cefr: 'C1',
    gloss: '声称，标榜（未必属实）',
    decomposition: [
      { form: 'pur', lemma: 'pro-', type: 'prefix', lang: 'latin', coreImage: '向前·把话带出' },
      { form: 'port', lemma: 'portare', type: 'root', lang: 'latin', coreImage: '搬运·携带' },
    ],
    morphemeGloss:
      'pur-(pro- 向前、把话带出) + port(携带)：把话「带出来说成」… → 声称、标榜',
    mnemonic:
      'pur(pro 带出) + port(携带)：把一份说辞「端出来」——purport to be 声称是，话未必真',
    examples: [
      {
        en: 'Scammers craft messages that purport to be official notices from your bank.',
        zh: '骗子会炮制看似来自银行官方通知的信息。',
      },
    ],
    collocations: ['purport to be', 'purport to come from', 'purport ignorance'],
    synonyms: ['claim', 'profess', 'allege'],
    cognates: ['export', 'import', 'transport', 'portable'],
    irregularities: [
      '前缀变体：pur- 是 pro- 经古法语的变体(por- / pour-)，与法语 porter「搬运」(< portāre) 复合——purport 字面「向前携带」，即「把某说法带出来讲」，待证据层核验。',
      '词义重心：purport 常暗示「声称但未必为真」——purport to be a doctor 暗含说话人怀疑，比 claim 多一层保留态度。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
];

const PORT_CLOZE: DraftCloze[] = [
  {
    wordId: 'export',
    sentence: 'The valley will _____ most of its almonds to processors abroad before the first frost.',
  },
  {
    wordId: 'import',
    sentence:
      'Because local barley is scarce, the brewery has to _____ grain from two neighbouring countries.',
  },
  {
    wordId: 'transport',
    sentence:
      'The new tunnel lets emergency vehicles _____ patients to the city hospital in under twenty minutes.',
  },
  {
    wordId: 'portable',
    sentence: 'The paramedics grabbed the _____ oxygen cylinder and ran up the six flights of stairs.',
  },
  {
    wordId: 'purport',
    sentence:
      'The document _____ to be a signed treaty, but the seal belonged to a museum gift shop.',
  },
];

const PORT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'export',
    translation: '霜冻前，这个山谷会把大部分杏仁出口给海外的加工商。',
    explanation:
      '空在 will 之后作动词原形，后接 most of its almonds(大部分杏仁) 与 to processors abroad(给海外加工商)，描述货物向外流动。ex-(向外) + port(搬运)：往外搬即 export。sell(出售) 可搭配但不体现「运往国外」；ship(装运) 强调运输方式而非跨境交易；deliver(递送) 指本地交付，故选 export。',
  },
  {
    wordId: 'import',
    translation: '由于本地大麦短缺，这家酿酒厂不得不从两个邻国进口谷物。',
    explanation:
      '空在 has to 之后作动词原形，后接 grain(谷物) 与 from two neighbouring countries(来自两个邻国)，描述货物从外地进入。im-(in- 向内) + port(搬运)：往里搬即 import。buy(购买) 不含跨境运输义；source(采购) 偏供应商选择、不强调搬运；export(出口) 方向相反，故选 import。',
  },
  {
    wordId: 'transport',
    translation: '新隧道让急救车辆能在二十分钟内把病人运送到市医院。',
    explanation:
      '空在 lets emergency vehicles 之后作动词原形(使役结构 lets sb do)，后接 patients(病人) 与 to the city hospital(到市医院)，描述从一处到另一处的移动。trans-(横越) + port(搬运)：从一地搬到另一地即 transport。carry(运送) 不含长距离 / 跨区域义；drive(驾驶) 需司机亲自驾车、vehicles 已是主语；deliver(递送) 多用于货物，故选 transport。',
  },
  {
    wordId: 'portable',
    translation: '急救人员抓起便携式氧气瓶，冲上了六层楼梯。',
    explanation:
      '空在 grabbed the 与 oxygen cylinder(氧气瓶) 之间作定语，需要形容词；ran up the six flights of stairs(冲上六层楼) 要求这个氧气瓶能被单人携带移动。port(搬运) + -able(可…的)：可搬着走的即 portable。mobile(可移动的) 多指车辆 / 设备整体可行驶；lightweight(轻量的) 只说重量、不保证可携；fixed(固定的) 方向相反，故选 portable。',
  },
  {
    wordId: 'purport',
    translation: '这份文件声称是一份签署过的条约，但印章来自一家博物馆纪念品店。',
    explanation:
      '空在 The document 之后作谓语动词(第三人称单数)，后接 to be a signed treaty(是一份签署的条约)；but 从句「印章来自纪念品店」说明说法不可信。pur-(pro- 向前带出) + port(携带)：把某说法带出来宣称即 purport。claim(声称) 同义但本题考 port 搬运根；pretend(假装) 主语通常是人、文件不会「假装」；allege(指控) 需接不当行为且主语多为机构，故选 purport。',
  },
];

const PORT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '方向搬运：进与出',
      gloss: 'ex-(向外) / im-(向内) + port(搬运)',
      hook: '港口的两只手：把货搬出去(export)、把货搬进来(import)——首字母就是方向',
      words: ['export', 'import'],
    },
    {
      sense: '位移与可搬运性',
      gloss: 'trans-(横越) + port(搬运)，以及 -able(可…的)',
      hook: '从一地搬到另一地(transport)，搬得动的性质(portable)',
      words: ['transport', 'portable'],
    },
    {
      sense: '把话带出来',
      gloss: 'pur-(向前) + port(携带)：携带言说',
      hook: 'purport 把一份说法「端出来」声称如此——话头向前、真假存疑',
      words: ['purport'],
    },
  ],
  memoryHook:
    'portāre「搬运」：port 是一双搬运的手——向外搬(export)、向内搬(import)、横着搬(transport)、搬得动(portable)，甚至把话搬出来(purport)。',
  analogies: [
    '方向前缀三分：ex-(向外) → export，im-/in-(向内) → import，trans-(横越) → transport——port 不变，前缀定方向，是 port 根最整齐的构词阵列。',
    '同形异义分流：port(portāre 搬运) 与 porta(porta 门) 同写 port——export / transport 是「搬」，portal / portico 是「门」；搬运族不收 door 义词，门族不收搬运义词；porter 的门房义按台账归 porta，不入本根 cognates。',
  ],
};

// ───────────────────────── porta（门，originForm porta；与 port 按 coreImage 分流） ─────────────────────────

const PORTA_WORDS: DraftWord[] = [
  {
    surface: 'portal',
    pos: 'n',
    cefr: 'B2',
    gloss: '入口，正门；（网站 / 平台）门户',
    decomposition: [
      { form: 'port', lemma: 'porta', type: 'root', lang: 'latin', coreImage: '门' },
      { form: 'al', lemma: '-alis', type: 'suffix', lang: 'latin', coreImage: '…的·场所' },
    ],
    morphemeGloss:
      'port(门，porta) + -al(-alis …的 / 场所)：门所在的那个位置 → 入口、正门、门户',
    mnemonic:
      'port(a)(门) + al：城堡正门是 portal，网站首页入口也是 portal——「门」的抽象化',
    examples: [
      {
        en: 'Visitors entered through a glass portal that slid open before they reached it.',
        zh: '访客穿过一道玻璃门进入——他们还没走到，门就滑开了。',
      },
    ],
    collocations: ['the main portal', 'a customer portal', 'the portal to'],
    synonyms: ['entrance', 'gateway', 'doorway'],
    cognates: ['porter', 'porch', 'portcullis', 'portico'],
    irregularities: [
      'root-teaching-required：portal 是 porta「门」根唯一的 B2 高频词——先立「门 = 一切出入口」的意象，porter / porch / portico / portcullis 才能挂在同一扇门上。',
      '语义分层：portal 的实体义(正门) 与抽象义(网站门户、行业门户) 同源——数字时代「进门」的动作从石拱门搬到了屏幕首页。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
  {
    surface: 'porter',
    pos: 'n',
    cefr: 'B2',
    gloss: '门房，看门人',
    decomposition: [
      { form: 'port', lemma: 'porta', type: 'root', lang: 'latin', coreImage: '门' },
      { form: 'er', lemma: '-arius', type: 'suffix', lang: 'latin', coreImage: '从事…的人' },
    ],
    morphemeGloss: 'port(门，porta) + -er(-arius 从事…的人)：守在门边的人 → 门房、看门人',
    mnemonic:
      'port(a)(门) + er(人)：站在门口替你开门、收信的那个人——porter 门房',
    examples: [
      {
        en: 'The porter of the old apartment block knew every resident by the sound of their footsteps.',
        zh: '这栋老公寓的门房光听脚步声就能认出每一位住户。',
      },
    ],
    collocations: ['the hall porter', 'a night porter', 'porter at the gate'],
    synonyms: ['doorman', 'gatekeeper', 'concierge'],
    cognates: ['portal', 'porch', 'portcullis', 'portico'],
    irregularities: [
      'root-teaching-required：porter 是 porta「门」根的生活锚点——「门边干活的人」直接把 porta 落到一张面孔上，且必须在此与 portāre(搬运) 的 porter(搬运工) 划界。',
      '同形异义按台账分流：本词取门房义(porta 门 + -er 人)，台账 note 已冻结；porter 另有 portāre「搬运」的搬运工义，属 port 根——一个 surface 两根，按 coreImage 各归各家。',
    ],
    frequencyRank: 9500,
    difficulty: 1,
  },
  {
    surface: 'porch',
    pos: 'n',
    cefr: 'B2',
    gloss: '门廊，有顶入口走道',
    decomposition: [
      { form: 'porch', lemma: 'porta', type: 'root', lang: 'latin', coreImage: '门' },
    ],
    morphemeGloss:
      'porch(porta 门的英语反射)：门前方带顶的那块过渡空间 → 门廊',
    mnemonic:
      'porch 里藏着 porta(门) 的影子：推门出来、还没下台阶的那块带顶地方——porch 门廊',
    examples: [
      {
        en: 'They painted the porch floor blue and kept the porch swing oiled through the summer.',
        zh: '他们把门廊地板刷成蓝色，整个夏天都给门廊秋千上油保养。',
      },
    ],
    collocations: ['sit on the porch', 'a wraparound porch', 'the front porch'],
    synonyms: ['stoop', 'veranda', 'entrance walkway'],
    cognates: ['portal', 'porter', 'portcullis', 'portico'],
    irregularities: [
      'root-teaching-required：porch 是 porta「门」根的 B2 生活词——由「门廊」这块门前方的空间讲 porta 的家族延伸，学生能把 portico / portal 一并挂到「门的周围」。',
      '音变说明：porch < Middle English porche < Old French porche < Latin porticus < porta(门)——拉丁 -tic- 经法语脱落、词尾转为 -ch，拼写里已不见 -t-，仍属 porta 门家族，待证据层核验；decomposition 以全词为 root 反射，无独立后缀。',
    ],
    frequencyRank: 6500,
    difficulty: 1,
  },
  {
    surface: 'portcullis',
    pos: 'n',
    cefr: 'C2',
    gloss: '（城堡）吊闸，闸门',
    decomposition: [
      { form: 'port', lemma: 'porta', type: 'root', lang: 'latin', coreImage: '门' },
      { form: 'cullis', lemma: '-coleis', type: 'suffix', lang: 'french', coreImage: '滑落的' },
    ],
    morphemeGloss:
      'port(门，porta) + -cullis(法语「滑落的」)：可以滑落下来的门 → 城堡吊闸',
    mnemonic:
      'port(a)(门) + cullis(滑落)：城门上方那道能「哗」地放下来的铁栅门——portcullis 吊闸',
    examples: [
      {
        en: 'The reenactors lowered the wooden portcullis just as the attacking party reached the gate.',
        zh: '扮演攻城的一方刚冲到门前，重演者就放下了木制吊闸。',
      },
    ],
    collocations: ['lower the portcullis', 'a castle portcullis', 'the portcullis gate'],
    synonyms: ['sliding gate', 'grated gate'],
    cognates: ['portal', 'porter', 'porch', 'portico'],
    irregularities: [
      '复合词源：portcullis 源自 Anglo-Norman porte coleiz「滑落的门」——port- 取 porta(门) 的门义，-coleiz 意为「滑落的」，经法语并入英语；词义核心是「门」，故按 FALLBACK_ROOTS 归 porta 门家族，待证据层核验。',
      '场景限定：portcullis 专指中世纪城堡 / 要塞入口可垂直放下的栅门，现代建筑不用——C2 词靠历史场景记忆。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
  {
    surface: 'portico',
    pos: 'n',
    cefr: 'C1',
    gloss: '（古典建筑）柱廊，门廊',
    decomposition: [
      { form: 'port', lemma: 'porta', type: 'root', lang: 'latin', coreImage: '门' },
      { form: 'ico', lemma: '-icum', type: 'suffix', lang: 'latin', coreImage: '带…的建筑' },
    ],
    morphemeGloss:
      'port(门，porta) + -ico(-icum 建筑名词)：门前方的柱列建筑 → 柱廊、门廊',
    mnemonic:
      'port(a)(门) + ico：神庙正门前那一排柱子撑起的门面——portico 柱廊',
    examples: [
      {
        en: 'The museum widened its portico so tour groups could shelter from the rain.',
        zh: '博物馆加宽了柱廊，好让旅游团躲雨。',
      },
    ],
    collocations: ['a columned portico', 'the temple portico', 'stand under the portico'],
    synonyms: ['colonnade', 'covered entrance'],
    cognates: ['portal', 'porter', 'porch', 'portcullis'],
    irregularities: [
      '词源路径：portico 意大利语 < 拉丁 porticus < porta(门)——-icus 是拉丁形容词 / 场所后缀，port- 仍是「门」，不是 portāre「搬运」。',
      '与 porch 对照：portico(柱廊，C1) 与 porch(门廊，B2) 同指门前方的过渡空间，portico 特指带柱列的古典形制——同一家族、不同规格。',
    ],
    frequencyRank: 14000,
    difficulty: 2,
  },
];

const PORTA_CLOZE: DraftCloze[] = [
  {
    wordId: 'portal',
    sentence:
      'Shoppers now enter the mall through a revolving _____ on the east side instead of the old doors.',
  },
  {
    wordId: 'porter',
    sentence:
      'The night _____ unlocked the side entrance for the guests who had missed the last shuttle.',
  },
  {
    wordId: 'porch',
    sentence:
      'The surveyor noted that the west-facing _____ collected rainwater and needed new boards before winter.',
  },
  {
    wordId: 'portcullis',
    sentence:
      'During the reenactment, the guard cranked the iron _____ down to show how the gate once worked.',
  },
  {
    wordId: 'portico',
    sentence:
      'Tour groups gather under the marble _____ to avoid the midday sun before entering the museum.',
  },
];

const PORTA_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'portal',
    translation: '如今顾客从东侧的旋转门进入商场，而不是走旧大门。',
    explanation:
      '空在 a revolving(旋转的) 之后作宾语中心词，需要名词；enter the mall(进入商场) 与 instead of the old doors(而非旧大门) 说明缺的是「入口」这一构件。port(门，porta) + -al(场所名词)：门所在之处即 portal。entrance(入口) 语义可通但本题考 porta 词根；door(门) 与 instead of the old doors 语义重复；gate(闸口) 多指车站 / 机场通道，故选 portal。',
  },
  {
    wordId: 'porter',
    translation: '夜班门房为错过末班接驳车的客人打开了侧门。',
    explanation:
      '空在 The night 之后作主语中心词，与 unlocked the side entrance(打开侧门) 构成主谓，需要指人的名词；night(夜班) 标明岗位时段。port(门，porta) + -er(-arius 从事…的人)：守在门边的人即 porter。doorman(门卫) 同义但本题考 porta 词根；guard(警卫) 职责是安保而非开门迎客；attendant(服务员) 范围过宽，故选 porter。(本组 porter 取门房义，台账已冻结。)',
  },
  {
    wordId: 'porch',
    translation: '测绘员指出，朝西的门廊会积水，入冬前需要更换木板。',
    explanation:
      '空在 the 与 collected rainwater(积水) 之间作主语中心词，需要名词；west-facing(朝西的) 与 needed new boards(需要新木板) 描述的是一处带木板的户外建筑构件。porch < 拉丁 porticus < porta(门)：门前方带顶的过渡空间即 porch。veranda(游廊) 通常环绕房屋一侧、更长；deck(平台) 无顶且不与门相连；balcony(阳台) 位于楼层外侧、不接地，故选 porch。',
  },
  {
    wordId: 'portcullis',
    translation: '在历史重演中，守卫摇下铁制吊闸，展示这道城门当年的运作方式。',
    explanation:
      '空在 the iron(铁制的) 与 down 之间作宾语中心词，需要名词；cranked(摇动) 与 show how the gate once worked(展示城门当年如何运作) 指向城堡入口可升降的栅门。port(门，porta) + -cullis(法语「滑落的」)：可滑落下来的门即 portcullis。gate(城门) 与 the gate 语义重复、粒度不符；fence(栅栏) 不能升降；drawbridge(吊桥) 是水平翻转、不是垂直下落，故选 portcullis。',
  },
  {
    wordId: 'portico',
    translation: '旅游团在进馆前聚集在大理石柱廊下躲避正午的太阳。',
    explanation:
      '空在 the marble(大理石的) 与 to avoid the midday sun 之间作宾语中心词，需要名词；under(在…下面) 与 entering the museum(进馆前) 说明这是建筑入口处的一块带顶遮蔽空间。port(门，porta) + -ico(-icum 建筑名词)：门前方的柱列建筑即 portico。colonnade(柱廊) 同义但本题考 porta 词根；porch(门廊) 无柱列形制、与 marble(大理石) 的古典语境不符；awning(遮阳篷) 是软质临时设施，故选 portico。',
  },
];

const PORTA_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '门与出入口',
      gloss: '门本身及其抽象化入口',
      hook: 'porta 是一切「过门」的动作：正门是 portal，网站门户也是 portal',
      words: ['portal'],
    },
    {
      sense: '门边与门前',
      gloss: '门前方、门上、门旁的建筑与设施',
      hook: '门廊 porch、柱廊 portico、可滑落的吊闸 portcullis——门的左膀右臂',
      words: ['porch', 'portico', 'portcullis'],
    },
    {
      sense: '门边的人',
      gloss: '守门、替人开门的施事',
      hook: '门口那个人 porter——门房义按台账冻结，与搬运工 porter 分家',
      words: ['porter'],
    },
  ],
  memoryHook:
    'porta「门」：port 是一扇门——进门的地方叫 portal，门边的人叫 porter，门前方的空间叫 porch / portico，门上能放下的铁栅叫 portcullis。',
  analogies: [
    '同形异义分流：porta(门) 与 portāre(搬运) 同写 port——portal / porch / portico / portcullis 属门，export / transport 属搬运；porter 一形两根，本组按台账取门房义。',
    '门的空间语法：门里(portal 入口)、门外带顶(porch 门廊)、门前带柱(portico 柱廊)、门上可落(portcullis 吊闸)——porta 家族是一套围绕门的建筑词汇。',
  ],
};

// ───────────────────────── pend（悬挂，originForm pendēre；与未来对位根 pend-body 分流） ─────────────────────────

const PEND_WORDS: DraftWord[] = [
  {
    surface: 'append',
    pos: 'v',
    cefr: 'C1',
    gloss: '附加，添加（接到末尾）',
    decomposition: [
      { form: 'ap', lemma: 'ad-', type: 'prefix', lang: 'latin', coreImage: '向·朝向' },
      { form: 'pend', lemma: 'pendēre', type: 'root', lang: 'latin', coreImage: '悬挂' },
    ],
    morphemeGloss:
      'ap-(ad- 向，双唇音前同化为 ap-) + pend(悬挂)：把一件东西挂到另一件上 → 附加、添加',
    mnemonic:
      'ap(ad 向) + pend(挂)：把附页「挂」到正文后面就是 append——文件末尾接上去的那一段',
    examples: [
      {
        en: 'The editor asked the author to append a note explaining the missing chapter.',
        zh: '编辑请作者在文末补一段说明，解释缺失的那一章。',
      },
    ],
    collocations: ['append a note to', 'append data to the file', 'append a signature'],
    synonyms: ['add', 'attach', 'affix'],
    antonyms: ['remove', 'delete'],
    cognates: ['pendant', 'depend', 'pendulum', 'suspend'],
    irregularities: [
      '词缀与词尾：ap- 是 ad- 在双唇音 p 前的同化形(ad- + pend → ap·pend，d 脱落、p 承接)；拉丁不定式词尾 -re 未进入英语，英语 append 的词尾 -d 属拉丁动词词干 pend- 本身，故 decomposition 恰为 ap- + pend 两词素（root 形态仍为冻结 form pend、lemma pendēre），待证据层核验。',
    ],
    frequencyRank: 13000,
    difficulty: 2,
  },
  {
    surface: 'pendant',
    pos: 'n',
    cefr: 'C1',
    gloss: '坠子，垂饰',
    decomposition: [
      { form: 'pend', lemma: 'pendēre', type: 'root', lang: 'latin', coreImage: '悬挂' },
      {
        form: 'ant',
        lemma: '-ans',
        type: 'suffix',
        lang: 'latin',
        coreImage: '正在…的（分词形容词）',
      },
    ],
    morphemeGloss:
      'pend(悬挂) + -ant(-ans 正在…的)：正垂挂着的那件东西 → 坠子、垂饰',
    mnemonic:
      'pend(挂) + ant：正「挂」在那儿的那件东西——项链垂下来的 pendant，吊灯垂下来的 pendant',
    examples: [
      {
        en: 'The jeweller set the sapphire in a gold pendant for her birthday.',
        zh: '珠宝匠把那枚蓝宝石镶成一条金坠子，作为她的生日礼物。',
      },
    ],
    collocations: ['a silver pendant', 'a pendant lamp', 'wear a pendant'],
    synonyms: ['charm', 'drop', 'hanging ornament'],
    cognates: ['append', 'depend', 'pendulum', 'suspend'],
    irregularities: [
      '分词名词化：-ant(-ans) 是拉丁现在分词后缀「正在…的」，pendant 字面「正垂挂着的(东西)」，名词化后指垂挂的饰物——吊坠挂在链上、灯罩垂在灯下，都是 pendant，待证据层核验。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'depend',
    pos: 'v',
    cefr: 'B2',
    gloss: '依靠，依赖；（条件、结果）取决于。',
    decomposition: [
      { form: 'de', lemma: 'de-', type: 'prefix', lang: 'latin', coreImage: '向下' },
      { form: 'pend', lemma: 'pendēre', type: 'root', lang: 'latin', coreImage: '悬挂' },
    ],
    morphemeGloss:
      'de-(向下) + pend(挂) → 挂在…之下 → 依附、由…支撑，引申为“依赖、取决于”。',
    mnemonic:
      'de(向下) + pend(挂)：把雨伞挂在屋檐下的钉子上——伞的全部重量都「挂在」那颗钉子上，出门你 depend on(依靠) 的就是它',
    examples: [
      {
        en: 'You can depend on the night train to arrive within five minutes of its scheduled time.',
        zh: '你可以指望夜班火车在预定时间前后五分钟内到达。',
      },
    ],
    collocations: ['depend on her advice', 'depend entirely on the weather', 'a report we all depend on'],
    synonyms: ['rely', 'count on', 'rest on'],
    antonyms: ['independent', 'self-sufficient'],
    cognates: ['append', 'pendant', 'pendulum', 'suspend'],
    irregularities: [
      'root-teaching-required：depend 是 pend「悬挂」根唯一的 B2 高频动词——先讲 de-(向下) + pend(挂) 给出「挂在…之下」的意象，append / pendant / pendulum / suspend 才有共同抓手；且必须在此与 pend-body(称量·支付) 划界，depend 属悬挂引申义。',
      '词源路径：depend < 中古英语 dependen < 古法语 dependre < 拉丁 dependeō(de- 向下 + pendēre 悬挂)，字面「挂在…之下」，由空间悬垂引申为抽象依附与取决；与 pend-body(pendere 称量·支付) 无关，待证据层 quote 核验。',
    ],
    frequencyRank: 2500,
    difficulty: 2,
  },
  {
    surface: 'pendulum',
    pos: 'n',
    cefr: 'C1',
    gloss: '（钟表的）摆，摆锤',
    decomposition: [
      { form: 'pend', lemma: 'pendēre', type: 'root', lang: 'latin', coreImage: '悬挂' },
      { form: 'ulum', lemma: '-ulum', type: 'suffix', lang: 'latin', coreImage: '指小·器具名词' },
    ],
    morphemeGloss:
      'pend(悬挂) + -ulum(指小·器具名词)：悬挂着摆动的小器具 → 钟摆、摆锤',
    mnemonic:
      'pend(挂) + ulum(器)：挂在支架上左右晃的那件东西——落地钟里来回摆的 pendulum',
    examples: [
      {
        en: 'The longcase clock stopped when its pendulum caught on a loose weight.',
        zh: '落地钟的摆卡在了松动的重锤上，钟停了。',
      },
    ],
    collocations: ['a clock pendulum', 'the pendulum swings', 'a pendulum of opinion'],
    synonyms: ['bob', 'swing', 'oscillating weight'],
    cognates: ['append', 'pendant', 'depend', 'suspend'],
    irregularities: [
      '词尾后缀：-ulum 是拉丁指小·器具名词后缀(如 speculum「观察镜 / 器具」)，pendulum 字面「悬挂着的小器具」——钟摆就是挂在支架上摆动的那件器具；与 pend-body(称量·支付) 无关，待证据层核验。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'suspend',
    pos: 'v',
    cefr: 'B2',
    gloss: '暂停，中止；使悬空',
    decomposition: [
      { form: 'sus', lemma: 'sub-', type: 'prefix', lang: 'latin', coreImage: '在下·从下托住' },
      { form: 'pend', lemma: 'pendēre', type: 'root', lang: 'latin', coreImage: '悬挂' },
    ],
    morphemeGloss:
      'sus-(sub- 在下、从下托住) + pend(悬挂)：从下面吊住使其悬空 → 暂停，中止；使悬空',
    mnemonic:
      'sus(sub 下面) + pend(挂)：把一件事「吊起来」先不处理——suspend the service 暂停服务',
    examples: [
      {
        en: 'The airline will suspend all flights to the region until the runway is repaired.',
        zh: '在跑道修好之前，该航空公司会暂停飞往该地区的所有航班。',
      },
    ],
    collocations: ['suspend service', 'suspend a licence', 'suspend judgment'],
    synonyms: ['halt', 'postpone', 'interrupt'],
    antonyms: ['resume', 'continue'],
    cognates: ['append', 'pendant', 'depend', 'pendulum'],
    irregularities: [
      'root-teaching-required：suspend 是 pend「悬挂」根最高频的动词锚点——sus-(sub- 从下吊住) + pend(挂) 把「暂停」变成一幅「吊起来搁置」的动作图，append / depend / pendant / pendulum 都能沿这个图展开；且须与 pend-body(称量·支付) 划界。',
      '前缀同化：sus- 是 sub- 在 p 前的同化形(sub- + pend → sus·pend)，与 suspect(sus- + spect) 同一规则；「使悬空」本义保留在 suspension bridge(悬索桥) 与 suspend a model from the ceiling(把模型吊在天花板下) 中。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
];

const PEND_CLOZE: DraftCloze[] = [
  {
    wordId: 'append',
    sentence:
      'Before sending the report, she chose to _____ an appendix listing every source she had cited.',
  },
  {
    wordId: 'pendant',
    sentence:
      'The gift shop sold a silver _____ in the shape of a compass to travellers passing through.',
  },
  {
    wordId: 'depend',
    sentence:
      'Whether the bridge reopens on schedule will _____ entirely on how quickly the crews clear the landslide.',
  },
  {
    wordId: 'pendulum',
    sentence:
      'The old hall clock began to keep perfect time again once the clockmaker realigned its _____.',
  },
  {
    wordId: 'suspend',
    sentence:
      'The school chose to _____ the coach for two matches after the fight broke out during practice.',
  },
];

const PEND_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'append',
    translation: '发送报告前，她决定在文末附上一份列出所有引用来源的附录。',
    explanation:
      '空在 chose to 之后作动词原形，后接 an appendix(一份附录) 与 listing every source she had cited(列出她引用过的每一条来源)，描述的是把补充材料接到正文之后。ap-(ad- 向，双唇音前同化为 ap-) + pend(悬挂)：把一件东西挂到另一件上，即附加、添加。add(增加) 语义可通但本题考 pend 词根，且 append 特指接到末尾；attach(附上) 强调物理或邮件附件、不指正文续写；insert(插入) 指插入中间而非接在后面，故选 append。',
  },
  {
    wordId: 'pendant',
    translation: '礼品店向途经的旅行者出售一种指南针形状的银质坠子。',
    explanation:
      '空在 a silver 之后作宾语中心词，需要名词；in the shape of a compass(指南针形状) 与 travellers passing through(途经的旅行者) 说明这是一件可佩戴的随身饰物。pend(悬挂) + -ant(正在…的分词)：正垂挂着的那件东西即 pendant。necklace(项链) 是整条链、不含单件坠饰义；brooch(胸针) 别在胸前、不靠悬挂；charm(小挂饰) 多串在手链上且强调小巧，故选 pendant。',
  },
  {
    wordId: 'depend',
    translation: '大桥能否按期重新通车，将完全取决于抢修人员清理塌方的速度。',
    explanation:
      '空在 will 之后、entirely on 之前，需要动词原形，后接 on how quickly the crews clear the landslide(抢修人员清理塌方的速度) 这一条件从句——句意是「能否按期通车完全______于清理速度」，考「取决于」的动词义。de-(向下) + pend(挂)：挂在…之下，由空间上的悬垂引申为抽象上的依附与取决，即依赖、取决于。suspend(暂停) 是及物动词、须直接带宾语，不能接 on 从句，且「人为中止」与「由条件决定」方向不符；append(附加) 须把具体材料接到末尾，抽象条件无法被「接到末尾」；hang(悬挂) 需要可被悬挂的具体对象，whether 从句不是实物，故选 depend。',
  },
  {
    wordId: 'pendulum',
    translation: '钟表匠重新校准了老厅钟的摆之后，它又开始走得非常准了。',
    explanation:
      '空在 its 之后作 realigned(重新校准) 的宾语，需要名词；the old hall clock began to keep perfect time again(老厅钟又开始走得极准) 说明被校准的是钟的走时机件。pend(悬挂) + -ulum(指小·器具名词)：悬挂着摆动的器具即 pendulum。gears(齿轮) 是传动部件、与悬挂摆动无关；hands(指针) 只显示时间、不决定走时快慢；spring(发条) 提供动力、而 realigned(校准对齐) 更常用于摆的悬挂角度，故选 pendulum。',
  },
  {
    wordId: 'suspend',
    translation: '训练中发生斗殴后，学校决定让这名教练停赛两场。',
    explanation:
      '空在 chose to 之后作动词原形，后接 the coach(这名教练) 与 for two matches(停赛两场)，描述的是因违纪而中止其参赛资格。sus-(sub- 从下吊住) + pend(悬挂)：把一件事「吊起来」搁置，即暂停、中止。fire(解聘) 是永久处置、与 for two matches 的限期不符；punish(处罚) 语义过泛、不表达停职停赛；relegate(降级) 指调入低级别联赛，故选 suspend。',
  },
];

const PEND_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '悬挂·垂落',
      gloss: 'pend 本义：挂在某物上、垂下来',
      hook: 'pend(挂) + -ant / -ulum：正垂挂的饰物(pendant)、悬挂摆动的器具(pendulum)',
      words: ['pendant', 'pendulum'],
    },
    {
      sense: '依附·挂起',
      gloss: '挂在另一物之下：附加、依赖、暂停',
      hook: '接到末尾(append)、挂在…之下而依赖(depend)、从下面吊住而暂停(suspend)——「挂着」就是「吊在另一物上」',
      words: ['append', 'depend', 'suspend'],
    },
  ],
  memoryHook:
    'pendēre「悬挂」：pend 是一根挂绳——挂上去是 append(附加)，挂着的饰物是 pendant，悬挂摆动的机件是 pendulum，挂在…之下而依赖、取决于是 depend，把事情吊起来搁置是 suspend。',
  analogies: [
    'pend ↔ pend-body 未来对位根：pend(pendēre 悬挂，order 37，本组) 与 pend-body(pendere 称量·支付，order 41，尚未建词) 同写 pend，仅靠 ē 的长短与 coreImage 分家——本组 5 词全部取「悬挂」义，称量 / 支付义词一律不入；待 pend-body 建词后两根并排对照。',
    '方向前缀对：ad-(向) 与 sub-(在下) 是 pend 的两个方向——ad- 把东西挂上去(append)，sub- 把东西从下面吊住(suspend)；同写 -pend，一上一下，与 port 根的 ex- / im- 方向阵列同型。',
  ],
};

// ───────────────────────── 组装 ─────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'man-crazy',
    words: MAN_CRAZY_WORDS,
    cloze: MAN_CRAZY_CLOZE,
    clozeNotes: MAN_CRAZY_CLOZE_NOTES,
    rootMemory: MAN_CRAZY_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        'man-crazy 5 词语义草稿：surface/pos/cefr 逐字沿用 wave-1 台账；拆解/例句/助记/解析/根记忆为 Claude 教学起草（ai-draft）',
    },
  },
  {
    rootId: 'op',
    words: OP_WORDS,
    cloze: OP_CLOZE,
    clozeNotes: OP_CLOZE_NOTES,
    rootMemory: OP_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        'op 5 词语义草稿（池 3 均非 opus 劳动义，全根 claude-fallback 依台账）：surface/pos/cefr 逐字沿用 wave-1 台账；词源证据待 batch:fetch 核验',
    },
  },
  {
    rootId: 'port',
    words: PORT_WORDS,
    cloze: PORT_CLOZE,
    clozeNotes: PORT_CLOZE_NOTES,
    rootMemory: PORT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        'port 5 词语义草稿（搬运 portāre，池 15）：surface/pos/cefr 逐字沿用 wave-1 台账；拆解/例句/助记/解析/根记忆为 Claude 教学起草（ai-draft）',
    },
  },
  {
    rootId: 'porta',
    words: PORTA_WORDS,
    cloze: PORTA_CLOZE,
    clozeNotes: PORTA_CLOZE_NOTES,
    rootMemory: PORTA_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        'porta 5 词语义草稿（门 portus / porta，池 15 共享，与 port 按 coreImage 分流）：surface/pos/cefr 逐字沿用 wave-1 台账；porch/portcullis/portico 为 claude-fallback，词源证据待 batch:fetch 核验',
    },
  },
  {
    rootId: 'pend',
    words: PEND_WORDS,
    cloze: PEND_CLOZE,
    clozeNotes: PEND_CLOZE_NOTES,
    rootMemory: PEND_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        'pend 5 词语义草稿（悬挂 pendēre，池 5 全 harvest、证据已齐；顶替 man-flow）：surface/pos/cefr 逐字沿用 wave-1 台账；拆解/例句/助记/解析/根记忆为 Claude 教学起草（ai-draft）',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-06',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-1 组起草：man-crazy/op/port/porta/pend',
};

// 起草期自检：cognates 越池 = 下游闸门 error（draft-rules §2.8 / §6.5）
for (const draft of DRAFTS) {
  for (const word of draft.words) {
    for (const c of word.cognates) {
      if (!COGNATE_POOL.has(c)) {
        throw new Error(
          `cognate 越池：${word.surface} → ${c}（不在已落盘 70 词或本组 25 词内）`,
        );
      }
    }
  }
}
