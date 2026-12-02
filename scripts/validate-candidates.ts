/// <reference types="node" />
/**
 * 选词闸门（D15 M1）：npx tsx scripts/validate-candidates.ts
 *
 * 校验 data/candidates/selected.ts（Claude 选词台账）相对机械词池、冻结根清单、
 * 已有词条的全量约束。纯函数 validateCandidates() 可被 tests/ import；CLI 为薄壳。
 *
 * 闸门清单（brief M1）：
 *  1. 全局 surface 唯一（大小写不敏感）
 *  2. 每根恰好 5 词；目标根数 = expectedRootCount（M1 = 10）
 *  3. origin=harvest 的词必须在该根机械池内；池枯竭根（<5）必须登记
 *     FALLBACK_ROOTS 并附非空理由；claude-fallback 词的根必须登记
 *  4. 无 ALL_WORDS id 冲突；无内部 id（surface）冲突
 *  5. pos ∈ {'n','v','adj','adv'}（schema Pos；brief 的 noun/verb 为口语简称）、
 *     cefr ∈ A1..C2、origin ∈ {harvest, claude-fallback}
 *  6. 每条记录含 {rootId, surface, pos, cefr, origin}；rootId 在冻结清单；
 *     目标根必须是无词根（ALL_WORDS.rootIds 之外）
 *
 * 红线：本脚本只报错，不改数；缺口永远报 error，绝不放行。
 */
import { readFile } from 'node:fs/promises';

import { ALL_WORDS } from '../data/batches/index';
import { ROOTS_SAMPLE } from '../data/roots.sample';
import {
  FALLBACK_ROOTS,
  SELECTED_CANDIDATES,
  type FallbackRootEntry,
  type SelectedCandidate,
} from '../data/candidates/selected';
import type { Cefr, Pos } from '../src/types/schema';
import { surfaceKey, type RootWordPool } from './candidate-harvest';

export const LEGAL_POS: readonly Pos[] = ['n', 'v', 'adj', 'adv'];
export const LEGAL_CEFR: readonly Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const LEGAL_ORIGIN = ['harvest', 'claude-fallback'] as const;

export const EXPECTED_ROOT_COUNT_M1 = 10;
export const WORDS_PER_ROOT = 5;

export interface CandidateValidationInput {
  selected: SelectedCandidate[];
  fallbackRoots: FallbackRootEntry[];
  /** 机械词池（来自 data/cache/word-candidates.json） */
  pools: RootWordPool[];
  /** 冻结根清单全部 id */
  rootIds: Iterable<string>;
  /**
   * 已有词条（id + rootIds）：surface 不得与**别的根**的已有词条冲突；
   * 同根命中 = 台账词已从本台账装配成卡（自身），豁免——否则波次重跑闸门自锁。
   */
  existingWords: Iterable<{ id: string; rootIds?: readonly string[] }>;
  /**
   * 预存在词条的根（**非本台账选出**的词）：选词目标必须在此集之外。
   * 台账自建后形成的根（词面 ⊆ 本台账切片）不入此集——否则波次重跑闸门自锁。
   */
  preExistingRoots: Iterable<string>;
  /** 本里程碑目标根数 */
  expectedRootCount: number;
}

export interface CandidateValidationReport {
  errors: string[];
  warnings: string[];
}

function isNonEmptyString(v: unknown): v is string {
  return typeof v === 'string' && v.trim().length > 0;
}

/** 选词台账全量闸门：返回 error/warning 列表（error 非空 = 阻断） */
export function validateCandidates(input: CandidateValidationInput): CandidateValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  const rootIdSet = new Set(input.rootIds);
  const preExistingRootSet = new Set(input.preExistingRoots);
  const existingById = new Map<string, readonly string[]>();
  for (const w of input.existingWords) {
    existingById.set(w.id.toLowerCase(), w.rootIds ?? []);
  }
  const poolByRoot = new Map(input.pools.map((p) => [p.rootId, p]));

  // ── FALLBACK_ROOTS 登记检查 ────────────────────────────────
  const fallbackByRoot = new Map<string, FallbackRootEntry>();
  for (const [i, f] of input.fallbackRoots.entries()) {
    const at = `fallback[${i}] (${f?.rootId ?? '?'})`;
    if (!isNonEmptyString(f?.rootId)) {
      errors.push(`${at}: 缺 rootId`);
      continue;
    }
    if (fallbackByRoot.has(f.rootId)) errors.push(`${at}: 重复登记`);
    fallbackByRoot.set(f.rootId, f);
    if (!rootIdSet.has(f.rootId)) errors.push(`${at}: rootId 不在冻结清单`);
    if (!isNonEmptyString(f.reason)) errors.push(`${at}: 必须附非空理由`);
    if (!poolByRoot.has(f.rootId)) errors.push(`${at}: 无机械池记录（先跑 harvest-word-candidates）`);
  }

  // ── 逐条：shape + 枚举 + 目标资格 ─────────────────────────
  input.selected.forEach((rec, i) => {
    const label = `selected[${i}] (${rec?.rootId ?? '?'}/${rec?.surface ?? '?'})`;

    for (const key of ['rootId', 'surface', 'pos', 'cefr', 'origin'] as const) {
      const v = (rec as unknown as Record<string, unknown> | undefined)?.[key];
      if (v === undefined || v === '') errors.push(`${label}: 缺字段 ${key}`);
    }

    if (!isNonEmptyString(rec?.rootId)) return;
    if (!rootIdSet.has(rec.rootId)) errors.push(`${label}: rootId 不在冻结清单`);
    if (preExistingRootSet.has(rec.rootId)) {
      errors.push(`${label}: 目标必须是无词根（${rec.rootId} 有非本台账选出的已有词条）`);
    }
    if (!LEGAL_POS.includes(rec.pos)) errors.push(`${label}: pos 非法（${String(rec.pos)}）`);
    if (!LEGAL_CEFR.includes(rec.cefr)) errors.push(`${label}: cefr 非法（${String(rec.cefr)}）`);
    if (!LEGAL_ORIGIN.includes(rec.origin)) {
      errors.push(`${label}: origin 非法（${String(rec.origin)}）`);
    }
    if (!isNonEmptyString(rec.surface)) errors.push(`${label}: surface 为空`);
  });

  // ── 全局唯一 + 已有词条冲突 ────────────────────────────────
  const firstSeen = new Map<string, number>();
  input.selected.forEach((rec, i) => {
    if (!isNonEmptyString(rec?.surface)) return;
    const key = surfaceKey(rec.surface);
    if (firstSeen.has(key)) {
      errors.push(
        `selected[${i}]: surface '${rec.surface}' 与 selected[${firstSeen.get(key)}] 全局重复`,
      );
    } else {
      firstSeen.set(key, i);
    }
    const foreignRoots = existingById.get(key);
    if (foreignRoots && !foreignRoots.includes(rec.rootId)) {
      errors.push(
        `selected[${i}]: '${rec.surface}' 与别的根的已有词条 id 冲突（${foreignRoots.join('/')}）`,
      );
    }
  });

  // ── 每根配额 + 目标根数 ────────────────────────────────────
  const countByRoot = new Map<string, number>();
  for (const rec of input.selected) {
    if (!isNonEmptyString(rec?.rootId)) continue;
    countByRoot.set(rec.rootId, (countByRoot.get(rec.rootId) ?? 0) + 1);
  }
  for (const [rootId, n] of countByRoot) {
    if (n !== WORDS_PER_ROOT) {
      errors.push(`root.${rootId}: 选词 ${n} 个，要求恰好 ${WORDS_PER_ROOT}`);
    }
  }
  if (countByRoot.size !== input.expectedRootCount) {
    errors.push(`目标根数 ${countByRoot.size} ≠ 预期 ${input.expectedRootCount}`);
  }

  // ── 池归属 + fallback 规则 ─────────────────────────────────
  input.selected.forEach((rec, i) => {
    if (!isNonEmptyString(rec?.rootId) || !isNonEmptyString(rec.surface)) return;
    const label = `selected[${i}] (${rec.rootId}/${rec.surface})`;
    const pool = poolByRoot.get(rec.rootId);
    if (!pool) {
      errors.push(`${label}: 无机械池记录（先跑 harvest-word-candidates）`);
      return;
    }
    const inPool = pool.pool.some((s) => surfaceKey(s) === surfaceKey(rec.surface));

    if (rec.origin === 'harvest' && !inPool) {
      errors.push(`${label}: origin=harvest 但不在该根机械池内`);
    }
    if (rec.origin === 'claude-fallback' && !fallbackByRoot.has(rec.rootId)) {
      errors.push(`${label}: origin=claude-fallback 但根未登记进 FALLBACK_ROOTS`);
    }
    if (pool.pool.length < WORDS_PER_ROOT && !fallbackByRoot.has(rec.rootId)) {
      errors.push(
        `root.${rec.rootId}: 机械池枯竭（${pool.pool.length}/${WORDS_PER_ROOT}）未登记进 FALLBACK_ROOTS 并附理由`,
      );
    }
  });

  return { errors, warnings };
}

const WORD_CANDIDATES_PATH = 'data/cache/word-candidates.json';

function expectRootCount(argv: string[]): number {
  const flag = argv.find((a) => a.startsWith('--expect-roots='));
  if (!flag) {
    // 缺省 = 台账内去重根数（M4 起台账由波次累积，精确总数是目标断言，按波传入）
    return new Set(SELECTED_CANDIDATES.map((c) => c.rootId)).size;
  }
  const n = Number(flag.slice('--expect-roots='.length));
  if (!Number.isInteger(n) || n <= 0) throw new Error(`--expect-roots 非法：${flag}`);
  return n;
}

export async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const raw = JSON.parse(await readFile(WORD_CANDIDATES_PATH, 'utf8')) as {
    roots?: RootWordPool[];
  };
  if (!Array.isArray(raw.roots)) throw new Error(`${WORD_CANDIDATES_PATH} 缺 roots`);

  // 预存在根 = ALL_WORDS 中「词面不在本台账切片」的词所挂的根（台账自建豁免）
  const ledgerSurfacesByRoot = new Map<string, Set<string>>();
  for (const c of SELECTED_CANDIDATES) {
    let s = ledgerSurfacesByRoot.get(c.rootId);
    if (!s) {
      s = new Set();
      ledgerSurfacesByRoot.set(c.rootId, s);
    }
    s.add(c.surface.toLowerCase());
  }
  const preExistingRoots = new Set<string>();
  for (const w of ALL_WORDS) {
    const key = w.surface.toLowerCase();
    for (const rid of w.rootIds) {
      const ledger = ledgerSurfacesByRoot.get(rid);
      if (!ledger || !ledger.has(key)) preExistingRoots.add(rid);
    }
  }
  const distinctRoots = new Set(SELECTED_CANDIDATES.map((r) => r.rootId)).size;

  const report = validateCandidates({
    selected: SELECTED_CANDIDATES,
    fallbackRoots: FALLBACK_ROOTS,
    pools: raw.roots,
    rootIds: ROOTS_SAMPLE.map((r) => r.id),
    existingWords: ALL_WORDS.map((w) => ({ id: w.id, rootIds: w.rootIds })),
    preExistingRoots,
    expectedRootCount: expectRootCount(argv),
  });

  console.log(
    `选词 ${SELECTED_CANDIDATES.length} 条 | 根 ${distinctRoots} | fallback 登记 ${FALLBACK_ROOTS.length}`,
  );
  console.log(
    `  harvest ${SELECTED_CANDIDATES.filter((c) => c.origin === 'harvest').length} | claude-fallback ${SELECTED_CANDIDATES.filter((c) => c.origin === 'claude-fallback').length}`,
  );

  if (report.warnings.length) {
    console.log(`\nWARNINGS (${report.warnings.length})：`);
    for (const w of report.warnings) console.log(`  - ${w}`);
  }
  if (report.errors.length) {
    console.error(`\nERRORS (${report.errors.length}) —— 阻断入库：`);
    for (const e of report.errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log('\nOK：选词台账通过全部闸门（pos/cefr 仍为 ai-draft 估计，M2 证据层核验）');
}

// 测试 import 本模块时不得触发 CLI（vitest 注入 VITEST）
if (!process.env.VITEST) {
  void main().catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
}
