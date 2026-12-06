import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-6 组草稿 group-34：
 * merge（Latin mergo 浸入·沉没）· bar（Ancient Greek βαρύς / βάρος 重压·秤砣）·
 * hod（Ancient Greek ὁδός 道路·行程）· pter（Ancient Greek πτερόν / πτέρυξ / πτερίσκος
 * 翅膀·羽翼）· rhe（Ancient Greek ῥέω / ῥυτός / ῥύσις 流动·流淌）。
 *
 * 硬边界（本组核心）：
 * - fallback 登记 3 词（台账 origin=claude-fallback，FALLBACK_ROOTS wave-6 已登记
 *   理由，英语读音 + 英文 Etymology 审计 PASS）：
 *   · hod 第 4/5 词 episode / period——池 14 中 method/methodology/cathode 3 词可用
 *     （methodic/hodophobia/hodometer/hodonym 证据前审无 English IPA 废弃），缺口 2 词
 *     依 originForm hodos「道路·行程」补：episode（ἐπεισόδιον epi+eisodos
 *     走入其间→情节·插曲）、period（περίοδος peri+hodos 绕行一周→周期·句期）；
 *     「走入其间」「绕行一周」是本根教学主线，两条钩子写进 mnemonic / cloze / rootMemory。
 *   · pter 第 4 词 pterygoid——池 22 中 pteropod/pterygote/pterygium 证据前审无
 *     English IPA、archaeopteryx 无 Etymology 废弃，池内可用 helicopter/pterodactyl/
 *     pterosaur/apterous 4 词，缺口 1 词依 originForm pteron「翅膀」补 pterygoid
 *     （πτερυγοειδής pteryx+eides 翼状的·解剖学术语），decomposition root
 *     回指冻结 originForm 中的 πτέρυξ、词干取 pterg-。
 * - 同形异义红线：bar = 希腊 βαρύς/βάρος「重·压力」的结合形；与日常名词 bar
 *   （柜台·吧台）拼写相同但不在本根口径内，不互列 cognates。
 * - pter = 翅膀·羽翼：五词共享 pter-，差异全在“后面跟了什么”——螺旋(机器)、
 *   手指(翼手龙)、蜥蜴(翼龙)、-oid(翼突)、a-(无翅)；apterous 是本根最干脆的
 *   正反对照（a- + pter- + -ous）。
 * - rhe = 流动·流淌：rheumat- / rheum / rheo- / -rrhea 是同一“流”装进
 *   体液、分泌物、物质、话语四种容器；logorrhea 的 -rrhea 回指 ῥοία ← ῥέω。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行
 * （lines 1237–1269），pos/cefr 与台账逐词核对相等（闸门只查 surface 覆盖，
 * pos/cefr 等值由父会话独立比对器拦截，此处已自查）。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频与学习难度常识估计，
 * 无权威源。
 *
 * cognate 合法池 = 已落盘 820 词 ∪ 本组 25 词；本波 30 根全部为台账新根
 * （order 147–172），本组 25 词在已落盘 820 词中均无同根词条，故各词 cognates
 * 只取本根 5 词内的其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── merge（mergo 浸入·沉没） ───────────────────────────

const MERGE_COGNATES = ['merge', 'emerge', 'emergency', 'submerge', 'emergent'] as const;

const MERGE_WORDS: DraftWord[] = [
  {
    surface: 'merge',
    pos: 'v',
    cefr: 'B1',
    gloss: '合并，融合；（数据、系统）整合',
    decomposition: [
      {
        form: 'merge',
        lemma: 'mergo',
        type: 'root',
        lang: 'latin',
        coreImage: '浸入·沉没',
      },
    ],
    morphemeGloss:
      'merge-(拉丁动词 mergō 原形，意为 to dip, plunge, sink down into, immerse)：两股水流浸入彼此、边界消失 → 合并、融合；两套数据浸到一起 → 整合',
    mnemonic:
      '把两杯不同颜色的墨水倒进同一只玻璃缸，颜色在水里打着旋融成一种——那种“彼此没入、再也分不开”的状态，就是 merge',
    examples: [
      {
        en: 'The newsroom decided to merge the two regional editions into one weekend paper.',
        zh: '编辑部决定把两份地方版合并成一份周末报。',
      },
    ],
    collocations: ['merge two files', 'merge with another company', 'merge into a single team'],
    synonyms: ['combine', 'unite', 'fuse'],
    antonyms: ['split', 'divide'],
    cognates: MERGE_COGNATES.filter((s) => s !== 'merge'),
    irregularities: [
      'root-teaching-required：merge 是 mergo「浸入·沉没」根 B1 入口——词面即拉丁动词 mergō 原形，把“合并”还原成“两股水浸入彼此、边界消失”，学生由此抓住 merg- 家族“没入”的意象，再进 emerge(浮出水面) / submerge(沉到水下) / emergent(正在浮出的) / emergency(浮出水面的危急时刻) 就有共同抓手。',
      '词源引文：cache 原文 Borrowed from Latin mergō, “to dip; dip in; plunge; sink down into; immerse; overwhelm” —— 英语 merge 直接借自拉丁动词原形，核心即“浸入·沉没”。',
      '用法注记：merge 作及物动词接宾语（merge two files / merge the teams），也可作不及物动词与 with 连用（The two rivers merge downstream）；名词“合并后的新实体”由动词义派生。词面单语素，decomposition 只放 1 个 root 词素。',
    ],
    frequencyRank: 1900,
    difficulty: 2,
  },
  {
    surface: 'emerge',
    pos: 'v',
    cefr: 'B1',
    gloss: '浮现，出现；（从困境中）摆脱出来',
    decomposition: [
      { form: 'e', lemma: 'ex-（向外·从…出来）', type: 'prefix', lang: 'latin', coreImage: '向外·出水' },
      {
        form: 'merg',
        lemma: 'mergo',
        type: 'root',
        lang: 'latin',
        coreImage: '浸入·沉没',
      },
      { form: 'e', lemma: '-er（法语动词原形尾，英语保留末尾 e）', type: 'suffix', lang: 'french', coreImage: '浮出的动作' },
    ],
    morphemeGloss:
      'e-(ex- 向外，ex- 在 m 前脱落 x) + merg-(mergō 浸入、沉没) + -e(-er 法语动词原形尾)：从水下没入之处向外出来 → 浮现、出现；从困境里浮出来 → 摆脱出来',
    mnemonic:
      '潜水员憋着气沉在湖底找耳环，抬头的一瞬破水而出、水面哗地炸开——从 merg(没入) 里 e(出来) 的那一下，就是 emerge',
    examples: [
      {
        en: 'A fox will often emerge from the hedge at dusk to hunt along the field edge.',
        zh: '狐狸常在黄昏时从树篱里钻出来，沿着田边捕猎。',
      },
    ],
    collocations: ['emerge from the water', 'emerge as a leader', 'patterns emerge over time'],
    synonyms: ['appear', 'surface', 'arise'],
    antonyms: ['submerge', 'disappear'],
    cognates: MERGE_COGNATES.filter((s) => s !== 'emerge'),
    irregularities: [
      'root-teaching-required：emerge 是 mergo「浸入·沉没」根 B1 入口——e-(ex- 向外) + merg(浸没) 把“出现”还原成“从没入之处浮出来”，与 submerge(向下入水) 正是一上一下的反向运动，学生由此抓住 merg- 的方向性，再进 merge / emergency / emergent 就有共同抓手。',
      '词源引文：cache 原文 Borrowed from French emerger, from Latin ēmergō “to rise up or out”, from ē- (a variant of ex- “out, forth”) + mergō “to dip, to sink” —— “向外没入处升起”即出现。',
      '词干注记：拉丁 ēmergō 进入英语，前缀 ex- 在 m 前脱落 x，词面保留 e-；末尾 -e 来自法语动词原形 -er 的保留拼写，故拆解 suffix 取 -e 而非 -er。本词是 merg- 家族“向上出水”的方向。',
    ],
    frequencyRank: 1300,
    difficulty: 1,
  },
  {
    surface: 'emergency',
    pos: 'n',
    cefr: 'B1',
    gloss: '紧急情况，突发事件',
    decomposition: [
      { form: 'e', lemma: 'ex-（向外·出）', type: 'prefix', lang: 'latin', coreImage: '向外·出水' },
      {
        form: 'merg',
        lemma: 'mergo',
        type: 'root',
        lang: 'latin',
        coreImage: '浸入·沉没',
      },
      { form: 'ency', lemma: '-entia（现在分词抽象名词尾）', type: 'suffix', lang: 'latin', coreImage: '浮出水面的危急状态' },
    ],
    morphemeGloss:
      'e-(ex- 向外) + merg-(ēmergō 浮出的现在分词 emergens 词干 merg-) + -ency(-entia 抽象名词尾)：不得不浮出水面、再也沉不下去的那个危急状态 → 紧急情况、突发事件',
    mnemonic:
      '深夜厨房冒烟，你一把拔掉电饭煲插头、抄起灭火毯盖上去——火苗刚探头就被按回去的那几秒钟，就是 emerg(浮出) 的险情，也就是 emergency',
    examples: [
      {
        en: 'The hospital keeps a two-week supply of medicine in case an emergency disrupts the chain.',
        zh: '医院储备了两周用量的药品，以防突发事件打断供应。',
      },
    ],
    collocations: ['in an emergency', 'emergency room', 'declare a state of emergency'],
    synonyms: ['crisis', 'urgency', 'exigency'],
    antonyms: ['routine'],
    cognates: MERGE_COGNATES.filter((s) => s !== 'emergency'),
    irregularities: [
      'root-teaching-required：emergency 是 mergo「浸入·沉没」根 B1 入口——e-(向外) + merg(浮出的分词词干) + -ency(-entia 抽象名词) 把“紧急情况”还原成“浮出水面的危急时刻”，与 emerge 同构（动词对名词），学生由此一次拿下 emerge 的名词形态，再进 emergent / merge / submerge 就有共同抓手。',
      '词源引文：cache 原文 Borrowed from Late Latin emergentia, from emergens, present participle of emergo “to emerge, arise, come forth”, equivalent to emergent + -cy (or emerge + -ency); doublet of emergence —— emergency 与 emergence 为同源双式词。',
      '多义注记：emergency 还指“急诊室”（emergency room，口语 ER），由“紧急情况”引申为处理紧急情况的科室；与 emerge(动词 浮现) 同根异品。词面 e+merg+ency 共 9 字母，root 词素取 merg-，不重复计入 emerge。',
    ],
    frequencyRank: 950,
    difficulty: 1,
  },
  {
    surface: 'submerge',
    pos: 'v',
    cefr: 'B2',
    gloss: '淹没，使浸没；（喻）完全压倒',
    decomposition: [
      { form: 'sub', lemma: 'sub-（在…之下）', type: 'prefix', lang: 'latin', coreImage: '向下·水下' },
      {
        form: 'merge',
        lemma: 'mergo',
        type: 'root',
        lang: 'latin',
        coreImage: '浸入·沉没',
      },
    ],
    morphemeGloss:
      'sub-(sub- 在…之下) + merge(mergō 浸入、沉没)：往水面之下没进去 → 淹没、使浸没；被琐事压到水面之下 → 完全压倒',
    mnemonic:
      '暴雨后河水漫过堤坝，整片向日葵田只剩最顶端的花盘还露在水上——被水 sub(从下往上) 盖住、merge(没入) 的那一刻，就是 submerge',
    examples: [
      {
        en: 'Spring meltwater will submerge the lower trail until the creek drops back to its banks.',
        zh: '春季融雪会让下游那段步道一直淹在水里，直到溪水退回河岸。',
      },
    ],
    collocations: ['submerge in water', 'submerge the vegetables', 'feel submerged in work'],
    synonyms: ['flood', 'immerse', 'inundate'],
    antonyms: ['emerge', 'surface'],
    cognates: MERGE_COGNATES.filter((s) => s !== 'submerge'),
    irregularities: [
      'root-teaching-required：submerge 是 mergo「浸入·沉没」根 B2 入口——sub-(在…之下) + merge(浸入) 把“淹没”还原成“往水面之下没进去”，与 emerge(e- 向外 + merg 向上出水) 正好一上一下，学生由此抓住 merg- 的方向性，再进 merge / emergency / emergent 就有共同抓手。',
      '词源引文：cache 原文 Borrowed from Latin submergere, from sub- “under” + mergere “to plunge”; surfact “sub- + merge” —— “在下面浸入”即淹没；cache 还标注了人们把它看作 sub + merge 的表层再切分。',
      '用法注记：submerge 本义是物理淹没（河水淹没步道），也可比喻被工作、情绪“没顶”（feel submerged in work）；派生有 submersible(可下潜的)、submersion(浸没)。例句取不及物“被淹没”义。',
    ],
    frequencyRank: 7600,
    difficulty: 2,
  },
  {
    surface: 'emergent',
    pos: 'adj',
    cefr: 'C1',
    gloss: '新兴的，刚出现的；应急的（医疗义）',
    decomposition: [
      { form: 'e', lemma: 'ex-（向外·出）', type: 'prefix', lang: 'latin', coreImage: '向外·出水' },
      {
        form: 'merg',
        lemma: 'mergo',
        type: 'root',
        lang: 'latin',
        coreImage: '浸入·沉没',
      },
      { form: 'ent', lemma: '-ēns（现在分词形容词尾）', type: 'suffix', lang: 'latin', coreImage: '正在浮出的' },
    ],
    morphemeGloss:
      'e-(ex- 向外) + merg-(ēmergō 浮出的现在分词词干 emerg-) + -ent(-ēns 现在分词形容词)：正在从水面之下浮出来的 → 新兴的、刚出现的；医疗语境“处理突发状况的” → 应急的',
    mnemonic:
      '清晨的湖面先是冒出一串气泡，接着一个湿漉漉的头盔破水而出——头盔还在往上、没完全露出的那一刻，就是 emergent：正在浮出的',
    examples: [
      {
        en: 'Analysts watched three emergent markets for signs that consumer spending was recovering.',
        zh: '分析师盯着三个新兴市场，寻找消费支出回暖的迹象。',
      },
    ],
    collocations: ['emergent technologies', 'emergent economies', 'emergent leadership'],
    synonyms: ['rising', 'developing', 'nascent'],
    antonyms: ['established', 'mature'],
    cognates: MERGE_COGNATES.filter((s) => s !== 'emergent'),
    irregularities: [
      '词源引文：cache 原文 From Latin ēmergēns, present participle of ēmergō; “The medical sense is a back-formation from emergency” —— 形容词“新兴的”走分词 ēmergēns 一支，医疗“应急的”义则是从 emergency 逆构而来。',
      '术语边界：emergent 作“新兴的、刚出现的”是社科、商科常用（emergent economies / emergent technologies）；“涌现的”是复杂系统术语（emergent properties 涌现属性），指整体表现出各部分没有的新性质，本卡 gloss 取前一主义。',
      '构词注记：e + merg + ent 共 8 字母，与 emerge 仅差词尾 -ent/-e；root 词素统一取 merg-、lemma 回指 mergo。',
    ],
    frequencyRank: 6200,
    difficulty: 2,
  },
];

const MERGE_CLOZE: DraftCloze[] = [
  {
    wordId: 'merge',
    sentence: 'The editors chose to ____ the sports desk with the city desk to save printing costs.',
  },
  {
    wordId: 'emerge',
    sentence: 'A rare orchid will ____ from the forest floor only after a summer wildfire has passed.',
  },
  {
    wordId: 'emergency',
    sentence: 'When the pipe burst, the caretaker pressed the ____ button and the building emptied in minutes.',
  },
  {
    wordId: 'submerge',
    sentence: 'Divers located the wreck where the current had begun to ____ the old landing stage.',
  },
  {
    wordId: 'emergent',
    sentence: 'The report ranks ____ economies whose growth is outpacing the global average.',
  },
];

const MERGE_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'merge',
    translation: '编辑们选择把体育编辑部与都市编辑部合并，以节省印刷成本。',
    explanation:
      'chose to ____ the sports desk with the city desk 中空位在 to 之后用动词原形、带宾语 the sports desk，with the city desk 表示“与…并到一起”，语义是把两个部门合成一个；merge-(mergō 浸入彼此、边界消失) 正是“并入彼此”，故选 merge。emerge 虽为动词却是不及物动词、接不住 the sports desk 这个宾语，且语义是“出现”；emergency 是名词、emergent 是形容词，词性都不合 to 之后的动词位；submerge 虽为及物动词却表示“淹没”，与两个编辑部无关。',
  },
  {
    wordId: 'emerge',
    translation: '一场罕见的野火过后，一株稀有兰花才会从林地上冒出来。',
    explanation:
      'will ____ from the forest floor 中空位在情态动词 will 之后用动词原形，from the forest floor 表示“从地面某处出来”，语义是植物破土现身；e-(ex- 向外) + merg(没入之处) 即“从没入处浮出”，故选 emerge。submerge 语义正好相反（沉入地下/水下），emergency 是名词、emergent 是形容词，词性都不合 will 之后的谓语位；merge 是及物动词、不能接 from 短语表“出现”，且“合并森林地面”不成话。',
  },
  {
    wordId: 'emergency',
    translation: '水管爆裂时，管理员按下了紧急按钮，楼里的人几分钟内就撤空了。',
    explanation:
      'pressed the ____ button 中空位位于 the 与 button 之间，作名词定语构成固定场景“按下紧急按钮”，building emptied 说明按钮的功能是应急疏散；emerg(浮出水面的危急状态) + -ency(-entia 抽象名词) → 紧急情况，故选 emergency。merge / emerge / submerge 是动词、emergent 是形容词，都不能像 emergency 那样以名词作定语表示“紧急”这一用途，且 emergent 表“新兴的”，与按钮的疏散功能不符。',
  },
  {
    wordId: 'submerge',
    translation: '潜水员找到了那艘残骸，水流已经开始把旧码头泡进水里。',
    explanation:
      'had begun to ____ the old landing stage 中空位在 begun to 之后用动词原形、带宾语 the old landing stage（旧码头），where 引导水流作用于码头的地点，语义是把码头泡到水下；sub-(在…之下) + merge(浸入) 即“没入水下”，故选 submerge。merge 表“合并”，不会与码头搭配；emerge 语义相反（浮出）；emergency 是名词、emergent 是形容词，词性都不合 begun to 之后的动词位。',
  },
  {
    wordId: 'emergent',
    translation: '报告把那些增速超过全球平均水平的新兴经济体排了名。',
    explanation:
      'ranks ____ economies 中空位在 ranks 之后、economies 之前作前置定语，whose growth is outpacing the global average 说明这些经济体增长快、刚刚崛起；e-(向外浮出) + merg + -ent(正在…的) 即“正在浮出水面的”，故选 emergent。merge / emerge / emergency / submerge 均非形容词（emerge 是不及物动词、不能修饰 economies），语义上也没有一个能表示“新兴”这一发展状态。',
  },
];

const MERGE_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '浸入彼此',
      gloss: 'mergō：两股水没入彼此、边界消失',
      hook: '两杯不同颜色的墨水倒进同一只玻璃缸',
      words: ['merge'],
    },
    {
      sense: '浮出水面',
      gloss: 'ēmergō：从没入之处向外出来',
      hook: '潜水员破水而出的那一瞬',
      words: ['emerge'],
    },
    {
      sense: '危急浮出',
      gloss: 'emergentia：再也沉不下去的危急状态',
      hook: '厨房冒烟时拔插头、盖灭火毯的几秒钟',
      words: ['emergency'],
    },
    {
      sense: '沉入水下',
      gloss: 'submergere：往水面之下没进去',
      hook: '洪水漫过堤坝，只剩向日葵花盘露在水上',
      words: ['submerge'],
    },
    {
      sense: '正在浮出',
      gloss: 'ēmergēns：正在从水面之下浮出来',
      hook: '头盔破水而出、还没完全露出的那一刻',
      words: ['emergent'],
    },
  ],
  memoryHook:
    'mergo 浸入·沉没：先 submerge(沉下去)，浮上来是 emerge，正在浮出的是 emergent，浮出水面的危急时刻叫 emergency，而两股水没入彼此就 merge 了——五个词全在同一条水线上，方向与词性决定词义。',
  analogies: [
    'emerge 与 submerge 是 merg- 的一上一下：一个是往外浮出来，一个是往水下沉进去，反义同根。',
    'emerge 与 emergency 是 merg- 的动词与名词：emerge 是“浮出来”这个动作，emergency 是浮出水面那一刻的危急局面。',
    'emergency 与 emergent 是“状态名词”与“进行形容词”：emergency 是已经发生的紧急情况，emergent 强调“正在浮出”的过程。',
  ],
};

// ─────────────────────────── bar（βαρύς / βάρος 重压·秤砣） ───────────────────────────

const BAR_COGNATES = ['baritone', 'barometer', 'bariatric', 'baryon', 'barometric'] as const;

const BAR_WORDS: DraftWord[] = [
  {
    surface: 'baritone',
    pos: 'n',
    cefr: 'B2',
    gloss: '男中音；男中音歌手',
    decomposition: [
      {
        form: 'bari',
        lemma: 'βαρύς / βάρος',
        type: 'root',
        lang: 'greek',
        coreImage: '重压·秤砣',
      },
      { form: 'tone', lemma: 'τόνος（音调）', type: 'suffix', lang: 'greek', coreImage: '沉重厚实的音' },
    ],
    morphemeGloss:
      'bari-(βαρύς heavy「重的」) + -tone(τόνος tone「音调」，经意大利语 baritono)：音调低而厚重的声音 → 男中音、男中音歌手',
    mnemonic:
      '合唱排练时指挥让男高音退一步、贝斯往前半步，站在中间那个嗓音既压得住全场又唱得出旋律的人——音色 bari(重) 的 ton(音)，就是 baritone',
    examples: [
      {
        en: 'The concert ended with a baritone singing a folk ballad without any accompaniment.',
        zh: '音乐会以一位男中音无伴奏演唱民谣收尾。',
      },
    ],
    collocations: ['a rich baritone voice', 'sing baritone', 'baritone saxophone'],
    synonyms: ['barytone', 'bass-baritone'],
    cognates: BAR_COGNATES.filter((s) => s !== 'baritone'),
    irregularities: [
      'root-teaching-required：baritone 是 βαρύς/βάρος「重·压力」根 B2 入口——bari-(βαρύς heavy) + -tone(τόνος tone) 把“男中音”还原成“厚重低沉的音”，学生由此抓住 bari- = 重的意象，再进 barometer(量重→气压计) / bariatric(治重→减肥医学) / baryon(重粒子) / barometric(测压的) 就有共同抓手。',
      '词源引文：cache 原文 From Italian baritono, from Greek βαρύτονος, from βαρύς “heavy” + τόνος “tone”; doublet of baryton, barytone —— “重音”即男中音，异体拼写 baryton/barytone 为同源双式词，故 synonyms 列 barytone。',
      '术语边界：baritone 指介于 tenor(男高音) 与 bass(男低音) 之间的男声声部，也指该声部歌手；baritone saxophone(中音萨克斯) 是爵士乐队常见乐器，此处 baritone 只取“中低音区”义，不改台账 pos=n。',
    ],
    frequencyRank: 14500,
    difficulty: 2,
  },
  {
    surface: 'barometer',
    pos: 'n',
    cefr: 'B2',
    gloss: '气压计，晴雨表',
    decomposition: [
      {
        form: 'baro',
        lemma: 'βαρύς / βάρος',
        type: 'root',
        lang: 'greek',
        coreImage: '重压·秤砣',
      },
      { form: 'meter', lemma: 'μέτρον（测量仪器）', type: 'suffix', lang: 'greek', coreImage: '量重的仪器' },
    ],
    morphemeGloss:
      'baro-(βάρος weight「重量·压力」的结合形) + -meter(μέτρον measure「测量仪器」)：量空气重量（压力）的仪器 → 气压计、晴雨表',
    mnemonic:
      '出门前祖父总要看一眼壁炉上方那只圆盘——指针往上爬，他说“要变天”，往下掉，他说“放晴”；那只替天量 bari(重) 的 meter(表)，就是 barometer',
    examples: [
      {
        en: 'The barometer fell sharply overnight, so the crew reefed the sails before dawn.',
        zh: '气压计一夜之间急剧下降，船员们在黎明前就收小了风帆。',
      },
    ],
    collocations: ['a mercury barometer', 'barometer reading', 'economic barometer'],
    synonyms: ['pressure gauge', 'weather glass'],
    cognates: BAR_COGNATES.filter((s) => s !== 'barometer'),
    irregularities: [
      'root-teaching-required：barometer 是 βαρύς/βάρος「重·压力」根 B2 入口——baro-(βάρος 重量·气压) + -meter(μέτρον 测量仪) 把“气压计”还原成“量空气重量的仪器”，学生由此看到 baro- 在现代英语里就是“气压”，再进 barometric(气压的) / bariatric / baryon 就有共同抓手。',
      '词源引文：cache 原文 From the affixation baro- + -meter; coined in 1665 by Robert Boyle as a name for the instrument invented by Torricelli some 20 years earlier —— cache 同时给出 PIE *gʷreh₂- 词根标注，bar- 与 grav- 同出“重”义源头。',
      '多义注记：barometer 本义是气象仪器（mercury barometer 水银气压计），引申为“晴雨表、风向标”，用来比喻衡量某种社会情绪的指标（an economic barometer）；其形容词形是 barometric。教学边界：本根 bar- 是希腊重量义，与日常名词 bar（柜台·吧台）拼写相同但不按本根口径处理。',
    ],
    frequencyRank: 13800,
    difficulty: 2,
  },
  {
    surface: 'bariatric',
    pos: 'adj',
    cefr: 'C2',
    gloss: '（医学）肥胖症治疗的，减肥医学的',
    decomposition: [
      {
        form: 'bari',
        lemma: 'βαρύς / βάρος',
        type: 'root',
        lang: 'greek',
        coreImage: '重压·秤砣',
      },
      { form: 'atric', lemma: 'ἰατρός + -ic（治疗医的）', type: 'suffix', lang: 'greek', coreImage: '治重的医' },
    ],
    morphemeGloss:
      'bari-(βαρύς heavy「重」，指体重超重) + -atric(ἰατρός physician「医生」+ -ic)：处理“体重过重”的医学 → 肥胖症治疗的、减肥医学的',
    mnemonic:
      '体检报告上体重一栏被医生圈了两圈，接着他没开药，而是把一张 bari(重) + iatric(医) 的转诊单递给你——去看肥胖门诊，就是 bariatric',
    examples: [
      {
        en: 'After years of failed diets, she finally qualified for bariatric surgery at the teaching hospital.',
        zh: '节食多年屡屡失败后，她终于在教学医院获得了接受减肥手术的资格。',
      },
    ],
    collocations: ['bariatric surgery', 'bariatric medicine', 'a bariatric clinic'],
    synonyms: ['obesity-treating', 'anti-obesity'],
    cognates: BAR_COGNATES.filter((s) => s !== 'bariatric'),
    irregularities: [
      '词源引文：cache 原文 From Greek βαρύς “heavy” + ἰατρός “doctor” + -ic; cache 另标 PIE *gʷreh₂- 词根 —— “治重之医”即减肥医学。',
      '术语边界：bariatric 是专业医学术语，专指超重与肥胖的病因、预防和治疗（bariatric surgery 减肥手术包括胃旁路、袖状胃切除等）；它不是日常的“重”，而是临床意义上的体重管理，比 overweight / obese 的日常说法更技术化，教学按台账 C2 层级处理。',
      '构词注记：bari-(βαρύς) + -atric(ἰατρός「医生」的结合形，与 pediatric(儿科的)、psychiatric(精神病学的) 的 -iatric 同尾)——看到 -iatric 就知道“跟某科医生有关”，看到 bari- 就知道“跟体重有关”。',
    ],
    frequencyRank: 42000,
    difficulty: 3,
  },
  {
    surface: 'baryon',
    pos: 'n',
    cefr: 'C2',
    gloss: '重子（粒子物理：由三个夸克构成的强子）',
    decomposition: [
      {
        form: 'bary',
        lemma: 'βαρύς / βάρος',
        type: 'root',
        lang: 'greek',
        coreImage: '重压·秤砣',
      },
      { form: 'on', lemma: '-on（粒子·量子名词尾）', type: 'suffix', lang: 'greek', coreImage: '重的粒子' },
    ],
    morphemeGloss:
      'bary-(βαρύς heavy「重」的结合形 bary-) + -on(基本粒子名词尾)：质量“重”的基本粒子 → 重子',
    mnemonic:
      '物理课上老师把粒子分成三筐：最轻的 lepton(轻子)、不轻不重的 meson(介子)、最沉的 baryon(重子)——名字就是秤上的读数，bary(重) + on(粒子)',
    examples: [
      {
        en: 'The proton is the lightest baryon, which is why it survives inside ordinary atoms.',
        zh: '质子是最轻的重子，正因如此它才能稳定存在于普通原子中。',
      },
    ],
    collocations: ['baryon number', 'baryon asymmetry', 'baryon decuplet'],
    synonyms: ['hadron', 'nucleon'],
    cognates: BAR_COGNATES.filter((s) => s !== 'baryon'),
    irregularities: [
      '词源引文：cache 原文 Equivalent to the confix baryo- + -on (“particle or quantum”); coined in 1953 by physicist Abraham Pais —— “重粒子”即重子，命名直接取“重”。',
      '术语边界：baryon 是强子(hadron)的一类，由三个夸克组成，包括质子、中子(合称 nucleon 核子)与超子；与之相对 meson(介子)由一正一反两个夸克构成、lepton(轻子)不参与强相互作用。synonyms 字段列 hadron / nucleon 为相邻分类词（上位与下位），教学按“重子 ⊂ 强子、核子 ⊂ 重子”的层级讲，不作严格同义处理。',
      '拼写注记：bary- 中的 y 来自 βαρύς 的 -υ，-on 是希腊粒子名词尾（proton 质子、neutron 中子、electron 电子同尾）；词面 bary + on 共 6 字母。',
    ],
    frequencyRank: 48000,
    difficulty: 3,
  },
  {
    surface: 'barometric',
    pos: 'adj',
    cefr: 'C1',
    gloss: '气压的，气压计的',
    decomposition: [
      {
        form: 'baro',
        lemma: 'βαρύς / βάρος',
        type: 'root',
        lang: 'greek',
        coreImage: '重压·秤砣',
      },
      { form: 'metric', lemma: '-μετρικός（测量的）', type: 'suffix', lang: 'greek', coreImage: '量重的' },
    ],
    morphemeGloss:
      'baro-(βάρος weight「重量·压力」) + -metric(-μετρικός「测量的」，来自 μέτρον)：与气压测量相关的 → 气压的、气压计的',
    mnemonic:
      '飞行员起飞前低头核对仪表，嘴里念着“barometric pressure 一千零十三”——那个跟气压读数绑在一起的形容词，就是 baro(重压) + metric(测量的)',
    examples: [
      {
        en: 'Sudden changes in barometric pressure often trigger headaches in mountain climbers.',
        zh: '气压的骤然变化常会诱发登山者的头痛。',
      },
    ],
    collocations: ['barometric pressure', 'barometric readings', 'barometric altitude'],
    synonyms: ['atmospheric', 'pressure-related'],
    cognates: BAR_COGNATES.filter((s) => s !== 'barometric'),
    irregularities: [
      '词源引文：cache 原文 barometric = the affixation baro- + -metric —— baro- 即 βαρύς/βάρος 的结合形，-metric 来自 μέτρον “测量”，“测气压的”即气压的。',
      '术语边界：barometric pressure(气压) 是气象、航空核心指标，barometric altitude 指按气压推算的飞行高度；它与 barometer(仪器)、barometry(测量行为) 构成 n(仪器) / adj(读数的) / 行为名 三级，学生按“仪器—读数—读数的”链条记。',
      '形近辨析：barometric 与 baritone 同以 bari/baro- 起头但义分两向——前者通“气压”，后者通“重音”；教学以 -metric(测量的) vs -tone(音调) 的词尾分家。',
    ],
    frequencyRank: 36000,
    difficulty: 2,
  },
];

const BAR_CLOZE: DraftCloze[] = [
  {
    wordId: 'baritone',
    sentence: 'The choir still needed someone who could hold the ____ part through the final chorus.',
  },
  {
    wordId: 'barometer',
    sentence: 'Grandfather tapped the glass of the wall ____ each evening before reaching for his umbrella.',
  },
  {
    wordId: 'bariatric',
    sentence: 'The surgeon explained the risks of ____ surgery before booking the pre-operative tests.',
  },
  {
    wordId: 'baryon',
    sentence: 'A proton counts as one ____ because it is built from three quarks.',
  },
  {
    wordId: 'barometric',
    sentence: 'The pilot rejected the flight plan when ____ pressure dropped below the safe limit.',
  },
];

const BAR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'baritone',
    translation: '合唱团仍需要有人把男中音声部稳稳唱到最后一段副歌。',
    explanation:
      'hold the ____ part through the final chorus 中空位被 the 与 part 夹住，作声部名称的名词，hold a part 指“唱稳某个声部”；bari-(βαρύς 重) + tone(τόνος 音) 即“重而低的音”，故选 baritone。barometer 是气压计、baryon 是粒子，都不是声部；bariatric 与 barometric 是形容词，不能作 the … part 里的声部名，且语义与歌唱无关。',
  },
  {
    wordId: 'barometer',
    translation: '祖父每晚都要敲一敲墙上那台气压计的玻璃罩，才决定要不要拿伞。',
    explanation:
      'tapped the glass of the wall ____ 中空位是挂在墙上的仪器，tapped the glass（敲玻璃罩）是老式气象仪器的典型动作，before reaching for his umbrella 说明它预报天气；baro-(βάρος 气压) + -meter(μέτρον 测量仪) 即气压计，故选 barometer。baritone 是歌手、baryon 是粒子，均非墙上的表；bariatric / barometric 是形容词，不能作 wall 之后的名词，且 barometric 需要接 pressure 才成话。',
  },
  {
    wordId: 'bariatric',
    translation: '外科医生在安排术前检查前，先解释了减肥手术的风险。',
    explanation:
      'risks of ____ surgery before booking the pre-operative tests 中空位在 of 与 surgery 之间作定语，pre-operative tests（术前检查）与 surgeon（外科医生）说明这是一场减重手术；bari-(βαρύς 重，指超重) + -atric(ἰατρός 医) 即“治肥胖的医”，故选 bariatric。baritone / barometer / baryon 是名词、修饰不了 surgery；barometric 是形容词但意为“气压的”，“气压手术”不成话。',
  },
  {
    wordId: 'baryon',
    translation: '质子算作一个重子，因为它由三个夸克构成。',
    explanation:
      'counts as one ____ because it is built from three quarks 中空位是被 one 修饰的单数名词，because 从句给出的正是重子的定义（由三个夸克构成的强子）；bary-(βαρύς 重) + -on(粒子尾) 即“重粒子”，故选 baryon。baritone（歌手）与 barometer（气压计）是日常名词、与夸克无关；bariatric / barometric 是形容词，不能作 one 之后的名词，词性与语义都不合。',
  },
  {
    wordId: 'barometric',
    translation: '气压降到安全限度以下时，飞行员否决了那份飞行计划。',
    explanation:
      'when ____ pressure dropped below the safe limit 中空位在 pressure 之前作定语，dropped below the safe limit 是仪表读数下降、与飞行员拒飞的语境相合；baro-(βάρος 气压) + -metric(-μετρικός 测量的) 即“气压的”，故选 barometric。barometer 是名词，名词作定语时应说 the barometer showed… 而非 barometer pressure；baritone / bariatric / baryon 语义均与飞行仪表无关。',
  },
];

const BAR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '音之重',
      gloss: 'βαρύτονος：音调低而厚重',
      hook: '合唱排练里压得住全场的那个中间声部',
      words: ['baritone'],
    },
    {
      sense: '量重之器',
      gloss: 'βάρος + μέτρον：量空气重量（压力）的仪器',
      hook: '祖父敲玻璃罩看指针再决定带不带伞',
      words: ['barometer'],
    },
    {
      sense: '治重之医',
      gloss: 'βαρύς + ἰατρός：处理超重的医学',
      hook: '体检单被圈出的体重与那张转诊单',
      words: ['bariatric'],
    },
    {
      sense: '重的粒子',
      gloss: 'bary- + -on：由三个夸克构成的强子',
      hook: '老师把粒子分成轻子、介子、重子三筐',
      words: ['baryon'],
    },
    {
      sense: '测压的',
      gloss: 'βάρος + -μετρικός：与气压测量相关的',
      hook: '飞行员起飞前念出的那串气压读数',
      words: ['barometric'],
    },
  ],
  memoryHook:
    'βαρύς / βάρος「重·压力」：baritone 是重的音，barometer 是量重（气压）的表，barometric 是那读数的形容词，bariatric 是治重（肥胖）的医，baryon 是重的粒子——“重”被安在音、表、医、粒子四把不同的秤上。',
  analogies: [
    'barometer 与 barometric 是“仪器”与“读数的”：一个是量气压的那只表，一个是气压读数本身的形容词。',
    'baritone 与 bariatric 都以 bari- 起头却义分两向：前者把“重”用在音色上，后者把“重”用在体重上，词尾 -tone / -atric 决定去向。',
    'baritone 与 baryon 是“重”的日常与物理两副面孔：一个是听得见的低音，一个是秤不出来的重粒子。',
  ],
};

// ─────────────────────────── hod（ὁδός 道路·行程） ───────────────────────────

const HOD_COGNATES = ['method', 'methodology', 'episode', 'cathode', 'period'] as const;

const HOD_WORDS: DraftWord[] = [
  {
    surface: 'method',
    pos: 'n',
    cefr: 'A2',
    gloss: '方法，办法',
    decomposition: [
      { form: 'meth', lemma: 'μετά（随…之后·循迹追踪）', type: 'prefix', lang: 'greek', coreImage: '循着…走' },
      {
        form: 'od',
        lemma: 'ὁδός',
        type: 'root',
        lang: 'greek',
        coreImage: '道路·行程',
      },
    ],
    morphemeGloss:
      'meth-(μετά after「随…之后、循迹追踪」，与 ὁδός 组合时 τ 弱化) + od-(ὁδός way「道路」)：循着一条路往前走 → 方法、办法',
    mnemonic:
      '第一次去山里的民宿，主人发来一张手绘路线图：先沿溪流，再过石桥，最后数到第七棵松树左转——照着这条 od(路) meth(循迹) 走，你就有 method 了',
    examples: [
      {
        en: 'The lab adopted a new method for counting plankton that cut the work in half.',
        zh: '实验室采用了一种数浮游生物的新方法，工作量减少了一半。',
      },
    ],
    collocations: ['a reliable method', 'the scientific method', 'a method of payment'],
    synonyms: ['approach', 'technique', 'procedure'],
    cognates: HOD_COGNATES.filter((s) => s !== 'method'),
    irregularities: [
      'root-teaching-required：method 是 ὁδός「道路·行程」根 A2 入口——meth-(μετά 循迹) + od-(ὁδός 道路) 把“方法”还原成“循着一条路走”，学生由此抓住 hod-/od- 的核心意象“路”，再进 methodology(关于方法的学问) / episode(走入其间→插曲) / period(绕行一周→周期) / cathode(下行之路→阴极) 就有共同抓手。',
      '词源引文：cache 原文 Borrowed from French méthode, from Latin methodus, from Greek μέθοδος; surfact “met- + hod-”, see also -ode and hodo- —— μέθοδος 即 μετά “循迹” + ὁδός “路”，“循路而行”就是方法。',
      '多义注记：method 作名词既指具体办法（a method of payment 支付方式），也指成体系的做法（the scientific method 科学方法）；cache 用法注记它后接 of / to / for 引出目的。教学边界：本根 hod- 是希腊“路”，与 method 词面的 meth- 前缀分家，root 词素只算 od-。',
    ],
    frequencyRank: 210,
    difficulty: 1,
  },
  {
    surface: 'methodology',
    pos: 'n',
    cefr: 'B2',
    gloss: '方法论，研究方法体系',
    decomposition: [
      { form: 'meth', lemma: 'μετά（循迹追踪）', type: 'prefix', lang: 'greek', coreImage: '循着…走' },
      {
        form: 'od',
        lemma: 'ὁδός',
        type: 'root',
        lang: 'greek',
        coreImage: '道路·行程',
      },
      { form: 'ology', lemma: '-λογία（…学）', type: 'suffix', lang: 'greek', coreImage: '关于道路的学问' },
    ],
    morphemeGloss:
      'meth-(循迹) + od-(道路) = method(方法) + -ology(-λογία 研究、学问)：关于“怎么选路、怎么走路”的学问 → 方法论、研究方法体系',
    mnemonic:
      '两个调查组都在问同一个问题，却一个发问卷、一个做访谈——他们争的不是答案，是 meth·od(方法) 背后那套 -ology(学问)，也就是 methodology',
    examples: [
      {
        en: 'Her doctoral thesis devoted two chapters to the methodology behind the field interviews.',
        zh: '她的博士论文用了两章篇幅交代实地访谈背后的方法论。',
      },
    ],
    collocations: ['research methodology', 'teaching methodology', 'methodology chapter'],
    synonyms: ['approach', 'analytic framework'],
    cognates: HOD_COGNATES.filter((s) => s !== 'methodology'),
    irregularities: [
      'root-teaching-required：methodology 是 ὁδός「道路」根 B2 入口——method(循路) + -ology(-λογία …学) 把“方法论”还原成“关于怎么走路的学问”，学生由此看到 method(具体做法) 与 methodology(方法论) 仅差一个 -ology 的层级差，再进 episode / period / cathode 就知道 od- 一路在“路”。',
      '词源引文：cache 原文 From French méthodologie; surfact “method + -ology” —— cache 直接给出表层再切分，-ology 即希腊 -λογία “…的研究”。',
      '术语边界：methodology 在学术写作中指研究设计的整体论证（为什么用这种方法、样本怎么抽、误差怎么控），比 method(具体做法) 高一层；日常口语偶被宽泛当 method 用，教学按 B2 学术语域处理，pos=名词与台账一致。',
    ],
    frequencyRank: 3200,
    difficulty: 2,
  },
  {
    surface: 'episode',
    pos: 'n',
    cefr: 'B1',
    gloss: '（电视剧等的）一集；插曲，事件',
    decomposition: [
      { form: 'epi', lemma: 'ἐπί（在其后·附加·岔入）', type: 'prefix', lang: 'greek', coreImage: '随后·岔入' },
      {
        form: 'sod',
        lemma: 'ὁδός',
        type: 'root',
        lang: 'greek',
        coreImage: '道路·行程',
      },
      { form: 'e', lemma: '-ιον（希腊中性名词尾经拉丁 -ium 与法语 -e）', type: 'suffix', lang: 'greek', coreImage: '一段路' },
    ],
    morphemeGloss:
      'epi-(ἐπί on「在其后、附加」) + sod-(ὁδός way「道路」；希腊原形 ἐπεισόδιον ἐπί+εἰς+ὁδός，εἰς into「进入」的 s 融进词干) + -e(-ιον 经拉丁 -ium、法语 -e)：本来不在主路上、又“走入其间”的一段岔路 → 插曲、情节；播出带上的一段 → 电视剧的一集',
    mnemonic:
      '追剧看到进度条只剩一小截却还没到高潮，原来这一集只是 epi(岔入) 一条 od(路) 的插曲——你走进的这一段，就是 episode',
    examples: [
      {
        en: 'The final episode of the series left the detective’s fate deliberately unanswered.',
        zh: '该剧的最后一集故意对侦探的命运留白。',
      },
    ],
    collocations: ['a TV episode', 'an embarrassing episode', 'an episode of the podcast'],
    synonyms: ['installment', 'chapter', 'segment'],
    cognates: HOD_COGNATES.filter((s) => s !== 'episode'),
    irregularities: [
      'root-teaching-required：episode 是 ὁδός「道路」根 B1 入口——epi-(ἐπί 岔入) + sod-(ὁδός 道路，希腊 εἰς「进入」融合其中) 把“一集、插曲”还原成“走入其间的一段岔路”，与 period(绕行一周→周期) 正好一入一绕，是本根教学主线的两个钩子，学生由此抓住 hodos 的叙事隐喻，再进 method / methodology / cathode 就有共同抓手。',
      '词源引文：cache 原文 From French épisode, from Late Latin *epīsodium, from Greek ἐπεισόδιον “a parenthetic addition, episode”, neuter of ἐπεισόδιος “following upon the entrance, coming in besides, adventitious”, from ἐπί “on” + εἰς “into” + ὁδός “way” —— “在其后进入的一段路”即插曲。',
      'fallback 登记：台账 origin=claude-fallback，FALLBACK_ROOTS（selected.ts wave-6）登记理由——池 14 中 method/methodology/cathode 3 词可用（methodic/hodophobia/hodometer/hodonym 证据前审无 English IPA 废弃），缺口 2 词依 originForm hodos「道路·行程」补 episode（ἐπεισόδιον epi+eisodos 走入其间→情节·插曲）与 period，英语读音 + 英文 Etymology 审计 PASS；本卡词源引文与该理由一致，不超出 cache 原文。',
      '词干注记：希腊原形含 εἰς「进入」一素，经拉丁 epīsodium、法语 épisode 进入英语后与词干融合，英语词面只保留 epi + sod 的主干；串讲按“走入其间”口径讲 εἰς，不把融合过程写成三个独立可见词素，root 词素取 sod-。',
    ],
    frequencyRank: 2100,
    difficulty: 1,
  },
  {
    surface: 'cathode',
    pos: 'n',
    cefr: 'B2',
    gloss: '阴极（电解池或电子器件中电流流入的电极）',
    decomposition: [
      { form: 'cath', lemma: 'κατα-（向下；cata- 在送气音前作 cath-）', type: 'prefix', lang: 'greek', coreImage: '下行·往下' },
      {
        form: 'ode',
        lemma: 'ὁδός',
        type: 'root',
        lang: 'greek',
        coreImage: '道路·行程',
      },
    ],
    morphemeGloss:
      'cath-(κατα- down「向下」，在 h 前作 cath-) + ode-(ὁδός way「路」)：往下走的那条路 → 阴极；希腊 κάθοδος 即“下行、下降”',
    mnemonic:
      '电池正极标“+”、负极标“−”，电子却偏要从标着 cath-ode 的那端往里钻——cath(往下) + ode(路)，电流“下行”进器件的入口',
    examples: [
      {
        en: 'Corrosion formed first on the cathode, where dissolved oxygen picked up electrons.',
        zh: '腐蚀最先出现在阴极，溶解氧在那里得到电子。',
      },
    ],
    collocations: ['cathode ray', 'cathode material', 'the cathode of a battery'],
    synonyms: ['negative electrode', 'negative pole'],
    cognates: HOD_COGNATES.filter((s) => s !== 'cathode'),
    irregularities: [
      'root-teaching-required：cathode 是 ὁδός「道路」根 B2 入口——cath-(κατα- 向下) + ode-(ὁδός 路) 把“阴极”还原成“往下走的那条路”，与 anode(ἀνά 向上 + ὁδός 路 = 阳极) 正好反向成对，学生由此抓住 ode-“路”在电学里撑起一整对术语，再进 method / episode / period 就有共同抓手。',
      '词源引文：cache 原文 From Greek κατα- “down” and ὁδός “journey, way”, equivalent to Greek κάθοδος “way down, descent”; coined in 1834 for Michael Faraday, who introduced it later that year; surfact “cata- (alt. cath-) + -ode” —— “下行之路”即阴极，1834 年法拉第命名。',
      '术语配对注记：cathode(阴极) 与 anode(阳极) 是法拉第同年成对造词，希腊语源一为 κατά 向下、一为 ἀνά 向上，共用 ὁδός 路；在电解池里阴极发生还原、在二极管里阴极发射电子，方向定义随器件而变，教学以“路的方向”记词面即可。anode 不在本组 25 词内，仅作对照，不列 cognates。',
    ],
    frequencyRank: 24000,
    difficulty: 3,
  },
  {
    surface: 'period',
    pos: 'n',
    cefr: 'B1',
    gloss: '一段时间，时期；周期；句号',
    decomposition: [
      { form: 'peri', lemma: 'περί（环绕·周围）', type: 'prefix', lang: 'greek', coreImage: '绕一圈' },
      {
        form: 'od',
        lemma: 'ὁδός',
        type: 'root',
        lang: 'greek',
        coreImage: '道路·行程',
      },
    ],
    morphemeGloss:
      'peri-(περί around「环绕」) + od-(ὁδός way「路·行程」)：绕行一周所走完的那一段路 → 一段时间、时期；循环一圈 → 周期；说完一整圈句子 → 句号（句期）',
    mnemonic:
      '操场外圈画着起跑线，跑完一整圈回到原点的那一格就是 peri(绕) + od(路) 的一个 period——起点即终点，周而复始',
    examples: [
      {
        en: 'The museum is closed for renovation throughout the peak summer period.',
        zh: '整个夏季高峰期，博物馆都在闭馆整修。',
      },
    ],
    collocations: ['a trial period', 'grace period', 'at regular periods'],
    synonyms: ['stretch', 'span', 'interval'],
    cognates: HOD_COGNATES.filter((s) => s !== 'period'),
    irregularities: [
      'root-teaching-required：period 是 ὁδός「道路」根 B1 入口——peri-(περί 环绕) + od-(ὁδός 路·行程) 把“时期、周期”还原成“绕行一周所走完的那段路”，与 episode(epi + od 走入其间→插曲) 一绕一入，是本根教学主线的两个钩子，学生由此抓住 hodos 既能量“时间”又能叙事，再进 method / methodology / cathode 就有共同抓手。',
      '词源引文：cache 原文 From Middle English periode, from Old French periode, from Medieval Latin periodus, from Greek περίοδος “circuit, orbit, a recurring interval of time, path around”, from περι- “around” + ὁδός “way” —— “绕一圈的路”即周期、句期。',
      'fallback 登记：台账 origin=claude-fallback，FALLBACK_ROOTS（selected.ts wave-6）登记理由——缺口 2 词依 originForm hodos「道路·行程」补 episode 与 period（περίοδος peri+hodos 绕行一周→周期·句期），英语读音 + 英文 Etymology 审计 PASS。',
      '多义注记：period 三主义——时期（a trial period 试用期）、周期（the rotation period 自转周期）、句号（put a period at the end）；修辞学里 period 还指“句期”（periodic sentence 圆周句），即说到最后才落点的一整圈句子，与句号义同源，三条义项都从“绕一圈”长出来。',
    ],
    frequencyRank: 620,
    difficulty: 1,
  },
];

const HOD_CLOZE: DraftCloze[] = [
  {
    wordId: 'method',
    sentence: 'The teacher showed us a ____ for memorizing irregular verbs by grouping them by sound.',
  },
  {
    wordId: 'methodology',
    sentence: 'The doctoral panel rejected the proposal because its ____ chapter never explained how the sample was chosen.',
  },
  {
    wordId: 'episode',
    sentence: 'Fans were disappointed when the streaming service dropped the ____ mid-season without warning.',
  },
  {
    wordId: 'cathode',
    sentence: 'In the electrolysis tank, bubbles formed at the anode while metal plated onto the ____.',
  },
  {
    wordId: 'period',
    sentence: 'The landlord offered a one-month rent-free ____ while the shopfront was being repainted.',
  },
];

const HOD_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'method',
    translation: '老师教了我们一种按读音给不规则动词分组来记忆的方法。',
    explanation:
      'a ____ for memorizing irregular verbs 中空位是 a 之后、for 之前的名词，语义是“记忆不规则动词的一种具体做法”；meth-(μετά 循迹) + od-(ὁδός 路) 即“循路而行”，故选 method。methodology 指成体系的方法论、层级高于日常的“一种做法”，a methodology for… 不合这一语境；episode 是一集、cathode 是电极、period 是时期，都不能表示“做法”。',
  },
  {
    wordId: 'methodology',
    translation: '博士论文答辩委员会驳回了那份提案，因为它的方法论一章从未解释样本如何选取。',
    explanation:
      'because its ____ chapter never explained how the sample was chosen 中空位是 its 之后、chapter 之前的名词，一整章专门交代“样本怎么选”正是研究方法论的论证对象，且 methodology chapter 是学术写作的固定说法；method(具体做法) + -ology(-λογία 学问) 即“方法论”，故选 methodology。单个 method 是一项操作，撑不起一整章的方法论证；episode/cathode/period 是名词但与论文章节无关，词义不合。',
  },
  {
    wordId: 'episode',
    translation: '流媒体平台毫无预告地下架了那一集，粉丝们很失望。',
    explanation:
      'dropped the ____ mid-season 中空位是 the 之后的单数名词，mid-season（季中）与 streaming service（流媒体平台）说明被下架的是播出单位“一集”；epi-(岔入) + sod-(路，希腊 εἰς「进入」融合其中) 即“走入其间的一段岔路”，故选 episode。period 是时期、method 是方法、methodology 是方法论，cathode 是电极，都不是能被下架的节目段落，语义均不合。',
  },
  {
    wordId: 'cathode',
    translation: '电解槽里，阳极冒出气泡，金属同时沉积到阴极上。',
    explanation:
      'while metal plated onto the ____ 中空位是 onto 之后的名词，while 前后是电解池里两个相对的电极，anode（阳极）已经给出，与之配对的自然是阴极；cath-(κατά 向下) + ode-(ὁδός 路) 即“下行之路”，故选 cathode。method/methodology/episode/period 都不是电极，也不能承接“金属沉积其上”的位置，词性与语义都不合。',
  },
  {
    wordId: 'period',
    translation: '店面重新粉刷期间，房东给了一个月的免租期。',
    explanation:
      'a one-month rent-free ____ 中空位被 one-month（为期一个月）与 rent-free（免租）修饰，说明它是一段时间；peri-(περί 环绕) + od-(ὁδός 行程) 即“绕行一周走完的那段路→一段时间”，故选 period。method/methodology 是“做法”，episode 是“一集”，cathode 是“电极”，都不能被 one-month 修饰成免租时段，词性虽同为名词但语义不合。',
  },
];

const HOD_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '循路而行',
      gloss: 'μετά + ὁδός：循着一条路往前走',
      hook: '照着手绘路线图找到山里的民宿',
      words: ['method'],
    },
    {
      sense: '方法之学',
      gloss: 'method + -ology：关于怎么选路、怎么走路的学问',
      hook: '两个调查组争的不是答案而是问卷与访谈',
      words: ['methodology'],
    },
    {
      sense: '走入其间',
      gloss: 'ἐπί + εἰς + ὁδός：走入其间的一段岔路',
      hook: '追剧时进度条只剩一小截的插曲',
      words: ['episode'],
    },
    {
      sense: '下行之路',
      gloss: 'κατά + ὁδός：往下走的那条路',
      hook: '电池上标 cath-ode 的那一端',
      words: ['cathode'],
    },
    {
      sense: '绕行一周',
      gloss: 'περί + ὁδός：绕一圈所走完的那段路',
      hook: '操场起跑线：跑回原点的那一格',
      words: ['period'],
    },
  ],
  memoryHook:
    'ὁδός 道路·行程：循着路走是 method，研究怎么走路是 methodology，从旁边走入其间的一段岔路是 episode，往下走的那条路是 cathode，绕行一周的那段路是 period——路一变方向，词就换了一身，episode 与 period（走入其间 / 绕行一周）是本根教学主线。',
  analogies: [
    'episode 与 period 是 hod- 的一入一绕：episode 是从旁边走进去的一段岔路，period 是绕一整圈回到原点的行程。',
    'method 与 methodology 是 hod- 的“走法”与“关于走法的学问”：method 是某一条路怎么走，methodology 是凭什么选这条路。',
    'cathode 与 period 都靠方向定词义：cath- 是“往下走”的那条路（阴极），peri- 是“绕一圈”的那段路（周期），前缀的方向感直接写进词义。',
  ],
};

// ─────────────────────────── pter（πτερόν / πτέρυξ / πτερίσκος 翅膀·羽翼） ───────────────────────────

const PTER_COGNATES = ['helicopter', 'pterodactyl', 'pterosaur', 'pterygoid', 'apterous'] as const;

const PTER_WORDS: DraftWord[] = [
  {
    surface: 'helicopter',
    pos: 'n',
    cefr: 'B1',
    gloss: '直升机',
    decomposition: [
      { form: 'helico', lemma: 'ἕλιξ（螺旋·旋转，属格 helikos）', type: 'prefix', lang: 'greek', coreImage: '螺旋旋转' },
      {
        form: 'pter',
        lemma: 'πτερόν / πτέρυξ / πτερίσκος',
        type: 'root',
        lang: 'greek',
        coreImage: '翅膀·羽翼',
      },
    ],
    morphemeGloss:
      'helico-(ἕλιξ spiral「螺旋、旋转」) + pter-(πτερόν wing「翅膀」)：靠螺旋方式转动的翅膀 → 直升机',
    mnemonic:
      '停机坪上的直升机还没起飞，顶上那片桨叶已经开始转成一圈虚影——转成螺旋(helico)的翅膀(pter)，就是 helicopter',
    examples: [
      {
        en: 'A helicopter lifted the stranded hikers off the ridge before the storm arrived.',
        zh: '暴风雨到来前，一架直升机把受困的徒步者从山脊上吊运脱险。',
      },
    ],
    collocations: ['a rescue helicopter', 'helicopter ride', 'helicopter parent'],
    synonyms: ['chopper', 'rotorcraft'],
    cognates: PTER_COGNATES.filter((s) => s !== 'helicopter'),
    irregularities: [
      'root-teaching-required：helicopter 是 πτερόν「翅膀」根 B1 入口——helico-(ἕλιξ 螺旋) + pter-(πτερόν 翅膀) 把“直升机”还原成“螺旋转动的翅膀”，学生由此抓住 pter- = 翅膀的意象，再进 pterodactyl(翼指→翼手龙) / pterosaur(翼蜥→翼龙) / pterygoid(翼状的) / apterous(无翅的) 就有共同抓手。',
      '词源引文：cache 原文 Borrowed from French hélicoptère, from Greek affixation of ἕλιξ “spiral” + πτερόν “wing”; surfact “helico- + -pter”; doublet of helicopteron —— “螺旋之翼”即直升机。',
      '构词注记：法语 hélicoptère 进入英语后被按 heli + copter 重新切分（口语 heli- 也成独立前缀），词典正统拆法是 helico- + -pter；本卡按 cache 的希腊语源拆成 helico(螺旋) + pter(翅膀)，root 词素取 pter-，与词源引文一致。dragonfly 蜻蜓义来自“像直升机一样悬停转向”的类比。',
    ],
    frequencyRank: 4200,
    difficulty: 1,
  },
  {
    surface: 'pterodactyl',
    pos: 'n',
    cefr: 'C1',
    gloss: '翼手龙（翼龙的一类，翼膜由延长的第四指撑起）',
    decomposition: [
      {
        form: 'ptero',
        lemma: 'πτερόν / πτέρυξ / πτερίσκος',
        type: 'root',
        lang: 'greek',
        coreImage: '翅膀·羽翼',
      },
      { form: 'dactyl', lemma: 'δάκτυλος（手指·足趾）', type: 'suffix', lang: 'greek', coreImage: '撑翼的手指' },
    ],
    morphemeGloss:
      'ptero-(πτερόν wing「翅膀」) + -dactyl(δάκτυλος finger「手指」)：翅膀上那根像手指一样撑起翼膜的骨骼 → 翼手龙（原义“翼指”）',
    mnemonic:
      '博物馆里那具骨架的翼展横过整面墙，最长的那根指骨从肩头一直伸到翼尖——像手指(dactyl)一样的翅膀(ptero)，就是 pterodactyl 的名字由来',
    examples: [
      {
        en: 'The pterodactyl model in the museum has a wingspan wider than a small car.',
        zh: '博物馆里那具翼手龙模型的翼展比一辆小汽车还宽。',
      },
    ],
    collocations: ['a fossil pterodactyl', 'pterodactyl wingspan', 'model pterodactyl'],
    synonyms: ['pterosaur', 'pteranodon'],
    cognates: PTER_COGNATES.filter((s) => s !== 'pterodactyl'),
    irregularities: [
      '词源引文：cache 原文 From French ptérodactyle, a term coined by Georges Cuvier from Greek πτερόν “wing” + δάκτυλος “finger”; surfact “ptero + dactyl” —— 居维叶按“翼指”命名，所指正是撑起翼膜的那根延长指骨。',
      '术语边界：pterodactyl 本指翼手龙属(Pterodactylus)，日常与科普里常泛指所有翼龙(= pterosaur)，严格分类上翼龙不是恐龙；synonyms 字段列 pterosaur / pteranodon 为近缘术语（下位与同族），教学按“翼指这一属 / 翼龙这一类”分层，不作严格同义。',
      '构词注记：ptero + dactyl 是本根“翅膀 + 身体部位”造词法的范例，与 pterosaur(翅膀 + 蜥蜴) 只换第二个词素就换一个物种名；root 词素取 ptero-，lemma 回指冻结 originForm。',
    ],
    frequencyRank: 19000,
    difficulty: 2,
  },
  {
    surface: 'pterosaur',
    pos: 'n',
    cefr: 'C2',
    gloss: '翼龙（已灭绝的会飞爬行动物，非恐龙）',
    decomposition: [
      {
        form: 'ptero',
        lemma: 'πτερόν / πτέρυξ / πτερίσκος',
        type: 'root',
        lang: 'greek',
        coreImage: '翅膀·羽翼',
      },
      { form: 'saur', lemma: 'σαῦρος（蜥蜴·爬行动物）', type: 'suffix', lang: 'greek', coreImage: '长翅膀的爬虫' },
    ],
    morphemeGloss:
      'ptero-(πτερόν feather, wing「羽毛·翅膀」) + -saur(σαῦρος lizard「蜥蜴、爬行动物」)：长翅膀的蜥蜴 → 翼龙',
    mnemonic:
      '纪录片里那只翼龙四肢着地爬行时像只大蜥蜴(saur)，展开皮膜翅膀(ptero)却遮住了整片沙滩——名字就是它两副模样的合体',
    examples: [
      {
        en: 'The newly described pterosaur had a toothless beak and a crest taller than its skull.',
        zh: '新命名的这种翼龙长着无齿的喙，头冠比头骨本身还高。',
      },
    ],
    collocations: ['a pterosaur fossil', 'pterosaur species', 'giant pterosaurs'],
    synonyms: ['pterodactyl', 'flying reptile'],
    cognates: PTER_COGNATES.filter((s) => s !== 'pterosaur'),
    irregularities: [
      '词源引文：cache 原文 From the affixation ptero- + -saur (“wing lizard”), from Greek πτερόν “feather, wing” and σαῦρος “lizard, reptile”; cache 另标 PIE *peth₂- 词根 —— “翼蜥”即翼龙。',
      '术语边界：pterosaur(翼龙)是“会飞的爬行动物”这一类的总称，包含 pterodactyl、pteranodon 等属；它与恐龙(dinosaur)分属不同支系，“翼龙是恐龙”的说法不严谨。cache 给 πτερόν 的释义含 feather，故“翼”在古生物学语境可指皮膜翼，不必译成羽毛。',
      '近词对照：pterodactyl(翼指)与 pterosaur(翼蜥)共享 ptero-，差在词尾 dactyl(手指) / saur(蜥蜴)——一个点出撑翼的骨骼，一个点出动物的类属；synonyms 字段列 pterodactyl 为日常混用的近称，教学按属/类分层。',
    ],
    frequencyRank: 29000,
    difficulty: 2,
  },
  {
    surface: 'pterygoid',
    pos: 'adj',
    cefr: 'C2',
    gloss: '翼状的，似翼的（解剖学：翼突的）',
    decomposition: [
      {
        form: 'pteryg',
        lemma: 'πτερόν / πτέρυξ / πτερίσκος',
        type: 'root',
        lang: 'greek',
        coreImage: '翅膀·羽翼',
      },
      { form: 'oid', lemma: '-ειδής（如…形状的，-oid）', type: 'suffix', lang: 'greek', coreImage: '像翅膀一样的' },
    ],
    morphemeGloss:
      'pteryg-(πτέρυξ wing「翅膀、翼」的词干 pteryg-) + -oid(-ειδής like「如…形状的」)：形状像翅膀的 → 翼状的；解剖学指颅底那对翼突(pterygoid process)',
    mnemonic:
      '牙医让你张大嘴、用口镜压住舌头去看智齿深处，那里有两片从颅骨垂下来的小翼——那两片 pteryg(翼) + oid(像…的) 骨板，就是 pterygoid',
    examples: [
      {
        en: 'The surgeon anchored the implant to the pterygoid process to avoid the maxillary sinus.',
        zh: '外科医生把种植体固定在翼突上，以避开上颌窦。',
      },
    ],
    collocations: ['pterygoid bone', 'pterygoid process', 'lateral pterygoid muscle'],
    synonyms: ['wing-shaped', 'aliform'],
    cognates: PTER_COGNATES.filter((s) => s !== 'pterygoid'),
    irregularities: [
      'root-teaching-required：pterygoid 是 πτέρυξ「翅膀」根 C2 入口——pteryg-(πτέρυξ 翼的词干) + -oid(-ειδής 如…形状的) 把“翼状的”还原成“像翅膀的”，学生由此看到 pter- 家族不只命名飞行动物，还能给解剖结构起名(翼突、翼板)，再进 pterodactyl / pterosaur / apterous / helicopter 就有共同抓手。',
      '词源引文：cache 原文 Borrowed from New Latin pterygoīdēs, from Greek πτερῠγοειδής “like a wing”, from affixation πτέρῠξ + -ο- + -ειδής (“a wing” + “like, -oid”) —— “如翼的”即翼状的。',
      'fallback 登记：台账 origin=claude-fallback，FALLBACK_ROOTS（selected.ts wave-6）登记理由——池 22 中 pteropod/pterygote/pterygium 证据前审无 English IPA、archaeopteryx 无 Etymology 废弃，池内可用 helicopter/pterodactyl/pterosaur/apterous 4 词，缺口 1 词依 originForm pteron「翅膀」补 pterygoid（πτερυγοειδής pteryx+eides 翼状的·解剖学术语），英语读音 + 英文 Etymology 审计 PASS。',
      '术语边界：pterygoid 是解剖学专业形容词，也常作名词指“翼突”(the pterygoid process / pterygoid bone)，是颅底蝶骨与腭骨上那对翼状骨突、咀嚼肌附着处；它不表示“会飞”，只表示“形状似翼”，与同根的动物学词汇分属两个语域。',
    ],
    frequencyRank: 78000,
    difficulty: 3,
  },
  {
    surface: 'apterous',
    pos: 'adj',
    cefr: 'C2',
    gloss: '无翅的，无翼的（动植物学）',
    decomposition: [
      { form: 'a', lemma: 'ἀ-（否定·无，在辅音前）', type: 'prefix', lang: 'greek', coreImage: '没有·缺少' },
      {
        form: 'pter',
        lemma: 'πτερόν / πτέρυξ / πτερίσκος',
        type: 'root',
        lang: 'greek',
        coreImage: '翅膀·羽翼',
      },
      { form: 'ous', lemma: '-οῦς / -ous（形容词尾）', type: 'suffix', lang: 'greek', coreImage: '有翅属性的否定' },
    ],
    morphemeGloss:
      'a-(ἀ- without「无、没有」) + pter-(πτερόν wing「翅膀」) + -ous(形容词尾)：不带翅膀属性的 → 无翅的、无翼的',
    mnemonic:
      '海滩上那种不会飞的甲虫被孩子们追着跑，昆虫学家却说“别追了，它是 apterous 的”——a(没有) + pter(翅膀)，连起飞的选项都没有',
    examples: [
      {
        en: 'Many island insects are apterous because strong wind would blow them out to sea.',
        zh: '许多海岛昆虫没有翅膀，因为强风会把它们吹进大海。',
      },
    ],
    collocations: ['apterous insects', 'apterous form', 'apterous beetles'],
    synonyms: ['wingless', 'unwinged'],
    cognates: PTER_COGNATES.filter((s) => s !== 'apterous'),
    irregularities: [
      'root-teaching-required：apterous 是 πτερόν「翅膀」根 C2 入口——a-(ἀ- 无) + pter-(翅膀) + -ous(形容词) 把“无翅的”还原成“没有翅膀的”，与 helicopter / pterodactyl / pterosaur / pterygoid 的“有翼”正面相对，学生由此看到 pter- 加否定前缀就翻面，是本根最干脆的正反对照，再进同族 apteryx(无翼鸟·几维鸟) 就有共同抓手。',
      '词源引文：cache 原文 a + -pterous, or aptery + -ous —— cache 给出两种表层切分，-pterous 即“有翅的”，a- 为希腊否定前缀 ἀ-。',
      '构词注记：apt- 的拼写是 ἀ- + πτ 的结果（π 在 ρ 前保留、τ 后接 e），并非 a + tpter；派生族有 apteryx(无翼鸟，几维鸟属名)、apterium(鸟类无羽区)，均同“无翼”义。台账 pos=adj，本卡取动植物学“无翅的”义。',
    ],
    frequencyRank: 66000,
    difficulty: 3,
  },
];

const PTER_CLOZE: DraftCloze[] = [
  {
    wordId: 'helicopter',
    sentence: 'Rescuers lowered a ____ over the flooded valley to reach the cut-off village.',
  },
  {
    wordId: 'pterodactyl',
    sentence: 'The children called it a ____ because its wing is held open by one giant finger.',
  },
  {
    wordId: 'pterosaur',
    sentence: 'The museum label identified the skeleton as a ____ — a winged lizard, not a dinosaur.',
  },
  {
    wordId: 'pterygoid',
    sentence: 'The dentist pointed to the ____ foramen on the X-ray before numbing the area.',
  },
  {
    wordId: 'apterous',
    sentence: 'Scientists were puzzled that the cave beetles were all ____, though their surface relatives could fly.',
  },
];

const PTER_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'helicopter',
    translation: '救援人员在洪泛山谷上空放下一架直升机，抵达被隔断的村庄。',
    explanation:
      'lowered a ____ over the flooded valley 中空位是 a 之后的单数名词，over the flooded valley（在洪泛山谷上空）与 to reach the cut-off village（抵达被隔断的村庄）说明它是一架执行吊放任务的飞行器；helico-(ἕλιξ 螺旋) + pter-(πτερόν 翅膀) 即“螺旋转动的翅膀→直升机”，故选 helicopter。pterosaur / pterodactyl 是古生物、pterygoid / apterous 是形容词，词性与语义都不合“被放下、够到村庄”的救援语境。',
  },
  {
    wordId: 'pterodactyl',
    translation: '孩子们管它叫翼手龙，因为它的翅膀由一根巨大的手指撑开。',
    explanation:
      'called it a ____ because its wing is held open by one giant finger 中空位是 it 之后的名词，because 从句给出名字的来历——“翅膀由一根巨指撑开”；ptero-(翅膀) + -dactyl(δάκτυλος 手指) 即“翼指”，故选 pterodactyl。pterosaur 的名字意为“翼蜥”、与手指无关；pterygoid 与 apterous 是形容词、不能作 called it a 之后的名词，helicopter 是机器、没有手指撑翼。',
  },
  {
    wordId: 'pterosaur',
    translation: '博物馆标签把这具骨架鉴定为翼龙——一种有翅膀的蜥蜴，而不是恐龙。',
    explanation:
      'identified the skeleton as a ____ — a winged lizard, not a dinosaur 中空位是 as 之后的名词，破折号后的同位语直接给出释义“winged lizard（翼蜥）、not a dinosaur（不是恐龙）”；ptero-(翅膀) + -saur(σαῦρος 蜥蜴) 即“翼蜥→翼龙”，故选 pterosaur。pterodactyl 的名字意为“翼指”、释义不等于 winged lizard；pterygoid / apterous 是形容词，helicopter 是机器，都不能与“不是恐龙”的古生物同位语搭配。',
  },
  {
    wordId: 'pterygoid',
    translation: '牙医在麻醉该区域前，指着 X 光片上的翼突孔。',
    explanation:
      'pointed to the ____ foramen on the X-ray 中空位在 the 与 foramen 之间作名词定语，dentist 与 X-ray 说明这是颌面部解剖结构；pteryg-(πτέρυξ 翼) + -oid(-ειδής 如…形状) 即“翼状的”，故选 pterygoid。apterous 意为“无翅的”、与骨头形状无关；helicopter / pterodactyl / pterosaur 是名词、不能修饰 foramen，词性与语义都不合“在 X 光片上指出某个孔”的语境。',
  },
  {
    wordId: 'apterous',
    translation: '科学家感到困惑：这些洞穴甲虫都没有翅膀，可它们在地表的近亲却会飞。',
    explanation:
      'the cave beetles were all ____ , though their surface relatives could fly 中空位在 were all 之后作形容词表语，though…could fly 构成“本该会飞却没有翅膀”的让步反差；a-(ἀ- 无) + pter-(翅膀) + -ous 即“无翅的”，故选 apterous。pterygoid 意为“翼状的”、有形状而无否定，接不上 could fly 的反差；helicopter / pterodactyl / pterosaur 是名词，词性都不合表语位。',
  },
];

const PTER_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '螺旋之翼',
      gloss: 'ἕλιξ + πτερόν：靠螺旋方式转动的翅膀',
      hook: '停机坪上转成一圈虚影的桨叶',
      words: ['helicopter'],
    },
    {
      sense: '翼指',
      gloss: 'πτερόν + δάκτυλος：像手指一样撑起翼膜',
      hook: '骨架里从肩头伸到翼尖的那根长指骨',
      words: ['pterodactyl'],
    },
    {
      sense: '翼蜥',
      gloss: 'πτερόν + σαῦρος：长翅膀的蜥蜴',
      hook: '四肢爬行像蜥蜴、展翼遮住沙滩的纪录片画面',
      words: ['pterosaur'],
    },
    {
      sense: '如翼的',
      gloss: 'πτέρυξ + -ειδής：形状像翅膀的',
      hook: '牙医口镜里颅底那两片垂下的小翼',
      words: ['pterygoid'],
    },
    {
      sense: '无翅',
      gloss: 'ἀ- + πτερόν + -ous：不带翅膀属性的',
      hook: '海滩上被孩子追着跑却飞不起来的甲虫',
      words: ['apterous'],
    },
  ],
  memoryHook:
    'πτερόν / πτέρυξ「翅膀·羽翼」：螺旋的翅膀是直升机，像手指撑起的翅膀是翼手龙，像蜥蜴长出的翅膀是翼龙，长得像翅膀的骨头是翼突，把翅膀否定掉就是无翅的——pter- 一出场，后面跟的词决定了这是机器、化石、骨骼，还是缺席。',
  analogies: [
    'pterodactyl 与 pterosaur 是 pter- 的“指”与“类”：一个名字点出撑翼的那根手指，一个名字点出它像蜥蜴的类属。',
    'pterygoid 与 apterous 是 pter- 的“似翼”与“无翼”：一个只借翅膀的形状，一个直接把翅膀拿掉。',
    'helicopter 与 pterodactyl 是 pter- 的“转”与“撑”：直升机的翼在旋转，翼手龙的翼被一根手指撑开，同 pter- 不同动作。',
  ],
};

// ─────────────────────────── rhe（ῥέω / ῥυτός / ῥύσις 流动·流淌） ───────────────────────────

const RHE_COGNATES = ['rheumatism', 'rheumatic', 'rheum', 'rheology', 'logorrhea'] as const;

const RHE_WORDS: DraftWord[] = [
  {
    surface: 'rheumatism',
    pos: 'n',
    cefr: 'B1',
    gloss: '风湿病（关节、肌肉的慢性疼痛，旧称“体液乱流”之病）',
    decomposition: [
      {
        form: 'rheumat',
        lemma: 'ῥέω / ῥυτός / ῥύσις',
        type: 'root',
        lang: 'greek',
        coreImage: '流动·流淌',
      },
      { form: 'ism', lemma: '-ισμός（病症·状态名词尾）', type: 'suffix', lang: 'greek', coreImage: '流体失调的病症' },
    ],
    morphemeGloss:
      'rheumat-(ῥεῦμα stream, flow「流动、体液」，来自 ῥέω to flow) + -ism(-ισμός 表病症、状态)：古人认为“体液乱流”所致的病 → 风湿病',
    mnemonic:
      '阴雨天奶奶的膝盖比天气预报还准，她总说“老毛病又跟着湿气流(rheum)乱窜了”——体液 rheumat(流动) 失调成的 -ism(病)，就是 rheumatism',
    examples: [
      {
        en: 'Cold, damp mornings are when her rheumatism makes it hardest to grip the garden shears.',
        zh: '又冷又潮的清晨，是她的风湿病最让园艺剪难以握紧的时候。',
      },
    ],
    collocations: ['suffer from rheumatism', 'rheumatism treatment', 'chronic rheumatism'],
    synonyms: ['rheumatic disease', 'arthritis'],
    cognates: RHE_COGNATES.filter((s) => s !== 'rheumatism'),
    irregularities: [
      'root-teaching-required：rheumatism 是 ῥέω「流动」根 B1 入口——rheumat-(ῥεῦμα 流动·体液) + -ism(-ισμός 病症) 把“风湿病”还原成“体液乱流之病”，学生由此抓住 rheumat- 的“流动”底色，再进 rheumatic(风湿的) / rheum(稀涕·眵泪) / rheology(流变学) / logorrhea(言语流) 就有共同抓手。',
      '词源引文：cache 原文 First attested 1601, from Latin rheumatismus “rheum”, from Ancient Greek ῥευματισμός “humour, discharge, rheum”, from ῥευματίζομαι “to suffer from a rheum”, from ῥεῦμα “stream, flow”, from ῥέω “to flow”; cache 另标 PIE *srew- —— 逐级上溯到“流”，是本根证据链最完整的一词。',
      '术语边界：rheumatism 是旧称与统称，泛指关节、肌肉、结缔组织的风湿性疾病（风湿热 rheumatic fever、类风湿关节炎 rheumatoid arthritis 等）；现代医学更常说 rheumatic disease 或具体病名，教学按 B1 通俗层处理，pos=名词与台账一致。',
    ],
    frequencyRank: 11500,
    difficulty: 2,
  },
  {
    surface: 'rheumatic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '患风湿的，风湿性的；（口语）阴雨天酸痛发作的',
    decomposition: [
      {
        form: 'rheumat',
        lemma: 'ῥέω / ῥυτός / ῥύσις',
        type: 'root',
        lang: 'greek',
        coreImage: '流动·流淌',
      },
      { form: 'ic', lemma: '-ικός（…的形容词尾）', type: 'suffix', lang: 'greek', coreImage: '随流动而来的' },
    ],
    morphemeGloss:
      'rheumat-(ῥεῦμα 流动·体液) + -ic(-ικός 形容词尾)：与“体液流动失调”相关的 → 患风湿的、风湿性的',
    mnemonic:
      '爷爷把护膝放进微波炉转了三十秒才戴上，嘴里嘟囔着“这条 rheumatic 腿一到回南天就罢工”——rheumat(流) + ic(的)，跟着湿气走的疼',
    examples: [
      {
        en: 'The doctor warned that untreated strep throat can lead to rheumatic fever in children.',
        zh: '医生提醒，儿童链球菌性咽炎若不治疗可能引发风湿热。',
      },
    ],
    collocations: ['rheumatic fever', 'rheumatic heart disease', 'rheumatic pains'],
    synonyms: ['arthritic', 'rheumatoid'],
    cognates: RHE_COGNATES.filter((s) => s !== 'rheumatic'),
    irregularities: [
      'root-teaching-required：rheumatic 是 ῥέω「流动」根 B2 入口——rheumat-(体液流动) + -ic(-ικός …的) 把“风湿性的”还原成“与体液乱流相关的”，与 rheumatism(病) 仅差词尾 -ism/-ic，学生由此一次拿下名词与形容词两品，再进 rheum / rheology / logorrhea 就有共同抓手。',
      '词源引文：cache 原文 From Middle English reumatic, from Old French reumatique and its etymon Latin rheumaticus, from Ancient Greek ῥευματικός, from ῥεῦμα “stream, flow” from ῥέω “to flow” —— 形容词走希腊 -ικός 一支，与名词同源。',
      '多义/词性注记：台账 pos=adj，本卡取形容词“风湿性的”；rheumatic 作名词时可指风湿病患者，口语中还常说 my rheumatic knee（我那条一到阴雨天就犯的老膝盖），是“风湿性”义的生活化用法；rheumatic fever(风湿热) 是链球菌感染后的免疫并发症，与 rheumatoid arthritis(类风湿关节炎) 不是同一病。',
    ],
    frequencyRank: 28000,
    difficulty: 2,
  },
  {
    surface: 'rheum',
    pos: 'n',
    cefr: 'C2',
    gloss: '（眼、鼻流出的）稀薄黏液，眵泪',
    decomposition: [
      {
        form: 'rheum',
        lemma: 'ῥέω / ῥυτός / ῥύσις',
        type: 'root',
        lang: 'greek',
        coreImage: '流动·流淌',
      },
    ],
    morphemeGloss:
      'rheum-(希腊 ῥεῦμα “stream, humour”，ῥέω “流” 的名词化；经拉丁 rheuma 借入英语，脱落词尾 -a)：从眼鼻流出的稀薄体液 → 眼眵、稀涕（旧医称“流液”）',
    mnemonic:
      '早上醒来眼角积着一小坨黏糊糊的东西，得先擦掉才能睁开眼——那点从眼里 rheum(流) 出来又积住的，就是 rheum 本身',
    examples: [
      {
        en: 'He wiped the morning rheum from his eyes before putting on his glasses.',
        zh: '他擦掉眼角早晨的眵泪，才戴上眼镜。',
      },
    ],
    collocations: ['rheum in the eyes', 'morning rheum', 'watery rheum'],
    synonyms: ['discharge', 'mucus'],
    cognates: RHE_COGNATES.filter((s) => s !== 'rheum'),
    irregularities: [
      '词源引文：cache 原文 From Middle English reume, from Anglo-Norman reume, from Late Latin rheuma, from Ancient Greek ῥεῦμα “stream, humour”; doublet of stream —— “流动·体液”即稀涕，cache 明写与 stream 为同源双式词（stream 不在已落盘词池，故未列 cognates）。',
      '术语/语域边界：rheum 是旧医与文学用语，专指眼、鼻流出的稀薄黏液（眼眵、清涕），比 mucus(黏液)、discharge(分泌物) 更书面、更古旧；它不是“风湿病”（那是 rheumatism），也不是“风湿性的”（那是 rheumatic），三个词共享 rheum- 词干但义分三处。',
      '词面注记：词面单语素、即希腊 ῥεῦμα 经拉丁 rheuma 去尾 -a 后的形态，decomposition 只放 1 个 root 词素；cache 给出的 doublet stream 提示它与英语日常词 stream 同源，可作口头拓展但不入 cognates 字段。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
  {
    surface: 'rheology',
    pos: 'n',
    cefr: 'C2',
    gloss: '流变学（研究物质流动与变形规律的学科）',
    decomposition: [
      {
        form: 'rheo',
        lemma: 'ῥέω / ῥυτός / ῥύσις',
        type: 'root',
        lang: 'greek',
        coreImage: '流动·流淌',
      },
      { form: 'logy', lemma: '-λογία（…学）', type: 'suffix', lang: 'greek', coreImage: '研究流动的学问' },
    ],
    morphemeGloss:
      'rheo-(ῥέω to flow「流」的结合形) + -logy(-λογία study「…学」)：研究“万物皆流”的学问 → 流变学',
    mnemonic:
      '把番茄酱倒扣过来要拍半天瓶底，蜂蜜却慢慢爬下来——为什么有的“流”那么不听话？研究这个的学科就叫 rheo(流) + logy(学)',
    examples: [
      {
        en: 'Food scientists use rheology to predict how chocolate will behave on the molding line.',
        zh: '食品科学家用流变学预测巧克力在浇注线上的表现。',
      },
    ],
    collocations: ['fluid rheology', 'rheology of polymers', 'a rheology laboratory'],
    synonyms: ['fluid mechanics', 'flow mechanics'],
    cognates: RHE_COGNATES.filter((s) => s !== 'rheology'),
    irregularities: [
      'root-teaching-required：rheology 是 ῥέω「流动」根 C2 入口——rheo-(流) + -logy(-λογία …学) 把“流变学”还原成“研究流动的学问”，学生由此看到 rheo- 是英语里最透明的“流”结合形（与 diarrhea 腹泻同 -rrhea 词尾、与 rheostat 变阻器同 rheo-），再进 rheumatism / rheum / logorrhea 就有共同抓手。',
      '词源引文：cache 原文 Coined in 1920 by Eugene C. Bingham, following a suggestion by Markus Reiner, inspired by the aphorism πάντα ῥεῖ “everything flows” by Simplicius of Cilicia; formed from Greek ῥέω “flow” + -logy —— 命名直接来自赫拉克利特“万物皆流”。',
      '术语边界：rheology 研究的是物质的流动与变形（尤其非牛顿流体：油漆、血浆、高分子熔体），比 fluid mechanics（流体力学）更强调材料的黏弹性；synonyms 字段列 fluid mechanics / flow mechanics 为近邻学科，教学按“都研究流、rheology 多研究稠稠黏黏的东西”区分。',
    ],
    frequencyRank: 52000,
    difficulty: 3,
  },
  {
    surface: 'logorrhea',
    pos: 'n',
    cefr: 'C2',
    gloss: '多话症，话痨（病理性的喋喋不休）',
    decomposition: [
      { form: 'logo', lemma: 'λόγος（言语·话语）', type: 'prefix', lang: 'greek', coreImage: '话语' },
      {
        form: 'rrhea',
        lemma: 'ῥέω / ῥυτός / ῥύσις',
        type: 'root',
        lang: 'greek',
        coreImage: '流动·流淌',
      },
    ],
    morphemeGloss:
      'logo-(λόγος word, speech「言语」) + -rrhea(ῥοία flow「流动」，源自 ῥέω)：言语不断流出 → 多话症、话痨',
    mnemonic:
      '开会时那位同事从天气聊到童年再聊到量子力学，主持人三次试图插话都被话头冲走——logo(话) rrhea(流) 一起涌出来，就是 logorrhea',
    examples: [
      {
        en: 'The patient’s logorrhea eased once the stimulant dosage was reduced.',
        zh: '减少兴奋剂剂量后，患者的话痨症状缓解了。',
      },
    ],
    collocations: ['a bout of logorrhea', 'drug-induced logorrhea', 'suffer from logorrhea'],
    synonyms: ['garrulity', 'loquacity', 'volubility'],
    antonyms: ['taciturnity', 'reticence'],
    cognates: RHE_COGNATES.filter((s) => s !== 'logorrhea'),
    irregularities: [
      'root-teaching-required：logorrhea 是 ῥέω「流动」根 C2 入口——logo-(λόγος 言语) + -rrhea(ῥοία 流动) 把“多话症”还原成“话语流个不停”，学生由此看到 rhe- 家族可以给“流”安上任何名词：体液(rheum)、关节(rheumatism)、物质(rheology)、话(logorrhea)，再进 rheumatic / rheum / rheology 就有共同抓手。',
      '词源引文：cache 原文 From the confix logo- (“word; speech”) + -rrhea (“flowing”), probably modelled after “verbal diarrhea”; logo- from Greek λόγος “word; speech; utterance”, while -rrhea is from Greek ῥοία “a flow, flux” (from ῥέω “to flow”, from PIE *srew-) —— “言语之流”即多话症。',
      '术语边界：logorrhea 本是神经、精神科术语（躁狂、脑损伤等可致病理性多话），日常里可作幽默夸张说法；它比 talkative（爱说话）、garrulous（唠叨）多一层“停不下来、有病理色彩”的意思，synonyms 字段的 garrulity / loquacity / volubility 均为普通“话多”义，教学按 C2 术语层级分家。',
      '词干注记：-rrhea 是 ῥοία「流动」（ῥέω 的名词形）的结合形，与 rheology 的 rheo- 同出 ῥέω；root 词素取 rrhea-，lemma 统一回指冻结 originForm ῥέω / ῥυτός / ῥύσις。',
    ],
    frequencyRank: 58000,
    difficulty: 3,
  },
];

const RHE_CLOZE: DraftCloze[] = [
  {
    wordId: 'rheumatism',
    sentence: 'Her grandmother said swimming in the heated pool eased the ____ in her shoulders.',
  },
  {
    wordId: 'rheumatic',
    sentence: 'Untreated strep throat can sometimes trigger ____ fever in children.',
  },
  {
    wordId: 'rheum',
    sentence: 'He wiped the morning ____ from his eyes before putting on his glasses.',
  },
  {
    wordId: 'rheology',
    sentence: 'The company hired a specialist in food ____ to stop the sauce separating in the jar.',
  },
  {
    wordId: 'logorrhea',
    sentence: 'The interview ran over because the guest’s ____ gave the host no chance to ask the closing question.',
  },
];

const RHE_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'rheumatism',
    translation: '她祖母说，在温水泳池里游泳缓解了她肩膀的风湿疼痛。',
    explanation:
      'eased the ____ in her shoulders 中空位是 the 之后的名词，eased（缓解）与 in her shoulders（在肩膀上）说明它是一种折磨肩部的病痛；rheumat-(ῥεῦμα 体液流动) + -ism(-ισμός 病症) 即“体液乱流之病→风湿病”，故选 rheumatism。rheumatic 是形容词、不能作 the 之后的名词；rheum 是稀涕、不会长在肩膀上；rheology 是学科、logorrhea 是话痨，语义都不合“缓解某处疼痛”。',
  },
  {
    wordId: 'rheumatic',
    translation: '链球菌性咽炎若不治疗，有时会引发儿童风湿热。',
    explanation:
      'trigger ____ fever in children 中空位在 fever 之前作定语，strep throat（链球菌性咽炎）未治疗后的并发症正是风湿热，rheumatic fever 是医学固定术语；rheumat-(体液流动) + -ic(-ικός …的) 即“风湿性的”，故选 rheumatic。rheumatism 是名词，“rheumatism fever” 不是术语（正确说法为 rheumatic fever）；rheum（稀涕）、rheology（学科）、logorrhea（话痨）均不能修饰 fever 表示这一并发症。',
  },
  {
    wordId: 'rheum',
    translation: '他擦掉眼角早晨的眵泪，才戴上眼镜。',
    explanation:
      'wiped the morning ____ from his eyes 中空位是 the morning 之后的名词，wiped…from his eyes 是擦去眼部分泌物的动作；rheum-(ῥεῦμα 流动之体液，经拉丁 rheuma) 即“眼眵、稀涕”，故选 rheum。rheumatism / rheology / logorrhea 都是较长术语、不能被“从眼睛擦去”，rheumatic 是形容词、不能作 the morning 之后的名词，词性与语义均不合。',
  },
  {
    wordId: 'rheology',
    translation: '公司雇了一位食品流变学专家，以防止酱料在瓶中分层。',
    explanation:
      'a specialist in food ____ 中空位是 in food 之后的名词，specialist（专家）说明它是一门学问，stop the sauce separating（防止酱料分层）正是食品流变学的典型应用；rheo-(ῥέω 流) + -logy(-λογία 学) 即“流变学”，故选 rheology。rheumatism / rheum 是病症或分泌物、不能与 food 搭配成学科；logorrhea 是多话症、与食品无关；rheumatic 是形容词、不能作 specialist in 之后的名词。',
  },
  {
    wordId: 'logorrhea',
    translation: '采访超时了，因为嘉宾的话痨让主持人没机会问最后一个问题。',
    explanation:
      'because the guest’s ____ gave the host no chance 中空位是 the guest’s 之后的名词、作 gave 的主语，gave the host no chance（让主持人插不上话）说明它是一种说个不停的表现；logo-(λόγος 言语) + -rrhea(ῥοία 流动) 即“言语流个不停→多话症”，故选 logorrhea。rheumatism 是风湿病、rheum 是稀涕、rheology 是学科，都不能“不给主持人机会”；rheumatic 是形容词，词性也不合 the guest’s 之后的名词位。',
  },
];

const RHE_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '体液之流',
      gloss: 'ῥευματισμός：体液乱流所致的病',
      hook: '阴雨天奶奶报时一样的膝盖',
      words: ['rheumatism'],
    },
    {
      sense: '随流而痛',
      gloss: 'ῥευματικός：与体液流动相关的',
      hook: '微波炉转过的护膝与回南天',
      words: ['rheumatic'],
    },
    {
      sense: '眼鼻之流',
      gloss: 'ῥεῦμα：眼鼻流出的稀薄体液',
      hook: '清晨必须先擦掉才能睁眼的眵泪',
      words: ['rheum'],
    },
    {
      sense: '研究流',
      gloss: 'ῥέω + -λογία：研究万物怎么流的学问',
      hook: '拍半天瓶底也不出来的番茄酱',
      words: ['rheology'],
    },
    {
      sense: '言语之流',
      gloss: 'λόγος + ῥοία：话语流个不停',
      hook: '会议里让主持人三次插不上话的那位同事',
      words: ['logorrhea'],
    },
  ],
  memoryHook:
    'ῥέω 流动·流淌：体液流乱了是 rheumatism，得了这病的是 rheumatic，眼睛鼻子流出的稀涕是 rheum，研究万物怎么流是 rheology，话流个不停是 logorrhea——“流”换一个容器，就换一种病、一门学科或一个话痨。',
  analogies: [
    'rheumatism 与 rheumatic 是 rhe- 的名词与形容词：一个是“体液乱流”造出的病，一个是这种病的属性，-ism / -ic 之差。',
    'rheum 与 rheumatism 是 rhe- 的“液”与“病”：rheum 是流出来的那份分泌物，rheumatism 是古人认定由流液失调引起的病症。',
    'rheology 与 logorrhea 是 rhe- 的“物”与“话”：一个研究番茄酱怎么流，一个形容话怎么说个不停，同一个“流”装进实验室与会议室。',
  ],
};

// ─────────────────────────── 组装 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'merge',
    words: MERGE_WORDS,
    cloze: MERGE_CLOZE,
    clozeNotes: MERGE_CLOZE_NOTES,
    rootMemory: MERGE_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1237–1241），无 fallback；Latin mergo「浸入·沉没」族，merg- 方向定词义（上浮 emerge / 下沉 submerge），emergency 与 emergence 为同源双式词；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'bar',
    words: BAR_WORDS,
    cloze: BAR_CLOZE,
    clozeNotes: BAR_CLOZE_NOTES,
    rootMemory: BAR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1244–1248），无 fallback；Ancient Greek βαρύς/βάρος「重·压力」族，bar- 与 grav- 同出 PIE *gʷreh₂-（cache 标注）；与日常名词 bar（柜台·吧台）拼写同形但不按本根口径；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'hod',
    words: HOD_WORDS,
    cloze: HOD_CLOZE,
    clozeNotes: HOD_CLOZE_NOTES,
    rootMemory: HOD_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 3 harvest + 2 claude-fallback（台账 lines 1251–1255；episode/period 依 originForm hodos 补，FALLBACK_ROOTS wave-6 已登记，读音+词源审计 PASS）；教学主线 epi+od 走入其间→插曲、peri+od 绕行一周→周期；cathode 与 anode 为法拉第 1834 年成对造词；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'pter',
    words: PTER_WORDS,
    cloze: PTER_CLOZE,
    clozeNotes: PTER_CLOZE_NOTES,
    rootMemory: PTER_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 4 harvest + 1 claude-fallback（台账 lines 1258–1262；pterygoid 依 originForm pteron 补，FALLBACK_ROOTS wave-6 已登记，读音+词源审计 PASS，root 回指 πτέρυξ、词干 pterg-）；pter-「翅膀」+ 后缀决定机器/化石/骨骼/缺席四向；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'rhe',
    words: RHE_WORDS,
    cloze: RHE_CLOZE,
    clozeNotes: RHE_CLOZE_NOTES,
    rootMemory: RHE_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1265–1269），无 fallback；Ancient Greek ῥέω/ῥυτός/ῥύσις「流动·流淌」族，rheumat- / rheum / rheo- / -rrhea 是同一“流”装进体液、分泌物、物质、话语四种容器；rheum 与 stream 为 cache 明写的同源双式词（stream 未落盘，未列 cognates）；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-34',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-06',
  note: 'D15 M4 wave-6 组起草：merge/bar/hod/pter/rhe；hod 的 episode/period 与 pter 的 pterygoid 为 claude-fallback（FALLBACK_ROOTS wave-6 已登记，读音+词源审计 PASS）。',
};
