import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-2 组草稿 group-11：
 * phon（声音）· chron（时间）· path（感受·疾病）· luc（光）· bio（生命）。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行。
 * cognates 只从本组 25 词与 /tmp/landed-surfaces.txt 词池取值；
 * CEFR ≤ B2 的 9 词均在 irregularities 首位给出 root-teaching-required。
 *
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计。
 */

// ───────────────────────── phon（phōnē 声音） ─────────────────────────

const PHON_WORDS: DraftWord[] = [
  {
    surface: 'phone',
    pos: 'n',
    cefr: 'B2',
    gloss: '电话；电话机',
    decomposition: [
      { form: 'tele', lemma: 'τῆλε-', type: 'prefix', lang: 'greek', coreImage: '远·远程' },
      { form: 'phon', lemma: 'phōnē（声音、语音）', type: 'root', lang: 'greek', coreImage: '声音' },
      { form: 'e', lemma: '-η', type: 'suffix', lang: 'greek', coreImage: '名词词尾' },
    ],
    morphemeGloss:
      'tele-(远程) + phon(声音) + -e(名词)：把声音送到远处的装置 → 电话；现常缩作 phone',
    mnemonic:
      '打电话就是 tele(远处) 的声音被 phone(声) 过来了——你贴着听筒听见的是远方传来的声音',
    examples: [
      {
        en: 'The museum asks visitors to silence their phone before the tour begins.',
        zh: '博物馆要求参观者在导览开始前把手机调成静音。',
      },
    ],
    collocations: ['answer the phone', 'on the phone', 'a pay phone'],
    synonyms: ['telephone', 'handset'],
    cognates: ['phonetic', 'phonetics', 'phonology', 'symphony'],
    irregularities: [
      'root-teaching-required：phone 是 phon 根最贴近 B2 学生的锚点——telephone 缩略成 phone 后，phone 本身就是 phon(声音) 的家族成员；从“把远方的声音接过来”即可串起 telephone 与 phonetic 等学术词。',
      '缩略与词性：现代口语的 phone 也常作动词“打电话”，但本台账按名词义起草；telephone 的 tele-(远程) 在缩略形式中不再显示。',
    ],
    frequencyRank: 1800,
    difficulty: 1,
  },
  {
    surface: 'phonetic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '语音的；音标的',
    decomposition: [
      { form: 'phon', lemma: 'phōnē（声音、语音）', type: 'root', lang: 'greek', coreImage: '声音' },
      { form: 'etic', lemma: '-ητικός', type: 'suffix', lang: 'greek', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'phon(声音) + -etic(与…有关的)：与声音的发出和听辨有关的 → 语音的、音标的',
    mnemonic:
      '词典页边那串 / / 符号就是 phonetic transcription：它用符号把“声音的样子”画出来',
    examples: [
      {
        en: 'The textbook uses a phonetic transcription so that learners can imitate each vowel.',
        zh: '这本教材使用语音转写，让学习者能够模仿每个元音。',
      },
    ],
    collocations: ['phonetic alphabet', 'phonetic transcription', 'phonetic spelling'],
    synonyms: ['phonological', 'pronunciation-based'],
    cognates: ['phone', 'phonetics', 'phonology', 'symphony'],
    frequencyRank: 17000,
    difficulty: 2,
  },
  {
    surface: 'phonetics',
    pos: 'n',
    cefr: 'C1',
    gloss: '语音学；发音研究',
    decomposition: [
      { form: 'phon', lemma: 'phōnē（声音、语音）', type: 'root', lang: 'greek', coreImage: '声音' },
      { form: 'etic', lemma: '-ητικός', type: 'suffix', lang: 'greek', coreImage: '与…有关的' },
      { form: 's', lemma: '-ικά', type: 'suffix', lang: 'greek', coreImage: '学科名词' },
    ],
    morphemeGloss:
      'phon(声音) + -etic(与…有关的) + -s(学科)：系统研究语音的学科 → 语音学',
    mnemonic:
      'phonetics 把每种音都拆成物理信号：气流、舌位、声带振动——这是给“声音”做体检的学科',
    examples: [
      {
        en: 'In phonetics class, students recorded themselves producing the th sound in minimal pairs.',
        zh: '在语音学课上，学生们录制自己在最小对立对中发出 th 音的过程。',
      },
    ],
    collocations: ['study phonetics', 'acoustic phonetics', 'a course in phonetics'],
    synonyms: ['speech science', 'the study of speech sounds'],
    cognates: ['phone', 'phonetic', 'phonology', 'symphony'],
    frequencyRank: 24000,
    difficulty: 3,
  },
  {
    surface: 'phonology',
    pos: 'n',
    cefr: 'C1',
    gloss: '音系学；音位研究',
    decomposition: [
      { form: 'phon', lemma: 'phōnē（声音、语音）', type: 'root', lang: 'greek', coreImage: '声音' },
      { form: 'o', lemma: '-ο-', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'logy', lemma: '-λογία', type: 'suffix', lang: 'greek', coreImage: '学科·研究' },
    ],
    morphemeGloss:
      'phon(声音) + -o-(连接) + -logy(研究)：研究语言中声音如何组成系统的学科 → 音系学',
    mnemonic:
      'phonology 关心的不是单个音本身，而是音在语言里的“排队规则”——把一堆 phon(声) 编成一套系统',
    examples: [
      {
        en: 'The paper argues that phonology explains why English speakers merge several vowel distinctions.',
        zh: '这篇论文认为，音系学可以解释为什么英语使用者会合并若干元音区别。',
      },
    ],
    collocations: ['a phonology course', 'contrastive phonology', 'in phonology'],
    synonyms: ['sound system study'],
    cognates: ['phone', 'phonetic', 'phonetics', 'symphony'],
    frequencyRank: 26000,
    difficulty: 3,
  },
  {
    surface: 'symphony',
    pos: 'n',
    cefr: 'B2',
    gloss: '交响乐；和谐组合',
    decomposition: [
      { form: 'sym', lemma: 'σύν-', type: 'prefix', lang: 'greek', coreImage: '共同·一起' },
      { form: 'phon', lemma: 'phōnē（声音、语音）', type: 'root', lang: 'greek', coreImage: '声音' },
      { form: 'y', lemma: '-ία', type: 'suffix', lang: 'greek', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'sym-(共同) + phon(声音) + -y(名词)：多种声音合在一起奏出的作品 → 交响乐；引申为和谐组合',
    mnemonic:
      '交响乐是许多人一起 sym(同声) 而 phon(有声)：弦乐、管乐、打击乐各行其是，却汇成一台戏',
    examples: [
      {
        en: 'The final movement is a triumphant symphony of brass and timpani.',
        zh: '最后一个乐章是铜管与定音鼓奏出的凯旋般交响乐。',
      },
    ],
    collocations: ['a symphony orchestra', 'compose a symphony', 'a symphony of colours'],
    synonyms: ['orchestral work', 'harmony', 'medley'],
    cognates: ['phone', 'phonetic', 'phonetics', 'phonology'],
    irregularities: [
      'root-teaching-required：symphony 是 phon 根最适合 B2 学生的 B2 锚点——sym-(共同) + phon(声音) 把抽象“和谐”还原成“一起发声”，交响乐正是全体乐器共同奏响的 phon 例子，phonetic / phonology 等学术词都可挂到“声音”主干上。',
      '前缀同化：sym- 是 syn- 在 p、b、m 前的常见变体，教学时与 symbiotic 的 sym- 并列对照，不另立新前缀。',
    ],
    frequencyRank: 7500,
    difficulty: 1,
  },
];

const PHON_CLOZE: DraftCloze[] = [
  {
    wordId: 'phone',
    sentence:
      'When the alarm sounded, the caretaker grabbed a ______ from the desk and called the fire brigade.',
  },
  {
    wordId: 'phonetic',
    sentence:
      'The pronunciation drill uses a ______ chart so learners can match each sound with a symbol.',
  },
  {
    wordId: 'phonetics',
    sentence:
      'As part of ______, the students analysed spectrograms of voiced and voiceless consonants.',
  },
  {
    wordId: 'phonology',
    sentence:
      'The professor explained how English ______ turns a continuous stream of speech into recognizable words.',
  },
  {
    wordId: 'symphony',
    sentence:
      'The evening programme ends with Beethoven’s Fifth, a ______ in which every section enters with the same four-note motif.',
  },
];

const PHON_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'phone',
    translation: '警报响起时，管理员抓起桌上的电话，给消防队打了电话。',
    explanation:
      'a 与 from the desk 之间需要单数可数名词，grabbed 与 called the fire brigade 表明这是一件能用来拨号的装置；bedside desk 的电话也符合建筑物应急场景。tele-(远程) + phon(声音) 构成 telephone，口语缩略为 phone，所以该空选 phone；形容词 phonetic 或学科名词 phonetics / phonology 都不能被 grabbed 并用于呼叫。',
  },
  {
    wordId: 'phonetic',
    translation: '发音练习使用一张音标表，让学习者把每个音与符号对应起来。',
    explanation:
      '空位修饰名词 chart，a ______ chart 要求形容词；pronunciation drill 与 match each sound with a symbol 把内容限定为声音和符号的对应关系。phon(声音) + -etic(与…有关的) 构成 phonetic，phonetic chart 是固定说法；phonetics 是学科名词，不能直接修饰 chart。',
  },
  {
    wordId: 'phonetics',
    translation: '作为语音学课程的一部分，学生们分析了浊辅音和清辅音的声谱图。',
    explanation:
      '空位位于 as part of 之后，需要表示课程或研究领域的名词；students 与 analysed spectrograms 指向大学里对语音物理特征的系统研究。phon(声音) + -etic(与…有关的) + -s(学科) 即 phonetics，声谱分析正属其研究范围；形容词 phonetic 和名词 phonology 虽与声音有关，却不如“声音的物理测量”与 spectrograms 严丝合缝。',
  },
  {
    wordId: 'phonology',
    translation: '教授解释了英语音系学如何把连续的语音流切分成可识别的词语。',
    explanation:
      '空位由 English 修饰，且后接 turns ... into recognizable words，需要一门“把声音组织成词”的研究领域；continuous stream of speech 是语言学语境线索。phon(声音) + -logy(研究) 即 phonology，音系学关注音位如何组合成词和意义；phonetics 主要记录单个语音的物理实现，与后半句的“切分成词”重点不同。',
  },
  {
    wordId: 'symphony',
    translation: '晚会曲目以贝多芬第五交响曲压轴，这部交响曲中每个声部都以相同的四音动机进入。',
    explanation:
      '空位位于 Beethoven’s Fifth 之后，且与 in which 引导的定语从句连用，需要指代那部作品的名词；every section enters 指乐队各部分共同演出。sym-(共同) + phon(声音) + -y(名词) 构成 symphony，正合“多个声部一起发声”的定义；形容词 phonetic 或抽象名词 phonology 不能与 in which 指代具体乐曲搭配。',
  },
];

const PHON_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '可听的声音',
      gloss: '电话把远处的声音接来，音标把近处的声音标出',
      hook: '电话听筒与音标表都让“看不见的声音”变得可接收',
      words: ['phone', 'phonetic'],
    },
    {
      sense: '语言的声音系统',
      gloss: 'phonetics 研究声音本身，phonology 研究声音如何组成语言',
      hook: '一个给语音做体检，一个给语音排班',
      words: ['phonetics', 'phonology'],
    },
    {
      sense: '共同发声',
      gloss: 'sym- + phon：多种声音一起出现所形成的和谐',
      hook: '交响乐让所有乐器共同“出声”',
      words: ['symphony'],
    },
  ],
  memoryHook:
    'phōnē「声音」：phon 就是“出声”。听得见的声音是 phone，标出声音是 phonetic，研究声音是 phonetics，研究声音如何成词是 phonology，许多声音一起响是 symphony。',
  analogies: [
    'phonetics 与 phonology 都含 phon，但视角不同：前者记录一个音怎么发出来，后者解释音在语言系统里怎么分工。',
    'phone 与 symphony 把 phon 放在相反尺度上：phone 讲一条声音如何穿越距离，symphony 讲多条声音如何同时和谐。',
  ],
};

// ───────────────────────── chron（khronos 时间） ─────────────────────────

const CHRON_WORDS: DraftWord[] = [
  {
    surface: 'chronic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '长期的；慢性的',
    decomposition: [
      { form: 'chron', lemma: 'khronos（时间）', type: 'root', lang: 'greek', coreImage: '时间' },
      { form: 'ic', lemma: '-ικός', type: 'suffix', lang: 'greek', coreImage: '属于…的' },
    ],
    morphemeGloss:
      'chron(时间) + -ic(属于…的)：在很长时间里持续存在的 → 长期的；用于疾病即慢性的',
    mnemonic:
      'chronic 像一场拖了很长 chron(时) 间的天气：不是一阵暴雨，而是阴雨连月不散——病也是这样赖着不走',
    examples: [
      {
        en: 'The clinic treats patients with chronic back pain using both exercise and medication.',
        zh: '这家诊所用运动和药物两种方法治疗慢性背痛患者。',
      },
    ],
    collocations: ['chronic pain', 'chronic illness', 'chronic unemployment'],
    synonyms: ['long-term', 'persistent', 'enduring'],
    antonyms: ['acute', 'temporary'],
    cognates: ['chronology', 'chronicle', 'synchronize', 'asynchronous'],
    irregularities: [
      'root-teaching-required：chronic 是 chron 根最贴近 B2 学生的锚点——chron(时间) + -ic(属于…的) 把“长期”直接写成“属于长时间的”，随后 chronology(时间次序)、chronicle(按时间记载) 与 synchronize(使时间相同) 都可沿这条“时间轴”展开。',
      '词义两用：chronic 既可中性表示“长期的”，也常带医学色彩表示“慢性的”；本台账保留两者，教学时用“时间拖长”统摄。',
    ],
    frequencyRank: 8500,
    difficulty: 1,
  },
  {
    surface: 'chronology',
    pos: 'n',
    cefr: 'C1',
    gloss: '年代顺序；年表',
    decomposition: [
      { form: 'chron', lemma: 'khronos（时间）', type: 'root', lang: 'greek', coreImage: '时间' },
      { form: 'o', lemma: '-ο-', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'logy', lemma: '-λογία', type: 'suffix', lang: 'greek', coreImage: '学科·研究' },
    ],
    morphemeGloss:
      'chron(时间) + -o-(连接) + -logy(学科)：按时间排列与研究事件次序的体系 → 年代顺序；整理出的表即年表',
    mnemonic:
      '把事件一张张挂上时间绳 chron(时) + o + logy(研究)：谁先谁后清清楚楚，就是 chronology',
    examples: [
      {
        en: 'The archivist reconstructed the chronology of the letters before publishing the collection.',
        zh: '档案管理员在出版这批信件前重建了它们的年代顺序。',
      },
    ],
    collocations: ['in chronological order', 'establish a chronology', 'a chronology of events'],
    synonyms: ['timeline', 'sequence by date'],
    cognates: ['chronic', 'chronicle', 'synchronize', 'asynchronous'],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'chronicle',
    pos: 'n',
    cefr: 'C1',
    gloss: '编年史；连续记载',
    decomposition: [
      { form: 'chron', lemma: 'khronos（时间）', type: 'root', lang: 'greek', coreImage: '时间' },
      { form: 'icle', lemma: '-ικός / -ίκλιον', type: 'suffix', lang: 'greek', coreImage: '记录·小作品' },
    ],
    morphemeGloss:
      'chron(时间) + -icle(记录)：按时间连续记录下来的作品 → 编年史；也可作动词“逐件记载”',
    mnemonic:
      '一本 chronicle 像给时代装上流水账相机：每隔一段时间就拍一张 chron(时) 的照片，按先后订成册',
    examples: [
      {
        en: 'The chronicler recorded each harvest, flood, and succession in the order they occurred.',
        zh: '编年史家按发生顺序记载了每一次丰收、洪水和王位更替。',
      },
    ],
    collocations: ['a chronicle of medieval life', 'chronicle current events', 'a family chronicle'],
    synonyms: ['annals', 'record', 'history'],
    cognates: ['chronic', 'chronology', 'synchronize', 'asynchronous'],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'synchronize',
    pos: 'v',
    cefr: 'B2',
    gloss: '使同步；使同时发生',
    decomposition: [
      { form: 'syn', lemma: 'σύν-', type: 'prefix', lang: 'greek', coreImage: '共同·一起' },
      { form: 'chron', lemma: 'khronos（时间）', type: 'root', lang: 'greek', coreImage: '时间' },
      { form: 'ize', lemma: '-ίζειν', type: 'suffix', lang: 'greek', coreImage: '使成为…动词' },
    ],
    morphemeGloss:
      'syn-(共同) + chron(时间) + -ize(使…)：让两个动作使用同一时间基准 → 使同步、使同时发生',
    mnemonic:
      'synchronize 就是把两只表对齐：syn(一起) + chron(时) + ize(使)——同一时刻按同一拍起跑',
    examples: [
      {
        en: 'The editors had to synchronize three recordings before releasing the final podcast.',
        zh: '编辑们在发布播客最终版前必须让三段录音同步。',
      },
    ],
    collocations: ['synchronize watches', 'synchronize with the server', 'synchronized swimming'],
    synonyms: ['align in time', 'coordinate'],
    antonyms: ['desynchronize'],
    cognates: ['chronic', 'chronology', 'chronicle', 'asynchronous'],
    irregularities: [
      'root-teaching-required：synchronize 是 chron 根最直观的 B2 锚点——syn-(共同) + chron(时间) + -ize(使…) 一读就是“使时间相同”，从对表、录播对齐到服务器同步都能复用；chronology(按时间排列) 则把同一条时间轴反过来用于排序。',
      '前缀同化：syn- 在部分词中因后续音变为 sym-，本词直接保持 syn- 与 chron 相邻；教学时与 symphony 的 sym- 并列讲“共同”即可。',
    ],
    frequencyRank: 10500,
    difficulty: 1,
  },
  {
    surface: 'asynchronous',
    pos: 'adj',
    cefr: 'C1',
    gloss: '异步的；不同时间发生的',
    decomposition: [
      { form: 'a', lemma: 'ἀ-', type: 'prefix', lang: 'greek', coreImage: '无·非' },
      { form: 'syn', lemma: 'σύν-', type: 'prefix', lang: 'greek', coreImage: '共同·一起' },
      { form: 'chron', lemma: 'khronos（时间）', type: 'root', lang: 'greek', coreImage: '时间' },
      { form: 'ous', lemma: '-ων', type: 'suffix', lang: 'greek', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'a-(非) + syn-(共同) + chron(时间) + -ous(有…性质的)：不共享同一时间基准的 → 异步的、不同时间发生的',
    mnemonic:
      'asynchronous 是“不同步”：a(不) + syn(一起) + chron(时)——群里你一条我一条，各人各按自己的钟回复',
    examples: [
      {
        en: 'The course uses asynchronous discussion boards so students in different time zones can reply.',
        zh: '这门课程使用异步讨论区，让处于不同时区的学生也能回复。',
      },
    ],
    collocations: ['asynchronous communication', 'asynchronous learning', 'an asynchronous process'],
    synonyms: ['not simultaneous', 'unsynchronized'],
    antonyms: ['synchronous'],
    cognates: ['chronic', 'chronology', 'chronicle', 'synchronize'],
    frequencyRank: 20000,
    difficulty: 2,
  },
];

const CHRON_CLOZE: DraftCloze[] = [
  {
    wordId: 'chronic',
    sentence:
      'The charity provides therapy and assistive devices for people living with ______ conditions.',
  },
  {
    wordId: 'chronology',
    sentence:
      'The historian first established the ______ of the campaign, then asked why each decision was made.',
  },
  {
    wordId: 'chronicle',
    sentence:
      'The diary became a rare ______ of daily life under the occupation, entry by entry.',
  },
  {
    wordId: 'synchronize',
    sentence:
      'Before the film’s audio and video could be joined, the technicians had to ______ the two source files.',
  },
  {
    wordId: 'asynchronous',
    sentence:
      'The help desk handles ______ requests overnight, when customers in other regions are asleep.',
  },
];

const CHRON_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'chronic',
    translation: '这家慈善机构为长期患病者提供治疗和辅助器具。',
    explanation:
      '空位修饰名词 conditions，且与 living with 连用，需要描述一种持续存在的病症；assistive devices 提示患者无法靠短期治疗彻底恢复。chron(时间) + -ic(属于…的) 即长时间持续的 chronic，chronic conditions 也是常见搭配；chronology / chronicle 是名词，不能修饰 conditions。',
  },
  {
    wordId: 'chronology',
    translation: '历史学家先确定这次战役的年代顺序，再追问每项决定为何作出。',
    explanation:
      'the 与 of the campaign 之间需要表示事件排列结果的名词，first established 与 then asked 形成“先排先后，再问原因”的研究步骤。chron(时间) + -logy(研究) 构成 chronology，establish a chronology 是固定搭配；chronicle 通常指记载本身，而不是先建立的事件顺序。',
  },
  {
    wordId: 'chronicle',
    translation: '这本日记成为占领时期日常生活的罕见逐日记载。',
    explanation:
      'a rare 与 of daily life 之间需要抽象或作品类名词，entry by entry 表明内容按一条条时间记录累积而成。chron(时间) + -icle(记录) 即 chronicle，a chronicle of ... 是“关于……的连续记载”；chronology 更强调排序结果，且不能与 a rare ... of daily life 的作品式表达自然搭配。',
  },
  {
    wordId: 'synchronize',
    translation: '在电影音轨与画面合并前，技术人员必须让两个源文件同步。',
    explanation:
      'had to 后需要动词，宾语 the two source files 与 before ... audio and video could be joined 说明要统一两个文件的时间基准。syn-(共同) + chron(时间) + -ize(使…) 正是 synchronize，synchronize files / watches 都是固定用法；名词 chronology 或形容词 asynchronous 不能作 had to 后的谓语。',
  },
  {
    wordId: 'asynchronous',
    translation: '服务台在夜间处理异步请求，那时其他地区的客户正在睡觉。',
    explanation:
      '空位修饰名词 requests，且 overnight 与 in other regions 表明请求与响应不发生在同一时间，需要形容词表达“非同时”。a-(非) + syn-(共同) + chron(时间) + -ous(有…性质的) 构成 asynchronous，正合跨时区的异步沟通；chronic(长期的)虽为形容词，却只表示持续时间长，不能突出“不同时区、不同钟点”。',
  },
];

const CHRON_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '时间的长短与延续',
      gloss: 'chron + -ic：长时间持续存在的属性',
      hook: '慢性病不是一次发作，而是时间轴上拖得很长的一段',
      words: ['chronic'],
    },
    {
      sense: '时间的排列与记录',
      gloss: 'chron + -logy 按时间排，chronicle 按时间写',
      hook: '先摆年表，再用日记按日填进事件',
      words: ['chronology', 'chronicle'],
    },
    {
      sense: '时间的对齐',
      gloss: 'syn- + chron + -ize：使双方共用同一时间',
      hook: '对表、对轨、对服务器，都把两个钟拧到同一刻',
      words: ['synchronize'],
    },
    {
      sense: '时间的错开',
      gloss: 'a- + syn- + chron + -ous：不共享同一时间',
      hook: '异步沟通像各人各按自己的表留言，不必同时在线',
      words: ['asynchronous'],
    },
  ],
  memoryHook:
    'khronos「时间」：chron 是时间轴。chronic 是轴上拖长的一段，chronology 是把事件钉回轴上，chronicle 是沿着轴写日记，synchronize 是让两只表共用一个点，asynchronous 是故意让两个点错开。',
  analogies: [
    'chronology 与 chronicle 都处理时间顺序：chronology 是先钉“何时”，chronicle 是把“何事”按“何时”连写成书。',
    'synchronize 与 asynchronous 是同一根时间轴的两种状态：前者让动作共用同一刻，后者允许动作各自发生。',
  ],
};

// ───────────────────────── path（pathos 感受·疾病） ─────────────────────────

const PATH_WORDS: DraftWord[] = [
  {
    surface: 'empathy',
    pos: 'n',
    cefr: 'B2',
    gloss: '同理心；共情',
    decomposition: [
      { form: 'em', lemma: 'ἐν-', type: 'prefix', lang: 'greek', coreImage: '进入·在…之中' },
      { form: 'path', lemma: 'pathos（感受、痛苦）', type: 'root', lang: 'greek', coreImage: '感受·受苦' },
      { form: 'y', lemma: '-εία', type: 'suffix', lang: 'greek', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'em-(进入) + path(感受) + -y(名词)：进入对方感受之中去体会 → 同理心、共情',
    mnemonic:
      'empathy 是 em(进) + path(感受)：你不是站在旁边点评，而是走进对方心里，借他的眼睛看这件事',
    examples: [
      {
        en: 'Good negotiators show empathy without giving up on their own objectives.',
        zh: '优秀的谈判者会展现同理心，但不会放弃自己的目标。',
      },
    ],
    collocations: ['show empathy', 'empathy for patients', 'a moment of empathy'],
    synonyms: ['understanding', 'compassion', 'sensitivity'],
    antonyms: ['indifference', 'callousness'],
    cognates: ['sympathy', 'antipathy', 'apathetic', 'pathology'],
    irregularities: [
      'root-teaching-required：empathy 是 path 根最自然的 B2 锚点——em-(进入) + path(感受) 把“共情”讲成“走进别人的感受”，随后 sympathy(一同感受)、antipathy(相反感受)、apathetic(无感受) 与 pathology(研究疾病) 都能围绕“人如何感受、疾病如何产生”建立语义网。',
      '英语化形态：empathy 是现代英语从希腊词根重新构词的产物，em- 对应 en-/in- 的“进入”义；教学时重点建立“进入对方 path”的画面，不把它与 sympathy 的 syn- 混为同一前缀。',
    ],
    frequencyRank: 11000,
    difficulty: 1,
  },
  {
    surface: 'sympathy',
    pos: 'n',
    cefr: 'B2',
    gloss: '同情；共鸣',
    decomposition: [
      { form: 'sym', lemma: 'σύν-', type: 'prefix', lang: 'greek', coreImage: '共同·一起' },
      { form: 'path', lemma: 'pathos（感受、痛苦）', type: 'root', lang: 'greek', coreImage: '感受·受苦' },
      { form: 'y', lemma: '-εία', type: 'suffix', lang: 'greek', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'sym-(共同) + path(感受) + -y(名词)：与对方共受同一种感受 → 同情；引起共鸣或赞同亦用此义',
    mnemonic:
      'sympathy 是 sym(一起) + path(感受)：朋友失去亲人时，你陪他坐一会儿，不是替他哭，而是与他一起承受那份难受',
    examples: [
      {
        en: 'She wrote a note of sympathy to the family after the accident.',
        zh: '事故后，她给那家人写了一封慰问信。',
      },
    ],
    collocations: ['express sympathy', 'sympathy for the bereaved', 'in sympathy with'],
    synonyms: ['compassion', 'understanding', 'support'],
    antonyms: ['hostility', 'antipathy'],
    cognates: ['empathy', 'antipathy', 'apathetic', 'pathology'],
    irregularities: [
      'root-teaching-required：sympathy 是 path 根的 B2 锚点——sym-(共同) + path(感受) 直接对应“与人一同感受”，与 empathy(进入对方感受) 形成“并肩”和“走进”两个可辨画面；antipathy(相反感受) 与 apathetic(无感受) 则沿同一“感受方向”展开。',
      '语义层次：sympathy 可指对不幸的“同情”，也可表示对观点或事业的“赞同、支持”；本台账以对不幸的同情为主，搭配中保留 in sympathy with 以呈现第二义。',
    ],
    frequencyRank: 9000,
    difficulty: 1,
  },
  {
    surface: 'antipathy',
    pos: 'n',
    cefr: 'C1',
    gloss: '反感；厌恶',
    decomposition: [
      { form: 'anti', lemma: 'ἀντί-', type: 'prefix', lang: 'greek', coreImage: '相反·对抗' },
      { form: 'path', lemma: 'pathos（感受、痛苦）', type: 'root', lang: 'greek', coreImage: '感受·受苦' },
      { form: 'y', lemma: '-εία', type: 'suffix', lang: 'greek', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'anti-(相反) + path(感受) + -y(名词)：与某对象产生方向相反的感受 → 反感、厌恶',
    mnemonic:
      'antipathy 是 anti(对着干) + path(感受)：别人一提到那个名字，你心里就自动竖起一堵反向的墙',
    examples: [
      {
        en: 'The proposal met with antipathy from residents who feared more traffic.',
        zh: '这项提案遭到居民的反感，他们担心交通会变得更拥挤。',
      },
    ],
    collocations: ['antipathy toward change', 'feel antipathy for', 'mutual antipathy'],
    synonyms: ['hostility', 'aversion', 'dislike'],
    antonyms: ['sympathy', 'affinity'],
    cognates: ['empathy', 'sympathy', 'apathetic', 'pathology'],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'apathetic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '冷漠的；无动于衷的',
    decomposition: [
      { form: 'a', lemma: 'ἀ-', type: 'prefix', lang: 'greek', coreImage: '无·非' },
      { form: 'path', lemma: 'pathos（感受、痛苦）', type: 'root', lang: 'greek', coreImage: '感受·受苦' },
      { form: 'etic', lemma: '-ητικός', type: 'suffix', lang: 'greek', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'a-(无) + path(感受) + -etic(有…性质的)：对事情缺少感受和投入的 → 冷漠的、无动于衷的',
    mnemonic:
      'apathetic 是 a(不) + path(感受)：雨下在别人身上，你心里却没有任何 path 涟漪，便成了冷漠的旁观者',
    examples: [
      {
        en: 'Voter turnout fell as young residents became apathetic about municipal politics.',
        zh: '随着年轻居民对市政政治变得冷漠，投票率下降了。',
      },
    ],
    collocations: ['apathetic toward politics', 'remain apathetic', 'an apathetic audience'],
    synonyms: ['indifferent', 'unconcerned', 'detached'],
    antonyms: ['engaged', 'passionate', 'sympathetic'],
    cognates: ['empathy', 'sympathy', 'antipathy', 'pathology'],
    frequencyRank: 24000,
    difficulty: 2,
  },
  {
    surface: 'pathology',
    pos: 'n',
    cefr: 'C1',
    gloss: '病理学；病态',
    decomposition: [
      { form: 'path', lemma: 'pathos（疾病、痛苦）', type: 'root', lang: 'greek', coreImage: '疾病·受苦' },
      { form: 'o', lemma: '-ο-', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'logy', lemma: '-λογία', type: 'suffix', lang: 'greek', coreImage: '学科·研究' },
    ],
    morphemeGloss:
      'path(疾病) + -o-(连接) + -logy(研究)：研究疾病原因、过程与表现的学科 → 病理学；引申为异常状态即病态',
    mnemonic:
      'pathology 把“病”变成一本可查的说明书：path(病) + logy(学)——医生先找出病根，才知道身体哪里走偏',
    examples: [
      {
        en: 'The biopsy was sent to the laboratory for pathology testing.',
        zh: '活检标本被送往实验室进行病理学检测。',
      },
    ],
    collocations: ['molecular pathology', 'a pathology report', 'the pathology of disease'],
    synonyms: ['study of disease', 'abnormality'],
    antonyms: ['normality', 'health'],
    cognates: ['empathy', 'sympathy', 'antipathy', 'apathetic'],
    frequencyRank: 19000,
    difficulty: 2,
  },
];

const PATH_CLOZE: DraftCloze[] = [
  {
    wordId: 'empathy',
    sentence:
      'The counsellor’s ability to ______ clients felt less like advice than a willingness to enter their experience.',
  },
  {
    wordId: 'sympathy',
    sentence:
      'Colleagues offered the grieving family ______ and practical help with the funeral arrangements.',
  },
  {
    wordId: 'antipathy',
    sentence:
      'The new manager’s ______ toward the open-plan layout was obvious every time the office was rearranged.',
  },
  {
    wordId: 'apathetic',
    sentence:
      'Organizers feared that residents had become ______ about the planning consultation after years of unfulfilled promises.',
  },
  {
    wordId: 'pathology',
    sentence:
      'A second opinion from a specialist in ______ confirmed that the tissue samples showed no malignancy.',
  },
];

const PATH_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'empathy',
    translation: '这位咨询师的共情能力给人的感觉与其说是提供建议，不如说是愿意进入来访者的经历。',
    explanation:
      'ability to 之后需要动词，与 clients 连用表示“对来访者施加某种能力”；rather than advice 与 enter their experience 说明这里强调体会对方处境而非评判。em-(进入) + path(感受) 构成 empathy，作动词时正是“对……产生共情、体会”，所以选 empathy；名词 sympathy 或病理学 pathology 不能填入不定式谓语。',
  },
  {
    wordId: 'sympathy',
    translation: '同事们向悲伤的家属表示同情，并在葬礼安排上提供实际帮助。',
    explanation:
      'offered 之后需要间接宾语，与 practical help 并列，前面的 grieving family 表明要提供情感支持。sym-(共同) + path(感受) 构成 sympathy，offer / express sympathy 是固定搭配；apathetic 是形容词，无法作 offered 的宾语。',
  },
  {
    wordId: 'antipathy',
    translation: '这位新经理对开放式布局的反感很明显，每次办公室重新布置时都是如此。',
    explanation:
      '空位与后面的 the open-plan layout 之间需要介词，构成“对某事物的反感”这一搭配；every time the office was rearranged 强调这种负面态度反复出现。anti-(相反) + path(感受) 构成 antipathy，常用 antipathy toward / for / against；antipathy 本身是名词，这里的介词槽位才使整句语法完整，empathy 虽可接同介词，却与 obvious 的负面语境相悖。',
  },
  {
    wordId: 'apathetic',
    translation: '组织者担心，在多年承诺未兑现之后，居民已对规划咨询变得冷漠。',
    explanation:
      'had become 之后需要形容词，补语 about the planning consultation 表明人们对某事务缺乏投入；after years of unfulfilled promises 提供“失望后不再关心”的因果线索。a-(无) + path(感受) + -etic(有…性质的) 即 apathetic，be apathetic about 是自然搭配；名词 antipathy 表示明确反感，比“冷漠、无动于衷”更强，也不符合 become 的系表结构。',
  },
  {
    wordId: 'pathology',
    translation: '一位病理学专科医生的第二意见证实，组织样本没有恶性病变。',
    explanation:
      '空位位于 in 之后，与 specialist 构成“某领域的专科医生”；tissue samples 与 malignancy 指向显微镜下判断疾病性质的专业。path(疾病) + -logy(研究) 即 pathology，specialist in pathology 与 pathology report 均为医学固定搭配；名词 empathy / sympathy / antipathy 与组织样本无关，apathetic 是形容词，不能填入学科领域。',
  },
];

const PATH_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '进入他人感受',
      gloss: 'em-(进入) + path：从对方内部体会其感受',
      hook: '共情是走进别人的情绪房间，而不是站在门外喊话',
      words: ['empathy'],
    },
    {
      sense: '与人共受',
      gloss: 'sym-(共同) + path：与对方分担同一种感受',
      hook: '同情是坐到对方身边，和他一起承受这段难受',
      words: ['sympathy'],
    },
    {
      sense: '相反与缺席的感受',
      gloss: 'anti- + path 是反向感受，a- + path 是没有感受',
      hook: '反感是心里竖墙，冷漠是心里不起波澜',
      words: ['antipathy', 'apathetic'],
    },
    {
      sense: '疾病的研究',
      gloss: 'pathos 的“痛苦/疾病”义进入医学：path + -logy',
      hook: '病理学把“生病”从模糊感受变成可研究的对象',
      words: ['pathology'],
    },
  ],
  memoryHook:
    'pathos「感受、痛苦」：path 是心里被触动的方向。empathy 进入对方感受，sympathy 与人同受，antipathy 感受相反，apathetic 根本没有感受，pathology 则从人的感受转向对疾病与痛苦的系统研究。',
  analogies: [
    'empathy 与 sympathy 都译作“共情/同情”，但动作不同：empathy 是进入，sympathy 是并肩；antipathy 是反向，apathetic 是空白。',
    'path 既是情绪词也是医学词：empathy / sympathy / antipathy / apathetic 讲人如何感受，pathology 讲身体如何出现并被研究。',
  ],
};

// ───────────────────────── luc（lūx, lūcis 光） ─────────────────────────

const LUC_WORDS: DraftWord[] = [
  {
    surface: 'lucid',
    pos: 'adj',
    cefr: 'C1',
    gloss: '清晰易懂的；头脑清醒的',
    decomposition: [
      { form: 'luc', lemma: 'lūx, lūcis（光）', type: 'root', lang: 'latin', coreImage: '光' },
      { form: 'id', lemma: '-idus', type: 'suffix', lang: 'latin', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'luc(光) + -id(具有…性质的)：像光一样照得清楚的 → 清晰易懂的；描述头脑则为清醒的',
    mnemonic:
      '一段 lucid explanation 就像黑屋拉上窗帘后突然打开灯：luc(光) 落进来，原本缠成一团的话立刻看得分明',
    examples: [
      {
        en: 'Her lucid account of the accident helped the investigators reconstruct the sequence of events.',
        zh: '她对事故清晰的描述帮助调查人员重建了事件经过。',
      },
    ],
    collocations: ['a lucid explanation', 'lucid prose', 'remain lucid'],
    synonyms: ['clear', 'intelligible', 'rational'],
    antonyms: ['obscure', 'confused'],
    cognates: ['translucent', 'elucidate', 'pellucid', 'lucidity'],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'translucent',
    pos: 'adj',
    cefr: 'C1',
    gloss: '半透明的；透光的',
    decomposition: [
      { form: 'trans', lemma: 'trans-', type: 'prefix', lang: 'latin', coreImage: '穿过·越过' },
      { form: 'luc', lemma: 'lūx, lūcis（光）', type: 'root', lang: 'latin', coreImage: '光' },
      { form: 'ent', lemma: '-ēns', type: 'suffix', lang: 'latin', coreImage: '正在…的' },
    ],
    morphemeGloss:
      'trans-(穿过) + luc(光) + -ent(正在…的)：光可以穿过去但不完全透明的 → 半透明的、透光的',
    mnemonic:
      'translucent 窗纸让 luc(光) trans(穿过)，却把窗外的细节柔化掉——光线过去了一半，画面也过去了一半',
    examples: [
      {
        en: 'The lamp is covered by a translucent shade that softens the glare without blocking the light.',
        zh: '这盏灯罩着一层半透明灯罩，柔化了刺眼光线却不会挡住光。',
      },
    ],
    collocations: ['translucent plastic', 'a translucent curtain', 'translucent skin'],
    synonyms: ['semi-transparent', 'light-permeable'],
    antonyms: ['opaque', 'impermeable to light'],
    cognates: ['lucid', 'elucidate', 'pellucid', 'lucidity'],
    frequencyRank: 19000,
    difficulty: 2,
  },
  {
    surface: 'elucidate',
    pos: 'v',
    cefr: 'C1',
    gloss: '阐明，解释清楚',
    decomposition: [
      { form: 'e', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·使显现' },
      { form: 'luc', lemma: 'lūx, lūcis（光）', type: 'root', lang: 'latin', coreImage: '光' },
      { form: 'idate', lemma: '-idāre', type: 'suffix', lang: 'latin', coreImage: '使成为…动词' },
    ],
    morphemeGloss:
      'e-(向外、使显现) + luc(光) + -idate(使…)：把原本藏在暗处的线索照出来 → 阐明、解释清楚',
    mnemonic:
      'elucidate 像把窗帘猛地拉开：e(向外) 的一束 luc(光) 打进昏暗房间，原先看不清的细节全都现身',
    examples: [
      {
        en: 'The witness statement elucidated why the delivery had arrived two days late.',
        zh: '证人陈述阐明了送货为何晚到两天。',
      },
    ],
    collocations: ['elucidate a point', 'elucidate the causes', 'seek to elucidate'],
    synonyms: ['clarify', 'explain', 'illuminate'],
    antonyms: ['obscure', 'confuse'],
    cognates: ['lucid', 'translucent', 'pellucid', 'lucidity'],
    frequencyRank: 21000,
    difficulty: 2,
  },
  {
    surface: 'pellucid',
    pos: 'adj',
    cefr: 'C2',
    gloss: '清澈的；浅显明了的',
    decomposition: [
      { form: 'pel', lemma: 'per-', type: 'prefix', lang: 'latin', coreImage: '贯穿·彻底' },
      { form: 'luc', lemma: 'lūx, lūcis（光）', type: 'root', lang: 'latin', coreImage: '光' },
      { form: 'id', lemma: '-idus', type: 'suffix', lang: 'latin', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'pel-(= per- 贯穿) + luc(光) + -id(具有…性质的)：光可以彻底穿过的 → 清澈的；用于文字即浅显明了的',
    mnemonic:
      'pellucid 是 pel(完全) + luc(光)：溪水没有一点杂质，光能一路穿过去，连水底的卵石都清楚可见',
    examples: [
      {
        en: 'The reviewer praised the essay’s pellucid style, which made a dense theory easy to follow.',
        zh: '审稿人称赞这篇文章文风清澈易懂，使艰深理论也容易理解。',
      },
    ],
    collocations: ['pellucid prose', 'pellucid water', 'a pellucid argument'],
    synonyms: ['limpid', 'lucid', 'transparent'],
    antonyms: ['opaque', 'turbid', 'obscure'],
    cognates: ['lucid', 'translucent', 'elucidate', 'lucidity'],
    frequencyRank: 30000,
    difficulty: 3,
  },
  {
    surface: 'lucidity',
    pos: 'n',
    cefr: 'C1',
    gloss: '清晰；清醒',
    decomposition: [
      { form: 'luc', lemma: 'lūx, lūcis（光）', type: 'root', lang: 'latin', coreImage: '光' },
      { form: 'id', lemma: '-idus', type: 'suffix', lang: 'latin', coreImage: '具有…性质的' },
      { form: 'ity', lemma: '-itās', type: 'suffix', lang: 'latin', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'luc(光) + -id(清晰的) + -ity(抽象名词)：清晰易懂或头脑清醒这一性质 → 清晰；清醒',
    mnemonic:
      'lucidity 是把“光”变成一个可测量的名词：luc(光) + id(清晰) + ity(性质)——逻辑像灯一样照到哪，哪就不再模糊',
    examples: [
      {
        en: 'The patient’s lucidity returned after the fever broke.',
        zh: '退烧后，病人的神志恢复了清醒。',
      },
    ],
    collocations: ['mental lucidity', 'lucidity of style', 'moment of lucidity'],
    synonyms: ['clarity', 'composure', 'rationality'],
    antonyms: ['confusion', 'opacity'],
    cognates: ['lucid', 'translucent', 'elucidate', 'pellucid'],
    frequencyRank: 23000,
    difficulty: 2,
  },
];

const LUC_CLOZE: DraftCloze[] = [
  {
    wordId: 'lucid',
    sentence:
      'Even after hours of questioning, the witness remained ______ and described each turn of the route.',
  },
  {
    wordId: 'translucent',
    sentence:
      'The greenhouse panels are ______ enough to diffuse direct sunlight while admitting most of it.',
  },
  {
    wordId: 'elucidate',
    sentence:
      'The report uses three case studies to ______ how poorly maintained drainage causes landslides.',
  },
  {
    wordId: 'pellucid',
    sentence:
      'The author’s ______ prose turns a technical argument into sentences a general reader can follow.',
  },
  {
    wordId: 'lucidity',
    sentence:
      'The reviewer attributed the memoir’s ______ to short sentences and an absence of sentimental digressions.',
  },
];

const LUC_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'lucid',
    translation: '即使盘问数小时后，证人仍保持清醒，并描述了路线的每一个转弯。',
    explanation:
      'remained 之后需要形容词，主语 witness 与 after hours of questioning 表明要评价其意识和表达状态；described each turn 提供可验证的细节，说明头脑清楚。luc(光) + -id(有…性质的) 即“像光一样清晰”的 lucid，remain lucid 可指神志清醒；translucent（半透明的）和 pellucid（浅显的）虽同根，却不能描述人的意识。',
  },
  {
    wordId: 'translucent',
    translation: '温室面板足够半透明，既散射直射阳光，又让大部分光线进入。',
    explanation:
      '空位修饰名词 panels，与 enough to diffuse ... while admitting 构成“光可以穿过但被柔化”的属性描述；greenhouse 与 sunlight 锁定采光材料。trans-(穿过) + luc(光) + -ent(正在…的) 正是 translucent，且比完全透明多了“漫射”的含义；lucid（清晰的）不能修饰材料，pellucid（彻底清澈的）也不能突出“散射直射光”的中间状态。',
  },
  {
    wordId: 'elucidate',
    translation: '报告用三个案例阐明维护不良的排水系统如何引发山体滑坡。',
    explanation:
      'uses three case studies to 之后需要动词，宾语 how ... causes landslides 是要说明清楚的因果关系。e-(向外、使显现) + luc(光) + -idate(使…) 构成 elucidate，elucidate how / why 是“阐明……如何发生”的正式表达；形容词 lucid 或名词 lucidity 不能填入不定式谓语位置。',
  },
  {
    wordId: 'pellucid',
    translation: '作者清澈的文风把技术论证变成普通读者也能读懂的句子。',
    explanation:
      '空位修饰名词 prose，且 turns a technical argument into ... a general reader can follow 要求描述语言的“通透”和易读；technical 与 general reader 形成难度反差。pel-(= per- 贯穿) + luc(光) + -id(有…性质的) 即 pellucid，常形容文风、水或论证浅显明了；translucent 用于材料透光，lucid 也可表清晰，但 pellucid 的 C2 语域与“technical argument 普及化”更贴切。',
  },
  {
    wordId: 'lucidity',
    translation: '审稿人把这部回忆录的清晰归因于短句和毫无多愁善感的离题。',
    explanation:
      '空位位于 the memoir’s 之后，需要抽象名词作 attributed ... to 的宾语，句子结构要求“这部作品具有某种特质”；short sentences 与 absence of digressions 是对其文字清楚的解释。luc(光) + -id(清晰的) + -ity(性质) 构成 lucidity，lucidity of style 与 mental lucidity 都是自然搭配；动词 elucidate 或形容词 lucid 不能被所有格修饰并作抽象名词。',
  },
];

const LUC_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '光照亮物体',
      gloss: 'trans- + luc：光穿过材料，仍留下光与影',
      hook: '半透明窗帘让光进入，却把外面的世界变得柔和',
      words: ['translucent'],
    },
    {
      sense: '光使暗处显现',
      gloss: 'e-(使显现) + luc：用光把隐藏的线索照亮',
      hook: '拉开窗帘，elucidate 让答案自己浮出来',
      words: ['elucidate', 'pellucid'],
    },
    {
      sense: '清晰的性质',
      gloss: 'luc + -id + -ity：光般清楚的属性',
      hook: '思路像灯一样照到哪里，哪里就没有阴影',
      words: ['lucid', 'lucidity'],
    },
  ],
  memoryHook:
    'lūx, lūcis「光」：luc 是开灯。光穿过是 translucent，照亮暗处是 elucidate，彻底穿过的清澈是 pellucid，照得清楚是 lucid，照清楚这一性质是 lucidity。',
  analogies: [
    'lucid 与 pellucid 都表示“清楚”：lucid 像一盏灯把重点照亮，pellucid 像清澈溪水让底下的东西毫无遮拦。',
    'translucent 与 elucidate 从相反方向使用 luc：translucent 让光穿过物体，elucidate 用光去照出原本看不见的事物。',
  ],
};

// ───────────────────────── bio（bios 生命） ─────────────────────────

const BIO_WORDS: DraftWord[] = [
  {
    surface: 'biology',
    pos: 'n',
    cefr: 'B2',
    gloss: '生物学；生命科学',
    decomposition: [
      { form: 'bio', lemma: 'βίος（生命）', type: 'root', lang: 'greek', coreImage: '生命·活物' },
      { form: 'o', lemma: '-ο-', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'logy', lemma: '-λογία', type: 'suffix', lang: 'greek', coreImage: '学科·研究' },
    ],
    morphemeGloss:
      'bio(生命) + -o-(连接) + -logy(研究)：研究生命与生物的学科 → 生物学',
    mnemonic:
      'biology 就是给 bio(生命) 建一本说明书：从细胞、基因到生态系统，所有“活着的东西”都归这门学科管',
    examples: [
      {
        en: 'The marine biology programme combines fieldwork with laboratory analysis.',
        zh: '海洋生物学项目把野外考察与实验室分析结合起来。',
      },
    ],
    collocations: ['study biology', 'marine biology', 'molecular biology'],
    synonyms: ['life science', 'the science of living things'],
    cognates: ['biography', 'antibiotic', 'microbiology', 'symbiotic'],
    irregularities: [
      'root-teaching-required：biology 是 bio 根最贴近 B2 学生的锚点——bio(生命) + -logy(研究) 直接给出“研究生命的学科”，随后 biography(记录生命经历)、antibiotic(抵抗活体微生物)、microbiology(研究微小生命) 与 symbiotic(共同生活的) 都可回到“什么在活、如何活”这条主线。',
      '范围提醒：biology 不只背单词，它既包括分子与细胞层面的“生”，也包括生态与行为层面的“活”；教学时用“所有活着的东西”统摄，不与单个专业方向混淆。',
    ],
    frequencyRank: 5000,
    difficulty: 1,
  },
  {
    surface: 'biography',
    pos: 'n',
    cefr: 'B2',
    gloss: '传记；生平记录',
    decomposition: [
      { form: 'bio', lemma: 'βίος（生命、生平）', type: 'root', lang: 'greek', coreImage: '生命·活物' },
      { form: 'graph', lemma: '-γραφία', type: 'suffix', lang: 'greek', coreImage: '书写·记录' },
      { form: 'y', lemma: '-ία', type: 'suffix', lang: 'greek', coreImage: '抽象名词' },
    ],
    morphemeGloss:
      'bio(生命、生平) + -graph(书写) + -y(名词)：把一个人的生平写下来 → 传记',
    mnemonic:
      'biography 是 bio(生) 加 graph(写)：不是把人解剖成基因，而是把他的日子一页页写给别人看',
    examples: [
      {
        en: 'The new biography draws on private letters to explain the scientist’s early doubts.',
        zh: '这部新传记利用私人信件来解释这位科学家早年的疑虑。',
      },
    ],
    collocations: ['write a biography', 'an authorized biography', 'a biography of Darwin'],
    synonyms: ['life story', 'profile'],
    antonyms: ['autobiography'],
    cognates: ['biology', 'antibiotic', 'microbiology', 'symbiotic'],
    irregularities: [
      'root-teaching-required：biography 是 bio 根最适合 B2 学生的锚点——bio(生平) + graph(写) 把“传记”还原成“记录一生”，与 autobiography(自己写自己) 形成直接对照，也能让 biology(研究生命) 与 microbiology(研究微小生命) 共用“生命”这一核心意象。',
      '词源与词性：biography 的 bio- 取“生平”而非抽象“生命”，是名词；自传 autobiography 则由 auto-(自己) 加 biography 构成，教学时可作对照，但不在本组台账内。',
    ],
    frequencyRank: 9000,
    difficulty: 1,
  },
  {
    surface: 'antibiotic',
    pos: 'n',
    cefr: 'B2',
    gloss: '抗生素',
    decomposition: [
      { form: 'anti', lemma: 'ἀντί-', type: 'prefix', lang: 'greek', coreImage: '相反·对抗' },
      { form: 'bio', lemma: 'βίος（生命、活物）', type: 'root', lang: 'greek', coreImage: '生命·活物' },
      { form: 'tic', lemma: '-τικός', type: 'suffix', lang: 'greek', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'anti-(对抗) + bio(活的微生物) + -tic(与…有关的)：对抗活体病原微生物的物质 → 抗生素',
    mnemonic:
      'antibiotic 像给体内派去 anti(对抗) 敌人的巡逻队：它专门对付那些坏 bio(活物)，却尽量放过人体自己的细胞',
    examples: [
      {
        en: 'Doctors urged patients to finish the course of antibiotics rather than stop when they felt better.',
        zh: '医生敦促患者完成抗生素疗程，而不是在感觉好转时就停药。',
      },
    ],
    collocations: ['take antibiotics', 'broad-spectrum antibiotics', 'prescribe an antibiotic'],
    synonyms: ['antimicrobial drug', 'antibacterial medication'],
    antonyms: ['placebo'],
    cognates: ['biology', 'biography', 'microbiology', 'symbiotic'],
    irregularities: [
      'root-teaching-required：antibiotic 是 bio 根的 B2 锚点——anti-(对抗) + bio(活体微生物) 直接讲“杀死坏的活物”，能让学生把“bio=活”从 biology(研究生命)、biography(记录生平) 迁移到医药语境，并为 microbiology(微小生命) 与 symbiotic(共同生活) 预留接口。',
      '语义边界：antibiotic 抗的是细菌等微生物，不是所有病毒；bio- 在这里取“活的微生物”这一窄义，教学时不要泛化成“杀死一切活物”。',
    ],
    frequencyRank: 8500,
    difficulty: 1,
  },
  {
    surface: 'microbiology',
    pos: 'n',
    cefr: 'C1',
    gloss: '微生物学',
    decomposition: [
      { form: 'micro', lemma: 'μικρό-', type: 'prefix', lang: 'greek', coreImage: '微小' },
      { form: 'bio', lemma: 'βίος（生命、活物）', type: 'root', lang: 'greek', coreImage: '生命·活物' },
      { form: 'o', lemma: '-ο-', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'logy', lemma: '-λογία', type: 'suffix', lang: 'greek', coreImage: '学科·研究' },
    ],
    morphemeGloss:
      'micro-(微小) + bio(生命、活物) + -o-(连接) + -logy(研究)：研究微小活体的学科 → 微生物学',
    mnemonic:
      'microbiology 把显微镜装到 biology 前面：micro(小) + bio(生命) + logy(学)——肉眼看不见，却满是活着的东西',
    examples: [
      {
        en: 'The microbiology lab cultures bacteria from water samples collected near the harbour.',
        zh: '微生物学实验室对从港口附近采集的水样中的细菌进行培养。',
      },
    ],
    collocations: ['a microbiology laboratory', 'environmental microbiology', 'study microbiology'],
    synonyms: ['study of microorganisms'],
    cognates: ['biology', 'biography', 'antibiotic', 'symbiotic'],
    frequencyRank: 23000,
    difficulty: 3,
  },
  {
    surface: 'symbiotic',
    pos: 'adj',
    cefr: 'C1',
    gloss: '共生的；互惠的',
    decomposition: [
      { form: 'sym', lemma: 'σύν-', type: 'prefix', lang: 'greek', coreImage: '共同·一起' },
      { form: 'bio', lemma: 'βίος（生命、生活）', type: 'root', lang: 'greek', coreImage: '生命·活物' },
      { form: 'tic', lemma: '-τικός', type: 'suffix', lang: 'greek', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'sym-(共同) + bio(生命、生活) + -tic(与…有关的)：一起生活并相互影响的 → 共生的；引申为互惠的',
    mnemonic:
      'symbiotic 是 sym(一起) + bio(生命)：小丑鱼住在海葵里，海葵给它挡敌，它给海葵引来食物——两条命绑在一起过日子',
    examples: [
      {
        en: 'The reef depends on a symbiotic relationship between coral polyps and microscopic algae.',
        zh: '珊瑚礁依赖珊瑚虫与微小藻类之间的共生关系。',
      },
    ],
    collocations: ['a symbiotic relationship', 'symbiotic organisms', 'symbiotic partnership'],
    synonyms: ['mutualistic', 'interdependent', 'cooperative'],
    antonyms: ['parasitic', 'competitive'],
    cognates: ['biology', 'biography', 'antibiotic', 'microbiology'],
    frequencyRank: 21000,
    difficulty: 2,
  },
];

const BIO_CLOZE: DraftCloze[] = [
  {
    wordId: 'biology',
    sentence:
      'Her interest in ______ began when she collected pond samples and watched tiny organisms under a lens.',
  },
  {
    wordId: 'biography',
    sentence:
      'The ______ draws on family archives to show how a childhood illness shaped the composer’s habits.',
  },
  {
    wordId: 'antibiotic',
    sentence:
      'Because the infection was bacterial rather than viral, the physician prescribed a single ______.',
  },
  {
    wordId: 'microbiology',
    sentence:
      'The graduate programme in ______ trains students to identify pathogens and study resistance to common drugs.',
  },
  {
    wordId: 'symbiotic',
    sentence:
      'Gardeners sometimes describe beans and peas as a ______ pairing because one enriches the soil for the other.',
  },
];

const BIO_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'biology',
    translation: '她对生物学的兴趣始于采集池塘样本，并在透镜下观察微小生物。',
    explanation:
      'in 之后需要表示学科的名词，与 interest 和 collected pond samples / watched organisms 形成“观察活物产生学科兴趣”的线索。bio(生命) + -o-(连接) + -logy(研究) 构成 biology，study biology 与 interest in biology 都是固定搭配；microbiology 也可接兴趣，但题目只提示池塘微小生物的一般观察，尚未限定“微生物学”这一分支。',
  },
  {
    wordId: 'biography',
    translation: '这部传记利用家庭档案，展示了童年疾病如何塑造这位作曲家的习惯。',
    explanation:
      'The 之后需要单数名词作句子主语，后接 draws on family archives，说明这是对某人生活的书面记录；shows how a childhood illness shaped ... 展示了生平内容。bio(生平) + -graph(写) + -y(名词) 构成 biography，a biography of ... 与 family archives 天然匹配；biology（生物学）研究生命而非个人档案。',
  },
  {
    wordId: 'antibiotic',
    translation: '因为感染是细菌性的而非病毒性的，医生开了一种抗生素。',
    explanation:
      'a single 之后需要单数名词作 prescribed 的宾语，bacterial rather than viral 与 infection 限定要开的是抗细菌药物。anti-(对抗) + bio(活的微生物) + -tic(与…有关的) 构成 antibiotic，prescribe an antibiotic 是医学固定搭配；biology 是学科名词，microbiology 是研究领域，二者不能被 prescribe。',
  },
  {
    wordId: 'microbiology',
    translation: '微生物学研究生课程训练学生识别病原体并研究抗生素耐药性。',
    explanation:
      'The graduate programme in 之后需要学科名词，与 identify pathogens 和 antibiotic resistance 锁定“研究微小生物与病原体”的专业方向。micro-(微小) + bio(生命) + -logy(研究) 即 microbiology；biology 虽是上位学科，却不能与“识别病原体”这一微观、医学化训练范围完全对应，故唯一答案为 microbiology。',
  },
  {
    wordId: 'symbiotic',
    translation: '园丁有时把豆类和豌豆描述为共生组合，因为一种会为另一种改良土壤。',
    explanation:
      '空位修饰 pairing，且 because 从句给出双方互相受益的解释，需要表示“共同生活且互利”的形容词。sym-(共同) + bio(生命、生活) + -tic(与…有关的) 构成 symbiotic，symbiotic relationship / pairing 是自然搭配；antibiotic（抗生素的）虽含 bio-，却表示“对抗微生物”，与“互相滋养”的语境相反。',
  },
];

const BIO_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '研究活着的东西',
      gloss: 'bio + -logy：把生命当作可研究的对象',
      hook: 'biology 是生命科学的总目录，microbiology 把目录翻到显微镜页',
      words: ['biology', 'microbiology'],
    },
    {
      sense: '记录一个人的生命',
      gloss: 'bio + -graph：把生平写成文本',
      hook: '传记不是标本，而是把一个人的日子连成故事',
      words: ['biography'],
    },
    {
      sense: '与活物对抗',
      gloss: 'anti- + bio：对抗有害的活体微生物',
      hook: '抗生素是身体里的 anti(敌我识别) 药，只打坏 bio(活物)',
      words: ['antibiotic'],
    },
    {
      sense: '共同生活',
      gloss: 'sym- + bio：多个生命体一起生活并相互影响',
      hook: '小丑鱼和海葵把两条命过成一家，正是 symbiotic',
      words: ['symbiotic'],
    },
  ],
  memoryHook:
    'bios「生命、活物」：bio 是“活”。研究活是 biology，写活是 biography，对抗坏活物是 antibiotic，研究小活物是 microbiology，一起活着是 symbiotic。',
  analogies: [
    'biology 与 microbiology 是尺度之别：前者研究生命的普遍规律，后者把 micro-(微小) 装到镜头前，研究看不见的活物。',
    'biography 与 biology 共用 bio，却走向不同方向：biography 写一个人的生平，biology 研究所有生命的规律。',
  ],
};

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-11',
  drafts: [
    {
      rootId: 'phon',
      words: PHON_WORDS,
      cloze: PHON_CLOZE,
      clozeNotes: PHON_CLOZE_NOTES,
      rootMemory: PHON_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
      },
    },
    {
      rootId: 'chron',
      words: CHRON_WORDS,
      cloze: CHRON_CLOZE,
      clozeNotes: CHRON_CLOZE_NOTES,
      rootMemory: CHRON_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
      },
    },
    {
      rootId: 'path',
      words: PATH_WORDS,
      cloze: PATH_CLOZE,
      clozeNotes: PATH_CLOZE_NOTES,
      rootMemory: PATH_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
      },
    },
    {
      rootId: 'luc',
      words: LUC_WORDS,
      cloze: LUC_CLOZE,
      clozeNotes: LUC_CLOZE_NOTES,
      rootMemory: LUC_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
      },
    },
    {
      rootId: 'bio',
      words: BIO_WORDS,
      cloze: BIO_CLOZE,
      clozeNotes: BIO_CLOZE_NOTES,
      rootMemory: BIO_ROOT_MEMORY,
      semanticProvenance: {
        draftedBy: 'claude-draft@M4',
        draftedAt: '2026-12-02',
        note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
      },
    },
  ],
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-2 组起草：phon/chron/path/luc/bio',
};
