import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-5 组草稿 group-29：
 * phag（φαγεῖν / φαγία 吞食·噬）· cracy（κράτος / κρατία 统治·政体）·
 * pon（pono / positus 放置·安置）· pasc（pasco / pāstus 放牧·喂养）·
 * tag（τάσσω / τακτός / τακτικός 编排·整顿）。
 *
 * 硬边界（本组核心）：
 * - tag 只取 τάσσω「编排·整顿」一支：syntagma（σύνταγμα 排成一串）、tagma（τάγμα 排成一段）
 *   词干作 tag-；syntax 词干作 tax-（σύν + τάξις），tactic / syntactic 词干作 tact-
 *   （τακτικός / συντακτικός）；lemma 全部回指冻结 originForm τάσσω / τακτός / τακτικός。
 *   与英语「标签 label / tag」义无关，本组一律不取标签义。
 * - pasc 全根 fallback：pasture / pastor / pastoral / repast / pabulum 五词台账池 0，
 *   全部依冻结 originForm pasco / pāstus 与 data/cache/etymology.json 词源引文补入；
 *   每词 irregularities 末条标注 fallback 与未经 B 核验，词源结论只引 cache 原文不作新推断。
 * - phag 五词均 harvest：sarcophagus 取「食肉之石」命名链（σάρξ 血肉 + φαγεῖν 吞），
 *   autophagy（细胞吃自己）、phagocyte（吞病原的细胞）、bacteriophage（噬细菌的病毒）、
 *   dysphagia（吞咽困难）走生物学与医学语义。
 * - cracy 五词均 harvest：-cracy 是可换前缀的「统治」公式，demo-/auto-/bureau-/aristo-/pluto-
 *   各锁定一种掌权者；bureaucracy 的 bureau- 来自法语 bureau（办公室），不是希腊成分。
 * - pon 五词均 harvest：pon 是可搬动的「放置」积木，com-/ob-/post-/pro-/ex- 方位一换，
 *   component / opponent / postpone / proponent / exponent 的词义随之改变。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行（台账本波行段
 * lines 1076–1105）；pasc 5 词 + tag 3 词（syntax / tactic / syntactic）origin=claude-fallback。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与签署步骤
 * 机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 670 词（data/batches/index 的 ALL_WORDS）∪ 本组 25 词。
 * 本组 5 根在已落盘词表中均无同根词条，故各词 cognates 只取本根 5 词内的其余 4 词，
 * 不跨根、不跨同形异义族。
 */

// ─────────────────────────── phag（φαγεῖν / φαγία 吞食·噬） ───────────────────────────

const PHAG_COGNATES = ['sarcophagus', 'autophagy', 'phagocyte', 'bacteriophage', 'dysphagia'] as const;

const PHAG_WORDS: DraftWord[] = [
  {
    surface: 'sarcophagus',
    pos: 'n',
    cefr: 'C1',
    gloss: '石棺（尤指刻有装饰的石制棺椁）',
    decomposition: [
      { form: 'sarco', lemma: 'σάρξ（sarks 血肉、躯体）', type: 'prefix', lang: 'greek', coreImage: '血肉躯体' },
      { form: 'phag', lemma: 'φαγεῖν / φαγία', type: 'root', lang: 'greek', coreImage: '吞食·噬' },
      { form: 'us', lemma: '-us（拉丁化名词尾）', type: 'suffix', lang: 'latin', coreImage: '石制容器的命名' },
    ],
    morphemeGloss:
      'sarco-(σάρξ 血肉) + phag(吞食) + -us(拉丁化名词尾)：字面「吃肉的(石头)」——阿索斯产的石灰岩被古人认为会「吃掉」尸体的血肉，故用来做棺 → 石棺',
    mnemonic:
      '博物馆里那只刻满浮雕的石匣，希腊人说它「吃肉」：sarco(血肉) 被 phag(吞) 进石头肚子里，留在墓室中盛放木乃伊的就是 sarcophagus',
    examples: [
      {
        en: 'The archaeologists lifted the lid of the sarcophagus and found a gilded mask beneath it.',
        zh: '考古学家掀开石棺的盖子，发现下面是一副镀金面具。',
      },
    ],
    collocations: ['a Roman sarcophagus', 'carved stone sarcophagus', 'the lid of a sarcophagus'],
    synonyms: ['stone coffin', 'burial chest'],
    cognates: PHAG_COGNATES.filter((s) => s !== 'sarcophagus'),
    irregularities: [
      '词源命名：σαρκοφάγος 字面「食肉的」，得名于阿索斯的石灰岩（λίθος σαρκοφάγος「食肉之石」）被古人相信会消耗尸体血肉——释义是「石棺」，但词根抓手是「吃肉」，教学时务必把这两层连上，否则学生会以为 sarc- 与「棺」有关。',
      '构词与数：英语经拉丁语 sarcophagus 借入，-us 是拉丁主格名词尾，复数直接用希腊／拉丁复数 sarcophagi。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
  {
    surface: 'autophagy',
    pos: 'n',
    cefr: 'C2',
    gloss: '自噬（细胞分解自身成分以回收利用的过程）',
    decomposition: [
      { form: 'auto', lemma: 'αὐτός（autos 自身、自己）', type: 'prefix', lang: 'greek', coreImage: '自身·自己' },
      { form: 'phag', lemma: 'φαγεῖν / φαγία', type: 'root', lang: 'greek', coreImage: '吞食·噬' },
      { form: 'y', lemma: '-y（-ία 过程·现象名词尾）', type: 'suffix', lang: 'greek', coreImage: '过程·现象' },
    ],
    morphemeGloss:
      'auto-(自身) + phag(吞噬) + -y(过程名词)：细胞「吃自己」的过程 → 自噬，把受损的细胞器与蛋白分解后回收利用',
    mnemonic:
      '饥荒中的村庄先拆旧棚的木料当柴——细胞在营养不足时也这样拆掉自己的旧零件再利用，这顿「拆自家吃自家」的自助餐叫 autophagy',
    examples: [
      {
        en: 'Fasting may trigger autophagy, the process by which cells clear out worn-out components.',
        zh: '禁食或许会触发自噬，也就是细胞清除老化部件的过程。',
      },
    ],
    collocations: ['induce autophagy', 'the autophagy pathway', 'a defect in autophagy'],
    synonyms: ['self-eating (cellular)', 'cellular self-digestion'],
    cognates: PHAG_COGNATES.filter((s) => s !== 'autophagy'),
    irregularities: [
      '术语边界：autophagy 是细胞生物学过程（细胞吃自己的组分），不要与 apoptosis（细胞凋亡，程序性死亡）混为一谈——前者是回收利用，后者是有序死亡。',
      '术语史：1963 年比利时细胞生物学家 Christian de Duve 依 auto-(自身) + -phagy(吃) 命名，-y 是希腊 -ία 过程名词的英语写法。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
  {
    surface: 'phagocyte',
    pos: 'n',
    cefr: 'C2',
    gloss: '吞噬细胞（能吞食并消化病原体与碎屑的免疫细胞）',
    decomposition: [
      { form: 'phago', lemma: 'φαγεῖν / φαγία', type: 'root', lang: 'greek', coreImage: '吞食·噬' },
      { form: 'cyte', lemma: '-cyte（κύτος 细胞、小室）', type: 'suffix', lang: 'greek', coreImage: '细胞·小室' },
    ],
    morphemeGloss:
      'phag(吞噬) + -cyte(细胞，中间 -o- 是希腊复合元音)：以「吞食」为本职的细胞 → 吞噬细胞',
    mnemonic:
      '环卫车开进巷子，把垃圾整斗吞下去运走——白细胞里的吞噬细胞就是体内的环卫车，phag(吞) + cyte(细胞) 一口吞掉入侵者',
    examples: [
      {
        en: 'A phagocyte engulfed the bacterium within minutes of its entering the wound.',
        zh: '细菌一进入伤口，几分钟内就被一个吞噬细胞吞掉了。',
      },
    ],
    collocations: ['blood phagocyte', 'phagocyte activity', 'the phagocyte that engulfed it'],
    synonyms: ['scavenger cell', 'engulfing immune cell'],
    cognates: PHAG_COGNATES.filter((s) => s !== 'phagocyte'),
    irregularities: [
      '层级辨析：phagocyte 是总类（吞噬细胞），macrophage / neutrophil / dendritic cell 都是它旗下的成员；不要把 phagocyte 当作某一种细胞的专名。',
      '词素写法：表面写作 phago-，其中 -o- 是希腊语复合元音连接成分，真正的词根仍是 φαγ-。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'bacteriophage',
    pos: 'n',
    cefr: 'C2',
    gloss: '噬菌体（感染并裂解细菌的病毒）',
    decomposition: [
      { form: 'bacterio', lemma: 'βακτήριον（bakterion 小杆、细菌）', type: 'prefix', lang: 'greek', coreImage: '杆菌·细菌' },
      { form: 'phag', lemma: 'φαγεῖν / φαγία', type: 'root', lang: 'greek', coreImage: '吞食·噬' },
      { form: 'e', lemma: '-e（法语借词无声词尾）', type: 'suffix', lang: 'french', coreImage: '法语借词的收尾' },
    ],
    morphemeGloss:
      'bacterio-(细菌) + phag(吃) + -e(法语化无声词尾)：吃细菌的(生物) → 噬菌体，一种专门感染细菌的病毒',
    mnemonic:
      '猎人追着鹿跑，噬菌体追着细菌跑：bacterio(细菌) 是它唯一的 phag(食物)，钻进去把细菌当作自己的产房',
    examples: [
      {
        en: 'The lab used a bacteriophage to clear the bacterial strain without damaging the human cells around it.',
        zh: '实验室用一种噬菌体清除那株细菌，又不伤及周围的哺乳动物细胞。',
      },
    ],
    collocations: ['a lytic bacteriophage', 'bacteriophage therapy', 'isolate a bacteriophage'],
    synonyms: ['phage'],
    cognates: PHAG_COGNATES.filter((s) => s !== 'bacteriophage'),
    irregularities: [
      '拼读警示：词尾 -phage 读 /feɪdʒ/（经法语 bactériophage 借入，受法语影响），与 phagocyte 的 -cyte 读音不同；词根仍是同一支 φαγ-「吃」。',
      '术语史：由微生物学家 Félix d’Hérelle 命名，bacterio-(细菌) + -phage(吃者)，字面「噬细菌者」。',
    ],
    frequencyRank: 55000,
    difficulty: 3,
  },
  {
    surface: 'dysphagia',
    pos: 'n',
    cefr: 'C2',
    gloss: '吞咽困难',
    decomposition: [
      { form: 'dys', lemma: 'δυσ-（dys- 不良·困难）', type: 'prefix', lang: 'greek', coreImage: '不对劲·困难' },
      { form: 'phag', lemma: 'φαγεῖν / φαγία', type: 'root', lang: 'greek', coreImage: '吞食·噬' },
      { form: 'ia', lemma: '-ια（-ia 症状·状态名词尾）', type: 'suffix', lang: 'greek', coreImage: '症状·状态' },
    ],
    morphemeGloss:
      'dys-(困难、不正常) + phag(吞咽) + -ia(症状名词)：吞咽这件事出了毛病 → 吞咽困难',
    mnemonic:
      '食道像被砂纸打磨过的滑梯，饭团滑不下去——医生在病历上写下 dys(不对劲) + phag(吞) + ia(症状)，dysphagia',
    examples: [
      {
        en: 'After the operation she developed dysphagia and needed soft foods for several weeks.',
        zh: '手术后她出现吞咽困难，连着几周只能吃软食。',
      },
    ],
    collocations: ['suffer from dysphagia', 'severe dysphagia', 'treat dysphagia'],
    synonyms: ['difficulty swallowing', 'deglutition disorder'],
    cognates: PHAG_COGNATES.filter((s) => s !== 'dysphagia'),
    irregularities: [
      '医学术语边界：dysphagia（dys- 困难 + 吞咽）是「吞咽困难」这个症状本身；与 dysphasia（表达性语言障碍，-phasia 来自 φάσις 说话）拼写近似但词根不同，不要混用。',
      '读音：-phagia 在美式读 /ˈfeɪdʒə/，与 bacteriophage 的 -phage 同源于 φαγ-。',
    ],
    frequencyRank: 65000,
    difficulty: 3,
  },
];

const PHAG_CLOZE: DraftCloze[] = [
  {
    wordId: 'sarcophagus',
    sentence: 'Behind the museum glass, a painted ____ held the mummy of a pharaoh.',
  },
  {
    wordId: 'autophagy',
    sentence: 'During a fast, the cell ramps up ____ to break down its own damaged parts.',
  },
  {
    wordId: 'phagocyte',
    sentence: 'The immune cell, a ____, engulfed the invading bacterium and dissolved it inside.',
  },
  {
    wordId: 'bacteriophage',
    sentence: 'The lab used a ____ to clear the bacterial strain without damaging the human cells around it.',
  },
  {
    wordId: 'dysphagia',
    sentence: 'She was diagnosed with ____ when even soft food kept getting stuck halfway down.',
  },
];

const PHAG_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'sarcophagus',
    translation: '博物馆的玻璃柜后面，一具彩绘石棺里躺着一位法老的木乃伊。',
    explanation:
      'Behind the museum glass 与 held the mummy of a pharaoh 把空位限定为一件盛放木乃伊的彩绘容器，a painted ____ 要求单数名词；sarco-(σάρξ 血肉) + phag(吞食) 字面「吃肉之物」，得名于古人相信石灰岩会消耗尸体血肉，故选 sarcophagus(石棺)；autophagy 是细胞吃自己的过程、phagocyte 是吞病原的免疫细胞、bacteriophage 是感染细菌的病毒、dysphagia 是吞咽困难，四者都不是能装木乃伊的容器。',
  },
  {
    wordId: 'autophagy',
    translation: '禁食期间，细胞会加强自噬，分解自身受损的部件。',
    explanation:
      'During a fast 与 the cell ramps up ____ 说明空位是细胞内可被「加强」的过程，to break down its own damaged parts 中 its own 是关键抓手——动作对象是细胞自己的部件；auto-(自身) + phag(吞噬) + -y(过程) 即「细胞吃自己」，故选 autophagy(自噬)；phagocyte 吃的是外来病原体、bacteriophage 吃的是细菌、dysphagia 是人的吞咽症状、sarcophagus 是石头棺材，四者都无法被细胞 ramp up 也不以自身零件为对象。',
  },
  {
    wordId: 'phagocyte',
    translation: '那个免疫细胞——一个吞噬细胞——吞下了入侵的细菌，又在内部把它溶解。',
    explanation:
      'The immune cell, a ____ 是同位语结构，空位是单数名词，engulfed the invading bacterium 说明它以「吞食入侵细菌」为动作；phag(吞食) + -cyte(细胞) 即「以吞为业的细胞」，故选 phagocyte(吞噬细胞)；bacteriophage 是感染细菌的病毒、autophagy 是细胞吃自己、dysphagia 是吞咽困难、sarcophagus 是石棺，四者中只有 phagocyte 是能 engulf 的人体细胞。',
  },
  {
    wordId: 'bacteriophage',
    translation: '实验室用一种噬菌体清除那株细菌，又不伤及周围的哺乳动物细胞。',
    explanation:
      'The lab used a ____ to clear the bacterial strain 中空位是单数名词，without damaging the human cells 限定它只针对细菌起作用；bacterio-(细菌) + phag(吃) 字面「噬细菌者」，故选 bacteriophage(噬菌体)；phagocyte 虽也对付细菌，却是人体细胞而非实验室可「用来清除」的工具，autophagy 是自噬过程、dysphagia 是症状、sarcophagus 是棺椁，均不符合句中「被当作工具清除细菌」的角色。',
  },
  {
    wordId: 'dysphagia',
    translation: '她被诊断出吞咽困难，因为连软食都老是卡在半路下不去。',
    explanation:
      'diagnosed with ____ 与 even soft food kept getting stuck halfway down 把空位限定为一种影响进食的医学症状；dys-(困难) + phag(吞) + -ia(症状名词) 即「吞咽这件事出了毛病」，故选 dysphagia(吞咽困难)；sarcophagus 是石棺、autophagy 是细胞自噬、phagocyte 是免疫细胞、bacteriophage 是病毒，四者都不能被 diagnosed with，也无法让软食卡在半路。',
  },
];

const PHAG_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '吃血肉',
      gloss: 'sarco- + -phagus：石灰岩被认为会吃尸体的肉',
      hook: '刻满浮雕的石匣在墓室里「吃」木乃伊',
      words: ['sarcophagus'],
    },
    {
      sense: '吃自己',
      gloss: 'auto- + -phagy：细胞回收自身部件的过程',
      hook: '饥荒中拆自家旧棚当柴',
      words: ['autophagy'],
    },
    {
      sense: '吃病原',
      gloss: 'phag- + -cyte：以吞食病原为本职的细胞',
      hook: '环卫车整斗吞走巷口垃圾',
      words: ['phagocyte'],
    },
    {
      sense: '吃细菌',
      gloss: 'bacterio- + -phage：钻进细菌体内的病毒',
      hook: '间谍鸠占鹊巢式的入侵',
      words: ['bacteriophage'],
    },
    {
      sense: '吞不下去',
      gloss: 'dys- + -phagia：吞咽这一步出了故障',
      hook: '饭团卡在半路下不去的喉咙',
      words: ['dysphagia'],
    },
  ],
  memoryHook:
    'φαγεῖν / φαγία「吞食·噬」：phag 落在不同对象上就换一个名字——落在尸体血肉上是 sarcophagus，落在自己身上是 autophagy，落在病原体上是 phagocyte，落在细菌上是 bacteriophage，落不下去就是 dysphagia；五个词都在问同一句：谁在吞、吞什么、吞得动吗。',
  analogies: [
    'phagocyte 与 bacteriophage 是「吃细菌」的两条路：phagocyte 是人体免疫细胞，把细菌吞进自己肚子里消化；bacteriophage 是病毒，钻进细菌体内把它变成自己的产房。一个是保安抓贼，一个是间谍鸠占鹊巢。',
    'autophagy 与 dysphagia 是「吃」的两头：autophagy 是细胞吃自己却吃得有条不紊、是为了活下去；dysphagia 是人连饭都咽不下去、是吃这件事本身失灵。一个是节俭，一个是故障。',
    'sarcophagus 把 phag 的对象从活物换成尸体：石棺得名于古人相信石头会「吃掉」血肉，与前四词的生物学语义拉开距离，但词根抓手仍是同一个「吞」。',
  ],
};

// ─────────────────────────── cracy（κράτος / κρατία 统治·政体） ───────────────────────────

const CRACY_COGNATES = ['democracy', 'autocracy', 'bureaucracy', 'aristocracy', 'plutocracy'] as const;

const CRACY_WORDS: DraftWord[] = [
  {
    surface: 'democracy',
    pos: 'n',
    cefr: 'A2',
    gloss: '民主；民主政体',
    decomposition: [
      { form: 'demo', lemma: 'δῆμος（dēmos 民众、百姓）', type: 'prefix', lang: 'greek', coreImage: '民众·百姓' },
      { form: 'cracy', lemma: 'κράτος / κρατία', type: 'root', lang: 'greek', coreImage: '统治·政体' },
    ],
    morphemeGloss:
      'demo-(δῆμος 民众) + -cracy(κρατία 统治)：由民众掌权的政体 → 民主',
    mnemonic:
      '村口议事，谁家出人谁举手——demo(众人) 自己 cracy(当家)，没有别人替他们拿主意，这就是 democracy',
    examples: [
      {
        en: 'Democracy survives only when citizens turn out to vote even in routine local elections.',
        zh: '只有当公民连普通的基层选举也去投票时，民主才能存续。',
      },
    ],
    collocations: ['a thriving democracy', 'representative democracy', 'the future of democracy'],
    synonyms: ['popular government', 'self-rule'],
    cognates: CRACY_COGNATES.filter((s) => s !== 'democracy'),
    irregularities: [
      'root-teaching-required：democracy 是 cracy 根的 A2 入口——demo-(民众) + cracy(统治) 是「谁来当家」的最直白公式，学生抓住「-cracy = 某群体的统治」后，autocracy(一人独揽)/bureaucracy(办公室统治)/aristocracy(贵族统治)/plutocracy(富豪统治) 只需替换前半截即可成串。',
      '词义边界：democracy 不只等于「选举」，还含权力受约束、反对派可存在等条件；本词条取「民众掌权的政体」本义，例句按存续条件写。',
    ],
    frequencyRank: 800,
    difficulty: 2,
  },
  {
    surface: 'autocracy',
    pos: 'n',
    cefr: 'C1',
    gloss: '独裁统治；专制政体',
    decomposition: [
      { form: 'auto', lemma: 'αὐτός（autos 单独、自身、同一）', type: 'prefix', lang: 'greek', coreImage: '单独·一个人' },
      { form: 'cracy', lemma: 'κράτος / κρατία', type: 'root', lang: 'greek', coreImage: '统治·政体' },
    ],
    morphemeGloss:
      'auto-(αὐτός 单独、一个人) + -cracy(统治)：权力集中于一人之手的统治 → 独裁、专制',
    mnemonic:
      '剧院里唯一的钥匙攥在经理一人兜里，他说开场就开场、说散场就散场——auto(一个人) 独自 cracy(统治)，autocracy',
    examples: [
      {
        en: 'The regime tightened into an autocracy after the last independent newspaper was shut down.',
        zh: '最后一家独立报纸被查封后，这个政权收紧为独裁统治。',
      },
    ],
    collocations: ['slide into autocracy', 'an autocracy with a single ruler', 'under autocracy'],
    synonyms: ['despotism', 'absolute rule', 'dictatorship'],
    cognates: CRACY_COGNATES.filter((s) => s !== 'autocracy'),
    irregularities: [
      '与 auto-（自动、自身）同形不同向：auto- 在 autocracy 里取 αὐτός「单独、一个人」之义，不是「自动」；同族的 autograph(亲笔) 取「自己」，要按词分义。',
      '层级：autocracy 指政体或统治方式，autocrat 指统治者本人；本词是名词（政体），例句按体制写。',
    ],
    frequencyRank: 12000,
    difficulty: 3,
  },
  {
    surface: 'bureaucracy',
    pos: 'n',
    cefr: 'B2',
    gloss: '官僚机构；官僚体制',
    decomposition: [
      { form: 'bureau', lemma: 'bureau（法语 bureau 办公桌、办公室）', type: 'prefix', lang: 'french', coreImage: '办公桌·衙门' },
      { form: 'cracy', lemma: 'κράτος / κρατία', type: 'root', lang: 'greek', coreImage: '统治·政体' },
    ],
    morphemeGloss:
      'bureau-(办公室、衙门) + -cracy(统治)：由坐办公室的人层层发号施令的统治方式 → 官僚机构、官僚体制',
    mnemonic:
      '一张表格要盖六个章才能出门办事，衙门里的章比办事的人还多——bureau(办公室) 们 cracy(当家)，bureaucracy',
    examples: [
      {
        en: 'The permit took eight months to clear because every office in the bureaucracy wanted its own copy.',
        zh: '这张许可证拖了八个月才批下来，因为官僚体系里每个部门都要留一份自己的副本。',
      },
    ],
    collocations: ['cut through the bureaucracy', 'state bureaucracy', 'the paper-heavy bureaucracy'],
    synonyms: ['civil service', 'officialdom', 'administration'],
    cognates: CRACY_COGNATES.filter((s) => s !== 'bureaucracy'),
    irregularities: [
      'root-teaching-required：bureaucracy 是 cracy 根的 B2 教学锚点——bureau(法语「办公桌、办公室」) + -cracy(统治) 把「统治」具象成「办公室在统治」，学生由此明白 -cracy 不只指国体，也能指某一类人的权力体系；对比 democracy 的 demo-(民众) 只需换前半截。',
      '术语史：由 Jean Claude Marie Vincent de Gournay 依法语 bureau(办公室) + -cratie(rule of) 合成，原指「办公室人员的统治」，英语借自法语 bureaucratie。',
      '语义色彩：本词常含贬义（拖沓、文牍主义），但本义是中性的「由办公室人员构成的管理体系」，释义取中性口径。',
    ],
    frequencyRank: 5000,
    difficulty: 2,
  },
  {
    surface: 'aristocracy',
    pos: 'n',
    cefr: 'C1',
    gloss: '贵族统治；上层阶级',
    decomposition: [
      { form: 'aristo', lemma: 'ἄριστος（aristos 最好的、最高贵的）', type: 'prefix', lang: 'greek', coreImage: '最优·最高贵' },
      { form: 'cracy', lemma: 'κράτος / κρατία', type: 'root', lang: 'greek', coreImage: '统治·政体' },
    ],
    morphemeGloss:
      'aristo-(ἄριστος 最好的、最高贵的) + -cracy(统治)：由最优、最高贵者统治 → 贵族统治；也指贵族阶层本身',
    mnemonic:
      '颁奖台上永远是那几张熟面孔，台下的人连门票都买不起——aristo(最优秀的一撮) cracy(当家)，aristocracy',
    examples: [
      {
        en: 'By the late eighteenth century many writers attacked the aristocracy for hoarding land while towns starved.',
        zh: '到了 18 世纪末，许多作家抨击贵族阶层在城镇挨饿时囤积土地。',
      },
    ],
    collocations: ['landed aristocracy', 'the power of the aristocracy', 'a hereditary aristocracy'],
    synonyms: ['nobility', 'the ruling class', 'gentry'],
    cognates: CRACY_COGNATES.filter((s) => s !== 'aristocracy'),
    irregularities: [
      '同源词回看：aristo- 同一支给出 aristocrat(贵族成员)、aristocratic(贵族的)；词面 aristo- 与拉丁 ars(技艺) 无关，勿作「技艺统治」解。',
      '词义两用：aristocracy 既可指统治方式（贵族统治），也可指掌权的阶层本身（贵族阶层），例句取阶层义。',
    ],
    frequencyRank: 11000,
    difficulty: 3,
  },
  {
    surface: 'plutocracy',
    pos: 'n',
    cefr: 'C2',
    gloss: '富豪统治；财阀统治',
    decomposition: [
      { form: 'pluto', lemma: 'πλοῦτος（ploutos 财富、财宝）', type: 'prefix', lang: 'greek', coreImage: '财富·财宝' },
      { form: 'cracy', lemma: 'κράτος / κρατία', type: 'root', lang: 'greek', coreImage: '统治·政体' },
    ],
    morphemeGloss:
      'pluto-(πλοῦτος 财富) + -cracy(统治)：由财富多的人统治 → 富豪统治、财阀统治',
    mnemonic:
      '竞选广告买满整条街，谁出钱谁定议程——pluto(金主) cracy(当家)，plutocracy 就是钱包投票的政体',
    examples: [
      {
        en: 'Critics argued that unlimited campaign spending was turning the country into a plutocracy.',
        zh: '批评者认为，不受限制的竞选开支正在把这个国家变成财阀统治。',
      },
    ],
    collocations: ['a de facto plutocracy', 'critics of plutocracy', 'slide into plutocracy'],
    synonyms: ['plutonomy', 'rule by the wealthy', 'an oligarchy of the rich'],
    cognates: CRACY_COGNATES.filter((s) => s !== 'plutocracy'),
    irregularities: [
      '词源细节：plutocracy 来自希腊 πλουτοκρατία，πλουτοκρατέω(靠财富统治) = πλοῦτος(财富) + κρατέω(统治，出自 κράτος 力量·统治)——后半截虽写作 -cracy，词源上是 κρατέω 的现在时词干，与 -κρατία(状态名词尾) 的 democracy / autocracy 是同根异尾。',
      '与 oligarchy 区分：oligarchy 是「少数人统治」（人数少即可，未必有钱），plutocracy 特指「按财富多寡掌权」；富豪统治必是少数人统治，反之不然。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
];

const CRACY_CLOZE: DraftCloze[] = [
  {
    wordId: 'democracy',
    sentence: 'Citizens queued at the polling station to cast ballots, the ordinary exercise of ____.',
  },
  {
    wordId: 'autocracy',
    sentence: 'Under the ____ the ruler issued every decree himself, with no parliament to object.',
  },
  {
    wordId: 'bureaucracy',
    sentence: 'The grant application stalled for months in ____: six offices had to initial the same form.',
  },
  {
    wordId: 'aristocracy',
    sentence: 'The old estate passed to an ____ that had held titles for three centuries.',
  },
  {
    wordId: 'plutocracy',
    sentence: 'In that company town the council answered to the mine owners, and critics called it a ____.',
  },
];

const CRACY_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'democracy',
    translation: '公民们在投票站排队投票，这是民主的日常操练。',
    explanation:
      'Citizens queued at the polling station to cast ballots 是普通公民参与投票的场景，the ordinary exercise of ____ 要求单数名词指称这种操练本身；demo-(δῆμος 民众) + -cracy(κρατία 统治) 即「由民众掌权」，故选 democracy(民主)；autocracy 是一人独裁、bureaucracy 是办公室体系的统治、aristocracy 是贵族统治、plutocracy 是富豪统治，四者都与「普通公民排队投票」相抵触，且都不是民众行使权力的日常操练。',
  },
  {
    wordId: 'autocracy',
    translation: '在那套独裁体制下，统治者独自颁布每一道法令，没有议会提出异议。',
    explanation:
      'Under the ____ 与 with no parliament to object 把空位限定为一种「独人掌权、无制衡」的政体；auto-(αὐτός 单独、一个人) + -cracy(统治) 即权力集中于一人，故选 autocracy(独裁统治)；democracy 与「没有议会制衡」直接矛盾，bureaucracy 由办公室层级运作而非一人，aristocracy 与 plutocracy 分别是贵族与富豪掌权，都不是「统治者一个人说了算」。',
  },
  {
    wordId: 'bureaucracy',
    translation: '那份拨款申请在官僚体系里卡了好几个月：六个部门都得在同一页纸上签字。',
    explanation:
      'stalled for months in ____ 与 six offices had to initial the same form 指向一个「多部门层层盖章」的办事体系；bureau-(法语 bureau 办公室) + -cracy(统治) 即「办公室在统治」，故选 bureaucracy(官僚机构)；democracy 是民众掌权、autocracy 是一人掌权、aristocracy 与 plutocracy 分别由贵族与富豪掌权，四者都不描述「表格在六个办公室之间打转」的行政拖沓。',
  },
  {
    wordId: 'aristocracy',
    translation: '那座旧庄园传给了一户持有爵位已有三个世纪的贵族家族。',
    explanation:
      'passed to an ____ 中空位是单数集合名词，held titles for three centuries 说明它是一个世代承袭爵位的阶层；aristo-(ἄριστος 最高贵的) + -cracy(统治) 即「由最优者组成的统治阶层」，故选 aristocracy(贵族阶层)；democracy 与「世袭爵位」相斥，autocracy 是一人统治、bureaucracy 是文官体系、plutocracy 按财富划分，三者都不是凭血统头衔延续的家族阶层。',
  },
  {
    wordId: 'plutocracy',
    translation: '在那座矿镇上，市议会听命于矿主，批评者称之为财阀统治。',
    explanation:
      'the council answered to the mine owners 说明权力的实际来源是财富，critics called it a ____ 要求单数名词为这种权力格局命名；pluto-(πλοῦτος 财富) + -cracy(统治) 即「按财富掌权」，故选 plutocracy(财阀统治)；democracy 与「议会听命于金主」不符，autocracy 是一人独裁、aristocracy 靠贵族血统、bureaucracy 靠行政职位，三者都不以财富多寡作为掌权依据。',
  },
];

const CRACY_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '民众掌权',
      gloss: 'demo- + -cracy：由有投票权的百姓当家',
      hook: '村口议事谁举手谁做主',
      words: ['democracy'],
    },
    {
      sense: '一人掌权',
      gloss: 'auto- + -cracy：权力收进一个人手里',
      hook: '唯一的钥匙攥在经理一人兜里',
      words: ['autocracy'],
    },
    {
      sense: '办公室掌权',
      gloss: 'bureau- + -cracy：按程序办事的文官当家',
      hook: '六枚公章摞在同一张表上',
      words: ['bureaucracy'],
    },
    {
      sense: '最优者掌权',
      gloss: 'aristo- + -cracy：凭血统与头衔的统治阶层',
      hook: '颁奖台上永远是那几张熟面孔',
      words: ['aristocracy'],
    },
    {
      sense: '财富掌权',
      gloss: 'pluto- + -cracy：按钱包厚度掌权',
      hook: '谁出钱谁定议程的竞选广告',
      words: ['plutocracy'],
    },
  ],
  memoryHook:
    'κράτος / κρατία「统治·政体」：-cracy 是一台可换前缀的「当家公式」——demo(众人)当家是 democracy，auto(一人)当家是 autocracy，bureau(办公室)当家是 bureaucracy，aristo(最优者)当家是 aristocracy，pluto(富豪)当家是 plutocracy；五词只改前半截，后半截永远在回答「谁在统治」。',
  analogies: [
    'democracy 与 autocracy 是 cracy 的两端：democracy 把决定权摊给每一个有投票权的人，autocracy 把它收进一个人手里；同样是「统治」，差别只在前缀。',
    'bureaucracy 与 plutocracy 是「换一种人当家」：bureaucracy 由坐办公室、按程序办事的文官当家，plutocracy 由财富最多的金主当家；一个按职位，一个按钱包。',
    'aristocracy 与 plutocracy 是「按什么选统治者」：aristocracy 按血统与头衔（生来就是），plutocracy 按财富多寡（攒出来的）；两者都是少数人统治，选拔标准不同。',
  ],
};

// ─────────────────────────── pon（pono / positus 放置·安置） ───────────────────────────

const PON_COGNATES = ['component', 'opponent', 'postpone', 'proponent', 'exponent'] as const;

const PON_WORDS: DraftWord[] = [
  {
    surface: 'component',
    pos: 'n',
    cefr: 'B2',
    gloss: '组成部分，成分',
    decomposition: [
      { form: 'com', lemma: 'com-（cum 与、共同）', type: 'prefix', lang: 'latin', coreImage: '凑到一起' },
      { form: 'pon', lemma: 'pono / positus', type: 'root', lang: 'latin', coreImage: '放置·安置' },
      { form: 'ent', lemma: '-ent（-ēns 现在分词尾）', type: 'suffix', lang: 'latin', coreImage: '正在被放置之物' },
    ],
    morphemeGloss:
      'com-(共同) + pon(放置) + -ent(现在分词，…之物)：被放置在一起的东西 → 组成部分、成分',
    mnemonic:
      '拼装自行车，把轮子、车架、链条一一对号入座——com(一起) pon(放) 的每个零件都是 component，缺一个整车就散',
    examples: [
      {
        en: 'Patience is the one component of the job description that cannot be trained in a week.',
        zh: '耐心是这份职位要求里唯一没法在一周内培训出来的成分。',
      },
    ],
    collocations: ['a key component of the plan', 'an essential component', 'each component of the system'],
    synonyms: ['element', 'constituent', 'ingredient'],
    cognates: PON_COGNATES.filter((s) => s !== 'component'),
    irregularities: [
      'root-teaching-required：component 是 pon 根的 B2 教学锚点——com-(一起) + pon(放置) + -ent(…之物) 把「放置」变成可看见的动作「摆到一起」，学生由此抓住 pon/posit = 放置的公式；再看 postpone(放后=推迟)、opponent(放到对面=对手)、proponent(放到前面=倡导者)、exponent(摆出来=阐释者)，五词全是同一个「放」字的方位游戏。',
      '词性单一：component 只作名词（部分、成分）；化学里的 compound(化合物) 与之形近但词根不同，勿混。',
    ],
    frequencyRank: 2500,
    difficulty: 2,
  },
  {
    surface: 'opponent',
    pos: 'n',
    cefr: 'B2',
    gloss: '对手；反对者',
    decomposition: [
      { form: 'op-', lemma: 'ob-（对着、相对）', type: 'prefix', lang: 'latin', coreImage: '正面相对' },
      { form: 'pon', lemma: 'pono / positus', type: 'root', lang: 'latin', coreImage: '放置·安置' },
      { form: 'ent', lemma: '-ent（-ēns 现在分词尾）', type: 'suffix', lang: 'latin', coreImage: '与你相对而立之人' },
    ],
    morphemeGloss:
      'op-(ob- 对着、相对，p 前同化) + pon(放置) + -ent(…的人)：被放到你对面、与你相对而立的人 → 对手、反对者',
    mnemonic:
      '棋盘两端各坐一人，执黑把棋子摆到白方阵前——op(对面) pon(放) 的那个人就是 opponent',
    examples: [
      {
        en: 'She studied every speech her opponent had given in the previous campaign.',
        zh: '她研究了对手在上一轮竞选中发表过的每一篇演说。',
      },
    ],
    collocations: ['a tough political opponent', 'face a formidable opponent', 'defeat one’s opponent'],
    synonyms: ['rival', 'adversary', 'competitor'],
    antonyms: ['ally', 'supporter'],
    cognates: PON_COGNATES.filter((s) => s !== 'opponent'),
    irregularities: [
      'root-teaching-required：opponent 是 pon 根的 B2 教学锚点——ob- 对着、相对在 p 前同化为 op-，pon(放置) + -ent(人) 即「被摆在你对面的人」，学生由此看到「放置」的方向前缀如何把同一个 pon 变成相反角色；对比 proponent(摆在前面的倡导者)，只差一个方位前缀。',
      '词形：ob- 在 p 前同化为 op-（如 oppose / opponent），拼写变化有规律，不要漏写 p。',
    ],
    frequencyRank: 3000,
    difficulty: 2,
  },
  {
    surface: 'postpone',
    pos: 'v',
    cefr: 'B2',
    gloss: '推迟，延期',
    decomposition: [
      { form: 'post', lemma: 'post-（在…之后）', type: 'prefix', lang: 'latin', coreImage: '往后挪·排在后面' },
      { form: 'pon', lemma: 'pono / positus', type: 'root', lang: 'latin', coreImage: '放置·安置' },
    ],
    morphemeGloss:
      'post-(之后) + pōnō(放置)：把事情放到原定日期之后再办 → 推迟、延期',
    mnemonic:
      '日程表上把会面从周一拖到下周——post(往后) pon(放)，会议被摆到日期后面，postpone',
    examples: [
      {
        en: 'The railway firm decided to postpone the night service until the platform repairs were finished.',
        zh: '铁路公司决定把夜间班次推迟到站台维修完工之后。',
      },
    ],
    collocations: ['postpone the meeting', 'postpone a decision indefinitely', 'be forced to postpone'],
    synonyms: ['delay', 'defer', 'put off'],
    antonyms: ['bring forward', 'advance'],
    cognates: PON_COGNATES.filter((s) => s !== 'postpone'),
    irregularities: [
      'root-teaching-required：postpone 是 pon 根的 B2 教学锚点——post-(之后) + pon(放置) 直译「放到后面」，学生把「放置」与日历位置绑定，就能顺手推出 postpone = 推迟，并理解 postponed 被动分词形式的构成。',
      '用法：postpone 后接动名词或名词（postpone making a decision），不接不定式；同义的 put off 用法相同，defer 也可接 to（defer to someone）。',
    ],
    frequencyRank: 3500,
    difficulty: 2,
  },
  {
    surface: 'proponent',
    pos: 'n',
    cefr: 'C1',
    gloss: '倡导者，支持者',
    decomposition: [
      { form: 'pro', lemma: 'pro-（向前、公开）', type: 'prefix', lang: 'latin', coreImage: '摆在明处·往前推' },
      { form: 'pon', lemma: 'pono / positus', type: 'root', lang: 'latin', coreImage: '放置·安置' },
      { form: 'ent', lemma: '-ent（-ēns 现在分词尾）', type: 'suffix', lang: 'latin', coreImage: '把主张摆出来之人' },
    ],
    morphemeGloss:
      'pro-(向前、公开) + pon(提出) + -ent(…的人)：把想法摆到人前、推动它的人 → 倡导者、支持者',
    mnemonic:
      '提案会上第一个站起来举手、把方案摊在桌面上推销的人——pro(往前) pon(放) 的那位是 proponent',
    examples: [
      {
        en: 'The mayor became a leading proponent of the riverfront park after seeing the flood maps.',
        zh: '看过洪水风险图之后，市长成了河滨公园的主要倡导者。',
      },
    ],
    collocations: ['a vocal proponent of reform', 'a leading proponent', 'proponents of the bill'],
    synonyms: ['advocate', 'champion', 'backer'],
    antonyms: ['opponent', 'critic'],
    cognates: PON_COGNATES.filter((s) => s !== 'proponent'),
    irregularities: [
      '层级区分：proponent 是「提出并推动某主张的人」，proposal 是「被提出的主张本身」；两者同属 pro- + pon 一支，但一个是人、一个是物。',
      '与法律术语区分：proponent 不是法庭上的辩护人（那是 counsel / advocate 的职能），它泛指对某种观点或方案的推动者。',
    ],
    frequencyRank: 13000,
    difficulty: 3,
  },
  {
    surface: 'exponent',
    pos: 'n',
    cefr: 'C1',
    gloss: '倡导者，阐释者；（数学）指数',
    decomposition: [
      { form: 'ex', lemma: 'ex-（向外、出）', type: 'prefix', lang: 'latin', coreImage: '摆出来·摊在外面' },
      { form: 'pon', lemma: 'pono / positus', type: 'root', lang: 'latin', coreImage: '放置·安置' },
      { form: 'ent', lemma: '-ent（-ēns 现在分词尾）', type: 'suffix', lang: 'latin', coreImage: '把内容摆出来之物' },
    ],
    morphemeGloss:
      'ex-(向外) + pon(放置) + -ent(…的人/物)：把内容摆出来给人看的人 → 阐释者、倡导者；把倍数标在角上的数 → 指数',
    mnemonic:
      '数学老师把小数字写到右上角，a² 的那个 2 就是 ex(摆出来) pon(放置) 的记号：它说明要乘几次；同理，把理论摊开讲明白的人也是 exponent',
    examples: [
      {
        en: 'She is a gifted exponent of the baroque violin repertoire and teaches it to graduate students.',
        zh: '她是巴洛克小提琴曲目的出色阐释者，还把这套曲目教给研究生。',
      },
    ],
    collocations: ['a leading exponent of minimalism', 'the exponent of a power', 'an exponent of the new method'],
    synonyms: ['advocate', 'interpreter', 'demonstrator'],
    cognates: PON_COGNATES.filter((s) => s !== 'exponent'),
    irregularities: [
      '一词两义：exponent 既是「人」（倡导者、阐释者：把东西 ex- 摆出来 pon 的人），也是「物」（数学指数：标在右上角、说明乘方次数的数）；两义共用同一构词，例句取人义，cloze 取数义。',
      '与 exponential 区分：exponential 是形容词（指数增长的），exponent 是名词（人或指数本身）；数学语境中勿把 exponent 当作「指数函数」。',
    ],
    frequencyRank: 14000,
    difficulty: 3,
  },
];

const PON_CLOZE: DraftCloze[] = [
  {
    wordId: 'component',
    sentence: 'Every ____ of the engine was tagged before the mechanics stripped the block down.',
  },
  {
    wordId: 'opponent',
    sentence: 'The candidate shook hands with her ____ after the debate, both looking worn out.',
  },
  {
    wordId: 'postpone',
    sentence: 'Heavy rain forced the referee to ____ the final until Sunday.',
  },
  {
    wordId: 'proponent',
    sentence: 'The mayor, a vocal ____ of the tram line, brought maps to the town hall meeting.',
  },
  {
    wordId: 'exponent',
    sentence: 'In the formula, the little superscript is the ____ that says how many times the base is multiplied.',
  },
];

const PON_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'component',
    translation: '发动机的每个部件在机械师拆下缸体之前都贴了标签。',
    explanation:
      'Every ____ of the engine 与 was tagged 说明空位是发动机里可单独编号的一个单元，before the mechanics stripped the block down 给出拆解前清点零件的场景；com-(一起) + pon(放置) + -ent(…之物) 即「被摆到一起的东西」，故选 component(组成部分)；opponent 是对手、proponent 是倡导者、exponent 是指数或阐释者，三者都是人或抽象记号，无法贴在发动机上被逐一清点，postpone 是动词，词性上也不能作 every 的中心语。',
  },
  {
    wordId: 'opponent',
    translation: '辩论结束后，候选人与她的对手握手，两人都一脸疲惫。',
    explanation:
      'The candidate shook hands with her ____ 中空位是单数名词作宾语，after the debate 与 both looking worn out 说明它是同场竞技的另一方；ob-(对着) 在 p 前同化为 op- + pon(放置) + -ent(人) 即「被摆到你对面的人」，故选 opponent(对手)；proponent 是站在你这边的倡导者、exponent 是阐释者、component 是组成部分、postpone 是动词，四者都不是辩论中与候选人针锋相对、赛后还要握手致意的那一方。',
  },
  {
    wordId: 'postpone',
    translation: '大雨迫使裁判把决赛推迟到周日。',
    explanation:
      'forced the referee to ____ the final until Sunday 中空位是跟在 to 之后的动词原形，until Sunday 给出新的时间点，说明动作是「把决赛往后挪」；post-(之后) + pon(放置) 即「放到日期之后」，故选 postpone(推迟)；component、opponent、proponent、exponent 四词都是名词，词性上无法紧跟 to 并支配 the final，也不能与 until Sunday 搭配表示改期。',
  },
  {
    wordId: 'proponent',
    translation: '市长是有轨电车线路的积极倡导者，他在镇公所会议上带来了规划图。',
    explanation:
      'The mayor, a vocal ____ of the tram line, 用逗号插入同位语，空位是单数名词指人，brought maps to the town hall meeting 说明他主动为这条线路奔走推销；pro-(向前) + pon(放置) + -ent(人) 即「把主张摆到人前推动的人」，故选 proponent(倡导者)；opponent 与 vocal … of the tram line 的方向相反，exponent 侧重阐释理论而非为具体工程造势，component 是组成部分、postpone 是动词，三者都无法由 mayor 充当并出席推介会。',
  },
  {
    wordId: 'exponent',
    translation: '在那个公式里，小小的上标就是指数，它说明底数要自乘多少次。',
    explanation:
      'the little superscript is the ____ 与 how many times the base is multiplied 把空位限定为标在右上角、表示乘方次数的数学记号；ex-(向外、摆出来) + pon(放置) + -ent(…之物) 即「摆出来作标记的数」，故选 exponent(指数)；component 是组成部分、opponent 是对手、proponent 是倡导者，三者都是可数的人或事物，无法充当 superscript，postpone 是动词，词性上直接排除。',
  },
];

const PON_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '放到一起',
      gloss: 'com- + pon：被摆到一处、构成整体的东西',
      hook: '拼装自行车时轮子车架对号入座',
      words: ['component'],
    },
    {
      sense: '放到对面',
      gloss: 'ob- + pon：被摆到你对面与你相对的人',
      hook: '棋盘两端相对而坐的两人',
      words: ['opponent'],
    },
    {
      sense: '放到后面',
      gloss: 'post- + pon：被摆到日期之后的事',
      hook: '日程表上被往后拖的一格',
      words: ['postpone'],
    },
    {
      sense: '放到前面',
      gloss: 'pro- + pon：把主张摆到人前推动的人',
      hook: '提案会上第一个举手推销的人',
      words: ['proponent'],
    },
    {
      sense: '摆到外面',
      gloss: 'ex- + pon：把内容摆出来作标记或讲解',
      hook: '写在右上角说明乘几次的小数字',
      words: ['exponent'],
    },
  ],
  memoryHook:
    'pono / positus「放置·安置」：pon 是一块可以随便搬动的积木——com- 搬到一起是 component，ob- 搬到对面是 opponent，post- 搬到后面是 postpone，pro- 搬到前面是 proponent，ex- 搬到外面给人看是 exponent；同一个「放」字，方位一换，词义就换。',
  analogies: [
    'opponent 与 proponent 是 pon 的一前一后：opponent 是把你放到对面、与你对着干的人，proponent 是把主张摆到人前、替它奔走的人；只差一个方位前缀 ob- 与 pro-。',
    'component 与 exponent 是 pon 的两种「物」：component 是被放到一起、构成整体的零件，exponent 是被摆出来、标在角上说明乘方次数的数字；一个是实体部件，一个是抽象记号。',
    'component 与 postpone 是 pon 的静与动：component 是已经被放到一起的部件（名词，状态），postpone 是把安排放到日期之后的动作（动词，改期）；pon 自己不带词性，前缀与后缀共同定型。',
  ],
};

// ─────────────────────────── pasc（pasco / pāstus 放牧·喂养） · 全根 fallback ───────────────────────────

const PASC_COGNATES = ['pasture', 'pastor', 'pastoral', 'repast', 'pabulum'] as const;

const PASC_WORDS: DraftWord[] = [
  {
    surface: 'pasture',
    pos: 'n',
    cefr: 'B1',
    gloss: '牧场；草地（放牧用）',
    decomposition: [
      { form: 'past', lemma: 'pasco / pāstus', type: 'root', lang: 'latin', coreImage: '放牧·喂养' },
      { form: 'ure', lemma: '-ure（-ūra 动作·结果·场所名词尾）', type: 'suffix', lang: 'latin', coreImage: '被放牧出来的场地' },
    ],
    morphemeGloss:
      'past(pāstus 被放牧过的) + -ure(动作结果·场所)：供牲畜啃食的草地 → 牧场',
    mnemonic:
      '羊群每天被赶上同一片山坡，草被啃短又被雨催长——past(放牧) 出来的那一块地，就是 pasture',
    examples: [
      {
        en: 'The cattle were driven up to the high pasture as soon as the snow melted.',
        zh: '雪一化，牛群就被赶往高处的牧场。',
      },
    ],
    collocations: ['graze on the pasture', 'rich green pasture', 'common pasture land'],
    synonyms: ['grazing land', 'meadow', 'range'],
    cognates: PASC_COGNATES.filter((s) => s !== 'pasture'),
    irregularities: [
      'root-teaching-required：pasture 是 pasc 根的 B1 教学锚点——past(pāstus 放牧过的) + -ure(场所)，学生由此抓住「pasc = 放牧喂养」的底色，再看 pastor(放牧人→牧师)、pastoral(牧羊的/田园的)、repast(再喂一次→一餐)、pabulum(喂的东西→养料)，五词都从同一个「喂」字生发。',
      '拼写：pasture 与 past(过去)、paste(面糊) 拼写相近但不同源；pasture 的 past 来自 pāscō 的分词 pāstus，不要按「过去的地」理解。',
      'Fallback 声明：本词 origin=claude-fallback（台账池 0），依冻结 originForm pasco / pāstus 与 cache 词源引文（enm pasture < Anglo-Norman pasture，变体 pastour）补入；-ure 尾与 pāstus 分词的同源判断为 ai-draft，未经 B 核验。',
    ],
    frequencyRank: 4500,
    difficulty: 2,
  },
  {
    surface: 'pastor',
    pos: 'n',
    cefr: 'B1',
    gloss: '牧师；牧人',
    decomposition: [
      { form: 'past', lemma: 'pasco / pāstus', type: 'root', lang: 'latin', coreImage: '放牧·喂养' },
      { form: 'or', lemma: '-or（-tor 施动者名词尾）', type: 'suffix', lang: 'latin', coreImage: '做这件事的人' },
    ],
    morphemeGloss:
      'past(pāscō 放牧、喂养) + -or(-tor 施动者)：放牧羊群、喂养会众的人 → 牧羊人；牧师',
    mnemonic:
      '礼拜结束后，牧师挨个问新来的人「吃饭了吗」——在拉丁人眼里，pastor 就是替羊群和会众 past(喂养) 的那个人',
    examples: [
      {
        en: 'The pastor visited the nursing home every Thursday afternoon to sit with residents.',
        zh: '牧师每周四下午都去养老院，陪老人们坐一坐。',
      },
    ],
    collocations: ['the local pastor', 'a parish pastor', 'pastor of the church'],
    synonyms: ['minister', 'clergyman', 'shepherd'],
    cognates: PASC_COGNATES.filter((s) => s !== 'pastor'),
    irregularities: [
      'root-teaching-required：pastor 是 pasc 根的 B1 教学锚点——pāscō(放牧) + -tor(施动者) 字面「放牧的人」，英语里从「牧羊人」转为「牧师」，学生由此看到 pasc 的双重落点：既喂羊群也喂会众；pasture(牧场)/pastoral(田园的) 是同一条放牧链上的场景与形容。',
      '词义窄化：pastor 本义是「牧羊人」，现代英语主要指新教教职（牧师），农场景义已基本退到历史与比喻用法（pastor a flock）。',
      'Fallback 声明：本词 origin=claude-fallback（台账池 0），依冻结 originForm 与 cache 词源引文（la pāstor，引文给出 PIE *peh₂- 喂养一支）补入；-tor 施动者判断为 ai-draft，未经 B 核验。',
    ],
    frequencyRank: 3000,
    difficulty: 2,
  },
  {
    surface: 'pastoral',
    pos: 'adj',
    cefr: 'C1',
    gloss: '田园的；牧羊生活的；牧师的',
    decomposition: [
      { form: 'past', lemma: 'pasco / pāstus', type: 'root', lang: 'latin', coreImage: '放牧·喂养' },
      { form: 'oral', lemma: '-ōrālis（-ālis 与…有关的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '带那件事的气味' },
    ],
    morphemeGloss:
      'past(放牧、牧人) + -oral(-ālis 与…有关的)：与放牧生活有关的 → 田园的、牧羊生活的；与牧师有关的',
    mnemonic:
      '画廊里那幅羊群、溪水、风笛的画配着悠闲的旁白——past(牧) 气扑面的风景，是 pastoral',
    examples: [
      {
        en: 'The novel’s pastoral calm hides a harsh account of rural poverty.',
        zh: '小说的田园宁静之下，藏着对农村贫困的严酷记述。',
      },
    ],
    collocations: ['a pastoral scene', 'pastoral poetry', 'pastoral care in the parish'],
    synonyms: ['rustic', 'bucolic', 'rural'],
    antonyms: ['urban', 'industrial'],
    cognates: PASC_COGNATES.filter((s) => s !== 'pastoral'),
    irregularities: [
      '双落点：pastoral 既可指「田园的」（pasture 牧场 → 田园风光、pastoral poetry 田园诗），也可指「牧师的」（pastor 牧师 → pastoral care 牧养关怀）；两义同根，按语境取义。',
      '与 pastel 区分：pastoral 与 pastel（粉彩）拼写近似但不同源，不要把「田园的」写成 pastel。',
      'Fallback 声明：本词 origin=claude-fallback（台账池 0），依冻结 originForm 与 cache 词源引文（la pāstōrālis，出自 la pāstor shepherd + 形容词尾 -ālis）补入；词源结论引自 cache，未经 B 核验。',
    ],
    frequencyRank: 15000,
    difficulty: 3,
  },
  {
    surface: 'repast',
    pos: 'n',
    cefr: 'C2',
    gloss: '一餐，膳食（书面语）',
    decomposition: [
      { form: 're', lemma: 're-（再、又）', type: 'prefix', lang: 'latin', coreImage: '再来一次' },
      { form: 'past', lemma: 'pasco / pāstus', type: 'root', lang: 'latin', coreImage: '放牧·喂养' },
    ],
    morphemeGloss:
      're-(再) + past(喂养)：再次被喂养的那顿 → 一餐、膳食',
    mnemonic:
      '赶路的人在驿站坐下，老板又端上一盘食物「再喂一次」——re(再) past(喂)，这顿饭是 repast',
    examples: [
      {
        en: 'After the long service the congregation gathered in the hall for a light repast.',
        zh: '冗长的礼拜结束后，会众聚在大厅吃了一顿简餐。',
      },
    ],
    collocations: ['a hearty repast', 'share a repast', 'the evening repast'],
    synonyms: ['meal', 'feast', 'refreshment'],
    cognates: PASC_COGNATES.filter((s) => s !== 'repast'),
    irregularities: [
      '词源细节：repast 来自中古英语 repast < 古法语 repas（现代法语 repas 仍指「一餐」）< 中世纪拉丁 repastus，即 repāscō(再喂) 的完成被动分词——re- + pāscō，字面「被再喂过的」，故为「一餐」。',
      '语域：repast 是书面与正式用词，日常说 a meal；例句按正式场合写。',
      'Fallback 声明：本词 origin=claude-fallback（台账池 0），依冻结 originForm 与 cache 词源引文（la repastus meal，repāscō 的完成被动分词）补入；词源结论引自 cache，未经 B 核验。',
    ],
    frequencyRank: 50000,
    difficulty: 3,
  },
  {
    surface: 'pabulum',
    pos: 'n',
    cefr: 'C2',
    gloss: '养料；精神食粮',
    decomposition: [
      { form: 'pab', lemma: 'pasco / pāstus', type: 'root', lang: 'latin', coreImage: '放牧·喂养' },
      { form: 'ulum', lemma: '-bulum（表工具·产物的名词尾）', type: 'suffix', lang: 'latin', coreImage: '用来喂的器具与产物' },
    ],
    morphemeGloss:
      'pab(pāscō 喂养) + -ulum(-bulum 表工具·产物的名词尾)：用来喂的东西 → 饲料、养料；供头脑「吃」的东西 → 精神食粮',
    mnemonic:
      '蜂农把糖浆倒进喂食器过冬——pab(喂) 的那勺东西是 pabulum；报纸上的煽情段子，也是给读者「喂」的 pabulum',
    examples: [
      {
        en: 'The magazine churns out emotional pabulum that readers swallow without thinking.',
        zh: '这家杂志批量炮制煽情的精神食粮，读者想都不想就吞了下去。',
      },
    ],
    collocations: ['intellectual pabulum', 'emotional pabulum', 'dull pabulum for the masses'],
    synonyms: ['sustenance', 'nourishment', 'fodder'],
    cognates: PASC_COGNATES.filter((s) => s !== 'pabulum'),
    irregularities: [
      '词源细节：pābulum 来自 pāscō(滋养) + -bulum(表工具·产物的名词尾)；cache 同时给出备选路径（PIE *peh₂-dʰlom，*peh₂- 放牧·保护 + *-dʰlom 工具尾），本卡片取 pāscō 主路径，备选仅作说明。',
      '语义色彩：pabulum 本义中性（饲料、养料），现代英语多用于「供头脑消化的东西」，且常带轻蔑（intellectual pabulum 肤浅读物）；释义取中性口径，例句体现常见贬义用法。',
      'Fallback 声明：本词 origin=claude-fallback（台账池 0），依冻结 originForm 与 cache 词源引文（la pābulum food, nourishment; fodder or pasture for animals; nourishment for the mind）补入；词源结论引自 cache，未经 B 核验。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
];

const PASC_CLOZE: DraftCloze[] = [
  {
    wordId: 'pasture',
    sentence: 'The sheep moved to the hillside ____ after the lower fields were cut for hay.',
  },
  {
    wordId: 'pastor',
    sentence: 'After Sunday service, the ____ stayed behind to talk with a family planning a funeral.',
  },
  {
    wordId: 'pastoral',
    sentence: 'The exhibition paired ____ paintings of shepherds with accounts of actual farm labour.',
  },
  {
    wordId: 'repast',
    sentence: 'The travellers rested under the oak and shared a simple ____ of bread and cheese.',
  },
  {
    wordId: 'pabulum',
    sentence: 'Critics dismissed the film as emotional ____ for an audience that wants easy answers.',
  },
];

const PASC_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'pasture',
    translation: '低处的田地割完做干草后，羊群被赶到了山坡上的牧场。',
    explanation:
      'The sheep moved to the hillside ____ 与 after the lower fields were cut for hay 说明空位是一处供羊群啃食、低地收草后才启用的草地，to 之后要求单数名词；past(pāstus 放牧过的) + -ure(场所) 即「被放牧出来的地块」，故选 pasture(牧场)；pastor 是放牧的人、pastoral 是形容词无法作 to 的宾语、repast 是一餐、pabulum 是养料，四者都不是羊群可以搬去吃草的场地。',
  },
  {
    wordId: 'pastor',
    translation: '周日礼拜结束后，牧师留下来与一户筹办葬礼的人家交谈。',
    explanation:
      'After Sunday service 与 stayed behind to talk with a family planning a funeral 指向教会场景中留下来照料会众的教职人员，the ____ 要求单数名词指人；past(pāscō 放牧、喂养) + -or(施动者) 字面「放牧者」，英语转指牧师，故选 pastor；pasture 是牧场场地、pastoral 是形容词、repast 是一餐、pabulum 是养料，四者都不是礼拜后留在堂里陪伴丧家的人。',
  },
  {
    wordId: 'pastoral',
    translation: '展览把描绘牧羊人的田园绘画与写实的农事记录并置展出。',
    explanation:
      'paired ____ paintings of shepherds with accounts of actual farm labour 中空位是形容词修饰 paintings，与 shepherds 的画面内容对应，形成「画中牧歌 vs 现实劳作」的对照；past(放牧、牧人) + -oral(-ālis 与…有关的) 即「与放牧生活有关的」，故选 pastoral(田园的)；pasture 与 pastor 是名词、repast 与 pabulum 也是名词，四者词性上都无法修饰 paintings。',
  },
  {
    wordId: 'repast',
    translation: '旅人们在橡树下歇脚，分吃了一顿面包和奶酪的简餐。',
    explanation:
      'rested under the oak and shared a simple ____ of bread and cheese 中空位是单数名词，shared 与 of bread and cheese 说明它是一顿可分食的餐食；re-(再) + past(喂养) 即「被再喂的一顿」，故选 repast(一餐，书面语)；pasture 是牧场、pastor 是牧师、pastoral 是形容词、pabulum 是养料或精神食粮，四者都不是由面包和奶酪组成、可被 shared 的一餐。',
  },
  {
    wordId: 'pabulum',
    translation: '批评者认为这部电影只是投观众所好的煽情精神食粮，他们只想看不费脑子的答案。',
    explanation:
      'Critics dismissed the film as emotional ____ 与 for an audience that wants easy answers 把空位限定为「供观众消化的情感内容」，dismissed 一词已给出轻蔑色彩，as 之后要求单数名词；pab(pāscō 喂养) + -ulum(产物名词尾) 即「用来喂的东西」，故选 pabulum(精神食粮，常含贬义)；pasture 是牧场、pastor 是牧师、pastoral 是形容词、repast 是一顿饭，四者都不能被 emotional 修饰，也无法指代电影提供给观众的浅层内容。',
  },
];

const PASC_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '放牧的地块',
      gloss: 'past + -ure：供牲畜啃食的草地',
      hook: '雪化后牛群赶上的那片高坡',
      words: ['pasture'],
    },
    {
      sense: '放牧的人',
      gloss: 'past + -or：把羊群与会众都喂好的人',
      hook: '礼拜后留下陪伴丧家的牧师',
      words: ['pastor'],
    },
    {
      sense: '放牧的气质',
      gloss: 'past + -oral：与放牧生活有关的属性',
      hook: '羊群溪水风笛的画廊',
      words: ['pastoral'],
    },
    {
      sense: '再喂一顿',
      gloss: 're- + past：被再喂的那顿饭',
      hook: '驿站老板又端上的一盘食物',
      words: ['repast'],
    },
    {
      sense: '喂进去的东西',
      gloss: 'pab + -ulum：饲料、养料与精神食粮',
      hook: '蜂农倒进喂食器过冬的糖浆',
      words: ['pabulum'],
    },
  ],
  memoryHook:
    'pasco / pāstus「放牧·喂养」：past 是一条「喂」的链子——喂出来的那块地是 pasture，去喂的那个人是 pastor，带着喂养气息的风景是 pastoral，再喂的一顿是 repast，喂进去的养料是 pabulum；五词从牧场一路排到餐桌与书页。',
  analogies: [
    'pasture 与 pastor 是 pasc 的「地与人」：pasture 是牲畜吃草的场地，pastor 是把羊群与会众都喂好的人；同一个 past，-ure 给场地，-or 给角色。',
    'pastor 与 pastoral 是「人与属性」：pastor 是施动者（放牧、牧养的人），pastoral 是从这个人与场景派生出的形容词（田园的、牧师的）；英语里牧师的教职与田园画的题材共用同一条根。',
    'repast 与 pabulum 都落在 pasc 的食物端，但分工不同：repast 指「一顿」这个餐次（可共享、可简单），pabulum 指「吃下去的东西」这个物质（饲料、养料，也比喻供头脑消化的内容）；一个数顿数，一个数分量。',
  ],
};

// ─────────────────────────── tag（τάσσω / τακτός / τακτικός 编排·整顿） ───────────────────────────

const TAG_COGNATES = ['syntagma', 'tagma', 'syntax', 'tactic', 'syntactic'] as const;

const TAG_WORDS: DraftWord[] = [
  {
    surface: 'syntagma',
    pos: 'n',
    cefr: 'C2',
    gloss: '句段，词组（语言学：两个以上词构成的句法单位）',
    decomposition: [
      { form: 'syn', lemma: 'σύν（syn 与、共同）', type: 'prefix', lang: 'greek', coreImage: '合到一处' },
      { form: 'tag', lemma: 'τάσσω / τακτός / τακτικός', type: 'root', lang: 'greek', coreImage: '编排·整顿' },
      { form: 'ma', lemma: '-μα（-ma 结果名词尾）', type: 'suffix', lang: 'greek', coreImage: '排出来的东西' },
    ],
    morphemeGloss:
      'syn-(一起) + tag(编排) + -ma(结果名词)：被排在一起的一串 → 句段、词组（语言学里成串且功能统一的词列）',
    mnemonic:
      '火车把几节车厢连成一列才发车——syn(连) tag(排) ma(成形之物)，几个词排成一列、当一个单位用，就是 syntagma',
    examples: [
      {
        en: 'The textbook treats “in the garden” as a single syntagma because the words move as one unit.',
        zh: '课本把 in the garden 当作一个句段，因为这几个词是作为一个整体移动的。',
      },
    ],
    collocations: ['a nominal syntagma', 'the syntagma “of the king”', 'analyse the syntagma'],
    synonyms: ['phrase', 'constituent', 'word group'],
    cognates: TAG_COGNATES.filter((s) => s !== 'syntagma'),
    irregularities: [
      '术语边界：syntagma 是语言学的「句段/词组」（能作为一个句法单位出现的词列），与 syntax（句法，整套排列规则）是「单位 vs 规则」的关系，不要互换。',
      '词源分层：syntagma 经拉丁语 syntagma < 希腊语 σύνταγμα（συντάσσω「共同编排」的结果名词），与不带前缀的 τάγμα 给了 tagma——两词都带 -μα 结果尾，区别在前缀与词干变体。',
      '词干回指：表层 tag- 是 τάσσω「编排」在 σύνταγμα 里的词干形态，lemma 回指冻结 originForm τάσσω / τακτός / τακτικός。',
    ],
    frequencyRank: 55000,
    difficulty: 3,
  },
  {
    surface: 'tagma',
    pos: 'n',
    cefr: 'C2',
    gloss: '体节；编队（生物学：身体上分段的结构单元）',
    decomposition: [
      { form: 'tag', lemma: 'τάσσω / τακτός / τακτικός', type: 'root', lang: 'greek', coreImage: '编排·整顿' },
      { form: 'ma', lemma: '-μα（-ma 结果名词尾）', type: 'suffix', lang: 'greek', coreImage: '排出来的东西' },
    ],
    morphemeGloss:
      'tag(τάγμα 编排) + -ma(结果名词)：被编排出来的单元 → 体节（身体上一节一节排好的结构）；史义指编队、军团',
    mnemonic:
      '乐高火车一节一节扣起来——生物学家把昆虫身体上按同样图纸排好的一节叫做 tagma，像一支被 τάσσω(编排) 过的队伍',
    examples: [
      {
        en: 'In the fossil, the front tagma of the creature bore six legs, while the rear half carried gills.',
        zh: '在这块化石里，生物的前部体节长着六条腿，后半部则带着鳃。',
      },
    ],
    collocations: ['the anterior tagma', 'each tagma of the arthropod', 'a fused tagma'],
    synonyms: ['segment', 'body region', 'somite'],
    cognates: TAG_COGNATES.filter((s) => s !== 'tagma'),
    irregularities: [
      '术语边界：tagma 主要用于生物学（身体分段的结构单元，如蛛形纲的头胸部与腹部各为一个 tagma），历史上也指拜占庭军队的编队与军团（τάγμα「被编排之物」本义）；本词条取生物学义，史义仅作词源说明。',
      '与 syntagma 同源分工：tagma(τάγμα) 与 syntagma(σύνταγμα) 都是 τάσσω 的结果名词，前者不带前缀、偏「一个单元」，后者带 syn-(共同)、偏「排成一串」。',
      '词干回指：表层 tag- 直接对应希腊 τάγμα 的词干，lemma 回指冻结 originForm τάσσω / τακτός / τακτικός。',
    ],
    frequencyRank: 65000,
    difficulty: 3,
  },
  {
    surface: 'syntax',
    pos: 'n',
    cefr: 'B2',
    gloss: '句法；句法结构',
    decomposition: [
      { form: 'syn', lemma: 'σύν（与、共同）', type: 'prefix', lang: 'greek', coreImage: '合到一处' },
      { form: 'tax', lemma: 'τάσσω / τακτός / τακτικός', type: 'root', lang: 'greek', coreImage: '编排·整顿' },
    ],
    morphemeGloss:
      'syn-(共同) + tax(编排、排列)：把词排在一起的规则 → 句法，一门语言中词如何排队的学问',
    mnemonic:
      '交通警察指挥车流：谁先行、谁让道都有规矩——syn(合到一起) tax(编排) 的那套排队规则就是 syntax',
    examples: [
      {
        en: 'Advanced learners often struggle with English syntax long after their vocabulary has grown.',
        zh: '进阶学习者的词汇量早已上去，却常常仍在英语句法上卡壳。',
      },
    ],
    collocations: ['the syntax of the language', 'generative syntax', 'a syntax error in the code'],
    synonyms: ['sentence structure', 'grammar (in part)'],
    cognates: TAG_COGNATES.filter((s) => s !== 'syntax'),
    irregularities: [
      'root-teaching-required：syntax 是 tag 根的 B2 教学锚点——syn-(共同) + tax(编排) 直译「排到一起」，学生由此抓住 tag = 编排的底色；再看 tactic(tact 用到战场=战术)、syntactic(句法的)、syntagma(排成串的句段)、tagma(排成段的体节)，五个词都是 τάσσω「编排」在不同场景的落点。',
      '词干变体：本词作 syn- + tax-，词干写作 tax（来自 τάξις / τάσσω 的 ταγ-/τακ-/ταξ- 一系），lemma 回指冻结 originForm τάσσω / τακτός / τακτικός；不要把它与拉丁 taxa(分类单元) 当作同源词。',
      '语义边界：syntax 既指自然语言的句法，也借入计算机科学（code syntax 代码语法），例句取语言学习义，collocations 收录两域。',
    ],
    frequencyRank: 4000,
    difficulty: 2,
  },
  {
    surface: 'tactic',
    pos: 'n',
    cefr: 'B2',
    gloss: '战术；策略（为达成目标而安排的行动方案）',
    decomposition: [
      { form: 'tact', lemma: 'τάσσω / τακτός / τακτικός', type: 'root', lang: 'greek', coreImage: '编排·整顿' },
      { form: 'ic', lemma: '-ικός（-ic 与…有关的）', type: 'suffix', lang: 'greek', coreImage: '带那属性的' },
    ],
    morphemeGloss:
      'tact(τακτικός 适合编排的) + -ic(-ικός 形容词尾，转名词)：为编排行动而生的方案 → 战术、策略',
    mnemonic:
      '下棋时先跳马还是先出车都有讲究——tact(排兵) + ic(的) 转成名词，教你在战场上怎么 tact(编排) 的那套办法是 tactic',
    examples: [
      {
        en: 'The team abandoned its usual tactic and pressed high from the opening whistle.',
        zh: '球队一开场就放弃了惯常的战术，从头进行高位逼抢。',
      },
    ],
    collocations: ['a change of tactic', 'marketing tactic', 'an effective bargaining tactic'],
    synonyms: ['strategy', 'manoeuvre', 'ploy'],
    cognates: TAG_COGNATES.filter((s) => s !== 'tactic'),
    irregularities: [
      'root-teaching-required：tactic 是 tag 根的 B2 教学锚点——tact(τακτικός「适合编排的」) + -ic 把「编排」搬进战场与博弈，学生由此明白 τάσσω 不只排句子，也排兵力与步骤；对比 syntax(句法) 只换场景，词根抓手一致。',
      '词干变体：本词作 tact-，来自希腊 τακτικός（ταγ-/τακ-/ταξ- 词干系中的 τακ- 形），lemma 回指冻结 originForm；单数 tactic，复数 tactics（复数形亦作「策略总称」）。',
      '与 strategy 区分：strategy(战略) 指整体方向与长期目标，tactic(战术) 指为落实战略而安排的具体步骤；一场战役可以有一个 strategy、多个 tactic。',
    ],
    frequencyRank: 5500,
    difficulty: 2,
  },
  {
    surface: 'syntactic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '句法的，句式结构的',
    decomposition: [
      { form: 'syn', lemma: 'σύν（与、共同）', type: 'prefix', lang: 'greek', coreImage: '合到一处' },
      { form: 'tact', lemma: 'τάσσω / τακτός / τακτικός', type: 'root', lang: 'greek', coreImage: '编排·整顿' },
      { form: 'ic', lemma: '-ικός（-ic 与…有关的）', type: 'suffix', lang: 'greek', coreImage: '带那属性的' },
    ],
    morphemeGloss:
      'syn-(共同) + tact(编排) + -ic(与…有关的)：与「把词排在一起」这件事有关的 → 句法的、句式结构的',
    mnemonic:
      '语文老师用红笔圈出语序问题，批语只写三个字「语序乱」——这道红杠管的正是 syn(一起) tact(排) 的规矩，叫 syntactic error',
    examples: [
      {
        en: 'The proofreader flagged every syntactic slip that made the report read awkwardly.',
        zh: '校对员标出了每一处让报告读起来别扭的句法疏漏。',
      },
    ],
    collocations: ['syntactic structure', 'syntactic analysis', 'a syntactic ambiguity'],
    synonyms: ['structural', 'grammatical (in part)'],
    cognates: TAG_COGNATES.filter((s) => s !== 'syntactic'),
    irregularities: [
      'root-teaching-required：syntactic 是 tag 根的 B2 教学锚点——syn-(共同) + tact(编排) + -ic(…的) 是 syntax(句法) 的形容词形式，学生由此把「编排」的底色从名词延伸到形容词，看到 -ic 如何把「排队规则」变成「排队的」，并与 tactic(tact + -ic 转名词) 的同形不同尾形成对照。',
      '词干变体：本词作 tact-，来自希腊 συντακτικός（σύν + τακτικός），lemma 回指冻结 originForm；与 syntax 的 tax- 同源异形，都是 τάσσω 词干系在不同派生词里的写法。',
      '与 grammatical 区分：syntactic 专指「词序与组合规则」这一层，grammatical 范围更宽（含形态、用词等）；说 a syntactic error 一定涉及组合规则，说 a grammatical error 未必。',
    ],
    frequencyRank: 9000,
    difficulty: 3,
  },
];

const TAG_CLOZE: DraftCloze[] = [
  {
    wordId: 'syntagma',
    sentence: 'The grammar chapter treats a ____ as a sequence of words functioning as one unit in a sentence.',
  },
  {
    wordId: 'tagma',
    sentence: 'In the spider’s body plan, the fused front ____ carries the legs while the rear section produces silk.',
  },
  {
    wordId: 'syntax',
    sentence: 'The junior editor could not yet parse the document’s ____, so commas kept landing in the wrong places.',
  },
  {
    wordId: 'tactic',
    sentence: 'The coach changed ____ at halftime, pressing high to force errors from the opposition.',
  },
  {
    wordId: 'syntactic',
    sentence: 'Her analysis was more ____ than interpretive, tracking word order without guessing at intent.',
  },
];

const TAG_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'syntagma',
    translation: '语法章节把一个句段视为在句中作为一个整体发挥作用的一串词。',
    explanation:
      'treats a ____ as a sequence of words functioning as one unit in a sentence 中空位是单数名词，sequence of words 与 one unit 共同说明它是「成串却当一个单位用」的结构；syn-(一起) + tag(编排) + -ma(结果名词) 即「被排在一起的一串」，故选 syntagma(句段)；syntax 是整套排列规则而非其中一个单位，tactic 是战术、tagma 是身体分段、syntactic 是形容词，四者都无法被 as a sequence of words 界定为句中的词列。',
  },
  {
    wordId: 'tagma',
    translation: '在蜘蛛的身体蓝图里，融合在一起的前部体节长着腿，后部则用来纺丝。',
    explanation:
      'the fused front ____ carries the legs while the rear section produces silk 中空位是单数名词，fused 与 carries the legs 说明它是身体上一段由若干小节合并而成的结构单元；tag(τάγμα 编排) + -ma(结果名词) 即「被排成一节的东西」，故选 tagma(体节)；syntagma 是句中的词列、syntax 是句法规则、tactic 是战术、syntactic 是形容词，四者都不是蜘蛛身体上可长腿、可纺丝的部位。',
  },
  {
    wordId: 'syntax',
    translation: '那位初级编辑还看不透文稿的句法，于是逗号老是落在不该落的地方。',
    explanation:
      'could not yet parse the document’s ____ 与 commas kept landing in the wrong places 把空位限定为支配标点位置的那套语言规则，parse 之后要求名词；syn-(共同) + tax(编排) 即「把词排在一起的规则」，故选 syntax(句法)；syntagma 是单个句段单位而非整套规则，tactic 是战场策略、tagma 是身体分段、syntactic 是形容词，四者都无法被 parse，也不能决定逗号该落在哪里。',
  },
  {
    wordId: 'tactic',
    translation: '教练半场时换了战术，改用高位逼抢迫使对手失误。',
    explanation:
      'changed ____ at halftime 与 pressing high to force errors from the opposition 中空位是单数名词，指球队为应对局面而调整的具体打法；tact(τακτικός 适合编排的) + -ic(-ικός 转名词) 即「为编排行动而定的方案」，故选 tactic(战术)；syntax 是句法、tagma 是身体分段、syntagma 是句段，三者与比赛无关，syntactic 是形容词，词性上无法作 changed 的宾语。',
  },
  {
    wordId: 'syntactic',
    translation: '她的分析与其说是在阐释，不如说是在追踪词序，丝毫不去揣测作者的意图。',
    explanation:
      'more ____ than interpretive 把空位放进「比…更…」的比较结构，than interpretive 中 interpretive 是形容词，要求空位也是形容词；tracking word order without guessing at intent 给出「只看形式、不做阐释」的语义抓手。syn-(共同) + tact(编排) + -ic(…的) 即「与词的编排方式有关的」，故选 syntactic(句法的)；syntax 是名词，嵌不进 more … than interpretive 的形容词槽位，tactic、tagma、syntagma 也都是名词，四者词性上直接排除。',
  },
];

const TAG_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '排成串',
      gloss: 'syn- + tag：句中当一个单位用的词列',
      hook: '几节车厢连成一列才发车',
      words: ['syntagma'],
    },
    {
      sense: '排成段',
      gloss: 'tag + -ma：身体上由小节拼成的单元',
      hook: '乐高火车一节一节扣起来',
      words: ['tagma'],
    },
    {
      sense: '排队的规则',
      gloss: 'syn- + tax：把词排成句子的那套规矩',
      hook: '交警指挥车流的通行次序',
      words: ['syntax'],
    },
    {
      sense: '排兵的办法',
      gloss: 'tact + -ic：把兵力与步骤编排成打法',
      hook: '先跳马还是先出车的讲究',
      words: ['tactic'],
    },
    {
      sense: '排队的属性',
      gloss: 'syn- + tact + -ic：与词序组合方式有关的',
      hook: '红笔圈出语序问题的批语',
      words: ['syntactic'],
    },
  ],
  memoryHook:
    'τάσσω / τακτός / τακτικός「编排·整顿」：tag 家族把「编排」搬进五个场景——syn- 把词编成串是 syntagma，τάγμα 编出的一段是 tagma，syn- 把词编成规则是 syntax，把兵力编成方案是 tactic，把「编排」写成属性是 syntactic；五个词都在做同一件事：把散的东西排好。',
  analogies: [
    'syntax 与 tactic 是 tag 的文与武：syntax 是把词编排成句子的规则（语言课堂），tactic 是把兵力编排成打法的方案（赛场与战场）；同一个「编排」，一个排词，一个排人。',
    'syntagma 与 tagma 是 tag 的「串与段」：syntagma 是句中排成一串、当一个单位用的词列，tagma 是身体上排成一段、由小节拼成的结构单元；都带 -μα 结果尾，前者是语言单位，后者是生物单位。',
    'tactic 与 syntactic 是 tact 的两副面孔：tactic 把 τακτικός「适合编排的」转成名词，落在「战术」上；syntactic 给同一词干加 syn- 与 -ic，落在「句法的」属性上；词尾相同，词性与场景不同。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'phag',
    words: PHAG_WORDS,
    cloze: PHAG_CLOZE,
    clozeNotes: PHAG_CLOZE_NOTES,
    rootMemory: PHAG_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账本波行段 lines 1076–1105），无 fallback；φαγεῖν / φαγία 吞食义，sarcophagus 取「食肉之石→石棺」命名链；词源引自 cache，未经 B 核验。',
    },
  },
  {
    rootId: 'cracy',
    words: CRACY_WORDS,
    cloze: CRACY_CLOZE,
    clozeNotes: CRACY_CLOZE_NOTES,
    rootMemory: CRACY_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账本波行段 lines 1076–1105），无 fallback；κράτος / κρατία 统治义，-cracy 可换前缀公式；bureaucracy 的 bureau- 为法语成分；词源引自 cache，未经 B 核验。',
    },
  },
  {
    rootId: 'pon',
    words: PON_WORDS,
    cloze: PON_CLOZE,
    clozeNotes: PON_CLOZE_NOTES,
    rootMemory: PON_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账本波行段 lines 1076–1105），无 fallback；pono / positus 放置义，com-/ob-/post-/pro-/ex- 方位前缀各定一词；词源引自 cache，未经 B 核验。',
    },
  },
  {
    rootId: 'pasc',
    words: PASC_WORDS,
    cloze: PASC_CLOZE,
    clozeNotes: PASC_CLOZE_NOTES,
    rootMemory: PASC_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=claude-fallback（台账池 0），依冻结 originForm pasco / pāstus 与 cache 词源引文补入；pasco / pāstus 放牧·喂养义，pasture/pastor/pastoral 走放牧链、repast/pabulum 走餐食与养料端；未经 B 核验。',
    },
  },
  {
    rootId: 'tag',
    words: TAG_WORDS,
    cloze: TAG_CLOZE,
    clozeNotes: TAG_CLOZE_NOTES,
    rootMemory: TAG_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词中 2 词 origin=harvest（syntagma/tagma）、3 词 origin=claude-fallback（syntax/tactic/syntactic）；τάσσω 编排义，词干 tag-/tax-/tact- 各按 originForm 补，lemma 全回指冻结 originForm；未经 B 核验。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-29',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-04',
  note: 'D15 M4 wave-5 组起草：phag/cracy/pon/pasc/tag',
};
