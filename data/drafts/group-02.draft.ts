import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M2 组草稿 group-02：sci（知道）· scind（劈开·切分）· ment（心智）·
 * ment-measure（测量）· vid（看见）——M1 台账切片（25 词，5 根 × 5 词）。
 *
 * 执行序红线（PLAN.md:125）：本文件是**第一步草稿**（ai 语义），机械字段
 * （IPA、词源引文）由 scripts/fetch-etymology.ts 从 Wiktionary 证据抽取，
 * 题目由组装器按模板生成，闸门校验通过后才允许 --sign 签署。
 * 本文件**只含语义层**：verification / ipa / reviewStatus / provenance
 * 不得出现在 DraftWord 中，它们只能由证据层与签署步骤产生。
 *
 * 同形异义分家（本组最易错，按 coreImage 严格分流）：
 *  - sci 与 scind：sci 只收 scīre「知道」族；scind 只收 scindo「切」族
 *    （sciss 为分词词干变体，见 RootDefinition.assimilationNotes）。
 *  - ment 与 ment-measure：ment 只收 mens「心智」族；ment-measure 只收
 *    metīri/mēnsus「测量」族——机械池被 mind 行占满，5 词全部 Claude fallback。
 *  - measurement 的 -ment 是 -mentum 结果名词后缀，不是 ment「心智」根；
 *    decomposition 只有 measur 一个 root 词素。
 *  - videlicet 是拉丁语凝固短语 vidēlicet（vide 看见 + licet 可以）的化石，
 *    licet 按 suffix 形态记录，语义已语法化为「即、也就是」。
 *
 * provenance 诚实标注：surface/pos/cefr 沿用 M1 台账（Claude 估计，ai-draft）；
 * gloss / 例句 / 搭配 / 助记 / 解析 / 记忆为 Claude 教学语义起草；
 * frequencyRank / difficulty 按词频常识估填，**无权威源**。
 *
 * 修订（2026-12-05，用户指定）：rescind 与 rescission 原 gloss 仅词序/括注微差
 * （'废除，撤销（法令、合同、决定）' / '撤销，废除（合同、法令）'），含义上无法
 * 区分动词与名词，且在 mcq-scissors 中并排互为字面不同、语义相同的重复释义干扰项；
 * 现订正为 rescind(v) '撤销，废除（法令、合同、决定等），使其失去效力（动词）' 与
 * rescission(n) '撤销，废除（法令、合同、决定等）的行为或结果（名词）'——同域前缀
 * 保留同根对照，尾部分别为使役动作与行为/结果实体并带显式词性标；已落盘组经
 * assemble-all --rebuild-from=group-02 级联重装（含组内 MCQ options / spell clueZh
 * 共 10 处同步更新）。
 */

/** sci / scind / ment / ment-measure / vid 五根同组，cognates 可跨根对照 */
const GROUP25 = [
  'conscience',
  'conscious',
  'conscientious',
  'omniscient',
  'prescient',
  'rescind',
  'scissors',
  'rescission',
  'scissile',
  'scissure',
  'mental',
  'mentality',
  'dementia',
  'memento',
  'dement',
  'measurement',
  'dimension',
  'immense',
  'commensurate',
  'mensuration',
  'evident',
  'providence',
  'invidious',
  'improvident',
  'videlicet',
] as const;

/** 已落盘 20 词（批次1 gen/nat/cog ×15 + 批次2 spect ×5），跨根对照只允许从这里取 */
const EXISTING20 = [
  'congenital',
  'progeny',
  'homogeneous',
  'heterogeneous',
  'degenerate',
  'nascent',
  'innate',
  'prenatal',
  'cognate',
  'denature',
  'cognizant',
  'incognito',
  'precognition',
  'cognition',
  'cognoscenti',
  'circumspect',
  'introspection',
  'retrospect',
  'suspect',
  'prospect',
] as const;

// 运行时断言：上述两池合并即 validate-drafts 的合法 cognates 池（draft-rules §6.5）
const COGNATE_POOL: ReadonlySet<string> = new Set<string>([...EXISTING20, ...GROUP25]);

// ───────────────────────── sci（知道，originForm scire） ─────────────────────────

const SCI_WORDS: DraftWord[] = [
  {
    surface: 'conscience',
    pos: 'n',
    cefr: 'B2',
    gloss: '良知，道德心',
    decomposition: [
      { form: 'con', lemma: 'con-', type: 'prefix', lang: 'latin', coreImage: '与…一起·彻底' },
      { form: 'sci', lemma: 'scire', type: 'root', lang: 'latin', coreImage: '知道' },
      { form: 'ence', lemma: '-entia', type: 'suffix', lang: 'latin', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'con-(与自己同在) + sci(知道) + -ence(名词)：自己心里知道对错的那部分 → 良知、道德心',
    mnemonic:
      'con(与自己同在) + sci(知道)：深夜只剩你一人时，心里那个仍知道对错的声音就是 conscience',
    examples: [
      {
        en: 'His conscience would not let him keep the wallet he had found on the train.',
        zh: '他在火车上捡到的钱包，良知让他无法据为己有。',
      },
    ],
    collocations: ['a guilty conscience', 'go against your conscience', 'a clear conscience'],
    synonyms: ['moral sense', 'scruples'],
    antonyms: ['callousness'],
    cognates: ['conscientious', 'conscious', 'cognizant'],
    irregularities: [
      'root-teaching-required：conscience 是 sci「知道」族最高频的入口词——把 con-(与自己同在) + sci(知道) + -ence 讲成「自己和自己一起知道对错」，学生才能理解后续 conscious / conscientious 都是「知道自己在做什么」的不同侧面。',
      '词源化石：conscientia 本义是「与自己共同知晓」，即「自己心里知道该不该做」，与 cognition「对外部的认知」方向相反——一个向内的是良心，一个向外的是认知。',
    ],
    frequencyRank: 8000,
    difficulty: 1,
  },
  {
    surface: 'conscious',
    pos: 'adj',
    cefr: 'B2',
    gloss: '有意识的，清醒的；意识到的',
    decomposition: [
      { form: 'con', lemma: 'con-', type: 'prefix', lang: 'latin', coreImage: '与…一起·彻底' },
      { form: 'sci', lemma: 'scire', type: 'root', lang: 'latin', coreImage: '知道' },
      { form: 'ous', lemma: '-osus', type: 'suffix', lang: 'latin', coreImage: '充满…的' },
    ],
    morphemeGloss:
      'con-(与自身同在) + sci(知道) + -ous(形容词)：知道自己在哪、在做什么 → 有意识的、清醒的',
    mnemonic:
      'sci(知道)：麻醉醒来，医生问「你听得见吗」，你点头的那一刻「知道自己在哪」的开关重新打开',
    examples: [
      {
        en: 'After the fall, the cyclist stayed conscious while waiting for the ambulance.',
        zh: '摔倒后，这名骑车人在等待救护车时一直保持清醒。',
      },
    ],
    collocations: ['a conscious effort', 'become conscious of', 'self-conscious about'],
    synonyms: ['aware', 'awake'],
    antonyms: ['unconscious'],
    cognates: ['conscience', 'cognition', 'incognito'],
    irregularities: [
      'root-teaching-required：conscious 是 sci 族日常使用最广的锚点——medical（是否清醒）与 emotional（是否察觉）两个语境都能立刻唤醒 sci「知道自己」的意象，并可与已落盘 cognition / cognizant 对照，建立跨根「知道」网络。',
      '形态兼类：be conscious of（察觉…）与 be conscious（神志清醒）共用一形，教学时以 sci「知道自己」统摄两个义项，不拆成两个词。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'conscientious',
    pos: 'adj',
    cefr: 'C1',
    gloss: '认真负责的，一丝不苟的',
    decomposition: [
      { form: 'con', lemma: 'con-', type: 'prefix', lang: 'latin', coreImage: '与…一起·彻底' },
      { form: 'sci', lemma: 'scire', type: 'root', lang: 'latin', coreImage: '知道' },
      { form: 'ent', lemma: '-ens', type: 'suffix', lang: 'latin', coreImage: '…的' },
      { form: 'ious', lemma: '-iosus', type: 'suffix', lang: 'latin', coreImage: '充满…的' },
    ],
    morphemeGloss:
      'con-(彻底) + sci(知道) + -entious(形容词)：对每件事都心里有数、不敢敷衍 → 认真负责的',
    mnemonic:
      'conscience + -ous：把良知变成性格的形容词——别人看不见也照章办事的那位同事',
    examples: [
      {
        en: 'Our most conscientious reviewer catches the errors that everyone else skips.',
        zh: '我们最认真的审稿人能挑出别人全都漏掉的错误。',
      },
    ],
    collocations: ['a conscientious worker', 'conscientious about details', 'conscientious objection'],
    synonyms: ['diligent', 'meticulous'],
    antonyms: ['negligent'],
    cognates: ['conscience', 'conscious', 'cognition'],
    frequencyRank: 12500,
    difficulty: 2,
  },
  {
    surface: 'omniscient',
    pos: 'adj',
    cefr: 'C1',
    gloss: '全知的，无所不知的',
    decomposition: [
      { form: 'omni', lemma: 'omni-', type: 'prefix', lang: 'latin', coreImage: '全部' },
      { form: 'sci', lemma: 'scire', type: 'root', lang: 'latin', coreImage: '知道' },
      { form: 'ent', lemma: '-ens', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss: 'omni-(全部) + sci(知道) + -ent(形容词)：什么都知道的 → 全知的',
    mnemonic:
      'omni(全部，如 omnivore 杂食) + sci(知道)：上帝视角——连反派的梦都看得见',
    examples: [
      {
        en: "The novel is told by an omniscient narrator who sees into every character's mind.",
        zh: '这部小说由一位全知叙述者讲述，她看得进每个角色的内心。',
      },
    ],
    collocations: ['an omniscient narrator', 'seem omniscient', 'the omniscient eye'],
    synonyms: ['all-knowing', 'all-seeing'],
    cognates: ['cognition', 'prescient', 'conscious'],
    frequencyRank: 15500,
    difficulty: 2,
  },
  {
    surface: 'prescient',
    pos: 'adj',
    cefr: 'C1',
    gloss: '有先见之明的，预知的',
    decomposition: [
      { form: 'pre', lemma: 'pre-', type: 'prefix', lang: 'latin', coreImage: '预先' },
      { form: 'sci', lemma: 'scire', type: 'root', lang: 'latin', coreImage: '知道' },
      { form: 'ent', lemma: '-ens', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss:
      'pre-(预先) + sci(知道) + -ent(形容词)：在事情发生前就已经知道 → 有先见之明的',
    mnemonic:
      'pre(提前) + sci(知道)：天气预报式地提前「知道」——崩盘前一个月卖出的那个人',
    examples: [
      {
        en: 'Her prescient warning about the housing bubble was ignored for a decade.',
        zh: '她对房地产泡沫的预警极具先见之明，却被搁置了十年。',
      },
    ],
    collocations: ['a prescient observation', 'prove prescient', 'prescient about'],
    synonyms: ['foresighted', 'prophetic'],
    cognates: ['precognition', 'incognito', 'omniscient'],
    irregularities: [
      '构词对照：prescient(pre- 预先 + sci 知道) 与已落盘 precognition(pre- 预先 + cogn 认识) 只差词根 sci / cogn——两个「知道」根同写 pre-，可并排对照，但词源分属两根，勿合并。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
];

const SCI_CLOZE: DraftCloze[] = [
  {
    wordId: 'conscience',
    sentence:
      "The treasurer's ______ stopped him from signing off on expenses he knew the charity had never incurred.",
  },
  {
    wordId: 'conscious',
    sentence:
      'After the fainting spell, she was briefly ______ but could not remember walking into the pharmacy.',
  },
  {
    wordId: 'conscientious',
    sentence:
      'Our ______ lab assistant labels every sample twice, even when the freezer is already full.',
  },
  {
    wordId: 'omniscient',
    sentence:
      'The ______ narrator of the trilogy knows which villain will betray the hero three books before it happens.',
  },
  {
    wordId: 'prescient',
    sentence:
      'Her ______ warning to sell the tech shares came a full month before the market collapsed.',
  },
];

const SCI_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'conscience',
    translation: '那位财务主管的良知使他拒绝在明知从未发生过的支出上签字。',
    explanation:
      '空处在主语位置，且由 The treasurer\'s 修饰，需要一个名词；后半句「不肯在明知从未发生过的报销单上签字」给出的是道德层面的约束——缺的正是「良知」。词根抓手：con-(与自己同在) + sci(知道) + -ence，自己心里知道对错的那部分就是 conscience。干扰思路里 consciousness(意识)是抽象名词但义为神志，概念不涉对错；knowledge(知识)只关认知、不关该不该做，可以排除。',
  },
  {
    wordId: 'conscious',
    translation: '昏厥发作后，她短暂地恢复了意识，却不记得自己曾走进那家药店。',
    explanation:
      '空在 was 之后作表语，并与 could not remember 并列，描述的是昏厥后醒来的状态，需要形容词。con-(与自身同在) + sci(知道) + -ous：重新「知道自己在哪」就是恢复意识。干扰项中 conscience(良知)是名词，词性不符；sensible(明智的)虽是形容词但指判断力而不指清醒程度；aware(察觉的)需接 of 才能带宾语，语境是刚苏醒而非对外界有察觉，故选 conscious。',
  },
  {
    wordId: 'conscientious',
    translation: '我们那位认真的实验助理会把每个样本贴两遍标签，哪怕冰箱已经装满。',
    explanation:
      '空在名词 lab assistant 之前作定语，需要形容词；labels every sample twice 与 even when the freezer is already full 都强调「多此一举也不马虎」的做事态度。con-(彻底) + sci(知道) + -entious：对每件事都心里有数、不肯敷衍，即认真负责的。conscience 是名词且义为良知，conscious 只表示有意识、不修饰工作方式；careful(小心的)偏避免出错，而句中强调的是主动尽责，故选 conscientious。',
  },
  {
    wordId: 'omniscient',
    translation: '这部三部曲由一位全知叙述者讲述，她在故事发生前三本书就知道哪个反派会背叛主角。',
    explanation:
      '空在 trilogy 之后、narrator 之前作定语，需要形容词；knows which villain will betray ... three books before it happens 说明叙述者掌握所有人物的所有想法——全知。omni-(全部) + sci(知道) + -ent(…的)。prescient 只强调「提前知道某件事」，不等于知道全部；intelligent(聪明的)也不包含预知他人想法的语义；all-knowing 虽同义但本题考 omni + sci 的词根形，故选 omniscient。',
  },
  {
    wordId: 'prescient',
    translation: '她提前一个月发出的抛售科技股的先见警告，赶在了市场崩盘之前。',
    explanation:
      '空在 warning 之前作定语，需要形容词；a full month before the market collapsed 点明警告发生在崩盘之前——有先见之明。pre-(预先) + sci(知道) + -ent：在事情发生前就已经知道，正是 prescient。omniscient 强调「知道全部」而与时间先后无关；obvious(明显的)不能修饰一次有针对性的预警；prophetic 虽可但本题考 pre- + sci 的构词线索，故选 prescient。',
  },
];

const SCI_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '自我知道·良知与意识',
      gloss: '知道自己心里该不该做、知道自己醒着',
      hook: 'sci 先向内看：自己和自己一起知道对错(conscience)，知道自己在哪(conscious)，把良知变成性格(conscientious)',
      words: ['conscience', 'conscious', 'conscientious'],
    },
    {
      sense: '知道·认知的广度与时间',
      gloss: '知道的范围有多全、知道的时间有多早',
      hook: 'sci 再向外、向前看：什么都知道(omniscient)，提前知道(prescient)',
      words: ['omniscient', 'prescient'],
    },
  ],
  memoryHook:
    'scīre「知道」：sci 是「知道」的词根化身——知道对错(conscience)、知道自己醒着(conscious)、什么都知道(omniscient)、提前知道(prescient)。',
  analogies: [
    'sci(知道) 与 scind(劈开) 同形异义：conscience / conscious 的 sci 源自 scīre「知道」；scissors / scissure 的 sciss 源自 scindo「切」——同写 sci-，一个在心里，一个在刀刃上。',
    'sci 与 cog / gnosc 是跨语言的「知道」近亲但**不同根**：sci(拉丁 scīre) 对 cognizant / cognition(拉丁 cognoscere)——拼写相近可对照记忆，词源分家、拆解不可互换。',
  ],
};

// ─────────────────────── scind（劈开·切分，originForm scindo） ───────────────────────

const SCIND_WORDS: DraftWord[] = [
  {
    surface: 'rescind',
    pos: 'v',
    cefr: 'C1',
    gloss: '撤销，废除（法令、合同、决定等），使其失去效力（动词）',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '回·反' },
      { form: 'scind', lemma: 'scindo', type: 'root', lang: 'latin', coreImage: '劈开·切分' },
    ],
    morphemeGloss:
      're-(回、反) + scind(切分)：把已生效的东西一刀切回去 → 废除、撤销',
    mnemonic:
      're(回) + scind(切)：签约后反悔，把合同「一刀切回去」——rescind the contract 撤销合同',
    examples: [
      {
        en: "The ministry moved quickly to rescind the licensing rule after the court's ruling.",
        zh: '法院裁决后，该部迅速废除了那项许可规定。',
      },
    ],
    collocations: ['rescind the contract', 'rescind an order', 'rescind a law'],
    synonyms: ['revoke', 'annul'],
    antonyms: ['enact', 'uphold'],
    cognates: ['rescission', 'scissors', 'scissure'],
    irregularities: [
      '词干形态：rescind 用 scind 原形词干（re- + scindere 的现在时词干），本族其余词（scissors / rescission / scissile / scissure）均走分词词干 sciss——是同根两词干对照的动词入口。',
      '词根归属：rescind 字面「切回」，与同根 resurgent(再现) 无关——re- 在此是「向后、撤销」方向，不是「再次」。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'scissors',
    pos: 'n',
    cefr: 'B2',
    gloss: '剪刀',
    decomposition: [
      {
        form: 'sciss',
        lemma: 'scindo',
        type: 'root',
        lang: 'latin',
        coreImage: '劈开·切分',
        stemVariant: 'participle',
      },
      { form: 'ors', lemma: '-ors', type: 'suffix', lang: 'other', coreImage: '工具名词' },
    ],
    morphemeGloss:
      'sciss(切，scind 的分词词干) + -ors(工具名词)：两片刀刃相切的工具 → 剪刀',
    mnemonic:
      'scind → sciss(切)：理发店里「咔嚓」相切的两片刀就是 scissors，a pair of scissors 一把剪刀',
    examples: [
      {
        en: 'She used a pair of scissors to open the parcel without tearing the wrapping paper.',
        zh: '她用一把剪刀拆开包裹，没有撕坏包装纸。',
      },
    ],
    collocations: ['a pair of scissors', 'kitchen scissors', 'blunt scissors'],
    synonyms: ['shears', 'snips'],
    cognates: ['scissile', 'scissure', 'rescission'],
    irregularities: [
      'root-teaching-required：scissors 是 scind→sciss 词干变体唯一直接进入 B2 高频生活的词——不先讲它，学生无法理解 scissile / scissure / rescission 为什么写 sciss 而不是 scind。',
      '词干变体：scind(原形) → sciss(分词词干 scissus)，严格按 frozen RootDefinition.assimilationNotes「scind → sciss」回指 scindo；rescind 用原形、本词用变体，两形并存是同根对照素材。',
      '拼写与语法：本词形式上是复数（a pair of scissors），但词性按台账冻结为 n、义项为「剪刀」这一工具整体。',
    ],
    frequencyRank: 7800,
    difficulty: 1,
  },
  {
    surface: 'rescission',
    pos: 'n',
    cefr: 'C1',
    gloss: '撤销，废除（法令、合同、决定等）的行为或结果（名词）',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '回·反' },
      {
        form: 'sciss',
        lemma: 'scindo',
        type: 'root',
        lang: 'latin',
        coreImage: '劈开·切分',
        stemVariant: 'participle',
      },
      { form: 'ion', lemma: '-io', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      're-(回) + sciss(切，分词词干) + -ion(行为名词)：把契约切回去的这个行为 → 撤销、废除',
    mnemonic:
      'rescind 的名词版：撤销(rescind)这件事本身 = rescission，像把出鞘的刀收回鞘里',
    examples: [
      {
        en: 'The rescission clause allowed either side to withdraw from the deal within thirty days.',
        zh: '撤销条款允许任何一方在三十天内退出交易。',
      },
    ],
    collocations: ['a rescission clause', 'the rescission of', 'file for rescission'],
    synonyms: ['revocation', 'annulment'],
    cognates: ['rescind', 'scissile', 'scissors'],
    irregularities: [
      '词干形态：rescission 的 -sciss- 是 rescind(-scind-) 的分词词干变体（scind → sciss，见 RootDefinition.assimilationNotes），动词与名词因此拼写不同——rescind(动) 对 rescission(名) 是一组词干对照。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'scissile',
    pos: 'adj',
    cefr: 'C2',
    gloss: '可劈开的，可剪切的',
    decomposition: [
      {
        form: 'sciss',
        lemma: 'scindo',
        type: 'root',
        lang: 'latin',
        coreImage: '劈开·切分',
        stemVariant: 'participle',
      },
      { form: 'ile', lemma: '-ilis', type: 'suffix', lang: 'latin', coreImage: '可…的' },
    ],
    morphemeGloss:
      'sciss(切) + -ile(可…的)：能够被切开的 → 可劈开的、可剪切的',
    mnemonic:
      'sciss(切) + ile(可…的)：像云母那样能剥成薄片——可劈开的；与 malleable(可锻的) 对仗记',
    examples: [
      {
        en: 'Geologists classify mica as a scissile mineral because it splits into thin sheets.',
        zh: '地质学家把云母归类为可劈开的矿物，因为它能裂成薄片。',
      },
    ],
    collocations: ['a scissile mineral', 'scissile texture', 'readily scissile'],
    synonyms: ['cleavable', 'splittable'],
    cognates: ['scissure', 'scissors', 'rescission'],
    irregularities: [
      '词干形态：scissile 走分词词干 sciss（scind → sciss），-ile(可…的) 直接接在词干后，与 tractile / fragile 的 -ile 构词同型。',
      '术语义：本词 C2 主要用于地质 / 材料学描述「可劈裂」，勿与 fragile(易碎的) 混——可劈开指沿纹理整齐分离，不等于易碎。',
    ],
    frequencyRank: 16000,
    difficulty: 3,
  },
  {
    surface: 'scissure',
    pos: 'n',
    cefr: 'C2',
    gloss: '裂缝，裂口（解剖 / 地质）',
    decomposition: [
      {
        form: 'sciss',
        lemma: 'scindo',
        type: 'root',
        lang: 'latin',
        coreImage: '劈开·切分',
        stemVariant: 'participle',
      },
      { form: 'ure', lemma: '-ura', type: 'suffix', lang: 'latin', coreImage: '结果·状态名词' },
    ],
    morphemeGloss:
      'sciss(切) + -ure(结果名词)：被切开之后留下的口子 → 裂缝、裂口',
    mnemonic:
      'sciss(切) + ure(口子)：手术刀留下的一道狭长裂口——scissure；与 fissure(裂缝) 近义并记',
    examples: [
      {
        en: 'The surgeon examined the scissure in the tissue before choosing the sutures.',
        zh: '外科医生在挑选缝线前先检查了组织上的裂口。',
      },
    ],
    collocations: ['a narrow scissure', 'scissure in the skin', 'a natural scissure'],
    synonyms: ['fissure', 'slit'],
    cognates: ['scissile', 'scissors', 'rescission'],
    irregularities: [
      '词干形态：scissure 走分词词干 sciss（scind → sciss），-ure 表「切开后的结果」，与 fissure(fiss- 裂开) 同为「裂口」近义但词根不同——本词属 scind 根，fissure 不属。',
    ],
    frequencyRank: 16000,
    difficulty: 3,
  },
];

const SCIND_CLOZE: DraftCloze[] = [
  {
    wordId: 'rescind',
    sentence:
      "After the data breach, regulators moved to ______ the firm's operating licence before the next audit.",
  },
  {
    wordId: 'scissors',
    sentence:
      'The craft teacher checked that every pair of ______ had rounded tips before letting the children start cutting.',
  },
  {
    wordId: 'rescission',
    sentence:
      'The buyers exercised the ______ clause after discovering that the seller had hidden the subsidence report.',
  },
  {
    wordId: 'scissile',
    sentence:
      'Mica is prized by geologists as a ______ mineral because thin sheets peel cleanly from the crystal.',
  },
  {
    wordId: 'scissure',
    sentence:
      'The surgeon paused to inspect the narrow ______ along the artery before choosing the smallest clamp.',
  },
];

const SCIND_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'rescind',
    translation: '数据泄露事件后，监管机构着手在下一次审计前吊销该公司的营业执照。',
    explanation:
      '空在 moved to 之后作动词原形；operating licence(营业执照) 与 the data breach(数据泄露) 点明语境是监管收回已发放的许可。re-(回去) + scind(切)：把已经生效的东西切回去，即废除、撤销，正是 rescind 的典型搭配。revoke 同义但本题考 scind 词根；suspend(暂停) 与 reissue(重新发放) 都未表达「彻底收回」的方向；revise(修改) 只改内容不撤销效力，故选 rescind。',
  },
  {
    wordId: 'scissors',
    translation: '手工课老师在让孩子们开始剪裁前，检查了每一把剪刀的刀尖是否为圆头。',
    explanation:
      '空在 every pair of 之后作中心名词，需要复数名词；rounded tips(圆头) 与 letting the children start cutting 指明是儿童手工剪。sciss(切，scind 的分词词干) + -ors(工具名词)：两片刀刃相切的工具，即剪刀。shears 指大剪枝剪、不与 pair of 儿童手工搭配；blade(刀片) 是单片而非成对工具；knife(刀) 只有一刃、不能「相切」，词根抓手也不符，故选 scissors。',
  },
  {
    wordId: 'rescission',
    translation: '买家在发现卖方隐瞒了地面沉降报告后，行使了撤销条款。',
    explanation:
      '空在 the 与 clause 之间作中心名词，需要名词；exercised(行使) 搭配法律条款，而 discovered that the seller had hidden the subsidence report(发现卖方隐瞒沉降报告) 说明行使的是退出交易的条款。re- + sciss(切) + -ion(行为名词)：把合同切回去的行为，即撤销。rescind 是动词、词性不符；resolution(决议) 与隐瞒报告的语境无关；retention(保留) 方向相反，故选 rescission。',
  },
  {
    wordId: 'scissile',
    translation: '云母被地质学家视为可劈开的矿物，因为薄片能从晶体上干净剥落。',
    explanation:
      '空在 as a 与 mineral 之间作定语，需要形容词；because 从句「薄片能从晶体上干净剥落」描述的是可被切开 / 劈分的性质。sciss(切) + -ile(可…的)：能够被切开的，即 scissile。malleable(可锻的) 指可锤打成型而不劈分；soluble(可溶的) 指可溶解；fragile(易碎的) 是被动易碎、不含「沿纹理整齐分离」义，故选 scissile。',
  },
  {
    wordId: 'scissure',
    translation: '外科医生暂停下来检查动脉上那道狭长的裂口，然后才挑选最小号的手术钳。',
    explanation:
      '空在 the 与 along the artery 之间作中心名词，需要名词；surgeon(外科医生)、inspect(检查) 与 smallest clamp(最小号手术钳) 点明术中所见的是一道狭长的口子。sciss(切) + -ure(结果名词)：被切开之后留下的口子，即 scissure。incision(切口) 通常指人为切开的动作 / 较长的口子，wound(伤口) 过泛、不强调狭长裂缝义；fissure 同义但本题考 sciss 词根，故选 scissure。',
  },
];

const SCIND_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '切回·撤销',
      gloss: '把已生效的东西切回去：废除、撤销',
      hook: 're(回) + scind(切)：合同与法令都可以被「切回去」——rescind(动) / rescission(名)',
      words: ['rescind', 'rescission'],
    },
    {
      sense: '切的工具与结果',
      gloss: '用来切的工具、可切的性质、切开留下的口子',
      hook: 'sciss(分词词干) 直接当意象：相切的两片刀(scissors)、可劈开的(scissile)、劈出的裂口(scissure)',
      words: ['scissors', 'scissile', 'scissure'],
    },
  ],
  memoryHook:
    'scindo「劈开」：scind / sciss 是同一把刀的两个词干——切回去(rescind)、两片相切(scissors)、可切开(scissile)、切出的裂口(scissure)。',
  analogies: [
    'scind(劈开) 与 sci(知道) 同形异义：rescind / rescission 的 scind·sciss 源自 scindo「切」；conscience / conscious 的 sci 源自 scīre「知道」——同写 sci-，一个在刀上，一个在心里。',
    'scind → sciss 是分词词干变体，与 cap → capt/cept、fac → fact/fect 同类：rescind 用原形 scind，scissors / rescission / scissile / scissure 用变体 sciss——同根两形并存。',
  ],
};

// ───────────────────── ment（心智，originForm mens, mentis） ─────────────────────

const MENT_WORDS: DraftWord[] = [
  {
    surface: 'mental',
    pos: 'adj',
    cefr: 'B2',
    gloss: '心理的，精神的（与身体相对）',
    decomposition: [
      { form: 'ment', lemma: 'mens', type: 'root', lang: 'latin', coreImage: '心智' },
      { form: 'al', lemma: '-alis', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss: 'ment(心智，mens) + -al(…的)：属于心智的 → 心理的、精神的',
    mnemonic:
      'ment(心智) + al：体检表 physical(身体) 对面那一栏，就是 mental(心理)',
    examples: [
      {
        en: 'The charity funds counselling for people facing mental health difficulties.',
        zh: '这家慈善机构为面临心理健康困扰的人提供咨询资助。',
      },
    ],
    collocations: ['mental health', 'a mental note', 'mental strain'],
    synonyms: ['psychological', 'cognitive'],
    antonyms: ['physical'],
    cognates: ['mentality', 'dementia', 'dement'],
    irregularities: [
      'root-teaching-required：mental 是 ment「心智」根的入口词，且与 ment-measure「测量」族同写 ment——必须在此处与 dimension / immense 划清界限（脑内 vs 尺上），否则两根会串味。',
      '同形异义：本词 -ment- 源自 mens, mentis「心智」；同组 measurement 的 -ment 是 -mentum 结果名词后缀——两处形似、根不同，是本组对照记忆的主线。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'mentality',
    pos: 'n',
    cefr: 'C1',
    gloss: '心态，思维方式，心性',
    decomposition: [
      { form: 'ment', lemma: 'mens', type: 'root', lang: 'latin', coreImage: '心智' },
      { form: 'al', lemma: '-alis', type: 'suffix', lang: 'latin', coreImage: '…的' },
      { form: 'ity', lemma: '-itas', type: 'suffix', lang: 'latin', coreImage: '性质·状态名词' },
    ],
    morphemeGloss:
      'ment(心智) + -ality(性质名词)：一个人心智运作的方式 → 心态、思维方式',
    mnemonic:
      'ment(心智) + ality(状态)：穷富不在钱包在 mentality——「我买不起」vs「我怎样才买得起」',
    examples: [
      {
        en: 'The founders credit their survival to a mentality that treats every setback as data.',
        zh: '创始人把公司的幸存归功于一种把每次挫折都当作数据的心态。',
      },
    ],
    collocations: ['a growth mentality', 'survival mentality', 'victim mentality'],
    synonyms: ['mindset', 'outlook'],
    cognates: ['mental', 'dementia', 'dement'],
    irregularities: [
      '构词说明：mentality = mental + -ity，-ity 把形容词转为「性质 / 状态」名词——ment(心智) 仍是唯一词根，-al 与 -ity 均为后缀。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'dementia',
    pos: 'n',
    cefr: 'C1',
    gloss: '痴呆症，认知衰退',
    decomposition: [
      { form: 'de', lemma: 'de-', type: 'prefix', lang: 'latin', coreImage: '脱离·丧失' },
      { form: 'ment', lemma: 'mens', type: 'root', lang: 'latin', coreImage: '心智' },
      { form: 'ia', lemma: '-ia', type: 'suffix', lang: 'latin', coreImage: '病症名词' },
    ],
    morphemeGloss:
      'de-(丧失) + ment(心智) + -ia(病症名词)：心智逐渐丧失的病症 → 痴呆症',
    mnemonic:
      'de(丧失) + ment(心智) + ia(病)：心智「离家出走」的病——dementia；Alzheimer\'s 是其常见病因之一',
    examples: [
      {
        en: 'Early signs of dementia can include losing track of familiar routes.',
        zh: '痴呆症的早期征兆可能包括记不起熟悉的路线。',
      },
    ],
    collocations: ['senile dementia', 'early-onset dementia', 'dementia care'],
    synonyms: ['cognitive decline', 'senility'],
    cognates: ['dement', 'mental', 'mentality'],
    irregularities: [
      '医学口径：dementia(痴呆症) 是症状描述性的综合征名，Alzheimer\'s disease(阿尔茨海默病) 是具体病因——教学用 de-(丧失) + ment(心智) 统摄「心智逐渐丧失」这一义项。',
    ],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'memento',
    pos: 'n',
    cefr: 'B2',
    gloss: '纪念品，提示物',
    decomposition: [
      { form: 'ment', lemma: 'mens', type: 'root', lang: 'latin', coreImage: '心智·记忆' },
      { form: 'o', lemma: '-o', type: 'suffix', lang: 'other', coreImage: '拉丁名词化石' },
    ],
    morphemeGloss:
      'ment(心智·记住我) + -o(名词化石)：拉丁祈使句「记住我」凝固下来的名词 → 纪念品',
    mnemonic:
      'ment(记住我)：旅行回家带一枚 memento，让它替你记住那座城、那段日子',
    examples: [
      {
        en: 'She keeps a postcard from Lisbon as a memento of her first solo trip.',
        zh: '她把一张里斯本的明信片留作首次独自旅行的纪念品。',
      },
    ],
    collocations: ['a memento of', 'a memento mori', 'keep it as a memento'],
    synonyms: ['keepsake', 'souvenir'],
    cognates: ['mental', 'mentality', 'dementia'],
    irregularities: [
      'root-teaching-required：memento 把 ment「心智 · 记住我」落到一件可触摸的物品上，是本根唯一的生活化锚点——由它引出 mentality / dementia 的抽象义，学生才不会把 ment 只记成病症。',
      '词源化石：memento 源自 meminīsse「记住」的祈使形式 mementō「记住我」，词尾 -o 是拉丁第一人称祈使语气的化石；其 -ment- 与 mens 同出「想 / 心智」意象，但非 mens 直接派生——教学按「记住我」场景锚定，待证据层核验。',
    ],
    frequencyRank: 12000,
    difficulty: 1,
  },
  {
    surface: 'dement',
    pos: 'v',
    cefr: 'C2',
    gloss: '使发疯，使精神错乱',
    decomposition: [
      { form: 'de', lemma: 'de-', type: 'prefix', lang: 'latin', coreImage: '脱离·丧失' },
      { form: 'ment', lemma: 'mens', type: 'root', lang: 'latin', coreImage: '心智' },
    ],
    morphemeGloss:
      'de-(脱离、丧失) + ment(心智)：使某人丧失心智 → 使发疯、使精神错乱',
    mnemonic:
      'de(拿走) + ment(心智)：把心智拿走 = 把人逼疯；demented 是它的形容词 / 分词形式',
    examples: [
      {
        en: 'Waiting for news of her missing son seemed to dement the poor woman.',
        zh: '等待失踪儿子的消息似乎把这位可怜的妇人逼疯了。',
      },
    ],
    collocations: ['grief can dement', 'worry that might dement', 'threaten to dement'],
    synonyms: ['madden', 'derange'],
    cognates: ['dementia', 'mental', 'mentality'],
    irregularities: [
      '罕用书面动词：dement 现代英语极少单独作谓语，日常更说 drive sb demented / out of one\'s mind；本词条按台账冻结的 v 词性考查，搭配为文学化构造，待证据层核验。',
      '词根家族：dement(使失心智) 是 dementia(失心智的病症) 的动词侧，de-(丧失) + ment(心智) 同构——动词「使人失智」对名词「失智病症」。',
    ],
    frequencyRank: 16000,
    difficulty: 3,
  },
];

const MENT_CLOZE: DraftCloze[] = [
  {
    wordId: 'mental',
    sentence:
      'Clinicians now treat prolonged ______ strain with the same seriousness they once reserved for physical injuries.',
  },
  {
    wordId: 'mentality',
    sentence:
      "The coach worked all season to replace the squad's defeatist ______ with a belief that every match was winnable.",
  },
  {
    wordId: 'dementia',
    sentence:
      'After her diagnosis of early-onset ______, her daughter gave up work to care for her at home.',
  },
  {
    wordId: 'memento',
    sentence:
      'She left him nothing but a leather wallet as a ______ of their years travelling together.',
  },
  {
    wordId: 'dement',
    sentence:
      'Four long nights of unanswered calls from the hospital threatened to ______ the entire waiting family.',
  },
];

const MENT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'mental',
    translation: '临床医生如今对待长期心理压力的重视程度，堪比过去对待身体损伤的重视。',
    explanation:
      '空在 strain 之前作定语，需要形容词；与 physical injuries(身体损伤) 形成并列对比，点明与身体层面相对的是心理 / 精神层面。ment(心智，mens) + -al(…的)：属于心智的，即 mental。psychological 同义但本题考 ment 词根；emotional(情绪的) 范围窄于 strain(压力) 这一整体状态，spiritual(精神信仰的) 指宗教灵性、不指精神健康，故选 mental。',
  },
  {
    wordId: 'mentality',
    translation: '教练整个赛季都在努力用一种「每场比赛都能赢」的信念，取代球队失败主义的心态。',
    explanation:
      '空在 the squad\'s defeatist(失败主义的) 之后、with 之前作中心名词，需要名词；replace A with B 结构里，B 是「每场都能赢」的信念，那么 A 就是与之对立的长期心态。ment(心智) + -ality(性质名词)：心智运作的方式，即心态、思维方式。attitude(态度) 针对具体对象、不指整体倾向；personality(性格) 不强调可被教练改变；thought(想法) 是单次念头，故选 mentality。',
  },
  {
    wordId: 'dementia',
    translation: '被诊断为早发性痴呆症后，她的女儿辞去工作，在家照顾她。',
    explanation:
      '空在 early-onset(早发性的) 之后作中心名词，需要名词；diagnosis of(被诊断为…) 点明医学病症，而 gave up work to care for her(辞去工作在家照护) 说明病程长、需长期照料。de-(丧失) + ment(心智) + -ia(病症名词)：心智逐渐丧失的病症，即 dementia。Alzheimer\'s(阿尔茨海默病) 是具体病因、与 early-onset 连用过窄；amnesia(遗忘) 只涉及记忆片段、不涵盖整体认知衰退，故选 dementia。',
  },
  {
    wordId: 'memento',
    translation: '她留给他的不过是一个皮夹，作为他们一起旅行岁月的纪念品。',
    explanation:
      '空在 a 与 of their years travelling 之间作中心名词，需要名词；nothing but a leather wallet(不过是一个皮夹) 加 of their years travelling(他们一起旅行的岁月) 说明这是一件用于纪念共同经历的物品。ment(心智 · 记住我，源自拉丁祈使语气) + -o：让人记住某人某事的名词，即 memento。reminder(提醒物) 偏功能、不一定承载情感；gift(礼物) 无纪念指向；postcard 词义过窄，故选 memento。',
  },
  {
    wordId: 'dement',
    translation: '医院连续四个漫漫长夜没有回电，几乎要把等候的全家逼疯。',
    explanation:
      '空在 threatened to 之后作动词原形，后接 the entire waiting family 作宾语；four long nights of unanswered calls(连续四夜没有回电) 是足以使人崩溃的压力源，缺的是「使…精神错乱」这个动词。de-(丧失) + ment(心智)：使某人丧失心智，即 dement。comfort(安慰)、calm(使平静) 方向相反；exhaust(使疲惫) 只及体力、不及心智；其形容词 / 分词形式 demented 词性不符，故选 dement。',
  },
];

const MENT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '心智·精神',
      gloss: '属于头脑与心智的层面',
      hook: 'ment 是脑内空间：体检表上 physical 的对面(mental)，长期占据这个空间的运行方式(mentality)',
      words: ['mental', 'mentality'],
    },
    {
      sense: '失心智·病症',
      gloss: 'de-(丧失) + ment(心智)：心智被拿走',
      hook: '把 ment 抽走 = 病(dementia)或把人逼疯(dement)，de- 是那把抽走的手',
      words: ['dementia', 'dement'],
    },
    {
      sense: '记住我',
      gloss: '「记住我」的祈使语气凝成的纪念物',
      hook: 'ment 向外发出一句 mementō：旅行回家带一件 memento，让它替你记住那段日子',
      words: ['memento'],
    },
  ],
  memoryHook:
    'mens, mentis「心智」：一切 mental 相关词都围绕这块「脑内空间」——它的状态、它的丧失、它发出的一句「记住我」。',
  analogies: [
    'ment(心智) 与 ment-measure(测量) 同形异义：mental / dementia 的 -ment- 源自 mens「心智」；dimension / immense 的 -mens- 源自 metīri「测量」——同写 ment / mens，一个在脑内，一个在尺上。',
    'dement(使失心智) 与 dementia(失智病症) 同构：de-(丧失) + ment(心智)，动词「使人失智」与病症名「失智症」共享同一抓手。',
  ],
};

// ─────────────────── ment-measure（测量，originForm metīri, mēnsus） ───────────────────

const MEASURE_WORDS: DraftWord[] = [
  {
    surface: 'measurement',
    pos: 'n',
    cefr: 'B2',
    gloss: '测量；测量值，尺寸',
    decomposition: [
      { form: 'measur', lemma: 'metiri', type: 'root', lang: 'latin', coreImage: '测量' },
      { form: 'ment', lemma: '-mentum', type: 'suffix', lang: 'latin', coreImage: '结果·动作名词' },
    ],
    morphemeGloss:
      'measur(测量，metīri 的英语反射) + -ment(结果名词)：测量这件事或测得的数值 → 测量、测量值',
    mnemonic:
      'measur(量) + ment(结果)：量出来的数值就是 a measurement；-ment 在此是后缀，不是 ment「心智」',
    examples: [
      {
        en: 'The surveyor recorded each measurement twice to rule out a tape error.',
        zh: '测量员把每次测量都记录两遍，以排除皮尺误差。',
      },
    ],
    collocations: ['accurate measurement', 'chest measurement', 'unit of measurement'],
    synonyms: ['measuring', 'readout'],
    cognates: ['dimension', 'immense', 'commensurate'],
    irregularities: [
      'root-teaching-required：measurement 是 ment-measure 根唯一日常高频词——必须先讲清 measure 来自 metīri「测量」、-ment 只是 -mentum 结果名词后缀，再进入 dimension / immense，否则学生会把 -ment 当成 ment「心智」根，与同组 mental 串味。',
      '后缀防串味：-ment 形式上与 ment「心智」根同写，但本词 decomposition 中它是 type:\'suffix\'、lemma 为 -mentum，词根词素只有 measur 一个；链接元音 e(measur-e-ment) 在拆解 chips 中省略，待证据层核验。',
    ],
    frequencyRank: 6000,
    difficulty: 1,
  },
  {
    surface: 'dimension',
    pos: 'n',
    cefr: 'B2',
    gloss: '维度，尺寸；层面，方面',
    decomposition: [
      { form: 'di', lemma: 'dis-', type: 'prefix', lang: 'latin', coreImage: '分出·量出' },
      { form: 'mens', lemma: 'metiri', type: 'root', lang: 'latin', coreImage: '测量' },
      { form: 'ion', lemma: '-io', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'di-(量出、分出) + mens(测量) + -ion(名词)：把大小量出来 → 维度、尺寸、层面',
    mnemonic:
      'mens(量)：快递单上长 × 宽 × 高三个 dimension；物理学里 time 是第四 dimension',
    examples: [
      {
        en: 'Climate change adds a new dimension to the risk analysis for coastal insurers.',
        zh: '气候变化给沿海保险公司的风险分析增加了一个新的维度。',
      },
    ],
    collocations: ['a new dimension', 'the third dimension', 'a social dimension'],
    synonyms: ['aspect', 'extent'],
    cognates: ['measurement', 'immense', 'commensurate'],
    irregularities: [
      'root-teaching-required：dimension 把「测量」直译成「量出来的维度」，是 mens 词根最可想象的锚点，且可当场与同形异义的 mental(脑内) 分家——是 ment-measure 根的首选入口词。',
      '语义分层：dimension 的「尺寸」(长宽高) 与「层面」(a new dimension) 同源——「量出来的每一个方向」既是尺寸也是看问题的角度。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'immense',
    pos: 'adj',
    cefr: 'B2',
    gloss: '巨大的，极大的',
    decomposition: [
      { form: 'im', lemma: 'in-', type: 'prefix', lang: 'latin', coreImage: '否定' },
      { form: 'mens', lemma: 'metiri', type: 'root', lang: 'latin', coreImage: '测量' },
    ],
    morphemeGloss:
      'im-(否定) + mens(测量)：大到无法测量 → 巨大的、极大的',
    mnemonic:
      'im(不) + mens(量)：大到尺子量不到、连边界都看不见——immense 的「大」是量不出来的',
    examples: [
      {
        en: 'Restoring the cathedral roof required an immense amount of scaffolding.',
        zh: '修复大教堂屋顶需要数量庞大的脚手架。',
      },
    ],
    collocations: ['immense pressure', 'an immense amount of', 'immense popularity'],
    synonyms: ['enormous', 'vast'],
    antonyms: ['tiny', 'negligible'],
    cognates: ['dimension', 'measurement', 'commensurate'],
    irregularities: [
      'root-teaching-required：immense 用 im-(否定) + mens(测量) 呈现「大到量不出来」，是本根最容易迁移到新词的意象锚点——否定前缀直接放大词根义，B2 高频词保留在教学入口。',
      '同化形态：im- 是 in- 在 labial 音 m 前的同化形（in- + m → im-），与 immense 的词干首字母 m 相叠，与 immense 的否定义一致。',
    ],
    frequencyRank: 5500,
    difficulty: 1,
  },
  {
    surface: 'commensurate',
    pos: 'adj',
    cefr: 'C1',
    gloss: '相称的，成比例的',
    decomposition: [
      { form: 'com', lemma: 'com-', type: 'prefix', lang: 'latin', coreImage: '共同·彼此' },
      { form: 'mens', lemma: 'metiri', type: 'root', lang: 'latin', coreImage: '测量' },
      {
        form: 'urate',
        lemma: '-ūrātus',
        type: 'suffix',
        lang: 'latin',
        coreImage: '被量出的（分词形容词）',
      },
    ],
    morphemeGloss:
      'com-(共同、彼此) + mens(测量) + -urate(被量出的)：用同一把尺量出来的 → 相称的、成比例的',
    mnemonic:
      'com(共同) + mens(量)：按同一把尺量，薪资与资历才 commensurate；不同尺怎么比都不相称',
    examples: [
      {
        en: 'The board tied the bonus to results commensurate with the risks the team took.',
        zh: '董事会把奖金与团队冒险取得的业绩挂钩，使其与风险相称。',
      },
    ],
    collocations: [
      'commensurate with',
      'salary commensurate with experience',
      'commensurate rewards',
    ],
    synonyms: ['proportionate', 'corresponding'],
    antonyms: ['disproportionate'],
    cognates: ['mensuration', 'dimension', 'immense'],
    irregularities: [
      '拼写提示：英语把拉丁 mēnsūrātus 的 -ūr- 折叠进词干呈现为 com|mens|urate（教学按 com + mens + urate 拆，词根义「测量」不变）；链接 -ur- 与词根 -mens- 同属 mēnsūra「测量」家族，待证据层核验。',
    ],
    frequencyRank: 13000,
    difficulty: 2,
  },
  {
    surface: 'mensuration',
    pos: 'n',
    cefr: 'C1',
    gloss: '测量，丈量；测量法（数学分支）',
    decomposition: [
      { form: 'mensur', lemma: 'metiri', type: 'root', lang: 'latin', coreImage: '测量' },
      { form: 'ation', lemma: '-atio', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'mensur(测量，metīri 的词干) + -ation(行为·结果名词)：测量这件事的过程或学科 → 测量、丈量（术）',
    mnemonic:
      'mensur(量) + ation(过程)：把「量」变成一门学问——测绘员学的 mensuration 就是「丈量术」',
    examples: [
      {
        en: "The surveyor's mensuration of the valley floor took three days of triangulation work.",
        zh: '测量员对谷底的丈量花了三天的三角测量工作。',
      },
    ],
    collocations: [
      'principles of mensuration',
      'mensuration of irregular solids',
      'mensuration and surveying',
    ],
    synonyms: ['measurement', 'measuring'],
    cognates: ['measurement', 'commensurate', 'dimension'],
    frequencyRank: 30000,
    difficulty: 3,
  },
];

const MEASURE_CLOZE: DraftCloze[] = [
  {
    wordId: 'measurement',
    sentence:
      'The surveyor took each ______ twice because a wet tape can stretch by several centimetres.',
  },
  {
    wordId: 'dimension',
    sentence:
      'Adding the customer-support team gave the project an ethical ______ that the engineers had not considered.',
  },
  {
    wordId: 'immense',
    sentence:
      'The restoration of the opera house required an ______ amount of patience from the volunteer crews.',
  },
  {
    wordId: 'commensurate',
    sentence:
      'The charity offers a salary ______ with the seniority of the role, not with the size of its office.',
  },
  {
    wordId: 'mensuration',
    sentence:
      '______ entered the school curriculum as a distinct branch of mathematics in the late nineteenth century.',
  },
];

const MEASURE_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'measurement',
    translation: '测量员把每一次测量都做了两遍，因为潮湿的皮尺可能伸长几厘米。',
    explanation:
      '空在 each 之后作名词，且与 took 搭配为 take a measurement(做一次测量)；because 从句「湿皮尺会伸长几厘米」说明取两次数据是为了核对同一数值——缺的是「测量值」这一名词。measur(测量，metīri 的英语反射) + -ment(结果名词)：测得的数值即 measurement。注意 -ment 在此是 -mentum 后缀而非 ment「心智」根——若当词根会与 mental 串味；measure(动词) 词性不符，故选 measurement。',
  },
  {
    wordId: 'dimension',
    translation: '引入客户支持团队，给这个项目带来了一个工程师们未曾考虑的伦理维度。',
    explanation:
      '空在 gave the project 与 that 从句之间作直接宾语，需要名词；「工程师们未曾考虑的」某个方面被客户支持团队带了进来——是一个新的看问题的方向。di-(量出、分出) + mens(测量) + -ion(名词)：量出来的每一个方向，即 dimension，引申为「层面、方面」。scope(范围) 只言大小不言方向；factor(因素) 不强调「新层面」的展开；aspect 虽同义但本题考 mens 词根，故选 dimension。',
  },
  {
    wordId: 'immense',
    translation: '歌剧院的修复工程需要志愿者团队付出极大的耐心。',
    explanation:
      '空在 an 与 amount of 之间作定语，需要形容词；the restoration of the opera house(歌剧院修复) 与 volunteer crews(志愿者团队) 暗示工程周期长、工作量极大，缺的是「巨大的」这一程度。im-(否定) + mens(测量)：大到无法测量，即 immense。enormous 同义但本题考 im + mens；limitless(无限的) 与 amount of 搭配过强、不符合「工程所需」的实际量；large 无构词线索，故选 immense。',
  },
  {
    wordId: 'commensurate',
    translation: '慈善机构提供的薪资与该职位的资历相称，而不是与办公室的大小相称。',
    explanation:
      '空在 a salary 之后、with 之前，构成 salary commensurate with X(与 X 相称的薪资)；「按资历而非办公室大小」点明薪资要与某一标准成比例。com-(共同、彼此) + mens(测量) + -urate(被量出的)：用同一把尺量出来的，即 commensurate。equal(相等的) 要求完全一致而非成比例；adequate(充足的) 只强调够用、不涉比较；proportional 同义但本题考 com + mens，故选 commensurate。',
  },
  {
    wordId: 'mensuration',
    translation: '测量学在十九世纪末作为一个独立的数学分支进入了学校课程。',
    explanation:
      '空处在句首并作主语，需要名词；entered the school curriculum as a distinct branch of mathematics(作为一门独立的数学分支进入学校课程) 点明缺的是一个学科 / 学问名称，而非单次量得的数值。mensur(测量，metīri 的词干) + -ation(行为·结果名词)：把「测量」这行为名词化为一门学问，即 mensuration（测量学、丈量术）。measurement 虽同义但指一次量得的数值或量本身，不指分支学科；calculation(计算) 无「量几何量」的限定，方向过宽；geometry(几何) 不含测量这一核心动作，故选 mensuration。',
  },
];

const MEASURE_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '量出·刻度',
      gloss: 'metīri「测量」：把大小、方向量出来',
      hook: '量出来的数值(measurement)、量出来的每一个方向(dimension)——尺子能落脚的地方',
      words: ['measurement', 'dimension'],
    },
    {
      sense: '量不到·极大',
      gloss: 'im-(否定) + mens(测量)：大到没有刻度可落',
      hook: '刻度追不上对象——量不出来(immense)本身就是「巨大」的抓手',
      words: ['immense'],
    },
    {
      sense: '丈量的过程·相称',
      gloss: 'mensur(测量) 指测量这门学问与过程，com-(共同) + mens 指按同一把尺衡量',
      hook: '把「量」当学问讲是 mensuration（丈量术），按同一把尺量则是 commensurate（相称的）',
      words: ['mensuration', 'commensurate'],
    },
  ],
  memoryHook:
    'metīri「测量」：mental 是脑内空间，ment-measure 是尺子上的刻度——同一个 ment 拼写，两把完全不同的尺。',
  analogies: [
    'ment(心智) 与 ment-measure(测量) 同形异义：mental / dementia 的 -ment- 源自 mens「心智」；dimension / immense 的 -mens- 源自 metīri「测量」——脑内 vs 尺上，台账层已分家，cognates 与拆解均不可互串。',
    'immense(量不到) 与 commensurate(共同量) 是同一把尺的两端：im- 否定出「极大」，com- 共同得出「相称」——同一根 mens，前缀一反一合，义项正好相反。',
  ],
};

// ───────────────────────── vid（看见，originForm vidēre） ─────────────────────────

const VID_WORDS: DraftWord[] = [
  {
    surface: 'evident',
    pos: 'adj',
    cefr: 'B2',
    gloss: '明显的，清楚的',
    decomposition: [
      { form: 'e', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外' },
      { form: 'vid', lemma: 'videre', type: 'root', lang: 'latin', coreImage: '看见' },
      { form: 'ent', lemma: '-ens', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss:
      'e-(=ex- 向外) + vid(看见) + -ent(形容词)：摆出来能被看见的 → 明显的、清楚的',
    mnemonic:
      'e(摆出) + vid(看)：证据摆出来给你看，一眼就看得出——evident；evidence 是它的名词兄弟',
    examples: [
      {
        en: 'It was evident from the empty seats that the campaign had lost momentum.',
        zh: '从空荡的座位可以看出，这场竞选活动已经失去了势头。',
      },
    ],
    collocations: ['it is evident that', 'evident in', 'equally evident'],
    synonyms: ['obvious', 'apparent'],
    antonyms: ['obscure', 'unclear'],
    cognates: ['providence', 'invidious', 'prospect'],
    irregularities: [
      'root-teaching-required：evident 是 vid「看见」族最高频的入口词——e-(向外) + vid(看见) 的「摆出来被看见」义可直接迁移到 providence / invidious，且与已落盘 spect「看」族(prospect / suspect) 构成跨根对照。',
      '同根名词：evidence(证据) 正是「被摆出来供人看见的东西」——evident(明显的) 与 evidence(证据) 同出 e- + vid，B2 锚点由名词证据反推形容词更稳。',
    ],
    frequencyRank: 5500,
    difficulty: 1,
  },
  {
    surface: 'providence',
    pos: 'n',
    cefr: 'C1',
    gloss: '天意，天佑；远见',
    decomposition: [
      { form: 'pro', lemma: 'pro-', type: 'prefix', lang: 'latin', coreImage: '向前' },
      { form: 'vid', lemma: 'videre', type: 'root', lang: 'latin', coreImage: '看见' },
      { form: 'ence', lemma: '-entia', type: 'suffix', lang: 'latin', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'pro-(向前) + vid(看见) + -ence(名词)：提前看见并照看 → 远见；引申为上天的预先照看 → 天意、天佑',
    mnemonic:
      'pro(前) + vid(看)：上帝视角提前看见一切 = Providence(常大写指天意)；小写 providence 指人的远见',
    examples: [
      {
        en: 'They credited their narrow escape to providence, not to their own quick thinking.',
        zh: '他们把风暴中的死里逃生归于天意，尽管船员的技艺也起了作用。',
      },
    ],
    collocations: ['divine providence', 'Providence willing', 'a stroke of providence'],
    synonyms: ['fate', 'divine will'],
    cognates: ['improvident', 'evident', 'prospect'],
    irregularities: [
      '语义分叉：providence 既可指人的「远见、未雨绸缪」(不可数)，也可指宗教语境的「天意、天佑」(常大写)——两个义项同出 pro-(向前) + vid(看见)，「提前看见」是统摄点。',
    ],
    frequencyRank: 14000,
    difficulty: 2,
  },
  {
    surface: 'invidious',
    pos: 'adj',
    cefr: 'C1',
    gloss: '招人反感的，惹人怨的；不公平的',
    decomposition: [
      { form: 'in', lemma: 'in-', type: 'prefix', lang: 'latin', coreImage: '朝向·对着' },
      { form: 'vid', lemma: 'videre', type: 'root', lang: 'latin', coreImage: '看见' },
      { form: 'ious', lemma: '-iosus', type: 'suffix', lang: 'latin', coreImage: '充满…的' },
    ],
    morphemeGloss:
      'in-(朝向、斜着) + vid(看见) + -ious(形容词)：拿斜眼看人、心生嫉恨 → 招人嫌的、不公平的',
    mnemonic:
      'in(斜着) + vid(看)：斜着眼睛盯人看 = 招人反感——invidious comparison 惹人反感的比较',
    examples: [
      {
        en: 'Comparing the new intern to a senior scientist would be invidious and unfair.',
        zh: '拿新来的实习生与资深科学家相比，会引发令人反感的不公平对比。',
      },
    ],
    collocations: ['an invidious comparison', 'an invidious distinction', 'an invidious position'],
    synonyms: ['unenviable', 'hateful'],
    cognates: ['evident', 'providence', 'videlicet'],
    irregularities: [
      '前缀方向：in- 在 invidious 中是「朝向、对着」(拉丁 invidēre「盯着看、嫉妒」)，不是否定——同组 improvident 的 im- 才是否定，勿用一个 in- 规则套全族。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'improvident',
    pos: 'adj',
    cefr: 'C1',
    gloss: '无远见的，不事积蓄的',
    decomposition: [
      { form: 'im', lemma: 'in-', type: 'prefix', lang: 'latin', coreImage: '否定' },
      { form: 'pro', lemma: 'pro-', type: 'prefix', lang: 'latin', coreImage: '向前' },
      { form: 'vid', lemma: 'videre', type: 'root', lang: 'latin', coreImage: '看见' },
      { form: 'ent', lemma: '-ens', type: 'suffix', lang: 'latin', coreImage: '…的' },
    ],
    morphemeGloss:
      'im-(否定) + pro-(向前) + vid(看见) + -ent(形容词)：不朝前看 → 无远见的、不事积蓄的',
    mnemonic:
      'im(不) + pro(前) + vid(看)：只看今天不看明天的月光族——improvident spender',
    examples: [
      {
        en: 'An improvident borrower signs for the upgrade before checking the interest rate.',
        zh: '一个没有远见的借款人在查看利率之前就签下了升级协议。',
      },
    ],
    collocations: ['improvident spending', 'grow improvident', 'an improvident choice'],
    synonyms: ['short-sighted', 'wasteful'],
    antonyms: ['provident', 'prudent'],
    cognates: ['providence', 'evident', 'invidious'],
    irregularities: [
      '词根 assimilationNotes：vid 根登记「in- + vid → improv-(pro- 插入，不规则)」——improvident 正落在该规则上，im- + pro- + vid 三重构词且 pro 插入属不规则形态，须单独提示。',
      '同根正反：improvident(im- 否定 + provident 有远见的) 与 providence(远见 / 天意) 只差否定前缀——同一根 vid 的正反两面，可并排记。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'videlicet',
    pos: 'adv',
    cefr: 'C2',
    gloss: '即，也就是（书面语）',
    decomposition: [
      {
        form: 'vide',
        lemma: 'videre',
        type: 'root',
        lang: 'latin',
        coreImage: '看见',
        stemVariant: 'present',
      },
      {
        form: 'licet',
        lemma: '-licet',
        type: 'suffix',
        lang: 'latin',
        coreImage: '可以（凝固短语残迹）',
      },
    ],
    morphemeGloss:
      'vide(可以看见) + licet(可以)：拉丁语 vidēlicet「可以看出」整体凝固 → 即，也就是（书面语）',
    mnemonic:
      'vide(看) + licet(许可)：「可以看出」→ 论文里点名举例的过渡词，等于 namely / viz.',
    examples: [
      {
        en: 'The board relies on three metrics, videlicet churn, margin, and cash runway.',
        zh: '董事会依赖三项指标，即用户流失率、利润率和现金续航力。',
      },
    ],
    collocations: [
      'videlicet a full-scale audit',
      'two goals, videlicet reach and retention',
      'so named, videlicet Growth OS',
    ],
    synonyms: ['namely', 'i.e.'],
    cognates: ['evident', 'invidious', 'providence'],
    irregularities: [
      '凝固短语化石：videlicet 是拉丁语 vidēlicet「it is permitted to see」的凝固形——vide(看见) + licet(可以)，字面「可以看出」，语义已语法化为「即、也就是」；licet 在 decomposition 中按 suffix 形态记录，是短语残迹而非普通派生后缀。',
      '语域提示：本词仅见于法律、学术等正式书面文体，日常英语用 namely / i.e. / that is 替代——教学取「凝固短语」而非「派生词」口径，待证据层核验。',
    ],
    frequencyRank: 16000,
    difficulty: 3,
  },
];

const VID_CLOZE: DraftCloze[] = [
  {
    wordId: 'evident',
    sentence:
      'From the dust on the shelves, it was ______ that the cabin had stood empty for years.',
  },
  {
    wordId: 'providence',
    sentence:
      "They attributed their safe return through the storm to ______, though the crew's skill played its part.",
  },
  {
    wordId: 'invidious',
    sentence:
      'Asking one sibling to care for the parents full-time would create an ______ comparison with the others.',
  },
  {
    wordId: 'improvident',
    sentence:
      "The young couple's ______ habit of booking holidays on credit left them scrambling by December.",
  },
  {
    wordId: 'videlicet',
    sentence:
      'The permit covers two uses, ______ grazing cattle and weekend camping, and nothing beyond those.',
  },
];

const VID_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'evident',
    translation: '从书架上的灰尘可以看出，这间小屋已经空置多年。',
    explanation:
      '空在 it was 之后、that 从句之前作表语，需要形容词；From the dust on the shelves(从书架上的灰尘) 是推断「小屋已空置多年」的直接可见依据——证据摆出来就能看见。e-(向外) + vid(看见) + -ent：摆出来能被看见的，即 evident。obvious 同义但本题考 e + vid；visible(可见的) 只指物体物理可见、不指由线索得出的推断结论；apparent 虽可但 evidence 同源的 evident 更贴合 dust 这一可见线索，故选 evident。',
  },
  {
    wordId: 'providence',
    translation: '他们把风暴中的平安返航归于天意，尽管船员的本领也发挥了作用。',
    explanation:
      '空在 attributed ... to 之后作宾语，需要名词；safe return through the storm(风暴中平安返航) 被归于某种超越人力的照看，后半句 though the crew\'s skill played its part 让步承认人为因素——缺的是「天意」。pro-(向前) + vid(看见) + -ence：提前看见并照看，即 providence。fate(命运) 含中性或消极意味、不涉预先照看；luck(运气) 不涉及任何安排；Providence 大写为宗教专名、句中考普通名词，故选 providence。',
  },
  {
    wordId: 'invidious',
    translation: '让一个子女全职照顾父母，会与其他人形成令人反感的对比。',
    explanation:
      '空在 an 与 comparison 之间作定语，需要形容词；「让一个子女全职照顾、其余人不照顾」的对比会引发不满与不公平感——缺的是「招人反感的」这层评价。in-(朝向、斜着) + vid(看) + -ious(形容词)：斜眼看人、招人怨恨的，即 invidious。unfair 同义但本题考 in + vid；enviable(令人羡慕的) 方向相反；envious(嫉妒的) 是主动方感受、不修饰 comparison 这种引发他人反感的对象，故选 invidious。',
  },
  {
    wordId: 'improvident',
    translation: '这对年轻夫妇用信用卡预订假期的无远见习惯，让他们到了十二月便捉襟见肘。',
    explanation:
      '空在 couple\'s 与 habit 之间作定语，需要形容词；booking holidays on credit(刷信用卡订假期) 与 left them scrambling by December(到十二月就捉襟见肘) 说明这是不为将来打算的消费方式。im-(否定) + pro-(向前) + vid(看) + -ent：不朝前看，即 improvident。spendthrift(挥霍的) 义近但本题考 im + pro + vid 三重构词；frugal(节俭的) 方向相反；imprudent(轻率的) 泛指不明智、不专指不顾将来，故选 improvident。',
  },
  {
    wordId: 'videlicet',
    translation: '许可证涵盖两种用途，即放牧牛群和周末露营，此外别无其他。',
    explanation:
      '空在 two uses 之后作同位说明，需要副词；grazing cattle and weekend camping(放牧牛群和周末露营) 正是前文 two uses 的具体内容，且 and nothing beyond those(此外别无其他) 强调穷尽列举——缺一个引出列举的书面连接词。vide(可以看见) + licet(可以)：拉丁语 vidēlicet「可以看出」整体凝固为「即、也就是」。including(包括) 暗示未穷尽、与 nothing beyond 冲突；rather(而是) 表转折，均不合列举语境，故选 videlicet。',
  },
];

const VID_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '看得见·显而易见',
      gloss: 'e- + vid：摆出来能被看见',
      hook: 'evident 的证据摆在眼前；videlicet 是「可以看出」的凝固形——两词都把「看见」当判定依据',
      words: ['evident', 'videlicet'],
    },
    {
      sense: '向前看·照看',
      gloss: 'pro- + vid：提前看见并据此安排',
      hook: 'providence 的天意与 improvident 的月光族，只差一个 im- 否定前缀',
      words: ['providence', 'improvident'],
    },
    {
      sense: '斜着眼看·生怨',
      gloss: 'in- + vid：盯着看、嫉妒、招人反感',
      hook: 'invidious 是斜着眼睛盯人比较，嫉妒与不公平感都从这道斜视里来',
      words: ['invidious'],
    },
  ],
  memoryHook:
    'vidēre「看见」：vid 是「眼睛」的词根化身——看得出的(evident)、提前看见(providence)、只看眼前(improvident)、斜眼看人(invidious)。',
  analogies: [
    'vid(看见) 与 spect(看) 是近义双根：vid 强调「看见这个能力」(evident 被看见)，spect 强调「看这个动作」(prospect 向前看)——e- + vid 对 pro- + spect，跨根可对照。',
    'providence(向前看 → 天意 / 远见) 与 improvident(不向前看 → 无远见) 只差一个 im- 否定前缀——同一根 vid 的正反两面。',
  ],
};

// ───────────────────────────── 组装配与导出 ─────────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'sci',
    words: SCI_WORDS,
    cloze: SCI_CLOZE,
    clozeNotes: SCI_CLOZE_NOTES,
    rootMemory: SCI_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M2',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M1 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'scind',
    words: SCIND_WORDS,
    cloze: SCIND_CLOZE,
    clozeNotes: SCIND_CLOZE_NOTES,
    rootMemory: SCIND_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M2',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M1 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'ment',
    words: MENT_WORDS,
    cloze: MENT_CLOZE,
    clozeNotes: MENT_CLOZE_NOTES,
    rootMemory: MENT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M2',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M1 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'ment-measure',
    words: MEASURE_WORDS,
    cloze: MEASURE_CLOZE,
    clozeNotes: MEASURE_CLOZE_NOTES,
    rootMemory: MEASURE_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M2',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M1 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'vid',
    words: VID_WORDS,
    cloze: VID_CLOZE,
    clozeNotes: VID_CLOZE_NOTES,
    rootMemory: VID_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M2',
      draftedAt: '2026-12-02',
      note: '本根 5 词语义草稿，surface/pos/cefr 沿用 M1 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-02',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M2',
  draftedAt: '2026-12-02',
  note: 'D15 M2 组起草：sci/scind/ment/ment-measure/vid（M1 台账切片）',
};

// 起草期自检：cognates 越池 = 下游闸门 error（draft-rules §2.8 / §6.5）
for (const draft of DRAFTS) {
  for (const word of draft.words) {
    for (const c of word.cognates) {
      if (!COGNATE_POOL.has(c)) {
        throw new Error(`cognate 越池：${word.surface} → ${c}（不在已落盘 20 词或本组 25 词内）`);
      }
    }
  }
}
