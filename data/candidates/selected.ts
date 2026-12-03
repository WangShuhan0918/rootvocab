/**
 * M4 wave-3（2026-12-03）追加 30 根 / 150 词（ledger 单写者）。
 * M4 wave-2（2026-12-02）追加 30 根 / 150 词（ledger 单写者）。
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
 * M4 wave-2 证据审计换词（2026-12-03，brief「缺证据换下一候选」）：heb→cresc
 * （青春·少年义 Wiktionary 英语词条 14 词池 + ephebe/Hebe 等全域穷举，仅
 * ephebe/hebetic/hebephrenia 3 词有 English Pronunciation，不足 5，整根顶替，
 * 与 vern/man-flow 同处置）；换词 12 处：card endocardium→pericardium、
 * myocardium→tachycardia，nas nasolabial→nasalis，
 * pater paterfamilias→patrimony、compaternity→patriarch（池枯竭转 fallback），
 * speir spermatogenesis→spermatic，gyn gynophobia→gynoid，
 * andr polyandrous→andrology，vir-venom retrovirus→rotavirus，
 * vir-green viridian→verdure、viridity→virescent，blast blastema→blastoderm——
 * 17 个换入词（含 cresc 5 词）batch:fetch 词源+IPA 齐，且逐一审计页面首个
 * Pronunciation 属 English、首个 Etymology 属 English（审计 PASS 17/17）。
 * M4 wave-3（2026-12-03）追加 30 根 / 150 词；证据前置审计完成：150 词
 * batch:fetch（首趟 429×80 → 新增 --delay-ms=6000 重跑全清），21 词真缺
 * English /.../ IPA → 换词 19 处 + ger→plan-wander 整根顶替（第 4 个证据封锁
 * 根：γέρων/γῆρας 全家族 Wiktionary 英语词条仅 geriatric/gerontocracy/progeria
 * 3 词可读，与 vern/man-flow/heb 同处置）；24 换入词证据全齐，逐一审计首个
 * Pronunciation + 首个 Etymology 属 English：候选 chroma 因 Etymology 属
 * Translingual 弃用改 chromium，最终 PASS 24/24；起草阶段补换 1 处：curate 的
 * 缓存引文为名词义（clergyman）与动词卡不符，换池内 accurate（第 25 换入词，
 * 英文审计 PASS，最终 25/25）；英语作用域根治（D17）后补换 2 处：pending 的英语块
 * 无 Etymology 章节（原引文被印尼语块污染，重取后为 null）→ depend；mitotic 的英语块
 * 无任何词源内容（原引文为罗马尼亚语块）→ samite（词源明写 μίτος thread）——第
 * 26/27 换入词，英文审计 PASS；已顶替不再回流 fillable：
 * vern→sco、man-flow→pend、heb→cresc、ger→plan-wander；fallback 8 根。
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
  { rootId: 'mit-thread', surface: 'samite', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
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

  // ── pend（order 37，悬挂 pendēre）池 5（P#55 pend=hang 行），M4 证据审计顶替 man-flow；M4 wave-3 换词 4 harvest + 1 fallback ──
  { rootId: 'pend', surface: 'append', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pend', surface: 'pendant', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pend', surface: 'depend', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'pend', surface: 'pendulum', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pend', surface: 'suspend', pos: 'v', cefr: 'B2', origin: 'harvest' },

  // ── M4 wave-2（2026-12-02）：30 根 × 5 词 ─────────────────────────────────────

  // ── cess（order 38，行走·退让）池 2，fallback ×3 ────────────────────────────
  { rootId: 'cess', surface: 'procession', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cess', surface: 'success', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cess', surface: 'access', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'cess', surface: 'succession', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'cess', surface: 'concession', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── scrib（order 39，书写）池 6，取 5 harvest ───────────────────────────────
  { rootId: 'scrib', surface: 'describe', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'scrib', surface: 'scribe', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'scrib', surface: 'prescribe', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'scrib', surface: 'subscribe', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'scrib', surface: 'scribble', pos: 'v', cefr: 'B2', origin: 'harvest' },

  // ── spir（order 40，呼吸）池 6，取 5 harvest ────────────────────────────────
  { rootId: 'spir', surface: 'aspire', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'spir', surface: 'inspire', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'spir', surface: 'conspire', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'spir', surface: 'respiration', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'spir', surface: 'spirit', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── pend-body（order 41，称量·支出）共享 pend 池全为悬挂义，fallback ×5 ─────
  { rootId: 'pend-body', surface: 'spend', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'pend-body', surface: 'expense', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'pend-body', surface: 'expend', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pend-body', surface: 'compensate', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pend-body', surface: 'dispense', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },

  // ── card（order 42，心脏）池 0，fallback ×5 ─────────────────────────────────
  { rootId: 'card', surface: 'cardiac', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'card', surface: 'cardiology', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'card', surface: 'electrocardiogram', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'card', surface: 'pericardium', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'card', surface: 'tachycardia', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── corp（order 43，躯体）池 0，fallback ×5 ─────────────────────────────────
  { rootId: 'corp', surface: 'corporate', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'corp', surface: 'corporation', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'corp', surface: 'corpus', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'corp', surface: 'corporal', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'corp', surface: 'corporeal', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── nas（order 44，鼻子）池 7，取 5 harvest ─────────────────────────────────
  { rootId: 'nas', surface: 'nasal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nas', surface: 'intranasal', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'nas', surface: 'nasality', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'nas', surface: 'nasalis', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'nas', surface: 'nasalance', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── aqu（order 45，水）池 14，取 5 harvest ──────────────────────────────────
  { rootId: 'aqu', surface: 'aquatic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'aqu', surface: 'aquarium', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'aqu', surface: 'aquaculture', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'aqu', surface: 'aqueduct', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'aqu', surface: 'aquifer', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── terr（order 46，土地）共享池，取 5 土地义 harvest ────────────────────────
  { rootId: 'terr', surface: 'terrain', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'terr', surface: 'terrestrial', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'terr', surface: 'territory', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'terr', surface: 'subterranean', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'terr', surface: 'terrace', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── terre（order 46，恐吓）共享池全为土地义，fallback ×5 ─────────────────────
  { rootId: 'terre', surface: 'terror', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'terre', surface: 'terrible', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'terre', surface: 'terrific', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'terre', surface: 'terrify', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'terre', surface: 'deter', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },

  // ── phon（order 47，声音）池 54，取 5 harvest ───────────────────────────────
  { rootId: 'phon', surface: 'phone', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'phon', surface: 'phonetic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'phon', surface: 'phonetics', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'phon', surface: 'phonology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'phon', surface: 'symphony', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── chron（order 48，时间）池 24，取 5 harvest ──────────────────────────────
  { rootId: 'chron', surface: 'chronic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'chron', surface: 'chronology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'chron', surface: 'chronicle', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'chron', surface: 'synchronize', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'chron', surface: 'asynchronous', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── path（order 49，感受·受苦）池 24，取 5 harvest ───────────────────────────
  { rootId: 'path', surface: 'empathy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'path', surface: 'sympathy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'path', surface: 'antipathy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'path', surface: 'apathetic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'path', surface: 'pathology', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── luc（order 50，光）池 24，取 5 harvest ──────────────────────────────────
  { rootId: 'luc', surface: 'lucid', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'luc', surface: 'translucent', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'luc', surface: 'elucidate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'luc', surface: 'pellucid', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'luc', surface: 'lucidity', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── bio（order 51，生命·活物）池 54，取 5 harvest ───────────────────────────
  { rootId: 'bio', surface: 'biology', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'bio', surface: 'biography', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'bio', surface: 'antibiotic', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'bio', surface: 'microbiology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'bio', surface: 'symbiotic', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── pater（order 52，父亲·祖先）池 5 全占用；M4 换词 2 处转 fallback ─────────
  { rootId: 'pater', surface: 'paternal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pater', surface: 'paternity', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pater', surface: 'patrimony', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pater', surface: 'patriarch', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pater', surface: 'paternoster', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── gam（order 53，婚配·结合）池 39，取 5 harvest ───────────────────────────
  { rootId: 'gam', surface: 'monogamy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gam', surface: 'polygamy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gam', surface: 'gamete', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gam', surface: 'exogamy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gam', surface: 'monogamous', pos: 'adj', cefr: 'B2', origin: 'harvest' },

  // ── speir（order 54，播种·撒种）池 0，fallback ×5 ───────────────────────────
  { rootId: 'speir', surface: 'sperm', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'speir', surface: 'spore', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'speir', surface: 'sporadic', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'speir', surface: 'spermatozoon', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'speir', surface: 'spermatic', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── treph（order 55，哺育·生长）池 0，fallback ×5 ───────────────────────────
  { rootId: 'treph', surface: 'atrophy', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'treph', surface: 'trophic', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'treph', surface: 'autotroph', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'treph', surface: 'heterotroph', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'treph', surface: 'trophoblast', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── gyn（order 56，女性·母体）池 27，取 5 harvest ───────────────────────────
  { rootId: 'gyn', surface: 'gynecology', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gyn', surface: 'misogynist', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gyn', surface: 'gynoid', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'gyn', surface: 'gynecomastia', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'gyn', surface: 'androgynous', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── andr（order 57，雄性·男子）池 20，取 5 harvest ──────────────────────────
  { rootId: 'andr', surface: 'android', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'andr', surface: 'androgen', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'andr', surface: 'androphobia', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'andr', surface: 'misandry', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'andr', surface: 'andrology', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── vir（order 58，丈夫·勇士）共享池，取 5 男义 harvest ─────────────────────
  { rootId: 'vir', surface: 'virile', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vir', surface: 'virility', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vir', surface: 'virago', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'vir', surface: 'triumvir', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'vir', surface: 'decemvir', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── vir-venom（order 58，毒液·毒害）共享池，取 5 毒义 harvest ───────────────
  { rootId: 'vir-venom', surface: 'virus', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vir-venom', surface: 'viral', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vir-venom', surface: 'virulence', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vir-venom', surface: 'virulent', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vir-venom', surface: 'rotavirus', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── vir-green（order 58，青绿·草色）共享池 4 词仅 2 可用，fallback ×3 ────────
  { rootId: 'vir-green', surface: 'virid', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'vir-green', surface: 'viridescent', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'vir-green', surface: 'virescent', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'vir-green', surface: 'verdure', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'vir-green', surface: 'verdant', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── blast（order 59，胚芽·萌发）池 16，取 5 harvest ─────────────────────────
  { rootId: 'blast', surface: 'blastocyst', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'blast', surface: 'blastoma', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'blast', surface: 'blastula', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'blast', surface: 'blastoderm', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'blast', surface: 'fibroblast', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── homin（order 60，人类·众人）池 2，fallback ×3 ───────────────────────────
  { rootId: 'homin', surface: 'ad hominem', pos: 'adv', cefr: 'C1', origin: 'harvest' },
  { rootId: 'homin', surface: 'hominid', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'homin', surface: 'humanity', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'homin', surface: 'humane', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'homin', surface: 'homicide', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },

  // ── oo（order 61，卵·蛋）池 23，取 5 harvest ────────────────────────────────
  { rootId: 'oo', surface: 'oocyte', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'oo', surface: 'oogenesis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'oo', surface: 'oocyst', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'oo', surface: 'oology', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'oo', surface: 'ootheca', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── cresc（order 65，生长·壮大）池 5；M4 顶替 heb（英语读音不可得），全部 harvest ─
  { rootId: 'cresc', surface: 'accresce', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cresc', surface: 'accrescence', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cresc', surface: 'accrescent', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cresc', surface: 'crescendo', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cresc', surface: 'crescent', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── nutri（order 63，养育·滋养）池 8，取 5 harvest ──────────────────────────
  { rootId: 'nutri', surface: 'nutrition', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nutri', surface: 'nutritious', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nutri', surface: 'nutrient', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nutri', surface: 'nutritional', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'nutri', surface: 'malnutrition', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── ov（order 64，鸟卵·蛋）池 21，取 5 harvest ──────────────────────────────
  { rootId: 'ov', surface: 'oval', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ov', surface: 'ovary', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ov', surface: 'oviduct', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ov', surface: 'ovulation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ov', surface: 'ovum', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── M4 wave-3（2026-12-03）追加 30 根 / 150 词 ──

  // ── plan-wander（order 90，漂泊·迷途（Ancient Greek πλάνος/πλανάομαι））M4 顶替 ger（第 4 个证据封锁根）；池 37 漂泊义可用 2 词，2 harvest + 3 fallback ──
  { rootId: 'plan-wander', surface: 'planet', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'plan-wander', surface: 'exoplanet', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'plan-wander', surface: 'planetary', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'plan-wander', surface: 'planetarium', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'plan-wander', surface: 'interplanetary', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── ger-bear（order 66，承担·携带（Latin gero/gestus））池 16 为 geront- 老年义，错位，5 fallback ──
  { rootId: 'ger-bear', surface: 'suggest', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'ger-bear', surface: 'digest', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'ger-bear', surface: 'congestion', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ger-bear', surface: 'gesture', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'ger-bear', surface: 'belligerent', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── leg（order 67，拣选·阅读（Latin legere））共享池 57 按 coreImage 分流，5 harvest ──
  { rootId: 'leg', surface: 'college', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'leg', surface: 'collegial', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'leg', surface: 'legible', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'leg', surface: 'legend', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'leg', surface: 'legion', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── leg-law（order 67，法律·规则（Latin lex/legis））共享池 57 按 coreImage 分流，5 harvest ──
  { rootId: 'leg-law', surface: 'legislation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'leg-law', surface: 'legislator', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'leg-law', surface: 'legislative', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'leg-law', surface: 'legitimate', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'leg-law', surface: 'legality', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── leg-say（order 67，言说·陈述（Ancient Greek λέγω/λέγεσθαι/λεκτός））共享池 57 按 coreImage 分流，1 harvest + 4 fallback（M4 换词 legomenon→lexicon）──
  { rootId: 'leg-say', surface: 'lexicon', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'leg-say', surface: 'prolegomenon', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'leg-say', surface: 'dialect', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'leg-say', surface: 'prologue', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'leg-say', surface: 'lexical', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── leg-send（order 67，遣使·委派（Latin lego/legis））共享池 57 按 coreImage 分流，5 harvest ──
  { rootId: 'leg-send', surface: 'delegation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'leg-send', surface: 'delegate', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'leg-send', surface: 'relegate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'leg-send', surface: 'allegation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'leg-send', surface: 'legate', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── cur（order 68，挂念·照料（Latin cūra/curare））池 33，5 harvest ──
  { rootId: 'cur', surface: 'curator', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cur', surface: 'curative', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cur', surface: 'accurate', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cur', surface: 'procure', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cur', surface: 'sinecure', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── quer（order 69，追问·搜寻（Latin quaero/quaesītus））池 3，2 harvest + 3 fallback（M4 换词 reconquer→question）──
  { rootId: 'quer', surface: 'query', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'quer', surface: 'conquer', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'quer', surface: 'question', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'quer', surface: 'inquisition', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'quer', surface: 'requisition', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── meter（order 70，度量·标尺（Ancient Greek μέτρον））池 18，5 harvest ──
  { rootId: 'meter', surface: 'diameter', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'meter', surface: 'perimeter', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'meter', surface: 'parameter', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'meter', surface: 'chronometer', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'meter', surface: 'hexameter', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── numer（order 71，数目·计数（Latin numerus））池 27，5 harvest ──
  { rootId: 'numer', surface: 'enumerate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'numer', surface: 'innumerable', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'numer', surface: 'innumerate', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'numer', surface: 'supernumerary', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'numer', surface: 'numeracy', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── quadr（order 72，四·四角（Latin quattuor））池 26，5 harvest ──
  { rootId: 'quadr', surface: 'quadrilateral', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'quadr', surface: 'quadrangle', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'quadr', surface: 'quadrillion', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'quadr', surface: 'quadrennial', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'quadr', surface: 'quadruped', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── crit（order 73，甄别·分辨（Ancient Greek κρίνω/κρίσις/κρίμα））池 11，5 harvest ──
  { rootId: 'crit', surface: 'criterion', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'crit', surface: 'critique', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'crit', surface: 'criticism', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'crit', surface: 'diacritic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'crit', surface: 'critic', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── un（order 74，单一·合一（Latin ūnus/unius））池 32，仅取 unus 义，5 harvest ──
  { rootId: 'un', surface: 'unanimous', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'un', surface: 'unique', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'un', surface: 'unification', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'un', surface: 'uniformity', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'un', surface: 'triune', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── norm（order 75，曲尺·规范（Latin norma））池 19，5 harvest ──
  { rootId: 'norm', surface: 'normative', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'norm', surface: 'abnormal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'norm', surface: 'abnormality', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'norm', surface: 'normality', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'norm', surface: 'enormous', pos: 'adj', cefr: 'B2', origin: 'harvest' },

  // ── prim（order 76，首先·初始（Latin primus））池 22，5 harvest ──
  { rootId: 'prim', surface: 'primary', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'prim', surface: 'primacy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'prim', surface: 'primitive', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'prim', surface: 'primordial', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'prim', surface: 'primogeniture', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── simil（order 77，相似·相像（Latin simulo/similis））池 8，5 harvest ──
  { rootId: 'simil', surface: 'assimilate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'simil', surface: 'simile', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'simil', surface: 'similitude', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'simil', surface: 'dissimilate', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'simil', surface: 'similarity', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── oneir（order 78，梦境·幻象（Ancient Greek ὄνειρος/ὀνειρώσσω/ὀνείρωμα））池 16，5 harvest ──
  { rootId: 'oneir', surface: 'oneiric', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'oneir', surface: 'oneiromancy', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'oneir', surface: 'oneironaut', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'oneir', surface: 'oneirism', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'oneir', surface: 'oneirocritic', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── psych（order 79，心魂·精神（Ancient Greek ψύχω/ψυχή/ψυχικός））池 17，5 harvest ──
  { rootId: 'psych', surface: 'psyche', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'psych', surface: 'psychosis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'psych', surface: 'psychopathy', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'psych', surface: 'psychedelic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'psych', surface: 'panpsychism', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── vol（order 80，意志·心愿（Latin voluntas/volo））共享池 23 按 coreImage 分流，5 harvest ──
  { rootId: 'vol', surface: 'volition', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vol', surface: 'volitional', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vol', surface: 'benevolent', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vol', surface: 'malevolent', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vol', surface: 'voluntary', pos: 'adj', cefr: 'B2', origin: 'harvest' },

  // ── vol-fly（order 80，飞翔·滑翔（Latin volo volare））共享池 23 按 coreImage 分流，3 harvest + 2 fallback（M4 换词 3 处）──
  { rootId: 'vol-fly', surface: 'volatile', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vol-fly', surface: 'volitation', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'vol-fly', surface: 'volant', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'vol-fly', surface: 'volplane', pos: 'v', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'vol-fly', surface: 'volatility', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── dipl（order 81，双倍·对折（Ancient Greek διπλόος/δίπλωμα））池 15，5 harvest ──
  { rootId: 'dipl', surface: 'diploma', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'dipl', surface: 'diplomacy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dipl', surface: 'diplomatic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dipl', surface: 'diploid', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'dipl', surface: 'diplopia', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── phren（order 82，心·心智（Ancient Greek φρήν））池 7，4 harvest + 1 fallback（M4 换词 phrenetic→schizophrenic）──
  { rootId: 'phren', surface: 'phrenic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'phren', surface: 'phrenology', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'phren', surface: 'phrenitis', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'phren', surface: 'schizophrenia', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'phren', surface: 'schizophrenic', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── soph（order 83，智慧·巧智（Ancient Greek σοφός/σοφία/σόφισμα））池 15，5 harvest ──
  { rootId: 'soph', surface: 'sophism', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'soph', surface: 'sophistry', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'soph', surface: 'sophist', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'soph', surface: 'sophisticate', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'soph', surface: 'sophomore', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── gno（order 84，认识·知晓（Ancient Greek γιγνώσκω/γνῶναι））池 17，5 harvest ──
  { rootId: 'gno', surface: 'agnostic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gno', surface: 'diagnosis', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gno', surface: 'prognosis', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gno', surface: 'physiognomy', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'gno', surface: 'anagnorisis', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── hept（order 85，七·七重（Ancient Greek ἑπτά））池 13，4 harvest + 1 fallback（M4 换词 3 处）──
  { rootId: 'hept', surface: 'heptagon', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hept', surface: 'heptathlon', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hept', surface: 'heptathlete', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hept', surface: 'heptode', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'hept', surface: 'heptane', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── ali（order 86，其他·异己（Latin alius/alter））池 3，3 harvest + 2 fallback ──
  { rootId: 'ali', surface: 'alias', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ali', surface: 'alibi', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ali', surface: 'alien', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ali', surface: 'adulterate', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ali', surface: 'alternate', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },

  // ── morph（order 87，塑形·模样（Ancient Greek μορφή））池 64，5 harvest ──
  { rootId: 'morph', surface: 'amorphous', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'morph', surface: 'metamorphosis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'morph', surface: 'morphology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'morph', surface: 'morpheme', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'morph', surface: 'anthropomorphism', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── chro（order 88，颜色·染（Ancient Greek χρῶμα））池 35，5 harvest ──
  { rootId: 'chro', surface: 'chromatic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'chro', surface: 'monochrome', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'chro', surface: 'chrome', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'chro', surface: 'chromium', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'chro', surface: 'achromatic', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── cycl（order 89，圆环·循环（Ancient Greek κύκλος/κυκλικός））池 31，5 harvest ──
  { rootId: 'cycl', surface: 'cyclic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cycl', surface: 'cycle', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cycl', surface: 'epicycle', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cycl', surface: 'cycloid', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cycl', surface: 'cyclone', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── plan（order 90，平坦·平面（Latin plānus））池 37，仅取 planus 平坦义，5 harvest ──
  { rootId: 'plan', surface: 'plane', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'plan', surface: 'esplanade', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'plan', surface: 'planar', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'plan', surface: 'coplanar', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'plan', surface: 'deplane', pos: 'v', cefr: 'C2', origin: 'harvest' },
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
      '机械池 42/5（M4 wave-1 批量登记）；丝线义池内可收 mitosis/mitochondrion/mitospore 3 词，但 mitospore 的 Wiktionary 英语词条无 Pronunciation 段已换出（M4 证据审计）；缺口 3 词 Claude 补：mitotic/mitochondrial（同 mitos 丝线家族）+ mitosome（换入，英语读音齐）；M4 wave-3 英语作用域根治（D17）发现 mitotic 英语块无任何词源内容（原引文实为罗马尼亚语块），换入 samite（词源明写 μίτος thread，英语读音齐）',
  },
  // ── M4 wave-2（2026-12-02）追加 10 根 ────────────────────────────────────────
  {
    rootId: 'cess',
    reason:
      '机械池 2/5（M4 wave-2 批量登记）；缺口 3 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验',
  },
  {
    rootId: 'pend-body',
    reason:
      '机械池 5/5（M4 wave-2 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；池由共享行占满，称量·支出义词机械层不可达',
  },
  {
    rootId: 'card',
    reason:
      '机械池 0/5（M4 wave-2 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；M4 证据审计换出 endocardium/myocardium（Wiktionary 英语词条无 IPA），换入 pericardium/tachycardia（英语读音已审计齐备）',
  },
  {
    rootId: 'corp',
    reason:
      '机械池 0/5（M4 wave-2 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验',
  },
  {
    rootId: 'terre',
    reason:
      '机械池 7/5（M4 wave-2 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；池由共享行占满，恐吓义词机械层不可达',
  },
  {
    rootId: 'speir',
    reason:
      '机械池 0/5（M4 wave-2 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验；M4 证据审计换出 spermatogenesis（Wiktionary 英语词条仅 audio 无 IPA），换入 spermatic（英语读音已审计齐备）',
  },
  {
    rootId: 'treph',
    reason:
      '机械池 0/5（M4 wave-2 批量登记）；缺口 5 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验',
  },
  {
    rootId: 'vir-green',
    reason:
      '机械池 38/5（M4 wave-2 批量登记）；共享池青绿义仅 virid/viridescent/viridian/viridity 4 词，M4 证据审计换出 viridian/viridity（Wiktionary 英语词条无 IPA），换入 fallback verdure/virescent（均 vireo/viridis 家族，英语读音已审计齐备），青绿·草色义词机械层不可达',
  },
  {
    rootId: 'homin',
    reason:
      '机械池 2/5（M4 wave-2 批量登记）；缺口 3 词 Claude 依 originForm 补，词源证据待 batch:fetch 核验',
  },
  {
    rootId: 'pater',
    reason:
      '机械池 5/5 全被 wave-2 台账占用；M4 证据审计换出 paterfamilias/compaternity（Wiktionary 英语词条无 English Pronunciation 段），缺口 2 词池内无候选，Claude 依 originForm pater 补 patrimony/patriarch（英语读音已审计齐备）',
  },

  // ── M4 wave-3（2026-12-03）追加 9 根 ─────────────────────────────────────
  {
    rootId: 'ger-bear',
    reason:
      '拼写 ger 命中的 16 词池全为希腊 geront- 老年义，与 Latin gero/gestus「承担·携带」coreImage 错位 → 5 词全部 Claude 依 originForm 补 suggest/digest/congestion/gesture/belligerent（gestus 家族），英语读音父线程 batch:fetch 后审计',
  },
  {
    rootId: 'leg-say',
    reason:
      '共享 leg 池 57 按 coreImage 分流：λέγω「言说」义可用仅 prolegomenon 1 词（legomenon 缺英语读音已换出），缺口 4 词 Claude 补 dialect/prologue/lexical/lexicon（希腊 leg-/lex 言说家族），英语读音 + 英文 Etymology 已审计齐备',
  },
  {
    rootId: 'quer',
    reason:
      '池 3（conquer/query；reconquer 缺英语读音已换出），缺口 3 词 Claude 依 quaerere 补 question/inquisition/requisition（quaestio/inquīrere/requīsītum 家族），英语读音 + 英文 Etymology 已审计齐备',
  },
  {
    rootId: 'ali',
    reason:
      '池 3（alias/alibi/alien），缺口 2 词 Claude 依 alter「其他」补 adulterate/alternate（adulterō/alternō 家族），英语读音父线程 batch:fetch 后审计',
  },
  {
    rootId: 'plan-wander',
    reason:
      'M4 顶替 ger（第 4 个证据封锁根）；plan-wander 池 37 中漂泊义可用仅 planet/exoplanet，缺口 3 词 Claude 补 planetary/planetarium/interplanetary（πλαν- 漂泊家族），英语读音 + 英文 Etymology 已审计齐备',
  },
  {
    rootId: 'vol-fly',
    reason:
      '共享池 23 飞义仅 6 词，volatile/volitation 已占用且 avolation/volitant/circumvolant 无 English Pronunciation，池内飞义枯竭；缺口 2 词 Claude 补 volant/volplane（volāre 飞家族，英语读音 + 英文 Etymology 已审计齐备），另换入池内 volatility',
  },
  {
    rootId: 'hept',
    reason:
      '池 13 中 heptagram/heptachord/heptahedron 及 heptamer/heptameric/heptameter/heptatonic/heptavalent/heptadic 均无 English Pronunciation，可用 heptagon/heptathlon/heptathlete/heptode；缺口 1 词 Claude 补 heptane（ἑπτά 七家族，英语读音 + 英文 Etymology 已审计齐备）',
  },
  {
    rootId: 'phren',
    reason:
      '池 7 中 phrenetic 无 English Pronunciation，可用 phrenic/phrenology/phrenitis/schizophrenia 4 词；缺口 1 词 Claude 补 schizophrenic（φρήν 心智家族，英语读音 + 英文 Etymology 已审计齐备）',
  },
  {
    rootId: 'pend',
    reason:
      'M4 wave-3 英语作用域根治（D17）：pending 英语块无 Etymology 章节（原引文被印尼语块污染），池 5 全占用且无池内候选，缺口 1 词 Claude 依 pendēre 补 depend（de+pendēre“挂在…之下”→依赖，英语读音已审计齐备）',
  },
];
