/// <reference types="vite/client" />
import { describe, expect, it } from 'vitest';
import { CLOZE_NOTES } from '../data/cloze.notes.gen-nat-cog';
import { QUESTIONS } from '../data/questions.gen-nat-cog';
import { QUESTIONS_BATCH2 } from '../data/questions.batch2-spect';
import { ROOT_MEMORIES } from '../data/roots.memory.gen-nat-cog';
import { WORDS } from '../data/words.gen-nat-cog';
import { WORDS_BATCH2 } from '../data/words.batch2-spect';
import {
  ALL_CLOZE_NOTES,
  ALL_QUESTIONS,
  ALL_ROOT_MEMORIES,
  ALL_WORDS,
} from '../data/batches/index';
import MANIFEST_JSON from '../data/batches/manifest.json';
import committedIndex from '../data/batches/index.ts?raw';
import {
  coverageGapsIndexed,
  coverageGapsNaive,
  validateBundleData,
} from '../src/lib/data';
import type { ClozeQuestion, Question } from '../src/types/schema';
import {
  renderBatchIndex,
  validateManifest,
  type BatchManifest,
  type ManifestSource,
} from '../scripts/batch-manifest';
import { runPhase0Validation } from '../scripts/phase0-report';
import { BATCH_INDEX_GENERATOR, GENERATED_AT, ROUND_ID } from '../scripts/pipeline-config';

const MANIFEST = MANIFEST_JSON as BatchManifest;
const CFG = {
  roundId: ROUND_ID,
  generatedAt: GENERATED_AT,
  generatedBy: BATCH_INDEX_GENERATOR,
};

/** data/ 与 data/batches/ 全部源码文本（raw glob，无 node API，测试环境无关） */
const SOURCE_TEXT = {
  ...import.meta.glob('../data/*.ts', { query: '?raw', import: 'default', eager: true }),
  ...import.meta.glob('../data/batches/*.ts', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
} as Record<string, string>;

/** 祖传来源静态注册表；group-* 用 glob 按需注册（M2 起自动纳入） */
const LEGACY_MODULES: Record<string, Record<string, unknown>> = {
  'legacy-1': { WORDS, QUESTIONS, CLOZE_NOTES, ROOT_MEMORIES },
  'legacy-2-spect': { WORDS_BATCH2, QUESTIONS_BATCH2 },
};
const GROUP_MODULES = import.meta.glob<Record<string, unknown>>('../data/batches/group-*.ts', {
  eager: true,
});

function sourceModule(src: ManifestSource, exportName: string): unknown {
  const legacy = LEGACY_MODULES[src.id];
  if (legacy) return legacy[exportName];
  const key = Object.keys(GROUP_MODULES).find((k) => k.endsWith(`/${src.id}.ts`));
  if (key) return GROUP_MODULES[key][exportName];
  throw new Error(`清单来源未注册：${src.id}`);
}

function clozesOf(questions: Question[]): ClozeQuestion[] {
  return questions.filter((q): q is ClozeQuestion => q.type === 'cloze');
}

function sourceKey(modulePath: string): string {
  return `../${modulePath}.ts`;
}

describe('批次清单与聚合索引（M0）', () => {
  it('manifest 结构合法（validateManifest 零 error）', () => {
    expect(validateManifest(MANIFEST)).toEqual([]);
  });

  it('已提交 index.ts 与 renderBatchIndex 字节一致（确定性）', () => {
    expect(committedIndex).toBe(renderBatchIndex(MANIFEST, CFG));
  });

  it('四个 ALL_* 等于清单顺序拼接（含后续 group 来源）', () => {
    const words = MANIFEST.sources.flatMap((s) => sourceModule(s, s.words.export) as unknown[]);
    const questions = MANIFEST.sources.flatMap(
      (s) => sourceModule(s, s.questions.export) as unknown[],
    );
    const notes = MANIFEST.sources.flatMap(
      (s) => (s.clozeNotes ? (sourceModule(s, s.clozeNotes.export) as unknown[]) : []),
    );
    const memories = MANIFEST.sources.flatMap(
      (s) => (s.rootMemories ? (sourceModule(s, s.rootMemories.export) as unknown[]) : []),
    );
    expect(ALL_WORDS).toEqual(words);
    expect(ALL_QUESTIONS).toEqual(questions);
    expect(ALL_CLOZE_NOTES).toEqual(notes);
    expect(ALL_ROOT_MEMORIES).toEqual(memories);
  });

  it('清单每个 module/export 在磁盘上存在且导出对应名字', () => {
    const refs = MANIFEST.sources.flatMap((s) => [
      [s.words.module, s.words.export],
      [s.questions.module, s.questions.export],
      ...(s.clozeNotes ? [[s.clozeNotes.module, s.clozeNotes.export] as const] : []),
      ...(s.rootMemories ? [[s.rootMemories.module, s.rootMemories.export] as const] : []),
    ] as const);
    for (const [modulePath, name] of refs) {
      const text = SOURCE_TEXT[sourceKey(modulePath)];
      expect(text, `${modulePath}.ts 缺失`).toBeTypeOf('string');
      expect(
        new RegExp(`export\\s+(?:const|let|var)\\s+${name}\\b`).test(text!),
        `${modulePath} 未导出 ${name}`,
      ).toBe(true);
    }
  });
});

describe('闸门同构与覆盖等价（M0）', () => {
  it('runPhase0Validation 与 validateBundleData 同构（深等）', () => {
    expect(runPhase0Validation()).toEqual(validateBundleData());
  });

  it('coverageGapsIndexed 与 naive 等价：真实数据 + 人为缺口', () => {
    const real = ALL_QUESTIONS;
    expect(coverageGapsIndexed(ALL_WORDS, real, clozesOf(real))).toEqual(
      coverageGapsNaive(ALL_WORDS, real, clozesOf(real)),
    );

    // 抽掉三个词的 mcq/spell/cloze，验证缺口判定逐条一致
    const damaged = real.filter(
      (q) =>
        !(q.type === 'meaning-mcq' && q.wordIds[0] === 'congenital') &&
        !(q.type === 'spell' && q.wordIds[0] === 'innate') &&
        q.id !== 'cloze-1',
    );
    const clozes = clozesOf(damaged);
    expect(coverageGapsIndexed(ALL_WORDS, damaged, clozes)).toEqual(
      coverageGapsNaive(ALL_WORDS, damaged, clozes),
    );
  });
});
