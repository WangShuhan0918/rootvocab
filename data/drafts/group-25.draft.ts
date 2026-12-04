import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-4 组草稿 group-25：
 * liter（Latin littera 字母·文句）· son（Latin sonus 声响·鸣响）·
 * nunci（Latin nuntius 通报·宣告）· not（Latin noto 标记·注记）·
 * lingu（Latin lingua 舌头·语言）。
 *
 * 硬边界：not 是 Latin noto「标记·注记」（order 115），与已落盘 noc-know（notice /
 * notify / notion / noble / notorious，*gnō-「知道」义）不同源，严禁互列 cognates；
 * note 只取「记号·笔记」义。liter 是字母/文句词根，obliterate 的 ob- 表「覆盖」；
 * lingu 从「舌头」迁移到「语言」，linguine 取意大利语「小舌头」义。
 * cognate 合法池 = 已落盘词表 ∪ 本组 25 词。
 */

// ─────────────────────────── liter（littera 字母·文句） ───────────────────────────

const LITER_COGNATES = ['literature', 'literacy', 'literal', 'literate', 'obliterate'] as const;

const LITER_WORDS: DraftWord[] = [
  {
    surface: 'literature',
    pos: 'n',
    cefr: 'B2',
    gloss: '文学；文学作品',
    decomposition: [
      { form: 'liter', lemma: 'littera', type: 'root', lang: 'latin', coreImage: '字母·文句' },
      { form: 'ature', lemma: '-ātūra', type: 'suffix', lang: 'latin', coreImage: '与…有关的事物' },
    ],
    morphemeGloss:
      'liter-(字母、文句，littera) + -ature(与…有关的事物)：由字母写成的成篇作品集合 → 文学；具体的一部作品也称 literature',
    mnemonic:
      '图书馆的每一排都在做同一件事：把散落的 litter(字母) 组织成能读下去的文句——把整座馆的作品当作一件事来称呼，就是 literature',
    examples: [
      {
        en: 'The seminar read one novel from postwar literature and compared it with an earlier wartime diary.',
        zh: '研讨班读了一部战后文学小说，并把它与更早的战时日记作了比较。',
      },
    ],
    collocations: ['study literature', 'world literature', 'oral literature'],
    synonyms: ['letters', 'literary works', 'writing'],
    cognates: LITER_COGNATES.filter((s) => s !== 'literature'),
    irregularities: [
      'root-teaching-required：literature 是 littera 字母/文句根 B2 入口——liter-(文句) + -ature(相关事物) 把“文学”还原成“由字母写成的成篇作品”，学生由此先立 liter = 字母与文句，再进 literacy(读写能力) / literal(逐字的) 就有同一抓手。',
      '义项范围：literature 既可指文学这一领域，也可指一部或一批文学作品；本台账取常用总义，不与“文献、资料”泛义混讲。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'literacy',
    pos: 'n',
    cefr: 'B2',
    gloss: '读写能力；素养',
    decomposition: [
      { form: 'liter', lemma: 'littera', type: 'root', lang: 'latin', coreImage: '字母·文句' },
      { form: 'acy', lemma: '-ācia', type: 'suffix', lang: 'latin', coreImage: '性质·能力名词' },
    ],
    morphemeGloss:
      'liter-(字母、文字) + -acy(性质、能力)：认识字母并能把文字读出来、写下去的能力 → 读写能力；扩展为某种基础素养',
    mnemonic:
      '识字班的黑板上每天只做一件事：让学员认出一个 litter(字母)，再把它写进自己的句子——能认能写的状态，就是 literacy',
    examples: [
      {
        en: 'The library opened a weekend programme to improve digital literacy among older residents.',
        zh: '图书馆开设周末课程，提升老年居民的数字素养。',
      },
    ],
    collocations: ['literacy rate', 'improve literacy', 'financial literacy'],
    synonyms: ['ability to read and write', 'education', 'proficiency'],
    cognates: LITER_COGNATES.filter((s) => s !== 'literacy'),
    irregularities: [
      'root-teaching-required：literacy 是 littera 字母根 B2 能力锚点——liter-(文字) + -acy(能力) 把“识字”讲成“能把字母读写成句”，学生由此看到 liter 不只指作品，也指掌握文字的基础能力，并能迁移出 functional literacy(实用读写能力)。',
      '词义扩展：本词常与 digital / financial 等搭配，形成“某领域的基本素养”；扩展义仍以“会处理文字与符号”为主线。',
    ],
    frequencyRank: 11000,
    difficulty: 1,
  },
  {
    surface: 'literal',
    pos: 'adj',
    cefr: 'B2',
    gloss: '字面的；逐字的',
    decomposition: [
      { form: 'liter', lemma: 'littera', type: 'root', lang: 'latin', coreImage: '字母·文句' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'liter-(字母、文字) + -al(与…有关的)：按照文字表面、而不是引申义来理解的 → 字面的；按原字逐个照搬的 → 逐字的',
    mnemonic:
      '朋友说“我快饿死了”，你却去查他有没有写遗嘱——只抓 litter(字面文字)、不看语境的读法，就是 literal',
    examples: [
      {
        en: 'The editor asked for the literal wording because the legal clause could not bear a metaphor.',
        zh: '编辑要求保留字面措辞，因为这条法律条款不能承受隐喻。',
      },
    ],
    collocations: ['literal meaning', 'a literal translation', 'literal interpretation'],
    synonyms: ['word-for-word', 'exact', 'unmetaphorical'],
    antonyms: ['figurative', 'metaphorical'],
    cognates: LITER_COGNATES.filter((s) => s !== 'literal'),
    irregularities: [
      'root-teaching-required：literal 是 littera 字母根 B2 语义锚点——liter-(字母) + -al(与…有关的) 把“字面的”还原成“按字母写出来的表面义”，学生由此能把 literal 与 figurative 对照，并理解“字面翻译”为什么叫 literal translation。',
      '语境提示：literal 的反义不是“错误”，而是 figurative / metaphorical；教学宜用同一句话的字面义与比喻义并列。',
    ],
    frequencyRank: 9000,
    difficulty: 1,
  },
  {
    surface: 'literate',
    pos: 'adj',
    cefr: 'C1',
    gloss: '有读写能力的；熟练的',
    decomposition: [
      { form: 'liter', lemma: 'littera', type: 'root', lang: 'latin', coreImage: '字母·文句' },
      { form: 'ate', lemma: '-ātus', type: 'suffix', lang: 'latin', coreImage: '具备…的' },
    ],
    morphemeGloss:
      'liter-(字母、文字) + -ate(具备…的)：具备处理文字能力的 → 有读写能力的；在某领域读写熟练的 → 熟练的',
    mnemonic:
      '刚学会认字的孩子把 bus stop 念给奶奶听——能靠着 litter(字母) 独立读出路牌的人，就是 literate',
    examples: [
      {
        en: 'The project aimed to make every graduate financially literate before leaving campus.',
        zh: '这个项目希望让每位毕业生在离校前都具备基本的理财知识。',
      },
    ],
    collocations: ['computer literate', 'financially literate', 'become literate'],
    synonyms: ['educated', 'proficient', 'able to read and write'],
    cognates: LITER_COGNATES.filter((s) => s !== 'literate'),
    irregularities: [
      '词源后缀：-ate 在本词是形容词性“具备…的”，与 obliterate 的动词尾 -ate 不同；教学时把 literate 当“具备 liter 的人”，把 obliterate 当“对 liter 施加动作”，避免同形尾混淆。',
      '搭配扩展：literate 可与 computer / financially 等连用，表示某方面熟练；本台账取“有读写能力的、熟练的”总义。',
    ],
    frequencyRank: 13000,
    difficulty: 2,
  },
  {
    surface: 'obliterate',
    pos: 'v',
    cefr: 'C1',
    gloss: '抹掉；彻底消灭',
    decomposition: [
      { form: 'ob', lemma: 'ob-', type: 'prefix', lang: 'latin', coreImage: '覆盖·压倒' },
      { form: 'liter', lemma: 'littera', type: 'root', lang: 'latin', coreImage: '字母·文句' },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '使成为·做' },
    ],
    morphemeGloss:
      'ob-(覆盖) + liter(文字、字迹) + -ate(使成为)：用覆盖的方式把字迹抹去 → 抹掉；把痕迹彻底压掉 → 彻底消灭',
    mnemonic:
      '涂改液盖住信纸上的字，再用力一擦，连纸面的压痕都消失——ob(盖住) + liter(字迹) + ate(做) 这个动作，就是 obliterate',
    examples: [
      {
        en: 'The wildfire advanced so quickly that it threatened to obliterate the wooden watchtower.',
        zh: '野火蔓延得极快，眼看就要把那座木制瞭望塔彻底烧毁。',
      },
    ],
    collocations: ['obliterate the records', 'obliterate a village', 'obliterate all traces'],
    synonyms: ['erase', 'destroy completely', 'wipe out'],
    antonyms: ['preserve', 'record'],
    cognates: LITER_COGNATES.filter((s) => s !== 'obliterate'),
    irregularities: [
      '词源讲法：obliterate 的字面路径是“覆盖文字”——古代用新墨或刮除方式盖掉字迹，进而引申为“抹除、毁灭”；词源引文仍待证据层核验。',
      '宾语选择：既可接可抹掉的 records / traces，也可接会被毁灭的 buildings / villages；教学以“痕迹被覆盖至不可见”为主线。',
    ],
    frequencyRank: 26000,
    difficulty: 3,
  },
];

const LITER_CLOZE: DraftCloze[] = [
  {
    wordId: 'literature',
    sentence: 'For the final essay, each student chose one ______ movement and traced its main ideas.',
  },
  {
    wordId: 'literacy',
    sentence: 'The evening class helped adults who had left school early gain basic ______ for work and daily life.',
  },
  {
    wordId: 'literal',
    sentence: 'When the editor asked for the ______ wording, the poet stopped defending the metaphor.',
  },
  {
    wordId: 'literate',
    sentence: 'After two years of tutoring, the boy could read a bus timetable and call himself ______.',
  },
  {
    wordId: 'obliterate',
    sentence: 'A single flood can ______ the paper archives stored in the basement within an hour.',
  },
];

const LITER_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'literature',
    translation: '期末论文中，每位学生选了一个文学流派，并梳理了它的主要思想。',
    explanation:
      'Each student chose one ____ movement 中空位是单数名词作定语，修饰 movement，final essay 与 traced its main ideas 说明这是学术写作中的流派选择；chose 提示空位是一个可被选择的领域名称。liter-(文句) + -ature(相关事物) 正是“由字母写成的成篇作品”，故选 literature；literacy 是能力名词，不能修饰 movement，literal 与 literate 是形容词，不符合 one ____ movement 的名词中心结构。',
  },
  {
    wordId: 'literacy',
    translation: '晚间课程帮助早年辍学的成年人获得工作和日常生活所需的基本读写能力。',
    explanation:
      'gain basic ____ for work and daily life 中空位是名词宾语，evening class、left school early 与 daily life 共同指向教育补习场景，basic 说明它是入门级能力；空位需要能与 gain 搭配的抽象名词。liter-(文字) + -acy(能力) 即“读写能力”，故选 literacy；literature 是作品集合，不能被 gain，literate 是形容词，不能作 basic 修饰的宾语中心词。',
  },
  {
    wordId: 'literal',
    translation: '编辑要求使用字面措辞时，诗人不再为这个隐喻辩解。',
    explanation:
      'the ______ wording 中空位是前置形容词，修饰 wording，asked for 与 could not bear a metaphor 说明这里要的是照字面理解的表达；poet 与 metaphor 形成语义对照。liter-(字母、文字) + -al(与…有关的) 即“按文字表面理解的”，故选 literal；literate 是“有读写能力的”，不能修饰 wording，literature 是名词，不能作定语。',
  },
  {
    wordId: 'literate',
    translation: '经过两年辅导，这个男孩能读懂公交时刻表，也就能称自己有读写能力了。',
    explanation:
      'could read a bus timetable and call himself ____ 中空位是宾语补足语，需形容词描述主语的能力；two years of tutoring 与 read a timetable 给出识字训练的语境。liter-(文字) + -ate(具备…的) 即“具备处理文字能力的”，故选 literate；literate 与 literacy 词性不同，此处需要形容词，literature 是名词，不能作 himself 的补语。',
  },
  {
    wordId: 'obliterate',
    translation: '一场洪水就能在一小时内把存放在地下室的纸质档案彻底抹掉。',
    explanation:
      'A single flood can ____ the paper archives 中空位是情态动词 can 后的谓语动词，宾语是可被破坏的纸质档案，within an hour 强调破坏迅速彻底；basement 与 flood 给出灾害场景。ob-(覆盖) + liter(字迹、文字) + -ate(使成为) 即“把痕迹覆盖掉”，故选 obliterate；literate 是形容词，literature 是名词，均不能作 can 后的动词。',
  },
];

const LITER_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '由字母写成的作品',
      gloss: 'liter- + -ature：把字母组织成的成篇作品',
      hook: '图书馆里一排排由字母垒起来的书',
      words: ['literature'],
    },
    {
      sense: '处理文字的能力',
      gloss: 'liter- + -acy：认读与书写文字的基础能力',
      hook: '黑板上每天认一个字母、再写进自己的句子',
      words: ['literacy'],
    },
    {
      sense: '按文字表面理解',
      gloss: 'liter- + -al：照字面而不是引申义来读',
      hook: '把“我快饿死了”当成真实求救信号',
      words: ['literal'],
    },
    {
      sense: '具备读写能力',
      gloss: 'liter- + -ate：能独立处理文字的人',
      hook: '孩子靠路牌上的字母带奶奶找到公交站',
      words: ['literate'],
    },
    {
      sense: '把字迹覆盖掉',
      gloss: 'ob- + liter- + -ate：抹除痕迹乃至彻底毁灭',
      hook: '涂改液盖住信上的字，再把压痕擦平',
      words: ['obliterate'],
    },
  ],
  memoryHook:
    'littera「字母·文句」：liter 是“文字”——写下的是 literature，会用文字是 literacy，照文字读是 literal，具备文字能力是 literate，把文字覆盖掉是 obliterate；五词都在处理“字”这件事。',
  analogies: [
    'literacy 与 literate 一能力一状态：literacy 是“读写能力”这个名词概念，literate 是“具备这种能力的人”这一形容词状态；一个说会什么，一个说是什么样的人。',
    'literal 与 obliterate 是 liter 加方向的两端：literal 让文字保持可见、照原样理解，obliterate 用覆盖让文字不再可见；一个保留表面，一个抹掉表面。',
  ],
};

// ─────────────────────────── son（sonus 声响·鸣响） ───────────────────────────

const SON_COGNATES = ['resonance', 'resonate', 'consonant', 'sonata', 'ultrasonic'] as const;

const SON_WORDS: DraftWord[] = [
  {
    surface: 'resonance',
    pos: 'n',
    cefr: 'C1',
    gloss: '共鸣；回响',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '回·反复' },
      { form: 'son', lemma: 'sonus', type: 'root', lang: 'latin', coreImage: '声响·鸣响' },
      { form: 'ance', lemma: '-antia', type: 'suffix', lang: 'latin', coreImage: '状态·性质名词' },
    ],
    morphemeGloss:
      're-(回、反复) + son(声响) + -ance(状态)：声音反复回来的状态 → 回响；声音或话语在人心中反复振荡 → 共鸣',
    mnemonic:
      '空教堂里敲一下钟，re(回来) 的 son(声响) 沿着石壁绕了好几圈才散——那股反复回来的余音，就是 resonance',
    examples: [
      {
        en: 'The empty hall gave the singer’s last note a long resonance that faded behind the balcony.',
        zh: '空旷的大厅让歌手最后一个音拖出长长的回响，才在楼座后方渐渐消散。',
      },
    ],
    collocations: ['a resonance with readers', 'natural resonance', 'resonance in the room'],
    synonyms: ['echo', 'reverberation', 'affinity'],
    cognates: SON_COGNATES.filter((s) => s !== 'resonance'),
    irregularities: [
      '抽象引申：resonance 从物理“回响”转为情感、思想上的“共鸣”；两个义项共用 re-(回) + son(响)，教学可用空厅余音作物理起点。',
      '搭配注意：与 readers / audience 搭配时，resonance 强调话语在对方心里持续产生影响，不宜直接等同于 agree。',
    ],
    frequencyRank: 17000,
    difficulty: 2,
  },
  {
    surface: 'resonate',
    pos: 'v',
    cefr: 'C1',
    gloss: '产生共鸣；回响',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '回·反复' },
      { form: 'son', lemma: 'sonus', type: 'root', lang: 'latin', coreImage: '声响·鸣响' },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
    ],
    morphemeGloss:
      're-(回、反复) + son(声响) + -ate(动词)：让声音反复回来地响 → 回响；让话语在听者心里反复振荡 → 引起共鸣',
    mnemonic:
      '演讲者讲到“第一次离家”的细节时，台下有人点头、有人红了眼眶——那句话在听众心里 re(来回) son(响) 起来，就是 resonate',
    examples: [
      {
        en: 'The speaker’s story about leaving home made the audience resonate with memories of their own.',
        zh: '演讲者离家的故事让观众与自己的回忆产生了共鸣。',
      },
    ],
    collocations: ['resonate with readers', 'ideas that resonate', 'resonate through the room'],
    synonyms: ['echo', 'strike a chord', 'appeal'],
    cognates: SON_COGNATES.filter((s) => s !== 'resonate'),
    irregularities: [
      '及物与不及物：resonate 常以 resonate with 出现，也可用及物结构表达“使……共鸣”；教学重点是声音反复回来的意象，而非死记两种句型。',
      '与名词形式分层：resonance 是“共鸣、回响”这一状态，resonate 是“产生共鸣”这一动作；两者词根与引申路径相同。',
    ],
    frequencyRank: 21000,
    difficulty: 2,
  },
  {
    surface: 'consonant',
    pos: 'n',
    cefr: 'C1',
    gloss: '辅音；和音，和谐音',
    decomposition: [
      { form: 'con', lemma: 'con-', type: 'prefix', lang: 'latin', coreImage: '共同·一起' },
      { form: 'son', lemma: 'sonus', type: 'root', lang: 'latin', coreImage: '声响·鸣响' },
      { form: 'ant', lemma: '-āns', type: 'suffix', lang: 'latin', coreImage: '发出…的' },
    ],
    morphemeGloss:
      'con-(共同) + son(响) + -ant(发出…的)：与元音共同发声的音 → 辅音；在音乐里，与主音一起鸣响的音 → 和音、和谐音',
    mnemonic:
      '字母 b、c、d 自己唱不出长音，必须和 vowel 一起 son(响)：con(共同) 发出的那一半，就是 consonant',
    examples: [
      {
        en: 'The teacher asked the class to repeat the hard consonant at the start of “cat”.',
        zh: '老师让全班重复 cat 开头那个硬辅音。',
      },
    ],
    collocations: ['final consonant', 'a voiced consonant', 'a consonant chord'],
    synonyms: ['speech sound', 'harmony', 'accord'],
    cognates: SON_COGNATES.filter((s) => s !== 'consonant'),
    irregularities: [
      '语言学义项：consonant 取“辅音”义时是名词，取“和谐的、一致的”义时是形容词；本台账取名词，教学可由“与元音共同发声”过渡到“与某事一致”。',
      '音乐义项：consonant 也可指与主音协调的和音，与 dissonant（不协和音）相对；该义项仍以 con-(共同) + son(响) 为核心。',
    ],
    frequencyRank: 19000,
    difficulty: 2,
  },
  {
    surface: 'sonata',
    pos: 'n',
    cefr: 'C1',
    gloss: '奏鸣曲',
    decomposition: [
      { form: 'son', lemma: 'sonus / sonāre', type: 'root', lang: 'latin', coreImage: '声响·鸣响' },
      { form: 'ata', lemma: '-āta（意大利语阴性分词尾）', type: 'suffix', lang: 'other', coreImage: '被演奏出来的乐曲' },
    ],
    morphemeGloss:
      'son(响、演奏) + -ata(被…的，意大利语分词尾)：被“响起来”的器乐作品 → 奏鸣曲；强调由乐器奏出、具有多乐章结构的乐曲',
    mnemonic:
      '意大利乐谱封面写着 sonare“让它响”——把一件乐器单独 son(响) 出来的完整作品，就是 sonata',
    examples: [
      {
        en: 'The pianist rehearsed a four-movement sonata before the festival’s opening night.',
        zh: '钢琴家在音乐节开幕前排练了一首四个乐章的奏鸣曲。',
      },
    ],
    collocations: ['a piano sonata', 'play a sonata', 'a four-movement sonata'],
    synonyms: ['instrumental composition', 'sonata form piece'],
    cognates: SON_COGNATES.filter((s) => s !== 'sonata'),
    irregularities: [
      '借词说明：sonata 经意大利语进入英语，词源与拉丁 sonāre「鸣响」相连；教学以“让乐器响起来的曲子”为入口，不必把 -ata 当英语后缀。',
      '术语边界：sonata 是体裁名，与 sonata form（奏鸣曲式）相关但不完全等同；本台账取“奏鸣曲”这一常用总称。',
    ],
    frequencyRank: 24000,
    difficulty: 2,
  },
  {
    surface: 'ultrasonic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '超声的；超声波的',
    decomposition: [
      { form: 'ultra', lemma: 'ultra-', type: 'prefix', lang: 'latin', coreImage: '超出·超过' },
      { form: 'son', lemma: 'sonus', type: 'root', lang: 'latin', coreImage: '声响·鸣响' },
      { form: 'ic', lemma: '-icus', type: 'suffix', lang: 'latin', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'ultra-(超出) + son(声响、频率) + -ic(与…有关的)：频率超出人耳可听范围的声波 → 超声的；指使用这种声波的技术或设备',
    mnemonic:
      '人耳的 son(听觉) 上限像一堵墙，ultra(超过) 那道墙的声波听不见，却能让清洁机把缝隙里的油泥震出来——这就是 ultrasonic',
    examples: [
      {
        en: 'The mechanic used an ultrasonic cleaner to loosen grease from the tiny valve.',
        zh: '机修工用超声波清洗机松动了小阀门里的油污。',
      },
    ],
    collocations: ['ultrasonic waves', 'ultrasonic cleaning', 'an ultrasonic sensor'],
    synonyms: ['above-audible-frequency', 'high-frequency sound'],
    cognates: SON_COGNATES.filter((s) => s !== 'ultrasonic'),
    irregularities: [
      '术语对应：ultrasonic 指频率高于人耳听觉上限的声波，与 sonic（声的、音速的）和 infrasonic（次声的）构成频率分层；教学以 ultra-(超过) + son(声响) 为锚。',
      '设备搭配：ultrasonic cleaning / sensor 是常见技术搭配，形容词修饰的是设备所使用的声波，而非声音本身“很大”。',
    ],
    frequencyRank: 28000,
    difficulty: 2,
  },
];

const SON_CLOZE: DraftCloze[] = [
  {
    wordId: 'resonance',
    sentence: 'The empty hall gave the singer’s last note a long ______ that faded behind the balcony.',
  },
  {
    wordId: 'resonate',
    sentence: 'The speaker’s story about leaving home made the audience ______ with memories of their own.',
  },
  {
    wordId: 'consonant',
    sentence: 'In the alphabet lesson, the teacher asked the class to repeat the hard ______ at the start of “cat”.',
  },
  {
    wordId: 'sonata',
    sentence: 'The pianist rehearsed a four-movement ______ before the festival’s opening night.',
  },
  {
    wordId: 'ultrasonic',
    sentence: 'The mechanic used an ______ cleaner to loosen grease from the tiny valve.',
  },
];

const SON_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'resonance',
    translation: '空旷的大厅让歌手最后一个音拖出长长的回响，才在楼座后方渐渐消散。',
    explanation:
      'gave the singer’s last note a long ____ 中空位是名词宾语，that faded 说明它是会逐渐消失的听觉现象；empty hall 与 balcony 给出大厅回声的物理场景。re-(回) + son(声响) + -ance(状态) 即“声音反复回来的状态”，故选 resonance；consonant 是辅音或和音，不能描述整段逐渐消散的余音，sonata 是乐曲，ultrasonic 是形容词。',
  },
  {
    wordId: 'resonate',
    translation: '演讲者离家的故事让观众与自己的回忆产生了共鸣。',
    explanation:
      'made the audience ____ with memories of their own 中空位是使役结构中的动词，with 引出被触动的对象，audience 与 memories 说明这里讨论的是情感反应而非单纯听觉；story about leaving home 是触发点。re-(回、反复) + son(响) + -ate(动词) 即“在心里反复回响”，故选 resonate；resonance 是名词，不能作 made 的宾语补足语，consonant 是名词，ultrasonic 是形容词。',
  },
  {
    wordId: 'consonant',
    translation: '在字母课上，老师让全班重复 cat 开头那个硬辅音。',
    explanation:
      'repeat the hard ____ at the start of “cat” 中空位是名词，hard 与 at the start of 说明它是一个具体音类；alphabet lesson 与 teacher 锁定语音教学场景。con-(共同) + son(响) + -ant(发出…的) 即“与元音共同发声的音”，故选 consonant；resonance 是回响状态，sonata 是乐曲，ultrasonic 是形容词，均不能与 hard 修饰的具体音搭配。',
  },
  {
    wordId: 'sonata',
    translation: '钢琴家在音乐节开幕前排练了一首四个乐章的奏鸣曲。',
    explanation:
      'a four-movement ____ 中空位是名词中心词，four-movement 说明它是一部有多个乐章的乐曲；pianist 与 festival’s opening night 给出器乐演出场景。son(鸣响、演奏) + -ata(被演奏的乐曲) 即“奏鸣曲”，故选 sonata；resonance 是声音效果，consonant 是音素或和音，ultrasonic 是形容词，都不能被 four-movement 修饰为一部作品。',
  },
  {
    wordId: 'ultrasonic',
    translation: '机修工用超声波清洗机松动了小阀门里的油污。',
    explanation:
      'an ______ cleaner 中空位是前置形容词，修饰 cleaner，loosen grease 与 tiny valve 说明设备要清除细小零件里的油污；mechanic 锁定维修场景。ultra-(超出) + son(声波) + -ic(与…有关的) 即“使用超出人耳范围的声波的”，故选 ultrasonic；sonata 是名词乐曲，consonant 是名词音素，resonance 是回响，均不能作 cleaner 的定语。',
  },
];

const SON_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '声音反复回来',
      gloss: 're- + son + -ance：回响与情感上的共鸣',
      hook: '空教堂里钟声沿石壁绕行数圈才散',
      words: ['resonance'],
    },
    {
      sense: '让声音反复回荡',
      gloss: 're- + son + -ate：话语在听者心中引起共鸣',
      hook: '演讲说到离家细节时，观众同时想起自己的家',
      words: ['resonate'],
    },
    {
      sense: '与元音共同发声',
      gloss: 'con- + son + -ant：辅音；也指和谐音',
      hook: '字母自己唱不出长音，必须和 vowel 一起响',
      words: ['consonant'],
    },
    {
      sense: '被奏响的器乐作品',
      gloss: 'son + -ata：由乐器响出来的多乐章乐曲',
      hook: '意大利乐谱封面上的 sonare“让它响”',
      words: ['sonata'],
    },
    {
      sense: '超出听觉范围的声波',
      gloss: 'ultra- + son + -ic：频率超过人耳上限',
      hook: '听不见却能把阀门油污震出来的清洗机',
      words: ['ultrasonic'],
    },
  ],
  memoryHook:
    'sonus「声响·鸣响」：son 是“响”——回来响是 resonance，引人响是 resonate，一起响是 consonant，被奏响是 sonata，超过听觉的响是 ultrasonic；五词都围绕声音如何发出、回来与被使用。',
  analogies: [
    'resonance 与 resonate 是同一响动的名词与动词：resonance 是声音或话语回荡的状态，resonate 是让它在听者心中回荡的动作；一个说余音，一个说被触动。',
    'consonant 与 ultrasonic 是 son 的两个尺度：consonant 讨论声音如何与元音配合，ultrasonic 讨论声音频率如何越过人耳；一个看协作，一个看范围。',
  ],
};

// ─────────────────────────── nunci（nuntius 通报·宣告） ───────────────────────────

const NUNCI_COGNATES = ['pronunciation', 'enunciate', 'enunciation', 'announce', 'nuncio'] as const;

const NUNCI_WORDS: DraftWord[] = [
  {
    surface: 'pronunciation',
    pos: 'n',
    cefr: 'B2',
    gloss: '发音；读法',
    decomposition: [
      { form: 'pro', lemma: 'pro-', type: 'prefix', lang: 'latin', coreImage: '向前·公开' },
      { form: 'nunci', lemma: 'nuntius / nuntiāre（英语词面 pronunci-）', type: 'root', lang: 'latin', coreImage: '通报·宣告' },
      { form: 'ation', lemma: '-ātiō', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'pro-(向前、公开) + nunci(通报、说出) + -ation(行为结果)：把声音公开说出来的做法 → 发音；同一个词在不同语言或地区中的读法 → 读法',
    mnemonic:
      '第一次念陌生的地名时，你在心里 pro(向前) 地把每个音 nunci(说出来)——那套把字变成声的办法，就是 pronunciation',
    examples: [
      {
        en: 'Her pronunciation of the city’s name changed after she lived there for a year.',
        zh: '在那座城市住了一年后，她对城市名的发音变了。',
      },
    ],
    collocations: ['improve pronunciation', 'a clear pronunciation', 'British pronunciation'],
    synonyms: ['accent', 'way of speaking', 'articulation'],
    cognates: NUNCI_COGNATES.filter((s) => s !== 'pronunciation'),
    irregularities: [
      'root-teaching-required：pronunciation 是 nuntius 通报根 B2 发声锚点——pro-(向前、公开) + nunci(说出) + -ation(行为) 把“发音”讲成“把声音向前说出来的方式”，学生由此先立 nunci = 通报/说出，再进 enunciate(清楚说出) / announce(公开宣告) 就能沿“说出”迁移。',
      '拼写变化：英语词面写 pronunci-，中间是 -nunc- 而不是 nunti-；morphemeGloss 以语音适应解释这一变化，不把拼写差异当成另一根。',
    ],
    frequencyRank: 8000,
    difficulty: 1,
  },
  {
    surface: 'enunciate',
    pos: 'v',
    cefr: 'C1',
    gloss: '清楚地说出；阐明',
    decomposition: [
      { form: 'e', lemma: 'e-/ex-（向外）', type: 'prefix', lang: 'latin', coreImage: '向外' },
      { form: 'nunci', lemma: 'nuntiāre（英语词面 enunci-）', type: 'root', lang: 'latin', coreImage: '通报·宣告' },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
    ],
    morphemeGloss:
      'e-(向外) + nunci(通报、说出) + -ate(动词)：把声音向外逐个说清楚 → 清楚地说出；把观点向外讲明白 → 阐明',
    mnemonic:
      '播音员在麦克风前把每个 consonant 都往外送——e(送出去) + nunci(说出来) 这个放慢咬字的动作，就是 enunciate',
    examples: [
      {
        en: 'The actor had to enunciate each consonant so the back row could follow the speech.',
        zh: '演员必须把每个辅音都说清楚，后排观众才能跟上这段台词。',
      },
    ],
    collocations: ['enunciate clearly', 'enunciate every word', 'enunciate a policy'],
    synonyms: ['articulate', 'pronounce clearly', 'state clearly'],
    cognates: NUNCI_COGNATES.filter((s) => s !== 'enunciate'),
    irregularities: [
      '与 pronunciation 分层：pronunciation 是“发音”这一名词概念，enunciate 是“清楚说出”这一动作；教学时把 en- 当作“向外送出”，避免只记成“发音好”。',
      '抽象用法：enunciate 可接 principles / policy，表示“明确阐明”；核心仍是把内部内容向外说清楚。',
    ],
    frequencyRank: 27000,
    difficulty: 3,
  },
  {
    surface: 'enunciation',
    pos: 'n',
    cefr: 'C1',
    gloss: '清晰的发音；阐明',
    decomposition: [
      { form: 'e', lemma: 'e-/ex-（向外）', type: 'prefix', lang: 'latin', coreImage: '向外' },
      { form: 'nunci', lemma: 'nuntiāre（英语词面 enunci-）', type: 'root', lang: 'latin', coreImage: '通报·宣告' },
      { form: 'ation', lemma: '-ātiō', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'e-(向外) + nunci(通报、说出) + -ation(行为结果)：把声音向外说清楚的行为或结果 → 清晰的发音；把观点说清楚 → 阐明',
    mnemonic:
      '演讲比赛的评委不只听内容，还听选手有没有把每个 syllable e(送出去) 说全——那种清楚说出的状态，就是 enunciation',
    examples: [
      {
        en: 'Clear enunciation made the captain’s warning audible above the engine.',
        zh: '清晰的发音让船长的警告在引擎声之上也听得见。',
      },
    ],
    collocations: ['clear enunciation', 'perfect enunciation', 'practice enunciation'],
    synonyms: ['articulation', 'clarity of speech', 'diction'],
    cognates: NUNCI_COGNATES.filter((s) => s !== 'enunciation'),
    irregularities: [
      '名词化对应：enunciation 是 enunciate 的名词形式，前者描述“清晰发音”这一表现或行为，后者描述“把话说清楚”这一动作；两者共享 e-(向外) + nunci(说出)。',
      '语体提示：enunciation 常见于演讲、表演、播音评价，比普通 pronunciation 更强调吐字是否清楚。',
    ],
    frequencyRank: 31000,
    difficulty: 3,
  },
  {
    surface: 'announce',
    pos: 'v',
    cefr: 'B2',
    gloss: '宣布，宣告',
    decomposition: [
      { form: 'a', lemma: 'ad-/a-（朝向）', type: 'prefix', lang: 'latin', coreImage: '朝向·加在…上' },
      { form: 'nunci', lemma: 'nuntiāre（英语词面 announc-）', type: 'root', lang: 'latin', coreImage: '通报·宣告' },
      { form: 'e', lemma: '-e（拼写尾）', type: 'suffix', lang: 'other', coreImage: '动词拼写尾' },
    ],
    morphemeGloss:
      'a-(朝向、加在…上) + nunci(通报、说出) + -e(动词尾)：把消息向公众说出来 → 宣布，宣告；词面 announc- 是 nuntiāre 进入英语后的拼写适应',
    mnemonic:
      '校长站在升旗台前，a(面向全场) 地 nunci(通报) 假期安排——把消息投向所有人，这个动作就是 announce',
    examples: [
      {
        en: 'The committee will announce the shortlisted projects at Monday’s assembly.',
        zh: '委员会将在周一的集会上宣布入围项目。',
      },
    ],
    collocations: ['announce a decision', 'announce the results', 'announce plans to'],
    synonyms: ['declare', 'proclaim', 'make known'],
    cognates: NUNCI_COGNATES.filter((s) => s !== 'announce'),
    irregularities: [
      'root-teaching-required：announce 是 nuntius 通报根 B2 公开宣告锚点——a-(面向公众) + nunci(通报) 把“宣布”讲成“把消息向大家说出来”，学生由此看到同一 nunci 既能描述发音(pro-nunciation)，也能描述公开发布(announce)，根义“通报”贯穿两域。',
      'fallback 注记：台账 origin=claude-fallback，本词由 Claude 依 nuntius / nuntiāre 补入，词源引文待证据层核验；词面 announc- 的拼写变化在 morphemeGloss 中说明。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'nuncio',
    pos: 'n',
    cefr: 'C2',
    gloss: '教廷大使；通报者',
    decomposition: [
      { form: 'nunci', lemma: 'nuntius（意大利语 nunzio / nuncio）', type: 'root', lang: 'latin', coreImage: '通报·宣告' },
      { form: 'o', lemma: '-ō（阳性名词尾）', type: 'suffix', lang: 'other', coreImage: '指人名词' },
    ],
    morphemeGloss:
      'nunci(通报者、使者) + -o(指人名词尾)：承担通报与外交联络职责的人 → 教廷大使；也可泛指通报者',
    mnemonic:
      '在外交场上，nuncio 就是把一方的话 nunci(通报) 给另一方的人；在教廷语境里，这个头衔专指派驻外国的大使',
    examples: [
      {
        en: 'The nuncio carried the pope’s letter to the ambassador and requested a private meeting.',
        zh: '教廷大使把教皇的信交给大使，并请求一次私下会晤。',
      },
    ],
    collocations: ['the papal nuncio', 'meet the nuncio', 'credentials of the nuncio'],
    synonyms: ['papal ambassador', 'emissary', 'envoy'],
    cognates: NUNCI_COGNATES.filter((s) => s !== 'nuncio'),
    irregularities: [
      '专有名词义：nuncio 主要指罗马教廷派驻外国的外交使节，中文常译“教廷大使”；不要与普通 messenger 混为一谈，语境通常是外交与宗教。',
      '借词说明：nuncio 经意大利语进入英语，保留了 -io 指人形式；词根仍回指 nuntius「通报者、使者」。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
];

const NUNCI_CLOZE: DraftCloze[] = [
  {
    wordId: 'pronunciation',
    sentence: 'After moving abroad, he kept a notebook of the local ______ for words he heard on the bus.',
  },
  {
    wordId: 'enunciate',
    sentence: 'The radio host slowed down and began to ______ every syllable before the breaking-news bulletin.',
  },
  {
    wordId: 'enunciation',
    sentence: 'The debate coach praised her ______ because each final consonant reached the microphone cleanly.',
  },
  {
    wordId: 'announce',
    sentence: 'The university plans to ______ its new scholarship scheme at Monday’s assembly.',
  },
  {
    wordId: 'nuncio',
    sentence: 'At the embassy reception, the ______ presented credentials and asked for a meeting with the foreign minister.',
  },
];

const NUNCI_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'pronunciation',
    translation: '搬到国外后，他记了一本笔记本，写下在公交车上听到的当地词语读法。',
    explanation:
      'a notebook of the local ____ for words 中空位是名词，words he heard on the bus 说明他记录的是声音形式；moving abroad 与 local 提示不同地区的读法差异。pro-(向前、公开) + nunci(说出) + -ation(行为结果) 即“把声音说出来的做法”，故选 pronunciation；enunciation 更强调吐字清晰，不能自然概括“当地读法”，announce 是动词，nuncio 是人物名词。',
  },
  {
    wordId: 'enunciate',
    translation: '电台主持人放慢速度，在突发新闻播报前开始把每个音节都说清楚。',
    explanation:
      'began to ____ every syllable 中空位是不定式动词，宾语是 every syllable，slowed down 与 breaking-news bulletin 说明播音员在调整吐字；radio host 锁定广播场景。e-(向外) + nunci(说出) + -ate(动词) 即“把声音向外逐个说清楚”，故选 enunciate；pronunciation 是名词，enunciation 也是名词，均不能作 began to 后的动词。',
  },
  {
    wordId: 'enunciation',
    translation: '辩论教练称赞她的清晰发音，因为每个词尾辅音都干净地传到了麦克风。',
    explanation:
      'praised her ____ 中空位是名词宾语，because 从句说明评价依据是 consonant reaching the microphone cleanly；debate coach 与 microphone 给出演讲训练场景。e-(向外) + nunci(说出) + -ation(行为结果) 即“清晰说出的行为或结果”，故选 enunciation；pronunciation 是总称，不能直接解释“每个词尾辅音都干净传出”，announce 与 enunciate 词性不符。',
  },
  {
    wordId: 'announce',
    translation: '大学计划在周一的集会上宣布新的奖学金方案。',
    explanation:
      'plans to ____ its new scholarship scheme 中空位是不定式动词，宾语是可供公众知晓的消息，at Monday’s assembly 说明发布场合；university 与 scholarship scheme 锁定校务通知。a-(面向公众) + nunci(通报) + -e 即“把消息向大家说出来”，故选 announce；pronunciation 与 enunciation 是名词，nuncio 是人物，均不能作 plans to 后的动词。',
  },
  {
    wordId: 'nuncio',
    translation: '在大使馆招待会上，教廷大使递交了国书，并请求与外交部长会面。',
    explanation:
      'the ____ presented credentials 中空位是名词作主语，presented credentials 与 foreign minister 说明这是外交场合的使节；embassy reception 给出正式会面场景。nunci(通报者、使者) + -o(指人名词尾) 即承担通报与外交联络的人，故选 nuncio；pronunciation 与 enunciation 是发音名词，announce 是动词，均不能递交国书。',
  },
];

const NUNCI_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '把声音向前说出来',
      gloss: 'pro- + nunci + -ation：发音与读法',
      hook: '第一次念陌生地名时在心里逐音试读',
      words: ['pronunciation'],
    },
    {
      sense: '把声音向外说清楚',
      gloss: 'e- + nunci + -ate：清楚咬字或阐明观点',
      hook: '播音员把每个辅音送到麦克风前',
      words: ['enunciate'],
    },
    {
      sense: '清晰说出的行为或结果',
      gloss: 'e- + nunci + -ation：吐字清晰的表现',
      hook: '演讲比赛中每个词尾都听得见的选手',
      words: ['enunciation'],
    },
    {
      sense: '把消息投向公众',
      gloss: 'a- + nunci + -e：宣布、宣告',
      hook: '校长在升旗台前向全场通报假期安排',
      words: ['announce'],
    },
    {
      sense: '承担通报的使者',
      gloss: 'nunci + -o：教廷大使与外交通报者',
      hook: '把一方的信件递交给另一方的使者',
      words: ['nuncio'],
    },
  ],
  memoryHook:
    'nuntius「通报·宣告」：nunci 是“把话送出去”——向前送是 pronunciation，向外送清楚是 enunciate / enunciation，向公众送是 announce，负责送话的人是 nuncio；五词都从“通报”走到“说与发布”。',
  analogies: [
    'pronunciation 与 enunciation 都谈说话，却侧重不同：pronunciation 是“怎么读”，enunciation 是“是否吐字清楚”；一个看音值，一个看送出的清晰度。',
    'announce 与 nuncio 一动作一人物：announce 是把消息说出来，nuncio 是以通报为职责的人；同一个 nunci，一个作动词发布，一个作名词身份。',
  ],
};

// ─────────────────────────── not（noto 标记·注记） ───────────────────────────
// 硬边界：not = Latin noto「标记·注记」（order 115），与已落盘 noc-know（notice / notify /
// notion / noble / notorious，*gnō-「知道」义）不同源；本根 cognates 不得列那些词。

const NOT_COGNATES = ['note', 'notable', 'notation', 'annotate', 'denote'] as const;

const NOT_WORDS: DraftWord[] = [
  {
    surface: 'note',
    pos: 'n',
    cefr: 'B2',
    gloss: '记号；笔记',
    decomposition: [
      { form: 'not', lemma: 'noto / nota', type: 'root', lang: 'latin', coreImage: '标记·注记' },
    ],
    morphemeGloss:
      'not(标记、注记)：为提醒或说明而留下的可见痕迹 → 记号；为记录而写下的短文 → 笔记',
    mnemonic:
      '做饭时手边的便利贴写着“少放盐”——那张提醒你留意某一点的小纸片，就是 note',
    examples: [
      {
        en: 'She left a note beside the recipe to remind herself which spice was missing.',
        zh: '她在食谱旁留了一张便条，提醒自己少了哪种香料。',
      },
    ],
    collocations: ['take a note', 'leave a note', 'a short note'],
    synonyms: ['memo', 'reminder', 'annotation'],
    cognates: NOT_COGNATES.filter((s) => s !== 'note'),
    irregularities: [
      'root-teaching-required：note 是 noto「标记·注记」根 B2 入口——not(标记) 把“笔记”还原成“为提醒而留下的可见记号”，学生由此先立 not = 做标记，再进 notation(记号系统) / annotate(加注) / denote(用记号指称) 就能沿“标记”迁移，并与 notice / notion 的“知道”义分开。',
      'fallback 注记：台账 origin=claude-fallback，note 由 Claude 依 noto / nota 补入，词源引文待证据层核验；本词只取“记号、笔记”义，不取“音符、纸币”等扩展义。',
    ],
    frequencyRank: 1200,
    difficulty: 1,
  },
  {
    surface: 'notable',
    pos: 'adj',
    cefr: 'C1',
    gloss: '值得注意的；显著的',
    decomposition: [
      { form: 'not', lemma: 'noto / nota', type: 'root', lang: 'latin', coreImage: '标记·注记' },
      { form: 'able', lemma: '-ābilis', type: 'suffix', lang: 'latin', coreImage: '可被…的' },
    ],
    morphemeGloss:
      'not(标记、注意) + -able(可被…的)：值得被做出标记、让人留意的 → 值得注意的；变化或特征明显可见的 → 显著的',
    mnemonic:
      '成绩单上被老师画圈的那一栏，总会让人 not(标记) 一下——值得画圈留意的成绩，就是 notable',
    examples: [
      {
        en: 'The scientist made a notable improvement in battery life after changing the electrode.',
        zh: '更换电极后，这位科学家在电池续航上取得了显著改进。',
      },
    ],
    collocations: ['a notable exception', 'notable progress', 'notable figures'],
    synonyms: ['remarkable', 'significant', 'distinguished'],
    antonyms: ['unremarkable', 'ordinary'],
    cognates: NOT_COGNATES.filter((s) => s !== 'notable'),
    irregularities: [
      '构词对应：notable = not(标记、注意) + -able(可被…的)，字面即“可被注意的”；教学可与 noun notable（名人）区分，本台账取形容词义。',
      '语义强度：notable 不等于“最重要的”，而是“明显值得留意的”；a notable exception 强调例外本身醒目。',
    ],
    frequencyRank: 10000,
    difficulty: 2,
  },
  {
    surface: 'notation',
    pos: 'n',
    cefr: 'C1',
    gloss: '记号系统；标记法',
    decomposition: [
      { form: 'not', lemma: 'noto / nota', type: 'root', lang: 'latin', coreImage: '标记·注记' },
      { form: 'ation', lemma: '-ātiō', type: 'suffix', lang: 'latin', coreImage: '行为·系统名词' },
    ],
    morphemeGloss:
      'not(标记、注记) + -ation(行为、系统)：把标记组织成可重复使用的形式 → 记号系统；音乐、数学等领域用来记录信息的标记法',
    mnemonic:
      '五线谱上那些圆点和竖线不是装饰，而是一套让人照着 not(标记) 演奏的符号——这套记法，就是 notation',
    examples: [
      {
        en: 'The composer explained the notation before asking the orchestra to read the score.',
        zh: '作曲家先解释了记谱法，再请乐团读谱。',
      },
    ],
    collocations: ['musical notation', 'mathematical notation', 'a system of notation'],
    synonyms: ['notation system', 'symbol system', 'written symbols'],
    cognates: NOT_COGNATES.filter((s) => s !== 'notation'),
    irregularities: [
      '术语对应：notation 既可指“记号、标记”本身，也可指一套成系统的记法；音乐、数学、化学语境都常用，核心仍是“把信息写成可辨认的标记”。',
      '与 note 分层：note 是单个记号或一段笔记，notation 是把记号组织起来的系统；教学用“一张便条 vs 一套谱号”区分层级。',
    ],
    frequencyRank: 23000,
    difficulty: 2,
  },
  {
    surface: 'annotate',
    pos: 'v',
    cefr: 'C1',
    gloss: '加注释，作注解',
    decomposition: [
      { form: 'an', lemma: 'ad-/an-（加在…上）', type: 'prefix', lang: 'latin', coreImage: '加在…上·朝向' },
      { form: 'not', lemma: 'noto / nota', type: 'root', lang: 'latin', coreImage: '标记·注记' },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
    ],
    morphemeGloss:
      'an-(加在…上) + not(标记、注记) + -ate(动词)：在原文旁边加上标记与说明 → 加注释，作注解',
    mnemonic:
      '读诗时你在页边写下“这里的 river 指故乡”——an(加在页上) + not(注记)，这个动作就是 annotate',
    examples: [
      {
        en: 'Students were asked to annotate the map with the routes used by migrating birds.',
        zh: '学生们被要求在地图上标出候鸟使用的迁徙路线。',
      },
    ],
    collocations: ['annotate a text', 'annotate the map', 'annotate with comments'],
    synonyms: ['comment on', 'gloss', 'add notes to'],
    cognates: NOT_COGNATES.filter((s) => s !== 'annotate'),
    irregularities: [
      '前缀说明：an- 在本词是 ad- 在 n 前的同化形式，义为“加在…上”；不要把它读成否定前缀 in-，教学可对照 denote（向下/指定）中的 de-。',
      '对象范围：annotate 可用于文本、地图、图像、代码等，凡是在原有内容旁增加解释性标记都可用。',
    ],
    frequencyRank: 29000,
    difficulty: 3,
  },
  {
    surface: 'denote',
    pos: 'v',
    cefr: 'C1',
    gloss: '表示，意味着；指示',
    decomposition: [
      { form: 'de', lemma: 'dē-', type: 'prefix', lang: 'latin', coreImage: '向下·指定' },
      { form: 'not', lemma: 'noto / nota', type: 'root', lang: 'latin', coreImage: '标记·注记' },
      { form: 'e', lemma: '-e（拼写尾）', type: 'suffix', lang: 'other', coreImage: '动词拼写尾' },
    ],
    morphemeGloss:
      'de-(向下、指定) + not(标记、注记) + -e(动词尾)：用一个记号指定某个对象 → 表示，意味着；在图表或定义中指明 → 指示',
    mnemonic:
      '地图图例里一小段红色线段 de(指向) 一条特定路线——让记号替你指名道姓的动作，就是 denote',
    examples: [
      {
        en: 'In the diagram, the dashed line is used to denote an underground cable.',
        zh: '在图中，虚线用来表示地下电缆。',
      },
    ],
    collocations: ['denote a change', 'the word denotes', 'denote by a symbol'],
    synonyms: ['indicate', 'mean', 'signify'],
    cognates: NOT_COGNATES.filter((s) => s !== 'denote'),
    irregularities: [
      '与 connote 区分：denote 是“直接表示、字面指称”，connote 是“附带暗示、内涵意义”；教学以“记号直接指向对象”作为 denote 的边界。',
      '符号用法：denote 常用于数学、图例、定义语境，主语可以是 word / symbol / line，宾语是被指称的对象。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
];

const NOT_CLOZE: DraftCloze[] = [
  {
    wordId: 'note',
    sentence: 'She left a ______ beside the recipe to remind herself which spice was missing.',
  },
  {
    wordId: 'notable',
    sentence: 'The scientist made a ______ improvement in battery life after changing the electrode.',
  },
  {
    wordId: 'notation',
    sentence: 'The composer explained the ______ before asking the orchestra to read the score.',
  },
  {
    wordId: 'annotate',
    sentence: 'Students were asked to ______ the map with the routes used by migrating birds.',
  },
  {
    wordId: 'denote',
    sentence: 'In the diagram, the dashed line is used to ______ an underground cable.',
  },
];

const NOT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'note',
    translation: '她在食谱旁留了一张便条，提醒自己少了哪种香料。',
    explanation:
      'left a ____ beside the recipe 中空位是单数名词，to remind herself 说明它是用来提醒的短小文字记录；recipe 与 spice 给出厨房场景。not(标记、注记) 直接构成“为提醒而留下的痕迹”，故选 note；notation 是成套记号系统，不能被 a beside the recipe 限定为一张便条，notable 与 annotate 词性不符。',
  },
  {
    wordId: 'notable',
    translation: '更换电极后，这位科学家在电池续航上取得了显著改进。',
    explanation:
      'made a ______ improvement 中空位是前置形容词，修饰 improvement，after changing the electrode 说明变化有明确原因且可被观察；scientist 与 battery life 指技术进展。not(标记、注意) + -able(可被…的) 即“值得被留意的”，故选 notable；note 是名词，notation 是名词系统，annotate 是动词，均不能放在 a 与 improvement 之间。',
  },
  {
    wordId: 'notation',
    translation: '作曲家先解释了记谱法，再请乐团读谱。',
    explanation:
      'explained the ____ before asking the orchestra to read the score 中空位是名词宾语，score 与 orchestra 说明这里讲的是乐谱上的符号规则；explained 提示它是一套可讲解的系统。not(标记) + -ation(系统、行为) 即“把标记组织成可重复使用的形式”，故选 notation；note 只是一条笔记或记号，不能涵盖整套读谱规则，notable 与 annotate 词性不符。',
  },
  {
    wordId: 'annotate',
    translation: '学生们被要求在地图上标出候鸟使用的迁徙路线。',
    explanation:
      'were asked to ____ the map 中空位是不定式动词，宾语是 the map，with the routes used by migrating birds 说明动作是在原有内容上增加路线说明；students 与 map 给出课堂作业场景。an-(加在…上) + not(注记) + -ate(动词) 即“在原文旁加上标记与说明”，故选 annotate；denote 只表示“用记号指称”，不能表达在地图上补画多条路线的动作，note 与 notation 是名词。',
  },
  {
    wordId: 'denote',
    translation: '在图中，虚线用来表示地下电缆。',
    explanation:
      'the dashed line is used to ____ an underground cable 中空位是不定式动词，主语是图中的一种线条，宾语是被指称的对象；In the diagram 与 dashed line 给出图例语境。de-(指定) + not(标记) + -e 即“用记号指定某个对象”，故选 denote；annotate 需要在图上添加解释性内容，而这里只是解释已有线型的含义，note 与 notation 是名词。',
  },
];

const NOT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '为提醒留下记号',
      gloss: 'not：单个标记或一段笔记',
      hook: '食谱旁写着“少放盐”的便利贴',
      words: ['note'],
    },
    {
      sense: '值得被标记',
      gloss: 'not + -able：明显值得留意的',
      hook: '成绩单上被老师画圈的那一栏',
      words: ['notable'],
    },
    {
      sense: '成套的标记法',
      gloss: 'not + -ation：把记号组织成可复用系统',
      hook: '五线谱上照着就能演奏的那套符号',
      words: ['notation'],
    },
    {
      sense: '在原文旁加注',
      gloss: 'an- + not + -ate：添加解释性标记',
      hook: '页边写下“这里的 river 指故乡”',
      words: ['annotate'],
    },
    {
      sense: '用记号指定对象',
      gloss: 'de- + not + -e：表示、指示',
      hook: '图例里用一段线指名一条电缆',
      words: ['denote'],
    },
  ],
  memoryHook:
    'noto「标记·注记」：not 是“做标记”——留下标记是 note，值得标记是 notable，组织标记是 notation，补上标记是 annotate，用标记指名是 denote；这条根不等于“知道”，notice / notion / noble 等 *gnō- 词不在本根 cognates。',
  analogies: [
    'note 与 notation 是标记的两个层级：note 是一次具体的记下，notation 是让许多记号按规则运行的系统；一张便条与整套谱号。',
    'annotate 与 denote 是标记的两个动作：annotate 把新说明加到原文旁边，denote 让已有记号直接指向对象；一个补充，一个指称。',
  ],
};

// ─────────────────────────── lingu（lingua 舌头·语言） ───────────────────────────

const LINGU_COGNATES = ['bilingual', 'multilingual', 'lingual', 'linguine', 'sublingual'] as const;

const LINGU_WORDS: DraftWord[] = [
  {
    surface: 'bilingual',
    pos: 'adj',
    cefr: 'B2',
    gloss: '双语的；会两种语言的',
    decomposition: [
      { form: 'bi', lemma: 'bis / bi-', type: 'prefix', lang: 'latin', coreImage: '二·两' },
      { form: 'lingu', lemma: 'lingua', type: 'root', lang: 'latin', coreImage: '舌头·语言' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'bi-(二、两) + lingu(舌头、语言) + -al(与…有关的)：与两种语言有关的 → 双语的；能使用两种语言的 → 会两种语言的',
    mnemonic:
      '机场广播用两种口音播同一句话，bi(两) 种 lingu(语言) 同时在耳边响——能在这两套系统间切换的人，就是 bilingual',
    examples: [
      {
        en: 'The guide worked in two cities and became bilingual enough to translate the museum tour without notes.',
        zh: '这位导游在两座城市工作，已经能不看笔记把博物馆导览翻译成两种语言。',
      },
    ],
    collocations: ['bilingual education', 'a bilingual dictionary', 'become bilingual'],
    synonyms: ['two-language', 'able to speak two languages', 'dual-language'],
    cognates: LINGU_COGNATES.filter((s) => s !== 'bilingual'),
    irregularities: [
      'root-teaching-required：bilingual 是 lingua 舌头/语言根 B2 入口——bi-(二) + lingu(语言) + -al(与…有关的) 把“双语”还原成“有两条舌头说话”，学生由此先立 lingu = 语言，再进 multilingual(多语) / sublingual(舌下的) 就能沿“舌—语”双义迁移。',
      '搭配对象：bilingual 既可修饰人，也可修饰 education / dictionary / label 等制度或材料；教学以“两种语言并存”为主线。',
    ],
    frequencyRank: 9500,
    difficulty: 1,
  },
  {
    surface: 'multilingual',
    pos: 'adj',
    cefr: 'C1',
    gloss: '多语的；使用多种语言的',
    decomposition: [
      { form: 'multi', lemma: 'multus / multi-', type: 'prefix', lang: 'latin', coreImage: '多·许多' },
      { form: 'lingu', lemma: 'lingua', type: 'root', lang: 'latin', coreImage: '舌头·语言' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'multi-(多) + lingu(舌头、语言) + -al(与…有关的)：与多种语言有关的 → 多语的；能在多种语言之间使用的 → 使用多种语言的',
    mnemonic:
      '国际会议的桌牌排着六种语言，multi(多) 种 lingu(语言) 同时等在同一页纸上——这块区域就是 multilingual',
    examples: [
      {
        en: 'The airport’s multilingual signs helped travelers find the medical centre in four scripts.',
        zh: '机场的多语标识帮助旅客用四种文字找到医疗中心。',
      },
    ],
    collocations: ['a multilingual city', 'multilingual signs', 'multilingual workforce'],
    synonyms: ['many-language', 'polyglot', 'international'],
    cognates: LINGU_COGNATES.filter((s) => s !== 'multilingual'),
    irregularities: [
      '与 bilingual 的数量差：multi- 比 bi- 更宽泛，不规定具体数量；教学可用“二 vs 许多”对比两个前缀。',
      '地理与制度义：multilingual 常形容城市、课堂、网站、 workforce 等存在多语并用的环境，不一定要求每个人都掌握全部语言。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'lingual',
    pos: 'adj',
    cefr: 'C2',
    gloss: '舌的；语言的',
    decomposition: [
      { form: 'lingu', lemma: 'lingua', type: 'root', lang: 'latin', coreImage: '舌头·语言' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'lingu(舌头、语言) + -al(与…有关的)：与舌头有关的 → 舌的；与语言有关的 → 语言的',
    mnemonic:
      '牙医让你把 lingual(舌侧) 的牙齿露出来检查——同一个 lingu 既指那块肌肉，也指它承担的语言功能',
    examples: [
      {
        en: 'The surgeon examined the patient’s lingual muscles before deciding whether to operate.',
        zh: '外科医生检查了患者的舌部肌肉，才决定是否手术。',
      },
    ],
    collocations: ['lingual surface', 'lingual nerve', 'lingual approach'],
    synonyms: ['of the tongue', 'tongue-related', 'linguistic'],
    cognates: LINGU_COGNATES.filter((s) => s !== 'lingual'),
    irregularities: [
      '医学义优先：lingual 在解剖与牙科语境中主要指“舌的”，如 lingual nerve；在语言学语境中可指“语言的”，教学宜先给舌部场景。',
      '与 linguistic 的分工：linguistic 是“语言学的、与语言有关的”常用形容词，lingual 更偏舌体部位或较专门的构词；两者共享 lingu 词根。',
    ],
    frequencyRank: 34000,
    difficulty: 3,
  },
  {
    surface: 'linguine',
    pos: 'n',
    cefr: 'C1',
    gloss: '扁面条（意大利细扁面）',
    decomposition: [
      { form: 'lingu', lemma: 'lingua（意大利语 linguina 小舌头）', type: 'root', lang: 'latin', coreImage: '舌头·语言' },
      { form: 'ine', lemma: '-īna（意大利语指小尾）', type: 'suffix', lang: 'other', coreImage: '指小名词' },
    ],
    morphemeGloss:
      'lingu(舌头) + -ine(指小、类似…)：像小舌头一样的细长扁面条 → 扁面条；词源经意大利语 linguina 进入英语',
    mnemonic:
      '一盘煮好的 linguine 平铺开来，每根都像一条小 lingu(舌头)——用舌头的形状给面条命名，就是这个词',
    examples: [
      {
        en: 'The chef served linguine with clams and a sauce of garlic, oil, and white wine.',
        zh: '厨师端上了配蛤蜊、蒜、油和白葡萄酒酱汁的扁面条。',
      },
    ],
    collocations: ['plate of linguine', 'linguine with clams', 'fresh linguine'],
    synonyms: ['Italian flat noodles', 'long flat pasta', 'ribbon pasta'],
    cognates: LINGU_COGNATES.filter((s) => s !== 'linguine'),
    irregularities: [
      '食物词例：linguine 是意大利语指小形式，字面接近“小舌头”，因面条形似而得名；例句取真实菜式，不把 -ine 当英语普通形容词尾。',
      '与语言义的边界：linguine 只是借 lingua 的“舌头”形似来命名，不表示它与 linguistic / bilingual 有语义关联；同根拆解是词源层面的，不是使用层面的。',
    ],
    frequencyRank: 30000,
    difficulty: 2,
  },
  {
    surface: 'sublingual',
    pos: 'adj',
    cefr: 'C2',
    gloss: '舌下的',
    decomposition: [
      { form: 'sub', lemma: 'sub-', type: 'prefix', lang: 'latin', coreImage: '在…下面' },
      { form: 'lingu', lemma: 'lingua', type: 'root', lang: 'latin', coreImage: '舌头·语言' },
      { form: 'al', lemma: '-ālis', type: 'suffix', lang: 'latin', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'sub-(在…下面) + lingu(舌头) + -al(与…有关的)：位于舌头下面的 → 舌下的；药物可在此处溶解吸收的 → 舌下含服的',
    mnemonic:
      '药盒上画着药片贴在舌根下方，sub(下面) + lingu(舌头) 这个位置说明它会快速入口——舌下的，就是 sublingual',
    examples: [
      {
        en: 'The doctor prescribed a sublingual tablet that dissolves beneath the tongue.',
        zh: '医生开了一种在舌下溶解的舌下片。',
      },
    ],
    collocations: ['sublingual tablet', 'sublingual administration', 'sublingual gland'],
    synonyms: ['under-the-tongue', 'beneath the tongue', 'subglossal'],
    cognates: LINGU_COGNATES.filter((s) => s !== 'sublingual'),
    irregularities: [
      '解剖与给药义：sublingual 常见于舌下腺、舌下神经以及舌下含服药物；sub-(下面) + lingu(舌头) 直接给出位置线索。',
      '与 oral 的分工：oral 泛指口腔内或口头的，sublingual 特指舌头下方；教学用“口腔整体 vs 舌下一点”划清范围。',
    ],
    frequencyRank: 38000,
    difficulty: 3,
  },
];

const LINGU_CLOZE: DraftCloze[] = [
  {
    wordId: 'bilingual',
    sentence: 'The guide worked in two cities and became ______ enough to translate the museum tour without notes.',
  },
  {
    wordId: 'multilingual',
    sentence: 'The airport’s ______ signs helped travelers find the medical centre in four scripts.',
  },
  {
    wordId: 'lingual',
    sentence: 'The surgeon examined the patient’s ______ muscles before deciding whether to operate.',
  },
  {
    wordId: 'linguine',
    sentence: 'The chef served ______ with clams and a sauce of garlic, oil, and white wine.',
  },
  {
    wordId: 'sublingual',
    sentence: 'The doctor prescribed a ______ tablet that dissolves beneath the tongue.',
  },
];

const LINGU_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'bilingual',
    translation: '这位导游在两座城市工作，已经能不看笔记把博物馆导览翻译成两种语言。',
    explanation:
      'became ______ enough to translate the museum tour 中空位是形容词作系表结构，enough to 说明它描述的是完成翻译所需的能力；worked in two cities 与 without notes 给出两种语言反复使用的场景。bi-(二) + lingu(语言) + -al(与…有关的) 即“会两种语言的”，故选 bilingual；multilingual 通常指三种或更多，与句中 two cities 的数量线索不完全贴合，lingual 是舌的/语言的，不能表达“会两种语言”，linguine 是名词。',
  },
  {
    wordId: 'multilingual',
    translation: '机场的多语标识帮助旅客用四种文字找到医疗中心。',
    explanation:
      'The airport’s ______ signs 中空位是前置形容词，修饰 signs，in four scripts 直接给出四种文字的数量线索；airport 与 travelers 说明标识要服务不同语言群体。multi-(多) + lingu(语言) + -al(与…有关的) 即“使用多种语言的”，故选 multilingual；bilingual 只涉及两种，与 four scripts 冲突，lingual 不能修饰 signs 的语种数量，linguine 是名词。',
  },
  {
    wordId: 'lingual',
    translation: '外科医生检查了患者的舌部肌肉，才决定是否手术。',
    explanation:
      'the patient’s ______ muscles 中空位是前置形容词，修饰 muscles，before deciding whether to operate 说明检查对象与手术部位相关；surgeon 与 patient 锁定医疗场景。lingu(舌头) + -al(与…有关的) 即“舌的”，故选 lingual；multilingual 与 bilingual 描述语言能力，不能修饰 anatomical muscles，sublingual 特指舌下位置，而句中说的是舌部整体肌肉。',
  },
  {
    wordId: 'linguine',
    translation: '厨师端上了配蛤蜊、蒜、油和白葡萄酒酱汁的扁面条。',
    explanation:
      'served ______ with clams 中空位是名词宾语，with clams 与 garlic, oil, and white wine 说明它是一道意式面食的主体；chef 与 sauce 给出餐厅烹饪场景。lingu(舌头) + -ine(指小、类似…) 即“像小舌头一样的细长扁面条”，故选 linguine；bilingual / multilingual / lingual / sublingual 都是形容词，不能作 served 的宾语中心词。',
  },
  {
    wordId: 'sublingual',
    translation: '医生开了一种在舌下溶解的舌下片。',
    explanation:
      'a ______ tablet that dissolves beneath the tongue 中空位是前置形容词，定语从句直接给出“在舌下溶解”的位置线索；doctor 与 prescribed 说明这是给药方式。sub-(在…下面) + lingu(舌头) + -al(与…有关的) 即“舌下的”，故选 sublingual；lingual 只说与舌有关，未指明舌下位置，bilingual 与 multilingual 是语言能力形容词，不能修饰 tablet。',
  },
];

const LINGU_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '两种语言并用',
      gloss: 'bi- + lingu + -al：双语的人或材料',
      hook: '机场广播用两种口音播同一句话',
      words: ['bilingual'],
    },
    {
      sense: '多种语言并存',
      gloss: 'multi- + lingu + -al：多语环境',
      hook: '国际会议桌牌排着六种语言',
      words: ['multilingual'],
    },
    {
      sense: '与舌体有关',
      gloss: 'lingu + -al：舌的，也可指语言的',
      hook: '牙医让你露出舌侧的牙齿',
      words: ['lingual'],
    },
    {
      sense: '像小舌头的面条',
      gloss: 'lingu + -ine：意大利语 linguina 的指小形式',
      hook: '平铺开来的一根根细长扁面',
      words: ['linguine'],
    },
    {
      sense: '舌头下面的',
      gloss: 'sub- + lingu + -al：舌下位置或给药方式',
      hook: '药片贴在舌根下方快速入口',
      words: ['sublingual'],
    },
  ],
  memoryHook:
    'lingua「舌头·语言」：lingu 同时握住“舌”与“语”——两条舌头是 bilingual，许多舌头是 multilingual，舌体本身是 lingual，像小舌头的面是 linguine，舌下位置是 sublingual；身体部位与语言能力从同一个词根分岔。',
  analogies: [
    'bilingual 与 multilingual 是 lingu 的数量阶梯：bi-(二) 把语言数定为两种，multi-(多) 则放宽为三种以上；一个精确，一个开放。',
    'lingual 与 sublingual 是舌的范围：lingual 指舌体或舌侧整体，sublingual 把位置收紧到舌下；一个说部位，一个说方位。',
  ],
};

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'liter',
    words: LITER_WORDS,
    cloze: LITER_CLOZE,
    clozeNotes: LITER_CLOZE_NOTES,
    rootMemory: LITER_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: 'liter 根台账 5 词全部为 harvest；词频与难度为起草期估计，词源引文待证据层核验。',
    },
  },
  {
    rootId: 'son',
    words: SON_WORDS,
    cloze: SON_CLOZE,
    clozeNotes: SON_CLOZE_NOTES,
    rootMemory: SON_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: 'son 根台账 5 词全部为 harvest；词频与难度为起草期估计，词源引文待证据层核验。',
    },
  },
  {
    rootId: 'nunci',
    words: NUNCI_WORDS,
    cloze: NUNCI_CLOZE,
    clozeNotes: NUNCI_CLOZE_NOTES,
    rootMemory: NUNCI_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: 'nunci 根台账为 4 harvest + announce fallback；词频与难度为起草期估计，词源引文待证据层核验。',
    },
  },
  {
    rootId: 'not',
    words: NOT_WORDS,
    cloze: NOT_CLOZE,
    clozeNotes: NOT_CLOZE_NOTES,
    rootMemory: NOT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: 'not 根台账为 note fallback + 4 harvest；严格取 noto「标记·注记」义，不与 noc-know 词互列 cognates。',
    },
  },
  {
    rootId: 'lingu',
    words: LINGU_WORDS,
    cloze: LINGU_CLOZE,
    clozeNotes: LINGU_CLOZE_NOTES,
    rootMemory: LINGU_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: 'lingu 根台账 5 词全部为 harvest；词频与难度为起草期估计，词源引文待证据层核验。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-25',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-04',
  note: 'wave-4 group-25：liter / son / nunci / not / lingu 五根；not 与 noc-know 严格分源。',
};
