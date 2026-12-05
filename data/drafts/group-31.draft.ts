import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-5 组草稿 group-31：
 * tend（tendo 绷紧的弦）· jac（jacio 投掷·抛出）· jac-lie（jaceo 躺卧·横陈）·
 * bal（βάλλω 投石·抛掷）· st（ἵστημι 扶起·竖立）。
 *
 * 硬边界（本组核心）：
 * - 同形异义两根 jac / jac-lie 词面同为 jac-，按 coreImage 严格分家：
 *   投掷族（ejaculate / ejaculation / project / inject / reject，词干 ject-）只标
 *   Latin jacio「投掷·抛出」；躺卧族（adjacent / adjacency / subjacent /
 *   interjacent / superjacent，词干 -jacent）只标 Latin jaceo「躺卧·横陈」。
 *   两族互不列 cognates，decomposition lemma 不得互串。
 * - st = 希腊 ἵστημι（扶起·竖立），与 group-32 的 st-stand = 拉丁 sto（站立·立定）
 *   词面同为 st 但异源，本组 lemma/coreImage 只写 ἵστημι，cognates 不跨族。
 * - bal = βάλλω「投石·抛掷」：ballista / ballistic 走「掷」的器械与弹道义，
 *   parabola（掷到旁）/ symbol（掷到一起）/ problem（掷到前）走 βολή / βλῆμα
 *   词干的“投掷+方位”义链。
 * - tend = tendo「绷紧的弦」：tend(倾向) / attend(注意伸过去) / intend(心伸向目标) /
 *   extend(向外伸) / contend(一起绷着较劲) 共用一根弦，前缀定方向。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行
 * （lines 1136–1165）；jac 根 3 词（project / inject / reject）、bal 根 3 词
 * （parabola / symbol / problem）origin=claude-fallback，已在 FALLBACK_ROOTS
 * 登记“依 originForm 补、待词源证据核验”。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 670 词（data/batches/index 的 ALL_WORDS）∪ 本组 25 词；
 * 本波 30 根全部是无词根（已落盘词表中无同根词），故各词 cognates
 * 只取本根 5 词内的其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── tend（tendo 绷紧的弦） ───────────────────────────

const TEND_COGNATES = ['tend', 'attend', 'intend', 'extend', 'contend'] as const;

const TEND_WORDS: DraftWord[] = [
  {
    surface: 'tend',
    pos: 'v',
    cefr: 'B2',
    gloss: '倾向于，往往会 / 照料，看护',
    decomposition: [
      { form: 'tend', lemma: 'tendo', type: 'root', lang: 'latin', coreImage: '绷紧的弦' },
    ],
    morphemeGloss:
      'tend 本身即拉丁 tendere「伸展、绷紧」的英语借形：心力像弦一样朝某个方向拉过去 → 倾向于、往往会',
    mnemonic:
      '体检报告一出，他发现自己一到换季就 tend(倾向) 感冒——身体的弦总朝同一个方向松',
    examples: [
      {
        en: 'Old pipes in this building tend to freeze when the heating is switched off overnight.',
        zh: '这栋楼的老管道一旦夜间关掉暖气，往往就会冻住。',
      },
    ],
    collocations: ['tend to do something', 'tend towards a view', 'plants that tend to spread'],
    synonyms: ['be inclined to', 'be apt to', 'lean towards'],
    antonyms: ['avoid', 'resist'],
    cognates: TEND_COGNATES.filter((s) => s !== 'tend'),
    irregularities: [
      'root-teaching-required：tend 是 tendo「绷紧的弦」B2 教学锚点——最朴素的“弦朝一个方向绷”即“倾向”，学生由此把 tend(倾向)、attend(注意力伸过去)、intend(心里伸向目标)、extend(向外伸)、contend(一起绷着较劲) 串成同一根弦。',
      '多义提示：tend 另有“照料、看护”义（tend a garden），与“倾向于”义同源不同向——前者是“把手伸过去侍弄”，教学时按语境分流。',
    ],
    frequencyRank: 4500,
    difficulty: 2,
  },
  {
    surface: 'attend',
    pos: 'v',
    cefr: 'A2',
    gloss: '出席，参加 / 注意，专心',
    decomposition: [
      { form: 'at', lemma: 'ad-（向、朝）', type: 'prefix', lang: 'latin', coreImage: '朝向' },
      { form: 'tend', lemma: 'tendo', type: 'root', lang: 'latin', coreImage: '绷紧的弦' },
    ],
    morphemeGloss:
      'at-(ad-，朝向，同化为 at-) + tend(绷紧、伸展)：把注意力像弦一样朝某处伸过去 → 出席、注意',
    mnemonic:
      '开会时他表面 attend(出席)，心思却飞到周末的球赛——注意力那根弦没绷在会议室里',
    examples: [
      {
        en: 'All first-year students must attend the library induction before borrowing any books.',
        zh: '所有一年级学生在借书之前都必须参加图书馆入馆培训。',
      },
    ],
    collocations: ['attend a meeting', 'attend school', 'attend to a task'],
    synonyms: ['be present at', 'take part in', 'pay attention to'],
    cognates: TEND_COGNATES.filter((s) => s !== 'attend'),
    irregularities: [
      'root-teaching-required：attend 是 tendo 根 A2 最高频入口——ad-(朝向) + tend(伸) 即“注意力伸过去”，学生先抓住 attend(出席·注意)，再看 tend/intend/extend/contend 就能辨出各自动的方向。',
      '同化标注：ad- 在 t 前同化为 at-，故词面写 at-，lemma 回指 ad-。',
      '双义同链：“出席”是人到场，“注意”是心到场，都是把自身伸向某处。',
    ],
    frequencyRank: 1200,
    difficulty: 1,
  },
  {
    surface: 'intend',
    pos: 'v',
    cefr: 'B2',
    gloss: '打算，计划',
    decomposition: [
      { form: 'in', lemma: 'in-（向、朝）', type: 'prefix', lang: 'latin', coreImage: '朝向' },
      { form: 'tend', lemma: 'tendo', type: 'root', lang: 'latin', coreImage: '绷紧的弦' },
    ],
    morphemeGloss:
      'in-(朝向) + tend(伸展)：心里的弦朝某个目标伸过去 → 打算、计划',
    mnemonic:
      '立下 intend(打算) 只看十分钟手机的誓言，结果那根弦一伸出去就收不回来了',
    examples: [
      {
        en: 'The charity leaders intend to open a second shelter once the winter fundraising drive ends.',
        zh: '慈善机构的负责人打算在冬季筹款活动结束后开设第二个收容所。',
      },
    ],
    collocations: ['intend to do something', 'intend for someone to do', 'as originally intended'],
    synonyms: ['plan to', 'mean to', 'aim to'],
    cognates: TEND_COGNATES.filter((s) => s !== 'intend'),
    irregularities: [
      'root-teaching-required：intend 是 tendo 根 B2 目标义锚点——in-(朝向) + tend(伸) 即“心伸向目标”，与 attend(伸向场合)、extend(伸向外) 同弦不同向，三词对比即见前缀分化。',
      '形近辨析：intend(打算) 与 intense(强烈的) 词面相近但不同根，教学时按“tend 弦”与“tens 拉紧”分开。',
    ],
    frequencyRank: 3000,
    difficulty: 2,
  },
  {
    surface: 'extend',
    pos: 'v',
    cefr: 'B2',
    gloss: '延长，延伸 / 扩展，扩大',
    decomposition: [
      { form: 'ex', lemma: 'ex-（向外）', type: 'prefix', lang: 'latin', coreImage: '向外' },
      { form: 'tend', lemma: 'tendo', type: 'root', lang: 'latin', coreImage: '绷紧的弦' },
    ],
    morphemeGloss:
      'ex-(向外) + tend(伸展)：把弦朝外拉长 → 延长、扩展',
    mnemonic:
      '图书馆把借期 extend(延长) 到四周，学生的那根“还书弦”终于松了一截',
    examples: [
      {
        en: 'The city plans to extend the tram line to the airport before the trade fair opens.',
        zh: '该市计划在贸易博览会开幕前把有轨电车线路延长到机场。',
      },
    ],
    collocations: ['extend a deadline', 'extend an invitation', 'extend across the region'],
    synonyms: ['lengthen', 'prolong', 'expand'],
    antonyms: ['shorten', 'cut back', 'reduce'],
    cognates: TEND_COGNATES.filter((s) => s !== 'extend'),
    irregularities: [
      'root-teaching-required：extend 是 tendo 根 B2 外向义锚点——ex-(向外) + tend(伸) 即“向外拉长”，与 intend(朝内目标)、attend(朝向场合) 并列，前缀一换方向就换义，是本根最直观的构词示范。',
    ],
    frequencyRank: 2500,
    difficulty: 2,
  },
  {
    surface: 'contend',
    pos: 'v',
    cefr: 'C1',
    gloss: '竞争，争夺 / 声称，主张',
    decomposition: [
      { form: 'con', lemma: 'com-（共同、一起）', type: 'prefix', lang: 'latin', coreImage: '共同、一起' },
      { form: 'tend', lemma: 'tendo', type: 'root', lang: 'latin', coreImage: '绷紧的弦' },
    ],
    morphemeGloss:
      'con-(com-，共同、一起) + tend(拉紧)：几方朝同一目标同时绷紧、互相较劲 → 竞争、争夺；“把理由绷到台面上” → 声称、主张',
    mnemonic:
      '拔河比赛两队同时 contend(争夺)，绳子中点的红布就是“一起绷着”的证据',
    examples: [
      {
        en: 'Three regional airlines now contend for the short-haul routes left by the bankrupt carrier.',
        zh: '三家区域航空公司如今争夺那家破产航空公司留下的短途航线。',
      },
    ],
    collocations: ['contend for a title', 'contend with a problem', 'contend that something is true'],
    synonyms: ['compete', 'vie', 'argue'],
    cognates: TEND_COGNATES.filter((s) => s !== 'contend'),
    irregularities: [
      '语义两向：contend 的“竞争”义来自 com- + tend“一起绷紧较劲”，“声称”义则是“把自己的主张绷出去让人接受”；两义同源，教学时用拔河(争夺)与上台陈词(声称)两个场景分开。',
      '搭配边界：contend with 后接困难、干扰（contend with noise），contend for 后接目标（contend for the prize），介词决定义向。',
    ],
    frequencyRank: 11000,
    difficulty: 3,
  },
];

const TEND_CLOZE: DraftCloze[] = [
  {
    wordId: 'tend',
    sentence: 'Farmers in this valley ____ to plant rice rather than wheat because of the heavy rains.',
  },
  {
    wordId: 'attend',
    sentence: 'Only students with a valid pass may ____ the closed seminar on manuscript conservation.',
  },
  {
    wordId: 'intend',
    sentence: 'The committee members ____ to submit a joint statement before Friday.',
  },
  {
    wordId: 'extend',
    sentence: "The city council voted to ____ the library's opening hours through the summer.",
  },
  {
    wordId: 'contend',
    sentence: 'Three bidders will ____ for the right to restore the historic bridge.',
  },
];

const TEND_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'tend',
    translation: '这栋楼的老管道一旦夜间关掉暖气，往往会冻住。',
    explanation:
      '空位是谓语动词，主语 Old pipes 为复数、句中无其他助动词，需要动词原形；when the heating is switched off overnight 说明这是反复出现的规律而非一次性事件，指向“倾向于、往往会”。tend 本身即 tendo「伸展、绷紧」：水管道朝“冻住”这个方向绷过去，正是 tend。attend 需要人到场或注意力在场，此处主语是管道；intend 要有打算的主体（人或机构）；extend 指向外延长；contend 指多方争夺，四者都不能表达“一到某种条件就发生”的规律性倾向。',
  },
  {
    wordId: 'attend',
    translation: '所有一年级学生在借书之前都必须参加图书馆入馆培训。',
    explanation:
      '空位位于情态动词 must 之后，需要动词原形；before borrowing any books 给出参加的场合与先后顺序，主语 All first-year students 是到场的人，语义指向“出席、参加”。at-(ad-，朝向) + tend(伸展) 即把人伸向某个场合，正是 attend。tend 是“倾向于”而非“到场”；intend 是打算做某事，与 must 搭配时语义不通；extend 指延长范围；contend 指争夺，四者都不能接“场合”作宾语表示在场。',
  },
  {
    wordId: 'intend',
    translation: '委员会成员打算在周五前提交一份联合声明。',
    explanation:
      '空位是谓语动词，主语 The committee members 为复数、后面直接接 to submit，需要动词原形；before Friday 给出计划所针对的未来时间点，语义指向“打算、计划”。in-(朝向) + tend(伸展) 即心朝目标伸过去，正是 intend。tend 表示倾向而非计划；attend 表示到场；extend 表示向外延长；contend 表示争夺，四者都不能以“提交联合声明”这一未来行动作 to 不定式的内容。',
  },
  {
    wordId: 'extend',
    translation: '市议会投票决定把图书馆的开放时间延长到整个夏季。',
    explanation:
      '空位位于 to 之后、作 voted to 的补足语，需要动词原形；the library’s opening hours 说明被延长的对象是时段，through the summer 给出延长的终点，语义指向“延长、延伸”。ex-(向外) + tend(伸展) 即把时段朝外拉长，正是 extend。tend 是倾向而非拉长；attend 要有人到场；intend 是打算，与 voted to 语义重复且不能接“开放时间”作宾语；contend 是争夺，宾语通常是名次、权利而非时段。',
  },
  {
    wordId: 'contend',
    translation: '三家竞标方将争夺修复这座历史桥梁的权利。',
    explanation:
      '空位是谓语动词，位于 will 之后需要动词原形；for the right 说明争夺的对象是权利，Three bidders 说明多方同时出手，语义指向“竞争、争夺”。com-(一起) + tend(绷紧) 即几方同时朝同一目标绷紧较劲，正是 contend。tend 是倾向；attend 是到场或注意；intend 是打算；extend 是延长，四者都不能与 for 搭配表示多方抢夺同一目标。',
  },
];

const TEND_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '整体倾向',
      gloss: '弦朝一个方向绷 → 心力、事态的倾向',
      hook: '换季必感冒的体质',
      words: ['tend'],
    },
    {
      sense: '注意力伸过去',
      gloss: 'ad- + tendere → 出席、注意',
      hook: '开会时人在心不在',
      words: ['attend'],
    },
    {
      sense: '心伸向目标',
      gloss: 'in- + tendere → 打算、计划',
      hook: '只看十分钟手机的誓言',
      words: ['intend'],
    },
    {
      sense: '向外拉长',
      gloss: 'ex- + tendere → 延长、扩展',
      hook: '借期被延长的那本书',
      words: ['extend'],
    },
    {
      sense: '一起绷紧较劲',
      gloss: 'com- + tendere → 竞争、争夺',
      hook: '拔河绳中点的红布',
      words: ['contend'],
    },
  ],
  memoryHook:
    'tendo「绷紧的弦」：tend 是弦本身的走向，at-tend 是把弦朝场合伸，in-tend 是把弦朝目标伸，ex-tend 是把弦向外拉长，con-tend 是几根弦一起绷着较劲——五个词共用一根弦，前缀决定它朝哪拉。',
  analogies: [
    'attend 与 intend 是弦的两个去向：attend 把注意力伸向“此时此地的场合”（人在现场），intend 把心力伸向“未来的目标”（事在计划）。',
    'extend 与 contend 是弦的一松一紧：extend 把弦拉长、放宽期限或范围，contend 让多根弦同时绷紧、互不相让。',
  ],
};

// ─────────────────────────── jac（jacio 投掷·抛出） ───────────────────────────

const JAC_COGNATES = ['ejaculate', 'ejaculation', 'project', 'inject', 'reject'] as const;

const JAC_WORDS: DraftWord[] = [
  {
    surface: 'ejaculate',
    pos: 'v',
    cefr: 'C1',
    gloss: '射出，喷出 / 射精',
    decomposition: [
      { form: 'e', lemma: 'ex-（向外）', type: 'prefix', lang: 'latin', coreImage: '向外' },
      { form: 'jac', lemma: 'jacio / iacio / iectus (jectus)', type: 'root', lang: 'latin', coreImage: '投掷·抛出' },
      { form: 'ulate', lemma: '-ulātus（动词后缀）', type: 'suffix', lang: 'latin', coreImage: '使…动作' },
    ],
    morphemeGloss:
      'e-(ex-，向外) + jac(投掷) + -ulate(动词后缀)：把东西朝外抛出去 → 喷出、射出；生理学上即“射出”→ 射精',
    mnemonic:
      '香槟开瓶时软木塞“砰”地 ejaculate(喷出)——“朝外掷”这个动作在瓶口和在生理上是同一根 jac(投掷)弦',
    examples: [
      {
        en: 'The reproductive physiologist noted that most mammals ejaculate in a series of rhythmic contractions.',
        zh: '生殖生理学家指出，大多数哺乳动物的射精是一连串节律性收缩。',
      },
    ],
    collocations: ['ejaculate into', 'ability to ejaculate', 'ejaculate abruptly (literary)'],
    synonyms: ['emit', 'discharge', 'shoot out'],
    cognates: JAC_COGNATES.filter((s) => s !== 'ejaculate'),
    irregularities: [
      '语义双轨：ejaculate 的生理学“射精”义与修辞学“脱口喊出”义同源——都是“朝外抛掷”：前者抛出体液，后者抛出话语；两义在现代英语中都属正式/学术语域，日常口语多用更直白的说法。',
      '词源回指：拉丁 ēiaculātus 是 ēiaculor（ex- + iaculor）的完成分词，英语经法语 éjaculer 引入，-i- 在传入中脱落，故词面写 ejac- 而非 eiac-。',
      '同形异义红线：jac 此处是 jacio（投掷），不是 jac-lie 的 jaceo（躺卧）——adjacent 族的 jac 是“躺”，本词的 jac 是“掷”。',
    ],
    frequencyRank: 35000,
    difficulty: 3,
  },
  {
    surface: 'ejaculation',
    pos: 'n',
    cefr: 'C2',
    gloss: '射出，喷出 / 射精',
    decomposition: [
      { form: 'e', lemma: 'ex-（向外）', type: 'prefix', lang: 'latin', coreImage: '向外' },
      { form: 'jac', lemma: 'jacio / iacio / iectus (jectus)', type: 'root', lang: 'latin', coreImage: '投掷·抛出' },
      { form: 'ulation', lemma: '-ulātiō（…的行为·结果名词）', type: 'suffix', lang: 'latin', coreImage: '行为·结果' },
    ],
    morphemeGloss:
      'e-(向外) + jac(投掷) + -ulation(-ulātiō，行为·结果名词)：朝外抛出这一行为 → 射出、射精；抛出话语 → 突然喊出的话',
    mnemonic:
      '开瓶“砰”的一声是木塞的 ejaculation(喷出)，香槟沫挂满瓶口——“抛出去的那个结果”就是 -ation 装起来的名词',
    examples: [
      {
        en: 'The fertility clinic stores each sample at body temperature for no longer than an hour after ejaculation.',
        zh: '生育诊所把每份样本在射精后于体温下保存不超过一小时。',
      },
    ],
    collocations: ['after ejaculation', 'premature ejaculation', 'ejaculation into a container'],
    synonyms: ['discharge', 'emission'],
    cognates: JAC_COGNATES.filter((s) => s !== 'ejaculation'),
    irregularities: [
      '名词化路径：ejaculation = ejaculate(动词) + -ion(行为·结果名词)，与拉丁 -ātiō 对应；词根 jac(投掷) 仍是“朝外抛”。',
      '语域注记：医学/生理语境用“射精”义；文学语境（尤其 18–19 世纪）用“突然喊出的话、短祷”义，两义并存于正式语域。',
      '同形异义红线：jac = jacio(投掷)，非 jac-lie 的 jaceo(躺卧)。',
    ],
    frequencyRank: 28000,
    difficulty: 3,
  },
  {
    surface: 'project',
    pos: 'n',
    cefr: 'B2',
    gloss: '项目，工程 / 计划，方案',
    decomposition: [
      { form: 'pro', lemma: 'pro-（向前）', type: 'prefix', lang: 'latin', coreImage: '向前' },
      { form: 'ject', lemma: 'jacio / iacio / iectus (jectus)', type: 'root', lang: 'latin', coreImage: '投掷·抛出' },
    ],
    morphemeGloss:
      'pro-(向前) + ject(投掷)：向前掷出的一份东西 → 名词“被提出、有待推进的方案”即项目、工程',
    mnemonic:
      '拆迁办把重建 project(项目) 的图纸 pro-(向前) ject(掷) 到桌上——“往前一摊”的那叠方案就是项目',
    examples: [
      {
        en: 'The engineers spent eighteen months refining the flood-barrier project before it won approval.',
        zh: '工程师们花了十八个月完善防洪堤项目，才最终获批。',
      },
    ],
    collocations: ['a construction project', 'launch a project', 'project budget and timeline'],
    synonyms: ['undertaking', 'scheme', 'venture'],
    cognates: JAC_COGNATES.filter((s) => s !== 'project'),
    irregularities: [
      'root-teaching-required：project 是 jacio「投掷」根 B2 名词锚点——pro-(向前) + ject(掷) 即“向前掷出的方案”，学生由此建立 ject 词干的“抛掷”母题，再进 inject(掷入)、reject(掷回)、eject(掷出) 就能按前缀读方向。',
      '词性锁定：本卡台账 pos 为名词（项目、工程）；动词 project「投射、预测」同形异源不同词性，教学时按词性分卡。',
      '同形异义红线：ject 属 jacio(投掷)，与 jac-lie(躺卧) 的 -jacent 族不同源。',
    ],
    frequencyRank: 1800,
    difficulty: 2,
  },
  {
    surface: 'inject',
    pos: 'v',
    cefr: 'B2',
    gloss: '注射，注入',
    decomposition: [
      { form: 'in', lemma: 'in-（向内）', type: 'prefix', lang: 'latin', coreImage: '向内' },
      { form: 'ject', lemma: 'jacio / iacio / iectus (jectus)', type: 'root', lang: 'latin', coreImage: '投掷·抛出' },
    ],
    morphemeGloss:
      'in-(向内) + ject(投掷)：朝里面掷进去 → 注射、注入',
    mnemonic:
      '护士把针头 in-(往里) ject(掷) 进手臂——一管药液“掷进身体”，就是 inject',
    examples: [
      {
        en: 'The technician had to inject the dye slowly so the scanner could track its spread.',
        zh: '技术员必须缓慢注入染料，好让扫描仪追踪它的扩散。',
      },
    ],
    collocations: ['inject a drug', 'inject funds into a project', 'inject humour into a speech'],
    synonyms: ['administer', 'infuse', 'insert'],
    cognates: JAC_COGNATES.filter((s) => s !== 'inject'),
    irregularities: [
      'root-teaching-required：inject 是 jacio 根 B2 向内义锚点——in-(向内) + ject(掷) 即“掷入”，与 project(向前掷)、reject(向后掷) 三词并列即见 ject 词干随前缀转向，是本根最紧凑的构词示范。',
      '比喻延伸：inject funds/humour into... 把资金/幽默“注入”某处，仍保留“朝里投掷”的意象。',
      '同形异义红线：ject = jacio(投掷)，非 jaceo(躺卧)。',
    ],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'reject',
    pos: 'v',
    cefr: 'B2',
    gloss: '拒绝，驳回',
    decomposition: [
      { form: 're', lemma: 're-（向后、回）', type: 'prefix', lang: 'latin', coreImage: '向后·回' },
      { form: 'ject', lemma: 'jacio / iacio / iectus (jectus)', type: 'root', lang: 'latin', coreImage: '投掷·抛出' },
    ],
    morphemeGloss:
      're-(向后、回) + ject(投掷)：把东西掷回去 → 拒绝、驳回',
    mnemonic:
      '编辑把稿件 re-(往回) ject(掷) 回作者邮箱——“掷回去”就是 reject，邮件退回的轨迹就是 re-ject',
    examples: [
      {
        en: 'Planning committees routinely reject proposals that ignore the wetland buffer.',
        zh: '规划委员会例行驳回忽略湿地缓冲带的提案。',
      },
    ],
    collocations: ['reject a proposal', 'reject an offer', 'feel rejected'],
    synonyms: ['refuse', 'decline', 'turn down'],
    antonyms: ['accept', 'approve'],
    cognates: JAC_COGNATES.filter((s) => s !== 'reject'),
    irregularities: [
      'root-teaching-required：reject 是 jacio 根 B2 回掷义锚点——re-(向回) + ject(掷) 即“掷回去”，与 inject(掷入)、project(掷出) 构成 ject 词干的三向罗盘，学生按前缀读方向即可解词。',
      '搭配边界：reject 后直接接宾语（reject a proposal），不接 to；“拒绝做某事”用 refuse to do 或 decline to do。',
      '同形异义红线：ject = jacio(投掷)，非 jaceo(躺卧)。',
    ],
    frequencyRank: 3500,
    difficulty: 2,
  },
];

const JAC_CLOZE: DraftCloze[] = [
  {
    wordId: 'ejaculate',
    sentence:
      'The veterinarian confirmed that the stallion was able to ____ normally after the procedure.',
  },
  {
    wordId: 'ejaculation',
    sentence:
      'The fertility report recorded the volume and motility of the sample collected at ____.',
  },
  {
    wordId: 'project',
    sentence:
      'The engineering team unveiled a detailed ____ for rebuilding the flood barrier before the next monsoon.',
  },
  {
    wordId: 'inject',
    sentence:
      'The nurse asked the patient to relax before she began to ____ the local anesthetic.',
  },
  {
    wordId: 'reject',
    sentence:
      "The board voted to ____ the tender because the contractor's safety record was poor.",
  },
];

const JAC_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'ejaculate',
    translation: '兽医确认，这匹公马在手术后能够正常射精。',
    explanation:
      '空位位于 was able to 之后，需要动词原形；The veterinarian 与 the stallion 把语境锁定在兽医对公马术后功能的检查，normally 说明要确认的是一项生理机能是否恢复，语义指向“射出、射精”。e-(ex-，向外) + jac(投掷) 即把内容朝外抛出去，正是 ejaculate。inject 要把东西掷入体内，与“术后机能恢复”的排出方向相反；reject 是掷回、拒绝，主语应是人或机构的决定，公马无法“拒绝”；project 是向前提出方案，不能描述动物的生理过程，三者均不成立。',
  },
  {
    wordId: 'ejaculation',
    translation: '生育诊所把每份样本在射精后于体温下保存不超过一小时。',
    explanation:
      '空位位于介词 at 之后，需要名词；The fertility report 与 the sample collected 说明这是一份对生殖样本的检测记录，at ____ 标示样本采集发生的时刻，语义指向“射精”这一行为节点。jac(投掷) 仍是“朝外抛出”，ejaculation 即“射出”这一行为的名词。project 是“项目”，与样本采集无关；inject 是注射、把东西送进去，与样本排出的方向相反；reject 是拒绝，与实验室流程无关，三者都不能作 at 的宾语标示样本来源时刻。',
  },
  {
    wordId: 'project',
    translation: '工程团队公布了在下一个季风季前重建防洪堤的详细项目方案。',
    explanation:
      '空位是 unveiled 的宾语、单数名词；a detailed 与 for rebuilding the flood barrier 说明这是一份被公布、有待推进的工程方案，before the next monsoon 给出时间约束，语义指向“项目、工程”。pro-(向前) + ject(投掷) 即向前掷出、有待推进的一份方案，正是 project。ejaculation 是射出或惊呼，与工程公布无关；inject 是注射，作名词不存在；reject 是拒绝，与 unveiled 的公布语义相反，三者都不能作 unveiled 的宾语。',
  },
  {
    wordId: 'inject',
    translation: '护士让病人放松，随后开始注射局部麻醉剂。',
    explanation:
      '空位位于 to 之后、作 began to 的补足语，需要动词原形；the local anesthetic 是被送入体内的药物，asked the patient to relax 是注射前的常规安抚，语义指向“注射、注入”。in-(向内) + ject(投掷) 即朝里面掷进去，正是 inject。ejaculate 是朝外抛出，与向体内送药的方向相反；reject 是掷回、拒绝，此处没有被拒收的对象；project 是向前投射或提出方案，不能接“麻醉剂”作宾语表示送入体内，三者均不成立。',
  },
  {
    wordId: 'reject',
    translation: '董事会投票否决了该投标，因为承包商的安全记录不佳。',
    explanation:
      '空位位于 to 之后、作 voted to 的补足语，需要动词原形；the tender 是被评审的投标，because the contractor’s safety record was poor 给出否决理由，语义指向“拒绝、驳回”。re-(向回) + ject(投掷) 即把递来的东西掷回去，正是 reject。ejaculate 是朝外喷出，与处理投标无关；inject 是掷入，方向相反；project 是向前提出方案，与“因记录不佳被否”矛盾，三者都不能以 the tender 为宾语表示不予采纳。',
  },
];

const JAC_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '掷出·喷出',
      gloss: 'ex- + iaculor：把东西朝外抛出去',
      hook: '香槟软木塞弹出瓶口',
      words: ['ejaculate', 'ejaculation'],
    },
    {
      sense: '掷到前方',
      gloss: 'pro- + iacere：把方案掷到台面上 → 名词“项目”',
      hook: '图纸摊在会议桌上',
      words: ['project'],
    },
    {
      sense: '掷入内部',
      gloss: 'in- + iacere：朝里面掷进去 → 注射、注入',
      hook: '针管推入药液',
      words: ['inject'],
    },
    {
      sense: '掷回原处',
      gloss: 're- + iacere：把东西掷回去 → 拒绝、驳回',
      hook: '退回的稿件躺在发件箱',
      words: ['reject'],
    },
  ],
  memoryHook:
    'jacio「投掷」：e- 掷出去是 ejaculate/ejaculation，pro- 掷到前面是 project(项目)，in- 掷进去是 inject(注射)，re- 掷回去是 reject(拒绝)——ject 词干是一个罗盘，前缀告诉你这一掷往哪个方向。',
  analogies: [
    'inject 与 reject 是 ject 的内与回：inject 把东西掷进身体或系统内部，reject 把别人递来的东西掷回给对方。',
    'project 与 ejaculation 都含“抛出”，但层级不同：project 是把一份完整方案抛到台面上供推进，ejaculation 是把内容从容器里抛射出去，前者造“事业”，后者造“生理现象”。',
  ],
};

// ─────────────────────────── jac-lie（jaceo 躺卧·横陈） ───────────────────────────

const JAC_LIE_COGNATES = [
  'adjacent',
  'adjacency',
  'subjacent',
  'interjacent',
  'superjacent',
] as const;

const JAC_LIE_WORDS: DraftWord[] = [
  {
    surface: 'adjacent',
    pos: 'adj',
    cefr: 'B2',
    gloss: '邻近的，毗邻的',
    decomposition: [
      { form: 'ad', lemma: 'ad-（向、挨着）', type: 'prefix', lang: 'latin', coreImage: '挨着·朝向' },
      { form: 'jac', lemma: 'jaceo', type: 'root', lang: 'latin', coreImage: '躺卧·横陈' },
      { form: 'ent', lemma: '-ēns/-entis（现在分词形容词后缀）', type: 'suffix', lang: 'latin', coreImage: '处于…状态的' },
    ],
    morphemeGloss:
      'ad-(挨着) + jac(躺卧) + -ent(处于…状态的)：躺在旁边、挨着的 → 邻近的、毗邻的',
    mnemonic:
      '两栋楼 adjacent(毗邻) 到共用一堵墙——就像两个人并排躺(jac)着，ad-(挨着) 彼此',
    examples: [
      {
        en: 'The bakery occupies the unit adjacent to the old cinema on King Street.',
        zh: '那家面包店租的是国王街上老电影院旁边的铺位。',
      },
    ],
    collocations: ['adjacent to something', 'adjacent rooms', 'adjacent areas'],
    synonyms: ['neighbouring', 'adjoining', 'next to'],
    cognates: JAC_LIE_COGNATES.filter((s) => s !== 'adjacent'),
    irregularities: [
      'root-teaching-required：adjacent 是 jaceo「躺卧」根 B2 入口——ad-(挨着) + jac(躺) + -ent(…的) 即“躺在旁边”，学生由此抓住“躺=处于某方位”，再看 subjacent(躺在下)、interjacent(躺在间)、superjacent(躺在上) 就能按前缀读方位。',
      '同形异义红线（本组核心）：adjacent 的 jac 来自 jaceo（躺卧），不是 jac 根的 jacio（投掷）——“挨着躺”与“挨着掷”完全不同，decomposition lemma 必须写 jaceo，不得写 iacio。',
      '词性族：adjacent(形容词) → adjacency(名词)，-ent → -ency 是形容词转抽象名词的常规路径。',
    ],
    frequencyRank: 5500,
    difficulty: 2,
  },
  {
    surface: 'adjacency',
    pos: 'n',
    cefr: 'C1',
    gloss: '邻近，毗邻',
    decomposition: [
      { form: 'ad', lemma: 'ad-（向、挨着）', type: 'prefix', lang: 'latin', coreImage: '挨着·朝向' },
      { form: 'jac', lemma: 'jaceo', type: 'root', lang: 'latin', coreImage: '躺卧·横陈' },
      { form: 'ency', lemma: '-entia（…的状态·性质名词）', type: 'suffix', lang: 'latin', coreImage: '状态·性质' },
    ],
    morphemeGloss:
      'ad-(挨着) + jac(躺卧) + -ency(-entia，状态名词)：与某物相邻而卧的状态 → 邻近、毗邻',
    mnemonic:
      '开发商反复念叨地块的 adjacency(邻近度)——“挨着躺”的那个状态值多少钱，他算了三遍',
    examples: [
      {
        en: "The hotel's adjacency to the convention centre was the decisive factor in the choice of venue.",
        zh: '酒店毗邻会议中心，这是选定会场的决定性因素。',
      },
    ],
    collocations: ['adjacency to something', 'in close adjacency to', 'geographic adjacency'],
    synonyms: ['proximity', 'nearness', 'neighbourhood'],
    cognates: JAC_LIE_COGNATES.filter((s) => s !== 'adjacency'),
    irregularities: [
      '名词化路径：adjacency 由 adjacent(邻近的) 经 -ent → -ency 转为抽象名词，词根仍是 jaceo(躺卧)——“与某物相邻而卧的状态”。',
      '同形异义红线：jac = jaceo(躺卧)，非 jacio(投掷)。',
    ],
    frequencyRank: 25000,
    difficulty: 3,
  },
  {
    surface: 'subjacent',
    pos: 'adj',
    cefr: 'C2',
    gloss: '位于下方的，底层的',
    decomposition: [
      { form: 'sub', lemma: 'sub-（在…之下）', type: 'prefix', lang: 'latin', coreImage: '在下' },
      { form: 'jac', lemma: 'jaceo', type: 'root', lang: 'latin', coreImage: '躺卧·横陈' },
      { form: 'ent', lemma: '-ēns/-entis（现在分词形容词后缀）', type: 'suffix', lang: 'latin', coreImage: '处于…状态的' },
    ],
    morphemeGloss:
      'sub-(在下) + jac(躺卧) + -ent(处于…状态的)：躺在下面的 → 位于下方的、底层的',
    mnemonic:
      '地质剖面图里 subjacent(下伏) 的岩层 sub-(在下) 静静躺着——“躺”在更深的地方',
    examples: [
      {
        en: 'The survey identified a layer of limestone subjacent to the coal-bearing stratum.',
        zh: '勘测发现煤层下方有一层石灰岩。',
      },
    ],
    collocations: ['subjacent to something', 'the subjacent rock layer', 'subjacent tissue'],
    synonyms: ['underlying', 'beneath', 'subordinate'],
    cognates: JAC_LIE_COGNATES.filter((s) => s !== 'subjacent'),
    irregularities: [
      '学术语域：subjacent 主要用于地质学、解剖学等书面语，日常英语更常说 underlying 或 beneath；教学时先讲“躺于其下”的意象，再标语域。',
      '同形异义红线：jac = jaceo(躺卧)，非 jacio(投掷)。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'interjacent',
    pos: 'adj',
    cefr: 'C2',
    gloss: '位于中间的，介于其间的',
    decomposition: [
      { form: 'inter', lemma: 'inter-（在…之间）', type: 'prefix', lang: 'latin', coreImage: '之间' },
      { form: 'jac', lemma: 'jaceo', type: 'root', lang: 'latin', coreImage: '躺卧·横陈' },
      { form: 'ent', lemma: '-ēns/-entis（现在分词形容词后缀）', type: 'suffix', lang: 'latin', coreImage: '处于…状态的' },
    ],
    morphemeGloss:
      'inter-(在…之间) + jac(躺卧) + -ent(处于…状态的)：躺在两端之间的 → 位于中间的、介于其间的',
    mnemonic:
      '三明治中间那片芝士 inter-(夹在中间) 躺着(jac)——“躺在两片面包之间”的状态就是 interjacent',
    examples: [
      {
        en: 'The geologist pointed to the interjacent plateau between the two volcanic highlands.',
        zh: '地质学家指向两片火山高地之间的那座中间高原。',
      },
    ],
    collocations: ['interjacent to two points', 'the interjacent layer', 'interjacent position'],
    synonyms: ['intervening', 'intermediate', 'in between'],
    cognates: JAC_LIE_COGNATES.filter((s) => s !== 'interjacent'),
    irregularities: [
      '学术语域：interjacent 是地质学、法学等领域的书面术语，日常英语更常说 intervening 或 in-between；教学时用三明治的“中间层”锚定意象。',
      '同形异义红线：jac = jaceo(躺卧)，非 jacio(投掷)。',
    ],
    frequencyRank: 80000,
    difficulty: 3,
  },
  {
    surface: 'superjacent',
    pos: 'adj',
    cefr: 'C2',
    gloss: '覆盖在上面的，位于上层的',
    decomposition: [
      { form: 'super', lemma: 'super-（在…之上）', type: 'prefix', lang: 'latin', coreImage: '在上' },
      { form: 'jac', lemma: 'jaceo', type: 'root', lang: 'latin', coreImage: '躺卧·横陈' },
      { form: 'ent', lemma: '-ēns/-entis（现在分词形容词后缀）', type: 'suffix', lang: 'latin', coreImage: '处于…状态的' },
    ],
    morphemeGloss:
      'super-(在上) + jac(躺卧) + -ent(处于…状态的)：躺在上面的 → 覆盖在上面的、位于上层的',
    mnemonic:
      '考古现场 superjacent(上覆) 的浮土 super-(在上) 平躺着，把底下的文物盖了个严实',
    examples: [
      {
        en: 'The impermeable shale forms the superjacent layer above the oil-bearing sandstone.',
        zh: '不透水的页岩构成油砂岩上方的上覆层。',
      },
    ],
    collocations: ['superjacent to something', 'the superjacent layer', 'superjacent deposits'],
    synonyms: ['overlying', 'superimposed', 'on top of'],
    cognates: JAC_LIE_COGNATES.filter((s) => s !== 'superjacent'),
    irregularities: [
      '学术语域：superjacent 是地质学、医学等领域的书面术语，日常英语更常说 overlying；教学时与 subjacent(躺在下) 成对记，一上一下同是“躺”。',
      '同形异义红线：jac = jaceo(躺卧)，非 jacio(投掷)。',
    ],
    frequencyRank: 75000,
    difficulty: 3,
  },
];

const JAC_LIE_CLOZE: DraftCloze[] = [
  {
    wordId: 'adjacent',
    sentence:
      'The new café occupies the lot ____ to the old post office on Mill Street.',
  },
  {
    wordId: 'adjacency',
    sentence:
      "Developers prized the property's ____ to the river, though the flood risk was severe.",
  },
  {
    wordId: 'subjacent',
    sentence:
      'Geologists identified a layer of limestone ____ to the coal seam above it.',
  },
  {
    wordId: 'interjacent',
    sentence:
      'The geologist pointed to the ____ plateau, positioned squarely between the two mountain ranges.',
  },
  {
    wordId: 'superjacent',
    sentence:
      'The impermeable shale forms the ____ layer directly above the oil-bearing sandstone.',
  },
];

const JAC_LIE_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'adjacent',
    translation: '那家新开的咖啡馆占用的是米尔街上老邮局旁边的那块地。',
    explanation:
      '空位修饰名词 the lot、位于 to the old post office 之前，需要形容词；occupies 与 on Mill Street 说明两处地点在同一条街上彼此挨着，语义指向“邻近的、毗邻的”。ad-(挨着) + jac(jaceo，躺卧) + -ent(…的) 即躺在旁边的，正是 adjacent。subjacent 要落在下方（sub-），interjacent 要夹在两者之间（inter-），superjacent 要覆盖在上方（super-），而此处只是同街平排挨着，没有上下或夹层关系，三者均不成立。',
  },
  {
    wordId: 'adjacency',
    translation: '开发商看中的是这块地与河流毗邻，尽管洪灾风险很大。',
    explanation:
      '空位是名词所有格 Developers prized the property’s 修饰的中心语、位于 to the river 之前，需要名词；prized 与 though the flood risk was severe 说明这一地理关系本身被当作价值点，语义指向“邻近、毗邻”这一状态。ad-(挨着) + jac(jaceo，躺卧) + -ency(-entia，状态名词) 即与某物相邻而卧的状态，正是 adjacency。本根其余四词（adjacent、subjacent、interjacent、superjacent）皆为形容词，不能作 the property’s 后面的中心名词，词性上即可排除。',
  },
  {
    wordId: 'subjacent',
    translation: '地质学家发现煤层下方有一层石灰岩。',
    explanation:
      '空位修饰名词 a layer of limestone、位于 to the coal seam above it 之前，需要形容词；above it 反向定位了空位所指岩层在煤层之下，Geologists identified 说明这是地层勘测结论，语义指向“位于下方的、底层的”。sub-(在下) + jac(jaceo，躺卧) + -ent(…的) 即躺在下面的，正是 subjacent。adjacent 只表示挨着、不指上下；interjacent 指夹在中间；superjacent 指覆盖在上面，与“煤层下方”的方位相反，三者均不符。',
  },
  {
    wordId: 'interjacent',
    translation: '地质学家指向两片山地正中间的那座高原。',
    explanation:
      '空位修饰名词 plateau、后面紧跟 positioned squarely between the two mountain ranges，需要形容词；between the two 给出明确的“夹在两端之间”的方位，语义指向“位于中间的、介于其间的”。inter-(在…之间) + jac(jaceo，躺卧) + -ent(…的) 即躺在两端之间的，正是 interjacent。adjacent 是紧挨着、不夹在中间；subjacent 在下方；superjacent 在上方，三者都不能表达“夹在两片山地之间”的方位。',
  },
  {
    wordId: 'superjacent',
    translation: '不透水的页岩构成油砂岩正上方的上覆层。',
    explanation:
      '空位修饰名词 layer、位于 directly above the oil-bearing sandstone 之前，需要形容词；above 给出明确的“在上方”的方位，impermeable shale 作为盖层压在储层之上，语义指向“覆盖在上面的、位于上层的”。super-(在上) + jac(jaceo，躺卧) + -ent(…的) 即躺在上面的，正是 superjacent。adjacent 只表示挨着；subjacent 在下方，与 above 方位相反；interjacent 在中间，均不能描述页岩盖在砂岩之上的关系。',
  },
];

const JAC_LIE_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '躺在旁边',
      gloss: 'ad- + iaceo：挨着躺 → 邻近的',
      hook: '共用一堵墙的两家店',
      words: ['adjacent', 'adjacency'],
    },
    {
      sense: '躺在下面',
      gloss: 'sub- + iaceo：在下躺 → 位于下方的',
      hook: '剖面图里更深的岩层',
      words: ['subjacent'],
    },
    {
      sense: '躺在中间',
      gloss: 'inter- + iaceo：在两者间躺 → 介于其间的',
      hook: '三明治正中的那片芝士',
      words: ['interjacent'],
    },
    {
      sense: '躺在上面',
      gloss: 'super- + iaceo：在上躺 → 覆盖在上面的',
      hook: '盖住文物的浮土',
      words: ['superjacent'],
    },
  ],
  memoryHook:
    'jaceo「躺卧」：-jacent 族是一张方位地图——ad- 挨着躺是 adjacent，sub- 躺在下是 subjacent，inter- 躺在中间是 interjacent，super- 躺在上是 superjacent，adjacent 名词化就是 adjacency——五词全是“躺”，前缀决定它躺在哪个方位。',
  analogies: [
    'adjacent 与 interjacent 都含“在旁”，但 adjacent 是“紧挨着的邻居”，interjacent 是“夹在两端之间的中间层”——一个强调贴邻，一个强调隔开两边。',
    'subjacent 与 superjacent 是一上一下的对子：subjacent 躺在下面作底层，superjacent 躺在上面作覆盖层，地质剖面里常成对出现。',
  ],
};

// ─────────────────────────── bal（βάλλω 投石·抛掷） ───────────────────────────

const BAL_COGNATES = ['ballista', 'ballistic', 'parabola', 'symbol', 'problem'] as const;

const BAL_WORDS: DraftWord[] = [
  {
    surface: 'ballista',
    pos: 'n',
    cefr: 'C2',
    gloss: '投石机，弩炮（古代攻城兵器）',
    decomposition: [
      { form: 'ball', lemma: 'βάλλω / βολή / βλῆμα', type: 'root', lang: 'greek', coreImage: '投石·抛掷' },
      { form: 'ista', lemma: '-ιστρα（…的器械·工具）', type: 'suffix', lang: 'greek', coreImage: '器械·工具' },
    ],
    morphemeGloss:
      'ball(βάλλω，投掷) + -ista(-ιστρα，器械名词后缀)：用来“投掷”的器械 → 投石机、弩炮',
    mnemonic:
      '古罗马城墙下，一台 ballista(弩炮) 把巨石 βάλλω(掷) 出去——名字里就写着“掷石的机器”',
    examples: [
      {
        en: "The museum's working replica of a Roman ballista can hurl a stone over two hundred metres.",
        zh: '博物馆那台可操作的罗马弩炮复制品能把石头掷出两百多米。',
      },
    ],
    collocations: ['a Roman ballista', 'operate a ballista', 'ballista stone'],
    synonyms: ['catapult', 'siege engine'],
    cognates: BAL_COGNATES.filter((s) => s !== 'ballista'),
    irregularities: [
      '词源直链：ballista 直接借自拉丁 ballista，拉丁又来自希腊 βαλλίστρα（βάλλω「投掷」），英语保留了 ball- 的“投掷”词干；-ista 是希腊语器械后缀的拉丁化形式。',
      '与 ballistic 的关系：ballistic 是 ballista + -ic 派生的形容词，两词同干。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
  {
    surface: 'ballistic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '弹道的，弹道学的 / 抛射体飞行的',
    decomposition: [
      { form: 'ball', lemma: 'βάλλω / βολή / βλῆμα', type: 'root', lang: 'greek', coreImage: '投石·抛掷' },
      { form: 'istic', lemma: '-ιστικός（与…相关的）', type: 'suffix', lang: 'greek', coreImage: '与…相关的' },
    ],
    morphemeGloss:
      'ball(投掷) + -istic(-ιστικός，与…相关的)：与“被掷出去的飞行”相关的 → 弹道的、弹道学的',
    mnemonic:
      '射击俱乐部墙上挂着“go ballistic(暴怒)”的俚语海报——从“弹道”到“炸毛”，都是被掷出去的那股劲',
    examples: [
      {
        en: "Forensic analysts reconstructed the projectile's ballistic arc from the shell casing to the impact mark.",
        zh: '法医分析师从弹壳到撞击痕迹重建了射弹的弹道弧线。',
      },
    ],
    collocations: ['ballistic missile', 'ballistic trajectory', 'go ballistic (informal, become furious)'],
    synonyms: ['projectile-related', 'trajectory-related'],
    cognates: BAL_COGNATES.filter((s) => s !== 'ballistic'),
    irregularities: [
      '派生链：ballistic 由 ballista(弩炮) + -ic 构成，本义“与弩炮抛射相关的”，后专指弹道学；习语 go ballistic「暴怒」是 20 世纪俚语，字面“进入弹道状态”，教学时单列语域。',
      '词干一致性：ball- 在 ballista 与 ballistic 中同为 βάλλω 的词干。',
    ],
    frequencyRank: 20000,
    difficulty: 3,
  },
  {
    surface: 'parabola',
    pos: 'n',
    cefr: 'B2',
    gloss: '抛物线',
    decomposition: [
      { form: 'para', lemma: 'παρά（在…旁边）', type: 'prefix', lang: 'greek', coreImage: '旁边' },
      { form: 'bol', lemma: 'βάλλω / βολή / βλῆμα', type: 'root', lang: 'greek', coreImage: '投石·抛掷' },
      { form: 'a', lemma: '-α（名词后缀）', type: 'suffix', lang: 'greek', coreImage: '名词' },
    ],
    morphemeGloss:
      'para-(在旁边) + bol(βάλλω，投掷、放置) + -a(名词)：把图形“掷到旁边”与基准线并排比拟 → 抛物线（圆锥曲线，因这种“并排比拟”的作图法得名）',
    mnemonic:
      '抛物线的形状恰好是投掷物的飞行弧，但它的名字来自“把图形掷到旁边并排比拟”的作图法——bol 这个“掷”字两头都占了',
    examples: [
      {
        en: "The archer studied how wind resistance bends the arrow's path away from a perfect parabola.",
        zh: '弓箭手研究风阻如何让箭的轨迹偏离标准的抛物线。',
      },
    ],
    collocations: ['a parabolic curve', 'trace a parabola', 'the equation of a parabola'],
    synonyms: ['parabolic curve'],
    cognates: BAL_COGNATES.filter((s) => s !== 'parabola'),
    irregularities: [
      'root-teaching-required：parabola 是 βάλλω「投掷」根 B2 数学锚点——para-(在旁) + bol(掷) 即“掷到旁边并排比拟”，学生由此看到 βάλλω 的 bol 词干不仅在 ballista/ballistic 里，也在数学名词 parabola、日常名词 symbol、problem 里，是本根跨学科的桥头堡。',
      '词源辨正：παραβολή 本义“并列、比拟”（παραβάλλω = 往旁边掷/放），数学上因“把矩形并排应用于直线”的作图法得名；现代“抛物线=抛体轨迹”的联系是形状巧合，非得名原因。',
      '拼写边界：-bola 不是 ballista 的 ball-，而是 βολή 的 bol- 词干。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'symbol',
    pos: 'n',
    cefr: 'B2',
    gloss: '符号，象征',
    decomposition: [
      { form: 'sym', lemma: 'σύν（共同、一起）', type: 'prefix', lang: 'greek', coreImage: '一起' },
      { form: 'bol', lemma: 'βάλλω / βολή / βλῆμα', type: 'root', lang: 'greek', coreImage: '投石·抛掷' },
    ],
    morphemeGloss:
      'sym-(σύν，共同、一起，b 前同化为 sym-) + bol(βάλλω，掷)：把两半凭证掷到一起相合 → 符号、象征（两半对上才算数）',
    mnemonic:
      '古代客人与主人各持一块刻痕相同的木牌，两半 symbol(符号) 掷到一起严丝合缝——“对得上”的那一下，就是 symbol 的本义',
    examples: [
      {
        en: 'The olive branch has become a symbol of peace in diplomatic cartoons worldwide.',
        zh: '橄榄枝已成为世界各国外交漫画中和平的象征。',
      },
    ],
    collocations: ['a symbol of something', 'national symbol', 'traffic symbol'],
    synonyms: ['sign', 'emblem', 'token'],
    cognates: BAL_COGNATES.filter((s) => s !== 'symbol'),
    irregularities: [
      'root-teaching-required：symbol 是 βάλλω「投掷」根 B2 日常锚点——sym-(一起) + bol(掷) 即“掷到一起相合”，学生由此把“投掷”与“对合凭证”的日常经验连起来，再看 parabola(掷到旁)、problem(掷到前) 就能读出 βάλλω 词干随前缀换位。',
      '同化标注：σύν 在双唇音 b 前同化为 συμ-，英语词面写 sym-，lemma 回指 σύν。',
      '词源实相：σύμβολον 原指“对半劈开、各执一半、合则为信”的凭证牌，引申为“凭以推断的标记”→ 符号、象征。',
    ],
    frequencyRank: 3200,
    difficulty: 2,
  },
  {
    surface: 'problem',
    pos: 'n',
    cefr: 'B2',
    gloss: '问题，难题',
    decomposition: [
      { form: 'pro', lemma: 'πρό（在…之前）', type: 'prefix', lang: 'greek', coreImage: '在前' },
      { form: 'blem', lemma: 'βάλλω / βολή / βλῆμα', type: 'root', lang: 'greek', coreImage: '投石·抛掷' },
    ],
    morphemeGloss:
      'pro-(πρό，在前) + blem(βλῆμα，被掷出之物)：掷到人前面挡路的东西 → 问题、难题',
    mnemonic:
      '过独木桥时前面横着一根原木 pro-(在前) blema(掷来的障碍)——挡在前头的那根，就是 problem(问题)',
    examples: [
      {
        en: 'The engineers treated the leaking joint not as a nuisance but as a safety problem.',
        zh: '工程师们没把漏接头当成麻烦，而是当成一个安全问题。',
      },
    ],
    collocations: ['a serious problem', 'solve a problem', 'problem with something'],
    synonyms: ['difficulty', 'issue', 'obstacle'],
    cognates: BAL_COGNATES.filter((s) => s !== 'problem'),
    irregularities: [
      'root-teaching-required：problem 是 βάλλω「投掷」根 B2 日常锚点——pro-(在前) + blem(βλῆμα，掷出之物) 即“掷到人前的障碍”，学生由此理解“问题=挡在前头的东西”，再看 parabola(掷到旁)、symbol(掷到一起) 就能读出 βάλλω 词干的方位分化。',
      '词干辨析：problem 的 -blem 对应 βλῆμα（被掷之物），不是 βολή 的 -bol；三词干 bol/bal/blem 同属 βάλλω 一家，教学时按词面拆认。',
      '同形提示：problem 与 programme/program 同为 pro- 开头但不同根，后者是希腊 πρόγραμμα（写在前面之物）。',
    ],
    frequencyRank: 1500,
    difficulty: 1,
  },
];

const BAL_CLOZE: DraftCloze[] = [
  {
    wordId: 'ballista',
    sentence:
      "The museum's reconstruction of the Roman ____ could hurl a stone nearly half a kilogram.",
  },
  {
    wordId: 'ballistic',
    sentence:
      "Investigators recovered fragments from the impact site to reconstruct the projectile's ____ path.",
  },
  {
    wordId: 'parabola',
    sentence:
      "The physics teacher sketched the ____ traced by the ball's arc from release to landing.",
  },
  {
    wordId: 'symbol',
    sentence:
      "The company's new logo was meant to serve as a ____ of the founders' commitment to recycling.",
  },
  {
    wordId: 'problem',
    sentence:
      'The engineers treated the leaking joint not as a minor irritation but as a serious ____.',
  },
];

const BAL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'ballista',
    translation: '博物馆那台罗马投石机的复制品能把近半公斤的石头掷出去。',
    explanation:
      '空位是介词 of 之后、Roman 修饰的单数名词；reconstruction 与 could hurl a stone 说明这是一件被复原、可操作的古代抛石兵器，语义指向“投石机、弩炮”。ball(βάλλω，投掷) + -ista(器械名词) 即“用来投掷的器械”，正是 ballista。parabola 是数学曲线，symbol 是符号，problem 是问题，三者都不是能 hurl a stone 的实体器械，词性虽同为名词但语义完全不搭。',
  },
  {
    wordId: 'ballistic',
    translation: '调查人员从撞击点回收碎片，以重建射弹的弹道路径。',
    explanation:
      '空位修饰名词 path、位于 the projectile’s 之后，需要形容词；recovered fragments from the impact site 与 to reconstruct 说明要复原的是射弹离膛后的飞行轨迹，语义指向“弹道的”。ball(βάλλω，投掷) + -istic(与…相关的) 即“与被掷出后的飞行相关的”，正是 ballistic。本根其余四词（ballista、parabola、symbol、problem）皆为名词，不能修饰 path，词性上即可排除。',
  },
  {
    wordId: 'parabola',
    translation: '物理老师画出了球从出手到落地所划出的那条抛物线。',
    explanation:
      '空位是 sketched 的宾语、单数名词；traced by the ball’s arc from release to landing 说明要命名的是投掷物飞行划出的理想曲线，The physics teacher 把语境锁定在数学/物理课堂，语义指向“抛物线”。para-(在旁边) + bol(βάλλω，掷、放) 即“把图形掷到旁边并排比拟”，数学上由此得名的圆锥曲线正是 parabola。ballista 是弩炮、symbol 是符号、problem 是问题，三者都不是可被球的弧线“traced”的几何曲线，语义上均可排除。',
  },
  {
    wordId: 'symbol',
    translation: '公司的新标志意在成为创始人投身回收事业的象征。',
    explanation:
      '空位是 serve as 之后的表语、单数名词；of the founders’ commitment to recycling 说明标志要代表一个抽象承诺，The company’s new logo 说明载体是一枚图形标记，语义指向“符号、象征”。sym-(σύν，一起) + bol(βάλλω，掷) 即“两半掷到一起相合”的凭证，引申为代表某物的标记，正是 symbol。ballista 是弩炮、parabola 是抛物线、problem 是问题，三者都不能作 serve as 的表语表示“代表承诺”，语义上均可排除。',
  },
  {
    wordId: 'problem',
    translation: '工程师们没把漏接头当成小麻烦，而是当成一个严重的安全问题。',
    explanation:
      '空位是 as 之后、serious 修饰的单数名词；treated...not as a minor irritation but as a serious 说明要把同一现象从“小麻烦”升级为“需认真对待的事”，leaking joint 给出具体隐患，语义指向“问题、难题”。pro-(在前) + blem(βλῆμα，被掷出之物) 即掷到人前挡路的东西，正是 problem。ballista 是弩炮、parabola 是抛物线、symbol 是符号，三者都不能与 serious 搭配表示需要处理的隐患，语义上均可排除。',
  },
];

const BAL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '投掷器械',
      gloss: 'βαλλίστρα：用来投掷的机器',
      hook: '城下轰鸣的弩炮',
      words: ['ballista', 'ballistic'],
    },
    {
      sense: '掷到旁边',
      gloss: 'para- + ballein：把图形掷到旁边相比拟',
      hook: '篮球的飞行弧线',
      words: ['parabola'],
    },
    {
      sense: '掷到一起',
      gloss: 'syn- + ballein：两半掷到一起相合',
      hook: '合二为一的对牌',
      words: ['symbol'],
    },
    {
      sense: '掷到前面',
      gloss: 'pro- + ballein：掷到人前挡路',
      hook: '横在独木桥上的原木',
      words: ['problem'],
    },
  ],
  memoryHook:
    'βάλλω「投石·抛掷」：ball- 掷出去是 ballista/ballistic，para- 掷到旁边是 parabola，sym- 掷到一起是 symbol，pro- 掷到前面是 problem——bol/bal/blem 是同一“掷”在不同前缀下的变体，前缀决定它落在哪个方位。',
  analogies: [
    'symbol 与 problem 是 βάλλω 的合与挡：symbol 把两半掷到一起，合上了就作数；problem 把东西掷到人前，挡住了去路就成难题。',
    'ballista 与 ballistic 是器械与属性：ballista 是那台掷石的机器，ballistic 是与“被掷出后的飞行”相关的性质，一物一性。',
  ],
};

// ─────────────────────────── st（ἵστημι 扶起·竖立） ───────────────────────────

const ST_COGNATES = ['static', 'stasis', 'ecstasy', 'apostasy', 'episteme'] as const;

const ST_WORDS: DraftWord[] = [
  {
    surface: 'static',
    pos: 'adj',
    cefr: 'B2',
    gloss: '静止的，静态的 / 不变的',
    decomposition: [
      { form: 'sta', lemma: 'ἵστημι', type: 'root', lang: 'greek', coreImage: '扶起·竖立' },
      { form: 'tic', lemma: '-τικός（与…相关的）', type: 'suffix', lang: 'greek', coreImage: '与…相关的' },
    ],
    morphemeGloss:
      'sta(ἵστημι，使站立) + -tic(-τικός，与…相关的)：与“站定不动”相关的 → 静止的、静态的',
    mnemonic:
      '拍摄夜景时三脚架必须 static(静止)——相机站(ista) 定了，光才不会糊',
    examples: [
      {
        en: 'The camera had to remain perfectly static while the long exposure captured the light trails.',
        zh: '长曝光记录光轨时，相机必须保持完全静止。',
      },
    ],
    collocations: ['a static image', 'static pressure', 'remain static'],
    synonyms: ['stationary', 'motionless', 'unchanging'],
    antonyms: ['dynamic', 'moving', 'changing'],
    cognates: ST_COGNATES.filter((s) => s !== 'static'),
    irregularities: [
      'root-teaching-required：static 是 ἵστημι「扶起·竖立」根 B2 入口——sta(站立) + -tic(…的) 即“站定不动”，学生由此抓住 ἵστημι 的 sta 词干，再看 stasis(站住的状态)、ecstasy(站出去)、apostasy(站开去)、episteme(站上去而知) 就能按前缀读方向。',
      '同形异义红线（跨组）：本根 st = 希腊 ἵστημι（使站立），与 group-32 的 st-stand = 拉丁 sto（自行站立）词面同为 st 但异源异义——前者是“被扶起”，后者是“自己站着”，lemma 与 coreImage 各归各家，cognates 不跨族。',
      '语义反转：static 由“站立”义经“站定”引申为“不动、静止”，注意与 stable(稳定的，拉丁 stāre) 区分。',
    ],
    frequencyRank: 4800,
    difficulty: 2,
  },
  {
    surface: 'stasis',
    pos: 'n',
    cefr: 'C2',
    gloss: '停滞，静止 / 对立僵持',
    decomposition: [
      { form: 'sta', lemma: 'ἵστημι', type: 'root', lang: 'greek', coreImage: '扶起·竖立' },
      { form: 'sis', lemma: '-σις（…的行为·状态名词）', type: 'suffix', lang: 'greek', coreImage: '行为·状态' },
    ],
    morphemeGloss:
      'sta(站立) + -sis(-σις，…的状态名词)：站住不动的状态 → 停滞，静止；各方站定不退 → 对立僵持',
    mnemonic:
      '谈判桌两边都 stasis(僵持) 了——谁也不肯先挪一步，会议室里的空气“站”住了',
    examples: [
      {
        en: 'After the walkout, the talks drifted into stasis for nearly three months.',
        zh: '一方退出谈判后，会谈陷入了近三个月的停滞。',
      },
    ],
    collocations: ['political stasis', 'a state of stasis', 'social stasis'],
    synonyms: ['standstill', 'deadlock', 'gridlock'],
    cognates: ST_COGNATES.filter((s) => s !== 'stasis'),
    irregularities: [
      '词干直链：stasis 借自新拉丁，源自希腊 στάσις（ἵστημι 的名词形式，即“站立、停驻”），英语保留 sta- 词干与 -sis 状态名词尾。',
      '医学义项：stasis 在医学里指体液“郁积、停滞”（venous stasis 静脉淤滞），与通用“停滞”义同源。',
      '同形异义红线：st = ἵστημι，非拉丁 sto。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
  {
    surface: 'ecstasy',
    pos: 'n',
    cefr: 'B2',
    gloss: '狂喜，陶醉 / 入迷状态',
    decomposition: [
      { form: 'ec', lemma: 'ἐκ-（向外、出）', type: 'prefix', lang: 'greek', coreImage: '向外·出' },
      { form: 'sta', lemma: 'ἵστημι', type: 'root', lang: 'greek', coreImage: '扶起·竖立' },
      { form: 'sy', lemma: '-σις（…的状态名词）', type: 'suffix', lang: 'greek', coreImage: '状态' },
    ],
    morphemeGloss:
      'ec-(ἐκ-，向外) + sta(站立) + -sy(-σις，状态)：站出自身之外的状态 → 狂喜、陶醉（灵魂“站”出躯壳）',
    mnemonic:
      '听到偶像出场的瞬间，粉丝 ecstasy(狂喜) 到忘了自己站在哪——“站”出了身体，魂儿先冲上去了',
    examples: [
      {
        en: 'The crowd was in ecstasy when the hometown striker scored in the final minute.',
        zh: '当本队前锋在最后一分钟进球时，全场观众欣喜若狂。',
      },
    ],
    collocations: ['in ecstasy', 'sheer ecstasy', 'ecstasy of relief'],
    synonyms: ['rapture', 'elation', 'euphoria'],
    cognates: ST_COGNATES.filter((s) => s !== 'ecstasy'),
    irregularities: [
      'root-teaching-required：ecstasy 是 ἵστημι 根 B2 情绪锚点——ec-(出) + sta(站) + -sy(状态) 即“站出自身之外”，学生由此看到 ἵστημι 不只造“静止”词，还造“失控的情绪”词，是本根从物理位移跨到心理状态的跳板。',
      '词源直链：希腊 ἔκστασις 来自 ἐξίστημι（ἐκ + ἵστημι，“使站出、使移位”），本义“心神移出常态”，引申为极度喜悦。',
      '药名警示：街头毒品 MDMA 俗称 ecstasy，与本词同形，教学时按语境区分，不在词条内展开。',
      '同形异义红线：st = ἵστημι，非拉丁 sto。',
    ],
    frequencyRank: 8500,
    difficulty: 2,
  },
  {
    surface: 'apostasy',
    pos: 'n',
    cefr: 'C1',
    gloss: '背教，叛教 / 变节，背弃信念',
    decomposition: [
      { form: 'apo', lemma: 'ἀπό（离开、从）', type: 'prefix', lang: 'greek', coreImage: '离开·从' },
      { form: 'sta', lemma: 'ἵστημι', type: 'root', lang: 'greek', coreImage: '扶起·竖立' },
      { form: 'sy', lemma: '-σις（…的行为·状态名词）', type: 'suffix', lang: 'greek', coreImage: '行为·状态' },
    ],
    morphemeGloss:
      'apo-(离开) + sta(站立、所属的阵营) + -sy(行为状态)：从原本站立的阵营走开 → 背教、变节',
    mnemonic:
      '修士 apostasy(叛教) 时，就像从原本站立(apo 离开 + sta 站) 的队伍里退到门外——队伍没动，是他挪了脚',
    examples: [
      {
        en: "The theologian documented the bishop's apostasy from the doctrines he had defended for decades.",
        zh: '那位神学家记录了主教背弃他数十年来所捍卫的教义的过程。',
      },
    ],
    collocations: ['act of apostasy', 'charge of apostasy', 'apostasy from a faith'],
    synonyms: ['defection', 'renunciation', 'desertion'],
    cognates: ST_COGNATES.filter((s) => s !== 'apostasy'),
    irregularities: [
      '词源直链：apostasy 借自拉丁 apostasia，源自希腊 ἀποστασία（ἀφίστημι = ἀπό + ἵστημι，“从某处站开”），本义“脱离、反叛”，后专指背弃宗教信仰。',
      '语义扩展：apostasy 从宗教“叛教”扩展到政治、学术“变节、背离原立场”，仍保留“从原本站立处走开”的意象。',
      '同形异义红线：st = ἵστημι，非拉丁 sto。',
    ],
    frequencyRank: 22000,
    difficulty: 3,
  },
  {
    surface: 'episteme',
    pos: 'n',
    cefr: 'C2',
    gloss: '知识，认知体系（哲学术语）',
    decomposition: [
      { form: 'epi', lemma: 'ἐπί（在…之上）', type: 'prefix', lang: 'greek', coreImage: '在上' },
      { form: 'sta', lemma: 'ἵστημι', type: 'root', lang: 'greek', coreImage: '扶起·竖立' },
      { form: 'me', lemma: '-μη（…的能力·知识名词）', type: 'suffix', lang: 'greek', coreImage: '能力·知识' },
    ],
    morphemeGloss:
      'epi-(在…之上) + sta(站立) + -me(-μη，能力名词)：稳稳站定其上的那种把握 → 知识、知识体系',
    mnemonic:
      '哲学系黑板上 episteme(知识型) 被圈了三圈——“站”在确证之上的那块地基，福柯说每个时代都有一块',
    examples: [
      {
        en: 'Foucault argued that each historical period is governed by a distinct episteme that shapes what counts as knowledge.',
        zh: '福柯认为，每个历史时期都受一种独特的知识型支配，它决定了什么才算知识。',
      },
    ],
    collocations: ['the episteme of an era', 'Western episteme', 'shifts in episteme'],
    synonyms: ['body of knowledge', 'knowledge framework'],
    cognates: ST_COGNATES.filter((s) => s !== 'episteme'),
    irregularities: [
      '词源引文层级警示：data/cache/etymology.json 中 episteme 的引文仅给出词条级来源（borrowed from Greek ἐπιστήμη “knowledge”），未展开 ἐπί + ἵστημι 的内部拆分；本卡的 epi + sta + me 拆法依据 ἐπιστήμη ← ἐπίσταμαι(我站上去而知) ← ἐπί + ἵστημι 的通行教学分析，标 needs-review，待 B 核验确认。',
      '语域与人物：episteme 是哲学（尤其福柯）术语，指一个时代使知识成为可能的先验框架，日常英语罕用；与 epistemology(认识论) 同源但层级不同——前者是“知识型”，后者是“关于知识的哲学研究”。',
      '同形异义红线：st = ἵστημι，非拉丁 sto。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
];

const ST_CLOZE: DraftCloze[] = [
  {
    wordId: 'static',
    sentence:
      'The camera had to remain perfectly ____ while the exposure ran for several seconds.',
  },
  {
    wordId: 'stasis',
    sentence:
      'Negotiations sank into complete ____ after both delegations walked out of the room.',
  },
  {
    wordId: 'ecstasy',
    sentence:
      "The crowd's ____ reached a fever pitch when the hometown team scored in the final minute.",
  },
  {
    wordId: 'apostasy',
    sentence:
      "The theologian's book traces the bishop's gradual ____ from the doctrines he had defended for decades.",
  },
  {
    wordId: 'episteme',
    sentence:
      'Foucault argued that each historical period is governed by a distinct ____ that shapes what counts as knowledge.',
  },
];

const ST_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'static',
    translation: '曝光持续数秒期间，相机必须保持完全静止。',
    explanation:
      '空位位于系动词 remain 之后，需要形容词作表语；while the exposure ran for several seconds 说明曝光期间相机不能有一丝晃动，The camera 与 perfectly 给出明确的物理状态要求，语义指向“静止的”。sta(ἵστημι，使站立) + -tic(与…相关的) 即“站定不动的”，正是 static。本根其余四词（stasis、ecstasy、apostasy、episteme）皆为名词，不能作 remain 的表语，词性上即可排除。',
  },
  {
    wordId: 'stasis',
    translation: '双方代表都离场后，谈判陷入了完全的停滞。',
    explanation:
      '空位是介词 into 之后、与 complete 连用的单数名词；after both delegations walked out of the room 与 Negotiations sank 说明谈判停摆，语义指向“停滞、僵持”。sta(ἵστημι，站立) + -sis(-σις，状态名词) 即“站住不动的状态”，正是 stasis。ecstasy 是狂喜、apostasy 是叛教、episteme 是知识体系，三者都不能被 complete 修饰且与谈判停摆的语境呼应，语义上均可排除。',
  },
  {
    wordId: 'ecstasy',
    translation: '当本队在最后一分钟进球时，全场观众的狂喜达到了顶点。',
    explanation:
      '空位是名词所有格 The crowd’s 修饰的中心语、单数名词；reached a fever pitch 与 scored in the final minute 说明情绪被进球推到极高点，语义指向“狂喜、陶醉”。ec-(ἐκ-，向外) + sta(站立) + -sy(-σις，状态) 即“站出自身之外”的状态，正是 ecstasy。stasis 是停滞、与 fever pitch 相反；apostasy 是叛教；episteme 是知识体系，三者都不能被 the crowd’s 修饰且与进球时刻的狂热呼应，语义上均可排除。',
  },
  {
    wordId: 'apostasy',
    translation: '那位神学家的书记述了主教逐渐背弃他数十年来所捍卫的教义的过程。',
    explanation:
      '空位是 traces 之后的宾语、单数名词；the bishop’s 修饰它，from the doctrines he had defended for decades 说明这位主教从自己长期坚守的立场上走开，gradual 说明是渐进的背离，语义指向“背教、变节”。apo-(离开) + sta(站立的阵营) + -sy(行为状态) 即从原本站立的阵营走开，正是 apostasy。stasis 是停滞；ecstasy 是狂喜；episteme 是知识体系，三者都不能被 the bishop’s 修饰且与 from the doctrines 搭配表示放弃原有信仰，语义上均可排除。',
  },
  {
    wordId: 'episteme',
    translation: '福柯认为，每个历史时期都受一种独特的知识型支配，它决定了什么才算知识。',
    explanation:
      '空位是 governed by 之后的单数名词；Foucault 与 each historical period 锁定哲学史语境，that shapes what counts as knowledge 说明这个东西决定一个时代知识的可能性边界，语义指向“知识型”。epi-(在上) + sta(站立) + -me(-μη，能力名词) 即稳稳站定其上的那种把握，引申为一个时代知识的先验框架，正是 episteme。stasis 是停滞、ecstasy 是狂喜、apostasy 是叛教，三者都不能支配一个时代的知识边界，语义上均可排除。',
  },
];

const ST_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '站定不动',
      gloss: 'ἵστημι + -τικός：站住 → 静止的；στάσις：站住的状态 → 停滞',
      hook: '长曝光下的三脚架',
      words: ['static', 'stasis'],
    },
    {
      sense: '站出自身之外',
      gloss: 'ek- + histēmi：站出躯壳 → 狂喜',
      hook: '进球瞬间忘我的欢呼',
      words: ['ecstasy'],
    },
    {
      sense: '从阵营走开',
      gloss: 'apo- + histēmi：离开原本的站立处 → 背叛、叛教',
      hook: '退到队伍门外的修士',
      words: ['apostasy'],
    },
    {
      sense: '站上去而知',
      gloss: 'epi- + histēmi：稳稳站定其上 → 知识、知识型',
      hook: '黑板上圈了三圈的 episteme',
      words: ['episteme'],
    },
  ],
  memoryHook:
    'ἵστημι「扶起·竖立」：sta 站住就是 static(静止)与 stasis(停滞)，ec- 站出去就是 ecstasy(狂喜)，apo- 站开去就是 apostasy(叛教)，epi- 站上去就是 episteme(知识型)——五词都是“站”，前缀决定它站出、站开还是站上。',
  analogies: [
    'ecstasy 与 apostasy 是 ἵστημι 的两种出走：ecstasy 是“站出躯壳”的狂喜——人还在，魂儿先飘了；apostasy 是“站出阵营”的背叛——立场换了，人也挪了。',
    'static 与 stasis 是形容词与名词的同一状态：static 描摹“静止的”性质，stasis 命名“停滞”这一状态本身，一词两层。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'tend',
    words: TEND_WORDS,
    cloze: TEND_CLOZE,
    clozeNotes: TEND_CLOZE_NOTES,
    rootMemory: TEND_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 1136–1141），无 fallback；tendo 绷紧的弦，五词共用一根弦、前缀定方向；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'jac',
    words: JAC_WORDS,
    cloze: JAC_CLOZE,
    clozeNotes: JAC_CLOZE_NOTES,
    rootMemory: JAC_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词 2 harvest + 3 fallback（project/inject/reject，台账 lines 1142–1147）；jacio 投掷族，与 jac-lie 躺卧族同形异源，不互列 cognates；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'jac-lie',
    words: JAC_LIE_WORDS,
    cloze: JAC_LIE_CLOZE,
    clozeNotes: JAC_LIE_CLOZE_NOTES,
    rootMemory: JAC_LIE_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 1148–1153），无 fallback；jaceo 躺卧族（-jacent 方位罗盘），与 jac 投掷族同形异源，不互列 cognates；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'bal',
    words: BAL_WORDS,
    cloze: BAL_CLOZE,
    clozeNotes: BAL_CLOZE_NOTES,
    rootMemory: BAL_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词 2 harvest + 3 fallback（parabola/symbol/problem，台账 lines 1154–1159）；βάλλω 投石族，bol/bal/blem 三词干同源；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'st',
    words: ST_WORDS,
    cloze: ST_CLOZE,
    clozeNotes: ST_CLOZE_NOTES,
    rootMemory: ST_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 1160–1165），无 fallback；希腊 ἵστημι 扶起·竖立族，与 group-32 拉丁 sto 站立族同形异源，lemma/coreImage 各归各家；episteme 拆解待 B 核验；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-31',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-04',
  note: 'D15 M4 wave-5 组起草：tend/jac/jac-lie/bal/st',
};
