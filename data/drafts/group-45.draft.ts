import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';
import type { LangFamily, Morpheme } from '../../src/types/schema';

/**
 * D15 M4 wave-8 组草稿 group-45：
 * jung（iungo / junctus 连接·接合）· styl（στῦλος / στυλόω 石柱·支柱）·
 * cyt（κύτος 细胞·腔）· later（latus / lateris 侧身·旁侧）·
 * carn（caro / carnis 肉身·血肉）。
 *
 * 台账行段：data/candidates/selected.ts 1629–1662；surface / pos / cefr 逐字抄录。
 * 本文件只含语义层；发音、词源引文、签署状态与来源由后续证据层和签署步骤补齐。
 * difficulty 只用 1–3；draftedAt / draftedBy 为字面常量。
 *
 * 红线自查：
 * - jung 机械池仅 sejungible（页面不存在），5 词全部 Claude 补；join 经古法语 joindre <
 *   iungere，root form 用英语词干 join，lemma 回指 iungo / junctus，lang:'other'（settle 先例）。
 * - later = latus / lateris「侧面」，与英文 later（迟、以后）无关；本组所有讲解均按侧面义。
 * - stylus 的 cache 原文写 Probably not directly related to Greek στῦλος，needs-review 已标。
 * - carn 的台账 carnal 位于 selected.ts:1662（任务书行段末行写 1661，属行段标注差一）。
 * - 本组 25 词在已落盘 1120 词中无同根词，cognates 只取本根 5 词中其余 4 词。
 */

function rootMorpheme(
  form: string,
  lemma: string,
  coreImage: string,
  lang: LangFamily = 'latin',
  stemVariant?: Morpheme['stemVariant'],
): Morpheme {
  return {
    form,
    lemma,
    type: 'root',
    lang,
    coreImage,
    ...(stemVariant ? { stemVariant } : {}),
  };
}

function prefixMorpheme(form: string, lemma: string, coreImage: string, lang: LangFamily = 'latin'): Morpheme {
  return { form, lemma, type: 'prefix', lang, coreImage };
}

function suffixMorpheme(form: string, lemma: string, coreImage: string, lang: LangFamily = 'latin'): Morpheme {
  return { form, lemma, type: 'suffix', lang, coreImage };
}

function familyWord(
  family: readonly string[],
  word: Omit<DraftWord, 'cognates' | 'irregularities'>,
  rootTeaching?: string,
  extraIrregularities: string[] = [],
): DraftWord {
  const irregularities = [
    ...(rootTeaching ? [`root-teaching-required：${rootTeaching}`] : []),
    ...extraIrregularities,
  ];
  return {
    ...word,
    cognates: family.filter((surface) => surface !== word.surface),
    ...(irregularities.length > 0 ? { irregularities } : {}),
  };
}

// ─────────────────────────── jung（iungo / junctus 连接·接合） ───────────────────────────

const JUNG_COGNATES = ['join', 'junction', 'adjoin', 'rejoin', 'conjugal'] as const;

const JUNG_WORDS: DraftWord[] = [
  familyWord(
    JUNG_COGNATES,
    {
      surface: 'join',
      pos: 'v',
      cefr: 'B1',
      gloss: '连接，接合；加入',
      decomposition: [rootMorpheme('join', 'iungo / junctus', '连接·接合', 'other')],
      morphemeGloss:
        'join-(英语词干，经古法语 joindre < 拉丁 iungō「连接、套轭」)：把两个原本分开的部分接到一起 → 连接、加入',
      mnemonic:
        '两根断掉的数据线在接头处重新咬合，屏幕亮起——把断点接上的动作就是 join',
      examples: [
        {
          en: 'The engineer asked the team to join the two research groups for the final review.',
          zh: '工程师请团队把两个研究组合并起来，共同参加最终评审。',
        },
      ],
      collocations: ['join a team', 'join the two ends', 'join forces'],
      synonyms: ['unite', 'connect', 'link'],
      antonyms: ['separate', 'divide'],
      frequencyRank: 480,
      difficulty: 1,
    },
    'join 是 iungo / junctus「连接·接合」根 B1 动词入口——英语词干 join 经古法语 joindre < 拉丁 iungō「连接、套轭」，学生由此抓住 jung- = 把两部分接到一起，再进 junction(接合处) / adjoin(附连) / rejoin(再连) / conjugal(婚姻共轭) 就有共同抓手。',
    [
      '词源引文：cache 原文明写 from Old French joindre < Latin iungō「join, yoke」，本卡 form 用英语词干 join、lemma 回指 iungo / junctus，lang 按 settle 先例记 other。',
      '术语边界：join 是通用动词，既可以接人（join a team），也可以接物（join the two ends）；与 junction(名词“接合处”) 同根不同词性，不能说 “a junction a team”。',
      '词频注记：frequencyRank 480 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    JUNG_COGNATES,
    {
      surface: 'junction',
      pos: 'n',
      cefr: 'B2',
      gloss: '接合处，交叉点；连接',
      decomposition: [
        rootMorpheme('junct', 'iungo / junctus', '连接·接合', 'latin', 'participle'),
        suffixMorpheme('ion', '-iō（行为、结果的名词尾）', '被连接出来的那个点或事件'),
      ],
      morphemeGloss:
        'junct-(iungō 的完成被动分词 iunctus「被连接的」词干) + -ion(-iō 行为、结果的名词尾)：被连接出来的那个点或事件 → 接合处；连接这一行为 → 接合',
      mnemonic:
        '高速路在前方分成两条，导航说“前方 500 米是出口 ______”——两条路真正碰头的那个点就是 junction',
      examples: [
        {
          en: 'The map marked the junction where the railway crossed the river.',
          zh: '地图标出了铁路与河流交叉的那个路口。',
        },
      ],
      collocations: ['a railway junction', 'at the junction of', 'road junction'],
      synonyms: ['intersection', 'meeting point', 'connection'],
      antonyms: ['separation', 'divergence'],
      frequencyRank: 6200,
      difficulty: 2,
    },
    'junction 是 iungo / junctus「连接·接合」根 B2 名词入口——junct-(被连接的) + -ion(行为、结果) 把“接合处”还原成“被连接出来的那个点”，学生由此抓住 jung- 的名词形态，再进 join / adjoin / rejoin / conjugal 就有共同抓手。',
    [
      '词源引文：cache 原文明写 from Latin iūnctiō「union, joining」，由 iungō「join, attach together」构成，等价于 join + -tion。',
      '术语边界：junction 指两条道路、线路或结构相接的那个点，也可指连接事件；与 joint(接头、关节) 形近但来源不同，junct- 才是本根回指。',
      '词频注记：frequencyRank 6200 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    JUNG_COGNATES,
    {
      surface: 'adjoin',
      pos: 'v',
      cefr: 'B2',
      gloss: '附连，毗邻',
      decomposition: [
        prefixMorpheme('ad', 'ad-（朝向）', '朝向旁边的位置'),
        rootMorpheme('join', 'iungo / junctus', '连接·接合', 'other'),
      ],
      morphemeGloss:
        'ad-(朝向) + join-(英语词干，经古法语 adjoindre < 拉丁 adiungō)：朝向旁边接上去 → 附连、毗邻',
      mnemonic:
        '民宿的 extra room 与主卧只隔一扇门，房东说这间房 ______ 主卧——贴着旁边接上的房间就是 adjoin',
      examples: [
        {
          en: 'The small chapel adjoins the eastern wall of the castle.',
          zh: '那座小教堂紧贴着城堡的东墙。',
        },
      ],
      collocations: ['adjoin the kitchen', 'a room that adjoins', 'adjoin a garden'],
      synonyms: ['border', 'attach to', 'be next to'],
      antonyms: ['detach', 'separate'],
      frequencyRank: 15500,
      difficulty: 2,
    },
    'adjoin 是 iungo / junctus「连接·接合」根 B2 动词入口——ad-(朝向) + join-(接到一起) 把“附连”还原成“朝向旁边接上去”，学生由此抓住 ad- + jung- 的组合，再进 join / junction / rejoin / conjugal 就有共同抓手。',
    [
      '词源引文：cache 原文明写 from Anglo-Norman adjoindre < Latin adiungō，本卡 root form 取英语词干 join、lemma 回指 iungo / junctus，lang 记 other。',
      '术语边界：adjoin 强调两块空间或物体相邻且相接，常见于建筑与地图语境；与 adjacent(相邻的) 同义但词性不同，adjoin 是动词，不能说 “the room adjoins adjacent”。',
      '词频注记：frequencyRank 15500 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    JUNG_COGNATES,
    {
      surface: 'conjugal',
      pos: 'adj',
      cefr: 'C1',
      gloss: '婚姻的，夫妻的',
      decomposition: [
        prefixMorpheme('con', 'con-（一起）', '把两人绑在同一副轭上'),
        rootMorpheme('jug', 'iungo / junctus', '连接·接合', 'latin'),
        suffixMorpheme('al', '-ālis（与…有关的形容词尾）', '与婚姻或共轭有关的'),
      ],
      morphemeGloss:
        'con-(一起) + jug-(iungō「连接」与 iugum「轭」同源词干) + -al(-ālis 与…有关的)：把两个人绑在同一副轭上的 → 婚姻的、共轭的',
      mnemonic:
        '婚礼上两人共握一根缰绳，像两匹马套进同一副轭——同一副轭里的关系就是 conjugal',
      examples: [
        {
          en: 'The judge described the couple’s conjugal home as a place of mutual respect.',
          zh: '法官把这对夫妇的婚姻家庭描述为彼此尊重的场所。',
        },
      ],
      collocations: ['conjugal rights', 'conjugal life', 'conjugal duties'],
      synonyms: ['marital', 'matrimonial'],
      antonyms: ['celibate', 'nonmarital'],
      frequencyRank: 48000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 from Middle French conjugal < Latin coniugālis，由 con- + iugum「yoke」构成，本卡 root form jug 回指 iungo / junctus。',
      '术语边界：conjugal 主要用于法律、宗教与正式文体，指婚姻关系中的权利、义务与生活；与 conjugate(共轭、 conjugation 变位) 同源不同词性，conjugal 是形容词。',
      '词频注记：frequencyRank 48000 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    JUNG_COGNATES,
    {
      surface: 'rejoin',
      pos: 'v',
      cefr: 'B2',
      gloss: '再连接；重新加入',
      decomposition: [
        prefixMorpheme('re', 're-（再次）', '再次发生'),
        rootMorpheme('join', 'iungo / junctus', '连接·接合', 'other'),
      ],
      morphemeGloss:
        're-(再次) + join-(英语词干，经中古英语 rejoynen / 古法语 rejoindre)：把分开的部分再次接到一起 → 再连接、重新加入',
      mnemonic:
        '会议中途断线，主持人说“等大家 ______ 后我们继续”——断开后重新接上就是 rejoin',
      examples: [
        {
          en: 'After the fire drill, the staff will rejoin their teams in the main hall.',
          zh: '消防演练结束后，员工将在主厅重新归队。',
        },
      ],
      collocations: ['rejoin the group', 'rejoin the conversation', 'rejoin forces'],
      synonyms: ['reunite', 'reconnect', 'resume'],
      antonyms: ['separate', 'disband'],
      frequencyRank: 14500,
      difficulty: 2,
    },
    'rejoin 是 iungo / junctus「连接·接合」根 B2 动词入口——re-(再次) + join-(接到一起) 把“再连接”还原成“分开后重新接上”，学生由此抓住 re- + jung- 的方向感，再进 join / junction / adjoin / conjugal 就有共同抓手。',
    [
      '词源引文：cache 原文明写 partly from Middle French rejoin-（rejoindre 的词干，re-「again」 + joindre「to join」）与 Middle English re- + joinen，本卡 root form 取英语词干 join、lemma 回指 iungo / junctus，lang 记 other。',
      '术语边界：rejoin 既可指人重新加入群体，也可指物体重新连接；与 rejoinder(反驳、应答) 形近但词源不同，rejoinder 不是本根。',
      '词频注记：frequencyRank 14500 为起草期词频常识估计，无权威源。',
    ],
  ),
];

const JUNG_CLOZE: DraftCloze[] = [
  { wordId: 'join', sentence: 'The two clauses ______ awkwardly in the final paragraph.' },
  { wordId: 'junction', sentence: 'The map marks the ______ where the two highways meet.' },
  { wordId: 'adjoin', sentence: 'The guest room ______ the kitchen, so it is convenient for late-night snacks.' },
  { wordId: 'conjugal', sentence: 'The novelist wrote about ______ harmony after ten years of marriage.' },
  { wordId: 'rejoin', sentence: 'After the coffee break, the committee members will ______ in the same conference room.' },
];

const JUNG_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'join',
    translation: '最后那段的两个分句衔接得很生硬。',
    explanation:
      'The two clauses ______ awkwardly 要求填入一个能带宾语或作不及物连接动作的动词，语义是“两个分句被接到一起”；join-(把两部分接到一起) 正好落在句法与语义的交点，故选 join；junction 是名词“接合处”，不能直接放在主语后作谓语，adjoin 表示“附连、毗邻”，通常要求具体空间宾语，conjugal 是形容词，rejoin 虽是动词但语义为“再连接”，句中没有“曾经分开”的线索，因此唯一解是 join。',
  },
  {
    wordId: 'junction',
    translation: '地图标出了两条高速公路交汇的那个路口。',
    explanation:
      'The map marks the ______ where the two highways meet 中空位在 the 之后，必须是名词，where 从句进一步限定“两条高速相遇的点”；junct-(被连接的) + -ion(行为、结果) 即“接合处、交叉点”，故选 junction；join / adjoin / rejoin 是动词，不能作 marks 的宾语中心词，conjugal 是形容词，词性直接隔离，语义也不合“两条路相遇的点”。',
  },
  {
    wordId: 'adjoin',
    translation: '客房紧挨着厨房，所以夜里吃点东西很方便。',
    explanation:
      'The guest room ______ the kitchen 要求填入表示两块空间相邻相接的动词，so 从句给出“方便夜宵”的空间关系；ad-(朝向) + join-(接到一起) 即“附连、毗邻”，故选 adjoin；join 可以表示“连接”，但通常需要更明确的“把两部分接起来”宾语，rejoin 强调“再次连接”，句中没有断开再接的线索，junction 是名词，conjugal 是形容词，均不能充当谓语并描述房间与厨房的位置。',
  },
  {
    wordId: 'conjugal',
    translation: '这位小说家写了结婚十年后的婚姻和谐。',
    explanation:
      'wrote about ______ harmony 与 after ten years of marriage 共同锁定“婚姻关系中的和谐”，空位应填修饰 harmony 的形容词；con-(一起) + jug-(轭、连接) + -al(与…有关的) 即“婚姻的、夫妻的”，故选 conjugal；join / adjoin / rejoin 是动词，不能放在名词前作定语，junction 是名词，词性与语义都不合，且句中没有“加入、附连、再连”的动作线索。',
  },
  {
    wordId: 'rejoin',
    translation: '咖啡休息结束后，委员会成员将在同一间会议室重新会合。',
    explanation:
      'After the coffee break 与 in the same conference room 提示成员暂时离开后又要回到原处，will ______ 要求填入“重新加入、重新会合”的动词；re-(再次) + join-(接到一起) 即“再连接、重新加入”，故选 rejoin；join 只表示一般“加入”，缺少“再次”的时间线索，adjoin 表示空间毗邻，junction 是名词，conjugal 是形容词，词性与语义都不合。',
  },
];

const JUNG_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '接到一起',
      gloss: 'iungō 连接、套轭，把两部分接到一起',
      hook: '断掉的数据线重新咬合，屏幕亮起',
      words: ['join', 'rejoin'],
    },
    {
      sense: '接合处',
      gloss: 'iunctiō 连接产生的那个点或事件',
      hook: '高速路分岔前两条车道真正碰头的路口',
      words: ['junction'],
    },
    {
      sense: '朝旁边接上',
      gloss: 'adiungō 附连、毗邻',
      hook: 'extra room 贴着主卧，只隔一扇门',
      words: ['adjoin'],
    },
    {
      sense: '同一副轭',
      gloss: 'coniugālis 婚姻的、共轭的',
      hook: '婚礼上两人共握一根缰绳，像套进同一副轭',
      words: ['conjugal'],
    },
  ],
  memoryHook:
    'iungo / junctus 连接·接合：join 把两部分接到一起，junction 是接出来的那个点，adjoin 朝旁边接上，rejoin 分开后再接上，conjugal 把两人绑进同一副轭——五词都围绕“接”展开。',
  analogies: [
    'join 与 rejoin 是“接上”与“再接上”：re- 把动作重复一次，断线重连就是 rejoin。',
    'junction 与 adjoin 都来自 jung-，但一个是名词“点”，一个是动词“贴上去”。',
    'conjugal 与 conjugate 同源不同词性：conjugal 是婚姻的，conjugate 是共轭、变位。',
    'join / adjoin / rejoin 的 root form 用英语词干、lang=other，junction / conjugal 更直接保留拉丁形态、lang=latin。',
  ],
};

// ─────────────────────────── styl（στῦλος / στυλόω 石柱·支柱） ───────────────────────────

const STYL_COGNATES = ['stylus', 'peristyle', 'stylobate', 'styloid', 'stylite'] as const;

const STYL_WORDS: DraftWord[] = [
  familyWord(
    STYL_COGNATES,
    {
      surface: 'stylus',
      pos: 'n',
      cefr: 'C1',
      gloss: '尖笔，铁笔；触控笔',
      decomposition: [
        rootMorpheme('styl', 'στῦλος / στυλόω', '石柱·支柱', 'greek'),
        suffixMorpheme('us', '-us（拉丁名词尾）', '一支细柱状的工具', 'latin'),
      ],
      morphemeGloss:
        'styl-(στῦλος「石柱、支柱」的词干，经拉丁 stylus「尖桩」进入英语) + -us(拉丁名词尾)：像一根细柱的书写工具 → 尖笔、铁笔',
      mnemonic:
        '考古队员用一支细尖的铁笔在蜡板上刻字，笔杆像缩小的石柱——那支刻字笔就是 stylus',
      examples: [
        {
          en: 'The museum guide showed how a Roman scribe held a stylus over a wax tablet.',
          zh: '博物馆讲解员展示了罗马文书如何把尖笔抵在蜡板上书写。',
        },
      ],
      collocations: ['a Roman stylus', 'write with a stylus', 'a stylus and wax tablet'],
      synonyms: ['engraving tool', 'pointed pen'],
      antonyms: ['keyboard'],
      frequencyRank: 18500,
      difficulty: 2,
    },
    undefined,
    [
      '词源引文：cache 原文明写 Borrowed from Latin stylus「a stake or pale」，并注明 Probably not directly related to Greek στῦλος「a pillar」；本卡按台账 styl 根保留 styl- 回指，needs-review：若 B 核验判定 stylus 与 στῦλος 异源，应改列拉丁尖桩链或移出本根。',
      '术语边界：stylus 既指古代刻写蜡板的尖笔，也指现代触控笔；与 style(风格、样式) 同源双式词，style 更抽象，stylus 是具体工具。',
      '词频注记：frequencyRank 18500 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    STYL_COGNATES,
    {
      surface: 'peristyle',
      pos: 'n',
      cefr: 'C2',
      gloss: '周柱式；周柱廊',
      decomposition: [
        prefixMorpheme('peri', 'περί（围绕）', '环绕四周', 'greek'),
        rootMorpheme('styl', 'στῦλος / στυλόω', '石柱·支柱', 'greek'),
      ],
      morphemeGloss:
        'peri-(περί 围绕) + styl-(στῦλος 石柱、支柱)：围绕一圈的柱子 → 周柱式；四周由柱廊环绕的庭院或建筑',
      mnemonic:
        '罗马庭院四周立着一圈白柱，走在檐下像绕着一根巨大的项链——一圈柱子就是 peristyle',
      examples: [
        {
          en: 'The visitor stood in the shaded peristyle and looked up at the colonnade.',
          zh: '游客站在阴凉的周柱廊下，抬头望着那一圈柱列。',
        },
      ],
      collocations: ['a Doric peristyle', 'the peristyle of the temple', 'walk through a peristyle'],
      synonyms: ['colonnade', 'surrounding colonnade'],
      antonyms: ['an uncolonnaded court'],
      frequencyRank: 76000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 from French péristyle < Latin peristȳlum < Greek περίστυλον，由 περι-「around」 + στῦλος「pillar」构成。',
      '术语边界：peristyle 是建筑学术语，指围绕庭院或建筑四周的柱廊，也可指这样的庭院；与 periscope(潜望镜) 形近但 peri- 后接的根不同，勿串。',
      '词频注记：frequencyRank 76000 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    STYL_COGNATES,
    {
      surface: 'stylobate',
      pos: 'n',
      cefr: 'C2',
      gloss: '柱座，柱础',
      decomposition: [
        rootMorpheme('styl', 'στῦλος / στυλόω', '石柱·支柱', 'greek'),
        suffixMorpheme('bate', 'βαίνω（行走、踏）', '承托柱子的基座', 'greek'),
      ],
      morphemeGloss:
        'styl-(στῦλος 石柱) + -bate(βαίνω「行走、踏」的组合式)：柱子踏上去、立于其上的那个台基 → 柱座、柱础',
      mnemonic:
        '柱子像一排士兵站在同一条起跑线上，脚下那块平整的长石就是 ______——柱子站的“地板”就是 stylobate',
      examples: [
        {
          en: 'The archaeologists brushed sand from the stylobate beneath the fallen columns.',
          zh: '考古学家拂去倒塌柱身下方柱座上的沙土。',
        },
      ],
      collocations: ['a marble stylobate', 'the stylobate of a temple', 'columns on a stylobate'],
      synonyms: ['column base', 'crepidoma top'],
      antonyms: ['capital'],
      frequencyRank: 92000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 Borrowed from Latin stylobata < Greek στυλοβάτης，由 στῦλος「pillar」 + βαίνω「to go, to walk」构成。',
      '术语边界：stylobate 指神庙等建筑中最上层、直接承托柱身的平台，不等于整个台基 crepidoma；与 styloid(茎突的) 形近但 -oid 是“像…的”，-bate 是“踏、站”。',
      '词频注记：frequencyRank 92000 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    STYL_COGNATES,
    {
      surface: 'styloid',
      pos: 'adj',
      cefr: 'C2',
      gloss: '茎突的；细长如柱的',
      decomposition: [
        rootMorpheme('styl', 'στῦλος / στυλόω', '石柱·支柱', 'greek'),
        suffixMorpheme('oid', '-oeidēs（像…的）', '像细柱一样的', 'greek'),
      ],
      morphemeGloss:
        'styl-(στῦλος 石柱、细柱) + -oid(-oeidēs 像…的)：形状像一根细柱的 → 茎突的；细长如柱的',
      mnemonic:
        '解剖课上老师指着腕骨旁那根细细的骨性突起，说它像一根小石柱——像柱子的结构就是 styloid',
      examples: [
        {
          en: 'The radiologist noted a small styloid process extending from the temporal bone.',
          zh: '放射科医生注意到颞骨上伸出的一个细小茎突。',
        },
      ],
      collocations: ['styloid process', 'the styloid portion', 'a styloid bone'],
      synonyms: ['pillar-like', 'elongated'],
      antonyms: ['blunt', 'rounded'],
      frequencyRank: 68000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 From style or stylus + -oid「-like, resembling」，并比较 Greek στῡλοειδής；本卡 root form styl 回指 στῦλος。',
      '术语边界：styloid 主要用于解剖学，修饰 process / portion / bone，指细长如柱的突起；与 stylite(柱顶修士) 形近但 -ite 是“人”，-oid 是“像…的”。',
      '词频注记：frequencyRank 68000 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    STYL_COGNATES,
    {
      surface: 'stylite',
      pos: 'n',
      cefr: 'C2',
      gloss: '柱顶修士，柱居苦修者',
      decomposition: [
        rootMorpheme('styl', 'στῦλος / στυλόω', '石柱·支柱', 'greek'),
        suffixMorpheme('ite', '-itēs（…的人）', '住在柱顶的人', 'greek'),
      ],
      morphemeGloss:
        'styl-(στῦλος 石柱) + -ite(-itēs 与…有关的人)：以柱子为居所的苦修者 → 柱顶修士',
      mnemonic:
        '沙漠边缘的苦行者爬上一根石柱，吃睡都在柱顶，像把自己变成一根立柱——住在柱顶的人就是 stylite',
      examples: [
        {
          en: 'The hermit lived as a stylite, spending decades atop a stone pillar.',
          zh: '这位隐士以柱顶修士的方式生活，在一根石柱顶上度过了几十年。',
        },
      ],
      collocations: ['a Christian stylite', 'the stylite Simeon', 'live like a stylite'],
      synonyms: ['pillar saint', 'column-dwelling ascetic'],
      antonyms: ['urban socialite'],
      frequencyRank: 110000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 From Ecclesiastical Greek στυλίτης < στῦλος「pillar」，本卡 root form styl 回指冻结 originForm。',
      '术语边界：stylite 是宗教史术语，指在柱顶苦修的基督徒，不是普通的隐士；与 styloid(茎突的)、stylus(尖笔) 形近，抓手分别是“人、像柱、工具”。',
      '词频注记：frequencyRank 110000 为起草期词频常识估计，无权威源。',
    ],
  ),
];

const STYL_CLOZE: DraftCloze[] = [
  { wordId: 'stylus', sentence: 'The archaeologist used a fine ______ to copy the inscription on a wax tablet.' },
  { wordId: 'peristyle', sentence: 'The courtyard of the temple was surrounded by a ______ of marble columns.' },
  { wordId: 'stylobate', sentence: 'The temple rested on a broad ______ that leveled the column bases.' },
  { wordId: 'styloid', sentence: 'The surgeon pointed to the ______ process on the radius during the anatomy lecture.' },
  { wordId: 'stylite', sentence: 'The hermit lived alone on a stone ______ high above the valley.' },
];

const STYL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'stylus',
    translation: '考古学家用一支细尖的刻写笔临摹蜡板上的铭文。',
    explanation:
      'used a fine ______ to copy the inscription on a wax tablet 要求填入一种细尖的书写或刻写工具，fine 与 wax tablet 给出“尖头、可在软蜡上留下痕迹”的线索；styl-(细柱状工具) + -us(拉丁名词尾) 即“尖笔、铁笔”，故选 stylus；peristyle / stylobate / stylite 都是建筑或人物名词，不能被 a fine 修饰成书写工具，styloid 是形容词，词性与语义都不合。',
  },
  {
    wordId: 'peristyle',
    translation: '神庙的庭院四周环绕着一圈大理石柱廊。',
    explanation:
      'The courtyard … was surrounded by a ______ of marble columns 中 surrounded by 与 courtyard 共同锁定“围绕庭院的一圈柱列”，a ______ of 要求填入名词；peri-(围绕) + styl-(柱子) 即“周柱廊”，故选 peristyle；stylus 是单支尖笔，stylobate 是柱子脚下的台基，styloid 是形容词，stylite 是人，均不能被 surrounded by a … of marble columns 选中。',
  },
  {
    wordId: 'stylobate',
    translation: '神庙坐落在一块平整柱基的宽阔台座上。',
    explanation:
      'The temple rested on a broad ______ that leveled the column bases 要求填入承托柱基的平台或台座，rested on 与 leveled the column bases 给出“柱子站在上面”的空间线索；styl-(柱子) + -bate(踏、站) 即“柱座、柱础”，故选 stylobate；peristyle 是围绕庭院的柱廊，stylus 是书写工具，styloid 是形容词，stylite 是人，词性与语义都不合。',
  },
  {
    wordId: 'styloid',
    translation: '解剖课上，外科医生指着桡骨上的茎突。',
    explanation:
      'pointed to the ______ process on the radius 要求填入修饰 process 的形容词，on the radius 将语境锁进解剖结构；styl-(细柱) + -oid(像…的) 即“茎突的、细长如柱的”，故选 styloid；stylus / peristyle / stylobate / stylite 都是名词，不能放在 process 前作定语，且语义分别是工具、柱廊、台基、人，均不合解剖学搭配。',
  },
  {
    wordId: 'stylite',
    translation: '这位隐士独自住在山谷上方的一根石柱顶上。',
    explanation:
      'The hermit lived alone on a stone ______ high above the valley 要求填入一种以石柱为居所的人或结构，lived alone 与 hermit 提示苦修身份；styl-(柱子) + -ite(…的人) 即“柱顶修士”，故选 stylite；stylus 是工具，peristyle 是柱廊，stylobate 是柱座，styloid 是形容词，词性与语义都不合“住在柱顶的人”。',
  },
];

const STYL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '细柱状的刻写工具',
      gloss: 'stylus 经拉丁尖桩进入英语，像一根缩小的石柱',
      hook: '细尖刻字笔抵在蜡板上',
      words: ['stylus'],
    },
    {
      sense: '围绕一圈的柱廊',
      gloss: 'peri- 围绕 + styl- 柱',
      hook: '罗马庭院四周立着一圈白柱',
      words: ['peristyle'],
    },
    {
      sense: '柱子脚下的台基',
      gloss: 'styl- 柱 + -bate 踏、站',
      hook: '一排柱子站在同一条平整的长石上',
      words: ['stylobate'],
    },
    {
      sense: '像柱的骨性突起',
      gloss: 'styl- 柱 + -oid 像…的',
      hook: '腕骨旁那根细长的小骨突',
      words: ['styloid'],
    },
    {
      sense: '柱顶苦修者',
      gloss: 'styl- 柱 + -ite …的人',
      hook: '苦行者把石柱当房子，吃睡都在柱顶',
      words: ['stylite'],
    },
  ],
  memoryHook:
    'στῦλος / στυλόω 石柱·支柱：一支刻字笔像小石柱（stylus），一圈柱廊围着庭院（peristyle），柱子站在台基上（stylobate），骨突细长如柱（styloid），苦修者把石柱当房子（stylite）——五词都从“柱”长出来。',
  analogies: [
    'stylus 与 style 是同源双式词：stylus 是具体工具，style 是抽象的风格、样式。',
    'peristyle 与 stylobate 都是建筑词，但一个是“围柱”，一个是“柱脚台”。',
    'styloid 与 stylite 只差一个后缀方向：-oid 是“像柱”，-ite 是“柱上的人”。',
    'stylus 与 στῦλος 是否直接同源在 cache 中存疑，needs-review：本卡保留台账归根，待 B 核验。',
  ],
};

// ─────────────────────────── cyt（κύτος 细胞·腔） ───────────────────────────

const CYT_COGNATES = ['cytokine', 'cytology', 'cytoplasm', 'leukocyte', 'phagocytosis'] as const;

const CYT_WORDS: DraftWord[] = [
  familyWord(
    CYT_COGNATES,
    {
      surface: 'cytokine',
      pos: 'n',
      cefr: 'B2',
      gloss: '细胞因子',
      decomposition: [
        rootMorpheme('cyt', 'κύτος', '细胞·腔', 'greek'),
        suffixMorpheme('kine', 'κίνησις（运动）', '让细胞发生运动或反应的信号分子', 'greek'),
      ],
      morphemeGloss:
        'cyt-(κύτος 细胞、腔) + -kine(κίνησις 运动)：让细胞发生运动或反应的信号分子 → 细胞因子',
      mnemonic:
        '免疫细胞像消防队，收到一条“出动”信号就全体跑去发炎部位——那条让细胞动起来的信号就是 cytokine',
      examples: [
        {
          en: 'The fever was caused by a burst of cytokines released during the infection.',
          zh: '发热是由感染期间释放的一阵细胞因子引起的。',
        },
      ],
      collocations: ['an inflammatory cytokine', 'cytokine storm', 'release cytokines'],
      synonyms: ['cell-signaling protein', 'mediator'],
      frequencyRank: 26000,
      difficulty: 2,
    },
    'cytokine 是 κύτος「细胞·腔」根 B2 名词入口——cyt-(细胞) + -kine(运动) 把“细胞因子”还原成“让细胞动起来的信号”，学生由此抓住 cyt- = 细胞，再进 cytology / cytoplasm / leukocyte / phagocytosis 就有共同抓手。',
    [
      '词源引文：cache 原文明写 From cyto- + -kine，-kine 源自 Greek κίνησις「movement」。',
      '术语边界：cytokine 是免疫学与细胞生物学名词，指细胞分泌的信号蛋白；与 kinetic(运动的) 形近但 cytokine 的 -kine 来自 κίνησις，且 cyt- 明确指向细胞。',
      '词频注记：frequencyRank 26000 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    CYT_COGNATES,
    {
      surface: 'cytology',
      pos: 'n',
      cefr: 'C1',
      gloss: '细胞学',
      decomposition: [
        rootMorpheme('cyt', 'κύτος', '细胞·腔', 'greek'),
        suffixMorpheme('logy', '-logia（…学）', '研究细胞的学问', 'greek'),
      ],
      morphemeGloss:
        'cyt-(κύτος 细胞、腔) + -logy(-logia 学问)：研究细胞结构与功能的学问 → 细胞学',
      mnemonic:
        '实验课上全班盯着显微镜数细胞核，老师说这门课叫 ______——研究细胞的学问就是 cytology',
      examples: [
        {
          en: 'A course in cytology prepared the students for advanced work in genetics.',
          zh: '一门细胞学课程为学生日后深入学习遗传学打下了基础。',
        },
      ],
      collocations: ['plant cytology', 'modern cytology', 'a cytology laboratory'],
      synonyms: ['cell biology', 'cell science'],
      frequencyRank: 54000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 From confix cyto + logy，cyto- 注为 cell，-logy 为学问。',
      '术语边界：cytology 侧重细胞的形态与结构，cell biology 范围更广，涵盖功能与分子机制；与 ecology(生态学) 形近但 eco- 是“家宅、居住地”，不是细胞。',
      '词频注记：frequencyRank 54000 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    CYT_COGNATES,
    {
      surface: 'cytoplasm',
      pos: 'n',
      cefr: 'B2',
      gloss: '细胞质',
      decomposition: [
        rootMorpheme('cyt', 'κύτος', '细胞·腔', 'greek'),
        suffixMorpheme('plasm', 'πλάσμα（形成物、内容物）', '细胞内的内容物', 'greek'),
      ],
      morphemeGloss:
        'cyt-(κύτος 细胞、腔) + -plasm(πλάσμα 形成物、内容物)：细胞腔内的那团物质 → 细胞质',
      mnemonic:
        '细胞像一颗半透明的果冻球，核是里面的硬芯，果冻本体就是 ______——细胞里的“内容物”就是 cytoplasm',
      examples: [
        {
          en: 'The stain made the granular cytoplasm glow pink under the microscope.',
          zh: '染色让显微镜下颗粒状的细胞质泛出粉红色。',
        },
      ],
      collocations: ['the cytoplasm of a cell', 'cytoplasmic membrane', 'within the cytoplasm'],
      synonyms: ['cell sap', 'protoplasm'],
      antonyms: ['nucleus'],
      frequencyRank: 32000,
      difficulty: 2,
    },
    'cytoplasm 是 κύτος「细胞·腔」根 B2 名词入口——cyt-(细胞、腔) + -plasm(内容物) 把“细胞质”还原成“细胞腔里的内容物”，学生由此抓住 cyt- = 细胞，并与 nucleus(细胞核) 形成“核 vs 质”的对照，再进 cytokine / cytology / leukocyte / phagocytosis 就有共同抓手。',
    [
      '词源引文：cache 原文明写 Borrowed from German Zytoplasma，等价于 cyto + plasm，plasm 注为 contents of a cell。',
      '术语边界：cytoplasm 指细胞膜以内、细胞核以外的全部物质，不包括细胞核；与 cytosol(细胞溶胶，仅指液态部分) 不完全等同，教学可作 needs-review 的细分提示。',
      '词频注记：frequencyRank 32000 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    CYT_COGNATES,
    {
      surface: 'leukocyte',
      pos: 'n',
      cefr: 'C1',
      gloss: '白细胞',
      decomposition: [
        prefixMorpheme('leuko', 'λευκός（白色）', '白色', 'greek'),
        rootMorpheme('cyte', 'κύτος', '细胞·腔', 'greek'),
      ],
      morphemeGloss:
        'leuko-(λευκός 白色) + -cyte(κύτος 细胞的组合式)：白色的细胞 → 白细胞',
      mnemonic:
        '血常规报告上 WBC 一栏升高，医生说这是身体在增派“白色援军”——白细胞就是 leukocyte',
      examples: [
        {
          en: 'The blood test showed that the patient’s leukocyte count had risen sharply.',
          zh: '血检显示患者的白细胞计数急剧升高。',
        },
      ],
      collocations: ['a high leukocyte count', 'white blood leukocyte', 'leukocyte migration'],
      synonyms: ['white blood cell', 'WBC'],
      antonyms: ['erythrocyte'],
      frequencyRank: 46000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 From leuko- + -cyte，leuko- 源自希腊 λευκός「white」，-cyte 回指 κύτος「cell」。',
      '术语边界：leukocyte 是正式医学名词，等于 white blood cell；与 lymphocyte(淋巴细胞)、neutrophil(中性粒细胞) 是上下位关系，不是同义词。',
      '词频注记：frequencyRank 46000 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    CYT_COGNATES,
    {
      surface: 'phagocytosis',
      pos: 'n',
      cefr: 'C1',
      gloss: '吞噬作用',
      decomposition: [
        prefixMorpheme('phago', 'φαγεῖν（吃）', '吞噬', 'greek'),
        rootMorpheme('cyt', 'κύτος', '细胞·腔', 'greek'),
        suffixMorpheme('osis', '-ōsis（过程、状态的名词尾）', '细胞吞食的过程', 'greek'),
      ],
      morphemeGloss:
        'phago-(φαγεῖν 吃) + cyt-(κύτος 细胞) + -osis(-ōsis 过程、状态)：细胞把外来颗粒吞进去的过程 → 吞噬作用',
      mnemonic:
        '巨噬细胞像清洁车，开到细菌堆前把它们整包吞进车厢——细胞“吃饭”的过程就是 phagocytosis',
      examples: [
        {
          en: 'The macrophage used phagocytosis to clear the bacteria from the wound.',
          zh: '巨噬细胞通过吞噬作用清除了伤口中的细菌。',
        },
      ],
      collocations: ['initiate phagocytosis', 'the process of phagocytosis', 'enhance phagocytosis'],
      synonyms: ['cellular ingestion', 'engulfment'],
      frequencyRank: 62000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 From German Phagocytosis，等价于 phagocyte + osis；phago- 与 -cyte 的词素义分别对应“吃”与“细胞”。',
      '术语边界：phagocytosis 是细胞吞食固体颗粒的过程，属于胞吞的一种；与 pinocytosis(胞饮，吞液体) 相对，两者都是细胞摄取方式。',
      '词频注记：frequencyRank 62000 为起草期词频常识估计，无权威源。',
    ],
  ),
];

const CYT_CLOZE: DraftCloze[] = [
  { wordId: 'cytokine', sentence: 'The infection triggered a storm of ______ that produced fever and fatigue.' },
  { wordId: 'cytology', sentence: 'Students in ______ spent the morning identifying cell structures under the microscope.' },
  { wordId: 'cytoplasm', sentence: 'The dye stained the ______ so its granules became visible.' },
  { wordId: 'leukocyte', sentence: 'The blood test showed a rise in ______ as the body fought the infection.' },
  { wordId: 'phagocytosis', sentence: 'Under the microscope, the macrophage began ______ of the bacteria.' },
];

const CYT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'cytokine',
    translation: '感染引发了一阵细胞因子风暴，导致发热和乏力。',
    explanation:
      'The infection triggered a storm of ______ that produced fever and fatigue 中 a storm of 要求填入可大量释放、能引起全身反应的名词，fever and fatigue 是免疫信号的典型下游表现；cyt-(细胞) + -kine(运动、反应) 即“细胞因子”，故选 cytokine；cytology 是学科，cytoplasm 是细胞内物质，leukocyte 是细胞本身，phagocytosis 是过程，均不能被 a storm of 选为引发发热的信号分子。',
  },
  {
    wordId: 'cytology',
    translation: '细胞学课上的学生整个上午都在显微镜下识别细胞结构。',
    explanation:
      'Students in ______ spent the morning identifying cell structures under the microscope 中 in 之后必须是课程或学科名称，identifying cell structures 直接给出学科内容；cyt-(细胞) + -logy(学问) 即“细胞学”，故选 cytology；cytokine 是分子，cytoplasm 是物质，leukocyte 是细胞，phagocytosis 是过程，词性与语义都不能填入 Students in ____。',
  },
  {
    wordId: 'cytoplasm',
    translation: '染料染上了细胞质，使其中的颗粒变得可见。',
    explanation:
      'The dye stained the ______ so its granules became visible 要求填入细胞内可被染色、含有颗粒的物质；cyt-(细胞、腔) + -plasm(内容物) 即“细胞质”，故选 cytoplasm；cytokine 是分泌到细胞外的信号，cytology 是学科，leukocyte 是细胞整体，phagocytosis 是过程，均不能作 stained 的宾语并带有 granules。',
  },
  {
    wordId: 'leukocyte',
    translation: '血检显示，随着身体抵抗感染，白细胞数量上升。',
    explanation:
      'The blood test showed a rise in ______ as the body fought the infection 中 a rise in 要求填入可在血液中计数的细胞成分，fought the infection 给出免疫反应线索；leuk-(白色) + -cyte(细胞) 即“白细胞”，故选 leukocyte；cytokine 是信号分子，cytology 是学科，cytoplasm 是细胞内物质，phagocytosis 是过程，均不能与 a rise in 和 fought the infection 组成血检计数语境。',
  },
  {
    wordId: 'phagocytosis',
    translation: '显微镜下，巨噬细胞开始吞噬细菌。',
    explanation:
      'the macrophage began ______ of the bacteria 要求填入巨噬细胞对细菌执行的名词性过程，began … of 明确需要一个行为过程；phago-(吃) + cyt-(细胞) + -osis(过程) 即“吞噬作用”，故选 phagocytosis；cytokine 是信号，cytology 是学科，cytoplasm 是物质，leukocyte 是细胞本身，均不能被 began … of the bacteria 选为巨噬细胞正在执行的过程。',
  },
];

const CYT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '细胞运动信号',
      gloss: 'cyt- 细胞 + -kine 运动',
      hook: '免疫细胞收到“出动”信号后全体赶往发炎部位',
      words: ['cytokine'],
    },
    {
      sense: '细胞之学',
      gloss: 'cyt- 细胞 + -logy 学问',
      hook: '实验课上全班在显微镜下数细胞核',
      words: ['cytology'],
    },
    {
      sense: '细胞内容物',
      gloss: 'cyt- 细胞 + -plasm 内容物',
      hook: '细胞像半透明果冻球，果冻本体就是细胞质',
      words: ['cytoplasm'],
    },
    {
      sense: '白色细胞',
      gloss: 'leuko- 白色 + -cyte 细胞',
      hook: '血常规 WBC 一栏升高，像身体增派白色援军',
      words: ['leukocyte'],
    },
    {
      sense: '细胞吞食',
      gloss: 'phago- 吃 + cyt- 细胞 + -osis 过程',
      hook: '巨噬细胞像清洁车，把细菌整包吞进车厢',
      words: ['phagocytosis'],
    },
  ],
  memoryHook:
    'κύτος 细胞·腔：让细胞动起来的信号叫 cytokine，研究细胞的学问叫 cytology，细胞里的内容物叫 cytoplasm，白色细胞叫 leukocyte，细胞吞食的过程叫 phagocytosis——五词都从“细胞”长出来。',
  analogies: [
    'cytokine 与 cytokinesis(胞质分裂) 都含 cyto-，但前者是信号分子，后者是细胞分裂过程，勿混。',
    'cytology 与 ecology 形近但 cyt- 是细胞，eco- 是家宅、居住地。',
    'leukocyte 与 erythrocyte 是“白细胞”与“红细胞”，前缀 leuko-/erythro- 决定颜色。',
    'phagocytosis 与 pinocytosis 是“吃固体”与“喝液体”的对照，-osis 都表示过程。',
  ],
};

// ─────────────────────────── later（latus / lateris 侧身·旁侧） ───────────────────────────

const LATER_COGNATES = ['lateral', 'bilateral', 'unilateral', 'collateral', 'trilateral'] as const;

const LATER_WORDS: DraftWord[] = [
  familyWord(
    LATER_COGNATES,
    {
      surface: 'lateral',
      pos: 'adj',
      cefr: 'B1',
      gloss: '侧面的；横向的',
      decomposition: [
        rootMorpheme('later', 'latus / lateris', '侧身·旁侧', 'latin'),
        suffixMorpheme('al', '-ālis（与…有关的形容词尾）', '与某一边或侧面有关的'),
      ],
      morphemeGloss:
        'later-(latus, lateris「侧面、侧身」的词干) + -al(-ālis 与…有关的)：与某一边或侧面有关的 → 侧面的、横向的',
      mnemonic:
        '篮球教练喊“守住 ______ 防线”，队员立刻贴向边线——朝旁边那一侧展开的就是 lateral',
      examples: [
        {
          en: 'The surgeon made a lateral incision to avoid damaging the central tendon.',
          zh: '外科医生做了一道侧切口，以免损伤中央肌腱。',
        },
      ],
      collocations: ['lateral movement', 'lateral thinking', 'a lateral incision'],
      synonyms: ['sideways', 'marginal'],
      antonyms: ['central', 'median'],
      frequencyRank: 4700,
      difficulty: 1,
    },
    'lateral 是 latus / lateris「侧身·旁侧」根 B1 形容词入口——later-(侧面) + -al(与…有关的) 把“侧面的”还原成“与某一边有关的”，学生由此抓住 later- = 侧，并与 English later(迟、以后) 彻底分开，再进 bilateral / unilateral / collateral / trilateral 就有共同抓手。',
    [
      '词源引文：cache 原文明写 Borrowed from Latin laterālis「belonging to the side」，由 latus「the side or flank」 + -ālis 构成。',
      '术语边界：本根 later = latus / lateris「侧面」，与英文副词 later(迟、以后) 无关；lateral 可指空间侧面，也可指 lateral thinking(横向思维)，但核心仍是“朝旁边”。',
      '词频注记：frequencyRank 4700 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    LATER_COGNATES,
    {
      surface: 'bilateral',
      pos: 'adj',
      cefr: 'B2',
      gloss: '双边的；两侧对称的',
      decomposition: [
        prefixMorpheme('bi', 'bīnī（两个、两侧）', '分成两侧'),
        rootMorpheme('later', 'latus / lateris', '侧身·旁侧', 'latin'),
        suffixMorpheme('al', '-ālis（与…有关的形容词尾）', '与两侧有关的'),
      ],
      morphemeGloss:
        'bi-(两个、两侧) + later-(latus 侧面) + -al(与…有关的)：涉及两侧的 → 双边的、两侧对称的',
      mnemonic:
        '两国代表在长桌两边同时签字，协议一式两份、两边各执一份——两侧同时成立的就是 bilateral',
      examples: [
        {
          en: 'The two governments signed a bilateral agreement on environmental protection.',
          zh: '两国政府签署了一项环境保护双边协定。',
        },
      ],
      collocations: ['a bilateral treaty', 'bilateral trade', 'bilateral relations'],
      synonyms: ['two-sided', 'mutual'],
      antonyms: ['unilateral'],
      frequencyRank: 9800,
      difficulty: 2,
    },
    'bilateral 是 latus / lateris「侧身·旁侧」根 B2 形容词入口——bi-(两侧) + later-(侧面) + -al(与…有关的) 把“双边的”还原成“两侧都涉及”，学生由此抓住 later- 的计数用法，再进 lateral / unilateral / collateral / trilateral 就有共同抓手。',
    [
      '词源引文：cache 原文明写 From bi- + lateral，bi- 注为 two，lateral 保留 laterālis 的侧面义。',
      '术语边界：bilateral 强调双方或两侧对等参与，常见于外交、贸易与解剖；与 binary(二元的) 不同，后者强调“两种状态”，不是“两侧”。',
      '词频注记：frequencyRank 9800 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    LATER_COGNATES,
    {
      surface: 'unilateral',
      pos: 'adj',
      cefr: 'B2',
      gloss: '单方面的；单边的',
      decomposition: [
        prefixMorpheme('uni', 'ūnus（一、单）', '只有一侧'),
        rootMorpheme('later', 'latus / lateris', '侧身·旁侧', 'latin'),
        suffixMorpheme('al', '-ālis（与…有关的形容词尾）', '与一侧有关的'),
      ],
      morphemeGloss:
        'uni-(一、单) + later-(latus 侧面) + -al(与…有关的)：只由一侧做出或只涉及一侧的 → 单方面的、单边的',
      mnemonic:
        '公司没有和工会商量就直接宣布裁员，员工说这是 ______ 决定——只有一边拍板就是 unilateral',
      examples: [
        {
          en: 'The union rejected the company’s unilateral change to working hours.',
          zh: '工会拒绝了公司单方面修改工时的决定。',
        },
      ],
      collocations: ['a unilateral decision', 'unilateral action', 'unilateral declaration'],
      synonyms: ['one-sided', 'independent'],
      antonyms: ['bilateral', 'multilateral'],
      frequencyRank: 15500,
      difficulty: 2,
    },
    'unilateral 是 latus / lateris「侧身·旁侧」根 B2 形容词入口——uni-(单) + later-(侧面) + -al(与…有关的) 把“单方面的”还原成“只有一侧参与”，与 bilateral(两侧) 构成完美对照，学生由此抓住 later- 的方向感，再进 lateral / collateral / trilateral 就有共同抓手。',
    [
      '词源引文：cache 原文明写 A modern creation from Latin ūnilaterālis「one-sided」，由 ūnus「one」 + laterālis「sided, lateral」构成。',
      '术语边界：unilateral 既可以指“单方面做出的决定或行动”，也可以指“单侧的”解剖或结构；与 unilateral disarmament(单边裁军) 等政治搭配中，重点是“一方单独行动”。',
      '词频注记：frequencyRank 15500 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    LATER_COGNATES,
    {
      surface: 'collateral',
      pos: 'adj',
      cefr: 'B2',
      gloss: '并行的，附属的；担保品',
      decomposition: [
        prefixMorpheme('col', 'con-（一起，在 l 前同化为 col-）', '与主线并行'),
        rootMorpheme('later', 'latus / lateris', '侧身·旁侧', 'latin'),
        suffixMorpheme('al', '-ālis（与…有关的形容词尾）', '与侧面并行的'),
      ],
      morphemeGloss:
        'col-(con- 一起，在 l 前同化为 col-) + later-(latus 侧面) + -al(与…有关的)：与主线并排走在旁边 → 并行的、附属的；担保资产 → 附属担保品',
      mnemonic:
        '主路旁还有一条辅路，平时不抢主线，却能分担车流——和主干并排的那条就是 collateral',
      examples: [
        {
          en: 'The bank asked for collateral before approving the small-business loan.',
          zh: '银行在批准这笔小企业贷款前，要求提供担保品。',
        },
      ],
      collocations: ['collateral damage', 'pledge collateral', 'collateral branches'],
      synonyms: ['ancillary', 'parallel', 'security'],
      antonyms: ['primary', 'central'],
      frequencyRank: 12500,
      difficulty: 2,
    },
    'collateral 是 latus / lateris「侧身·旁侧」根 B2 形容词入口——col-(一起) + later-(侧面) + -al(与…有关的) 把“并行的、附属的”还原成“与主线并排走在旁边”，学生由此抓住 later- 的空间关系，再进 lateral / bilateral / unilateral / trilateral 就有共同抓手。',
    [
      '词源引文：cache 原文明写 from Medieval Latin collaterālis，由 col-「together with」(con- 的形式) + the stem of latus「side」构成，surface 分析为 col- + lateral。',
      '术语边界：collateral 有“并行的、附属的”(collateral branches) 与“担保品”(pledge collateral) 两层，两层都来自“在主线旁边起支撑作用”；与 collateral damage(附带损害) 中的 collateral 强调“非直接目标”。',
      '词频注记：frequencyRank 12500 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    LATER_COGNATES,
    {
      surface: 'trilateral',
      pos: 'adj',
      cefr: 'B2',
      gloss: '三边的；三方的',
      decomposition: [
        prefixMorpheme('tri', 'trēs（三）', '分成三侧'),
        rootMorpheme('later', 'latus / lateris', '侧身·旁侧', 'latin'),
        suffixMorpheme('al', '-ālis（与…有关的形容词尾）', '与三侧有关的'),
      ],
      morphemeGloss:
        'tri-(三) + later-(latus 侧面) + -al(与…有关的)：涉及三方或三侧的 → 三边的、三角的',
      mnemonic:
        '三个国家围着同一张圆桌谈判，桌边正好三条边——三方各占一边的就是 trilateral',
      examples: [
        {
          en: 'The ministers met for a trilateral summit on trade and security.',
          zh: '部长们举行了一场关于贸易与安全的三边峰会。',
        },
      ],
      collocations: ['a trilateral agreement', 'trilateral talks', 'trilateral cooperation'],
      synonyms: ['three-sided', 'three-party'],
      antonyms: ['bilateral', 'unilateral'],
      frequencyRank: 68000,
      difficulty: 3,
    },
    'trilateral 是 latus / lateris「侧身·旁侧」根 B2 形容词入口——tri-(三) + later-(侧面) + -al(与…有关的) 把“三边的”还原成“三方或三侧都涉及”，与 bilateral / unilateral 形成计数系列，学生由此抓住 later- 的可组合性，再进 lateral / collateral 就有共同抓手。',
    [
      '词源引文：cache 原文明写 Borrowed from New Latin trilaterālis 或 from tri- + lateral，tri- 与 -al 的构词义分别为“三”与“与…有关的”。',
      '术语边界：trilateral 指三方或三侧参与的协议、会谈与合作，也可指几何上的三边形关系；与 triangle(三角形) 不同，trilateral 更强调“三方主体”或“三侧结构”。',
      '词频注记：frequencyRank 68000 为起草期词频常识估计，无权威源。',
    ],
  ),
];

const LATER_CLOZE: DraftCloze[] = [
  { wordId: 'lateral', sentence: 'The coach told the defender to cover the ______ channel.' },
  { wordId: 'bilateral', sentence: 'The treaty required ______ disarmament before either side withdrew.' },
  { wordId: 'unilateral', sentence: 'The company made a ______ decision to close the factory.' },
  { wordId: 'collateral', sentence: 'The loan required the borrower to pledge a house as ______.' },
  { wordId: 'trilateral', sentence: 'The ministers met for a ______ summit on trade and security.' },
];

const LATER_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'lateral',
    translation: '教练告诉防守队员守住侧翼通道。',
    explanation:
      'cover the ______ channel 与 defender 共同锁定“球场或防线旁边的一条通道”，空位应填修饰 channel 的形容词；later-(侧面) + -al(与…有关的) 即“侧面的、横向的”，故选 lateral；bilateral / unilateral / collateral / trilateral 都是形容词，但分别强调“两侧、单侧、并行附属、三方”，不能被 cover the … channel 选为边路防守通道，且句中没有“两国、单方、担保、三方”的线索。',
  },
  {
    wordId: 'bilateral',
    translation: '在任何一方撤出之前，条约要求双方同步裁军。',
    explanation:
      'before either side withdrew 与 the treaty required ______ disarmament 要求填入“双方都参与”的形容词，either side 与 disarmament 构成外交对等语境；bi-(两侧) + later-(侧面) + -al(与…有关的) 即“双边的”，故选 bilateral；unilateral 表示单方面，与 either side 的双方语境冲突，trilateral 表示三方，句中只有两方，lateral 是一般“侧面的”，collateral 是“并行附属的”，均不能表达双边同步。',
  },
  {
    wordId: 'unilateral',
    translation: '公司做出了关闭工厂的单方面决定。',
    explanation:
      'The company made a ______ decision to close the factory 要求填入修饰 decision 的形容词，made … decision 与 to close the factory 提示这是公司单独拍板；uni-(单) + later-(侧面) + -al(与…有关的) 即“单方面的、单边的”，故选 unilateral；bilateral 需要双方参与，trilateral 需要三方，lateral 只表示侧面，collateral 表示附属并行，语义与“公司单方决定”不符。',
  },
  {
    wordId: 'collateral',
    translation: '这笔贷款要求借款人以一套房子作为担保品。',
    explanation:
      'The loan required the borrower to pledge a house as ______ 中 pledge a house as 明确要求填入名词性担保物，loan 与 borrower 给出金融语境；later-(侧面、支撑) + -al(与…有关的) 在金融搭配中构成“附属担保品”，故选 collateral；lateral / bilateral / unilateral / trilateral 是形容词，不能跟在 as 后作 pledge 的宾语补足语，且没有“边路、双边、单方、三方”的语义。',
  },
  {
    wordId: 'trilateral',
    translation: '部长们举行了一场关于贸易与安全的三边峰会。',
    explanation:
      'a ______ summit on trade and security 要求填入描述峰会参与方数量的形容词，ministers 与 summit 提示多方外交场合；tri-(三) + later-(侧面) + -al(与…有关的) 即“三边的、三方的”，故选 trilateral；bilateral 只涉及双方，unilateral 是单方，lateral 是“侧面的”，collateral 是“附属并行的”，语义与三方峰会不符。',
  },
];

const LATER_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '侧面本体',
      gloss: 'later-(latus 侧面) + -al(与…有关的)',
      hook: '篮球教练喊“守住侧翼”，队员立刻贴向边线',
      words: ['lateral'],
    },
    {
      sense: '两侧同时',
      gloss: 'bi-(两) + later-(侧) + -al',
      hook: '两国代表在长桌两边同时签字',
      words: ['bilateral'],
    },
    {
      sense: '只有一侧',
      gloss: 'uni-(单) + later-(侧) + -al',
      hook: '公司没商量就宣布裁员，员工说这是单方决定',
      words: ['unilateral'],
    },
    {
      sense: '并排在主线旁边',
      gloss: 'col-(一起) + later-(侧) + -al',
      hook: '主路旁的辅路分担车流，也在旁边起支撑作用',
      words: ['collateral'],
    },
    {
      sense: '三方各占一边',
      gloss: 'tri-(三) + later-(侧) + -al',
      hook: '三个国家围着同一张圆桌谈判',
      words: ['trilateral'],
    },
  ],
  memoryHook:
    'latus / lateris 侧身·旁侧：朝旁边是 lateral，两侧同时是 bilateral，只有一侧是 unilateral，与主线并排是 collateral，三方各占一边是 trilateral——前缀决定“几侧”，later- 永远是“侧”。',
  analogies: [
    'lateral 与 English later(迟、以后) 同形异源：本根 later- 来自 latus「侧面」，不是时间副词。',
    'bilateral 与 unilateral 是“两侧”与“单侧”的直接反义，外交语境最常用。',
    'collateral 与 central 都描述位置关系，但 collateral 是“旁边支撑”，不是“中心”。',
    'trilateral 与 triangle 都含 tri-，但 trilateral 强调“三方主体”，triangle 是“三条边的图形”。',
  ],
};

// ─────────────────────────── carn（caro / carnis 肉身·血肉） ───────────────────────────

const CARN_COGNATES = ['carnival', 'carnivore', 'incarnation', 'carnage', 'carnal'] as const;

const CARN_WORDS: DraftWord[] = [
  familyWord(
    CARN_COGNATES,
    {
      surface: 'carnival',
      pos: 'n',
      cefr: 'B1',
      gloss: '狂欢节；游乐场',
      decomposition: [
        rootMorpheme('carn', 'caro / carnis', '肉身·血肉', 'latin'),
        suffixMorpheme('ival', '-īvālis（与…有关的名词化尾）', '与肉食节庆有关的日子'),
      ],
      morphemeGloss:
        'carn-(carō, carnis 肉) + -ival(-īvālis 与肉食节庆有关的名词化尾)：与告别肉食或肉食节庆相关的日子 → 狂欢节',
      mnemonic:
        '大斋期前夜，人们把家里最后一顿肉吃完，再上街戴面具跳舞——“吃肉、告别肉”的节日前夜就是 carnival',
      examples: [
        {
          en: 'The city’s carnival filled the streets with drums, masks, and dancing.',
          zh: '这座城市的狂欢节让街道上充满了鼓声、面具和舞蹈。',
        },
      ],
      collocations: ['the Rio carnival', 'attend a carnival', 'carnival season'],
      synonyms: ['festival', 'revelry', 'pageant'],
      antonyms: ['fasting season'],
      frequencyRank: 7400,
      difficulty: 1,
    },
    'carnival 是 caro / carnis「肉身·血肉」根 B1 名词入口——carn-(肉) + -ival(与肉食节庆有关的名词化尾) 把“狂欢节”还原成“吃肉、告别肉的节日前夜”，学生由此抓住 carn- = 肉，再进 carnivore / incarnation / carnage / carnal 就有共同抓手。',
    [
      '词源引文：cache 原文列出三种可能：Latin carnem levāmen「meat dismissal」、Latin carnualia「meat-based country feast」或 carrus nāvālis「boat wagon; float」；本卡按台账 carn 根保留 carn- 主干，needs-review：-ival 的具体形态待 B 核验。',
      '术语边界：carnival 指大型街头节庆，也可指任何热闹的娱乐活动；与 carnival ride(游乐设施) 中的 carnival 是“游乐场”，与宗教节期的词源钩子不同。',
      '词频注记：frequencyRank 7400 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    CARN_COGNATES,
    {
      surface: 'carnivore',
      pos: 'n',
      cefr: 'B2',
      gloss: '食肉动物',
      decomposition: [
        rootMorpheme('carn', 'caro / carnis', '肉身·血肉', 'latin'),
        suffixMorpheme('vore', 'vorāre（吞食）', '以肉为食的'),
      ],
      morphemeGloss:
        'carn-(carō, carnis 肉) + -vore(vorāre 吞食)：吞食肉类的动物 → 食肉动物',
      mnemonic:
        '狮子捕到羚羊后先吃内脏，再撕开肌肉——专门“吞肉”的动物就是 carnivore',
      examples: [
        {
          en: 'The lion is a carnivore, while the gazelle is a herbivore.',
          zh: '狮子是食肉动物，而瞪羚是食草动物。',
        },
      ],
      collocations: ['an obligate carnivore', 'a large carnivore', 'carnivore species'],
      synonyms: ['meat-eater', 'predator'],
      antonyms: ['herbivore'],
      frequencyRank: 13500,
      difficulty: 2,
    },
    'carnivore 是 caro / carnis「肉身·血肉」根 B2 名词入口——carn-(肉) + -vore(吞食) 把“食肉动物”还原成“吞食肉类的动物”，学生由此抓住 carn- = 肉，并与 voracious(贪吃的) 的 vor- 连成一条“吞”的线，再进 carnival / incarnation / carnage / carnal 就有共同抓手。',
    [
      '词源引文：cache 原文明写 Borrowed from French carnivore < Latin carnivorus，动物学义由 William Whewell 于 1840 年创制。',
      '术语边界：carnivore 既指生物学上的食肉动物，也可指“食肉者”；与 predator(捕食者) 不完全等同，predator 强调捕猎行为，carnivore 强调食性。',
      '词频注记：frequencyRank 13500 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    CARN_COGNATES,
    {
      surface: 'incarnation',
      pos: 'n',
      cefr: 'B2',
      gloss: '化身；典型体现',
      decomposition: [
        prefixMorpheme('in', 'in-（进入）', '进入肉身'),
        rootMorpheme('carn', 'caro / carnis', '肉身·血肉', 'latin'),
        suffixMorpheme('ation', '-ātiō（行为、结果的名词尾）', '进入肉身的结果'),
      ],
      morphemeGloss:
        'in-(进入) + carn-(carō, carnis 肉、 flesh) + -ation(-ātiō 行为、结果的名词尾)：神灵或理念进入肉身 → 化身；具体呈现出来的形式 → 典型体现',
      mnemonic:
        '导演说这个角色是“理想父亲的 ______”，演员一出场就把抽象品质演活——抽象变具体就是 incarnation',
      examples: [
        {
          en: 'The director called this production a modern incarnation of the old fable.',
          zh: '导演称这出戏是那则古老寓言的现代化身。',
        },
      ],
      collocations: ['an incarnation of evil', 'the incarnation of Christ', 'a living incarnation'],
      synonyms: ['embodiment', 'manifestation', 'avatar'],
      antonyms: ['abstraction'],
      frequencyRank: 11200,
      difficulty: 2,
    },
    'incarnation 是 caro / carnis「肉身·血肉」根 B2 名词入口——in-(进入) + carn-(肉身) + -ation(行为、结果) 把“化身”还原成“理念进入肉身”，学生由此抓住 carn- 的“肉身”义，再进 carnival / carnivore / carnage / carnal 就有共同抓手。',
    [
      '词源引文：cache 原文明写 from Late/Ecclesiastical Latin incarnātiō，由 incarnārī「to be made flesh」构成，in- + carō「flesh」。',
      '术语边界：incarnation 既可指宗教中的“道成肉身”，也可指抽象品质的具体呈现；与 reincarnation(轮回转世) 不同，re- 表示“再次”。',
      '词频注记：frequencyRank 11200 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    CARN_COGNATES,
    {
      surface: 'carnage',
      pos: 'n',
      cefr: 'C1',
      gloss: '大屠杀，残杀',
      decomposition: [
        rootMorpheme('carn', 'caro / carnis', '肉身·血肉', 'latin'),
        suffixMorpheme('age', '-āgium / -āticum（行为、结果的名词尾）', '屠杀留下的血肉'),
      ],
      morphemeGloss:
        'carn-(carō, carnis 肉、 flesh) + -age(-āgium / -āticum 行为、结果的名词尾)：屠杀造成的遍地血肉 → 大屠杀、残杀',
      mnemonic:
        '战地记者站在泥泞的战场上，看见遍地倒下的躯体——满地“血肉”的场面就是 carnage',
      examples: [
        {
          en: 'After the battle, reporters described the valley as a scene of carnage.',
          zh: '战斗结束后，记者们把那片山谷描述为一处屠杀惨状。',
        },
      ],
      collocations: ['a scene of carnage', 'mass carnage', 'the carnage of war'],
      synonyms: ['slaughter', 'massacre', 'butchery'],
      antonyms: ['peace'],
      frequencyRank: 24500,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 Borrowed from Middle French carnage，源自 Old French charnage「flesh」或 Vulgar Latin *carnaticum「slaughter of animals」，由 Latin carnem(carō 的宾格)构成；surface 分析为 caro 的 carn- + -age。',
      '术语边界：carnage 强调屠杀后遍地尸体与血肉的惨烈场面，语义比 killing 更重；与 carnal(肉欲的) 形近但 -al 是形容词尾，-age 是结果名词尾。',
      '词频注记：frequencyRank 24500 为起草期词频常识估计，无权威源。',
    ],
  ),
  familyWord(
    CARN_COGNATES,
    {
      surface: 'carnal',
      pos: 'adj',
      cefr: 'C1',
      gloss: '肉体的；肉欲的',
      decomposition: [
        rootMorpheme('carn', 'caro / carnis', '肉身·血肉', 'latin'),
        suffixMorpheme('al', '-ālis（与…有关的形容词尾）', '与肉体有关的'),
      ],
      morphemeGloss:
        'carn-(carō, carnis 肉、 flesh) + -al(-ālis 与…有关的)：与肉体或感官欲望有关的 → 肉体的、肉欲的',
      mnemonic:
        '小说把欲望写成一团无法熄灭的火，与精神追求形成对照——只关“肉体”的那一面就是 carnal',
      examples: [
        {
          en: 'The poem contrasts carnal desire with spiritual longing.',
          zh: '这首诗把肉欲与精神渴求对照起来。',
        },
      ],
      collocations: ['carnal desire', 'carnal pleasure', 'carnal knowledge'],
      synonyms: ['bodily', 'sensual', 'fleshly'],
      antonyms: ['spiritual', 'ethereal'],
      frequencyRank: 34000,
      difficulty: 3,
    },
    undefined,
    [
      '词源引文：cache 原文明写 from Middle English carnal < Old French charnel < Late Latin carnālis「fleshy」，由 carō, carnis「meat, flesh」 + -ālis 构成。',
      '术语边界：carnal 主要指肉体欲望或感官层面的，常带贬义或与 spiritual 对举；与 carnival(狂欢节) 形近，但 -ival 是节庆名，-al 是形容词尾。',
      '词频注记：frequencyRank 34000 为起草期词频常识估计，无权威源。',
    ],
  ),
];

const CARN_CLOZE: DraftCloze[] = [
  { wordId: 'carnival', sentence: 'Every February, the city fills its streets with music for the ______.' },
  { wordId: 'carnivore', sentence: 'The zoo keeper explained that the lion is an efficient ______.' },
  { wordId: 'incarnation', sentence: 'The director called this production a modern ______ of the old fable.' },
  { wordId: 'carnage', sentence: 'After the battle, reporters described the battlefield as a scene of ______.' },
  { wordId: 'carnal', sentence: 'The poem contrasts ______ desire with spiritual longing.' },
];

const CARN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'carnival',
    translation: '每年二月，这座城市都会用音乐填满街道，迎接狂欢节。',
    explanation:
      'Every February, the city fills its streets with music for the ______ 要求填入一个会用音乐、游行和街头活动庆祝的大型节庆，for the 表明目的；carn-(肉、肉食节庆) + -ival(与节庆有关的名词化尾) 即“狂欢节”，故选 carnival；carnivore 是动物，incarnation 是化身，carnage 是屠杀场面，carnal 是形容词，词性与语义都不能被 fills its streets with music for 选中。',
  },
  {
    wordId: 'carnivore',
    translation: '动物园管理员解释说，狮子是一种高效的食肉动物。',
    explanation:
      'the lion is an efficient ______ 中 is an 要求填入可数名词，zoo keeper 与 lion 提示动物食性分类；carn-(肉) + -vore(吞食) 即“食肉动物”，故选 carnivore；carnival 是节庆，incarnation 是化身，carnage 是屠杀，carnal 是形容词，均不能被 is an … 选为狮子的生物类别。',
  },
  {
    wordId: 'incarnation',
    translation: '导演称这出戏是那则古老寓言的现代化身。',
    explanation:
      'this production a modern ______ of the old fable 中 of the old fable 要求填入“旧寓言在当下的具体呈现”，modern 与 production 提示艺术改编；carn-(肉身) + in-(进入) + -ation(结果) 即“化身”，故选 incarnation；carnival 是节庆，carnivore 是动物，carnage 是屠杀，carnal 是形容词，语义都不能表达“古老故事的现代呈现”。',
  },
  {
    wordId: 'carnage',
    translation: '战斗结束后，记者们把战场描述为一处屠杀惨状。',
    explanation:
      'After the battle 与 a scene of ______ 要求填入战斗后遍地尸体与血肉的惨烈场面，scene of 需要名词；carn-(血肉) + -age(行为、结果) 即“大屠杀、残杀”，故选 carnage；carnival 是节庆，carnivore 是动物，incarnation 是化身，carnal 是形容词，词性与语义都不能被 a scene of 选中，且“battle”只与 carnage 的屠杀结果直接呼应。',
  },
  {
    wordId: 'carnal',
    translation: '这首诗把肉欲与精神渴求对照起来。',
    explanation:
      'contrasts ______ desire with spiritual longing 要求填入与 spiritual 相对的“肉体的、感官的”形容词，desire 是被修饰的中心词；carn-(肉体) + -al(与…有关的) 即“肉欲的”，故选 carnal；carnival / carnivore / incarnation / carnage 都是名词，不能放在 desire 前作定语，且语义分别是节庆、动物、化身、屠杀，与“精神对照”无关。',
  },
];

const CARN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '吃肉、告别肉的节庆',
      gloss: 'carn- 肉 + -ival 节庆名',
      hook: '大斋期前夜吃完最后一顿肉，再上街戴面具跳舞',
      words: ['carnival'],
    },
    {
      sense: '吞肉的动物',
      gloss: 'carn- 肉 + -vore 吞食',
      hook: '狮子捕到羚羊后先吃内脏，再撕开肌肉',
      words: ['carnivore'],
    },
    {
      sense: '理念进入肉身',
      gloss: 'in- 进入 + carn- 肉身 + -ation 结果',
      hook: '演员一出场，就把“理想父亲”的抽象品质演活',
      words: ['incarnation'],
    },
    {
      sense: '遍地血肉',
      gloss: 'carn- 血肉 + -age 行为、结果',
      hook: '战地记者站在泥泞战场上，看见遍地倒下的躯体',
      words: ['carnage'],
    },
    {
      sense: '肉体欲望',
      gloss: 'carn- 肉体 + -al 与…有关的',
      hook: '小说把欲望写成无法熄灭的火，与精神追求对照',
      words: ['carnal'],
    },
  ],
  memoryHook:
    'caro / carnis 肉身·血肉：告别肉食的节日叫 carnival，吞肉的动物叫 carnivore，理念进入肉身叫 incarnation，屠杀后的血肉场面叫 carnage，只关肉体的欲望叫 carnal——五词都从“肉”长出来。',
  analogies: [
    'carnival 与 carnivore 都含 carn-，但一个是节庆，一个是动物，-ival 与 -vore 决定方向。',
    'incarnation 与 reincarnation 是“化身”与“再化身”，re- 表示轮回。',
    'carnage 与 carnal 都含 carn-，但 -age 是“血肉场面”，-al 是“肉体属性”。',
    'carn- 与 carne- 在 carnival 中同源，但 cache 对具体路径给出多种可能，needs-review。',
  ],
};

const JUNG_BATCH: BatchDraft = {
  rootId: 'jung',
  words: JUNG_WORDS,
  cloze: JUNG_CLOZE,
  clozeNotes: JUNG_CLOZE_NOTES,
  rootMemory: JUNG_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'iungo / junctus 连接·接合：连接→接合处→附连→再连→婚姻共轭。',
  },
};

const STYL_BATCH: BatchDraft = {
  rootId: 'styl',
  words: STYL_WORDS,
  cloze: STYL_CLOZE,
  clozeNotes: STYL_CLOZE_NOTES,
  rootMemory: STYL_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'στῦλος / στυλόω 石柱·支柱：尖笔→围柱→柱座→像柱→柱顶修士。',
  },
};

const CYT_BATCH: BatchDraft = {
  rootId: 'cyt',
  words: CYT_WORDS,
  cloze: CYT_CLOZE,
  clozeNotes: CYT_CLOZE_NOTES,
  rootMemory: CYT_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'κύτος 细胞·腔：运动信号→细胞学→细胞质→白细胞→吞噬作用。',
  },
};

const LATER_BATCH: BatchDraft = {
  rootId: 'later',
  words: LATER_WORDS,
  cloze: LATER_CLOZE,
  clozeNotes: LATER_CLOZE_NOTES,
  rootMemory: LATER_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'latus / lateris 侧身·旁侧：侧面→两侧→单侧→并行侧面→三侧；与英文 later(迟) 无关。',
  },
};

const CARN_BATCH: BatchDraft = {
  rootId: 'carn',
  words: CARN_WORDS,
  cloze: CARN_CLOZE,
  clozeNotes: CARN_CLOZE_NOTES,
  rootMemory: CARN_ROOT_MEMORY,
  semanticProvenance: {
    draftedBy: 'claude-draft@M4',
    draftedAt: '2026-12-08',
    note: 'caro / carnis 肉身·血肉：肉食节庆→食肉动物→进入肉身→屠杀血肉→肉体欲望。',
  },
};

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-45',
  drafts: [JUNG_BATCH, STYL_BATCH, CYT_BATCH, LATER_BATCH, CARN_BATCH],
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-08',
  note: 'D15 M4 wave-8 组起草：jung/styl/cyt/later/carn。',
};
