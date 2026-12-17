/**
 * 每日复习会话（D22 3b · /review）。
 *
 * 形态：一次复习访问处理「今日到期队列」（日计划取前 M 词）。
 * D25 修订（按词根批次复习，规避 zh2e 提前泄露答案）：到期队列按根分批，
 * 每批三阶段逐词执行——
 *  ① 选词填空阶段：本批词逐个填空，反馈只显示分数 + 正确词（句意/词源不露，
 *     防止 gloss 由译文推出后，第二环节 zh2e 送分）；
 *  ② 看中文选英文阶段：本批词按「词根 + 日期」确定性打乱做 zh2e，
 *     反馈再展示句意 + 词源拆解 + 理解；
 *  ③ 辅测阶段：本批主测答对且有辅测（拼写/辨析）的词逐个进行。
 * 主测作答 → mapResponseToRating → 填空反馈「继续」时对该词恰好一次 applyRating →
 * 落 review_cards；zh2e 与辅测作答只写 response_events（review-aux；zh2e 额外带
 * review-zh2e 标记），不改排期（防拼写弱死循环，见 review-session.ts）。
 *
 * D24 修订：作答界面不显示词根提示（防剧透）；干扰项同根优先、全选项确定性打乱。
 *
 * **无 sessions 行、无断点状态**：复习进度就是 review_cards 的到期状态——
 * 任何一次作答都会把卡推出当前到期队列（Good/Hard 前移 due，Again 落 +10min relearn），
 * 因此中途退出再进 = 自动从剩余到期词续接，天然幂等。
 *
 * 红线自检：FSRS 唯一调度器（间隔只由 applyRating 决定）；Mastered 不在此写；
 * schema.ts 零改动（mode='review' 已预埋）；now 全部注入，无生成物墙钟。
 */
import { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ClozeBlank } from '@/components/ClozeBlank';
import { DecompositionChips } from '@/components/DecompositionChips';
import { OptionGrid } from '@/components/OptionGrid';
import { RetrievabilityBar } from '@/components/RetrievabilityBar';
import { SpellInput } from '@/components/SpellInput';
import { recordReviewResponse } from '@/lib/events';
import { getDataBundle, type DataBundle } from '@/lib/data';
import { gradeQuestion, type GradeResult } from '@/lib/grading';
import {
  applyRating,
  cardToRow,
  mapResponseToRating,
  Rating,
  retrievability,
  rowToCard,
  runtimeConfigFrom,
  type FsrsRating,
  type FsrsRuntimeConfig,
  type ReviewCardRow,
} from '@/lib/fsrs';
import { useHotkeys } from '@/lib/keyboard';
import { checkStudyGate } from '@/lib/review';
import {
  assembleDailyPlan,
  DAILY_REVIEW_CAP,
  type DailyReviewPlan,
  type StudyGate,
} from '@/lib/review-plan';
import { buildReviewVisit, type ReviewRootBatch } from '@/lib/review-session';
import {
  getCompletedRoots,
  getConfusionPairs,
  getDailyNewUsage,
  getSettings,
  initStorage,
  listReviewCards,
  upsertReviewCards,
} from '@/lib/storage';
import type { ClozeQuestion, Pos, WordCard } from '@/types/schema';

type Stage = 'loading' | 'main' | 'main-fb' | 'zh2e' | 'zh2e-fb' | 'aux' | 'aux-fb' | 'done' | 'error';

function localDateKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** 相对时长：X 分钟 / X 小时 / X 天 Y 小时（衰减条 caption 用） */
function formatElapsed(iso: string, nowMs: number): string {
  const ms = nowMs - Date.parse(iso);
  if (!Number.isFinite(ms) || ms < 0) return '刚刚';
  const mins = Math.floor(ms / 60_000);
  if (mins < 60) return `${mins} 分钟`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} 小时`;
  const days = Math.floor(hrs / 24);
  return days < 30 ? `${days} 天 ${hrs % 24} 小时` : `${days} 天`;
}

export default function ReviewScreen() {
  const router = useRouter();
  const [bundle, setBundle] = useState<DataBundle | null>(null);
  const [plan, setPlan] = useState<DailyReviewPlan | null>(null);
  // D25：按词根分批的复习会话（选词填空 → 看中文选英文 → 辅测，逐批执行）
  const [batches, setBatches] = useState<ReviewRootBatch[]>([]);
  const [batchIndex, setBatchIndex] = useState(0);
  const [phase, setPhase] = useState<'cloze' | 'zh2e' | 'aux'>('cloze');
  /** 主测答对记录（辅测门禁：只做主测答对的词） */
  const [mainCorrectByWord, setMainCorrectByWord] = useState<Map<string, boolean>>(
    new Map(),
  );
  const [cardByWord, setCardByWord] = useState<Map<string, ReviewCardRow>>(new Map());
  const [wordPosById, setWordPosById] = useState<Record<string, Pos>>({});
  const [sessionId, setSessionId] = useState('review');
  /** D22 3c：用户调度配置（r 档位 / 个性化权重）；init 完成后才离开 loading */
  const [fsrsConfig, setFsrsConfig] = useState<FsrsRuntimeConfig | null>(null);
  /** 当前词的回忆概率（答题前衰减 / 答对回升的动画基准） */
  const [currentR, setCurrentR] = useState<number | null>(null);

  const [stage, setStage] = useState<Stage>('loading');
  const [index, setIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [inputText, setInputText] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // 主测作答快照（rating 只由主测裁决）
  const [mainResult, setMainResult] = useState<GradeResult | null>(null);
  const [mainMs, setMainMs] = useState(0);
  const [mainHint, setMainHint] = useState(false);
  const [mainAt, setMainAt] = useState<Date | null>(null);
  const [auxResult, setAuxResult] = useState<GradeResult | null>(null);
  // D23 修订：看中文选英文环节的判分结果（不参与排期）
  const [zh2eResult, setZh2eResult] = useState<GradeResult | null>(null);

  const [stats, setStats] = useState({
    correct: 0,
    wrong: 0,
    relearn: 0,
    aux: 0,
    auxCorrect: 0,
    zh2e: 0,
    zh2eCorrect: 0,
  });

  const shownAtRef = useRef(Date.now());
  const latchRef = useRef(false); // 同步防重：键盘+按钮双触发时只提交一次
  /** D23：收口页的后续闸门（去学新词 / 还有复习 / 配额已满） */
  const [afterGate, setAfterGate] = useState<StudyGate | null>(null);
  const [afterLoading, setAfterLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const b = getDataBundle();
        await initStorage();
        const now = new Date();
        const [completed, rows, pairs, appSettings, newUsedToday] = await Promise.all([
          getCompletedRoots(),
          listReviewCards(),
          getConfusionPairs(),
          getSettings(),
          getDailyNewUsage(now),
        ]);
        if (cancelled) return;

        const assembled = assembleDailyPlan({
          rows,
          now,
          wordsByRoot: b.wordsByRoot,
          rootOrderById: new Map(b.roots.map((r) => [r.id, r.order])),
          completedRoots: completed,
          // D23：计划页配额与今日用量一并生效（与首页/闸门同源）
          newCap: appSettings.dailyNewCap,
          reviewCap: DAILY_REVIEW_CAP,
          newUsedToday,
        });
        const cardMap = new Map(rows.map((r) => [r.wordId, r]));

        // 主测派生用 bank cloze 对象（含 options 供新题与 zh2e 共用），而非 id
        const clozeByWord = new Map<string, ClozeQuestion>();
        const mcqQ = new Map<string, string>();
        const spellQ = new Map<string, string>();
        for (const [wordId, qs] of b.questionsByWord) {
          for (const q of qs) {
            if (q.type === 'cloze' && !clozeByWord.has(wordId)) clozeByWord.set(wordId, q);
            else if (q.type === 'meaning-mcq' && !mcqQ.has(wordId)) mcqQ.set(wordId, q.id);
            else if (q.type === 'spell' && !spellQ.has(wordId)) spellQ.set(wordId, q.id);
          }
        }
        const wordsById = new Map(b.words.map((w) => [w.id, w]));

        const confused = new Map<string, Set<string>>();
        for (const p of pairs) {
          const set = confused.get(p.wordIdA) ?? new Set<string>();
          set.add(p.wordIdB);
          confused.set(p.wordIdA, set);
        }

        const built = buildReviewVisit({
          wordIds: assembled.review.map((r) => r.wordId),
          cardByWord: cardMap,
          clozeQuestionByWord: clozeByWord,
          wordsById,
          mcqQuestionIdByWord: mcqQ,
          spellQuestionIdByWord: spellQ,
          confusedWithByWord: confused,
          // D25：zh2e 打乱种子带日期（同日同输入同序，跨会话可复现）
          dateKey: localDateKey(now),
        });
        // 防御：只保留有词的批次（无可用主测的批次不占进度）
        const visibleBatches = built.filter((b) => b.items.length > 0);

        const posMap: Record<string, Pos> = {};
        for (const w of b.words) posMap[w.id] = w.pos;

        if (cancelled) return;
        setBundle(b);
        setPlan(assembled);
        setBatches(visibleBatches);
        setCardByWord(cardMap);
        setWordPosById(posMap);
        setSessionId(`review-${localDateKey(now)}`);
        setFsrsConfig(runtimeConfigFrom(appSettings));
        setStage(visibleBatches.length > 0 ? 'main' : 'done');
        shownAtRef.current = Date.now();
      } catch (e) {
        if (!cancelled) {
          setErrorMsg(e instanceof Error ? e.message : String(e));
          setStage('error');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // D23 收口页：本次复习后能否接学新词——实时判定（Again +10min、积压是否清掉
  // 都要以现在的卡片状态为准，不能沿用 init 快照）。闸门不可用时不挡路。
  useEffect(() => {
    if (stage !== 'done') return;
    let cancelled = false;
    setAfterLoading(true);
    checkStudyGate()
      .then((g) => {
        if (!cancelled) setAfterGate(g);
      })
      .catch(() => {
        if (!cancelled) setAfterGate(null);
      })
      .finally(() => {
        if (!cancelled) setAfterLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [stage]);

  // 当前词 = 当前批次内当前阶段（选词填空 / 看中文选英文 / 辅测）的词条
  const batch = batches[batchIndex] ?? null;
  const currentWordId =
    phase === 'cloze'
      ? batch?.items[index]?.wordId ?? null
      : phase === 'zh2e'
        ? batch?.zh2eOrder[index] ?? null
        : batch?.auxOrder[index] ?? null;
  const current =
    batch && currentWordId ? (batch.items.find((i) => i.wordId === currentWordId) ?? null) : null;
  /** 当前词主测是否答对（zh2e 反馈「理解」门禁） */
  const currentMainCorrect = current ? mainCorrectByWord.get(current.wordId) : undefined;
  const word: WordCard | undefined =
    bundle && current ? bundle.wordById.get(current.wordId) : undefined;
  // 主测 = visit 内联携带的派生新题（或 bank cloze 回退），不再查 questionById
  const mainQ = current?.main ?? undefined;
  const auxQ =
    bundle && current?.aux ? bundle.questionById.get(current.aux.questionId) : undefined;
  // D23 修订：看中文选英文环节（gloss → 英文表面）
  const zh2eQ = current?.zh2e ?? null;
  const zh2eOptions: string[] = zh2eQ?.options ?? [];
  const root =
    bundle && word && word.rootIds[0] ? bundle.rootById.get(word.rootIds[0]) : undefined;
  const clozeNote =
    bundle && mainQ && mainQ.type === 'cloze'
      ? bundle.clozeNoteById.get(mainQ.id)
      : undefined;
  // 派生新题无 clozeNote 时，句意用词卡例句译文兜底；
  // 词素串讲（morphemeGloss）由结果解析区的 DecompositionChips 统一展示，
  // 此处只补 L2 bank cloze 的语境解析，避免同一段文本重复渲染。
  const mainFeedback =
    clozeNote
      ? { translation: clozeNote.translation, explanation: clozeNote.explanation }
      : word
        ? { translation: word.examples[0]?.zh ?? '', explanation: null }
        : null;

  const mainOptions: string[] =
    bundle && mainQ && mainQ.type === 'cloze'
      ? mainQ.options.map((id) => bundle.wordById.get(id)?.surface ?? id)
      : [];
  const auxOptions: string[] =
    bundle && auxQ && auxQ.type === 'meaning-mcq'
      ? auxQ.options
      : [];

  const selectedMainSurface =
    selectedIndex !== null ? (mainOptions[selectedIndex] ?? null) : null;
  const currentLastReview =
    current && cardByWord.get(current.wordId)?.lastReviewAt;

  /** 当前词回忆概率（答题前实时算：衰减条与 caption 基准；动画不写状态） */
  useEffect(() => {
    if (stage === 'main-fb') return; // 保留答题前算出的 R 作「答对回升」动画基准
    if (stage !== 'main' || !current || !fsrsConfig) {
      setCurrentR(null);
      return;
    }
    const row = cardByWord.get(current.wordId);
    if (!row) {
      setCurrentR(null);
      return;
    }
    let cancelled = false;
    retrievability(rowToCard(row), new Date(), fsrsConfig)
      .then((r) => {
        if (!cancelled) setCurrentR(r);
      })
      .catch(() => {
        if (!cancelled) setCurrentR(null);
      });
    return () => {
      cancelled = true;
    };
  }, [stage, current, fsrsConfig, cardByWord]);

  /** 批次内下一个有 zh2e 的词（顺序 = zh2eOrder）；-1 = 无 */
  const nextZh2eIndex = (b: ReviewRootBatch, from: number): number => {
    const itemByWord = new Map(b.items.map((i) => [i.wordId, i]));
    for (let i = from; i < b.zh2eOrder.length; i++) {
      if (itemByWord.get(b.zh2eOrder[i])?.zh2e) return i;
    }
    return -1;
  };

  /** 批次内下一个「主测答对 + 有辅测」的词（顺序 = auxOrder）；-1 = 无 */
  const nextAuxIndex = (b: ReviewRootBatch, from: number): number => {
    for (let i = from; i < b.auxOrder.length; i++) {
      if (mainCorrectByWord.get(b.auxOrder[i])) return i;
    }
    return -1;
  };

  /** 推进到下一批（词根）；返回是否留在会话内 */
  const advanceToNextBatch = (): boolean => {
    if (batchIndex + 1 < batches.length) {
      setBatchIndex((b) => b + 1);
      setPhase('cloze');
      setIndex(0);
      setStage('main');
      return true;
    }
    setStage('done');
    return false;
  };

  /** 当前阶段结束 → 进入下一阶段（看中文选英文 / 辅测）或下一批 */
  const enterNextPhase = (): boolean => {
    const b = batches[batchIndex];
    if (!b) {
      setStage('done');
      return false;
    }
    if (phase === 'zh2e') {
      // zh2e 阶段结束 → 辅测（若有）→ 否则下一批
      const start = nextAuxIndex(b, 0);
      if (start >= 0) {
        setPhase('aux');
        setIndex(start);
        setStats((s) => ({ ...s, aux: s.aux + 1 }));
        setStage('aux');
        return true;
      }
      return advanceToNextBatch();
    }
    if (phase === 'cloze') {
      // 选词填空阶段结束 → zh2e（若有）→ 否则辅测 → 否则下一批
      const zh2eStart = nextZh2eIndex(b, 0);
      if (zh2eStart >= 0) {
        setPhase('zh2e');
        setIndex(zh2eStart);
        setStats((s) => ({ ...s, zh2e: s.zh2e + 1 }));
        setStage('zh2e');
        return true;
      }
      const auxStart = nextAuxIndex(b, 0);
      if (auxStart >= 0) {
        setPhase('aux');
        setIndex(auxStart);
        setStats((s) => ({ ...s, aux: s.aux + 1 }));
        setStage('aux');
        return true;
      }
      return advanceToNextBatch();
    }
    // 辅测阶段结束 → 下一批
    return advanceToNextBatch();
  };

  /** 推进当前阶段内的下一题（选词填空 / 看中文选英文 / 辅测） */
  const advance = () => {
    setSelectedIndex(null);
    setInputText('');
    setMainResult(null);
    setAuxResult(null);
    setZh2eResult(null);
    setMainAt(null);
    const b = batches[batchIndex];
    if (!b) {
      setStage('done');
      return;
    }
    if (phase === 'cloze') {
      if (index + 1 < b.items.length) {
        setIndex((i) => i + 1);
        setStage('main');
      } else {
        enterNextPhase();
      }
    } else if (phase === 'zh2e') {
      const next = nextZh2eIndex(b, index + 1);
      if (next >= 0) {
        setIndex(next);
        setStats((s) => ({ ...s, zh2e: s.zh2e + 1 }));
        setStage('zh2e');
      } else {
        enterNextPhase();
      }
    } else {
      const next = nextAuxIndex(b, index + 1);
      if (next >= 0) {
        setIndex(next);
        setStats((s) => ({ ...s, aux: s.aux + 1 }));
        setStage('aux');
      } else {
        enterNextPhase();
      }
    }
    shownAtRef.current = Date.now();
  };

  const submitMain = async () => {
    if (latchRef.current || selectedIndex === null || !current || !mainQ || !bundle) return;
    latchRef.current = true;
    setBusy(true);
    try {
      const responseTimeMs = Math.max(0, Date.now() - shownAtRef.current);
      const hintUsed = false; // 3b 不设显式提示：渐进遮蔽即支架
      const result = gradeQuestion(mainQ, selectedIndex, {
        responseTimeMs,
        hintUsed,
        wordPosById,
      });
      const at = new Date();
      setMainResult(result);
      setMainMs(responseTimeMs);
      setMainHint(hintUsed);
      setMainAt(at);
      setStats((s) => ({
        ...s,
        correct: s.correct + (result.isCorrect ? 1 : 0),
        wrong: s.wrong + (result.isCorrect ? 0 : 1),
      }));
      try {
        await recordReviewResponse({
          sessionId,
          question: mainQ,
          wordId: current.wordId,
          rootId: mainQ.rootIds[0] ?? word?.rootIds[0] ?? '',
          result,
          responseTimeMs,
          hintUsed,
          role: 'main',
          createdAt: at,
        });
      } catch (e) {
        console.error('[review] 主测事件落库失败（排期仍按作答继续）', e);
      }
      setStage('main-fb');
    } finally {
      setBusy(false);
      latchRef.current = false;
    }
  };

  const submitAux = async () => {
    if (latchRef.current || !current?.aux || !auxQ || !bundle) return;
    let input: string | number;
    if (current.aux.kind === 'spell') {
      if (!inputText.trim()) return;
      input = inputText;
    } else {
      if (selectedIndex === null) return;
      input = selectedIndex;
    }
    latchRef.current = true;
    setBusy(true);
    try {
      const responseTimeMs = Math.max(0, Date.now() - shownAtRef.current);
      const hintUsed = false;
      const result = gradeQuestion(auxQ, input, { responseTimeMs, hintUsed, wordPosById });
      setAuxResult(result);
      setStats((s) => ({
        ...s,
        auxCorrect: s.auxCorrect + (result.isCorrect ? 1 : 0),
      }));
      try {
        await recordReviewResponse({
          sessionId,
          question: auxQ,
          wordId: current.wordId,
          rootId: auxQ.rootIds[0] ?? word?.rootIds[0] ?? '',
          result,
          responseTimeMs,
          hintUsed,
          role: 'aux',
          createdAt: new Date(),
        });
      } catch (e) {
        console.error('[review] 辅测事件落库失败', e);
      }
      setStage('aux-fb');
    } finally {
      setBusy(false);
      latchRef.current = false;
    }
  };

  /** D23 修订：看中文选英文环节——只写事件（role=aux + review-zh2e），不改排期 */
  const submitZh2e = async () => {
    if (latchRef.current || !current || !zh2eQ || selectedIndex === null) return;
    latchRef.current = true;
    setBusy(true);
    try {
      const responseTimeMs = Math.max(0, Date.now() - shownAtRef.current);
      const result = gradeQuestion(zh2eQ, selectedIndex, {
        responseTimeMs,
        hintUsed: false,
        wordPosById,
      });
      setZh2eResult(result);
      setStats((s) => ({
        ...s,
        zh2eCorrect: s.zh2eCorrect + (result.isCorrect ? 1 : 0),
      }));
      try {
        await recordReviewResponse({
          sessionId,
          question: zh2eQ,
          wordId: current.wordId,
          rootId: zh2eQ.rootIds[0] ?? word?.rootIds[0] ?? '',
          result,
          responseTimeMs,
          hintUsed: false,
          role: 'aux',
          extraFlags: ['review-zh2e'],
          createdAt: new Date(),
        });
      } catch (e) {
        console.error('[review] 看中文选英文事件落库失败（环节照常继续）', e);
      }
      setStage('zh2e-fb');
    } finally {
      setBusy(false);
      latchRef.current = false;
    }
  };

  /** zh2e 反馈「继续」→ 推进（下一题 / 下一阶段 / 下一批） */
  const continueAfterZh2eFb = () => {
    advance();
  };

  /**
   * 填空反馈「继续」：主测裁决（applyRating 即时落库，不等 zh2e/辅测）→
   * 记录主测结果（辅测门禁）→ 推进。
   */
  const continueAfterMainFb = async () => {
    if (latchRef.current) return;
    latchRef.current = true;
    try {
      if (!current || !mainResult || !mainAt || !mainQ) {
        advance();
        return;
      }
      const card = cardByWord.get(current.wordId);
      if (!card) {
        advance();
        return;
      }
      // D22 裁决 ④：排期只由主测裁决；辅测作答不影响 rating（见 review-session 模块头）
      const rating: FsrsRating = mapResponseToRating({
        isCorrect: mainResult.isCorrect,
        grade: mainResult.grade,
        hintUsed: mainHint,
        responseTimeMs: mainMs,
      });
      const updated = await applyRating(
        current.wordId,
        rowToCard(card),
        rating,
        mainAt,
        fsrsConfig ?? undefined,
      );
      const row = cardToRow(updated, mainAt);
      await upsertReviewCards([row]);
      setCardByWord((m) => {
        const n = new Map(m);
        n.set(current.wordId, row);
        return n;
      });
      setMainCorrectByWord((m) => {
        const n = new Map(m);
        n.set(current.wordId, mainResult.isCorrect);
        return n;
      });
      if (rating === Rating.Again) {
        setStats((s) => ({ ...s, relearn: s.relearn + 1 }));
      }
      advance();
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : String(e));
      setStage('error');
    } finally {
      latchRef.current = false;
    }
  };

  useHotkeys({
    onDigit: (n) => {
      if (stage === 'main') {
        if (n >= 1 && n <= mainOptions.length) setSelectedIndex(n - 1);
      } else if (stage === 'zh2e') {
        if (n >= 1 && n <= zh2eOptions.length) setSelectedIndex(n - 1);
      } else if (stage === 'aux' && current?.aux?.kind === 'confusion-mcq') {
        if (n >= 1 && n <= auxOptions.length) setSelectedIndex(n - 1);
      }
    },
    onEnter: () => {
      if (stage === 'main') {
        if (selectedIndex !== null) void submitMain();
      } else if (stage === 'main-fb') {
        void continueAfterMainFb();
      } else if (stage === 'zh2e') {
        if (selectedIndex !== null) void submitZh2e();
      } else if (stage === 'zh2e-fb') {
        continueAfterZh2eFb();
      } else if (stage === 'aux-fb') {
        advance();
      } else if (stage === 'aux' && current?.aux?.kind === 'confusion-mcq') {
        if (selectedIndex !== null) void submitAux();
      }
      // 拼写辅测：输入框内 Enter 由 SpellInput.onSubmit 触发，此处不重复提交
    },
  });

  if (stage === 'loading') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.center}>
        <Text style={styles.loading}>载入今日复习队列…</Text>
      </ScrollView>
    );
  }

  if (stage === 'error') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.center}>
        <Text style={styles.errorTitle}>复习队列出错</Text>
        <Text style={styles.errorLine}>{errorMsg ?? '未知错误'}</Text>
        <Link href="/" asChild>
          <Pressable style={styles.btnSecondary}>
            <Text style={styles.btnSecondaryText}>返回首页</Text>
          </Pressable>
        </Link>
      </ScrollView>
    );
  }

  if (stage === 'done') {
    const totalItems = batches.reduce((n, b) => n + b.items.length, 0);
    const total = plan?.dueCount ?? totalItems;
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.center}>
        <Text style={styles.doneTitle}>{totalItems === 0 ? '今日暂无到期复习' : '复习完成'}</Text>
        {totalItems > 0 ? (
          <Text style={styles.doneLine}>
            已复习 {totalItems} 词 · 答对 {stats.correct} · 答错 {stats.wrong}
            {stats.relearn > 0 ? ` · ${stats.relearn} 词已安排 10 分钟后重测` : ''}
          </Text>
        ) : (
          <Text style={styles.doneLine}>到期 {total} 词中无可语境主测项，稍后再来</Text>
        )}
        {stats.relearn > 0 ? (
          <Text style={styles.doneHint}>返回首页后，这些词会再次出现在「今日复习」中</Text>
        ) : null}
        {stats.aux > 0 ? (
          <Text style={styles.doneHint}>辅测（练习，不影响排期）{stats.aux} 次 · 通过 {stats.auxCorrect}</Text>
        ) : null}
        {stats.zh2e > 0 ? (
          <Text style={styles.doneHint}>看中文选英文（练习，不影响排期）{stats.zh2e} 次 · 通过 {stats.zh2eCorrect}</Text>
        ) : null}
        {afterLoading ? <Text style={styles.doneHint}>安排后续任务…</Text> : null}
        {!afterLoading && afterGate ? (
          afterGate.locked && afterGate.reason === 'reviews' ? (
            <>
              <Text style={styles.doneHint}>还有 {afterGate.dueCount} 词待复习</Text>
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
                onPress={() => router.push('/review')}
              >
                <Text style={styles.btnPrimaryText}>继续复习</Text>
              </Pressable>
            </>
          ) : !afterGate.locked && afterGate.newCap > 0 && plan?.newWords[0] ? (
            <Pressable
              accessibilityRole="button"
              style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
              onPress={() => router.push('/new-words')}
            >
              <Text style={styles.btnPrimaryText}>学新词（{afterGate.newCap} 词）</Text>
            </Pressable>
          ) : afterGate.reason === 'quota' ? (
            <Text style={styles.doneHint}>
              今日新词目标已完成（{afterGate.newUsed}/{afterGate.configuredNewCap}），明天继续
            </Text>
          ) : null
        ) : null}
        <Link href="/" asChild>
          <Pressable style={styles.btnPrimary}>
            <Text style={styles.btnPrimaryText}>返回首页</Text>
          </Pressable>
        </Link>
      </ScrollView>
    );
  }

  const phaseLen =
    phase === 'cloze'
      ? batch?.items.length ?? 0
      : phase === 'zh2e'
        ? batch?.zh2eOrder.length ?? 0
        : batch?.auxOrder.length ?? 0;
  const phaseLabel =
    phase === 'cloze' ? '选词填空' : phase === 'zh2e' ? '看中文选英文' : '辅测';
  const at = plan ? `${Math.min(index + 1, phaseLen)}/${phaseLen}` : '0/0';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>今日复习</Text>
        <Text style={styles.quota}>
          配额 {plan?.dueCount ?? 0}/{plan?.reviewCap ?? DAILY_REVIEW_CAP}
        </Text>
        <Link href="/" asChild>
          <Pressable accessibilityRole="button">
            <Text style={styles.exit}>退出</Text>
          </Pressable>
        </Link>
      </View>
      <Text style={styles.progress}>进度 {phaseLabel} {at}</Text>

      {stage === 'main' || stage === 'main-fb' ? (
        <>
          {stage === 'main' ? (
            <View>
              {current?.tier === 'pos-only' ? (
                <View style={styles.tierBadge}>
                  <Text style={styles.tierBadgeText}>渐进遮蔽 · 第二档：只给词性</Text>
                </View>
              ) : current?.tier === 'bare' ? (
                <View style={styles.tierBadge}>
                  <Text style={styles.tierBadgeText}>渐进遮蔽 · 第三档：裸句</Text>
                </View>
              ) : null}
              {currentR !== null ? (
                <RetrievabilityBar
                  value={currentR}
                  from={1}
                  caption={
                    currentLastReview
                      ? `距上次复习 ${formatElapsed(currentLastReview, Date.now())} · 回忆概率 ${Math.round(currentR * 100)}%`
                      : `当前回忆概率 ${Math.round(currentR * 100)}%`
                  }
                />
              ) : null}
              <Text style={styles.kicker}>语境填空</Text>
              {mainQ && mainQ.type === 'cloze' ? (
                <ClozeBlank
                  sentence={mainQ.sentence}
                  selected={selectedMainSurface}
                  requiredPos={mainQ.requiredPos}
                  showPosHint={current?.tier !== 'bare'}
                />
              ) : null}
              <View style={styles.options}>
                <OptionGrid
                  options={mainOptions}
                  selectedIndex={selectedIndex}
                  disabled={busy}
                  onSelect={setSelectedIndex}
                  columns={2}
                />
              </View>
              <Pressable
                accessibilityRole="button"
                disabled={selectedIndex === null || busy}
                style={({ pressed }) => [
                  styles.btnPrimary,
                  selectedIndex === null || busy ? styles.btnDisabled : null,
                  pressed ? styles.pressed : null,
                ]}
                onPress={() => void submitMain()}
              >
                <Text style={styles.btnPrimaryText}>提交</Text>
              </Pressable>
              <Text style={styles.shortcut}>Web 快捷键：1-{mainOptions.length} 选择 · Enter 提交</Text>
            </View>
          ) : (
            <View style={styles.feedback}>
              {currentR !== null ? (
                mainResult?.isCorrect ? (
                  <RetrievabilityBar
                    value={1}
                    from={currentR}
                    tone="success"
                    caption="本次回忆成功 → 记忆强度回到峰值"
                  />
                ) : (
                  <RetrievabilityBar
                    value={currentR}
                    from={currentR}
                    tone="alert"
                    caption="未回忆成功 → 强度停在低谷；本词按 Again 进入 10 分钟后重测"
                  />
                )
              ) : null}
              <Text
                style={[
                  styles.grade,
                  { color: mainResult?.isCorrect ? '#15803D' : '#B91C1C' },
                ]}
              >
                {mainResult?.grade ?? 0} 分 · {mainResult?.isCorrect ? '正确' : '错误'}
              </Text>
              <Text style={styles.answerLine}>
                正确答案：
                {bundle && mainQ && mainQ.type === 'cloze'
                  ? (bundle.wordById.get(mainQ.correctWordId)?.surface ?? mainQ.correctWordId)
                  : ''}
              </Text>
              {/* 词根/句意/词源不在填空反馈展示（D25）：提前给出 gloss→surface 映射会让
                  zh2e 送分；本词的完整解析（句意 + 词源 + 理解）移到看中文选英文反馈区展示 */}
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
                onPress={() => void continueAfterMainFb()}
              >
                <Text style={styles.btnPrimaryText}>
                  {index + 1 < (batch?.items.length ?? 0)
                    ? '继续（下一词填空）'
                    : '继续（看中文选英文）'}
                </Text>
              </Pressable>
            </View>
          )}
        </>
      ) : null}

      {stage === 'zh2e' || stage === 'zh2e-fb' ? (
        <>
          {stage === 'zh2e' ? (
            <View>
              <Text style={styles.kicker}>看中文选英文</Text>
              <Text style={styles.zh2eStem}>{zh2eQ?.stem ?? ''}</Text>
              <Text style={styles.zh2eHint}>根据中文释义，选出对应的英文单词</Text>
              <View style={styles.options}>
                <OptionGrid
                  options={zh2eOptions}
                  selectedIndex={selectedIndex}
                  disabled={busy}
                  onSelect={setSelectedIndex}
                  columns={2}
                />
              </View>
              <Pressable
                accessibilityRole="button"
                disabled={selectedIndex === null || busy}
                style={({ pressed }) => [
                  styles.btnPrimary,
                  selectedIndex === null || busy ? styles.btnDisabled : null,
                  pressed ? styles.pressed : null,
                ]}
                onPress={() => void submitZh2e()}
              >
                <Text style={styles.btnPrimaryText}>提交</Text>
              </Pressable>
              <Text style={styles.shortcut}>Web 快捷键：1-{zh2eOptions.length} 选择 · Enter 提交</Text>
            </View>
          ) : (
            <View style={styles.feedback}>
              <Text
                style={[
                  styles.grade,
                  { color: zh2eResult?.isCorrect ? '#15803D' : '#B91C1C' },
                ]}
              >
                {zh2eResult?.grade ?? 0} 分 · {zh2eResult?.isCorrect ? '正确' : '错误'}
              </Text>
              <Text style={styles.answerLine}>
                正确答案：
                {zh2eQ
                  ? (bundle?.wordById.get(zh2eQ.optionWordIds[zh2eQ.correctIndex])?.surface ??
                      zh2eQ.options[zh2eQ.correctIndex] ??
                      '')
                  : ''}
              </Text>
              {/* 词根与词源解析（D25）：本词的结果解析区——填空阶段不展示句意/词源，
                  避免 gloss→surface 映射提前建立后，zh2e 送分 */}
              {root ? (
                <View style={styles.rootHint}>
                  <Text style={styles.rootHintText}>词根：{root.id} · {root.coreImage}</Text>
                </View>
              ) : null}
              {word ? <DecompositionChips card={word} /> : null}
              {mainFeedback ? (
                <>
                  <Text style={styles.fbTitle}>句意</Text>
                  <Text style={styles.fbText}>{mainFeedback.translation}</Text>
                  {mainFeedback.explanation && currentMainCorrect !== true ? (
                    <>
                      <Text style={styles.fbTitle}>理解</Text>
                      <Text style={styles.fbText}>{mainFeedback.explanation}</Text>
                    </>
                  ) : null}
                </>
              ) : null}
              {zh2eResult && !zh2eResult.isCorrect ? (
                <Text style={styles.fbText}>
                  中文 → 英文的回忆弱项会进入混淆分析，后续辅测会点名提示。
                </Text>
              ) : null}
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
                onPress={continueAfterZh2eFb}
              >
                <Text style={styles.btnPrimaryText}>
                  {currentMainCorrect && current?.aux ? '继续（做辅测）' : '继续'}
                </Text>
              </Pressable>
            </View>
          )}
        </>
      ) : null}

      {stage === 'aux' || stage === 'aux-fb' ? (
        <>
          {stage === 'aux' ? (
            <View>
              {current?.aux?.kind === 'confusion-mcq' ? (
                <View style={styles.auxBanner}>
                  <Text style={styles.auxBannerText}>
                    辨析辅测：你曾把它误答为{' '}
                    {current.aux.confusedWith
                      .map((id) => bundle?.wordById.get(id)?.surface ?? id)
                      .join('、')}
                  </Text>
                </View>
              ) : (
                <View style={styles.auxBanner}>
                  <Text style={styles.auxBannerText}>
                    拼写辅测：该词曾掉出记忆（lapses），用产出式回忆再确认一次
                  </Text>
                </View>
              )}
              <Text style={styles.kicker}>
                {current?.aux?.kind === 'spell' ? '拼写' : '选出正确释义'}
              </Text>
              {current?.aux?.kind === 'spell' ? (
                <>
                  <Text style={styles.clue}>{auxQ && auxQ.type === 'spell' ? auxQ.clueZh : ''}</Text>
                  <View style={styles.inputArea}>
                    <SpellInput
                      value={inputText}
                      onChangeText={setInputText}
                      onSubmit={() => void submitAux()}
                      disabled={busy}
                      autoFocus
                    />
                  </View>
                </>
              ) : (
                <>
                  <Text style={styles.stem}>
                    {auxQ && auxQ.type === 'meaning-mcq' ? auxQ.stem : ''}
                  </Text>
                  <View style={styles.options}>
                    <OptionGrid
                      options={auxOptions}
                      selectedIndex={selectedIndex}
                      disabled={busy}
                      onSelect={setSelectedIndex}
                    />
                  </View>
                  <Pressable
                    accessibilityRole="button"
                    disabled={selectedIndex === null || busy}
                    style={({ pressed }) => [
                      styles.btnPrimary,
                      selectedIndex === null || busy ? styles.btnDisabled : null,
                      pressed ? styles.pressed : null,
                    ]}
                    onPress={() => void submitAux()}
                  >
                    <Text style={styles.btnPrimaryText}>提交</Text>
                  </Pressable>
                </>
              )}
              <Text style={styles.shortcut}>
                辅测仅作练习，不影响本词排期（排期由主测裁决）
              </Text>
            </View>
          ) : (
            <View style={styles.feedback}>
              <Text
                style={[
                  styles.grade,
                  { color: auxResult?.isCorrect ? '#15803D' : '#B91C1C' },
                ]}
              >
                {auxResult?.grade ?? 0} 分 · {auxResult?.isCorrect ? '正确' : '错误'}
              </Text>
              {current?.aux?.kind === 'spell' ? (
                <Text style={styles.answerLine}>
                  正确拼写：
                  {auxQ && auxQ.type === 'spell' ? auxQ.accepted[0] : ''}
                </Text>
              ) : (
                <Text style={styles.answerLine}>
                  正确释义：
                  {auxQ && auxQ.type === 'meaning-mcq' ? auxQ.options[auxQ.correctIndex] : ''}
                </Text>
              )}
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
                onPress={() => advance()}
              >
                <Text style={styles.btnPrimaryText}>继续</Text>
              </Pressable>
            </View>
          )}
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { padding: 18, paddingBottom: 40 },
  center: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
  loading: { fontSize: 15, color: '#6B7280' },
  errorTitle: { fontSize: 18, fontWeight: '800', color: '#B91C1C' },
  errorLine: { fontSize: 13, color: '#7F1D1D', textAlign: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 20, fontWeight: '800', color: '#111827' },
  quota: { fontSize: 12, fontWeight: '700', color: '#6B7280' },
  exit: { fontSize: 14, color: '#2563EB', fontWeight: '600' },
  progress: { marginTop: 4, marginBottom: 14, fontSize: 12, color: '#9CA3AF' },
  rootHint: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  rootHintText: { fontSize: 13, color: '#1D4ED8', fontWeight: '700' },
  tierBadge: { marginBottom: 10 },
  tierBadgeText: { fontSize: 11, color: '#9CA3AF' },
  kicker: { fontSize: 12, fontWeight: '700', color: '#6B7280', marginBottom: 8 },
  options: { marginTop: 14 },
  shortcut: { marginTop: 10, fontSize: 11, color: '#9CA3AF', textAlign: 'center' },
  // D23 修订：看中文选英文环节
  zh2eStem: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
  },
  zh2eHint: { marginTop: 8, fontSize: 12, color: '#6B7280', textAlign: 'center' },
  btnPrimary: {
    marginTop: 16,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  btnPrimaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  btnSecondary: {
    marginTop: 8,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 22,
  },
  btnSecondaryText: { color: '#374151', fontWeight: '600', fontSize: 15 },
  btnDisabled: { backgroundColor: '#93C5FD' },
  pressed: { opacity: 0.7 },
  feedback: { gap: 6 },
  grade: { fontSize: 17, fontWeight: '800', marginTop: 4 },
  answerLine: { fontSize: 15, color: '#111827', fontWeight: '600', marginTop: 4 },
  fbTitle: { fontSize: 12, fontWeight: '700', color: '#6B7280', marginTop: 10 },
  fbText: { fontSize: 14, color: '#374151', lineHeight: 21 },
  auxBanner: {
    backgroundColor: '#FFFBEB',
    borderWidth: 1,
    borderColor: '#FDE68A',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  auxBannerText: { fontSize: 12, color: '#92400E', lineHeight: 18 },
  clue: { fontSize: 15, color: '#111827', fontWeight: '600', marginBottom: 12 },
  stem: { fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 4 },
  inputArea: { marginTop: 6 },
  doneTitle: { fontSize: 20, fontWeight: '800', color: '#111827' },
  doneLine: { fontSize: 14, color: '#374151', textAlign: 'center' },
  doneHint: { fontSize: 12, color: '#6B7280', textAlign: 'center' },
});
