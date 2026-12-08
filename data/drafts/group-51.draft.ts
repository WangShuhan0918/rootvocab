import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-9 组草稿 group-51（M4 最后一波）：
 * anth（ἀνθέω / ἄνθος 花朵·绽放）· greg（grex / gregis 畜群·聚集）·
 * pan（pānis 面包·食粮）· lun（lūna 月亮·月光）· magnet（μάγνης 磁石·吸引）。
 *
 * 台账行段：data/candidates/selected.ts 1845–1877；surface / pos / cefr 逐字抄录。
 * 本文件只含语义层；机器字段（ipa / verification / reviewStatus / provenance）不出现。
 * difficulty 只用 1–3；LangFamily 只用 latin / greek / old-english / french / other；
 * draftedAt / draftedBy 为字面常量。
 *
 * 红线自查：
 * - anthocyanin 为已登记 claude-fallback，其余 anth 词全池 harvest；
 *   anthology 的 cache 原文为 “flower-gathering”，λέγω 在此处讲“采集、拾取”。
 * - greg 五词全池 harvest；egregious 按 cache 原文讲 e-「出」+ grex「群」的语义漂移。
 * - pan 严格取 Latin pānis「面包」：companion / company / accompany / pantry / pannier；
 *   希腊 pan-「全」族词（panic / panacea / pandemic 等）不属本根，pandemic 已归 wave-8 的 dem。
 * - lun 五词全池 harvest；lunatic 讲月圆致疯迷信；semilunar 已弃，不回填。
 * - magnet 五词全池 harvest；magnet 讲 Magnesia 磁石产地；electromagnet 已弃，不回填。
 * - cognates 均只取本根其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── anth（ἀνθέω / ἄνθος 花朵·绽放） ───────────────────────────

const ANTH_COGNATES = [
  'anthology',
  'anther',
  'anthesis',
  'chrysanthemum',
  'anthocyanin',
] as const;

const ANTH_WORDS: DraftWord[] = [
  {
    surface: 'anthology',
    pos: 'n',
    cefr: 'B2',
    gloss: '诗文选集；选集',
    decomposition: [
      {
        form: 'antholog',
        lemma: 'ἄνθος',
        type: 'root',
        lang: 'greek',
        coreImage: '花朵·绽放',
      },
      { form: 'y', lemma: '-logia（采集、收集）', type: 'suffix', lang: 'greek', coreImage: '把花朵般的作品采集起来' },
    ],
    morphemeGloss:
      'antholog-(ἄνθος「花」的组合词干) + -y(-logia「采集、收集」)：花朵般作品的采集 → 诗文选集',
    mnemonic:
      '古希腊诗人把佳句像摘花一样收进花冠，后人把这本“花之采集”叫 anthology，而不是把所有文章都叫 anthology',
    examples: [
      {
        en: 'Her anthology includes only poems she considers bright enough to be flowers.',
        zh: '她的诗文选集只收录她认为像花朵一样明亮的诗作。',
      },
    ],
    collocations: ['publish an anthology', 'a poetry anthology', 'the anthology of modern verse'],
    synonyms: ['collection', 'selection'],
    cognates: ANTH_COGNATES.filter((s) => s !== 'anthology'),
    irregularities: [
      'root-teaching-required：anthology 是 ἄνθος「花」根 B2 名词入口——antho-(花) + -logy(此处为“采集”，不是“言说”) 把“选集”还原成“采集花朵般的作品”，学生由此抓住 anth- = 花，并记住 anthology 的古老本义。',
      '词源引文：cache 原文明写 ἀνθολογία = flower-gathering，来自 ἄνθος「flower」+ λέγω「gather, pick up, collect」。',
      '词频注记：frequencyRank 7200 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 7200,
    difficulty: 2,
  },
  {
    surface: 'anther',
    pos: 'n',
    cefr: 'C1',
    gloss: '花药',
    decomposition: [
      {
        form: 'anther',
        lemma: 'ἄνθος',
        type: 'root',
        lang: 'greek',
        coreImage: '花朵·绽放',
      },
      { form: '', lemma: '-（名词词尾）', type: 'suffix', lang: 'greek', coreImage: '承载花粉的花部器官' },
    ],
    morphemeGloss:
      'anther-(ἄνθος「花」的组合词干) + 空位名词词尾：花朵中产生花粉的部分 → 花药',
    mnemonic:
      '在显微镜下剥开一朵花，顶端那对装满黄色花粉的小囊就是 anther，像花心里的两个花粉袋',
    examples: [
      {
        en: 'The diagram labels the pollen-bearing anther at the top of the stamen.',
        zh: '图中标出了雄蕊顶端携带花粉的花药。',
      },
    ],
    collocations: ['pollen in the anther', 'the anther of a lily', 'a mature anther'],
    synonyms: ['pollen-bearing organ'],
    cognates: ANTH_COGNATES.filter((s) => s !== 'anther'),
    irregularities: [
      'root-teaching-required：anther 是 ἄνθος「花」根 C1 名词入口——anther- 直接来自“花的”语义，把“花药”还原成花朵中承载花粉的部分，学生由此看到 anth- 从“花”进入植物学器官。',
      '词源引文：cache 原文明写 anther 来自法语 anthère，再来自希腊语 ἀνθηρός「flowery, blooming」，其核心是 ἄνθος「a flower」。',
      '术语边界：anther 是雄蕊上产生并承载花粉的花药，不要与整个 stamen（雄蕊）混为一谈。',
      '词频注记：frequencyRank 55000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 55000,
    difficulty: 3,
  },
  {
    surface: 'anthesis',
    pos: 'n',
    cefr: 'C1',
    gloss: '开花；开花期',
    decomposition: [
      {
        form: 'anthes',
        lemma: 'ἄνθησις',
        type: 'root',
        lang: 'greek',
        coreImage: '花朵·绽放',
      },
      { form: 'is', lemma: '-is（状态名词尾）', type: 'suffix', lang: 'greek', coreImage: '进入开花状态' },
    ],
    morphemeGloss:
      'anthes-(ἄνθησις「开花」的词干) + -is(状态名词尾)：花朵绽放的过程或时期 → 开花、开花期',
    mnemonic:
      '园艺师每天记录植物：花苞鼓起、花瓣张开的那一天就是 anthesis，好比给花按下了“正式开放”的按钮',
    examples: [
      {
        en: 'The orchids reached anthesis this week, so the greenhouse was finally full of open blooms.',
        zh: '兰花这周进入开花期，温室里终于开满了花朵。',
      },
    ],
    collocations: ['begin anthesis', 'the anthesis of an orchid', 'peak anthesis'],
    synonyms: ['flowering', 'bloom'],
    cognates: ANTH_COGNATES.filter((s) => s !== 'anthesis'),
    irregularities: [
      'root-teaching-required：anthesis 是 ἄνθησις「开花」根 C1 名词入口——anthes-(绽放) + -is(状态) 把“开花期”还原成花朵绽放的状态，学生由此看到 anth- 同时携带“花”和“绽放”两层意思。',
      '词源引文：cache 原文明写 anthesis 来自希腊语 ἄνθησις「flowering」，由 ἀνθέω 派生，其核心是 ἄνθος。',
      '术语边界：anthesis 侧重开花的过程或时期；flower 是普通名词，不能替代植物学上对开花阶段的描述。',
      '词频注记：frequencyRank 72000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 72000,
    difficulty: 3,
  },
  {
    surface: 'chrysanthemum',
    pos: 'n',
    cefr: 'B2',
    gloss: '菊花',
    decomposition: [
      {
        form: 'chrysanthem',
        lemma: 'ἄνθος',
        type: 'root',
        lang: 'greek',
        coreImage: '花朵·绽放',
      },
      { form: 'um', lemma: '-um（植物名词尾）', type: 'suffix', lang: 'latin', coreImage: '一种成株开花的植物' },
    ],
    morphemeGloss:
      'chrysanthem-(χρῡσ-「金」+ ἄνθος「花」的合并词干) + -um(植物名词尾)：金色的花 → 菊花',
    mnemonic:
      '秋日花坛里一簇金色圆球花盛开，名字 chrysanthemum 就是“金花”：chrys- 金，anth- 花',
    examples: [
      {
        en: 'A bright chrysanthemum opened beside the path after the first cold night of autumn.',
        zh: '秋夜第一次降温后，一朵鲜艳的菊花在小径旁开放。',
      },
    ],
    collocations: ['a yellow chrysanthemum', 'chrysanthemum flowers', 'grow chrysanthemums'],
    synonyms: ['mum', 'autumn flower'],
    cognates: ANTH_COGNATES.filter((s) => s !== 'chrysanthemum'),
    irregularities: [
      'root-teaching-required：chrysanthemum 是 ἄνθος「花」根 B2 名词入口——chrys-(金) + anth-(花) + -um(植物名词尾) 把“菊花”还原成“金色的花”，学生由此同时抓住 anth- 与 chrys-，避免把菊花只当一个孤立植物名。',
      '词源引文：cache 原文明写拉丁语 chrȳsanthemum 来自希腊语 χρῡσάνθεμον；-anthem- 中的 anth- 对应花。',
      '词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'anthocyanin',
    pos: 'n',
    cefr: 'C2',
    gloss: '花青素',
    decomposition: [
      {
        form: 'antho',
        lemma: 'ἄνθος',
        type: 'root',
        lang: 'greek',
        coreImage: '花朵·绽放',
      },
      { form: 'cyanin', lemma: 'cyanin（蓝色素）', type: 'suffix', lang: 'greek', coreImage: '使花瓣呈现红蓝色的色素' },
    ],
    morphemeGloss:
      'antho-(ἄνθος「花」) + cyanin(源自“蓝”的色素名)：花朵中的蓝红色色素 → 花青素',
    mnemonic:
      '把紫甘蓝汁滴进醋里变红、滴进小苏打水里变蓝，这种随酸碱变色的天然色素就是 anthocyanin',
    examples: [
      {
        en: 'The changing anthocyanin level gives autumn leaves their red and purple shades.',
        zh: '花青素含量的变化赋予秋叶红紫色调。',
      },
    ],
    collocations: ['red anthocyanin', 'anthocyanin pigments', 'foods rich in anthocyanin'],
    synonyms: ['plant pigment'],
    cognates: ANTH_COGNATES.filter((s) => s !== 'anthocyanin'),
    irregularities: [
      'root-teaching-required：anthocyanin 是 ἄνθος「花」根 C2 名词入口——antho-(花) + cyanin(色素) 把“花青素”还原成花瓣中的蓝红色素，学生由此看到 anth- 也能进入生化名词。',
      '词源引文：cache 原文以附加构词记录 antho- + cyanin；台账将其登记为已审计的 claude-fallback。',
      '术语边界：anthocyanin 是一类天然色素，不是单一颜色名称；花青素在不同酸碱环境下可呈红、紫、蓝。',
      '词频注记：frequencyRank 62000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 62000,
    difficulty: 3,
  },
];

const ANTH_CLOZE: DraftCloze[] = [
  { wordId: 'anthology', sentence: 'The editor selected thirty short stories for the new winter ______.' },
  { wordId: 'anther', sentence: 'Under the lens, the yellow dust on the ______ could be counted one grain at a time.' },
  { wordId: 'anthesis', sentence: 'After weeks of buds, the field finally entered ______ and the rows turned white with blooms.' },
  { wordId: 'chrysanthemum', sentence: 'The florist sold a potted ______ for the entrance of the family memorial.' },
  { wordId: 'anthocyanin', sentence: 'Cold nights increased the red ______ in the leaves before they fell.' },
];

const ANTH_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'anthology',
    translation: '编辑为这本新的冬季选集挑选了三十篇短篇小说。',
    explanation:
      'The editor selected thirty short stories 要求填由多篇作品汇编成的集合名词；antho-(花) + -logy(此处为“采集”) 即“采集花朵般作品”的选集，故选 anthology。anther 与 anthesis 是植物学术语，chrysanthemum 是菊花，anthocyanin 是色素，均不能由 editor 选编成一本书。',
  },
  {
    wordId: 'anther',
    translation: '在镜头下，花药上的黄色粉末可以一粒一粒数出来。',
    explanation:
      'the yellow dust on the ______ 与 under the lens 要求填承载花粉的花朵器官；anth-「花」构成的 anther 指花药，故选 anther。anthology 是作品集合，anthesis 是开花状态，chrysanthemum 是整株花，anthocyanin 是色素，均不会直接附着黄色花粉。',
  },
  {
    wordId: 'anthesis',
    translation: '几周的花苞之后，田野终于进入开花期，整片田垄开满了白花。',
    explanation:
      'After weeks of buds 与 entered ______ 明确表示从花苞阶段进入开放阶段，要求填“开花”状态名词；anthes-(绽放) + -is 即 anthesis，故选 anthesis。anther 是花药器官，anthology 是选集，chrysanthemum 是植物，anthocyanin 是色素，均不能描述整片田野进入的阶段。',
  },
  {
    wordId: 'chrysanthemum',
    translation: '花店为家庭纪念活动的入口卖了一盆菊花。',
    explanation:
      'a potted ______ 与 sold 可整盆摆放的植物名词，语境中的家庭纪念活动也常使用菊花；chrys-(金) + anth-(花) 即菊花，故选 chrysanthemum。anthology 是书籍集合，anther 是器官，anthesis 是开花状态，anthocyanin 是色素，均不能装盆出售。',
  },
  {
    wordId: 'anthocyanin',
    translation: '寒冷的夜晚在落叶前增加了叶片中的红色花青素。',
    explanation:
      'the red ______ in the leaves 与 increased 要求填叶片中可随环境变化的色素；antho-(花) + cyanin(色素) 即花青素，故选 anthocyanin。anthology、anther、anthesis、chrysanthemum 都是可数集合、器官、状态或植物，不能是叶片中的红色物质。',
  },
];

const ANTH_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '采集花冠',
      gloss: 'ἄνθος 花 + λέγω 采集 → 采集花朵般作品的选集',
      hook: '把佳句像摘花一样收进一本花冠般的书',
      words: ['anthology'],
    },
    {
      sense: '花药器官',
      gloss: 'ἄνθος 花 → 花朵中承载花粉的花药',
      hook: '显微镜下花蕊顶端两个装花粉的小囊',
      words: ['anther'],
    },
    {
      sense: '开花阶段',
      gloss: 'ἄνθησις 开花 → 花朵绽放的状态与时期',
      hook: '园艺记录本上圈出花朵正式张开的那一天',
      words: ['anthesis'],
    },
    {
      sense: '金色之花',
      gloss: 'χρῡσ- 金 + ἄνθος 花 → 菊花',
      hook: '秋日里一团金色圆球花',
      words: ['chrysanthemum'],
    },
    {
      sense: '花中色素',
      gloss: 'ἄνθος 花 + cyanin 色素 → 花青素',
      hook: '紫甘蓝汁随酸碱在红蓝之间变色',
      words: ['anthocyanin'],
    },
  ],
  memoryHook:
    'ἄνθος 花·绽放：采花成书是 anthology，装花粉的器官是 anther，花朵开放的状态是 anthesis，金色的花是 chrysanthemum，花瓣里的色素是 anthocyanin——五词都从“花”生长出来。',
  analogies: [
    'anthology 与 chrysanthemum 都保留“花”的清晰意象：一个把诗作比作花，一个把植物命名为金色的花。',
    'anther 与 anthesis 分别是花的“部件”与花的“阶段”：前者装花粉，后者是开放。',
    'anthocyanin 与 anther 都进入微观层面：一个解释花色，一个解释花粉所在器官。',
    'anthology 与 anthesis 的 -logia / -is 后缀不同：前者是采集的动作结果，后者是开花状态。',
  ],
};

// ─────────────────────────── greg（grex / gregis 畜群·聚集） ───────────────────────────

const GREG_COGNATES = [
  'gregarious',
  'aggregate',
  'congregate',
  'segregate',
  'egregious',
] as const;

const GREG_WORDS: DraftWord[] = [
  {
    surface: 'gregarious',
    pos: 'adj',
    cefr: 'B2',
    gloss: '爱社交的；群居的',
    decomposition: [
      {
        form: 'gregari',
        lemma: 'grex / gregis',
        type: 'root',
        lang: 'latin',
        coreImage: '畜群·聚集',
      },
      { form: 'ous', lemma: '-osus（充满…的）', type: 'suffix', lang: 'latin', coreImage: '喜欢进入人群的' },
    ],
    morphemeGloss:
      'gregari-(grex/gregis「畜群、群体」) + -ous(-osus 充满…的、倾向…的)：像喜欢聚群的动物一样 → 爱社交的、群居的',
    mnemonic:
      '午餐时总有人必须拉上一群朋友才安心，像羊群不愿离群——这种“喜聚群”的性格就是 gregarious',
    examples: [
      {
        en: 'The gregarious puppy followed every visitor through the room instead of hiding under a chair.',
        zh: '那只爱社交的小狗跟着每位客人在房间里走，而不是躲在椅子下。',
      },
    ],
    collocations: ['a gregarious person', 'a gregarious puppy', 'gregarious behavior'],
    synonyms: ['sociable', 'outgoing'],
    antonyms: ['solitary', 'shy'],
    cognates: GREG_COGNATES.filter((s) => s !== 'gregarious'),
    irregularities: [
      'root-teaching-required：gregarious 是 grex/gregis「畜群」根 B2 形容词入口——gregari-(群体) + -ous(倾向…) 把“爱社交的”还原成“喜欢进入群体”，学生由此抓住 greg = 群，再进 aggregate / congregate / segregate / egregious 就有共同抓手。',
      '词源引文：cache 原文明写 gregarious 借自拉丁语 gregārius，词根是 grex「flock」，-ious 为形容词尾。',
      '词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'aggregate',
    pos: 'v',
    cefr: 'B2',
    gloss: '聚集；合计',
    decomposition: [
      {
        form: 'aggregat',
        lemma: 'grex / gregis',
        type: 'root',
        lang: 'latin',
        coreImage: '畜群·聚集',
      },
      { form: 'e', lemma: '-（动词词尾）', type: 'suffix', lang: 'latin', coreImage: '把部分赶到同一群中' },
    ],
    morphemeGloss:
      'aggregat-(ad-「向、朝」+ greg-「群体」的合并词干) + -e(动词词尾)：把事物赶向同一个群体 → 聚集、合计',
    mnemonic:
      '做账时把各部门的数字一个个归到同一张表里，像把散羊赶回围栏——把数目“聚到一群”就是 aggregate',
    examples: [
      {
        en: 'The sensor readings aggregate into one hourly average for the air-quality report.',
        zh: '传感器读数汇总成一个每小时平均值，供空气质量报告使用。',
      },
    ],
    collocations: ['aggregate data', 'aggregate the results', 'aggregate into a total'],
    synonyms: ['combine', 'total'],
    cognates: GREG_COGNATES.filter((s) => s !== 'aggregate'),
    irregularities: [
      'root-teaching-required：aggregate 是 grex/gregis「畜群」根 B2 动词入口——ad-(向) + greg-(群体) 把“聚集、合计”还原成把部分赶向同一群体，学生由此抓住 greg = 群，并理解“把数字合起来”的构词。',
      '词源引文：cache 原文明写 aggregate 来自拉丁语 aggregāre，由 ad-「toward」+ gregō「flock or group」，greg- 来自 grex「flock」。',
      '词频注记：frequencyRank 8200 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 8200,
    difficulty: 2,
  },
  {
    surface: 'congregate',
    pos: 'v',
    cefr: 'B2',
    gloss: '聚集；集合',
    decomposition: [
      {
        form: 'congregat',
        lemma: 'grex / gregis',
        type: 'root',
        lang: 'latin',
        coreImage: '畜群·聚集',
      },
      { form: 'e', lemma: '-（动词词尾）', type: 'suffix', lang: 'latin', coreImage: '共同进入同一群中' },
    ],
    morphemeGloss:
      'congregat-(con-「共同、一起」+ greg-「群体」的合并词干) + -e(动词词尾)：聚成一群 → 集合、聚集',
    mnemonic:
      '下课铃响后，志愿者在广场上成群站好，像被牧羊人赶到一起——大家“共成一群”就是 congregate',
    examples: [
      {
        en: 'Fans congregate outside the stadium hours before the final whistle.',
        zh: '比赛终场哨响前几小时，球迷们就聚集在体育场外。',
      },
    ],
    collocations: ['congregate in the square', 'a crowd congregate', 'congregate for a meeting'],
    synonyms: ['gather', 'assemble'],
    antonyms: ['disperse', 'scatter'],
    cognates: GREG_COGNATES.filter((s) => s !== 'congregate'),
    irregularities: [
      'root-teaching-required：congregate 是 grex/gregis「畜群」根 B2 动词入口——con-(一起) + greg-(群体) 把“聚集”还原成共同组成一群，学生由此抓住 greg = 群，并把它与 segregate「分出群外」对照。',
      '词源引文：cache 原文明写 congregate 来自拉丁语 congregāre，由 con-「with, together」+ gregō「collect into a flock」构成。',
      '词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'segregate',
    pos: 'v',
    cefr: 'B2',
    gloss: '隔离；分开',
    decomposition: [
      {
        form: 'segregat',
        lemma: 'grex / gregis',
        type: 'root',
        lang: 'latin',
        coreImage: '畜群·聚集',
      },
      { form: 'e', lemma: '-（动词词尾）', type: 'suffix', lang: 'latin', coreImage: '把某物移出原群体' },
    ],
    morphemeGloss:
      'segregat-(se-「离开、分开」+ greg-「群体」的合并词干) + -e(动词词尾)：把对象从群体中分出去 → 隔离、分开',
    mnemonic:
      '牧场上病羊被单独赶进另一个围栏，离开原群——这种“从群体分出去”的动作就是 segregate',
    examples: [
      {
        en: 'The kitchen segregates used towels so they are washed at a higher temperature.',
        zh: '厨房把用过的毛巾分开清洗，以便用更高温度洗涤。',
      },
    ],
    collocations: ['segregate waste', 'segregate patients', 'segregate one group from another'],
    synonyms: ['separate', 'isolate'],
    antonyms: ['mix', 'integrate'],
    cognates: GREG_COGNATES.filter((s) => s !== 'segregate'),
    irregularities: [
      'root-teaching-required：segregate 是 grex/gregis「畜群」根 B2 动词入口——se-(离开) + greg-(群体) 把“隔离”还原成从群体中分出去，学生由此抓住 greg = 群，并与 congregate「聚成群」形成方向对照。',
      '词源引文：cache 原文明写 segregate 来自拉丁语 sēgregātus，由 sē-「apart」+ gregō「flock or group」构成。',
      '词频注记：frequencyRank 12500 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 12500,
    difficulty: 2,
  },
  {
    surface: 'egregious',
    pos: 'adj',
    cefr: 'C1',
    gloss: '极其恶劣的；昭著的',
    decomposition: [
      {
        form: 'egregi',
        lemma: 'grex / gregis',
        type: 'root',
        lang: 'latin',
        coreImage: '畜群·聚集',
      },
      { form: 'ous', lemma: '-osus（充满…的）', type: 'suffix', lang: 'latin', coreImage: '显眼地处于群体之外' },
    ],
    morphemeGloss:
      'egregi-(e-「从…出来」+ greg「群体」的合并词干) + -ous(-osus 充满…)：从群体中出来的、显眼的 → 原指突出，后多指恶劣得显眼',
    mnemonic:
      '全班的作业都干净整齐，只有一份把题目抄错还漏题，显眼得像离群的羊——这种错得突出的错误就是 egregious',
    examples: [
      {
        en: 'The report called the funding mistake an egregious error that delayed every affected family.',
        zh: '报告称这一资金错误极其恶劣，耽误了每个受影响的家庭。',
      },
    ],
    collocations: ['an egregious error', 'egregious misconduct', 'egregious abuse'],
    synonyms: ['flagrant', 'shocking'],
    antonyms: ['minor', 'trivial'],
    cognates: GREG_COGNATES.filter((s) => s !== 'egregious'),
    irregularities: [
      'root-teaching-required：egregious 是 grex/gregis「群体」根 C1 形容词入口——e-(从、出) + greg(群体) 把“显眼的”还原成“从群体中出来的”，学生由此抓住 greg = 群，并理解它为什么会从“突出”漂移到“恶劣得显眼”。',
      '词源引文：cache 原文明写 ēgregius 来自 e-「out of」+ grex「flock」+ -ous；cache 还写明其有 “standing out from the flock” 的正面历史含义。',
      '语义漂移：早期可指“超出寻常、杰出”，现代英语绝大多数用于贬义“极其恶劣、昭著”；教学时必须讲清褒贬变化。',
      '词频注记：frequencyRank 36000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 36000,
    difficulty: 3,
  },
];

const GREG_CLOZE: DraftCloze[] = [
  { wordId: 'gregarious', sentence: 'At the reunion, my ______ aunt moved from table to table greeting everyone.' },
  { wordId: 'aggregate', sentence: 'The accountant asked us to ______ the receipts from all three stores before closing the books.' },
  { wordId: 'congregate', sentence: 'When the rain began, the tourists ______ under the covered entrance of the museum.' },
  { wordId: 'segregate', sentence: 'The laboratory must ______ glass bottles from ordinary recycling to prevent contamination.' },
  { wordId: 'egregious', sentence: 'Leaving patient names on a public screen was an ______ breach of privacy.' },
];

const GREG_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'gregarious',
    translation: '在聚会上，我那位爱社交的姨妈挨桌走动，向每个人问好。',
    explanation:
      'moved from table to table greeting everyone 要求填“喜欢与人交往”的形容词；greg-(群体) + -ous(倾向) 即 gregarious，故选 gregarious。aggregate 与 congregate、segregate 是动词，egregious 虽是形容词但意为“极其恶劣”，均不能描绘姨妈友善活泼的性格。',
  },
  {
    wordId: 'aggregate',
    translation: '会计要求我们在结账前把三家商店的收据汇总起来。',
    explanation:
      'aggregate the receipts from all three stores 要求填把多项归到总数的动词；ad-(向) + greg-(群体) 即 aggregate，故选 aggregate。gregarious 是形容词，congregate 侧重人或群体集合，segregate 侧重分开，egregious 是贬义形容词，均不能直接带 receipts 作“合计”。',
  },
  {
    wordId: 'congregate',
    translation: '雨开始下时，游客们聚集在博物馆有顶棚的入口下。',
    explanation:
      'the tourists ______ under the covered entrance 要求填表示人主动聚在一起的动词；con-(共同) + greg-(群体) 即 congregate，故选 congregate。aggregate 常用于数据或总和，segregate 是分开而非聚拢，gregarious 与 egregious 不能作谓语动词。',
  },
  {
    wordId: 'segregate',
    translation: '实验室必须把玻璃瓶与普通回收物分开，以免造成污染。',
    explanation:
      'must ______ glass bottles from ordinary recycling 与 to prevent contamination 要求填“从另一类中分出来”的动词；se-(分开) + greg-(群体) 即 segregate，故选 segregate。congregate 是聚在一起，aggregate 是汇入总类，gregarious 是形容词，egregious 与分类操作无关。',
  },
  {
    wordId: 'egregious',
    translation: '把病人姓名留在公共屏幕上是极其恶劣的隐私侵犯。',
    explanation:
      'an ______ breach of privacy 要求填强烈贬义、程度极重的形容词；e-(出) + greg(群) 本指“显眼地超出群体”，现代常用作“恶劣得显眼”，故选 egregious。gregarious 是爱社交，aggregate、congregate、segregate 均为动词，不能修饰 breach。',
  },
];

const GREG_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '进入群体',
      gloss: 'grex 群 + -ous 倾向 → 爱社交的、群居的',
      hook: '总要拉朋友一起吃午饭的人',
      words: ['gregarious'],
    },
    {
      sense: '归入同群',
      gloss: 'ad 向 + grex 群 → 聚集、合计',
      hook: '把各部门数字赶进同一张总表',
      words: ['aggregate'],
    },
    {
      sense: '共成一群',
      gloss: 'con 一起 + grex 群 → 集合、聚集',
      hook: '球迷赛前共同站到体育场外',
      words: ['congregate'],
    },
    {
      sense: '移出群体',
      gloss: 'se 分开 + grex 群 → 隔离、分开',
      hook: '病羊被赶进另一个围栏',
      words: ['segregate'],
    },
    {
      sense: '从群中出来',
      gloss: 'e 出 + grex 群 → 显眼；今多指恶劣得显眼',
      hook: '一份错误作业在整齐的作业堆里格外刺眼',
      words: ['egregious'],
    },
  ],
  memoryHook:
    'grex / gregis 畜群·群体：喜欢聚群的是 gregarious，把部分汇到一群的是 aggregate，共同成群的是 congregate，从群中分出去的是 segregate，从群里显眼得刺目的是 egregious——所有方向都围绕“群”。',
  analogies: [
    'aggregate 与 segregate 正好是“归入群中”与“移出群外”的反向动作。',
    'congregate 与 gregarious 都强调聚在一起：一个是动词动作，一个是性格倾向。',
    'gregarious 与 egregious 都描写“在群体中显眼”：一个因为爱群而活泼，一个因为脱离常态而遭批评。',
    'egregious 的历史语义与现代语义形成漂移：原可指“出群、杰出”，现在几乎只用于贬义。',
  ],
};

// ─────────────────────────── pan（pānis 面包·食粮） ───────────────────────────

const PAN_COGNATES = [
  'companion',
  'company',
  'accompany',
  'pantry',
  'pannier',
] as const;

const PAN_WORDS: DraftWord[] = [
  {
    surface: 'companion',
    pos: 'n',
    cefr: 'B2',
    gloss: '同伴；伴侣',
    decomposition: [
      {
        form: 'compan',
        lemma: 'pānis',
        type: 'root',
        lang: 'latin',
        coreImage: '面包·食粮',
      },
      { form: 'ion', lemma: 'com-（一起）+ -io（人）', type: 'suffix', lang: 'latin', coreImage: '一起分享面包的人' },
    ],
    morphemeGloss:
      'compan-(com-「一起」+ pānis「面包」的合并词干) + -ion(人)：一起分面包的人 → 同伴、伴侣',
    mnemonic:
      '远行的人同坐篝火旁，把一块面包掰成两半，递面包的那个人就是 companion——“共面包者”就是同伴',
    examples: [
      {
        en: 'My traveling companion carried the map while I watched the road signs.',
        zh: '我的旅伴负责拿地图，我则留意路牌。',
      },
    ],
    collocations: ['a traveling companion', 'a loyal companion', 'companions on the journey'],
    synonyms: ['partner', 'mate'],
    cognates: PAN_COGNATES.filter((s) => s !== 'companion'),
    irregularities: [
      'root-teaching-required：companion 是 pānis「面包」根 B2 名词入口——com-(一起) + pan-(面包) + -ion(人) 把“同伴”还原成“一起分面包的人”，学生由此抓住本根 pan = 面包，并与希腊 pan-「全」彻底分开。',
      '词源引文：cache 原文明写 compāniō 来自 com-「with」+ pānis「bread」，并记录同源 messmate 的字面义“with-bread”。',
      '同形异义边界：本根 pan 是拉丁 pānis「面包」；panic / panacea / pandemic 的 pan 是希腊 pan-「全」，不是 companion 的词根。',
      '词频注记：frequencyRank 2600 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 2600,
    difficulty: 2,
  },
  {
    surface: 'company',
    pos: 'n',
    cefr: 'B1',
    gloss: '陪伴；公司',
    decomposition: [
      {
        form: 'compani',
        lemma: 'pānis',
        type: 'root',
        lang: 'latin',
        coreImage: '面包·食粮',
      },
      { form: 'y', lemma: 'com-（一起）+ -ia（集合名词尾）', type: 'suffix', lang: 'latin', coreImage: '一起围桌吃饭的一群人' },
    ],
    morphemeGloss:
      'compani-(com-「一起」+ pānis「面包」的组合词干) + -y(-ia 集合名词尾)：一起分享面包的一群人 → 陪伴、一群人；再引申为公司',
    mnemonic:
      '晚餐时有人推门进来，原本安静的房间立刻有了 company：同桌吃饭的那群人，就是“共面包的伙伴”',
    examples: [
      {
        en: 'She enjoys the company of old friends when she is working far from home.',
        zh: '她远离家乡工作时，喜欢老朋友的陪伴。',
      },
    ],
    collocations: ['enjoy someone’s company', 'keep company', 'a software company'],
    synonyms: ['companionship', 'firm'],
    antonyms: ['solitude', 'rival'],
    cognates: PAN_COGNATES.filter((s) => s !== 'company'),
    irregularities: [
      'root-teaching-required：company 是 pānis「面包」根 B1 名词入口——com-(一起) + pany-(面包的组合词干) + -y 把“陪伴、公司”还原成“同桌共食的一群人”，学生由此抓住 pan = 面包，而不是希腊 pan-「全」。',
      '词源引文：cache 原文明写 company 来自古法语 compaignie「companionship」，与古法语 compaignon「companion」同源，更上溯到拉丁 compāniō。',
      '同形异义边界：company 的词源链条属于 pānis「面包」；不要把它解释成“全体”，那会错接到希腊 pan-。',
      '词频注记：frequencyRank 420 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 420,
    difficulty: 1,
  },
  {
    surface: 'accompany',
    pos: 'v',
    cefr: 'B1',
    gloss: '陪同；伴随',
    decomposition: [
      {
        form: 'accomp',
        lemma: 'pānis',
        type: 'root',
        lang: 'latin',
        coreImage: '面包·食粮',
      },
      { form: 'any', lemma: 'ac-（向、到）+ company（伙伴）', type: 'suffix', lang: 'latin', coreImage: '走到伙伴身边一起行动' },
    ],
    morphemeGloss:
      'accomp-(ac-「向、到」+ company「伙伴」的词干) + -any(company 的动词化形式)：走向伙伴并与之同行 → 陪同、伴随',
    mnemonic:
      '朋友第一次去考试，你陪她走到考场门口；ac-“走向” + company“共面包的伙伴”，就是 accompany',
    examples: [
      {
        en: 'A nurse will accompany the patient to the examination room and explain each step.',
        zh: '一名护士会陪同病人去检查室，并解释每一步。',
      },
    ],
    collocations: ['accompany a guest', 'be accompanied by', 'music accompanying the dance'],
    synonyms: ['escort', 'go with'],
    antonyms: ['abandon', 'leave'],
    cognates: PAN_COGNATES.filter((s) => s !== 'accompany'),
    irregularities: [
      'root-teaching-required：accompany 是 pānis「面包」根 B1 动词入口——ac-(走向) + company(伙伴，来自共面包) 把“陪同”还原成走向同伴并同行，学生由此看到面包根从名词 company 派生出动词动作。',
      '词源引文：cache 原文明写 accompany 来自古法语 acompagner「to associate with」，其 compaing / compaignon 与古法语 compagnon 同源，最终对应拉丁 compāniō。',
      '词频注记：frequencyRank 1900 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 1900,
    difficulty: 1,
  },
  {
    surface: 'pantry',
    pos: 'n',
    cefr: 'B2',
    gloss: '食品储藏室；配餐室',
    decomposition: [
      {
        form: 'pantr',
        lemma: 'pānis',
        type: 'root',
        lang: 'latin',
        coreImage: '面包·食粮',
      },
      { form: 'y', lemma: '-eria（放置…的场所）', type: 'suffix', lang: 'latin', coreImage: '存放面包与食品的房间' },
    ],
    morphemeGloss:
      'pantr-(pānis「面包」的组合词干) + -y(-eria 场所名词尾)：放面包的房间 → 面包储藏室，后扩为食品储藏室',
    mnemonic:
      '老式厨房旁有一间小屋，墙上挂着面包和盐，专门囤放食物——放面包的 pantry 后来也装面粉、罐头和香料',
    examples: [
      {
        en: 'The family keeps rice, oil, and canned tomatoes on the shelves in the pantry.',
        zh: '这家人把米、油和罐装番茄存放在食品储藏室的架子上。',
      },
    ],
    collocations: ['the kitchen pantry', 'a well-stocked pantry', 'pantry shelves'],
    synonyms: ['larder', 'food store'],
    cognates: PAN_COGNATES.filter((s) => s !== 'pantry'),
    irregularities: [
      'root-teaching-required：pantry 是 pānis「面包」根 B2 名词入口——pantr-(面包) + -y(场所) 把“食品储藏室”还原成“放面包的房间”，学生由此看到 pan- 在英语里以“面包、食物”义进入生活词，而不是 pan-「全」。',
      '词源引文：cache 原文明写 pantry 来自古英语 panetrie、古法语 paneterie，并明确“related to Latin panis「bread」”。',
      '同形异义边界：pantry 直接连到 pānis「面包」；panacea 的 pan 是希腊“全”，两者仅拼写相近，不是同一根。',
      '词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'pannier',
    pos: 'n',
    cefr: 'C2',
    gloss: '驮篮；挂篮',
    decomposition: [
      {
        form: 'panni',
        lemma: 'pānis',
        type: 'root',
        lang: 'latin',
        coreImage: '面包·食粮',
      },
      { form: 'er', lemma: '-arium（装…的器具）', type: 'suffix', lang: 'latin', coreImage: '装面包的篮子' },
    ],
    morphemeGloss:
      'panni-(pānis「面包」的组合词干) + -er(-arium 器具名词尾)：装面包的篮子 → 驮篮、挂篮',
    mnemonic:
      '驴子两侧各挂一只大筐，面包、蔬菜装进去正好平衡——原本装面包的 pannier，后来装任何成对的驮货',
    examples: [
      {
        en: 'The cyclist packed a sandwich and fruit into each pannier before starting the long ride.',
        zh: '骑行者出发进行长途骑行前，把三明治和水果分别装进两侧挂篮。',
      },
    ],
    collocations: ['a bicycle pannier', 'a basket pannier', 'load the panniers'],
    synonyms: ['saddlebag', 'basket'],
    cognates: PAN_COGNATES.filter((s) => s !== 'pannier'),
    irregularities: [
      'root-teaching-required：pannier 是 pānis「面包」根 C2 名词入口——panni-(面包) + -er(-arium 器具) 把“驮篮”还原成“装面包的篮子”，学生由此看到 pānis 的组合形式能进入交通工具装备词。',
      '词源引文：cache 原文明写 pannier 来自古法语 panier / paniere，再来自拉丁语 pānārium「a bread basket」，其核心是 pānis「bread」。',
      '同形异义边界：pannier 的 pan 来自拉丁面包词，不是希腊 pan-「全部」；不要写成“全篮”。',
      '词频注记：frequencyRank 85000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 85000,
    difficulty: 3,
  },
];

const PAN_CLOZE: DraftCloze[] = [
  { wordId: 'companion', sentence: 'On the quiet night hike, the dog became my only ______ through the woods.' },
  { wordId: 'company', sentence: 'Her cheerful ______ made the long train ride feel much shorter.' },
  { wordId: 'accompany', sentence: 'A local guide will ______ the group through the old market district.' },
  { wordId: 'pantry', sentence: 'The cook stored flour, dried beans, and spices in the large ______ beside the kitchen.' },
  { wordId: 'pannier', sentence: 'The courier strapped both ______ to the bicycle and loaded them with parcels.' },
];

const PAN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'companion',
    translation: '在安静的夜间徒步中，那只狗成了我在树林里唯一的同伴。',
    explanation:
      'my only ______ through the woods 与 night hike 要求填一起完成旅程的人或动物伙伴；com-(一起) + pan-(面包) 即“共面包者”，故选 companion。company 通常是抽象陪伴或机构，accompany 是动词，pantry 是储藏室，pannier 是篮具，均不能与狗一起完成徒步。',
  },
  {
    wordId: 'company',
    translation: '她愉快的陪伴让漫长的火车旅程显得短了很多。',
    explanation:
      'Her cheerful ______ made the long train ride feel shorter 要求填“陪伴”这一不可数抽象名词；com-(一起) + pany-(面包) + -y 即 company，故选 company。companion 是具体同伴，accompany 是动词，pantry 是房间，pannier 是篮子，均不能被 cheerful 修饰并缩短旅程。',
  },
  {
    wordId: 'accompany',
    translation: '一名当地向导将陪同团队穿过老集市街区。',
    explanation:
      'A local guide will ______ the group 要求填表示“陪同他人同行”的动词；ac-(走向) + company(伙伴) 即 accompany，故选 accompany。companion 与 company 是名词，pantry 与 pannier 是地点、器具名词，均不能作 will 后的谓语动词。',
  },
  {
    wordId: 'pantry',
    translation: '厨师把面粉、干豆和香料存放在厨房旁的大储藏室里。',
    explanation:
      'stored flour, dried beans, and spices 与 beside the kitchen 要求填存放食品的房间；pantr-(面包、食物) + -y(场所) 即 pantry，故选 pantry。companion、company 是人或陪伴，accompany 是动词，pannier 是篮子，均不是厨房旁的储藏空间。',
  },
  {
    wordId: 'pannier',
    translation: '快递员把两个驮篮固定在自行车两侧，并装满包裹。',
    explanation:
      'strapped both ______ to the bicycle 与 loaded them with parcels 要求填可装货的自行车器具；panni-(面包篮) + -er(器具) 即 pannier，故选 pannier。pantry 是房间，companion、company 是人或抽象陪伴，accompany 是动词，均不能被绑在自行车上。',
  },
];

const PAN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '共食者',
      gloss: 'com 一起 + pānis 面包 + -io 人 → 一起分面包的同伴',
      hook: '篝火旁把一块面包掰成两半',
      words: ['companion'],
    },
    {
      sense: '同桌群体',
      gloss: 'com 一起 + pānis 面包 + -ia 集合 → 陪伴、公司',
      hook: '饭桌旁因有人而热闹起来',
      words: ['company'],
    },
    {
      sense: '走向伙伴',
      gloss: 'ac 向 + company 伙伴 → 陪同、伴随',
      hook: '陪朋友走到考场门口',
      words: ['accompany'],
    },
    {
      sense: '存粮之所',
      gloss: 'pānis 面包 + -eria 场所 → 食品储藏室',
      hook: '厨房旁囤着面包、面粉和香料的小屋',
      words: ['pantry'],
    },
    {
      sense: '面包篮',
      gloss: 'pānis 面包 + -arium 器具 → 驮篮、挂篮',
      hook: '驴子或自行车两侧各挂一只装货的大筐',
      words: ['pannier'],
    },
  ],
  memoryHook:
    'Latin pānis 面包·食粮：一起分面包的是 companion，同桌成群的抽象集合是 company，走向伙伴的是 accompany，放面包的房间是 pantry，装面包的篮子是 pannier——五词都围绕“面包、共食”。',
  analogies: [
    'companion 与 company 是同一顿面包饭的“人”与“群体/抽象陪伴”：前者可数，后者常不可数。',
    'company 与 accompany 是名词伙伴与动词陪同：ac- 表示走向并加入这个伙伴。',
    'pantry 与 pannier 都把 pānis 变成生活用品：一个放面包的地点，一个装面包的器具。',
    'pantry / pannier 与 panic / pandemic 必须分流：前者来自拉丁 pānis「面包」，后者来自希腊 pan-「全」。',
  ],
};

// ─────────────────────────── lun（lūna 月亮·月光） ───────────────────────────

const LUN_COGNATES = ['lunar', 'lunatic', 'lunation', 'lunate', 'demilune'] as const;

const LUN_WORDS: DraftWord[] = [
  {
    surface: 'lunar',
    pos: 'adj',
    cefr: 'B1',
    gloss: '月球的；月亮的',
    decomposition: [
      {
        form: 'lun',
        lemma: 'lūna',
        type: 'root',
        lang: 'latin',
        coreImage: '月亮·月光',
      },
      { form: 'ar', lemma: '-aris（属于…的）', type: 'suffix', lang: 'latin', coreImage: '属于月亮的' },
    ],
    morphemeGloss:
      'lun-(lūna「月亮」) + -ar(-aris 属于…的)：属于月亮的 → 月球的、月亮的',
    mnemonic:
      '天文台窗外的望远镜对准明亮的圆盘，海报写着 lunar landscape：那片环形山地貌属于月亮',
    examples: [
      {
        en: 'The crew planned the landing during a lunar night when temperatures would be lower.',
        zh: '乘组计划在月夜着陆，因为那时温度会更低。',
      },
    ],
    collocations: ['a lunar mission', 'the lunar surface', 'a lunar calendar'],
    synonyms: ['moon-related', 'selenic'],
    cognates: LUN_COGNATES.filter((s) => s !== 'lunar'),
    irregularities: [
      'root-teaching-required：lunar 是 lūna「月亮」根 B1 形容词入口——lun-(月亮) + -ar(属于…) 把“月球的”还原成“属于月亮的”，学生由此抓住 lun = 月，并进入 lunatic / lunation / lunate / demilune。',
      '词源引文：cache 原文明写 lunar 来自拉丁语 lūnāris「of or pertaining to the moon」，核心是 lūna。',
      '词频注记：frequencyRank 2400 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 2400,
    difficulty: 1,
  },
  {
    surface: 'lunatic',
    pos: 'adj',
    cefr: 'B1',
    gloss: '疯狂的；精神失常的',
    decomposition: [
      {
        form: 'lunatic',
        lemma: 'lūna',
        type: 'root',
        lang: 'latin',
        coreImage: '月亮·月光',
      },
      { form: '', lemma: '-icus（…的）', type: 'suffix', lang: 'latin', coreImage: '受月亮变化影响而失常的' },
    ],
    morphemeGloss:
      'lunatic-(lūna「月亮」的组合词干) + -icus(…的)：像被月亮影响而发疯的 → 疯狂的、精神失常的',
    mnemonic:
      '古人以为圆月会让某些人行为失控，于是把“月光发疯”写进词里——lunatic 背后就是 lūna 月亮',
    examples: [
      {
        en: 'It would be lunatic to cycle without lights on a road with no shoulder.',
        zh: '在没有路肩的道路上不装车灯骑车，简直是疯狂的。',
      },
    ],
    collocations: ['a lunatic asylum', 'lunatic behavior', 'a lunatic plan'],
    synonyms: ['insane', 'wildly foolish'],
    antonyms: ['sensible', 'rational'],
    cognates: LUN_COGNATES.filter((s) => s !== 'lunatic'),
    irregularities: [
      'root-teaching-required：lunatic 是 lūna「月亮」根 B1 形容词入口——lun-(月亮) + -atic(…的) 把“疯狂的”还原成古老迷信中的“月圆致疯”，学生由此记住 lun = 月，并理解词义为何脱离字面月光。',
      '词源引文：cache 原文明写 lunaticus 来自拉丁语 luna「moon」，连接来自“月相变化引起间歇性精神失常”的旧信念。',
      '语用提醒：现代英语中 lunatic 可作形容词“疯狂的”，但用于真实精神疾病患者时带有冒犯性，教学语境应优先讲构词与历史，不作医学诊断称呼。',
      '词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'lunation',
    pos: 'n',
    cefr: 'C1',
    gloss: '朔望月；太阴月',
    decomposition: [
      {
        form: 'lunation',
        lemma: 'lūna',
        type: 'root',
        lang: 'latin',
        coreImage: '月亮·月光',
      },
      { form: '', lemma: '-tio（过程、周期名词尾）', type: 'suffix', lang: 'latin', coreImage: '月亮完成一次盈亏的周期' },
    ],
    morphemeGloss:
      'lunation-(lūna「月亮」的组合词干) + -tion(周期过程名词尾)：月亮完成一次月相循环的时期 → 朔望月、太阴月',
    mnemonic:
      '日历上从新月走到下一个新月，月亮完成一轮盈亏，这一完整周期就是 lunation',
    examples: [
      {
        en: 'The full moon occurs near the end of each lunation, when Earth lies between Sun and Moon.',
        zh: '满月发生在每个朔望月接近结束时，此时地球位于太阳与月亮之间。',
      },
    ],
    collocations: ['a lunar lunation', 'the length of a lunation', 'begin a lunation'],
    synonyms: ['lunar month', 'synodic month'],
    cognates: LUN_COGNATES.filter((s) => s !== 'lunation'),
    irregularities: [
      'root-teaching-required：lunation 是 lūna「月亮」根 C1 名词入口——lun-(月亮) + -ation(周期) 把“朔望月”还原成月亮完成一次月相循环的时间，学生由此看到 lun- 能构成天文学周期词。',
      '词源引文：cache 原文给出 lunation 借自中世纪拉丁语 lūnātiō，其词干连接 lūna。',
      '术语边界：lunation 通常指从一次新月到下一次新月的朔望月；不要把它与固定的恒星月混为一谈。',
      '词频注记：frequencyRank 90000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
  {
    surface: 'lunate',
    pos: 'adj',
    cefr: 'C1',
    gloss: '新月形的；月牙形的',
    decomposition: [
      {
        form: 'lunat',
        lemma: 'lūnātus',
        type: 'root',
        lang: 'latin',
        coreImage: '月亮·月光',
      },
      { form: 'e', lemma: '-（形容词词尾）', type: 'suffix', lang: 'latin', coreImage: '边缘弯成月牙形状' },
    ],
    morphemeGloss:
      'lunat-(lūna「月亮」→ lūnātus「新月形的」) + -e(形容词词尾)：像月牙一样弯曲的 → 新月形的',
    mnemonic:
      '剪刀剪出的弧线只留细弯一弯，像农历月初的月牙——这种形状就叫 lunate',
    examples: [
      {
        en: 'The designer used a lunate curve for the roof so it would echo the crescent above the harbor.',
        zh: '设计师为屋顶采用新月形曲线，使其与港口上方的弯月相呼应。',
      },
    ],
    collocations: ['a lunate shape', 'lunate curves', 'a lunate blade'],
    synonyms: ['crescent-shaped', 'moon-shaped'],
    cognates: LUN_COGNATES.filter((s) => s !== 'lunate'),
    irregularities: [
      'root-teaching-required：lunate 是 lūna「月亮」根 C1 形容词入口——lunat-(新月形的分词形容词) + -e 把“月牙形的”还原成“像月亮弯曲部分”，学生由此看到 lun- 从天体进入几何形状描述。',
      '词源引文：cache 原文明写 lunate 借自拉丁语 lūnātus「crescent-shaped」，来自 lūna「moon」，-ate 在此为形容词尾。',
      '词频注记：frequencyRank 68000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 68000,
    difficulty: 3,
  },
  {
    surface: 'demilune',
    pos: 'n',
    cefr: 'C2',
    gloss: '半月；半月形物',
    decomposition: [
      {
        form: 'lun',
        lemma: 'lūna',
        type: 'root',
        lang: 'latin',
        coreImage: '月亮·月光',
      },
      { form: 'demi', lemma: 'demi-（半）', type: 'prefix', lang: 'french', coreImage: '只有月亮的一半' },
    ],
    morphemeGloss:
      'demi-(古法语 demi「半」) + lun-(lūna「月亮」)：半个圆月 → 半月、半月形物',
    mnemonic:
      '防御工事从空中看像半轮月亮伸出城墙，另有一半仿佛藏进城里——demi 半 + lune 月，就是 demilune',
    examples: [
      {
        en: 'From the castle wall, the bastion formed a sharp demilune against the river plain.',
        zh: '从城堡墙上望去，这座棱堡在河原上呈现出清晰的半月形。',
      },
    ],
    collocations: ['a stone demilune', 'a demilune bastion', 'a demilune table'],
    synonyms: ['crescent', 'half-moon'],
    cognates: LUN_COGNATES.filter((s) => s !== 'demilune'),
    irregularities: [
      'root-teaching-required：demilune 是 lūna「月亮」根 C2 名词入口——demi-(半) + lun-(月) 把“半月”还原成“半轮月亮”，学生由此看到 lun- 在法语复合词中仍保留“月亮”义。',
      '词源引文：cache 原文明写 demilune 借自法语 demi-lune；demi 为“半”，lune 为“月亮”，后者对应拉丁 lūna。',
      '术语边界：demilune 可指半月形桌、装饰物或向外突出的半月堡，共同点是“半轮月亮”的形状；semilunar 已因证据缺失弃用，不回填为本组词。',
      '词频注记：frequencyRank 98000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 98000,
    difficulty: 3,
  },
];

const LUN_CLOZE: DraftCloze[] = [
  { wordId: 'lunar', sentence: 'The spacecraft sent back photographs of a dusty ______ plain covered with small craters.' },
  { wordId: 'lunatic', sentence: 'Trying to swim across the flooded river without a rope was ______ behavior.' },
  { wordId: 'lunation', sentence: 'Astronomers measured the interval from one new moon to the next as a complete ______.' },
  { wordId: 'lunate', sentence: 'The ancient blade had a narrow, ______ edge that curved like a young moon.' },
  { wordId: 'demilune', sentence: 'The architect placed a ______ table against the curved wall of the entrance hall.' },
];

const LUN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'lunar',
    translation: '航天器发回了布满小陨石坑的月球尘埃平原照片。',
    explanation:
      'a dusty ______ plain covered with small craters 要求填与月球表面有关的形容词；lun-(月) + -ar(属于…) 即 lunar，故选 lunar。lunatic 是“疯狂的”，lunation 是时间周期，lunate 是形状，demilune 是半月或半月堡，均不能修饰月球表面。',
  },
  {
    wordId: 'lunatic',
    translation: '不系绳索试图游过洪水泛滥的河流是疯狂的行为。',
    explanation:
      'Trying to swim across the flooded river without a rope was ______ behavior 要求填强烈批评危险行为的形容词；lunatic 源自旧迷信“月亮使人疯狂”，今可指“疯狂的”，故选 lunatic。lunar 只表示月球的，lunation 是周期，lunate 是月牙形，demilune 是半月名词，均不能描述危险行为。',
  },
  {
    wordId: 'lunation',
    translation: '天文学家把从一次新月到下一次新月的间隔测为一个完整的朔望月。',
    explanation:
      'from one new moon to the next as a complete ______ 要求填月亮盈亏循环的时间周期；lun-(月) + -ation(周期) 即 lunation，故选 lunation。lunar 是形容词，lunatic 是疯狂的，lunate 是形状形容词，demilune 是形体名词，均不能表示这段天数。',
  },
  {
    wordId: 'lunate',
    translation: '这把古代刀具有狭窄的月牙形刃口，像初月一样弯曲。',
    explanation:
      'a narrow, ______ edge that curved like a young moon 要求填描述弯曲刃口的形容词；lunat-(像月亮弯曲) + -e 即 lunate，故选 lunate。lunar 侧重月球，lunatic 侧重疯狂，lunation 是周期名词，demilune 是半月名词，均不能修饰 edge。',
  },
  {
    wordId: 'demilune',
    translation: '建筑师把一张半月形桌子放在门厅弯曲的墙边。',
    explanation:
      'a ______ table against the curved wall 要求填“半轮月亮形”的家具名词；demi-(半) + lun-(月) 即 demilune，故选 demilune。lunar 是形容词，lunatic 是疯狂的，lunation 是时间周期，lunate 是形状形容词，均不是可摆放在墙边的桌子。',
  },
];

const LUN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '属于月球',
      gloss: 'lūna 月 + -aris 属于 → 月球的、月亮的',
      hook: '望远镜对准环形山密布的月面',
      words: ['lunar'],
    },
    {
      sense: '月圆致疯',
      gloss: 'lūna 月 + -icus …的 → 疯狂的',
      hook: '古人把圆月下的异常行为归给月相',
      words: ['lunatic'],
    },
    {
      sense: '一次月相循环',
      gloss: 'lūna 月 + -tio 周期 → 朔望月、太阴月',
      hook: '新月走到下一个新月的一轮盈亏',
      words: ['lunation'],
    },
    {
      sense: '月牙形状',
      gloss: 'lūnātus 新月形的 → 月牙形的',
      hook: '细长弧线只留一弯初月',
      words: ['lunate'],
    },
    {
      sense: '半轮月亮',
      gloss: 'demi 半 + lūna 月 → 半月、半月形物',
      hook: '半月堡像从城墙伸出的半轮月亮',
      words: ['demilune'],
    },
  ],
  memoryHook:
    'Latin lūna 月亮·月光：属于月亮的是 lunar，旧迷信中的月圆致疯是 lunatic，一次月相循环是 lunation，像月牙弯的是 lunate，半轮月亮是 demilune——五词都围绕“月”。',
  analogies: [
    'lunar 与 lunation 都与月亮本身有关：前者修饰与月有关的事物，后者计量月亮完成一次循环的时间。',
    'lunate 与 demilune 都用月亮讲形状：lunate 是“月牙形的”，demilune 是“半个圆月”。',
    'lunatic 与 lunar 同源但语义不同：一个记录月亮影响心智的迷信，一个只表示天文所属关系。',
    'demilune 与 lunate 的方向不同：demi- 在前强调“一半”，lunate 作为形容词强调整体轮廓弯曲。',
  ],
};

// ─────────────────────────── magnet（μάγνης 磁石·吸引） ───────────────────────────

const MAGNET_COGNATES = [
  'magnet',
  'magnetic',
  'magnetism',
  'magnetite',
  'magnetize',
] as const;

const MAGNET_WORDS: DraftWord[] = [
  {
    surface: 'magnet',
    pos: 'n',
    cefr: 'B1',
    gloss: '磁铁；磁体',
    decomposition: [
      {
        form: 'magnet',
        lemma: 'μάγνης',
        type: 'root',
        lang: 'greek',
        coreImage: '磁石·吸引',
      },
      { form: '', lemma: '-（名词词尾）', type: 'suffix', lang: 'latin', coreImage: '能吸住铁片的石头或器具' },
    ],
    morphemeGloss:
      'magnet-(μάγνης「Magnesia 产的磁石」)：能吸引铁的矿物或器具 → 磁铁、磁体',
    mnemonic:
      '在地摊上拿起一块黑色石头，回形针立刻跳到石面——这块“Magnesia 石”就是 magnet',
    examples: [
      {
        en: 'A small magnet on the fridge held the shopping list in place.',
        zh: '冰箱上的一块小磁铁把购物清单固定住了。',
      },
    ],
    collocations: ['a bar magnet', 'a fridge magnet', 'attract with a magnet'],
    synonyms: ['lodestone', 'magnetic stone'],
    cognates: MAGNET_COGNATES.filter((s) => s !== 'magnet'),
    irregularities: [
      'root-teaching-required：magnet 是 μάγνης「磁石」根 B1 名词入口——magnet- 直接来自 Magnesia 产的磁石名，学生由此记住 magnet = 磁铁，并把 magnetic / magnetism / magnetite / magnetize 串成一个家族。',
      '词源引文：cache 原文明写 magnet 来自希腊语 μάγνης「Magnesian stone」，以吕底亚城市 Magnesia ad Sipylum 或希腊地区 Magnesia 命名。',
      '同形异义边界：magnet 的 -agn- 不是表示“伟大”的 magn-；其词源是 Magnesia 地名与磁石。',
      '词频注记：frequencyRank 2800 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 2800,
    difficulty: 1,
  },
  {
    surface: 'magnetic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '有磁性的；有吸引力的',
    decomposition: [
      {
        form: 'magnetic',
        lemma: 'μάγνης',
        type: 'root',
        lang: 'greek',
        coreImage: '磁石·吸引',
      },
      { form: '', lemma: '-ic（与…有关的）', type: 'suffix', lang: 'latin', coreImage: '具有磁体性质的' },
    ],
    morphemeGloss:
      'magnetic-(μάγνης「磁石」的组合词干) + -ic(与…有关的)：与磁铁性质有关的 → 有磁性的；引申为有强烈吸引力的',
    mnemonic:
      '指南针的磁针永远转身指向北方，因为它具有 magnetic 性质；舞台上 magnetic 的人也能把所有目光吸过去',
    examples: [
      {
        en: 'The magnetic strip on the door lock released when the correct card approached.',
        zh: '当正确的卡片靠近时，门锁上的磁条便松开了。',
      },
    ],
    collocations: ['a magnetic field', 'magnetic north', 'a magnetic personality'],
    synonyms: ['attractive', 'lodestone-like'],
    antonyms: ['nonmagnetic', 'repellent'],
    cognates: MAGNET_COGNATES.filter((s) => s !== 'magnetic'),
    irregularities: [
      'root-teaching-required：magnetic 是 μάγνης「磁石」根 B2 形容词入口——magnet-(磁石) + -ic(与…有关的) 把“有磁性的”还原成“具有磁体性质的”，学生由此把名词 magnet 与形容词 magnetic 直接连起来。',
      '词源引文：cache 原文以附加构词记录 magnetic = magnet + -ic；magnet 本身来自希腊 μάγνης。',
      '词频注记：frequencyRank 4200 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 4200,
    difficulty: 2,
  },
  {
    surface: 'magnetism',
    pos: 'n',
    cefr: 'B2',
    gloss: '磁性；磁学',
    decomposition: [
      {
        form: 'magnetism',
        lemma: 'μάγνης',
        type: 'root',
        lang: 'greek',
        coreImage: '磁石·吸引',
      },
      { form: '', lemma: '-ism（现象、学科名词尾）', type: 'suffix', lang: 'latin', coreImage: '物体吸引铁或彼此吸引的现象' },
    ],
    morphemeGloss:
      'magnetism-(magnet「磁石」) + -ism(现象、学科)：磁体产生吸引的现象与研究 → 磁性；引申为个人吸引力',
    mnemonic:
      '铁屑在磁铁周围排成弯曲的线，像看不见的力场显形——这种现象叫 magnetism',
    examples: [
      {
        en: 'The lesson explained how Earth’s magnetism keeps the compass needle pointing north.',
        zh: '这堂课解释了地球磁性如何让指南针的指针始终指向北方。',
      },
    ],
    collocations: ['Earth’s magnetism', 'study magnetism', 'residual magnetism'],
    synonyms: ['magnetic force', 'magnetic quality'],
    cognates: MAGNET_COGNATES.filter((s) => s !== 'magnetism'),
    irregularities: [
      'root-teaching-required：magnetism 是 μάγνης「磁石」根 B2 名词入口——magnet-(磁石) + -ism(现象、学科) 把“磁性”还原成磁体吸引铁的现象，学生由此看到 magnet- 从实体名词进入物理现象名词。',
      '词源引文：cache 原文以附加构词记录 magnetism = magnet + -ism；magnet 来自希腊 μάγνης。',
      '术语边界：magnetism 可指磁性现象，也可指磁学；个人“魅力”是它的比喻义，不要把所有 attraction 都直接叫 magnetism。',
      '词频注记：frequencyRank 9500 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 9500,
    difficulty: 2,
  },
  {
    surface: 'magnetite',
    pos: 'n',
    cefr: 'C1',
    gloss: '磁铁矿',
    decomposition: [
      {
        form: 'magnetit',
        lemma: 'μάγνης',
        type: 'root',
        lang: 'greek',
        coreImage: '磁石·吸引',
      },
      { form: 'e', lemma: '-ite（矿物名词尾）', type: 'suffix', lang: 'latin', coreImage: '天然具磁性的铁矿石' },
    ],
    morphemeGloss:
      'magnetit-(magnet「磁铁」的组合词干) + -ite(矿物名词尾)：天然磁性铁矿 → 磁铁矿',
    mnemonic:
      '地质包里一块沉甸甸的黑色晶体能吸起小铁钉，标本标签写着 magnetite——磁性的石头“-ite”',
    examples: [
      {
        en: 'The museum specimen of magnetite still attracted a steel needle after centuries in storage.',
        zh: '博物馆里的磁铁矿标本存放数百年后，仍能吸起钢针。',
      },
    ],
    collocations: ['a magnetite crystal', 'rich in magnetite', 'the mineral magnetite'],
    synonyms: ['lodestone ore', 'magnetic iron ore'],
    cognates: MAGNET_COGNATES.filter((s) => s !== 'magnetite'),
    irregularities: [
      'root-teaching-required：magnetite 是 μάγνης「磁石」根 C1 名词入口——magnet-(磁铁) + -ite(矿物) 把“磁铁矿”还原成天然含磁性的矿石，学生由此看到 magnet- 进入矿物命名，而不是只停留在人工磁铁。',
      '词源引文：cache 原文以附加构词记录 magnetite = magnet + -ite，并注明参照德语 Magnetit。',
      '术语边界：magnetite 是一种具体矿物；magnet 是人工磁铁或一般磁体，两者不能互换。',
      '词频注记：frequencyRank 48000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 48000,
    difficulty: 3,
  },
  {
    surface: 'magnetize',
    pos: 'v',
    cefr: 'C1',
    gloss: '使磁化；吸引',
    decomposition: [
      {
        form: 'magnetiz',
        lemma: 'μάγνης',
        type: 'root',
        lang: 'greek',
        coreImage: '磁石·吸引',
      },
      { form: 'e', lemma: '-ize（使…化）', type: 'suffix', lang: 'latin', coreImage: '让物体获得磁性或吸引力' },
    ],
    morphemeGloss:
      'magnetiz-(magnet「磁铁」的组合词干) + -ize(使…化)：使某物获得磁性 → 使磁化；比喻义为强烈吸引',
    mnemonic:
      '用磁铁沿同一方向反复摩擦钢针，钢针便能吸起回形针——把普通钢针“变磁铁”的动作是 magnetize',
    examples: [
      {
        en: 'The workshop magnetized each screwdriver tip so it could hold screws while the technician worked overhead.',
        zh: '车间把每把螺丝刀的刀头磁化，使技术人员在头顶作业时能吸住螺丝。',
      },
    ],
    collocations: ['magnetize a needle', 'magnetize the steel', 'magnetize an audience'],
    synonyms: ['make magnetic', 'attract powerfully'],
    cognates: MAGNET_COGNATES.filter((s) => s !== 'magnetize'),
    irregularities: [
      'root-teaching-required：magnetize 是 μάγνης「磁石」根 C1 动词入口——magnet-(磁铁) + -ize(使…化) 把“磁化”还原成使物体变成具有磁性的状态，学生由此把磁铁名词与“使动”动词连接起来。',
      '词源引文：cache 原文以附加构词记录 magnetize = magnet + -ize；magnet 来自希腊 μάγνης。',
      '术语边界：magnetize 强调“使获得磁性”的过程；electromagnet 是已弃证据词，不回填，也不作为本根 cognate。',
      '词频注记：frequencyRank 42000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 42000,
    difficulty: 3,
  },
];

const MAGNET_CLOZE: DraftCloze[] = [
  { wordId: 'magnet', sentence: 'The child placed a ______ on the fridge to pin up the family photograph.' },
  { wordId: 'magnetic', sentence: 'The lock opened only after a card with the right ______ code touched the reader.' },
  { wordId: 'magnetism', sentence: 'The science center demonstrated ______ by showing iron filings around a bar of lodestone.' },
  { wordId: 'magnetite', sentence: 'The dark mineral sample attracted steel pins, and the guide identified it as ______.' },
  { wordId: 'magnetize', sentence: 'To ______ the screwdriver, the technician rubbed it repeatedly along the pole of a strong magnet.' },
];

const MAGNET_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'magnet',
    translation: '孩子把一块磁铁放在冰箱上，用来夹住全家福。',
    explanation:
      'placed a ______ on the fridge to pin up the family photograph 要求填能吸在冰箱上固定的器具；来自 μάγνης「磁石」的 magnet 即磁铁，故选 magnet。magnetic 是形容词，magnetism 是现象，magnetite 是矿物标本，magnetize 是动词，均不能作为夹照片的小器具。',
  },
  {
    wordId: 'magnetic',
    translation: '只有带有正确磁条代码的卡片触碰读卡器时，门锁才会打开。',
    explanation:
      'a card with the right ______ code 要求填描述卡片上磁性代码的形容词；magnet-(磁石) + -ic 即 magnetic，故选 magnetic。magnet 是器具名词，magnetism 是现象，magnetite 是矿物，magnetize 是动词，均不能直接修饰 code。',
  },
  {
    wordId: 'magnetism',
    translation: '科学中心通过展示条形磁石周围的铁屑来演示磁性。',
    explanation:
      'demonstrated ______ by showing iron filings around a bar of lodestone 要求填通过铁屑可见的物理现象；magnet-(磁石) + -ism(现象) 即 magnetism，故选 magnetism。magnet 是磁体本身，magnetic 是形容词，magnetite 是矿物，magnetize 是动作，均不能是被展示的现象。',
  },
  {
    wordId: 'magnetite',
    translation: '这块深色矿物标本能吸住钢钉，讲解员确认它是磁铁矿。',
    explanation:
      'The dark mineral sample 与 the guide identified it as ______ 要求填天然矿物名称；magnet-(磁铁) + -ite(矿物) 即 magnetite，故选 magnetite。magnet 是一般磁铁或磁体，magnetic 是形容词，magnetism 是现象，magnetize 是动词，均不是这块矿物的正式名称。',
  },
  {
    wordId: 'magnetize',
    translation: '为了让螺丝刀获得磁性，技术人员沿着强磁铁的磁极反复摩擦它。',
    explanation:
      'To ______ the screwdriver 要求填“使螺丝刀获得磁性”的动词；magnet-(磁铁) + -ize(使…化) 即 magnetize，故选 magnetize。magnet 与 magnetite 是名词，magnetic 是形容词，magnetism 是现象，均不能放在 to 后表示使动过程。',
  },
];

const MAGNET_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '吸铁之石',
      gloss: 'μάγνης Magnesia 磁石 → 磁铁、磁体',
      hook: '黑色石头一靠近，回形针立刻跳上去',
      words: ['magnet'],
    },
    {
      sense: '具有磁性',
      gloss: 'magnet 磁铁 + -ic …的 → 有磁性的、有吸引力的',
      hook: '磁条卡触碰读卡器才开门',
      words: ['magnetic'],
    },
    {
      sense: '磁力现象',
      gloss: 'magnet 磁铁 + -ism 现象、学科 → 磁性、磁学',
      hook: '铁屑在磁场中排成一圈圈力线',
      words: ['magnetism'],
    },
    {
      sense: '天然矿石',
      gloss: 'magnet 磁铁 + -ite 矿物 → 磁铁矿',
      hook: '博物馆里能吸钢针的黑色晶体标本',
      words: ['magnetite'],
    },
    {
      sense: '使获磁性',
      gloss: 'magnet 磁铁 + -ize 使…化 → 使磁化',
      hook: '用强磁铁摩擦钢针，让它吸起铁钉',
      words: ['magnetize'],
    },
  ],
  memoryHook:
    'Ancient Greek μάγνης「Magnesia 磁石」：石头本身是 magnet，具磁性的是 magnetic，产生的现象是 magnetism，天然矿物是 magnetite，使物体获得磁性的动作是 magnetize——五词都从“磁石·吸引”生长出来。',
  analogies: [
    'magnetic 与 magnetism 分别把 magnet 变成形容词与抽象名词：一个说物体有磁性，一个说这种现象本身。',
    'magnetite 与 magnet 都可以是天然磁体，但 -ite 明确标出“矿物”，教学中必须区分一般磁体与具体矿石。',
    'magnetize 与 magnetic 都描述磁性状态：一个是“使获得磁性”的过程，一个是“具有磁性”的结果。',
    'magnet 与 Magnesia 通过地名相连：磁石因产地得名，而不是由“伟大”magn- 构成。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'anth',
    words: ANTH_WORDS,
    cloze: ANTH_CLOZE,
    clozeNotes: ANTH_CLOZE_NOTES,
    rootMemory: ANTH_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 4 harvest + 1 claude-fallback（台账 lines 1845–1849）；Ancient Greek ἀνθέω / ἄνθος / ἄνθησις「花朵·绽放」族，词干 antholog-/anther-/anthes-/chrysanthem-/antho-；anthocyanin 为已登记 claude-fallback；anthology 按 cache 原文 flower-gathering 讲 λέγω = 采集；chrysanthemum 讲“金色的花”；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'greg',
    words: GREG_WORDS,
    cloze: GREG_CLOZE,
    clozeNotes: GREG_CLOZE_NOTES,
    rootMemory: GREG_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1851–1855）；Latin grex / gregis「畜群·聚集」族，词干 gregari-/aggregat-/congregat-/segregat-/egregi-；egregious 按 cache 原文讲 e-「出」+ grex「群」与现代贬义语义漂移；cognates 只取本根其余 4 词；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'pan',
    words: PAN_WORDS,
    cloze: PAN_CLOZE,
    clozeNotes: PAN_CLOZE_NOTES,
    rootMemory: PAN_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1857–1861）；Latin pānis「面包·食粮」族，词干 compan-/compani-/accomp-/pantr-/panni-；companion 讲 com+panis「一起分面包」；pantry / pannier 分别由“放面包场所、装面包器具”进入生活词；panic / panacea / pandemic 等希腊 pan-「全」词不是本根，pandemic 已归 wave-8 的 dem，不列 cognates；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'lun',
    words: LUN_WORDS,
    cloze: LUN_CLOZE,
    clozeNotes: LUN_CLOZE_NOTES,
    rootMemory: LUN_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1863–1867）；Latin lūna「月亮·月光」族，词干 lun-/lunatic-/lunation-/lunat-/demilun-；lunatic 讲月圆致疯旧迷信，demilune 讲 demi 半 + lune 月；semilunar 已弃，不回填；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'magnet',
    words: MAGNET_WORDS,
    cloze: MAGNET_CLOZE,
    clozeNotes: MAGNET_CLOZE_NOTES,
    rootMemory: MAGNET_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1869–1873）；Ancient Greek μάγνης「磁石·吸引」族，词干 magnet-/magnetic-/magnetism-/magnetit-/magnetiz-；magnet 讲 Magnesia 磁石产地，magnetite 讲矿物后缀 -ite，magnetize 讲 -ize 使动；electromagnet 已弃，不回填；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-51',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-08',
  note: 'D15 M4 wave-9 组起草（M4 最后一波）：anth/greg/pan/lun/magnet；anthocyanin 为已登记 claude-fallback；pan 严格限定 Latin pānis 面包，排除希腊 pan-「全」词；五根 25 词 cognates 均只取本根其余 4 词。',
};
