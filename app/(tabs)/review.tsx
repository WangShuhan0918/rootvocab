/**
 * 每日复习会话（D22 3b · /review，D26 修订 · 2026-12-21）。
 *
 * 形态：一次复习访问处理「今日到期队列」（日计划取前 M 词），按词根分批，
 * 每批三阶段逐词执行——
 *  ① 选词填空阶段：本批词逐个填空；D26 起反馈立即给完整解析——原句填好 +
 *     选项对错 + 句意 + 词素串讲 + 助记（派生新题用词卡 examples[0].zh /
 *     morphemeGloss / mnemonic，bank cloze 回退用 clozeNote）。
 *  ② 看英文选中文阶段（D26，原「看中文选英文」）：填空反馈已含中文释义，
 *     原 zh2e（中→英）会送分，方向反转为英→中巩固题（surface → gloss，
 *     测试效应）；反馈再展示词根意象 + 词源拆解。事件 flag review-e2zh，
 *     错选不入混淆对（见 storage.getConfusionPairs）。
 *  ③ 辅测阶段：本批主测答对且有辅测（拼写/辨析）的词逐个进行。
 * 主测作答 → mapResponseToRating → 提交时立即 applyRating（避免中途退出丢分）→
 * 落 review_cards；巩固题与辅测作答只写 response_events（review-aux；巩固题额外带
 * review-e2zh 标记），不改排期（防拼写弱死循环，见 review-session.ts）。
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
import { Platform } from 'react-native';
import { SCREEN_COLUMN } from '@/components/screen';
import { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radii, shadows } from '@/theme';

import { FOUNDATION_ROOT_IDS } from '../../data/root-tiers';

/** 启蒙根集合（模块级派生一次；data 常量不可变） */
const FOUNDATION_SET: ReadonlySet<string> = new Set(FOUNDATION_ROOT_IDS);

import { ClozeBlank } from '@/components/ClozeBlank';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { DecompositionChips } from '@/components/DecompositionChips';
import { FadeIn } from '@/components/motion';
import { OptionGrid } from '@/components/OptionGrid';
import { RetrievabilityBar } from '@/components/RetrievabilityBar';
import { SpellInput } from '@/components/SpellInput';
import { tapResult } from '@/lib/haptics';
import { recordReviewResponse } from '@/lib/events';
import { getDataBundle, type DataBundle } from '@/lib/data';
import { gradeQuestion, type GradeResult } from '@/lib/grading';
import { ResultBanner } from '@/components/ResultBanner';
import { speakEnglish } from '@/lib/speech';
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
import { maybeAutoSync } from '@/lib/sync';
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
  getReviewSessionSummary,
  getSettings,
  initStorage,
  listReviewCards,
  upsertReviewCards,
  type ReviewSessionSummary,
} from '@/lib/storage';
import type { ClozeQuestion, Pos, WordCard } from '@/types/schema';

type Stage =
  | 'loading'
  | 'main'
  | 'main-fb'
  | 'e2zh'
  | 'e2zh-fb'
  | 'aux'
  | 'aux-fb'
  | 'done'
  | 'error';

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
  const [phase, setPhase] = useState<'cloze' | 'e2zh' | 'aux'>('cloze');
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
  const [exitConfirm, setExitConfirm] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // 主测作答快照（rating 只由主测裁决）
  const [mainResult, setMainResult] = useState<GradeResult | null>(null);
  const [auxResult, setAuxResult] = useState<GradeResult | null>(null);
  // D26：看英文选中文巩固题的判分结果（不参与排期）
  const [e2zhResult, setE2zhResult] = useState<GradeResult | null>(null);

  const [stats, setStats] = useState({
    correct: 0,
    wrong: 0,
    relearn: 0,
    aux: 0,
    auxCorrect: 0,
    e2zh: 0,
    e2zhCorrect: 0,
  });

  const shownAtRef = useRef(Date.now());
  const latchRef = useRef(false); // 同步防重：键盘+按钮双触发时只提交一次
  /** D23：收口页的后续闸门（去学新词 / 还有复习 / 配额已满） */
  const [afterGate, setAfterGate] = useState<StudyGate | null>(null);
  const [afterLoading, setAfterLoading] = useState(false);
  // 复习收口：从 response_events 聚合本轮错词与各环节表现
  const [reviewSummary, setReviewSummary] = useState<ReviewSessionSummary | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(false);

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
          // D26：启蒙模式与首页同源（新词队列口径一致；复习队列不受分层影响）
          foundationMode: appSettings.foundationMode,
          foundationRootIds: FOUNDATION_SET,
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
          // D25/D26：巩固题打乱种子带日期（同日同输入同序，跨会话可复现）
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

  // 复习收口：按会话 id 聚合本轮错词；刷新/重启后仍可复现
  useEffect(() => {
    if (stage !== 'done') return;
    let cancelled = false;
    setSummaryLoading(true);
    getReviewSessionSummary(sessionId)
      .then((s) => {
        if (!cancelled) setReviewSummary(s);
        // 复习收口后静默同步（未登录/离线不抛错）
        void maybeAutoSync();
      })
      .catch(() => {
        if (!cancelled) setReviewSummary(null);
      })
      .finally(() => {
        if (!cancelled) setSummaryLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [stage, sessionId]);

  // 当前词 = 当前批次内当前阶段（选词填空 / 看英文选中文 / 辅测）的词条
  const batch = batches[batchIndex] ?? null;
  const currentWordId =
    phase === 'cloze'
      ? batch?.items[index]?.wordId ?? null
      : phase === 'e2zh'
        ? batch?.consolidateOrder[index] ?? null
        : batch?.auxOrder[index] ?? null;
  const current =
    batch && currentWordId ? (batch.items.find((i) => i.wordId === currentWordId) ?? null) : null;
  const word: WordCard | undefined =
    bundle && current ? bundle.wordById.get(current.wordId) : undefined;
  // 主测 = visit 内联携带的派生新题（或 bank cloze 回退），不再查 questionById
  const mainQ = current?.main ?? undefined;
  const auxQ =
    bundle && current?.aux ? bundle.questionById.get(current.aux.questionId) : undefined;
  // D26：看英文选中文巩固题（surface → gloss）
  const e2zhQ = current?.e2zh ?? null;
  const e2zhOptions: string[] = e2zhQ?.options ?? [];
  const root =
    bundle && word && word.rootIds[0] ? bundle.rootById.get(word.rootIds[0]) : undefined;
  const clozeNote =
    bundle && mainQ && mainQ.type === 'cloze'
      ? bundle.clozeNoteById.get(mainQ.id)
      : undefined;
  // D26：填空反馈立即给完整解析。
  // 派生新题（review-cloze-*）不在 clozeNoteById 里——句意用词卡 examples[0].zh，
  // 理解用 morphemeGloss（DecompositionChips 展示）+ mnemonic 助记；
  // bank cloze 回退用 clozeNote（句意 + 理解），与 quiz 页同款。
  const mainFeedback = clozeNote
    ? { translation: clozeNote.translation, explanation: clozeNote.explanation }
    : word
      ? { translation: word.examples[0]?.zh ?? '', explanation: null }
      : null;
  const mainIsDerived = mainQ?.id.startsWith('review-cloze-') ?? false;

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

  /** 批次内下一个有巩固题的词（顺序 = consolidateOrder）；-1 = 无 */
  const nextE2zhIndex = (b: ReviewRootBatch, from: number): number => {
    const itemByWord = new Map(b.items.map((i) => [i.wordId, i]));
    for (let i = from; i < b.consolidateOrder.length; i++) {
      if (itemByWord.get(b.consolidateOrder[i])?.e2zh) return i;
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

  /** 当前阶段结束 → 进入下一阶段（看英文选中文 / 辅测）或下一批 */
  const enterNextPhase = (): boolean => {
    const b = batches[batchIndex];
    if (!b) {
      setStage('done');
      return false;
    }
    if (phase === 'e2zh') {
      // 巩固题阶段结束 → 辅测（若有）→ 否则下一批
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
      // 选词填空阶段结束 → 巩固题（若有）→ 否则辅测 → 否则下一批
      const e2zhStart = nextE2zhIndex(b, 0);
      if (e2zhStart >= 0) {
        setPhase('e2zh');
        setIndex(e2zhStart);
        setStats((s) => ({ ...s, e2zh: s.e2zh + 1 }));
        setStage('e2zh');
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
    setE2zhResult(null);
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
    } else if (phase === 'e2zh') {
      const next = nextE2zhIndex(b, index + 1);
      if (next >= 0) {
        setIndex(next);
        setStats((s) => ({ ...s, e2zh: s.e2zh + 1 }));
        setStage('e2zh');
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
      // D22 裁决 ④：排期只由主测裁决；在提交时立即落库，避免用户在
      // 「提交 → 继续」之间退出时答案已记录但 FSRS 卡未更新、下次重复复习。
      const card = cardByWord.get(current.wordId);
      if (card && fsrsConfig) {
        const rating: FsrsRating = mapResponseToRating({
          isCorrect: result.isCorrect,
          grade: result.grade,
          hintUsed,
          responseTimeMs,
        });
        const updated = await applyRating(
          current.wordId,
          rowToCard(card),
          rating,
          at,
          fsrsConfig,
        );
        const row = cardToRow(updated, at);
        await upsertReviewCards([row]);
        setCardByWord((m) => {
          const n = new Map(m);
          n.set(current.wordId, row);
          return n;
        });
        setMainCorrectByWord((m) => {
          const n = new Map(m);
          n.set(current.wordId, result.isCorrect);
          return n;
        });
        if (rating === Rating.Again) {
          setStats((s) => ({ ...s, relearn: s.relearn + 1 }));
        }
      }
      void tapResult(result.isCorrect);
      setStage('main-fb');
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : String(e));
      setStage('error');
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
      void tapResult(result.isCorrect);
      setStage('aux-fb');
    } finally {
      setBusy(false);
      latchRef.current = false;
    }
  };

  /** D26：看英文选中文巩固题——只写事件（role=aux + review-e2zh），不改排期 */
  const submitE2zh = async () => {
    if (latchRef.current || !current || !e2zhQ || selectedIndex === null) return;
    latchRef.current = true;
    setBusy(true);
    try {
      const responseTimeMs = Math.max(0, Date.now() - shownAtRef.current);
      const result = gradeQuestion(e2zhQ, selectedIndex, {
        responseTimeMs,
        hintUsed: false,
        wordPosById,
      });
      setE2zhResult(result);
      setStats((s) => ({
        ...s,
        e2zhCorrect: s.e2zhCorrect + (result.isCorrect ? 1 : 0),
      }));
      try {
        await recordReviewResponse({
          sessionId,
          question: e2zhQ,
          wordId: current.wordId,
          rootId: e2zhQ.rootIds[0] ?? word?.rootIds[0] ?? '',
          result,
          responseTimeMs,
          hintUsed: false,
          role: 'aux',
          extraFlags: ['review-e2zh'],
          createdAt: new Date(),
        });
      } catch (e) {
        console.error('[review] 看英文选中文事件落库失败（环节照常继续）', e);
      }
      void tapResult(result.isCorrect);
      setStage('e2zh-fb');
    } finally {
      setBusy(false);
      latchRef.current = false;
    }
  };

  /** 巩固题反馈「继续」→ 推进（下一题 / 下一阶段 / 下一批） */
  const continueAfterE2zhFb = () => {
    advance();
  };

  /** 填空反馈「继续」：评分已在 submitMain 落库，这里只推进。 */
  const continueAfterMainFb = () => {
    advance();
  };

  useHotkeys({
    onDigit: (n) => {
      if (stage === 'main') {
        if (n >= 1 && n <= mainOptions.length) setSelectedIndex(n - 1);
      } else if (stage === 'e2zh') {
        if (n >= 1 && n <= e2zhOptions.length) setSelectedIndex(n - 1);
      } else if (stage === 'aux' && current?.aux?.kind === 'confusion-mcq') {
        if (n >= 1 && n <= auxOptions.length) setSelectedIndex(n - 1);
      }
    },
    onEnter: () => {
      if (stage === 'main') {
        if (selectedIndex !== null) void submitMain();
      } else if (stage === 'main-fb') {
        void continueAfterMainFb();
      } else if (stage === 'e2zh') {
        if (selectedIndex !== null) void submitE2zh();
      } else if (stage === 'e2zh-fb') {
        continueAfterE2zhFb();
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
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.loading}>载入今日复习队列…</Text>
      </ScrollView>
    );
  }

  if (stage === 'error') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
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
    const hasReviewed = totalItems > 0;
    const total = plan?.dueCount ?? totalItems;
    const wrongWords = reviewSummary?.words.filter((w) => w.wrong) ?? [];
    const groups = new Map<string, typeof wrongWords>();
    for (const item of wrongWords) {
      const rootId = item.rootId || bundle?.wordById.get(item.wordId)?.rootIds[0] || '';
      const list = groups.get(rootId);
      if (list) list.push(item);
      else groups.set(rootId, [item]);
    }
    const accPct =
      reviewSummary && reviewSummary.totalWords > 0
        ? Math.round((reviewSummary.correct / reviewSummary.totalWords) * 100)
        : null;

    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.doneTitle}>{totalItems === 0 ? '今日暂无到期复习' : '复习完成'}</Text>
        {totalItems > 0 ? (
          <Text style={styles.doneLine}>
            已复习 {totalItems} 词 · 答对 {stats.correct} · 答错 {stats.wrong}
            {stats.relearn > 0 ? ` · ${stats.relearn} 词已安排 10 分钟后重测` : ''}
          </Text>
        ) : (
          <Text style={styles.doneLine}>到期 {total} 词中无可语境主测项，稍后再来</Text>
        )}

        {hasReviewed && summaryLoading ? (
          <Text style={styles.doneHint}>整理本轮报告…</Text>
        ) : null}
        {hasReviewed && reviewSummary ? (
          <View style={styles.recapStats}>
            <RecapStat value={reviewSummary.totalWords} label="复习词数" color="#1D4ED8" />
            <RecapStat
              value={accPct === null ? '—' : `${accPct}%`}
              label="答对率"
              color="#695527"
            />
            <RecapStat value={reviewSummary.relearn} label="10min 重测" color="#B45309" />
            <RecapStat
              value={
                reviewSummary.auxCount > 0
                  ? `${reviewSummary.auxCorrect}/${reviewSummary.auxCount}`
                  : '—'
              }
              label="辅测通过"
              color="#6B7280"
            />
          </View>
        ) : null}

        {hasReviewed && wrongWords.length > 0 ? (
          <View style={styles.recapCard}>
            <Text style={styles.recapTitle}>本轮错词 · {wrongWords.length}</Text>
            <Text style={styles.recapHint}>
              点一个词补练，或按根一起补练；补练走完整的 L1 → L2 → L3。
            </Text>
            {[...groups.entries()].map(([rootId, words]) => {
              const fallbackRootId = bundle?.wordById.get(words[0].wordId)?.rootIds[0] ?? '';
              const targetRootId = rootId || fallbackRootId;
              const wordIds = words.map((w) => w.wordId).join(',');
              return (
                <View key={rootId || 'unrooted'} style={styles.recapGroup}>
                  <View style={styles.recapGroupHead}>
                    <Text style={styles.recapGroupTitle}>
                      {rootId || '未归根'} · {words.length} 词
                    </Text>
                    {targetRootId ? (
                      <Link
                        href={{
                          pathname: '/quiz/[rootId]',
                          params: { rootId: targetRootId, words: wordIds, level: '1' },
                        }}
                        asChild
                      >
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`补练 ${rootId || targetRootId} 的 ${words.length} 个错词`}
                          style={({ pressed }) => [styles.recapPractice, pressed ? styles.pressed : null]}
                        >
                          <Text style={styles.recapPracticeText}>补练本根</Text>
                        </Pressable>
                      </Link>
                    ) : null}
                  </View>
                  {words.map((item) => {
                    const word = bundle?.wordById.get(item.wordId);
                    const root = item.rootId || word?.rootIds[0] || '';
                    return (
                      <Link
                        key={item.wordId}
                        href={{
                          pathname: '/quiz/[rootId]',
                          params: { rootId: root, words: item.wordId, level: '1' },
                        }}
                        asChild
                      >
                        <Pressable
                          accessibilityRole="button"
                          accessibilityLabel={`补练 ${word?.surface ?? item.wordId}`}
                          style={({ pressed }) => [styles.recapRow, pressed ? styles.pressed : null]}
                        >
                          <View style={styles.recapWordWrap}>
                            <Text style={styles.recapWord}>{word?.surface ?? item.wordId}</Text>
                            <Text style={styles.recapGloss} numberOfLines={1}>
                              {word?.gloss ?? ''}
                            </Text>
                          </View>
                          <View style={styles.recapBadges}>
                            {item.mainCorrect === false ? (
                              <Text style={[styles.recapBadge, styles.recapBadgeErr]}>主测错</Text>
                            ) : null}
                            {item.relearn ? (
                              <Text style={[styles.recapBadge, styles.recapBadgeWarn]}>重测</Text>
                            ) : null}
                            {item.e2zhCorrect === false ? (
                              <Text style={[styles.recapBadge, styles.recapBadgeWarn]}>巩固错</Text>
                            ) : null}
                            {item.auxCorrect === false ? (
                              <Text style={[styles.recapBadge, styles.recapBadgeWarn]}>辅测错</Text>
                            ) : null}
                          </View>
                          <Text style={styles.recapGo}>再练 →</Text>
                        </Pressable>
                      </Link>
                    );
                  })}
                </View>
              );
            })}
          </View>
        ) : hasReviewed && reviewSummary ? (
          <View style={styles.recapCard}>
            <Text style={styles.recapTitle}>本轮没有错词</Text>
            <Text style={styles.recapHint}>状态很好，继续按计划复习即可。</Text>
          </View>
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
              style={({ pressed }) => [styles.donePrimaryAction, pressed ? styles.donePressed : null]}
              onPress={() => router.push('/new-words')}
            >
              <View style={styles.doneActionIconWrapGold}>
                <Ionicons name="sparkles" size={18} color="#4A4438" />
              </View>
              <View style={styles.doneActionTextWrap}>
                <Text style={styles.donePrimaryActionText}>学新词</Text>
                <Text style={styles.donePrimaryActionMeta}>{afterGate.newCap} 个今日新词</Text>
              </View>
              <Ionicons name="arrow-forward" size={18} color="#4A4438" />
            </Pressable>
          ) : afterGate.reason === 'quota' ? (
            <Text style={styles.doneHint}>
              今日新词目标已完成（{afterGate.newUsed}/{afterGate.configuredNewCap}），明天继续
            </Text>
          ) : null
        ) : null}
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [styles.doneSecondaryAction, pressed ? styles.donePressed : null]}
          onPress={() => router.push('/')}
        >
          <View style={styles.doneActionIconWrapSoft}>
            <Ionicons name="home-outline" size={17} color="#695527" />
          </View>
          <Text style={styles.doneSecondaryActionText}>返回首页</Text>
        </Pressable>
      </ScrollView>
    );
  }

  const phaseLen =
    phase === 'cloze'
      ? batch?.items.length ?? 0
      : phase === 'e2zh'
        ? batch?.consolidateOrder.length ?? 0
        : batch?.auxOrder.length ?? 0;
  const phaseLabel =
    phase === 'cloze' ? '选词填空' : phase === 'e2zh' ? '看英文选中文' : '辅测';
  const at = plan ? `${Math.min(index + 1, phaseLen)}/${phaseLen}` : '0/0';

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
      <View style={styles.header}>
        <Text style={styles.title}>今日复习</Text>
        <Text style={styles.quota}>
          配额 {plan?.dueCount ?? 0}/{plan?.reviewCap ?? DAILY_REVIEW_CAP}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="退出复习"
          onPress={() => setExitConfirm(true)}
        >
          <Text style={styles.exit}>退出</Text>
        </Pressable>
      </View>
      <View style={styles.reviewProgressTrack}>
        <View
          style={[
            styles.reviewProgressFill,
            {
              width: `${Math.min(
                100,
                ((stats.correct + stats.wrong) / Math.max(1, plan?.dueCount ?? 1)) * 100,
              )}%`,
            },
          ]}
        />
      </View>
      <View style={styles.reviewProgressMeta}>
        <Text style={styles.reviewProgressText}>
          已完成 {stats.correct + stats.wrong}/{plan?.dueCount ?? 0}
        </Text>
        <Text style={styles.reviewProgressText}>
          {phaseLabel} {at}
        </Text>
      </View>

      {stage === 'main' || stage === 'main-fb' ? (
        <FadeIn key={'m-' + (current?.wordId ?? 'x')}>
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
              {Platform.OS === 'web' ? (
                <Text style={styles.shortcut}>
                  Web 快捷键：1-{mainOptions.length} 选择 · Enter 提交
                </Text>
              ) : null}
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
              <ResultBanner
                correct={mainResult?.isCorrect ?? false}
                grade={mainResult?.grade ?? 0}
              />
              {mainQ && mainQ.type === 'cloze' ? (
                <View style={styles.explainCard}>
                  <Text style={styles.explainTitle}>原句</Text>
                  <ClozeBlank
                    sentence={mainQ.sentence}
                    selected={
                      bundle?.wordById.get(mainQ.correctWordId)?.surface ?? mainQ.correctWordId
                    }
                    requiredPos={mainQ.requiredPos}
                    showPosHint={current?.tier !== 'bare'}
                  />
                  <Text style={[styles.explainTitle, styles.explainTitleSecond]}>
                    选项
                  </Text>
                  <OptionGrid
                    options={mainOptions}
                    selectedIndex={selectedIndex}
                    correctIndex={mainQ.options.indexOf(mainQ.correctWordId)}
                    disabled
                    onSelect={() => {}}
                    showNumbers={false}
                    columns={2}
                  />
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="朗读例句"
                    hitSlop={6}
                    onPress={() => void speakEnglish(mainQ.sentence.replace(/_+/g, word?.surface ?? ''))}
                    style={({ pressed }) => [
                      styles.speakBtn,
                      pressed ? styles.pressed : null,
                    ]}
                  >
                    <Ionicons name="volume-high-outline" size={14} color="#1D4ED8" />
                    <Text style={styles.speakBtnText}> 朗读例句</Text>
                  </Pressable>
                  {mainFeedback ? (
                    <>
                      <Text style={[styles.explainTitle, styles.explainTitleSecond]}>句意</Text>
                      <Text style={styles.explainText}>{mainFeedback.translation}</Text>
                    </>
                  ) : null}
                  {/* D26：派生新题解析 = 词卡字段（morphemeGloss/mnemonic）；
                      bank cloze 回退 = clozeNote.explanation（与 quiz 页同款） */}
                  {mainIsDerived ? (
                    <>
                      {word ? (
                        <>
                          <Text style={[styles.explainTitle, styles.explainTitleSecond]}>词素</Text>
                          <DecompositionChips card={word} />
                        </>
                      ) : null}
                      {word?.mnemonic ? (
                        <>
                          <Text style={[styles.explainTitle, styles.explainTitleSecond]}>助记</Text>
                          <Text style={styles.explainText}>{word.mnemonic}</Text>
                        </>
                      ) : null}
                    </>
                  ) : mainFeedback?.explanation ? (
                    <>
                      <Text style={[styles.explainTitle, styles.explainTitleSecond]}>理解</Text>
                      <Text style={styles.explainText}>{mainFeedback.explanation}</Text>
                    </>
                  ) : null}
                </View>
              ) : null}
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
                onPress={() => void continueAfterMainFb()}
              >
                <Text style={styles.btnPrimaryText}>
                  {index + 1 < (batch?.items.length ?? 0)
                    ? '继续（下一词填空）'
                    : '继续（看英文选中文）'}
                </Text>
              </Pressable>
            </View>
          )}
        </FadeIn>
      ) : null}

      {stage === 'e2zh' || stage === 'e2zh-fb' ? (
        <FadeIn key={'z-' + (current?.wordId ?? 'x')}>
          {stage === 'e2zh' ? (
            <View>
              <Text style={styles.kicker}>看英文选中文</Text>
              <Text style={styles.e2zhStem}>{e2zhQ?.stem ?? ''}</Text>
              {word ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`朗读 ${word.surface}`}
                  hitSlop={6}
                  onPress={() => void speakEnglish(word.surface)}
                  style={({ pressed }) => [styles.speakBtn, pressed ? styles.pressed : null]}
                >
                  <Ionicons name="volume-high-outline" size={14} color="#1D4ED8" />
                    <Text style={styles.speakBtnText}> 发音</Text>
                </Pressable>
              ) : null}
              <Text style={styles.e2zhHint}>根据英文单词，选出对应的中文释义</Text>
              <View style={styles.options}>
                <OptionGrid
                  options={e2zhOptions}
                  selectedIndex={selectedIndex}
                  disabled={busy}
                  onSelect={setSelectedIndex}
                  columns={1}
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
                onPress={() => void submitE2zh()}
              >
                <Text style={styles.btnPrimaryText}>提交</Text>
              </Pressable>
              {Platform.OS === 'web' ? (
                <Text style={styles.shortcut}>
                  Web 快捷键：1-{e2zhOptions.length} 选择 · Enter 提交
                </Text>
              ) : null}
            </View>
          ) : (
            <View style={styles.feedback}>
              <ResultBanner
                correct={e2zhResult?.isCorrect ?? false}
                grade={e2zhResult?.grade ?? 0}
              />
              <Text style={styles.answerLine}>
                正确释义：
                {e2zhQ
                  ? (e2zhQ.options[e2zhQ.correctIndex] ??
                      bundle?.wordById.get(e2zhQ.optionWordIds[e2zhQ.correctIndex])?.gloss ??
                      '')
                  : ''}
              </Text>
              {/* D26：句意/理解已随填空反馈展示，这里只补词根意象 + 词源拆解 */}
              {root ? (
                <View style={styles.rootHint}>
                  <Text style={styles.rootHintText}>词根：{root.id} · {root.coreImage}</Text>
                </View>
              ) : null}
              {word ? <DecompositionChips card={word} /> : null}
              {e2zhResult && !e2zhResult.isCorrect ? (
                <Text style={styles.fbText}>
                  巩固题作答前刚看过解析，答错只作记录，不影响排期与混淆分析。
                </Text>
              ) : null}
              <Pressable
                accessibilityRole="button"
                style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
                onPress={continueAfterE2zhFb}
              >
                <Text style={styles.btnPrimaryText}>
                  {mainCorrectByWord.get(current?.wordId ?? '') && current?.aux
                    ? '继续（做辅测）'
                    : '继续'}
                </Text>
              </Pressable>
            </View>
          )}
        </FadeIn>
      ) : null}

      {stage === 'aux' || stage === 'aux-fb' ? (
        <FadeIn key={'a-' + (current?.wordId ?? 'x')}>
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
                  {word ? (
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`朗读 ${word.surface}`}
                      hitSlop={6}
                      onPress={() => void speakEnglish(word.surface)}
                      style={({ pressed }) => [styles.speakBtn, pressed ? styles.pressed : null]}
                    >
                      <Ionicons name="volume-high-outline" size={14} color="#1D4ED8" />
                    <Text style={styles.speakBtnText}> 发音</Text>
                    </Pressable>
                  ) : null}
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
              <ResultBanner
                correct={auxResult?.isCorrect ?? false}
                grade={auxResult?.grade ?? 0}
              />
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
        </FadeIn>
      ) : null}

      <ConfirmDialog
        visible={exitConfirm}
        title="退出复习？"
        message="已完成的词会立即离开到期队列，未完成的词可从首页继续。"
        confirmLabel="保存并退出"
        onConfirm={() => {
          setExitConfirm(false);
          router.push('/');
        }}
        onCancel={() => setExitConfirm(false)}
      />
    </ScrollView>
  );
}

function RecapStat({
  value,
  label,
  color,
}: {
  value: number | string;
  label: string;
  color: string;
}) {
  return (
    <View style={styles.recapStat}>
      <Text style={[styles.recapStatValue, { color }]}>{value}</Text>
      <Text style={styles.recapStatLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 18, paddingBottom: 40 },
  center: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 12 },
  loading: { fontSize: 15, color: '#6B7280' },
  errorTitle: { fontSize: 18, fontWeight: '800', color: '#B91C1C' },
  errorLine: { fontSize: 13, color: '#7F1D1D', textAlign: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 22, fontWeight: '900', color: colors.ink },
  quota: { fontSize: 12, fontWeight: '700', color: '#6B7280' },
  exit: { fontSize: 14, color: '#2563EB', fontWeight: '600' },
  progress: { marginTop: 4, marginBottom: 14, fontSize: 12, color: '#9CA3AF' },
  rootHint: {
    backgroundColor: '#F0FDFA',
    borderWidth: 1,
    borderColor: '#99F6E4',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  rootHintText: { fontSize: 13, color: '#0F766E', fontWeight: '700' },
  tierBadge: { marginBottom: 10 },
  tierBadgeText: { fontSize: 12, color: '#6B7280' },
  kicker: { fontSize: 12, fontWeight: '700', color: '#6B7280', marginBottom: 8 },
  options: { marginTop: 14 },
  shortcut: { marginTop: 10, fontSize: 12, color: '#6B7280', textAlign: 'center' },
  // D26：看英文选中文巩固题 + 解析分区卡
  e2zhStem: {
    marginTop: 16,
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
  },
  e2zhHint: { marginTop: 8, fontSize: 12, color: '#6B7280', textAlign: 'center' },
  explainCard: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 14,
    marginTop: 8,
  },
  explainTitle: { fontSize: 13, fontWeight: '700', color: '#0369A1' },
  explainTitleSecond: { marginTop: 14 },
  explainText: { marginTop: 6, fontSize: 13, color: '#0C4A6E', lineHeight: 19 },
  speakBtn: {
    alignSelf: 'flex-start',
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  speakBtnText: { fontSize: 12, fontWeight: '700', color: '#1D4ED8' },
  btnPrimary: {
    marginTop: 16,
    backgroundColor: colors.primary,
    borderRadius: 14,
    minHeight: 52,
    paddingVertical: 13,
    alignItems: 'center',
    justifyContent: 'center',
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
  donePrimaryAction: {
    width: '100%',
    maxWidth: 320,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: '#E5C86E',
    borderWidth: 1,
    borderColor: '#CDB65F',
    ...shadows.card,
  },
  doneActionIconWrapGold: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,253,247,0.46)',
  },
  doneActionIconWrapSoft: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F1DF',
  },
  doneActionTextWrap: { flex: 1 },
  donePrimaryActionText: { fontSize: 16, fontWeight: '900', color: '#4A4438' },
  donePrimaryActionMeta: { marginTop: 2, fontSize: 11.5, fontWeight: '700', color: '#71664F' },
  doneSecondaryAction: {
    width: '100%',
    maxWidth: 320,
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 2,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#D8CDA9',
    backgroundColor: '#FFFDF7',
  },
  doneSecondaryActionText: { fontSize: 15, fontWeight: '800', color: '#695527' },
  donePressed: { opacity: 0.86, transform: [{ scale: 0.985 }] },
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
  reviewProgressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E5E7EB',
    marginTop: 10,
    overflow: 'hidden',
  },
  reviewProgressFill: { height: 6, borderRadius: 3, backgroundColor: colors.primary },
  reviewProgressMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
  reviewProgressText: { fontSize: 11, color: '#6B7280' },
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 4,
  },
  feedbackBannerOk: { backgroundColor: '#F7F1DF', borderColor: '#D8CDA9' },
  feedbackBannerBad: { backgroundColor: '#F7ECE7', borderColor: '#E8B8B2' },
  feedbackBannerText: { fontSize: 16, fontWeight: '800', color: '#695527' },
  doneTitle: { fontSize: 20, fontWeight: '800', color: '#111827' },
  doneLine: { fontSize: 14, color: '#374151', textAlign: 'center' },
  doneHint: { fontSize: 12, color: '#6B7280', textAlign: 'center' },
  recapStats: { flexDirection: 'row', gap: 8, width: '100%', marginTop: 4 },
  recapStat: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 10,
    alignItems: 'center',
  },
  recapStatValue: { fontSize: 18, fontWeight: '800' },
  recapStatLabel: { marginTop: 2, fontSize: 11, color: '#6B7280' },
  recapCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    ...shadows.card,
  },
  recapTitle: { fontSize: 15, fontWeight: '800', color: '#111827' },
  recapHint: { marginTop: 4, marginBottom: 10, fontSize: 12, color: '#6B7280', lineHeight: 18 },
  recapGroup: { marginTop: 12 },
  recapGroupHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  recapGroupTitle: { fontSize: 13, fontWeight: '700', color: '#374151' },
  recapPractice: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  recapPracticeText: { color: '#1D4ED8', fontSize: 12, fontWeight: '700' },
  recapRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  recapWordWrap: { flex: 1, minWidth: 0 },
  recapWord: { fontSize: 15, fontWeight: '700', color: '#111827' },
  recapGloss: { marginTop: 2, fontSize: 12, color: '#6B7280' },
  recapBadges: { flexDirection: 'row', gap: 4, flexWrap: 'wrap' },
  recapBadge: { borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, fontSize: 10, fontWeight: '700' },
  recapBadgeErr: { backgroundColor: '#FEE2E2', color: '#B91C1C' },
  recapBadgeWarn: { backgroundColor: '#FEF3C7', color: '#92400E' },
  recapGo: { color: '#2563EB', fontSize: 12, fontWeight: '600' },
});
