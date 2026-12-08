import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-8 组草稿 group-48：
 * dem（δῆμος 民众·人口）· dem-build（δέμω / δῶμα / δομή 建造·筑成）·
 * mont（mons / montis 山峦·峰）· phos（φῶς / φωτός 光·照亮）·
 * hydr（ὕδωρ / ὕδρα 水·洪流）。
 *
 * 台账行段：data/candidates/selected.ts 1734–1766；surface / pos / cefr 逐字抄录。
 * 本文件只含语义层；发音、词源引文、签署状态与来源由后续证据层和签署步骤补齐。
 * difficulty 只用 1–3；draftedAt / draftedBy 为字面常量。
 *
 * 红线自查：
 * - dem 与 dem-build 严格分家：δῆμος「民众」与 δέμω / δῶμα「建造」异源，两根互不列 cognates；
 *   pandemic 属 dem（pan + δῆμος「全体民众」），不归任何 pan-「全」别根。
 * - dem-build 五词全部为 claude-fallback，走拉丁 domus 同源链；decomposition 的
 *   form 使用英语词干、lemma 回指 δέμω / δῶμα，lang 用 other，按“δῶμα 建筑 →
 *   拉丁 domus → 英语 dome/domain/domestic/domicile/domiciliary”口径讲解。
 * - mont 的 mountain / mount 为 claude-fallback，按 settle 先例用 form 英语词干、
 *   lemma mons / montis、lang other；montane / montage / piedmont 为池内 harvest。
 * - phos 的 photon / photosynthesis / phosphorescent 为 claude-fallback，
 *   phosphorus / phosphor 为池内 harvest；hydr 五词均为池内 harvest。
 * - 本波 25 词在已落盘词表中无同根词，因此 cognates 只取本根其余 4 词。
 */

// ─────────────────────────── dem（δῆμος 民众·人口） ───────────────────────────

const DEM_COGNATES = ['endemic', 'epidemic', 'pandemic', 'demography', 'demonym'] as const;

const DEM_WORDS: DraftWord[] = [
  {
    surface: 'endemic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '地方性的；（疾病）某地常发的',
    decomposition: [
      {
        form: 'en',
        lemma: 'ἐν（在…之中）',
        type: 'prefix',
        lang: 'greek',
        coreImage: '进入当地人群之中',
      },
      {
        form: 'dem',
        lemma: 'δῆμος',
        type: 'root',
        lang: 'greek',
        coreImage: '民众·人口',
      },
      {
        form: 'ic',
        lemma: '-ikos（与…有关的形容词尾）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '与当地人群有关的状态',
      },
    ],
    morphemeGloss:
      'en-(ἐν 在…之中) + dem-(δῆμος 民众、人口) + -ic(-ikos 与…有关的形容词尾)：存在于某一人群或某一地区人群之中的 → 地方性的；用于疾病时指某地长期常发的',
    mnemonic:
      '海岛上的医生发现某种发热只在山谷村落里反复出现，外地游客却不会得——这种“只在当地人中常驻”的病，就是 endemic',
    examples: [
      {
        en: 'The parasite is endemic in the highland villages, where families have lived with it for generations.',
        zh: '这种寄生虫在高地村落是地方性的，那里的人家已经与它共处了好几代。',
      },
    ],
    collocations: ['an endemic disease', 'endemic to the region', 'endemic malaria'],
    synonyms: ['native to the area', 'locally prevalent'],
    antonyms: ['imported', 'exotic'],
    cognates: DEM_COGNATES.filter((s) => s !== 'endemic'),
    irregularities: [
      'root-teaching-required：endemic 是 δῆμος「民众·人口」根 B2 形容词入口——en-(在…之中) + dem-(当地人群) + -ic 把“地方性的”还原成“长在当地人群之中的”，学生由此抓住 dem- = 人群，再进 epidemic / pandemic / demography / demonym 就有共同抓手。',
      '术语边界：endemic 既可指“某地特有的动植物”，也可指“某地长期存在的疾病”；本卡 gloss 同列两义，疾病义是 B2 教学高频入口，勿把 endemic 只记成 epidemic 的反义词。',
      '来源注记：origin=harvest；frequencyRank 15000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'epidemic',
    pos: 'n',
    cefr: 'B2',
    gloss: '流行病；（坏事）迅速蔓延',
    decomposition: [
      {
        form: 'epi',
        lemma: 'ἐπί（在…之上、在人群中）',
        type: 'prefix',
        lang: 'greek',
        coreImage: '在人群中扩散开来',
      },
      {
        form: 'dem',
        lemma: 'δῆμος',
        type: 'root',
        lang: 'greek',
        coreImage: '民众·人口',
      },
      {
        form: 'ic',
        lemma: '-ikos（与…有关的名词/形容词尾）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '发生在人群中的现象',
      },
    ],
    morphemeGloss:
      'epi-(ἐπί 在人群中、遍及) + dem-(δῆμος 民众、人口) + -ic(-ikos 与…有关的尾)：在人群中迅速扩展开来的现象 → 流行病；也可比喻坏事像传染病一样扩散',
    mnemonic:
      '学校食堂的呕吐事件从一个班传到整层楼，校医在通报里写下 epidemic——人群像被点燃的纸，火势一圈圈向外扩',
    examples: [
      {
        en: 'A sudden epidemic of food poisoning forced the school to close its dining hall for a week.',
        zh: '一场突如其来的食物中毒流行病迫使学校把食堂关闭了一周。',
      },
    ],
    collocations: ['a flu epidemic', 'the epidemic spread quickly', 'an outbreak becomes an epidemic'],
    synonyms: ['outbreak', 'widespread infectious disease'],
    antonyms: ['endemic disease'],
    cognates: DEM_COGNATES.filter((s) => s !== 'epidemic'),
    irregularities: [
      'root-teaching-required：epidemic 是 δῆμος「民众·人口」根 B2 名词入口——epi-(在人群中) + dem-(人群) + -ic 把“流行病”还原成“在人群中扩散的现象”，学生由此抓住 dem- = 人群，并能与 endemic（当地常驻）和 pandemic（全球扩散）形成范围对照。',
      '术语边界：epidemic 的本义是“在人群中迅速扩散的疾病”，现代英语也常用来比喻 violence / obesity / misinformation 等坏事的快速蔓延；比喻义仍保留“人群扩散”的抓手。',
      '来源注记：origin=harvest；frequencyRank 9000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'pandemic',
    pos: 'n',
    cefr: 'B2',
    gloss: '大流行病；全球性大疫',
    decomposition: [
      {
        form: 'pan',
        lemma: 'πᾶν（全部、全体）',
        type: 'prefix',
        lang: 'greek',
        coreImage: '覆盖全体民众',
      },
      {
        form: 'dem',
        lemma: 'δῆμος',
        type: 'root',
        lang: 'greek',
        coreImage: '民众·人口',
      },
      {
        form: 'ic',
        lemma: '-ikos（与…有关的名词/形容词尾）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '全体人群共同经历的现象',
      },
    ],
    morphemeGloss:
      'pan-(πᾶν 全部) + dem-(δῆμος 全体民众) + -ic(-ikos 与…有关的尾)：波及全体民众的大规模疾病 → 大流行病；pan- 在这里不是单独的“全”根，而是与 δῆμος 组合的前缀',
    mnemonic:
      '新闻主播把地图上的红点连成一整片，说“这已经不是一国的 outbreak，而是 pandemic”——全体民众同时被卷入，就是 pan + demos',
    examples: [
      {
        en: 'The pandemic changed how millions of people worked, studied, and cared for their families.',
        zh: '这场大流行病改变了数百万人工作、学习和照顾家人的方式。',
      },
    ],
    collocations: ['a global pandemic', 'declare a pandemic', 'the pandemic response'],
    synonyms: ['global outbreak', 'worldwide epidemic'],
    antonyms: ['localized outbreak'],
    cognates: DEM_COGNATES.filter((s) => s !== 'pandemic'),
    irregularities: [
      'root-teaching-required：pandemic 是 δῆμος「民众·人口」根 B2 名词入口——pan-(全体) + dem-(全体民众) + -ic 把“大流行病”还原成“波及全体民众的疾病”，学生由此看到 pandemic 属于 dem 民众根，而不是另一个 pan-「全」根的独立词。',
      '术语边界：pandemic 与 epidemic 都是“流行病”，区别在范围——epidemic 强调在某人群或某地区迅速扩散，pandemic 强调跨国家、跨大陆波及全体民众；日常口语有时把两者混用，考试与医学语境应区分。',
      '来源注记：origin=harvest；frequencyRank 12000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'demography',
    pos: 'n',
    cefr: 'C1',
    gloss: '人口统计学；人口结构研究',
    decomposition: [
      {
        form: 'demo',
        lemma: 'δῆμος',
        type: 'root',
        lang: 'greek',
        coreImage: '民众·人口',
      },
      {
        form: 'graphy',
        lemma: '-γραφία（书写、描述）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '把人口情况写下来',
      },
    ],
    morphemeGloss:
      'demo-(δῆμος 民众、人口) + -graphy(-γραφία 书写、描述)：把人口的数量、结构与变化写下来 → 人口统计学、人口结构研究',
    mnemonic:
      '城市规划局把出生、死亡、迁移和年龄画成一张曲线图，开会时说“先看 demography 再决定建学校”——人口被写成数据，就是 demo + graphy',
    examples: [
      {
        en: 'The report used demography to explain why the city needed more schools and fewer factories.',
        zh: '这份报告用人口统计学解释了为什么这座城市需要更多学校、更少工厂。',
      },
    ],
    collocations: ['population demography', 'urban demography', 'the demography of the region'],
    synonyms: ['population study', 'population statistics'],
    antonyms: ['anecdotal description'],
    cognates: DEM_COGNATES.filter((s) => s !== 'demography'),
    irregularities: [
      'root-teaching-required：demography 是 δῆμος「民众·人口」根 C1 名词入口——demo-(人口) + -graphy(书写、描述) 把“人口统计学”还原成“把人口写下来”，学生由此抓住 dem- = 人群，并与 demonym（人群的名字）形成“统计 vs 命名”的对照。',
      '术语边界：demography 研究的是人口的出生、死亡、迁移、年龄结构等可统计特征；它不等于 sociology（社会学）或 economics（经济学），虽然三者常交叉使用数据。',
      '来源注记：origin=harvest；frequencyRank 30000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 30000,
    difficulty: 2,
  },
  {
    surface: 'demonym',
    pos: 'n',
    cefr: 'C2',
    gloss: '（某地居民的）地名衍生称呼；居民称谓',
    decomposition: [
      {
        form: 'demo',
        lemma: 'δῆμος',
        type: 'root',
        lang: 'greek',
        coreImage: '民众·人口',
      },
      {
        form: 'onym',
        lemma: '-ὄνυμα（名字）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '给某一人群起的名字',
      },
    ],
    morphemeGloss:
      'demo-(δῆμος 民众、某一地区的人群) + -onym(-ὄνυμα 名字)：某一地区居民群体的名称 → 地名衍生称呼、居民称谓',
    mnemonic:
      '语言课上老师问“巴黎人叫什么”，学生答 Parisian，老师在黑板写下 demonym——给一群住在某地的人贴上名字，就是 demo + onym',
    examples: [
      {
        en: 'The travel writer collected a demonym for every town she visited, from locals to nicknames.',
        zh: '这位旅行作家收集了她到过的每个城镇的居民称谓，从正式叫法到昵称都有。',
      },
    ],
    collocations: ['the demonym for London', 'a regional demonym', 'collect demonyms'],
    synonyms: ['inhabitant name', 'place-based nickname'],
    antonyms: ['place name only'],
    cognates: DEM_COGNATES.filter((s) => s !== 'demonym'),
    irregularities: [
      'root-teaching-required：demonym 是 δῆμος「民众·人口」根 C2 名词入口——demo-(某一人群) + -onym(名字) 把“居民称谓”还原成“给一群人取的名字”，学生由此抓住 dem- = 人群，并与 demography（统计人群）形成“命名 vs 统计”的对照。',
      '术语边界：demonym 是语言学与地名学术语，指“某地居民的名称”，如 Tokyoite、Cardiffian；它不是“绰号”的统称，只有当称呼由地名或居民身份衍生时才叫 demonym。',
      '来源注记：origin=harvest；frequencyRank 70000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
];

const DEM_CLOZE: DraftCloze[] = [
  {
    wordId: 'endemic',
    sentence: 'The fever has become ______ in the coastal villages, so doctors say it is always present among the local residents.',
  },
  {
    wordId: 'epidemic',
    sentence: 'After the unsafe water supply, a sudden ______ spread through the town and filled the clinic within days.',
  },
  {
    wordId: 'pandemic',
    sentence: 'The new virus reached every continent, and health agencies finally declared a global ______.',
  },
  {
    wordId: 'demography',
    sentence: 'The city hired a researcher to study birth rates, migration, and age groups, a task that relies on ______.',
  },
  {
    wordId: 'demonym',
    sentence: 'When the travel blogger moved to Cardiff, she learned that Cardiffians is the ______ based on the place name.',
  },
];

const DEM_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'endemic',
    translation: '这种发热在沿海村落已经成为地方性的，所以医生说它在当地居民中一直存在。',
    explanation:
      'become ______ 与 always present among the local residents 要求填入一个形容词，表示“在当地人群中长期存在”；endemic 的 en-(在…之中) + dem-(当地人群) + -ic 正好对应“地方性的”，故选 endemic；epidemic 与 pandemic 是名词，不能跟在 become 后作表语，demography 与 demonym 也不是疾病状态的形容词。',
  },
  {
    wordId: 'epidemic',
    translation: '由于供水不安全，一场突如其来的流行病传遍全镇，几天内就挤满了诊所。',
    explanation:
      'a sudden ______ spread through the town 要求填入一个名词，表示“在人群中迅速扩散的疾病”；epidemic 的 epi-(在人群中) + dem-(人群) + -ic 正好对应“流行病”，故选 epidemic；pandemic 虽也是名词，但语境只说 spread through the town，没有全球范围，endemic 是形容词，demography 与 demonym 与疾病扩散无关。',
  },
  {
    wordId: 'pandemic',
    translation: '这种新病毒到达了每个大洲，卫生机构终于宣布了一场全球大流行病。',
    explanation:
      'reached every continent 与 declared a global ______ 要求填入一个表示“跨国家、跨大陆波及全体民众”的名词；pandemic 的 pan-(全体) + dem-(全体民众) + -ic 正好对应“大流行病”，故选 pandemic；epidemic 也可作名词，但通常只强调某人群或某地区扩散，endemic 是形容词，demography 与 demonym 不是疾病名称。',
  },
  {
    wordId: 'demography',
    translation: '该市聘请一名研究者研究出生率、迁移和年龄结构，这项工作依赖人口统计学。',
    explanation:
      'study birth rates, migration, and age groups 与 relies on ______ 要求填入一个“研究人口结构”的学科名词；demography 的 demo-(人口) + -graphy(书写、描述) 正好对应“人口统计学”，故选 demography；demonym 是居民称谓，endemic 与 epidemic 是疾病相关词，pandemic 是疾病名称，均不能接在 relies on 后表示研究方法。',
  },
  {
    wordId: 'demonym',
    translation: '当这位旅行博主搬到卡迪夫时，她了解到 Cardiffians 是由地名衍生的居民称谓。',
    explanation:
      'Cardiffians is the ______ based on the place name 要求填入一个“由地名衍生的居民名称”术语；demonym 的 demo-(某一人群) + -onym(名字) 正好对应“居民称谓”，故选 demonym；demography 是人口统计学，不是名称，endemic 与 epidemic 与疾病有关，pandemic 是疾病名称，均不能被 based on the place name 选中。',
  },
];

const DEM_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '民众·人口',
      gloss: '表示某一人群、全体人民及其分布、数量和名称',
      hook: '把 dem- 想成“人堆”，前缀决定人堆的范围，-graphy / -onym 决定是统计人堆还是给人堆命名',
      words: ['endemic', 'epidemic', 'pandemic', 'demography', 'demonym'],
    },
  ],
  memoryHook:
    '前缀决定“人堆”的边界：en- 是当地常住人口，epi- 是在人群中扩散，pan- 是覆盖全体民众；demo- 后面接 -graphy 就是统计人口，接 -onym 就是给人群起名字。',
  analogies: [
    'endemic 像本地常住居民，epidemic 像突然涌入人群的访客，pandemic 像全国甚至全球同时到场。',
    'demography 是给人堆拍照并做统计，demonym 是给人堆贴上一张地名标签。',
  ],
};

// ─────────────────────── dem-build（δέμω / δῶμα / δομή 建造·筑成） ───────────────────────

const DEM_BUILD_COGNATES = ['dome', 'domain', 'domestic', 'domicile', 'domiciliary'] as const;

const DEM_BUILD_WORDS: DraftWord[] = [
  {
    surface: 'dome',
    pos: 'n',
    cefr: 'B1',
    gloss: '圆顶建筑；穹顶',
    decomposition: [
      {
        form: 'dom',
        lemma: 'δέμω / δῶμα',
        type: 'root',
        lang: 'other',
        coreImage: '建造·筑成的房屋',
      },
    ],
    morphemeGloss:
      'dom-(英语词干，回指 δῶμα「建成的房屋」与 δέμω「建造」，经拉丁 domus 进入英语)：建成的房屋顶部 → 圆顶、穹顶',
    mnemonic:
      '走进大教堂，抬头看见石头一块块向中心合拢成半球，讲解员说“这座 dome 像一只倒扣的碗”——用建造出的房屋顶部记住 dome',
    examples: [
      {
        en: 'The ancient temple was crowned by a smooth stone dome that echoed when the choir sang.',
        zh: '那座古代神庙顶部覆着一个光滑的石制穹顶，合唱团歌唱时回声阵阵。',
      },
    ],
    collocations: ['a glass dome', 'the dome of the cathedral', 'under the dome'],
    synonyms: ['cupola', 'vaulted roof'],
    antonyms: ['flat roof'],
    cognates: DEM_BUILD_COGNATES.filter((s) => s !== 'dome'),
    irregularities: [
      'root-teaching-required：dome 是 δέμω / δῶμα「建造·筑成」根 B1 名词入口——英语词干 dom- 回指 δῶμα「建成的房屋」，经拉丁 domus 进入英语，学生由此抓住 dom- = 盖成的房子，再进 domain / domestic / domicile / domiciliary 就有共同抓手。',
      '同源链口径：δῶμα 指建成的建筑，拉丁 domus 指房屋，古法语 dome / 意大利语 duomo 进入英语 dome；本卡讲解按“δῶμα 建筑 → domus 房屋 → dome 圆顶”的认同源故事，不与 dem（δῆμος 民众）混讲。',
      '术语边界：dome 本义是圆顶建筑，也可比喻“像圆顶一样罩住的区域”，如 media dome / sports dome；本卡 gloss 取建筑本义。',
      '来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 18000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 18000,
    difficulty: 1,
  },
  {
    surface: 'domain',
    pos: 'n',
    cefr: 'B2',
    gloss: '领域；领土，势力范围',
    decomposition: [
      {
        form: 'dom',
        lemma: 'δέμω / δῶμα',
        type: 'root',
        lang: 'other',
        coreImage: '建造·筑成的房屋及其属地',
      },
    ],
    morphemeGloss:
      'dom-(英语词干，经拉丁 domus / dominium「房屋及其所有权」进入英语)：房屋与屋产所及的范围 → 领域、领土、势力范围',
    mnemonic:
      '中世纪领主站在城堡塔楼上，指着城墙外的农田和村庄说“这都是我的 domain”——从房子延伸到屋产与管辖范围，就是 dom + ain',
    examples: [
      {
        en: 'The historian explained that the castle controlled the surrounding farmland as its feudal domain.',
        zh: '历史学家解释说，这座城堡把周围的农田作为自己的封建领地加以控制。',
      },
    ],
    collocations: ['a royal domain', 'the domain of science', 'within someone’s domain'],
    synonyms: ['territory', 'sphere of influence', 'field'],
    antonyms: ['outskirts', 'no-man’s-land'],
    cognates: DEM_BUILD_COGNATES.filter((s) => s !== 'domain'),
    irregularities: [
      'root-teaching-required：domain 是 δέμω / δῶμα「建造·筑成」根 B2 名词入口——英语词干 dom- 经拉丁 domus / dominium 从“房屋”延伸到“屋产与管辖范围”，学生由此抓住 dom- = 建成的房屋及其属地，再进 dome / domestic / domicile / domiciliary 就有共同抓手。',
      '同源链口径：domain 的直接词源是古法语 demaine，来自拉丁 dominium「property, right of ownership」，与 domus 同属房屋—所有权链；本卡按 fallback 登记口径把它归入 δέμω / δῶμα 建造根，不与 dem（δῆμος 民众）混讲。',
      '术语边界：domain 既可指地理上的领土，也可指知识、活动或技术的抽象领域；抽象义仍保留“一个有边界、可管辖的范围”这一屋产隐喻。',
      '来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 10000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 10000,
    difficulty: 2,
  },
  {
    surface: 'domestic',
    pos: 'adj',
    cefr: 'B1',
    gloss: '家庭的；国内的',
    decomposition: [
      {
        form: 'dom',
        lemma: 'δέμω / δῶμα',
        type: 'root',
        lang: 'other',
        coreImage: '建造·筑成的房屋',
      },
      {
        form: 'estic',
        lemma: '-esticus（与家有关的形容词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '发生在房屋之内的',
      },
    ],
    morphemeGloss:
      'dom-(英语词干，经拉丁 domus「房屋」进入英语) + -estic(-esticus 与家有关的形容词尾)：发生在房屋之内的 → 家庭的；由“一国之内”进一步引申为国内的',
    mnemonic:
      '外交官把新闻分成两栏：一栏写 domestic flights and family dinners，另一栏写 foreign policy——屋子里的事与一国之内的事，都用 dom- 抓住',
    examples: [
      {
        en: 'The report compared domestic violence with crime committed in public spaces across the region.',
        zh: '这份报告把家庭暴力与该地区公共场所发生的犯罪进行了比较。',
      },
    ],
    collocations: ['domestic violence', 'domestic flights', 'domestic policy'],
    synonyms: ['household', 'internal', 'home'],
    antonyms: ['foreign', 'international'],
    cognates: DEM_BUILD_COGNATES.filter((s) => s !== 'domestic'),
    irregularities: [
      'root-teaching-required：domestic 是 δέμω / δῶμα「建造·筑成」根 B1 形容词入口——dom-(房屋) + -estic(与家有关的形容词尾) 把“家庭的”还原成“发生在房屋之内的”，学生由此抓住 dom- = 房屋，并能理解“国内的”是从“一国屋内”延伸出来的。',
      '同源链口径：domestic 的词源是拉丁 domesticus，来自 domus「house, home」；本卡按 fallback 登记口径把它归入 δέμω / δῶμα 建造根，不与 dem（δῆμος 民众）混讲。',
      '术语边界：domestic 有两个常用方向——家庭/家务（domestic violence, domestic chores）与国家内部（domestic market, domestic flight）；两个义项都来自“房屋之内”的空间隐喻。',
      '来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 8000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 8000,
    difficulty: 1,
  },
  {
    surface: 'domicile',
    pos: 'n',
    cefr: 'C1',
    gloss: '住处；正式住所',
    decomposition: [
      {
        form: 'domicil',
        lemma: 'δέμω / δῶμα',
        type: 'root',
        lang: 'other',
        coreImage: '建造·筑成的房屋与正式居所',
      },
    ],
    morphemeGloss:
      'domicil-(英语词干，经拉丁 domicilium「dwelling」回指 domus 与 δῶμα「建成的房屋」)：一个人正式居住的房屋 → 住处、正式住所',
    mnemonic:
      '办护照时表格问 permanent domicile，你必须填长期住的那套房，而不是偶尔借住的朋友家——法律意义上的“家”就是 domicile',
    examples: [
      {
        en: 'The court asked the witness to provide proof of her legal domicile before accepting her testimony.',
        zh: '法庭要求证人在采纳她的证词前提供其法定住所的证明。',
      },
    ],
    collocations: ['permanent domicile', 'legal domicile', 'establish a domicile'],
    synonyms: ['residence', 'dwelling place', 'habitation'],
    antonyms: ['temporary lodging'],
    cognates: DEM_BUILD_COGNATES.filter((s) => s !== 'domicile'),
    irregularities: [
      'root-teaching-required：domicile 是 δέμω / δῶμα「建造·筑成」根 C1 名词入口——英语词干 domicil- 经拉丁 domicilium 回指 domus 与 δῶμα「建成的房屋」，学生由此抓住“正式住所”仍是房屋根，并能与 domicile 的形容词形式 domiciliary 对照。',
      '同源链口径：domicile 的词源是拉丁 domicilium，与 domus 同源；本卡按 fallback 登记口径把它归入 δέμω / δῶμα 建造根，不与 dem（δῆμος 民众）混讲。',
      '术语边界：domicile 比 residence 更正式，常用于法律、税务与户籍语境，指一个人被认定的常住或法定住所；普通口语说 home / house 即可，不一定用 domicile。',
      '来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 45000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 45000,
    difficulty: 2,
  },
  {
    surface: 'domiciliary',
    pos: 'adj',
    cefr: 'C1',
    gloss: '住处的；家庭住所内的',
    decomposition: [
      {
        form: 'domicil',
        lemma: 'δέμω / δῶμα',
        type: 'root',
        lang: 'other',
        coreImage: '建造·筑成的房屋与正式居所',
      },
      {
        form: 'iary',
        lemma: '-iārius（与…有关的）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '与住处有关的',
      },
    ],
    morphemeGloss:
      'domicil-(住处、正式住所) + -iary(-iārius 与…有关的)：与住处或家庭场所有关的 → 住处的、家庭住所内的；常见于 domiciliary care（上门照护）',
    mnemonic:
      '护士带着药箱敲门，不到医院也能给老人换药，病历上写着 domiciliary care——把照护搬进住处，就是 domicil + iary',
    examples: [
      {
        en: 'Nurses visited elderly patients at home and provided domiciliary care instead of moving them to a hospital.',
        zh: '护士上门探访老年患者，提供住处内的照护，而不是把他们转到医院。',
      },
    ],
    collocations: ['domiciliary care', 'domiciliary visit', 'domiciliary order'],
    synonyms: ['home-based', 'household-related', 'in-home'],
    antonyms: ['hospital-based', 'institutional'],
    cognates: DEM_BUILD_COGNATES.filter((s) => s !== 'domiciliary'),
    irregularities: [
      'root-teaching-required：domiciliary 是 δέμω / δῶμα「建造·筑成」根 C1 形容词入口——domicil-(住处) + -iary(与…有关的) 把“住处的”还原成“与正式住所或家庭场所有关的”，学生由此抓住 domicil- = 居所，并能与名词 domicile 成对记忆。',
      '同源链口径：domiciliary 来自拉丁 domiciliārius，源自 domicilium「dwelling」；本卡按 fallback 登记口径把它归入 δέμω / δῶμα 建造根，不与 dem（δῆμος 民众）混讲。',
      '术语边界：domiciliary 主要用于法律、社会照护与行政语境，如 domiciliary care（上门照护）、domiciliary visit（住所探访）；它强调“在住处内进行”，不是泛指“国内的”，国内的应说 domestic。',
      '来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 75000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 75000,
    difficulty: 3,
  },
];

const DEM_BUILD_CLOZE: DraftCloze[] = [
  {
    wordId: 'dome',
    sentence: 'The ancient temple was crowned by a smooth stone ______ that echoed when the choir sang.',
  },
  {
    wordId: 'domain',
    sentence: 'The historian explained that the castle controlled the surrounding farmland as its feudal ______.',
  },
  {
    wordId: 'domestic',
    sentence: 'The report compared ______ violence with crime committed in public spaces across the region.',
  },
  {
    wordId: 'domicile',
    sentence: 'The court asked the witness to provide proof of her legal ______ before accepting her testimony.',
  },
  {
    wordId: 'domiciliary',
    sentence: 'Nurses visited elderly patients at home and provided ______ care instead of moving them to a hospital.',
  },
];

const DEM_BUILD_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'dome',
    translation: '那座古代神庙顶部覆着一个光滑的石制穹顶，合唱团歌唱时回声阵阵。',
    explanation:
      'crowned by a smooth stone ______ 要求填入一个“位于建筑顶部的圆顶”名词；dome 的 dom- 回指 δῶμα「建成的房屋」与拉丁 domus，正好对应“圆顶建筑”，故选 dome；domain 是领域，不能被 crowned by 选中，domestic 是形容词，domicile 是正式住所，domiciliary 是形容词，四者都不能表示建筑顶部。',
  },
  {
    wordId: 'domain',
    translation: '历史学家解释说，这座城堡把周围的农田作为自己的封建领地加以控制。',
    explanation:
      'controlled the surrounding farmland as its feudal ______ 要求填入一个“房屋或领主管辖的属地范围”名词；domain 的 dom- 经拉丁 domus / dominium 从房屋延伸到屋产与势力范围，正好对应“封建领地”，故选 domain；dome 是圆顶，domestic 是形容词，domicile 是个人正式住所，domiciliary 是形容词，均不能被 feudal 与 farmland 共同选中。',
  },
  {
    wordId: 'domestic',
    translation: '这份报告把家庭暴力与该地区公共场所发生的犯罪进行了比较。',
    explanation:
      'compared ______ violence 与 in public spaces 要求填入一个与“家庭内部”相对的形容词；domestic 的 dom-(房屋) + -estic(与家有关的) 正好对应“家庭的、家内的”，故选 domestic；dome、domain、domicile 都是名词，domiciliary 虽是形容词但特指与住处有关的照护或探访，不与 violence 构成常用搭配。',
  },
  {
    wordId: 'domicile',
    translation: '法庭要求证人在采纳她的证词前提供其法定住所的证明。',
    explanation:
      'proof of her legal ______ 与 court 语境要求填入一个正式的“法定住所”名词；domicile 的 domicil- 经拉丁 domicilium 回指房屋根，正好对应法律语境的“正式住所”，故选 domicile；domain 是领土或领域，domestic 与 domiciliary 是形容词，dome 是圆顶，均不能被 legal 与 proof 共同选中。',
  },
  {
    wordId: 'domiciliary',
    translation: '护士上门探访老年患者，提供住处内的照护，而不是把他们转到医院。',
    explanation:
      'visited elderly patients at home 与 provided ______ care 要求填入一个“在住处内进行的”形容词；domiciliary 的 domicil-(住处) + -iary(与…有关的) 正好对应“住处内的”，故选 domiciliary；domestic 也可表示“家庭的”，但 domiciliary care 是固定搭配，专指上门或住所内的照护，dome、domain、domicile 都是名词，不能修饰 care。',
  },
];

const DEM_BUILD_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '建造·居所',
      gloss: '房屋、屋产、家庭场所以及与正式住所有关的英语词',
      hook: 'δῶμα 是盖好的房子，拉丁 domus 把它带进英语的 dom- / domicil-，看到这些词干就先想“房子”',
      words: ['dome', 'domain', 'domestic', 'domicile', 'domiciliary'],
    },
  ],
  memoryHook:
    '看到 dom- / domicil- 就先想“盖好的房子”：圆顶是房子的顶，domain 是屋产与管辖范围，domestic 是屋内或一国之内的事，domicile 是法律上的正式住所，domiciliary 是在住所内进行的服务。',
  analogies: [
    'dome 是房子的顶，domain 是房子周围的地，domestic 是房子里面的事，domicile 是法律认定你在哪套房子里住。',
    'δῶμα 像一块块砌成的石屋，domus 是拉丁人说的“家”，英语 dom- 则把屋顶、领土、家务和住址串成一条建造链。',
  ],
};

// ─────────────────────────── mont（mons / montis 山峦·峰） ───────────────────────────

const MONT_COGNATES = ['mountain', 'mount', 'montane', 'montage', 'piedmont'] as const;

const MONT_WORDS: DraftWord[] = [
  {
    surface: 'mountain',
    pos: 'n',
    cefr: 'A2',
    gloss: '山；高山',
    decomposition: [
      {
        form: 'mountain',
        lemma: 'mons / montis',
        type: 'root',
        lang: 'other',
        coreImage: '山峦·峰',
      },
    ],
    morphemeGloss:
      'mountain-(英语词干，经古法语 montaigne < 拉丁 montānia < mōns, montem「山」)：高耸于地面的山体 → 山、高山',
    mnemonic:
      '火车穿过隧道后，窗外突然竖起一座雪峰，向导说“那就是 mountain”——先记住它是一座突出地面的大山，再看 montane / montage 就不陌生',
    examples: [
      {
        en: 'We watched the sunrise from a ridge above the valley, with the highest mountain covered in snow.',
        zh: '我们从山谷上方的山脊看日出，最高的那座山覆盖着积雪。',
      },
    ],
    collocations: ['a snowy mountain', 'mountain range', 'climb a mountain'],
    synonyms: ['peak', 'highland'],
    antonyms: ['valley', 'plain'],
    cognates: MONT_COGNATES.filter((s) => s !== 'mountain'),
    irregularities: [
      'root-teaching-required：mountain 是 mons / montis「山峦·峰」根 A2 名词入口——英语词干 mountain 经古法语 montaigne 回指拉丁 mōns, montem，学生由此抓住 mont- = 山，再进 mount / montane / montage / piedmont 就有共同抓手。',
      '来源与形态：origin=claude-fallback，FALLBACK_ROOTS 已登记；按 settle 先例 form 使用英语词干 mountain，lemma 回指 mons / montis，lang 用 other，不把 mountain 的古法语来源误写成池内 harvest。',
      '术语边界：mountain 指高大、明显的山体，常与 hill（小山丘）区分；本卡 gloss 取 A2 基础义“山”，不要求学生先掌握 geology 术语。',
      '词频注记：frequencyRank 1200 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 1200,
    difficulty: 1,
  },
  {
    surface: 'mount',
    pos: 'n',
    cefr: 'B1',
    gloss: '山丘，小山；可攀登的高地',
    decomposition: [
      {
        form: 'mount',
        lemma: 'mons / montis',
        type: 'root',
        lang: 'other',
        coreImage: '山峦·峰',
      },
    ],
    morphemeGloss:
      'mount-(英语词干，经古英语 / 拉丁 mōns「山」进入英语)：一座可供站立或攀登的山丘、高地 → 山丘、小山',
    mnemonic:
      '越野赛的终点设在一座圆鼓鼓的土丘上，牌子写着 Mount Laurel——不是险峻雪峰，而是能一口气跑上去的 mount',
    examples: [
      {
        en: 'The climbers reached the small mount before noon and planted a flag on its flat top.',
        zh: '登山者在中午前登上了那座小山，并在平坦的山顶插上了一面旗。',
      },
    ],
    collocations: ['a volcanic mount', 'Mount Everest', 'climb a mount'],
    synonyms: ['hill', 'peak'],
    antonyms: ['valley'],
    cognates: MONT_COGNATES.filter((s) => s !== 'mount'),
    irregularities: [
      'root-teaching-required：mount 是 mons / montis「山峦·峰」根 B1 名词入口——英语词干 mount 回指拉丁 mōns「山」，学生由此抓住 mount- = 山头或高地，并能理解 mountain 是更大的山体、mount 是可单独攀登的山丘。',
      '来源与形态：origin=claude-fallback，FALLBACK_ROOTS 已登记；按 settle 先例 form 使用英语词干 mount，lemma 回指 mons / montis，lang 用 other。',
      '术语边界：mount 作名词比 mountain 更简短，常出现在地名或“小山、土丘”语境；它不是动词“安装、登上”的词性，本卡台账 pos=n，讲解只取名词义。',
      '词频注记：frequencyRank 6000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
  {
    surface: 'montane',
    pos: 'adj',
    cefr: 'C1',
    gloss: '山地的；生长于山地的',
    decomposition: [
      {
        form: 'mont',
        lemma: 'mons / montis',
        type: 'root',
        lang: 'other',
        coreImage: '山峦·峰',
      },
      {
        form: 'ane',
        lemma: '-ānus（与…有关的）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '属于山地环境的',
      },
    ],
    morphemeGloss:
      'mont-(山) + -ane(-ānus 与…有关的形容词尾)：属于山地环境的 → 山地的；常用来描述山地森林、气候或物种',
    mnemonic:
      '生态课上老师指着树线以上的冷杉说“这是 montane forest”——不是山的名字，而是“山地环境里的”那片森林',
    examples: [
      {
        en: 'The park protects rare birds that live only in montane forests near the tree line.',
        zh: '这座公园保护着只生活在林线附近山地森林里的珍稀鸟类。',
      },
    ],
    collocations: ['montane forest', 'montane climate', 'montane species'],
    synonyms: ['mountainous', 'high-altitude'],
    antonyms: ['lowland', 'coastal'],
    cognates: MONT_COGNATES.filter((s) => s !== 'montane'),
    irregularities: [
      'root-teaching-required：montane 是 mons / montis「山峦·峰」根 C1 形容词入口——mont-(山) + -ane(与…有关的) 把“山地的”还原成“属于山地环境的”，学生由此抓住 mont- = 山，并能与名词 mountain、mount 形成词性与语域对照。',
      '术语边界：montane 是生态学、地理学与植物学常用形容词，强调“山地环境中的”，常修饰 forest / species / climate；它不等于 mountainous（多山的），后者更口语化，描述地形起伏。',
      '来源注记：origin=harvest；frequencyRank 65000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 65000,
    difficulty: 2,
  },
  {
    surface: 'montage',
    pos: 'n',
    cefr: 'C1',
    gloss: '蒙太奇；剪辑组合的画面序列',
    decomposition: [
      {
        form: 'mont',
        lemma: 'mons / montis',
        type: 'root',
        lang: 'other',
        coreImage: '山峦·峰，亦指“装配、登上”的动作基础',
      },
      {
        form: 'age',
        lemma: '-āge（行为或结果名词尾）',
        type: 'suffix',
        lang: 'french',
        coreImage: '把片段装配起来的结果',
      },
    ],
    morphemeGloss:
      'mont-(与“登高、装配、组合”有关的词干，归 mons / montis 山根) + -age(-āge 行为、结果名词尾)：把不同片段装配在一起的结果 → 蒙太奇、剪辑组合的画面序列',
    mnemonic:
      '短片开头三十秒闪过地铁、早餐摊、校门和钟楼，剪辑师说“这段 montage 要让城市自己说话”——把画面一块块拼装起来，就是 mont + age',
    examples: [
      {
        en: 'The director opened the film with a rapid montage of train stations, street markets, and crowded platforms.',
        zh: '导演用一组快速蒙太奇开场，画面掠过火车站、街市和拥挤的站台。',
      },
    ],
    collocations: ['a photo montage', 'a montage of memories', 'an opening montage'],
    synonyms: ['collage', 'sequence of clips'],
    antonyms: ['continuous shot'],
    cognates: MONT_COGNATES.filter((s) => s !== 'montage'),
    irregularities: [
      'root-teaching-required：montage 是 mons / montis「山峦·峰」根 C1 名词入口——mont- 与“装配、登上”的动作链相关，-age 表示行为或结果，学生由此抓住 mont- 不只出现在 mountain，还能构成“把片段装配起来”的艺术术语。',
      '词源口径：cache 原文给出 montage 借自法语 montage，意为 assembly, set-up；本卡按台账把 montage 归入 mont 根，讲解时把“装配、组合”作为 mont- 的动作延伸，不把它误写成 dem 或 phos 词。',
      '术语边界：montage 指把不同图像、镜头或声音拼接成一个新序列，既可用于电影，也可用于照片拼贴或文字拼贴；它强调“组合后的整体效果”，不是单张图片。',
      '来源注记：origin=harvest；frequencyRank 35000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 35000,
    difficulty: 2,
  },
  {
    surface: 'piedmont',
    pos: 'n',
    cefr: 'C1',
    gloss: '山麓；山脚平原',
    decomposition: [
      {
        form: 'pied',
        lemma: 'pied（脚）',
        type: 'prefix',
        lang: 'french',
        coreImage: '山的脚下',
      },
      {
        form: 'mont',
        lemma: 'mons / montis',
        type: 'root',
        lang: 'other',
        coreImage: '山峦·峰',
      },
    ],
    morphemeGloss:
      'pied-(脚) + mont-(山)：山脚下的地方 → 山麓、山脚平原；意大利语 piemonte 字面就是 foot of a mountain',
    mnemonic:
      '地图上高山与河流之间有一条宽阔的冲积带，地理老师说“这里是 piedmont，山脚伸出来的平原”——山脚下的土地就是 pied + mont',
    examples: [
      {
        en: 'The vineyards stretched across the gentle piedmont slopes between the high range and the river plain.',
        zh: '葡萄园绵延在高山与河流平原之间平缓的山麓坡地上。',
      },
    ],
    collocations: ['piedmont region', 'piedmont plateau', 'the piedmont slopes'],
    synonyms: ['foothill area', 'mountain foot'],
    antonyms: ['summit', 'high peak'],
    cognates: MONT_COGNATES.filter((s) => s !== 'piedmont'),
    irregularities: [
      'root-teaching-required：piedmont 是 mons / montis「山峦·峰」根 C1 名词入口——pied-(脚) + mont-(山) 把“山麓”还原成“山脚下的地方”，学生由此抓住 mont- = 山，并能用 pied- 的“脚”义快速拆解这个地名式术语。',
      '术语边界：piedmont 可指一般的“山麓、山脚平原”，也可作为地名 Piedmont（皮埃蒙特）出现；本卡 gloss 取地理义，地名义通过字面 foot of a mountain 记忆。',
      '来源注记：origin=harvest；frequencyRank 70000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
];

const MONT_CLOZE: DraftCloze[] = [
  {
    wordId: 'mountain',
    sentence: 'We watched the sunrise from a ridge above the valley, with the highest ______ covered in snow.',
  },
  {
    wordId: 'mount',
    sentence: 'The climbers reached the small ______ before noon and planted a flag on its flat top.',
  },
  {
    wordId: 'montane',
    sentence: 'The park protects rare birds that live only in ______ forests near the tree line.',
  },
  {
    wordId: 'montage',
    sentence: 'The director opened the film with a rapid ______ of train stations, street markets, and crowded platforms.',
  },
  {
    wordId: 'piedmont',
    sentence: 'The vineyards stretched across the gentle ______ slopes between the high range and the river plain.',
  },
];

const MONT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'mountain',
    translation: '我们从山谷上方的山脊看日出，最高的那座山覆盖着积雪。',
    explanation:
      'the highest ______ covered in snow 与 ridge above the valley 要求填入一个“高大的山体”名词；mountain 的英语词干回指 mons / montis，正好对应“高山”，故选 mountain；mount 虽也是山的名词，但 the highest mount 不如 mountain 自然，且本句强调连绵山体而非单一小丘，montane 与 montage 是形容词/艺术术语，piedmont 是山脚平原。',
  },
  {
    wordId: 'mount',
    translation: '登山者在中午前登上了那座小山，并在平坦的山顶插上了一面旗。',
    explanation:
      'the small ______ before noon 与 flat top 要求填入一个“可单独攀登的小山或高地”名词；mount 的英语词干回指 mons / montis，正好对应“小山”，故选 mount；mountain 虽是山，但 the small mountain 与 flat top 的语境更像可一口气登上的 mount，montane 是形容词，montage 是剪辑组合，piedmont 是山脚平原。',
  },
  {
    wordId: 'montane',
    translation: '这座公园保护着只生活在林线附近山地森林里的珍稀鸟类。',
    explanation:
      '______ forests near the tree line 要求填入一个“属于山地环境的”形容词；montane 的 mont-(山) + -ane(与…有关的) 正好对应“山地的”，故选 montane；mountain 与 mount 是名词，不能直接修饰 forests，montage 是名词，piedmont 是山脚平原，均不能被 forests 与 tree line 选中。',
  },
  {
    wordId: 'montage',
    translation: '导演用一组快速蒙太奇开场，画面掠过火车站、街市和拥挤的站台。',
    explanation:
      'a rapid ______ of train stations, street markets, and crowded platforms 要求填入一个“把多个画面或片段组合起来”的名词；montage 的 mont- 装配链 + -age 结果尾正好对应“蒙太奇”，故选 montage；mountain 与 mount 是山的名词，montane 是形容词，piedmont 是山脚平原，四者都不能被 a rapid of 表示的多个片段选中。',
  },
  {
    wordId: 'piedmont',
    translation: '葡萄园绵延在高山与河流平原之间平缓的山麓坡地上。',
    explanation:
      'gentle ______ slopes between the high range and the river plain 要求填入一个“位于山脚或山前”的形容词/名词修饰语；piedmont 的 pied-(脚) + mont-(山) 正好对应“山麓的”，故选 piedmont；montane 强调“山地环境中的”，但不能表达“山脚与平原之间”的位置，mountain 与 mount 是名词，montage 是艺术术语，均不能修饰 slopes 表示山前地带。',
  },
];

const MONT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '山峦·峰',
      gloss: '表示山体、山地环境、山脚地带以及与“登上、装配”有关的延伸词',
      hook: 'mons / montis 是突出地表的山，经古法语进入 mountain / mount，再构成 montane / montage / piedmont',
      words: ['mountain', 'mount', 'montane', 'montage', 'piedmont'],
    },
  ],
  memoryHook:
    '先抓住“凸出地表的山”：mountain 是整座高山，mount 是可以站上去的山头，montane 是山地环境里的事物，piedmont 是山脚伸出来的平原，montage 则把“装配、组合”的动作从登山延伸到剪辑。',
  analogies: [
    'mountain 像整座山，mount 像山头或土丘，montane 像住在山上的物种，piedmont 像山脚下的冲积扇。',
    '地理课看山形，电影课看画面装配，两个 montage / mountain 都用同一个 mont- 抓住“突出与组合”的形状感。',
  ],
};

// ─────────────────────────── phos（φῶς / φωτός 光·照亮） ───────────────────────────

const PHOS_COGNATES = ['phosphorus', 'phosphor', 'photon', 'photosynthesis', 'phosphorescent'] as const;

const PHOS_WORDS: DraftWord[] = [
  {
    surface: 'phosphorus',
    pos: 'n',
    cefr: 'C1',
    gloss: '磷；磷元素',
    decomposition: [
      {
        form: 'phosphor',
        lemma: 'φῶς / φωτός',
        type: 'root',
        lang: 'greek',
        coreImage: '光·照亮',
      },
      {
        form: 'us',
        lemma: '-us（拉丁名词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '带光的化学物质',
      },
    ],
    morphemeGloss:
      'phosphor-(φῶς 光、φέρω 携带，字面“带光者”) + -us(拉丁名词尾)：一种能在特定条件下发光的化学元素 → 磷、磷元素',
    mnemonic:
      '化学老师把一小块白色固体放进暗室，它表面慢慢泛出冷光，标签上写着 phosphorus——“带光的元素”就是磷',
    examples: [
      {
        en: 'The chemistry teacher warned students that white phosphorus can ignite if it is left exposed to moist air.',
        zh: '化学老师提醒学生，白磷如果暴露在潮湿空气中可能会自燃。',
      },
    ],
    collocations: ['white phosphorus', 'phosphate and phosphorus', 'phosphorus cycle'],
    synonyms: ['the element P'],
    antonyms: ['non-luminous compound'],
    cognates: PHOS_COGNATES.filter((s) => s !== 'phosphorus'),
    irregularities: [
      'root-teaching-required：phosphorus 是 φῶς / φωτός「光·照亮」根 C1 名词入口——phosphor-(带光者) + -us(拉丁名词尾) 把“磷”还原成“带光的化学物质”，学生由此抓住 phosphor- = 光，并能理解 phosphorescent（发磷光的）为什么也来自同一条光根。',
      '术语边界：phosphorus 是化学元素名称，符号 P，不要与 phosphate（磷酸盐）混淆；phosphorus 本身不等于“磷光”，但其化合物可表现出发光性质。',
      '来源注记：origin=harvest；frequencyRank 40000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 40000,
    difficulty: 2,
  },
  {
    surface: 'phosphor',
    pos: 'n',
    cefr: 'C2',
    gloss: '磷光体；荧光粉',
    decomposition: [
      {
        form: 'phosphor',
        lemma: 'φῶς / φωτός',
        type: 'root',
        lang: 'greek',
        coreImage: '光·照亮',
      },
    ],
    morphemeGloss:
      'phosphor-(φῶς 光、带光者)：受到激发后能发光的材料 → 磷光体、荧光粉',
    mnemonic:
      '旧式电视机屏幕之所以会亮，是因为玻璃内侧涂了一层 phosphor——电子打上去，粉末把电变成可见光',
    examples: [
      {
        en: 'The old television screen glowed because a thin phosphor coating converted electrons into visible light.',
        zh: '老式电视机屏幕会发光，是因为一层薄薄的荧光粉把电子转换成了可见光。',
      },
    ],
    collocations: ['a phosphor coating', 'green phosphor', 'phosphor screen'],
    synonyms: ['fluorescent powder', 'luminescent material'],
    antonyms: ['non-luminescent coating'],
    cognates: PHOS_COGNATES.filter((s) => s !== 'phosphor'),
    irregularities: [
      'root-teaching-required：phosphor 是 φῶς / φωτός「光·照亮」根 C2 名词入口——phosphor- 直接回指“带光者”，学生由此抓住“发光材料”的共同抓手，并能与 phosphorus（磷元素）、phosphorescent（发磷光的）串成一条材料—现象链。',
      '术语边界：phosphor 指能被激发而发光的固体材料，常见于显示屏、夜光涂层和荧光灯；它与 phosphorus（化学元素磷）不同，前者是材料，后者是元素。',
      '来源注记：origin=harvest；frequencyRank 65000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 65000,
    difficulty: 3,
  },
  {
    surface: 'photon',
    pos: 'n',
    cefr: 'C1',
    gloss: '光子；光的量子',
    decomposition: [
      {
        form: 'phot',
        lemma: 'φῶς / φωτός',
        type: 'root',
        lang: 'greek',
        coreImage: '光·照亮',
      },
      {
        form: 'on',
        lemma: '-on（粒子或量子名词尾）',
        type: 'suffix',
        lang: 'other',
        coreImage: '光被切成的一小份',
      },
    ],
    morphemeGloss:
      'phot-(φῶς 光) + -on(粒子名词尾)：光的最小能量单位 → 光子；强调光可以被看成一份一份传播的量子',
    mnemonic:
      '激光笔射出的不是连续的水柱，而像一串一颗颗飞出去的小珠子，物理老师说“每一颗就是一个 photon”',
    examples: [
      {
        en: 'Each flash of the laser released a stream of photons that traveled at the speed of light.',
        zh: '激光的每一次闪光都释放出一串以光速传播的光子。',
      },
    ],
    collocations: ['a photon detector', 'photon energy', 'emit photons'],
    synonyms: ['light quantum'],
    antonyms: ['classical wave only'],
    cognates: PHOS_COGNATES.filter((s) => s !== 'photon'),
    irregularities: [
      'root-teaching-required：photon 是 φῶς / φωτός「光·照亮」根 C1 名词入口——phot-(光) + -on(粒子尾) 把“光子”还原成“光的一小份”，学生由此抓住 phot- = 光，并能与 photosynthesis（利用光合成）形成“光的粒子 vs 光的用途”对照。',
      '术语边界：photon 是物理学概念，指电磁辐射的能量量子；日常说 light 时不需要区分光子，但在量子物理、光学工程语境中 photon 是精确术语。',
      '来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 30000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 30000,
    difficulty: 2,
  },
  {
    surface: 'photosynthesis',
    pos: 'n',
    cefr: 'B2',
    gloss: '光合作用',
    decomposition: [
      {
        form: 'phot',
        lemma: 'φῶς / φωτός',
        type: 'root',
        lang: 'greek',
        coreImage: '光·照亮',
      },
      {
        form: 'synthesis',
        lemma: 'σύνθεσις（合成、组合）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '把简单物质组合成有机物',
      },
    ],
    morphemeGloss:
      'phot-(φῶς 光) + -synthesis(σύνθεσις 合成、组合)：利用光把简单物质合成为有机物 → 光合作用',
    mnemonic:
      '生物老师把绿叶放在透明箱里，灯光一开，气泡开始上升——叶子借光把水和二氧化碳“做饭”，这就是 photosynthesis',
    examples: [
      {
        en: 'In the greenhouse experiment, the leaves produced sugar only when light was available for photosynthesis.',
        zh: '在温室实验中，只有在有光可供光合作用时，叶子才会产生糖分。',
      },
    ],
    collocations: ['carry out photosynthesis', 'the process of photosynthesis', 'rate of photosynthesis'],
    synonyms: ['light-driven synthesis'],
    antonyms: ['respiration'],
    cognates: PHOS_COGNATES.filter((s) => s !== 'photosynthesis'),
    irregularities: [
      'root-teaching-required：photosynthesis 是 φῶς / φωτός「光·照亮」根 B2 名词入口——phot-(光) + synthesis(合成) 把“光合作用”还原成“用光进行合成”，学生由此抓住 phot- = 光，并能理解它为什么属于光根而不是化学里的普通 synthesis。',
      '术语边界：photosynthesis 是植物、藻类和某些细菌把光能转化为化学能的过程，产物通常包括糖类和氧气；它与 cellular respiration（细胞呼吸）方向相反，常成对讲解。',
      '来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 25000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
  {
    surface: 'phosphorescent',
    pos: 'adj',
    cefr: 'C1',
    gloss: '发磷光的；能在黑暗中持续发光的',
    decomposition: [
      {
        form: 'phosphoresc',
        lemma: 'φῶς / φωτός',
        type: 'root',
        lang: 'greek',
        coreImage: '光·照亮',
      },
      {
        form: 'ent',
        lemma: '-ent（形容词尾）',
        type: 'suffix',
        lang: 'other',
        coreImage: '具有发光性质的',
      },
    ],
    morphemeGloss:
      'phosphoresc-(φῶς 光、磷光现象的词干) + -ent(形容词尾)：具有在黑暗中持续发光性质的 → 发磷光的',
    mnemonic:
      '露营时手电筒关掉后，帐篷拉链上的绿色条纹还亮了好几分钟，向导说“那是 phosphorescent tape”——关灯后仍发光，就是这个形容词',
    examples: [
      {
        en: 'After the flashlight was switched off, the safety tape remained visible because it was phosphorescent.',
        zh: '手电筒关掉后，安全胶带仍然可见，因为它会发磷光。',
      },
    ],
    collocations: ['phosphorescent paint', 'a phosphorescent glow', 'phosphorescent material'],
    synonyms: ['glow-in-the-dark', 'luminescent'],
    antonyms: ['non-luminescent', 'reflective only'],
    cognates: PHOS_COGNATES.filter((s) => s !== 'phosphorescent'),
    irregularities: [
      'root-teaching-required：phosphorescent 是 φῶς / φωτός「光·照亮」根 C1 形容词入口——phosphoresc-(发光、磷光) + -ent(形容词尾) 把“发磷光的”还原成“具有持续发光性质的”，学生由此抓住光根，并能与名词 phosphorescence 的词干和 phosphorus 的材料义建立联系。',
      '术语边界：phosphorescent 与 fluorescent 不同——phosphorescent 能在激发停止后继续发光一段时间，fluorescent 通常在激发停止后很快熄灭；两者都属于 luminescence，但持续性不同。',
      '来源注记：origin=claude-fallback，FALLBACK_ROOTS 已登记；frequencyRank 70000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 70000,
    difficulty: 2,
  },
];

const PHOS_CLOZE: DraftCloze[] = [
  {
    wordId: 'phosphorus',
    sentence: 'The chemistry teacher warned students that white ______ can ignite if it is left exposed to moist air.',
  },
  {
    wordId: 'phosphor',
    sentence: 'The old television screen glowed because a thin ______ coating converted electrons into visible light.',
  },
  {
    wordId: 'photon',
    sentence: 'Each flash of the laser released a stream of ______ that traveled at the speed of light.',
  },
  {
    wordId: 'photosynthesis',
    sentence: 'In the greenhouse experiment, the leaves produced sugar only when light was available for ______.',
  },
  {
    wordId: 'phosphorescent',
    sentence: 'After the flashlight was switched off, the safety tape remained visible because it was ______.',
  },
];

const PHOS_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'phosphorus',
    translation: '化学老师提醒学生，白磷如果暴露在潮湿空气中可能会自燃。',
    explanation:
      'white ______ can ignite 与 chemistry teacher 要求填入一个“化学元素”名词；phosphorus 的 phosphor-(带光者) + -us 正好对应元素名称，故选 phosphorus；phosphor 是发光材料，不是元素，photon 是光的量子，photosynthesis 是生物过程，phosphorescent 是形容词，均不能被 white 与 ignite 共同选中。',
  },
  {
    wordId: 'phosphor',
    translation: '老式电视机屏幕会发光，是因为一层薄薄的荧光粉把电子转换成了可见光。',
    explanation:
      'a thin ______ coating converted electrons into visible light 要求填入一个“能把电子变成可见光的涂层材料”名词；phosphor 的词根义“带光者”正好对应荧光粉，故选 phosphor；phosphorus 是化学元素，不能作 coating，photon 是光子，photosynthesis 是过程，phosphorescent 是形容词，四者都不能被 thin coating 选中。',
  },
  {
    wordId: 'photon',
    translation: '激光的每一次闪光都释放出一串以光速传播的光子。',
    explanation:
      'a stream of ______ that traveled at the speed of light 与 laser 要求填入一个“光的粒子或量子”名词；photon 的 phot-(光) + -on(粒子尾) 正好对应“光子”，故选 photon；phosphorus 与 phosphor 是材料，photosynthesis 是过程，phosphorescent 是形容词，均不能被 a stream of 与 speed of light 选中。',
  },
  {
    wordId: 'photosynthesis',
    translation: '在温室实验中，只有在有光可供光合作用时，叶子才会产生糖分。',
    explanation:
      'light was available for ______ 与 leaves produced sugar 要求填入一个“利用光制造糖”的生物过程名词；photosynthesis 的 phot-(光) + synthesis(合成) 正好对应“光合作用”，故选 photosynthesis；photon 是光的粒子，phosphorus 与 phosphor 是材料，phosphorescent 是形容词，均不能被 leaves produced sugar 与 light was available 共同选中。',
  },
  {
    wordId: 'phosphorescent',
    translation: '手电筒关掉后，安全胶带仍然可见，因为它会发磷光。',
    explanation:
      'After the flashlight was switched off 要求填入一个“激发停止后仍能发光”的形容词；phosphorescent 的 phosphoresc-(磷光) + -ent(形容词尾) 正好对应“发磷光的”，故选 phosphorescent；phosphorus 与 phosphor 是名词材料，photon 是名词光子，photosynthesis 是名词过程，四者都不能跟在 because it was 后作表语。',
  },
];

const PHOS_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '光·照亮',
      gloss: '表示光、发光材料、光的粒子以及利用光进行合成或发光的现象',
      hook: 'φῶς 是可见的光，phosphor- 强调“带光/发光”，phot- 进入 photon 与 photosynthesis，-escent 描述持续发光的性质',
      words: ['phosphorus', 'phosphor', 'photon', 'photosynthesis', 'phosphorescent'],
    },
  ],
  memoryHook:
    '把 phos- / phot- 当成“开灯”：phosphorus 是带光的元素，phosphor 是让屏幕亮起的粉末，photon 是光的一小份，photosynthesis 是植物借光做饭，phosphorescent 是关灯后还能亮一阵。',
  analogies: [
    'phosphorus 像会自发光的化学元素，phosphor 像荧光屏上的涂层，photon 像光的子弹，photosynthesis 像植物的太阳能板。',
    '荧光灯一关就暗，磷光胶带关灯后还亮，两者都来自光根，但 phosphorescent 抓住的是“持续发光”。',
  ],
};

// ─────────────────────────── hydr（ὕδωρ / ὕδρα 水·洪流） ───────────────────────────

const HYDR_COGNATES = ['hydrogen', 'hydraulic', 'dehydrate', 'hydrate', 'hydrophobia'] as const;

const HYDR_WORDS: DraftWord[] = [
  {
    surface: 'hydrogen',
    pos: 'n',
    cefr: 'B1',
    gloss: '氢；氢气',
    decomposition: [
      {
        form: 'hydr',
        lemma: 'ὕδωρ / ὕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '水·洪流',
      },
      {
        form: 'gen',
        lemma: '-gène（生成…者）',
        type: 'suffix',
        lang: 'french',
        coreImage: '能够生成水的元素',
      },
    ],
    morphemeGloss:
      'hydr-(ὕδωρ 水) + -gen(-gène 生成…者)：氧化时能生成水的元素 → 氢；名字本身就说明它与水的关系',
    mnemonic:
      '老师把氢气灌进气球，气球立刻向上飞——这种最轻的气体，燃烧后会变成水，所以叫 hydrogen',
    examples: [
      {
        en: 'The balloon rose quickly because it was filled with a gas lighter than air, namely hydrogen.',
        zh: '气球迅速升空，因为它充入了一种比空气轻的气体，也就是氢气。',
      },
    ],
    collocations: ['hydrogen fuel', 'hydrogen atom', 'produce hydrogen'],
    synonyms: ['H', 'hydrogen gas'],
    antonyms: ['oxygen'],
    cognates: HYDR_COGNATES.filter((s) => s !== 'hydrogen'),
    irregularities: [
      'root-teaching-required：hydrogen 是 ὕδωρ / ὕδρα「水·洪流」根 B1 名词入口——hydr-(水) + -gen(生成…者) 把“氢”还原成“生成水的元素”，学生由此抓住 hydr- = 水，并能理解为什么这个看似与水无关的化学词属于水根。',
      '术语边界：hydrogen 既是元素名称，也可指氢气；在能源语境中 hydrogen fuel 指氢燃料，注意它与 water vapor（水蒸气）不是同一概念。',
      '来源注记：origin=harvest；frequencyRank 12000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 12000,
    difficulty: 1,
  },
  {
    surface: 'hydraulic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '液压的；水力的',
    decomposition: [
      {
        form: 'hydr',
        lemma: 'ὕδωρ / ὕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '水·洪流',
      },
      {
        form: 'aulic',
        lemma: '-aulikos（与管或演奏有关的）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '用水管传递力量的装置',
      },
    ],
    morphemeGloss:
      'hydr-(ὕδωρ 水) + -aulic(-aulikos 与管、演奏有关)：用水或液体在管道中传递力量的 → 液压的、水力的',
    mnemonic:
      '汽车维修间里，技师踩一下踏板，千斤顶就靠油液把车顶起——那台机器叫 hydraulic lift，液体像水一样在管子里推动力量',
    examples: [
      {
        en: 'The engineer used a hydraulic lift to raise the bus so the mechanic could inspect its wheels.',
        zh: '工程师用液压升降机把公共汽车抬起，以便机械师检查车轮。',
      },
    ],
    collocations: ['hydraulic system', 'hydraulic pressure', 'hydraulic brake'],
    synonyms: ['fluid-powered', 'water-pressure-driven'],
    antonyms: ['manual', 'pneumatic'],
    cognates: HYDR_COGNATES.filter((s) => s !== 'hydraulic'),
    irregularities: [
      'root-teaching-required：hydraulic 是 ὕδωρ / ὕδρα「水·洪流」根 B2 形容词入口——hydr-(水) + -aulic(与管、演奏有关) 把“液压的”还原成“用水管传递力量的”，学生由此抓住 hydr- = 水，并能理解 hydraulic 不是“氢的”，而是与液体传力有关。',
      '术语边界：hydraulic 现代常指“液压的”，即用油或水等液体传递压力；历史来源与“水管风琴”有关，但教学只需抓住“液体在管中传力”的机械场景。',
      '来源注记：origin=harvest；frequencyRank 30000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 30000,
    difficulty: 2,
  },
  {
    surface: 'dehydrate',
    pos: 'v',
    cefr: 'B2',
    gloss: '使脱水；（食物）脱水',
    decomposition: [
      {
        form: 'de',
        lemma: 'de-（去掉、除去）',
        type: 'prefix',
        lang: 'latin',
        coreImage: '把水拿走',
      },
      {
        form: 'hydr',
        lemma: 'ὕδωρ / ὕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '水·洪流',
      },
      {
        form: 'ate',
        lemma: '-ate（动词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '完成去掉水的动作',
      },
    ],
    morphemeGloss:
      'de-(去掉) + hydr-(水) + -ate(动词尾)：把水去掉 → 使脱水；用于食物时指去除水分以便保存',
    mnemonic:
      '远足包里的苹果片又薄又脆，包装写着 dehydrated fruit——原本多汁的水果被“去水”后能放很久，就是 dehydrate',
    examples: [
      {
        en: 'The dried soup mix was designed to dehydrate quickly so hikers could carry it without extra weight.',
        zh: '这种干汤料被设计成能快速脱水，这样徒步者携带时就不用增加额外重量。',
      },
    ],
    collocations: ['dehydrated food', 'become dehydrated', 'dehydrate the sample'],
    synonyms: ['dry out', 'remove water from'],
    antonyms: ['hydrate', 'moisten'],
    cognates: HYDR_COGNATES.filter((s) => s !== 'dehydrate'),
    irregularities: [
      'root-teaching-required：dehydrate 是 ὕδωρ / ὕδρα「水·洪流」根 B2 动词入口——de-(去掉) + hydr-(水) + -ate(动词尾) 把“脱水”还原成“把水去掉”，学生由此抓住 hydr- = 水，并能与反向动作 hydrate 成对记忆。',
      '术语边界：dehydrate 既可指“使身体或物体失去水分”，也可指“对食物进行脱水加工”；医学语境常用 become dehydrated 表示身体缺水，食品语境常用 dehydrated fruit / vegetables。',
      '来源注记：origin=harvest；frequencyRank 25000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
  {
    surface: 'hydrate',
    pos: 'v',
    cefr: 'C1',
    gloss: '补水；使与水结合',
    decomposition: [
      {
        form: 'hydr',
        lemma: 'ὕδωρ / ὕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '水·洪流',
      },
      {
        form: 'ate',
        lemma: '-ate（动词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '加水或与水结合的动作',
      },
    ],
    morphemeGloss:
      'hydr-(水) + -ate(动词尾)：加水、补水，或让物质与水结合 → 补水；使水合',
    mnemonic:
      '跑完十公里后，教练递来一瓶电解质饮料说“现在要 hydrate”——把失去的水补回去，就是 hydr + ate',
    examples: [
      {
        en: 'Before the long run, the coach told every athlete to hydrate well and bring a bottle of water.',
        zh: '长跑开始前，教练告诉每位运动员要好好补水，并带一瓶水。',
      },
    ],
    collocations: ['hydrate the body', 'stay hydrated', 'hydrate the soil'],
    synonyms: ['water', 'moisten', 'supply with water'],
    antonyms: ['dehydrate', 'dry out'],
    cognates: HYDR_COGNATES.filter((s) => s !== 'hydrate'),
    irregularities: [
      'root-teaching-required：hydrate 是 ὕδωρ / ὕδρα「水·洪流」根 C1 动词入口——hydr-(水) + -ate(动词尾) 把“补水”还原成“加水或与水结合”，学生由此抓住 hydr- = 水，并能与 dehydrate 形成“加水 vs 去水”的反向对照。',
      '术语边界：hydrate 作动词既可指“给身体补水”，也可指化学中的“水合”，即物质与水结合；日常运动语境多用 stay hydrated / hydrate well，化学语境才强调水合反应。',
      '来源注记：origin=harvest；frequencyRank 28000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 28000,
    difficulty: 2,
  },
  {
    surface: 'hydrophobia',
    pos: 'n',
    cefr: 'C1',
    gloss: '恐水症；狂犬病',
    decomposition: [
      {
        form: 'hydr',
        lemma: 'ὕδωρ / ὕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '水·洪流',
      },
      {
        form: 'phobia',
        lemma: 'φοβία（恐惧）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '对水产生恐惧',
      },
    ],
    morphemeGloss:
      'hydr-(ὕδωρ 水) + -phobia(φοβία 恐惧)：对水产生恐惧 → 恐水症；医学上常作为狂犬病的旧称或典型症状',
    mnemonic:
      '医生看到病人一见水就喉头痉挛，立刻想到狂犬病——那种“怕水”的症状叫 hydrophobia，hydr- 是水，phobia 是怕',
    examples: [
      {
        en: 'The doctor suspected rabies when the patient became afraid to swallow water, a sign of hydrophobia.',
        zh: '当病人变得害怕吞水时，医生怀疑是狂犬病，这是恐水症的征象。',
      },
    ],
    collocations: ['symptoms of hydrophobia', 'a case of hydrophobia', 'fear of water'],
    synonyms: ['rabies', 'fear of water'],
    antonyms: ['hydrophilia'],
    cognates: HYDR_COGNATES.filter((s) => s !== 'hydrophobia'),
    irregularities: [
      'root-teaching-required：hydrophobia 是 ὕδωρ / ὕδρα「水·洪流」根 C1 名词入口——hydr-(水) + -phobia(恐惧) 把“恐水症”还原成“对水产生恐惧”，学生由此抓住 hydr- = 水，并能理解为什么这个看似心理恐惧的词属于水根。',
      '医学语义：hydrophobia 字面是“恐水症”，在医学史上常作为狂犬病的名称或典型症状；本卡 gloss 同列“恐水症；狂犬病”，讲解以恐水症状连接狂犬病。',
      '术语边界：hydrophobia 与普通 aquaphobia（怕水）不同，前者是狂犬病相关的医学症状或旧称，后者是心理层面的恐水；考试与医学语境不要混用。',
      '来源注记：origin=harvest；frequencyRank 60000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
];

const HYDR_CLOZE: DraftCloze[] = [
  {
    wordId: 'hydrogen',
    sentence: 'The balloon rose quickly because it was filled with a gas lighter than air, namely ______.',
  },
  {
    wordId: 'hydraulic',
    sentence: 'The engineer used a ______ lift to raise the bus so the mechanic could inspect its wheels.',
  },
  {
    wordId: 'dehydrate',
    sentence: 'The hiker felt dizzy after failing to drink water, so the guide said he had begun to ______.',
  },
  {
    wordId: 'hydrate',
    sentence: 'Before the long run, the coach told every athlete to ______ well and bring a bottle of water.',
  },
  {
    wordId: 'hydrophobia',
    sentence: 'The doctor suspected rabies when the patient became afraid to swallow water, a sign of ______.',
  },
];

const HYDR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'hydrogen',
    translation: '气球迅速升空，因为它充入了一种比空气轻的气体，也就是氢气。',
    explanation:
      'a gas lighter than air, namely ______ 要求填入一个“比空气轻的气体”名称；hydrogen 的 hydr-(水) + -gen(生成…者) 正好对应元素名称，故选 hydrogen；hydraulic、dehydrate、hydrate、hydrophobia 都不是气体名称，也不能跟在 namely 后作 balloon 充入物。',
  },
  {
    wordId: 'hydraulic',
    translation: '工程师用液压升降机把公共汽车抬起，以便机械师检查车轮。',
    explanation:
      'used a ______ lift to raise the bus 要求填入一个“利用液体压力抬升”的机械装置形容词；hydraulic 的 hydr-(水) + -aulic(与管有关) 正好对应“液压的”，故选 hydraulic；hydrogen 是气体，dehydrate 与 hydrate 是动词，hydrophobia 是疾病名词，四者都不能修饰 lift。',
  },
  {
    wordId: 'dehydrate',
    translation: '这名徒步者因为没喝水而感到头晕，所以向导说他已经开始脱水。',
    explanation:
      'failed to drink water 与 felt dizzy 要求填入一个“身体失去水分”的动词；dehydrate 的 de-(去掉) + hydr-(水) + -ate 正好对应“脱水”，故选 dehydrate；hydrate 表示补水，与 failed to drink 的语境相反，hydraulic 是形容词，hydrogen 是气体，hydrophobia 是疾病，均不能跟在 begun to 后作身体状态动词。',
  },
  {
    wordId: 'hydrate',
    translation: '长跑开始前，教练告诉每位运动员要好好补水，并带一瓶水。',
    explanation:
      'Before the long run 与 bring a bottle of water 要求填入一个“补水”的动词；hydrate 的 hydr-(水) + -ate 正好对应“补水”，故选 hydrate；dehydrate 是脱水，与运动前准备相反，hydraulic 是形容词，hydrogen 是气体，hydrophobia 是疾病，均不能被 coach told every athlete to 选中。',
  },
  {
    wordId: 'hydrophobia',
    translation: '当病人变得害怕吞水时，医生怀疑是狂犬病，这是恐水症的征象。',
    explanation:
      'suspected rabies 与 afraid to swallow water 要求填入一个“狂犬病相关、对水恐惧”的疾病名词；hydrophobia 的 hydr-(水) + -phobia(恐惧) 正好对应“恐水症”，故选 hydrophobia；hydrogen 是气体，hydraulic 是形容词，dehydrate 与 hydrate 是动词，四者都不能作 rabies 的同位症状名称。',
  },
];

const HYDR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '水·洪流',
      gloss: '表示水、含水或缺水状态、液体传力以及与水有关的恐惧或反应',
      hook: 'ὕδωρ 是水，hydr- 进入 hydrogen、hydraulic、hydrate、dehydrate 和 hydrophobia，看到它先找“水”',
      words: ['hydrogen', 'hydraulic', 'dehydrate', 'hydrate', 'hydrophobia'],
    },
  ],
  memoryHook:
    'hydr- 一出现就先找“水”：hydrogen 是能生成水的元素，hydraulic 是用水或油传力，hydrate 是加水，dehydrate 是去水，hydrophobia 是对水产生恐惧。',
  analogies: [
    'hydrate 像给植物浇水，dehydrate 像把水果晒成干，hydraulic 像用水管推动机器，hydrophobia 像狂犬病患者见到水就害怕。',
    '同一个水根可以进入化学、机械、运动和医学四个场景，只要先抓住“水”就能把五词串起来。',
  ],
};

// ─────────────────────────── 组装 BatchDraft ───────────────────────────

const DEM_DRAFT: BatchDraft = {
  rootId: 'dem',
  words: DEM_WORDS,
  cloze: DEM_CLOZE,
  clozeNotes: DEM_CLOZE_NOTES,
  rootMemory: DEM_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'dem 只取 δῆμος「民众·人口」义，endemic / epidemic / pandemic / demography / demonym 按人群范围与记录方式展开，与 dem-build（δέμω 建造）严格分家。',
  },
};

const DEM_BUILD_DRAFT: BatchDraft = {
  rootId: 'dem-build',
  words: DEM_BUILD_WORDS,
  cloze: DEM_BUILD_CLOZE,
  clozeNotes: DEM_BUILD_CLOZE_NOTES,
  rootMemory: DEM_BUILD_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'dem-build 只取 δέμω / δῶμα / δομή「建造·筑成」义，五词全部 Claude 补并走拉丁 domus 同源链，decomposition 用英语词干回指 δέμω / δῶμα，与 δῆμος 民众根互不串讲。',
  },
};

const MONT_DRAFT: BatchDraft = {
  rootId: 'mont',
  words: MONT_WORDS,
  cloze: MONT_CLOZE,
  clozeNotes: MONT_CLOZE_NOTES,
  rootMemory: MONT_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'mont 只取 mons / montis「山峦·峰」义，mountain / mount 按 settle 先例用英语词干回指 mons / montis，montane / montage / piedmont 展示山地环境、装配与山脚地带。',
  },
};

const PHOS_DRAFT: BatchDraft = {
  rootId: 'phos',
  words: PHOS_WORDS,
  cloze: PHOS_CLOZE,
  clozeNotes: PHOS_CLOZE_NOTES,
  rootMemory: PHOS_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'phos 只取 φῶς / φωτός「光·照亮」义，phosphorus / phosphor 讲发光材料，photon / photosynthesis / phosphorescent 由 Claude 补入光根并保持词源口径一致。',
  },
};

const HYDR_DRAFT: BatchDraft = {
  rootId: 'hydr',
  words: HYDR_WORDS,
  cloze: HYDR_CLOZE,
  clozeNotes: HYDR_CLOZE_NOTES,
  rootMemory: HYDR_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'hydr 只取 ὕδωρ / ὕδρα「水·洪流」义，hydrogen / hydraulic / dehydrate / hydrate / hydrophobia 覆盖元素、机械、补水与恐水症，hydrophobia 讲解为狂犬病相关恐水症状。',
  },
};

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-48',
  drafts: [DEM_DRAFT, DEM_BUILD_DRAFT, MONT_DRAFT, PHOS_DRAFT, HYDR_DRAFT],
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-08',
  note: 'D15 M4 wave-8 组起草：dem/dem-build/mont/phos/hydr',
};
