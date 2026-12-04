import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-4 组草稿 group-26：
 * gloss（γλῶσσα / γλωττίς 舌头·方言）· hab（habeo / habitus / habitare 握有·安居）·
 * par（paro 备办·筹措）· par-equal（par 均等·对等）·
 * erg（ϝέργον / έργον / ἐργάτης 做工·做功）。
 *
 * 硬边界（本组核心）：
 * - 同形异义两根 par / par-equal 词面同为 par-，按 coreImage 严格分家：
 *   备办族（prepare / preparation / apparatus / parade / preparatory）只标 Latin paro；
 *   均等族（par / parity / disparate / disparage / subpar）标 Latin par（均等·对等）。
 *   两族互不列 cognates，decomposition lemma 不得互串。
 * - gloss 取「注释·词义解释」义（一份 gloss = 对难词的简短释义），
 *   不取「光泽」义——光泽义与希腊 γλῶσσα 无关；本组 5 词全部走「舌头·语言」义链。
 * - hab = 握有·安居：habeo（有、握）与 habitare（居住）同根两向——
 *   反复“握持”养成 habit（习惯），住下来的那处地方是 habitat（栖息地）。
 * - erg = 做工·做功：energy（内含做功之力）与 energetic（有干劲的）走正向，
 *   allergy（allo-「异」+ ergon「反应」）走“反常用功”的异常反应义，synergy 是合力。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行（lines 967–1002），
 * 25 词 origin 全为 harvest，无 fallback 词。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 520 词（data/batches/index 的 ALL_WORDS）∪ 本组 25 词；
 * wave-4 其他组（21–26 中非本组）尚未落盘，越池即 error。
 * 本组 5 根在已落盘 520 词中均无同根词条（rootIds 为空），故各词 cognates
 * 只取本根 5 词内的其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── gloss（γλῶσσα / γλωττίς 舌头·方言） ───────────────────────────

const GLOSS_COGNATES = ['gloss', 'glossary', 'diglossia', 'isogloss', 'idioglossia'] as const;

const GLOSS_WORDS: DraftWord[] = [
  {
    surface: 'gloss',
    pos: 'n',
    cefr: 'B2',
    gloss: '简短释义，注解',
    decomposition: [
      { form: 'gloss', lemma: 'γλῶσσα / γλωττίς', type: 'root', lang: 'greek', coreImage: '舌头·方言' },
    ],
    morphemeGloss:
      'gloss 本身即希腊 glōssa「舌头、语言」的英语借形：中世纪抄本旁用一句大白话把难点词“说清楚” → 一份对难词的简短释义，即 gloss',
    mnemonic:
      '读古籍的学生看到生僻词，就在页边写下三五个字的说明——那行用“语言”把词讲明白的小字是 gloss；它贴在纸上，却不是纸面的反光',
    examples: [
      {
        en: 'The editor slipped a one-line gloss under the Latin phrase so first-year readers would not stall.',
        zh: '编辑在那句拉丁语下面加了一行简短释义，免得低年级读者卡住。',
      },
    ],
    collocations: ['a brief gloss on the term', 'gloss in the margin', 'add a gloss to the text'],
    synonyms: ['brief definition', 'annotation', 'explanatory note'],
    cognates: GLOSS_COGNATES.filter((s) => s !== 'gloss'),
    irregularities: [
      'root-teaching-required：gloss 是 γλῶσσα「舌头·语言」根 B2 入口——“对难词的简短释义”本是“用语言把它说明白”，学生由此抓住 gloss = 语言层面的解释，再进 glossary(释义汇编) / diglossia(两种语言并用) 就有共同抓手。',
      '同形异义划界：英语另有名词 gloss「光泽、光亮」（The lacquer has a high gloss），拼写相同但词源不同，本卡片只取「注释、词义解释」义，不取光泽义。',
      '词形来源：英语 gloss 经古法语 glose 承接晚期拉丁 glossa，拉丁文末尾 -a 在英语中脱落；故拆解只标一个 root 词素，词面 gloss 与 lemma γλῶσσα 直接对应。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'glossary',
    pos: 'n',
    cefr: 'C1',
    gloss: '术语表；词汇表',
    decomposition: [
      { form: 'gloss', lemma: 'γλῶσσα / γλωττίς', type: 'root', lang: 'greek', coreImage: '舌头·方言' },
      { form: 'ary', lemma: '-ārium（…的汇编·处所）', type: 'suffix', lang: 'latin', coreImage: '收拢成册的集合' },
    ],
    morphemeGloss:
      'gloss(简短释义) + -ary(汇编、集合名词，-ārium)：把散落各处的释义收拢成一份清单 → 术语表、词汇表',
    mnemonic:
      '化学课本末尾按字母排开的一栏栏中英对照，就是把 gloss(注释) 扫进 ary(一个筐)：全书难词的注释被扫到一起，变成了 glossary',
    examples: [
      {
        en: 'She compiled a glossary of medieval trade terms before translating the merchant’s ledger.',
        zh: '翻译商人的账簿前，她先编了一份中世纪贸易术语表。',
      },
    ],
    collocations: ['a glossary of technical terms', 'append a glossary', 'the glossary at the back'],
    synonyms: ['terminology list', 'word list', 'lexicon'],
    cognates: GLOSS_COGNATES.filter((s) => s !== 'glossary'),
    irregularities: [
      '构词回流：glossary 由希腊 glossa 进入拉丁语后，再以中世纪拉丁 glossarium（-arium「汇编」尾）构出，英语经法语引入；-ary 是拉丁汇编尾的英语写法。',
      '层级区分：glossary 是“释义的集合”（一册、一栏），gloss 是“一条释义”；两者形近而层级不同，教学时用“一句 vs 一册”分开。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'diglossia',
    pos: 'n',
    cefr: 'C2',
    gloss: '双语并用现象（标准语与方言在同一社会并存、各司其职）',
    decomposition: [
      { form: 'di', lemma: 'δύο / δι-（二、两）', type: 'prefix', lang: 'greek', coreImage: '二·成双' },
      { form: 'gloss', lemma: 'γλῶσσα / γλωττίς', type: 'root', lang: 'greek', coreImage: '舌头·方言' },
      { form: 'ia', lemma: '-ια（-ia 状态·现象名词）', type: 'suffix', lang: 'greek', coreImage: '现象·状态' },
    ],
    morphemeGloss:
      'di-(两种) + gloss(语言、方言) + -ia(现象名词)：一个社会里两种语言变体同时在用、按场合分工 → 双语并用现象',
    mnemonic:
      '开罗的报章社论用标准阿拉伯语，邻居吵架用埃及方言——同一个人嘴里跑着两套 gloss(语言)，“一地两语各管一摊”的局面，就是 diglossia',
    examples: [
      {
        en: 'In that coastal town diglossia is ordinary: market sellers use the creole while officials file reports in the standard variety.',
        zh: '在那座海滨小镇，双语并用很平常：市场摊贩说克里奥尔语，官员却用标准语写报告。',
      },
    ],
    collocations: ['a case of diglossia', 'diglossia in the Arab world', 'institutionalised diglossia'],
    synonyms: ['bilingual coexistence', 'language stratification'],
    cognates: GLOSS_COGNATES.filter((s) => s !== 'diglossia'),
    irregularities: [
      '术语边界：diglossia 指“两种变体有社会分工地共存”（标准语管正式场合、方言管日常），由社会语言学家 Ferguson 1959 年依希腊 di- + glōssa + -ia 命名；不等于个人层面的 bilingualism（一个人会两种语言），例句按社会语言学本义写。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'isogloss',
    pos: 'n',
    cefr: 'C2',
    gloss: '等语线（地图上分隔两种方言特征的地理界线）',
    decomposition: [
      { form: 'iso', lemma: 'ἴσος（isos 相等·相同）', type: 'prefix', lang: 'greek', coreImage: '相同·等同' },
      { form: 'gloss', lemma: 'γλῶσσα / γλωττίς', type: 'root', lang: 'greek', coreImage: '舌头·方言' },
    ],
    morphemeGloss:
      'iso-(相同) + gloss(语言特征)：把语言特征相同的点连成线、并标出与外侧不同的位置 → 等语线，方言特征的地理分界',
    mnemonic:
      '方言地图上，把“把锅叫 pot 还是 pan”的同一批村镇圈起来，圈线两侧发音就换了——那条 iso(等同) 的 gloss(语言) 分界线，就是 isogloss',
    examples: [
      {
        en: 'The isogloss separating the “house” pronunciation from the “hoose” one runs just north of the river.',
        zh: '把 house 读成“hoose”的那条等语线，正好从河的北岸经过。',
      },
    ],
    collocations: ['a single isogloss', 'draw an isogloss on the map', 'an isogloss marking the vowel shift'],
    synonyms: ['dialect boundary', 'linguistic dividing line'],
    cognates: GLOSS_COGNATES.filter((s) => s !== 'isogloss'),
    irregularities: [
      '构词辨析：iso- 取“同一条线上各点特征相同”，因此 isogloss 是“把相同特征的点连起来、并标出与外侧不同的界线”；iso- 与拉丁 aequus「均等」的 equi- 不同源，勿混写。',
      '与 diglossia 分工：isogloss 是地图上一条看得见的地理线（空间分隔），diglossia 是社会里两种语言变体的职能分工（场合分隔），一横一纵，不互为同义词。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
  {
    surface: 'idioglossia',
    pos: 'n',
    cefr: 'C2',
    gloss: '自语症，自创语（儿童自创、外人听不懂的私语）',
    decomposition: [
      { form: 'idio', lemma: 'ἴδιος（idios 自己的·私有的）', type: 'prefix', lang: 'greek', coreImage: '自己的·私有的' },
      { form: 'gloss', lemma: 'γλῶσσα / γλωττίς', type: 'root', lang: 'greek', coreImage: '舌头·方言' },
      { form: 'ia', lemma: '-ια（-ia 现象名词）', type: 'suffix', lang: 'greek', coreImage: '现象·状态' },
    ],
    morphemeGloss:
      'idio-(自己的、私人) + gloss(语言) + -ia(现象)：一个人自己发明、只有自己懂的语言现象 → 自语症，自创语',
    mnemonic:
      '孩子独自搭积木时，嘴里冒出一串咿咿呀呀——idio(自家的) gloss(语言) 那套只有他懂的私语，大人凑近也只能听见声音，进不去意思',
    examples: [
      {
        en: 'The therapist noted the girl’s idioglossia: a private stream of sounds she used only while stacking blocks alone.',
        zh: '治疗师记下了女孩的自语症：她只在独自搭积木时，才会发出那串只有她自己懂的声音。',
      },
    ],
    collocations: ['a case of idioglossia', 'document idioglossia in twins', 'diagnose idioglossia'],
    synonyms: ['private speech', 'self-created language'],
    cognates: GLOSS_COGNATES.filter((s) => s !== 'idioglossia'),
    irregularities: [
      '术语边界：idioglossia 是“一个人自创、旁人无法理解的语音体系”，常见于发育期儿童（包括自闭症谱系儿童），也见于双生子之间的私密语（有文献与 cryptophasia 交叠）；本台账取“自语症、自创语”义，教学时注明该术语仍在使用、并非唯一诊断名称。',
    ],
    frequencyRank: 100000,
    difficulty: 3,
  },
];

const GLOSS_CLOZE: DraftCloze[] = [
  {
    wordId: 'gloss',
    sentence: 'The editor slipped a brief ____ beneath the Latin motto above the archway.',
  },
  {
    wordId: 'glossary',
    sentence:
      'Whenever a mineral name baffled them, the students flipped to the alphabetical ____ at the back of the textbook.',
  },
  {
    wordId: 'diglossia',
    sentence:
      'The sociolinguist argued that street talk and courtroom speech there amount to ____, not two separate languages.',
  },
  {
    wordId: 'isogloss',
    sentence: 'On the dialect map, a single ____ marks where the old “church” vowel gives way to the newer one.',
  },
  {
    wordId: 'idioglossia',
    sentence:
      'The speech therapist was asked to document the boy’s ____, a private stream of sounds no classmate could follow.',
  },
];

const GLOSS_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'gloss',
    translation: '编辑在拱门上方的拉丁格言下面加了一行简短释义。',
    explanation:
      '空位在 a brief 之后作单数名词，beneath the Latin motto 说明它是贴在原文旁边的一句说明，给看不懂拉丁语的读者补上意思；gloss(舌头、语言，γλῶσσα) 即“用一句话把难词讲明白”，故选 gloss；glossary 是术语的清单而非单句注解，diglossia 是社会语言现象，isogloss 是地图上的方言界线，idioglossia 是儿童私语，四者都不是可加在一句格言下的单行说明。',
  },
  {
    wordId: 'glossary',
    translation: '每当被矿物名称难住，学生们就翻到课本后面按字母排列的术语表。',
    explanation:
      'flipped to the ____ at the back of the textbook 中空位是单数名词，at the back of the textbook 与 alphabetical 共同说明它是一本书末尾按字母编排的查阅栏目；gloss(释义) + -ary(汇编) 即“把释义汇编成册”，故选 glossary；gloss 只是一条注解，不能作为整体被 flipped to 查阅，diglossia / isogloss / idioglossia 都与课本末尾的词语清单无关。',
  },
  {
    wordId: 'diglossia',
    translation: '那位社会语言学家认为，当地街头交谈和法庭陈词算是一种双语并用现象，而不是两种互不相干的语言。',
    explanation:
      'there amount to ____ 中空位是单数名词，street talk 与 courtroom speech 的对照、以及 not two separate languages 的限定，说明它指同一种语言的两种变体因场合不同而并存；di-(两种) + gloss(语言) + -ia(现象) 即“一地两语各司其职”，故选 diglossia；gloss 与 glossary 是注释及术语表，isogloss 是地理分界线，idioglossia 是个人私语，都不描述全社会的语言分工。',
  },
  {
    wordId: 'isogloss',
    translation: '在方言地图上，一条等语线标出了古老“church”元音让位于新读法的位置。',
    explanation:
      'On the dialect map 与 marks where the old vowel gives way to the newer one 把空位限定为地图上一条标示语言特征更替的界线，a single ____ 要求单数名词；iso-(相同) + gloss(语言特征) 即“连接相同特征点、隔开不同特征的线”，故选 isogloss；gloss 是页边注解不会标在地图上，glossary 是书后的术语表，diglossia 是语言共存现象，idioglossia 是儿童私语，都不能承担地图分界线的功能。',
  },
  {
    wordId: 'idioglossia',
    translation: '言语治疗师被要求记录下男孩的自语症——那串没有同学能听懂的私密声音。',
    explanation:
      'document the boy’s ____ 与其后的同位语 a private stream of sounds no classmate could follow 共同说明空位是一种“只有说话人自己懂”的语言现象，且主语是孩子；idio-(自己的) + gloss(语言) + -ia(现象) 即“自创的私语”，故选 idioglossia；gloss 与 glossary 是解释和术语表，diglossia 是社会层面的双语并存，isogloss 是方言地理界线，都不是一个男孩发出的私密语音流。',
  },
];

const GLOSS_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '舌头·语言→说明',
      gloss: 'γλῶσσα：舌头，也指语言；把难词用语言讲明白',
      hook: '古籍页边一行三五个字的难词注释',
      words: ['gloss', 'glossary'],
    },
    {
      sense: '两种语言并用',
      gloss: 'di- + gloss + -ia：社会里标准语与方言各有分工地共存',
      hook: '报章用标准语，菜场用方言',
      words: ['diglossia'],
    },
    {
      sense: '语言特征的地理分界',
      gloss: 'iso- + gloss：地图上隔开两种方言特征的线',
      hook: '河两岸把同一个词读成两种音',
      words: ['isogloss'],
    },
    {
      sense: '自己发明的私语',
      gloss: 'idio- + gloss + -ia：只有说话人自己懂的语言',
      hook: '孩子独自搭积木时那串咿呀',
      words: ['idioglossia'],
    },
  ],
  memoryHook:
    'γλῶσσα「舌头·方言」：gloss 是把词说明白的一句话，glossary 把这些话汇成表，diglossia 是一个地方并用两种语言，isogloss 是地图上隔开两种说法的线，idioglossia 是一个人自创的私语——五词都从“舌头/语言”出发，只是从一句话走到一张地图。',
  analogies: [
    'gloss 与 glossary 是“一句”与“一册”：页边那一行说明是 gloss，把全书的 gloss 按字母收拢成查阅栏目就成了 glossary。',
    'isogloss 与 diglossia 一横一纵：diglossia 描述同一社会里两种语言变体同时在用的职能分工，isogloss 在地图上画出这两种说法此消彼长的水平界线。',
  ],
};

// ─────────────────────────── hab（habeo / habitus / habitare 握有·安居） ───────────────────────────

const HAB_COGNATES = ['habit', 'habitat', 'inhabit', 'habitual', 'rehabilitate'] as const;

const HAB_WORDS: DraftWord[] = [
  {
    surface: 'habit',
    pos: 'n',
    cefr: 'B2',
    gloss: '习惯，习性',
    decomposition: [
      { form: 'hab', lemma: 'habeo / habitus / habitare', type: 'root', lang: 'latin', coreImage: '握有·安居' },
      { form: 'it', lemma: '-itum / -itus（状态·方式名词）', type: 'suffix', lang: 'latin', coreImage: '长期握持养成的状态' },
    ],
    morphemeGloss:
      'hab-(握有、保持) + -it(状态名词，-itus)：反复保持、拿在手里不放的做事方式 → 习惯、习性',
    mnemonic:
      '每天出门前你都下意识摸一遍口袋——这个被 hab(握着) 重复了上千次的小动作已经不归大脑管，它就是 habit',
    examples: [
      {
        en: 'Reading before sleep became such a firm habit that she now cannot settle down without a book on the nightstand.',
        zh: '睡前阅读成了根深蒂固的习惯，如今床头柜上没有书，她就怎么也安顿不下来。',
      },
    ],
    collocations: ['break a bad habit', 'a daily habit', 'be in the habit of'],
    synonyms: ['custom', 'routine', 'practice'],
    cognates: HAB_COGNATES.filter((s) => s !== 'habit'),
    irregularities: [
      'root-teaching-required：habit 是 hab「握有·安居」根 B2 入口——-it(状态) 把“习惯”还原成“反复握持、保持不放的做事方式”，学生由此抓住“习惯 = 手一直没松开的那个动作”，再进 habitat(安居之地) / habitual(习惯性的) 就有共同抓手。',
      '多义注记：habit 还可指“（教士、修女等的）服装、行头”，词源同为“长期保持不换的一身”；本台账取名词“习惯、习性”为主，服装义作次常用义。',
    ],
    frequencyRank: 1800,
    difficulty: 1,
  },
  {
    surface: 'habitat',
    pos: 'n',
    cefr: 'B2',
    gloss: '栖息地；（生物的）生息环境',
    decomposition: [
      { form: 'hab', lemma: 'habeo / habitus / habitare', type: 'root', lang: 'latin', coreImage: '握有·安居' },
      { form: 'itat', lemma: '-ātus（habitāre 的分词·地点名词）', type: 'suffix', lang: 'latin', coreImage: '安居之处' },
    ],
    morphemeGloss:
      'hab-(安居；habitāre「居住」) + -itat(-ātus 分词地点名词，-it- 承接 habit- 词干)：某种生物“住下来”的那个地方 → 栖息地、生息环境',
    mnemonic:
      '纪录片里解说员说“这是企鹅的 habitat”——hab(安居) + itat(地方)，企鹅一年到头守着的那块冰面，就是它安身的地方',
    examples: [
      {
        en: 'Draining the wetland would destroy the only habitat where the rare crane nests.',
        zh: '排干这片湿地会毁掉那种珍稀鹤类唯一的栖息地。',
      },
    ],
    collocations: ['natural habitat', 'destroy a habitat', 'a suitable habitat'],
    synonyms: ['natural environment', 'home range', 'ecological niche'],
    cognates: HAB_COGNATES.filter((s) => s !== 'habitat'),
    irregularities: [
      'root-teaching-required：habitat 是 hab「安居」根 B2 入口——hab(habitāre 居住) + -itat(-ātus 分词地点名词) 把“栖息地”还原成“生物安身的地方”，学生由此看到 hab 既能指“握有”(habit 习惯) 也能指“安居”(habitat)，一持有、一住下，同根两向。',
      '词源链：habitat 是拉丁语 habitātus（居住地）的直接借用，词干 habit- 来自 habitāre（habitāre < habēre 的频繁式）；英语中 habitat 只作名词，对应的“居住”动词是 inhabit。',
    ],
    frequencyRank: 4500,
    difficulty: 1,
  },
  {
    surface: 'inhabit',
    pos: 'v',
    cefr: 'B2',
    gloss: '居住于，栖居于',
    decomposition: [
      { form: 'in', lemma: 'in-（进入·在…之中）', type: 'prefix', lang: 'latin', coreImage: '进入·在内' },
      { form: 'hab', lemma: 'habeo / habitus / habitare', type: 'root', lang: 'latin', coreImage: '握有·安居' },
      { form: 'it', lemma: '-āre（habitāre 动词尾，经罗曼语弱化为 -it）', type: 'suffix', lang: 'latin', coreImage: '住下·安顿' },
    ],
    morphemeGloss:
      'in-(进入、在…之中) + hab-(安居；habitāre「住下」) + -it(动词词尾，拉丁 -āre 经古法语 enhabiter 弱化)：进入某地并在那里住下来 → 居住于，栖居于',
    mnemonic:
      '候鸟每年秋天按同一张地图往南飞，落到那片湿地里 hab(住下)——它不是路过，是 in(在里面) 安了家，这个动作就是 inhabit',
    examples: [
      {
        en: 'Fewer than two hundred pine martens still inhabit the woodland that gave the reserve its name.',
        zh: '如今只有不到两百只松貂还栖居在那片让这个保护区得名的林地里。',
      },
    ],
    collocations: ['inhabit the marshes', 'inhabit the old quarter', 'tribes that inhabit the valley'],
    synonyms: ['dwell in', 'occupy', 'reside in'],
    cognates: HAB_COGNATES.filter((s) => s !== 'inhabit'),
    irregularities: [
      'root-teaching-required：inhabit 是 hab「安居」根 B2 动词入口——in-(进入) + hab(住下) + -it(动词尾) 把“居住”还原成“进到里面并安顿下来”，学生由此把 inhabit 与 habitat 记成一对：habitat 是“住的地方”，inhabit 是“住进去”，一静一动。',
      '用法注记：inhabit 是及物动词，直接带宾语（inhabit the island），不加介词；名词“居民”是 inhabitant，形容词“适于居住的”是 inhabitable，不宜居住则说 uninhabitable。',
    ],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'habitual',
    pos: 'adj',
    cefr: 'C1',
    gloss: '习惯性的，惯常的',
    decomposition: [
      { form: 'hab', lemma: 'habeo / habitus / habitare', type: 'root', lang: 'latin', coreImage: '握有·安居' },
      { form: 'it', lemma: '-itum / -itus（状态名词）', type: 'suffix', lang: 'latin', coreImage: '长期保持的状态' },
      { form: 'ual', lemma: '-uālis（与…有关的）', type: 'suffix', lang: 'latin', coreImage: '与…状态相关的' },
    ],
    morphemeGloss:
      'hab-(保持、握持) + -it(状态) + -ual(-uālis 与…有关的)：与那种长期保持下来的状态相关的 → 习惯性的，惯常的',
    mnemonic:
      '烟民摸烟盒的手势已经 habitual：hab(保持) it(状态) ual(与…相关)，手不用问脑，自己就完成了那套老动作',
    examples: [
      {
        en: 'His habitual seat by the window had been taken, so he hovered by the door instead.',
        zh: '他惯常坐的靠窗位子被人占了，只好在门边站着。',
      },
    ],
    collocations: ['a habitual offender', 'habitual latecomer', 'habitual gestures'],
    synonyms: ['customary', 'usual', 'wonted'],
    cognates: HAB_COGNATES.filter((s) => s !== 'habitual'),
    irregularities: [
      '构词回流：habitual 由拉丁 habituālis（habit + -uālis）经中世纪法语进入英语，-ual 是 -uālis 的英语写法；与名词 habit 一一对应，与 habitat 的 -itat 分属“形容词化”与“地点名词化”两条尾。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'rehabilitate',
    pos: 'v',
    cefr: 'C1',
    gloss: '使康复，恢复（能力、名誉）；改造（罪犯）',
    decomposition: [
      { form: 're', lemma: 're-（重新·再次）', type: 'prefix', lang: 'latin', coreImage: '重新·回到原处' },
      { form: 'hab', lemma: 'habeo / habitus / habitare', type: 'root', lang: 'latin', coreImage: '握有·安居' },
      { form: 'ilit', lemma: '-ilis（能够…的）→ -itāre（使…）', type: 'suffix', lang: 'latin', coreImage: '使具备能力' },
      { form: 'ate', lemma: '-āre（动词化）', type: 'suffix', lang: 'latin', coreImage: '做·办理' },
    ],
    morphemeGloss:
      're-(重新) + hab(握有、能够驾驭；habeō「有、握」→ habilis「易驾驭的、有能力的」) + -ilit(-ilis 具备…的，-itāre 使…) + -ate(动词尾)：使其重新具备做事、生活的能力 → 康复、恢复名誉；引申为改造（罪犯）',
    mnemonic:
      '受伤的运动员做完最后一次复健动作，教练在表上打钩——re(重新) 让他 hab(重新握得住) 球拍，这一步步夺回能力的过程就是 rehabilitate',
    examples: [
      {
        en: 'Volunteers work to rehabilitate injured otters before returning them to the river.',
        zh: '志愿者们努力让受伤的水獭康复，再把它们放回河里。',
      },
    ],
    collocations: ['rehabilitate the injured animal', 'rehabilitate former prisoners', 'rehabilitate drug addicts'],
    synonyms: ['restore', 'reintegrate', 'reform'],
    cognates: HAB_COGNATES.filter((s) => s !== 'rehabilitate'),
    irregularities: [
      '构词链：habilis（能驾驭的）源自 habeō「握得住」——“握得住”引申为“有能力的”，re- + habilis + -itāre 字面即“重新变得有能力”；rehabilitation 在医学语境是“康复治疗”，在司法语境是“改造、使其重新融入社会”，两义共用“恢复能力”这条根。',
    ],
    frequencyRank: 11000,
    difficulty: 2,
  },
];

const HAB_CLOZE: DraftCloze[] = [
  {
    wordId: 'habit',
    sentence: 'She resolved to drop the midnight snack, but the ____ proved harder to break than she had bargained for.',
  },
  {
    wordId: 'habitat',
    sentence: 'Without the reed beds, the herons would lose the only ____ where they raise their young.',
  },
  {
    wordId: 'inhabit',
    sentence: 'Polar bears ____ the sea ice for most of the year, following the seals they hunt.',
  },
  {
    wordId: 'habitual',
    sentence: 'The ____ loud cough from the next cubicle was starting to fray everyone’s nerves.',
  },
  {
    wordId: 'rehabilitate',
    sentence: 'The sanctuary will ____ the oil-soaked gannet and release it once its feathers recover.',
  },
];

const HAB_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'habit',
    translation: '她决心戒掉深夜吃零食，但这个习惯比她料想的更难改掉。',
    explanation:
      'but the ____ proved harder to break 中空位是单数名词，break 的宾语与 She resolved to drop the midnight snack 共同说明它是一种反复出现、难以改掉的行为；hab-(反复握持) + -it(状态) 即“保持不放的做事方式”，故选 habit；habitat 是生物安顿的地点，不是能被 break 或 drop 的行为，名词词性虽同却无法被谓语搭配接纳。',
  },
  {
    wordId: 'habitat',
    translation: '没有了芦苇床，苍鹭就会失去养育幼鸟的唯一栖息地。',
    explanation:
      'the only ____ where they raise their young 中空位是单数名词，where 引导的定语从句要求它是一处地点，Without the reed beds 说明这个地点正受威胁；hab-(安居，habitāre) + -itat(地点名词) 即“生物住下来的地方”，故选 habitat；habit 是反复的行为而非地点，不能被 where 修饰，也不承接 raise their young。',
  },
  {
    wordId: 'inhabit',
    translation: '北极熊一年中的大部分时间都居住在海冰上，追逐它们捕食的海豹。',
    explanation:
      'Polar bears 后需要谓语动词，宾语 the sea ice 是一片区域，following the seals they hunt 说明主语长年活动于此；in-(进入) + hab(住下) + -it(动词尾) 即“住进并安顿在某地”，故选 inhabit；rehabilitate(使康复) 的宾语应是伤者、病人或名誉这类可被修复的对象，一片海冰无法被“重新赋予能力”。',
  },
  {
    wordId: 'habitual',
    translation: '隔壁工位那阵习惯性的大声咳嗽，开始让所有人都心烦意乱。',
    explanation:
      'The ____ loud cough 中空位修饰名词 cough，需要形容词，fray everyone’s nerves 说明它反复出现、令人烦躁；hab-(保持) + it(状态) + -ual(与…有关的) 即“与长期保持的状态相关”，故选 habitual；本根其余四词分别是名词与动词，词性上便无法充当定语。',
  },
  {
    wordId: 'rehabilitate',
    translation: '保护区会先让那只被油污包裹的鲣鸟康复，等羽毛恢复后再放归。',
    explanation:
      'The sanctuary will 后需要谓语动词，the oil-soaked gannet 是需要救治的对象，once its feathers recover 说明目标是恢复其生存能力；re-(重新) + hab(能够掌控) + -ilit(使具备能力) 即“使其重新有能力”，故选 rehabilitate；inhabit(居住于) 要求宾语是一处可供居住的区域，一只鸟不能成为 sanctuary 居住的地方。',
  },
];

const HAB_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '握持→习惯',
      gloss: 'habēre 反复握住一件事，重复成自然',
      hook: '每晚睡前下意识摸手机的那只手',
      words: ['habit', 'habitual'],
    },
    {
      sense: '安居→栖息地',
      gloss: 'habitāre 住下；生物安身的那处地方',
      hook: '企鹅一年到头守着的那块冰面',
      words: ['habitat', 'inhabit'],
    },
    {
      sense: '重新握得住→康复',
      gloss: 're- + habilis + -itāre：重新获得能力',
      hook: '复健室里一步步夺回握力的运动员',
      words: ['rehabilitate'],
    },
  ],
  memoryHook:
    'habeo / habitus / habitare「握有·安居」：hab 是一只手——握住了不放就成 habit(习惯)，安顿进地里住下就成了 habitat(栖息地)，inhabit 是“住进去”，habitual 是“习惯性的”，rehabilitate 是“重新握得住”；五词都在说这只手怎么安顿自己与世界。',
  analogies: [
    'habit 与 habitat 一个守行为、一个守地盘：habit 是手反复做同一件事留下的印子，habitat 是生物反复回去住的那块地。',
    'inhabit 与 rehabilitate 是 hab 一根的进出两端：inhabit 让生物进入并住下，rehabilitate 让受伤者重新夺回住下、生活的能力。',
  ],
};

// ─────────────────────────── par（paro 备办·筹措） ───────────────────────────

const PAR_COGNATES = ['prepare', 'preparation', 'apparatus', 'parade', 'preparatory'] as const;

const PAR_WORDS: DraftWord[] = [
  {
    surface: 'prepare',
    pos: 'v',
    cefr: 'B2',
    gloss: '准备，预备；筹备（食物、材料）',
    decomposition: [
      { form: 'pre', lemma: 'prae- / pre-（预先·在前）', type: 'prefix', lang: 'latin', coreImage: '预先·提前' },
      { form: 'par', lemma: 'paro', type: 'root', lang: 'latin', coreImage: '备办·筹措' },
      { form: 'e', lemma: '-āre（拉丁第一变位动词尾，英语拼作 -e）', type: 'suffix', lang: 'latin', coreImage: '做·办理' },
    ],
    morphemeGloss:
      'pre-(预先) + par(备办、置办，parāre) + -e(动词词尾，-āre 经罗曼语传入英语)：在事情到来之前先把它办齐 → 准备，预备',
    mnemonic:
      '露营前夜你把帐篷、炉头、头灯一件件摊在客厅地板上核对——pre(提前) par(办齐)，赶在出发前把事办妥，这就是 prepare',
    examples: [
      {
        en: 'Before the board meeting she will prepare three copies of the proposal herself.',
        zh: '董事会开始前，她会亲手把提案复印三份备好。',
      },
    ],
    collocations: ['prepare a report', 'prepare dinner for guests', 'prepare for the exam'],
    synonyms: ['get ready', 'equip', 'arrange'],
    cognates: PAR_COGNATES.filter((s) => s !== 'prepare'),
    irregularities: [
      'root-teaching-required：prepare 是 par「备办·筹措」根 B2 入口——pre-(预先) + par(办) 把“准备”还原成“提前把事办齐”，学生由此抓住 par = 办置，再进 preparation(准备的过程) / preparatory(准备阶段的) 就有共同抓手。',
      '同形异义划界：本词属 Latin paro（备办），与 par-equal 的均等 par 同形不同源，prepare / preparation 不与 par(同等) / parity 互列 cognates。',
    ],
    frequencyRank: 900,
    difficulty: 1,
  },
  {
    surface: 'preparation',
    pos: 'n',
    cefr: 'B2',
    gloss: '准备，预备；制备（的过程或成品）',
    decomposition: [
      { form: 'pre', lemma: 'prae- / pre-（预先·在前）', type: 'prefix', lang: 'latin', coreImage: '预先·提前' },
      { form: 'par', lemma: 'paro', type: 'root', lang: 'latin', coreImage: '备办·筹措' },
      { form: 'ation', lemma: '-ātiō（过程·结果名词）', type: 'suffix', lang: 'latin', coreImage: '办齐的过程与产物' },
    ],
    morphemeGloss:
      'pre-(预先) + par(备办) + -ation(-ātiō 过程、结果名词)：把东西办齐的这个过程及其产物 → 准备、预备；实验与烹饪语境指制备',
    mnemonic:
      '西餐厨房的 mise en place 中文就是 preparation：pre(提前) par(办) ation(过程)，所有配菜按顺序摆好，菜一下锅就不慌——这个“提前办好”的过程，就是 preparation',
    examples: [
      {
        en: 'The preparation for the charity auction took the volunteers two full weekends.',
        zh: '为慈善拍卖做准备花掉了志愿者整整两个周末。',
      },
    ],
    collocations: ['in preparation for', 'food preparation', 'the preparation of samples'],
    synonyms: ['readiness', 'setup', 'arrangement'],
    cognates: PAR_COGNATES.filter((s) => s !== 'preparation'),
    irregularities: [
      'root-teaching-required：preparation 是 par「备办」根 B2 名词锚点——pre- + par + -ation 把名词拆成“提前+办+过程”，学生由此把动词 prepare 与名词 preparation 用同一条 -ation 名词尾接上，并与 apparatus(整套装置) 区分：一个是过程，一个是家当。',
      '多义注记：preparation 既指“准备”这一行为过程（make preparations for…），也可指实验、烹饪中的“制备物”；与形容词 preparatory（准备阶段的）形近义近、词性不同。',
    ],
    frequencyRank: 1100,
    difficulty: 1,
  },
  {
    surface: 'apparatus',
    pos: 'n',
    cefr: 'C1',
    gloss: '整套装置，仪器；机构，组织系统',
    decomposition: [
      { form: 'ap', lemma: 'ad-（朝向·加于，在 p 前同化为 ap-）', type: 'prefix', lang: 'latin', coreImage: '朝向·加于' },
      { form: 'par', lemma: 'paro', type: 'root', lang: 'latin', coreImage: '备办·筹措' },
      { form: 'atus', lemma: '-ātus（分词·名词化）', type: 'suffix', lang: 'latin', coreImage: '已备办的整套物' },
    ],
    morphemeGloss:
      'ap-(= ad- 朝向、加于，遇 p 同化为 ap-) + par(置办、准备) + -atus(分词名词)：为某一目的置办齐备的那一批物件 → 整套装置、仪器；抽象化为完成某事的机构系统',
    mnemonic:
      '化学老师推来一台连着导管和烧瓶的铁架，说“这是反应 apparatus”——ad(为着) par(办齐) atus(那一套)，为做实验置办齐全的一整台，就是 apparatus',
    examples: [
      {
        en: 'The lab replaced its ageing apparatus before the accreditation inspection.',
        zh: '认证检查之前，实验室换掉了老化的整套仪器。',
      },
    ],
    collocations: ['a piece of apparatus', 'laboratory apparatus', 'the state apparatus'],
    synonyms: ['equipment', 'setup', 'machinery'],
    cognates: PAR_COGNATES.filter((s) => s !== 'apparatus'),
    irregularities: [
      '构词辨析：apparatus 是 ad- + parāre 的分词名词，字面义“备办出来的东西”，与 prepare 同根（ad- 遇 p 同化为 ap-）；不与 par-equal 的 parity 同族。',
      '数的用法：apparatus 作集合名词，两套装置说 two pieces of apparatus（规范用法），不说 two apparatuses；政治语境 the state apparatus（国家机器）为引申义。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'parade',
    pos: 'n',
    cefr: 'B2',
    gloss: '游行，检阅；炫耀，展示',
    decomposition: [
      { form: 'par', lemma: 'paro', type: 'root', lang: 'latin', coreImage: '备办·筹措' },
      { form: 'ade', lemma: '-āta / -ada（罗曼语分词·名词化）', type: 'suffix', lang: 'latin', coreImage: '已备办并摆出的状态' },
    ],
    morphemeGloss:
      'par(备办、摆开，parāre) + -ade(-āta 罗曼语分词名词)：把队伍、服装、排场事先备好并摆出来给人看 → 游行、检阅；引申为刻意的炫耀、展示',
    mnemonic:
      '国庆日仪仗队提前一周练习走位——par(备办) ade(摆出来的样子)，把排场练熟了再上街亮相，这场“备好的展示”就是 parade',
    examples: [
      {
        en: 'A lantern parade wound through the old town, each float carrying handmade paper shades.',
        zh: '一场灯笼游行蜿蜒穿过老城，每辆花车都载着手工糊的纸灯罩。',
      },
    ],
    collocations: ['a victory parade', 'the parade route', 'a parade of floats'],
    synonyms: ['procession', 'march', 'spectacle'],
    cognates: PAR_COGNATES.filter((s) => s !== 'parade'),
    irregularities: [
      'root-teaching-required：parade 是 par「备办」根 B2 名词锚点——par(摆开、置办) + -ade(已备办的分词名词) 把“游行”还原成“把排场备好再亮相”，学生由此看到 par 不只造 prepare 这类日常词，也能造 parade 这种“先备后演”的展示词。',
      '语义演变：parade 的罗曼语源头 parata 义为“备好的、摆出的”，经“展示、炫耀”过渡到“公开游行”（词源链 parāta 展示 → 游行），演变如实记录；英语另有动词义“炫耀、招摇”（parade one’s wealth），本台账取名词。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'preparatory',
    pos: 'adj',
    cefr: 'C1',
    gloss: '预备的，准备性的',
    decomposition: [
      { form: 'pre', lemma: 'prae- / pre-（预先·在前）', type: 'prefix', lang: 'latin', coreImage: '预先·提前' },
      { form: 'par', lemma: 'paro', type: 'root', lang: 'latin', coreImage: '备办·筹措' },
      { form: 'atory', lemma: '-ātōrius（与…有关的·供…用的）', type: 'suffix', lang: 'latin', coreImage: '处于准备阶段的' },
    ],
    morphemeGloss:
      'pre-(预先) + par(备办) + -atory(-ātōrius 与…有关的)：处于把事情办齐的阶段的 → 预备的，准备性的',
    mnemonic:
      '医学院第一年那些不碰病人的基础课，就是 preparatory year：pre(提前) par(办) atory(相关)，先把地基备好，才许进手术室',
    examples: [
      {
        en: 'The preparatory course drills lab safety before students touch any chemical.',
        zh: '这门预备课在学生接触任何化学品之前，先训练实验室安全规范。',
      },
    ],
    collocations: ['a preparatory course', 'preparatory school', 'preparatory work'],
    synonyms: ['preliminary', 'introductory', 'foundation'],
    cognates: PAR_COGNATES.filter((s) => s !== 'preparatory'),
    irregularities: [
      '构词与用法：preparatory 来自中世纪拉丁 praeparātōrius，-atory 是 -ātōrius 的英语写法；英式英语 preparatory school 缩作 prep school，是书面语，日常更常说 preliminary / intro。',
    ],
    frequencyRank: 14000,
    difficulty: 2,
  },
];

const PAR_CLOZE: DraftCloze[] = [
  {
    wordId: 'prepare',
    sentence: 'The host asked each guest to ____ one dish so the table would not fall to her alone.',
  },
  {
    wordId: 'preparation',
    sentence: 'The volunteers booked the hall months in ____ for the town’s summer festival.',
  },
  {
    wordId: 'apparatus',
    sentence: 'Each hiker carried a compact cooking ____, though only a few could light it in the rain.',
  },
  {
    wordId: 'parade',
    sentence: 'The veterans’ ____ passed the war memorial while the crowd stood in silence.',
  },
  {
    wordId: 'preparatory',
    sentence: 'Before entering the competition, she took a ____ class to sharpen her footwork.',
  },
];

const PAR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'prepare',
    translation: '主人请每位客人各带一道菜，免得整桌饭菜都落在她一个人身上。',
    explanation:
      'asked each guest to ____ one dish 中空位是带宾语的动词原形，so 从句说明该动作的结果是分担做饭负担；pre-(预先) + par(备办) 即“提前办齐”，故选 prepare；本根其余四词都是名词，词性上无法紧跟 to 并支配 one dish。',
  },
  {
    wordId: 'preparation',
    translation: '志愿者们提前数月预订礼堂，为镇上的夏季节庆做准备。',
    explanation:
      'months in ____ for the town’s summer festival 中空位处于 in…for 固定结构里，要求单数名词，months in 与 for the festival 共同锁定“为某事提前筹措的过程”；pre- + par + -ation(-ātiō 过程名词) 即“提前办齐的过程”，故选 preparation；apparatus 指整套物件、parade 指游行队伍，都嵌不进 in…for 结构充当筹措过程。',
  },
  {
    wordId: 'apparatus',
    translation: '每位徒步者都带了一套轻便的炊事装置，尽管只有几个人能在雨中把它点燃。',
    explanation:
      'a compact cooking ____ 中空位是单数名词，cooking 作定语要求它是一件用于做饭的器具，each hiker carried 说明它可随身携带；ap-(ad- 加于) + par(置办) + -atus(整套物) 即“置办齐备的一批物件”，故选 apparatus；preparation 是过程、parade 是游行队伍，都不是能被 carried 或 lit 的器具。',
  },
  {
    wordId: 'parade',
    translation: '老兵们的游行队伍经过战争纪念碑时，人群肃立默哀。',
    explanation:
      'The veterans’ ____ passed the war memorial 中空位是单数名词作主语，passed 与 while the crowd stood in silence 给出公开仪式的场景；par(摆开、置办) + -ade(已备办的分词名词) 即“备好排场再亮相的队伍”，故选 parade；apparatus 是器具、preparation 是过程，都无法“经过”一处建筑并接受人群注目。',
  },
  {
    wordId: 'preparatory',
    translation: '参赛前，她上了一门预备班打磨步法。',
    explanation:
      'Before entering the competition 与 to sharpen her footwork 说明空位处于正式参赛之前的训练阶段，a ____ class 要求形容词修饰 class；pre- + par + -atory(-ātōrius 与…有关的) 即“处于准备阶段的”，故选 preparatory；本根其余四词分别是动词与名词，不能作 class 的定语。',
  },
];

const PAR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '提前办齐',
      gloss: 'prae- + parāre：在事情到来前把它办妥',
      hook: '出发前夜摊在地板上核对的装备',
      words: ['prepare', 'preparation', 'preparatory'],
    },
    {
      sense: '置办成套',
      gloss: 'ad- + parāre：为某一目的凑齐的一批物件',
      hook: '实验室里连着导管和烧瓶的铁架',
      words: ['apparatus'],
    },
    {
      sense: '备好再亮相',
      gloss: 'parāta → 摆开给人看的队伍',
      hook: '仪仗队提前一周练熟的走位',
      words: ['parade'],
    },
  ],
  memoryHook:
    'paro「备办·筹措」：par 是“把事办齐”——提前办是 prepare，办的过程是 preparation，办的阶段叫 preparatory，办出来的一整套是 apparatus，练熟了摆出来亮相就是 parade。注意它与 par-equal 的均等 par 同形不同源，两族不互列 cognates。',
  analogies: [
    'preparation 与 apparatus 是 paro 的“过程”与“家当”：in preparation for… 描述为节庆忙活的那几周，apparatus 则是实验室里真正摆在台面上的那套瓶瓶罐罐。',
    'parade 与 prepare 共用 par 却一动一静：prepare 是幕后的筹备动作，parade 是筹备完成后的公开亮相；一个在台下备，一个在台上演。',
  ],
};

// ─────────────────────────── par-equal（par 均等·对等） ───────────────────────────

const PAR_EQUAL_COGNATES = ['par', 'parity', 'disparate', 'disparage', 'subpar'] as const;

const PAR_EQUAL_WORDS: DraftWord[] = [
  {
    surface: 'par',
    pos: 'n',
    cefr: 'B2',
    gloss: '同等水平，正常状态；（高尔夫）标准杆',
    decomposition: [
      { form: 'par', lemma: 'par', type: 'root', lang: 'latin', coreImage: '均等·对等' },
    ],
    morphemeGloss:
      'par 本身就是拉丁语 par「相等、同等」：数量、水平上与另一方等同的那个基准 → 同等水平、正常表现；体育计分里“与标准相等的杆数” → 标准杆',
    mnemonic:
      '高尔夫记分卡上的 par 4：标准是四杆，你打了四杆就是“打平 par”——par(相等) 就是那条谁都不多不少的基准线',
    examples: [
      {
        en: 'Her report landed right on par with last quarter’s figures, so the directors had no new questions.',
        zh: '她的报告与上一季度的数据持平，董事们没有再提新问题。',
      },
    ],
    collocations: ['on par with last year', 'feel below par', 'bonds trading at par'],
    synonyms: ['equal standing', 'the standard', 'baseline level'],
    cognates: PAR_EQUAL_COGNATES.filter((s) => s !== 'par'),
    irregularities: [
      'root-teaching-required：par 是 par「均等·对等」根 B2 入口——par 本身就是拉丁语“相等”，学生由此抓住 par = 两边一样多、一样高，再进 parity(对等状态) / disparate(对不上的) / disparage(把人看得低一等) 就有共同抓手。',
      '同形异义划界：本词属 Latin par（均等），与 paro（备办）同形不同源，par(同等) 不与 prepare / apparatus 互列 cognates；golf 语境的“标准杆”是“与既定杆数相等”，仍走“相等”这条根义。',
    ],
    frequencyRank: 5000,
    difficulty: 2,
  },
  {
    surface: 'parity',
    pos: 'n',
    cefr: 'C1',
    gloss: '对等，均等；（物理学）宇称',
    decomposition: [
      { form: 'par', lemma: 'par', type: 'root', lang: 'latin', coreImage: '均等·对等' },
      { form: 'ity', lemma: '-itās（状态·性质名词）', type: 'suffix', lang: 'latin', coreImage: '相等的状态' },
    ],
    morphemeGloss:
      'par(相等) + -ity(-itās 状态名词)：两者在数量、地位上相等的状态 → 对等、均等；物理学中指空间反演下的对称性 → 宇称',
    mnemonic:
      '谈判桌上双方各让一步，薪资 parity 达成——par(相等) ity(状态)，两栏数字终于一边高，这个“相等的状态”就是 parity',
    examples: [
      {
        en: 'Pay parity between the two departments became the union’s main demand.',
        zh: '两个部门之间的薪酬对等成了工会的主要诉求。',
      },
    ],
    collocations: ['pay parity', 'gender parity', 'achieve parity'],
    synonyms: ['equality', 'equivalence', 'equal footing'],
    cognates: PAR_EQUAL_COGNATES.filter((s) => s !== 'parity'),
    irregularities: [
      '多义注记：parity 本义是“相等、对等”，物理学与计算机科学借去表示“宇称”（空间反演对称性）与“奇偶校验”，词源都是“与镜像或参照保持相等”；与名词 par（同等水平）一抽象、一具体。',
    ],
    frequencyRank: 11000,
    difficulty: 2,
  },
  {
    surface: 'disparate',
    pos: 'adj',
    cefr: 'C1',
    gloss: '截然不同的，全然各异的',
    decomposition: [
      { form: 'dis', lemma: 'dis-（分离·相离）', type: 'prefix', lang: 'latin', coreImage: '分离·相离' },
      { form: 'par', lemma: 'par', type: 'root', lang: 'latin', coreImage: '均等·对等' },
      { form: 'ate', lemma: '-ātus（分词·形容词化）', type: 'suffix', lang: 'latin', coreImage: '被分隔而不相等的' },
    ],
    morphemeGloss:
      'dis-(分离、相离) + par(相等) + -ate(分词形容词)：各方面都对不上、彼此分离而不相等的 → 截然不同的，全然各异的',
    mnemonic:
      '把歌剧票根和足球赛门票塞进同一个信封——dis(对不上) par(相等)，两张票毫无共同点，这种“怎么比都不一样”的，就是 disparate',
    examples: [
      {
        en: 'The two proposals addressed disparate problems, so merging them would only blur both.',
        zh: '这两份提案针对的是截然不同的问题，合并只会让两者都变得含混。',
      },
    ],
    collocations: ['disparate groups', 'disparate treatment', 'disparate impact'],
    synonyms: ['utterly different', 'dissimilar', 'mismatched'],
    cognates: PAR_EQUAL_COGNATES.filter((s) => s !== 'disparate'),
    irregularities: [
      '形近辨析：disparate（截然不同的）重音在首音节，末尾 -ate 读 /ət/，是形容词；disparage（贬低）是动词，读 /dɪˈspærɪdʒ/，两者同出 dis- + par，但词性与重音都不同，勿混写。',
    ],
    frequencyRank: 13000,
    difficulty: 2,
  },
  {
    surface: 'disparage',
    pos: 'v',
    cefr: 'C1',
    gloss: '贬低，轻视',
    decomposition: [
      { form: 'dis', lemma: 'dis-（使其低于·脱离）', type: 'prefix', lang: 'latin', coreImage: '往下·使其脱离' },
      { form: 'par', lemma: 'par', type: 'root', lang: 'latin', coreImage: '均等·对等' },
      { form: 'age', lemma: '-agium（行为·状态名词，动词化）', type: 'suffix', lang: 'latin', coreImage: '推离同等地位的行为' },
    ],
    morphemeGloss:
      'dis-(低于、使其脱离) + par(同等地位) + -age(行为)：把人或作品推离其应有的同等地位、看得比它低 → 贬低，轻视',
    mnemonic:
      '同行在评审会上说“这本小说嘛，也就那样”——dis(往下压) par(平起平坐)，他把作品从“同等的一档”按了下去，这个动作就是 disparage',
    examples: [
      {
        en: 'She refused to disparage a rival’s research even when the review turned hostile.',
        zh: '即使评审气氛变得充满敌意，她也不肯贬低竞争对手的研究。',
      },
    ],
    collocations: ['disparage a rival', 'openly disparage the plan', 'never disparage a colleague'],
    synonyms: ['belittle', 'run down', 'denigrate'],
    cognates: PAR_EQUAL_COGNATES.filter((s) => s !== 'disparage'),
    irregularities: [
      '词义演变：disparage 源自古法语 desparagier「与身份不相配地婚配」（des- + parage「身份、地位」，parage 出自 par「相等」）——把人放到低于其相称地位之处，引申为“贬低、轻视”；注意它是动词，不是 disparate 的动词形。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'subpar',
    pos: 'adj',
    cefr: 'C1',
    gloss: '低于一般水平的，不达标的',
    decomposition: [
      { form: 'sub', lemma: 'sub-（低于·在下）', type: 'prefix', lang: 'latin', coreImage: '在下·低于' },
      { form: 'par', lemma: 'par', type: 'root', lang: 'latin', coreImage: '均等·对等' },
    ],
    morphemeGloss:
      'sub-(低于、在…之下) + par(同等水平)：处在同等水平线之下的 → 低于标准的，不达标的',
    mnemonic:
      '质检员在报表上写下 subpar：sub(往下) par(那条平均线)，产品没爬上 par，就落在它下面——同一条线，两种命运',
    examples: [
      {
        en: 'The inspector rejected the whole shipment as subpar and sent it back to the mill.',
        zh: '检验员认定整批货不达标，把它退回了工厂。',
      },
    ],
    collocations: ['subpar performance', 'a subpar season', 'rate the work subpar'],
    synonyms: ['below standard', 'inferior', 'mediocre'],
    antonyms: ['above par', 'top-notch'],
    cognates: PAR_EQUAL_COGNATES.filter((s) => s !== 'subpar'),
    irregularities: [
      '构词直白：subpar 是 sub- + par 的透明复合，属较新的美式英语构词（20 世纪中叶起常见），未走拉丁分词或罗曼语中介；词面含 par 但作整体形容词，与名词 par 词性不同。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
];

const PAR_EQUAL_CLOZE: DraftCloze[] = [
  {
    wordId: 'par',
    sentence: 'Two holes into the round, he felt below ____, so he handed his clubs to his partner and went home.',
  },
  {
    wordId: 'parity',
    sentence: 'The new contract guaranteed pay ____ with the senior team after eighteen months.',
  },
  {
    wordId: 'disparate',
    sentence:
      'The report mixed ____ datasets from two centuries that could not be compared, making any trend line meaningless.',
  },
  {
    wordId: 'disparage',
    sentence: 'The coach never ____ a player in front of the team, even after a costly mistake.',
  },
  {
    wordId: 'subpar',
    sentence: 'A single ____ review can sink a film’s opening weekend when audiences trust critics.',
  },
];

const PAR_EQUAL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'par',
    translation: '开局两洞后他觉得身体不在状态，就把球杆交给同伴，提前回家休息了。',
    explanation:
      'felt below ____ 中空位是 below 后的名词，构成固定短语 below par；Two holes into the round 与 handed his clubs 点明高尔夫场景，felt 说明指身体或发挥低于平常水准；par(拉丁语“相等”) 即“与标准相等”，below par 就是低于那条基准线，故选 par；disparate 是形容词、disparage 是动词，词性不符，subpar 本身已含“低”义，不能再与 below 叠用。',
  },
  {
    wordId: 'parity',
    translation: '新合同保证十八个月后，她的薪酬与资深团队对等。',
    explanation:
      'guaranteed pay ____ with the senior team 中空位是 pay 后的单数名词，with the senior team 要求它表达“与…相当的关系”；par(相等) + -ity(状态名词) 即“对等的状态”，故选 parity；名词 par 的固定说法是 on par with，不能说 pay par with，disparate 为形容词、disparage 为动词，均无法作 pay 的宾语中心语。',
  },
  {
    wordId: 'disparate',
    translation: '报告把来自两个世纪、彼此无法比较的异质数据混在一起，任何趋势线都变得没有意义。',
    explanation:
      'mixed ____ datasets from two centuries 中空位是修饰 datasets 的形容词，that could not be compared 与 making any trend line meaningless 说明问题出在数据彼此不同、无法对接；dis-(分离) + par(相等) + -ate 即“处处对不上”，故选 disparate；subpar 指“质量低于标准”，与能否比较无关，句中强调的是两个世纪数据之间的差异而非好坏，故被排除。',
  },
  {
    wordId: 'disparage',
    translation: '即便球员犯下代价惨重的失误，教练也绝不会当着全队的面贬低他。',
    explanation:
      'The coach never ____ a player in front of the team 中空位是谓语动词，a player 作宾语，even after a costly mistake 说明即便有错也不说难听的话；dis-(使其低于) + par(同等地位) + -age(行为) 即“把人看得低人一等”，故选 disparage；本根其余四词分别是名词与形容词，词性上无法充当谓语并支配 a player。',
  },
  {
    wordId: 'subpar',
    translation: '当观众信任影评人时，一条不及格的评价就可能毁掉一部电影的开画周末。',
    explanation:
      'A single ____ review can sink a film’s opening weekend 中空位是修饰 review 的形容词，sink a film’s opening weekend 说明它带来的是负面、低于预期的评价；sub-(低于) + par(标准线) 即“处在标准之下”，故选 subpar；disparate 指“彼此不同”，一条评价谈不上与谁“对不上”，且“不同”本身不必然拖垮票房，故被语境排除。',
  },
];

const PAR_EQUAL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '相等的基准',
      gloss: '拉丁 par「相等、同等」本身即根',
      hook: '高尔夫记分卡上那条 par 线',
      words: ['par'],
    },
    {
      sense: '对等的状态',
      gloss: 'par + -ity：数量、地位上相等',
      hook: '谈判桌上终于拉平的两栏数字',
      words: ['parity'],
    },
    {
      sense: '对不上→不同',
      gloss: 'dis- + par：分离而不相等',
      hook: '装着歌剧票与球赛票的信封',
      words: ['disparate'],
    },
    {
      sense: '压低一等→贬低',
      gloss: 'dis- + par + -age：把人推离同等地位',
      hook: '评审会上那句“也就那样”',
      words: ['disparage', 'subpar'],
    },
  ],
  memoryHook:
    'Latin par「均等·对等」：par 是那条相等的线，parity 是两头持平的状态，dis- 一出手就把线扯断——disparate 是两边对不上，disparage 是把人压到线以下，subpar 是东西本身就落在线下。注意它与 paro 备办族同形不同源，两族互不列 cognates。',
  analogies: [
    'disparate 与 subpar 是 par 根的两种“不合格”：disparate 是两边根本对不上口（不同），subpar 是单方没够着线（差），一个说“不一样”，一个说“不够好”。',
    'parity 与 disparage 一平一压：parity 让双方站到同一高度，disparage 把其中一方按到高度以下，动词的 dis- 正是把名词 parity 的“平”推翻。',
  ],
};

// ─────────────────────────── erg（ϝέργον / έργον / ἐργάτης 做工·做功） ───────────────────────────

const ERG_COGNATES = ['energy', 'energetic', 'allergy', 'ergonomics', 'synergy'] as const;

const ERG_WORDS: DraftWord[] = [
  {
    surface: 'energy',
    pos: 'n',
    cefr: 'B2',
    gloss: '能量，精力；活力，干劲',
    decomposition: [
      { form: 'en', lemma: 'ἐν（en- 在内·内含）', type: 'prefix', lang: 'greek', coreImage: '在内·内含' },
      { form: 'erg', lemma: 'ϝέργον / έργον / ἐργάτης', type: 'root', lang: 'greek', coreImage: '做工·做功' },
      { form: 'y', lemma: '-εια（-eia 状态·性质名词）', type: 'suffix', lang: 'greek', coreImage: '状态·能力' },
    ],
    morphemeGloss:
      'en-(在内、内含) + erg(做功) + -y(-eia 状态名词)：蕴含在事物内部、能够做功的能力 → 能量；用于人 → 精力、干劲',
    mnemonic:
      '手机只剩 1% 电量时你满屋子找充电器——那块电池里 en(内含) erg(做功) 的本事快耗尽了，这股“能干活的本钱”就是 energy',
    examples: [
      {
        en: 'The wind farm now supplies enough energy to power every home in the valley.',
        zh: '这座风电场如今提供的能量足以驱动山谷里的每一户人家。',
      },
    ],
    collocations: ['renewable energy', 'a burst of energy', 'conserve energy'],
    synonyms: ['vitality', 'power', 'drive'],
    cognates: ERG_COGNATES.filter((s) => s !== 'energy'),
    irregularities: [
      'root-teaching-required：energy 是 erg「做工」根 B2 入口——en-(内含) + erg(做功) + -y(状态) 把“能量”还原成“能做功的本钱”，学生由此抓住 erg = 做事、发力，再进 energetic(有干劲的) / allergy(异常反应) / synergy(合力) 就有共同抓手。',
      '词干说明：erg 在 energy 里写作 -erg-（en-erg-y）；希腊 ἔργον 词首的古字母 digamma ϝ 在古典希腊语中已脱落，英语词面只见 erg。',
      '多义注记：energy 既指物理学“能量”，也日常指“精力、干劲”（full of energy），两义共用“能做功”的核心；与 elegant 等形近词无词源关系。',
    ],
    frequencyRank: 1200,
    difficulty: 1,
  },
  {
    surface: 'energetic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '精力充沛的，充满活力的',
    decomposition: [
      { form: 'en', lemma: 'ἐν（en- 在内·内含）', type: 'prefix', lang: 'greek', coreImage: '在内·内含' },
      { form: 'erg', lemma: 'ϝέργον / έργον / ἐργάτης', type: 'root', lang: 'greek', coreImage: '做工·做功' },
      { form: 'etic', lemma: '-ητικός（-ētikos 具有…性质的·主动的）', type: 'suffix', lang: 'greek', coreImage: '持续出力的性质' },
    ],
    morphemeGloss:
      'en-(内含) + erg(做功) + -etic(-ētikos 具有…性质的)：具备内里做功能力的 → 精力充沛的，充满活力的',
    mnemonic:
      '下午三点的会议室里，只有她还在 energetic 地追问细节——别人电量告急，她像刚充完电，en(内含) erg(做功) 一直没停',
    examples: [
      {
        en: 'The energetic puppy followed every visitor from room to room until it finally collapsed.',
        zh: '那只精力充沛的小狗跟着每位客人从一个房间跑到另一个房间，直到终于累倒。',
      },
    ],
    collocations: ['an energetic child', 'energetic debate', 'energetic efforts'],
    synonyms: ['vigorous', 'lively', 'dynamic'],
    antonyms: ['lethargic', 'listless'],
    cognates: ERG_COGNATES.filter((s) => s !== 'energetic'),
    irregularities: [
      'root-teaching-required：energetic 是 erg「做功」根 B2 形容词锚点——en- + erg + -etic(具有…性质的) 把“精力充沛”还原成“体内一直有活可干的样子”，学生由此把 energy(能量) 与 energetic(有干劲的) 用同一条 -et- 派生线接上。',
      '派生关系：energetic 由希腊 energētikos（ἐνεργέω「起作用」← ἐνέργεια ← en- + ergon）按 -ētikos 模式构成，不是 energy + -ic 的简单加尾；其名词形是 energetics（能学、动力学）。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
  {
    surface: 'allergy',
    pos: 'n',
    cefr: 'B2',
    gloss: '过敏（反应）；厌恶，反感',
    decomposition: [
      { form: 'allo', lemma: 'ἄλλος（allos 其他·相异）', type: 'prefix', lang: 'greek', coreImage: '相异·反常' },
      { form: 'erg', lemma: 'ϝέργον / έργον / ἐργάτης', type: 'root', lang: 'greek', coreImage: '做工·做功' },
      { form: 'y', lemma: '-εια（-eia 状态·现象名词）', type: 'suffix', lang: 'greek', coreImage: '反应状态' },
    ],
    morphemeGloss:
      'allo-(相异、反常) + erg(做功、反应) + -y(状态名词)：身体对原本无害之物做出的反常反应 → 过敏（医学本义“变态反应”）；引申为心理上的反感',
    mnemonic:
      '花粉季一到，有人喷嚏不断——花粉没毒，免疫系统却 allo(当成异己) 地 erg(猛做反应)，这场“对无害之物的反常用功”，就是 allergy',
    examples: [
      {
        en: 'His allergy to peanuts is severe enough that he carries an epinephrine pen everywhere.',
        zh: '他对花生的过敏很严重，走到哪儿都带着肾上腺素笔。',
      },
    ],
    collocations: ['a severe allergy', 'food allergy', 'an allergy to pollen'],
    synonyms: ['hypersensitivity', 'intense aversion'],
    cognates: ERG_COGNATES.filter((s) => s !== 'allergy'),
    irregularities: [
      'root-teaching-required：allergy 是 erg「做功·反应」根 B2 词源锚点——allo-(异样) + erg(做功) 把“过敏”还原成“对无害之物做出的反常反应”，学生由此看到 erg 不只造 energy(正向做功)，也造 allergy(反向乱做功)，一根两向。',
      '本义与日常义：allergy 1906 年由儿科医生 Clemens von Pirquet 依希腊 allo-「其他」+ ergon「反应、做功」命名，本义是医学上的“变态反应”（immunological hypersensitivity），日常口语才松化为“反感、厌恶”（an allergy to hard work）；本台账取“过敏反应”为主。',
    ],
    frequencyRank: 3500,
    difficulty: 1,
  },
  {
    surface: 'ergonomics',
    pos: 'n',
    cefr: 'C1',
    gloss: '人体工学，工效学（研究人与工作环境适配的学科）',
    decomposition: [
      { form: 'erg', lemma: 'ϝέργον / έργον / ἐργάτης', type: 'root', lang: 'greek', coreImage: '做工·做功' },
      { form: 'o', lemma: '-ο（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'nomics', lemma: '-νομία（-nomia 管理·安排的学科）', type: 'suffix', lang: 'greek', coreImage: '安排·法则的学科' },
    ],
    morphemeGloss:
      'erg(劳动、工作) + -o-(连接元音) + -nomics(管理、安排的学科，-nomia)：研究如何让工作安排适配人的身体的学科 → 人体工学，工效学',
    mnemonic:
      '换了把带可调腰托的椅子后，程序员的腰不酸了——erg(干活) + nomics(安排)，把桌椅按人的身体重新排一遍，这门学问就是 ergonomics',
    examples: [
      {
        en: 'The office redesign followed ergonomics, raising screens to eye level and tilting keyboards slightly.',
        zh: '这次办公室改造遵循人体工学，把屏幕抬到与眼平齐，键盘也微微倾斜。',
      },
    ],
    collocations: ['the principles of ergonomics', 'workplace ergonomics', 'apply ergonomics to'],
    synonyms: ['human factors engineering', 'workplace design science'],
    cognates: ERG_COGNATES.filter((s) => s !== 'ergonomics'),
    irregularities: [
      '学科构词：-nomia 来自希腊 νόμος「安排、法则」，与 economics（家务管理→经济学）、astronomy（星体安排→天文学）同尾；ergonomics 由波兰学者 Wojciech Jastrzębowski 于 1857 年依希腊 ergon + nomos 造出，是现代学术造词而非古典继承词。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'synergy',
    pos: 'n',
    cefr: 'C1',
    gloss: '协同，协作增效（整体大于部分之和）',
    decomposition: [
      { form: 'syn', lemma: 'σύν（syn- 共同·一起）', type: 'prefix', lang: 'greek', coreImage: '共同·一起' },
      { form: 'erg', lemma: 'ϝέργον / έργον / ἐργάτης', type: 'root', lang: 'greek', coreImage: '做工·做功' },
      { form: 'y', lemma: '-εια（-eia 状态名词）', type: 'suffix', lang: 'greek', coreImage: '合力状态' },
    ],
    morphemeGloss:
      'syn-(共同、一起) + erg(做功) + -y(状态名词)：几方一起做功所产生的合力效应 → 协同，协作增效',
    mnemonic:
      '双人皮划艇两支桨同时入水，船猛地窜出去——syn(一起) erg(用功)，两份力气合出一份多出来的速度，这种 1+1>2 的劲儿就是 synergy',
    examples: [
      {
        en: 'The merger created real synergy: shared warehouses cut delivery times for both brands.',
        zh: '这次合并产生了真正的协同效应：共用仓库让两个品牌的配送时间都缩短了。',
      },
    ],
    collocations: ['create synergy', 'synergy between teams', 'cost synergy'],
    synonyms: ['cooperation effect', 'combined strength', 'collaborative gain'],
    cognates: ERG_COGNATES.filter((s) => s !== 'synergy'),
    irregularities: [
      '语域注记：synergy 源自希腊 sunergia（σύν「一起」+ ergon「工作」），本义是“协作、合力”；商业与管理语境常把它当时髦词滥用，教学时回到“一起做功”这个朴素本义，避免空泛理解。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
];

const ERG_CLOZE: DraftCloze[] = [
  {
    wordId: 'energy',
    sentence: 'Solar panels store the day’s ____ for use after the sun goes down.',
  },
  {
    wordId: 'energetic',
    sentence: 'By the third lap the ____ frontrunner was still setting a pace the others could not match.',
  },
  {
    wordId: 'allergy',
    sentence: 'The picnic was ruined when a guest’s ____ flared up after a single bite of the cake.',
  },
  {
    wordId: 'ergonomics',
    sentence:
      'The physiotherapist studied the manager’s workstation and prescribed posture fixes drawn from ____.',
  },
  {
    wordId: 'synergy',
    sentence: 'Combining the two research units produced a ____ that neither lab could achieve alone.',
  },
];

const ERG_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'energy',
    translation: '太阳能板把白天的能量储存起来，供太阳下山后使用。',
    explanation:
      'store the day’s ____ for use after the sun goes down 中空位是 store 的宾语、单数名词，after the sun goes down 说明它被留到晚上派用场；en-(内含) + erg(做功) + -y(状态) 即“内含的做功能力”，故选 energy；allergy 是身体反应、ergonomics 是学科、synergy 是合力效果，都不是太阳能板能储存、日落后再释放的东西。',
  },
  {
    wordId: 'energetic',
    translation: '跑到第三圈，那位精力充沛的领跑者依然保持着其他人跟不上的配速。',
    explanation:
      'the ____ frontrunner was still setting a pace 中空位修饰 frontrunner，需要形容词，still setting a pace the others could not match 说明主语体力旺盛、毫不疲态；en- + erg + -etic(具有…性质的) 即“体内一直能做功的”，故选 energetic；本根其余四词皆为名词，词性上无法修饰人。',
  },
  {
    wordId: 'allergy',
    translation: '野餐被搞砸了：一位客人只咬了一口蛋糕，过敏就发作了。',
    explanation:
      'a guest’s ____ flared up 中空位是单数名词作主语，flared up 与 after a single bite of the cake 是过敏急性发作的典型描述；allo-(相异、反常) + erg(反应) 即“对无害之物的反常反应”，故选 allergy；energy 不会“发作”，ergonomics 是学科、synergy 是协作效应，都与食物触发的身体反应无关。',
  },
  {
    wordId: 'ergonomics',
    translation: '理疗师研究了那位经理的工位，开出的人体工学方案改善了他的坐姿。',
    explanation:
      'prescribed posture fixes drawn from ____ 中空位是 from 后的名词，the manager’s workstation 是单数工位、posture fixes 说明要把设施调到适配人的身体；erg(劳动) + -o- + -nomics(管理的学科) 即“安排工作使其适配人的学科”，故选 ergonomics；energy 指能量而非工位设计依据，allergy 是过敏反应，synergy 强调多方合力，而此处只有一张工位、一个人的姿势，谈不上合力，三者均不产生姿势矫正方案。',
  },
  {
    wordId: 'synergy',
    translation: '合并这两个研究单元后，产生了一种任何一家实验室单独都做不到的协同效应。',
    explanation:
      'produced a ____ that neither lab could achieve alone 中空位是单数名词，neither…alone 与 combining the two research units 说明效果来自双方合作；syn-(一起) + erg(做功) + -y(状态) 即“一起做功产生的合力”，故选 synergy；energy 需用 an energy 且指能量本身而非合作效果，allergy 为过敏反应，ergonomics 是工效学科，都不能由两间实验室“合并产生”。',
  },
];

const ERG_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '内里做功之力',
      gloss: 'en- + ergon：蕴含其中、能做功的能力',
      hook: '手机只剩 1% 电量时满屋找充电器',
      words: ['energy', 'energetic'],
    },
    {
      sense: '反常做功',
      gloss: 'allo- + ergon：对无害之物的异常反应',
      hook: '花粉季里停不下来的喷嚏',
      words: ['allergy'],
    },
    {
      sense: '安排工作',
      gloss: 'ergon + nomos：让工作适配人身体的学科',
      hook: '被抬到与眼平齐的屏幕',
      words: ['ergonomics'],
    },
    {
      sense: '合力做功',
      gloss: 'syn- + ergon：几方一起做功的增效',
      hook: '双人艇两桨同时入水那一窜',
      words: ['synergy'],
    },
  ],
  memoryHook:
    'ϝέργον / έργον「做工·做功」：en- 装进去的是 energy，-etic 形容出来就是 energetic，allo- 装反了就成 allergy，nomos 把它安排成 ergonomics，syn- 把几份 erg 合起来就是 synergy——五词都在问同一句：这股“干活的劲儿”从哪来、往哪去。',
  analogies: [
    'energy 与 synergy 是 erg 的单干与合干：energy 是一个人、一块电池里能做多少功，synergy 是几个人把功合到一起时多出来的那一截。',
    'allergy 与 energetic 是 erg 的反向与正向：energetic 是身体把劲儿用在该用的地方，allergy 是劲儿用错了对象——对着无害的花粉猛做反应。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'gloss',
    words: GLOSS_WORDS,
    cloze: GLOSS_CLOZE,
    clozeNotes: GLOSS_CLOZE_NOTES,
    rootMemory: GLOSS_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 967–972），无 fallback；gloss 取「注释·词义解释」义，与「光泽」义划界；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'hab',
    words: HAB_WORDS,
    cloze: HAB_CLOZE,
    clozeNotes: HAB_CLOZE_NOTES,
    rootMemory: HAB_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 973–979），无 fallback；habeo（握有）与 habitare（安居）同根两向；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'par',
    words: PAR_WORDS,
    cloze: PAR_CLOZE,
    clozeNotes: PAR_CLOZE_NOTES,
    rootMemory: PAR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 980–986），无 fallback；paro 备办族，与 par-equal 均等族同形异源，不互列 cognates；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'par-equal',
    words: PAR_EQUAL_WORDS,
    cloze: PAR_EQUAL_CLOZE,
    clozeNotes: PAR_EQUAL_CLOZE_NOTES,
    rootMemory: PAR_EQUAL_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 987–993），无 fallback；Latin par 均等族，与 paro 备办族同形异源，不互列 cognates；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'erg',
    words: ERG_WORDS,
    cloze: ERG_CLOZE,
    clozeNotes: ERG_CLOZE_NOTES,
    rootMemory: ERG_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 994–1002），无 fallback；ergon 做工族，allergy 取医学「变态反应→过敏」本义；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-26',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-04',
  note: 'D15 M4 wave-4 组起草：gloss/hab/par/par-equal/erg',
};
