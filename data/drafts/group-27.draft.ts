import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-5 组草稿 group-27：
 * caed（caedo / caesus 砍伐·杀）· the（τίθημι / θετός / θετικός 放置·摆定）·
 * the-god（θεός 神明·神性）· domin（dominus / domus 主宰·统治）·
 * arch（ἄρχω / ἄρχων / ἀρχή 统治·起始）。
 *
 * 硬边界（本组核心）：
 * - 同形异义两根 the / the-god 拼写重叠（theo-/thes- 相近），按 coreImage 严格分家：
 *   放置族（thesis / synthesis / hypothesis / theme / antithesis）全部回指 τίθημι「放置·摆定」；
 *   神明族（theology / atheism / theocracy / monotheism / theogony）全部回指 θεός「神明·神性」。
 *   两族互不列 cognates，decomposition lemma 不得互串——thesis 的 thes 来自「摆下论断」，
 *   theology 的 theo- 来自「神」，形近而异源。
 * - caed 全根为 claude-fallback（机械池 0/5），5 词全部依 originForm caedo/caesus「砍·杀」补选：
 *   decide（de+caedere 切断→决断）、precise（prae+caesus 切中→精确）、concise（con+caesus 切短）、
 *   caesura（caes- 切口→诗行顿歇）、suicide（sui+caedere 自戕）；词干变体 cid/cis/caes 全部回指。
 * - arch = 统治·起始两向同出 ἄρχω/ἀρχή：monarch / monarchy 是「一人掌权」，anarchy 是「无人掌权」，
 *   architect（archi-「统领」+ τέκτων「建造」）走「首要」向，archetype（ἀρχή「起始」+ τύπος「样式」）
 *   走「源头」向；-tect / -type 在本卡只作后缀，不另立词根。
 * - domin 同出 dominus「主人·主宰」：dominate / domineer 是「当主人」的两个动词方向
 *   （压场 vs 专横压人），dominant / dominion / domination 分别是形容、属地、行为状态。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行（lines 1015–1044）：
 * caed 5 词 origin=claude-fallback（FALLBACK_ROOTS 已登记理由），其余 20 词 origin=harvest。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 670 词（data/batches/index 的 ALL_WORDS）∪ 本组 25 词；
 * wave-5 其他组（27–32 中非本组）尚未落盘，越池即 error。
 * 本组 5 根在已落盘 670 词中均无同根词条，故各词 cognates
 * 只取本根 5 词内的其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── caed（caedo / caesus 砍伐·杀） ───────────────────────────

const CAED_COGNATES = ['decide', 'precise', 'concise', 'caesura', 'suicide'] as const;

const CAED_WORDS: DraftWord[] = [
  {
    surface: 'decide',
    pos: 'v',
    cefr: 'B2',
    gloss: '决定，作出抉择',
    decomposition: [
      { form: 'de', lemma: 'de-（向下·切离）', type: 'prefix', lang: 'latin', coreImage: '向下·切离' },
      { form: 'cid', lemma: 'caedo / caedere（砍·切）', type: 'root', lang: 'latin', coreImage: '砍伐·杀' },
      { form: 'e', lemma: '-ere（不定式词尾 -e）', type: 'suffix', lang: 'latin', coreImage: '动作收束' },
    ],
    morphemeGloss:
      'de-(切下、彻底了断) + cid(砍) + -e(不定式词尾)：把纠缠在一起的几条路一刀砍断、只留一条 → 决定，下决心',
    mnemonic:
      '岔路口的路牌被藤条缠死，向导拔出砍刀 de(向下) cid(砍) 掉最后一根藤，藤一断，能走的路只剩一条——他就当场 decide',
    examples: [
      {
        en: 'The committee will decide next Thursday which of the two proposals deserves the grant.',
        zh: '委员会将在下周四决定这两份申请中哪一份值得资助。',
      },
    ],
    collocations: ['decide on a date', 'decide the outcome', 'finally decide to leave'],
    synonyms: ['choose', 'determine', 'make up one’s mind'],
    antonyms: ['waver', 'hesitate'],
    cognates: CAED_COGNATES.filter((s) => s !== 'decide'),
    irregularities: [
      'root-teaching-required：decide 是 caed「砍伐·杀」根 B2 入口——de(切离) + cid(砍) 把“决定”还原成“把选项砍剩一个”，学生由此抓住 decide = 一刀砍断犹豫，再进 precise(切中) / concise(切短) 就有共同抓手。',
      '词形注记：decide 拼作 -cide（cid + 不定式词尾 e，s 在元音前浊化为 z 音），与 suicide / homicide 的 -cide「杀害」是同一 cid 词干；教学时用“砍剩一个 = 决定”与“杀掉一个 = 杀害”两幅画面分开。',
    ],
    frequencyRank: 700,
    difficulty: 1,
  },
  {
    surface: 'precise',
    pos: 'adj',
    cefr: 'B2',
    gloss: '精确的，丝毫不差的',
    decomposition: [
      { form: 'prae', lemma: 'prae-（在前·预先）', type: 'prefix', lang: 'latin', coreImage: '在前·预先' },
      { form: 'cis', lemma: 'caedo / praecīdere（砍·切）', type: 'root', lang: 'latin', coreImage: '砍伐·杀' },
      { form: 'e', lemma: '-us / -e（分词形容词词尾的英语写法）', type: 'suffix', lang: 'latin', coreImage: '成品状态' },
    ],
    morphemeGloss:
      'prae-(在前、预先) + cis(切) + -e(分词形容词尾)：下刀前就把每一刀的边界切在最靠前的位置上 → 精确的，不差分毫的',
    mnemonic:
      '面包师傅先在整条面团上 prae(提前) 拉线标记、再沿线 cis(切) 下刀，每块误差不到一毫米——标签上印着“每块精确 120 克”',
    examples: [
      {
        en: 'The surveyor recorded the property line at a precise coordinate before the builders broke ground.',
        zh: '建筑队破土动工前，测量员把地界记在了一个精确的坐标上。',
      },
    ],
    collocations: ['a precise measurement', 'to be precise', 'precise instructions'],
    synonyms: ['exact', 'accurate', 'meticulous'],
    antonyms: ['vague', 'approximate'],
    cognates: CAED_COGNATES.filter((s) => s !== 'precise'),
    irregularities: [
      'root-teaching-required：precise 是 caed「砍伐·杀」根 B2 入口——prae(在前) + cis(切) 把“精确”还原成“每一刀都预先切在准线上”，学生由此抓住 precise = 切口齐准，再进 concise(切短) / caesura(切口) 就有共同抓手。',
      '词形注记：precise 源自拉丁 praecīsus（praecīdere「在前切开」的完成被动分词），经古法语 précis 进入英语，故词面是 -cise 而非 -cide；precise 与 précis（摘要）是同源双式词。',
      '拼写变体：-ize/-ise 口径不影响本词，precise 为形容词，无动词拼写分歧。',
    ],
    frequencyRank: 1600,
    difficulty: 2,
  },
  {
    surface: 'concise',
    pos: 'adj',
    cefr: 'C1',
    gloss: '简洁的，言简意赅的',
    decomposition: [
      { form: 'con', lemma: 'con-（彻底·一并）', type: 'prefix', lang: 'latin', coreImage: '彻底·一并' },
      { form: 'cis', lemma: 'caedo / concīdere（砍·切）', type: 'root', lang: 'latin', coreImage: '砍伐·杀' },
      { form: 'e', lemma: '-us / -e（分词形容词词尾的英语写法）', type: 'suffix', lang: 'latin', coreImage: '成品状态' },
    ],
    morphemeGloss:
      'con-(彻底、整段) + cis(切) + -e(分词形容词尾)：把多余的话整段切掉，只留必要部分 → 简洁的，言简意赅的',
    mnemonic:
      '编辑拿红笔 con(整段) cis(切) 掉演讲稿的第三页，讲稿从十分钟压到三分钟，台下反而听得更明白——这稿子够 concise',
    examples: [
      {
        en: 'Her concise summary of the accident report fit on a single page and left nothing essential out.',
        zh: '她对事故报告的简洁摘要只有一页，却没漏掉任何要点。',
      },
    ],
    collocations: ['a concise account', 'concise and to the point', 'a concise set of rules'],
    synonyms: ['succinct', 'terse', 'brief'],
    antonyms: ['verbose', 'long-winded'],
    cognates: CAED_COGNATES.filter((s) => s !== 'concise'),
    irregularities: [
      '词形注记：concise 源自拉丁 concīsus（concīdere「切成碎片」的完成被动分词），con(整段) + cis(切) 直接读出“把废话切干净”；-cise 与 precise 同尾同源，勿因拼写相近滑进 precise「精确」义。',
      '语义边界：concise 指“少而全”（信息不丢），不等于 simplistic「过于简单化」；简洁是切得准，不是懂得少。',
      '近义分工：concise 强调篇幅短而完整，succinct 更偏“表达紧凑、一语中的”，terse 可带“语气生硬”色彩。',
    ],
    frequencyRank: 5200,
    difficulty: 2,
  },
  {
    surface: 'caesura',
    pos: 'n',
    cefr: 'C2',
    gloss: '诗行顿歇（诗行中途的停顿）',
    decomposition: [
      { form: 'caes', lemma: 'caesus / caedo（砍·切）', type: 'root', lang: 'latin', coreImage: '砍伐·杀' },
      { form: 'ura', lemma: '-ūra（切割动作·结果名词）', type: 'suffix', lang: 'latin', coreImage: '切开的那一处' },
    ],
    morphemeGloss:
      'caes-(切) + -ura(-ūra 切割动作/结果名词)：诗行中间被切开的那一处停顿 → 诗行顿歇',
    mnemonic:
      '朗读十四行诗时你恰好在第六音步后换了口气，诗人其实在那儿故意安排了一刀 caes(切)——那个刻意的停顿叫 caesura',
    examples: [
      {
        en: 'The poet put a caesura after the sixth beat, and the room seemed to breathe with the line.',
        zh: '诗人在第六个音步后放了一处顿歇，整间屋子仿佛跟着这行诗一起呼吸。',
      },
    ],
    collocations: ['a strong caesura', 'the caesura in the third line', 'metrical caesura'],
    synonyms: ['metrical pause', 'line break'],
    cognates: CAED_COGNATES.filter((s) => s !== 'caesura'),
    irregularities: [
      '术语边界：caesura 是诗律术语，指诗行内部的停顿（如古英语头韵诗、法语亚历山大体的中途换气），不等于行末的 end-stopped line，也不是标点上的逗号；拉丁 caesūra 本义即“切割”，古典学者用它命名那处“把一行切开”的停顿。',
      '读音注记：美音作 /səˈʒʊɹə/，-s- 在美音中腭化为 /ʒ/；词面保留拉丁 caes-，与 decide 的 cid、precise 的 cis 同出 caedo。',
    ],
    frequencyRank: 80000,
    difficulty: 3,
  },
  {
    surface: 'suicide',
    pos: 'n',
    cefr: 'B2',
    gloss: '自杀',
    decomposition: [
      { form: 'sui', lemma: 'sui（自己·自身）', type: 'prefix', lang: 'latin', coreImage: '自己·自身' },
      { form: 'cid', lemma: 'caedo / -cīdere（杀·砍）', type: 'root', lang: 'latin', coreImage: '砍伐·杀' },
      { form: 'ide', lemma: '-icidium（杀害行为名词）', type: 'suffix', lang: 'latin', coreImage: '杀害行为' },
    ],
    morphemeGloss:
      'sui-(自己) + cid(杀) + -ide(-icidium 杀害行为)：朝向自己的那一击 → 自杀',
    mnemonic:
      '词典把 suicide 拆成 sui(自己) + cid(杀)：凶手与受害者写在同一行里——这个构词也让人看见它与 homicide(杀他人) 只差一个前缀',
    examples: [
      {
        en: 'The novel treats the character’s suicide as a subject for grief rather than spectacle.',
        zh: '小说把这一角色的自杀当作值得哀悼的题目来写，而不是猎奇的看点。',
      },
    ],
    collocations: ['attempt suicide', 'suicide prevention', 'die by suicide'],
    synonyms: ['self-killing'],
    antonyms: ['self-preservation', 'survival'],
    cognates: CAED_COGNATES.filter((s) => s !== 'suicide'),
    irregularities: [
      'root-teaching-required：suicide 是 caed「砍伐·杀」根 B2 入口——sui(自己) + cid(杀) 把“自杀”还原成“自己对自己挥下的那一击”，学生由此抓住 cid- = 杀，再进 homicide(杀他人) / regicide(弑君) 就有共同抓手。',
      '用语纪律：教学与例句一律用中性、非渲染表述；搭配首选 die by suicide / suicide prevention，避免 sensational 表达。本台账取名词“自杀”义。',
      '词形注记：suicide 源自新拉丁 suīcīdium（suī「自己的」+ -cīdium「杀害」），-cide 与 decide 的 cid 词干同源而义项分立；homicide / regicide / infanticide 同属 -cid- 词族。',
    ],
    frequencyRank: 4500,
    difficulty: 2,
  },
];

const CAED_CLOZE: DraftCloze[] = [
  {
    wordId: 'decide',
    sentence:
      'The board met for three hours before it was clear the members could ____ which of the two sites to buy.',
  },
  {
    wordId: 'precise',
    sentence:
      'The cutting jig holds the blade at ____ angles so each pane of glass ends up matching its neighbor.',
  },
  {
    wordId: 'concise',
    sentence:
      'After the coach’s ____ talk, the players stopped arguing about the call and went straight back to their drills.',
  },
  {
    wordId: 'caesura',
    sentence:
      'The recital paused after the sixth beat, and the poet called that deliberate ____ the turning point of the line.',
  },
  {
    wordId: 'suicide',
    sentence:
      'The health class read a passage on warning signs, and the teacher answered every question about ____ plainly.',
  },
];

const CAED_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'decide',
    translation: '董事会开了三个小时，最后才清楚委员们能够决定买下这两处中的哪一处。',
    explanation:
      '空位在情态动词 could 之后作动词原形，宾语 which of the two sites to buy 说明动作对象是一个待定的选择；de(切离) + cid(砍) 即“把几条路砍剩一条”，故选 decide；concise 与 precise 是形容词，不能作 could 的谓语，caesura 与 suicide 是名词，词性隔离后都不是动词，句法上直接排除。',
  },
  {
    wordId: 'precise',
    translation: '切割夹具把刀片固定在精确的角度上，让每块玻璃都恰好与相邻的一块吻合。',
    explanation:
      '空位位于定冠词 the 与复数名词 angles 之间，需形容词修饰“角度”；at ____ angles 与 matching its neighbor 共同指向“误差极小的定位”；prae(在前) + cis(切) 即“每刀都预先切在准线上”，故选 precise；concise 修饰篇幅不修饰角度，decide 是动词，caesura 与 suicide 是名词，词性均不符。',
  },
  {
    wordId: 'concise',
    translation: '教练一番简洁的讲话之后，队员们不再争论那次判罚，直接回到训练中。',
    explanation:
      '空位在物主代词之后、单数名词 talk 之前，需形容词描述讲话的风格，后文 stopped arguing … went straight back to drills 说明讲话短而管用；con(整段) + cis(切) 即“把多余的话切掉”，故选 concise；precise 也可修饰 talk 但强调分毫不差而非篇幅，decide 是动词，caesura 与 suicide 是名词，三者词性或语义都不合。',
  },
  {
    wordId: 'caesura',
    translation: '朗诵在第六个音步后停了下来，诗人把那处刻意安排的顿歇称作全行的转折点。',
    explanation:
      '空位在形容词 deliberate 之后作单数名词，after the sixth beat 与 the turning point of the line 共同说明它是诗行中途的一处刻意停顿；caes(切) + -ura(切开的那一处) 即“把一行切开的那个口子”，故选 caesura；decide 是动词，precise 与 concise 是形容词，suicide 虽是名词却与诗行节拍无关，语境线索一步锁死。',
  },
  {
    wordId: 'suicide',
    translation: '健康课上学生们读了一段关于预警信号的材料，老师坦率地回答了每一个与自杀有关的问题。',
    explanation:
      '空位在介词 about 之后作名词，与 warning signs 呼应，话题是心理健康预警中的一项风险；sui(自己) + cid(杀) 即“朝向自己的那一击”，故选 suicide；decide 与 caesura 词性不合，precise 与 concise 是形容词，都不能作 about 的宾语，句法上直接排除。',
  },
];

const CAED_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '切断纠缠→决断',
      gloss: 'de- + cid：把选项砍剩一个',
      hook: '砍断缠住路牌的藤，路只剩一条',
      words: ['decide'],
    },
    {
      sense: '切在准线→精确',
      gloss: 'prae- + cis：每一刀预先切在最前的边界上',
      hook: '面包师傅拉线再下刀，每块 120 克',
      words: ['precise'],
    },
    {
      sense: '切掉冗余→简洁',
      gloss: 'con- + cis：整段切除多余的话',
      hook: '红笔划掉演讲稿第三页，十分钟变三分钟',
      words: ['concise'],
    },
    {
      sense: '切开的那一处→顿歇',
      gloss: 'caes + -ūra：诗行中途的切口',
      hook: '十四行诗第六音步后的那口气',
      words: ['caesura'],
    },
    {
      sense: '对自己的一击→自杀',
      gloss: 'sui- + cid + -icidium：凶手与受害者同名',
      hook: 'homicide 只差一个前缀',
      words: ['suicide'],
    },
  ],
  memoryHook:
    'caedo / caesus「砍·杀」：同一把刀切出五种结果——de(切离) 砍出 decide(决定)，prae(在前) 切出 precise(精确)，con(整段) 切出 concise(简洁)，切口本身是 caesura(顿歇)，砍向自己是 suicide(自杀)。记住 cid/cis/caes 三种词干拼写，五词就都挂上了。',
  analogies: [
    'decide 与 precise 共用“下刀”动作但刀落的位置不同：decide 把多余的路砍断（在岔口），precise 把刀切在预先画好的线上（在准星），一个求“只剩一”，一个求“不偏毫”。',
    'caesura 与 suicide 都保留 caed「砍」的最直白画面：前者是诗行上一处被刻意切开的口子，后者是词源上“自己对自己的一击”——同一个根在艺术与伦理两个域里都指“砍开/砍下”。',
  ],
};

// ─────────────────────────── the（τίθημι / θετός / θετικός 放置·摆定） ───────────────────────────

const THE_COGNATES = ['thesis', 'synthesis', 'hypothesis', 'theme', 'antithesis'] as const;

const THE_WORDS: DraftWord[] = [
  {
    surface: 'thesis',
    pos: 'n',
    cefr: 'C1',
    gloss: '论点，学位论文',
    decomposition: [
      { form: 'thes', lemma: 'τίθημι / θέσις（放置·摆定）', type: 'root', lang: 'greek', coreImage: '放置·摆定' },
      { form: 'is', lemma: '-ις（抽象名词尾）', type: 'suffix', lang: 'greek', coreImage: '摆出来的东西' },
    ],
    morphemeGloss:
      'thes-(放置) + -is(-ις 名词尾)：被摆到台面上供人审视的那个论断 → 论点，学位论文',
    mnemonic:
      '答辩现场你把论点 thes(摆) 到评委面前的桌上——摆得稳、证据压得住才立得住，摆歪了当场就被追问',
    examples: [
      {
        en: 'He spent two years gathering archives before he could defend his thesis on postwar rationing.',
        zh: '他花了两年搜集档案，才有底气为那篇关于战后配给制的学位论文答辩。',
      },
    ],
    collocations: ['defend a thesis', 'a master’s thesis', 'the central thesis of the book'],
    synonyms: ['argument', 'proposition', 'dissertation'],
    cognates: THE_COGNATES.filter((s) => s !== 'thesis'),
    irregularities: [
      '同形异义划界：thesis 的 thes 来自 τίθημι「放置」——论点是“被摆出来的主张”，与 the-god 族 theology / atheism 的 theo-(θεός 神) 拼写相近但异源；本卡片不与神明族互列同根词，lemma 不互串。',
      '义项边界：thesis 既是“论点、主张”，也是“学位论文”（尤指本科、硕士论文）；博士论文常用 dissertation。本卡两义并列，例句走学位论文义。',
      '形近词：thesis / antithesis / synthesis 同尾 -sis，均出 τίθημι 家族；hypothesis 只多一个 hypo-(在下)。',
    ],
    frequencyRank: 3000,
    difficulty: 3,
  },
  {
    surface: 'synthesis',
    pos: 'n',
    cefr: 'B2',
    gloss: '综合，合成',
    decomposition: [
      { form: 'syn', lemma: 'σύν（共同·合在一起）', type: 'prefix', lang: 'greek', coreImage: '共同·合在一起' },
      { form: 'thes', lemma: 'τίθημι / θέσις（放置·摆定）', type: 'root', lang: 'greek', coreImage: '放置·摆定' },
      { form: 'is', lemma: '-ις（抽象名词尾）', type: 'suffix', lang: 'greek', coreImage: '摆出来的东西' },
    ],
    morphemeGloss:
      'syn-(合在一起) + thes(放置) + -is(名词尾)：把分散的部件摆到一起拼成整体 → 综合，合成',
    mnemonic:
      '做航模时你把散落一桌的零件 syn(合) thes(摆) 到同一张图纸上，零件各就各位的那一刻叫 synthesis',
    examples: [
      {
        en: 'The report ends with a synthesis of the survey data and the interviews, not a restatement of either.',
        zh: '报告结尾把问卷数据和访谈内容综合起来，而不是把两者各复述一遍。',
      },
    ],
    collocations: ['a synthesis of ideas', 'in synthesis with', 'reach a synthesis'],
    synonyms: ['combination', 'integration', 'fusion'],
    antonyms: ['analysis', 'separation'],
    cognates: THE_COGNATES.filter((s) => s !== 'synthesis'),
    irregularities: [
      'root-teaching-required：synthesis 是 τίθημι「放置·摆定」根 B2 入口——syn(合) + thes(摆) 把“综合”还原成“把零件摆到一起”，学生由此抓住 synthesis = 合着摆，再进 hypothesis(垫在下面摆) / antithesis(对着摆) 就有共同抓手。',
      '与 analysis 的分工：synthesis 是“摆到一起”（综合、合成），analysis 是“拆开来看”（分析）；化学里 synthesis 指合成反应，学术写作里指把多家观点整合成新框架，本卡两域并举。',
      '拼写注记：synthesis 的复数是 syntheses，-sis → -ses；与 thes / thesis 同尾。',
    ],
    frequencyRank: 3500,
    difficulty: 2,
  },
  {
    surface: 'hypothesis',
    pos: 'n',
    cefr: 'B2',
    gloss: '假设，假说',
    decomposition: [
      { form: 'hypo', lemma: 'ὑπό（在下方·垫底）', type: 'prefix', lang: 'greek', coreImage: '在下方·垫底' },
      { form: 'the', lemma: 'τίθημι / θέσις（放置·摆定）', type: 'root', lang: 'greek', coreImage: '放置·摆定' },
      { form: 'sis', lemma: '-σις（抽象名词尾）', type: 'suffix', lang: 'greek', coreImage: '摆出来的那个东西' },
    ],
    morphemeGloss:
      'hypo-(在下方、垫底) + the(放置) + -sis(名词尾)：先把一个待验证的说法垫在论证底下，等证据托住它 → 假设，假说',
    mnemonic:
      '侦探先 hypo(垫) the(摆) 了一块白布当“凶手从后门离开”的假设，证据一件件压上去，垫布稳了才升级成结论',
    examples: [
      {
        en: 'The team designed a greenhouse trial to test the hypothesis that shade alone slowed the seedlings.',
        zh: '研究组设计了一项温室试验，用来检验“仅是遮阴就拖慢了幼苗生长”这一假设。',
      },
    ],
    collocations: ['test a hypothesis', 'a working hypothesis', 'put forward a hypothesis'],
    synonyms: ['supposition', 'conjecture', 'assumption'],
    cognates: THE_COGNATES.filter((s) => s !== 'hypothesis'),
    irregularities: [
      'root-teaching-required：hypothesis 是 τίθημι「放置·摆定」根 B2 入口——hypo(垫在下面) + the(摆) 把“假设”还原成“垫在论证底下的说法”，学生由此抓住 hypothesis = 垫底待验，再进 synthesis(合着摆) / antithesis(对着摆) 就有共同抓手。',
      '科研用语边界：hypothesis 是“可被证伪、可设计实验检验的假说”，比 guess / assumption 更正式；日常语境的“我觉得”不等于 hypothesis。复数为 hypotheses。',
      '同形异义划界：hypothesis 全走 τίθημι 放置义链，与 the-god(θεός 神) 族形近而异源，lemma 不串、不同根词互不列。',
    ],
    frequencyRank: 3200,
    difficulty: 2,
  },
  {
    surface: 'theme',
    pos: 'n',
    cefr: 'B1',
    gloss: '主题，题目',
    decomposition: [
      { form: 'them', lemma: 'θέμα / τίθημι（放置·摆定）', type: 'root', lang: 'greek', coreImage: '放置·摆定' },
      { form: 'e', lemma: '-η / -α（θέμα 阴性词尾的英语写法）', type: 'suffix', lang: 'greek', coreImage: '名词收尾' },
    ],
    morphemeGloss:
      'them-(放置、摆出的话题) + -e(词尾)：整篇文章被摆上桌面、围绕它展开的那个中心 → 主题，题目',
    mnemonic:
      '班会海报顶端写了一个大大的题目，所有人发言都绕着它 them(摆)——那张海报摆出的中心，就是 theme',
    examples: [
      {
        en: 'Home and exile are the theme the director returns to in every film she has made.',
        zh: '故土与流亡，是这位导演在自己每部电影里都会回到的主题。',
      },
    ],
    collocations: ['the theme of the novel', 'a recurring theme', 'on the theme of migration'],
    synonyms: ['subject', 'topic', 'motif'],
    cognates: THE_COGNATES.filter((s) => s !== 'theme'),
    irregularities: [
      'root-teaching-required：theme 是 τίθημι「放置·摆定」根 B1 入口——them(θέμα「被摆出的东西」) 把“主题”还原成“被摆上桌面供全篇围绕的那个中心”，学生由此抓住 theme = 摆出来的中心，再进 thesis(摆出的论点) / antithesis(对着摆) 就有共同抓手。',
      '同形异义划界：theme 源自希腊 θέμα（τίθημι「放置」的中性分词名词），与 the-god(θεός 神) 族拼写相近而异源，本卡只标 τίθημι，不标 θεός。',
      '语义边界：theme 是贯穿全文的中心思想，topic 是谈论的范围话题，motif 是反复出现的具体母题（图像、意象）；三者层级不同。',
    ],
    frequencyRank: 2200,
    difficulty: 1,
  },
  {
    surface: 'antithesis',
    pos: 'n',
    cefr: 'C1',
    gloss: '对立，对立面',
    decomposition: [
      { form: 'anti', lemma: 'ἀντί（反着·对着）', type: 'prefix', lang: 'greek', coreImage: '反着·对着' },
      { form: 'thes', lemma: 'τίθημι / θέσις（放置·摆定）', type: 'root', lang: 'greek', coreImage: '放置·摆定' },
      { form: 'is', lemma: '-ις（抽象名词尾）', type: 'suffix', lang: 'greek', coreImage: '摆出来的东西' },
    ],
    morphemeGloss:
      'anti-(对着、反着) + thes(放置) + -is(名词尾)：把相反的论断摆在同一张桌上对峙 → 对立，对立面',
    mnemonic:
      '辩论赛上二辩 anti(对着) thes(摆) 出一整段反方论点，两块论点牌背靠背立在讲台两侧，这就是 antithesis',
    examples: [
      {
        en: 'The mayor’s openness was the antithesis of the secrecy that had defined the previous administration.',
        zh: '这位市长的开诚布公，与前任政府以保密著称的作风形成鲜明对立。',
      },
    ],
    collocations: ['the antithesis of', 'form an antithesis', 'a sharp antithesis'],
    synonyms: ['opposite', 'contrast', 'counterposition'],
    antonyms: ['parallel', 'equivalent'],
    cognates: THE_COGNATES.filter((s) => s !== 'antithesis'),
    irregularities: [
      '术语边界：antithesis 有两层用法——修辞学上指“对举、对句”（把相反概念并置，如“Ask not what your country can do for you…”），逻辑/日常指“对立面、正相反对”；本卡两义并列，例句走对立面义。',
      '构词辨析：anti-(对着) 只是方向前缀，真正的根仍是 thes(τίθημι 放置)；与 synthesis(合着摆) 正好一反一正，是同根反义对，不是异根词。',
      '同形异义划界：antithesis 不涉 θεός 神义，与 the-god 族不同源、不互列同根词。',
    ],
    frequencyRank: 25000,
    difficulty: 3,
  },
];

const THE_CLOZE: DraftCloze[] = [
  {
    wordId: 'thesis',
    sentence:
      'For her graduate seminar she defended a ____ arguing that the treaty redrew the balance of power in the region.',
  },
  {
    wordId: 'synthesis',
    sentence:
      'The review essay offered a neat ____ of the three rival theories rather than siding with any one of them.',
  },
  {
    wordId: 'hypothesis',
    sentence:
      'To check the ____ that the fertilizer caused the bloom, the lab split the pond into two fenced plots.',
  },
  {
    wordId: 'theme',
    sentence:
      'Across every poem in the collection, the ____ of homesickness returns like a refrain.',
  },
  {
    wordId: 'antithesis',
    sentence:
      'The candidate’s clean record was the ____ of the scandal-ridden mayor she hoped to replace.',
  },
];

const THE_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'thesis',
    translation: '在研究生研讨课上，她为一篇主张该条约重塑了该地区力量均势的学位论文作了答辩。',
    explanation:
      '空位在不定冠词 a 之后作单数名词，defended 与 arguing that… 共同说明它是一篇被正式辩护的学术主张；thes(放置) 即“被摆上台面的论断”，故选 thesis；synthesis 与 hypothesis 也可作学术名词，但 defended a ____ arguing that… 指向单一作者的成篇主张，antithesis 强调对立而非答辩对象，theme 是话题而非可答辩的主张，语境与搭配共同锁定 thesis。',
  },
  {
    wordId: 'synthesis',
    translation: '这篇评论文章把三种相互竞争的理论干净利落地综合在一起，而不是站在任何一方。',
    explanation:
      '空位在 a neat ____ of the three rival theories 之中作单数名词，rather than siding with any one of them 说明动作是把多者合成整体；syn(合) + thes(摆) 即“把零件摆到一起”，故选 synthesis；thesis 与 hypothesis 只承接单一主张，antithesis 表示对立而非合并，theme 只是话题范围，三者都不承担“把三者合成一”的功能。',
  },
  {
    wordId: 'hypothesis',
    translation: '为了检验“肥料导致了水华”这一假设，实验室把池塘隔成两块围栏试验田。',
    explanation:
      '空位在定冠词 the 之后、that 引导的同位语从句之前作单数名词，To check the ____ that… 表明它是一个待检验的命题；hypo(垫底) + the(放置) 即“垫在论证底下待验的说法”，故选 hypothesis；thesis 也指论断但常为已辩护的成篇主张，synthesis 是综合结果，antithesis 是对立面，theme 是话题，都不能被 check 的实验程序直接检验。',
  },
  {
    wordId: 'theme',
    translation: '整部诗集中，乡愁这一主题像副歌一样反复出现。',
    explanation:
      '空位在定冠词 the 与介词短语 of homesickness 之间作单数名词，Across every poem … returns like a refrain 说明它是贯穿全书、反复回返的中心；them(θέμα 被摆出的中心) 即“全篇围绕的那个题目”，故选 theme；thesis 与 hypothesis 是具体论断，synthesis 是综合，antithesis 是对立关系，都不能“像副歌一样反复出现于每一首诗”。',
  },
  {
    wordId: 'antithesis',
    translation: '这位候选人的清白履历，正是她想要取代的那位丑闻缠身的市长的反面。',
    explanation:
      '空位在定冠词 the 与 of 短语之间作单数名词，was the ____ of… 与 clean record 对 scandal-ridden 共同构成“A 正是 B 的反面”结构；anti(对着) + thes(放置) 即“对着摆开的相反论断”，故选 antithesis；thesis 与 synthesis 不含相反义，hypothesis 是待验假说，theme 是话题，四者都无法填入“A 是 B 的反面”这一固定语义槽。',
  },
];

const THE_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '摆下论断',
      gloss: 'thes- + -is：被摆上台面供审视的主张',
      hook: '答辩桌上摆稳的那一篇',
      words: ['thesis'],
    },
    {
      sense: '合着摆',
      gloss: 'syn- + thes：把分散部件摆成整体',
      hook: '一桌零件按图纸各就各位',
      words: ['synthesis'],
    },
    {
      sense: '垫着摆',
      gloss: 'hypo- + the：垫在论证底下待验的说法',
      hook: '证据压在白布上，布稳了才升级',
      words: ['hypothesis'],
    },
    {
      sense: '摆出来的中心',
      gloss: 'them(θέμα)：全篇围绕的那个题目',
      hook: '班会海报顶端的大字',
      words: ['theme'],
    },
    {
      sense: '对着摆',
      gloss: 'anti- + thes：相反论断的对峙',
      hook: '两块论点牌背靠背立在讲台两侧',
      words: ['antithesis'],
    },
  ],
  memoryHook:
    'τίθημι「放置·摆定」五词是同一个“摆”字的五个方向：单独摆出来是 thesis(论点)，合着摆是 synthesis(综合)，垫在底下摆是 hypothesis(假设)，摆出来当中心是 theme(主题)，对着摆是 antithesis(对立)。把前缀方向记牢，-sis / -sis 尾就都归位了。',
  analogies: [
    'synthesis 与 antithesis 是同根反义对：都用 thes(摆放) 作动作，syn(合) 让它们摆到一起，anti(对) 让它们摆成对峙——一个拼整体，一个拼冲突。',
    'hypothesis 与 thesis 只差 hypo-(在下)：thesis 是摆在台面上的定论，hypothesis 是垫在台面底下的候选说法；台面之上是“我主张”，台面之下是“我猜，且请你来验”。',
  ],
};

// ─────────────────────────── the-god（θεός 神明·神性） ───────────────────────────

const THE_GOD_COGNATES = ['theology', 'atheism', 'theocracy', 'monotheism', 'theogony'] as const;

const THE_GOD_WORDS: DraftWord[] = [
  {
    surface: 'theology',
    pos: 'n',
    cefr: 'B2',
    gloss: '神学',
    decomposition: [
      { form: 'theo', lemma: 'θεός（神明·神性）', type: 'root', lang: 'greek', coreImage: '神明·神性' },
      { form: 'logy', lemma: '-λογία（学问·研究）', type: 'suffix', lang: 'greek', coreImage: '系统学问' },
    ],
    morphemeGloss:
      'theo-(神) + -logy(-λογία 学问、研究)：把神作为研究对象的系统学问 → 神学',
    mnemonic:
      '大学老楼门口挂着 Theology 的牌子，教室里讨论的不是哪位作者，而是 theo(神) 本身——把神摆进 -logy(学问) 的课表，就是 theology',
    examples: [
      {
        en: 'The theology course asked students to compare how two traditions describe the afterlife.',
        zh: '这门神学课要求学生比较两个传统如何描述死后世界。',
      },
    ],
    collocations: ['study theology', 'a faculty of theology', 'comparative theology'],
    synonyms: ['religious studies', 'divinity'],
    cognates: THE_GOD_COGNATES.filter((s) => s !== 'theology'),
    irregularities: [
      'root-teaching-required：theology 是 θεός「神明·神性」根 B2 入口——theo(神) + -logy(学问) 把“神学”还原成“关于神的学问”，学生由此抓住 theo- = 神，再进 atheism(无神) / theocracy(神权统治) 就有共同抓手。',
      '同形异义划界：theology 的 theo- 来自 θεός「神」，与 the 根(τίθημι 放置) 的 thesis / synthesis 拼写相近但异源；两族互不列 cognates，lemma 不互串。',
      '术语边界：theology 是制度化的信仰反思学科（可在信仰传统内部进行），religious studies 是学院式描述性研究；本台账取“神学”义。',
    ],
    frequencyRank: 8000,
    difficulty: 2,
  },
  {
    surface: 'atheism',
    pos: 'n',
    cefr: 'C1',
    gloss: '无神论',
    decomposition: [
      { form: 'a', lemma: 'ἀ-（无·没有）', type: 'prefix', lang: 'greek', coreImage: '无·没有' },
      { form: 'theo', lemma: 'θεός（神明·神性）', type: 'root', lang: 'greek', coreImage: '神明·神性' },
      { form: 'ism', lemma: '-ισμός（…主义·立场）', type: 'suffix', lang: 'greek', coreImage: '立场·主义' },
    ],
    morphemeGloss:
      'a-(没有) + theo(神) + -ism(-ισμός 主义、立场)：否认神存在的立场 → 无神论',
    mnemonic:
      '哲学课上那位同学的整套论证里 a(没有) theo(神) 出场，论据全在人与自然之间——这套主张被贴上 -ism 的标签，就是 atheism',
    examples: [
      {
        en: 'His atheism did not keep him from joining the choir, where he said he went for the music.',
        zh: '他的无神论立场并没有妨碍他参加合唱团——他说自己去只是为了音乐。',
      },
    ],
    collocations: ['committed atheism', 'the spread of atheism', 'atheism and secularism'],
    synonyms: ['godlessness', 'nonbelief'],
    antonyms: ['theism', 'belief in God'],
    cognates: THE_GOD_COGNATES.filter((s) => s !== 'atheism'),
    irregularities: [
      '词形注记：atheism 源自古希腊 ἄθεος（ἀ-「无」+ θεός「神」），经法语 athéisme 进入英语；a- 是元音开头词干前的否定前缀（同 anarchy 的 an- 系同一 ἀ- 的拼写变体）。',
      '术语边界：atheism 是“不信神存在”的立场；agnosticism 是“认为神是否存在不可知”——无神论不等于不可知论，本卡不混用。',
      '同形异义划界：atheism 的 theo- 是 θεός 神义，与 τίθημι 放置族的 thesis 等拼写相近而异源，不同根、不互列同根词。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'theocracy',
    pos: 'n',
    cefr: 'C1',
    gloss: '神权政治，政教合一政权',
    decomposition: [
      { form: 'theo', lemma: 'θεός（神明·神性）', type: 'root', lang: 'greek', coreImage: '神明·神性' },
      { form: 'cracy', lemma: '-κρατία（统治·政权）', type: 'suffix', lang: 'greek', coreImage: '统治权' },
    ],
    morphemeGloss:
      'theo-(神) + -cracy(-κρατία 统治、政权)：以神的名义执掌统治权的政体 → 神权政治',
    mnemonic:
      '那座城的法律要由祭司团在神殿里宣读才生效，theo(神) 手握 cracy(统治权)——“神说了算”的政体就是 theocracy',
    examples: [
      {
        en: 'In that theocracy only edicts countersigned by the high priest could be enforced by the courts.',
        zh: '在那个神权国家，只有经大祭司副署的法令才能由法院执行。',
      },
    ],
    collocations: ['establish a theocracy', 'under a theocracy', 'theocratic rule'],
    synonyms: ['rule by clergy', 'priestly government'],
    antonyms: ['secular state', 'democracy'],
    cognates: THE_GOD_COGNATES.filter((s) => s !== 'theocracy'),
    irregularities: [
      '术语边界：theocracy 字面是“神的统治”，历史上多指祭司集团代神执政的政体（词源上该术语由 Josephus 在公元 1 世纪描述摩西律法下的以色列政体时创制）；不等于一般的“宗教影响政治”（clericalism）。',
      '构词分工：-cracy(-κρατία「统治」) 在台账中另立 cracy 根，本卡只作后缀标注，不把它当本词的词根；本词的 root 词素是 theo(θεός)。',
      '同形异义划界：theocracy 的 theo- 全取神义，与 τίθημι 放置族不同源，两族不互列 cognates。',
    ],
    frequencyRank: 40000,
    difficulty: 3,
  },
  {
    surface: 'monotheism',
    pos: 'n',
    cefr: 'C1',
    gloss: '一神论',
    decomposition: [
      { form: 'mono', lemma: 'μόνος（唯一·单独）', type: 'prefix', lang: 'greek', coreImage: '唯一·单独' },
      { form: 'theo', lemma: 'θεός（神明·神性）', type: 'root', lang: 'greek', coreImage: '神明·神性' },
      { form: 'ism', lemma: '-ισμός（…主义·立场）', type: 'suffix', lang: 'greek', coreImage: '立场·主义' },
    ],
    morphemeGloss:
      'mono-(唯一) + theo(神) + -ism(-ισμός 主义)：只承认一位神的信仰立场 → 一神论',
    mnemonic:
      '一神教的经文里，全书只有 mono(唯一) 一位 theo(神) 在场——把“唯一”写进 -ism 的标签，就是 monotheism',
    examples: [
      {
        en: 'The lecturer explained how monotheism differs from polytheism in its account of divine power.',
        zh: '讲师解释了在一神论与多神论中，对神力的说明有何不同。',
      },
    ],
    collocations: ['believe in monotheism', 'the rise of monotheism', 'strict monotheism'],
    synonyms: ['belief in one God'],
    antonyms: ['polytheism', 'atheism'],
    cognates: THE_GOD_COGNATES.filter((s) => s !== 'monotheism'),
    irregularities: [
      '术语边界：monotheism 只承认一位神（mono- 唯一），与 polytheism（多神）相对，也与 atheism（无神）相对；17 世纪学者造词时正是同时与两者并置。',
      '构词辨析：mono- 是“数量一”的希腊前缀（同根另有 monologue / monopoly），与 mono- 出现在 monarch（arch 根）里是同一个前缀，但本词的词根是 theo(θεός)，不与 arch 族互列。',
      '同形异义划界：monotheism 的 theo- 只走神义，不涉 τίθημι 放置，与 thesis / synthesis 异源。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
  {
    surface: 'theogony',
    pos: 'n',
    cefr: 'C2',
    gloss: '神谱（讲述诸神起源的谱系神话）',
    decomposition: [
      { form: 'theo', lemma: 'θεός（神明·神性）', type: 'root', lang: 'greek', coreImage: '神明·神性' },
      { form: 'gony', lemma: '-γονία（出生·产生）', type: 'suffix', lang: 'greek', coreImage: '诞生与起源' },
    ],
    morphemeGloss:
      'theo-(神) + -gony(-γονία 出生、起源)：讲述诸神从何而来的那部谱系 → 神谱',
    mnemonic:
      '长诗从混沌一路讲到第三代神王，每一节都在回答“theo(神) 是怎么 gony(出生) 的”——那本诸神户口本叫 theogony',
    examples: [
      {
        en: 'The poet’s theogony begins with empty sky and ends with a council of twelve rulers.',
        zh: '这位诗人的神谱从空旷的天宇开篇，以十二位统治者的集会收束。',
      },
    ],
    collocations: ['Hesiod’s Theogony', 'a creation theogony', 'the theogony of a culture'],
    synonyms: ['genealogy of the gods', 'divine genealogy'],
    cognates: THE_GOD_COGNATES.filter((s) => s !== 'theogony'),
    irregularities: [
      '术语边界：theogony 特指“诸神诞生与世系的叙事”（最著名的是赫西俄德《神谱》），与 cosmogony（宇宙起源）不同——神谱讲神从谁生出，宇宙生成论讲世界从何而来，两者常同篇出现但对象不同。',
      '构词辨析：-gony(-γονία「出生」) 与 genesis（γένεσις「产生」）同出 γίγνομαι「出生、成为」词族；本卡只把 -gony 标为后缀，root 词素仍是 theo(θεός)。',
      '读音与拼写：theogony 重音在第二音节 /θiˈɒɡəni/，词面 theo- + -gony 清晰可切；C2 级别，多见于古典学与神话学文本。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
];

const THE_GOD_CLOZE: DraftCloze[] = [
  {
    wordId: 'theology',
    sentence:
      'The seminar on ____ paired readings from two faiths with a historian’s account of how doctrines formed.',
  },
  {
    wordId: 'atheism',
    sentence:
      'The philosopher’s ____ rested on the argument that moral duty needs no divine source.',
  },
  {
    wordId: 'theocracy',
    sentence:
      'The historian described a ____ in which priests had to approve every law before it took effect.',
  },
  {
    wordId: 'monotheism',
    sentence:
      'The course traced how ____ spread along the trade routes that linked the three continents.',
  },
  {
    wordId: 'theogony',
    sentence:
      'Hesiod’s poem reads less like history than like a ____, tracing which deity sprang from which.',
  },
];

const THE_GOD_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'theology',
    translation: '这门神学研讨课把两个信仰传统的文本选读，与一位历史学家关于教义如何形成的论述并置。',
    explanation:
      '空位在介词 on 之后作名词，与 paired readings from two faiths 呼应，说明它是一门以某对象为研究内容的课程；theo(θεός 神) + -logy(学问) 即“关于神的学问”，故选 theology；atheism 与 monotheism 是信仰立场而非课程对象的总称，theocracy 是政体，theogony 是神话文本体裁，都不能统领“两传统的文本与教义史”这一课程范围。',
  },
  {
    wordId: 'atheism',
    translation: '这位哲学家的无神论立场建立在“道德义务不需要神圣来源”这一论证之上。',
    explanation:
      '空位在物主代词之后作单数名词，rested on the argument that… 说明它是一种由论证支撑的立场；a-(无) + theo(神) + -ism(主义) 即“否认神存在的立场”，故选 atheism；theology 是学科，theocracy 是政体，monotheism 与之立场相反，theogony 是神话文本，四者都不构成“以道德自律为论据”的个人立场。',
  },
  {
    wordId: 'theocracy',
    translation: '那位历史学家描述了一种神权政治：祭司团必须先批准每一项法律，它才能生效。',
    explanation:
      '空位在不定冠词 a 之后作单数名词，in which priests had to approve every law 说明它是一种由祭司掌握批准权的政体；theo(神) + -cracy(统治) 即“以神之名执政”，故选 theocracy；atheism 否认神的存在，与 priests 代神执政矛盾；monotheism 是信仰立场而非政体，theology 是学科，theogony 是叙事体裁，语境与构词同时排除。',
  },
  {
    wordId: 'monotheism',
    translation: '这门课追溯了一神论如何沿着连接三大洲的商路传播。',
    explanation:
      '空位在介词 how 之后作名词，与 spread along the trade routes 呼应，说明它是可随贸易传播的信仰体系；mono(唯一) + theo(神) + -ism(主义) 即“只认一位神的立场”，故选 monotheism；atheism 由 a-(无) 构成、与“传播一神信仰”语义相反，theology 是学科不沿商路“传播”，theocracy 是政体，theogony 是文本，均不搭。',
  },
  {
    wordId: 'theogony',
    translation: '赫西俄德的诗读起来不像历史，更像一部神谱——它一一追溯哪位神由哪位神而生。',
    explanation:
      '空位在 a 之后作单数名词，与 tracing which deity sprang from which 的同位说明直接定义了它的内容：诸神的诞生世系；theo(神) + -gony(出生) 即“诸神的出生谱系”，故选 theogony；atheism 否认神的存在，与 which deity sprang from which 矛盾；theology 是研究学科，theocracy 是政体，monotheism 是立场，都不能被“追溯神的诞生”这一同位语定义。',
  },
];

const THE_GOD_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '关于神的学问',
      gloss: 'theo + -logy：把神当研究对象的系统学问',
      hook: '老楼门口那块 Theology 牌子',
      words: ['theology'],
    },
    {
      sense: '没有神',
      gloss: 'a- + theo + -ism：否认神存在的立场',
      hook: '整套论证里没有神出场',
      words: ['atheism'],
    },
    {
      sense: '神来统治',
      gloss: 'theo + -cracy：以神之名执政的政体',
      hook: '法令须由祭司在神殿宣读才生效',
      words: ['theocracy'],
    },
    {
      sense: '只有一位神',
      gloss: 'mono- + theo + -ism：独神信仰立场',
      hook: '全书只有唯一一位神在场',
      words: ['monotheism'],
    },
    {
      sense: '神的出生谱系',
      gloss: 'theo + -gony：诸神诞生与世系的叙事',
      hook: '那本诸神户口本',
      words: ['theogony'],
    },
  ],
  memoryHook:
    'θεός「神明·神性」五词共用一个 theo- 词干，差别全在后缀：装上 -logy 是学问(theology)，加上 a-(无) 变成否认(atheism)，接 -cracy 变成政权(theocracy)，前面加 mono-(唯一) 变成一神论(monotheism)，后面接 -gony 变成诸神出生记(theogony)。一个词干，五种后缀，五条答案。',
  analogies: [
    'theocracy 与 monarchy 同为“某种名号 + -cracy/-archy 统治”，但主语不同：theocracy 是神代为执政，monarchy 是唯一一位君主执政——一个把权柄交给神名，一个把权柄交给一人。',
    'monotheism / atheism / theogony 三词可排成一条“神在不在、有几位、从哪来”的追问链：monotheism 答“一位”，atheism 答“没有”，theogony 答“从哪位生出”，同一 theo- 词干把三个终极问题串成一课。',
  ],
};

// ─────────────────────────── domin（dominus / domus 主宰·统治） ───────────────────────────

const DOMIN_COGNATES = ['dominate', 'dominant', 'dominion', 'domineer', 'domination'] as const;

const DOMIN_WORDS: DraftWord[] = [
  {
    surface: 'dominate',
    pos: 'v',
    cefr: 'B2',
    gloss: '支配，主宰',
    decomposition: [
      { form: 'domin', lemma: 'dominus（主人·主宰）', type: 'root', lang: 'latin', coreImage: '主宰·统治' },
      { form: 'ate', lemma: '-āre（使成为·动作化动词尾）', type: 'suffix', lang: 'latin', coreImage: '付诸行动' },
    ],
    morphemeGloss:
      'domin-(主人、主宰) + -ate(-āre 动作化尾)：以主人身份发号施令、压过全场 → 支配，主宰',
    mnemonic:
      '赛场上那位中场整场跑动覆盖每一个角落，对手的传球全被他 domin(主宰) 掉——教练在场边只说了一句：他在 dominate',
    examples: [
      {
        en: 'From the first rally the baseliner seemed to dominate, pushing her opponent far behind the line.',
        zh: '从第一拍起，那位底线型选手就显得势不可挡，把对手逼到离底线很远的地方。',
      },
    ],
    collocations: ['dominate the market', 'dominate the conversation', 'a dominant position'],
    synonyms: ['rule', 'control', 'overshadow'],
    antonyms: ['submit', 'yield'],
    cognates: DOMIN_COGNATES.filter((s) => s !== 'dominate'),
    irregularities: [
      'root-teaching-required：dominate 是 dominus「主人·主宰」根 B2 入口——domin(主人) + -ate(动作化) 把“支配”还原成“像主人那样发号施令”，学生由此抓住 dominate = 当主人，再进 dominant(主人般的) / dominion(主人的属地) 就有共同抓手。',
      '词形注记：dominate 源自拉丁 dominātus（dominor「统治」的完成分词）+ 英语动词尾 -ate；与 domain / domus 同出 domus「房屋」一系（一家之主即主人）。',
      '语义边界：dominate 强调“压倒性控制或领先”，可用于比赛、市场、话题、地形；不等于 govern（依法治理）。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'dominant',
    pos: 'adj',
    cefr: 'B2',
    gloss: '占支配地位的，最突出的',
    decomposition: [
      { form: 'domin', lemma: 'dominus（主人·主宰）', type: 'root', lang: 'latin', coreImage: '主宰·统治' },
      { form: 'ant', lemma: '-āns（正在…的现在分词形容词）', type: 'suffix', lang: 'latin', coreImage: '正在主宰着' },
    ],
    morphemeGloss:
      'domin-(主宰) + -ant(-āns 分词形容词)：正处在主宰位置上的 → 占支配地位的，最突出的',
    mnemonic:
      '城市天际线里那栋玻璃塔比四周高出一截，阳光全被它 domin(主宰)——这张 skyline 上最 dominant 的楼成了当地地标',
    examples: [
      {
        en: 'The town’s dominant industry for a century was shipbuilding, until the yard finally closed.',
        zh: '一个世纪以来，这座小镇的支柱产业是造船，直到那家船厂最终关闭。',
      },
    ],
    collocations: ['a dominant role', 'the dominant culture', 'remain dominant'],
    synonyms: ['predominant', 'leading', 'paramount'],
    antonyms: ['minor', 'subordinate'],
    cognates: DOMIN_COGNATES.filter((s) => s !== 'dominant'),
    irregularities: [
      'root-teaching-required：dominant 是 dominus「主人·主宰」根 B2 入口——domin(主宰) + -ant(正在…) 把“占支配地位的”还原成“正处在主宰位置上的”，学生由此抓住 dominant = 主人在位，再进 dominate(当主人) / domination(主宰状态) 就有共同抓手。',
      '同形词辨析：dominant（主宰的）与 dominate（主宰）同根不同词性；另有 dormant（休眠的）拼写近似而词源无关，勿混写。',
      '学科用法：遗传学中 dominant 指“显性（基因）”，与 recessive 相对；本台账取通用“占支配地位的”义，学科义作扩展。',
    ],
    frequencyRank: 4200,
    difficulty: 1,
  },
  {
    surface: 'dominion',
    pos: 'n',
    cefr: 'C1',
    gloss: '统治权；疆域，领地',
    decomposition: [
      { form: 'domin', lemma: 'dominus（主人·主宰）', type: 'root', lang: 'latin', coreImage: '主宰·统治' },
      { form: 'ion', lemma: '-ium / -iō（统治权·属地名词）', type: 'suffix', lang: 'latin', coreImage: '名下的那份权与地' },
    ],
    morphemeGloss:
      'domin-(主人、主宰) + -ion(-ium 属地、权利名词)：主人名下的那片地与那份权 → 统治权，疆域',
    mnemonic:
      '地图上那片用虚线圈起的领地，宗主国在其中 domin(主宰) 着税收与驻军——圈内那套主人之权叫 dominion',
    examples: [
      {
        en: 'The fort and the river crossing it commanded remained under rival dominion for three generations.',
        zh: '那座堡垒及其俯瞰的渡口，在三代人的时间里一直处在敌对势力的统治之下。',
      },
    ],
    collocations: ['under British dominion', 'a vast dominion', 'extend one’s dominion'],
    synonyms: ['territory', 'realm', 'sovereignty'],
    cognates: DOMIN_COGNATES.filter((s) => s !== 'dominion'),
    irregularities: [
      '义项边界：dominion 既指抽象的“统治权、主权”，也指具体的“领地、版图”（历史语境中亦见于 Dominion「自治领」这一政体名）；本卡两义并列，例句走领地义。',
      '与 domain 的分工：dominion 偏“主权式的统治与属地”（历史、政治语域），domain 偏“领域、范围、地盘”（更通用，也可指网站域名）；两者同出 domus「家屋」。',
      '词形注记：dominion 经古法语进英语，源拉丁 dominium（dominus「主人」+ -ium），-ion 即 -iō/-ium 的英语写法。',
    ],
    frequencyRank: 20000,
    difficulty: 3,
  },
  {
    surface: 'domineer',
    pos: 'v',
    cefr: 'C1',
    gloss: '盛气凌人地发号施令，专横跋扈',
    decomposition: [
      { form: 'domin', lemma: 'dominus（主人·主宰）', type: 'root', lang: 'latin', coreImage: '主宰·统治' },
      { form: 'eer', lemma: '-āre（动作化动词尾的荷法写法）', type: 'suffix', lang: 'latin', coreImage: '摆出主人架子' },
    ],
    morphemeGloss:
      'domin-(主人、主宰) + -eer(-āre 动作化尾)：把“当主人”的那套脾气带进每次对话、专横地压人 → 盛气凌人地发号施令',
    mnemonic:
      '小组会上他不停打断别人、替所有人拍板，把队友都当 domin(仆人)——这种一开口就想“domin”的做派叫 domineer',
    examples: [
      {
        en: 'He would domineer over the smallest scheduling conflict, so staff learned to settle things quietly.',
        zh: '就连再小的排班冲突他都要专横插手，于是员工们学会了悄悄把事情处理掉。',
      },
    ],
    collocations: ['domineer over the team', 'a domineering manner', 'refuse to be domineered over'],
    synonyms: ['bully', 'boss around', 'tyrannise'],
    antonyms: ['defer', 'collaborate'],
    cognates: DOMIN_COGNATES.filter((s) => s !== 'domineer'),
    irregularities: [
      '词形注记：domineer 源自荷兰语 domineren（再上溯法语 dominer「统治」），词干 domin- 与 dominate 同出拉丁 dominus；-eer/-ier 是动作化尾的西欧拼写，故本词比 dominate 多一层“架子大、惹人厌”的贬义色彩。',
      '语义边界：domineer 一定是贬义，指“专横地压人、事事要作主”；dominate 中性偏强，可指正当的领先或控制，不必然含贬义。两者是同一 domin 词干的一褒一贬两向。',
      '句法注记：domineer 后常接 over somebody（domineer over the team），也可直接作不及物动词使用。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'domination',
    pos: 'n',
    cefr: 'C1',
    gloss: '支配，统治（状态或行为）',
    decomposition: [
      { form: 'domin', lemma: 'dominus（主人·主宰）', type: 'root', lang: 'latin', coreImage: '主宰·统治' },
      { form: 'ation', lemma: '-ātiō（行为·状态名词）', type: 'suffix', lang: 'latin', coreImage: '主宰这件事及其延续' },
    ],
    morphemeGloss:
      'domin-(主宰) + -ation(-ātiō 行为、状态名词)：主宰这件事本身及其延续下来的状态 → 支配，统治',
    mnemonic:
      '殖民史课上那一页写着三百年的 domination——不是某一场战斗，而是 domin(主宰) 在整段岁月里持续运转的那个状态',
    examples: [
      {
        en: 'The exhibition closed with maps tracing the empire’s domination of the sea lanes.',
        zh: '展览以几幅追溯该帝国对海上航道实施支配的地图收尾。',
      },
    ],
    collocations: ['a century of domination', 'male domination', 'end a period of domination'],
    synonyms: ['control', 'supremacy', 'hegemony'],
    antonyms: ['subjugation', 'liberation'],
    cognates: DOMIN_COGNATES.filter((s) => s !== 'domination'),
    irregularities: [
      '术语边界：domination 是“支配”这一行为或延续的状态（历史、性别、市场等语域），比 dominate（动词动作）更抽象，也比 dominion（属地与主权）更强调过程而非版图。',
      '近义分工：domination 强调压倒性控制；hegemony（霸权）强调以威望与规则主导而非直接强制；supremacy 强调至高地位。本卡不混用。',
      '词形注记：domination 源拉丁 dominātiō（dominor「统治」的 -ātiō 行为名词），经古法语 dominacion 进英语；-ation 是 -ātiō 的英语写法。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
];

const DOMIN_CLOZE: DraftCloze[] = [
  {
    wordId: 'dominate',
    sentence:
      'By the second set the taller player began to ____ the rallies, ending almost every point at the net.',
  },
  {
    wordId: 'dominant',
    sentence:
      'On the ridge stands a single ____ peak that overlooks every smaller hill in the valley.',
  },
  {
    wordId: 'dominion',
    sentence:
      'After the war the treaty left the harbor and its surrounding farms under foreign ____.',
  },
  {
    wordId: 'domineer',
    sentence:
      'The new supervisor would ____ over the smallest mistake, so the team stopped bringing her bad news.',
  },
  {
    wordId: 'domination',
    sentence:
      'The museum’s final room ended the story of the empire’s ____ with a display of its old currency.',
  },
];

const DOMIN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'dominate',
    translation: '到了第二盘，那位身材更高的选手开始主宰回合，几乎每一分都在网前终结。',
    explanation:
      '空位在情态动词 began to 之后作动词原形，宾语 the rallies 与 ending almost every point 说明动作是对回合的压倒性控制；domin(主人) + -ate(动作化) 即“像主人那样发号施令”，故选 dominate；domineer 也是动词但带贬义、需 over 人（domineer over the team），不用于描述正当的赛场领先，dominant / dominion / domination 均非动词，词性直接隔离。',
  },
  {
    wordId: 'dominant',
    translation: '山脊上立着一座突出的主峰，俯瞰着山谷中所有较小的山丘。',
    explanation:
      '空位在 a single 与单数名词 peak 之间作形容词，that overlooks every smaller hill 说明它比周围一切更高更醒目；domin(主宰) + -ant(正在…) 即“正处在主宰位置上的”，故选 dominant；dominate 与 domineer 是动词，dominion 与 domination 是名词，都不能修饰 peak，词性一步排除。',
  },
  {
    wordId: 'dominion',
    translation: '战后条约把那座港口及其周边农田置于外国统治之下。',
    explanation:
      '空位在 under foreign ____ 之中作名词，与 the treaty left the harbor … under … 共同指向“由他国掌握的统治权与属地”；domin(主人) + -ion(-ium 属地名词) 即“主人名下的地与权”，故选 dominion；dominate 与 domineer 是动词，dominant 是形容词，domination 虽是名词但 under foreign domination 侧重支配过程而非条约划定的属地，且本句宾语是港口与农田这一“地”，dominion 更贴合。',
  },
  {
    wordId: 'domineer',
    translation: '那位新主管就连最小的失误都要专横插手，于是团队不再向她报告坏消息。',
    explanation:
      '空位在 would 之后作动词原形，over the smallest mistake 与 stopped bringing her bad news 共同说明她事事压人、令人回避；domin(主人) + -eer(动作化) 即“把主人架子带进每次对话”，故选 domineer；dominate 同为动词，但支配比赛或市场是中性表达，不能与“团队不敢报坏消息”的贬义语境搭配，且 dominate 不接 over + 人，dominant / dominion / domination 均非动词，词性排除。',
  },
  {
    wordId: 'domination',
    translation: '博物馆的最后一个展厅以一批帝国旧货币的陈列，结束了对该帝国支配史的讲述。',
    explanation:
      '空位在 the empire’s ____ 之中作名词，ended the story of… 与 its old currency 说明它是一段持续的支配过程及其历史；domin(主宰) + -ation(-ātiō 状态名词) 即“主宰这件事及其延续”，故选 domination；dominion 也指统治但偏属地与主权（the empire’s dominion 会让人期待一幅版图而非一段故事），dominant 是形容词，dominate 与 domineer 是动词，词性或语义不合。',
  },
];

const DOMIN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '当主人地控制',
      gloss: 'domin + -ate：压倒性地支配比赛、市场、话题',
      hook: '中场覆盖全场，对手传球全被截',
      words: ['dominate'],
    },
    {
      sense: '主人在位的状态',
      gloss: 'domin + -ant：占支配地位的、最突出的',
      hook: '天际线上高出一截的玻璃塔',
      words: ['dominant'],
    },
    {
      sense: '主人的那份权与地',
      gloss: 'domin + -ium：统治权与领地',
      hook: '地图上虚线圈起的那片领地',
      words: ['dominion'],
    },
    {
      sense: '摆主人架子地压人',
      gloss: 'domin + -eer：专横跋扈（贬义）',
      hook: '小组会上事事替人拍板的那位',
      words: ['domineer'],
    },
    {
      sense: '主宰的行为与状态',
      gloss: 'domin + -ātiō：支配这件事及其延续',
      hook: '殖民史书页上那三百年的持续运转',
      words: ['domination'],
    },
  ],
  memoryHook:
    'dominus「主人·主宰」五词是同一个 domin 词干的五种词性切片：动词压场是 dominate，形容在位是 dominant，名词属地是 dominion，动词耍威风是 domineer，名词支配状态是 domination。记“一家之主”这一个画面，五词全部归位。',
  analogies: [
    'dominate 与 domineer 是同一词干的中性与贬义两版：dominate 像主人管好一盘生意，domineer 像主人把家里每个人都当仆人——前者比实力，后者比脾气。',
    'dominion 与 domination 一个是“地”，一个是“事”：dominion 是条约上圈出来的那片领地与主权，domination 是让这片领地持续听话的那个过程；画地图时用 dominion，讲历史时用 domination。',
  ],
};

// ─────────────────────────── arch（ἄρχω / ἄρχων / ἀρχή 统治·起始） ───────────────────────────

const ARCH_COGNATES = ['monarchy', 'anarchy', 'monarch', 'architect', 'archetype'] as const;

const ARCH_WORDS: DraftWord[] = [
  {
    surface: 'monarchy',
    pos: 'n',
    cefr: 'B2',
    gloss: '君主制',
    decomposition: [
      { form: 'mon', lemma: 'μόνος（唯一·单独）', type: 'prefix', lang: 'greek', coreImage: '唯一·单独' },
      { form: 'arch', lemma: 'ἀρχή / ἄρχω（统治·权力）', type: 'root', lang: 'greek', coreImage: '统治·起始' },
      { form: 'y', lemma: '-ία（制度·状态名词的英语写法）', type: 'suffix', lang: 'greek', coreImage: '制度·状态' },
    ],
    morphemeGloss:
      'mon-(唯一) + arch(统治、权力) + -y(-ία 制度名词)：权力只归一个人的统治制度 → 君主制',
    mnemonic:
      '王冠只有一顶，王位上只 mono(一个) 人 arch(掌权)——整套制度围着这一顶王冠转，就叫 monarchy',
    examples: [
      {
        en: 'The monarchy retained its crown but signed away the power to dissolve parliament.',
        zh: '这个君主国保住了王冠，却签下了放弃解散议会之权的文件。',
      },
    ],
    collocations: ['a constitutional monarchy', 'the end of the monarchy', 'under a monarchy'],
    synonyms: ['kingship', 'rule by a king'],
    antonyms: ['republic', 'democracy'],
    cognates: ARCH_COGNATES.filter((s) => s !== 'monarchy'),
    irregularities: [
      'root-teaching-required：monarchy 是 ἄρχω/ἀρχή「统治·起始」根 B2 入口——mon(唯一) + arch(统治) 把“君主制”还原成“一个人掌权的制度”，学生由此抓住 -archy = 某种统治，再进 anarchy(无人掌权) / monarch(那位掌权者) 就有共同抓手。',
      '构词辨析：-archy(-αρχία) 出自 ἀρχή「统治」，本卡标为 root 词素 arch，mon- 只作“数量一”的前缀；与 the-god 族 monotheism 的 mono- 是同一个希腊前缀，但两词词根不同（arch vs theo），不互列同根词。',
      '形近注记：monarchy(制度) 与 monarch(个人) 同根不同层级；拼写 mon- 而非 mono-，因后接辅音 arch。',
    ],
    frequencyRank: 9000,
    difficulty: 1,
  },
  {
    surface: 'anarchy',
    pos: 'n',
    cefr: 'C1',
    gloss: '无政府状态，混乱失序',
    decomposition: [
      { form: 'an', lemma: 'ἀ-（无·没有）', type: 'prefix', lang: 'greek', coreImage: '无·没有' },
      { form: 'arch', lemma: 'ἀρχή / ἄρχω（统治·权力）', type: 'root', lang: 'greek', coreImage: '统治·起始' },
      { form: 'y', lemma: '-ία（制度·状态名词的英语写法）', type: 'suffix', lang: 'greek', coreImage: '制度·状态' },
    ],
    morphemeGloss:
      'an-(没有) + arch(统治) + -y(-ία 状态名词)：没有任何人执掌统治的状态 → 无政府状态',
    mnemonic:
      '突发停电后整条街既无警力也无调度，没有任何 arch(统治) 在场——那种 an(无) 秩序的混乱叫 anarchy',
    examples: [
      {
        en: 'After the strike collapsed, the docks fell into anarchy and no ship could be unloaded.',
        zh: '罢工失败后，码头陷入无政府状态，没有一条船能卸货。',
      },
    ],
    collocations: ['descend into anarchy', 'political anarchy', 'a state of anarchy'],
    synonyms: ['lawlessness', 'chaos', 'disorder'],
    antonyms: ['order', 'government'],
    cognates: ARCH_COGNATES.filter((s) => s !== 'anarchy'),
    irregularities: [
      '构词辨析：an-（ἀ-「无」）与 anarchy 的 arch 组合即“没有统治”，是 arch 族最直观的反义词；同一 ἀ- 否定前缀也出现在 the-god 族 atheism 中（a- 无 + theo 神），但两词词根不同，不互列同根词。',
      '语义边界：anarchy 本义是“无政府状态”，日常使用常带“混乱”色彩但不完全等同 chaotic；无政府主义者（anarchist）主张的是一种政治理想，与“街头混乱”并非同义，教学时宜分开。',
      '拼写注记：元音词干前 ἀ- 写作 an-（同 anarchy / anaemia），辅音词干前写作 a-（同 atheism / atypical）。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'monarch',
    pos: 'n',
    cefr: 'B2',
    gloss: '君主，帝王',
    decomposition: [
      { form: 'mon', lemma: 'μόνος（唯一·单独）', type: 'prefix', lang: 'greek', coreImage: '唯一·单独' },
      { form: 'arch', lemma: 'ἄρχων / ἀρχός（统治者·首领）', type: 'root', lang: 'greek', coreImage: '统治·起始' },
    ],
    morphemeGloss:
      'mon-(唯一) + arch(统治者)：唯一的那位统治者 → 君主，帝王',
    mnemonic:
      '加冕礼上全场单膝跪向一个人，只有他 arch(掌权)、mon(唯一)——戴着王冠走下台阶的那个人是 monarch',
    examples: [
      {
        en: 'The monarch visited the flood zone without an entourage and spoke with residents for an hour.',
        zh: '这位君主没带随从视察了洪水灾区，与居民交谈了一个小时。',
      },
    ],
    collocations: ['reigning monarch', 'an absolute monarch', 'the monarch of the country'],
    synonyms: ['sovereign', 'ruler', 'king or queen'],
    antonyms: ['subject', 'commoner'],
    cognates: ARCH_COGNATES.filter((s) => s !== 'monarch'),
    irregularities: [
      'root-teaching-required：monarch 是 ἄρχω/ἀρχή「统治·起始」根 B2 入口——mon(唯一) + arch(统治者) 把“君主”还原成“唯一的那位掌权者”，学生由此抓住 -arch = 掌权的人，再进 anarchy(无人掌权) / architect(统领工程者) 就有共同抓手。',
      '词形注记：monarch 源希腊 μονάρχης（μόνος「唯一」+ ἀρχός「首领」），经法语 monarque 进英语；词面 mon- 与 monarchy 一致，均因后接辅音 arch。',
      '同形词边界：monarch butterfly（黑脉金斑蝶，北美称“帝王蝶”）得名于其翅上类似王冠的斑纹，本卡取“君主”本义。',
    ],
    frequencyRank: 15000,
    difficulty: 1,
  },
  {
    surface: 'architect',
    pos: 'n',
    cefr: 'B1',
    gloss: '建筑师；（计划、体系的）缔造者',
    decomposition: [
      { form: 'archi', lemma: 'ἀρχή / ἄρχω（首要·统领）', type: 'root', lang: 'greek', coreImage: '统治·起始' },
      { form: 'tect', lemma: '-τέκτων（建造者）', type: 'suffix', lang: 'greek', coreImage: '建造与工艺' },
    ],
    morphemeGloss:
      'archi-(chief，源自 ἀρχή「首要、统领」) + -tect(-τέκτων 建造者)：执掌工程、统领施工的人 → 建筑师；引申为计划或体系的缔造者',
    mnemonic:
      '工地上戴白帽的那位拿着总图 archi(统领) 着钢筋、水电各队，自己也亲手画图——“chief builder”就是 architect',
    examples: [
      {
        en: 'The architect revised the plans so the museum entrance would sit level with the street.',
        zh: '建筑师修改了图纸，让博物馆入口与街面齐平。',
      },
    ],
    collocations: ['a renowned architect', 'the architect of the reform', 'chief architect'],
    synonyms: ['designer', 'planner', 'builder'],
    cognates: ARCH_COGNATES.filter((s) => s !== 'architect'),
    irregularities: [
      'root-teaching-required：architect 是 ἄρχω/ἀρχή「统治·起始」根 B1 入口——archi(chief，源自 ἀρχή 首要·统领) 把“建筑师”还原成“统领工程的人”，学生由此抓住 archi- = 首要，再进 archetype(最初的样式) / anarchy(无统领) 就有共同抓手。',
      '构词分工：-tect 来自希腊 τέκτων「建造者、木匠」（同 carpenter 词族的 tec-），本卡只作后缀标注；本词的 root 词素是 archi(ἀρχή)，不把 -tect 另立为根。',
      '引申用法：architect of a plan / reform 指“（计划、改革的）总设计师、缔造者”，即“统领全局的人”，与本根 archi-「统领」义一脉相承。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'archetype',
    pos: 'n',
    cefr: 'C1',
    gloss: '原型，原始模型；典范',
    decomposition: [
      { form: 'arche', lemma: 'ἀρχή / ἄρχω（起始·源头）', type: 'root', lang: 'greek', coreImage: '统治·起始' },
      { form: 'type', lemma: 'τύπος（模型·样式）', type: 'suffix', lang: 'greek', coreImage: '印出的样式' },
    ],
    morphemeGloss:
      'arche-(最初、起始，源自 ἀρχή) + -type(τύπος 模型、样式)：最早被铸出来的那个样式 → 原型，典范',
    mnemonic:
      '设计团队做了三代样机，最后把第一代那台 arche(最初) 的 type(样式) 摆进展厅当范本——所有后续产品都照它长出来的那个样式叫 archetype',
    examples: [
      {
        en: 'Critics call the detective with a troubled past the archetype of the noir hero.',
        zh: '评论家把那位身世坎坷的侦探称作黑色电影英雄的原型。',
      },
    ],
    collocations: ['a Jungian archetype', 'the archetype of the hero', 'serve as an archetype'],
    synonyms: ['prototype', 'exemplar', 'model'],
    cognates: ARCH_COGNATES.filter((s) => s !== 'archetype'),
    irregularities: [
      '术语边界：archetype 指“最初的、可被反复复制的那个原始模型”，在荣格心理学中特指“原型”（集体无意识中的先天意象）；与 prototype（工程/产品意义上的试制原型）相比，archetype 更偏“典范、范本”色彩。',
      '构词分工：-type 来自希腊 τύπος「打击留下的印痕、样式」（τύπτω「击打」），本卡只作后缀标注，root 词素是 arche(ἀρχή)；台账另立 typ 根，两根不互列同根词。',
      '读音注记：重音在首音节 /ˈɑːkɪtaɪp/，词面 arche- 清晰可切；美音 arch- 读 /ɑɹk-/。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
];

const ARCH_CLOZE: DraftCloze[] = [
  {
    wordId: 'monarchy',
    sentence:
      'The island’s ____ survived the unrest largely because the king had already agreed to share power.',
  },
  {
    wordId: 'anarchy',
    sentence:
      'Once the supply convoy stopped arriving, the camp slid from shortage into ____ within a week.',
  },
  {
    wordId: 'monarch',
    sentence:
      'The ____ lit the first candle at the ceremony and was the last to leave the hall.',
  },
  {
    wordId: 'architect',
    sentence:
      'The ____ presented a model of the library with ramps replacing the original marble stairs.',
  },
  {
    wordId: 'archetype',
    sentence:
      'Film students study the detective story as an ____: the lone investigator, the false lead, the final reveal.',
  },
];

const ARCH_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'monarchy',
    translation: '这座岛国的君主制度之所以在动荡中存续下来，主要是因为国王早已同意分享权力。',
    explanation:
      '空位在定冠词与物主代词之后作单数名词，survived the unrest 与 the king had already agreed to share power 说明它是一种与王权相连的统治制度；mon(唯一) + arch(统治) + -y(制度) 即“一人掌权的制度”，故选 monarchy；monarch 指国王个人（与 the king 同指会造成指称重复），anarchy 是无人掌权的状态、与 survived 语义相反，architect 与 archetype 与政体无关，语境一步锁定。',
  },
  {
    wordId: 'anarchy',
    translation: '补给车队停运后，营地在一周之内从物资短缺滑入了无政府状态。',
    explanation:
      '空位在介词 into 之后作名词，slid from shortage into ____ within a week 说明它是一种秩序全面崩塌的状态；an(无) + arch(统治) + -y(状态) 即“没有任何人掌权”，故选 anarchy；monarchy 与 monarch 都需要有人掌权、与 into 之后的失序方向相反，architect 与 archetype 是人和模型，均不能描述营地的秩序崩塌。',
  },
  {
    wordId: 'monarch',
    translation: '那位君主点燃了典礼上的第一支蜡烛，也是最后一个离开大厅的人。',
    explanation:
      '空位在定冠词之后作单数名词，lit the first candle 与 was the last to leave 说明主语是一位在典礼中居于首位的在位者；mon(唯一) + arch(统治者) 即“唯一的那位掌权者”，故选 monarch；monarchy 是制度而非能点蜡烛的个人，anarchy 是无统治状态、不能作主语，architect 与 archetype 与典礼身份无关，词义与句法共同排除。',
  },
  {
    wordId: 'architect',
    translation: '那位建筑师展示了一座图书馆的模型，用坡道取代了原来的大理石台阶。',
    explanation:
      '空位在定冠词之后作单数名词，presented a model of the library 说明主语是绘制并展示建筑方案的人；archi(chief，源自 ἀρχή 统领) + -tect(建造者) 即“chief builder”，故选 architect；monarch 是君主不设计建筑，monarchy 与 anarchy 是制度状态，archetype 是模型本身而非展示模型的人，词义指向唯一。',
  },
  {
    wordId: 'archetype',
    translation: '电影专业的学生把侦探故事当作一种原型来研究：孤独的调查者、假线索、最后的真相揭晓。',
    explanation:
      '空位在 an 之后作单数名词，其后的冒号列举了三件反复出现的固定元素，说明它是一种被反复套用的原始范式；arche(最初、起始) + -type(τύπος 样式) 即“最早被铸出的那个样式”，故选 archetype；architect 是设计建筑的人、与电影叙事范式无关，monarch 与 monarchy 是君主及制度，anarchy 是失序状态，四者都不能被冒号后的固定套路所定义。',
  },
];

const ARCH_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '一人掌权',
      gloss: 'mon- + arch：唯一的统治者与其制度',
      hook: '一顶王冠，一个掌权的人',
      words: ['monarch', 'monarchy'],
    },
    {
      sense: '无人掌权',
      gloss: 'an- + arch + -y：没有统治的状态',
      hook: '停电后既无警力也无调度的街道',
      words: ['anarchy'],
    },
    {
      sense: '统领工程',
      gloss: 'archi(chief) + -tect(建造者)：执掌施工的人',
      hook: '戴白帽拿总图、统领各工种的那位',
      words: ['architect'],
    },
    {
      sense: '最初的样式',
      gloss: 'arche(起始) + -type(样式)：可被反复复制的范本',
      hook: '摆进展厅当范本的第一代样机',
      words: ['archetype'],
    },
  ],
  memoryHook:
    'ἄρχω / ἀρχή「统治·起始」两向同出一手：mon(唯一) 掌权是 monarch 与 monarchy，an(没有) 掌权是 anarchy，archi(chief) 统领建造是 architect，arche(起始) 为源头是 archetype。抓住“掌权/起始”这两个动作，-arch、-archy、archi-、arche- 四种拼写全部归位。',
  analogies: [
    'monarchy 与 anarchy 是 arch 族最整齐的反义对：一个词里 mon(唯一) + arch(统治) 把权柄交给一人，另一个词里 an(无) + arch(统治) 把权柄清空——只换前缀，制度从“一人独大”翻到“无人在场”。',
    'architect 与 archetype 都取 arch 的“首位”含义但落在不同维度：architect 是空间上的 chief builder（统领工程的人），archetype 是时间上的 first pattern（最初的样式）——一个管“谁来造”，一个管“照什么造”。',
  ],
};

// ─────────────────────────── 单根批次 ───────────────────────────

const CAED_BATCH: BatchDraft = {
  rootId: 'caed',
  words: CAED_WORDS,
  cloze: CAED_CLOZE,
  clozeNotes: CAED_CLOZE_NOTES,
  rootMemory: CAED_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-04',
    note: 'caed 五词全部 claude-fallback（机械池 0/5），按 caedo/caesus「砍·杀」依 originForm 补选，词干 cid/cis/caes 全部回指，词源引文含 caed- 直系证据。',
  },
};

const THE_BATCH: BatchDraft = {
  rootId: 'the',
  words: THE_WORDS,
  cloze: THE_CLOZE,
  clozeNotes: THE_CLOZE_NOTES,
  rootMemory: THE_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-04',
    note: 'the 五词全走 τίθημι「放置·摆定」义链（-sis / θέμα），与 the-god(θεός 神明) 严格分家：互不列 cognates，decomposition lemma 不互串。',
  },
};

const THE_GOD_BATCH: BatchDraft = {
  rootId: 'the-god',
  words: THE_GOD_WORDS,
  cloze: THE_GOD_CLOZE,
  clozeNotes: THE_GOD_CLOZE_NOTES,
  rootMemory: THE_GOD_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-04',
    note: 'the-god 五词共用 θεός 神明词干，后缀分出学问/立场/政体/信仰/谱系；与 the(τίθημι 放置) 异源分流，两族不互列同根词。',
  },
};

const DOMIN_BATCH: BatchDraft = {
  rootId: 'domin',
  words: DOMIN_WORDS,
  cloze: DOMIN_CLOZE,
  clozeNotes: DOMIN_CLOZE_NOTES,
  rootMemory: DOMIN_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-04',
    note: 'domin 五词同出 dominus「主人·主宰」（domus「家屋」一系），词干 domin- 与 -domināt- / -dominātiō 全部回指 originForm。',
  },
};

const ARCH_BATCH: BatchDraft = {
  rootId: 'arch',
  words: ARCH_WORDS,
  cloze: ARCH_CLOZE,
  clozeNotes: ARCH_CLOZE_NOTES,
  rootMemory: ARCH_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-04',
    note: 'arch 五词同出 ἄρχω/ἄρχων/ἀρχή「统治·起始」，arch- / -archy / archi- / arche- 四种拼写均回指 originForm；-tect / -type 只作后缀。',
  },
};

// ─────────────────────────── 组导出 ───────────────────────────

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-27',
  drafts: [CAED_BATCH, THE_BATCH, THE_GOD_BATCH, DOMIN_BATCH, ARCH_BATCH],
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-04',
  note: 'D15 M4 wave-5 组起草：caed/the/the-god/domin/arch',
};
