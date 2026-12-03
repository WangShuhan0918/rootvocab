import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-1 组草稿 group-08：
 * mit-thread（丝线·经纬）· vers（转动）· rupt（破裂）· form（形状）· press（按压）。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计。
 *
 * mit-thread 与拉丁 mittere「发送」的 mit 同形：本根 5 词只讲希腊 μίτος
 * 「丝线·经纬」义，绝不回填 transmit / commit / admit / remit 等送义词。
 */

// ─────────────────────── mit-thread（μίτος 丝线·经纬） ───────────────────────

const MIT_THREAD_WORDS: DraftWord[] = [
  {
    surface: 'mitosis',
    pos: 'n',
    cefr: 'C1',
    gloss: '有丝分裂',
    decomposition: [
      {
        form: 'mito',
        lemma: 'μίτος（丝线·经纬）',
        type: 'root',
        lang: 'greek',
        coreImage: '丝线·经纬',
      },
      {
        form: 'osis',
        lemma: '-ωσις',
        type: 'suffix',
        lang: 'greek',
        coreImage: '过程·状态名词',
      },
    ],
    morphemeGloss:
      'mito-(丝线) + -osis(过程)：分裂时染色体排成可见的线状结构 → 有丝分裂；mito- 是希腊 μίτος 在英语中的 mit- 变体，不是拉丁 mittere「发送」',
    mnemonic:
      '实验室显微镜下：染色体先排成一根根 mito(线)，再被拉向细胞两极——这条“线”就是 mitosis 的名字',
    examples: [
      {
        en: 'The chapter explains how chromosomes align before mitosis begins.',
        zh: '这一章解释了染色体在有丝分裂开始前如何排列。',
      },
    ],
    collocations: ['cell division by mitosis', 'stages of mitosis', 'mitosis and meiosis'],
    synonyms: ['cell division'],
    cognates: ['mitochondrion', 'mitosome', 'samite', 'mitochondrial'],
    irregularities: [
      '同形异义：mitosis 的 mit- 来自希腊 μίτος「丝线」，与拉丁 mittere「发送」同形不同源；教学时只讲“分裂时排成线”的意象。',
    ],
    frequencyRank: 25000,
    difficulty: 3,
  },
  {
    surface: 'mitochondrion',
    pos: 'n',
    cefr: 'C1',
    gloss: '线粒体',
    decomposition: [
      {
        form: 'mito',
        lemma: 'μίτος（丝线·经纬）',
        type: 'root',
        lang: 'greek',
        coreImage: '丝线·经纬',
      },
      {
        form: 'chondrion',
        lemma: 'χονδρίον（小颗粒）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '颗粒·小体',
      },
    ],
    morphemeGloss:
      'mito-(线状) + -chondrion(小颗粒)：显微镜下呈线状/颗粒状的小体 → 线粒体；表层 mito- 回指 μίτος，不回指 mittere「发送」',
    mnemonic:
      '把细胞想成一座夜班工厂：mito(线粒体) 是拖着电线到处送电的“线粒”车间，chondrion(小体) 是它一格格的外形',
    examples: [
      {
        en: 'Each mitochondrion converts nutrients into the energy that keeps its cell alive.',
        zh: '每个线粒体都把营养物质转化为维持其细胞存活的能量。',
      },
    ],
    collocations: ['a mitochondrion in the cell', 'mitochondrial DNA', 'powerhouse of the cell'],
    synonyms: ['cell organelle'],
    cognates: ['mitosis', 'mitosome', 'samite', 'mitochondrial'],
    irregularities: [
      '同形异义：mitochondrion 的 mit- 是希腊 μίτος「丝线」，不是 mittere「发送」；“线粒体”的“线”正来自这根线。',
    ],
    frequencyRank: 22000,
    difficulty: 3,
  },
  {
    surface: 'mitosome',
    pos: 'n',
    cefr: 'C2',
    gloss: '线状体；膜包线状细胞器',
    decomposition: [
      {
        form: 'mitos',
        lemma: 'μίτος（丝线·经纬）',
        type: 'root',
        lang: 'greek',
        coreImage: '丝线·经纬',
      },
      {
        form: 'some',
        lemma: '-σῶμα（体）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '体·小体',
      },
    ],
    morphemeGloss:
      'mitos-(丝线) + -some(体)：以“线”命名的膜包小体 → 线状体；微孢子虫等厌氧寄生真核生物中，它呈线状/膜包结构；表层 mitos- 回指 μίτος，不取 mittere 发送义',
    mnemonic:
      '给微孢子虫拍一间“线状小房间”：mitos(线) + some(体)——它不是被发送出去的 mit，而是一间包着膜、里面藏着线的细胞小体',
    examples: [
      {
        en: 'The microsporidian mitosome is a membrane-bound organelle with a filamentous internal structure.',
        zh: '微孢子虫的线状体是一种具有线状内部结构的膜包细胞器。',
      },
    ],
    collocations: ['the microsporidian mitosome', 'a mitosome in the parasite', 'mitosome structure'],
    synonyms: ['membrane-bound organelle', 'mitochondrion-related organelle'],
    cognates: ['mitosis', 'mitochondrion', 'samite', 'mitochondrial'],
    irregularities: [
      '池外 Claude 补词（mitospore 换出），英语读音证据已取；mit- 表面形 mitos- 回指希腊 μίτος「丝线」，与 mittere「发送」同形不同源。',
    ],
    frequencyRank: 32000,
    difficulty: 3,
  },
  {
    surface: 'samite',
    pos: 'n',
    cefr: 'C2',
    gloss: '（中世纪）萨米特织锦，六线丝绒（织入金银线的厚重丝织物）。',
    decomposition: [
      {
        // 该词经 ἑξάμιτον → examitum → samit 传入，μίτος 在词面呈现为 -mit-（无连接元音 o）；
        // mito- 带连接元音的结合形只属于 mitosis / mitochondrion 一族。
        form: 'mit',
        lemma: 'μίτος（丝线·经纬）',
        type: 'root',
        lang: 'greek',
        coreImage: '丝线·经纬',
      },
    ],
    morphemeGloss:
      'samite ← 希腊 ἑξάμιτον = ἕξ(六) + μίτος(线)，字面“六线织物”；词面里的 -mit- 就是 μίτος，中世纪指织入六股丝线（常加金银线）的厚重丝织物。',
    mnemonic:
      '中世纪加冕礼：国王一抬手，samite 长袍的六股东方丝线把烛光抖成一片金红，厚得压肩、亮得晃眼——“六线”织出的就是这身重锦',
    examples: [
      {
        en: 'The medieval king’s coronation robe was cut from scarlet samite and edged with gold thread.',
        zh: '那位中世纪国王的加冕长袍用猩红色萨米特织锦裁成，边缘镶着金线。',
      },
    ],
    collocations: ['a robe of samite', 'samite and gold thread', 'bolts of medieval samite'],
    synonyms: ['a heavy silk fabric', 'brocade-like textile'],
    cognates: ['mitosis', 'mitochondrion', 'mitosome', 'mitochondrial'],
    irregularities: [
      '-mit- 嵌入：μίτος 词素在 samite 里以 -mit- 出现，是与 ἕξ(六)→sa- 融合后的形态（samite ← enm samite ← fro samit ← la examitum ← grc ἑξάμιτον），不是独立的 “mito” 子串；教学时按“六线织锦”整体讲，不要强拆出 mito- 前缀。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'mitochondrial',
    pos: 'adj',
    cefr: 'C1',
    gloss: '线粒体的',
    decomposition: [
      {
        form: 'mito',
        lemma: 'μίτος（丝线·经纬）',
        type: 'root',
        lang: 'greek',
        coreImage: '丝线·经纬',
      },
      {
        form: 'chondri',
        lemma: 'χονδρίον（小颗粒）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '颗粒·小体',
      },
      {
        form: 'al',
        lemma: '-αλις',
        type: 'suffix',
        lang: 'greek',
        coreImage: '属于…的',
      },
    ],
    morphemeGloss:
      'mito-(线粒体中的线) + -chondri(颗粒小体) + -al(…的)：属于线粒体的 → 线粒体的；mito- 经 mitochondrion 回指 μίτος，不取发送义',
    mnemonic:
      'mitochondrion(线粒体) 去掉词尾再加 -al：给细胞的“电线车间”贴上属性标签，mitochondrial DNA 就是它的出厂图纸',
    examples: [
      {
        en: 'Mitochondrial DNA is inherited almost entirely from the mother.',
        zh: '线粒体 DNA 几乎全部来自母亲。',
      },
    ],
    collocations: ['mitochondrial DNA', 'mitochondrial disease', 'mitochondrial membrane'],
    synonyms: ['relating to mitochondria'],
    cognates: ['mitosis', 'mitochondrion', 'mitosome', 'samite'],
    irregularities: [
      '同形异义：mitochondrial 的 mit- 是希腊 μίτος「丝线」的家族标记，与 mittere「发送」同形不同源。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
];

const MIT_THREAD_CLOZE: DraftCloze[] = [
  {
    wordId: 'mitosis',
    sentence:
      'Under the microscope, the dark chromosomes formed a distinct line just before ______ began.',
  },
  {
    wordId: 'mitochondrion',
    sentence:
      'The ______ supplies most of the ATP that a muscle cell uses during a sprint.',
  },
  {
    wordId: 'mitosome',
    sentence:
      'The parasite’s membrane-bound ______ contains a filamentous internal structure.',
  },
  {
    wordId: 'samite',
    sentence:
      'For the queen’s wedding procession, the tailor unrolled a bolt of rich red ______ embroidered with threads of gold.',
  },
  {
    wordId: 'mitochondrial',
    sentence:
      '______ DNA has a small number of genes, but mutations in it can cause severe muscle weakness.',
  },
];

const MIT_THREAD_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'mitosis',
    translation: '在显微镜下，深色染色体在有丝分裂开始前排成一条明显的线。',
    explanation:
      '空位位于 before 从句的主语位置，且前面出现 chromosomes 与 distinct line，句法和语境都指向一种细胞分裂过程。mito-(丝线) + -osis(过程)：染色体先排成线状再分裂，正合 μίτος「丝线」的意象，因此选 mitosis；它也不是发送义的 mit-。',
  },
  {
    wordId: 'mitochondrion',
    translation: '线粒体为肌肉细胞短跑时提供大部分 ATP。',
    explanation:
      '空位是主语，后接 supplies most of the ATP，锁定“产生能量的细胞器”；肌肉冲刺这一高耗能场景进一步收窄答案。mito-(线) + -chondrion(小颗粒) 构成线粒体，故选 mitochondrion；同为名词的 samite 指中世纪六线织锦，与“产生 ATP 的细胞器”无关；形容词 mitochondrial 也不能作本句主语。',
  },
  {
    wordId: 'mitosome',
    translation: '这种寄生虫的膜包线状体含有线状内部结构。',
    explanation:
      '空位是主语，后接 contains a filamentous internal structure，前面 membrane-bound 与 parasite 提示要填一种寄生真核生物的细胞器；microsporidia 等厌氧寄生生物中，mitosome 正是这种膜包线状小体。mitos-(丝线) + -some(体) 直接对应“线状体”，且名词性与线状结构线索同时锁定唯一答案；它不是有丝分裂孢子 mitospore，也不表示 mittere 发送。',
  },
  {
    wordId: 'samite',
    translation: '为女王的婚礼巡游，裁缝展开了一匹绣着金线的深红色萨米特织锦。',
    explanation:
      '空位跟在 a bolt of 之后，bolt of ____ 意为“一匹……布料”，后面的 embroidered with threads of gold 又要求填一种可刺绣的织物，句法锁定单数织物名词。词源上 samite 经中古英语 samite ← 古法语 samit ← 中世纪拉丁 examitum ← 希腊 ἑξάμιτον，即 ἕξ(six 六) + μίτος(thread 线)，字面“六线织物”，中世纪正指织入六股丝线、常夹金银线的厚重丝锦，与“绣金线的布匹”完全吻合。干扰项里 mitosis / mitochondrion / mitosome 虽是名词，却分别指细胞分裂与细胞器，没有一种是布料；mitochondrial 是形容词，不能作 of 的宾语，故唯一解是 samite。',
  },
  {
    wordId: 'mitochondrial',
    translation: '线粒体 DNA 的基因数量很少，但其中的突变可能导致严重的肌无力。',
    explanation:
      '空位直接修饰 DNA，需要形容词，后半句 muscle weakness 提供医学语境；mitochondrion + -al(…的) 构成 mitochondrial，故选 mitochondrial DNA。其余候选都是名词，不能像形容词一样直接修饰 DNA；即使把 samite 用作定语（萨米特织锦的），也与“基因数量少、母系遗传”的线索毫不相干。',
  },
];

const MIT_THREAD_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '线状结构',
      gloss: 'μίτος 的“线”在细胞图像中变成染色体线与线粒体',
      hook: '显微镜里先看见线，再看见由线组织起来的细胞部件',
      words: ['mitosis', 'mitochondrion', 'mitochondrial'],
    },
    {
      sense: '线状小体',
      gloss: 'mit- + -some：以丝线命名的膜包线状细胞器',
      hook: 'mitosome 是一间装着线的细胞小体：mitos(线) + some(体)，膜包住的线状结构',
      words: ['mitosome'],
    },
    {
      sense: '六线织锦',
      gloss: 'ἑξάμιτον：ἕξ(六) + μίτος(线) → 织入六股东方丝线的中世纪厚重丝锦',
      hook: 'samite 的手感：六股东方丝线层层交叠，厚得能立住折痕，抖开时像一匹会流动的金属——“重锦”之名由此而来',
      words: ['samite'],
    },
  ],
  memoryHook:
    'μίτος「丝线·经纬」：把 mit- 记成“线”——有丝分裂时染色体排成线，线粒体因线状结构得名，samite 则是 ἕξ(六) + μίτος(线) 织成的六线厚锦；拉丁 mittere「发送」的 mit 只属于 transmit / admit，不进本根。',
  analogies: [
    'mit-thread 与 mit 是同形异义：前者希腊 μίτος 讲“线”，后者拉丁 mittere 讲“送”；本组全部词都按“线/织物/有丝分裂”讲。',
    'mitochondrion 的“线粒”不是随便命名：mito(线) + chondrion(颗粒小体)，把显微图像直接写进词里。',
    'samite 与四兄弟共享 μίτος 却活在完全不同的世界：samite ← 希腊 ἑξάμιτον = ἕξ(六) + μίτος(线)，词面只剩融合后的 -mit-；一个讲显微镜下的细胞，一个讲中世纪王袍，靠“六股东方丝线”把 μίτος 从实验室牵回织机。',
  ],
};

// ───────────────────────── vers（vertere 转动） ─────────────────────────

const VERS_WORDS: DraftWord[] = [
  {
    surface: 'converse',
    pos: 'v',
    cefr: 'C1',
    gloss: '交谈，谈话',
    decomposition: [
      { form: 'con', lemma: 'con-', type: 'prefix', lang: 'latin', coreImage: '与…一起' },
      { form: 'vers', lemma: 'vertere（转动）', type: 'root', lang: 'latin', coreImage: '转动' },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      'con-(与对方一起) + vers(转动)：让话语在两人之间来回转 → 交谈、谈话',
    mnemonic:
      '对话像一只传球：con(一起) + vers(转)——你把话转给我，我再把话转回去，converse 就是让话转动起来',
    examples: [
      {
        en: 'They preferred to converse in low voices while the library was still busy.',
        zh: '图书馆还很拥挤时，他们宁愿压低声音交谈。',
      },
    ],
    collocations: ['converse with a colleague', 'converse about art', 'sit down and converse'],
    synonyms: ['talk', 'chat', 'discuss'],
    cognates: ['adverse', 'controversy', 'reverse', 'versatile'],
    frequencyRank: 14000,
    difficulty: 2,
  },
  {
    surface: 'adverse',
    pos: 'adj',
    cefr: 'C1',
    gloss: '不利的，有害的',
    decomposition: [
      { form: 'ad', lemma: 'ad-', type: 'prefix', lang: 'latin', coreImage: '朝向·对着' },
      { form: 'vers', lemma: 'vertere（转动）', type: 'root', lang: 'latin', coreImage: '转动' },
      { form: 'e', lemma: '-us', type: 'suffix', lang: 'latin', coreImage: '形容词词尾' },
    ],
    morphemeGloss:
      'ad-(朝向、对着) + vers(转动)：形势转而对着你 → 不利的、有害的',
    mnemonic:
      '风向 ad(朝你) vers(转)过来：船帆猛地一抖，adverse wind 就成了逆风——所有“转而与你作对”的力量',
    examples: [
      {
        en: 'Adverse weather forced the harvest to begin two weeks earlier than planned.',
        zh: '恶劣天气迫使收割比原计划提前两周开始。',
      },
    ],
    collocations: ['adverse weather', 'adverse effects', 'adverse reaction'],
    synonyms: ['unfavourable', 'harmful', 'injurious'],
    antonyms: ['favourable', 'beneficial'],
    cognates: ['converse', 'controversy', 'reverse', 'versatile'],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'controversy',
    pos: 'n',
    cefr: 'B2',
    gloss: '争议，争论',
    decomposition: [
      { form: 'contro', lemma: 'contra-', type: 'prefix', lang: 'latin', coreImage: '相反·对抗' },
      { form: 'vers', lemma: 'vertere（转动）', type: 'root', lang: 'latin', coreImage: '转动' },
      { form: 'y', lemma: '-ia', type: 'suffix', lang: 'latin', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'contro-(相反) + vers(转动) + -y(名词)：意见彼此转着朝相反方向走 → 争议、争论',
    mnemonic:
      '会上 contro(反着) + vers(转)：同一个方案被两拨人像转方向盘一样转来转去， controversy 就在来回转向中长出来',
    examples: [
      {
        en: 'The controversy over the new bypass has divided the town council.',
        zh: '关于新绕城公路的争议使镇议会产生了分歧。',
      },
    ],
    collocations: ['a major controversy', 'spark controversy', 'controversy over the plan'],
    synonyms: ['dispute', 'debate', 'contention'],
    antonyms: ['agreement', 'consensus'],
    cognates: ['converse', 'adverse', 'reverse', 'versatile'],
    irregularities: [
      'root-teaching-required：controversy 是 vers 根“转动”义最适合 B2 学生的教学锚点——contro(相反方向) + vers(转)，把抽象的“争论”还原成意见来回转向的画面；后续 adverse(转而对己) 与 reverse(转回) 都可挂在同一转向轴上。',
      '前缀形变：contro- 是 contra- 在 r 前的变体，教学时直接对照 contro- / contra-，不拆成两个否定前缀。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
  {
    surface: 'reverse',
    pos: 'v',
    cefr: 'B2',
    gloss: '逆转，推翻',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '向后·再次' },
      { form: 'vers', lemma: 'vertere（转动）', type: 'root', lang: 'latin', coreImage: '转动' },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      're-(向后) + vers(转动)：把方向或决定转回去 → 逆转、推翻',
    mnemonic:
      '开车到路口才发现走反了：re(回头) + vers(转)——把方向盘转回去，reverse the decision 就是把决定也转回原点',
    examples: [
      {
        en: 'The appeals court reversed the earlier ruling on privacy grounds.',
        zh: '上诉法院以隐私权为由推翻了先前的裁决。',
      },
    ],
    collocations: ['reverse the decision', 'reverse the trend', 'in reverse order'],
    synonyms: ['overturn', 'undo', 'invert'],
    antonyms: ['confirm', 'uphold'],
    cognates: ['converse', 'adverse', 'controversy', 'versatile'],
    irregularities: [
      'root-teaching-required：reverse 是 vers 根 B2 锚点中最具体的一个——re-(向后) + vers(转) 可直接对应倒车、倒序、推翻决定三个常见场景；掌握“转回”后，controversy 的“转而相反”与 adverse 的“转而对己”都能用同一意象迁移。',
      '一词多用：reverse 既可作动词“逆转”，也常见名词“背面、反面”；本台账按动词条起草，教学锚点仍取“转回去”。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
  {
    surface: 'versatile',
    pos: 'adj',
    cefr: 'C1',
    gloss: '多才多艺的；多用途的',
    decomposition: [
      { form: 'vers', lemma: 'vertere（转动）', type: 'root', lang: 'latin', coreImage: '转动' },
      { form: 'atile', lemma: '-ātilis', type: 'suffix', lang: 'latin', coreImage: '易于…的' },
    ],
    morphemeGloss:
      'vers(转动) + -atile(易于…的)：什么方向都能转过去 → 多才多艺的、多用途的',
    mnemonic:
      'versatile 就像一把瑞士军刀：vers(转) 得动，刀、剪、开瓶器 atile(都能上)——一个工具能在多种任务间自由转向',
    examples: [
      {
        en: 'Her versatile voice lets her move easily from jazz standards to new arrangements.',
        zh: '她嗓音多变，能轻松驾驭爵士标准曲与新编曲目。',
      },
    ],
    collocations: ['a versatile actor', 'versatile tool', 'versatile in the kitchen'],
    synonyms: ['adaptable', 'flexible', 'all-round'],
    antonyms: ['inflexible', 'specialized'],
    cognates: ['converse', 'adverse', 'controversy', 'reverse'],
    frequencyRank: 10000,
    difficulty: 2,
  },
];

const VERS_CLOZE: DraftCloze[] = [
  {
    wordId: 'converse',
    sentence: 'After dinner, the delegates continued to ______ quietly on the terrace.',
  },
  {
    wordId: 'adverse',
    sentence:
      'The trial was paused because the medication produced an ______ reaction in several patients.',
  },
  {
    wordId: 'controversy',
    sentence:
      'The ______ over who should control the archive delayed the museum’s opening for months.',
  },
  {
    wordId: 'reverse',
    sentence:
      'Unless the council acts quickly, it will be difficult to ______ the decline in local bus services.',
  },
  {
    wordId: 'versatile',
    sentence:
      'A ______ performer, she can switch from dance to straight acting without losing the audience.',
  },
];

const VERS_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'converse',
    translation: '晚饭后，代表们继续在露台上轻声交谈。',
    explanation:
      'continue to 之后需要动词，quietly 与 on the terrace 提供“坐下来聊天”的场景，复数主语 delegates 表明动作发生在人与人之间。con-(与对方一起) + vers(转动)：让话语来回转动即交谈，故选 converse；形容词或名词候选无法作 to 后的谓语。',
  },
  {
    wordId: 'adverse',
    translation: '试验暂停，因为这种药物在几名患者身上产生了不良反应。',
    explanation:
      '空位修饰 reaction，且 produced an ... reaction 是医学评价的固定语义槽；trial、medication、patients 共同锁定“副作用”语境。ad-(对着) + vers(转)：形势转而对患者不利，即 adverse reaction；形容词词性也排除 converse / reverse 等动词。',
  },
  {
    wordId: 'controversy',
    translation: '关于谁应掌管档案的争议使博物馆开幕推迟了数月。',
    explanation:
      '空位位于 the 与 over 从句之间，需要抽象名词；over who should control the archive 说明分歧焦点，delayed ... for months 强调争议的持续影响。contro-(相反) + vers(转动) + -y(名词) 得 controversy，名词性与语义均唯一。',
  },
  {
    wordId: 'reverse',
    translation: '除非市议会迅速行动，否则很难扭转当地公交服务的下滑。',
    explanation:
      'it will be difficult to 后需要动词，宾语 the decline 与 act quickly 表明要“把趋势转回去”。re-(向后) + vers(转动) 正是逆转趋势，故选 reverse；名词 controversy 或形容词 versatile / adverse 均不能填入不定式谓语位置。',
  },
  {
    wordId: 'versatile',
    translation: '她是一位多才多艺的表演者，能从舞蹈自如切换到正剧表演而不失观众。',
    explanation:
      '空位在 a 与 performer 之间，必须是形容词；switch from dance to straight acting 展示“多个方向都能转过去”的能力。vers(转动) + -atile(易于…的) 构成 versatile，与 performer 搭配自然；动词 converse / reverse 不可直接修饰名词。',
  },
];

const VERS_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '转而相反',
      gloss: '意见或局势转向对立面',
      hook: '方向盘转到对面：controversy 是意见相向，adverse 是局势与你相向',
      words: ['controversy', 'adverse'],
    },
    {
      sense: '转回原向',
      gloss: 're- + vers：把动作、方向或决定转回去',
      hook: '倒车、倒序、推翻裁决，都是 re-(回头) + vers(转)',
      words: ['reverse'],
    },
    {
      sense: '多向转动',
      gloss: 'vers + -atile：在多种角色或用途之间自由转向',
      hook: '瑞士军刀的每种工具都是一次 vers(转) 向新任务',
      words: ['versatile'],
    },
    {
      sense: '来回转向',
      gloss: 'con- + vers：话语在两人之间来回转动',
      hook: '对话像传球，你转给我、我转给你',
      words: ['converse'],
    },
  ],
  memoryHook:
    'vertere「转动」：vers 是方向盘——转而相反是 controversy / adverse，转回去是 reverse，转得开是 versatile，转着说话是 converse。',
  analogies: [
    'controversy 与 adverse 都用“转而朝向对方”：前者是意见相对，后者是环境与你作对；reverse 则把这根转向轴倒回来。',
    'versatile 的“多才多艺”不是泛泛的“什么都会”，而是 vers(转) + -atile(易于)——能在不同任务之间快速转向。',
  ],
};

// ───────────────────────── rupt（rumpere 破裂） ─────────────────────────

const RUPT_WORDS: DraftWord[] = [
  {
    surface: 'corrupt',
    pos: 'v',
    cefr: 'B2',
    gloss: '腐蚀，使道德败坏',
    decomposition: [
      { form: 'cor', lemma: 'com-', type: 'prefix', lang: 'latin', coreImage: '共同·彻底' },
      { form: 'rupt', lemma: 'rumpere（打破）', type: 'root', lang: 'latin', coreImage: '破裂' },
    ],
    morphemeGloss:
      'cor-(= com- 彻底) + rupt(破)：把正直与制度的结构彻底打破 → 腐蚀、使道德败坏',
    mnemonic:
      'cor(彻底) + rupt(破)：一笔贿赂先让一个人的底线破口，再像裂缝一样把整套监督制度腐蚀掉',
    examples: [
      {
        en: 'Investigators say the official tried to corrupt the witnesses before the hearing.',
        zh: '调查人员称，这名官员在听证会前试图腐蚀证人。',
      },
    ],
    collocations: ['corrupt an official', 'corrupt practices', 'corrupt the process'],
    synonyms: ['bribe', 'debase', 'undermine'],
    antonyms: ['uphold', 'reform'],
    cognates: ['interrupt', 'abrupt', 'disrupt', 'rupture'],
    irregularities: [
      'root-teaching-required：corrupt 是 rupt 根 B2 锚点——把“贿赂/腐化”讲成 cor-(彻底) + rupt(破)，学生就能看见道德结构从一道裂缝开始崩塌，后续 disrupt(打断正常结构) 与 interrupt(插入打断) 都能复用“破裂”的画面。',
      '前缀同化：cor- 是 com- 在 r 前的变体，教学时与 complete / connect 的 com- 对照，不另立新前缀。',
    ],
    frequencyRank: 4500,
    difficulty: 1,
  },
  {
    surface: 'interrupt',
    pos: 'v',
    cefr: 'B2',
    gloss: '打断，中断',
    decomposition: [
      { form: 'inter', lemma: 'inter-', type: 'prefix', lang: 'latin', coreImage: '在…之间' },
      { form: 'rupt', lemma: 'rumpere（打破）', type: 'root', lang: 'latin', coreImage: '破裂' },
    ],
    morphemeGloss:
      'inter-(在中间) + rupt(破)：从中间破开连续性 → 打断、中断',
    mnemonic:
      '别人正讲到关键处，你 inter(中间) + rupt(破) 一句：完整的谈话被从中间劈断，就是 interrupt',
    examples: [
      {
        en: 'Please do not interrupt the speaker until the question period begins.',
        zh: '提问环节开始前，请不要打断发言者。',
      },
    ],
    collocations: ['interrupt a conversation', 'interrupt the signal', 'without interruption'],
    synonyms: ['disrupt', 'break in', 'cut short'],
    antonyms: ['continue', 'proceed'],
    cognates: ['corrupt', 'abrupt', 'disrupt', 'rupture'],
    irregularities: [
      'root-teaching-required：interrupt 是 rupt 根最直观的 B2 锚点——inter-(在中间) + rupt(破) 直接对应“从中间打断”这一日常动作，能把抽象的 rupture「破裂」落到说话、信号、流程三个具体场景。',
      '词义层次：interrupt 既可指人际谈话中的“打断”，也可指进程或信号的“中断”，教学时用“连续性被从中间破开”统摄。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'abrupt',
    pos: 'adj',
    cefr: 'B2',
    gloss: '突然的；唐突的',
    decomposition: [
      { form: 'ab', lemma: 'ab-', type: 'prefix', lang: 'latin', coreImage: '离开·脱离' },
      { form: 'rupt', lemma: 'rumpere（打破）', type: 'root', lang: 'latin', coreImage: '破裂' },
    ],
    morphemeGloss:
      'ab-(脱离) + rupt(破)：从原有过程突然断开 → 突然的；用于态度时则显得没有缓冲、唐突的',
    mnemonic:
      '正聊到一半，对方 ab(离场) + rupt(断裂)：剧情像被剪刀剪断，abrupt ending 让人愣在原地',
    examples: [
      {
        en: 'The meeting ended in an abrupt exchange of accusations.',
        zh: '会议在一阵突如其来的相互指责中结束。',
      },
    ],
    collocations: ['an abrupt change', 'an abrupt ending', 'abrupt manner'],
    synonyms: ['sudden', 'unexpected', 'blunt'],
    antonyms: ['gradual', 'smooth'],
    cognates: ['corrupt', 'interrupt', 'disrupt', 'rupture'],
    irregularities: [
      'root-teaching-required：abrupt 是 rupt 根 B2 锚点——ab-(脱离) + rupt(破) 把“突然”解释为过程被硬生生扯断，学生能同时理解 abrupt change（变化突然）与 abrupt manner（态度唐突），避免把两个义项当无关多义词。',
      '形态兼类：abrupt 只作形容词；其副词形式 abruptly 才承担“突然地”，教学时不要与 abrupt 名词混用。',
    ],
    frequencyRank: 8500,
    difficulty: 2,
  },
  {
    surface: 'disrupt',
    pos: 'v',
    cefr: 'C1',
    gloss: '扰乱，使中断',
    decomposition: [
      { form: 'dis', lemma: 'dis-', type: 'prefix', lang: 'latin', coreImage: '分开·否定' },
      { form: 'rupt', lemma: 'rumpere（打破）', type: 'root', lang: 'latin', coreImage: '破裂' },
    ],
    morphemeGloss:
      'dis-(分开) + rupt(破)：把原本连贯的秩序打散、破开 → 扰乱、使中断',
    mnemonic:
      'dis(散开) + rupt(破)：停电让整条生产线的节奏散架，disrupt production 就是把流程敲出裂缝',
    examples: [
      {
        en: 'The strike could disrupt freight routes across the region for several weeks.',
        zh: '罢工可能扰乱整个地区的货运路线数周之久。',
      },
    ],
    collocations: ['disrupt the supply chain', 'socially disruptive', 'disrupt a market'],
    synonyms: ['disturb', 'derail', 'upset'],
    antonyms: ['stabilize', 'support'],
    cognates: ['corrupt', 'interrupt', 'abrupt', 'rupture'],
    frequencyRank: 7500,
    difficulty: 2,
  },
  {
    surface: 'rupture',
    pos: 'n',
    cefr: 'C1',
    gloss: '破裂；决裂',
    decomposition: [
      { form: 'rupt', lemma: 'rumpere（打破）', type: 'root', lang: 'latin', coreImage: '破裂' },
      { form: 'ure', lemma: '-ūra', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'rupt(破) + -ure(行为/结果)：破开这个动作或破开后的裂口 → 破裂；用于关系时即决裂',
    mnemonic:
      'rupture 像高压管上突然鼓出的裂口：rupt(破) + -ure(结果)——物理上是管壁破，关系上是信任破',
    examples: [
      {
        en: 'The diplomat warned that the rupture could take years to repair.',
        zh: '外交官警告称，这次决裂可能需要数年才能修复。',
      },
    ],
    collocations: ['a tendon rupture', 'a diplomatic rupture', 'risk of rupture'],
    synonyms: ['break', 'split', 'breach'],
    antonyms: ['repair', 'reconciliation'],
    cognates: ['corrupt', 'interrupt', 'abrupt', 'disrupt'],
    frequencyRank: 13000,
    difficulty: 2,
  },
];

const RUPT_CLOZE: DraftCloze[] = [
  {
    wordId: 'corrupt',
    sentence:
      'The audit found that a middle manager had tried to ______ several suppliers into filing false invoices.',
  },
  {
    wordId: 'interrupt',
    sentence:
      'The host raised a hand so that no one would ______ the guest while she was answering.',
  },
  {
    wordId: 'abrupt',
    sentence:
      'The decision to close the plant came after an ______ fall in orders from overseas buyers.',
  },
  {
    wordId: 'disrupt',
    sentence:
      'A cyberattack can ______ hospital records and leave staff unable to admit new patients.',
  },
  {
    wordId: 'rupture',
    sentence:
      'After years of quiet tension, the partnership ended in a public ______.',
  },
];

const RUPT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'corrupt',
    translation: '审计发现，一名中层经理试图腐蚀几家供应商，让它们提交虚假发票。',
    explanation:
      'try to 后需要动词，宾语 several suppliers 与 false invoices 指向以不正当手段买通他人；middle manager 的权力关系也支持“腐蚀”。cor-(彻底) + rupt(破)：把正直与制度打破，即腐蚀，故选 corrupt；名词或形容词不能作 try to 的谓语。',
  },
  {
    wordId: 'interrupt',
    translation: '主持人抬手示意，免得有人在嘉宾回答时打断她。',
    explanation:
      'would 后需要动词，宾语 the guest 与 while she was answering 构成“从中间插入话语”的典型场景。inter-(在中间) + rupt(破) 即打断，故选 interrupt；rupture 常作名词，且“决裂”与当面插话的语境不符。',
  },
  {
    wordId: 'abrupt',
    translation: '海外买家订单骤降后，关闭工厂的决定随之而来。',
    explanation:
      '空位修饰名词 fall，an ... fall 表明要形容词描述下降方式；overseas buyers 与 close the plant 说明变化来得快。ab-(脱离) + rupt(破)：过程被硬生生切断，即 abrupt，故选 abrupt；动词 disrupt 不能修饰 fall。',
  },
  {
    wordId: 'disrupt',
    translation: '网络攻击可能扰乱医院记录，使医护人员无法收治新患者。',
    explanation:
      'can 后需要动词，宾语 hospital records 与 leave staff unable to ... 强调对正常流程的破坏性干扰。dis-(分开) + rupt(破) 即打散秩序、使中断，故选 disrupt；名词 rupture 虽可作宾语，却不能直接作 can 后的谓语。',
  },
  {
    wordId: 'rupture',
    translation: '多年暗中紧张之后，这段合作关系以公开决裂告终。',
    explanation:
      'a public 后需要单数名词，partnership 与 years of tension 提示关系破裂；a ... rupture 是正式搭配，既可指物理裂口，也可指关系断裂。rupt(破) + -ure(结果) 构成 rupture，名词性与“决裂”语义唯一。',
  },
];

const RUPT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '打破正常秩序',
      gloss: 'rupt 描述结构、流程或连续性被破开',
      hook: 'inter- 从中间破是打断，dis- 打散是扰乱，ab- 脱离是突然',
      words: ['interrupt', 'disrupt', 'abrupt'],
    },
    {
      sense: '破口与结果',
      gloss: 'rupt + -ure 把“破”变成可观察的裂口或关系决裂',
      hook: '管壁有裂口，关系也有裂口；-ure 把动作凝成名词',
      words: ['rupture'],
    },
    {
      sense: '把正直打破',
      gloss: 'cor-(彻底) + rupt：制度或人的底线出现裂缝',
      hook: '一笔贿赂先破一条底线，再腐蚀整面墙',
      words: ['corrupt'],
    },
  ],
  memoryHook:
    'rumpere「打破」：rupt 是“结构出现裂缝”——话从中间破是 interrupt，秩序被打散是 disrupt，过程脱离原轨是 abrupt，底线被破是 corrupt，裂口本身是 rupture。',
  analogies: [
    'interrupt 与 disrupt 都能译成“中断”，但路径不同：inter-(中间) 是从连续体内部插入，dis-(分开) 是把整体秩序打散。',
    'corrupt 与 rupture 都可理解为“破”：rupture 是看得见的裂口，corrupt 是制度与道德从裂缝开始被腐蚀。',
  ],
};

// ───────────────────────── form（fōrma 形状） ─────────────────────────

const FORM_WORDS: DraftWord[] = [
  {
    surface: 'formal',
    pos: 'adj',
    cefr: 'B2',
    gloss: '正式的；形式上的',
    decomposition: [
      { form: 'form', lemma: 'fōrma（形状）', type: 'root', lang: 'latin', coreImage: '形状' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '属于…的' },
    ],
    morphemeGloss:
      'form(形状) + -al(…的)：符合规定形状或外在样式的 → 正式的；只重外形而不重内容时即形式上的',
    mnemonic:
      '婚礼请柬上的 form(样式) + al(符合…的)：字距、称呼、纸张都合规矩，formal 就是一种“把外形摆对”的态度',
    examples: [
      {
        en: 'The committee sent a formal letter requesting access to the unpublished archive.',
        zh: '委员会发出正式信函，要求查阅未公开档案。',
      },
    ],
    collocations: ['a formal invitation', 'formal education', 'formal complaint'],
    synonyms: ['official', 'ceremonial'],
    antonyms: ['informal', 'casual'],
    cognates: ['formation', 'formula', 'formulate', 'conform'],
    irregularities: [
      'root-teaching-required：formal 是 form 根 B2 锚点——把“正式”讲成符合某种 form(样式)，“形式上的”则提醒学生 form 根也能指向“只看外形”，这组对照可直接接入 formation(成形) 与 formula(既定形式)。',
      '一词两向：formal 可指遵守礼仪的“正式的”，也可指忽略内容的“形式上的”；本台账取前者为主、后者为补充，不拆成两个无关词。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
  {
    surface: 'formation',
    pos: 'n',
    cefr: 'B2',
    gloss: '形成；编队',
    decomposition: [
      { form: 'form', lemma: 'fōrma（形状）', type: 'root', lang: 'latin', coreImage: '形状' },
      { form: 'ation', lemma: '-ātiō', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'form(形状) + -ation(行为/结果)：使某物获得形状的过程或结果 → 形成；用于队伍时即编队',
    mnemonic:
      'formation 就像拼图完成的那一刻：form(形) + ation(变成结果)——散落的碎片终于有了整体的形状',
    examples: [
      {
        en: 'The company celebrated the formation of its first overseas research unit.',
        zh: '公司庆祝了第一个海外研究部门的成立。',
      },
    ],
    collocations: ['rock formation', 'the formation of a habit', 'military formation'],
    synonyms: ['development', 'creation', 'assembly'],
    antonyms: ['dissolution', 'disbandment'],
    cognates: ['formal', 'formula', 'formulate', 'conform'],
    irregularities: [
      'root-teaching-required：formation 是 form 根 B2 锚点——-ation 把“形状”转成“形成这个过程或结果”，学生由此能理解 rock formation（岩层形成）与 military formation（编队）是同一“成形”意象的不同应用。',
      '搭配分流：formation 既可抽象表示“形成、成立”，也可具体表示“编队、队形”；教学时以“获得某种形状”统摄，不把二者当同音异义。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'formula',
    pos: 'n',
    cefr: 'B2',
    gloss: '公式；配方',
    decomposition: [
      { form: 'form', lemma: 'fōrma（形状）', type: 'root', lang: 'latin', coreImage: '形状' },
      { form: 'ula', lemma: '-ula', type: 'suffix', lang: 'latin', coreImage: '小…·形式' },
    ],
    morphemeGloss:
      'form(形状) + -ula(小的形式)：把复杂内容压进一个小而固定的形式 → 公式；按固定形式调配即配方',
    mnemonic:
      '实验室黑板上的 formula：form(形状) + ula(小格子)——把一大堆关系装进一个方框，F = ma 就是“装好的形状”',
    examples: [
      {
        en: 'The chemist wrote the formula on the board before preparing the compound.',
        zh: '化学家在制备化合物前把化学式写在黑板上。',
      },
    ],
    collocations: ['mathematical formula', 'winning formula', 'chemical formula'],
    synonyms: ['equation', 'recipe', 'model'],
    cognates: ['formal', 'formation', 'formulate', 'conform'],
    irregularities: [
      'root-teaching-required：formula 是 form 根 B2 锚点——form(形状) + -ula(小形式) 把“公式”讲成“固定的小框架”，学生可由此迁移到 winning formula（制胜配方）与 chemical formula（化学式），看到抽象公式与实际配方共享“固定形式”。',
      '词义层次：formula 既可指科学公式，也可指解决问题的方法或配方；本台账取最常见的“公式；配方”，不强行限定单一专业领域。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'formulate',
    pos: 'v',
    cefr: 'C1',
    gloss: '制定；系统阐述',
    decomposition: [
      { form: 'form', lemma: 'fōrma（形状）', type: 'root', lang: 'latin', coreImage: '形状' },
      { form: 'ulate', lemma: '-ulāre', type: 'suffix', lang: 'latin', coreImage: '使成为…动词' },
    ],
    morphemeGloss:
      'form(形状) + -ulate(使成为…)：把零散想法做成清楚的形式 → 制定、系统阐述',
    mnemonic:
      'formulate 像把一团橡皮泥捏成型：form(形) + ulate(使它成为)——先有模糊念头，再捏出政策、计划或句子',
    examples: [
      {
        en: 'The panel spent two days trying to formulate a clear response to the crisis.',
        zh: '专家组花了两天时间，试图制定出对危机的明确回应。',
      },
    ],
    collocations: ['formulate a policy', 'formulate a strategy', 'carefully formulated'],
    synonyms: ['draft', 'devise', 'express'],
    antonyms: ['improvise'],
    cognates: ['formal', 'formation', 'formula', 'conform'],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'conform',
    pos: 'v',
    cefr: 'C1',
    gloss: '遵守；符合',
    decomposition: [
      { form: 'con', lemma: 'con-', type: 'prefix', lang: 'latin', coreImage: '与…一起' },
      { form: 'form', lemma: 'fōrma（形状）', type: 'root', lang: 'latin', coreImage: '形状' },
    ],
    morphemeGloss:
      'con-(与…一起) + form(形状)：使自己的形状与既定标准保持一致 → 遵守、符合',
    mnemonic:
      'con(跟上) + form(形状)：把拼图按原图摆齐——conform to the rules 就是让自己的样子贴合规矩',
    examples: [
      {
        en: 'All new laboratories must conform to the revised safety standards.',
        zh: '所有新实验室都必须符合修订后的安全标准。',
      },
    ],
    collocations: ['conform to the rules', 'conform with regulations', 'conform to expectations'],
    synonyms: ['comply', 'adhere', 'match'],
    antonyms: ['defy', 'deviate'],
    cognates: ['formal', 'formation', 'formula', 'formulate'],
    frequencyRank: 9500,
    difficulty: 2,
  },
];

const FORM_CLOZE: DraftCloze[] = [
  {
    wordId: 'formal',
    sentence:
      'The scholarship requires a ______ application with two references and a detailed budget.',
  },
  {
    wordId: 'formation',
    sentence:
      'Geologists dated the cliff to the ______ of coral reefs in the ancient sea.',
  },
  {
    wordId: 'formula',
    sentence:
      'Before calculating the dose, the nurse checked the chemical ______ on the label.',
  },
  {
    wordId: 'formulate',
    sentence:
      'The new director needs time to ______ a response before speaking to the press.',
  },
  {
    wordId: 'conform',
    sentence:
      'Any design that does not ______ with the accessibility code will be sent back for revision.',
  },
];

const FORM_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'formal',
    translation: '这项奖学金需要一份正式申请，附两封推荐信和详细预算。',
    explanation:
      '空位修饰 application，a ... application 表明要形容词；two references 与 detailed budget 展示申请的规范格式，要求“按正式样式”提交。form(形状) + -al(…的) 即符合规定形式，故选 formal；名词 formation 或动词 conform 不能直接修饰 application。',
  },
  {
    wordId: 'formation',
    translation: '地质学家把这段悬崖的年代定为古代海洋中珊瑚礁的形成时期。',
    explanation:
      '空位位于 the 与 of 之间，需要表示过程或结果的名词；dated the cliff 与 ancient sea 指向地质事件的“形成”。form(形状) + -ation(行为/结果) 即 formation，与 of coral reefs 构成自然搭配；形容词 formal 不能填入该名词槽位。',
  },
  {
    wordId: 'formula',
    translation: '计算剂量前，护士核对了标签上的化学式。',
    explanation:
      '空位由 the 与 on the label 限定，必须是可核对的书面名词；nurse、dose、chemical 共同指向药瓶标签上的化学式。form(形状) + -ula(小形式) 即把内容装进固定形式，故选 formula；动词 formulate 不能跟在 the 之后。',
  },
  {
    wordId: 'formulate',
    translation: '新任主管需要时间制定回应，然后才向媒体发言。',
    explanation:
      'needs time to 后需要动词，宾语 a response 与 before speaking to the press 表明要先把想法整理成清楚的表达。form(形状) + -ulate(使成为…) 即系统阐述、制定，故选 formulate；名词 formula 无法填入不定式谓语位置。',
  },
  {
    wordId: 'conform',
    translation: '任何不符合无障碍规范的设计都会被退回修改。',
    explanation:
      'does not 后需要动词，with the accessibility code 明确搭配对象是“标准或规范”，sent back for revision 又提示合规性检查。con-(与…一起) + form(形状) 即让设计形状贴合规则，故选 conform；名词或形容词不能作助动词后的谓语。',
  },
];

const FORM_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '获得形状',
      gloss: 'form + -ation：从无定形到有形状的过程或结果',
      hook: '散落的拼图终于拼成整体，就是 formation',
      words: ['formation'],
    },
    {
      sense: '固定形式',
      gloss: 'form + -ula：把复杂内容压进一个小而稳定的框架',
      hook: '公式与配方都是“按固定形状装好”的内容',
      words: ['formula'],
    },
    {
      sense: '摆出正式形状',
      gloss: 'form + -al：符合外在样式或礼仪要求',
      hook: '请柬把字距、称呼、纸张都摆对，就是 formal',
      words: ['formal'],
    },
    {
      sense: '做成形状',
      gloss: 'form + -ulate：把模糊内容整理成清楚形式',
      hook: '捏橡皮泥：从一团想法捏出政策或句子',
      words: ['formulate'],
    },
    {
      sense: '贴合既有形状',
      gloss: 'con- + form：让自己的形状与标准一致',
      hook: '拼图按原图摆齐，conform to the rules',
      words: ['conform'],
    },
  ],
  memoryHook:
    'fōrma「形状」：form 是模具——成形是 formation，小框架是 formula，摆对样式是 formal，把想法捏成型是 formulate，贴合标准是 conform。',
  analogies: [
    'formula 与 formulate 共享“固定形式”：formula 是已经装好的框，formulate 是把内容装进框里的动作。',
    'conform 与 formal 的核心都是 form(形状)：conform 是主动贴合标准，formal 是结果呈现出符合规范的外形。',
  ],
};

// ───────────────────────── press（premere 按压） ─────────────────────────

const PRESS_WORDS: DraftWord[] = [
  {
    surface: 'express',
    pos: 'v',
    cefr: 'B2',
    gloss: '表达；快速送出',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外' },
      { form: 'press', lemma: 'premere（压）', type: 'root', lang: 'latin', coreImage: '按压' },
    ],
    morphemeGloss:
      'ex-(向外) + press(压)：把内在内容压出去 → 表达；把物件压进快速通道送出 → 快速递送',
    mnemonic:
      'ex(向外) + press(压)：像从管子里把颜料压出来，words 终于被 express 出口；快递标签上的 express 则是把包裹压进快线',
    examples: [
      {
        en: 'She found it hard to express how much the scholarship had changed her plans.',
        zh: '她很难表达这笔奖学金对她的计划改变有多大。',
      },
    ],
    collocations: ['express an opinion', 'express gratitude', 'express delivery'],
    synonyms: ['convey', 'state', 'articulate'],
    antonyms: ['suppress', 'conceal'],
    cognates: ['impression', 'impressive', 'suppress', 'oppress'],
    irregularities: [
      'root-teaching-required：express 是 press 根 B2 锚点——ex-(向外) + press(压) 把“表达”讲成“把想法从心里压出去”，学生由此可对照 suppress(向下压住) 与 oppress(压在人身上)，并理解 express delivery 是“把包裹压进快线”。',
      '兼类与多义：express 作动词是“表达、送出”，作形容词常见于 express train / express delivery；本台账按动词条起草，仍用“向外压”的同一意象。',
    ],
    frequencyRank: 1500,
    difficulty: 1,
  },
  {
    surface: 'impression',
    pos: 'n',
    cefr: 'B2',
    gloss: '印象；感想',
    decomposition: [
      { form: 'im', lemma: 'in-', type: 'prefix', lang: 'latin', coreImage: '向内·在上' },
      { form: 'press', lemma: 'premere（压）', type: 'root', lang: 'latin', coreImage: '按压' },
      { form: 'ion', lemma: '-iō', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'im-(在…上) + press(压) + -ion(结果)：被压在心里的痕迹 → 印象；也可指压印出的印记',
    mnemonic:
      'im(压进) + press(压) + ion(结果)：别人的话像印章一样 im-press 在你心里，留下 impression',
    examples: [
      {
        en: 'The interview left her with the impression that the team valued careful thinking.',
        zh: '那次面试让她留下一个印象：团队看重审慎思考。',
      },
    ],
    collocations: ['make a good impression', 'first impression', 'under the impression that'],
    synonyms: ['effect', 'perception', 'feeling'],
    cognates: ['express', 'impressive', 'suppress', 'oppress'],
    irregularities: [
      'root-teaching-required：impression 是 press 根 B2 锚点——im-(压在…上) + press(压) 把抽象“印象”还原为“被压出的痕迹”，后续 impressive(留下强压痕的) 与 express(把内容压出去) 都能围绕“压痕”形成对比。',
      '前缀同化：im- 是 in- 在 p 前的变体，教学时与 impossible / import 的 im- 对照，不另立新前缀。',
    ],
    frequencyRank: 2500,
    difficulty: 1,
  },
  {
    surface: 'impressive',
    pos: 'adj',
    cefr: 'B2',
    gloss: '令人印象深刻的',
    decomposition: [
      { form: 'im', lemma: 'in-', type: 'prefix', lang: 'latin', coreImage: '向内·在上' },
      { form: 'press', lemma: 'premere（压）', type: 'root', lang: 'latin', coreImage: '按压' },
      { form: 'ive', lemma: '-īvus', type: 'suffix', lang: 'latin', coreImage: '有…性质的' },
    ],
    morphemeGloss:
      'im-(压进) + press(压) + -ive(有…性质的)：能把强烈痕迹压进观察者心里的 → 令人印象深刻的',
    mnemonic:
      'im(压进) + press(压) + ive(…的)：那场表演像重拳压在胸口，散场后仍 impressive 地留着回声',
    examples: [
      {
        en: 'The young pianist gave an impressive performance despite the broken stage light.',
        zh: '尽管舞台灯坏了，这位年轻钢琴家仍奉献了令人印象深刻的演出。',
      },
    ],
    collocations: ['an impressive achievement', 'impressive speed', 'equally impressive'],
    synonyms: ['striking', 'remarkable', 'memorable'],
    antonyms: ['unimpressive', 'forgettable'],
    cognates: ['express', 'impression', 'suppress', 'oppress'],
    irregularities: [
      'root-teaching-required：impressive 是 press 根 B2 锚点——im-(压进) + press(压) + -ive(…的) 把“令人印象深刻”讲成“能在心里压出痕迹”，学生可与 impression(压痕) 直接配对，避免把 -ive 只当成泛泛的形容词后缀。',
      '前缀同化：impressive 的 im- 与 impression 同为 in- 在 p 前的变体，教学时与 impression 并列，不拆成两个前缀。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
  {
    surface: 'suppress',
    pos: 'v',
    cefr: 'C1',
    gloss: '压制；抑制',
    decomposition: [
      { form: 'sup', lemma: 'sub-', type: 'prefix', lang: 'latin', coreImage: '在下·向下' },
      { form: 'press', lemma: 'premere（压）', type: 'root', lang: 'latin', coreImage: '按压' },
    ],
    morphemeGloss:
      'sup-(= sub- 向下) + press(压)：向下压住，不让其上升或显露 → 压制、抑制',
    mnemonic:
      'sup(压到下面) + press(压)：像把锅盖死死按住，蒸汽 suppress 不住也得压住——情绪、谣言、起义都从下面压',
    examples: [
      {
        en: 'The government tried to suppress the report before it reached the newspapers.',
        zh: '政府试图在报告送达报社前将其压下。',
      },
    ],
    collocations: ['suppress a rebellion', 'suppress a cough', 'suppressed emotions'],
    synonyms: ['quell', 'restrain', 'stifle'],
    antonyms: ['encourage', 'express'],
    cognates: ['express', 'impression', 'impressive', 'oppress'],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'oppress',
    pos: 'v',
    cefr: 'C1',
    gloss: '压迫；使烦恼',
    decomposition: [
      { form: 'op', lemma: 'ob-', type: 'prefix', lang: 'latin', coreImage: '对着·压向' },
      { form: 'press', lemma: 'premere（压）', type: 'root', lang: 'latin', coreImage: '按压' },
    ],
    morphemeGloss:
      'op-(= ob- 朝向) + press(压)：把重量持续压在人或群体身上 → 压迫；心理上则为使烦恼',
    mnemonic:
      'op(压向) + press(压)：不只是一下按住，而是把权力、贫穷或沉默长期压在人身上；胸口发闷的 oppression 也是这种压迫感',
    examples: [
      {
        en: 'The novel traces how a family resisted the systems that sought to oppress them.',
        zh: '这部小说讲述了一家人如何抵抗那些试图压迫他们的制度。',
      },
    ],
    collocations: ['oppress a minority', 'politically oppressed', 'feel oppressed by debt'],
    synonyms: ['dominate', 'tyrannize', 'burden'],
    antonyms: ['liberate', 'empower'],
    cognates: ['express', 'impression', 'impressive', 'suppress'],
    frequencyRank: 11000,
    difficulty: 2,
  },
];

const PRESS_CLOZE: DraftCloze[] = [
  {
    wordId: 'express',
    sentence:
      'The workshop gave the children a safe way to ______ their worries through drawing.',
  },
  {
    wordId: 'impression',
    sentence:
      'Her ______ was that the interview had gone badly, but the email two days later proved otherwise.',
  },
  {
    wordId: 'impressive',
    sentence:
      'The volunteers achieved an ______ reduction in food waste during their first month.',
  },
  {
    wordId: 'suppress',
    sentence:
      'Doctors advised him not to ______ the urge to cough while the infection was clearing.',
  },
  {
    wordId: 'oppress',
    sentence:
      'The documentary showed how tariffs could ______ small farms that already operate on thin margins.',
  },
];

const PRESS_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'express',
    translation: '工作坊给孩子们一种安全的方式，通过画画表达他们的担忧。',
    explanation:
      'gave the children a safe way to 后需要动词，宾语 their worries 与 through drawing 表明要把内在情绪向外说出来或画出来。ex-(向外) + press(压) 正是把内容压出去，故选 express；名词 impression 或形容词 impressive 不能作不定式谓语。',
  },
  {
    wordId: 'impression',
    translation: '她的印象是面试进行得很糟，但两天后的邮件证明并非如此。',
    explanation:
      '空位位于 Her 与 was 之间，需要抽象名词，后接 that 从句说明“印象”的具体内容；gone badly 与 proved otherwise 形成印象与事实的对照。im-(压进) + press(压) + -ion(结果) 即心里留下的压痕，故选 impression。',
  },
  {
    wordId: 'impressive',
    translation: '志愿者在第一个月就实现了食物浪费的显著减少。',
    explanation:
      '空位修饰 reduction，an ... reduction 表明要形容词；first month 与 volunteers 强调成果超乎预期。im-(压进) + press(压) + -ive(有…性质的) 即能压出强烈痕迹，故选 impressive；名词 impression 不能直接修饰 reduction。',
  },
  {
    wordId: 'suppress',
    translation: '医生建议他在感染消退期间不要抑制咳嗽的冲动。',
    explanation:
      'not to 后需要动词，宾语 the urge to cough 与 infection was clearing 表明要“把冲动向下压住”。sup-(= sub- 向下) + press(压) 即压制、抑制，故选 suppress；oppress 更常指对人或群体的持续压迫，与身体症状语境不匹配。',
  },
  {
    wordId: 'oppress',
    translation: '这部纪录片展示了关税如何压迫本已利润微薄的小农场。',
    explanation:
      'could 后需要动词，宾语 small farms 与 thin margins 描述持续的经济压力，showed how 又要求说明制度性作用。op-(压向) + press(压) 即把重量压在人身上，故选 oppress；suppress 多指“把某事压下”，不能自然搭配 small farms 作受压对象。',
  },
];

const PRESS_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '压向外',
      gloss: 'ex- + press：把内容从内部压出去',
      hook: '像从管子里挤颜料：想法终于找到出口',
      words: ['express'],
    },
    {
      sense: '压在心里',
      gloss: 'im- + press：在观察者心里留下压痕',
      hook: '印象是印章压出的痕迹，impressive 是压痕足够深',
      words: ['impression', 'impressive'],
    },
    {
      sense: '向下压住',
      gloss: 'sup-(= sub-) + press：不让事物上升或显露',
      hook: '把锅盖按死，情绪、谣言、咳嗽都从下面压住',
      words: ['suppress'],
    },
    {
      sense: '持续压向人',
      gloss: 'op-(= ob-) + press：把重量长期施加在群体或个人身上',
      hook: '权力、贫穷或债务像重物压在肩上',
      words: ['oppress'],
    },
  ],
  memoryHook:
    'premere「按压」：press 是手掌与方向——向外压是 express，压进心里是 impression / impressive，向下压是 suppress，压在人身上是 oppress。',
  analogies: [
    'express 与 suppress 是同一根 press 的相反方向：ex-(向外) 让内容出来，sup-(向下) 让内容被压住；antonym 对照比孤立背词更稳。',
    'impression 与 impressive 都把“印象”看成压痕：impression 是压出的结果，impressive 是压痕足够深、让人难以忽略。',
  ],
};

// ───────────────────────────── 组装配与导出 ─────────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'mit-thread',
    words: MIT_THREAD_WORDS,
    cloze: MIT_THREAD_CLOZE,
    clozeNotes: MIT_THREAD_CLOZE_NOTES,
    rootMemory: MIT_THREAD_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 台账；只收希腊 μίτος 丝线义，拒收 mittere 送义词',
    },
  },
  {
    rootId: 'vers',
    words: VERS_WORDS,
    cloze: VERS_CLOZE,
    clozeNotes: VERS_CLOZE_NOTES,
    rootMemory: VERS_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'rupt',
    words: RUPT_WORDS,
    cloze: RUPT_CLOZE,
    clozeNotes: RUPT_CLOZE_NOTES,
    rootMemory: RUPT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'form',
    words: FORM_WORDS,
    cloze: FORM_CLOZE,
    clozeNotes: FORM_CLOZE_NOTES,
    rootMemory: FORM_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'press',
    words: PRESS_WORDS,
    cloze: PRESS_CLOZE,
    clozeNotes: PRESS_CLOZE_NOTES,
    rootMemory: PRESS_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-08',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-1 组起草：mit-thread/vers/rupt/form/press',
};
