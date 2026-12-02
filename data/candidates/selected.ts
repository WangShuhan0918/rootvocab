/**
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
  { rootId: 'orth', surface: 'orthosis', pos: 'n', cefr: 'C1', origin: 'harvest' },

  // ── vern（order 4，春天·新生）池 1（V#29 仅 vernal），fallback ×4 ──
  { rootId: 'vern', surface: 'vernal', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vern', surface: 'vernation', pos: 'n', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'vern', surface: 'vernate', pos: 'v', cefr: 'C2', origin: 'claude-fallback' },
  { rootId: 'vern', surface: 'vernalize', pos: 'v', cefr: 'C1', origin: 'claude-fallback' },
  { rootId: 'vern', surface: 'vernant', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },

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
  { rootId: 'noc-harm', surface: 'nociception', pos: 'n', cefr: 'C2', origin: 'harvest' },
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
  { rootId: 'ment-measure', surface: 'incommensurate', pos: 'adj', cefr: 'C2', origin: 'claude-fallback' },

  // ── vid（order 10，看见）池 15，全部 harvest ───────────────────
  { rootId: 'vid', surface: 'evident', pos: 'adj', cefr: 'B2', origin: 'harvest' },
  { rootId: 'vid', surface: 'providence', pos: 'n', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vid', surface: 'invidious', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vid', surface: 'improvident', pos: 'adj', cefr: 'C1', origin: 'harvest' },
  { rootId: 'vid', surface: 'videlicet', pos: 'adv', cefr: 'C2', origin: 'harvest' },
];

/** Claude fallback 登记（根枯竭或同形异义语义错位，附证据级理由） */
export const FALLBACK_ROOTS: FallbackRootEntry[] = [
  {
    rootId: 'vern',
    reason:
      '候选行 V#29（vern=spring）仅 1 例 vernal，池枯竭 1/5；缺口 4 词 Claude 依 originForm ver/verna/vernus 补（vernation/vernalize/vernant/vernate），M2 词源证据核验',
  },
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
];
