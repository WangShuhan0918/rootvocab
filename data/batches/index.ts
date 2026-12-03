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
import { WORDS as WORDS_group_03 } from './group-03';
import { QUESTIONS as QUESTIONS_group_03 } from './group-03';
import { CLOZE_NOTES as CLOZE_NOTES_group_03 } from './group-03';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_03 } from './group-03';
import { WORDS as WORDS_group_04 } from './group-04';
import { QUESTIONS as QUESTIONS_group_04 } from './group-04';
import { CLOZE_NOTES as CLOZE_NOTES_group_04 } from './group-04';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_04 } from './group-04';
import { WORDS as WORDS_group_05 } from './group-05';
import { QUESTIONS as QUESTIONS_group_05 } from './group-05';
import { CLOZE_NOTES as CLOZE_NOTES_group_05 } from './group-05';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_05 } from './group-05';
import { WORDS as WORDS_group_06 } from './group-06';
import { QUESTIONS as QUESTIONS_group_06 } from './group-06';
import { CLOZE_NOTES as CLOZE_NOTES_group_06 } from './group-06';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_06 } from './group-06';
import { WORDS as WORDS_group_07 } from './group-07';
import { QUESTIONS as QUESTIONS_group_07 } from './group-07';
import { CLOZE_NOTES as CLOZE_NOTES_group_07 } from './group-07';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_07 } from './group-07';
import { WORDS as WORDS_group_08 } from './group-08';
import { QUESTIONS as QUESTIONS_group_08 } from './group-08';
import { CLOZE_NOTES as CLOZE_NOTES_group_08 } from './group-08';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_08 } from './group-08';
import { WORDS as WORDS_group_09 } from './group-09';
import { QUESTIONS as QUESTIONS_group_09 } from './group-09';
import { CLOZE_NOTES as CLOZE_NOTES_group_09 } from './group-09';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_09 } from './group-09';
import { WORDS as WORDS_group_10 } from './group-10';
import { QUESTIONS as QUESTIONS_group_10 } from './group-10';
import { CLOZE_NOTES as CLOZE_NOTES_group_10 } from './group-10';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_10 } from './group-10';
import { WORDS as WORDS_group_11 } from './group-11';
import { QUESTIONS as QUESTIONS_group_11 } from './group-11';
import { CLOZE_NOTES as CLOZE_NOTES_group_11 } from './group-11';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_11 } from './group-11';
import { WORDS as WORDS_group_12 } from './group-12';
import { QUESTIONS as QUESTIONS_group_12 } from './group-12';
import { CLOZE_NOTES as CLOZE_NOTES_group_12 } from './group-12';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_12 } from './group-12';
import { WORDS as WORDS_group_13 } from './group-13';
import { QUESTIONS as QUESTIONS_group_13 } from './group-13';
import { CLOZE_NOTES as CLOZE_NOTES_group_13 } from './group-13';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_13 } from './group-13';
import { WORDS as WORDS_group_14 } from './group-14';
import { QUESTIONS as QUESTIONS_group_14 } from './group-14';
import { CLOZE_NOTES as CLOZE_NOTES_group_14 } from './group-14';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_14 } from './group-14';
import { WORDS as WORDS_group_15 } from './group-15';
import { QUESTIONS as QUESTIONS_group_15 } from './group-15';
import { CLOZE_NOTES as CLOZE_NOTES_group_15 } from './group-15';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_15 } from './group-15';
import { WORDS as WORDS_group_16 } from './group-16';
import { QUESTIONS as QUESTIONS_group_16 } from './group-16';
import { CLOZE_NOTES as CLOZE_NOTES_group_16 } from './group-16';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_16 } from './group-16';
import { WORDS as WORDS_group_17 } from './group-17';
import { QUESTIONS as QUESTIONS_group_17 } from './group-17';
import { CLOZE_NOTES as CLOZE_NOTES_group_17 } from './group-17';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_17 } from './group-17';
import { WORDS as WORDS_group_18 } from './group-18';
import { QUESTIONS as QUESTIONS_group_18 } from './group-18';
import { CLOZE_NOTES as CLOZE_NOTES_group_18 } from './group-18';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_18 } from './group-18';
import { WORDS as WORDS_group_19 } from './group-19';
import { QUESTIONS as QUESTIONS_group_19 } from './group-19';
import { CLOZE_NOTES as CLOZE_NOTES_group_19 } from './group-19';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_19 } from './group-19';
import { WORDS as WORDS_group_20 } from './group-20';
import { QUESTIONS as QUESTIONS_group_20 } from './group-20';
import { CLOZE_NOTES as CLOZE_NOTES_group_20 } from './group-20';
import { ROOT_MEMORIES as ROOT_MEMORIES_group_20 } from './group-20';

const EMPTY_WORDS: WordCard[] = [];
const EMPTY_QUESTIONS: Question[] = [];
const EMPTY_CLOZE_NOTES: ClozeNote[] = [];
const EMPTY_ROOT_MEMORIES: RootMemoryEntry[] = [];

export const ALL_WORDS: WordCard[] =
  [...WORDS_legacy_1, ...WORDS_BATCH2_legacy_2_spect, ...WORDS_group_02, ...WORDS_group_01, ...WORDS_group_03, ...WORDS_group_04, ...WORDS_group_05, ...WORDS_group_06, ...WORDS_group_07, ...WORDS_group_08, ...WORDS_group_09, ...WORDS_group_10, ...WORDS_group_11, ...WORDS_group_12, ...WORDS_group_13, ...WORDS_group_14, ...WORDS_group_15, ...WORDS_group_16, ...WORDS_group_17, ...WORDS_group_18, ...WORDS_group_19, ...WORDS_group_20];
export const ALL_QUESTIONS: Question[] =
  [...QUESTIONS_legacy_1, ...QUESTIONS_BATCH2_legacy_2_spect, ...QUESTIONS_group_02, ...QUESTIONS_group_01, ...QUESTIONS_group_03, ...QUESTIONS_group_04, ...QUESTIONS_group_05, ...QUESTIONS_group_06, ...QUESTIONS_group_07, ...QUESTIONS_group_08, ...QUESTIONS_group_09, ...QUESTIONS_group_10, ...QUESTIONS_group_11, ...QUESTIONS_group_12, ...QUESTIONS_group_13, ...QUESTIONS_group_14, ...QUESTIONS_group_15, ...QUESTIONS_group_16, ...QUESTIONS_group_17, ...QUESTIONS_group_18, ...QUESTIONS_group_19, ...QUESTIONS_group_20];
export const ALL_CLOZE_NOTES: ClozeNote[] =
  [...CLOZE_NOTES_legacy_1, ...CLOZE_NOTES_group_02, ...CLOZE_NOTES_group_01, ...CLOZE_NOTES_group_03, ...CLOZE_NOTES_group_04, ...CLOZE_NOTES_group_05, ...CLOZE_NOTES_group_06, ...CLOZE_NOTES_group_07, ...CLOZE_NOTES_group_08, ...CLOZE_NOTES_group_09, ...CLOZE_NOTES_group_10, ...CLOZE_NOTES_group_11, ...CLOZE_NOTES_group_12, ...CLOZE_NOTES_group_13, ...CLOZE_NOTES_group_14, ...CLOZE_NOTES_group_15, ...CLOZE_NOTES_group_16, ...CLOZE_NOTES_group_17, ...CLOZE_NOTES_group_18, ...CLOZE_NOTES_group_19, ...CLOZE_NOTES_group_20];
export const ALL_ROOT_MEMORIES: RootMemoryEntry[] =
  [...ROOT_MEMORIES_legacy_1, ...ROOT_MEMORIES_group_02, ...ROOT_MEMORIES_group_01, ...ROOT_MEMORIES_group_03, ...ROOT_MEMORIES_group_04, ...ROOT_MEMORIES_group_05, ...ROOT_MEMORIES_group_06, ...ROOT_MEMORIES_group_07, ...ROOT_MEMORIES_group_08, ...ROOT_MEMORIES_group_09, ...ROOT_MEMORIES_group_10, ...ROOT_MEMORIES_group_11, ...ROOT_MEMORIES_group_12, ...ROOT_MEMORIES_group_13, ...ROOT_MEMORIES_group_14, ...ROOT_MEMORIES_group_15, ...ROOT_MEMORIES_group_16, ...ROOT_MEMORIES_group_17, ...ROOT_MEMORIES_group_18, ...ROOT_MEMORIES_group_19, ...ROOT_MEMORIES_group_20];
