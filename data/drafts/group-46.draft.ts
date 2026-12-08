import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-8 组草稿 group-46：
 * soci（socius / socio 同伴·结社）· corn（cornū 牛角·号角）·
 * stich（στείχω / στίχος 行列·诗行）· ser-sow（sero / satus 播种·植栽）·
 * ser（sero / sertus 连缀·串接）。
 *
 * 台账行段：data/candidates/selected.ts 1664–1697；surface / pos / cefr 逐字抄录。
 * 本文件只含语义层；发音、词源引文、签署状态与来源由后续证据层和签署步骤补齐。
 * difficulty 只用 1–3；draftedAt / draftedBy 为字面常量。
 *
 * 红线自查：
 * - ser-sow 与 ser 严格分家：ser-sow 只取纯拉丁 sēmin- 播种链
 *   seminate / disseminate / inseminate / seminary / seminal；ser 只取连缀五词
 *   series / desert / assert / insert / dissertation。两族互不列 cognates，
 *   lemma 互不串。roots.sample 注二者「或为同动词异义项，待 B 核验」。
 * - desert 台账 pos=n，本卡照抄为名词；de+serere「放弃连缀」只作词源讲解，
 *   不把本卡写成动词。
 * - stich 五词全为 C2 文学/植物学术语；例句均落在本义，语域说明写入
 *   irregularities。
 * - 本组含大写词 Capricorn：surface 照抄大写；cloze / clozeNotes.wordId
 *   一律小写 capricorn。
 * - 本波 25 词均为台账新根，cognates 只取本根 5 词中其余 4 词，不跨根、
 *   不跨同形异义族；ser-sow 与 ser 不互列。
 */

// ─────────────────────────── soci（socius / socio 同伴·结社） ───────────────────────────

const SOCI_COGNATES = ['society', 'social', 'associate', 'sociable', 'dissociate'] as const;

const SOCI_WORDS: DraftWord[] = [
  {
    surface: 'society',
    pos: 'n',
    cefr: 'B1',
    gloss: '社会；社团，协会',
    decomposition: [
      {
        form: 'societ',
        lemma: 'socius / socio',
        type: 'root',
        lang: 'latin',
        coreImage: '同伴·结社',
      },
      { form: 'y', lemma: '-etās（群体、抽象状态的名词尾）', type: 'suffix', lang: 'latin', coreImage: '同伴结成的群体' },
    ],
    morphemeGloss:
      'societ-(socius「同伴、盟友」的名词词干) + -y(-etās「群体、状态」名词尾)：同伴与盟友组成的共同体 → 社会；有共同章程的共同体 → 社团、协会',
    mnemonic:
      '小区业主在公告栏前开会，决定共同请保安、修花园——一群本来不相干的邻居结成共同体，这个共同体就是 society',
    examples: [
      {
        en: 'Modern society depends on trust between strangers who share the same public institutions.',
        zh: '现代社会依赖于陌生人之间对共同公共制度的信任。',
      },
    ],
    collocations: ['modern society', 'civil society', 'a member of society'],
    synonyms: ['community', 'nation', 'association'],
    antonyms: ['isolation', 'individual solitude'],
    cognates: SOCI_COGNATES.filter((s) => s !== 'society'),
    irregularities: [
      'root-teaching-required：society 是 socius「同伴·结社」根 B1 名词入口——societ-(同伴共同体) + -y(群体名词尾) 把“社会”还原成“同伴结成的共同体”，学生由此抓住 soci- = 同伴、结社，再进 social(同伴关系的) / associate(结伴) / sociable(宜结伴的) / dissociate(拆开结伴) 就有共同抓手。',
      '词源引文：cache 原文明写 society 借自古法语 societé，来自拉丁 societas「fellowship, association, alliance, union, community」，再来自 socius「associated, allied; partner, companion, ally」。',
      '术语边界：society 既可指宏观的“社会”（modern society），也可指有组织的“社团、协会”（a student society）；两义都落在 soci-「同伴结社」上，教学时用“共同体规模”区分，不另立词根。',
      '词频注记：frequencyRank 1200 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 1200,
    difficulty: 1,
  },
  {
    surface: 'social',
    pos: 'adj',
    cefr: 'B1',
    gloss: '社会的；社交的',
    decomposition: [
      {
        form: 'social',
        lemma: 'socius / socio',
        type: 'root',
        lang: 'latin',
        coreImage: '同伴·结社',
      },
    ],
    morphemeGloss:
      'social-(拉丁 sociālis「of or belonging to a companion or companionship or association」)：与同伴、结社、群体关系有关的 → 社会的；与人交往有关的 → 社交的',
    mnemonic:
      '新同学不会聊天，只会低头刷手机；老师提醒他：午饭时问问别人的周末安排，先把“同伴关系”接上——这就是 social 场景',
    examples: [
      {
        en: 'Learning to listen well is one of the most useful social skills in a new workplace.',
        zh: '学会好好倾听是新工作环境中最有用的社交技能之一。',
      },
    ],
    collocations: ['social skills', 'social life', 'social media'],
    synonyms: ['relational', 'communal', 'interpersonal'],
    antonyms: ['antisocial', 'unsociable'],
    cognates: SOCI_COGNATES.filter((s) => s !== 'social'),
    irregularities: [
      'root-teaching-required：social 是 socius「同伴·结社」根 B1 形容词入口——social- 直接来自拉丁 sociālis「与同伴、结社有关的」，把“社交的、社会的”还原成“与同伴关系有关的”，学生由此抓住 soci- = 同伴关系，再进 society(共同体) / associate(结伴) / sociable(宜结伴的) / dissociate(拆开结伴) 就有共同抓手。',
      '词源引文：cache 原文明写 social 借自古法语 social，来自拉丁 sociālis「of or belonging to a companion or companionship or association, social」，再来自 socius，并注明与 sequor「follow」有关。',
      '术语边界：social 既可修饰制度、结构（social policy），也可修饰个人能力、生活（social skills / social life）；不要与 sociable（人本身“好交际的”）混用。',
      '词频注记：frequencyRank 800 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 800,
    difficulty: 1,
  },
  {
    surface: 'associate',
    pos: 'v',
    cefr: 'B2',
    gloss: '联系，联想；结交，合作',
    decomposition: [
      { form: 'ad', lemma: 'ad-（向、与）', type: 'prefix', lang: 'latin', coreImage: '把某人或某物接到一起' },
      {
        form: 'soci',
        lemma: 'socius / socio',
        type: 'root',
        lang: 'latin',
        coreImage: '同伴·结社',
      },
      { form: 'ate', lemma: '-āre（第一变位动词尾）', type: 'suffix', lang: 'latin', coreImage: '执行结伴或联结的动作' },
    ],
    morphemeGloss:
      'ad-(向、与) + soci-(socius 同伴、结社) + -ate(-āre 动词尾)：使某人与同伴接上、使某物与另一物接上 → 联系、联想；与人结伴 → 结交、合作',
    mnemonic:
      '侦探闻到旧书的气味，立刻把它和童年书店联系起来；调查员再把这条线索与案发现场接上——把两个点“接到一起”就是 associate',
    examples: [
      {
        en: 'Readers often associate the smell of rain with childhood afternoons spent outdoors.',
        zh: '读者常常把雨的气味与童年在户外度过的午后联系起来。',
      },
    ],
    collocations: ['associate A with B', 'business associate', 'closely associated'],
    synonyms: ['connect', 'link', 'relate', 'partner'],
    antonyms: ['dissociate', 'separate'],
    cognates: SOCI_COGNATES.filter((s) => s !== 'associate'),
    irregularities: [
      'root-teaching-required：associate 是 socius「同伴·结社」根 B2 动词入口——ad-(与) + soci-(结伴) + -ate(动词尾) 把“联系、结交”还原成“把人或物接到一起”，学生由此抓住 soci- = 结伴、联结，再进 society(共同体) / social(社交的) / sociable(好交际的) / dissociate(拆开) 就有共同抓手。',
      '词源引文：cache 原文明写 associate 来自拉丁 associātus，即 associō 的完成被动分词，associō 由 ad- + sociō 构成，sociō 来自 socius「shared, common, kindred」。',
      '术语边界：本卡台账 pos=v，故讲解以动词 associate A with B「把 A 与 B 联系起来」为主；associate 也可作名词“同事、伙伴”，但本组台账只收动词义，needs-review：词性边界留人工审核。',
      '词频注记：frequencyRank 1800 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 1800,
    difficulty: 2,
  },
  {
    surface: 'sociable',
    pos: 'adj',
    cefr: 'B2',
    gloss: '好交际的，合群的',
    decomposition: [
      {
        form: 'sociab',
        lemma: 'socius / socio',
        type: 'root',
        lang: 'latin',
        coreImage: '同伴·结社',
      },
      { form: 'le', lemma: '-ilis（能够、易于…的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '容易与人结成同伴的' },
    ],
    morphemeGloss:
      'sociab-(socius 同伴、结社的词干) + -le(-ābilis「能够、易于…的」)：容易与人结成同伴、乐于与人相处的 → 好交际的、合群的',
    mnemonic:
      '聚会上总有人主动给新客人递饮料、介绍共同爱好，把原本陌生的几桌人连成一桌——这种自带“结社能力”的人就是 sociable',
    examples: [
      {
        en: 'The new neighbor is sociable enough to organize a street barbecue within her first month.',
        zh: '新邻居很合群，搬来第一个月就组织了一场街头烧烤。',
      },
    ],
    collocations: ['a sociable person', 'sociable personality', 'sociable and welcoming'],
    synonyms: ['outgoing', 'friendly', 'companionable'],
    antonyms: ['unsociable', 'reserved', 'withdrawn'],
    cognates: SOCI_COGNATES.filter((s) => s !== 'sociable'),
    irregularities: [
      'root-teaching-required：sociable 是 socius「同伴·结社」根 B2 形容词入口——sociab-(易结伴) + -le(能够、易于) 把“好交际的”还原成“容易与人结成同伴”，学生由此抓住 soci- = 同伴能力，再进 society(共同体) / social(社交的) / associate(结伴) / dissociate(拆开) 就有共同抓手。',
      '词源引文：cache 原文明写 sociable 借自古法语 sociable，来自拉丁 sociābilis；cache 未展开拉丁词条释义，本卡只按 socius 同伴义与 -ābilis 易于义作形态串讲。',
      '术语边界：sociable 描述人的性格倾向“好交际的”，social 描述关系、制度、技能“社会的、社交的”；一个人可以 social skills 很好但性格 reserved，不宜把两词当同义词。',
      '词频注记：frequencyRank 12000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'dissociate',
    pos: 'v',
    cefr: 'C1',
    gloss: '分离，拆开；使脱离关系',
    decomposition: [
      { form: 'dis', lemma: 'dis-（分开、解除）', type: 'prefix', lang: 'latin', coreImage: '把接好的关系拆开' },
      {
        form: 'soci',
        lemma: 'socius / socio',
        type: 'root',
        lang: 'latin',
        coreImage: '同伴·结社',
      },
      { form: 'ate', lemma: '-āre（第一变位动词尾）', type: 'suffix', lang: 'latin', coreImage: '执行拆开结伴的动作' },
    ],
    morphemeGloss:
      'dis-(分开、解除) + soci-(socius 同伴、结社) + -ate(动词尾)：把已经联结的关系拆开 → 分离、拆开；把某人或某观点从关系网中摘出 → 使脱离关系',
    mnemonic:
      '研究员把“相关”与“因果”两个词写在卡片两端，再用力把它们撕开：相关不等于因果，先 dissociate 这两个概念，结论才可靠',
    examples: [
      {
        en: 'The article tried to dissociate rising rents from the city’s overall population growth.',
        zh: '这篇文章试图把租金上涨与该市整体人口增长区分开来。',
      },
    ],
    collocations: ['dissociate A from B', 'dissociate oneself from', 'mentally dissociate'],
    synonyms: ['separate', 'detach', 'disconnect', 'disentangle'],
    antonyms: ['associate', 'connect', 'link'],
    cognates: SOCI_COGNATES.filter((s) => s !== 'dissociate'),
    irregularities: [
      'root-teaching-required：dissociate 是 socius「同伴·结社」根 C1 动词入口——dis-(分开) + soci-(结伴) + -ate(动词尾) 把“分离、脱离关系”还原成“把已经接上的关系拆开”，学生由此抓住 soci- 的反向操作，再进 society / social / associate / sociable 就能看到“结社—拆社”的完整动作。',
      '词源引文：cache 原文明写 dissociate 来自拉丁 dissociō 加英语动词尾 -ate，dissociō 由 dis-「apart」 + sociō「join」构成，socius 注为 related, leagued。',
      '术语边界：dissociate 比 separate 更强调“从概念、身份或关系网中摘出”；也可用于心理学语境“解离”，但本卡先教认知与关系分离的通用义。',
      '词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 9000,
    difficulty: 3,
  },
];

const SOCI_CLOZE: DraftCloze[] = [
  {
    wordId: 'society',
    sentence: 'The residents formed a voluntary ______ to preserve the old library and organize neighborhood events.',
  },
  {
    wordId: 'social',
    sentence: 'The new employee was friendly but needed to improve her ______ skills during team meetings.',
  },
  {
    wordId: 'associate',
    sentence: 'She helped ______ the charity with the university’s environmental club.',
  },
  {
    wordId: 'sociable',
    sentence: 'Our host was so ______ that she introduced every guest to someone with a shared interest.',
  },
  {
    wordId: 'dissociate',
    sentence: 'The study tried to ______ memory accuracy from a witness’s confidence in the courtroom.',
  },
];

const SOCI_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'society',
    translation: '居民们成立了一个志愿社团来保护旧图书馆并组织社区活动。',
    explanation:
      'formed a voluntary ______ 与 to preserve … and organize … 要求填入一个有章程、能开展公共活动的组织名称；societ-(同伴共同体) + -y(群体名词尾) 即“社团、协会”，故选 society；social 是形容词、不能作 a voluntary 后的中心语，associate / sociable 是动词或形容词，dissociate 是“拆开关系”的动词，均不能被 formed a … to 选中。',
  },
  {
    wordId: 'social',
    translation: '新员工很友好，但需要在团队会议中提高自己的社交技能。',
    explanation:
      'improve her ______ skills 要求填入修饰 skills 的形容词，team meetings 给出“与人交往”的场景；social skills 是固定搭配，social-(与同伴关系有关的) 即“社交的”，故选 social；society 是名词、sociable 虽是形容词但通常描述人“好交际的”，associate / dissociate 是动词，词性或语义均不匹配。',
  },
  {
    wordId: 'associate',
    translation: '她帮助把这个慈善机构与大学的环保社团联系起来。',
    explanation:
      'helped ______ the charity with the environmental club 要求填入能带 A with B 的动词，语境是把两个组织接上；ad-(与) + soci-(结伴、联结) + -ate(动词尾) 即“联系、结交”，故选 associate；society / social / sociable 不能作此动词，dissociate 虽可带 from、但语义是“拆开”，与 with 的联结方向相反。',
  },
  {
    wordId: 'sociable',
    translation: '我们的主人十分好交际，她把每一位客人都介绍给有共同兴趣的人。',
    explanation:
      'Our host was so ______ 中空位位于系动词后作表语，描述主人的性格；sociab-(易结伴) + -le(易于…) 即“好交际的、合群的”，故选 sociable；social 虽可作表语但更常修饰技能、生活或制度，society 是名词，associate / dissociate 是动词，词性与语义都不合。',
  },
  {
    wordId: 'dissociate',
    translation: '这项研究试图在法庭语境中把记忆准确性与证人的自信程度区分开来。',
    explanation:
      'tried to ______ memory accuracy from a witness’s confidence 要求填入可接 A from B 的动词，语义是把两个变量拆开；dis-(分开) + soci-(联结) + -ate(动词尾) 即“分离、使脱离关系”，故选 dissociate；associate 接 with 表联结、方向相反，society / social / sociable 是名词或形容词，不能作 to 后的动词。',
  },
];

const SOCI_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '同伴结成共同体',
      gloss: 'socius 同伴、盟友 → societ- 社会、社团',
      hook: '邻居开会共同请保安、修花园，把陌生人结成共同体',
      words: ['society'],
    },
    {
      sense: '同伴关系的属性',
      gloss: 'social 社会的、社交的；sociable 好交际的',
      hook: '午餐时主动问别人周末安排，练习社交技能',
      words: ['social', 'sociable'],
    },
    {
      sense: '把关系接上或拆开',
      gloss: 'associate 联系、结交；dissociate 分离、脱离',
      hook: '侦探把气味与童年联系起来，研究员再把相关与因果拆开',
      words: ['associate', 'dissociate'],
    },
  ],
  memoryHook:
    'socius「同伴·结社」：同伴结成共同体是 society，关系属性是 social，人本身好交际是 sociable，把两点接上是 associate，把关系拆开是 dissociate——五词围绕“同伴如何聚散”展开。',
  analogies: [
    'associate 与 dissociate 是 soci- 的正反动作：前者 ad-「与」把人或概念接上，后者 dis-「分开」把关系拆开。',
    'social 与 sociable 都是形容词，但 social 修饰关系、制度、技能，sociable 描述人的性格倾向。',
    'society 既可指宏观社会，也可指具体社团；教学按共同体规模区分，不另立词根。',
    'soci- 与已落盘的 socialize / sociality 若后续入库，应保持 socius 同伴义，不与希腊 poli- 城邦义混讲。',
  ],
};

// ─────────────────────────── corn（cornū 牛角·号角） ───────────────────────────

const CORN_COGNATES = ['corner', 'unicorn', 'cornea', 'cornucopia', 'Capricorn'] as const;

const CORN_WORDS: DraftWord[] = [
  {
    surface: 'corner',
    pos: 'n',
    cefr: 'A2',
    gloss: '角落；街角，拐角',
    decomposition: [
      {
        form: 'corn',
        lemma: 'cornū',
        type: 'root',
        lang: 'latin',
        coreImage: '牛角·号角',
      },
      { form: 'er', lemma: '-er（指小或结果的名词尾）', type: 'suffix', lang: 'french', coreImage: '像角一样凸出的转角处' },
    ],
    morphemeGloss:
      'corn-(cornū「角、凸出的尖端」) + -er(名词尾)：像角一样凸出的地点 → 角落；街道相交形成的转角 → 街角、拐角',
    mnemonic:
      '站在十字路口等红灯，两条街道像两根角一样从你两侧伸出，那个凸出的交点就是 corner',
    examples: [
      {
        en: 'Please wait for me at the street corner beside the bakery, not in front of the bank.',
        zh: '请在面包店旁的街角等我，不要在银行门前。',
      },
    ],
    collocations: ['street corner', 'in the corner', 'around the corner'],
    synonyms: ['angle', 'nook', 'intersection'],
    antonyms: ['center', 'middle'],
    cognates: CORN_COGNATES.filter((s) => s !== 'corner'),
    irregularities: [
      'root-teaching-required：corner 是 cornū「牛角·号角」根 A2 名词入口——corn-(角、凸出尖端) + -er(名词尾) 把“角落、街角”还原成“像角一样凸出的地点”，学生由此抓住 corn- = 角，再进 unicorn(独角) / cornea(角膜) / cornucopia(丰饶之角) / Capricorn(羊角) 就有共同抓手。',
      '词源引文：cache 原文明写 corner 经中古英语、诺曼法语 cornere 来自古法语 corne「corner, angle」，字面义为 “a horn, projecting point”，再来自拉丁 cornū「projecting point, end, horn」。',
      '术语边界：corner 的“角落”是 cornū 凸出尖端义的地点延伸，不是谷物 corn；教学时明确本根为拉丁角义，避免与玉米词形混淆。',
      '词频注记：frequencyRank 1000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 1000,
    difficulty: 1,
  },
  {
    surface: 'unicorn',
    pos: 'n',
    cefr: 'B1',
    gloss: '独角兽',
    decomposition: [
      { form: 'uni', lemma: 'ūnus（一）', type: 'prefix', lang: 'latin', coreImage: '只有一根' },
      {
        form: 'corn',
        lemma: 'cornū',
        type: 'root',
        lang: 'latin',
        coreImage: '牛角·号角',
      },
    ],
    morphemeGloss:
      'uni-(ūnus 一) + corn-(cornū horn 角)：只有一根角的生物 → 独角兽',
    mnemonic:
      '童话里的白色骏马额前只长一根螺旋角，像一根孤独的号角立在额头——“一只角”的动物就是 unicorn',
    examples: [
      {
        en: 'In the children’s play, a child wearing a paper horn proudly played the unicorn.',
        zh: '在儿童剧中，一个戴着纸制独角的孩子自豪地扮演独角兽。',
      },
    ],
    collocations: ['a white unicorn', 'unicorn horn', 'the legend of the unicorn'],
    synonyms: ['mythical horned horse', 'alicorn beast'],
    antonyms: ['ordinary horse', 'multi-horned beast'],
    cognates: CORN_COGNATES.filter((s) => s !== 'unicorn'),
    irregularities: [
      'root-teaching-required：unicorn 是 cornū「牛角·号角」根 B1 名词入口——uni-(一) + corn-(角) 把“独角兽”还原成“只有一根角的生物”，学生由此抓住 corn- = 角，再进 corner(凸出转角) / cornea(角膜) / cornucopia(丰饶之角) / Capricorn(羊角) 就有共同抓手。',
      '词源引文：cache 原文明写 unicorn 来自中古英语 unicorne，再来自古法语 unicorne 与拉丁 ūnicornis，由 ūnus「one」 + cornū「horn」构成。',
      '术语边界：unicorn 字面义是“一角兽”，神话形象常被画成马形；现代商业语境 “unicorn company” 是估值超十亿美元的初创公司，属于比喻延伸，本卡先教本义。',
      '词频注记：frequencyRank 6000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 6000,
    difficulty: 2,
  },
  {
    surface: 'cornea',
    pos: 'n',
    cefr: 'C1',
    gloss: '角膜',
    decomposition: [
      {
        form: 'corn',
        lemma: 'cornū',
        type: 'root',
        lang: 'latin',
        coreImage: '牛角·号角',
      },
      { form: 'ea', lemma: '-ea（解剖组织的名词尾）', type: 'suffix', lang: 'latin', coreImage: '角质的透明组织' },
    ],
    morphemeGloss:
      'corn-(cornū「角」，引出角质) + -ea(组织名词尾)：眼球前方那层角质般坚韧、透明的组织 → 角膜',
    mnemonic:
      '眼科医生把眼睛比作相机：镜头最前面那片透明保护罩就是 cornea，像一层磨得很薄的角质镜片',
    examples: [
      {
        en: 'The surgeon replaced the patient’s damaged cornea with tissue from a donor eye.',
        zh: '外科医生用捐献眼球的组织为患者移植了受损的角膜。',
      },
    ],
    collocations: ['corneal transplant', 'damaged cornea', 'cornea and lens'],
    synonyms: ['corneal tissue', 'transparent eye covering'],
    antonyms: ['retina', 'lens'],
    cognates: CORN_COGNATES.filter((s) => s !== 'cornea'),
    irregularities: [
      'root-teaching-required：cornea 是 cornū「牛角·号角」根 C1 解剖名词入口——corn-(角质) + -ea(组织名词尾) 把“角膜”还原成“角质般的透明组织”，学生由此抓住 corn- 的角质延伸，再进 corner / unicorn / cornucopia / Capricorn 就能看到“角”从形状到材质的扩展。',
      '词源引文：cache 原文明写 cornea 来自拉丁 cornea tela「horny tissue」，由 cornū「horn」构成。',
      '术语边界：cornea 是眼球前部透明的角膜，不是整个眼球，也不是 retina（视网膜）；与 corner 拼写相近但一个指地点、一个指组织。',
      '词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 16000,
    difficulty: 3,
  },
  {
    surface: 'cornucopia',
    pos: 'n',
    cefr: 'C2',
    gloss: '丰饶之角；富足的象征',
    decomposition: [
      {
        form: 'corn',
        lemma: 'cornū',
        type: 'root',
        lang: 'latin',
        coreImage: '牛角·号角',
      },
      { form: 'ucopia', lemma: 'copia（充足、丰饶）', type: 'suffix', lang: 'latin', coreImage: '角中不断涌出的丰饶' },
    ],
    morphemeGloss:
      'corn-(cornū「角」) + -ucopia(copia「充足、丰饶」)：装着无限食物与财富的角 → 丰饶之角；比喻资源极大丰富',
    mnemonic:
      '丰收庆典上，柳条编的大角不断倒出苹果、麦穗和葡萄，怎么倒都倒不完——那只永远装不满的角就是 cornucopia',
    examples: [
      {
        en: 'The harvest table became a cornucopia of bread, fruit, cheese, and wildflowers.',
        zh: '丰收餐桌上摆满了面包、水果、奶酪和野花，宛如丰饶之角。',
      },
    ],
    collocations: ['a cornucopia of', 'harvest cornucopia', 'symbol of abundance'],
    synonyms: ['abundance', 'plenty', 'profusion'],
    antonyms: ['scarcity', 'dearth'],
    cognates: CORN_COGNATES.filter((s) => s !== 'cornucopia'),
    irregularities: [
      'root-teaching-required：cornucopia 是 cornū「牛角·号角」根 C2 名词入口——corn-(角) + copia(丰饶) 把“丰饶之角”还原成“装满富足的角”，学生由此抓住 corn- 的丰饶意象，再进 corner / unicorn / cornea / Capricorn 就能看到同一根从形状、材质到象征的多层延伸。',
      '词源引文：cache 词源字段仅写 borrowed from Latin cornūcōpia；本卡按词内 cornū「角」 + copia「丰饶」作形态拆解，needs-review：拉丁词条细节待证据层补全。',
      '术语边界：cornucopia 既是具体图像“丰饶之角”，也是抽象比喻“极丰富的一批事物”；a cornucopia of 后接可数或不可数名词，强调数量与种类之多。',
      '词频注记：frequencyRank 40000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 40000,
    difficulty: 3,
  },
  {
    surface: 'Capricorn',
    pos: 'n',
    cefr: 'C2',
    gloss: '摩羯座；摩羯宫',
    decomposition: [
      { form: 'capri', lemma: 'caper / capr-（山羊）', type: 'prefix', lang: 'latin', coreImage: '山羊的角' },
      {
        form: 'corn',
        lemma: 'cornū',
        type: 'root',
        lang: 'latin',
        coreImage: '牛角·号角',
      },
    ],
    morphemeGloss:
      'capri-(caper 山羊) + corn-(cornū horn 角)：长着山羊角的星象形象 → 摩羯座、摩羯宫',
    mnemonic:
      '冬夜的星空里，山羊角从海平线探出头来；占星图把那对角标成一个符号，出生于一月下旬的人说自己属于这个符号——Capricorn',
    examples: [
      {
        en: 'My sister, born in late January, proudly says her star sign is Capricorn.',
        zh: '我姐姐生于一月下旬，她自豪地说自己的星座是摩羯座。',
      },
    ],
    collocations: ['the sign of Capricorn', 'born under Capricorn', 'Capricorn season'],
    synonyms: ['Goat sign', 'tenth zodiac sign'],
    cognates: CORN_COGNATES.filter((s) => s !== 'Capricorn'),
    irregularities: [
      'root-teaching-required：Capricorn 是 cornū「牛角·号角」根 C2 星象名词入口——capri-(山羊) + corn-(角) 把“摩羯座”还原成“山羊角的星象形象”，学生由此抓住 corn- 的角义，再进 corner / unicorn / cornea / cornucopia 就能看到“角”从地点、动物、组织到象征的扩展。',
      '词源引文：cache 原文明写 Capricorn 来自拉丁 Capricornus，并给出表面分析 capri-「山羊」 + corn「角」。',
      '术语边界：Capricorn 首字母大写是专名与星座名的书写要求；本卡 surface 照抄台账大写，cloze 与 clozeNotes.wordId 统一写小写 capricorn。与 capricornus 的小写生物学用法分开，needs-review：大小写语域留人工审核。',
      '词频注记：frequencyRank 30000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
];

const CORN_CLOZE: DraftCloze[] = [
  {
    wordId: 'corner',
    sentence: 'After the accident, the bus stopped at the street ______ and blocked traffic.',
  },
  {
    wordId: 'unicorn',
    sentence: 'In the children’s play, a child wearing a paper horn played the mythical ______.',
  },
  {
    wordId: 'cornea',
    sentence: 'The eye doctor explained that a small cut had damaged the ______ covering the front of the eyeball.',
  },
  {
    wordId: 'cornucopia',
    sentence: 'At the harvest festival, the table’s ______ spilled over with fruit, bread, and flowers.',
  },
  {
    wordId: 'capricorn',
    sentence: 'My sister, born in late January, proudly says her star sign is ______.',
  },
];

const CORN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'corner',
    translation: '事故发生后，公交车停在街角，挡住了交通。',
    explanation:
      'at the street ______ 与 blocked traffic 要求填入街道上的地点名词；corn-(角、凸出尖端) + -er(地点名词尾) 即“街角、拐角”，故选 corner；unicorn / cornea / cornucopia / Capricorn 都不是街道位置，且词性或语义无法与 at the street 搭配。',
  },
  {
    wordId: 'unicorn',
    translation: '在儿童剧中，一个戴着纸制独角的孩子扮演了神话中的独角兽。',
    explanation:
      'a child wearing a paper horn 与 the mythical ______ 锁定“长一只角的神话生物”；uni-(一) + corn-(角) 即“独角兽”，故选 unicorn；corner 是地点，cornea 是眼部组织，cornucopia 是丰饶之角，Capricorn 是星座，均不能被 wearing a paper horn 与 mythical 选中。',
  },
  {
    wordId: 'cornea',
    translation: '眼科医生解释说，一道小伤口损伤了眼球透明的外层覆盖物。',
    explanation:
      'the clear outer covering of the eyeball 是解剖位置线索，damaged 说明它是一层可受伤的组织；corn-(角质) + -ea(组织名词尾) 即“角膜”，故选 cornea；corner 是地点，unicorn 是神话生物，cornucopia 是丰饶之角，Capricorn 是星座，均不符合眼球结构。',
  },
  {
    wordId: 'cornucopia',
    translation: '丰收节上，桌上的丰饶之角装满了水果、面包和鲜花。',
    explanation:
      'the table’s ______ spilled over with fruit, bread, and flowers 要求填入一个能盛放大量食物的容器或象征物；corn-(角) + copia(丰饶) 即“丰饶之角”，故选 cornucopia；corner 不能装食物，unicorn / Capricorn 是生物或星座，cornea 是组织，均无法与 spilled over with 搭配。',
  },
  {
    wordId: 'capricorn',
    translation: '我姐姐生于一月下旬，她自豪地说自己的星座是摩羯座。',
    explanation:
      'born in late January 与 her star sign is ______ 要求填入对应一月下旬的星座名；capri-(山羊) + corn-(角) 即“摩羯座”，故选 Capricorn；corner / unicorn / cornea / cornucopia 都不是星象名称，不能作 star sign 的表语。本题 wordId 按规则写小写 capricorn，surface 在词卡中保留台账大写。',
  },
];

const CORN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '角的形状 → 地点',
      gloss: 'cornū 凸出的尖端 → corner 角落、街角',
      hook: '两条街道像两根角从两侧伸出，交点就是街角',
      words: ['corner'],
    },
    {
      sense: '角的数量 → 神话生物',
      gloss: 'ūnus 一 + cornū 角 → unicorn 独角兽',
      hook: '童话骏马额前只立一根螺旋角',
      words: ['unicorn'],
    },
    {
      sense: '角质 → 眼部组织',
      gloss: 'cornū 角 → cornea 角质般的透明角膜',
      hook: '眼睛镜头最前面那片透明保护罩',
      words: ['cornea'],
    },
    {
      sense: '角的丰饶与星象',
      gloss: 'cornū + copia → cornucopia；capri 山羊 + cornū → Capricorn',
      hook: '柳条角不断倒出苹果麦穗，冬夜山羊角从海平线升起',
      words: ['cornucopia', 'capricorn'],
    },
  ],
  memoryHook:
    'cornū「牛角·号角」：凸出的转角是 corner，只有一只角的神话马是 unicorn，角质般的透明组织是 cornea，装满富足的角是 cornucopia，山羊角的星座是 Capricorn——五词都从“角”这一个具体形象生长。',
  analogies: [
    'corner 与 unicorn 都保留“角”的核心意象：前者取凸出形状，后者取数量“一 + 角”。',
    'cornea 与 horn 都涉及角质材质，但 cornea 是眼科组织，不要把它与动物角的实际功能混讲。',
    'cornucopia 与 Capricorn 都把 cornū 推向象征：一个是富足之角，一个是山羊角星象。',
    'corner 是 A2 常用词，其余四词是进阶或专名；教学可先用街角建立 corn- 形状感，再扩展到专业词。',
  ],
};

// ─────────────────────────── stich（στείχω / στίχος 行列·诗行） ───────────────────────────

const STICH_COGNATES = ['distich', 'monostich', 'hemistich', 'stichomythia', 'distichous'] as const;

const STICH_WORDS: DraftWord[] = [
  {
    surface: 'distich',
    pos: 'n',
    cefr: 'C2',
    gloss: '对句；两行诗',
    decomposition: [
      { form: 'di', lemma: 'δίς（二、两）', type: 'prefix', lang: 'greek', coreImage: '两行并列' },
      {
        form: 'stich',
        lemma: 'στείχω / στίχος',
        type: 'root',
        lang: 'greek',
        coreImage: '行列·诗行',
      },
    ],
    morphemeGloss:
      'di-(δίς 二) + stich-(στίχος line 行)：由两行构成的诗体单位 → 对句、两行诗',
    mnemonic:
      '诗人在纸上只写两行，像两根平行的铁轨并排伸向远方，押韵在末尾合拢——这个两行单位就是 distich',
    examples: [
      {
        en: 'The editor praised the couplet’s balanced rhythm, calling the two-line unit a distich.',
        zh: '编辑称赞这副对句节奏匀称，称这个两行单位为对句。',
      },
    ],
    collocations: ['a heroic distich', 'an elegiac distich', 'two-line distich'],
    synonyms: ['couplet', 'two-line verse', 'elegiac couplet'],
    antonyms: ['monostich', 'stanza'],
    cognates: STICH_COGNATES.filter((s) => s !== 'distich'),
    irregularities: [
      'root-teaching-required：distich 是 στίχος「行列·诗行」根 C2 文学术语入口——di-(二) + stich-(行) 把“对句”还原成“两行构成的诗体单位”，学生由此抓住 stich- = 行，再进 monostich(单行诗) / hemistich(半行) / stichomythia(对白交锋) / distichous(两列的) 就有共同抓手。',
      '词源引文：cache 原文明写 distich 借自拉丁 distichon「a poem of two verses, a distich consisting of a hexameter and a pentameter」，再来自希腊 δίστιχον。',
      '术语边界：distich 是 C2 文学术语，属于诗体学与古典韵律批评语域，不是日常“两句话”；与 distichous 形近但一个是名词“对句”，一个是形容词“两列的”。',
      '词频注记：frequencyRank 90000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
  {
    surface: 'monostich',
    pos: 'n',
    cefr: 'C2',
    gloss: '单行诗；独行诗',
    decomposition: [
      { form: 'mono', lemma: 'μόνος（单独的）', type: 'prefix', lang: 'greek', coreImage: '只有一行' },
      {
        form: 'stich',
        lemma: 'στείχω / στίχος',
        type: 'root',
        lang: 'greek',
        coreImage: '行列·诗行',
      },
    ],
    morphemeGloss:
      'mono-(μόνος alone, single) + stich-(στίχος line 行)：只由一行构成的诗 → 单行诗、独行诗',
    mnemonic:
      '比赛要求“一首诗只能写一行”，选手把全部意象压进一条横线里，交上去的那一件作品就是 monostich',
    examples: [
      {
        en: 'For the poetry contest, she composed a complete monostich in a single line rather than a stanza.',
        zh: '为了参加诗歌比赛，她用一行而不是一个诗节写成了一首完整的单行诗。',
      },
    ],
    collocations: ['a monostich poem', 'write a monostich', 'single-line monostich'],
    synonyms: ['single-line poem', 'one-line verse'],
    antonyms: ['distich', 'stanza'],
    cognates: STICH_COGNATES.filter((s) => s !== 'monostich'),
    irregularities: [
      'root-teaching-required：monostich 是 στίχος「行列·诗行」根 C2 文学术语入口——mono-(单独) + stich-(行) 把“单行诗”还原成“只有一行的诗”，学生由此抓住 stich- = 行，再进 distich(两行诗) / hemistich(半行) / stichomythia(对白交锋) / distichous(两列的) 就有共同抓手。',
      '词源引文：cache 原文明写 monostich 由希腊 μόνος「alone, single」 + στίχος「line」构成，并指向 en:stich。',
      '术语边界：monostich 是 C2 文学术语，指一首诗只有一行，不等于“诗里只有一个词”；语域限于诗体学、创作比赛与文学评论。',
      '词频注记：frequencyRank 120000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 120000,
    difficulty: 3,
  },
  {
    surface: 'hemistich',
    pos: 'n',
    cefr: 'C2',
    gloss: '半行诗；诗行的一半',
    decomposition: [
      { form: 'hemi', lemma: 'ἡμι-（一半）', type: 'prefix', lang: 'greek', coreImage: '一行被切成两半' },
      {
        form: 'stich',
        lemma: 'στείχω / στίχος',
        type: 'root',
        lang: 'greek',
        coreImage: '行列·诗行',
      },
    ],
    morphemeGloss:
      'hemi-(ἡμι- half) + stich-(στίχος verse 行)：一行诗的一半 → 半行诗、诗行的一半',
    mnemonic:
      '古诗抄本残破，只剩一行的前半截，学者用尺子比着节拍，把这半行单独编号——那半截就是 hemistich',
    examples: [
      {
        en: 'When the ancient verse was divided for scanning, only the first hemistich was preserved in the manuscript.',
        zh: '当这首古诗被切分以供吟诵分析时，手稿中只保存了前半行。',
      },
    ],
    collocations: ['the first hemistich', 'a caesura after the hemistich', 'preserve a hemistich'],
    synonyms: ['half-line', 'semi-verse'],
    antonyms: ['full line', 'distich'],
    cognates: STICH_COGNATES.filter((s) => s !== 'hemistich'),
    irregularities: [
      'root-teaching-required：hemistich 是 στίχος「行列·诗行」根 C2 文学术语入口——hemi-(一半) + stich-(行) 把“半行诗”还原成“一行诗的一半”，学生由此抓住 stich- = 行，再进 distich / monostich / stichomythia / distichous 就能看到 stich- 在数量与结构上的组合。',
      '词源引文：cache 原文明写 hemistich 借自法语 hémistiche，来自拉丁 hēmistichium，再来自希腊 ἡμιστίχιον，由 ἡμι-「half」 + στίχος「verse」构成。',
      '术语边界：hemistich 是 C2 古典诗学与文本校勘术语，常与 caesura（停顿）一起讨论；不是日常“半句话”，语域写入本卡 irregularities。',
      '词频注记：frequencyRank 150000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 150000,
    difficulty: 3,
  },
  {
    surface: 'stichomythia',
    pos: 'n',
    cefr: 'C2',
    gloss: '对白交锋；轮唱式对答',
    decomposition: [
      {
        form: 'stich',
        lemma: 'στείχω / στίχος',
        type: 'root',
        lang: 'greek',
        coreImage: '行列·诗行',
      },
      { form: 'omythia', lemma: '-mythia（μῦθος speech 对白）', type: 'suffix', lang: 'greek', coreImage: '一行接一行的快速对白' },
    ],
    morphemeGloss:
      'stich-(στίχος line of verse 诗行) + -omythia(μῦθος speech 对白)：角色轮流以一行接一行的方式对答 → 戏剧中的对白交锋、轮唱式对答',
    mnemonic:
      '法庭戏里律师问一句、证人答一句，台词像乒乓球在舞台两侧来回弹射，谁也不肯多说半句——这种一行接一行的交锋就是 stichomythia',
    examples: [
      {
        en: 'The playwright intensified the courtroom scene with rapid back-and-forth replies, a technique known as stichomythia.',
        zh: '剧作家用快速你来我往的答句强化了法庭场景，这种技巧被称为对白交锋。',
      },
    ],
    collocations: ['rapid stichomythia', 'a scene of stichomythia', 'use stichomythia'],
    synonyms: ['alternating dialogue', 'rapid verbal duel', 'line-for-line exchange'],
    antonyms: ['long monologue', 'narrative aside'],
    cognates: STICH_COGNATES.filter((s) => s !== 'stichomythia'),
    irregularities: [
      'root-teaching-required：stichomythia 是 στίχος「行列·诗行」根 C2 戏剧术语入口——stich-(一行诗、一行台词) + mythia(对白) 把“对白交锋”还原成“一行接一行的快速对答”，学生由此抓住 stich- = 行，再进 distich / monostich / hemistich / distichous 就有共同抓手。',
      '词源引文：cache 原文明写 stichomythia 来自希腊 στιχομυθία，由 στίχος「line of verse」 + μῦθος「speech」构成；morphemeGloss 必须拆到 στίχος「行」，不可只记长词外形。',
      '术语边界：stichomythia 是 C2 戏剧学与古典文学批评术语，指角色快速轮流、以短行对答制造张力；不是普通“吵架”，也不是诗歌里的 distich。',
      '词频注记：frequencyRank 180000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 180000,
    difficulty: 3,
  },
  {
    surface: 'distichous',
    pos: 'adj',
    cefr: 'C2',
    gloss: '两列的，二列的（植物叶序）',
    decomposition: [
      { form: 'di', lemma: 'δίς（二、两）', type: 'prefix', lang: 'greek', coreImage: '分成两列' },
      {
        form: 'stich',
        lemma: 'στείχω / στίχος',
        type: 'root',
        lang: 'greek',
        coreImage: '行列·诗行',
      },
      { form: 'ous', lemma: '-ous（具有…性质的形容词尾）', type: 'suffix', lang: 'greek', coreImage: '具有两列排列性质的' },
    ],
    morphemeGloss:
      'di-(二、两) + stich-(στίχος 行、列) + -ous(具有…性质的)：叶片或结构排成两列的 → 两列的、二列的（植物叶序）',
    mnemonic:
      '植物园的标本牌写着“叶两列”，你沿茎向上看，左边一片、右边一片，像两条平行的队列——这种排列就是 distichous',
    examples: [
      {
        en: 'The botanist identified the plant because its leaves were distichous, with one blade on each side of the stem.',
        zh: '植物学家鉴定出这种植物，因为它的叶子呈两列排列，茎的两侧各有一片。',
      },
    ],
    collocations: ['distichous leaves', 'distichous arrangement', 'two-ranked distichous foliage'],
    synonyms: ['two-ranked', 'biseriate', 'paired in rows'],
    antonyms: ['alternate', 'whorled', 'radial'],
    cognates: STICH_COGNATES.filter((s) => s !== 'distichous'),
    irregularities: [
      'root-teaching-required：distichous 是 στίχος「行列·诗行」根 C2 植物学术语入口——di-(两) + stich-(列、行) + -ous(具有…性质的) 把“两列的”还原成“排成两列的”，学生由此抓住 stich- 的“行列”义，再进 distich / monostich / hemistich / stichomythia 就能看到同一根在文学与植物学中的分流。',
      '词源引文：cache 原文明写 distichous 由 distich + -ous 构成；distich 的词源再回指希腊 δίστιχον，故本卡把 -ous 作为形容词尾单独标出。',
      '术语边界：distichous 是 C2 植物学描述术语，特指叶或其他器官在茎上排成两列；与 distich（名词“对句”）形近但语域完全不同，needs-review：植物学术语例句留人工审核。',
      '词频注记：frequencyRank 140000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 140000,
    difficulty: 3,
  },
];

const STICH_CLOZE: DraftCloze[] = [
  {
    wordId: 'distich',
    sentence: 'The editor praised the couplet’s balanced rhythm, calling the two-line unit a ______.',
  },
  {
    wordId: 'monostich',
    sentence: 'For the poetry contest, she composed a complete ______ in a single line rather than a stanza.',
  },
  {
    wordId: 'hemistich',
    sentence: 'When the ancient verse was divided for scanning, only the first ______ was preserved in the manuscript.',
  },
  {
    wordId: 'stichomythia',
    sentence: 'The playwright intensified the courtroom scene with rapid back-and-forth replies, a technique known as ______.',
  },
  {
    wordId: 'distichous',
    sentence: 'The leaves were clearly ______, with one blade on each side of the stem.',
  },
];

const STICH_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'distich',
    translation: '编辑称赞这副对句节奏匀称，称这个两行单位为对句。',
    explanation:
      'the two-line unit 与 calling … a ______ 要求填入两行诗体的名称；di-(二) + stich-(行) 即“对句、两行诗”，故选 distich；monostich 是单行诗、hemistich 是半行、stichomythia 是戏剧对答技巧、distichous 是形容词“两列的”，均不能作 a 后的两行诗名称。',
  },
  {
    wordId: 'monostich',
    translation: '为了参加诗歌比赛，她用一行而不是一个诗节写成了一首完整的单行诗。',
    explanation:
      'in a single line rather than a stanza 直接给出“一行、非诗节”的结构线索；mono-(单独) + stich-(行) 即“单行诗”，故选 monostich；distich 是两行诗、hemistich 是半行、stichomythia 是戏剧术语、distichous 是形容词，均与 single line 的数量冲突。',
  },
  {
    wordId: 'hemistich',
    translation: '当这首古诗被切分以供吟诵分析时，手稿中只保存了前半行。',
    explanation:
      'divided for scanning 与 only the first ______ 要求填入被切分后的一半诗行；hemi-(一半) + stich-(行) 即“半行诗、诗行的一半”，故选 hemistich；distich 是两行整体、monostich 是单行整体、stichomythia 是对答技巧、distichous 是形容词，均不表示“一半”。',
  },
  {
    wordId: 'stichomythia',
    translation: '剧作家用快速你来我往的答句强化了法庭场景，这种技巧被称为对白交锋。',
    explanation:
      'rapid back-and-forth replies 与 a technique known as ______ 要求填入一种戏剧对答技巧；stich-(一行台词) + mythia(对白) 即“对白交锋”，故选 stichomythia；distich / monostich / hemistich 是诗体单位，distichous 是植物学形容词，均不能被 a technique 选中。',
  },
  {
    wordId: 'distichous',
    translation: '这些叶子明显呈两列排列，茎的两侧各有一片。',
    explanation:
      'one blade on each side of the stem 给出“两侧各一、成两列”的叶序线索，were clearly ______ 要求形容词；di-(两) + stich-(列) + -ous(具有…性质的) 即“两列的”，故选 distichous；distich / monostich / hemistich / stichomythia 都是名词，不能作 were 后的表语形容词。',
  },
];

const STICH_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '诗行的数量结构',
      gloss: 'di- 两、mono- 单、hemi- 半 + στίχος 行',
      hook: '两行并排是 distich，独占一行是 monostich，只剩前半截是 hemistich',
      words: ['distich', 'monostich', 'hemistich'],
    },
    {
      sense: '台词一行接一行',
      gloss: 'στίχος 行 + μῦθος 对白 → stichomythia',
      hook: '法庭戏里律师一句、证人一句，台词像乒乓球来回弹射',
      words: ['stichomythia'],
    },
    {
      sense: '植物排成两列',
      gloss: 'di- 两 + στίχος 列 + -ous 形容词尾',
      hook: '沿茎向上看，左边一片、右边一片，像两条平行队列',
      words: ['distichous'],
    },
  ],
  memoryHook:
    'στίχος「行列·诗行」：两行诗是 distich，一行诗是 monostich，半行是 hemistich，台词一行接一行是 stichomythia，叶子排成两列是 distichous——五词全在“行/列”这一条线上。',
  analogies: [
    'distich、monostich、hemistich 是 stich- 的数量三兄弟：两行、一行、半行。',
    'stichomythia 与 distich 都来自“行”，但前者是戏剧台词的快速轮替，后者是诗体的两行单位。',
    'distichous 与 distich 共享 di- + stich-，前者落到植物叶序，后者落到诗歌结构，按语域分家。',
    'stich- 族五词均为 C2 术语，教学应明确语域：文学批评、古典韵律或植物分类，不把它们当日常词。',
  ],
};

// ─────────────────────────── ser-sow（sero / satus 播种·植栽） ───────────────────────────

const SER_SOW_COGNATES = ['seminate', 'disseminate', 'inseminate', 'seminary', 'seminal'] as const;

const SER_SOW_WORDS: DraftWord[] = [
  {
    surface: 'seminate',
    pos: 'v',
    cefr: 'C1',
    gloss: '播种；传播',
    decomposition: [
      {
        form: 'semin',
        lemma: 'sero / satus',
        type: 'root',
        lang: 'latin',
        coreImage: '播种·植栽',
      },
      { form: 'ate', lemma: '-āre（第一变位动词尾）', type: 'suffix', lang: 'latin', coreImage: '执行把种子撒入土中的动作' },
    ],
    morphemeGloss:
      'semin-(sēmen seed 种子、sēmināre 播种的词干) + -ate(-āre 动词尾)：把种子撒入土中 → 播种；把观点像种子一样撒开 → 传播',
    mnemonic:
      '农人蹲在田埂上，一把把把种子撒进沟里，再轻轻覆土——这个把种子放进土地的动作就是 seminate',
    examples: [
      {
        en: 'The gardener used a small hand tool to seminate the tomato seeds in evenly spaced furrows.',
        zh: '园丁用一把小手工具把番茄种子播进间距均匀的浅沟里。',
      },
    ],
    collocations: ['seminate seeds', 'seminate a field', 'seminate ideas'],
    synonyms: ['sow', 'plant', 'scatter seed'],
    antonyms: ['harvest', 'reap'],
    cognates: SER_SOW_COGNATES.filter((s) => s !== 'seminate'),
    irregularities: [
      'root-teaching-required：seminate 是 sero/satus「播种·植栽」根 C1 动词入口——semin-(种子、播种词干) + -ate(动词尾) 把“播种”还原成“把种子撒入土中”，学生由此抓住 ser-sow 的 sēmin- 链，再进 disseminate(撒播) / inseminate(授精、植入种子) / seminary(种子培育所) / seminal(种子的、有深远影响的) 就有共同抓手。',
      '词源引文：cache 原文明写 seminate 借自拉丁 seminatus / seminat-，即 seminō「to plant, sow」的完成被动分词词干。',
      '术语边界：seminate 主要是“播种”的正式或技术说法，也可比喻“传播观点”；本卡先教具体播种义，needs-review：比喻义是否进入后续批次留人工审核。',
      '词频注记：frequencyRank 45000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
  {
    surface: 'disseminate',
    pos: 'v',
    cefr: 'C1',
    gloss: '传播，散布',
    decomposition: [
      { form: 'dis', lemma: 'dis-（向各方、散开）', type: 'prefix', lang: 'latin', coreImage: '把种子撒向四面八方' },
      {
        form: 'semin',
        lemma: 'sero / satus',
        type: 'root',
        lang: 'latin',
        coreImage: '播种·植栽',
      },
      { form: 'ate', lemma: '-āre（第一变位动词尾）', type: 'suffix', lang: 'latin', coreImage: '执行散播的动作' },
    ],
    morphemeGloss:
      'dis-(向各方、散开) + semin-(sēmen seed 种子、播种) + -ate(动词尾)：把种子或信息向四面八方撒开 → 传播、散布',
    mnemonic:
      '公共卫生部门把新版洗手指南印成传单、发进每间诊所，像把种子撒向整片田野——让信息遍布各处就是 disseminate',
    examples: [
      {
        en: 'The health agency worked to disseminate the new safety guidelines across rural clinics.',
        zh: '卫生部门努力把新的安全指南传播到各地农村诊所。',
      },
    ],
    collocations: ['disseminate information', 'disseminate research', 'widely disseminated'],
    synonyms: ['spread', 'circulate', 'distribute', 'propagate'],
    antonyms: ['suppress', 'withhold', 'conceal'],
    cognates: SER_SOW_COGNATES.filter((s) => s !== 'disseminate'),
    irregularities: [
      'root-teaching-required：disseminate 是 sero/satus「播种·植栽」根 C1 动词入口——dis-(向各方) + semin-(播种) + -ate(动词尾) 把“传播”还原成“把种子撒向四方”，学生由此抓住 sēmin- 播种链，再进 seminate / inseminate / seminary / seminal 就有共同抓手。',
      '词源引文：cache 原文明写 disseminate 来自拉丁 dissēminātus，即 dissēminō「to broadcast, disseminate」的完成被动分词；dissēminō 由 dis-「asunder, in all directions」 + sēminō「to plant, sow」构成，sēminō 来自 sēmen「seed」。',
      '术语边界：disseminate 的宾语常是 information / research / ideas / disease；本卡以信息传播为主，医学“散播病原”是同根比喻延伸。',
      '词频注记：frequencyRank 8000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 8000,
    difficulty: 2,
  },
  {
    surface: 'inseminate',
    pos: 'v',
    cefr: 'C1',
    gloss: '授精；植入种子',
    decomposition: [
      { form: 'in', lemma: 'in-（进入、向内）', type: 'prefix', lang: 'latin', coreImage: '把种子或精子送入内部' },
      {
        form: 'semin',
        lemma: 'sero / satus',
        type: 'root',
        lang: 'latin',
        coreImage: '播种·植栽',
      },
      { form: 'ate', lemma: '-āre（第一变位动词尾）', type: 'suffix', lang: 'latin', coreImage: '执行植入的动作' },
    ],
    morphemeGloss:
      'in-(进入、向内) + semin-(sēmen seed 种子、播种) + -ate(动词尾)：把精子或种子送入内部使其开始生长 → 授精；把种子植入土中',
    mnemonic:
      '兽医戴上手套，按流程把精子样本送入母马体内，等待新生命开始——这个“送入内部播种”的技术动作就是 inseminate',
    examples: [
      {
        en: 'The veterinarian carefully inseminated the mare after examining her reproductive cycle.',
        zh: '兽医在检查母马的生殖周期后，谨慎地为其进行了人工授精。',
      },
    ],
    collocations: ['artificially inseminate', 'inseminate an animal', 'inseminate a mare'],
    synonyms: ['impregnate', 'implant seed', 'fertilize'],
    antonyms: ['sterilize', 'prevent conception'],
    cognates: SER_SOW_COGNATES.filter((s) => s !== 'inseminate'),
    irregularities: [
      'root-teaching-required：inseminate 是 sero/satus「播种·植栽」根 C1 动词入口——in-(进入) + semin-(播种) + -ate(动词尾) 把“授精、植入种子”还原成“把种子送入内部”，学生由此抓住 sēmin- 播种链，再进 seminate / disseminate / seminary / seminal 就有共同抓手。',
      '词源引文：cache 原文明写 inseminate 借自拉丁 inseminātus，即 insemināre「to sow」的完成被动分词；英语表面分析为 in- + seminate。',
      '术语边界：inseminate 的现代常用义是人工授精，农业语境仍可指把种子植入土中；本卡以 veterinary / medical 语境的“授精”为主，needs-review：农业义是否并列留人工审核。',
      '词频注记：frequencyRank 25000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 25000,
    difficulty: 3,
  },
  {
    surface: 'seminary',
    pos: 'n',
    cefr: 'B2',
    gloss: '神学院；培训机构',
    decomposition: [
      {
        form: 'semin',
        lemma: 'sero / satus',
        type: 'root',
        lang: 'latin',
        coreImage: '播种·植栽',
      },
      { form: 'ary', lemma: '-ārium（培育场所的名词尾）', type: 'suffix', lang: 'latin', coreImage: '培育种子或人才的地方' },
    ],
    morphemeGloss:
      'semin-(sēmen seed 种子) + -ary(-ārium 培育场所)：培育种子的苗床 → 培育人才的场所 → 神学院、培训机构',
    mnemonic:
      '古老的修道院把年轻学生像幼苗一样集中照料，教他们读经、辩论、写讲章——培育未来牧者的苗床就是 seminary',
    examples: [
      {
        en: 'He enrolled at a seminary to study theology and train for parish ministry.',
        zh: '他进入一所神学院学习神学，并为教区牧职接受训练。',
      },
    ],
    collocations: ['attend a seminary', 'a Catholic seminary', 'seminary student'],
    synonyms: ['theological college', 'divinity school', 'training institution'],
    antonyms: ['laity', 'secular academy'],
    cognates: SER_SOW_COGNATES.filter((s) => s !== 'seminary'),
    irregularities: [
      'root-teaching-required：seminary 是 sero/satus「播种·植栽」根 B2 名词入口——semin-(种子、苗床) + -ary(培育场所) 把“神学院”还原成“培育人才的苗床”，学生由此抓住 sēmin- 播种链，再进 seminate / disseminate / inseminate / seminal 就有共同抓手。',
      '词源引文：cache 原文明写 seminary 借自拉丁 sēminārium，来自 sēmen「seed」；cache 同时注明 ground sense 经中古英语 semynair / semynary 延续。',
      '术语边界：seminary 的本义是“种子培育所、苗床”，现代最常用义是“神学院”，也可泛指专门培训机构；教学按“苗床 → 培育所 → 神学院”的语义链走。',
      '词频注记：frequencyRank 20000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'seminal',
    pos: 'adj',
    cefr: 'C1',
    gloss: '有深远影响的；种子的',
    decomposition: [
      {
        form: 'semin',
        lemma: 'sero / satus',
        type: 'root',
        lang: 'latin',
        coreImage: '播种·植栽',
      },
      { form: 'al', lemma: '-ālis（与…有关的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '带有种子般孕育能力的' },
    ],
    morphemeGloss:
      'semin-(sēmen seed 种子) + -al(-ālis 与…有关的)：与种子有关的 → 种子的；像种子一样能孕育后续思想的 → 有深远影响的、开创性的',
    mnemonic:
      '教授把一篇旧论文放进投影仪，说“后面三十年的研究都从这里发芽”——像一粒种子长出整片森林的论文，就是 seminal',
    examples: [
      {
        en: 'The professor called the article a seminal work because later researchers built directly on its theory.',
        zh: '教授称这篇文章是开创性著作，因为后来的研究者直接在其理论基础上展开研究。',
      },
    ],
    collocations: ['seminal work', 'seminal idea', 'seminal influence'],
    synonyms: ['groundbreaking', 'influential', 'pioneering', 'foundational'],
    antonyms: ['derivative', 'unoriginal', 'minor'],
    cognates: SER_SOW_COGNATES.filter((s) => s !== 'seminal'),
    irregularities: [
      'root-teaching-required：seminal 是 sero/satus「播种·植栽」根 C1 形容词入口——semin-(种子) + -al(与…有关的) 把“有深远影响的”还原成“像种子一样孕育后续思想”，学生由此抓住 sēmin- 播种链，再进 seminate / disseminate / inseminate / seminary 就有共同抓手。',
      '词源引文：cache 原文明写 seminal 来自中古英语 semynal，再来自古法语 seminal，最终来自拉丁 sēminālis，由 sēmen「seed」的间接格词干 + -al 构成。',
      '术语边界：seminal 有两个层次：字面“种子的、精液的”与常用比喻“开创性、有深远影响的”；本卡以 academic / intellectual 语境的比喻义为主，needs-review：字面生物学义留人工审核。',
      '词频注记：frequencyRank 12000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 12000,
    difficulty: 3,
  },
];

const SER_SOW_CLOZE: DraftCloze[] = [
  {
    wordId: 'seminate',
    sentence: 'The gardener used a small hand tool to ______ the tomato seeds in evenly spaced furrows.',
  },
  {
    wordId: 'disseminate',
    sentence: 'The health agency worked to ______ the new safety guidelines across rural clinics.',
  },
  {
    wordId: 'inseminate',
    sentence: 'The veterinarian carefully ______ the mare after examining her reproductive cycle.',
  },
  {
    wordId: 'seminary',
    sentence: 'He enrolled at a ______ to study theology and train for parish ministry.',
  },
  {
    wordId: 'seminal',
    sentence: 'The professor called the article a ______ work because later researchers built directly on its theory.',
  },
];

const SER_SOW_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'seminate',
    translation: '园丁用一把小手工具把番茄种子播进间距均匀的浅沟里。',
    explanation:
      'to ______ the tomato seeds in evenly spaced furrows 要求填入“把种子放入土中”的动词；semin-(种子、播种) + -ate(动词尾) 即“播种”，故选 seminate；disseminate 强调向四方传播、inseminate 强调送入内部授精，seminary 是名词，seminal 是形容词，均不能作 seeds 的直接动词。',
  },
  {
    wordId: 'disseminate',
    translation: '卫生部门努力把新的安全指南传播到各地农村诊所。',
    explanation:
      'to ______ the new safety guidelines across rural clinics 要求填入能带 information 类宾语、并有 across 范围的动词；dis-(向各方) + semin-(播种) + -ate(动词尾) 即“传播、散布”，故选 disseminate；seminate 主要接 seeds、inseminate 接生物体内授精，seminary 是名词，seminal 是形容词，均不合。',
  },
  {
    wordId: 'inseminate',
    translation: '兽医在检查母马的生殖周期后，谨慎地为其进行了人工授精。',
    explanation:
      'The veterinarian … the mare after examining her reproductive cycle 要求填入与动物繁殖有关的动词；in-(进入) + semin-(种子、播种) + -ate(动词尾) 即“授精、植入种子”，故选 inseminate；seminate 是把种子撒入土中、disseminate 是向各方传播信息，seminary 是名词，seminal 是形容词，均不匹配。',
  },
  {
    wordId: 'seminary',
    translation: '他进入一所神学院学习神学，并为教区牧职接受训练。',
    explanation:
      'enrolled at a ______ to study theology 与 train for parish ministry 要求填入培养神职人员的机构名词；semin-(种子、苗床) + -ary(培育场所) 即“神学院”，故选 seminary；seminate / disseminate / inseminate 是动词，seminal 是形容词，均不能作 enrolled at 的宾语。',
  },
  {
    wordId: 'seminal',
    translation: '教授称这篇文章是开创性著作，因为后来的研究者直接在其理论基础上展开研究。',
    explanation:
      'a ______ work 与 later researchers built directly on its theory 要求填入能修饰 work、表示“孕育后续研究”的形容词；semin-(种子) + -al(与…有关的) 即“有深远影响的、开创性的”，故选 seminal；seminate / disseminate / inseminate 是动词，seminary 是名词，词性或语义均不匹配。',
  },
];

const SER_SOW_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '把种子撒入土中',
      gloss: 'sēmin- 种子、播种 → seminate 播种',
      hook: '农人把番茄种子撒进浅沟，再覆土等待发芽',
      words: ['seminate'],
    },
    {
      sense: '向四方撒开',
      gloss: 'dis- 向各方 + sēmin- 播种 → disseminate 传播',
      hook: '安全指南像种子一样撒进每间乡村诊所',
      words: ['disseminate'],
    },
    {
      sense: '送入内部开始生长',
      gloss: 'in- 进入 + sēmin- 播种 → inseminate 授精',
      hook: '兽医按流程把精子样本送入母马体内',
      words: ['inseminate'],
    },
    {
      sense: '培育种子与思想',
      gloss: 'seminary 苗床→神学院；seminal 种子的→开创性的',
      hook: '修道院像苗床培育学生，旧论文像种子长出整片研究森林',
      words: ['seminary', 'seminal'],
    },
  ],
  memoryHook:
    'ser-sow 只取纯拉丁 sēmin- 播种链：播下去是 seminate，撒向四方是 disseminate，送入内部是 inseminate，培育种子与人才的地方是 seminary，像种子一样孕育思想的是 seminal。本根与 ser 连缀族在 roots.sample 注为「或为同动词异义项，待 B 核验」，教学与 cognates 严格分开。',
  analogies: [
    'seminate、disseminate、inseminate 都是“播种”动作的三个方向：直接播、向各方播、向内部播。',
    'seminary 与 seminar 形近同源，前者是机构、后者是研讨班；教学可从“苗床培育”钩子带出。',
    'seminal 与 seminal work 是学术高频搭配，种子义转为“开创性、奠基性”影响。',
    'ser-sow 与 ser 虽共享拉丁 serere 的词源线索，但本组按台账严格分家：ser-sow 只列 sēmin- 五词，ser 只列连缀五词，互不 cognates。',
  ],
};

// ─────────────────────────── ser（sero / sertus 连缀·串接） ───────────────────────────

const SER_COGNATES = ['series', 'desert', 'assert', 'insert', 'dissertation'] as const;

const SER_WORDS: DraftWord[] = [
  {
    surface: 'series',
    pos: 'n',
    cefr: 'B1',
    gloss: '一系列；系列',
    decomposition: [
      {
        form: 'series',
        lemma: 'sero / sertus',
        type: 'root',
        lang: 'latin',
        coreImage: '连缀·串接',
      },
    ],
    morphemeGloss:
      'series(拉丁 seriēs「line, row; succession」)：一个接一个连缀起来的事物 → 一系列、系列',
    mnemonic:
      '博物馆把化石按年代排成一条长队，最古老的在最前，最新的在最后，参观者沿队伍就能读出时间——这条连成串的队伍就是 series',
    examples: [
      {
        en: 'The museum arranged the fossils in a series from oldest to newest so visitors could follow evolutionary change.',
        zh: '博物馆把化石按由古到新的顺序排成系列，让参观者能追踪演化变化。',
      },
    ],
    collocations: ['a series of', 'in series', 'TV series'],
    synonyms: ['sequence', 'succession', 'chain', 'set'],
    antonyms: ['random collection', 'single item'],
    cognates: SER_COGNATES.filter((s) => s !== 'series'),
    irregularities: [
      'root-teaching-required：series 是 sero/sertus「连缀·串接」根 B1 名词入口——series 直接来自拉丁 seriēs，把“系列、一系列”还原成“一个接一个连缀起来的事物”，学生由此抓住 ser- = 连缀、成行，再进 desert(背弃连缀) / assert(把话接上) / insert(插入连缀) / dissertation(层层铺陈) 就有共同抓手。',
      '词源引文：cache 原文明写 series 借自拉丁 seriēs，来自 sero / serere「to join together, bind」，最终来自原始印欧语 *ser-「to bind, put together, to line up」；cache 同时注明与 desert / insert / sermon / sorcerer 相关。',
      '术语边界：series 可作“一系列事物”，也可作“系列作品”（a TV series）；单复数同形，教学时用“连缀成行”的钩子统一。',
      '词频注记：frequencyRank 2000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 2000,
    difficulty: 1,
  },
  {
    surface: 'desert',
    pos: 'n',
    cefr: 'B1',
    gloss: '沙漠；荒原',
    decomposition: [
      { form: 'de', lemma: 'de-（离开、解除）', type: 'prefix', lang: 'latin', coreImage: '把连缀解开' },
      {
        form: 'sert',
        lemma: 'sero / sertus',
        type: 'root',
        lang: 'latin',
        coreImage: '连缀·串接',
      },
      { form: '', lemma: '-um（拉丁中性名词尾）', type: 'suffix', lang: 'latin', coreImage: '被放弃连缀后的荒芜之地' },
    ],
    morphemeGloss:
      'de-(离开、解除) + sert-(serere 连缀、连接的分词词干) + -um(名词尾)：解开与人的连缀、被放弃的地方 → 荒芜之地 → 沙漠、荒原',
    mnemonic:
      '地图上那片土地没有村庄、没有道路，像一串珠子被从生活中拆走，只剩下沙和风——被“解开连缀”的地方就是 desert',
    examples: [
      {
        en: 'After days of travel, the explorers finally reached a sandy desert with no water or vegetation.',
        zh: '经过数日跋涉，探险者终于抵达一片没有水和植被的沙质沙漠。',
      },
    ],
    collocations: ['a sandy desert', 'cross the desert', 'desert landscape'],
    synonyms: ['wilderness', 'arid land', 'wasteland'],
    antonyms: ['oasis', 'fertile land'],
    cognates: SER_COGNATES.filter((s) => s !== 'desert'),
    irregularities: [
      'root-teaching-required：desert 是 sero/sertus「连缀·串接」根 B1 名词入口——de-(离开、解除) + sert-(连缀分词词干) 把“沙漠、荒原”还原成“被放弃连缀后的荒芜之地”，学生由此抓住 ser- 的反向操作，再进 series(成串) / assert(接上话) / insert(插入) / dissertation(铺陈) 就能看到连缀义的多向延伸。',
      '词源引文：cache 原文明写 desert 来自中古英语 desert「wilderness」、古法语 desert、拉丁 dēsertum，即 desero / dēserō「to abandon」的过去分词；cache 根标记为 *ser- (bind)。',
      '术语边界：本卡台账 pos=n，故只教“沙漠、荒原”义；英语中 desert 也可作动词“抛弃”，与 dessert（甜点）形近，needs-review：词性与形近词辨析留人工审核，pos 字段照抄 n。',
      '词频注记：frequencyRank 3000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
  {
    surface: 'assert',
    pos: 'v',
    cefr: 'B2',
    gloss: '断言，声称；主张',
    decomposition: [
      { form: 'ad', lemma: 'ad-（向、朝向）', type: 'prefix', lang: 'latin', coreImage: '把话接向某事' },
      {
        form: 'sert',
        lemma: 'sero / sertus',
        type: 'root',
        lang: 'latin',
        coreImage: '连缀·串接',
      },
      { form: '', lemma: '-ere（第三变位动词尾）', type: 'suffix', lang: 'latin', coreImage: '执行接上并确立的动作' },
    ],
    morphemeGloss:
      'ad-(向、朝向) + sert-(serere 连缀、成行) + -ere(动词尾)：把自己的话接到某个主张上并确立下来 → 断言、声称、主张',
    mnemonic:
      '辩论赛上选手把证据一条条排好，再把结论牢牢接在证据末端：“因此……”——把话“接上”并说死，就是 assert',
    examples: [
      {
        en: 'The lawyer chose not to assert that the witness was lying until the evidence was examined.',
        zh: '在证据接受审查之前，律师选择不断言证人在撒谎。',
      },
    ],
    collocations: ['assert that', 'assert one’s rights', 'firmly assert'],
    synonyms: ['declare', 'claim', 'maintain', 'contend'],
    antonyms: ['deny', 'reject', 'refute'],
    cognates: SER_COGNATES.filter((s) => s !== 'assert'),
    irregularities: [
      'root-teaching-required：assert 是 sero/sertus「连缀·串接」根 B2 动词入口——ad-(向) + sert-(连缀、成行) + -ere(动词尾) 把“断言、主张”还原成“把自己的话接到某个主张上并确立”，学生由此抓住 ser- = 接上、成行，再进 series / desert / insert / dissertation 就有共同抓手。',
      '词源引文：cache 原文明写 assert 来自拉丁 assertus，即 asserō 的完成被动分词；asserō 由 ad- + serō「join, range in a row」构成，cache 根标记为 *ser- (bind)。',
      '术语边界：assert 强调“明确、坚定地主张”，不是普通 say；assert oneself 是“维护自己的权利或立场”，教学按“接上并确立”钩子讲。',
      '词频注记：frequencyRank 2500 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 2500,
    difficulty: 2,
  },
  {
    surface: 'insert',
    pos: 'v',
    cefr: 'B2',
    gloss: '插入，嵌入；添加',
    decomposition: [
      { form: 'in', lemma: 'in-（进入、向内）', type: 'prefix', lang: 'latin', coreImage: '把一件东西接进另一件里面' },
      {
        form: 'sert',
        lemma: 'sero / sertus',
        type: 'root',
        lang: 'latin',
        coreImage: '连缀·串接',
      },
      { form: '', lemma: '-ere（第三变位动词尾）', type: 'suffix', lang: 'latin', coreImage: '执行插入连缀的动作' },
    ],
    morphemeGloss:
      'in-(进入、向内) + sert-(serere join, bind together 连缀、交织) + -ere(动词尾)：把某物接进另一物内部 → 插入、嵌入；把内容加进文本或结构 → 添加',
    mnemonic:
      '读书时把一张书签插进书页之间，书签就接进了书的行列；写短信时在句中补一个日期，也是把信息 insert 进去',
    examples: [
      {
        en: 'Use the slim card to insert the marked page without tearing the book.',
        zh: '用这张薄卡片插入标记页，以免撕坏书页。',
      },
    ],
    collocations: ['insert A into B', 'insert a comment', 'insert an image'],
    synonyms: ['put in', 'embed', 'introduce', 'interpose'],
    antonyms: ['remove', 'extract', 'delete'],
    cognates: SER_COGNATES.filter((s) => s !== 'insert'),
    irregularities: [
      'root-teaching-required：insert 是 sero/sertus「连缀·串接」根 B2 动词入口——in-(进入) + sert-(连缀、交织) + -ere(动词尾) 把“插入、嵌入”还原成“把一件东西接进另一件里面”，学生由此抓住 ser- = 连缀、编织，再进 series / desert / assert / dissertation 就有共同抓手。',
      '词源引文：cache 原文明写 insert 来自拉丁 insertus，即 inserō 的过去分词，由 in- + serō「join, bind together, connect, entwine, interweave」构成，最终来自原始印欧语 *ser-「to bind, put together, to line up」。',
      '术语边界：insert 是把对象接进现有结构，不是 replace（替换）；既可指物理插入，也可指文本、数据或图像的添加。',
      '词频注记：frequencyRank 1600 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 1600,
    difficulty: 2,
  },
  {
    surface: 'dissertation',
    pos: 'n',
    cefr: 'C1',
    gloss: '学位论文；长篇论述',
    decomposition: [
      {
        form: 'dissert',
        lemma: 'sero / sertus',
        type: 'root',
        lang: 'latin',
        coreImage: '连缀·串接',
      },
      { form: 'ation', lemma: '-ātiō（行为、过程、结果的名词尾）', type: 'suffix', lang: 'latin', coreImage: '把论点层层串接成的长篇成果' },
    ],
    morphemeGloss:
      'dissert-(拉丁 disserere「讨论、铺陈、依次说明」的词干，cache 根标记 *ser- bind) + -ation(-ātiō 行为、结果名词尾)：把论点按顺序层层串接、铺陈出来的长篇成果 → 学位论文、长篇论述',
    mnemonic:
      '博士生把问题、方法、证据、结论排成一条长链，每个章节接住前一章，最后把整条链交给答辩委员会——这条层层铺陈的长链就是 dissertation',
    examples: [
      {
        en: 'Before defending her dissertation, the doctoral student revised the argument after her advisor’s feedback.',
        zh: '在答辩学位论文之前，博士生根据导师的反馈修改了论证。',
      },
    ],
    collocations: ['doctoral dissertation', 'defend a dissertation', 'write a dissertation'],
    synonyms: ['thesis', 'treatise', 'long academic essay'],
    antonyms: ['abstract', 'summary', 'oral remark'],
    cognates: SER_COGNATES.filter((s) => s !== 'dissertation'),
    irregularities: [
      'root-teaching-required：dissertation 是 sero/sertus「连缀·串接」根 C1 名词入口——dissert-(把论点依次铺陈的词干) + -ation(行为、结果名词尾) 把“学位论文、长篇论述”还原成“层层串接出来的长篇成果”，学生由此抓住 ser- 的连缀、成行义，再进 series / desert / assert / insert 就有共同抓手。',
      '词源引文：cache 原文明写 dissertation 借自拉丁 dissertātiō，来自 dissertō；cache 根标记为 *ser- (bind)，本卡把 dissert- 作为 sero/sertus 的词干变体回指。',
      '术语边界：dissertation 是正式学术语，常指博士学位论文，也可泛指长篇论述；与 thesis、essay 相比更强调系统铺陈与研究贡献。',
      '词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 9000,
    difficulty: 3,
  },
];

const SER_CLOZE: DraftCloze[] = [
  {
    wordId: 'series',
    sentence: 'The museum arranged the fossils in a ______ from oldest to newest so visitors could follow evolutionary change.',
  },
  {
    wordId: 'desert',
    sentence: 'After days of travel, the explorers finally reached a sandy ______ with no water or vegetation.',
  },
  {
    wordId: 'assert',
    sentence: 'The lawyer chose not to ______ that the witness was lying until the evidence was examined.',
  },
  {
    wordId: 'insert',
    sentence: 'Use the slim card to ______ the marked page without tearing the book.',
  },
  {
    wordId: 'dissertation',
    sentence: 'Before defending her ______, the doctoral student revised the argument after her advisor’s feedback.',
  },
];

const SER_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'series',
    translation: '博物馆把化石按由古到新的顺序排成系列，让参观者能追踪演化变化。',
    explanation:
      'arranged the fossils in a ______ from oldest to newest 要求填入由顺序连接起来的一组事物；series 直接来自拉丁 seriēs「连缀、成行」，即“一系列、系列”，故选 series；desert 是荒地，assert 是动词，insert 是动词，dissertation 是单篇长论文，均不能作 in a 后表示顺序集合的名词。',
  },
  {
    wordId: 'desert',
    translation: '经过数日跋涉，探险者终于抵达一片没有水和植被的沙质沙漠。',
    explanation:
      'a sandy ______ with no water or vegetation 要求填入干旱、贫瘠的地理区域名词；de-(解除连缀) + sert-(连缀分词词干) 即“被放弃后的荒芜之地”，故选 desert；series 是一系列事物，assert / insert 是动词，dissertation 是学术论文，词性与语义均不合。',
  },
  {
    wordId: 'assert',
    translation: '在证据接受审查之前，律师选择不断言证人在撒谎。',
    explanation:
      'chose not to ______ that the witness was lying 要求填入可接 that 从句的动词，until the evidence was examined 表示证据尚未确定；ad-(向) + sert-(接上、成行) 即“断言、主张”，故选 assert；series / desert / dissertation 是名词，insert 虽是动词但不能接 that 从句表达“声称”。',
  },
  {
    wordId: 'insert',
    translation: '用这张薄卡片插入标记页，以免撕坏书页。',
    explanation:
      'Use the slim card to ______ the marked page without tearing the book 要求填入“把卡片送进书页之间”的动词；in-(进入) + sert-(连缀、交织) 即“插入、嵌入”，故选 insert；series / desert / dissertation 是名词，assert 是“断言、主张”，语义与 to the marked page 不合。',
  },
  {
    wordId: 'dissertation',
    translation: '在答辩学位论文之前，博士生根据导师的反馈修改了论证。',
    explanation:
      'Before defending her ______ 与 the doctoral student … her advisor’s feedback 要求填入需要答辩、由博士生撰写的长篇学术成果；dissert-(依次铺陈、串接论点) + -ation(结果名词尾) 即“学位论文、长篇论述”，故选 dissertation；series 是一系列事物，desert 是荒地，assert / insert 是动词，均不能被 defending her 选中。',
  },
];

const SER_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '连缀成行',
      gloss: 'serere 连接、成行 → series 一系列、系列',
      hook: '化石按年代排成一条长队，参观者沿队伍读出时间',
      words: ['series'],
    },
    {
      sense: '解开连缀',
      gloss: 'de- 解除 + sert- 连缀 → desert 荒芜之地、沙漠',
      hook: '没有村庄与道路的土地，像被从生活中拆走的珠串',
      words: ['desert'],
    },
    {
      sense: '把话接上并确立',
      gloss: 'ad- 向 + sert- 连缀 → assert 断言、主张',
      hook: '辩论选手把证据排好，再把结论牢牢接在证据末端',
      words: ['assert'],
    },
    {
      sense: '接进另一物内部',
      gloss: 'in- 进入 + sert- 连缀 → insert 插入、嵌入',
      hook: '书签插进书页之间，日期补进句子中间',
      words: ['insert'],
    },
    {
      sense: '层层铺陈成长篇',
      gloss: 'dissert- 铺陈、串接 + -ation 结果 → dissertation 学位论文',
      hook: '博士生把问题、方法、证据、结论排成一条长链交给答辩委员会',
      words: ['dissertation'],
    },
  ],
  memoryHook:
    'sero/sertus「连缀·串接」：连成一串是 series，解开连缀后被放弃的荒地是 desert，把自己的话接上并确立是 assert，接进另一物内部是 insert，把论点层层串接成的长篇成果是 dissertation——五词围绕“连缀如何成形、拆开或铺陈”展开。',
  analogies: [
    'series 与 insert 都是“连缀”的正向动作：前者把多个事物连成行，后者把一件事物接进另一件内部。',
    'assert 与 desert 是“接上”与“解开”的对照：assert 把话接到主张上，desert 表示放弃、解除连缀。',
    'dissertation 与 series 都强调顺序，但 dissertation 是单篇长篇论述，series 是多个事物构成的序列。',
    'desert 与 dessert 形近：本卡按台账教名词“沙漠”，拼写多一个 s 的 dessert 是“甜点”，needs-review：形近词辨析留人工审核。',
  ],
};

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-46',
  drafts: [
    {
      rootId: 'soci',
      words: SOCI_WORDS,
      cloze: SOCI_CLOZE,
      clozeNotes: SOCI_CLOZE_NOTES,
      rootMemory: SOCI_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-08',
        note: '本根 5 harvest（台账 lines 1664–1668）；Latin socius / socio「同伴·结社」族，词干 societ-/social-/associat-/sociab-/dissociat-；associate A with B 与 dissociate A from B 正反对照为主钩，解析/记忆 ai-draft。',
      },
    },
    {
      rootId: 'corn',
      words: CORN_WORDS,
      cloze: CORN_CLOZE,
      clozeNotes: CORN_CLOZE_NOTES,
      rootMemory: CORN_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-08',
        note: '本根 5 harvest（台账 lines 1670–1674）；Latin cornū「牛角·号角」族，corner / unicorn / cornea / cornucopia / Capricorn 全走角义延伸；Capricorn surface 照抄大写、wordId 小写，解析/记忆 ai-draft。',
      },
    },
    {
      rootId: 'stich',
      words: STICH_WORDS,
      cloze: STICH_CLOZE,
      clozeNotes: STICH_CLOZE_NOTES,
      rootMemory: STICH_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-08',
        note: '本根 5 harvest（台账 lines 1676–1680）；Ancient Greek στείχω / στίχος「行列·诗行」族，五词全为 C2 文学/植物学术语，例句落本义并写入语域说明，解析/记忆 ai-draft。',
      },
    },
    {
      rootId: 'ser-sow',
      words: SER_SOW_WORDS,
      cloze: SER_SOW_CLOZE,
      clozeNotes: SER_SOW_CLOZE_NOTES,
      rootMemory: SER_SOW_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-08',
        note: '本根 5 claude-fallback（台账 lines 1686–1690，FALLBACK_ROOTS 已登记）；只取纯拉丁 sēmin- 播种链 seminate / disseminate / inseminate / seminary / seminal，与 ser 连缀族在 roots.sample 注「或为同动词异义项，待 B 核验」，两族互不 cognates、lemma 互不串，解析/记忆 ai-draft。',
      },
    },
    {
      rootId: 'ser',
      words: SER_WORDS,
      cloze: SER_CLOZE,
      clozeNotes: SER_CLOZE_NOTES,
      rootMemory: SER_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-08',
        note: '本根 5 harvest（台账 lines 1693–1697）；只取连缀五词 series / desert / assert / insert / dissertation，desert 台账 pos=n 照抄；与 ser-sow 播种族严格分家、互不 cognates，解析/记忆 ai-draft。',
      },
    },
  ],
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-08',
  note: 'D15 M4 wave-8 组起草：soci/corn/stich/ser-sow/ser',
};
