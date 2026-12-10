import type { RootDefinition } from '../src/types/schema';

/**
 * 冻结词根清单（源 300 条：起始 54 条 / 50 个教学序号 + 扩容 246 条 / order 51–257；
 * D15 M5 起在编 260 条 = 100% 有词可教，40 条证据封锁根退役入 RETIRED_ROOTS）
 *
 * 同形异义一律拆成独立条目（不同 id、各自 originForm/coreImage），
 * 用 homographs 互相指向，UI 分列展示；词干变体（fac/fic、pel/puls、
 * grad/gress）不算同形异义，保持合并、lemma 指向同一原形。
 *
 * 状态：ai-draft —— 每条的 originForm / coreImage / homographs
 * 必须经 B 车道（外包核验）签字后才可置为 verified。
 *
 * order 即教学顺序：先高频语义家族（出生/看/说），后自然类；
 * 拆分出的同形异义条目与母条目共用同一 order。
 *
 * 结构：
 *   ROOTS_BASE      —— 起始冻结批次 54 条（手写，管线的稳定锚点，只读）
 *   ROOTS_EXPANSION —— 扩容 246 条（Pipeline B-2 生成，BEGIN/END 之间整体替换，勿手改）
 *   ROOTS_SAMPLE    —— BASE + EXPANSION − 40 退役 = 260 在编，供应用层与 validate 使用
 *   RETIRED_ROOTS   —— 40 退役根原样档案 + 批次 + 理由（D15 M5 · 用户拍板 A，可复活）
 *
 * 扩容来源：Wikipedia「List of Greek and Latin roots in English」筛选
 *   （scripts/extract-root-candidates → select-root-candidates → draft-root-definitions），
 *   rowRef 注释可逐级回溯到原始 wikitext 证据；改策展表后重跑生成器 + --apply。
 */
export const ROOTS_BASE: RootDefinition[] = [
  // ── 出生·起源 ──────────────────────────────────────────
  {
    id: 'gen',
    spelling: 'gen',
    sourceLang: 'Latin',
    originForm: 'gignere / genus / genus, generis',
    coreImage: '出生·产生',
    order: 1,
    family: 'birth-origin',
    verificationNote: '核验：gignere(出生) 与 genus(种类) 是否同源分支',
  },
  {
    id: 'nat',
    spelling: 'nat',
    sourceLang: 'Latin',
    originForm: 'nasci, natus',
    coreImage: '出生·天生',
    order: 2,
    family: 'birth-origin',
    homographs: ['nat(nation 缩写，非词根)'],
  },
  {
    id: 'orth',
    spelling: 'orth',
    sourceLang: 'Ancient Greek',
    originForm: 'orthos（直的、正确的）',
    coreImage: '直·正',
    order: 3,
    family: 'birth-origin',
  },
  {
    id: 'vern',
    spelling: 'vern',
    sourceLang: 'Latin',
    originForm: 'ver, verna, vernus（春天）',
    coreImage: '春天·新生',
    order: 4,
    family: 'birth-origin',
    homographs: ['ver(vērus 真实) —— 见 ver', 'ver/vers(vertere 转) —— 见 vers'],
  },

  // ── 知识·思维 ──────────────────────────────────────────
  {
    id: 'cog',
    spelling: 'cog',
    sourceLang: 'Latin',
    originForm: 'cognoscere（co- + gnoscere）',
    coreImage: '共同认识',
    order: 5,
    family: 'knowledge-thought',
    assimilationNotes: 'co- 在 gn 前不变；con- 在 c 前同化为 com-',
  },
  {
    id: 'noc-know',
    spelling: 'noc',
    sourceLang: 'Latin',
    originForm: 'noscere（知道）',
    coreImage: '知道',
    order: 6,
    family: 'knowledge-thought',
    homographs: ['noc(nocēre 伤害) —— 见 noc-harm'],
  },
  {
    id: 'noc-harm',
    spelling: 'noc',
    sourceLang: 'Latin',
    originForm: 'nocēre（伤害）',
    coreImage: '伤害',
    order: 6,
    family: 'knowledge-thought',
    homographs: ['noc(noscere 知道) —— 见 noc-know'],
  },
  {
    id: 'nov',
    spelling: 'nov',
    sourceLang: 'Latin',
    originForm: 'novus（新的）',
    coreImage: '新',
    order: 7,
    family: 'knowledge-thought',
  },
  {
    id: 'sci',
    spelling: 'sci',
    sourceLang: 'Latin',
    originForm: 'scire（知道）',
    coreImage: '知道',
    order: 8,
    family: 'knowledge-thought',
    homographs: ['sci(scindo 劈开·切分) —— 见 scind'],
  },
  {
    id: 'ment',
    spelling: 'ment',
    sourceLang: 'Latin',
    originForm: 'mens, mentis（心智）',
    coreImage: '心智',
    order: 9,
    family: 'knowledge-thought',
    homographs: ['ment(mēnsus 测量) —— 见 ment-measure'],
  },
  {
    id: 'ment-measure',
    spelling: 'ment',
    sourceLang: 'Latin',
    originForm: 'metīri, mēnsus（测量）',
    coreImage: '测量',
    order: 9,
    family: 'knowledge-thought',
    homographs: ['ment(mens 心智) —— 见 ment'],
  },

  // ── 看·出现 ────────────────────────────────────────────
  {
    id: 'vid',
    spelling: 'vid',
    sourceLang: 'Latin',
    originForm: 'vidēre（看见）；分词 visus',
    coreImage: '看见',
    order: 10,
    family: 'sight-appearance',
    assimilationNotes: 'in- + vid → improv-（pro- 插入，不规则）',
  },
  {
    id: 'spect',
    spelling: 'spect',
    sourceLang: 'Latin',
    originForm: 'specere / spectāre（看）',
    coreImage: '看',
    order: 11,
    family: 'sight-appearance',
    verificationNote: 'spec(外貌 species) 与 spect(看) 的关系需核验',
  },
  {
    id: 'sco',
    spelling: 'sco',
    sourceLang: 'Ancient Greek',
    originForm: 'skopein（看、观察）',
    coreImage: '观察',
    order: 12,
    family: 'sight-appearance',
  },
  {
    id: 'phane',
    spelling: 'phane',
    sourceLang: 'Ancient Greek',
    originForm: 'phainein（使显现）',
    coreImage: '显现',
    order: 13,
    family: 'sight-appearance',
    assimilationNotes: 'syn- + phane → sym- + phan(e) → symbol（同化）',
  },

  // ── 真理·词语 ──────────────────────────────────────────
  {
    id: 'ver',
    spelling: 'ver',
    sourceLang: 'Latin',
    originForm: 'vērus（真实的）',
    coreImage: '真实',
    order: 14,
    family: 'truth-words',
    homographs: ['ver(ver春天)', 'ver(vertere 转)'],
    verificationNote: 'ver 有三个同形异义来源，必须分列',
  },
  {
    id: 'dict',
    spelling: 'dict',
    sourceLang: 'Latin',
    originForm: 'dicere（说）；分词 dictus',
    coreImage: '说·断言',
    order: 15,
    family: 'truth-words',
  },
  {
    id: 'verb',
    spelling: 'verb',
    sourceLang: 'Latin',
    originForm: 'verbum（词、话语）',
    coreImage: '词语',
    order: 16,
    family: 'truth-words',
  },

  // ── 说·称呼 ────────────────────────────────────────────
  {
    id: 'log',
    spelling: 'log',
    sourceLang: 'Ancient Greek',
    originForm: 'logos（词、理性、学说）',
    coreImage: '言说·理性',
    order: 17,
    family: 'speech-naming',
    homographs: ['log(logios 言说) 与 log(logaria 算) 部分重叠'],
  },
  {
    id: 'voc',
    spelling: 'voc',
    sourceLang: 'Latin',
    originForm: 'vocāre（召唤）/ vox, vocis（声音）',
    coreImage: '召唤·发声',
    order: 18,
    family: 'speech-naming',
  },
  {
    id: 'nom',
    spelling: 'nom',
    sourceLang: 'Latin',
    originForm: 'nōmen（名字）',
    coreImage: '命名',
    order: 19,
    family: 'speech-naming',
    homographs: ['nom(νόμος 法则·秩序) —— 见 nom-law'],
  },
  {
    id: 'ora',
    spelling: 'ora',
    sourceLang: 'Latin',
    originForm: 'ōs, ōris（嘴、口）/ ōrāre（恳求）',
    coreImage: '嘴·恳求',
    order: 20,
    family: 'speech-naming',
    verificationNote: 'ōs(嘴) 与 ōrāre(恳求) 的派生关系需核验',
  },
  {
    id: 'loq',
    spelling: 'loq',
    sourceLang: 'Latin',
    originForm: 'loquī（说话）',
    coreImage: '健谈',
    order: 21,
    family: 'speech-naming',
  },

  // ── 做·产生 ────────────────────────────────────────────
  {
    id: 'fac',
    spelling: 'fac',
    sourceLang: 'Latin',
    originForm: 'facere（做、制造）；分词 factus',
    coreImage: '做·制造',
    order: 22,
    family: 'action-making',
    assimilationNotes: 'fac → fic（元音弱化）：effic-, profic-',
  },
  {
    id: 'fic',
    spelling: 'fic',
    sourceLang: 'Latin',
    originForm: 'facere 的弱化词干（fic/fec/fect）',
    coreImage: '做·制造',
    order: 23,
    family: 'action-making',
    verificationNote: 'fic 与 fac 为同族词干变体，schema 中 lemma 均指 facere',
  },
  {
    id: 'struct',
    spelling: 'struct',
    sourceLang: 'Latin',
    originForm: 'struere（建造）；分词 structus',
    coreImage: '建造·堆叠',
    order: 24,
    family: 'action-making',
  },
  {
    id: 'man',
    spelling: 'man',
    sourceLang: 'Latin',
    originForm: 'manus（手）',
    coreImage: '手',
    order: 25,
    family: 'action-making',
    homographs: [
      'man(maneo 停留·恒在) —— 见 man-stay',
      'man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy',
    ],
  },
  {
    id: 'op',
    spelling: 'op',
    sourceLang: 'Latin',
    originForm: 'opus, operis（工作）',
    coreImage: '劳动',
    order: 26,
    family: 'action-making',
  },

  // ── 运动·力量 ──────────────────────────────────────────
  {
    id: 'port',
    spelling: 'port',
    sourceLang: 'Latin',
    originForm: 'portāre（搬运）',
    coreImage: '搬运',
    order: 27,
    family: 'movement-force',
    homographs: ['port(porta 门) —— 见 porta'],
  },
  {
    id: 'porta',
    spelling: 'port',
    sourceLang: 'Latin',
    originForm: 'porta（门）',
    coreImage: '门',
    order: 27,
    family: 'structure-body',
    homographs: ['port(portāre 搬运) —— 见 port'],
  },
  {
    id: 'duct',
    spelling: 'duct',
    sourceLang: 'Latin',
    originForm: 'dūcere（引导）；分词 ductus',
    coreImage: '引导',
    order: 28,
    family: 'movement-force',
  },
  {
    id: 'gress',
    spelling: 'gress',
    sourceLang: 'Latin',
    originForm: 'gradī（行走）；分词 gressus',
    coreImage: '行走',
    order: 29,
    family: 'movement-force',
    verificationNote: 'grad(gredi 现在词干) 与 gress(完成词干) 同族',
  },
  {
    id: 'tract',
    spelling: 'tract',
    sourceLang: 'Latin',
    originForm: 'trahere（拉、拖）；分词 tractus',
    coreImage: '拉·拖',
    order: 30,
    family: 'movement-force',
  },
  {
    id: 'pel',
    spelling: 'pel',
    sourceLang: 'Latin',
    originForm: 'pellere（推动）；分词 pulsus',
    coreImage: '推动',
    order: 31,
    family: 'movement-force',
    verificationNote: 'pel(现在词干) 与 puls(完成词干) 同族，词素 lemma 均为 pellere',
  },
  {
    id: 'mit',
    spelling: 'mit',
    sourceLang: 'Latin',
    originForm: 'mittere（发送）；分词 missus',
    coreImage: '发送',
    order: 32,
    family: 'movement-force',
    homographs: ['mit(μίτος 丝线·经纬) —— 见 mit-thread'],
  },

  // ── 变化·状态 ──────────────────────────────────────────
  {
    id: 'vers',
    spelling: 'vers',
    sourceLang: 'Latin',
    originForm: 'vertere（转动）；分词 versus',
    coreImage: '转动',
    order: 33,
    family: 'change-state',
  },
  {
    id: 'rupt',
    spelling: 'rupt',
    sourceLang: 'Latin',
    originForm: 'rumpere（打破）；分词 ruptus',
    coreImage: '破裂',
    order: 34,
    family: 'change-state',
  },
  {
    id: 'form',
    spelling: 'form',
    sourceLang: 'Latin',
    originForm: 'fōrma（形状）',
    coreImage: '形状',
    order: 35,
    family: 'change-state',
  },
  {
    id: 'press',
    spelling: 'press',
    sourceLang: 'Latin',
    originForm: 'premere（压）；分词 pressus',
    coreImage: '按压',
    order: 36,
    family: 'change-state',
  },
  {
    id: 'pend',
    spelling: 'pend',
    sourceLang: 'Latin',
    originForm: 'pendēre（悬挂）',
    coreImage: '悬挂',
    order: 37,
    family: 'change-state',
    homographs: ['pend(pendere 称量·支付) —— 见 pend-body'],
    verificationNote: '已按同形异义与 pend-body 分列；待 B 核验两 pend 是否同源同动词，若证实同源再合并',
  },
  {
    id: 'cess',
    spelling: 'cess',
    sourceLang: 'Latin',
    originForm: 'cēdere（行走、让步）；分词 cessus',
    coreImage: '行走·退让',
    order: 38,
    family: 'change-state',
  },

  // ── 结构·身体 ──────────────────────────────────────────
  {
    id: 'scrib',
    spelling: 'scrib',
    sourceLang: 'Latin',
    originForm: 'scrībere（书写）；分词 scriptus',
    coreImage: '书写',
    order: 39,
    family: 'structure-body',
  },
  {
    id: 'spir',
    spelling: 'spir',
    sourceLang: 'Latin',
    originForm: 'spirāre（呼吸）',
    coreImage: '呼吸',
    order: 40,
    family: 'structure-body',
  },
  {
    id: 'pend-body',
    spelling: 'pend',
    sourceLang: 'Latin',
    originForm: 'pendere（称量、支付）',
    coreImage: '称量·支出',
    order: 41,
    family: 'structure-body',
    homographs: ['pend(pendēre 悬挂) —— 见 pend'],
    verificationNote: '已决策与 #37 pend 分列（同形异义）；待 B 核验是否同源同动词',
  },
  {
    id: 'card',
    spelling: 'card',
    sourceLang: 'Ancient Greek',
    originForm: 'kardia（心脏）',
    coreImage: '心脏',
    order: 42,
    family: 'structure-body',
  },
  {
    id: 'corp',
    spelling: 'corp',
    sourceLang: 'Latin',
    originForm: 'corpus, corporis（身体）',
    coreImage: '躯体',
    order: 43,
    family: 'structure-body',
  },
  {
    id: 'nas',
    spelling: 'nas',
    sourceLang: 'Latin',
    originForm: 'nāsus（鼻子）',
    coreImage: '鼻子',
    order: 44,
    family: 'structure-body',
  },

  // ── 自然 ───────────────────────────────────────────────
  {
    id: 'aqu',
    spelling: 'aqu',
    sourceLang: 'Latin',
    originForm: 'aqua（水）',
    coreImage: '水',
    order: 45,
    family: 'nature',
  },
  {
    id: 'terr',
    spelling: 'terr',
    sourceLang: 'Latin',
    originForm: 'terra（土地）',
    coreImage: '土地',
    order: 46,
    family: 'nature',
    homographs: ['terr(terrēre 恐吓) —— 见 terre'],
  },
  {
    id: 'terre',
    spelling: 'terr',
    sourceLang: 'Latin',
    originForm: 'terrēre（恐吓）',
    coreImage: '恐吓',
    order: 46,
    family: 'change-state',
    homographs: ['terr(terra 土地) —— 见 terr'],
  },
  {
    id: 'phon',
    spelling: 'phon',
    sourceLang: 'Ancient Greek',
    originForm: 'phōnē（声音、语音）',
    coreImage: '声音',
    order: 47,
    family: 'nature',
  },
  {
    id: 'chron',
    spelling: 'chron',
    sourceLang: 'Ancient Greek',
    originForm: 'khronos（时间）',
    coreImage: '时间',
    order: 48,
    family: 'nature',
  },
  {
    id: 'path',
    spelling: 'path',
    sourceLang: 'Ancient Greek',
    originForm: 'pathos（感受、痛苦）',
    coreImage: '感受·受苦',
    order: 49,
    family: 'nature',
    homographs: ['path(pathein 感受) 与 path(pathos 疾病) 语域不同'],
  },
  {
    id: 'luc',
    spelling: 'luc',
    sourceLang: 'Latin',
    originForm: 'lūx, lūcis（光）',
    coreImage: '光',
    order: 50,
    family: 'nature',
  },
];

/**
 * 扩容新增 246 条 —— Pipeline B-2 生成区块。
 * BEGIN–END 标记之间由 scripts/draft-root-definitions.ts --apply 整体替换，勿手改；
 * 起始批次与扩容的分界使管线可重复运行（选择器/生成器只依赖冻结的 ROOTS_BASE）。
 */
// ===== ROOTS_EXPANSION BEGIN（generated by draft-root-definitions.ts）=====
const ROOTS_EXPANSION: RootDefinition[] = [
  // ─────────────────────────── 扩容新增 246 条 ───────────────────────────
  // 由 scripts/draft-root-definitions.ts 生成（Pipeline B-2）；勿手改，重跑生成器 + --apply。
  // order 51–257（4 簇沿用现有 order 8/19/25/32）；全部 ai-draft，待 B 分批核验。
  // rowRef 回溯：root-selected.json → root-candidates.json → root-pages/{A..Z}.json

  // ── 出生·起源 ──
  {
    id: 'bio',
    spelling: 'bio',
    sourceLang: 'Ancient Greek',
    originForm: 'βιόω / βίος / βιωτός',
    coreImage: '生命·活物',
    order: 51,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // B#16 · score 164 · life
  },

  {
    id: 'pater',
    spelling: 'pater',
    sourceLang: 'Latin',
    originForm: 'pater / patris',
    coreImage: '父亲·祖先',
    order: 52,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // P#37 · score 146 · father
  },

  {
    id: 'gam',
    spelling: 'gam',
    sourceLang: 'Ancient Greek',
    originForm: 'γάμος / γαμέω / γαμέτης',
    coreImage: '婚配·结合',
    order: 53,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // G#3 · score 116 · marriage, wedding
  },

  {
    id: 'speir',
    spelling: 'speir',
    sourceLang: 'Ancient Greek',
    originForm: 'σπείρω / σπαρτός, σπορά / σποράς',
    coreImage: '播种·撒种',
    order: 54,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // S#141 · score 101 · sow
  },

  {
    id: 'treph',
    spelling: 'treph',
    sourceLang: 'Ancient Greek',
    originForm: 'τρέφω / τροφός',
    coreImage: '哺育·生长',
    order: 55,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // T#83 · score 92 · feed, grow
  },

  {
    id: 'gyn',
    spelling: 'gyn',
    sourceLang: 'Ancient Greek',
    originForm: 'γυνή',
    coreImage: '女性·母体',
    order: 56,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // G#51 · score 89 · woman
  },

  {
    id: 'andr',
    spelling: 'andr',
    sourceLang: 'Ancient Greek',
    originForm: 'ἀνήρ / ἀνδρότης',
    coreImage: '雄性·男子',
    order: 57,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // A#54 · score 77 · male, masculine
  },

  {
    id: 'vir',
    spelling: 'vir',
    sourceLang: 'Latin',
    originForm: 'vir',
    coreImage: '丈夫·勇士',
    order: 58,
    family: 'birth-origin',
    homographs: [
      'vir(vīrus 毒液·毒害) —— 见 vir-venom',
      'vir(vireo 青绿·草色) —— 见 vir-green',
    ],
    verificationNote: '待 B 核验：vir(男人) 与 viridis(绿)、vīrus(毒) 异源',
    // V#50 · score 68 · man
  },

  {
    id: 'blast',
    spelling: 'blast',
    sourceLang: 'Ancient Greek',
    originForm: 'βλασταίνω / βλαστός / βλάστημα',
    coreImage: '胚芽·萌发',
    order: 59,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // B#17 · score 62 · germ, embryo, bud, cell with nucleus
  },

  {
    id: 'homin',
    spelling: 'homin',
    sourceLang: 'Latin',
    originForm: 'homo / hominis',
    coreImage: '人类·众人',
    order: 60,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // H#50 · score 62 · human
  },

  {
    id: 'oo',
    spelling: 'oo',
    sourceLang: 'Ancient Greek',
    originForm: 'ᾠόν',
    coreImage: '卵·蛋',
    order: 61,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // O#50 · score 62 · egg
  },

  {
    id: 'heb',
    spelling: 'heb',
    sourceLang: 'Ancient Greek',
    originForm: 'ἥβη / ἡβητικός / ἔφηβος',
    coreImage: '青春·少年',
    order: 62,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // H#10 · score 56 · youth
  },

  {
    id: 'nutri',
    spelling: 'nutri',
    sourceLang: 'Latin',
    originForm: 'nutrio',
    coreImage: '养育·滋养',
    order: 63,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // N#56 · score 56 · nourish
  },

  {
    id: 'ov',
    spelling: 'ov',
    sourceLang: 'Latin',
    originForm: 'ovum',
    coreImage: '鸟卵·蛋',
    order: 64,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // O#88 · score 56 · egg
  },

  {
    id: 'cresc',
    spelling: 'cresc',
    sourceLang: 'Latin',
    originForm: 'cresco',
    coreImage: '生长·壮大',
    order: 65,
    family: 'birth-origin',
    verificationNote: '待 B 核验',
    // C#121 · score 53 · grow, rise
  },

  {
    id: 'ger',
    spelling: 'ger',
    sourceLang: 'Ancient Greek',
    originForm: 'γέρων / γηράσκω',
    coreImage: '老迈·长老',
    order: 66,
    family: 'birth-origin',
    homographs: [
      'ger(gero 承担·携带) —— 见 ger-bear',
    ],
    verificationNote: '待 B 核验：Greek gerōn(老) 与 Latin gerō(承担) 异源',
    // G#16 · score 53 · old
  },

  {
    id: 'the-god',
    spelling: 'the',
    sourceLang: 'Ancient Greek',
    originForm: 'θεός',
    coreImage: '神明·神性',
    order: 122,
    family: 'birth-origin',
    homographs: [
      'the(τίθημι 放置·摆定) —— 见 the',
    ],
    verificationNote: '待 B 核验：the-god(Theos) 与 the-put(tithenai) 异源',
    // T#46 · score 62 · god
  },

  {
    id: 'ser-sow',
    spelling: 'ser',
    sourceLang: 'Latin',
    originForm: 'sero / satus',
    coreImage: '播种·植栽',
    order: 217,
    family: 'birth-origin',
    homographs: [
      'ser(sero 连缀·串接) —— 见 ser',
    ],
    verificationNote: '待 B 核验：ser-sow(serere 播种) 与 ser(serere 连结) 或为同动词异义',
    // S#79 · score 56 · sow
  },

  // ── 知识·思维 ──
  {
    id: 'leg',
    spelling: 'leg',
    sourceLang: 'Latin',
    originForm: 'legere',
    coreImage: '拣选·阅读',
    order: 67,
    family: 'knowledge-thought',
    homographs: [
      'leg(λέγω 言说·陈述) —— 见 leg-say',
      'leg(lex 法律·规则) —— 见 leg-law',
      'leg(lego 遣使·委派) —— 见 leg-send',
    ],
    verificationNote: '待 B 核验',
    // L#23 · score 254 · choose, gather, read
  },

  {
    id: 'cur',
    spelling: 'cur',
    sourceLang: 'Latin',
    originForm: 'cūra / curare',
    coreImage: '挂念·照料',
    order: 68,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // C#139 · score 137 · care for
  },

  {
    id: 'quer',
    spelling: 'quer',
    sourceLang: 'Latin',
    originForm: 'quaero / quaesītus',
    coreImage: '追问·搜寻',
    order: 69,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // Q#10 · score 137 · search, seek
  },

  {
    id: 'meter',
    spelling: 'meter',
    sourceLang: 'Ancient Greek',
    originForm: 'μέτρον',
    coreImage: '度量·标尺',
    order: 70,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // M#39 · score 134 · measure
  },

  {
    id: 'numer',
    spelling: 'numer',
    sourceLang: 'Latin',
    originForm: 'numerus',
    coreImage: '数目·计数',
    order: 71,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // N#54 · score 92 · number
  },

  {
    id: 'quadr',
    spelling: 'quadr',
    sourceLang: 'Latin',
    originForm: 'quattuor',
    coreImage: '四·四角',
    order: 72,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // Q#2 · score 92 · four
  },

  {
    id: 'crit',
    spelling: 'crit',
    sourceLang: 'Ancient Greek',
    originForm: 'κρίνω / κρίσις / κρίμα',
    coreImage: '甄别·分辨',
    order: 73,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // C#126 · score 86 · judge, separate
  },

  {
    id: 'un',
    spelling: 'un',
    sourceLang: 'Latin',
    originForm: 'ūnus / unius',
    coreImage: '单一·合一',
    order: 74,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // U#10 · score 83 · one
  },

  {
    id: 'norm',
    spelling: 'norm',
    sourceLang: 'Latin',
    originForm: 'norma',
    coreImage: '曲尺·规范',
    order: 75,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // N#38 · score 65 · carpenter\'s square
  },

  {
    id: 'prim',
    spelling: 'prim',
    sourceLang: 'Latin',
    originForm: 'primus',
    coreImage: '首先·初始',
    order: 76,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // P#194 · score 65 · first
  },

  {
    id: 'simil',
    spelling: 'simil',
    sourceLang: 'Latin',
    originForm: 'simulo / similis',
    coreImage: '相似·相像',
    order: 77,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // S#104 · score 65 · likeness, imitating
  },

  {
    id: 'oneir',
    spelling: 'oneir',
    sourceLang: 'Ancient Greek',
    originForm: 'ὄνειρος / ὀνειρώσσω / ὀνείρωξις',
    coreImage: '梦境·幻象',
    order: 78,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // O#43 · score 62 · dream
  },

  {
    id: 'psych',
    spelling: 'psych',
    sourceLang: 'Ancient Greek',
    originForm: 'ψύχω / ψυχή / ψυχικός',
    coreImage: '心魂·精神',
    order: 79,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // P#223 · score 62 · mind
  },

  {
    id: 'vol',
    spelling: 'vol',
    sourceLang: 'Latin',
    originForm: 'voluntas / volo',
    coreImage: '意志·心愿',
    order: 80,
    family: 'knowledge-thought',
    homographs: [
      'vol(volo 飞翔·滑翔) —— 见 vol-fly',
    ],
    verificationNote: '待 B 核验：vol-will(voluntas) 与 vol-fly(volāre) 异源',
    // V#64 · score 62 · will
  },

  {
    id: 'dipl',
    spelling: 'dipl',
    sourceLang: 'Ancient Greek',
    originForm: 'διπλόος / δίπλωμα',
    coreImage: '双倍·对折',
    order: 81,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // D#34 · score 59 · twofold
  },

  {
    id: 'phren',
    spelling: 'phren',
    sourceLang: 'Ancient Greek',
    originForm: 'φρήν',
    coreImage: '心·心智',
    order: 82,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // P#94 · score 59 · mind
  },

  {
    id: 'soph',
    spelling: 'soph',
    sourceLang: 'Ancient Greek',
    originForm: 'σοφός / σοφία / σόφισμα',
    coreImage: '智慧·巧智',
    order: 83,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // S#129 · score 59 · wise
  },

  {
    id: 'gno',
    spelling: 'gno',
    sourceLang: 'Ancient Greek',
    originForm: 'γιγνώσκω / γνῶναι, γνωτός / γνωστός',
    coreImage: '认识·知晓',
    order: 84,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // G#34 · score 53 · know
  },

  {
    id: 'hept',
    spelling: 'hept',
    sourceLang: 'Ancient Greek',
    originForm: 'ἑπτά',
    coreImage: '七·七重',
    order: 85,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // H#25 · score 53 · seven
  },

  {
    id: 'ali',
    spelling: 'ali',
    sourceLang: 'Latin',
    originForm: 'alius / alter',
    coreImage: '其他·异己',
    order: 86,
    family: 'knowledge-thought',
    verificationNote: '待 B 核验',
    // A#35 · score 16 · other
  },

  {
    id: 'par-equal',
    spelling: 'par',
    sourceLang: 'Latin',
    originForm: 'par',
    coreImage: '均等·对等',
    order: 119,
    family: 'knowledge-thought',
    homographs: [
      'par(paro 备办·筹措) —— 见 par',
    ],
    verificationNote: '待 B 核验',
    // P#22 · score 16 · equal
  },

  {
    id: 'hed-sweet',
    spelling: 'hed',
    sourceLang: 'Ancient Greek',
    originForm: 'ἥδομαι / ἡδόμενον, ἡδύς / ἡδύτης, σϝηδύς',
    coreImage: '甘甜·惬意',
    order: 162,
    family: 'knowledge-thought',
    homographs: [
      'hed(ἕδος 坐席·安坐) —— 见 hed',
    ],
    verificationNote: '待 B 核验：与 hed-sit 异源',
    // H#12 · score 36 · pleasant, sweet
  },

  // ── 看·出现 ──
  {
    id: 'morph',
    spelling: 'morph',
    sourceLang: 'Ancient Greek',
    originForm: 'μορφή',
    coreImage: '塑形·模样',
    order: 87,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // M#73 · score 206 · form, shape
  },

  {
    id: 'chro',
    spelling: 'chro',
    sourceLang: 'Ancient Greek',
    originForm: 'χρῶμα',
    coreImage: '颜色·染',
    order: 88,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // C#65 · score 107 · color
  },

  {
    id: 'cycl',
    spelling: 'cycl',
    sourceLang: 'Ancient Greek',
    originForm: 'κύκλος / κυκλικός',
    coreImage: '圆环·循环',
    order: 89,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // C#145 · score 101 · circle
  },

  {
    id: 'plan',
    spelling: 'plan',
    sourceLang: 'Latin',
    originForm: 'plānus',
    coreImage: '平坦·平面',
    order: 90,
    family: 'sight-appearance',
    homographs: [
      'plan(πλάνος, πλανάομαι 漂泊·迷途) —— 见 plan-wander',
    ],
    verificationNote: '待 B 核验：plan-flat(Latin planus) 与 plan-wander(Greek planē) 异源',
    // P#123 · score 95 · flat
  },

  {
    id: 'umbr',
    spelling: 'umbr',
    sourceLang: 'Latin',
    originForm: 'umbra',
    coreImage: '阴影·遮蔽',
    order: 91,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // U#9 · score 89 · shade, shadow
  },

  {
    id: 'ops',
    spelling: 'ops',
    sourceLang: 'Ancient Greek',
    originForm: 'ὄψομαι / ὀπτός / ὀπτικός',
    coreImage: '眼睛·目光',
    order: 92,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // O#58 · score 77 · eye
  },

  {
    id: 'xanth',
    spelling: 'xanth',
    sourceLang: 'Ancient Greek',
    originForm: 'ξανθός / ξανθότης',
    coreImage: '金黄·黄色',
    order: 93,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // X#2 · score 77 · yellow
  },

  {
    id: 'monstra',
    spelling: 'monstra',
    sourceLang: 'Latin',
    originForm: 'monstro',
    coreImage: '展示·警示',
    order: 94,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // M#67 · score 71 · show
  },

  {
    id: 'scot',
    spelling: 'scot',
    sourceLang: 'Ancient Greek',
    originForm: 'σκότος / σκοταῖος',
    coreImage: '黑暗·幽暗',
    order: 95,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // S#47 · score 71 · darkness
  },

  {
    id: 'melan',
    spelling: 'melan',
    sourceLang: 'Ancient Greek',
    originForm: 'μέλας / μελανότης',
    coreImage: '黑色·幽暗',
    order: 96,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // M#22 · score 68 · black, dark
  },

  {
    id: 'actin',
    spelling: 'actin',
    sourceLang: 'Ancient Greek',
    originForm: 'ἀκτίς',
    coreImage: '射线·光束',
    order: 97,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // A#14 · score 59 · beam, ray
  },

  {
    id: 'crypt',
    spelling: 'crypt',
    sourceLang: 'Ancient Greek',
    originForm: 'κρύπτω / κρυπτός',
    coreImage: '隐藏·秘密',
    order: 98,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // C#132 · score 59 · hide, hidden
  },

  {
    id: 'color',
    spelling: 'color',
    sourceLang: 'Latin',
    originForm: 'color',
    coreImage: '色彩·染色',
    order: 99,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // C#95 · score 59 · color
  },

  {
    id: 'gyr',
    spelling: 'gyr',
    sourceLang: 'Ancient Greek',
    originForm: 'γῦρος / γυρός',
    coreImage: '圆环·旋环',
    order: 100,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // G#52 · score 56 · ring
  },

  {
    id: 'pand',
    spelling: 'pand',
    sourceLang: 'Latin',
    originForm: 'pando / pansus / passus',
    coreImage: '摊开·铺展',
    order: 101,
    family: 'sight-appearance',
    verificationNote: '待 B 核验：分词 passus 与 pati 的 passus 同形但异源',
    // P#20 · score 56 · spread
  },

  {
    id: 'sema',
    spelling: 'sema',
    sourceLang: 'Ancient Greek',
    originForm: 'σῆμα',
    coreImage: '标志·征象',
    order: 102,
    family: 'sight-appearance',
    verificationNote: '待 B 核验',
    // S#63 · score 56 · sign
  },

  {
    id: 'poli-gray',
    spelling: 'poli',
    sourceLang: 'Ancient Greek',
    originForm: 'πολιός / πολιότης',
    coreImage: '灰白·斑白',
    order: 205,
    family: 'sight-appearance',
    homographs: [
      'poli(πόλις 城邦·都市) —— 见 poli',
    ],
    verificationNote: '待 B 核验：与 polis(城) 异源',
    // P#159 · score 12 · gray, grey
  },

  {
    id: 'cal-beautiful',
    spelling: 'cal',
    sourceLang: 'Ancient Greek',
    originForm: 'καλός / κάλλος / κάλλιστος',
    coreImage: '美丽·华美',
    order: 234,
    family: 'sight-appearance',
    homographs: [
      'cal(caleo 灼热·暖) —— 见 cal',
    ],
    verificationNote: '待 B 核验：cal-beautiful(Greek kalós) 与 cal-heat(Calinus) 异源',
    // C#5 · score 28 · beautiful
  },

  {
    id: 'my-shut',
    spelling: 'my',
    sourceLang: 'Ancient Greek',
    originForm: 'μύω / μύσις',
    coreImage: '闭眼·眯合',
    order: 249,
    family: 'sight-appearance',
    homographs: [
      'my(my 老鼠·鼠) —— 见 my',
    ],
    verificationNote: '待 B 核验：my-shut(Greek muō) 与 my-mouse(Greek mūs) 异源',
    // M#84 · score 12 · shut (the eyes)
  },

  // ── 真理·词语 ──
  {
    id: 'nom-law',
    spelling: 'nom',
    sourceLang: 'Ancient Greek',
    originForm: 'νόμος / νομή',
    coreImage: '法则·秩序',
    order: 19,
    family: 'truth-words',
    homographs: [
      'nom(nōmen 命名) —— 见 nom',
    ],
    verificationNote: '待 B 核验：现有 nom(nōmen 名字) 的同形异义（Greek νόμος）',
    // N#31 · score 61 · arrangement, law, order
  },

  {
    id: 'leg-law',
    spelling: 'leg',
    sourceLang: 'Latin',
    originForm: 'lex / legis',
    coreImage: '法律·规则',
    order: 67,
    family: 'truth-words',
    homographs: [
      'leg(legere 拣选·阅读) —— 见 leg',
      'leg(λέγω 言说·陈述) —— 见 leg-say',
      'leg(lego 遣使·委派) —— 见 leg-send',
    ],
    verificationNote: '待 B 核验：leg-law(Latin lex) 与 leg-read(Latin legere) 是否同源',
    // L#24 · score 65 · law
  },

  {
    id: 'spond',
    spelling: 'spond',
    sourceLang: 'Latin',
    originForm: 'spondeo / sponsus',
    coreImage: '许诺·担保',
    order: 103,
    family: 'truth-words',
    verificationNote: '待 B 核验',
    // S#158 · score 122 · a surety, guarantee; give assurance, promise solemnly
  },

  {
    id: 'graph',
    spelling: 'graph',
    sourceLang: 'Ancient Greek',
    originForm: 'γράφω / γραφικός / γραφή',
    coreImage: '书写·描画',
    order: 104,
    family: 'truth-words',
    verificationNote: '待 B 核验：与 gramm 为同族词干变体（lemma 均为 γράφω）',
    // G#41 · score 119 · draw, write
  },

  {
    id: 'judic',
    spelling: 'judic',
    sourceLang: 'Latin',
    originForm: 'iudex / iūdicis',
    coreImage: '审判·裁断',
    order: 105,
    family: 'truth-words',
    verificationNote: '待 B 核验',
    // J#8 · score 89 · judge
  },

  {
    id: 'gramm',
    spelling: 'gramm',
    sourceLang: 'Ancient Greek',
    originForm: 'γράφω / γράμμα / γραμματικός',
    coreImage: '文字·字迹',
    order: 106,
    family: 'truth-words',
    verificationNote: '待 B 核验：gramm(γράμμα 名词词干) 与 graph(γράφω 动词词干) 同族，lemma 均为 γράφω，是否合并待定',
    // G#38 · score 77 · letter, writing
  },

  {
    id: 'liber',
    spelling: 'liber',
    sourceLang: 'Latin',
    originForm: 'liber / liberare',
    coreImage: '自由·解放',
    order: 107,
    family: 'truth-words',
    verificationNote: '待 B 核验',
    // L#34 · score 62 · free
  },

  {
    id: 'bibl',
    spelling: 'bibl',
    sourceLang: 'Ancient Greek',
    originForm: 'βίβλος / βιβλίον',
    coreImage: '书卷·典籍',
    order: 108,
    family: 'truth-words',
    verificationNote: '待 B 核验',
    // B#15 · score 53 · book
  },

  {
    id: 'cred',
    spelling: 'cred',
    sourceLang: 'Latin',
    originForm: 'credo / creditus',
    coreImage: '相信·信赖',
    order: 109,
    family: 'truth-words',
    verificationNote: '待 B 核验',
    // C#119 · score 53 · believe, trust
  },

  // ── 说·称呼 ──
  {
    id: 'leg-say',
    spelling: 'leg',
    sourceLang: 'Ancient Greek',
    originForm: 'λέγω / λέγεσθαι / λεκτός',
    coreImage: '言说·陈述',
    order: 67,
    family: 'speech-naming',
    homographs: [
      'leg(legere 拣选·阅读) —— 见 leg',
      'leg(lex 法律·规则) —— 见 leg-law',
      'leg(lego 遣使·委派) —— 见 leg-send',
    ],
    verificationNote: '待 B 核验：leg-say(Greek legein 说) 与 leg-read(Latin legere 读) 异源',
    // L#22 · score 74 · say
  },

  {
    id: 'can',
    spelling: 'can',
    sourceLang: 'Latin',
    originForm: 'cano / cantus',
    coreImage: '高歌·鸣唱',
    order: 110,
    family: 'speech-naming',
    homographs: [
      'can(canis 犬·忠犬) —— 见 can-dog',
      'can(κάννα 芦苇·管) —— 见 can-reed',
    ],
    verificationNote: '待 B 核验',
    // C#16 · score 146 · sing
  },

  {
    id: 'onym',
    spelling: 'onym',
    sourceLang: 'Ancient Greek',
    originForm: 'ὄνυμα',
    coreImage: '名字·称号',
    order: 111,
    family: 'speech-naming',
    verificationNote: '待 B 核验',
    // O#49 · score 110 · name
  },

  {
    id: 'liter',
    spelling: 'liter',
    sourceLang: 'Latin',
    originForm: 'littera',
    coreImage: '字母·文句',
    order: 112,
    family: 'speech-naming',
    verificationNote: '待 B 核验',
    // L#46 · score 98 · letter
  },

  {
    id: 'son',
    spelling: 'son',
    sourceLang: 'Latin',
    originForm: 'sonus',
    coreImage: '声响·鸣响',
    order: 113,
    family: 'speech-naming',
    verificationNote: '待 B 核验',
    // S#128 · score 98 · sound
  },

  {
    id: 'nunci',
    spelling: 'nunci',
    sourceLang: 'Latin',
    originForm: 'nuntius',
    coreImage: '通报·宣告',
    order: 114,
    family: 'speech-naming',
    verificationNote: '待 B 核验',
    // N#55 · score 83 · announce
  },

  {
    id: 'not',
    spelling: 'not',
    sourceLang: 'Latin',
    originForm: 'noto',
    coreImage: '标记·注记',
    order: 115,
    family: 'speech-naming',
    verificationNote: '待 B 核验',
    // N#41 · score 74 · letter, mark, note
  },

  {
    id: 'lingu',
    spelling: 'lingu',
    sourceLang: 'Latin',
    originForm: 'lingua',
    coreImage: '舌头·语言',
    order: 116,
    family: 'speech-naming',
    verificationNote: '待 B 核验',
    // L#41 · score 65 · language, tongue
  },

  {
    id: 'gloss',
    spelling: 'gloss',
    sourceLang: 'Ancient Greek',
    originForm: 'γλῶσσα / γλωττίς',
    coreImage: '舌头·方言',
    order: 117,
    family: 'speech-naming',
    verificationNote: '待 B 核验',
    // G#28 · score 62 · tongue
  },

  {
    id: 'cal-call',
    spelling: 'cal',
    sourceLang: 'Latin',
    originForm: 'calo',
    coreImage: '呼唤·召集',
    order: 234,
    family: 'speech-naming',
    homographs: [
      'cal(caleo 灼热·暖) —— 见 cal',
      'cal(καλός 美丽·华美) —— 见 cal-beautiful',
    ],
    verificationNote: '待 B 核验',
    // C#6 · score 30 · call
  },

  // ── 做·产生 ──
  {
    id: 'scind',
    spelling: 'scind',
    sourceLang: 'Latin',
    originForm: 'scindo',
    coreImage: '劈开·切分',
    order: 8,
    family: 'action-making',
    assimilationNotes: 'scind → sciss（分词词干）：rescind / scissors',
    homographs: [
      'sci(scire 知道) —— 见 sci',
    ],
    verificationNote: '待 B 核验：scind/sciss 为词干变体；兑现现有 sci 条目对 sciss 的预告（原为悬空互指）',
    // S#41 · score 12 · split
  },

  {
    id: 'leg-send',
    spelling: 'leg',
    sourceLang: 'Latin',
    originForm: 'lego / legis',
    coreImage: '遣使·委派',
    order: 67,
    family: 'action-making',
    homographs: [
      'leg(legere 拣选·阅读) —— 见 leg',
      'leg(λέγω 言说·陈述) —— 见 leg-say',
      'leg(lex 法律·规则) —— 见 leg-law',
    ],
    verificationNote: '待 B 核验：leg-send(Latin lēgāre) 与 leg-read(Latin legere) 异源',
    // L#25 · score 62 · send
  },

  {
    id: 'hab',
    spelling: 'hab',
    sourceLang: 'Latin',
    originForm: 'habeo / habitus / habitare',
    coreImage: '握有·安居',
    order: 118,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // H#2 · score 176 · have
  },

  {
    id: 'par',
    spelling: 'par',
    sourceLang: 'Latin',
    originForm: 'paro',
    coreImage: '备办·筹措',
    order: 119,
    family: 'action-making',
    homographs: [
      'par(par 均等·对等) —— 见 par-equal',
    ],
    verificationNote: '待 B 核验',
    // P#23 · score 125 · order, prepare, provide, procure
  },

  {
    id: 'erg',
    spelling: 'erg',
    sourceLang: 'Ancient Greek',
    originForm: 'ϝέργον / έργον / ἐργάτης',
    coreImage: '做工·做功',
    order: 120,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // E#30 · score 119 · work
  },

  {
    id: 'caed',
    spelling: 'caed',
    sourceLang: 'Latin',
    originForm: 'caedo / caesus',
    coreImage: '砍伐·杀',
    order: 121,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // C#4 · score 113 · cut, kill
  },

  {
    id: 'the',
    spelling: 'the',
    sourceLang: 'Ancient Greek',
    originForm: 'τίθημι / θετός / θετικός',
    coreImage: '放置·摆定',
    order: 122,
    family: 'action-making',
    homographs: [
      'the(θεός 神明·神性) —— 见 the-god',
    ],
    verificationNote: '待 B 核验：与 the-god(Theos) 异源',
    // T#47 · score 113 · put
  },

  {
    id: 'domin',
    spelling: 'domin',
    sourceLang: 'Latin',
    originForm: 'dominus / domus',
    coreImage: '主宰·统治',
    order: 123,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // D#41 · score 101 · master
  },

  {
    id: 'arch',
    spelling: 'arch',
    sourceLang: 'Ancient Greek',
    originForm: 'ἄρχω / ἄρχων / ἀρχή',
    coreImage: '统治·起始',
    order: 124,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // A#72 · score 98 · ruler
  },

  {
    id: 'lab',
    spelling: 'lab',
    sourceLang: 'Ancient Greek',
    originForm: 'λαμβάνω / λῆψις / λῆμμα',
    coreImage: '抓取·握住',
    order: 125,
    family: 'action-making',
    homographs: [
      'lab(labor 滑落·失足) —— 见 lab-slip',
    ],
    verificationNote: '待 B 核验：lab-grasp(Greek lambanein) 与 lab-slip(Latin labi) 异源',
    // L#2 · score 92 · grasp, seize, take
  },

  {
    id: 'typ',
    spelling: 'typ',
    sourceLang: 'Ancient Greek',
    originForm: 'τύπτω / τύπος / τυπικός',
    coreImage: '印记·模型',
    order: 126,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // T#107 · score 89 · stamp, model
  },

  {
    id: 'mand',
    spelling: 'mand',
    sourceLang: 'Latin',
    originForm: 'mando / mandātus',
    coreImage: '托付·下令',
    order: 127,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // M#13 · score 74 · order, commit
  },

  {
    id: 'tem',
    spelling: 'tem',
    sourceLang: 'Ancient Greek',
    originForm: 'τέμνω / τομός / τόμος',
    coreImage: '切割·切分',
    order: 128,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // T#21 · score 74 · cut
  },

  {
    id: 'trunc',
    spelling: 'trunc',
    sourceLang: 'Latin',
    originForm: 'truncare / truncus',
    coreImage: '截断·砍去',
    order: 129,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // T#100 · score 71 · cut off
  },

  {
    id: 'phag',
    spelling: 'phag',
    sourceLang: 'Ancient Greek',
    originForm: 'φαγεῖν / φαγία',
    coreImage: '吞食·噬',
    order: 130,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // P#76 · score 68 · eat
  },

  {
    id: 'cracy',
    spelling: 'cracy',
    sourceLang: 'Ancient Greek',
    originForm: 'κράτος / κρατία',
    coreImage: '统治·政体',
    order: 131,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // C#115 · score 62 · government, rule, authority
  },

  {
    id: 'pon',
    spelling: 'pon',
    sourceLang: 'Latin',
    originForm: 'pono / positus',
    coreImage: '放置·安置',
    order: 132,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // P#166 · score 62 · put
  },

  {
    id: 'pasc',
    spelling: 'pasc',
    sourceLang: 'Latin',
    originForm: 'pasco / pāstus',
    coreImage: '放牧·喂养',
    order: 133,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // P#29 · score 62 · feed
  },

  {
    id: 'tag',
    spelling: 'tag',
    sourceLang: 'Ancient Greek',
    originForm: 'τάσσω / τακτός / τακτικός',
    coreImage: '编排·整顿',
    order: 134,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // T#5 · score 59 · arrange, order
  },

  {
    id: 'glyph',
    spelling: 'glyph',
    sourceLang: 'Ancient Greek',
    originForm: 'γλύφω / γλυφή / γλυπτός',
    coreImage: '雕刻·刻符',
    order: 135,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // G#32 · score 56 · carve
  },

  {
    id: 'ag',
    spelling: 'ag',
    sourceLang: 'Latin',
    originForm: 'ago / actus',
    coreImage: '驱动·作为',
    order: 136,
    family: 'action-making',
    homographs: [
      'ag(ἄγω 引导·带领) —— 见 ag-lead',
    ],
    verificationNote: '待 B 核验：ag-do(agere) 与 ag-lead(Greek ágein) 是否同源',
    // A#24 · score 53 · do, go, move
  },

  {
    id: 'ag-lead',
    spelling: 'ag',
    sourceLang: 'Ancient Greek',
    originForm: 'ἄγω / ἀγωγός',
    coreImage: '引导·带领',
    order: 136,
    family: 'action-making',
    homographs: [
      'ag(ago 驱动·作为) —— 见 ag',
    ],
    verificationNote: '待 B 核验：与 ag-do(agere) 是否同源',
    // A#25 · score 33 · lead
  },

  {
    id: 'heg',
    spelling: 'heg',
    sourceLang: 'Ancient Greek',
    originForm: 'ἄγω / ἡγέομαι / ἡγούμενος',
    coreImage: '引领·霸权',
    order: 137,
    family: 'action-making',
    verificationNote: '待 B 核验',
    // H#13 · score 53 · lead
  },

  // ── 运动·力量 ──
  {
    id: 'ger-bear',
    spelling: 'ger',
    sourceLang: 'Latin',
    originForm: 'gero / gestus',
    coreImage: '承担·携带',
    order: 66,
    family: 'movement-force',
    verificationNote: '待 B 核验：与 gerōn(老) 异源',
    // G#17 · score 30 · bear, carry
  },

  {
    id: 'vol-fly',
    spelling: 'vol',
    sourceLang: 'Latin',
    originForm: 'volo',
    coreImage: '飞翔·滑翔',
    order: 80,
    family: 'movement-force',
    homographs: [
      'vol(voluntas 意志·心愿) —— 见 vol',
    ],
    verificationNote: '待 B 核验：与 vol-will(voluntas) 异源',
    // V#63 · score 36 · fly
  },

  {
    id: 'plan-wander',
    spelling: 'plan',
    sourceLang: 'Ancient Greek',
    originForm: 'πλάνος, πλανάομαι / πλανάω / πλανητός',
    coreImage: '漂泊·迷途',
    order: 90,
    family: 'movement-force',
    homographs: [
      'plan(plānus 平坦·平面) —— 见 plan',
    ],
    verificationNote: '待 B 核验：例词列疑为 planus(平) 词族，与 planē(漂泊) 不符',
    // P#122 · score 47 · wander
  },

  {
    id: 'lab-slip',
    spelling: 'lab',
    sourceLang: 'Latin',
    originForm: 'labor / lapsus',
    coreImage: '滑落·失足',
    order: 125,
    family: 'movement-force',
    homographs: [
      'lab(λαμβάνω 抓取·握住) —— 见 lab',
    ],
    verificationNote: '待 B 核验',
    // L#3 · score 23 · slide, slip
  },

  {
    id: 'mov',
    spelling: 'mov',
    sourceLang: 'Latin',
    originForm: 'moveo / motus',
    coreImage: '推动·移动',
    order: 138,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // M#75 · score 233 · move, motion
  },

  {
    id: 'tend',
    spelling: 'tend',
    sourceLang: 'Latin',
    originForm: 'tendo',
    coreImage: '绷紧的弦',
    order: 139,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // T#26 · score 218 · stretch, strain
  },

  {
    id: 'jac',
    spelling: 'jac',
    sourceLang: 'Latin',
    originForm: 'jacio / iacio / iectus (jectus)',
    coreImage: '投掷·抛出',
    order: 140,
    family: 'movement-force',
    homographs: [
      'jac(jaceo 躺卧·横陈) —— 见 jac-lie',
    ],
    verificationNote: '待 B 核验：jac-cast(iacere) 与 jac-lie(iacēre) 异源',
    // J#3 · score 188 · cast, throw
  },

  {
    id: 'jac-lie',
    spelling: 'jac',
    sourceLang: 'Latin',
    originForm: 'jaceo',
    coreImage: '躺卧·横陈',
    order: 140,
    family: 'movement-force',
    homographs: [
      'jac(jacio 投掷·抛出) —— 见 jac',
    ],
    verificationNote: '待 B 核验：与 jac-cast(iacere) 异源',
    // J#2 · score 41 · lie
  },

  {
    id: 'bal',
    spelling: 'bal',
    sourceLang: 'Ancient Greek',
    originForm: 'βάλλω / βολή / βλῆμα',
    coreImage: '投石·抛掷',
    order: 141,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // B#4 · score 167 · throw
  },

  {
    id: 'st',
    spelling: 'st',
    sourceLang: 'Ancient Greek',
    originForm: 'ἵστημι',
    coreImage: '扶起·竖立',
    order: 142,
    family: 'movement-force',
    homographs: [
      'st(sto 站立·立定) —— 见 st-stand',
    ],
    verificationNote: '待 B 核验：st-cause-to-stand(Greek hístēmi) 与 st-stand(Latin stāre) 异源',
    // S#164 · score 167 · cause to stand
  },

  {
    id: 'st-stand',
    spelling: 'st',
    sourceLang: 'Latin',
    originForm: 'sto / statuere / status',
    coreImage: '站立·立定',
    order: 142,
    family: 'movement-force',
    homographs: [
      'st(ἵστημι 扶起·竖立) —— 见 st',
    ],
    verificationNote: '待 B 核验：与 st-cause-to-stand(Greek hístēmi) 异源',
    // S#165 · score 146 · stand
  },

  {
    id: 'cad',
    spelling: 'cad',
    sourceLang: 'Latin',
    originForm: 'cado / casus',
    coreImage: '坠落·跌倒',
    order: 143,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // C#3 · score 143 · fall
  },

  {
    id: 'sali',
    spelling: 'sali',
    sourceLang: 'Latin',
    originForm: 'salio / saltus',
    coreImage: '腾跃·跳起',
    order: 144,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // S#8 · score 125 · jump
  },

  {
    id: 'rot',
    spelling: 'rot',
    sourceLang: 'Latin',
    originForm: 'rota / rotāre',
    coreImage: '车轮·旋转',
    order: 145,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // R#40 · score 113 · wheel
  },

  {
    id: 'ba',
    spelling: 'ba',
    sourceLang: 'Ancient Greek',
    originForm: 'βαίνω / βατός / βάσις',
    coreImage: '踏步·行走',
    order: 146,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // B#2 · score 104 · to step
  },

  {
    id: 'trud',
    spelling: 'trud',
    sourceLang: 'Latin',
    originForm: 'trudo / trusus',
    coreImage: '推挤·闯入',
    order: 147,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // T#99 · score 98 · thrust
  },

  {
    id: 'grav',
    spelling: 'grav',
    sourceLang: 'Latin',
    originForm: 'gravis',
    coreImage: '沉重·负重',
    order: 148,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // G#43 · score 95 · heavy
  },

  {
    id: 'kine',
    spelling: 'kine',
    sourceLang: 'Ancient Greek',
    originForm: 'κινέω / κίνησις / κίνημα',
    coreImage: '运动·启动',
    order: 149,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // K#5 · score 95 · movement, motion
  },

  {
    id: 'quati',
    spelling: 'quati',
    sourceLang: 'Latin',
    originForm: 'quatio',
    coreImage: '摇动·震动',
    order: 150,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // Q#9 · score 89 · shake
  },

  {
    id: 'here',
    spelling: 'here',
    sourceLang: 'Latin',
    originForm: 'haereo / haesus',
    coreImage: '黏附·胶着',
    order: 151,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // H#27 · score 80 · cling, stick
  },

  {
    id: 'merge',
    spelling: 'merge',
    sourceLang: 'Latin',
    originForm: 'mergo',
    coreImage: '浸入·沉没',
    order: 152,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // M#35 · score 80 · dip, plunge
  },

  {
    id: 'bar',
    spelling: 'bar',
    sourceLang: 'Ancient Greek',
    originForm: 'βαρύς / βάρος',
    coreImage: '重压·秤砣',
    order: 153,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // B#6 · score 77 · weight, pressure
  },

  {
    id: 'hod',
    spelling: 'hod',
    sourceLang: 'Ancient Greek',
    originForm: 'ὁδός',
    coreImage: '道路·行程',
    order: 154,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // H#46 · score 77 · way
  },

  {
    id: 'pter',
    spelling: 'pter',
    sourceLang: 'Ancient Greek',
    originForm: 'πτερόν / πτέρυξ / πτερίσκος',
    coreImage: '翅膀·羽翼',
    order: 155,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // P#225 · score 77 · wing
  },

  {
    id: 'rhe',
    spelling: 'rhe',
    sourceLang: 'Ancient Greek',
    originForm: 'ῥέω / ῥυτός / ῥύσις',
    coreImage: '流动·流淌',
    order: 156,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // R#26 · score 77 · flow
  },

  {
    id: 'migr',
    spelling: 'migr',
    sourceLang: 'Latin',
    originForm: 'migro',
    coreImage: '迁徙·漂泊',
    order: 157,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // M#43 · score 74 · wander
  },

  {
    id: 'ori',
    spelling: 'ori',
    sourceLang: 'Latin',
    originForm: 'orior / ortus',
    coreImage: '升起·发端',
    order: 158,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // O#73 · score 71 · rise
  },

  {
    id: 'und',
    spelling: 'und',
    sourceLang: 'Latin',
    originForm: 'unda',
    coreImage: '波浪·起伏',
    order: 159,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // U#13 · score 68 · wave
  },

  {
    id: 'sparg',
    spelling: 'sparg',
    sourceLang: 'Latin',
    originForm: 'spargo',
    coreImage: '撒播·飞溅',
    order: 160,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // S#136 · score 65 · scatter, sprinkle
  },

  {
    id: 'volv',
    spelling: 'volv',
    sourceLang: 'Latin',
    originForm: 'volvo / volutus',
    coreImage: '滚动·旋绕',
    order: 161,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // V#65 · score 65 · roll
  },

  {
    id: 'hed',
    spelling: 'hed',
    sourceLang: 'Ancient Greek',
    originForm: 'ἕδος / ἕδρα / ἕζομαι',
    coreImage: '坐席·安坐',
    order: 162,
    family: 'movement-force',
    homographs: [
      'hed(ἥδομαι 甘甜·惬意) —— 见 hed-sweet',
    ],
    verificationNote: '待 B 核验：hed-sit(Greek hézesthai) 与 hed-sweet(Greek hédi) 异源',
    // H#11 · score 62 · sit
  },

  {
    id: 'lev',
    spelling: 'lev',
    sourceLang: 'Latin',
    originForm: 'levare / levis',
    coreImage: '举起·减轻',
    order: 163,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // L#33 · score 62 · lift, light, raise
  },

  {
    id: 'sorb',
    spelling: 'sorb',
    sourceLang: 'Latin',
    originForm: 'sorbeo',
    coreImage: '吸入·啜饮',
    order: 164,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // S#131 · score 62 · suck
  },

  {
    id: 'scand',
    spelling: 'scand',
    sourceLang: 'Latin',
    originForm: 'scando',
    coreImage: '攀登·登爬',
    order: 165,
    family: 'movement-force',
    verificationNote: '待 B 核验',
    // S#28 · score 59 · climb
  },

  {
    id: 'sed',
    spelling: 'sed',
    sourceLang: 'Latin',
    originForm: 'sedeo / sessus',
    coreImage: '坐·安坐',
    order: 166,
    family: 'movement-force',
    homographs: [
      'sed(sedo 安定·镇静) —— 见 sed-calm',
    ],
    verificationNote: '待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并',
    // S#57 · score 59 · sit
  },

  {
    id: 'stell',
    spelling: 'stell',
    sourceLang: 'Ancient Greek',
    originForm: 'στέλλω / στάλσις / στολή',
    coreImage: '派遣·整备',
    order: 167,
    family: 'movement-force',
    homographs: [
      'stell(stella 星辰·星光) —— 见 stell-star',
    ],
    verificationNote: '待 B 核验',
    // S#173 · score 56 · send
  },

  {
    id: 'ten-stretch',
    spelling: 'ten',
    sourceLang: 'Ancient Greek',
    originForm: 'τείνω / τόνος / τονικός',
    coreImage: '拉伸·绷长',
    order: 168,
    family: 'movement-force',
    homographs: [
      'ten(teneo 握住·守住) —— 见 ten',
    ],
    verificationNote: '待 B 核验：ten-stretch(Greek teinein) 与 ten-hold(tenere) 异源',
    // T#24 · score 161 · stretch
  },

  {
    id: 'osm-push',
    spelling: 'osm',
    sourceLang: 'Ancient Greek',
    originForm: 'ὠσμός',
    coreImage: '推压·冲击',
    order: 248,
    family: 'movement-force',
    homographs: [
      'osm(ὀσμή 气味·嗅) —— 见 osm',
    ],
    verificationNote: '待 B 核验：与 osm-odor(ὀσμή) 异源',
    // O#81 · score 20 · push, thrust
  },

  // ── 变化·状态 ──
  {
    id: 'man-stay',
    spelling: 'man',
    sourceLang: 'Latin',
    originForm: 'maneo / mansus',
    coreImage: '停留·恒在',
    order: 25,
    family: 'change-state',
    homographs: [
      'man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy',
      'man(manus 手) —— 见 man',
    ],
    verificationNote: '待 B 核验：现有 man(manus 手) 的同形异义（Latin maneat）',
    // M#11 · score 71 · stay
  },

  {
    id: 'man-crazy',
    spelling: 'man',
    sourceLang: 'Ancient Greek',
    originForm: 'μαίνομαι / μανία / μανικός',
    coreImage: '疯狂·狂乱',
    order: 25,
    family: 'change-state',
    homographs: [
      'man(maneo 停留·恒在) —— 见 man-stay',
      'man(manus 手) —— 见 man',
    ],
    verificationNote: '待 B 核验：现有 man(manus 手) 的同形异义（Greek μαίνομαι）',
    // M#9 · score 35 · crazy
  },

  {
    id: 'man-flow',
    spelling: 'man',
    sourceLang: 'Latin',
    originForm: 'mano / mānātus',
    coreImage: '流淌·漫溢',
    order: 25,
    family: 'change-state',
    homographs: [
      'man(maneo 停留·恒在) —— 见 man-stay',
      'man(μαίνομαι 疯狂·狂乱) —— 见 man-crazy',
      'man(manus 手) —— 见 man',
    ],
    verificationNote: '待 B 核验：现有 man(manus 手) 的同形异义（Latin manō）',
    // M#10 · score 24 · flow
  },

  {
    id: 'vir-venom',
    spelling: 'vir',
    sourceLang: 'Latin',
    originForm: 'vīrus',
    coreImage: '毒液·毒害',
    order: 58,
    family: 'change-state',
    homographs: [
      'vir(vir 丈夫·勇士) —— 见 vir',
      'vir(vireo 青绿·草色) —— 见 vir-green',
    ],
    verificationNote: '待 B 核验：与 vir(男人) 异源',
    // V#52 · score 47 · poison, venom
  },

  {
    id: 'sed-calm',
    spelling: 'sed',
    sourceLang: 'Latin',
    originForm: 'sedo / sedatus',
    coreImage: '安定·镇静',
    order: 166,
    family: 'change-state',
    homographs: [
      'sed(sedeo 坐·安坐) —— 见 sed',
    ],
    verificationNote: '待 B 核验：sed-calm(sedāre) 为 sed-sit(sedēre) 的使动派生，是否合并',
    // S#56 · score 8 · settle, calm
  },

  {
    id: 'ten',
    spelling: 'ten',
    sourceLang: 'Latin',
    originForm: 'teneo / tentus',
    coreImage: '握住·守住',
    order: 168,
    family: 'change-state',
    homographs: [
      'ten(τείνω 拉伸·绷长) —— 见 ten-stretch',
    ],
    verificationNote: '待 B 核验',
    // T#25 · score 257 · hold, keep
  },

  {
    id: 'mod',
    spelling: 'mod',
    sourceLang: 'Latin',
    originForm: 'modus',
    coreImage: '尺度·分寸',
    order: 169,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // M#61 · score 164 · measure, change
  },

  {
    id: 'plic',
    spelling: 'plic',
    sourceLang: 'Latin',
    originForm: 'plico / plicatus',
    coreImage: '折叠·层叠',
    order: 170,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // P#139 · score 122 · fold
  },

  {
    id: 'pati',
    spelling: 'pati',
    sourceLang: 'Latin',
    originForm: 'patior / passus',
    coreImage: '受苦·隐忍',
    order: 171,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // P#38 · score 107 · suffer, feel, endure, permit
  },

  {
    id: 'ly',
    spelling: 'ly',
    sourceLang: 'Ancient Greek',
    originForm: 'λύω / λυτός / λυτικός',
    coreImage: '溶解·松解',
    order: 172,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // L#58 · score 92 · dissolving
  },

  {
    id: 'trep',
    spelling: 'trep',
    sourceLang: 'Ancient Greek',
    originForm: 'τρέπω / τρέψις / τροπικός',
    coreImage: '转向·扭转',
    order: 173,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // T#82 · score 86 · turn
  },

  {
    id: 'min',
    spelling: 'min',
    sourceLang: 'Latin',
    originForm: 'minor / minus',
    coreImage: '减少·缩小',
    order: 174,
    family: 'change-state',
    homographs: [
      'min(mineo 突出·耸立) —— 见 min-jut',
    ],
    verificationNote: '待 B 核验：与 min-jut(mīnēre) 异源',
    // M#49 · score 77 · less, smaller
  },

  {
    id: 'dur',
    spelling: 'dur',
    sourceLang: 'Latin',
    originForm: 'durus / durare',
    coreImage: '坚硬·持久',
    order: 175,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // D#56 · score 74 · hard
  },

  {
    id: 'misc',
    spelling: 'misc',
    sourceLang: 'Latin',
    originForm: 'misceo / mixtus',
    coreImage: '混合·掺杂',
    order: 176,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // M#55 · score 74 · mix
  },

  {
    id: 'lu',
    spelling: 'lu',
    sourceLang: 'Latin',
    originForm: 'luere / diluere / fluere',
    coreImage: '洗涤·冲刷',
    order: 177,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // L#55 · score 71 · wash
  },

  {
    id: 'vari',
    spelling: 'vari',
    sourceLang: 'Latin',
    originForm: 'vario',
    coreImage: '变化·多样',
    order: 178,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // V#11 · score 71 · vary
  },

  {
    id: 'tum',
    spelling: 'tum',
    sourceLang: 'Latin',
    originForm: 'tumeo',
    coreImage: '肿胀·隆起',
    order: 179,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // T#102 · score 62 · be swollen
  },

  {
    id: 'ter',
    spelling: 'ter',
    sourceLang: 'Latin',
    originForm: 'tero / tritus',
    coreImage: '磨·损耗',
    order: 180,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // T#29 · score 59 · rub, wear
  },

  {
    id: 'oxy',
    spelling: 'oxy',
    sourceLang: 'Ancient Greek',
    originForm: 'ὀξύς',
    coreImage: '尖锐·敏锐',
    order: 181,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // O#90 · score 56 · sharp, pointed
  },

  {
    id: 'scler',
    spelling: 'scler',
    sourceLang: 'Ancient Greek',
    originForm: 'σκέλλω / σκληρός / σκληρότης',
    coreImage: '硬化·僵硬',
    order: 182,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // S#42 · score 56 · hard
  },

  {
    id: 'turb',
    spelling: 'turb',
    sourceLang: 'Latin',
    originForm: 'turba',
    coreImage: '搅乱·浑浊',
    order: 183,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // T#103 · score 56 · disturb
  },

  {
    id: 'curv',
    spelling: 'curv',
    sourceLang: 'Latin',
    originForm: 'curvus / curvare',
    coreImage: '弯曲·弧形',
    order: 184,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // C#141 · score 53 · bent
  },

  {
    id: 'frag',
    spelling: 'frag',
    sourceLang: 'Latin',
    originForm: 'frango / frāctus',
    coreImage: '断裂·碎片',
    order: 185,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // F#52 · score 53 · break
  },

  {
    id: 'mis',
    spelling: 'mis',
    sourceLang: 'Ancient Greek',
    originForm: 'μισέω / μῖσος',
    coreImage: '憎恨·嫌恶',
    order: 186,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // M#54 · score 53 · hate
  },

  {
    id: 'stingu',
    spelling: 'stingu',
    sourceLang: 'Latin',
    originForm: 'stinguo',
    coreImage: '熄灭·区隔',
    order: 187,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // S#188 · score 12 · apart
  },

  {
    id: 'iter',
    spelling: 'iter',
    sourceLang: 'Latin',
    originForm: 'iterum / itero',
    coreImage: '重来·反复',
    order: 188,
    family: 'change-state',
    verificationNote: '待 B 核验',
    // I#29 · score 8 · again
  },

  {
    id: 'ser-late',
    spelling: 'ser',
    sourceLang: 'Latin',
    originForm: 'sērus',
    coreImage: '迟晚·滞后',
    order: 217,
    family: 'change-state',
    homographs: [
      'ser(sero 连缀·串接) —— 见 ser',
      'ser(sero 播种·植栽) —— 见 ser-sow',
      'ser(σήρ 蚕丝·绸) —— 见 ser-silk',
      'ser(serum 乳清·浆水) —— 见 ser-whey',
    ],
    verificationNote: '待 B 核验',
    // S#82 · score 18 · late
  },

  {
    id: 'col-strain',
    spelling: 'col',
    sourceLang: 'Latin',
    originForm: 'colare / cōlum',
    coreImage: '过滤·滤清',
    order: 235,
    family: 'change-state',
    homographs: [
      'col(colo 耕作·栖居) —— 见 col',
    ],
    verificationNote: '待 B 核验：与 col-cultivate(colere) 是否同源',
    // C#91 · score 38 · strain
  },

  // ── 结构·身体 ──
  {
    id: 'mit-thread',
    spelling: 'mit',
    sourceLang: 'Ancient Greek',
    originForm: 'μίτος',
    coreImage: '丝线·经纬',
    order: 32,
    family: 'structure-body',
    homographs: [
      'mit(mittere 发送) —— 见 mit',
    ],
    verificationNote: '待 B 核验：现有 mit(mittere 发送) 的同形异义（Greek μίτος）',
    // M#58 · score 16 · thread
  },

  {
    id: 'min-jut',
    spelling: 'min',
    sourceLang: 'Latin',
    originForm: 'mineo',
    coreImage: '突出·耸立',
    order: 174,
    family: 'structure-body',
    homographs: [
      'min(minor 减少·缩小) —— 见 min',
    ],
    verificationNote: '待 B 核验：min(minor 小) 与 min-jut(mīnēre 突出) 异源',
    // M#48 · score 47 · jut
  },

  {
    id: 'ped',
    spelling: 'ped',
    sourceLang: 'Latin',
    originForm: 'pes / pedis',
    coreImage: '脚掌踏地',
    order: 189,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // P#45 · score 185 · foot
  },

  {
    id: 'haem',
    spelling: 'haem',
    sourceLang: 'Ancient Greek',
    originForm: 'αἷμα',
    coreImage: '鲜血',
    order: 190,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // H#4 · score 146 · blood
  },

  {
    id: 'ordin',
    spelling: 'ordin',
    sourceLang: 'Latin',
    originForm: 'ōrdō / ordinis',
    coreImage: '排列·序列',
    order: 191,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // O#69 · score 143 · order
  },

  {
    id: 'centr',
    spelling: 'centr',
    sourceLang: 'Ancient Greek',
    originForm: 'κεντέω / κέντησις / κέντρον',
    coreImage: '中心·圆心',
    order: 192,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#49 · score 140 · center
  },

  {
    id: 'mer',
    spelling: 'mer',
    sourceLang: 'Ancient Greek',
    originForm: 'μείρομαι / μέρος',
    coreImage: '切分·份额',
    order: 193,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // M#33 · score 140 · part
  },

  {
    id: 'soma',
    spelling: 'soma',
    sourceLang: 'Ancient Greek',
    originForm: 'σῶμα',
    coreImage: '躯体·肉身',
    order: 194,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // S#125 · score 125 · body
  },

  {
    id: 'capit',
    spelling: 'capit',
    sourceLang: 'Latin',
    originForm: 'caput / capitis',
    coreImage: '头颅·首要',
    order: 195,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#19 · score 119 · head
  },

  {
    id: 'line',
    spelling: 'line',
    sourceLang: 'Latin',
    originForm: 'linea',
    coreImage: '线条·直线',
    order: 196,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // L#39 · score 116 · line
  },

  {
    id: 'dactyl',
    spelling: 'dactyl',
    sourceLang: 'Ancient Greek',
    originForm: 'δάκτυλος',
    coreImage: '手指·脚趾',
    order: 197,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // D#4 · score 113 · digit, finger, toe
  },

  {
    id: 'oec',
    spelling: 'oec',
    sourceLang: 'Ancient Greek',
    originForm: 'ϝοῖκος / οἶκος',
    coreImage: '家宅·居所',
    order: 198,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // O#19 · score 110 · house
  },

  {
    id: 'loc',
    spelling: 'loc',
    sourceLang: 'Latin',
    originForm: 'locus / locare',
    coreImage: '地点·场所',
    order: 199,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // L#48 · score 104 · place
  },

  {
    id: 'cephal',
    spelling: 'cephal',
    sourceLang: 'Ancient Greek',
    originForm: 'κεφαλή',
    coreImage: '头·脑壳',
    order: 200,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#51 · score 101 · head
  },

  {
    id: 'oste',
    spelling: 'oste',
    sourceLang: 'Ancient Greek',
    originForm: 'ὀστέον / ὀστοῦν',
    coreImage: '骨骼·骨架',
    order: 201,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // O#83 · score 101 · bone
  },

  {
    id: 'jung',
    spelling: 'jung',
    sourceLang: 'Latin',
    originForm: 'iungo / junctus',
    coreImage: '连接·接合',
    order: 202,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // J#10 · score 98 · join
  },

  {
    id: 'dent',
    spelling: 'dent',
    sourceLang: 'Latin',
    originForm: 'dens / dentis',
    coreImage: '牙齿·咬合',
    order: 203,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // D#20 · score 92 · tooth
  },

  {
    id: 'neur',
    spelling: 'neur',
    sourceLang: 'Ancient Greek',
    originForm: 'νεῦρον',
    coreImage: '神经·筋腱',
    order: 204,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // N#23 · score 92 · nerve, sinew
  },

  {
    id: 'poli',
    spelling: 'poli',
    sourceLang: 'Ancient Greek',
    originForm: 'πόλις / πολίτης / πολιτικός',
    coreImage: '城邦·都市',
    order: 205,
    family: 'structure-body',
    verificationNote: '待 B 核验：polis(城) 与 polios(灰) 异源',
    // P#158 · score 89 · city
  },

  {
    id: 'cor',
    spelling: 'cor',
    sourceLang: 'Latin',
    originForm: 'cor / cordis',
    coreImage: '心脏·心',
    order: 206,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#104 · score 86 · heart
  },

  {
    id: 'styl',
    spelling: 'styl',
    sourceLang: 'Ancient Greek',
    originForm: 'στῦλος / στυλόω',
    coreImage: '石柱·支柱',
    order: 207,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // S#204 · score 86 · column, pillar
  },

  {
    id: 'cyt',
    spelling: 'cyt',
    sourceLang: 'Ancient Greek',
    originForm: 'κύτος',
    coreImage: '细胞·腔',
    order: 208,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#149 · score 83 · cell
  },

  {
    id: 'ot',
    spelling: 'ot',
    sourceLang: 'Ancient Greek',
    originForm: 'οὖς',
    coreImage: '耳朵·听',
    order: 209,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // O#87 · score 83 · ear
  },

  {
    id: 'teg',
    spelling: 'teg',
    sourceLang: 'Latin',
    originForm: 'tego / tectus',
    coreImage: '遮盖·屋顶',
    order: 210,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // T#18 · score 83 · cover
  },

  {
    id: 'later',
    spelling: 'later',
    sourceLang: 'Latin',
    originForm: 'latus / lateris',
    coreImage: '侧身·旁侧',
    order: 211,
    family: 'structure-body',
    verificationNote: '待 B 核验：latus 兼有「宽阔/侧面」两义，此处取侧面',
    // L#16 · score 80 · side
  },

  {
    id: 'carn',
    spelling: 'carn',
    sourceLang: 'Latin',
    originForm: 'caro / carnis',
    coreImage: '肉身·血肉',
    order: 212,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#28 · score 77 · flesh
  },

  {
    id: 'soci',
    spelling: 'soci',
    sourceLang: 'Latin',
    originForm: 'socius / socio',
    coreImage: '同伴·结社',
    order: 213,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // S#118 · score 74 · group
  },

  {
    id: 'corn',
    spelling: 'corn',
    sourceLang: 'Latin',
    originForm: 'cornū',
    coreImage: '牛角·号角',
    order: 214,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#107 · score 68 · horn
  },

  {
    id: 'nephr',
    spelling: 'nephr',
    sourceLang: 'Ancient Greek',
    originForm: 'νεφρός',
    coreImage: '肾脏',
    order: 215,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // N#20 · score 68 · kidney
  },

  {
    id: 'stich',
    spelling: 'stich',
    sourceLang: 'Ancient Greek',
    originForm: 'στείχω / στίχος',
    coreImage: '行列·诗行',
    order: 216,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // S#182 · score 68 · line, row
  },

  {
    id: 'ser',
    spelling: 'ser',
    sourceLang: 'Latin',
    originForm: 'sero / sertus',
    coreImage: '连缀·串接',
    order: 217,
    family: 'structure-body',
    homographs: [
      'ser(sero 播种·植栽) —— 见 ser-sow',
    ],
    verificationNote: '待 B 核验：与 ser-sow 或为同动词(serere)异义项',
    // S#80 · score 68 · attach, join
  },

  {
    id: 'zyg',
    spelling: 'zyg',
    sourceLang: 'Ancient Greek',
    originForm: 'ζεύγνυμι / ζεῦγμα / ζυγωτός',
    coreImage: '轭·配对',
    order: 218,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // Z#10 · score 68 · yoke
  },

  {
    id: 'nod',
    spelling: 'nod',
    sourceLang: 'Latin',
    originForm: 'nodus',
    coreImage: '绳结·纠结',
    order: 219,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // N#30 · score 65 · knot
  },

  {
    id: 'odont',
    spelling: 'odont',
    sourceLang: 'Ancient Greek',
    originForm: 'ὀδούς',
    coreImage: '牙齿·齿列',
    order: 220,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // O#16 · score 65 · tooth
  },

  {
    id: 'gastr',
    spelling: 'gastr',
    sourceLang: 'Ancient Greek',
    originForm: 'γαστήρ',
    coreImage: '胃·腹腔',
    order: 221,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // G#9 · score 62 · stomach
  },

  {
    id: 'top',
    spelling: 'top',
    sourceLang: 'Ancient Greek',
    originForm: 'τόπος',
    coreImage: '地点·场所',
    order: 222,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // T#63 · score 62 · place, location
  },

  {
    id: 'cruc',
    spelling: 'cruc',
    sourceLang: 'Latin',
    originForm: 'crux / crucis',
    coreImage: '十字·交叉',
    order: 223,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#128 · score 59 · cross
  },

  {
    id: 'cardi',
    spelling: 'cardi',
    sourceLang: 'Ancient Greek',
    originForm: 'καρδιά',
    coreImage: '心脏·心',
    order: 224,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // C#26 · score 59 · heart
  },

  {
    id: 'stere',
    spelling: 'stere',
    sourceLang: 'Ancient Greek',
    originForm: 'στερεός',
    coreImage: '坚实·立体',
    order: 225,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // S#177 · score 59 · solid
  },

  {
    id: 'ur',
    spelling: 'ur',
    sourceLang: 'Ancient Greek',
    originForm: 'οὐρέω / οὖρον / οὔρησις',
    coreImage: '排尿·尿',
    order: 226,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // U#18 · score 59 · urine
  },

  {
    id: 'gnath',
    spelling: 'gnath',
    sourceLang: 'Ancient Greek',
    originForm: 'γνάθος / γναθμός',
    coreImage: '颌骨·颚',
    order: 227,
    family: 'structure-body',
    verificationNote: '待 B 核验：例词多为分类学名',
    // G#33 · score 56 · jaw
  },

  {
    id: 'dem',
    spelling: 'dem',
    sourceLang: 'Ancient Greek',
    originForm: 'δῆμος',
    coreImage: '民众·人口',
    order: 228,
    family: 'structure-body',
    homographs: [
      'dem(δέμω 建造·筑成) —— 见 dem-build',
    ],
    verificationNote: '待 B 核验：dem-people(dēmos) 与 dem-build(dèmein) 异源',
    // D#16 · score 53 · people
  },

  {
    id: 'dem-build',
    spelling: 'dem',
    sourceLang: 'Ancient Greek',
    originForm: 'δέμω / δῶμα / δομή',
    coreImage: '建造·筑成',
    order: 228,
    family: 'structure-body',
    homographs: [
      'dem(δῆμος 民众·人口) —— 见 dem',
    ],
    verificationNote: '待 B 核验：与 dem-people(dēmos) 异源',
    // D#15 · score 20 · build
  },

  {
    id: 'dors',
    spelling: 'dors',
    sourceLang: 'Latin',
    originForm: 'dorsum',
    coreImage: '背脊·背面',
    order: 229,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // D#45 · score 53 · back
  },

  {
    id: 'lamin',
    spelling: 'lamin',
    sourceLang: 'Latin',
    originForm: 'lāmina',
    coreImage: '薄层·层片',
    order: 230,
    family: 'structure-body',
    verificationNote: '待 B 核验',
    // L#10 · score 53 · layer, slice
  },

  {
    id: 'carp-wrist',
    spelling: 'carp',
    sourceLang: 'Ancient Greek',
    originForm: 'καρπός',
    coreImage: '手腕·腕',
    order: 242,
    family: 'structure-body',
    homographs: [
      'carp(καρπός 果实·收成) —— 见 carp',
    ],
    verificationNote: '待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词',
    // C#30 · score 8 · wrist
  },

  // ── 自然 ──
  {
    id: 'vir-green',
    spelling: 'vir',
    sourceLang: 'Latin',
    originForm: 'vireo',
    coreImage: '青绿·草色',
    order: 58,
    family: 'nature',
    homographs: [
      'vir(vir 丈夫·勇士) —— 见 vir',
      'vir(vīrus 毒液·毒害) —— 见 vir-venom',
    ],
    verificationNote: '待 B 核验：与 vir(男人) 异源',
    // V#51 · score 21 · green
  },

  {
    id: 'can-dog',
    spelling: 'can',
    sourceLang: 'Latin',
    originForm: 'canis',
    coreImage: '犬·忠犬',
    order: 110,
    family: 'nature',
    homographs: [
      'can(cano 高歌·鸣唱) —— 见 can',
      'can(κάννα 芦苇·管) —— 见 can-reed',
    ],
    verificationNote: '待 B 核验：can-dog(Latin canis) 与 can-sing(canere) 异源',
    // C#14 · score 28 · dog
  },

  {
    id: 'can-reed',
    spelling: 'can',
    sourceLang: 'Ancient Greek',
    originForm: 'κάννα / κανών',
    coreImage: '芦苇·管',
    order: 110,
    family: 'nature',
    homographs: [
      'can(cano 高歌·鸣唱) —— 见 can',
      'can(canis 犬·忠犬) —— 见 can-dog',
    ],
    verificationNote: '待 B 核验：can-reed(Greek κάννα) 与 can-sing(canere) 异源',
    // C#15 · score 14 · reed, rod
  },

  {
    id: 'stell-star',
    spelling: 'stell',
    sourceLang: 'Latin',
    originForm: 'stella',
    coreImage: '星辰·星光',
    order: 167,
    family: 'nature',
    homographs: [
      'stell(στέλλω 派遣·整备) —— 见 stell',
    ],
    verificationNote: '待 B 核验',
    // S#174 · score 16 · star
  },

  {
    id: 'ser-silk',
    spelling: 'ser',
    sourceLang: 'Ancient Greek',
    originForm: 'σήρ / σηρικός',
    coreImage: '蚕丝·绸',
    order: 217,
    family: 'nature',
    homographs: [
      'ser(sero 连缀·串接) —— 见 ser',
      'ser(sero 播种·植栽) —— 见 ser-sow',
      'ser(sērus 迟晚·滞后) —— 见 ser-late',
      'ser(serum 乳清·浆水) —— 见 ser-whey',
    ],
    verificationNote: '待 B 核验：ser-silk(Greek σηρικός) 与 Latin serō 异源',
    // S#78 · score 12 · silk
  },

  {
    id: 'ser-whey',
    spelling: 'ser',
    sourceLang: 'Latin',
    originForm: 'serum',
    coreImage: '乳清·浆水',
    order: 217,
    family: 'nature',
    homographs: [
      'ser(sero 连缀·串接) —— 见 ser',
      'ser(sero 播种·植栽) —— 见 ser-sow',
      'ser(sērus 迟晚·滞后) —— 见 ser-late',
      'ser(σήρ 蚕丝·绸) —— 见 ser-silk',
    ],
    verificationNote: '待 B 核验',
    // S#81 · score 11 · whey
  },

  {
    id: 'mont',
    spelling: 'mont',
    sourceLang: 'Latin',
    originForm: 'mons / montis',
    coreImage: '山峦·峰',
    order: 231,
    family: 'nature',
    verificationNote: '待 B 核验',
    // M#68 · score 107 · mountain
  },

  {
    id: 'phos',
    spelling: 'phos',
    sourceLang: 'Ancient Greek',
    originForm: 'φῶς / φωτός',
    coreImage: '光·照亮',
    order: 232,
    family: 'nature',
    verificationNote: '待 B 核验',
    // P#92 · score 107 · light
  },

  {
    id: 'hydr',
    spelling: 'hydr',
    sourceLang: 'Ancient Greek',
    originForm: 'ὕδωρ / ὕδρα',
    coreImage: '水·洪流',
    order: 233,
    family: 'nature',
    verificationNote: '待 B 核验',
    // H#63 · score 104 · water
  },

  {
    id: 'cal',
    spelling: 'cal',
    sourceLang: 'Latin',
    originForm: 'caleo / calor',
    coreImage: '灼热·暖',
    order: 234,
    family: 'nature',
    homographs: [
      'cal(καλός 美丽·华美) —— 见 cal-beautiful',
    ],
    verificationNote: '待 B 核验',
    // C#7 · score 95 · heat
  },

  {
    id: 'col',
    spelling: 'col',
    sourceLang: 'Latin',
    originForm: 'colo / cultus',
    coreImage: '耕作·栖居',
    order: 235,
    family: 'nature',
    verificationNote: '待 B 核验：col-cultivate(colere) 与 col-strain(colare) 是否同源',
    // C#92 · score 95 · cultivate, till, inhabit
  },

  {
    id: 'lumin',
    spelling: 'lumin',
    sourceLang: 'Latin',
    originForm: 'lumen / luminis / luminare',
    coreImage: '光亮·照明',
    order: 236,
    family: 'nature',
    verificationNote: '待 B 核验',
    // L#54 · score 92 · light
  },

  {
    id: 'therm',
    spelling: 'therm',
    sourceLang: 'Ancient Greek',
    originForm: 'θέρω / θέρμη / θερμός',
    coreImage: '温热·暖流',
    order: 237,
    family: 'nature',
    verificationNote: '待 B 核验',
    // T#53 · score 92 · heat, warm
  },

  {
    id: 'nuc',
    spelling: 'nuc',
    sourceLang: 'Latin',
    originForm: 'nux / nucis',
    coreImage: '果核·坚果',
    order: 238,
    family: 'nature',
    verificationNote: '待 B 核验',
    // N#50 · score 89 · nut
  },

  {
    id: 'ge',
    spelling: 'ge',
    sourceLang: 'Ancient Greek',
    originForm: 'γῆ / γαῖα / γεω-',
    coreImage: '大地·土地',
    order: 239,
    family: 'nature',
    verificationNote: '待 B 核验',
    // G#10 · score 83 · earth
  },

  {
    id: 'lith',
    spelling: 'lith',
    sourceLang: 'Ancient Greek',
    originForm: 'λίθος',
    coreImage: '石头·岩',
    order: 240,
    family: 'nature',
    verificationNote: '待 B 核验',
    // L#47 · score 83 · stone
  },

  {
    id: 'zo',
    spelling: 'zo',
    sourceLang: 'Ancient Greek',
    originForm: 'ζῶ / ζῷον',
    coreImage: '动物·生灵',
    order: 241,
    family: 'nature',
    verificationNote: '待 B 核验',
    // Z#8 · score 83 · animal, living being
  },

  {
    id: 'carp',
    spelling: 'carp',
    sourceLang: 'Ancient Greek',
    originForm: 'καρπός',
    coreImage: '果实·收成',
    order: 242,
    family: 'nature',
    homographs: [
      'carp(καρπός 手腕·腕) —— 见 carp-wrist',
    ],
    verificationNote: '待 B 核验：καρπός 兼有「果实/手腕」两义，是否同词',
    // C#29 · score 80 · fruit
  },

  {
    id: 'gran',
    spelling: 'gran',
    sourceLang: 'Latin',
    originForm: 'grānum',
    coreImage: '谷粒·颗粒',
    order: 243,
    family: 'nature',
    verificationNote: '待 B 核验',
    // G#39 · score 77 · grain
  },

  {
    id: 'heli',
    spelling: 'heli',
    sourceLang: 'Ancient Greek',
    originForm: 'ἥλιος',
    coreImage: '太阳·日光',
    order: 244,
    family: 'nature',
    verificationNote: '待 B 核验',
    // H#14 · score 77 · sun
  },

  {
    id: 'anth',
    spelling: 'anth',
    sourceLang: 'Ancient Greek',
    originForm: 'ἀνθέω / ἄνθος / ἄνθησις',
    coreImage: '花朵·绽放',
    order: 245,
    family: 'nature',
    verificationNote: '待 B 核验',
    // A#60 · score 65 · flower
  },

  {
    id: 'cry',
    spelling: 'cry',
    sourceLang: 'Ancient Greek',
    originForm: 'κρύος',
    coreImage: '严寒·冰冻',
    order: 246,
    family: 'nature',
    verificationNote: '待 B 核验',
    // C#130 · score 65 · cold
  },

  {
    id: 'greg',
    spelling: 'greg',
    sourceLang: 'Latin',
    originForm: 'grex / gregis',
    coreImage: '畜群·聚集',
    order: 247,
    family: 'nature',
    verificationNote: '待 B 核验',
    // G#44 · score 65 · flock, herd
  },

  {
    id: 'osm',
    spelling: 'osm',
    sourceLang: 'Ancient Greek',
    originForm: 'ὀσμή / ὄσμησις',
    coreImage: '气味·嗅',
    order: 248,
    family: 'nature',
    homographs: [
      'osm(ὠσμός 推压·冲击) —— 见 osm-push',
    ],
    verificationNote: '待 B 核验：osm-odor(ὀσμή) 与 osm-push(ὦσμα) 异源',
    // O#80 · score 65 · odor
  },

  {
    id: 'my',
    spelling: 'my',
    sourceLang: 'Ancient Greek',
    originForm: 'μῦς, μυός (mûs, muós), μυών',
    coreImage: '老鼠·鼠',
    order: 249,
    family: 'nature',
    homographs: [
      'my(μύω 闭眼·眯合) —— 见 my-shut',
    ],
    verificationNote: '待 B 核验：与 my-shut(Greek muō) 异源',
    // M#83 · score 64 · mouse
  },

  {
    id: 'lun',
    spelling: 'lun',
    sourceLang: 'Latin',
    originForm: 'lūna',
    coreImage: '月亮·月光',
    order: 250,
    family: 'nature',
    verificationNote: '待 B 核验',
    // L#56 · score 62 · moon
  },

  {
    id: 'magnet',
    spelling: 'magnet',
    sourceLang: 'Ancient Greek',
    originForm: 'μάγνης',
    coreImage: '磁石·吸引',
    order: 251,
    family: 'nature',
    verificationNote: '待 B 核验',
    // M#5 · score 62 · lodestone
  },

  {
    id: 'ophi',
    spelling: 'ophi',
    sourceLang: 'Ancient Greek',
    originForm: 'ὄφις',
    coreImage: '蛇·蜿蜒',
    order: 252,
    family: 'nature',
    verificationNote: '待 B 核验',
    // O#55 · score 59 · snake
  },

  {
    id: 'lapid',
    spelling: 'lapid',
    sourceLang: 'Latin',
    originForm: 'lapis / lapidis',
    coreImage: '石头·宝石',
    order: 253,
    family: 'nature',
    verificationNote: '待 B 核验',
    // L#12 · score 56 · stone
  },

  {
    id: 'pan',
    spelling: 'pan',
    sourceLang: 'Latin',
    originForm: 'pānis',
    coreImage: '面包·食粮',
    order: 254,
    family: 'nature',
    verificationNote: '待 B 核验',
    // P#19 · score 56 · bread
  },

  {
    id: 'copr',
    spelling: 'copr',
    sourceLang: 'Ancient Greek',
    originForm: 'κόπρος',
    coreImage: '粪肥·腐殖',
    order: 255,
    family: 'nature',
    verificationNote: '待 B 核验',
    // C#102 · score 53 · dung
  },

  {
    id: 'hort',
    spelling: 'hort',
    sourceLang: 'Latin',
    originForm: 'hortus / horti',
    coreImage: '园圃·庭园',
    order: 256,
    family: 'nature',
    verificationNote: '待 B 核验',
    // H#56 · score 53 · garden
  },

  {
    id: 'metall',
    spelling: 'metall',
    sourceLang: 'Ancient Greek',
    originForm: 'μέταλλον / μεταλλικός',
    coreImage: '矿藏·金属',
    order: 257,
    family: 'nature',
    verificationNote: '待 B 核验',
    // M#38 · score 53 · mine
  },

];
// ===== ROOTS_EXPANSION END（generated by draft-root-definitions.ts）=====

/**
 * 退役词根（D15 M5 · 2026-12-09 用户拍板 A = 退役 / 软删）。
 *
 * 背景：M4 证据闸门下 40 个根逐根 Wiktionary 探测（每词须有英语
 * Etymology + UK/US 双 IPA）无法凑满 5 个合格词，累计证据封锁。
 * 产品面移除但档案零丢失——退役条目仍留存于 ROOTS_BASE /
 * ROOTS_EXPANSION 原始批次（生成器冻结断言依赖其结构，源层不动），
 * 本导出附批次与理由，可复活，并留存简历方法论证据
 * （证据闸门淘汰 40 / 300 = 13.3%）。
 *
 * 效果：ROOTS_SAMPLE 300 → 260，词库只列可教根，在编覆盖率
 * 260 / 260 = 100%，validate 词根 260；root-status / UNVERIFIED
 * 派生集随之收敛（257 = 260 − 3 verified）。
 *
 * 四批清单（与 brief-M5.md §2 一致）：
 *   ① 旧名单 8（draft-rules §7 永久证据封锁）
 *   ② wave-7 换根顶替封锁 4（池词医学/技术 stub 页为主）
 *   ③ wave-8 探测淘汰 20
 *   ④ wave-9 残波淘汰 8（含 my-shut 4/5 触底、hort 语义死）
 */
export const RETIRED_ROOT_IDS = [
  // ① 旧名单 8
  'vern', 'man-flow', 'heb', 'ger', 'scot', 'actin', 'bibl', 'trunc',
  // ② wave-7 顶替封锁 4
  'iter', 'haem', 'soma', 'oste',
  // ③ wave-8 探测淘汰 20
  'poli-gray', 'ot', 'nephr', 'ser-late', 'ser-silk', 'ser-whey',
  'zyg', 'nod', 'odont', 'cardi', 'gnath', 'lamin', 'cal-call', 'nuc',
  'carp-wrist', 'carp', 'cry', 'teg', 'dors', 'col-strain',
  // ④ wave-9 残波淘汰 8
  'osm-push', 'osm', 'my-shut', 'my', 'ophi', 'copr', 'hort', 'metall',
] as const;

export type RetiredRootId = (typeof RETIRED_ROOT_IDS)[number];
export type RetiredRootBatch = 'old-list' | 'wave-7' | 'wave-8' | 'wave-9';

export interface RetiredRootEntry {
  /** 原 RootDefinition 条目，字段与退役前完全一致 */
  root: RootDefinition;
  /** 退役批次（四批之一） */
  batch: RetiredRootBatch;
  /** 退役理由（批次通则，特写根由 RETIRED_SPECIAL_REASON 覆盖） */
  reason: string;
}

const RETIRED_ROOT_BATCH: Record<RetiredRootId, RetiredRootBatch> = {
  vern: 'old-list', 'man-flow': 'old-list', heb: 'old-list', ger: 'old-list',
  scot: 'old-list', actin: 'old-list', bibl: 'old-list', trunc: 'old-list',
  iter: 'wave-7', haem: 'wave-7', soma: 'wave-7', oste: 'wave-7',
  'poli-gray': 'wave-8', ot: 'wave-8', nephr: 'wave-8', 'ser-late': 'wave-8',
  'ser-silk': 'wave-8', 'ser-whey': 'wave-8', zyg: 'wave-8', nod: 'wave-8',
  odont: 'wave-8', cardi: 'wave-8', gnath: 'wave-8', lamin: 'wave-8',
  'cal-call': 'wave-8', nuc: 'wave-8', 'carp-wrist': 'wave-8', carp: 'wave-8',
  cry: 'wave-8', teg: 'wave-8', dors: 'wave-8', 'col-strain': 'wave-8',
  'osm-push': 'wave-9', osm: 'wave-9', 'my-shut': 'wave-9', my: 'wave-9',
  ophi: 'wave-9', copr: 'wave-9', hort: 'wave-9', metall: 'wave-9',
};

const RETIRED_BATCH_REASON: Record<RetiredRootBatch, string> = {
  'old-list':
    '旧名单（draft-rules §7 永久）：Wiktionary 无法凑满 5 个“英语 Etymology + UK/US 双 IPA”合格词，证据封锁',
  'wave-7':
    'wave-7 证据不足整根顶替：候选池以医学/技术 stub 页为主，逐词探测可用词 < 5',
  'wave-8':
    'wave-8 逐根探测淘汰：5 词均无法凑满 Etymology + UK/US IPA 合格证据',
  'wave-9':
    'wave-9 残波探测淘汰：证据不足，无法凑满 5 个合格词',
};

/** 波内特写（探测器测不出的独立闸，须人工守） */
const RETIRED_SPECIAL_REASON: Partial<Record<RetiredRootId, string>> = {
  'my-shut':
    '4/5 触底（距达标最近）：myopia/myopic/mystery/miosis 四铁词齐，第五词全灭（myotic/miotic/myosis 均无独立 Etymology 的薄页）',
  hort:
    '语义死（探测 4/5 不可救）：cohort←cohors、exhort/hortatory←hortor 均非 hortus 园圃，真词仅 horticulture 1 个',
  copr: '3/5：粪肥义英语派生词证据稀薄',
  osm: '3/5：气味义可用词不足',
  metall: '3/5：金属义可用词不足',
  'osm-push': '1/5：推压义几乎无独立证据页',
  my: '0/5：老鼠义无可用合格词',
  ophi: '0/5：蛇义无可用合格词',
};

const ALL_ROOTS: RootDefinition[] = [...ROOTS_BASE, ...ROOTS_EXPANSION];
const ALL_ROOT_BY_ID = new Map(ALL_ROOTS.map((r) => [r.id, r]));

/** 40 条退役根原样档案（批次 + 理由）；清单漂移即抛错，禁止静默丢根 */
export const RETIRED_ROOTS: RetiredRootEntry[] = RETIRED_ROOT_IDS.map((id) => {
  const root = ALL_ROOT_BY_ID.get(id);
  if (!root) {
    throw new Error(`退役根 ${id} 不在 ROOTS_BASE/ROOTS_EXPANSION 中（退役清单漂移？）`);
  }
  const batch = RETIRED_ROOT_BATCH[id];
  return { root, batch, reason: RETIRED_SPECIAL_REASON[id] ?? RETIRED_BATCH_REASON[batch] };
});

/** 退役根 id 集（派生，供过滤与断言） */
export const RETIRED_ROOT_ID_SET: ReadonlySet<string> = new Set(RETIRED_ROOT_IDS);

/** 在编产品清单：300 源条目 − 40 退役 = 260 可教根（每根 5 词 + 1 mm） */
export const ROOTS_SAMPLE: RootDefinition[] = ALL_ROOTS.filter(
  (r) => !RETIRED_ROOT_ID_SET.has(r.id),
);
