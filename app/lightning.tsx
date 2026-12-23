/**
 * 闪电复习（D27 · 2026-12-21 · 用户「30 秒微会话」需求）。
 *
 * 与 /review 的差别（微会话取舍，详见 src/lib/lightning.ts）：
 *  - 单次只取今日到期队列前 5 词（assembleDailyPlan reviewCap=LIGHTNING_SIZE，排序同源）；
 *  - 只做派生新题 cloze（主测同源）——提示 → 提取 → 即时反馈的单一闭环；
 *  - 错词（grade < 1）在组末即时回炉重考一次：只写事件（role=aux，
 *    extraFlags ['review-lightning']），不调 applyRating（排期由主测唯一裁决，防短间隔
 *    重复评分干扰 FSRS 稳定性估计）；
 *  - 主测仍走完整裁决（applyRating + upsertReviewCards）：答过的词已离开到期队列，
 *    中途退出零丢分——与 /review 同纪律（天然幂等续接）。
 *
 * 事件 session_id 用独立分组 `lightning-YYYY-MM-DD`，不污染 /review 收口统计。
 * 断点续学：闪电组是即时微体验，无跨会话断点；回滚成本为零（组内退出 = 未答词仍到期）。
 *
 * 视觉契约（direction contract，详见计划文档）：继承既有蓝白体系与
 * RetrievabilityBar 签名动作；FIRST VIEWPORT = 进度点阵 + 居中大字题干 + 拇指热区大按钮；
 * 完成页以「用时秒」大数字为 hero + 三枚统计 + 回炉结果。
 */
import { useEffect, useRef, useState } from 'react';
import { SCREEN_COLUMN } from '@/components/screen';
import { Link, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Animated, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, radii, shadows } from '@/theme';

import { FOUNDATION_ROOT_IDS } from '../data/root-tiers';

import { ClozeBlank } from '@/components/ClozeBlank';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import { CountUp, FadeIn, useReducedMotion } from '@/components/motion';
import { OptionGrid } from '@/components/OptionGrid';
import { ResultBanner } from '@/components/ResultBanner';
import { RetrievabilityBar } from '@/components/RetrievabilityBar';
import { getDataBundle, type DataBundle } from '@/lib/data';
import { recordReviewResponse } from '@/lib/events';
import { gradeQuestion, type GradeResult } from '@/lib/grading';
import { tapResult } from '@/lib/haptics';
import {
  applyRating,
  cardToRow,
  mapResponseToRating,
  retrievability,
  rowToCard,
  runtimeConfigFrom,
  type FsrsRating,
  type FsrsRuntimeConfig,
  type ReviewCardRow,
} from '@/lib/fsrs';
import { useHotkeys } from '@/lib/keyboard';
import { buildLightningSet, LIGHTNING_SIZE, summarizeLightning, type LightningItem } from '@/lib/lightning';
import { checkStudyGate } from '@/lib/review';
import { assembleDailyPlan, type StudyGate } from '@/lib/review-plan';
import { getCompletedRoots, getDailyNewUsage, getSettings, initStorage, listReviewCards, upsertReviewCards } from '@/lib/storage';
import { speakEnglish } from '@/lib/speech';
import type { ClozeQuestion, Pos, WordCard } from '@/types/schema';

type Stage = 'loading' | 'question' | 'feedback' | 'reheat' | 'reheat-fb' | 'done' | 'error';

function localDateKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export default function LightningScreen() {
  const router = useRouter();
  const [bundle, setBundle] = useState<DataBundle | null>(null);
  const [items, setItems] = useState<LightningItem[]>([]);
  const [cardByWord, setCardByWord] = useState<Map<string, ReviewCardRow>>(new Map());
  const [wordPosById, setWordPosById] = useState<Record<string, Pos>>({});
  const [fsrsConfig, setFsrsConfig] = useState<FsrsRuntimeConfig | null>(null);
  const [sessionId, setSessionId] = useState('lightning');

  const [stage, setStage] = useState<Stage>('loading');
  const [index, setIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [exitConfirm, setExitConfirm] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  /** 首答结果（grade 序列，供完成页 summarizeLightning） */
  const [mainResults, setMainResults] = useState<Array<{ wordId: string; grade: number }>>([]);
  const [mainResult, setMainResult] = useState<GradeResult | null>(null);
  /** 错词即时回炉：组末重考队列 + 重考结果 */
  const [reheatQueue, setReheatQueue] = useState<string[]>([]);
  const [reheatIndex, setReheatIndex] = useState(0);
  const [reheatResult, setReheatResult] = useState<GradeResult | null>(null);
  const [reheatCorrect, setReheatCorrect] = useState(0);

  /** 当前词回忆概率（RetrievabilityBar 签名动作：答题前衰减 / 答对回升的动画基准） */
  const [currentR, setCurrentR] = useState<number | null>(null);
  const [afterGate, setAfterGate] = useState<StudyGate | null>(null);
  const [afterLoading, setAfterLoading] = useState(false);

  const shownAtRef = useRef(Date.now());
  const latchRef = useRef(false);
  const startedAtRef = useRef(Date.now());

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const b = getDataBundle();
        await initStorage();
        const now = new Date();
        const [completed, rows, appSettings, newUsedToday] = await Promise.all([
          getCompletedRoots(),
          listReviewCards(),
          getSettings(),
          getDailyNewUsage(now),
        ]);
        if (cancelled) return;

        // 到期排序复用 assembleDailyPlan（超期最久优先 / 今日按根序）——reviewCap = 组大小，
        // 零逻辑重复；newWords 等闪电不需要的字段仍按默认算，不读墙钟、不影响裁决。
        const assembled = assembleDailyPlan({
          rows,
          now,
          wordsByRoot: b.wordsByRoot,
          rootOrderById: new Map(b.roots.map((r) => [r.id, r.order])),
          completedRoots: completed,
          newCap: appSettings.dailyNewCap,
          reviewCap: LIGHTNING_SIZE,
          newUsedToday,
          foundationMode: appSettings.foundationMode,
          foundationRootIds: new Set(FOUNDATION_ROOT_IDS),
        });
        const cardMap = new Map(rows.map((r) => [r.wordId, r]));
        const clozeByWord = new Map<string, ClozeQuestion>();
        for (const [wordId, qs] of b.questionsByWord) {
          for (const q of qs) {
            if (q.type === 'cloze' && !clozeByWord.has(wordId)) clozeByWord.set(wordId, q);
          }
        }
        const wordsById = new Map(b.words.map((w) => [w.id, w]));
        const built = buildLightningSet({
          wordIds: assembled.review.map((r) => r.wordId),
          cardByWord: cardMap,
          wordsById,
          clozeQuestionByWord: clozeByWord,
        });
        const posMap: Record<string, Pos> = {};
        for (const w of b.words) posMap[w.id] = w.pos;

        if (cancelled) return;
        setBundle(b);
        setItems(built);
        setCardByWord(cardMap);
        setWordPosById(posMap);
        setSessionId(`lightning-${localDateKey(now)}`);
        setFsrsConfig(runtimeConfigFrom(appSettings));
        startedAtRef.current = Date.now();
        shownAtRef.current = Date.now();
        setStage(built.length > 0 ? 'question' : 'done');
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

  // 当前词 = 首答阶段 items[index] 或回炉阶段 reheatQueue[reheatIndex]
  const current =
    stage === 'reheat' || stage === 'reheat-fb'
      ? items.find((i) => i.wordId === reheatQueue[reheatIndex]) ?? null
      : items[index] ?? null;
  const word: WordCard | undefined =
    bundle && current ? bundle.wordById.get(current.wordId) : undefined;
  const mainQ = current?.main ?? null;
  const mainOptions: string[] =
    bundle && mainQ && mainQ.type === 'cloze'
      ? mainQ.options.map((id) => bundle.wordById.get(id)?.surface ?? id)
      : [];

  /** 当前词回忆概率：答题前实时算（仅首答阶段；回炉重考不再展示衰减条） */
  useEffect(() => {
    if (stage !== 'question' || !current || !fsrsConfig) {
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

  /** 收口页：闪电结束后是否还有到期词可接 /review */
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

  /** 主测提交：裁决（applyRating）+ 事件（role=main）→ 反馈 */
  const submitMain = async () => {
    if (latchRef.current || selectedIndex === null || !current || !mainQ || !bundle) return;
    latchRef.current = true;
    setBusy(true);
    try {
      const responseTimeMs = Math.max(0, Date.now() - shownAtRef.current);
      const result = gradeQuestion(mainQ, selectedIndex, {
        responseTimeMs,
        hintUsed: false,
        wordPosById,
      });
      const at = new Date();
      setMainResult(result);
      setMainResults((prev) => [...prev, { wordId: current.wordId, grade: result.grade }]);
      void tapResult(result.isCorrect);
      // 裁决与 /review submitMain 同纪律：主测唯一驱动 applyRating（蒙对/提示按 Again）
      const card = cardByWord.get(current.wordId);
      if (card && fsrsConfig) {
        const rating: FsrsRating = mapResponseToRating({
          isCorrect: result.isCorrect,
          grade: result.grade,
          hintUsed: false,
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
        // 错词（grade < 1：蒙对 0.5 / 提示后对 0.5 也算）→ 组末即时回炉
        if (result.grade < 1) {
          setReheatQueue((q) => (q.includes(current.wordId) ? q : [...q, current.wordId]));
        }
      }
      try {
        await recordReviewResponse({
          sessionId,
          question: mainQ,
          wordId: current.wordId,
          rootId: mainQ.rootIds[0] ?? word?.rootIds[0] ?? '',
          result,
          responseTimeMs,
          hintUsed: false,
          role: 'main',
          extraFlags: ['review-lightning'],
          createdAt: at,
        });
      } catch (e) {
        console.error('[lightning] 主测事件落库失败（排期仍按作答继续）', e);
      }
      setStage('feedback');
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : String(e));
      setStage('error');
    } finally {
      setBusy(false);
      latchRef.current = false;
    }
  };

  /** 首答反馈「继续」→ 下一题或回炉阶段 */
  const continueFeedback = () => {
    setSelectedIndex(null);
    setMainResult(null);
    if (index + 1 < items.length) {
      setIndex((i) => i + 1);
      setStage('question');
    } else if (reheatQueue.length > 0) {
      setReheatIndex(0);
      setStage('reheat');
    } else {
      setStage('done');
    }
    shownAtRef.current = Date.now();
  };

  /** 回炉提交：只写事件（role=aux），不动排期 */
  const submitReheat = async () => {
    if (latchRef.current || selectedIndex === null || !current || !mainQ || !bundle) return;
    latchRef.current = true;
    setBusy(true);
    try {
      const responseTimeMs = Math.max(0, Date.now() - shownAtRef.current);
      const result = gradeQuestion(mainQ, selectedIndex, {
        responseTimeMs,
        hintUsed: false,
        wordPosById,
      });
      setReheatResult(result);
      void tapResult(result.isCorrect);
      if (result.isCorrect) setReheatCorrect((n) => n + 1);
      try {
        await recordReviewResponse({
          sessionId,
          question: mainQ,
          wordId: current.wordId,
          rootId: mainQ.rootIds[0] ?? word?.rootIds[0] ?? '',
          result,
          responseTimeMs,
          hintUsed: false,
          role: 'aux',
          extraFlags: ['review-lightning'],
          createdAt: new Date(),
        });
      } catch (e) {
        console.error('[lightning] 回炉事件落库失败', e);
      }
      setStage('reheat-fb');
    } catch (e) {
      setErrorMsg(e instanceof Error ? e.message : String(e));
      setStage('error');
    } finally {
      setBusy(false);
      latchRef.current = false;
    }
  };

  /** 回炉反馈「继续」→ 下一个回炉词或完成 */
  const continueReheatFb = () => {
    setSelectedIndex(null);
    setReheatResult(null);
    if (reheatIndex + 1 < reheatQueue.length) {
      setReheatIndex((i) => i + 1);
      setStage('reheat');
    } else {
      setStage('done');
    }
    shownAtRef.current = Date.now();
  };

  useHotkeys({
    onDigit: (n) => {
      if ((stage === 'question' || stage === 'reheat') && n >= 1 && n <= mainOptions.length) {
        setSelectedIndex(n - 1);
      }
    },
    onEnter: () => {
      if (stage === 'question' || stage === 'reheat') {
        if (selectedIndex !== null) {
          if (stage === 'reheat') void submitReheat();
          else void submitMain();
        }
      } else if (stage === 'feedback') {
        continueFeedback();
      } else if (stage === 'reheat-fb') {
        continueReheatFb();
      }
    },
  });

  if (stage === 'loading') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.loading}>载入闪电复习…</Text>
      </ScrollView>
    );
  }

  if (stage === 'error') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.center, SCREEN_COLUMN]}>
        <Text style={styles.errorTitle}>闪电复习出错</Text>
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
    const stats = summarizeLightning(mainResults);
    const elapsed = Math.max(0, Math.round((Date.now() - startedAtRef.current) / 1000));
    return (
      <ScrollView style={styles.container} contentContainerStyle={[styles.doneContent, SCREEN_COLUMN]}>
        {stats.total === 0 ? (
          <View style={styles.center}>
            <Ionicons name="flash-outline" size={56} color="#93C5FD" />
            <Text style={styles.doneTitle}>今日暂无到期复习</Text>
            <Text style={styles.doneLine}>先在词库完成一轮学习，明天这里就有词可刷</Text>
            <Link href="/" asChild>
              <Pressable style={styles.btnPrimary}>
                <Text style={styles.btnPrimaryText}>返回首页</Text>
              </Pressable>
            </Link>
          </View>
        ) : (
          <>
            {/* 完成页 hero（D28 编排的核心一幕）：深色块与首页 hero 同语言，
                用时秒数字滚动是唯一的大胆之处 */}
            <View style={styles.doneHero}>
              <FadeIn duration={240}>
                <Text style={styles.doneHeroTitle}>闪电复习完成</Text>
              </FadeIn>
              <View style={styles.doneHeroTimeRow}>
                <CountUp to={elapsed} style={styles.heroTime} />
                <Text style={styles.heroTimeUnit}>秒</Text>
              </View>
            </View>
            <View style={styles.recapStats}>
              <FadeIn delay={280} duration={240}>
                <View style={styles.recapStatWrap}>
                  <RecapStat value={stats.total} label="复习词数" color="#1D4ED8" />
                </View>
              </FadeIn>
              <FadeIn delay={400} duration={240}>
                <View style={styles.recapStatWrap}>
                  <RecapStat value={`${stats.firstPass}/${stats.total}`} label="首答对" color="#15803D" />
                </View>
              </FadeIn>
              <FadeIn delay={520} duration={240}>
                <View style={styles.recapStatWrap}>
                  <RecapStat value={reheatCorrect} label="回炉补对" color="#B45309" />
                </View>
              </FadeIn>
            </View>
            <FadeIn delay={640} duration={240}>
              <View style={styles.doneFooter}>
                <Text style={styles.doneLine}>
                  回炉 {stats.retestWordIds.length} 词 · 后续时间安排由 FSRS 决定
                </Text>
                {afterLoading ? <Text style={styles.doneHint}>检查复习队列…</Text> : null}
                {!afterLoading && afterGate?.locked && afterGate.reason === 'reviews' ? (
                  <Pressable
                    accessibilityRole="button"
                    style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
                    onPress={() => router.push('/review')}
                  >
                    <Text style={styles.btnPrimaryText}>继续复习（还有 {afterGate.dueCount} 词）</Text>
                  </Pressable>
                ) : null}
                <Link href="/" asChild>
                  <Pressable style={styles.btnPrimary}>
                    <Text style={styles.btnPrimaryText}>返回首页</Text>
                  </Pressable>
                </Link>
              </View>
            </FadeIn>
          </>
        )}
      </ScrollView>
    );
  }

  // question / feedback / reheat / reheat-fb
  const isReheat = stage === 'reheat' || stage === 'reheat-fb';
  const isFeedback = stage === 'feedback';
  const isReheatFb = stage === 'reheat-fb';
  /** 组实际大小（到期不足 5 词时分母如实显示，上限 LIGHTNING_SIZE） */
  const groupSize = items.length;

  const feedbackTranslation = (() => {
    if (!word) return '';
    return word.examples[0]?.zh ?? '';
  })();
  const feedbackSurface =
    bundle && mainQ && mainQ.type === 'cloze'
      ? bundle.wordById.get(mainQ.correctWordId)?.surface ?? mainQ.correctWordId
      : '';

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, SCREEN_COLUMN]}>
      <View style={styles.header}>
        <Text style={styles.title}>闪电复习</Text>
        <Text style={styles.quota}>
          {isReheat ? `${groupSize}/${groupSize}` : `${Math.min(index + 1, groupSize)}/${groupSize}`}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="退出闪电复习"
          onPress={() => setExitConfirm(true)}
        >
          <Text style={styles.exit}>退出</Text>
        </Pressable>
      </View>

      {/* 进度点阵：首答 groupSize 点，回炉阶段满点 + 「回炉」标签；新点填充时弹跳 */}
      <View style={styles.progressRow}>
        {Array.from({ length: groupSize }).map((_, i) => {
          const filled = isReheat || i < index || (isFeedback && i <= index);
          return <ProgressDot key={i} filled={filled} />;
        })}
        {isReheat ? <Text style={styles.reheatBadge}>回炉 {reheatIndex + 1}/{reheatQueue.length}</Text> : null}
      </View>

      {stage === 'question' || stage === 'reheat' ? (
        <FadeIn key={`q-${stage}-${index}-${reheatIndex}`}>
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
              caption={`当前回忆概率 ${Math.round(currentR * 100)}%`}
            />
          ) : null}
          <Text style={styles.kicker}>语境填空</Text>
          {mainQ && mainQ.type === 'cloze' ? (
            <ClozeBlank
              sentence={mainQ.sentence}
              selected={selectedIndex !== null ? mainOptions[selectedIndex] ?? null : null}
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
            onPress={() => (isReheat ? void submitReheat() : void submitMain())}
          >
            <Text style={styles.btnPrimaryText}>提交</Text>
          </Pressable>
          {Platform.OS === 'web' ? (
            <Text style={styles.shortcut}>Web 快捷键：1-{mainOptions.length} 选择 · Enter 提交</Text>
          ) : null}
        </FadeIn>
      ) : (
        <FadeIn key={`fb-${stage}-${index}-${reheatIndex}`} style={styles.feedback}>
          <ResultBanner
            correct={(isReheatFb ? reheatResult : mainResult)?.isCorrect ?? false}
            grade={(isReheatFb ? reheatResult : mainResult)?.grade ?? 0}
          />
          <Text style={styles.answerLine}>正确答案：{feedbackSurface}</Text>
          {isFeedback ? (
            <>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="朗读例句"
                hitSlop={6}
                onPress={() => void speakEnglish((mainQ as ClozeQuestion | null)?.sentence.replace(/_+/g, feedbackSurface) ?? feedbackSurface)}
                style={({ pressed }) => [styles.speakBtn, pressed ? styles.pressed : null]}
              >
                <Ionicons name="volume-high-outline" size={14} color="#1D4ED8" />
                <Text style={styles.speakBtnText}> 朗读例句</Text>
              </Pressable>
              <Text style={styles.fbTitle}>句意</Text>
              <Text style={styles.fbText}>{feedbackTranslation}</Text>
              {mainResult && mainResult.grade < 1 ? (
                <Text style={styles.reheatHint}>
                  已标记为错词，组末会再考一次（巩固练习，不影响排期）
                </Text>
              ) : null}
            </>
          ) : (
            <Text style={styles.fbText}>巩固练习，不影响本词排期</Text>
          )}
          <Pressable
            accessibilityRole="button"
            style={({ pressed }) => [styles.btnPrimary, pressed ? styles.pressed : null]}
            onPress={isReheatFb ? continueReheatFb : continueFeedback}
          >
            <Text style={styles.btnPrimaryText}>{isReheatFb ? '继续' : '继续（下一题）'}</Text>
          </Pressable>
        </FadeIn>
      )}

      <ConfirmDialog
        visible={exitConfirm}
        title="退出闪电复习？"
        message="已答的词会立即离开到期队列，未答的词可从首页继续。"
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

function RecapStat({ value, label, color }: { value: number | string; label: string; color: string }) {
  return (
    <View style={styles.recapStat}>
      <Text style={[styles.recapStatValue, { color }]}>{value}</Text>
      <Text style={styles.recapStatLabel}>{label}</Text>
    </View>
  );
}

/** 进度点：填充瞬间 spring 弹跳（0.6→1），reduced motion 时直接切换 */
function ProgressDot({ filled }: { filled: boolean }) {
  const reduced = useReducedMotion();
  const scale = useRef(new Animated.Value(filled ? 1 : 0.6)).current;

  useEffect(() => {
    if (reduced) {
      scale.setValue(filled ? 1 : 0.6);
      return;
    }
    Animated.spring(scale, {
      toValue: filled ? 1 : 0.6,
      useNativeDriver: true,
      bounciness: 7,
      speed: 18,
    }).start();
  }, [filled, reduced, scale]);

  return (
    <Animated.View
      style={[styles.progressDot, filled ? styles.progressDotFilled : null, { transform: [{ scale }] }]}
    />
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
  title: { fontSize: 20, fontWeight: '800', color: '#111827' },
  quota: { fontSize: 12, fontWeight: '700', color: '#6B7280' },
  exit: { fontSize: 14, color: '#2563EB', fontWeight: '600' },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  progressDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#E5E7EB' },
  progressDotFilled: { backgroundColor: colors.primary },
  reheatBadge: { marginLeft: 8, fontSize: 12, fontWeight: '700', color: '#B45309' },
  tierBadge: { marginTop: 10 },
  tierBadgeText: { fontSize: 12, color: '#6B7280' },
  kicker: { fontSize: 12, fontWeight: '700', color: '#6B7280', marginTop: 16, marginBottom: 8 },
  options: { marginTop: 14 },
  shortcut: { marginTop: 10, fontSize: 12, color: '#6B7280', textAlign: 'center' },
  btnPrimary: {
    marginTop: 16,
    minHeight: 56,
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnPrimaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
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
  answerLine: { fontSize: 15, color: '#111827', fontWeight: '600', marginTop: 4 },
  fbTitle: { fontSize: 12, fontWeight: '700', color: '#6B7280', marginTop: 10 },
  fbText: { fontSize: 14, color: '#374151', lineHeight: 21 },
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
  reheatHint: {
    marginTop: 8,
    fontSize: 12,
    color: '#92400E',
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    lineHeight: 17,
  },
  doneTitle: { fontSize: 20, fontWeight: '800', color: '#111827' },
  doneLine: { fontSize: 13, color: '#6B7280', textAlign: 'center', lineHeight: 19 },
  doneHint: { fontSize: 12, color: '#6B7280', textAlign: 'center' },
  doneContent: { padding: 18, paddingBottom: 60, paddingTop: 28 },
  doneHero: {
    width: '100%',
    backgroundColor: '#D5B665',
    borderRadius: 20,
    paddingVertical: 36,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  doneHeroTitle: { fontSize: 15, fontWeight: '700', color: '#F8FAFC' },
  doneHeroTimeRow: { flexDirection: 'row', alignItems: 'baseline', marginTop: 10 },
  heroTime: { fontSize: 76, fontWeight: '800', color: '#FFFFFF', fontVariant: ['tabular-nums'] },
  heroTimeUnit: { fontSize: 17, fontWeight: '700', color: '#93C5FD', marginLeft: 6 },
  // 统计卡上移压住 hero 下缘（-28），形成深浅交叠的一体感
  recapStats: { flexDirection: 'row', gap: 8, width: '100%', marginTop: -28 },
  recapStatWrap: { flex: 1 },
  recapStat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 12,
    alignItems: 'center',
  },
  recapStatValue: { fontSize: 18, fontWeight: '800', fontVariant: ['tabular-nums'] },
  recapStatLabel: { marginTop: 2, fontSize: 11, color: '#6B7280' },
  doneFooter: { marginTop: 20, width: '100%', gap: 6 },
});
