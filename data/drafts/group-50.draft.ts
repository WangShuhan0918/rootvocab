import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-8 组草稿 group-50：
 * ge（γῆ / γαῖα / γεω- 大地·土地）· lith（λίθος 石头·岩）·
 * zo（ζῶ / ζῷον 动物·生灵）· gran（grānum 谷粒·颗粒）·
 * heli（ἥλιος 太阳·日光）。
 *
 * 台账行段：data/candidates/selected.ts 1804–1837；surface / pos / cefr 逐字抄录。
 * 本文件只含语义层；发音、词源引文、签署状态与来源由后续证据层和签署步骤补齐。
 * difficulty 只用 1–3；draftedAt / draftedBy 为字面常量。
 *
 * 红线自查：
 * - Neolithic 在 surface 与例句中保持大写，cloze / clozeNotes.wordId 写小写 'neolithic'。
 * - ge 与 lith 五词均全池内 harvest；zoophyte 为台账登记的 claude-fallback，
 *   zōon + phyton「动植体」，其余 zo 词为池内 harvest；Mesozoic / zoomorphism 不回填。
 * - gran 五词均全池内 harvest；heli 五词均全池内 harvest；helium 采用「太阳中先发现
 *   的元素」词源故事。
 * - 本组 25 词为本波新根词，在已落盘词表中无同根词，因此 cognates 默认只取本根
 *   5 词中其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── ge（γῆ / γαῖα / γεω- 大地·土地） ───────────────────────────

const GE_COGNATES = ['geography', 'geometry', 'geology', 'geocentric', 'geophysics'] as const;

const GE_WORDS: DraftWord[] = [
  {
    surface: 'geography',
    pos: 'n',
    cefr: 'B1',
    gloss: '地理学；地形',
    decomposition: [
      {
        form: 'geograph',
        lemma: 'γῆ / γαῖα / γεω-',
        type: 'root',
        lang: 'greek',
        coreImage: '大地·土地',
      },
      { form: 'y', lemma: '-ia（抽象学科名词尾）', type: 'suffix', lang: 'greek', coreImage: '关于大地的书写与描述' },
    ],
    morphemeGloss:
      'geograph-(γῆ「大地、土地」的组合词干) + -y(-ia 学科名词尾)：以文字描述大地 → 地理学、地形',
    mnemonic:
      '旅行前打开地图，先看海岸线、山脉和城市分布——把大地“写”清楚的学科就是 geography',
    examples: [
      {
        en: 'Her geography project compared how rainfall shapes farming in three different regions.',
        zh: '她的地理项目比较了降雨如何影响三个不同地区的农业。',
      },
    ],
    collocations: ['study geography', 'human geography', 'the geography of the region'],
    synonyms: ['earth science', 'the study of places'],
    antonyms: ['astronomy'],
    cognates: GE_COGNATES.filter((s) => s !== 'geography'),
    irregularities: [
      'root-teaching-required：geography 是 γῆ「大地」根 B1 名词入口——geo-(大地) + -graph(书写、描述) + -y(学科名词尾) 把“地理学”还原成“描述大地”，学生由此抓住 ge- = 大地，再进 geometry / geology / geocentric / geophysics 就有共同抓手。',
      '词源引文：cache 原文明写 γεωγραφία = γῆ「earth」+ γράφω「write」。',
      '词频注记：frequencyRank 2600 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 2600,
    difficulty: 2,
  },
  {
    surface: 'geometry',
    pos: 'n',
    cefr: 'B1',
    gloss: '几何学；几何形状',
    decomposition: [
      {
        form: 'geometr',
        lemma: 'γῆ / γαῖα / γεω-',
        type: 'root',
        lang: 'greek',
        coreImage: '大地·土地',
      },
      { form: 'y', lemma: '-ia（测量·学科名词尾）', type: 'suffix', lang: 'greek', coreImage: '对大地的测量' },
    ],
    morphemeGloss:
      'geometr-(γῆ「大地、土地」+ μέτρον「测量」的组合词干) + -y(学科名词尾)：测量大地的学问 → 几何学；引申为图形与形状',
    mnemonic:
      '古埃及人在尼罗河泛滥后重新丈量田地，测长度和角度——从“量地”开始的数学就是 geometry',
    examples: [
      {
        en: 'In geometry class, we used a compass to draw perfect circles for the roof design.',
        zh: '在几何课上，我们用圆规为屋顶设计画出完美的圆。',
      },
    ],
    collocations: ['study geometry', 'plane geometry', 'the geometry of the building'],
    synonyms: ['shape mathematics', 'geometric calculation'],
    antonyms: ['arithmetic'],
    cognates: GE_COGNATES.filter((s) => s !== 'geometry'),
    irregularities: [
      'root-teaching-required：geometry 是 γῆ「大地」根 B1 名词入口——geometr-(量地) + -y(学科名词尾) 把“几何学”还原成“测量土地”，学生由此抓住 ge- 不只出现在地理词里，还进入数学史，再进 geography / geology / geocentric / geophysics 就有共同抓手。',
      '词源引文：cache 原文明写 γεωμετρία = γῆ「earth, land, country」+ -μετρία「measurement」。',
      '术语边界：geometry 的核心是“测量与形状”；不要只记成“图形”，否则地理测量和三维结构的用法会漏掉。',
      '词频注记：frequencyRank 4200 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 4200,
    difficulty: 2,
  },
  {
    surface: 'geology',
    pos: 'n',
    cefr: 'C1',
    gloss: '地质学；地质情况',
    decomposition: [
      {
        form: 'geolog',
        lemma: 'γῆ / γαῖα / γεω-',
        type: 'root',
        lang: 'greek',
        coreImage: '大地·土地',
      },
      { form: 'y', lemma: '-logia（…学、…研究）', type: 'suffix', lang: 'greek', coreImage: '关于大地物质的研究' },
    ],
    morphemeGloss:
      'geolog-(γεω-「大地」) + -logia(-logos「研究、论述」)：研究大地构成与变化的学科 → 地质学',
    mnemonic:
      '登山时捡到一块分层岩石，向导说它记录了火山、冰川和海退的历史——读岩石的学问叫 geology',
    examples: [
      {
        en: 'The team used geology reports to decide where the mine would cause the least damage.',
        zh: '团队利用地质学报告决定矿井设在哪里造成的破坏最小。',
      },
    ],
    collocations: ['study geology', 'marine geology', 'the geology of the site'],
    synonyms: ['earth science', 'the science of rocks'],
    antonyms: ['meteorology'],
    cognates: GE_COGNATES.filter((s) => s !== 'geology'),
    irregularities: [
      'root-teaching-required：geology 是 γῆ「大地」根 C1 名词入口——geo-(大地) + -logy(研究) 把“地质学”还原成“研究大地物质”，学生由此抓住 geo- = 与地球有关，再进 geography / geometry / geocentric / geophysics 就有共同抓手。',
      '词源引文：cache 原文明写 geo + logy，geo- = earth，-logia = the study of。',
      '术语边界：geology 研究岩石、地层、构造与地球历史；meteorology 研究天气，不要混成一门学科。',
      '词频注记：frequencyRank 8400 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 8400,
    difficulty: 3,
  },
  {
    surface: 'geocentric',
    pos: 'adj',
    cefr: 'C1',
    gloss: '以地球为中心的',
    decomposition: [
      {
        form: 'geo',
        lemma: 'γῆ / γαῖα / γεω-',
        type: 'root',
        lang: 'greek',
        coreImage: '大地·地球',
      },
      { form: 'centric', lemma: '-kentrikos（以…为中心的）', type: 'suffix', lang: 'greek', coreImage: '以地球为参照中心' },
    ],
    morphemeGloss:
      'geo-(γῆ「地球」) + -centric(-kentrikos 以…为中心的)：把地球放在中心的 → 以地球为中心的',
    mnemonic:
      '古代观星者站在广场上，感觉太阳和群星都绕着脚下地面转——那种直觉世界观就是 geocentric 模型',
    examples: [
      {
        en: 'Before Copernicus, the geocentric model placed the Earth at the center of the universe.',
        zh: '在哥白尼之前，地心模型把地球放在宇宙中心。',
      },
    ],
    collocations: ['geocentric model', 'geocentric coordinates', 'a geocentric view'],
    synonyms: ['Earth-centered'],
    antonyms: ['heliocentric'],
    cognates: GE_COGNATES.filter((s) => s !== 'geocentric'),
    irregularities: [
      'root-teaching-required：geocentric 是 γῆ「地球」根 C1 形容词入口——geo-(地球) + -centric(以…为中心的) 把“地心的”还原成“以地球为中心”，学生由此抓住 geo- 可与方向、坐标和宇宙模型组合，再进 geography / geometry / geology / geophysics 就有共同抓手。',
      '词源引文：cache 词源条目给出 geo- + -centric 的附加构词结构。',
      '术语边界：geocentric 是“以地球为中心”，heliocentric 是“以太阳为中心”；两者互为对立模型，不是同义词。',
      '词频注记：frequencyRank 35000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 35000,
    difficulty: 3,
  },
  {
    surface: 'geophysics',
    pos: 'n',
    cefr: 'C1',
    gloss: '地球物理学；地球的物理性质研究',
    decomposition: [
      {
        form: 'geophys',
        lemma: 'γῆ / γαῖα / γεω-',
        type: 'root',
        lang: 'greek',
        coreImage: '大地·地球',
      },
      { form: 'ics', lemma: '-ika（学科·领域名词尾）', type: 'suffix', lang: 'greek', coreImage: '用物理方法研究地球' },
    ],
    morphemeGloss:
      'geophys-(geo-「地球」+ physikos「自然的」的组合词干) + -ics(学科名词尾)：用物理方法研究地球的学科 → 地球物理学',
    mnemonic:
      '地震仪记录地下传来的波，科学家据此推断地幔和岩石圈——用物理手段“体检地球”就是 geophysics',
    examples: [
      {
        en: 'Satellite data has made geophysics more precise when scientists map hidden faults.',
        zh: '卫星数据使科学家绘制隐伏断层时的地球物理学更精确。',
      },
    ],
    collocations: ['study geophysics', 'satellite geophysics', 'a geophysics experiment'],
    synonyms: ['earth physics', 'physical earth science'],
    antonyms: ['geography'],
    cognates: GE_COGNATES.filter((s) => s !== 'geophysics'),
    irregularities: [
      'root-teaching-required：geophysics 是 γῆ「地球」根 C1 名词入口——geophys-(地球物理) + -ics(学科) 把“地球物理学”还原成“以物理方法研究地球”，学生由此看到 geo- 能与不同科学分支复合，再进 geography / geometry / geology / geocentric 就有共同抓手。',
      '词源引文：cache 词源条目给出 geo- + physics 的附加构词结构。',
      '术语边界：geophysics 偏向重力、地震、磁性、热流等物理测量；geology 更偏岩石与地层，两者交叉但不完全相同。',
      '词频注记：frequencyRank 46000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 46000,
    difficulty: 3,
  },
];

const GE_CLOZE: DraftCloze[] = [
  {
    wordId: 'geography',
    sentence: 'Our lesson combined maps, climate charts, and population data in a subject called ______.',
  },
  {
    wordId: 'geometry',
    sentence: 'The carpenter checked the angle and length of each beam before starting the ______.',
  },
  {
    wordId: 'geology',
    sentence: 'After the rockfall, specialists studied the cliff layers and filed a report on the local ______.',
  },
  {
    wordId: 'geocentric',
    sentence: 'The old textbook described a universe in which every planet followed an ______ pattern.',
  },
  {
    wordId: 'geophysics',
    sentence: 'Scientists recorded underground waves with sensors to measure the physical properties of the planet, a method used in ______.',
  },
];

const GE_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'geography',
    translation: '我们的课程把地图、气候图和人口数据结合起来，这门学科叫地理学。',
    explanation:
      'maps, climate charts, and population data 指向对地球表面现象的描述；a subject called ______ 要求填学科名称，geo-(γῆ 大地) + -graph(书写、描述) + -y(学科尾) 即“地理学”，故选 geography；geometry 是数学中的测量与形状，geology 研究岩石与地层，geocentric 是形容词，geophysics 偏向地球物理测量，均不能由“地图、气候、人口”这一学科场景选中。',
  },
  {
    wordId: 'geometry',
    translation: '木匠在开始做几何加工前检查了每根横梁的角度和长度。',
    explanation:
      'angle and length 直接给出“角度与长度”的测量语境；the ______ 要求名词，geometr-(量地、测量) + -y(学科名词尾) 即“几何学”，故选 geometry；geography 研究地域分布，geology 研究岩石，geocentric 是形容词，geophysics 是地球物理测量，词义或词性都不合。',
  },
  {
    wordId: 'geology',
    translation: '落石发生后，专家研究了悬崖岩层，并提交了当地地质情况报告。',
    explanation:
      'rockfall 与 cliff layers 提供岩石、地层线索；a report on the local ______ 要求填与岩层研究相关的名词，geo-(大地) + -logy(研究) 即“地质学”，故选 geology；geography 与地形地图有关但不聚焦岩层，geometry 是形状与测量，geocentric 是形容词，geophysics 偏向物理场测量，均不合。',
  },
  {
    wordId: 'geocentric',
    translation: '旧教材描述的宇宙中，每颗行星都遵循一种以地球为中心的运行模式。',
    explanation:
      'the old textbook 与 every planet followed 提示旧宇宙模型；an ______ pattern 要形容词修饰 pattern，geo-(地球) + -centric(以…为中心的) 即“地心的”，故选 geocentric；geography / geology / geophysics 都是名词，不能修饰 pattern，geometry 虽可作名词但与“行星绕地球”的模型无直接对应。',
  },
  {
    wordId: 'geophysics',
    translation: '科学家用传感器记录地下波，以测量这颗行星的物理性质，这种方法用于地球物理学。',
    explanation:
      'underground waves、sensors 与 physical properties of the planet 构成物理测量场景；a method used in ______ 要求填“以物理方法研究地球”的领域，geo-(地球) + phys-(自然、物理) + -ics(学科) 即“地球物理学”，故选 geophysics；geography 是描述地球表面，geology 偏岩石与地层，geometry 是形状测量，geocentric 是形容词，均不能准确涵盖“地下波 + 物理测量”。',
  },
];

const GE_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '描述大地',
      gloss: 'γῆ 大地 + γράφειν 书写 → 地理学、地形',
      hook: '用地图解释一座城市的海岸、山脉和人口分布',
      words: ['geography'],
    },
    {
      sense: '测量大地',
      gloss: 'γῆ 土地 + μέτρον 测量 → 几何学',
      hook: '木匠用角度和长度检查梁柱是否笔直',
      words: ['geometry'],
    },
    {
      sense: '研究大地',
      gloss: 'γεω- 地球 + -logia 研究 → 地质学',
      hook: '从悬崖分层岩石读出火山与冰川的历史',
      words: ['geology'],
    },
    {
      sense: '以地球为中心',
      gloss: 'γῆ 地球 + -centric 以…为中心 → 地心的',
      hook: '古人站在广场上感觉群星绕脚下运转',
      words: ['geocentric'],
    },
    {
      sense: '地球的物理',
      gloss: 'γεω- 地球 + physikos 自然、物理 → 地球物理学',
      hook: '地震仪用地下波给地球做“体检”',
      words: ['geophysics'],
    },
  ],
  memoryHook:
    'γῆ 大地·土地：把大地写下来是 geography，测量大地形成 geometry，研究大地物质是 geology，把地球放在宇宙中心是 geocentric，用物理手段观察地球则是 geophysics——五词都从“大地、地球”生长出来。',
  analogies: [
    'geography 与 geology 都研究地球，但一个重点在表面现象与空间分布，一个重点在岩石、地层与地球历史。',
    'geometry 与 geophysics 都会用到测量：geometry 测量形状与空间关系，geophysics 测量重力、地震波和磁场。',
    'geocentric 与 heliocentric 是中心之争：geo- 把地球放中心，helio- 把太阳放中心。',
    'ge- 与 lapid-（拉丁 lapis 石头）不是同一根：前者是“大地、地球”，后者是“石块、宝石”，不要混成同一族。',
  ],
};

// ─────────────────────────── lith（λίθος 石头·岩） ───────────────────────────

const LITH_COGNATES = ['monolith', 'Neolithic', 'megalith', 'lithography', 'lithic'] as const;

const LITH_WORDS: DraftWord[] = [
  {
    surface: 'monolith',
    pos: 'n',
    cefr: 'C1',
    gloss: '独石；整块巨石柱',
    decomposition: [
      { form: 'mono', lemma: 'μόνος（单一的）', type: 'prefix', lang: 'greek', coreImage: '单独一块' },
      {
        form: 'monolith',
        lemma: 'λίθος',
        type: 'root',
        lang: 'greek',
        coreImage: '石头·岩',
      },
    ],
    morphemeGloss:
      'mono-(μόνος 单一的) + monolith-(λίθος「石头」的组合词干)：由单独一块石头构成的巨物 → 独石、整块巨石柱',
    mnemonic:
      '博物馆庭院中央立着一根从山顶整块凿出的高柱，没有拼接缝隙——一整块石柱就是 monolith',
    examples: [
      {
        en: 'The ancient monolith stood at the edge of the desert, quarried from a single block of stone.',
        zh: '那座古代独石立在沙漠边缘，由一整块石头凿成。',
      },
    ],
    collocations: ['a granite monolith', 'a towering monolith', 'the monument is a monolith'],
    synonyms: ['single-block pillar', 'menhir'],
    antonyms: ['assemblage'],
    cognates: LITH_COGNATES.filter((s) => s !== 'monolith'),
    irregularities: [
      'root-teaching-required：monolith 是 λίθος「石头」根 C1 名词入口——mono-(单一) + lith-(石头) 把“独石”还原成“一块石头”，学生由此抓住 lith- = 石头，再进 Neolithic / megalith / lithography / lithic 就有共同抓手。',
      '词源引文：cache 原文明写 monolithus = μονόλιθος「made from a single block of stone」。',
      '术语边界：monolith 强调“一整块”，不是普通的巨石；整块纪念碑也常引申为“庞大而难撼动的机构”。',
      '词频注记：frequencyRank 26000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 26000,
    difficulty: 3,
  },
  {
    surface: 'Neolithic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '新石器时代的',
    decomposition: [
      { form: 'neo', lemma: 'νέος（新的）', type: 'prefix', lang: 'greek', coreImage: '新的' },
      {
        form: 'neolith',
        lemma: 'λίθος',
        type: 'root',
        lang: 'greek',
        coreImage: '石头·岩',
      },
      { form: 'ic', lemma: '-ikos（…的）', type: 'suffix', lang: 'greek', coreImage: '与新石器时期有关的' },
    ],
    morphemeGloss:
      'neo-(νέος 新的) + lith-(λίθος「石头」) + -ic(-ikos …的)：石器技术进入新阶段的 → 新石器时代的',
    mnemonic:
      '考古展把磨光石斧和陶罐放在玻璃柜里，标签写着 Neolithic——石器不再是粗糙的，而进入“新”阶段',
    examples: [
      {
        en: 'Archaeologists dated the polished stone tools to the Neolithic period and linked them to early farming villages.',
        zh: '考古学家把这些磨制石器定年为新石器时代，并把它们与早期农耕村落联系起来。',
      },
    ],
    collocations: ['Neolithic period', 'Neolithic settlement', 'Neolithic tools'],
    synonyms: ['New Stone Age'],
    antonyms: ['Paleolithic'],
    cognates: LITH_COGNATES.filter((s) => s !== 'Neolithic'),
    irregularities: [
      'root-teaching-required：Neolithic 是 λίθος「石头」根 C1 形容词入口——neo-(新的) + lith-(石头) + -ic(…的) 把“新石器时代的”还原成“新的石器阶段”，学生由此抓住 Neolithic 中的 lith-，并看到大写词只改变 surface，不改变词根教学价值。',
      '词源引文：cache 原文明写 neo- + -lithic，并说明它是三时代体系中的术语。',
      '术语边界：Neolithic 的 N 必须大写；cloze / wordId 写小写 neolithic。它指“新石器时代”，不是一般意义上的“现代”。',
      '词频注记：frequencyRank 30000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
  {
    surface: 'megalith',
    pos: 'n',
    cefr: 'C1',
    gloss: '巨石；巨石建筑构件',
    decomposition: [
      { form: 'mega', lemma: 'μέγας（大的）', type: 'prefix', lang: 'greek', coreImage: '巨大的' },
      {
        form: 'megalith',
        lemma: 'λίθος',
        type: 'root',
        lang: 'greek',
        coreImage: '石头·岩',
      },
    ],
    morphemeGloss:
      'mega-(μέγας 大的) + megalith-(λίθος「石头」的组合词干)：巨大的石头或巨石结构 → 巨石、巨石建筑构件',
    mnemonic:
      '站在史前石圈下抬头，单块石头要十几人才能围抱——那种尺度惊人的巨石就是 megalith',
    examples: [
      {
        en: 'The archaeologists walked among the megaliths and wondered how a farming community moved such massive stones.',
        zh: '考古学家穿行在巨石之间，想知道农耕社群如何搬运如此庞大的石头。',
      },
    ],
    collocations: ['ancient megaliths', 'a megalithic tomb', 'move a megalith'],
    synonyms: ['giant stone', 'huge stone monument'],
    antonyms: ['pebble'],
    cognates: LITH_COGNATES.filter((s) => s !== 'megalith'),
    irregularities: [
      'root-teaching-required：megalith 是 λίθος「石头」根 C1 名词入口——mega-(大的) + lith-(石头) 把“巨石”还原成“大石头”，学生由此抓住 meg- + lith- 的组合能力，再进 monolith / Neolithic / lithography / lithic 就有共同抓手。',
      '词源引文：cache 原文明写 mega = ‘very large, great’，lith = ‘stone’，整体源自 λίθος「stone」。',
      '术语边界：megalith 可指单块巨石，也常泛指巨石墓、石圈等巨石建筑；monolith 强调“一整块”，megalith 强调“体积巨大”。',
      '词频注记：frequencyRank 40000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 40000,
    difficulty: 3,
  },
  {
    surface: 'lithography',
    pos: 'n',
    cefr: 'C1',
    gloss: '平版印刷；石版印刷术',
    decomposition: [
      {
        form: 'lithograph',
        lemma: 'λίθος',
        type: 'root',
        lang: 'greek',
        coreImage: '石头·岩',
      },
      { form: 'y', lemma: '-graphia（书写、复制的技术）', type: 'suffix', lang: 'greek', coreImage: '在石面上写印图像' },
    ],
    morphemeGloss:
      'lithograph-(λίθος「石头」+ γράφειν「写」的组合词干) + -y(技术名词尾)：在石面上写印图文 → 平版印刷、石版印刷术',
    mnemonic:
      '版画课上，学生在光滑石板上用油性笔画图，涂墨后一压就印出作品——靠“石面写字”复制图像的是 lithography',
    examples: [
      {
        en: 'The poster was reproduced by lithography, so every copy carried the fine grain of the original stone plate.',
        zh: '这张海报是用平版印刷复制的，所以每一张都保留了原石版的细腻颗粒。',
      },
    ],
    collocations: ['color lithography', 'print by lithography', 'stone lithography'],
    synonyms: ['stone printing', 'planographic printing'],
    antonyms: ['digital printing'],
    cognates: LITH_COGNATES.filter((s) => s !== 'lithography'),
    irregularities: [
      'root-teaching-required：lithography 是 λίθος「石头」根 C1 名词入口——lithograph-(石面书写) + -y(技术尾) 把“平版印刷”还原成“在石头上写印”，学生由此看到 lith- 不只指岩石实体，还进入艺术与印刷技术，再进 monolith / Neolithic / megalith / lithic 就有共同抓手。',
      '词源引文：cache 原文明写 λίθος「stone」+ γράφειν「to write」，并说明印刷面最初是石灰石。',
      '术语边界：lithography 原指石版平印，现也用于在金属版上进行的平版工艺；不要与浮雕、凹版印刷混称。',
      '词频注记：frequencyRank 52000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 52000,
    difficulty: 3,
  },
  {
    surface: 'lithic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '石头的；石制的；与石器时代有关的',
    decomposition: [
      {
        form: 'lith',
        lemma: 'λίθος',
        type: 'root',
        lang: 'greek',
        coreImage: '石头·岩',
      },
      { form: 'ic', lemma: '-ikos（…的）', type: 'suffix', lang: 'greek', coreImage: '具有石头性质的' },
    ],
    morphemeGloss:
      'lith-(λίθος「石头」) + -ic(-ikos …的)：属于石头或石制物的 → 石头的、石制的；在考古语境中也与石器时代相关',
    mnemonic:
      '地质箱里标着“lithic layer”的抽屉装满石片，提醒学生这层是石制工具留下的痕迹——石头的形容词就是 lithic',
    examples: [
      {
        en: 'The team compared the sharpness of lithic flakes to learn which tools had been used for hide scraping.',
        zh: '团队比较石片的锋利程度，以了解哪些工具曾用于刮皮。',
      },
    ],
    collocations: ['lithic flakes', 'lithic artifacts', 'lithic raw material'],
    synonyms: ['stony', 'stone-made'],
    antonyms: ['metallic'],
    cognates: LITH_COGNATES.filter((s) => s !== 'lithic'),
    irregularities: [
      'root-teaching-required：lithic 是 λίθος「石头」根 C1 形容词入口——lith-(石头) + -ic(…的) 把“石头的”还原成直接的“石质的”，学生由此看到最短的 lith- 组合形式，并能反向理解 monolith / megalith / lithography。',
      '词源引文：cache 词源条目给出 lith + ic 的附加构词结构。',
      '术语边界：lithic 既可以描述“石制的”，也常出现在考古学“lithic industry / lithic assemblage”中；它是形容词，不能像 monolith 一样单独作巨石名称。',
      '词频注记：frequencyRank 58000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 58000,
    difficulty: 3,
  },
];

const LITH_CLOZE: DraftCloze[] = [
  {
    wordId: 'monolith',
    sentence: 'At the ruined temple entrance, visitors were dwarfed by a single ______ cut from pale sandstone.',
  },
  {
    wordId: 'neolithic',
    sentence: 'The archaeologist identified the polished axe as a tool from the ______ period.',
  },
  {
    wordId: 'megalith',
    sentence: 'The farmers who built the stone circle had to transport each massive ______ across the valley.',
  },
  {
    wordId: 'lithography',
    sentence: 'The art student inked a smooth slab and transferred the drawing by ______.',
  },
  {
    wordId: 'lithic',
    sentence: 'Sharp ______ flakes around the hearth showed where people had once sharpened their tools.',
  },
];

const LITH_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'monolith',
    translation: '在毁坏的神庙入口，游客在一座由浅色砂岩凿成的独石前显得十分渺小。',
    explanation:
      'a single ______ cut from pale sandstone 要求填入“一块石头凿成”的建筑体；mono-(单一) + lith-(λίθος 石头) 即“独石”，故选 monolith；megalith 强调体积巨大但不要求单一整体，Neolithic 是形容词，lithography 是印刷技术，lithic 是形容词，均不能被 a single cut from 选中。',
  },
  {
    wordId: 'neolithic',
    translation: '考古学家把这把磨制斧头认定为新石器时代的工具。',
    explanation:
      'polished axe 与 the ______ period 给出石器技术进入新阶段的考古语境；neo-(新的) + lith-(石头) + -ic(…的) 即“新石器时代的”，故选 Neolithic；monolith / megalith 是巨石名词，lithography 是印刷技术，lithic 是形容词但不能组成 “lithic period” 作为本题的标准时代名称，故排除。',
  },
  {
    wordId: 'megalith',
    translation: '建造石圈的农民必须把每一块巨大的巨石搬过山谷。',
    explanation:
      'massive 与 across the valley 强调单块石头的规模和运输困难；each massive ______ 要名词，mega-(大的) + lith-(石头) 即“巨石”，故选 megalith；monolith 更强调“一整块”而非“巨大”，Neolithic 是形容词，lithography 是印刷技术，lithic 是形容词，词义或词性均不合。',
  },
  {
    wordId: 'lithography',
    translation: '那名艺术系学生给一块光滑石板上墨，并通过平版印刷把画转印出来。',
    explanation:
      'inked a smooth slab 与 transferred the drawing 提示在石面上复制图文；by ______ 要填印刷技术，lithograph-(石面书写) + -y(技术尾) 即“平版印刷”，故选 lithography；monolith / megalith 是巨石，Neolithic 是形容词，lithic 是形容词，均不能作 by 后的技术名称。',
  },
  {
    wordId: 'lithic',
    translation: '炉边锋利的石片表明人们曾在这里磨快工具。',
    explanation:
      'flakes 是“石片”，sharp 说明它们是石制工具残片；lith-(λίθος 石头) + -ic(…的) 即“石头的、石制的”，故选 lithic；monolith / megalith 是名词巨石，Neolithic 是时代形容词但不能泛指石片，lithography 是印刷技术，词义与搭配均不合。',
  },
];

const LITH_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '一整块石',
      gloss: 'μόνος 单一的 + λίθος 石头 → 独石、整块巨石柱',
      hook: '庭院中央一根没有拼接缝隙的整块石柱',
      words: ['monolith'],
    },
    {
      sense: '新的石器阶段',
      gloss: 'νέος 新的 + λίθος 石头 → 新石器时代的',
      hook: '博物馆里磨光石斧与陶罐旁的时代标签',
      words: ['Neolithic'],
    },
    {
      sense: '巨大石块',
      gloss: 'μέγας 大的 + λίθος 石头 → 巨石、巨石建筑构件',
      hook: '史前石圈中要十几人才能围抱的巨石',
      words: ['megalith'],
    },
    {
      sense: '石面书写',
      gloss: 'λίθος 石头 + γράφειν 写 → 石版印刷、平版印刷',
      hook: '版画课上油性笔画在石板上，上墨一压出图',
      words: ['lithography'],
    },
    {
      sense: '石质的',
      gloss: 'λίθος 石头 + -ikos …的 → 石头的、石制的',
      hook: '考古箱中标着“石质层”的锋利石片',
      words: ['lithic'],
    },
  ],
  memoryHook:
    'λίθος 石头·岩：一整块石是 monolith，新的石器阶段是 Neolithic，巨大的石块是 megalith，在石面上印刷是 lithography，具有石头性质的是 lithic——五词都从“石头”生长出来。',
  analogies: [
    'monolith 与 megalith 都让人想到巨石：monolith 突出“单一整体”，megalith 突出“体积巨大”。',
    'Neolithic 与 lithic 都能修饰考古材料：Neolithic 限定时代，lithic 描述材质。',
    'lithography 与 geography 都以 -graphy 结尾，但前者是“在石面上印刷”，后者是“描述大地”，真正区分要看 lith- 与 geo-。',
    'lith- 与 lapid-（拉丁 lapis 石头）语义接近但来源不同，本根只按 λίθος 链讲。',
  ],
};

// ─────────────────────────── zo（ζῶ / ζῷον 动物·生灵） ───────────────────────────

const ZO_COGNATES = ['zoo', 'zodiac', 'zoology', 'zoonosis', 'zoophyte'] as const;

const ZO_WORDS: DraftWord[] = [
  {
    surface: 'zoo',
    pos: 'n',
    cefr: 'A2',
    gloss: '动物园',
    decomposition: [
      {
        form: 'zoo',
        lemma: 'ζῶ / ζῷον',
        type: 'root',
        lang: 'greek',
        coreImage: '动物·生灵',
      },
    ],
    morphemeGloss:
      'zoo-(ζῷον「动物」的缩略形式，来自 zoological garden / park)：展示活体动物的场所 → 动物园',
    mnemonic:
      '周末带孩子走进动物园，先听见猴群叫声，再隔着玻璃看到企鹅——“动物的园子”就是 zoo',
    examples: [
      {
        en: 'The children were most excited at the zoo when the young elephants sprayed water over the rail.',
        zh: '在动物园里，小象把水喷过栏杆时，孩子们最兴奋。',
      },
    ],
    collocations: ['visit the zoo', 'a city zoo', 'the zoo’s aquarium'],
    synonyms: ['zoological garden', 'animal park'],
    antonyms: ['wilderness'],
    cognates: ZO_COGNATES.filter((s) => s !== 'zoo'),
    irregularities: [
      'root-teaching-required：zoo 是 ζῷον「动物」根 A2 名词入口——zoo- 由 zoological garden 缩略而来，保留“动物”这一核心，学生由此抓住 zoo- = 动物，再进 zodiac / zoology / zoonosis / zoophyte 就有共同抓手。',
      '词源引文：cache 原文明写 zoo 是 zoological garden / zoological park 的缩略形式。',
      '术语边界：zoo 的三个 o 不可随意改写；它是 A2 日常词，不要因为词根高级而误改台账 cefr。',
      '词频注记：frequencyRank 4800 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 4800,
    difficulty: 1,
  },
  {
    surface: 'zodiac',
    pos: 'n',
    cefr: 'B2',
    gloss: '黄道十二宫；十二宫图',
    decomposition: [
      {
        form: 'zodiac',
        lemma: 'ζῶ / ζῷον',
        type: 'root',
        lang: 'greek',
        coreImage: '动物·生灵',
      },
    ],
    morphemeGloss:
      'zodiac-(ζῴδιον，ζῷον「动物」的指小形式)：天球上画着小动物形象的环带 → 黄道、黄道十二宫',
    mnemonic:
      '星图圆环被分成十二格，狮子、天蝎和山羊依次排列——古人把动物形象沿天带排开，就是 zodiac',
    examples: [
      {
        en: 'The ancient sky chart placed twelve animal figures along the zodiac and used them to mark the seasons.',
        zh: '古代星图沿黄道十二宫排列十二个动物形象，并用它们标记季节。',
      },
    ],
    collocations: ['the signs of the zodiac', 'a zodiac chart', 'in the zodiac'],
    synonyms: ['twelve signs', 'the animal belt of the sky'],
    antonyms: ['fixed stars'],
    cognates: ZO_COGNATES.filter((s) => s !== 'zodiac'),
    irregularities: [
      'root-teaching-required：zodiac 是 ζῷον「动物」根 B2 名词入口——ζῴδιον 是“小动物”的指小形式，黄道环带因画满动物而得名；学生由此看到 zoo- 从“活体动物”延伸到天文学图像，再进 zoo / zoology / zoonosis / zoophyte 就有共同抓手。',
      '词源引文：cache 原文明写 ζῳδιακός = “circle of little animals”，源自 ζῴδιον，ζῷον「animal」的指小形式。',
      '术语边界：zodiac 指黄道十二宫体系，不是单独一张日历；Capricorn 等宫名是其中的符号，本根不把宫名逐一拆成另一个根。',
      '词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'zoology',
    pos: 'n',
    cefr: 'C1',
    gloss: '动物学；动物研究',
    decomposition: [
      {
        form: 'zoolog',
        lemma: 'ζῶ / ζῷον',
        type: 'root',
        lang: 'greek',
        coreImage: '动物·生灵',
      },
      { form: 'y', lemma: '-logia（…学、…研究）', type: 'suffix', lang: 'greek', coreImage: '关于动物的知识研究' },
    ],
    morphemeGloss:
      'zoolog-(ζῷον「动物」) + -logia(-logos「知识、论述」)：研究动物的知识 → 动物学',
    mnemonic:
      '研究员在雨林里记录两栖动物的鸣声、数量和栖息地——系统研究动物的学问叫 zoology',
    examples: [
      {
        en: 'A field course in zoology taught the students to identify mammals from footprints and calls.',
        zh: '一门动物学野外课程教学生根据足迹和叫声识别哺乳动物。',
      },
    ],
    collocations: ['study zoology', 'marine zoology', 'a degree in zoology'],
    synonyms: ['animal science', 'the study of animals'],
    antonyms: ['botany'],
    cognates: ZO_COGNATES.filter((s) => s !== 'zoology'),
    irregularities: [
      'root-teaching-required：zoology 是 ζῷον「动物」根 C1 名词入口——zoo-(动物) + -logy(研究) 把“动物学”还原成“研究动物”，学生由此抓住 zoo- 作为词干的能力，再进 zoo / zodiac / zoonosis / zoophyte 就有共同抓手。',
      '词源引文：cache 原文明写 ζῷον「animal」+ λόγος「knowledge」。',
      '术语边界：zoology 研究动物，botany 研究植物，biology 是两者之上的生命科学总称，不要把层级关系倒置。',
      '词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 18000,
    difficulty: 3,
  },
  {
    surface: 'zoonosis',
    pos: 'n',
    cefr: 'C2',
    gloss: '人畜共患病',
    decomposition: [
      {
        form: 'zoonosis',
        lemma: 'ζῶ / ζῷον',
        type: 'root',
        lang: 'greek',
        coreImage: '动物·生灵',
      },
      { form: 'osis', lemma: '-osis（病态、病变过程）', type: 'suffix', lang: 'greek', coreImage: '由动物传来的疾病过程' },
    ],
    morphemeGloss:
      'zoon-(ζῷον「动物」) + -osis(-osis 疾病、病理过程)：由动物传给人或由人传给动物的疾病 → 人畜共患病',
    mnemonic:
      '兽医提醒农户给牛群打疫苗，因为某种病菌既让牛发热也会感染照顾它们的人——跨越动物与人的病就是 zoonosis',
    examples: [
      {
        en: 'Researchers treated the outbreak as a zoonosis and asked farmers to report unusual deaths among their herds.',
        zh: '研究者把这次暴发视为人畜共患病，并要求农民报告畜群中的异常死亡。',
      },
    ],
    collocations: ['emerging zoonosis', 'control a zoonosis', 'zoonotic transmission'],
    synonyms: ['animal-to-human disease', 'zoonotic disease'],
    antonyms: ['anthroponosis'],
    cognates: ZO_COGNATES.filter((s) => s !== 'zoonosis'),
    irregularities: [
      'root-teaching-required：zoonosis 是 ζῷον「动物」根 C2 名词入口——zoon-(动物) + -osis(疾病过程) 把“人畜共患病”还原成“动物来源的疾病”，学生由此抓住 zoo- 可进入医学词，再进 zoo / zodiac / zoology / zoophyte 就有共同抓手。',
      '词源引文：cache 原文明写 zoo（源自 ζῷον「animal」）+ νόσος「disease」。',
      '术语边界：zoonosis 是“人畜共患病”这一疾病类别；形容词是 zoonotic，不要把它写成“动物疾病”的普通说法，因为人畜之间传播是关键词。',
      '词频注记：frequencyRank 72000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 72000,
    difficulty: 3,
  },
  {
    surface: 'zoophyte',
    pos: 'n',
    cefr: 'C2',
    gloss: '植形动物；形似植物的动物',
    decomposition: [
      {
        form: 'zoo',
        lemma: 'ζῶ / ζῷον',
        type: 'root',
        lang: 'greek',
        coreImage: '动物·生灵',
      },
      { form: 'phyte', lemma: 'φυτόν（植物）', type: 'suffix', lang: 'greek', coreImage: '像植物一样固定生长的动物' },
    ],
    morphemeGloss:
      'zoo-(ζῷον「动物」) + -phyte(φυτόν「植物」)：形体和生长方式像植物的动物 → 植形动物；常见于珊瑚、海葵等旧式生物分类',
    mnemonic:
      '潜水员看见一丛“海底灌木”轻轻摆动，近看才发现是珊瑚群——长得像植物的动物就是 zoophyte',
    examples: [
      {
        en: 'The old taxonomy called branching corals zoophytes because they remained attached to the reef like plants.',
        zh: '旧分类法把分枝珊瑚称为植形动物，因为它们像植物一样附着在礁石上。',
      },
    ],
    collocations: ['colonial zoophyte', 'marine zoophyte', 'the zoophyte reef'],
    synonyms: ['plant animal', 'animal that resembles a plant'],
    antonyms: ['free-swimming animal'],
    cognates: ZO_COGNATES.filter((s) => s !== 'zoophyte'),
    irregularities: [
      'root-teaching-required：zoophyte 是 ζῷον「动物」根 C2 名词入口——zoo-(动物) + -phyte(植物) 把“植形动物”还原成“像植物的动物”，学生由此看到 zoo- 能与植物词组合成旧式分类概念，再进 zoo / zodiac / zoology / zoonosis 就有共同抓手。',
      '词源引文：cache 词源条目给出 zoo + phyte 的附加构词结构；台账登记为 claude-fallback，理由已入 FALLBACK_ROOTS。',
      '术语边界：zoophyte 是历史分类术语，现代生物学更常用“刺胞动物”等类群名；本卡讲“形似植物的动物”，不把它误讲成普通植物。',
      '词频注记：frequencyRank 95000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 95000,
    difficulty: 3,
  },
];

const ZO_CLOZE: DraftCloze[] = [
  {
    wordId: 'zoo',
    sentence: 'On Sunday the family visited the city ______ and watched the penguins being fed.',
  },
  {
    wordId: 'zodiac',
    sentence: 'The astrologer pointed to the circle of animal signs and called it the ______.',
  },
  {
    wordId: 'zoology',
    sentence: 'Her university courses combined fieldwork, anatomy, and ecology under the name ______.',
  },
  {
    wordId: 'zoonosis',
    sentence: 'Because the illness could move between livestock and people, the health agency classified it as a ______.',
  },
  {
    wordId: 'zoophyte',
    sentence: 'Nineteenth-century naturalists grouped branching corals with other forms they called ______.',
  },
];

const ZO_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'zoo',
    translation: '星期天，全家人去了城市动物园，观看企鹅被喂食。',
    explanation:
      'visited the city ______ and watched the penguins being fed 给出“看活体动物”的日常场景；zoo-(ζῷον 动物) 是 zoological garden 的缩略，故选 zoo；zodiac 是黄道十二宫，zoology 是动物学学科，zoonosis 是疾病，zoophyte 是旧式动物类群，均不是可去游览、看企鹅喂食的场所。',
  },
  {
    wordId: 'zodiac',
    translation: '占星师指向那圈动物符号，并称它为黄道十二宫。',
    explanation:
      'the circle of animal signs 与 the ______ 要求填天球上的动物环带名称；ζῴδιον 是 ζῷον「动物」的指小形式，即“小动物环带”，故选 zodiac；zoo 是实际动物园，zoology 是动物学，zoonosis 是疾病，zoophyte 是形似植物的动物，均不能被 animal signs 和 circle 选中。',
  },
  {
    wordId: 'zoology',
    translation: '她在大学的课程把野外工作、解剖和生态学归入动物学。',
    explanation:
      'fieldwork, anatomy, and ecology combined under the name ______ 要求填系统研究动物的学科；zoo-(ζῷον 动物) + -logy(研究) 即“动物学”，故选 zoology；zoo 是场所，zodiac 是星象体系，zoonosis 是疾病，zoophyte 是动物类群，均不是把这三门内容统合起来的学科名。',
  },
  {
    wordId: 'zoonosis',
    translation: '由于这种疾病能在牲畜与人之间传播，卫生机构把它归为人畜共患病。',
    explanation:
      'move between livestock and people 与 classified it as a ______ 直接要求填“跨动物—人传播”的疾病类别；zoon-(ζῷον 动物) + -osis(疾病过程) 即“人畜共患病”，故选 zoonosis；zoo 是场所，zodiac 是星象，zoology 是学科，zoophyte 是动物类群，均不能表达人畜之间的疾病传播。',
  },
  {
    wordId: 'zoophyte',
    translation: '十九世纪的博物学家把分枝珊瑚与其他他们称为植形动物的形态归在一起。',
    explanation:
      'Nineteenth-century naturalists 与 branching corals 给出历史生物分类语境；called ______ 要动物类群名，zoo-(动物) + -phyte(φυτόν 植物) 即“像植物的动物”，故选 zoophyte；zoo 是动物园，zodiac 是黄道，zoology 是学科，zoonosis 是疾病，词义均不合。',
  },
];

const ZO_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '动物场所',
      gloss: 'ζῷον 动物 → zoological garden 缩略为 zoo → 动物园',
      hook: '周末在城市动物园看企鹅喂食',
      words: ['zoo'],
    },
    {
      sense: '动物环带',
      gloss: 'ζῴδιον 小动物 → 天球上的动物环带 → 黄道十二宫',
      hook: '星图上狮子、天蝎和山羊依次排列',
      words: ['zodiac'],
    },
    {
      sense: '动物学问',
      gloss: 'ζῷον 动物 + λόγος 知识 → 动物学',
      hook: '野外研究员按足迹和鸣声记录哺乳动物',
      words: ['zoology'],
    },
    {
      sense: '动物疾病',
      gloss: 'ζῷον 动物 + νόσος 疾病 → 人畜共患病',
      hook: '兽医提醒农户：某种病会从牛传给人',
      words: ['zoonosis'],
    },
    {
      sense: '像植物的动物',
      gloss: 'ζῷον 动物 + φυτόν 植物 → 植形动物',
      hook: '海底“灌木”近看其实是附着的珊瑚',
      words: ['zoophyte'],
    },
  ],
  memoryHook:
    'ζῶ / ζῷον 动物·生灵：把动物放在园子里是 zoo，把动物形象画到天球上是 zodiac，研究动物是 zoology，从动物传到人的疾病是 zoonosis，长得像植物的动物是 zoophyte——五词都从“动物”生长出来。',
  analogies: [
    'zoo 与 zoology 只差 -logy：zoo 是看动物的场所，zoology 是研究动物的学科。',
    'zodiac 与 zoology 都有 zoo-，但一个把动物图像映到天上，一个在地面和实验室研究动物。',
    'zoonosis 与 zoophyte 都把 zoo- 接到另一概念：zoonosis 接 -osis「疾病」，zoophyte 接 -phyte「植物」。',
    'zoo- 与 botan-（希腊 βοτάνη 植物）方向相反：zoo- 是动物，zoophyte 才是“动物+植物”的混合形象。',
  ],
};

// ─────────────────────────── gran（grānum 谷粒·颗粒） ───────────────────────────

const GRAN_COGNATES = ['granite', 'granola', 'pomegranate', 'granary', 'granular'] as const;

const GRAN_WORDS: DraftWord[] = [
  {
    surface: 'granite',
    pos: 'n',
    cefr: 'B2',
    gloss: '花岗岩；花岗石',
    decomposition: [
      {
        form: 'granit',
        lemma: 'grānum',
        type: 'root',
        lang: 'latin',
        coreImage: '谷粒·颗粒',
      },
      { form: 'e', lemma: '-e（名词尾）', type: 'suffix', lang: 'latin', coreImage: '颗粒状的坚硬岩石' },
    ],
    morphemeGloss:
      'granit-(grānum「谷粒、颗粒」的意大利语源词干) + -e(名词尾)：颗粒状结晶明显的坚硬岩石 → 花岗岩、花岗石',
    mnemonic:
      '厨房台面上闪着黑白斑点，手指摸到细小颗粒感——这种“粒状”石头就是 granite',
    examples: [
      {
        en: 'The kitchen counter was made of polished granite, with visible grains of quartz and feldspar.',
        zh: '厨房台面由抛光花岗岩制成，看得见石英和长石的颗粒。',
      },
    ],
    collocations: ['polished granite', 'a granite countertop', 'granite quarry'],
    synonyms: ['granitic rock', 'stone'],
    antonyms: ['marble'],
    cognates: GRAN_COGNATES.filter((s) => s !== 'granite'),
    irregularities: [
      'root-teaching-required：granite 是 grānum「谷粒、颗粒」根 B2 名词入口——granit- 源自 grānum，花岗岩因颗粒状结晶外观得名；学生由此抓住 gran- = 颗粒，再进 granola / pomegranate / granary / granular 就有共同抓手。',
      '词源引文：cache 原文明写 granito 来自 grano「grain」，再上溯拉丁 grānum「grain」。',
      '术语边界：granite 是颗粒结晶明显的侵入岩；marble 是变质岩，不能因为两者都用于建筑台面而互换。',
      '词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'granola',
    pos: 'n',
    cefr: 'B2',
    gloss: '格兰诺拉麦片；谷粒早餐',
    decomposition: [
      {
        form: 'granol',
        lemma: 'grānum',
        type: 'root',
        lang: 'latin',
        coreImage: '谷粒·颗粒',
      },
      { form: 'a', lemma: '-a（食品名尾）', type: 'suffix', lang: 'latin', coreImage: '由谷粒制成的早餐食品' },
    ],
    morphemeGloss:
      'granol-(grānum「谷粒」的食品词干) + -a(食品名尾)：以烤谷粒、燕麦和坚果为主的早餐食品 → 格兰诺拉麦片',
    mnemonic:
      '早餐碗里倒进金黄酥脆的燕麦块，再加酸奶和蓝莓——那碗谷粒早餐就是 granola',
    examples: [
      {
        en: 'She sprinkled granola over yogurt and sliced bananas before rushing to catch the train.',
        zh: '她赶火车前在酸奶和香蕉片上撒了格兰诺拉麦片。',
      },
    ],
    collocations: ['a bowl of granola', 'granola with yogurt', 'homemade granola'],
    synonyms: ['toasted oat cereal', 'muesli'],
    antonyms: ['porridge'],
    cognates: GRAN_COGNATES.filter((s) => s !== 'granola'),
    irregularities: [
      'root-teaching-required：granola 是 grānum「谷粒」根 B2 名词入口——granol- 保留“谷粒”形象，把早餐食品还原成“由颗粒谷物制成”，学生由此抓住 gran- = 谷粒，再进 granite / pomegranate / granary / granular 就有共同抓手。',
      '词源引文：cache 原文说明 Granola 是早餐谷物品牌名，与 granule / grano「grain」相关，后来成为通用食品名。',
      '术语边界：granola 通常指烤过、常带甜味和坚果的谷物块；muesli 更偏未烤的燕麦混合物，日常可以相近但不是完全同义。',
      '词频注记：frequencyRank 24000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 24000,
    difficulty: 2,
  },
  {
    surface: 'pomegranate',
    pos: 'n',
    cefr: 'B2',
    gloss: '石榴；石榴树',
    decomposition: [
      { form: 'pome', lemma: 'pōmum（果实）', type: 'prefix', lang: 'latin', coreImage: '有籽的果实' },
      {
        form: 'pomegran',
        lemma: 'grānum',
        type: 'root',
        lang: 'latin',
        coreImage: '谷粒·颗粒',
      },
      { form: 'ate', lemma: '-ate（果实名尾）', type: 'suffix', lang: 'latin', coreImage: '内含许多颗粒的果实' },
    ],
    morphemeGloss:
      'pome-(pōmum 果实) + gran-(grānum 颗粒、籽) + -ate(果实名尾)：满是颗粒状籽的果实 → 石榴',
    mnemonic:
      '切开石榴后，像红宝石一样的籽一粒粒滚进碗里——“果实里有许多颗粒”的水果就是 pomegranate',
    examples: [
      {
        en: 'At the market, the vendor split a ripe pomegranate so the ruby-red seeds spilled across the tray.',
        zh: '在市场上，摊主切开一个成熟的石榴，红宝石般的籽洒落在托盘上。',
      },
    ],
    collocations: ['a ripe pomegranate', 'pomegranate seeds', 'pomegranate juice'],
    synonyms: ['granate apple', 'Chinese apple'],
    antonyms: [],
    cognates: GRAN_COGNATES.filter((s) => s !== 'pomegranate'),
    irregularities: [
      'root-teaching-required：pomegranate 是 grānum「颗粒」根 B2 名词入口——pome-(果实) + gran-(颗粒、籽) 把“石榴”还原成“多籽的果实”，学生由此抓住 gran- 不只指粮食颗粒，也指果籽，再进 granite / granola / granary / granular 就有共同抓手。',
      '词源引文：cache 原文追溯 pome-garnet，词形与“许多种子”的形象相连；本卡采用 pōmum 果实 + grānum 颗粒的可教拆解。',
      '术语边界：pomegranate 的词内 gran- 与 grain 同源，但不要把它讲成“谷物”；它指的是石榴内部一粒粒的籽。',
      '词频注记：frequencyRank 19000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 19000,
    difficulty: 2,
  },
  {
    surface: 'granary',
    pos: 'n',
    cefr: 'C1',
    gloss: '粮仓；谷物仓库',
    decomposition: [
      {
        form: 'gran',
        lemma: 'grānum',
        type: 'root',
        lang: 'latin',
        coreImage: '谷粒·颗粒',
      },
      { form: 'ary', lemma: '-arium（存放…的地方）', type: 'suffix', lang: 'latin', coreImage: '存放谷粒的建筑' },
    ],
    morphemeGloss:
      'gran-(grānum「谷粒」) + -ary(-arium 存放…的地方)：存放谷粒的建筑 → 粮仓、谷物仓库',
    mnemonic:
      '丰收后，卡车把一袋袋小麦运进高大的铁皮仓库，防止雨水和鼠患——装谷粒的地方叫 granary',
    examples: [
      {
        en: 'The cooperative built a new granary with ventilation that kept the harvested grain dry through the rainy season.',
        zh: '合作社建了一座新粮仓，通风系统使收获的谷物在雨季保持干燥。',
      },
    ],
    collocations: ['build a granary', 'a village granary', 'store grain in the granary'],
    synonyms: ['grain store', 'grain elevator'],
    antonyms: ['marketplace'],
    cognates: GRAN_COGNATES.filter((s) => s !== 'granary'),
    irregularities: [
      'root-teaching-required：granary 是 grānum「谷粒」根 C1 名词入口——gran-(谷粒) + -ary(存放…的地方) 把“粮仓”还原成“放谷粒的建筑”，学生由此抓住 gran- 在建筑词中的位置，再进 granite / granola / pomegranate / granular 就有共同抓手。',
      '词源引文：cache 原文明写 granary 借自拉丁 grānārium，并与 grain + -ary 对应。',
      '术语边界：granary 是建筑或仓库；granary 还可比喻“产粮区”，但本卡以“粮仓、谷物仓库”为具体义。',
      '词频注记：frequencyRank 22000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 22000,
    difficulty: 3,
  },
  {
    surface: 'granular',
    pos: 'adj',
    cefr: 'C1',
    gloss: '颗粒状的；粒状的',
    decomposition: [
      {
        form: 'granul',
        lemma: 'grānum',
        type: 'root',
        lang: 'latin',
        coreImage: '谷粒·颗粒',
      },
      { form: 'ar', lemma: '-aris（具有…性质的）', type: 'suffix', lang: 'latin', coreImage: '由许多小颗粒构成的' },
    ],
    morphemeGloss:
      'granul-(grānum「颗粒」的指小词干 granulum) + -ar(-aris 具有…性质的)：由许多小颗粒构成的 → 颗粒状的、粒状的',
    mnemonic:
      '药剂师把药粉倒进研钵，颗粒像细沙一样流动——“由小粒构成”的状态就是 granular',
    examples: [
      {
        en: 'The soil felt granular between her fingers, a sign that sand had mixed with the clay.',
        zh: '土壤在她指间呈颗粒状，说明沙子已经混进了黏土。',
      },
    ],
    collocations: ['granular texture', 'granular material', 'a granular appearance'],
    synonyms: ['grainy', 'particulate'],
    antonyms: ['smooth', 'homogeneous'],
    cognates: GRAN_COGNATES.filter((s) => s !== 'granular'),
    irregularities: [
      'root-teaching-required：granular 是 grānum「颗粒」根 C1 形容词入口——granul-(颗粒) + -ar(…性质的) 把“颗粒状的”还原成“具有颗粒性质”，学生由此抓住 gran- 从名词“谷粒”变成形容词“粒状的”，再进 granite / granola / pomegranate / granary 就有共同抓手。',
      '词源引文：cache 原文明写 grānulum 是 grānum「grain, seed」的指小形式，加 -ar 构成形容词。',
      '术语边界：granular 描述“由颗粒组成”的质地；granulated 也常指“结晶成颗粒”，但 granular 更强调材质特征。',
      '词频注记：frequencyRank 38000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 38000,
    difficulty: 3,
  },
];

const GRAN_CLOZE: DraftCloze[] = [
  {
    wordId: 'granite',
    sentence: 'The mason chose a durable, speckled ______ slab for the outdoor staircase.',
  },
  {
    wordId: 'granola',
    sentence: 'Before the hike, she packed ______, dried fruit, and a bottle of water.',
  },
  {
    wordId: 'pomegranate',
    sentence: 'The child carefully scooped the bright red seeds out of the ripe ______.',
  },
  {
    wordId: 'granary',
    sentence: 'After the harvest, workers stored sacks of wheat inside the village ______.',
  },
  {
    wordId: 'granular',
    sentence: 'The damp mixture had a rough, ______ texture, with tiny particles visible to the eye.',
  },
];

const GRAN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'granite',
    translation: '石匠为室外楼梯选用了一块耐用的斑点花岗岩板。',
    explanation:
      'durable, speckled ______ slab 要求填一种耐用且带颗粒斑点的石材名词；granit- 上溯 grānum「颗粒」，故选 granite；granola 是早餐食品，pomegranate 是水果，granary 是建筑，granular 是形容词，均不能被 slab 选中。',
  },
  {
    wordId: 'granola',
    translation: '徒步前，她带了格兰诺拉麦片、果干和一瓶水。',
    explanation:
      'packed ______, dried fruit, and water 要求填可携带的固体食物；gran-(谷粒) + -ola(食品名尾) 即“谷粒早餐”，故选 granola；granite 是石材，pomegranate 是水果，granary 是粮仓，granular 是形容词，均不是和果干一起装进行囊的食物。',
  },
  {
    wordId: 'pomegranate',
    translation: '孩子小心地把鲜红的籽从成熟的石榴里舀出来。',
    explanation:
      'bright red seeds 与 scooped ... out of 要求填内部有许多籽的果实；pome-(果实) + gran-(颗粒、籽) + -ate(果实名尾) 即“石榴”，故选 pomegranate；granola 是加工食品，granite 是石材，granary 是仓库，granular 是形容词，均不能被 the ripe ______ 与 seeds 选中。',
  },
  {
    wordId: 'granary',
    translation: '收获后，工人们把一袋袋小麦存进村里的粮仓。',
    explanation:
      'stored sacks of wheat inside 要求填存放谷物的建筑；gran-(grānum 谷粒) + -ary(存放…的地方) 即“粮仓”，故选 granary；granite 是石材，granola 是食品，pomegranate 是水果，granular 是形容词，均不是可以装入麦袋的地点。',
  },
  {
    wordId: 'granular',
    translation: '那团潮湿混合物呈粗糙的颗粒状，肉眼可见细小颗粒。',
    explanation:
      'rough, ______ texture 与 tiny particles 要求填描述颗粒质地的形容词；granul-(颗粒) + -ar(…性质的) 即“颗粒状的”，故选 granular；granite 是名词石材，granola 是名词食品，pomegranate 是名词水果，granary 是名词建筑，均不能修饰 texture。',
  },
];

const GRAN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '颗粒岩石',
      gloss: 'grānum 谷粒、颗粒 → 颗粒状岩石 granite',
      hook: '厨房台面闪着石英与长石的颗粒斑点',
      words: ['granite'],
    },
    {
      sense: '谷粒早餐',
      gloss: 'grānum 谷粒 → 由谷物颗粒制成的早餐 granola',
      hook: '酸奶上撒金黄酥脆的燕麦块',
      words: ['granola'],
    },
    {
      sense: '多籽果实',
      gloss: 'pōmum 果实 + grānum 颗粒 → 石榴',
      hook: '切开石榴，红宝石般的籽滚进碗里',
      words: ['pomegranate'],
    },
    {
      sense: '存放谷粒',
      gloss: 'grānum 谷粒 + -arium 存放地 → 粮仓',
      hook: '丰收后麦袋被运进通风干燥的仓库',
      words: ['granary'],
    },
    {
      sense: '颗粒质地',
      gloss: 'grānulum 小颗粒 + -aris …性质的 → 颗粒状的',
      hook: '湿土在指间像细沙一样有颗粒感',
      words: ['granular'],
    },
  ],
  memoryHook:
    'grānum 谷粒·颗粒：颗粒状的岩石是 granite，由谷粒做成的早餐是 granola，满是颗粒籽的果实是 pomegranate，存放谷粒的建筑是 granary，具有颗粒性质的是 granular——五词都从“谷粒、颗粒”生长出来。',
  analogies: [
    'granite 与 granular 都呈现颗粒感：granite 是具体岩石，granular 是可修饰许多材质的形容词。',
    'granola 与 pomegranate 都是食物：granola 是加工谷物食品，pomegranate 是天然水果。',
    'granary 与 warehouse 都能存粮：granary 专指粮仓，warehouse 用途更广。',
    'gran-（拉丁 grānum 谷粒）与 ge-（希腊 γῆ 大地）不是同根，但“田地—谷粒—粮仓”构成一条可想象的农业生产链。',
  ],
};

// ─────────────────────────── heli（ἥλιος 太阳·日光） ───────────────────────────

const HELI_COGNATES = ['helium', 'heliocentric', 'perihelion', 'heliograph', 'heliotrope'] as const;

const HELI_WORDS: DraftWord[] = [
  {
    surface: 'helium',
    pos: 'n',
    cefr: 'B2',
    gloss: '氦；氦气',
    decomposition: [
      {
        form: 'heli',
        lemma: 'ἥλιος',
        type: 'root',
        lang: 'greek',
        coreImage: '太阳·日光',
      },
      { form: 'um', lemma: '-ium（元素名称尾）', type: 'suffix', lang: 'latin', coreImage: '被命名的化学元素' },
    ],
    morphemeGloss:
      'heli-(ἥλιος「太阳」) + -ium(化学元素名尾)：最先在太阳光谱中被发现其存在的元素 → 氦、氦气',
    mnemonic:
      '科学家先在太阳的金色光谱里发现一条陌生谱线，后来才在地球上找到这种气体——以太阳命名的元素是 helium',
    examples: [
      {
        en: 'Helium was first identified in the Sun’s spectrum before scientists found the same light gas on Earth.',
        zh: '氦最先在太阳光谱中被识别出来，之后科学家才在地球上找到这种轻气体。',
      },
    ],
    collocations: ['helium balloon', 'helium gas', 'helium nucleus'],
    synonyms: ['noble gas', 'light gas'],
    antonyms: ['radon'],
    cognates: HELI_COGNATES.filter((s) => s !== 'helium'),
    irregularities: [
      'root-teaching-required：helium 是 ἥλιος「太阳」根 B2 名词入口——heli-(太阳) + -ium(元素尾) 把“氦”还原成“太阳的元素”，学生由此抓住 heli- = 太阳，再进 heliocentric / perihelion / heliograph / heliotrope 就有共同抓手。',
      '词源引文：cache 原文明写 helium 源自 ἥλιος「sun」，因为其存在首先在太阳大气中被推测；-ium 尾对气体元素来说并不寻常，与 Lockyer 的天文学背景有关。',
      '术语边界：helium 是元素名称，不是“太阳能”；它在地球上的应用很广，但命名故事始终指向太阳光谱。',
      '词频注记：frequencyRank 12000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'heliocentric',
    pos: 'adj',
    cefr: 'C1',
    gloss: '以太阳为中心的；日心的',
    decomposition: [
      {
        form: 'helio',
        lemma: 'ἥλιος',
        type: 'root',
        lang: 'greek',
        coreImage: '太阳·日光',
      },
      { form: 'centric', lemma: '-kentrikos（以…为中心的）', type: 'suffix', lang: 'greek', coreImage: '把太阳放在中心' },
    ],
    morphemeGloss:
      'helio-(ἥλιος「太阳」) + -centric(-kentrikos 以…为中心的)：把太阳放在中心的 → 以太阳为中心的、日心的',
    mnemonic:
      '老师在黑板上画一颗太阳，再让行星绕着它转——把太阳放中心的模型就是 heliocentric',
    examples: [
      {
        en: 'The heliocentric model explained why the planets appear to reverse direction against the background stars.',
        zh: '日心模型解释了为什么行星看起来会在背景恒星前出现逆行。',
      },
    ],
    collocations: ['heliocentric model', 'heliocentric coordinates', 'a heliocentric view'],
    synonyms: ['Sun-centered', 'solar-centered'],
    antonyms: ['geocentric'],
    cognates: HELI_COGNATES.filter((s) => s !== 'heliocentric'),
    irregularities: [
      'root-teaching-required：heliocentric 是 ἥλιος「太阳」根 C1 形容词入口——helio-(太阳) + -centric(以…为中心的) 把“日心的”还原成“太阳居中”，学生由此抓住 heli- 可与中心、坐标和模型组合，再进 helium / perihelion / heliograph / heliotrope 就有共同抓手。',
      '词源引文：cache 词源条目给出 helio- + -centric 的附加构词结构。',
      '术语边界：heliocentric 与 geocentric 正好对立；不要因为“太阳系”一词出现而把它误记成“以地球为中心”。',
      '词频注记：frequencyRank 31000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 31000,
    difficulty: 3,
  },
  {
    surface: 'perihelion',
    pos: 'n',
    cefr: 'C1',
    gloss: '近日点',
    decomposition: [
      {
        form: 'periheli',
        lemma: 'ἥλιος',
        type: 'root',
        lang: 'greek',
        coreImage: '太阳·日光',
      },
      { form: 'on', lemma: '-ion（…点、…位置）', type: 'suffix', lang: 'greek', coreImage: '轨道上最接近太阳的位置' },
    ],
    morphemeGloss:
      'peri-(περί 围绕、靠近) + heli-(ἥλιος 太阳) + -on(位置名词尾)：轨道上离太阳最近的位置 → 近日点',
    mnemonic:
      '行星沿椭圆轨道运行，一年中总有一刻离太阳最近——那个“绕到太阳跟前”的点叫 perihelion',
    examples: [
      {
        en: 'At perihelion, the planet swung closest to the Sun and completed its orbit faster than usual.',
        zh: '在近日点，这颗行星运行到离太阳最近处，公转速度比平时更快。',
      },
    ],
    collocations: ['reach perihelion', 'the point of perihelion', 'perihelion and aphelion'],
    synonyms: ['closest approach to the Sun', 'near-sun point'],
    antonyms: ['aphelion'],
    cognates: HELI_COGNATES.filter((s) => s !== 'perihelion'),
    irregularities: [
      'root-teaching-required：perihelion 是 ἥλιος「太阳」根 C1 名词入口——peri-(靠近、围绕) + heli-(太阳) + -on(位置) 把“近日点”还原成“离太阳最近的轨道位置”，学生由此看到 heli- 进入天文学位置术语，再进 helium / heliocentric / heliograph / heliotrope 就有共同抓手。',
      '词源引文：cache 原文明写 περι-「around; surrounding」+ ἥλιος「sun」，其结构仿照 perigeum。',
      '术语边界：perihelion 是近日点，aphelion 是远日点；不要把 peri- 误读成“离开”，它在这里表示“靠近、环绕”。',
      '词频注记：frequencyRank 50000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 50000,
    difficulty: 3,
  },
  {
    surface: 'heliograph',
    pos: 'n',
    cefr: 'C2',
    gloss: '日光信号机；日照仪',
    decomposition: [
      {
        form: 'helio',
        lemma: 'ἥλιος',
        type: 'root',
        lang: 'greek',
        coreImage: '太阳·日光',
      },
      { form: 'graph', lemma: '-graphein（写、记录、发送）', type: 'suffix', lang: 'greek', coreImage: '把日光变成可读的信号' },
    ],
    morphemeGloss:
      'helio-(ἥλιος「太阳、日光」) + -graph(-graphein 写、记录)：利用太阳光反射来书写信号的装置 → 日光信号机',
    mnemonic:
      '士兵站在山顶转动镜面，把一束阳光闪向远方同伴——用阳光“发报”的机器是 heliograph',
    examples: [
      {
        en: 'A soldier aimed the mirror of a heliograph toward the ridge, turning flashes of sunlight into coded messages.',
        zh: '一名士兵把日光信号机的镜面对准山脊，把太阳光的闪光变成编码信息。',
      },
    ],
    collocations: ['signal with a heliograph', 'a portable heliograph', 'heliograph messages'],
    synonyms: ['sun mirror', 'solar telegraph'],
    antonyms: ['telephone'],
    cognates: HELI_COGNATES.filter((s) => s !== 'heliograph'),
    irregularities: [
      'root-teaching-required：heliograph 是 ἥλιος「太阳、日光」根 C2 名词入口——helio-(日光) + -graph(写、记录) 把“日光信号机”还原成“用阳光记录或发送信号”，学生由此看到 heli- 能进入光学装置，再进 helium / heliocentric / perihelion / heliotrope 就有共同抓手。',
      '词源引文：cache 词源条目给出 helio + graph 的附加构词结构；graph- 与“写、记录”相关。',
      '术语边界：heliograph 是用镜面反射阳光发送信号的装置；heliography 也可指日光印相法，二者词形相近，但本卡取“日光信号机”义。',
      '词频注记：frequencyRank 98000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 98000,
    difficulty: 3,
  },
  {
    surface: 'heliotrope',
    pos: 'n',
    cefr: 'C2',
    gloss: '向日植物；天芥菜；鸡血石',
    decomposition: [
      {
        form: 'helio',
        lemma: 'ἥλιος',
        type: 'root',
        lang: 'greek',
        coreImage: '太阳·日光',
      },
      { form: 'trope', lemma: 'tropos（转向）', type: 'suffix', lang: 'greek', coreImage: '朝向太阳转动' },
    ],
    morphemeGloss:
      'helio-(ἥλιος「太阳」) + -trope(tropos 转向)：朝太阳转向的植物或相关物品 → 向日植物、天芥菜；也指带红斑的鸡血石',
    mnemonic:
      '向日葵早晨面向东方，午后又追着阳光转动——“向太阳转”的植物意象就是 heliotrope',
    examples: [
      {
        en: 'The garden’s heliotrope turned its pale flowers toward the morning light, just as its name suggests.',
        zh: '花园里的天芥菜把淡色花朵转向晨光，正如它的名字所示。',
      },
    ],
    collocations: ['common heliotrope', 'heliotrope flowers', 'a heliotrope gemstone'],
    synonyms: ['sun-turning plant', 'bloodstone'],
    antonyms: ['shade plant'],
    cognates: HELI_COGNATES.filter((s) => s !== 'heliotrope'),
    irregularities: [
      'root-teaching-required：heliotrope 是 ἥλιος「太阳」根 C2 名词入口——helio-(太阳) + -trope(转向) 把“向日植物”还原成“朝太阳转动”，学生由此看到 heli- 与 trop-「转向」的组合，再进 helium / heliocentric / perihelion / heliograph 就有共同抓手。',
      '词源引文：cache 原文明写 ἥλιος「the sun」+ τρόπος「a turn」，词义包括向阳植物、血石和日晷。',
      '术语边界：heliotrope 有植物、宝石等义项；本卡 gloss 以“向日植物、天芥菜”为主，宝石义作为次要用法，不要只记成“向日葵”。',
      '词频注记：frequencyRank 92000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 92000,
    difficulty: 3,
  },
];

const HELI_CLOZE: DraftCloze[] = [
  {
    wordId: 'helium',
    sentence: 'The party balloons floated easily because they were filled with the light gas ______.',
  },
  {
    wordId: 'heliocentric',
    sentence: 'Copernicus proposed a ______ arrangement in which the Sun, not the Earth, occupied the center.',
  },
  {
    wordId: 'perihelion',
    sentence: 'The comet will make its closest approach to the Sun at ______ later this month.',
  },
  {
    wordId: 'heliograph',
    sentence: 'With no radio available, the scout used a mirror to flash a message by ______.',
  },
  {
    wordId: 'heliotrope',
    sentence: 'The botanist explained that the pale-flowered ______ often bends toward the morning sun.',
  },
];

const HELI_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'helium',
    translation: '派对气球很容易飘起来，因为里面装满了轻气体氦。',
    explanation:
      'party balloons floated easily 与 the light gas ______ 要求填轻质气体名词；heli-(ἥλιος 太阳) + -ium(元素尾) 即“氦”，故选 helium；heliocentric 是形容词，perihelion 是近日点，heliograph 是装置，heliotrope 是植物或宝石，均不是可充入气球的气体。',
  },
  {
    wordId: 'heliocentric',
    translation: '哥白尼提出一种日心排列，其中太阳而非地球位于中心。',
    explanation:
      'the Sun, not the Earth, occupied the center 与 a ______ arrangement 要求填“太阳居中”的形容词；helio-(太阳) + -centric(以…为中心的) 即“日心的”，故选 heliocentric；helium 是气体，perihelion 是位置名词，heliograph 是装置，heliotrope 是植物或宝石，均不能修饰 arrangement。',
  },
  {
    wordId: 'perihelion',
    translation: '这颗彗星将在本月晚些时候运行到离太阳最近的近日点。',
    explanation:
      'closest approach to the Sun 与 at ______ 要求填轨道上的近日位置名词；peri-(靠近) + heli-(太阳) + -on(位置) 即“近日点”，故选 perihelion；helium 是气体，heliocentric 是形容词，heliograph 是装置，heliotrope 是植物或宝石，均不能表示彗星接近太阳的轨道点。',
  },
  {
    wordId: 'heliograph',
    translation: '由于没有无线电，侦察兵用镜子通过日光信号机闪发信息。',
    explanation:
      'no radio available 与 used a mirror to flash a message 要求填利用日光反射发信号的装置；helio-(日光) + -graph(写、记录) 即“日光信号机”，故选 heliograph；helium 是气体，heliocentric 是形容词，perihelion 是轨道点，heliotrope 是植物或宝石，均不是由镜子闪发信息的工具。',
  },
  {
    wordId: 'heliotrope',
    translation: '植物学家解释说，这种开着淡色花的天芥菜常常朝晨光弯曲。',
    explanation:
      'pale-flowered ______ often bends toward the morning sun 要求填“朝太阳转向”的植物名词；helio-(太阳) + -trope(转向) 即“向日植物”，故选 heliotrope；helium 是气体，heliocentric 是形容词，perihelion 是近日点，heliograph 是装置，均不能被 pale-flowered 和 bends toward 选中。',
  },
];

const HELI_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '太阳中的元素',
      gloss: 'ἥλιος 太阳 + -ium 元素尾 → 氦',
      hook: '先在太阳光谱发现谱线，后来才在地球找到氦气',
      words: ['helium'],
    },
    {
      sense: '太阳居中',
      gloss: 'ἥλιος 太阳 + -centric 以…为中心 → 日心的',
      hook: '黑板上太阳在中心，行星沿椭圆绕行',
      words: ['heliocentric'],
    },
    {
      sense: '离太阳最近',
      gloss: 'περί 靠近 + ἥλιος 太阳 → 近日点',
      hook: '行星在椭圆轨道上最靠近太阳的那一瞬',
      words: ['perihelion'],
    },
    {
      sense: '日光信号',
      gloss: 'ἥλιος 日光 + -graphein 写、发送 → 日光信号机',
      hook: '山顶镜面把阳光闪向远方同伴',
      words: ['heliograph'],
    },
    {
      sense: '朝太阳转',
      gloss: 'ἥλιος 太阳 + tropos 转向 → 向日植物、天芥菜',
      hook: '花园里淡色花随晨光缓慢转身',
      words: ['heliotrope'],
    },
  ],
  memoryHook:
    'ἥλιος 太阳·日光：从太阳光谱命名的气体是 helium，太阳居中的模型是 heliocentric，轨道上离太阳最近的是 perihelion，用日光闪发信号的是 heliograph，朝太阳转向的植物是 heliotrope——五词都从“太阳、日光”生长出来。',
  analogies: [
    'helium 与 heliocentric 都直接含 heli-：一个是由太阳光谱命名的元素，一个是把太阳放在中心的宇宙模型。',
    'heliocentric 与 geocentric 正好是“太阳中心”与“地球中心”的对照。',
    'perihelion 与 aphelion 成对：peri- 是靠近太阳，aphelion 表示远离太阳的远日点。',
    'heliograph 与 heliotrope 都把太阳与另一种动作结合：一个用日光发送，一个朝太阳转向。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'ge',
    words: GE_WORDS,
    cloze: GE_CLOZE,
    clozeNotes: GE_CLOZE_NOTES,
    rootMemory: GE_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1804–1808）；Ancient Greek γῆ / γαῖα / γεω-「大地·土地」族，词干 geo-/geograph-/geometr-/geolog-/geophys-；geography 描述大地、geometry 测量大地、geology 研究大地、geocentric 以地球为中心、geophysics 用物理方法研究地球；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'lith',
    words: LITH_WORDS,
    cloze: LITH_CLOZE,
    clozeNotes: LITH_CLOZE_NOTES,
    rootMemory: LITH_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1810–1814）；Ancient Greek λίθος「石头·岩」族，词干 monolith-/neolith-/megalith-/lithograph-/lith-；Neolithic surface 保持大写，cloze wordId 用小写；monolith / megalith / lithography / lithic 均按 cache 原文 grounding；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'zo',
    words: ZO_WORDS,
    cloze: ZO_CLOZE,
    clozeNotes: ZO_CLOZE_NOTES,
    rootMemory: ZO_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 4 harvest + 1 claude-fallback（台账 lines 1816–1820）；Ancient Greek ζῶ / ζῷον「动物·生灵」族，词干 zoo-/zodiac-/zoolog-/zoon-/zoophyt-；zoo 台账 cefr=A2 照抄，zoophyte 为已登记 claude-fallback（zōon + phyton「动植体」），Mesozoic / zoomorphism 不回填；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'gran',
    words: GRAN_WORDS,
    cloze: GRAN_CLOZE,
    clozeNotes: GRAN_CLOZE_NOTES,
    rootMemory: GRAN_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1822–1826）；Latin grānum「谷粒·颗粒」族，词干 gran-/granit-/granol-/pomegran-/granul-；granite 颗粒状岩石、granola 谷粒早餐、pomegranate 多籽果实、granary 存放谷粒的建筑、granular 颗粒状的；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'heli',
    words: HELI_WORDS,
    cloze: HELI_CLOZE,
    clozeNotes: HELI_CLOZE_NOTES,
    rootMemory: HELI_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1828–1833，heliotrope 位于 1833 后的同根行）；Ancient Greek ἥλιος「太阳·日光」族，词干 heli-/helio-/periheli-/heliotrop-；helium 讲“太阳中先发现的元素”故事；heliocentric / perihelion / heliograph / heliotrope 均按 cache 原文 grounding；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-50',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-08',
  note: 'D15 M4 wave-8 组起草：ge/lith/zo/gran/heli；Neolithic 保持大写、wordId 小写；zoophyte 为已登记 claude-fallback；helium 采用太阳光谱命名故事；五根 25 词均限本根 cognates。',
};
