import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-6 组草稿 group-36：
 * hed-sweet（ἥδομαι / ἡδόμενον, ἡδύς / ἡδύτης 甘甜·惬意）·
 * hed（ἕδος / ἕδρα / ἕζομαι 坐席·安坐）·
 * lev（levare / levis 举起·减轻）· sorb（sorbeo 吸入·啜饮）·
 * scand（scando 攀登·登爬）。
 *
 * 硬边界（本组核心）：
 * - 同形异义红线：hed-sweet（Ancient Greek ἡδύς「甘甜·惬意」，词干 hedon-）与
 *   hed（Ancient Greek ἕδος / ἕδρα「坐席·安坐」，词干 hedr-/hedron-）词面同为 hed-
 *   而异源——共享池 25 按 coreImage 严格分家：hedonism/hedonist/hedonistic/
 *   anhedonia/anhedonic 归 hed-sweet（root lemma 回指 ἡδύς / ἡδονή），
 *   cathedra/polyhedron/dodecahedron/hexahedron/chair 归 hed（root lemma 回指
 *   ἕδος / ἕδρα），两族互不列 cognates、lemma 不互串。
 * - chair 为 claude-fallback：chayere ← Old French chaiere ← Latin cathedra ←
 *   Greek καθέδρα（κατά + ἕδρα），decomposition 整词回指 καθέδρα / ἕδρα
 *   （单 root 词素，不设前后缀），台账 FALLBACK_ROOTS 已登记，英语读音 +
 *   英文 Etymology 审计 PASS。
 * - sorb 第 5 词 absorption 为 claude-fallback（absorptiō ← ab + sorbeō
 *   吸入·吸收），台账 FALLBACK_ROOTS 已登记。
 * - scand 全 5 词 claude-fallback（scan/ascend/descend/transcend/condescend，
 *   依 originForm scando / scansus「攀登」补，词干 scend-/scans-；机械池 0/5），
 *   台账 FALLBACK_ROOTS 已登记。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行
 * （lines 1307–1339），pos/cefr 与台账逐词核对相等（闸门只查 surface 覆盖，
 * pos/cefr 等值由父会话独立比对器拦截，此处已自查）。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 820 词 ∪ 本组 25 词；本波 30 根全部为台账新根，
 * 本组 25 词在已落盘 820 词中均无同根词条，故各词 cognates 只取
 * 本根 5 词内的其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── hed-sweet（ἥδομαι / ἡδύς 甘甜·惬意） ───────────────────────────

const HED_SWEET_COGNATES = ['hedonism', 'hedonist', 'hedonistic', 'anhedonia', 'anhedonic'] as const;

const HED_SWEET_WORDS: DraftWord[] = [
  {
    surface: 'hedonism',
    pos: 'n',
    cefr: 'C1',
    gloss: '享乐主义；纵欲放任的人生哲学',
    decomposition: [
      {
        form: 'hedon',
        lemma: 'ἡδύς / ἡδονή',
        type: 'root',
        lang: 'greek',
        coreImage: '甘甜·惬意',
      },
      { form: 'ism', lemma: '-ismos（…主义·学说名词尾）', type: 'suffix', lang: 'greek', coreImage: '以乐为宗旨的学说' },
    ],
    morphemeGloss:
      'hedon-(希腊 ἡδονή「pleasure」，ἡδύς「甘甜·惬意」的名词化) + -ism(-ismos …主义、…学说)：把快乐当作最高善的学说 → 享乐主义；纵欲放任的人生哲学',
    mnemonic:
      '有人把人生清单写成“吃遍一条街、看遍所有演唱会”，旁人问他凭什么，他答“快乐就是最高目标”——信奉这套活法的主义，就是 hedonism',
    examples: [
      {
        en: 'The novel treats hedonism as a short-lived escape rather than a workable philosophy.',
        zh: '这部小说把享乐主义写成一种短暂的逃避，而不是一套可行的人生哲学。',
      },
    ],
    collocations: ['a philosophy of hedonism', 'the pursuit of hedonism', 'hedonism and austerity'],
    synonyms: ['pleasure-seeking', 'epicureanism', 'indulgence'],
    antonyms: ['asceticism'],
    cognates: HED_SWEET_COGNATES.filter((s) => s !== 'hedonism'),
    irregularities: [
      '词源引文：hedonism ← 现代拉丁 hedonismus ← 希腊 ἡδονή「pleasure」+ -ism；cache 原文明写 grc:ἡδονή「pleasure」+ -ism，并标 etydate=1856（1856 年入英语）。',
      '同形异义分家：本词属 ἡδύς「甘甜·惬意」族（词干 hedon-），与同组 hed（ἕδος / ἕδρα「坐席·安坐」，词干 hedr-/hedron-）词面同为 hed- 而异源，两族不互列 cognates、lemma 不互串。',
      '术语边界：hedonism 指“以快乐为最高善”的哲学立场（名词，指学说），不是单纯“爱玩”；hedonist 指信奉者，hedonistic 是其形容词，三者词性分工。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'hedonist',
    pos: 'n',
    cefr: 'C1',
    gloss: '享乐主义者',
    decomposition: [
      {
        form: 'hedon',
        lemma: 'ἡδύς / ἡδονή',
        type: 'root',
        lang: 'greek',
        coreImage: '甘甜·惬意',
      },
      { form: 'ist', lemma: '-istēs（…的人名词尾）', type: 'suffix', lang: 'greek', coreImage: '信奉快乐的人' },
    ],
    morphemeGloss:
      'hedon-(愉悦、快乐) + -ist(-istēs …的人)：把快乐当成人生目标的人 → 享乐主义者',
    mnemonic:
      '派对散场他已经在订明天的门票，嘴里还念着“下一场一定更尽兴”——永远在追下一口甜的那个人，就是 hedonist',
    examples: [
      {
        en: 'She is no hedonist; she skips dessert to be in bed by ten.',
        zh: '她可不是享乐主义者——她连甜点都不吃，十点前就上床。',
      },
    ],
    collocations: ['a committed hedonist', 'an unrepentant hedonist', 'a born hedonist'],
    synonyms: ['pleasure-seeker', 'epicure', 'indulger'],
    cognates: HED_SWEET_COGNATES.filter((s) => s !== 'hedonist'),
    irregularities: [
      '词源引文：hedonist ← 现代拉丁 hedonista ← 希腊 ἡδονή「pleasure」+ -ist（表“…的人”）；cache 原文直接给出 grc:ἡδονή + -ist 的组合。',
      '同形异义分家：属 ἡδύς「甘甜·惬意」族（hedon-），与 hed（ἕδρα 坐席）异源分家，不互列 cognates。',
      '构词辨析：-ist 表“信奉…的人”（hedonist 享乐主义者），-ism 表“…主义/学说”（hedonism），-ic 表形容词（hedonistic）；三词同干 hedon-，靠后缀分词性。',
    ],
    frequencyRank: 30000,
    difficulty: 2,
  },
  {
    surface: 'hedonistic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '享乐主义的；贪图享乐的',
    decomposition: [
      {
        form: 'hedon',
        lemma: 'ἡδύς / ἡδονή',
        type: 'root',
        lang: 'greek',
        coreImage: '甘甜·惬意',
      },
      { form: 'istic', lemma: '-istic（hedonist + -ic 形容词尾）', type: 'suffix', lang: 'greek', coreImage: '沉溺享乐的' },
    ],
    morphemeGloss:
      'hedon-(快乐) + -istic(hedonist「享乐主义者」+ -ic 的形容词尾)：像享乐主义者那样过活的 → 享乐主义的；贪图享乐的',
    mnemonic:
      '假期第一晚他就把闹钟摔进抽屉，接下来两周只做让自己舒服的事——这种从早甜到晚的过法，就是 hedonistic 的',
    examples: [
      {
        en: 'Their hedonistic road trip stretched from one music festival to the next all summer.',
        zh: '他们那趟纵情享乐的公路旅行，整个夏天从一场音乐节延伸到下一场。',
      },
    ],
    collocations: ['a hedonistic lifestyle', 'hedonistic excess', 'a hedonistic decade'],
    synonyms: ['pleasure-loving', 'indulgent', 'self-indulgent'],
    antonyms: ['ascetic'],
    cognates: HED_SWEET_COGNATES.filter((s) => s !== 'hedonistic'),
    irregularities: [
      '词源引文：hedonistic ← hedonist + -ic；cache 原文给出 hedonist + -ic 的组合，hedonist ← 希腊 ἡδονή + -ist。',
      '同形异义分家：属 ἡδύς「甘甜·惬意」族（hedon-），与 hed（ἕδρα 坐席）异源分家，不互列 cognates。',
      '语义重心：hedonistic 多含贬义色彩，形容“沉溺享乐的生活方式”（a hedonistic lifestyle），比中性的 pleasure-seeking 更强；名词 hedonism 可中性可贬。',
    ],
    frequencyRank: 35000,
    difficulty: 2,
  },
  {
    surface: 'anhedonia',
    pos: 'n',
    cefr: 'C2',
    gloss: '快感缺失（对原本愉悦的事物丧失兴趣与快感）',
    decomposition: [
      { form: 'an', lemma: 'ἀν-（无·否定）', type: 'prefix', lang: 'greek', coreImage: '无·抽掉' },
      {
        form: 'hedon',
        lemma: 'ἡδύς / ἡδονή',
        type: 'root',
        lang: 'greek',
        coreImage: '甘甜·惬意',
      },
      { form: 'ia', lemma: '-ia（症状·状态名词尾）', type: 'suffix', lang: 'greek', coreImage: '无乐的状态' },
    ],
    morphemeGloss:
      'an-(ἀν- 无、否定) + hedon-(ἡδονή 愉悦) + -ia(-ia 症状·状态名词尾)：愉悦被抽掉的状态 → 快感缺失',
    mnemonic:
      '曾经最爱的甜品摆在面前，她却尝不出任何味道，只是机械地放下勺子——那种“甜不甜都无所谓”的状态，就是 anhedonia',
    examples: [
      {
        en: 'After months of grief she struggled with anhedonia, unable to enjoy the music she once loved.',
        zh: '几个月的哀伤之后，她饱受快感缺失之苦，从前热爱的音乐也再提不起兴趣。',
      },
    ],
    collocations: ['symptoms of anhedonia', 'suffer from anhedonia', 'anhedonia and fatigue'],
    synonyms: ['pleasure loss', 'inability to feel pleasure'],
    cognates: HED_SWEET_COGNATES.filter((s) => s !== 'anhedonia'),
    irregularities: [
      '词源引文：anhedonia ← 法语 anhédonie（1896 年法国心理学家 Théodule-Armand Ribot 造词）← 希腊 ἀν-「无」+ ἡδονή「pleasure」；cache 原文还给出共同的原始印欧语根 *sweh₂d-（“甜”）。',
      '同形异义分家：否定前缀 an- + ἡδονή（ἡδύς 族），仍属“甘甜·惬意”族（hedon-），与 hed（ἕδρα 坐席）异源分家，不互列 cognates。',
      '术语边界：anhedonia 是精神病理学/心理学诊断用语，指“对原本愉悦的活动丧失兴趣与快感”，是抑郁症的常见症状之一，不是普通的“没心情”；形容词为 anhedonic。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'anhedonic',
    pos: 'adj',
    cefr: 'C2',
    gloss: '快感缺失的；丧失愉悦感受的',
    decomposition: [
      { form: 'an', lemma: 'ἀν-（无·否定）', type: 'prefix', lang: 'greek', coreImage: '无·抽掉' },
      {
        form: 'hedon',
        lemma: 'ἡδύς / ἡδονή',
        type: 'root',
        lang: 'greek',
        coreImage: '甘甜·惬意',
      },
      { form: 'ic', lemma: '-ikos（…的形容词尾）', type: 'suffix', lang: 'greek', coreImage: '无乐的' },
    ],
    morphemeGloss:
      'an-(无) + hedon-(愉悦) + -ic(-ikos …的形容词尾)：愉悦被抽掉的 → 快感缺失的',
    mnemonic:
      '朋友们在演唱会现场尖叫，他却像隔着一层玻璃，全程面无表情地坐着——快感被按了静音键的样子，就是 anhedonic',
    examples: [
      {
        en: 'The treatment slowly lifted the anhedonic fog that had dulled every afternoon.',
        zh: '治疗一点点驱散了那种快感缺失的阴霾，此前每个下午都因此黯淡无光。',
      },
    ],
    collocations: ['anhedonic symptoms', 'feel anhedonic', 'an anhedonic mood'],
    synonyms: ['pleasure-less', 'unable to enjoy'],
    cognates: HED_SWEET_COGNATES.filter((s) => s !== 'anhedonic'),
    irregularities: [
      '词源引文：anhedonic ← anhedonia（anhedon(ia)）+ -ic；cache 原文给出 anhedon(ia) + -ic 的派生。',
      '同形异义分家：仍属 ἡδύς「甘甜·惬意」族（hedon-），与 hed（ἕδρα 坐席）异源分家，不互列 cognates。',
      '构词拆分：an-(无) + hedon-(ἡδονή 愉悦) + -ic(形容词尾)，词面 a·n·hedon·ic 中 an- 与 hedon- 的边界易被误读为 a-nhed-onic，教学按 ἀν- + ἡδονή 分界。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
];

const HED_SWEET_CLOZE: DraftCloze[] = [
  {
    wordId: 'hedonism',
    sentence: 'To his parents’ dismay, their son defended ____ as a perfectly reasonable life plan.',
  },
  {
    wordId: 'hedonist',
    sentence: 'She is a confessed ____ who plans every holiday around restaurants and live music.',
  },
  {
    wordId: 'hedonistic',
    sentence: 'The ____ road trip stretched from one music festival to the next all summer long.',
  },
  {
    wordId: 'anhedonia',
    sentence: 'After the accident the doctor asked whether she had noticed any signs of ____ lately.',
  },
  {
    wordId: 'anhedonic',
    sentence: 'For weeks after the loss he felt flat and ____, unable to enjoy anything he used to love.',
  },
];

const HED_SWEET_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'hedonism',
    translation: '令父母沮丧的是，他们的儿子居然把享乐主义辩解成一种完全合理的人生规划。',
    explanation:
      'defended ____ as a perfectly reasonable life plan 中空位是 defended 的宾语、由 as a life plan 补足身份，说明它是一个可以被“辩护”的人生学说；hedon-(ἡδονή 愉悦) + -ism（…主义）即“以快乐为最高善的学说”，故选 hedonism；hedonist 是“人”、hedonistic 是形容词，都不能作 defended 的宾语，anhedonia 与 anhedonic 是“快感缺失”，与“合理的人生规划”语义相反，且 anhedonic 为形容词词性不合。',
  },
  {
    wordId: 'hedonist',
    translation: '她是个自认的享乐主义者，每次假期都围着餐厅和现场音乐来安排。',
    explanation:
      'She is a confessed ____ who plans every holiday around... 中空位在系动词 is 之后、由 who 引导的定语从句修饰，要填一个“人”；hedon-(愉悦) + -ist（…的人）即“信奉快乐至上的人”，故选 hedonist；hedonism 是学说、hedonistic 与 anhedonic 是形容词，都不能作 is 的表语来指人，anhedonia 是症状名词、不会去“安排假期”。',
  },
  {
    wordId: 'hedonistic',
    translation: '那趟纵情享乐的公路旅行，整个夏天从一场音乐节延伸到下一场。',
    explanation:
      'The ____ road trip stretched from one music festival to the next 中空位在名词 road trip 之前作定语，与“一路追着音乐节”的语境共同描述一种沉溺享乐的行程方式；hedon-(愉悦) + -istic（形容词尾）即“享乐主义的、纵情的”，故选 hedonistic；hedonism 与 hedonist 是名词、不能修饰 road trip，anhedonia 是名词、anhedonic 是“快感缺失的”，都与“追着音乐节跑”的语义相反。',
  },
  {
    wordId: 'anhedonia',
    translation: '事故之后，医生问她最近有没有注意到任何快感缺失的迹象。',
    explanation:
      'whether she had noticed any signs of ____ 中空位在 signs of 之后，与 the doctor asked 共同构成临床询问，要填一种可被“察觉迹象”的症状名词；an-(无) + hedon-(愉悦) + -ia（症状名词尾）即“快感缺失”，故选 anhedonia；hedonism 与 hedonist 是享乐义、与事故后的症状语境不合，hedonistic 与 anhedonic 是形容词、不能接在 signs of 之后，且 anhedonic 只是该症状的形容词形式而非症状名称。',
  },
  {
    wordId: 'anhedonic',
    translation: '失去亲人的几周里，他感到麻木而快感缺失，从前喜欢的事一件也提不起劲。',
    explanation:
      'he felt flat and ____, unable to enjoy anything 中空位在 felt 之后、由 and 与 flat 并列作表语，且 unable to enjoy 说明它是描述情绪状态的形容词；an-(无) + hedon-(愉悦) + -ic（形容词尾）即“快感缺失的”，故选 anhedonic；anhedonia 是名词、不能与 flat 并列，hedonism 与 hedonist 是名词、hedonistic 是“享乐的”，都与“unable to enjoy anything”的语义相反。',
  },
];

const HED_SWEET_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '愉悦·快乐',
      gloss: 'ἡδονή「pleasure」：ἡδύς 的动作名词，一切 hedon- 词的语义原点',
      hook: '甜品入口那一瞬的满足',
      words: ['hedonism', 'hedonist', 'hedonistic'],
    },
    {
      sense: '享乐主义（学说）',
      gloss: 'hedon- + -ism：把快乐当作最高善的哲学立场',
      hook: '儿子把“人生清单”写成吃遍一条街',
      words: ['hedonism'],
    },
    {
      sense: '快感缺失（症状）',
      gloss: 'ἀν- + ἡδονή + -ia / -ic：愉悦被抽掉的病名与表现',
      hook: '最爱的甜品摆在面前却尝不出甜',
      words: ['anhedonia', 'anhedonic'],
    },
  ],
  memoryHook:
    'ἡδύς / ἡδονή「甘甜·惬意」：hedon- 是“甜与乐”的词干——hedonism 是把乐当成主义，hedonist 是把乐当成活法的人，hedonistic 是这种活法的样子，anhedonia 是 an- 把乐抽走，anhedonic 是抽走之后的样子。同组 hed（ἕδρα 坐席）与此异源，分家不混。',
  analogies: [
    'hedonism 与 hedonist 是“主义”与“人”：-ism 造学说，-ist 造信奉者，同一 hedon-，后缀决定它是理念还是身份。',
    'hedonistic 与 anhedonic 是 hedon- 的正反两面：-istic 是“往乐里沉”，an- 是“把乐拿掉”，一个过度、一个全无。',
    'anhedonia 与 anhedonic 是“病名”与“病容”：-ia 名词是症状本身，-ic 形容词是它在人身上呈现的样子。',
  ],
};

// ─────────────────────────── hed（ἕδος / ἕδρα / ἕζομαι 坐席·安坐） ───────────────────────────

const HED_COGNATES = ['cathedra', 'polyhedron', 'dodecahedron', 'hexahedron', 'chair'] as const;

const HED_WORDS: DraftWord[] = [
  {
    surface: 'cathedra',
    pos: 'n',
    cefr: 'C2',
    gloss: '讲席；主教宝座（象征权威的职位）',
    decomposition: [
      { form: 'cat', lemma: 'κατά（向下）', type: 'prefix', lang: 'greek', coreImage: '向下·就座' },
      {
        form: 'hedr',
        lemma: 'ἕδος / ἕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '坐席·安坐',
      },
      { form: 'a', lemma: '-a（阴性名词尾，καθέδρα 经拉丁 cathedra）', type: 'suffix', lang: 'greek', coreImage: '那张坐席' },
    ],
    morphemeGloss:
      'cat-(κατά「down」向下，τ 在 ἕδρα 前同化为 θ，经拉丁 cathedra 作 cat-) + hedr-(ἕδρα 坐席) + -a(阴性名词尾)：向下一坐的那张席位 → 讲席；主教宝座',
    mnemonic:
      '教授踩上讲席、翻开讲义，整间教室的声音瞬间静下来——那个“坐着发话”的高台，就是 cathedra',
    examples: [
      {
        en: 'The newly appointed professor took the cathedra and opened the term’s first lecture.',
        zh: '新任教授登上讲席，开始了本学期的第一讲。',
      },
    ],
    collocations: ['the cathedra of a professor', 'a bishop’s cathedra', 'speak from the cathedra'],
    synonyms: ['lectern', 'professorial chair', 'bishop’s throne'],
    cognates: HED_COGNATES.filter((s) => s !== 'cathedra'),
    irregularities: [
      '词源引文：cathedra ← 拉丁 cathedra「seat（座位）」← 希腊 καθέδρα「chair of a teacher, throne（师席、宝座）」← κατά「down」+ ἕδρα「seat」；cache 原文并列其双重词 doublet：chair、chaise。',
      '同形异义分家：本词属 ἕδος / ἕδρα「坐席·安坐」族（词干 hedr-/hedron-），与 hed-sweet（ἡδύς「甘甜·惬意」，词干 hedon-）词面同为 hed- 而异源，两族不互列 cognates、lemma 不互串。',
      '术语边界：cathedra 字面“坐席”，引申为“教授讲席、主教宝座”等权威职位；习语 ex cathedra（“以权威口吻、以正式身份”）即由此而来，教学按正式书面层级处理。',
    ],
    frequencyRank: 50000,
    difficulty: 3,
  },
  {
    surface: 'polyhedron',
    pos: 'n',
    cefr: 'C1',
    gloss: '多面体（由平面多边形围成的立体）',
    decomposition: [
      { form: 'poly', lemma: 'πολυ-（多）', type: 'prefix', lang: 'greek', coreImage: '许多' },
      {
        form: 'hedr',
        lemma: 'ἕδος / ἕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '坐席·安坐',
      },
      { form: 'on', lemma: '-on（中性名词尾，经新拉丁 -edron / -hedron）', type: 'suffix', lang: 'greek', coreImage: '围成的面' },
    ],
    morphemeGloss:
      'poly-(πολυ-「many」多) + hedr-(ἕδρα 坐席，几何中引申为多面体的“面”) + -on(中性名词尾)：由许多面围成的立体 → 多面体',
    mnemonic:
      '宝石匠把一块原石切成十几个反光的面，每一面都是一块 hedron(坐席→面)——许多面围成的立体，就是 polyhedron',
    examples: [
      {
        en: 'The sculptor’s latest work is a bronze polyhedron whose faces cast shifting shadows.',
        zh: '雕塑家的最新作品是一尊铜制多面体，各个面投下不断变换的影子。',
      },
    ],
    collocations: ['a convex polyhedron', 'a regular polyhedron', 'the faces of a polyhedron'],
    synonyms: ['many-sided solid', 'polygonal solid'],
    cognates: HED_COGNATES.filter((s) => s !== 'polyhedron'),
    irregularities: [
      '词源引文：polyhedron ← 新拉丁 polyedron ← 希腊 πολύεδρος「having many seats（有许多面的）」← πολυ-「many」+ ἕδρα「seat」；cache 原文注明英语表层构词为 poly- + -hedron，并比较法语 polyèdre。',
      '同形异义分家：属 ἕδρα「坐席」族（hedr-），几何中 ἕδρα 从“坐席”引申为多面体的“面”；与 hed-sweet（ἡδύς 甘甜）异源分家，不互列 cognates。',
      '术语边界：polyhedron 是“多面体”的统称（平面多边形围成的立体），不是“多边形”（polygon ← γωνία 角）；面数由前缀 poly-/dodeca-/hexa- 等标明。',
    ],
    frequencyRank: 45000,
    difficulty: 2,
  },
  {
    surface: 'dodecahedron',
    pos: 'n',
    cefr: 'C2',
    gloss: '十二面体',
    decomposition: [
      { form: 'dodeca', lemma: 'δωδεκα-（十二）', type: 'prefix', lang: 'greek', coreImage: '十二' },
      {
        form: 'hedr',
        lemma: 'ἕδος / ἕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '坐席·安坐',
      },
      { form: 'on', lemma: '-on（中性名词尾，经新拉丁 -edron / -hedron）', type: 'suffix', lang: 'greek', coreImage: '围成的面' },
    ],
    morphemeGloss:
      'dodeca-(δωδεκα-「twelve」十二) + hedr-(ἕδρα 坐席→面) + -on(中性名词尾)：由十二个面围成的立体 → 十二面体',
    mnemonic:
      '足球表面那些正五边形皮块拼出的立体，恰好是十二个面——十二个 hedron(面) 圈起来的，就是 dodecahedron',
    examples: [
      {
        en: 'For the geometry lesson the teacher built a cardboard dodecahedron from twelve congruent pentagons.',
        zh: '为了那节几何课，老师用十二个全等的正五边形折了一个纸板十二面体。',
      },
    ],
    collocations: ['a regular dodecahedron', 'build a dodecahedron', 'the twelve faces of a dodecahedron'],
    synonyms: ['twelve-sided solid'],
    cognates: HED_COGNATES.filter((s) => s !== 'dodecahedron'),
    irregularities: [
      '词源引文：dodecahedron ← 希腊 δωδεκάεδρον；cache 原文注明英语表层构词等价于 dodeca- + -hedron（十二 + 面）。',
      '同形异义分家：属 ἕδρα「坐席→面」族（hedr-），与 hed-sweet（ἡδύς 甘甜）异源分家，不互列 cognates。',
      '术语边界：正十二面体（regular dodecahedron）是五个柏拉图立体之一，由 12 个正五边形围成；普通 dodecahedron 可泛指任意十二面体。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
  {
    surface: 'hexahedron',
    pos: 'n',
    cefr: 'C1',
    gloss: '六面体（立方体即其一例）',
    decomposition: [
      { form: 'hexa', lemma: 'ἑξα-（六）', type: 'prefix', lang: 'greek', coreImage: '六' },
      {
        form: 'hedr',
        lemma: 'ἕδος / ἕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '坐席·安坐',
      },
      { form: 'on', lemma: '-on（中性名词尾，经新拉丁 -edron / -hedron）', type: 'suffix', lang: 'greek', coreImage: '围成的面' },
    ],
    morphemeGloss:
      'hexa-(ἑξα-「six」六) + hedr-(ἕδρα 坐席→面) + -on(中性名词尾)：由六个面围成的立体 → 六面体',
    mnemonic:
      '骰子六个面、六种点数，随便一掷都是同一个立体——六个 hedron(面) 拼成的，就是 hexahedron',
    examples: [
      {
        en: 'Each window of the pavilion is a glass hexahedron that catches the afternoon light.',
        zh: '展馆的每一扇窗都是一个玻璃六面体，承接下午的光线。',
      },
    ],
    collocations: ['a regular hexahedron', 'the hexahedron has six faces', 'a glass hexahedron'],
    synonyms: ['six-sided solid'],
    cognates: HED_COGNATES.filter((s) => s !== 'hexahedron'),
    irregularities: [
      '词源引文：hexahedron ← 构词复合 hexa + hedron；cache 原文给出 confix hexa + hedron 的组合，并注明与 sexahedron 互为部分双重词。',
      '同形异义分家：属 ἕδρα「坐席→面」族（hedr-），与 hed-sweet（ἡδύς 甘甜）异源分家，不互列 cognates。',
      '术语边界：hexahedron 泛指六面体，其中正六面体即立方体 cube（五个柏拉图立体之一）；教学以 cube 作 hexahedron 的具体例子。',
    ],
    frequencyRank: 80000,
    difficulty: 3,
  },
  {
    surface: 'chair',
    pos: 'n',
    cefr: 'A2',
    gloss: '椅子；（会议、系所的）主席席位',
    decomposition: [
      {
        form: 'chair',
        lemma: 'καθέδρα / ἕδρα',
        type: 'root',
        lang: 'greek',
        coreImage: '坐席·安坐',
      },
    ],
    morphemeGloss:
      '整词回指 καθέδρα / ἕδρα：Middle English chayere ← Old French chaiere ← Latin cathedra「seat」← Greek καθέδρα（κατά 向下 + ἕδρα 坐席）——一路都是“坐的东西” → 椅子',
    mnemonic:
      '会议室里其他人还站着，她拉开桌首那把椅子坐下，全场才跟着落座——坐下去的那件日常家具，就是 chair',
    examples: [
      {
        en: 'He pulled up a chair and stayed to help us finish the repairs.',
        zh: '他拉过一把椅子坐下，留下来帮我们把修理的活儿干完。',
      },
    ],
    collocations: ['a wooden chair', 'pull up a chair', 'the chair of the department'],
    synonyms: ['seat', 'stool'],
    cognates: HED_COGNATES.filter((s) => s !== 'chair'),
    irregularities: [
      'root-teaching-required：chair 是 hed（ἕδος / ἕδρα「坐席·安坐」）根 A2 教学锚点——最普通的“椅子”经 chayere ← Old French chaiere ← Latin cathedra ← Greek καθέδρα（κατά 向下 + ἕδρα 坐席）一路回到“坐的东西”，学生由此知道日常 chair 与书面 cathedra、几何 -hedron 同出一根，再学 -hedron 家族就有共同抓手。',
      'fallback 登记：本词 origin=claude-fallback——共享池 25 按 coreImage 分流，hedon- 系归 hed-sweet，坐·安坐义池内仅 cathedra/polyhedron/dodecahedron/hexahedron 4 词（octahedron/sanhedrin 证据前审无 English Etymology+IPA 废弃），缺口 1 词由 Claude 依 originForm hedra「坐席」补 chair，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。',
      '词源链与拆解：cache 原文给出 chair ← 中古英语 chayere ← 古法语 chaiere/chaire ← 拉丁 cathedra「seat」← 希腊 καθέδρα ← κατά「down」+ ἕδρα「seat」，并注明 chair 与 cathedra、chaise 互为 doublet；故 decomposition 整词回指 καθέδρα / ἕδρα（单 root 词素，不设前后缀）。',
      '多义注记：chair 名词主干为“椅子”，第二名词义为“（会议、系所的）主席席位/主席”（the chair of the department）；动词 chair 意为“主持”。台账 pos=n，取“椅子”为主释，主席义作次常用名词义。',
      '同形异义分家：本词属 ἕδρα「坐席」族，与 hed-sweet（ἡδύς 甘甜，hedonism 等）异源，不互列 cognates。',
    ],
    frequencyRank: 500,
    difficulty: 1,
  },
];

const HED_CLOZE: DraftCloze[] = [
  {
    wordId: 'cathedra',
    sentence: 'In the great hall the visiting scholar spoke from the university’s oldest ____, a ceremonial carved seat raised behind the lectern.',
  },
  {
    wordId: 'polyhedron',
    sentence: 'The jeweller cut the crystal so that light would bounce off every face of the ____.',
  },
  {
    wordId: 'dodecahedron',
    sentence: 'From twelve identical pentagons the students folded a cardboard ____ for their geometry project.',
  },
  {
    wordId: 'hexahedron',
    sentence: 'A cube is simply the regular ____, with six equal square faces.',
  },
  {
    wordId: 'chair',
    sentence: 'He pulled a ____ closer to the fireplace and kept reading until the embers died.',
  },
];

const HED_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'cathedra',
    translation: '在大礼堂里，来访学者在该大学最古老的讲席上发言，那是一把置于讲台后方、被抬高的礼仪性雕花木座。',
    explanation:
      'spoke from the university’s oldest ____ , a ceremonial carved seat raised behind the lectern 中空位是 spoke from 的宾语，后置同位语说明它是一件置于讲台后的“礼仪性座位”，且属 university（大学）语境；cat(κατά 向下) + hedr(ἕδρα 坐席) + -a(名词尾) 即“坐席”，大学里引申为“讲席”，故选 cathedra；polyhedron / dodecahedron / hexahedron 是几何多面体、不会被学者“在…上发言”，chair 是日常可搬动的家具、与 ceremonial（礼仪性）和 raised（抬高的）的庄重描述不符。',
  },
  {
    wordId: 'polyhedron',
    translation: '珠宝匠把水晶切成许多反光的面，好让光线从这个多面体的每一面弹开。',
    explanation:
      'light would bounce off every face of the ____ 中空位是 of 的宾语，every face 说明它是一个有许多面的立体；poly-(πολυ- 多) + hedr(ἕδρα 坐席→面) + -on(名词尾) 即“多面体”，故选 polyhedron；dodecahedron 与 hexahedron 分别限定为十二面与六面、不会被表述为 every face 这种泛指多面，cathedra 是讲席、chair 是椅子，都不是可被切出许多反光面的立体。',
  },
  {
    wordId: 'dodecahedron',
    translation: '学生们用十二个完全相同的正五边形，为几何课项目折出一个纸板十二面体。',
    explanation:
      'From twelve identical pentagons the students folded a cardboard ____ 中空位是 folded 的宾语，twelve identical pentagons 直接给出面数与面形；dodeca-(δωδεκα- 十二) + hedr(ἕδρα 面) + -on(名词尾) 即“十二面体”，故选 dodecahedron；polyhedron 是统称、不点明十二这个数，hexahedron 是六面体与 twelve 冲突，cathedra 与 chair 是座位、不能由纸板折成多面体。',
  },
  {
    wordId: 'hexahedron',
    translation: '正方体不过是正六面体，六个面都是全等的正方形。',
    explanation:
      'A cube is simply the regular ____ , with six equal square faces 中空位是 is 的表语、由 with six equal square faces 定义，直接点出六个全等正方形面；hexa-(ἑξα- 六) + hedr(ἕδρα 面) + -on(名词尾) 即“六面体”，故选 hexahedron；dodecahedron 是十二面体、与 six 冲突，polyhedron 是统称而非 cube 的等值定义，cathedra 与 chair 是座位、与几何定义无关。',
  },
  {
    wordId: 'chair',
    translation: '他把一把椅子拉到壁炉边，一直读到炉火只剩灰烬。',
    explanation:
      'He pulled a ____ closer to the fireplace and kept reading 中空位是 pulled 的宾语、被 closer to the fireplace 移动，说明它是一件可搬动的坐具；日常“坐的东西”即 chair，故选 chair；cathedra 是固定于讲堂或主教座堂的权威之座、不会被随意“拉到”炉边，polyhedron / dodecahedron / hexahedron 是立体几何体、根本不能坐。',
  },
];

const HED_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '坐席·宝座',
      gloss: 'ἕδρα「seat」：可供坐下的正式席位，大学里引申为讲席',
      hook: '讲台后那把雕花高背木座',
      words: ['cathedra'],
    },
    {
      sense: '多面·立体',
      gloss: 'ἕδρα 从“坐席”引申为多面体的“面”：poly- 多、dodeca- 十二、hexa- 六',
      hook: '钻石切出的每一个反光面',
      words: ['polyhedron', 'dodecahedron', 'hexahedron'],
    },
    {
      sense: '坐具（日常）',
      gloss: 'καθέδρα → cathedra → chayere → chair：坐的东西',
      hook: '拉到炉边的那把木椅',
      words: ['chair'],
    },
  ],
  memoryHook:
    'ἕδος / ἕδρα / ἕζομαι「坐席·安坐」：hedr- 是“坐”的词干——cathedra 是坐的权威之席，polyhedron 是许多 hedron(面) 围成的立体，dodecahedron 十二面、hexahedron 六面，chair 是最日常的那把坐具。同组 hed-sweet（ἡδύς 甘甜）与此异源，分家不混。',
  analogies: [
    'cathedra 与 chair 是同一张“坐席”的两副面孔：拉丁希腊的书面 cathedra（讲席、宝座）与古法语传下来的日常 chair（椅子），cache 注明二者互为 doublet。',
    'polyhedron 与 chair 把 ἕδρα 拉向两极：几何里“面”是抽象的 hedron，家具里“坐处”是具体的 chair，中文靠“面”与“座”两字记住这层引申。',
    '-hedron 三兄弟只差前缀：poly-（多）、dodeca-（十二）、hexa-（六），hedron 一律是“面”。',
  ],
};

// ─────────────────────────── lev（levare / levis 举起·减轻） ───────────────────────────

const LEV_COGNATES = ['elevate', 'alleviate', 'lever', 'leverage', 'levitate'] as const;

const LEV_WORDS: DraftWord[] = [
  {
    surface: 'elevate',
    pos: 'v',
    cefr: 'B2',
    gloss: '提高，提升；提拔',
    decomposition: [
      { form: 'e', lemma: 'ex-（ē- 向上·向外）', type: 'prefix', lang: 'latin', coreImage: '向上·向外' },
      {
        form: 'lev',
        lemma: 'levare / levis',
        type: 'root',
        lang: 'latin',
        coreImage: '举起·减轻',
      },
      { form: 'ate', lemma: '-āre（动词尾）', type: 'suffix', lang: 'latin', coreImage: '使之举起' },
    ],
    morphemeGloss:
      'e-(ex- 的 ē- 变体，向上、向外) + lev-(levō「to raise, lift up」举起) + -ate(-āre 动词尾)：使…向上举 → 提高，提升；提拔',
    mnemonic:
      '建筑工地上升降机把一桶水泥从地面稳稳送上去——让什么 e(向上) lev(举) 起来，就是 elevate',
    examples: [
      {
        en: 'The new policy aims to elevate basic reading standards across every county school.',
        zh: '新政策的目标是提升全县每一所学校的阅读基本标准。',
      },
    ],
    collocations: ['elevate the discussion', 'elevate to the rank of', 'elevate a platform'],
    synonyms: ['raise', 'lift', 'promote'],
    antonyms: ['lower'],
    cognates: LEV_COGNATES.filter((s) => s !== 'elevate'),
    irregularities: [
      'root-teaching-required：elevate 是 levare / levis「举起·减轻」根 B2 教学锚点——e-(ex- ē- 向上) + lev-(举) + -ate(动词尾) 把“提高、提拔”还原成“使…向上举”，学生由此抓住 lev- = 举，再进 alleviate(减轻) / lever(杠杆) / leverage(杠杆作用) / levitate(悬浮) 就有共同抓手。',
      '词源引文：elevate ← 中古英语 elevaten ← 盎格鲁-法语 elevat- ← 拉丁 ēlevātus，ēlevō 的完成时被动分词；cache 原文明写 ēlevō = ex-(ē-「out, up」) + levō「to raise, lift up」。',
      '语义重心：elevate 既指物理“升高”（elevate the platform），也指抽象“提升、提拔”（elevate the discussion / elevate her to manager）；正式程度高于 raise。',
    ],
    frequencyRank: 3000,
    difficulty: 2,
  },
  {
    surface: 'alleviate',
    pos: 'v',
    cefr: 'C1',
    gloss: '减轻，缓和（痛苦、负担、问题）',
    decomposition: [
      { form: 'al', lemma: 'ad-（同化为 al-，向…·使…）', type: 'prefix', lang: 'latin', coreImage: '向…·使…' },
      {
        form: 'lev',
        lemma: 'levare / levis',
        type: 'root',
        lang: 'latin',
        coreImage: '举起·减轻',
      },
      { form: 'iate', lemma: '-iāre（alleviō 动词尾）', type: 'suffix', lang: 'latin', coreImage: '使之变轻' },
    ],
    morphemeGloss:
      'al-(ad- 在 l 前同化，向…·使…) + lev-(levis「light」轻、levāre「to lighten」使轻) + -iate(-iāre 动词尾)：使…变轻 → 减轻，缓和',
    mnemonic:
      '护士把热水袋敷在她肿起的脚踝上，疼痛一点点退下去——al(向…) lev(轻) 让痛变轻，就是 alleviate',
    examples: [
      {
        en: 'Planting trees along the canal should alleviate the summer flooding in the valley.',
        zh: '沿运河植树应当能减轻山谷夏季的洪涝。',
      },
    ],
    collocations: ['alleviate poverty', 'alleviate suffering', 'alleviate the pressure'],
    synonyms: ['relieve', 'ease', 'mitigate'],
    antonyms: ['aggravate', 'worsen'],
    cognates: LEV_COGNATES.filter((s) => s !== 'alleviate'),
    irregularities: [
      '词源引文：alleviate ← 拉丁 alleviātus，alleviō / alleviāre「to lighten; to alleviate（使变轻；减轻）」的完成时被动分词；cache 原文注明表层构词 al- + levis 的 lev- + i- + -ate。',
      '构词拆分：ad-「向…」在 l 前同化为 al-（alleviō = ad- + levō），故词面 all- 而非 ad-；root 仍为 lev-，与 elevate 同干。',
      '语义重心：alleviate 是“使（痛苦、负担、问题）变轻”，宾语常为 suffering / poverty / pressure / flooding；比 relieve 更书面，比 solve 弱（只减轻、未必解决）。',
    ],
    frequencyRank: 8000,
    difficulty: 2,
  },
  {
    surface: 'lever',
    pos: 'n',
    cefr: 'B1',
    gloss: '杠杆；（用来撬动局面的）手段',
    decomposition: [
      {
        form: 'lev',
        lemma: 'levare / levis',
        type: 'root',
        lang: 'latin',
        coreImage: '举起·减轻',
      },
      { form: 'er', lemma: '-ātor（…的器具/人名词尾，经古法语 -eor / -er）', type: 'suffix', lang: 'latin', coreImage: '举起之具' },
    ],
    morphemeGloss:
      'lev-(levō「to raise」举起) + -er(-ātor 表器具的名词尾，经古法语 leveor)：用来举起重物的器具 → 杠杆；引申为撬动局面的手段',
    mnemonic:
      '修车师傅把铁棍插进轮胎底下，轻轻一压车身就抬起来了——那根用轻撬重的棍子，就是 lever',
    examples: [
      {
        en: 'She used a lever to pry the stone slab off the buried well.',
        zh: '她用一根撬棍把石板从那口被掩埋的井上撬开。',
      },
    ],
    collocations: ['a lever arm', 'pull the lever', 'use a lever to lift'],
    synonyms: ['crowbar', 'bar', 'means'],
    cognates: LEV_COGNATES.filter((s) => s !== 'lever'),
    irregularities: [
      'root-teaching-required：lever 是 levare / levis「举起」根 B1 教学锚点——lev-(举) + -er(-ātor 器具名词尾) 把“杠杆”还原成“举起重物的器具”，学生由此记住 lev- = 举，再进 elevate / alleviate / leverage / levitate 就有共同抓手。',
      '词源引文：lever ← 中古英语 lever / levore ← 古法语 leveor「a lifter, lever」← 拉丁 levātor「a lifter」← levō「to raise」；cache 原文给出 levator 为双重词，并在首段标注共同原始印欧语根 *h₁lengʷʰ-。',
      '词性注记：lever 名词既指机械“杠杆”，也引申为“施加影响的手段/筹码”；动词 lever 意为“用杠杆撬起、施加影响”，常与 up 连用。台账 pos=n，取名词主干。',
    ],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'leverage',
    pos: 'n',
    cefr: 'B2',
    gloss: '杠杆作用；影响力，可借之势',
    decomposition: [
      {
        form: 'lev',
        lemma: 'levare / levis',
        type: 'root',
        lang: 'latin',
        coreImage: '举起·减轻',
      },
      { form: 'er', lemma: '-ātor（杠杆，同 lever）', type: 'suffix', lang: 'latin', coreImage: '杠杆' },
      { form: 'age', lemma: '-āgium（状态·总称名词尾）', type: 'suffix', lang: 'latin', coreImage: '以小撬大的力' },
    ],
    morphemeGloss:
      'lev-(举、以小撬大) + -er(杠杆) + -age(-āgium 状态·总称名词尾)：以小撬大的那种作用 → 杠杆作用；由此获得的影响力、可借之势',
    mnemonic:
      '她拿着三家 offer 回到谈判桌，只一句话就把薪资谈了上去——手里那根能撬动对方的筹码，就是 leverage',
    examples: [
      {
        en: 'The union planned to leverage its strike fund to win a shorter shift.',
        zh: '工会打算动用罢工基金这一筹码，争取缩短轮班时长。',
      },
    ],
    collocations: ['financial leverage', 'leverage one’s position', 'gain leverage in negotiations'],
    synonyms: ['influence', 'advantage', 'clout'],
    cognates: LEV_COGNATES.filter((s) => s !== 'leverage'),
    irregularities: [
      'root-teaching-required：leverage 是 levare / levis「举起」根 B2 教学锚点——lev-(举) + -er(杠杆) + -age(总称名词尾) 把“杠杆作用、影响力”还原成“以小撬大的那种力”，学生由此把 leverage 与 lever(杠杆) 绑在同一意象上，再进 elevate / alleviate / levitate 就有共同抓手。',
      '词源引文：leverage ← lever + -age；cache 原文注明动词义 likely comes from martial arts/judo usage（借对方的体重、身高、重心使其失去平衡），后泛化为“利用优势施加影响”。',
      '语义重心：leverage 名词指“杠杆作用/可借之势”（financial leverage 金融杠杆、gain leverage in negotiations），动词指“利用…撬动”（leverage one’s position）；含“以小博大”这层以轻撬重的核心。',
    ],
    frequencyRank: 6000,
    difficulty: 2,
  },
  {
    surface: 'levitate',
    pos: 'v',
    cefr: 'C1',
    gloss: '悬浮，漂浮（仿佛不受重力）',
    decomposition: [
      {
        form: 'lev',
        lemma: 'levare / levis',
        type: 'root',
        lang: 'latin',
        coreImage: '举起·减轻',
      },
      { form: 'itate', lemma: '-itāre（levitō「变轻而升」动词尾）', type: 'suffix', lang: 'latin', coreImage: '变得轻而上升' },
    ],
    morphemeGloss:
      'lev-(levis「light」轻的) + -itate(-itāre 意动动词尾，levitō「to have one’s motion directed upward」的词尾经英语 -ate)：变得像没有重量一样向上升 → 悬浮，漂浮',
    mnemonic:
      '魔术师让助手躺在板子上缓缓升起，观众席一片抽气——人被 lev(举) 得像没有重量一样飘着，就是 levitate',
    examples: [
      {
        en: 'On stage the illusion made it look as if the singer could levitate above the floor.',
        zh: '舞台上那个幻术让歌手看上去仿佛悬浮在地板上方。',
      },
    ],
    collocations: ['seem to levitate', 'levitate above the ground', 'make an object levitate'],
    synonyms: ['float', 'hover'],
    cognates: LEV_COGNATES.filter((s) => s !== 'levitate'),
    irregularities: [
      '词源引文：levitate ← 拉丁 levitātus，levitō「to levitate」的完成时被动分词（约 1670 年首次见于拉丁文献，1673 年入英语）；cache 原文明写 levitō 源自 levis「light（轻的）」，并注明其构词仿照 gravitō「gravitate」（← gravis「heavy」重的）。',
      '构词拆分：lev-(「轻」) + -itate(-itāre 意动动词尾，levitō 的词尾经英语 -ate)：变得像没有重量一样向上 → 悬浮、漂浮。',
      '术语边界：levitate 指“悬浮、飘起”（魔术、宗教叙事或磁悬浮语境），不是 swim（游）或 hover（直升机式原地悬停）；相关名词为 levitation。',
    ],
    frequencyRank: 40000,
    difficulty: 3,
  },
];

const LEV_CLOZE: DraftCloze[] = [
  {
    wordId: 'elevate',
    sentence: 'The mayor hopes the new grant will ____ after-school programs in every district school.',
  },
  {
    wordId: 'alleviate',
    sentence: 'Planting rows of willows along the bank should ____ the worst of the spring flooding.',
  },
  {
    wordId: 'lever',
    sentence: 'He slipped a steel ____ under the manhole cover and pried it open in one motion.',
  },
  {
    wordId: 'leverage',
    sentence: 'With three job offers in hand, she finally had the ____ to ask for a four-day week.',
  },
  {
    wordId: 'levitate',
    sentence: 'For a moment the illusion made the dancer appear to ____ above the stage.',
  },
];

const LEV_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'elevate',
    translation: '市长希望这笔新拨款能把每个学区学校的课后项目提升起来。',
    explanation:
      'the new grant will ____ after-school programs in every district school 中空位在 will 之后、以 programs 为宾语，要填一个带宾语的及物动词，语义是“把项目提升到更好的水平”；e-(ex- ē- 向上) + lev-(举) + -ate(动词尾) 即“使之向上举”，故选 elevate；alleviate 是“减轻”、宾语应为痛苦负担而非提升项目，levitate 是“悬浮”、不能接 programs 作宾语，lever 与 leverage 是名词、不能作 will 后的动词。',
  },
  {
    wordId: 'alleviate',
    translation: '在河岸种上几排柳树，应当能减轻春季最严重的洪涝。',
    explanation:
      'should ____ the worst of the spring flooding 中空位在 should 之后、以 flooding 为宾语，要填一个表示“使（灾害）变轻”的及物动词；al-(ad- 向…，在 l 前同化) + lev-(轻、举) + -iate(动词尾) 即“使之变轻”，故选 alleviate；elevate 是“提升、抬高”、与 flooding 语义相悖，levitate 是“悬浮”、不能减轻洪灾，lever 与 leverage 是名词、词性不合。',
  },
  {
    wordId: 'lever',
    translation: '他把一根钢制撬杠塞到井盖下，一抬手就把盖子撬开了。',
    explanation:
      'He slipped a steel ____ under the manhole cover and pried it open 中空位被 steel 修饰、置于井盖之下并用于 pry（撬），说明它是一件金属撬具；lev-(举) + -er(-ātor 器具名词尾) 即“举起重物的器具”，故选 lever；leverage 是抽象“杠杆作用、影响力”、不是可塞进井盖下的实物，elevate 与 alleviate 是动词，levitate 是动词“悬浮”，词性与语义都不合。',
  },
  {
    wordId: 'leverage',
    translation: '手握三份录用通知，她终于有了要求每周工作四天的筹码。',
    explanation:
      'she finally had the ____ to ask for a four-day week 中空位是 had 的宾语、由 to ask for 说明它“能够用来换取”的东西，three job offers 是它的来源；lev-(举、以小撬大) + -er(杠杆) + -age(总称名词尾) 即“以小博大的筹码、影响力”，故选 leverage；lever 是具体撬棍、三份 offer 不是一根棍子，elevate 与 alleviate 是动词，levitate 是动词“悬浮”，词性都不合。',
  },
  {
    wordId: 'levitate',
    translation: '那一刻，幻术让舞者看上去仿佛悬浮在舞台上方。',
    explanation:
      'the illusion made the dancer appear to ____ above the stage 中空位在 appear to 之后作动词，illusion（幻术）与 above the stage 说明动作是“离地飘起”；lev-(轻、举) + -itate(-itāre 意动动词尾) 即“变得轻而上升”，故选 levitate；elevate 是“提高、抬升”、通常以人或政策为主语、不描述舞者违反重力的飘浮，alleviate 是“减轻”、不能飘在舞台上空，lever 与 leverage 是名词、词性不合。',
  },
];

const LEV_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '向上举',
      gloss: 'ex- + levare：把东西或标准抬起来',
      hook: '升降机把一桶水泥送上楼',
      words: ['elevate', 'levitate'],
    },
    {
      sense: '使变轻',
      gloss: 'al- + levare：把痛苦与负担减轻',
      hook: '热水袋敷上肿起的脚踝，疼一点点退下去',
      words: ['alleviate'],
    },
    {
      sense: '以轻撬重',
      gloss: 'levātor / lever：举起重物的器具与其抽象引申',
      hook: '铁棍插进车底一压，车身抬起',
      words: ['lever', 'leverage'],
    },
  ],
  memoryHook:
    'levare / levis「举起·减轻」：lev- 一头连着“举”（elevate 提高、levitate 悬浮），一头连着“轻”（alleviate 减轻）；能举重物的器具是 lever，以小博大的筹码是 leverage——五词都在拿“轻”撬“重”。',
  analogies: [
    'elevate 与 levitate 都是“向上”，但 elevate 是被抬到高位（职位、标准），levitate 是自己变得没有重量（悬浮）；一个关于地位，一个关于重力。',
    'lever 与 leverage 是“实物的杠杆”与“抽象的杠杆”：撬棍是 lever，谈判桌上的筹码是 leverage，后者正是从前者的“以小撬大”借来的。',
    'alleviate 与 elevate 是 lev- 的反向用力：一个往下压重量（减轻），一个往上抬位置（提高）。',
  ],
};

// ─────────────────────────── sorb（sorbeo 吸入·啜饮） ───────────────────────────

const SORB_COGNATES = ['absorb', 'absorbent', 'absorbency', 'adsorb', 'absorption'] as const;

const SORB_WORDS: DraftWord[] = [
  {
    surface: 'absorb',
    pos: 'v',
    cefr: 'A2',
    gloss: '吸收；使全神贯注',
    decomposition: [
      { form: 'ab', lemma: 'ab-（from：把…收进来）', type: 'prefix', lang: 'latin', coreImage: '向自己·收进来' },
      {
        form: 'sorb',
        lemma: 'sorbeo',
        type: 'root',
        lang: 'latin',
        coreImage: '吸入·啜饮',
      },
    ],
    morphemeGloss:
      'ab-(拉丁 ab-「from」，把东西往自己这边来) + sorb-(sorbeō「suck in, swallow」吸入、吞)：把液体或事物吸进自身 → 吸收；把注意力整个收进来 → 使全神贯注',
    mnemonic:
      '厨房纸铺到洒出的汤上，纸一点点变湿、汤全进了纸里——ab(收进来) sorb(吸) 把液体吸进去，就是 absorb',
    examples: [
      {
        en: 'A clean sponge will absorb the spilled coffee before it reaches the laptop charger.',
        zh: '一块干净的海绵能在咖啡漫到笔记本电源之前把它吸干。',
      },
    ],
    collocations: ['absorb water', 'absorb the cost', 'be absorbed in a book'],
    synonyms: ['soak up', 'take in', 'engage'],
    antonyms: ['release', 'exude'],
    cognates: SORB_COGNATES.filter((s) => s !== 'absorb'),
    irregularities: [
      'root-teaching-required：absorb 是 sorbeo「吸入·啜饮」根 A2 教学锚点——ab-(把…收进来) + sorb-(sorbeō 吸) 把“吸收”还原成“把液体/事物吸进来”，学生由此抓住 sorb- = 吸，再进 absorbent(吸收剂) / absorbency(吸收性) / adsorb(吸附) / absorption(吸收过程) 就有共同抓手。',
      '词源引文：absorb ← 中古法语 absorber ← 古法语 assorbir ← 拉丁 absorbēre「swallow up」，由 ab-「from」+ sorbeō「suck in, swallow」构成；cache 原文给出共同原始印欧语根 *srebʰ-「to sip（啜）」。',
      '多义注记：absorb 物理义“吸收”（absorb water / absorb the cost 吸收成本），引申义“使全神贯注”（be completely absorbed in a book）；两义都保留“把…收进来”的核心。',
      '同源辨析：adsorb 与 absorb 仅差 d/b，前者 ad-「to」贴向表面、后者 ab-「from」进入内部，物理机制不同，见 adsorb 条。',
    ],
    frequencyRank: 1500,
    difficulty: 1,
  },
  {
    surface: 'absorbent',
    pos: 'n',
    cefr: 'B2',
    gloss: '吸收剂，吸水材料',
    decomposition: [
      { form: 'ab', lemma: 'ab-（from：把…收进来）', type: 'prefix', lang: 'latin', coreImage: '向自己·收进来' },
      {
        form: 'sorb',
        lemma: 'sorbeo',
        type: 'root',
        lang: 'latin',
        coreImage: '吸入·啜饮',
      },
      { form: 'ent', lemma: '-ēns（现在分词形容词/名词尾）', type: 'suffix', lang: 'latin', coreImage: '能吸的材料' },
    ],
    morphemeGloss:
      'ab-(收进来) + sorb-(吸) + -ent(-ēns 现在分词尾，名词化为“…之物”)：能吸东西的材料 → 吸收剂，吸水材料',
    mnemonic:
      '实验室把一桶吸收材料放在通风橱边，漏出来的试剂一沾上就被吸住——能“吸”的那撮东西，就是 absorbent',
    examples: [
      {
        en: 'For small spills the lab keeps a tub of absorbent on the shelf beside the fume hood.',
        zh: '对于少量泄漏，实验室在通风橱旁的架子上备着一桶吸收材料。',
      },
    ],
    collocations: ['an absorbent for oil spills', 'keep an absorbent handy', 'granular absorbents'],
    synonyms: ['thirsty material', 'sponge-like substance'],
    cognates: SORB_COGNATES.filter((s) => s !== 'absorbent'),
    irregularities: [
      'root-teaching-required：absorbent 是 sorbeo「吸入」根 B2 教学锚点——absorb(吸收) + -ent(现在分词/名词尾) 把“吸收剂、吸水材料”还原成“正在吸的东西”，学生由此把 absorbent 绑在 absorb 的“吸”上，再进 absorbency / adsorb / absorption 就有共同抓手。',
      '词源引文：absorbent ← 拉丁 absorbēns，absorbēre 的现在时主动分词；cache 原文注明表层构词 absorb + -ent。',
      '词性注记：台账 pos=n，取“吸收剂、吸水材料”名词义（a tub of absorbent 一桶吸收材料、keep an absorbent handy 备着吸收材料）；absorbent 也常用作形容词（an absorbent pad），但本台账按名词收。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'absorbency',
    pos: 'n',
    cefr: 'C1',
    gloss: '吸收性，吸水能力',
    decomposition: [
      { form: 'ab', lemma: 'ab-（from：把…收进来）', type: 'prefix', lang: 'latin', coreImage: '向自己·收进来' },
      {
        form: 'sorb',
        lemma: 'sorbeo',
        type: 'root',
        lang: 'latin',
        coreImage: '吸入·啜饮',
      },
      { form: 'ency', lemma: '-entia + -y（抽象名词尾）', type: 'suffix', lang: 'latin', coreImage: '吸收的能力' },
    ],
    morphemeGloss:
      'ab-(收进来) + sorb-(吸) + -ency(-entia 抽象名词尾，经 absorbance + -y)：能吸收的性质与程度 → 吸收性，吸水能力',
    mnemonic:
      '拖把按进水桶再提起来，好拖把吸饱了水、坏拖把还在滴——衡量它一次能吸多少的那个数，就是 absorbency',
    examples: [
      {
        en: 'The test measures how much liquid each towel’s absorbency allows it to hold.',
        zh: '这项测试衡量的是每条毛巾的吸水性能让它含住多少液体。',
      },
    ],
    collocations: ['the absorbency of the fabric', 'test the absorbency', 'high absorbency'],
    synonyms: ['absorptive capacity', 'soaking-up ability'],
    cognates: SORB_COGNATES.filter((s) => s !== 'absorbency'),
    irregularities: [
      '词源引文：absorbency ← absorbance + -y（抽象名词尾）；cache 原文直接给出 absorbance + -y（abstract noun）的组合，absorbance 本身为 absorb + -ance。',
      '构词拆分：absorb(吸) + -ency(-entia 抽象名词尾，经 absorbent / absorbance 系列)：能吸收的性质与程度 → 吸水性、吸收能力。',
      '术语边界：absorbency 是“吸收的能力/程度”这一可测属性（the absorbency of a towel），absorbent 是“能吸的材料”，absorption 是“吸收这一过程/结果”；三者性质、实体、过程分工。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
  {
    surface: 'adsorb',
    pos: 'v',
    cefr: 'C2',
    gloss: '吸附（分子附着于固体表面）',
    decomposition: [
      { form: 'ad', lemma: 'ad-（to，向…·到…）', type: 'prefix', lang: 'latin', coreImage: '向表面' },
      {
        form: 'sorb',
        lemma: 'sorbeo',
        type: 'root',
        lang: 'latin',
        coreImage: '吸入·啜饮',
      },
    ],
    morphemeGloss:
      'ad-(拉丁 ad-「to」向…、到…) + sorb-(sorbeō 吸、贴住)：分子被吸到固体表面并附着 → 吸附',
    mnemonic:
      '活性炭放进毒气罐里，毒气分子一层层贴在炭粒表面再也跑不掉——ad(贴向) sorb(吸住) 让分子吸附在表面，就是 adsorb',
    examples: [
      {
        en: 'The catalyst works by letting gas molecules adsorb onto its porous surface.',
        zh: '这个催化剂的作用原理，是让气体分子吸附到它多孔的表面上。',
      },
    ],
    collocations: ['adsorb onto the surface', 'adsorb gas molecules', 'the ability to adsorb'],
    synonyms: ['adhere to a surface', 'stick onto'],
    antonyms: ['desorb'],
    cognates: SORB_COGNATES.filter((s) => s !== 'adsorb'),
    irregularities: [
      '词源引文：adsorb ← 法语 adsorber ← 拉丁 ad-「to（向…）」+ sorbeō「suck in（吸入）」；cache 原文直接给出 ad- + sorbeō 的组合（19 世纪为区分表面附着现象而仿 absorb 造词）。',
      '术语边界（核心）：adsorb（吸附）是气体或溶质分子附着在固体表面（ad-「to」向表面），absorb（吸收）是进入物体内部（ab-「from」被收进整体）；活性炭除味是 adsorb，海绵吸水是 absorb，两者物理机制不同。',
      '拼写辨析：adsorb 与 absorb 仅差 d/b 一个字母，读音也仅首音节 /əd-/ 与 /əb-/ 之别；化学、材料学文献严格区分，日常英语几乎只用 absorb。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'absorption',
    pos: 'n',
    cefr: 'B1',
    gloss: '吸收（过程、量）；全神贯注',
    decomposition: [
      { form: 'ab', lemma: 'ab-（from：把…收进来）', type: 'prefix', lang: 'latin', coreImage: '向自己·收进来' },
      {
        form: 'sorb',
        lemma: 'sorbeo',
        type: 'root',
        lang: 'latin',
        coreImage: '吸入·啜饮',
      },
      { form: 'ption', lemma: '-ptiō（分词词干 -b- 清化为 -p- + -tiō）', type: 'suffix', lang: 'latin', coreImage: '吸收的过程' },
    ],
    morphemeGloss:
      'ab-(收进来) + sorb-(吸) + -ption(-ptiō 动作名词尾：absorb + -tiō 时 -b- 在 -t- 前清化为 -p- 得 absorptiō)：被吸进去这一过程 → 吸收；注意力被收进去 → 全神贯注',
    mnemonic:
      '她做实验做得忘了午饭，试管里的液体沸腾了才回过神——整个人被“吸”进去的那股专注，就是 absorption',
    examples: [
      {
        en: 'His absorption in the code was so deep that he missed three calls.',
        zh: '他埋头写代码入了神，连三个电话都没接到。',
      },
    ],
    collocations: ['water absorption', 'nutrient absorption', 'the absorption of light'],
    synonyms: ['soaking up', 'engrossment'],
    cognates: SORB_COGNATES.filter((s) => s !== 'absorption'),
    irregularities: [
      'root-teaching-required：absorption 是 sorbeo「吸入」根 B1 教学锚点——ab-(把…收进来) + sorb(吸) + -ption(-ptiō 动作名词尾) 把“吸收”还原成“被吸进去这一过程”，学生由此抓住 sorb- = 吸，再进 absorb / absorbent / absorbency / adsorb 就有共同抓手。',
      'fallback 登记：本词 origin=claude-fallback——池 9 中 resorb / sorbent / sorbile / sorbition 证据前审无 English Etymology+IPA 废弃，池内可用 absorb / absorbent / absorbency / adsorb 4 词，缺口 1 词由 Claude 依 originForm sorbeo「吸入」补 absorption（absorptiō ← ab + sorbere 吸入·吸收），台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。',
      '词源引文：absorption ← 拉丁 absorptiō「a sucking in（吸入）」← absorbēre；cache 原文注明表层构词 absorb + -tion，并给出首见年份 1597。',
      '音变注记：拉丁 absorptiō 的分词词干在 -tiō 前由 -b- 清化为 -p-（absorb + -tiō → absorptiō），故英语词面为 absorption 而非 *absorbtion；decomposition 中 root 仍取 sorb，p 由后缀 -ption 承载。',
    ],
    frequencyRank: 5000,
    difficulty: 2,
  },
];

const SORB_CLOZE: DraftCloze[] = [
  {
    wordId: 'absorb',
    sentence: 'The thick rug will ____ most of the sound from the upstairs nursery.',
  },
  {
    wordId: 'absorbent',
    sentence: 'The lab keeps a tub of ____ beside the fume hood for mopping up small spills.',
  },
  {
    wordId: 'absorbency',
    sentence: 'The laundry test compares how much water each towel’s ____ lets it hold.',
  },
  {
    wordId: 'adsorb',
    sentence: 'As the gas passed through the filter, molecules began to ____ onto the charcoal grains.',
  },
  {
    wordId: 'absorption',
    sentence: 'The lab report charts the rate of nutrient ____ from the roots into the stem.',
  },
];

const SORB_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'absorb',
    translation: '厚地毯能吸收楼上育儿室传来的大部分声音。',
    explanation:
      'The thick rug will ____ most of the sound from the upstairs nursery 中空位在 will 之后、以 sound 为宾语，要填一个表示“把（声波）收进自身”的及物动词；ab-(把…收进来) + sorb-(sorbeō 吸) 即“吸进去”，故选 absorb；absorbent 是名词“吸收剂”、不能作 will 后的动词，adsorb 是“吸附于表面”的技术术语、声学语境不用此专业词，absorbency 与 absorption 是名词、词性都不合。',
  },
  {
    wordId: 'absorbent',
    translation: '实验室在通风橱旁的架子上备着一桶吸收材料，用来擦拭少量泄漏。',
    explanation:
      'The lab keeps a tub of ____ beside the fume hood for mopping up small spills 中空位是 a tub of 之后的物质名词，由 for mopping up small spills 说明它是可倒出使用的吸收材料；ab-(收进来) + sorb-(吸) + -ent(-ēns 名词化) 即“能吸的材料”，故选 absorbent；absorb 与 adsorb 是动词、不能作 tub of 后的名词，absorbency 是抽象“吸收能力”、不能装进桶里，absorption 是“吸收过程”、不是可倒出的实物。',
  },
  {
    wordId: 'absorbency',
    translation: '这个晾干测试比较的是每条毛巾的吸水性能让它含住多少水。',
    explanation:
      'compares how much water each towel’s ____ lets it hold 中空位是 towel’s 的所有格名词，由 how much water…lets it hold 定义为“能吸多少水”的可测属性；absorb(吸) + -ency(-entia 抽象名词尾) 即“吸收的能力”，故选 absorbency；absorbent 是“吸收剂”、是实体而非属性，absorption 是“吸收过程”、不能与 how much water 配成“含住多少水”的能力值，adsorb 与 absorb 是动词、词性不合。',
  },
  {
    wordId: 'adsorb',
    translation: '气体通过滤芯时，分子开始吸附到活性炭颗粒的表面。',
    explanation:
      'molecules began to ____ onto the charcoal grains 中空位在 began to 之后作动词，onto the charcoal grains（到炭粒表面）明确是“附着于表面”；ad-(to 向) + sorb-(吸) 即“吸附到表面”，故选 adsorb；absorb 是“进入内部被吸收”、与 onto the surface 的表面附着语境冲突，absorbent 与 absorbency 与 absorption 都是名词、不能作 began to 后的动词。',
  },
  {
    wordId: 'absorption',
    translation: '实验报告绘制了养分从根部进入茎干的吸收速率。',
    explanation:
      'The lab report charts the rate of nutrient ____ 中空位是 nutrient 的名词中心语、由 the rate of 修饰，要填一个表示“吸收这一过程”的名词；ab-(收进来) + sorb(吸) + -ption(-ptiō 动作名词尾) 即“吸收的过程”，故选 absorption；absorb 是动词、不能接在 the rate of 之后，absorbent 是“吸收剂”，absorbency 是“吸收能力”而非过程，adsorb 是动词“吸附”、前缀 ad- 与词义都不合。',
  },
];

const SORB_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '吸进内部',
      gloss: 'ab- + sorbeō：液体或事物被收进整体',
      hook: '厚地毯吸掉楼上传来的噪声',
      words: ['absorb', 'absorption'],
    },
    {
      sense: '吸收之物与能力',
      gloss: 'absorb + -ent / -ency：吸收剂与吸收性',
      hook: '桶里那撮处理漏液的吸收材料',
      words: ['absorbent', 'absorbency'],
    },
    {
      sense: '贴住表面',
      gloss: 'ad- + sorbeō：分子附着于固体表面',
      hook: '毒气分子贴在活性炭颗粒上不再跑掉',
      words: ['adsorb'],
    },
  ],
  memoryHook:
    'sorbeo「吸入·啜饮」：sorb- 是“吸”的词干——absorb 是吸进内部，absorption 是吸这一过程，absorbent 是能吸的材料，absorbency 是能吸多少，adsorb 是只贴在表面；一个 ab-、一个 ad-，分出内部与表面。',
  analogies: [
    'absorb 与 adsorb 只差一个字母却是两种物理过程：ab-(from, into) 吸进整体，ad-(to) 贴住表面；海绵吸水是前者，活性炭滤毒是后者。',
    'absorbent 与 absorbency 是“能吸的东西”与“能吸多少”：一个可数、是实体，一个抽象、是可测的属性。',
    'absorption 与 absorbency 是“过程”与“能力”：前者回答“怎么吸进去”，后者回答“一次能吸多少”。',
  ],
};

// ─────────────────────────── scand（scando 攀登·登爬） ───────────────────────────

const SCAND_COGNATES = ['scan', 'ascend', 'descend', 'transcend', 'condescend'] as const;

const SCAND_WORDS: DraftWord[] = [
  {
    surface: 'scan',
    pos: 'v',
    cefr: 'B1',
    gloss: '扫描；浏览，粗略查看',
    decomposition: [
      {
        form: 'scan',
        lemma: 'scando（scansus 分词词干 scans-）',
        type: 'root',
        lang: 'latin',
        coreImage: '攀登·登爬',
      },
    ],
    morphemeGloss:
      '整词回指 scando「to climb, rise, mount（攀登、上升）」：拉丁 scandere「按格律一步步量出诗行」→ 标记诗行格律 → 逐处检视 → 机器“扫描”、快速“浏览”',
    mnemonic:
      '图书馆员把条码枪对准书脊，红光“哔”地一扫而过——像 scandere 按格律一格格量诗行那样把每一处量过去，就是 scan',
    examples: [
      {
        en: 'She used the library app to scan the barcode and check the book out in seconds.',
        zh: '她用图书馆的应用扫描条形码，几秒钟就完成了借书。',
      },
    ],
    collocations: ['scan the barcode', 'scan the document', 'scan the text for errors'],
    synonyms: ['browse', 'skim', 'sweep'],
    cognates: SCAND_COGNATES.filter((s) => s !== 'scan'),
    irregularities: [
      'root-teaching-required：scan 是 scando「攀登」根 B1 教学锚点——scan 本身即 scandere「按格律一步步量诗行」的缩略，现代“扫描、浏览”仍保留“逐处攀量过去”的动作感；学生由此抓住 scend-/scans- = 攀/量，再进 ascend(攀登) / descend(下降) / transcend(超越) / condescend(屈尊) 就有共同抓手。',
      'fallback 登记：本词 origin=claude-fallback——机械池 0/5（冻结拼写 scand 无候选行命中），5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记（scan/ascend/descend/transcend/condescend），英语读音 + 英文 Etymology 审计 PASS。',
      '词源引文：scan ← 晚期中古英语 scanne「to mark off verse to show metrical structure」← 更早的 scanden ← 晚期拉丁 scandere「to scan verse」← 古典拉丁 scandō「to climb, rise, mount」← 原始印欧语 *skend-「to jump, dart, climb, scale」。',
      '多义注记：scan 由“按格律量诗行”引申为“快速浏览以找所需信息”，再由“逐行检视”引申为机器“扫描”（scan a barcode / scan the document）；三义都带着“一步步扫过去”的动作。',
    ],
    frequencyRank: 2500,
    difficulty: 2,
  },
  {
    surface: 'ascend',
    pos: 'v',
    cefr: 'B2',
    gloss: '攀登；上升，登位',
    decomposition: [
      { form: 'a', lemma: 'ad-（向…，d 在 s 前脱落）', type: 'prefix', lang: 'latin', coreImage: '向高处' },
      {
        form: 'scend',
        lemma: 'scando',
        type: 'root',
        lang: 'latin',
        coreImage: '攀登·登爬',
      },
    ],
    morphemeGloss:
      'a-(ad-「to」向…，在 s 前 d 脱落) + scend-(scandō 攀登)：朝高处攀 → 攀登；上升；登位',
    mnemonic:
      '登山队凌晨出发，沿之字形山路一格一格往上踩——向上 scend(攀) 的那个动作，就是 ascend',
    examples: [
      {
        en: 'The hikers began to ascend before sunrise to reach the ridge by noon.',
        zh: '徒步者在日出前就开始攀登，好在中午前抵达山脊。',
      },
    ],
    collocations: ['ascend the stairs', 'ascend the throne', 'ascend a mountain'],
    synonyms: ['climb', 'rise', 'mount'],
    antonyms: ['descend'],
    cognates: SCAND_COGNATES.filter((s) => s !== 'ascend'),
    irregularities: [
      'root-teaching-required：ascend 是 scando「攀登」根 B2 教学锚点——a-(ad- 向…) + scend-(scandō 攀) 把“上升、攀登”还原成“向上攀”，学生由此抓住 scend- = 攀，再进 descend(向下攀) / transcend(攀越) / condescend(屈身下来) / scan 就有共同抓手。',
      'fallback 登记：本词 origin=claude-fallback——机械池 0/5，5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。',
      '词源引文：ascend ← 中古英语 ascenden ← 古法语 ascendre ← 拉丁 ascendō「to go up, climb up to」，由 ad-「to」+ scandō「to climb」构成；cache 原文特别注明 ascend 与 accede 除共有 ad- 外并不同源。',
      '词形注记：ad- + scandō 在拉丁中作 ascendō（词中的 d 在 s 前脱落），故英语词面为 as- 而非 adsc-；decomposition 取 a- 为前缀、scend 为 root。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'descend',
    pos: 'v',
    cefr: 'B1',
    gloss: '下降，下来；走下',
    decomposition: [
      { form: 'de', lemma: 'de-（向下）', type: 'prefix', lang: 'latin', coreImage: '向下' },
      {
        form: 'scend',
        lemma: 'scando',
        type: 'root',
        lang: 'latin',
        coreImage: '攀登·登爬',
      },
    ],
    morphemeGloss:
      'de-(de- 向下) + scend-(scandō 攀登)：朝低处攀 → 下降，下来；走下',
    mnemonic:
      '暴雨突至，领队打手势让队伍沿原路一步步往下撤——向下 scend(攀) 的那个动作，就是 descend',
    examples: [
      {
        en: 'Fog rolled in, so we had to descend the trail by lantern light.',
        zh: '雾气漫了上来，我们只好借着提灯的光沿小径下山。',
      },
    ],
    collocations: ['descend the stairs', 'descend into chaos', 'a path that descends'],
    synonyms: ['climb down', 'drop', 'go down'],
    antonyms: ['ascend'],
    cognates: SCAND_COGNATES.filter((s) => s !== 'descend'),
    irregularities: [
      'root-teaching-required：descend 是 scando「攀登」根 B1 教学锚点——de-(向下) + scend-(攀) 把“下降、下来”还原成“向下攀”，与 ascend(向上攀) 构成一对方向词，学生由此把 scend- 记成“攀”这一动作本身，再进 transcend / condescend / scan 就有共同抓手。',
      'fallback 登记：本词 origin=claude-fallback——机械池 0/5，5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。',
      '词源引文：descend ← 中古英语 descenden ← 古诺曼法语 / 古法语 descendere / descendre ← 拉丁 dēscendere「to go down, descend」；cache 原文标注共同原始印欧语根 *skend-「to jump, dart, climb」。',
      '多义注记：descend 既可指物理“沿路而下”（descend the stairs / descend the mountain），也可指抽象“沦落、陷入”（descend into chaos）；descendant「后裔」同出 dēscendere，取“传下来的一支”义。',
    ],
    frequencyRank: 6000,
    difficulty: 2,
  },
  {
    surface: 'transcend',
    pos: 'v',
    cefr: 'C1',
    gloss: '超越，超出（界限、经验、能力）',
    decomposition: [
      { form: 'trans', lemma: 'trans-（越过·到另一侧）', type: 'prefix', lang: 'latin', coreImage: '越过·到另一侧' },
      {
        form: 'scend',
        lemma: 'scando',
        type: 'root',
        lang: 'latin',
        coreImage: '攀登·登爬',
      },
    ],
    morphemeGloss:
      'trans-(trans-「over」越过) + scend-(scandō 攀登)：攀到…之上、翻越过去 → 超越，超出',
    mnemonic:
      '他的纪录不只是快，而是让所有人重新理解了人能跑多快——scend(攀) 到规则之上，就是 transcend',
    examples: [
      {
        en: 'Her performance seemed to transcend the small stage and fill the whole hall.',
        zh: '她的演出仿佛超越了那方小舞台，充盈了整个大厅。',
      },
    ],
    collocations: ['transcend boundaries', 'transcend the ordinary', 'transcend national borders'],
    synonyms: ['surpass', 'exceed', 'go beyond'],
    cognates: SCAND_COGNATES.filter((s) => s !== 'transcend'),
    irregularities: [
      '词源引文：transcend ← 中古英语 transcenden ← 古法语 transcender ← 拉丁 transcendō「to climb over, step over, surpass, transcend」，由 trans-「over」+ scandō「to climb」构成；cache 原文注明 see scan，并建议与 ascend、descend 对照。',
      'fallback 登记：本词 origin=claude-fallback——机械池 0/5，5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。',
      '语义重心：transcend 的核心是“攀到…之上”，既可指超越经验、能力或界限（transcend national borders / transcend the ordinary），也可指神学语境的“超脱、超越世俗”；比 exceed 多一层“翻越到另一境界”的意象。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'condescend',
    pos: 'v',
    cefr: 'C1',
    gloss: '屈尊俯就（居高临下地对待）',
    decomposition: [
      { form: 'con', lemma: 'con-（共同·一起下来）', type: 'prefix', lang: 'latin', coreImage: '一起降到' },
      { form: 'de', lemma: 'de-（向下）', type: 'prefix', lang: 'latin', coreImage: '向下' },
      {
        form: 'scend',
        lemma: 'scando',
        type: 'root',
        lang: 'latin',
        coreImage: '攀登·登爬',
      },
    ],
    morphemeGloss:
      'con-(con-「bringing together」一起) + de-(向下) + scend-(scandō 攀、降)：一起降到对方的高度 → 屈尊俯就（现代取贬义“居高临下地俯就”）',
    mnemonic:
      '她弯下腰、放慢语速“耐心”地解释一件同事早已懂的事——con+de 一起降下来俯就，就是 condescend',
    examples: [
      {
        en: 'She would rather repeat herself twice than condescend to anyone who asks for help.',
        zh: '她宁可把话重复两遍，也不愿居高临下地对待任何开口求助的人。',
      },
    ],
    collocations: ['condescend to do something', 'condescend to a beginner', 'refuse to condescend'],
    synonyms: ['stoop', 'deign', 'talk down to'],
    cognates: SCAND_COGNATES.filter((s) => s !== 'condescend'),
    irregularities: [
      '词源引文：condescend ← 中古英语 condescenden（“to deign, condescend; to accede graciously; to agree”）← 古法语 condescendre ← 晚期拉丁 condēscendere「to stoop down; to condescend」，由 con-（“bringing together，共同”）+ dēscendere 构成；cache 原文给出其早期义还包括“屈尊应允、同意”。',
      'fallback 登记：本词 origin=claude-fallback——机械池 0/5，5 词全部 Claude 依 originForm scando / scansus「攀登」补，台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。',
      '语义重心：condescend = con-(下来) + de-(向下) + scend-(攀)，字面“一起降到对方的高度”，现代英语几乎只用贬义“居高临下地俯就”（condescend to beginners）；其早期“屈尊应允”的中性义已基本消亡。',
      '用法注记：condescend 后接 to do sth 或 to sb（condescend to explain it to us），其形容词 condescending「居高临下的」比动词更常用；名词为 condescension。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
];

const SCAND_CLOZE: DraftCloze[] = [
  {
    wordId: 'scan',
    sentence: 'The nurse used a handheld device to ____ the patient’s wristband before administering the dose.',
  },
  {
    wordId: 'ascend',
    sentence: 'The trail crews began to ____ the north face before dawn to avoid the afternoon heat.',
  },
  {
    wordId: 'descend',
    sentence: 'When the fog swallowed the ridge, the climbers had to ____ by rope and lantern.',
  },
  {
    wordId: 'transcend',
    sentence: 'The committee wanted a slogan that would ____ language barriers and reach every neighbourhood.',
  },
  {
    wordId: 'condescend',
    sentence: 'Good tutors never ____ to their students; they meet every question with genuine curiosity.',
  },
];

const SCAND_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'scan',
    translation: '护士用手持设备扫描了患者的腕带，然后才给药。',
    explanation:
      'used a handheld device to ____ the patient’s wristband 中空位在 to 之后作动词，以 wristband（腕带）为宾语、device（设备）为工具，是医疗场景的机器读取；scan 由拉丁 scandere「按格律量诗行」而来，引申为机器“扫描”读取，故选 scan；ascend 与 descend 是“攀上/攀下”、腕带不会被攀爬，transcend 是“超越”，condescend 是“屈尊”，语义与“设备读取”都不合。',
  },
  {
    wordId: 'ascend',
    translation: '步道养护队赶在日出前开始攀登北壁，好在午后高温到来前抵达。',
    explanation:
      'began to ____ the north face before dawn 中空位在 began to 之后、以 the north face（北壁）为宾语，before dawn 与 to avoid the afternoon heat 说明这是一次向高处的攀登；a-(ad- 向…) + scend-(scandō 攀) 即“向上攀”，故选 ascend；descend 是“向下攀”、与日出前抢时间登顶的语境相反，scan 是“扫描”，transcend 是“超越”，condescend 是“屈尊”，都不能接 the north face 作攀爬对象。',
  },
  {
    wordId: 'descend',
    translation: '雾气吞没山脊后，登山者们只能靠绳索和提灯下降。',
    explanation:
      'the climbers had to ____ by rope and lantern 中空位在 had to 之后作动词，by rope and lantern 说明这是无路可循的原路下撤；de-(向下) + scend-(攀) 即“向下攀”，故选 descend；ascend 是“向上攀”、与雾吞山脊后下撤的语境相反，scan 是“扫描”，transcend 是“超越”，condescend 是“屈尊”，都不能与 by rope and lantern 构成下撤动作。',
  },
  {
    wordId: 'transcend',
    translation: '委员会想要一句能超越语言障碍、触达每个社区的口号。',
    explanation:
      'a slogan that would ____ language barriers 中空位在 that would 之后作动词，以 language barriers（语言障碍）为宾语，与 reach every neighbourhood 共同要求“翻越过去”；trans-(over 越过) + scend-(攀) 即“攀越、超越”，故选 transcend；ascend 与 descend 是具体的“攀上/攀下”、不能以语言障碍为攀爬对象，scan 是“扫描”，condescend 是“屈尊”，语义都不合。',
  },
  {
    wordId: 'condescend',
    translation: '好老师从不居高临下地俯就学生；他们对每个问题都报以真正的好奇。',
    explanation:
      'Good tutors never ____ to their students 中空位在 never 之后作动词、后接 to their students，与 meet every question with genuine curiosity 形成对比，要填一个“降低姿态俯就”的动词；con-(一起) + de-(向下) + scend-(攀) 即“降到对方高度”，现代取贬义“屈尊俯就”，故选 condescend；ascend 与 descend 是“攀上/攀下”、不含对人的态度，scan 是“扫描”，transcend 是“超越”，都不能接 to their students 表示俯就。',
  },
];

const SCAND_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '逐处攀量',
      gloss: 'scandere「量诗行」：scan 由量格律引申为扫描、浏览',
      hook: '手持设备扫过腕带的一道红光',
      words: ['scan'],
    },
    {
      sense: '向上攀',
      gloss: 'ad- + scandō：朝高处攀登',
      hook: '登山队凌晨沿之字形山路向上',
      words: ['ascend'],
    },
    {
      sense: '向下攀',
      gloss: 'de- + scandō：从高处降下',
      hook: '雾中靠绳索和提灯下撤',
      words: ['descend', 'condescend'],
    },
    {
      sense: '攀越其上',
      gloss: 'trans- + scandō：翻过界限与经验',
      hook: '一句口号翻过语言障碍抵达每个社区',
      words: ['transcend'],
    },
  ],
  memoryHook:
    'scando / scansus「攀登·登爬」：scend- 是“攀”的词干——scan 是按格律一步步量过去，ascend 向上攀，descend 向下攀，transcend 攀到界限之上，condescend 降到对方高度；五词全为 claude-fallback（机械池 0/5），方向词缀决定词义。',
  analogies: [
    'ascend 与 descend 是 scend- 的一对方向：同样的“攀”，ad- 向上、de- 向下，是本根最整齐的反义对。',
    'transcend 与 condescend 是 scend- 的两个高度：trans- 攀到界限之上（超越），con- + de- 降到对方之下（屈尊俯就），一个向上翻越、一个向下迁就。',
    'scan 与 ascend 都是“一步步往前/往上”：scan 是把诗行的格律一格一格量出来，ascend 是把山路一级一级踩上去，动作的颗粒感相同。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'hed-sweet',
    words: HED_SWEET_WORDS,
    cloze: HED_SWEET_CLOZE,
    clozeNotes: HED_SWEET_CLOZE_NOTES,
    rootMemory: HED_SWEET_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1307–1311），无 fallback；Ancient Greek ἡδύς / ἡδονή「甘甜·惬意」族，词干 hedon-，与同组 hed（ἕδος / ἕδρα 坐席·安坐）词面同为 hed- 而异源，严格分家、不互列 cognates、lemma 不互串；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'hed',
    words: HED_WORDS,
    cloze: HED_CLOZE,
    clozeNotes: HED_CLOZE_NOTES,
    rootMemory: HED_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 4 harvest + 1 claude-fallback（台账 lines 1314–1318；chair 依 originForm hedra「坐席」补，chayere ← Old French ← Latin cathedra ← Greek καθέδρα κατά+ἕδρα，FALLBACK_ROOTS 已登记，读音+词源审计 PASS，decomposition 整词回指 καθέδρα / ἕδρα）；Ancient Greek ἕδος / ἕδρα / ἕζομαι「坐席·安坐」族，词干 hedr-/hedron-，与 hed-sweet（ἡδύς 甘甜）严格分家、不互列 cognates；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'lev',
    words: LEV_WORDS,
    cloze: LEV_CLOZE,
    clozeNotes: LEV_CLOZE_NOTES,
    rootMemory: LEV_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=harvest（台账 lines 1321–1325），无 fallback；Latin levare / levis「举起·减轻」族，词干 lev-/allevi-/elev-，“举”与“轻”两义同出一根；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'sorb',
    words: SORB_WORDS,
    cloze: SORB_CLOZE,
    clozeNotes: SORB_CLOZE_NOTES,
    rootMemory: SORB_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 4 harvest + 1 claude-fallback（台账 lines 1328–1332；absorption 依 originForm sorbeo「吸入」补，FALLBACK_ROOTS 已登记，读音+词源审计 PASS）；Latin sorbeo「吸入·啜饮」族，adsorb（表面吸附，ad-）与 absorb（内部吸收，ab-）按方向分家；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'scand',
    words: SCAND_WORDS,
    cloze: SCAND_CLOZE,
    clozeNotes: SCAND_CLOZE_NOTES,
    rootMemory: SCAND_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-06',
      note: '本根 5 词全部 origin=claude-fallback（台账 lines 1335–1339；机械池 0/5，冻结拼写 scand 无候选行命中，依 originForm scando / scansus「攀登」补 scan/ascend/descend/transcend/condescend，词干 scend-/scans-，FALLBACK_ROOTS 已登记，读音+词源审计 PASS）；Latin scando「攀登·登爬」族，方向词缀定词义；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-36',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-06',
  note: 'D15 M4 wave-6 组起草：hed-sweet/hed/lev/sorb/scand；hed-sweet（ἡδύς 甘甜·惬意）与 hed（ἕδος/ἕδρα 坐席·安坐）同形异义严格分家，互不列 cognates；sorb 第 5 词 absorption、hed 的 chair 与 scand 全 5 词为 claude-fallback，FALLBACK_ROOTS 已登记。',
};
