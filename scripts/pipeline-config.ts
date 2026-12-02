/**
 * 流水线配置（D15 M0）：所有生成物的日期/签署/版本唯一事实源。
 *
 * 红线：生成物不得含 `new Date()`——一切时间取自本文件（提交入仓，可审计）。
 * 取值沿用 scripts/assemble-batch.ts:53-57 的 round5 已核验常量，
 * M0 不改数据行为；M2 起 assemble-batch/fetch-etymology 一律从本文件取值。
 */

/** 当前轮次 id（写入生成物头注释与 manifest 关联） */
export const ROUND_ID = 'round6-D15';

/** 组装/生成时间（ISO 8601）——provenance.generatedAt 的唯一来源 */
export const GENERATED_AT = '2026-12-01T00:00:00Z';

/** 词源证据比对执行者/日期——verification.checkedBy/At 的唯一来源 */
export const EVIDENCE_CHECKED_BY = 'wiktionary-assemble@round5';
export const EVIDENCE_CHECKED_AT = '2026-12-01';

/** 签署者（--sign 显式签署）——词/题 reviewStatus=verified 的唯一授权来源 */
export const SIGNER = {
  by: 'maintainer@plan-approval-round5',
  at: '2026-12-01',
} as const;

/** 模板出题器版本——Question.generatorVersion 的唯一来源 */
export const GENERATOR_VERSION = 'batch-assemble@0.1';

/** 批次索引生成器版本——data/batches/index.ts 头注释标识 */
export const BATCH_INDEX_GENERATOR = 'gen-batch-index@0.1';
