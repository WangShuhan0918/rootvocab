/**
 * 批次清单（D15 M0）：已落盘批次来源台账 + 聚合索引渲染（纯函数，无 fs 无副作用）。
 *
 * 红线：运行时闸门与 CLI 闸门都只 import data/batches/index.ts 的四个 ALL_*，
 * 二者同构由构造保证；本模块不 import 任何数据模块（避免环）。
 */
import type { ValidationError } from '../src/types/schema';

/** 模块内导出引用（module 为仓库根相对路径，不带扩展名） */
export interface ManifestRef {
  module: string;
  export: string;
}

/** 单个批次来源（legacy 为 M0 前已落盘模块；group 为生成的 data/batches/group-NN.ts） */
export interface ManifestSource {
  id: string;
  kind: 'legacy' | 'group';
  words: ManifestRef;
  questions: ManifestRef;
  clozeNotes?: ManifestRef;
  rootMemories?: ManifestRef;
  /** 该来源人工过目的抽样 word/question id（--review-sample 记录） */
  reviewSample?: string[];
  /** 输入指纹（早期组冻结与陈旧检查；M4 起写入） */
  inputsHash?: string;
  note?: string;
}

export interface BatchManifest {
  schemaVersion: 1;
  sources: ManifestSource[];
}

export interface IndexRenderConfig {
  roundId: string;
  generatedAt: string;
  generatedBy: string;
}

const INDEX_DIR = 'data/batches';

/** 仓库根相对路径的 posix 化（渲染字符串用，纯函数） */
function posix(p: string): string {
  return p.split('\\').join('/');
}

/**
 * 计算 fromDir 指向 toModule 的相对模块说明符（不含扩展名）。
 * 例：relativeModule('data/batches', 'data/words.gen-nat-cog') → '../words.gen-nat-cog'
 */
export function relativeModule(fromDir: string, toModule: string): string {
  const from = posix(fromDir).split('/').filter(Boolean);
  const to = posix(toModule).split('/').filter(Boolean);
  let i = 0;
  while (i < from.length && i < to.length && from[i] === to[i]) i += 1;
  const ups = from.length - i;
  const tail = to.slice(i);
  const rel = [...Array(ups).fill('..'), ...tail].join('/');
  return rel.startsWith('.') ? rel : `./${rel}`;
}

/** 清单结构校验（纯，不触碰文件系统） */
export function validateManifest(manifest: unknown): ValidationError[] {
  const errors: ValidationError[] = [];
  const fail = (path: string, message: string): void => {
    errors.push({ path, message });
  };

  if (typeof manifest !== 'object' || manifest === null) {
    fail('manifest', '清单必须是对象');
    return errors;
  }
  const m = manifest as Record<string, unknown>;
  if (m.schemaVersion !== 1) fail('manifest.schemaVersion', 'schemaVersion 必须为 1');
  if (!Array.isArray(m.sources) || m.sources.length === 0) {
    fail('manifest.sources', 'sources 必须是非空数组');
    return errors;
  }

  const ids = new Set<string>();
  const checkRef = (path: string, ref: unknown): void => {
    if (typeof ref !== 'object' || ref === null) {
      fail(path, '必须是 { module, export }');
      return;
    }
    const r = ref as Record<string, unknown>;
    if (typeof r.module !== 'string' || r.module.trim() === '') {
      fail(`${path}.module`, 'module 必须是非空字符串');
    }
    if (typeof r.export !== 'string' || r.export.trim() === '') {
      fail(`${path}.export`, 'export 必须是非空字符串');
    }
  };

  m.sources.forEach((src, idx) => {
    const base = `manifest.sources[${idx}]`;
    if (typeof src !== 'object' || src === null) {
      fail(base, '来源必须是对象');
      return;
    }
    const s = src as Record<string, unknown>;
    if (typeof s.id !== 'string' || s.id.trim() === '') {
      fail(`${base}.id`, 'id 必须是非空字符串');
    } else if (ids.has(s.id)) {
      fail(`${base}.id`, `来源 id 重复：${s.id}`);
    } else {
      ids.add(s.id);
    }
    if (s.kind !== 'legacy' && s.kind !== 'group') {
      fail(`${base}.kind`, "kind 必须为 'legacy' 或 'group'");
    }
    checkRef(`${base}.words`, s.words);
    checkRef(`${base}.questions`, s.questions);
    if ('clozeNotes' in s) checkRef(`${base}.clozeNotes`, s.clozeNotes);
    if ('rootMemories' in s) checkRef(`${base}.rootMemories`, s.rootMemories);
  });

  return errors;
}

function safeIdent(raw: string): string {
  const s = raw.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'x';
  return /^[0-9]/.test(s) ? `_${s}` : s;
}

/** 渲染 data/batches/index.ts（确定性：同清单同配置必得同串） */
export function renderBatchIndex(manifest: BatchManifest, cfg: IndexRenderConfig): string {
  const lines: string[] = [];
  lines.push('/**');
  lines.push(` * 批次聚合索引（自动生成：${cfg.generatedBy}）——禁止手改。`);
  lines.push(` * 轮次 ${cfg.roundId} · 生成时间 ${cfg.generatedAt}`);
  lines.push(' * 来源清单见 manifest.json；四个 ALL_* 是运行时闸门与 CLI 闸门的唯一数据入口。');
  lines.push(' */');
  lines.push("import type { Question, WordCard } from '../../src/types/schema';");
  lines.push("import type { ClozeNote } from '../cloze.notes.gen-nat-cog';");
  lines.push("import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';");
  lines.push('');

  const moduleFor = (m: string): string => relativeModule(INDEX_DIR, m);

  const grouped = {
    words: [] as string[],
    questions: [] as string[],
    clozeNotes: [] as string[],
    rootMemories: [] as string[],
  };
  const valueImports: string[] = [];
  for (const src of manifest.sources) {
    const alias = safeIdent(src.id);
    const add = (kind: keyof typeof grouped, ref: ManifestRef): void => {
      const local = `${ref.export}_${alias}`;
      valueImports.push(
        `import { ${ref.export} as ${local} } from '${moduleFor(ref.module)}';`,
      );
      grouped[kind].push(local);
    };
    add('words', src.words);
    add('questions', src.questions);
    if (src.clozeNotes) add('clozeNotes', src.clozeNotes);
    if (src.rootMemories) add('rootMemories', src.rootMemories);
  }
  lines.push(...valueImports);
  lines.push('');
  lines.push("const EMPTY_WORDS: WordCard[] = [];");
  lines.push("const EMPTY_QUESTIONS: Question[] = [];");
  lines.push("const EMPTY_CLOZE_NOTES: ClozeNote[] = [];");
  lines.push("const EMPTY_ROOT_MEMORIES: RootMemoryEntry[] = [];");
  lines.push('');
  lines.push('export const ALL_WORDS: WordCard[] =');
  lines.push(`  ${grouped.words.length > 0 ? `[...${grouped.words.join(', ...')}]` : 'EMPTY_WORDS'};`);
  lines.push('export const ALL_QUESTIONS: Question[] =');
  lines.push(`  ${grouped.questions.length > 0 ? `[...${grouped.questions.join(', ...')}]` : 'EMPTY_QUESTIONS'};`);
  lines.push('export const ALL_CLOZE_NOTES: ClozeNote[] =');
  lines.push(
    grouped.clozeNotes.length > 0
      ? `  [...${grouped.clozeNotes.join(', ...')}];`
      : 'EMPTY_CLOZE_NOTES;',
  );
  lines.push('export const ALL_ROOT_MEMORIES: RootMemoryEntry[] =');
  lines.push(
    grouped.rootMemories.length > 0
      ? `  [...${grouped.rootMemories.join(', ...')}];`
      : 'EMPTY_ROOT_MEMORIES;',
  );
  lines.push('');
  return lines.join('\n');
}
