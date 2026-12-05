import type {
  BatchDraft,
  DraftCloze,
  DraftClozeNote,
  DraftGroup,
  DraftRootMemory,
  DraftWord,
} from '../../scripts/draft-types';

/**
 * D15 M4 wave-5 组草稿 group-32：
 * st-stand（sto / statuere / status 站立·立定）· cad（cado / casus 坠落·跌倒）·
 * sali（salio / saltus 腾跃·跳起）· rot（rota / rotāre 车轮·旋转）·
 * ba（βαίνω / βατός / βάσις 踏步·行走）。
 *
 * 硬边界（本组核心）：
 * - 同形异义红线：本组 st-stand（Latin sto/statuere/status 站立·立定）与
 *   group-31 的 st（Greek ἵστημι 扶起·竖立）词面同为 st-，但分属不同组、不同根——
 *   本组 lemma 一律回指 'sto / statuere / status'，coreImage 一律「站立·立定」，
 *   不与 group-31 的 st 互列 cognates、不串 lemma。
 * - sali = 腾跃·跳起：机械池仅 salient / salience 2 词，缺口 3 词
 *   （resilient / exult / assault）为 claude-fallback，台账 FALLBACK_ROOTS 已登记
 *   （依 originForm salio/saltus 补，英语读音 + 英文 Etymology 审计 PASS）；
 *   五词共 sal- 一跳，方向决定词义：跳出→显著，弹回→韧性，跃起→狂喜，扑上→袭击。
 * - ba = 踏步·行走：**本根是 trunc 证据封锁根的接替根**（第 8 个证据封锁根——
 *   trunc 家族仅 4 词可读 English /.../ IPA，第 5 词 13 候选逐一审计全部无英语读音），
 *   台账波次注记（selected.ts 头注 wave-5 段）与本组 note 均已注明，不得回流 fillable。
 * - rot：cache 对 rotunda 只给出 rotunda < rotundus「round」，未写明 rotundus 与
 *   rota 的派生关系；台账将其归入 rota/rotāre 家族，本卡按台账起草并在 irregularities
 *   标注该证据缺口，词源比对留证据层。
 *
 * surface / pos / cefr 逐字采用 data/candidates/selected.ts 本组 25 行
 * （lines 1166–1195），pos/cefr 与台账逐词核对相等（闸门只查 surface 覆盖，
 * pos/cefr 等值由父会话独立比对器拦截，此处已自查）。
 * 本文件只含语义层：IPA、词源引文、reviewStatus、verification 由后续证据层与
 * 签署步骤机械补齐；frequencyRank / difficulty 为起草期词频常识估计，无权威源。
 *
 * cognate 合法池 = 已落盘 670 词 ∪ 本组 25 词；本波 30 根全部为无词根，
 * 本组 25 词在已落盘 670 词中均无同根词条，故各词 cognates 只取
 * 本根 5 词内的其余 4 词，不跨根、不跨同形异义族。
 */

// ─────────────────────────── st-stand（sto / statuere / status 站立·立定） ───────────────────────────

const ST_STAND_COGNATES = ['stable', 'station', 'state', 'statue', 'establish'] as const;

const ST_STAND_WORDS: DraftWord[] = [
  {
    surface: 'stable',
    pos: 'adj',
    cefr: 'B2',
    gloss: '稳定的，稳固的',
    decomposition: [
      {
        form: 'stab',
        lemma: 'sto / statuere / status',
        type: 'root',
        lang: 'latin',
        coreImage: '站立·立定',
      },
      { form: 'le', lemma: '-ilis（能够…的形容词尾）', type: 'suffix', lang: 'latin', coreImage: '能够立住的' },
    ],
    morphemeGloss:
      'stab-(拉丁 sta-「站立」，stabilis 的词干) + -le(-ilis 能够…的形容词尾，经古法语 estable 脱落 i)：能够立得住的 → 稳定的、稳固的',
    mnemonic:
      '暴风雨夜把花盆搬进屋，第二天一早你先伸手晃一晃花架——架子纹丝不动，那一“立得住”的感觉，就是 stab(站) + le(能够) 拼出的 stable',
    examples: [
      {
        en: 'The old footbridge felt stable even in the crosswind that shook the valley.',
        zh: '即便山谷里的侧风把人吹得打晃，那座旧步行桥依然显得稳固。',
      },
    ],
    collocations: ['a stable platform', 'stable condition', 'emotionally stable'],
    synonyms: ['steady', 'firm', 'secure'],
    cognates: ST_STAND_COGNATES.filter((s) => s !== 'stable'),
    irregularities: [
      'root-teaching-required：stable 是 sto/statuere/status「站立·立定」根 B2 入口——stab-(sta-「立住」) + -le(-ilis 能够…的) 把“稳定的”还原成“立得住的”，学生由此抓住 sta- 家族“立”的意象，再进 station(站台) / state(国·状态) / statue(立像) / establish(使之立定) 就有共同抓手。',
      '同形/多义划界：英语 stable 另有名词义“马厩”（a horse stable），词源同为 stabulum「立定之处」；本台账 pos=adj，取形容词“稳定的、稳固的”义，名词马厩义作次常用义。',
      '词干注记：cache 首段引文为名词 stable < stabulum（马厩义 Etymology 1）；本卡形容词义走 stabilis 一支（stā- + -bilis 能够站立的），经古法语 estable 进入英语，拉丁 -ilis 中的 i 在法语脱落，故拆解 suffix 取 -le。',
    ],
    frequencyRank: 2600,
    difficulty: 2,
  },
  {
    surface: 'station',
    pos: 'n',
    cefr: 'A2',
    gloss: '车站，站点；局，所',
    decomposition: [
      {
        form: 'sta',
        lemma: 'sto / statuere / status',
        type: 'root',
        lang: 'latin',
        coreImage: '站立·立定',
      },
      { form: 'tion', lemma: '-tiō（行为·处所名词尾）', type: 'suffix', lang: 'latin', coreImage: '立定之处' },
    ],
    morphemeGloss:
      'sta-(站立) + -tion(-tiō 名词尾：…的行为、…的处所)：人或车立定停靠的那个点 → 车站、站点；某项职能立定的处所 → 局、所',
    mnemonic:
      '列车进站时“哐当”一声停稳，全车人同时起身——那一声之后所有人与车都 sta(立住) 了，这个立定点就是 station',
    examples: [
      {
        en: 'We waited at the station for an hour before the delayed train finally pulled in.',
        zh: '我们在车站等了一个小时，晚点的列车才终于进站。',
      },
    ],
    collocations: ['at the station', 'a police station', 'space station'],
    synonyms: ['stop', 'depot', 'terminal'],
    cognates: ST_STAND_COGNATES.filter((s) => s !== 'station'),
    irregularities: [
      'root-teaching-required：station 是 sto「站立」根 A2 入口——sta-(站立) + -tion(-tiō 处所名词) 把“车站、站点”还原成“人或车立定停靠之处”，学生由此看到 sta- 不只表示“站着”，还生成“站、台、局”这类“立定的点”，再进 state / statue / establish / stable 就有共同抓手。',
      '词源引文：station < 拉丁 stātiō，cache 原文明写 standing, post, job, position，且注明 cognate with Greek ἵστημι、στάσις 与古英语 standan（whence stand）——与“立定”义直接对齐。',
      '多义注记：station 还可指“电台、局、所”（radio station / police station / fire station），同为“某项职能立定的处所”；本台账 pos=n，车站与局所两义均属名词主干。',
    ],
    frequencyRank: 650,
    difficulty: 1,
  },
  {
    surface: 'state',
    pos: 'n',
    cefr: 'A2',
    gloss: '国家，州；状态，状况',
    decomposition: [
      {
        form: 'sta',
        lemma: 'sto / statuere / status',
        type: 'root',
        lang: 'latin',
        coreImage: '站立·立定',
      },
      { form: 'te', lemma: '-tus（过去分词状态名词尾）', type: 'suffix', lang: 'latin', coreImage: '立成的状态' },
    ],
    morphemeGloss:
      'sta-(站立) + -te(-tus 过去分词名词尾，拉丁 stātus)：站立呈现出来的姿态、局面 → 国家、州；状态、状况',
    mnemonic:
      '谈判桌上各方把条件摊开、立场“站”定，僵局才第一次成形——那个由一堆立住的立场搭起来的格局，就是 state',
    examples: [
      {
        en: 'The small state relies on a single dam for most of its electricity.',
        zh: '这个小国大部分电力都靠一座水坝供应。',
      },
    ],
    collocations: ['a sovereign state', 'in a state of shock', 'state of mind'],
    synonyms: ['nation', 'condition'],
    cognates: ST_STAND_COGNATES.filter((s) => s !== 'state'),
    irregularities: [
      'root-teaching-required：state 是 sto「站立」根 A2 入口——sta-(站立) + -te(-tus 状态名词) 把“国家、状态”还原成“站立呈现出来的姿态、局面”，学生由此理解 state 为什么既指“状态”又指“国家（一种立起来的政体局面）”，再进 station / statue / establish / stable 就有共同抓手。',
      '词源引文：state < 中古英语 stat < 古法语 estat < 拉丁 stātus，cache 原文明写 manner of standing, attitude, position，并注明由拉丁 stō/stāre「to stand」而来；“polity（政体）”义在 14 世纪发展出来。',
      '多义注记：state 常用三义——国家/州（a sovereign state）、状态（in a state of shock）、动词“陈述”（state your name）；本台账 pos=n，取“国家、州；状态、状况”两主义，动词“陈述”为同形次常用动词义。',
    ],
    frequencyRank: 350,
    difficulty: 1,
  },
  {
    surface: 'statue',
    pos: 'n',
    cefr: 'A2',
    gloss: '雕像，塑像',
    decomposition: [
      {
        form: 'statu',
        lemma: 'sto / statuere / status',
        type: 'root',
        lang: 'latin',
        coreImage: '站立·立定',
      },
      { form: 'e', lemma: '-a（statua 阴性名词尾，经古法语 -e）', type: 'suffix', lang: 'latin', coreImage: '被竖立的造像' },
    ],
    morphemeGloss:
      'statu-(statuere「竖立」，sto 的派生动词) + -e(-a 阴性名词尾，拉丁 statua 经古法语)：被竖立起来的东西 → 雕像、塑像',
    mnemonic:
      '游客在广场中央停下拍照，镜头里那尊被基座托起、一动不动站了百年的人像——被 statu(竖) 起来供人瞻仰的，就是 statue',
    examples: [
      {
        en: 'A bronze statue of the town’s founder stands in the middle of the square.',
        zh: '一尊镇创始人的青铜像立在广场中央。',
      },
    ],
    collocations: ['bronze statue', 'erect a statue', 'the Statue of Liberty'],
    synonyms: ['sculpture', 'figure', 'monument'],
    cognates: ST_STAND_COGNATES.filter((s) => s !== 'statue'),
    irregularities: [
      'root-teaching-required：statue 是 sto/statuere「竖立」根 A2 入口——statu-(statuere「竖立起来」) + -e(-a 名词尾) 把“雕像”还原成“被竖立起来的东西”，学生由此抓住“雕像 = 一尊立着的人像”，再进 establish(使之立定) / station / state / stable 就有共同抓手。',
      '词源引文：statue < 古法语 statue < 拉丁 statua，cache 原文明写 derived from statuō「set up or erect（竖立）」——与“立”的意象直接对齐。',
      '形近辨析：statue(雕像) 与 statuette(小雕像) 同出 statuō；与 status(状态) 形近而层级不同（一为实物、一为抽象），教学勿混。',
    ],
    frequencyRank: 4200,
    difficulty: 1,
  },
  {
    surface: 'establish',
    pos: 'v',
    cefr: 'B2',
    gloss: '建立，创立；确立，使稳固',
    decomposition: [
      { form: 'es', lemma: 'es-（ex-「出·使…」经古法语）', type: 'prefix', lang: 'french', coreImage: '使…立定' },
      {
        form: 'tabl',
        lemma: 'sto / statuere / status',
        type: 'root',
        lang: 'latin',
        coreImage: '站立·立定',
      },
      { form: 'ish', lemma: '-īre（stabīlīre 使动词尾）', type: 'suffix', lang: 'latin', coreImage: '使之立定' },
    ],
    morphemeGloss:
      'es-(ex-「使…」，经古法语 es-) + tabl(stab-「立住」，stabilīre 词干经古法语 establir 弱化) + ish(-īre 使动词尾)：使某物立定下来 → 建立、创立；确立、使稳固',
    mnemonic:
      '新校长上任第一周就把校训刻上门楣、把预算与课表全部定稿——她要的不是热闹，是让一切 est(立) 定，这个动作就是 establish',
    examples: [
      {
        en: 'The university plans to establish a marine biology lab on the remote island.',
        zh: '这所大学打算在那座偏远海岛上建立一个海洋生物学实验室。',
      },
    ],
    collocations: ['establish a school', 'establish a record', 'a well-established firm'],
    synonyms: ['found', 'set up', 'institute'],
    cognates: ST_STAND_COGNATES.filter((s) => s !== 'establish'),
    irregularities: [
      'root-teaching-required：establish 是 sto「站立」根 B2 动词入口——es-(ex- 使…，经古法语 es-) + tabl(stab-「立住」词干经古法语 establir 弱化) + ish(-īre 使动词尾) 把“建立、确立”还原成“使某物立定下来”，学生由此抓住 establish = 使之站住，再进 stable(立得住的) / station / state / statue 就有共同抓手。',
      '词源引文：establish < 中古英语 establissen < 古法语 establir < 拉丁 stabilīre，cache 原文注明 stabilīre 源自 stabilis「firm, steady, stable（稳固的）」——“使稳固”即“使之立定”。',
      '词干注记：拉丁 stabil- 进入古法语 establir 时中间的 i 脱落，故英语词面为 tabl-；拆解 root form 取 tabl，lemma 回指冻结 originForm sto / statuere / status。用法上 establish 为及物动词（establish a school / establish a record），名词 establishment、形容词 established(既成的)。',
    ],
    frequencyRank: 1600,
    difficulty: 2,
  },
];

const ST_STAND_CLOZE: DraftCloze[] = [
  {
    wordId: 'stable',
    sentence: 'After the weld cooled, the shelf felt ____ enough to hold the printer.',
  },
  {
    wordId: 'station',
    sentence: 'The mountain rescue team set up a temporary ____ near the collapsed bridge.',
  },
  {
    wordId: 'state',
    sentence: 'The treaty obliges each ____ to report its emissions annually.',
  },
  {
    wordId: 'statue',
    sentence: 'Tourists gather at dusk to watch the lights come on around the bronze ____.',
  },
  {
    wordId: 'establish',
    sentence: 'The city plans to ____ a public fund to restore the old aqueduct.',
  },
];

const ST_STAND_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'stable',
    translation: '焊口冷却后，那块搁板稳得足以托住打印机。',
    explanation:
      'felt ____ enough to hold the printer 中空位在系动词 felt 之后作形容词，enough to hold 说明它要能承重而不晃动；stab-(站立，sta-) + -le(-ilis 能够…) 即“立得住的”，故选 stable；station 与 statue 是名词、establish 是动词，词性都不合 felt 之后的形容词位，state 虽为名词却不能承接 enough to hold 所需的“稳固”义。',
  },
  {
    wordId: 'station',
    translation: '山地救援队在塌方的桥边设立了一个临时站点。',
    explanation:
      'set up a temporary ____ near the collapsed bridge 中空位是 set up a temporary 之后的单数名词，救援队在桥边“设立”的是一个停靠、值守的据点；sta-(站立) + -tion(-tiō 处所名词) 即“立定停靠之处”，故选 station；state 是国家或状态、不会被“设立”在桥边，statue 是雕像，establish 是动词，stable 是形容词，词性与语义都不合。',
  },
  {
    wordId: 'state',
    translation: '该条约要求每个国家每年报告其排放量。',
    explanation:
      'each ____ to report its emissions 中空位作 to report 的逻辑主语、由 each 修饰，且与 treaty(条约) 搭配，说明它是条约的缔约方——一个政治实体；sta-(站立成局) + -te(-tus 状态名词) 即“立成的政体局面”，故选 state；station 是地点、statue 是雕像、establish 是动词、stable 是形容词，都不能作为条约主体。',
  },
  {
    wordId: 'statue',
    translation: '游客们傍晚聚拢过来，看灯光次第照亮那尊青铜像。',
    explanation:
      'watch the lights come on around the bronze ____ 中空位被 bronze(青铜) 修饰、且在公共空间被灯光环绕，说明它是一件立在户外的金属造像；statu-(statuere 竖立) + -e(-a 名词尾) 即“被竖立起来的东西”，故选 statue；state 是国家或状态、station 是车站、establish 是动词、stable 是形容词，都不是可被青铜浇铸、被灯光打亮的实物。',
  },
  {
    wordId: 'establish',
    translation: '该市计划设立一项公共基金，用于修复那条古老的引水渠。',
    explanation:
      'plans to ____ a public fund 中空位在 to 之后、a public fund 之前，要求一个带宾语的及物动词原形，语义是“把基金创立起来”；es-(使…) + tabl(立住) + ish(使动词尾) 即“使之立定”，故选 establish；station / state / statue / stable 均非动词，无法接在 to 之后带宾语。',
  },
];

const ST_STAND_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '立得住',
      gloss: 'stāre + -bilis：能够立住、不晃动',
      hook: '暴风雨后伸手晃花架，架子纹丝不动',
      words: ['stable'],
    },
    {
      sense: '立定的点',
      gloss: 'stātiō：人或车立定停靠之处',
      hook: '列车进站那一声停稳',
      words: ['station'],
    },
    {
      sense: '立成的局面',
      gloss: 'stātus：站立呈现的姿态、局面',
      hook: '谈判桌上各方立场站定后成形的格局',
      words: ['state'],
    },
    {
      sense: '被竖立的造像',
      gloss: 'statuō：set up or erect，竖立起来的东西',
      hook: '广场中央被基座托起的铜像',
      words: ['statue'],
    },
    {
      sense: '使之立定',
      gloss: 'stabilīre：使稳固、使立定',
      hook: '新校长第一周就把校训与预算全部定稿',
      words: ['establish'],
    },
  ],
  memoryHook:
    'sto / statuere / status「站立·立定」：先有 stable(立得住)，再有 station(立定的一个点)，立成 state(国与势)，立成 statue(一尊像)，最后 establish(使之立定)——五词都在做同一件事：把什么立住。',
  analogies: [
    'station 与 statue 都是 sta- 的“立”：一个是人车停靠的立定点，一个是被竖立起来供人瞻仰的立像，一动一静地立。',
    'state 与 stable 是 sta- 的“局面”与“质地”：state 是立成的国与势，stable 是立得住的稳。',
    'state 与 establish 是 sta- 的名词结果与动词动作：state 是“立成了什么”，establish 是“去把它立起来”。',
  ],
};

// ─────────────────────────── cad（cado / casus 坠落·跌倒） ───────────────────────────

const CAD_COGNATES = ['cascade', 'cadence', 'cadenza', 'decadence', 'cadaver'] as const;

const CAD_WORDS: DraftWord[] = [
  {
    surface: 'cascade',
    pos: 'n',
    cefr: 'B2',
    gloss: '瀑布；（接连发生的）连锁反应',
    decomposition: [
      {
        form: 'casc',
        lemma: 'cado / casus',
        type: 'root',
        lang: 'latin',
        coreImage: '坠落·跌倒',
      },
      { form: 'ade', lemma: '-āta（动作结果名词尾，经法语 -ade）', type: 'suffix', lang: 'latin', coreImage: '落下形成之物' },
    ],
    morphemeGloss:
      'casc-(拉丁 cad-「落」经意大利语 cascare 软化为 casc-) + ade(-āta 动作结果名词，经法语 -ade)：一重重落下去的东西 → 瀑布；接二连三落下的事物 → 连锁反应',
    mnemonic:
      '山涧先跌过一块岩石，再砸上下一块，水声一层压一层——cad(落) 反复叠起来的那道水帘，就是 cascade',
    examples: [
      {
        en: 'Rain all night turned the creek into a white cascade that could be heard from the road.',
        zh: '下了一整夜的雨，小溪变成一道白色瀑布，站在路上都能听见。',
      },
    ],
    collocations: ['a waterfall cascade', 'a cascade of complaints', 'hair falling in cascades'],
    synonyms: ['waterfall', 'cataract', 'chain reaction'],
    cognates: CAD_COGNATES.filter((s) => s !== 'cascade'),
    irregularities: [
      'root-teaching-required：cascade 是 cado/casus「坠落」根 B2 入口——casc-(cad- 落，经意大利语 cascare 软化) + ade(-āta 结果名词) 把“瀑布、连锁反应”还原成“一重重落下去的东西”，学生由此抓住 cad- = 落，再进 cadence(语调起落) / decadence(坠落→衰颓) / cadaver(落下之物→尸体) 就有共同抓手。',
      '词源引文：cascade < 意大利语 cascata < cascare「to fall」< 拉丁 cadere，cache 原文明写 cascata, from cascare「to fall」, derived from Latin cadō——与“落”直接对齐。',
      '词干注记：拉丁 cad- 进入意大利语后接 a 软化为 casc-(cascare)，再经 cascata / 法语 cascade 进入英语，故拆解 root form 取 casc，lemma 回指 cado / casus。',
    ],
    frequencyRank: 6800,
    difficulty: 2,
  },
  {
    surface: 'cadence',
    pos: 'n',
    cefr: 'C1',
    gloss: '节奏，韵律；语调的起落',
    decomposition: [
      {
        form: 'cad',
        lemma: 'cado / casus',
        type: 'root',
        lang: 'latin',
        coreImage: '坠落·跌倒',
      },
      { form: 'ence', lemma: '-entia（抽象名词尾）', type: 'suffix', lang: 'latin', coreImage: '起落的状态' },
    ],
    morphemeGloss:
      'cad-(落下、停止) + -ence(-entia 抽象名词，拉丁 cadentia「a falling」)：语句起落并收住的节奏 → 节奏、韵律；语调的起落',
    mnemonic:
      '演讲者说到关键句前忽然放慢、停半拍，听众的笔记才跟得上——那个把话“落下去”的节拍，就是 cadence',
    examples: [
      {
        en: 'The speaker slowed her cadence whenever she reached a number the audience had to remember.',
        zh: '每当讲到听众需要记住的数字，她就把语速的起落放慢。',
      },
    ],
    collocations: ['a steady cadence', 'the cadence of speech', 'a falling cadence'],
    synonyms: ['rhythm', 'tempo', 'intonation'],
    cognates: CAD_COGNATES.filter((s) => s !== 'cadence'),
    irregularities: [
      '词源引文：cadence < 古法语 cadence < 意大利语 cadenza「conclusion of a phrase of music」< 拉丁 *cadentia，cache 原文明写 lit=a falling，cadēns 是 cadō「to fall, to cease」的现在分词——“落下、停住”即乐句的收束。',
      '术语边界：cadence 指“语流中起落与收束的节奏”（诗歌韵律、音乐乐句、演讲语调），核心是起落与停顿，不是均匀的 beat(节拍)；与 cadenza 区分：cadence 是通用术语，cadenza 是协奏曲中独奏者脱离乐队的华彩段。',
      '同源辨析：cadence 与 cadenza 同出拉丁 cadentia，英语里 cadence 走古法语、cadenza 走意大利语原形；cache 注明二者与 chance 拼写相近易混（dbt cadence/chance），教学按词源分家。',
    ],
    frequencyRank: 12000,
    difficulty: 2,
  },
  {
    surface: 'cadenza',
    pos: 'n',
    cefr: 'C2',
    gloss: '华彩段（协奏曲中独奏者自由发挥的乐段）',
    decomposition: [
      {
        form: 'cad',
        lemma: 'cado / casus',
        type: 'root',
        lang: 'latin',
        coreImage: '坠落·跌倒',
      },
      { form: 'enza', lemma: '-entia（意大利语 -enza 抽象名词尾）', type: 'suffix', lang: 'latin', coreImage: '收束的状态' },
    ],
    morphemeGloss:
      'cad-(落下、收束) + -enza(意大利语 -entia 抽象名词尾)：乐句收束处的那一段 → 华彩段',
    mnemonic:
      '协奏曲末尾乐队全体停下，独奏者一个人在台上自由炫技——那是 cad(收束) 之前被单独拉出来的一段，就是 cadenza',
    examples: [
      {
        en: 'The pianist used the cadenza to weave in a folk tune her grandmother used to sing.',
        zh: '钢琴家在华彩段里编入了一支祖母常唱的民谣。',
      },
    ],
    collocations: ['the closing cadenza', 'improvise a cadenza', 'a concerto cadenza'],
    synonyms: ['virtuoso passage', 'improvised flourish'],
    cognates: CAD_COGNATES.filter((s) => s !== 'cadenza'),
    irregularities: [
      '词源引文：cadenza 借自意大利语 cadenza < 拉丁 cadentia，cache 原文给出 bor+ from Italian cadenza 的借用链，与 cadence 同源。',
      '术语边界：cadenza 特指协奏曲中乐队停下、独奏者脱离总谱自由发挥的华彩段（多在乐章结尾）；cadence 则是任何语流或乐句的“收束节奏”，范围更宽。意大利语原义即“乐句的结束”，华彩段正落在结束处。',
      '拼写辨析：cadenza 与 cadence 仅差 -za/-ce，教学按“意大利语原形 vs 法语借形”记；cache 同时提示与 chance 拼写相近（dbt cadence/chance），勿混。',
    ],
    frequencyRank: 25000,
    difficulty: 3,
  },
  {
    surface: 'decadence',
    pos: 'n',
    cefr: 'C1',
    gloss: '衰颓，颓废；道德或文化的腐化',
    decomposition: [
      { form: 'de', lemma: 'de-（向下；从）', type: 'prefix', lang: 'latin', coreImage: '向下·坠落' },
      {
        form: 'cad',
        lemma: 'cado / casus',
        type: 'root',
        lang: 'latin',
        coreImage: '坠落·跌倒',
      },
      { form: 'ence', lemma: '-entia（抽象名词尾）', type: 'suffix', lang: 'latin', coreImage: '下坠的状态' },
    ],
    morphemeGloss:
      'de-(向下) + cad(落下) + -ence(-entia 抽象名词)：一路向下坠的状态 → 衰颓、颓废；道德或文化的腐化',
    mnemonic:
      '老宅院先是墙皮脱落，再是屋顶漏雨，最后连门牌都歪了——de(往下) 压着 cad(落) 一步步塌下去的样子，就是 decadence',
    examples: [
      {
        en: 'The abandoned ballroom, with its cracked mirrors and dusty chandeliers, spoke of long decadence.',
        zh: '那间废弃的舞厅里镜面开裂、吊灯蒙尘，处处透着经年累月的颓败。',
      },
    ],
    collocations: ['moral decadence', 'the decadence of the court', 'cultural decadence'],
    synonyms: ['decline', 'decay', 'degeneracy'],
    cognates: CAD_COGNATES.filter((s) => s !== 'decadence'),
    irregularities: [
      '词源引文：decadence < 中世纪拉丁 decadentia「act of decaying, decay」< *decadere，cache 原文完整给出 dē-(down; from) + cadere（cadō「to fall, fall out; to decay」）的拆分——“一路下坠”即衰颓。',
      '术语边界：decadence 多指道德、文化、生活方式上的颓废奢靡（the decadence of the late empire），比单纯 decline 多一层“沉溺于享乐而自甘下坠”的色彩；decay 更偏自然朽坏，不含主动享乐义。',
      '构词注记：词面 decadence = de + cad + ence，root cad 两侧各有词素，拆解恰好保留 1 个 root 词素，de- 的方向（向下）是本词与 cadence(起落) 的分水岭。',
    ],
    frequencyRank: 16000,
    difficulty: 2,
  },
  {
    surface: 'cadaver',
    pos: 'n',
    cefr: 'C1',
    gloss: '尸体（解剖、法医学用语）',
    decomposition: [
      {
        form: 'cad',
        lemma: 'cado / casus',
        type: 'root',
        lang: 'latin',
        coreImage: '坠落·跌倒',
      },
      { form: 'aver', lemma: '-āver（cadāver 名词尾）', type: 'suffix', lang: 'latin', coreImage: '落下之物' },
    ],
    morphemeGloss:
      'cad-(落下；cadāver「落下之物」) + -aver(拉丁 -āver 名词尾)：落到解剖台上的那具躯体 → 尸体',
    mnemonic:
      '解剖课开始前，教授掀开白布、让学生先说出能看到的骨性标志——躺在台上的那具供教学用的遗体，就是 cadaver',
    examples: [
      {
        en: 'Before the first incision, the professor asked each student to name the landmarks visible on the cadaver.',
        zh: '下第一刀之前，教授让每位学生先说出尸体上可见的解剖标志。',
      },
    ],
    collocations: ['a cadaver lab', 'donate the body as a cadaver', 'cadaver study'],
    synonyms: ['corpse', 'body'],
    cognates: CAD_COGNATES.filter((s) => s !== 'cadaver'),
    irregularities: [
      '词源链：cache 原文仅给出中古英语 cadaver < 拉丁 cadāver 的借用链，未给出 cadāver 与 cadō 的派生说明；本卡 root 归属依台账与冻结 originForm cado/casus，拆解串讲按“cad(落下之物)”作教学口径，词源比对留证据层，不作超出引文的断言。',
      '术语边界：cadaver 是解剖学、法医学正式用语，比 corpse 更书面、更技术化（a cadaver lab 解剖实验室、cadaver study 尸体研究）；医疗语境也用 deceased、body 等委婉说法，教学按台账 C1 术语层级处理。',
      '拼写辨析：cadaver 与 cadence / cadenza 同 cad- 而义分三向（落下之物 / 语流收束 / 华彩段），cache 提示 cadence 与 chance 拼写相近，教学按“落下去的三副面孔”分家。',
    ],
    frequencyRank: 22000,
    difficulty: 2,
  },
];

const CAD_CLOZE: DraftCloze[] = [
  {
    wordId: 'cascade',
    sentence: 'Meltwater turned the narrow gorge into a thundering ____ in early spring.',
  },
  {
    wordId: 'cadence',
    sentence: 'The rowing coach counted the crew’s steady ____ as they passed the pier.',
  },
  {
    wordId: 'cadenza',
    sentence: 'The soloist seized the ____ to improvise a passage no one had heard before.',
  },
  {
    wordId: 'decadence',
    sentence: 'Historians blame the court’s conspicuous ____ for the dynasty’s slow decline.',
  },
  {
    wordId: 'cadaver',
    sentence: 'The medical students leaned closer as the professor described what the ____ revealed.',
  },
];

const CAD_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'cascade',
    translation: '融雪把狭窄的峡谷变成一道轰鸣的瀑布，在早春时节。',
    explanation:
      'turned the narrow gorge into a thundering ____ 中空位被 thundering(轰鸣的) 修饰且作 into 的宾语，描述山涧在峡谷中跌落形成的水景；casc-(cad- 落，意大利语软化) + ade(-āta 结果名词) 即“层层落下的水”，故选 cascade；cadence 与 cadenza 指声音的起落收束而非水景，decadence 指衰颓的过程，cadaver 是尸体，都不能被 thundering 形容成峡谷中的水体。',
  },
  {
    wordId: 'cadence',
    translation: '赛艇教练在他们驶过码头时数着队员稳定的划桨节拍。',
    explanation:
      'counted the crew’s steady ____ 中空位被 steady 修饰且可被教练“数”，说的是划桨动作反复起落的节拍；cad-(落下) + -ence(-entia 抽象名词) 即“起落收住的节奏”，故选 cadence；cadenza 是协奏曲独奏华彩段、不能被船员重复“数”，cascade 是瀑布，decadence 是颓废，cadaver 是尸体，都与划桨节拍无关。',
  },
  {
    wordId: 'cadenza',
    translation: '独奏者抓住华彩段，即兴奏出一段谁也没听过的旋律。',
    explanation:
      'The soloist seized the ____ to improvise 中空位作 seized 的宾语，soloist(独奏者) 与 improvise(即兴) 共同指向协奏曲中乐队停下、独奏者自由发挥的那一段；cad-(收束) + -enza(意大利语 -entia) 即“乐句收束处的独奏段”，故选 cadenza；cadence 是通用的节奏收束概念而非可被“抓住”的独奏段落，cascade 是瀑布，decadence 是颓废，cadaver 是尸体，语义都不合。',
  },
  {
    wordId: 'decadence',
    translation: '历史学家把王朝的缓慢衰落归咎于宫廷那种显眼的颓废。',
    explanation:
      'blame the court’s conspicuous ____ for the dynasty’s slow decline 中空位被 the court’s 修饰、且与 slow decline 构成因果，说的是宫廷道德与生活方式的腐化；de-(向下) + cad(落) + -ence(状态名词) 即“一路下坠的颓废”，故选 decadence；cadence 是节奏、cascade 是瀑布、cadenza 是华彩段，都与王朝衰落无因果关系，cadaver 是尸体，不能作为 slow decline 的原因。',
  },
  {
    wordId: 'cadaver',
    translation: '教授讲解那具尸体所揭示的结构时，医学生们凑得更近了。',
    explanation:
      'the professor described what the ____ revealed 中空位作 described 的宾语从句主语，medical students 与 professor 共同构成解剖课场景，说明它是一具供教学观察的遗体；cad-(落下之物) + -aver(-āver 名词尾) 即“解剖台上的尸体”，故选 cadaver；cascade 是瀑布，cadence 与 cadenza 是声音节奏，decadence 是颓废，都不是能在课上 reveal(揭示) 身体结构的对象。',
  },
];

const CAD_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '层层落下',
      gloss: 'cad- 经意大利语 casc-：水一重重跌落',
      hook: '山涧跌过三块岩石叠成白练',
      words: ['cascade'],
    },
    {
      sense: '语流收束',
      gloss: 'cadentia「a falling」：语句乐句起落并收住',
      hook: '演讲者在关键句前放慢停半拍',
      words: ['cadence', 'cadenza'],
    },
    {
      sense: '一路下坠',
      gloss: 'de- + cad：道德与文化的腐化衰颓',
      hook: '老宅院墙皮、屋顶、门牌依次塌下去',
      words: ['decadence'],
    },
    {
      sense: '落下之物',
      gloss: 'cadāver：解剖台上的躯体',
      hook: '解剖课上白布下的那具标本',
      words: ['cadaver'],
    },
  ],
  memoryHook:
    'cado / casus「坠落·跌倒」：cascade 是水一重重落下，cadence 与 cadenza 是语句乐句落下去收住，decadence 是 de- 压着 cad 一路往下坠成颓废，cadaver 是“落下之物”——五词都听见了同一声“坠落”。',
  analogies: [
    'cadence 与 cadenza：前者是任何句子或乐句的“落拍收束”，后者是协奏曲里独奏者在收束前跳出的华彩；一个是落，一个是落之前的纵身。',
    'cascade 与 decadence：cascade 是水一层层落下，看得见也听得见；decadence 是德行一层层落下，看不见却拖着整个王朝往下走。',
    'cadence 与 cadaver：同 cad- 而一虚一实——cadence 是声音的起落，cadaver 是落到台上的身体。',
  ],
};

// ─────────────────────────── sali（salio / saltus 腾跃·跳起） ───────────────────────────

const SALI_COGNATES = ['salient', 'salience', 'resilient', 'exult', 'assault'] as const;

const SALI_WORDS: DraftWord[] = [
  {
    surface: 'salient',
    pos: 'adj',
    cefr: 'C1',
    gloss: '显著的，突出的',
    decomposition: [
      {
        form: 'sali',
        lemma: 'salio / saltus',
        type: 'root',
        lang: 'latin',
        coreImage: '腾跃·跳起',
      },
      { form: 'ent', lemma: '-ēns（现在分词形容词尾）', type: 'suffix', lang: 'latin', coreImage: '正在跃起的' },
    ],
    morphemeGloss:
      'sal-(salio 腾跃) + -ient(现在分词 -iēns 形容词化，词面 sali + ent)：像跳出来一样显眼的 → 显著的、突出的',
    mnemonic:
      '人群里唯独那个跳起来挥手的人最先被看见——sal(跳) 出人头地的那一点，就是 salient',
    examples: [
      {
        en: 'She skipped the background and went straight to the two salient problems blocking the launch.',
        zh: '她略过背景铺垫，直接讲阻碍发布的两个突出问题。',
      },
    ],
    collocations: ['the salient points', 'salient features', 'a salient objection'],
    synonyms: ['prominent', 'notable', 'conspicuous'],
    cognates: SALI_COGNATES.filter((s) => s !== 'salient'),
    irregularities: [
      '词源引文：salient < 拉丁 salientem（saliēns「springing, leaping」，saliō「leap, spring」现在分词的宾格），cache 原文还写明“prominent”义来自 punctum saliēns（亚里士多德指胚心“似乎已在动”的一点）的仿译——“跳出来”即显著。',
      '术语边界：salient 作形容词指“突出的、显著的”（the salient points），也保留纹章学“跃立的”与“向外凸出的”本义；名词“要点”通常以复数 the salients 出现，单数少见。',
      '形近辨析：salient(显著的) 与 resilient(有韧性的) 共 sal- 但方向不同——salient 向前跳出被人看见，resilient 向后弹回摔不坏；勿因词面相近而串义。',
    ],
    frequencyRank: 14000,
    difficulty: 2,
  },
  {
    surface: 'salience',
    pos: 'n',
    cefr: 'C2',
    gloss: '显著性，突出性；受关注的程度',
    decomposition: [
      {
        form: 'sali',
        lemma: 'salio / saltus',
        type: 'root',
        lang: 'latin',
        coreImage: '腾跃·跳起',
      },
      { form: 'ence', lemma: '-entia（抽象名词尾）', type: 'suffix', lang: 'latin', coreImage: '跳出的显著' },
    ],
    morphemeGloss:
      'sal-(腾跃、跳出) + -ience(-entia 抽象名词，词面 sali + ence)：跳出来被看见的程度 → 显著性、突出性',
    mnemonic:
      '编辑把一篇旧稿从版面角落提到头版头条，让它 sal(跳) 出来——它在读者眼里突然变重要，这个“跳出来的程度”就是 salience',
    examples: [
      {
        en: 'The film gave new salience to a conflict most viewers had assumed was settled.',
        zh: '这部电影让一场多数观众以为早已平息的冲突重新凸显出来。',
      },
    ],
    collocations: ['gain salience', 'the salience of the issue', 'rising salience'],
    synonyms: ['prominence', 'noticeability', 'importance'],
    cognates: SALI_COGNATES.filter((s) => s !== 'salience'),
    irregularities: [
      '词源引文：salience < 拉丁 saliēns（alt saliēns, salientis），cache 原文注明 whence -ence，源自 saliō——与 salient 同出一跳，只差词性。',
      '形近辨析：salience 是名词“显著性、突出性”（the salience of the issue），salient 是形容词“显著的”，resilient 是“有韧性的”（re- + saliō 弹回）；三者共 sal- 但 re- 一支走“弹回”义，不作“突出”讲。',
      '用法注记：salience 多以抽象不可数出现（gain salience / the salience of），指“某事物在一组事物中跳出来的程度”；与其说“很 salience”不如用形容词 salient，词性分工不可混。',
    ],
    frequencyRank: 40000,
    difficulty: 3,
  },
  {
    surface: 'resilient',
    pos: 'adj',
    cefr: 'C1',
    gloss: '有韧性的，能复原的；适应力强的',
    decomposition: [
      { form: 're', lemma: 're-（回·向后）', type: 'prefix', lang: 'latin', coreImage: '回·向后' },
      {
        form: 'sil',
        lemma: 'salio / saltus',
        type: 'root',
        lang: 'latin',
        coreImage: '腾跃·跳起',
      },
      { form: 'ient', lemma: '-iēns（现在分词形容词尾）', type: 'suffix', lang: 'latin', coreImage: '弹回来的' },
    ],
    morphemeGloss:
      're-(回) + sil(拉丁 saliō 腾跃的 i 干变体 resiliō「弹回」) + -ient(现在分词 -iēns 形容词化)：被弹回来还能再站起的 → 有韧性的、能复原的；适应力强的',
    mnemonic:
      '橡胶球从水泥地砸下去又弹回手里——re(回) + sil(跳) 那一下“弹回来”的劲，就是 resilient',
    examples: [
      {
        en: 'The community proved resilient, rebuilding the pier within a season of the storm.',
        zh: '这个社区展现了韧性，风暴过后一个季度内就把码头重建了起来。',
      },
    ],
    collocations: ['a resilient economy', 'resilient communities', 'emotionally resilient'],
    synonyms: ['tough', 'hardy', 'flexible'],
    cognates: SALI_COGNATES.filter((s) => s !== 'resilient'),
    irregularities: [
      '词源引文：resilient < 拉丁 resiliēns（rebounding，resiliō 的现在分词）< saliō「leap, jump」，cache 原文完整给出 re- 回弹义与 saliō 的派生——“弹回来”即坚韧。',
      'fallback 登记：本词 origin=claude-fallback——机械池仅 salient/salience 2 词，腾跃义池枯竭，缺口 3 词由 Claude 依 originForm salio/saltus 补（resilient = re + salire 弹回→坚韧），台账 FALLBACK_ROOTS 已登记，英语读音 + 英文 Etymology 审计 PASS。',
      '词干注记：saliō 的 i 干在 resiliō 中读作 sil-(a→i 元音交替)，故拆解 root form 取 sil，lemma 回指冻结 originForm salio / saltus；词面 resilient = re + sil + ient，恰好保留 1 个 root 词素。',
    ],
    frequencyRank: 6500,
    difficulty: 2,
  },
  {
    surface: 'exult',
    pos: 'v',
    cefr: 'C1',
    gloss: '欢欣雀跃，狂喜；得意洋洋',
    decomposition: [
      { form: 'ex', lemma: 'ex-（出·向上）', type: 'prefix', lang: 'latin', coreImage: '向外·向上' },
      {
        form: 'ult',
        lemma: 'salio / saltus',
        type: 'root',
        lang: 'latin',
        coreImage: '腾跃·跳起',
      },
    ],
    morphemeGloss:
      'ex-(向外、向上) + ult(拉丁 exsultāre 的反复式词干 sult-，s 进入古法语时脱落)：反复向上跃起 → 欢欣雀跃，狂喜；得意洋洋',
    mnemonic:
      '球队绝杀进球后，替补席上的人全跳起来互相捶背——那股藏不住、一个劲往 ex(上) 蹿的高兴，就是 exult',
    examples: [
      {
        en: 'After the result was announced, supporters began to exult in the streets.',
        zh: '结果公布后，支持者们开始在街头欢呼雀跃。',
      },
    ],
    collocations: ['exult in victory', 'exult at the news', 'secretly exult'],
    synonyms: ['rejoice', 'triumph', 'celebrate'],
    cognates: SALI_COGNATES.filter((s) => s !== 'exult'),
    irregularities: [
      '词源引文：exult < 古法语 exulter < 拉丁 exsultō，cache 原文明写 exsultō 是 exsiliō「jump up」的反复式，而 exsiliō = ex- + saliō「jump, leap」——“反复向上跃”即狂喜。',
      'fallback 登记：本词 origin=claude-fallback——腾跃义池 2 词，缺口 3 词由 Claude 依 originForm salio/saltus 补（exult = exsultare 跃起→狂喜），台账 FALLBACK_ROOTS 登记，英语读音 + 英文 Etymology 审计 PASS。',
      '词形注记：拉丁 exsultāre 进入古法语时词中的 s 脱落（exulter），故英语词面为 exult（ex + ult），拆解 root form 取 ult，lemma 回指 salio / saltus 的反复式 sultāre；这与 assault 保留 sault 同属 sal- 的法语变体，方向不同而已。',
    ],
    frequencyRank: 18000,
    difficulty: 2,
  },
  {
    surface: 'assault',
    pos: 'n',
    cefr: 'B2',
    gloss: '袭击，攻击；（人身）侵犯',
    decomposition: [
      { form: 'as', lemma: 'ad-（向、朝…；双写同化）', type: 'prefix', lang: 'latin', coreImage: '朝向·扑击' },
      {
        form: 'sault',
        lemma: 'salio / saltus',
        type: 'root',
        lang: 'latin',
        coreImage: '腾跃·跳起',
      },
    ],
    morphemeGloss:
      'as-(ad-「朝、向」，双写同化) + sault(法语 saut < 拉丁 saltus「跃」)：朝目标纵身扑上 → 袭击，攻击；（人身）侵犯',
    mnemonic:
      '橄榄球开球瞬间，锋线球员压低重心、朝持球人猛扑过去——as(朝) + sault(跳) 那一记扑击，就是 assault',
    examples: [
      {
        en: 'The senator condemned the op-ed as a shameless assault on the free press.',
        zh: '这位参议员谴责那篇专栏文章是对新闻自由的无耻攻击。',
      },
    ],
    collocations: ['an assault on the fort', 'a physical assault', 'a verbal assault'],
    synonyms: ['attack', 'onslaught', 'offensive'],
    cognates: SALI_COGNATES.filter((s) => s !== 'assault'),
    irregularities: [
      'root-teaching-required：assault 是 salio/saltus「腾跃」根 B2 入口——as-(ad- 朝、向，双写) + sault(法语 saut < 拉丁 saltus「跃」) 把“袭击”还原成“朝目标纵身扑跳上去”，学生由此抓住“袭击 = 纵身扑上”，再进 salient(跳出来→显著) / resilient(弹回→有韧性) / exult(跃起→狂喜) 就有共同抓手。',
      '词源引文：assault < 中古英语 assaut < 古法语 assaut < assalir < 拉丁 assalīre = ad-「at, towards」+ salīre「jump」，cache 原文完整给出 ad- + saliō 的拆分，并注明拼写约 1530 年拉丁化时补回 l（见 assail）。',
      'fallback 登记：本词 origin=claude-fallback——腾跃义池 2 词，缺口 3 词由 Claude 依 originForm 补（assault = ad + saltus 扑上→袭击），台账 FALLBACK_ROOTS 登记，英语读音 + 英文 Etymology 审计 PASS。',
      '词性注记：台账 pos=n，取名词“袭击、攻击”（an assault on the fort）；同形动词 assault（袭击某人）同源，用法更正式且常涉人身攻击，教学按台账名词口径。',
    ],
    frequencyRank: 3200,
    difficulty: 2,
  },
];

const SALI_CLOZE: DraftCloze[] = [
  {
    wordId: 'salient',
    sentence: 'In her report she highlighted the most ____ figures from the first quarter.',
  },
  {
    wordId: 'salience',
    sentence: 'By opening on the drought, the editors raised the river’s ____ among viewers.',
  },
  {
    wordId: 'resilient',
    sentence: 'Even after three false starts, the team remained ____ enough to ship the fix.',
  },
  {
    wordId: 'exult',
    sentence: 'When the last ballot was counted, supporters began to ____ in the square.',
  },
  {
    wordId: 'assault',
    sentence: 'The mayor called the rumors a vicious ____ on the charity’s reputation.',
  },
];

const SALI_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'salient',
    translation: '她在报告里重点标出了第一季度最突出的几个数字。',
    explanation:
      'highlighted the most ____ figures 中空位在 the most 之后修饰 figures，且与 highlighted(突出) 语义呼应，说的是报告里最显眼的那几个数据；sal-(跳) + -ient(现在分词形容词) 即“跳出来显眼的”，故选 salient；salience 是名词不能修饰 figures，resilient 是“有韧性的”与显眼无关，exult 是动词、assault 是名词，词性均不合。',
  },
  {
    wordId: 'salience',
    translation: '编辑们以旱情开场，提升了这条河流在观众心中的受关注程度。',
    explanation:
      'raised the river’s ____ among viewers 中空位被 raised(提升) 支配、且属 the river’s，说的是这场冲突在观众心中受关注的程度；sal-(跳出) + -ience(-entia 抽象名词) 即“被看见的显著程度”，故选 salience；salient 是形容词不能作 raised 的宾语，resilient 指韧性，exult 是动词，assault 是袭击，都不能被“提升关注度”。',
  },
  {
    wordId: 'resilient',
    translation: '即便接连三次失败，团队依然足够坚韧，把修复版做了出来。',
    explanation:
      'remained ____ enough to ship the fix 中空位在 remained 之后作形容词，three false starts(三次失败) 与 enough to ship 对照，说的是团队受挫后仍能恢复并把产品做出来；re-(回) + sil(跳) + -ient(形容词) 即“弹得回来、摔不垮的”，故选 resilient；salient 是“显著的”与扛挫无关，salience 是名词，exult 是“狂喜”不能接 enough to，assault 是“袭击”语义相反。',
  },
  {
    wordId: 'exult',
    translation: '最后一票统计完毕，支持者们便在广场上欢呼雀跃起来。',
    explanation:
      'supporters began to ____ in the square 中空位在 began to 之后作动词原形，the last ballot was counted(最后一票统计完) 是获胜场景；ex-(向上) + ult(sult- 反复跃起) 即“欢跃”，故选 exult；salient 与 salience 是形容词和名词，resilient 是形容词，assault 是名词“袭击”，四个都不能接在 began to 之后表达获胜后的欢呼。',
  },
  {
    wordId: 'assault',
    translation: '市长称那些谣言是对该慈善机构名誉的恶毒攻击。',
    explanation:
      'called the rumors a vicious ____ on the charity’s reputation 中空位被 vicious 修饰、由 a 引导作 called 的宾语补足语，on the charity’s reputation 说明它是一次针对名誉的攻击行为；as-(ad- 朝) + sault(跃) 即“扑上去的攻击”，故选 assault；salient 与 salience 是“显著”义、resilient 是“有韧性”、exult 是“狂喜”，词性与“恶意攻击”的语义都不合。',
  },
];

const SALI_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '跳出·显著',
      gloss: 'saliō 腾跃：跳出来成为显眼的 salient，跳出来的程度 salience',
      hook: '人群里那个跳起来挥手的人',
      words: ['salient', 'salience'],
    },
    {
      sense: '弹回·韧性',
      gloss: 're- + saliō = resiliō：被弹回来还能再站起',
      hook: '橡胶球从水泥地砸下又弹回手里',
      words: ['resilient'],
    },
    {
      sense: '跃起·狂喜',
      gloss: 'ex- + sultāre：反复向上跃起的高兴',
      hook: '绝杀进球后替补席全体跳起来捶背',
      words: ['exult'],
    },
    {
      sense: '扑上·袭击',
      gloss: 'ad- + salīre：朝目标纵身扑跳上去',
      hook: '橄榄球开球时锋线球员的猛扑',
      words: ['assault'],
    },
  ],
  memoryHook:
    'salio / saltus「腾跃·跳起」：跳出来就成了 salient(显著)，弹回来就成了 resilient(有韧性)，跃起来就成了 exult(狂喜)，扑上去就成了 assault(袭击)——sal- 这一跳，方向决定词义。',
  analogies: [
    'salient 与 resilient 是 sal- 的两个方向：salient 向前跳出来“被人看见”，resilient 向后弹回去“摔不坏”。',
    'exult 与 assault 是 sal- 的两种情绪：exult 是为自己跃起，assault 是朝对方扑去。',
    'salience 与 salient 是同一跳的名词与形容词：salient 是“跳出来的那个”，salience 是“跳出来的程度”。',
  ],
};

// ─────────────────────────── rot（rota / rotāre 车轮·旋转） ───────────────────────────

const ROT_COGNATES = ['rotate', 'rotation', 'rotary', 'rotifer', 'rotunda'] as const;

const ROT_WORDS: DraftWord[] = [
  {
    surface: 'rotate',
    pos: 'v',
    cefr: 'B2',
    gloss: '（使）旋转，转动',
    decomposition: [
      {
        form: 'rot',
        lemma: 'rota / rotāre',
        type: 'root',
        lang: 'latin',
        coreImage: '车轮·旋转',
      },
      { form: 'ate', lemma: '-āre（动词化尾；-ātus 完成被动分词）', type: 'suffix', lang: 'latin', coreImage: '转动起来' },
    ],
    morphemeGloss:
      'rot-(rota「车轮」) + -ate(-āre 动词化)：像车轮一样转动 → (使)旋转，转动',
    mnemonic:
      '停车时你伸手把后视镜往里一拧，镜面绕着支点转了半圈——那个让东西绕轴转的动作，就是 rotate',
    examples: [
      {
        en: 'The potter asked the apprentice to rotate the wheel slowly while she trimmed the rim.',
        zh: '陶工让学徒慢慢转动转盘，她则修整碗沿。',
      },
    ],
    collocations: ['rotate the crops', 'rotate the tyres', 'rotate the canvas'],
    synonyms: ['spin', 'turn', 'revolve'],
    cognates: ROT_COGNATES.filter((s) => s !== 'rotate'),
    irregularities: [
      'root-teaching-required：rotate 是 rota/rotāre「车轮·旋转」根 B2 入口——rot(车轮) + ate(-āre 动词化) 把“旋转”还原成“像车轮一样转动”，学生由此抓住 rot- = 车轮/转，再进 rotation(转动) / rotary(旋转式的) / rotifer(轮虫) / rotunda(圆厅) 就有共同抓手。',
      '词源引文：rotate < 拉丁 rotātus（rotō「revolve」的完成被动分词）< rota「wheel」+ -ō（denominative 动词化后缀），cache 原文明写 rota + -ō 的派生，并注明 -ate 兼作动词化与形容词化后缀。',
      '词性注记：台账 pos=v，rotate 取及物/不及物“（使）旋转”（rotate the canvas / the door rotates inward）；拉丁 rotātus 分词形式也是 rotation 与 rotary 的构词基础，三者同干。',
    ],
    frequencyRank: 4800,
    difficulty: 1,
  },
  {
    surface: 'rotation',
    pos: 'n',
    cefr: 'C1',
    gloss: '旋转，转动；轮换',
    decomposition: [
      {
        form: 'rot',
        lemma: 'rota / rotāre',
        type: 'root',
        lang: 'latin',
        coreImage: '车轮·旋转',
      },
      { form: 'ation', lemma: '-ātiō（行为·过程名词尾）', type: 'suffix', lang: 'latin', coreImage: '转动的过程' },
    ],
    morphemeGloss:
      'rot-(旋转) + -ation(-ātiō 行为·过程名词)：转动这件事本身 → 旋转，转动；依次替换 → 轮换',
    mnemonic:
      '体检时护士让你把胳膊平举、再慢慢画一个圈——肩关节完成的那整圈动作，就是 rotation',
    examples: [
      {
        en: 'Doctors recommended a gentle rotation exercise to restore movement in her stiff shoulder.',
        zh: '医生建议做温和的回转练习，以恢复她僵硬肩膀的活动能力。',
      },
    ],
    collocations: ['the rotation of crops', 'in rotation', 'shoulder rotation'],
    synonyms: ['turning', 'gyration', 'spin'],
    cognates: ROT_COGNATES.filter((s) => s !== 'rotation'),
    irregularities: [
      '词源引文：rotation 借自拉丁 rotātiō，cache 原文给出 Borrowed from Latin rotātiō，并注明 surf rotate + -ion——即“rotate 的 -ion 名词化”。',
      '形近辨析：rotation 是“自己绕轴转”（the Earth’s rotation 自转、shoulder rotation 肩关节回转），revolution 是“绕着别人转/翻转局面”（公转、革命，来自 re- + volvere 滚动），天文学与政治语境都成对出现，勿混。',
      '多义注记：rotation 还可指“轮换、轮流”（crop rotation 轮作、the rotation of duties 值班轮换），核心仍是“绕一圈回到起点”，与“转动”义同一意象。',
    ],
    frequencyRank: 4200,
    difficulty: 2,
  },
  {
    surface: 'rotary',
    pos: 'adj',
    cefr: 'C1',
    gloss: '旋转式的，转轮的',
    decomposition: [
      {
        form: 'rot',
        lemma: 'rota / rotāre',
        type: 'root',
        lang: 'latin',
        coreImage: '车轮·旋转',
      },
      { form: 'ary', lemma: '-ārius（与…有关的）', type: 'suffix', lang: 'latin', coreImage: '靠转干活的' },
    ],
    morphemeGloss:
      'rot-(旋转) + -ary(-ārius 与…有关的)：靠旋转运转的 → 旋转式的，转轮的',
    mnemonic:
      '老式印刷厂里滚筒一圈圈滚过，纸张被连续吐出——那台靠“转”来印报的机器，就是 a rotary press',
    examples: [
      {
        en: 'The factory replaced its belt press with a rotary kiln that fired the tiles evenly.',
        zh: '工厂用一座旋转窑替换了原来的皮带压机，瓷砖烧制得更加均匀。',
      },
    ],
    collocations: ['a rotary press', 'a rotary kiln', 'the Rotary Club'],
    synonyms: ['revolving', 'spinning', 'circular'],
    cognates: ROT_COGNATES.filter((s) => s !== 'rotary'),
    irregularities: [
      '词源引文：rotary < 中世纪拉丁 rotarius < 拉丁 rota「wheel」，cache 原文给出 from Middle Latin rotarius, from Latin rota wheel 的完整链。',
      '术语边界：rotary 作形容词指“旋转式的、转轮式的”（a rotary press 轮转印刷机、a rotary kiln 旋转窑），也作名词指“（道路）环岛”（英式称 roundabout）；美式 Rotary Club(扶轮社) 是专有名称借用，与“旋转”义无关，教学需单独划界。',
      '词性辨析：rotary 是形容词，需修饰名词（rotary kiln）或作名词“环岛”；rotate 是动词、rotation 是名词“转动”，三者词性分工不可混，例句按形容词定语口径写。',
    ],
    frequencyRank: 11000,
    difficulty: 2,
  },
  {
    surface: 'rotifer',
    pos: 'n',
    cefr: 'C2',
    gloss: '轮虫（一类头冠纤毛旋转似轮的微小水生动物）',
    decomposition: [
      {
        form: 'rot',
        lemma: 'rota / rotāre',
        type: 'root',
        lang: 'latin',
        coreImage: '车轮·旋转',
      },
      { form: 'ifer', lemma: '-fer（ferō 携带→载有…的）', type: 'suffix', lang: 'latin', coreImage: '载着轮子的' },
    ],
    morphemeGloss:
      'rot-(轮) + -ifer(-fer 载有…的，ferō 携带)：头冠转起来像个小轮的生物 → 轮虫',
    mnemonic:
      '显微镜下，一粒灰尘大小的生物用头顶一圈纤毛飞快打转，像装了个小轮子——那台“自带车轮”的小动物，就是 rotifer',
    examples: [
      {
        en: 'A single drop of pond water revealed a rotifer anchoring itself with its foot while its crown whirled.',
        zh: '一滴池塘水里就藏着一只轮虫：它用足固定住身体，头冠飞快地旋转。',
      },
    ],
    collocations: ['a freshwater rotifer', 'the rotifer’s crown', 'a common rotifer'],
    synonyms: ['wheel animalcule'],
    cognates: ROT_COGNATES.filter((s) => s !== 'rotifer'),
    irregularities: [
      '构词回流：rotifer = rota(轮) + -fer(载有…的)，cache 原文明写 from Latin rota「wheel」+ -fer「-bearing」，仿意大利语 rotifero——“载着一个轮子的生物”。',
      '术语边界：rotifer 是微观动物学名词“轮虫”，其“轮”指头部纤毛环旋转似轮，并非真的长着轮子；-fer 在英语中多作后缀（conifer 结果者、aurifer 含金的），本卡为保持恰好 1 个 root 词素将其标作 suffix，root 仍只有 rot 一处。',
      '词源保留：cache 对本词标注 rfe(Retention needed) 并注明“Likely derived from Rotifera?”，即轮虫纲名 Rotifera 与本词的先后关系待证；本卡按 cache 引文起草（rota + -fer），派生方向留证据层。',
    ],
    frequencyRank: 80000,
    difficulty: 3,
  },
  {
    surface: 'rotunda',
    pos: 'n',
    cefr: 'C2',
    gloss: '圆厅，圆形大厅；圆形建筑',
    decomposition: [
      {
        form: 'rot',
        lemma: 'rota / rotāre',
        type: 'root',
        lang: 'latin',
        coreImage: '车轮·旋转',
      },
      { form: 'unda', lemma: '-undus（状如…的形容词尾，rotundus 阴性）', type: 'suffix', lang: 'latin', coreImage: '圆如车轮的' },
    ],
    morphemeGloss:
      'rot-(轮、圆) + -unda(-undus 状如…的形容词尾，拉丁 rotundus 阴性 rotunda)：盖成轮子一样圆的建筑 → 圆厅，圆形大厅',
    mnemonic:
      '走进穹顶大厅，你小声说句话，回声绕着圆形墙壁转一整圈才消散——那座圆得像车轮的厅堂，就是 rotunda',
    examples: [
      {
        en: 'Wedding guests spilled from the rotunda onto the terrace as the evening cooled.',
        zh: '夜色渐凉，参加婚礼的宾客从圆厅涌向露台。',
      },
    ],
    collocations: ['the museum rotunda', 'a domed rotunda', 'the Capitol rotunda'],
    synonyms: ['round hall', 'domed building'],
    cognates: ROT_COGNATES.filter((s) => s !== 'rotunda'),
    irregularities: [
      '词源引文：rotunda 借自拉丁 rotunda（rotundus「round」的阴性形式），cache 原文还注明建筑义源自罗马万神庙之名 Sancta Maria Rotunda——“圆的”即圆厅。',
      '证据缺口：cache 只给出 rotunda < rotundus「round」，未写明 rotundus 与 rota「wheel」的派生关系；台账将本词归入 rota/rotāre 家族（order 145，5 harvest 词之一），本卡按台账起草，decomposition root form 取 rot、串讲按“圆如车轮”的教学口径，词源比对留证据层，不作超出引文的派生断言。',
      '术语边界：rotunda 指“圆形的厅堂或建筑”（a domed rotunda 圆顶大厅），强调平面与穹顶的圆；与 rotate/rotation 的“转动”义不同层——一个是形状、一个是动作，教学勿因同 rot- 而串义。',
    ],
    frequencyRank: 45000,
    difficulty: 3,
  },
];

const ROT_CLOZE: DraftCloze[] = [
  {
    wordId: 'rotate',
    sentence: 'Press the button and the turntable will ____ the sample for an even coat.',
  },
  {
    wordId: 'rotation',
    sentence: 'After months of physical therapy, her shoulder regained its full ____.',
  },
  {
    wordId: 'rotary',
    sentence: 'The village installed a ____ kiln so potters could bake twice as many bowls.',
  },
  {
    wordId: 'rotifer',
    sentence:
      'Under the microscope the ____ glided along, its crown of cilia spinning like a wheel.',
  },
  {
    wordId: 'rotunda',
    sentence: 'The guided tour ended in the glass-roofed ____ at the centre of the building.',
  },
];

const ROT_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'rotate',
    translation: '按下按钮，转盘就会转动样品，使涂层均匀。',
    explanation:
      'the turntable will ____ the sample 中空位在 will 之后作动词原形、且带宾语 the sample，说的是让转盘上的样品转动起来；rot-(车轮) + -ate(-āre 动词化) 即“像车轮一样转动”，故选 rotate；rotation 与 rotifer 是名词、不能接在 will 之后带宾语，rotary 是形容词，rotunda 是“圆厅”名词，四者词性均不合。',
  },
  {
    wordId: 'rotation',
    translation: '经过数月理疗，她的肩膀恢复了完整的转动幅度。',
    explanation:
      'regained its full ____ 中空位被 its full 修饰、且与 shoulder(肩) 搭配，说的是肩关节恢复了完整的转动幅度；rot-(旋转) + -ation(-ātiō 过程名词) 即“转动这件事”，故选 rotation；rotate 是动词不能作 regained 的宾语，rotary 是形容词，rotifer 是“轮虫”生物，rotunda 是建筑名词，都不能描述关节的活动范围。',
  },
  {
    wordId: 'rotary',
    translation: '村里装了一座旋转窑，陶工们烘烤的碗数翻了一番。',
    explanation:
      'installed a ____ kiln 中空位在名词 kiln(窑) 之前作定语，说的是窑体靠旋转来均匀受热；rot-(旋转) + -ary(-ārius 与…有关的) 即“旋转式的”，故选 rotary；rotate 是动词不能修饰 kiln，rotation 是名词需 in rotation 之类结构，rotifer 是生物、rotunda 是建筑，都作不了 kiln 的前置定语。',
  },
  {
    wordId: 'rotifer',
    translation: '显微镜下，那只轮虫缓缓滑行，头冠的纤毛像轮子一样旋转。',
    explanation:
      'Under the microscope the ____ glided along, its crown of cilia spinning like a wheel 中空位作 glided 的主语，microscope 与 crown of cilia(纤毛冠) 指向显微镜下的微小生物，spinning like a wheel 点明它“带轮”的外形；rot-(轮) + -ifer(载有) 即“轮虫”，故选 rotifer；rotate 是动词、rotation 与 rotunda 是名词但不会在显微镜下移动，rotary 是形容词，都不能作该句主语。',
  },
  {
    wordId: 'rotunda',
    translation: '导览的最后一站是大楼中央那座带玻璃穹顶的圆厅。',
    explanation:
      'The guided tour ended in the glass-roofed ____ at the centre of the building 中空位被 glass-roofed 修饰、且位于建筑中央，说明它是带玻璃穹顶的圆形大厅；rot-(轮、圆) + -unda(-undus 状如…的) 即“圆厅”，故选 rotunda；rotate 是动词，rotation 是“转动”过程、rotary 是形容词，rotifer 是微小生物，都不是导游路线终点的建筑空间。',
  },
];

const ROT_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '转起来',
      gloss: 'rotāre 转动：rotate(使转) 与 rotation(转动过程)',
      hook: '拧瓶盖时手腕那一下',
      words: ['rotate', 'rotation'],
    },
    {
      sense: '转轮装置',
      gloss: 'rota 车轮 + -ārius：靠旋转干活的机器',
      hook: '老式轮转印刷机哒哒吐纸',
      words: ['rotary'],
    },
    {
      sense: '像轮子的生物',
      gloss: 'rota + -fer：头冠转似轮的轮虫',
      hook: '显微镜下纤毛环转成一个小轮',
      words: ['rotifer'],
    },
    {
      sense: '轮状建筑',
      gloss: 'rotundus 阴性 rotunda：圆厅、圆形大厅',
      hook: '穹顶下回声绕一整圈',
      words: ['rotunda'],
    },
  ],
  memoryHook:
    'rota / rotāre「车轮·旋转」：rotate 是让它转，rotation 是转这件事，rotary 是靠转干活的机器，rotifer 是头顶小轮的轮虫，rotunda 是盖成轮子形状的圆厅——五词共用一个“转”。',
  analogies: [
    'rotation 与 revolution：rotation 是自己绕轴转（自转、肩关节回转），revolution 是绕着别人转（公转、革命）；rot 家族只管前者。',
    'rotary 与 rotate：rotary 是“靠转干活”的定语（rotary press、rotary kiln），rotate 是“转”这个动作本身。',
    'rotate 与 rotunda：一个把东西转起来（动作），一个把建筑盖成圆的（形状）；同 rot- 而一动一静，词性分工不可混。',
  ],
};

// ─────────────────────────── ba（βαίνω / βατός / βάσις 踏步·行走） ───────────────────────────

const BA_COGNATES = ['base', 'basic', 'basis', 'acrobat', 'anabasis'] as const;

const BA_WORDS: DraftWord[] = [
  {
    surface: 'base',
    pos: 'n',
    cefr: 'A2',
    gloss: '底部，基座；基础，根基',
    decomposition: [
      {
        form: 'bas',
        lemma: 'βαίνω / βατός / βάσις',
        type: 'root',
        lang: 'greek',
        coreImage: '踏步·行走',
      },
      { form: 'e', lemma: '-a（βάσις 阴性名词尾，经拉丁、古法语）', type: 'suffix', lang: 'greek', coreImage: '立足之处' },
    ],
    morphemeGloss:
      'bas-(希腊 βάσις，βαίνω「踏」派生的「立足、基础」名词) + -e(拉丁 -a 阴性尾经古法语)：脚下踏住的立足之处 → 底部，基座；基础，根基',
    mnemonic:
      '登山者在半山腰换脚，鞋底踩实的那小块岩架托住了全身——bas(踏住) 的那一处，就是 base',
    examples: [
      {
        en: 'Climbers chalked their hands before gripping the granite base of the first pitch.',
        zh: '攀岩者先在手上抹镁粉，再抓住第一段路线的花岗岩岩基。',
      },
    ],
    collocations: ['the base of the tower', 'a military base', 'a paint base'],
    synonyms: ['foundation', 'bottom', 'footing'],
    cognates: BA_COGNATES.filter((s) => s !== 'base'),
    irregularities: [
      'root-teaching-required：base 是 βαίνω/βάσις「踏步·行走」根 A2 入口——bas(βάσις「踏步、立足」) + -e(-a 名词尾) 把“底部、基础”还原成“脚下踏住的立足之处”，学生由此抓住“基础 = 立足点”，再进 basic(基础的) / basis(根据) / acrobat(高处行走者) / anabasis(向上进军) 就有共同抓手。',
      '词源引文：base < 中古英语 base < 古法语 base < 拉丁 basis < 希腊 βάσις，cache 原文完整给出该 inh 链，并注明与 basis 为 doublet（同源双式词）。',
      '同形注记：cache 覆盖的是名词 base（Etymology 1，foundation < basis），本台账 pos=n 取名词“底部、基础”义；英语 base 另有形容词义“卑劣的、低级的”，cache 引文未覆盖该支，教学按台账名词口径处理，形容词支留证据层核对。',
    ],
    frequencyRank: 700,
    difficulty: 1,
  },
  {
    surface: 'basic',
    pos: 'adj',
    cefr: 'A2',
    gloss: '基本的，基础的',
    decomposition: [
      {
        form: 'bas',
        lemma: 'βαίνω / βατός / βάσις',
        type: 'root',
        lang: 'greek',
        coreImage: '踏步·行走',
      },
      { form: 'ic', lemma: '-icus（形容词尾）', type: 'suffix', lang: 'latin', coreImage: '构成基础的' },
    ],
    morphemeGloss:
      'bas-(基础、立足) + -ic(-icus 形容词尾)：构成基础的那一层 → 基本的，基础的',
    mnemonic:
      '装修师傅进场先只谈三件事：承重、防水、电路——这三样 bas(打底) 的活儿就是 basic，其余都是往上添的',
    examples: [
      {
        en: 'The course assumes no prior experience and starts with the most basic knots.',
        zh: '这门课不要求任何基础，从最基本的绳结教起。',
      },
    ],
    collocations: ['basic skills', 'basic needs', 'basic training'],
    synonyms: ['fundamental', 'elementary', 'core'],
    cognates: BA_COGNATES.filter((s) => s !== 'basic'),
    irregularities: [
      'root-teaching-required：basic 是 βαίνω/βάσις「踏步」根 A2 入口——bas(基础、立足) + -ic(-icus 形容词尾) 把“基本的”还原成“构成基础的那一层”，学生由此抓住 basic = 打底的，再进 base(基础) / basis(根据) / acrobat / anabasis 就有共同抓手。',
      '构词引文：basic 由 base + -ic 构成，cache 原文 etymon 标注为 base(义项「basis」)+ -ic——即“基础的”形容词化，是本根最常用的形容词。',
      '层级辨析：basic 是形容词“基本的、基础的”（basic skills），basis 是名词“根据、基础”（on the basis of），base 是名词“底部、基础”（the base of the tower）——一形三品，按词性分工，例句与填空均按形容词定语口径写。',
    ],
    frequencyRank: 1200,
    difficulty: 1,
  },
  {
    surface: 'basis',
    pos: 'n',
    cefr: 'B2',
    gloss: '根据，基础；出发点',
    decomposition: [
      {
        form: 'bas',
        lemma: 'βαίνω / βατός / βάσις',
        type: 'root',
        lang: 'greek',
        coreImage: '踏步·行走',
      },
      { form: 'is', lemma: '-ις（希腊抽象名词尾）', type: 'suffix', lang: 'greek', coreImage: '立足的状态' },
    ],
    morphemeGloss:
      'bas-(立足、基础；βάσις) + -is(-ις 抽象名词尾)：论点踩住的那块地面 → 根据，基础；出发点',
    mnemonic:
      '律师把整份辩护词压在一份合同复印件上——所有论证都站在这份文件上，这个被踩住的“地面”，就是 basis',
    examples: [
      {
        en: 'The court dismissed the claim on the basis that no contract had ever been signed.',
        zh: '法庭以从未签署过合同为由驳回了这项索赔。',
      },
    ],
    collocations: ['on the basis of', 'the basis for', 'provide a basis'],
    synonyms: ['foundation', 'groundwork', 'premise'],
    cognates: BA_COGNATES.filter((s) => s !== 'basis'),
    irregularities: [
      'root-teaching-required：basis 是 βαίνω/βάσις「踏步」根 B2 入口——bas(βάσις，由 βαίνω「走、踏」派生的“立足、基础”名词) + -is(-ις 抽象名词尾) 把“根据”还原成“论点踏住的那块地面”，学生由此抓住“根据 = 落脚点”，再进 base / basic / acrobat / anabasis 就有共同抓手。',
      '词源引文：basis < 拉丁 basis < 希腊 βάσις < 原始印欧 *gʷémtis（*gʷem-「come, step」，cache 原文注明 whence also come），与 base 为 doublet；cache 还注明本词取代了古英语 native stapol。',
      '固定搭配与拼写：basis 几乎总以单数进入 on the basis of / the basis for / provide a basis；复数 bases 读作 /ˈbeɪsiːz/ 且另有“军事基地”义（base 的复数），拼写与读音都易混，教学单列。',
    ],
    frequencyRank: 2100,
    difficulty: 2,
  },
  {
    surface: 'acrobat',
    pos: 'n',
    cefr: 'B2',
    gloss: '杂技演员；高空行走者',
    decomposition: [
      { form: 'acro', lemma: 'ἄκρον（最高处、尖端）', type: 'prefix', lang: 'greek', coreImage: '最高·尖端' },
      {
        form: 'bat',
        lemma: 'βαίνω / βατός / βάσις',
        type: 'root',
        lang: 'greek',
        coreImage: '踏步·行走',
      },
    ],
    morphemeGloss:
      'acro-(ἄκρον 最高处、尖端) + bat(βαίνω 走、踏，词干 βατ-)：在最高处行走的人 → 杂技演员，高空行走者',
    mnemonic:
      '马戏团灯光打向高空，一名演员张开双臂踩着钢丝从这头走到那头——acro(尖顶) 上 bat(走) 的人，就是 acrobat',
    examples: [
      {
        en: 'The acrobat walked the high wire without a net while the band played on below.',
        zh: '杂技演员在没有安全网的高空钢丝上行走，乐队仍在下方演奏。',
      },
    ],
    collocations: ['a circus acrobat', 'a tightrope acrobat', 'a street acrobat'],
    synonyms: ['tumbler', 'aerialist', 'performer'],
    cognates: BA_COGNATES.filter((s) => s !== 'acrobat'),
    irregularities: [
      'root-teaching-required：acrobat 是 βαίνω「行走」根 B2 入口——acro(ἄκρον 最高处) + bat(βαίνω 走、踏) 把“杂技演员”还原成“在高处行走的人”，学生由此抓住“acrobat = 高走者”，再进 base(立足) / basic / basis / anabasis(向上进军) 就有共同抓手。',
      '词源引文：acrobat < 法语 acrobate < 希腊 ἀκροβάτης「walking on tiptoe, climbing aloft」= ἄκρον「highest or farthest point, mountain top, peak」+ βαίνω「to walk, step」，cache 原文完整给出该拆分。',
      '形近辨析：acrobat(杂技演员) 与 acrophobia(恐高症) 同 acro-「高」；此处 -bat 是 βαίνω 的词干 βατ-「走」，不是拉丁 battuō「打」，教学勿混。',
    ],
    frequencyRank: 8500,
    difficulty: 2,
  },
  {
    surface: 'anabasis',
    pos: 'n',
    cefr: 'C2',
    gloss: '深入内陆的进军，上行；（向高地的）推进',
    decomposition: [
      { form: 'ana', lemma: 'ἀνα-（向上）', type: 'prefix', lang: 'greek', coreImage: '向上' },
      {
        form: 'bas',
        lemma: 'βαίνω / βατός / βάσις',
        type: 'root',
        lang: 'greek',
        coreImage: '踏步·行走',
      },
      { form: 'is', lemma: '-σις（动作·过程名词尾）', type: 'suffix', lang: 'greek', coreImage: '行进的过程' },
    ],
    morphemeGloss:
      'ana-(ἀνα- 向上) + bas(βαίνω 走、踏) + -is(-σις 动作过程名词)：向上踏进去的那场行军 → 深入内陆的进军，上行',
    mnemonic:
      '万人军队沿河谷一步步向高原腹地推进，越走离海岸越远——ana(向上) + bas(踏) 那场深入内陆的行军，就是 anabasis',
    examples: [
      {
        en: 'The general read the ancient account of the anabasis before planning his retreat through the mountains.',
        zh: '这位将军在筹划穿越山地的撤退之前，读了那段古代进军的记述。',
      },
    ],
    collocations: ['Xenophon’s Anabasis', 'the Persian Anabasis', 'an account of the Anabasis'],
    synonyms: ['inland expedition', 'advance'],
    cognates: BA_COGNATES.filter((s) => s !== 'anabasis'),
    irregularities: [
      '词源引文：anabasis < 希腊 ἀνάβασις「ascent」< ἀναβαίνω「to go up」= ἀνα-「up, upwards」+ βαίνω「to go; to step」+ -σις(动作·过程名词尾)，cache 原文完整给出该拆分，并注明 βαίνω 终归原始印欧 *gʷem-「come; step」。',
      '术语边界：anabasis 本义“向上行军、深入内陆”，最著名用例是色诺芬《长征记》(Anabasis)——万人远征军从海岸向波斯腹地推进；ana-(向上) 是本词的方向抓手，与“向下、撤退”的语义方向相对，教学按“向上那一步”记。',
      '词性注记：台账 pos=n，anabasis 作不可数/单数名词“进军、上行”，偶作专有书名（首字母大写 the Anabasis）；派生形容词 anabatic（上升的，气象学用语）与本名词同 ana- + βατ- 一支，作扩展阅读。',
    ],
    frequencyRank: 90000,
    difficulty: 3,
  },
];

const BA_CLOZE: DraftCloze[] = [
  {
    wordId: 'base',
    sentence: 'Engineers anchored the antenna’s ____ to the bedrock to survive the gale.',
  },
  {
    wordId: 'basic',
    sentence: 'The workshop covers the ____ knots every climber should know before tackling a route.',
  },
  {
    wordId: 'basis',
    sentence: 'Funding was withdrawn on the ____ that the data had been mislabelled.',
  },
  {
    wordId: 'acrobat',
    sentence:
      'The ____ balanced on a wire strung between two rooftops as the crowd held its breath.',
  },
  {
    wordId: 'anabasis',
    sentence:
      'Xenophon’s account of the ____ follows ten thousand mercenaries marching upriver into the Persian heartland.',
  },
];

const BA_CLOZE_NOTES: DraftClozeNote[] = [
  {
    wordId: 'base',
    translation: '工程师把天线的基座锚固到基岩上，以抵御大风。',
    explanation:
      'anchored the antenna’s ____ to the bedrock 中空位被 the antenna’s 修饰、且被锚固到基岩上，说的是天线底部的承力结构；bas-(立足、基础) + -e(-a 名词尾) 即“底部”，故选 base；basic 是形容词不能被锚固，basis 是抽象“根据”、不会被固定到 bedrock，acrobat 与 anabasis 分别是“杂技演员”和“进军”，词性与语义都不合。',
  },
  {
    wordId: 'basic',
    translation: '这期工作坊讲的是每位攀岩者在挑战路线前都该掌握的基本绳结。',
    explanation:
      'covers the ____ knots every climber should know 中空位在 knots 之前作定语，与 should know(应当掌握) 共同说明它是入门必会的最浅一层；bas-(打底) + -ic(-icus 形容词) 即“基础的”，故选 basic；base 是名词不能修饰 knots，basis 是名词“根据”，acrobat 与 anabasis 是名词且与绳结课程无关，词性均不合。',
  },
  {
    wordId: 'basis',
    translation: '由于数据被标错，资金被撤回了。',
    explanation:
      'Funding was withdrawn on the ____ that the data had been mislabelled 中空位在 on the 之后、由 that 从句解释，构成 on the basis that(基于…) 的固定结构；bas-(立足) + -is(-ις 抽象名词) 即“论点踩住的根据”，故选 basis；base 是具体“底部”、不接 that 从句，basic 是形容词，acrobat 与 anabasis 是名词但不能引导撤资理由，四者都不进入该固定搭配。',
  },
  {
    wordId: 'acrobat',
    translation: '那名杂技演员在两栋楼之间拉起的钢丝上保持平衡，人群屏住了呼吸。',
    explanation:
      'The ____ balanced on a wire strung between two rooftops 中空位作 balanced 的主语，wire strung between two rooftops(两楼之间拉起的钢丝) 是高空走绳场景；acro-(最高处) + bat(βαίνω 走) 即“高处行走者”，故选 acrobat；base 与 basis 是“基础”义、basic 是形容词，anabasis 是“进军”，都不能作为在钢丝上保持平衡的主语。',
  },
  {
    wordId: 'anabasis',
    translation: '色诺芬对那场进军的记述，讲的是万名雇佣兵沿河而上、深入波斯腹地。',
    explanation:
      'Xenophon’s account of the ____ follows ten thousand mercenaries marching upriver into the Persian heartland 中空位被 Xenophon’s account of 限定，ten thousand mercenaries 与 marching upriver into…heartland 指向万人远征军向内陆推进的那场行军；ana-(向上) + bas(踏、走) + -is(-σις 过程名词) 即“深入内陆的进军”，故选 anabasis；base 与 basis 是“基础”义、basic 是形容词，acrobat 是“杂技演员”，都不能作为色诺芬笔下那场行军的名称。',
  },
];

const BA_ROOT_MEMORY: DraftRootMemory = {
  senses: [
    {
      sense: '立足之处',
      gloss: 'βάσις「踏步、立足」：底部 base，根据 basis',
      hook: '登山者在岩架上换脚的那一小块',
      words: ['base', 'basis'],
    },
    {
      sense: '打底的一层',
      gloss: 'base + -icus：构成基础的形容词',
      hook: '盖楼先浇的那一层底板',
      words: ['basic'],
    },
    {
      sense: '高处行走',
      gloss: 'ἄκρον + βαίνω：在最高处行走的人',
      hook: '钢丝上张开双臂的演员',
      words: ['acrobat'],
    },
    {
      sense: '向上行军',
      gloss: 'ἀνα- + βαίνω + -σις：向内陆推进的那场进军',
      hook: '万人军队沿河谷向腹地推进',
      words: ['anabasis'],
    },
  ],
  memoryHook:
    'βαίνω / βάσις「踏步·行走」：脚下踩住的是 base，打底的那层是 basic，论点踩住的地面是 basis，踩到高处去的是 acrobat，向上踩进去的是 anabasis——五词都从“这一脚”出发。',
  analogies: [
    'base 与 basis 是“物的底”与“理的底”：塔基是 base，论据是 basis；中文都叫“基础”，英文靠词性与语境分工。',
    'acrobat 与 anabasis 是 ba- 的两个高度：acrobat 往高处走(踩到尖顶)，anabasis 往深处走(踩进内陆)。',
    'basic 与 base 是 ba- 的形容词与名词：basic 是“打底的那一层”(修饰语)，base 是“被打底的那个东西”(实物)。',
  ],
};

// ─────────────────────────── 组装配 ───────────────────────────

const DRAFTS: BatchDraft[] = [
  {
    rootId: 'st-stand',
    words: ST_STAND_WORDS,
    cloze: ST_STAND_CLOZE,
    clozeNotes: ST_STAND_CLOZE_NOTES,
    rootMemory: ST_STAND_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 1166–1171），无 fallback；Latin sto/statuere/status「站立·立定」族，与 group-31 的 st（Greek ἵστημι）同形异义、分属不同组，lemma 各归各家、不互列 cognates；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'cad',
    words: CAD_WORDS,
    cloze: CAD_CLOZE,
    clozeNotes: CAD_CLOZE_NOTES,
    rootMemory: CAD_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 1172–1177），无 fallback；cado/casus「坠落」族，cadence/cadenza 同出拉丁 cadentia、经法语与意大利语两支；cadaver 的 cache 引文仅给借用链，root 归属留证据层比对；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'sali',
    words: SALI_WORDS,
    cloze: SALI_CLOZE,
    clozeNotes: SALI_CLOZE_NOTES,
    rootMemory: SALI_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 2 harvest + 3 claude-fallback（台账 lines 1178–1183；resilient/exult/assault 依 originForm salio/saltus 补，FALLBACK_ROOTS 已登记，读音+词源审计 PASS）；sal- 一跳方向定词义：跳出→显著、弹回→韧性、跃起→狂喜、扑上→袭击；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'rot',
    words: ROT_WORDS,
    cloze: ROT_CLOZE,
    clozeNotes: ROT_CLOZE_NOTES,
    rootMemory: ROT_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 1184–1189），无 fallback；rota/rotāre「车轮·旋转」族；rotunda 的 cache 引文仅给 rotunda < rotundus「round」、未写明与 rota 的派生关系，已在 irregularities 标注证据缺口，词源比对留证据层；解析/记忆 ai-draft。',
    },
  },
  {
    rootId: 'ba',
    words: BA_WORDS,
    cloze: BA_CLOZE,
    clozeNotes: BA_CLOZE_NOTES,
    rootMemory: BA_ROOT_MEMORY,
    semanticProvenance: {
      draftedBy: 'claude-draft@M4',
      draftedAt: '2026-12-04',
      note: '本根 5 词全部 origin=harvest（台账 lines 1190–1195），无 fallback；**本根是 trunc 证据封锁根的接替根**（第 8 个证据封锁根：trunc 仅 4 词可读 English /.../ IPA，第 5 词 13 候选全部无英语读音），台账波次注记与组 note 均已注明，不得回流 fillable；βαίνω/βάσις「踏步·行走」族；解析/记忆 ai-draft。',
    },
  },
];

export const BATCH_GROUP: DraftGroup = {
  groupId: 'group-32',
  drafts: DRAFTS,
  draftedBy: 'claude-draft@M4',
  draftedAt: '2026-12-04',
  note: 'D15 M4 wave-5 组起草：st-stand/cad/sali/rot/ba；ba 为 trunc 证据封锁根（第 8 个证据封锁根）的接替根。',
};
