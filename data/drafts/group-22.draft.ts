import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-4 组草稿 group-22：
 * crypt（κρύπτω / κρυπτός 隐藏·秘密）· color（Latin color 色彩·染色）·
 * gyr（γῦρος / γυρός 圆环·旋环）· pand（pando / pansus / passus 摊开·铺展）·
 * sema（σῆμα 标志·征象）。
 *
 * 硬边界（coreImage / 同形异义分流）：
 * - crypt=隐藏·秘密（κρύπτω / κρυπτός）：crypt 作名词特指「地下墓室、墓穴」
 *   （名词形取自 κρυπτή「藏起来的地方」），不是泛义地下室（泛义用 basement）；
 *   cryptography（把信息藏起来的书写）与 cryptology（编制 + 破译并重的总学科）分层教学；
 *   cryptomnesia=藏在意识之外的记忆被当成新念头浮现（与 déjà vu 方向相反：一个把旧的当新的，
 *   一个把新的当旧的），例句按此如实描写。
 * - color=色彩·染色（Latin color）：与 group-20 的 chro（χρῶμα，Greek 颜色根）同义不同源，
 *   chromatic / monochrome / chrome / chromium / achromatic 不入本根 cognates，
 *   本根 5 词只收 color 家族。
 * - gyr=圆环·旋环（γῦρος / γυρός）：与 group-20 cycl（κύκλος 圆环·循环）同为「环」意象但不同根，
 *   互不列 cognates；gyrus 是解剖学术语「脑回」（脑皮层卷绕出的褶皱），例句按解剖事实描写。
 * - pand=摊开·铺展（pando / pansus / passus）：完成分词 passus 与 pati 根
 *   （patior / passus，受苦·隐忍，order 171）同形异源，互不收词、互不列 cognates；
 *   -pand- / -pans- 与 -pend-（pendere 悬挂·花费，如 520 池内 expense / pendulum）
 *   近形不同根，也不互列。
 * - sema=标志·征象（σῆμα）：词面呈 -sem- / -sema- / -semio-，均为 σῆμα 的变体；
 *   aposematic=动物以醒目体色作「离我远点」的警戒标志（警戒色），例句按生物学事实；
 *   semasiology（词义学，聚焦单个词的义项）与 semantics（语义学，词句篇章总学科）近义但更冷僻，
 *   gloss 分开。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行（lines 846–875）。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 520 词（data/batches/index.ts 的 ALL_WORDS）∪ 本组 25 词；
 * 越池即 error。520 池内无本组五根的直系同根词，故本组各根的 cognates 即本根 5 词
 * （每词列其余 4 词），不向池内借用近义异根词（cycl / chro / pend / pati 家族）。
 */

// ─────────────────────────── crypt（κρύπτω / κρυπτός 隐藏·秘密） ───────────────────────────
// 硬边界：crypt 作名词是具体的地下墓室（κρυπτή），cryptography 是「藏信息的书写」，
// cryptology 是含编制与破译的总学科，cryptomnesia 是「藏起来的记忆」；四者同根不同层。

const CRYPT_COGNATES = ['crypt', 'cryptic', 'cryptography', 'cryptomnesia', 'cryptology'] as const;

const CRYPT_WORDS: DraftWord[] = [
  {
    surface: 'crypt',
    pos: 'n',
    cefr: 'C1',
    gloss: '（教堂或墓地的）地下墓室，墓穴',
    decomposition: [
      { form: 'crypt', lemma: 'κρύπτω / κρυπτός', type: 'root', lang: 'greek', coreImage: '隐藏·秘密' },
    ],
    morphemeGloss:
      'crypt(隐藏，κρύπτω；名词形取自 κρυπτή「藏起来的地方」)：被藏进地下的那间屋子 → 地下墓室，墓穴',
    mnemonic:
      '参观古教堂时导游掀开活板门，冷风从下面的石室涌上来——被 κρύπτω 藏在地砖底下的那间屋子，就是 crypt',
    examples: [
      {
        en: 'The archaeologists photographed the frescoed walls of a Roman crypt beneath the ruined chapel.',
        zh: '考古学家拍摄了废弃小教堂下方一座罗马地下墓室里绘有壁画的墙壁。',
      },
    ],
    collocations: ['a Roman crypt', 'the family crypt', 'buried in the crypt'],
    synonyms: ['vault', 'burial chamber', 'underground tomb'],
    cognates: CRYPT_COGNATES.filter((s) => s !== 'crypt'),
    irregularities: [
      '词义收窄：crypt 源自希腊 κρυπτή「隐藏之处」，经拉丁 crypta 进入英语后专指教堂或墓地地下的墓室，不是泛指任何地下室（泛义地下室用 basement）；本台账取「地下墓室、墓穴」义。',
      '近形分层：cryptography / cryptology 的 crypto- 是「秘密、隐藏」义素，crypt 作名词是具体的石室；课堂上先分清「地方」与「学问」。',
    ],
    frequencyRank: 35000,
    difficulty: 2,
  },
  {
    surface: 'cryptic',
    pos: 'adj',
    cefr: 'B2',
    gloss: '神秘的，晦涩难懂的（把意思藏起来不明说）',
    decomposition: [
      { form: 'crypt', lemma: 'κρύπτω / κρυπτός', type: 'root', lang: 'greek', coreImage: '隐藏·秘密' },
      { form: 'ic', lemma: '-ικός', type: 'suffix', lang: 'greek', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'crypt(隐藏) + -ic(具有…性质的)：把真正意思藏起来、不直接说破的 → 神秘的，晦涩难懂的',
    mnemonic:
      '老板只回了三个字「老规矩」，既不说地点也不说时间——这句 crypt(藏起来) 的话全靠猜，写得这么 cryptic 的邀请，客人只能赌一把',
    examples: [
      {
        en: 'Her text message was cryptic: “Bring the blue folder, and don’t tell Daniel.”',
        zh: '她发来的短信很神秘：“带上蓝色文件夹，别告诉丹尼尔。”',
      },
    ],
    collocations: ['a cryptic message', 'a cryptic smile', 'leave a cryptic remark'],
    synonyms: ['mysterious', 'enigmatic', 'obscure'],
    antonyms: ['straightforward', 'explicit'],
    cognates: CRYPT_COGNATES.filter((s) => s !== 'cryptic'),
    irregularities: [
      'root-teaching-required：cryptic 是 κρύπτω 隐藏根 B2 入口——crypt(隐藏) + -ic(具有…性质的) 把「晦涩」还原成「把意思藏起来」，学生由此先立 crypt = 藏，再进 cryptography(把信息藏起来的书写) / cryptology(研究如何藏与如何破的学科) 都沿同一条「藏」的主线。',
      '语用褒贬：cryptic 常带轻微不满（对方本可说清却不说破），也可中性描述刻意留白的线索；与 mysterious（更多令人好奇）相比，cryptic 更强调「藏」这一动作。',
    ],
    frequencyRank: 15000,
    difficulty: 1,
  },
  {
    surface: 'cryptography',
    pos: 'n',
    cefr: 'C1',
    gloss: '密码学；密码编写与加密技术',
    decomposition: [
      { form: 'crypt', lemma: 'κρύπτω / κρυπτός', type: 'root', lang: 'greek', coreImage: '隐藏·秘密' },
      { form: 'o', lemma: '-o-（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'graphy', lemma: '-γραφία', type: 'suffix', lang: 'greek', coreImage: '书写·记录' },
    ],
    morphemeGloss:
      'crypt(隐藏、秘密) + -o-(连接元音) + -graphy(书写、记录)：把信息藏起来的书写方式 → 密码编写与加密；系统研究与应用即密码学',
    mnemonic:
      '写暗信时把每个字母往后挪三位，A 变成 D：外人拿到纸 crypt(藏起来的) 看不懂，收信人往回挪又读懂——这种「藏起来写」的手艺，就是 cryptography',
    examples: [
      {
        en: 'Modern cryptography scrambles a bank transfer so that only the holder of the key can read it.',
        zh: '现代密码学会打乱银行转账信息，只有持有密钥的人才能读懂。',
      },
    ],
    collocations: ['modern cryptography', 'public-key cryptography', 'applied cryptography'],
    synonyms: ['code-making', 'secret writing', 'encryption practice'],
    cognates: CRYPT_COGNATES.filter((s) => s !== 'cryptography'),
    irregularities: [
      '与 cryptology 分层：cryptography 只管「写密码、传密码」（加密与解密的技术），cryptology 是包含 cryptography 与 cryptanalysis（破译）的总学科；课堂上用「造锁的手艺」与「研究锁与撬锁的学问」分开。',
      '词面注记：-graphy 在此是「书写」后缀，与书写根 graph 家族同形；本词只标 1 个根 crypt，graphy 作后缀处理，不与 graph 根互串。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'cryptomnesia',
    pos: 'n',
    cefr: 'C1',
    gloss: '既视记忆，虚假记忆（把旧记忆误当成自己原创的新念头）',
    decomposition: [
      { form: 'crypt', lemma: 'κρύπτω / κρυπτός', type: 'root', lang: 'greek', coreImage: '隐藏·秘密' },
      { form: 'o', lemma: '-o-（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'mnesia', lemma: '-μνησία（记忆名词尾）', type: 'suffix', lang: 'greek', coreImage: '记忆' },
    ],
    morphemeGloss:
      'crypt(隐藏) + -o- + -mnesia(记忆，同 amnesia)：藏在意识之外的记忆被当成新念头浮现 → 既视记忆，误以为自己原创的虚假记忆',
    mnemonic:
      '作曲人发誓那段副歌是自己洗澡时哼出来的，直到母亲翻出他五岁时看过的动画录像带——藏在 crypt(暗处) 的旧 mnesia(记忆) 冒充了新灵感，这就是 cryptomnesia',
    examples: [
      {
        en: 'The novelist was accused of theft until a diary showed the plot was a cryptomnesia from a book she had read at sixteen.',
        zh: '这位小说家被指控剽窃，直到一本日记证明那个情节是她在十六岁读过的一本书留下的既视记忆。',
      },
    ],
    collocations: ['a case of cryptomnesia', 'suspected cryptomnesia', 'cryptomnesia in creative work'],
    synonyms: ['hidden memory', 'source amnesia', 'false recollection'],
    cognates: CRYPT_COGNATES.filter((s) => s !== 'cryptomnesia'),
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中 κρύπτω「隐藏」义行，本词由 Claude 依 originForm κρύπτω / κρυπτός 补，词源引文待证据层核验。',
      '术语说明：cryptomnesia 字面「隐藏的记忆」，心理学中指遗忘信息来源、把旧记忆当作新想法的现象；与既视感 déjà vu（把新事误认成经历过）方向相反——一个把旧的当新的，一个把新的当旧的。',
    ],
    frequencyRank: 200000,
    difficulty: 3,
  },
  {
    surface: 'cryptology',
    pos: 'n',
    cefr: 'C1',
    gloss: '密码学总学科（密码编制与密码破译并重的研究领域）',
    decomposition: [
      { form: 'crypt', lemma: 'κρύπτω / κρυπτός', type: 'root', lang: 'greek', coreImage: '隐藏·秘密' },
      { form: 'o', lemma: '-o-（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'logy', lemma: '-λογία', type: 'suffix', lang: 'greek', coreImage: '学科·论述' },
    ],
    morphemeGloss:
      'crypt(隐藏、秘密) + -o- + -logy(学科)：把「如何藏住信息、如何破开别人藏的信息」当作对象研究 → 密码学（编制与破译并重的总学科）',
    mnemonic:
      'cryptography 是造锁匠的手艺，cryptology 是开锁学校：既教怎么把门 crypt(藏好)，也教怎么撬开别人的锁，一门课两头都学',
    examples: [
      {
        en: 'A degree in cryptology covers both designing ciphers and breaking the ones rivals have designed.',
        zh: '密码学学位既涵盖设计密码，也涵盖破译对手设计出的密码。',
      },
    ],
    collocations: ['a degree in cryptology', 'military cryptology', 'the history of cryptology'],
    synonyms: ['the science of codes', 'code and cipher studies'],
    cognates: CRYPT_COGNATES.filter((s) => s !== 'cryptology'),
    irregularities: [
      '与 cryptography 的分工：cryptology 是总称（编制 + 破译），cryptography 是其中一个分支（编制与使用密码）；英语日常里两者常被混用，教学以「总学科 vs 加密技术」为准。',
      '近形学科：-logy 是学科尾，cryptology 与 biology / geology 同尾；本词唯一根是 crypt，-o- 只是连接元音。',
    ],
    frequencyRank: 40000,
    difficulty: 2,
  },
];

const CRYPT_CLOZE: DraftCloze[] = [
  {
    wordId: 'crypt',
    sentence: 'Visitors descended into the ____ beneath the old church, where the family tombs had lain for centuries.',
  },
  {
    wordId: 'cryptic',
    sentence: 'The director left a ____ note that named no place and gave no time, so the team had to guess the meeting point.',
  },
  {
    wordId: 'cryptography',
    sentence: 'Without ____, the messages the spies exchange would arrive as plain text that any eavesdropper could read.',
  },
  {
    wordId: 'cryptomnesia',
    sentence: 'The songwriter faced a plagiarism claim, but the melody turned out to be a ____ he had absorbed from a film as a child.',
  },
  {
    wordId: 'cryptology',
    sentence: 'The course on ____ teaches students both how to build unbreakable codes and how to crack the codes of others.',
  },
];

const CRYPT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'crypt',
    translation: '游客们走进古老教堂下方的墓室，这个家族的棺木已经在那里安放了几个世纪。',
    explanation:
      '空位在 the 与 beneath the old church 之间，是单数名词作 descended into 的宾语；family tombs 与 for centuries 说明它是一处安放棺木的地下石室，beneath the old church 直接给出「藏在教堂地底」的方位。crypt(隐藏，κρύπτω；名词取自 κρυπτή「藏起来的地方」) 正是被藏进地下的屋子，故选 crypt；cryptography、cryptology 是抽象学科，不能在教堂下方容纳棺木，cryptomnesia 是心理现象，同样不是可走进的地点，三者词性虽同却被语境一一排除。',
  },
  {
    wordId: 'cryptic',
    translation: '导演留下一张晦涩的纸条，既没写地点也没给时间，于是团队只能猜测见面的地点。',
    explanation:
      'a ______ note 中空位是前置形容词修饰 note；named no place and gave no time 说明纸条故意不说清，had to guess 强调信息被藏起、必须推断；The director 指片场沟通场景。crypt(隐藏) + -ic(具有…性质的) 即「把真正意思藏起来、不直接说破的」，故选 cryptic；本根其余四词均为名词，不能放在 note 之前作定语，词性隔离即唯一。',
  },
  {
    wordId: 'cryptography',
    translation: '如果没有密码技术，间谍交换的每一条消息都会以任何窃听者都能读懂的明文送达。',
    explanation:
      'Without ______ 与 would arrive as plain text 构成「没有它就会暴露」的对照，the messages the spies exchange 锁定保密通信场景；plain text 对照的正是把内容藏起来的加密书写。crypt(隐藏) + graphy(书写) 即「把信息藏起来的书写」，故选 cryptography；cryptology 虽是近义学科，但句中谈的是让消息不以明文送达的具体加密做法，而不是同时研究破译的总学科，crypt 是地点、cryptomnesia 是记忆现象，均不能被 Without 支配来保护消息。',
  },
  {
    wordId: 'cryptomnesia',
    translation: '这位词曲作者面临剽窃指控，但那段旋律其实是一种既视记忆——他小时候从一部电影里吸收过来的。',
    explanation:
      'turned out to be a ______ 中空位是单数名词作表语，he had absorbed from a film as a child 说明这个「记忆」早就存在却未被记起来源；plagiarism claim 与 melody 把语境锁定在创作归属纠纷。crypt(隐藏) + mnesia(记忆) 即「藏起来的记忆」，故选 cryptomnesia；crypt 是具体的墓室，cryptography 与 cryptology 是学科，都不能解释一段童年吸收的旋律，词性相同但语义抓手完全不同。',
  },
  {
    wordId: 'cryptology',
    translation: '这门密码学课程既教学生如何造出打不破的密码，也教他们如何破解别人造出的密码。',
    explanation:
      'The course on ______ 中空位是介词 on 后的学科名词，both...and... 并列的两项——build unbreakable codes（编制密码）与 crack the codes of others（破译密码）——说明这门学问两头都管。crypt(隐藏) + logy(学科) 即把「如何藏与如何破」当作对象研究，故选 cryptology；cryptography 只覆盖编制与使用密码的前一半，无法涵盖「crack the codes of others」，crypt 是地点名词、cryptomnesia 是心理现象，都不可能成为一门课程的名称。',
  },
];

const CRYPT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '藏进地下的屋子',
      gloss: 'crypt 本身：被藏在地砖之下的石室',
      hook: '导游掀开活板门、冷风涌上来的那间墓室',
      words: ['crypt'],
    },
    {
      sense: '把意思藏起来',
      gloss: 'crypt + -ic(具有…性质的)：不明说、留待推断的表达',
      hook: '老板只回「老规矩」三个字的那条消息',
      words: ['cryptic'],
    },
    {
      sense: '藏起信息的书写',
      gloss: 'crypt + -o- + -graphy(书写)：把内容加密的写法',
      hook: '每个字母往后挪三位的那封暗信',
      words: ['cryptography'],
    },
    {
      sense: '藏在意识外的记忆',
      gloss: 'crypt + -o- + -mnesia(记忆)：旧记忆冒充新念头',
      hook: '翻出五岁动画录像带才想起旋律出处的作曲人',
      words: ['cryptomnesia'],
    },
    {
      sense: '研究藏与破的学科',
      gloss: 'crypt + -o- + -logy(学科)：编制加破译的总学问',
      hook: '既教造锁也教撬锁的那所学校',
      words: ['cryptology'],
    },
  ],
  memoryHook:
    'κρύπτω「隐藏、秘密」：crypt 是「藏」——藏在地底的石室是 crypt，把意思藏起来是 cryptic，把信息藏起来的书写是 cryptography，藏在意识外的记忆是 cryptomnesia，研究藏与破的学科是 cryptology；五个词都在回答：藏在哪里、藏住了什么。',
  analogies: [
    'cryptography 与 cryptology 一术一学：cryptography 是把信息 crypt 进密文里的具体手艺，cryptology 是把手艺连同破译一起放进教室的总学科；一个造锁，一个研究锁与撬锁。',
    'crypt 与 cryptomnesia 是 crypt 的两个「藏处」：crypt 把人藏进地下的石室，cryptomnesia 把旧记忆藏进意识之外；一个藏身体，一个藏念头。',
  ],
};

// ─────────────────────────── color（Latin color 色彩·染色） ───────────────────────────
// 硬边界：与 group-20 chro（χρῶμα，Greek 颜色根）同义不同源——chromatic / monochrome /
// chrome / chromium / achromatic 属 chro 根，不入本根 cognates；本根只收 color 家族。

const COLOR_COGNATES = ['color', 'multicolor', 'discolor', 'colorful', 'colorless'] as const;

const COLOR_WORDS: DraftWord[] = [
  {
    surface: 'color',
    pos: 'n',
    cefr: 'B2',
    gloss: '颜色，色彩；（物体呈现的）色调',
    decomposition: [
      { form: 'color', lemma: 'color', type: 'root', lang: 'latin', coreImage: '色彩·染色' },
    ],
    morphemeGloss:
      'color(颜色、色彩，拉丁 color)：物体反射到眼里、能被叫出名字的那一层外观 → 颜色，色彩',
    mnemonic:
      '儿童蜡笔盒的标签一个个排开，红色那支就写着 color 的名字——把看得见的色调写在纸上供人挑选，这层外观就是 color',
    examples: [
      {
        en: 'The painter mixed a warm autumn color by adding a single drop of red to the ochre.',
        zh: '画家往赭石里加了一滴红，调出一种温暖的秋日色彩。',
      },
    ],
    collocations: ['a bright color', 'the color of the sky', 'printed in full color'],
    synonyms: ['hue', 'shade', 'tint'],
    cognates: COLOR_COGNATES.filter((s) => s !== 'color'),
    irregularities: [
      'root-teaching-required：color 是拉丁 color 色彩根 B2 入口——词本身就是根，学生由此先立 color = 色，再进 multicolor(多色) / discolor(掉色) / colorful(色彩丰富) / colorless(无色) 都是同一个 color 加方向；它与 group-20 chro(χρῶμα 希腊颜色根) 同义不同源，互不列 cognate。',
      '台账 origin=claude-fallback：机械池缺基词 color，本词由 Claude 依 originForm color 补；台账 CEFR=B2 为起草期估计（color 常被归入更基础级别），按契约保留台账值，不静默改写。',
    ],
    frequencyRank: 400,
    difficulty: 1,
  },
  {
    surface: 'multicolor',
    pos: 'adj',
    cefr: 'C1',
    gloss: '多色的，由多种不同颜色拼成的',
    decomposition: [
      { form: 'multi', lemma: 'multus', type: 'prefix', lang: 'latin', coreImage: '众多·多样' },
      { form: 'color', lemma: 'color', type: 'root', lang: 'latin', coreImage: '色彩·染色' },
    ],
    morphemeGloss:
      'multi-(众多) + color(颜色)：由好几种可分辨的不同颜色拼在一起的 → 多色的',
    mnemonic:
      '地铁口卖的风车每片扇叶一种 color，转起来红橙黄绿一起扑面——multi(好多) 种 color 拼成一件东西，就是 multicolor',
    examples: [
      {
        en: 'The street vendor sold multicolor kites, each panel a different shade against the winter sky.',
        zh: '街头小贩卖着多色风筝，每一格色块在冬日天空下都是不同的色调。',
      },
    ],
    collocations: ['a multicolor pattern', 'multicolor packaging', 'multicolor stripes'],
    synonyms: ['many-coloured', 'varicoloured', 'rainbow-hued'],
    cognates: COLOR_COGNATES.filter((s) => s !== 'multicolor'),
    irregularities: [
      '与 colorful 分工：multicolor 说的是「由几种可分辨的不同颜色组成」（数得出色块的构成），colorful 说的是「颜色鲜艳丰富、有生气」（看的是饱和度与观感）；教学用「数构成 vs 看观感」分开。',
      '拼写变体：英式作 multicolour / multicoloured，美式作 multicolor / multicolored；台账采用美式无 -ed 形 multicolor。',
    ],
    frequencyRank: 60000,
    difficulty: 2,
  },
  {
    surface: 'discolor',
    pos: 'v',
    cefr: 'C1',
    gloss: '（使）褪色，变色；沾污后变了色',
    decomposition: [
      { form: 'dis', lemma: 'dis-', type: 'prefix', lang: 'latin', coreImage: '离开·除去' },
      { form: 'color', lemma: 'color', type: 'root', lang: 'latin', coreImage: '色彩·染色' },
    ],
    morphemeGloss:
      'dis-(离开、除去) + color(颜色)：让原有的颜色离开物体表面 → 褪色，变色；也可指沾染后变了色',
    mnemonic:
      '白衬衫忘在阳台晒了一夏天，回来时领口那块 color 已经 dis(跑掉) 了——太阳把色晒走后留下的那片发黄，就是 discolor',
    examples: [
      {
        en: 'Leaving the rug in direct sunlight will discolor the dye within a single summer.',
        zh: '把地毯放在阳光直射处，一个夏天就会让染料褪色。',
      },
    ],
    collocations: ['discolor the fabric', 'discolor in sunlight', 'discolor easily'],
    synonyms: ['fade', 'discolour', 'lose its colour'],
    antonyms: ['keep its colour', 'restore the colour'],
    cognates: COLOR_COGNATES.filter((s) => s !== 'discolor'),
    irregularities: [
      '双向语义：discolor 既可作及物「使…褪色、变色」（Sunlight discolors curtains），也可作不及物「自己褪色、变色」（The pages discolor with age）；口语中还常指沾上污渍后变了色。',
      '拼写变体：英式 discolour / discolouration，美式 discolor / discoloration；台账采用美式。',
    ],
    frequencyRank: 50000,
    difficulty: 2,
  },
  {
    surface: 'colorful',
    pos: 'adj',
    cefr: 'B2',
    gloss: '色彩丰富的，鲜艳的；（人或故事）生动有趣的',
    decomposition: [
      { form: 'color', lemma: 'color', type: 'root', lang: 'latin', coreImage: '色彩·染色' },
      { form: 'ful', lemma: '-ful', type: 'suffix', lang: 'other', coreImage: '充满…的' },
    ],
    morphemeGloss:
      'color(颜色) + -ful(充满…的)：充满 color、看上去鲜艳有生气的 → 色彩丰富的，鲜艳的；引申为描述生动、引人入胜的',
    mnemonic:
      '菜市场清晨的水果摊摆得像调色盘，color 一筐筐叠满：红黄紫挤在一起——这种 color 充满眼帘的热闹，就是 colorful',
    examples: [
      {
        en: 'The market stall looked colorful at dawn, with mangoes, plums, and peppers stacked in bright rows.',
        zh: '清晨的市场摊位色彩缤纷，芒果、李子和辣椒按鲜亮的色系一行行码放着。',
      },
    ],
    collocations: ['a colorful costume', 'colorful murals', 'a colorful character'],
    synonyms: ['vivid', 'bright', 'richly coloured'],
    antonyms: ['drab', 'dull'],
    cognates: COLOR_COGNATES.filter((s) => s !== 'colorful'),
    irregularities: [
      'root-teaching-required：colorful 是拉丁 color 色彩根 B2 形容词锚点——color(颜色) + -ful(充满…的) 把「鲜艳」还原成「装满 color」，学生由此把名词 color 与形容词 colorful 接上，并理解 -ful(充满) 这个可迁移尾巴；与 colorless(没有 color) 构成一对加减。',
      '台账 origin=claude-fallback：机械池未命中 color 家族形容词行，本词由 Claude 依 originForm color 补，词源引文待证据层核验。',
      '引申义：colorful 由「色彩丰富」引申为「（人或故事）生动有趣、有个性」，两义共用「满是 color」的主线。',
    ],
    frequencyRank: 4500,
    difficulty: 1,
  },
  {
    surface: 'colorless',
    pos: 'adj',
    cefr: 'B2',
    gloss: '无色的，苍白的；（文字或人）平淡乏味的',
    decomposition: [
      { form: 'color', lemma: 'color', type: 'root', lang: 'latin', coreImage: '色彩·染色' },
      { form: 'less', lemma: '-less', type: 'suffix', lang: 'other', coreImage: '没有…的' },
    ],
    morphemeGloss:
      'color(颜色) + -less(没有…的)：没有 color 的 → 无色的，苍白的；引申为单调乏味、缺乏生气的',
    mnemonic:
      '化学实验课上那瓶液体倒进试管，看不出任何 color——less(没有) color 的它摆在一排彩色试剂中间，最不起眼的就是 colorless',
    examples: [
      {
        en: 'The purified liquid was colorless and odorless, so the students could not tell water from solvent.',
        zh: '提纯后的液体无色无味，学生们无法凭外观分辨它是水还是溶剂。',
      },
    ],
    collocations: ['a colorless liquid', 'colorless and odorless', 'colorless prose'],
    synonyms: ['uncoloured', 'pale', 'drab'],
    antonyms: ['colorful', 'vivid'],
    cognates: COLOR_COGNATES.filter((s) => s !== 'colorless'),
    irregularities: [
      'root-teaching-required：colorless 是拉丁 color 色彩根 B2 反向锚点——color(颜色) + -less(没有…的) 把「苍白」还原成「没有 color」，学生由此把 colorful 与 colorless 配成 +ful / -less 的一对，并把 -less(没有) 迁移到 homeless / helpless。',
      '台账 origin=claude-fallback：机械池未命中 color 家族形容词行，本词由 Claude 依 originForm color 补，词源引文待证据层核验。',
      '引申义：colorless 也可形容文字、风格或人「平淡无奇、缺乏个性」，与 colorful 的「生动有个性」正相对。',
    ],
    frequencyRank: 9000,
    difficulty: 1,
  },
];

const COLOR_CLOZE: DraftCloze[] = [
  {
    wordId: 'color',
    sentence: 'The museum prints its family guide in full ____ so children can match the pictures to the paintings.',
  },
  {
    wordId: 'multicolor',
    sentence: 'The pinwheel was ____, with one solid hue on each of its six blades.',
  },
  {
    wordId: 'discolor',
    sentence: 'If the bleach stays on the sleeve too long, it will ____ the fabric to a pale yellow.',
  },
  {
    wordId: 'colorful',
    sentence:
      'The retired sea captain was a ____ storyteller, full of narrow escapes and exaggerations that kept the whole table laughing.',
  },
  {
    wordId: 'colorless',
    sentence: 'The chemical came out of the tap as a ____ liquid with no smell, which is why the lab had to test it.',
  },
];

const COLOR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'color',
    translation: '博物馆把它的家庭参观指南印成全彩版，好让孩子们能把图和画作对应起来。',
    explanation:
      'in full ______ 中空位是介词短语 in full 之后的名词，full 直接限定它是一种印刷呈现方式；match the pictures to the paintings 说明指南须按画作原样印出，需要真实的色彩对应；family guide 指博物馆导览。color(色彩，拉丁 color) 正是「物体呈现出来、能被命名的那一层色调」，故选 color；multicolor、colorful、colorless 都是形容词，不能作 full 之后的中心词，discolor 是动词，词性直接排除。',
  },
  {
    wordId: 'multicolor',
    translation: '那枚风车是多色的，六片扇叶各自用一种纯色做成。',
    explanation:
      'with one solid hue on each of its six blades 给出构图线索：六片扇叶分别是一种纯色，句子关心的是「由几种不同颜色拼成」，而不是颜色是否鲜艳；pinwheel 指风车玩具。multi-(众多) + color(颜色) 即「由好几种不同颜色组成」，故选 multicolor；colorful 描写的是鲜艳热闹的观感，句中没有任何关于亮度或饱和度的词，无法由「每片一色」推出，colorless 与「六片各异的纯色」直接矛盾，color 是名词、discolor 是动词，词性不符。',
  },
  {
    wordId: 'discolor',
    translation: '如果漂白剂在袖口停留太久，它会让布料褪成淡黄色。',
    explanation:
      'will ______ the fabric 中空位是谓语动词，to a pale yellow 指明结果是一种非预期的变色，If the bleach stays too long 给出「化学制剂作用时间过长」的条件；sleeve 与 fabric 指衣物。dis-(离开、除去) + color(颜色) 即「让原有颜色离开表面」，故选 discolor；本根中 color 登记为名词，不能直接填入 will 之后，即便口语里 color 可作动词，其义是「给…上色」，与漂白剂剥色的方向相反；multicolor / colorful / colorless 均为形容词，词性不符。',
  },
  {
    wordId: 'colorful',
    translation: '那位退休的船长是个绘声绘色的讲故事高手，满肚子惊险脱险和添油加醋，逗得全桌人哈哈大笑。',
    explanation:
      'a ______ storyteller 中空位是前置形容词修饰 storyteller；full of narrow escapes and exaggerations 与 kept the whole table laughing 说明他的讲述生动、有个性、引人入胜，Retired sea captain 给出人物背景。color(颜色) + -ful(充满…的) 由「色彩丰富」引申为「（人、故事）生动有趣」，故选 colorful；multicolor 只能描写实物由几种颜色拼成，不能修饰 storyteller，colorless 的「平淡乏味」与 kept the whole table laughing 直接冲突，color 是名词、discolor 是动词，词性均不符。',
  },
  {
    wordId: 'colorless',
    translation: '那种化学液体从水龙头流出来时无色无味，所以实验室不得不对它做检测。',
    explanation:
      'as a ______ liquid 中空位是前置形容词修饰 liquid；with no smell 与 which is why the lab had to test it 说明这瓶液体没有任何可凭感官辨认的特征，人们看不出它是什么才需要化验；came out of the tap 指自来水场景。color(颜色) + -less(没有…的) 即「没有 color 的」，故选 colorless；multicolor 要求液体里看得出几种不同的颜色，与「看不出特征、不得不检测」矛盾，colorful 要求鲜艳丰富，同样冲突，color 是名词、discolor 是动词，不能放在 a 与 liquid 之间。',
  },
];

const COLOR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '物体呈现的那一层色调',
      gloss: 'color 本身：可被指认、可被命名的颜色',
      hook: '蜡笔盒标签上按色排开的那些名字',
      words: ['color'],
    },
    {
      sense: '由几种不同颜色拼成',
      gloss: 'multi-(众多) + color：每一块各是一种纯色',
      hook: '六片扇叶六种纯色的那枚风车',
      words: ['multicolor'],
    },
    {
      sense: '让颜色离开表面',
      gloss: 'dis-(离开) + color：褪色或沾污变色',
      hook: '在阳台晒了一夏、领口发黄的白衬衫',
      words: ['discolor'],
    },
    {
      sense: '充满 color 的观感',
      gloss: 'color + -ful(充满)：鲜艳热闹，引申生动有个性',
      hook: '清晨码成鲜亮色系的水果摊',
      words: ['colorful'],
    },
    {
      sense: '没有 color 的状态',
      gloss: 'color + -less(没有)：无色苍白，引申单调乏味',
      hook: '摆在彩色试剂中间、看不出任何色调的那瓶液体',
      words: ['colorless'],
    },
  ],
  memoryHook:
    '拉丁 color「颜色、染色」：color 是「色」——色本身是 color，拼起来是 multicolor，掉出去是 discolor，装满是 colorful，没有是 colorless；group-20 的 chro(χρῶμα) 是希腊语里另一个「颜色」根，同义不同源，五词互不串门。',
  analogies: [
    'colorful 与 colorless 是 color 的一对加减：-ful(充满) 把 color 装满成鲜艳，-less(没有) 把 color 抽空成苍白；一个满出来，一个空下去。',
    'multicolor 与 colorful 都说「多」，方向不同：multicolor 数的是颜色的种数（每块一色拼起来），colorful 看的是颜色的鲜艳与生气（满眼鲜活）；一个数构成，一个看观感。',
  ],
};

// ─────────────────────────── gyr（γῦρος / γυρός 圆环·旋环） ───────────────────────────
// 硬边界：与 group-20 cycl（κύκλος 圆环·循环）同为「环」意象但不同根，互不列 cognates；
// gyrus 是解剖学「脑回」，例句按脑皮层褶皱如实描写。

const GYR_COGNATES = ['gyroscope', 'gyre', 'gyrate', 'gyrus', 'gyration'] as const;

const GYR_WORDS: DraftWord[] = [
  {
    surface: 'gyroscope',
    pos: 'n',
    cefr: 'C1',
    gloss: '陀螺仪（靠高速旋转的转子保持方向稳定的装置）',
    decomposition: [
      { form: 'gyr', lemma: 'γῦρος / γυρός', type: 'root', lang: 'greek', coreImage: '圆环·旋环' },
      { form: 'o', lemma: '-o-（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'scope', lemma: '-σκόπιον（观察装置尾）', type: 'suffix', lang: 'greek', coreImage: '观察装置' },
    ],
    morphemeGloss:
      'gyr(旋转、圆环) + -o- + -scope(观察、监测的装置)：把旋转状态显示出来、借此稳住方向的装置 → 陀螺仪',
    mnemonic:
      '玩第一人称射击时把手机左倾，准星跟着歪——机身里那颗在圆环中不停转的小轮子，让「你把手机转了」这件事被机器看见，它就是 gyroscope',
    examples: [
      {
        en: 'A faulty gyroscope sent the drone drifting sideways before the flight controller corrected it.',
        zh: '一个失灵的陀螺仪让无人机向侧面漂移，随后飞控系统把它纠正了回来。',
      },
    ],
    collocations: ['a fiber-optic gyroscope', 'the drone’s gyroscope', 'a gyroscope sensor'],
    synonyms: ['inertial sensor', 'rotation sensor', 'gyro'],
    cognates: GYR_COGNATES.filter((s) => s !== 'gyroscope'),
    irregularities: [
      '构词与发明：gyroscope 由法国物理学家傅科命名，字面「显示旋转的装置」(γῦρος + σκοπέω)，原指演示地球自转的仪器，后指一切靠高速转子定向的传感器；-scope 在此是后缀「观察装置」，与 sco 根(scope / microscope) 同形，但不在本词中作根。',
      '近根划界：cycl(κύκλος 圆环·循环，group-20) 与 gyr(γῦρος 旋环) 都译「环」，但属不同希腊词根，互不列 cognate。',
    ],
    frequencyRank: 30000,
    difficulty: 2,
  },
  {
    surface: 'gyre',
    pos: 'n',
    cefr: 'C1',
    gloss: '环流，旋涡状的环（尤指海洋中的大尺度环流）',
    decomposition: [
      { form: 'gyr', lemma: 'γῦρος / γυρός', type: 'root', lang: 'greek', coreImage: '圆环·旋环' },
      { form: 'e', lemma: '-e', type: 'suffix', lang: 'other', coreImage: '名词拼写尾' },
    ],
    morphemeGloss:
      'gyr(圆环、旋转，γῦρος) + -e(名词拼写尾)：海面上绕圈流动的一整圈水体 → 环流；也泛指旋转的环',
    mnemonic:
      '洋流课上老师用红线在地球仪上画圈：北半球的水绕着 gyre 转，塑料瓶跟着漂三年也回不到出发的那片海滩',
    examples: [
      {
        en: 'A plastic bottle caught in the North Pacific gyre can circle the basin for decades.',
        zh: '一个卷入北太平洋环流的塑料瓶，可能绕着海盆漂上几十年。',
      },
    ],
    collocations: ['the North Atlantic gyre', 'an ocean gyre', 'a subtropical gyre'],
    synonyms: ['circular current', 'ocean circulation'],
    cognates: GYR_COGNATES.filter((s) => s !== 'gyre'),
    irregularities: [
      '借词说明：gyre 从拉丁 gyrus（< γῦρος）进入英语，地理与海洋学中特指由盛行风驱动、绕盆地旋转的大尺度洋流；日常也可泛指「旋转的一圈」。',
      '与 cycl 家族划界：gyre 属 γῦρος 旋环根，cyclic / cyclone 属 κύκλος 圆环根，同义不同源，不互列 cognate。',
    ],
    frequencyRank: 70000,
    difficulty: 2,
  },
  {
    surface: 'gyrate',
    pos: 'v',
    cefr: 'B2',
    gloss: '旋转，回旋（绕着中心转圈）',
    decomposition: [
      { form: 'gyr', lemma: 'γῦρος / γυρός', type: 'root', lang: 'greek', coreImage: '圆环·旋环' },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
    ],
    morphemeGloss:
      'gyr(圆环、旋转) + -ate(动词化)：让身体或物体绕着中心转圈 → 旋转，回旋',
    mnemonic:
      '夜店灯球下人群 gyrate：每个人以脚跟为轴画圈转身，舞池里像几十个小漩涡同时打转，谁也停不下来',
    examples: [
      {
        en: 'The parade dancers gyrate in circles as the brass band plays, ribbons trailing from their wrists.',
        zh: '铜管乐队奏响时，游行队伍里的舞者转着圈回旋，腕上的彩带随之飘动。',
      },
    ],
    collocations: ['gyrate to the music', 'gyrate wildly', 'hips gyrate'],
    synonyms: ['spin', 'revolve', 'whirl'],
    cognates: GYR_COGNATES.filter((s) => s !== 'gyrate'),
    irregularities: [
      'root-teaching-required：gyrate 是 γῦρος 旋环根 B2 动词入口——gyr(圆环) + -ate(动词化) 把「回旋」还原成「绕着圈转」，学生由此先立 gyr = 转圈，再进 gyroscope(转着显示方向的装置) / gyration(旋转的动作) / gyrus(脑表面卷绕出的隆起) 都沿「圈」迁移。',
      '台账 origin=claude-fallback：机械池未命中 γῦρος 旋环义行，本词由 Claude 依 originForm γῦρος / γυρός 补，词源引文待证据层核验。',
      '语域注记：gyrate 比 spin / revolve 更书面，常带「有节奏地大幅摆动旋转」的意味，多见于舞蹈与舞蹈动作描写。',
    ],
    frequencyRank: 35000,
    difficulty: 2,
  },
  {
    surface: 'gyrus',
    pos: 'n',
    cefr: 'C2',
    gloss: '脑回，回（大脑皮层表面隆起的褶皱）',
    decomposition: [
      { form: 'gyr', lemma: 'γῦρος / γυρός', type: 'root', lang: 'greek', coreImage: '圆环·旋环' },
      { form: 'us', lemma: '-us', type: 'suffix', lang: 'latin', coreImage: '拉丁名词尾' },
    ],
    morphemeGloss:
      'gyr(圆环、旋绕) + -us(拉丁名词尾)：大脑表面绕出来的一道隆起褶皱 → 脑回',
    mnemonic:
      '脑标本摊在托盘上像核桃仁的沟回：解剖图上每一道卷起来的山脊，解剖学家都给它一个拉丁名 gyrus',
    examples: [
      {
        en: 'The scan showed swelling confined to one gyrus on the left side of the brain.',
        zh: '扫描显示肿胀只局限于大脑左侧的一个脑回。',
      },
    ],
    collocations: ['the frontal gyrus', 'a cerebral gyrus', 'the precentral gyrus'],
    synonyms: ['cerebral fold', 'brain ridge'],
    cognates: GYR_COGNATES.filter((s) => s !== 'gyrus'),
    irregularities: [
      '解剖学用法：gyrus 是拉丁化的希腊词，专指大脑皮层表面凸起的褶皱，与之相对的凹沟叫 sulcus（脑沟）；复数形式 gyri。',
      '词义落点：gyr 从「旋转的圈」落到解剖学「绕出来的隆起」，因为脑回正是皮层卷绕形成的脊状结构；教学用核桃仁的沟回做场景。',
    ],
    frequencyRank: 120000,
    difficulty: 3,
  },
  {
    surface: 'gyration',
    pos: 'n',
    cefr: 'B2',
    gloss: '旋转，回旋（旋转的动作或过程）',
    decomposition: [
      { form: 'gyr', lemma: 'γῦρος / γυρός', type: 'root', lang: 'greek', coreImage: '圆环·旋环' },
      { form: 'ation', lemma: '-ātiō', type: 'suffix', lang: 'latin', coreImage: '动作·过程名词' },
    ],
    morphemeGloss:
      'gyr(旋转、圆环) + -ation(动作、过程名词)：绕中心转圈这一动作 → 旋转，回旋',
    mnemonic:
      '花样滑冰选手一个三周半的 gyration：从起跳到落冰，身体绕着纵轴整整转了三圈半，裁判的秒表只负责数圈',
    examples: [
      {
        en: 'One sharp gyration of the wrench snapped the rusted bolt clean in two.',
        zh: '扳手猛地一拧，一个干脆的旋转把那颗锈死的螺栓直接拧断了。',
      },
    ],
    collocations: ['a slow gyration', 'the gyration of the dancer', 'a full 360-degree gyration'],
    synonyms: ['rotation', 'revolution', 'turning motion'],
    cognates: GYR_COGNATES.filter((s) => s !== 'gyration'),
    irregularities: [
      'root-teaching-required：gyration 是 γῦρος 旋环根 B2 名词锚点——gyr(旋转) + -ation(动作名词) 把「回旋」还原成「一次转圈的动作」，学生由此把动词 gyrate 与名词 gyration 配成「动作—名词」一对，并把 -ation 迁移到其他动作名词。',
      '台账 origin=claude-fallback：机械池未命中 γῦρος 旋环义行，本词由 Claude 依 originForm γῦρος / γυρός 补，词源引文待证据层核验。',
    ],
    frequencyRank: 45000,
    difficulty: 2,
  },
];

const GYR_CLOZE: DraftCloze[] = [
  {
    wordId: 'gyroscope',
    sentence: 'The drone’s onboard ____ keeps it level even when a gust of wind tries to tip it sideways.',
  },
  {
    wordId: 'gyre',
    sentence: 'The voyage crossed a vast ocean ____, a rotating current that drags floating debris in a slow circle.',
  },
  {
    wordId: 'gyrate',
    sentence: 'At the concert the dancers began to ____ in tight circles, arms pinned to their sides.',
  },
  {
    wordId: 'gyrus',
    sentence: 'In the brain scan the surgeon traced each ____ on the cortex, naming the folds closest to the tumour.',
  },
  {
    wordId: 'gyration',
    sentence: 'One ____ of the dancer’s hips was enough to keep the hula hoop circling for another full minute.',
  },
];

const GYR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'gyroscope',
    translation: '无人机机载的陀螺仪让它保持平稳，即使一阵风想把它吹歪。',
    explanation:
      'The drone’s onboard ______ 中空位是名词，作 keeps it level 的主语；even when a gust of wind tries to tip it sideways 说明它要抵抗的是姿态偏转，onboard 指机载设备。gyr(旋转、圆环) + scope(观察、监测装置) 正是「显示旋转、稳住方向的装置」，故选 gyroscope；gyre 是海上的环流、gyrus 是脑回、gyration 是旋转这一动作，三者都不能作为机载零件让无人机保持水平，gyrate 是动词，词性直接排除。',
  },
  {
    wordId: 'gyre',
    translation: '这次航行穿越了一片辽阔的海洋环流——一股旋转的水流，拖着漂浮的垃圾缓慢地转圈。',
    explanation:
      'a vast ocean ______ 中空位是名词，a rotating current that drags floating debris in a slow circle 是同位语，直接给出「绕圈流动的水体」；The voyage 与 ocean 把场景锁定在海上。gyr(圆环、旋转，γῦρος) + -e(名词拼写尾) 即「海面上绕圈的一整圈水体」，故选 gyre；gyroscope 是仪器、gyrus 是解剖结构，都不能与 ocean 搭配指水流，gyration 指单次旋转动作，也不是一片持续存在的海流，gyrate 为动词。',
  },
  {
    wordId: 'gyrate',
    translation: '演唱会上，舞者们开始紧挨着围成小圈旋转，双臂贴在身体两侧。',
    explanation:
      'began to ______ in tight circles 中空位是不定式动词，in tight circles 给出旋转的方式与轨迹，At the concert 与 the dancers 锁定舞蹈场景，主语为复数。gyr(圆环、旋转) + -ate(动词化) 即「绕着中心转圈」，故选 gyrate；本根其余四词都是名词，不能出现在 to 之后作谓语动词，词性隔离即唯一。',
  },
  {
    wordId: 'gyrus',
    translation: '在脑部扫描图上，外科医生逐一追踪皮层上的脑回，标出最靠近肿瘤的那些褶皱。',
    explanation:
      'traced each ______ on the cortex 中空位是 each 之后的单数名词，naming the folds closest to the tumour 说明它是大脑表面可被逐一辨认的褶皱结构；brain scan 与 surgeon 锁定神经外科读片场景。gyr(旋绕、圆环) + -us(拉丁名词尾) 即「皮层卷绕出来的隆起」，故选 gyrus；gyre 是海洋环流、gyroscope 是定向仪器，都无法长在皮层上，gyration 是动作名词，不能被 each 指称并被 surgeon 追踪，gyrate 为动词，词性不符。',
  },
  {
    wordId: 'gyration',
    translation: '舞者胯部的一次旋转，就足以让呼啦圈再绕着她转上整整一分钟。',
    explanation:
      'One ______ of the dancer’s hips 中空位是数词 One 之后的单数名词，of 结构说明它是一次可数的转圈动作，was enough to keep the hula hoop circling 强调这一「转」的效果；dancer 与 hula hoop 指呼啦圈表演。gyr(旋转、圆环) + -ation(动作、过程名词) 即「绕中心转一圈的动作」，故选 gyration；gyroscope 是仪器、gyre 是环流、gyrus 是脑回，都不能被 One 计数为舞者的一次动作，gyrate 是动词，不能跟在 One 之后。',
  },
];

const GYR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '显示旋转、稳住方向的装置',
      gloss: 'gyr + -o- + -scope：把旋转状态变成可读的方向信号',
      hook: '主板上自己不停转、告诉手机屏幕朝向的那颗小轮',
      words: ['gyroscope'],
    },
    {
      sense: '海面上绕圈的水体',
      gloss: 'gyr + -e：一整圈缓慢旋转的洋流',
      hook: '塑料瓶绕着海盆漂几十年的那只大漩涡',
      words: ['gyre'],
    },
    {
      sense: '绕中心转圈的动作',
      gloss: 'gyr + -ate：身体或物体旋转起来',
      hook: '夜店灯球下几十个小漩涡同时打转',
      words: ['gyrate'],
    },
    {
      sense: '皮层卷绕出的隆起',
      gloss: 'gyr + -us：脑表面绕出来的褶皱山脊',
      hook: '核桃仁沟回上每一道卷起的山脊',
      words: ['gyrus'],
    },
    {
      sense: '一次转圈的动作',
      gloss: 'gyr + -ation：可被数的一次回旋',
      hook: '三周半跳跃里从起跳到落冰的那几圈',
      words: ['gyration'],
    },
  ],
  memoryHook:
    'γῦρος「圆环、旋环」：gyr 是「圈」——把圈显示成方向是 gyroscope，海水绕成的圈是 gyre，身体转起来是 gyrate，脑皮层绕出的圈是 gyrus，数一次转圈是 gyration；group-20 的 cycl(κύκλος) 是另一个「环」根，同义不同源，互不串门。',
  analogies: [
    'gyroscope 与 gyration 一装置一动作：gyroscope 把 gyr 装进仪器里，靠不停旋转稳住方向；gyration 是把 gyr 演成一次可数的转圈；一个在机器里转，一个在人身上转。',
    'gyrus 与 gyre 都是「圈留下来的样子」：gyre 是水绕成的环流，gyrus 是皮层卷绕出的隆起；一个圈在海面，一个圈在脑回。',
  ],
};

// ─────────────────────────── pand（pando / pansus / passus 摊开·铺展） ───────────────────────────
// 硬边界：完成分词 passus 与 pati 根（patior / passus，受苦·隐忍，order 171）同形异源，
// 互不收词、互不列 cognates；-pand- / -pans- 与 -pend-（pendere 悬挂·花费）近形不同根，亦不互列。

const PAND_COGNATES = ['expand', 'pandiculate', 'expanse', 'expansion', 'expansive'] as const;

const PAND_WORDS: DraftWord[] = [
  {
    surface: 'expand',
    pos: 'v',
    cefr: 'B2',
    gloss: '扩大，扩展；张开，伸展',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·展开' },
      { form: 'pand', lemma: 'pando / pansus / passus', type: 'root', lang: 'latin', coreImage: '摊开·铺展' },
    ],
    morphemeGloss:
      'ex-(向外) + pand(摊开，pando 的词干，与完成分词 pansus / passus 同根同义)：把折着的东西向外摊开 → 扩大，扩展；使范围、体积变大',
    mnemonic:
      '露营时把折成背包大小的帐篷 ex(往外) pand(摊开)，一抖就占了整片草地——从一小叠变成一大片的那个动作，就是 expand',
    examples: [
      {
        en: 'The company plans to expand into three new cities before the end of the year.',
        zh: '公司计划在年底前把业务扩展到三座新城市。',
      },
    ],
    collocations: ['expand the business', 'expand into new markets', 'expand at a steady rate'],
    synonyms: ['enlarge', 'extend', 'grow'],
    antonyms: ['contract', 'shrink'],
    cognates: PAND_COGNATES.filter((s) => s !== 'expand'),
    irregularities: [
      'root-teaching-required：expand 是 pando 摊开根 B2 动词入口——ex-(向外) + pand(摊开) 把「扩大」还原成「把折着的东西向外摊开」，学生由此先立 pand = 摊开，再进 expanse(摊开的一整片) / expansion(摊开的过程) / expansive(摊开状的) 都沿同一条「由折到展」的主线；须与 pati(passus 受苦) 同形异源根划界。',
      '词干来源：词面 -pand- 取自 pando 的词干，与完成分词 pansus / passus 同属一根（台账提示 -pand- 与 pansus 摊开的分词形式相关）；词源引文待证据层核验，不在本层断言更细的形态归属。',
    ],
    frequencyRank: 1500,
    difficulty: 1,
  },
  {
    surface: 'pandiculate',
    pos: 'v',
    cefr: 'C2',
    gloss: '伸懒腰打哈欠（醒来或久坐后把身体摊开）',
    decomposition: [
      { form: 'pand', lemma: 'pando / pansus / passus', type: 'root', lang: 'latin', coreImage: '摊开·铺展' },
      { form: 'icul', lemma: '-iculārī（拉丁频繁动词尾）', type: 'suffix', lang: 'latin', coreImage: '反复地做' },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
    ],
    morphemeGloss:
      'pand(摊开) + -icul(反复地做，频繁动词尾) + -ate(动词)：反复地把身体摊开 → 打哈欠、伸懒腰',
    mnemonic:
      '早八课第一排的同学 pandiculate：先打一个把嘴咧到最大的哈欠，再把双臂 ex(往外) 摊直——那套把蜷了一夜的身体重新 pand(摊开) 的连招，就是它',
    examples: [
      {
        en: 'On the windowsill the cat begins to pandiculate, arching its back before it finally stretches flat.',
        zh: '窗台上，猫开始伸懒腰，先弓起背，最后整个身体抻平。',
      },
    ],
    collocations: ['pandiculate upon waking', 'yawn and pandiculate', 'begin to pandiculate'],
    synonyms: ['stretch oneself', 'yawn and stretch', 'have a good stretch'],
    cognates: PAND_COGNATES.filter((s) => s !== 'pandiculate'),
    irregularities: [
      '拉丁频繁动词：pandiculate 源自拉丁 pandiculārī（反复地摊开），-icul- 是频繁动词后缀，与 -ate 叠用构成英语动词；字面「反复摊开（身体）」，即醒后或久坐后的哈欠伸展。',
      '使用场景：pandiculate 属书面、幽默或兽医 / 生理描写用词，日常口语直接说 stretch；例句与填空均给出「醒来、久坐」这类可想象场景以锚定词义。',
    ],
    frequencyRank: 300000,
    difficulty: 3,
  },
  {
    surface: 'expanse',
    pos: 'n',
    cefr: 'C1',
    gloss: '广阔的区域，辽阔的一片（陆地、水面或空间）',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·展开' },
      { form: 'pans', lemma: 'pando / pansus / passus', type: 'root', lang: 'latin', coreImage: '摊开·铺展', stemVariant: 'participle' },
      { form: 'e', lemma: '-e', type: 'suffix', lang: 'other', coreImage: '名词拼写尾' },
    ],
    morphemeGloss:
      'ex-(向外) + pans(摊开，完成分词 pansus 的词干) + -e(名词拼写尾)：向外摊开的一整片 → 辽阔的区域，广阔的空间',
    mnemonic:
      '登上沙丘顶往下看，沙子 ex(向外) pans(摊开) 到天边，脚下这一整片没有边的黄，就是 expanse',
    examples: [
      {
        en: 'From the ridge they looked out over an expanse of salt flat broken only by dry riverbeds.',
        zh: '从山脊望出去，他们眼前是一片盐碱滩，只有几条干涸的河床将其切断。',
      },
    ],
    collocations: ['a vast expanse of water', 'an expanse of grassland', 'a flat expanse'],
    synonyms: ['stretch', 'tract', 'wide area'],
    cognates: PAND_COGNATES.filter((s) => s !== 'expanse'),
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中 pando「摊开」义行，本词由 Claude 依 originForm pando / pansus / passus 补，词源引文待证据层核验。',
      '同形异源红线：本词 -pans- 是 pansus（pando 摊开的完成分词），与 pati 根 patior / passus（受苦·隐忍）的 passus 同形但异源；不与 pati 家族词互列 cognate。',
      '与 expansion 分工：expanse 是「摊开后的一整片（地点 / 面积）」，expansion 是「摊开这一过程」；一个看结果的面，一个看变化的动。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
  {
    surface: 'expansion',
    pos: 'n',
    cefr: 'B2',
    gloss: '扩大，扩展（范围、规模或体积的增加）',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·展开' },
      { form: 'pans', lemma: 'pando / pansus / passus', type: 'root', lang: 'latin', coreImage: '摊开·铺展', stemVariant: 'participle' },
      { form: 'ion', lemma: '-iō', type: 'suffix', lang: 'latin', coreImage: '动作·过程名词' },
    ],
    morphemeGloss:
      'ex-(向外) + pans(摊开，完成分词 pansus 的词干) + -ion(动作、过程名词)：向外摊开这一过程 → 扩大，扩展',
    mnemonic:
      '奶茶店门口排长队，老板把折叠桌一张张 ex(向外) 摊出去，门店从二十平米占到整条街——这场「越摊越大」的过程，就是 expansion',
    examples: [
      {
        en: 'The expansion of the rail network cut the journey to the coast from four hours to two.',
        zh: '铁路网的扩展把到海滨的车程从四小时缩短到了两小时。',
      },
    ],
    collocations: ['business expansion', 'the expansion of the network', 'rapid expansion'],
    synonyms: ['growth', 'enlargement', 'extension'],
    antonyms: ['contraction', 'cutback'],
    cognates: PAND_COGNATES.filter((s) => s !== 'expansion'),
    irregularities: [
      'root-teaching-required：expansion 是 pando 摊开根 B2 名词锚点——ex-(向外) + pans(摊开) + -ion(过程名词) 把「扩展」还原成「向外摊开的过程」，学生由此把动词 expand 与名词 expansion 配成「动作—过程」一对，并理解 -ion 名词尾；须与 pati(passus 受苦) 同形异源根划界，本词 -pans- 只属摊开根。',
      '台账 origin=claude-fallback：机械池未命中 pando「摊开」义行，本词由 Claude 依 originForm pando / pansus / passus 补，词源引文待证据层核验。',
    ],
    frequencyRank: 3000,
    difficulty: 2,
  },
  {
    surface: 'expansive',
    pos: 'adj',
    cefr: 'C1',
    gloss: '广阔的，辽阔的；（性格）开朗健谈的',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·展开' },
      { form: 'pans', lemma: 'pando / pansus / passus', type: 'root', lang: 'latin', coreImage: '摊开·铺展', stemVariant: 'participle' },
      { form: 'ive', lemma: '-īvus', type: 'suffix', lang: 'latin', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'ex-(向外) + pans(摊开) + -ive(具有…性质的)：像摊开一样向四周延展的 → 广阔的；引申为（性格）向外打开、健谈开朗的',
    mnemonic:
      '草地从脚下 ex(向外) pans(摊开) 到远处的树林，没有一道篱笆拦得住——这种一路铺开、不设边界的舒展就是 expansive；用来说人，就是心也这样摊开',
    examples: [
      {
        en: 'The hostess was expansive that evening, greeting every arrival with a story and a glass of wine.',
        zh: '那天晚上女主人格外开朗健谈，迎接每位来客时都要讲个故事、递上一杯酒。',
      },
    ],
    collocations: ['an expansive view', 'an expansive gesture', 'an expansive personality'],
    synonyms: ['wide-ranging', 'extensive', 'outgoing'],
    cognates: PAND_COGNATES.filter((s) => s !== 'expansive'),
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中 pando「摊开」义行，本词由 Claude 依 originForm pando / pansus / passus 补，词源引文待证据层核验。',
      '双义项：expansive 既指空间「广阔的」（an expansive plain），也指性格、姿态「开朗健谈、不设防的」（an expansive host）；两义共用「向外摊开」的核心，本组例句与填空取性格义。',
    ],
    frequencyRank: 35000,
    difficulty: 2,
  },
];

const PAND_CLOZE: DraftCloze[] = [
  {
    wordId: 'expand',
    sentence: 'Add warm water to the dried peas and they will ____ to twice their size overnight.',
  },
  {
    wordId: 'pandiculate',
    sentence:
      'After the long flight the passenger stood in the aisle and began to ____, yawning and stretching both arms above her head.',
  },
  {
    wordId: 'expanse',
    sentence: 'From the clifftop they could see a flat ____ of marsh stretching all the way to the horizon.',
  },
  {
    wordId: 'expansion',
    sentence: 'The city approved the ____ of the subway line to the northern suburbs by 2028.',
  },
  {
    wordId: 'expansive',
    sentence: 'The host was in an ____ mood, moving from table to table and talking with every guest.',
  },
];

const PAND_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'expand',
    translation: '往干豌豆里加温水，一夜之间它们就会胀到原来体积的两倍。',
    explanation:
      'they will ______ to twice their size 中空位是谓语动词，to twice their size 与 overnight 给出「体积在短时间内翻倍」的结果线索；dried peas 吸水是可观察的日常场景。ex-(向外) + pand(摊开) 即「把折着的东西向外摊开、变大」，故选 expand；pandiculate 专指人醒来时打哈欠伸懒腰，不能以干豌豆作主语，expanse 与 expansion 是名词、expansive 是形容词，均不能作 will 之后的动词，词性与语义双重排除。',
  },
  {
    wordId: 'pandiculate',
    translation: '长途飞行后，乘客站在过道里开始伸懒腰打哈欠，双臂举过头顶又抻又展。',
    explanation:
      'began to ______ 中空位是不定式动词，yawning and stretching both arms above her head 是并列的具体动作，直接把词义圈定在「打哈欠 + 摊开身体」；After the long flight 与 in the aisle 给出久坐后起身的场景。pand(摊开) + -icul(反复地做) + -ate(动词) 即「反复把身体摊开」，故选 pandiculate；expand 虽也是动词，但其宾语通常是业务、规模或可展开的物体，began to expand 无法与 yawning 并列描述一个人的动作，其余三词为名词或形容词，词性不符。',
  },
  {
    wordId: 'expanse',
    translation: '从悬崖顶望出去，他们能看到一片平坦的沼泽地一直延伸到天际。',
    explanation:
      'a flat ______ of marsh 中空位是 of 结构之前的名词，stretching all the way to the horizon 说明它是一整片向远方铺开的地貌；From the clifftop 给出俯瞰远眺的视角。ex-(向外) + pans(摊开，完成分词 pansus 的词干) + -e(名词尾) 即「向外摊开的一整片」，故选 expanse；expansion 是「扩大」这一过程，不能被 of marsh 限定为一片地点，expansive 是形容词、expand 与 pandiculate 是动词，词性均不符。',
  },
  {
    wordId: 'expansion',
    translation: '市政府批准了地铁线向北郊延伸的扩建工程，工期到2028年。',
    explanation:
      'the ______ of the subway line 中空位是名词，to the northern suburbs 与 by 2028 说明它是一次有方向、有期限的线路延伸工程；approved 指政府通过项目。ex-(向外) + pans(摊开) + -ion(过程名词) 即「向外摊开的过程」，故选 expansion；expanse 指「摊开后的一整片区域」，the expanse of the subway line 只能理解为线路所占的面积，无法接 to the northern suburbs 表示「延伸到某处」，expand 与 pandiculate 是动词、expansive 是形容词，词性不符。',
  },
  {
    wordId: 'expansive',
    translation: '那天晚上主人心情格外开朗健谈，端着酒在每张桌子间穿梭，和每位来客攀谈。',
    explanation:
      'in an ______ mood 中空位是冠词 an 之后、名词 mood 之前的形容词；moving from table to table and talking with every guest 描写的是向外打开、主动攀谈的社交姿态，The host 给出主人身份。ex-(向外) + pans(摊开) + -ive(具有…性质的) 由「空间广阔」引申为「性格向外摊开、健谈开朗」，故选 expansive；expanse 与 expansion 是名词，不能修饰 mood，expand 与 pandiculate 是动词，不能放在 an 之后，词性隔离即唯一。',
  },
];

const PAND_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '向外摊开、变大',
      gloss: 'ex-(向外) + pand：折着的东西展开，范围增加',
      hook: '抖开就占满草地的那顶折叠帐篷',
      words: ['expand'],
    },
    {
      sense: '反复摊开身体',
      gloss: 'pand + -icul(反复) + -ate：醒后打哈欠伸懒腰',
      hook: '早八课第一排那套弓背、举臂、抻平的连招',
      words: ['pandiculate'],
    },
    {
      sense: '摊开后的一整片',
      gloss: 'ex- + pans(pansus 分词词干) + -e：辽阔的区域',
      hook: '沙丘顶望出去、没有边的那片黄沙',
      words: ['expanse'],
    },
    {
      sense: '向外摊开的过程',
      gloss: 'ex- + pans + -ion：范围扩大的过程',
      hook: '折叠桌一张张摆出去、门店占满半条街',
      words: ['expansion'],
    },
    {
      sense: '像摊开一样延展',
      gloss: 'ex- + pans + -ive：广阔；性格开朗健谈',
      hook: '没有篱笆拦得住的那片草地；把心摊开待客的主人',
      words: ['expansive'],
    },
  ],
  memoryHook:
    '拉丁 pando / pansus / passus「摊开、铺展」：pand / pans 是「展」——动起来是 expand，反复展身体是 pandiculate，展成一片是 expanse，展的过程是 expansion，展的样子是 expansive；分词 passus 还与 pati(passus 受苦) 同形异源，五词只属摊开根。',
  analogies: [
    'expanse 与 expansion 一果一程：expanse 是 pand 摊开后留下的一整片地面，expansion 是 pand 摊开本身的过程；一个看铺好的面，一个看铺开的动作。',
    'expand 与 pandiculate 都是「摊开」的动词，对象不同：expand 把业务、帐篷、尺寸向外摊大，pandiculate 把蜷了一夜的身体摊开；一个摊物，一个摊身。',
  ],
};

// ─────────────────────────── sema（σῆμα 标志·征象） ───────────────────────────
// 硬边界：词面呈 -sem- / -sema- / -semio-，均为 σῆμα 的变体；aposematic 是动物的警戒色
// （以体色作「离我远点」的标志）；semasiology（词义学，聚焦单个词的义项）与 semantics
// （语义学，词句篇章总学科）近义但更冷僻，gloss 分开。

const SEMA_COGNATES = ['semaphore', 'semantics', 'semiotics', 'aposematic', 'semasiology'] as const;

const SEMA_WORDS: DraftWord[] = [
  {
    surface: 'semaphore',
    pos: 'n',
    cefr: 'C1',
    gloss: '信号机，旗语装置（用臂板或旗子的位置传递信息的装置）',
    decomposition: [
      { form: 'sema', lemma: 'σῆμα', type: 'root', lang: 'greek', coreImage: '标志·征象' },
      { form: 'phore', lemma: '-φόρος（携带者尾）', type: 'suffix', lang: 'greek', coreImage: '携带·传送' },
    ],
    morphemeGloss:
      'sema(标志) + -phore(携带者、传送者，φέρω)：替人把标志举出去、传送消息的装置 → 信号机；也指用旗语传信',
    mnemonic:
      '铁路信号机两根臂板上下摆动：sema(标志) 由 phore(传送者) 举着告诉司机「前方可以走」，那根替铁路说话的杆子就是 semaphore',
    examples: [
      {
        en: 'The preserved semaphore still stands beside the track where it once controlled every train.',
        zh: '那台保存下来的信号机仍立在铁轨旁，它当年曾指挥每一趟列车。',
      },
    ],
    collocations: ['a railway semaphore', 'semaphore signals', 'the old semaphore'],
    synonyms: ['signal post', 'flag signalling system', 'signal arm'],
    cognates: SEMA_COGNATES.filter((s) => s !== 'semaphore'),
    irregularities: [
      '词源链：semaphore 由法语 sémaphore 借入，希腊语字面「携带标志者」(σῆμα + φέρω)；19 世纪铁路与电报系统用它命名信号装置，用手旗位置传信的旗语也叫 semaphore。',
      '两义并存：semaphore 既指铁路 / 电报的臂板信号机，也指旗语这种通信方式；本台账取装置义，例句按铁路信号机如实描写。',
    ],
    frequencyRank: 45000,
    difficulty: 2,
  },
  {
    surface: 'semantics',
    pos: 'n',
    cefr: 'C1',
    gloss: '语义学（研究词句如何表达意义的学科）',
    decomposition: [
      { form: 'sem', lemma: 'σῆμα', type: 'root', lang: 'greek', coreImage: '标志·征象' },
      { form: 'ant', lemma: '-αίνω（σημαίνω「标志出→指称」的词干）', type: 'suffix', lang: 'greek', coreImage: '标志出·指称' },
      { form: 'ics', lemma: '-ική / -ics（学科名词尾）', type: 'suffix', lang: 'greek', coreImage: '研究…的学科' },
    ],
    morphemeGloss:
      'sem(标志，σῆμα) + -ant(σημαίνω「标志出、指称」的词干) + -ics(学科)：把「词句如何指称、表达意义」当对象研究 → 语义学',
    mnemonic:
      '同一个「苹果」换三种说法：fruit / 一份零食 / 牛顿的灵感——semantics 研究的正是一个标志(σῆμα)到底指到哪里，换说法会不会改意思',
    examples: [
      {
        en: 'The seminar on semantics asked how the same sentence can mean different things in different contexts.',
        zh: '这场语义学研讨课追问：同一句话为何在不同语境中会有不同含义。',
      },
    ],
    collocations: ['formal semantics', 'the semantics of the word', 'a course in semantics'],
    synonyms: ['the study of meaning', 'meaning science'],
    cognates: SEMA_COGNATES.filter((s) => s !== 'semantics'),
    irregularities: [
      '构词说明：semantics 源自希腊 σημαντικός（有意义的），词根 σημαίνω「使带上标志→指称、意味着」仍回到 σῆμα；-ics 是学科名词尾，与 physics / linguistics 同尾。',
      '与 semasiology 分层：semantics 是研究语言意义的总学科（词、句、篇章皆可入题），semasiology 只聚焦词义且术语更旧更冷僻；教学以「总学科 vs 词义专论」区分。',
    ],
    frequencyRank: 8000,
    difficulty: 2,
  },
  {
    surface: 'semiotics',
    pos: 'n',
    cefr: 'C1',
    gloss: '符号学（研究一切符号及其表意活动的学科）',
    decomposition: [
      { form: 'semio', lemma: 'σῆμα / σημεῖον', type: 'root', lang: 'greek', coreImage: '标志·征象' },
      { form: 'tics', lemma: '-ική / -ics（学科名词尾）', type: 'suffix', lang: 'greek', coreImage: '研究…的学科' },
    ],
    morphemeGloss:
      'semio(标志、符号，σημεῖον，σῆμα 的变体) + -tics(学科)：把一切「能承载意义的标志」当作对象研究 → 符号学',
    mnemonic:
      '红灯停不只是交通规则：semiotics 把红灯、笑脸 emoji、名牌 logo 都看成 σῆμα(标志)，追问它们凭什么让人一看就懂',
    examples: [
      {
        en: 'A semiotics lecturer reads shopping mall logos as carefully as she reads poem titles.',
        zh: '一位符号学讲师解读购物中心的商标，其认真程度不亚于解读诗歌标题。',
      },
    ],
    collocations: ['cultural semiotics', 'visual semiotics', 'a course in semiotics'],
    synonyms: ['sign science', 'the study of signs'],
    cognates: SEMA_COGNATES.filter((s) => s !== 'semiotics'),
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中 σῆμα「标志」义行，本词由 Claude 依 originForm σῆμα 补，词源引文待证据层核验。',
      '与 semantics 的范围差：semantics 研究语言内部的意义（词、句），semiotics 研究一切符号系统——交通灯、表情、手势、图像皆可入题；一个盯着语言，一个盯着所有会「说话」的东西。',
    ],
    frequencyRank: 40000,
    difficulty: 3,
  },
  {
    surface: 'aposematic',
    pos: 'adj',
    cefr: 'C2',
    gloss: '有警戒色的（以醒目体色向天敌发出警告的）',
    decomposition: [
      { form: 'apo', lemma: 'ἀπό', type: 'prefix', lang: 'greek', coreImage: '离开·避开' },
      { form: 'sema', lemma: 'σῆμα', type: 'root', lang: 'greek', coreImage: '标志·征象' },
      { form: 'tic', lemma: '-ικός', type: 'suffix', lang: 'greek', coreImage: '具有…性质的' },
    ],
    morphemeGloss:
      'apo-(离开、避开) + sema(标志) + -tic(具有…性质的)：以醒目体色打出「离我远点」的标志的 → 有警戒色的',
    mnemonic:
      '箭毒蛙披着红黑相间的外衣蹲在绿叶上，像贴了一张 σῆμα(标志)：颜色越刺眼，越是在喊 apo(走开)——这套靠颜色保命的外衣，就是 aposematic',
    examples: [
      {
        en: 'The wasp’s yellow-and-black stripes are aposematic, warning birds that the sting is painful.',
        zh: '黄蜂的黄黑条纹具有警戒作用，警告鸟类它的蜇刺很疼。',
      },
    ],
    collocations: ['aposematic coloration', 'aposematic markings', 'an aposematic pattern'],
    synonyms: ['warning-coloured', 'warningly marked'],
    cognates: SEMA_COGNATES.filter((s) => s !== 'aposematic'),
    irregularities: [
      '生物学事实：aposematic 术语来自 aposematism（警戒态），指动物用高对比、易辨识的体色向捕食者宣告「我有毒 / 难吃」；典型例子是毒箭蛙、黄蜂、瓢虫的红黑或黄黑配色，与之相对的是 camouflage（保护色 / 隐蔽色）。',
      '前缀义：apo- 在此取「离开、避开」（希腊 ἀπό），与 apogee(远地点，apo + gē 远离大地) 的 apo- 同源，字面「带有让人避开的标志」。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
  {
    surface: 'semasiology',
    pos: 'n',
    cefr: 'C2',
    gloss: '词义学（研究词的意义及其变化的学科）',
    decomposition: [
      { form: 'sema', lemma: 'σῆμα', type: 'root', lang: 'greek', coreImage: '标志·征象' },
      { form: 'si', lemma: '-σία（σημασία「意义」的词干尾）', type: 'suffix', lang: 'greek', coreImage: '意义·指称' },
      { form: 'ology', lemma: '-λογία', type: 'suffix', lang: 'greek', coreImage: '学科·论述' },
    ],
    morphemeGloss:
      'sema(标志、意义，σῆμα) + -sio-(σημασία「意义、指称」的词干尾) + -ology(学科)：把「词的意义如何形成与变化」当对象研究 → 词义学',
    mnemonic:
      '「foot」从脚走到山脚、页脚、球队的 foot：semasiology 追踪的正是一个 σῆμα(标志)在几百年里如何一脚一脚踩出好几个意思',
    examples: [
      {
        en: 'An older textbook of semasiology traces how the senses of “head” spread from body part to leader and top.',
        zh: '一本较早的词义学教材梳理了 head 的义项如何从「头部」扩展到「首领」和「顶端」。',
      },
    ],
    collocations: ['historical semasiology', 'a treatise on semasiology', 'the semasiology of the verb'],
    synonyms: ['word-meaning study', 'the study of word senses'],
    cognates: SEMA_COGNATES.filter((s) => s !== 'semasiology'),
    irregularities: [
      '术语冷僻度：semasiology 是 19 世纪欧洲语言学常用术语，现代英语学界更常说 semantics 或 lexical semantics；本词与 semantics 近义但更冷僻，gloss 取「词义学（聚焦词义）」与之区分。',
      '构词串讲：-sio- 来自 σημασία「意义、指称」（σημαίνειν 的名词化），-logy 是学科尾；sema + si + ology 字面即「研究标志所承载之意义的学问」，落点在词。',
    ],
    frequencyRank: 250000,
    difficulty: 3,
  },
];

const SEMA_CLOZE: DraftCloze[] = [
  {
    wordId: 'semaphore',
    sentence: 'Before electric signals, a railway ____ swung its arms to tell the next station whether the line was clear.',
  },
  {
    wordId: 'semantics',
    sentence: 'The textbook chapter on ____ explains how the same sentence can mean different things in different contexts.',
  },
  {
    wordId: 'semiotics',
    sentence: 'A course in ____ treats traffic lights, facial expressions, and brand logos as systems that all carry meaning.',
  },
  {
    wordId: 'aposematic',
    sentence: 'The frog’s ____ skin advertises its toxicity to any predator that learns to link red with poison.',
  },
  {
    wordId: 'semasiology',
    sentence: 'In this older textbook, ____ is defined narrowly as the study of how the senses of single words change over time.',
  },
];

const SEMA_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'semaphore',
    translation: '在电信号出现之前，一台铁路信号机靠摆动手臂告诉下一站线路是否畅通。',
    explanation:
      'a railway ______ 中空位是名词，swung its arms 与 tell the next station whether the line was clear 说明它是一台用机械动作传信的铁路设备；Before electric signals 给出时代背景。sema(标志) + -phore(携带、传送) 即「替人举出标志传送消息的装置」，故选 semaphore；semantics、semiotics、semasiology 都是学科，不会长在铁轨旁摆动手臂，aposematic 是形容词，词性不符。',
  },
  {
    wordId: 'semantics',
    translation: '教科书中讲语义学的这一章解释了：同一句话为何在不同语境中会有不同的含义。',
    explanation:
      'The textbook chapter on ______ 中空位是介词 on 后的学科名词，explains how the same sentence can mean different things in different contexts 直接给出研究对象——句子的意义随语境变化；textbook chapter 指语言学教材。sem(标志，σῆμα) + ant(σημαίνω 表「指称」的词干) + -ics(学科) 即「研究指称与意义的学科」，故选 semantics；semasiology 只聚焦单个词的义项，不能解释「整句话」的意义变化，semiotics 研究包括交通灯、手势在内的一切符号系统，句中没有任何非语言符号，aposematic 是形容词。',
  },
  {
    wordId: 'semiotics',
    translation: '一门符号学课程把交通灯、面部表情和品牌标识都当作承载意义的系统来分析。',
    explanation:
      'A course in ______ 中空位是介词 in 后的学科名词，treats traffic lights, facial expressions, and brand logos as systems that all carry meaning 列举的全是非语言符号；course 与 treats...as 把场景锁定在课堂分析。semio(符号，σημεῖον，σῆμα 的变体) + -tics(学科) 即「研究一切符号系统的学科」，故选 semiotics；semantics 只处理语言内部的意义，装不下交通灯与品牌标识，semasiology 只谈词义，同样覆盖不了手势与图像，semaphore 是信号装置、aposematic 是形容词，词性与语义均不符。',
  },
  {
    wordId: 'aposematic',
    translation: '这种青蛙色彩醒目的皮肤是在向天敌宣告它的毒性，凡是把红色和毒联系起来的捕食者都能读懂。',
    explanation:
      'The frog’s ______ skin 中空位是前置形容词修饰 skin，advertises its toxicity 与 learn to link red with poison 说明体色在充当警告信号，frog 与 predator 锁定动物行为学场景。apo-(离开、避开) + sema(标志) + -tic(具有…性质的) 即「以醒目颜色打出让人避开的标志」，故选 aposematic；本根其余四词都是名词，不能放在 skin 之前作定语，词性隔离即唯一，且 semaphore 是铁路装置、三门学科都无法「宣告毒性」。',
  },
  {
    wordId: 'semasiology',
    translation: '在这本较早的教材里，词义学被狭义地定义为研究单个词的义项如何随时间变化的学科。',
    explanation:
      'In this older textbook, ______ is defined narrowly as 中空位是主语，需要学科名词；the study of how the senses of single words change over time 把范围明确收窄到「词的义项」，older 与 narrowly 两个词暗示这是旧称、窄称。sema(意义，σῆμα) + -sio-(σημασία「意义」的词干) + -ology(学科) 即「研究词义的学科」，故选 semasiology；semantics 是覆盖词、句、篇章的现代总学科，不会被 older textbook「狭义地」这样定义，semiotics 研究一切符号系统，范围比句中窄定义更宽，semaphore 是装置、aposematic 是形容词，词性不符。',
  },
];

const SEMA_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '替人举出标志的装置',
      gloss: 'sema + -phore(携带)：用臂板或旗子的位置传信',
      hook: '铁轨旁那根替铁路说话的臂板信号机',
      words: ['semaphore'],
    },
    {
      sense: '研究词句意义的学科',
      gloss: 'sem + -ant(指称) + -ics：意义如何随语境变化',
      hook: '同一句「苹果」换三种说法、仍要追到指称的研讨课',
      words: ['semantics'],
    },
    {
      sense: '研究一切符号的学科',
      gloss: 'semio(符号) + -tics：交通灯、表情、logo 都会「说话」',
      hook: '讲师把商场商标当诗题一样逐个拆读',
      words: ['semiotics'],
    },
    {
      sense: '以体色打出警告标志',
      gloss: 'apo-(离开) + sema + -tic：让捕食者一看就躲开',
      hook: '绿叶上那件红黑相间、像贴了「别碰我」告示的毒蛙外衣',
      words: ['aposematic'],
    },
    {
      sense: '研究词义变化的学科',
      gloss: 'sema + -sio-(意义) + -ology：旧称、窄称的词义学',
      hook: '追踪 foot 如何从「脚」踩出「山脚、页脚、球队」',
      words: ['semasiology'],
    },
  ],
  memoryHook:
    '希腊 σῆμα「标志、征象」：sem / sema / semio 是「标志」——举出去的标志是 semaphore，研究语言标志的是 semantics，研究所有标志的是 semiotics，用体色作标志的是 aposematic，专究词义标志的是 semasiology；五个词都在回答：这个标志到底在说什么。',
  analogies: [
    'semantics 与 semiotics 一层套一层：semantics 在语言这一种符号系统里研究意义，semiotics 把语言连同交通灯、表情、logo 一起放进「符号」大篮子；一个研究篮子里的苹果，一个研究整个水果摊。',
    'semantics 与 semasiology 一宽一窄：semantics 管词、句、篇章所有层级的意义，semasiology 只盯单个词的义项变化，且是更旧的叫法；一个学科总称，一个旧式专论。',
  ],
};

// ─────────────────────────── 组装配（按台账根序） ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'crypt',
    words: CRYPT_WORDS,
    cloze: CRYPT_CLOZE,
    clozeNotes: CRYPT_CLOZE_NOTES,
    rootMemory: CRYPT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词语义草稿，沿用台账；cryptomnesia 为 claude-fallback 补词，解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'color',
    words: COLOR_WORDS,
    cloze: COLOR_CLOZE,
    clozeNotes: COLOR_CLOZE_NOTES,
    rootMemory: COLOR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词语义草稿，沿用台账；color/colorful/colorless 为 claude-fallback 补词，与 chro 同义不同根，解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'gyr',
    words: GYR_WORDS,
    cloze: GYR_CLOZE,
    clozeNotes: GYR_CLOZE_NOTES,
    rootMemory: GYR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词语义草稿，沿用台账；gyrate/gyration 为 claude-fallback 补词，与 cycl 同为环意象不同根，解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'pand',
    words: PAND_WORDS,
    cloze: PAND_CLOZE,
    clozeNotes: PAND_CLOZE_NOTES,
    rootMemory: PAND_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词语义草稿，沿用台账；expanse/expansion/expansive 为 claude-fallback 补词，passus 与 pati 同形异源，解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'sema',
    words: SEMA_WORDS,
    cloze: SEMA_CLOZE,
    clozeNotes: SEMA_CLOZE_NOTES,
    rootMemory: SEMA_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词语义草稿，沿用台账；semiotics 为 claude-fallback 补词，词面 -sem-/-sema-/-semio-，解析/记忆 ai-draft',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-22',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-04',
  note: 'D15 M4 wave-4 组起草：crypt/color/gyr/pand/sema',
};
