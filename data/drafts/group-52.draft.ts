import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-9 组草稿 group-52：
 * lapid（Latin lapis / lapidis 石头·宝石）。
 *
 * 台账行段：data/candidates/selected.ts 1880–1884；surface / pos / cefr 逐字抄录。
 * 本文件只含语义层；发音、词源引文、签署状态与来源由后续证据层和签署步骤补齐。
 * difficulty 只用 1–3；draftedAt / draftedBy 为字面常量。
 *
 * 红线自查：
 * - lapid 五词均全池内 origin=harvest：lapidary（石工／碑文体）/ dilapidate（破败·挥霍）/
 *   dilapidation（破败状态）/ lapidate（投石击）/ lapidarian（石的·碑文体的）。
 * - dilapidate 讲清两步引申：房子被 dis-「拆开」+ lapis「石头」拆散 → 建筑破败；
 *   钱物被拆散 → 挥霍。lapidate C2 例句落在「投石击」本义。
 * - cognates 仅限本根其余 4 词，不跨根；LangFamily 只写 latin/greek/old-english/french/other。
 */

const LAPID_COGNATES = [
  'lapidary',
  'dilapidate',
  'dilapidation',
  'lapidate',
  'lapidarian',
] as const;

const LAPID_WORDS: DraftWord[] = [
  {
    surface: 'lapidary',
    pos: 'n',
    cefr: 'C1',
    gloss: '石工；宝石雕刻师；碑文集',
    decomposition: [
      {
        form: 'lapidar',
        lemma: 'lapis / lapidis',
        type: 'root',
        lang: 'latin',
        coreImage: '石头·宝石',
      },
      {
        form: 'y',
        lemma: '-ia（行业、人或专著名词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '从事石作或记录石刻的人与著作',
      },
    ],
    morphemeGloss:
      'lapidar-(lapis「石头、宝石」的词干) + -y(-ia 行业、人或专著名词尾)：以切割、琢磨石头为业的人，或关于石刻与宝石的专著 → 石工、宝石雕刻师、碑文集',
    mnemonic:
      '珠宝店里，lapidary 戴着放大镜把粗糙坦桑石一点点磨出火彩——这个围着石头工作的人，名字里就带着 lapis。',
    examples: [
      {
        en: 'A skilled lapidary turned the rough tanzanite into a clear gem without losing any of its color.',
        zh: '一位技艺娴熟的石工把粗糙的坦桑石打磨成清澈的宝石，同时没有损失任何颜色。',
      },
      {
        en: 'The medieval lapidary was read as both a guide to precious stones and a record of carved inscriptions.',
        zh: '那部中世纪的碑文与宝石专著，既被当作宝石指南，也被当作石刻铭文的记录来阅读。',
      },
    ],
    collocations: ['a skilled lapidary', 'train as a lapidary', 'a lapidary treatise'],
    synonyms: ['gem cutter', 'stone carver', 'precious-stone expert'],
    antonyms: ['mine worker'],
    cognates: LAPID_COGNATES.filter((s) => s !== 'lapidary'),
    irregularities: [
      'root-teaching-required：lapidary 是 lapis/lapidis「石头·宝石」根的 C1 名词入口——lapidar-(石头) + -y(行业、人或专著名词尾) 把“石工／碑文集”还原成“与石头有关的人和书”，学生由此抓住 lapid- = 石头，再进 dilapidate / dilapidation / lapidate / lapidarian 就有共同抓手。',
      '词源引文：cache 原文明写该名词源自中古英语 lapidarie，指切割、抛光或雕刻宝石的人，也指宝石或碑文专著。',
      '术语边界：lapidary 作名词可指“人”或“石刻／宝石专著”；作形容词的“碑文体的、简洁如刻石的”由本卡词族延伸，台账本行按 n 处理。',
      '词频注记：frequencyRank 52000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 52000,
    difficulty: 3,
  },
  {
    surface: 'dilapidate',
    pos: 'v',
    cefr: 'B2',
    gloss: '使破败；挥霍，滥用',
    decomposition: [
      {
        form: 'dilapidat',
        lemma: 'lapis / lapidis',
        type: 'root',
        lang: 'latin',
        coreImage: '石头·宝石',
      },
      {
        form: 'e',
        lemma: '-ēre（动词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '把石作拆散或耗用掉的动作',
      },
    ],
    morphemeGloss:
      'dilapidat-(dis-「拆开」+ lapis「石头」构成的拉丁动词词干) + -e(动词尾)：把建筑的石头拆散 → 使破败、荒废；再把钱物像石料一样拆散用掉 → 挥霍、滥用',
    mnemonic:
      '空置老宅的瓦片被风一片片掀走，几年后只剩漏雨的墙——dilapidate 就是 dis-「拆散」加上 lapis「石头」；若把维修款也这样拆着花掉，意思就变成挥霍。',
    examples: [
      {
        en: 'Years of roof leaks and broken windows had begun to dilapidate the old farmhouse.',
        zh: '多年的屋顶渗漏和破碎窗户已开始使那座农舍破败。',
      },
      {
        en: 'The treasurer dilapidated the repair fund by spending it on luxury travel instead of new roofing.',
        zh: '司库把维修基金挥霍在豪华旅行上，而没有用于更换新屋顶。',
      },
    ],
    collocations: ['dilapidated buildings', 'a dilapidated house', 'dilapidate funds'],
    synonyms: ['ruin', 'wreck', 'squander'],
    antonyms: ['renovate', 'conserve'],
    cognates: LAPID_COGNATES.filter((s) => s !== 'dilapidate'),
    irregularities: [
      'root-teaching-required：dilapidate 是 lapis/lapidis「石头·宝石」根的 B2 动词入口——dis-(拆开) + lapid(石头) 把“破败”还原成“建筑的石头被拆散”，并把“挥霍”还原成“钱物被拆散用掉”；学生由此抓住 lapid- = 石头，再进 lapidary / dilapidation / lapidate / lapidarian 就有共同抓手。',
      '词源引文：cache 原文明写 dilapidō 来自 dis-「asunder」+ lapidō「to stone」，又上溯 lapis「stone」。',
      '术语边界：dilapidate 有两步引申——先把建筑拆散成破败，再把钱物拆散成挥霍；它不是单纯“打扫”或“毁坏”，拆散、耗损是词根抓手。',
      '词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'dilapidation',
    pos: 'n',
    cefr: 'C1',
    gloss: '破败，荒废；挥霍，耗损',
    decomposition: [
      {
        form: 'dilapidation',
        lemma: 'lapis / lapidis',
        type: 'root',
        lang: 'latin',
        coreImage: '石头·宝石',
      },
    ],
    morphemeGloss:
      'dilapidation-(dilapidate「拆散石头／耗用钱物」的名词形式)：建筑被拆散后的破败状态，或钱物被拆散耗用的过程 → 破败、荒废；挥霍、耗损',
    mnemonic:
      '空置楼里墙皮剥落、窗框歪斜，现场检查员写下“dilapidation”——石头被拆散后的状态，正是这座建筑的破败。',
    examples: [
      {
        en: 'The inspector photographed every cracked wall and recorded the dilapidation of the abandoned school.',
        zh: '检查员拍摄每一道开裂的墙，并记录了废弃学校的破败状况。',
      },
      {
        en: 'The charity’s annual report linked the dilapidation of its grant money to unchecked catering costs.',
        zh: '这家慈善机构的年度报告把其拨款的耗损与未经审核的餐饮费用联系起来。',
      },
    ],
    collocations: ['the dilapidation of the building', 'fell into dilapidation', 'financial dilapidation'],
    synonyms: ['ruin', 'disrepair', 'waste'],
    antonyms: ['renovation', 'preservation'],
    cognates: LAPID_COGNATES.filter((s) => s !== 'dilapidation'),
    irregularities: [
      'root-teaching-required：dilapidation 是 lapis/lapidis「石头·宝石」根的 C1 名词入口——dilapidation 由 dilapidate「拆散石头、耗用钱物」名词化而来，把“破败、荒废”还原成“石头被拆散后的状态”，学生由此看到名词形式仍保留 lapid-，再进 lapidary / dilapidate / lapidate / lapidarian 就有共同抓手。',
      '词源引文：cache 原文明写该词来自动词 dilapidate。',
      '术语边界：dilapidation 侧重“破败状态”或“耗损过程”，不是一次性的破坏动作；要表达动作仍用 dilapidate。',
      '词频注记：frequencyRank 32000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 32000,
    difficulty: 3,
  },
  {
    surface: 'lapidate',
    pos: 'v',
    cefr: 'C2',
    gloss: '投石击；用石头砸',
    decomposition: [
      {
        form: 'lapidat',
        lemma: 'lapis / lapidis',
        type: 'root',
        lang: 'latin',
        coreImage: '石头·宝石',
      },
      {
        form: 'e',
        lemma: '-ēre（动词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '以石头施行的打击动作',
      },
    ],
    morphemeGloss:
      'lapidat-(拉丁 lapidō「投石击」的词干) + -e(动词尾)：向人投掷石头进行打击 → 投石击，用石头砸',
    mnemonic:
      '历史课读到旧时刑罚：人群围住受刑者，把石块投向他——把 lapis「石头」直接变成动作，就是 lapidate。',
    examples: [
      {
        en: 'In the old punishment, the condemned was led outside and the crowd was ordered to lapidate him with stones.',
        zh: '在那种旧刑罚中，受刑者被带到城外，人群奉命用石头投击他。',
      },
    ],
    collocations: ['be condemned to lapidate', 'lapidate a prisoner', 'order the crowd to lapidate'],
    synonyms: ['stone', 'pelt with stones'],
    antonyms: ['spare'],
    cognates: LAPID_COGNATES.filter((s) => s !== 'lapidate'),
    irregularities: [
      'root-teaching-required：lapidate 是 lapis/lapidis「石头·宝石」根的 C2 动词入口——lapidat-(投石) + -e(动词尾) 把“投石击”还原成“以石头打击”，学生由此看到 lapid- 不只出现在名词中，还能直接生成罕见动词，再进 lapidary / dilapidate / dilapidation / lapidarian 就有共同抓手。',
      '词源引文：cache 原文明写 lapidātus 是拉丁动词 lapidō「to throw stones at」的完成被动分词，上溯 lapis「stone」。',
      '术语边界：lapidate 的核心义是“投石击”，是旧时刑罚语境中的罕见词；不要把它与 lapidary「石工」混成同一词性。',
      '词频注记：frequencyRank 95000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 95000,
    difficulty: 3,
  },
  {
    surface: 'lapidarian',
    pos: 'adj',
    cefr: 'C2',
    gloss: '石头的；碑文的；碑文体的',
    decomposition: [
      {
        form: 'lapidiari',
        lemma: 'lapis / lapidis',
        type: 'root',
        lang: 'latin',
        coreImage: '石头·宝石',
      },
      {
        form: 'an',
        lemma: '-ānus（属于…的）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '与石刻或石作相关',
      },
    ],
    morphemeGloss:
      'lapidiari-(lapidary「石刻、碑文」的词干) + -an(-ānus 属于…的)：属于石刻或碑文的 → 石头的、碑文的；也形容简短如刻石的碑文体文句',
    mnemonic:
      '石碑上的铭文经历千年仍一行行清晰，学者把它称为 lapidarian inscription——“碑文的”这个词，词根仍是 lapis。',
    examples: [
      {
        en: 'The archaeologist copied the lapidarian lettering above the temple gate before the weather wore it away.',
        zh: '考古学家在风雨磨掉庙门上方的碑文字迹前，把它们临摹下来。',
      },
      {
        en: 'Her speech had a lapidarian quality: each sentence was polished, compact, and made to endure.',
        zh: '她的演讲有一种碑文体的特质：每个句子都经过打磨、紧凑，力求经得起时间。',
      },
    ],
    collocations: ['lapidarian inscription', 'lapidarian style', 'lapidarian prose'],
    synonyms: ['stone-carved', 'inscriptional', 'monumental'],
    antonyms: ['ephemeral', 'ornate'],
    cognates: LAPID_COGNATES.filter((s) => s !== 'lapidarian'),
    irregularities: [
      'root-teaching-required：lapidarian 是 lapis/lapidis「石头·宝石」根的 C2 形容词入口——lapidiari-(石刻、碑文) + -an(属于…的) 把“碑文的”还原成“属于石头铭刻的”，学生由此看到 lapid- 能从名词、动词进入形容词，再进 lapidary / dilapidate / dilapidation / lapidate 就有共同抓手。',
      '词源引文：cache 原文明写该词由 lapidary + -an 构成。',
      '术语边界：lapidarian 既可指“碑文的、石刻的”，也可借“刻石般简洁耐久”形容文体；它不是 lapidary 名词的拼写错误。',
      '词频注记：frequencyRank 120000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 120000,
    difficulty: 3,
  },
];

const LAPID_CLOZE: DraftCloze[] = [
  {
    wordId: 'lapidary',
    sentence: 'At the workshop, the ____ polished the rough tanzanite until it caught the light.',
  },
  {
    wordId: 'dilapidate',
    sentence: 'The owners let the leaking roof and broken windows slowly ____ the farmhouse.',
  },
  {
    wordId: 'dilapidation',
    sentence: 'The inspector photographed every cracked wall and documented the ____ of the abandoned school.',
  },
  {
    wordId: 'lapidate',
    sentence: 'The medieval court ordered the crowd to ____ the prisoner with stones outside the walls.',
  },
  {
    wordId: 'lapidarian',
    sentence: 'The archaeologist copied the ____ lettering above the temple gate before it faded.',
  },
];

const LAPID_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'lapidary',
    translation: '在作坊里，那位石工把粗糙的坦桑石打磨得光彩照人。',
    explanation:
      'the ____ polished the rough tanzanite 要求填一个能执行“打磨宝石”动作的人；lapidar-(lapis 石头、宝石) + -y(行业、人或专著名词尾) 即“石工、宝石雕刻师”，故选 lapidary；dilapidate 与 lapidate 是动词，dilapidation 是破败状态名词，lapidarian 是形容词，词性或词义均不能被 the … polished 选中。',
  },
  {
    wordId: 'dilapidate',
    translation: '房主放任漏雨的屋顶和破碎的窗户慢慢使农舍破败。',
    explanation:
      'let the leaking roof and broken windows slowly ____ the farmhouse 要求填一个以建筑为宾语、表示“使其破败”的动词；dis-(拆开) + lapid(石头) 把建筑的石头拆散即“使破败”，故选 dilapidate；lapidate 的宾语通常是人且义为投石击，dilapidation 是名词，lapidary 是名词，lapidarian 是形容词，均不合句法或语义。',
  },
  {
    wordId: 'dilapidation',
    translation: '检查员拍摄每一道开裂的墙，并记录了废弃学校的破败状况。',
    explanation:
      'documented the ____ of the abandoned school 要求填“建筑破败状态”的名词；dilapidate 的名词形式 dilapidation 表示“破败、荒废”，故选 dilapidation；lapidary 可作名词但指人或专著，lapidate 与 dilapidate 是动词，lapidarian 是形容词，均不能作 of 前的抽象状态名词。',
  },
  {
    wordId: 'lapidate',
    translation: '中世纪法庭命令人群在城墙外用石头投击囚犯。',
    explanation:
      'ordered the crowd to ____ the prisoner with stones 要求填一个“以石头打击人”的动词；lapidat-(投石) + -e(动词尾) 即“投石击”，故选 lapidate；dilapidate 的宾语是建筑或钱物且义为破败、挥霍，dilapidation 是名词，lapidary 是名词，lapidarian 是形容词，词义或词性均不合。',
  },
  {
    wordId: 'lapidarian',
    translation: '考古学家在庙门上方的碑文字迹褪去前把它们临摹下来。',
    explanation:
      'the ____ lettering above the temple gate 要求填修饰 lettering 的形容词；lapidiari-(石刻、碑文) + -an(属于…的) 即“碑文的、石刻的”，故选 lapidarian；lapidary 与 dilapidation 是名词，dilapidate 与 lapidate 是动词，均不能修饰 lettering。',
  },
];

const LAPID_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '石工作业与石刻著作',
      gloss: 'lapis 石头、宝石 + -ia 行业、人、专著名词尾 → 石工、宝石雕刻师、碑文集',
      hook: '珠宝店里戴放大镜琢磨坦桑石的匠人',
      words: ['lapidary'],
    },
    {
      sense: '建筑被拆散成破败',
      gloss: 'dis- 拆开 + lapis 石头 → 把建筑的石头拆散 → 使破败',
      hook: '漏雨老宅的瓦片被风一片片掀走',
      words: ['dilapidate'],
    },
    {
      sense: '破败状态与耗损过程',
      gloss: 'dilapidate 动词名词化 → 破败、荒废；钱物耗损',
      hook: '检查员给废弃学校的每道裂墙拍照记录',
      words: ['dilapidation'],
    },
    {
      sense: '以石投击的动作',
      gloss: 'lapis 石头 + 动词尾 → 向人投掷石头进行打击',
      hook: '历史课读到旧时刑罚中人群向受刑者投石',
      words: ['lapidate'],
    },
    {
      sense: '属于石刻与碑文',
      gloss: 'lapidary 石刻、碑文 + -ānus 属于…的 → 碑文的、碑文体的',
      hook: '千年石碑上仍一行行清晰的铭文',
      words: ['lapidarian'],
    },
  ],
  memoryHook:
    'lapis / lapidis 石头·宝石：围着宝石工作的人是 lapidary，把建筑的石头拆散使房子破败是 dilapidate，破败的状态是 dilapidation，直接拿石头打人是 lapidate，属于石刻或碑文的是 lapidarian——五词都从“石头”生长出来。',
  analogies: [
    'dilapidate 与 lapidate 都是动词，但前者把石头拆散，重点在建筑破败；后者把石头投出去，重点在打击人。',
    'dilapidate 与 dilapidation 是动作与状态：dilapidate 是“使破败、挥霍”，dilapidation 是“破败状态、耗损过程”。',
    'lapidary 与 lapidarian 都能进入“碑文”语境：lapidary 是人或专著，lapidarian 是修饰石刻、铭文或文体的形容词。',
    'lapid-（拉丁 lapis 石头）与 lith-（希腊 λίθος 石头）语义接近但来源不同：本根只讲拉丁 lapid- 链，不把 lithography 等希腊词列入 cognates。',
  ],
};

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'lapid',
    words: LAPID_WORDS,
    cloze: LAPID_CLOZE,
    clozeNotes: LAPID_CLOZE_NOTES,
    rootMemory: LAPID_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-08',
      note: '本根 5 词全部 origin=harvest（台账 lines 1880–1884）；Latin lapis / lapidis「石头·宝石」族，词干 lapidar-/dilapidat-/dilapidation-/lapidat-/lapidiari-；lapidary 石工／碑文专著，dilapidate 讲“建筑破败→钱物挥霍”两步引申，dilapidation 破败状态，lapidate 落“投石击”本义，lapidarian 碑文的；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-52',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-08',
  note: 'D15 M4 wave-9 组起草：lapid（残波单根组）；五词均限本根 cognates，dilapidate 讲破败与挥霍两步引申，lapidate 例句落在投石击本义。',
};
