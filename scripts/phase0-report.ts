/**
 * Phase0 报告（D15 M0）：CLI 闸门与运行时闸门同构的唯一入口。
 *
 * 红线：本模块不自建校验逻辑——CLI（validate-phase0.ts）与运行时（data.ts）
 * 一律经由 src/lib/data.ts 的 validateBundleData，同构由构造保证。
 */
import { validateBundleData, type DataReport } from '../src/lib/data';

/** 返回完整报告（不打印、不 exit、不读时钟），供 CLI 打印器与测试断言共用 */
export function runPhase0Validation(): DataReport {
  return validateBundleData();
}
