import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-1 组草稿 group-05：duct / gress / tract / pel / mit
 * （order 28–32，movement-force 家族；M4 台账切片 25 词 = 5 根 × 5 词）。
 *
 * 执行序红线（PLAN.md:125 / draft-rules §1）：本文件是**第一步草稿**（ai 语义），
 * 机械字段（IPA、词源引文）由 scripts/fetch-etymology.ts 从 Wiktionary 证据抽取，
 * 题目由 scripts/assemble-batch.ts 按模板生成，闸门校验通过后才允许 --sign 签署。
 * 本文件**只含语义层**：verification / ipa / reviewStatus / provenance 不得出现
 * 在 DraftWord 中，它们只能由证据层与签署步骤产生。
 *
 * 台账纪律（draft-rules §7）：surface / pos / cefr 逐字沿用
 * data/candidates/selected.ts M4 wave-1 切片，不改写、不换序。
 *
 * fallback 专项（draft-rules §4 同口径，按 coreImage 严格分流）：
 *  - duct：机械池仅 2 词（abduct/adduct），缺口 3 词 Claude 依 originForm
 *    dūcere 补 conduct/deduct/induction；分解一律回指 originForm——现在词干
 *    duc-（induction）与分词词干 duct-（abduct/adduct/conduct/deduct）同族。
 *  - pel：机械池 3 词均非 pellere 义（pelite/pelitic 为希腊语 pēlos 黏土，
 *    pellucid 为 per- + lucidus 穿透发光），可用 0 词，5 词全部 Claude 依
 *    originForm pellere 补 compel/expel/propel/repel/impulse；puls- 为分词词干
 *    变体（RootDefinition.verificationNote：pel 与 puls 同族，lemma 均为
 *    pellere），故 impulse 的根词素 form 记 puls、lemma 记 pellere。
 *  - gress / tract / mit：机械池语义可用，全部 harvest；gress 的完成分词词干
 *    gress- 见 RootDefinition.verificationNote（grad/gredi 现在词干与 gress
 *    完成词干同族）。
 *  - mit 同形异义红线（RootDefinition.homographs）：本根只收 mittere 发送族
 *    （transmit/commit/admit/intermittent/remit）；μίτος 丝线族
 *    （mitosis/mitochondrion 等）属 mit-thread，严禁回填本组。
 *
 * provenance 诚实标注：surface/pos/cefr 沿用 M4 台账（Claude 估计，ai-draft）；
 * gloss / 例句 / 搭配 / 助记 / 解析 / 记忆为 Claude 教学语义起草；
 * frequencyRank / difficulty 按词频常识估填，**无权威源**。
 */

/** 本组 25 词 surface（data/candidates/selected.ts 逐字序：duct/gress/tract/pel/mit） */
const GROUP25 = [
  'abduct',
  'adduct',
  'conduct',
  'deduct',
  'induction',
  'progress',
  'aggression',
  'transgress',
  'regress',
  'ingress',
  'attract',
  'abstract',
  'contract',
  'retract',
  'detract',
  'compel',
  'expel',
  'propel',
  'repel',
  'impulse',
  'transmit',
  'commit',
  'admit',
  'intermittent',
  'remit',
] as const;

/** 已落盘 70 词（batch1 gen/nat/cog 15 + batch2 spect 5 + M2 group-01/02 50） */
const EXISTING70 = [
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
  'orthodox',
  'orthodontist',
  'orthopedic',
  'orthographic',
  'orthotic',
  'notice',
  'notify',
  'notion',
  'noble',
  'notorious',
  'innocent',
  'innocuous',
  'nocebo',
  'innocence',
  'nocuous',
  'innovation',
  'innovative',
  'novice',
  'renovation',
  'novitiate',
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
  'scope',
  'microscope',
  'telescope',
  'periscope',
  'stethoscope',
] as const;

// 合法 cognate 池 = 已落盘 70 词 + 本组 25 词（draft-rules §2.8 / §6.5）
const COGNATE_POOL: ReadonlySet<string> = new Set<string>([...EXISTING70, ...GROUP25]);

/** 本根 5 词 surface；cognates 取同根兄弟（排除自身） */
const DUCT_SIBLINGS = ['abduct', 'adduct', 'conduct', 'deduct', 'induction'] as const;
const GRESS_SIBLINGS = ['progress', 'aggression', 'transgress', 'regress', 'ingress'] as const;
const TRACT_SIBLINGS = ['attract', 'abstract', 'contract', 'retract', 'detract'] as const;
const PEL_SIBLINGS = ['compel', 'expel', 'propel', 'repel', 'impulse'] as const;
const MIT_SIBLINGS = ['transmit', 'commit', 'admit', 'intermittent', 'remit'] as const;

// ───────────────────────── duct（引导，dūcere） ─────────────────────────

const DUCT_WORDS: DraftWord[] = [
  {
    surface: 'abduct',
    pos: 'v',
    cefr: 'C1',
    gloss: '劫持，诱拐',
    decomposition: [
      { form: 'ab', lemma: 'ab-', type: 'prefix', lang: 'latin', coreImage: '离开·夺走' },
      {
        form: 'duct',
        lemma: 'dūcere',
        type: 'root',
        lang: 'latin',
        coreImage: '引导',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'ab-(夺走、离开) + duct(引导)：把人从原处强行引走 → 劫持、诱拐',
    mnemonic:
      'ab(夺走) + duct(引导)：坏人把路人 duct(引)上一辆没有牌照的车，然后 abduct(劫走)——本义就是“引离原地”。',
    examples: [
      {
        en: 'The film’s plot turns on a plan to abduct an heiress for ransom.',
        zh: '这部电影的情节围绕一桩为勒索赎金而绑架女继承人的阴谋展开。',
      },
    ],
    collocations: ['abduct a child', 'attempt to abduct', 'abduct for ransom'],
    synonyms: ['kidnap', 'seize', 'snatch'],
    antonyms: ['rescue', 'release'],
    cognates: DUCT_SIBLINGS.filter((s) => s !== 'abduct'),
    irregularities: [
      'ab-(离开、夺走) 与 ad-(朝向) 仅一字母之差、方向相反：abduct 把人引离原地，adduct 把肢体引向中线——两词成对讲授。',
    ],
    frequencyRank: 11500,
    difficulty: 2,
  },
  {
    surface: 'adduct',
    pos: 'v',
    cefr: 'C2',
    gloss: '（解剖）内收',
    decomposition: [
      { form: 'ad', lemma: 'ad-', type: 'prefix', lang: 'latin', coreImage: '朝向' },
      {
        form: 'duct',
        lemma: 'dūcere',
        type: 'root',
        lang: 'latin',
        coreImage: '引导',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'ad-(朝向) + duct(引)：把肢体朝身体中线引 → 内收',
    mnemonic:
      'ad(朝向) + duct(引导)：解剖课上把手臂 duct(引)回身体一侧，这个动作叫 adduct——和 abduct(引离)正好相反。',
    examples: [
      {
        en: 'To test the nerve, the doctor will ask you to adduct your fingers against resistance.',
        zh: '为了检查神经，医生会让你在阻力下内收手指。',
      },
    ],
    collocations: ['adduct the thumb', 'adduct a limb', 'adduct vs abduct'],
    synonyms: ['draw inward', 'bring toward the midline'],
    cognates: DUCT_SIBLINGS.filter((s) => s !== 'adduct'),
    irregularities: [
      'adduct 的 -duct 是动词词干，名词形式是 adduction；与 abduct 成对，分别对应解剖“内收”与“外展”（abduct 另有“劫持”义）。',
    ],
    frequencyRank: 18500,
    difficulty: 3,
  },
  {
    surface: 'conduct',
    pos: 'v',
    cefr: 'B2',
    gloss: '指挥；实施',
    decomposition: [
      {
        form: 'con',
        lemma: 'con-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '共同·彻底',
      },
      {
        form: 'duct',
        lemma: 'dūcere',
        type: 'root',
        lang: 'latin',
        coreImage: '引导',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'con-(共同、彻底地) + duct(引导)：把一群人或一件事整体引向目标 → 指挥、带领、实施',
    mnemonic:
      'con(一起) + duct(引导)：指挥家把几十只手一起 duct(引)向同一个节拍，他做的事就是 conduct 乐队。',
    examples: [
      {
        en: 'The inspector will conduct a full safety audit of the plant next month.',
        zh: '检查员下个月将对工厂进行一次全面安全审计。',
      },
    ],
    collocations: ['conduct an orchestra', 'conduct a survey', 'conduct business'],
    synonyms: ['direct', 'lead', 'carry out'],
    cognates: DUCT_SIBLINGS.filter((s) => s !== 'conduct'),
    irregularities: [
      'root-teaching-required：conduct 是 duct 家族最高频的入口词——学习者先认识“指挥、实施”，教学时拆回 con-(彻底地) + duct(引导)，说明指挥乐队与实施审计共用同一个“引导”动作，后续 abduct/deduct/induction 才有抓手。',
      'con- 在此宜理解为“彻底地、全程地”：conduct an orchestra 是把全场引向同一节拍，conduct a survey 是把整个过程引到底，不要只按“共同”理解。',
    ],
    frequencyRank: 2600,
    difficulty: 1,
  },
  {
    surface: 'deduct',
    pos: 'v',
    cefr: 'B2',
    gloss: '扣除，减去',
    decomposition: [
      { form: 'de', lemma: 'de-', type: 'prefix', lang: 'latin', coreImage: '向下·引走' },
      {
        form: 'duct',
        lemma: 'dūcere',
        type: 'root',
        lang: 'latin',
        coreImage: '引导',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'de-(向下、引走) + duct(引导)：把一笔钱从总额里引出去 → 扣除、减去',
    mnemonic:
      'de(向下) + duct(引导)：工资条上被 de(向下)拉走的那一栏，就是被 deduct(扣掉)的税款。',
    examples: [
      {
        en: 'The insurer will deduct the excess from any reimbursement it sends you.',
        zh: '保险公司会从给你的任何赔付中扣除免赔额。',
      },
    ],
    collocations: ['deduct from', 'deduct tax', 'deduct a fee'],
    synonyms: ['subtract', 'withhold', 'take off'],
    antonyms: ['add', 'refund'],
    cognates: DUCT_SIBLINGS.filter((s) => s !== 'deduct'),
    irregularities: [
      'root-teaching-required：deduct 是“从总额中引走一部分”的教学锚点——de-(引走) + duct(引导)直接对应名词 deduction，先教动词再教 deduction 更顺。',
      'deduct(扣除) 与 deduce(推断) 同为 de- + dūcere，但前缀 de- 在两词里分别取“引走”与“向下探究”，词义分家——须并排辨析，勿混写。',
    ],
    frequencyRank: 5800,
    difficulty: 2,
  },
  {
    surface: 'induction',
    pos: 'n',
    cefr: 'C1',
    gloss: '归纳；电磁感应',
    decomposition: [
      {
        form: 'in',
        lemma: 'in-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '进入·朝内',
        polysemy: 'into',
      },
      {
        form: 'duc',
        lemma: 'dūcere',
        type: 'root',
        lang: 'latin',
        coreImage: '引导',
        stemVariant: 'present',
      },
      {
        form: 'tion',
        lemma: '-tio',
        type: 'suffix',
        lang: 'latin',
        coreImage: '行为·结果名词',
      },
    ],
    morphemeGloss:
      'in-(引入) + duc(引导) + -tion(结果名词)：把个别观察引成一般结论 → 归纳；把磁场影响引入线圈 → 感应',
    mnemonic:
      'in(引入) + duc(引导)：从几只白天鹅归纳出“天鹅是白的”，就是把零散观察 in(引)成一条规律。',
    examples: [
      {
        en: 'The textbook separates deductive proof from induction, which builds a claim case by case.',
        zh: '教材把演绎证明与归纳区分开来，后者逐个案例地建立结论。',
      },
    ],
    collocations: ['induction reasoning', 'electromagnetic induction', 'job induction'],
    synonyms: ['inference', 'generalization'],
    cognates: DUCT_SIBLINGS.filter((s) => s !== 'induction'),
    irregularities: [
      'induction 的 -tion 是名词后缀，词根用现在词干 duc-（dūcere），与 conduct/abduct/deduct 的分词词干 duct- 同源而形态不同——同根两词干对照讲授。',
      'induction 的 in- 是“引入”（polysemy: into），与 innocent 的否定 in- 方向相反；按 polysemy 分流，勿串味。',
    ],
    frequencyRank: 9500,
    difficulty: 2,
  },
];

const DUCT_CLOZE: DraftCloze[] = [
  {
    wordId: 'abduct',
    sentence:
      'Witnesses said the gang tried to _____ the banker before the police arrived.',
  },
  {
    wordId: 'adduct',
    sentence:
      'During the exam, the surgeon asked the patient to _____ her right arm toward the midline and hold it.',
  },
  {
    wordId: 'conduct',
    sentence:
      'The festival invited a well-known musician to _____ the youth orchestra in its season finale.',
  },
  {
    wordId: 'deduct',
    sentence:
      'From each monthly payment, the landlord agreed to _____ a fixed amount for utilities.',
  },
  {
    wordId: 'induction',
    sentence:
      'When the coil moved into the magnetic field, the engineer measured the voltage produced and attributed it to _____.',
  },
];

const DUCT_NOTES: DraftClozeNote[] = [
  {
    wordId: 'abduct',
    translation: '目击者称，警察赶到前，那伙人曾试图绑架这名银行家。',
    explanation:
      'tried to _____ the banker 要填动词原形，the banker 是被带走的对象，before the police arrived 又把场景限定为有预谋的强行带走。abduct 由 ab-(夺走、离开) 与 duct(引导) 构成，字面就是“把人从原地引走”，正对应目击者描述的劫持。arrest 意为依法逮捕，与 the gang 的行为主体矛盾；release 意为释放，方向与 tried to 相反，因此只有 abduct 兼顾句法与“引离原地”的词根抓手。',
  },
  {
    wordId: 'adduct',
    translation: '检查时，外科医生让病人把右臂向身体中线内收并保持住。',
    explanation:
      'asked the patient to _____ her right arm 要填动词原形，toward the midline 明确给出方向——朝身体中线移动，hold it 则说明该姿势需保持。adduct 由 ad-(朝向) 与 duct(引导) 构成，字面即“把肢体引向中线”，是解剖学的“内收”。abduct 同根反向，意为外展或劫持，与 toward the midline 直接冲突；extend 意为伸展，不限定朝向中线，故答案是 adduct。',
  },
  {
    wordId: 'conduct',
    translation: '音乐节邀请了一位知名音乐家在闭幕式上指挥这支青年管弦乐团。',
    explanation:
      'invited a musician to _____ the youth orchestra 要填动词原形，宾语是乐团，season finale 提供演出场景，因此空格应是“带领乐队演奏”的动作。conduct 由 con-(彻底地) 与 duct(引导) 构成，表示把众人引向同一节拍，即指挥。lead 虽可带团队，但与 orchestra 搭配的惯用动词是 conduct；perform 意为演奏，动作主体应是乐队而非被邀请的音乐家，故选 conduct。',
  },
  {
    wordId: 'deduct',
    translation: '房东同意从每月租金中扣除一笔固定费用来抵扣水电。',
    explanation:
      'agreed to _____ a fixed amount 要填动词原形，From each monthly payment 把起点定为一笔总额，for utilities 说明被取走部分的用途。deduct 由 de-(向下、引走) 与 duct(引导) 构成，字面就是“从总额里引出一部分”，常接 from。charge 意为收费，动作方向是向对方索取而非从总额中取走；refund 意为退款，与 agreed to 的扣除约定相反，因此 deduct 最贴合租金结算语境。',
  },
  {
    wordId: 'induction',
    translation: '线圈移入磁场时，工程师测出了产生的电压，并将其归因于电磁感应。',
    explanation:
      'attributed it to _____ 要填单数名词，the voltage produced 是被解释的结果，magnetic field 与 coil 把场景锁定在电磁实验。induction 由 in-(引入)、duc(引导) 与 -tion(结果名词) 构成，指磁场变化在线圈中“引入”电流的电磁感应。reaction 意为反应，不能说明电压为何产生；magnetism 过于宽泛，无法对应“移动线圈产生电压”这一具体机制，故答案是 induction。',
  },
];

const DUCT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '引导·带领',
      gloss: '把人或事引向某个方向',
      hook: '指挥家挥棒、导游举旗，都是把众人往一处引',
      words: ['conduct', 'abduct', 'adduct'],
    },
    {
      sense: '引走·扣除',
      gloss: '把一部分从整体中引出去',
      hook: '工资条上被引走的一栏是 deduct，零散观察被引成规律是 induction',
      words: ['deduct', 'induction'],
    },
  ],
  memoryHook:
    'duct 是一根“引导线”：con- 把众人引到一起叫 conduct，ab- 把人引走叫 abduct，ad- 把肢体引向中线叫 adduct，de- 把钱引走叫 deduct，in- 把观察引成规律叫 induction。',
  analogies: [
    '与 tract(拉) 对比：duct 引导方向，tract 施加拉力——conduct 带路，attract 拉人，动作质感不同。',
    '与 pel(推) 对比：三根同属 movement-force 家族——duct 引、tract 拉、pel 推，具体方向由前缀决定。',
  ],
};

// ───────────────────────── gress（行走，gradī） ─────────────────────────

const GRESS_WORDS: DraftWord[] = [
  {
    surface: 'progress',
    pos: 'n',
    cefr: 'B2',
    gloss: '进步，进展',
    decomposition: [
      { form: 'pro', lemma: 'pro-', type: 'prefix', lang: 'latin', coreImage: '向前' },
      {
        form: 'gress',
        lemma: 'gradī',
        type: 'root',
        lang: 'latin',
        coreImage: '行走',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'pro-(向前) + gress(步、走)：一直向前迈出的步子 → 进步、进展',
    mnemonic:
      'pro(往前) + gress(迈步)：进度条每向前 gress 一格，项目就多一分 progress。',
    examples: [
      {
        en: 'With every chapter finished, the writer could see real progress toward her deadline.',
        zh: '每写完一章，这位作家都能看到自己正稳步接近截稿日。',
      },
    ],
    collocations: ['make progress', 'steady progress', 'progress on'],
    synonyms: ['advancement', 'headway', 'development'],
    antonyms: ['stagnation', 'setback'],
    cognates: GRESS_SIBLINGS.filter((s) => s !== 'progress'),
    irregularities: [
      'root-teaching-required：progress 是 gress 家族最高频的入口词——pro-(向前) + gress(步)字面即“往前迈的步子”，把名词“进展”还原成可见的迈步动作，regress(往回走) 才能成对记住。',
      'gress 是完成分词词干 gressus，现在词干为 grad-/gred-；progress 落在 gress- 上，拼写保留了“步”的完整形态。',
    ],
    frequencyRank: 1800,
    difficulty: 1,
  },
  {
    surface: 'aggression',
    pos: 'n',
    cefr: 'B2',
    gloss: '侵略，攻击',
    decomposition: [
      {
        form: 'ag',
        lemma: 'ad-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '朝向·逼近',
      },
      {
        form: 'gress',
        lemma: 'gradī',
        type: 'root',
        lang: 'latin',
        coreImage: '行走',
        stemVariant: 'participle',
      },
      {
        form: 'ion',
        lemma: '-io',
        type: 'suffix',
        lang: 'latin',
        coreImage: '行为·结果名词',
      },
    ],
    morphemeGloss:
      'ag-(=ad- 朝向) + gress(走) + -ion(行为)：朝着别人步步逼近的行为 → 侵略、攻击',
    mnemonic:
      'ag(=ad 逼近) + gress(走)：对手一步一步朝你 gress(走)过来——这种不请自来的逼近就是 aggression。',
    examples: [
      {
        en: 'Dog trainers distinguish playful nipping from genuine aggression.',
        zh: '驯犬师能区分玩耍时的轻咬与真正的攻击性。',
      },
    ],
    collocations: ['an act of aggression', 'verbal aggression', 'territorial aggression'],
    synonyms: ['attack', 'hostility', 'offense'],
    antonyms: ['defense', 'restraint'],
    cognates: GRESS_SIBLINGS.filter((s) => s !== 'aggression'),
    irregularities: [
      'root-teaching-required：aggression 是 gress“走”义的教学锚点——ag-(=ad- 朝向) + gress(走) + -ion(行为)字面是“朝别人步步逼近”，把抽象的“侵略”还原成一个可看见的逼近动作。',
      'ad- 在 g 前同化为 ag-：aggression 不能按现代拼写拆成 a + gg，前缀 lemma 仍是 ad-；与 attract 的 at- 同属一条同化规则。',
    ],
    frequencyRank: 4800,
    difficulty: 1,
  },
  {
    surface: 'transgress',
    pos: 'v',
    cefr: 'C1',
    gloss: '越界；违反（规范、法律）',
    decomposition: [
      {
        form: 'trans',
        lemma: 'trans-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '越过·贯穿',
      },
      {
        form: 'gress',
        lemma: 'gradī',
        type: 'root',
        lang: 'latin',
        coreImage: '行走',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'trans-(越过) + gress(走)：走到界线的另一边 → 越界、违反规范',
    mnemonic:
      'trans(越过) + gress(走)：围栏上那块“禁止翻越”的牌子，transgress 就是明知故犯地迈过去。',
    examples: [
      {
        en: 'The regulator fined the bank for allowing advisers to transgress the new disclosure rules.',
        zh: '监管机构因该银行纵容顾问违反新的披露规定而对其罚款。',
      },
    ],
    collocations: ['transgress the law', 'transgress a boundary', 'transgress morally'],
    synonyms: ['violate', 'breach', 'infringe'],
    antonyms: ['comply', 'observe'],
    cognates: GRESS_SIBLINGS.filter((s) => s !== 'transgress'),
    irregularities: [
      'transgress 的 trans-(越过) + gress(走) 自带“跨过边界”的空间意象，比 violate 多一层“走到线外”的画面。',
      'transgress 与 digress 仅差一个前缀：前者越过的是规矩，后者走开的是正题——勿拼混。',
    ],
    frequencyRank: 14500,
    difficulty: 2,
  },
  {
    surface: 'regress',
    pos: 'v',
    cefr: 'C1',
    gloss: '倒退，退化',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '向后·回' },
      {
        form: 'gress',
        lemma: 'gradī',
        type: 'root',
        lang: 'latin',
        coreImage: '行走',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      're-(向后) + gress(走)：朝来的方向退回 → 倒退、退化',
    mnemonic:
      're(往回) + gress(走)：手机系统越更新越卡，进度条像 re(回退)了几格——它 regress 了。',
    examples: [
      {
        en: 'Critics feared the country would regress into the instability of the previous decade.',
        zh: '批评者担心这个国家会倒退回前十年的动荡状态。',
      },
    ],
    collocations: ['regress to', 'regress into', 'regress developmentally'],
    synonyms: ['retreat', 'deteriorate', 'backslide'],
    antonyms: ['advance', 'flourish'],
    cognates: GRESS_SIBLINGS.filter((s) => s !== 'regress'),
    irregularities: [
      'regress 与 progress 是同根反向组合：re-(回) + gress(走) 对 pro-(前) + gress(走)，可成对记忆，方向前缀决定词义。',
      'regress 的统计义“回归”与日常义“倒退”同源，都指回到旧状态——术语与生活义可并排讲。',
    ],
    frequencyRank: 12500,
    difficulty: 2,
  },
  {
    surface: 'ingress',
    pos: 'n',
    cefr: 'C2',
    gloss: '进入；入口',
    decomposition: [
      {
        form: 'in',
        lemma: 'in-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '进入',
        polysemy: 'into',
      },
      {
        form: 'gress',
        lemma: 'gradī',
        type: 'root',
        lang: 'latin',
        coreImage: '行走',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'in-(进入) + gress(走)：走进去的动作或通道 → 进入、入口',
    mnemonic:
      'in(进入) + gress(走)：停车场入口那块“车辆驶入”的牌子写的就是 ingress，出去那块叫 egress。',
    examples: [
      {
        en: 'The aquarium’s filtration system controls water ingress at three separate valves.',
        zh: '水族馆的过滤系统在三个独立阀门处控制进水。',
      },
    ],
    collocations: ['point of ingress', 'ingress and egress', 'restrict ingress'],
    synonyms: ['entry', 'admission', 'access'],
    antonyms: ['egress', 'exit'],
    cognates: GRESS_SIBLINGS.filter((s) => s !== 'ingress'),
    irregularities: [
      'ingress 的 in- 是“进入”（polysemy: into），与 innocent 的否定 in- 不同；gress 为完成分词词干 gressus，合起来就是“走进来”。',
      'ingress 与 egress 构成设施语境的固定对词（进入 / 离开），与 progress 只差前缀：in-(进) vs pro-(前)。',
    ],
    frequencyRank: 17500,
    difficulty: 3,
  },
];

const GRESS_CLOZE: DraftCloze[] = [
  {
    wordId: 'progress',
    sentence:
      'After months of stalled talks, the two sides finally reported _____ on the hostage release.',
  },
  {
    wordId: 'aggression',
    sentence:
      'The review concluded that the tank had crossed the border as an act of outright _____.',
  },
  {
    wordId: 'transgress',
    sentence:
      'By publishing the sealed testimony, the outlet chose to _____ the court’s standing gag order.',
  },
  {
    wordId: 'regress',
    sentence:
      'After the software update, the app began to _____, crashing on features that had worked for years.',
  },
  {
    wordId: 'ingress',
    sentence:
      'The maintenance crew sealed the service corridor to prevent unauthorized _____ into the restricted wing.',
  },
];

const GRESS_NOTES: DraftClozeNote[] = [
  {
    wordId: 'progress',
    translation: '数月谈判停滞之后，双方终于通报在人质释放问题上取得了进展。',
    explanation:
      'finally reported _____ 要填名词作 reported 的宾语，on the hostage release 限定议题，months of stalled talks 又用“停滞”反衬此处需要一个表示向好变化的词。progress 由 pro-(向前) 与 gress(步、走) 构成，字面即“往前迈的步子”，作名词指进展。process 意为过程，不含“终于向前”的转折意味；pressure 意为压力，与 finally 的积极语气冲突，故 progress 最贴合。',
  },
  {
    wordId: 'aggression',
    translation: '评估结论认为，坦克越过边境是一次彻头彻尾的侵略行为。',
    explanation:
      'an act of outright _____ 要填抽象名词，the tank had crossed the border 提供军事越境事实，outright 强调行为性质毫不含糊。aggression 由 ag-(=ad- 朝向)、gress(走) 与 -ion(行为) 构成，字面是“朝别人步步逼近”，与坦克越境的进攻动作吻合。defense 意为防御，与 crossed the border 的主动越界相反；presence 意为存在，不构成被定性的行为，故答案是 aggression。',
  },
  {
    wordId: 'transgress',
    translation: '通过公布封存的证词，这家媒体机构选择违反法庭现行的禁言令。',
    explanation:
      'chose to _____ the gag order 要填动词原形，宾语是法庭命令，publishing the sealed testimony 是具体的越线举动。transgress 由 trans-(越过) 与 gress(走) 构成，字面是“走到界线另一边”，引申为违反规则或禁令。obey 意为遵守，与 chose to 的主动违抗矛盾；publish 意为公布，是行为本身而非对命令的关系，空格处必须表达“违抗命令”，故选 transgress。',
  },
  {
    wordId: 'regress',
    translation: '软件更新后，这款应用开始退化，在一些多年来一直正常的功能上崩溃。',
    explanation:
      'began to _____ 是不及物动词结构，crashing on features that had worked for years 说明它退回了旧问题，After the software update 交代触发时点。regress 由 re-(向后) 与 gress(走) 构成，字面即“往回走”，指状态倒退、退化。digress 意为偏离话题，与软件崩溃的语境无关；advance 意为前进，与 crashing 的负面结果方向相反，因此答案是 regress。',
  },
  {
    wordId: 'ingress',
    translation: '维修班组封闭了服务通道，以阻止未经授权的人员进入限制区域。',
    explanation:
      'prevent unauthorized _____ 要填名词，into the restricted wing 说明这一名词指“进入”这一动作。ingress 由 in-(进入) 与 gress(走) 构成，字面即“走进去”，指进入或入口。access 虽可接 into，但更泛指“使用权限”，不如 ingress 精确对应“走进入口”的空间动作；output 意为输出，方向与 into 相反，故排除，答案是 ingress。',
  },
];

const GRESS_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '向前迈步',
      gloss: '朝着目标持续前进',
      hook: '进度条向前走一格就是一步',
      words: ['progress'],
    },
    {
      sense: '朝别人逼近',
      gloss: '带着敌意地走近',
      hook: '一步步逼近的不是问候，而是 aggression',
      words: ['aggression'],
    },
    {
      sense: '跨过或退回',
      gloss: '方向前缀决定越过还是倒退',
      hook: 'trans- 越过界线，re- 退回原处，in- 走进入口',
      words: ['transgress', 'regress', 'ingress'],
    },
  ],
  memoryHook:
    'gress 是“迈出去的那一步”：pro- 向前是 progress，ag- 朝人逼近是 aggression，trans- 跨过是 transgress，re- 往回是 regress，in- 进门是 ingress。',
  analogies: [
    '与 port(搬运) 对比：gress 用脚走，port 用手搬，同属 movement-force 家族但施力方式不同。',
    '词干对照：grad-/gred- 是现在词干，gress- 是完成分词词干（gressus）；本组 5 词全部落在 gress- 上。',
  ],
};

// ───────────────────────── tract（拉·拖，trahere） ─────────────────────────

const TRACT_WORDS: DraftWord[] = [
  {
    surface: 'attract',
    pos: 'v',
    cefr: 'B2',
    gloss: '吸引；引起（注意）',
    decomposition: [
      { form: 'at', lemma: 'ad-', type: 'prefix', lang: 'latin', coreImage: '朝向' },
      {
        form: 'tract',
        lemma: 'trahere',
        type: 'root',
        lang: 'latin',
        coreImage: '拉·拖',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'at-(=ad- 朝向) + tract(拉)：把目光或脚步朝自己这边拉 → 吸引',
    mnemonic:
      'at(=ad 朝向) + tract(拉)：磁铁把回形针 tract(拉)过来，attract 就是把你朝它那边拉。',
    examples: [
      {
        en: 'Bright colors and bold type are often used to attract the eye on crowded shelves.',
        zh: '在拥挤的货架上，明亮的色彩和醒目的字体常用来吸引目光。',
      },
    ],
    collocations: ['attract attention', 'attract investment', 'attract visitors'],
    synonyms: ['draw', 'appeal to', 'lure'],
    antonyms: ['repel', 'deter'],
    cognates: TRACT_SIBLINGS.filter((s) => s !== 'attract'),
    irregularities: [
      'root-teaching-required：attract 是 tract 家族最高频的入口词——at-(=ad- 朝向) + tract(拉)字面就是“拉向自己”，先建立“拉”的空间意象，再看 abstract/retract/detract 才不会只靠死记。',
      'ad- 在 t 前同化为 at-：attract 的前缀 lemma 记 ad-(朝向)，与 aggression 的 ag- 同属一条同化规则，勿按现代拼写拆成 a + ttract。',
    ],
    frequencyRank: 2400,
    difficulty: 1,
  },
  {
    surface: 'abstract',
    pos: 'adj',
    cefr: 'B2',
    gloss: '抽象的',
    decomposition: [
      { form: 'ab', lemma: 'ab-', type: 'prefix', lang: 'latin', coreImage: '脱离·离开' },
      {
        form: 'tract',
        lemma: 'trahere',
        type: 'root',
        lang: 'latin',
        coreImage: '拉·拖',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'ab-(脱离) + tract(拉)：从具体事物上拉离出来 → 抽象的',
    mnemonic:
      'ab(脱离) + tract(拉)：把“正义”从法庭、捐款这些具体场景里 ab(抽)tract(拉)出来，剩下的就是抽象概念。',
    examples: [
      {
        en: 'Philosophy seminars often begin with an abstract question before moving to real cases.',
        zh: '哲学研讨课常从一个抽象问题开始，再过渡到现实案例。',
      },
    ],
    collocations: ['abstract concept', 'highly abstract', 'abstract thought'],
    synonyms: ['theoretical', 'conceptual', 'notional'],
    antonyms: ['concrete', 'tangible'],
    cognates: TRACT_SIBLINGS.filter((s) => s !== 'abstract'),
    irregularities: [
      'root-teaching-required：abstract 是 tract“拉”义的教学锚点——ab-(脱离) + tract(拉)即“从实物上拉走”，所以“抽象”不是“难懂”，而是“脱离了具体形象”，须借 concrete example 才能落地。',
      'abstract 作形容词（抽象的）与作名词（摘要）同形同源，本批按台账冻结为 adj；词尾 -act 不是 act(行动) 词根，勿拆错。',
    ],
    frequencyRank: 3900,
    difficulty: 1,
  },
  {
    surface: 'contract',
    pos: 'n',
    cefr: 'B2',
    gloss: '合同，契约',
    decomposition: [
      {
        form: 'con',
        lemma: 'con-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '共同·一起',
      },
      {
        form: 'tract',
        lemma: 'trahere',
        type: 'root',
        lang: 'latin',
        coreImage: '拉·拖',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'con-(共同) + tract(拉到一起)：双方把各自条件拉进同一份文件 → 合同、契约',
    mnemonic:
      'con(一起) + tract(拉)：甲乙双方各执一份，把条款 con(拉)到中间那张纸上——那张纸就是 contract。',
    examples: [
      {
        en: 'The supplier refused to sign the contract until the delivery penalties were rewritten.',
        zh: '在交货违约条款重写之前，供应商拒绝签署合同。',
      },
    ],
    collocations: ['sign a contract', 'breach of contract', 'fixed-term contract'],
    synonyms: ['agreement', 'pact', 'deal'],
    cognates: TRACT_SIBLINGS.filter((s) => s !== 'contract'),
    irregularities: [
      'root-teaching-required：contract 是 tract 家族的名词教学锚点——con-(拉到一起) + tract(拉)表示双方把条件拉进同一份文件，“合同”的本质是拉到一起，而不是控制。',
      'contract 作名词（合同）与作动词（收缩）同形同源：合同把双方拉到一起，收缩把物体拉到一起，都是 con- + tract；本批按台账取名词义。',
    ],
    frequencyRank: 2200,
    difficulty: 1,
  },
  {
    surface: 'retract',
    pos: 'v',
    cefr: 'C1',
    gloss: '撤回，收回；缩回',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '向后·回' },
      {
        form: 'tract',
        lemma: 'trahere',
        type: 'root',
        lang: 'latin',
        coreImage: '拉·拖',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      're-(向后) + tract(拉)：把说出口或伸出去的东西拉回来 → 撤回、收回、缩回',
    mnemonic:
      're(往回) + tract(拉)：记者收回那句失言，像把钓线 re(拽)回来——retract。',
    examples: [
      {
        en: 'The minister was forced to retract the claim after the figures proved to be wrong.',
        zh: '数字被证明有误后，部长被迫收回了这一说法。',
      },
    ],
    collocations: ['retract a statement', 'retract the landing gear', 'retract an offer'],
    synonyms: ['withdraw', 'take back', 'pull back'],
    antonyms: ['assert', 'confirm'],
    cognates: TRACT_SIBLINGS.filter((s) => s !== 'retract'),
    irregularities: [
      'retract 与 attract 只差前缀：re-(向后拉) 对 at-(朝向拉)，一个收回、一个吸引，方向相反，成对记忆。',
      'retract 既可指言语“撤回”，也可指机械“缩回”，两义共用“拉回来”的核心意象。',
    ],
    frequencyRank: 10500,
    difficulty: 2,
  },
  {
    surface: 'detract',
    pos: 'v',
    cefr: 'C1',
    gloss: '贬损，减损',
    decomposition: [
      { form: 'de', lemma: 'de-', type: 'prefix', lang: 'latin', coreImage: '向下·拉低' },
      {
        form: 'tract',
        lemma: 'trahere',
        type: 'root',
        lang: 'latin',
        coreImage: '拉·拖',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'de-(减损、拉低) + tract(拉)：把价值或声誉往下拉 → 贬损、减损',
    mnemonic:
      'de(拉低) + tract(拉)：一条错误引文把整篇文章的可信度 de(往下)tract(拉)——这就是 detract from。',
    examples: [
      {
        en: 'The guidebook’s outdated map did not detract from an otherwise excellent trip.',
        zh: '尽管旅游指南里的地图过时，这仍是一趟出色的旅行。',
      },
    ],
    collocations: ['detract from', 'detract from the value', 'nothing to detract'],
    synonyms: ['diminish', 'belittle', 'disparage'],
    antonyms: ['enhance', 'compliment'],
    cognates: TRACT_SIBLINGS.filter((s) => s !== 'detract'),
    irregularities: [
      'detract 只接 from，表示“从某物上拉走价值”，名词 detractor（贬低者）同族。',
      'detract 与 attract 同根反向：de-(拉低) 对 at-(拉来)，一个减分、一个加分。',
    ],
    frequencyRank: 13500,
    difficulty: 2,
  },
];

const TRACT_CLOZE: DraftCloze[] = [
  {
    wordId: 'attract',
    sentence:
      'The new exhibit was designed to _____ families with young children on weekday mornings.',
  },
  {
    wordId: 'abstract',
    sentence:
      'The professor asked the class to replace one _____ concept in the essay with a concrete example.',
  },
  {
    wordId: 'contract',
    sentence:
      'Before renting the shop, the tenant asked a lawyer to review the _____ for hidden renewal clauses.',
  },
  {
    wordId: 'retract',
    sentence:
      'When the lab could not reproduce the finding, the authors agreed to _____ the paper.',
  },
  {
    wordId: 'detract',
    sentence:
      'The minor factual errors did little to _____ from the book’s overall argument.',
  },
];

const TRACT_NOTES: DraftClozeNote[] = [
  {
    wordId: 'attract',
    translation: '这个新展览的设计目的是在工作日上午吸引带小孩的家庭。',
    explanation:
      'designed to _____ families 要填动词原形，宾语是参观者群体，on weekday mornings 指出需要引流的冷门时段。attract 由 at-(=ad- 朝向) 与 tract(拉) 构成，字面是“把人朝自己这边拉”，即吸引。invite 意为邀请，需要具体的邀约行为，展览只能“吸引”而非逐一邀请每个家庭；interest 意为使感兴趣，通常不直接以 families 作宾语，故 attract 最合适。',
  },
  {
    wordId: 'abstract',
    translation: '教授让全班把文章中一个抽象概念替换成具体例子。',
    explanation:
      'replace one _____ concept with a concrete example 要填形容词修饰 concept，with a concrete example 给出替换目标，因此空格与 concrete 构成对照。abstract 由 ab-(脱离) 与 tract(拉) 构成，指从具体事物上“拉离”出来的，即抽象的。detailed 意为详细的，与 concrete example 的替换方向不构成反义；useful 意为有用的，也不对应“需要例子来落地”的问题，故选 abstract。',
  },
  {
    wordId: 'contract',
    translation: '租下店铺前，租户请律师审查合同，看是否有隐藏的续约条款。',
    explanation:
      'review the _____ for hidden renewal clauses 要填名词，Before renting the shop 与 the tenant 指明这是租赁双方的书面约定。contract 由 con-(共同) 与 tract(拉到一起) 构成，指把双方条件拉进同一份文件的合同。signature 意为签名，是合同上的动作而非被审查的文件；renewal 意为续约，是条款内容本身而非文件，故答案是 contract。',
  },
  {
    wordId: 'retract',
    translation: '当实验室无法复现该发现时，作者们同意撤回这篇论文。',
    explanation:
      'agreed to _____ the paper 要填动词原形，could not reproduce the finding 提供撤稿理由，the paper 是被收回的对象。retract 由 re-(向后) 与 tract(拉) 构成，字面是“拉回来”，指收回已发表的言论或论文。publish 意为发表，与无法复现的后果方向相反；cite 意为引用，不是论文作者对自己成果的处置动作，故 retract 正确。',
  },
  {
    wordId: 'detract',
    translation: '几处细小的事实错误几乎没有减损全书的论证。',
    explanation:
      'did little to _____ from 要填动词原形，from 是 detract 的固定搭配介词，the book’s overall argument 是被影响的整体评价。detract 由 de-(拉低) 与 tract(拉) 构成，字面是“往下拉”，即贬损、减损价值。subtract 是数值运算，不能评价论证质量；praise 意为称赞，与 did little to 的否定语气冲突，故答案是 detract。',
  },
];

const TRACT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '拉向自己',
      gloss: '把注意力或人群拉过来',
      hook: '磁铁把回形针拉过去',
      words: ['attract'],
    },
    {
      sense: '拉离实物',
      gloss: '从具体形象上脱离',
      hook: '把概念从场景里抽出来才是 abstract',
      words: ['abstract'],
    },
    {
      sense: '拉拢与拉回',
      gloss: '聚合成约，或收回原处、拉低评价',
      hook: '双方条件拉成 contract，失言拉回是 retract，往下拉是 detract',
      words: ['contract', 'retract', 'detract'],
    },
  ],
  memoryHook:
    'tract 是“一股拉力”：at- 朝你拉是 attract，ab- 拉离实物是 abstract，con- 拉到一起是 contract，re- 拉回来是 retract，de- 往下拉是 detract。',
  analogies: [
    '与 spect(看) 对比：spect 是视觉动作，tract 是力学动作——prospect 向前看，contract 拉到一起。',
    'tract 全部落在完成分词词干 tractus（trahere 的分词）上；与 pel 家族一样，前缀决定方向。',
  ],
};

// ───────────────────────── pel（推动，pellere） ─────────────────────────

const PEL_WORDS: DraftWord[] = [
  {
    surface: 'compel',
    pos: 'v',
    cefr: 'C1',
    gloss: '强迫，迫使',
    decomposition: [
      {
        form: 'com',
        lemma: 'con-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '共同·彻底·强力',
      },
      {
        form: 'pel',
        lemma: 'pellere',
        type: 'root',
        lang: 'latin',
        coreImage: '推动',
        stemVariant: 'present',
      },
    ],
    morphemeGloss:
      'com-(强力、彻底) + pel(推)：把人用力推到不得不做 → 强迫、迫使',
    mnemonic:
      'com(用力) + pel(推)：证据摆到面前，像一只手 com(使劲) pel(推)着你不得不承认——compel。',
    examples: [
      {
        en: 'The director did not want to compel anyone to work over the weekend, but the launch date left no choice.',
        zh: '导演并不想强迫任何人周末加班，但上线日期已别无选择。',
      },
    ],
    collocations: ['compel somebody to', 'feel compelled to', 'compel compliance'],
    synonyms: ['force', 'oblige', 'drive'],
    antonyms: ['deter', 'release'],
    cognates: PEL_SIBLINGS.filter((s) => s !== 'compel'),
    irregularities: [
      'compel 的 com- 是 con- 在 p 前的同化形式，词素 lemma 仍记 con-；pel 为 pellere 现在词干，与 impulse 的 puls-(分词词干) 同族。',
      'compel 的句型为 compel sb to do sth，宾语后必须接带 to 的不定式，不接动词原形。',
    ],
    frequencyRank: 6800,
    difficulty: 2,
  },
  {
    surface: 'expel',
    pos: 'v',
    cefr: 'B2',
    gloss: '驱逐，开除',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·出去' },
      {
        form: 'pel',
        lemma: 'pellere',
        type: 'root',
        lang: 'latin',
        coreImage: '推动',
        stemVariant: 'present',
      },
    ],
    morphemeGloss:
      'ex-(向外) + pel(推)：把人或物向外推出去 → 驱逐、开除',
    mnemonic:
      'ex(往外) + pel(推)：校长把作弊的学生 ex(往外) pel(推)出校门——expel。',
    examples: [
      {
        en: 'The club voted to expel the member who had leaked confidential meeting notes.',
        zh: '俱乐部投票开除了那名泄露内部会议记录的会员。',
      },
    ],
    collocations: ['expel from school', 'expel a diplomat', 'expel air'],
    synonyms: ['dismiss', 'oust', 'evict'],
    antonyms: ['admit', 'enroll'],
    cognates: PEL_SIBLINGS.filter((s) => s !== 'expel'),
    irregularities: [
      'root-teaching-required：expel 是 pellere“推”义的教学锚点——ex-(向外) + pel(推)就是一个完整的“推出去”动作，学校开除、国家驱逐、机器排气都用它。',
      'expel 的名词是 expulsion，其中 puls- 是 pellere 的完成分词词干，与 impulse 的 puls- 同形——动词用 pel-、名词用 puls-。',
    ],
    frequencyRank: 7500,
    difficulty: 1,
  },
  {
    surface: 'propel',
    pos: 'v',
    cefr: 'C1',
    gloss: '推进，驱动',
    decomposition: [
      { form: 'pro', lemma: 'pro-', type: 'prefix', lang: 'latin', coreImage: '向前' },
      {
        form: 'pel',
        lemma: 'pellere',
        type: 'root',
        lang: 'latin',
        coreImage: '推动',
        stemVariant: 'present',
      },
    ],
    morphemeGloss:
      'pro-(向前) + pel(推)：持续向前推 → 推进、驱动',
    mnemonic:
      'pro(往前) + pel(推)：船尾那台发动机一直在 pro(向前) pel(推)水——propel。',
    examples: [
      {
        en: 'The rocket engines had to fire for eight minutes to propel the capsule into orbit.',
        zh: '火箭发动机必须点火八分钟，才能把飞船推入轨道。',
      },
    ],
    collocations: ['propel forward', 'be propelled by', 'propel the rocket'],
    synonyms: ['drive', 'push', 'thrust'],
    cognates: PEL_SIBLINGS.filter((s) => s !== 'propel'),
    irregularities: [
      'propel 与 repel、expel 共用 pel(推)，只有前缀区分方向：pro-(前推)、re-(推回)、ex-(推出)——一组方向词。',
      'propel 的名词 propulsion 与推进器 propeller 都保留 pel 词干。',
    ],
    frequencyRank: 8500,
    difficulty: 2,
  },
  {
    surface: 'repel',
    pos: 'v',
    cefr: 'C1',
    gloss: '击退；排斥',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '向后·回' },
      {
        form: 'pel',
        lemma: 'pellere',
        type: 'root',
        lang: 'latin',
        coreImage: '推动',
        stemVariant: 'present',
      },
    ],
    morphemeGloss:
      're-(向后) + pel(推)：把逼近的东西向后推 → 击退、排斥',
    mnemonic:
      're(向后) + pel(推)：雨滴落在荷叶上被 re(向后) pel(推)回去，一颗都留不住——repel。',
    examples: [
      {
        en: 'The fortress walls were built high enough to repel attackers carrying ladders.',
        zh: '堡垒的墙建得足够高，足以击退扛着梯子的进攻者。',
      },
    ],
    collocations: ['repel an attack', 'repel water', 'repel insects'],
    synonyms: ['drive back', 'reject', 'repulse'],
    antonyms: ['attract', 'welcome'],
    cognates: PEL_SIBLINGS.filter((s) => s !== 'repel'),
    irregularities: [
      'repel 与 repeal 仅差一个字母：repel(击退、排斥) 来自 pellere“推”，repeal(废除法令) 来自 appellāre“呼吁”，词源不同，勿混。',
      'repel 既是物理“排斥”，也是心理“使反感”，两义共用“推回去”的核心意象。',
    ],
    frequencyRank: 9800,
    difficulty: 2,
  },
  {
    surface: 'impulse',
    pos: 'n',
    cefr: 'B2',
    gloss: '冲动；脉冲·推力',
    decomposition: [
      {
        form: 'im',
        lemma: 'in-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '朝里·施加',
        polysemy: 'into',
      },
      {
        form: 'puls',
        lemma: 'pellere',
        type: 'root',
        lang: 'latin',
        coreImage: '推动',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-e', type: 'suffix', lang: 'other', coreImage: '名词拼写尾' },
    ],
    morphemeGloss:
      'im-(朝里施加) + puls(推动) + -e(名词词尾)：朝心里推一下的力量 → 冲动；物理学的脉冲、推力',
    mnemonic:
      'im(朝里) + puls(推)：心里突然被 puls(推)了一下就下单，那一下叫 impulse；买完第二天退货。',
    examples: [
      {
        en: 'The athlete ignored the impulse to check her phone and kept her eyes on the track.',
        zh: '这名运动员忍住查看手机的冲动，目光始终盯着跑道。',
      },
    ],
    collocations: ['on impulse', 'a sudden impulse', 'buy on impulse'],
    synonyms: ['urge', 'drive', 'spur'],
    antonyms: ['deliberation', 'restraint'],
    cognates: PEL_SIBLINGS.filter((s) => s !== 'impulse'),
    irregularities: [
      'root-teaching-required：impulse 是 pel 家族唯一直接可感的“推”——im-(朝里施加) + puls(推动)指内心被推一下的冲动，先讲它，compel/propel/repel 的 pel- 才有对照物。',
      '词干变体：compel/expel/propel/repel 用现在词干 pel-，impulse 用分词词干 puls-（RootDefinition.verificationNote：pel 与 puls 同族，lemma 均为 pellere）；末尾 e 为名词拼写尾，不承载词素义。',
    ],
    frequencyRank: 3200,
    difficulty: 1,
  },
];

const PEL_CLOZE: DraftCloze[] = [
  {
    wordId: 'compel',
    sentence:
      'The city’s housing code may _____ landlords to repair unsafe wiring within thirty days.',
  },
  {
    wordId: 'expel',
    sentence:
      'The university decided to _____ two students after both were caught selling copies of the final exam.',
  },
  {
    wordId: 'propel',
    sentence:
      'A sudden gust was enough to _____ the sailboat past the harbor marker in seconds.',
  },
  {
    wordId: 'repel',
    sentence:
      'The coating is engineered to _____ water so that droplets slide off without leaving a mark.',
  },
  {
    wordId: 'impulse',
    sentence:
      'She bought the coat on a sudden _____ and returned it the following morning.',
  },
];

const PEL_NOTES: DraftClozeNote[] = [
  {
    wordId: 'compel',
    translation: '该市的住房法规可能迫使房东在三十天内修好不安全的线路。',
    explanation:
      'may _____ landlords to repair 要填动词原形，landlords 是被要求行动的一方，within thirty days 给出法定期限。compel 由 com-(强力) 与 pel(推) 构成，字面是“把人推到不得不做”，即迫使。allow 意为允许，语气比法规的强制性弱；persuade 意为说服，依赖自愿，与 housing code 的约束力不符，故 compel 最准确。',
  },
  {
    wordId: 'expel',
    translation: '大学决定开除两名学生，因为他们都被抓到出售期末试卷副本。',
    explanation:
      'decided to _____ two students 要填动词原形，after 从句交代被处罚的违纪事实。expel 由 ex-(向外) 与 pel(推) 构成，字面是“向外推出”，指把成员逐出组织，即开除。suspend 意为停学，处罚程度低于句中决定开除的语境；punish 意为惩罚，过于宽泛，不能说明学生身份的变化，故选 expel。',
  },
  {
    wordId: 'propel',
    translation: '一阵突如其来的强风足以在几秒内把帆船推过港口标志。',
    explanation:
      'was enough to _____ the sailboat past 要填动词原形，A sudden gust 是动力来源，past the harbor marker in seconds 说明产生了明显的位移。propel 由 pro-(向前) 与 pel(推) 构成，指提供持续向前的推力。pull 意为拉，方向与 gust 推动船身的受力方式不符；float 意为漂浮，只说明状态，不解释加速越过标志，故 propel 正确。',
  },
  {
    wordId: 'repel',
    translation: '这种涂层经过特殊设计，能排开水分，使水珠滑落而不留痕迹。',
    explanation:
      'engineered to _____ water 要填动词原形，宾语是 water，so that 从句说明结果是水珠滑落。repel 由 re-(向后) 与 pel(推) 构成，字面是“向后推回”，指排斥、击退。absorb 意为吸收，与 droplets slide off 的表面滑落结果相反；attract 意为吸引，方向与“不留痕迹”矛盾，故 repel 唯一符合。',
  },
  {
    wordId: 'impulse',
    translation: '她一时冲动买下了这件外套，第二天早上就退掉了。',
    explanation:
      'on a sudden _____ 要填单数名词，bought 与 returned it 的前后反差说明购买未经考虑。impulse 由 im-(朝里施加)、puls(推动，pellere 的分词词干) 与名词词尾 e 构成，指内心被推一下而产生的冲动。intention 意为意图，通常经过考虑，与 sudden 的语境冲突；sale 意为促销，虽可解释购买，却无法对应随后退货的冲动决定，故答案是 impulse。',
  },
];

const PEL_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '向外推出',
      gloss: '把人或物逐出原处',
      hook: '校门、国境线、排气阀都是出口',
      words: ['expel'],
    },
    {
      sense: '向前推进',
      gloss: '提供持续的前进动力',
      hook: '船尾发动机一直往前推水',
      words: ['propel'],
    },
    {
      sense: '强推与推回',
      gloss: '逼人就范，或把逼近者挡回去',
      hook: '证据逼你承认是 compel，荷叶弹回雨滴是 repel',
      words: ['compel', 'repel'],
    },
    {
      sense: '推一下',
      gloss: '内心受到的一次短促推动',
      hook: '心里被推一下就下单的那一下是 impulse',
      words: ['impulse'],
    },
  ],
  memoryHook:
    'pel 就是“推”这一个动作：com- 用力推是 compel，ex- 往外推是 expel，pro- 往前推是 propel，re- 往回推是 repel，im- 推进心里的一下是 impulse。',
  analogies: [
    '与 duct(引导) 对比：duct 把人“带”到目标，pel 把人“逼”到目标——conduct 带队，compel 逼迫。',
    '词干对照：pel- 是现在词干，puls- 是完成分词词干（pulsus），词素 lemma 均为 pellere；compel 用 pel-，impulse 用 puls-。',
  ],
};

// ───────────────────────── mit（发送，mittere） ─────────────────────────

const MIT_WORDS: DraftWord[] = [
  {
    surface: 'transmit',
    pos: 'v',
    cefr: 'B2',
    gloss: '传输，发射；传播',
    decomposition: [
      {
        form: 'trans',
        lemma: 'trans-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '穿过·贯穿',
      },
      {
        form: 'mit',
        lemma: 'mittere',
        type: 'root',
        lang: 'latin',
        coreImage: '发送',
        stemVariant: 'present',
      },
    ],
    morphemeGloss:
      'trans-(穿过) + mit(发送)：隔着距离把信号发出去 → 传输、发射、传播',
    mnemonic:
      'trans(穿过) + mit(发送)：卫星把画面 trans(穿过)几千公里 mit(发送)回地面——transmit。',
    examples: [
      {
        en: 'Fiber-optic cables can transmit far more data per second than copper lines.',
        zh: '光纤每秒能传输的数据远多于铜缆。',
      },
    ],
    collocations: ['transmit a signal', 'transmit data', 'transmit live'],
    synonyms: ['send', 'relay', 'broadcast'],
    cognates: MIT_SIBLINGS.filter((s) => s !== 'transmit'),
    irregularities: [
      'root-teaching-required：transmit 是 mittere“发送”族最高频的入口词——trans-(穿过) + mit(发送)字面即“隔着距离发出去”，把卫星、广播、感染传播统一到一个“送出去”的动作上。',
      '同形异义红线：本词属 mittere 发送族；写成 mit 但意为 μίτος 丝线的 mitosis/mitochondrion 属另一根 mit-thread，严禁混收。',
    ],
    frequencyRank: 4200,
    difficulty: 1,
  },
  {
    surface: 'commit',
    pos: 'v',
    cefr: 'B2',
    gloss: '承诺；投入（资金）；犯（罪行）',
    decomposition: [
      {
        form: 'com',
        lemma: 'con-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '共同·彻底·交付',
      },
      {
        form: 'mit',
        lemma: 'mittere',
        type: 'root',
        lang: 'latin',
        coreImage: '发送',
        stemVariant: 'present',
      },
    ],
    morphemeGloss:
      'com-(交付、彻底) + mit(发送)：把资源、案件或承诺交出去并承担责任 → 投入、承诺、犯（罪）',
    mnemonic:
      'com(交出去) + mit(发送)：董事会把一笔钱 com(交)出去并认账，就是 commit funds。',
    examples: [
      {
        en: 'Investors were reluctant to commit capital to a startup with no proven revenue.',
        zh: '投资者不愿把资金投入一家尚无成熟营收的初创公司。',
      },
    ],
    collocations: ['commit funds', 'commit a crime', 'commit to'],
    synonyms: ['pledge', 'entrust', 'devote'],
    cognates: MIT_SIBLINGS.filter((s) => s !== 'commit'),
    irregularities: [
      'root-teaching-required：commit 是 mittere 族的“交付”锚点——com-(交出去) + mit(发送)指把资金、案件或承诺交到某处并承担责任，commit funds / commit a crime / commit to 共用这一“交出并认账”的动作。',
      'com- 是 con- 在 m 前的同化形式，与 mittere 的 m 相叠写成 mm；lemma 记 con-，拼写双 m 属同化结果，勿拆成 co + mmit。',
    ],
    frequencyRank: 1900,
    difficulty: 1,
  },
  {
    surface: 'admit',
    pos: 'v',
    cefr: 'B2',
    gloss: '承认；准许进入',
    decomposition: [
      { form: 'ad', lemma: 'ad-', type: 'prefix', lang: 'latin', coreImage: '朝向·纳入' },
      {
        form: 'mit',
        lemma: 'mittere',
        type: 'root',
        lang: 'latin',
        coreImage: '发送',
        stemVariant: 'present',
      },
    ],
    morphemeGloss:
      'ad-(纳入、朝向) + mit(发送)：把人或事实放进来 → 准许进入；把事实纳入自己的话 → 承认',
    mnemonic:
      'ad(纳入) + mit(发送)：把一句不好意思说出口的事实 ad(纳入)自己的话里——admit that。',
    examples: [
      {
        en: 'She would only admit to the mistake after her colleague showed her the duplicated entry.',
        zh: '直到同事把重复记录指给她看，她才承认这个错误。',
      },
    ],
    collocations: ['admit that', 'admit to', 'be admitted to'],
    synonyms: ['acknowledge', 'confess', 'let in'],
    antonyms: ['deny', 'refuse'],
    cognates: MIT_SIBLINGS.filter((s) => s !== 'admit'),
    irregularities: [
      'root-teaching-required：admit 是 mittere 族的“纳入”锚点——ad-(纳入) + mit(发送)本义是“放进来”，由“放进门”引申为“把事实放进自己的话里”，即承认。',
      'admit 的两义都来自“放进来”：be admitted to hospital 是放人进来，admit that 是把事实放进来——一实一虚，同根同源。',
    ],
    frequencyRank: 1600,
    difficulty: 1,
  },
  {
    surface: 'intermittent',
    pos: 'adj',
    cefr: 'C1',
    gloss: '间歇的，断断续续的',
    decomposition: [
      {
        form: 'inter',
        lemma: 'inter-',
        type: 'prefix',
        lang: 'latin',
        coreImage: '在……之间',
      },
      {
        form: 'mitt',
        lemma: 'mittere',
        type: 'root',
        lang: 'latin',
        coreImage: '发送',
        stemVariant: 'present',
      },
      {
        form: 'ent',
        lemma: '-ens',
        type: 'suffix',
        lang: 'latin',
        coreImage: '处于……状态的',
      },
    ],
    morphemeGloss:
      'inter-(在……之间) + mitt(发送) + -ent(处于……状态的)：发送一阵、停一阵的状态 → 间歇的、断断续续的',
    mnemonic:
      'inter(在中间) + mitt(发送)：山脊上的信号 mitt(送)一阵、停一阵——intermittent。',
    examples: [
      {
        en: 'The patient described an intermittent pain that flared up only after long walks.',
        zh: '病人描述了一种间歇性疼痛，只在长时间步行后发作。',
      },
    ],
    collocations: ['intermittent fasting', 'intermittent rain', 'intermittent signal'],
    synonyms: ['sporadic', 'irregular', 'occasional'],
    antonyms: ['constant', 'continuous'],
    cognates: MIT_SIBLINGS.filter((s) => s !== 'intermittent'),
    irregularities: [
      'intermittent 的词根是现在词干 mitt-(双写 t 为拼写需要)，-ent 为现在分词后缀，整体来自 intermittere“在间隔中停止发送”。',
      'intermittent 与 mit(μίτος 丝线) 同写 mit 但不同源：本词属 mittere 发送族，mitosis/mitochondrion 才属丝线族 mit-thread。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'remit',
    pos: 'v',
    cefr: 'C1',
    gloss: '汇寄（款项）；免除，宽恕',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '回·往回送' },
      {
        form: 'mit',
        lemma: 'mittere',
        type: 'root',
        lang: 'latin',
        coreImage: '发送',
        stemVariant: 'present',
      },
    ],
    morphemeGloss:
      're-(回、往回送) + mit(发送)：把款项或责任送回去 → 汇寄；把罪责送走 → 免除、宽恕',
    mnemonic:
      're(往回送) + mit(发送)：每月把发票金额 re(汇)到供应商账户——remit payment。',
    examples: [
      {
        en: 'The supplier reminded the client to remit payment before the end of the billing cycle.',
        zh: '供应商提醒客户在结算周期结束前汇付款项。',
      },
    ],
    collocations: ['remit payment', 'remit the fee', 'remit to'],
    synonyms: ['send', 'transfer', 'forward'],
    cognates: MIT_SIBLINGS.filter((s) => s !== 'remit'),
    irregularities: [
      'remit 的 re- 是“回、往回送”，remit payment 即汇付款项；名词 remittance(汇款) 同族。',
      'remit 与 commit 同用现在词干 mit-：前缀决定“汇出”(re-) 与“投入”(com-)，两词常在商务语境成对出现。',
    ],
    frequencyRank: 15500,
    difficulty: 2,
  },
];

const MIT_CLOZE: DraftCloze[] = [
  {
    wordId: 'transmit',
    sentence:
      'The satellite is able to _____ live images back to the ground station while it passes overhead.',
  },
  {
    wordId: 'commit',
    sentence:
      'The board refused to _____ funds to the project until the cost estimates were independently reviewed.',
  },
  {
    wordId: 'admit',
    sentence:
      'The clinic had to _____ that it had lost track of several hundred patient records.',
  },
  {
    wordId: 'intermittent',
    sentence:
      'Hikers should expect _____ phone signal along the ridge, with long stretches of dead air.',
  },
  {
    wordId: 'remit',
    sentence:
      'Each month the contractor must _____ the full invoice amount to the supplier’s account within ten days.',
  },
];

const MIT_NOTES: DraftClozeNote[] = [
  {
    wordId: 'transmit',
    translation: '这颗卫星能够在飞越上空时把实时图像传回地面站。',
    explanation:
      'is able to _____ live images back 要填动词原形，宾语是 live images，back to the ground station 指明传送终点。transmit 由 trans-(穿过) 与 mit(发送) 构成，指把信号跨越距离发送出去。broadcast 意为广播，通常面向公众而非定点地面站；record 意为录制，与 back to 的回传方向不符，故 transmit 最准确。',
  },
  {
    wordId: 'commit',
    translation: '董事会拒绝向该项目投入资金，直到成本估算经过独立审查。',
    explanation:
      'refused to _____ funds to the project 要填动词原形，until 从句给出拨款的前提条件。commit 在此由 com-(交付) 与 mit(发送) 构成，字面是“把资源交出去并承担责任”，commit funds 表示投入、拨付资金。spend 意为花费，是事后支出而非事先承诺投入；mention 意为提及，与 funds 的处置无关，故选 commit。',
  },
  {
    wordId: 'admit',
    translation: '诊所不得不承认，它弄丢了数百份病人记录。',
    explanation:
      'had to _____ that 要填动词原形，宾语是 that 从句所述的失误，had to 又带有不情愿的意味。admit 由 ad-(纳入) 与 mit(发送) 构成，本义是“放进来”，引申为把事实纳入自己的陈述，即承认。deny 意为否认，与 had to 的让步语气相反；confirm 意为确认，无需被迫，也不能搭配失误语境，故 admit 正确。',
  },
  {
    wordId: 'intermittent',
    translation: '徒步者应料到山脊上手机信号时断时续，会有很长一段完全无信号。',
    explanation:
      'expect _____ phone signal 要填形容词修饰 signal，with long stretches of dead air 说明信号不是持续而是断续出现。intermittent 由 inter-(在……之间)、mitt(发送，mittere 的现在词干) 与 -ent(处于……状态的) 构成，指发送一阵停一阵，即间歇的。constant 意为持续的，与 long stretches of dead air 矛盾；strong 意为强的，只描述强度不描述断续，故选 intermittent。',
  },
  {
    wordId: 'remit',
    translation: '承包商每月必须在十天内把发票全额汇入供应商的账户。',
    explanation:
      'must _____ the full invoice amount 要填动词原形，to the supplier’s account 指明款项去向，within ten days 给出期限。remit 由 re-(回、往回送) 与 mit(发送) 构成，本义是“送回去、汇出”，remit payment 表示汇付款项。charge 意为收费，方向是向对方索取而非汇出；receive 意为收到，与 to the supplier’s account 的去向相反，故答案是 remit。',
  },
];

const MIT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '发送·传输',
      gloss: '把信号或款项跨越距离送出去',
      hook: '卫星发图、每月汇款',
      words: ['transmit', 'remit'],
    },
    {
      sense: '交付·托付',
      gloss: '把资源或人交到某处并承担责任',
      hook: '把资金交出去是 commit，把人放进来是 admit',
      words: ['commit', 'admit'],
    },
    {
      sense: '断续发送',
      gloss: '送一阵、停一阵',
      hook: '山脊上时有时无的手机信号',
      words: ['intermittent'],
    },
  ],
  memoryHook:
    'mit 是“放出去”：trans- 穿过去是 transmit，com- 交出去是 commit，ad- 放进来是 admit，re- 汇出去是 remit，inter- 送一阵停一阵是 intermittent。',
  analogies: [
    '同形异义红线：本根 mittere 发送（transmit/commit），mit(μίτος 丝线) 属另一根 mit-thread（mitosis/mitochondrion），两族不可混收。',
    '词干对照：mit-/mitt- 是现在词干，miss- 是完成分词词干（mission/missile 类）；本组 5 词全部用现在词干。',
  ],
};

// ───────────────────────── 组草稿 ─────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'duct',
    words: DUCT_WORDS,
    cloze: DUCT_CLOZE,
    clozeNotes: DUCT_NOTES,
    rootMemory: DUCT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 wave-1 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'gress',
    words: GRESS_WORDS,
    cloze: GRESS_CLOZE,
    clozeNotes: GRESS_NOTES,
    rootMemory: GRESS_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 wave-1 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'tract',
    words: TRACT_WORDS,
    cloze: TRACT_CLOZE,
    clozeNotes: TRACT_NOTES,
    rootMemory: TRACT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 wave-1 台账；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'pel',
    words: PEL_WORDS,
    cloze: PEL_CLOZE,
    clozeNotes: PEL_NOTES,
    rootMemory: PEL_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 wave-1 台账（全根 claude-fallback）；解析/记忆为教学语义（ai-draft）',
    },
  },
  {
    rootId: 'mit',
    words: MIT_WORDS,
    cloze: MIT_CLOZE,
    clozeNotes: MIT_NOTES,
    rootMemory: MIT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note:
        '本根 5 词语义草稿，surface/pos/cefr 沿用 M4 wave-1 台账（同形异义仅收 mittere 发送族）；解析/记忆为教学语义（ai-draft）',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-07',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-1 组起草：duct/gress/tract/pel/mit',
};

// 起草期自检：cognates 越池 = 下游闸门 error（draft-rules §2.8 / §6.5）
for (const draft of DRAFTS) {
  for (const word of draft.words) {
    for (const c of word.cognates) {
      if (!COGNATE_POOL.has(c)) {
        throw new Error(
          `cognate 越池：${word.surface} → ${c}（不在已落盘 70 词或本组 25 词内）`,
        );
      }
    }
  }
}
