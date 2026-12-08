import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-7 组草稿 group-43：
 * centr（κέντρον 中心·圆心）· mer（μέρος 切分·份额）·
 * cor（cor / cordis 心脏·心）· capit（caput / capitis 头颅·首要）·
 * line（linea 线条·直线）。
 *
 * 硬边界（本组核心）：
 * - 换根红线：`cor` 是证据封锁换根顶替 soma 的根（偏差⑩），台账 order 206。
 *   cor / cordis「心脏·心」——record / accord / discord / core / cordial。
 *   record = re + cor「记于心」是真 cor（台账 pos=v、cefr=A2 照抄）；
 *   机械池中的 `corrode` 是 com-(con-) + rodere「啃蚀」的前缀噪声，台账已剔除，
 *   勿选回。
 * - 异源红线：`mer` = 希腊 μέρος「切分·份额」（polymer/monomer/dimer/isomer +
 *   meronym Claude 补）≠ 已落盘根 `merge`（Latin mergo「浸入·沉没」）——异源同形，
 *   不得列 cognates、lemma 不得回指 mergo。
 * - 换词红线：capit 的 capitulation 证据前审废弃 → decapitation 池内顶替
 *   （台账已定稿，本组 5 词 = capital / decapitate / capitulate / decapitation /
 *   recapitulate）。
 * - Claude 补词（台账 origin=claude-fallback，FALLBACK_ROOTS 已登记，读音+词源
 *   审计 PASS）：centr 的 central 与 concentrate（机械池未收录）、mer 的 meronym、
 *   line 的 outline（out+line 复合）。centr 其余 3 词、mer 其余 4 词、cor 全部 5 词、
 *   capit 全部 5 词、line 其余 4 词均 origin=harvest。
 * - 特殊注意：line / record 台账 cefr = A2（与既有 method/patient/absorb 同档，
 *   项目无 A1 词），逐字照抄；centre 为英式拼写；epicentre 与 centre 同根同家；
 *   record 台账 pos=v；meronym 等 C2 专业词例句严格落在其本义，语域说明写进
 *   irregularities。
 * - 词干回指（依台账任务书分流，本波 roots.sample 未逐根单列 assimilationNotes）：
 *   centr→centr-/epicentr-/eccentr-/concentr-；mer→mer-/polym-/isom-/dimer-/mero-；
 *   cor→cord-/record-/accord-/discord-/core-；
 *   capit→capit-/cap-/decapit-/recapitul-；line→lin-/line-/delineat-/outlin-。
 * - cache 证据缺口（全部标 needs-review，不编造词源结论）：
 *   record 的 cache 引文抽取到名词链（Middle English recorde < Old French record <
 *   deverbal of recorder），动词侧 re+cor 教学链按本波任务书红线，完整引文留证据层
 *   比对；core 的 cache 原文明写中心义 origin「obscure and uncertain」（可能古法语
 *   cuer < 拉丁 cor，亦有 corpus 一说），词源结论留证据层人工核定；line 的 cache
 *   原文给出英语 line 的日耳曼 līn-「亚麻」一股与古法语 ligne < 拉丁 linea 的加固，
 *   双股来历标 needs-review。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行
 * （lines 1554–1587），pos/cefr 与台账逐词核对相等（闸门只查 surface 覆盖，
 * pos/cefr 等值由父会话独立比对器拦截，此处已自查）。台账值可疑处
 * （core 词源存疑、line 双股来历、accord 取名词义、capital 取名词义）均已在
 * irregularities 标 needs-review 或说明理由，pos/cefr 字段本身一字未改。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification、provenance 由后续
 * 证据层与签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，
 * 无权威源；difficulty 只写 1 / 2 / 3。
 *
 * cognate 合法池 = 已落盘 970 词 ∪ 本组 25 词；本波 30 根全部为台账根（原 order
 * 173–201 + 换根 203–206），本组 25 词在已落盘 970 词中无同根词，故各词 cognates
 * 只取本根 5 词内的其余 4 词，不跨根、不跨同形异义族（mer 不与 merge、cor 不与
 * corrode、centr 不与 centum 互列）。
 */

// ─────────────────────────── centr（κέντρον 中心·圆心） ───────────────────────────

const CENTR_COGNATES = ['centre', 'central', 'epicentre', 'eccentric', 'concentrate'] as const;

const CENTR_WORDS: DraftWord[] = [
  {
    surface: 'centre',
    pos: 'n',
    cefr: 'B1',
    gloss: '中心，中央；圆心',
    decomposition: [
      {
        form: 'centr',
        lemma: 'κέντρον',
        type: 'root',
        lang: 'greek',
        coreImage: '中心·圆心',
      },
    ],
    morphemeGloss:
      'centr-(希腊 κέντρον「圆规/刺棒扎出的那个点」，动词 κεντεῖν「刺、戳」)：圆规一脚固定、另一脚旋转画圆时钉住不动的那个点 → 中心、中央；落到几何上 → 圆心',
    mnemonic:
      '广场上孩子用粉笔画大圆，一只脚钉在原地当圆心，另一只脚甩出去画弧——钉住不动的那只脚所在处，就是 centre(中心)',
    examples: [
      {
        en: 'The café sits at the centre of the old town, where the market has met for centuries.',
        zh: '那家咖啡馆坐落在老城中心，集市几百年来一直在那里举办。',
      },
    ],
    collocations: ['at the centre of', 'the town centre', 'a shopping centre', 'dead centre'],
    synonyms: ['middle', 'heart', 'hub'],
    antonyms: ['edge', 'periphery', 'outskirts'],
    cognates: CENTR_COGNATES.filter((s) => s !== 'centre'),
    irregularities: [
      'root-teaching-required：centre 是 κέντρον「中心·圆心」根 B1 名词入口——κέντρον 本是圆规/刺棒扎出的那个点，centre 就是这个“钉住不动的中心点”，学生由此抓住 centr- = 中心，再进 central(中心的)、epicentre(震中)、eccentric(跑出中心)、concentrate(聚回中心) 都有同一意象。',
      '英式拼写：centre（美式 center）——台账 surface 逐字为 centre，例句与搭配一律用英式拼写；epicentre 与 centre 同根同家，同取 -re 结尾。',
      '词源引文：cache 原文 centre < 中古英语 center/centre < 古法语 centre < 拉丁 centrum < 希腊 κέντρον < κεντεῖν「to prick, goad」——κέντρον 本是扎出来的那个点，「中心」是几何化引申。',
      '形近排除：与拉丁 centum「百」(percent/century) 异源同形，不互列 cognates。',
      '词频注记：frequencyRank 1200 为起草期词频常识估计，无权威源；下同。',
    ],
    frequencyRank: 1200,
    difficulty: 1,
  },
  {
    surface: 'central',
    pos: 'adj',
    cefr: 'B1',
    gloss: '中心的，中央的；主要的',
    decomposition: [
      {
        form: 'centr',
        lemma: 'κέντρον',
        type: 'root',
        lang: 'greek',
        coreImage: '中心·圆心',
      },
      { form: 'al', lemma: '-ālis（属于…的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '属于中心的' },
    ],
    morphemeGloss:
      'centr-(中心) + -al(拉丁 -ālis「属于…的」)：属于中心的 → 中心的、中央的；处于枢纽位置、统领全局的 → 主要的',
    mnemonic:
      '酒店前台递给你一张楼层图，用红笔圈出电梯口说“设施都在这一层”——那个统领全楼的位置标着 central(中心的)',
    examples: [
      {
        en: 'The new hospital occupies a central site beside the river, reachable from every district.',
        zh: '新医院坐落在河边的中心地段，从各个城区都能方便到达。',
      },
    ],
    collocations: ['a central location', 'central heating', 'the central idea', 'play a central role'],
    synonyms: ['key', 'principal', 'main', 'focal'],
    antonyms: ['peripheral', 'marginal', 'outlying'],
    cognates: CENTR_COGNATES.filter((s) => s !== 'central'),
    irregularities: [
      'root-teaching-required：central 是 κέντρον「中心·圆心」根 B1 形容词入口——centr(中心) + -al(…的)，把“中心的、主要的”还原成“属于中心的”，从 centre(中心) 加一个形容词尾就得到 central，是本根最省力的派生示范。',
      'Claude 补词：centr 机械池未收录 central，台账 origin=claude-fallback，依冻结 κέντρον 补入（英语读音 + 词源审计 PASS）。',
      '词源引文：cache 原文 bor+ la centrālis「belonging to the centre」，root *ḱent-，from centrum < κέντρον；表面分析 surf centre + -al。',
      '术语边界：central 既指地理居中(a central location)，也指地位要紧(the central idea)——两义共享“枢纽”意象；central heating 是英式“集中供暖”。',
      '词频注记：frequencyRank 900 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 900,
    difficulty: 1,
  },
  {
    surface: 'epicentre',
    pos: 'n',
    cefr: 'B2',
    gloss: '震中；（灾难、事件的）中心',
    decomposition: [
      { form: 'epi', lemma: 'ἐπί（在…之上、正对着）', type: 'prefix', lang: 'greek', coreImage: '压在正上方' },
      {
        form: 'centr',
        lemma: 'κέντρον',
        type: 'root',
        lang: 'greek',
        coreImage: '中心·圆心',
      },
    ],
    morphemeGloss:
      'epi-(希腊 ἐπί「在…之上、正对着」) + centr-(中心)：压在正上方的中心 → 地震时震源正上方地表的那个点 → 震中；引申为灾难或事件的中心',
    mnemonic:
      '地震新闻的地图上那颗红五星标在震中位置，记者说“救援最吃紧的地方就在它的正上方”——epi(正上方) + centr(中心) 拼出 epicentre',
    examples: [
      {
        en: 'Relief agencies established their base near the epicentre, where roads had buckled and bridges had fallen.',
        zh: '救援机构把基地设在震中附近，那里的道路拱起、桥梁坍塌。',
      },
    ],
    collocations: ['the epicentre of the earthquake', 'the epicentre of the outbreak', 'near the epicentre'],
    synonyms: ['focus', 'crisis point'],
    cognates: CENTR_COGNATES.filter((s) => s !== 'epicentre'),
    irregularities: [
      'root-teaching-required：epicentre 是 κέντρον「中心·圆心」根 B2 名词入口——epi(在…正上方) + centre(中心) = 震源正上方地表的中心点，与 centre 同根同家，学生由此看到 centr- 前面还能加希腊前缀造出更精确的“中心”。',
      '同根同家：epicentre = epi + centre，与 centre 同出希腊 κέντρον；英式拼写 -re 与台账、centre 一致。',
      '词源引文：cache 原文 prefix epi「over, on top」+ centre，来自希腊 ἐπί + κέντρον；「活动中心（尤指灾难）」义 1908 年由地震义泛化而来。',
      '语义易混：epicentre 是“震源正上方地表的点”(epi 在上)，地震学的 focus/hypocentre 才是地下震源本身——日常新闻的“震中”用 epicentre。',
      '词频注记：frequencyRank 18000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'eccentric',
    pos: 'adj',
    cefr: 'B2',
    gloss: '古怪的，反常的；偏心的',
    decomposition: [
      { form: 'ec', lemma: 'ἐκ（出、离）', type: 'prefix', lang: 'greek', coreImage: '离开、跑出' },
      {
        form: 'centr',
        lemma: 'κέντρον',
        type: 'root',
        lang: 'greek',
        coreImage: '中心·圆心',
      },
    ],
    morphemeGloss:
      'ec-(希腊 ἐκ「出、离」，在 c/k 前写作 ec-) + centr-(中心)：跑出圆心的 → 轨道圆心不在地球上的（天文学偏心）→ 行为脱离常轨的 → 古怪的、反常的',
    mnemonic:
      '办公室里那位同事每天戴不同的假发出现在工位，老板评价“人挺好，就是有点 eccentric”——他的行为总是跑出圆心那圈常轨',
    examples: [
      {
        en: 'The eccentric inventor sleeps in a cupboard and communicates with staff only by handwritten notes.',
        zh: '那位古怪的发明家睡在橱柜里，只用手写便条和员工沟通。',
      },
    ],
    collocations: ['an eccentric character', 'eccentric behaviour', 'eccentric habits'],
    synonyms: ['odd', 'quirky', 'unconventional', 'bizarre'],
    antonyms: ['conventional', 'normal', 'mainstream'],
    cognates: CENTR_COGNATES.filter((s) => s !== 'eccentric'),
    irregularities: [
      'root-teaching-required：eccentric 是 κέντρον「中心·圆心」根 B2 形容词入口——ec(出、离) + centr(中心) = 跑出中心的，天文学本义“偏心的轨道”直接引申出日常义“古怪的（脱轨行为）”，一个词把“离心”讲透。',
      '词源引文：cache 原文 Greek ἔκκεντρος「not having the earth as the center of an orbit」，from ἐκ「out」 + κέντρον「point」；经中古拉丁 eccentricus → 古法语 excentrique → 英语。',
      '义项分层：天文学/几何本义“偏心的”与日常义“古怪的”同源——古怪就是“跑出中心那圈常轨”；本组例句取日常义，专业义留在词源与 morphemeGloss。',
      '词性说明：台账 pos=adj，本词也有名词用法(eccentrics 怪人)，本组取形容词义。',
      '词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'concentrate',
    pos: 'v',
    cefr: 'B2',
    gloss: '集中（注意力、力量）；浓缩',
    decomposition: [
      { form: 'con', lemma: 'con-（= cum，一起、共同）', type: 'prefix', lang: 'latin', coreImage: '聚到一起' },
      {
        form: 'centr',
        lemma: 'κέντρον',
        type: 'root',
        lang: 'greek',
        coreImage: '中心·圆心',
      },
      { form: 'ate', lemma: '-āre（动词化尾）', type: 'suffix', lang: 'latin', coreImage: '使…化' },
    ],
    morphemeGloss:
      'con-(拉丁 con-「一起、共同」) + centr-(中心) + -ate(-āre 使…化)：使许多东西聚到同一个中心 → 集中（注意力、兵力）；使溶质聚到一处 → 浓缩',
    mnemonic:
      '考前图书馆里所有人把手机反扣、只盯一页笔记——把散在各处的注意力拽回同一个中心，就是 concentrate',
    examples: [
      {
        en: 'Please concentrate on the final clause of the contract before you sign it.',
        zh: '签合同前，请把注意力集中在最后一条条款上。',
      },
    ],
    collocations: ['concentrate on', "concentrate one's efforts", 'concentrated juice'],
    synonyms: ['focus', 'center', 'unify'],
    antonyms: ['distract', 'scatter', 'disperse'],
    cognates: CENTR_COGNATES.filter((s) => s !== 'concentrate'),
    irregularities: [
      'root-teaching-required：concentrate 是 κέντρον「中心·圆心」根 B2 动词入口——con(一起) + centr(中心) + -ate(使…化)，把“集中注意力”与“浓缩溶液”统一成同一个动作“把分散之物拉回一个中心”，学生由此看到 centr- 不只拼名词，还能拼出核心动词。',
      'Claude 补词：centr 机械池未收录 concentrate，台账 origin=claude-fallback，依 con- + centrum + -āre 补入（英语读音 + 词源审计 PASS）。',
      '词源引文：cache 原文 concentre/concentrare/concentrō，表层分析 surf con- + center + -ate（centr- 出现在合成词中，与拉丁中世纪 concentrō 对齐）。',
      '双义同构：「集中注意力」与「浓缩溶液」是同一动作——都把分散的东西拉回一个中心点，故同一词兼两义。',
      '词频注记：frequencyRank 4500 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 4500,
    difficulty: 2,
  },
];

const CENTR_CLOZE: DraftCloze[] = [
  {
    wordId: 'centre',
    sentence: 'The fountain stands at the ______ of the square, where all four avenues meet.',
  },
  {
    wordId: 'central',
    sentence: 'The city library occupies a ______ location, a ten-minute walk from the railway station.',
  },
  {
    wordId: 'epicentre',
    sentence: "Emergency teams were sent to the earthquake's ______, where the oldest neighbourhoods had collapsed.",
  },
  {
    wordId: 'eccentric',
    sentence: 'The ______ professor arrives each morning on a unicycle and keeps three parrots in his office.',
  },
  {
    wordId: 'concentrate',
    sentence: 'Please ______ on the final clause of the contract before you sign it.',
  },
];

const CENTR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'centre',
    translation: '喷泉立在广场的正中心，四条大道在那里交会。',
    explanation:
      'The fountain stands at the ______ of the square 中空位跟在 the 之后、of the square 之前，是名词，语义由 where all four avenues meet 补出“各方汇聚的那个方位点”；centr-(κέντρον「扎出的中心点」) 即“正中央那个点”，故选 centre；central 是形容词、不能填 the 之后的名词位，epicentre 特指“震中”、与广场大道无关，eccentric 是形容词，concentrate 是动词，词性与语义都不合。',
  },
  {
    wordId: 'central',
    translation: '市图书馆占据着一个中心地段，步行到火车站只要十分钟。',
    explanation:
      'a ______ location 中空位在不定冠词 a 之后、名词 location 之前，是形容词，语义修饰“地段”，由 a ten-minute walk from the railway station 补出“位置居中、各方可达”；centr-(中心) + -al(…的) 即“属于中心的”，故选 central；centre/epicentre 是名词、不能修饰 location，eccentric 虽是形容词但指“古怪的、偏心的”，与可达性矛盾，concentrate 是动词，词性不合。',
  },
  {
    wordId: 'epicentre',
    translation: '救援队被派往震中，那里最老的街区已经倒塌。',
    explanation:
      'were sent to the earthquake\'s ______ 中空位是 earthquake\'s 之后、介词 to 之后的名词，语义由 Emergency teams(救援队)、the oldest neighbourhoods had collapsed 两处线索锁定“地震受灾最重的那个点”；epi-(ἐπί「在…正上方」) + centr-(中心) 即“震源正上方地表的中心点”，故选 epicentre；centre 虽是名词但太宽泛、不指地震，central/eccentric 是形容词，concentrate 是动词，词性与语义都不合。',
  },
  {
    wordId: 'eccentric',
    translation: '那位古怪的教授每天早晨骑独轮车来上班，办公室里还养着三只鹦鹉。',
    explanation:
      'The ______ professor 中空位在定冠词之后、名词 professor 之前，是形容词，语义由 arrives on a unicycle、keeps three parrots 两处反常细节锁定“行为出格”；ec-(ἐκ「出、离」) + centr-(中心) 即“跑出中心那圈常轨的”，故选 eccentric；central 是形容词但意为“中心的、主要的”，与骑独轮车矛盾，centre/epicentre 是名词，concentrate 是动词，词性都不合。',
  },
  {
    wordId: 'concentrate',
    translation: '签合同前，请把注意力集中在最后一条条款上。',
    explanation:
      'Please ______ on the final clause 中空位是 please 之后的动词原形，由 on the final clause 与 before you sign it 框定“把注意力收到一处”；con-(一起) + centr-(中心) + -ate(使…化) 即“使分散的东西聚到同一个中心”，故选 concentrate；centre/epicentre 是名词、不能作动词，central/eccentric 是形容词，词性都不合动词位。',
  },
];

const CENTR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '几何的圆心',
      gloss: 'κέντρον：圆规一脚固定不动的那个点',
      hook: '广场上孩子用粉笔画圆，钉住的那只脚就是中心',
      words: ['centre'],
    },
    {
      sense: '统领全局的中央',
      gloss: 'centr + -ālis：属于中心、各方汇聚的',
      hook: '酒店前台用红笔圈出电梯口：设施都在这一层',
      words: ['central'],
    },
    {
      sense: '压在正上方的中心',
      gloss: 'epi「在…之上」+ κέντρον：震源正上方地表的点',
      hook: '新闻地图上的红五星，救援最吃紧处就在它正上方',
      words: ['epicentre'],
    },
    {
      sense: '跑出中心的偏心',
      gloss: 'ek「离」+ κέντρον：轨道圆心不在中心 → 行为脱轨',
      hook: '同事每天戴不同假发上班，老板说“人好，就是 eccentric”',
      words: ['eccentric'],
    },
    {
      sense: '聚回同一个中心',
      gloss: 'con「一起」+ centrum + -āre：把分散之物拉回一处',
      hook: '考前所有人手机反扣、只盯一页笔记',
      words: ['concentrate'],
    },
  ],
  memoryHook:
    'κέντρον 是圆规/刺棒扎出的那个点：centre 就是这个点本身，central 是属于这个点的，epicentre 是压在这个点正上方的，eccentric 是跑出这个点的，concentrate 是把散开的东西拉回这个点的——五词共用圆规那只钉住的脚。',
  analogies: [
    'centre 与 epicentre 是同一点的两种说法：centre 泛指任何中心，epicentre 专指“在…正上方的中心（震中）”。',
    'eccentric 与 central 是离心与向心：eccentric 跑出中心（古怪、偏心），central 稳居中心（主要、中央）。',
    'concentrate 与 centre 动静之别：centre 是“中心在哪”，concentrate 是“把东西拉到中心”的动作。',
    '异源排除：本根 centr = 希腊 κέντρον（< κεντεῖν「刺」），与拉丁 centum「百」（percent/century）异源同形，不互列 cognates。',
  ],
};

// ─────────────────────────── mer（μέρος 切分·份额） ───────────────────────────

const MER_COGNATES = ['polymer', 'monomer', 'dimer', 'isomer', 'meronym'] as const;

const MER_WORDS: DraftWord[] = [
  {
    surface: 'polymer',
    pos: 'n',
    cefr: 'C1',
    gloss: '聚合物',
    decomposition: [
      { form: 'poly', lemma: 'πολύς（多、许多）', type: 'prefix', lang: 'greek', coreImage: '许多份' },
      { form: 'mer', lemma: 'μέρος', type: 'root', lang: 'greek', coreImage: '切分·份额' },
    ],
    morphemeGloss:
      'poly-(希腊 πολύς「多」) + mer-(希腊 μέρος「部分、份额」)：由许多相同的小部分连成的整体 → 聚合物',
    mnemonic:
      '塑料瓶底回收三角标志旁印着 PET 三个字母——成千上万个相同小单元像串珠一样连成一条长链，这条链就是 poly(多) + mer(部分) 的 polymer',
    examples: [
      {
        en: 'Most disposable water bottles are moulded from a polymer called PET.',
        zh: '大多数一次性水瓶都是用一种叫 PET 的聚合物模塑而成。',
      },
    ],
    collocations: ['a synthetic polymer', 'long-chain polymer', 'polymer chemistry'],
    synonyms: ['chain molecule', 'macromolecule'],
    antonyms: ['monomer'],
    cognates: MER_COGNATES.filter((s) => s !== 'polymer'),
    irregularities: [
      '词源引文：cache 原文 poly- + μέρος「part」，1833 年由 Berzelius 命名（其初义与现代不同）。',
      '异源红线：本根 mer = 希腊 μέρος「切分·份额」，与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形——本词 cognates 只取本根其余 4 词，lemma 一律回指 μέρος，不回指 mergo。',
      '语域：C1 化学术语，例句落在材料本义（PET 瓶），语域说明随词条保留。',
      '词频注记：frequencyRank 25000 为起草期词频常识估计，无权威源；下同。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
  {
    surface: 'monomer',
    pos: 'n',
    cefr: 'C1',
    gloss: '单体',
    decomposition: [
      { form: 'mono', lemma: 'μόνος（单一、单独）', type: 'prefix', lang: 'greek', coreImage: '单独一份' },
      { form: 'mer', lemma: 'μέρος', type: 'root', lang: 'greek', coreImage: '切分·份额' },
    ],
    morphemeGloss:
      'mono-(希腊 μόνος「单一」) + mer-(部分)：单独一个基本部分 → 能自身不断重复、连成聚合物的最小单元 → 单体',
    mnemonic:
      '工厂流水线上每个塑料衣架都由同一种小珠粒注塑而成，那种“一粒就能不断复制连成链”的珠粒，就是 mono(单) + mer(部分) 的 monomer',
    examples: [
      {
        en: 'In the lab manual the monomer is defined as the small molecule that repeats as the building block of a chain.',
        zh: '实验手册把单体定义为在链中重复出现、充当构筑单元的小分子。',
      },
    ],
    collocations: ['a vinyl monomer', 'monomer unit', 'free-radical monomer'],
    synonyms: ['building block'],
    antonyms: ['polymer'],
    cognates: MER_COGNATES.filter((s) => s !== 'monomer'),
    irregularities: [
      '词源引文：cache 原文 af mono- + -mer（mono- 来自希腊 μόνος「single」，-mer 来自 μέρος「part」）。',
      '与 polymer 互为反义：polymer 是“许多部分连成的整体”，monomer 是“单独一个可重复的部分”——同一 μέρος 的两端。',
      '异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形，cognates 不互列、lemma 回指 μέρος。',
      '语域：C1 化学术语，例句落在“构筑单元”本义。',
      '词频注记：frequencyRank 35000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 35000,
    difficulty: 2,
  },
  {
    surface: 'dimer',
    pos: 'n',
    cefr: 'C2',
    gloss: '二聚体',
    decomposition: [
      { form: 'di', lemma: 'δίς（二、两）', type: 'prefix', lang: 'greek', coreImage: '两份' },
      { form: 'mer', lemma: 'μέρος', type: 'root', lang: 'greek', coreImage: '切分·份额' },
    ],
    morphemeGloss:
      'di-(希腊 δίς「二、两」) + mer-(部分)：两个相同部分配成一对 → 二聚体',
    mnemonic:
      '化学课上两枚相同的苯环像磁吸扣一样扣在一起，老师说“这是最简单的成对单元”——di(二) + mer(部分) 的 dimer',
    examples: [
      {
        en: 'Two identical benzene rings joined by a chemical bond form one dimer, the smallest paired unit in the series.',
        zh: '两枚相同的苯环由化学键连在一起就构成一个二聚体，是该系列中最简单的成对单元。',
      },
    ],
    collocations: ['a hydrogen-bonded dimer', 'protein dimer', 'form a dimer'],
    synonyms: ['paired unit'],
    cognates: MER_COGNATES.filter((s) => s !== 'dimer'),
    irregularities: [
      '词源引文：cache 原文 confix di + mer（di- 来自希腊 δίς「two」，-mer 来自 μέρος「part」）。',
      '术语边界：dimer 专指“两个相同（或同类）单元结合成的分子”，不是任意的双份——两个不同分子结合的产物要另立名称。',
      '异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形，cognates 不互列、lemma 回指 μέρος。',
      '语域：C2 化学术语，例句落在“成对单元”本义。',
      '词频注记：frequencyRank 60000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 60000,
    difficulty: 3,
  },
  {
    surface: 'isomer',
    pos: 'n',
    cefr: 'C2',
    gloss: '同分异构体',
    decomposition: [
      { form: 'iso', lemma: 'ἴσος（相等、同等）', type: 'prefix', lang: 'greek', coreImage: '份额相等' },
      { form: 'mer', lemma: 'μέρος', type: 'root', lang: 'greek', coreImage: '切分·份额' },
    ],
    morphemeGloss:
      'iso-(希腊 ἴσος「相等」) + mer-(部分、份额)：各部分的份额相等（分子式相同）、排列不同 → 同分异构体',
    mnemonic:
      '同样四块积木，搭成正方形和搭成一字长蛇——块数一样（iso 相等），拼法不同，两件作品就是一对 isomer',
    examples: [
      {
        en: 'A compound that shares a molecular formula with another compound but differs in the arrangement of its atoms is called an isomer.',
        zh: '与另一化合物分子式相同、但原子排列方式不同的化合物，就叫做同分异构体。',
      },
    ],
    collocations: ['a structural isomer', 'cis-trans isomer', 'an isomer of glucose'],
    synonyms: ['isomeric compound'],
    cognates: MER_COGNATES.filter((s) => s !== 'isomer'),
    irregularities: [
      '词源引文：cache 原文 confix iso + mer（iso- 来自希腊 ἴσος「equal」，-mer 来自 μέρος「part」）。',
      '构词抓手：isomer 的“相等”指组成份额相等（分子式一样），不是性质相等——恰恰因为排列不同，性质可以天差地别。',
      '异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形，cognates 不互列、lemma 回指 μέρος。',
      '语域：C2 化学术语，例句落在“分子式同、排列异”的定义本义。',
      '词频注记：frequencyRank 50000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 50000,
    difficulty: 3,
  },
  {
    surface: 'meronym',
    pos: 'n',
    cefr: 'C2',
    gloss: '部分词（语义学：表示整体之某一部分的词）',
    decomposition: [
      { form: 'mero', lemma: 'μέρος', type: 'root', lang: 'greek', coreImage: '切分·份额' },
      { form: 'onym', lemma: 'ὄνυμα（名字）', type: 'suffix', lang: 'greek', coreImage: '给…命名' },
    ],
    morphemeGloss:
      'mero-(希腊 μέρος「部分」的组合形) + -onym(希腊 ὄνυμα「名字」)：给“部分”命名的词 → 部分词：指称整体中某一部分的词（wheel 是 car 的 meronym）',
    mnemonic:
      '语义学课上老师问“wheel 和 car 谁是谁的名字？”——给整体的某个零件单独起名的那个词，就是 mero(部分) + onym(名) 的 meronym',
    examples: [
      {
        en: "In the phrase 'the wheel of the car,' wheel names a part of the whole, so it is a meronym of car.",
        zh: '在“the wheel of the car（汽车的车轮）”这个短语里，wheel 命名的是整体中的一个部分，所以它是 car 的部分词。',
      },
    ],
    collocations: ['a meronym of', 'part–meronym relation', 'meronymy'],
    synonyms: ['part term'],
    antonyms: ['holonym'],
    cognates: MER_COGNATES.filter((s) => s !== 'meronym'),
    irregularities: [
      '词源引文：cache 原文 confix mero + onym（word/name），from 希腊 μέρος「part」 + ὄνυμα「name」。',
      '术语成对：meronym（部分词）与 holonym（整体词）相对——wheel 是 car 的 meronym，car 是 wheel 的 holonym；上位/下位是另一对（hypernym/hyponym），勿混。',
      '异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形，cognates 不互列、lemma 回指 μέρος。',
      'Claude 补词：mer 机械池未收录 meronym，台账 origin=claude-fallback，依 μέρος + ὄνυμα 补入（英语读音 + 词源审计 PASS）。',
      '语域：C2 语言学术语，例句严格落在“部分命名”本义。',
      '词频注记：frequencyRank 90000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
];

const MER_CLOZE: DraftCloze[] = [
  {
    wordId: 'polymer',
    sentence: 'The waterproof jacket is made from a long-chain ______ that resists rain and abrasion.',
  },
  {
    wordId: 'monomer',
    sentence: 'In the lab manual the ______ is defined as the small molecule that repeats as the building block of a chain.',
  },
  {
    wordId: 'dimer',
    sentence: 'Two identical benzene rings joined by a chemical bond form one ______, the smallest paired unit in the series.',
  },
  {
    wordId: 'isomer',
    sentence: 'A compound that shares a molecular formula with another compound but differs in the arrangement of its atoms is called an ______.',
  },
  {
    wordId: 'meronym',
    sentence: "In the phrase 'the wheel of the car,' wheel names a part of the whole, so it is a ______ of car.",
  },
];

const MER_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'polymer',
    translation: '这件防水夹克是用一种耐雨耐磨损的长链聚合物制成的。',
    explanation:
      'made from a long-chain ______ 中空位在 a 之后、由 long-chain 修饰的名词，语义由 waterproof jacket、resists rain and abrasion 锁定“构成衣料的成链材料”；poly-(多) + mer-(部分) 即“许多相同部分连成的整体”，故选 polymer；monomer 是构成链的单个小单元、不是衣料本身，dimer 是两个单元的配对，isomer 强调分子式相同排列不同，meronym 是语言学术语“部分词”，语义都不合。',
  },
  {
    wordId: 'monomer',
    translation: '实验手册把单体定义为在链中重复出现、充当构筑单元的小分子。',
    explanation:
      'the ______ is defined as the small molecule 中空位是 is defined as 之前的名词主语，语义由 the small molecule、repeats、building block of a chain 三处线索锁定“可重复连接成链的最小单元”；mono-(单一) + mer-(部分) 即“单独一个可重复的部分”，故选 monomer；polymer 是由单体连成的整体、不会被定义为 small molecule，dimer 是两个单元的配对，isomer 强调排列不同而非构筑单元，meronym 是语言学术语，都不合。',
  },
  {
    wordId: 'dimer',
    translation: '两枚相同的苯环由化学键连在一起就构成一个二聚体，是该系列中最简单的成对单元。',
    explanation:
      'form one ______ 中空位是 one 之后的名词，语义由 Two identical benzene rings、joined by a chemical bond、smallest paired unit 三处线索锁定“两个相同单元结合成的那一个整体”；di-(二) + mer-(部分) 即“两个部分配成一对”，故选 dimer；polymer 需要许多单元、不是两枚苯环，monomer 是单个未结合的单元，isomer 强调分子式相同排列不同、与成对无关，meronym 是语言学术语，语义都不合。',
  },
  {
    wordId: 'isomer',
    translation: '与另一化合物分子式相同、但原子排列方式不同的化合物，就叫做同分异构体。',
    explanation:
      'is called an ______ 中空位在 an 之后作名词，语义由 shares a molecular formula、differs in the arrangement of its atoms 两处定义性线索锁定；iso-(ἴσος 相等) + mer-(份额) 即“组成份额相等而排列不同”，故选 isomer；polymer/monomer/dimer 都不涉及“分子式相同、排列不同”的对比，meronym 是语言学术语，语义不合；冠词 an 也排除了以辅音音素开头的候选。',
  },
  {
    wordId: 'meronym',
    translation: '在“the wheel of the car（汽车的车轮）”这个短语里，wheel 命名的是整体中的一个部分，所以它是 car 的部分词。',
    explanation:
      'so it is a ______ of car 中空位在 a 之后、of car 之前，是名词，语义由 names a part of the whole(命名整体的一个部分) 直接给出定义；mero-(μέρος 部分) + -onym(ὄνυμα 名字) 即“给部分命名的词”，故选 meronym；polymer/monomer/dimer/isomer 都是化学术语、与“词与整体的语义关系”无关，语义全不合。',
  },
];

const MER_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '许多部分连成的整体',
      gloss: 'poly「多」+ μέρος「部分」',
      hook: '塑料瓶底 PET 标志，成千相同小单元串成一条长链',
      words: ['polymer'],
    },
    {
      sense: '单独一个可重复的部分',
      gloss: 'mono「一」+ μέρος',
      hook: '注塑机里那种“一粒就能不断复制连成链”的珠粒',
      words: ['monomer'],
    },
    {
      sense: '两个部分配成一对',
      gloss: 'di「二」+ μέρος',
      hook: '两枚相同苯环像磁吸扣一样扣在一起',
      words: ['dimer'],
    },
    {
      sense: '份额相等、排列不同',
      gloss: 'iso「相等」+ μέρος',
      hook: '同样四块积木搭成方块和长蛇，块数一样拼法不同',
      words: ['isomer'],
    },
    {
      sense: '给部分命名的词',
      gloss: 'mero「部分」+ onym「名」',
      hook: '语义学课上问“wheel 是 car 的什么名字？”',
      words: ['meronym'],
    },
  ],
  memoryHook:
    'μέρος = 切出来的那一份：poly- 数份数（许多份 → 聚合物），mono- 数到一份（一份 → 单体），di- 数到两份（两份 → 二聚体），iso- 比份额（份额相等 → 同分异构体），mero- + onym 给一份起名（部分词）。数份数的前缀，加上“份”本身，就是本根全部戏法。',
  analogies: [
    'polymer 与 monomer 是整体与零件：poly(多份) 连成链，mono(一份) 是链的重复单元。',
    'dimer 是 monomer 数到二，polymer 是 monomer 数到很多——同一 μέρος，只换数数的前缀。',
    'isomer 的“相等”是份额相等不是性质相等：分子式一样，排列一变，性质天差地别。',
    '异源红线：本根 mer = 希腊 μέρος「切分·份额」，与已落盘根 merge（Latin mergo「浸入·沉没」）异源同形——mer- 讲“分”，merge 讲“沉”，lemma 各归各家、cognates 不互列。',
  ],
};

// ─────────────────────────── cor（cor / cordis 心脏·心） ───────────────────────────

const COR_COGNATES = ['record', 'accord', 'discord', 'core', 'cordial'] as const;

const COR_WORDS: DraftWord[] = [
  {
    surface: 'record',
    pos: 'v',
    cefr: 'A2',
    gloss: '记录，记载；录制',
    decomposition: [
      { form: 're', lemma: 're-（回、再）', type: 'prefix', lang: 'latin', coreImage: '回头、再一次' },
      { form: 'cord', lemma: 'cor / cordis', type: 'root', lang: 'latin', coreImage: '心脏·心' },
    ],
    morphemeGloss:
      're-(拉丁 re-「回、再」) + cord-(拉丁 cor「心」的宾格/词干形 cord-)：把信息再放回心里 → 记于心 → 记录、记载；把它留存下来供日后回放 → 录制',
    mnemonic:
      '采访结束记者合上本子，那句关键回答已经 re(再) 放回 cord(心) 里——下次写稿凭“记于心”就能复述出来，这就是 record',
    examples: [
      {
        en: 'The app lets you record your voice and attach the audio file to any note you take.',
        zh: '这款应用能让你录下自己的声音，并把音频文件附加到你记的任何笔记上。',
      },
    ],
    collocations: ['record a meeting', 'keep a record', 'world record'],
    synonyms: ['note down', 'log', 'document', 'capture'],
    cognates: COR_COGNATES.filter((s) => s !== 'record'),
    irregularities: [
      'root-teaching-required：record 是 cor「心」根 A2 动词入口——record = re-(回、再) + cord(心)，把说过的话“记于心”再取出来，学生由此看到 cor- 不只拼出 cordial(发自内心的)，还藏在最日常的“记录”里；对照 discord(心分开→不和)、accord(心向一处→一致)，心的三种走向一次讲清。',
      '台账核对：record 台账 pos=v、cefr=A2，逐字照抄；A2 档与既有 method/patient/absorb 同档，本项目无 A1 词。',
      '词源引文（分层标注）：cache 抽取到的名词链原文明写 Middle English recorde < Old French record < deverbal of recorder「recorder 的派生名词」；动词教学链按本波任务书红线 record = re + cor「记于心」（拉丁 recordārī：re- + cor），动词侧完整引文留证据层比对。',
      '同形排除：机械池中的 corrode 已被台账剔除——corrode = con-(com-) + rodere「啃蚀」，cor- 是前缀噪声、与 cor「心」无关，勿选回；本根 record 才是真 cor。',
      '词频注记：frequencyRank 700 为起草期词频常识估计，无权威源；下同。',
    ],
    frequencyRank: 700,
    difficulty: 1,
  },
  {
    surface: 'accord',
    pos: 'n',
    cefr: 'B1',
    gloss: '一致，协议；（音乐）和弦',
    decomposition: [
      { form: 'ac', lemma: 'ad-（向、朝）', type: 'prefix', lang: 'latin', coreImage: '朝…靠拢' },
      { form: 'cord', lemma: 'cor / cordis', type: 'root', lang: 'latin', coreImage: '心脏·心' },
    ],
    morphemeGloss:
      'ac-(拉丁 ad- 在 c 前同化为 ac-「向、朝」) + cord-(心)：两颗心靠向一处 → 意见、意愿一致 → 一致；把一致写成条文 → 协议；音高向一处靠 → 和弦',
    mnemonic:
      '谈判桌上双方代表同时把笔搁下点头，四只手在同一页协议上签字——心( cord )朝同一处靠( ad )，签下的就是 accord',
    examples: [
      {
        en: 'After months of negotiation the two governments finally signed a peace accord.',
        zh: '经过数月谈判，两国政府最终签署了一项和平协议。',
      },
    ],
    collocations: ['a peace accord', 'in accord with', "of one's own accord", 'a trading accord'],
    synonyms: ['agreement', 'treaty', 'pact', 'harmony'],
    antonyms: ['disagreement', 'discord'],
    cognates: COR_COGNATES.filter((s) => s !== 'accord'),
    irregularities: [
      'root-teaching-required：accord 是 cor「心」根 B1 名词入口——ac-(= ad 向) + cord(心) 把“协议、一致”还原成“心往一处靠”，学生抓住“心向一处 = 一致”，再看 discord(dis- 分开 + cord 心 → 心不往一处 = 不和) 正好成对，accord/discord 一次讲清。',
      '台账核对：accord 台账 pos=n、cefr=B1，逐字照抄；本组取名词主干义「一致、协议」（另有和弦、协调义）。',
      '词源引文：cache 原文 root *ḱerd-，Middle English accord < Old French acort / acorder（acorder 的名词化）；ad- + cor「心」的结构由 cor「心」根与 *ḱerd- 词源链支撑。',
      '形近排除：accord 的 -ord 与 ordin「顺序」根（ordinary/coordinate）字面相近但异源——accord 是「心向一处」，不是「排进顺序」，不互列 cognates。',
      '词频注记：frequencyRank 4000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 4000,
    difficulty: 2,
  },
  {
    surface: 'discord',
    pos: 'n',
    cefr: 'B1',
    gloss: '不和，纷争；不协和音',
    decomposition: [
      { form: 'dis', lemma: 'dis-（分开、否定）', type: 'prefix', lang: 'latin', coreImage: '分开两边' },
      { form: 'cord', lemma: 'cor / cordis', type: 'root', lang: 'latin', coreImage: '心脏·心' },
    ],
    morphemeGloss:
      'dis-(拉丁 dis-「分开、相离」) + cord-(心)：心往两处分 → 意见、感情不一致 → 不和、纷争；音高各走各的 → 不协和音',
    mnemonic:
      '乐队排练时小提琴和长笛各拉各的调，指挥摔了指挥棒——两颗心 cord 分开 dis，台上台下全是 discord',
    examples: [
      {
        en: "The partner's sudden exit plunged the ruling coalition into discord over who should lead.",
        zh: '合伙人的突然退出让执政联盟陷入由谁领导的纷争。',
      },
    ],
    collocations: ['family discord', 'sow discord', 'a note of discord', 'domestic discord'],
    synonyms: ['disagreement', 'conflict', 'strife', 'disharmony'],
    antonyms: ['accord', 'harmony', 'concord'],
    cognates: COR_COGNATES.filter((s) => s !== 'discord'),
    irregularities: [
      'root-teaching-required：discord 是 cor「心」根 B1 名词入口——cache 词源原文明写 Latin discordia < discors = dis-(apart 分开) + cor(cordis, heart 心)，“不和”就是“心分开”，与 accord(ac- 向 + cord 心 → 心向一处 → 一致) 构成正反一对，本根两词同屏讲授效率最高。',
      '台账核对：discord 台账 pos=n、cefr=B1，逐字照抄；本组取名词义「不和、纷争」。',
      '词源引文：cache 原文 from Latin discordia, from Latin discors「disagreeing, disagreement」, from dis-「apart」 + cor「cor, cordis, heart」——dis + cor 的字面义直接写在引文里，本根铁证。',
      '语义易混：discord 指关系或意见的失和（音乐语境指不协和音），不是 describe/discourse 那类词；动词 discord 同源同义。',
      '词频注记：frequencyRank 9000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 9000,
    difficulty: 2,
  },
  {
    surface: 'core',
    pos: 'n',
    cefr: 'B1',
    gloss: '核心，要点；（水果的）核',
    decomposition: [
      { form: 'cor', lemma: 'cor / cordis', type: 'root', lang: 'latin', coreImage: '心脏·心' },
    ],
    morphemeGloss:
      'cor(心、中心)：一颗心之所在即最中间、最要紧处 → 核心、要点；果实最里层的中心 → 果核',
    mnemonic:
      '啃完苹果手里剩下一圈硬芯——整颗果实绕着它长，咬掉它苹果就散架；团队里那个被大家围着转的人，就是 cor(心) 的 core',
    examples: [
      {
        en: 'To reach the core of the argument, strip away the examples and ask what claim actually remains.',
        zh: '要触及论证的核心，就把例子剥掉，问一问究竟还剩下什么主张。',
      },
    ],
    collocations: ['the core of the matter', 'core values', 'an apple core', 'core curriculum'],
    synonyms: ['heart', 'center', 'essence', 'nucleus'],
    antonyms: ['surface', 'periphery', 'margin'],
    cognates: COR_COGNATES.filter((s) => s !== 'core'),
    irregularities: [
      'root-teaching-required：core 是 cor「心」根 B1 名词入口——“核心”就是“心之所在”，与 record(记于心)、cordial(发自内心) 同一个 cor；学生先建立 cor = 心/中心的意象，再理解“事物的心 = 要点、果核”就是自然引申。',
      '词源存疑（needs-review）：cache 原文明写 core 的中心义 origin「obscure and uncertain」——可能来自日耳曼源 *cor，也可能借自古法语 cuer < 拉丁 cor「heart」（亦有 corpus「body」一说）；本组按台账与任务书把 core 归入 cor「心」教学族，词源结论留证据层人工核定。',
      '台账核对：core 台账 pos=n、cefr=B1，逐字照抄；本组取名词义「核心、要点、果核」。',
      '形近排除：core 与词首 cor-(record/discord) 同形——前者是可自由使用的语素“心、核心”，后者是黏着词根；与 corse 无关。',
      '词频注记：frequencyRank 1100 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 1100,
    difficulty: 1,
  },
  {
    surface: 'cordial',
    pos: 'adj',
    cefr: 'B2',
    gloss: '热情友好的；诚挚的',
    decomposition: [
      { form: 'cordi', lemma: 'cor / cordis', type: 'root', lang: 'latin', coreImage: '心脏·心' },
      { form: 'al', lemma: '-ālis（属于…的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '来自心里的' },
    ],
    morphemeGloss:
      'cordi-(拉丁 cor, cordis, cordi-「心」的组合词干) + -al(-ālis …的)：发自内心的 → 态度从心里暖出来的 → 热情友好的、诚挚的',
    mnemonic:
      '搬家那天邻居端来一锅热汤，记下你所有行李箱的颜色还帮你搬上楼——那份从心里涌出来的客气，就是 cordi(心) + al(的) 的 cordial',
    examples: [
      {
        en: "The hostess was cordial to every guest at the reception, remembering each person's name and hometown.",
        zh: '女主人对招待会上的每位宾客都热情友好，记得每个人的名字和家乡。',
      },
    ],
    collocations: ['a cordial welcome', 'a cordial relationship', 'a cordial invitation', 'cordial relations'],
    synonyms: ['warm', 'friendly', 'genial', 'hearty', 'affable'],
    antonyms: ['hostile', 'cold', 'frosty', 'aloof'],
    cognates: COR_COGNATES.filter((s) => s !== 'cordial'),
    irregularities: [
      'root-teaching-required：cordial 是 cor「心」根 B2 形容词入口——cordi(心) + -al(…的)，“热情友好”字面就是“从心里来的”，与 discord(心分开→不和)、accord(心向一处→一致) 同屏对照，心的三种状态（向一处、分两处、从心里发出）一次讲全。',
      '词源引文：cache 原文 cordiālis「of the heart」< 拉丁 cor「heart」，root *ḱerd-，经古法语 cordial 进入英语。',
      '术语边界：cordial 修饰态度、欢迎、关系、邀请，核心是“诚恳而温暖”，比 friendly 多一层郑重（a cordial invitation 常见于正式请柬）；名词 cordial 另指药用甜酒/果汁饮料，本组台账 pos=adj，取形容词义。',
      '词频注记：frequencyRank 11000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 11000,
    difficulty: 2,
  },
];

const COR_CLOZE: DraftCloze[] = [
  {
    wordId: 'record',
    sentence: 'The app lets you ______ your voice and attach the audio file to any note you take.',
  },
  {
    wordId: 'accord',
    sentence: 'After months of negotiation the two governments finally signed a peace ______.',
  },
  {
    wordId: 'discord',
    sentence: "The partner's sudden exit plunged the ruling coalition into ______ over who should lead.",
  },
  {
    wordId: 'core',
    sentence: 'To reach the ______ of the argument, strip away the examples and ask what claim actually remains.',
  },
  {
    wordId: 'cordial',
    sentence: "The hostess was ______ to every guest at the reception, remembering each person's name and hometown.",
  },
];

const COR_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'record',
    translation: '这款应用能让你录下自己的声音，并把音频文件附加到你记的任何笔记上。',
    explanation:
      'lets you ______ your voice 中空位是不定式 to 之后、your voice 之前的动词原形，宾语是声音，由 attach the audio file 补出“把它留存下来供回放”；re-(再、回) + cord-(心) 即“记于心、留存于心”，故选 record；accord/discord/core 是名词，cordial 是形容词，词性都不合动词位。',
  },
  {
    wordId: 'accord',
    translation: '经过数月谈判，两国政府最终签署了一项和平协议。',
    explanation:
      'signed a peace ______ 中空位在 a 之后、peace 之后作名词，语义由 months of negotiation、two governments、signed 三处线索锁定“谈判谈成的条文”；ac-(= ad 向) + cord(心) 即“心向一处 → 一致写成的条文”，故选 accord；discord 意为“不和、纷争”，与 signed 和 peace 矛盾，record/core 是名词但不与 peace 搭配成谈判成果，cordial 是形容词，词性都不合。',
  },
  {
    wordId: 'discord',
    translation: '合伙人的突然退出让执政联盟陷入由谁领导的纷争。',
    explanation:
      'plunged the ruling coalition into ______ 中空位是 into 之后的名词，语义由 sudden exit、over who should lead 锁定“联盟内部因领导权产生的失和”；dis-(分开) + cord(心) 即“心往两处分 → 不和”，故选 discord；accord 意为“一致、协议”，与 over who should lead 的争议语境相反，record/core 名词但不指人际失和，cordial 是形容词，词性不合。',
  },
  {
    wordId: 'core',
    translation: '要触及论证的核心，就把例子剥掉，问一问究竟还剩下什么主张。',
    explanation:
      'To reach the ______ of the argument 中空位是 the 之后、of the argument 之前的名词，语义由 strip away the examples、what claim actually remains 锁定“剥掉外围后剩下的最内层主张”；cor(心、中心) 即“事物的心 = 要点”，故选 core；record 是“记录”、不是论证的内层，accord/discord 指人际一致与否、不指论证结构，cordial 是形容词，词性与语义都不合。',
  },
  {
    wordId: 'cordial',
    translation: '女主人对招待会上的每位宾客都热情友好，记得每个人的名字和家乡。',
    explanation:
      "was ______ to every guest 中空位在 was 之后作表语、由 to every guest 补出“对人的态度”，语义由 remembering each person's name and hometown 锁定“发自内心的热络”；cordi-(心) + -al(…的) 即“从心里来的 → 热情诚挚的”，故选 cordial；record/accord/discord/core 都是名词，不能作 was 的表语，词性都不合。",
  },
];

const COR_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '记于心',
      gloss: 're- + cor：把说过的话再放回心里',
      hook: '记者合上本子，关键回答已 re 放回 cord 心里',
      words: ['record'],
    },
    {
      sense: '心向一处',
      gloss: 'ac-(ad 向) + cord：两颗心靠向同一处',
      hook: '谈判双方同时搁笔点头，四只手在同一份条文上签字',
      words: ['accord'],
    },
    {
      sense: '心往两处分',
      gloss: 'dis-(分开) + cord：心分两处',
      hook: '小提琴和长笛各拉各的调，指挥摔了指挥棒',
      words: ['discord'],
    },
    {
      sense: '事物的心 = 要点',
      gloss: 'cor 自由语素：一颗心之所在即最内层',
      hook: '啃完苹果剩下一圈硬芯，整个果实绕着它长',
      words: ['core'],
    },
    {
      sense: '从心里发出的',
      gloss: 'cordi- + -ālis：态度发自内心',
      hook: '邻居端来热汤还记下你所有行李箱的颜色',
      words: ['cordial'],
    },
  ],
  memoryHook:
    'cor / cordis「心」是本根唯一的发动机：把话放回心里是 record(记录)，两颗心靠向一处是 accord(一致·协议)，心往两处分是 discord(不和)，事物的心是 core(核心)，从心里发出的态度是 cordial(热情的)——同一颗心，五种走向。',
  analogies: [
    'accord 与 discord 是同一 cor 的正反：ad(向) + cord 心 = 心向一处 → 一致；dis(分) + cord 心 = 心分两处 → 不和。',
    'record 与 cordial 是心的两种用法：record 是“把信息放进心里”，cordial 是“从心里发出态度”，一进一出。',
    'core 是 cor 的自由语素化：词根 cor 变成能单独使用的英语词 core(核心、果核)。',
    '噪声排除：机械池中的 corrode = con-(一起) + rodere「啃蚀」，cor- 是前缀噪声、与心无关，台账已剔除，勿选回；本根记录动词取 record。',
  ],
};

// ─────────────────────────── capit（caput / capitis 头颅·首要） ───────────────────────────

const CAPIT_COGNATES = ['capital', 'decapitate', 'capitulate', 'decapitation', 'recapitulate'] as const;

const CAPIT_WORDS: DraftWord[] = [
  {
    surface: 'capital',
    pos: 'n',
    cefr: 'B1',
    gloss: '首都；资本；大写字母',
    decomposition: [
      { form: 'capit', lemma: 'caput / capitis', type: 'root', lang: 'latin', coreImage: '头颅·首要' },
      { form: 'al', lemma: '-ālis（属于…的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '属于头的' },
    ],
    morphemeGloss:
      'capit-(拉丁 caput, capitis「头」的词干 capit-) + -al(-ālis …的)：属于头的、首要的 → 名词化：一国之头 = 首都；财富之头 = 资本；句首之头 = 大写字母',
    mnemonic:
      '旅游手册第一页用烫金大字印着首都名，正文里那句“外资撤走”旁边的标题也用了大写——“头”既是国家的头(首都)，也是钱的头(资本)',
    examples: [
      {
        en: 'Investors agreed to commit fresh capital to the factory rather than let production fall behind.',
        zh: '投资者同意向工厂追加新的资本，而不是让产量落后。',
      },
    ],
    collocations: ['the national capital', 'raise capital', 'working capital', 'capital city'],
    synonyms: ['seat of government', 'funds', 'principal'],
    cognates: CAPIT_COGNATES.filter((s) => s !== 'capital'),
    irregularities: [
      'root-teaching-required：capital 是 caput「头颅·首要」根 B1 名词入口——capit(头) + -al(…的) 把“首都、资本、大写字母”全部还原成“头”：一国之头 = 首都，财富之头 = 资本，句首之头 = 大写字母，学生一次抓住 caput = 头，再进 decapitate(去头→斩首)、recapitulate(再过要点→概括) 都有抓手。',
      '台账核对：capital 台账 pos=n、cefr=B1，逐字照抄；本组取名词义「首都、资本」（形容词义「首要的」与大写字母义并存）。',
      '词源引文：cache 原文 Latin capitālis「of the head」< caput「head」（cog. cap）；「资本」义源自中世纪以“牲畜头数”计财的交易（heads of cattle）——capital 本是“牲口的头数”。',
      '形近排除：capital(首都·资本) 与 capitulate(投降) 拼写相近但义远——前者是“头”作首要之物，后者是“按条款谈”→投降；capital 的 -ital 与 italic(斜体) 无关。',
      '词频注记：frequencyRank 1500 为起草期词频常识估计，无权威源；下同。',
    ],
    frequencyRank: 1500,
    difficulty: 1,
  },
  {
    surface: 'decapitate',
    pos: 'v',
    cefr: 'B2',
    gloss: '斩首，砍头',
    decomposition: [
      { form: 'de', lemma: 'dē（去掉、离开）', type: 'prefix', lang: 'latin', coreImage: '拿掉、移走' },
      { form: 'capit', lemma: 'caput / capitis', type: 'root', lang: 'latin', coreImage: '头颅·首要', stemVariant: 'present' },
      { form: 'ate', lemma: '-āre（动词化尾）', type: 'suffix', lang: 'latin', coreImage: '使…做' },
    ],
    morphemeGloss:
      'de-(拉丁 dē「去掉、离开」) + capit-(头) + -ate(-āre 动词尾)：把头去掉 → 斩首、砍头',
    mnemonic:
      '历史纪录片里刽子手举起斧头前，字幕打出 dē(去掉) + caput(头)——英语给这个动作起的名字，就是 decapitate',
    examples: [
      {
        en: 'The executioner was ordered to decapitate the prisoner at dawn before the assembled crowd.',
        zh: '刽子手奉命在黎明时分当着聚集的人群斩首那名囚犯。',
      },
    ],
    collocations: ['decapitate a prisoner', 'decapitated by a guillotine'],
    synonyms: ['behead'],
    cognates: CAPIT_COGNATES.filter((s) => s !== 'decapitate'),
    irregularities: [
      'root-teaching-required：decapitate 是 caput「头颅·首要」根 B2 动词入口——de-(去掉) + capit(头) + -ate，字面就是“去掉头”，与 decapitation(斩首这个行为/结果) 同词干，学生由此看到 capit- 的字面义，再理解 capitulate/recapitulate 的「头/章节」义就不突兀。',
      '台账核对：decapitate 台账 pos=v、cefr=B2，逐字照抄。',
      '词源引文：cache 原文 from French décapiter < Latin dēcapitāre，字面义「to de-head」——去头。',
      '同族对照：decapitate(动词「斩首」) 与 decapitation(名词「斩首」) 同根同家，本组两词并存；de- 在两词中都是「去掉」。',
      '词频注记：frequencyRank 12000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'capitulate',
    pos: 'v',
    cefr: 'C1',
    gloss: '（有条件地）投降；屈服',
    decomposition: [
      { form: 'capitul', lemma: 'caput / capitis', type: 'root', lang: 'latin', coreImage: '头颅·首要', stemVariant: 'present' },
      { form: 'ate', lemma: '-āre（动词化尾）', type: 'suffix', lang: 'latin', coreImage: '使…做' },
    ],
    morphemeGloss:
      'capitul-(拉丁 capitulum「条款、章节」，caput 的指小形式：一小颗头 → 一条条列在页首的标题) + -ate：把投降条件一条条列成条款来谈 → 按条款投降 → 投降、屈服',
    mnemonic:
      '被围城的将军递出的降书列了五条条款，每条一个 heading——按“章条(capitulum)”谈拢再放下武器，就是 capit(条款) + ulate 的 capitulate',
    examples: [
      {
        en: 'After food and ammunition ran out, the besieged garrison had no choice but to capitulate.',
        zh: '粮食和弹药耗尽后，被围困的守军别无选择，只能投降。',
      },
    ],
    collocations: ['capitulate to demands', 'refuse to capitulate', 'force sb to capitulate'],
    synonyms: ['surrender', 'yield', 'submit', 'give in'],
    antonyms: ['resist', 'hold out'],
    cognates: CAPIT_COGNATES.filter((s) => s !== 'capitulate'),
    irregularities: [
      '词源引文：cache 原文 capitulātus（capitulō 的完成分词被动式），capitulō 本义「（书、文本）分条列于标题之下」→（16 世纪起）「讨价、谈判、召开会议」，来自 capitulum「heading, chapter, title」，caput 的指小形式（-ulum 指小尾）。',
      '义项链条：分条列标题 → 按条款谈判 → 谈判后放下武器 →（有条件）投降——「投降」是「按条款谈」的最终引申，不是「头」的直接动作。',
      '台账核对：capitulate 台账 pos=v、cefr=C1，逐字照抄；C1 不强制 root-teaching-required，教学锚点见 decapitate / recapitulate。',
      '证据前审说明：原候选 capitulation 因证据前审废弃，decapitation 为池内顶替词（台账已定稿）；capitulate 本身证据齐全，保留。',
      '词频注记：frequencyRank 16000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'decapitation',
    pos: 'n',
    cefr: 'C1',
    gloss: '斩首（的行为或实例）',
    decomposition: [
      { form: 'de', lemma: 'dē（去掉、离开）', type: 'prefix', lang: 'latin', coreImage: '拿掉、移走' },
      { form: 'capit', lemma: 'caput / capitis', type: 'root', lang: 'latin', coreImage: '头颅·首要' },
      { form: 'ation', lemma: '-ātiō（动作/结果名词尾）', type: 'suffix', lang: 'latin', coreImage: '…这个动作' },
    ],
    morphemeGloss:
      'de-(去掉) + capit-(头) + -ation(-ātiō 动作名词)：把头去掉这个动作 → 斩首（的行为、实例）',
    mnemonic:
      '博物馆展柜里的断头台说明牌写着“the ______ of Louis XVI”，横线处是那个把头去掉的事件名称——de(去) + capit(头) + ation(动作) 的 decapitation',
    examples: [
      {
        en: "Historians still debate who ordered the king's decapitation and why the court records fall silent.",
        zh: '历史学家仍在争论是谁下令斩首国王，以及为何宫廷记录对此只字不提。',
      },
    ],
    collocations: ['the decapitation of the king', 'mass decapitation', 'summary decapitation'],
    synonyms: ['beheading', 'execution'],
    cognates: CAPIT_COGNATES.filter((s) => s !== 'decapitation'),
    irregularities: [
      '词源引文：cache 原文 from French décapitation（décapiter 的动作名词），与 decapitate 同词干。',
      '术语边界：decapitation 指“斩首这一行为或实例”，是 decapitate 的名词化；与 decapitate 并存于本组——动词记动作，名词记事件（the decapitation of the king）。',
      '台账核对：decapitation 台账 pos=n、cefr=C1，逐字照抄；C1 不强制 root-teaching-required。',
      '台账来历：decapitation 是证据前审后池内顶替 capitulation 的词（capitulation 证据前审废弃），origin=harvest。',
      '语域：C1 历史/新闻用语，例句落在“斩首事件”本义。',
      '词频注记：frequencyRank 15000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 15000,
    difficulty: 2,
  },
  {
    surface: 'recapitulate',
    pos: 'v',
    cefr: 'C2',
    gloss: '概括，扼要重述',
    decomposition: [
      { form: 're', lemma: 're-（再、重新）', type: 'prefix', lang: 'latin', coreImage: '再来一遍' },
      { form: 'capitul', lemma: 'caput / capitis', type: 'root', lang: 'latin', coreImage: '头颅·首要', stemVariant: 'present' },
      { form: 'ate', lemma: '-āre（动词化尾）', type: 'suffix', lang: 'latin', coreImage: '使…做' },
    ],
    morphemeGloss:
      're-(再) + capitul-(要点、章节，capitulum < caput 头) + -ate：把各章节的“头(要点)”再走一遍 → 再过一遍主要观点 → 概括、扼要重述',
    mnemonic:
      '课堂最后老师敲黑板：“把今天三章的 heading 再串一遍”——re(再) + capitul(要点) + ate，学生合上书就能 recapitulate 整节课',
    examples: [
      {
        en: 'Before opening the floor to questions, the chair will recapitulate the three points the committee has agreed on.',
        zh: '在开放提问之前，主席将先概括委员会已经达成共识的三点意见。',
      },
    ],
    collocations: ['recapitulate the main points', 'to recapitulate briefly'],
    synonyms: ['summarize', 'review', 'restate', 'rehearse'],
    cognates: CAPIT_COGNATES.filter((s) => s !== 'recapitulate'),
    irregularities: [
      '词源引文：cache 原文 Latin recapitulāre「to go over the main points of a thing again」，re-(again) + capitulum「head, main part, chapter」，来自 caput + 指小尾 -ulum；英语表层分析 surf re- + capitulate。',
      '构词抓手：capitulum = caput(头) 的指小形 → 「章节、要点」（一章之头即其要点）；recapitulate = 把“头(要点)”再过一遍。',
      '术语边界：recapitulate 比 summarize 多一层“按原顺序重走一遍要点”的意味，学术与会议主持高频；与 recap(缩略版) 同源但更正式。',
      '台账核对：recapitulate 台账 pos=v、cefr=C2，逐字照抄；C2 不强制 root-teaching-required。',
      '词频注记：frequencyRank 25000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 25000,
    difficulty: 2,
  },
];

const CAPIT_CLOZE: DraftCloze[] = [
  {
    wordId: 'capital',
    sentence: 'Investors agreed to commit fresh ______ to the factory rather than let production fall behind.',
  },
  {
    wordId: 'decapitate',
    sentence: 'The executioner was ordered to ______ the prisoner at dawn before the assembled crowd.',
  },
  {
    wordId: 'capitulate',
    sentence: 'After food and ammunition ran out, the besieged garrison had no choice but to ______.',
  },
  {
    wordId: 'decapitation',
    sentence: "Historians still debate who ordered the king's ______ and why the court records fall silent.",
  },
  {
    wordId: 'recapitulate',
    sentence: 'Before opening the floor to questions, the chair will ______ the three points the committee has agreed on.',
  },
];

const CAPIT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'capital',
    translation: '投资者同意向工厂追加新的资本，而不是让产量落后。',
    explanation:
      'commit fresh ______ to the factory 中空位是 fresh 之后、to 之前的名词，语义由 Investors、rather than let production fall behind 锁定“投入生产的钱”；capit(头) 在财务语境指“财富之头”，故选 capital；decapitate/capitulate/recapitulate 是动词、词性不合，decapitation 是“斩首”、与工厂生产无关，语义不合。',
  },
  {
    wordId: 'decapitate',
    translation: '刽子手奉命在黎明时分当着聚集的人群斩首那名囚犯。',
    explanation:
      'was ordered to ______ the prisoner 中空位是 to 之后的动词原形，宾语 the prisoner，语义由 executioner(刽子手)、at dawn、before the assembled crowd 锁定“取其首级的处决动作”；de-(去掉) + capit(头) + -ate 即“去掉头”，故选 decapitate；capital 是名词，capitulate/recapitulate 是动词但意为“投降、概括”，与 prisoner 和 executioner 矛盾，decapitation 是名词，不能填 to 之后的动词位。',
  },
  {
    wordId: 'capitulate',
    translation: '粮食和弹药耗尽后，被围困的守军别无选择，只能投降。',
    explanation:
      'had no choice but to ______ 中空位是 to 之后的动词原形，语义由 food and ammunition ran out、besieged garrison 锁定“守不住之后放下武器”；capitul-(按条款谈) → “按条款投降”，故选 capitulate；decapitate 是“斩首”、守军是集体而非单个囚犯，recapitulate 是“概括”、与耗尽弹药无关，capital/decapitation 是名词，词性不合。',
  },
  {
    wordId: 'decapitation',
    translation: '历史学家仍在争论是谁下令斩首国王，以及为何宫廷记录对此只字不提。',
    explanation:
      "who ordered the king's ______ 中空位是所有格 the king's 之后的名词，语义由 historians still debate、court records fall silent 锁定“历史上的那起断头事件”；de-(去掉) + capit(头) + -ation(动作名词) 即“斩首这件事”，故选 decapitation；decapitate 是动词、不能填所有格后的名词位，capitulate/recapitulate 是动词且意为“投降、概括”，capital 是“首都、资本”，语义与国王之死不合。",
  },
  {
    wordId: 'recapitulate',
    translation: '在开放提问之前，主席将先概括委员会已经达成共识的三点意见。',
    explanation:
      'the chair will ______ 中空位是 will 之后的动词，主语 the chair(主席)、宾语 the three points、时间 before opening the floor to questions 锁定“会前把已议定的要点再过一遍”；re-(再) + capitul(要点、章节) + -ate 即“再走一遍各章之头”，故选 recapitulate；decapitate/capitulate 是动词但意为“斩首、投降”，与 points 和 committee 不合，capital/decapitation 是名词，词性不合。',
  },
];

const CAPIT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '一国之头 = 首都',
      gloss: 'capit + -ālis 名词化：处于首位的城',
      hook: '旅游手册首页烫金印着的国名',
      words: ['capital'],
    },
    {
      sense: '财富之头 = 资本',
      gloss: 'capitālis「头的」→ 以牲畜头数计财 → 投入的钱',
      hook: '中世纪集市上按“几头牲口”谈价',
      words: ['capital'],
    },
    {
      sense: '去掉头 = 斩首（动词）',
      gloss: 'de- 去掉 + capit + -āre',
      hook: '纪录片里刽子手举斧前字幕打出 de + caput',
      words: ['decapitate'],
    },
    {
      sense: '去掉头 = 斩首（事件）',
      gloss: 'de- + capit + -ātiō 动作名词',
      hook: '博物馆说明牌上“the ______ of Louis XVI”',
      words: ['decapitation'],
    },
    {
      sense: '按条款谈 = 投降',
      gloss: 'capitulum(章节、条款, caput 指小) + -āre',
      hook: '被围将军递出的降书列了五条 heading',
      words: ['capitulate'],
    },
    {
      sense: '再过要点 = 概括',
      gloss: 're- + capitulum(要点) + -āre',
      hook: '老师敲黑板：把今天三章的 heading 再串一遍',
      words: ['recapitulate'],
    },
  ],
  memoryHook:
    'caput / capitis「头」先有字面：decapitate / decapitation 把头去掉(斩首)；再有指小 capitulum「小头 → 章节、条款」：capitulate 按条款谈(投降)，recapitulate 把要点再走一遍(概括)，capital 则是“头”作首要之物的三种落点——首都、资本、大写字母。',
  analogies: [
    'decapitate 与 decapitation 一动一名：动词记“去头”这个动作，名词记“斩首”这个事件。',
    'capitulate 与 recapitulate 共享 capitul-：前者“按条款谈 → 投降”，后者“把要点再过 → 概括”，方向相反（一次放下、一次重走）。',
    'capital 是“头”的三胞胎：一国之头(首都)、财富之头(资本)、句首之头(大写字母)，本组台账 pos=n 取前两义。',
    '形近排除：capital 的 -ital 与 italic(斜体) 无关；capitulate 的 -ulate 与 stimulate 同尾不同源。',
  ],
};

// ─────────────────────────── line（linea 线条·直线） ───────────────────────────

const LINE_COGNATES = ['line', 'linear', 'outline', 'lineage', 'delineate'] as const;

const LINE_WORDS: DraftWord[] = [
  {
    surface: 'line',
    pos: 'n',
    cefr: 'A2',
    gloss: '线，线条；（排队的）行；路线',
    decomposition: [
      { form: 'line', lemma: 'linea', type: 'root', lang: 'latin', coreImage: '线条·直线' },
    ],
    morphemeGloss:
      'line-(拉丁 linea「亚麻搓成的细线」)：一根连续不断的细长物 → 线、线条；人或物依次排成的连续一列 → 行、队伍；交通运行的固定路径 → 路线',
    mnemonic:
      '裁缝从卷轴里拉出软尺，在布上绷出一条笔直的记号线——那根能被拉直、画到底的细长物，就是 line',
    examples: [
      {
        en: 'The train crossed the desert on a perfectly straight line for nearly two hundred kilometres.',
        zh: '那列火车在沙漠中沿一条笔直的线路行驶了将近两百公里。',
      },
    ],
    collocations: ['draw a line', 'cross the line', 'bus line', 'product line', 'the bottom line'],
    synonyms: ['row', 'stroke', 'route', 'queue'],
    cognates: LINE_COGNATES.filter((s) => s !== 'line'),
    irregularities: [
      'root-teaching-required：line 是 linea「线条·直线」根 A2 名词入口——line 直接承接拉丁 linea（亚麻线），是本根最日常的锚点：学生先记住 line = 线，再看 linear(线性的)、outline(外轮廓)、lineage(血脉的一条线)、delineate(沿边描线)，五个词都是同一根亚麻线的变体。',
      '台账核对：line 台账 pos=n、cefr=A2，逐字照抄；A2 档与既有 method/patient/absorb 同档，本项目无 A1 词。',
      '词源引文（双股标注 needs-review）：cache 原文英语 line 有日耳曼一股（古英语 līne「line, cable, rope」< *līnā「flax 亚麻」），并受古法语 ligne < 拉丁 linea 影响；最古义为「rope, cord, thread 绳、线」，由此引申 path(路径) 与 continuous mark(连续痕迹)。词根侧按冻结 originForm Latin linea，英语词的双股来历留证据层核定。',
      '拼写提醒：本词为 A2 高频词，例句取“直线、线路”义；cloze 语境用 straight ______ 固定搭配。',
      '词频注记：frequencyRank 180 为起草期词频常识估计，无权威源；下同。',
    ],
    frequencyRank: 180,
    difficulty: 1,
  },
  {
    surface: 'linear',
    pos: 'adj',
    cefr: 'B1',
    gloss: '线性的；直线的',
    decomposition: [
      { form: 'line', lemma: 'linea', type: 'root', lang: 'latin', coreImage: '线条·直线' },
      { form: 'ar', lemma: '-āris（属于…性质的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '具有线的性质' },
    ],
    morphemeGloss:
      'line-(线) + -ar(拉丁 -āris 形容词尾)：具有线的性质的 → 线性的；沿一条直线展开的 → 直线的',
    mnemonic:
      '地铁线路图上那一段不拐弯、匀速延伸的区间被标成 linear section——沿着一条线(line)铺开(-ar)的，就是 linear',
    examples: [
      {
        en: 'Population growth has been roughly linear for the past decade, rising by the same amount each year.',
        zh: '过去十年人口增长大致呈线性，每年增加的数量基本相同。',
      },
    ],
    collocations: ['a linear relationship', 'linear motion', 'linear thinking', 'linear algebra'],
    synonyms: ['straight', 'sequential', 'direct'],
    antonyms: ['curved', 'nonlinear', 'circular'],
    cognates: LINE_COGNATES.filter((s) => s !== 'linear'),
    irregularities: [
      'root-teaching-required：linear 是 linea「线条·直线」根 B1 形容词入口——line(线) + -ar(…的)，字面“线性的”，从“直线延伸”到数学的“线性关系”是同一意象；学生抓住 line = 线，linear 就是“带线性质的”。',
      '台账核对：linear 台账 pos=adj、cefr=B1，逐字照抄。',
      '词源引文：cache 原文 Latin līneāris < līnea「line」 + -āris（形容词尾），doublet lineal；英语表层分析 line + -ar。',
      '术语边界：linear 修饰关系、增长、运动、代数、思维——核心是“按单一方向匀速或成比例展开”，不是“简单的”(simple)；反义 nonlinear 是学术高频词。',
      '词频注记：frequencyRank 4000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 4000,
    difficulty: 2,
  },
  {
    surface: 'outline',
    pos: 'n',
    cefr: 'B1',
    gloss: '轮廓；大纲，概要',
    decomposition: [
      { form: 'out', lemma: 'out（外、向外）', type: 'prefix', lang: 'old-english', coreImage: '朝外面' },
      { form: 'line', lemma: 'linea', type: 'root', lang: 'latin', coreImage: '线条·直线' },
    ],
    morphemeGloss:
      'out-(英语 out「外」) + line(线)：沿外缘画出的那条线 → 轮廓；把文章各节的外缘线条先勾出来 → 大纲、概要',
    mnemonic:
      '画师起稿先绕着模特外沿勾一圈虚线，五官还没落笔——那圈只交代“外形到哪为止”的外(out)线(line)，就是 outline',
    examples: [
      {
        en: "Read the chapter's outline first so you know which sections you can skip tonight.",
        zh: '先读这一章的大纲，你就知道今晚可以跳过哪些小节。',
      },
    ],
    collocations: ['an outline of the report', 'a rough outline', 'in outline', 'draw an outline'],
    synonyms: ['contour', 'silhouette', 'summary', 'framework'],
    cognates: LINE_COGNATES.filter((s) => s !== 'outline'),
    irregularities: [
      'root-teaching-required：outline 是 linea「线条·直线」根 B1 名词入口——out(外) + line(线)，“轮廓”就是“外面那圈线”，“大纲”就是“文章外面先勾的线”，一个复合结构把具象与抽象两个义项同时讲清，学生由此看到 line 不只是“一条线”，还能拼出“勾勒”的动作。',
      'Claude 补词：line 机械池未收录 outline，台账 origin=claude-fallback，依 out + line 复合补入（英语读音 + 词源审计 PASS）。',
      '词源引文：cache 原文 compound out + line——纯英语复合词，out- 为日耳曼来源，line 侧经拉丁 linea 稳定。',
      '词性说明：台账 pos=n 取名词义「轮廓、大纲」；动词 outline（勾画、概述）同形同源，本组不另立词条。',
      '词频注记：frequencyRank 3500 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 3500,
    difficulty: 1,
  },
  {
    surface: 'lineage',
    pos: 'n',
    cefr: 'B2',
    gloss: '血统，世系；家系',
    decomposition: [
      { form: 'line', lemma: 'linea', type: 'root', lang: 'latin', coreImage: '线条·直线' },
      { form: 'age', lemma: '-āticum / -age（集合·状态名词尾）', type: 'suffix', lang: 'french', coreImage: '一整串…' },
    ],
    morphemeGloss:
      'line(线) + -age(-age 集合名词尾，经古法语 linage)：血脉连成的一整条线 → 血统、世系；把祖先串成一线的谱系 → 家系',
    mnemonic:
      '家族群里长辈翻出发黄的族谱，从高祖父到你是一条不断线的名单——把一代代人串成一条线(line)的那个整体(-age)，就是 lineage',
    examples: [
      {
        en: "A DNA test revealed that her father's lineage stretches back to fishers on the Baltic coast.",
        zh: '一次 DNA 检测显示，她父系的血统可以追溯到波罗的海沿岸的渔民。',
      },
    ],
    collocations: ['a royal lineage', 'paternal lineage', "trace one's lineage", 'a lineage of craftsmen'],
    synonyms: ['ancestry', 'descent', 'pedigree', 'heritage'],
    cognates: LINE_COGNATES.filter((s) => s !== 'lineage'),
    irregularities: [
      'root-teaching-required：lineage 是 linea「线条·直线」根 B2 名词入口——“世系”就是“血脉的一条线”，line(线) + -age(整体) 把抽象的血统还原成看得见的一根线；学生由此理解“线”从实物延伸到血缘谱系。',
      '台账核对：lineage 台账 pos=n、cefr=B2，逐字照抄。',
      '词源引文：cache 原文 Middle English linage < Old French linage, from Old French ligne, from Latin linea「line」，等价于 line + -age。',
      '术语边界：lineage 强调“可追溯的一条传承线”（家族、学派、物种），比 family 跨度更长、比 ancestry 更常用于学术（a lineage of craftsmen）；与 linear 拼写相近但义远。',
      '词频注记：frequencyRank 7000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 7000,
    difficulty: 2,
  },
  {
    surface: 'delineate',
    pos: 'v',
    cefr: 'C1',
    gloss: '勾画…的轮廓；描述，界定',
    decomposition: [
      { form: 'de', lemma: 'dē（沿…而下、完全）', type: 'prefix', lang: 'latin', coreImage: '沿着…描下来' },
      { form: 'line', lemma: 'linea', type: 'root', lang: 'latin', coreImage: '线条·直线', stemVariant: 'present' },
      { form: 'ate', lemma: '-āre（动词化尾）', type: 'suffix', lang: 'latin', coreImage: '沿边描线' },
    ],
    morphemeGloss:
      'de-(拉丁 dē「沿…而下、完全」) + line(线) + -ate(-āre 动词尾)：沿着边缘把线描下来 → 勾画轮廓；把界限用文字描清楚 → 描述、界定',
    mnemonic:
      '规划局在地图上用红笔沿河道一笔描下蓝线，宣布“这就是保护区边界”——沿(de)着线(line)描出来的，就是 delineate',
    examples: [
      {
        en: 'The treaty must delineate exactly where the fishing rights begin and end.',
        zh: '这项条约必须准确界定捕鱼权从哪里开始、到哪里结束。',
      },
    ],
    collocations: ['delineate the boundary', 'clearly delineated roles', 'delineate a policy'],
    synonyms: ['outline', 'describe', 'define', 'specify', 'portray'],
    cognates: LINE_COGNATES.filter((s) => s !== 'delineate'),
    irregularities: [
      '词源引文：cache 原文 Latin dēlīneātus（dēlīneō 的完成分词被动式），dēlīneō「to sketch out, to delineate」< dē- + linea「line」 + -ō（名词转动词尾），1559 年进入英语。',
      '构词抓手：dē-(沿…而下) + line(线) + -are = “沿边描线”；从画图的“勾轮廓”引申到文字的“描述、界定”，与 outline（名词「轮廓」）同源不同层。',
      '术语边界：delineate 比 describe 更强调“把边界、范围、结构画清楚”，政策与法律文本高频（delineate the boundary / clearly delineated roles）。',
      '台账核对：delineate 台账 pos=v、cefr=C1，逐字照抄；C1 不强制 root-teaching-required。',
      '词频注记：frequencyRank 20000 为起草期词频常识估计，无权威源。',
    ],
    frequencyRank: 20000,
    difficulty: 2,
  },
];

const LINE_CLOZE: DraftCloze[] = [
  {
    wordId: 'line',
    sentence: 'The train crossed the desert on a perfectly straight ______ for nearly two hundred kilometres.',
  },
  {
    wordId: 'linear',
    sentence: 'Population growth has been roughly ______ for the past decade, rising by the same amount each year.',
  },
  {
    wordId: 'outline',
    sentence: "Read the chapter's ______ first so you know which sections you can skip tonight.",
  },
  {
    wordId: 'lineage',
    sentence: "A DNA test revealed that her father's ______ stretches back to fishers on the Baltic coast.",
  },
  {
    wordId: 'delineate',
    sentence: 'The treaty must ______ exactly where the fishing rights begin and end.',
  },
];

const LINE_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'line',
    translation: '那列火车在沙漠中沿一条笔直的线路行驶了将近两百公里。',
    explanation:
      'a perfectly straight ______ 中空位是 straight 之后的名词，语义由 The train、crossed the desert、for nearly two hundred kilometres 锁定“火车行进的那条连续路径”；line(linea 亚麻线) 即“一根拉到底的连续细长物”，故选 line；linear 是形容词、不能被 straight 修饰作名词，outline 是“轮廓、大纲”，lineage 是“血统”，delineate 是动词，词性与语义都不合。',
  },
  {
    wordId: 'linear',
    translation: '过去十年人口增长大致呈线性，每年增加的数量基本相同。',
    explanation:
      'has been roughly ______ 中空位在 been 之后作表语，语义由 rising by the same amount each year 锁定“按固定增量匀速上升”；line(线) + -ar(…的) 即“具有线的性质的”，故选 linear；line 是名词、不能作表语，outline/lineage 是名词，delineate 是动词，词性都不合，且“每年等量上升”正是线性关系的定义。',
  },
  {
    wordId: 'outline',
    translation: '先读这一章的大纲，你就知道今晚可以跳过哪些小节。',
    explanation:
      "Read the chapter's ______ first 中空位是所有格 the chapter's 之后、first 之前的名词，语义由 so you know which sections you can skip 锁定“先看一眼各节的框架”；out(外) + line(线) 即“外缘那圈线 → 框架、概要”，故选 outline；line 是“一条线”、不会告诉你哪些小节能跳过，lineage 是“血统”，delineate 是动词、不能填所有格后的名词位，linear 是形容词，词性与语义都不合。",
  },
  {
    wordId: 'lineage',
    translation: '一次 DNA 检测显示，她父系的血统可以追溯到波罗的海沿岸的渔民。',
    explanation:
      "her father's ______ stretches back to 中空位是所有格之后、stretches back to(追溯到) 之前的名词，语义由 A DNA test、fishers on the Baltic coast 锁定“可沿父系往上追的一条传承线”；line(线) + -age(整体) 即“血脉连成的一整条线”，故选 lineage；line 是“一条线”但不与 stretches back to 搭配表血缘，linear 是形容词，outline 是“轮廓、大纲”，delineate 是动词，词性与语义都不合。",
  },
  {
    wordId: 'delineate',
    translation: '这项条约必须准确界定捕鱼权从哪里开始、到哪里结束。',
    explanation:
      'The treaty must ______ 中空位是情态动词 must 之后的动词原形，由 where the fishing rights begin and end 给出“一条起止分明的界限”；de-(沿…描) + line(线) + -ate 即“沿边把线描清楚”，故选 delineate；line/outline/lineage 是名词、不能填 must 之后的动词位，linear 是形容词，词性都不合，且“条约界定权利边界”正是 delineate 的政策语域。',
  },
];

const LINE_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '实物的一根线',
      gloss: 'linea 亚麻线 → 连续细长物',
      hook: '裁缝从卷轴拉出软尺，在布上绷出记号线',
      words: ['line'],
    },
    {
      sense: '沿一条线铺开',
      gloss: 'line + -āris：具有线的性质',
      hook: '地铁图上那段不拐弯、匀速延伸的区间',
      words: ['linear'],
    },
    {
      sense: '外面那圈线',
      gloss: 'out + line：外缘线 → 轮廓；框架线 → 大纲',
      hook: '画师起稿先绕外沿勾一圈虚线，五官还没落笔',
      words: ['outline'],
    },
    {
      sense: '血脉的一条线',
      gloss: 'line + -age：一代代串成一线的整体',
      hook: '族谱从高祖父到你是一条不断线的名单',
      words: ['lineage'],
    },
    {
      sense: '沿边把线描清楚',
      gloss: 'dē- 沿… + linea + -āre：勾轮廓 → 界定',
      hook: '规划局沿河道用红笔描下边界线',
      words: ['delineate'],
    },
  ],
  memoryHook:
    'linea 是一根亚麻线：line 是这根线本身，linear 是带这根线性质的，outline 是这根线绕在外缘的，lineage 是这根线穿过一代代人的，delineate 是沿着这根线把它描清楚的——从一根软线到一条血线，再到一条界线。',
  analogies: [
    'line 与 outline 是内与外：line 是任意一条线，outline 是只交代“到哪为止”的外缘线。',
    'linear 与 lineage 一横一纵：linear 沿单一方向匀速展开(空间、数学)，lineage 沿世代向上追溯(血缘)。',
    'delineate 与 outline 同源不同层：delineate 是动词“沿边描线 → 界定”，outline 是名词“描出来的那圈线 → 轮廓、大纲”。',
    '双股来历：英语 line 既有日耳曼 līn-「亚麻」一股，又被古法语 ligne < 拉丁 linea 加固——本根词干一律回指冻结 originForm linea。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'centr',
    words: CENTR_WORDS,
    cloze: CENTR_CLOZE,
    clozeNotes: CENTR_CLOZE_NOTES,
    rootMemory: CENTR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-07',
      note: '本根 3 harvest + 2 claude-fallback（台账 lines 1554–1558；central/concentrate 为机械池未收录补词，FALLBACK_ROOTS 已登记、读音+词源审计 PASS）；Ancient Greek κέντρον「中心·圆心」（< κεντεῖν「刺」，root *ḱent-）族，词干 centr-/epicentr-/eccentr-/concentr-；centre 台账为英式拼写，epicentre 与 centre 同根同家；不与拉丁 centum「百」互列 cognates；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'mer',
    words: MER_WORDS,
    cloze: MER_CLOZE,
    clozeNotes: MER_CLOZE_NOTES,
    rootMemory: MER_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-07',
      note: '本根 4 harvest + 1 claude-fallback（台账 lines 1559–1563；meronym 为 Claude 补词 μέρος + ὄνυμα）；Ancient Greek μέρος「切分·份额」族，词干 mer-/polym-/isom-/dimer-/mero-；异源红线：与已落盘根 merge（Latin mergo「浸入·沉没」）同形异源，cognates 只取本根其余 4 词、lemma 一律回指 μέρος、不回指 mergo；meronym 为 C2 语言学术语，例句落“部分词”本义；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'cor',
    words: COR_WORDS,
    cloze: COR_CLOZE,
    clozeNotes: COR_CLOZE_NOTES,
    rootMemory: COR_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-07',
      note: '本根 5 harvest、全部台账词（台账 lines 1564–1568）；本根为证据封锁换根顶替 soma（偏差⑩）：Latin cor / cordis「心脏·心」族，词干 cord-/record-/accord-/discord-/core-；record = re + cor「记于心」是真 cor（台账 pos=v、cefr=A2 照抄），机械池 corrode = con + rodere「啃蚀」为前缀噪声、台账已剔除；core 词源 cache 标 obscure and uncertain，已在 irregularities 标 needs-review；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'capit',
    words: CAPIT_WORDS,
    cloze: CAPIT_CLOZE,
    clozeNotes: CAPIT_CLOZE_NOTES,
    rootMemory: CAPIT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-07',
      note: '本根 5 harvest（台账 lines 1569–1573）；Latin caput / capitis「头颅·首要」族，词干 capit-/capitul-/decapit-/recapitul-；decapitation 为证据前审后池内顶替 capitulation（capitulation 证据前审废弃，台账已定稿）；capitulate 的 -ul- 是 capitulum（caput 指小形「章节、条款」）；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'line',
    words: LINE_WORDS,
    cloze: LINE_CLOZE,
    clozeNotes: LINE_CLOZE_NOTES,
    rootMemory: LINE_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-07',
      note: '本根 4 harvest + 1 claude-fallback（台账 lines 1574–1578；outline 为 Claude 补 out+line 复合）；Latin linea「线条·直线」（亚麻线）族，词干 line-/linear-/outline-/lineage-/delineat-；line 台账 cefr=A2 照抄（与 method/patient/absorb 同档），英语 line 另含日耳曼 līn- 一股（cache 原文，已在 irregularities 标 needs-review）；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-43',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-07',
  note:
    'D15 M4 wave-7 组起草：centr/mer/cor/capit/line；cor 为证据封锁换根顶替 soma（record = re+cor 真 cor，corrode 噪声已剔除），mer 与已落盘 merge 异源不互列，capit 的 decapitation 池内顶替 capitulation，centr 的 central/concentrate 与 line 的 outline 为已登记 Claude 补词。',
};
