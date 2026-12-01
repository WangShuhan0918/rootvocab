/**
 * 词源证据类型（纯类型模块：无 node API、无副作用）。
 *
 * 供 scripts/fetch-etymology.ts（抓取方）与 scripts/batch-lib.ts（组装方）共享。
 * 抽成独立文件的原因：scripts/ 被 app 的 tsconfig 排除，但被 tests/ import 的
 * 文件会进入 tsc 图；若 batch-lib 直接 type-import fetch-etymology，会把
 * node:fs 等 node API 拉进 app/tests 的类型图，破坏「app 无 node 依赖」边界。
 */
export interface IpaEvidence {
  uk?: string;
  us?: string;
}

export interface EtymologyCacheEntry {
  url: string;
  etymology: string | null;
  ipa: IpaEvidence;
  error?: string;
}
