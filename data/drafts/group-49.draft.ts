import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-8 组草稿 group-49：
 * cal-beautiful（καλός / κάλλος / κάλλιστος 美丽·华美）·
 * cal（caleo / calor 灼热·暖）·
 * col（colo / cultus 耕作·栖居）·
 * lumin（lumen / luminis / luminare 光亮·照明）·
 * therm（θέρω / θέρμη / θερμός 温热·暖流）。
 *
 * 台账行段：data/candidates/selected.ts 1769–1801；surface / pos / cefr 逐字抄录。
 * 本文件只含语义层；发音、词源引文、签署状态与来源由后续证据层和签署步骤补齐。
 * difficulty 只用 1–3；draftedAt / draftedBy 为字面常量。
 *
 * 红线自查：
 * - cal-beautiful 与 cal 是异源同形根：前者希腊 καλός 美丽，后者拉丁 caleo/calor 灼热，
 *   两族互不列 cognates；calendar / intercalate 属 cal-call（calends 宣告日），不在本组。
 * - cal-beautiful 机械池只取 calligraphy / calisthenics / Callisto，kaleidoscope / Calliope
 *   为已登记 claude-fallback；Callisto / Calliope 的 words.surface 照抄大写，
 *   cloze / clozeNotes.wordId 统一写小写。
 * - cal 热义五词全部来自池内 harvest；caldarium 是罗马热水浴室，caldera 是火山口。
 * - col 只收 colo/cultus 耕作·栖居义：colony / colonial 池内，culture / cultivate / colonize
 *   为已登记 claude-fallback；collide（colidere 撞击）与 colander / percolate（colare 过滤）
 *   均非本根，不回填、不串根。
 * - lumin / therm 五词全部来自池内 harvest；hypothermia 是体温过低。
 * - 本波 30 根均为台账新根，本组 25 词在已落盘词表中无同根词，因此每词 cognates
 *   只取本根 5 词中其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── cal-beautiful（καλός 美丽·华美） ───────────────────────────

const CAL_BEAUTIFUL_COGNATES = ['calligraphy', 'kaleidoscope', 'calisthenics', 'Callisto', 'Calliope'] as const;

const CAL_BEAUTIFUL_WORDS: DraftWord[] = [
  {
    surface: 'calligraphy',
    pos: 'n',
    cefr: 'B2',
    gloss: '书法，美术字',
    decomposition: [
      {
        form: 'calligraph',
        lemma: 'καλός / κάλλος',
        type: 'root',
        lang: 'greek',
        coreImage: '美丽·华美',
      },
      { form: 'y', lemma: '-graphia（书写、描绘）', type: 'suffix', lang: 'greek', coreImage: '把字写得美丽' },
    ],
    morphemeGloss:
      'calligraph-(κάλλος「美、美」的组合式) + -y(-graphia「书写、描绘」)：把文字书写成美丽的样子 → 书法、美术字',
    mnemonic:
      '书法老师铺开宣纸，手腕起伏之间，一笔一画都像花朵展开——用“美的书写”练习写字，就是 κάλλος 美 + γράφω 写 → calligraphy',
    examples: [
      {
        en: 'Her calligraphy turned a simple wedding invitation into a miniature work of art.',
        zh: '她的书法把一张简单的婚礼请柬变成了一件微型艺术品。',
      },
    ],
    collocations: ['beautiful calligraphy', 'practice calligraphy', 'Chinese calligraphy'],
    synonyms: ['handwriting art', 'lettering'],
    antonyms: ['illegible handwriting'],
    cognates: CAL_BEAUTIFUL_COGNATES.filter((s) => s !== 'calligraphy'),
    irregularities: [
      'root-teaching-required：calligraphy 是 καλός「美丽·华美」根 B2 名词入口——calligraph-(美) + -y(书写) 把“书法”还原成“美丽的书写”，学生由此抓住 cal-beautiful = 美，再进 kaleidoscope(美丽之形) / calisthenics(美的力量) / Callisto / Calliope 就有共同抓手。',
      '词源引文：calligraphy 经法语 calligraphie 借自希腊 καλλιγραφία「pretty writing」，由 κάλλος「beauty」 + γράφω「to draw」构成——cache 原文明写 from κάλλος||beauty + γράφω||to draw。',
      '术语边界：calligraphy 既可指一般意义上的“书法”，也可特指装饰性手写艺术；它强调字形之美，不是普通的 handwriting（书写）或 printing（印刷）。',
      '词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'kaleidoscope',
    pos: 'n',
    cefr: 'B2',
    gloss: '万花筒；千变万化的景象',
    decomposition: [
      {
        form: 'kaleidoscop',
        lemma: 'καλός / εἶδος',
        type: 'root',
        lang: 'greek',
        coreImage: '美丽·华美',
      },
      { form: 'e', lemma: '-scope（观察仪器）', type: 'suffix', lang: 'greek', coreImage: '用来观看美丽图案的仪器' },
    ],
    morphemeGloss:
      'kaleido-(καλός「美丽」 + εἶδος「形状、形象」) + -scope(观察仪器)：能看美丽形状的筒状仪器 → 万花筒；转义为不断变化的斑斓景象',
    mnemonic:
      '孩子把彩色碎玻璃装进小筒，轻轻一转，原本零散的碎片就拼成对称花朵——“美丽之形”的观察筒，就是 kaleidoscope',
    examples: [
      {
        en: 'Looking through the kaleidoscope, she watched the coloured fragments arrange themselves into a new pattern.',
        zh: '透过万花筒看去，她看到彩色碎片组合成了新的图案。',
      },
    ],
    collocations: ['look through a kaleidoscope', 'a kaleidoscope of colours', 'a kaleidoscope of experiences'],
    synonyms: ['changing pattern', 'mosaic of colours'],
    antonyms: ['monotone view'],
    cognates: CAL_BEAUTIFUL_COGNATES.filter((s) => s !== 'kaleidoscope'),
    irregularities: [
      'root-teaching-required：kaleidoscope 是 καλός「美丽·华美」根 B2 名词入口——kaleido-(美丽之形) + -scope(观察仪器) 把“万花筒”还原成“看美丽形状的仪器”，学生由此抓住 cal-beautiful = 美，再进 calligraphy(美的书写) / calisthenics(美的力量) / Callisto / Calliope 就有共同抓手。',
      '词源引文：kaleidoscope 由 καλός「beautiful, lovely」 + εἶδος「form, image, shape」 + -scope(观察仪器) 构成，David Brewster 于 1781 年前后创造——cache 原文明写 from καλός|t=beautiful, lovely + εἶδος|t=form, image, shape + -scope。',
      '术语边界：本卡先教仪器本义“万花筒”，再教引申义“变化多端的斑斓景象”；a kaleidoscope of colours / experiences 中的 kaleidoscope 已不是可拿在手里的玩具。',
      '词频注记：frequencyRank 26000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 26000,
    difficulty: 2,
  },
  {
    surface: 'calisthenics',
    pos: 'n',
    cefr: 'C1',
    gloss: '健美体操，健身操',
    decomposition: [
      {
        form: 'calisthen',
        lemma: 'κάλλος / σθένος',
        type: 'root',
        lang: 'greek',
        coreImage: '美丽·华美',
      },
      { form: 'ics', lemma: '-ics（…术、…练习）', type: 'suffix', lang: 'greek', coreImage: '通过训练获得美的力量' },
    ],
    morphemeGloss:
      'calisthen-(κάλλος「美」 + σθένος「力量」) + -ics(…术、…练习)：让身体既美丽又有力量的体操练习 → 健美体操、健身操',
    mnemonic:
      '体育课上，教练让大家伸展、跳跃、收紧核心，动作整齐得像舞蹈——用“美 + 力量”训练身体，就是 calisthenics',
    examples: [
      {
        en: 'The dance school begins each morning with calisthenics to warm up the whole body.',
        zh: '舞蹈学校每天早晨先做健美体操，为全身热身。',
      },
    ],
    collocations: ['morning calisthenics', 'do calisthenics', 'basic calisthenics exercises'],
    synonyms: ['body-conditioning exercises', 'physical training'],
    antonyms: ['sedentary activity'],
    cognates: CAL_BEAUTIFUL_COGNATES.filter((s) => s !== 'calisthenics'),
    irregularities: [
      'root-teaching-required：calisthenics 是 καλός「美丽·华美」根 C1 名词入口——calisthen-(美 + 力) + -ics(…练习) 把“健美体操”还原成“让身体变美变强的训练”，学生由此抓住 cal-beautiful 不只修饰外观，也修饰“通过力量达到的美”，再进 calligraphy / kaleidoscope / Callisto / Calliope 就有共同抓手。',
      '词源引文：calisthenics 由 κάλλος「beauty」 + σθένος「strength」 + -ics 构成——cache 原文明写 grc κάλλος<t:beauty>|grc σθένος<t:strength>|-ics。',
      '术语边界：calisthenics 是全身性的徒手体操或健身练习，不特指器械举重；它与 calligraphy 的共同点是“美”，但 calisthenics 的美来自力量与动作。',
      '词频注记：frequencyRank 39000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 39000,
    difficulty: 3,
  },
  {
    surface: 'Callisto',
    pos: 'n',
    cefr: 'C2',
    gloss: '卡利斯托（希腊神话人物；木卫四）',
    decomposition: [
      {
        form: 'calli',
        lemma: 'καλλι- / κάλλιστος',
        type: 'root',
        lang: 'greek',
        coreImage: '美丽·华美',
      },
      { form: 'sto', lemma: '-τώ（阴性专名尾）', type: 'suffix', lang: 'greek', coreImage: '最美丽的那位女性' },
    ],
    morphemeGloss:
      'calli-(καλλι-「美丽」，与 κάλλιστος「最美丽的」相关) + -sto(阴性专名尾)：最美丽的人 → Callisto，希腊神话中的仙女，也是木星的第四颗卫星',
    mnemonic:
      '天文课上老师指着夜空中的木卫四说：这颗卫星的名字来自“最美丽者”——神话里的卡利斯托，也把“美”的名字带进了星空',
    examples: [
      {
        en: 'In the star chart, Callisto is marked as the fourth moon of Jupiter.',
        zh: '在星图上，Callisto 被标为木星的第四颗卫星。',
      },
    ],
    collocations: ['the moon Callisto', 'Jupiter’s moon Callisto', 'the myth of Callisto'],
    synonyms: ['Kallisto'],
    antonyms: [],
    cognates: CAL_BEAUTIFUL_COGNATES.filter((s) => s !== 'Callisto'),
    irregularities: [
      'root-teaching-required：Callisto 是 καλλι-「美丽」根 C2 专名入口——calli-(美丽) + -sto(阴性专名尾) 把“卡利斯托”还原成“最美丽的人”，学生由此看到 cal-beautiful 也能进入神话与天文专名，再进 calligraphy / kaleidoscope / calisthenics / Calliope 就有共同抓手。',
      '词源引文：Callisto 源自希腊 Καλλιστώ；台账本卡按 καλλι-「美丽」与 κάλλιστος「最美丽的」回指 καλός 家族——cache 原文为 From der grc Καλλιστώ。',
      '术语边界：Callisto 是专名，首字母必须大写；它既指希腊神话中的仙女，也指木卫四，课堂讲解时不要把它与普通形容词最高级 callist 或其他拼写混淆。',
      '词频注记：frequencyRank 78000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 78000,
    difficulty: 3,
  },
  {
    surface: 'Calliope',
    pos: 'n',
    cefr: 'C2',
    gloss: '卡利俄佩（希腊神话缪斯；汽笛风琴）',
    decomposition: [
      {
        form: 'calli',
        lemma: 'καλλι- / ὄψ',
        type: 'root',
        lang: 'greek',
        coreImage: '美丽·华美',
      },
      { form: 'ope', lemma: 'ὄψ（声音、面容）', type: 'suffix', lang: 'greek', coreImage: '美丽的声音' },
    ],
    morphemeGloss:
      'calli-(καλλι-「美丽」) + -ope(ὄψ「声音、面容」)：美丽的声音 → Calliope，史诗与雄辩的缪斯；转义也指声音洪亮的汽笛风琴',
    mnemonic:
      '马戏团门口的汽笛风琴轰然响起，像一位女神把所有乐器的声音一起唱出来——“美丽的声音”既是缪斯 Calliope，也是那台机器',
    examples: [
      {
        en: 'Calliope is traditionally honoured as the muse of epic poetry and eloquence.',
        zh: '传统上，Calliope 被尊为史诗诗与雄辩的缪斯。',
      },
    ],
    collocations: ['the muse Calliope', 'a calliope organ', 'the name Calliope'],
    synonyms: ['Kalliope'],
    antonyms: [],
    cognates: CAL_BEAUTIFUL_COGNATES.filter((s) => s !== 'Calliope'),
    irregularities: [
      'root-teaching-required：Calliope 是 καλλι-「美丽」根 C2 专名入口——calli-(美丽) + -ope(声音) 把“卡利俄佩”还原成“美丽的声音”，学生由此看到 cal-beautiful 在神话专名中的具体画面，再进 calligraphy / kaleidoscope / calisthenics / Callisto 就有共同抓手。',
      '词源引文：Calliope 经拉丁 Calliope 借自希腊 Καλλιόπη，由 καλλι-「beautiful」 + ὄψ「voice」构成——cache 原文明写 from grc καλλι-||beautiful + grc ὄψ||voice。',
      '术语边界：Calliope 首字母必须大写；它是专名，既指缪斯，也可指一种汽笛风琴，不能当作普通名词“好听的声音”来用。',
      '词频注记：frequencyRank 86000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 86000,
    difficulty: 3,
  },
];

const CAL_BEAUTIFUL_CLOZE: DraftCloze[] = [
  {
    wordId: 'calligraphy',
    sentence: 'The wedding invitation was written by hand, and its flowing strokes were admired as fine ______.',
  },
  {
    wordId: 'kaleidoscope',
    sentence: 'When the child turned the tube, the coloured fragments formed a new design inside the ______.',
  },
  {
    wordId: 'calisthenics',
    sentence: 'The coach led the class through a warm-up of stretching and jumping drills called ______.',
  },
  {
    wordId: 'callisto',
    sentence: 'Astronomers identified ______ as the fourth moon circling Jupiter.',
  },
  {
    wordId: 'calliope',
    sentence: 'The museum guide explained that ______ was honoured as the muse of epic poetry.',
  },
];

const CAL_BEAUTIFUL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'calligraphy',
    translation: '婚礼请柬是手写的，人们称赞它流畅的笔画是精美的书法。',
    explanation:
      'flowing strokes 与 admired as fine ______ 都指向“笔画优美、具有艺术性的书写”；calligraph-(κάλλος 美) + -y(书写) 正是“美的书写”，故选 calligraphy；kaleidoscope 是观察仪器，calisthenics 是体操练习，Callisto / Calliope 是专名，词性与语义都不能被 fine ______ 选中。',
  },
  {
    wordId: 'kaleidoscope',
    translation: '孩子转动管筒时，彩色碎片在里面形成了一幅新图案。',
    explanation:
      'turned the tube 与 coloured fragments formed a new design 提示空位是一种筒状观察玩具；kaleido-(美丽之形) + -scope(观察仪器) 指向“看美丽图案的仪器”，故选 kaleidoscope；calligraphy 是书写艺术，calisthenics 是身体训练，Callisto / Calliope 是神话或天文专名，均不能作“inside the ______”的容器。',
  },
  {
    wordId: 'calisthenics',
    translation: '教练带领全班做了一套伸展和跳跃的热身练习，这套练习叫作健美体操。',
    explanation:
      'stretching and jumping drills 与 called ______ 要求填入一组徒手体操练习的名称；calisthen-(美 + 力) + -ics(…练习) 指向“让身体变美变强的训练”，故选 calisthenics；calligraphy / kaleidoscope 与书写或观察有关，Callisto / Calliope 是专名，词性与训练语境都不合。',
  },
  {
    wordId: 'callisto',
    translation: '天文学家确认 Callisto 是环绕木星的第四颗卫星。',
    explanation:
      'the fourth moon circling Jupiter 锁定“木星的第四颗卫星”这一专名；Callisto 首字母大写、属于 cal-beautiful 家族，且课文按 calli-「美丽」回指，故选 Callisto；Calliope 是另一位缪斯专名，calligraphy / kaleidoscope / calisthenics 是普通名词，均不能与 the fourth moon 搭配。',
  },
  {
    wordId: 'calliope',
    translation: '博物馆讲解员解释说，Calliope 被尊为史诗诗的缪斯。',
    explanation:
      'the muse of epic poetry 明确要求填入与史诗有关的缪斯专名；Calliope 由 calli-(美丽) + -ope(声音) 构成，正对应“美丽的声音”与史诗雄辩，故选 Calliope；Callisto 是木卫四或神话人物，calligraphy / kaleidoscope / calisthenics 是普通名词，均不能成为 the muse of epic poetry。',
  },
];

const CAL_BEAUTIFUL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '美 + 书写 / 形象',
      gloss: 'κάλλος「美」与 γράφω「写」、εἶδος「形」组合，产生书法与万花筒',
      hook: '一笔写出花朵般的字，或把彩色碎片转成对称图案',
      words: ['calligraphy', 'kaleidoscope'],
    },
    {
      sense: '美 + 力量',
      gloss: 'κάλλος「美」与 σθένος「力」组合，成为健美体操',
      hook: '伸展跳跃之后，身体既灵活又有力量',
      words: ['calisthenics'],
    },
    {
      sense: '美 + 专名',
      gloss: 'καλλι-「美丽」进入神话人物与天文卫星的专名',
      hook: '木卫四和史诗缪斯，都把“美”写进了名字',
      words: ['Callisto', 'Calliope'],
    },
  ],
  memoryHook:
    'καλός / κάλλος「美丽·华美」：把美写下来是 calligraphy，把美转出来是 kaleidoscope，把美练出来是 calisthenics，把美写进神话与星空是 Callisto 和 Calliope。',
  analogies: [
    'calligraphy 与 handwriting：前者强调笔画之美，后者只强调把字写出来；书法可以是 handwriting，但 handwriting 不一定是 calligraphy。',
    'kaleidoscope 与 telescope：两者都以 -scope 结尾，但 kaleidoscope 看的是美丽图案，telescope 看的是远处天体。',
    'calisthenics 与 calisthenic movements：前者是练习的整体名称，后者是其中的动作；教学先记“美 + 力”，再扩展词形。',
    'Callisto 与 Calliope 都是大写专名，但一个是神话人物 / 木卫四，一个是史诗缪斯；cognates 只在本根内使用，不与普通词跨族拼接。',
  ],
};

// ─────────────────────────── cal（caleo / calor 灼热·暖） ───────────────────────────

const CAL_COGNATES = ['calorie', 'calorimeter', 'caldarium', 'caldera', 'calefaction'] as const;

const CAL_WORDS: DraftWord[] = [
  {
    surface: 'calorie',
    pos: 'n',
    cefr: 'B1',
    gloss: '卡路里（热量单位）',
    decomposition: [
      {
        form: 'calor',
        lemma: 'caleo / calor',
        type: 'root',
        lang: 'latin',
        coreImage: '灼热·暖',
      },
      { form: 'ie', lemma: '-ie（能量、度量名词尾）', type: 'suffix', lang: 'latin', coreImage: '表示热量的单位' },
    ],
    morphemeGloss:
      'calor-(拉丁 calor「热、暖」) + -ie(能量、度量名词尾)：热量的计量单位 → 卡路里',
    mnemonic:
      '营养师指着食物包装说“这碗面有五百个热量单位”，让人想起热量从拉丁语 calor 来——衡量食物能提供多少热的单位就是 calorie',
    examples: [
      {
        en: 'A small handful of almonds contains about 170 calories.',
        zh: '一小把杏仁大约含有 170 卡路里。',
      },
    ],
    collocations: ['calorie intake', 'low-calorie snack', 'burn calories'],
    synonyms: ['unit of heat', 'energy unit'],
    antonyms: [],
    cognates: CAL_COGNATES.filter((s) => s !== 'calorie'),
    irregularities: [
      'root-teaching-required：calorie 是 caleo/calor「灼热·暖」根 B1 名词入口——calor-(热) + -ie(热量单位) 把“卡路里”还原成“热量的计量”，学生由此抓住 cal = 热，再进 calorimeter / caldarium / caldera / calefaction 就有共同抓手。',
      '词源引文：calorie 经法语 calorie 由拉丁 calor 构成，最初定义为大卡——cache 原文明写 formed from der la calor。',
      '术语边界：calorie 是能量单位，不是食物本身；食品标签上的 calorie 通常指营养学中的热量，和物理上的热单位同源，但语境不同。',
      '词频注记：frequencyRank 3500 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 3500,
    difficulty: 1,
  },
  {
    surface: 'calorimeter',
    pos: 'n',
    cefr: 'C1',
    gloss: '量热器，热量计',
    decomposition: [
      {
        form: 'calorimet',
        lemma: 'caleo / calor',
        type: 'root',
        lang: 'latin',
        coreImage: '灼热·暖',
      },
      { form: 'er', lemma: '-meter（测量仪器）', type: 'suffix', lang: 'latin', coreImage: '测量热量的仪器' },
    ],
    morphemeGloss:
      'calorimet-(calor「热、暖」) + -er(-meter 测量仪器)：测量热量的仪器 → 量热器、热量计',
    mnemonic:
      '化学实验里，样品燃烧释放的热被量热器里的水吸收，温度升了多少，就能倒推出热量——“量热的仪器”就是 calorimeter',
    examples: [
      {
        en: 'The technician used a calorimeter to measure how much heat the sample released.',
        zh: '技术人员用量热器测量样品释放了多少热量。',
      },
    ],
    collocations: ['use a calorimeter', 'bomb calorimeter', 'measure with a calorimeter'],
    synonyms: ['heat-measuring device', 'thermal measurement apparatus'],
    antonyms: [],
    cognates: CAL_COGNATES.filter((s) => s !== 'calorimeter'),
    irregularities: [
      'root-teaching-required：calorimeter 是 caleo/calor「灼热·暖」根 C1 名词入口——calorimet-(热) + -er(测量仪器) 把“量热器”还原成“测量热量的机器”，学生由此抓住 cal = 热，再进 calorie / caldarium / caldera / calefaction 就有共同抓手。',
      '词源引文：calorimeter 由拉丁 calor「warmth, heat」 + -meter 构成——cache 原文明写 from der la calor|t=warmth, heat + affix -meter。',
      '术语边界：calorimeter 是实验室仪器，测量“热量”，不是 thermometer（测温度的温度计）；温度与热量相关，但仪器和读数不同。',
      '词频注记：frequencyRank 41000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 41000,
    difficulty: 3,
  },
  {
    surface: 'caldarium',
    pos: 'n',
    cefr: 'C2',
    gloss: '热水浴室（古罗马浴场）',
    decomposition: [
      {
        form: 'caldari',
        lemma: 'caleo / calor',
        type: 'root',
        lang: 'latin',
        coreImage: '灼热·暖',
      },
      { form: 'um', lemma: '-arium（与…有关的场所、器具）', type: 'suffix', lang: 'latin', coreImage: '盛放热水的浴室' },
    ],
    morphemeGloss:
      'caldari-(caldus「热的」，与 caleo「变热」相关) + -um(-arium 与…有关的场所)：供人洗热水的房间 → 古罗马浴场中的热水浴室',
    mnemonic:
      '罗马浴场从温水池走到热水池，热气扑面的那间就是 caldarium——像一口“热的房间”，连名字都带着 caleo 的温度',
    examples: [
      {
        en: 'Visitors to the reconstructed Roman baths could rest in the heated caldarium.',
        zh: '参观重建的罗马浴场的游客可以在加热的热水浴室中休息。',
      },
    ],
    collocations: ['Roman caldarium', 'enter the caldarium', 'heated caldarium'],
    synonyms: ['hot bath chamber', 'hot room'],
    antonyms: ['frigidarium'],
    cognates: CAL_COGNATES.filter((s) => s !== 'caldarium'),
    irregularities: [
      'root-teaching-required：caldarium 是 caleo/calor「灼热·暖」根 C2 名词入口——caldari-(热) + -um(场所) 把“热水浴室”还原成“有热水的房间”，学生由此抓住 cal = 热，再进 calorie / calorimeter / caldera / calefaction 就有共同抓手。',
      '词源引文：caldarium 是拉丁 caldārium「room containing warm water for bathing」，来自 caldārius「适合沐浴的」，calidus 的变体，最终来自 caleō「to be warm or hot; glow」——cache 原文明写 from calidus|alt=calidus, from caleō||to be warm or hot; glow。',
      '术语边界：caldarium 是古罗马浴场中专门的热水浴室，不是现代普通浴室；它与 frigidarium（冷水浴室）相对。',
      '词频注记：frequencyRank 90000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
  {
    surface: 'caldera',
    pos: 'n',
    cefr: 'C2',
    gloss: '火山口，破火山口',
    decomposition: [
      {
        form: 'calder',
        lemma: 'caleo / calor',
        type: 'root',
        lang: 'latin',
        coreImage: '灼热·暖',
      },
      { form: 'a', lemma: '-a（阴性名词尾）', type: 'suffix', lang: 'latin', coreImage: '像热锅一样的凹陷' },
    ],
    morphemeGloss:
      'calder-(源自拉丁 caldāria「热水浴锅」，与 calor「热」同族) + -a(阴性名词尾)：像大热锅一样的凹陷 → 火山喷发后形成的锅形火山口',
    mnemonic:
      '火山顶部塌下去，留下一个巨大的圆形凹坑，像一口煮沸后被掀开的锅——那口“热锅”形状的火山口就是 caldera',
    examples: [
      {
        en: 'The ancient eruption left a wide caldera that later filled with rainwater.',
        zh: '那次古老的喷发留下了一个宽阔的火山口，后来积满了雨水。',
      },
    ],
    collocations: ['volcanic caldera', 'collapse into a caldera', 'a wide caldera'],
    synonyms: ['crater', 'volcanic depression'],
    antonyms: ['volcanic cone'],
    cognates: CAL_COGNATES.filter((s) => s !== 'caldera'),
    irregularities: [
      'root-teaching-required：caldera 是 caleo/calor「灼热·暖」根 C2 名词入口——calder-(热锅) + -a(名词尾) 把“火山口”还原成“像热锅一样的凹陷”，学生由此抓住 cal = 热，再进 calorie / calorimeter / caldarium / calefaction 就有共同抓手。',
      '词源引文：caldera 借自西班牙语 caldera「cauldron」，源自拉丁 caldāria「warm bath」，再来自 caldārium——cache 原文明写 from es caldera|t=cauldron, from la caldāria|t=warm bath, from caldārium。',
      '术语边界：caldera 是火山喷发或塌陷形成的大型锅状凹陷，比普通 crater 更大；它与 caldarium 同有“热锅”意象，但一个是地质构造，一个是浴场房间。',
      '词频注记：frequencyRank 64000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 64000,
    difficulty: 3,
  },
  {
    surface: 'calefaction',
    pos: 'n',
    cefr: 'C2',
    gloss: '加热，增温过程',
    decomposition: [
      {
        form: 'calefact',
        lemma: 'caleo / calor',
        type: 'root',
        lang: 'latin',
        coreImage: '灼热·暖',
      },
      { form: 'ion', lemma: '-io, -ionis（行为、过程）', type: 'suffix', lang: 'latin', coreImage: '把东西加热的过程' },
    ],
    morphemeGloss:
      'calefact-(拉丁 calefacere「使变热」，caleo「变热」 + facere「使、做」) + -ion(行为、过程)：使物体变热的过程 → 加热、增温过程',
    mnemonic:
      '冷水壶接上电源后，指示灯亮起，水温一点点升高——这个“让水变热”的过程，就叫 calefaction',
    examples: [
      {
        en: 'The engineer monitored the calefaction of the chamber before starting the reaction.',
        zh: '工程师在开始反应前监测了容器的加热过程。',
      },
    ],
    collocations: ['the calefaction process', 'monitor calefaction', 'rapid calefaction'],
    synonyms: ['heating', 'warming'],
    antonyms: ['cooling'],
    cognates: CAL_COGNATES.filter((s) => s !== 'calefaction'),
    irregularities: [
      'root-teaching-required：calefaction 是 caleo/calor「灼热·暖」根 C2 名词入口——calefact-(使变热) + -ion(过程) 把“加热过程”还原成“使物体变热的行为”，学生由此抓住 cal = 热，再进 calorie / calorimeter / caldarium / caldera 就有共同抓手。',
      '词源引文：calefaction 借自拉丁 calefactio，属于使动结构 calefacere「使变热」的行为名词——cache 词源树明写 la:calefactio<alt:calefactiō, calefactiōnem>。',
      '术语边界：calefaction 强调“加热的过程”，不是热度本身，也不是温度计读数；它与 heating 近义，但更偏技术或正式语体。',
      '词频注记：frequencyRank 95000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 95000,
    difficulty: 3,
  },
];

const CAL_CLOZE: DraftCloze[] = [
  {
    wordId: 'calorie',
    sentence: 'The nutrition label lists the energy value of the snack as 220 ______.',
  },
  {
    wordId: 'calorimeter',
    sentence: 'The laboratory ______ measured the heat given off by the burning material.',
  },
  {
    wordId: 'caldarium',
    sentence: 'Tourists exploring the restored baths entered the steamy room intended for soaking in hot water, the ______.',
  },
  {
    wordId: 'caldera',
    sentence: 'After the volcano collapsed inward, it left a broad, bowl-shaped depression called a ______.',
  },
  {
    wordId: 'calefaction',
    sentence: 'The engineer observed the steady rise in the liquid’s temperature during the ______.',
  },
];

const CAL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'calorie',
    translation: '营养标签把这份零食的能量值列为 220 卡路里。',
    explanation:
      'nutrition label、energy value 与数字 220 共同指向“热量单位”；calor-(热) + -ie(度量名词) 构成 calorie，故选 calorie；calorimeter 是测量热量的仪器，caldarium / caldera 是场所或地质构造，calefaction 是过程，均不能被 220 ______ 选为数值单位。',
  },
  {
    wordId: 'calorimeter',
    translation: '实验室的那台设备测量燃烧材料释放的热量。',
    explanation:
      'laboratory device 与 measured the heat 要求填入测量热量的仪器；calorimet-(热量) + -er(-meter 测量仪器) 正是 calorimeter，故选 calorimeter；calorie 是热量单位，caldarium 是浴室，caldera 是火山口，calefaction 是加热过程，均不是实验室设备。',
  },
  {
    wordId: 'caldarium',
    translation: '参观修复浴场的游客进入了充满蒸汽、供人泡热水的房间，即热水浴室。',
    explanation:
      'restored baths、steam、soaking in hot water 锁定“古罗马热水浴室”这一场所；caldari-(热的场所) + -um(-arium) 即 caldarium，故选 caldarium；calorie 是单位，calorimeter 是仪器，caldera 是火山口，calefaction 是过程，均不符合房间语境。',
  },
  {
    wordId: 'caldera',
    translation: '火山向内塌陷后，留下了一个宽阔的碗状凹陷，叫作火山口。',
    explanation:
      'volcano collapsed inward 与 bowl-shaped depression 明确描述大型锅状凹陷；calder-(热锅) + -a(名词尾) 来自“热锅”意象，故选 caldera；caldarium 是浴场房间，calorie 是热量单位，calorimeter 是仪器，calefaction 是过程，均不能填入 a broad depression。',
  },
  {
    wordId: 'calefaction',
    translation: '工程师观察了液体温度在加热过程中的稳定上升。',
    explanation:
      'steady rise in temperature during the ______ 要求填入“使液体升温”的过程名词；calefact-(使变热) + -ion(行为、过程) 即 calefaction，故选 calefaction；calorie 是单位，calorimeter 是仪器，caldarium / caldera 是场所，均不是温度上升的过程。',
  },
];

const CAL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '热的单位',
      gloss: '拉丁 calor「热」成为热量单位 calorie',
      hook: '看食品标签，把食物能释放的热写成数字',
      words: ['calorie'],
    },
    {
      sense: '热的测量',
      gloss: 'calor + -meter 产生量热器 calorimeter',
      hook: '样品燃烧后，量热器里的水温告诉你热量多少',
      words: ['calorimeter'],
    },
    {
      sense: '热的场所与形状',
      gloss: '热水浴室 caldarium，像热锅的火山口 caldera',
      hook: '罗马人泡热水，火山留下一只巨大的锅',
      words: ['caldarium', 'caldera'],
    },
    {
      sense: '加热的行为',
      gloss: 'calefact- + -ion 表示使物体变热的过程',
      hook: '水从凉到温，中间发生的那一步叫加热',
      words: ['calefaction'],
    },
  ],
  memoryHook:
    'caleo / calor「灼热·暖」：热量可以用 calorie 数出来，用 calorimeter 测出来，在 caldarium 里洗出来，在 caldera 里塌出来，用 calefaction 加出来。',
  analogies: [
    'calorie 与 calorimeter：一个是热量的单位，一个是测量热量的仪器；数值与工具不要混用。',
    'caldarium 与 caldera：前者是人泡热水的房间，后者是火山塌成的锅形凹陷，共享“热锅”意象但领域不同。',
    'calefaction 与 warming：两者都可表示加热，但 calefaction 更正式、偏技术语，常用于描述物理或工程过程。',
    'cal 与 cal-beautiful：虽然拼写同形，但本根来自拉丁 caleo/calor，表示热；καλός 美丽族归 cal-beautiful，两族互不作为 cognates。',
  ],
};

// ─────────────────────────── col（colo / cultus 耕作·栖居） ───────────────────────────

const COL_COGNATES = ['colony', 'culture', 'colonial', 'cultivate', 'colonize'] as const;

const COL_WORDS: DraftWord[] = [
  {
    surface: 'colony',
    pos: 'n',
    cefr: 'B1',
    gloss: '殖民地；聚居群落',
    decomposition: [
      {
        form: 'colon',
        lemma: 'colo / cultus',
        type: 'root',
        lang: 'latin',
        coreImage: '耕作·栖居',
      },
      { form: 'y', lemma: '-ia（地点、集合名词尾）', type: 'suffix', lang: 'latin', coreImage: '耕作者或居住者聚集之地' },
    ],
    morphemeGloss:
      'colon-(colo「耕作、居住」，colonus「耕作者、移民」) + -y(-ia 地点、集合名词)：耕作者迁居并建立聚落之处 → 殖民地；也可泛指聚居群落',
    mnemonic:
      '农民带着种子和工具迁到新土地，先耕地再建村——“有人耕作、居住的地方”就是 colony',
    examples: [
      {
        en: 'The empire established a colony on the fertile coast and sent farmers to settle it.',
        zh: '这个帝国在肥沃的海岸建立了殖民地，并派农民去定居。',
      },
    ],
    collocations: ['establish a colony', 'former colony', 'an ant colony'],
    synonyms: ['settlement', 'territory', 'community'],
    antonyms: ['independent state'],
    cognates: COL_COGNATES.filter((s) => s !== 'colony'),
    irregularities: [
      'root-teaching-required：colony 是 colo/cultus「耕作·栖居」根 B1 名词入口——colon-(耕作、居住) + -y(地点) 把“殖民地”还原成“耕作者建立聚落的地方”，学生由此抓住 col = 耕作 / 栖居，再进 culture / colonial / cultivate / colonize 就有共同抓手。',
      '词源引文：colony 经中古英语 colane 来自拉丁 colōnia，源自 colōnus「farmer; colonist」与 colō「till, cultivate, worship」——cache 原文明写 from la colōnia from colōnus||farmer; colonist, from colō||till, cultivate, worship。',
      '术语边界：colony 既可指政治意义上的殖民地，也可指动物或人群的聚居群落；两种用法都来自“一群人或生物住在一起、经营土地或空间”的钩子。',
      '词频注记：frequencyRank 2900 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 2900,
    difficulty: 2,
  },
  {
    surface: 'culture',
    pos: 'n',
    cefr: 'B1',
    gloss: '文化；栽培，培养',
    decomposition: [
      {
        form: 'cultur',
        lemma: 'colo / cultus',
        type: 'root',
        lang: 'latin',
        coreImage: '耕作·栖居',
      },
      { form: 'e', lemma: '-ura（行为、结果）', type: 'suffix', lang: 'latin', coreImage: '耕耘与培育形成的成果' },
    ],
    morphemeGloss:
      'cultur-(cultus，colō「耕作、培育、敬奉」的完成被动分词) + -ura(行为、结果)：耕耘、培育的行为与结果 → 文化；在生物学中也可指培养',
    mnemonic:
      '一块荒地经过翻土、播种、照料，最后长出整齐的作物；一个社群也像被“培育”出来的作品，这就是 culture',
    examples: [
      {
        en: 'Living abroad for a year gave her a deeper understanding of local culture.',
        zh: '在国外生活一年让她对当地文化有了更深的理解。',
      },
    ],
    collocations: ['local culture', 'corporate culture', 'cell culture'],
    synonyms: ['civilization', 'customs', 'cultivation'],
    antonyms: [],
    cognates: COL_COGNATES.filter((s) => s !== 'culture'),
    irregularities: [
      'root-teaching-required：culture 是 colo/cultus「耕作·栖居」根 B1 名词入口——cultur-(培育) + -ura(行为、结果) 把“文化”还原成“被耕耘、培育出来的成果”，学生由此抓住 col = 耕作 / 栖居，再进 colony / colonial / cultivate / colonize 就有共同抓手。',
      '词源引文：culture 经古法语 culture 来自拉丁 cultūra「cultivation; culture」，来自 colō 的完成被动分词 cultus「till, cultivate, to grow, worship」——cache 原文明写 from la cultūra from cultus, perfect passive participle of colō。',
      '术语边界：culture 最常见义是“文化”，也可指生物学中的“培养”；两义都来自“培育、照料、使之成长”，不要把 culture 只记成艺术或习俗。',
      '词频注记：frequencyRank 380 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 380,
    difficulty: 1,
  },
  {
    surface: 'colonial',
    pos: 'adj',
    cefr: 'B2',
    gloss: '殖民的；殖民时期的',
    decomposition: [
      {
        form: 'colon',
        lemma: 'colo / cultus',
        type: 'root',
        lang: 'latin',
        coreImage: '耕作·栖居',
      },
      { form: 'ial', lemma: '-ial（与…有关的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '与殖民地或殖民统治有关的' },
    ],
    morphemeGloss:
      'colon-(殖民地、聚落) + -ial(-ial 与…有关的形容词尾)：与殖民地、殖民统治有关的 → 殖民的、殖民时期的',
    mnemonic:
      '老城区保留着百年前的码头和总督府，导游说“这是 colonial 建筑”——把“殖民地”的身份贴在建筑上，就是 colonial',
    examples: [
      {
        en: 'The museum preserves colonial architecture from the eighteenth century.',
        zh: '博物馆保存着十八世纪的殖民时期建筑。',
      },
    ],
    collocations: ['colonial rule', 'colonial architecture', 'colonial history'],
    synonyms: ['imperial', 'settler-era'],
    antonyms: ['postcolonial', 'independent'],
    cognates: COL_COGNATES.filter((s) => s !== 'colonial'),
    irregularities: [
      'root-teaching-required：colonial 是 colo/cultus「耕作·栖居」根 B2 形容词入口——colon-(殖民地、聚落) + -ial(与…有关的) 把“殖民的”还原成“与殖民地有关的”，学生由此抓住 col = 耕作 / 栖居，再进 colony / culture / cultivate / colonize 就有共同抓手。',
      '词源引文：colonial 由名词 colony 加形容词尾 -al 构成——cache 原文明写 ety colony|-al<id=adjectival suffix>。',
      '术语边界：colonial 是形容词，常修饰 rule / history / architecture；它不是名词，不要把 “a colonial” 当作“殖民者”来用。',
      '词频注记：frequencyRank 4300 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 4300,
    difficulty: 2,
  },
  {
    surface: 'cultivate',
    pos: 'v',
    cefr: 'B2',
    gloss: '耕作，种植；培养，建立',
    decomposition: [
      {
        form: 'cultivat',
        lemma: 'colo / cultus',
        type: 'root',
        lang: 'latin',
        coreImage: '耕作·栖居',
      },
      { form: 'e', lemma: '-e（动词尾）', type: 'suffix', lang: 'latin', coreImage: '持续照料土地或关系' },
    ],
    morphemeGloss:
      'cultivat-(拉丁 cultivō「耕作」，来自 cultīvus「已耕的」与 cultus「colō 的完成被动分词」) + -e(动词尾)：耕作、照料土地 → 种植；引申为培养能力、建立关系',
    mnemonic:
      '园丁每天松土、浇水、除虫，半年后荒地变成菜园；朋友之间的信任也要每天“耕一耕”，这就是 cultivate',
    examples: [
      {
        en: 'The program helps students cultivate the habit of reading for pleasure.',
        zh: '这个项目帮助学生培养为兴趣而阅读的习惯。',
      },
    ],
    collocations: ['cultivate land', 'cultivate a skill', 'cultivate relationships'],
    synonyms: ['farm', 'grow', 'develop', 'nurture'],
    antonyms: ['neglect', 'abandon'],
    cognates: COL_COGNATES.filter((s) => s !== 'cultivate'),
    irregularities: [
      'root-teaching-required：cultivate 是 colo/cultus「耕作·栖居」根 B2 动词入口——cultivat-(耕作、培育) + -e(动词尾) 把“培养”还原成“像照料土地一样持续照料某物”，学生由此抓住 col = 耕作 / 栖居，再进 colony / culture / colonial / colonize 就有共同抓手。',
      '词源引文：cultivate 来自中世纪拉丁 cultivātus，cultivō「till, cultivate」的完成被动分词，再来自 cultīvus「tilled」与 cultus，colō「till, cultivate」的完成被动分词——cache 原文明写 from la-med cultivātus ... from la cultīvus ... from la cultus ... of colō。',
      '术语边界：cultivate 本义是耕地，常引申为培养习惯、技能或关系；“培养感情”不能换成“培养细胞”之外的所有语境，但都保留“照料使之成长”的核心。',
      '词频注记：frequencyRank 3600 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 3600,
    difficulty: 2,
  },
  {
    surface: 'colonize',
    pos: 'v',
    cefr: 'B2',
    gloss: '殖民，开拓；占据，侵入',
    decomposition: [
      {
        form: 'coloniz',
        lemma: 'colo / cultus',
        type: 'root',
        lang: 'latin',
        coreImage: '耕作·栖居',
      },
      { form: 'e', lemma: '-ize（使…化、从事…）', type: 'suffix', lang: 'latin', coreImage: '把某地变成殖民聚落' },
    ],
    morphemeGloss:
      'coloniz-(colony「殖民地、聚落」) + -ize(-ize 使…化、从事…)：使某地成为殖民地或聚居点 → 殖民、开拓；也可比喻某种事物大量占据',
    mnemonic:
      '历史课讲到探险队在新海岸插旗、建房、种地，把陌生土地变成自己的聚落——这个动作就是 colonize',
    examples: [
      {
        en: 'European powers tried to colonize distant islands during the age of exploration.',
        zh: '在大航海时代，欧洲列强试图殖民遥远的岛屿。',
      },
    ],
    collocations: ['colonize a region', 'colonize new territory', 'be colonized by'],
    synonyms: ['settle', 'establish a colony', 'occupy'],
    antonyms: ['decolonize'],
    cognates: COL_COGNATES.filter((s) => s !== 'colonize'),
    irregularities: [
      'root-teaching-required：colonize 是 colo/cultus「耕作·栖居」根 B2 动词入口——coloniz-(殖民聚落) + -ize(使…化) 把“殖民”还原成“把某地变成殖民聚落”，学生由此抓住 col = 耕作 / 栖居，再进 colony / culture / colonial / cultivate 就有共同抓手。',
      '词源引文：colonize 由名词 colony 加动词尾 -ize 构成——cache 原文明写 ety colony|-ize。',
      '术语边界：colonize 强调“开拓、建立殖民聚落”的动作；它与 colonizer（殖民者）相关，但词性不同，也不能把 colonize 直接等同于 explore（探索）。',
      '词频注记：frequencyRank 8200 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 8200,
    difficulty: 2,
  },
];

const COL_CLOZE: DraftCloze[] = [
  {
    wordId: 'colony',
    sentence: 'Farmers and families settled in the new territory and established a permanent ______.',
  },
  {
    wordId: 'culture',
    sentence: 'After a year abroad, she returned home with a richer understanding of local ______.',
  },
  {
    wordId: 'colonial',
    sentence: 'The exhibition focuses on buildings, laws, and daily life from the ______ period.',
  },
  {
    wordId: 'cultivate',
    sentence: 'The mentor encouraged the young writer to ______ her talent through daily practice.',
  },
  {
    wordId: 'colonize',
    sentence: 'During the age of exploration, European ships crossed the ocean to ______ distant islands.',
  },
];

const COL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'colony',
    translation: '农民和家庭在新领土上定居下来，建立了一个永久的殖民地。',
    explanation:
      'settled 与 established a permanent ______ 共同指向“移民建立的永久聚落”；colon-(耕作、居住) + -y(地点) 构成 colony，故选 colony；culture 是文化或培养，colonial 是形容词，cultivate / colonize 是动词，均不能被 a permanent ______ 选为地点名词。',
  },
  {
    wordId: 'culture',
    translation: '在国外生活一年后，她回到家乡，对当地文化有了更丰富的理解。',
    explanation:
      'understanding of local ______ 要求填入“当地的生活方式与传统”这一名词；cultur-(培育、耕耘的结果) + -ura 正是 culture，故选 culture；colony 是聚落，colonial 是形容词，cultivate / colonize 是动词，词性与语义都不合。',
  },
  {
    wordId: 'colonial',
    translation: '展览聚焦于殖民时期建筑、法律和日常生活。',
    explanation:
      'buildings, laws, and daily life from the ______ period 需要一个修饰 period 的形容词；colon-(殖民聚落) + -ial(与…有关的) 构成 colonial，故选 colonial；colony / culture 是名词，cultivate / colonize 是动词，均不能直接放在 period 前。',
  },
  {
    wordId: 'cultivate',
    translation: '导师鼓励这位年轻作家通过每天练习来培养她的才华。',
    explanation:
      'to ______ her talent 与 through daily practice 表示“像照料土地一样照料才能”；cultivat-(耕作、培育) + -e(动词) 构成 cultivate，故选 cultivate；colony / culture / colonial 词性不合，colonize 表示开拓殖民地，不能与 talent 搭配。',
  },
  {
    wordId: 'colonize',
    translation: '在大航海时代，欧洲船只横渡大洋，去殖民遥远的岛屿。',
    explanation:
      'ships crossed the ocean to ______ distant islands 描述“在新土地建立殖民聚落”的动作；coloniz-(殖民聚落) + -ize(使…化) 构成 colonize，故选 colonize；colony / culture 是名词，colonial 是形容词，cultivate 是耕作或培养，均不能填入 to ______ islands。',
  },
];

const COL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '耕作土地',
      gloss: 'colo「耕作、照料」直接产生 cultivate 与 culture 的核心意象',
      hook: '荒地经过翻土、播种、照料，变成收成',
      words: ['cultivate', 'culture'],
    },
    {
      sense: '建立聚落',
      gloss: 'colonus「耕作者、移民」成为 colony 与 colonize',
      hook: '移民带着工具和种子，在新土地上定居',
      words: ['colony', 'colonize'],
    },
    {
      sense: '殖民时期',
      gloss: 'colony + -ial 修饰历史、建筑与制度',
      hook: '老码头和总督府记录着殖民时期的秩序',
      words: ['colonial'],
    },
  ],
  memoryHook:
    'colo / cultus「耕作·栖居」：耕地是 cultivate，耕地后的成果与生活方式是 culture，移民建立聚落是 colony，主动开拓是 colonize，殖民时期的属性是 colonial。',
  analogies: [
    'colony 与 colonize：colony 是结果或地点，colonize 是动作；一个名词，一个动词。',
    'culture 与 cultivate：culture 是被培育出的成果，cultivate 是持续培育的行为；农业意象贯穿两词。',
    'colonial 与 colony：colonial 是形容词，修饰制度、建筑或历史；colony 是名词，指聚落或殖民地。',
    'col（colo）与 col-strain（colare）：本根是耕作、栖居；过滤义的 colander / percolate 属 colare，不列入本族 cognates。',
  ],
};

// ─────────────────────────── lumin（lumen / luminis / luminare 光亮·照明） ───────────────────────────

const LUMIN_COGNATES = ['illuminate', 'luminous', 'luminary', 'luminescence', 'luminaire'] as const;

const LUMIN_WORDS: DraftWord[] = [
  {
    surface: 'illuminate',
    pos: 'v',
    cefr: 'B2',
    gloss: '照亮；阐明',
    decomposition: [
      {
        form: 'illumin',
        lemma: 'lumen / luminis',
        type: 'root',
        lang: 'latin',
        coreImage: '光亮·照明',
      },
      { form: 'ate', lemma: '-ate（使…、做…的动词尾）', type: 'suffix', lang: 'latin', coreImage: '使某物获得光' },
    ],
    morphemeGloss:
      'illumin-(in「向内」 + lūminō「照亮」，lumen「光」) + -ate(使…的动词尾)：把光送进去、使某物明亮 → 照亮；转义为把问题讲清楚、阐明',
    mnemonic:
      '夜里停电，手电筒一亮，房间里的轮廓立刻清楚；课堂上老师一解释，难题也像被照亮了——光和理解可以共用 illuminate',
    examples: [
      {
        en: 'The lecturer used a simple diagram to illuminate the difficult theory.',
        zh: '讲师用一张简明图表阐明了这个难懂的理论。',
      },
    ],
    collocations: ['illuminate a room', 'illuminate a problem', 'brightly illuminated'],
    synonyms: ['light up', 'clarify', 'explain'],
    antonyms: ['obscure', 'darken'],
    cognates: LUMIN_COGNATES.filter((s) => s !== 'illuminate'),
    irregularities: [
      'root-teaching-required：illuminate 是 lumen/luminis「光亮·照明」根 B2 动词入口——illumin-(照亮) + -ate(使…) 把“照亮、阐明”还原成“使物体获得光”，学生由此抓住 lumin = 光，再进 luminous / luminary / luminescence / luminaire 就有共同抓手。',
      '词源引文：illuminate 来自拉丁 illuminātus，illūminō「lighten, light up, show off」的完成被动分词，由 in + lūminō「light up」构成，最终来自 lumen「light」——cache 原文明写 from la illuminātus ... of illūminō ... from in|lūminō ... from lumen|light。',
      '术语边界：illuminate 可指物理上的“照亮”，也可指抽象意义上的“阐明”；两种用法都保留“让原本看不见的东西显现出来”的核心。',
      '词频注记：frequencyRank 4300 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 4300,
    difficulty: 2,
  },
  {
    surface: 'luminous',
    pos: 'adj',
    cefr: 'B2',
    gloss: '发光的，明亮的；清晰易懂的',
    decomposition: [
      {
        form: 'lumin',
        lemma: 'lumen / luminis',
        type: 'root',
        lang: 'latin',
        coreImage: '光亮·照明',
      },
      { form: 'ous', lemma: '-ous（有…性质的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '带有光的性质' },
    ],
    morphemeGloss:
      'lumin-(lumen「光」) + -ous(-ous 有…性质的)：具有光的性质的 → 发光的、明亮的；也可形容文字或说明清晰易懂',
    mnemonic:
      '夜航的飞机翼尖亮起红灯，在黑夜里格外醒目；老师把复杂概念讲得“有光”一样清楚，也可以说 explanation is luminous',
    examples: [
      {
        en: 'The watch had luminous hands so the time could be read in the dark.',
        zh: '这块表有发光指针，因此在黑暗中也能读出时间。',
      },
    ],
    collocations: ['luminous paint', 'luminous glow', 'luminous explanation'],
    synonyms: ['bright', 'radiant', 'clear'],
    antonyms: ['dim', 'obscure'],
    cognates: LUMIN_COGNATES.filter((s) => s !== 'luminous'),
    irregularities: [
      'root-teaching-required：luminous 是 lumen/luminis「光亮·照明」根 B2 形容词入口——lumin-(光) + -ous(有…性质的) 把“发光的”还原成“具有光的性质”，学生由此抓住 lumin = 光，再进 illuminate / luminary / luminescence / luminaire 就有共同抓手。',
      '词源引文：luminous 经古法语 lumineus 借自拉丁 lūminōsus，词根与 PIE *lewk-「bright; to shine」相关——cache 原文明写 Borrowed from frm lumineus, from la lūminōsus。',
      '术语边界：luminous 既可描述物体真正发光，也可比喻表达清晰、易于理解；若只强调物理亮度，语境通常会出现 light / glow / paint 等词。',
      '词频注记：frequencyRank 14500 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 14500,
    difficulty: 2,
  },
  {
    surface: 'luminary',
    pos: 'n',
    cefr: 'C1',
    gloss: '名人，杰出人物；发光体',
    decomposition: [
      {
        form: 'lumin',
        lemma: 'lumen / luminis',
        type: 'root',
        lang: 'latin',
        coreImage: '光亮·照明',
      },
      { form: 'ary', lemma: '-āris / -ary（与…有关的人或物）', type: 'suffix', lang: 'latin', coreImage: '像灯一样照亮众人的人或天体' },
    ],
    morphemeGloss:
      'lumin-(lumen「光」) + -ary(-āris 与…有关的人或物)：发光的物体或像光一样照亮他人的人 → 发光体；杰出人物、名人',
    mnemonic:
      '大学讲座海报上印着一位诺贝尔奖得主，主持人称她为“科学界的明星”——像一盏灯照亮领域的专家就是 luminary',
    examples: [
      {
        en: 'The festival invited several luminaries from literature and film to speak.',
        zh: '该节邀请了文学界和电影界的几位名人发言。',
      },
    ],
    collocations: ['a leading luminary', 'scientific luminary', 'international luminary'],
    synonyms: ['celebrity', 'notable', 'leading figure'],
    antonyms: ['unknown'],
    cognates: LUMIN_COGNATES.filter((s) => s !== 'luminary'),
    irregularities: [
      'root-teaching-required：luminary 是 lumen/luminis「光亮·照明」根 C1 名词入口——lumin-(光) + -ary(人或物) 把“杰出人物”还原成“像灯一样照亮他人的人”，学生由此抓住 lumin = 光，再进 illuminate / luminous / luminescence / luminaire 就有共同抓手。',
      '词源引文：luminary 经中古英语 lūminārī 借自古法语 luminarie，最终来自中世纪拉丁 lūminārium，lūmināre「that which gives light; light; lamp; body giving light」，词根 lūmen「light; brightness」——cache 原文明写 from la-med lūminārium from lūmināre ... from lūmen||light; brightness。',
      '术语边界：luminary 可指天体等发光体，也可比喻各领域的杰出人物；比喻义比本义更常见，需靠语境区分。',
      '词频注记：frequencyRank 29000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 29000,
    difficulty: 3,
  },
  {
    surface: 'luminescence',
    pos: 'n',
    cefr: 'C1',
    gloss: '冷发光，发光现象',
    decomposition: [
      {
        form: 'luminesc',
        lemma: 'lumen / luminis',
        type: 'root',
        lang: 'latin',
        coreImage: '光亮·照明',
      },
      { form: 'ence', lemma: '-escence（开始、状态）', type: 'suffix', lang: 'latin', coreImage: '发出光的状态或过程' },
    ],
    morphemeGloss:
      'luminesc-(lumen「光」的动词化组合式) + -ence(-escence 开始、状态)：物体发出光的状态或过程 → 冷发光、发光现象',
    mnemonic:
      '把荧光棒折弯，里面的液体亮起却不发热；这种“没有火也能发光”的现象，就是 luminescence',
    examples: [
      {
        en: 'The mineral’s faint luminescence became visible only after the lights went out.',
        zh: '只有灯熄灭后，这种矿物微弱的冷发光才变得可见。',
      },
    ],
    collocations: ['fluorescent luminescence', 'visible luminescence', 'study luminescence'],
    synonyms: ['light emission', 'glow'],
    antonyms: [],
    cognates: LUMIN_COGNATES.filter((s) => s !== 'luminescence'),
    irregularities: [
      'root-teaching-required：luminescence 是 lumen/luminis「光亮·照明」根 C1 名词入口——luminesc-(发光) + -ence(状态) 把“冷发光”还原成“发出光的状态”，学生由此抓住 lumin = 光，再进 illuminate / luminous / luminary / luminaire 就有共同抓手。',
      '词源引文：luminescence 由拉丁 lumen「光」加表示“开始、状态”的 -escence 构成——cache 词源树明写 ety la lumen|-escence。',
      '术语边界：luminescence 是“发光现象”，尤其指不依赖高温燃烧的发光；它与 fluorescence（荧光）有关但不完全相同，荧光是其中一种机制。',
      '词频注记：frequencyRank 47000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 47000,
    difficulty: 3,
  },
  {
    surface: 'luminaire',
    pos: 'n',
    cefr: 'C2',
    gloss: '灯具，照明设备',
    decomposition: [
      {
        form: 'luminair',
        lemma: 'lumen / luminis',
        type: 'root',
        lang: 'latin',
        coreImage: '光亮·照明',
      },
      { form: 'e', lemma: '-e（名词尾）', type: 'suffix', lang: 'latin', coreImage: '提供光的器具' },
    ],
    morphemeGloss:
      'luminair-(拉丁 lūmināre「发光体、灯」，来自 lūmen「光」) + -e(名词尾)：提供光的设备 → 灯具、照明设备',
    mnemonic:
      '室内设计师在图纸上圈出天花板上的射灯、壁灯和吊灯，统称照明装置——这些“光的器具”就是 luminaire',
    examples: [
      {
        en: 'The architect selected a compact luminaire for the narrow reading corner.',
        zh: '建筑师为狭窄的阅读角选了一盏紧凑型灯具。',
      },
    ],
    collocations: ['LED luminaire', 'select a luminaire', 'ceiling luminaire'],
    synonyms: ['light fixture', 'lamp unit', 'lighting device'],
    antonyms: [],
    cognates: LUMIN_COGNATES.filter((s) => s !== 'luminaire'),
    irregularities: [
      'root-teaching-required：luminaire 是 lumen/luminis「光亮·照明」根 C2 名词入口——luminair-(发光体) + -e(名词尾) 把“灯具”还原成“提供光的器具”，学生由此抓住 lumin = 光，再进 illuminate / luminous / luminary / luminescence 就有共同抓手。',
      '词源引文：luminaire 借自法语 luminaire，与 luminary 构成 doublet，拉丁语源仍回指 lūmen「light」——cache 原文明写 ubor fr luminaire, doublet en luminary。',
      '术语边界：luminaire 是技术或设计语体中的“灯具”，不是灯泡 bulb 本身；一件 luminaire 可以包含灯泡、外壳和安装部件。',
      '词频注记：frequencyRank 88000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 88000,
    difficulty: 3,
  },
];

const LUMIN_CLOZE: DraftCloze[] = [
  {
    wordId: 'illuminate',
    sentence: 'The speaker used a short story to ______ the moral problem at the heart of the debate.',
  },
  {
    wordId: 'luminous',
    sentence: 'The divers could read their gauges because the markings on the dial were ______.',
  },
  {
    wordId: 'luminary',
    sentence: 'The university welcomed a celebrated scholar, a true ______ in the field of medicine.',
  },
  {
    wordId: 'luminescence',
    sentence: 'The scientist studied the faint ______ emitted by the mineral after the room went dark.',
  },
  {
    wordId: 'luminaire',
    sentence: 'For the tiny study, the designer chose a wall-mounted ______ that would not occupy desk space.',
  },
];

const LUMIN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'illuminate',
    translation: '演讲者用一个小故事阐明了辩论核心的道德问题。',
    explanation:
      'used a short story to ______ the moral problem 表示“让原本抽象的问题更清楚”；illumin-(使获得光) + -ate(使…) 构成 illuminate，故选 illuminate；luminous 是形容词，luminary / luminescence / luminaire 是名词，均不能填入 to ______ the problem。',
  },
  {
    wordId: 'luminous',
    translation: '潜水员能够读出仪表，因为表盘上的刻度是发光的。',
    explanation:
      'could read their gauges 与 markings on the dial were ______ 要求填入“具有光、可见”的形容词；lumin-(光) + -ous(有…性质的) 构成 luminous，故选 luminous；illuminate 是动词，luminary / luminescence / luminaire 是名词，词性均不合。',
  },
  {
    wordId: 'luminary',
    translation: '大学欢迎一位著名学者，他是医学领域真正的杰出人物。',
    explanation:
      'a celebrated scholar 与 a true ______ in the field 需要表示“领域内著名人物”的名词；lumin-(光) + -ary(人或物) 指像灯一样照亮众人的人，故选 luminary；illuminate 是动词，luminous 是形容词，luminescence 是现象，luminaire 是设备，均不能指人。',
  },
  {
    wordId: 'luminescence',
    translation: '科学家研究了房间变暗后这种矿物发出的微弱冷光。',
    explanation:
      'the faint ______ emitted by the mineral 要求填入“物体发出的光”这一现象名词；luminesc-(发光) + -ence(状态) 构成 luminescence，故选 luminescence；luminary 是人或天体，luminaire 是灯具，luminous 是形容词，illuminate 是动词，均不符合 emitted by 的搭配。',
  },
  {
    wordId: 'luminaire',
    translation: '对于这间狭小的书房，设计师选择了一盏不占桌面空间的壁挂式灯具。',
    explanation:
      'wall-mounted ______ 与 would not occupy desk space 锁定“安装在墙上的照明设备”；luminair-(发光器具) + -e(名词尾) 构成 luminaire，故选 luminaire；luminary 是杰出人物，luminescence 是发光现象，luminous 是形容词，illuminate 是动词，均不能被 wall-mounted 修饰。',
  },
];

const LUMIN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '把光送进某处',
      gloss: 'in + lūminō + -ate = illuminate，既照亮房间也阐明问题',
      hook: '手电照亮黑暗，老师讲清难题',
      words: ['illuminate'],
    },
    {
      sense: '有光的性质',
      gloss: 'lumin- + -ous = luminous，可描述物体发光或表达清晰',
      hook: '夜光表针在黑暗里发亮',
      words: ['luminous'],
    },
    {
      sense: '发光的人或物',
      gloss: 'luminary 是发光体，也比喻照亮领域的杰出人物',
      hook: '科学家像一盏灯，照亮整个研究方向',
      words: ['luminary'],
    },
    {
      sense: '发光现象与灯具',
      gloss: 'luminescence 是现象，luminaire 是设备',
      hook: '荧光棒发亮，壁灯提供照明',
      words: ['luminescence', 'luminaire'],
    },
  ],
  memoryHook:
    'lumen「光」：照亮环境或思路是 illuminate，自身发光是 luminous，照亮领域的名人是 luminary，冷发光现象是 luminescence，提供光的器具是 luminaire。',
  analogies: [
    'illuminate 与 luminous：一个是以光作用于他物的动词，一个是以光为属性的形容词。',
    'luminary 与 luminaire：一个常指发光体或杰出人物，一个指灯具；发音与拼写相近，但语义对象不同。',
    'luminescence 与 fluorescence：luminescence 是总称“发光现象”，fluorescence 是其中一种机制；不要把总称与子类互换。',
    'illuminate 与 clarify：两者都可表示“阐明”，但 illuminate 保留“让隐蔽之物显现”的视觉比喻。',
  ],
};

// ─────────────────────────── therm（θέρω / θέρμη / θερμός 温热·暖流） ───────────────────────────

const THERM_COGNATES = ['thermometer', 'thermal', 'thermostat', 'hypothermia', 'thermodynamic'] as const;

const THERM_WORDS: DraftWord[] = [
  {
    surface: 'thermometer',
    pos: 'n',
    cefr: 'B1',
    gloss: '温度计，体温计',
    decomposition: [
      {
        form: 'thermometr',
        lemma: 'θέρω / θέρμη / θερμός',
        type: 'root',
        lang: 'greek',
        coreImage: '温热·暖流',
      },
      { form: 'er', lemma: '-meter（测量仪器）', type: 'suffix', lang: 'greek', coreImage: '测量温度的仪器' },
    ],
    morphemeGloss:
      'thermometr-(θέρμη「热、温度」) + -er(-meter 测量仪器)：测量温度的仪器 → 温度计、体温计',
    mnemonic:
      '孩子发烧时，妈妈把温度计放在腋下，等几分钟看水银柱升到哪里——“量热的仪器”就是 thermometer',
    examples: [
      {
        en: 'Please place the thermometer under your tongue and wait until it beeps.',
        zh: '请把温度计放在舌下，等它发出提示音。',
      },
    ],
    collocations: ['take a temperature', 'digital thermometer', 'fever thermometer'],
    synonyms: ['temperature gauge', 'clinical thermometer'],
    antonyms: [],
    cognates: THERM_COGNATES.filter((s) => s !== 'thermometer'),
    irregularities: [
      'root-teaching-required：thermometer 是 θέρω / θέρμη / θερμός「温热·暖流」根 B1 名词入口——thermometr-(温度) + -er(测量仪器) 把“温度计”还原成“测量温度的仪器”，学生由此抓住 therm = 热 / 温，再进 thermal / thermostat / hypothermia / thermodynamic 就有共同抓手。',
      '词源引文：thermometer 借自法语 thermomètre，等价于 thermo- + -meter，来自 PIE *gʷʰer-「to heat, warm」——cache 原文明写 bor+ en fr thermomètre; equivalent to thermo- -meter。',
      '术语边界：thermometer 测的是 temperature（温度），不是 heat（热量）；与 cal 的 calorimeter（量热器）相比，一个是温度刻度，一个是热量测量。',
      '词频注记：frequencyRank 5200 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 5200,
    difficulty: 2,
  },
  {
    surface: 'thermal',
    pos: 'adj',
    cefr: 'B2',
    gloss: '热的，热量的；保暖的',
    decomposition: [
      {
        form: 'therm',
        lemma: 'θέρω / θέρμη / θερμός',
        type: 'root',
        lang: 'greek',
        coreImage: '温热·暖流',
      },
      { form: 'al', lemma: '-alis（与…有关的形容词尾）', type: 'suffix', lang: 'greek', coreImage: '与温度或热量有关的' },
    ],
    morphemeGloss:
      'therm-(θέρμη「heat」，与 θέρω「使变暖」相关) + -al(-alis 与…有关的)：与温度或热量有关的 → 热的、热量的；也可指衣物保暖的性能',
    mnemonic:
      '冬天登山前，向导检查外套的 thermal 层；夏天又提醒避开 thermal spring——同一个“热”在保暖和地热两种场景里都出现',
    examples: [
      {
        en: 'The new jacket has a thermal lining that keeps the wearer warm without adding bulk.',
        zh: '这件新夹克有保暖内衬，可以在不增加厚重感的情况下让穿着者保持温暖。',
      },
    ],
    collocations: ['thermal insulation', 'thermal underwear', 'thermal spring'],
    synonyms: ['heat-related', 'warmth-retaining'],
    antonyms: ['cooling', 'insulated against heat'],
    cognates: THERM_COGNATES.filter((s) => s !== 'thermal'),
    irregularities: [
      'root-teaching-required：thermal 是 θέρω / θέρμη / θερμός「温热·暖流」根 B2 形容词入口——therm-(热、温度) + -al(与…有关的) 把“热的”还原成“与热量有关的”，学生由此抓住 therm = 热 / 温，再进 thermometer / thermostat / hypothermia / thermodynamic 就有共同抓手。',
      '词源引文：thermal 经法语 thermal、拉丁新语 *thermalis，最终来自希腊 θέρμη「heat」与 PIE *gʷʰer-「to heat, warm」——cache 原文明写 from la-new *thermalis, from grc θέρμη||heat。',
      '术语边界：thermal 是形容词，可修饰 insulation、clothing、spring 等；它表示“与热有关”，不等于 hot（烫的、热的），例如 thermal insulation 是隔热材料。',
      '词频注记：frequencyRank 7600 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 7600,
    difficulty: 2,
  },
  {
    surface: 'thermostat',
    pos: 'n',
    cefr: 'B2',
    gloss: '恒温器，温度调节器',
    decomposition: [
      {
        form: 'thermostat',
        lemma: 'θέρω / θέρμη / θερμός',
        type: 'root',
        lang: 'greek',
        coreImage: '温热·暖流',
      },
      { form: 'stat', lemma: '-stat（使稳定、保持）', type: 'suffix', lang: 'greek', coreImage: '让温度保持在设定位置' },
    ],
    morphemeGloss:
      'thermostat(thermo-「热、温度」 + -stat「使稳定、保持」)：把温度稳定在设定值的装置 → 恒温器、温度调节器',
    mnemonic:
      '冬天回家，暖气到二十度就停，低于十八度又启动；那个替你“按住温度”的小盒子就是 thermostat',
    examples: [
      {
        en: 'Turn the thermostat down two degrees before leaving the house to save energy.',
        zh: '出门前把恒温器调低两度，以节约能源。',
      },
    ],
    collocations: ['adjust the thermostat', 'set the thermostat', 'programmable thermostat'],
    synonyms: ['temperature regulator', 'climate control'],
    antonyms: [],
    cognates: THERM_COGNATES.filter((s) => s !== 'thermostat'),
    irregularities: [
      'root-teaching-required：thermostat 是 θέρω / θέρμη / θερμός「温热·暖流」根 B2 名词入口——therm-(温度) + -stat(使稳定) 把“恒温器”还原成“让温度稳定的装置”，学生由此抓住 therm = 热 / 温，再进 thermometer / thermal / hypothermia / thermodynamic 就有共同抓手。',
      '词源引文：thermostat 是 thermo- 与 -stat 的 confix 组合——cache 原文明写 From confix en thermo- -stat。',
      '术语边界：thermostat 控制温度、维持设定值；thermometer 只显示温度，不负责调节，二者一个是控制装置，一个是测量装置。',
      '词频注记：frequencyRank 11500 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 11500,
    difficulty: 2,
  },
  {
    surface: 'hypothermia',
    pos: 'n',
    cefr: 'C1',
    gloss: '体温过低，失温症',
    decomposition: [
      {
        form: 'hypotherm',
        lemma: 'θέρω / θέρμη / θερμός',
        type: 'root',
        lang: 'greek',
        coreImage: '温热·暖流',
      },
      { form: 'ia', lemma: '-ia（病理状态）', type: 'suffix', lang: 'greek', coreImage: '低于正常温度的身体状态' },
    ],
    morphemeGloss:
      'hypotherm-(hypo-「在…之下」 + θέρμη「heat、体温」) + -ia(-ia 病理状态)：体温低于正常水平 → 体温过低、失温症',
    mnemonic:
      '登山者在风雪里发抖、说话含糊，救援队知道这是“温度掉到正常以下”的危险状态——hypo- 下 + therm- 温，就是 hypothermia',
    examples: [
      {
        en: 'Hikers who stay wet in freezing wind can develop hypothermia within hours.',
        zh: '在冰冻的风中浑身湿透的徒步者，几小时内就可能出现体温过低。',
      },
    ],
    collocations: ['develop hypothermia', 'risk of hypothermia', 'treat hypothermia'],
    synonyms: ['low body temperature', 'cold stress'],
    antonyms: ['hyperthermia'],
    cognates: THERM_COGNATES.filter((s) => s !== 'hypothermia'),
    irregularities: [
      'root-teaching-required：hypothermia 是 θέρω / θέρμη / θερμός「温热·暖流」根 C1 名词入口——hypotherm-(低于正常温度) + -ia(病理状态) 把“体温过低”还原成“温度低于正常值”，学生由此抓住 therm = 热 / 温，再进 thermometer / thermal / thermostat / thermodynamic 就有共同抓手。',
      '词源引文：hypothermia 由 hypo-「under」 + θέρμη「heat」 + -ία(阴性名词尾) 构成——cache 原文明写 hypothermia hypo- therm- -ia gloss1=under gloss2=heat gloss3=feminine suffix。',
      '术语边界：hypothermia 是“体温过低”，不是高烧或中暑；与 hyperthermia（体温过高）方向相反，教学可用 hypo-「下」 / hyper-「超」对照。',
      '词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 18000,
    difficulty: 3,
  },
  {
    surface: 'thermodynamic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '热力学的',
    decomposition: [
      {
        form: 'thermodynamic',
        lemma: 'θέρω / θέρμη / θερμός',
        type: 'root',
        lang: 'greek',
        coreImage: '温热·暖流',
      },
      { form: '', lemma: '-dynamic（动力的、力学的）', type: 'suffix', lang: 'greek', coreImage: '与热和能量运动有关的' },
    ],
    morphemeGloss:
      'thermodynamic(thermo-「热、温度」 + dynamic「动力的、力学的」)：与热和能量运动规律有关的 → 热力学的',
    mnemonic:
      '物理老师在黑板上画能量如何从高温流向低温，旁边写下“热力学”——把热和运动合在一起的学科，就是 thermodynamics 的形容词 thermodynamic',
    examples: [
      {
        en: 'The engineer checked the thermodynamic efficiency of the new engine.',
        zh: '工程师检查了这台新发动机的热力学效率。',
      },
    ],
    collocations: ['thermodynamic system', 'thermodynamic efficiency', 'thermodynamic equilibrium'],
    synonyms: ['heat-energy-related', 'thermal-dynamic'],
    antonyms: [],
    cognates: THERM_COGNATES.filter((s) => s !== 'thermodynamic'),
    irregularities: [
      'root-teaching-required：thermodynamic 是 θέρω / θέρμη / θερμός「温热·暖流」根 C1 形容词入口——thermodynamic(热 + 动力) 把“热力学的”还原成“研究热与能量运动的”，学生由此抓住 therm = 热 / 温，再进 thermometer / thermal / thermostat / hypothermia 就有共同抓手。',
      '词源引文：thermodynamic 由 thermo- 与 dynamic 组合而成——cache 原文明写 ety thermo-|dynamic。',
      '术语边界：thermodynamic 是形容词，常修饰 system / efficiency / equilibrium；它不是 thermodynamics（热力学，学科名词），写作时要注意词尾与词性。',
      '词频注记：frequencyRank 36000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 36000,
    difficulty: 3,
  },
];

const THERM_CLOZE: DraftCloze[] = [
  {
    wordId: 'thermometer',
    sentence: 'The nurse checked the patient’s body temperature with a digital ______.',
  },
  {
    wordId: 'thermal',
    sentence: 'For the winter hike, she wore a base layer with extra ______ properties.',
  },
  {
    wordId: 'thermostat',
    sentence: 'Before bedtime, he set the ______ so the room would stay at a comfortable temperature.',
  },
  {
    wordId: 'hypothermia',
    sentence: 'After hours in the snow with wet clothes, the climber faced a serious risk of ______.',
  },
  {
    wordId: 'thermodynamic',
    sentence: 'The report measured the ______ efficiency of the power plant under different loads.',
  },
];

const THERM_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'thermometer',
    translation: '护士用数字温度计检查病人的体温。',
    explanation:
      'checked the patient’s body temperature 与 a digital ______ 要求填入“测温度的仪器”；thermometr-(温度) + -er(测量仪器) 构成 thermometer，故选 thermometer；thermal 是形容词，thermostat 是调节器，hypothermia 是病理状态，thermodynamic 是形容词，均不能被 a digital ______ 选中。',
  },
  {
    wordId: 'thermal',
    translation: '为冬季徒步，她穿了一件具有额外保暖性能的底层衣。',
    explanation:
      'winter hike、base layer 与 extra ______ properties 指向“与热量、保暖有关的性能”；therm-(热) + -al(与…有关的) 构成 thermal，故选 thermal；thermometer / thermostat / hypothermia 是名词，thermodynamic 修饰系统或效率，均不能描述衣物性能。',
  },
  {
    wordId: 'thermostat',
    translation: '睡前他设置了恒温器，让房间保持舒适的温度。',
    explanation:
      'set the ______ so the room would stay at a temperature 要求填入“控制并维持温度的装置”；therm-(温度) + -stat(使稳定) 构成 thermostat，故选 thermostat；thermometer 只显示温度，hypothermia 是病症，thermal / thermodynamic 是形容词，均不能被 set 控制。',
  },
  {
    wordId: 'hypothermia',
    translation: '在雪地里穿着湿衣服数小时后，这位登山者面临严重的体温过低风险。',
    explanation:
      'hours in the snow、wet clothes 与 risk of ______ 指向“体温降到正常以下”的危险状态；hypo-(低于) + therm-(体温) + -ia(病症) 构成 hypothermia，故选 hypothermia；thermometer / thermostat 是设备，thermal / thermodynamic 是形容词，均不能与 risk of 搭配。',
  },
  {
    wordId: 'thermodynamic',
    translation: '报告测量了发电厂在不同负载下的热力学效率。',
    explanation:
      'the ______ efficiency of the power plant 需要一个修饰 efficiency 的形容词；thermodynamic(热 + 动力) 正是“热力学的”，故选 thermodynamic；thermometer / thermostat / hypothermia 是名词，thermal 虽是形容词但只表示“热的”，不能构成固定术语 thermodynamic efficiency。',
  },
];

const THERM_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '测温与调温',
      gloss: 'thermo- + -meter 得到 thermometer，thermo- + -stat 得到 thermostat',
      hook: '温度计告诉你多少度，恒温器替你把温度按住',
      words: ['thermometer', 'thermostat'],
    },
    {
      sense: '热的属性',
      gloss: 'therm- + -al 产生 thermal，描述热量或保暖性能',
      hook: '保暖内衣的 thermal 层锁住身体的热',
      words: ['thermal'],
    },
    {
      sense: '体温异常',
      gloss: 'hypo-「低于」 + therm-「体温」 = hypothermia',
      hook: '雪地里湿冷发抖，是温度掉到正常以下',
      words: ['hypothermia'],
    },
    {
      sense: '热与运动',
      gloss: 'thermo- + dynamic = thermodynamic，研究热能运动',
      hook: '能量从高温流向低温，写成热力学公式',
      words: ['thermodynamic'],
    },
  ],
  memoryHook:
    'θέρω / θέρμη / θερμός「温热·暖流」：测温度用 thermometer，保持温度用 thermostat，描述保暖用 thermal，体温过低叫 hypothermia，研究热能运动叫 thermodynamic。',
  analogies: [
    'thermometer 与 thermostat：一个测量，一个调节；病人看读数，房间靠控制。',
    'thermal 与 thermodynamic：thermal 是日常可感的“热的”，thermodynamic 是学术语“热力学的”，修饰对象不同。',
    'hypothermia 与 hyperthermia：hypo- 低于、hyper- 超过；一个是失温，一个是过热，方向相反。',
    'therm- 与 cal：希腊 θέρμη 与拉丁 calor 都表示热，但分属不同语源根；本组只在各自根内列 cognates。',
  ],
};

// ─────────────────────────── 组装 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'cal-beautiful',
    words: CAL_BEAUTIFUL_WORDS,
    cloze: CAL_BEAUTIFUL_CLOZE,
    clozeNotes: CAL_BEAUTIFUL_CLOZE_NOTES,
    rootMemory: CAL_BEAUTIFUL_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: 'cal-beautiful 只收希腊 καλός「美丽·华美」义词；Callisto / Calliope 照抄大写，词内 wordId 统一小写。',
    },
  },
  {
    rootId: 'cal',
    words: CAL_WORDS,
    cloze: CAL_CLOZE,
    clozeNotes: CAL_CLOZE_NOTES,
    rootMemory: CAL_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: 'cal 只收拉丁 caleo/calor「灼热·暖」义词；不回填 cal-call 的 calendar / intercalate。',
    },
  },
  {
    rootId: 'col',
    words: COL_WORDS,
    cloze: COL_CLOZE,
    clozeNotes: COL_CLOZE_NOTES,
    rootMemory: COL_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: 'col 只收 colo/cultus「耕作·栖居」义词；不串 colidere 撞击与 colare 过滤。',
    },
  },
  {
    rootId: 'lumin',
    words: LUMIN_WORDS,
    cloze: LUMIN_CLOZE,
    clozeNotes: LUMIN_CLOZE_NOTES,
    rootMemory: LUMIN_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: 'lumin 五词全部取 lumen/luminis/luminare 光亮·照明义池内 harvest。',
    },
  },
  {
    rootId: 'therm',
    words: THERM_WORDS,
    cloze: THERM_CLOZE,
    clozeNotes: THERM_CLOZE_NOTES,
    rootMemory: THERM_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: 'therm 五词全部取 θέρω / θέρμη / θερμός 温热·暖流义池内 harvest；hypothermia 明确为体温过低。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-49',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-08',
  note: 'D15 M4 wave-8 组起草：cal-beautiful/cal/col/lumin/therm',
};
