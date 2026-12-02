/**
 * M4 wave-1（2026-12-02）追加 30 根 / 150 词（ledger 单写者）。
 * 候选词选词台账（D15 M1）：Claude 人工选词结果 —— 10 个无词根 × 5 词。
 *
 * 性质与红线：
 *  - 台账（ledger），不是成品词卡：pos/cefr 为 **Claude 估计值（ai-draft）**，
 *    M2 机械证据层（词源/IPA/CEFR 依据）落库前，不得视为已核验数据；
 *  - origin='harvest'：词来自机械词池（scripts/candidate-harvest.ts，
 *    拼写匹配 + 示例含根拼写），validate-candidates 闸门强制 ∈ pool；
 *  - origin='claude-fallback'：机械层不可达（池枯竭或同形异义语义错位），
 *    由 Claude 依 RootDefinition.originForm 补的同源真实词，**必须**在
 *    FALLBACK_ROOTS 登记理由；不编造词、不编造词源结论；
 *  - 选词口径：优先 C1+ 进阶词、词根可见、词性可教；同形异义根（noc-*、ment-*）
 *    按 coreImage 分流，机械层同池、台账层分家。
 *
 * M2 修订（2026-12-02，执行 brief「缺证据 → 换 selected 下一候选重取」）：
 *  - vern 整根顶替为 sco——spring 义词（vernation/vernate/vernalize/vernant）的
 *    Wiktionary 英语词条均无 English Pronunciation 段，无法满足 5 词证据齐备；
 *  - orthosis → orthotic、nociception → innocence、incommensurate → mensuration——
 *    同因英语读音缺失，换池内下一候选（orthotic 而非 orthodoxy：后者为 orth+doxa
 *    双词根复合，过不了单 root 词素闸门）。
 *  每次换入词均经 Wiktionary 英语章节审计：页面首个 Pronunciation 须属 English
 *  （extractSection 当前为全页首个匹配，无英语作用域——审计替代修复，见 STATUS 偏差）。
 * M4 wave-1 证据审计换词（2026-12-02，brief「缺证据换下一候选」）：man-flow→pend
 * （manāre 族英语词条几乎全部无 Pronunciation 段，整根顶替，与 vern 同处置）、
 * impermanent→immanent、impermanence→permanence、mitospore→mitosome——
 * 8 个换入词 batch:fetch 8/8 词源+IPA 齐。
 */
import type { Cefr, Pos } from '../../src/types/schema';

/** 选词来源：机械池 vs Claude 补词（fallback 须登记理由） */
export type CandidateOrigin = 'harvest' | 'claude-fallback';

export interface SelectedCandidate {
  rootId: string;
  surface: string;
  /** 主词性（ai-draft 估计，M2 核验） */
  pos: Pos;
  /** CEFR（ai-draft 估计，M2 依据 NGSL/Oxford 5000 等核验） */
  cefr: Cefr;
  origin: CandidateOrigin;
  /** 可选备注（证据线索、特殊口径） */
  note?: string;
}

export interface FallbackRootEntry {
  rootId: string;
  /** 为什么机械池不可用：行号/拼写不相交/语义错位 + 补词依据 */
  reason: string;
}

/** 10 根 × 5 词（rootId 顺序 = order 升序，同 order 按 ROOTS_SAMPLE 输入序） */
export const SELECTED_CANDIDATES: SelectedCandidate[] = [
  // ── orth（order 3，直·正）池 17，全部 harvest ─────────────────
  { rootId: 'orth', surface: 'orthodox', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'orth', surface: 'orthodontist', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'orth', surface: 'orthopedic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'orth', surface: 'orthographic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'orth', surface: 'orthotic', pos: 'adj', cefr: 'C1', origin: 'harvest' },


  // ── noc-know（order 6，知道）池被 noc-harm 行占满，fallback ×5 ────
  { rootId: 'noc-know', surface: 'notice', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'noc-know', surface: 'notify', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'noc-know', surface: 'notion', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'noc-know', surface: 'noble', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'noc-know', surface: 'notorious', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── noc-harm（order 6，伤害）池 11，全部 harvest ────────────────
  { rootId: 'noc-harm', surface: 'innocent', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'noc-harm', surface: 'innocuous', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'noc-harm', surface: 'nocebo', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'noc-harm', surface: 'innocence', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'noc-harm', surface: 'nocuous', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── nov（order 7，新）池 19，全部 harvest ──────────────────────
  { rootId: 'nov', surface: 'innovation', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nov', surface: 'innovative', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nov', surface: 'novice', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nov', surface: 'renovation', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nov', surface: 'novitiate', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── sci（order 8，知道）池 10，全部 harvest ────────────────────
  { rootId: 'sci', surface: 'conscience', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'sci', surface: 'conscious', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'sci', surface: 'conscientious', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sci', surface: 'omniscient', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sci', surface: 'prescient', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── scind（order 8，劈开·切分）池 1（rescind），fallback ×4 ───────
  { rootId: 'scind', surface: 'rescind', pos: 'v', cefr: 'C1', origin: 'harvest' },
  {
    rootId: 'scind',
    surface: 'scissors',
    pos: 'n',
    cefr: 'B2',
    origin: 'claude-fallback',
    note: 'S#41 行机械证据，因表面不含 scind 被包含闸门滤出（sciss 变体），故记 fallback',
  },
  { rootId: 'scind', surface: 'rescission', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'scind', surface: 'scissile', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'scind', surface: 'scissure', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── ment（order 9，心智）池 7（M#32 mens 行），全部 harvest ───────
  { rootId: 'ment', surface: 'mental', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ment', surface: 'mentality', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ment', surface: 'dementia', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ment', surface: 'memento', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ment', surface: 'dement', pos: 'v', cefr: 'C2', origin: 'harvest' },

  // ── ment-measure（order 9，测量）池被 mens mind 行占满，fallback ×5 ──
  { rootId: 'ment-measure', surface: 'measurement', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'ment-measure', surface: 'dimension', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'ment-measure', surface: 'immense', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'ment-measure', surface: 'commensurate', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ment-measure', surface: 'mensuration', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── vid（order 10，看见）池 15，全部 harvest ───────────────────
  { rootId: 'vid', surface: 'evident', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vid', surface: 'providence', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vid', surface: 'invidious', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vid', surface: 'improvident', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vid', surface: 'videlicet', pos: 'adv', cefr: 'C2', origin: 'harvest' },

  // ── sco（order 12，观察）池 0；M2 顶替 vern（spring 义词英语读音不可得），fallback ×5 ──
  { rootId: 'sco', surface: 'scope', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'sco', surface: 'microscope', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'sco', surface: 'telescope', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'sco', surface: 'periscope', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'sco', surface: 'stethoscope', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── M4 wave-1（2026-12-02）：30 根 × 5 词，顺序 = order 升序 ───────────────

  // ── phane（order 13，显现）池 0，fallback ×5 ────────────────────────────────
  { rootId: 'phane', surface: 'phenomenon', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'phane', surface: 'epiphany', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'phane', surface: 'phantom', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'phane', surface: 'diaphanous', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'phane', surface: 'theophany', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── ver（order 14，真实）池 8，全部 harvest ──────────────────────────────────
  { rootId: 'ver', surface: 'verify', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ver', surface: 'veracious', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ver', surface: 'verity', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ver', surface: 'verisimilar', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'ver', surface: 'verisimilitude', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── dict（order 15，说·断言）池 16，全部 harvest ────────────────────────────
  { rootId: 'dict', surface: 'contradict', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dict', surface: 'dictate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dict', surface: 'verdict', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dict', surface: 'edict', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'dict', surface: 'indictment', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── verb（order 16，词语）池 3，fallback ×2 ─────────────────────────────────
  { rootId: 'verb', surface: 'verbal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'verb', surface: 'verbatim', pos: 'adv', cefr: 'B2', origin: 'harvest' },
  { rootId: 'verb', surface: 'verbosity', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'verb', surface: 'proverb', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'verb', surface: 'verbose', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── log（order 17，言说·理性）池 31，全部 harvest ───────────────────────────
  { rootId: 'log', surface: 'logic', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'log', surface: 'etymology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'log', surface: 'neologism', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'log', surface: 'monologue', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'log', surface: 'morphological', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── voc（order 18，召唤·发声）池 35，全部 harvest ───────────────────────────
  { rootId: 'voc', surface: 'advocate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'voc', surface: 'equivocal', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'voc', surface: 'evocative', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'voc', surface: 'revocation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'voc', surface: 'vociferous', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── nom（order 19，命名 nōmen）池被 nomos 法则行占满，fallback ×5 ───────────
  { rootId: 'nom', surface: 'nominate', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'nom', surface: 'nominal', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'nom', surface: 'nomenclature', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'nom', surface: 'ignominy', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'nom', surface: 'misnomer', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── nom-law（order 19，法则·秩序 νόμος）池 27，全部 harvest ─────────────────
  { rootId: 'nom-law', surface: 'autonomy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nom-law', surface: 'antinomy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'nom-law', surface: 'anomie', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'nom-law', surface: 'taxonomy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'nom-law', surface: 'nomothetic', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── ora（order 20，嘴·恳求）池 12，全部 harvest ─────────────────────────────
  { rootId: 'ora', surface: 'oracle', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ora', surface: 'oration', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ora', surface: 'orator', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ora', surface: 'inexorable', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ora', surface: 'oratory', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── loq（order 21，健谈）池 0，fallback ×5 ──────────────────────────────────
  { rootId: 'loq', surface: 'eloquent', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'loq', surface: 'loquacious', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'loq', surface: 'elocution', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'loq', surface: 'circumlocution', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'loq', surface: 'interlocutor', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── fac（order 22，做·制造 facere）池 43，全部 harvest ──────────────────────
  { rootId: 'fac', surface: 'facilitate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'fac', surface: 'artifact', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'fac', surface: 'facsimile', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'fac', surface: 'factitious', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'fac', surface: 'benefactor', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── fic（order 23，做·制造 弱化词干）池 36，全部 harvest ────────────────────
  { rootId: 'fic', surface: 'efficient', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'fic', surface: 'proficient', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'fic', surface: 'prolific', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'fic', surface: 'efficacy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'fic', surface: 'sacrifice', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── struct（order 24，建造·堆叠）池 6，全部 harvest ─────────────────────────
  { rootId: 'struct', surface: 'construct', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'struct', surface: 'construction', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'struct', surface: 'instruct', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'struct', surface: 'obstruct', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'struct', surface: 'structure', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── man（order 25，手 manus）共享池，全部 harvest ───────────────────────────
  { rootId: 'man', surface: 'manuscript', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'man', surface: 'emancipate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'man', surface: 'manufacture', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'man', surface: 'manifest', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'man', surface: 'maneuver', pos: 'v', cefr: 'B2', origin: 'harvest' },

  // ── man-stay（order 25，停留·恒在 maneo）共享池，全部 harvest ───────────────
  { rootId: 'man-stay', surface: 'permanent', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'man-stay', surface: 'immanent', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'man-stay', surface: 'permanence', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'man-stay', surface: 'manor', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'man-stay', surface: 'mansion', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── man-crazy（order 25，疯狂 μαίνομαι）共享池，全部 harvest ────────────────
  { rootId: 'man-crazy', surface: 'mania', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'man-crazy', surface: 'maniac', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'man-crazy', surface: 'manic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'man-crazy', surface: 'megalomania', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'man-crazy', surface: 'kleptomania', pos: 'n', cefr: 'C1', origin: 'harvest' },


  // ── op（order 26，劳动 opus）池 3 均非 opus 义，fallback ×5 ────────────────
  { rootId: 'op', surface: 'opera', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'op', surface: 'cooperate', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'op', surface: 'cooperative', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'op', surface: 'operator', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'op', surface: 'operetta', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── port（order 27，搬运 portāre）池 15，全部 harvest ───────────────────────
  { rootId: 'port', surface: 'export', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'port', surface: 'import', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'port', surface: 'transport', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'port', surface: 'portable', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'port', surface: 'purport', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── porta（order 27，门 porta）池仅 portal/porter 门义，fallback ×3 ─────────
  { rootId: 'porta', surface: 'portal', pos: 'n', cefr: 'B2', origin: 'harvest' },
  {
    rootId: 'porta',
    surface: 'porter',
    pos: 'n',
    cefr: 'B2',
    origin: 'harvest',
    note: '门房义（porter 另有 portāre 搬运同形异义，按 coreImage 取门房义）',
  },
  { rootId: 'porta', surface: 'porch', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'porta', surface: 'portcullis', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'porta', surface: 'portico', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── duct（order 28，引导 dūcere）池 2，fallback ×3 ──────────────────────────
  { rootId: 'duct', surface: 'abduct', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'duct', surface: 'adduct', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'duct', surface: 'conduct', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'duct', surface: 'deduct', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'duct', surface: 'induction', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── gress（order 29，行走 gradī）池 6，全部 harvest ─────────────────────────
  { rootId: 'gress', surface: 'progress', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gress', surface: 'aggression', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gress', surface: 'transgress', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gress', surface: 'regress', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gress', surface: 'ingress', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── tract（order 30，拉·拖 trahere）池 9，全部 harvest ──────────────────────
  { rootId: 'tract', surface: 'attract', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'tract', surface: 'abstract', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'tract', surface: 'contract', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'tract', surface: 'retract', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'tract', surface: 'detract', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── pel（order 31，推动 pellere）池 3 均非 pellere 义，fallback ×5 ──────────
  { rootId: 'pel', surface: 'compel', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pel', surface: 'expel', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'pel', surface: 'propel', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pel', surface: 'repel', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pel', surface: 'impulse', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },

  // ── mit（order 32，发送 mittere）池 42，全部 harvest ────────────────────────
  { rootId: 'mit', surface: 'transmit', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'mit', surface: 'commit', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'mit', surface: 'admit', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'mit', surface: 'intermittent', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mit', surface: 'remit', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── mit-thread（order 32，丝线 μίτος）M#58 仅 3 词，fallback ×2 ────────────
  { rootId: 'mit-thread', surface: 'mitosis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mit-thread', surface: 'mitochondrion', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mit-thread', surface: 'mitosome', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'mit-thread', surface: 'mitotic', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'mit-thread', surface: 'mitochondrial', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── vers（order 33，转动 vertere）池 18，全部 harvest ───────────────────────
  { rootId: 'vers', surface: 'converse', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vers', surface: 'adverse', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vers', surface: 'controversy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vers', surface: 'reverse', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vers', surface: 'versatile', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── rupt（order 34，破裂 rumpere）池 27，全部 harvest ───────────────────────
  { rootId: 'rupt', surface: 'corrupt', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'rupt', surface: 'interrupt', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'rupt', surface: 'abrupt', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'rupt', surface: 'disrupt', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'rupt', surface: 'rupture', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── form（order 35，形状 fōrma）池 11，全部 harvest ─────────────────────────
  { rootId: 'form', surface: 'formal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'form', surface: 'formation', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'form', surface: 'formula', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'form', surface: 'formulate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'form', surface: 'conform', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── press（order 36，按压 premere）池 25，全部 harvest ──────────────────────
  { rootId: 'press', surface: 'express', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'press', surface: 'impression', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'press', surface: 'impressive', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'press', surface: 'suppress', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'press', surface: 'oppress', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── pend（order 37，悬挂 pendēre）池 5（P#55 pend=hang 行），M4 证据审计顶替 man-flow，全部 harvest ──
  { rootId: 'pend', surface: 'append', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pend', surface: 'pendant', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pend', surface: 'pending', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pend', surface: 'pendulum', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pend', surface: 'suspend', pos: 'v', cefr: 'B2', origin: 'harvest' },
];

/** Claude fallback 登记（根枯竭或同形异义语义错位，附证据级理由） */
export const FALLBACK_ROOTS: FallbackRootEntry[] = [
  {
    rootId: 'noc-know',
    reason:
      "拼写 'noc' 命中的 N#28 行为 nocēre（伤害）义，know 义池被同形异义 harm 行占满；gnosc（know）行 G#35 拼写 'gnosc' 与冻结 'noc' 不相交，机械层不可达 → 5 词全部 Claude 依 originForm noscere 补，M2 词源证据核验",
  },
  {
    rootId: 'scind',
    reason:
      "池仅 rescind 1 词（S#41 行 scissors 因表面不含 'scind' 被包含闸门滤出）；缺口 4 词 Claude 依 scind→sciss 词干变体补，M2 词源证据核验",
  },
  {
    rootId: 'ment-measure',
    reason:
      "拼写 'ment' 命中的 M#32 行为 mens（心智）义，测量义池被同形异义 mind 行占满；mensur（measure）行 M#31 拼写 'mensur' 与冻结 'ment' 不相交，机械层不可达 → 5 词全部 Claude 依 originForm metīri/mēnsus 补（与 M#31 同源），M2 词源证据核验",
  },
  {
    rootId: 'sco',
    reason:
      "机械池 0/5（冻结拼写 'sco' 无候选行命中）；M2 顶替 vern（spring 义词 Wiktionary 英语词条均缺 English Pronunciation 段）→ 5 词全部 Claude 依 RootDefinition.originForm（观察）补：scope/microscope/telescope/periscope/stethoscope，换入前已审计英语读音齐备，M2 词源证据核验",
  },
  // ── M4 wave-1（2026-12-02）追加 10 根 ─────────────────────────────────────
  {
    rootId: 'phane',
    reason:
      '机械池 0/5（M4 wave-1 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；冻结拼写 phane 无候选行命中，补 phenomenon/epiphany/phantom/diaphanous/theophany（希腊语 phainein 显现）',
  },
  {
    rootId: 'verb',
    reason:
      '机械池 3/5（M4 wave-1 批量登记）；缺口 2 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；池仅 verbal/verbatim/verbosity，补 proverb（proverbum）与 verbose（verbōsus）',
  },
  {
    rootId: 'nom',
    reason:
      '机械池 27/5（M4 wave-1 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；N#17/N#31 行均为 νόμος/νέμω 法则·秩序义，与 nōmen 命名义语义错位（法则义词已归 nom-law），池可用 0 词，故全根补 nominate/nominal/nomenclature/ignominy/misnomer',
  },
  {
    rootId: 'loq',
    reason:
      '机械池 0/5（M4 wave-1 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；冻结拼写 loq 无候选行命中，补 eloquent/loquacious/elocution/circumlocution/interlocutor',
  },
  {
    rootId: 'op',
    reason:
      '机械池 3/5（M4 wave-1 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；池 oppose 为 ob-+ponere、metope/opaion 为希腊语源，均非 opus/operis 劳动义，可用 0 词，故全根补 opera/cooperate/cooperative/operator/operetta',
  },
  {
    rootId: 'porta',
    reason:
      '机械池 15/5（M4 wave-1 批量登记）；缺口 3 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；P#174 行 portāre 搬运义与 porta 门义混排，门义池仅 portal/porter 2 词（porter 取门房义），补 porch/portcullis/portico（均 Latin porta 门家族）',
  },
  {
    rootId: 'duct',
    reason:
      '机械池 2/5（M4 wave-1 批量登记）；缺口 3 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；池仅 abduct/adduct（表层含 duct），补 conduct/deduct/induction（Latin dūcere 引导家族）',
  },
  {
    rootId: 'pel',
    reason:
      '机械池 3/5（M4 wave-1 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；池 pelite/pelitic 源自希腊语 pēlos（黏土），pellucid 为前缀 per-+lucidus（穿透发光），均非 pellere 推动义，可用 0 词，故全根补 compel/expel/propel/repel/impulse',
  },
  {
    rootId: 'mit-thread',
    reason:
      '机械池 42/5（M4 wave-1 批量登记）；丝线义池内可收 mitosis/mitochondrion/mitospore 3 词，但 mitospore 的 Wiktionary 英语词条无 Pronunciation 段已换出（M4 证据审计）；缺口 3 词 Claude 补：mitotic/mitochondrial（同 mitos 丝线家族）+ mitosome（换入，英语读音齐）',
  },
];
