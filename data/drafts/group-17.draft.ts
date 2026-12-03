import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-3 组草稿 group-17：
 * quadr（四）· crit（甄别·分辨）· un（单一·合一）· norm（norma 曲尺→规范）· prim（第一）。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * 边界 note：un 根只收 Latin ūnus「单一·合一」义（unanimous 一心、unique 唯一、
 * unification 联合、uniformity 单一形态→一致性、triune 三而一），严禁当否定前缀
 * un- 讲；crit=甄别·分辨（criterion/critique/criticism/diacritic/critic）；
 * norm=norma 曲尺→规范（normative/abnormal/abnormality/enormous/normality）；
 * quadr=四（quadrilateral/quadrillion/quadrennial/quadruped/quadrangle）。
 *
 * cognate 合法池 = 已落盘词表（scripts ALL_WORDS）∪ 本组 25 词；越池即 error。
 */

// ─────────────────────────── quadr（四） ───────────────────────────

const QUADR_WORDS: DraftWord[] = [
  {
    surface: 'quadrilateral',
    pos: 'n',
    cefr: 'C1',
    gloss: '四边形；四边形地块',
    decomposition: [
      { form: 'quadr', lemma: 'quattuor（四）', type: 'root', lang: 'latin', coreImage: '四' },
      { form: 'i', lemma: '-i-', type: 'suffix', lang: 'latin', coreImage: '连接元音' },
      { form: 'lateral', lemma: 'latus（边、侧面）', type: 'suffix', lang: 'latin', coreImage: '边·侧面' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的名词' },
    ],
    morphemeGloss:
      'quadr-(四) + -i-(连接) + lateral(边) + -al(与…有关)：有四条边的图形 → 四边形；测绘语境里也指四边形地块',
    mnemonic:
      'quadr(四) + lateral(边)：地籍员用绳子拉出四条边，最后一钉落下时四条边首尾相接——那块被四条边围住的地，就是 quadrilateral',
    examples: [
      {
        en: 'The surveyor marked out a quadrilateral plot before the foundations were poured.',
        zh: '测量员在浇筑地基前标出了一块四边形地块。',
      },
    ],
    collocations: ['a quadrilateral plot', 'an irregular quadrilateral', 'the quadrilateral was divided'],
    synonyms: ['four-sided figure', 'four-sided polygon'],
    cognates: ['quadrangle', 'quadrillion', 'quadrennial', 'quadruped'],
    frequencyRank: 22000,
    difficulty: 2,
  },
  {
    surface: 'quadrangle',
    pos: 'n',
    cefr: 'C1',
    gloss: '四边形庭院；四方形场地',
    decomposition: [
      { form: 'quadr', lemma: 'quattuor（四）', type: 'root', lang: 'latin', coreImage: '四' },
      { form: 'angle', lemma: 'angulus（角、转角）', type: 'suffix', lang: 'latin', coreImage: '角·转角' },
    ],
    morphemeGloss:
      'quadr-(四) + angle(角)：四个转角围出来的空间 → 四边形；校园或建筑群里指四面楼房围成的庭院',
    mnemonic:
      'quadr(四) + angle(角)：站在四栋楼围出的空地中央，抬头就能数出四个 angle——这片被四角框住的空地，就是 quadrangle',
    examples: [
      {
        en: 'Students gathered in the shaded quadrangle between the library and the science block.',
        zh: '学生们聚集在图书馆与理科楼之间有树荫的四边形庭院里。',
      },
    ],
    collocations: ['the college quadrangle', 'a shaded quadrangle', 'across the quadrangle'],
    synonyms: ['courtyard', 'square', 'four-sided court'],
    cognates: ['quadrilateral', 'quadrillion', 'quadrennial', 'quadruped'],
    frequencyRank: 28000,
    difficulty: 2,
  },
  {
    surface: 'quadrillion',
    pos: 'n',
    cefr: 'C1',
    gloss: '一千万亿（10¹⁵，短标度）',
    decomposition: [
      { form: 'quadr', lemma: 'quattuor（四）', type: 'root', lang: 'latin', coreImage: '四' },
      { form: 'illion', lemma: '-illion（百万进位大数）', type: 'suffix', lang: 'other', coreImage: '百万进位的大数' },
    ],
    morphemeGloss:
      'quadr-(四) + -illion(百万进位的大数词尾)：million 之后第四级的大数 → 一千万亿（10¹⁵，短标度）',
    mnemonic:
      'quadr(四) + illion(百万级大数)：把 million 想成一级台阶，quadrillion 就是往上数到第四级后写出的那个天文数字——天文台的硬盘容量牌上常能看到它',
    examples: [
      {
        en: 'The observatory archive is expected to hold a quadrillion bytes of imaging data within a decade.',
        zh: '预计十年内，这座天文台的档案库将存有10¹⁵字节的成像数据。',
      },
    ],
    collocations: ['a quadrillion bytes', 'nearly a quadrillion', 'quadrillion-dollar trade'],
    synonyms: ['a thousand trillion', '10 to the fifteenth'],
    cognates: ['quadrilateral', 'quadrangle', 'quadrennial', 'quadruped'],
    irregularities: [
      '数量级注记：quadrillion 采用短标度时为 10¹⁵，长标度中为 10²⁴；本台账 gloss 取英语常用短标度“一千万亿”。',
    ],
    frequencyRank: 55000,
    difficulty: 3,
  },
  {
    surface: 'quadrennial',
    pos: 'adj',
    cefr: 'C2',
    gloss: '每四年的；持续四年的',
    decomposition: [
      { form: 'quadr', lemma: 'quattuor（四）', type: 'root', lang: 'latin', coreImage: '四' },
      { form: 'enn', lemma: 'annus（年）', type: 'suffix', lang: 'latin', coreImage: '年' },
      { form: 'ial', lemma: '-iālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的形容词' },
    ],
    morphemeGloss:
      'quadr-(四) + -enn-(年，annus) + -ial(与…有关)：以四年为周期的 → 每四年的；也可指持续四年的',
    mnemonic:
      'quadr(四) + enn(年) + ial(形容词)：日历上每隔四年才被红笔圈一次的那个日子，就是 quadrennial——奥运会与大选都踩着这条四年节拍',
    examples: [
      {
        en: 'The committee schedules a quadrennial review of the city’s emergency plan.',
        zh: '委员会每四年对本市的应急方案进行一次审查。',
      },
    ],
    collocations: ['a quadrennial review', 'the quadrennial summit', 'quadrennial elections'],
    synonyms: ['four-year', 'occurring every four years'],
    cognates: ['quadrilateral', 'quadrangle', 'quadrillion', 'quadruped'],
    irregularities: [
      '构词注记：-enn- 来自拉丁 annus「年」，与 annual 同源；quadrennial 的记忆抓手是“四年 + 年 + 形容词”，不要与 quadrilateral 的“四边”混淆。',
    ],
    frequencyRank: 42000,
    difficulty: 3,
  },
  {
    surface: 'quadruped',
    pos: 'n',
    cefr: 'C2',
    gloss: '四足动物',
    decomposition: [
      { form: 'quadr', lemma: 'quattuor（四）', type: 'root', lang: 'latin', coreImage: '四' },
      { form: 'uped', lemma: 'pēs（脚）', type: 'suffix', lang: 'latin', coreImage: '脚·足' },
    ],
    morphemeGloss:
      'quadr-(四) + -uped(脚，pēs)：用四只脚行走的动物 → 四足动物；猫、马、熊都在这一类里',
    mnemonic:
      'quadr(四) + uped(脚)：动物园说明牌上的四行脚印，正好凑成一匹 quadruped 的步态——数清四只脚，名字就记住了',
    examples: [
      {
        en: 'The fossil was identified as a quadruped that walked on four clawed limbs.',
        zh: '这块化石被鉴定为一种用四只带爪肢体行走的四足动物。',
      },
    ],
    collocations: ['a quadruped skeleton', 'the largest quadruped', 'a herbivorous quadruped'],
    synonyms: ['four-legged animal', 'four-footed beast'],
    cognates: ['quadrilateral', 'quadrangle', 'quadrillion', 'quadrennial'],
    irregularities: [
      '构词注记：-uped 来自拉丁 pēs（脚），与 pedal 同源；quadruped 的字面结构是“四 + 脚”，与 quadrangle 的“四 + 角”分属不同义场。',
    ],
    frequencyRank: 38000,
    difficulty: 3,
  },
];

const QUADR_CLOZE: DraftCloze[] = [
  {
    wordId: 'quadrilateral',
    sentence: 'The surveyor drew a ______ with two sides of unequal length.',
  },
  {
    wordId: 'quadrangle',
    sentence: 'The ceremony was held in the ______ between the old library and the chapel.',
  },
  {
    wordId: 'quadrillion',
    sentence: 'The observatory expects its archive to contain ______ bytes of imaging data by 2030.',
  },
  {
    wordId: 'quadrennial',
    sentence: 'The commission meets for a ______ review of the regional transport plan.',
  },
  {
    wordId: 'quadruped',
    sentence: 'The fossil was identified as a ______ that moved on four clawed limbs.',
  },
];

const QUADR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'quadrilateral',
    translation: '测量员画了一个有两条边不等长的四边形。',
    explanation:
      '空位位于 drew a 与 with two sides 之间，需要表示图形的单数名词；two sides of unequal length 直接给出“四条边中的两条”线索，且 drawn 表明这是一个几何图形。quadr-(四) + lateral(边) + -al 正是“有四条边的图形”，故选 quadrilateral；quadrangle 指围合的庭院或场地，不能与“两条边不等长”构成同一几何描述。',
  },
  {
    wordId: 'quadrangle',
    translation: '仪式在旧图书馆与教堂之间的四边形庭院里举行。',
    explanation:
      'in the ______ between 提示空位是两个建筑之间的地点名词；ceremony 与 old library and chapel 构成校园建筑场景。quadr-(四) + angle(角) 指四面围出的庭院，故选 quadrangle；quadrilateral 是抽象图形，不能作为仪式举行的实际场所。',
  },
  {
    wordId: 'quadrillion',
    translation: '天文台预计到2030年其档案库将存有10¹⁵字节的成像数据。',
    explanation:
      'contain ______ bytes 中空位是数量词，后面直接接单位 bytes，expects 与 by 2030 表明这是一个极大的数据量。quadr-(四) + -illion(百万进位大数) 在短标度中为 10¹⁵，故选 quadrillion；quadrangle 是空间名词，quadrennial 是形容词，均不能修饰 bytes。',
  },
  {
    wordId: 'quadrennial',
    translation: '委员会每四年对区域交通规划进行一次审查。',
    explanation:
      'a ______ review 中空位修饰名词 review，需要形容词；The commission meets 与 regional transport plan 指周期性工作安排。quadr-(四) + -enn-(年) + -ial(形容词) 即“以四年为周期的”，故选 quadrennial；quadrilateral 是名词，不能放在冠词 a 与 review 之间。',
  },
  {
    wordId: 'quadruped',
    translation: '这块化石被鉴定为一种用四只带爪肢体行走的四足动物。',
    explanation:
      'identified as a ______ 中空位是表示动物的名词；moved on four clawed limbs 给出“四足行走”的直接线索，fossil 说明语境是古生物鉴定。quadr-(四) + -uped(脚) 正是四足动物，故选 quadruped；quadrangle 是地点、quadrennial 是形容词，都不能填入该名词位置。',
  },
];

const QUADR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '四条边',
      gloss: 'quadr- + lateral：以四条边围成的图形或地块',
      hook: '测量员用绳子拉出四条边，落地就是 quadrilateral',
      words: ['quadrilateral'],
    },
    {
      sense: '四个转角',
      gloss: 'quadr- + angle：四面建筑围出的庭院或场地',
      hook: '站在四栋楼中间抬头数出四个转角，就是 quadrangle',
      words: ['quadrangle'],
    },
    {
      sense: '百万进位的第四级',
      gloss: 'quadr- + -illion：短标度中的一千万亿',
      hook: '把 million 当一级台阶，往上数到第四级写出的天文数字',
      words: ['quadrillion'],
    },
    {
      sense: '四年的周期',
      gloss: 'quadr- + -enn- + -ial：以四年为周期或持续四年',
      hook: '日历上每四年才被红笔圈一次的那天',
      words: ['quadrennial'],
    },
    {
      sense: '四只脚',
      gloss: 'quadr- + -uped：用四只脚行走的动物',
      hook: '说明牌上的四行脚印，正好拼出一匹 quadruped',
      words: ['quadruped'],
    },
  ],
  memoryHook:
    'quattuor「四」：quadr- 是四条边围成的 quadrilateral、四个转角围出的 quadrangle、百万进位第四级的 quadrillion、四年一转的 quadrennial、四只脚行走的 quadruped；四个“四”场景，共用同一个数字把手。',
  analogies: [
    'quadrilateral 与 quadrangle 都从“四”出发：quadrilateral 数的是图形的四条边，quadrangle 数的是围合空间的四个角；一个画在纸上，一个站在楼群中。',
    'quadrennial 与 normative 都带规定感，但方向不同：quadrennial 只描述“每四年一次”的时间周期，normative 则规定“应当如何”的规范内容。',
  ],
};

// ─────────────────────────── crit（甄别·分辨） ───────────────────────────

const CRIT_WORDS: DraftWord[] = [
  {
    surface: 'criterion',
    pos: 'n',
    cefr: 'B2',
    gloss: '标准；判据',
    decomposition: [
      { form: 'crit', lemma: 'krinein（甄别·分辨）', type: 'root', lang: 'greek', coreImage: '甄别·分辨' },
      { form: 'erion', lemma: '-ḗrion（判据名词）', type: 'suffix', lang: 'greek', coreImage: '判据·衡量尺度' },
    ],
    morphemeGloss:
      'crit-(甄别、分辨，krinein) + -erion(判据名词)：用来把好坏、合格与否分开的那把尺 → 标准、判据',
    mnemonic:
      'crit(甄别) + erion(判据)：招聘官把简历分成“留”与“退”两摞，分界线上放着写明 criteria 的那张卡片——卡片上写的每一条，都是 criterion',
    examples: [
      {
        en: 'Clarity became the deciding criterion for this year’s short story competition.',
        zh: '清晰度成为今年短篇小说比赛的决定性评判标准。',
      },
    ],
    collocations: ['a selection criterion', 'meet the criterion', 'the criterion for admission'],
    synonyms: ['standard', 'benchmark', 'yardstick'],
    cognates: ['critique', 'criticism', 'diacritic', 'critic'],
    irregularities: [
      'root-teaching-required：criterion 是 crit 根 B2 锚点——crit-(甄别、分辨) + -erion(判据) 把“标准”讲成“能把合格与不合格分开的那把尺”，学生由此把 criterion 挂回“甄别”这一核心动作，再进 critique(评鉴) 与 criticism(批评) 就有共同抓手。',
      '数形注记：英语中 criterion 的复数常作 criteria；本台账取单数名词义“标准、判据”。',
    ],
    frequencyRank: 4500,
    difficulty: 1,
  },
  {
    surface: 'critique',
    pos: 'n',
    cefr: 'C1',
    gloss: '批评性评论；评论文章',
    decomposition: [
      { form: 'crit', lemma: 'krinein（甄别·分辨）', type: 'root', lang: 'greek', coreImage: '甄别·分辨' },
      { form: 'ique', lemma: '-ikē（评论、艺术活动）', type: 'suffix', lang: 'greek', coreImage: '评论·评鉴活动' },
    ],
    morphemeGloss:
      'crit-(甄别、分辨) + -ique(评论活动)：对作品逐点分辨优劣并写成的评论 → 批评性评论、评论文章',
    mnemonic:
      'crit(甄别) + ique(评论)：书评人把一本小说拆成结构、人物、结尾三栏，逐栏打钩或划叉——那份逐项分辨优劣的纸，就是 critique',
    examples: [
      {
        en: 'Each seminar participant must submit a critique of one published study.',
        zh: '每位研讨班参与者都必须提交一篇对某项已发表研究的批评性评论。',
      },
    ],
    collocations: ['write a critique', 'a harsh critique', 'the critique argued'],
    synonyms: ['review', 'assessment', 'evaluation'],
    cognates: ['criterion', 'criticism', 'diacritic', 'critic'],
    irregularities: [
      '词性注记：critique 也可作动词“批评、评论”，本台账按 ledger 作名词，取“批评性评论、评论文章”义；-ique 是名词化评论活动的抓手。',
    ],
    frequencyRank: 11000,
    difficulty: 2,
  },
  {
    surface: 'criticism',
    pos: 'n',
    cefr: 'B2',
    gloss: '批评；指责性意见',
    decomposition: [
      { form: 'crit', lemma: 'krinein（甄别·分辨）', type: 'root', lang: 'greek', coreImage: '甄别·分辨' },
      { form: 'ic', lemma: '-ikos（与…有关的）', type: 'suffix', lang: 'greek', coreImage: '与…有关的' },
      { form: 'ism', lemma: '-ismos（行为·主张）', type: 'suffix', lang: 'greek', coreImage: '行为·主张名词' },
    ],
    morphemeGloss:
      'crit-(甄别、分辨) + -ic(与…有关) + -ism(行为/主张)：把缺点挑出来并加以指责的行为或意见 → 批评、指责性意见',
    mnemonic:
      'crit(挑毛病) + ic + ism(行为)：会议室白板上被红笔圈出的每一处问题，最后汇成主持人说的那句“我们会认真听取 criticism”',
    examples: [
      {
        en: 'The minister faced sharp criticism over the delay in publishing the report.',
        zh: '部长因推迟发布报告而受到尖锐批评。',
      },
    ],
    collocations: ['face criticism', 'sharp criticism', 'constructive criticism'],
    synonyms: ['censure', 'objection', 'commentary'],
    cognates: ['criterion', 'critique', 'diacritic', 'critic'],
    irregularities: [
      'root-teaching-required：criticism 是 crit 根 B2 锚点——crit-(甄别、分辨) + -ism(行为) 把“批评”讲成“把问题挑出来并指责的行为”，学生由此能同时理解 criticism(指责性意见) 与 critic(从事评论的人)，再把 critique(结构化评论) 分层。',
      '语义分层：criticism 可指指责，也可指中性的评论行为；本台账 gloss 取“批评、指责性意见”，与 critique 的“评论文章”分开教。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'diacritic',
    pos: 'adj',
    cefr: 'C2',
    gloss: '区别音值的；附加区分符号的',
    decomposition: [
      { form: 'dia', lemma: 'diá（穿过、区分）', type: 'prefix', lang: 'greek', coreImage: '区分·透过' },
      { form: 'crit', lemma: 'krinein（甄别·分辨）', type: 'root', lang: 'greek', coreImage: '甄别·分辨' },
      { form: 'ic', lemma: '-ikos（与…有关的）', type: 'suffix', lang: 'greek', coreImage: '与…有关的形容词' },
    ],
    morphemeGloss:
      'dia-(区分) + crit-(甄别、分辨) + -ic(形容词)：用来把相近读音或字母区别开的 → 区别音值的、附加区分符号的',
    mnemonic:
      'dia(分开) + crit(分辨) + ic(形容词)：法语字典里同一字母上方多一撇，读音就被 dia(分开) crit(分辨) 出来——那多出来的一撇，就是 diacritic 标记',
    examples: [
      {
        en: 'The chart uses a diacritic mark to separate the two regional pronunciations.',
        zh: '这张图表用一个区分符号把两种地区读音分开。',
      },
    ],
    collocations: ['diacritic marks', 'a diacritic symbol', 'diacritic notation'],
    synonyms: ['distinguishing', 'distinctive', 'phonetic'],
    cognates: ['criterion', 'critique', 'criticism', 'critic'],
    irregularities: [
      '词性分层：diacritic 在语言学中也常作名词“变音符、区别符号”，本台账按 ledger 取形容词“区别音值的、附加区分符号的”；教学以 dia-(区分) + crit-(分辨) 记住它修饰“标记、字母、读音”。',
    ],
    frequencyRank: 48000,
    difficulty: 3,
  },
  {
    surface: 'critic',
    pos: 'n',
    cefr: 'B2',
    gloss: '评论家；批评者',
    decomposition: [
      { form: 'crit', lemma: 'krinein（甄别·分辨）', type: 'root', lang: 'greek', coreImage: '甄别·分辨' },
      { form: 'ic', lemma: '-ikos（…的人）', type: 'suffix', lang: 'greek', coreImage: '从事…的人' },
    ],
    morphemeGloss:
      'crit-(甄别、分辨) + -ic(从事…的人)：以分辨作品优劣为业或常发表意见的人 → 评论家；也可指一般批评者',
    mnemonic:
      'crit(分辨) + ic(人)：剧院散场后，坐在前排记满批注、准备第二天见报的那个人，就是 critic——他的工作就是把好坏 crit(分辨) 出来',
    examples: [
      {
        en: 'The film’s leading critic called the new production daring but uneven.',
        zh: '这位首席影评人称新制作大胆却不够均衡。',
      },
    ],
    collocations: ['a leading critic', 'the film critic', 'a fierce critic'],
    synonyms: ['reviewer', 'commentator', 'detractor'],
    cognates: ['criterion', 'critique', 'criticism', 'diacritic'],
    irregularities: [
      'root-teaching-required：critic 是 crit 根 B2 人物锚点——crit-(甄别、分辨) + -ic(从事…的人) 把“评论家”讲成“靠分辨优劣发言的人”，学生由此把人物名词 critic 与行为名词 criticism、文章名词 critique 一次配对。',
      '语义注记：critic 既可指专业评论家，也可泛指“批评者”；本台账 gloss 取“评论家；批评者”，两者都由“分辨、评判”引出。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
];

const CRIT_CLOZE: DraftCloze[] = [
  {
    wordId: 'criterion',
    sentence: 'The jury chose clarity as the deciding ______ for this year’s entries.',
  },
  {
    wordId: 'critique',
    sentence: 'For the seminar, each student must write a ______ of one published study.',
  },
  {
    wordId: 'criticism',
    sentence: 'The minister faced sharp ______ over the delay in publishing the report.',
  },
  {
    wordId: 'diacritic',
    sentence: 'The chart explains each ______ symbol before presenting the regional pronunciations.',
  },
  {
    wordId: 'critic',
    sentence: 'The theater’s leading ______ called the new production daring and uneven.',
  },
];

const CRIT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'criterion',
    translation: '评审团把清晰度定为今年参赛作品的决定性标准。',
    explanation:
      'as the deciding ______ 中空位是单数名词，作 clarity 的同位说明；for this year’s entries 表明它是评选依据。crit-(甄别、分辨) + -erion(判据) 把“标准”讲成“能分开合格与不合格的尺”，故选 criterion；critique 是评论文章，不能被 deciding 直接限定为单一评选尺度。',
  },
  {
    wordId: 'critique',
    translation: '研讨班要求每位学生就一项已发表研究写一篇批评性评论。',
    explanation:
      'write a ______ of one published study 中空位是单数名词，作 write 的宾语；for the seminar 与 published study 指学术评论任务。crit-(甄别、分辨) + -ique(评论活动) 构成 critique，故选 critique；criticism 侧重指责性意见，不能与“写一篇针对研究的文章”稳定搭配。',
  },
  {
    wordId: 'criticism',
    translation: '部长因推迟发布报告而受到尖锐批评。',
    explanation:
      'faced sharp ______ 中空位是 facing 的宾语名词，over the delay 说明批评针对的具体事件；sharp 修饰意见强度。crit-(甄别、分辨) + -ism(行为/主张) 指把问题挑出来并指责的行为，故选 criticism；criterion 是标准，diacritic 是形容词，都不能被 sharp 修饰并作 faced 的宾语。',
  },
  {
    wordId: 'diacritic',
    translation: '图表在给出地区读音之前先解释每个区分符号。',
    explanation:
      'each ______ symbol 中空位修饰 symbol，需要形容词；before presenting the regional pronunciations 说明符号用于分辨读音。dia-(区分) + crit-(分辨) + -ic(形容词) 正是“区别音值的”，故选 diacritic；critic 与 criticism 是名词，不能放在 symbol 之前。',
  },
  {
    wordId: 'critic',
    translation: '剧院首席评论家称新制作大胆却不够均衡。',
    explanation:
      'The theater’s leading ______ called 中空位是 called 的主语，需要表示人的名词；daring but uneven 是他对作品的评价。crit-(甄别、分辨) + -ic(从事…的人) 指发表评论的人，故选 critic；critique 是文章，不能作 called 的主语，criticism 是意见，也不是评价者。',
  },
];

const CRIT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '衡量合格与否的尺',
      gloss: 'crit- + -erion：用于甄别的标准或判据',
      hook: '把简历分成“留”与“退”两摞的那张 criteria 卡片',
      words: ['criterion'],
    },
    {
      sense: '逐点分辨优劣的评论',
      gloss: 'crit- + -ique：写成文章的批评性评论',
      hook: '书评人把小说拆成三栏逐项打钩划叉',
      words: ['critique'],
    },
    {
      sense: '挑出问题并指责',
      gloss: 'crit- + -ism：针对缺点发表的批评意见',
      hook: '白板上被红笔圈出的问题，最后汇成一句 criticism',
      words: ['criticism'],
    },
    {
      sense: '把相近读音分开',
      gloss: 'dia- + crit- + -ic：用于区分音值或字母的',
      hook: '字母上方多一撇，两种读音就被分开',
      words: ['diacritic'],
    },
    {
      sense: '以分辨为业的人',
      gloss: 'crit- + -ic：发表评论或批评的人',
      hook: '散场后记满批注、准备第二天见报的那个人',
      words: ['critic'],
    },
  ],
  memoryHook:
    'krinein「甄别、分辨」：crit- 是一把分拣尺——定标准是 criterion，写成评论是 critique，指责缺点是 criticism，分开读音是 diacritic，拿尺的人是 critic。',
  analogies: [
    'critique 与 criticism 都来自“分辨”，但作品不同：critique 是结构化、可提交的评论文章，criticism 更强调针对缺点的指责意见；一个交作业，一个进新闻标题。',
    'diacritic 与 normality 都在“区分”，对象不同：diacritic 用标记分开相近读音，normality 描述回到通常状态；一个在字母上，一个在行为或生理上。',
  ],
};

// ─────────────────────────── un（单一·合一） ───────────────────────────
// 硬边界：本根只收 Latin ūnus「单一·合一」义，un- 不作否定前缀讲解。

const UN_WORDS: DraftWord[] = [
  {
    surface: 'unanimous',
    pos: 'adj',
    cefr: 'B2',
    gloss: '一致同意的；全体一致的',
    decomposition: [
      { form: 'un', lemma: 'ūnus（单一·合一）', type: 'root', lang: 'latin', coreImage: '单一·合一' },
      { form: 'i', lemma: '-i-', type: 'suffix', lang: 'latin', coreImage: '连接元音' },
      { form: 'anim', lemma: 'animus（心意、意见）', type: 'suffix', lang: 'latin', coreImage: '心意·意见' },
      { form: 'ous', lemma: '-ōsus', type: 'suffix', lang: 'latin', coreImage: '具有…的' },
    ],
    morphemeGloss:
      'un-(一) + -i-(连接) + anim(心意，animus) + -ous(具有…的)：所有人只有一种心意 → 一致同意的、全体一致的',
    mnemonic:
      'un(一) + anim(心意) + ous：董事会七个人同时把手举到同一高度，像七根指针指向同一个刻度——那次没有第二种声音的表决，就是 unanimous',
    examples: [
      {
        en: 'The board approved the revised budget after a unanimous vote of seven to zero.',
        zh: '董事会以七比零的一致表决通过了修订后的预算。',
      },
    ],
    collocations: ['a unanimous decision', 'unanimous support', 'a unanimous vote'],
    synonyms: ['united', 'undivided', 'of one mind'],
    cognates: ['unique', 'unification', 'uniformity', 'triune'],
    irregularities: [
      'root-teaching-required：unanimous 是 ūnus 单一·合一根的 B2 入口——un-(一) + anim(心意) 把“一致”讲成“所有人只有一种心意”，学生由此第一次看到 un- 在本根不是“不”，而是“一”，后续 unique(唯一) 与 unification(联合) 才不会被误读成否定前缀。',
    ],
    frequencyRank: 7000,
    difficulty: 1,
  },
  {
    surface: 'unique',
    pos: 'adj',
    cefr: 'B2',
    gloss: '独一无二的；独特的',
    decomposition: [
      { form: 'un', lemma: 'ūnus（单一·合一）', type: 'root', lang: 'latin', coreImage: '单一·合一' },
      { form: 'i', lemma: '-i-', type: 'suffix', lang: 'latin', coreImage: '连接元音' },
      { form: 'que', lemma: '-que（形容词尾）', type: 'suffix', lang: 'latin', coreImage: '形容词尾' },
    ],
    morphemeGloss:
      'un-(一) + -i-(连接) + -que(形容词)：只有一个、没有第二个 → 独一无二的；引申为有鲜明个性的、独特的',
    mnemonic:
      'un(一) + que：博物馆保险柜里那件只有一件、编号为 001 的展品，说明牌上盖着一个“仅此一件”的章——那个章，就是 unique',
    examples: [
      {
        en: 'Every fingerprint is unique, which is why investigators treat it as identifying evidence.',
        zh: '每枚指纹都是独一无二的，因此调查人员把它当作身份认定证据。',
      },
    ],
    collocations: ['a unique opportunity', 'unique among its rivals', 'highly unique'],
    synonyms: ['singular', 'one-of-a-kind', 'distinctive'],
    cognates: ['unanimous', 'unification', 'uniformity', 'triune'],
    irregularities: [
      'root-teaching-required：unique 是 ūnus 根 B2 锚点——un-(一) + -que(形容词) 把“独特”还原成“只有一个”，学生由此把 unique 与否定前缀 un- 彻底分开，并能理解“独一无二”不是“不一”。',
      '语义注记：unique 在严格语境中意为“只有一个”，日常语境也常泛指“特别、罕见”；本台账 gloss 取“独一无二的；独特的”。',
    ],
    frequencyRank: 3500,
    difficulty: 1,
  },
  {
    surface: 'unification',
    pos: 'n',
    cefr: 'C1',
    gloss: '联合，统一；一致化',
    decomposition: [
      { form: 'un', lemma: 'ūnus（单一·合一）', type: 'root', lang: 'latin', coreImage: '单一·合一' },
      { form: 'i', lemma: '-i-', type: 'suffix', lang: 'latin', coreImage: '连接元音' },
      { form: 'fication', lemma: '-ficātiō（使成为…的过程）', type: 'suffix', lang: 'latin', coreImage: '使成为…的过程' },
    ],
    morphemeGloss:
      'un-(一) + -i-(连接) + -fication(使成为…的过程)：把多个部分合成一个整体的过程 → 联合、统一；标准、规则的一致化也用它',
    mnemonic:
      'un(一) + fication(使成为)：两条各自延伸的铁轨在前方并成一条，扳道工按下道岔的那一刻，就是 unification',
    examples: [
      {
        en: 'The party announced the unification of its three regional branches under one leadership.',
        zh: '该党宣布将其三个地区分部在统一领导下合并。',
      },
    ],
    collocations: ['the unification of', 'political unification', 'a unification process'],
    synonyms: ['union', 'merger', 'integration'],
    cognates: ['unanimous', 'unique', 'uniformity', 'triune'],
    irregularities: [
      '边界注记：unification 来自 ūnus「一」与 facere「使成为」的合成，本根取“合而为一”，严禁与否定前缀 un- 构成的 un- + noun(不…) 混讲。',
    ],
    frequencyRank: 14000,
    difficulty: 2,
  },
  {
    surface: 'uniformity',
    pos: 'n',
    cefr: 'C1',
    gloss: '一致性；统一的形式或规格',
    decomposition: [
      { form: 'un', lemma: 'ūnus（单一·合一）', type: 'root', lang: 'latin', coreImage: '单一·合一' },
      { form: 'i', lemma: '-i-', type: 'suffix', lang: 'latin', coreImage: '连接元音' },
      { form: 'formity', lemma: '-formitās（形态、形式）', type: 'suffix', lang: 'latin', coreImage: '形态·形式的状态' },
    ],
    morphemeGloss:
      'un-(一) + -i-(连接) + -formity(形态、形式)：都呈现出同一种形态 → 一致性；规格、外观或标准的统一也用它',
    mnemonic:
      'un(一) + formity(形态)：流水线上传送带上的包装盒，远看像同一枚图章反复盖出的复印件——那种“长得一样”的状态，就是 uniformity',
    examples: [
      {
        en: 'The inspector checked the uniformity of the safety labels across every container.',
        zh: '检查员核对了所有容器上安全标签的一致性。',
      },
    ],
    collocations: ['social uniformity', 'uniformity of design', 'visual uniformity'],
    synonyms: ['consistency', 'sameness', 'evenness'],
    cognates: ['unanimous', 'unique', 'unification', 'triune'],
    irregularities: [
      '词义路径注记：uniformity 由 ūnus「一」+ forma「形态」而来，先有“单一形态”，再引申为标准、规则或外观的“一致性”；本根不涉及否定前缀 un-。',
    ],
    frequencyRank: 19000,
    difficulty: 2,
  },
  {
    surface: 'triune',
    pos: 'adj',
    cefr: 'C2',
    gloss: '三位一体的；三而合一的',
    decomposition: [
      { form: 'tri', lemma: 'trēs（三）', type: 'prefix', lang: 'latin', coreImage: '三' },
      { form: 'un', lemma: 'ūnus（单一·合一）', type: 'root', lang: 'latin', coreImage: '单一·合一' },
      { form: 'e', lemma: '-eus', type: 'suffix', lang: 'latin', coreImage: '形容词词尾' },
    ],
    morphemeGloss:
      'tri-(三) + un-(一) + -e(形容词)：三个方面同时是同一个整体 → 三位一体的、三而合一的',
    mnemonic:
      'tri(三) + un(一)：三片叶子从同一个叶柄长出，分开看是三，捏住叶柄看仍是一株——这片三叶一柄的三叶草，就是 triune 的形状',
    examples: [
      {
        en: 'The theologian described God as triune: three persons in one being.',
        zh: '这位神学家把上帝描述为三位一体：三个位格同属一个存在。',
      },
    ],
    collocations: ['a triune God', 'the triune nature', 'the triune concept'],
    synonyms: ['threefold', 'three-in-one'],
    cognates: ['unanimous', 'unique', 'unification', 'uniformity'],
    irregularities: [
      '边界注记：triune 的 un- 来自 ūnus「一」，与 tri-(三) 合成“三而一”，不是“不一”；教学须明确它是合一义，不是否定前缀。',
    ],
    frequencyRank: 40000,
    difficulty: 3,
  },
];

const UN_CLOZE: DraftCloze[] = [
  {
    wordId: 'unanimous',
    sentence: 'The board approved the budget after a ______ vote of seven to zero.',
  },
  {
    wordId: 'unique',
    sentence: 'Each fingerprint is ______, which is why investigators treat it as identifying evidence.',
  },
  {
    wordId: 'unification',
    sentence: 'The party announced the ______ of its three regional branches under one leadership.',
  },
  {
    wordId: 'uniformity',
    sentence: 'The inspector checked the ______ of the safety labels across every container.',
  },
  {
    wordId: 'triune',
    sentence: 'The theologian described God as ______, three persons in one being.',
  },
];

const UN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'unanimous',
    translation: '董事会以七比零的一致表决通过了预算。',
    explanation:
      'a ______ vote 中空位修饰 vote，需要形容词；of seven to zero 与 approved 说明所有投票者意见相同，没有第二种选择。un-(一) + anim(心意) + -ous(具有…的) 讲成“只有一种心意”，故选 unanimous；unique 强调“只有一个”，不能修饰一次多方表决的结果。',
  },
  {
    wordId: 'unique',
    translation: '每枚指纹都是独一无二的，因此调查人员把它当作身份认定证据。',
    explanation:
      'is ______ 后面由 which 从句解释原因，主语 each fingerprint 指每个个体都有可区分的特征；identifying evidence 说明它能认定身份。un-(一) + -que(形容词) 即“只有一个、没有第二个”，故选 unique；unanimous 描述群体意见一致，不能描述单枚指纹。',
  },
  {
    wordId: 'unification',
    translation: '该党宣布将其三个地区分部在统一领导下合并。',
    explanation:
      'the ______ of its three regional branches 中空位是 of 结构的中心名词，announced 表明这是一个组织合并事件；under one leadership 指多个部分合成一个整体。un-(一) + -fication(使成为…的过程) 即“合而为一的过程”，故选 unification；uniformity 强调形式相同，不表示把三个分部合并成一个组织。',
  },
  {
    wordId: 'uniformity',
    translation: '检查员核对了所有容器上安全标签的一致性。',
    explanation:
      'checked the ______ of the safety labels 中空位是 of 结构的中心名词，across every container 表明检查对象是多个标签是否相同；inspector 与 safety labels 构成质量检查场景。un-(一) + -formity(形态) 即“呈现同一种形态”，故选 uniformity；unification 是合并过程，不能被“检查标签”这一动作直接核对。',
  },
  {
    wordId: 'triune',
    translation: '这位神学家把上帝描述为三位一体的：三个位格同属一个存在。',
    explanation:
      'described God as ______ 后接逗号说明 “three persons in one being”，需要形容词作主语补语；theologian 与 three persons in one being 指“三而一”的神学概念。tri-(三) + un-(一) + -e 正是“三位一体的”，故选 triune；unanimous 是“意见一致”，不能解释“三个位格同属一个存在”。',
  },
];

const UN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '一心',
      gloss: 'un- + anim：所有心意汇成一种意见',
      hook: '七个人同时把手举到同一高度',
      words: ['unanimous'],
    },
    {
      sense: '唯一',
      gloss: 'un- + -que：只有一个，没有第二个',
      hook: '保险柜里编号 001、只有一件的展品',
      words: ['unique'],
    },
    {
      sense: '合而为一',
      gloss: 'un- + -fication：多个部分成为一个整体的过程',
      hook: '两条铁轨在扳道工手下并成一条',
      words: ['unification'],
    },
    {
      sense: '同一形态',
      gloss: 'un- + -formity：都呈现同一种形式或规格',
      hook: '流水线上像同一枚图章反复盖出的包装盒',
      words: ['uniformity'],
    },
    {
      sense: '三而一',
      gloss: 'tri- + un-：三个方面同时是同一个整体',
      hook: '三片叶子从同一个叶柄长出',
      words: ['triune'],
    },
  ],
  memoryHook:
    'ūnus「一」：un- 在本根是一根轴——众人一心是 unanimous，只有一件是 unique，把多合成一是 unification，形式归一是 uniformity，三面同体是 triune；它绝不等于否定前缀 un-。',
  analogies: [
    'unique 与 primary 都带“最前”的感觉，但机制不同：unique 强调“只有一个”，primary 强调“排在第一或最重要”；一个数数量，一个排序位。',
    'unification 与 uniformity 都趋向“一”：unification 把多个组织或部分合成一个，uniformity 让多个对象呈现同一种形式；一个发生合并，一个比较外观或标准。',
  ],
};

// ─────────────────────── norm（norma 曲尺→规范） ───────────────────────

const NORM_WORDS: DraftWord[] = [
  {
    surface: 'normative',
    pos: 'adj',
    cefr: 'C1',
    gloss: '规范性的；规定应然标准的',
    decomposition: [
      { form: 'norm', lemma: 'norma（曲尺→规范）', type: 'root', lang: 'latin', coreImage: '规范（曲尺）' },
      { form: 'ative', lemma: '-ātīvus', type: 'suffix', lang: 'latin', coreImage: '具有…性质的形容词' },
    ],
    morphemeGloss:
      'norm-(规范，norma 曲尺) + -ative(具有…性质的)：规定什么应当符合标准的 → 规范性的；描述“应然”规则而非单纯事实',
    mnemonic:
      'norm(曲尺) + ative(有…性质)：质检员拿着曲尺贴在桌沿，嘴里说的是“这里必须是直的”——那把既量直、又下达“应当”的曲尺，就是 normative',
    examples: [
      {
        en: 'The report separates normative claims about how people should behave from descriptive findings.',
        zh: '该报告把关于人们应当如何行事的规范性主张与描述性发现分开。',
      },
    ],
    collocations: ['normative guidance', 'a normative framework', 'normative claims'],
    synonyms: ['prescriptive', 'standard-setting', 'regulative'],
    cognates: ['abnormal', 'abnormality', 'normality', 'enormous'],
    irregularities: [
      '词义注记：normative 源自拉丁 norma「曲尺」，本根沿“曲尺→规范”讲；它强调规定“应当如何”，与 normality 描述“通常是怎样的”分层。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'abnormal',
    pos: 'adj',
    cefr: 'B2',
    gloss: '异常的；不正常的',
    decomposition: [
      { form: 'ab', lemma: 'ab-（离开、偏离）', type: 'prefix', lang: 'latin', coreImage: '离开·偏离' },
      { form: 'norm', lemma: 'norma（曲尺→规范）', type: 'root', lang: 'latin', coreImage: '规范（曲尺）' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的形容词' },
    ],
    morphemeGloss:
      'ab-(离开、偏离) + norm(规范、常态) + -al(与…有关的)：偏离曲尺所量出的标准 → 异常的、不正常的',
    mnemonic:
      'ab(偏离) + norm(曲尺)：木匠把曲尺贴上桌沿，发现中间鼓起一道缝——离开 norm(曲尺) 的那一段，就是 abnormal',
    examples: [
      {
        en: 'The doctor ordered more tests because the patient’s blood pressure remained abnormal for three days.',
        zh: '医生要求再做几项检查，因为患者血压连续三天异常。',
      },
    ],
    collocations: ['abnormal behavior', 'abnormal results', 'an abnormal reading'],
    synonyms: ['atypical', 'irregular', 'unusual'],
    antonyms: ['normal'],
    cognates: ['normative', 'abnormality', 'normality', 'enormous'],
    irregularities: [
      'root-teaching-required：abnormal 是 norma 规范根的 B2 锚点——ab-(偏离) + norm(曲尺、常态) 把“异常”讲成“离开曲尺所量出的标准”，学生由此把 abnormal 与 normality、abnormality 放进同一条“偏离—回归”轴，而不必死记中文释义。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
  {
    surface: 'abnormality',
    pos: 'n',
    cefr: 'C1',
    gloss: '异常；反常情况',
    decomposition: [
      { form: 'ab', lemma: 'ab-（离开、偏离）', type: 'prefix', lang: 'latin', coreImage: '离开·偏离' },
      { form: 'norm', lemma: 'norma（曲尺→规范）', type: 'root', lang: 'latin', coreImage: '规范（曲尺）' },
      { form: 'ality', lemma: '-ālitās', type: 'suffix', lang: 'latin', coreImage: '…的性质或状态' },
    ],
    morphemeGloss:
      'ab-(偏离) + norm(规范、常态) + -ality(性质、状态)：偏离标准的状态或具体表现 → 异常；扫描或检查中发现的反常处也用它',
    mnemonic:
      'ab(偏离) + norm(曲尺) + ality(状态)：体检报告上被红笔圈出的那一条，旁边写着“与常态不符”——那条被圈出来的状态，就是 abnormality',
    examples: [
      {
        en: 'The scan revealed an abnormality in the shape of the left ventricle.',
        zh: '扫描显示左心室形状存在一处异常。',
      },
    ],
    collocations: ['an abnormality in', 'a cardiac abnormality', 'detect an abnormality'],
    synonyms: ['deviation', 'irregularity', 'anomaly'],
    cognates: ['normative', 'abnormal', 'normality', 'enormous'],
    irregularities: [
      '构词注记：abnormality = abnormal + -ity，-ity 把形容词转成“偏离标准的状态或具体异常”；它与 abnormal 的分工是“状态/具体异常”对“属性”。',
    ],
    frequencyRank: 13000,
    difficulty: 2,
  },
  {
    surface: 'normality',
    pos: 'n',
    cefr: 'C1',
    gloss: '正常状态；常态',
    decomposition: [
      { form: 'norm', lemma: 'norma（曲尺→规范）', type: 'root', lang: 'latin', coreImage: '规范（曲尺）' },
      { form: 'ality', lemma: '-ālitās', type: 'suffix', lang: 'latin', coreImage: '…的性质或状态' },
    ],
    morphemeGloss:
      'norm-(规范、常态) + -ality(性质、状态)：符合曲尺所量标准的那种状态 → 正常状态、常态；恢复到平常生活也用它',
    mnemonic:
      'norm(曲尺) + ality(状态)：停电一周后，街灯重新亮起、店铺按时开门——整条街回到 norm(曲尺) 量得平的状态，就是 normality',
    examples: [
      {
        en: 'After months of treatment, the patient finally returned to normality.',
        zh: '经过数月治疗，患者终于恢复了正常状态。',
      },
    ],
    collocations: ['return to normality', 'social normality', 'the normality of'],
    synonyms: ['normal state', 'the usual condition', 'regularity'],
    cognates: ['normative', 'abnormal', 'abnormality', 'enormous'],
    irregularities: [
      '词义路径注记：normality 来自 norma「曲尺」→ norm「规范、常态」+ -ity，先有“符合常态的状态”，再引申为恢复平常生活；与 abnormality 构成反向对照。',
    ],
    frequencyRank: 21000,
    difficulty: 2,
  },
  {
    surface: 'enormous',
    pos: 'adj',
    cefr: 'B2',
    gloss: '巨大的；规模极大的',
    decomposition: [
      { form: 'e', lemma: 'ex-（出、超出）', type: 'prefix', lang: 'latin', coreImage: '超出·向外' },
      { form: 'norm', lemma: 'norma（曲尺→规范）', type: 'root', lang: 'latin', coreImage: '规范（曲尺）' },
      { form: 'ous', lemma: '-ōsus', type: 'suffix', lang: 'latin', coreImage: '具有…的形容词' },
    ],
    morphemeGloss:
      'e-(= ex- 超出) + norm(曲尺所能量出的尺度) + -ous(具有…的)：大到超出普通尺子能量出的范围 → 巨大的、规模极大的',
    mnemonic:
      'e(超出) + norm(曲尺) + ous：木匠拿着小曲尺去量仓库大门，尺子贴上去还差一大截——大到 norm(曲尺) 量不住的那扇门，就是 enormous',
    examples: [
      {
        en: 'The storm caused enormous damage to the fishing fleet.',
        zh: '这场风暴给渔船队造成了巨大损失。',
      },
    ],
    collocations: ['an enormous crowd', 'enormous pressure', 'enormous wealth'],
    synonyms: ['huge', 'immense', 'vast'],
    antonyms: ['tiny'],
    cognates: ['normative', 'abnormal', 'abnormality', 'normality'],
    irregularities: [
      'root-teaching-required：enormous 是 norma 规范根的 B2 锚点——e-(= ex- 超出) + norm(曲尺) + -ous(具有…的) 把“巨大”讲成“大到超出曲尺能量出的尺度”，学生由此看出 enormous 不是随意的“大”，而是“偏离常态尺度的大”，与 abnormal 的偏离义同源相接。',
      '词源桥接：enormous 源自拉丁 ēnormis「超出规范的、不合尺度的」，本根只讲“超出 norma 曲尺所能量出的范围”，不取否定前缀 un- 的任何义项。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
];

const NORM_CLOZE: DraftCloze[] = [
  {
    wordId: 'normative',
    sentence: 'The paper separates ______ claims about how people should behave from descriptive findings.',
  },
  {
    wordId: 'abnormal',
    sentence: 'The doctor ordered more tests because the patient’s blood pressure remained ______ for three days.',
  },
  {
    wordId: 'abnormality',
    sentence: 'The scan revealed an ______ in the shape of the left ventricle.',
  },
  {
    wordId: 'normality',
    sentence: 'After months of treatment, the patient finally returned to ______.',
  },
  {
    wordId: 'enormous',
    sentence: 'The storm caused ______ damage to the fishing fleet.',
  },
];

const NORM_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'normative',
    translation: '论文把关于人们应当如何行事的规范性主张与描述性发现分开。',
    explanation:
      'separates ______ claims 中空位修饰 claims，需要形容词；how people should behave 与 descriptive findings 对照，说明一类讲“应当”，一类讲“事实”。norm-(规范) + -ative(具有…性质的) 正是“规定应然标准的”，故选 normative；abnormal 与 enormous 虽为形容词，却不能与 should behave 构成“规范性主张”。',
  },
  {
    wordId: 'abnormal',
    translation: '医生要求再做几项检查，因为患者血压连续三天异常。',
    explanation:
      'remained ______ for three days 中空位是系动词后的形容词补语，blood pressure 与 more tests 指生理指标偏离通常范围。ab-(偏离) + norm(常态) + -al(与…有关的) 即“偏离标准的”，故选 abnormal；normality 是名词，不能跟在 remained 之后，normative 也不表示检测结果异常。',
  },
  {
    wordId: 'abnormality',
    translation: '扫描显示左心室形状存在一处异常。',
    explanation:
      'revealed an ______ in the shape 中空位是 revealed 的宾语名词，an 限定单数可数名词，in the shape 说明异常出现在具体结构上。ab-(偏离) + norm(标准) + -ality(状态) 指偏离标准的具体表现，故选 abnormality；abnormal 是形容词，不能跟在 an 之后作宾语。',
  },
  {
    wordId: 'normality',
    translation: '经过数月治疗，患者终于恢复了正常状态。',
    explanation:
      'returned to ______ 中 to 后需要名词，after months of treatment 与 finally 表明恢复到平常状态。norm-(常态) + -ality(状态) 即“正常状态”，return to normality 是自然搭配，故选 normality；abnormality 是异常状态，与 finally returned to 语义相反，abnormal 是形容词不能作 to 的宾语。',
  },
  {
    wordId: 'enormous',
    translation: '这场风暴给渔船队造成了巨大损失。',
    explanation:
      'caused ______ damage 中空位修饰不可数名词 damage，需要形容词；the storm 与 fishing fleet 提示破坏规模很大。e-(超出) + norm(曲尺能量出的尺度) + -ous(具有…的) 即“大到超出常规尺度”，故选 enormous；normality 是名词、abnormal 是“异常的”，都不能与 damage 构成“规模极大的损失”。',
  },
];

const NORM_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '规定应然的曲尺',
      gloss: 'norm- + -ative：把“应当符合什么”写成规则',
      hook: '质检员用曲尺贴桌沿并说“这里必须是直的”',
      words: ['normative'],
    },
    {
      sense: '偏离曲尺',
      gloss: 'ab- + norm- + -al：离开标准的属性',
      hook: '曲尺贴上桌沿，中间鼓起一道缝',
      words: ['abnormal'],
    },
    {
      sense: '偏离标准的具体表现',
      gloss: 'ab- + norm- + -ality：检查中发现的异常状态',
      hook: '体检报告上被红笔圈出的那一条',
      words: ['abnormality'],
    },
    {
      sense: '符合曲尺的状态',
      gloss: 'norm- + -ality：回到通常、可预期的状态',
      hook: '停电一周后街灯重新亮起、店铺按时开门',
      words: ['normality'],
    },
    {
      sense: '超出曲尺量程',
      gloss: 'e-(超出) + norm- + -ous：大到超过常规尺度',
      hook: '小曲尺贴上仓库大门，尺子还差一大截',
      words: ['enormous'],
    },
  ],
  memoryHook:
    'norma「曲尺」：norm- 是一把既测量又立规的尺——规定应然是 normative，偏离尺子是 abnormal，偏离处是 abnormality，回到常态是 normality，大到量不住是 enormous。',
  analogies: [
    'abnormality 与 unique 都会“偏离普通”，但价值不同：abnormality 指检查中需要处理的偏差，unique 指“只有一个”的独特性；一个是要纠正的异常，一个是要珍惜的稀有。',
    'normality 与 normative 一个描述、一个规定：normality 说明“通常是怎样的”，normative 规定“应当是怎样的”；尺子量出的现状与尺子下达的命令，方向相反。',
  ],
};

// ─────────────────────────── prim（第一） ───────────────────────────

const PRIM_WORDS: DraftWord[] = [
  {
    surface: 'primary',
    pos: 'adj',
    cefr: 'B2',
    gloss: '首要的；初级的',
    decomposition: [
      { form: 'prim', lemma: 'primus（第一）', type: 'root', lang: 'latin', coreImage: '第一' },
      { form: 'ary', lemma: '-ārius', type: 'suffix', lang: 'latin', coreImage: '与…有关的形容词' },
    ],
    morphemeGloss:
      'prim-(第一) + -ary(与…有关的)：排在第一或属于最初阶段的 → 首要的；教育语境中也指初级的',
    mnemonic:
      'prim(第一) + ary：公交站牌上第一格永远写着起点站，后面几格才依次展开——排在最前的那一格，就是 primary',
    examples: [
      {
        en: 'Funding the rural clinics is the council’s primary concern this year.',
        zh: '为乡村诊所提供资金是本市议会今年的首要关切。',
      },
    ],
    collocations: ['a primary concern', 'primary school', 'the primary reason'],
    synonyms: ['chief', 'principal', 'main'],
    antonyms: ['secondary'],
    cognates: ['primacy', 'primitive', 'primordial', 'primogeniture'],
    irregularities: [
      'root-teaching-required：primary 是 primus 第一根的 B2 锚点——prim-(第一) + -ary(与…有关的) 把“首要”讲成“排在第一”，学生由此同时抓住两个高频义：重要性上的“首要”与教育阶段上的“初级”，后续 primacy(第一地位) 与 primordial(最初) 都能沿“第一”迁移。',
    ],
    frequencyRank: 1800,
    difficulty: 1,
  },
  {
    surface: 'primacy',
    pos: 'n',
    cefr: 'C1',
    gloss: '首要地位；主导地位',
    decomposition: [
      { form: 'prim', lemma: 'primus（第一）', type: 'root', lang: 'latin', coreImage: '第一' },
      { form: 'acy', lemma: '-ācia（状态、地位）', type: 'suffix', lang: 'latin', coreImage: '地位·状态' },
    ],
    morphemeGloss:
      'prim-(第一) + -acy(地位、状态)：处于第一位置的状态 → 首要地位；在竞争中居于领先也可用它',
    mnemonic:
      'prim(第一) + acy(地位)：领奖台最高那一格只站一个人，脚下标着“第一名”——站在那一格的状态，就是 primacy',
    examples: [
      {
        en: 'The debate focused on whether the region can retain its primacy in chip manufacturing.',
        zh: '这场辩论的焦点是该地区能否保持其在芯片制造领域的主导地位。',
      },
    ],
    collocations: ['political primacy', 'economic primacy', 'retain primacy'],
    synonyms: ['supremacy', 'leadership', 'preeminence'],
    cognates: ['primary', 'primitive', 'primordial', 'primogeniture'],
    irregularities: [
      '词义分层：primacy 是“处于第一的状态或地位”，primary 是“排在第一的属性”；前者回答“占据第几”，后者回答“有多重要或属于哪一阶段”。',
    ],
    frequencyRank: 24000,
    difficulty: 2,
  },
  {
    surface: 'primitive',
    pos: 'adj',
    cefr: 'B2',
    gloss: '原始的；简陋的',
    decomposition: [
      { form: 'prim', lemma: 'primus（第一）', type: 'root', lang: 'latin', coreImage: '第一' },
      { form: 'itive', lemma: '-itīvus（…性质的）', type: 'suffix', lang: 'latin', coreImage: '具有…性质的形容词' },
    ],
    morphemeGloss:
      'prim-(第一、最初) + -itive(具有…性质的)：处在最初阶段、尚未精细发展的 → 原始的；工具或条件简陋也可用它',
    mnemonic:
      'prim(最初) + itive：博物馆里那套石斧与骨针摆进展柜，标签写着“最早的技术”——技术还停在最初几件工具的样子，就是 primitive',
    examples: [
      {
        en: 'The shelter was built with primitive tools and salvaged timber.',
        zh: '这个棚屋是用简陋的工具和回收来的木材搭成的。',
      },
    ],
    collocations: ['primitive tools', 'primitive society', 'a primitive form'],
    synonyms: ['early', 'rudimentary', 'crude'],
    cognates: ['primary', 'primacy', 'primordial', 'primogeniture'],
    irregularities: [
      'root-teaching-required：primitive 是 prim 根 B2 锚点——prim-(最初) + -itive(具有…性质的) 把“原始、简陋”讲成“还停在最初发展阶段”，学生由此把 primitive 与 primordial 都挂回“第一/最初”，再用“工具是否精细”区分二者。',
      '语义注记：primitive 可描述技术、社会或形式“早期而简单”，在描述人或文化时需注意语气较重；本台账 gloss 取“原始的；简陋的”。',
    ],
    frequencyRank: 7500,
    difficulty: 1,
  },
  {
    surface: 'primordial',
    pos: 'adj',
    cefr: 'C1',
    gloss: '原始的；最初的',
    decomposition: [
      { form: 'prim', lemma: 'primus（第一）', type: 'root', lang: 'latin', coreImage: '第一' },
      { form: 'ord', lemma: 'ordior（起始）', type: 'suffix', lang: 'latin', coreImage: '起始·开端' },
      { form: 'ial', lemma: '-iālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的形容词' },
    ],
    morphemeGloss:
      'prim-(第一) + -ord-(起始，ordior) + -ial(与…有关的)：从最初开端就存在的 → 原始的；宇宙、生命起源语境常用它',
    mnemonic:
      'prim(第一) + ord(开端) + ial：把时间倒带回第一炉火刚点燃的那一刻，海面还冒着蒸汽、陆地尚未命名——那幅“开端画面”，就是 primordial',
    examples: [
      {
        en: 'The film imagines primordial oceans cooling beneath a dark sky.',
        zh: '这部电影想象了原始海洋在昏暗天空下逐渐冷却的景象。',
      },
    ],
    collocations: ['primordial soup', 'primordial forests', 'primordial instincts'],
    synonyms: ['original', 'earliest', 'primaeval'],
    cognates: ['primary', 'primacy', 'primitive', 'primogeniture'],
    irregularities: [
      '词义分层：primordial 指“从最初开端就存在”，多用于宇宙、生命或文化起源；primitive 指“处在早期阶段且较简单”，可用于工具、社会或形式。二者都由 prim-「第一、最初」出发，但 primordial 更强调时间上的起点。',
    ],
    frequencyRank: 26000,
    difficulty: 2,
  },
  {
    surface: 'primogeniture',
    pos: 'n',
    cefr: 'C2',
    gloss: '长子继承制；长子身份',
    decomposition: [
      { form: 'prim', lemma: 'primus（第一）', type: 'root', lang: 'latin', coreImage: '第一' },
      { form: 'o', lemma: '-o-', type: 'suffix', lang: 'latin', coreImage: '连接元音' },
      { form: 'geniture', lemma: 'genitura（出生、继承顺序）', type: 'suffix', lang: 'latin', coreImage: '出生·继承顺序' },
    ],
    morphemeGloss:
      'prim-(第一) + -o-(连接) + geniture(出生、继承顺序)：按出生顺序由最先出生者继承 → 长子继承制；也可指长子身份',
    mnemonic:
      'prim(最先) + o + geniture(出生顺序)：家族画像里排在最左边的长子，手里握着家门钥匙——按出生先后把钥匙交给第一人的制度，就是 primogeniture',
    examples: [
      {
        en: 'Under primogeniture, the eldest son inherited the estate and the title.',
        zh: '在长子继承制下，长子继承了地产与爵位。',
      },
    ],
    collocations: ['under primogeniture', 'the law of primogeniture', 'primogeniture and succession'],
    synonyms: ['right of the firstborn', 'seniority by birth'],
    cognates: ['primary', 'primacy', 'primitive', 'primordial'],
    irregularities: [
      '边界与构词注记：primogeniture 由 prim-「第一、最先」+ genitura「出生、继承顺序」构成，指“按出生先后由最先出生者继承”；-o- 只是连接元音，不是否定前缀 un-，也不属于本组 un 根。',
    ],
    frequencyRank: 46000,
    difficulty: 3,
  },
];

const PRIM_CLOZE: DraftCloze[] = [
  {
    wordId: 'primary',
    sentence: 'Funding the rural clinics is the council’s ______ concern this year.',
  },
  {
    wordId: 'primacy',
    sentence: 'The debate focused on whether the region can retain its ______ in chip manufacturing.',
  },
  {
    wordId: 'primitive',
    sentence: 'The shelter was built with ______ tools and salvaged timber.',
  },
  {
    wordId: 'primordial',
    sentence: 'The film imagines ______ oceans cooling beneath a dark sky.',
  },
  {
    wordId: 'primogeniture',
    sentence: 'Under ______, the eldest son inherited the estate and the title.',
  },
];

const PRIM_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'primary',
    translation: '为乡村诊所提供资金是本市议会今年的首要关切。',
    explanation:
      'the council’s ______ concern 中空位修饰 concern，需要形容词；this year 与 funding the rural clinics 指年度工作重点。prim-(第一) + -ary(与…有关的) 即“排在第一的”，故选 primary；primacy 是名词，不能放在 council’s 与 concern 之间，primitive 也不能表示“重要性第一”。',
  },
  {
    wordId: 'primacy',
    translation: '这场辩论的焦点是该地区能否保持其在芯片制造领域的主导地位。',
    explanation:
      'retain its ______ in chip manufacturing 中空位是 retain 的宾语名词，its 与 in 表明它是一种领域内的地位或领先状态；whether 引出能否保住第一。prim-(第一) + -acy(地位、状态) 即“首要地位”，故选 primacy；primary 是形容词，不能作 retain 的宾语，primitive 也不表示领先位置。',
  },
  {
    wordId: 'primitive',
    translation: '这个棚屋是用简陋的工具和回收来的木材搭成的。',
    explanation:
      'with ______ tools 中空位修饰 tools，需要形容词；salvaged timber 与 built 提示材料与施工条件都很有限。prim-(最初) + -itive(具有…性质的) 指技术尚处早期、不够精细，故选 primitive；primacy 是名词，不能修饰 tools，primary 也不能描述工具简陋。',
  },
  {
    wordId: 'primordial',
    translation: '这部电影想象了原始海洋在昏暗天空下逐渐冷却的景象。',
    explanation:
      'imagines ______ oceans 中空位修饰 oceans，需要形容词；cooling beneath a dark sky 与 film 想象的开端画面指向生命或宇宙起源。prim-(第一) + -ord-(起始) + -ial(与…有关的) 即“从最初开端就存在的”，故选 primordial；primitive 虽为形容词，却强调“简单、未发展”，不能自然描述刚冷却的起源海洋。',
  },
  {
    wordId: 'primogeniture',
    translation: '在长子继承制下，长子继承了地产与爵位。',
    explanation:
      'Under ______ 中 under 后需要名词，the eldest son inherited 说明制度规定由最先出生者继承；estate and title 是继承对象。prim-(第一、最先) + -o- + geniture(出生、继承顺序) 正是长子继承制，故选 primogeniture；primacy 是抽象地位，不能作 under 引出的制度名称，primary 是形容词。',
  },
];

const PRIM_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '排在第一的重要性',
      gloss: 'prim- + -ary：在重要性或教育阶段上处于第一',
      hook: '站牌上永远排在最前的起点格',
      words: ['primary'],
    },
    {
      sense: '处于第一的地位',
      gloss: 'prim- + -acy：在竞争或领域中占据第一位置',
      hook: '领奖台最高那一格只站一个人',
      words: ['primacy'],
    },
    {
      sense: '尚处最初阶段',
      gloss: 'prim- + -itive：技术或形式早期而简单',
      hook: '博物馆里那套石斧与骨针',
      words: ['primitive'],
    },
    {
      sense: '从最初开端存在',
      gloss: 'prim- + -ord- + -ial：宇宙或生命起源处的',
      hook: '时间倒回第一炉火刚点燃的那一刻',
      words: ['primordial'],
    },
    {
      sense: '按出生先后继承',
      gloss: 'prim- + -o- + geniture：最先出生者取得继承权',
      hook: '家族画像最左边的长子握着家门钥匙',
      words: ['primogeniture'],
    },
  ],
  memoryHook:
    'primus「第一」：prim- 是队伍最前面的位置——重要性第一是 primary，地位第一是 primacy，技术还在最初是 primitive，时间回到最初开端是 primordial，出生顺序第一的长子继承是 primogeniture。',
  analogies: [
    'primary 与 primacy 都是“第一”，分工不同：primary 是修饰名词的属性“首要的、初级的”，primacy 是可占据或保持的地位“第一、主导”；一个贴标签，一个占位置。',
    'primitive 与 primordial 都从“最初”出发，时间感不同：primitive 侧重早期且粗糙，primordial 侧重宇宙或生命起源的开端；石斧是 primitive，第一片海洋是 primordial。',
  ],
};

// ─────────────────────────── 组装配（按台账序） ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'quadr',
    words: QUADR_WORDS,
    cloze: QUADR_CLOZE,
    clozeNotes: QUADR_CLOZE_NOTES,
    rootMemory: QUADR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M4 wave-3 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'crit',
    words: CRIT_WORDS,
    cloze: CRIT_CLOZE,
    clozeNotes: CRIT_CLOZE_NOTES,
    rootMemory: CRIT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M4 wave-3 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'un',
    words: UN_WORDS,
    cloze: UN_CLOZE,
    clozeNotes: UN_CLOZE_NOTES,
    rootMemory: UN_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M4 wave-3 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'norm',
    words: NORM_WORDS,
    cloze: NORM_CLOZE,
    clozeNotes: NORM_CLOZE_NOTES,
    rootMemory: NORM_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M4 wave-3 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'prim',
    words: PRIM_WORDS,
    cloze: PRIM_CLOZE,
    clozeNotes: PRIM_CLOZE_NOTES,
    rootMemory: PRIM_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M4 wave-3 台账；解析/记忆 ai-draft',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-17',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-3 组起草：quadr/crit/un/norm/prim',
};
