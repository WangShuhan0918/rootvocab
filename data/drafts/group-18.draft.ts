import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-3 组草稿 group-18：
 * simil（similis 相似·相像）· oneir（ὄνειρος 梦境·幻象）· psych（ψυχή 心魂·精神）·
 * vol（voluntas / volo 意志·心愿）· vol-fly（volo / volāre 飞翔·滑翔）。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * 硬边界：vol=意志·心愿（volition/volitional/benevolent/malevolent/voluntary，voluntas/volo）；vol-fly=飞翔·滑翔（volatile/volitation/volant/volplane/volatility，volāre）——volatile/volatility 讲“飞走→挥发·易变”，volition/volitional 讲“意愿”，二者同形异源，cognates 与 rootMemory 严格分家；oneir 全根为梦境家族（oneiric/oneiromancy/oneironaut/oneirism/oneirocritic）。
 *
 * cognate 合法池 = 已落盘 220 词（scripts ALL_WORDS）∪ 本组 25 词；越池即 error。
 * simil 另用已落盘 facsimile / verisimilar / verisimilitude；oneir、psych、vol、
 * vol-fly 的同根兄弟尚未落盘，只在本组 5 词内互引。
 */

// ─────────────────────────── simil（similis 相似·相像） ───────────────────────────

const SIMIL_COGNATES = [
  'assimilate',
  'simile',
  'similitude',
  'dissimilate',
  'similarity',
  'facsimile',
  'verisimilar',
  'verisimilitude',
];

const SIMIL_WORDS: DraftWord[] = [
  {
    surface: 'assimilate',
    pos: 'v',
    cefr: 'C1',
    gloss: '同化；吸收（外来文化、信息）',
    decomposition: [
      { form: 'as', lemma: 'ad', type: 'prefix', lang: 'latin', coreImage: '朝向·使成为' },
      {
        form: 'simil',
        lemma: 'similis（相似、相像）',
        type: 'root',
        lang: 'latin',
        coreImage: '相似·相像',
      },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
    ],
    morphemeGloss:
      'as-(= ad- 朝向、使) + simil(相似) + -ate(动词)：使某物变得与另一物相似 → 同化；把外来成分吸收进本体并变得相像 → 吸收（文化、信息）',
    mnemonic:
      '转学生第一天还穿着旧校服站在走廊尽头，一周后他已经用班上的口头禅讲笑话、吃同样的午饭——全班没表决就把他“变像”了，那个过程就是 assimilate',
    examples: [
      {
        en: 'New arrivals are invited to a weekly lunch so they can assimilate the team’s unwritten habits.',
        zh: '新成员受邀参加每周午餐，以便吸收团队不成文的习惯。',
      },
    ],
    collocations: [
      'assimilate into the culture',
      'assimilate new information',
      'quickly assimilate the rules',
    ],
    synonyms: ['absorb', 'incorporate', 'acclimatize'],
    antonyms: ['dissimilate'],
    cognates: SIMIL_COGNATES.filter((s) => s !== 'assimilate'),
    frequencyRank: 14000,
    difficulty: 2,
  },
  {
    surface: 'simile',
    pos: 'n',
    cefr: 'C1',
    gloss: '明喻（用 like 或 as 明说“像”的修辞格）',
    decomposition: [
      {
        form: 'simil',
        lemma: 'similis（相似、相像）',
        type: 'root',
        lang: 'latin',
        coreImage: '相似·相像',
      },
      { form: 'e', lemma: '-e（拉丁中性名词尾）', type: 'suffix', lang: 'latin', coreImage: '名词拼写尾' },
    ],
    morphemeGloss:
      'simil(相似) + -e(中性名词尾)：把两样东西并排放着、明说出来“像” → 明喻，即用 like 或 as 把本体与喻体明明白白比在一起的修辞格',
    mnemonic:
      '作文课上老师用红笔把句子里的 like 和 as 一个个圈出来，说“凡是被圈中的，都是把两样东西并排说像的 simile”',
    examples: [
      {
        en: 'Her essay opens with a simile comparing the city’s traffic to a slow-moving river.',
        zh: '她的文章以一个明喻开篇，把城市交通比作缓缓流动的河流。',
      },
    ],
    collocations: ['use a simile', 'a simile with like or as', 'an extended simile'],
    synonyms: ['analogy', 'comparison', 'metaphorical likeness'],
    cognates: SIMIL_COGNATES.filter((s) => s !== 'simile'),
    irregularities: [
      '修辞格辨析：simile 是“明喻”，必须出现 like / as 之类的明比词；不出现明比词的直接比作是 metaphor（暗喻），二者同属比较修辞但标记不同。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'similitude',
    pos: 'n',
    cefr: 'C2',
    gloss: '相似，相像；酷似的外表',
    decomposition: [
      {
        form: 'simil',
        lemma: 'similis（相似、相像）',
        type: 'root',
        lang: 'latin',
        coreImage: '相似·相像',
      },
      { form: 'itude', lemma: '-itūdō', type: 'suffix', lang: 'latin', coreImage: '性质·状态名词' },
    ],
    morphemeGloss:
      'simil(相似) + -itude(性质/状态)：处于相似这一状态 → 相似、相像；指外表上几乎分不出真假的酷似',
    mnemonic:
      '收藏家把原件和高仿并排摆上架，连衣褶的走向、指尖的弧度都分不出先后——那种“几乎分不出谁是真的”的状态，就是 similitude',
    examples: [
      {
        en: 'The waxwork’s similitude to the singer fooled even the front-row audience.',
        zh: '那尊蜡像与歌手的相似，连前排观众都被骗过了。',
      },
    ],
    collocations: ['bear a similitude to', 'an uncanny similitude', 'preserved in similitude'],
    synonyms: ['likeness', 'resemblance', 'similarity'],
    cognates: SIMIL_COGNATES.filter((s) => s !== 'similitude'),
    irregularities: [
      '与 similarity 分层：similitude(C2) 是正式、文学语体，偏重“外表酷似、真假难辨”；similarity(B2) 是日常语体，偏重“可逐项对比的相似点”。二者中文都可译“相似”，但语域与侧重点不同。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
  {
    surface: 'dissimilate',
    pos: 'v',
    cefr: 'C2',
    gloss: '使变得不同；相异，分化',
    decomposition: [
      { form: 'dis', lemma: 'dis-', type: 'prefix', lang: 'latin', coreImage: '否定·相反' },
      {
        form: 'simil',
        lemma: 'similis（相似、相像）',
        type: 'root',
        lang: 'latin',
        coreImage: '相似·相像',
      },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
    ],
    morphemeGloss:
      'dis-(否定、相反) + simil(相似) + -ate(动词)：使…不再相似 → 使相异、分化；不及物用法指两者各自发展而相异',
    mnemonic:
      '同一家店的两家分店，一家死守老菜单，另一家照着商圈年轻人换了整套菜式，三个月后两家 dissimilate 得像互不相识',
    examples: [
      {
        en: 'As the two branches of the company grew, their payment systems began to dissimilate.',
        zh: '随着公司两个分部的发展，它们的支付系统开始相异。',
      },
    ],
    collocations: ['begin to dissimilate', 'dissimilate from one another', 'dialects dissimilate over time'],
    synonyms: ['differentiate', 'diverge', 'grow unlike'],
    antonyms: ['assimilate'],
    cognates: SIMIL_COGNATES.filter((s) => s !== 'dissimilate'),
    irregularities: [
      '易混词：dissimilate(使相异、分化) 与 dissimulate(掩饰、假装) 拼写仅差一个字母，词源也不同——dissimilate 回指 similis(相似) 的否定，dissimulate 回指 simulāre(模仿、伪装)；教学以“变不像 vs 装得像”分开。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'similarity',
    pos: 'n',
    cefr: 'B2',
    gloss: '相似性，类似点',
    decomposition: [
      {
        form: 'simil',
        lemma: 'similis（相似、相像）',
        type: 'root',
        lang: 'latin',
        coreImage: '相似·相像',
      },
      { form: 'ar', lemma: '-āris', type: 'suffix', lang: 'latin', coreImage: '形容词化（属于…的）' },
      { form: 'ity', lemma: '-itās', type: 'suffix', lang: 'latin', coreImage: '性质·状态名词' },
    ],
    morphemeGloss:
      'simil(相似) + -ar(形容词“…的”) + -ity(性质/状态)：相似这一性质 → 相似性；可逐项列出的类似点',
    mnemonic:
      '采购员把新样品和旧样品并排放在灯下，颜色、手感、气味逐项打勾，那张打满勾的对比表记录的就是 similarity',
    examples: [
      {
        en: 'The police noted a striking similarity between the two break-ins and linked the cases.',
        zh: '警方注意到两起入室盗窃惊人地相似，遂将两案并案侦查。',
      },
    ],
    collocations: ['bear a similarity to', 'a striking similarity between', 'a notable similarity in'],
    synonyms: ['likeness', 'resemblance', 'correspondence'],
    antonyms: ['difference', 'dissimilarity'],
    cognates: SIMIL_COGNATES.filter((s) => s !== 'similarity'),
    irregularities: [
      'root-teaching-required：similarity 是 simil 根 B2 高频锚点——simil(相似) + -ar + -ity 把“相似性”还原成“相似这一性质”，学生由此先立 simil = 相似，再进 assimilate(使变相似) / simile(并排说像) / similitude(相似状态) 就有共同抓手。',
      '词性分层：similarity 是名词“相似性”，similar 是形容词“相似的”，词根抓手相同；学生常把 a similarity between 与 similar between 混用，需按名词搭配 between、形容词搭配 to 分开练。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
];

const SIMIL_CLOZE: DraftCloze[] = [
  {
    wordId: 'assimilate',
    sentence:
      'It took the newcomer several months to ______ into the rhythm of the night shift.',
  },
  {
    wordId: 'simile',
    sentence: 'The teacher underlined the word like and said it was the mark of a ______.',
  },
  {
    wordId: 'similitude',
    sentence:
      'The marble statue preserves the saint’s ______ with striking fidelity.',
  },
  {
    wordId: 'dissimilate',
    sentence:
      'Over decades the two dialects began to ______, until speakers could no longer follow one another.',
  },
  {
    wordId: 'similarity',
    sentence: 'The twins share a startling ______ in the way they laugh.',
  },
];

const SIMIL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'assimilate',
    translation: '这位新人花了好几个月才融入夜班的节奏。',
    explanation:
      'took ... several months to 后需要动词，into the rhythm of the night shift 指“进入某种既有节奏”，new comer 与 night shift 构成外来者适应团队的场景。as-(= ad- 朝向、使) + simil(相似) + -ate(动词) 即“使自己与团队变得相像”，故选 assimilate；simile / similitude / similarity 都是名词，不能填入 to 之后，dissimilate 的“变得不同”与 into the rhythm 的融入方向相反。',
  },
  {
    wordId: 'simile',
    translation: '老师圈出 like 这个词，说它正是一个明喻的标志。',
    explanation:
      '空位由 a 限定，后接句号，需要单数名词；underlined the word like 直接给出修辞格的判定线索——出现 like 才成立的比较就是明喻。simil(相似) + -e 即“把两样东西并排明说像”，故选 simile；similitude 指外表相似的状态，不是修辞格，assimilate / dissimilate 是动词，不能与 a 连用。',
  },
  {
    wordId: 'similitude',
    translation: '这座大理石雕像以惊人的精确保留了圣徒的相似形象。',
    explanation:
      '空位由 the saint’s 限定，后接 with striking fidelity，需要表示“外表相似”的名词，fidelity(精确、逼真) 只与“看起来像”搭配。simil(相似) + -itude(状态) 指“几乎分不出真假的酷似”，故选 similitude；similarity 虽同义，但与 the saint’s ... with striking fidelity 不构成自然搭配，assimilate / dissimilate 是动词。',
  },
  {
    wordId: 'dissimilate',
    translation: '几十年过去，两种方言开始相异，直到彼此再也听不懂。',
    explanation:
      'began to 后需要动词，until speakers could no longer follow one another 说明结果是互相听不懂，over decades 与 the two dialects 指两者随时间各自变化。dis-(否定) + simil(相似) + -ate 即“不再相似、分化”，故选 dissimilate；assimilate 的“变相像”与 no longer follow 的结果矛盾，名词 simile / similitude / similarity 不能作 to 的宾语。',
  },
  {
    wordId: 'similarity',
    translation: '这对双胞胎笑起来的方式有着惊人的相似。',
    explanation:
      'share a startling 后需要名词作宾语，in the way they laugh 限定比较的方面，twins 提示比较对象是两个人。simil(相似) + -ar + -ity 即“相似这一性质”，share a striking similarity 是固定搭配，故选 similarity；similitude 偏文学语体且侧重真假难辨的外表，不与 twins ... in the way 搭配，动词 assimilate / dissimilate 不能填入名词位置。',
  },
];

const SIMIL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '使变得相似',
      gloss: 'as-(= ad- 朝向、使) + simil + -ate：把外来者拉进“像”的一边',
      hook: '转学生一周内学会班上的口头禅与午饭习惯',
      words: ['assimilate'],
    },
    {
      sense: '并排明说“像”',
      gloss: 'simil + -e：把两样东西放在一起、明比词标出像',
      hook: '作文课上被红笔圈出的 like 和 as',
      words: ['simile'],
    },
    {
      sense: '相似的状态',
      gloss: 'simil + -itude：处于几乎分不出真假的相似中',
      hook: '原件与高仿并排，连衣褶走向都一样',
      words: ['similitude'],
    },
    {
      sense: '不再相似',
      gloss: 'dis-(否定) + simil + -ate：把“像”拆开',
      hook: '同一家店的两个分店三个月后像互不相识',
      words: ['dissimilate'],
    },
    {
      sense: '相似这一性质',
      gloss: 'simil + -ar + -ity：可逐项对比的相似性质',
      hook: '新旧样品并排打满勾的对比表',
      words: ['similarity'],
    },
  ],
  memoryHook:
    'similis「相似、相像」：simil 是“像”——使别人变像是 assimilate，并排明说是 simile，相似的状态是 similitude，反向拆成不像 dissimilate，可对比的相似性质是 similarity；已落盘的 facsimile(摹本·传真) 与 verisimilar(逼真的) 回指同一“像”。',
  analogies: [
    'assimilate 与 dissimilate 是 simil 的正反两向：as-(使) 把人拉进“像”的一边，dis-(否定) 把两者推向“不像”；同一家店的两个分店，一个学样，一个改道。',
    'simile 与 similitude 都来自 similis，但一个是要圈出 like 才成立的明喻，一个是连衣褶都分不出的外表相似；比喻靠说出来，相似可以只是看起来像。',
  ],
};

// ─────────────────────────── oneir（ὄνειρος 梦境·幻象） ───────────────────────────
// 硬边界：oneir 全根为梦境家族，五词只讲“梦”，无同形异源分叉。

const ONEIR_COGNATES = ['oneiric', 'oneiromancy', 'oneironaut', 'oneirism', 'oneirocritic'];

const ONEIR_WORDS: DraftWord[] = [
  {
    surface: 'oneiric',
    pos: 'adj',
    cefr: 'C2',
    gloss: '梦的，与梦有关的；梦幻般的',
    decomposition: [
      {
        form: 'oneir',
        lemma: 'ὄνειρος（梦）',
        type: 'root',
        lang: 'greek',
        coreImage: '梦境·幻象',
      },
      { form: 'ic', lemma: '-ικός', type: 'suffix', lang: 'greek', coreImage: '…的（形容词）' },
    ],
    morphemeGloss:
      'oneir(梦) + -ic(…的)：属于梦的 → 梦的；像在梦中一般扭曲、朦胧 → 梦幻般的',
    mnemonic:
      '美工给布景师的便签上只画了一扇会变形的门和一团雾，要求整条走廊拍出“像梦里那样”的质感——那张便签要的就是 oneiric 效果',
    examples: [
      {
        en: 'The director shaped the sequence into a oneiric montage of hallways that never quite end.',
        zh: '导演把这一段剪成一段梦幻般的蒙太奇，走廊仿佛永远走不到头。',
      },
    ],
    collocations: ['oneiric imagery', 'an oneiric quality', 'oneiric sequences'],
    synonyms: ['dreamlike', 'dreamy', 'visionary'],
    antonyms: ['realistic', 'mundane'],
    cognates: ONEIR_COGNATES.filter((s) => s !== 'oneiric'),
    irregularities: [
      '一词两向：oneiric 既可指“与梦直接相关的”(oneiric content 梦的内容)，也可指“梦幻般质感的”(oneiric imagery 梦幻影像)；两个义项共用“梦”这一抓手。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
  {
    surface: 'oneiromancy',
    pos: 'n',
    cefr: 'C2',
    gloss: '占梦术，解梦预言',
    decomposition: [
      {
        form: 'oneir',
        lemma: 'ὄνειρος（梦）',
        type: 'root',
        lang: 'greek',
        coreImage: '梦境·幻象',
      },
      { form: 'o', lemma: 'o-（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'mancy', lemma: '-μαντεία（占卜）', type: 'suffix', lang: 'greek', coreImage: '占卜·预言' },
    ],
    morphemeGloss:
      'oneir(梦) + -o-(连接) + -mancy(占卜)：靠梦境占卜吉凶 → 占梦术，解梦预言',
    mnemonic:
      '巴比伦祭司天不亮就把睡梦人的描述刻上泥板，“梦见洪水 = 战事”逐条对照，那套按梦预言吉凶的泥板手册就是 oneiromancy',
    examples: [
      {
        en: 'The temple’s oneiromancy manual listed sixty dreams and the harvest each one foretold.',
        zh: '寺庙的占梦手册列出了六十种梦，以及每种梦预示的收成。',
      },
    ],
    collocations: ['practise oneiromancy', 'records of oneiromancy', 'oneiromancy in the ancient world'],
    synonyms: ['divination by dreams', 'dream prophecy'],
    cognates: ONEIR_COGNATES.filter((s) => s !== 'oneiromancy'),
    irregularities: [
      '构词旁支：-mancy 是希腊语“占卜”后缀，oneir + mancy 即“占梦”；现代英语中该后缀只见于少数专名与术语，教学以“梦 + 占卜 = 占梦术”一次记牢。',
    ],
    frequencyRank: 65000,
    difficulty: 3,
  },
  {
    surface: 'oneironaut',
    pos: 'n',
    cefr: 'C2',
    gloss: '梦航者；有意识探索梦境的人',
    decomposition: [
      {
        form: 'oneir',
        lemma: 'ὄνειρος（梦）',
        type: 'root',
        lang: 'greek',
        coreImage: '梦境·幻象',
      },
      { form: 'o', lemma: 'o-（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'naut', lemma: '-ναύτης（航行者）', type: 'suffix', lang: 'greek', coreImage: '航海者·旅行者' },
    ],
    morphemeGloss:
      'oneir(梦) + -o-(连接) + -naut(航行者)：把梦当作可以航行的疆域的人 → 梦航者，有意识探索梦境的人',
    mnemonic:
      '他把清醒梦训练当成夜航训练：每晚睡前定好“航向”，醒来第一件事是写下到过的地方——自称 oneironaut 的人就是把梦当航线的夜航员',
    examples: [
      {
        en: 'The oneironaut recorded each flight in a notebook before the images faded at dawn.',
        zh: '这位梦航者赶在黎明图像消散前，把每次航行记在笔记本上。',
      },
    ],
    collocations: ['a lucid oneironaut', 'the oneironaut’s journal', 'train as a oneironaut'],
    synonyms: ['dream traveller', 'lucid dreamer', 'night voyager'],
    cognates: ONEIR_COGNATES.filter((s) => s !== 'oneironaut'),
    frequencyRank: 90000,
    difficulty: 3,
  },
  {
    surface: 'oneirism',
    pos: 'n',
    cefr: 'C2',
    gloss: '梦样状态；醒着的梦样错觉',
    decomposition: [
      {
        form: 'oneir',
        lemma: 'ὄνειρος（梦）',
        type: 'root',
        lang: 'greek',
        coreImage: '梦境·幻象',
      },
      { form: 'ism', lemma: '-ισμός（状态·现象）', type: 'suffix', lang: 'greek', coreImage: '状态·现象' },
    ],
    morphemeGloss:
      'oneir(梦) + -ism(状态/现象)：呈现梦一般的意识状态 → 梦样状态；人醒着却像在梦里的错觉现象',
    mnemonic:
      '高烧的人睁着眼，却把输液架看成教堂尖顶，对空气点头——护士在记录本上写下“醒着的梦样错觉”，那就是 oneirism',
    examples: [
      {
        en: 'Nurses charted the patient’s oneirism as he spoke to figures visible only to him.',
        zh: '护士记录下患者的梦样状态——他正对着只有他能看见的人影说话。',
      },
    ],
    collocations: ['acute oneirism', 'nocturnal oneirism', 'episodes of oneirism'],
    synonyms: ['dream state', 'oneiric state', 'dreamlike delirium'],
    cognates: ONEIR_COGNATES.filter((s) => s !== 'oneirism'),
    frequencyRank: 95000,
    difficulty: 3,
  },
  {
    surface: 'oneirocritic',
    pos: 'n',
    cefr: 'C2',
    gloss: '解梦人；解梦书',
    decomposition: [
      {
        form: 'oneir',
        lemma: 'ὄνειρος（梦）',
        type: 'root',
        lang: 'greek',
        coreImage: '梦境·幻象',
      },
      { form: 'o', lemma: 'o-（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'critic', lemma: '-κριτικός（判断的）', type: 'suffix', lang: 'greek', coreImage: '判断·阐释' },
    ],
    morphemeGloss:
      'oneir(梦) + -o-(连接) + -critic(判断、阐释)：判断并阐释梦境含义的人或书 → 解梦人；解梦书',
    mnemonic:
      '遗产纠纷里双方各请一位顾问，把死者临终那句话当“梦话”逐字分析，那位专靠判读梦境吃饭的人就是 oneirocritic',
    examples: [
      {
        en: 'The emperor’s oneirocritic spent each morning reducing last night’s dreams to written omens.',
        zh: '皇帝的解梦人每天上午把昨夜的梦整理成书面预兆。',
      },
    ],
    collocations: ['a court oneirocritic', 'the oneirocritic’s handbook', 'consult the oneirocritic'],
    synonyms: ['dream interpreter', 'dream analyst', 'onirocritic'],
    cognates: ONEIR_COGNATES.filter((s) => s !== 'oneirocritic'),
    irregularities: [
      '一词两义：oneirocritic 既可指“解梦的人”，也可指“解梦的书”（如古希腊 Artemidorus 的《解梦》传统）；教学以“判断梦意”统摄人与书两个义项。',
    ],
    frequencyRank: 85000,
    difficulty: 3,
  },
];

const ONEIR_CLOZE: DraftCloze[] = [
  {
    wordId: 'oneiric',
    sentence:
      'The film’s ______ imagery blurs the line between the hero’s bedroom and a sinking city.',
  },
  {
    wordId: 'oneiromancy',
    sentence:
      'Village elders still practise ______, interpreting a dream of water as a sign of plenty.',
  },
  {
    wordId: 'oneironaut',
    sentence:
      'She calls herself a ______ and keeps a journal of the places she visits while lucid.',
  },
  {
    wordId: 'oneirism',
    sentence:
      'The attending physician described the patient’s rambling as ______ rather than true sleep.',
  },
  {
    wordId: 'oneirocritic',
    sentence:
      'The emperor kept a personal ______ at court to explain the dreams he recorded each morning.',
  },
];

const ONEIR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'oneiric',
    translation: '影片的梦幻影像模糊了主人公卧室与一座下沉城市之间的界线。',
    explanation:
      '空位位于 the film’s 与 imagery 之间，需要形容词修饰 imagery；blurs the line between ... and ... 说明画面在两重现实之间游移，具有梦的质感。oneir(梦) + -ic(…的) 即“梦一般的”，故选 oneiric；其余四词都是名词，不能放在 imagery 前作定语。',
  },
  {
    wordId: 'oneiromancy',
    translation: '村中长者仍行占梦术，把梦见水解读为丰饶之兆。',
    explanation:
      'practise 后需要表示“术、实践”的名词，interpreting a dream ... as a sign 说明这是按梦占卜吉凶的活动。oneir(梦) + -mancy(占卜) 即“占梦术”，故选 oneiromancy；oneirocritic 是“解梦人”，practise 后不能接人，oneironaut 是梦中航行者，oneirism 是状态，均不指占卜之术。',
  },
  {
    wordId: 'oneironaut',
    translation: '她自称梦航者，并把清醒时到过的地方记在日记里。',
    explanation:
      'calls herself a 后需要表示人的名词，keeps a journal of the places she visits while lucid 说明她把梦境当作可探访的疆域来记录。oneir(梦) + -naut(航行者) 即“梦中航行的人”，故选 oneironaut；oneirocritic 虽也是人，但职责是“阐释”而非“探访”，oneiromancy 是术、oneirism 是状态，不能跟在 herself a 之后。',
  },
  {
    wordId: 'oneirism',
    translation: '主治医生把患者的胡言描述为梦样状态，而非真正的睡眠。',
    explanation:
      'described the patient’s rambling as 后需要名词作宾语补足语，rather than true sleep 把“醒着却像在梦里”与睡眠对立起来。oneir(梦) + -ism(状态) 即“梦样状态”，故选 oneirism；oneirocritic 与 oneironaut 是人，oneiromancy 是占卜之术，都不能描述患者的意识状态。',
  },
  {
    wordId: 'oneirocritic',
    translation: '皇帝在宫中养了一位私人解梦人，为他解释每天早晨记下的梦。',
    explanation:
      'kept a personal 后需要表示人的名词，at court 与 to explain the dreams he recorded 说明此人专职判读梦境含义。oneir(梦) + -critic(判断、阐释) 即“解梦人”，故选 oneirocritic；oneironaut 的职责是探访梦境而非解释，oneiromancy 是占梦之术，oneirism 是状态，均不能作 kept 的宾语。',
  },
];

const ONEIR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '梦的质感',
      gloss: 'oneir + -ic：像在梦中一般朦胧、扭曲',
      hook: '便签上一扇会变形的门和一团雾',
      words: ['oneiric'],
    },
    {
      sense: '靠梦占卜',
      gloss: 'oneir + -mancy：把梦当作吉凶之兆来占卜',
      hook: '祭司把“梦见洪水 = 战事”刻上泥板',
      words: ['oneiromancy'],
    },
    {
      sense: '在梦里航行',
      gloss: 'oneir + -naut：把梦当成可探访的疆域',
      hook: '每晚定航向，醒来写下到过的地方',
      words: ['oneironaut'],
    },
    {
      sense: '醒着的梦样状态',
      gloss: 'oneir + -ism：意识呈现梦一般的错觉',
      hook: '高烧的人对着空气点头说话',
      words: ['oneirism'],
    },
    {
      sense: '判断梦意',
      gloss: 'oneir + -critic：阐释梦境含义的人或书',
      hook: '专靠把梦话判成预兆吃饭的顾问',
      words: ['oneirocritic'],
    },
  ],
  memoryHook:
    'ὄνειρος「梦」：oneir 是整片梦境家族——给梦质感的 oneiric，按梦占卜的 oneiromancy，把梦当航线的 oneironaut，醒着的梦样错觉 oneirism，专判梦意的 oneirocritic；全根五词同属一个梦境家族，无同形异源分叉。',
  analogies: [
    'oneir 与本组 psych 各管夜里的一半：oneir 管梦的内容(梦境·幻象)，psych 管做梦的心灵本身(心魂·精神)——oneiromancy 占的是梦，psychosis 病的是心。',
    'oneirism 与已落盘的 lucid 正好在梦的两端：lucid 是透亮清醒，oneirism 是醒着却像披着梦；一个拨雾，一个披雾。',
  ],
};

// ─────────────────────────── psych（ψυχή 心魂·精神） ───────────────────────────

const PSYCH_COGNATES = ['psyche', 'psychosis', 'psychopathy', 'psychedelic', 'panpsychism'];

const PSYCH_WORDS: DraftWord[] = [
  {
    surface: 'psyche',
    pos: 'n',
    cefr: 'C1',
    gloss: '心灵，精神；灵魂',
    decomposition: [
      {
        form: 'psych',
        lemma: 'ψυχή（心魂、灵魂）',
        type: 'root',
        lang: 'greek',
        coreImage: '心魂·精神',
      },
      { form: 'e', lemma: '-η（名词尾）', type: 'suffix', lang: 'greek', coreImage: '名词拼写尾' },
    ],
    morphemeGloss:
      'psych(心魂) + -e(名词尾)：人心中那只“蝴蝶”、脱离躯壳仍存在的内在生命 → 心灵，精神；灵魂',
    mnemonic:
      '咨询室墙上挂着一只蝴蝶标本——希腊语 ψυχή 本义就是蝴蝶，古人把飞出躯壳的蝶当成心灵；来访者盯着那只蝶，才慢慢讲出心事',
    examples: [
      {
        en: 'The novel treats the shipwreck as a test of the captain’s psyche, not his seamanship.',
        zh: '这部小说把海难当作对船长心灵而非航海技术的考验。',
      },
    ],
    collocations: ['the human psyche', 'the collective psyche', 'a damaged psyche'],
    synonyms: ['mind', 'spirit', 'inner self'],
    cognates: PSYCH_COGNATES.filter((s) => s !== 'psyche'),
    irregularities: [
      '本义注记：psyche 的希腊语原义是“蝴蝶”，引申为“呼吸、生命、灵魂”；心理学 psychology 与本词共用 ψυχή，教学以“蝴蝶 = 会飞的心”作意象桥。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'psychosis',
    pos: 'n',
    cefr: 'C1',
    gloss: '精神病（状态），精神失常',
    decomposition: [
      {
        form: 'psych',
        lemma: 'ψυχή（心魂、灵魂）',
        type: 'root',
        lang: 'greek',
        coreImage: '心魂·精神',
      },
      { form: 'osis', lemma: '-ωσις（异常状态）', type: 'suffix', lang: 'greek', coreImage: '病态·异常过程' },
    ],
    morphemeGloss:
      'psych(心魂) + -osis(异常状态)：心魂进入异常、失常的过程 → 精神病（状态），精神失常',
    mnemonic:
      '急诊室里病人坚信候诊椅在监视他，医生在病历上写下“急性”一栏的病名——那条像体温计红线一样标出“精神出了异常状态”的，是 psychosis',
    examples: [
      {
        en: 'Untreated, the psychosis worsened until he could no longer distinguish the ward from home.',
        zh: '精神病未获治疗便加重，直到他再也分不清病房与家。',
      },
    ],
    collocations: ['suffer from psychosis', 'first-episode psychosis', 'drug-induced psychosis'],
    synonyms: ['mental breakdown', 'derangement', 'psychotic disorder'],
    cognates: PSYCH_COGNATES.filter((s) => s !== 'psychosis'),
    irregularities: [
      '术语分层：psychosis 指丧失现实检验能力的精神病性状态（幻觉、妄想）；neurosis 等神经症性问题现实感仍在。-osis 是“异常过程”后缀，与已落盘词同族，教学以“-osis = 出了问题的过程”记。',
    ],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'psychopathy',
    pos: 'n',
    cefr: 'C2',
    gloss: '精神病态；反社会人格障碍',
    decomposition: [
      {
        form: 'psych',
        lemma: 'ψυχή（心魂、灵魂）',
        type: 'root',
        lang: 'greek',
        coreImage: '心魂·精神',
      },
      { form: 'o', lemma: 'o-（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'pathy', lemma: '-πάθεια（感受·疾病）', type: 'suffix', lang: 'greek', coreImage: '疾病·感受' },
    ],
    morphemeGloss:
      'psych(心魂) + -o-(连接) + -pathy(疾病、感受)：心魂上的疾病 → 精神病态；人格层面的冷酷无共情，即反社会人格障碍',
    mnemonic:
      '证人席上被告复述受害者的伤情，语气像在念购物清单，毫无停顿与愧色——评估单上那行“冷酷、无共情”的标签，就是 psychopathy',
    examples: [
      {
        en: 'The assessment scored his psychopathy on callousness, deceit and total indifference to harm.',
        zh: '评估从冷酷、欺骗和对伤害的全然漠视三方面给他的精神病态打分。',
      },
    ],
    collocations: ['diagnose psychopathy', 'traits of psychopathy', 'score on psychopathy'],
    synonyms: ['sociopathy', 'callous unemotionality', 'antisocial personality disorder'],
    cognates: PSYCH_COGNATES.filter((s) => s !== 'psychopathy'),
    irregularities: [
      '与 psychosis 分层：psychopathy 是人格层面的“冷酷、无共情、操纵”，患者通常现实感完好；psychosis 是现实检验能力的丧失（幻觉、妄想）。前者关乎“愿不愿意共情”，后者关乎“能不能分辨真假”。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'psychedelic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '致幻的，引起幻觉的；迷幻的',
    decomposition: [
      {
        form: 'psych',
        lemma: 'ψυχή（心魂、灵魂）',
        type: 'root',
        lang: 'greek',
        coreImage: '心魂·精神',
      },
      { form: 'edelic', lemma: '-delic（显现的）', type: 'suffix', lang: 'greek', coreImage: '使之显现·现形' },
    ],
    morphemeGloss:
      'psych(心魂) + -delic(使之显现)：让心中的图景显出来的 → 致幻的，引起幻觉的；视觉上迷幻绚烂的',
    mnemonic:
      '乐队海报上的字母像软糖一样融化流淌，红黄蓝互相渗开，看久了连节拍都像有了颜色——美工要的正是那种让脑子里的图景显出来的 psychedelic 视觉',
    examples: [
      {
        en: 'The 1960s poster’s psychedelic lettering seemed to pulse in time with the bass line.',
        zh: '那张60年代海报上的迷幻字体仿佛随着贝斯线一起搏动。',
      },
    ],
    collocations: ['a psychedelic experience', 'psychedelic rock', 'psychedelic art'],
    synonyms: ['hallucinogenic', 'mind-altering', 'visionary'],
    cognates: PSYCH_COGNATES.filter((s) => s !== 'psychedelic'),
    irregularities: [
      '造词注记：psychedelic 是 1957 年新造词，取 psychē(心魂) + dēleia(显现)，字面“让心魂显现出来”；与“蝶”意象同源的 psyche 一样，都把精神当成可被看见的内容。',
    ],
    frequencyRank: 8000,
    difficulty: 2,
  },
  {
    surface: 'panpsychism',
    pos: 'n',
    cefr: 'C2',
    gloss: '泛心论（认为意识普遍存在于万物）',
    decomposition: [
      { form: 'pan', lemma: 'πᾶν（全部）', type: 'prefix', lang: 'greek', coreImage: '全部·一切' },
      {
        form: 'psych',
        lemma: 'ψυχή（心魂、灵魂）',
        type: 'root',
        lang: 'greek',
        coreImage: '心魂·精神',
      },
      { form: 'ism', lemma: '-ισμός（主义）', type: 'suffix', lang: 'greek', coreImage: '学说·主义' },
    ],
    morphemeGloss:
      'pan-(全部) + psych(心魂) + -ism(主义)：心魂属于一切 → 认为意识或心灵普遍存在于万物的学说，即泛心论',
    mnemonic:
      '哲学课上教授把一块石头、一株苔藓和一块芯片摆上讲台，问“如果连它们都有微弱的心灵呢？”——给万物发“心灵门票”的主张叫 panpsychism',
    examples: [
      {
        en: 'Panpsychism asks how an electron’s faint inner life might add up to our own consciousness.',
        zh: '泛心论追问：电子微弱的内在生命，如何能累积成我们自己的意识。',
      },
    ],
    collocations: ['defend panpsychism', 'arguments for panpsychism', 'contemporary panpsychism'],
    synonyms: ['panexperientialism', 'the mind-everywhere doctrine'],
    cognates: PSYCH_COGNATES.filter((s) => s !== 'panpsychism'),
    irregularities: [
      '学说辨析：panpsychism 不是“万物有灵论”的民间版本，而是当代心灵哲学中的严肃立场——它主张心灵属性是物质的基本属性，再由简单形式组合出人类意识。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
];

const PSYCH_CLOZE: DraftCloze[] = [
  {
    wordId: 'psyche',
    sentence:
      'The therapist asked her to describe how the accident had changed her ______.',
  },
  {
    wordId: 'psychosis',
    sentence:
      'After three sleepless nights he was admitted to the ward with acute ______.',
  },
  {
    wordId: 'psychopathy',
    sentence:
      'The profiler argued that the defendant’s calm under questioning pointed to ______.',
  },
  {
    wordId: 'psychedelic',
    sentence:
      'The gallery’s new wing is a ______ journey through colour, sound and mirrored rooms.',
  },
  {
    wordId: 'panpsychism',
    sentence:
      'Her essay defends ______ by arguing that even the simplest cells register faint awareness.',
  },
];

const PSYCH_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'psyche',
    translation: '治疗师请她描述那场事故如何改变了她的心灵。',
    explanation:
      'changed her 后需要名词作宾语，how the accident had changed ... 指事故造成的内在改变，therapist 与 describe 把语境限定为心理层面。psych(心魂) + -e 即“心灵、精神”，故选 psyche；psychosis 是疾病状态，不能说“事故改变了他的病”，panpsychism 是学说、psychedelic 是形容词，均不作宾语。',
  },
  {
    wordId: 'psychosis',
    translation: '三夜未眠后，他因急性精神病被收治入院。',
    explanation:
      'with acute 后需要名词，admitted to the ward 与 three sleepless nights 构成急性发作入院的场景。psych(心魂) + -osis(异常状态) 即“精神失常状态”，acute psychosis 是固定搭配，故选 psychosis；psychopathy 是人格层面的长期特质，不与 acute 和入院场景搭配，psyche 是正常心灵而非病态。',
  },
  {
    wordId: 'psychopathy',
    translation: '犯罪侧写师认为，被告在讯问中的镇定指向精神病态。',
    explanation:
      'pointed to 后需要名词，the defendant’s calm under questioning 说明此人面对压力毫无情绪波动，profiler 指向人格评估。psych(心魂) + -pathy(疾病、感受) 即“心魂上的疾病”，冷酷无共情正是 psychopathy 的核心，故选 it；psychosis 表现为失序与现实感丧失，与 calm 相反，psyche 是中性“心灵”，psychedelic 是形容词。',
  },
  {
    wordId: 'psychedelic',
    translation: '美术馆的新翼是一段穿越色彩、声音与镜屋的迷幻之旅。',
    explanation:
      '空位位于 a 与 journey 之间，需要形容词作定语；colour, sound and mirrored rooms 说明体验强烈、感官被放大。psych(心魂) + -delic(使之显现) 即“让心中图景显现的”，故选 psychedelic；psyche / psychosis / psychopathy / panpsychism 都是名词，不能修饰 journey。',
  },
  {
    wordId: 'panpsychism',
    translation: '她的论文为泛心论辩护，理由是最简单的细胞也登记着微弱的觉知。',
    explanation:
      'defends 后需要名词作宾语，even the simplest cells register faint awareness 给出“连最简单的细胞都有心灵”的论据。pan-(全部) + psych(心魂) + -ism(主义) 即“心魂属于万物”，故选 panpsychism；psyche 是个体心灵，psychosis 与 psychopathy 是病理，均不能作 defends 的宾语，psychedelic 是形容词。',
  },
];

const PSYCH_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '心灵本体',
      gloss: 'psych + -e：人心中那只“蝴蝶”，即内在生命',
      hook: '咨询室墙上那只蝴蝶标本',
      words: ['psyche'],
    },
    {
      sense: '心魂的异常状态',
      gloss: 'psych + -osis：精神失常的过程',
      hook: '病人坚信候诊椅在监视他',
      words: ['psychosis'],
    },
    {
      sense: '心魂上的疾病',
      gloss: 'psych + -pathy：人格层面的冷酷无共情',
      hook: '证人席上复述伤情像念购物清单',
      words: ['psychopathy'],
    },
    {
      sense: '让心魂显现',
      gloss: 'psych + -delic：把心中的图景放出来',
      hook: '海报上融化流淌、像有颜色的节拍',
      words: ['psychedelic'],
    },
    {
      sense: '心魂属于万物',
      gloss: 'pan- + psych + -ism：给万物发心灵门票',
      hook: '讲台上的石头、苔藓和芯片',
      words: ['panpsychism'],
    },
  ],
  memoryHook:
    'ψυχή「心魂、灵魂」（本义蝴蝶）：psych 是心魂——本体 psyche，异常状态 psychosis，人格病态 psychopathy，让心魂显形的 psychedelic，把心魂发给万物的 panpsychism。',
  analogies: [
    'psych 与 oneir 都住在夜里：psych 问“谁在做梦”，oneir 问“梦是什么”——psyche 是梦的主人，oneiric 是梦的样子。',
    'psychedelic 与已落盘的 phantom 一个在内一个在外：phantom 是别人看见的幻影，psychedelic 是自己脑子里显现的图景。',
  ],
};

// ─────────────────────────── vol（voluntas / volo 意志·心愿） ───────────────────────────
// 硬边界：本根只收“意愿”义（voluntas / volo），不引 vol-fly 的飞翔义词；
// volatile / volatility 的 vol 来自 volāre，与本根同形异源，严格分家。

const VOL_COGNATES = ['volition', 'volitional', 'benevolent', 'malevolent', 'voluntary'];

const VOL_WORDS: DraftWord[] = [
  {
    surface: 'volition',
    pos: 'n',
    cefr: 'C1',
    gloss: '意志，意愿；自觉的决断',
    decomposition: [
      {
        form: 'vol',
        lemma: 'voluntas / volo（意愿、愿意）',
        type: 'root',
        lang: 'latin',
        coreImage: '意志·心愿',
      },
      { form: 'ition', lemma: '-itiō（行为·状态）', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'vol(愿意、意愿) + -ition(行为/状态名词)：内心愿意并作出选择这一状态 → 意志，意愿；自觉的决断',
    mnemonic:
      '早起跑步最难的不是跑，是闹钟响后那三秒：脚已经落地，大脑还在“再睡会儿”和“起来”之间拉锯，最后把你推坐起来的那一下，就是 volition',
    examples: [
      {
        en: 'The surgeon watched the patient’s fingers twitch, the first sign that volition had returned.',
        zh: '外科医生看着病人手指抽动——这是意志恢复的第一个迹象。',
      },
    ],
    collocations: ['an act of volition', 'free volition', 'against his volition'],
    synonyms: ['will', 'deliberate choice', 'voluntary decision'],
    cognates: VOL_COGNATES.filter((s) => s !== 'volition'),
    irregularities: [
      '与 vol-fly 分家：volition 的 vol 来自 voluntas「意愿」，与本组 volatile / volplane / volitation 的 vol(volāre 飞) 同形异源；学生看到 vol- 开头不能默认是“飞”。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'volitional',
    pos: 'adj',
    cefr: 'C1',
    gloss: '出于意志的；有意的，自愿的',
    decomposition: [
      {
        form: 'vol',
        lemma: 'voluntas / volo（意愿、愿意）',
        type: 'root',
        lang: 'latin',
        coreImage: '意志·心愿',
      },
      { form: 'ition', lemma: '-itiō（行为·状态）', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '…的（形容词）' },
    ],
    morphemeGloss:
      'vol(愿意) + -ition(意志) + -al(…的)：由意志发动的 → 出于意志的；有意的，与反射、强迫相对',
    mnemonic:
      '驾校教练让学员把刹车练成肌肉记忆，但每次变道前仍要在心里说一句“我决定”——那个由决定驱动、而非反射触发的动作，就是 volitional 的',
    examples: [
      {
        en: 'Feeding himself was still difficult, but each spoonful was a volitional act, not a reflex.',
        zh: '自己吃饭依然困难，但每一勺都是意志驱动的动作，而非反射。',
      },
    ],
    collocations: ['a volitional act', 'volitional control', 'volitional effort'],
    synonyms: ['deliberate', 'intentional', 'willful'],
    cognates: VOL_COGNATES.filter((s) => s !== 'volitional'),
    irregularities: [
      '构词注记：volitional = volition + -al，由名词 volition 直接加形容词后缀而来；教学先把 volition(意志) 讲透，volitional 只是“意志的”形容词形式。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'benevolent',
    pos: 'adj',
    cefr: 'B2',
    gloss: '仁慈的，乐善好施的',
    decomposition: [
      { form: 'bene', lemma: 'bene（好、善）', type: 'prefix', lang: 'latin', coreImage: '好·善' },
      {
        form: 'vol',
        lemma: 'voluntas / volo（意愿、愿意）',
        type: 'root',
        lang: 'latin',
        coreImage: '意志·心愿',
      },
      { form: 'ent', lemma: '-entem（…的）', type: 'suffix', lang: 'latin', coreImage: '形容词化' },
    ],
    morphemeGloss:
      'bene-(好、善) + vol(愿意) + -ent(…的)：怀着善意去愿的 → 仁慈的，乐善好施的',
    mnemonic:
      '杂货店老板不仅免了义卖摊位费，还把没卖完的面包全塞给清洁工——街坊说他“愿人好”愿到掏钱，那股善意就是 benevolent',
    examples: [
      {
        en: 'The benevolent shopkeeper kept the village’s only bread oven running through the winter.',
        zh: '这位仁慈的店主让村里唯一的面包炉整个冬天都没停火。',
      },
    ],
    collocations: ['a benevolent smile', 'benevolent intent', 'benevolent towards strangers'],
    synonyms: ['kind', 'charitable', 'well-meaning'],
    antonyms: ['malevolent'],
    cognates: VOL_COGNATES.filter((s) => s !== 'benevolent'),
    irregularities: [
      'root-teaching-required：benevolent 是 voluntas 意志根 B2 锚点——bene-(好、善) + vol(愿意) + -ent(…的) 把“仁慈”还原成“愿人好”，学生由此先立 vol = 愿意，再进 volition(意志) / voluntary(自愿) 与反义 malevolent(愿人坏) 就有共同抓手；必须与本组 vol-fly 的“飞”义分开。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'malevolent',
    pos: 'adj',
    cefr: 'C1',
    gloss: '恶毒的，怀有恶意的',
    decomposition: [
      { form: 'male', lemma: 'male（坏、恶）', type: 'prefix', lang: 'latin', coreImage: '坏·恶' },
      {
        form: 'vol',
        lemma: 'voluntas / volo（意愿、愿意）',
        type: 'root',
        lang: 'latin',
        coreImage: '意志·心愿',
      },
      { form: 'ent', lemma: '-entem（…的）', type: 'suffix', lang: 'latin', coreImage: '形容词化' },
    ],
    morphemeGloss:
      'male-(坏、恶) + vol(愿意) + -ent(…的)：愿人坏的 → 恶毒的，怀有恶意的',
    mnemonic:
      '同事把你加班做的方案署上自己的名，还在评语里写“原作者思路混乱”——那种愿你栽跟头的眼神，就是 malevolent',
    examples: [
      {
        en: 'The review was malevolent, dwelling on one typo while ignoring a year of solid work.',
        zh: '那篇评论居心不良，揪着一处拼写错误不放，却无视了一整年的扎实工作。',
      },
    ],
    collocations: ['a malevolent look', 'malevolent intent', 'malevolent gossip'],
    synonyms: ['spiteful', 'malicious', 'wicked'],
    antonyms: ['benevolent'],
    cognates: VOL_COGNATES.filter((s) => s !== 'malevolent'),
    irregularities: [
      '前缀对照：male-(坏) 与 bene-(好) 是一对反向前缀，vol(愿) 只提供“愿”这一动作；malevolent(愿人坏) 与 benevolent(愿人好) 共用词根，善恶全由前缀决定。',
    ],
    frequencyRank: 14000,
    difficulty: 2,
  },
  {
    surface: 'voluntary',
    pos: 'adj',
    cefr: 'B2',
    gloss: '自愿的；无偿的',
    decomposition: [
      {
        form: 'vol',
        lemma: 'voluntas / volo（意愿、愿意）',
        type: 'root',
        lang: 'latin',
        coreImage: '意志·心愿',
      },
      { form: 'untary', lemma: '-ārius（属于…的）', type: 'suffix', lang: 'latin', coreImage: '属于…的形容词' },
    ],
    morphemeGloss:
      'vol(愿意、意愿) + -untary(属于…的)：属于本人意愿的 → 自愿的；不取报酬、凭自己愿意做的 → 无偿的',
    mnemonic:
      '图书馆周末招整理旧书的帮手，报名表最后一栏“是否领取补贴”大家都勾了否——不要钱、只凭自己愿意来的人，做的是 voluntary 服务',
    examples: [
      {
        en: 'The archive’s volunteers give their Saturday mornings on a purely voluntary basis.',
        zh: '档案馆的志愿者完全出于自愿，把周六上午奉献出来。',
      },
    ],
    collocations: ['the voluntary sector', 'voluntary work', 'voluntary participation'],
    synonyms: ['elective', 'unpaid', 'discretionary'],
    antonyms: ['compulsory', 'mandatory'],
    cognates: VOL_COGNATES.filter((s) => s !== 'voluntary'),
    irregularities: [
      'root-teaching-required：voluntary 是 voluntas 意志根 B2 锚点——vol(意愿) + -untary(属于…的) 把“自愿”还原成“属于本人意愿”，学生由此把日常词 voluntary 挂到 vol = 愿意上，再进 volition(意志) / benevolent(愿人好) 就有共同抓手；与本组 vol-fly 的 volatile(易挥发的) 同形异源，不可混教。',
      '一词两向：voluntary 既可指“出于本人意愿的”(voluntary participation 自愿参与)，也可指“不取报酬的、义务的”(voluntary work 义务工作)；两个义项都从“凭自己愿意”引申。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
];

const VOL_CLOZE: DraftCloze[] = [
  {
    wordId: 'volition',
    sentence:
      'With each small decision to get out of bed, she felt her ______ returning.',
  },
  {
    wordId: 'volitional',
    sentence:
      'The therapist recorded which reaches for the cup were ______ and which were reflexes.',
  },
  {
    wordId: 'benevolent',
    sentence:
      'The ______ landlord cut the rent for the family whose father had lost his job.',
  },
  {
    wordId: 'malevolent',
    sentence:
      'Critics called the editorial ______, arguing that it delighted in the minister’s disgrace.',
  },
  {
    wordId: 'voluntary',
    sentence:
      'Staff were told that the Saturday clean-up was ______ and that no pay would be offered.',
  },
];

const VOL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'volition',
    translation: '随着每一个起床的小决定，她感到自己的意志正在回来。',
    explanation:
      'felt her 后需要名词作宾语，returning 与 each small decision to get out of bed 说明某种内在力量正在恢复；depression 后的复原语境指向自觉的决断力。vol(意愿) + -ition(行为/状态) 即“意志、意愿”，故选 volition；benevolent / malevolent / volitional / voluntary 都是形容词，不能作 felt her 的宾语。',
  },
  {
    wordId: 'volitional',
    translation: '治疗师记录下哪些伸手拿杯子的动作出于意志、哪些属于反射。',
    explanation:
      'were 后需要形容词，which ... and which ... reflexes 把动作分成“有意”与“反射”两类，therapist 与 cup 提示康复评估。vol(愿意) + -ition(意志) + -al(…的) 即“由意志发动的”，故选 volitional；benevolent(仁慈的) 与 malevolent(恶毒的) 修饰品格，voluntary(自愿的) 指参与与否，都不与 reflexes 构成对照。',
  },
  {
    wordId: 'benevolent',
    translation: '这位仁慈的房东为父亲失业的那家人减了租。',
    explanation:
      '空位位于 The 与 landlord 之间，需要形容词；cut the rent for the family whose father had lost his job 是主动减轻他人负担的善举。bene-(好、善) + vol(愿意) + -ent(…的) 即“愿人好”，故选 benevolent；malevolent(怀恶意的) 与减租善举相反，voluntary 与 volitional 不能描述房东的品格。',
  },
  {
    wordId: 'malevolent',
    translation: '评论者称这篇社论恶毒，因为它以部长的丢脸为乐。',
    explanation:
      'called the editorial 后需要形容词作宾语补足语，it delighted in the minister’s disgrace 说明文章以他人难堪为乐，带有恶意。male-(坏、恶) + vol(愿意) + -ent(…的) 即“愿人坏”，故选 malevolent；benevolent 的善意与 delighted in disgrace 正相反，voluntary / volitional 与“幸灾乐祸”无关。',
  },
  {
    wordId: 'voluntary',
    translation: '员工被告知周六的清扫是自愿参加的，不会支付报酬。',
    explanation:
      'was 后需要形容词，no pay would be offered 直接说明这是无偿、凭本人意愿参加的活动。vol(意愿) + -untary(属于…的) 即“属于本人意愿的”，故选 voluntary；volitional 侧重“有意还是反射”，benevolent / malevolent 侧重善恶品格，都不与 no pay 构成搭配。',
  },
];

const VOL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '意志、意愿',
      gloss: 'vol + -ition：内心愿意并作出选择的状态',
      hook: '闹钟响后把你推坐起来的那一下',
      words: ['volition'],
    },
    {
      sense: '由意志发动',
      gloss: 'vol + -ition + -al：与反射、强迫相对',
      hook: '变道前在心里说的那句“我决定”',
      words: ['volitional'],
    },
    {
      sense: '愿人好',
      gloss: 'bene-(好) + vol + -ent：怀着善意去愿',
      hook: '免摊位费还把面包塞给清洁工的店主',
      words: ['benevolent'],
    },
    {
      sense: '愿人坏',
      gloss: 'male-(坏) + vol + -ent：愿人栽跟头',
      hook: '把你方案署名后还写“思路混乱”的同事',
      words: ['malevolent'],
    },
    {
      sense: '属于本人意愿',
      gloss: 'vol + -untary：凭自己愿意、不取报酬',
      hook: '报名表上勾了“否领取补贴”的志愿者',
      words: ['voluntary'],
    },
  ],
  memoryHook:
    'voluntas / volo「意愿、愿意」：vol 是“愿”——内心愿意并决断 volition，由意志发动 volitional，愿人好 benevolent，愿人坏 malevolent，凭本人意愿、不取报酬 voluntary；本根只讲“愿”，不引 vol-fly 的飞翔义词。',
  analogies: [
    'benevolent 与 malevolent 共用 vol(愿)，善恶由前缀定：bene-(好) 愿人好，male-(坏) 愿人坏。',
    '本根 vol 与本组 vol-fly 同形异源，严格分家：本根只讲“愿”(volition/volitional/benevolent/malevolent/voluntary)，不引 volatile/volplane/volitation；volatile/volatility 的 vol 来自 volāre「飞」，与意愿无关。',
  ],
};

// ─────────────────────── vol-fly（volo / volāre 飞翔·滑翔） ───────────────────────
// 硬边界：volatile / volatility 讲“飞走→挥发·易变”，volitation / volant / volplane
// 讲“飞”，全部回指 volāre；与 vol(意志) 根的 volition / volitional 同形异源，
// cognates 与 rootMemory 只在本根 5 词内互引，绝不引用意志义词。

const VOL_FLY_COGNATES = ['volatile', 'volitation', 'volant', 'volplane', 'volatility'];

const VOL_FLY_WORDS: DraftWord[] = [
  {
    surface: 'volatile',
    pos: 'adj',
    cefr: 'C1',
    gloss: '易挥发的；易变的，反复无常的',
    decomposition: [
      {
        form: 'vol',
        lemma: 'volo / volāre（飞、滑翔）',
        type: 'root',
        lang: 'latin',
        coreImage: '飞翔·滑翔',
      },
      { form: 'atile', lemma: '-ātilis（易…的）', type: 'suffix', lang: 'latin', coreImage: '易…的形容词' },
    ],
    morphemeGloss:
      'vol(飞) + -atile(易…的)：容易飞走的 → 易挥发的；情绪、局势容易“飞走”而不定 → 易变的，反复无常的',
    mnemonic:
      '厨房里打开风油精的瓶盖，满屋子瞬间都是那股味儿，几分钟后又什么都没了——那股“一开盖就飞走”的东西，就是 volatile 的本义',
    examples: [
      {
        en: 'The lab labels every bottle of the volatile solvent with a bright orange warning.',
        zh: '实验室给每瓶易挥发溶剂都贴上醒目的橙色警示。',
      },
    ],
    collocations: ['a volatile liquid', 'a highly volatile market', 'a volatile compound'],
    synonyms: ['evaporative', 'unstable', 'changeable'],
    cognates: VOL_FLY_COGNATES.filter((s) => s !== 'volatile'),
    irregularities: [
      '与 vol(意志) 根分家：volatile 的 vol 来自 volāre「飞」，不是 voluntas「意愿」；volatile 是“容易飞走的”，与 volition / voluntary 的“意愿”无关，教学必须点破同形异源。',
      '一词两向：volatile 可指“易挥发的”(volatile solvent) 也可指“易变的”(volatile temper)；两个义项共用“容易飞走、留不住”的意象。',
    ],
    frequencyRank: 11000,
    difficulty: 2,
  },
  {
    surface: 'volitation',
    pos: 'n',
    cefr: 'C2',
    gloss: '飞行；飞行这一动作（总称）',
    decomposition: [
      {
        form: 'vol',
        lemma: 'volo / volāre（飞、滑翔）',
        type: 'root',
        lang: 'latin',
        coreImage: '飞翔·滑翔',
      },
      { form: 'itation', lemma: '-itātiō（行为·过程）', type: 'suffix', lang: 'latin', coreImage: '行为·过程名词' },
    ],
    morphemeGloss:
      'vol(飞) + -itation(行为/过程名词)：飞行这一行为 → 飞行；把扑翼、滑翔等动作当作研究对象时的“飞行”总称',
    mnemonic:
      '观鸟人在记录本上不写“它飞了”，而写“三次短促扑翼加一次滑翔”——把“飞”当成一个可拆解动作来研究的那个词，就是 volitation',
    examples: [
      {
        en: 'The field guide devotes a full page to the volitation of migrating storks over the strait.',
        zh: '这本野外指南用一整页讲述迁徙鹳群飞越海峡的飞行。',
      },
    ],
    collocations: ['modes of volitation', 'study volitation', 'the volitation of insects'],
    synonyms: ['flight', 'flying', 'aerial locomotion'],
    cognates: VOL_FLY_COGNATES.filter((s) => s !== 'volitation'),
    irregularities: [
      '与 volatility 分家：volitation 是“飞行（行为）”，volatility 是“易变性、波动性”——前者 vol = volāre 的动作，后者 vol = volāre 的“飞走”引申；二者虽都属 vol-fly，但一个是动作名词，一个是性质名词。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
  {
    surface: 'volant',
    pos: 'adj',
    cefr: 'C2',
    gloss: '会飞的；飞行中的；（纹章）展翅的',
    decomposition: [
      {
        form: 'vol',
        lemma: 'volo / volāre（飞、滑翔）',
        type: 'root',
        lang: 'latin',
        coreImage: '飞翔·滑翔',
      },
      { form: 'ant', lemma: '-āns（正在…的）', type: 'suffix', lang: 'latin', coreImage: '进行中的分词形容词' },
    ],
    morphemeGloss:
      'vol(飞) + -ant(正在…的)：正在飞的 → 会飞的，飞行中的；纹章学中指展翅飞腾的姿态',
    mnemonic:
      '纹章馆讲解员指着盾牌上那只展开双翼的鹰说“注意翅膀的姿态，是展翅不是栖止”——纹章图里凡展翅飞腾的图形，都标 volant',
    examples: [
      {
        en: 'A volant dragon curves across the tapestry, its wings filling the entire upper border.',
        zh: '一条展翅飞腾的龙盘过挂毯，双翼铺满整个上缘。',
      },
    ],
    collocations: ['a volant bird', 'a volant raven in the arms', 'the figure is volant'],
    synonyms: ['flying', 'winged', 'airborne'],
    cognates: VOL_FLY_COGNATES.filter((s) => s !== 'volant'),
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中本根飞翔义，本词由 Claude 依 originForm volo 补，词源引文待证据层核验。',
      '语域注记：volant 的“展翅”义在纹章学(heraldry)中使用最稳定，日常语体多用 flying；教学以“纹章图上展翅的姿态”锁定记忆。',
    ],
    frequencyRank: 80000,
    difficulty: 3,
  },
  {
    surface: 'volplane',
    pos: 'v',
    cefr: 'C2',
    gloss: '（飞机）滑翔下降；滑翔飞行',
    decomposition: [
      {
        form: 'vol',
        lemma: 'volo / volāre（飞、滑翔）',
        type: 'root',
        lang: 'latin',
        coreImage: '飞翔·滑翔',
      },
      { form: 'plane', lemma: 'planer（滑行、平飞）', type: 'suffix', lang: 'french', coreImage: '滑翔·平飞' },
    ],
    morphemeGloss:
      'vol(飞) + -plane(滑行、平飞)：让飞行器靠升力平缓下降 → （飞机）滑翔下降；不靠引擎的滑翔飞行',
    mnemonic:
      '引擎双双熄火后，机头轻轻下压，飞机像纸飞机一样沿看不见的斜坡往跑道飘——那个不靠引擎、只靠翅膀飘下去的动作，就是 volplane',
    examples: [
      {
        en: 'After the bird strike, the crew had only seconds to volplane toward the empty motorway.',
        zh: '遭鸟击后，机组只有几秒钟时间滑翔冲向空荡的高速公路。',
      },
    ],
    collocations: ['volplane to safety', 'volplane toward the runway', 'volplane in a glide'],
    synonyms: ['glide', 'swoop', 'sail down'],
    cognates: VOL_FLY_COGNATES.filter((s) => s !== 'volplane'),
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中本根飞翔义，本词由 Claude 依 originForm volo 补，词源引文待证据层核验。',
      '构词注记：volplane 源自法语 volplaner，由 vol(飞行) + planer(滑行、平飞) 合成，进入英语后作动词；-plane 与 airplane 的 plane 同形但不同源，教学以“靠翅膀飘下去”为准。',
    ],
    frequencyRank: 85000,
    difficulty: 3,
  },
  {
    surface: 'volatility',
    pos: 'n',
    cefr: 'C1',
    gloss: '挥发性；易变性，波动性',
    decomposition: [
      {
        form: 'vol',
        lemma: 'volo / volāre（飞、滑翔）',
        type: 'root',
        lang: 'latin',
        coreImage: '飞翔·滑翔',
      },
      { form: 'atile', lemma: '-ātilis（易…的）', type: 'suffix', lang: 'latin', coreImage: '易…的形容词' },
      { form: 'ity', lemma: '-itās', type: 'suffix', lang: 'latin', coreImage: '性质·状态名词' },
    ],
    morphemeGloss:
      'vol(飞) + -atile(易…的) + -ity(性质/状态)：容易飞走这一性质 → 挥发性；价格、情绪容易“飞走”不定 → 易变性，波动性',
    mnemonic:
      '收盘后交易员盯着那条上蹿下跳的曲线叹气，股价像瓶口的酒精一样“随时会飞走”——那种上上下下的脾气，就是 volatility',
    examples: [
      {
        en: 'The fund was built for investors who can stomach the volatility of emerging markets.',
        zh: '这只基金面向能承受新兴市场波动的投资者。',
      },
    ],
    collocations: ['market volatility', 'currency volatility', 'extreme volatility'],
    synonyms: ['instability', 'fluctuation', 'unsettledness'],
    cognates: VOL_FLY_COGNATES.filter((s) => s !== 'volatility'),
    irregularities: [
      '与 volatile 分层：volatile 是形容词“易挥发的、易变的”，volatility 是名词“挥发性、波动性”，构词只是 volatile + -ity；与 vol(意志) 根的 volition/volitional 同形异源，不可混教。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
];

const VOL_FLY_CLOZE: DraftCloze[] = [
  {
    wordId: 'volatile',
    sentence:
      'Because the solvent is ______, it must be stored in a sealed container away from heat.',
  },
  {
    wordId: 'volitation',
    sentence:
      'In the aviary, the young hawk’s first ______ lasted barely ten seconds.',
  },
  {
    wordId: 'volant',
    sentence:
      'The coat of arms features a ______ raven with its wings spread across the shield.',
  },
  {
    wordId: 'volplane',
    sentence:
      'With both engines out, the pilot had to ______ toward the grass strip below.',
  },
  {
    wordId: 'volatility',
    sentence:
      'Investors were startled by the ______ of the currency during the single week of the crisis.',
  },
];

const VOL_FLY_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'volatile',
    translation: '由于这种溶剂易挥发，它必须存放在远离热源的密封容器中。',
    explanation:
      'the solvent is 后需要形容词，stored in a sealed container away from heat 说明问题在于物质容易变成气体跑掉。vol(飞) + -atile(易…的) 即“容易飞走的”，易挥发正是本义，故选 volatile；volant 指“会飞的动物”，不用于溶剂，volatility 是名词，不能跟在 is 之后，volplane 是动词。',
  },
  {
    wordId: 'volitation',
    translation: '在猛禽馆里，这只幼鹰的第一次飞行只持续了不到十秒钟。',
    explanation:
      'the young hawk’s first 后需要名词，lasted barely ten seconds 把对象限定为一次持续的飞行活动；aviary 与 hawk 提供鸟类语境。vol(飞) + -itation(行为/过程) 即“飞行这一动作”，故选 volitation；volatility 指“易变性”，与 lasted ten seconds 不搭配，volant 是形容词，volplane 是动词，不能作 first 的中心语。',
  },
  {
    wordId: 'volant',
    translation: '这枚纹章上是一只展翅的渡鸦，双翼铺满盾面。',
    explanation:
      '空位位于 a 与 raven 之间，需要形容词；coat of arms 与 its wings spread 指纹章学中的展翅姿态。vol(飞) + -ant(正在…的) 即“正在飞的、展翅的”，纹章术语中正是 volant，故选 it；volatile 的“易挥发的”不能修饰渡鸦，volatility 是名词，volplane 是动词，均不作定语。',
  },
  {
    wordId: 'volplane',
    translation: '两台引擎都熄火后，飞行员不得不向下方的草地跑道滑翔。',
    explanation:
      'had to 后需要动词，both engines out 说明失去动力，toward the grass strip below 指向迫降的滑翔轨迹。vol(飞) + -plane(滑行、平飞) 即“靠升力平缓下降”，故选 volplane；本根其余四词都不是动词，volatile / volant / volatility / volitation 都无法填入 had to 之后。',
  },
  {
    wordId: 'volatility',
    translation: '投资者被危机那一周内汇率的剧烈波动惊到了。',
    explanation:
      'the 与 of the currency 之间需要名词，during the single week of the crisis 说明汇率在短时间内反复变动。vol(飞) + -atile(易…的) + -ity(性质) 即“容易飞走不定的性质”，故选 volatility；volitation 指“飞行”这一动作，不能描述汇率，volatile 与 volant 是形容词，volplane 是动词，均不作 of the currency 的中心语。',
  },
];

const VOL_FLY_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '容易飞走的',
      gloss: 'vol + -atile：一开盖就跑掉，或情绪、局势留不住',
      hook: '风油精瓶盖一开，满屋是味儿又转眼散尽',
      words: ['volatile'],
    },
    {
      sense: '飞行这一动作',
      gloss: 'vol + -itation：扑翼与滑翔的总称',
      hook: '观鸟记录里“三次扑翼加一次滑翔”',
      words: ['volitation'],
    },
    {
      sense: '正在飞的姿态',
      gloss: 'vol + -ant：会飞的，纹章中展翅的',
      hook: '盾牌上那只双翼铺满盾面的渡鸦',
      words: ['volant'],
    },
    {
      sense: '靠升力飘下去',
      gloss: 'vol + -plane：不靠引擎的滑翔下降',
      hook: '引擎熄火后像纸飞机一样飘向跑道',
      words: ['volplane'],
    },
    {
      sense: '飞走不定的性质',
      gloss: 'vol + -atile + -ity：挥发性，波动性',
      hook: '收盘后那条上蹿下跳的汇率曲线',
      words: ['volatility'],
    },
  ],
  memoryHook:
    'volo / volāre「飞、滑翔」：vol-fly 的 vol 是“飞”——容易飞走的 volatile，飞行这一动作 volitation，展翅姿态 volant，关引擎飘下去 volplane，飞走不定的脾气 volatility；volatile/volatility 讲“飞走→挥发·易变”，与 vol(意志) 根的 volition/volitional 同形异源，严格分家。',
  analogies: [
    'volatile 与 volatility 是“飞走”的两层：volatile 是形容词“易飞走的”，volatility 是名词“飞走不定的性质”；二者都不属于 vol(意志) 根。',
    'volplane 与 volitation 都是飞：volitation 是“飞”这个动作的总称，volplane 是“关掉引擎往下飘”的一种特定飞法；一个记动作，一个记方式。',
  ],
};

// ─────────────────────────── 组装：5 根 × 5 词 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'simil',
    words: SIMIL_WORDS,
    cloze: SIMIL_CLOZE,
    clozeNotes: SIMIL_CLOZE_NOTES,
    rootMemory: SIMIL_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 wave-3 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'oneir',
    words: ONEIR_WORDS,
    cloze: ONEIR_CLOZE,
    clozeNotes: ONEIR_CLOZE_NOTES,
    rootMemory: ONEIR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 wave-3 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'psych',
    words: PSYCH_WORDS,
    cloze: PSYCH_CLOZE,
    clozeNotes: PSYCH_CLOZE_NOTES,
    rootMemory: PSYCH_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 wave-3 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'vol',
    words: VOL_WORDS,
    cloze: VOL_CLOZE,
    clozeNotes: VOL_CLOZE_NOTES,
    rootMemory: VOL_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 wave-3 台账；vol=意愿，与 vol-fly 同形异源，严格分家',
    },
  },
  {
    rootId: 'vol-fly',
    words: VOL_FLY_WORDS,
    cloze: VOL_FLY_CLOZE,
    clozeNotes: VOL_FLY_CLOZE_NOTES,
    rootMemory: VOL_FLY_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 wave-3 台账；vol-fly=飞翔，与 vol(意志) 同形异源，严格分家',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-18',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-3 组起草：simil/oneir/psych/vol/vol-fly',
};
