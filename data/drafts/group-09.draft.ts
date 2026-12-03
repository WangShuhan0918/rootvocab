import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-2 组草稿 group-09：
 * cess（cēdere 行走·退让）· scrib（scrībere 书写）· spir（spirāre 呼吸）·
 * pend-body（pendere 称量·支付）· card（kardia 心脏）。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * pend-body 硬边界：wave-1 已建 pend（pendēre 悬挂）根，append / pendant /
 * pending / pendulum / suspend 全属悬挂义，本根只收称量·支付义，二者互不收词。
 *
 * cognate 合法池 = 已落盘 220 词（scripts ALL_WORDS，同 /tmp/landed-surfaces.txt）
 * ∪ 本组 25 词；越池即 error。
 */

// ─────────────────────────── cess（cēdere 行走·退让） ───────────────────────────

const CESS_WORDS: DraftWord[] = [
  {
    surface: 'procession',
    pos: 'n',
    cefr: 'C1',
    gloss: '队列，行列；游行队伍',
    decomposition: [
      { form: 'pro', lemma: 'pro-', type: 'prefix', lang: 'latin', coreImage: '向前·在前' },
      {
        form: 'cess',
        lemma: 'cēdere（行走、让步）',
        type: 'root',
        lang: 'latin',
        coreImage: '行走·退让',
        stemVariant: 'participle',
      },
      { form: 'ion', lemma: '-iō', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'pro-(向前) + cess(走，cēdere 分词词干) + -ion(行为/结果)：一群人向前走成的一列 → 队列；节庆中沿街前行的行列 → 游行队伍',
    mnemonic:
      'pro(往前) + cess(走) + ion(一列结果)：所有人朝同一个方向 cess(走)，队伍本身就成了一条 procession——花车游行、送葬队列、仪仗队都靠这一步接一步',
    examples: [
      {
        en: 'A candlelit procession wound through the old quarter on the eve of the festival.',
        zh: '节日前夜，一支烛光队伍蜿蜒穿过老城区。',
      },
    ],
    collocations: ['a torchlight procession', 'a funeral procession', 'the procession moved slowly'],
    synonyms: ['march', 'parade', 'column'],
    cognates: ['success', 'access', 'succession', 'concession'],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'success',
    pos: 'n',
    cefr: 'B2',
    gloss: '成功，胜利',
    decomposition: [
      { form: 'suc', lemma: 'sub', type: 'prefix', lang: 'latin', coreImage: '在下·随后' },
      {
        form: 'cess',
        lemma: 'cēdere（行走、让步）',
        type: 'root',
        lang: 'latin',
        coreImage: '行走·退让',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'suc-(= sub- 随后、底下) + cess(走，succedere 的分词)：跟在后面走到了、接上了 → 达成所求，成功；接替、取胜也用这一“跟上并到位”的意象',
    mnemonic:
      '接力赛最后一棒 suc(接上) + cess(走完)：前一棒把棒交到你手里，你跟上把它走到终点——那一下全场欢呼的，就是 success',
    examples: [
      {
        en: 'The product launch was the team’s first real success in the Asian market.',
        zh: '这次产品发布是该团队在亚洲市场的首次真正成功。',
      },
    ],
    collocations: ['commercial success', 'a qualified success', 'success in the exam'],
    synonyms: ['achievement', 'triumph', 'accomplishment'],
    antonyms: ['failure', 'setback'],
    cognates: ['procession', 'access', 'succession', 'concession'],
    irregularities: [
      'root-teaching-required：success 是 cess 根 B2 高频锚点——suc-(= sub- 随后) + cess(走，cēdere 分词) 讲成“跟上去并走到”，学生由此第一次看到 cess 不只是 procession 的尾巴，还能解释“成功 = 走到位”，后续 succession(接连走) 与 concession(各退一步走) 都能沿“走”的方向迁移。',
    ],
    frequencyRank: 2000,
    difficulty: 1,
  },
  {
    surface: 'access',
    pos: 'n',
    cefr: 'B2',
    gloss: '通道；进入（某处或某信息）的机会',
    decomposition: [
      { form: 'ac', lemma: 'ad', type: 'prefix', lang: 'latin', coreImage: '朝向·接近' },
      {
        form: 'cess',
        lemma: 'cēdere（行走、让步）',
        type: 'root',
        lang: 'latin',
        coreImage: '行走·退让',
        stemVariant: 'participle',
      },
    ],
    morphemeGloss:
      'ac-(= ad- 朝向) + cess(走)：能朝它走过去的地方或机会 → 通道；引申为获准进入、接触（数据、资源）',
    mnemonic:
      'ac(朝) + cess(走)：一扇只为少数人敞开的门，你朝它 cess(走)过去还被放行——那条被放行的路，就是 access',
    examples: [
      {
        en: 'Researchers were granted access to the archive after signing a confidentiality agreement.',
        zh: '研究人员签署保密协议后获准查阅档案。',
      },
    ],
    collocations: ['access to the network', 'gained access to the building', 'access the database'],
    synonyms: ['entry', 'admission', 'entrance'],
    cognates: ['procession', 'success', 'succession', 'concession'],
    irregularities: [
      'root-teaching-required：access 是 cess 根 B2 锚点——ac-(= ad- 朝向) + cess(走) 把抽象的“机会、权限”还原成“一条能朝它走过去的路”，学生由此理解 access to the network 与 wheelchair access 共用同一“通道”意象，再迁移到 concession 与 succession。',
      '台账 origin=claude-fallback：机械池未命中本根行走·退让义，本词由 Claude 依 originForm cēdere 补，词源引文待证据层核验。',
    ],
    frequencyRank: 1500,
    difficulty: 1,
  },
  {
    surface: 'succession',
    pos: 'n',
    cefr: 'C1',
    gloss: '继承，继任；一连串',
    decomposition: [
      { form: 'suc', lemma: 'sub', type: 'prefix', lang: 'latin', coreImage: '在下·随后' },
      {
        form: 'cess',
        lemma: 'cēdere（行走、让步）',
        type: 'root',
        lang: 'latin',
        coreImage: '行走·退让',
        stemVariant: 'participle',
      },
      { form: 'ion', lemma: '-iō', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'suc-(随后) + cess(走) + -ion(行为/结果)：一个人跟着前一个人的位置走过去 → 继承、继任；事物接连不断地走 → 一连串',
    mnemonic:
      'suc(接上) + cess(走) + ion(结果)：王位空出来，下一个人顺着台阶走上去接位——这条一个接一个走上去的路，就是 succession',
    examples: [
      {
        en: 'Under the revised rules, succession to the chairmanship requires board approval.',
        zh: '按修订后的规则，继任主席一职须经董事会批准。',
      },
    ],
    collocations: ['in quick succession', 'the succession of seasons', 'a line of succession'],
    synonyms: ['inheritance', 'sequence', 'line of successors'],
    cognates: ['procession', 'success', 'access', 'concession'],
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中本根行走·退让义，本词由 Claude 依 originForm cēdere 补，词源引文待证据层核验。',
      '与 success 分层：success 是“走到位”的结果，succession 是“一个接一个走”的顺序；教学时用“接位”与“连串”两个场景分开，不把二者当同义词。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'concession',
    pos: 'n',
    cefr: 'C1',
    gloss: '让步；特许权',
    decomposition: [
      { form: 'con', lemma: 'con-', type: 'prefix', lang: 'latin', coreImage: '共同·彼此' },
      {
        form: 'cess',
        lemma: 'cēdere（行走、让步）',
        type: 'root',
        lang: 'latin',
        coreImage: '行走·退让',
        stemVariant: 'participle',
      },
      { form: 'ion', lemma: '-iō', type: 'suffix', lang: 'latin', coreImage: '行为·结果名词' },
    ],
    morphemeGloss:
      'con-(彼此) + cess(退让着走) + -ion(行为/结果)：双方各向后退一步走开 → 让步；为换取合作而让出的权利 → 特许权',
    mnemonic:
      'con(彼此) + cess(退一步走) + ion(结果)：谈判桌上谁都不肯走，直到 con 一起 cess 退一步——那一步退出来的空间，叫 concession',
    examples: [
      {
        en: 'The union accepted a shorter lunch break as part of the final concession.',
        zh: '工会接受了缩短午休时间，作为最终让步的一部分。',
      },
    ],
    collocations: ['make a concession', 'a concession on price', 'a royal concession'],
    synonyms: ['compromise', 'allowance', 'grant'],
    cognates: ['procession', 'success', 'access', 'succession'],
    irregularities: [
      '台账 origin=claude-fallback：机械池未命中本根行走·退让义，本词由 Claude 依 originForm cēdere 补，词源引文待证据层核验。',
      '一词两向：concession 既可指谈判中的“让步”，也可指政府或业主授予的“特许权”（如 concession stand 报刊亭摊位）；两者都来自 con- + cess「彼此退让着走」——退一步让出的空间即可被授予。',
    ],
    frequencyRank: 17000,
    difficulty: 2,
  },
];

const CESS_CLOZE: DraftCloze[] = [
  {
    wordId: 'procession',
    sentence:
      'The ______ moved at a walking pace so that elderly spectators could keep up.',
  },
  {
    wordId: 'success',
    sentence: 'The conference was judged a ______ by every measure the organisers had set.',
  },
  {
    wordId: 'access',
    sentence:
      'Without a valid pass, staff have no ______ to the laboratory after eight in the evening.',
  },
  {
    wordId: 'succession',
    sentence:
      'The three hurricanes struck in quick ______, leaving coastal towns with no time to rebuild.',
  },
  {
    wordId: 'concession',
    sentence:
      'As a ______ to the neighbourhood, the developer reduced the tower’s height by four floors.',
  },
];

const CESS_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'procession',
    translation: '队伍以步行速度行进，以便年长的观众能够跟上。',
    explanation:
      '空位是句子主语，后接 moved at a walking pace，且 so that 从句说明这是一支需要被人跟上的群体行列；elderly spectators 提示公共场合的缓慢行进。pro-(向前) + cess(走) + -ion(结果) 正是“一群人向前走成的队列”，故选 procession；success 与 access 是抽象名词，不能与“以步行速度行进”构成自然搭配。',
  },
  {
    wordId: 'success',
    translation: '按主办方设定的每一项标准衡量，这次会议都被认为是一次成功。',
    explanation:
      '空位位于 was judged a 与 by every measure 之间，需要单数名词作主语补语；judged 与 every measure 说明评价对象是活动的成效。suc-(随后) + cess(走到位) 讲成“跟上并走到终点”，故 success 是“成功、胜利”；procession 与 succession 指行列与顺序，无法被“每一项标准”判定。',
  },
  {
    wordId: 'access',
    translation: '晚上八点后，没有有效通行证的员工无法进入实验室。',
    explanation:
      '空位由 have no 限定，后面紧跟 to the laboratory，构成“没有通往某处的……”固定结构；valid pass 与 after eight 表明限制的是进入权限。ac-(= ad- 朝向) + cess(走) 即“能朝实验室走过去的通道”，故选 access；succession 的“继承、连续”与该介词结构不搭配。',
  },
  {
    wordId: 'succession',
    translation: '三场飓风接连袭来，沿海城镇来不及重建。',
    explanation:
      'in quick 后需要名词，strikes 与 leaving no time to rebuild 说明多个事件一个接一个发生；hurricanes 复数主语强化“接连”语义。suc-(随后) + cess(走) + -ion(结果) 即一个跟着一个走，in quick succession 是固定搭配，故选 succession；procession 指可见的队列，不用于描述灾害事件的序列。',
  },
  {
    wordId: 'concession',
    translation: '作为对周边社区的一项让步，开发商把大楼高度减少了四层。',
    explanation:
      'As a ____ to the neighbourhood 需要名词，reduced the tower’s height 表明开发商主动退让了一步；to the neighbourhood 说明让步对象是社区。con-(彼此) + cess(退着走) + -ion(结果) 即双方各退一步的结果，故选 concession；succession 与“减少楼层”没有语义联系。',
  },
];

const CESS_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '向前走成行列',
      gloss: 'pro- + cess + -ion：一群人朝着同一方向走成一列',
      hook: '花车、仪仗、送葬队伍，都是 pro-(向前) + cess(走) 一步接一步',
      words: ['procession'],
    },
    {
      sense: '跟上去走到位',
      gloss: 'suc-(= sub- 随后) + cess：跟在后面走到终点或接上位置',
      hook: '接力赛交棒后跟走到底是 success；一个接一个接位是 succession',
      words: ['success', 'succession'],
    },
    {
      sense: '朝它走过去的路',
      gloss: 'ac-(= ad- 朝向) + cess：能朝目标走过去的通道或机会',
      hook: '一扇为你放行的门，就是 access',
      words: ['access'],
    },
    {
      sense: '彼此退着走',
      gloss: 'con-(彼此) + cess(-us 分词)：各退一步让出空间',
      hook: '谈判桌上各退一步让出的空间，可以是让步，也可以被授予特许权',
      words: ['concession'],
    },
  ],
  memoryHook:
    'cēdere「行走、让步」：cess 是“走”的方向键——向前走成 procession，跟上走到是 success / succession，朝目标走是 access，彼此退着走是 concession。',
  analogies: [
    'success 与 succession 共用 suc-(随后) + cess(走)：success 是“跟上并走到位”的结果，succession 是“一个接一个接着走”的顺序。',
    'procession 与 concession 是 cess 的两头：pro- 让所有人向前走成队列，con- 让双方各退一步；一个往前排，一个往后让。',
  ],
};

// ─────────────────────────── scrib（scrībere 书写） ───────────────────────────

const SCRIB_WORDS: DraftWord[] = [
  {
    surface: 'describe',
    pos: 'v',
    cefr: 'B2',
    gloss: '描写，描述',
    decomposition: [
      { form: 'de', lemma: 'de-', type: 'prefix', lang: 'latin', coreImage: '逐条·下来' },
      {
        form: 'scrib',
        lemma: 'scrībere（书写）',
        type: 'root',
        lang: 'latin',
        coreImage: '书写',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      'de-(逐条、下来) + scrib(写) + -e(动词)：把看到的样子逐笔写下来 → 描写、描述',
    mnemonic:
      'de(逐条) + scrib(写)：证人把现场一笔一笔 scrib(写)下来交给警方——那份逐笔写下的记录，就是 describe',
    examples: [
      {
        en: 'In the appendix the authors describe the fault lines that led to the bridge’s collapse.',
        zh: '在附录中，作者描述了导致桥梁坍塌的那些裂缝。',
      },
    ],
    collocations: ['describe the scene', 'briefly describe the process', 'difficult to describe'],
    synonyms: ['depict', 'portray', 'characterize'],
    cognates: ['manuscript', 'scribe', 'prescribe', 'subscribe', 'scribble'],
    irregularities: [
      'root-teaching-required：describe 是 scrībere 书写根最高频的 B2 入口——de-(逐条下来) + scrib(写) 把“描述”还原成“把看到的一笔笔写下来”，学生由此先立 scrīb = 写，再进 prescribe(事先写好) / subscribe(在下面签名) 就有共同抓手。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
  {
    surface: 'scribe',
    pos: 'n',
    cefr: 'C1',
    gloss: '抄写员；（旧时的）文书',
    decomposition: [
      {
        form: 'scrib',
        lemma: 'scrībere（书写）',
        type: 'root',
        lang: 'latin',
        coreImage: '书写',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-e', type: 'suffix', lang: 'other', coreImage: '名词拼写尾' },
    ],
    morphemeGloss:
      'scrib(写) + -e(名词词尾)：以抄写为业的人 → 抄写员；引申指字迹工整、一丝不苟的人',
    mnemonic:
      'scrib(写) + e：印刷术出现前，整座城的书都要靠一个人一笔一笔 scrib(写)出来——那个人就是 scribe；今天形容谁的字像印刷体，也说他像个 scribe',
    examples: [
      {
        en: 'In the scriptorium, each scribe worked from a dictated text until vespers.',
        zh: '在缮写室里，每位抄写员都照着口授的文本一直抄到晚祷。',
      },
    ],
    collocations: ['a medieval scribe', 'the palace scribe', 'work as a scribe'],
    synonyms: ['copyist', 'amanuensis', 'scrivener'],
    cognates: ['manuscript', 'describe', 'prescribe', 'subscribe', 'scribble'],
    irregularities: [
      '词源形变：英语 scribe 源自拉丁 scriba（抄写者），经古法语进入英语；scrībere 的现在词干 scrib- 完整可见，-e 仅作名词拼写尾，词源引文待证据层核验。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'prescribe',
    pos: 'v',
    cefr: 'B2',
    gloss: '开处方；规定，指定',
    decomposition: [
      { form: 'pre', lemma: 'pre-', type: 'prefix', lang: 'latin', coreImage: '事先·在前' },
      {
        form: 'scrib',
        lemma: 'scrībere（书写）',
        type: 'root',
        lang: 'latin',
        coreImage: '书写',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      'pre-(事先) + scrib(写) + -e(动词)：事先写好让别人照做 → 规定；医生事先写好药与剂量 → 开处方',
    mnemonic:
      'pre(事先) + scrib(写)：你还没开口，对方已经把规矩 pre 写好摆在桌上——医院里那张 pre(事先) 写好的纸，就是 prescription',
    examples: [
      {
        en: 'Doctors now prescribe shorter courses of antibiotics to slow resistance.',
        zh: '医生如今开出更短疗程的抗生素，以减缓耐药性。',
      },
    ],
    collocations: ['prescribe antibiotics', 'prescribe a course of treatment', 'prescribe for the patient'],
    synonyms: ['order', 'direct', 'specify'],
    cognates: ['manuscript', 'describe', 'scribe', 'subscribe', 'scribble'],
    irregularities: [
      'root-teaching-required：prescribe 是 scrīb 根 B2 锚点——pre-(事先) + scrib(写) 把“规定”与“开处方”并成一个动作：事先写好让人照做；学生由此能直接带出名词 prescription，并与 subscribe(在下面签) 的“签名”场景分开。',
    ],
    frequencyRank: 4000,
    difficulty: 1,
  },
  {
    surface: 'subscribe',
    pos: 'v',
    cefr: 'B2',
    gloss: '订阅；签署，认购',
    decomposition: [
      { form: 'sub', lemma: 'sub-', type: 'prefix', lang: 'latin', coreImage: '在下·向下' },
      {
        form: 'scrib',
        lemma: 'scrībere（书写）',
        type: 'root',
        lang: 'latin',
        coreImage: '书写',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      'sub-(在下面) + scrib(写) + -e(动词)：在文件末尾签下自己的名字 → 签署；在表格下方登记自己 → 订阅、认购',
    mnemonic:
      'sub(在下面) + scrib(写)：签完合同，把自己的名字 sub 写在最底下那一行——今天订阅一份刊物，就是把名字“写在下面”交出去',
    examples: [
      {
        en: 'The magazine lost readers who refused to subscribe at the new price.',
        zh: '这家杂志流失了不愿按新价格订阅的读者。',
      },
    ],
    collocations: ['subscribe to a newsletter', 'subscribe to a channel', 'subscribe for shares'],
    synonyms: ['sign up', 'enrol', 'take out a subscription'],
    cognates: ['manuscript', 'describe', 'scribe', 'prescribe', 'scribble'],
    irregularities: [
      'root-teaching-required：subscribe 是 scrīb 根 B2 锚点——sub-(在下面) + scrib(写) 本义“在文件下方签名”，现代“订阅”是把自己的名字写在名单下面；学生由此把名词 subscription 与动词 subscribe 一次配对，并与 prescribe(事先写好) 的方向对照。',
      '现代义转向：subscribe 在数字语境多指“订阅频道 / 邮件列表”，签名本义只在 subscribe a document 等正式表达中保留；教学仍以“把名字写在下面”为主线。',
    ],
    frequencyRank: 3500,
    difficulty: 1,
  },
  {
    surface: 'scribble',
    pos: 'v',
    cefr: 'B2',
    gloss: '潦草地写，乱涂',
    decomposition: [
      {
        form: 'scrib',
        lemma: 'scrībere（书写）',
        type: 'root',
        lang: 'latin',
        coreImage: '书写',
        stemVariant: 'present',
      },
      { form: 'ble', lemma: '-ble（反复）', type: 'suffix', lang: 'other', coreImage: '反复·随意的动作' },
    ],
    morphemeGloss:
      'scrib(写) + -ble(反复随意)：反反复复、不假思索地写 → 潦草地写，乱涂；随手画下的涂鸦',
    mnemonic:
      'scrib(写) + ble(随手反复)：开会走神时笔尖在本子上 scrib-ble 个不停，回神一看全是圈圈和箭头——那就是 scribble',
    examples: [
      {
        en: 'Whenever an idea strikes, she will scribble it on the back of a receipt before it escapes.',
        zh: '每当灵感袭来，她都会赶在它溜走前把它潦草地记在收据背面。',
      },
    ],
    collocations: ['scribble a note', 'scribble on the margin', 'untidy scribble'],
    synonyms: ['scrawl', 'jot down', 'dash off'],
    cognates: ['manuscript', 'describe', 'scribe', 'prescribe', 'subscribe'],
    irregularities: [
      'root-teaching-required：scribble 是 scrīb 根 B2 锚点——scrib(写) + -ble(反复随意) 把“潦草”讲成“写得太快、动作重复失控”，学生由此看出 scribble 与 describe(逐笔写清) 正是 scrib 一根的两端：一个求清楚，一个图省事。',
      '构词旁支：-ble 是中世纪拉丁语 scribillāre 反复式构词的痕迹（经古法语进入英语），不是 scrībere 的规则动词词尾；教学以“反复随意地写”为记忆抓手，词源引文待证据层核验。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
];

const SCRIB_CLOZE: DraftCloze[] = [
  {
    wordId: 'describe',
    sentence: 'Witnesses were asked to ______ the vehicle without using any colour terms.',
  },
  {
    wordId: 'scribe',
    sentence:
      'Before printing, every book in the abbey library had been copied by hand by a single ______.',
  },
  {
    wordId: 'prescribe',
    sentence: 'The new guidance tells doctors when to ______ antibiotics and when to wait.',
  },
  {
    wordId: 'subscribe',
    sentence: 'Readers who ______ before Friday will keep the old rate for another year.',
  },
  {
    wordId: 'scribble',
    sentence: 'In the margin he would ______ tiny questions that only he could read.',
  },
];

const SCRIB_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'describe',
    translation: '证人被要求描述那辆车，但不得使用任何颜色词。',
    explanation:
      'were asked to 后需要动词，without using any colour terms 把描述限定为语言表达且排除颜色线索；witnesses 与 the vehicle 构成目击汇报场景。de-(逐条下来) + scrib(写) 即把看到的样子写下来，故选 describe；scribble(潦草地写) 与“不许用颜色词”的限制无关，名词 scribe 无法填入不定式位置。',
  },
  {
    wordId: 'scribe',
    translation: '印刷术出现之前，这座修道院图书馆里的每一本书都由一名抄写员手工抄成。',
    explanation:
      'by a single 后需要表示人的名词，before printing 与 every book ... copied by hand 把场景锁定为印刷术之前的抄书职业。scrib(写) + -e(名词拼写尾) 指“以抄写为业的人”，故选 scribe；describe / prescribe / subscribe 均为动词，不能跟在 single 之后。',
  },
  {
    wordId: 'prescribe',
    translation: '新的指导意见告诉医生何时开抗生素、何时可以等待。',
    explanation:
      'when to 后需要动词，antibiotics 与 when to wait 形成“开药还是等待”的医疗决策对照；guidance 提示这是规范性建议。pre-(事先) + scrib(写) 即事先写好让病人照做的处方，故选 prescribe；subscribe(订阅、签署) 的对象不会是抗生素，名词 scribe 也不能作 to 的谓语。',
  },
  {
    wordId: 'subscribe',
    translation: '周五前订阅的读者，还能再按旧价格续订一年。',
    explanation:
      'Readers who 后需要谓语动词，before Friday 与 keep the old rate 指在截止日前登记续订；主语是读者，动作指向刊物或服务。sub-(在下面) + scrib(写) 本义“在名单下面签名”，故选 subscribe；prescribe 的对象是药或规定，与 old rate 不搭配。',
  },
  {
    wordId: 'scribble',
    translation: '他会在页边潦草地写下只有自己才认得出的小问题。',
    explanation:
      'would 后需要动词，in the margin 与 only he could read 说明字迹潦草、写在不起眼处；tiny questions 指随手记下的疑问。scrib(写) + -ble(反复随意) 即不假思索地乱写，故选 scribble；scribe 是名词，describe 要求写清楚，与“只有自己认得出”矛盾。',
  },
];

const SCRIB_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '把所见写下来',
      gloss: 'de- + scrib：把看到的样子逐笔写成文字',
      hook: '证人把现场一笔笔写下来，就是 describe',
      words: ['describe'],
    },
    {
      sense: '以写为业的人',
      gloss: 'scrib + -e：靠抄写谋生的人',
      hook: '印刷术之前，整座城的书靠一个人一笔笔抄出来',
      words: ['scribe'],
    },
    {
      sense: '事先写好',
      gloss: 'pre- + scrib：写在前面，让别人照做',
      hook: '还没开口，规矩已写在桌上；医生写好的那张纸是 prescription',
      words: ['prescribe'],
    },
    {
      sense: '写在下面',
      gloss: 'sub- + scrib：在文件或名单下方签名',
      hook: '把名字写在最底下一行，今天变成订阅',
      words: ['subscribe'],
    },
    {
      sense: '反复随意地写',
      gloss: 'scrib + -ble：动作重复、图快失控',
      hook: '走神时笔尖停不下来的圈圈和箭头',
      words: ['scribble'],
    },
  ],
  memoryHook:
    'scrībere「书写」：scrib 是一支笔——写清楚是 describe，写成职业是 scribe，事先写好是 prescribe，写在下面是 subscribe，写得失控是 scribble；分词词干 script 还藏在已落盘的 manuscript(手写本) 里。',
  analogies: [
    'describe 与 scribble 是 scrib 一根的两端：de-(逐条) 求清楚，-ble(反复) 图省事；同一支笔，两种写法。',
    'prescribe 与 subscribe 一组对照：pre-(事先) 是别人照做的规定，sub-(在下) 是自己签下的名字；两张纸，一个向下达，一个向上签。',
  ],
};

// ─────────────────────────── spir（spirāre 呼吸） ───────────────────────────

const SPIR_WORDS: DraftWord[] = [
  {
    surface: 'aspire',
    pos: 'v',
    cefr: 'B2',
    gloss: '渴望，立志',
    decomposition: [
      { form: 'a', lemma: 'ad', type: 'prefix', lang: 'latin', coreImage: '朝向·接近' },
      {
        form: 'spir',
        lemma: 'spirāre（呼吸）',
        type: 'root',
        lang: 'latin',
        coreImage: '呼吸',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      'a-(= ad- 朝向) + spir(呼吸) + -e(动词)：朝着目标深深吸气般仰望 → 渴望，立志',
    mnemonic:
      'a(朝着) + spir(呼吸)：看见山顶，你先 a 朝着它深吸一口气再往上爬——那口朝着目标的气，就是 aspire',
    examples: [
      {
        en: 'Many of the trainees aspire to run their own clinics one day.',
        zh: '许多受训者渴望有朝一日开办自己的诊所。',
      },
    ],
    collocations: ['aspire to a career', 'aspire to greatness', 'aspire after independence'],
    synonyms: ['aim', 'long', 'strive'],
    cognates: ['inspire', 'conspire', 'respiration', 'spirit'],
    irregularities: [
      'root-teaching-required：aspire 是 spirāre 呼吸根最高频的 B2 入口——a-(= ad- 朝向) + spir(呼吸) 把“渴望”还原成“朝着目标深吸一口气”，学生由此先立 spir = 呼吸，再进 inspire(把气吹进) / conspire(一起屏息) 就有共同抓手。',
      '前缀形变：a- 是 ad- 与 s 相接时 d 脱落的结果（aspirāre < ad + spirāre），与 attract 的 at-、aggression 的 ag- 同属 ad- 变体家族。',
    ],
    frequencyRank: 8000,
    difficulty: 1,
  },
  {
    surface: 'inspire',
    pos: 'v',
    cefr: 'B2',
    gloss: '鼓舞，激发；使产生（想法、情感）',
    decomposition: [
      { form: 'in', lemma: 'in-', type: 'prefix', lang: 'latin', coreImage: '向内·进入' },
      {
        form: 'spir',
        lemma: 'spirāre（呼吸）',
        type: 'root',
        lang: 'latin',
        coreImage: '呼吸',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      'in-(向内) + spir(呼吸) + -e(动词)：把一口气吹进体内 → 赋予精神与生气 → 鼓舞、激发',
    mnemonic:
      'in(吹进) + spir(气)：教练在你耳边 in 吹进一口气——“你能行”，那口气把你顶上场，就是 inspire',
    examples: [
      {
        en: 'The speech did more than entertain: it can inspire a generation of students to study public health.',
        zh: '那场演讲不止于娱乐：它能鼓舞一代学生去学习公共卫生。',
      },
    ],
    collocations: ['inspire confidence', 'inspire a sense of wonder', 'inspire a wave of protest'],
    synonyms: ['motivate', 'encourage', 'stir'],
    antonyms: ['discourage', 'dishearten'],
    cognates: ['aspire', 'conspire', 'respiration', 'spirit'],
    irregularities: [
      'root-teaching-required：inspire 是 spir 根 B2 锚点——in-(向内) + spir(呼吸) 把“鼓舞”讲成“把一口气吹进别人体内”，学生由此能同时理解 inspire confidence(唤起信心) 与 inspired design(受灵感驱动)，两个义项共用同一口气。',
      '一词两向：inspire 既可施加于人(inspire students)，也可接抽象对象(inspire trust)；教学以“吹进一口气”统摄，不拆成两个无关词。',
    ],
    frequencyRank: 4500,
    difficulty: 1,
  },
  {
    surface: 'conspire',
    pos: 'v',
    cefr: 'C1',
    gloss: '密谋，共谋',
    decomposition: [
      { form: 'con', lemma: 'con-', type: 'prefix', lang: 'latin', coreImage: '共同·一起' },
      {
        form: 'spir',
        lemma: 'spirāre（呼吸）',
        type: 'root',
        lang: 'latin',
        coreImage: '呼吸',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      'con-(共同) + spir(呼吸) + -e(动词)：几个人凑在一起、连呼吸都压到同步才低声商议 → 密谋，共谋',
    mnemonic:
      'con(一起) + spir(呼吸)：几个人把头凑到一处、连呼吸都压到同步才敢开口——那种屏息同谋的姿势，就是 conspire',
    examples: [
      {
        en: 'Company records show the executives did conspire to inflate the reported revenue.',
        zh: '公司记录显示，这些高管确实合谋虚报了营收。',
      },
    ],
    collocations: ['conspire against the state', 'conspire to defraud', 'conspire in silence'],
    synonyms: ['plot', 'scheme', 'collude'],
    cognates: ['aspire', 'inspire', 'respiration', 'spirit'],
    irregularities: [
      '词义收窄注记：conspire 字面“一起呼吸”（con- 共同 + spir 呼吸），古典用法曾指气息相通而促成，近代收窄为贬义“密谋”；教学以“屏息同谋”的姿势锁定记忆。',
    ],
    frequencyRank: 10000,
    difficulty: 2,
  },
  {
    surface: 'respiration',
    pos: 'n',
    cefr: 'B2',
    gloss: '呼吸；呼吸作用',
    decomposition: [
      { form: 're', lemma: 're-', type: 'prefix', lang: 'latin', coreImage: '反复·来回' },
      {
        form: 'spir',
        lemma: 'spirāre（呼吸）',
        type: 'root',
        lang: 'latin',
        coreImage: '呼吸',
        stemVariant: 'present',
      },
      { form: 'ation', lemma: '-ātiō', type: 'suffix', lang: 'latin', coreImage: '行为·过程名词' },
    ],
    morphemeGloss:
      're-(反复) + spir(呼吸) + -ation(行为/过程)：一呼一吸反复进行的过程 → 呼吸；生物学中指细胞获取能量的呼吸作用',
    mnemonic:
      're(来回) + spir(气) + ation(过程)：一口气 re 来回 spir——吸进来再呼出去，这个来回就是 respiration 的全部内容',
    examples: [
      {
        en: 'Artificial respiration kept the swimmer breathing until paramedics arrived.',
        zh: '人工呼吸让这名游泳者维持呼吸，直到急救人员赶到。',
      },
    ],
    collocations: ['artificial respiration', 'cellular respiration', 'rate of respiration'],
    synonyms: ['breathing', 'ventilation'],
    cognates: ['aspire', 'inspire', 'conspire', 'spirit'],
    irregularities: [
      'root-teaching-required：respiration 是 spir 根唯一 B2 名词锚点——re-(来回) + spir(呼吸) + -ation(过程) 把“呼吸”还原成“一呼一吸的来回”，学生由此把 respiration 与日常词 breathe 接上，再迁移到 aspire / inspire 的“气”就有据可依。',
      '术语分层：日常语境 respiration 即“呼吸”；生物课的 cellular respiration(细胞呼吸) 指细胞分解养分释放能量的过程，与“呼吸动作”共享气体交换的同一意象。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'spirit',
    pos: 'n',
    cefr: 'B2',
    gloss: '精神，心灵；灵魂',
    decomposition: [
      {
        form: 'spir',
        lemma: 'spirāre（呼吸）',
        type: 'root',
        lang: 'latin',
        coreImage: '呼吸',
      },
      { form: 'it', lemma: '-itus（气息名词）', type: 'suffix', lang: 'latin', coreImage: '气息·抽象名词' },
    ],
    morphemeGloss:
      'spir(呼吸) + -itus(气息名词)：人体内那口维持生命的气 → 精神，心灵；古人视之为不死之气 → 灵魂',
    mnemonic:
      'spir(气) + it(名词)：古人把活人与死人的差别想成体内有没有那口 spir(气)——有气的躯壳里住着 spirit，气散了人就走了',
    examples: [
      {
        en: 'The team’s fighting spirit carried them through the final ten minutes.',
        zh: '全队的拼搏精神支撑他们打完了最后十分钟。',
      },
    ],
    collocations: ['team spirit', 'in good spirits', 'the human spirit'],
    synonyms: ['soul', 'mind', 'morale'],
    cognates: ['aspire', 'inspire', 'conspire', 'respiration'],
    irregularities: [
      'root-teaching-required：spirit 是 spir 根 B2 抽象锚点——spir(呼吸) + -itus(气息) 把“精神、灵魂”讲成“体内那口气”，学生由此把最抽象的 spirit 挂回最具体的呼吸上，aspire / inspire 的“气”才不是巧合。',
      '多义注记：spirit 还可指“烈酒”(spirits 泛指酒精饮料)与“本质要旨”(the spirit of the law)；本台账取“精神、心灵”为主，三个义项都从“一股气 / 一股劲”引申。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
];

const SPIR_CLOZE: DraftCloze[] = [
  {
    wordId: 'aspire',
    sentence: 'She continued to ______ to a place on the national team despite two injuries.',
  },
  {
    wordId: 'inspire',
    sentence: 'The discovery helped ______ a decade of research into renewable fuels.',
  },
  {
    wordId: 'conspire',
    sentence: 'Prosecutors allege that the executives ______ to inflate the company’s reported revenue.',
  },
  {
    wordId: 'respiration',
    sentence:
      'Doctors monitored the patient’s ______ through the night, adjusting the ventilator when it faltered.',
  },
  {
    wordId: 'spirit',
    sentence: 'After the defeat, the coach praised the squad’s ______ rather than its tactics.',
  },
];

const SPIR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'aspire',
    translation: '尽管两次受伤，她仍渴望入选国家队。',
    explanation:
      'continued to 后需要动词，to a place on the national team 是渴望的目标，despite two injuries 说明志向未改；主语是运动员本人。a-(= ad- 朝向) + spir(呼吸) 讲成“朝着目标深吸一口气”，故选 aspire；inspire 需要别人或事物作施动者，与 continued to 的自发动机不符。',
  },
  {
    wordId: 'inspire',
    translation: '这项发现帮助激发了整整十年的可再生燃料研究。',
    explanation:
      'helped 后需要动词，a decade of research 与 renewable fuels 指由某事物带动起来的研究浪潮；主语是抽象的发现。in-(向内) + spir(呼吸) 即“把一口气吹进”，使研究获得动力，故选 inspire；aspire 表示主体自己立志，不能以发现作主语。',
  },
  {
    wordId: 'conspire',
    translation: '起诉方指控高管们合谋虚报公司营收。',
    explanation:
      'allege that 后需要谓语动词，to inflate the reported revenue 是共同策划的目标，executives 复数主语表明多人协同且带贬义。con-(共同) + spir(呼吸) 讲成“屏息同谋”，故选 conspire；inspire 是单向鼓舞，respiration 是生理过程，均不能接 to inflate 的密谋语义。',
  },
  {
    wordId: 'respiration',
    translation: '医护人员整夜监测患者的呼吸，并在其减弱时调整呼吸机。',
    explanation:
      'monitored the patient’s 后需要名词，through the night 与 adjusting the ventilator 指持续的生理监测；ventilator 直接关联呼吸功能。re-(来回) + spir(呼吸) + -ation(过程) 即一呼一吸的来回过程，故选 respiration；spirit(精神) 无法被呼吸机监测。',
  },
  {
    wordId: 'spirit',
    translation: '失利之后，教练称赞的是全队的斗志，而不是战术。',
    explanation:
      'praised the squad’s 后需要名词，rather than its tactics 把称赞对象限定为精神层面的品质；after the defeat 与 fighting 场景指向逆境中的士气。spir(呼吸) + -itus(气息) 把“斗志”讲成体内那股气，故选 spirit；respiration 是可测量的呼吸过程，不能与 tactics 构成对照。',
  },
];

const SPIR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '朝着目标吸气',
      gloss: 'a-(= ad- 朝向) + spir：朝着所求的方向深吸一口气',
      hook: '看见山顶先深吸一口气再迈步',
      words: ['aspire'],
    },
    {
      sense: '把气吹进体内',
      gloss: 'in-(向内) + spir：把一口气交给别人',
      hook: '教练在耳边吹进的那口气，把人顶上场',
      words: ['inspire'],
    },
    {
      sense: '一起屏息',
      gloss: 'con-(共同) + spir：连呼吸都压到同步',
      hook: '几个人凑头、压低呼吸才敢开口',
      words: ['conspire'],
    },
    {
      sense: '一呼一吸的来回',
      gloss: 're-(来回) + spir + -ation：呼吸这一反复过程',
      hook: '吸进来再呼出去的来回，就是 respiration',
      words: ['respiration'],
    },
    {
      sense: '体内那口气',
      gloss: 'spir + -itus：维持生命的气息，引申为精神与灵魂',
      hook: '古人以有没有那口气区分活人与死人',
      words: ['spirit'],
    },
  ],
  memoryHook:
    'spirāre「呼吸」：spir 是一口气——朝着目标深吸是 aspire，吹进别人体内是 inspire，几个人屏息同谋是 conspire，一呼一吸的过程是 respiration，体内维持生命的那口气是 spirit。',
  analogies: [
    'aspire 与 inspire 是同一口气的两个方向：a-(朝向) 是自己朝着目标吸气，in-(向内) 是把气吹进别人体内；一个立志，一个鼓舞。',
    'spirit 与 respiration 一体两面：respiration 是看得见的一呼一吸，spirit 是古人想象中那口看不见的、撑住生命的气。',
  ],
};

// ─────────────────────── pend-body（pendere 称量·支付） ───────────────────────
// 硬边界：append / pendant / pending / pendulum / suspend 属 wave-1 pend(悬挂) 根，
// 本根 5 词只收称量·支付义；同根词池也只在本根内取，不引用悬挂义词。

const PEND_BODY_WORDS: DraftWord[] = [
  {
    surface: 'spend',
    pos: 'v',
    cefr: 'B2',
    gloss: '花费，用掉（时间、金钱、精力）',
    decomposition: [
      {
        form: 'spend',
        lemma: 'pendere（称量、支付）',
        type: 'root',
        lang: 'other',
        coreImage: '称量·支出',
      },
    ],
    morphemeGloss:
      'spend 与拉丁 pendere 同出原始印欧语 *spend-（奠酒·献出）：把称出来的一份交付出去 → 花费；日耳曼支保留 spend，拉丁支保留 pend-（expend / compensate）',
    mnemonic:
      '把钱想象成一摞称好的砝码：spend 就是把手伸进砝码盒、把称好的那份拿出去交掉——花的每一分，都是一次“称出去”',
    examples: [
      {
        en: 'They would rather spend the savings on repairs than on a new kitchen.',
        zh: '他们宁愿把积蓄花在维修上，也不愿花在新厨房上。',
      },
    ],
    collocations: ['spend time on the report', 'spend the evening reading', 'spend money wisely'],
    synonyms: ['expend', 'use up', 'lay out'],
    antonyms: ['save'],
    cognates: ['expense', 'expend', 'compensate', 'dispense'],
    irregularities: [
      'root-teaching-required：spend 是 pend-body 称量·支付根的 B2 入口——把“花费”讲成“把称好的一份交付出去”，学生由此把 spend 与 expend / compensate 放进同一条“付出”轴，并与 wave-1 pend(pendēre 悬挂) 的 append / suspend / pendant 划清界限：spend 属称量·支付义，不属悬挂义。',
      '同源桥接：spend 走日耳曼支（古诺斯语 spenja）回溯到原始印欧语 *spend-（奠酒·献祭 → 付出），拉丁 pendere 是同一源头的拉丁支；本词 lang 标 other、lemma 回指 pendere，词源引文待证据层核验。',
    ],
    frequencyRank: 1200,
    difficulty: 1,
  },
  {
    surface: 'expense',
    pos: 'n',
    cefr: 'B2',
    gloss: '花费，开销；费用',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·出去' },
      {
        form: 'pens',
        lemma: 'pendere（称量、支付）',
        type: 'root',
        lang: 'latin',
        coreImage: '称量·支出',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-e', type: 'suffix', lang: 'other', coreImage: '名词拼写尾' },
    ],
    morphemeGloss:
      'ex-(出去) + pens(称出·付出，pendere 分词词干) + -e(名词尾)：付出去的那一份 → 花费，开销；账单上逐项列的就是 expense',
    mnemonic:
      'ex(出) + pens(称出去) + e：月底翻账单，每一行都是 ex 出去的 pens(称好的一份)——把它们加起来，就是你这个月的 expense',
    examples: [
      {
        en: 'The charity covers every travel expense for volunteers working in remote clinics.',
        zh: '这家慈善机构为在偏远诊所服务的志愿者报销全部差旅费。',
      },
    ],
    collocations: ['at the company’s expense', 'travel expense claim', 'an unnecessary expense'],
    synonyms: ['cost', 'expenditure', 'outlay'],
    cognates: ['spend', 'expend', 'compensate', 'dispense'],
    irregularities: [
      'root-teaching-required：expense 是 pend-body 根 B2 名词锚点——ex-(出去) + pens(称出·付出，pendere 分词词干) 把“开销”还原成“一笔称好后付出去的钱”，学生由此把日常词 expense 挂到 pendere 上，再进 expend(动词) / compensate(把两边称平) 就有共同抓手；必须与 wave-1 pend 悬挂义(append / pending) 划界。',
      '台账 origin=claude-fallback：共享机械池全部为悬挂义行，称量·支付义词机械层不可达，本词由 Claude 依 originForm pendere 补，词源引文待证据层核验。',
    ],
    frequencyRank: 3000,
    difficulty: 1,
  },
  {
    surface: 'expend',
    pos: 'v',
    cefr: 'C1',
    gloss: '花费，消耗；用尽',
    decomposition: [
      { form: 'ex', lemma: 'ex-', type: 'prefix', lang: 'latin', coreImage: '向外·出去' },
      {
        form: 'pend',
        lemma: 'pendere（称量、支付）',
        type: 'root',
        lang: 'latin',
        coreImage: '称量·支出',
        stemVariant: 'present',
      },
      { form: 'e', lemma: '-ēre', type: 'suffix', lang: 'latin', coreImage: '动词词尾' },
    ],
    morphemeGloss:
      'ex-(出去) + pend(称出、付出) + -e(动词)：把称好的资源交付出去 → 花费、消耗；消耗到没有 → 用尽',
    mnemonic:
      'ex(出) + pend(称出去)：像从天平上一次次取下砝码交出去——资源被 pend 一笔笔称走，最后一只砝码也不剩，就是 expend',
    examples: [
      {
        en: 'The team had to expend its last reserves of fuel before the storm closed in.',
        zh: '团队不得不在风暴合围前耗尽最后的燃料储备。',
      },
    ],
    collocations: ['expend resources', 'expend ammunition', 'expend effort on planning'],
    synonyms: ['spend', 'consume', 'use up'],
    antonyms: ['conserve', 'accumulate'],
    cognates: ['spend', 'expense', 'compensate', 'dispense'],
    irregularities: [
      '台账 origin=claude-fallback：共享机械池全部为悬挂义行，称量·支付义词机械层不可达，本词由 Claude 依 originForm pendere 补，词源引文待证据层核验。',
      '与 spend 的语体分层：expend 与 expense 是正式、技术语体，spend 是日常语体；词源上 expend 是拉丁直系(ex- + pendere)，spend 走日耳曼支，二者是同源兄弟而非同一个词。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'compensate',
    pos: 'v',
    cefr: 'C1',
    gloss: '补偿，赔偿；抵消',
    decomposition: [
      { form: 'com', lemma: 'com-', type: 'prefix', lang: 'latin', coreImage: '完全·共同' },
      {
        form: 'pens',
        lemma: 'pendere（称量、支付）',
        type: 'root',
        lang: 'latin',
        coreImage: '称量·支出',
        stemVariant: 'participle',
      },
      { form: 'ate', lemma: '-āre', type: 'suffix', lang: 'latin', coreImage: '动词化' },
    ],
    morphemeGloss:
      'com-(完全) + pens(称量、称平) + -ate(动词)：把两边的分量称平、补齐差额 → 补偿、赔偿；用一方的量抵掉另一方 → 抵消',
    mnemonic:
      'com(两边称平) + pens(称) + ate(做)：天平一边重一边轻，你往轻的那边加砝码直到 com 平——补上的每一块砝码，都是 compensate',
    examples: [
      {
        en: 'The airline will compensate passengers with vouchers after the eleven-hour delay.',
        zh: '航班延误十一小时后，航空公司将以代金券补偿乘客。',
      },
    ],
    collocations: ['compensate for the loss', 'compensate employees', 'nothing can compensate for'],
    synonyms: ['reimburse', 'offset', 'make up for'],
    cognates: ['spend', 'expense', 'expend', 'dispense'],
    irregularities: [
      '台账 origin=claude-fallback：共享机械池全部为悬挂义行，称量·支付义词机械层不可达，本词由 Claude 依 originForm pendere 补，词源引文待证据层核验。',
      '构词注记：compensate 源自拉丁 compensāre「把一物与另一物对称」(com- + pensāre)，-ate 为动词化后缀；-pens- 与 expense 的 pens 同为 pendere 的分词词干，不是悬挂义的 pend-。',
    ],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'dispense',
    pos: 'v',
    cefr: 'C1',
    gloss: '分配，配发；免除',
    decomposition: [
      { form: 'dis', lemma: 'dis-', type: 'prefix', lang: 'latin', coreImage: '分开·逐份' },
      {
        form: 'pens',
        lemma: 'pendere（称量、支付）',
        type: 'root',
        lang: 'latin',
        coreImage: '称量·支出',
        stemVariant: 'participle',
      },
      { form: 'e', lemma: '-e', type: 'suffix', lang: 'other', coreImage: '动词拼写尾' },
    ],
    morphemeGloss:
      'dis-(分开、逐份) + pens(称量、称出) + -e(动词)：按分量把东西一份份称开分出去 → 分配，配发；把规定要称量交付的义务摘掉 → 免除',
    mnemonic:
      'dis(一份份) + pens(称)：药剂师把药 dis 一份份 pens(称好)放进纸袋——每个纸袋的分量都一样，就是 dispense',
    examples: [
      {
        en: 'Only trained staff may dispense medication to patients at this clinic.',
        zh: '在这家诊所，只有受过培训的人员才能向患者配发药物。',
      },
    ],
    collocations: ['dispense justice', 'dispense with formalities', 'dispense medication'],
    synonyms: ['distribute', 'administer', 'issue'],
    cognates: ['spend', 'expense', 'expend', 'compensate'],
    irregularities: [
      '台账 origin=claude-fallback：共享机械池全部为悬挂义行，称量·支付义词机械层不可达，本词由 Claude 依 originForm pendere 补，词源引文待证据层核验。',
      '双义分叉：dispense 本义“按分量分配”(dispense medication 配药、dispense justice 主持正义)，dispense with sth 则是“免去、省掉”——把原本要称量交付的那一份直接去掉；两个义项都走“称出一份”的主线。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
];

const PEND_BODY_CLOZE: DraftCloze[] = [
  {
    wordId: 'spend',
    sentence: 'The committee decided to ______ the remaining budget on accessibility upgrades.',
  },
  {
    wordId: 'expense',
    sentence: 'The hotel charges no extra ______ for children under twelve.',
  },
  {
    wordId: 'expend',
    sentence: 'The expedition had to ______ its last fuel reserves before turning back.',
  },
  {
    wordId: 'compensate',
    sentence: 'Nothing can fully ______ for the loss of a family archive.',
  },
  {
    wordId: 'dispense',
    sentence: 'Under the new protocol, only a registered pharmacist may ______ controlled drugs.',
  },
];

const PEND_BODY_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'spend',
    translation: '委员会决定把剩余预算花在无障碍设施改造上。',
    explanation:
      'decided to 后需要动词，the remaining budget 是花费对象，on accessibility upgrades 指明用途；committee 语境为资源分配。把“花费”讲成“把称好的一份交付出去”，与 expend / expense 同属 pendere 支出义，故选 spend；它不取 wave-1 pend 的悬挂义，与 append / suspend 无关。',
  },
  {
    wordId: 'expense',
    translation: '这家酒店对十二岁以下儿童不收额外费用。',
    explanation:
      'no extra 后需要名词，for children under twelve 说明费用的适用对象；charges 提示这是酒店账单上的项目。ex-(出去) + pens(称出·付出) + -e(名词尾) 即付出去的那一笔，故选 expense；spend 是动词，不能跟在 extra 之后。',
  },
  {
    wordId: 'expend',
    translation: '远征队不得不在返航前耗尽最后的燃料储备。',
    explanation:
      'had to 后需要动词，its last fuel reserves 是被消耗的对象，before turning back 表明资源见底；远征语境强调储备有限。ex-(出去) + pend(称出、付出) 即把资源一笔笔交付出去直到用尽，故选 expend；expense 是名词，不能作 had to 的谓语。',
  },
  {
    wordId: 'compensate',
    translation: '没有什么能够完全弥补家族档案的损失。',
    explanation:
      'can fully 后需要动词，for the loss of a family archive 是固定介词搭配，Nothing 作主语强调无法等价弥补。com-(完全) + pens(称平) + -ate(动词) 讲成“把两边称平、补齐差额”，故选 compensate；dispense(分配) 不与 for 连用表示弥补。',
  },
  {
    wordId: 'dispense',
    translation: '按新规，只有注册药剂师才能配发受管制药品。',
    explanation:
      'may 后需要动词，a registered pharmacist 与 controlled drugs 锁定药房配药场景；Under the new protocol 表明这是一条权限规定。dis-(分开、逐份) + pens(称出) + -e(动词) 即按分量一份份发出去，故选 dispense；compensate 表示补偿，与配药权限无关。',
  },
];

const PEND_BODY_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '称好一份交出去',
      gloss: '把称量出来的一份资源或金钱交付出去',
      hook: '把称好的砝码拿出去交掉：日常是 spend，正式是 expend',
      words: ['spend', 'expend'],
    },
    {
      sense: '记在账上的付出',
      gloss: 'ex- + pens + -e：一笔付出去的钱被记录下来',
      hook: '月底账单上逐行列出的那一栏，就是 expense',
      words: ['expense'],
    },
    {
      sense: '把两边称平',
      gloss: 'com- + pens + -ate：补齐差额，使两边分量相当',
      hook: '天平轻的一边补上砝码，直到 com 平',
      words: ['compensate'],
    },
    {
      sense: '按分量分发',
      gloss: 'dis- + pens + -e：一份份称开，分给不同的人',
      hook: '药剂师把药一份份称开装袋，就是 dispense',
      words: ['dispense'],
    },
  ],
  memoryHook:
    'pendere「称量、支付」：pend / pens 是天平——把称好的一份交出去是 spend / expend，记在账上是 expense，两边称平是 compensate，按分量分开是 dispense；wave-1 的 pend(pendēre 悬挂) 是另一根：append / pendant / pending / pendulum / suspend 全属悬挂义，一根都不进本根。',
  analogies: [
    'spend 与 expend 是日常、正式的双胞胎：同为“称出去”，spend 走日耳曼支、用在生活里，expend 走拉丁直系、用在报告与军事里。',
    'expense 与 compensate 都在“称”：expense 是称出去的单向付出，compensate 是两边对称、补齐差额的双向动作。',
  ],
};

// ─────────────────────────── card（kardia 心脏） ───────────────────────────

const CARD_WORDS: DraftWord[] = [
  {
    surface: 'cardiac',
    pos: 'adj',
    cefr: 'C1',
    gloss: '心脏的；与心脏病有关的',
    decomposition: [
      { form: 'cardi', lemma: 'kardia（心脏）', type: 'root', lang: 'greek', coreImage: '心脏' },
      { form: 'ac', lemma: '-ακός', type: 'suffix', lang: 'greek', coreImage: '与…有关的' },
    ],
    morphemeGloss:
      'cardi-(心脏，kardia) + -ac(与…有关的)：属于心脏的 → 心脏的；出现在 cardiac arrest 这类医学短语里',
    mnemonic:
      'cardi(心) + ac(有关)：急诊室里那句 cardiac arrest——cardi(心) 突然 ac(不干了)，监护仪拉成直线；心的事，都从 cardi 开头',
    examples: [
      {
        en: 'Cardiac output falls sharply when the heart muscle is starved of oxygen.',
        zh: '心肌缺氧时，心输出量会急剧下降。',
      },
    ],
    collocations: ['cardiac arrest', 'cardiac surgery', 'cardiac patients'],
    synonyms: ['of the heart', 'heart-related'],
    cognates: ['cardiology', 'electrocardiogram', 'pericardium', 'tachycardia'],
    irregularities: [
      '台账 origin=claude-fallback：机械池 0/5 无候选行命中，本词由 Claude 依 originForm kardia（心脏）补，词源引文待证据层核验。',
      '同形异义警示：英语 card（卡片）与 kardia 的 cardi- 无关——cardiac 的“心”来自希腊 καρδία，不来自纸牌；教学时须点破。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'cardiology',
    pos: 'n',
    cefr: 'C1',
    gloss: '心脏病学；心内科',
    decomposition: [
      { form: 'cardi', lemma: 'kardia（心脏）', type: 'root', lang: 'greek', coreImage: '心脏' },
      { form: 'o', lemma: '-ο（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'logy', lemma: '-λογία', type: 'suffix', lang: 'greek', coreImage: '学科·论述' },
    ],
    morphemeGloss:
      'cardi-(心脏) + -o-(连接) + -logy(学科)：研究心脏的学科 → 心脏病学；医院里的对应科室即心内科',
    mnemonic:
      'cardi(心) + o + logy(学科)：凡是 -logy 都是一门“把…研究透”的学问——把 cardi(心) 研究透的那门课，就是 cardiology',
    examples: [
      {
        en: 'She completed her fellowship in cardiology before taking over the ward.',
        zh: '她在接管病房前完成了心脏病学的专科进修。',
      },
    ],
    collocations: ['department of cardiology', 'advances in cardiology', 'a career in cardiology'],
    synonyms: ['heart medicine', 'the study of the heart'],
    cognates: ['cardiac', 'electrocardiogram', 'pericardium', 'tachycardia'],
    irregularities: [
      '台账 origin=claude-fallback：机械池 0/5 无候选行命中，本词由 Claude 依 originForm kardia（心脏）补，词源引文待证据层核验。',
      '学科后缀模板：-o-logy 是“心脏 + 学科”的标准接法，与 biology / psychology 共用 -logy；教学时把 cardi- 当可替换词头，学生即可自行读出 cardiology 的结构。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
  {
    surface: 'electrocardiogram',
    pos: 'n',
    cefr: 'C1',
    gloss: '心电图',
    decomposition: [
      { form: 'electro', lemma: 'ἤλεκτρον（琥珀·电）', type: 'prefix', lang: 'greek', coreImage: '电' },
      { form: 'cardi', lemma: 'kardia（心脏）', type: 'root', lang: 'greek', coreImage: '心脏' },
      { form: 'o', lemma: '-ο（连接元音）', type: 'suffix', lang: 'greek', coreImage: '连接元音' },
      { form: 'gram', lemma: '-γραμμα', type: 'suffix', lang: 'greek', coreImage: '记录·图形' },
    ],
    morphemeGloss:
      'electro-(电) + cardi-(心脏) + -o- + -gram(记录)：用电流记录下来的心脏活动图形 → 心电图',
    mnemonic:
      'electro(电) + cardi(心) + gram(图)：几根导线把你的心跳 electro(变成电信号)，机器再把它 cardi gram(画成一条线)——那张纸就是 electrocardiogram，缩写 ECG',
    examples: [
      {
        en: 'An abnormal electrocardiogram prompted further testing that morning.',
        zh: '那天早上，一份异常心电图促使医生做进一步检查。',
      },
    ],
    collocations: ['a resting electrocardiogram', 'interpret an electrocardiogram', 'electrocardiogram findings'],
    synonyms: ['ECG', 'EKG', 'heart tracing'],
    cognates: ['cardiac', 'cardiology', 'pericardium', 'tachycardia'],
    irregularities: [
      '台账 origin=claude-fallback：机械池 0/5 无候选行命中，本词由 Claude 依 originForm kardia（心脏）补，词源引文待证据层核验。',
      '缩写对应：electrocardiogram 常缩写为 ECG（英式）或 EKG（美式，因 G 与 C 易混）；-gram 与 telegram / spectrogram 的 -gram 同为“记录下来的图形”。',
    ],
    frequencyRank: 30000,
    difficulty: 3,
  },
  {
    surface: 'pericardium',
    pos: 'n',
    cefr: 'C1',
    gloss: '心包（包裹心脏外层的纤维浆膜囊）',
    decomposition: [
      { form: 'peri', lemma: 'περί（在…周围）', type: 'prefix', lang: 'greek', coreImage: '在…周围' },
      { form: 'cardi', lemma: 'kardia（心脏）', type: 'root', lang: 'greek', coreImage: '心脏' },
      { form: 'um', lemma: '-ιον', type: 'suffix', lang: 'greek', coreImage: '…的所在·名词' },
    ],
    morphemeGloss:
      'peri-(在…周围) + cardi-(心脏) + -um(所在)：套在心脏四周的那层囊 → 心包，它替心脏隔开与胸腔的直接摩擦',
    mnemonic:
      'peri(围一圈) + cardi(心)：把心脏想成一枚怕磕的鸡蛋，peri 是四周裹着的那层软垫囊袋——发炎时囊里积水，胸口就像被攥住一样疼',
    examples: [
      {
        en: 'The scan showed fluid building up in the pericardium and compressing the right ventricle.',
        zh: '扫描显示液体在心包内积聚，压迫右心室。',
      },
    ],
    collocations: ['fluid in the pericardium', 'inflammation of the pericardium', 'the pericardium surrounding the heart'],
    synonyms: ['the heart sac', 'pericardial membrane'],
    cognates: ['cardiac', 'cardiology', 'electrocardiogram', 'tachycardia'],
    irregularities: [
      '台账 origin=claude-fallback：机械池 0/5 无候选行命中，本词由 Claude 依 originForm kardia（心脏）补，词源引文待证据层核验。',
      '前缀对照：peri- 来自希腊 περί（在周围），与 periphery（周边）、perimeter（周长）同头同义——peri 永远是“绕一圈”，本词即绕心脏一圈的那层囊。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
  {
    surface: 'tachycardia',
    pos: 'n',
    cefr: 'C1',
    gloss: '心动过速（静息心率过快的心律状态）',
    decomposition: [
      { form: 'tachy', lemma: 'ταχύς（快速）', type: 'prefix', lang: 'greek', coreImage: '快速' },
      { form: 'cardi', lemma: 'kardia（心脏）', type: 'root', lang: 'greek', coreImage: '心脏' },
      { form: 'a', lemma: '-ια（状态名词尾）', type: 'suffix', lang: 'greek', coreImage: '…的状态·名词' },
    ],
    morphemeGloss:
      'tachy-(快速) + cardi-(心脏) + -a(状态名词)：心跳过快的状态 → 心动过速，静息心率持续超过每分钟100次即属此类',
    mnemonic:
      'tachy(快) + cardi(心)：像给心脏按了 1.5 倍速播放——静坐不动，心却像刚跑完步一样砰砰撞肋骨，这个被快进的节拍就是 tachycardia',
    examples: [
      {
        en: 'After the caffeine tablet, the monitor logged an episode of tachycardia overnight.',
        zh: '服用咖啡因片后，监护仪在夜间记录到一次心动过速发作。',
      },
    ],
    collocations: ['sinus tachycardia', 'an episode of tachycardia', 'tachycardia triggered by fever'],
    synonyms: ['rapid heartbeat', 'fast heart rate'],
    antonyms: ['bradycardia'],
    cognates: ['cardiac', 'cardiology', 'electrocardiogram', 'pericardium'],
    irregularities: [
      '台账 origin=claude-fallback：机械池 0/5 无候选行命中，本词由 Claude 依 originForm kardia（心脏）补，词源引文待证据层核验。',
      '词头注记：tachy- 来自希腊 ταχύς（快速），与 tachometer（转速计）同头同义；反义前缀 brady-(缓慢) 构成 bradycardia（心动过缓），两词成对记。',
    ],
    frequencyRank: 25000,
    difficulty: 3,
  },
];

const CARD_CLOZE: DraftCloze[] = [
  {
    wordId: 'cardiac',
    sentence:
      'The paramedics recognised the rhythm on the monitor as a ______ arrest and started compressions.',
  },
  {
    wordId: 'cardiology',
    sentence:
      'After a decade in research, she moved into ______ and now runs the hospital’s heart clinic.',
  },
  {
    wordId: 'electrocardiogram',
    sentence:
      'A ten-second ______ is enough to reveal the arrhythmia that had gone unnoticed for years.',
  },
  {
    wordId: 'pericardium',
    sentence:
      'Fluid had collected around the heart, so the scan showed an inflamed ______ pressing on the ventricles.',
  },
  {
    wordId: 'tachycardia',
    sentence:
      'Even at rest her pulse raced above 130, and the nurse recorded ______ as the cause of her dizziness.',
  },
];

const CARD_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'cardiac',
    translation: '急救人员辨认出监护仪上的心律属于心脏骤停，随即开始胸外按压。',
    explanation:
      'as a ____ arrest 中空位修饰 arrest，需要形容词；paramedics、monitor 与 compressions 构成急救现场，rhythm 指心律。cardi-(心脏，kardia) + -ac(与…有关的) 构成 cardiac，cardiac arrest 是固定说法，故选 cardiac；cardiology 是学科名词，不能修饰 arrest。',
  },
  {
    wordId: 'cardiology',
    translation: '做了十年研究之后，她转入心脏病学领域，如今主管医院的心脏门诊。',
    explanation:
      'moved into 后需要名词，与 research 并列且后接 runs the hospital’s heart clinic，指向一门临床专科；a decade in research 说明她从研究转向临床。cardi-(心脏) + -o- + -logy(学科) 构成 cardiology，故选 cardiology；cardiac 是形容词，无法跟在 into 之后。',
  },
  {
    wordId: 'electrocardiogram',
    translation: '十秒钟的心电图就足以揭示多年来未被察觉的心律失常。',
    explanation:
      'A ten-second 后需要单数名词，is enough to reveal 说明它是一项检查记录；arrhythmia 与 had gone unnoticed 指心脏电活动异常。electro-(电) + cardi-(心脏) + -gram(记录) 正是心电图，故选 electrocardiogram；pericardium 是包裹心脏的囊状结构，tachycardia 是心律状态，二者都不是可在十秒内完成的检查记录。',
  },
  {
    wordId: 'pericardium',
    translation: '液体积聚在心脏周围，扫描显示一层发炎的心包正压迫着心室。',
    explanation:
      'showed 后的空位是宾语中心词，前面 an inflamed 需要单数名词，后面 pressing on the ventricles 说明它是包在心脏外、发炎后会压迫心室的结构；Fluid had collected around the heart 给出“围绕心脏”的方位线索。peri-(在周围) + cardi-(心脏) + -um(所在) 正是“套在心脏四周的那层囊”，故选 pericardium；cardiac 是形容词、cardiology 是学科，都不能被 an inflamed 修饰，tachycardia 是心律状态而非解剖结构，不会压迫心室。',
  },
  {
    wordId: 'tachycardia',
    translation: '即使静息时她的脉搏也超过每分钟130次，护士记录下心动过速是她头晕的原因。',
    explanation:
      'recorded ____ as the cause 中空位是 recorded 的宾语，需要表示病症或状态的单数名词；Even at rest her pulse raced above 130 给出“静息心率过快”的核心线索，dizziness 是其症状。tachy-(快速) + cardi-(心脏) + -a(状态名词) 即“心跳过快的状态”，故选 tachycardia；electrocardiogram 是检查记录而非病因，pericardium 是包裹心脏的囊状结构，cardiology 是学科，三者都无法与“静息脉搏超过130”构成同义诊断。',
  },
];

const CARD_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '心脏的属性与学科',
      gloss: 'cardi- + -ac 是属性标签，cardi- + -logy 是研究心脏的学科',
      hook: 'cardi(心) 加 -ac 变成“心脏的”，加 -logy 变成“心脏病学”',
      words: ['cardiac', 'cardiology'],
    },
    {
      sense: '心脏的电记录',
      gloss: 'electro- + cardi- + -gram：用电流记录的心脏图形',
      hook: '几根导线把心跳画成一条线，那张纸就是 electrocardiogram',
      words: ['electrocardiogram'],
    },
    {
      sense: '心脏的外层包裹',
      gloss: 'peri-(在周围) + cardi- + -um：包在心脏外面的纤维浆膜囊',
      hook: '裹在心脏四周、留一层浆液防摩擦的那层囊，就是 pericardium',
      words: ['pericardium'],
    },
    {
      sense: '心跳过快的状态',
      gloss: 'tachy-(快速) + cardi- + -a：静息心率持续过快的心律状态',
      hook: '静坐时心还像刚跑完步一样快，这个被快进的节拍就是 tachycardia',
      words: ['tachycardia'],
    },
  ],
  memoryHook:
    'kardia「心脏」：cardi- 是心——属性是 cardiac，学科是 cardiology，电记录是 electrocardiogram，外层囊是 pericardium，心跳过快是 tachycardia；英语 card（卡片）与它无关。',
  analogies: [
    'pericardium 与 cardiac 是心的“外层”与“属性”：peri-(在周围) 标出包住心脏的那层囊，-ac(与…有关的) 只贴一个“心脏的”标签；一个给出包裹心脏的结构，一个只标属性。',
    'cardiology 与 tachycardia 共用 cardi-：-logy(学科) 把“心”变成一门要研究透的学问，tachy-(快速) 把“心”变成一种跳得太快的状态；一个学心，一个看心跳快不快。',
  ],
};

// ─────────────────────────── 组装配（按台账序） ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'cess',
    words: CESS_WORDS,
    cloze: CESS_CLOZE,
    clozeNotes: CESS_CLOZE_NOTES,
    rootMemory: CESS_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'scrib',
    words: SCRIB_WORDS,
    cloze: SCRIB_CLOZE,
    clozeNotes: SCRIB_CLOZE_NOTES,
    rootMemory: SCRIB_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'spir',
    words: SPIR_WORDS,
    cloze: SPIR_CLOZE,
    clozeNotes: SPIR_CLOZE_NOTES,
    rootMemory: SPIR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'pend-body',
    words: PEND_BODY_WORDS,
    cloze: PEND_BODY_CLOZE,
    clozeNotes: PEND_BODY_CLOZE_NOTES,
    rootMemory: PEND_BODY_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
  {
    rootId: 'card',
    words: CARD_WORDS,
    cloze: CARD_CLOZE,
    clozeNotes: CARD_CLOZE_NOTES,
    rootMemory: CARD_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-02',
      note: '本根5词语义草稿，沿用 M1 台账；解析/记忆 ai-draft',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-09',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-02',
  note: 'D15 M4 wave-2 组起草：cess/scrib/spir/pend-body/card',
};
