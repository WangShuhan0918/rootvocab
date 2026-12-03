import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-2 组草稿 group-10：corp（身体 corpus, corporis）·
 * nas（鼻子 nāsus）· aqu（水 aqua）· terr（土地 terra）· terre（恐吓 terrēre）
 * ——wave-2 台账切片（25 词，5 根 × 5 词）。
 *
 * 执行序红线（PLAN.md:125）：本文件是**第一步草稿**（ai 语义），机械字段
 * （IPA、词源引文）由 scripts/fetch-etymology.ts 从 Wiktionary 证据抽取，
 * 题目由组装器按模板生成，闸门校验通过后才允许 --sign 签署。
 * 本文件**只含语义层**：verification / ipa / reviewStatus / provenance
 * 不得出现在 DraftWord 中，它们只能由证据层与签署步骤产生。
 *
 * 同形异义 / 近形分流（本组最易错，按 coreImage 严格执行）：
 *  - terr（拉丁 terra 土地，order 46）与 terre（拉丁 terrēre 恐吓，order 46）
 *    同写 terr、共享机械池 T#35：terr 只收土地义（terrain / terrestrial /
 *    territory / subterranean / terrace），terre 只收恐吓义（terror / terrible /
 *    terrific / terrify / deter）——义不属者绝不写入对方根。
 *  - nas（拉丁 nāsus 鼻子，order 44）与已建 nat 根（拉丁 nasci 出生，order 34）
 *    拼写近缘、id 不同：nas 只收鼻子义 5 词（台账 harvest），已落盘的
 *    nascent / prenatal 等出生义词属 nat，绝不作 nas 的 cognates。
 *  - fallback（FALLBACK_ROOTS 已登记，词源证据待 batch:fetch 核验）：
 *    corp 池 0——5 词全部 Claude 依 originForm corpus, corporis 补；
 *    terre 池 7 全为土地义、恐吓义机械层不可达——5 词全部 Claude 依
 *    originForm terrēre 补。fallback 词的义项以本根 coreImage 为准，
 *    台账词不改写、不换。
 *  - 本组部分词含第二词根（aquaculture 的 cultūra、aqueduct 的 ducere
 *    等）：为守住「恰好 1 个 root 词素」红线，非目标词根按前缀 / 后缀形
 *    记录（同 odont 在 orthodontist、art 在 artifact 的口径），并在
 *    irregularities 注明，待证据层核验；nas 组的 nasalis 为 nāsus +
 *    -ālis 单根解剖名词，不含第二词根。
 *
 * provenance 诚实标注：surface / pos / cefr 逐字沿用 M4 wave-2 台账
 * （Claude 估计，ai-draft）；gloss / 拆解 / 例句 / 搭配 / 助记 / 解析 /
 * 根记忆为 Claude 教学语义起草；frequencyRank / difficulty 按词频常识
 * 估填，**无权威源**。
 */

/** 已落盘 220 词 surface（data/batches/index ALL_WORDS，与 /tmp/landed-surfaces.txt 逐字一致） */
const EXISTING220 = [
  'abduct',
  'abrupt',
  'abstract',
  'adduct',
  'admit',
  'adverse',
  'advocate',
  'aggression',
  'anomie',
  'antinomy',
  'append',
  'artifact',
  'attract',
  'autonomy',
  'benefactor',
  'circumlocution',
  'circumspect',
  'cognate',
  'cognition',
  'cognizant',
  'cognoscenti',
  'commensurate',
  'commit',
  'compel',
  'conduct',
  'conform',
  'congenital',
  'conscience',
  'conscientious',
  'conscious',
  'construct',
  'construction',
  'contract',
  'contradict',
  'controversy',
  'converse',
  'cooperate',
  'cooperative',
  'corrupt',
  'deduct',
  'degenerate',
  'dement',
  'dementia',
  'denature',
  'detract',
  'diaphanous',
  'dictate',
  'dimension',
  'disrupt',
  'edict',
  'efficacy',
  'efficient',
  'elocution',
  'eloquent',
  'emancipate',
  'epiphany',
  'equivocal',
  'etymology',
  'evident',
  'evocative',
  'expel',
  'export',
  'express',
  'facilitate',
  'facsimile',
  'factitious',
  'formal',
  'formation',
  'formula',
  'formulate',
  'heterogeneous',
  'homogeneous',
  'ignominy',
  'immanent',
  'immense',
  'import',
  'impression',
  'impressive',
  'improvident',
  'impulse',
  'incognito',
  'indictment',
  'induction',
  'inexorable',
  'ingress',
  'innate',
  'innocence',
  'innocent',
  'innocuous',
  'innovation',
  'innovative',
  'instruct',
  'interlocutor',
  'intermittent',
  'interrupt',
  'introspection',
  'invidious',
  'kleptomania',
  'logic',
  'loquacious',
  'maneuver',
  'mania',
  'maniac',
  'manic',
  'manifest',
  'manor',
  'mansion',
  'manufacture',
  'manuscript',
  'measurement',
  'megalomania',
  'memento',
  'mensuration',
  'mental',
  'mentality',
  'microscope',
  'misnomer',
  'mitochondrial',
  'mitochondrion',
  'mitosis',
  'mitosome',
  'mitotic',
  'monologue',
  'morphological',
  'nascent',
  'neologism',
  'noble',
  'nocebo',
  'nocuous',
  'nomenclature',
  'nominal',
  'nominate',
  'nomothetic',
  'notice',
  'notify',
  'notion',
  'notorious',
  'novice',
  'novitiate',
  'obstruct',
  'omniscient',
  'opera',
  'operator',
  'operetta',
  'oppress',
  'oracle',
  'oration',
  'orator',
  'oratory',
  'orthodontist',
  'orthodox',
  'orthographic',
  'orthopedic',
  'orthotic',
  'pendant',
  'pending',
  'pendulum',
  'periscope',
  'permanence',
  'permanent',
  'phantom',
  'phenomenon',
  'porch',
  'portable',
  'portal',
  'portcullis',
  'porter',
  'portico',
  'precognition',
  'prenatal',
  'prescient',
  'proficient',
  'progeny',
  'progress',
  'prolific',
  'propel',
  'prospect',
  'proverb',
  'providence',
  'purport',
  'regress',
  'remit',
  'renovation',
  'repel',
  'rescind',
  'rescission',
  'retract',
  'retrospect',
  'reverse',
  'revocation',
  'rupture',
  'sacrifice',
  'scissile',
  'scissors',
  'scissure',
  'scope',
  'stethoscope',
  'structure',
  'suppress',
  'suspect',
  'suspend',
  'taxonomy',
  'telescope',
  'theophany',
  'transgress',
  'transmit',
  'transport',
  'veracious',
  'verbal',
  'verbatim',
  'verbose',
  'verbosity',
  'verdict',
  'verify',
  'verisimilar',
  'verisimilitude',
  'verity',
  'versatile',
  'videlicet',
  'vociferous',
] as const;

/** 本组 25 词（台账 surface，按 drafts 顺序：corp, nas, aqu, terr, terre） */
const GROUP25 = [
  'corporate',
  'corporation',
  'corpus',
  'corporal',
  'corporeal',
  'nasal',
  'intranasal',
  'nasality',
  'nasalis',
  'nasalance',
  'aquatic',
  'aquarium',
  'aquaculture',
  'aqueduct',
  'aquifer',
  'terrain',
  'terrestrial',
  'territory',
  'subterranean',
  'terrace',
  'terror',
  'terrible',
  'terrific',
  'terrify',
  'deter',
] as const;

// 合法 cognates 池 = 已落盘 220 词 + 本组 25 词（draft-rules §2.8 / §6.5）
const COGNATE_POOL: ReadonlySet<string> = new Set<string>([...EXISTING220, ...GROUP25]);

// ───────────────────────── corp（身体，originForm corpus, corporis） ─────────────────────────

const CORP_WORDS: DraftWord[] = [
  {
    surface: 'corporate',
    pos: 'adj',
    cefr: 'B2',
    gloss: '法人的，公司的；团体的',
    decomposition: [
      { form: 'corpor', lemma: 'corpus', type: 'root', lang: 'latin', coreImage: '躯体' },
      { form: 'ate', lemma: '-ātus', type: 'suffix', lang: 'latin', coreImage: '…的·成为…的' },
    ],
    morphemeGloss:
      'corpor(结成一个身体，corpus 的派生词干) + -ate(…的，拉丁分词形容词后缀)：被整合进同一个身体里的 → 法人的、公司的；整个组织共有的 → 团体的',
    mnemonic:
      'corpor(身体) + ate：一家公司就是一个「合起来的身体」——各部门共用一个法人身份、共担一份责任 → corporate identity 企业形象',
    examples: [
      {
        en: 'The corporate headquarters moved into a glass tower near the river.',
        zh: '公司总部搬进了河边的一栋玻璃塔楼。',
      },
    ],
    collocations: ['corporate culture', 'corporate identity', 'a corporate client'],
    synonyms: ['organizational', 'company-wide', 'collective'],
    antonyms: ['individual', 'private'],
    cognates: ['corporation', 'corpus', 'corporal', 'corporeal'],
    irregularities: [
      'root-teaching-required：corporate 是 corp「躯体」根的 B2 入口——corpor(结成一个身体) + -ate(…的) 把「身体」变成「合为一体的组织」，学生由此第一次看到 corpus 不只指躯体 / 尸体，还直接生成「法人公司」。',
      '词源说明：corporate < Latin corporatus，corporare「组成一个身体」的分词，-ate 在此是分词形容词后缀(同 accurate、adequate 的 -ate 口径)，不是动词后缀，待证据层核验。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
  {
    surface: 'corporation',
    pos: 'n',
    cefr: 'B2',
    gloss: '公司，法人团体',
    decomposition: [
      { form: 'corpor', lemma: 'corpus', type: 'root', lang: 'latin', coreImage: '躯体' },
      { form: 'ation', lemma: '-ātiō', type: 'suffix', lang: 'latin', coreImage: '行为·结果·机构名词' },
    ],
    morphemeGloss:
      'corpor(结成一个身体) + -ation(…的组织 / 结果)：结成一个身体、取得独立法律人格的组织 → 公司、法人团体',
    mnemonic:
      'corpor(身体) + ation：把员工、资产与法律责任捆成「一个身体」的那张营业执照——corporation',
    examples: [
      {
        en: 'By 1998 the family firm had become a multinational corporation with offices on three continents.',
        zh: '到 1998 年，这家家族企业已成为在三大洲设有办事处的跨国公司。',
      },
    ],
    collocations: ['a multinational corporation', 'a state-owned corporation', 'the board of the corporation'],
    synonyms: ['company', 'firm', 'enterprise'],
    cognates: ['corporate', 'corpus', 'corporal', 'corporeal'],
    irregularities: [
      'root-teaching-required：corporation 是 B2 高频词，却是 corp 根「身体 → 组织」语义跃迁的锚点——corpor(结成一个身体) + -ation(…的组织) 字面「合成一个身体的实体」，学生由此理解「法人」这一法律概念本身就是 corpus 的隐喻。',
      '派生链：corpus(身体) → corporate(法人的，adj) → corporation(法人组织，n)——一名一形一名三级派生可板书串讲，三词同出 corpor-，待证据层核验。',
    ],
    frequencyRank: 3500,
    difficulty: 1,
  },
  {
    surface: 'corpus',
    pos: 'n',
    cefr: 'C1',
    gloss: '（某主题的）全集，语料库；躯体',
    decomposition: [
      { form: 'corpus', lemma: 'corpus', type: 'root', lang: 'latin', coreImage: '躯体' },
    ],
    morphemeGloss:
      'corpus(身体，拉丁原形)：字面「一个身体」→ 引申为聚成一体的一批材料 → 全集、语料库',
    mnemonic:
      'corpus(身体)：语料库就是把千万句话「装进同一个身体」的语言集合——corpus linguistics 语料库语言学',
    examples: [
      {
        en: 'Linguists queried the corpus to see how often the phrase turns up in academic prose.',
        zh: '语言学家检索语料库，想看看这个短语在学术文章中出现得有多频繁。',
      },
    ],
    collocations: ['a corpus of texts', 'a speech corpus', 'build a corpus'],
    synonyms: ['collection', 'compilation', 'body of work'],
    cognates: ['corporate', 'corporation', 'corporal', 'corporeal'],
    irregularities: [
      '一词全形作 root：corpus 拉丁原形即「身体」(corpus, corporis)，属格 corporis 的 corpor- 才是 corporate / corporation 的词干形——本词以全词作 root 反射(同 porch 口径)，无独立前后缀。',
      '义项分叉：「躯体」是本义，「全集 · 语料库」是「聚成一体的一批材料」的隐喻引申，两义同出 corpor-；现代学术语境里语料库义占主导，待证据层核验。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'corporal',
    pos: 'adj',
    cefr: 'C1',
    gloss: '肉体的，身体的',
    decomposition: [
      { form: 'corpor', lemma: 'corpus', type: 'root', lang: 'latin', coreImage: '躯体' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss:
      'corpor(身体) + -al(…的)：属于身体的 → 肉体的、身体的',
    mnemonic:
      'corpor(身体) + al：corporal punishment 打的是身体而不是灵魂——体罚、肉刑的那一个 corporal',
    examples: [
      {
        en: 'The club banned corporal punishment after parents complained to the league.',
        zh: '在家长向联赛投诉之后，这家俱乐部禁止了体罚。',
      },
    ],
    collocations: ['corporal punishment', 'corporal injury', 'corporal senses'],
    synonyms: ['bodily', 'physical'],
    antonyms: ['spiritual', 'mental'],
    cognates: ['corporate', 'corporation', 'corpus', 'corporeal'],
    irregularities: [
      '同形防混：军衔 corporal(下士) 源自意大利语 caporale「头目」，与本词(拉丁 corporālis「身体的」)只是拼写相同、词源无关——台账 pos 为 adj，本条只取形容词义。',
      '典型搭配：corporal punishment(体罚) 是本词最常见的语境，也是「身体」义最直观的教学钩子。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'corporeal',
    pos: 'adj',
    cefr: 'C1',
    gloss: '肉体的，有形的',
    decomposition: [
      { form: 'corpor', lemma: 'corpus', type: 'root', lang: 'latin', coreImage: '躯体' },
      { form: 'eal', lemma: '-eus', type: 'suffix', lang: 'latin', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'corpor(身体) + -eal(具有…性质的，拉丁 -eus)：具有身体的 → 肉体的、有形的',
    mnemonic:
      'corpor(身体) + eal：灵魂 incorporeal(无形的)，肉身 corporeal——一对反义把「有没有身体」说尽',
    examples: [
      {
        en: "The novel gives corporeal form to grief through the narrator's aching hands.",
        zh: '小说通过叙述者隐隐作痛的双手，赋予悲伤以肉身般的形态。',
      },
    ],
    collocations: ['corporeal remains', 'a corporeal form', 'corporeal and spiritual'],
    synonyms: ['physical', 'bodily', 'material'],
    antonyms: ['incorporeal', 'spiritual'],
    cognates: ['corporate', 'corporation', 'corpus', 'corporal'],
    irregularities: [
      '近形分家：corporal(肉体的，corpus + -ālis) 与 corporeal(有形的，corpus + -eus) 同出 corpus、只差一个音节——corporal 多用于 punishment(体罚)，corporeal 多与 incorporeal(无形的) 对举。',
      '反义锚点：incorporeal(无形的) = in-(否定) + corporeal，记 corporeal 时连否定形一起拿下；两词的分界是「有没有身体」，不是「好不好」。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
];

const CORP_CLOZE: DraftCloze[] = [
  {
    wordId: 'corporate',
    sentence:
      'The ______ board approved the merger after months of negotiation with regulators.',
  },
  {
    wordId: 'corporation',
    sentence:
      'The inquiry ended when the ______ agreed to publish the names of its beneficial owners.',
  },
  {
    wordId: 'corpus',
    sentence:
      'To chart how the idiom spread, the team searched a ______ of nineteenth-century newspapers.',
  },
  {
    wordId: 'corporal',
    sentence:
      'The school banned ______ punishment, replacing it with detention and restorative talks.',
  },
  {
    wordId: 'corporeal',
    sentence:
      "The ghost story works because grief takes a ______ form in the narrator's trembling hands.",
  },
];

const CORP_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'corporate',
    translation: '董事会在与监管机构谈判数月之后，批准了这起并购。',
    explanation:
      '______ 在 board 之前作定语，需要形容词；approved the merger(批准并购) 与 after months of negotiation with regulators(与监管机构谈判数月之后) 指明这是组织层面的决策，缺的是「公司 / 法人层面的」。corpor(结成一个身体) + -ate(…的)：被整合进同一法人身体的，即 corporate。organizational(组织的) 强调部门结构而非法律人格；business(商业的) 只表行业属性；managerial(管理的) 指管理层视角，三者均不含「法人」这一词根抓手，故选 corporate。',
  },
  {
    wordId: 'corporation',
    translation: '调查结束时，这家公司同意公布其实际受益人的姓名。',
    explanation:
      '______ 在 the 与 agreed 之间作主语中心词，需要名词；agreed to publish the names of its beneficial owners(同意公布实际受益人姓名) 与 regulators(监管机构，语境) 表明被监管、具独立法律人格的组织，缺的是「公司、法人团体」。corpor(结成一个身体) + -ation(…的组织)：取得独立法律人格的组织，即 corporation。company(公司) 语义可用但不体现「结成一个身体」的词根拆解；agency(代理机构) 指代办业务的部门；committee(委员会) 指内部小组、不具法人财产，故选 corporation。',
  },
  {
    wordId: 'corpus',
    translation: '为了追踪这个习语的传播，团队检索了十九世纪报纸的语料库。',
    explanation:
      '______ 在 a 与 of 之间作中心名词，需要名词；searched(检索) 与 of nineteenth-century newspapers(十九世纪报纸的) 指明对象是一批可供语言检索的文本材料，缺的是「全集、语料库」。corpus(身体)：把千万份文本「装进同一个身体」的集合，即 corpus。library(图书馆) 是藏书场所、不是文本集合本身；archive(档案馆) 强调保存机构与原件；newspaper 是本句已出现的具体材料类别、不能回填自身类别，故选 corpus。',
  },
  {
    wordId: 'corporal',
    translation: '学校禁止体罚，改用留校与修复式谈话。',
    explanation:
      '______ 在 punishment 之前作定语，需要形容词；replacing it with detention and restorative talks(改用留校与修复式谈话) 说明被取代的是针对学生身体的惩罚方式，缺的是「身体的、肉体的」。corpor(身体) + -al(…的)：属于身体的，即 corporal punishment 体罚。spiritual(精神的) 与 punishment 搭配指向内心忏悔、与语境相反；legal(法律的) punishment 指依法处罚、不是学校纪律用语；severe(严厉的) 只表程度、不指惩罚对象是身体，故选 corporal。',
  },
  {
    wordId: 'corporeal',
    translation: '这个鬼故事之所以成立，是因为悲伤在叙述者颤抖的双手中获得了肉身般的形态。',
    explanation:
      "______ 在 a 与 form 之间作定语，需要形容词；grief takes a ______ form(悲伤呈现出______形态) 与 the narrator's aching hands(叙述者作痛的双手) 把抽象情感落到具体身体感受上，缺的是「有形的、肉身的」。corpor(身体) + -eal(具有…性质的)：具有身体的，即 corporeal。spiritual(精神的) 方向相反；visible(可见的) 只强调视觉可察、不含「身体」义；tangible(可触的) 侧重触觉，与鬼故事的虚实对照不符，故选 corporeal。",
  },
];

const CORP_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '结成一体的组织',
      gloss: 'corpus「身体」→ corporate / corporation 合为一体的法人组织',
      hook: '一家公司就是一个合起来的身体：各部门共用一个法人身份、共担一份责任',
      words: ['corporate', 'corporation'],
    },
    {
      sense: '聚成一体的材料',
      gloss: '全集、语料库——把一批材料装进同一个身体',
      hook: 'corpus 语料库 = 千万份文本装进同一个身体，可检索、可统计',
      words: ['corpus'],
    },
    {
      sense: '属于身体的',
      gloss: 'corporal 肉体的(多用于体罚)，corporeal 有形的(对无形的)',
      hook: 'corporal punishment 打身体；corporeal 对 incorporeal(无形的)',
      words: ['corporal', 'corporeal'],
    },
  ],
  memoryHook:
    'corpus, corporis「身体」：corp 根有两条引申线——向组织引申出 corporate / corporation(合为一体)，向状态引申出 corporal / corporeal(属于身体)，语料库 corpus 则是「聚成一体的材料」。',
  analogies: [
    'corp 与 card(心脏)、man(手)、spir(呼吸) 同属 structure-body 家族：card 是器官、man 是工具、spir 是功能，corp 是整体——四个根拼出人体的不同切面。',
    'corporation(法人) 的法理基础正是 corpus 的隐喻：把一群人的财产与责任「拟制」成一个身体——legal person(法人) 这一概念本身就是 corpus 的延伸。',
  ],
};

// ───────────────────────── nas（鼻子，originForm nāsus） ─────────────────────────

const NAS_WORDS: DraftWord[] = [
  {
    surface: 'nasal',
    pos: 'adj',
    cefr: 'B2',
    gloss: '鼻的，鼻音的',
    decomposition: [
      { form: 'nas', lemma: 'nāsus', type: 'root', lang: 'latin', coreImage: '鼻子' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss:
      'nas(鼻子，nāsus) + -al(…的)：属于鼻子的 → 鼻的；声音经鼻子共鸣出来的 → 鼻音的',
    mnemonic:
      'nas(鼻子) + al：感冒时说话发「齉」，声音从鼻子里挤出来——nasal 鼻音的',
    examples: [
      {
        en: 'The singer dropped into a low nasal drawl for the final verse.',
        zh: '歌手在最后一节压低声线，唱出带浓重鼻音的拖腔。',
      },
    ],
    collocations: ['a nasal sound', 'nasal congestion', 'a nasal voice'],
    synonyms: ['rhinal', 'nasalized'],
    antonyms: ['oral'],
    cognates: ['intranasal', 'nasality', 'nasalis', 'nasalance'],
    irregularities: [
      'root-teaching-required：nasal 是 nas「鼻子」根的 B2 入口——nas(鼻子) + -al(…的) 字面「鼻子的」，既指解剖(nasal congestion 鼻塞)又指语音(nasal sound 鼻音)，一个词同时打开医学与语言学两条家族线。',
      '同形防混：nasal 与已建 nat 根的出生义词(nascent < nasci 出生、prenatal) 拼写近缘但词源无关——nas 是 nāsus「鼻子」，不是 nasci「出生」，两族绝不互作 cognates(见 RootDefinition.homographs 与台账注释)。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
  {
    surface: 'intranasal',
    pos: 'adj',
    cefr: 'C1',
    gloss: '鼻内的，经鼻的',
    decomposition: [
      { form: 'intra', lemma: 'intra-', type: 'prefix', lang: 'latin', coreImage: '在…之内' },
      { form: 'nas', lemma: 'nāsus', type: 'root', lang: 'latin', coreImage: '鼻子' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss:
      'intra-(在…之内) + nas(鼻子) + -al(…的)：在鼻子之内的 → 鼻内的；作为给药途径 → 经鼻的',
    mnemonic:
      'intra(内) + nas(鼻子)：药从鼻腔黏膜直接渗进去——intranasal spray 鼻内喷雾',
    examples: [
      {
        en: 'The nurse demonstrated the intranasal spray so the patient could self-administer it.',
        zh: '护士演示了鼻内喷雾的用法，好让病人自己给药。',
      },
    ],
    collocations: ['intranasal administration', 'an intranasal vaccine', 'intranasal spray'],
    synonyms: ['endonasal', 'nasal'],
    antonyms: ['oral'],
    cognates: ['nasal', 'nasality', 'nasalis', 'nasalance'],
    irregularities: [
      '方位前缀防混：intra-(之内) 与 inter-(之间) 易混——intranasal 是药进入鼻子「里面」，不是在两个鼻子之间；intractable 的 in- 又是否定，三个 in- 系前缀义各不相同，须逐词拆开记。',
      '给药途径词族：intranasal(经鼻) 与 intravenous(静脉内)、subcutaneous(皮下) 同为「方位介词 + 身体部位」的医学给药模板——换一个方位素就是一条新途径。',
    ],
    frequencyRank: 40000,
    difficulty: 3,
  },
  {
    surface: 'nasality',
    pos: 'n',
    cefr: 'C1',
    gloss: '鼻音，鼻音性',
    decomposition: [
      { form: 'nas', lemma: 'nāsus', type: 'root', lang: 'latin', coreImage: '鼻子' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '…的' },
      { form: 'ity', lemma: '-itās', type: 'suffix', lang: 'latin', coreImage: '…的性质名词' },
    ],
    morphemeGloss:
      'nas(鼻子) + -al(…的) + -ity(性质名词)：鼻音这一属性 → 鼻音性、鼻音',
    mnemonic:
      'nasal(鼻音的) + -ity(性质)：把形容词拧成名词——言语治疗师测的就是 nasality 这回事',
    examples: [
      {
        en: "The speech therapist recorded the child's nasality to track progress after the operation.",
        zh: '言语治疗师记录了孩子的鼻音程度，以追踪术后恢复情况。',
      },
    ],
    collocations: ['excessive nasality', 'reduced nasality', 'assess nasality'],
    synonyms: ['nasal resonance', 'nasalization'],
    cognates: ['nasal', 'intranasal', 'nasalis', 'nasalance'],
    irregularities: [
      '派生链：nasal(adj) + -ity → nasality(n)，与 velocity、creativity 同为 -al → -ality 的名词化；nasality 比 nasalness 正式，多见于语音学与临床报告。',
      '测量义：nasality 在言语治疗中是可量化的鼻音程度，不是「鼻子的性格」；它与本根 nasalance(可读出的百分数) 一表性质、一表数值，近形须分清。',
    ],
    frequencyRank: 50000,
    difficulty: 3,
  },
  {
    surface: 'nasalis',
    pos: 'n',
    cefr: 'C2',
    gloss: '鼻肌（面部提拉鼻翼的那块肌肉，解剖学名词；musculus nasalis）',
    decomposition: [
      { form: 'nas', lemma: 'nāsus', type: 'root', lang: 'latin', coreImage: '鼻子' },
      { form: 'alis', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的肌肉(解剖学名词)' },
    ],
    morphemeGloss:
      'nas(鼻子，nāsus) + -ālis(与…有关的，解剖学名词后缀)：与鼻子相关的那块肌肉 → 鼻肌',
    mnemonic:
      '解剖课上老师捏住尸体的鼻翼往上一提，问「是谁在拉这根绳？」——收缩拉绳的那块肌肉就是 nasalis 鼻肌',
    examples: [
      {
        en: 'The anatomy professor pointed out the nasalis on the cadaver to show which muscle lifts the nostril.',
        zh: '解剖学教授在尸体上指出鼻肌，说明是哪块肌肉提起鼻翼。',
      },
    ],
    collocations: ['the left nasalis muscle', 'a dissection of the nasalis', 'the nasalis lifts the nostril'],
    synonyms: ['musculus nasalis', 'the nose muscle'],
    cognates: ['nasal', 'intranasal', 'nasality', 'nasalance'],
    irregularities: [
      '单根解剖名词：nāsus「鼻子」+ -ālis(与…有关的) 直接构成肌肉名，全词恰好 1 个 root 词素(nas)，无需第二词根拼接——拉丁解剖命名惯用「部位词根 + -alis」，见词即知部位。',
      '文体限定：nasalis 只出现在解剖图、肌肉命名与手术记录里，日常口语几乎不用；与本根 nasality / nasalance 同为 -al 系派生，但一个是解剖实体名词、另两个是语音学概念名词。',
    ],
    frequencyRank: 85000,
    difficulty: 3,
  },
  {
    surface: 'nasalance',
    pos: 'n',
    cefr: 'C2',
    gloss: '鼻音度，鼻音比例',
    decomposition: [
      { form: 'nas', lemma: 'nāsus', type: 'root', lang: 'latin', coreImage: '鼻子' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '…的' },
      { form: 'ance', lemma: '-antia', type: 'suffix', lang: 'latin', coreImage: '可测的程度名词' },
    ],
    morphemeGloss:
      'nas(鼻子) + -al(…的) + -ance(可测程度)：鼻腔共鸣所占的量 → 鼻音度',
    mnemonic:
      'nasal(鼻音的) + -ance(度量)：鼻音计上读出的那个百分数——nasalance 越高，声音越「齉」',
    examples: [
      {
        en: 'A nasalance above forty percent after surgery signaled that the palate still leaked air.',
        zh: '术后鼻音度超过百分之四十，说明腭部仍在漏气。',
      },
    ],
    collocations: ['a high nasalance', 'the nasalance score', 'percent nasalance'],
    synonyms: ['a nasal resonance score', 'a nasality score'],
    cognates: ['nasal', 'intranasal', 'nasality', 'nasalis'],
    irregularities: [
      '近形分家：nasality(鼻音性，性质名词) 与 nasalance(鼻音度，测量数值) 同走 nasal + 名词后缀——-ity 表性质、-ance 表可测的程度，临床报告里能读出的百分数是 nasalance。',
      '证据风险：nasalance 属言语病理学行业术语，是否被 Wiktionary 收录并带 English Pronunciation 段需证据层确认；若词条缺发音证据，按 M4 证据审计换词(同 vern 处置)，届时改台账 + 同步本组。',
    ],
    frequencyRank: 80000,
    difficulty: 3,
  },
];

const NAS_CLOZE: DraftCloze[] = [
  {
    wordId: 'nasal',
    sentence:
      'After the operation the child spoke with a distinctly ______ voice that faded over weeks.',
  },
  {
    wordId: 'intranasal',
    sentence:
      'The clinic switched to an ______ vaccine so patients could receive it without a needle.',
  },
  {
    wordId: 'nasality',
    sentence:
      "The therapist charted the patient's ______ after each session to see whether it was falling.",
  },
  {
    wordId: 'nasalis',
    sentence:
      'During the dissection the professor lifted the ______ to show the class how it pulls the nostril upward.',
  },
  {
    wordId: 'nasalance',
    sentence:
      "The repaired palate left the patient's ______ above forty percent in the post-operative reading.",
  },
];

const NAS_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'nasal',
    translation: '手术后，孩子说话带着明显的鼻音，几周内逐渐消退。',
    explanation:
      '______ 在 distinctly 之后、voice 之前作定语，需要形容词；after the operation(术后) 与 faded over weeks(几周内消退) 说明这是可恢复的发声特征，缺的是「鼻音的」。nas(鼻子) + -al(…的)：声音经鼻子出来的，即 nasal。auditory(听觉的) 指耳朵感知、与发声无关；hoarse(沙哑的) 指声带受损的嘶哑、不是鼻腔共鸣；stuffy(鼻塞的) 只形容鼻道不通、通常不直接修饰 voice，故选 nasal。',
  },
  {
    wordId: 'intranasal',
    translation: '诊所改用鼻内接种的疫苗，病人不必打针。',
    explanation:
      '______ 在 an 与 vaccine 之间作定语，需要形容词；so patients could receive it without a needle(病人不必打针) 说明给药途径经鼻而非注射，缺的是「鼻内的、经鼻的」。intra-(在…之内) + nas(鼻子) + -al(…的)：进入鼻子里面的，即 intranasal。nasal(鼻的) 只描述部位、不表给药途径；oral(口服的) 指经口、与 without a needle 的语境指向另一条途径；topical(外用的) 指涂抹于表面，故选 intranasal。',
  },
  {
    wordId: 'nasality',
    translation: '治疗师每次课后都记录孩子的鼻音程度，观察它是否在下降。',
    explanation:
      "______ 在 the patient's 之后作宾语中心词，需要名词；charted(记录) 与 to see whether it was falling(观察它是否下降) 把鼻音当成一个可追踪的量，缺的是「鼻音、鼻音程度」。nas(鼻子) + -al(…的) + -ity(性质)：鼻音这一属性，即 nasality。pitch(音高) 是频率属性、与鼻腔无关；volume(音量) 是响度；fluency(流利度) 指说话顺畅程度，三者均不是共鸣方式，故选 nasality。",
  },
  {
    wordId: 'nasalis',
    translation: '解剖课上，教授提起鼻肌，向全班演示它如何把鼻翼向上拉。',
    explanation:
      '______ 在 the professor lifted the ______ 的宾语位置，需要名词；how it pulls the nostril upward(它如何把鼻翼向上拉) 把它当成能主动收缩发力的肌肉，缺的是「鼻肌」。nas(鼻子，nāsus) + -ālis(与…有关的)：与鼻子相关的肌肉，即 nasalis 鼻肌。nostril(鼻孔) 是被拉动的部位、不是发力的肌肉；cartilage(软骨) 是支撑结构、不会主动收缩上拉；sinus(鼻窦) 是空腔、与牵拉动作无关，故选 nasalis。',
  },
  {
    wordId: 'nasalance',
    translation: '修复后的腭部让病人术后读数中的鼻音度停留在百分之四十以上。',
    explanation:
      "______ 在 the patient's 之后、above forty percent 之前作中心名词，需要名词；above forty percent(高于百分之四十) 与 post-operative reading(术后读数) 把它当成一个能读出数值的量，缺的是「鼻音度」。nas(鼻子) + -al(…的) + -ance(可测程度)：鼻腔共鸣所占的量，即 nasalance。nasality(鼻音性) 表性质、不是可读的百分数；percentage(百分比) 只是数制、不指测量对象；resonance(共鸣) 不含鼻腔限定，故选 nasalance。",
  },
];

const NAS_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '鼻子的本体与通路',
      gloss: 'nasal 鼻的 / 鼻音的，intranasal 鼻内的 / 经鼻的',
      hook: 'nas(鼻子) + -al(…的)；intra(内) 方位一换就从解剖变成给药途径',
      words: ['nasal', 'intranasal'],
    },
    {
      sense: '鼻音的属性与量',
      gloss: 'nasality 鼻音性(性质)，nasalance 鼻音度(可读数值)',
      hook: '-ity 表性质、-ance 表可测程度，临床报告里读出的百分数是 nasalance',
      words: ['nasality', 'nasalance'],
    },
    {
      sense: '提拉鼻翼的面部肌肉',
      gloss: 'nasalis 鼻肌（解剖学名词 musculus nasalis）',
      hook: 'nas(鼻子) + -ālis(与…有关的)：解剖图上捏鼻翼时收缩的那块肌肉',
      words: ['nasalis'],
    },
  ],
  memoryHook:
    'nāsus「鼻子」：nas 根从解剖(鼻的)走向语音(鼻音的)与临床(鼻音度)，再落到面部解剖的 nasalis 鼻肌——一个根横跨语言学与医学。',
  analogies: [
    'nas(鼻子) 与 nat(出生，nasci) 拼写近缘、词源无关——nascent 是 nat 根不是 nas 根，板书必须分列两族，绝不互作 cognates。',
    'nasal(鼻音的) 与 oral(口音的 / 口腔的) 构成语音学最基本的共鸣腔二分：辅音 m / n / ng 靠 nasal，元音与 b / d / g 靠 oral——记一对就拿下整套发音分类。',
  ],
};

// ───────────────────────── aqu（水，originForm aqua） ─────────────────────────

const AQU_WORDS: DraftWord[] = [
  {
    surface: 'aquatic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '水生的；水上的，与水有关的',
    decomposition: [
      { form: 'aqu', lemma: 'aqua', type: 'root', lang: 'latin', coreImage: '水' },
      { form: 'atic', lemma: '-āticus', type: 'suffix', lang: 'latin', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'aqu(水) + -atic(与…有关的)：与水有关的 → 水生的；在水面上进行的 → 水上的',
    mnemonic:
      'aqu(水) + atic：一个后缀同时盖住水里游的与水面划的——只要是水的场子都算 aquatic',
    examples: [
      {
        en: 'The lagoon is home to dozens of aquatic plants that filter the incoming tide.',
        zh: '这片潟湖生长着几十种水生植物，过滤着涌入的潮水。',
      },
    ],
    collocations: ['aquatic life', 'aquatic plants', 'aquatic sports'],
    synonyms: ['subaquatic', 'waterborne'],
    antonyms: ['terrestrial', 'aerial'],
    cognates: ['aquarium', 'aquaculture', 'aqueduct', 'aquifer'],
    irregularities: [
      'root-teaching-required：aquatic 是 aqu「水」根的 B2 入口——aqu(水) + -atic(…的) 一个后缀同时生成「水生的」与「水上的」两条义线，学生由此把 aquarium / aquaculture / aqueduct / aquifer 一并挂到 aqu。',
      '对照锚点：aquatic(水生的) 与本组 terr 根的 terrestrial(陆生的) 构成生物学最基本的水陆二分——两词互作 antonyms 板书，正好把相邻两根绑在一起记。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'aquarium',
    pos: 'n',
    cefr: 'B2',
    gloss: '水族馆，水族箱',
    decomposition: [
      { form: 'aqu', lemma: 'aqua', type: 'root', lang: 'latin', coreImage: '水' },
      { form: 'arium', lemma: '-ārium', type: 'suffix', lang: 'latin', coreImage: '存放…的场所 / 容器' },
    ],
    morphemeGloss:
      'aqu(水) + -arium(存放…的场所)：养着水生生物的场所 → 水族馆；家用的 → 水族箱',
    mnemonic:
      'aqu(水) + arium(场所，同 solarium 日光浴室、herbarium 植物标本室)：一间装满水的房间——aquarium',
    examples: [
      {
        en: 'The public aquarium opened a kelp-forest tank lit to mimic the Pacific shallows.',
        zh: '这家公共水族馆新开了一座海带林展缸，灯光模拟太平洋浅海。',
      },
    ],
    collocations: ['a public aquarium', 'at the aquarium', 'a home aquarium'],
    synonyms: ['a fish tank', 'a marine exhibit'],
    cognates: ['aquatic', 'aquaculture', 'aqueduct', 'aquifer'],
    irregularities: [
      'root-teaching-required：aquarium 是 B2 高频词，却是 aqu 根「场所后缀」的最佳锚点——aqu(水) + -arium(存放…的场所) 与 solarium(日光浴室)、herbarium(植物标本室) 同模板，记一个后缀能通吃一串拉丁名词。',
      '后缀家族：-arium 表「存放 / 进行…的场所」(aquarium 水族馆、solarium 日光浴室、planetarium 天文馆、herbarium 植物标本室)，词源均为拉丁中性名词后缀，待证据层核验。',
    ],
    frequencyRank: 5500,
    difficulty: 1,
  },
  {
    surface: 'aquaculture',
    pos: 'n',
    cefr: 'B2',
    gloss: '水产养殖',
    decomposition: [
      { form: 'aqu', lemma: 'aqua', type: 'root', lang: 'latin', coreImage: '水' },
      { form: 'cult', lemma: 'cultūra', type: 'prefix', lang: 'latin', coreImage: '耕作 · 培育' },
      { form: 'ure', lemma: '-ūra', type: 'suffix', lang: 'latin', coreImage: '行为 · 结果' },
    ],
    morphemeGloss:
      'aqu(水) + cult(培育，cultūra) + -ure(行为 · 结果)：在水里培育 → 水产养殖',
    mnemonic:
      'aqu(水) + culture(培育)：像种地一样在水里「种」鱼虾贝藻——aquaculture 水产养殖',
    examples: [
      {
        en: "Coastal aquaculture now supplies nearly half of the fish sold in the region's markets.",
        zh: '如今沿海水产养殖提供了该地区市场上近一半的鱼类。',
      },
    ],
    collocations: ['marine aquaculture', 'freshwater aquaculture', 'the aquaculture industry'],
    synonyms: ['mariculture', 'fish farming'],
    cognates: ['aquatic', 'aquarium', 'aqueduct', 'aquifer'],
    irregularities: [
      'root-teaching-required：aquaculture 是 B2 复合词，却是 aqu 根与 culture「培育」拼接的活样本——aqu(水) + culture(耕作 · 培育) 字面「水耕」，学生第一次看到词根可以像积木一样拼出行业术语。',
      '双词根记录口径：cult- 源自 cultūra(colere 耕作 · 培育) 是独立词根，为守住「恰好 1 个 root 词素」按前缀形记录(同 artifact 的 art 口径)，本词唯一 root 是 aqu，待证据层核验。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'aqueduct',
    pos: 'n',
    cefr: 'C1',
    gloss: '输水道，渡槽',
    decomposition: [
      { form: 'aque', lemma: 'aqua', type: 'root', lang: 'latin', coreImage: '水' },
      { form: 'duct', lemma: 'ducere', type: 'prefix', lang: 'latin', coreImage: '引导 · 带领', stemVariant: 'participle' },
    ],
    morphemeGloss:
      'aque(水，aqua 的属格合并形) + duct(引导，ducere 的分词词干 ductus)：把水引导过去的通道 → 输水道、渡槽',
    mnemonic:
      'aqua(水) + duct(引导)：罗马人用石渠把山泉「牵」进城——输水道就是水的高速公路',
    examples: [
      {
        en: 'The restored Roman aqueduct still carries spring water to the village fountain.',
        zh: '修复后的古罗马输水道至今仍把泉水引到村中的喷泉。',
      },
    ],
    collocations: ['a Roman aqueduct', 'an underground aqueduct', 'the aqueduct bridge'],
    synonyms: ['a water channel', 'a conduit'],
    cognates: ['aquatic', 'aquarium', 'aquaculture', 'aquifer'],
    irregularities: [
      '合并形说明：aque- 是 aqua 的属格形 aquae 在复合词中的保留(aquae + ductus)，英语拼写未省 -e——form 写 aque、lemma 回指 aqua。',
      '第二词根记录口径：duct- 源自 ducere「引导」(分词词干 ductus) 是独立词根，为守住「恰好 1 个 root 词素」按前缀形记录(同 artifact 的 art 口径)，本词唯一 root 是 aque；-duct- 同尾的 conduct / induct / produce / reduce 均走 ducere，可并排对照，待证据层核验。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'aquifer',
    pos: 'n',
    cefr: 'C1',
    gloss: '含水层',
    decomposition: [
      { form: 'aqu', lemma: 'aqua', type: 'root', lang: 'latin', coreImage: '水' },
      { form: 'ifer', lemma: '-ferre', type: 'suffix', lang: 'latin', coreImage: '携带 · 蕴含' },
    ],
    morphemeGloss:
      'aqu(水) + -ifer(携带 · 蕴含，ferre)：蕴含着水的那层岩石 → 含水层',
    mnemonic:
      'aqu(水) + -fer(携带)：地下那块「装着水的海绵岩」——井打到 aquifer 才出水',
    examples: [
      {
        en: 'Farmers warned that pumping faster than the aquifer recharges would drain it within a decade.',
        zh: '农民警告说，抽取速度超过含水层的补给速度，十年内就会把它抽干。',
      },
    ],
    collocations: ['a depleted aquifer', 'an underground aquifer', 'the Ogallala aquifer'],
    synonyms: ['a water-bearing stratum', 'a groundwater reservoir'],
    antonyms: ['aquifuge', 'aquiclude'],
    cognates: ['aquatic', 'aquarium', 'aquaculture', 'aqueduct'],
    irregularities: [
      '后缀 -ifer：< ferre「携带」的「含有 · 产生」义结合后缀——conifer(结球果的)、crucifer(戴十字的)、pestifer(传播瘟疫的) 同尾，aquifer 字面「载水者」。',
      '地质锚点：含水层必须同时「透水 + 储水」，与不透水的 aquifuge 相对——aqu(水) + -ifer(载) 一字点出它的功能，术语拆开即定义。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
];

const AQU_CLOZE: DraftCloze[] = [
  {
    wordId: 'aquatic',
    sentence:
      'The nature reserve protects ______ habitats ranging from reed beds to open water.',
  },
  {
    wordId: 'aquarium',
    sentence:
      'For her birthday the child asked for a home ______ stocked with tropical fish.',
  },
  {
    wordId: 'aquaculture',
    sentence:
      'The coastal town shifted from trawling to ______ after fish stocks collapsed.',
  },
  {
    wordId: 'aqueduct',
    sentence:
      "Volunteers cleared centuries of silt from the stone ______ that still feeds the old quarter's fountain.",
  },
  {
    wordId: 'aquifer',
    sentence:
      'Wells across the county dropped ten metres as the ______ was pumped faster than it refilled.',
  },
];

const AQU_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'aquatic',
    translation: '自然保护区保护着从芦苇床到开阔水域的各种水生栖息地。',
    explanation:
      '______ 在 protects 与 habitats 之间作定语，需要形容词；ranging from reed beds to open water(从芦苇床到开阔水域) 指明这些栖息地都离不开水，缺的是「水生的」。aqu(水) + -atic(与…有关的)：与水有关的，即 aquatic。marine(海洋的) 只覆盖咸水、不含淡水芦苇床；riparian(河岸的) 指岸边地带、不是水体内部；tidal(潮汐的) 只指受潮汐影响，故选 aquatic。',
  },
  {
    wordId: 'aquarium',
    translation: '生日那天，孩子想要一个养着热带鱼的家用鱼缸。',
    explanation:
      '______ 在 a home 之后作中心名词，需要名词；stocked with tropical fish(养着热带鱼) 说明这是一个有水、养鱼的容器或场所，缺的是「水族箱、水族馆」。aqu(水) + -arium(存放…的场所)：养着水生生物的地方，即 aquarium。tank(水箱) 语义接近但不含词根教学点、a home tank 搭配也不自然；pool(水池) 与 pond(池塘) 指露天水体、不用于室内养热带鱼，故选 aquarium。',
  },
  {
    wordId: 'aquaculture',
    translation: '鱼类资源崩溃后，这座沿海小镇从拖网捕捞转向了水产养殖。',
    explanation:
      '______ 在 shifted from trawling to 之后作介词宾语，需要名词；after fish stocks collapsed(在鱼类资源崩溃之后) 说明替代捕捞的是一种人工培育方式，缺的是「水产养殖」。aqu(水) + cult(培育) + -ure(行为)：在水里培育，即 aquaculture。fishing(捕鱼) 是语境中被取代的方式、不能回填；irrigation(灌溉) 指给土地浇水；farming(耕作) 指陆地农业，故选 aquaculture。',
  },
  {
    wordId: 'aqueduct',
    translation: '志愿者清理了那条古老石质输水道中积了数百年的淤泥，它至今仍为老城区的喷泉供水。',
    explanation:
      "______ 在 the stone 之后作中心名词，需要名词；cleared centuries of silt(清理数百年的淤泥) 与 still feeds the old quarter's fountain(至今仍为老城区喷泉供水) 指明这是一条引水的石构通道，缺的是「输水道」。aque(水，aqua 的属格合并形) + duct(引导，ducere 分词词干 ductus)：把水引导过去的通道，即 aqueduct。canal(运河) 用于通航或灌溉、通常更宽；pipe(管道) 指封闭管材、不与 stone 搭配；channel(水渠) 是通用词、不含词根抓手，故选 aqueduct。",
  },
  {
    wordId: 'aquifer',
    translation: '全县水井水位下降了十米，因为含水层的抽取速度快于补给速度。',
    explanation:
      '______ 在 the 与 was pumped 之间作主语中心词，需要名词；pumped faster than it refilled(抽取快于补给) 与 Wells across the county dropped ten metres(全县水井下降十米) 指明这是地下的储水岩层，缺的是「含水层」。aqu(水) + -ifer(携带)：蕴含着水的那层，即 aquifer。reservoir(水库) 多指地表人工蓄水设施；spring(泉) 是出水点、不是储水岩层；groundwater(地下水) 指水体本身、不是含水的岩层，故选 aquifer。',
  },
];

const AQU_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '水生 · 水上',
      gloss: 'aquatic 水生的、水上的',
      hook: 'aqu(水) + -atic(…的)：水里的和水面上的都算',
      words: ['aquatic'],
    },
    {
      sense: '蓄水的场所与培育',
      gloss: 'aquarium 水族馆 / 水族箱，aquaculture 水产养殖',
      hook: 'aqu + -arium(场所) = 水族馆；aqu + culture(培育) = 水产养殖',
      words: ['aquarium', 'aquaculture'],
    },
    {
      sense: '水的通道与蕴藏',
      gloss: 'aqueduct 输水道，aquifer 含水层',
      hook: 'aqu + duct(引导) = 牵着水走的道；aqu + -ifer(载) = 装着水的岩层',
      words: ['aqueduct', 'aquifer'],
    },
  ],
  memoryHook:
    'aqua「水」：aqu 根的五词覆盖一条完整的水利用链——水里的生物(aquatic) → 人工蓄水与培育(aquarium, aquaculture) → 水的运输(aqueduct) → 地下水的蕴藏(aquifer)。',
  analogies: [
    'aqu(水) 与 terr(土地) 是自然家族的水陆二分：aquatic 对 terrestrial(本组两根互为反义锚点)，一个管水圈、一个管岩石圈。',
    '-arium(场所后缀) 串起 aquarium / solarium / planetarium / herbarium：记一个后缀，四个拉丁名词一起拿下。',
  ],
};

// ───────────────────────── terr（土地，originForm terra） ─────────────────────────

const TERR_WORDS: DraftWord[] = [
  {
    surface: 'terrain',
    pos: 'n',
    cefr: 'C1',
    gloss: '地形，地势；地带',
    decomposition: [
      { form: 'terr', lemma: 'terra', type: 'root', lang: 'latin', coreImage: '土地' },
      { form: 'ain', lemma: '-ānus', type: 'suffix', lang: 'french', coreImage: '…的地方' },
    ],
    morphemeGloss:
      'terr(土地) + -ain(…的地方，经法语 -ain)：一片土地的样貌 → 地形、地势',
    mnemonic:
      'terr(土地) + ain：登山看的不是石头，是土地起伏的「长相」——rugged terrain 崎岖地形',
    examples: [
      {
        en: 'The survey team mapped the terrain with drones before choosing a route for the pipeline.',
        zh: '测量队先用无人机测绘地形，再为管道选定路线。',
      },
    ],
    collocations: ['rugged terrain', 'mountainous terrain', 'difficult terrain'],
    synonyms: ['landform', 'ground', 'topography'],
    cognates: ['terrestrial', 'territory', 'subterranean', 'terrace'],
    irregularities: [
      '法语借词：terrain < Old French terrain < Vulgar Latin *terranum < Latin terra(土地)，-ain 是法语落地形；拼写里的 terr 仍完整保留 terra 的词干，回指无碍。',
      '近义分家：terrain(地形，肉眼所见的一片地的起伏样貌) 与 topography(地形学，测绘学科的精确描述) 语域不同——前者是登山者看到的，后者是测绘员画出的。',
    ],
    frequencyRank: 8000,
    difficulty: 2,
  },
  {
    surface: 'terrestrial',
    pos: 'adj',
    cefr: 'C1',
    gloss: '地球的；陆地的，陆生的',
    decomposition: [
      { form: 'terr', lemma: 'terra', type: 'root', lang: 'latin', coreImage: '土地' },
      { form: 'estri', lemma: '-ester', type: 'suffix', lang: 'latin', coreImage: '属于…的' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss:
      'terr(土地) + -estri(属于…的) + -al(…的)：属于土地的 → 地球的；在陆地上生活的 → 陆生的',
    mnemonic:
      'terr(土地) + estri + al：与 aquatic(水生的) 对举——外星生命若住在陆地上，同样叫 terrestrial',
    examples: [
      {
        en: 'The telescope is sensitive enough to detect terrestrial planets around nearby stars.',
        zh: '这台望远镜灵敏到能探测近邻恒星周围的类地行星。',
      },
    ],
    collocations: ['terrestrial planets', 'terrestrial life', 'terrestrial television'],
    synonyms: ['earthly', 'land-based', 'tellurian'],
    antonyms: ['aquatic', 'celestial', 'extraterrestrial'],
    cognates: ['terrain', 'territory', 'subterranean', 'terrace'],
    irregularities: [
      '构词说明：terrestrial < Latin terrestris(terra 土地 + -ester 属于…的 + -is)，英语以 -al 收尾——terr + estri + al 三段与拼写逐段对应(t-e-r-r / e-s-t-r-i / a-l)，无字母悬空。',
      '对举锚点：terrestrial 的三组反义词正好铺开本组知识网——aquatic(水生的，本组 aqu 根)、celestial(天上的)、extraterrestrial(地外的)，记一词拿下三组对举。',
    ],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'territory',
    pos: 'n',
    cefr: 'B2',
    gloss: '领土，领地；领域',
    decomposition: [
      { form: 'terr', lemma: 'terra', type: 'root', lang: 'latin', coreImage: '土地' },
      { form: 'itory', lemma: '-itōrium', type: 'suffix', lang: 'latin', coreImage: '…的辖域 / 场所' },
    ],
    morphemeGloss:
      'terr(土地) + -itory(…的辖域)：归一方管辖的那片土地 → 领土、领地；引申为势力范围 → 领域',
    mnemonic:
      'terr(土地) + itory(辖域)：地图上用颜色圈出来的「谁的地盘」——territory',
    examples: [
      {
        en: 'The wolves patrolled the same stretch of territory they had claimed the previous winter.',
        zh: '狼群在去年冬天占领的同一片领地上巡逻。',
      },
    ],
    collocations: ['disputed territory', 'claim territory', 'the territory of a federation'],
    synonyms: ['domain', 'region', 'jurisdiction'],
    cognates: ['terrain', 'terrestrial', 'subterranean', 'terrace'],
    irregularities: [
      'root-teaching-required：territory 是 B2 高频词，却是 terra 根「土地 → 辖域」语义跃迁的锚点——terr(土地) + -itory(辖域) 把一块地变成「有归属、有边界」的地盘，学生由此理解 terra 不只描述地貌(terrain)，还进入政治地理。',
      '后缀对照：-itory 表「…的场所 / 辖域」(territory 领地、dormitory 宿舍、directory 目录 / 名册、auditory 听觉的)，同为拉丁 -itōrium 家族，待证据层核验。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'subterranean',
    pos: 'adj',
    cefr: 'C1',
    gloss: '地下的',
    decomposition: [
      { form: 'sub', lemma: 'sub-', type: 'prefix', lang: 'latin', coreImage: '在…之下' },
      { form: 'terr', lemma: 'terra', type: 'root', lang: 'latin', coreImage: '土地' },
      { form: 'anean', lemma: '-āneus', type: 'suffix', lang: 'latin', coreImage: '…性质的' },
    ],
    morphemeGloss:
      'sub-(在…之下) + terr(土地) + -aneus(…性质的)：在土地之下的 → 地下的',
    mnemonic:
      'sub(下) + terr(土)：地铁 subway 的「下」+ 土地的「土」——subterranean 地下的',
    examples: [
      {
        en: 'The cave system hides subterranean rivers that surface only after heavy rain.',
        zh: '这片洞穴系统藏着地下河，只有大雨之后才会露出地表。',
      },
    ],
    collocations: ['subterranean water', 'a subterranean passage', 'subterranean caverns'],
    synonyms: ['underground', 'subsurface', 'buried'],
    antonyms: ['surface', 'aboveground'],
    cognates: ['terrain', 'terrestrial', 'territory', 'terrace'],
    irregularities: [
      '构词锚点：subterranean 的 sub- + terr 与 subway(地下铁) 同思路——sub 表「下方」、terr 表「土地」，两素合起来就是「土层之下」，方位素 + 本体素是拉丁形容词的常见套路。',
      '语域说明：subterranean 比 underground 书面，多用于地质、水文与文学语境；它与本组 aqu 根的 aquifer 常同现于水文文本(地下含水层)。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'terrace',
    pos: 'n',
    cefr: 'B2',
    gloss: '露台，平台；梯田，阶地',
    decomposition: [
      { form: 'terr', lemma: 'terra', type: 'root', lang: 'latin', coreImage: '土地' },
      { form: 'ace', lemma: '-ācea', type: 'suffix', lang: 'french', coreImage: '由…构成的平地' },
    ],
    morphemeGloss:
      'terr(土地) + -ace(由…构成的平地)：人工平整出来的一块土地 → 露台、平台；山坡上层层平整的土地 → 梯田',
    mnemonic:
      'terr(土) + ace：先平出一块地，再摆上桌椅晒太阳——terrace 露台；山坡上一层层平出来的地——terrace 梯田',
    examples: [
      {
        en: 'Dinner was served on the terrace, with a view of the rice terraces on the opposite slope.',
        zh: '晚餐摆在露台上，对面山坡的梯田尽收眼底。',
      },
    ],
    collocations: ['a rooftop terrace', 'rice terraces', 'sit on the terrace'],
    synonyms: ['a balcony', 'a platform', 'a paddy field'],
    cognates: ['terrain', 'terrestrial', 'territory', 'subterranean'],
    irregularities: [
      'root-teaching-required：terrace 是 B2 生活词，却是 terra 根「人工平整出来的土地」这一动作义的锚点——terr(土地) + -ace(平地) 同时生成「露台」与「梯田」两义，学生由此看到一块平地如何从土地里被「做」出来，terra 因此不只是自然物。',
      '法语借词：terrace < French terrasse < Old Provençal terrassa < Late Latin terrācea(piece of land，terra + -ācea)，-ace 是法语落地形；两义共享「人工平整的一块地」这一核心，不是两个无关词义。',
    ],
    frequencyRank: 7000,
    difficulty: 1,
  },
];

const TERR_CLOZE: DraftCloze[] = [
  {
    wordId: 'terrain',
    sentence:
      'The convoy crawled through snowbound ______ that hid ditches on either side of the track.',
  },
  {
    wordId: 'terrestrial',
    sentence:
      'Besides orbiting gas giants, the survey also logged three ______ planets in the habitable zone.',
  },
  {
    wordId: 'territory',
    sentence:
      "Rangers logged fresh wolf tracks along the northern edge of the wolf pack's ______.",
  },
  {
    wordId: 'subterranean',
    sentence:
      'Rain disappeared into a ______ channel and emerged, clear, at the spring below the village.',
  },
  {
    wordId: 'terrace',
    sentence:
      'Villagers rebuilt the stone walls of the old rice ______ before the monsoon arrived.',
  },
];

const TERR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'terrain',
    translation: '车队在积雪覆盖的地形中缓缓前行，小径两侧暗藏沟壑。',
    explanation:
      '______ 在 snowbound 之后作宾语中心词，需要名词；hid ditches on either side of the track(暗藏小径两侧的沟壑) 说明这里说的是地表的起伏状况，缺的是「地形、地势」。terr(土地) + -ain(…的地方)：一片土地的样貌，即 terrain。landscape(风景) 侧重视觉景观、不指通行条件；territory(领地) 侧重归属与管辖；ground(地面) 只指脚下的地表、不含起伏义，故选 terrain。',
  },
  {
    wordId: 'terrestrial',
    translation: '除了环绕的气态巨行星，该巡天项目还记录了三颗位于宜居带的类地行星。',
    explanation:
      '______ 在 three 与 planets 之间作定语，需要形容词；Besides orbiting gas giants(除了气态巨行星) 与 in the habitable zone(位于宜居带) 把它与气态行星对举，缺的是「陆地的、类地的」。terr(土地) + -estri(属于…的) + -al(…的)：像地球这样的，即 terrestrial。rocky(岩石的) 只描述成分、不与 gas giants 构成分类对举；inhabitable 在此与 habitable zone 语境矛盾；minor(较小的) 指体积分级、不指类型，故选 terrestrial。',
  },
  {
    wordId: 'territory',
    translation: '护林员在狼群领地的北部边缘记录到了新鲜的狼足迹。',
    explanation:
      "______ 在 the wolf pack's 之后作宾语中心词，需要名词；logged fresh wolf tracks(记录新鲜狼足迹) 与 along the northern edge(沿北部边缘) 指明这是被该狼群占据、有边界的一片区域，缺的是「领地」。terr(土地) + -itory(辖域)：归一方管辖的土地，即 territory。region(地区) 只是地理划分、不含占据与边界义；habitat(栖息地) 指物种生存环境、不强调归属边界；border(边界) 是分界线本身、不能被狼群作为地盘占据，故选 territory。",
  },
  {
    wordId: 'subterranean',
    translation: '雨水没入一条地下河道，在村子下方的泉眼重新涌出，水色清澈。',
    explanation:
      '______ 在 a 与 channel 之间作定语，需要形容词；emerged, clear, at the spring below the village(在村下的泉眼重新涌出、水色清澈) 说明这条水道藏在地表之下，缺的是「地下的」。sub(在…下) + terr(土地) + -aneus(…性质的)：土层之下的，即 subterranean。underground(地下的) 义近但本题考 sub + terr 的拉丁拆解、须选带词根的形式；buried(掩埋的) 指被土覆盖、不表通道走向；interior(内部的) 不含方位，故选 subterranean。',
  },
  {
    wordId: 'terrace',
    translation: '村民们在季风来临前修复了旧梯田的石墙。',
    explanation:
      '______ 在 the old rice 之后作中心名词，需要名词；rebuilt the stone walls(修复石墙) 与 before the monsoon arrived(季风来临前) 指明这是山坡上层层平整、以石墙固土的耕地，缺的是「梯田」。terr(土地) + -ace(平地)：人工平整出来的一块地，即 terrace。paddy(稻田) 指种稻的水田、不含层层平整的结构；field(田地) 是通用词、不含词根抓手；slope(山坡) 是自然地形、未经人工平整，故选 terrace。',
  },
];

const TERR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '地貌与方位',
      gloss: 'terrain 地形地势，subterranean 地下的',
      hook: 'terr(土地) 看起伏(terrain)，sub-(下) 换方位(subterranean)',
      words: ['terrain', 'subterranean'],
    },
    {
      sense: '归属与辖域',
      gloss: 'territory 领土领地，terrestrial 地球的 / 陆生的',
      hook: 'terr + -itory(辖域) = 地盘；terr + -estri + -al = 属于土地的',
      words: ['territory', 'terrestrial'],
    },
    {
      sense: '人工平整的土地',
      gloss: 'terrace 露台、梯田',
      hook: '一块平出来的地：摆在屋旁是露台，铺在山坡是梯田',
      words: ['terrace'],
    },
  ],
  memoryHook:
    'terra「土地」：terr 根从自然地貌(terrain, subterranean)进入政治地理(territory)与生物分类(terrestrial)，terrace 则是人工对土地的第一次加工——五词是一条「土地被看见、被归属、被改造」的线索。',
  analogies: [
    'terr(terra 土地) 与 terre(terrēre 恐吓) 同写 terr 却是两个根——本根五词全部是土地义，恐吓义词(terror / terrify) 绝不入列，见 RootDefinition.homographs。',
    'terrestrial(陆生的) 对 aquatic(水生的)：本组 aqu 根与 terr 根互为反义，生物学的水陆二分正好由相邻两根承担，可与 aqu 根对照记忆。',
  ],
};

// ───────────────────────── terre（恐吓，originForm terrēre） ─────────────────────────

const TERRE_WORDS: DraftWord[] = [
  {
    surface: 'terror',
    pos: 'n',
    cefr: 'B2',
    gloss: '极度恐惧，恐怖；恐怖主义（口语）',
    decomposition: [
      { form: 'terr', lemma: 'terrēre', type: 'root', lang: 'latin', coreImage: '恐吓' },
      { form: 'or', lemma: '-or', type: 'suffix', lang: 'latin', coreImage: '…的状态 / 行为名词' },
    ],
    morphemeGloss:
      'terr(恐吓) + -or(状态 · 行为名词)：被恐吓住的状态 → 极度恐惧、恐怖',
    mnemonic:
      'terr(恐吓) + or：尖叫响起之前、让人汗毛倒竖的那个瞬间——terror',
    examples: [
      {
        en: 'The hostage described the hours of captivity with a terror she could not shake.',
        zh: '人质讲述被囚的那几个小时，语气里的恐惧久久不散。',
      },
    ],
    collocations: ['a wave of terror', 'in sheer terror', 'the war on terror'],
    synonyms: ['horror', 'dread', 'fear'],
    antonyms: ['calm', 'security'],
    cognates: ['terrible', 'terrific', 'terrify', 'deter'],
    irregularities: [
      'root-teaching-required：terror 是 B2 高频词，却是 terrēre「恐吓」根的名词入口——terr(恐吓) + -or(状态) 字面「被吓住的状态」，学生由此把 terror / terrible / terrific / terrify 串成一条「吓」的词族。',
      '同形异义防混：terror 的 terr 走 terrēre「恐吓」，与 terr 根 terra「土地」(terrain / territory) 拼写相同、词源无关——板书时两族分列，见 RootDefinition.homographs。',
    ],
    frequencyRank: 4500,
    difficulty: 1,
  },
  {
    surface: 'terrible',
    pos: 'adj',
    cefr: 'B2',
    gloss: '可怕的，骇人的；糟糕的',
    decomposition: [
      { form: 'terr', lemma: 'terrēre', type: 'root', lang: 'latin', coreImage: '恐吓' },
      { form: 'ible', lemma: '-ibilis', type: 'suffix', lang: 'latin', coreImage: '令人…的' },
    ],
    morphemeGloss:
      'terr(恐吓) + -ible(令人…的)：令人被吓退的 → 可怕的；程度上难以忍受 → 糟糕的',
    mnemonic:
      'terr(吓) + ible(能…的)：能把你吓退的那种——terrible；吓人的程度等于糟糕的程度——terrible weather',
    examples: [
      {
        en: 'The hikers turned back when a terrible storm buried the pass in sleet.',
        zh: '一场可怕的暴雨夹雪封住了山口，徒步者们只好折返。',
      },
    ],
    collocations: ['a terrible accident', 'terrible weather', 'feel terrible'],
    synonyms: ['dreadful', 'awful', 'horrible'],
    antonyms: ['wonderful', 'delightful'],
    cognates: ['terror', 'terrific', 'terrify', 'deter'],
    irregularities: [
      'root-teaching-required：terrible 是 B2 里最高频的「吓」族词——terr(恐吓) + -ible(令人…的) 字面「能把人吓退的」，由它反推 terror 与 terrify 同出 terrēre，是整条词族的日常入口。',
      '语义漂移：terrible 由「可怕的」经程度引申为「糟糕的」——现代口语里 terrible weather 的 terrible 已不表恐惧，只表「差到让人想躲」，词源义仍是「吓人」，两义可并列讲。',
    ],
    frequencyRank: 2000,
    difficulty: 1,
  },
  {
    surface: 'terrific',
    pos: 'adj',
    cefr: 'B2',
    gloss: '可怕的（古义）；极好的，了不起的（今义）',
    decomposition: [
      { form: 'terr', lemma: 'terrēre', type: 'root', lang: 'latin', coreImage: '恐吓' },
      { form: 'ific', lemma: '-ificus', type: 'suffix', lang: 'latin', coreImage: '使…产生的' },
    ],
    morphemeGloss:
      'terr(恐吓) + -ific(使…产生的)：使人恐惧的 → 可怕的(古义)；反语式夸张 → 好得吓人 → 极好的(今义)',
    mnemonic:
      'terr(吓) + ific(使…的)：原义「吓死人的」；后来用反话说「好得吓人」——terrific 就是「好到吓人」',
    examples: [
      {
        en: 'The young pianist gave a terrific performance that left the hall on its feet.',
        zh: '那位年轻钢琴家奉献了一场精彩绝伦的演出，全场起立鼓掌。',
      },
    ],
    collocations: ['a terrific idea', 'feel terrific', 'terrific speed'],
    synonyms: ['excellent', 'marvellous', 'superb'],
    antonyms: ['terrible', 'dreadful'],
    cognates: ['terror', 'terrible', 'terrify', 'deter'],
    irregularities: [
      'root-teaching-required：terrific 是 B2 口语高频「极好的」，却是 terrēre 根语义反转的活教材——terr(吓) + -ific(使…的) 原义「吓人的」，反语式夸张后变成「好得吓人」，学生由此明白词根义可以保留而词义走反。',
      '义项分流：今义「极好的」占绝对主导、古义「可怕的」仅存于书面或幽默语境——gloss 两义并列，出题时按语境取义；词源证据(Wiktionary terrific 词条)可回证 -ificus「使…的」。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'terrify',
    pos: 'v',
    cefr: 'C1',
    gloss: '使恐惧，吓坏',
    decomposition: [
      { form: 'terr', lemma: 'terrēre', type: 'root', lang: 'latin', coreImage: '恐吓' },
      { form: 'ify', lemma: '-ificāre', type: 'suffix', lang: 'latin', coreImage: '使成为…' },
    ],
    morphemeGloss:
      'terr(恐吓) + -ify(使…，-ificāre)：使某人陷入被吓住的状态 → 使恐惧、吓坏',
    mnemonic:
      'terr(吓) + ify(使…)：terrify 就是 terror 的动词版——一声巨响 terrifies 全场',
    examples: [
      {
        en: 'The thought of speaking before a thousand people would terrify most new teachers.',
        zh: '想到要在一千人面前讲话，多数新教师都会吓坏。',
      },
    ],
    collocations: ['terrify the audience', 'absolutely terrifying', 'terrify sb into silence'],
    synonyms: ['frighten', 'alarm', 'horrify'],
    antonyms: ['reassure', 'calm'],
    cognates: ['terror', 'terrible', 'terrific', 'deter'],
    irregularities: [
      '-ify 家族：terrify 的 -ify < 拉丁 -ificāre(使成为)，与 classify(分类)、magnify(放大)、simplify(简化) 同后缀——terr + ify 就是「把人弄进 terror 的状态」。',
      '词性链：terror(n) → terrify(v) → terrifying(adj)，同根一名一动一形覆盖三种词性；cloze 按词性隔离，三种词性的选项互不干扰。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'deter',
    pos: 'v',
    cefr: 'C1',
    gloss: '阻止，威慑，使却步',
    decomposition: [
      { form: 'de', lemma: 'de-', type: 'prefix', lang: 'latin', coreImage: '离开 · 向下 · 彻底' },
      { form: 'ter', lemma: 'terrēre', type: 'root', lang: 'latin', coreImage: '恐吓' },
    ],
    morphemeGloss:
      'de-(离开 · 向下) + ter(吓退，terrēre 的英语反射)：把人从打算做的事上「吓」走 → 阻止、威慑、使却步',
    mnemonic:
      'de(离开) + ter(吓)：罚款不是为了收钱，是把你从闯红灯的念头里「吓」回来——deter 阻止',
    examples: [
      {
        en: 'The fine was meant to deter commuters from leaving bikes blocking the station exit.',
        zh: '这笔罚款旨在阻止通勤者把自行车停在堵塞车站出口的地方。',
      },
    ],
    collocations: ['deter crime', 'deter sb from doing sth', 'a deterrent penalty'],
    synonyms: ['discourage', 'prevent', 'dissuade'],
    antonyms: ['encourage', 'embolden'],
    cognates: ['terror', 'terrible', 'terrific', 'terrify'],
    irregularities: [
      '音变说明：deter < Latin deterreō(de- + terrēre)，英语拼写把拉丁双 r 简化为单 r——form 写 ter、lemma 回指 terrēre，是这条「吓」族里最不像家族成员的一个，须靠词源而非拼写认亲。',
      '名词派生：deter 的名词 deterrent(威慑物 · 威慑力) 常见于国际新闻——核威慑 nuclear deterrent、犯罪 deterrent；deter 与 deterrent 同源，动词名词成对记。',
    ],
    frequencyRank: 8000,
    difficulty: 2,
  },
];

const TERRE_CLOZE: DraftCloze[] = [
  {
    wordId: 'terror',
    sentence:
      'She froze with ______ when the ceiling fan detached and swung over the crib.',
  },
  {
    wordId: 'terrible',
    sentence:
      'A ______ headache kept the pilot grounded for the whole of the festival weekend.',
  },
  {
    wordId: 'terrific',
    sentence:
      'The rookie served with ______ pace and took the set without dropping a point.',
  },
  {
    wordId: 'terrify',
    sentence:
      'Loud fireworks ______ the rescue dogs, so the shelter moved them to an inner room.',
  },
  {
    wordId: 'deter',
    sentence:
      'The new camera system is meant to ______ shoplifters from targeting the late-night entrance.',
  },
];

const TERRE_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'terror',
    translation: '吊扇从天花板脱落、朝婴儿床荡过来时，她吓得呆住了。',
    explanation:
      '______ 在 with 之后作介词宾语，需要名词；froze(呆住) 与 the ceiling fan detached and swung over the crib(吊扇脱落并朝婴儿床荡来) 描述突如其来的致命危险，缺的是「极度恐惧」。terr(恐吓) + -or(状态)：被吓住的状态，即 terror。panic(恐慌) 多指群体性的慌乱；shock(震惊) 强调意外、不含恐惧成分；surprise(惊讶) 程度远低于此语境，故选 terror。',
  },
  {
    wordId: 'terrible',
    translation: '剧烈的头痛让飞行员在整个节庆周末都无法执飞。',
    explanation:
      '______ 在 headache 之前作定语，需要形容词；kept the pilot grounded(让飞行员停飞) 与 for the whole of the festival weekend(整个节庆周末) 说明头痛严重到无法工作，缺的是「剧烈的、难受的」。terr(吓) + -ible(令人…的)：难受得让人想躲，即 terrible。slight(轻微的) 与 grounded 的结果矛盾；frequent(频繁的) 只表次数、不表严重度；sudden(突然的) 只表发作时间，故选 terrible。',
  },
  {
    wordId: 'terrific',
    translation: '这位新秀发球速度惊人，未丢一分便拿下了该盘。',
    explanation:
      '______ 在 pace 之前作定语，需要形容词；took the set without dropping a point(未丢一分拿下该盘) 说明发球质量极高，缺的是「极大的、惊人的」。terr(吓) + -ific(使…产生的)：好得吓人的，即 terrific。terrible(糟糕的) 方向相反；frightening(吓人的) 只取古义、与取胜语境不符；quick(快的) 语义可用但平淡、且不含词根教学点，故选 terrific。',
  },
  {
    wordId: 'terrify',
    translation: '震耳的烟花吓坏了救援犬，于是收容所把它们移到了里面的房间。',
    explanation:
      '______ 在 fireworks 与 the rescue dogs 之间作谓语，需要动词；Loud(震耳的) 修饰主语、so the shelter moved them indoors(于是收容所把它们移进室内) 说明烟花造成了强烈恐惧，缺的是「吓坏」。terr(恐吓) + -ify(使…)：使…陷入恐惧，即 terrify。annoy(惹恼) 程度不足；injure(伤害) 指身体受损、与 moved them indoors 的处置不符；surprise(惊动) 不含恐惧义，故选 terrify。',
  },
  {
    wordId: 'deter',
    translation: '新装的摄像头系统旨在阻止小偷盯上夜间入口。',
    explanation:
      '______ 在 is meant to 之后作动词原形，需要动词；shoplifters from targeting the late-night entrance(小偷盯上夜间入口) 与 The new camera system(新摄像头系统) 说明手段是让人心生顾虑、放弃下手，缺的是「阻止、威慑」。de-(离开) + ter(吓)：把人从行动上吓走，即 deter。prevent(阻止) 只表结果、不含「因惧而退」的威慑机制；discourage(劝阻) 指用言辞劝退、对象通常是人；stop(停止) 语义宽泛，故选 deter。',
  },
];

const TERRE_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '恐惧的状态',
      gloss: 'terror 极度恐惧，terrible 可怕的 / 糟糕的',
      hook: 'terr(吓) + -or(状态) = 恐怖；terr + -ible(令人…的) = 可怕的',
      words: ['terror', 'terrible'],
    },
    {
      sense: '使人恐惧的动作与反转',
      gloss: 'terrify 使恐惧，terrific 可怕的(古义) → 极好的(今义)',
      hook: 'terr + -ify(使…) = 吓坏；terr + -ific(使…的) 反语变「好得吓人」',
      words: ['terrify', 'terrific'],
    },
    {
      sense: '把人吓走',
      gloss: 'deter 阻止，威慑，使却步',
      hook: 'de-(离开) + ter(吓)：把念头从行动上吓回来',
      words: ['deter'],
    },
  ],
  memoryHook:
    'terrēre「恐吓」：terre 根的五词是一条完整的「吓」链——吓出来的状态(terror, terrible)、吓人的动作(terrify)、吓出来的反转义(terrific)，以及把人吓走(deter)。',
  analogies: [
    'terre(terrēre 恐吓) 与 terr(terra 土地) 同写 terr——本根五词全部是恐吓义，土地义词(terrain / territory) 绝不入列；共享池 T#35 全为土地义、恐吓义机械层不可达，故本根 5 词为 Claude 依 originForm 补(fallback)，见 FALLBACK_ROOTS。',
    'terrify(吓坏) 的 -ify 与 deter 的 de- 同为动词化手段：前者把人「弄进」恐惧，后者把人「弄离」行动——terrēre 的两个动词化方向，一收一放。',
  ],
};

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'corp',
    words: CORP_WORDS,
    cloze: CORP_CLOZE,
    clozeNotes: CORP_CLOZE_NOTES,
    rootMemory: CORP_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'nas',
    words: NAS_WORDS,
    cloze: NAS_CLOZE,
    clozeNotes: NAS_CLOZE_NOTES,
    rootMemory: NAS_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'aqu',
    words: AQU_WORDS,
    cloze: AQU_CLOZE,
    clozeNotes: AQU_CLOZE_NOTES,
    rootMemory: AQU_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'terr',
    words: TERR_WORDS,
    cloze: TERR_CLOZE,
    clozeNotes: TERR_CLOZE_NOTES,
    rootMemory: TERR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'terre',
    words: TERRE_WORDS,
    cloze: TERRE_CLOZE,
    clozeNotes: TERRE_CLOZE_NOTES,
    rootMemory: TERRE_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-10',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-2 组起草：corp/nas/aqu/terr/terre',
};

// 起草期自检：cognates 越池 = 下游闸门 error（draft-rules §2.8 / §6.5）
for (const draft of DRAFTS) {
  for (const word of draft.words) {
    for (const c of word.cognates) {
      if (!COGNATE_POOL.has(c)) {
        throw new Error(`cognate 越池：${word.surface} → ${c}（不在已落盘 220 词或本组 25 词内）`);
      }
    }
  }
}
