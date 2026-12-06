import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-6 组草稿 group-37：
 * sed（sedeo / sessus 坐·安坐）· sed-calm（sedo / sedatus 安定·镇静）·
 * stell（στέλλω / στάλσις / στολή 派遣·整备）·
 * stell-star（stella 星辰·星光）· ten-stretch（τείνω / τόνος / τονικός 拉伸·绷长）。
 *
 * 硬边界（本组核心）：
 * - 同形异义红线一：sed「坐·安坐」与 sed-calm「安定·镇静」共享拼写 sed，按
 *   coreImage 严格分家。sed 族只讲「坐着/坐定」：sedentary/supersede/sedulous/
 *   reside/session；sed-calm 族只讲「使安定/沉淀/镇静」：sedative/sediment/
 *   sedimentary/settle/sedate。两族互不列 cognates，lemma 不互串。
 * - settle 为日耳曼同源使役词（PIE *sed-「使坐定」，与拉丁 sēdāre 同出），
 *   decomposition lemma 回指 'sed-'，irregularities 标注 cognate 与方向差异。
 * - 同形异义红线二：stell「派遣·整备」与 stell-star「星辰·星光」共享拼写
 *   stell，严格分家。stell 机械池 3 词（constellate/constellation/stellar）全为
 *   stella 星辰词，属 harvest 噪声，故 5 词全部 claude-fallback，证据链走希腊
 *   στέλλω「派遣·整备」；stell-star 才是 stella 星辰族。
 * - stole 取名词义「法衣·披肩」（στολή），不是 steal 的过去式；例句、释义、
 *   cloze 全部落在法衣义。
 * - 同形异义红线三：ten-stretch（Greek τείνω/τόνος 拉伸）与 group-38 的
 *   ten（Latin teneo/tentus 握住）异源异根。本组 lemma/coreImage 只归拉伸族，
 *   不与 group-38 的 ten 互列 cognates、不串 lemma。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行
 * （lines 1342–1374），pos/cefr 与台账逐词核对相等（闸门只查 surface 覆盖，
 * pos/cefr 等值由父会话独立比对器拦截，此处已自查）。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 820 词 ∪ 本组 25 词；本波 30 根全部为台账新根，
 * 本组 25 词在已落盘 820 词中均无同根词条，故各词 cognates 只取本根 5 词内的
 * 其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── sed（sedeo / sessus 坐·安坐） ───────────────────────────

const SED_COGNATES = ['sedentary', 'supersede', 'sedulous', 'reside', 'session'] as const;

const SED_WORDS: DraftWord[] = [
  {
    surface: 'sedentary',
    pos: 'adj',
    cefr: 'C1',
    gloss: '久坐的，需要坐着的',
    decomposition: [
      {
        form: 'sed',
        lemma: 'sedeo / sessus',
        type: 'root',
        lang: 'latin',
        coreImage: '坐·安坐',
        stemVariant: 'present',
      },
      { form: 'entary', lemma: '-entārius（…状态的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '处于坐着状态的' },
    ],
    morphemeGloss:
      'sed-(sedeō「坐」的词干) + -entary(-entārius「处于…状态的」形容词尾)：长期处于坐着状态的 → 久坐的、需要坐着的',
    mnemonic:
      '体检表让填日常活动量，你盯着“每周运动几次”那一栏，脑子里浮现的却是自己从早到晚钉在工位上的样子——整天 sed(坐) 着，就是 sedentary',
    examples: [
      {
        en: 'The clinic warned that a sedentary job can weaken the back even when the chair feels comfortable.',
        zh: '诊所提醒，即使椅子坐着舒服，久坐的工作也可能让背部变弱。',
      },
    ],
    collocations: ['a sedentary lifestyle', 'sedentary work', 'sedentary habits'],
    synonyms: ['desk-bound', 'inactive', 'sitting'],
    antonyms: ['active', 'mobile'],
    cognates: SED_COGNATES.filter((s) => s !== 'sedentary'),
    irregularities: [
      'root-teaching-required：sedentary 是 sedeo/sessus「坐·安坐」根 C1 锚点——sed-(坐) + -entary(-entārius 处于…状态的) 把“久坐的”还原成“整天坐着的状态”，学生由此抓住 sed- 家族“坐”的空间意象，再进 session / reside / supersede / sedulous 时能区分“坐”与 sed-calm 的“镇静”。',
      '同形/多义划界：本组 sed 是 Latin sedeo/sessus「坐」，不是 sed-calm 的 sedo/sedatus「安定·镇静」；sedentary 与 sedate 都含 sed- 词面，但前者是“坐着的”，后者是“镇静的”，教学必须分列。',
      '词源引文：cache 原文明写 sedentārius < sedeō（to sit, to be seated），与“久坐”义直接对齐；-entārius 在英语中经法语 sédentaire 弱化为 -entary。',
    ],
    frequencyRank: 14500,
    difficulty: 3,
  },
  {
    surface: 'supersede',
    pos: 'v',
    cefr: 'C1',
    gloss: '取代，替代；废止',
    decomposition: [
      { form: 'super', lemma: 'super-（在…之上）', type: 'prefix', lang: 'latin', coreImage: '凌驾于上' },
      {
        form: 'sed',
        lemma: 'sedeo / sessus',
        type: 'root',
        lang: 'latin',
        coreImage: '坐·安坐',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-ēre（拉丁第一变位动词尾）', type: 'suffix', lang: 'latin', coreImage: '坐上去的动作' },
    ],
    morphemeGloss:
      'super-(在…之上) + sed-(sedeō「坐」) + -e(-ēre 动词尾)：坐到别人的位置之上、把原位者压下去 → 取代、替代；规则或安排被新的覆盖 → 废止',
    mnemonic:
      '旧款手机说明书还压在抽屉底，柜台却已经摆上新机型——新机器直接“坐到”旧机器的位置上，那个动作就是 super(上) + sed(坐) = supersede',
    examples: [
      {
        en: 'The new safety rule will supersede every instruction posted in the workshop last year.',
        zh: '新的安全规程将取代车间里去年张贴的所有说明。',
      },
    ],
    collocations: ['supersede an old rule', 'supersede a contract', 'superseded by a newer model'],
    synonyms: ['replace', 'supplant', 'displace'],
    antonyms: ['retain', 'preserve'],
    cognates: SED_COGNATES.filter((s) => s !== 'supersede'),
    irregularities: [
      'root-teaching-required：supersede 是 sedeo/sessus「坐」根 C1 动词锚点——super-(在…之上) + sed-(坐) + -e(-ēre 动词尾) 把“取代”还原成“坐到原位之上”，学生由此看到“坐”可引出“占据位置”的竞争义，再进 reside / session / sedentary / sedulous 时仍能守住坐的意象。',
      '拼写红线：正确拼写是 supersede，不是 supercede；cache 原文特别说明 c 来自与 sedeo 无关的 cedo「让步」，supercede 是常见误拼。教学中可把 -sede 直接读作“坐上去”。',
      '语义演化：拉丁 supersedeō 原有“暂缓、搁置”义，cache 原文写明英语“replace（取代）”义约在 1642 年因与 precede 类比而发展；本卡取台账动词主干“取代、替代；废止”。',
    ],
    frequencyRank: 11800,
    difficulty: 3,
  },
  {
    surface: 'sedulous',
    pos: 'adj',
    cefr: 'C1',
    gloss: '勤勉的，孜孜不倦的',
    decomposition: [
      {
        form: 'sed',
        lemma: 'sedeo / sessus',
        type: 'root',
        lang: 'latin',
        coreImage: '坐·安坐',
        stemVariant: 'present',
      },
      { form: 'ulous', lemma: '-ulus + -ous（持续状态的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '持续安坐做事的' },
    ],
    morphemeGloss:
      'sed-(坐·安坐，教学词干) + -ulous(-ulus/-ous「持续…状态的」形容词尾)：长时间安稳坐住、一件事做到底 → 勤勉的、孜孜不倦的',
    mnemonic:
      '同事午休回来，发现你还在同一张纸上推演同一道题，连咖啡杯都没挪过——那种坐得住、不抬头的劲儿，就是 sedulous',
    examples: [
      {
        en: 'A sedulous translator checked every footnote twice before sending the manuscript to the publisher.',
        zh: '那位勤勉的译者把每条脚注都核对了两遍，才把书稿交给出版社。',
      },
    ],
    collocations: ['a sedulous worker', 'sedulous attention to detail', 'sedulous research'],
    synonyms: ['diligent', 'industrious', 'assiduous'],
    antonyms: ['lazy', 'negligent'],
    cognates: SED_COGNATES.filter((s) => s !== 'sedulous'),
    irregularities: [
      'root-teaching-required：sedulous 是本组 sedeo/sessus「坐·安坐」根的教学难点锚点——本卡按台账归入 sed 族，用“坐得住、一件事做到底”串讲 sed-(安坐) + -ulous(持续状态)，帮助学生把“勤勉”接回坐的意象；再进 sedentary / session / reside / supersede 时能看见同一组词面。',
      'needs-review：cache 对 sedulous 的引文并不直接写 sedeō，而写 sēdulus（diligent, industrious），并推测其可能来自 sē-(without) + dolus（deceit），根标为 PIE *del-。台账与冻结根仍按 sed 族教学，故拆解保留台账归属，但此词的直接词源分歧须由证据层人工裁决，不得当作已核验。',
      '形近辨析：sedulous（勤勉的）与 sedentary（久坐的）同含 sed- 词面却义向不同；与ulous 后缀的 granulous 等词不同族。教学只把“坐得住→勤奋”当作本卡记忆桥，不把 cache 的 *del- 证据改写成 sedeo。',
    ],
    frequencyRank: 42000,
    difficulty: 3,
  },
  {
    surface: 'reside',
    pos: 'v',
    cefr: 'B1',
    gloss: '居住；存在于',
    decomposition: [
      { form: 're', lemma: 're-（回·向后）', type: 'prefix', lang: 'latin', coreImage: '退回原处' },
      {
        form: 'resid',
        lemma: 'sedeo / sessus',
        type: 'root',
        lang: 'latin',
        coreImage: '坐·安坐',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-ēre（拉丁动词尾）', type: 'suffix', lang: 'latin', coreImage: '坐定下来的动作' },
    ],
    morphemeGloss:
      're-(回、向后) + resid-(sedeō 的 residēre「退回去坐定」词干) + -e(-ēre 动词尾)：退回去坐定、长期停在某处 → 居住；性质或权力停留在某范围内 → 存在于',
    mnemonic:
      '搬家那天你把最后一箱书放进空房间，然后在窗边坐下——从奔波中退回来、真正坐定的地方，就是你 reside 的家',
    examples: [
      {
        en: 'My aunt resides in a narrow house beside the canal and keeps a small boat at the door.',
        zh: '我姑妈住在运河边的一栋窄房子里，门口还系着一条小船。',
      },
    ],
    collocations: ['reside in the city', 'reside abroad', 'authority resides with the board'],
    synonyms: ['live', 'dwell', 'inhabit'],
    cognates: SED_COGNATES.filter((s) => s !== 'reside'),
    irregularities: [
      'root-teaching-required：reside 是 sedeo/sessus「坐·安坐」根 B1 动词锚点——re-(回) + resid-(退回坐定的词干) + -e(-ēre 动词尾) 把“居住”还原成“退回去坐定的地方”，学生由此抓住“坐定 → 停住 → 居住”的路径，再进 session / sedentary / supersede / sedulous 时仍能认出坐的底色。',
      '词源引文：cache 原文明写 resideō = re-（back）+ sedeō（sit），并给出 reside 的“dwell（居住）”义；英语常以 authority/power resides with… 表示“权力存在于…”，是“坐定于某处”的抽象延伸。',
      '词干变体：英语 reside 的 -sid- 来自拉丁 residēre 的连接元音与词干 resid-，本卡 root form 取 resid，正是台账登记的 resid- 变体，不写成 sede。',
    ],
    frequencyRank: 5200,
    difficulty: 2,
  },
  {
    surface: 'session',
    pos: 'n',
    cefr: 'A2',
    gloss: '一场，一次会议；学期',
    decomposition: [
      {
        form: 'sess',
        lemma: 'sedeo / sessus',
        type: 'root',
        lang: 'latin',
        coreImage: '坐·安坐',
        stemVariant: 'participle',
      },
      { form: 'ion', lemma: '-tiō（动作·期间名词尾）', type: 'suffix', lang: 'latin', coreImage: '坐在一起的期间' },
    ],
    morphemeGloss:
      'sess-(sedeō 的分词词干「坐」) + -ion(-tiō 行为·期间名词尾)：大家坐在一起的一段时间 → 一场会议、一次会谈；学校坐满一学期 → 学期',
    mnemonic:
      '会议室的灯一直亮到晚上九点，白板擦了又写——一群人围着桌子坐(sess)完的一整段时间，就是 session',
    examples: [
      {
        en: 'We booked a quiet room for the afternoon session so the workshop could run without interruptions.',
        zh: '我们为下午那场活动订了一间安静的房间，好让工作坊不被打断。',
      },
    ],
    collocations: ['a training session', 'morning session', 'school session'],
    synonyms: ['meeting', 'sitting', 'period'],
    cognates: SED_COGNATES.filter((s) => s !== 'session'),
    irregularities: [
      'root-teaching-required：session 是 sedeo/sessus「坐·安坐」根 A2 入口——sess-(坐的分词词干) + -ion(-tiō 期间名词) 把“会议、一场”还原成“大家坐在一起的一段时间”，学生由此抓住 A2 高频词 session 的坐意象，再进 reside / sedentary / supersede / sedulous 时有共同抓手。',
      '词源引文：cache 原文明写 session < sessiō（a sitting）< sedeō（sit），与“坐在一起的期间”直接对齐；-tiō 在英语中经法语 -tion 弱化为 -ion。',
      '多义注记：session 还可指“学期、上课时段”（a school session）与计算机“会话”（a login session），均是“一段坐定使用的时间”；本卡取台账 A2 常用义“一场，一次会议；学期”。',
    ],
    frequencyRank: 1400,
    difficulty: 1,
  },
];

const SED_CLOZE: DraftCloze[] = [
  {
    wordId: 'sedentary',
    sentence: 'The physiotherapist asked how many hours of ____ work the new patient did each day.',
  },
  {
    wordId: 'supersede',
    sentence: 'The city council voted to ____ the old zoning plan with a stricter coastal one.',
  },
  {
    wordId: 'sedulous',
    sentence: 'Her ____ checking of every invoice caught a duplicate payment before the audit began.',
  },
  {
    wordId: 'reside',
    sentence: 'The ancient manuscript says the missing seal was once believed to ____ inside the library wall.',
  },
  {
    wordId: 'session',
    sentence: 'The morning ____ ended at noon, and the delegates returned after lunch for the next item.',
  },
];

const SED_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'sedentary',
    translation: '理疗师询问新病人每天做多少小时需要坐着的工作。',
    explanation:
      'hours of ____ work each day 中空位由“小时数”修饰、与 job 的日常活动量相关，语义是“要坐着做的工作”；sed-(坐) + -entary(-entārius 处于…状态的) 即“久坐的”，故选 sedentary；supersede 是动词、sedulous 是“勤勉的”却不能由小时数衡量、reside 是动词、session 是名词，均不合 hours of ____ work 的形容词位。',
  },
  {
    wordId: 'supersede',
    translation: '市议会投票以一份更严格的沿海规划取代旧的分区方案。',
    explanation:
      'voted to ____ the old zoning plan 中空位在 to 之后、带 the old zoning plan 宾语，要求“用新方案覆盖旧方案”的及物动词原形；super-(在…之上) + sed-(坐) + -e(-ēre 动词尾) 即“坐到原位之上”，故选 supersede；sedentary / sedulous 是形容词，session 是名词，reside 是动词但表示“居住”，都不能带宾语完成“取代”。',
  },
  {
    wordId: 'sedulous',
    translation: '她勤勉地逐张核对发票，在审计开始前就发现了一笔重复付款。',
    explanation:
      'Her ____ checking of every invoice 中空位修饰动名词 checking，需要一个形容人的工作态度；“逐张核对到查出重复付款”体现持续、细致、不肯漏掉，sed-(坐得住) + -ulous(持续状态) 即“勤勉的”，故选 sedulous；sedentary 描述坐着的状态，不是认真程度，reside 与 session 不是形容词，supersede 是动词，均不能修饰 checking。',
  },
  {
    wordId: 'reside',
    translation: '那部古代手稿说，人们一度相信失踪的印章藏在图书馆的墙里。',
    explanation:
      'be believed to ____ inside the library wall 中空位是 believe 的补足语、与 inside the library wall 搭配，表示“存在于、位于某处”；re-(回) + resid-(坐定) + -e(-ēre 动词尾) 即“坐定在某处”，故选 reside；supersede 需要被取代的宾语，session 是名词，sedentary / sedulous 是形容词，都不能在 to ____ inside 中表示存在位置。',
  },
  {
    wordId: 'session',
    translation: '上午那场会议中午结束，代表们午饭后回来讨论下一项议题。',
    explanation:
      'The morning ____ ended at noon 中空位是定冠词 the 与 morning 修饰的名词，语义是一场有起止时间的会议；sess-(坐的分词词干) + -ion(-tiō 期间名词) 即“坐在一起的一段时间”，故选 session；sedentary / sedulous 是形容词，supersede 与 reside 是动词，都不是可被 morning 修饰、能在 noon 结束的名词。',
  },
];

const SED_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '坐着的状态',
      gloss: 'sedentārius：长期处于坐着的状态',
      hook: '体检表前想起自己整天钉在工位上',
      words: ['sedentary'],
    },
    {
      sense: '坐到别人的位置上',
      gloss: 'supersedeō：super(上) + sedēre(坐)，压过原位',
      hook: '新机型直接摆上旧机型的位置',
      words: ['supersede'],
    },
    {
      sense: '坐得住的勤勉',
      gloss: 'sēdulus：教学桥“安坐做事、做到底”',
      hook: '午休回来你还在同一张纸上推演',
      words: ['sedulous'],
    },
    {
      sense: '退回坐定',
      gloss: 'residēre：re(回) + sedēre(坐)，停住居住',
      hook: '搬完最后一箱书，在窗边坐下',
      words: ['reside'],
    },
    {
      sense: '坐在一起的一段时间',
      gloss: 'sessiō：a sitting，会议与会期',
      hook: '会议室的灯一直亮到晚上九点',
      words: ['session'],
    },
  ],
  memoryHook:
    'sedeo / sessus「坐·安坐」：先坐成 sedentary(久坐的)，坐到高位 supersede(取代)，坐得住才 sedulous(勤勉)，退回去坐定 reside(居住)，一群人坐完一段 session(会议)——五词都从“坐”出发，只是坐的位置与结果不同。',
  analogies: [
    'sedentary 与 session 都是“坐”，一个是坐着的状态，一个是坐在一起的一段时间：一静一动地坐。',
    'reside 与 supersede 都涉及“位置”：reside 是退回去坐定在某处，supersede 是坐到别人的位置上。',
    'sedulous 与 sedentary 词面最像：前者借“坐得住”讲勤奋，后者讲身体少动；教学必须用语境与词性分开。',
  ],
};

// ─────────────────────────── sed-calm（sedo / sedatus 安定·镇静） ───────────────────────────

const SED_CALM_COGNATES = ['sedative', 'sediment', 'sedimentary', 'settle', 'sedate'] as const;

const SED_CALM_WORDS: DraftWord[] = [
  {
    surface: 'sedative',
    pos: 'n',
    cefr: 'B1',
    gloss: '镇静剂',
    decomposition: [
      {
        form: 'sedat',
        lemma: 'sedo / sedatus',
        type: 'root',
        lang: 'latin',
        coreImage: '安定·镇静',
        stemVariant: 'participle',
      },
      { form: 'ive', lemma: '-īvus（起…作用的名词·形容词尾）', type: 'suffix', lang: 'latin', coreImage: '起镇静作用之物' },
    ],
    morphemeGloss:
      'sedat-(sēdāre「使安定、镇静」的分词词干) + -ive(-īvus「起…作用的」词尾)：使神经系统安定下来的东西 → 镇静剂',
    mnemonic:
      '手术前护士递来一颗白色小药片，说明“会让你平静下来”——那颗把紧绷情绪 sedat(安定) 下去的药，就是 sedative',
    examples: [
      {
        en: 'The doctor prescribed a mild sedative so the anxious patient could sleep before the scan.',
        zh: '医生开了一剂温和的镇静剂，好让焦虑的病人在扫描前入睡。',
      },
    ],
    collocations: ['a mild sedative', 'take a sedative', 'sedative effect'],
    synonyms: ['tranquilizer', 'calming drug'],
    antonyms: ['stimulant'],
    cognates: SED_CALM_COGNATES.filter((s) => s !== 'sedative'),
    irregularities: [
      'root-teaching-required：sedative 是 sedo/sedatus「安定·镇静」根 B1 名词锚点——sedat-(使安定的分词词干) + -ive(起…作用的) 把“镇静剂”还原成“使神经安定之物”，学生由此抓住 sed-calm 的使动方向，再进 settle / sediment / sedimentary / sedate 时不会与 sed(坐) 混。',
      '同形/多义划界：sedative 与 sedentary 都以 sed- 开头，但前者是 sedo/sedatus「安定·镇静」，后者是 sedeo「坐」；sed-calm 族讲“压下去、静下来”，本卡名词义是药剂。',
      '词源引文：cache 原文给出 sedative < 中古英语 sedatif < 古法语/中古荷兰语 sedatif < 拉丁 medievale sēdātīvus，并注明现代拼写受 sedate + -ive 影响；-īvus 表“起…作用的”。',
    ],
    frequencyRank: 21000,
    difficulty: 2,
  },
  {
    surface: 'sediment',
    pos: 'n',
    cefr: 'B2',
    gloss: '沉淀物，沉积物',
    decomposition: [
      {
        form: 'sed',
        lemma: 'sedo / sedatus',
        type: 'root',
        lang: 'latin',
        coreImage: '安定·镇静',
        stemVariant: 'present',
      },
      { form: 'iment', lemma: '-imentum（动作结果名词尾）', type: 'suffix', lang: 'latin', coreImage: '落定后积成的东西' },
    ],
    morphemeGloss:
      'sed-(sēdāre「使安定、使落定」的教学词干) + -iment(-imentum 动作结果名词尾)：被安定下来、落到底部积成的东西 → 沉淀物、沉积物',
    mnemonic:
      '晃动的泥水瓶静置一夜，粗砂先落底、细泥再压上——被“安定”下来、堆在瓶底的那一层，就是 sediment',
    examples: [
      {
        en: 'After the flood, a brown layer of sediment covered the tiles at the bottom of the pool.',
        zh: '洪水退去后，泳池底部的瓷砖上盖着一层褐色沉积物。',
      },
    ],
    collocations: ['river sediment', 'sediment at the bottom', 'layer of sediment'],
    synonyms: ['deposit', 'silt', 'dregs'],
    cognates: SED_CALM_COGNATES.filter((s) => s !== 'sediment'),
    irregularities: [
      'root-teaching-required：sediment 是 sed-calm「安定·镇静」根 B2 名词锚点——sed-(使落定的词干) + -iment(-imentum 结果名词) 把“沉淀物”还原成“被安定下来、积在底部的东西”，学生由此抓住“静下来→落定→沉积”的方向，再进 sedimentary / settle / sedate / sedative 时能守住分家。',
      'needs-review：cache 原文写 sedimentum < sedeō，并给出 PIE *sed- 根；它并未明写 sēdō「使安定」这一使动形式。台账把 sediment 按“安定·沉淀”分入 sed-calm，本卡据台账与 coreImage 串讲，直接词源的 sedēre/sēdō 取舍留证据层人工裁决。',
      '形近辨析：sediment 是名词“沉积物”，sedentary 是“久坐的”，sedulous 是“勤勉的”；三者词面相近却分属不同根或不同义向，不能只凭 sed- 联想。',
    ],
    frequencyRank: 16800,
    difficulty: 3,
  },
  {
    surface: 'sedimentary',
    pos: 'adj',
    cefr: 'C1',
    gloss: '沉积的，沉积形成的',
    decomposition: [
      {
        form: 'sediment',
        lemma: 'sedo / sedatus',
        type: 'root',
        lang: 'latin',
        coreImage: '安定·镇静',
        stemVariant: 'present',
      },
      { form: 'ary', lemma: '-ārius（属于…的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '由沉积过程形成的' },
    ],
    morphemeGloss:
      'sediment-(沉淀物词干，本卡 root 形式) + -ary(-ārius「属于…的」形容词尾)：由沉积物一层层压成的 → 沉积的、沉积形成的',
    mnemonic:
      '地质导游敲了敲崖壁，岩层像千层蛋糕一样横铺开——那不是火成的，是一层 sediment(沉积) 叠一层压出来的 sedimentary',
    examples: [
      {
        en: 'The field guide identified the pale cliff as sedimentary rock because its layers were clearly visible.',
        zh: '野外手册根据清晰可见的层理，把那道浅色崖壁认定为沉积岩。',
      },
    ],
    collocations: ['sedimentary rock', 'sedimentary layers', 'sedimentary basin'],
    synonyms: ['stratified', 'deposit-formed'],
    cognates: SED_CALM_COGNATES.filter((s) => s !== 'sedimentary'),
    irregularities: [
      'root-teaching-required：sedimentary 是 sed-calm「安定·镇静」根 C1 形容词锚点——sediment-(沉积物词干) + -ary(-ārius 属于…的) 把“沉积的”还原成“由沉积过程形成的”，学生由此把 sediment(结果) 与 sedimentary(性质) 连成一条“落定成层”的线。',
      '构词注记：cache 只给出 sediment + -ary 的英语加词分析，未展开拉丁 sēdimentārius；本卡 root form 取 sediment，lemma 仍回指冻结 originForm sedo / sedatus，词素义据台账 sediment 家族串讲。',
      '形近辨析：sedimentary(沉积的) 是 sediment(沉积物) 的性质形容词；sedate(镇静的) 虽同属 sed-calm 族，却表示情绪平静，不能用来形容岩层。',
    ],
    frequencyRank: 33500,
    difficulty: 3,
  },
  {
    surface: 'settle',
    pos: 'v',
    cefr: 'B1',
    gloss: '解决，确定；定居；沉淀',
    decomposition: [
      {
        form: 'setl',
        lemma: 'sed-',
        type: 'root',
        lang: 'other',
        coreImage: '坐定·安定',
      },
      { form: 'e', lemma: '-le（日耳曼反复·使役动词尾）', type: 'suffix', lang: 'old-english', coreImage: '使…坐定下来' },
    ],
    morphemeGloss:
      'setl-(PIE *sed-「坐」的日耳曼词干，经古英语 setlan「使坐定、使安顿」) + -e(-le 反复·使役动词尾)：使问题、人或颗粒坐定下来 → 解决、确定；定居；沉淀',
    mnemonic:
      '争论吵到一半，主持人把最后一条意见写上白板并画圈——大家终于“坐”到同一结论上，这个动作就是 settle',
    examples: [
      {
        en: 'The neighbors met for an hour and managed to settle the parking dispute without calling the police.',
        zh: '邻居们谈了一个小时，没叫警察就把停车位争执解决了。',
      },
    ],
    collocations: ['settle a dispute', 'settle down', 'settle in a new town'],
    synonyms: ['resolve', 'fix', 'calm down'],
    antonyms: ['stir up', 'leave unresolved'],
    cognates: SED_CALM_COGNATES.filter((s) => s !== 'settle'),
    irregularities: [
      'root-teaching-required：settle 是 sed-calm「安定·镇静」根 B1 动词锚点——setl-(PIE *sed-「坐」的日耳曼词干) + -e(-le 使役尾) 把“解决、定居、沉淀”统一成“使…坐定下来”，学生由此看到“安静→落定→解决”的一图多义。',
      'cognate 标注：settle 不是拉丁 sedō/sedātus 的直接派生，而是 PIE *sed- 的日耳曼同源使役词；它与拉丁 sēdāre 同出“使坐定”，方向一致、谱系不同。decomposition lemma 按本组红线回指 sed-，教学中把它作为 sed-calm 的 cognate 讲，不与 sed(坐) 族互列 cognates。',
      '词源引文：cache 原文写明 settle 由古英语 setlan（to settle, seat, put to rest）与中古英语 sahtlen（to reconcile, calm, subside）合并而来，并注明古高地/现代德语 siedeln 与前一支相关；本卡取动词主干“解决；定居；沉淀”。',
    ],
    frequencyRank: 700,
    difficulty: 2,
  },
  {
    surface: 'sedate',
    pos: 'adj',
    cefr: 'C1',
    gloss: '镇静的，沉着的；（动作）不慌不忙的',
    decomposition: [
      {
        form: 'sedat',
        lemma: 'sedo / sedatus',
        type: 'root',
        lang: 'latin',
        coreImage: '安定·镇静',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-us/-a/-um（过去分词形容词尾）', type: 'suffix', lang: 'latin', coreImage: '已被安定下来的' },
    ],
    morphemeGloss:
      'sedat-(sēdō「使安定、镇静」的过去分词词干) + -e(-us/-a/-um 形容词尾，经古法语)：已经被安定下来的、情绪不乱的 → 镇静的，沉着的；节奏不急不躁的',
    mnemonic:
      '电梯突然卡住，别人拍门喊叫，旁边一位老人只是把拐杖放好、慢慢看表——那份不慌不忙的镇定，就是 sedate',
    examples: [
      {
        en: 'Even as the storm rattled the windows, the nurse kept a sedate voice while checking the patients.',
        zh: '尽管暴风雨把窗户震得发响，护士查看病人时仍保持着沉着的语调。',
      },
    ],
    collocations: ['a sedate pace', 'sedate manner', 'sedate neighborhood'],
    synonyms: ['calm', 'composed', 'unhurried'],
    antonyms: ['agitated', 'frantic'],
    cognates: SED_CALM_COGNATES.filter((s) => s !== 'sedate'),
    irregularities: [
      'root-teaching-required：sedate 是 sedo/sedatus「安定·镇静」根 C1 形容词锚点——sedat-(被使安定的分词词干) + -e(分词形容词尾) 把“沉着的、不慌不忙的”还原成“已被安定下来的状态”，学生由此抓住 sed-calm 的结果态，再进 sedative / settle / sediment / sedimentary 时能区分“镇静”与“坐”。',
      '词源引文：cache 原文明写形容词 sedate < 拉丁 sēdātus（calm, quiet, composed），而 sēdātus 是 sēdō（to allay, appease, calm, settle）的分词形容词，并注明 sēdō 最终来自 PIE *sed-（to sit）；本卡只讲“使安定”这一支。',
      '词性注记：sedate 也作动词“给…镇静”，但台账 pos=adj，本卡以形容词为主；sedative 是名词药剂，二者同根不同词性。',
    ],
    frequencyRank: 27500,
    difficulty: 3,
  },
];

const SED_CALM_CLOZE: DraftCloze[] = [
  {
    wordId: 'sedative',
    sentence: 'After the minor procedure, the nurse brought the patient a mild ____ to help her rest.',
  },
  {
    wordId: 'sediment',
    sentence: 'The clear spring water turned cloudy when someone stirred the ____ at the bottom of the well.',
  },
  {
    wordId: 'sedimentary',
    sentence: 'The geologist traced the bands in the cliff and concluded that the rock was ____ rather than volcanic.',
  },
  {
    wordId: 'settle',
    sentence: 'The mediator helped both companies ____ the contract argument before the delivery date passed.',
  },
  {
    wordId: 'sedate',
    sentence: 'In the crowded emergency room, the doctor stayed ____ and wrote the instructions one step at a time.',
  },
];

const SED_CALM_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'sedative',
    translation: '小手术后，护士给病人带来一剂温和的镇静剂，帮助她休息。',
    explanation:
      'a mild ____ to help her rest 中空位被 a mild 修饰、是护士带来的可给药名词，语义指向“帮助入睡的药”；sedat-(使安定) + -ive(起…作用的) 即“镇静剂”，故选 sedative；sediment 是沉积物、sedimentary 是形容词、sedate 是形容词、settle 是动词，都不能被 a mild 修饰并由护士给药。',
  },
  {
    wordId: 'sediment',
    translation: '有人搅动井底的沉淀物，原本清澈的泉水立刻变浑了。',
    explanation:
      'the ____ at the bottom of the well 中空位是被 stir（搅动）的名词，位于井底且会让水变浑，语义是沉在底部的颗粒物；sed-(使落定) + -iment(-imentum 结果名词) 即“沉淀物”，故选 sediment；settle 是动词，sedative 是药剂，sedate 是形容词，sedimentary 虽为形容词但不能被 the 直接作底部之物。',
  },
  {
    wordId: 'sedimentary',
    translation: '地质学家沿着崖壁上的条带辨认，断定那块岩石是沉积岩而非火山岩。',
    explanation:
      'the rock was ____ rather than volcanic 中空位在 was 之后、与 volcanic 并列作表语，要求描述岩石成因的形容词；sediment-(沉积物) + -ary(-ārius 属于…的) 即“由沉积过程形成的”，故选 sedimentary；sediment 是名词、settle 与 sedate 词性不合，sedative 是“镇静剂”，都不能与 volcanic 并列。',
  },
  {
    wordId: 'settle',
    translation: '调解人帮助两家公司在交货日期过去之前解决了合同争执。',
    explanation:
      'helped both companies ____ the contract argument 中空位是 help 的宾补动词原形，带 the contract argument 作宾语，语义是“把争执处理到落定”；setl-(使坐定的日耳曼词干) + -e(使役尾) 即“解决、确定”，故选 settle；sediment / sedimentary 不是动词，sedative 是名词，sedate 虽可作动词但此处不能表达“解决争执”，故排除。',
  },
  {
    wordId: 'sedate',
    translation: '在拥挤的急诊室里，那位医生始终保持沉着，一步步写下处置说明。',
    explanation:
      'the doctor stayed ____ 中空位在 stayed 之后作形容词补语，crowded emergency room 的背景要求“不慌乱”的状态；sedat-(已被安定的分词词干) + -e(分词形容词尾) 即“镇静的、沉着的”，故选 sedate；sedative 是名词、sediment 是名词、settle 是动词、sedimentary 是“沉积的”，都不能承接 stayed。',
  },
];

const SED_CALM_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '使情绪安定',
      gloss: 'sēdātīvus：起镇静作用的药剂',
      hook: '手术前护士递来的那颗白色小药片',
      words: ['sedative'],
    },
    {
      sense: '使颗粒落定',
      gloss: 'sedimentum：被安定下来、积在底部的东西',
      hook: '泥水瓶静置一夜后落底的那层砂',
      words: ['sediment'],
    },
    {
      sense: '由沉积形成',
      gloss: 'sediment + -ārius：一层层压成的性质',
      hook: '崖壁上像千层蛋糕一样横铺的岩层',
      words: ['sedimentary'],
    },
    {
      sense: '使坐定、使落定',
      gloss: 'PIE *sed- 日耳曼使役：setlan 安顿、解决',
      hook: '主持人把最后一条意见写上白板并画圈',
      words: ['settle'],
    },
    {
      sense: '已被安定下来',
      gloss: 'sēdātus：calm, quiet, composed 的分词形容词',
      hook: '电梯卡住时那位老人只是慢慢看表',
      words: ['sedate'],
    },
  ],
  memoryHook:
    'sedo / sedatus「安定·镇静」：sedative(镇静剂) 让人静，sediment(沉淀物) 让颗粒落，sedimentary(沉积的) 描述成层，settle(解决) 让争执坐定，sedate(沉着的) 让人不慌——同一方向：把躁动压下去、让事物安定。',
  analogies: [
    'sediment 与 sedimentary 是“结果—性质”：sediment 是落到底部的沉积物，sedimentary 是由这种过程形成的岩层。',
    'sedative 与 sedate 是“药—状态”：sedative 是起镇静作用的药，sedate 是被安定后的沉着状态。',
    'settle 与 sediment 都是“落定”：settle 让问题或人坐定，sediment 让颗粒沉底；一个是抽象结果，一个是具体堆积。',
  ],
};

// ─────────────────────────── stell（στέλλω / στάλσις / στολή 派遣·整备） ───────────────────────────

const STELL_COGNATES = ['apostle', 'epistle', 'apostolic', 'epistolary', 'stole'] as const;

const STELL_WORDS: DraftWord[] = [
  {
    surface: 'apostle',
    pos: 'n',
    cefr: 'C1',
    gloss: '使徒；（某事业的）早期倡导者',
    decomposition: [
      { form: 'apo', lemma: 'apo-（离开·从…出发）', type: 'prefix', lang: 'greek', coreImage: '从原地出发' },
      {
        form: 'stol',
        lemma: 'στέλλω / στάλσις / στολή',
        type: 'root',
        lang: 'greek',
        coreImage: '派遣·整备',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-os（希腊阳性名词尾，经拉丁 -us）', type: 'suffix', lang: 'greek', coreImage: '被派遣的人' },
    ],
    morphemeGloss:
      'apo-(从…离开) + stol-(στέλλω「派遣、整备」) + -e(-os/-us 人名词尾)：被从原地差遣出去的人 → 使徒；引申为某事业的早期倡导者',
    mnemonic:
      '社团要把一封倡议书送到城另一头的三所学校，大家推选最敢开口的学姐带队出发——那个被“差遣出去”的领队，就是 apostle',
    examples: [
      {
        en: 'The young organizer became an apostle of clean rivers, speaking at schools across the valley.',
        zh: '那位年轻的组织者成了清洁河流事业的倡导者，在山谷各校巡回演讲。',
      },
    ],
    collocations: ['the Twelve Apostles', 'an apostle of reform', 'a passionate apostle of'],
    synonyms: ['missionary', 'envoy', 'advocate'],
    cognates: STELL_COGNATES.filter((s) => s !== 'apostle'),
    irregularities: [
      'root-teaching-required：apostle 是 στέλλω「派遣·整备」根 C1 名词锚点——apo-(从…出发) + stol-(派遣、整备) + -e(人名词尾) 把“使徒”还原成“被差遣出去的人”，学生由此抓住 stell 族“send”的动作方向，再进 epistle / apostolic / epistolary / stole 时不会误认成 stella 星辰。',
      '同形异义红线：本词属 stell（Greek στέλλω 派遣·整备），机械池 3 个星辰词是 harvest 噪声；apostle 不是 constellation/stellar 所代表的 stell-star 族，也不与星辰族互列 cognates。',
      '词源引文：cache 原文写 apostle < 中古英语 apostle < 古法语 apostle < 拉丁 apostolus < 希腊 ἀπόστολος（one sent forth）；“差遣出去”义直接支撑本卡。',
    ],
    frequencyRank: 17500,
    difficulty: 3,
  },
  {
    surface: 'epistle',
    pos: 'n',
    cefr: 'C2',
    gloss: '书信；（尤指宗教）使徒书信',
    decomposition: [
      { form: 'epi', lemma: 'epi-（向·在…之上）', type: 'prefix', lang: 'greek', coreImage: '把话送向对方' },
      {
        form: 'st',
        lemma: 'στέλλω / στάλσις / στολή',
        type: 'root',
        lang: 'greek',
        coreImage: '派遣·整备',
        stemVariant: 'present',
      },
      { form: 'le', lemma: '-ē（信件名词尾，经拉丁 epistola）', type: 'suffix', lang: 'greek', coreImage: '被送出去的一封信' },
    ],
    morphemeGloss:
      'epi-(向、对着) + st-(στέλλω「派遣、寄送」的词干) + -le(-ē 信件名词尾，拉丁 epistola)：被送向对方的一段成文消息 → 书信；新约中使徒所写的书信 → 使徒书信',
    mnemonic:
      '旧书店里摊开一本薄册，扉页印着“致某某教会”——把一封写好的话 stell(寄出) 给特定收信人，就是 epistle',
    examples: [
      {
        en: 'The seminar compared one ancient epistle with a modern letter written to a distant friend.',
        zh: '研讨课把一封古代书信与一封写给远方友人的现代信件作了比较。',
      },
    ],
    collocations: ['an epistle to the Romans', 'write an epistle', 'an ancient epistle'],
    synonyms: ['letter', 'missive', 'correspondence'],
    cognates: STELL_COGNATES.filter((s) => s !== 'epistle'),
    irregularities: [
      'root-teaching-required：epistle 是 στέλλω「派遣·整备」根 C2 名词锚点——epi-(向对方) + st-(寄送词干) + -le(信件名词尾) 把“书信”还原成“被送出去的一段成文消息”，学生由此把“派遣”与“寄信”接在一起，再进 epistolary / apostle / apostolic / stole 时能守住 stell 的 send 意象。',
      '同形异义红线：epistle 属希腊 στέλλω「派遣」族，与拉丁 stella「星辰」的 stell-star 族词面同为 stell 却异源，不能互列 cognates；本卡 lemma 只回指 στέλλω / στάλσις / στολή。',
      '词源引文：cache 原文写 epistle < 中古/古英语 epistol < 拉丁 epistola < 希腊 ἐπιστολή（letter; message）< ἐπιστέλλω（to inform by, or to send, a letter or message），其中 ἐπι- + στέλλω 明确对应“把消息送向对方”。',
    ],
    frequencyRank: 45500,
    difficulty: 3,
  },
  {
    surface: 'apostolic',
    pos: 'adj',
    cefr: 'C2',
    gloss: '使徒的；使徒时代的',
    decomposition: [
      { form: 'apo', lemma: 'apo-（离开·从…出发）', type: 'prefix', lang: 'greek', coreImage: '由差遣而来' },
      {
        form: 'stol',
        lemma: 'στέλλω / στάλσις / στολή',
        type: 'root',
        lang: 'greek',
        coreImage: '派遣·整备',
        stemVariant: 'present',
      },
      { form: 'ic', lemma: '-ikos（属于…的形容词尾，经拉丁 -icus）', type: 'suffix', lang: 'greek', coreImage: '属于差遣者群体的' },
    ],
    morphemeGloss:
      'apo-(由…差遣) + stol-(στέλλω「派遣、整备」) + -ic(-ikos 属于…的形容词尾)：属于使徒、与使徒相关的 → 使徒的；与使徒时代相连的',
    mnemonic:
      '历史课讲到一封写于第一世纪的文件，老师说它保留着“最初差遣者群体”的印记——那层属于 apostle(使徒) 的性质，就是 apostolic',
    examples: [
      {
        en: 'The museum labels the manuscript as an apostolic letter because it records the earliest mission network.',
        zh: '博物馆把这份手稿标注为使徒书信，因为它记录了最早的传教网络。',
      },
    ],
    collocations: ['apostolic succession', 'an apostolic letter', 'apostolic age'],
    synonyms: ['missionary', 'ministerial'],
    cognates: STELL_COGNATES.filter((s) => s !== 'apostolic'),
    irregularities: [
      'root-teaching-required：apostolic 是 στέλλω「派遣·整备」根 C2 形容词锚点——apo-(差遣) + stol-(派遣词干) + -ic(-ikos 属于…的) 把“使徒的”还原成“属于差遣者群体的”，学生由此把 apostle(人) 与 apostolic(性质) 连起来，再进 epistle / epistolary / stole 时能辨认 stell 的 send 家族。',
      '词源引文：cache 原文只给两步：apostolic < 拉丁 apostolicus（apostolic）< 希腊 ἀποστολικός（apostolic）；本卡把 ἀποστολ- 还原为 apo- + στέλλω 的派遣结构，依据冻结 originForm 与台账 stell 口径。',
      '同形异义红线：apostolic 不是 stellar/constellate/stellate 的星辰形容词；拉丁 apostolicus 与 stella 无直接同源关系，两族不得互列 cognates。',
    ],
    frequencyRank: 51500,
    difficulty: 3,
  },
  {
    surface: 'epistolary',
    pos: 'adj',
    cefr: 'C2',
    gloss: '书信的；书信体的',
    decomposition: [
      { form: 'epi', lemma: 'epi-（向·在…之上）', type: 'prefix', lang: 'greek', coreImage: '信件朝向收件人' },
      {
        form: 'stol',
        lemma: 'στέλλω / στάλσις / στολή',
        type: 'root',
        lang: 'greek',
        coreImage: '派遣·整备',
        stemVariant: 'present',
      },
      { form: 'ary', lemma: '-ārius（与…有关的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '属于书信形式的' },
    ],
    morphemeGloss:
      'epi-(向对方) + stol-(στέλλω「派遣、寄送」) + -ary(-ārius 与…有关的形容词尾，拉丁 epistolārius)：与书信形式有关的 → 书信的；用书信方式展开的 → 书信体的',
    mnemonic:
      '小说不写“他想了想”，而是一封接一封把心事寄出去——整本书靠信件推进，这种“用 stell(寄) 写成”的形式，就是 epistolary',
    examples: [
      {
        en: 'The author chose an epistolary novel so readers could watch the friendship unfold through their letters.',
        zh: '作者选择书信体小说，好让读者从往来书信中看这段友谊如何展开。',
      },
    ],
    collocations: ['an epistolary novel', 'epistolary form', 'epistolary friendship'],
    synonyms: ['letter-based', 'missive'],
    cognates: STELL_COGNATES.filter((s) => s !== 'epistolary'),
    irregularities: [
      'root-teaching-required：epistolary 是 στέλλω「派遣·整备」根 C2 形容词锚点——epi-(向对方) + stol-(寄送词干) + -ary(与…有关的) 把“书信体的”还原成“与书信形式有关的”，学生由此把 epistle(一封信) 与 epistolary(书信形式) 接成同一家族。',
      '词源引文：cache 原文写 epistolary < 拉丁 epistolārius < epistola（letter）+ -ārius，并进一步追到希腊 ἐπιστολή < ἐπιστέλλω（to send a message）< ἐπί + στέλλω（to prepare, send）——派遣结构与书信义一脉相承。',
      '词性辨析：epistolary 是 C2 形容词，修饰 novel / form / correspondence；epistle 是名词“书信”，不能互换。本卡不把拉丁 -ārius 写成希腊词素，以体现借词层次。',
    ],
    frequencyRank: 63000,
    difficulty: 3,
  },
  {
    surface: 'stole',
    pos: 'n',
    cefr: 'B2',
    gloss: '法衣；女式披肩',
    decomposition: [
      {
        form: 'stol',
        lemma: 'στέλλω / στάλσις / στολή',
        type: 'root',
        lang: 'greek',
        coreImage: '派遣·整备',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-ē（στολή「披挂·装束」名词尾，经拉丁 stōla）', type: 'suffix', lang: 'greek', coreImage: '被披挂起来的衣物' },
    ],
    morphemeGloss:
      'stol-(στολή「披挂、装束」的词干，στέλλω「整备、披挂」的名词化) + -e(-ē 名词尾，经拉丁 stōla)：被披挂起来的一件长形衣物 → 法衣；女式长披肩',
    mnemonic:
      '礼拜开始前，神父把一条绣着十字的长带从肩上披下，衣角一直垂到腰间——那件被“披挂”起来的 stol- 衣物，就是 stole',
    examples: [
      {
        en: 'For the ceremony, the bishop wore a white stole embroidered with gold vines over his robe.',
        zh: '典礼上，主教在长袍外披着一件绣有金色藤蔓的白色法衣。',
      },
    ],
    collocations: ['a priest’s stole', 'wear a stole', 'a silk stole'],
    synonyms: ['vestment', 'shawl', 'scarf'],
    cognates: STELL_COGNATES.filter((s) => s !== 'stole'),
    irregularities: [
      'root-teaching-required：stole 是 στέλλω/στολή「派遣·整备」根 B2 名词锚点——stol-(στολή 披挂词干) + -e(-ē 名词尾) 把“法衣、披肩”还原成“被披挂起来的长形衣物”，学生由此看到 stell 族不只“派遣”，还有 στολή「装束·披挂」一支。',
      '同形/词性红线：本卡 stole 是名词「法衣·披肩」（στολή），不是 steal 的过去式；例句落在披挂的礼仪服饰上，不能讲成“偷”。台账 pos=n，故所有搭配均按名词处理。',
      'needs-review：data/cache/etymology.json 的 stole 条目目前只保留 Etymology 1 的动词形式（infl of steal），未收录名词法衣义的 στολή 引文；本卡按冻结 originForm στέλλω / στάλσις / στολή 与台账口径起草，名词词源证据缺失须由证据层补齐并人工核验。',
    ],
    frequencyRank: 36500,
    difficulty: 2,
  },
];

const STELL_CLOZE: DraftCloze[] = [
  {
    wordId: 'apostle',
    sentence: 'She became an ____ of river restoration, convincing every village along the valley to join.',
  },
  {
    wordId: 'epistle',
    sentence: 'The historian read the short ____ to learn how a distant community received the news.',
  },
  {
    wordId: 'apostolic',
    sentence: 'The archive dates the document to the ____ age and notes its list of early missionaries.',
  },
  {
    wordId: 'epistolary',
    sentence: 'The prize went to an ____ diary that tells the war through letters sent home.',
  },
  {
    wordId: 'stole',
    sentence: 'Before the service began, the minister draped an embroidered ____ across her shoulders.',
  },
];

const STELL_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'apostle',
    translation: '她成了河流修复事业的倡导者，说服山谷沿线每个村庄都参与进来。',
    explanation:
      'became an ____ of river restoration 中空位被 an 修饰、of river restoration 说明其倡导的事业，语义是一个被差遣、奔走推广的人；apo-(从…出发) + stol-(派遣) + -e(人名词尾) 即“被差遣出去的人”，故选 apostle；epistle 是书信、apostolic 与 epistolary 是形容词、stole 是服饰名词，都不能被 an 修饰并“成为事业的倡导者”。',
  },
  {
    wordId: 'epistle',
    translation: '历史学家读了那封短简，想了解一个遥远社群是如何收到消息的。',
    explanation:
      'read the short ____ to learn how… 中空位是 read 的宾语、被 short 修饰，且内容用于了解消息传递，语义是一封成文信件；epi-(向对方) + st-(寄送) + -le(信件名词) 即“书信”，故选 epistle；apostle 是人、apostolic 与 epistolary 是形容词、stole 是衣物，都不是可被 short 修饰并阅读的文本。',
  },
  {
    wordId: 'apostolic',
    translation: '档案把这份文件定年为使徒时代，并注明其中列有早期传教士。',
    explanation:
      'the ____ age 中空位是 age 的定语、与 early missionaries 的历史语境相连，要求“与使徒相关的”形容词；apo-(差遣) + stol-(派遣词干) + -ic(-ikos 属于…的) 即“使徒的”，故选 apostolic；epistle 是名词、stole 是服饰、apostle 虽是名词却不能作 age 的性质定语、epistolary 指书信形式，均不合。',
  },
  {
    wordId: 'epistolary',
    translation: '奖项颁给了一部书信体日记，它通过一封封寄回家的信讲述战争。',
    explanation:
      'an ____ diary 中空位是名词 diary 的定语，tells the war through letters 说明形式本身依赖书信；epi-(向对方) + stol-(寄送) + -ary(与…有关的) 即“书信体的”，故选 epistolary；epistle 是单封信、apostle 是人、apostolic 指使徒性质、stole 是服饰，都不能修饰 diary 的文体形式。',
  },
  {
    wordId: 'stole',
    translation: '礼拜开始前，牧师把一件绣花法衣披在肩上。',
    explanation:
      'draped an embroidered ____ across her shoulders 中空位被 an embroidered 修饰、跨在肩膀上，语义是一件可披挂的长形衣物；stol-(στολή 披挂词干) + -e(名词尾) 即“法衣、披肩”，故选 stole；apostle 是人、epistle 是书信、apostolic 与 epistolary 是形容词，都不能被 draped across her shoulders 的服饰语境接纳。',
  },
];

const STELL_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '被差遣出去的人',
      gloss: 'apo- + stéllein：one sent forth',
      hook: '社团推选最敢开口的学姐带队出发',
      words: ['apostle'],
    },
    {
      sense: '被送出的一封信',
      gloss: 'epi- + stéllein：letter; message',
      hook: '旧书店里摊开一本“致某某教会”的薄册',
      words: ['epistle'],
    },
    {
      sense: '属于差遣者群体的性质',
      gloss: 'apostolikos：apostle 的形容词',
      hook: '老师说文件保留着最初传教网络的印记',
      words: ['apostolic'],
    },
    {
      sense: '以书信形式展开的',
      gloss: 'epistolārius：与 epistola 有关的',
      hook: '整本小说靠一封封寄出的信推进',
      words: ['epistolary'],
    },
    {
      sense: '被披挂起来的长衣',
      gloss: 'στολή：派遣·整备引出的装束·披挂',
      hook: '礼拜前从肩上披下、衣角垂到腰间的长带',
      words: ['stole'],
    },
  ],
  memoryHook:
    'στέλλω / στάλσις / στολή「派遣·整备」：apo- 差出去的是 apostle(使徒)，epi- 送过去的是 epistle(书信)，apostolic(使徒的) 与 epistolary(书信体的) 是两支性质，στολή 披挂出来的则是 stole(法衣)——“发送、整备、披挂”是一套动作。',
  analogies: [
    'apostle 与 epistle 都来自 stell「派遣」：一个是被派出去的人，一个是被送出去的信，动作相同、受事不同。',
    'apostolic 与 apostle、epistolary 与 epistle 分别是“性质—人/物”的派生对，后缀 -ic / -ary 把动作结果转成属性。',
    'stole 与另外四词的区别在于 στολή：它不是“送”，而是把整备好的衣物披上身；仍属同一冻结 originForm，但教学要单独标名词服饰义。',
  ],
};

// ─────────────────────────── stell-star（stella 星辰·星光） ───────────────────────────

const STELL_STAR_COGNATES = ['constellation', 'stellar', 'constellate', 'stelliferous', 'stellate'] as const;

const STELL_STAR_WORDS: DraftWord[] = [
  {
    surface: 'constellation',
    pos: 'n',
    cefr: 'B2',
    gloss: '星座；一群杰出人物',
    decomposition: [
      { form: 'con', lemma: 'con-（共同·聚拢）', type: 'prefix', lang: 'latin', coreImage: '把星聚在一起' },
      {
        form: 'stell',
        lemma: 'stella',
        type: 'root',
        lang: 'latin',
        coreImage: '星辰·星光',
        stemVariant: 'present',
      },
      { form: 'ation', lemma: '-ātiō（聚集结果名词尾）', type: 'suffix', lang: 'latin', coreImage: '聚成的星群' },
    ],
    morphemeGloss:
      'con-(共同、聚拢) + stell-(stella「星」) + -ation(-ātiō 聚集结果名词尾)：被聚拢到一起的一组星 → 星座；一群被放到一起比较的杰出人物 → 一群杰出人物',
    mnemonic:
      '郊外关掉车灯后，你顺着猎人腰带那三颗亮点往下连，心里“啊”了一声——几颗星被 con(聚) 成一个图案，就是 constellation',
    examples: [
      {
        en: 'From the mountain hut we could trace the winter constellation above the black pines.',
        zh: '从山间小屋望出去，我们能在黑色松林上方描出冬季星座的轮廓。',
      },
    ],
    collocations: ['the constellation Orion', 'a zodiac constellation', 'a constellation of stars'],
    synonyms: ['star group', 'asterism', 'assemblage'],
    cognates: STELL_STAR_COGNATES.filter((s) => s !== 'constellation'),
    irregularities: [
      'root-teaching-required：constellation 是 stella「星辰·星光」根 B2 名词锚点——con-(聚拢) + stell-(星) + -ation(-ātiō 结果名词) 把“星座”还原成“被聚拢的一组星”，学生由此抓住 stell-star 的“星”意象，再进 stellar / constellate / stellate / stelliferous 时不会误认成 στέλλω 派遣族。',
      '同形异义红线：constellation 属 Latin stella 星辰族，不与 Greek στέλλω 派遣族的 stell 互列 cognates；本卡 lemma 只回指 stella。',
      '词源引文：cache 原文写 constellation < 中古英语 constellacioun < 拉丁 cōnstēllātiō，并明确拆作 con-(bringing together) + stēlla(star) + -ātiō(noun suffix)，与“聚星成群”完全对齐。',
    ],
    frequencyRank: 10300,
    difficulty: 2,
  },
  {
    surface: 'stellar',
    pos: 'adj',
    cefr: 'C1',
    gloss: '恒星的，星的；杰出的，出色的',
    decomposition: [
      {
        form: 'stell',
        lemma: 'stella',
        type: 'root',
        lang: 'latin',
        coreImage: '星辰·星光',
        stemVariant: 'present',
      },
      { form: 'ar', lemma: '-āris（属于…的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '像星一样闪耀的' },
    ],
    morphemeGloss:
      'stell-(stella「星」) + -ar(-āris 属于…的形容词尾)：属于星的、像星一样发光的 → 恒星的、星的；像亮星一样出众 → 杰出的、出色的',
    mnemonic:
      '面试官合上简历，对同事说“这个人的表现很 stellar”——不是真的会发光，而是像夜空里最亮的那颗 stell(星) 一样显眼',
    examples: [
      {
        en: 'The young pianist gave a stellar performance that kept the audience in their seats for three encores.',
        zh: '那位年轻钢琴家奉献了出色的演奏，观众坐在原位连要了三次返场。',
      },
    ],
    collocations: ['stellar performance', 'stellar career', 'stellar mass'],
    synonyms: ['excellent', 'outstanding', 'star-quality'],
    antonyms: ['poor', 'mediocre'],
    cognates: STELL_STAR_COGNATES.filter((s) => s !== 'stellar'),
    irregularities: [
      'root-teaching-required：stellar 是 stella「星辰·星光」根 C1 形容词锚点——stell-(星) + -ar(-āris 属于…的) 把“恒星的、杰出的”还原成“像星一样发光的”，学生由此看到星辰义如何升格为“出色”，再进 constellation / constellate / stellate / stelliferous 时能守住 stella。',
      '词源引文：cache 对 stellar 只给出 borrowing < 拉丁 stēllāris；本卡按冻结 originForm stella 与拉丁 -āris 串讲，-āris 是“属于…的”形容词尾，不把抽象“杰出”义误讲成独立词根。',
      '同形/多义划界：stellar(星的/杰出的) 与 stell(派遣·整备) 词面同为 stell 却异源；stellar 也不等于 sedentary/sedulous 的 sed-，本卡只讲 stella 星辰族。',
    ],
    frequencyRank: 13800,
    difficulty: 2,
  },
  {
    surface: 'constellate',
    pos: 'v',
    cefr: 'C2',
    gloss: '聚成星座；（人或物）聚集成群',
    decomposition: [
      { form: 'con', lemma: 'con-（共同·聚拢）', type: 'prefix', lang: 'latin', coreImage: '把星聚拢起来' },
      {
        form: 'stell',
        lemma: 'stella',
        type: 'root',
        lang: 'latin',
        coreImage: '星辰·星光',
        stemVariant: 'present',
      },
      { form: 'ate', lemma: '-āre（使…成为动词尾）', type: 'suffix', lang: 'latin', coreImage: '使星星聚成群' },
    ],
    morphemeGloss:
      'con-(共同、聚拢) + stell-(stella「星」) + -ate(-āre 动词尾)：使一组星聚成星座；引申为使许多人或物聚成一群 → 聚成星座；聚集成群',
    mnemonic:
      '天文馆的灯光熄灭，投影把散落的光点一一连起——那台“让星星 con(聚) 起来”的机器，做的正是 constellate',
    examples: [
      {
        en: 'The city’s artists began to constellate around the old warehouse district after the first gallery opened.',
        zh: '第一家画廊开业后，这座城市的艺术家开始聚拢在旧仓库区。',
      },
    ],
    collocations: ['stars that constellate', 'ideas constellating around a theme', 'constellate into a group'],
    synonyms: ['cluster', 'gather', 'form a group'],
    cognates: STELL_STAR_COGNATES.filter((s) => s !== 'constellate'),
    irregularities: [
      'root-teaching-required：constellate 是 stella「星辰·星光」根 C2 动词锚点——con-(聚拢) + stell-(星) + -ate(-āre 使…成为) 把“聚成星座、聚集成群”还原成“使星聚拢”，学生由此把 constellation(名词结果) 与 constellate(动词过程) 接起来。',
      '词源引文：cache 原文写 constellate < 拉丁 constēllātus（starred），后者是 constēllō（con- + stella + -ō）的过去分词；本卡按 -āre 动词尾解释“使…成星群”，与 constellation 同族不同词性。',
      '语义边界：本词既可指天文学“聚成星座”，也可借喻“聚集成群”；本卡例句落在艺术家聚拢的借喻义，仍保留星辰根的可想象结构。',
    ],
    frequencyRank: 68500,
    difficulty: 3,
  },
  {
    surface: 'stelliferous',
    pos: 'adj',
    cefr: 'C2',
    gloss: '多星的，含星的',
    decomposition: [
      {
        form: 'stell',
        lemma: 'stella',
        type: 'root',
        lang: 'latin',
        coreImage: '星辰·星光',
        stemVariant: 'present',
      },
      { form: 'iferous', lemma: '-fer（携带）+ -ous（有…的）', type: 'suffix', lang: 'latin', coreImage: '承载着星星的' },
    ],
    morphemeGloss:
      'stell-(stella「星」) + -iferous(-fer 携带 + -ous 有…的)：承载着星、带有许多星的 → 多星的、含星的',
    mnemonic:
      '银河照片冲洗出来，底片上密密麻麻全是光点，连暗处也藏着星——那种“装满 stell(星)”的天区，就是 stelliferous',
    examples: [
      {
        en: 'The telescope revealed a stelliferous band stretching across the part of the sky the team had marked as empty.',
        zh: '望远镜显示出一条多星的光带，横过团队原以为空无一物的天区。',
      },
    ],
    collocations: ['a stelliferous region', 'stelliferous galaxies', 'a stelliferous sky'],
    synonyms: ['star-bearing', 'star-filled', 'star-rich'],
    antonyms: ['starless'],
    cognates: STELL_STAR_COGNATES.filter((s) => s !== 'stelliferous'),
    irregularities: [
      'root-teaching-required：stelliferous 是 stella「星辰·星光」根 C2 形容词锚点——stell-(星) + -iferous(-fer 携带 + -ous 有…的) 把“多星的”还原成“承载着星的”，学生由此把 stella 与常见 -ferous 家族（aquiferous 等）连起来，再进 stellate / stellar / constellation / constellate 时有共同抓手。',
      '构词注记：cache 只给 stēlla + -i- + -ferous 的加词分析；本卡 root form 取 stell，lemma 回指 stella，-iferous 中的 -fer 源自拉丁 ferre「携带」，与根词素 stell 分工明确，故 decomposition 只保留一个 root。',
      '词源证据边界：本卡不把 stelliferous 与 Greek στέλλω 派遣族混为一谈；两族即使都写作 stell，也只在本根 stell-star 内互列 cognates。',
    ],
    frequencyRank: 79000,
    difficulty: 3,
  },
  {
    surface: 'stellate',
    pos: 'adj',
    cefr: 'C2',
    gloss: '星状的，星形的',
    decomposition: [
      {
        form: 'stell',
        lemma: 'stella',
        type: 'root',
        lang: 'latin',
        coreImage: '星辰·星光',
        stemVariant: 'present',
      },
      { form: 'ate', lemma: '-ātus（呈…形状的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '呈现出星形的' },
    ],
    morphemeGloss:
      'stell-(stella「星」) + -ate(-ātus 呈…形状的形容词尾)：呈现星形、从中心向四周伸出尖角的 → 星状的，星形的',
    mnemonic:
      '生物学图谱上那颗细胞长着五六条长短不一的突起，像被压扁的小星星——长成 stell(星) 样子的细胞，就是 stellate',
    examples: [
      {
        en: 'Under the microscope, the leaf surface showed tiny stellate hairs spreading from each tiny bump.',
        zh: '显微镜下，叶片表面的小凸起上伸展着细小的星状毛。',
      },
    ],
    collocations: ['stellate cells', 'stellate flowers', 'stellate hairs'],
    synonyms: ['star-shaped', 'stelliform', 'radiating'],
    cognates: STELL_STAR_COGNATES.filter((s) => s !== 'stellate'),
    irregularities: [
      'root-teaching-required：stellate 是 stella「星辰·星光」根 C2 形容词锚点——stell-(星) + -ate(-ātus 呈…形状的) 把“星状的”还原成“呈现出星形的”，学生由此抓住“形状由 stella 决定”，再进 stelliferous / stellar / constellation / constellate 时能区分形状与数量、性质。',
      '词源引文：cache 原文写 stellate < 拉丁 stēllātus（starry），由 stēlla + -ātus 构成，并给出“shaped like a star, having points or rays radiating from a center”的定义；本卡释义只取“星状的”。',
      '词尾辨析：-ate 在 stellate 中是 -ātus 形容词尾，在 constellate 中是 -āre 动词尾；同形后缀不同功能，不能因词尾相同而混淆词性。',
    ],
    frequencyRank: 71500,
    difficulty: 3,
  },
];

const STELL_STAR_CLOZE: DraftCloze[] = [
  {
    wordId: 'constellation',
    sentence: 'On the clearest night of the year, the children found the bear ____ and followed its shape north.',
  },
  {
    wordId: 'stellar',
    sentence: 'The new goalkeeper made a ____ save in the final minute and kept the match level.',
  },
  {
    wordId: 'constellate',
    sentence: 'Small research groups began to ____ around the new marine station once its first paper appeared.',
  },
  {
    wordId: 'stelliferous',
    sentence: 'Astronomers described the photographed cloud as a ____ region because thousands of young stars shone inside it.',
  },
  {
    wordId: 'stellate',
    sentence: 'The botanist pressed the leaf and pointed out the ____ hairs that gave its surface a frosted look.',
  },
];

const STELL_STAR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'constellation',
    translation: '在一年中最晴朗的夜晚，孩子们找到了大熊座，并顺着它的形状向北找去。',
    explanation:
      'the bear ____ 中空位被 the bear 修饰、与 followed its shape north 的观星语境相连，要求一个表示“一组星构成的星群”名词；con-(聚拢) + stell-(星) + -ation(结果名词) 即“星座”，故选 constellation；stellar 是形容词、constellate 是动词、stelliferous 与 stellate 是形容词，都不能作 the bear 后面的星群名称。',
  },
  {
    wordId: 'stellar',
    translation: '新守门员在最后一分钟做出一次出色的扑救，把比分保持平局。',
    explanation:
      'made a ____ save 中空位被 a 修饰、修饰 save，语境是最后一分钟的关键表现；stell-(星) + -ar(-āris 属于…的) 即“像星一样出众的”，故选 stellar；constellation 是名词、constellate 是动词、stelliferous 与 stellate 虽为形容词但分别指“多星的”“星状的”，不能形容扑救质量。',
  },
  {
    wordId: 'constellate',
    translation: '新海洋站发表第一篇论文后，小型研究团队开始聚集到它周围。',
    explanation:
      'began to ____ around the new marine station 中空位在 began to 之后，带 around 状语、主语是 groups，要求表示“聚集成群”的动词原形；con-(聚拢) + stell-(星) + -ate(-āre 动词尾) 即“聚成群”，故选 constellate；constellation 是名词、stellate 与 stellar 是形容词、stelliferous 是形容词，都不能接在 to 之后表示聚集动作。',
  },
  {
    wordId: 'stelliferous',
    translation: '天文学家把拍到的云称为多星区域，因为其中有数千颗年轻恒星在发光。',
    explanation:
      'a ____ region because thousands of young stars shone inside it 中空位修饰 region，because 从句以数量说明“含有大量星”；stell-(星) + -iferous(承载…的) 即“多星的”，故选 stelliferous；stellar 指星的性质但不能表达“含有数千颗”，stellate 是形状，constellation 是名词、constellate 是动词，均不合 region 的形容词位。',
  },
  {
    wordId: 'stellate',
    translation: '植物学家压好叶片，指出那些星状毛让叶面看起来像覆了一层霜。',
    explanation:
      'the ____ hairs 中空位是 hairs 的定语，gave its surface a frosted look 与显微观察语境要求描述“从中心放射出尖角”的形状；stell-(星) + -ate(-ātus 呈…形状的) 即“星状的”，故选 stellate；stelliferous 指数量、stellar 指星的性质或出色，constellation 是名词、constellate 是动词，都不能修饰 hairs 的形态。',
  },
];

const STELL_STAR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '聚星成群',
      gloss: 'con- + stella + -ātiō：一组被聚拢的星',
      hook: '顺着猎人腰带三颗亮点连出图案',
      words: ['constellation'],
    },
    {
      sense: '像星一样闪耀',
      gloss: 'stella + -āris：属于星的、像星一样出众',
      hook: '面试官说这个人的表现很 stellar',
      words: ['stellar'],
    },
    {
      sense: '使星聚拢',
      gloss: 'con- + stella + -ō/-āre：聚成星座或人群',
      hook: '天文馆投影把散落光点一一点亮',
      words: ['constellate'],
    },
    {
      sense: '承载许多星',
      gloss: 'stella + -ferous：star-bearing',
      hook: '银河照片里暗处也密布光点',
      words: ['stelliferous'],
    },
    {
      sense: '呈星形',
      gloss: 'stella + -ātus：shaped like a star',
      hook: '显微镜下那颗长着放射突起的细胞',
      words: ['stellate'],
    },
  ],
  memoryHook:
    'stella「星辰·星光」：constellation(星座) 是聚起来的星群，stellar(星的·出色的) 是星的性质，constellate(聚成群) 是聚的动作，stelliferous(多星的) 是装满星，stellate(星状的) 是星的形状——五词都在给“星”换角度。',
  analogies: [
    'constellation 与 constellate 是“结果—动作”：前者是聚成的星群，后者是把星或人群聚起来。',
    'stellar 与 stellate 都是 stella 的形容词：stellar 讲“性质、像星一样出色”，stellate 讲“形状像星”。',
    'stelliferous 与 stellate 分别管“数量”与“形态”：一个强调承载多少星，一个强调是否有星形尖角。',
  ],
};

// ─────────────────────────── ten-stretch（τείνω / τόνος / τονικός 拉伸·绷长） ───────────────────────────

const TEN_STRETCH_COGNATES = ['hypotenuse', 'neoteny', 'tone', 'tonic', 'tetanus'] as const;

const TEN_STRETCH_WORDS: DraftWord[] = [
  {
    surface: 'hypotenuse',
    pos: 'n',
    cefr: 'C1',
    gloss: '（直角三角形的）斜边',
    decomposition: [
      { form: 'hypo', lemma: 'hypo-（在…之下）', type: 'prefix', lang: 'greek', coreImage: '在直角之下横拉' },
      {
        form: 'ten',
        lemma: 'τείνω / τόνος / τονικός',
        type: 'root',
        lang: 'greek',
        coreImage: '拉伸·绷长',
        stemVariant: 'present',
      },
      { form: 'use', lemma: '-ousa（拉长的阴性分词尾，经拉丁 -usa）', type: 'suffix', lang: 'greek', coreImage: '被拉长的那条边' },
    ],
    morphemeGloss:
      'hypo-(在…之下) + ten-(τείνω「拉伸、伸展」) + -use(-ousa 阴性分词尾)：在直角之下向对边伸展过去的一条边 → 直角三角形的斜边',
    mnemonic:
      '黑板上的直角三角形，老师用粉笔沿最长的那条边用力一划：“这条边在下面，把直角张开的角度绷住。”那条被 ten(拉长) 的边，就是 hypotenuse',
    examples: [
      {
        en: 'To find the hypotenuse, the student stretched an imaginary line from one corner of the right angle to the far vertex.',
        zh: '为了求斜边，学生想象从直角的一个角向远处的顶点拉出一条线。',
      },
    ],
    collocations: ['the hypotenuse of a right triangle', 'calculate the hypotenuse', 'hypotenuse length'],
    synonyms: ['diagonal side', 'longest side'],
    cognates: TEN_STRETCH_COGNATES.filter((s) => s !== 'hypotenuse'),
    irregularities: [
      'root-teaching-required：hypotenuse 是 τείνω/τόνος「拉伸·绷长」根 C1 数学锚点——hypo-(在…之下) + ten-(拉伸) + -use(-ousa 分词尾) 把“斜边”还原成“在直角之下向对边伸展的边”，学生由此用“拉长的那条边”记住术语，再进 tone / tonic / tetanus / neoteny 时能抓住绷长的意象。',
      '同形异义红线：本词属 Greek τείνω 拉伸族，不与 group-38 的 Latin teneo/tentus 握住族互列 cognates；本卡 lemma 只回指 τείνω / τόνος / τονικός。',
      '词源引文：cache 原文写 hypotenuse < 拉丁 hypotenusa < 希腊 ὑποτείνουσα πλευρά（side subtending the right angle），其中 ὑποτείνουσα 是 ὑποτείνω（stretch under, subtend）的主动分词，与“拉伸”直接对齐。',
    ],
    frequencyRank: 30200,
    difficulty: 3,
  },
  {
    surface: 'neoteny',
    pos: 'n',
    cefr: 'C2',
    gloss: '幼态延续；幼年特征保留',
    decomposition: [
      { form: 'neo', lemma: 'neo-（新·年轻）', type: 'prefix', lang: 'greek', coreImage: '保持年轻状态' },
      {
        form: 'ten',
        lemma: 'τείνω / τόνος / τονικός',
        type: 'root',
        lang: 'greek',
        coreImage: '拉伸·绷长',
        stemVariant: 'present',
      },
      { form: 'y', lemma: '-ia（状态名词尾）', type: 'suffix', lang: 'greek', coreImage: '被延长的年轻状态' },
    ],
    morphemeGloss:
      'neo-(年轻、新) + ten-(τείνειν「伸展、延长」) + -y(-ia 状态名词尾)：把年轻或幼体特征向外延长的状态 → 幼态延续，幼年特征保留',
    mnemonic:
      '蝌蚪早就能游，却迟迟没长出成蛙的硬嘴——“年轻”那条线被 ten(拉长) 了，这种生长节奏就是 neoteny',
    examples: [
      {
        en: 'The paper argues that neoteny helps explain why some salamanders remain aquatic throughout adulthood.',
        zh: '论文认为，幼态延续有助于解释为什么有些蝾螈成年后仍终生生活在水中。',
      },
    ],
    collocations: ['paedomorphosis and neoteny', 'evolutionary neoteny', 'neoteny in salamanders'],
    synonyms: ['paedomorphosis', 'retention of juvenile traits'],
    cognates: TEN_STRETCH_COGNATES.filter((s) => s !== 'neoteny'),
    irregularities: [
      'root-teaching-required：neoteny 是 τείνω「拉伸·绷长」根 C2 生物学锚点——neo-(年轻) + ten-(延长) + -y(-ia 状态) 把“幼态延续”还原成“把年轻状态拉长”，学生由此把抽象术语拆成“年轻被延长”，再进 hypotenuse / tone / tonic / tetanus 时能守住 ten- 的 stretch 方向。',
      '词源引文：cache 原文写 neoteny 借自德语 Neotenie，由解剖学家 Julius Kollmann 于 1884 年以希腊 νέος（young）+ τείνειν（to extend, spread or tense）命名；“延长”义明确。',
      '术语边界：neoteny 是生物学术语，非日常“幼稚”；与 Latin teneo「握住」无关，故不与 group-38 的 ten 族互列 cognates。',
    ],
    frequencyRank: 74500,
    difficulty: 3,
  },
  {
    surface: 'tone',
    pos: 'n',
    cefr: 'B1',
    gloss: '音调，音色；语气',
    decomposition: [
      {
        form: 'ton',
        lemma: 'τείνω / τόνος / τονικός',
        type: 'root',
        lang: 'greek',
        coreImage: '拉伸·绷长',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-os（τόνος 名词尾，经拉丁 tonus）', type: 'suffix', lang: 'greek', coreImage: '绷紧产生的音高' },
    ],
    morphemeGloss:
      'ton-(τόνος「张力、绷紧、音高」，来自 τείνω「拉伸」) + -e(-os 名词尾，经拉丁 tonus)：弦或声带绷出来的音高与音质 → 音调，音色；说话时绷出的态度 → 语气',
    mnemonic:
      '你把吉他弦拧紧一点，拨出来的声音立刻变高——那一根弦被 ten(拉紧) 后的音高，就是 tone',
    examples: [
      {
        en: 'The teacher lowered her tone so the noisy class would understand that the warning was serious.',
        zh: '老师压低了语气，好让喧闹的班级明白这句警告很严肃。',
      },
    ],
    collocations: ['a friendly tone', 'tone of voice', 'skin tone'],
    synonyms: ['pitch', 'timbre', 'manner of speaking'],
    cognates: TEN_STRETCH_COGNATES.filter((s) => s !== 'tone'),
    irregularities: [
      'root-teaching-required：tone 是 τείνω/τόνος「拉伸·绷长」根 B1 名词锚点——ton-(τόνος 绷紧的音高) + -e(名词尾) 把“音调、语气”还原成“弦或声带绷出来的音”，学生由此用“拧紧弦→音变高”记住 tone，再进 tonic / tetanus / hypotenuse / neoteny 时有共同抓手。',
      '词源引文：cache 原文写 tone < 中古英语 ton/tone < 拉丁 tonus（sound, tone）< 希腊 τόνος（strain, tension, pitch）< τείνω（to stretch）；与“绷紧”完全对齐。',
      '多义注记：tone 还可指“语气、风格”“肤色/色调”“肌肉张力”等，均是“绷出的质地或状态”；本卡取台账 B1 常用义“音调，音色；语气”，不把 Latin teneo「握住」混进来。',
    ],
    frequencyRank: 850,
    difficulty: 1,
  },
  {
    surface: 'tonic',
    pos: 'n',
    cefr: 'B1',
    gloss: '主音；滋补品，补药；（语法）重读音节',
    decomposition: [
      {
        form: 'ton',
        lemma: 'τείνω / τόνος / τονικός',
        type: 'root',
        lang: 'greek',
        coreImage: '拉伸·绷长',
        stemVariant: 'present',
      },
      { form: 'ic', lemma: '-ikos（与…有关的形容词尾，名词化作 tonic）', type: 'suffix', lang: 'greek', coreImage: '绷紧状态相关之物' },
    ],
    morphemeGloss:
      'ton-(τόνος「张力、绷紧」) + -ic(-ikos 与…有关的)：与绷紧、张力相关的主音或强身之物 → 主音；滋补品、补药；（语法）重读音节',
    mnemonic:
      '乐队调音时所有人先等一个共同的主音“啦”，再各自校准——那个把整队音高 ton(绷) 在一起的基准，就是 tonic；同理，疲惫时喝的一小瓶补剂也想让你 ton(绷) 起精神',
    examples: [
      {
        en: 'After the long hike, the guide offered a warm herbal tonic and a place to sit by the fire.',
        zh: '长途徒步后，向导递来一杯温热的草本补剂，并让人在火边坐下。',
      },
    ],
    collocations: ['a medicinal tonic', 'the tonic note', 'gin and tonic'],
    synonyms: ['restorative', 'pick-me-up', 'leading note'],
    cognates: TEN_STRETCH_COGNATES.filter((s) => s !== 'tonic'),
    irregularities: [
      'root-teaching-required：tonic 是 τείνω/τόνος「拉伸·绷长」根 B1 名词锚点——ton-(绷紧的张力) + -ic(-ikos 与…有关的) 把“主音、滋补品”还原成“与绷紧状态相关的东西”，学生由此把音乐基准与“让人绷起精神”的补剂放在同一条 stretch 线上。',
      '词源引文：cache 原文写 tonic < 希腊 τονικός < τόνος，并说明 17 世纪作者相信健康来自“firmly stretched muscles”，因而把 tonic 用于补药；“绷紧→强健”是本卡记忆桥。',
      '多义与词性：tonic 在音乐里是主音，在医学/日常里是滋补品，在语法里可指重读音节；台账 pos=n，本卡取名词“主音；滋补品”，形容词 tonic（强身的、滋补的）作同形词性注记。',
    ],
    frequencyRank: 22600,
    difficulty: 2,
  },
  {
    surface: 'tetanus',
    pos: 'n',
    cefr: 'C1',
    gloss: '破伤风；强直性痉挛',
    decomposition: [
      {
        form: 'tetan',
        lemma: 'τείνω / τόνος / τονικός',
        type: 'root',
        lang: 'greek',
        coreImage: '拉伸·绷长',
        stemVariant: 'present',
      },
      { form: 'us', lemma: '-os（疾病名名词尾，经拉丁 -us）', type: 'suffix', lang: 'greek', coreImage: '持续绷紧的病症' },
    ],
    morphemeGloss:
      'tetan-(τέτανος「持续绷紧、强直」，源自 τείνω「拉伸」) + -us(-os 疾病名词尾，经拉丁)：身体肌肉持续绷紧、不能放松的病症 → 破伤风；强直性痉挛',
    mnemonic:
      '急诊故事里，病人被轻轻碰一下就牙关咬紧、颈背僵硬——全身肌肉都被 ten(绷) 到极限，这种病名就是 tetanus',
    examples: [
      {
        en: 'The rural clinic kept a supply of the vaccine because untreated wounds can lead to tetanus.',
        zh: '那家乡村诊所备有疫苗，因为伤口若不处理可能引发破伤风。',
      },
    ],
    collocations: ['tetanus vaccine', 'lockjaw from tetanus', 'risk of tetanus'],
    synonyms: ['lockjaw', 'generalized spasms'],
    cognates: TEN_STRETCH_COGNATES.filter((s) => s !== 'tetanus'),
    irregularities: [
      'root-teaching-required：tetanus 是 τείνω/τόνος「拉伸·绷长」根 C1 医学锚点——tetan-(持续绷紧的 τέτανος) + -us(疾病名词尾) 把“破伤风”还原成“肌肉被持续拉紧、无法放松的病症”，学生由此用“绷到底”的画面记住术语。',
      '词源引文：cache 原文写 tetanus < 拉丁 tetanus < 希腊 τέτανος < τείνω（to stretch），与“持续绷紧”直接对齐；本卡不把它与 Latin teneo「握住」混淆。',
      '语义边界：tetanus 既可指疾病“破伤风”，也可指“强直性痉挛”这一症状；台账 pos=n、CEFR=C1，本卡取常见医学名词义，并在 collocations 中保留 vaccine 语境。',
    ],
    frequencyRank: 39800,
    difficulty: 3,
  },
];

const TEN_STRETCH_CLOZE: DraftCloze[] = [
  {
    wordId: 'hypotenuse',
    sentence: 'The teacher asked the class to name the side that stretches across from one acute angle to the other, the ____.',
  },
  {
    wordId: 'neoteny',
    sentence: 'The biologist explained that ____ lets an adult salamander keep the gills of its younger stage.',
  },
  {
    wordId: 'tone',
    sentence: 'The coach’s warning had a sharp ____ that made the players stop joking immediately.',
  },
  {
    wordId: 'tonic',
    sentence: 'She drank a warm herbal ____ after the cold swim and soon felt less shaky.',
  },
  {
    wordId: 'tetanus',
    sentence: 'The doctor asked whether the rusty nail wound had been cleaned, because infection can cause ____.',
  },
];

const TEN_STRETCH_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'hypotenuse',
    translation: '老师让全班说出那条从一个锐角伸到另一个锐角的边，也就是斜边。',
    explanation:
      'the side that stretches across… the ____ 中空位与 the side 同位、由 stretches across 的几何语境定义，要求直角三角形中最长的那条边；hypo-(在直角之下) + ten-(拉伸) + -use(-ousa 分词尾) 即“斜边”，故选 hypotenuse；neoteny 是生物学术语、tone 与 tonic 是名词但不是三角形的边、tetanus 是疾病，均不能与 the side 同位。',
  },
  {
    wordId: 'neoteny',
    translation: '生物学家解释，幼态延续能让成年蝾螈保留幼体阶段的鳃。',
    explanation:
      'lets an adult salamander keep the gills of its younger stage 中空位是 lets 的宾语中心词、被 that 引导的定语从句定义，语义是一种“保留幼体特征”的机制；neo-(年轻) + ten-(延长) + -y(-ia 状态) 即“幼态延续”，故选 neoteny；tone 与 tonic 不是发育机制、tetanus 是疾病、hypotenuse 是几何边，均不合 adult salamander 的生物学语境。',
  },
  {
    wordId: 'tone',
    translation: '教练的警告语气尖锐，球员们立刻停止了玩笑。',
    explanation:
      'a sharp ____ that made the players stop joking 中空位被 a sharp 修饰、与 warning 搭配，语义是说话时绷出的态度或声音质地；ton-(τόνος 张力、音高) + -e(名词尾) 即“语气、音调”，故选 tone；tonic 虽可作名词但通常指主音或补剂，neoteny 是机制、tetanus 是疾病、hypotenuse 是边，都不能与 sharp warning 搭配。',
  },
  {
    wordId: 'tonic',
    translation: '她在冷水游泳后喝了一杯温热的草本补剂，很快就不那么发抖了。',
    explanation:
      'a warm herbal ____ 中空位被 a warm herbal 修饰、是喝下去用于恢复的名词；ton-(张力、绷起) + -ic(与…有关的) 即“滋补品、补药”，故选 tonic；tone 是音调或语气、neoteny 是发育机制、tetanus 是疾病、hypotenuse 是几何边，都不是可饮用的恢复之物。',
  },
  {
    wordId: 'tetanus',
    translation: '医生询问生锈钉子造成的伤口是否清洗过，因为感染可能引发破伤风。',
    explanation:
      'can cause ____ 中空位是 cause 的宾语、由 rusty nail wound 的感染风险限定，要求一种病症名词；tetan-(持续绷紧的 τέτανος) + -us(疾病名词尾) 即“破伤风、强直性痉挛”，故选 tetanus；tone 与 tonic 是名词但不是伤口感染导致的病，neoteny 是发育机制、hypotenuse 是三角形的边，均不能接在 can cause 之后表示疾病。',
  },
];

const TEN_STRETCH_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '把边拉到对面',
      gloss: 'hypo- + teinein：在直角下伸展的斜边',
      hook: '老师沿三角形最长的一条边用力一划',
      words: ['hypotenuse'],
    },
    {
      sense: '把年轻延长',
      gloss: 'neos + teinein：幼体状态被拉长',
      hook: '蝌蚪迟迟不长出成蛙的硬嘴',
      words: ['neoteny'],
    },
    {
      sense: '绷出来的音',
      gloss: 'tonos < teinein：张力、音高、语气',
      hook: '拧紧吉他弦，拨出的音立刻变高',
      words: ['tone'],
    },
    {
      sense: '绷紧相关之物',
      gloss: 'tonikos：主音或让人绷起精神的补剂',
      hook: '乐队先等共同主音再校准；徒步后喝草本补剂',
      words: ['tonic'],
    },
    {
      sense: '持续绷紧的病症',
      gloss: 'tetanos < teinein：肌肉强直、无法放松',
      hook: '伤口感染后牙关咬紧、颈背僵硬',
      words: ['tetanus'],
    },
  ],
  memoryHook:
    'τείνω / τόνος / τονικός「拉伸·绷长」：hypotenuse 是斜边被拉到对面，neoteny 是年轻被延长，tone 是绷出来的音，tonic 是绷紧相关的主音与补剂，tetanus 是绷到无法放松的病症——一条“拉伸”线穿过五词。',
  analogies: [
    'hypotenuse 与 tone 都来自“绷紧”：一个是空间中的边被拉长，一个是弦或声带被拉紧后产生的音。',
    'tone 与 tonic 是“音—物”的同根近亲：tone 是绷出的音调，tonic 是与张力有关的主音或滋补品。',
    'neoteny 与 tetanus 分别是“拉长”与“拉到极限”：一个把幼体状态延长，一个把肌肉持续绷紧，程度与方向不同。',
  ],
};

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-37',
  drafts: [
    {
      rootId: 'sed',
      words: SED_WORDS,
      cloze: SED_CLOZE,
      clozeNotes: SED_CLOZE_NOTES,
      rootMemory: SED_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-06',
        note: 'sedeo/sessus「坐·安坐」按坐的位置与结果分出久坐、取代、勤勉、居住、会期五词，不与 sed-calm 混。',
      },
    },
    {
      rootId: 'sed-calm',
      words: SED_CALM_WORDS,
      cloze: SED_CALM_CLOZE,
      clozeNotes: SED_CALM_CLOZE_NOTES,
      rootMemory: SED_CALM_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-06',
        note: 'sedo/sedatus「安定·镇静」讲使动与落定，settle 作为 PIE *sed- 日耳曼同源使役词回指 sed- 并标 cognate。',
      },
    },
    {
      rootId: 'stell',
      words: STELL_WORDS,
      cloze: STELL_CLOZE,
      clozeNotes: STELL_CLOZE_NOTES,
      rootMemory: STELL_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-06',
        note: 'στέλλω/στολή「派遣·整备」五词全部按希腊证据链起草，stole 固定为名词法衣·披肩义，不涉星辰噪声池。',
      },
    },
    {
      rootId: 'stell-star',
      words: STELL_STAR_WORDS,
      cloze: STELL_STAR_CLOZE,
      clozeNotes: STELL_STAR_CLOZE_NOTES,
      rootMemory: STELL_STAR_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-06',
        note: 'stella「星辰·星光」五词按聚星、性质、动作、数量、形状分义，严格不与 στέλλω 派遣族互列 cognates。',
      },
    },
    {
      rootId: 'ten-stretch',
      words: TEN_STRETCH_WORDS,
      cloze: TEN_STRETCH_CLOZE,
      clozeNotes: TEN_STRETCH_CLOZE_NOTES,
      rootMemory: TEN_STRETCH_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-06',
        note: 'τείνω/τόνος「拉伸·绷长」以拉伸为唯一主线，lemma/coreImage 归本组，不与 group-38 的拉丁 teneo 握住族互串。',
      },
    },
  ],
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-06',
  note: 'D15 M4 wave-6 组起草：sed/sed-calm/stell/stell-star/ten-stretch',
};
