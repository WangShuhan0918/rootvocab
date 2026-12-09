'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { GradeResult } from '@/lib/grading';
import {
  createSession,
  getCurrentQuestion,
  isScaffoldPass,
  occurrenceNo,
  submitAnswer,
  type SessionState,
  type StartLevel,
} from '@/lib/session';
import { recordResponse } from '@/lib/events';
import {
  finishActiveSessions,
  getActiveSession,
  initStorage,
  saveSession,
} from '@/lib/storage';

export interface SubmitMeta {
  responseTimeMs: number;
  hintUsed: boolean;
}

export interface UseSession {
  state: SessionState | null;
  loading: boolean;
  error: Error | null;
  /** 刚提交的结果（答题屏用于即时反馈条） */
  lastResult: GradeResult | null;
  /** 刚提交的题目 id（反馈条重建答案解析用） */
  lastQuestionId: string | null;
  /** 刚提交前该题在本层队列中是第几次出现（拼写两遍轨迹标注用） */
  lastPassNo: number | null;
  /** 刚提交前是否为拼写 scaffold pass（第一遍看着拆词拼） */
  lastScaffolded: boolean | null;
  resumed: boolean;
  submit: (input: string | number, meta: SubmitMeta) => Promise<GradeResult | null>;
  dismissResult: () => void;
  restart: () => Promise<void>;
}

/**
 * 会话 hook（D11）：startLevel 只在「新建会话」时消费一次，不进 SessionState。
 * - render 期把 options.startLevel 定格进 ref；effect deps 仍 [rootId]，
 *   所以参数变化不会重跑 effect、不清 lastResult、不误建会话。
 * - 在途恢复优先（D6）：恢复分支完全忽略 startLevel。
 */
export function useSession(
  rootId: string,
  options?: { startLevel?: StartLevel; wordIds?: string[] },
): UseSession {
  const [state, setState] = useState<SessionState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [lastResult, setLastResult] = useState<GradeResult | null>(null);
  const [lastQuestionId, setLastQuestionId] = useState<string | null>(null);
  const [lastPassNo, setLastPassNo] = useState<number | null>(null);
  const [lastScaffolded, setLastScaffolded] = useState<boolean | null>(null);
  const [resumed, setResumed] = useState(false);

  const stateRef = useRef<SessionState | null>(null);
  stateRef.current = state;

  // render 期定格（见上）：effect 与 restart 通过 ref 取值，不闭包捕获 options
  const startLevelRef = useRef<StartLevel | undefined>(options?.startLevel);
  startLevelRef.current = options?.startLevel;
  const wordIdsRef = useRef<string[] | undefined>(options?.wordIds);
  wordIdsRef.current = options?.wordIds;
  const wordsKey = (options?.wordIds ?? []).join(',');

  useEffect(() => {
    // 效果开始时快照：后续异步流程只认本次 rootId 变化对应的起点
    const requestedLevel = startLevelRef.current;
    let cancelled = false;
    setLoading(true);
    setLastResult(null);
    setLastQuestionId(null);
    setLastPassNo(null);
    setLastScaffolded(null);
    setResumed(false);

    (async () => {
      try {
        await initStorage();
        if (wordIdsRef.current && wordIdsRef.current.length > 0) {
          // 指定词的专项复练：不开恢复，关掉该根在途会话后直接开新轮
          await finishActiveSessions(rootId);
          const fresh = createSession(rootId, {
            startLevel: requestedLevel,
            wordIds: wordIdsRef.current,
          });
          await saveSession(fresh);
          if (!cancelled) setState(fresh);
        } else {
          const existing = await getActiveSession(rootId);
          if (cancelled) return;
          if (existing) {
            setState(existing);
            setResumed(true);
          } else {
            // 开新轮：旧 active 标 finished（同根组）
            // startLevel 只在这条新建分支消费；恢复分支（上方 existing）忽略它（D6）
            await finishActiveSessions(rootId);
            const fresh = createSession(rootId, { startLevel: requestedLevel });
            await saveSession(fresh);
            if (!cancelled) setState(fresh);
          }
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e : new Error(String(e)));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [rootId, wordsKey]);

  const submit = useCallback(
    async (input: string | number, meta: SubmitMeta): Promise<GradeResult | null> => {
      const current = stateRef.current;
      if (!current) return null;
      const question = getCurrentQuestion(current);
      if (!question) return null;

      // 提交前捕获：submitAnswer 可能已推进 phase/队列
      const prePhase = current.phase;
      const preLevel = current.assessment.level;
      const preDrillWordId = current.currentDrillWordId;
      const preAttempt = preDrillWordId
        ? current.drills[preDrillWordId]?.attemptCount
        : undefined;
      const prePassNo = occurrenceNo(current, question.id);
      const preScaffolded = isScaffoldPass(current, question);

      const { state: next, gradeResult } = submitAnswer(
        current,
        question,
        input,
        { responseTimeMs: meta.responseTimeMs, hintUsed: meta.hintUsed },
      );

      stateRef.current = next;
      setState(next);
      setLastResult(gradeResult);
      setLastQuestionId(question.id);
      setLastPassNo(prePassNo);
      setLastScaffolded(preScaffolded);

      await recordResponse(next, question, gradeResult, {
        responseTimeMs: meta.responseTimeMs,
        hintUsed: meta.hintUsed,
        phase: prePhase,
        level: preLevel,
        drillWordId: preDrillWordId,
        attemptCount: preAttempt,
        passNo: prePassNo,
        scaffolded: preScaffolded,
      });

      return gradeResult;
    },
    [],
  );

  const dismissResult = useCallback(() => {
    setLastResult(null);
    setLastQuestionId(null);
    setLastPassNo(null);
    setLastScaffolded(null);
  }, []);

  const restart = useCallback(async () => {
    await finishActiveSessions(rootId);
    // 重新开始 = 用户显式动作，尊重当前选中的起始层级（D11）
    const fresh = createSession(rootId, { startLevel: startLevelRef.current, wordIds: wordIdsRef.current });
    await saveSession(fresh);
    stateRef.current = fresh;
    setState(fresh);
    setLastResult(null);
    setLastQuestionId(null);
    setLastPassNo(null);
    setLastScaffolded(null);
    setResumed(false);
  }, [rootId]);

  return {
    state,
    loading,
    error,
    lastResult,
    lastQuestionId,
    lastPassNo,
    lastScaffolded,
    resumed,
    submit,
    dismissResult,
    restart,
  };
}
