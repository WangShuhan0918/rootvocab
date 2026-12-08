/**
 * M4 wave-9（2026-12-08）追加 6 根 / 30 词（ledger 单写者）。
 * M4 wave-9（2026-12-08）证据前置审计完成：14 候选根探测（12 未探根 × 5 词 + 2 轮补充 39 请求；anth/greg 复用 wave-8 探测）——anth/greg/pan/lun/magnet/lapid 6 根满 5 证据词入单；8 根淘汰封锁（osm-push 1/5、my 0/5、ophi 0/5、hort 语义死[cohort←cohors、exhort/hortatory←hortor 均非 hortus，真词仅 horticulture]、osm/metall/copra 3/5、my-shut 4/5 最接近），证据封锁根累计 40；权威 batch:fetch 6s 间隔 30/30 PASS（首发一次过）；新增 fallback 登记 1 根（anth，累计 93）。
 * M4 wave-8（2026-12-08）追加 30 根 / 150 词（ledger 单写者）。
 * M4 wave-8（2026-12-08）证据前置审计完成：64 候选根逐根证据率探测（每根 5 词 Etymology+UK/US IPA，≥4/5 入单、满 5 词定根；5 轮补充约 400 次请求，零 429；teg/nod/dors/col-strain 等 4-词根与 20 余根医学 stub 根探测淘汰），按 order 取 30 根（jung@202–heli@244，anth/greg 溢出 wave-9）；权威 batch:fetch 6s 间隔 150/150 PASS（assert 瞬时失败复抓）；新增 fallback 登记 8 根（jung/ser-sow/dem-build/mont/phos/cal-beautiful/col/zo，累计 92）。
 * M4 wave-7（2026-12-07）追加 30 根 / 150 词（ledger 单写者）。
 * M4 wave-6（2026-12-06）追加 30 根 / 150 词（ledger 单写者）。
 * M4 wave-6（2026-12-06）证据前置审计完成：150 词 batch:fetch（6s 间隔，1 次瞬时 fetch 失败复抓即清），16 词缺英语 Etymology/IPA 或页无 Pronunciation → 换词 15 处（14 根）+ 1 词复抓（moderate）；15 换入词逐一探测首个 Etymology 属 English、English Pronunciation 有 uk+us IPA：PASS 15/15；新增 fallback 登记 5 根（trud/hod/pter/hed/sorb，wave-6 累计 15 根）。
 * M4 wave-5（2026-12-04）追加 30 根 / 150 词（ledger 单写者）。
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
 * M4 wave-4（2026-12-03）追加 30 根 / 150 词（order 91–120，ledger 单写者）；证据前置审计完成：
 * 150 词 batch:fetch（fetch 单请求 30s 超时 + 6s 间隔，全程 0 次 429），32 词缺英语
 * Etymology/Pronunciation 或无 /.../ IPA → 换词 25 处（15 根）+ 证据封锁整根顶替 3 个：
 * scot（σκότος 家族仅 scotoma/scotopic 2 词可读）、actin（ἀκτίς 家族仅 actinic/actinium
 * + actinoid/actinide 4 词）、bibl（βίβλος 家族仅 bible/bibliography/bibliomania/bibliophile
 * 4 词）→ 接替根 par@119 / par-equal@119 / erg@120（15 词证据全齐）；25 换入词 + 15 接替
 * 词逐一审计首个 Pronunciation 属 English、首个 Etymology 属 English（PASS）；fallback 登记
 * 新增 8 根（wave-4 共 12 根）；已顶替不再回流 fillable：vern→sco、man-flow→pend、
 * heb→cresc、ger→plan-wander、scot→par、actin→par-equal、bibl→erg。
 * M4 wave-5（2026-12-04）追加 30 根 / 150 词（order 121–146，ledger 单写者）；证据前置审计完成：
 * 150 词 batch:fetch（fetch 单请求 30s 超时 + 6s 间隔，全程 0 次 429），10 词缺英语 Etymology/
 * Pronunciation 或无 /.../ IPA → 换词 9 处 + 证据封锁整根顶替 1 个：trunc（仅 truncate/truncation/
 * truncheon/trunk 4 词可读，第 5 词 13 候选 detruncate/obtruncate/truncal/detruncation/truncated/
 * truncature/troncature/truncus/trunkfish/trunkless/trunkful/tronc/troncation 逐一审计全部无 English
 * /.../ IPA）→ 接替根 ba@146（βαίνω/βατός/βάσις 踏步·行走，5 词证据全齐），第 8 个证据封锁根；
 * 换词 9 处：syllabism→octosyllabic、trisyllable→syllabary、syntagmatic→syntax、mystagogue→
 * pedagogical、hegumen→exegesis、protohegumen→hegumene、countermove→promote、circumjacent→
 * superjacent、ballism→problem，换入词逐一审计首个 Pronunciation 属 English、首个 Etymology 属
 * English（PASS）；fallback 登记 13 根（累计 57）；已顶替不再回流 fillable：vern→sco、
 * man-flow→pend、heb→cresc、ger→plan-wander、scot→par、actin→par-equal、bibl→erg、trunc→ba
 * （累计 8 个）。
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

  // ── M4 wave-4（2026-12-03）追加 30 根 / 150 词 ──

  // ── umbr（order 91，阴影·遮蔽（Latin umbra））池 20，5 harvest ──
  { rootId: 'umbr', surface: 'umbrella', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'umbr', surface: 'penumbra', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'umbr', surface: 'adumbrate', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'umbr', surface: 'umbrage', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'umbr', surface: 'obumbrate', pos: 'v', cefr: 'C2', origin: 'harvest' },
  // ── ops（order 92，眼睛·目光（Ancient Greek ὄψομαι / ὀπτός / ὀπτικός））池 6，5 harvest ──
  { rootId: 'ops', surface: 'synopsis', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ops', surface: 'autopsy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ops', surface: 'biopsy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ops', surface: 'cyclops', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ops', surface: 'optical', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  // ── xanth（order 93，金黄·黄色（Ancient Greek ξανθός / ξανθότης））池 21，5 harvest ──
  { rootId: 'xanth', surface: 'xanthine', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'xanth', surface: 'xanthic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'xanth', surface: 'xanthous', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'xanth', surface: 'xanthoma', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'xanth', surface: 'xanthosis', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── monstra（order 94，展示·警示（Latin monstro））池 22，5 harvest ──
  { rootId: 'monstra', surface: 'demonstrate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'monstra', surface: 'demonstration', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'monstra', surface: 'remonstrate', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'monstra', surface: 'remonstrance', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'monstra', surface: 'monstrance', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── scot（order 95，黑暗·幽暗（Ancient Greek σκότος / σκοταῖος））池 19，5 harvest ──
  // ── melan（order 96，黑色·幽暗（Ancient Greek μέλας / μελανότης））池 17，5 harvest ──
  { rootId: 'melan', surface: 'melanin', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'melan', surface: 'melanoma', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'melan', surface: 'melancholy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'melan', surface: 'melanism', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'melan', surface: 'melanic', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  // ── actin（order 97，射线·光束（Ancient Greek ἀκτίς））池 15，5 harvest ──
  // ── crypt（order 98，隐藏·秘密（Ancient Greek κρύπτω / κρυπτός））池 15，5 harvest ──
  { rootId: 'crypt', surface: 'crypt', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'crypt', surface: 'cryptic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'crypt', surface: 'cryptography', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'crypt', surface: 'cryptomnesia', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'crypt', surface: 'cryptology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  // ── color（order 99，色彩·染色（Latin color））池 15 缺基词 color，1 fallback + 4 harvest ──
  { rootId: 'color', surface: 'color', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'color', surface: 'multicolor', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'color', surface: 'discolor', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'color', surface: 'colorful', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'color', surface: 'colorless', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  // ── gyr（order 100，圆环·旋环（Ancient Greek γῦρος / γυρός））池 20，5 harvest ──
  { rootId: 'gyr', surface: 'gyroscope', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gyr', surface: 'gyre', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gyr', surface: 'gyrate', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'gyr', surface: 'gyrus', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'gyr', surface: 'gyration', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  // ── pand（order 101，摊开·铺展（Latin pando / pansus / passus））池 6，5 harvest ──
  { rootId: 'pand', surface: 'expand', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pand', surface: 'pandiculate', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'pand', surface: 'expanse', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pand', surface: 'expansion', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'pand', surface: 'expansive', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  // ── sema（order 102，标志·征象（Ancient Greek σῆμα））池 6，5 harvest ──
  { rootId: 'sema', surface: 'semaphore', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sema', surface: 'semantics', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sema', surface: 'semiotics', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'sema', surface: 'aposematic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'sema', surface: 'semasiology', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── spond（order 103，许诺·担保（Latin spondeo / sponsus））池 13 缺基词 sponsor，1 fallback + 4 harvest ──
  { rootId: 'spond', surface: 'respond', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'spond', surface: 'correspond', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'spond', surface: 'sponsor', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'spond', surface: 'correspondence', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'spond', surface: 'despond', pos: 'v', cefr: 'C2', origin: 'harvest' },
  // ── graph（order 104，书写·描画（Ancient Greek γράφω / γραφικός / γραφή））池 32，5 harvest ──
  { rootId: 'graph', surface: 'photograph', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'graph', surface: 'paragraph', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'graph', surface: 'autograph', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'graph', surface: 'telegraph', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'graph', surface: 'orthography', pos: 'n', cefr: 'C1', origin: 'harvest' },
  // ── judic（order 105，审判·裁断（Latin iudex / iūdicis））池 19，5 harvest ──
  { rootId: 'judic', surface: 'judicial', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'judic', surface: 'judicious', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'judic', surface: 'prejudice', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'judic', surface: 'prejudicial', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'judic', surface: 'adjudicate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  // ── gramm（order 106，文字·字迹（Ancient Greek γράφω / γράμμα / γραμματικός））池 10，5 harvest ──
  { rootId: 'gramm', surface: 'grammar', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gramm', surface: 'programmatic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gramm', surface: 'pangrammatic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'gramm', surface: 'telegram', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'gramm', surface: 'program', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  // ── liber（order 107，自由·解放（Latin liber / liberare））池 14，5 harvest ──
  { rootId: 'liber', surface: 'liberal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'liber', surface: 'liberate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'liber', surface: 'liberty', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'liber', surface: 'liberation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'liber', surface: 'libertine', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── bibl（order 108，书卷·典籍（Ancient Greek βίβλος / βιβλίον））池 14，5 harvest ──
  // ── cred（order 109，相信·信赖（Latin credo / creditus））池 13，5 harvest ──
  { rootId: 'cred', surface: 'credit', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cred', surface: 'credible', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cred', surface: 'credence', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cred', surface: 'credulous', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cred', surface: 'incredible', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  // ── can（order 110，高歌·鸣唱（Latin cano / cantus））共享池 39 按 coreImage 分流，5 harvest ──
  { rootId: 'can', surface: 'cantata', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'can', surface: 'incantation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'can', surface: 'recant', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'can', surface: 'canto', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'can', surface: 'canticle', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── can-dog（order 110，犬·忠犬（Latin canis））共享池 39 按 coreImage 分流，5 harvest ──
  { rootId: 'can-dog', surface: 'canine', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'can-dog', surface: 'canary', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'can-dog', surface: 'canicule', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'can-dog', surface: 'canid', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'can-dog', surface: 'canaille', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── can-reed（order 110，芦苇·管（Ancient Greek κάννα / κανών））共享池 39 按 coreImage 分流，3 harvest + 2 fallback ──
  { rootId: 'can-reed', surface: 'cane', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'can-reed', surface: 'canon', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'can-reed', surface: 'canister', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'can-reed', surface: 'cannon', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'can-reed', surface: 'canna', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  // ── onym（order 111，名字·称号（Ancient Greek ὄνυμα））池 34，5 harvest ──
  { rootId: 'onym', surface: 'synonym', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'onym', surface: 'acronym', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'onym', surface: 'anonymous', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'onym', surface: 'pseudonym', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'onym', surface: 'eponym', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── liter（order 112，字母·文句（Latin littera））池 28，5 harvest ──
  { rootId: 'liter', surface: 'literature', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'liter', surface: 'literacy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'liter', surface: 'literal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'liter', surface: 'literate', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'liter', surface: 'obliterate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  // ── son（order 113，声响·鸣响（Latin sonus））池 28，5 harvest ──
  { rootId: 'son', surface: 'resonance', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'son', surface: 'resonate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'son', surface: 'consonant', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'son', surface: 'sonata', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'son', surface: 'ultrasonic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  // ── nunci（order 114，通报·宣告（Latin nuntius））池 12，5 harvest ──
  { rootId: 'nunci', surface: 'pronunciation', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'nunci', surface: 'enunciate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'nunci', surface: 'enunciation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'nunci', surface: 'announce', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'nunci', surface: 'nuncio', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── not（order 115，标记·注记（Latin noto））池 27 缺基词 note，1 fallback + 4 harvest ──
  { rootId: 'not', surface: 'note', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'not', surface: 'notable', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'not', surface: 'notation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'not', surface: 'annotate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'not', surface: 'denote', pos: 'v', cefr: 'C1', origin: 'harvest' },
  // ── lingu（order 116，舌头·语言（Latin lingua））池 14，5 harvest ──
  { rootId: 'lingu', surface: 'bilingual', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'lingu', surface: 'multilingual', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lingu', surface: 'lingual', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'lingu', surface: 'linguine', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lingu', surface: 'sublingual', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  // ── gloss（order 117，舌头·方言（Ancient Greek γλῶσσα / γλωττίς））池 9，5 harvest ──
  { rootId: 'gloss', surface: 'gloss', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gloss', surface: 'glossary', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gloss', surface: 'diglossia', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'gloss', surface: 'isogloss', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'gloss', surface: 'idioglossia', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── hab（order 118，握有·安居（Latin habeo / habitus / habitare））池 29，5 harvest ──
  { rootId: 'hab', surface: 'habit', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'hab', surface: 'habitat', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'hab', surface: 'inhabit', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'hab', surface: 'habitual', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hab', surface: 'rehabilitate', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── par（order 119，备办·筹措（Latin paro））共享池 38 按 coreImage 分流，5 harvest ──
  { rootId: 'par', surface: 'prepare', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'par', surface: 'preparation', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'par', surface: 'apparatus', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'par', surface: 'parade', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'par', surface: 'preparatory', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── par-equal（order 119，均等·对等（Latin par））共享池 38 按 coreImage 分流，5 harvest ──
  { rootId: 'par-equal', surface: 'par', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'par-equal', surface: 'parity', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'par-equal', surface: 'disparate', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'par-equal', surface: 'disparage', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'par-equal', surface: 'subpar', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── erg（order 120，做工·做功（Ancient Greek ϝέργον / έργον / ἐργάτης））池 17，5 harvest ──
  { rootId: 'erg', surface: 'energy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'erg', surface: 'energetic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'erg', surface: 'allergy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'erg', surface: 'ergonomics', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'erg', surface: 'synergy', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── M4 wave-5（2026-12-04）追加 30 根 / 150 词 ──

  // ── caed（order 121，砍伐·杀（Latin caedo / caesus））池 0，5 fallback ──
  { rootId: 'caed', surface: 'decide', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'caed', surface: 'precise', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'caed', surface: 'concise', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'caed', surface: 'caesura', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'caed', surface: 'suicide', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  // ── the（order 122，放置·摆定（Ancient Greek τίθημι / θετός / θετικός））池 50，5 harvest ──
  { rootId: 'the', surface: 'thesis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'the', surface: 'synthesis', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'the', surface: 'hypothesis', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'the', surface: 'theme', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'the', surface: 'antithesis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  // ── the-god（order 122，神明·神性（Ancient Greek θεός））池 50，5 harvest ──
  { rootId: 'the-god', surface: 'theology', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'the-god', surface: 'atheism', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'the-god', surface: 'theocracy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'the-god', surface: 'monotheism', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'the-god', surface: 'theogony', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── domin（order 123，主宰·统治（Latin dominus / domus））池 23，5 harvest ──
  { rootId: 'domin', surface: 'dominate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'domin', surface: 'dominant', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'domin', surface: 'dominion', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'domin', surface: 'domineer', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'domin', surface: 'domination', pos: 'n', cefr: 'C1', origin: 'harvest' },
  // ── arch（order 124，统治·起始（Ancient Greek ἄρχω / ἄρχων / ἀρχή））池 31，5 harvest ──
  { rootId: 'arch', surface: 'monarchy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'arch', surface: 'anarchy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'arch', surface: 'monarch', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'arch', surface: 'architect', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'arch', surface: 'archetype', pos: 'n', cefr: 'C1', origin: 'harvest' },
  // ── lab（order 125，抓取·握住（Ancient Greek λαμβάνω / λῆψις / λῆμμα））池 8，4 harvest + 1 fallback ──
  { rootId: 'lab', surface: 'syllable', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'lab', surface: 'syllabic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lab', surface: 'trisyllabic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'lab', surface: 'octosyllabic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'lab', surface: 'syllabary', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  // ── lab-slip（order 125，滑落·失足（Latin labor / lapsus））池 8，1 harvest + 4 fallback ──
  { rootId: 'lab-slip', surface: 'labile', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lab-slip', surface: 'collapse', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'lab-slip', surface: 'lapse', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'lab-slip', surface: 'elapse', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'lab-slip', surface: 'relapse', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  // ── typ（order 126，印记·模型（Ancient Greek τύπτω / τύπος / τυπικός））池 27，5 harvest ──
  { rootId: 'typ', surface: 'type', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'typ', surface: 'prototype', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'typ', surface: 'phenotype', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'typ', surface: 'typography', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'typ', surface: 'typology', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── mand（order 127，托付·下令（Latin mando / mandātus））池 14，5 harvest ──
  { rootId: 'mand', surface: 'command', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'mand', surface: 'demand', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'mand', surface: 'mandate', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mand', surface: 'mandatory', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'mand', surface: 'countermand', pos: 'v', cefr: 'C2', origin: 'harvest' },
  // ── tem（order 128，切割·切分（Ancient Greek τέμνω / τομός / τόμος））池 2，5 fallback ──
  { rootId: 'tem', surface: 'anatomy', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'tem', surface: 'atom', pos: 'n', cefr: 'A2', origin: 'claude-fallback' },
  { rootId: 'tem', surface: 'diatom', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'tem', surface: 'epitome', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'tem', surface: 'dichotomy', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  // ── trunc（order 129，截断·砍去（Latin truncare / truncus））池 8，证据封锁（第 8 个，无行）──
  // ── phag（order 130，吞食·噬（Ancient Greek φαγεῖν / φαγία））池 19，5 harvest ──
  { rootId: 'phag', surface: 'sarcophagus', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'phag', surface: 'autophagy', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'phag', surface: 'phagocyte', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'phag', surface: 'bacteriophage', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'phag', surface: 'dysphagia', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── cracy（order 131，统治·政体（Ancient Greek κράτος / κρατία））池 8，5 harvest ──
  { rootId: 'cracy', surface: 'democracy', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'cracy', surface: 'autocracy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cracy', surface: 'bureaucracy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cracy', surface: 'aristocracy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cracy', surface: 'plutocracy', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── pon（order 132，放置·安置（Latin pono / positus））池 6，5 harvest ──
  { rootId: 'pon', surface: 'component', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pon', surface: 'opponent', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pon', surface: 'postpone', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pon', surface: 'proponent', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pon', surface: 'exponent', pos: 'n', cefr: 'C1', origin: 'harvest' },
  // ── pasc（order 133，放牧·喂养（Latin pasco / pāstus））池 0，5 fallback ──
  { rootId: 'pasc', surface: 'pasture', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'pasc', surface: 'pastor', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'pasc', surface: 'pastoral', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'pasc', surface: 'repast', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'pasc', surface: 'pabulum', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  // ── tag（order 134，编排·整顿（Ancient Greek τάσσω / τακτός / τακτικός））池 4，2 harvest + 3 fallback ──
  { rootId: 'tag', surface: 'syntagma', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'tag', surface: 'tagma', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'tag', surface: 'syntax', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'tag', surface: 'tactic', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'tag', surface: 'syntactic', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  // ── glyph（order 135，雕刻·刻符（Ancient Greek γλύφω / γλυφή / γλυπτός））池 12，5 harvest ──
  { rootId: 'glyph', surface: 'glyph', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'glyph', surface: 'hieroglyph', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'glyph', surface: 'hieroglyphic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'glyph', surface: 'petroglyph', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'glyph', surface: 'anaglyph', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── ag（order 136，驱动·作为（Latin ago / actus））池 14，4 harvest + 1 fallback ──
  { rootId: 'ag', surface: 'agent', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ag', surface: 'agile', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ag', surface: 'agitate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ag', surface: 'agenda', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ag', surface: 'agency', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  // ── ag-lead（order 136，引导·带领（Ancient Greek ἄγω / ἀγωγός））池 14，4 harvest + 1 fallback ──
  { rootId: 'ag-lead', surface: 'demagogue', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ag-lead', surface: 'pedagogue', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ag-lead', surface: 'pedagogy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ag-lead', surface: 'synagogue', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ag-lead', surface: 'pedagogical', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  // ── heg（order 137，引领·霸权（Ancient Greek ἄγω / ἡγέομαι / ἡγούμενος））池 5，3 harvest + 2 fallback ──
  { rootId: 'heg', surface: 'hegemony', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'heg', surface: 'hegemonic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'heg', surface: 'hegemon', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'heg', surface: 'exegesis', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'heg', surface: 'hegumene', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  // ── mov（order 138，推动·移动（Latin moveo / motus））池 14，4 harvest + 1 fallback ──
  { rootId: 'mov', surface: 'move', pos: 'v', cefr: 'A2', origin: 'harvest' },
  { rootId: 'mov', surface: 'movement', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'mov', surface: 'remove', pos: 'v', cefr: 'A2', origin: 'harvest' },
  { rootId: 'mov', surface: 'removal', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'mov', surface: 'promote', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },
  // ── tend（order 139，绷紧的弦（Latin tendo））池 21，5 harvest ──
  { rootId: 'tend', surface: 'tend', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'tend', surface: 'attend', pos: 'v', cefr: 'A2', origin: 'harvest' },
  { rootId: 'tend', surface: 'intend', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'tend', surface: 'extend', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'tend', surface: 'contend', pos: 'v', cefr: 'C1', origin: 'harvest' },
  // ── jac（order 140，投掷·抛出（Latin jacio / iacio / iectus (jectus)））池 18，2 harvest + 3 fallback ──
  { rootId: 'jac', surface: 'ejaculate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'jac', surface: 'ejaculation', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'jac', surface: 'project', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'jac', surface: 'inject', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'jac', surface: 'reject', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  // ── jac-lie（order 140，躺卧·横陈（Latin jaceo））池 18，5 harvest ──
  { rootId: 'jac-lie', surface: 'adjacent', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'jac-lie', surface: 'adjacency', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'jac-lie', surface: 'subjacent', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'jac-lie', surface: 'interjacent', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'jac-lie', surface: 'superjacent', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  // ── bal（order 141，投石·抛掷（Ancient Greek βάλλω / βολή / βλῆμα））池 6，2 harvest + 3 fallback ──
  { rootId: 'bal', surface: 'ballista', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'bal', surface: 'ballistic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'bal', surface: 'parabola', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'bal', surface: 'symbol', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'bal', surface: 'problem', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  // ── st（order 142，扶起·竖立（Ancient Greek ἵστημι））池 116，5 harvest ──
  { rootId: 'st', surface: 'static', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'st', surface: 'stasis', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'st', surface: 'ecstasy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'st', surface: 'apostasy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'st', surface: 'episteme', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── st-stand（order 142，站立·立定（Latin sto / statuere / status））池 116，5 harvest ──
  { rootId: 'st-stand', surface: 'stable', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'st-stand', surface: 'station', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'st-stand', surface: 'state', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'st-stand', surface: 'statue', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'st-stand', surface: 'establish', pos: 'v', cefr: 'B2', origin: 'harvest' },
  // ── cad（order 143，坠落·跌倒（Latin cado / casus））池 14，5 harvest ──
  { rootId: 'cad', surface: 'cascade', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cad', surface: 'cadence', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cad', surface: 'cadenza', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cad', surface: 'decadence', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cad', surface: 'cadaver', pos: 'n', cefr: 'C1', origin: 'harvest' },
  // ── sali（order 144，腾跃·跳起（Latin salio / saltus））池 2，2 harvest + 3 fallback ──
  { rootId: 'sali', surface: 'salient', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sali', surface: 'salience', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'sali', surface: 'resilient', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'sali', surface: 'exult', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'sali', surface: 'assault', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  // ── rot（order 145，车轮·旋转（Latin rota / rotāre））池 20，5 harvest ──
  { rootId: 'rot', surface: 'rotate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'rot', surface: 'rotation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'rot', surface: 'rotary', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'rot', surface: 'rotifer', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'rot', surface: 'rotunda', pos: 'n', cefr: 'C2', origin: 'harvest' },
  // ── ba（order 146，踏步·行走（Ancient Greek βαίνω / βατός / βάσις））M4 顶替 trunc（第 8 个证据封锁根）；池 31，5 harvest ──
  { rootId: 'ba', surface: 'base', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'ba', surface: 'basic', pos: 'adj', cefr: 'A2', origin: 'harvest' },
  { rootId: 'ba', surface: 'basis', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ba', surface: 'acrobat', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ba', surface: 'anabasis', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── M4 wave-6（2026-12-06）追加 30 根 / 150 词 ──

  // ── trud（order 147，推挤·闯入（Latin trudo / trusus））池 8，4 harvest + 1 fallback ──
  { rootId: 'trud', surface: 'intrude', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'trud', surface: 'extrude', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'trud', surface: 'protrude', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'trud', surface: 'obtrude', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'trud', surface: 'abstruse', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── grav（order 148，沉重·负重（Latin gravis））池 24，5 harvest ──
  { rootId: 'grav', surface: 'gravity', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'grav', surface: 'aggravate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'grav', surface: 'gravitas', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'grav', surface: 'gravitate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'grav', surface: 'gravid', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── kine（order 149，运动·启动（Ancient Greek κινέω / κίνησις / κίνημα））池 26，5 harvest ──
  { rootId: 'kine', surface: 'kinetic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'kine', surface: 'kinetics', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'kine', surface: 'kinematics', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'kine', surface: 'kinesiology', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'kine', surface: 'telekinesis', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── quati（order 150，摇动·震动（Latin quatio））池 0，5 fallback ──
  { rootId: 'quati', surface: 'quash', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'quati', surface: 'concussion', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'quati', surface: 'percussion', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'quati', surface: 'repercussion', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'quati', surface: 'discuss', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },

  // ── here（order 151，黏附·胶着（Latin haereo / haesus））池 14，5 harvest ──
  { rootId: 'here', surface: 'adhere', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'here', surface: 'adherent', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'here', surface: 'cohere', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'here', surface: 'coherence', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'here', surface: 'inherent', pos: 'adj', cefr: 'B2', origin: 'harvest' },

  // ── merge（order 152，浸入·沉没（Latin mergo））池 12，5 harvest ──
  { rootId: 'merge', surface: 'merge', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'merge', surface: 'emerge', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'merge', surface: 'emergency', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'merge', surface: 'submerge', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'merge', surface: 'emergent', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── bar（order 153，重压·秤砣（Ancient Greek βαρύς / βάρος））池 23，5 harvest ──
  { rootId: 'bar', surface: 'baritone', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'bar', surface: 'barometer', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'bar', surface: 'bariatric', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'bar', surface: 'baryon', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'bar', surface: 'barometric', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── hod（order 154，道路·行程（Ancient Greek ὁδός））池 14，3 harvest + 2 fallback ──
  { rootId: 'hod', surface: 'method', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'hod', surface: 'methodology', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'hod', surface: 'episode', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'hod', surface: 'cathode', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'hod', surface: 'period', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },

  // ── pter（order 155，翅膀·羽翼（Ancient Greek πτερόν / πτέρυξ / πτερίσκος））池 22，4 harvest + 1 fallback ──
  { rootId: 'pter', surface: 'helicopter', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'pter', surface: 'pterodactyl', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'pter', surface: 'pterosaur', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'pter', surface: 'pterygoid', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'pter', surface: 'apterous', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── rhe（order 156，流动·流淌（Ancient Greek ῥέω / ῥυτός / ῥύσις））池 11，5 harvest ──
  { rootId: 'rhe', surface: 'rheumatism', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'rhe', surface: 'rheumatic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'rhe', surface: 'rheum', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'rhe', surface: 'rheology', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'rhe', surface: 'logorrhea', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── migr（order 157，迁徙·漂泊（Latin migro））池 20，5 harvest ──
  { rootId: 'migr', surface: 'migrate', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'migr', surface: 'emigrate', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'migr', surface: 'immigrate', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'migr', surface: 'migration', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'migr', surface: 'migrant', pos: 'n', cefr: 'B1', origin: 'harvest' },

  // ── ori（order 158，升起·发端（Latin orior / ortus））池 18，5 harvest ──
  { rootId: 'ori', surface: 'origin', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ori', surface: 'originate', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ori', surface: 'orient', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ori', surface: 'disorient', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ori', surface: 'aboriginal', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── und（order 159，波浪·起伏（Latin unda））池 20，5 harvest ──
  { rootId: 'und', surface: 'abound', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'und', surface: 'abundant', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'und', surface: 'inundate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'und', surface: 'undulate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'und', surface: 'redundant', pos: 'adj', cefr: 'B2', origin: 'harvest' },

  // ── sparg（order 160，撒播·飞溅（Latin spargo））池 2，1 harvest + 4 fallback ──
  { rootId: 'sparg', surface: 'sparge', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'sparg', surface: 'sparse', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'sparg', surface: 'dispersion', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'sparg', surface: 'disperse', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'sparg', surface: 'intersperse', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },

  // ── volv（order 161，滚动·旋绕（Latin volvo / volutus））池 9，5 harvest ──
  { rootId: 'volv', surface: 'evolve', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'volv', surface: 'involve', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'volv', surface: 'revolve', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'volv', surface: 'devolve', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'volv', surface: 'volvulus', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── hed-sweet（order 162，甘甜·惬意（Ancient Greek ἥδομαι / ἡδόμενον, ἡδύς / ἡδύτης, σϝηδύς））池 25，5 harvest ──
  { rootId: 'hed-sweet', surface: 'hedonism', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hed-sweet', surface: 'hedonist', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hed-sweet', surface: 'hedonistic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hed-sweet', surface: 'anhedonia', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'hed-sweet', surface: 'anhedonic', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── hed（order 162，坐席·安坐（Ancient Greek ἕδος / ἕδρα / ἕζομαι））池 25，4 harvest + 1 fallback ──
  { rootId: 'hed', surface: 'cathedra', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'hed', surface: 'polyhedron', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hed', surface: 'dodecahedron', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'hed', surface: 'hexahedron', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hed', surface: 'chair', pos: 'n', cefr: 'A2', origin: 'claude-fallback' },

  // ── lev（order 163，举起·减轻（Latin levare / levis））池 18，5 harvest ──
  { rootId: 'lev', surface: 'elevate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'lev', surface: 'alleviate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lev', surface: 'lever', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'lev', surface: 'leverage', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'lev', surface: 'levitate', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── sorb（order 164，吸入·啜饮（Latin sorbeo））池 9，4 harvest + 1 fallback ──
  { rootId: 'sorb', surface: 'absorb', pos: 'v', cefr: 'A2', origin: 'harvest' },
  { rootId: 'sorb', surface: 'absorbent', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'sorb', surface: 'absorbency', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sorb', surface: 'adsorb', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'sorb', surface: 'absorption', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },

  // ── scand（order 165，攀登·登爬（Latin scando））池 0，5 fallback ──
  { rootId: 'scand', surface: 'scan', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'scand', surface: 'ascend', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'scand', surface: 'descend', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'scand', surface: 'transcend', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'scand', surface: 'condescend', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },

  // ── sed（order 166，坐·安坐（Latin sedeo / sessus））池 10，3 harvest + 2 fallback ──
  { rootId: 'sed', surface: 'sedentary', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sed', surface: 'supersede', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sed', surface: 'sedulous', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sed', surface: 'reside', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'sed', surface: 'session', pos: 'n', cefr: 'A2', origin: 'claude-fallback' },

  // ── sed-calm（order 166，安定·镇静（Latin sedo / sedatus））池 10，3 harvest + 2 fallback ──
  { rootId: 'sed-calm', surface: 'sedative', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'sed-calm', surface: 'sediment', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'sed-calm', surface: 'sedimentary', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'sed-calm', surface: 'settle', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'sed-calm', surface: 'sedate', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── stell（order 167，派遣·整备（Ancient Greek στέλλω / στάλσις / στολή））池 3，5 fallback ──
  { rootId: 'stell', surface: 'apostle', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'stell', surface: 'epistle', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'stell', surface: 'apostolic', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'stell', surface: 'epistolary', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'stell', surface: 'stole', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },

  // ── stell-star（order 167，星辰·星光（Latin stella））池 3，3 harvest + 2 fallback ──
  { rootId: 'stell-star', surface: 'constellation', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'stell-star', surface: 'stellar', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'stell-star', surface: 'constellate', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'stell-star', surface: 'stelliferous', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'stell-star', surface: 'stellate', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },

  // ── ten-stretch（order 168，拉伸·绷长（Ancient Greek τείνω / τόνος / τονικός））池 39，2 harvest + 3 fallback ──
  { rootId: 'ten-stretch', surface: 'hypotenuse', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ten-stretch', surface: 'neoteny', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'ten-stretch', surface: 'tone', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'ten-stretch', surface: 'tonic', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'ten-stretch', surface: 'tetanus', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },

  // ── ten（order 168，握住·守住（Latin teneo / tentus））池 39，5 harvest ──
  { rootId: 'ten', surface: 'tenant', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ten', surface: 'tenable', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ten', surface: 'tenet', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ten', surface: 'tenacious', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ten', surface: 'maintenance', pos: 'n', cefr: 'B1', origin: 'harvest' },

  // ── mod（order 169，尺度·分寸（Latin modus））池 60，5 harvest ──
  { rootId: 'mod', surface: 'moderate', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'mod', surface: 'modest', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'mod', surface: 'modicum', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mod', surface: 'modify', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'mod', surface: 'accommodate', pos: 'v', cefr: 'B2', origin: 'harvest' },

  // ── plic（order 170，折叠·层叠（Latin plico / plicatus））池 34，4 harvest + 1 fallback ──
  { rootId: 'plic', surface: 'complicate', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'plic', surface: 'duplicate', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'plic', surface: 'replicate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'plic', surface: 'implicit', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'plic', surface: 'explicit', pos: 'adj', cefr: 'B1', origin: 'harvest' },

  // ── pati（order 171，受苦·隐忍（Latin patior / passus））池 13，4 harvest + 1 fallback ──
  { rootId: 'pati', surface: 'patient', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'pati', surface: 'patience', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'pati', surface: 'compatible', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pati', surface: 'incompatible', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pati', surface: 'passion', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },

  // ── ly（order 172，溶解·松解（Ancient Greek λύω / λυτός / λυτικός））池 29，5 harvest ──
  { rootId: 'ly', surface: 'electrolyte', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ly', surface: 'analysis', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ly', surface: 'catalyst', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ly', surface: 'paralysis', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ly', surface: 'hydrolysis', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── M4 wave-7（2026-12-07）追加 30 根 / 150 词 ──
  // 换根：iter/haem/soma/oste 证据封锁 → dent/neur/cor/poli 整根顶替（wave-5 ba-for-trunc 同型），见 D15-STATUS 偏差⑩
  // ── trep（order 173，转向·扭转（Ancient Greek τρέπω / τρέψις / τροπικός））池 5，1 harvest + 4 fallback ──
  { rootId: 'trep', surface: 'tropical', pos: 'adj', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'trep', surface: 'tropic', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'trep', surface: 'trope', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'trep', surface: 'tropism', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'trep', surface: 'protreptic', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── min（order 174，减少·缩小（Latin minor / minus））池 35，5 harvest ──
  { rootId: 'min', surface: 'minor', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'min', surface: 'minority', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'min', surface: 'administer', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'min', surface: 'administration', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'min', surface: 'minuscule', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── min-jut（order 174，突出·耸立（Latin mineo））池 35，5 harvest ──
  { rootId: 'min-jut', surface: 'imminent', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'min-jut', surface: 'prominent', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'min-jut', surface: 'prominence', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'min-jut', surface: 'eminent', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'min-jut', surface: 'preeminent', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── dur（order 175，坚硬·持久（Latin durus / durare））池 29，5 harvest ──
  { rootId: 'dur', surface: 'duration', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'dur', surface: 'durable', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dur', surface: 'endure', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dur', surface: 'endurance', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dur', surface: 'obdurate', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── misc（order 176，混合·掺杂（Latin misceo / mixtus））池 10，3 harvest + 2 fallback ──
  { rootId: 'misc', surface: 'miscellaneous', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'misc', surface: 'miscellany', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'misc', surface: 'promiscuous', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'misc', surface: 'admixture', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'misc', surface: 'meddle', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },

  // ── lu（order 177，洗涤·冲刷（Latin luere / diluere / fluere））池 23，5 harvest ──
  { rootId: 'lu', surface: 'dilute', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'lu', surface: 'deluge', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'lu', surface: 'dilution', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lu', surface: 'ablution', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lu', surface: 'pollution', pos: 'n', cefr: 'B2', origin: 'harvest' },

  // ── vari（order 178，变化·多样（Latin vario））池 19，5 harvest ──
  { rootId: 'vari', surface: 'various', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'vari', surface: 'variety', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'vari', surface: 'variation', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'vari', surface: 'variable', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vari', surface: 'variegate', pos: 'v', cefr: 'C2', origin: 'harvest' },

  // ── tum（order 179，肿胀·隆起（Latin tumeo））池 19，5 harvest ──
  { rootId: 'tum', surface: 'tumor', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'tum', surface: 'tumultuous', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'tum', surface: 'tumid', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'tum', surface: 'tumescence', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'tum', surface: 'tumulus', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── ter（order 180，磨·损耗（Latin tero / tritus））池 0，5 fallback ──
  { rootId: 'ter', surface: 'contrite', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ter', surface: 'trite', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ter', surface: 'attrition', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ter', surface: 'contrition', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ter', surface: 'detritus', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── oxy（order 181，尖锐·敏锐（Ancient Greek ὀξύς））池 8，4 harvest + 1 fallback ──
  { rootId: 'oxy', surface: 'oxygen', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'oxy', surface: 'oxymoron', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'oxy', surface: 'paroxysm', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'oxy', surface: 'oxytone', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'oxy', surface: 'oxygenate', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },

  // ── scler（order 182，硬化·僵硬（Ancient Greek σκέλλω / σκληρός / σκληρότης））池 15，4 harvest + 1 fallback ──
  { rootId: 'scler', surface: 'sclerosis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'scler', surface: 'sclerotic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'scler', surface: 'sclera', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'scler', surface: 'atherosclerosis', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'scler', surface: 'sclerenchyma', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── turb（order 183，搅乱·浑浊（Latin turba））池 13，5 harvest ──
  { rootId: 'turb', surface: 'disturb', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'turb', surface: 'turbulence', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'turb', surface: 'turbulent', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'turb', surface: 'perturb', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'turb', surface: 'turbid', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── curv（order 184，弯曲·弧形（Latin curvus / curvare））池 14，4 harvest + 1 fallback ──
  { rootId: 'curv', surface: 'curve', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'curv', surface: 'curvature', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'curv', surface: 'curvaceous', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'curv', surface: 'curvy', pos: 'adj', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'curv', surface: 'recurve', pos: 'v', cefr: 'C2', origin: 'harvest' },

  // ── frag（order 185，断裂·碎片（Latin frango / frāctus））池 2，2 harvest + 3 fallback ──
  { rootId: 'frag', surface: 'fraction', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'frag', surface: 'fragile', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'frag', surface: 'fragment', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'frag', surface: 'fracture', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'frag', surface: 'infringe', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },

  // ── mis（order 186，憎恨·嫌恶（Ancient Greek μισέω / μῖσος））池 13，5 harvest ──
  { rootId: 'mis', surface: 'misanthrope', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mis', surface: 'misanthropy', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mis', surface: 'misogyny', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mis', surface: 'misoneism', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'mis', surface: 'misophonia', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── stingu（order 187，熄灭·区隔（Latin stinguo））池 1，1 harvest + 4 fallback ──
  { rootId: 'stingu', surface: 'distinguish', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'stingu', surface: 'distinct', pos: 'adj', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'stingu', surface: 'extinct', pos: 'adj', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'stingu', surface: 'extinguish', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'stingu', surface: 'instinct', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },

  // ── dent（order 203，牙齿·咬合（Latin dens / dentis））池 30，5 harvest ──
  { rootId: 'dent', surface: 'dental', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'dent', surface: 'denture', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dent', surface: 'indent', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dent', surface: 'trident', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dent', surface: 'dentifrice', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── ped（order 189，脚掌踏地（Latin pes / pedis））池 52，5 harvest ──
  { rootId: 'ped', surface: 'pedal', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ped', surface: 'centipede', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ped', surface: 'pedestrian', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ped', surface: 'expedite', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ped', surface: 'impede', pos: 'v', cefr: 'B2', origin: 'harvest' },

  // ── neur（order 204，神经·筋腱（Ancient Greek νεῦρον））池 30，5 harvest ──
  { rootId: 'neur', surface: 'neuron', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'neur', surface: 'neurotic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'neur', surface: 'neurosis', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'neur', surface: 'neural', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'neur', surface: 'neurology', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── ordin（order 191，排列·序列（Latin ōrdō / ordinis））池 27，5 harvest ──
  { rootId: 'ordin', surface: 'ordinary', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ordin', surface: 'extraordinary', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ordin', surface: 'coordinate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ordin', surface: 'coordination', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ordin', surface: 'subordinate', pos: 'adj', cefr: 'B2', origin: 'harvest' },

  // ── centr（order 192，中心·圆心（Ancient Greek κεντέω / κέντησις / κέντρον））池 34，3 harvest + 2 fallback ──
  { rootId: 'centr', surface: 'centre', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'centr', surface: 'central', pos: 'adj', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'centr', surface: 'epicentre', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'centr', surface: 'eccentric', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'centr', surface: 'concentrate', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },

  // ── mer（order 193，切分·份额（Ancient Greek μείρομαι / μέρος））池 46，4 harvest + 1 fallback ──
  { rootId: 'mer', surface: 'polymer', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mer', surface: 'monomer', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mer', surface: 'dimer', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'mer', surface: 'isomer', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'mer', surface: 'meronym', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── cor（order 206，心脏·心（Latin cor / cordis））池 23，5 harvest ──
  { rootId: 'cor', surface: 'record', pos: 'v', cefr: 'A2', origin: 'harvest' },
  { rootId: 'cor', surface: 'accord', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'cor', surface: 'discord', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'cor', surface: 'core', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'cor', surface: 'cordial', pos: 'adj', cefr: 'B2', origin: 'harvest' },

  // ── capit（order 195，头颅·首要（Latin caput / capitis））池 7，5 harvest ──
  { rootId: 'capit', surface: 'capital', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'capit', surface: 'decapitate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'capit', surface: 'capitulate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'capit', surface: 'decapitation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'capit', surface: 'recapitulate', pos: 'v', cefr: 'C2', origin: 'harvest' },

  // ── line（order 196，线条·直线（Latin linea））池 36，4 harvest + 1 fallback ──
  { rootId: 'line', surface: 'line', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'line', surface: 'linear', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'line', surface: 'outline', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'line', surface: 'lineage', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'line', surface: 'delineate', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── dactyl（order 197，手指·脚趾（Ancient Greek δάκτυλος））池 34，5 harvest ──
  { rootId: 'dactyl', surface: 'dactyl', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'dactyl', surface: 'dactylic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'dactyl', surface: 'dactylomancy', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'dactyl', surface: 'polydactyly', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'dactyl', surface: 'syndactyly', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── oec（order 198，家宅·居所（Ancient Greek ϝοῖκος / οἶκος））池 19，2 harvest + 3 fallback ──
  { rootId: 'oec', surface: 'economy', pos: 'n', cefr: 'A2', origin: 'claude-fallback' },
  { rootId: 'oec', surface: 'ecology', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'oec', surface: 'ecumenical', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'oec', surface: 'monoecious', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'oec', surface: 'dioecious', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── loc（order 199，地点·场所（Latin locus / locare））池 33，5 harvest ──
  { rootId: 'loc', surface: 'local', pos: 'adj', cefr: 'A2', origin: 'harvest' },
  { rootId: 'loc', surface: 'locate', pos: 'v', cefr: 'A2', origin: 'harvest' },
  { rootId: 'loc', surface: 'location', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'loc', surface: 'locomotion', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'loc', surface: 'allocate', pos: 'v', cefr: 'B2', origin: 'harvest' },

  // ── cephal（order 200，头·脑壳（Ancient Greek κεφαλή））池 33，5 harvest ──
  { rootId: 'cephal', surface: 'cephalopod', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cephal', surface: 'encephalitis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cephal', surface: 'cephalic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cephal', surface: 'encephalopathy', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cephal', surface: 'microcephaly', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── poli（order 205，城邦·都市（Ancient Greek πόλις / πολίτης / πολιτικός））池 31，5 harvest ──
  { rootId: 'poli', surface: 'police', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'poli', surface: 'policy', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'poli', surface: 'politics', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'poli', surface: 'metropolis', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'poli', surface: 'cosmopolitan', pos: 'adj', cefr: 'B1', origin: 'harvest' },


  // ── M4 wave-8（2026-12-08）追加 30 根 / 150 词 ──

  // ── jung（order 202，连接·接合（Latin iungo / junctus））池 1，5 fallback ──
  { rootId: 'jung', surface: 'join', pos: 'v', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'jung', surface: 'junction', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'jung', surface: 'adjoin', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'jung', surface: 'conjugal', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'jung', surface: 'rejoin', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },

  // ── styl（order 207，石柱·支柱（Ancient Greek στῦλος / στυλόω））池 25，5 harvest ──
  { rootId: 'styl', surface: 'stylus', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'styl', surface: 'peristyle', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'styl', surface: 'stylobate', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'styl', surface: 'styloid', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'styl', surface: 'stylite', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── cyt（order 208，细胞·腔（Ancient Greek κύτος））池 23，5 harvest ──
  { rootId: 'cyt', surface: 'cytokine', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cyt', surface: 'cytology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cyt', surface: 'cytoplasm', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cyt', surface: 'leukocyte', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cyt', surface: 'phagocytosis', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── later（order 211，侧身·旁侧（Latin latus / lateris））池 21，5 harvest ──
  { rootId: 'later', surface: 'lateral', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'later', surface: 'bilateral', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'later', surface: 'unilateral', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'later', surface: 'collateral', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'later', surface: 'trilateral', pos: 'adj', cefr: 'B2', origin: 'harvest' },

  // ── carn（order 212，肉身·血肉（Latin caro / carnis））池 17，5 harvest ──
  { rootId: 'carn', surface: 'carnival', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'carn', surface: 'carnivore', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'carn', surface: 'incarnation', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'carn', surface: 'carnage', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'carn', surface: 'carnal', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── soci（order 213，同伴·结社（Latin socius / socio））池 21，5 harvest ──
  { rootId: 'soci', surface: 'society', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'soci', surface: 'social', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'soci', surface: 'associate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'soci', surface: 'sociable', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'soci', surface: 'dissociate', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── corn（order 214，牛角·号角（Latin cornū））池 21，5 harvest ──
  { rootId: 'corn', surface: 'corner', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'corn', surface: 'unicorn', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'corn', surface: 'cornea', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'corn', surface: 'cornucopia', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'corn', surface: 'Capricorn', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── stich（order 216，行列·诗行（Ancient Greek στείχω / στίχος））池 18，5 harvest ──
  { rootId: 'stich', surface: 'distich', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'stich', surface: 'monostich', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'stich', surface: 'hemistich', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'stich', surface: 'stichomythia', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'stich', surface: 'distichous', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── ser-sow（order 217，播种·植栽（Latin sero / satus））池 33，5 fallback ──
  { rootId: 'ser-sow', surface: 'seminate', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ser-sow', surface: 'disseminate', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ser-sow', surface: 'inseminate', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'ser-sow', surface: 'seminary', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'ser-sow', surface: 'seminal', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── ser（order 217，连缀·串接（Latin sero / sertus））池 33，5 harvest ──
  { rootId: 'ser', surface: 'series', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ser', surface: 'desert', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ser', surface: 'assert', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ser', surface: 'insert', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'ser', surface: 'dissertation', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── gastr（order 221，胃·腹腔（Ancient Greek γαστήρ））池 17，5 harvest ──
  { rootId: 'gastr', surface: 'gastric', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gastr', surface: 'gastronomy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gastr', surface: 'gastropod', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gastr', surface: 'gastroenterology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gastr', surface: 'gastroschisis', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── top（order 222，地点·场所（Ancient Greek τόπος））池 21，5 harvest ──
  { rootId: 'top', surface: 'topic', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'top', surface: 'utopia', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'top', surface: 'dystopia', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'top', surface: 'isotope', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'top', surface: 'topiary', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── cruc（order 223，十字·交叉（Latin crux / crucis））池 11，5 harvest ──
  { rootId: 'cruc', surface: 'crucial', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cruc', surface: 'crucify', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cruc', surface: 'crucifixion', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cruc', surface: 'excruciate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cruc', surface: 'cruciferous', pos: 'adj', cefr: 'C2', origin: 'harvest' },

  // ── stere（order 225，坚实·立体（Ancient Greek στερεός））池 14，5 harvest ──
  { rootId: 'stere', surface: 'stereotype', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'stere', surface: 'stereoscope', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'stere', surface: 'stereophonic', pos: 'adj', cefr: 'C2', origin: 'harvest' },
  { rootId: 'stere', surface: 'stereotomy', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'stere', surface: 'stereometry', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── ur（order 226，排尿·尿（Ancient Greek οὐρέω / οὖρον / οὔρησις））池 30，5 harvest ──
  { rootId: 'ur', surface: 'diuretic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ur', surface: 'diuresis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ur', surface: 'urea', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ur', surface: 'urethra', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ur', surface: 'urology', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── dem（order 228，民众·人口（Ancient Greek δῆμος））池 14，5 harvest ──
  { rootId: 'dem', surface: 'endemic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dem', surface: 'epidemic', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dem', surface: 'pandemic', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'dem', surface: 'demography', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'dem', surface: 'demonym', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── dem-build（order 228，建造·筑成（Ancient Greek δέμω / δῶμα / δομή））池 14，5 fallback ──
  { rootId: 'dem-build', surface: 'dome', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'dem-build', surface: 'domain', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'dem-build', surface: 'domestic', pos: 'adj', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'dem-build', surface: 'domicile', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'dem-build', surface: 'domiciliary', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── mont（order 231，山峦·峰（Latin mons / montis））池 23，3 harvest + 2 fallback ──
  { rootId: 'mont', surface: 'mountain', pos: 'n', cefr: 'A2', origin: 'claude-fallback' },
  { rootId: 'mont', surface: 'mount', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'mont', surface: 'montane', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mont', surface: 'montage', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'mont', surface: 'piedmont', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── phos（order 232，光·照亮（Ancient Greek φῶς / φωτός））池 2，2 harvest + 3 fallback ──
  { rootId: 'phos', surface: 'phosphorus', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'phos', surface: 'phosphor', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'phos', surface: 'photon', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'phos', surface: 'photosynthesis', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'phos', surface: 'phosphorescent', pos: 'adj', cefr: 'C1', origin: 'claude-fallback' },

  // ── hydr（order 233，水·洪流（Ancient Greek ὕδωρ / ὕδρα））池 27，5 harvest ──
  { rootId: 'hydr', surface: 'hydrogen', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'hydr', surface: 'hydraulic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'hydr', surface: 'dehydrate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'hydr', surface: 'hydrate', pos: 'v', cefr: 'C1', origin: 'harvest' },
  { rootId: 'hydr', surface: 'hydrophobia', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── cal-beautiful（order 234，美丽·华美（Ancient Greek καλός / κάλλος / κάλλιστος））池 28，3 harvest + 2 fallback ──
  { rootId: 'cal-beautiful', surface: 'calligraphy', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'cal-beautiful', surface: 'kaleidoscope', pos: 'n', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'cal-beautiful', surface: 'calisthenics', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cal-beautiful', surface: 'Callisto', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cal-beautiful', surface: 'Calliope', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── cal（order 234，灼热·暖（Latin caleo / calor））池 28，5 harvest ──
  { rootId: 'cal', surface: 'calorie', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'cal', surface: 'calorimeter', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'cal', surface: 'caldarium', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cal', surface: 'caldera', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'cal', surface: 'calefaction', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── col（order 235，耕作·栖居（Latin colo / cultus））池 9，2 harvest + 3 fallback ──
  { rootId: 'col', surface: 'colony', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'col', surface: 'culture', pos: 'n', cefr: 'B1', origin: 'claude-fallback' },
  { rootId: 'col', surface: 'colonial', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'col', surface: 'cultivate', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },
  { rootId: 'col', surface: 'colonize', pos: 'v', cefr: 'B2', origin: 'claude-fallback' },

  // ── lumin（order 236，光亮·照明（Latin lumen / luminis / luminare））池 26，5 harvest ──
  { rootId: 'lumin', surface: 'illuminate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'lumin', surface: 'luminous', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'lumin', surface: 'luminary', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lumin', surface: 'luminescence', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lumin', surface: 'luminaire', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── therm（order 237，温热·暖流（Ancient Greek θέρω / θέρμη / θερμός））池 26，5 harvest ──
  { rootId: 'therm', surface: 'thermometer', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'therm', surface: 'thermal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'therm', surface: 'thermostat', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'therm', surface: 'hypothermia', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'therm', surface: 'thermodynamic', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── ge（order 239，大地·土地（Ancient Greek γῆ / γαῖα / γεω-））池 27，5 harvest ──
  { rootId: 'ge', surface: 'geography', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ge', surface: 'geometry', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'ge', surface: 'geology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ge', surface: 'geocentric', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'ge', surface: 'geophysics', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── lith（order 240，石头·岩（Ancient Greek λίθος））池 22，5 harvest ──
  { rootId: 'lith', surface: 'monolith', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lith', surface: 'Neolithic', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lith', surface: 'megalith', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lith', surface: 'lithography', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lith', surface: 'lithic', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── zo（order 241，动物·生灵（Ancient Greek ζῶ / ζῷον））池 28，4 harvest + 1 fallback ──
  { rootId: 'zo', surface: 'zoo', pos: 'n', cefr: 'A2', origin: 'harvest' },
  { rootId: 'zo', surface: 'zodiac', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'zo', surface: 'zoology', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'zo', surface: 'zoonosis', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'zo', surface: 'zoophyte', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── gran（order 243，谷粒·颗粒（Latin grānum））池 15，5 harvest ──
  { rootId: 'gran', surface: 'granite', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gran', surface: 'granola', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gran', surface: 'pomegranate', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'gran', surface: 'granary', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'gran', surface: 'granular', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── heli（order 244，太阳·日光（Ancient Greek ἥλιος））池 23，5 harvest ──
  { rootId: 'heli', surface: 'helium', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'heli', surface: 'heliocentric', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'heli', surface: 'perihelion', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'heli', surface: 'heliograph', pos: 'n', cefr: 'C2', origin: 'harvest' },
  { rootId: 'heli', surface: 'heliotrope', pos: 'n', cefr: 'C2', origin: 'harvest' },


  // ── M4 wave-9（2026-12-08）追加 6 根 / 30 词 ──

  // ── anth（order 245，花朵·绽放（Ancient Greek ἀνθέω / ἄνθος / ἄνθησις））池 18，4 harvest + 1 fallback ──
  { rootId: 'anth', surface: 'anthology', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'anth', surface: 'anther', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'anth', surface: 'anthesis', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'anth', surface: 'chrysanthemum', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'anth', surface: 'anthocyanin', pos: 'n', cefr: 'C2', origin: 'claude-fallback' },

  // ── greg（order 247，畜群·聚集（Latin grex / gregis））池 19，5 harvest ──
  { rootId: 'greg', surface: 'gregarious', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'greg', surface: 'aggregate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'greg', surface: 'congregate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'greg', surface: 'segregate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'greg', surface: 'egregious', pos: 'adj', cefr: 'C1', origin: 'harvest' },

  // ── pan（order 254，面包·食粮（Latin pānis））池 22，5 harvest ──
  { rootId: 'pan', surface: 'companion', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pan', surface: 'company', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'pan', surface: 'accompany', pos: 'v', cefr: 'B1', origin: 'harvest' },
  { rootId: 'pan', surface: 'pantry', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'pan', surface: 'pannier', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── lun（order 250，月亮·月光（Latin lūna））池 20，5 harvest ──
  { rootId: 'lun', surface: 'lunar', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'lun', surface: 'lunatic', pos: 'adj', cefr: 'B1', origin: 'harvest' },
  { rootId: 'lun', surface: 'lunation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lun', surface: 'lunate', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lun', surface: 'demilune', pos: 'n', cefr: 'C2', origin: 'harvest' },

  // ── magnet（order 251，磁石·吸引（Ancient Greek μάγνης））池 17，5 harvest ──
  { rootId: 'magnet', surface: 'magnet', pos: 'n', cefr: 'B1', origin: 'harvest' },
  { rootId: 'magnet', surface: 'magnetic', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'magnet', surface: 'magnetism', pos: 'n', cefr: 'B2', origin: 'harvest' },
  { rootId: 'magnet', surface: 'magnetite', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'magnet', surface: 'magnetize', pos: 'v', cefr: 'C1', origin: 'harvest' },

  // ── lapid（order 253，石头·宝石（Latin lapis / lapidis））池 12，5 harvest ──
  { rootId: 'lapid', surface: 'lapidary', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lapid', surface: 'dilapidate', pos: 'v', cefr: 'B2', origin: 'harvest' },
  { rootId: 'lapid', surface: 'dilapidation', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'lapid', surface: 'lapidate', pos: 'v', cefr: 'C2', origin: 'harvest' },
  { rootId: 'lapid', surface: 'lapidarian', pos: 'adj', cefr: 'C2', origin: 'harvest' },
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

  // ── M4 wave-4（2026-12-03）追加 12 根 ─────────────────────────────────────
  {
    rootId: 'color',
    reason:
      '池 15 缺基词 color（候选行示例未列基词）→ Claude 依 color「色彩」补 color，英语读音 + 英文 Etymology 已审计齐备',
  },
  {
    rootId: 'spond',
    reason:
      '池 13 缺基词 sponsor → Claude 依 spondēre「担保」补 sponsor（sponsor ← spondēre，担保人；英语读音 + 英文 Etymology 已审计齐备）',
  },
  {
    rootId: 'can-reed',
    reason:
      '共享池 39 按 coreImage 分流，芦苇·管义池内可用仅 cane/canon/canister 3 词（cannon/canna 基词不在池）→ Claude 补 cannon/canna（κάννα/καννα 芦苇·管家族，英语读音 + 英文 Etymology 已审计齐备）',
  },
  {
    rootId: 'not',
    reason:
      '池 27 缺基词 note（候选行示例未列基词）且 notochord/Notogaea/Notomys/Nototherium 属 νῶτον 背部 / νότος 南方异源，不收 → Claude 依 nōta「记号」补 note（与 noc-know 的 notice/notion 按 coreImage 分流），英语读音 + 英文 Etymology 已审计齐备',
  },
  {
    rootId: 'ops',
    reason:
      '机械池 6 词中 hemianopsia/opsoclonus 英语 Pronunciation 无 /.../ IPA，可用仅 autopsy/biopsy/cyclops/synopsis 4 词 → 缺口 1 词 Claude 依 ὀπτικός「视觉」补 optical（optical/optics/optician/optometry 家族），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'gyr',
    reason:
      '机械池 20 词中 autogyro（rfp）/ gyromancy（无 Pronunciation 段）英语读音缺失，可用 gyre/gyroscope/gyrus 3 词 → 缺口 2 词 Claude 依 γῦρος「旋环」补 gyrate/gyration（γυρόω 意动家族），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'pand',
    reason:
      '机械池 6 词仅 expand 英语读音齐（pandiculation/dispand/repand/subrepand 无 /.../ IPA）→ 池内补 pandiculate + 缺口 3 词 Claude 依 pandō「铺开」补 expanse/expansion/expansive（expandere 展开家族），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'sema',
    reason:
      '机械池 6 词可用仅 aposematic/semantics/semaphore/semasiology（sematic 仅 rhymes、asemasia 无 IPA）→ 缺口 1 词 Claude 依 σημεῖον「记号」补 semiotics，英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'gramm',
    reason:
      '机械池 10 词中 diagrammatic/epigrammatic/anagrammatic 无 Pronunciation 段，可用 grammar/programmatic 2 词 → 池内补 pangrammatic + 缺口 2 词 Claude 依 γράμμα「文字」补 telegram/program，英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'nunci',
    reason:
      '机械池 12 词中 renunciation（rfp）/ denunciation（英语块无 Etymology 章节）不可用，可用 enunciate/nuncio/pronunciation 3 词 → 池内补 enunciation + 缺口 1 词 Claude 依 nūntius「通报」补 announce（ad+nūntiāre），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'melan',
    reason:
      '机械池 17 词中 melanocyte 英语 Pronunciation 仅 audio 无 /.../ IPA，可用 melancholy/melanin/melanism/melanoma 4 词 → 缺口 1 词 Claude 依 μέλας「黑色」补 melanic，英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'crypt',
    reason:
      '机械池 15 词中 cryptanalysis 为 rfp（无 /.../ IPA），可用 crypt/cryptic/cryptography/cryptology 4 词 → 缺口 1 词 Claude 依 κρύπτω「隐藏」补 cryptomnesia（隐匿记忆，心理学），英语读音 + 英文 Etymology 审计 PASS',
  },
  // ── M4 wave-5（2026-12-04）追加 13 根 ─────────────────────────────────────
  {
    rootId: 'caed',
    reason:
      "机械池 0/5（冻结拼写 'caed' 无候选行命中）→ 5 词全部 Claude 依 originForm caedo/caesus「砍·杀」补：decide（de+caedere 切断→决断）、precise（prae+caesus 切中→精确）、concise（con+caesus 切短）、caesura（caes- 切口→诗行顿歇）、suicide（sui+caedere 自戕），英语读音 + 英文 Etymology 审计 PASS",
  },
  {
    rootId: 'lab',
    reason:
      '共享池 8（συλλαβή 音节家族）中 syllabism/trisyllable 英语 Pronunciation 无 /.../ IPA，换池内 octosyllabic（审计 PASS）；缺口 1 词 Claude 依 originForm λαμβάνω/λῆψις 补 syllabary（συλλαβάριον 音节文字表），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'lab-slip',
    reason:
      '共享池 8 按 coreImage 分流，滑落·失足义池内仅 labile（labilis 易滑的）1 词 → 缺口 4 词 Claude 依 originForm labor/lapsus「滑落」补：collapse（col+lapsus 倒塌）、lapse（lapsus 滑失）、elapse（e+lapsus 流逝）、relapse（re+lapsus 复发），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'tem',
    reason:
      '机械池 2 词中 Temnospondyli 为灭绝类群（taxa）、apotemnophilia 为性癖术语，均不可作教学锚点 → 5 词全部 Claude 依 originForm τέμνω/τόμος「切割」补：anatomy（ἀνατομή 切开）、atom（ἄτομος 不可切分）、diatom（διάτομος 二分）、epitome（ἐπιτομή 切短→缩影）、dichotomy（διχοτομία 二分），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'pasc',
    reason:
      "机械池 0/5（冻结拼写 'pasc' 无候选行命中）→ 5 词全部 Claude 依 originForm pasco/pāstus「放牧·喂养」补：pasture（牧场）、pastor（牧者）、pastoral（田园的）、repast（餐食）、pabulum（食料/精神食粮），英语读音 + 英文 Etymology 审计 PASS",
  },
  {
    rootId: 'tag',
    reason:
      '池 4 中 contagious ← Latin tangere「接触」语义错位不收，syntagmatic 证据前置审计无 English /.../ IPA 废弃，τάσσω「编排」义池内仅 syntagma/tagma 2 词 → 缺口 3 词 Claude 依 originForm τάσσω/τακτικός 补 syntax（σύνταξις 句法）、tactic（τακτικός 阵法的）、syntactic（συντακτικός 句法的），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'ag',
    reason:
      '共享池 14 按 coreImage 分流，拉丁 agere「驱动·作为」义池内仅 agent/agile/agitate/agenda 4 词（agglomerate←glomus、aggregate←grex、aggression←gradior 均语义错位，aggression 已归 gress）→ 缺口 1 词 Claude 依 originForm ago/actus 补 agency（agentia ← agens 行使代理），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'ag-lead',
    reason:
      '共享池 14 按 coreImage 分流，希腊 ἄγω「引导」义词 demagogue/pedagogue/pedagogy/synagogue 4 词在池（mystagogue 证据前置审计无 English /.../ IPA 废弃）→ 缺口 1 词 Claude 依 originForm ἄγω/ἀγωγός 补 pedagogical（παιδαγωγικός 教学法的），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'heg',
    reason:
      '池 5 中 hegumen 英语 Pronunciation 无 /.../ IPA、protohegumen en.wiktionary 无页面 → 池内可用 hegemony/hegemonic/hegemon 3 词 → 缺口 2 词 Claude 依 originForm ἡγέομαι（ἄγω 引领）补 exegesis（ἐξήγησις 引申阐释）、hegumene（ἡγούμενος 长上·住持变体），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'mov',
    reason:
      '池 14 中 countermove 英语 Pronunciation 无 /.../ IPA 废弃，rare 词 admove/amove/emove/movant/movent/promove/transmove 不收 → 池内 move/movement/remove/removal 4 词 → 缺口 1 词 Claude 依 originForm moveo/motus 补 promote（promovēre 推举·推广），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'jac',
    reason:
      '共享池 18 中 adjacent 系（jaceo 躺卧）归 jac-lie；投掷义池内仅 -jacul- 系生僻词可用 ejaculate/ejaculation 2 词 → 缺口 3 词 Claude 依 originForm iacio/iectus（jectus）「投掷」补 project（pro+iacere 投出）、inject（in+iacere 射入）、reject（re+iacere 抛回），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'bal',
    reason:
      '池 6 中 ball ← Old Norse bǫllr「球」语义错位不收，ballism 证据前置审计无 English /.../ IPA 废弃，ballistospore/hemiballismus 过专 → 池内仅 ballistic/ballista 2 词 → 缺口 3 词 Claude 依 originForm βάλλω/βολή/βλῆμα「投掷」补 parabola（παραβολή 抛物线）、symbol（σύμβολον 投合之信物）、problem（πρόβλημα 抛出之问→问题），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'sali',
    reason:
      '机械池 2（salience/salient），腾跃义池枯竭 → 缺口 3 词 Claude 依 originForm salio/saltus「腾跃」补 resilient（re+salire 弹回→坚韧）、exult（exsultare 跃起→狂喜）、assault（ad+saltus 扑上→袭击），英语读音 + 英文 Etymology 审计 PASS',
  },
  // ── M4 wave-6（2026-12-06）追加 15 根 ───────────────────────────
  {
    rootId: 'trud',
    reason:
      '池 8 中 detrude/retrude/protrudent 证据前审无 English Etymology+IPA 废弃；池内 intrude/extrude/protrude/obtrude/abstrude 5 词可读，但 abstrude 为罕用 C2 动词、教学价值低 → Claude 另选同族更常用词 abstruse（abstrūsus ab+trudere 向内推藏→深奥难解的；机械池未收录该词），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'quati',
    reason:
      "机械池 0/5（冻结拼写 'quati' 无候选行命中）→ 5 词全部 Claude 依 originForm quatio/quatere「摇·震」补：quash（quassāre 震落→驳回）、concussion（concutere 猛摇→脑震荡）、percussion（percutere 击打→打击乐·敲击）、repercussion（repercussus 回震→波及·后果）、discuss（discutere 抖散问题→讨论），英语读音 + 英文 Etymology 审计 PASS",
  },
  {
    rootId: 'hod',
    reason:
      '池 14 中 method/methodology/cathode 3 词可用（methodic/hodophobia/hodometer/hodonym 证据前审无 English IPA 废弃）→ 缺口 2 词 Claude 依 originForm hodos「道路·行程」补 episode（ἐπεισόδιον epi+eisodos 走入其间→情节·插曲）、period（περίοδος peri+hodos 绕行一周→周期·句期），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'pter',
    reason:
      '池 22 中 pteropod/pterygote/pterygium 证据前审无 English IPA、archaeopteryx 无 Etymology 废弃，池内可用 helicopter/pterodactyl/pterosaur/apterous 4 词 → 缺口 1 词 Claude 依 originForm pteron「翅膀」补 pterygoid（πτερυγοειδής pteryx+eides 翼状的·解剖学术语），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'sparg',
    reason:
      '共享池 2 中 sparge/spargefaction 均为技术·罕用词（sparge 化学喷淋、spargefaction 旧词撒布），可用仅 sparge 1 词 → 缺口 4 词 Claude 依 originForm spargo/sparse「撒播」补：sparse（sparsus 撒开→稀疏的）、disperse（dispergere 撒开→驱散）、intersperse（interspergere 撒在其间→散布）、dispersion（dispersiō 驱散·散布，证据前审换入顶替无 English IPA 的 aspersion），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'hed',
    reason:
      '共享池 25 按 coreImage 分流（hedon- 系归 hed-sweet），坐·安坐义池内 cathedra/polyhedron/dodecahedron/hexahedron 4 词（octahedron/sanhedrin 证据前审无 English Etymology+IPA 废弃）→ 缺口 1 词 Claude 依 originForm hedra「坐席」补 chair（chayere ← Old French ← Latin cathedra ← Greek καθέδρα κατά+ἕδρα 座椅），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'sorb',
    reason:
      '池 9 中 resorb/sorbent/sorbile/sorbition 证据前审无 English Etymology+IPA 废弃，池内可用 absorb/absorbent/absorbency/adsorb 4 词 → 缺口 1 词 Claude 依 originForm sorbeo「吸入」补 absorption（absorptiō ab+sorbere 吸入·吸收），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'scand',
    reason:
      "机械池 0/5（冻结拼写 'scand' 无候选行命中）→ 5 词全部 Claude 依 originForm scando/scansus「攀登」补：scan（scandere 攀读→扫描）、ascend（ascendere 攀上）、descend（descendere 攀下）、transcend（transcendere 攀越）、condescend（condescendere 俯身屈就），英语读音 + 英文 Etymology 审计 PASS",
  },
  {
    rootId: 'sed',
    reason:
      '共享池 10 按 coreImage 分流，坐·安坐义池内 sedentary/supersede/sedulous 3 词（sedition/seditious←se-+ire「离异」、seduce←se-+ducere「引离」语义错位不收）→ 缺口 2 词 Claude 依 originForm sedeo/sessus「坐」补 session（sessiō 坐席→会期·场次）、reside（residēre re+sedēre 退回坐定→居住；原池内 sedulity 证据前审无 English IPA 废弃），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'sed-calm',
    reason:
      '共享池 10 按 coreImage 分流，安定·镇静义池内 sedative/sediment/sedimentary 3 词（sedition/seditious/seduce 语义错位不收）→ 缺口 2 词 Claude 依 originForm sedo/sedatus/sedatio「安定·镇静」补 sedate（sedātus 使镇静·镇静的）、settle（日耳曼同源使役 *sed-「使坐定」→安定·沉淀，与拉丁 sedāre 同出 PIE *sed-；原池内 sedation 证据前审无 Etymology+IPA 废弃），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'stell',
    reason:
      '池 3（constellate/constellation/stellar）经 coreImage 审全为 stella「星辰」义词，στέλλω「派遣·整备」义零命中（共享拼写 harvest 噪声）→ 5 词全部 Claude 依 originForm στέλλω/στολή 补：apostle（ἀπόστολος 差遣出去→使徒）、epistle（ἐπιστολή 寄出的信→书信）、apostolic（ἀποστολικός 使徒的）、epistolary（ἐπιστολικός 书信体的）、stole（στολή 披挂→法衣·披肩），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'stell-star',
    reason:
      '共享池 3 全命中（constellation/stellar/constellate）→ 缺口 2 词 Claude 依 originForm stella「星辰」补：stellate（stellātus 星状的）、stelliferous（stella+ferous 星之承载→多星的；原候选 interstellar 证据前审无 English IPA 废弃），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'ten-stretch',
    reason:
      '共享池 39 混池（拉丁 teneo「握住」系占绝大多数），τείνω/τόνος「拉伸」希腊义仅 hypotenuse/neoteny 2 词命中 → 缺口 3 词 Claude 依 originForm τείνω/τόνος 补：tone（τόνος 绷紧→音调）、tonic（τονικός 绷紧的→主音·滋补）、tetanus（τετανός 持续绷紧→破伤风），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'plic',
    reason:
      '池 34 中 dupl- 系仅 centuplicate/centuplication/duplication/subduplicate，duplicate 本词机械全池（1690 候选行）均未命中 → Claude 依 originForm plico/duplex「折叠」补 duplicate（du+plicāre 对折→复制），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'pati',
    reason:
      '池 13 中 patient/patience/compatible/incompatible 4 词入选（impatible/patile/interpatient/patientive 等罕用构词不收）→ 第 5 词 Claude 依 originForm patior/passus「受苦」补 passion（passiō 受苦→激情·受难），英语读音 + 英文 Etymology 审计 PASS',
  },
  // ── M4 wave-7（2026-12-07）追加 12 根 ───────────────────────────
  {
    rootId: 'trep',
    reason:
      '机械池 5 全为 τρέπω 罕用派生（protrepsis/treponeme/treponematosis/treponemiasis，后 3 为医学病名、教学价值低）→ 仅留 protreptic（προτρεπτικός pro+trepō 转向·劝进→劝勉的）；缺口 4 词 Claude 依 originForm τροπικός/τρόπος「转向」补：tropical（τροπικός 太阳折返处→热带的）、tropic（回归线）、trope（τρόπος 语义转向→修辞格）、tropism（τρόπος 转向→向性），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'misc',
    reason:
      '机械池 10 中 miscible/immiscible/permiscible/immiscibility/miscibility 为透明合成 stub 页（无 Pronunciation 段或仅 audio）→ 废弃；池内可用 miscellaneous/miscellany/promiscuous 3 词 → 缺口 2 词 Claude 依 originForm misceo「混合」补：admixture（admixtūra 混入物）、meddle（medlen ← miscēre 混合→插手·干涉），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'ter',
    reason:
      "机械池 0/5（冻结拼写 'ter' 无候选行命中；deter 已被既有词条占用）→ 5 词全部 Claude 依 originForm tero/tritus「磨·损耗」补：contrite（contrītus 磨碎→痛悔的）、trite（trītus 磨损→陈腐的）、attrition（atterere 摩擦→磨损·（神学）不完美的痛悔）、contrition（contrītiō 痛悔；原候选 triturate 页无 Pronunciation 废弃）、detritus（dētrītus 磨损→岩屑·碎屑），英语读音 + 英文 Etymology 审计 PASS",
  },
  {
    rootId: 'oxy',
    reason:
      '机械池 8 取 oxygen/oxymoron/paroxysm/oxytone 4 词（oxyanion 为无 Pronunciation 的 chem stub 废弃）→ 第 5 词 Claude 依 originForm ὀξύς「尖锐」补 oxygenate（oxygen + -ate 使…氧化·供氧），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'scler',
    reason:
      '机械池 15 取 sclerosis/sclerotic/sclera/sclerenchyma 4 词（scleroderma/sclerite/sclerophyllous/sclerotium/scleroma 无 Pronunciation 废弃）→ 第 5 词 Claude 依 σκληρός「硬化」补 atherosclerosis（athero 粥样 + sclerosis 硬化→动脉粥样硬化），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'curv',
    reason:
      '机械池 14 取 curve/curvature/curvaceous/recurve 4 词（curvilinear/incurve/curvate/curvation/curvity 仅 audio 或无 Pronunciation 废弃）→ 第 5 词 Claude 依 originForm curvus「弯曲」补 curvy（curve + -y，口语：曲线优美的；全池无其他可用词），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'frag',
    reason:
      '机械池 2（fragile/fragment）→ 缺口 3 词 Claude 依 originForm frango/frāctus「断裂」补：fraction（fractiō 折断→分数）、fracture（fractūra 折裂→骨折·断裂）、infringe（in+frangere 触破→违反·侵犯），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'stingu',
    reason:
      '机械池 1（distinguish）→ 缺口 4 词 Claude 依 originForm stinguo「熄灭·区隔」补：distinct（dis+stinguere 分隔→有区别的）、extinct（ex+stinguere 熄灭→灭绝的）、extinguish（ex+stinguere 扑灭）、instinct（instinguere 激起→本能），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'centr',
    reason:
      '机械池 34 取 centre/epicentre/eccentric 3 词（池未收录 central/concentrate）→ 缺口 2 词 Claude 依 originForm κέντρον「中心」补：central（centrālis 居于中心→居中的）、concentrate（con+centrum 归于中心→集中·浓缩），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'mer',
    reason:
      '机械池 46 按 part 单位义取 polymer/monomer/dimer/isomer 4 词 → 第 5 词 Claude 依 μέρος「切分·份额」补 meronym（meros 部分 + onyma 名称→部分词·分称，语言学术语），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'line',
    reason:
      '机械池 36 取 line/linear/lineage/delineate 4 词（池未收录 outline）→ 第 5 词 Claude 依 originForm linea「线条」补 outline（out+line 外廓线→大纲·轮廓），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'oec',
    reason:
      '机械池 19 全为 archaic 拼写（oecology/oeconomus/oecumenic）与植物学 -ecious 系（autoecious/monoecious/dioecious…）→ 留 monoecious/dioecious；缺口 3 词 Claude 依 originForm οἶκος「家宅·居所」补：economy（οἰκονομία 家宅管理→经济）、ecology（οἶκος + -logia 家宅之学→生态学）、ecumenical（οἰκουμενικός 普天下的→大公的·世界性的），英语读音 + 英文 Etymology 审计 PASS',
  },

  // ── M4 wave-8（2026-12-08）追加 8 根 ─────────────────────────────
  {
    rootId: 'jung',
    reason:
      "机械池 1（sejungible，页面不存在 no wikitext）→ 5 词全部 Claude 依 originForm iungo/junctus「连接·接合」补：join（Old French joindre < iungere 连接，经法语借入，decomposition 回指需 lang:'other' 同 settle 先例）、junction（iunctiō 接合处）、adjoin（ad+iungere 附连）、rejoin（re+iungere 再连接）、conjugal（coniugālis 婚姻·共轭的），英语读音 + 英文 Etymology 审计 PASS",
  },
  {
    rootId: 'ser-sow',
    reason:
      '机械池 33 全为 serere 连缀 / sērus 迟晚 / σήρ 蚕丝 / serum 乳清四族混居，播种义 0 命中 → 5 词 Claude 依 originForm sero/satus「播种·植栽」补，纯拉丁 sēmin- 链：seminate（sēmināre 播种）、disseminate（dis+sēmināre 撒播）、inseminate（in+sēmināre 授精·植入种子）、seminary（sēminārium 种子床→培育所→神学院）、seminal（sēminālis 种子的→有深远影响的）；与 ser 连缀族或为同动词异义项（roots.sample 待 B 核验），本根只取播种链，英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'dem-build',
    reason:
      '共享池 12 全为 δῆμος 民众义（apodeme/deme/demographic…），建造义 0 命中 → 5 词 Claude 依 originForm δέμω/δῶμα/δομή「建造·筑成」补，走拉丁 domus 认同源链（同出 PIE *dem-「建造」）：dome（δῶμα 圆顶）、domain（dominium 屋产→领域）、domestic（domesticus 家内的）、domicile（domicilium 住处）、domiciliary（住处的），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'mont',
    reason:
      '机械池 23 取 montane/montage/piedmont 3 词（cismontane/intermontane 缺 IPA 废弃）→ 缺口 2 词 Claude 依 originForm mons/montis「山峦」补：mountain（montāna 山地）、mount（Old French monter < montem 山→登顶），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'phos',
    reason:
      '机械池 2（phosphor/phosphorus）→ 缺口 3 词 Claude 依 originForm φῶς/φωτός「光·照亮」补：photon（phōs 光子）、photosynthesis（phōs+synthesis 光合作用）、phosphorescent（phōs+phoros 带光的→发磷光的），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'cal-beautiful',
    reason:
      '共享池 28 按义分流，καλός 美丽义取 calligraphy/calisthenics/Callisto 3 词（Callista 页无词源、calophyllous 页不存在废弃；calendar/intercalate 归 cal-call，caldarium/calorie 系归 cal-heat）→ 缺口 2 词 Claude 依 originForm καλός/kallos「美丽·华美」补：kaleidoscope（kalos+eidos 美丽之形→万花筒）、Calliope（Kalliope 美丽之声，缪斯），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'col',
    reason:
      '共享池 9 按义分流，colo 耕作·栖居义取 colony/colonial 2 词（colander/percolate 归 col-strain，collide 为 colidere 撞击噪声剔除）→ 缺口 3 词 Claude 依 originForm colo/cultus「耕作·栖居」补：culture（cultūra 耕作→培育→文化）、cultivate（cultivāre 耕作→栽培）、colonize（colōnus 殖民者→殖民），英语读音 + 英文 Etymology 审计 PASS',
  },
  {
    rootId: 'zo',
    reason:
      '机械池 28 取 zoo/zodiac/zoology/zoonosis 4 词（Mesozoic/zoomorphism 缺 IPA 废弃）→ 第 5 词 Claude 依 originForm ζῶον「动物·生灵」补 zoophyte（zōon+phyton 动植体→植形动物），英语读音 + 英文 Etymology 审计 PASS',
  },

  // ── M4 wave-9（2026-12-08）追加 1 根 ─────────────────────────────
  {
    rootId: 'anth',
    reason:
      '机械池 18 取 anthology/anther/anthesis/chrysanthemum 4 词（anthophobia/anthophore/Anthozoa 等证据前审缺 IPA 废弃）→ 第 5 词 Claude 依 originForm anthos「花朵·绽放」补 anthocyanin（antho 花 + cyanin 花青素→花色素苷，使花显色的色素），英语读音 + 英文 Etymology 审计 PASS',
  },
];
