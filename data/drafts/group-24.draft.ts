import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-4 组草稿 group-24：
 * cred（credo / creditus 相信·信赖）· can（cano / cantus 高歌·鸣唱）·
 * can-dog（canis 犬·忠犬）· can-reed（κάννα / κανών 芦苇·管）·
 * onym（ὄνυμα 名字·称号）。
 *
 * 硬边界（本组核心）：
 * - 同形异义三根 can / can-dog / can-reed 词面均呈 can-，按 coreImage 严格分家：
 *   鸣唱族（cantata / incantation / recant / canto / canticle）只标 cano / cantus；
 *   犬族（canine / canary / canicule / canid / canaille）标 canis；
 *   芦苇·管族（cane / canon / canister / cannon / canna）标 κάννα / κανών。
 *   三族互不列 cognates，decomposition lemma 不得互串。
 * - cred = 相信·信赖（credo / creditus）：credible（能被相信，褒/中）与 credulous
 *   （太容易去相信，贬）一褒一贬，credence 为书面「被采信的状态」，
 *   incredible = in- + cred + -ible。
 * - onym = 名字·称号（希腊 ὄνυμα）：与已落盘 nom（拉丁 nomen，nominate / nomenclature
 *   等）同义分工，本组 cognates 只收 ὄνυμα 族词，nom 族不入池。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行（lines 907–936）。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 520 词（data/batches/index 的 ALL_WORDS）∪ 本组 25 词；
 * wave-4 其他组（21–26 中非本组）尚未落盘，越池即 error。
 * can-reed 的 cannon / canna 为台账 claude-fallback 词，词源引文待证据层核验。
 */

// ─────────────────────────── cred（credo / creditus 相信·信赖） ───────────────────────────

const CRED_COGNATES = ['credit', 'credible', 'credence', 'credulous', 'incredible'] as const;

const CRED_WORDS: DraftWord[] = [
  {
    surface: 'credit',
    pos: 'n',
    cefr: 'B2',
    gloss: '信用；信贷额度；学分',
    decomposition: [
      {
        form: 'cred',
        lemma: 'credo / creditus',
        type: 'root',
        lang: 'latin',
        coreImage: '相信·信赖',
      },
      {
        form: 'it',
        lemma: '-itum / -itus（状态名词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '被相信的状态',
      },
    ],
    morphemeGloss:
      'cred-(相信) + -it(状态名词尾)：可以被相信、可以先支取后偿还的状态 → 信用、信贷额度；学校里“可被承认的学习成果” → 学分',
    mnemonic:
      '大学生每月收到银行短信“您的 credit 额度已提升”——银行敢先把钱交给你，是因为你每次都按时还；cred(信) 先行，钱在后面追',
    examples: [
      {
        en: 'After two years of paying every bill on time, she qualified for a much larger credit limit.',
        zh: '连续两年按时还清每笔账单后，她获得了高得多的信贷额度。',
      },
    ],
    collocations: ['build up credit', 'credit limit', 'store credit'],
    synonyms: ['credit line', 'borrowing power', 'financial trust'],
    antonyms: ['debt', 'default'],
    cognates: CRED_COGNATES.filter((s) => s !== 'credit'),
    irregularities: [
      'root-teaching-required：credit 是 cred「相信」根 B2 入口——cred-(被相信) + -it(状态) 把“信用”还原成“先被相信、后兑付”，学生由此抓住“银行凭什么敢先把钱给你”这条根，再进 credible(能被相信的) / incredible(不能被相信的) 就有共同抓手。',
      '多义与词性：credit 名词有“信用、学分、贷方余额”三常用义，三者共用“可被承认、可被兑付的信任”；作动词时意为“记入贷方、把…归功于”（credit the success to her team），本台账取名词。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
  {
    surface: 'credible',
    pos: 'adj',
    cefr: 'C1',
    gloss: '可信的，可靠的',
    decomposition: [
      {
        form: 'cred',
        lemma: 'credo / creditus',
        type: 'root',
        lang: 'latin',
        coreImage: '相信·信赖',
      },
      {
        form: 'ible',
        lemma: '-ibilis（能被…的）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '能被…的',
      },
    ],
    morphemeGloss:
      'cred-(相信) + -ible(能被…的)：能被人相信的 → 可信的、可靠的（多修饰证据、说法、人）',
    mnemonic:
      '记者拿到匿名爆料，先问一句“这人的话能信吗”：能被 cred(相信) 的才发稿，不能的直接进回收站——credible 就是这道发稿闸门',
    examples: [
      {
        en: 'The witness was the only credible source who could confirm the date of the meeting.',
        zh: '这名证人是唯一能证实会议日期的可靠来源。',
      },
    ],
    collocations: ['a credible witness', 'credible evidence', 'a credible explanation'],
    synonyms: ['believable', 'trustworthy', 'plausible'],
    antonyms: ['implausible', 'dubious'],
    cognates: CRED_COGNATES.filter((s) => s !== 'credible'),
    irregularities: [
      'root-teaching-required：credible 是 cred 根 C1 形容词锚点——cred(相信) + -ible(能被…的) 即“能被相信的”，与 credulous(太容易去相信的，贬) 一褒一贬构成同根对照，是讲清“相信的方向”的最省力入口。',
      '词义边界：credible 描述证据、说法、人“值得相信”，方向是“别人信它”；不要与 credulous(主动去信、且信得太快) 混用，两者只差一个后缀，语义方向相反。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'credence',
    pos: 'n',
    cefr: 'C2',
    gloss: '（书面）信任；采信',
    decomposition: [
      {
        form: 'cred',
        lemma: 'credo / creditus',
        type: 'root',
        lang: 'latin',
        coreImage: '相信·信赖',
      },
      {
        form: 'ence',
        lemma: '-entia（状态名词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '处于…的状态',
      },
    ],
    morphemeGloss:
      'cred-(相信) + -ence(状态)：相信这一状态 → （书面语）信任、采信；give / lend credence to = 让某种说法被采信',
    mnemonic:
      '学术会议上，教授把陶片纹样比对表摊开，全场对“此城曾与埃及通商”的说法才第一次有了 credence——信任不是喊出来的，是证据摆出来之后给出去的',
    examples: [
      {
        en: 'The fossil evidence lent credence to the theory that birds evolved from small theropods.',
        zh: '这批化石证据让“鸟类由小型兽脚类恐龙演化而来”的理论多了几分可信度。',
      },
    ],
    collocations: ['give credence to', 'lend credence to', 'lack credence'],
    synonyms: ['credibility', 'belief', 'trust'],
    cognates: CRED_COGNATES.filter((s) => s !== 'credence'),
    irregularities: [
      '书面语与搭配：credence 几乎只活在 give / lend credence to 与 lack credence 两个框架里，口语更常说 add weight to 或 make people believe；它指“说法被采信的状态”，不指钱包里的信用，与 credit 的金融义严格分开。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
  {
    surface: 'credulous',
    pos: 'adj',
    cefr: 'C2',
    gloss: '轻信的，易上当的（贬）',
    decomposition: [
      {
        form: 'cred',
        lemma: 'credo / creditus',
        type: 'root',
        lang: 'latin',
        coreImage: '相信·信赖',
      },
      {
        form: 'ulous',
        lemma: '-ulus + -ōsus（倾向于…的）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '倾向于…的',
      },
    ],
    morphemeGloss:
      'cred-(相信) + -ulous(倾向于…的)：总是倾向于去相信的 → 轻信的、易上当的（贬义，指不加辨别地信）',
    mnemonic:
      '诈骗短信里那句“恭喜您中奖”专发给 credulous 的人——他们不是不聪明，只是太愿意相信好消息先砸中自己',
    examples: [
      {
        en: 'The con artist emailed only the most credulous subscribers, promising returns no bank could match.',
        zh: '骗子只给最轻信的订阅者发邮件，许诺的回报高得没有哪家银行给得出。',
      },
    ],
    collocations: ['credulous investors', 'a credulous audience', 'credulous about claims'],
    synonyms: ['gullible', 'naive', 'over-trusting'],
    antonyms: ['sceptical', 'wary', 'doubtful'],
    cognates: CRED_COGNATES.filter((s) => s !== 'credulous'),
    irregularities: [
      '词义方向与词性：credulous 是“主动去相信、且信得太快”，通常修饰人，带明显贬义；credible 是“能被人相信”，修饰证据与说法，中性偏褒。二者只差一个后缀，方向相反，是本根最需要对比教学的一对。',
    ],
    frequencyRank: 50000,
    difficulty: 3,
  },
  {
    surface: 'incredible',
    pos: 'adj',
    cefr: 'B2',
    gloss: '难以置信的；极好的，了不起的',
    decomposition: [
      {
        form: 'in',
        lemma: 'in-（否定）',
        type: 'prefix',
        lang: 'latin',
        coreImage: '不·否定',
      },
      {
        form: 'cred',
        lemma: 'credo / creditus',
        type: 'root',
        lang: 'latin',
        coreImage: '相信·信赖',
      },
      {
        form: 'ible',
        lemma: '-ibilis（能被…的）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '能被…的',
      },
    ],
    morphemeGloss:
      'in-(不) + cred(相信) + -ible(能被…的)：不能被人相信的 → 难以置信的；口语中由“好到不敢信”转为“极好的，了不起的”',
    mnemonic:
      '跳水选手入水几乎不溅水花，全场第一反应是“我没法相信刚才那一跳”——incredible 既是“不信”，也是“太棒了”',
    examples: [
      {
        en: 'The climbers reached the summit in a blizzard, an incredible feat no one in the valley had expected.',
        zh: '登山者在暴风雪中登顶，这一惊人壮举是山谷里任何人都没料到的。',
      },
    ],
    collocations: ['incredible speed', 'an incredible story', 'simply incredible'],
    synonyms: ['unbelievable', 'amazing', 'astonishing'],
    antonyms: ['ordinary', 'expected'],
    cognates: CRED_COGNATES.filter((s) => s !== 'incredible'),
    irregularities: [
      'root-teaching-required：incredible 是 cred 根 B2 教学入口——in-(不) + cred(相信) + -ible(能被…的) 把“难以置信”与“极好”讲成同一件事：好到让人不敢信；学生由此同时拿下否定前缀 in- 与 cred 根，再进 credible 就只剩一个 in- 的差别。',
      '否定前缀 in-：此处 in- 读 /ɪn/，纯否定且不改变重音；与 incredible 构成最小对照的是 credible，板书时并排写 in-credible / credible 强化“加一个否定头”这一构词动作。',
    ],
    frequencyRank: 2000,
    difficulty: 1,
  },
];

const CRED_CLOZE: DraftCloze[] = [
  {
    wordId: 'credit',
    sentence: 'The bank raised her ______ after she repaid every loan months ahead of schedule.',
  },
  {
    wordId: 'credible',
    sentence: 'The editor would print the story only if a ______ source confirmed the dates in the memo.',
  },
  {
    wordId: 'credence',
    sentence: 'The new excavation findings lent ______ to the claim that the port once traded with Egypt.',
  },
  {
    wordId: 'credulous',
    sentence: 'The fraudster kept targeting the club’s most ______ members with fake prize notices.',
  },
  {
    wordId: 'incredible',
    sentence: 'The piano student played the whole sonata from memory, an ______ feat for a seven-year-old.',
  },
];

const CRED_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'credit',
    translation: '在她提前数月还清每笔贷款后，银行提高了她的信贷额度。',
    explanation:
      'raised her ____ 中空位是单数名词，after she repaid every loan 与 months ahead of schedule 说明它与按时还款表现挂钩，The bank 把场景锁定在金融授信；cred-(被相信) + -it(状态) 即“可被兑付的信任”，故选 credit；本根另一个名词 credence 指“相信”这一心理状态，固定用于 give / lend credence to，既不能被银行 raised，也不随还款行为提高。',
  },
  {
    wordId: 'credible',
    translation: '只有当可靠来源证实备忘录中的日期后，编辑才会刊登这篇报道。',
    explanation:
      'a ____ source 中空位是形容词修饰名词，The editor would print 与 only if 说明这是一道新闻真实性的门槛，confirmed the dates 是可核验的事实；cred-(相信) + -ible(能被…的) 即“能被人相信的”，故选 credible；credulous 通常修饰“人”且指信得太快（贬），不能修饰 source，incredible 意为不可信的，会让 only if 的条件自相矛盾。',
  },
  {
    wordId: 'credence',
    translation: '新的发掘发现让“这个港口曾与埃及通商”的说法多了几分可信度。',
    explanation:
      'lent ____ to the claim 是固定框架，空位需单数名词，且宾语是说法而非物品，The new excavation findings 是提供支持的证据；cred-(相信) + -ence(状态) 即“被采信的状态”，故选 credence；credit 虽同为名词，但指“信用、学分、信贷”，与 lend 连用会变成“把功劳记给某人”，无法表达证据使说法更可信。',
  },
  {
    wordId: 'credulous',
    translation: '骗子一直用虚假中奖通知，专挑俱乐部里最轻信的成员下手。',
    explanation:
      'the club’s most ____ members 中空位是形容词最高级修饰人，The fraudster kept targeting 与 fake prize notices 说明受害者是不加辨别就相信的人；cred-(相信) + -ulous(倾向于…的) 即“总倾向于相信”，故选 credulous；credible 描述证据或说法“值得相信”，不能修饰成员的受骗倾向，incredible 是“难以置信的”，与“上当”之间没有因果。',
  },
  {
    wordId: 'incredible',
    translation: '那个七岁的钢琴学生凭记忆弹完了整首奏鸣曲，这对她来说是不可思议的成就。',
    explanation:
      'an ____ feat for a seven-year-old 中空位是形容词修饰名词 feat，played the whole sonata from memory 与 seven-year-old 形成年龄与难度的反差；in-(不) + cred(相信) + -ible(能被…的) 即“好到不敢相信”，故选 incredible；credible 只是“可信的”，放在 feat 前是普通评价，表达不出年龄反差带来的震惊，credulous 修饰“人”而非成就。',
  },
];

const CRED_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '可被兑付的信任',
      gloss: 'cred- + -it：被相信的状态，可先支取、后偿付',
      hook: '按时还款两年后，银行悄悄把额度调高',
      words: ['credit'],
    },
    {
      sense: '能被人相信',
      gloss: 'cred- + -ible：证据或说法值得采信',
      hook: '记者发稿前核对的那条匿名线索',
      words: ['credible'],
    },
    {
      sense: '被采信的状态（书面）',
      gloss: 'cred- + -ence：让某种说法获得信任',
      hook: '陶片比对表摆上桌，通商说不再只是猜想',
      words: ['credence'],
    },
    {
      sense: '总倾向于相信',
      gloss: 'cred- + -ulous：信得太快、不加辨别（贬）',
      hook: '收到“恭喜中奖”还立刻点开链接的人',
      words: ['credulous'],
    },
    {
      sense: '不能被相信 / 好到不敢信',
      gloss: 'in- + cred- + -ible：否定“可相信”，口语转褒',
      hook: '七岁孩子凭记忆弹完整首奏鸣曲',
      words: ['incredible'],
    },
  ],
  memoryHook:
    'credo / creditus「相信」：先被相信才能 credit，能被相信是 credible，让说法获得信任是 credence，信得太快是 credulous，好到不敢信是 incredible；cred 五词的分歧只在“相信的方向与程度”。',
  analogies: [
    'credible 与 credulous 是同根的褒贬两面：-ible 问“这个说法配不配被相信”，-ulous 问“这个人是不是太急着相信”；证据值得信是褒，人见什么都信是贬。',
    'credit 与 credence 是“信任”的两种落点：credit 落在账上，是能先支取后偿还的钱；credence 落在心里，是证据摆出来之后说法被采信。',
  ],
};

// ─────────────────────────── can（cano / cantus 高歌·鸣唱） ───────────────────────────

const CAN_COGNATES = ['cantata', 'incantation', 'recant', 'canto', 'canticle'] as const;

const CAN_WORDS: DraftWord[] = [
  {
    surface: 'cantata',
    pos: 'n',
    cefr: 'C1',
    gloss: '康塔塔，声乐套曲',
    decomposition: [
      {
        form: 'cant',
        lemma: 'cano / cantus',
        type: 'root',
        lang: 'latin',
        coreImage: '高歌·鸣唱',
      },
      {
        form: 'ata',
        lemma: '-ata（意大利语动作名词尾）',
        type: 'suffix',
        lang: 'other',
        coreImage: '被做出来的一部作品',
      },
    ],
    morphemeGloss:
      'cant-(唱) + -ata(意大利语动作名词尾)：被唱出来的一部完整作品 → 康塔塔（含独唱、合唱与乐队的声乐曲）',
    mnemonic:
      '教堂周日演出的节目单上，Cantata 那一栏全是唱的——cant(唱) + ata(作品)，和 sonata(奏鸣曲，靠乐器响的) 一字之差：一个用人声，一个用琴弦',
    examples: [
      {
        en: 'The choir rehearsed a festive cantata for Sunday, with two soloists and a small string ensemble.',
        zh: '合唱团为周日排练了一首欢快的康塔塔，由两名独唱和一支小型弦乐团伴奏。',
      },
    ],
    collocations: ['a choral cantata', 'a Bach cantata', 'perform a cantata'],
    synonyms: ['choral work', 'vocal composition'],
    cognates: CAN_COGNATES.filter((s) => s !== 'cantata'),
    irregularities: [
      '意大利语借词与对照：cantata 字面“被唱出来的（作品）”，与 sonata（被奏响的）相对；演唱编制常含独唱、合唱与乐队，篇幅小于歌剧，是巴洛克教堂音乐的常见体裁。',
    ],
    frequencyRank: 40000,
    difficulty: 2,
  },
  {
    surface: 'incantation',
    pos: 'n',
    cefr: 'C1',
    gloss: '咒语，符咒（有节奏的念诵）',
    decomposition: [
      {
        form: 'in',
        lemma: 'in-（对着、向内）',
        type: 'prefix',
        lang: 'latin',
        coreImage: '对着·施加于',
      },
      {
        form: 'cant',
        lemma: 'cano / cantus',
        type: 'root',
        lang: 'latin',
        coreImage: '高歌·鸣唱',
      },
      {
        form: 'ation',
        lemma: '-ātiō（行为名词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '行为或其结果',
      },
    ],
    morphemeGloss:
      'in-(对着) + cant(唱) + -ation(行为名词)：对着某物有节奏地唱念 → 咒语，符咒',
    mnemonic:
      '女巫围着药锅低声哼一段有韵律的话——那串 cant(唱) 出来、专对着锅里“施法”的声音，就是 incantation；魔法世界里的咒语，本职都是唱歌',
    examples: [
      {
        en: 'Before opening the sealed jar, she recited an incantation her grandmother had taught her.',
        zh: '打开那只封死的罐子之前，她念了一遍祖母教给她的咒语。',
      },
    ],
    collocations: ['mutter an incantation', 'chant an incantation', 'a magic incantation'],
    synonyms: ['spell', 'charm', 'conjuration'],
    cognates: CAN_COGNATES.filter((s) => s !== 'incantation'),
    irregularities: [
      '搭配与语域：incantation 作可数名词，常与 chant / mutter / recite 连用，强调固定节奏与韵律；与普通 words 的区别在于，念诵者相信它能改变现实，多见于神话、奇幻与民俗叙述。',
    ],
    frequencyRank: 45000,
    difficulty: 2,
  },
  {
    surface: 'recant',
    pos: 'v',
    cefr: 'C2',
    gloss: '公开撤回（言论、信仰）；放弃',
    decomposition: [
      {
        form: 're',
        lemma: 're-（回、向后）',
        type: 'prefix',
        lang: 'latin',
        coreImage: '回·向后',
      },
      {
        form: 'cant',
        lemma: 'cano / cantus',
        type: 'root',
        lang: 'latin',
        coreImage: '高歌·鸣唱',
      },
    ],
    morphemeGloss:
      're-(回) + cant(唱)：把唱出去的话再唱回来 → 公开撤回先前的言论或信仰',
    mnemonic:
      '法庭上话一出口就后悔，于是 re(回) + cant(唱)：把刚才那句“我看见了”原样唱回去——说出去的话被唱回头，就是 recant',
    examples: [
      {
        en: 'Faced with contradictory evidence, the historian chose to recant the claim in his next lecture.',
        zh: '面对相互矛盾的证据，这位历史学家决定在下一次讲座中撤回那个说法。',
      },
    ],
    collocations: ['recant a statement', 'recant under pressure', 'refuse to recant'],
    synonyms: ['retract', 'withdraw', 'take back'],
    antonyms: ['affirm', 'maintain'],
    cognates: CAN_COGNATES.filter((s) => s !== 'recant'),
    irregularities: [
      '正式动词与宾语：recant 的宾语通常是 statement / belief / confession；宗教史语境指公开放弃被指为异端的信仰，新闻语境指收回先前言论，均含“当众改口”这一正式性。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'canto',
    pos: 'n',
    cefr: 'C2',
    gloss: '（长诗的）章，歌',
    decomposition: [
      {
        form: 'cant',
        lemma: 'cano / cantus',
        type: 'root',
        lang: 'latin',
        coreImage: '高歌·鸣唱',
      },
      {
        form: 'o',
        lemma: '-o（意大利语名词尾）',
        type: 'suffix',
        lang: 'other',
        coreImage: '可唱诵的一段',
      },
    ],
    morphemeGloss:
      'cant-(唱) + -o(意大利语名词尾)：长诗中可以唱诵的一段 → （长诗的）章，歌',
    mnemonic:
      '《神曲》每一段的开头都写着“唱”：但丁把诗分成三部、上百个 canto——cant(唱) + o(段)，一部长诗里能唱出来的一章，就是一 canto',
    examples: [
      {
        en: 'The scholar devoted an entire seminar to the opening canto of Dante’s Inferno.',
        zh: '这位学者用了一整节研讨课来讲但丁《地狱篇》的开篇一歌。',
      },
    ],
    collocations: ['the opening canto', 'each canto of the poem', 'canto twelve'],
    synonyms: ['chapter', 'book', 'section'],
    cognates: CAN_COGNATES.filter((s) => s !== 'canto'),
    irregularities: [
      '文学术语与复数：canto 特指长篇叙事诗的分章（但丁《神曲》、拜伦《唐璜》），不是普通 chapter；复数写作 cantos 或沿用意大利语 canti 两种形式并存。',
    ],
    frequencyRank: 70000,
    difficulty: 3,
  },
  {
    surface: 'canticle',
    pos: 'n',
    cefr: 'C2',
    gloss: '圣歌，赞美歌',
    decomposition: [
      {
        form: 'cant',
        lemma: 'cano / cantus',
        type: 'root',
        lang: 'latin',
        coreImage: '高歌·鸣唱',
      },
      {
        form: 'icle',
        lemma: '-culus（指小后缀）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '短小的',
      },
    ],
    morphemeGloss:
      'cant-(唱) + -icle(指小)：短小的唱诵 → 圣歌，赞美歌（礼拜中唱的短歌）',
    mnemonic:
      '教堂里没有乐器，会众清唱一首古老的小歌——cant(唱) + -icle(小)，短到人人会背、张口就来的那几行，就是 canticle',
    examples: [
      {
        en: 'The nuns rose at dawn to sing an ancient canticle of praise in the quiet chapel.',
        zh: '修女们黎明起身，在安静的小教堂里唱起一首古老的赞美圣歌。',
      },
    ],
    collocations: ['sing a canticle', 'an ancient canticle', 'the Canticle of Canticles'],
    synonyms: ['hymn', 'psalm', 'chant'],
    cognates: CAN_COGNATES.filter((s) => s !== 'canticle'),
    irregularities: [
      '文体与体量：canticle 指礼拜仪式中的短赞美歌，多出自《诗篇》或《雅歌》；比 cantata 短得多，通常无乐队编制，靠会众齐唱，是“小称后缀”在词义上留下体量提示的实例。',
    ],
    frequencyRank: 65000,
    difficulty: 3,
  },
];

const CAN_CLOZE: DraftCloze[] = [
  {
    wordId: 'cantata',
    sentence: 'The choir sang a festive ______ for four soloists and a chamber orchestra on Christmas Eve.',
  },
  {
    wordId: 'incantation',
    sentence: 'The old woman muttered a rhythmic ______ over the herbs to drive sickness from the house.',
  },
  {
    wordId: 'recant',
    sentence: 'After the witness saw the security footage, he agreed to ______ the story he had told police.',
  },
  {
    wordId: 'canto',
    sentence: 'Each seminar this term examines one ______ of Dante’s long journey through the afterlife.',
  },
  {
    wordId: 'canticle',
    sentence: 'The nuns rose at dawn to sing an ancient ______ of praise in the quiet chapel.',
  },
];

const CAN_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'cantata',
    translation: '圣诞夜，合唱团为四名独唱歌手和一支室内乐队演唱了一首欢快的康塔塔。',
    explanation:
      'sang a festive ____ 中空位是单数名词，for four soloists and a chamber orchestra 说明这是一部配独唱与乐队的完整声乐作品，The choir 与 Christmas Eve 锁定教堂演出；cant-(唱) + -ata(意大利语作品尾) 即“被唱出来的作品”，故选 cantata；canticle 是短小的会众圣歌，不会配四名独唱与乐队，canto 是长诗的章，与 orchestra 无法搭配。',
  },
  {
    wordId: 'incantation',
    translation: '老妇人在草药上方低声念诵一段有节奏的咒语，要把病痛赶出屋子。',
    explanation:
      'muttered a rhythmic ____ 中空位是单数名词，rhythmic 与 muttered 说明它是有韵律的念诵，over the herbs 与 drive sickness 设定了施法场景；in-(对着) + cant(唱) + -ation(行为) 即“对着某物唱念”，故选 incantation；cantata 与 canticle 都是正式演唱的音乐作品，不会被 muttered over the herbs，canto 是诗歌的章，不能驱赶病痛。',
  },
  {
    wordId: 'recant',
    translation: '看到监控录像后，证人同意撤回他先前告诉警方的说法。',
    explanation:
      'agreed to 后需要动词，the story he had told police 是它的宾语，After the witness saw the security footage 说明新证据使旧话作废；re-(回) + cant(唱) 即“把唱出去的话唱回来”，故选 recant；本根其余四词均为名词，无法填在 to 之后，词性隔离即排除全部干扰。',
  },
  {
    wordId: 'canto',
    translation: '本学期每节研讨课精读但丁《神曲》中关于死后旅程的一“歌”。',
    explanation:
      'examines one ____ 中空位是单数名词，one 提示长篇作品的分段单位，Dante’s long journey 与 each seminar 指向但丁长诗的章节；cant-(唱) + -o(意大利语名词尾) 即长诗中可唱诵的一段，故选 canto；cantata 是独立的声乐作品，canticle 是礼拜短歌，都不能被 Dante’s long journey 切成 many segments。',
  },
  {
    wordId: 'canticle',
    translation: '修女们黎明起身，在安静的小教堂里唱起一首古老的赞美圣歌。',
    explanation:
      'rose at dawn to sing an ancient ____ 中空位是单数名词，in the quiet chapel 与 of praise 指明礼拜用的短歌，The nuns 与无乐队编制暗示靠人声齐唱；cant-(唱) + -icle(指小) 即短小的唱诵，故选 canticle；cantata 是带独唱与乐队的大型作品，与修女无伴奏齐唱的场景不符，canto 是长诗的章，不能在教堂中被 sing。',
  },
];

const CAN_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '被唱出来的声乐作品',
      gloss: 'cant- + -ata：含独唱、合唱与乐队的完整声乐曲',
      hook: '教堂节目单上“这一栏全是唱的”',
      words: ['cantata'],
    },
    {
      sense: '对着某物唱念',
      gloss: 'in- + cant- + -ation：有节奏地念诵以施加影响',
      hook: '围着药锅低声哼出的那段韵文',
      words: ['incantation'],
    },
    {
      sense: '把唱出去的话唱回来',
      gloss: 're- + cant-：公开收回先前的言论或信仰',
      hook: '法庭上把“我看见了”原样唱回头',
      words: ['recant'],
    },
    {
      sense: '长诗中可唱诵的一段',
      gloss: 'cant- + -o：长篇叙事诗的分章',
      hook: '但丁《神曲》每一段开头的“唱”',
      words: ['canto'],
    },
    {
      sense: '短小的唱诵',
      gloss: 'cant- + -icle：礼拜中人人齐唱的短歌',
      hook: '无伴奏、张口就来的几行赞美词',
      words: ['canticle'],
    },
  ],
  memoryHook:
    'cano / cantus「高歌·鸣唱」：cant 是“唱”——唱出来的作品是 cantata，对着施法地唱是 incantation，把话唱回来是 recant，长诗里能唱的一段是 canto，短到人人会唱的圣歌是 canticle。',
  analogies: [
    'cantata 与 canticle 都是“唱出来的”，但体量不同：cantata 像一部有独唱与乐队的声乐剧，canticle 是礼拜里人人齐唱的几行短歌；一个搬上舞台，一个留在教堂。',
    'recant 与其余四词方向相反：cantata / canto / canticle 把唱做出来，recant 把唱出来的话收回去；re-(回) 一转身，同一根就从“创作”变成“撤回”。',
  ],
};

// ─────────────────────────── can-dog（canis 犬·忠犬） ───────────────────────────

const CAN_DOG_COGNATES = ['canine', 'canary', 'canicule', 'canid', 'canaille'] as const;

const CAN_DOG_WORDS: DraftWord[] = [
  {
    surface: 'canine',
    pos: 'adj',
    cefr: 'C1',
    gloss: '犬的；犬科的；似犬的',
    decomposition: [
      {
        form: 'can',
        lemma: 'canis',
        type: 'root',
        lang: 'latin',
        coreImage: '犬·忠犬',
      },
      {
        form: 'ine',
        lemma: '-īnus（属于…的）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '属于…的',
      },
    ],
    morphemeGloss:
      'can-(犬) + -ine(属于…的)：属于犬的 → 犬的、犬科的；形状似犬牙的 → canine teeth 犬齿',
    mnemonic:
      '宠物医院挂号单上有一栏 species，写 dog 太口语，写 canine 才专业——can(犬) + ine(属于)，犬科专用的形容词',
    examples: [
      {
        en: 'The shelter vaccinates every canine resident before it is put up for adoption.',
        zh: '收容所在每只犬科住客被送出领养之前，都会先给它接种疫苗。',
      },
    ],
    collocations: ['canine behaviour', 'canine teeth', 'a canine vaccine'],
    synonyms: ['doglike', 'of dogs', 'canid'],
    antonyms: ['feline'],
    cognates: CAN_DOG_COGNATES.filter((s) => s !== 'canine'),
    irregularities: [
      '词义扩展与词性：canine 本义“犬的”，解剖学中 canine teeth 指犬齿（尖牙，因形似犬牙得名）；作名词时 canine 可泛指犬科动物或指一颗犬齿，本台账取形容词“犬的、犬科的”。',
    ],
    frequencyRank: 35000,
    difficulty: 2,
  },
  {
    surface: 'canary',
    pos: 'n',
    cefr: 'B2',
    gloss: '金丝雀',
    decomposition: [
      {
        form: 'can',
        lemma: 'canis',
        type: 'root',
        lang: 'latin',
        coreImage: '犬·忠犬',
      },
      {
        form: 'ary',
        lemma: '-āriae / -y（来自…之地）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '来自某地的事物',
      },
    ],
    morphemeGloss:
      'can-(犬) + -ary(来自…之地)：来自“多犬之岛”的鸟 → 金丝雀（加那利群岛拉丁名 Canariae insulae“多犬之岛”，岛上的鸟遂称 canary）',
    mnemonic:
      '金丝雀为什么和狗有关？加那利群岛的古名是 Canariae insulae“狗很多的岛”——can(犬) 有了地名，地名又给了鸟名；矿工再把它带下井，canary 从此是替人试毒的预警员',
    examples: [
      {
        en: 'Miners once carried a canary into the shaft, and its silence warned them of deadly gas.',
        zh: '矿工过去会把一只金丝雀带进坑道，鸟一安静，就说明瓦斯正在积聚。',
      },
    ],
    collocations: ['sing like a canary', 'a canary in the coal mine', 'a pet canary'],
    synonyms: ['serin', 'cage bird'],
    cognates: CAN_DOG_COGNATES.filter((s) => s !== 'canary'),
    irregularities: [
      'root-teaching-required：canary 是 canis「犬」根 B2 教学入口——金丝雀与狗看似无关，词源链 Canariae insulae（“多犬之岛”）→ Canary Islands → canary 却把群岛名与 can(犬) 直接连起来；学生一旦记住“加那利＝犬岛”，canis 根就有了第一个 B2 锚点。',
      '习语与比喻：sing like a canary 指“告密、招供”（借笼中鸟引吭之意），a canary in the coal mine 比喻“早期预警指标”；两个习语都建立在金丝雀鸣叫与警觉的特性上。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
  {
    surface: 'canicule',
    pos: 'n',
    cefr: 'C2',
    gloss: '伏天，酷暑期',
    decomposition: [
      {
        form: 'cani',
        lemma: 'canis',
        type: 'root',
        lang: 'latin',
        coreImage: '犬·忠犬（此处指大犬座）',
      },
      {
        form: 'cule',
        lemma: '-culus（指小后缀）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '指小',
      },
    ],
    morphemeGloss:
      'cani-(犬，指大犬座 Sirius“狗星”) + -cule(指小，canicula“小犬”)：小犬星座偕日升起的时段 → 伏天，一年中最热的日子',
    mnemonic:
      '夏夜天边升起大犬座 Sirius，老农说“狗星出来了，天要烤人了”——cani(犬座) + -cule(小)，那几天就是 canicule，中文的“三伏天”',
    examples: [
      {
        en: 'Offices close for two weeks in August when the canicule turns the city into an oven.',
        zh: '八月的伏天把城市变成烤炉，办公室会连着关上两个星期。',
      },
    ],
    collocations: ['the August canicule', 'endure the canicule', 'a canicule warning'],
    synonyms: ['dog days', 'heat wave'],
    cognates: CAN_DOG_COGNATES.filter((s) => s !== 'canicule'),
    irregularities: [
      '词源链：canicule 源自拉丁 canicula“小犬”，是 canis 的指小形式，本指天狼星 Sirius（Dog Star“狗星”）偕日升的时节；古罗马人以狗星升起为一年最热的开端，故该词由星象转指“伏天”。',
    ],
    frequencyRank: 80000,
    difficulty: 3,
  },
  {
    surface: 'canid',
    pos: 'n',
    cefr: 'C2',
    gloss: '犬科动物',
    decomposition: [
      {
        form: 'can',
        lemma: 'canis',
        type: 'root',
        lang: 'latin',
        coreImage: '犬·忠犬',
      },
      {
        form: 'id',
        lemma: '-id（…科成员）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '科属中的一员',
      },
    ],
    morphemeGloss:
      'can-(犬) + -id(科属成员)：犬科（Canidae）的一员 → 犬科动物（狗、狼、狐、豺等）',
    mnemonic:
      '动物园解说牌上写着 canid，下面才列出 dog / wolf / fox——can(犬) + id(科的成员)，凡是“长得像狗的”，都挂在这一行',
    examples: [
      {
        en: 'The fox, a highly adaptable canid, now hunts both forest mice and city scraps.',
        zh: '狐狸是一种适应力极强的犬科动物，如今既捕食林间田鼠，也翻找城市里的残羹。',
      },
    ],
    collocations: ['a wild canid', 'canid species', 'a small canid'],
    synonyms: ['canine', 'dog relative'],
    cognates: CAN_DOG_COGNATES.filter((s) => s !== 'canid'),
    irregularities: [
      '术语分工：canid 是动物分类学名词，指犬科（Canidae）成员；canine 既可作形容词“犬的”也可泛指犬科动物，canid 则几乎只出现在分类学与科普文本中，精确度更高、日常使用更少。',
    ],
    frequencyRank: 75000,
    difficulty: 3,
  },
  {
    surface: 'canaille',
    pos: 'n',
    cefr: 'C2',
    gloss: '暴民，下层人（贬）',
    decomposition: [
      {
        form: 'can',
        lemma: 'canis',
        type: 'root',
        lang: 'latin',
        coreImage: '犬·忠犬',
      },
      {
        form: 'aille',
        lemma: '-aille（法语集合名词尾）',
        type: 'suffix',
        lang: 'french',
        coreImage: '一群…的人',
      },
    ],
    morphemeGloss:
      'can-(犬) + -aille(法语集合后缀，一群…)：被蔑视为“狗一样”的人群 → 暴民，下层民众（贬义，法语 canaille 借词）',
    mnemonic:
      '贵族关窗骂街上的“狗东西”，法语把这群人叫 canaille——can(犬) + -aille(一群)，字面“一群狗”，词典释义“暴民”',
    examples: [
      {
        en: 'The royalist pamphlet dismissed the marchers as canaille who understood nothing of policy.',
        zh: '那份保皇派小册子把游行者贬作一伙什么都不懂的暴民。',
      },
    ],
    collocations: ['the Parisian canaille', 'a mob of canaille', 'despise the canaille'],
    synonyms: ['rabble', 'mob', 'riffraff'],
    antonyms: ['aristocracy', 'elite'],
    cognates: CAN_DOG_COGNATES.filter((s) => s !== 'canaille'),
    irregularities: [
      '语体与态度：canaille 是法语借词，字面“一群狗”，用于指“暴民、下层人”，带明显的阶层蔑视；现代英语极少使用，只见于历史叙述或刻意居高临下的文字，教学必须标明贬义与冒犯性。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
];

const CAN_DOG_CLOZE: DraftCloze[] = [
  {
    wordId: 'canine',
    sentence: 'The new volunteers learned to read each ______ visitor’s posture before opening the kennel door.',
  },
  {
    wordId: 'canary',
    sentence: 'The miner tied a ______ to the cage’s perch, knowing the bird would fall silent in bad air.',
  },
  {
    wordId: 'canicule',
    sentence: 'Every August the ______ drives office workers to the river in the late afternoon.',
  },
  {
    wordId: 'canid',
    sentence: 'Biologists confirmed the tracks belonged to a wild ______, most likely a red fox.',
  },
  {
    wordId: 'canaille',
    sentence: 'The pamphlet blamed the riot on the ______, whom it described as drunk and lawless.',
  },
];

const CAN_DOG_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'canine',
    translation: '新来的志愿者在打开狗舍门之前，先学会读懂每一只犬科住客的姿态。',
    explanation:
      'each ____ visitor’s posture 中空位是形容词修饰名词 visitor，opened the kennel door 与 volunteers 把场景锁定在犬舍照护，read each visitor’s posture 是上岗前的必修训练；can-(犬) + -ine(属于…的) 即“属于犬的”，故选 canine；本根其余四词在台账中均为名词，无法放在 visitor 前作定语，词性隔离即排除全部干扰。',
  },
  {
    wordId: 'canary',
    translation: '矿工把一只金丝雀系在笼中栖木上，他知道空气变坏时鸟会安静下来。',
    explanation:
      'tied a ____ to the perch 中空位是单数名词，The miner 与 fall silent in bad air 指向矿井瓦斯预警这一历史场景，the bird 一词直接点明答案是鸟；can-(犬，经“多犬之岛”的地名而来) + -ary(来自…之地) 即加那利群岛的鸟，故选 canary；canid 与 canine 是犬科动物、canicule 是酷暑期，都不会被矿工当作气体检測器。',
  },
  {
    wordId: 'canicule',
    translation: '每年八月，伏天的酷热把上班族赶到傍晚的河边。',
    explanation:
      'Every August the ____ drives office workers 中空位是单数名词作主语，drives…to the river 与 in the late afternoon 说明它是逼人避暑的天气现象，Every August 给出季节坐标；cani-(大犬座 Sirius“狗星”) + -cule(指小) 即“狗星升起的时节”，故选 canicule；canid 是动物、canary 是鸟、canaille 是人群，都不能 drives office workers 去河边。',
  },
  {
    wordId: 'canid',
    translation: '生物学家确认这些足迹属于一只野生犬科动物，很可能是赤狐。',
    explanation:
      'belonged to a wild ____ 中空位是单数名词，Biologists confirmed 与 most likely a red fox 是分类学判断，tracks 是野外动物留下的痕迹；can-(犬) + -id(科属成员) 即犬科一员，故选 canid；本根台账中 canine 的词性是形容词，a wild ____ 后需要名词，词性隔离即排除 canine，canary 是鸟、canaille 指人群，都不可能留下兽迹。',
  },
  {
    wordId: 'canaille',
    translation: '那份小册子把骚乱归咎于暴民，称他们醉酒且无法无天。',
    explanation:
      'blamed the riot on the ____ 中空位是单数名词作介词宾语，whom it described as drunk and lawless 说明被指认的是一群行为粗暴的人，The pamphlet 与 blamed 设定了推诿责任的立场；can-(犬) + -aille(法语集合尾) 即“一群狗一样的人”，故选 canaille；canid 与 canary 是动物，不能作 whom 的先行词，canicule 是天气现象，同样不能被描述为 drunk and lawless。',
  },
];

const CAN_DOG_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '属于犬的',
      gloss: 'canis + -īnus：犬科的、似犬的',
      hook: '宠物医院挂号单上 species 一栏的正式写法',
      words: ['canine'],
    },
    {
      sense: '来自“多犬之岛”的鸟',
      gloss: 'canis → Canariae insulae → Canary → canary',
      hook: '矿工提灯旁那只会因毒气安静下来的黄鸟',
      words: ['canary'],
    },
    {
      sense: '狗星升起的酷暑期',
      gloss: 'canis 指小 canicula → Sirius 偕日升的时节',
      hook: '夏夜天边升起大犬座，老农说天要烤人',
      words: ['canicule'],
    },
    {
      sense: '犬科的一员',
      gloss: 'canis + -id：犬科（Canidae）成员',
      hook: '动物园解说牌上 dog / wolf / fox 共享的那一行',
      words: ['canid'],
    },
    {
      sense: '被蔑称为“一群狗”的人（贬）',
      gloss: 'canis + 法语 -aille：一群狗一样的人',
      hook: '贵族关窗骂街上的“狗东西”',
      words: ['canaille'],
    },
  ],
  memoryHook:
    'canis「犬」：能被叫作犬的是 canine，来自“犬岛”的鸟是 canary，狗星升起的伏天是 canicule，犬科一员是 canid，被蔑称为“一群狗”的是 canaille；犬根五词从解剖、地名、星象、分类一路走到阶层蔑称。',
  analogies: [
    'canary 与 canicule 都绕着犬做转译：一个把“犬岛”的地名戴在鸟头上，一个把“狗星”的星象戴在酷暑头上；两个词面都看不见犬，词源却都从 canis 出发。',
    'canine 与 canid 是同一根的两种说法：canine 是日常与解剖里的“犬的”，canid 是分类学里的“犬科成员”；前者上口，后者精准。',
  ],
};

// ─────────────────────────── can-reed（κάννα / κανών 芦苇·管） ───────────────────────────

const CAN_REED_COGNATES = ['cane', 'canon', 'canister', 'cannon', 'canna'] as const;

const CAN_REED_WORDS: DraftWord[] = [
  {
    surface: 'cane',
    pos: 'n',
    cefr: 'B2',
    gloss: '手杖；甘蔗；藤条',
    decomposition: [
      {
        form: 'can',
        lemma: 'κάννα / κανών',
        type: 'root',
        lang: 'greek',
        coreImage: '芦苇·管',
      },
      {
        form: 'e',
        lemma: '-a / -e（词尾元音）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '名词词尾',
      },
    ],
    morphemeGloss:
      'can-(芦苇、管，一根中空的直杆) + -e(词尾)：芦苇般直而中空的杆 → 手杖；茎秆可榨糖的植物 → 甘蔗；柔韧的杆 → 藤条',
    mnemonic:
      '甘蔗和手杖看起来风马牛不相及，共同点是“一根直杆子”——can(芦苇杆) + e：手里拄的是 cane，嘴里咬的也是 cane',
    examples: [
      {
        en: 'He cut a length of hazel and whittled it into a walking cane for his grandmother.',
        zh: '他砍下一段榛木，削成一根手杖送给祖母。',
      },
    ],
    collocations: ['a walking cane', 'sugar cane', 'a cane chair'],
    synonyms: ['walking stick', 'reed stalk', 'sugarcane'],
    cognates: CAN_REED_COGNATES.filter((s) => s !== 'cane'),
    irregularities: [
      'root-teaching-required：cane 是 κάννα/κανών「芦苇·管」根 B2 入口——手杖与甘蔗看似无关，共用“一根中空直杆”这一核心意象，学生由此抓住 can=杆子，再进 canon(芦苇做的直尺→准则) 就有了共同抓手；与 can(鸣唱)/canis(犬) 同形异源，严禁混讲。',
      '多义与可数性：cane 三个常用义（手杖、甘蔗、藤条）都指向同一意象；指甘蔗时为不可数名词（sugar cane），指手杖或藤条时为可数名词，本台账取名词主用义。',
    ],
    frequencyRank: 22000,
    difficulty: 1,
  },
  {
    surface: 'canon',
    pos: 'n',
    cefr: 'B2',
    gloss: '准则，规范；正典',
    decomposition: [
      {
        form: 'can',
        lemma: 'κάννα / κανών',
        type: 'root',
        lang: 'greek',
        coreImage: '芦苇·管',
      },
      {
        form: 'on',
        lemma: '-ων（希腊语名词尾）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '名词词尾',
      },
    ],
    morphemeGloss:
      'can-(芦苇做的直尺，κανών 本义“直尺”) + -on(名词尾)：用来比直的尺 → 引申为衡量一切的标准 → 准则、规范；被公认为标准的作品集合 → 正典',
    mnemonic:
      '古希腊木匠拿一根直芦苇当尺子量木头，κανών 本义“直尺”；后来不量木头、改量规矩——canon 就是“那把人人都得照着比的尺”',
    examples: [
      {
        en: 'Medieval scholars spent centuries arguing over which gospels belonged in the biblical canon.',
        zh: '中世纪学者花了几个世纪争论哪些福音书应当列入《圣经》正典。',
      },
    ],
    collocations: ['the literary canon', 'a moral canon', 'the biblical canon'],
    synonyms: ['standard', 'rule', 'accepted body of works'],
    cognates: CAN_REED_COGNATES.filter((s) => s !== 'canon'),
    irregularities: [
      'root-teaching-required：canon 是 κανών「芦苇·管」根 B2 核心隐喻锚点——“芦苇做的直尺 → 准则 → 正典”这条链把一根中空草杆变成文化标准，学生一旦记住“canon 是那把尺”，希腊词根的隐喻力就立住了；与 can(鸣唱)/canis(犬) 同形异源，严禁混列 cognates。',
      '一词多义与专名：canon 既指规范、正典（the literary canon），也指教规（canon law）与教会咏祷教士（a cathedral canon）；作专有名词 Canon 是相机品牌，与词根本义无关。',
    ],
    frequencyRank: 28000,
    difficulty: 2,
  },
  {
    surface: 'canister',
    pos: 'n',
    cefr: 'C1',
    gloss: '（金属）罐，筒，容器',
    decomposition: [
      {
        form: 'can',
        lemma: 'κάννα / κανών',
        type: 'root',
        lang: 'greek',
        coreImage: '芦苇·管',
      },
      {
        form: 'ister',
        lemma: '-istrum / -ister（容器名词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '用来装东西的容器',
      },
    ],
    morphemeGloss:
      'can-(管、筒) + -ister(容器)：管状的容器 → 罐，筒（金属或密封容器）；词源经希腊 kanastron（形似中空管的编篮）→ 拉丁 canistrum → 英语 canister',
    mnemonic:
      '消防员从腰带上拧下一个密封 canister——“一根中空管子拿来装东西”，can(管) + ister(容器)，和 cane(杆子) 本是一家',
    examples: [
      {
        en: 'The firefighter pulled a fresh filter from a sealed canister before entering the smoke.',
        zh: '消防员在进入烟雾前，从一只密封罐里取出一枚新滤芯。',
      },
    ],
    collocations: ['a metal canister', 'a gas canister', 'a canister of film'],
    synonyms: ['container', 'tin', 'drum'],
    cognates: CAN_REED_COGNATES.filter((s) => s !== 'canister'),
    irregularities: [
      '词义与搭配：canister 指小型密封容器，常见于 gas canister（气罐）、coffee canister（咖啡罐）与 a canister of film（胶卷罐）；词源经希腊 kanastron 进入拉丁 canistrum，保留“中空管状”的核心。',
    ],
    frequencyRank: 42000,
    difficulty: 2,
  },
  {
    surface: 'cannon',
    pos: 'n',
    cefr: 'B2',
    gloss: '大炮，加农炮',
    decomposition: [
      {
        form: 'cann',
        lemma: 'κάννα / κανών',
        type: 'root',
        lang: 'greek',
        coreImage: '芦苇·管',
      },
      {
        form: 'on',
        lemma: '-one（意大利语指大后缀）',
        type: 'suffix',
        lang: 'other',
        coreImage: '指大：巨大的…',
      },
    ],
    morphemeGloss:
      'cann-(管、筒，经拉丁 canna / 意大利语 canna“管”) + -on(-one 指大)：一根巨大的管子 → 大炮，加农炮',
    mnemonic:
      '造船厂里工人把一根粗得离谱的 canna(管) 叫 cannone“大管子”，can(管) + -one(大)：管子粗到能塞进炮弹，就是 cannon',
    examples: [
      {
        en: 'From the fortress wall the defenders fired a single cannon at the ship in the bay.',
        zh: '守军从堡垒城墙上朝海湾里的那艘船开了一炮。',
      },
    ],
    collocations: ['fire a cannon', 'a cannon shot', 'cannon fodder'],
    synonyms: ['artillery piece', 'gun', 'ordnance'],
    cognates: CAN_REED_COGNATES.filter((s) => s !== 'cannon'),
    irregularities: [
      'root-teaching-required：cannon 是 κάννα/κανών「芦苇·管」根 B2 形象锚点——大炮的本体就是“一根巨大的管子”，can(管) + -one(大) 让 B2 学生一眼记住“管子放大的武器”；与 can(鸣唱)/canis(犬) 同形异源，严禁互列 cognates。',
      '台账 origin=claude-fallback：机械池未命中 κάννα/κανών「芦苇·管」义行，本词由 Claude 依 originForm 补，词源引文待证据层核验；词源链为希腊 κάννα → 拉丁 canna → 意大利语 cannone“大管子” → 英语 cannon。',
      '复数与派生：指具体火炮时复数 cannons，指炮的总类或总称时 cannon 亦可作复数；cannonade（炮击）、cannonball（炮弹）为同根派生。',
    ],
    frequencyRank: 30000,
    difficulty: 1,
  },
  {
    surface: 'canna',
    pos: 'n',
    cefr: 'C2',
    gloss: '美人蕉（多年生观赏植物）',
    decomposition: [
      {
        form: 'cann',
        lemma: 'κάννα / κανών',
        type: 'root',
        lang: 'greek',
        coreImage: '芦苇·管',
      },
      {
        form: 'a',
        lemma: '-a（植物名词尾）',
        type: 'suffix',
        lang: 'latin',
        coreImage: '植物名称',
      },
    ],
    morphemeGloss:
      'cann-(芦苇) + -a(植物名词尾)：长得像芦苇的观赏植物 → 美人蕉（Canna，叶宽花红的多年生草本）',
    mnemonic:
      '花坛里那株叶子像芭蕉、花红得发亮的植物，学名就叫 canna——can(芦苇) + a(植物名尾)：芦苇的亲戚，花开得却张扬得多',
    examples: [
      {
        en: 'The gardener lined the pond with canna, whose red flowers draw hummingbirds in summer.',
        zh: '园丁沿着池塘种了一圈美人蕉，夏天鲜红的花朵会引来蜂鸟。',
      },
    ],
    collocations: ['a bed of canna', 'canna lily', 'plant canna'],
    synonyms: ['canna lily', 'ornamental reed'],
    cognates: CAN_REED_COGNATES.filter((s) => s !== 'canna'),
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中 κάννα/κανών「芦苇·管」义行，本词由 Claude 依 originForm 补，词源引文待证据层核验；教学以“芦苇 → 观赏植物”为主线。',
      '与 cane 的分工：canna 指具体的观赏植物（学名 Canna 属），cane 取“手杖、甘蔗、藤条”的杆义；前者是花坛里的一株，后者是手里的一根，词面同源、所指不同。',
    ],
    frequencyRank: 85000,
    difficulty: 3,
  },
];

const CAN_REED_CLOZE: DraftCloze[] = [
  {
    wordId: 'cane',
    sentence: 'Grandfather refused a wheelchair and walked everywhere with his own carved ______.',
  },
  {
    wordId: 'canon',
    sentence: 'Scholars still debate which ancient letters belong in the Christian ______.',
  },
  {
    wordId: 'canister',
    sentence: 'The explorer refilled her stove from a small fuel ______ before the climb.',
  },
  {
    wordId: 'cannon',
    sentence: 'From the cliff-top battery the soldiers fired a single ______ at the retreating ship.',
  },
  {
    wordId: 'canna',
    sentence: 'Along the pond edge the gardener planted ______ whose broad red flowers feed the hummingbirds.',
  },
];

const CAN_REED_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'cane',
    translation: '爷爷不肯坐轮椅，拄着自己亲手削的木手杖走遍了整个镇子。',
    explanation:
      'with his own carved ____ 中空位是单数名词，refused a wheelchair 与 walked everywhere 说明它替代轮椅用来支撑行走，carved 指向木制日常器具；can-(芦苇·杆，一根中空直杆) + -e(词尾) 即“一根杆子”，故选 cane；canon 是抽象准则、canister 是容器、cannon 是武器、canna 是植物，都不能被 carved 后拿来走路。',
  },
  {
    wordId: 'canon',
    translation: '学者们至今仍在争论哪些古代书信应当被列入基督教正典。',
    explanation:
      'belong in the Christian ____ 中空位是单数名词，Scholars still debate 与 ancient letters 说明争论的是“哪些文本被承认”，the Christian 限定范围；can-(芦苇做的直尺) + -on(名词尾) 即“衡量文本取舍的标准”，故选 canon；cane 是手杖或甘蔗，装不进文本集合，canister / cannon / canna 分别是容器、武器、植物，与 letters 无关。',
  },
  {
    wordId: 'canister',
    translation: '登山前，探险者用一小罐燃料重新装满了她的炉子。',
    explanation:
      'from a small fuel ____ 中空位是单数名词，refilled her stove 说明容器里装的是驱动炉子的燃料，before the climb 设定了野外补给场景；can-(管、筒) + -ister(容器) 即管状容器，故选 canister；cannon 是武器、canna 是植物，装不下 fuel，cane 是杆子，不能 refill a stove。',
  },
  {
    wordId: 'cannon',
    translation: '岸防炮台上，士兵们朝撤退的船只开了一炮。',
    explanation:
      'fired a single ____ 中空位是单数名词作宾语，From the cliff-top battery 与 at the retreating ship 是海防作战场景，fired 直接限定它是一件发射武器；cann-(管、筒) + -one(指大) 即“一根大管子”，故选 cannon；canister 虽可被 held 却不能 fired，cane 与 canna 是杆与植物，canon 是抽象准则，均不作 fired 的宾语。',
  },
  {
    wordId: 'canna',
    translation: '花园沿着池塘边种满了美人蕉，宽大的红花为蜂鸟提供食物。',
    explanation:
      'planted ____ whose broad red flowers 中空位是单数名词作宾语，whose broad red flowers feed the hummingbirds 是观赏花卉的典型线索，Along the pond edge 给出栽种位置；cann-(芦苇) + -a(植物名词尾) 即“像芦苇的观赏植物”，故选 canna；cane 也可指植物，但取甘蔗或芦苇杆义，不会有 broad red flowers，canon、canister、cannon 分别是准则、容器、武器，与 flowers 无关。',
  },
];

const CAN_REED_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '一根直杆：手杖与甘蔗',
      gloss: 'κάννα + -e：芦苇般中空直立的杆',
      hook: '手里拄的是 cane，嘴里咬的也是 cane',
      words: ['cane'],
    },
    {
      sense: '芦苇做的直尺：准则与正典',
      gloss: 'κανών + -on：由量木头的尺变为量规矩的标准',
      hook: '木匠拿直芦苇比木头，后人拿它比作品',
      words: ['canon'],
    },
    {
      sense: '管状容器',
      gloss: 'κάννα + -ister：中空管子拿来装东西',
      hook: '消防员腰带上拧下来的那只密封罐',
      words: ['canister'],
    },
    {
      sense: '巨大的管子：大炮',
      gloss: 'κάννα → canna(管) + -one(指大)',
      hook: '造船厂里粗得能塞进炮弹的那根铁管',
      words: ['cannon'],
    },
    {
      sense: '像芦苇的观赏植物',
      gloss: 'κάννα + -a：芦苇的观赏亲戚',
      hook: '池塘边叶子像芭蕉、花红得发亮的美人蕉',
      words: ['canna'],
    },
  ],
  memoryHook:
    'κάννα / κανών「芦苇·管」：直杆是 cane，直尺变成 canon，管子装东西是 canister，管子放大是 cannon，芦苇的观赏亲戚是 canna；can-reed 五词都围着“中空的杆与管”转，与 can(鸣唱)/canis(犬) 同形异源。',
  analogies: [
    'canon 与 cannon 是同一根的“尺”与“炮”：直芦苇量木头得到准则，粗铁管填火药得到大炮；一个把管子变成尺，一个把管子变成武器。',
    'cane 与 canna 是芦苇的两种命运：cane 把杆子削成手杖或榨成糖，canna 把杆子养成开花的观赏草；一个被用，一个被看。',
  ],
};

// ─────────────────────────── onym（ὄνυμα 名字·称号） ───────────────────────────

const ONYM_COGNATES = ['synonym', 'acronym', 'anonymous', 'pseudonym', 'eponym'] as const;

const ONYM_WORDS: DraftWord[] = [
  {
    surface: 'synonym',
    pos: 'n',
    cefr: 'B2',
    gloss: '同义词',
    decomposition: [
      {
        form: 'syn',
        lemma: 'σύν（共同）',
        type: 'prefix',
        lang: 'greek',
        coreImage: '共同·一起',
      },
      {
        form: 'onym',
        lemma: 'ὄνυμα',
        type: 'root',
        lang: 'greek',
        coreImage: '名字·称号',
      },
    ],
    morphemeGloss:
      'syn-(共同) + onym(名字、词)：共用一个意思的名字 → 同义词',
    mnemonic:
      '作文老师在 happy 下面批了一行：换 content、cheerful——同一个“意思的名字”换了件衣裳，这就是 synonym',
    examples: [
      {
        en: 'To avoid repeating the word, she looked up a synonym for “empty” in her notebook.',
        zh: '为了不再重复用词，她在笔记本里查了一个“empty”的同义词。',
      },
    ],
    collocations: ['a synonym for happy', 'an exact synonym', 'a near synonym'],
    synonyms: ['equivalent word', 'same-meaning word'],
    cognates: ONYM_COGNATES.filter((s) => s !== 'synonym'),
    irregularities: [
      'root-teaching-required：synonym 是 ὄνυμα「名字」根 B2 入口——syn-(共同) + onym(名字) 即“共用一个意思的名字”，学生由此抓住 onym=名字，再进 acronym(首字母拼成的名字)/anonymous(没有名字的)/pseudonym(换掉本名的名字) 就有统一抓手；与 nom(拉丁 nomen) 根分工，勿混讲。',
      '构词对照：synonym 的反义词 antonym(anti- 相反 + onym) 同根，一并教可让“前缀改写同一根”的规则立刻见效；syn- 在元音与 y 前不变形。',
    ],
    frequencyRank: 12000,
    difficulty: 1,
  },
  {
    surface: 'acronym',
    pos: 'n',
    cefr: 'B2',
    gloss: '首字母缩略词',
    decomposition: [
      {
        form: 'acro',
        lemma: 'ἄκρος（顶点、首）',
        type: 'prefix',
        lang: 'greek',
        coreImage: '顶点·首位',
      },
      {
        form: 'onym',
        lemma: 'ὄνυμα',
        type: 'root',
        lang: 'greek',
        coreImage: '名字·称号',
      },
    ],
    morphemeGloss:
      'acro-(顶、首) + onym(名字)：取每个词“首位字母”拼成的名字 → 首字母缩略词',
    mnemonic:
      '把 National Aeronautics and Space Administration 每个词掐头留一个字母，NASA 就这样诞生——acro(取顶) + onym(名字)，一个被造出来的“首字母名字”',
    examples: [
      {
        en: 'NASA is an acronym formed from the initial letters of a long government agency name.',
        zh: 'NASA 是由一家政府机构冗长全称的首字母构成的缩略词。',
      },
    ],
    collocations: ['form an acronym', 'a pronounceable acronym', 'an acronym for'],
    synonyms: ['initialism', 'abbreviation'],
    cognates: ONYM_COGNATES.filter((s) => s !== 'acronym'),
    irregularities: [
      'root-teaching-required：acronym 是 ὄνυμα「名字」根 B2 教学锚点——acro-(首) + onym(名字) 把“首字母缩略词”讲成“取每个词顶部字母拼出的新名字”，学生由此看到 onym 不只是人的名字，还可以是被造出来的词名；与 synonym 的 syn-(共同) 一前一后，正好示范希腊前缀如何改写同一个根。',
      'acronym 与 initialism 之别：acronym 通常可整体读出（NASA、NATO），initialism 逐字母念（FBI、BBC）；教学以“能否读成一个音”区分，不强行归并。',
    ],
    frequencyRank: 20000,
    difficulty: 1,
  },
  {
    surface: 'anonymous',
    pos: 'adj',
    cefr: 'C1',
    gloss: '匿名的，不具名的',
    decomposition: [
      {
        form: 'an',
        lemma: 'ἀν-（无、没有）',
        type: 'prefix',
        lang: 'greek',
        coreImage: '无·没有',
      },
      {
        form: 'onym',
        lemma: 'ὄνυμα',
        type: 'root',
        lang: 'greek',
        coreImage: '名字·称号',
      },
      {
        form: 'ous',
        lemma: '-οῦς（具有…性质的）',
        type: 'suffix',
        lang: 'greek',
        coreImage: '具有…性质的',
      },
    ],
    morphemeGloss:
      'an-(无) + onym(名字) + -ous(具有…性质的)：不具备名字的 → 匿名的，不具名的',
    mnemonic:
      '匿名信的信封上，寄件人一栏空着——an(没有) + onym(名字) + ous(的)：一个“没有名字”的人，把话塞进了信箱',
    examples: [
      {
        en: 'The gallery displayed an anonymous painting whose artist refused to be named.',
        zh: '画廊展出了一幅无名氏画作，作者拒绝透露自己的身份。',
      },
    ],
    collocations: ['an anonymous letter', 'an anonymous donor', 'remain anonymous'],
    synonyms: ['nameless', 'unidentified', 'incognito'],
    antonyms: ['named', 'identified', 'signed'],
    cognates: ONYM_COGNATES.filter((s) => s !== 'anonymous'),
    irregularities: [
      '拼写规则：an-(无) 中的 n 在元音 o 前脱落，词面写作 anonymous 而非 *anononymous；同一省音规则见 anarchy(无统治)、apathy(无情)。词义不限于人，也可指来源、捐赠与作品不署名。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'pseudonym',
    pos: 'n',
    cefr: 'C1',
    gloss: '笔名，假名',
    decomposition: [
      {
        form: 'pseudo',
        lemma: 'ψευδής（假的、伪）',
        type: 'prefix',
        lang: 'greek',
        coreImage: '假的·伪',
      },
      {
        form: 'onym',
        lemma: 'ὄνυμα',
        type: 'root',
        lang: 'greek',
        coreImage: '名字·称号',
      },
    ],
    morphemeGloss:
      'pseudo-(假的、非本真的) + onym(名字)：假的、非本名的名字 → 笔名，假名',
    mnemonic:
      '侦探小说女王 Agatha Christie 化名 Mary Westmacott 写言情小说——pseudo(假的) + onym(名字)：名字换了马甲，写谜案的手还是那双手',
    examples: [
      {
        en: 'The journalist published the memoir under a pseudonym to protect her family.',
        zh: '这名记者以笔名出版了回忆录，为的是保护家人。',
      },
    ],
    collocations: ['write under a pseudonym', 'adopt a pseudonym', 'publish under a pseudonym'],
    synonyms: ['pen name', 'alias', 'nom de plume'],
    antonyms: ['real name', 'legal name'],
    cognates: ONYM_COGNATES.filter((s) => s !== 'pseudonym'),
    irregularities: [
      '用法与语域：pseudonym 特指作家、艺术家、网民使用的“笔名、假名”，语域中性；alias 多用于法律与掩护身份，nom de plume 是法语同义借词。数据脱敏术语 pseudonymise/pseudonymize 属动词派生，本台账取名词。',
    ],
    frequencyRank: 30000,
    difficulty: 2,
  },
  {
    surface: 'eponym',
    pos: 'n',
    cefr: 'C2',
    gloss: '词源名；被用作命名来源的人或物',
    decomposition: [
      {
        form: 'epi',
        lemma: 'ἐπί（在…之上、朝向）',
        type: 'prefix',
        lang: 'greek',
        coreImage: '安放在…之上',
      },
      {
        form: 'onym',
        lemma: 'ὄνυμα',
        type: 'root',
        lang: 'greek',
        coreImage: '名字·称号',
      },
    ],
    morphemeGloss:
      'epi-(安放在…之上) + onym(名字)：名字被安放到某物之上的来源 → 被拿来命名的人或物，即命名来源、词源名',
    mnemonic:
      'sandwich 这个词盖在三明治上，名字来自 Sandwich 伯爵——epi(安在…上) + onym(名字)：把名字“安”在食物上的那个人，就是这个词的 eponym',
    examples: [
      {
        en: 'The Earl of Sandwich is the eponym of the food, since the dish carries his title.',
        zh: '三明治这道菜以 Sandwich 伯爵的爵位命名，伯爵本人就是它的命名来源。',
      },
    ],
    collocations: ['an eponym for the drug', 'the eponym of the species', 'an eponymous founder'],
    synonyms: ['name-giver', 'eponymous source'],
    cognates: ONYM_COGNATES.filter((s) => s !== 'eponym'),
    irregularities: [
      '双向词义：eponym 既可指“拿来命名的源头”（Earl of Sandwich 是 sandwich 的 eponym），也可指“由某人名字命名的产物”（the drug is the eponym of its discoverer）；教学以“名字从谁身上落到谁头上”为轴，与 pseudonym(换掉本名的假名) 区分。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
];

const ONYM_CLOZE: DraftCloze[] = [
  {
    wordId: 'synonym',
    sentence: 'The teacher asked for a ______ for “happy” so the essay would not repeat the same word.',
  },
  {
    wordId: 'acronym',
    sentence: 'NASA is an ______ built from the first letters of the agency’s full name.',
  },
  {
    wordId: 'anonymous',
    sentence: 'The museum received an ______ letter praising the new wing but naming no sender.',
  },
  {
    wordId: 'pseudonym',
    sentence: 'Writing under a ______, the shy author sold far more novels than under her own name.',
  },
  {
    wordId: 'eponym',
    sentence: 'The dish is said to take its name from an earl, making the earl its ______.',
  },
];

const ONYM_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'synonym',
    translation: '老师要求给出“happy”的一个同义词，好让作文不再重复同一个词。',
    explanation:
      'a ____ for “happy” 中空位是单数名词，so the essay would not repeat the same word 说明它必须与 happy 意思相近，The teacher 与 asked 设定了词汇练习场景；syn-(共同) + onym(名字) 即“共用一个意思的名字”，故选 synonym；pseudonym 指笔名或假名，虽同为名词却与 happy 的意义无关，acronym 由首字母拼成，eponym 是命名来源，都不能替代 happy 的意思。',
  },
  {
    wordId: 'acronym',
    translation: 'NASA 是由该机构全称各词首字母构成的首字母缩略词。',
    explanation:
      'built from the first letters of the agency’s full name 中空位是单数名词，NASA 与 first letters 直接给出构词定义，is an ____ 提示它是一个词；acro-(首、顶) + onym(名字) 即“取每个词顶部字母拼成的名字”，故选 acronym；pseudonym 是假名、不来自首字母，synonym 要求意思相同而不涉及字母，eponym 是命名来源，三者都不能由 first letters 构成。',
  },
  {
    wordId: 'anonymous',
    translation: '博物馆收到一封匿名信，信中称赞新馆却没有署名。',
    explanation:
      'an ____ letter 中空位是形容词修饰名词 letter，naming no sender 说明信件不具名；an-(无) + onym(名字) + -ous(的) 即“不具备名字的”，故选 anonymous；pseudonym 是名词“笔名”，无法放在 letter 前作定语，词性隔离即排除，且笔名终究是一个名字，与“没有署名”的语境相悖；synonym、acronym、eponym 也都是名词。',
  },
  {
    wordId: 'pseudonym',
    translation: '化名写作的那位腼腆作家，卖出的小说比用本名时多得多。',
    explanation:
      'Writing under a ____ 中空位是单数名词，under 表示“以…身份”，the shy author 与 under her own name 形成对照，说明笔下名字与本名不同；pseudo-(假的) + onym(名字) 即“假的、非本名的名字”，故选 pseudonym；synonym 是意思相同的词、acronym 是首字母缩略词，都不能与 her own name 构成身份对照，eponym 是命名来源，也不作作者的署名。',
  },
  {
    wordId: 'eponym',
    translation: '据说这道菜的名字来自一位伯爵，那位伯爵就是它的命名来源。',
    explanation:
      'making the earl its ____ 中空位是单数名词作宾语补足语，take its name from an earl 说明名字从伯爵传给食物，is said to 提示这是词源传说；epi-(安放在…之上) + onym(名字) 即“名字被安放上去的来源”，故选 eponym；synonym 与 acronym 都描述词与词或词与字母的关系，pseudonym 是作者用的假名，均不能被“名字从伯爵传给食物”定义。',
  },
];

const ONYM_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '共用一个意思的名字',
      gloss: 'σύν + ὄνυμα：意思相同、可互换的词',
      hook: '作文里把 happy 换成 content 的那一行批注',
      words: ['synonym'],
    },
    {
      sense: '取首字母拼成的名字',
      gloss: 'ἄκρος + ὄνυμα：各词首字母合成的新词',
      hook: '每个词掐头留一字，NASA 就此诞生',
      words: ['acronym'],
    },
    {
      sense: '不具备名字的',
      gloss: 'ἀν- + ὄνυμα + -οῦς：没有名字、不署名',
      hook: '信封上寄件人一栏空着的那封信',
      words: ['anonymous'],
    },
    {
      sense: '假的、非本名的名字',
      gloss: 'ψευδής + ὄνυμα：代替本名使用的另一个名字',
      hook: 'Agatha Christie 换马甲写言情小说',
      words: ['pseudonym'],
    },
    {
      sense: '名字被安放上去的来源',
      gloss: 'ἐπί + ὄνυμα：被拿来给事物命名的人或物',
      hook: 'sandwich 的名字盖在三明治上',
      words: ['eponym'],
    },
  ],
  memoryHook:
    'ὄνυμα「名字」：onym 是名字——共用意思的名字是 synonym，首字母拼成的名字是 acronym，没有名字的是 anonymous，换掉本名的是 pseudonym，把名字安到别人头上的是 eponym；五个前缀 syn-/acro-/an-/pseudo-/epi- 各自改写同一个根。',
  analogies: [
    'synonym 与 antonym 是 onym 一根的两极：syn-(共同) 让两个词共用一个意思，anti-(相反) 让两个词共用一个意义轴却各占一端；同一根，只换前缀。',
    'anonymous 与 pseudonym 都处理“名字”，方向相反：anonymous 是名字被拿掉，pseudonym 是名字被换掉；一个不留名，一个留的是另一个名。',
  ],
};

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'cred',
    words: CRED_WORDS,
    cloze: CRED_CLOZE,
    clozeNotes: CRED_CLOZE_NOTES,
    rootMemory: CRED_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词全 harvest，credit/credible/credence/credulous/incredible 沿用台账；credible 与 credulous 褒贬对照，解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'can',
    words: CAN_WORDS,
    cloze: CAN_CLOZE,
    clozeNotes: CAN_CLOZE_NOTES,
    rootMemory: CAN_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词全 harvest（cano / cantus 鸣唱族），与 can-dog/can-reed 同形异源划界，解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'can-dog',
    words: CAN_DOG_WORDS,
    cloze: CAN_DOG_CLOZE,
    clozeNotes: CAN_DOG_CLOZE_NOTES,
    rootMemory: CAN_DOG_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词全 harvest（canis 犬族），canary 经加那利群岛「多犬之岛」地名回指 canis，与 can/can-reed 同形异源划界，解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'can-reed',
    words: CAN_REED_WORDS,
    cloze: CAN_REED_CLOZE,
    clozeNotes: CAN_REED_CLOZE_NOTES,
    rootMemory: CAN_REED_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词中 cane/canon/canister 为 harvest，cannon/canna 为台账 claude-fallback 补词（词源引文待证据层核验）；κάννα/κανών 芦苇·管族，与 can/can-dog 同形异源划界，解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'onym',
    words: ONYM_WORDS,
    cloze: ONYM_CLOZE,
    clozeNotes: ONYM_CLOZE_NOTES,
    rootMemory: ONYM_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根5词全 harvest（ὄνυμα 名字族），与已落盘 nom（拉丁 nomen）同义分工不互列，解析/记忆 ai-draft',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-24',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-04',
  note: 'D15 M4 wave-4 组起草：cred / can / can-dog / can-reed / onym；can 三同形根按 coreImage 严格分家',
};
