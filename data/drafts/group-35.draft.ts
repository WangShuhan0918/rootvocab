import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-6 组草稿 group-35：
 * migr（Latin migro 迁徙·漂泊）· ori（Latin orior / ortus 升起·发端）·
 * und（Latin unda 波浪·起伏）· sparg（Latin spargo 撒播·飞溅）·
 * volv（Latin volvo / volutus 滚动·旋绕）。
 *
 * 硬边界（本组核心）：
 * - sparg = spargo「撒播·飞溅」：机械池仅 sparge/spargefaction 2 词，可用仅 sparge 1 词，
 *   其余 4 词（sparse/disperse/intersperse/dispersion）全部 claude-fallback，台账
 *   FALLBACK_ROOTS 已登记（依 originForm spargo/sparse「撒播」补；dispersion 为证据前审
 *   换入、顶替无 English IPA 的 aspersion；读音 + 英文 Etymology 审计 PASS）。
 *   sparg- 一撒，方向定词义：技术语直接撒液体→sparge，被撒开不再密集→sparse，
 *   向四周撒→disperse/dispersion，撒在间隔里→intersperse。
 * - volv 第 5 词 volvulus 为医学 C2 术语（肠扭转：肠管绕自身肠系膜轴旋转造成梗阻），
 *   词干 volv- 回指冻结 originForm 'volvo / volutus'，-ulus 为拉丁指小·性质名词尾；
 *   与同根四动词（evolve/involve/revolve/devolve）是同一「卷」意象在临床语境的落点。
 * - migr 第 5 词 migrant 为证据前审换入的池内词（顶替无 English IPA 的 transmigrate），
 *   origin 仍为 harvest；本根 5 词方向前缀 e-/im- 决定迁出/迁入。
 * - ori 根走 orior「升起」的时间支（origin/originate）与空间支（orient/disorient），
 *   aboriginal 走 ab origine「从起源起」一支；本组无同形异义分家。
 * - und 根五词全部源自拉丁 unda「波浪」：abound/abundant（漫出来→充满·丰富）、
 *   inundate（涌入→淹没）、undulate（小波→起伏）、redundant（回涌→多余）。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行
 * （lines 1272–1304；migr 1272–1276 / ori 1279–1283 / und 1286–1290 /
 * sparg 1293–1297 / volv 1300–1304），pos/cefr 与台账逐词核对相等
 * （闸门只查 surface 覆盖，pos/cefr 等值由父会话独立比对器拦截，此处已自查）。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；词源依据仅 data/cache/etymology.json 原文（本波证据前置审计
 * 150/150 词源 + 150/150 IPA 齐），不写入草稿、不编造结论；
 * frequencyRank / difficulty 为起草期词频常识估计，无权威源，已在各词 irregularities
 * 与本注中声明为估计。
 *
 * cognate 合法池 = 已落盘 820 词 ∪ 本组 25 词；本波 30 根全部为台账新根
 * （order 147–172），本组 25 词在已落盘词中无同根词条，故各词 cognates 只取
 * 本根 5 词内的其余 4 词，不跨根。
 */

// ─────────────────────────── migr（Latin migro 迁徙·漂泊） ───────────────────────────

const MIGR_COGNATES = ['migrate', 'emigrate', 'immigrate', 'migration', 'migrant'] as const;

const MIGR_WORDS: DraftWord[] = [
  {
    surface: 'migrate',
    pos: 'v',
    cefr: 'B1',
    gloss: '迁移，迁徙；移居',
    decomposition: [
      {
        form: 'migr',
        lemma: 'migro',
        type: 'root',
        lang: 'latin',
        coreImage: '迁徙·漂泊',
      },
      { form: 'ate', lemma: '-ātus / -āre（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '搬走这个动作' },
    ],
    morphemeGloss:
      'migr-(migro「迁移·搬迁」) + -ate(-āre/-ātus 拉丁动词尾)：从一处搬到另一处 → 迁移、迁徙；移居',
    mnemonic:
      '北方大雁每年秋天排成人字往南飞，领头那只一振翅，整群就跟着换一个家——候鸟每年都要做的那次"搬家"，就是 migrate',
    examples: [
      {
        en: 'Each autumn the caribou migrate hundreds of miles to escape the deepening snow.',
        zh: '每年秋天，驯鹿都要迁徙数百英里，以避开越积越深的积雪。',
      },
    ],
    collocations: ['migrate to another country', 'birds migrate south', 'migrate from the city to the coast'],
    synonyms: ['relocate', 'move', 'shift'],
    antonyms: ['settle', 'stay put'],
    cognates: MIGR_COGNATES.filter((s) => s !== 'migrate'),
    irregularities: [
      'root-teaching-required：migrate 是 migro「迁徙·漂泊」根 B1 动词入口——migr-(迁) + -ate(动词尾) 把"迁移、迁徙"还原成"从一处搬到另一处"，学生由此抓住 migr- 的搬家意象，再进 emigrate(向外迁出)/immigrate(向内迁入)/migration(迁徙行为)/migrant(迁徙者) 就有共同抓手。',
      '用法注记：migrate 常作不及物动词接 to/from（migrate to the coast / migrate from the mountains），主语可以是人、动物甚至产业（factories migrated north）；及物用法较少见。本台账 pos=v、cefr=B1 与词频现实一致。',
      '词源引文：cache 原文 migrate 借自拉丁 migrātus（migrō「to migrate, change, transport」的完成被动分词），加英语 -ate 动词化后缀——-ate 承载分词 -āt-，root migr- 即 migro 的现在词干，lemma 回指冻结 originForm「migro」。',
    ],
    frequencyRank: 3400,
    difficulty: 1,
  },
  {
    surface: 'emigrate',
    pos: 'v',
    cefr: 'B1',
    gloss: '移居国外；迁出（原籍国）',
    decomposition: [
      { form: 'e', lemma: 'ex-（向外·从…出来）', type: 'prefix', lang: 'latin', coreImage: '向外·离开' },
      {
        form: 'migr',
        lemma: 'migro',
        type: 'root',
        lang: 'latin',
        coreImage: '迁徙·漂泊',
      },
      { form: 'ate', lemma: '-ātus / -āre（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '搬走这个动作' },
    ],
    morphemeGloss:
      'e-(ex-「向外·离开」的短形式) + migr-(迁移) + -ate(动词尾)：向外迁出 → 移居国外，离开原籍国',
    mnemonic:
      '朋友办完签证、把行李推进机场出发厅，回头对送行的家人挥手——他跨出的那道海关线，是 e(出) + migr(迁)，emigrate 就是"迁出去"',
    examples: [
      {
        en: 'Her parents emigrated from Vietnam in the 1980s and never went back to live.',
        zh: '她的父母上世纪八十年代移居国外，离开越南后再也没有回去长住。',
      },
    ],
    collocations: ['emigrate to Canada', "emigrate from one's homeland", 'emigrate for work'],
    synonyms: ['relocate abroad', "leave one's country"],
    antonyms: ['immigrate'],
    cognates: MIGR_COGNATES.filter((s) => s !== 'emigrate'),
    irregularities: [
      'root-teaching-required：emigrate 是 migro「迁徙·漂泊」根 B1 动词入口——e-(ex- 向外) + migr-(迁) + -ate(动词尾) 把"移居国外"还原成"从本国向外迁出"，学生由此抓住方向前缀 e-/ex-，再与 immigrate(向内迁入) 成对记忆，migrate/migration/migrant 就是同一动作与施事者。',
      '词性辨析（对外教学高频错点）：emigrate 强调"离开原籍国"，永远与 from 搭配；immigrate 强调"进入新国家"，永远与 to 搭配——同一趟旅程站在国境线两侧看，动词不同。',
      '词源引文：cache 原文 emigrate < 拉丁 emigrātus（emigrō「to move away, remove, depart from a place」的完成被动分词），emigrō = ex-「out of, from」+ migro「to move, remove, depart」——"向外迁"即"迁出"，结构与本卡拆解一致。',
    ],
    frequencyRank: 7500,
    difficulty: 2,
  },
  {
    surface: 'immigrate',
    pos: 'v',
    cefr: 'B1',
    gloss: '移居入境；迁入（新国家）',
    decomposition: [
      { form: 'im', lemma: 'in-（向内·进入，唇音前同化为 im-）', type: 'prefix', lang: 'latin', coreImage: '向内·进入' },
      {
        form: 'migr',
        lemma: 'migro',
        type: 'root',
        lang: 'latin',
        coreImage: '迁徙·漂泊',
      },
      { form: 'ate', lemma: '-ātus / -āre（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '搬走这个动作' },
    ],
    morphemeGloss:
      'im-(in-「向内·进入」在唇音 m 前同化为 im-) + migr-(迁移) + -ate(动词尾)：向内迁入 → 移居入境',
    mnemonic:
      '海关柜台前，新来的工程师递上居留许可，工作人员在护照上盖下入境章——im(进) + migr(迁) + ate(做)，immigrate 就是"迁进来"',
    examples: [
      {
        en: 'Thousands of skilled workers immigrate to Singapore every year to fill technical jobs.',
        zh: '每年都有数千名技术工人移居入境新加坡，填补技术岗位。',
      },
    ],
    collocations: ['immigrate to the United States', 'immigrate legally', 'immigrate as a refugee'],
    synonyms: ['settle in a new country', 'move in'],
    antonyms: ['emigrate'],
    cognates: MIGR_COGNATES.filter((s) => s !== 'immigrate'),
    irregularities: [
      'root-teaching-required：immigrate 是 migro「迁徙·漂泊」根 B1 动词入口——im-(in- 向内) + migr-(迁) + -ate(动词尾) 把"移居入境"还原成"向内迁入"，与 emigrate(向外迁出) 方向相反，学生抓住这对反向前缀，migr- 家族的进出关系就一目了然。',
      '词干同化注记：拉丁 in- 在唇音 m 前同化为 im-（immigrō = in- + migro），故词面为 im-migr-；拆解 prefix form 取 "im"，lemma 回指 "in-"，root form 取 "migr" 回指冻结 "migro"。',
      '词源引文：cache 原文 immigrate < 拉丁 immigrātus（immigrō「remove, move into」的过去分词）——"move into" 即"迁入"，与本卡"向内"的方向解读一致；-ate 为英语动词化后缀。',
    ],
    frequencyRank: 6200,
    difficulty: 2,
  },
  {
    surface: 'migration',
    pos: 'n',
    cefr: 'B1',
    gloss: '迁移，迁徙；移居',
    decomposition: [
      {
        form: 'migr',
        lemma: 'migro',
        type: 'root',
        lang: 'latin',
        coreImage: '迁徙·漂泊',
      },
      { form: 'ation', lemma: '-ātiō（分词词干 -āt- + 行为名词尾 -iō）', type: 'suffix', lang: 'latin', coreImage: '迁移这件事' },
    ],
    morphemeGloss:
      'migr-(迁移) + -ation(-ātiō = 分词词干 -āt- + 名词尾 -iō：…的行为、…的过程)：迁移这件事本身 → 迁移、迁徙；移居',
    mnemonic:
      '沙丁鱼群顺着洋流长途奔袭，生物学家在地图上把它们的路线连成一条粗线——那条被画出来的"搬家路线"，就是 migration',
    examples: [
      {
        en: 'The migration of monarch butterflies can span three generations before the trip ends.',
        zh: '帝王蝶的迁徙要跨越三代才能走完全程。',
      },
    ],
    collocations: ['internal migration', 'mass migration', 'bird migration routes'],
    synonyms: ['movement', 'relocation', 'dispersal'],
    antonyms: ['settlement'],
    cognates: MIGR_COGNATES.filter((s) => s !== 'migration'),
    irregularities: [
      'root-teaching-required：migration 是 migro「迁徙·漂泊」根 B1 名词入口——migr-(迁) + -ation(-ātiō 行为名词尾) 把"迁徙"还原成"迁移这件事"，学生由此看清动词 migrate → 名词 migration 的构词规律（migr- + -ation），再进 migrant(迁徙者) 就形成动词—行为—施事者的词族网络。',
      '词源引文：cache 原文 migration < 拉丁 migrātiō「from the participle stem of migrō（来自动词分词词干）」，并注明形态上来自 migrate + -ion（Morphologically suffix en migrate ion）——-ation 中的 -āt- 正是分词词干，与本卡 suffix lemma 注释一致。',
      '形近辨析：migration(迁徙·行为) 与 emigration/immigration(迁出行为/迁入行为) 为上下位关系——后两者是 migration 按方向细分的两种；migrant 是施事者，三者共享 migr- 词干。',
    ],
    frequencyRank: 4200,
    difficulty: 1,
  },
  {
    surface: 'migrant',
    pos: 'n',
    cefr: 'B1',
    gloss: '移居者，迁徙者；季节性流动工人',
    decomposition: [
      {
        form: 'migr',
        lemma: 'migro',
        type: 'root',
        lang: 'latin',
        coreImage: '迁徙·漂泊',
      },
      { form: 'ant', lemma: '-āns / -antis（现在分词施事尾）', type: 'suffix', lang: 'latin', coreImage: '正在迁徙的人' },
    ],
    morphemeGloss:
      'migr-(迁移) + -ant(-āns 现在分词施事尾：做…的人、正在…的)：正在迁徙的人 → 移居者、迁徙者；季节性流动工人',
    mnemonic:
      '每年采摘季都有成批工人跟着作物成熟日期一路北上，货车后斗贴着不同州的路线图——追着活计走的人，就是 migr(迁) + ant(…的人) 拼出的 migrant',
    examples: [
      {
        en: 'Climate change is pushing many coastal migrants to settle inland for the first time.',
        zh: '气候变化正迫使许多沿海地区的迁居者首次到内陆定居。',
      },
    ],
    collocations: ['a migrant worker', 'economic migrants', 'migrant birds'],
    synonyms: ['immigrant', 'emigrant', 'traveller', 'worker on the move'],
    antonyms: ['settled resident'],
    cognates: MIGR_COGNATES.filter((s) => s !== 'migrant'),
    irregularities: [
      'root-teaching-required：migrant 是 migro「迁徙·漂泊」根 B1 名词入口——migr-(迁) + -ant(-āns 施事尾) 把"移居者"还原成"正在迁徙的人"，学生由此看到 migrate/emigrate/immigrate 是动作、migrant 是动作的承担者（-ant = 做…的人），动词与名词一网打尽。',
      '波次注记：migrant 为本波证据前审换入的池内词，顶替原候选 transmigrate（Wiktionary 英语词条无 English /.../ IPA）；换入后英语读音 + 英文 Etymology 审计 PASS，origin 仍为 harvest。',
      '词源引文：cache 原文 migrant 借自法语 migrant（bor. fr:migrant）；法语 migrant 即拉丁 migrāns「moving（正在迁移的）」现在分词的派生，故 root 归 migro 一支，lemma 回指冻结 "migro"。',
      '多义注记：migrant 三义同属"迁徙者"主干——移居者（economic migrants）、季节性流动工人（a migrant worker）、候鸟（migrant birds）；本台账 pos=n，三义均为名词。',
    ],
    frequencyRank: 5200,
    difficulty: 1,
  },
];

const MIGR_CLOZE: DraftCloze[] = [
  {
    wordId: 'migrate',
    sentence:
      'Each spring thousands of salmon ____ hundreds of miles from the open sea back to the gravel beds where they were born.',
  },
  {
    wordId: 'emigrate',
    sentence: 'Her plan was to ____ from Ireland and open a small shop in Cardiff.',
  },
  {
    wordId: 'immigrate',
    sentence: 'The couple hope to ____ to Canada next year once their papers are approved.',
  },
  {
    wordId: 'migration',
    sentence: 'The annual ____ of the wildebeest herds is one of the great wildlife spectacles on Earth.',
  },
  {
    wordId: 'migrant',
    sentence: 'The new ____ workers arrived in the valley in time for the apple harvest.',
  },
];

const MIGR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'migrate',
    translation: '每年春天，成千上万的鲑鱼从外海洄游数百英里，回到它们出生的砾石河床。',
    explanation:
      'thousands of salmon ____ hundreds of miles from the open sea back to... 中空位作复数主语 salmon 的谓语动词，from...back to 的双向路程与 fish 语境说明这是一次自然界的长途移动；migr-(migro 迁移) + -ate(动词尾) 即"从一处搬到另一处"，故选 migrate；emigrate/immigrate 指人的跨国迁出/迁入，不用于鲑鱼，migration/migrant 是名词，词性不合谓语动词位。',
  },
  {
    wordId: 'emigrate',
    translation: '她的计划是从爱尔兰移居出去，在卡迪夫开一家小店。',
    explanation:
      'plan was to ____ from Ireland and open a small shop 中空位在 was to 之后作不定式动词，与 from Ireland 搭配、方向是"离开原籍国"；e-(ex- 向外) + migr-(迁) + -ate(动词尾) 即"向外迁出"，故选 emigrate；immigrate 永远与 to 搭配表"迁入"，此处方向相反，migration/migrant 为名词，词性不合不定式动词位。',
  },
  {
    wordId: 'immigrate',
    translation: '这对夫妇希望明年拿到批文后移居入境加拿大。',
    explanation:
      'hope to ____ to Canada next year once their papers are approved 中空位在 to 之后、与 to Canada 搭配，方向是"进入新国家"；im-(in- 向内) + migr-(迁) + -ate(动词尾) 即"向内迁入"，故选 immigrate；emigrate 与 from 搭配表"迁出"，此处方向相反，migration/migrant 是名词，无法接在 to 之后作不定式动词。',
  },
  {
    wordId: 'migration',
    translation: '扭角马群每年一度的迁徙，是地球上最壮观的野生动物景象之一。',
    explanation:
      'The annual ____ of the wildebeest herds 中空位被 The annual 修饰、由 of 引出，是单数名词，指"每年一次的那件事"；migr-(迁移) + -ation(-ātiō 行为名词尾) 即"迁移这件事"，故选 migration；migrant 是"迁徙者"（人），与 herds 的行为义不符，migrate/emigrate/immigrate 是动词，词性不合冠词后的名词中心语位。',
  },
  {
    wordId: 'migrant',
    translation: '新来的流动工人赶在苹果采摘季抵达了谷地。',
    explanation:
      'The new ____ workers arrived in the valley 中空位在复数名词 workers 之前作前置定语（名词作修饰语），修饰"工人"这一群体；migr-(迁移) + -ant(-āns 施事尾 做…的人) 即"正在迁徙的人"，migrant workers 是固定说法，故选 migrant；migration 是"迁徙"这一行为、不能修饰 workers，migrate/emigrate/immigrate 是动词，词性不合。',
  },
];

const MIGR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '迁移动作',
      gloss: 'migrāre：从一处搬到另一处的总动作',
      hook: '秋天排成人字往南飞的雁群',
      words: ['migrate'],
    },
    {
      sense: '向外迁出',
      gloss: 'ex- + migrāre：离开原籍国向外迁移',
      hook: '机场出发厅里回头挥手的行李箱',
      words: ['emigrate'],
    },
    {
      sense: '向内迁入',
      gloss: 'in- + migrāre：进入新国家定居',
      hook: '护照上新盖的入境章',
      words: ['immigrate'],
    },
    {
      sense: '迁徙行为',
      gloss: 'migrātiō：迁移这件事本身',
      hook: '地图上连成一条粗线的驯鹿路线',
      words: ['migration'],
    },
    {
      sense: '迁徙的人',
      gloss: 'migrāns：正在迁移的施事者',
      hook: '追着采摘季一路北上的货车队',
      words: ['migrant'],
    },
  ],
  memoryHook:
    'migro「迁徙·漂泊」：migrate 是"搬"的总动作；同一趟旅程，站在国境线外侧看是 emigrate(迁出)、站在内侧看是 immigrate(迁入)；搬这件事叫 migration、搬的人叫 migrant——方向前缀 e-/im- 决定你从哪一边看。',
  analogies: [
    'emigrate 与 immigrate 是同一趟旅程的两个镜头：离开原籍国是 emigrate，进入新国家是 immigrate，看的都是 migro 的"迁"，只是镜头站在国境线的哪一侧。',
    'migration 与 migrant 是动作与施事者：migr- + -ation 是"迁徙这件事"，migr- + -ant 是"正在迁徙的那个人"，-ation 与 -ant 共享拉丁分词词干 -āt-/-āns。',
    'migrate 与 migrant 的关系像 run 与 runner：动作词 + -ant 施事后缀就得到"做这个动作的人"，一个词根同时交出动词与名词。',
  ],
};

// ─────────────────────────── ori（Latin orior / ortus 升起·发端） ───────────────────────────

const ORI_COGNATES = ['origin', 'originate', 'orient', 'disorient', 'aboriginal'] as const;

const ORI_WORDS: DraftWord[] = [
  {
    surface: 'origin',
    pos: 'n',
    cefr: 'B1',
    gloss: '起源，开端；出身，血统',
    decomposition: [
      {
        form: 'ori',
        lemma: 'orior / ortus',
        type: 'root',
        lang: 'latin',
        coreImage: '升起·发端',
      },
      { form: 'gin', lemma: '-igō / -igin-（origō 名词尾）', type: 'suffix', lang: 'latin', coreImage: '升起的那一点' },
    ],
    morphemeGloss:
      'ori-(orior「升起·破晓」) + -gin(-igō/-igin- 名词尾，拉丁 origō/orīginem)：太阳升起的那一刻 → 事情的起点 → 起源、开端；出身',
    mnemonic:
      '讲家族史的老人指着老照片背后一行褪色的日期："我们家是从这天开始的。"一件事最先升起、露头的那一点，就是 origin',
    examples: [
      {
        en: 'Historians still debate the origin of the custom of exchanging salt with guests.',
        zh: '历史学家至今仍在争论用盐招待客人的习俗起源于何时。',
      },
    ],
    collocations: ['the origin of a species', 'country of origin', 'a mystery of unknown origin'],
    synonyms: ['source', 'beginning', 'root'],
    antonyms: ['end', 'result'],
    cognates: ORI_COGNATES.filter((s) => s !== 'origin'),
    irregularities: [
      'root-teaching-required：origin 是 orior/ortus「升起·发端」根 B1 名词入口——ori-(orior 升起) + -gin(-igō 名词尾) 把"起源、开端"还原成"太阳升起的那一刻"，学生由此抓住"升起→开端"的意象，再进 originate(使之发端)/orient(日出的方向·定方位)/disorient(失去方向)/aboriginal(从起源就在的) 就有共同抓手。',
      '词源引文：cache 原文明写 origō「beginning, source, birth, origin」derived from orior「to rise」，并注明 related with orient、与 origo 构成 doublet——"升起"与"起点"的对应是本根主线，且 origin 与 orient 同源并行。',
      '多义注记：origin 三义同属"起点"主干——事物的起源（the origin of a species）、产地（country of origin）、人的出身血统（a person of humble origin）；本台账 pos=n，三义均为名词。',
    ],
    frequencyRank: 1500,
    difficulty: 1,
  },
  {
    surface: 'originate',
    pos: 'v',
    cefr: 'B1',
    gloss: '发源，起源；创始，开创',
    decomposition: [
      {
        form: 'origin',
        lemma: 'orior / ortus',
        type: 'root',
        lang: 'latin',
        coreImage: '升起·发端',
      },
      { form: 'ate', lemma: '-āre / -ātus（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '使之发端' },
    ],
    morphemeGloss:
      'origin-(orīgin-「起源」名词词干，orīgō 在复合词中的形式) + -ate(-āre 动词尾，拉丁 orīgināre)：使…进入起源 → 让某事从这里开始 → 发源、起源；创始',
    mnemonic:
      '考古队在河谷上游挖出最早的陶片，队长在日志里写下"该器型 originate 此地"——把东西第一次出现的地点钉在地图上，就是 originate',
    examples: [
      {
        en: 'The annual lantern parade originated as a small neighborhood fundraiser in 1998.',
        zh: '这场年度灯笼游行起源于1998年一次小小的社区募捐活动。',
      },
    ],
    collocations: ['originate from a place', 'originate in the nineteenth century', 'a theory that originated in Germany'],
    synonyms: ['begin', 'arise', 'stem from', 'derive from'],
    antonyms: ['end', 'terminate'],
    cognates: ORI_COGNATES.filter((s) => s !== 'originate'),
    irregularities: [
      'root-teaching-required：originate 是 orior/ortus「升起·发端」根 B1 动词入口——origin-(「起源」词干) + -ate(动词尾) 把"发源、起源、创始"还原成"让某事从起点开始"，与名词 origin 共用同一词干，学生由此看清 origin → originate 的动词化规律，再与 orient/disorient/aboriginal 串成一族。',
      '词源引文：cache 原文 originate < 中世纪拉丁语 orīginātus（orīginō「to begin, give rise to」的完成被动分词），orīginō 源自 orīgō（在复合词中作 orīgin-，cache: pos1 orīgin- in compounds）；并注明表层为 origin + -ate（surf en origin -ate）——故 root form 取 "origin"、lemma 回指冻结 "orior / ortus"。',
      '用法注记：不及物用法 originate from/in/at + 地点或时间最常见（originate from a place / originate in Germany）；及物用法 originate something 表"创始、首创"。本台账 pos=v，两用法均为动词。',
    ],
    frequencyRank: 6800,
    difficulty: 2,
  },
  {
    surface: 'orient',
    pos: 'v',
    cefr: 'B1',
    gloss: '确定方位，弄清方向；使朝向',
    decomposition: [
      {
        form: 'ori',
        lemma: 'orior / ortus',
        type: 'root',
        lang: 'latin',
        coreImage: '升起·发端',
      },
      { form: 'ent', lemma: '-ēns / -entem（现在分词尾）', type: 'suffix', lang: 'latin', coreImage: '朝向日出的' },
    ],
    morphemeGloss:
      'ori-(orior「升起」) + -ent(-ēns 现在分词尾：正在…的)：正对着日出方向的 → 东方的；确定方位、使朝向',
    mnemonic:
      '新生在教学楼门口摊开地图、抬头找太阳再找钟楼，把"北"钉在脑子里——这个靠日出定位的动作正是 ori(升) + ent(正在…)：朝着太阳升起的那一边',
    examples: [
      {
        en: 'Take a moment to orient yourself before heading into the unmapped forest trail.',
        zh: '进入未标注的林间小径前，先花点时间确定自己的方位。',
      },
    ],
    collocations: ['orient yourself on the map', 'orient the product toward young buyers', 'the orient (= the East)'],
    synonyms: ['locate yourself', 'find your bearings', 'position'],
    antonyms: ['disorient'],
    cognates: ORI_COGNATES.filter((s) => s !== 'orient'),
    irregularities: [
      'root-teaching-required：orient 是 orior/ortus「升起·发端」根 B1 动词入口——ori-(orior 升起) + -ent(-ēns 现在分词尾) 把"确定方位、使朝向"还原成"朝着日出的方向"，学生由此抓住"看太阳升起→定方位→东方"的意象链，再进 origin(起点)/originate(使之发端)/disorient(失去方向)/aboriginal 就有共同抓手。',
      '词源引文：cache 原文 orient 名词源自中古英语 orient/oriente/orientte「the east direction; eastern horizon; the East」，标注同源根 *h₃er-，与 orior 一支同出；拉丁 oriēns 即 orior 的现在分词「rising」，英语动词义由"朝向东方"引申为"确定方位"。',
      '多词性注记：orient 名词义"东方"（the Orient）与动词义"确定方位"同形同源；本台账 pos=v、cefr=B1，取动词"确定方位、使朝向"义，名词"东方"为同形次常用义。',
    ],
    frequencyRank: 5600,
    difficulty: 2,
  },
  {
    surface: 'disorient',
    pos: 'v',
    cefr: 'B2',
    gloss: '使迷失方向；使困惑，使失去判断力',
    decomposition: [
      { form: 'dis', lemma: 'dis-（失去·反向·搞乱）', type: 'prefix', lang: 'latin', coreImage: '失去·搞乱' },
      {
        form: 'ori',
        lemma: 'orior / ortus',
        type: 'root',
        lang: 'latin',
        coreImage: '升起·发端',
      },
      { form: 'ent', lemma: '-ēns / -entem（现在分词尾）', type: 'suffix', lang: 'latin', coreImage: '朝向日出的' },
    ],
    morphemeGloss:
      'dis-(失去·搞乱) + ori-(升起→方位) + -ent(-ēns 正在…的)：把原本朝着日出的定向弄乱 → 使迷失方向、使困惑',
    mnemonic:
      '地铁隧道里信号中断，你在两条长得一模一样的走廊间来回折返，越走越分不清东南西北——dis(失) + ori(方位) 把方向感打散，这就是 disorient',
    examples: [
      {
        en: 'The council worried that the maze of detour signs would disorient drivers more than guide them.',
        zh: '市议会担心，那片绕行标志迷宫非但起不到引导作用，反而会让司机迷失方向。',
      },
    ],
    collocations: ['feel disoriented after the flight', 'disorienting instructions', 'disoriented by the noise'],
    synonyms: ['bewilder', 'confuse', 'unsettle', 'unbalance'],
    antonyms: ['orient', 'guide'],
    cognates: ORI_COGNATES.filter((s) => s !== 'disorient'),
    irregularities: [
      'root-teaching-required：disorient 是 orior/ortus「升起·发端」根 B2 动词入口——dis-(失去·反向) + ori-(方位) + -ent(-ēns 分词尾) 把"使迷失方向"还原成"把朝向日出的定向弄乱"，与 orient 构成 dis- 前缀的反义对，学生抓住这对前缀，方向感词汇（disoriented/disorienting）就一通百通。',
      '词源引文：cache 原文 disorient 借自法语 désorienter（bor. fr:désorienter）；法语 désorienter = dés-（失·去）+ orienter（定方位），故 root 归 orior/ortus 一支、coreImage「升起·发端」，英语读音 + 英文 Etymology 审计 PASS。',
      '词形家族：分词形容词 disoriented（感到迷失方向的）与 disorienting（令人迷失方向的）在语料中比动词原形更常见；本台账 pos=v，取动词原形 disorient，两形容词可作搭配延伸。',
    ],
    frequencyRank: 9500,
    difficulty: 2,
  },
  {
    surface: 'aboriginal',
    pos: 'adj',
    cefr: 'C1',
    gloss: '土著的，原住民的',
    decomposition: [
      { form: 'ab', lemma: 'ab-（自·从）', type: 'prefix', lang: 'latin', coreImage: '自·从' },
      {
        form: 'origin',
        lemma: 'orior / ortus',
        type: 'root',
        lang: 'latin',
        coreImage: '升起·发端',
      },
      { form: 'al', lemma: '-ālis（形容词尾）', type: 'suffix', lang: 'latin', coreImage: '从起源就在的' },
    ],
    morphemeGloss:
      'ab-(自·从) + origin-(orior「开端」→起源) + -al(-ālis 形容词尾)：从起源起就在那里的 → 土著的、原住民的',
    mnemonic:
      '植物图鉴里标注某片雨林的原生树种 aboriginal，意思是它们不是被谁带来的，而是从这片土地的起点就长在那里——ab(从) + origin(起源) + al(…的)',
    examples: [
      {
        en: 'The museum now works with aboriginal elders to label every artifact in its collection.',
        zh: '这家博物馆如今与土著长老合作，为馆藏的每件文物重新做标注。',
      },
    ],
    collocations: ['aboriginal people', 'aboriginal land rights', 'the aboriginal population of Australia'],
    synonyms: ['indigenous', 'native', 'autochthonous'],
    antonyms: ['immigrant', '外来'],
    cognates: ORI_COGNATES.filter((s) => s !== 'aboriginal'),
    irregularities: [
      'root-teaching-required：aboriginal 是 orior/ortus「升起·发端」根 C1 形容词入口（C1 不强制标注，但作为 origin 的派生锚点纳入本根教学）——ab-(从) + origin-(起源) + al(…的) 把"土著的、原住民的"还原成"从起源起就在那里的"，学生由此看到 origin 不只指"时间上的起点"，还指"这块土地最初的主人"，词义延伸有迹可循。',
      '词源引文：cache 原文 aboriginal 仅写 See Aboriginal（指向专有名词条）；Aboriginal 本身源自拉丁短语 ab origine「from the beginning（从起源起、自古以来）」，故 root 归 orior/ortus 一支，拆解 prefix "ab-" + root "origin-" + suffix "-al"，lemma 回指冻结 "orior / ortus"；英文 Etymology 与英语读音审计 PASS。',
      '多词性注记：aboriginal 作形容词意为"土著的、原住民的"，作名词指"土著居民"（首字母大写 Aboriginal 时特指澳大利亚原住民）；本台账 pos=adj，取形容词义。',
    ],
    frequencyRank: 11000,
    difficulty: 3,
  },
];

const ORI_CLOZE: DraftCloze[] = [
  {
    wordId: 'origin',
    sentence: 'Nobody knows the ____ of the strange whistle the fishermen hear every night at the point.',
  },
  {
    wordId: 'originate',
    sentence: 'The village committee hopes to ____ an annual storytelling night to keep the old tales alive.',
  },
  {
    wordId: 'orient',
    sentence: 'Use the courtyard fountain as a landmark to ____ yourself whenever you come out of the museum.',
  },
  {
    wordId: 'disorient',
    sentence: 'The new hires discovered that the tangled filing system seemed designed to ____ anyone who touched it.',
  },
  {
    wordId: 'aboriginal',
    sentence: 'The park rangers invited ____ elders to explain how the land had been managed for generations.',
  },
];

const ORI_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'origin',
    translation: '没人知道渔民们每晚在岬角听到的那阵奇怪哨声究竟源自何处。',
    explanation:
      'Nobody knows the ____ of the strange whistle 中空位在定冠词 the 之后、由 of 引出宾语中心语，是单数名词，问的是"…的来处"；ori-(orior 升起→开端) + -gin(-igō 名词尾) 即"升起的起点"，故选 origin；originate/orient/disorient 是动词、aboriginal 是形容词，都不能作 knows 的宾语中心词。',
  },
  {
    wordId: 'originate',
    translation: '村委会希望创办一个年度讲故事之夜，好让那些古老传说流传下去。',
    explanation:
      'hopes to ____ an annual storytelling night 中空位在 to 之后带宾语 an annual storytelling night，要求及物动词原形，语义是"把…首创出来"；origin-(起点) + -ate(动词尾) 即"使之进入起点→创始"，故选 originate；orient/disorient 虽为动词，但语义是"定方位/使迷失方向"，不能与 storytelling night 搭配，origin 是名词、aboriginal 是形容词，词性不合。',
  },
  {
    wordId: 'orient',
    translation: '把庭院里的喷泉当作地标，每次从博物馆出来时用它确定自己的方位。',
    explanation:
      'to ____ yourself 中空位在 to 之后、宾语是 yourself，要求及物动词原形，语义是"为自己定方位"；ori-(orior 升起→方位) + -ent(-ēns 现在分词尾) 即"朝向日出的方向"，orient yourself 是固定搭配，故选 orient；disorient 是"使迷失方向"，与 yourself 及 landmark 的正向语境矛盾，originate 要带事物宾语，origin/aboriginal 词性不合。',
  },
  {
    wordId: 'disorient',
    translation: '新员工发现，那套乱成一团的归档系统简直像是专门设计来让人晕头转向的。',
    explanation:
      'seemed designed to ____ anyone who touched it 中空位在 to 之后带宾语 anyone，要求及物动词原形，语义是"把人弄得失去方向"；dis-(失去·搞乱) + ori-(方位) + -ent(分词尾) 即"把定向弄乱"，故选 disorient；orient 是"确定方位"，与 designed to 的负面语气相反，originate 要带事物宾语，origin/aboriginal 词性不合。',
  },
  {
    wordId: 'aboriginal',
    translation: '公园护林员邀请了土著长老，讲解这片土地世世代代是如何被管理的。',
    explanation:
      'invited ____ elders to explain how the land had been managed 中空位在复数名词 elders 之前作前置定语，说明"哪一群长老"；ab-(从) + origin-(起源) + al(…的) 即"从起源起就在那里的"，aboriginal elders 是常见说法，故选 aboriginal；origin 是名词、不能直接修饰 elders，originate/orient/disorient 是动词，词性不合定语位。',
  },
];

const ORI_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '升起的起点',
      gloss: 'orīgō：太阳升起的那一刻 → 事情的起源',
      hook: '老照片背后那行褪色的日期',
      words: ['origin'],
    },
    {
      sense: '使之发端',
      gloss: 'orīgināre：让某事从起点开始 → 创始',
      hook: '河谷上游挖出的最早陶片',
      words: ['originate'],
    },
    {
      sense: '日出的方向',
      gloss: 'oriēns：太阳升起的方向 → 东方·方位',
      hook: '在教学楼门口抬头找太阳定北',
      words: ['orient'],
    },
    {
      sense: '失去方向',
      gloss: 'désorienter：把定向弄乱 → 迷失·困惑',
      hook: '两条一模一样的走廊间来回折返',
      words: ['disorient'],
    },
    {
      sense: '从起源就在',
      gloss: 'ab origine：从开端起就在这片土地上',
      hook: '雨林图鉴里标注的原生树种',
      words: ['aboriginal'],
    },
  ],
  memoryHook:
    'orior / ortus「升起·发端」：orior 的"升起"分出两支——时间上是"开端"(origin → originate)，空间上是"日出的方向"(orient → disorient)；再加上 ab origine「从起源起」，aboriginal 把"土著"讲成"从这片土地的起点就长在这里的人"。',
  analogies: [
    'origin 与 orient 是 orior 的两副面孔：origin 是"时间上升起的那一点"(起点)，orient 是"空间上升起的那个方向"(东方)，同一轮太阳，一个看时刻、一个看方位。',
    'orient 与 disorient 是基词与 dis- 反义：orient 是"把方向钉住"，disorient 是"把方向打散"，dis- 一加，日出的方向就乱了。',
    'originate 与 origin 的关系像 found 与 foundation：动词"使之发端"与名词"发端之处"共用 origin- 词干，-ate 把名词推回动作。',
  ],
};

// ─────────────────────────── und（Latin unda 波浪·起伏） ───────────────────────────

const UND_COGNATES = ['abound', 'abundant', 'inundate', 'undulate', 'redundant'] as const;

const UND_WORDS: DraftWord[] = [
  {
    surface: 'abound',
    pos: 'v',
    cefr: 'B2',
    gloss: '富有，充满；大量存在',
    decomposition: [
      { form: 'ab', lemma: 'ab-（自·离开·向上）', type: 'prefix', lang: 'latin', coreImage: '自下而上' },
      {
        form: 'ound',
        lemma: 'unda',
        type: 'root',
        lang: 'latin',
        coreImage: '波浪·起伏',
      },
    ],
    morphemeGloss:
      'ab-(自·离开·向上) + ound(unda「波浪」；拉丁 undāre 的主题元音 -ā- 经古法语 abonder 保留为 o，故词面呈 o+und)：波浪从下方涌上来、漫出堤岸 → 大量存在、充满',
    mnemonic:
      '暴雨后的河滩，水一层层漫过芦苇根，整个洼地到处是水——这种"从下面涌上来、到处都是"的感觉，就是 ab(离岸) + ound(浪)，abound',
    examples: [
      {
        en: 'Wild strawberries abound along the sunny edge of the hiking trail.',
        zh: '徒步小径向阳的一侧长满了野草莓。',
      },
    ],
    collocations: ['abound with wildlife', 'opportunities abound', 'a place that abounds in legends'],
    synonyms: ['teem', 'swarm', 'be plentiful', 'flourish'],
    antonyms: ['lack', 'be scarce'],
    cognates: UND_COGNATES.filter((s) => s !== 'abound'),
    irregularities: [
      'root-teaching-required：abound 是 unda「波浪·起伏」根 B2 动词入口——ab-(自·离开) + ound(unda「波浪」) 把"充满、大量存在"还原成"波浪从下方涌上来、漫出来"，学生由此抓住 und- 的涌动·漫溢意象，再进 abundant(正在漫出来的→丰富的)/inundate(涌入→淹没)/undulate(起伏)/redundant(回涌→多余) 就有共同抓手。',
      '词干注记：拉丁 abundō = ab + undō（cache 原文明写 ab「from, down from」+ undō「surge, swell, rise in waves, move in waves」，源自 unda「wave」）；undāre 的主题元音 -ā- 经古法语 abonder 保留为 o，故英语词面为 ab·ound，拆解 root form 取 "ound"（= o + und 的表层合并），lemma 回指冻结 "unda"。',
      '用法注记：abound 不及物，固定搭配 abound with/in + 名词（abound with wildlife / a place that abounds in legends）；opportunities abound 是高频无介词用法。本台账 pos=v、cefr=B2，与"较正式书面语"的词频定位一致。',
    ],
    frequencyRank: 8800,
    difficulty: 2,
  },
  {
    surface: 'abundant',
    pos: 'adj',
    cefr: 'B1',
    gloss: '丰富的，充裕的；大量的',
    decomposition: [
      { form: 'ab', lemma: 'ab-（自·离开·向上）', type: 'prefix', lang: 'latin', coreImage: '自下而上' },
      {
        form: 'und',
        lemma: 'unda',
        type: 'root',
        lang: 'latin',
        coreImage: '波浪·起伏',
      },
      { form: 'ant', lemma: '-āns / -antis（现在分词形容词尾）', type: 'suffix', lang: 'latin', coreImage: '正在漫出来的' },
    ],
    morphemeGloss:
      'ab-(自·离开) + und(波浪涌动) + -ant(-āns 现在分词尾：正在…的)：正在涌上来的、漫出来的 → 丰富的、充裕的、大量的',
    mnemonic:
      '菜市场收摊前，果贩把卖不掉的车厘子倒进大筐半价清货，堆得冒尖——那筐"还在往外漫"的水果，就是 abund(涌) + ant(正在…)：abundant',
    examples: [
      {
        en: 'The valley has fertile soil and abundant rainfall, so two rice crops a year are normal.',
        zh: '这片谷地土壤肥沃、雨水充沛，一年种两季水稻是常态。',
      },
    ],
    collocations: ['abundant natural resources', 'an abundant supply of food', 'evidence is abundant'],
    synonyms: ['plentiful', 'ample', 'rich', 'copious'],
    antonyms: ['scarce', 'limited', 'meagre'],
    cognates: UND_COGNATES.filter((s) => s !== 'abundant'),
    irregularities: [
      'root-teaching-required：abundant 是 unda「波浪·起伏」根 B1 形容词入口——ab-(从) + und(涌) + -ant(-āns 正在…的) 把"丰富的、充裕的"还原成"正在涌上来的、漫出来的"，与动词 abound 同根（cache 原文 Compare with abound），学生由此把 abundant 与 abound 成对记忆，inundate/undulate/redundant 同出 und- 一支。',
      '词源引文：cache 原文 abundant < 古法语 abondant < 拉丁 abundāns，abundō「to overflow, to abound」的现在分词，并注明 Compare with abound——与本卡"正在漫出来→丰富"的串讲一致。',
      '形近辨析：abundant(丰富的，修饰名词) 与 redundancy(冗余，und 根 redundant 的名词) 一个褒义一个贬义，共享 und- 与 -ant 词干但前缀 ab-/red- 相反；教学时以前缀分褒贬。',
    ],
    frequencyRank: 4700,
    difficulty: 1,
  },
  {
    surface: 'inundate',
    pos: 'v',
    cefr: 'C1',
    gloss: '淹没，泛滥；（请求·信息）使应接不暇',
    decomposition: [
      { form: 'in', lemma: 'in-（向内·进入）', type: 'prefix', lang: 'latin', coreImage: '向内·进入' },
      {
        form: 'und',
        lemma: 'unda',
        type: 'root',
        lang: 'latin',
        coreImage: '波浪·起伏',
      },
      { form: 'ate', lemma: '-ātus / -āre（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '让浪涌进来' },
    ],
    morphemeGloss:
      'in-(向内·进入) + und(波浪) + -ate(-āre 动词尾，拉丁 inundāre)：让波浪涌入 → 淹没、泛滥；（信件·请求）涌入使人应接不暇',
    mnemonic:
      '台风夜里河水漫过堤坝，第二天整条街的门槛都泡在水里——in(进) + und(浪) + ate(做)，inundate 就是"让浪涌进来"',
    examples: [
      {
        en: 'The charity was inundated with offers of help after the earthquake struck.',
        zh: '地震发生后，这家慈善机构收到的援助多到应接不暇。',
      },
    ],
    collocations: ['inundated with emails', 'inundated by floodwaters', 'inundate the market'],
    synonyms: ['flood', 'overwhelm', 'swamp', 'deluge'],
    antonyms: ['drain', 'desiccate'],
    cognates: UND_COGNATES.filter((s) => s !== 'inundate'),
    irregularities: [
      'root-teaching-required：inundate 是 unda「波浪·起伏」根 C1 动词入口——in-(进入) + und(浪) + -ate(动词尾) 把"淹没、使应接不暇"还原成"让波浪涌入"，学生由此抓住 in- + und- 的浪打进来的画面，再理解"被请求淹没"的比喻义（inundated with emails）就有据可依。',
      '词源引文：cache 原文明写 inundō = in-「in」+ undō「to overflow, wave」，源自 unda「wave」；-ate 来自拉丁完成被动分词 inundātus 的英语动词化——"浪涌入"即"淹没"，本卡拆解与 cache 结构逐项对应。',
      '用法注记：被动结构 be inundated with/by + 名词最常见（inundated with emails / inundated by floodwaters）；主动及物用法 inundate the market 表"大量涌入市场"。C1 定位与其正式书面语色彩一致。',
    ],
    frequencyRank: 12500,
    difficulty: 3,
  },
  {
    surface: 'undulate',
    pos: 'v',
    cefr: 'C1',
    gloss: '起伏，波动；呈波浪形',
    decomposition: [
      {
        form: 'und',
        lemma: 'unda',
        type: 'root',
        lang: 'latin',
        coreImage: '波浪·起伏',
      },
      { form: 'ulate', lemma: '-ulātus / -ulāre（指小动词尾，undula「小波」）', type: 'suffix', lang: 'latin', coreImage: '像小波一样动' },
    ],
    morphemeGloss:
      'und-(波浪) + -ulate(-ulāre 指小动词尾，undula「小波」= und + -ula)：像小波一样起伏 → 起伏、波动；呈波浪形',
    mnemonic:
      '沙丘背风面的细沙被风推着一道道隆起又塌下，整片沙海像慢镜头里的水面——那种连绵的小幅度起伏，正是 und(浪) + ulate(小)：undulate',
    examples: [
      {
        en: 'The long grass began to undulate as a warm breeze rolled across the field.',
        zh: '一阵暖风掠过田野，长长的草叶随之起伏。',
      },
    ],
    collocations: ['undulating hills', 'an undulating voice', 'the road undulates for miles'],
    synonyms: ['ripple', 'wave', 'swell', 'roll'],
    antonyms: ['stay flat', 'lie level'],
    cognates: UND_COGNATES.filter((s) => s !== 'undulate'),
    irregularities: [
      'root-teaching-required：undulate 是 unda「波浪·起伏」根 C1 动词入口——und-(波浪) + -ulate(-ulāre 指小动词尾) 把"起伏、波动"还原成"像小波一样动"，词面 und- 直接可见，学生由此抓住 und- 的波形画面，再进 abound/abundant/inundate/redundant 的"涌漫"义就有同一意象底色。',
      '词源引文：cache 原文 undulātus 源自未见于文献的 *undula「small wave」，undula 是拉丁 unda「wave」的指小形式（cache: diminutive of unda）——故 root form 取 "und"、lemma 回指 "unda"，-ulate 同时承载指小(-ula)与动词化(-te)两重信息。',
      '形近辨析：undulate(起伏) 与 undulant(波状的，如 undulant fever 波浪热) 同出 undula；与 abundant 只差 ab- 前缀，一为"起伏"、一为"丰富"，共享 und- 词干。',
    ],
    frequencyRank: 14000,
    difficulty: 3,
  },
  {
    surface: 'redundant',
    pos: 'adj',
    cefr: 'B2',
    gloss: '多余的，累赘的；（英式）被裁减的',
    decomposition: [
      { form: 'red', lemma: 're-（回·再，拉丁 red-）', type: 'prefix', lang: 'latin', coreImage: '回·再' },
      {
        form: 'und',
        lemma: 'unda',
        type: 'root',
        lang: 'latin',
        coreImage: '波浪·起伏',
      },
      { form: 'ant', lemma: '-āns / -antis（现在分词形容词尾）', type: 'suffix', lang: 'latin', coreImage: '正在回涌的' },
    ],
    morphemeGloss:
      'red-(re-「回·再」，拉丁 red-) + und(波浪涌动) + -ant(-āns 正在…的)：又涌回来、漫过界线的 → 多余的、累赘的；（英式）被裁减的',
    mnemonic:
      '洪峰退去后堤内还积着一层退不掉的水，工人挖渠把它排空——那层"又涌回来、派不上用处"的水，就是 red(回) + und(浪) + ant：redundant',
    examples: [
      {
        en: 'Cut the redundant clauses from the report before sending it to the board.',
        zh: '发给董事会之前，把报告里多余的句子删掉。',
      },
    ],
    collocations: ['redundant information', 'make staff redundant', 'a redundant word'],
    synonyms: ['superfluous', 'unnecessary', 'excessive', 'wordy'],
    antonyms: ['essential', 'necessary', 'indispensable'],
    cognates: UND_COGNATES.filter((s) => s !== 'redundant'),
    irregularities: [
      'root-teaching-required：redundant 是 unda「波浪·起伏」根 B2 形容词入口——red-(回·再) + und(浪) + -ant(正在…的) 把"多余的、累赘的"还原成"又涌回来、漫过界线的那一截"，学生由此理解 redundant 的核心是"多出来、溢出来的"，再进 abundant（漫出来的→丰富的）与 inundate（涌进来→淹没）就共享 und- 的溢漫意象。',
      '词源引文：cache 原文明写 redundō = red-「again, back」+ undō「to surge, flood」，源自 unda「a wave」——"波浪回涌、漫回来"正是"多余"的原始画面，本卡拆解与 cache 结构逐项对应。',
      '多义注记：redundant 在英式英语里还指"被裁减的、下岗的"（The factory made 200 workers redundant = 工厂裁掉了200名员工）；本台账 pos=adj，两义同属"被多出来/被挤掉"的主干，本卡取"多余的、累赘的"主义，裁减义见 collocations。',
    ],
    frequencyRank: 7200,
    difficulty: 2,
  },
];

const UND_CLOZE: DraftCloze[] = [
  {
    wordId: 'abound',
    sentence: 'In spring the hedgerows ____ with nesting birds, and you can hear them all the way from the road.',
  },
  {
    wordId: 'abundant',
    sentence: 'Because the soil is dark and ____ in moisture, the garden rarely needs watering in July.',
  },
  {
    wordId: 'inundate',
    sentence: 'The burst pipe in the garage threatens to ____ the basement before the plumber can get here.',
  },
  {
    wordId: 'undulate',
    sentence: 'From the hilltop we watched the wheat field ____ in long slow waves under the evening wind.',
  },
  {
    wordId: 'redundant',
    sentence: 'The editor asked the writer to delete the ____ phrase "each and every" from the report.',
  },
];

const UND_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'abound',
    translation: '春天里树篱间到处都是筑巢的鸟，从路上就能听见它们的叫声。',
    explanation:
      'the hedgerows ____ with nesting birds 中空位作复数主语 hedgerows 的谓语动词，与 with 搭配构成 abound with（充满…）；ab-(自下而上) + ound(unda 波浪涌动) 即"波浪漫上来、到处都是"，故选 abound；abundant 是形容词、不能作谓语，inundate/undulate/redundant 虽同为 und- 词族，但语义是"淹没/起伏/多余"，与 with birds 的"充满"义不符。',
  },
  {
    wordId: 'abundant',
    translation: '因为土壤黝黑、水分充足，这片花园七月里几乎不用浇水。',
    explanation:
      'the soil is dark and ____ in moisture 中空位在系动词 is 之后、由 and 与 dark 并列作表语，是形容词，描述土壤"水分多"；ab-(自下而上) + und(涌) + -ant(正在…的) 即"正在漫出来的"，abundant in moisture 搭配成立，故选 abundant；abound 是动词、不能作表语，inundate/undulate 是动词，redundant 是"多余的"，与 moisture 搭配后语义不通。',
  },
  {
    wordId: 'inundate',
    translation: '车库里的水管爆了，再不叫水管工来，地下室就要被水淹了。',
    explanation:
      'threatens to ____ the basement before the plumber can get here 中空位在 to 之后带宾语 the basement，要求及物动词原形，语义是"让水涌入地下室"；in-(进入) + und(浪) + -ate(动词尾) 即"让波浪涌入→淹没"，故选 inundate；abound/undulate/redundant 的语义分别是"充满/起伏/多余"，不能与 the basement 构成"水淹"关系，abundant 是形容词，词性不合。',
  },
  {
    wordId: 'undulate',
    translation: '从山顶望去，麦田在傍晚的风中像长长的慢浪一样起伏。',
    explanation:
      'we watched the wheat field ____ in long slow waves 中空位在感知动词 watched 之后、宾语 the wheat field 之后，用不带 to 的不定式（裸不定式）作宾语补足语，描述"麦田如何动"；und-(波浪) + -ulate(-ulāre 指小动词尾) 即"像小波一样起伏"，in long slow waves 直接点出波形，故选 undulate；abound/abundant/inundate/redundant 都不表示"波状起伏"，且 abundant 是形容词，无法作 watched 的宾补动词。',
  },
  {
    wordId: 'redundant',
    translation: '编辑让撰稿人把报告里"每一个和所有"这个累赘说法删掉。',
    explanation:
      'delete the ____ phrase "each and every" from the report 中空位在 the 之后、phrase 之前作前置定语，且 each and every 本身是语义重复的典型例子；red-(回·再) + und(浪) + -ant(正在…的) 即"又涌回来、漫过界线的→多出来的"，故选 redundant；abound/abundant 的语义是"充满/丰富"，不能形容"重复多余"，inundate/undulate 是动词，词性不合定语位。',
  },
];

const UND_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '漫出来·充满',
      gloss: 'ab + undō：波浪从低处涌上来 → 富有·充满',
      hook: '暴雨后漫过芦苇根的河滩',
      words: ['abound'],
    },
    {
      sense: '漫出来的·丰富的',
      gloss: 'abundāns：正在涌上来的 → 丰富的',
      hook: '收摊前堆得冒尖的车厘子筐',
      words: ['abundant'],
    },
    {
      sense: '浪涌入·淹没',
      gloss: 'in + undō：让波浪进入 → 淹没·应接不暇',
      hook: '台风夜漫过堤坝的河水',
      words: ['inundate'],
    },
    {
      sense: '小波起伏',
      gloss: 'undula：unda 的指小 → 起伏·波动',
      hook: '风推着细沙一道道隆起又塌下的沙丘',
      words: ['undulate'],
    },
    {
      sense: '回涌·多余',
      gloss: 'red + undō：又涌回来、漫过界线 → 多余的',
      hook: '洪峰退去后退不掉的那层积水',
      words: ['redundant'],
    },
  ],
  memoryHook:
    'unda「波浪·起伏」：同一个 und-，方向不同词义不同——从下往上涌是 abound(充满)、正在涌的是 abundant(丰富的)、涌进来是 inundate(淹没)、小波轻轻动是 undulate(起伏)、又涌回来是 redundant(多余)。记 und，就记"涌"这一个动作。',
  analogies: [
    'abound 与 abundant 是同一画面的动词与形容词：波浪正在漫出来(动词 abound)，那片漫出来的水就是"丰富的"(形容词 abundant)。',
    'inundate 与 undulate 都带着 und- 的波形：一个是大浪打进来的"淹没"，一个是小波轻轻动的"起伏"，in- 与 -ul- 决定浪的方向与大小。',
    'redundant 与 abundant 只差一个 red-/ab-：red-(回) 让波浪退而复涌→"多出来的"，ab-(从) 让波浪涌上来→"丰富的"，前缀把"多"分成了贬义与褒义。',
  ],
};

// ─────────────────────────── sparg（Latin spargo 撒播·飞溅） ───────────────────────────

const SPARG_COGNATES = ['sparge', 'sparse', 'dispersion', 'disperse', 'intersperse'] as const;

const SPARG_WORDS: DraftWord[] = [
  {
    surface: 'sparge',
    pos: 'v',
    cefr: 'C2',
    gloss: '喷淋，撒布（技术词）',
    decomposition: [
      {
        form: 'sparg',
        lemma: 'spargo',
        type: 'root',
        lang: 'latin',
        coreImage: '撒播·飞溅',
      },
      { form: 'e', lemma: '-ō / -ere（拉丁动词尾，英语 -e 为音译）', type: 'suffix', lang: 'latin', coreImage: '撒这个动作' },
    ],
    morphemeGloss:
      'sparg-(spargo「撒·飞溅」) + -e(拉丁动词尾 -ō/-ere 的英语音译)：把液体撒出去 → 喷淋、撒布（酿造·化工术语）',
    mnemonic:
      '啤酒厂的发酵罐顶部装着一排细喷头，酵母液被均匀地淋在麦芽床上——这个"把液体撒开"的动作，正是 sparg(撒) + e：sparge',
    examples: [
      {
        en: 'The brewer sparges the grain bed slowly so the hot water extracts every last bit of sugar.',
        zh: '酿酒师缓慢地喷淋谷物层，让热水萃取出最后一点糖分。',
      },
    ],
    collocations: ['sparge the wort', 'sparge the column', 'sparge with hot water'],
    synonyms: ['sprinkle', 'spray', 'scatter'],
    antonyms: ['soak', 'collect'],
    cognates: SPARG_COGNATES.filter((s) => s !== 'sparge'),
    irregularities: [
      '术语边界：sparge 是酿造·化工技术术语（喷淋萃取：热水喷洒谷物层以溶出糖分），日常语料罕见；本台账 pos=v、cefr=C2 与词频现实一致，作 C2 术语卡处理，不进入基础词表教学；frequencyRank 为词频常识估计、无权威源。',
      '词源引文：cache 原文明写 sparge 借自中古法语 espargier，源自拉丁 spargō（cache 原文：whence English sparse），再上溯原始印欧语 *(s)pregʰ-「to scatter, to jerk（撒·猛甩）」——sparg- 段直接对应冻结 originForm "spargo"，root 归属有据。',
      '池注记：sparg 机械池仅 sparge/spargefaction 2 词（台账 FALLBACK_ROOTS 已登记：两者均为技术·罕用词），本词为池内唯一可用 harvest 词，其余 4 词 sparse/disperse/intersperse/dispersion 全部 claude-fallback。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'sparse',
    pos: 'adj',
    cefr: 'C1',
    gloss: '稀疏的，零散的；稀少的',
    decomposition: [
      {
        form: 'spars',
        lemma: 'spargo',
        type: 'root',
        lang: 'latin',
        coreImage: '撒播·飞溅',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-us（完成被动分词尾，sparsus 经古法语）', type: 'suffix', lang: 'latin', coreImage: '被撒开的' },
    ],
    morphemeGloss:
      'spars-(spargō 的完成被动分词 sparsus「被撒开的」，-t- 在 s 前脱落) + -e(-us 分词词尾经古法语)：被撒得到处都是、不再聚拢的 → 稀疏的、零散的、稀少的',
    mnemonic:
      '冬天的落叶林里，几片残叶挂在高枝上，林地的影子一块块透下来——那种"被风撒开、东一点西一点"的稀疏感，就是 spars(撒开) + e：sparse',
    examples: [
      {
        en: 'Villages are sparse along this stretch of the coast, with long empty gaps between them.',
        zh: '这段海岸线上村落稀疏，彼此之间隔着大片空旷地带。',
      },
    ],
    collocations: ['sparse population', 'sparse vegetation', 'a sparse beard'],
    synonyms: ['scattered', 'thin', 'few and far between', 'scanty'],
    antonyms: ['dense', 'thick', 'abundant'],
    cognates: SPARG_COGNATES.filter((s) => s !== 'sparse'),
    irregularities: [
      'root-teaching-required：sparse 是 spargo「撒播·飞溅」根 C1 形容词入口——spars-(spargō 的分词 sparsus「被撒开的」) + -e(-us 尾) 把"稀疏的、稀少的"还原成"被撒得到处都是、不再聚拢的"，学生由此抓住 sparg-/spars- 的撒播意象，再进 disperse(撒开→驱散)/dispersion(散布)/intersperse(撒在其间)/sparge(撒→喷淋) 就有共同抓手。',
      '词源引文：cache 原文 sparse 借自拉丁 sparsus（bor. la:sparsus）；sparge 条目明写 spargō「whence English sparse」——sparsus 即 spargō 的完成被动分词「scattered」，-t- 在 -s- 前脱落故词面 spars-，lemma 回指冻结 "spargo"。',
      '形近辨析：sparse(稀疏的) 与 spasm(痉挛)、spade(铲子) 形近而不同源；与 disperse 共享 spars-/spers- 词干，教学时以"撒开→不再密集"串联。',
    ],
    frequencyRank: 9800,
    difficulty: 3,
  },
  {
    surface: 'dispersion',
    pos: 'n',
    cefr: 'C1',
    gloss: '分散，散布；色散（物理）',
    decomposition: [
      { form: 'dis', lemma: 'dis-（分开·散开）', type: 'prefix', lang: 'latin', coreImage: '分开·散开' },
      {
        form: 'pers',
        lemma: 'spargo',
        type: 'root',
        lang: 'latin',
        coreImage: '撒播·飞溅',
        stemVariant: 'participle',
      },
      { form: 'ion', lemma: '-iō（行为·名词尾）', type: 'suffix', lang: 'latin', coreImage: '撒开这件事' },
    ],
    morphemeGloss:
      'dis-(分开·散开) + pers(spargō「撒」的分词词干 spers-，与 dis- 合并后双 s 简化为 -pers-) + -ion(-iō 行为名词尾)：撒开成一片 → 分散、散布；（物理）色散',
    mnemonic:
      '一束白光穿过三棱镜被拆成七色，物理老师在黑板上写下 dispersion——光被"撒开"成不同方向，正是 dis(散) + pers(撒) + ion(行为)',
    examples: [
      {
        en: 'The dispersion of seeds by wind explains why the plant appears on distant islands.',
        zh: '风对种子的散布解释了这种植物为何会出现在遥远的海岛上。',
      },
    ],
    collocations: ['the dispersion of light', 'population dispersion', 'a wide dispersion of prices'],
    synonyms: ['scattering', 'distribution', 'spread'],
    antonyms: ['concentration', 'aggregation'],
    cognates: SPARG_COGNATES.filter((s) => s !== 'dispersion'),
    irregularities: [
      'root-teaching-required：dispersion 是 spargo「撒播·飞溅」根 C1 名词入口——dis-(散开) + pers(spargō 的分词词干) + -ion(-iō 行为名词尾) 把"分散、散布"还原成"撒开成一片这件事"，与动词 disperse 直接配对（cache 原文：suffix en disperse -ion），学生由此抓住动词 → 名词的 -ion 规律与 sparg- 撒播主线。',
      '词源引文：cache 原文 dispersion < 古法语 dispersion < 拉丁 dispersiō（der en fro dispersion → der en la dispersiō）；拉丁 dispersiō = dis-「apart」+ spersiō（spargō 的分词词干 spers-），故 root 归 spargo 一支，lemma 回指冻结 "spargo"。',
      '词干注记：拉丁 dis- + spersus 经双 s 简化为 dispers-（见 disperse 条：dis-「apart」+ spargō「to scatter」），故英语词面 root 段为 "pers"（= spers- 去词首 s），拆解按词面顺序 dis·per·sion 全覆盖；stemVariant 取 "participle" 标明其为分词词干。',
      '学科注记：dispersion 在物理语境指"色散"（light dispersion：白光分解为光谱），在统计语境指"离散度"（a wide dispersion of prices），均承"撒开成一片"的核心意象。',
    ],
    frequencyRank: 15500,
    difficulty: 3,
  },
  {
    surface: 'disperse',
    pos: 'v',
    cefr: 'B1',
    gloss: '分散，散开；驱散',
    decomposition: [
      { form: 'dis', lemma: 'dis-（分开·散开）', type: 'prefix', lang: 'latin', coreImage: '分开·散开' },
      {
        form: 'pers',
        lemma: 'spargo',
        type: 'root',
        lang: 'latin',
        coreImage: '撒播·飞溅',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-us（完成被动分词尾，dispersus 经古法语）', type: 'suffix', lang: 'latin', coreImage: '被撒开的' },
    ],
    morphemeGloss:
      'dis-(分开·散开) + pers(spargō「撒」的分词词干 spers-，与 dis- 合并后双 s 简化) + -e(-us 过去分词尾)：撒向四面八方 → 分散、散开；驱散',
    mnemonic:
      '警察用扩音器喊话，围观人群几秒钟内朝四条巷子散去——把挤成一团的人"撒开"，正是 dis(散) + pers(撒) + e：disperse',
    examples: [
      {
        en: 'The crowd began to disperse quietly as soon as the rain started falling.',
        zh: '雨一开始下，人群便安静地四散开去。',
      },
    ],
    collocations: ['disperse the crowd', 'seeds dispersed by birds', 'light disperses into colors'],
    synonyms: ['scatter', 'spread', 'dissipate', 'disseminate'],
    antonyms: ['gather', 'assemble', 'concentrate'],
    cognates: SPARG_COGNATES.filter((s) => s !== 'disperse'),
    irregularities: [
      'root-teaching-required：disperse 是 spargo「撒播·飞溅」根 B1 动词入口——dis-(散开) + pers(spargō 的分词词干) + -e(-us 分词尾) 把"分散、散开、驱散"还原成"撒向四面八方"，与 sparse（被撒开的→稀疏的）共用 spars-/spers- 词干，学生由此抓住"撒"这一动作，再进 dispersion/intersperse/sparge 就有共同抓手。',
      '词源引文：cache 原文明写 disperse 借自中古法语 disperser，源自拉丁 dispersus（dispergō「to scatter abroad, disperse」的过去分词），并直接点明结构 dis-「apart」+ spargō「to scatter」、see sparse——sparg- 归属由 cache 逐字证实。',
      '词干注记：dis- + spersus 的双 s 简化为 dispers-，故词面 root 段取 "pers"（= spers- 去词首 s），lemma 回指冻结 "spargo"；与 dispersion 共享同一词干段，两词在词源上即为动词与派生名词。',
    ],
    frequencyRank: 5900,
    difficulty: 1,
  },
  {
    surface: 'intersperse',
    pos: 'v',
    cefr: 'C1',
    gloss: '散布，点缀；（在…之间）穿插',
    decomposition: [
      { form: 'inter', lemma: 'inter-（在…之间）', type: 'prefix', lang: 'latin', coreImage: '在…之间' },
      {
        form: 'spers',
        lemma: 'spargo',
        type: 'root',
        lang: 'latin',
        coreImage: '撒播·飞溅',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-us（完成被动分词尾，interspersus 经古法语）', type: 'suffix', lang: 'latin', coreImage: '被撒在其间' },
    ],
    morphemeGloss:
      'inter-(在…之间) + spers(spargō「撒」的分词词干 spers-) + -e(-us 过去分词尾)：撒在其间 → 散布、点缀；（在内容之间）穿插',
    mnemonic:
      '园丁在草坪上每隔几步补种一丛三色堇，绿底上星星点点多了几抹颜色——把东西"撒在间隔里"，正是 inter(之间) + spers(撒) + e：intersperse',
    examples: [
      {
        en: 'The speaker interspersed serious policy points with stories from her own childhood.',
        zh: '演讲者在严肃的政策要点之间穿插了自己童年的故事。',
      },
    ],
    collocations: ['interspersed with photographs', 'intersperse the lecture with jokes', 'trees interspersed among the rocks'],
    synonyms: ['scatter among', 'interleave', 'interject', 'dot'],
    antonyms: ['cluster together'],
    cognates: SPARG_COGNATES.filter((s) => s !== 'intersperse'),
    irregularities: [
      'root-teaching-required：intersperse 是 spargo「撒播·飞溅」根 C1 动词入口——inter-(在…之间) + spers(spargō 的分词词干) + -e(-us 分词尾) 把"散布、点缀、穿插"还原成"撒在其间"，与 disperse（向四周撒开）以 inter-/dis- 区分撒的方向，学生由此理解前缀决定"往哪撒"，sparg- 家族的方向感一目了然。',
      '词源引文：cache 原文 intersperse 源自拉丁 interspergō/interspersus（der en la interspergō interspersus）——interspergō = inter- + spargō，完成分词 interspersus 的词干 interspers- 进入英语；词面 "spers" 段（interspers- 中的 spers-）即冻结 "spargo" 的分词词干，故 root form 取 "spers"、lemma 回指 "spargo"。',
      '用法注记：及物主动用法 intersperse A with B；过去分词常作后置定语（photos interspersed with captions / a road interspersed with puddles）。本台账 pos=v、cefr=C1，与其正式书面语色彩一致。',
    ],
    frequencyRank: 16000,
    difficulty: 3,
  },
];

const SPARG_CLOZE: DraftCloze[] = [
  {
    wordId: 'sparge',
    sentence: 'To speed up the extraction, the brewer decided to ____ the grain bed with hot water at sixty degrees.',
  },
  {
    wordId: 'sparse',
    sentence: 'Beyond the last village the road crosses ____ moorland where you can drive for an hour without seeing a single house.',
  },
  {
    wordId: 'dispersion',
    sentence: 'The glass prism splits white light into a band of colors, a phenomenon physicists call ____.',
  },
  {
    wordId: 'disperse',
    sentence: 'When the fire alarm sounded, the guards worked quickly to ____ the crowd blocking the emergency exits.',
  },
  {
    wordId: 'intersperse',
    sentence: 'In every episode the history podcasters ____ the dry policy debate with letters that soldiers sent home.',
  },
];

const SPARG_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'sparge',
    translation: '为了加快萃取，酿酒师决定用六十度的热水喷淋谷物层。',
    explanation:
      'decided to ____ the grain bed with hot water 中空位在 to 之后带宾语 the grain bed、由 with hot water 说明方式，要求及物动词原形；sparg-(spargo 撒·飞溅) + -e(动词尾) 即"把液体撒出去"，且 brewer、grain bed、extraction 构成酿造术语场，故选 sparge；sparse 是形容词、dispersion 是名词，词性不合，disperse/intersperse 虽为动词，但语义是"驱散/穿插"，不能与 grain bed、hot water 构成喷淋画面。',
  },
  {
    wordId: 'sparse',
    translation: '过了最后一个村子，公路穿过一片稀疏的荒原，开上一小时也见不到一户人家。',
    explanation:
      'the road crosses ____ moorland where you can drive for an hour without seeing a single house 中空位在名词 moorland 之前作前置定语，后文"一小时不见人家"直接点明"分布稀少"；spars-(spargō 的分词 sparsus 被撒开的) + -e(-us 尾) 即"被撒得到处都是、不密集的"，故选 sparse；dispersion/disperse/intersperse 是名词或动词、词性不合，sparge 是"喷淋"动词，不能修饰 moorland。',
  },
  {
    wordId: 'dispersion',
    translation: '玻璃棱镜把白光分成一条彩带，物理学家把这种现象称为色散。',
    explanation:
      'a phenomenon physicists call ____ 中空位在 call 之后作宾语补足语（名词），指代前文"白光分成彩带"这一现象；dis-(散开) + pers(spargō 的分词词干) + -ion(-iō 行为名词尾) 即"撒开成一片"，light dispersion 是物理固定术语，故选 dispersion；disperse/intersperse/sparge 都是动词、词性不合，sparse 是形容词，不能作 call 的宾语。',
  },
  {
    wordId: 'disperse',
    translation: '火警响起时，保安迅速行动，把堵住紧急出口的人群疏散开。',
    explanation:
      'the guards worked quickly to ____ the crowd blocking the emergency exits 中空位在 to 之后带宾语 the crowd，要求及物动词原形，语义是"把聚集的人群撒开"；dis-(散开) + pers(spargō 的分词词干) + -e(-us 分词尾) 即"撒向四面八方"，disperse the crowd 是消防语境固定搭配，故选 disperse；intersperse 要与 with 搭配表"穿插"，此处无此结构，sparse 是形容词、dispersion 是名词，词性不合，sparge 是"喷淋"，宾语不能是人群。',
  },
  {
    wordId: 'intersperse',
    translation: '在每一期节目里，历史类播客主持人都会在枯燥的政策辩论之间穿插士兵从前线寄回家的书信。',
    explanation:
      'In every episode the history podcasters ____ the dry policy debate with letters 中空位作复数主语 podcasters 的谓语动词，与 with 搭配构成 intersperse A with B（在 A 中穿插 B），every episode 说明这是每期都做的固定编排；inter-(之间) + spers(spargō 的分词词干) + -e(-us 分词尾) 即"撒在其间"，故选 intersperse；disperse 是"向四周驱散"、不接 with 结构，sparse 是形容词、dispersion 是名词，词性不合，sparge 是"喷淋"，不能与 debate、letters 搭配。',
  },
];

const SPARG_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '喷淋·撒布',
      gloss: 'spargō：把液体撒出去（酿造·化工技术语）',
      hook: '发酵罐顶部细喷头淋在麦芽床上',
      words: ['sparge'],
    },
    {
      sense: '被撒开的·稀疏',
      gloss: 'sparsus：spargō 的分词，撒开后不再密集',
      hook: '落叶林里东一片西一片的残叶',
      words: ['sparse'],
    },
    {
      sense: '撒开成一片',
      gloss: 'dispergere：dis- 向四周撒开 → 分散·驱散·色散',
      hook: '警笛一响人群朝四条巷子散去',
      words: ['disperse', 'dispersion'],
    },
    {
      sense: '撒在其间',
      gloss: 'interspergere：inter- 撒在间隔里 → 点缀·穿插',
      hook: '草坪上每隔几步补种的一丛三色堇',
      words: ['intersperse'],
    },
  ],
  memoryHook:
    'spargo「撒播·飞溅」：sparg- 一撒，方向决定词义——技术语里直接撒液体是 sparge，被撒开不再密集是 sparse，向四周撒是 disperse(动)/dispersion(名)，撒在间隔里是 intersperse。机械池仅 sparge 1 词，其余 4 词为 claude-fallback（台账 FALLBACK_ROOTS 已登记）。',
  analogies: [
    'disperse 与 intersperse 是撒的两种方向：dis-(散开) 把东西撒向四面八方，inter-(之间) 把东西撒进空隙里——同一把种子，一个往空地撒、一个往苗间撒。',
    'sparse 与 disperse 共享 spars-/spers- 词干：被撒开(sparse)是状态，撒开它(disperse)是动作，-ate 式的分词动词化把状态推回动作。',
    'dispersion 与 disperse 是同一撒播的名词与动词：dispers- + -ion 把"撒开"变成"撒开这件事"，这类行为名词尾与 migr 根的 -ation 是同一个拉丁造词套路（不同根、不同源，仅构词法类比）。',
  ],
};

// ─────────────────────────── volv（Latin volvo / volutus 滚动·旋绕） ───────────────────────────

const VOLV_COGNATES = ['evolve', 'involve', 'revolve', 'devolve', 'volvulus'] as const;

const VOLV_WORDS: DraftWord[] = [
  {
    surface: 'evolve',
    pos: 'v',
    cefr: 'B1',
    gloss: '进化，演化；逐步发展',
    decomposition: [
      { form: 'e', lemma: 'ē-（ex-「向外」的短形式）', type: 'prefix', lang: 'latin', coreImage: '向外·展开' },
      {
        form: 'volv',
        lemma: 'volvo / volutus',
        type: 'root',
        lang: 'latin',
        coreImage: '滚动·旋绕',
      },
      { form: 'e', lemma: '-ō / -ere（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '滚开这个动作' },
    ],
    morphemeGloss:
      'e-(ē-「向外」，ex- 的短形式) + volv-(滚动·卷) + -e(动词尾，拉丁 ēvolvō)：向外展开、把卷着的东西滚开 → 进化，演化；逐步发展',
    mnemonic:
      '胶卷从暗盒里被一点点抽出来，画面一格格展开——达尔文说物种也是这样"滚开"的：e(出) + volv(卷)，evolve 就是"卷着的东西向外展开"',
    examples: [
      {
        en: 'The company evolved from a two-person garage startup into a global brand.',
        zh: '这家公司从一个两人的车库创业项目逐步发展成全球品牌。',
      },
    ],
    collocations: ['evolve over time', 'evolve into something', 'species that evolved slowly'],
    synonyms: ['develop', 'unfold', 'progress', 'gradually change'],
    antonyms: ['remain unchanged', 'stagnate'],
    cognates: VOLV_COGNATES.filter((s) => s !== 'evolve'),
    irregularities: [
      'root-teaching-required：evolve 是 volvo/volutus「滚动·旋绕」根 B1 动词入口——e-(向外) + volv(卷) + -e(动词尾) 把"进化、演化"还原成"卷着的东西向外展开"，学生由此抓住 volv- 的卷动展开意象，再进 involve(卷入)/revolve(回旋)/devolve(下卷·移交)/volvulus(卷曲·肠扭转) 就有共同抓手。',
      '词源引文：cache 原文明写 evolve 借自拉丁 ēvolvō「unroll, unfold（解开·摊开）」，结构 ē-「out of」（ex- 的短形式）+ volvō「roll」——"滚开、展开"是进化的原始画面，生物学与思想史语境的 evolution 均承此意。',
      '形近辨析：evolve(进化，volv- 词族) 与 involve/revolve/devolve 仅差首字母前缀；与 solve(解决，solvere 词族) 形近而不同源，教学勿混。',
    ],
    frequencyRank: 3800,
    difficulty: 1,
  },
  {
    surface: 'involve',
    pos: 'v',
    cefr: 'B1',
    gloss: '涉及，包含；使卷入',
    decomposition: [
      { form: 'in', lemma: 'in-（向内·进入）', type: 'prefix', lang: 'latin', coreImage: '向内·进入' },
      {
        form: 'volv',
        lemma: 'volvo / volutus',
        type: 'root',
        lang: 'latin',
        coreImage: '滚动·旋绕',
      },
      { form: 'e', lemma: '-ō / -ere（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '滚进来这个动作' },
    ],
    morphemeGloss:
      'in-(向内·进入) + volv-(滚动·卷) + -e(动词尾，拉丁 involvere)：滚进…里面去 → 涉及、包含；使卷入、牵连',
    mnemonic:
      '排练厅的钢丝绳松了一头，整捆绳子顺着台阶一路滚下来缠住三个人的脚踝——被绳"卷进去"，就是 in(进) + volv(卷) + e：involve',
    examples: [
      {
        en: 'The repair will involve moving the fridge and pulling up part of the floor.',
        zh: '这次维修要挪开冰箱，还得撬起一部分地板。',
      },
    ],
    collocations: ['involve a lot of paperwork', 'involved in a project', 'a task that involves travel'],
    synonyms: ['entail', 'include', 'require', 'implicate'],
    antonyms: ['exclude'],
    cognates: VOLV_COGNATES.filter((s) => s !== 'involve'),
    irregularities: [
      'root-teaching-required：involve 是 volvo/volutus「滚动·旋绕」根 B1 动词入口——in-(进入) + volv(卷) + -e(动词尾) 把"涉及、包含、使卷入"还原成"滚进…里面去"，学生由此抓住 in- + volv- 的卷进来画面，再理解 involved in（卷在其中→参与其中）的常用搭配就有词源支撑，与 evolve/revolve/devolve 同出 volv- 一支。',
      '词源引文：cache 原文明写 involve < 拉丁 involvō「to roll to or upon something; to coil or curl up; to cover; to envelop, wrap up（卷在…之上·盘卷·包卷·裹住）」，结构 in-「in, inside, within」+ volvō「to roll; to tumble」，上溯原始印欧语 *welH-——"卷进来"即"涉及、包含"。',
      '用法注记：involve doing something（The repair involves moving the fridge）或 be/get involved in something（involved in a project）；involve 不接不定式。本台账 pos=v、cefr=B1，与高频通用动词定位一致。',
    ],
    frequencyRank: 2400,
    difficulty: 1,
  },
  {
    surface: 'revolve',
    pos: 'v',
    cefr: 'B1',
    gloss: '旋转，环绕；以…为中心',
    decomposition: [
      { form: 're', lemma: 're-（回·反复）', type: 'prefix', lang: 'latin', coreImage: '回·反复' },
      {
        form: 'volv',
        lemma: 'volvo / volutus',
        type: 'root',
        lang: 'latin',
        coreImage: '滚动·旋绕',
      },
      { form: 'e', lemma: '-ō / -ere（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '滚转这个动作' },
    ],
    morphemeGloss:
      're-(回·反复) + volv-(滚动) + -e(动词尾，拉丁 revolvere)：一圈圈滚回来 → 旋转，环绕；以…为中心转',
    mnemonic:
      '旧唱片在唱盘上一圈圈转回原点，唱针却始终落在同一道纹里——"滚回去、再滚回来"，正是 re(回) + volv(卷) + e：revolve',
    examples: [
      {
        en: 'The small moon revolves around the planet once every thirty hours.',
        zh: '这颗小卫星每三十小时绕该行星公转一周。',
      },
    ],
    collocations: ['revolve around the sun', 'a revolving door', 'their conversation revolved around money'],
    synonyms: ['rotate', 'orbit', 'turn', 'spin'],
    antonyms: ['stand still', 'remain fixed'],
    cognates: VOLV_COGNATES.filter((s) => s !== 'revolve'),
    irregularities: [
      'root-teaching-required：revolve 是 volvo/volutus「滚动·旋绕」根 B1 动词入口——re-(回·反复) + volv(卷) + -e(动词尾) 把"旋转、环绕"还原成"一圈圈滚回来"，学生由此抓住 re- + volv- 的反复滚转画面，再进 evolve(向外展开)/involve(卷入)/devolve(下卷)/volvulus(卷曲) 就有共同抓手；e-/in-/re-/de- 四个前缀正好构成 volv- 家族的方向图谱。',
      '词源引文：cache 原文 revolve < 中古英语 revolven < 古法语 revolver < 拉丁 revolvere「turn over, roll back, reflect upon（翻转·滚回·反复思量）」，结构 re-「back」+ volvō「roll」，并注明 see voluble, volve——"滚回来→绕圈转→反思"是同一意象的三层引申。',
      '多义注记：revolve 由"绕转"引申为"以…为主题/中心"（The debate revolved around funding）；本台账 pos=v，两义同属动词主干，本卡取"旋转、环绕"主义，比喻义见 collocations。',
    ],
    frequencyRank: 4600,
    difficulty: 1,
  },
  {
    surface: 'devolve',
    pos: 'v',
    cefr: 'C1',
    gloss: '移交，下放（权力·职责）；退化，沦为',
    decomposition: [
      { form: 'de', lemma: 'de-（向下·离开）', type: 'prefix', lang: 'latin', coreImage: '向下·离开' },
      {
        form: 'volv',
        lemma: 'volvo / volutus',
        type: 'root',
        lang: 'latin',
        coreImage: '滚动·旋绕',
      },
      { form: 'e', lemma: '-ō / -ere（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '滚落这个动作' },
    ],
    morphemeGloss:
      'de-(向下·离开) + volv-(滚动) + -e(动词尾，拉丁 dēvolvō)：向下滚落、脱手而去 → 把权力职责移交、下放；（局面）滑向更糟境地 → 退化，沦为',
    mnemonic:
      '装着档案的纸箱从高层办公室一路滚下楼梯，最后停在楼下传达室门口——"往下滚、交出去"，正是 de(下) + volv(滚) + e：devolve',
    examples: [
      {
        en: 'The council voted to devolve planning decisions to each of the district committees.',
        zh: '市议会投票决定把规划决策权下放给各区委员会。',
      },
    ],
    collocations: ['devolve power to local councils', 'devolve into an argument', 'authority devolved on the manager'],
    synonyms: ['delegate', 'transfer', 'hand over', 'pass down'],
    antonyms: ['centralize', 'retain'],
    cognates: VOLV_COGNATES.filter((s) => s !== 'devolve'),
    irregularities: [
      'root-teaching-required：devolve 是 volvo/volutus「滚动·旋绕」根 C1 动词入口——de-(向下) + volv(滚) + -e(动词尾) 把"移交、下放"还原成"向下滚落、脱手而去"，与 e-/in-/re- 三个前缀并列，学生由此看到 volv- 家族"方向前缀决定词义"的规律：向外滚→进化，滚进来→涉及，滚回去→旋转，向下滚→下放。',
      '词源引文：cache 原文 devolve 借自拉丁 dēvolvō「roll or tumble off or down（滚落·滚下）」（etymon bor la:dēvolvō，t:roll or tumble off or down）——"向下滚落"即"权力向下交出"；行政与法律语境的 devolve on/upon/to somebody 表"职责落在/交给某人身上"，由"滚到某人脚下"而来。',
      '多义注记：devolve 另有"退化、沦为"义（The meeting devolved into a shouting match = 会议最后沦为一场争吵），指局面向更差方向"滚下去"；本台账 pos=v，两义同属"向下滚"的动词主干，本卡取"移交、下放"主义，退化义见 collocations。C1 定位与其正式书面语色彩一致。',
    ],
    frequencyRank: 13500,
    difficulty: 3,
  },
  {
    surface: 'volvulus',
    pos: 'n',
    cefr: 'C2',
    gloss: '肠扭转（医学术语）',
    decomposition: [
      {
        form: 'volv',
        lemma: 'volvo / volutus',
        type: 'root',
        lang: 'latin',
        coreImage: '滚动·旋绕',
      },
      { form: 'ulus', lemma: '-ulus（指小·性质名词尾）', type: 'suffix', lang: 'latin', coreImage: '会卷起来的一段' },
    ],
    morphemeGloss:
      'volv-(滚动·卷曲，volvo/volutus 的现在词干) + -ulus(拉丁指小·性质名词/形容词尾)：一段会卷起来、扭成团的东西 → 肠扭转（肠管自身打结造成梗阻）',
    mnemonic:
      '花园水管被踩住后继续送水，管身拧成一个死结，水再也过不去——肠道里发生同样的事，就是 volv(卷) + ulus(小东西)：volvulus',
    examples: [
      {
        en: 'The infant was rushed into surgery after scans confirmed a volvulus in the small bowel.',
        zh: '扫描确诊婴儿小肠发生肠扭转后，他被紧急送进手术室。',
      },
    ],
    collocations: ['sigmoid volvulus', 'a volvulus of the bowel', 'suspected volvulus on imaging'],
    synonyms: ['bowel twisting', 'intestinal torsion'],
    antonyms: ['normal intestinal motility'],
    cognates: VOLV_COGNATES.filter((s) => s !== 'volvulus'),
    irregularities: [
      '术语边界：volvulus 是医学 C2 术语——肠扭转，肠管绕自身肠系膜轴旋转导致肠腔梗阻的急腹症（乙状结肠 volvulus 最常见）；日常语料罕见，本台账 pos=n、cefr=C2 与词频现实一致，作 C2 术语卡处理，不进入基础词表教学；frequencyRank 为词频常识估计、无权威源。',
      '词源引文：cache 原文 volvulus 借自（低地）拉丁语 volvulus「tending to roll（倾向于滚动的）」（lbor en la-lat volvulus，t:tending to roll）——volv- 段即冻结 originForm "volvo / volutus" 的现在词干，-ulus 为拉丁指小/性质尾，医学借作"会卷起来的（肠段）"；decomposition root 回指 "volvo / volutus"，不另立词根。',
      '教学注记：volvulus 与同根四动词 evolve/involve/revolve/devolve 共享 volv-，是本根"卷动"意象在临床语境的落点——一根卷曲打结的肠子，和一张卷开的胶卷、一圈转回的唱片、一捆滚下楼梯的档案，是同一个 volv。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
];

const VOLV_CLOZE: DraftCloze[] = [
  {
    wordId: 'evolve',
    sentence: 'The guide explained how the feathers of dinosaurs were able to ____ into the flight feathers of modern birds.',
  },
  {
    wordId: 'involve',
    sentence: 'Repainting the hallway will ____ moving all the furniture into the garage for a week.',
  },
  {
    wordId: 'revolve',
    sentence: 'The whole town festival seems to ____ around one huge outdoor concert this year.',
  },
  {
    wordId: 'devolve',
    sentence: 'The mayor promised to ____ budget decisions to the neighborhood councils by next spring.',
  },
  {
    wordId: 'volvulus',
    sentence: 'The surgeon ordered an immediate scan because the infant’s constant vomiting suggested a possible ____.',
  },
];

const VOLV_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'evolve',
    translation: '讲解员解释了恐龙的羽毛是如何逐渐演变成现代鸟类的飞羽的。',
    explanation:
      'the feathers of dinosaurs were able to ____ into the flight feathers of modern birds 中空位在 were able to 之后作不定式动词，与 into 搭配、主语是"恐龙的羽毛"，语义是"逐步变成"；e-(向外) + volv(卷·展开) + -e(动词尾) 即"卷着的东西向外展开→演化"，故选 evolve；involve/revolve/devolve 的语义分别是"涉及/旋转/移交"，都不能与 into flight feathers 构成"演变成"的关系，volvulus 是名词，词性不合。',
  },
  {
    wordId: 'involve',
    translation: '粉刷门厅要把所有家具挪进车库放上一个星期。',
    explanation:
      'Repainting the hallway will ____ moving all the furniture into the garage 中空位在 will 之后作谓语动词原形，宾语是动名词 moving...，语义是"包含、牵涉"；in-(进入) + volv(卷) + -e(动词尾) 即"滚进…里面去→涉及"，will involve doing 是固定结构，故选 involve；evolve/revolve/devolve 虽为同根动词，但语义"演化/旋转/移交"都不能接 moving... 作宾语，volvulus 是名词，词性不合。',
  },
  {
    wordId: 'revolve',
    translation: '今年的全镇节庆似乎全都围绕着一场大型户外演唱会展开。',
    explanation:
      'The whole town festival seems to ____ around one huge outdoor concert 中空位在 seems to 之后作不定式动词，与 around 搭配，语义是"以…为中心转"；re-(回·反复) + volv(滚) + -e(动词尾) 即"一圈圈滚回来→围绕…转"，revolve around 是固定搭配，故选 revolve；evolve 要与 into 搭配表"演化成"，involve 要带宾语且不与 around 搭配，devolve 要与 to/on 搭配，volvulus 是名词，词性与搭配都不合。',
  },
  {
    wordId: 'devolve',
    translation: '市长承诺明年春天之前把预算决策权下放给各街区委员会。',
    explanation:
      'The mayor promised to ____ budget decisions to the neighborhood councils 中空位在 to 之后带宾语 budget decisions、由 to 引出承接方，要求及物动词原形，语义是"把权力向下交出"；de-(向下) + volv(滚) + -e(动词尾) 即"向下滚落、脱手而去→移交下放"，devolve ... to ... 是固定结构，故选 devolve；evolve 要与 into 搭配，involve/revolve 的语义"涉及/旋转"不能带 budget decisions 作"被交出的对象"，volvulus 是名词，词性不合。',
  },
  {
    wordId: 'volvulus',
    translation: '婴儿持续呕吐，外科医生怀疑可能是肠扭转，立即安排了扫描。',
    explanation:
      'suggested a possible ____ 中空位在 a possible 之后作单数名词，与 vomiting、surgeon、scan 构成临床语境，指一种急腹症；volv-(volvo/volutus 卷曲·滚动) + -ulus(指小·性质名词尾) 即"一段卷起来扭成团的东西"，故选 volvulus（肠扭转）；evolve/involve/revolve/devolve 都是动词、词性不合，且"肠段打结梗阻"正是 volv- 卷曲意象的医学落点。',
  },
];

const VOLV_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '向外卷开',
      gloss: 'ē + volvō：把卷着的东西滚开 → 进化·演化',
      hook: '胶卷从暗盒里被一格格抽出来',
      words: ['evolve'],
    },
    {
      sense: '卷进来',
      gloss: 'in + volvō：滚进…里面 → 涉及·包含·卷入',
      hook: '松脱的绳捆顺着台阶缠住人的脚踝',
      words: ['involve'],
    },
    {
      sense: '滚回去',
      gloss: 're + volvō：一圈圈滚回来 → 旋转·环绕',
      hook: '唱针始终落在同一道纹上的唱片',
      words: ['revolve'],
    },
    {
      sense: '向下滚落',
      gloss: 'dē + volvō：向下滚脱手 → 移交·下放·沦为',
      hook: '装档案的纸箱一路滚到传达室门口',
      words: ['devolve'],
    },
    {
      sense: '卷曲的一段',
      gloss: 'volvulus：tending to roll，会卷起来的 → 肠扭转',
      hook: '被踩住后拧成死结的花园水管',
      words: ['volvulus'],
    },
  ],
  memoryHook:
    'volvo / volutus「滚动·旋绕」：volv- 一卷，方向前缀就是卷的方向——向外卷开是 evolve(进化)，卷进来是 involve(涉及)，卷回去是 revolve(旋转)，向下卷落是 devolve(移交)，卷成一团打结的肠子是 volvulus(肠扭转)。四个动词一幅"卷"的方向图。',
  analogies: [
    'evolve 与 involve 是卷的两个开口：e-(出) 把卷轴向外拉开→"展开、进化"，in-(进) 把东西卷进去→"涉及、包住"，一个放卷、一个收卷。',
    'revolve 与 devolve 都是卷的方向：re-(回) 是绕回来转圈，de-(下) 是往下滚落——同样是"滚"，re- 画圆、de- 走下坡。',
    'volvulus 与 evolve 共享 volv-：一个是医学语境里"卷成结"的肠子，一个是生物学语境里"卷着展开"的物种，同一个"卷"落在两个学科的最深处。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'migr',
    words: MIGR_WORDS,
    cloze: MIGR_CLOZE,
    clozeNotes: MIGR_CLOZE_NOTES,
    rootMemory: MIGR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1272–1276），无 fallback；migrant 为证据前审换入的池内词（顶替无 English IPA 的 transmigrate），读音+词源审计 PASS；Latin migro「迁徙·漂泊」族，e-/im- 前缀决定迁出/迁入方向；词源引文仅取 cache 原文，IPA 不入草稿；解析/记忆 ai-draft，frequencyRank/difficulty 为词频常识估计。',
    },
  },
  {
    rootId: 'ori',
    words: ORI_WORDS,
    cloze: ORI_CLOZE,
    clozeNotes: ORI_CLOZE_NOTES,
    rootMemory: ORI_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1279–1283），无 fallback、无同形异义分家；Latin orior/ortus「升起·发端」族，时间支 origin/originate 与空间支 orient/disorient 同出 orior，aboriginal 走 ab origine 一支；词源引文仅取 cache 原文；解析/记忆 ai-draft，frequencyRank/difficulty 为词频常识估计。',
    },
  },
  {
    rootId: 'und',
    words: UND_WORDS,
    cloze: UND_CLOZE,
    clozeNotes: UND_CLOZE_NOTES,
    rootMemory: UND_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1286–1290），无 fallback；Latin unda「波浪·起伏」族，ab-/in-/red- 前缀决定浪的方向（漫出/涌入/回涌），undula 指小一支出 undulate；abound 的 root form 取 "ound"（undāre 主题元音 -ā- 经古法语保留为 o），已在 irregularities 注明；词源引文仅取 cache 原文；解析/记忆 ai-draft，frequencyRank/difficulty 为词频常识估计。',
    },
  },
  {
    rootId: 'sparg',
    words: SPARG_WORDS,
    cloze: SPARG_CLOZE,
    clozeNotes: SPARG_CLOZE_NOTES,
    rootMemory: SPARG_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 1 harvest + 4 claude-fallback（台账 lines 1293–1297；sparse/disperse/intersperse/dispersion 依 originForm spargo/sparse「撒播」补，FALLBACK_ROOTS 已登记；dispersion 为证据前审换入、顶替无 English IPA 的 aspersion；读音+英文词源审计 PASS）；sparg- 一撒，方向定词义：技术语撒液体→sparge、被撒开→sparse、向四周撒→disperse/dispersion、撒在其间→intersperse；词源引文仅取 cache 原文；解析/记忆 ai-draft，frequencyRank/difficulty 为词频常识估计。',
    },
  },
  {
    rootId: 'volv',
    words: VOLV_WORDS,
    cloze: VOLV_CLOZE,
    clozeNotes: VOLV_CLOZE_NOTES,
    rootMemory: VOLV_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1300–1304），无 fallback；Latin volvo/volutus「滚动·旋绕」族，e-/in-/re-/de- 四前缀构成卷的方向图谱；volvulus 为医学 C2 术语（肠扭转，词干 volv-），decomposition root 回指冻结 originForm "volvo / volutus"、-ulus 指小尾，不另立词根；词源引文仅取 cache 原文；解析/记忆 ai-draft，frequencyRank/difficulty 为词频常识估计。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-35',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-06',
  note: 'D15 M4 wave-6 组起草：migr/ori/und/sparg/volv；sparg 为 1 harvest + 4 claude-fallback（dispersion 证据前审换入），volvulus 为医学 C2 词。',
};
