import type { ReviewStatus } from '../src/types/schema';

/**
 * 词根分层（D26 · 2026-12-21 用户需求）：260 在编根按「高频实用度」分两层——
 *  - 词源启蒙（FOUNDATION_ROOT_IDS，50 根）：最直观、无复杂音变的高频语义家族根，
 *    开放给基础薄弱用户；无 assimilationNotes（in-→im-/il-/ir- 这类同化音变会干扰
 *    「看到词形就想到意象」的初学主线）。
 *  - 进阶冲刺（其余 210 根）：默认全量队列，启蒙根完成后自然衔接。
 *
 * 圈定口径（ai-draft，可调整后重签）：
 *  1. 排除带 assimilationNotes 的根（cog/vid/phane/fac/scind，共 5 个）；
 *  2. 其余按 root.order（语义家族与词频序）取前 50——order 1–50 的无音变主条目
 *     44 个全部入选，另从 order 51–56 补 6 个（bio/pater/gam/speir/treph/gyn，
 *     均为直观的生命/亲属/生长意象，且全部有词可教）；
 *  3. 同形异义（homographs）只影响 UI 分列展示，不碍启蒙，不排除；
 *  4. 名单内 50 根逐一验证过 wordsByRoot 全覆盖（gen 5 词 / spect 5 词 / 其余 21 词）。
 *
 * 本文件是应用层数据（schema.ts 冻结不动，同 data/root-status.ts 先例）；
 * 修改名单后须跑 tests/root-tiers.test.ts 的覆盖断言。
 */
export const FOUNDATION_ROOT_IDS: readonly string[] = [
  // order 1–50 无音变主条目（44 个）
  'gen', // 出生·产生
  'nat', // 出生·天生
  'orth', // 直·正
  'noc-know', // 知道
  'nov', // 新
  'sci', // 知道
  'ment', // 心·智
  'spect', // 看
  'sco', // 切·劈
  'ver', // 真实
  'dict', // 说
  'verb', // 词·动词
  'log', // 言·理性
  'voc', // 声音·叫喊
  'nom', // 名
  'ora', // 说·祈祷
  'loq', // 说话
  'fic', // 做·构成
  'struct', // 建造
  'man', // 手
  'op', // 工作·做
  'port', // 搬运
  'duct', // 引导
  'gress', // 走·步
  'tract', // 拉·拖
  'pel', // 推·驱
  'mit', // 送·发
  'vers', // 转
  'rupt', // 破·裂
  'form', // 形·形状
  'press', // 压
  'pend', // 悬挂·称量
  'cess', // 走·让渡
  'scrib', // 写
  'spir', // 呼吸
  'card', // 心·心脏
  'corp', // 身体·实体
  'nas', // 鼻
  'aqu', // 水
  'terr', // 地·土
  'phon', // 声音
  'chron', // 时间
  'path', // 感情·病
  'luc', // 光
  // order 51–56 补位（6 个，直观的生命/亲属/生长意象）
  'bio', // 生命
  'pater', // 父
  'gam', // 婚姻
  'speir', // 播种
  'treph', // 滋养
  'gyn', // 女性
] as const;

const FOUNDATION_SET: ReadonlySet<string> = new Set(FOUNDATION_ROOT_IDS);

/** 是否词源启蒙根（O(1)；用于词库徽标与学习闸门过滤） */
export function isFoundationRoot(rootId: string): boolean {
  return FOUNDATION_SET.has(rootId);
}

export const TIER_LABELS = {
  foundation: '词源启蒙',
  advanced: '进阶冲刺',
} as const;

/** 分层数据契约：名单冻结时签署（ai-draft 由维护者审核后置 verified） */
export const ROOT_TIER_REVIEW_STATUS: ReviewStatus = 'ai-draft';

export const ROOT_TIER_PROVENANCE = {
  generatedBy: 'ai-draft@rootvocab-D26-tiers',
  generatedAt: '2026-12-21T00:00:00Z',
  sources: [
    '圈定口径：排除 assimilationNotes 音变根，按 root.order 语义家族/词频序取前 50，order 51–56 补 6；全部验证 wordsByRoot 覆盖',
  ],
} as const;
