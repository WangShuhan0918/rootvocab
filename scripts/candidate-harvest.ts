/**
 * 候选词采集纯核心（D15 M1）：词根清单 + Wikipedia 候选 JSON → 每根词池 + fallback 清单。
 *
 * 红线：
 *  - 纯函数：无 node API、无副作用、无顶层 await、无 `new Date()`；
 *  - 确定性：同输入 → 深度相等输出（词池按候选行/示例首次出现序去重）；
 *  - 机械 harvest：只做「拼写匹配 + 示例抽取」，不筛选词义、不补词（补词属 Claude fallback，
 *    登记在 data/candidates/selected.ts，须附理由）；示例须**表面包含根拼写**才入池
 *    （机械可证的包含关系：不含 → 视觉上无法归属该根，宁缺勿滥；D15 M1 口径，
 *    可执行零池 = 12，与 brief 预估一致）；
 *  - 匹配键 = RootDefinition.spelling（≠ id：同形异义拆分如 noc-know / noc-harm 共用 spelling
 *    'noc'，机械层无法区分语义，M2 起草时按 coreImage 在同池内分流）。
 */
import type { RootDefinition } from '../src/types/schema';

/** Wikipedia 候选行（data/cache/root-candidates.json 的最小消费面） */
export interface RootCandidateRow {
  rowRef: string;
  variants: string[];
  /** 规范化主拼写（= variants[0]，抽取器保证） */
  primary: string;
  /** 词族示例词 surface 列表（机械证据，非生成） */
  examples: string[];
}

/** 一个词根的机械词池 */
export interface RootWordPool {
  rootId: string;
  spelling: string;
  order: number;
  /** 去重后的候选示例 surface（首次出现序） */
  pool: string[];
  /** 命中的候选行 rowRef（候选行首次出现序，去重） */
  matchedRowRefs: string[];
}

export interface HarvestResult {
  pools: RootWordPool[];
  /** 零池根（机械层无任何示例，选词必须走 Claude fallback 并登记理由） */
  fallbackRoots: string[];
  /** 浅池根（1–4 词，不足 5 词配额，缺口须以 claude-fallback 补足并登记理由） */
  shallowRoots: string[];
}

/** surface 归一化键（大小写不敏感比较；保留池内原始写法） */
export function surfaceKey(surface: string): string {
  return surface.trim().toLowerCase();
}

/**
 * 按拼写建立候选行索引：primary 与全部 variants 均可命中。
 * 索引值按候选行输入序追加，保证 matchedRowRefs/pool 顺序确定。
 */
function indexRowsBySpelling(candidates: RootCandidateRow[]): Map<string, RootCandidateRow[]> {
  const bySpelling = new Map<string, RootCandidateRow[]>();
  for (const row of candidates) {
    const keys = new Set<string>();
    for (const k of [row.primary, ...(row.variants ?? [])]) {
      const key = k?.trim().toLowerCase();
      if (key) keys.add(key);
    }
    for (const key of keys) {
      const bucket = bySpelling.get(key);
      if (bucket) bucket.push(row);
      else bySpelling.set(key, [row]);
    }
  }
  return bySpelling;
}

/**
 * 采集全部词根的机械词池。
 *
 * @param roots      冻结词根清单（输入序 = 输出序，不做重排）
 * @param candidates Wikipedia 候选行（1690 行）
 */
export function buildWordPools(
  roots: RootDefinition[],
  candidates: RootCandidateRow[],
): HarvestResult {
  const bySpelling = indexRowsBySpelling(candidates);

  const pools: RootWordPool[] = roots.map((root) => {
    const spellingKey = root.spelling.trim().toLowerCase();
    const rows = bySpelling.get(spellingKey) ?? [];
    const seenSurfaces = new Set<string>();
    const seenRowRefs = new Set<string>();
    const pool: string[] = [];
    const matchedRowRefs: string[] = [];

    for (const row of rows) {
      if (!seenRowRefs.has(row.rowRef)) {
        seenRowRefs.add(row.rowRef);
        matchedRowRefs.push(row.rowRef);
      }
      for (const ex of row.examples ?? []) {
        if (typeof ex !== 'string') continue;
        const surface = ex.trim();
        if (!surface) continue;
        // 机械包含闸门：示例词表面必须含根拼写，否则不入池
        if (!surfaceKey(surface).includes(spellingKey)) continue;
        const key = surfaceKey(surface);
        if (seenSurfaces.has(key)) continue;
        seenSurfaces.add(key);
        pool.push(surface);
      }
    }

    return {
      rootId: root.id,
      spelling: root.spelling,
      order: root.order,
      pool,
      matchedRowRefs,
    };
  });

  return {
    pools,
    fallbackRoots: pools.filter((p) => p.pool.length === 0).map((p) => p.rootId),
    shallowRoots: pools
      .filter((p) => p.pool.length > 0 && p.pool.length < 5)
      .map((p) => p.rootId),
  };
}
