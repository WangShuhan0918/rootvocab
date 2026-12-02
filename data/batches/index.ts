/**
 * 批次聚合索引（自动生成：gen-batch-index@0.1）——禁止手改。
 * 轮次 round6-D15 · 生成时间 2026-12-01T00:00:00Z
 * 来源清单见 manifest.json；四个 ALL_* 是运行时闸门与 CLI 闸门的唯一数据入口。
 */
import type { Question, WordCard } from '../../src/types/schema';
import type { ClozeNote } from '../cloze.notes.gen-nat-cog';
import type { RootMemoryEntry } from '../roots.memory.gen-nat-cog';

import { WORDS as WORDS_legacy_1 } from '../words.gen-nat-cog';
import { QUESTIONS as QUESTIONS_legacy_1 } from '../questions.gen-nat-cog';
import { CLOZE_NOTES as CLOZE_NOTES_legacy_1 } from '../cloze.notes.gen-nat-cog';
import { ROOT_MEMORIES as ROOT_MEMORIES_legacy_1 } from '../roots.memory.gen-nat-cog';
import { WORDS_BATCH2 as WORDS_BATCH2_legacy_2_spect } from '../words.batch2-spect';
import { QUESTIONS_BATCH2 as QUESTIONS_BATCH2_legacy_2_spect } from '../questions.batch2-spect';
import { WORDS as WORDS_group_02 } from './group-02';
import { QUESTIONS as QUESTIONS_group_02 } from './group-02';
import { CLOZE_NOTES as CLOZE_NOTES_group_02 } from './group-02';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_02 } from './group-02';
import { WORDS as WORDS_group_01 } from './group-01';
import { QUESTIONS as QUESTIONS_group_01 } from './group-01';
import { CLOZE_NOTES as CLOZE_NOTES_group_01 } from './group-01';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_01 } from './group-01';

const EMPTY_WORDS: WordCard[] = [];
const EMPTY_QUESTIONS: Question[] = [];
const EMPTY_CLOZE_NOTES: ClozeNote[] = [];
const EMPTY_ROOT_MEMORIES: RootMemoryEntry[] = [];

export const ALL_WORDS: WordCard[] =
  [...WORDS_legacy_1, ...WORDS_BATCH2_legacy_2_spect, ...WORDS_group_02, ...WORDS_group_01];
export const ALL_QUESTIONS: Question[] =
  [...QUESTIONS_legacy_1, ...QUESTIONS_BATCH2_legacy_2_spect, ...QUESTIONS_group_02, ...QUESTIONS_group_01];
export const ALL_CLOZE_NOTES: ClozeNote[] =
  [...CLOZE_NOTES_legacy_1, ...CLOZE_NOTES_group_02, ...CLOZE_NOTES_group_01];
export const ALL_ROOT_MEMORIES: RootMemoryEntry[] =
  [...ROOT_MEMORIES_legacy_1, ...ROOT_MEMORIES_group_02, ...ROOT_MEMORIES_group_01];
